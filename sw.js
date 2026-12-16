/* Household Asset Manager - safe minimal Service Worker.
 * Intentionally performs no cache deletion, cache creation, or data migration.
 */
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
