// Run with Node 22+ and CHROME_PATH pointing to a Chrome/Chromium executable.
// Test-only inspection is injected into the loopback server's copy of app.js.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {jarvisCommand} from '../voice.js';
assert.equal(jarvisCommand('Hey Jarvis, calibrate it!',0,10).command,'calibrate');
const wake=jarvisCommand('Hey Jarvis',0,10).awakeUntil;
assert.equal(jarvisCommand('zoom in',wake,100).command,'larger');
assert.equal(jarvisCommand('exit vr',wake,7000).command,null);
assert.equal(jarvisCommand('calibrate it',0,10).command,null);
assert.equal(jarvisCommand('Hey Jarvis, open YouTube and place in front of me').command,'youtube');
assert.equal(jarvisCommand('Hey Jarvis, open the browser and put it in front of me').command,'browser');
const root=fileURLToPath(new URL('../',import.meta.url));
const profile=await mkdtemp(path.join(tmpdir(),'skv-smoke-'));
const chrome=process.env.CHROME_PATH || (process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':'/usr/bin/chromium');
const hook=`
window.probe={
 get active(){return active},get vr(){return vr},get world(){return world},get mode(){return mode},
 get title(){return titles.get(lastWindow)},get id(){return arcade.id},get score(){return arcade.score},
 get frame(){return prev},get cameraActive(){return !!cam.srcObject?.active},get fps(){return fps},get code(){return $('#castCode').value},
 get keyboard(){return !kb.element.hidden},get address(){return remoteAddr.value},get queued(){return queuedURL},
 get hub(){return q(hub,'h2').textContent},get state(){return remote.kind},
 invoke:(a,d={})=>acts[a]({dataset:d,closest:()=>null}),
 selectGame:id=>startArcade(id), selectEnv:id=>acts.envSelect({dataset:{id}}),
 enterURL:v=>{remoteAddr.value=v;remoteNavigate(v)}, setInput:()=>{inputMode='combined';resetInput()},
 setGame:(x,y)=>{arcade.move(x,y);arcade.click(x,y)},
 tickGame:n=>{for(let i=0;i<n;i++)arcade.update(.05);return {score:arcade.score,lives:arcade.lives}},
 pixels:()=>{headset.sync();headset.render(W,H,0,false,1,()=>{});const c=gl.getContext(),w=c.drawingBufferWidth,h=c.drawingBufferHeight;const b=new Uint8Array(w*h*4);c.readPixels(0,0,w,h,c.RGBA,c.UNSIGNED_BYTE,b);let left=0,right=0;for(let y=0;y<h;y+=4)for(let x=0;x<w/2;x+=4){left+=b[(y*w+x)*4];right+=b[(y*w+x+Math.floor(w/2))*4]}return {left,right}},
 coords:(act,eye)=>{
   headset.sync();const sf=headset.surfaces.find(sf=>sf.mesh.visible&&sf.regions.some(r=>r.el.dataset.act===act));if(!sf)return null;
   const r=sf.regions.find(r=>r.el.dataset.act===act);const v=sf.mesh.localToWorld(new THREE.Vector3((r.x+r.w/2)/sf.width-.5,.5-(r.y+r.h/2)/sf.height,0));v.project(settings.stereoUI?(eye?headset.stereo.cameraR:headset.stereo.cameraL):camera);return [(eye+(v.x+1)/2)*W,(1-v.y)*H/2];
 },
 mockRemote:()=>{remote.kind='browser';remote.conn={open:true,send:d=>window.lastRemote=d,close(){}}},
 get lastRemote(){return window.lastRemote}, clickMedia:()=>{const sf=headset.surfaces.find(s=>s.panel===arcadePanel);headset.sync();const b=sf.mediaBox;const p=sf.mesh.localToWorld(new THREE.Vector3((b.x+b.w*.5)/sf.width-.5,.5-(b.y+b.h*.5)/sf.height,0)).project(camera);return [(p.x+1)*W/2,(1-p.y)*H/2]},
};`;
const server=createServer(async(req,res)=>{
  try{
    const name=new URL(req.url,'http://localhost').pathname.replace(/^\/sk-vision\//,'/').slice(1)||'index.html';
    if(!/^[\w./-]+$/.test(name)||name.includes('..')){res.writeHead(404).end();return}
    let body=await readFile(path.join(root,name),'utf8');
    if(name==='app.js')body=body.trimEnd().slice(0,-1)+hook+'\n}';
    res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':'text/html');res.end(body);
  }catch(e){res.writeHead(500).end(e.message)}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const child=spawn(chrome,['--headless=new','--no-sandbox','--no-first-run','--disable-extensions','--disable-background-networking','--disable-component-update','--remote-debugging-pipe','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--enable-unsafe-swiftshader','--window-size=960,600','--force-device-scale-factor=1','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']});
const pending=new Map(),errors=[];let serial=0,session,buf='';
function send(method,params={},sessionId=session){
  const id=++serial;return new Promise((ok,no)=>{
    const timeout=setTimeout(()=>{pending.delete(id);no(Error('Timed out: '+method))},30000);
    pending.set(id,p=>{clearTimeout(timeout);p.error?no(Error(p.error.message)):ok(p.result)});
    child.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');
  });
}
child.stdio[3].on('error',()=>{});child.stdio[4].on('error',()=>{});
child.stdio[4].setEncoding('utf8');child.stdio[4].on('data',data=>{
  buf+=data;let end;while((end=buf.indexOf('\0'))>=0){const msg=JSON.parse(buf.slice(0,end));buf=buf.slice(end+1);
    if(pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id)}
    if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.exception?.description||msg.params.exceptionDetails.text);
    if(msg.method==='Runtime.consoleAPICalled'&&msg.params.type==='error')errors.push(msg.params.args.map(a=>a.value||a.description).join(' '));
  }
});
async function js(expression){
  const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true,userGesture:true});
  if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
  return r.result.value;
}
const sleep=ms=>new Promise(ok=>setTimeout(ok,ms));
async function until(expr,timeout=30000){
  const end=Date.now()+timeout;do{if(await js(expr))return;await sleep(150)}while(Date.now()<end);
  throw Error('Timed out waiting for '+expr+' | '+await js("document.querySelector('#st')?.textContent")+' | '+JSON.stringify(await js('window.probe?.timing'))+' | '+errors.join('\n'));
}
async function tap(act,eye){
  const xy=await js('probe.coords('+JSON.stringify(act)+','+eye+')');assert.ok(xy,'visible '+act);
  const [x,y]=xy;await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
}
try{
  const {targetId}=await send('Target.createTarget',{url:'about:blank'});
  session=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId;
  await send('Page.bringToFront');await send('Page.enable');await send('Runtime.enable');
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.SpeechRecognition=class {
      start(){window.emitCommand=text=>this.onresult({resultIndex:0,results:[{0:{transcript:text},isFinal:true}]});this.onstart()}
      abort(){window.emitCommand=null}
    }`});
  await send('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+'/sk-vision/'});
  await until('window.probe && !document.querySelector("#go").disabled');
  await js("document.querySelector('#prepare').click();const input=document.querySelector('#calibration input[data-setting=ipd]');input.value=65;input.dispatchEvent(new Event('input'));document.querySelector('#calibration .done').click()");
  assert.equal(await js("JSON.parse(localStorage.getItem('skv-headset-v1')).ipd"),65);
  await js("document.querySelector('#jarvisStart').click();document.querySelector('#jarvisPush').click()");
  assert.equal(await js("document.querySelector('#jarvisStart').textContent"),'Stop Jarvis');
  await js("document.querySelector('#withoutCamVR').click()");
  await until('probe.active && probe.vr && probe.frame>0');await js('probe.setInput()');
  console.log('PASS: calibrated headset startup without camera and mocked voice permission');
  await js("probe.invoke('fullMenu')");await tap('webHere',1);
  await until('probe.keyboard && probe.vr');
  assert.equal(await js("document.querySelector('#destination').open"),false);
  await js("probe.enterURL('bbc.co.uk')");assert.equal(await js('probe.queued'),'https://bbc.co.uk/');
  assert.equal(await js('probe.vr'),true);await js("probe.mockRemote();probe.invoke('remoteQueued')");assert.deepEqual(await js('probe.lastRemote'),{type:'navigate',url:'https://bbc.co.uk/'});
  await js("probe.invoke('remoteDown')");assert.deepEqual(await js('probe.lastRemote'),{type:'scroll',dy:520});
  console.log('PASS: real right-eye tap opens VR keyboard; URL retained, paired navigation and scroll messages');
  for(const id of ['cinema','station','mountain','underwater']){await js("probe.selectEnv('"+id+"')");await until("probe.world==='"+id+"'");const px=await js('probe.pixels()');assert.ok(px.left>10000&&px.right>10000,JSON.stringify(px))}
  console.log('PASS: all four environments render pixels in both eyes');
  for(const id of ['hoop','orbit','race','bowling','drums','hockey']){await js("probe.selectGame('"+id+"')");await until("probe.id==='"+id+"' && probe.mode==='arcade'");const xy=await js('probe.clickMedia()');assert.ok(xy.every(Number.isFinite));await js('probe.setGame(.5,.27);probe.tickGame(20)');if(id==='hoop')assert.equal(await js('probe.score'),3);if(id==='drums')assert.ok(await js('probe.score')>=1)}
  console.log('PASS: six loaded arcade games with rendered interactive canvas; hoop/drum scoring');
  await js("probe.selectGame('drums')");const xy=await js('probe.clickMedia()');await send('Input.dispatchMouseEvent',{type:'mousePressed',x:xy[0],y:xy[1],button:'left',clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:xy[0],y:xy[1],button:'left',clickCount:1});assert.ok(await js('probe.score')>=1);console.log('PASS: actual headset canvas tap scores in Drums');
  await js("probe.invoke('arcadeExit');probe.invoke('headset')");assert.equal(await js('probe.vr'),false);
  const exceptions=errors.filter(e=>!/(ERR_|Failed to load resource|WebGL:|THREE.WebGLRenderer)/i.test(e));assert.deepEqual(exceptions,[]);
  console.log('PASS: headset exits explicitly; no uncaught app exceptions');
  await send('Page.reload');await until('window.probe&&!document.querySelector("#goVR").disabled');await js("document.querySelector('#goVR').click()");await until('probe.active&&probe.vr&&probe.cameraActive');console.log('PASS: VR startup with a synthetic rear camera');
}finally{
  await send('Browser.close').catch(()=>{});if(child.exitCode===null)await Promise.race([new Promise(ok=>child.once('exit',ok)),sleep(1800)]);
  if(child.exitCode===null)child.kill();server.closeAllConnections();server.close();
  if(path.dirname(profile)===path.resolve(tmpdir())&&path.basename(profile).startsWith('skv-smoke-'))await rm(profile,{recursive:true,force:true,maxRetries:4,retryDelay:250}).catch(()=>{});
}
