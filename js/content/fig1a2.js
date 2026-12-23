/* HÌNH MINH HOẠ LỚP 1A – bài 7–12 */
(function () {
  var F = window.Chem.fig;
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  /* ---------- Bài 7 ---------- */
  F("magnet", 158, "Mạt sắt xếp theo từ trường: thứ có mặt ở mọi điểm quanh nam châm dù mắt không thấy.", function (g) {
    var K = g.K, o = []; [18, 34, 52, 70].forEach(function (h, i) { var w = 46 + i * 22; [-1, 1].forEach(function (s) { o.push(g.pa("M118 " + (79 + s * 8) + "C" + (118 - w) + " " + (79 + s * h * 1.25) + " " + (222 + w) + " " + (79 + s * h * 1.25) + " 222 " + (79 + s * 8), 0, K.M, 2.4, "7 5")); }); });
    return [o, g.bx(112, 66, 58, 26, "N", { f: "#e03131", s: "#e03131", c: "#fff", b: 1, r: 4, z: 15 }), g.bx(170, 66, 58, 26, "S", { f: "#1971c2", s: "#1971c2", c: "#fff", b: 1, r: 4, z: 15 }), g.pa("M112 79H20M228 79H320", 0, K.M, 2.4, "7 5"), g.t(300, 24, "từ trường", { b: 1 })];
  });
  F("ripple", 122, "Trường electron có ở khắp nơi. Chỗ nào trường gợn lên thành một “gói sóng”, ta thấy một electron ở đó.", function (g) {
    var K = g.K, o = []; [28, 48, 68, 88].forEach(function (y, i) { var a = [4, 12, 12, 4][i]; o.push(g.cv(function (x) { return y - a * Math.exp(-Math.pow((x - 190) / 26, 2)) * Math.cos((x - 190) / 5.2); }, 8, 332, K.e, 1.8)); });
    return [o, g.t(60, 112, "trường yên lặng", { c: K.M }), g.t(196, 112, "gợn sóng = electron", { b: 1 })];
  });
  F("higgs3", 160, "Càng nhiều mối nối với trường Higgs thì hạt càng nặng. Photon không nối với trường nên không có khối lượng.", function (g) {
    var K = g.K, o = [], i, j; for (i = 0; i < 13; i++) for (j = 0; j < 7; j++) o.push(g.ci(94 + i * 11 + (j % 2) * 5, 12 + j * 22, 1.7, K.h, 0, 0, 0, .7));
    function lane(y, b, n, l, m) { var s = []; for (var k = 0; k < n; k++) { var a = k / n * 6.283; s.push(g.ln(186, y, 186 + 24 * Math.cos(a), y + 20 * Math.sin(a), K.h, 2)); } return [g.t(6, y + 1, l, { a: "s", b: 1 }), g.t(334, y + 5, m, { a: "e", b: 1, z: 11 }), s, b]; }
    return [o, lane(26, g.wv(160, 26, 216, 26, K.Y, 5, 12, { h: 1, w: 2.4 }), 0, "photon", "0"), lane(78, g.ball(186, 78, 8, K.e, "e"), 3, "electron", "0,5 MeV"), lane(130, g.ball(186, 130, 13, "#d9480f", "t"), 14, "quark top", "172 600 MeV")];
  });
  F("lhc", 156, "LHC: hai chùm proton chạy ngược chiều trong vòng 27 km rồi đâm nhau, đôi khi sinh ra boson Higgs.", function (g) {
    var K = g.K; return [g.em(28, 26, "🏔️", 24), g.el(130, 82, 116, 56, "none", K.A, 4), g.el(130, 82, 108, 49, "none", K.R, 2.4), g.head(120, 26, Math.PI, K.A, 12), g.head(142, 33, 0, K.R, 11), g.t(130, 78, "27 km", { b: 1, z: 17 }), g.t(130, 95, "sâu ≈ 100 m dưới đất", { c: K.M, z: 11 }), g.pa("M130 116l5 10l12-5l-5 12l12 5l-12 4l5 12l-12-5l-5 11l-5-11l-12 5l5-12l-12-4l12-5l-5-12l12 5z", "rgba(250,176,5,.6)", K.Y), g.ar(152, 134, 256, 100, K.M, 1.8), g.ball(280, 92, 18, K.h, "H"), g.t(280, 126, "125 GeV", { b: 1 }), g.wv(290, 76, 322, 44, K.Y, 3.5, 9), g.wv(272, 74, 262, 36, K.Y, 3.5, 9), g.t(292, 32, "2 photon", { z: 11 })];
  });
  F("twomass", 120, "Cân nặng của bạn đến từ đâu: khoảng 1% từ trường Higgs, 99% từ năng lượng lực mạnh.", function (g) {
    var K = g.K; return [g.em(38, 74, "🧍", 58), g.t(38, 100, "100%", { b: 1 }), g.t(84, 30, "trường Higgs", { a: "s", b: 1 }), g.t(84, 46, "khối lượng quark và electron", { a: "s", c: K.M, z: 11 }), g.bx(290, 20, 4, 24, "", { f: K.h, s: K.h, r: 1 }), g.t(302, 37, "≈ 1%", { a: "s", b: 1 }), g.t(84, 76, "năng lượng lực mạnh", { a: "s", b: 1 }), g.t(270, 76, "≈ 99%", { a: "s", b: 1 }), g.bx(84, 84, 248, 20, "bên trong proton và neutron", { f: K.q, s: K.q, c: "#fff", r: 4, z: 11 })];
  });
  F("muatom", 142, "Muon nặng gấp 207 lần electron nên quay sát hạt nhân hơn khoảng 200 lần.", function (g) {
    var K = g.K; return [g.ci(80, 60, 54, "rgba(28,126,214,.15)", K.e, 1.5), g.ci(80, 60, 3, K.p), g.ball(80, 6, 6, K.e), g.t(80, 132, "hydrogen thường", { b: 1 }), g.ci(204, 60, 1.6, K.G), g.t(204, 84, "hydrogen\nmuon", { z: 11 }), g.pa("M206 58L262 26M206 62L262 94", 0, K.M, 1, "2 3"), g.ci(286, 60, 40, K.C2, K.M, 2), g.ci(286, 60, 27, "rgba(47,158,68,.18)", K.G, 1.5), g.ball(286, 60, 6, K.p), g.ball(286, 33, 7, "#2b8a3e", "μ"), g.t(286, 118, "phóng to 100 lần", { c: K.M, z: 11 }), g.t(246, 134, "nhỏ hơn ≈ 200 lần", { b: 1 })];
  });
  /* ---------- Bài 8 ---------- */
  F("mirror", 172, "Mỗi hạt có một phản hạt: cùng khối lượng, ngược điện tích. Ghép lại được cả phản nguyên tử.", function (g) {
    var K = g.K; function at(x, c1, l1, c2, l2, s) { return [g.ci(x, 124, 34, "none", K.M, 1.2, 1), g.ball(x, 124, 13, c1, l1), g.ball(x + s * 34, 124, 9, c2, l2)]; }
    return [g.bx(164, 4, 12, 162, "", { f: "#74c0fc", o: .5, s: "#339af0", r: 3 }), g.t(84, 14, "vật chất", { b: 1 }), g.t(256, 14, "phản vật chất", { b: 1 }), g.ball(84, 38, 12, K.e, "e⁻"), g.ball(256, 38, 12, K.ep, "e⁺"), g.t(20, 42, "−1"), g.t(320, 42, "+1"), g.ball(84, 72, 14, K.p, "p"), g.ball(256, 72, 14, "#1971c2", "p̄"), g.t(20, 76, "+1"), g.t(320, 76, "−1"), at(84, K.p, "p", K.e, "e⁻", -1), at(256, "#1971c2", "p̄", K.ep, "e⁺", 1), g.t(20, 164, "H", { b: 1 }), g.t(320, 164, "H̄", { b: 1 })];
  });
  F("afall", 130, "ALPHA-g (2023): thả phản hydrogen ra, nó rơi xuống như vật chất thường.", function (g) {
    var K = g.K; function a(x, c, d, l) { return [g.ci(x, 28, 18, "none", K.M, 1.2, 1), g.ball(x, 28, 8, c), g.ball(x + 18, 28, 5, d), g.ar(x, 52, x, 94, K.G, 3.4), g.t(x + 32, 32, l, { a: "s", b: 1 })]; }
    return [a(56, K.p, K.e, "hydrogen"), a(204, "#1971c2", K.ep, "phản hydrogen"), g.pa("M4 104H336V126H4Z", "#2f9e44", 0), g.t(170, 119, "Trái Đất kéo cả hai xuống", { c: "#fff", b: 1, z: 11 })];
  });
  F("paircr", 122, "Tạo cặp: photon đủ năng lượng đi gần hạt nhân biến thành một electron và một positron.", function (g) {
    var K = g.K; return [g.wv(10, 56, 150, 56, K.Y, 6, 13, { h: 1, w: 2.4 }), g.t(74, 34, "photon ≥ 1,022 MeV", { b: 1 }), g.nuc(166, 86, 6, 6, 4.8), g.t(166, 121, "hạt nhân", { z: 11, c: K.M }), g.pa("M158 56Q220 52 268 20", 0, K.e, 2.6), g.pa("M158 56Q220 62 268 94", 0, K.ep, 2.6), g.ball(280, 16, 12, K.e, "e⁻"), g.ball(280, 98, 12, K.ep, "e⁺"), g.t(170, 14, "năng lượng → vật chất", { c: K.M, z: 11 })];
  });
  F("pet", 162, "Chụp PET: positron gặp electron, sinh hai photon bay ngược chiều. Vòng máy dò bắt cả hai để định vị khối u.", function (g) {
    var K = g.K, o = []; for (var i = 0; i < 24; i++) { var a = i / 24 * 6.283, on = i === 2 || i === 14; o.push('<g transform="translate(' + (110 + 70 * Math.cos(a)).toFixed(1) + " " + (80 + 70 * Math.sin(a)).toFixed(1) + ") rotate(" + (a * 57.3).toFixed(0) + ')"><rect x="-6" y="-7" width="12" height="14" rx="2" fill="' + (on ? K.Y : K.C2) + '" stroke="' + K.M + '"/></g>'); }
    var x = 112, y = 81, dx = Math.cos(.5236), dy = Math.sin(.5236);
    return [o, g.el(110, 80, 46, 34, "rgba(232,89,12,.16)", K.p, 1.4), g.ci(x, y, 7, K.R, 0, 0, 0, .8), g.wv(x + 8 * dx, y + 8 * dy, x + 60 * dx, y + 60 * dy, K.Y, 4, 10, { h: 1 }), g.wv(x - 8 * dx, y - 8 * dy, x - 62 * dx, y - 62 * dy, K.Y, 4, 10, { h: 1 }), g.t(200, 46, "511 keV mỗi photon", { a: "s", b: 1, z: 11.5 }), g.ci(206, 74, 5, K.R), g.t(218, 78, "nơi positron gặp electron", { a: "s", z: 10 }), g.bx(200, 92, 12, 13, "", { f: K.Y, s: K.M, r: 2 }), g.t(218, 103, "máy dò sáng lên", { a: "s", z: 11 })];
  });
  F("amgram", 92, "Huỷ 1 g phản vật chất với 1 g vật chất, so với quả bom Hiroshima (khoảng 6,3×10¹³ J).", function (g) {
    var K = g.K; return [g.t(6, 18, "1 g + 1 g huỷ nhau", { a: "s", b: 1 }), g.bx(6, 24, 252, 18, "", { f: K.R, s: K.R, r: 4 }), g.t(264, 38, "1,8×10¹⁴ J", { a: "s", b: 1, z: 11.5 }), g.t(6, 60, "bom Hiroshima", { a: "s" }), g.bx(6, 66, 88, 18, "", { f: K.M, s: K.M, r: 4 }), g.t(100, 80, "6,3×10¹³ J", { a: "s", b: 1, z: 11.5 })];
  });
  F("border", 122, "Nếu có thiên hà phản vật chất, vùng ranh giới sẽ loé tia gamma. Kính thiên văn không thấy điều đó.", function (g) {
    var K = g.K; return [g.em(62, 64, "🌌", 46), g.em(278, 64, "🌌", 46), g.t(62, 90, "vật chất", { b: 1 }), g.t(278, 90, "phản vật chất?", { b: 1 }), g.ln(170, 6, 170, 92, K.R, 2, 1), [[20, 1], [50, -1], [78, 1]].map(function (a) { return [g.pa("M170 " + (a[0] - 8) + "l3 5l5-2l-2 5l5 2l-5 2l2 5l-5-2l-3 5l-3-5l-5 2l2-5l-5-2l5-2l-2-5l5 2z", K.Y), g.wv(170 + a[1] * 10, a[0], 170 + a[1] * 58, a[0] - 8, K.Y, 3.5, 9, { h: 1 })]; }), g.t(170, 112, "tia gamma như thế này: không quan sát thấy ✘", { c: K.R, b: 1, z: 11.5 })];
  });
  /* ---------- Bài 9 ---------- */
  F("stairs", 122, "Dốc: đứng ở độ cao nào cũng được. Cầu thang: chỉ đứng được trên từng bậc. Năng lượng lượng tử giống cầu thang.", function (g) {
    var K = g.K; return [g.pa("M10 92L146 24V92Z", K.C2, K.M, 2), g.ball(84, 44, 9, K.M), g.t(78, 112, "liên tục (đời thường)", { b: 1, z: 11.5 }), g.pa("M190 92V74H224V56H258V38H292V20H326V92Z", "rgba(28,126,214,.15)", K.A, 2), g.ball(207, 65, 8.5, K.e), g.ball(275, 29, 8.5, K.e), g.pa("M214 54Q232 14 262 20", 0, K.G, 2, 1), g.head(265, 21, .3, K.G, 8), g.t(258, 112, "từng bậc (lượng tử)", { b: 1, z: 11.5 })];
  });
  F("spectrum", 96, "“Vân tay” ánh sáng của hydrogen: chỉ bốn màu nhìn thấy, ứng với bốn cú nhảy của electron.", function (g) {
    var K = g.K, X = function (n) { return 10 + (n - 390) * 1.07; }; return ['<rect x="8" y="22" width="324" height="42" rx="6" fill="#0b0d14"/>', [[410, "#8b5cf6"], [434, "#4f6bff"], [486, "#22d3ee"], [656, "#ff3b30"]].map(function (a, i) { return [g.ln(X(a[0]), 25, X(a[0]), 61, a[1], 4), g.t(X(a[0]) + (i === 0 ? -4 : i === 1 ? 6 : 0), 80, a[0] + "", { b: 1, z: 11.5 })]; }), g.t(332, 14, "bước sóng (nanômét) →", { a: "e", c: K.M, z: 11 }), g.t(8, 14, "hydrogen", { a: "s", b: 1 })];
  });
  F("slit", 172, "Hai khe hẹp: mỗi electron để lại một chấm, nhưng hàng nghìn chấm xếp thành vân sóng.", function (g) {
    var K = g.K, R = rnd(77), o = [], n = 0, P = function (y) { var u = (y - 76) / 70; return Math.pow(Math.cos(u * 11), 2) * Math.exp(-u * u * 2.2); };
    while (n < 430) { var y = 6 + 140 * R(); if (R() < P(y)) { o.push('<circle cx="' + (234 + 34 * R()).toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.1"/>'); n++; } }
    var h = "M284 6"; for (var i = 6; i <= 146; i += 2) h += "L" + (284 + 40 * P(i)).toFixed(1) + " " + i;
    return [g.bx(2, 64, 36, 24, "nguồn", { z: 10.5 }), g.ball(46, 76, 4, K.e), g.ar(54, 76, 96, 76, K.e, 1.6, 1), [6, 66, 92].map(function (a, i) { return g.bx(110, a, 7, [52, 18, 54][i], "", { f: K.M, s: K.M, r: 1 }); }), [62, 88].map(function (y) { return [18, 34, 50, 66, 82].map(function (r) { return g.pa("M" + (117 + r * .5) + " " + (y - r * .86) + "A" + r + " " + r + " 0 0 1 " + (117 + r * .5) + " " + (y + r * .86), 0, K.e, 1); }); }).join("").replace(/stroke-width/g, 'opacity=".45" stroke-width'), g.bx(230, 4, 42, 144, "", { r: 3 }), '<g fill="' + K.e + '">' + o.join("") + "</g>", g.pa(h, 0, K.R, 2), g.t(113, 164, "hai khe", { b: 1, z: 11.5 }), g.t(251, 164, "màn", { b: 1, z: 11.5 }), g.t(312, 164, "số chấm", { z: 11, c: K.R })];
  });
  F("orbitno", 134, "Electron không chạy vòng quanh như hành tinh. Ta chỉ biết nơi nào dễ gặp nó hơn.", function (g) {
    var K = g.K, R = rnd(5), o = []; for (var i = 0; i < 420; i++) { var a = R() * 6.283, r = -10.5 * (Math.log(R() + 1e-6) + Math.log(R() + 1e-6) + Math.log(R() + 1e-6)) / 2, z = R() * 2 - 1, q = Math.sqrt(1 - z * z); if (r < 52) o.push('<circle cx="' + (254 + r * q * Math.cos(a)).toFixed(1) + '" cy="' + (54 + r * z).toFixed(1) + '" r="1.2"/>'); }
    return [g.el(86, 54, 56, 24, "none", K.M, 1.6), g.ball(86, 54, 9, K.p, "+"), g.ball(138, 45, 7, K.e), g.ln(40, 14, 132, 96, K.R, 4), g.t(86, 122, "quỹ đạo ✘", { b: 1, c: K.R }), '<g fill="' + K.e + '" opacity=".75">' + o.join("") + "</g>", g.ball(254, 54, 5, K.p), g.t(254, 122, "đám mây xác suất ✔", { b: 1, c: K.G })];
  });
  F("heis", 142, "Biết rõ vị trí thì vận tốc mờ đi, và ngược lại. Không thể rõ cả hai cùng lúc.", function (g) {
    var K = g.K, f = function (x0, s) { return function (x) { return 42 - 26 * Math.exp(-Math.pow((x - x0) / s, 2)) * Math.cos((x - x0) / 3.2); }; }; function m(x, y, on, l) { return [g.bx(x, y, 60, 9, "", { r: 4 }), g.bx(x, y, on ? 14 : 56, 9, "", { f: on ? K.G : K.R, s: "none", r: 4 }), g.t(x - 6, y + 9, l, { a: "e", z: 11 })]; }
    return [g.cv(f(84, 11), 12, 156, K.e, 2, 0, 1), g.cv(f(254, 52), 178, 332, K.e, 2, 0, 1), g.t(84, 84, "gói sóng hẹp", { b: 1, z: 11.5 }), g.t(254, 84, "gói sóng rộng", { b: 1, z: 11.5 }), m(92, 96, 1, "độ mờ vị trí"), m(92, 116, 0, "độ mờ vận tốc"), m(270, 96, 0, "vị trí"), m(270, 116, 1, "vận tốc")];
  });
  F("sg", 132, "Stern–Gerlach (1922): chùm nguyên tử qua nam châm tách làm đúng hai vệt, không phải một dải liền.", function (g) {
    var K = g.K; return [g.bx(6, 54, 34, 24, "lò", { z: 11 }), g.ln(40, 66, 112, 66, K.A, 2.6), g.pa("M112 30H190V44L151 58L112 44Z", "#e03131"), g.pa("M112 102H190V84H112Z", "#1971c2"), g.t(151, 26, "nam châm", { z: 11, c: K.M }), g.pa("M112 66Q190 66 268 32", 0, K.A, 2.4), g.pa("M112 66Q190 66 268 100", 0, K.A, 2.4), g.bx(270, 10, 8, 112, "", { r: 2 }), g.el(274, 30, 7, 10, K.A), g.el(274, 102, 7, 10, K.A), g.t(288, 34, "spin ↑", { a: "s", b: 1 }), g.t(288, 106, "spin ↓", { a: "s", b: 1 }), g.t(288, 70, "trống", { a: "s", z: 11, c: K.M }), g.t(58, 98, "chùm nguyên tử", { z: 11, c: K.M })];
  });
  F("fbseat", 136, "Fermion mỗi ghế một hạt nên phải lên ghế cao hơn. Boson thì ngồi chung một ghế bao nhiêu cũng được.", function (g) {
    var K = g.K, o = [], i; for (i = 0; i < 4; i++) o.push(g.ln(26, 98 - i * 25, 132, 98 - i * 25, K.M, 2), g.ball(79, 89 - i * 25, 8.5, K.q)); for (i = 0; i < 4; i++) o.push(g.ln(206, 98 - i * 25, 312, 98 - i * 25, K.M, 2)); for (i = 0; i < 11; i++) o.push(g.ball(214 + i * 9, 90 - (i % 2) * 3, 7, K.R));
    return [o, g.t(79, 116, "fermion", { b: 1 }), g.t(79, 131, "“khó gần”", { c: K.M, z: 11 }), g.t(259, 116, "boson", { b: 1 }), g.t(259, 131, "“thích tụ tập”", { c: K.M, z: 11 })];
  });
  F("pauli", 96, "Mỗi ô chứa tối đa hai electron, và spin của chúng phải ngược nhau.", function (g) {
    var K = g.K; function b(x, a, ok, s) { return [g.bx(x, 8, 62, 44, "", { r: 6, s: ok ? K.G : K.R, w: 2 }), a.map(function (u, i) { var X = x + 31 + (i - (a.length - 1) / 2) * 18; return u ? g.ar(X, 44, X, 16, K.e, 2.6) : g.ar(X, 16, X, 44, K.e, 2.6); }), g.t(x + 31, 70, ok ? "✔ được" : "✘ cấm", { b: 1, c: ok ? K.G : K.R }), g.t(x + 31, 86, s, { z: 11, c: K.M })]; }
    return [b(8, [1], 1, "1 electron"), b(95, [1, 0], 1, "spin ngược"), b(182, [1, 1], 0, "cùng spin"), b(269, [1, 0, 1], 0, "3 electron")];
  });
  /* ---------- Bài 10 ---------- */
  F("gens", 188, "Ba thế hệ: mỗi cột là bản sao nặng hơn của cột trước. Mọi vật quanh ta chỉ dùng cột I.", function (g) {
    var K = g.K; return [[["u", "d", "e"], 0, "I", "vật chất thường"], [["c", "s", "μ"], 1, "II", "sống rất ngắn"], [["t", "b", "τ"], 2, "III", "sống rất ngắn"]].map(function (a) { var x = 58 + a[1] * 112, r = [10, 14, 18][a[1]]; return [g.bx(x - 52, 4, 104, 180, "", { r: 12, s: a[1] ? K.L : K.G, w: a[1] ? 1.2 : 2.2 }), g.t(x, 22, "Thế hệ " + a[2], { b: 1 }), g.q(x - 23, 52, a[0][0], r), g.q(x + 23, 52, a[0][1], r), g.ball(x - 23, 104, r, "#2b8a3e", a[0][2]), g.ball(x + 23, 104, 8, K.nu, "ν", { d: 1 }), g.t(x, 152, a[1] ? "nặng hơn" : "nhẹ nhất", { z: 11 }), g.t(x, 172, a[3], { z: 11, c: a[1] ? K.M : K.G, b: !a[1] })]; });
  });
  F("blanks", 104, "Các ô trống lần lượt được lấp đúng như dự đoán.", function (g) {
    var K = g.K; return [g.ln(20, 72, 322, 72, K.M, 2), g.head(330, 72, 0, K.M, 9), [["W", "Z", 1983, 44], ["t", 0, 1995, 142], ["ν_τ", 0, 2000, 200], ["H", 0, 2012, 292]].map(function (a) { var x = a[3], c = a[0] === "W" ? K.w : a[0] === "t" ? "#d9480f" : a[0] === "H" ? K.h : K.nu; return [a[1] ? [g.ball(x - 15, 34, 14, c, "W"), g.ball(x + 15, 34, 14, c, "Z")] : g.ball(x, 34, 15, c, a[0] === "ν_τ" ? "ν" : a[0]), a[0] === "ν_τ" ? g.t(x + 11, 46, "τ", { z: 10, b: 1 }) : "", g.ci(x, 72, 4, K.G), g.t(x, 92, "" + a[2], { b: 1 }), g.t(x + (a[1] ? 34 : 21), 24, "✔", { c: K.G, b: 1 })]; })];
  });
  F("precise", 92, "Đúng tới một phần tỉ: như đo đường chim bay Hà Nội – TP.HCM mà chỉ sai khoảng 1 milimét.", function (g) {
    var K = g.K; return [g.ci(30, 42, 6, K.R), g.ci(310, 42, 6, K.R), g.ln(36, 42, 304, 42, K.A, 2.6), g.t(30, 24, "Hà Nội", { b: 1, a: "s" }).replace('x="30"', 'x="10"'), g.t(332, 24, "TP.HCM", { b: 1, a: "e" }), g.t(170, 34, "≈ 1 140 km", { b: 1, z: 13 }), g.t(170, 66, "sai số ≈ 1 mm", { b: 1, z: 14, c: K.G }), g.t(170, 84, "bằng bề dày một chiếc thẻ", { c: K.M, z: 11 })];
  });
  F("unibar", 96, "“Nội dung” của vũ trụ. Mô hình Chuẩn chỉ mô tả được phần 5%.", function (g) {
    var K = g.K; return [g.bx(6, 28, 17, 30, "", { f: K.G, s: K.G, r: 3 }), g.bx(25, 28, 88, 30, "≈ 27%", { f: "#495057", s: "#495057", c: "#fff", b: 1, r: 3 }), g.bx(115, 28, 219, 30, "≈ 68%", { f: "#7048e8", s: "#7048e8", c: "#fff", b: 1, r: 3 }), g.t(6, 18, "≈ 5% vật chất thường", { a: "s", b: 1, c: K.G, z: 11.5 }), g.t(69, 76, "vật chất tối", { b: 1, z: 11.5 }), g.t(224, 76, "năng lượng tối", { b: 1, z: 11.5 }), g.t(170, 92, "chưa biết là gì (lớp 1B)", { c: K.M, z: 11 })];
  });
  /* ---------- Bài 11 ---------- */
  F("psi", 168, "ψ có thể dương hoặc âm. Bình phương lên thành |ψ|²: chỗ càng cao, càng dễ gặp hạt.", function (g) {
    var K = g.K, X = function (x) { return (x - 60) / 250; }; return [g.ln(60, 42, 310, 42, K.L, 1.5), g.cv(function (x) { return 42 - 32 * Math.sin(2 * Math.PI * X(x)); }, 60, 310, K.e, 2.6), g.t(30, 46, "ψ", { b: 1, z: 18, i: 1 }), g.t(122, 58, "dương (+)", { z: 11, c: K.M }), g.t(248, 34, "âm (−)", { z: 11, c: K.M }), g.pa("M60 142" + (function () { var s = "", x; for (x = 60; x <= 310; x += 3) s += "L" + x + " " + (142 - 50 * Math.pow(Math.sin(2 * Math.PI * X(x)), 2)).toFixed(1); return s; })() + "L310 142Z", "rgba(224,49,49,.2)", K.R, 2.2), g.t(30, 126, "|ψ|²", { b: 1, z: 16 }), g.ar(185, 90, 185, 139, K.M, 1.6), g.t(185, 84, "không bao giờ ở đây", { z: 10, c: K.M }), g.t(122, 160, "dễ gặp", { b: 1, z: 11.5 }), g.t(248, 160, "dễ gặp", { b: 1, z: 11.5 })];
  });
  F("guitar", 162, "Dây đàn bị giữ hai đầu chỉ rung được 1, 2, 3… múi. Sóng electron bị hạt nhân giữ cũng vậy.", function (g) {
    var K = g.K; return [1, 2, 3].map(function (n) { var y = 28 + (3 - n) * 50, f = function (s) { return function (x) { return y - s * 17 * Math.sin(n * Math.PI * (x - 76) / 190); }; }; return [g.cv(f(1), 76, 266, K.A, 2.6), g.cv(f(-1), 76, 266, K.A, 1.4, 1), g.ci(76, y, 4.5, K.T), g.ci(266, y, 4.5, K.T), g.t(64, y + 4, "n = " + n, { a: "e", b: 1 }), g.t(278, y + 4, ["thấp nhất", "cao hơn", "cao hơn nữa"][n - 1], { a: "s", z: 10.5, c: K.M })]; });
  });
  F("levels", 178, "Các bậc năng lượng của hydrogen. Electron nhảy xuống bậc thấp hơn thì phát ra một photon.", function (g) {
    var K = g.K, Y = function (e) { return 14 - e * 10.4; }; return [[[1, -13.6, "−13,6 eV"], [2, -3.4, "−3,4 eV"], [3, -1.51, "−1,51 eV"], [4, -.85, ""]].map(function (a) { return [g.ln(74, Y(a[1]), 236, Y(a[1]), a[0] === 1 ? K.A : K.T, a[0] === 1 ? 3 : 2), a[0] < 4 ? [g.t(66, Y(a[1]) + 4 + (a[0] === 3 ? 1 : 0), "n = " + a[0], { a: "e", b: 1 }), g.t(244, Y(a[1]) + 4 + (a[0] === 3 ? 1 : 0), a[2], { a: "s", b: 1, z: 11.5 })] : ""]; }), g.ln(74, 14, 236, 14, K.M, 1.4, 1), g.t(244, 15, "0 eV: thoát ra", { a: "s", z: 11, c: K.M }), g.ball(126, Y(-1.51), 6, K.e), g.ar(126, Y(-1.51) + 8, 126, Y(-3.4) - 2, K.R, 2.4), g.wv(134, 41, 226, 41, "#ff3b30", 4, 11, { h: 1 }), g.ball(98, Y(-3.4), 6, K.e), g.ar(98, Y(-3.4) + 8, 98, Y(-13.6) - 2, "#7048e8", 2.4), g.wv(108, 100, 206, 100, "#7048e8", 4, 7, { h: 1 }), g.t(210, 104, "tử ngoại", { a: "s", z: 11 }), g.t(170, 173, "bậc thấp nhất: electron không rơi thấp hơn được", { z: 11, c: K.M })];
  });
  F("ehf", 104, "E = h·f: ánh sáng rung càng nhanh, mỗi photon càng nhiều năng lượng.", function (g) {
    var K = g.K; return [g.t(8, 24, "đỏ", { a: "s", b: 1 }), g.wv(64, 20, 236, 20, "#e03131", 8, 34, { h: 1, w: 2.6 }), g.t(248, 24, "1,9 eV", { a: "s", b: 1 }), g.t(8, 56, "xanh lam", { a: "s", b: 1 }), g.wv(64, 52, 236, 52, "#1c7ed6", 8, 22, { h: 1, w: 2.6 }), g.t(248, 56, "2,6 eV", { a: "s", b: 1 }), g.t(8, 88, "tia X", { a: "s", b: 1 }), g.wv(64, 84, 236, 84, "#7048e8", 8, 6, { h: 1, w: 1.8 }), g.t(248, 88, "hàng nghìn eV", { a: "s", b: 1 })];
  });
  F("dbro", 104, "λ = h/p: hạt chạy càng nhanh, bước sóng càng ngắn.", function (g) {
    var K = g.K; return [g.ball(26, 26, 11, K.e, "e⁻"), g.ar(42, 26, 64, 26, K.M, 2), g.wv(76, 26, 320, 26, K.e, 10, 48, { w: 2.4 }), g.t(26, 50, "chậm", { z: 11, b: 1 }), g.ball(26, 74, 11, K.e, "e⁻"), g.ar(42, 74, 76, 74, K.R, 3.4), g.wv(88, 74, 320, 74, K.e, 10, 15, { w: 2.4 }), g.t(26, 98, "nhanh", { z: 11, b: 1 }), g.t(198, 50, "bước sóng dài", { z: 11, c: K.M }), g.t(204, 98, "bước sóng ngắn", { z: 11, c: K.M })];
  });
  F("superp", 128, "Trước khi đo: vừa ↑ vừa ↓. Đo một lần: chỉ ra một trong hai.", function (g) {
    var K = g.K; return [g.ci(58, 54, 30, "rgba(112,72,232,.15)", K.q, 2, 1), g.ar(48, 72, 48, 34, K.R, 3), g.ar(68, 36, 68, 74, K.A, 3), g.t(58, 104, "↑ và ↓ cùng lúc", { b: 1, z: 11.5 }), g.ar(100, 54, 168, 54, K.M, 2.4), g.em(134, 44, "🔍", 22), g.t(134, 74, "đo", { b: 1 }), g.pa("M172 54L212 28M172 54L212 90", 0, K.M, 1.8), g.ci(236, 26, 19, K.C2, K.R, 2), g.ar(236, 38, 236, 14, K.R, 3), g.ci(236, 92, 19, K.C2, K.A, 2), g.ar(236, 80, 236, 104, K.A, 3), g.t(264, 31, "50% ra ↑", { a: "s", b: 1 }), g.t(264, 97, "50% ra ↓", { a: "s", b: 1 }), g.t(264, 62, "hoặc", { a: "s", c: K.M })];
  });
  F("tunnel", 138, "Sóng yếu dần trong bức tường nhưng không tắt hẳn, nên hạt có chút cơ hội xuất hiện ở bên kia.", function (g) {
    var K = g.K; return [g.bx(150, 16, 48, 92, "", { f: K.M, o: .3, s: K.M, r: 2 }), g.t(174, 12, "tường", { b: 1, z: 11.5 }), g.ln(8, 66, 332, 66, K.L, 1.4), g.cv(function (x) { return 66 - 26 * Math.cos((x - 150) / 6.4); }, 8, 150, K.e, 2.4, 0, 1), g.cv(function (x) { return 66 - 26 * Math.exp(-(x - 150) / 21); }, 150, 198, K.e, 2.4, 0, 1), g.cv(function (x) { return 66 - 2.65 * 1.6 * Math.cos((x - 198) / 6.4 - .9); }, 198, 330, K.e, 2.4, 0, 1), g.t(78, 126, "hạt đến", { b: 1 }), g.t(174, 126, "yếu dần", { c: K.M, z: 11 }), g.t(266, 126, "lọt qua một chút", { b: 1 }), g.ar(236, 46, 290, 46, K.G, 2.4)];
  });
  F("dirac", 118, "Từ một phương trình, Dirac nhận được hai món quà bất ngờ, và cả hai đều đúng.", function (g) {
    var K = g.K; return [g.bx(6, 34, 118, 50, "Lượng tử +\nthuyết tương đối", { z: 11.5, b: 1, s: K.A, w: 2 }), g.t(65, 102, "phương trình Dirac, 1928", { z: 10.5, c: K.M }), g.ar(128, 50, 176, 26, K.M, 2.2), g.ar(128, 68, 176, 92, K.M, 2.2), g.ball(200, 26, 14, K.e), g.ar(200, 36, 200, 15, "#fff", 2.4), g.t(224, 24, "electron có spin ½", { a: "s", b: 1, z: 11.5 }), g.t(224, 39, "giải thích được", { a: "s", c: K.M, z: 11 }), g.ball(200, 92, 14, K.ep, "e⁺"), g.t(224, 90, "có phản electron", { a: "s", b: 1, z: 11.5 }), g.t(224, 105, "tìm thấy năm 1932", { a: "s", c: K.M, z: 11 })];
  });
  F("entang", 138, "Hai hạt chung một hàm sóng: đo bên này ra ↑ thì bên kia chắc chắn ra ↓, dù cách bao xa.", function (g) {
    var K = g.K; return [g.wv(62, 46, 278, 46, "#ae3ec9", 7, 24, { w: 2 }), g.em(170, 30, "✨", 20), g.t(170, 76, "cùng sinh ra ở đây", { z: 11, c: K.M }), g.ball(40, 46, 20, K.q), g.ar(40, 58, 40, 32, "#fff", 3), g.ball(300, 46, 20, K.q), g.ar(300, 34, 300, 60, "#fff", 3), g.t(40, 90, "đo ra ↑", { b: 1 }), g.t(300, 90, "biết ngay ↓", { b: 1 }), g.t(170, 112, "cách nhau hàng trăm km vẫn vậy", { b: 1, z: 11.5 }), g.t(170, 130, "nhưng không gửi được tin nhắn", { c: K.M, z: 11 })];
  });
  F("spinst", 132, "Spin quyết định tính cách: electron phải xếp lớp, còn photon tụ lại thành tia laser.", function (g) {
    var K = g.K, o = []; [[18, 2], [34, 8]].forEach(function (a) { o.push(g.ci(76, 54, a[0], "none", K.M, 1.3)); for (var i = 0; i < a[1]; i++) o.push(g.ball(76 + a[0] * Math.cos(i / a[1] * 6.283 + .3), 54 + a[0] * Math.sin(i / a[1] * 6.283 + .3), 4.6, K.e)); }); [28, 42, 56, 70].forEach(function (y) { o.push(g.wv(210, y, 330, y, K.R, 5, 18, { h: 1, w: 2.2 })); });
    return [o, g.ball(76, 54, 8, K.p, "+"), g.t(76, 108, "spin ½ → fermion", { b: 1, z: 11.5 }), g.t(76, 124, "nguyên tử xếp lớp", { c: K.M, z: 11 }), g.bx(180, 22, 28, 56, "", { f: K.M, s: K.M, r: 4 }), g.t(260, 108, "spin 1 → boson", { b: 1, z: 11.5 }), g.t(260, 124, "laser: sóng đều nhịp", { c: K.M, z: 11 })];
  });
  /* ---------- Bài 12 ---------- */
  F("tags", 138, "Mỗi hạt đeo một bộ nhãn: điện tích Q, số baryon B, số lepton L.", function (g) {
    var K = g.K; return [["p", "proton", K.p, "+1", "+1", "0"], ["n", "neutron", K.n, "0", "+1", "0"], ["e⁻", "electron", K.e, "−1", "0", "+1"], ["ν̄", "phản neutrino", K.nu, "0", "0", "−1"]].map(function (a, i) { var x = 4 + i * 84; return [g.bx(x, 4, 80, 130, "", { r: 12 }), g.ball(x + 40, 28, 15, a[2], a[0]), g.t(x + 40, 60, a[1], { b: 1, z: 10.5 }), ["Q", "B", "L"].map(function (l, j) { return [g.t(x + 16, 82 + j * 20, l, { a: "s", c: K.M }), g.t(x + 64, 82 + j * 20, a[3 + j], { a: "e", b: 1, z: 13, c: a[3 + j] === "0" ? K.M : K.T })]; })]; });
  });
  F("strange", 138, "Hạt “lạ” sinh ra rất nhanh, theo cặp, nhưng chết rất chậm vì phải chờ lực yếu.", function (g) {
    var K = g.K; return [g.pa("M44 44l6 12l13-5l-5 13l12 6l-12 6l5 13l-13-5l-6 12l-6-12l-13 5l5-13l-12-6l12-6l-5-13l13 5z", "rgba(250,176,5,.5)", K.Y), g.t(44, 122, "va chạm", { b: 1 }), g.ar(74, 58, 124, 34, K.M, 2), g.ar(74, 82, 124, 100, K.M, 2), g.had(150, 28, 22, ["u", "d", "s"]), g.had(150, 102, 22, ["d", "~s"]), g.t(94, 74, "sinh ra", { z: 11, a: "s" }), g.t(180, 22, "Λ⁰", { a: "s", b: 1 }), g.t(180, 116, "K⁰", { a: "s", b: 1 }), g.ar(202, 28, 268, 28, K.M, 2, 1), g.t(276, 32, "p + π⁻", { a: "s", b: 1 }), g.t(206, 58, "lực mạnh: ≈ 10⁻²³ s", { a: "s", z: 11 }), g.t(206, 74, "lực yếu: ≈ 10⁻¹⁰ s", { a: "s", z: 11 }), g.t(206, 92, "chậm hơn 10¹³ lần", { a: "s", b: 1, z: 11.5, c: K.R })];
  });
  F("isospin", 108, "Với lực mạnh, proton và neutron gần như là hai mặt của cùng một đồng xu: nucleon.", function (g) {
    var K = g.K; return [g.ball(70, 42, 32, K.p, "p", { z: 22 }), g.ball(270, 42, 32, K.n, "n", { z: 22 }), g.ar(150, 34, 222, 34, K.M, 2.2), g.ar(190, 50, 118, 50, K.M, 2.2), g.t(170, 24, "lật mặt", { b: 1 }), g.t(70, 92, "isospin +½", { b: 1 }), g.t(270, 92, "isospin −½", { b: 1 }), g.t(170, 76, "nucleon", { c: K.M })];
  });
  F("noether", 206, "Định lí Noether: mỗi điều “không đổi” của tự nhiên sinh ra một đại lượng được giữ nguyên.", function (g) {
    var K = g.K; return [["⏰", "hôm nay = ngày mai", "năng lượng"], ["📍", "ở đây = ở kia", "động lượng"], ["🔄", "hướng nào cũng vậy", "mômen động lượng"], ["🌀", "xoay pha sóng", "điện tích"]].map(function (a, i) { var x = 4 + (i % 2) * 169, y = 4 + Math.floor(i / 2) * 101; return [g.bx(x, y, 163, 97, "", { r: 12 }), g.em(x + 24, y + 34, a[0], 22), g.t(x + 42, y + 30, a[1], { a: "s", z: 11 }), g.ar(x + 82, y + 42, x + 82, y + 60, K.G, 2.4), g.t(x + 82, y + 82, "bảo toàn " + a[2], { b: 1, z: a[2].length > 12 ? 10.5 : 12, c: K.G })]; });
  });
  F("atomsk", 118, "Phản ứng 2 H₂ + O₂ → 2 H₂O: nguyên tử chỉ đổi chỗ ngồi, trước và sau vẫn 4 H và 2 O.", function (g) {
    var K = g.K, H = "#74a9d8", O = "#e03131"; function h2(x, y) { return [g.ball(x, y, 9, H, "H"), g.ball(x + 16, y, 9, H, "H")]; } function w(x, y) { return [g.ball(x, y, 13, O, "O"), g.ball(x - 14, y + 12, 9, H, "H"), g.ball(x + 14, y + 12, 9, H, "H")]; }
    return [h2(16, 28), h2(16, 58), g.t(56, 48, "+", { z: 18 }), g.ball(84, 44, 13, O, "O"), g.ball(107, 44, 13, O, "O"), g.fz(136, 44), w(206, 38), w(276, 38), g.t(70, 98, "4 H, 2 O", { b: 1, z: 13 }), g.t(170, 98, "=", { b: 1, z: 15 }), g.t(241, 98, "4 H, 2 O", { b: 1, z: 13 })];
  });
})();
