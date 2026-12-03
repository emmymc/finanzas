// Permite abrir la app sin internet. Siempre intenta la versión nueva primero.
const CACHE = 'finanzas-v2';
const BASE = ['./', './index.html', './firebase-config.js', './i18n.js', './manifest.json', './icon.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE))); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const propio = u.origin === location.origin;
  const libreria = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(u.hostname);
  if (!propio && !libreria) return; // Firebase (datos y cuentas) va directo a la red
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: propio }).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
