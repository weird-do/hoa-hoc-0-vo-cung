/* HÌNH MINH HOẠ LỚP 1B – bài 1–3, và bộ khung “bảng hình nhỏ” Chem.figGrid dùng cho mọi bài danh mục.
 * Chem.figGrid(id, chú thích, [[tên ô, (x, y) => hình, trạng thái], …], {c: số cột, h: chiều cao vùng vẽ})
 *   (x, y) là tâm vùng vẽ; trạng thái "n" = phần lớn đã bị loại (✘), "ok" = đã xác nhận (✔). */
(function () {
  var Chem = window.Chem, F = Chem.fig;
  Chem.figGrid = function (id, cap, items, o) {
    o = o || {}; var c = o.c || 3, dh = o.h || 62, gap = 5, pw = (340 - gap * (c - 1)) / c, lines = [], rows = Math.ceil(items.length / c), r, ys = [], y = 0;
    for (r = 0; r < rows; r++) { var m = 1; items.slice(r * c, r * c + c).forEach(function (it) { m = Math.max(m, it[0].split("\n").length); }); lines.push(m); ys.push(y); y += dh + 10 + m * 14 + gap; }
    F(id, y - gap + 1, cap, function (g) {
      return items.map(function (it, i) {
        var R = Math.floor(i / c), n = items.length - R * c, off = n < c ? (340 - n * pw - (n - 1) * gap) / 2 : 0, x = off + (i % c) * (pw + gap), h = dh + 10 + lines[R] * 14, Y = ys[R] + .5;
        var d = function f(a) { return Array.isArray(a) ? a.map(f).join("") : a == null ? "" : a; };
        return '<g class="pn">' + g.bx(x + .6, Y, pw - 1.2, h, "", { r: 9 }) + d(it[1](x + pw / 2, Y + 4 + dh / 2, g, g.K)) + g.t(x + pw / 2, Y + dh + 16, it[0], { z: 11, b: 1, c: it[2] === "n" ? g.K.M : g.K.T }) + (it[2] ? g.t(x + pw - 9, Y + 14, it[2] === "n" ? "✘" : "✔", { z: 12, b: 1, c: it[2] === "n" ? g.K.R : g.K.G }) : "") + "</g>";
      });
    });
  };
  var G = Chem.figGrid;
  /* mảnh ghép dùng chung cho các tệp hình 1B, 2 */
  var B = Chem.figBits = {
    gal: function (g, x, y, s) { s = s || 1; return [g.el(x, y, 30 * s, 10 * s, "#748ffc", 0, 0, 0, .3), g.el(x, y, 20 * s, 6.5 * s, "#91a7ff", 0, 0, 0, .55), g.el(x, y, 8 * s, 5 * s, "#ffd43b")]; },
    halo: function (g, x, y, r) { return g.ci(x, y, r, "#7048e8", "#7048e8", 1.2, "3 3", .22); },
    x: function (g, x, y, s) { s = s || 9; return [g.ln(x - s, y - s, x + s, y + s, g.K.R, 3), g.ln(x + s, y - s, x - s, y + s, g.K.R, 3)]; },
    qm: function (g, x, y, z) { return g.t(x, y, "?", { z: z || 20, b: 1, c: g.K.Y }); },
    pack: function (g, x, y, w, a, c, l) { return g.cv(function (u) { return y - a * Math.exp(-Math.pow((u - x) / (w * .42), 2)) * Math.cos((u - x) * 6.283 / (l || 9)); }, x - w, x + w, c || g.K.A, 2, 0, 1); },
    bh: function (g, x, y, r) { return [g.el(x, y, r * 2, r * .62, "none", "#f59f00", 3.4), g.ci(x, y, r, "#111", "#f59f00", 1.4), g.pa("M" + (x - r * 2) + " " + y + "A" + r * 2 + " " + r * .62 + " 0 0 0 " + (x + r * 2) + " " + y, 0, "#f59f00", 3.4)]; },
    rnd: function (seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; },
    ring: function (g, x, y, r, a, n, c, w) { var s = "", i; for (i = 0; i <= 180; i++) { var t = i * Math.PI / 90, q = r + a * Math.sin(n * t); s += (i ? "L" : "M") + (x + q * Math.cos(t)).toFixed(1) + " " + (y + q * Math.sin(t)).toFixed(1); } return g.pa(s + "Z", 0, c || g.K.A, w || 2.4); }
  };

  /* ================= Bài 1 – câu hỏi mở ================= */
  F("cpgap", 150, "Vi phạm CP đã đo được chỉ giải thích một phần rất nhỏ của lượng vật chất dư. Phần còn lại chưa ai biết đến từ đâu.", function (g) {
    var K = g.K; return [g.bx(40, 12, 76, 108, "cần có\nđể tạo ra\nvũ trụ này", { f: K.A, o: .18, s: K.A, b: 1 }), g.bx(224, 117, 76, 3, "", { f: K.G, s: K.G, r: 1 }), g.t(262, 104, "đã biết", { b: 1, c: K.G }), g.ar(262, 84, 262, 22, K.Y, 2, 1), g.t(290, 62, "?", { z: 28, b: 1, c: K.Y }), g.ln(20, 120, 320, 120, K.M, 1.5), g.t(78, 138, "lượng vật chất dư", { z: 11.5 }), g.t(262, 138, "Mô hình Chuẩn cho", { z: 11.5 }), g.t(170, 70, "≫", { z: 30, b: 1, c: K.M })];
  });
  F("nuord", 172, "Ba khối lượng neutrino có thể xếp theo hai kiểu. Ta đo được khoảng cách giữa các bậc, chưa biết kiểu nào đúng và bậc thấp nhất nằm ở đâu.", function (g) {
    var K = g.K, c = ["#1c7ed6", "#2f9e44", "#e8590c"]; function lv(x, y, k) { return [g.ln(x - 42, y, x + 42, y, c[k], 5), g.t(x + 50, y + 4, "ν" + "₁₂₃"[k], { a: "s", b: 1, z: 13 })]; }
    return [g.ar(14, 146, 14, 14, K.M, 2), g.t(20, 20, "nặng hơn", { a: "s", z: 11, c: K.M }), lv(92, 44, 2), lv(92, 112, 1), lv(92, 124, 0), g.ar(70, 106, 70, 50, K.M, 1.5), g.t(77, 82, "bậc lớn", { a: "s", z: 11 }), g.t(92, 164, "thứ tự thuận", { b: 1 }), lv(256, 44, 1), lv(256, 56, 0), lv(256, 124, 2), g.ar(234, 118, 234, 62, K.M, 1.5), g.t(241, 94, "bậc lớn", { a: "s", z: 11 }), g.t(256, 164, "thứ tự ngược", { b: 1 }), g.t(178, 92, "hay", { z: 13, b: 1, c: K.Y }), g.ln(50, 144, 134, 144, K.M, 1.2, 1), g.ln(214, 144, 298, 144, K.M, 1.2, 1), g.t(174, 148, "0 ở đâu?", { z: 11, c: K.Y, b: 1 })];
  });
  F("hier", 150, "Thang năng lượng, mỗi vạch gấp 10 lần vạch trước. Giữa Higgs và thang Planck là khoảng trống khổng lồ. Vì sao xa đến thế?", function (g) {
    var K = g.K, X = function (e) { return 18 + e * 16; }, i, o = []; for (i = 0; i <= 19; i++) o.push(g.ln(X(i), 74, X(i), i % 5 ? 79 : 83, K.M, 1.2));
    function m(e, up, l, c) { return [g.ball(X(e), 70, 6, c), g.ln(X(e), up ? 62 : 80, X(e), up ? 46 : 96, c, 1.5), g.t(Math.min(X(e), 309), up ? 28 : 110, l, { z: 11, b: 1 })]; }
    return [g.pa("M" + X(4.4) + " 58H" + X(15.6) + "V82H" + X(4.4) + "Z", "rgba(232,165,0,.16)"), g.ln(10, 74, 330, 74, K.M, 2), o, m(0, 0, "proton\n1 GeV", K.p), m(2.1, 1, "Higgs\n125 GeV", K.h), m(4.1, 0, "LHC\n10⁴ GeV", K.A), m(16, 0, "thống nhất?\n10¹⁶ GeV", K.G), m(19, 1, "Planck\n10¹⁹ GeV", K.R), g.t(X(10), 52, "“sa mạc”: 10¹⁷ lần", { b: 1, c: K.Y }), g.t(X(10), 146, "năng lượng tăng dần →", { z: 11, c: K.M })];
  });
  F("scp", 158, "Lực mạnh được phép làm neutron “lệch điện”. Nhưng đo mãi, neutron vẫn cân đối, như một cây kim dừng đúng số 0.", function (g) {
    var K = g.K; function n(x, sh, l, c) { return [g.ci(x, 52, 32, "rgba(108,117,125,.16)", K.n, 2), g.ball(x, 52 - sh, 11, K.p, "+", { z: 15 }), g.ball(x, 52 + sh + (sh ? 0 : 0), 11, K.e, "−", { z: 15, o: sh ? 0 : .0 }), g.t(x, 102, l, { b: 1, c: c, z: 11.5 })]; }
    return [n(64, 16, "được phép\nlệch + và −", K.M), g.ci(176, 52, 32, "rgba(108,117,125,.16)", K.n, 2), g.ball(176, 52, 13, K.G, "0", { z: 14 }), g.t(176, 102, "đo được:\ncân đối", { b: 1, c: K.G, z: 11.5 }), g.pa("M244 60A44 44 0 0 1 332 60", 0, K.L, 7), g.ar(288, 60, 288, 24, K.R, 3), g.ci(288, 60, 5, K.R), g.t(288, 12, "0", { b: 1 }), g.t(238, 76, "−", { b: 1 }), g.t(338, 76, "+", { b: 1, a: "e" }), g.t(288, 102, "vì sao kim\nđúng số 0?", { b: 1, c: K.Y, z: 11.5 }), g.t(170, 150, "lệch nhỏ hơn 1 phần 10 tỉ so với mức “tự nhiên”", { z: 11.5, c: K.M })];
  });
  F("fmass", 212, "Khối lượng của 12 hạt vật chất (mỗi vạch ngang gấp 1000 lần vạch dưới). Không ai biết vì sao có ba cột và vì sao các chấm nằm ở đó.", function (g) {
    var K = g.K, Y = function (e) { return 176 - (Math.log10(e) + 1.2) * 12.6; }, o = [[1, "1 eV"], [1e3, "1 keV"], [1e6, "1 MeV"], [1e9, "1 GeV"], [1e12, "1 TeV"]].map(function (a) { return [g.ln(56, Y(a[0]), 334, Y(a[0]), K.L, 1.2), g.t(50, Y(a[0]) + 4, a[1], { a: "e", z: 11, c: K.M })]; });
    var P = [[104, [["e", 511e3, K.e], ["u", 2.2e6, "#7048e8"], ["d", 4.7e6, "#ae3ec9"]]], [196, [["μ", 105.7e6, K.e], ["c", 1.27e9, "#c2255c"], ["s", 93e6, "#0c8599"]]], [288, [["τ", 1.777e9, K.e], ["t", 172.6e9, "#d9480f"], ["b", 4.18e9, "#495057"]]]];
    return [o, P.map(function (c, i) { return [c[1].map(function (a, j) { return g.ball(c[0] + (j - 1) * 26, Y(a[1]), 10, a[2], a[0], { z: 12 }); }), g.pa("M" + (c[0] - 26) + " " + Y(.5) + "H" + (c[0] + 26) + "V" + (Y(.05) + 6) + "H" + (c[0] - 26) + "Z", K.nu, 0).replace("<path", '<path opacity=".45"'), g.t(c[0], Y(.16) + 5, "ν  < 0,5 eV", { z: 11, b: 1 }), g.t(c[0], 206, "thế hệ " + (i + 1), { b: 1 })]; })];
  });
  F("qround", 132, "Mọi điện tích đã thấy đều nằm đúng trên các vạch ⅓. Không có gì ở giữa hai vạch, và chưa ai biết chắc vì sao.", function (g) {
    var K = g.K, X = function (q) { return 170 + q * 44; }, o = [], i; for (i = -3; i <= 3; i++) o.push([g.ln(X(i), 66, X(i), 78, K.M, 2), g.t(X(i), 94, ["−1", "−⅔", "−⅓", "0", "+⅓", "+⅔", "+1"][i + 3], { b: 1 })]);
    return [g.ln(20, 72, 320, 72, K.M, 2), o, g.ball(X(-3), 46, 12, K.e, "e"), g.q(X(-1), 46, "d", 12), g.ball(X(0), 46, 12, K.nu, "ν"), g.q(X(2), 46, "u", 12), g.ball(X(3), 46, 12, K.p, "p"), [-2.5, -1.5, -.5, .5, 1.5, 2.5].map(function (v) { return g.t(X(v), 70, "✘", { z: 11, c: K.R }); }), g.t(170, 20, "điện tích (tính theo điện tích proton)", { z: 11.5, c: K.M }), g.t(170, 122, "giữa các vạch: chưa bao giờ thấy hạt nào", { b: 1, z: 11.5 })];
  });
  F("pspin", 142, "Spin ½ của proton ghép từ đâu? Spin của ba quark chỉ góp khoảng 30%.", function (g) {
    var K = g.K; return [g.ci(62, 60, 44, "rgba(112,72,232,.12)", "#7048e8", 1.6), g.q(46, 48, "u", 11), g.q(78, 48, "u", 11), g.q(62, 78, "d", 11), g.co(54, 56, 60, 68, K.Y, 3), g.co(58, 46, 68, 46, K.Y, 3), g.ar(62, 14, 62, -2, K.R, 3), g.pa("M24 94Q62 122 100 94", 0, K.M, 2), g.head(102, 92, -.8, K.M, 9), g.t(62, 136, "proton, spin ½", { b: 1 }),
      g.bx(130, 34, 58, 38, "≈ 30%", { f: "#7048e8", s: "#7048e8", c: "#fff", b: 1, r: 4 }), g.bx(188, 34, 142, 38, "?", { f: K.Y, o: .25, s: K.Y, b: 1, z: 18, r: 4 }), g.t(159, 92, "spin của\nquark", { z: 11.5, b: 1 }), g.t(259, 92, "spin của gluon +\nchuyển động bên trong", { z: 11.5, b: 1 }), g.t(230, 22, "chia phần spin", { z: 11.5, c: K.M })];
  });
  F("ymgap", 144, "Câu hỏi triệu đô: chứng minh rằng giữa chân không và trạng thái nhẹ nhất của lực mạnh luôn có một khoảng trống.", function (g) {
    var K = g.K; return [g.ar(26, 128, 26, 10, K.M, 2), g.t(32, 18, "năng lượng", { a: "s", z: 11, c: K.M }), g.ln(60, 122, 210, 122, K.T, 3), g.t(220, 126, "chân không", { a: "s", b: 1 }), g.ln(60, 58, 210, 58, K.A, 3), g.ln(60, 44, 210, 44, K.A, 2), g.ln(60, 34, 210, 34, K.A, 1.5), g.co(222, 46, 246, 46, K.Y, 4), g.t(254, 42, "hạt nhẹ nhất", { a: "s", b: 1 }), g.t(254, 57, "ghép từ gluon", { a: "s", z: 11, c: K.M }), g.pa("M60 62H210V118H60Z", "rgba(232,165,0,.15)"), g.ar(82, 90, 82, 62, K.Y, 2), g.ar(82, 90, 82, 118, K.Y, 2), g.t(146, 86, "khoảng trống > 0", { b: 1 }), g.t(146, 102, "chưa ai chứng minh", { z: 11, c: K.M })];
  });
  F("vacmet", 152, "Chân không của ta có thể chỉ nằm trong một hõm nông. Nếu có hõm sâu hơn, về lí thuyết nó có thể “chui hầm” sang đó.", function (g) {
    var K = g.K, f = function (x) { return 96 - 26 * Math.exp(-Math.pow((x - 158) / 24, 2)) * 1.9 + 10 * Math.exp(-Math.pow((x - 98) / 26, 2)) + 40 * Math.exp(-Math.pow((x - 246) / 34, 2)) - 70 * Math.exp(-(x - 24) / 14) - 60 * Math.exp((x - 330) / 18); };
    return [g.cv(f, 26, 318, K.A, 3), g.ball(98, f(98) - 10, 9, K.p), g.t(98, f(98) - 26, "ta ở đây?", { b: 1 }), g.t(246, f(246) + 14, "hõm sâu hơn", { b: 1 }), g.ar(112, f(98) - 8, 214, f(214) - 8, K.R, 2, 1), g.t(200, 84, "chui hầm", { z: 11, c: K.R, b: 1, a: "s" }), g.t(158, 32, "rào chắn", { z: 11, c: K.M }), g.t(26, 140, "thời gian chờ ≫ tuổi vũ trụ", { a: "s", z: 11.5, c: K.G, b: 1 })];
  });
  F("rotc", 172, "Tốc độ sao quay quanh thiên hà. Nếu chỉ có vật chất nhìn thấy, sao ở xa phải chạy chậm dần. Đo thật thì không chậm lại.", function (g) {
    var K = g.K, a = function (x) { var r = (x - 44) / 30; return 134 - 92 * r / (0.55 + r); }, b = function (x) { var r = (x - 44) / 30; return 134 - 175 * r / Math.pow(1 + r, 2.1); };
    return [g.ar(44, 134, 332, 134, K.M, 1.6), g.ar(44, 134, 44, 12, K.M, 1.6), g.t(332, 150, "xa tâm thiên hà →", { a: "e", z: 11, c: K.M }), g.t(50, 18, "tốc độ sao", { a: "s", z: 11, c: K.M }), g.cv(a, 46, 320, K.A, 3), g.cv(b, 46, 320, K.Y, 2.6, 1), [80, 120, 160, 200, 240, 280, 316].map(function (x) { return g.ball(x, a(x), 3.6, K.A); }), g.t(226, 40, "đo được", { b: 1, c: K.A }), g.t(296, 102, "dự đoán", { b: 1, c: K.Y }), g.ar(196, a(196) + 8, 196, b(196) - 6, K.M, 1.5, 1), g.t(204, 84, "thiếu khối lượng", { a: "s", z: 11 }), g.t(170, 167, "hình vẽ sơ lược", { z: 11, c: K.M })];
  });
  F("vac120", 150, "Lí thuyết trường đoán năng lượng chân không lớn hơn số đo chừng này lần: số 1 kèm 120 số 0.", function (g) {
    var K = g.K, z = "1" + new Array(121).join("0"), i, o = []; for (i = 0; i < 121; i += 31) o.push('<text x="170" y="' + (46 + i / 31 * 18) + '" text-anchor="middle" font-size="13.5" font-family="ui-monospace,Menlo,monospace" fill="' + K.R + '">' + z.substr(i, 31) + "</text>");
    return [g.t(170, 20, "dự đoán ÷ đo được =", { b: 1 }), o, g.t(170, 126, "số nguyên tử trong vũ trụ thấy được “chỉ” có 80 số 0", { z: 11.5, c: K.M }), g.t(170, 144, "sai số 1 hay 2 số 0 đã bị coi là lớn", { z: 11.5, c: K.M })];
  });
  F("qgr", 174, "Hai lí thuyết đúng tuyệt vời, mỗi cái một nơi. Chỗ vừa rất nặng vừa rất nhỏ thì chưa có lí thuyết nào.", function (g) {
    var K = g.K, i, o = []; for (i = 0; i < 5; i++) o.push(g.cv(function (x) { return 52 + i * 9 + 13 * Math.exp(-Math.pow((x - 72) / 18, 2)); }, 16, 128, K.L, 1.6));
    return [g.ci(104, 76, 74, "rgba(28,126,214,.10)", K.A, 1.6), g.ci(236, 76, 74, "rgba(112,72,232,.10)", "#7048e8", 1.6), o, g.ball(72, 58, 13, "#f59f00"), g.t(84, 116, "tương đối rộng", { b: 1, z: 11.5 }), g.t(84, 131, "rất nặng", { z: 11, c: K.M }), B.pack(g, 268, 58, 34, 20, "#7048e8", 11), g.t(256, 116, "cơ học lượng tử", { b: 1, z: 11.5 }), g.t(256, 131, "rất nhỏ", { z: 11, c: K.M }), g.ci(170, 60, 15, "#111", "#f59f00", 2.5), g.t(170, 96, "?", { z: 24, b: 1, c: K.Y }), g.t(170, 169, "tâm lỗ đen · khoảnh khắc đầu của Vụ Nổ Lớn", { z: 11.5, b: 1 })];
  });
  F("measq", 132, "Trước khi đo: hạt trải ra như sóng. Sau khi đo: chỉ thấy ở một chỗ. Chuyện gì xảy ra ở giữa thì còn tranh luận.", function (g) {
    var K = g.K; return [B.pack(g, 66, 56, 50, 28, K.A, 14), g.t(66, 108, "trước: sóng khả năng", { z: 11.5, b: 1 }), g.ar(122, 56, 142, 56, K.M, 2), g.bx(146, 30, 50, 52, "đo", { b: 1, z: 14 }), B.qm(g, 171, 24, 20), g.ar(200, 56, 220, 56, K.M, 2), g.ln(230, 72, 326, 72, K.L, 2), g.ball(292, 62, 9, K.A), g.t(278, 108, "sau: một vị trí", { z: 11.5, b: 1 }), g.t(170, 128, "quy tắc xác suất thì đã được kiểm chứng ✔", { z: 11.5, c: K.G, b: 1 })];
  });
  F("g2p", 170, "Mômen từ của muon (phần lẻ của a, đơn vị 10⁻¹¹). Năm 2021 lí thuyết và số đo rời nhau; năm 2025 chúng chạm nhau.", function (g) {
    var K = g.K, X = function (v) { return 118 + (v - 1700) * .43; };
    function p(y, v, s, l, c) { return [g.t(8, y + 4, l, { a: "s", z: 11.5, b: 1 }), g.ln(X(v - s), y, X(v + s), y, c, 2.6), g.ln(X(v - s), y - 5, X(v - s), y + 5, c, 2.2), g.ln(X(v + s), y - 5, X(v + s), y + 5, c, 2.2), g.ball(X(v), y, 5, c)]; }
    return [g.t(8, 16, "Năm 2021", { a: "s", b: 1, z: 13 }), p(36, 1810, 43, "lí thuyết (2020)", K.Y), p(58, 2061, 41, "đo", K.A), g.t(334, 40, "lệch ✘", { a: "e", b: 1, c: K.R, z: 11.5 }), g.ln(8, 78, 332, 78, K.L, 1), g.t(8, 96, "Năm 2025", { a: "s", b: 1, z: 13 }), p(114, 2033, 62, "lí thuyết mới", K.Y), p(136, 2071.5, 14.5, "đo (Fermilab)", K.A), g.t(334, 118, "khớp ✔", { a: "e", b: 1, c: K.G, z: 11.5 }), [1800, 1900, 2000, 2100].map(function (v) { return [g.ln(X(v), 148, X(v), 153, K.M, 1.4), g.t(X(v), 166, "" + v, { z: 11, c: K.M })]; }), g.ln(X(1750), 148, X(2150), 148, K.M, 1.4)];
  });

  /* ================= Bài 2 – hạt giả định ================= */
  G("hyp1", "Sáu hạt giả định đầu bảng. Viền nét đứt nghĩa là chưa ai tìm thấy.", [
    ["Graviton", function (x, y, g, K) { return [g.ball(x - 36, y, 12, "#f59f00"), g.ball(x + 36, y, 12, K.A), g.ball(x, y, 9, K.R, "G", { d: 1, z: 11 }), g.ar(x - 12, y, x - 22, y, K.M, 1.6), g.ar(x + 12, y, x + 22, y, K.M, 1.6)]; }],
    ["Axion", function (x, y, g, K) { return [[-18, -6, 6, 18].map(function (d) { return g.ar(x + d, y + 26, x + d, y - 24, K.L, 1.6); }), g.ball(x - 38, y, 8, K.G, "a", { d: 1, z: 11 }), g.ar(x - 28, y, x - 4, y, K.G, 1.8, 1), g.wv(x, y, x + 48, y, K.Y, 5, 10, { h: 1 })]; }],
    ["WIMP", function (x, y, g, K) { return [g.nuc(x + 14, y + 2, 5, 7, 6), g.ball(x - 42, y - 20, 8, "#7048e8", "", { d: 1 }), g.ar(x - 34, y - 16, x - 4, y - 4, "#7048e8", 1.8, 1), g.ar(x + 30, y + 8, x + 46, y + 20, K.M, 1.8), g.em(x + 36, y - 10, "✨", 18)]; }],
    ["Neutrino trơ", function (x, y, g, K) { return [g.bx(x - 12, y - 28, 9, 56, "", { r: 2, f: K.L }), g.bx(x + 6, y - 28, 9, 56, "", { r: 2, f: K.L }), g.ar(x - 30, y, x + 46, y, K.nu, 2, 1), g.ball(x - 38, y, 10, K.nu, "ν", { d: 1, z: 12 })]; }],
    ["Photon tối", function (x, y, g, K) { return [g.wv(x - 48, y - 14, x + 48, y - 14, K.Y, 5, 12), g.wv(x - 48, y + 16, x + 48, y + 16, "#7048e8", 5, 12), g.ln(x, y - 8, x, y + 10, K.M, 2, 1), g.t(x + 6, y + 4, "trộn nhẹ", { a: "s", z: 11, c: K.M })]; }],
    ["Majorana", function (x, y, g, K) { return [g.ball(x - 28, y, 14, K.nu, "ν"), g.t(x, y + 6, "=", { z: 18, b: 1 }), g.ball(x + 28, y, 14, K.nu, "ν̄"), g.t(x, y - 14, "?", { z: 16, b: 1, c: K.Y })]; }]
  ]);
  G("hyp2", "Sáu hạt giả định tiếp theo. Glueball được lực mạnh dự đoán chắc nhất trong nhóm này.", [
    ["Đơn cực từ", function (x, y, g, K) { return [[0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4; return g.ar(x + 14 * Math.cos(a), y + 14 * Math.sin(a), x + 28 * Math.cos(a), y + 28 * Math.sin(a), K.R, 1.8); }), g.ball(x, y, 12, K.R, "N", { d: 1 })]; }],
    ["Leptoquark", function (x, y, g, K) { return [g.q(x - 40, y, "u", 10), g.ar(x - 28, y, x - 14, y, K.M, 1.8), g.ball(x, y, 12, K.G, "LQ", { d: 1, z: 11 }), g.ar(x + 14, y, x + 28, y, K.M, 1.8), g.ball(x + 40, y, 10, K.e, "e")]; }],
    ["Z′ và W′", function (x, y, g, K) { return [g.ball(x - 32, y + 12, 9, K.w, "Z"), g.ball(x + 16, y, 24, K.w, "Z′", { d: 1, z: 15 }), g.t(x - 32, y - 8, "91 GeV", { z: 11, c: K.M })]; }],
    ["Boson X, Y", function (x, y, g, K) { return [g.q(x - 38, y - 12, "u", 9), g.q(x - 38, y + 12, "u", 9), g.ar(x - 28, y - 10, x - 14, y - 3, K.M, 1.6), g.ar(x - 28, y + 10, x - 14, y + 3, K.M, 1.6), g.ball(x, y, 11, K.R, "X", { d: 1 }), g.ar(x + 13, y - 3, x + 27, y - 11, K.M, 1.6), g.ar(x + 13, y + 3, x + 27, y + 11, K.M, 1.6), g.ball(x + 38, y - 14, 9, K.ep, "e⁺", { z: 11 }), g.q(x + 38, y + 13, "~d", 9)]; }],
    ["Glueball", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(232,165,0,.12)", K.Y, 1.6), g.co(x - 16, y - 8, x + 14, y - 12, "#e03131", 4), g.co(x - 14, y + 12, x + 16, y + 8, "#1971c2", 4), g.co(x + 18, y - 8, x + 14, y + 12, "#2f9e44", 3.4)]; }],
    ["Preon", function (x, y, g, K) { return [g.ci(x, y, 27, "rgba(112,72,232,.14)", "#7048e8", 2), g.ball(x - 10, y - 8, 7, K.Y, "", { d: 1 }), g.ball(x + 11, y - 5, 7, K.Y, "", { d: 1 }), g.ball(x - 1, y + 11, 7, K.Y, "", { d: 1 })]; }]
  ]);
  G("hyp3", "Bốn ô đầu phần lớn đã bị loại (✘). Hai ô cuối vẫn đang được tìm.", [
    ["Tachyon", function (x, y, g, K) { return [g.wv(x - 44, y + 14, x + 20, y + 14, K.Y, 4, 10, { h: 1 }), g.t(x + 26, y + 18, "c", { a: "s", b: 1 }), g.ar(x - 44, y - 10, x + 34, y - 10, K.R, 3), g.t(x + 40, y - 6, "?", { b: 1, c: K.R })]; }, "n"],
    ["Thế hệ thứ tư", function (x, y, g, K) { return [0, 1, 2, 3].map(function (i) { return [g.bx(x - 44 + i * 21, y - 24, 18, 48, "", { d: i === 3, f: i === 3 ? "none" : K.A, o: i === 3 ? 0 : .25, r: 4 }), g.t(x - 35 + i * 21, y + 5, "" + (i + 1), { b: 1, c: i === 3 ? K.R : K.T })]; }); }, "n"],
    ["Quark tự do", function (x, y, g, K) { return [g.q(x, y, "u", 13), g.t(x, y + 28, "+⅔ một mình", { z: 11, c: K.M })]; }, "n"],
    ["Lỗ đen tí hon\nở LHC", function (x, y, g, K) { return [g.ar(x - 46, y, x - 12, y, K.p, 2), g.ar(x + 46, y, x + 12, y, K.p, 2), g.ci(x, y, 9, "#111", "#f59f00", 2)]; }, "n"],
    ["Hạt X17", function (x, y, g, K) { return [g.nuc(x - 28, y, 4, 4, 6.5), g.ar(x - 10, y, x + 6, y, K.G, 2, 1), g.t(x - 1, y - 8, "X?", { z: 11, b: 1, c: K.G }), g.ar(x + 9, y - 1, x + 38, y - 18, K.e, 2), g.ar(x + 9, y + 1, x + 38, y + 18, K.ep, 2), g.t(x + 46, y - 16, "e⁻", { z: 11 }), g.t(x + 46, y + 22, "e⁺", { z: 11 })]; }],
    ["Hạt siêu đối xứng", function (x, y, g, K) { return [g.ball(x - 26, y, 12, K.e, "e"), g.ln(x, y - 26, x, y + 26, "#74c0fc", 4), g.ball(x + 28, y, 17, K.e, "ẽ", { d: 1, z: 15 })]; }]
  ]);

  /* ================= Bài 3 – khung lí thuyết ================= */
  F("susy", 156, "Siêu đối xứng: mỗi hạt có một “bạn đời” trong gương, spin chênh ½. Cột phải chưa ai tìm thấy, nên phải nặng hơn nhiều.", function (g) {
    var K = g.K, r = [["e", K.e, "½", "ẽ", "0"], ["q", "#7048e8", "½", "q̃", "0"], ["g", K.Y, "1", "g̃", "½"], ["γ", "#e67700", "1", "γ̃", "½"]];
    return [g.t(76, 16, "đã biết ✔", { b: 1, c: K.G }), g.t(264, 16, "bạn đời ?", { b: 1, c: K.Y }), g.bx(166, 4, 8, 148, "", { f: "#74c0fc", o: .5, s: "#339af0", r: 3 }), r.map(function (a, i) { var y = 40 + i * 31; return [g.ball(112, y, 11, a[1], a[0]), g.t(88, y + 4, "spin " + a[2], { a: "e", z: 11.5, c: K.M }), g.ball(226, y, 13, a[1], a[3], { d: 1, z: 13 }), g.t(250, y + 4, "spin " + a[4], { a: "s", z: 11.5, c: K.M }), g.ar(130, y, 158, y, K.L, 1.5), g.ar(182, y, 206, y, K.L, 1.5)]; })];
  });
  F("gutrun", 176, "Độ mạnh của ba lực thay đổi theo năng lượng. Trong Mô hình Chuẩn ba đường suýt gặp nhau; thêm siêu đối xứng, chúng gặp gần như một điểm.", function (g) {
    var K = g.K, c = ["#1c7ed6", "#2f9e44", "#e03131"], a0 = [59, 29.6, 8.5], sm = [-4.1, 3.1667, 7], ss = [-6.6, -1, 3];
    function pan(x, b, l, m) { var X = function (e) { return x + (e - 2) * 9.2; }, Y = function (v) { return 138 - v * 1.95; }; return [g.ln(x, 138, x + 152, 138, K.M, 1.5), g.ln(x, 138, x, 18, K.M, 1.5), a0.map(function (v, i) { var f = function (e) { var L = (e - 1.96) * 2.302585 / 6.28319; if (!m) return v + b[i] * L; var e1 = Math.min(e, 3), L1 = (e1 - 1.96) * 2.302585 / 6.28319, L2 = Math.max(0, e - 3) * 2.302585 / 6.28319; return v + sm[i] * L1 + b[i] * L2; }; return g.cv(function (px) { return Y(f(2 + (px - x) / 9.2)); }, x + 1, x + 150, c[i], 2.6); }), g.t(x + 76, 170, l, { b: 1 }), g.t(X(3), 152, "10³", { z: 11, c: K.M }), g.t(X(16), 152, "10¹⁶ GeV", { z: 11, c: K.M })]; }
    return [pan(16, sm, "Mô hình Chuẩn", 0), pan(184, ss, "thêm siêu đối xứng", 1), g.t(4, 11, "1 / độ mạnh", { a: "s", z: 11, c: K.M }), g.t(64, 30, "điện từ", { a: "s", z: 11, b: 1, c: c[0] }), g.t(60, 80, "yếu", { a: "s", z: 11, b: 1, c: c[1] }), g.t(60, 120, "mạnh", { a: "s", z: 11, b: 1, c: c[2] })];
  });
  F("pdec", 144, "Thuyết thống nhất lớn đoán proton sẽ rã, để lại chớp sáng trong bể nước. Canh hàng chục năm: chưa thấy lần nào.", function (g) {
    var K = g.K; return [g.had(44, 56, 26, ["u", "u", "d"]), g.t(44, 98, "proton", { b: 1 }), g.ar(78, 56, 108, 56, K.M, 2.4), g.t(93, 46, "?", { b: 1, c: K.Y, z: 16 }), g.ball(130, 34, 12, K.ep, "e⁺"), g.ball(130, 78, 12, "#7048e8", "π⁰", { z: 11 }), g.t(130, 114, "chưa thấy", { b: 1, c: K.R, z: 11.5 }), g.bx(180, 10, 150, 98, "", { f: "#1c7ed6", o: .14, s: "#1c7ed6" }), [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return [g.ci(188 + i * 16.8, 16, 4, "#ffd43b", "#e67700", 1), g.ci(188 + i * 16.8, 102, 4, "#ffd43b", "#e67700", 1)]; }), g.t(255, 54, "50 000 tấn nước", { b: 1 }), g.t(255, 72, "≈ 10³⁴ proton để canh", { z: 11.5 }), g.t(170, 136, "nếu rã theo kiểu này: tuổi thọ > 2,4 × 10³⁴ năm", { b: 1, z: 11.5 })];
  });
  F("toe", 214, "Giấc mơ thống nhất: mỗi lần hai lực hoá ra là một, bức tranh gọn lại. Hai bậc trên cùng chưa có bằng chứng.", function (g) {
    var K = g.K; function b(x, y, w, l, c, d) { return g.bx(x, y, w, 25, l, { b: 1, z: 11.5, s: c || K.L, d: d, f: d ? "none" : K.C2 }); }
    return [b(4, 184, 58, "điện", 0), b(66, 184, 58, "từ", 0), b(128, 184, 64, "yếu", 0), b(196, 184, 64, "mạnh", 0), b(264, 184, 72, "hấp dẫn", 0), g.ln(33, 184, 60, 163, K.M, 1.5), g.ln(95, 184, 68, 163, K.M, 1.5), b(14, 138, 100, "điện từ ✔", K.G), g.ln(64, 138, 100, 117, K.M, 1.5), g.ln(160, 184, 126, 117, K.M, 1.5), b(48, 92, 132, "điện – yếu ✔", K.G), g.ln(114, 92, 150, 71, K.M, 1.5, 1), g.ln(228, 184, 178, 71, K.M, 1.5, 1), b(92, 46, 146, "thống nhất lớn ?", K.Y, 1), g.ln(165, 46, 200, 27, K.M, 1.5, 1), g.ln(300, 184, 226, 27, K.M, 1.5, 1), b(130, 2, 160, "thuyết vạn vật ?", K.R, 1)];
  });
  F("strg", 148, "Trong lý thuyết dây, mọi hạt là cùng một loại dây tí hon. Rung khác nhau thì trông như hạt khác nhau.", function (g) {
    var K = g.K; return [["n=2", 44, 2, K.e, "như electron"], ["n=3", 128, 4, "#7048e8", "như quark"], ["n=5", 212, 6, K.Y, "như photon"], ["n=8", 296, 9, K.R, "như graviton"]].map(function (a) { return [B.ring(g, a[1], 46, 26, 5, a[2], a[3], 2.6), g.t(a[1], 98, a[4], { z: 11.5, b: 1 })]; }).concat([g.t(170, 122, "một sợi dây nhỏ hơn proton cỡ 10²⁰ lần", { z: 11.5, c: K.M }), g.t(170, 140, "chưa máy nào nhìn được nhỏ như thế", { z: 11.5, c: K.M })]);
  });
  F("mweb", 196, "Năm phiên bản dây 10 chiều có thể là năm góc nhìn của một lí thuyết 11 chiều chung: thuyết M.", function (g) {
    var K = g.K, L = ["Loại I", "Loại IIA", "Loại IIB", "Lai SO(32)", "Lai E₈×E₈"], P = L.map(function (l, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [170 + 118 * Math.cos(a), 100 + 74 * Math.sin(a), l]; });
    return [P.map(function (p, i) { var q = P[(i + 1) % 5]; return [g.ln(p[0], p[1], q[0], q[1], K.L, 2), g.ln(p[0], p[1], 170, 100, K.M, 1.5, 1)]; }), g.ci(170, 100, 31, K.C, "#7048e8", 2.4), g.t(170, 98, "thuyết M", { b: 1 }), g.t(170, 113, "11 chiều", { z: 11, c: K.M }), P.map(function (p) { return g.bx(p[0] - 40, p[1] - 13, 80, 26, p[2], { b: 1, z: 11.5, f: K.C }); })];
  });
  G("qgs", "Sáu hướng khác để ghép hấp dẫn với lượng tử. Chưa hướng nào kiểm chứng được.", [
    ["Hấp dẫn\nlượng tử vòng", function (x, y, g, K) { var o = [], P = [[-34, -14], [-12, -22], [14, -18], [36, -8], [-26, 10], [0, 2], [24, 14], [-6, 24]], E = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [4, 5], [5, 6], [3, 6], [4, 7], [5, 7], [6, 7]]; E.forEach(function (e) { o.push(g.ln(x + P[e[0]][0], y + P[e[0]][1], x + P[e[1]][0], y + P[e[1]][1], K.A, 2)); }); return [o, P.map(function (p) { return g.ci(x + p[0], y + p[1], 3.4, K.R); })]; }],
    ["An toàn\ntiệm cận", function (x, y, g, K) { return [g.ln(x - 44, y + 26, x + 44, y + 26, K.M, 1.4), g.ln(x - 44, y + 26, x - 44, y - 26, K.M, 1.4), g.cv(function (u) { var t = (u - x + 44) / 22; return y + 24 - 36 * t * t / (1 + t * t); }, x - 43, x + 42, K.G, 2.6), g.ln(x - 40, y - 14, x + 44, y - 14, K.M, 1.2, 1), g.t(x + 8, y - 18, "ngừng tăng", { z: 11, c: K.M })]; }],
    ["Tập nhân quả", function (x, y, g, K) { var P = [[0, 26], [-20, 10], [18, 8], [-32, -8], [-4, -6], [26, -12], [-16, -26], [10, -26]], E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [4, 7], [5, 7]]; return [E.map(function (e) { return g.ar(x + P[e[0]][0], y + P[e[0]][1], x + P[e[1]][0] * .92, y + P[e[1]][1] + 3, K.M, 1.3); }), P.map(function (p) { return g.ci(x + p[0], y + p[1], 3.6, K.A); })]; }],
    ["Toàn ảnh", function (x, y, g, K) { return [g.ci(x, y, 27, "rgba(112,72,232,.12)", "#7048e8", 3.5, "3 3"), g.em(x, y + 7, "🍎", 20)]; }],
    ["Bọt không –\nthời gian", function (x, y, g, K) { return [0, 1, 2, 3].map(function (i) { return g.cv(function (u) { return y - 18 + i * 12 + (2 + i * 1.2) * Math.sin(u * (.35 + .13 * i) + i * 2) * Math.cos(u * .23 + i); }, x - 46, x + 46, K.A, 1.8, 0, 1); }); }],
    ["Độ dài nhỏ nhất", function (x, y, g, K) { return [g.ln(x - 46, y + 4, x + 46, y + 4, K.M, 2), [-46, -23, 0, 23, 46].map(function (d) { return g.ln(x + d, y - 4, x + d, y + 12, K.M, 2); }), g.ar(x + 11, y - 8, x + 1, y - 8, K.R, 1.6), g.ar(x + 13, y - 8, x + 22, y - 8, K.R, 1.6), g.t(x + 12, y - 15, "1,6×10⁻³⁵ m", { z: 11, b: 1 }), g.t(x, y + 26, "nhỏ hơn: vô nghĩa?", { z: 11, c: K.M })]; }]
  ]);
  F("xdim", 156, "Chiều phụ cuộn nhỏ: từ xa, sợi dây trông như một đường. Lại gần mới thấy con kiến còn đi vòng quanh được.", function (g) {
    var K = g.K; return [g.ln(20, 70, 134, 70, K.M, 3), g.em(76, 66, "🐜", 13), g.t(77, 104, "nhìn từ xa:\nmột chiều", { b: 1 }), g.ar(146, 70, 172, 70, K.A, 2.4), g.t(159, 60, "phóng to", { z: 11, c: K.M }), g.pa("M194 40H318A11 30 0 0 1 318 100H194A11 30 0 0 1 194 40Z", "rgba(28,126,214,.14)", K.A, 2), g.el(194, 70, 11, 30, K.C2, K.A, 2), g.em(258, 62, "🐜", 22), g.ar(274, 66, 304, 66, K.R, 2.2), g.pa("M250 76Q236 92 250 98", 0, K.R, 2.2), g.head(254, 99, .3, K.R, 9), g.t(256, 124, "lại gần: có chiều cuộn tròn", { b: 1, z: 11.5 }), g.t(170, 150, "chiều phụ có thể ở khắp nơi nhưng quá nhỏ để thấy", { z: 11.5, c: K.M })];
  });
  F("leak", 158, "Chiều phụ “lớn”: mọi thứ bị giữ trên tấm màng của ta, riêng hấp dẫn rò ra ngoài nên trông yếu.", function (g) {
    var K = g.K, i, o = []; for (i = 0; i < 7; i++) o.push(g.ar(170, 78, 170 + 120 * Math.cos(-.3 - i * .42), 78 + 62 * Math.sin(-.3 - i * .42), K.R, 1.8, 1));
    return [g.pa("M20 122L82 66H326L262 122Z", "rgba(28,126,214,.18)", K.A, 1.8), o, g.ball(170, 84, 12, "#f59f00"), g.wv(110, 100, 158, 90, K.Y, 4, 10), g.co(184, 92, 226, 98, "#2f9e44", 4), g.t(292, 82, "màng của ta", { b: 1, z: 11.5 }), g.t(100, 116, "ánh sáng", { z: 11 }), g.t(232, 114, "lực mạnh", { z: 11 }), g.t(60, 18, "hấp dẫn", { b: 1, c: K.R }), g.t(170, 150, "hấp dẫn đã kiểm tra tới 0,05 mm: chưa thấy rò", { z: 11.5, b: 1 })];
  });
  F("comph", 130, "Pion trông như một hạt, thật ra là một cặp quark. Biết đâu boson Higgs cũng vậy?", function (g) {
    var K = g.K; return [g.had(82, 48, 32, ["u", "~d"]), g.t(82, 104, "pion: hạt ghép ✔", { b: 1, c: K.G }), g.t(170, 54, "giống?", { b: 1, c: K.Y, z: 13 }), g.ci(258, 48, 32, "rgba(232,165,0,.15)", K.h, 2, 1), g.ball(244, 48, 11, K.R, "?", { d: 1 }), g.ball(272, 48, 11, K.R, "?", { d: 1 }), g.co(248, 40, 268, 40, K.M, 3), g.t(258, 104, "Higgs: ghép ?", { b: 1, c: K.Y }), g.t(170, 124, "hiện nay Higgs vẫn trông như một điểm", { z: 11.5, c: K.M })];
  });
  F("seesw", 132, "Cơ chế bập bênh: neutrino “xoay phải” càng nặng thì neutrino thường càng nhẹ.", function (g) {
    var K = g.K; return [g.pa("M154 104L170 70L186 104Z", K.C2, K.M, 2), g.ln(52, 48, 288, 92, K.T, 4), g.ball(66, 34, 9, K.nu, "ν"), g.t(66, 18, "rất nhẹ ✔", { b: 1, z: 11.5 }), g.ball(262, 62, 25, K.R, "N", { d: 1, z: 17 }), g.t(262, 28, "rất nặng ?", { b: 1, z: 11.5 }), g.t(170, 124, "nặng × nhẹ ≈ không đổi", { b: 1, c: K.M })];
  });
  G("itp", "Cùng một thí nghiệm, sáu câu chuyện. Năm ô đầu cho dự đoán giống nhau ở mọi phép thử đã làm; ô cuối đã bị loại.", [
    ["Copenhagen", function (x, y, g, K) { return [B.pack(g, x - 22, y, 20, 18, K.A, 8), g.ar(x + 2, y, x + 16, y, K.M, 2), g.ball(x + 32, y, 7, K.A), g.t(x + 32, y + 24, "đo", { z: 11, c: K.M })]; }],
    ["Nhiều thế giới", function (x, y, g, K) { return [g.ln(x - 44, y, x - 12, y, K.A, 2.4), g.pa("M" + (x - 12) + " " + y + "Q" + (x + 4) + " " + y + " " + (x + 24) + " " + (y - 18), 0, K.A, 2.4), g.pa("M" + (x - 12) + " " + y + "Q" + (x + 4) + " " + y + " " + (x + 24) + " " + (y + 18), 0, K.A, 2.4), g.em(x + 36, y - 11, "🐱", 16), g.em(x + 36, y + 24, "😿", 16)]; }],
    ["Sóng dẫn đường", function (x, y, g, K) { return [g.cv(function (u) { return y + 8 + 9 * Math.sin((u - x) / 7); }, x - 46, x + 46, K.A, 2.2), g.ball(x + 11, y - 7, 6, K.R), g.ar(x + 19, y - 10, x + 36, y - 12, K.R, 1.8)]; }],
    ["Sụp đổ\nkhách quan", function (x, y, g, K) { return [B.pack(g, x - 24, y + 2, 19, 16, K.A, 8), g.em(x, y - 10, "⚡", 16), g.ar(x - 3, y + 4, x + 12, y + 4, K.M, 2), g.ln(x + 20, y + 20, x + 44, y + 20, K.L, 2), g.ln(x + 32, y + 18, x + 32, y - 18, K.A, 4)]; }],
    ["QBism", function (x, y, g, K) { return [g.em(x - 24, y + 11, "🧑", 28), g.bx(x - 4, y - 26, 48, 28, "70% ?", { b: 1, z: 11, r: 10 }), g.t(x + 20, y + 22, "niềm tin", { z: 11, c: K.M })]; }],
    ["Biến ẩn cục bộ", function (x, y, g, K) { return [g.ball(x - 28, y, 13, K.A), g.ball(x + 28, y, 13, K.A), g.bx(x - 36, y - 6, 16, 12, "A", { z: 11, b: 1, r: 2, f: "#fff", c: "#222" }), g.bx(x + 20, y - 6, 16, 12, "B", { z: 11, b: 1, r: 2, f: "#fff", c: "#222" }), g.t(x, y + 28, "giấu sẵn đáp án", { z: 11, c: K.M })]; }, "n"]
  ]);
})();
