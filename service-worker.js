/* Museu em VR — cache offline versionado. */
const CACHE_NAME = 'museu-vr-v3';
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
    // Falha de um asset essencial deve impedir uma instalação parcialmente funcional.
    await cache.addAll(CORE_ASSETS);

    // O Play CDN do Tailwind é opcional: a aplicação continua acessível sem ele,
    // mas a primeira instalação visual completa precisa de internet.
    try {
      const response = await fetch(TAILWIND_CDN, { mode: 'no-cors', cache: 'reload' });
      if (response && (response.ok || response.type === 'opaque')) {
        await cache.put(TAILWIND_CDN, response);
      }
    } catch (error) {
      // Não bloqueia a instalação do app se a CDN estiver indisponível.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // Remove somente versões antigas deste aplicativo; preserva caches de outros sites.
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key.startsWith('museu-vr-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== 'GET') return;

  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith((async () => {
        try {
          const response = await fetch(request);
          if (response && response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put('./index.html', response.clone());
          }
          return response;
        } catch (error) {
          return (await caches.match('./index.html')) ||
            (await caches.match('./')) ||
            new Response('Museu em VR indisponível offline. Abra o aplicativo uma vez com internet.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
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
          await cache.put(request, response.clone());
        }
        return response;
      } catch (error) {
        return new Response('', { status: 504, statusText: 'Offline' });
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
        if (response && (response.ok || response.type === 'opaque')) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(TAILWIND_CDN, response.clone());
        }
        return response;
      } catch (error) {
        return new Response('', { status: 504, statusText: 'Offline' });
      }
    })());
  }
});
