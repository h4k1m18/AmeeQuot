// AmeeQuot service worker: app dibuka terus dari telefon, tiada muat turun semasa buka.
// JANGAN UBAH fail ini untuk versi biasa. Versi baru diumumkan dalam version.json sahaja, dan dipasang bila
// pengguna tekan UPDATE dalam Tetapan. Jika fail ini berubah, semua telefon akan muat turun versi terkini sendiri.
const META='ameequot-meta',PTR='./aktif';
let cur=null;
const baca=async()=>{try{const r=await (await caches.open(META)).match(PTR);return r?(await r.text()).trim():null}catch(e){return null}};
const tulis=async v=>{cur=v;await (await caches.open(META)).put(PTR,new Response(v))};
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const j=await (await fetch('./version.json',{cache:'no-store'})).json(),c=await caches.open('ameequot-'+j.v);
  await c.addAll(Object.keys(j.files).map(f=>new Request(f,{cache:'reload'})));
  await (await caches.open(META)).put('./baru',new Response('ameequot-'+j.v));
  await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const m=await caches.open(META),b=await m.match('./baru');if(b){await tulis((await b.text()).trim());await m.delete('./baru')}
  const a=cur||await baca();if(a)for(const k of await caches.keys())if(k.startsWith('ameequot-')&&k!==META&&k!==a)await caches.delete(k);
  await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data&&e.data.aktif)cur=e.data.aktif});
self.addEventListener('fetch',e=>{
  const q=e.request,nav=q.mode==='navigate';if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return;
  if(!nav&&(q.cache==='no-store'||q.cache==='reload'))return; // semakan dan muat turun update terus ke internet
  e.respondWith((async()=>{
    if(nav||!cur)cur=await baca()||cur;
    const c=await caches.open(cur||'ameequot-dasar'),r=await c.match(q,{ignoreSearch:true});if(r)return r;
    try{const n=await fetch(q);if(n.ok&&n.type==='basic'&&!n.redirected)e.waitUntil(c.put(q,n.clone()));return n}
    catch(x){return(nav&&await c.match('./index.html'))||Response.error()}
  })());
});
