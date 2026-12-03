const CACHE_NAME = '1-15-33-v2';
const ASSETS = [
    './',
    './index.html',
    './css/main.css',
    './css/components.css',
    './css/animations.css',
    './css/responsive.css',
    './js/utils.js',
    './js/audio.js',
    './js/timer.js',
    './js/scroll.js',
    './js/agreement.js',
    './js/account.js',
    './js/announce.js',
    './js/boost.js',
    './assets/logo.svg',
    './pages/privacy.html',
    './pages/terms.html'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cached) => {
            return cached || fetch(event.request).then((response) => {
                if (event.request.method === 'GET' && response.status === 200) {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                }
                return response;
            });
        }).catch(() => {
            if (event.request.mode === 'navigate') {
                return caches.match('./index.html');
            }
        })
    );
});
