import {sender} from '/sender.js';
const canvas=document.querySelector('#screen'),ctx=canvas.getContext('2d'),token=document.querySelector('meta[name=vision-token]').content;
const headers={'x-vision-token':token};const state=t=>document.querySelector('#status').textContent=t;
let approved=false,last=0,queue=Promise.resolve(),lastURL='',liveStream=null,lastTab='',captureTab='';
const fallbackStream=canvas.captureStream(12);const captureStatus=t=>document.querySelector('#captureStatus').textContent=t;
function fallback(reason='Screenshot mode: no audio.'){const old=liveStream;liveStream=null;if(old)old.getTracks().forEach(t=>t.stop());relay.share(fallbackStream);captureStatus(reason);if(approved)relay.send('status',{text:reason})}
const allowed=new Set(['navigate','click','scroll','text','key','back','forward','reload','newTab','nextTab','closeTab']);
const relay=sender({kind:'browser',state,onPair:()=>{approved=true;lastURL='';relay.share(liveStream||fallbackStream)},onExit:()=>{approved=false;const old=liveStream;liveStream=null;old?.getTracks().forEach(t=>t.stop());captureStatus('Disconnected · capture stopped.')},onCommand:(c,send)=>{
  if(!approved||!allowed.has(c?.type)||performance.now()-last<35)return;last=performance.now();
  queue=queue.then(async()=>{if(!approved)return;if(liveStream&&['newTab','nextTab','closeTab'].includes(c.type))fallback('Tab changed. Re-select live capture on your computer.');try{let r=await fetch('/command',{method:'POST',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify(c)});let data=await r.json();if(data.error)send('status',{text:data.error});else send('url',{url:data.url})}catch{send('status',{text:'Local browser did not respond'})}});
}});
async function render(){try{let r=await fetch('/frame',{headers});if(r.status===200){const url=decodeURIComponent(r.headers.get('x-vision-url')||'');lastTab=r.headers.get('x-vision-tab')||'';if(liveStream&&captureTab&&lastTab!==captureTab)fallback('Content tab changed. Re-select live capture.');if(approved&&url&&url!==lastURL){lastURL=url;relay.send('url',{url})}let bitmap=await createImageBitmap(await r.blob());ctx.drawImage(bitmap,0,0,1280,720);bitmap.close()}}catch{}setTimeout(render,90)}render();

document.querySelector('#live').onclick=async()=>{try{
 const stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:{ideal:30,max:30}},audio:true,preferCurrentTab:false,selfBrowserSurface:'exclude',surfaceSwitching:'exclude'});
 const track=stream.getVideoTracks()[0],surface=track?.getSettings?.().displaySurface;
 if(!track||(surface&&surface!=='browser')){stream.getTracks().forEach(t=>t.stop());captureStatus('Choose the dedicated content browser tab, not a window or entire screen.');return}
 if(liveStream)liveStream.getTracks().forEach(t=>t.stop());liveStream=stream;captureTab=lastTab;
 track.onended=()=>{if(liveStream===stream)fallback('Live capture ended. Screenshot mode restored.')};
 relay.share(stream);const message='Live tab capture · '+(stream.getAudioTracks().length?'audio shared':'no audio track; choose Share tab audio');
 captureStatus(message);if(approved)relay.send('status',{text:message})
 }catch(e){captureStatus('Capture not started: '+e.message)}
};
document.querySelector('#fallback').onclick=()=>fallback();
window.addEventListener('pagehide',()=>{liveStream?.getTracks().forEach(t=>t.stop());fallbackStream.getTracks().forEach(t=>t.stop())});
