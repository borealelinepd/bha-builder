// Offline support. Change CACHE's version number whenever you update a file so phones pick up the new one.
const CACHE='bha-v11',CORE=['./','index.html','help.html','manifest.webmanifest','icon-192.png','icon-512.png',
  'help/screen.jpg','help/buttons.jpg','help/job.jpg','help/insert.jpg','help/gun-card.jpg','help/presets.jpg','help/pdf.jpg','help/fishing.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||u.origin!==location.origin)return;
// pages: fresh when online, saved copy of that same page when offline (the app page as a last resort)
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(CACHE).then(k=>k.put(r,c));return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));return}
e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(CACHE).then(k=>k.put(r,c))}return x}).catch(()=>h);return h||n}))});
