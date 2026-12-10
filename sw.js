
// 古いService Workerとキャッシュを解除する
const SW_VERSION = 'household-asset-platform-reset-v3';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // このアプリ専用の旧キャッシュのみ削除
    await caches.delete('household-asset-platform-cache-v2');

    // Service Workerの登録を解除
    await self.registration.unregister();
  })());
});
