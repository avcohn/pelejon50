/* =====================================================================
   Service worker · הפלז'ון חוגג 50 בברלין
   שומר את האתר במכשיר כדי שיעבוד גם בלי אינטרנט.
   חשוב: אחרי כל עדכון של קבצי האתר, מעלים את המספר ב-VERSION (למשל v2)
   כדי שהטלפונים יקבלו את הגרסה החדשה.
   ===================================================================== */
const VERSION = 'b50-v2';
const CORE = `${VERSION}-core`;
const IMG = 'b50-img';
const TILES = 'b50-tiles';
const DATA = 'b50-data';
const CORE_FILES = [
  './', 'index.html', 'style.css', 'script.js', 'itinerary.js', 'manifest.json',
  'assets/vendor/leaflet/leaflet.js', 'assets/vendor/leaflet/leaflet.css',
  'assets/fonts/heebo-hebrew-wght-normal.woff2', 'assets/fonts/heebo-latin-wght-normal.woff2', 'assets/fonts/heebo-latin-ext-wght-normal.woff2',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/icon-maskable-512.png', 'assets/icons/favicon-32.png', 'assets/icons/apple-touch-icon.png'
];
// קבצי המיתוג (תמונת הפתיחה והלוגו, בשני גדלים)
const OPTIONAL = ['assets/berlin-hero.webp', 'assets/berlin-hero-960.webp', 'assets/birthday-logo.webp', 'assets/birthday-logo-400.webp'];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CORE);
    await Promise.all(CORE_FILES.concat(OPTIONAL).map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.endsWith('-core') && k !== CORE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function trim(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (req.mode === 'navigate') {
      event.respondWith(
        fetch(req)
          .then((res) => { const copy = res.clone(); caches.open(CORE).then((c) => c.put('index.html', copy)); return res; })
          .catch(async () => (await caches.match('index.html')) || (await caches.match('./')) || Response.error())
      );
      return;
    }
    // own files: answer from the cache at once, refresh in the background
    event.respondWith((async () => {
      const hit = await caches.match(req, { ignoreSearch: true });
      const net = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CORE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit || Response.error());
      return hit || net;
    })());
    return;
  }

  if (url.hostname === 'upload.wikimedia.org') {
    event.respondWith((async () => {
      const cache = await caches.open(IMG);
      const hit = await cache.match(req);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') { cache.put(req, res.clone()); trim(IMG, 120); }
        return res;
      } catch (e) { return Response.error(); }
    })());
    return;
  }

  if (url.hostname === 'tile.openstreetmap.org') {
    event.respondWith((async () => {
      const cache = await caches.open(TILES);
      const hit = await cache.match(req);
      const net = fetch(req).then((res) => {
        if (res.ok) { cache.put(req, res.clone()); trim(TILES, 600); }
        return res;
      }).catch(() => hit || Response.error());
      return hit || net;
    })());
    return;
  }

  if (url.hostname === 'api.open-meteo.com') {
    event.respondWith(
      fetch(req)
        .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(DATA).then((c) => c.put(req, copy)); } return res; })
        .catch(async () => (await caches.match(req)) || Response.error())
    );
  }
});

// "שמירת תמונות לשימוש בלי אינטרנט": האתר שולח רשימת תמונות לשמירה
self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d.type !== 'cache-urls' || !Array.isArray(d.urls)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(IMG);
    let ok = 0, fail = 0;
    for (const u of d.urls) {
      try {
        if (await cache.match(u)) { ok++; continue; }
        const res = await fetch(u, { mode: 'no-cors' });
        if (res.ok || res.type === 'opaque') { await cache.put(u, res); ok++; } else fail++;
      } catch (e) { fail++; }
    }
    const clients = await self.clients.matchAll();
    clients.forEach((c) => c.postMessage({ type: 'cache-done', ok, fail }));
  })());
});
