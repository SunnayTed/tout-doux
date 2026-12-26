// Permet d'ouvrir l'app sans réseau, tout en prenant les mises à jour quand il y en a
const CACHE='toutdoux';
const FICHIERS=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{
  if(r.ok){const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie))}
  return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
