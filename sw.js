// Offline shell: network first, saved copy when there is no signal. Road and elevation data are cached in IndexedDB.
const V = 'cg-v1';
const SHELL = ['./', 'index.html', 'style.css', 'icon.svg', 'manifest.webmanifest', 'js/app.js', 'js/engine.js', 'js/geo.js', 'js/guardian.js', 'js/osm.js', 'js/elevation.js', 'js/report.js', 'js/store.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname.includes('overpass') || u.hostname.includes('open-meteo')) return;
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r)));
});
