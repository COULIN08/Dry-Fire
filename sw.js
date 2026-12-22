const V='dryfire-v2';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const CDN=['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V);
  for(const u of CORE){try{await c.add(u)}catch(x){}}
  for(const u of CDN){try{await c.put(u,await fetch(u,{mode:'no-cors'}))}catch(x){}}
  self.skipWaiting();
})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==V)await caches.delete(k);
  await self.clients.claim();
})())});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith((async()=>{
    const c=await caches.open(V);
    try{
      const r=await fetch(e.request,{cache:'no-cache'});
      if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());
      return r;
    }catch(x){
      const m=await c.match(e.request,{ignoreSearch:true});
      return m||(e.request.mode==='navigate'?c.match('./index.html'):Response.error());
    }
  })());
});
