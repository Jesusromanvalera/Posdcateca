/* Podcasteca · service worker conservador (2.5.1).
   Solo guarda la propia aplicación (HTML, iconos, manifiesto) para que abra sin conexión.
   NO toca nada de otros dominios ni el audio (peticiones Range): eso rompería la reproducción.
   Al abrir la app: red primero; si la red no responde en 4 s o no hay conexión, se usa la copia guardada.
   Al instalarse una versión nueva avisa a las pestañas abiertas ({type:'updated'}) y la app ofrece «Recargar». */
const CACHE = 'podcasteca-v10';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
const NAV_TIMEOUT = 4000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    const old = ks.filter(k => k.startsWith('podcasteca-') && k !== CACHE);
    await Promise.all(old.map(k => caches.delete(k)));
    await self.clients.claim();
    if (old.length) { const cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(c => c.postMessage({ type: 'updated', cache: CACHE })); }
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;       // otros dominios: directo a la red
  if (req.headers.has('range') || req.destination === 'audio' || req.destination === 'video') return;
  if (req.mode === 'navigate') {                                                  // la app: red primero (4 s), caché si no hay conexión
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const net = fetch(req).then(r => { if (r.ok) cache.put('./', r.clone()); return r; });
      net.catch(() => {});
      try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, NAV_TIMEOUT))]); }
      catch (err) { return (await cache.match('./')) || (await cache.match(req)) || net; }
    })());
    return;
  }
  e.respondWith(caches.match(req).then(hit => {                                   // iconos y manifiesto: caché y actualiza en segundo plano
    const net = fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate && c.navigate('./#/inicio').catch(() => {}); return c.focus(); } }
    return self.clients.openWindow('./#/inicio');
  }));
});
