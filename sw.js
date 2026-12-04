const CACHE_NAME = 'toolnova-v9';
const urlsToCache = [
  '/',
  '/index.html',
  '/all-tools.html',
  '/assets/css/style.css',
  '/assets/js/app.js',
  '/assets/js/theme.js',
  '/assets/js/tools-registry.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).then(response => {
      // Internet se nayi file aayi, usay cache mein save karein
      return caches.open(CACHE_NAME).then(cache => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch(() => {
      // Agar internet nahi hai, to cache se purani file dikhayein
      return caches.match(event.request);
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});
