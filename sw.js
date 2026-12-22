// Caches the app so it opens offline. Bump VERSION after changing index.html.
const VERSION='sandhya-v5';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js',...Array.from({length:24},(_,i)=>`img/m/p${i+1}.svg`),...Array.from({length:8},(_,i)=>`img/m/u${i+1}.svg`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(VERSION).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
