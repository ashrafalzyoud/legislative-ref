const CACHE='legislative-ref-v21-20261231';
const ASSETS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png','./standard/','./standard/index.html','./standard/original.docx','./standard/emblem.png','./laws/','./laws/index.html','./forms/','./forms/index.html','./forms/invitation.docx','./forms/data-sheet.docx','./forms/announcement.docx'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('legislative-ref-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}return r;}).catch(async()=>await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match(e.request.url.includes('/forms/')?'./forms/index.html':e.request.url.includes('/laws/')?'./laws/index.html':e.request.url.includes('/standard/')?'./standard/index.html':'./index.html'):Response.error())));
});
