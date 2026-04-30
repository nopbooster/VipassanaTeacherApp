const CACHE_NAME = 'dhamma-at-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/Dhamma AT App v2.html',
  '/manifest.json',
  '/sw.js',
  '/icons/icon-192x192.png.svg',
  '/icons/icon-512x512.png.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request).catch(() => {
        return caches.match('/Dhamma AT App v2.html');
      });
    })
  );
});
