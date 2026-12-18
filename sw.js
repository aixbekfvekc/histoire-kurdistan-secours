// Service Worker pour Histoire du Kurdistan (PWA + mode hors ligne)
const CACHE = "hk-cache-v4";
const PRECACHE = [
  "./",
  "./index.html",
  "./histoire.html",
  "./carte.html",
  "./langues-religions.html",
  "./culture.html",
  "./diaspora.html",
  "./quiz.html",
  "./jeux.html",
  "./glossaire-sources.html",
  "./styles.css",
  "./theme.js",
  "./redirect.js",
  "./app.js",
  "./lang.js",
  "./facts.js",
  "./jour-data.js",
  "./data.js",
  "./places.js",
  "./villes.js",
  "./quiz-data.js",
  "./jeux-data.js",
  "./jeux.js",
  "./search-index.js",
  "./soleil.svg",
  "./favicon.svg",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./manifest.webmanifest",
  "./stickers/soleil.svg",
  "./stickers/montagnes.svg",
  "./stickers/flamme.svg",
  "./stickers/grenade.svg",
  "./stickers/tulipe.svg",
  "./stickers/the.svg",
  "./stickers/tembur.svg",
  "./stickers/boussole.svg",
  "./stickers/trophee.svg",
  "./stickers/livre.svg",
  "./stickers/parchemin.svg",
  "./stickers/etincelle.svg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(PRECACHE).catch(function () {});
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate" || (req.headers.get("accept") || "").indexOf("text/html") !== -1) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (r) { return r || caches.match("./index.html"); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (cached) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || net;
    })
  );
});
