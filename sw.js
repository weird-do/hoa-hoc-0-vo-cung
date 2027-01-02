/* Service worker: lưu toàn bộ app vào bộ nhớ đệm để chạy offline.
 * Khi sửa nội dung, tăng VERSION để thiết bị tải bản mới.
 * Kho hợp chất (js/data/compounds/) nằm ở bộ đệm riêng DATA – không bị xoá khi cập nhật app;
 * chỉ tăng DATA khi sinh lại kho bằng tools/gen_compounds.py. */
var VERSION = "hoahoc-v4.11.2";
var DATA = "hoahoc-data-v1";
var ASSETS = [
  "./", "index.html", "manifest.webmanifest", "css/app.css", "css/timeline.css", "css/globe.css", "css/intro.css",
  "js/data/elements.js", "js/data/molecules.js", "js/data/nuclides.js", "js/data/photos.js",
  "js/core/ui.js", "js/core/store.js", "js/core/i18n.js", "js/core/view3d.js",
  "js/widgets/atomic.js", "js/widgets/periodic.js", "js/widgets/bonding.js", "js/widgets/reactions.js", "js/widgets/solutions.js", "js/widgets/advanced.js", "js/widgets/cosmos.js", "js/widgets/cosmos2.js", "js/widgets/path.js", "js/widgets/nuclear.js", "js/widgets/fig.js", "js/widgets/photo.js",
  "js/content/curriculum.js", "js/content/glossary.js", "js/content/fig1a.js", "js/content/fig1a2.js", "js/content/fig1a3.js", "js/content/p0.js", "js/content/fig1b.js", "js/content/fig1b2.js", "js/content/fig1b3.js", "js/content/hypo.js", "js/content/p0b.js", "js/content/hypo2.js", "js/content/fig2a.js", "js/content/fig2b.js", "js/content/fig2c.js", "js/content/p0c.js", "js/content/p0d.js", "js/content/p0e.js", "js/content/path.js", "js/content/l3a.js", "js/content/l3b.js", "js/content/l4a.js", "js/content/l4b.js", "js/content/l5a.js", "js/content/l5b.js", "js/content/l6a.js", "js/content/l6b.js", "js/content/l7a.js", "js/content/l7b.js", "js/content/l8a.js", "js/content/l8b.js", "js/content/p1a.js", "js/content/p1b.js", "js/content/p2.js", "js/content/p3.js", "js/content/p4.js", "js/content/x1.js", "js/content/x2.js", "js/content/x3.js", "js/content/x4.js",
  "js/content/en/meta.js", "js/content/en/p1a.js", "js/content/en/p1b.js", "js/content/en/p2.js", "js/content/en/p3.js", "js/content/en/p4.js", "js/content/en/x1.js", "js/content/en/x2.js", "js/content/en/x3.js", "js/content/en/x4.js",
  "js/timeline/kit.js", "js/timeline/stage.js", "js/timeline/scenes-early.js", "js/timeline/scenes-metal.js", "js/timeline/scenes-alchemy.js", "js/timeline/scenes-birth.js", "js/timeline/scenes-modern.js", "js/timeline/data.js", "js/timeline/view.js", "js/timeline/land.js", "js/timeline/globe.js", "js/timeline/glyph.js", "js/timeline/atlas.js", "js/timeline/years.js", "js/data/globe.json", "js/data/globe-pics.json", "js/data/history/index.json",
  "js/quiz.js", "js/search.js", "js/intro/shaders.js", "js/intro/engine.js", "js/intro/play.js", "js/app.js",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"
];
var DATA_PRE = ["js/data/compounds/index.json"];
var HISTORY = ["h-33c55b666d.json", "h-355ced1f94.json", "h-8fbba1caa6.json", "h-7969bca62f.json", "h-4b2db22917.json", "h-e3c6fdbb82.json", "h-cd6b4b528c.json", "h-00a8764cd9.json", "h-dd2d3087df.json", "h-c1448ffb8d.json", "h-f19fff2826.json", "h-e840c24d40.json", "h-f283c02b6b.json", "h-5b7733b22b.json", "h-5505b884a6.json", "h-7432a9813d.json", "h-62e725fe1c.json", "h-dd366ca9ad.json", "h-d33fa9d2ca.json", "h-947a16d45c.json", "h-465b3ce37c.json", "h-ca2bd79a18.json", "h-44e159314e.json", "h-acbf8b6c37.json", "h-a4cbc511b8.json", "h-420747caf6.json", "h-f9e9670470.json", "h-713ea0120a.json", "h-da7109052b.json", "h-b96c3e5eb7.json", "h-bf7fc6aeba.json", "h-c3f7eebc19.json", "h-4b3916bb6b.json", "h-b03067f350.json", "h-7043636f37.json", "h-51ca95c7d1.json", "h-a9e7e7b3f4.json", "h-98ff393a3f.json", "h-d23a4d5031.json", "h-8266b01c99.json", "h-6b454ac488.json", "h-8f70ddd420.json", "h-8c5c9d10c2.json", "h-86ee9ab58f.json", "h-dd2e3e4841.json", "h-fec13afadc.json", "h-e56e78f9b4.json", "h-bbb1c6676e.json", "h-683f092dea.json", "h-2b44d6a880.json"];
/* Ảnh thật trong bài (img/p/<mã>.webp) – bộ đệm riêng: cập nhật app không phải tải lại. Đổi nội dung một ảnh thì đổi mã của nó. */
var PHOTO = "hoahoc-photo-v1";
var PHOTOS = ["salt", "blood", "virus", "earth", "galaxy", "graphite", "cat", "crt", "thomson", "cosmic", "firstnu", "ruth", "slac", "top", "na49", "iron", "lhc2", "higgsev", "higgs", "positron", "pet", "petct", "hudf", "slit", "htube", "hspec", "laser", "fermilab", "corral", "schr", "dirac", "noether", "wu", "garg", "sun", "sn87", "feyn", "bgp", "hess", "bub1", "bub3", "cyc4", "cyc60", "atlas", "pmt", "icl", "katrin", "mini", "bullet", "lens", "horseshoe", "cmb", "m87", "bohrein", "solvay", "g2ring", "ligo", "lux", "wilczek", "witten", "calabi", "weinberg", "wheeler", "thooft", "penrose", "hawking", "sakharov", "kelvin", "smoke", "mm87", "cdf", "ams", "dom", "einstein", "casimir", "hofst", "massspec", "yukawa", "goepp", "mri", "mossb", "hoylep", "becq", "becqplate", "curies", "irene", "uranin", "paulip", "cockwalt", "fermip", "hahnmeit", "fisapp", "pellet", "cheren", "cattenom", "nif", "jet", "w7x", "iter", "kepler", "casa", "seaborg", "oganes", "geigerc", "cloudch", "tcgen", "pupel", "voyager", "smokedet", "crab", "au100", "bohrp", "flna", "flcu", "flli", "flk", "hetube", "netube", "artube", "xetube", "fraun", "mendel", "mendeltab", "moseley", "gold", "mercury", "lith", "sodium", "potas", "cesium", "chlor", "brom", "iodine", "copper", "silver", "platin", "gallium", "sulfur", "bec", "strider", "wdrop", "gecko", "pasteur", "snow", "halite", "quartz", "pyrite", "naica", "diamond", "wafer", "meissner", "nemat", "quasi", "shecht", "aerogel", "xrd", "pauling", "dryice", "plasma", "milk", "lavois", "cuso4", "kmno4", "bunsen", "therm", "gibbsp", "arrhen", "haber", "phpaper", "volta", "rust", "glow", "fworks", "hydrate", "hinden", "prism", "smoker", "tardi", "franklin", "watson", "crick", "dnaem", "karyo", "ecoli", "cellfl", "hela", "mito", "chlorop", "mendelg", "darwin", "archae", "stroma", "dickin", "trilo", "lucy", "phage", "penic", "purk", "stoma", "reef", "moonf", "peridot", "saf", "everest", "wegener", "lava", "volcano", "crater", "causeway", "stalac", "bif", "aurora", "airlimb", "ozone", "isabel", "thunder", "lightng", "icecore", "mauna", "iceberg", "deadsea", "antarc", "bluedot", "leavitt", "mercur", "venus", "mars", "jupiter", "saturn", "uranus", "neptun", "europa", "encel", "titanm", "pluto", "comet", "bennu", "murch", "eclipse", "payne", "sirius", "pillars", "orion", "hltau", "ringneb", "sn94d", "sgra", "milky", "m51", "androm", "antenn", "lss", "hubblep", "lemaitre", "horn", "webb", "alh", "boot"];
var GLOBE = ["element-10-445c5c", "element-100-61775f", "element-11-44bdde", "element-12-9c85b4", "element-13-d8ba69", "element-14-58bd53", "element-15-98f526", "element-16-b395da", "element-17-06b78c", "element-18-adb1ab", "element-19-fe755c", "element-2-6222a1", "element-20-7fa329", "element-22-59da0e", "element-23-a467b6", "element-24-808c5a", "element-25-6f81f3", "element-26-b8b821", "element-27-77f938", "element-28-1caa8e", "element-29-01749e", "element-3-3ec182", "element-36-d2162c", "element-84-bb4db9", "element-88-b6948e", "marie-curie-f311ba", "pierre-curie-d4a7fa", "william-ramsay-5d7850"];

function fresh(u) { return new Request(u, { cache: "no-cache" }); }

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ASSETS.map(fresh)); }).then(function () {
    // danh mục tìm kiếm của kho hợp chất: cố gắng lưu sẵn, lỗi cũng không chặn cài đặt
    return caches.open(DATA).then(function (d) { return d.addAll(DATA_PRE); }).catch(function () { });
  }).then(function () {
    // ảnh: chỉ tải ảnh chưa có trong máy; lỗi một ảnh không chặn cài đặt
    return caches.open(PHOTO).then(function (c) {
      return Promise.all(PHOTOS.map(function (k) { return "img/p/" + k + ".webp"; }).concat(GLOBE.map(function (k) { return "img/g/" + k + ".webp"; })).map(function (u) { return c.match(u).then(function (hit) { return hit || c.add(u); }).catch(function () { }); }));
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
  var photo = /\/img\/[gp]\//.test(url.pathname);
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
