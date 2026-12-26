
const name='psychic-'+self.registration.scope+'-f7c41120b681'
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./index.html','./icon.png','./icon192.png','./icon512.png','./manifest.webmanifest']))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('psychic-'+self.registration.scope+'-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async c=>(await c.match(e.request.mode==='navigate'?'./index.html':e.request))||fetch(e.request)))})
