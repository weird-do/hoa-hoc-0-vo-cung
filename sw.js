/* Service worker: lưu toàn bộ app vào bộ nhớ đệm để chạy offline.
 * Khi sửa nội dung, tăng VERSION để thiết bị tải bản mới. */
var VERSION = "hoahoc-v2.0.0";
var ASSETS = [
  "./", "index.html", "manifest.webmanifest", "css/app.css",
  "js/data/elements.js", "js/data/molecules.js",
  "js/core/ui.js", "js/core/store.js", "js/core/view3d.js",
  "js/widgets/atomic.js", "js/widgets/periodic.js", "js/widgets/bonding.js", "js/widgets/reactions.js", "js/widgets/solutions.js", "js/widgets/advanced.js",
  "js/content/curriculum.js", "js/content/glossary.js", "js/content/p1a.js", "js/content/p1b.js", "js/content/p2.js", "js/content/p3.js", "js/content/p4.js", "js/content/x1.js", "js/content/x2.js", "js/content/x3.js", "js/content/x4.js",
  "js/quiz.js", "js/app.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Ưu tiên bộ đệm (chạy offline tức thì); đồng thời cập nhật ngầm khi có mạng
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res && res.ok) cache.put(e.request, res.clone());
        return res;
      }).catch(function () { return hit || cache.match("index.html"); });
      return hit || net;
    });
  }));
});
