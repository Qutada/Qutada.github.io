// ABU AYOUB FX · service worker · Version: v1.2.4
const CACHE='aafx-v1.2.4';
const SHELL=['./','index.html','install.html','icons/qr.png','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/logo-64.png','icons/apple-touch-icon.png',
 'https://cdn.jsdelivr.net/npm/lightweight-charts@4.2.0/dist/lightweight-charts.standalone.production.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 // live market data, news and APIs: always network
 if(/binance|faireconomy|telegram|script\.google/.test(u.hostname))return;
 // app shell: network first (so updates arrive), cache fallback offline
 if(u.origin===location.origin){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
 // CDN libs & fonts: cache first
 if(/jsdelivr|fonts\.(googleapis|gstatic)/.test(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return n})));
});
