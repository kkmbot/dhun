const C = "dhun-v56";
const SHELL = ["/", "/app.css?v=56", "/app.js?v=56", "/manifest.webmanifest?v=56", "/favicon.ico?v=56", "/favicon-32.png?v=56", "/icon-192.png?v=56", "/icon-512.png?v=56", "/icon-192.png", "/apple-touch-icon.png?v=56", "/logo-h2.webp?v=56", "/dhun-mark.webp?v=56", "/splash-bg.gif?v=56", "/splash-end.webp?v=56", "/fonts/comic-neue-400.woff2?v=56", "/fonts/comic-neue-700.woff2?v=56", "/fonts/sora-latin.woff2?v=56", "/fonts/sora-latin-ext.woff2?v=56", "/wave.svg?v=56"];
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
