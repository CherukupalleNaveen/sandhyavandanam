// Caches the app so it opens offline. Bump VERSION after changing index.html.
const VERSION='sandhya-v7';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js',...['p','u'].flatMap(k=>Array.from({length:k==='p'?24:8},(_,i)=>k+(i+1))).filter(x=>x!=='p21'&&x!=='p22').map(x=>`img/m/${x}.webp`),...['k1','k2','k3','k4','k5','k6','a1','a2','a3','a4','a5','a6','a7'].map(x=>`img/n/${x}.webp`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(VERSION).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
