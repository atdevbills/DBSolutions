const CACHE_NAME = 'devbills-v5';
const urlsToCache = [
  '/DBSolutions/',
  '/DBSolutions/index.html',
  '/DBSolutions/style.css',
  '/DBSolutions/script.js',
  '/DBSolutions/icon-192.png',
  '/DBSolutions/icon-512.png'
];

// Install the service worker and cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Try the network first so updates show, use the cache when offline
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
