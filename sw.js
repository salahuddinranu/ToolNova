const CACHE_NAME = 'toolnova-pro-v2';
const urlsToCache = [
  '/', '/index.html', '/all-tools.html', '/assets/css/style.css',
  '/assets/js/app.js', '/assets/js/theme.js', '/assets/js/icons.js', '/assets/js/tools-registry.js'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
});
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      if(response) return response;
      return fetch(event.request).then(res => {
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(event.request.url, res.clone());
          return res;
        });
      });
    }).catch(() => caches.match('/index.html'))
  );
});
