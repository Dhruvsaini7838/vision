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
const chrome=process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const hook=`
window.probe={
 get active(){return active},get vr(){return vr},get hands(){return !!hl},get inferred(){return lastGood>0},
 get activeTitle(){return titles.get(lastWindow)}, get centered(){return fwd().dot(lastWindow.position.clone().normalize())},
 get roll(){return new THREE.Euler().setFromQuaternion(camera.quaternion,'YXZ').z},
 setRoll:r=>{camera.rotateZ(r);sensorOrigin=null},
 get size(){return [W,H]},get panels(){return panels.length},
 get stream(){return cam.srcObject?.getVideoTracks()[0]?.id},get ipd(){return settings.ipd},
 get passthrough(){return passthrough},get playerURL(){return yt().src},get stereo(){return headset?.stereo.eyeSep},
 get geometry(){return [camera.aspect,camera.fov]},get orientation(){return camera.quaternion.toArray()},
 object:()=>addObject(), renderSize:()=>[renderScale,renderMin,headset.target.width],
 get menuZoom(){return hub.userData.viewZoom||1},get menuPosition(){return hub.position.toArray()},
 grip:()=>{
   const sf=headset.surfaces.find(s=>s.panel===hub);
   const v=sf.mesh.localToWorld(new THREE.Vector3(.39,.5-40/sf.height,0)).project(camera);
   return [(v.x+1)*W/2,(1-v.y)*H/2];
 },
 settingsMenu:()=>openHub('Quick settings'),
 gazeAt:(act)=>{
   for(const surface of headset.surfaces)surface.dirty=true;
   headset.sync();
   const sf=headset.surfaces.find(s=>s.mesh.visible&&s.regions.some(r=>r.el.dataset.act===act));
   const region=sf.regions.find(r=>r.el.dataset.act===act);
   const v=sf.mesh.localToWorld(new THREE.Vector3((region.x+region.w/2)/sf.width-.5,.5-(region.y+region.h/2)/sf.height,0));
   ori=null;resetInput();camera.lookAt(v);camera.updateMatrixWorld();
   inputMode='head';
 }, coords:(act,eyeIndex)=>{
   headset.sync();const sf=headset.surfaces.find(sf=>sf.mesh.visible && sf.regions.some(r=>r.el.dataset.act===act));
   if(!sf)return null;
   const r=sf.regions.find(r=>r.el.dataset.act===act);
   const v=sf.mesh.localToWorld(new THREE.Vector3((r.x+r.w/2)/sf.width-.5,.5-(r.y+r.h/2)/sf.height,0));
   v.project(settings.stereoUI?(eyeIndex?headset.stereo.cameraR:headset.stereo.cameraL):camera);
   return [(eyeIndex+(v.x+1)/2)*W,(1-v.y)*H/2];
 },
 pixels:()=>{const c=gl.getContext(),w=c.drawingBufferWidth,h=c.drawingBufferHeight;
   headset.render(W,H,cam.readyState>=2?1:0,false,1,()=>{});
   const b=new Uint8Array(w*h*4);c.readPixels(0,0,w,h,c.RGBA,c.UNSIGNED_BYTE,b);
   let sums=[0,0],different=0;for(let y=0;y<h;y+=3)for(let x=0;x<Math.floor(w/2);x+=3){
     let a=4*(w*y+x),z=a+4*Math.floor(w/2);sums[0]+=b[a]+b[a+1];sums[1]+=b[z]+b[z+1];
     if(Math.abs(b[a]-b[z])+Math.abs(b[a+1]-b[z+1])>12)different++;
   }return {sums,different}},
 keyboard:()=>{acts.address();acts.shift();acts.key(q(kb,'[data-k=A]'));acts.key(q(kb,'[data-k=b]'));acts.leftKey();acts.deleteKey();return browserTools.address.value},
 gestureCheck:()=>{
   const original=res;hub.element.hidden=true;
   const mk=(dx)=>Array.from({length:21},(_,i)=>({x:dx+(i%4)*.015,y:.65-Math.floor(i/4)*.05,z:0}));
   res={landmarks:[mk(.35),mk(.6)],handednesses:[[{categoryName:'Left'}],[{categoryName:'Right'}]]};
   handle(.016);const both=sides;res=null;handle(.016);const recovered=!cur.on&&!pinching;
   const old=vid.userData.viewZoom||1;startDrag('panel',vid,W/2,H/2);twoHandScale(100);twoHandScale(140);dragTo(W*.65,H*.55);endDrag();
   const scale=vid.userData.viewZoom;vid.userData.viewZoom=old;res=original;return {both,recovered,scale,old};
 }, hub:()=>q(hub,'h2').textContent,launcher:()=>openHub('Apps'),
 get keys(){return kText}, get hitEye(){return headset.hit(W/2,H/2,W,H)?.panel?.element.className},
 get timing(){return {prev,raf,hidden:document.hidden,q:qT.toArray(),beta:ori?.beta,gamma:ori?.gamma,motion:settings.motion,angle:screen.orientation?.angle,alpha:ori?.alpha,vr,active,now:performance.now()}},get frame(){return prev}, bookmark:()=>Array.from(web.element.querySelectorAll('[data-act=wGo]')).map(b=>b.textContent)
};`;
const server=createServer(async(req,res)=>{
  try{
    const name=new URL(req.url,'http://localhost').pathname.replace(/^\/sk-vision\//,'/').slice(1)||'index.html';
    if(!['index.html','cast.html','app.js','headset.js','workspace-tools.js','calibration.js','voice.js'].includes(name)){res.writeHead(204).end();return}
    let body=await readFile(path.join(root,name),'utf8');
    if(name==='app.js')body=body.trimEnd().slice(0,-1)+hook+'\n}';
    res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':'text/html');res.end(body);
  }catch(e){res.writeHead(500).end(e.message)}
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const child=spawn(chrome,['--headless=new','--no-first-run','--disable-extensions','--disable-background-networking','--disable-component-update','--remote-debugging-pipe','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--enable-unsafe-swiftshader','--window-size=960,600','--force-device-scale-factor=2','--user-data-dir='+profile,'about:blank'],{windowsHide:true,stdio:['ignore','ignore','ignore','pipe','pipe']});
const pending=new Map(),errors=[];let serial=0,session,buf='';
function send(method,params={},sessionId=session){
  const id=++serial;return new Promise((ok,no)=>{
    const timeout=setTimeout(()=>{pending.delete(id);no(Error('Timed out: '+method))},30000);
    pending.set(id,p=>{clearTimeout(timeout);p.error?no(Error(p.error.message)):ok(p.result)});
    child.stdio[3].write(JSON.stringify({id,method,params,sessionId})+'\0');
  });
}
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
  await js("document.querySelector('#jarvisStart').click();document.querySelector('#jarvisConsent').click()");
  await until("document.querySelector('#jarvisStart').textContent==='Stop Jarvis'");
  await js("document.querySelector('#go').click()");
  await until('probe.active && probe.stream && probe.frame>0');const stream=await js('probe.stream');
  assert.equal(await js('probe.vr'),false);assert.ok(await js("document.querySelector('.yt').src.includes('youtube.com/embed')"));
  console.log('PASS Smartphone startup with a synthetic rear camera and original player');
  await js("document.querySelector('#menu [data-act=headset]').click()");
  await until('probe.vr && probe.stereo===65');
  const [w,h]=await js('probe.size');assert.equal((await js('probe.geometry'))[0],w/h);
  await js('probe.object()');
  const pixels=await js('probe.pixels()');assert.ok(pixels.sums.every(n=>n>10000));assert.ok(pixels.different>5);
  console.log('PASS shared camera, calibrated stereo projection and nonempty eye pixels',pixels);
  if(process.argv.includes('--live-hands')){
    await until('probe.hands && probe.inferred',90000);
    console.log('PASS MediaPipe inference on the synthetic camera');
  }
  await tap('nextPage',1);await until("probe.hub().includes('2 /')");
  await tap('prevPage',0);await until("probe.hub().includes('1 /')");
  console.log('PASS right- and left-eye touch targets act on the same launcher');
  const menuZoom=await js('probe.menuZoom');
  await tap('zoomMore',0);await until('probe.menuZoom>'+menuZoom);
  const pos=await js('probe.menuPosition'),[gx,gy]=await js('probe.grip()');
  await send('Input.dispatchMouseEvent',{type:'mousePressed',x:gx,y:gy,button:'left',clickCount:1});
  await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:gx+30,y:gy+15,button:'left',buttons:1});
  await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:gx+30,y:gy+15,button:'left',clickCount:1});
  assert.notDeepEqual(await js('probe.menuPosition'),pos);
  await js("window.emitCommand('Hey Jarvis, calibrate it')");
  console.log('PASS simulated speech result routed through the microphone opt-in');
  await until('probe.menuZoom===1 && probe.geometry[1]===58 && probe.renderSize()[0]>1');
  assert.equal(await js('probe.ipd'),65);
  const [res,min]=await js('probe.renderSize()');assert.ok(res>=min&&min>=1.4);
  console.log('PASS sharp rendering floor, larger menu target, grip drag, and clarity preset preserves IPD');
  await js("emitCommand('Hey Jarvis, open YouTube and place it in front of me')");
  await until("probe.activeTitle==='YouTube' && probe.centered>.999");
  await tap('watchPhone',0);await until("!probe.vr && !document.querySelector('#embedBack').hidden");
  const playerBox=await js("(()=>{const r=document.querySelector('.yt').getBoundingClientRect();return [r.width,r.height,r.left,r.top,r.right<=innerWidth+1,r.bottom<=innerHeight]})()");
  assert.ok(playerBox[0]>350 && playerBox[1]>200 && playerBox[2]>=-1 && playerBox[3]>=-1 && playerBox[4] && playerBox[5],JSON.stringify(playerBox));
  await js("document.querySelector('#embedBack').click()");await until('probe.vr');
  await js("emitCommand('Hey Jarvis, search YouTube for Apollo 11')");
  assert.equal(await js("document.querySelector('#destinationLink').href"),'https://www.youtube.com/results?search_query=apollo%2011');
  await js("document.querySelector('#destinationClose').click();emitCommand('Hey Jarvis, open full menu')");
  await until("probe.hub().startsWith('Full menu')");await tap('webHere',1);
  await until("probe.activeTitle==='Browser' && probe.centered>.999");
  await tap('browserSite',0);await until("document.querySelector('#destination').open");
  await js("const address=document.querySelector('#destinationInput');address.value='example.com';address.dispatchEvent(new Event('input'))");
  assert.equal(await js("document.querySelector('#destinationLink').href"),'https://example.com/');
  await js("document.querySelector('#destinationClose').click();emitCommand('Hey Jarvis, cast a tab')");
  await until("probe.activeTitle==='Screen cast'");
  for(const roll of [Math.PI/2,-Math.PI/2]){
    await js('probe.setRoll('+roll+')');await until('Math.abs(probe.roll)<.001');
  }
  console.log('PASS upright windows, full menu, centered YouTube, phone player, browser destination and cast controls');
  await js("document.querySelector('.webp input').value=''");
  assert.equal(await js('probe.keyboard()'),'A');
  const gesture=await js('probe.gestureCheck()');assert.equal(gesture.both,'L+R');assert.ok(gesture.recovered);assert.ok(gesture.scale>gesture.old);
  console.log('PASS virtual keyboard edits, synthetic handedness, tracking loss and window scaling');
  await js("probe.settingsMenu();probe.gazeAt('pass')");
  await until('probe.passthrough===false',10000);
  await sleep(1200);assert.equal(await js('probe.passthrough'),false);
  console.log('PASS gaze dwell selects once while held');
  await js("dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:0,beta:75,gamma:5}))");
  await until('probe.timing.alpha===0 && probe.timing.q[3]!==0');
  await sleep(300);
  const before=await js('probe.orientation');
  await js("dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:40,beta:75,gamma:5}))");
  await until('JSON.stringify(probe.orientation)!=='+JSON.stringify(JSON.stringify(before)),8000);
  await js("document.querySelector('#menu [data-act=headset]').click()");await until('!probe.vr');assert.equal(await js('probe.stream'),stream);
  console.log('PASS simulated orientation and mode exit preserve the camera track');
  await send('Page.reload');
  await until('window.probe && !document.querySelector("#goVR").disabled');
  assert.equal(await js('probe.ipd'),65);
  await js("navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('Test camera denied','NotAllowedError')};document.querySelector('#goVR').click()");
  await until('!document.querySelector("#withoutCam").hidden');
  await js("document.querySelector('#withoutCam').click()");
  await until('probe.active && probe.vr && probe.stereo===65');
  assert.ok(await js("probe.playerURL.includes('youtube.com/embed')"));
  console.log('PASS headset startup after camera denial and restored calibration at a GitHub Pages-style subpath');
  assert.deepEqual(errors,[]);console.log('PASS no uncaught page exceptions or console errors');
}finally{
  await send('Browser.close').catch(()=>{});if(child.exitCode===null)await Promise.race([new Promise(ok=>child.once('exit',ok)),sleep(1800)]);
  if(child.exitCode===null)child.kill();server.closeAllConnections();server.close();
  if(path.dirname(profile)===path.resolve(tmpdir())&&path.basename(profile).startsWith('skv-smoke-'))await rm(profile,{recursive:true,force:true,maxRetries:4,retryDelay:250}).catch(()=>{});
}
