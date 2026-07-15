/* Vekst service worker — app-shell caching for offline use. */
'use strict';

const CACHE = 'vekst-b20260715vd30';
const SHELL = ['./', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // only handle the app shell; API calls (auth/rest) and cross-origin (fonts) pass through
  if (!e.request.url.startsWith(self.registration.scope)) return;

  if (e.request.mode === 'navigate'){
    // network-first for the page itself so updates arrive; cache when offline.
    // only a successful response for the app's own URL may become the offline shell —
    // a 404 for /vekst/typo must never overwrite it.
    e.respondWith(
      fetch(e.request)
        .then(res => {
          const scopePath = new URL(self.registration.scope).pathname;
          const reqPath = new URL(e.request.url).pathname;
          if (res.ok && (reqPath === scopePath || reqPath === scopePath + 'index.html')){
            const copy = res.clone();
            caches.open(CACHE).then(c => c.put('./', copy));
          }
          return res;
        })
        .catch(() => caches.match('./'))
    );
    return;
  }

  // cache-first for icons/manifest/sw assets; never cache error responses
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit ||
      fetch(e.request).then(res => {
        if (res.ok){
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
    )
  );
});
