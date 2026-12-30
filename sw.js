// Rede primeiro (para receber atualizações), cópia guardada quando não há internet.
const CACHE='inastickers-v6',BASE=['./','index.html','app.js','dados.js','taticas.js','pwa.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('inastickers-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.includes('/fotos/'))return;   // as imagens do álbum ficam no IndexedDB
 
  const letra=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!letra)return;
  const rede=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k))}return r});
  const guardado=()=>caches.match(e.request,{ignoreSearch:!letra});
  e.respondWith(letra?guardado().then(r=>r||rede()):rede().catch(()=>guardado().then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
