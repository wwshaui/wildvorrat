// Wildvorrat: hält die App-Dateien vor, damit sie auch ohne Netz an der Truhe startet.
const CACHE = 'wildvorrat-v2';
const FILES = ['./', './index.html', './manifest.json', './icon-180.png', './icon-512.png',
  './fonts/barlow-400.woff2', './fonts/barlow-500.woff2', './fonts/barlow-600.woff2',
  './fonts/barlow-condensed-600.woff2', './fonts/barlow-condensed-700.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('wildvorrat-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Erst aus dem Netz (damit Updates ankommen), ohne Netz aus dem Speicher.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        // Fehlerseiten (z. B. 503) nie speichern, dann lieber die letzte gute Fassung zeigen.
        if (!r.ok && r.type !== 'opaque') return caches.match(e.request).then(c => c || r);
        const copy = r.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return r;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
