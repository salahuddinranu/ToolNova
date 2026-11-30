const CACHE_NAME = 'toolnova-offline-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/all-tools.html',
  '/pro.html',
  '/dashboard.html',
  '/login.html',
  '/assets/css/style.css',
  '/assets/js/app.js',
  '/assets/js/theme.js',
  '/assets/js/icons.js',
  '/assets/js/tools-registry.js',
  '/assets/js/auto-links.js'
];

// 1. Install Event: Saari files ko cache mein save karein
self.addEventListener('install', event => {
  self.skipWaiting(); // Force naya service worker lagayein
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// 2. Fetch Event: Agar internet nahi hai, to cache se dikhayein
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      // Agar cache mein file mil gayi, to wohi dikhao
      if (response) return response;
      
      // Agar nahi mili, to internet se lao
      return fetch(event.request).then(res => {
        // Aur jo nayi file aaye, usay bhi cache mein save kar lo
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request.url, res.clone());
          return res;
        });
      });
    }).catch(() => {
      // Agar internet bhi nahi hai aur cache bhi khali hai, to homepage dikhao
      return caches.match('/index.html');
    })
  );
});

// 3. Activate Event: Purana cache delete karein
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
    })
  );
});
