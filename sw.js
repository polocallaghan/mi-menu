// Primero internet, para tener siempre lo último; si no hay, la copia guardada
const C='mi-menu',F=["./", "instalable.js", "app.js", "data.js", "icono-180.png", "icono-192.png", "icono-512.png", "manifest.webmanifest", "pdf/fuentes.js", "pdf/jspdf.min.js", "pdf/menu-pdf.js"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'no-store'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);try{const a=new AbortController(),t=setTimeout(()=>a.abort(),5000),r=await fetch(u.href,{cache:'no-store',signal:a.signal});clearTimeout(t);if(r.ok&&!u.pathname.endsWith('version.json'))c.put(u.href,r.clone());return r}
    catch(x){const g=await c.match(u.href,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('./'));if(g)return g;throw x}})())});
// c4352f848809
