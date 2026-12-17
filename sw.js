// Offline shell, only local application resources. No third-party content cached.
const VERSION='skv-shell-xr6-20261217';
const BASE=['./','./index.html','./app.js?v=6.0.0','./gestures.js?v=6.0.0','./selection.js?v=6.0.0','./environments.js?v=6.0.0','./immersive-games.js?v=6.0.0','./media-sources.js?v=6.0.0','./headset.js?v=6.0.0','./voice.js?v=6.0.0','./calibration.js?v=6.0.0','./arcade.js','./remote.js','./workspace-tools.js','./vendor/three.module.js','./vendor/addons/renderers/CSS3DRenderer.js','./vendor/peerjs.min.js'];
const assets=new Set(BASE.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('skv-shell-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!assets.has(e.request.url))return;e.respondWith(fetch(e.request).then(async response=>{if(response.ok){const c=await caches.open(VERSION);await c.put(e.request,response.clone())}return response}).catch(async()=>{const c=await caches.open(VERSION);return await c.match(e.request)||Response.error()}))});
