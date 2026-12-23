/* HÌNH MINH HOẠ LỚP 1A – bài 1–6 */
(function () {
  var F = window.Chem.fig;
  /* ---------- Bài 1 ---------- */
  F("cut", 118, "Cắt đôi một hạt muối khoảng 60 lần thì chỉ còn một cặp Na⁺Cl⁻. Cắt nữa thì không còn là muối.", function (g) {
    var K = g.K, x = 6, S = [54, 40, 28, 18, 10], o = [];
    S.forEach(function (s, i) { o.push('<rect x="' + x + '" y="' + (50 - s / 2) + '" width="' + s + '" height="' + s + '" rx="3" fill="#74c0fc" fill-opacity=".45" stroke="#339af0" stroke-width="1.6"/>', i < 4 ? g.ln(x + s / 2, 50 - s / 2 - 5, x + s / 2, 50 + s / 2 + 5, K.R, 1.6, 1) : "", g.ar(x + s + 2, 50, x + s + 14, 50)); x += s + 16; });
    return [o, g.t(x + 6, 54, "…", { z: 18 }), g.ar(x + 16, 50, x + 32, 50), g.ball(x + 47, 44, 9, "#7048e8", "+"), g.ball(x + 66, 50, 13, "#2f9e44", "−"), g.t(33, 100, "hạt muối"), g.t(145, 100, "cắt đôi, cắt đôi nữa…", { c: K.M }), g.t(x + 52, 82, "Na⁺ Cl⁻", { b: 1 }), g.t(x + 40, 100, "sau ≈ 60 lần", { c: K.M })];
  });
  F("nested", 150, "Mỗi vòng tròn phóng to phần ở giữa của vòng bên trái. Đến quark và electron thì chưa thấy gì bên trong.", function (g) {
    var K = g.K, X = [42, 127, 212, 297], R = 36, o = [];
    [0, 1, 2].forEach(function (i) { o.push(g.pa("M" + (X[i] + 5) + " 41L" + (X[i + 1] - 8) + " 9", 0, K.M, 1, "2 3"), g.pa("M" + (X[i] + 5) + " 49L" + (X[i + 1] - 8) + " 81", 0, K.M, 1, "2 3")); });
    X.forEach(function (x) { o.push(g.ci(x, 45, R, K.C2, K.L, 1.5)); });
    o.push(g.ci(X[0], 45, 28, K.e, 0, 0, 0, .16), g.ci(X[0], 45, 17, K.e, 0, 0, 0, .2), g.ci(X[0], 45, 3, K.p), g.ball(X[0] - 20, 30, 3.5, K.e), g.ball(X[0] + 19, 59, 3.5, K.e));
    o.push(g.nuc(X[1], 45, 6, 6, 7), g.had(X[2], 45, 27, ["u", "u", "d"]), g.q(X[3], 45, "u", 13));
    ["Nguyên tử\n10⁻¹⁰ m", "Hạt nhân\n10⁻¹⁴ m", "Proton\n10⁻¹⁵ m", "Quark\n< 10⁻¹⁸ m"].forEach(function (s, i) { var a = s.split("\n"); o.push(g.t(X[i], 98, a[0], { b: 1 }), g.t(X[i], 113, a[1], { c: K.M })); });
    o.push(g.t(84, 138, "nhỏ hơn 10 000 lần", { c: K.M, z: 11 }), g.t(170 + 84, 138, "nhỏ hơn trên 1 000 lần", { c: K.M, z: 11 }));
    return o;
  });
  F("pow10", 112, "Mỗi vạch gấp 10 lần vạch trước. Từ nguyên tử tới con người là 10 vạch, tức 10 tỉ lần.", function (g) {
    var K = g.K, o = [g.ln(20, 66, 320, 66, K.M, 2)], i, s = ["⁻¹⁰", "⁻⁹", "⁻⁸", "⁻⁷", "⁻⁶", "⁻⁵", "⁻⁴", "⁻³", "⁻²", "⁻¹", "⁰"];
    for (i = 0; i < 11; i++) { var x = 20 + i * 30; o.push(g.ln(x, 60, x, 72, K.T, 1.6), g.t(x, 87, "10" + s[i], { z: 11 })); if (i < 10) o.push(g.pa("M" + (x + 2) + " 58Q" + (x + 15) + " 46 " + (x + 28) + " 58", 0, K.A, 1.6)); }
    return [o, g.t(163, 44, "mỗi bước ×10", { c: K.A, b: 1, z: 11 }), g.ball(20, 38, 8, "#7048e8"), g.t(8, 18, "nguyên tử", { a: "s", z: 11 }), g.em(110, 32, "🦠", 18), g.t(110, 14, "virus", { z: 11 }), g.em(216, 32, "🧂", 16), g.t(216, 14, "hạt muối", { z: 11 }), g.em(320, 40, "🧍", 24), g.t(336, 14, "con người", { a: "e", z: 11 }), g.t(170, 106, "mét", { c: K.M, z: 11 })];
  });
  F("stadium", 142, "Nguyên tử to bằng sân vận động thì hạt nhân chỉ bằng hạt đậu ở giữa sân. Khoảng giữa hầu như trống không.", function (g) {
    var K = g.K, o = [g.el(170, 70, 152, 58, K.C2, K.M, 2), g.el(170, 70, 128, 44, "none", K.L, 6), g.el(170, 70, 104, 32, "#2f9e44", 0, 0, 0, .3), g.ln(170, 38, 170, 102, "#2f9e44", 1.2)], P = [[32, 52], [74, 23], [262, 21], [309, 82], [94, 121], [238, 122]];
    P.forEach(function (p) { o.push(g.ball(p[0], p[1], 3.6, K.e)); });
    return [o, g.ci(170, 70, 3.4, K.p), g.ar(212, 60, 176, 69, K.T, 1.6), g.t(216, 62, "hạt nhân", { a: "s", b: 1 }), g.ar(66, 60, 38, 53, K.T, 1.6), g.t(70, 66, "electron", { a: "s", b: 1 })];
  });
  F("cert", 116, "Ba mức độ chắc chắn dùng trong toàn lộ trình.", function (g) {
    var K = g.K; return [[8, "🔬", "Đã xác nhận", "đo lại nhiều lần,\nnhiều nơi", K.G], [119, "👣", "Gián tiếp", "thấy dấu vết,\nchưa thấy vật", K.Y], [230, "💡", "Giả thuyết", "ý tưởng, chưa\ncó bằng chứng", "#ae3ec9"]].map(function (a) { return [g.bx(a[0], 4, 102, 108, "", { s: a[4], w: 1.8 }), g.em(a[0] + 51, 40, a[1], 26), g.t(a[0] + 51, 62, a[2], { b: 1, z: 13 }), g.t(a[0] + 51, 80, a[3], { z: 10.5, c: K.M })]; });
  });
  /* ---------- Bài 2 ---------- */
  F("letters", 118, "Chữ cái ghép thành từ, quark ghép thành proton.", function (g) {
    var K = g.K, o = ["N", "Ư", "Ớ", "C"].map(function (c, i) { return g.bx(8 + i * 30, 12, 26, 28, c, { b: 1, z: 15 }); });
    return [o, g.fz(136, 26), g.bx(170, 10, 88, 32, "NƯỚC", { b: 1, z: 17, s: K.A }), g.q(24, 78, "u", 14), g.q(58, 78, "u", 14), g.q(92, 78, "d", 14), g.fz(136, 78), g.had(214, 78, 27, ["u", "u", "d"]), g.t(300, 24, "từ", { b: 1 }), g.t(300, 40, "(ghép)", { c: K.M }), g.t(300, 76, "proton", { b: 1 }), g.t(300, 92, "(ghép)", { c: K.M }), g.t(6, 112, "cơ bản: chưa tách nhỏ hơn được", { c: K.M, z: 11, a: "s" })];
  });
  F("scale", 138, "Một proton nặng bằng khoảng 1 836 electron.", function (g) {
    var K = g.K, o = [], i, j; for (j = 0; j < 5; j++) for (i = 0; i < 9 - j; i++) o.push(g.ball(226 + i * 10 + j * 5, 78 - j * 8.6, 5, K.e));
    return [g.pa("M170 34L158 124L182 124Z", K.C2, K.M, 1.5), g.ln(66, 34, 274, 34, K.T, 3), g.ci(170, 34, 5, K.T), g.ln(66, 34, 36, 86, K.M, 1.2), g.ln(66, 34, 96, 86, K.M, 1.2), g.ln(274, 34, 222, 86, K.M, 1.2), g.ln(274, 34, 322, 86, K.M, 1.2), g.pa("M30 86H102Q98 98 66 98Q34 98 30 86Z", K.C2, K.M), g.pa("M216 86H328Q324 98 272 98Q220 98 216 86Z", K.C2, K.M), o, g.ball(66, 68, 17, K.p, "p"), g.t(66, 116, "1 proton", { b: 1 }), g.t(272, 116, "1 836 electron", { b: 1 })];
  });
  F("charge", 142, "Trái dấu thì hút, cùng dấu thì đẩy.", function (g) {
    var K = g.K; function row(y, a, b, pull, s) { var ca = a === "+" ? K.p : K.e, cb = b === "+" ? K.p : K.e; return [g.ball(92, y, 15, ca, a, { z: 18 }), g.ball(178, y, 15, cb, b, { z: 18 }), pull ? [g.ar(111, y, 131, y, K.G, 3), g.ar(159, y, 139, y, K.G, 3)] : [g.ar(73, y, 48, y, K.R, 3), g.ar(197, y, 222, y, K.R, 3)], g.t(240, y + 5, s, { a: "s", b: 1, z: 14, c: pull ? K.G : K.R })]; }
    return [row(24, "+", "−", 1, "HÚT"), row(70, "−", "−", 0, "ĐẨY"), row(116, "+", "+", 0, "ĐẨY")];
  });
  F("qcons", 96, "Neutron phân rã: điện tích trước là 0, sau cộng lại vẫn là 0.", function (g) {
    var K = g.K; return [g.ball(36, 32, 19, K.n, "n"), g.fz(68, 32), g.ball(124, 32, 19, K.p, "p"), g.t(156, 37, "+", { z: 18 }), g.ball(186, 32, 13, K.e, "e⁻"), g.t(216, 37, "+", { z: 18 }), g.ball(248, 32, 13, K.nu, "ν", { d: 1 }), g.t(292, 37, "điện tích", { c: K.M, a: "s", z: 11 }), g.t(36, 78, "0", { b: 1, z: 18 }), g.t(80, 78, "=", { z: 18 }), g.t(124, 78, "+1", { b: 1, z: 18 }), g.t(186, 78, "−1", { b: 1, z: 18 }), g.t(248, 78, "0", { b: 1, z: 18 }), g.t(296, 78, "✔ = 0", { b: 1, z: 14, c: K.G })];
  });
  F("emc", 104, "Biến trọn 1 gam vật chất thành năng lượng sẽ được khoảng 25 triệu kWh điện.", function (g) {
    var K = g.K; return [g.em(44, 52, "📎", 34), g.t(44, 78, "1 gam", { b: 1 }), g.t(44, 94, "khối lượng m", { c: K.M, z: 11 }), g.ar(80, 42, 142, 42, K.A, 3), g.t(110, 32, "× c²", { b: 1, z: 15, c: K.A }), g.t(110, 62, "c² = 9×10¹⁶", { c: K.M, z: 11 }), g.pa("M250 6L262 28L286 16L278 40L304 46L278 56L288 80L262 66L250 88L240 66L212 78L222 54L196 46L222 38L214 14L238 28Z", "rgba(250,176,5,.25)", K.Y, 1.6), g.t(250, 44, "9×10¹³ J", { b: 1, z: 13 }), g.t(250, 60, "= E", { b: 1, z: 13 }), g.t(250, 102, "năng lượng E", { c: K.M, z: 11 })];
  });
  F("ev", 122, "1 eV là phần năng lượng electron nhận được khi được kéo qua hiệu điện thế 1 volt.", function (g) {
    var K = g.K; return [g.bx(40, 12, 12, 74, "", { f: K.e, s: K.e, r: 3 }), g.bx(288, 12, 12, 74, "", { f: K.p, s: K.p, r: 3 }), g.t(26, 54, "−", { z: 20, b: 1 }), g.t(316, 54, "+", { z: 20, b: 1 }), g.ball(76, 48, 9, K.e, "e⁻"), g.ar(90, 48, 112, 48, K.G, 2), g.ball(150, 48, 9, K.e, "e⁻"), g.ar(164, 48, 200, 48, K.G, 2.6), g.ball(222, 48, 9, K.e, "e⁻"), g.ar(236, 48, 284, 48, K.G, 3.4), g.t(170, 26, "chạy nhanh dần", { c: K.M }), g.t(170, 82, "+1 eV", { b: 1, z: 16, c: K.G }), g.pa("M46 90V106H150M190 106H294V90", 0, K.M, 1.5), g.t(170, 111, "🔋 1 V", { b: 1 })];
  });
  F("escale", 138, "Thang năng lượng, mỗi vạch gấp 10 lần. Hoá học ở đầu trái, hạt nhân ở đầu phải, cách nhau cỡ một triệu lần.", function (g) {
    var K = g.K, X = function (v) { return 22 + 42 * Math.log10(v); }, o = [g.bx(18, 62, 62, 20, "", { f: K.G, o: .22, s: "none", r: 5 }), g.bx(X(1e6), 62, 46, 20, "", { f: K.p, o: .25, s: "none", r: 5 }), g.ln(18, 82, 328, 82, K.M, 2)];
    ["1 eV", "10", "100", "1 keV", "10⁴", "10⁵", "1 MeV", "10⁷"].forEach(function (s, i) { o.push(g.ln(X(Math.pow(10, i)), 78, X(Math.pow(10, i)), 87, K.T, 1.4), g.t(X(Math.pow(10, i)), 101, s, { z: 11 })); });
    [[2.5, 14, "ánh sáng 2–3 eV"], [4.3, 30, "bẻ liên kết C–H 4,3 eV"], [13.6, 46, "bứt electron khỏi H 13,6 eV"]].forEach(function (a) { o.push(g.ln(X(a[0]), a[1] - 3, X(a[0]), 78, K.M, 1), g.ci(X(a[0]), 80, 3.6, K.G), g.t(X(a[0]) + 5, a[1], a[2], { a: "s", z: 11 })); });
    return [o, g.ln(X(8e6), 34, X(8e6), 78, K.M, 1), g.ci(X(8e6), 80, 3.6, K.p), g.t(334, 28, "giữ nucleon: 8 MeV", { a: "e", z: 11 }), g.t(49, 122, "HOÁ HỌC", { b: 1, c: K.G }), g.t(296, 122, "HẠT NHÂN", { b: 1, c: K.p })];
  });
  /* ---------- Bài 3 ---------- */
  F("thomson", 132, "Ống tia âm cực: chùm tia lệch về phía bản dương, vậy nó gồm những hạt mang điện âm.", function (g) {
    var K = g.K; return [g.pa("M14 44H60Q70 44 74 38H244Q300 8 322 24V108Q300 122 244 92H74Q70 86 60 86H14Z", K.C2, K.M, 2), g.bx(20, 54, 9, 22, "", { f: K.e, s: K.e, r: 2 }), g.t(12, 34, "cực âm", { a: "s", z: 11 }), g.bx(128, 46, 62, 6, "", { f: K.p, s: K.p, r: 2 }), g.t(159, 34, "bản dương +", { z: 11, b: 1 }), g.bx(128, 80, 62, 6, "", { f: K.e, s: K.e, r: 2 }), g.t(159, 106, "bản âm −", { z: 11, b: 1 }), g.ln(30, 65, 318, 65, K.M, 1.2, 1), g.pa("M30 65H128Q170 65 196 57L314 36", 0, K.G, 3), g.ci(315, 36, 5, K.G), [48, 74, 100].map(function (x) { return g.ball(x, 65, 5, K.e); }), g.t(300, 60, "màn", { z: 11, a: "e" }), g.t(76, 126, "chùm electron", { c: K.M, z: 11 })];
  });
  F("bond", 128, "Hai cách electron tạo liên kết: dùng chung (H₂) hoặc chuyển hẳn sang nguyên tử khác (NaCl).", function (g) {
    var K = g.K; return [g.ci(58, 50, 34, "rgba(28,126,214,.14)", K.e, 1.4), g.ci(98, 50, 34, "rgba(28,126,214,.14)", K.e, 1.4), g.ball(48, 50, 10, K.p, "H"), g.ball(108, 50, 10, K.p, "H"), g.ball(78, 41, 5.5, K.e), g.ball(78, 59, 5.5, K.e), g.t(78, 104, "dùng chung", { b: 1 }), g.t(78, 120, "liên kết cộng hoá trị", { c: K.M, z: 11 }), g.ln(170, 8, 170, 118, K.L, 1.5), g.ball(208, 52, 16, "#7048e8", "Na"), g.ball(292, 52, 26, "#2f9e44", "Cl"), g.pa("M214 32Q246 6 276 26", 0, K.e, 2, 1), g.head(278, 27, .6, K.e, 9), g.ball(244, 15, 5.5, K.e), g.t(250, 104, "chuyển hẳn sang", { b: 1 }), g.t(250, 120, "liên kết ion", { c: K.M, z: 11 })];
  });
  F("lepfam", 158, "Sáu lepton đi thành ba cặp. Cỡ hình chỉ để nhớ nặng nhẹ, không theo tỉ lệ thật.", function (g) {
    var K = g.K; return [["e⁻", "electron", "×1", 11, "νₑ"], ["μ⁻", "muon", "×207", 19, "ν_μ"], ["τ⁻", "tau", "×3 500", 28, "ν_τ"]].map(function (a, i) { var x = 58 + i * 112; return [g.bx(x - 52, 4, 104, 150, "", { r: 12 }), g.ball(x, 40, a[3], "#2b8a3e", a[0]), g.t(x, 86, a[1], { b: 1 }), g.t(x, 101, "nặng " + a[2], { c: K.M, z: 11 }), g.ball(x, 124, 10, K.nu, "ν", { d: 1 }), g.t(x, 148, "neutrino " + ["electron", "muon", "tau"][i], { c: K.M, z: 11 })]; });
  });
  F("muon", 172, "Tia vũ trụ đập vào khí quyển sinh ra muon. Cứ khoảng mỗi giây có một muon đi xuyên bàn tay bạn.", function (g) {
    var K = g.K; return [g.bx(4, 34, 332, 62, "", { f: "#74c0fc", o: .2, s: "none", r: 6 }), g.t(12, 50, "khí quyển", { a: "s", c: K.M, z: 11 }), g.ar(170, 2, 170, 40, K.p, 3), g.t(180, 16, "tia vũ trụ (proton)", { a: "s", b: 1 }), g.pa("M170 34L178 42L190 38L184 50L192 60L176 56L170 66L164 56L148 60L156 50L150 38L162 42Z", "rgba(250,176,5,.5)", K.Y), [[164, 60, 110, 140], [168, 62, 152, 140], [176, 60, 224, 140]].map(function (a) { return g.ar(a[0], a[1], a[2], a[3], "#2b8a3e", 2); }), g.ar(180, 56, 262, 92, K.M, 1.6, 1), g.ar(160, 56, 78, 92, K.M, 1.6, 1), g.t(96, 128, "μ⁻", { b: 1, c: K.G, z: 14 }), g.t(236, 128, "μ⁺", { b: 1, c: K.G, z: 14 }), g.em(152, 166, "✋", 30), g.t(290, 88, "hạt khác", { z: 11, c: K.M }), g.ln(4, 170, 336, 170, K.M, 2)];
  });
  F("missing", 122, "Tổng năng lượng là 0,78 MeV nhưng electron thường mang ít hơn. Phần thiếu do neutrino mang đi.", function (g) {
    var K = g.K; return [g.t(6, 16, "neutron → proton + electron + ?", { a: "s", b: 1, z: 13 }), g.t(6, 40, "toả ra tổng cộng", { a: "s", z: 11, c: K.M }), g.bx(6, 45, 328, 18, "0,78 MeV", { f: K.C2, z: 11, r: 4 }), g.t(6, 82, "một lần đo được", { a: "s", z: 11, c: K.M }), g.bx(6, 87, 130, 18, "electron 0,31", { f: K.e, s: K.e, c: "#fff", z: 11, r: 4 }), g.bx(138, 87, 196, 18, "phần “mất” = neutrino 👻", { s: K.nu, d: 1, z: 11, r: 4 })];
  });
  F("ghost", 128, "Neutrino từ Mặt Trời xuyên thẳng qua Trái Đất, gần như không hạt nào bị giữ lại.", function (g) {
    var K = g.K, o = [30, 47, 64, 81, 98].map(function (y) { return g.ar(62, y, 332, y, K.nu, 1.8, "5 4"); });
    return [g.ci(-6, 64, 58, "#fab005", 0, 0, 0, .9), g.t(24, 68, "Mặt Trời", { b: 1, c: "#3b2a00", z: 11 }), g.ci(214, 64, 44, "#1c7ed6", 0, 0, 0, .8), g.pa("M190 40Q206 30 218 44Q210 60 196 58ZM222 72Q240 66 246 80Q234 98 224 92Z", "#2f9e44"), o, g.t(120, 20, "65 tỉ hạt / cm² mỗi giây", { b: 1, z: 11 }), g.t(300, 122, "đi tiếp…", { c: K.M, z: 11 })];
  });
  F("osc", 118, "Dao động neutrino: vừa bay vừa đổi qua lại giữa ba loại.", function (g) {
    var K = g.K, C = ["#2b8a3e", "#c2255c", "#1971c2", "#c2255c", "#2b8a3e"], L = ["e", "μ", "τ", "μ", "e"];
    return [g.ln(30, 48, 322, 48, K.M, 1.4, 1), g.head(330, 48, 0, K.M, 9), C.map(function (c, i) { return g.ball(38 + i * 62, 48, 16, c, "ν" + ["ₑ", "", "", "", "ₑ"][i] + (L[i] === "e" ? "" : "")) + (L[i] === "e" ? "" : g.t(38 + i * 62, 82, "loại " + L[i], { z: 11 })); }), g.t(38, 82, "loại e", { z: 11 }), g.t(286, 82, "loại e", { z: 11 }), g.t(38, 18, "xuất phát", { z: 11, c: K.M }), g.t(170, 108, "quãng đường bay →", { c: K.M, z: 11 })];
  });
  /* ---------- Bài 4 ---------- */
  F("gold", 166, "Đa số hạt alpha đi thẳng qua lá vàng. Rất hiếm hạt bật ngược, vì đâm trúng hạt nhân nhỏ mà nặng.", function (g) {
    var K = g.K, o = [], i, j; for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) o.push(g.ci(180 + i * 34, 22 + j * 36, 16, "rgba(250,176,5,.16)", "#e8a500", 1), g.ci(180 + i * 34, 22 + j * 36, 3, K.p));
    return [o, g.ar(20, 40, 328, 40, K.A, 2), g.ar(20, 112, 328, 112, K.A, 2), g.ar(20, 76, 328, 76, K.A, 2), g.pa("M20 58H172L178 58", 0, K.R, 2.6), g.pa("M176 57L86 24", 0, K.R, 2.6), g.head(82, 22, 3.49, K.R, 10), g.t(6, 18, "bật ngược!", { a: "s", b: 1, c: K.R }), g.t(8, 100, "hạt alpha", { a: "s", b: 1 }), g.t(214, 161, "nguyên tử vàng", { c: K.M, z: 11 })];
  });
  F("slac", 132, "SLAC 1968: electron cực nhanh dội lại từ những “điểm” cứng bên trong proton.", function (g) {
    var K = g.K; return [g.ci(200, 66, 56, "rgba(112,72,232,.12)", "#7048e8", 1.6), g.q(178, 44, "u", 11), g.q(226, 58, "u", 11), g.q(192, 98, "d", 11), g.ar(16, 44, 162, 44, K.e, 2.6), g.ball(24, 44, 9, K.e, "e⁻"), g.ar(168, 36, 112, 6, K.e, 2.6), g.ar(16, 74, 318, 74, K.e, 2, 1), g.t(262, 96, "đa số đi qua", { a: "s", z: 11, c: K.M }), g.t(20, 24, "dội mạnh", { a: "s", b: 1, z: 11 }), g.t(280, 30, "proton", { b: 1 })];
  });
  F("uud", 142, "Cộng điện tích từng quark: proton được +1, neutron được 0.", function (g) {
    var K = g.K; function r(y, qs, l, c, s) { return [qs.map(function (q, i) { return [g.q(26 + i * 50, y, q, 16), g.t(26 + i * 50, y + 32, q === "u" ? "+⅔" : "−⅓", { b: 1 }), i < 2 ? g.t(51 + i * 50, y + 5, "+", { z: 15 }) : ""]; }), g.t(166, y + 32, "="), g.t(166, y + 5, "=", { z: 15 }), g.ball(206, y, 20, c, l), g.t(206, y + 34, s, { b: 1, z: 13 }), g.t(240, y + 5, l === "p" ? "proton" : "neutron", { a: "s", b: 1, z: 14 })]; }
    return [r(24, ["u", "u", "d"], "p", K.p, "+1"), r(98, ["u", "d", "d"], "n", K.n, "0")];
  });
  F("sixq", 132, "Khối lượng sáu quark trên thang mỗi vạch gấp 10 lần: quark top nặng hơn quark up khoảng 80 000 lần.", function (g) {
    var K = g.K, X = function (m) { return 20 + 50 * Math.log10(m); }, o = [g.ln(14, 88, 330, 88, K.M, 2)];
    ["1 MeV", "10", "100", "1 GeV", "10", "100", ""].forEach(function (s, i) { o.push(g.ln(20 + i * 50, 84, 20 + i * 50, 93, K.T, 1.4), g.t(20 + i * 50, 107, s, { z: 11 })); });
    [["u", 2.2, "2,2"], ["d", 4.7, "4,7"], ["s", 93, "93 MeV"], ["c", 1270, "1,27"], ["b", 4190, "4,19"], ["t", 172600, "172,6 GeV"]].forEach(function (a, i) { var x = X(a[1]), y = [50, 66, 60, 50, 66, 60][i]; o.push(g.ln(x, y + 12, x, 88, K.M, 1), g.q(x, y, a[0], 12), g.t(x + (i === 1 ? 14 : i === 4 ? 14 : 0), y - (i === 1 || i === 4 ? -4 : 17), a[2], { z: 11, b: 1, a: i === 1 || i === 4 ? "s" : "m" })); });
    return [o, g.t(20, 124, "nhẹ", { c: K.M, z: 11 }), g.t(300, 124, "nặng →", { c: K.M, z: 11 })];
  });
  F("hadfam", 118, "Bốn kiểu ghép quark đã quan sát. Viền nét đứt là phản quark.", function (g) {
    return [["Baryon", "3 quark", ["u", "u", "d"]], ["Meson", "quark + phản", ["u", "~d"]], ["Tetraquark", "2 + 2 phản", ["c", "~c", "u", "~u"]], ["Pentaquark", "4 + 1 phản", ["u", "u", "d", "c", "~c"]]].map(function (a, i) { var x = 43 + i * 85; return [g.had(x, 40, 34, a[2]), g.t(x, 92, a[0], { b: 1 }), g.t(x, 108, a[1], { c: g.K.M, z: 11 })]; });
  });
  F("onepc", 92, "Ba quark chỉ chiếm khoảng 1% khối lượng proton (vạch tím bên trái). Còn lại đến từ đâu? Đáp án ở bài 6.", function (g) {
    var K = g.K; return [g.t(6, 16, "khối lượng proton: 938 MeV", { a: "s", b: 1 }), g.bx(6, 26, 328, 30, "", { r: 5 }), g.bx(6, 26, 3.6, 30, "", { f: K.q, s: K.q, r: 1 }), g.t(172, 46, "99% = ?", { b: 1, z: 16 }), g.ar(28, 78, 9, 60, K.q, 1.8), g.t(32, 84, "3 quark: 9 MeV ≈ 1%", { a: "s", b: 1 })];
  });
  /* ---------- Bài 5 ---------- */
  F("four", 208, "Bốn lực và việc chúng làm.", function (g) {
    var K = g.K; function p(x, y, l, s) { return [g.bx(x, y, 163, 99, "", { r: 12 }), g.t(x + 82, y + 78, l, { b: 1, z: 13 }), g.t(x + 82, y + 92, s, { c: K.M, z: 10.5 })]; }
    return [p(4, 4, "Lực mạnh", "dán quark, giữ hạt nhân"), g.q(52, 38, "u", 13), g.q(118, 38, "d", 13), g.co(65, 38, 105, 38), p(173, 4, "Lực điện từ", "giữ electron, tạo liên kết"), g.ball(214, 38, 14, K.p, "+"), g.ball(290, 38, 9, K.e, "−"), g.wv(229, 38, 281, 38), p(4, 107, "Lực yếu", "đổi loại hạt, phân rã β"), g.ball(40, 140, 14, K.n, "n"), g.ar(58, 140, 84, 140), g.ball(102, 140, 14, K.p, "p"), g.wv(108, 128, 134, 118, K.w, 3, 8), g.t(148, 122, "W⁻", { b: 1, z: 11 }), p(173, 107, "Lực hấp dẫn", "giữ bạn trên mặt đất"), g.em(255, 162, "🌍", 26), g.em(232, 130, "🍎", 16), g.ar(243, 126, 251, 138, K.M, 1.8)];
  });
  F("skate", 116, "Ném qua lại một quả bóng nặng, cả hai bị đẩy lùi ra xa. Trao đổi photon cũng làm hai electron đẩy nhau.", function (g) {
    var K = g.K; return [g.em(56, 52, "🧍", 36), g.em(156, 52, "🧍", 36), g.em(106, 34, "🏐", 15), g.pa("M70 32Q106 4 142 30", 0, K.M, 1.5, 1), g.em(56, 70, "🛹", 20), g.em(156, 70, "🛹", 20), g.ar(36, 88, 10, 88, K.R, 2.6), g.ar(176, 88, 200, 88, K.R, 2.6), g.t(106, 108, "đẩy nhau", { c: K.M, z: 11 }), g.ball(238, 46, 11, K.e, "e⁻"), g.ball(312, 46, 11, K.e, "e⁻"), g.wv(251, 46, 299, 46), g.t(275, 28, "photon", { z: 11 }), g.ar(232, 70, 214, 88, K.R, 2.4), g.ar(318, 70, 334, 88, K.R, 2.4), g.t(275, 108, "cũng đẩy nhau", { c: K.M, z: 11 })];
  });
  F("hand", 126, "Mặt bàn “cứng” vì electron ở tay và electron ở bàn đẩy nhau. Hai hạt nhân không hề chạm nhau.", function (g) {
    var K = g.K, o = [], i; for (i = 0; i < 6; i++) { var x = 80 + i * 36; o.push(g.ci(x, 34, 17, "rgba(28,126,214,.18)", K.e, 1.2), g.ci(x, 34, 3, K.p), g.ci(x + 6, 92, 17, "rgba(28,126,214,.18)", K.e, 1.2), g.ci(x + 6, 92, 3, K.p), g.ar(x + 3, 62, x + 3, 52, K.R, 1.8), g.ar(x + 3, 64, x + 3, 74, K.R, 1.8)); }
    return [g.em(32, 44, "✋", 28), g.em(32, 102, "🪵", 28), o, g.t(302, 67, "đẩy", { b: 1, c: K.R, a: "s" }), g.t(170, 12, "nguyên tử ở tay", { c: K.M, z: 11 }), g.t(176, 122, "nguyên tử ở bàn", { c: K.M, z: 11 })];
  });
  F("cancel", 136, "Điện tích có hai dấu nên triệt tiêu. Khối lượng chỉ có một dấu nên cứ cộng dồn mãi.", function (g) {
    var K = g.K, o = [], i; for (i = 0; i < 12; i++) { var x = 26 + (i % 4) * 32, y = 24 + Math.floor(i / 4) * 27; o.push(g.ball(x, y, 11, (i + Math.floor(i / 4)) % 2 ? K.e : K.p, (i + Math.floor(i / 4)) % 2 ? "−" : "+")); o.push(g.ball(x + 188, y, 11, K.n), g.ar(x + 188, y + 3, x + 188, y + 14, "#fff", 1.6)); }
    return [o, g.ln(166, 6, 166, 126, K.L, 1.5), g.t(74, 112, "điện: tổng ≈ 0", { b: 1 }), g.t(74, 128, "+ và − xoá nhau", { c: K.M, z: 11 }), g.t(262, 112, "hấp dẫn: cộng dồn", { b: 1 }), g.t(262, 128, "càng nhiều càng mạnh", { c: K.M, z: 11 })];
  });
  F("ewmerge", 132, "Ở năng lượng thường, lực điện từ và lực yếu rất khác nhau. Ở năng lượng cỡ 100 GeV trở lên, chúng nhập làm một. (Hình vẽ phác.)", function (g) {
    var K = g.K; return [g.ar(30, 108, 330, 108, K.M, 1.6), g.ar(30, 108, 30, 8, K.M, 1.6), g.t(180, 126, "năng lượng va chạm →", { c: K.M, z: 11 }), g.t(36, 16, "độ mạnh", { a: "s", c: K.M, z: 11 }), g.pa("M34 38H200Q226 38 240 36", 0, K.R, 3), g.pa("M34 98Q150 96 190 66Q214 42 240 36", 0, K.Y, 3), g.ln(240, 36, 322, 30, "#7048e8", 4), g.t(60, 31, "điện từ", { a: "s", b: 1 }), g.t(60, 88, "yếu", { a: "s", b: 1 }), g.t(282, 20, "điện – yếu", { b: 1 }), g.ln(240, 36, 240, 108, K.M, 1, 1), g.t(244, 102, "100 GeV", { a: "s", z: 11, c: K.M })];
  });
  /* ---------- Bài 6 ---------- */
  F("white", 146, "Hai cách để “trắng”: đủ ba màu, hoặc một màu với phản màu của nó.", function (g) {
    var K = g.K; return ['<g style="isolation:isolate">', '<rect x="8" y="2" width="156" height="118" rx="12" fill="#10141f"/>', [["#ff3b3b", 86, 44], ["#2fd04f", 68, 74], ["#3b7bff", 104, 74]].map(function (a) { return '<circle cx="' + a[1] + '" cy="' + a[2] + '" r="32" fill="' + a[0] + '" style="mix-blend-mode:screen"/>'; }), "</g>", g.t(86, 138, "đỏ + lục + lam = trắng", { b: 1, z: 11 }), g.t(86, 68, "trắng", { z: 10.5, b: 1, c: "#222" }), '<g style="isolation:isolate">', '<rect x="176" y="2" width="156" height="118" rx="12" fill="#10141f"/>', '<circle cx="236" cy="60" r="34" fill="#ff3b3b" style="mix-blend-mode:screen"/><circle cx="272" cy="60" r="34" fill="#00c4c4" style="mix-blend-mode:screen"/></g>', g.t(254, 64, "trắng", { z: 10.5, b: 1, c: "#222" }), g.t(254, 138, "đỏ + phản đỏ = trắng", { b: 1, z: 11 })];
  });
  F("delta", 118, "Ba quark u giống hệt nhau thì bị cấm. Mỗi quark mang một màu khác nhau thì được phép.", function (g) {
    var K = g.K, C = ["#e03131", "#2f9e44", "#1971c2"]; return [g.had(76, 46, 38, ["u", "u", "u"]), g.t(76, 104, "giống hệt nhau ✘", { b: 1, c: K.R }), g.fz(158, 46), g.had(258, 46, 38, ["u", "u", "u"], "", C), g.t(258, 104, "khác màu ✔  = hạt Δ⁺⁺", { b: 1, c: K.G })];
  });
  F("gluglu", 128, "Photon đi xuyên qua nhau. Gluon mang màu nên hút và dính vào nhau.", function (g) {
    var K = g.K; return [g.wv(14, 20, 146, 84, K.Y, 5, 13, { h: 1 }), g.wv(14, 84, 146, 20, K.Y, 5, 13, { h: 1 }), g.t(80, 108, "photon + photon", { b: 1 }), g.t(80, 123, "không hút nhau", { c: K.M, z: 11 }), g.ln(170, 8, 170, 118, K.L, 1.5), g.co(192, 16, 254, 52, "#e03131"), g.co(192, 88, 254, 52, "#2f9e44"), g.co(254, 52, 326, 52, "#1971c2"), g.ci(254, 52, 5, K.T), g.t(256, 108, "gluon + gluon", { b: 1 }), g.t(256, 123, "dính vào nhau", { c: K.M, z: 11 })];
  });
  F("string", 196, "Kéo hai quark ra xa: sợi dây căng dần rồi đứt, và năng lượng của nó sinh ra một cặp quark mới.", function (g) {
    var K = g.K, X = 178; return [[1, 22, "bình thường"], [2, 68, "kéo ra: căng hơn"], [3, 114, "đứt: sinh cặp mới"], [4, 162, "được 2 hạt, không có quark lẻ"]].map(function (a) { return g.t(6, a[1] + 4, a[0] + ".", { a: "s", b: 1 }) + g.t(20, a[1] + (a[0] === 4 ? -3 : 4), a[0] === 4 ? "được 2 meson,\nkhông có quark lẻ" : a[2], { a: "s", z: 11 }); }).concat([
      g.q(X + 44, 22, "u", 12), g.q(X + 92, 22, "~d", 12), g.co(X + 56, 22, X + 80, 22), g.q(X, 68, "u", 12), g.q(X + 142, 68, "~d", 12), g.co(X + 12, 68, X + 130, 68, K.Y, 4, 2.6), g.ar(X - 14, 88, X - 30, 88, K.M, 1.8), g.ar(X + 142, 88, X + 158, 88, K.M, 1.8),
      g.q(X - 4, 114, "u", 12), g.q(X + 146, 114, "~d", 12), g.pa("M" + (X + 71) + " 96l5 11l12-6l-5 12l12 4l-12 5l5 12l-12-6l-5 11l-5-11l-12 6l5-12l-12-5l12-4l-5-12l12 6z", "rgba(250,176,5,.45)", K.Y), g.q(X + 54, 114, "~s", 10), g.q(X + 88, 114, "s", 10), g.co(X + 8, 114, X + 42, 114), g.co(X + 99, 114, X + 134, 114),
      g.had(X + 14, 166, 27, ["u", "~s"]), g.had(X + 128, 166, 27, ["s", "~d"])]);
  });
  F("fdist", 148, "Ra xa, lực điện giảm dần về 0. Lực giữa hai quark thì không giảm nữa, cứ giữ cỡ hơn mười tấn. (Hình vẽ phác.)", function (g) {
    var K = g.K, f = function (k) { return function (x) { return k - 62 * Math.pow(20 / (x - 30), 2); }; };
    return [g.ar(34, 122, 330, 122, K.M, 1.6), g.ar(34, 122, 34, 6, K.M, 1.6), g.t(180, 142, "khoảng cách →", { c: K.M, z: 11 }), g.t(40, 14, "lực", { a: "s", c: K.M, z: 11 }), g.cv(f(120), 48, 324, K.e, 2.8), g.cv(f(62), 53, 324, K.q, 2.8), g.t(230, 52, "lực giữa hai quark", { b: 1 }), g.t(230, 110, "lực điện", { b: 1 })];
  });
  F("asym", 122, "Tự do tiệm cận: ở rất gần nhau, quark gần như không bị ràng buộc. Ra xa thì dây “keo” căng cứng.", function (g) {
    var K = g.K; return [g.ci(76, 46, 40, "rgba(112,72,232,.12)", K.q, 1.4), g.q(62, 38, "u", 11), g.q(88, 34, "u", 11), g.q(78, 62, "d", 11), g.t(76, 104, "rất gần: gần như tự do", { b: 1, z: 11.5 }), g.ln(158, 8, 158, 112, K.L, 1.5), g.q(184, 46, "u", 12), g.q(320, 46, "~d", 12), g.co(197, 46, 307, 46, K.Y, 5, 3), g.t(252, 104, "ra xa: bị kéo căng", { b: 1, z: 11.5 })];
  });
  F("inside99", 138, "Bên trong proton, quark chạy gần tốc độ ánh sáng giữa một biển gluon. Chính năng lượng đó là khối lượng.", function (g) {
    var K = g.K; return [g.ci(76, 68, 60, "rgba(112,72,232,.12)", "#7048e8", 1.6), g.co(50, 48, 96, 42), g.co(98, 52, 82, 96), g.co(68, 98, 48, 60), g.co(76, 66, 118, 76, K.Y, 4), g.co(30, 78, 58, 86, K.Y, 4), g.q(46, 50, "u", 12), g.q(106, 44, "u", 12), g.q(76, 102, "d", 12), g.ar(38, 40, 28, 26, K.A, 2.2), g.ar(116, 38, 126, 24, K.A, 2.2), g.ar(88, 108, 106, 114, K.A, 2.2), g.bx(158, 12, 176, 34, "3 quark: 9 MeV (1%)", { s: K.q }), g.t(246, 63, "+", { z: 16, b: 1 }), g.bx(158, 70, 176, 34, "năng lượng: 929 MeV (99%)", { s: K.Y, b: 1, z: 11.5 }), g.t(246, 126, "= proton 938 MeV", { b: 1, z: 13 })];
  });
  F("melt", 126, "Trên khoảng hai nghìn tỉ độ, ranh giới giữa các proton và neutron biến mất: plasma quark – gluon.", function (g) {
    var K = g.K, S = [["u", 224, 30], ["d", 252, 22], ["u", 282, 34], ["d", 308, 26], ["d", 218, 62], ["u", 246, 56], ["u", 276, 68], ["d", 306, 60], ["u", 232, 90], ["d", 262, 94], ["d", 294, 92], ["u", 318, 84]];
    return [g.had(36, 34, 22, ["u", "u", "d"]), g.had(90, 34, 22, ["u", "d", "d"]), g.had(36, 86, 22, ["u", "d", "d"]), g.had(90, 86, 22, ["u", "u", "d"]), g.ar(124, 60, 188, 60, K.R, 3), g.em(156, 50, "🔥", 20), g.t(156, 80, "2×10¹² độ", { b: 1, z: 11 }), g.bx(200, 6, 136, 102, "", { f: "#fab005", o: .18, s: K.Y, r: 16 }), g.co(230, 42, 268, 44), g.co(262, 76, 300, 78), g.co(300, 42, 290, 60), S.map(function (a) { return g.q(a[1], a[2], a[0], 8); }), g.t(64, 122, "proton, neutron", { z: 11, c: K.M }), g.t(268, 122, "“súp” quark – gluon", { z: 11, c: K.M })];
  });
})();
