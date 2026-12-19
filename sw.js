// Uygulama dosyalarını önbelleğe alır: internet yokken de açılır.
const ONBELLEK = 'arama-takip-v2';
const DOSYALAR = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'ilceler.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(ONBELLEK).then(c => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== ONBELLEK).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // Google isteklerine dokunma
  // Önce internetten dene (güncelleme gelsin), olmazsa önbellekten aç
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(ONBELLEK).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request)));
});
