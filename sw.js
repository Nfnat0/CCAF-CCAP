/* ==========================================================================
   Service Worker — Offline Support for CCAF & CCAP Study PWA
   Works on GitHub Pages subpath (relative URLs only)
   ========================================================================== */

const CACHE_NAME = 'ccaf-ccap-pwa-v11';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/apple-touch-icon-ccaf.png',
  './icons/apple-touch-icon-ccap.png',
  './shared/theme-anthropic.css',
  './shared/book-engine.css',
  './shared/mindmap-engine.css',
  './shared/book-engine.js',
  './shared/mindmap-engine.js',
  './shared/pwa-register.js',
  './ccaf/index.html',
  './ccaf/data-mindmap.js',
  './ccaf/data-diagrams-editorial.js',
  './ccaf/data-book-part1.js',
  './ccaf/data-book-part2.js',
  './ccaf/data-book-part3.js',
  './ccap/index.html',
  './ccap/data-mindmap.js',
  './ccap/data-diagrams-editorial.js',
  './ccap/data-book-part1.js',
  './ccap/data-book-part2.js',
  './ccap/data-book-part3.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!isSameOrigin && !isFont) return;

  // HTML navigations: Network-first with cache fallback so updates arrive promptly
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Static assets, scripts, CSS, WebP diagrams & fonts: Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
