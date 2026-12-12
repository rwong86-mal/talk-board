const C='talkboard-v7';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./audio/change_en.mp3','./audio/change_zh.mp3','./audio/drymouth_en.mp3','./audio/drymouth_zh.mp3','./audio/family_en.mp3','./audio/family_zh.mp3','./audio/head_en.mp3','./audio/head_zh.mp3','./audio/manifest.json','./audio/mask_en.mp3','./audio/mask_zh.mp3','./audio/no_en.mp3','./audio/no_zh.mp3','./audio/nurse_en.mp3','./audio/nurse_zh.mp3','./audio/pain_en.mp3','./audio/pain_zh.mp3','./audio/sob_en.mp3','./audio/sob_zh.mp3','./audio/suction_en.mp3','./audio/suction_zh.mp3','./audio/thanks_en.mp3','./audio/thanks_zh.mp3','./audio/yes_en.mp3','./audio/yes_zh.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||e.request.method!=='GET')return;
  // network first so updates arrive, fall back to cache when offline
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
});
