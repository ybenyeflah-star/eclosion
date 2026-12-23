const CACHE="eclosion-offline-v3-mobile-r2";
const CORE=["./","./index.html","./style.css","./app.js","./icon.png","./icon-192.png","./mascotte.png","./manifest.json"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("eclosion-offline-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{const r=event.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;event.respondWith(fetch(r).then(res=>{if(res.ok&&res.type==="basic"){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r).then(v=>v||(r.mode==="navigate"?caches.match("./"):Response.error()))))});
