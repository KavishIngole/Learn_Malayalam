// Offline cache for Kili. The version changes whenever index.html changes, so updates arrive.
const V = 'kili-5cd12f749f', FILES = ["./", "index.html", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "fonts/Baloo2-devanagari.woff2", "fonts/Baloo2-latin.woff2", "fonts/BalooChettan2-latin.woff2", "fonts/BalooChettan2-malayalam.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request).catch(() => caches.match('index.html'))));
});
