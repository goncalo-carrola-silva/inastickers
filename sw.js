// Ao publicar, mudar o número em CACHE e o ?v= dos scripts em index.html (o mesmo nos dois), para nunca misturar versões.
// Rede primeiro (para receber atualizações), cópia guardada quando não há internet.
const CACHE='inastickers-v41',BASE=['./','index.html','app.js','dados.js','taticas.js','temas.js','superstars.js','pwa.js','nuvem.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('inastickers-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.pathname.includes('/fotos/'))return;   // as imagens do álbum ficam no IndexedDB
 
  const letra=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!letra)return;
  const chave=letra?e.request:u.origin+u.pathname;   // sem o ?v=, para haver uma só cópia de cada ficheiro
  const rede=()=>(letra?fetch(e.request):fetch(e.request,{cache:'no-cache'})).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(CACHE).then(c=>c.put(chave,k))}return r});
  const guardado=()=>caches.open(CACHE).then(c=>c.match(chave));
  e.respondWith(letra?guardado().then(r=>r||rede()):rede().catch(()=>guardado().then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
