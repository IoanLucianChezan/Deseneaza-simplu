/* Service worker — face aplicația să funcționeze și fără internet.
   Păstrează în cache doar fișierele aplicației (nu și YouTube).
   La orice modificare de fișiere, schimbă VERSION ca să se actualizeze la utilizatori. */
const VERSION = 'v2';
const CACHE = 'deseneaza-simplu-' + VERSION;
const FILES = [
  './',
  'index.html',
  'style.css',
  'script.js',
  'lessons.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('deseneaza-simplu-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  // doar fișierele aplicației; YouTube și alte site-uri merg direct pe rețea
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(cached => {
      const network = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }).catch(() => cached || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
      return cached || network;   // din cache imediat; rețeaua actualizează pentru data viitoare
    })
  );
});
