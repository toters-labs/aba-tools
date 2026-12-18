// Offline support: keeps a copy of the visuals maker's own files on the device.
// Serves the saved copy first, then quietly fetches a fresh one for next time.
// Bump VERSION when files are added or removed.
const VERSION = 'aba-visuals-v2';
const FILES = ['./', './index.html', './pictures.js', './manifest.webmanifest',
  './fonts/Andika-Regular.woff2', './fonts/Andika-Bold.woff2',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('aba-visuals-') && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(res => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => hit);
    if (hit) e.waitUntil(fresh.catch(() => {}));
    return hit || fresh;
  }));
});
