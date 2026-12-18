// Offline support. Change CACHE's version number whenever you update a file so phones pick up the new one.
const CACHE='bha-v13',CORE=['./','index.html','boreal-signin.js','help.html','manifest.webmanifest','icon-192.png','icon-512.png',
  'help/screen.jpg','help/buttons.jpg','help/job.jpg','help/insert.jpg','help/gun-card.jpg','help/presets.jpg','help/pdf.jpg','help/fishing.jpg'];
// Barlow fonts from Google. Must match the stylesheet link in index.html exactly.
const FONT_CSS='https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@600;700&display=swap',
  FONT_HOSTS=['fonts.googleapis.com','fonts.gstatic.com'];
// Save the font stylesheet and every font file it lists. Best effort: a font problem never stops the app installing.
function cacheFonts(c){return fetch(FONT_CSS,{mode:'cors'}).then(r=>{if(!r.ok)return;
  return r.clone().text().then(css=>{const urls=[...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g)||[])];
    return c.put(FONT_CSS,r).then(()=>Promise.all(urls.map(u=>fetch(u,{mode:'cors'}).then(f=>{if(f.ok)return c.put(u,f)}).catch(()=>{}))))})}).catch(()=>{})}
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).then(()=>cacheFonts(c))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
if(r.method!=='GET')return;
// fonts: saved copy first (they never change), otherwise fetch and save
if(FONT_HOSTS.includes(u.hostname)){e.respondWith(caches.match(r,{ignoreVary:true}).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(CACHE).then(k=>k.put(r,c))}return x})));return}
if(u.origin!==location.origin)return;
// pages: fresh when online, saved copy of that same page when offline (the app page as a last resort)
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(CACHE).then(k=>k.put(r,c));return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));return}
e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(CACHE).then(k=>k.put(r,c))}return x}).catch(()=>h);return h||n}))});
