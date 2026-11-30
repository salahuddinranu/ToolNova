
// ToolNova - Stable Service Worker

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// No fetch interception.
// Browser will handle requests normally.
