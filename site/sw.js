// v2.1.1: Service Worker hata diya gaya — ye version sirf purane registered devices ko heal karta hai:
// sab caches delete + khud unregister + khuli tabs reload. Uske baad site seedha network se chalti hai.
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then(cs => cs.forEach(c => { try { if (c.url) c.navigate(c.url); } catch (err) {} }))
  );
});
self.addEventListener("fetch", () => {}); // koi interception nahi — sab kuch seedha network
