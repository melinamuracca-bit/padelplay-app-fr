// PadelPlay: permite instalar la app y abrirla aunque falle la conexión (usa la última versión guardada).
const CACHE = 'padelplay-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    const copia = res.clone();
    caches.open(CACHE).then(c => c.put(r, copia));
    return res;
  }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
