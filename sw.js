// =====================================================================
// sw.js : "service worker" = permet à l'appli de s'ouvrir sans Internet.
// À chaque nouvelle version du code, augmenter le numéro ci-dessous.
// =====================================================================
const CACHE = "suividiete-v3";
const FILES = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/style.css",
  "./js/util.js", "./js/foods.js", "./js/store.js", "./js/app.js",
  "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Réseau d'abord (pour avoir la dernière version), sinon le cache (hors ligne)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
