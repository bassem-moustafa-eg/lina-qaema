/* لينا — service worker: بيجيب آخر نسخة من النت الأول، ويرجع للكاش لو النت قطع */
const CACHE = 'lina-shell-v125';
const SHELL = [
    './',
    './index.html',
    './manifest.webmanifest',
    './icons/icon-192.png',
    './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) => cache.addAll(SHELL))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
            .then(() => self.clients.claim()),
    );
});

function isFresh(request, url) {
    if (request.mode === 'navigate') return true;
    const type = request.destination;
    if (type === 'document' || type === 'script' || type === 'style' || type === 'worker') return true;
    return /\.(?:html|js|css|webmanifest)$/.test(url.pathname);
}

async function networkFirst(request) {
    const cache = await caches.open(CACHE);
    try {
        /* بنسأل السيرفر دايمًا بدل ما ناخد نسخة قديمة من كاش المتصفح */
        const response = await fetch(request, { cache: 'no-cache' });
        if (response && response.ok) cache.put(request, response.clone());
        return response;
    } catch (error) {
        const hit = await cache.match(request);
        if (hit) return hit;
        const shell = await cache.match('./index.html');
        if (shell) return shell;
        throw error;
    }
}

async function staleWhileRevalidate(request) {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request);
    const network = fetch(request)
        .then((response) => {
            if (response && response.ok) cache.put(request, response.clone());
            return response;
        })
        .catch(() => null);
    return hit || (await network) || Response.error();
}

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    event.respondWith(isFresh(request, url) ? networkFirst(request) : staleWhileRevalidate(request));
});
