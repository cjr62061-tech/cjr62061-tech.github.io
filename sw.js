const CACHE = "cjr-hub-v2";
const FILES = [
  "./",
  "./index.html",
  "./CJR-hub.png",
  "./manifest.json",
  "./net.js",
  "./storage.js"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(FILES.map(function (f) {
        return c.add(f).catch(function () {});
      }));
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;

  e.respondWith(
    fetch(e.request)
      .then(function (jawab) {
        if (jawab.ok && e.request.url.startsWith(self.location.origin)) {
          const copy = jawab.clone();
          caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        }
        return jawab;
      })
      .catch(function () {
        return caches.match(e.request).then(function (mila) {
          return mila || caches.match("./index.html");
        });
      })
  );
});