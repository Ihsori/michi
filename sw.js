/* Offline support: serve app files from cache, refresh them in the background. */
const CACHE = 'michi-v2';
const FILES = [
  './', './index.html', './manifest.json', './css/style.css',
  './js/data/kana.js', './js/data/kanji.js', './js/data/kanji-2.js',
  './js/data/lessons-1.js', './js/data/lessons-2.js', './js/data/lessons-3.js', './js/data/lessons-4.js', './js/data/path.js',
  './js/kana-utils.js', './js/strokes.js', './js/app.js',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return; // stroke data etc. go straight to the network
  e.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    return cached || (await fresh) || cache.match('./index.html');
  }));
});
