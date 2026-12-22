const CACHE = "sheets-v1";
const V = "https://www.gstatic.com/firebasejs/10.14.1/";
const FILES = ["./", "index.html", "config.js", V + "firebase-app.js", V + "firebase-auth.js", V + "firebase-firestore.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const url = e.request.url;
  const lib = url.startsWith(V);
  if (e.request.method !== "GET" || !(lib || url.startsWith(self.registration.scope))) return;
  const net = () => fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  });
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(lib ? cached().then(r => r || net()) : net().catch(cached));
});
