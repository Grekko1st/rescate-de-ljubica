// Juego sin conexión: abre desde la copia guardada y la renueva en segundo plano.
// Una versión nueva aparece en la apertura siguiente.
const COPIA='ljubica-v1',ARCHIVOS=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(COPIA).then(c=>c.addAll(ARCHIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ljubica-')&&k!==COPIA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request,base=self.registration.scope,url=q.url.split(/[?#]/)[0];
  if(q.method!=='GET')return;
  const clave=url===base||url===base+'index.html'?base:url;
  if(clave!==base&&!ARCHIVOS.includes(clave.slice(base.length)))return;
  const red=fetch(clave,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(COPIA)).put(clave,r.clone());return r;});
  e.waitUntil(red.catch(()=>{}));
  e.respondWith(caches.match(clave).then(c=>c||red));
});
