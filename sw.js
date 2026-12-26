const V='chem-note-4';
const CORE=['./','index.html','style.css','data/c1.js','data/c2.js','data/c3.js','data/c4.js','data/c5.js','data/hl.js','data/q1.js','data/q3.js','data/q2.js','data/q4.js','visuals.js','visuals2.js','visuals3d.js','app.js','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('chem-note')&&x!=='chem-note-font').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));return}
 if(u.host==='cdn.jsdelivr.net')e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{const c=y.clone();caches.open('chem-note-font').then(k=>k.put(r,c));return y})))});
