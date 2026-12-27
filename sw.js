/* Service worker: lưu toàn bộ app vào bộ nhớ đệm để chạy offline.
 * Khi sửa nội dung, tăng VERSION để thiết bị tải bản mới.
 * Kho hợp chất (js/data/compounds/) nằm ở bộ đệm riêng DATA – không bị xoá khi cập nhật app;
 * chỉ tăng DATA khi sinh lại kho bằng tools/gen_compounds.py. */
var VERSION = "hoahoc-v4.4.0";
var DATA = "hoahoc-data-v1";
var ASSETS = [
  "./", "index.html", "manifest.webmanifest", "css/app.css", "css/timeline.css",
  "js/data/elements.js", "js/data/molecules.js", "js/data/nuclides.js", "js/data/photos.js",
  "js/core/ui.js", "js/core/store.js", "js/core/i18n.js", "js/core/view3d.js",
  "js/widgets/atomic.js", "js/widgets/periodic.js", "js/widgets/bonding.js", "js/widgets/reactions.js", "js/widgets/solutions.js", "js/widgets/advanced.js", "js/widgets/cosmos.js", "js/widgets/cosmos2.js", "js/widgets/path.js", "js/widgets/nuclear.js", "js/widgets/fig.js", "js/widgets/photo.js",
  "js/content/curriculum.js", "js/content/glossary.js", "js/content/fig1a.js", "js/content/fig1a2.js", "js/content/fig1a3.js", "js/content/p0.js", "js/content/fig1b.js", "js/content/fig1b2.js", "js/content/fig1b3.js", "js/content/hypo.js", "js/content/p0b.js", "js/content/hypo2.js", "js/content/fig2a.js", "js/content/fig2b.js", "js/content/fig2c.js", "js/content/p0c.js", "js/content/p0d.js", "js/content/p0e.js", "js/content/path.js", "js/content/l3a.js", "js/content/l3b.js", "js/content/l4a.js", "js/content/l4b.js", "js/content/l5a.js", "js/content/l5b.js", "js/content/l6a.js", "js/content/l6b.js", "js/content/l7a.js", "js/content/l7b.js", "js/content/l8a.js", "js/content/l8b.js", "js/content/p1a.js", "js/content/p1b.js", "js/content/p2.js", "js/content/p3.js", "js/content/p4.js", "js/content/x1.js", "js/content/x2.js", "js/content/x3.js", "js/content/x4.js",
  "js/content/en/meta.js", "js/content/en/p1a.js", "js/content/en/p1b.js", "js/content/en/p2.js", "js/content/en/p3.js", "js/content/en/p4.js", "js/content/en/x1.js", "js/content/en/x2.js", "js/content/en/x3.js", "js/content/en/x4.js",
  "js/timeline/kit.js", "js/timeline/stage.js", "js/timeline/scenes-early.js", "js/timeline/scenes-metal.js", "js/timeline/scenes-alchemy.js", "js/timeline/scenes-birth.js", "js/timeline/scenes-modern.js", "js/timeline/data.js", "js/timeline/view.js", "js/timeline/land.js", "js/timeline/years.js", "js/data/history/index.json",
  "js/quiz.js", "js/search.js", "js/app.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"
];
var DATA_PRE = ["js/data/compounds/index.json"];
var HISTORY = ["h-290c4e667a.json", "h-077b7e7587.json", "h-73eeb16398.json", "h-d15050535d.json", "h-c558822882.json", "h-e90176f9d4.json", "h-bef1b2ca0e.json", "h-9e0b8e4056.json", "h-a5bb964a5f.json", "h-eb5d68dc90.json", "h-5ba4437fd4.json", "h-ef7350d941.json", "h-9ed10c588c.json", "h-9f857ec326.json", "h-9d4e7b209d.json", "h-c666a969e9.json", "h-6d1b48f3ec.json", "h-2cc4b82b22.json", "h-958346ac86.json"];
/* Ảnh thật trong bài (img/p/<mã>.webp) – bộ đệm riêng: cập nhật app không phải tải lại. Đổi nội dung một ảnh thì đổi mã của nó. */
var PHOTO = "hoahoc-photo-v1";
var PHOTOS = ["salt", "blood", "virus", "earth", "galaxy", "graphite", "cat", "crt", "thomson", "cosmic", "firstnu", "ruth", "slac", "top", "na49", "iron", "lhc2", "higgsev", "higgs", "positron", "pet", "petct", "hudf", "slit", "htube", "hspec", "laser", "fermilab", "corral", "schr", "dirac", "noether", "wu", "garg", "sun", "sn87", "feyn", "bgp", "hess", "bub1", "bub3", "cyc4", "cyc60", "atlas", "pmt", "icl", "katrin", "mini", "bullet", "lens", "horseshoe", "cmb", "m87", "bohrein", "solvay", "g2ring", "ligo", "lux", "wilczek", "witten", "calabi", "weinberg", "wheeler", "thooft", "penrose", "hawking", "sakharov", "kelvin", "smoke", "mm87", "cdf", "ams", "dom", "einstein", "casimir", "hofst", "massspec", "yukawa", "goepp", "mri", "mossb", "hoylep", "becq", "becqplate", "curies", "irene", "uranin", "paulip", "cockwalt", "fermip", "hahnmeit", "fisapp", "pellet", "cheren", "cattenom", "nif", "jet", "w7x", "iter", "kepler", "casa", "seaborg", "oganes", "geigerc", "cloudch", "tcgen", "pupel", "voyager", "smokedet", "crab", "au100", "bohrp", "flna", "flcu", "flli", "flk", "hetube", "netube", "artube", "xetube", "fraun", "mendel", "mendeltab", "moseley", "gold", "mercury", "lith", "sodium", "potas", "cesium", "chlor", "brom", "iodine", "copper", "silver", "platin", "gallium", "sulfur", "bec", "strider", "wdrop", "gecko", "pasteur", "snow", "halite", "quartz", "pyrite", "naica", "diamond", "wafer", "meissner", "nemat", "quasi", "shecht", "aerogel", "xrd", "pauling", "dryice", "plasma", "milk", "lavois", "cuso4", "kmno4", "bunsen", "therm", "gibbsp", "arrhen", "haber", "phpaper", "volta", "rust", "glow", "fworks", "hydrate", "hinden", "prism", "smoker", "tardi", "franklin", "watson", "crick", "dnaem", "karyo", "ecoli", "cellfl", "hela", "mito", "chlorop", "mendelg", "darwin", "archae", "stroma", "dickin", "trilo", "lucy", "phage", "penic", "purk", "stoma", "reef", "moonf", "peridot", "saf", "everest", "wegener", "lava", "volcano", "crater", "causeway", "stalac", "bif", "aurora", "airlimb", "ozone", "isabel", "thunder", "lightng", "icecore", "mauna", "iceberg", "deadsea", "antarc", "bluedot", "leavitt", "mercur", "venus", "mars", "jupiter", "saturn", "uranus", "neptun", "europa", "encel", "titanm", "pluto", "comet", "bennu", "murch", "eclipse", "payne", "sirius", "pillars", "orion", "hltau", "ringneb", "sn94d", "sgra", "milky", "m51", "androm", "antenn", "lss", "hubblep", "lemaitre", "horn", "webb", "alh", "boot"];

function fresh(u) { return new Request(u, { cache: "no-cache" }); }

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS.map(fresh)); }).then(function () {
    // danh mục tìm kiếm của kho hợp chất: cố gắng lưu sẵn, lỗi cũng không chặn cài đặt
    return caches.open(DATA).then(function (d) { return d.addAll(DATA_PRE); }).catch(function () { });
  }).then(function () {
    // ảnh: chỉ tải ảnh chưa có trong máy; lỗi một ảnh không chặn cài đặt
    return caches.open(PHOTO).then(function (c) {
      return Promise.all(PHOTOS.map(function (k) { var u = "img/p/" + k + ".webp"; return c.match(u).then(function (hit) { return hit || c.add(u); }).catch(function () { }); }));
    }).catch(function () { });
  }).then(function () {
    return caches.open(DATA).then(function (d) {
      return Promise.all(HISTORY.map(function (n) { var u = "js/data/history/" + n; return d.match(u).then(function (hit) { return hit || d.add(u); }).catch(function () { }); }));
    }).catch(function () { });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return /^hoahoc-(?:data-|photo-)?v\d+(?:\.\d+)*$/.test(k) && k !== VERSION && k !== DATA && k !== PHOTO; }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    return caches.open(DATA).then(function (d) {
      return d.keys().then(function (reqs) {
        return Promise.all(reqs.map(function (r) { var m = /\/js\/data\/history\/([^\/?]+)/.exec(r.url); return m && HISTORY.indexOf(m[1]) < 0 ? d.delete(r) : null; }));
      });
    }).catch(function () { });
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // Kho hợp chất và ảnh thật: ưu tiên bộ đệm, chỉ tải mạng khi chưa có (dữ liệu tĩnh)
  var photo = url.pathname.indexOf("/img/p/") >= 0;
  if (photo || url.pathname.indexOf("/js/data/compounds/") >= 0 || url.pathname.indexOf("/js/data/history/h-") >= 0) {
    e.respondWith(caches.open(photo ? PHOTO : DATA).then(function (cache) {
      return cache.match(e.request, { ignoreSearch: true }).then(function (hit) {
        return hit || fetch(e.request).then(function (res) { if (res && res.ok) cache.put(e.request, res.clone()); return res; });
      });
    }));
    return;
  }
  // App: ưu tiên bộ đệm (chạy offline tức thì); đồng thời cập nhật ngầm khi có mạng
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
