/* Service Worker: guarda solo los archivos de la aplicación. */
const VERSION = 'c92e5037dab4';
const CACHE = 'languway-spanish-es-' + VERSION;
const ASSETS = ["./", "app.js", "assistant.js", "settings.js", "plan.js", "home.js", "study.js", "features.js", "age.js", "legal.js", "stats.js", "lessons-a1.js", "lessons-a2.js", "lessons-b1.js", "lessons-b2.js", "lessons-c1.js", "explain.js", "art.js", "icons.js", "visuals.js", "apple-touch-icon.png", "content.js", "favicon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "logo.png", "manifest.json", "robots.txt", "sitemap.xml", "mark.png", "qr.png", "styles.css", "ph-hero.jpg", "ph-street.jpg", "ph-street2.jpg", "ph-city.jpg", "ph-flag.jpg", "ph-globe.jpg"];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('languway-spanish-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === 'https://upload.wikimedia.org') { // fotos de palabras: se guardan para verlas sin conexión
    e.respondWith(caches.open('lws-photos').then((c) => c.match(req).then((hit) => hit || fetch(req).then((res) => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }))));
    return;
  }
  if (url.origin !== location.origin) return; // enlaces externos: sin caché
  // Primero la red (así siempre ves la versión más reciente); sin conexión, la copia guardada.
  const net = fetch(req).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  });
  const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 6000));
  e.respondWith(Promise.race([net, timeout]).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
