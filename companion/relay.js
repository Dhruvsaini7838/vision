import {sender} from '/sender.js';
const canvas=document.querySelector('#screen'),ctx=canvas.getContext('2d'),token=document.querySelector('meta[name=vision-token]').content;
const headers={'x-vision-token':token};const state=t=>document.querySelector('#status').textContent=t;
let approved=false,last=0,queue=Promise.resolve(),lastURL='';
const allowed=new Set(['navigate','click','scroll','text','key','back','forward','reload','newTab','nextTab','closeTab']);
const relay=sender({kind:'browser',state,onPair:()=>{approved=true;lastURL='';relay.share(canvas.captureStream(12))},onExit:()=>approved=false,onCommand:(c,send)=>{
  if(!approved||!allowed.has(c?.type)||performance.now()-last<35)return;last=performance.now();
  queue=queue.then(async()=>{if(!approved)return;try{let r=await fetch('/command',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(c)});let data=await r.json();if(data.error)send('status',{text:data.error});else send('url',{url:data.url})}catch{send('status',{text:'Local browser did not respond'})}});
}});
async function render(){try{let r=await fetch('/frame',{headers});if(r.status===200){const url=decodeURIComponent(r.headers.get('x-vision-url')||'');if(approved&&url&&url!==lastURL){lastURL=url;relay.send('url',{url})}let bitmap=await createImageBitmap(await r.blob());ctx.drawImage(bitmap,0,0,1280,720);bitmap.close()}}catch{}setTimeout(render,90)}render();
