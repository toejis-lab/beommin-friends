/* 범민 프렌즈 서비스 워커
   ▸ 네트워크 우선 (항상 최신본), 실패할 때만 저장본
   ▸ Firebase 등 외부 주소는 건드리지 않음 */
const VERSION = '0.4.1';
const CACHE = 'bf-' + VERSION;
const FILES = ['./', './index.html', './admin.html', './config.js', './store.js', './manifest.json', './manifest-admin.json', './icon-admin-192.png', './icon-admin-512.png', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.allSettled(FILES.map(u => c.add(u))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('bf-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {}); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
