/* Podcasteca · service worker conservador.
   Solo guarda la propia aplicación (HTML, iconos, manifiesto) para que abra sin conexión.
   NO toca nada de otros dominios ni el audio (peticiones Range): eso rompería la reproducción. */
const CACHE = 'podcasteca-v3';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('podcasteca-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;       // otros dominios: directo a la red
  if (req.headers.has('range') || req.destination === 'audio' || req.destination === 'video') return;
  if (req.mode === 'navigate') {                                                  // la app: red primero, caché si no hay conexión
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./', cp)); } return r; })
      .catch(() => caches.match('./').then(r => r || caches.match(req))));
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
