// 离线缓存：页面文件「先联网、失败再用缓存」，所以更新版本后会自动拿到新的；AI 接口等跨域请求一律不碰
const CACHE = 'myworld-shell-v1';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{
  const r = e.request; if(r.method !== 'GET') return;
  const u = new URL(r.url); if(u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res=>{ if(res && res.ok){ const copy = res.clone(); caches.open(CACHE).then(c=>c.put(r, copy)); } return res; }).catch(()=>caches.match(r).then(m=>m || caches.match('./index.html'))));
});
