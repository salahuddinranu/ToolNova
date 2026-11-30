const CACHE_NAME = 'toolnova-v7'; // Version change kiya taake naya code apply ho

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

// 3. Fetch: Network first, Cache fallback
self.addEventListener('fetch', event => {
  // Sirf GET requests handle karein
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request).then(response => {
      // Agar response redirect hai, toh directly return kar do (cache mein save mat karo)
      if (response.redirected) {
        return response;
      }

      // Nayi file ko cache mein save karlo
      return caches.open(CACHE_NAME).then(cache => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch(() => {
      // Agar internet nahi hai, toh cache se dikhao
      return caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        // Cache mein bhi nahi hai
        return new Response("Offline. Please check your internet connection.", {
          status: 503,
          statusText: "Offline",
          headers: new Headers({ 'Content-Type': 'text/plain' })
        });
      });
    })
  );
});
