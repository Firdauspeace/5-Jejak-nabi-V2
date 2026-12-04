// Naikkan VERSION setiap kali ada fail yang berubah, supaya fon ambil versi baharu.
// Nama cache bermula "jn2-" supaya tidak bercampur dengan app Jejak Nabi pertama (domain github.io yang sama).
const VERSION = 'jn2-v1';
const FILES = [
  './', 'index.html', 'pwa.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-192.png', 'icons/icon-maskable-512.png',
  'ibrahim.html', 'lut.html', 'ismail.html', 'ishaq.html', 'yaakob.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('jn2-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // pautan quran.com dsb. terus ke rangkaian
  if (!url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  e.respondWith(
    caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok) c.put(e.request, res.clone());
      return res;
    }).catch(() => c.match('index.html'))))
  );
});
