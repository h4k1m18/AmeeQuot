// TimeStamp kini ada dalam AmeeQuot. Service worker lama ini buang simpanannya dan berhenti.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('timestamp-')).map(x=>caches.delete(x)))).then(()=>self.registration.unregister())));
