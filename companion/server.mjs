import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomBytes} from 'node:crypto';
import {chromium} from 'playwright';
const port=8765,host='127.0.0.1',origin='http://'+host+':'+port,token=randomBytes(24).toString('hex');
const root=new URL('../',import.meta.url);
const browser=await chromium.launch({headless:process.env.SKV_HEADLESS==='1',...(process.env.SKV_CHROME_PATH?{executablePath:process.env.SKV_CHROME_PATH}:{}),args:['--disable-sync','--disable-background-mode']});
const ctx=await browser.newContext({viewport:{width:1280,height:720},acceptDownloads:false,permissions:[]});
function managePage(p){p.on('dialog',d=>d.dismiss().catch(()=>{}));p.on('download',d=>d.cancel().catch(()=>{}))}
let page=await ctx.newPage(),relayPage=null,lastFrame=null,busy=false,commandChain=Promise.resolve();const pageIds=new WeakMap();let seq=0;const pageId=p=>{if(!p)return '';if(!pageIds.has(p))pageIds.set(p,String(++seq));return pageIds.get(p)};
managePage(page);
page.goto('https://www.google.com/',{waitUntil:'domcontentloaded',timeout:8000}).catch(()=>{});
const tabs=()=>ctx.pages().filter(p=>!p.isClosed()&&p!==relayPage);
function safeURL(value){const u=new URL(String(value));if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.origin===origin)throw Error('Only ordinary HTTP/HTTPS web pages are allowed');return u.href}
function xy(c){return [Math.round(Math.min(1,Math.max(0,Number(c.x)||0))*1279),Math.round(Math.min(1,Math.max(0,Number(c.y)||0))*719)]}
async function command(c){
  if(!page||page.isClosed())page=tabs()[0]||await ctx.newPage();
  switch(c.type){
    case 'navigate':await page.goto(safeURL(c.url),{waitUntil:'domcontentloaded',timeout:20000});break;
    case 'click':await page.mouse.click(...xy(c));await new Promise(r=>setTimeout(r,80));break;
    case 'scroll':await page.mouse.wheel(0,Math.max(-1200,Math.min(1200,+c.dy||0)));break;
    case 'text':await page.keyboard.insertText(String(c.text).slice(0,4000));break;
    case 'key':if(!['Enter','Backspace','Tab','Escape','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Control+A'].includes(c.key))throw Error('Unsupported key');await page.keyboard.press(c.key);break;
    case 'back':await page.goBack({waitUntil:'domcontentloaded',timeout:15000});break;
    case 'forward':await page.goForward({waitUntil:'domcontentloaded',timeout:15000});break;
    case 'reload':await page.reload({waitUntil:'domcontentloaded',timeout:15000});break;
    case 'newTab':page=await ctx.newPage();await page.goto('https://www.google.com/',{waitUntil:'domcontentloaded'});break;
    case 'nextTab':{const p=tabs();page=p[(p.indexOf(page)+1)%p.length];await page.bringToFront();break}
    case 'closeTab':if(tabs().length>1){await page.close();page=tabs()[0];await page.bringToFront()}break;
    default:throw Error('Unknown command');
  }
  return {url:page.url(),tabs:tabs().length};
}
ctx.on('page',p=>{managePage(p);void p.opener().then(opener=>{if(opener)page=p}).catch(()=>{})});
const capture=setInterval(async()=>{if(busy||!page||page.isClosed())return;busy=true;try{lastFrame=await page.screenshot({type:'jpeg',quality:65,timeout:1500})}catch{}finally{busy=false}},90);
const files={'/':['companion/relay.html','text/html'], '/relay.js':['companion/relay.js','text/javascript'], '/sender.js':['sender.js','text/javascript'], '/vendor/peerjs.min.js':['vendor/peerjs.min.js','text/javascript']};
const server=http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
  if(req.headers.host!==host+':'+port){res.writeHead(403).end();return}
  const path=new URL(req.url,origin).pathname;
  if(files[path]&&req.method==='GET'){let [f,type]=files[path];try{const data=await readFile(new URL(f,root));res.writeHead(200,{'Content-Type':type});res.end(path==='/'?data.toString().replace('TOKEN_PLACEHOLDER',token):data)}catch{res.writeHead(404).end()}return}
  if(req.headers['x-vision-token']!==token||req.headers.origin&&req.headers.origin!==origin){res.writeHead(403).end();return}
  if(path==='/frame'&&req.method==='GET'){if(!lastFrame){res.writeHead(204).end();return}res.writeHead(200,{'Content-Type':'image/jpeg','X-Vision-URL':encodeURIComponent((page?.url()||'').slice(0,2000)),'X-Vision-Tab':pageId(page)});res.end(lastFrame);return}
  if(path==='/command'&&req.method==='POST'){try{let body='';for await(const chunk of req){body+=chunk;if(body.length>16000)throw Error('Request too large')}const c=JSON.parse(body);const result=commandChain.then(()=>command(c));commandChain=result.catch(()=>{});const out=await result;res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(out))}catch(e){res.writeHead(400,{'Content-Type':'application/json'});res.end(JSON.stringify({error:e.message}))}return}
  res.writeHead(404).end();
});
server.listen(port,host,async()=>{
 console.log('Open the control tab at '+origin+'\nKeep this terminal open. Ctrl+C stops the isolated browser.');
 if(process.env.SKV_HEADLESS!=='1'){
  try{relayPage=await ctx.newPage();await relayPage.goto(origin);await relayPage.bringToFront()}catch(e){console.log('Open the relay manually in the dedicated Chromium browser:',e.message)}
 }
});
async function stop(){clearInterval(capture);server.close();await browser.close();process.exit(0)}
process.on('SIGINT',stop);process.on('SIGTERM',stop);browser.on('disconnected',()=>process.exit(0));
