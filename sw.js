const CACHE_NAME = 'toolnova-v8'; // Version v8 kar diya hai taake browser purana cache foran delete kare

const urlsToCache = [
  '/',
  '/index.html',
  '/all-tools.html',
  '/manifest.json', // <--- YEH MISSING THA, ISSE 503 ERROR AA RAHA THA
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
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request).then(response => {
      // Redirect response ko cache mat karo
      if (response.redirected) {
        return response;
      }

      // Nayi file ko cache mein save karlo
      return caches.open(CACHE_NAME).then(cache => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch(() => {
      // Offline mode: Cache se dikhao
      return caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }
        // Agar cache mein bhi nahi hai, toh 503 (Offline) response do
        return new Response("Offline. Please check your internet connection.", {
          status: 503,
          statusText: "Offline",
          headers: new Headers({ 'Content-Type': 'text/plain' })
        });
      });
    })
  );
});
