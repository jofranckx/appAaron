// Eerst het netwerk (dus altijd de nieuwste versie), zonder internet de bewaarde kopie.
const CACHE = 'frigochef-v1';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const pagina = await fetch('/', { cache: 'no-store' });
    const html = await pagina.clone().text();
    await cache.put('/', pagina);
    const bestanden = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(m => m[1]);
    await cache.addAll([...new Set([...bestanden, '/images/logo.png'])]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const naam of await caches.keys()) if (naam !== CACHE) await caches.delete(naam);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const antwoord = await fetch(request);
      if (antwoord.ok) await cache.put(request, antwoord.clone());
      return antwoord;
    } catch (fout) {
      const bewaard = await cache.match(request, { ignoreVary: true }) || (request.mode === 'navigate' && await cache.match('/'));
      if (bewaard) return bewaard;
      throw fout;
    }
  })());
});
