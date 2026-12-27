// Always the network first; the saved copy only when there is no connection.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();e.waitUntil(caches.open('3volv').then(k=>k.put(r,c)))}return x}).catch(()=>caches.match(r).then(x=>x||Response.error())))});
