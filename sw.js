const CACHE_NAME = 'toolnova-pro-v1';
const urlsToCache = [
  '/', '/index.html', '/all-tools.html', '/dashboard.html', '/login.html',
  '/assets/css/style.css', '/assets/js/app.js', '/assets/js/theme.js',
  '/assets/js/icons.js', '/assets/js/tools-registry.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(cacheNames.map(cacheName => {
        if (cacheName !== CACHE_NAME) return caches.delete(cacheName);
      }));
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Check if user is Pro (stored in localStorage by dashboard)
  const isPro = localStorage.getItem('toolnova_is_pro') === 'true';
  
  if (isPro) {
    // Pro User: Cache First (Offline Support)
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        return cachedResponse || fetch(event.request);
      })
    );
  } else {
    // Free User: Network Only (No Offline)
    event.respondWith(fetch(event.request));
  }
});
