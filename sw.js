// AmeeQuot service worker: internet dulu, salinan simpanan bila offline
const CACHE='ameequot-v6.42';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-48.png", "./icon-72.png", "./icon-96.png", "./icon-128.png", "./icon-144.png", "./icon-192.png", "./icon-256.png", "./icon-384.png", "./icon-512.png", "./maskable-192.png", "./maskable-512.png", "./apple-touch-icon.png", "./timestamp/"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ameequot-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
    if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}
    return r;
  }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?c.match('./index.html'):Response.error())))));
});
