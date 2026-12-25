const C = "dhun-v67";
const SHELL = ["/", "/app.css?v=65", "/app.js?v=65", "/manifest.webmanifest?v=62", "/favicon.ico?v=62", "/favicon-32.png?v=62", "/icon-192.png?v=62", "/icon-512.png?v=62", "/apple-touch-icon.png?v=62", "/logo-h2.webp?v=61", "/dhun-mark.webp?v=61", "/logo-splash.webp?v=58", "/fonts/comic-neue-400.woff2?v=59", "/fonts/comic-neue-700.woff2?v=59", "/fonts/inter-latin.woff2?v=57", "/fonts/inter-latin-ext.woff2?v=57", "/wave.svg?v=59"];
const okCT = (u, r) => u === "/" ? (r.headers.get("content-type") || "").includes("text/html") : !(r.headers.get("content-type") || "").includes("text/html"); // v2.1.1 poison guard: HTML kabhi JS/CSS ke naam pe cache/serve na ho
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => Promise.all(SHELL.map(u => fetch(u).then(r => { if (r.ok && okCT(u, r)) return c.put(u, r.clone()); })).then(() => self.skipWaiting())))); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/") || u.pathname.endsWith(".apk") || u.pathname === "/app-version.json" || e.request.headers.has("range")) return;
  const nav = e.request.mode === "navigate";
  // network first (fresh app when online); fail = fail — v2.1.1: HTML ko JS ki jagah serve karna band (splash-stuck poison fix)
  e.respondWith(fetch(e.request).then(r => { if (r.ok && okCT(nav ? "/" : u.pathname, r)) { const cp = r.clone(); caches.open(C).then(c => c.put(nav ? "/" : e.request, cp)); } return r; })
    .catch(() => (nav ? caches.match("/", { ignoreSearch: true }) : caches.match(e.request)).then(r => r || Response.error())));
});
