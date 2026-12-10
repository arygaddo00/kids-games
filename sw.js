// 네트워크 먼저, 안 되면 저장본(오프라인에서도 열림)
var CACHE = 'play-v2';
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "chars.webp", "chars-small.webp", "dino-icon.png", "planet-icon.png", "block.html", "planet.html", "fruit.html", "dino.html", "omok.html", "word.html", "chilgyo.html"];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); })); self.clients.claim(); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(function (r) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r; })
    .catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
