const CACHE_NAME = 'toolnova-offline-v4'; // Version number badal dein
const urlsToCache = [
  '/', '/index.html', '/all-tools.html', '/pro.html', '/dashboard.html',
  '/assets/css/style.css', '/assets/js/app.js', '/assets/js/theme.js',
  '/assets/js/icons.js', '/assets/js/tools-registry.js'
];

self.addEventListener('install', event => {
  self.skipWaiting(); // Naya service worker foran active karein
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) return caches.delete(cacheName);
        })
      );
    }).then(() => self.clients.claim()) // Clients ko foran update karein
  );
});
