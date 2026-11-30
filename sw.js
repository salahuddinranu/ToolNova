const CACHE_NAME = 'toolnova-v6'; // Version change kiya

const urlsToCache = [
  '/',
  '/index.html',
  '/all-tools.html',
  '/assets/css/style.css',
  '/assets/js/app.js',
  '/assets/js/theme.js',
  '/assets/js/icons.js',
  '/assets/js/tools-registry.js'
];

// 1. Install: Files save karein
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

// 2. Activate: Purana cache delete karein
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) return caches.delete(cacheName);
        })
      );
    }).then(() => self.clients.claim())
  );
});

// 3. Fetch: Pehle cache se dikhao, agar na mile to internet se lao
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse; // Cache se mil gaya
      }
      // Cache mein nahi hai, internet se lao
      return fetch(event.request).then(response => {
        // Nayi file ko bhi cache mein save karlo
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request, response.clone());
          return response;
        });
      }).catch(() => {
        // Agar internet bhi nahi hai, to kuch mat dikhao
        return new Response("Offline", { status: 503, statusText: "Offline" });
      });
    })
  );
});
