const PREFIX='ritm-'+self.registration.scope+'-';
const CACHE=PREFIX+'v4';
const files=['./','./index.html','./manifest.json','./manifest-en.json','./styles/main.css','./scripts/app.js',
 './assets/Inter.woff2','./assets/app-192.png','./assets/app-512.png',
 './assets/images/home-a.webp','./assets/images/home-b.webp','./assets/images/welcome.webp',
 ...'home progress history info arrow back swap book bolt weight clock'.split(' ').map(id=>'./assets/icons/'+id+'.svg')];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(files.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(req,{ignoreSearch:true});
  if(cached)return cached;
  const response=await fetch(req);
  if(response.ok&&req.destination==='image')await cache.put(req,response.clone());
  return response;
 })());
});
