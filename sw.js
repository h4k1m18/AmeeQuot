// AmeeQuot service worker: buka terus dari telefon (tak tunggu internet). Versi baru dimuat turun di belakang
// dan dipakai pada bukaan seterusnya. WAJIB tukar nama CACHE setiap kali fail berubah.
const CACHE='ameequot-v6.61';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-48.png", "./icon-72.png", "./icon-96.png", "./icon-128.png", "./icon-144.png", "./icon-192.png", "./icon-256.png", "./icon-384.png", "./icon-512.png", "./maskable-192.png", "./maskable-512.png", "./apple-touch-icon.png", "./timestamp/"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ameequot-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),r=await c.match(q,{ignoreSearch:true});if(r)return r;
    try{const n=await fetch(q);if(n.ok&&n.type==='basic'&&!n.redirected)e.waitUntil(c.put(q,n.clone()));return n}
    catch(x){return(q.mode==='navigate'&&await c.match('./index.html'))||Response.error()}
  })());
});
