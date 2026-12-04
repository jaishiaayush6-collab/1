
const CACHE_NAME = 'gyan-sansar-v1';
const CORE = [
 './','./index.html','./subject.html','./history.html',
 './manifest.webmanifest','./assets/style.css','./assets/app.js','./assets/detail.css','./assets/detail.js',
 './assets/logo.png','./assets/mountain.png','./assets/icon-192.png','./assets/icon-512.png',
 './subjects/maths.html',
 './subjects/english.html',
 './subjects/nepali.html',
 './subjects/social.html',
 './subjects/science.html',
 './subjects/economics.html',
 './subjects/education.html',
 './subjects/account.html',
 './classes/class-1-5.html',
 './classes/class-6-10.html',
 './classes/class-11-12.html',
 './games/quiz.html','./games/math-practice.html'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache =>
    Promise.all(CORE.map(path => cache.add(path).catch(()=>null)))
  ).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key)))
  ).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached=>{
    if(cached) return cached;
    return fetch(event.request).then(response=>{
      if(response && response.status===200 && response.type==='basic'){
        const copy=response.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy));
      }
      return response;
    }).catch(()=>caches.match('./index.html'));
  }));
});
