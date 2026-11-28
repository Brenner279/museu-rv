const CACHE_NAME = 'museu-vr-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './vendor/three.min.js',
  './manifest.webmanifest',
  './icons/icon.svg'
];
const TAILWIND_CDN = 'https://cdn.tailwindcss.com/';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);

    // O Tailwind Play CDN é armazenado em cache para manter o layout após a primeira visita online.
    try {
      const response = await fetch(TAILWIND_CDN, { mode: 'no-cors', cache: 'reload' });
      if (response && (response.ok || response.type === 'opaque')) {
        await cache.put(TAILWIND_CDN, response);
      }
    } catch (error) {
      // A aplicação ainda abre; a primeira instalação do estilo requer uma conexão.
    }

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith((async () => {
        try {
          const response = await fetch(request);
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', response.clone());
          return response;
        } catch (error) {
          return (await caches.match('./index.html')) || Response.error();
        }
      })());
      return;
    }

    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return Response.error();
      }
    })());
    return;
  }

  if (url.href === TAILWIND_CDN) {
    event.respondWith((async () => {
      const cached = await caches.match(TAILWIND_CDN);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        const cache = await caches.open(CACHE_NAME);
        if (response && (response.ok || response.type === 'opaque')) {
          cache.put(TAILWIND_CDN, response.clone());
        }
        return response;
      } catch (error) {
        return Response.error();
      }
    })());
  }
});
