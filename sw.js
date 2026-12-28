// Primero la copia guardada (abre al instante). Cada versión se descarga entera antes de sustituir a la anterior
const V='539a716711d5',C='mi-menu-'+V,F=["./", "instalable.js", "app.js", "data.js", "icono-180.png", "icono-192.png", "icono-512.png", "manifest.webmanifest", "pdf/fuentes.js", "pdf/jspdf.min.js", "pdf/menu-pdf.js"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await Promise.all(F.map(async u=>{const r=await fetch(u+'?v='+V,{cache:'no-store'});if(!r.ok)throw Error(u);await c.put(u,r)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mi-menu')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request.mode==='navigate'?'./':u.href,{ignoreSearch:true});return g||fetch(e.request)})())});
