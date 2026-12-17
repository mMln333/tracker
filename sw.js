// Service Worker для PWA Tracker

const CACHE_NAME = 'tracker-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles/main.css',
  '/scripts/app.js',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  // Установка service worker
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Открытие кэша');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', (event) => {
  // Обработка запросов
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Возврат из кэша, если есть
        if (response) {
          return response;
        }
        // Иначе делаем сетевой запрос
        return fetch(event.request);
      })
  );
});

self.addEventListener('activate', (event) => {
  // Активация нового service worker
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (!cacheWhitelist.includes(cacheName)) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});