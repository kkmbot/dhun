const C = "dhun-v61";
const SHELL = ["/", "/app.css?v=58", "/app.js?v=58", "/manifest.webmanifest?v=59", "/favicon.ico?v=59", "/favicon-32.png?v=59", "/icon-192.png?v=59", "/icon-512.png?v=59", "/icon-192.png", "/apple-touch-icon.png?v=59", "/logo-h2.webp?v=59", "/dhun-mark.webp?v=60", "/logo-splash.webp?v=58", "/fonts/comic-neue-400.woff2?v=59", "/fonts/comic-neue-700.woff2?v=59", "/fonts/inter-latin.woff2?v=57", "/fonts/inter-latin-ext.woff2?v=57", "/wave.svg?v=59"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/") || u.pathname.endsWith(".apk") || u.pathname === "/app-version.json" || e.request.headers.has("range")) return;
  const nav = e.request.mode === "navigate";
  // network first (fresh app when online), cached shell when offline
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(nav ? "/" : e.request, cp)); } return r; })
    .catch(() => caches.match(nav ? "/" : e.request, { ignoreSearch: nav }).then(r => r || caches.match("/"))));
});
