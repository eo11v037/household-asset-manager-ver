// 古いService Workerを解除するための一時的な処理
self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // このアプリ専用の古い表示キャッシュだけを削除
    await caches.delete('household-asset-platform-cache-v2');

    // Service Workerの登録を解除
    await self.registration.unregister();
  })());
});
