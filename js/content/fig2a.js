/* HÌNH MINH HOẠ LỚP 2A – bài 1–11: nucleon, nuclide, kích thước, lực hạt nhân, liên kết, mẫu giọt, mẫu vỏ, spin, hình dạng, phóng xạ, chu kì bán rã */
(function () {
  var Chem = window.Chem, F = Chem.fig, G = Chem.figGrid, B = Chem.figBits, PI = Math.PI;
  /* mảnh ghép riêng cho hạt nhân */
  B.p = function (g, x, y, r, l) { return g.ball(x, y, r || 9, g.K.p, l == null ? "p" : l); };
  B.n = function (g, x, y, r, l) { return g.ball(x, y, r || 9, g.K.n, l == null ? "n" : l); };
  B.al = function (g, x, y, r) { r = r || 6; return [g.ball(x - r * .8, y - r * .8, r, g.K.p), g.ball(x + r * .8, y + r * .8, r, g.K.p), g.ball(x + r * .8, y - r * .8, r, g.K.n), g.ball(x - r * .8, y + r * .8, r, g.K.n)]; };
  B.blob = function (g, x, y, r, l, c) { return [g.ci(x, y, r, c || "rgba(232,89,12,.2)", g.K.p, 1.8), l ? g.t(x, y + 5, l, { b: 1, z: Math.max(11, Math.min(15, r * .62)) }) : ""]; };

  /* ================= Bài 1 – nucleon ================= */
  F("nucl2", 148, "Hai viên gạch của hạt nhân. Chỉ khác nhau một quark, nhưng một hạt mang điện, một hạt không.", function (g) {
    var K = g.K; return [g.had(90, 52, 40, ["u", "u", "d"]), g.had(250, 52, 40, ["d", "d", "u"]), g.t(90, 112, "proton", { b: 1, z: 14, c: K.p }), g.t(250, 112, "neutron", { b: 1, z: 14 }), g.t(90, 130, "⅔ + ⅔ − ⅓ = +1", { z: 12 }), g.t(250, 130, "⅔ − ⅓ − ⅓ = 0", { z: 12 }), g.ar(140, 52, 200, 52, K.M, 2), g.ar(200, 52, 140, 52, K.M, 2), g.t(170, 40, "đổi 1 quark", { z: 11, c: K.M }), g.t(170, 146, "", {})];
  });
  F("nrad", 132, "Neutron nặng hơn proton một chút xíu, nên khi đứng một mình nó rã thành proton.", function (g) {
    var K = g.K; return [g.bx(18, 14, 38, 82, "", { f: K.n, s: "none", r: 4 }), g.bx(70, 18, 38, 78, "", { f: K.p, s: "none", r: 4 }), g.t(37, 114, "n", { b: 1, z: 14 }), g.t(89, 114, "p", { b: 1, z: 14 }), g.t(63, 10, "hơn 0,14 %", { z: 11, c: K.M, b: 1 }), g.ball(158, 54, 17, K.n, "n"), g.ar(180, 54, 212, 54, K.M, 2.4), g.t(196, 44, "≈ 15 phút", { z: 11, c: K.M }), g.ball(236, 54, 16, K.p, "p"), g.ar(250, 42, 288, 20, K.e, 2), g.ball(298, 16, 9, K.e, "e⁻", { z: 11 }), g.ar(250, 66, 288, 88, K.nu, 2, 1), g.ball(298, 92, 9, K.nu, "ν̄", { z: 11 }), g.t(240, 124, "n → p + e⁻ + ν̄ₑ", { b: 1 })];
  });
  F("mass99", 124, "Đặt ba quark lên cân: chỉ được 1 % khối lượng proton. 99 % còn lại là năng lượng bị nhốt bên trong.", function (g) {
    var K = g.K; return [g.bx(8, 26, 4, 34, "", { f: "#7048e8", s: "none", r: 1 }), g.bx(12, 26, 320, 34, "năng lượng gluon + quark chuyển động: 929 MeV", { f: K.Y, o: .28, s: "none", r: 1, z: 11.5, b: 1 }), g.t(8, 16, "ba quark: 9 MeV", { a: "s", z: 11.5, b: 1, c: "#7048e8" }), g.t(170, 86, "E = mc²", { b: 1, z: 18 }), g.t(170, 110, "người nặng 60 kg: chừng 59 kg là năng lượng bị nhốt", { z: 11.5, c: K.M })];
  });
  F("prad", 148, "Đo cỡ proton bằng cách bắn electron rồi xem chúng lệch bao nhiêu. Nếu nguyên tử to bằng sân vận động, proton chỉ bằng hạt đậu giữa sân.", function (g) {
    var K = g.K; return [[26, 44, 62, 80].map(function (y, i) { var b = y - 53; return [g.ar(14, y, 74, y, K.e, 2), g.pa("M74 " + y + "Q" + (118) + " " + y + " 168 " + (y - (b < 0 ? -1 : 1) * (Math.abs(b) < 15 ? 42 : 12)), 0, K.e, 2)]; }), g.ball(112, 53, 15, K.p, "p"), g.t(44, 104, "chùm electron", { z: 11.5, b: 1 }), g.ln(192, 10, 192, 110, K.L, 1.4), g.ci(262, 52, 36, "rgba(232,89,12,.18)", K.p, 2), g.ar(262, 52, 298, 52, K.R, 2.2), g.t(262, 42, "0,84 fm", { b: 1, z: 12 }), g.t(262, 108, "bán kính proton", { b: 1, z: 11.5 }), g.t(170, 134, "1 fm = một phần triệu tỉ mét", { z: 11.5, c: K.M })];
  });
  F("nchg", 140, "Neutron trung hoà vì các vùng dương và âm bên trong bù nhau, không phải vì nó trống rỗng.", function (g) {
    var K = g.K; return [g.ci(88, 56, 46, "rgba(28,126,214,.22)", K.e, 2), g.ci(88, 56, 32, "rgba(232,89,12,.35)", K.p, 1.4, 1), g.ci(88, 56, 13, "rgba(28,126,214,.45)", K.e, 1.2, 1), g.t(88, 61, "−", { b: 1, z: 16 }), g.t(88, 36, "+", { b: 1, z: 16 }), g.t(48, 62, "−", { b: 1, z: 16 }), g.t(88, 122, "bên trong neutron", { b: 1, z: 11.5 }), g.ln(170, 56, 326, 56, K.M, 1.5), g.cv(function (x) { var r = (x - 176) / 26; return 56 + 26 * Math.exp(-r * r * 4) - 34 * Math.exp(-Math.pow((r - 1.15) / .55, 2)) + 13 * Math.exp(-Math.pow((r - 3) / 1, 2)); }, 176, 322, K.R, 2.6), g.t(216, 16, "dương", { z: 11, c: K.p, b: 1 }), g.t(262, 84, "âm", { z: 11, c: K.e, b: 1 }), g.t(250, 122, "mật độ điện, từ tâm ra ngoài", { z: 11, c: K.M })];
  });
  F("mumom", 150, "Mỗi nucleon là một nam châm nhỏ. Nếu là hạt điểm, số đo phải là 1 và 0; số thật khác hẳn, nên bên trong phải có cấu trúc.", function (g) {
    var K = g.K; function m(x, l, c, up, v, e) { return [g.ball(x, 60, 19, c, l), up ? g.ar(x, 38, x, 6, K.R, 4) : g.ar(x, 82, x, 104, K.R, 4), g.t(x, 122, "đo: " + v, { b: 1, z: 13 }), g.t(x, 140, "nếu là điểm: " + e, { z: 11.5, c: K.M }), [30, 42].map(function (r) { return [g.pa("M" + (x + 8) + " 34Q" + (x + r + 14) + " 60 " + (x + 8) + " 86", 0, K.L, 1.6), g.pa("M" + (x - 8) + " 34Q" + (x - r - 14) + " 60 " + (x - 8) + " 86", 0, K.L, 1.6)]; })]; }
    return [m(92, "p", K.p, 1, "+2,793", "1"), m(248, "n", K.n, 0, "−1,913", "0")];
  });

  /* ================= Bài 2 – nuclide ================= */
  F("azn", 142, "Cách đọc kí hiệu hạt nhân. Lấy số trên trừ số dưới là ra số neutron.", function (g) {
    var K = g.K; return [g.t(96, 94, "C", { b: 1, z: 72 }), g.t(56, 52, "14", { b: 1, z: 26, c: K.A }), g.t(60, 104, "6", { b: 1, z: 26, c: K.p }), g.t(40, 20, "số khối A: tất cả nucleon", { a: "s", z: 11.5, b: 1, c: K.A }).replace('x="40"', 'x="8"'), g.t(8, 134, "số proton Z: tên nguyên tố", { a: "s", z: 11.5, b: 1, c: K.p }), g.ar(150, 74, 184, 74, K.M, 2), g.nuc(252, 62, 6, 8, 11), g.t(252, 122, "6 proton + 8 neutron", { b: 1 }), g.t(252, 138, "14 − 6 = 8", { z: 11.5, c: K.M })];
  });
  G("iso5", "Năm kiểu “họ hàng” giữa các hạt nhân, và ba đồng vị có tên riêng của hydrogen.", [
    ["Đồng vị:\ncùng số proton", function (x, y, g, K) { return [g.nuc(x - 26, y - 4, 6, 6, 5), g.nuc(x + 26, y - 4, 6, 8, 5), g.t(x - 26, y + 28, "¹²C", { b: 1 }), g.t(x + 26, y + 28, "¹⁴C", { b: 1 })]; }],
    ["Đồng khối:\ncùng tổng", function (x, y, g, K) { return [g.nuc(x - 26, y - 4, 6, 8, 5), g.nuc(x + 26, y - 4, 7, 7, 5), g.t(x - 26, y + 28, "¹⁴C", { b: 1 }), g.t(x + 26, y + 28, "¹⁴N", { b: 1 })]; }],
    ["Đồng neutron:\ncùng số neutron", function (x, y, g, K) { return [g.nuc(x - 26, y - 4, 6, 8, 5), g.nuc(x + 26, y - 4, 8, 8, 5), g.t(x - 26, y + 28, "¹⁴C", { b: 1 }), g.t(x + 26, y + 28, "¹⁶O", { b: 1 })]; }],
    ["Gương: đổi\np với n", function (x, y, g, K) { return [g.nuc(x - 26, y - 4, 1, 2, 8), g.ln(x, y - 26, x, y + 18, "#74c0fc", 3), g.nuc(x + 26, y - 4, 2, 1, 8), g.t(x - 26, y + 28, "³H", { b: 1 }), g.t(x + 26, y + 28, "³He", { b: 1 })]; }],
    ["Đồng phân:\nkhác năng lượng", function (x, y, g, K) { return [g.ln(x - 40, y + 16, x + 6, y + 16, K.T, 2.4), g.ln(x - 40, y - 16, x + 6, y - 16, K.R, 2.4), g.ar(x - 16, y - 13, x - 16, y + 12, K.Y, 2), g.t(x + 28, y - 12, "⁹⁹ᵐTc", { b: 1, z: 11.5 }), g.t(x + 28, y + 20, "⁹⁹Tc", { b: 1, z: 11.5 })]; }],
    ["¹H · ²H · ³H\nproti, deuteri, triti", function (x, y, g, K) { return [g.nuc(x - 34, y, 1, 0, 8), g.nuc(x, y, 1, 1, 8), g.nuc(x + 34, y, 1, 2, 8)]; }]
  ]);
  F("valley", 190, "Thung lũng bền: dải hẹp các hạt nhân bền. Càng xa dải, càng chóng rã; ra tới mép thì nucleon “nhỏ giọt” ra ngoài.", function (g) {
    var K = g.K, X = function (n) { return 38 + n * 1.4; }, Y = function (z) { return 158 - z * 1.42; }, i, s = "", u = "", d = "", N = function (z) { return z * (1 + .0061 * z); };
    for (i = 0; i <= 104; i += 4) { s += (i ? "L" : "M") + X(N(i)).toFixed(1) + " " + Y(i).toFixed(1); u += (i ? "L" : "M") + X(N(i) * (i > 6 ? .86 : .8) - 0).toFixed(1) + " " + Y(i).toFixed(1); }
    for (i = 104; i >= 0; i -= 4) d += "L" + X(N(i) * (i > 8 ? 1.24 : 1.6) + 2).toFixed(1) + " " + Y(i).toFixed(1);
    return [g.ar(36, 160, 334, 160, K.M, 1.6), g.ar(36, 160, 36, 8, K.M, 1.6), g.t(334, 176, "số neutron →", { a: "e", z: 11, c: K.M }), g.t(42, 14, "số proton", { a: "s", z: 11, c: K.M }), g.pa(u + d + "Z", "rgba(28,126,214,.16)", K.A, 1.4, 1), g.pa(s.replace(/L[\d.]+ [\d.]+(L[\d.]+ [\d.]+){5}$/, ""), 0, K.T, 6), g.t(124, 64, "mép proton", { z: 11, b: 1, a: "e", c: K.R }), g.t(176, 106, "mép neutron", { z: 11, b: 1, a: "s", c: K.R }), g.t(150, 142, "đường đậm: hạt nhân bền", { z: 11.5, b: 1, a: "s" }), g.t(247, 25, "siêu nặng", { z: 11, c: K.M })];
  });
  F("clavg", 124, "Cứ 4 nguyên tử chlorine thì khoảng 3 là ³⁵Cl và 1 là ³⁷Cl. Trung bình ra 35,45, con số trong bảng tuần hoàn.", function (g) {
    var K = g.K; return [[0, 1, 2].map(function (i) { return g.ball(34 + i * 44, 44, 18, K.G, "35", { z: 13 }); }), g.ball(166, 44, 20, K.A, "37", { z: 13 }), g.t(78, 84, "76 %", { b: 1, z: 13 }), g.t(166, 84, "24 %", { b: 1, z: 13 }), g.ar(196, 44, 226, 44, K.M, 2.2), g.bx(236, 10, 76, 74, "", { r: 8, f: K.C }), g.t(246, 26, "17", { a: "s", z: 11.5 }), g.t(274, 54, "Cl", { b: 1, z: 26 }), g.t(274, 76, "35,45", { b: 1, z: 13, c: K.R }), g.t(170, 112, "0,76 × 34,97 + 0,24 × 36,97 ≈ 35,45", { z: 12 })];
  });

  /* ================= Bài 3 – tìm ra hạt nhân ================= */
  G("disc4", "Bốn bước tìm ra hạt nhân và hai viên gạch của nó.", [
    ["1911: vài hạt α\nbật ngược", function (x, y, g, K) { return [g.bx(x + 6, y - 30, 7, 60, "", { r: 1, f: K.h, s: "none" }), [-20, -7].map(function (d) { return g.ar(x - 66, y + d, x + 60, y + d, K.R, 1.8); }), g.pa("M" + (x - 66) + " " + (y + 14) + "H" + (x + 5) + "L" + (x - 40) + " " + (y + 28), 0, K.R, 2.4), g.head(x - 42, y + 29, 2.75, K.R, 9)]; }],
    ["1913: tia X cho biết\nsố thứ tự Z", function (x, y, g, K) { return [g.ln(x - 60, y + 27, x + 60, y + 27, K.M, 1.4), g.ln(x - 60, y + 27, x - 60, y - 28, K.M, 1.4), g.ln(x - 52, y + 22, x + 52, y - 22, K.A, 2), [0, 1, 2, 3, 4, 5].map(function (i) { return g.ball(x - 48 + i * 19, y + 20 - i * 8, 4, K.R); }), g.t(x + 40, y + 20, "Z", { b: 1 }), g.t(x - 40, y - 18, "√ tần số", { z: 11, c: K.M, a: "s" }).replace(/x="[\d.]+"/, 'x="' + (x - 54) + '"')]; }],
    ["1919: bật được proton\nra khỏi nitơ", function (x, y, g, K) { return [B.al(g, x - 56, y, 5), g.ar(x - 42, y, x - 22, y, K.M, 1.8), B.blob(g, x - 2, y, 16, "N"), g.ar(x + 17, y, x + 38, y, K.M, 1.8), B.p(g, x + 52, y, 10)]; }],
    ["1932: tìm ra\nneutron", function (x, y, g, K) { return [B.al(g, x - 58, y, 5), g.ar(x - 45, y, x - 34, y, K.M, 1.8), B.blob(g, x - 17, y, 14, "Be"), g.ar(x, y, x + 14, y, K.n, 1.8, 1), B.n(g, x + 24, y, 8), g.ar(x + 34, y, x + 46, y, K.M, 1.8), B.p(g, x + 58, y - 8, 8)]; }]
  ], { c: 2, h: 66 });
  F("rsize", 142, "Bán kính hạt nhân vẽ đúng tỉ lệ. Gấp 8 lần nucleon thì bán kính chỉ gấp 2, giống giọt nước to dần.", function (g) {
    var K = g.K, L = [["¹H", 1, .84, 24], ["⁴He", 4, 1.68, 66], ["¹²C", 12, 2.7, 122], ["⁵⁶Fe", 56, 4.6, 196], ["²⁰⁸Pb", 208, 7.1, 284]];
    return L.map(function (a) { return [g.ci(a[3], 104 - a[2] * 6.8, a[2] * 6.8, "rgba(232,89,12,.22)", K.p, 1.8), a[1] > 11 ? g.t(a[3], 104 - a[2] * 6.8 + 5, String(a[2]).replace(".", ",") + " fm", { z: 11.5, b: 1 }) : "", g.t(a[3], 122, a[0], { b: 1 })]; }).concat([g.ln(10, 105, 332, 105, K.M, 1.4), g.t(140, 20, "R ≈ 1,2 fm × A^⅓", { b: 1, z: 13 }).replace("A^⅓", "∛A")]);
  });
  F("spoon", 116, "Một thìa cà phê vật chất hạt nhân nặng cỡ một tỉ tấn, bằng cả một quả núi.", function (g) {
    var K = g.K; return [g.em(66, 62, "🥄", 44), g.ball(48, 34, 7, K.p), g.t(66, 92, "một thìa cà phê", { b: 1, z: 11.5 }), g.t(166, 58, "=", { b: 1, z: 28 }), g.em(256, 66, "🏔️", 56), g.t(256, 92, "≈ 1 000 000 000 tấn", { b: 1, z: 12 }), g.t(170, 112, "2,3 × 10¹⁷ kg/m³, gần như nhau ở mọi hạt nhân", { z: 11.5, c: K.M })];
  });
  F("woods", 160, "Mật độ từ tâm ra mép của ba hạt nhân: bên trong gần như phẳng, ở mép giảm dần trong 2–3 fm chứ không cắt ngang.", function (g) {
    var K = g.K, X = function (r) { return 40 + r * 28; }, Y = function (d) { return 128 - d * 610; };
    return [g.ar(40, 128, 332, 128, K.M, 1.6), g.ar(40, 128, 40, 12, K.M, 1.6), g.t(46, 18, "mật độ", { a: "s", z: 11, c: K.M }), [2, 4, 6, 8, 10].map(function (r) { return [g.ln(X(r), 128, X(r), 132, K.M, 1.3), g.t(X(r), 146, "" + r, { z: 11, c: K.M })]; }), g.t(332, 158, "cách tâm (fm)", { a: "e", z: 11, c: K.M }), [[40, 3.6, K.G, "⁴⁰Ca", 24], [120, 5.4, K.A, "¹²⁰Sn", 42], [208, 6.6, K.R, "²⁰⁸Pb", 60]].map(function (a) { return [g.cv(function (x) { var r = (x - 40) / 28; return Y(.165 / (1 + Math.exp((r - a[1]) / .54))); }, 41, 326, a[2], 2.6), g.ln(276, a[4] - 4, 292, a[4] - 4, a[2], 3), g.t(298, a[4], a[3], { a: "s", b: 1, z: 11.5 })]; })];
  });
  G("prob4", "Bốn cách khác nhau để “sờ” hạt nhân.", [
    ["Bắn electron", function (x, y, g, K) { return [B.blob(g, x, y, 14), g.pa("M" + (x - 60) + " " + (y - 22) + "Q" + (x) + " " + (y - 24) + " " + (x + 50) + " " + (y + 6), 0, K.e, 2.2), g.head(x + 52, y + 7.5, .55, K.e, 9)]; }],
    ["Laser: dịch chuyển\nđồng vị", function (x, y, g, K) { return [g.ln(x - 60, y - 10, x - 20, y - 10, K.R, 5), g.ar(x - 60, y - 10, x - 14, y - 10, K.R, 3), [[-1, K.A], [16, K.G]].map(function (a) { return g.cv(function (u) { return y + 24 - 36 * Math.exp(-Math.pow((u - x - 20 - a[0]) / 4, 2)); }, x + 2, x + 56, a[1], 2, 0, 1); })]; }],
    ["Nguyên tử muon", function (x, y, g, K) { return [g.ci(x, y, 13, "none", K.M, 1.3, 1), B.blob(g, x, y, 7), g.ball(x + 13, y, 5, K.e), g.t(x + 33, y + 4, "μ⁻ sát", { z: 11, c: K.M, a: "s" }), g.ci(x, y, 30, "none", K.L, 1.3, 1)]; }],
    ["Va chạm ở máy\ngia tốc", function (x, y, g, K) { return [g.el(x - 20, y, 4, 24, "rgba(232,89,12,.3)", K.p, 1.8), g.el(x + 20, y, 4, 24, "rgba(232,89,12,.3)", K.p, 1.8), g.ar(x - 56, y, x - 28, y, K.M, 2.2), g.ar(x + 56, y, x + 28, y, K.M, 2.2)]; }]
  ], { c: 2 });

  /* ================= Bài 4 – lực hạt nhân ================= */
  F("tug", 128, "Hai proton cách nhau 1 fm: lực điện đẩy ra, lực hạt nhân kéo vào mạnh hơn nhiều.", function (g) {
    var K = g.K; return [g.ball(134, 56, 23, K.p, "p", { z: 17 }), g.ball(206, 56, 23, K.p, "p", { z: 17 }), g.ar(108, 40, 62, 40, K.R, 2.6), g.ar(232, 40, 278, 40, K.R, 2.6), g.t(52, 30, "lực điện: đẩy", { z: 11.5, b: 1, c: K.R }), g.t(286, 30, "≈ 230 N", { z: 11.5, b: 1, c: K.R }), g.ar(46, 72, 108, 72, K.G, 6), g.ar(294, 72, 232, 72, K.G, 6), g.t(66, 98, "lực hạt nhân: kéo", { z: 11.5, b: 1, c: K.G }), g.t(280, 98, "mạnh hơn nhiều", { z: 11.5, b: 1, c: K.G }), g.t(170, 122, "230 N = trọng lượng một vật 23 kg", { z: 11.5, c: K.M })];
  });
  G("nforce", "Tám nét tính cách của lực hạt nhân.", [
    ["Tầm rất ngắn", function (x, y, g, K) { return [B.n(g, x - 34, y, 9), g.ci(x - 34, y, 20, "rgba(47,158,68,.14)", K.G, 1.4, 1), B.n(g, x + 32, y, 9), g.t(x + 6, y - 16, "3 fm: hết", { z: 11, c: K.M })]; }],
    ["Lõi cứng", function (x, y, g, K) { return [g.ball(x - 11, y, 15, K.p), g.ball(x + 13, y, 15, K.n), g.ar(x - 27, y, x - 46, y, K.R, 2.6), g.ar(x + 29, y, x + 47, y, K.R, 2.6)]; }],
    ["Không phân biệt\nđiện tích", function (x, y, g, K) { return [["p", "p"], ["n", "n"], ["p", "n"]].map(function (a, i) { return a.map(function (l, j) { return g.ball(x - 40 + i * 36 + j * 12, y, 7, l === "p" ? K.p : K.n, l, { z: 11 }); }); }); }],
    ["Thích spin\ncùng chiều", function (x, y, g, K) { return [B.p(g, x - 14, y, 11), B.n(g, x + 14, y, 11), g.ar(x - 14, y - 13, x - 14, y - 29, K.R, 2.2), g.ar(x + 14, y - 13, x + 14, y - 29, K.R, 2.2), g.t(x, y + 28, "✔ hút mạnh hơn", { z: 11, c: K.G })]; }],
    ["Lực tensor:\ncó hướng", function (x, y, g, K) { return [g.el(x, y, 16, 27, "rgba(112,72,232,.14)", "#7048e8", 1.6), B.p(g, x, y - 12, 9), B.n(g, x, y + 12, 9)]; }],
    ["Spin – quỹ đạo", function (x, y, g, K) { return [g.ci(x, y, 7, "rgba(232,89,12,.3)", K.p, 1.4), g.el(x, y, 36, 15, "none", K.M, 1.5, 1), B.n(g, x + 34, y - 4, 8), g.ar(x + 34, y - 14, x + 34, y - 29, K.R, 2.2)]; }],
    ["Bão hoà: chỉ hút\nláng giềng", function (x, y, g, K) { return [[0, 1, 2, 3, 4, 5].map(function (i) { var a = i * PI / 3; return [g.ln(x, y, x + 20 * Math.cos(a), y + 20 * Math.sin(a), K.G, 2.4), g.ball(x + 20 * Math.cos(a), y + 20 * Math.sin(a), 7, i % 2 ? K.p : K.n)]; }), g.ball(x, y, 8, K.R), g.ball(x + 44, y, 6, K.n, "", { o: .5 })]; }],
    ["Lực ba nucleon", function (x, y, g, K) { return [g.pa("M" + x + " " + (y - 18) + "L" + (x - 24) + " " + (y + 16) + "L" + (x + 24) + " " + (y + 16) + "Z", "rgba(47,158,68,.18)", K.G, 2), B.p(g, x, y - 18, 9), B.n(g, x - 24, y + 16, 9), B.n(g, x + 24, y + 16, 9)]; }]
  ]);
  F("yuk", 152, "Hai nucleon ném pion qua lại như ném bóng. Bóng nặng thì không ném xa được, nên lực có tầm ngắn.", function (g) {
    var K = g.K; return [g.had(70, 52, 34, ["u", "u", "d"]), g.had(270, 52, 34, ["d", "d", "u"]), g.pa("M106 40Q170 -4 234 40", 0, "#7048e8", 2.2, 1), g.head(236, 42, .7, "#7048e8", 10), g.pa("M234 68Q170 112 106 68", 0, "#7048e8", 2.2, 1), g.head(104, 66, 3.8, "#7048e8", 10), g.ball(170, 19, 13, "#7048e8", "π", { z: 14 }), g.t(170, 60, "≈ 1,4 fm", { b: 1, c: K.M }), g.t(70, 106, "proton", { b: 1 }), g.t(270, 106, "neutron", { b: 1 }), g.t(170, 128, "Yukawa đoán năm 1935, tìm thấy pion năm 1947 ✔", { z: 11.5, b: 1 }), g.t(170, 146, "nhìn sâu hơn: các quark bên trong kéo nhau", { z: 11.5, c: K.M })];
  });
  F("deut", 148, "Deuteron dính rất lỏng: phần lớn thời gian proton và neutron ở ngoài cả tầm hút của nhau.", function (g) {
    var K = g.K; return [g.ln(26, 72, 326, 72, K.M, 1.4), g.pa("M26 20V24H48V122H92V72H326", 0, K.T, 2.4), g.pa("M48 72H92V122H48Z", "rgba(47,158,68,.16)"), g.t(70, 138, "tầm hút", { z: 11.5, b: 1, c: K.G }), g.ln(48, 80, 92, 80, K.R, 2.2), g.t(104, 92, "mức năng lượng: chỉ sâu 2,22 MeV", { a: "s", z: 11.5, b: 1, c: K.R }), g.cv(function (x) { return x < 92 ? 72 - 42 * Math.sin((x - 48) / 44 * 1.85) / Math.sin(1.85) * .98 : 72 - 42 * Math.exp(-(x - 92) / 70); }, 48, 322, K.A, 2.8, 0, 1), g.t(214, 38, "sóng của cặp p – n lan ra xa", { b: 1, z: 11.5, c: K.A }), g.t(214, 126, "yếu đi vài phần trăm là rời nhau", { z: 11.5, c: K.M })];
  });

  /* ================= Bài 5 – năng lượng liên kết ================= */
  F("bscale", 150, "Cân bốn mảnh rời, rồi cân hạt heli ghép từ chính chúng: heli nhẹ hơn. Phần hụt đã bay đi thành năng lượng.", function (g) {
    var K = g.K; return [g.pa("M158 130L170 58L182 130Z", K.C2, K.M, 2), g.ln(70, 46, 270, 72, K.T, 4), g.ln(70, 46, 70, 60, K.M, 1.6), g.ln(270, 72, 270, 86, K.M, 1.6), g.pa("M22 60H118Q112 74 70 74Q28 74 22 60Z", K.C2, K.M, 1.8), g.pa("M222 86H318Q312 100 270 100Q228 100 222 86Z", K.C2, K.M, 1.8)].concat([[B.al(g, 70, 32, 9)], [B.p(g, 236, 76, 9), B.p(g, 258, 76, 9), B.n(g, 280, 76, 9), B.n(g, 302, 76, 9)], g.t(70, 94, "4,00260 u", { b: 1 }), g.t(270, 120, "4,03298 u", { b: 1 }), g.t(70, 110, "heli-4 (nhẹ hơn)", { z: 11, c: K.M }), g.t(270, 136, "bốn mảnh rời", { z: 11, c: K.M }), g.t(170, 14, "hụt 0,03038 u = 28,3 MeV", { b: 1, c: K.R, z: 13 })]);
  });
  F("bcur2", 172, "Mọi hạt nhân đều “muốn” leo lên đỉnh sắt – nickel. Từ trái leo lên bằng cách ghép, từ phải leo lên bằng cách tách.", function (g) {
    var K = g.K, P = [[2, 1.1], [3, 2.8], [4, 7.07], [6, 5.3], [7, 5.6], [9, 6.46], [12, 7.68], [16, 7.98], [20, 8.03], [28, 8.45], [40, 8.55], [56, 8.79], [62, 8.795], [90, 8.7], [120, 8.5], [150, 8.26], [180, 8.02], [208, 7.87], [238, 7.57]], X = function (a) { return 40 + a * 1.2; }, Y = function (b) { return 138 - b * 13.4; };
    return [g.ar(40, 138, 334, 138, K.M, 1.5), g.ar(40, 138, 40, 8, K.M, 1.5), g.t(334, 154, "số nucleon A →", { a: "e", z: 11, c: K.M }), g.t(46, 14, "MeV mỗi nucleon", { a: "s", z: 11, c: K.M }), g.pa(P.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(""), 0, K.A, 2.8), g.ball(X(56), Y(8.79), 5, K.R), g.t(X(100), Y(8.79) + 25, "đỉnh: sắt, nickel", { b: 1, z: 11.5 }), g.ball(X(4), Y(7.07), 4, K.p), g.t(X(4) + 26, Y(6.9), "", {}), g.ar(70, 118, 88, 44, K.G, 3), g.t(92, 104, "ghép lại = nhiệt hạch", { a: "s", b: 1, z: 12, c: K.G }), g.ar(316, 58, 220, 44, K.Y, 3), g.t(328, 78, "tách ra = phân hạch", { a: "e", b: 1, z: 12, c: K.Y }), g.t(X(238), Y(7.57) - 8, "U", { b: 1 }), g.t(170, 169, "", {})];
  });
  F("chemnu", 126, "Cùng là “toả nhiệt”, nhưng phản ứng hạt nhân cho năng lượng gấp hàng triệu lần phản ứng hoá học.", function (g) {
    var K = g.K; return [g.em(64, 48, "🔥", 32), g.t(64, 74, "đốt 1 phân tử methane", { z: 11.5 }), g.t(64, 94, "9 eV", { b: 1, z: 16 }), g.t(164, 48, "✕ 3 triệu", { b: 1, z: 13, c: K.R }), g.ar(130, 58, 200, 58, K.R, 2.6), g.em(262, 50, "☀️", 38), g.t(262, 74, "ghép 1 hạt nhân heli", { z: 11.5 }), g.t(262, 94, "28 300 000 eV", { b: 1, z: 16 }), g.t(170, 120, "lực mạnh ≫ lực điện giữa các electron", { z: 11.5, c: K.M })];
  });
  F("sepn", 120, "Rút một neutron ra thường tốn 5–10 MeV. Khi giá của nó bằng 0, neutron tự rơi ra: đó là mép của bản đồ.", function (g) {
    var K = g.K; return [g.nuc(58, 50, 6, 7, 9), g.ar(84, 44, 122, 34, K.R, 2.6), B.n(g, 136, 30, 10), g.t(86, 100, "phải kéo: 5–10 MeV", { b: 1, z: 11.5 }), g.ln(176, 10, 176, 108, K.L, 1.4), g.nuc(230, 50, 3, 9, 8.5), B.n(g, 272, 66, 9), B.n(g, 296, 82, 9), g.ar(306, 88, 324, 98, K.M, 1.8, 1), g.t(256, 112, "tự rơi ra: 0 MeV", { b: 1, z: 11.5 })];
  });

  /* ================= Bài 6 – mẫu giọt ================= */
  G("semf5", "Năm số hạng của công thức giọt chất lỏng. Mũi tên lên: bền hơn; mũi tên xuống: kém bền.", [
    ["1. Thể tích ↑", function (x, y, g, K) { return [g.nuc(x, y, 6, 7, 7)]; }],
    ["2. Bề mặt ↓", function (x, y, g, K) { return [g.nuc(x, y, 6, 7, 6), g.ci(x, y, 28, "none", K.R, 2.4, "5 4")]; }],
    ["3. Lực đẩy điện ↓", function (x, y, g, K) { return [B.p(g, x - 12, y, 9), B.p(g, x + 12, y, 9), g.ar(x - 23, y, x - 44, y, K.R, 2.4), g.ar(x + 23, y, x + 44, y, K.R, 2.4)]; }],
    ["4. Mất cân đối ↓", function (x, y, g, K) { return [[0, 1].map(function (i) { return g.ball(x - 24, y + 18 - i * 13, 6, K.p); }), [0, 1, 2, 3].map(function (i) { return g.ball(x + 24, y + 18 - i * 13, 6, K.n); }), g.ln(x - 42, y + 26, x - 6, y + 26, K.M, 1.6), g.ln(x + 6, y + 26, x + 42, y + 26, K.M, 1.6)]; }],
    ["5. Ghép cặp ↑", function (x, y, g, K) { return [[-26, 22].map(function (d, i) { return [g.ball(x + d - 8, y, 8, i ? K.n : K.p), g.ball(x + d + 8, y, 8, i ? K.n : K.p), g.ar(x + d - 8, y - 10, x + d - 8, y - 26, K.R, 2), g.ar(x + d + 8, y - 26, x + d + 8, y - 10, K.R, 2)]; })]; }]
  ]);
  F("nzline", 186, "Mỗi chấm là một hạt nhân bền. Hạt nhân nhẹ nằm trên đường N = Z; hạt nhân nặng cần thêm nhiều neutron làm “keo”.", function (g) {
    var K = g.K, X = function (z) { return 44 + z * 3.1; }, Y = function (n) { return 156 - n * 1.08; };
    return [g.ar(44, 156, 330, 156, K.M, 1.5), g.ar(44, 156, 44, 8, K.M, 1.5), g.t(330, 172, "số proton Z →", { a: "e", z: 11, c: K.M }), g.t(50, 14, "số neutron N", { a: "s", z: 11, c: K.M }), g.ln(X(0), Y(0), X(88), Y(88), K.M, 1.6, 1), g.t(X(46), Y(28), "N = Z", { z: 11.5, c: K.M }), [[2, 2, ""], [6, 6, ""], [8, 8, ""], [14, 14, ""], [20, 20, "⁴⁰Ca"], [26, 30, "⁵⁶Fe"], [34, 46, ""], [42, 56, ""], [50, 70, "¹²⁰Sn"], [58, 82, ""], [66, 98, ""], [74, 110, ""], [79, 118, ""], [82, 126, "²⁰⁸Pb"]].map(function (a) { return [g.ball(X(a[0]), Y(a[1]), 4.6, K.A), a[2] ? g.t(X(a[0]) - 8, Y(a[1]) - 5, a[2], { a: "e", z: 11.5, b: 1 }) : ""]; }), g.ar(X(82), Y(84), X(82), Y(120), K.Y, 2), g.t(332, Y(48), "thêm 44 neutron", { a: "e", z: 11.5, b: 1, c: K.Y })];
  });
  F("evod", 128, "Trong số hạt nhân bền, loại “chẵn – chẵn” nhiều nhất. Loại “lẻ – lẻ” chỉ có 5.", function (g) {
    var K = g.K; return [["chẵn – chẵn", 144, K.G], ["một chẵn, một lẻ", 102, K.Y], ["lẻ – lẻ", 5, K.R]].map(function (a, i) { var y = 12 + i * 34; return [g.t(112, y + 14, a[0], { a: "e", b: 1, z: 12 }), g.bx(120, y, a[1] * 1.25, 20, "", { f: a[2], s: "none", r: 4 }), g.t(126 + a[1] * 1.25, y + 15, "" + a[1], { a: "s", b: 1, z: 13 })]; }).concat([g.t(170, 122, "số hạt nhân bền", { z: 11, c: K.M })]);
  });
  F("dropok", 128, "Mẫu giọt giải thích được phân hạch, nhưng không thấy trước được các con số bền lạ thường.", function (g) {
    var K = g.K; return [g.ci(36, 46, 22, "rgba(232,89,12,.2)", K.p, 2), g.ar(62, 46, 76, 46, K.M, 1.8), g.pa("M84 46C84 22 108 26 114 38C120 26 146 22 146 46C146 70 120 66 114 54C108 66 84 70 84 46Z", "rgba(232,89,12,.2)", K.p, 2), g.t(90, 92, "giọt thắt lại rồi vỡ đôi ✔", { b: 1, z: 11.5, c: K.G }), g.ln(176, 10, 176, 116, K.L, 1.4), ["2", "8", "20", "28", "50", "82", "126"].map(function (s, i) { return g.bx(190 + (i % 4) * 36, 18 + Math.floor(i / 4) * 32, 32, 26, s, { b: 1, z: 13, s: K.Y }); }), g.t(258, 92, "vì sao các số này? ✘", { b: 1, z: 11.5, c: K.R }), g.t(170, 122, "phải nhờ tới mẫu vỏ (bài sau)", { z: 11.5, c: K.M })];
  });

  /* ================= Bài 7 – mẫu vỏ ================= */
  F("shvs", 172, "Electron đầy lớp cho khí hiếm. Proton và neutron đầy vỏ cho hạt nhân ma thuật.", function (g) {
    var K = g.K; function L(x, a, c, l) { return [a.map(function (n, i) { var y = 128 - i * 21; return [g.ln(x, y, x + 74, y, c, 3), g.t(x + 84, y + 5, "" + n, { a: "s", b: 1, z: 13 })]; }), g.t(x + 44, 150, l, { b: 1 })]; }
    return [L(20, [2, 10, 18, 36, 54, 86], K.e, "electron"), g.t(64, 168, "He Ne Ar Kr Xe Rn", { z: 11, c: K.M }), g.ln(170, 10, 170, 160, K.L, 1.4), L(196, [2, 8, 20, 28, 50, 82], K.p, "proton, neutron"), g.t(240, 168, "neutron còn thêm 126", { z: 11, c: K.M }), [0, 1].map(function (i) { return g.ball(40 + i * 26, 121, 5, K.e); }), [0, 1].map(function (i) { return g.ball(216 + i * 26, 121, 5, K.p); })];
  });
  F("spinorb", 156, "Khi spin cùng chiều với chuyển động quanh tâm, mức hạ xuống; ngược chiều thì nâng lên. Mức 1f tách đôi và con số 28 hiện ra.", function (g) {
    var K = g.K; return [g.ln(20, 70, 96, 70, K.M, 3), g.t(58, 60, "1f", { b: 1, z: 14 }), g.t(58, 88, "14 chỗ", { z: 11.5, c: K.M }), g.ln(96, 70, 140, 34, K.M, 1.4, 1), g.ln(96, 70, 140, 108, K.M, 1.4, 1), g.ln(140, 34, 220, 34, K.R, 3), g.ln(140, 108, 220, 108, K.G, 3), g.t(180, 25, "1f 5/2: 6 chỗ", { b: 1, z: 12 }), g.t(180, 126, "1f 7/2: 8 chỗ", { b: 1, z: 12 }), g.pa("M232 108H240V20H232", 0, "none"), g.t(238, 38, "ngược chiều ↑↓", { a: "s", z: 11.5, c: K.M }), g.t(238, 112, "cùng chiều ↑↑", { a: "s", z: 11.5, c: K.M }), g.pa("M150 46V96", 0, K.Y, 2, 1), g.t(184, 76, "khe lớn", { z: 11.5, b: 1, c: K.Y }), g.t(170, 150, "20 chỗ phía dưới + 8 = 28 ✔", { b: 1, z: 13 })];
  });
  G("magev", "Bốn bằng chứng cho thấy các số ma thuật là có thật.", [
    ["Thiếc (Z = 50):\n10 đồng vị bền", function (x, y, g, K) { var o = [], i; for (i = 0; i < 10; i++) o.push(g.bx(x - 60 + (i % 5) * 25, y - 22 + Math.floor(i / 5) * 24, 21, 20, ["112", "114", "115", "116", "117", "118", "119", "120", "122", "124"][i], { z: 11, r: 3, b: 1, f: K.A, o: .25 })); return o; }],
    ["Năng lượng tách tụt\nngay sau số ma thuật", function (x, y, g, K) { return [g.ln(x - 60, y + 26, x + 62, y + 26, K.M, 1.4), g.pa("M" + (x - 58) + " " + (y - 8) + "L" + (x - 4) + " " + (y - 14) + "L" + (x + 2) + " " + (y + 12) + "L" + (x + 58) + " " + (y + 6), 0, K.R, 2.8), g.ln(x - 2, y - 28, x - 2, y + 26, K.Y, 1.6, 1), g.t(x + 22, y - 18, "82", { b: 1, c: K.Y })]; }],
    ["Khó bị kích thích", function (x, y, g, K) { return [["²⁰⁸Pb", 40, -34], ["²⁰⁶Pb", 13, 34]].map(function (a) { return [g.ln(x + a[2] - 22, y + 20, x + a[2] + 22, y + 20, K.T, 2.6), g.ln(x + a[2] - 22, y + 20 - a[1], x + a[2] + 22, y + 20 - a[1], K.R, 2.6), g.ar(x + a[2], y + 18, x + a[2], y + 23 - a[1], K.M, 1.6)]; }).concat([g.t(x - 34, y + 34, "²⁰⁸Pb", { z: 11, b: 1 }), g.t(x + 34, y + 34, "²⁰⁶Pb", { z: 11, b: 1 })]); }],
    ["Chuỗi phóng xạ\ndừng ở chì (Z = 82)", function (x, y, g, K) { return [0, 1, 2, 3, 4].map(function (i) { return [g.ball(x - 54 + i * 24, y - 20 + i * 9, 7, i === 4 ? K.G : K.p), i < 4 ? g.ar(x - 46 + i * 24, y - 16 + i * 9, x - 38 + i * 24, y - 13 + i * 9, K.M, 1.4) : g.t(x + 58, y + 20, "Pb", { b: 1 })]; }); }]
  ], { c: 2, h: 72 });
  F("dmag", 196, "Các hạt nhân ma thuật kép nằm ở chỗ hai đường ma thuật cắt nhau.", function (g) {
    var K = g.K, X = function (n) { return 40 + n * 2.1; }, Y = function (z) { return 164 - z * 1.72; }, M = [2, 8, 20, 28, 50, 82, 126];
    return [g.ar(40, 164, 334, 164, K.M, 1.5), g.ar(40, 164, 40, 6, K.M, 1.5), g.t(334, 192, "số neutron →", { a: "e", z: 11, c: K.M }), g.t(46, 12, "số proton", { a: "s", z: 11, c: K.M }), M.slice(1).map(function (m) { return [g.ln(X(m), 164, X(m), Y(Math.min(88, m)) - 4 < 20 ? 20 : Y(Math.min(88, m)) - 10, K.L, 1.4), g.t(X(m), 178, "" + m, { z: 11, c: K.M })]; }), M.slice(1, 6).map(function (m) { return [g.ln(40, Y(m), X(Math.min(132, m * 1.7 + 6)), Y(m), K.L, 1.4), g.t(35, Y(m) + 4, "" + m, { z: 11, c: K.M, a: "e" })]; }), [[2, 2, "⁴He", 15, 3], [8, 8, "¹⁶O", 8, -3], [20, 20, "⁴⁰Ca", -8, -6], [20, 28, "⁴⁸Ca", 8, 13], [28, 28, "⁵⁶Ni", -8, -6], [28, 50, "⁷⁸Ni", 8, 4], [50, 50, "¹⁰⁰Sn", -8, -6], [50, 82, "¹³²Sn", 8, 4], [82, 126, "²⁰⁸Pb", -8, -6]].map(function (a) { return [g.ball(X(a[1]), Y(a[0]), 5, K.R), g.t(X(a[1]) + a[3], Y(a[0]) + a[4], a[2], { a: a[3] < 0 ? "e" : "s", b: 1, z: 11.5 })]; })];
  });
  G("shx", "Khi mẫu vỏ đơn giản không còn đủ.", [
    ["Đảo nghịch:\nvỏ đổi chỗ", function (x, y, g, K) { return [g.ln(x - 40, y - 12, x - 12, y - 12, K.A, 3), g.ln(x - 40, y + 14, x - 12, y + 14, K.R, 3), g.ln(x + 12, y + 14, x + 40, y + 14, K.A, 3), g.ln(x + 12, y - 12, x + 40, y - 12, K.R, 3), g.ln(x - 10, y - 11, x + 10, y + 13, K.A, 1.4, 1), g.ln(x - 10, y + 13, x + 10, y - 11, K.R, 1.4, 1)]; }],
    ["²⁸O tan ngay:\n²⁴O + 4 neutron", function (x, y, g, K) { return [B.blob(g, x - 20, y, 19, "²⁴O"), [[14, -20], [30, -8], [30, 10], [14, 22]].map(function (p) { return B.n(g, x + p[0], y + p[1], 6.5, ""); })]; }],
    ["Tính từ đầu,\ntới ²⁰⁸Pb (2022)", function (x, y, g, K) { return [g.em(x - 24, y + 10, "💻", 28), g.ar(x - 4, y, x + 12, y, K.M, 1.8), g.nuc(x + 32, y, 6, 8, 5)]; }]
  ]);

  /* ================= Bài 8 – spin, kích thích ================= */
  F("pair0", 118, "Nucleon ghép cặp quay ngược nhau nên triệt tiêu: hạt nhân chẵn – chẵn luôn có spin 0. Hạt nhân lẻ lấy spin của nucleon lẻ.", function (g) {
    var K = g.K; function pr(x, c, one) { return [g.ball(x, 46, 10, c), g.ar(x, 34, x, 14, K.R, 2.2), one ? "" : [g.ball(x + 20, 46, 10, c), g.ar(x + 20, 14, x + 20, 34, K.R, 2.2)]]; }
    return [pr(22, K.p), pr(68, K.p), pr(114, K.n), g.t(88, 82, "chẵn – chẵn", { b: 1 }), g.t(88, 102, "spin tổng = 0⁺", { b: 1, c: K.G, z: 13 }), g.ln(168, 8, 168, 108, K.L, 1.4), pr(196, K.p), pr(242, K.n), pr(298, K.n, 1), g.t(250, 82, "lẻ một neutron", { b: 1 }), g.t(250, 102, "spin tổng ≠ 0", { b: 1, c: K.Y, z: 13 })];
  });
  G("deex", "Bốn cách một hạt nhân đang kích thích tụt xuống bậc dưới.", [
    ["Phát gamma", function (x, y, g, K) { return [B.blob(g, x - 36, y, 15), g.wv(x - 18, y, x + 54, y, K.Y, 6, 11, { h: 1 }), g.t(x + 20, y - 14, "γ", { b: 1, z: 14 })]; }],
    ["Biến đổi nội: đá\nmột electron ra", function (x, y, g, K) { return [B.blob(g, x - 30, y, 12), g.ci(x - 30, y, 26, "none", K.M, 1.3, 1), g.ball(x - 6, y - 10, 6, K.e), g.ar(x + 2, y - 13, x + 50, y - 26, K.e, 2.2), g.t(x + 40, y - 4, "e⁻", { b: 1 })]; }],
    ["Tạo cặp e⁻ e⁺\n(trên 1,02 MeV)", function (x, y, g, K) { return [B.blob(g, x - 36, y, 15), g.ar(x - 18, y - 4, x + 36, y - 20, K.e, 2.2), g.ar(x - 18, y + 4, x + 36, y + 20, K.ep, 2.2), g.t(x + 50, y - 16, "e⁻", { b: 1 }), g.t(x + 50, y + 24, "e⁺", { b: 1 })]; }],
    ["Hai photon cùng lúc\n(hiếm)", function (x, y, g, K) { return [B.blob(g, x - 36, y, 15), g.wv(x - 18, y - 6, x + 50, y - 22, K.Y, 4, 10, { h: 1 }), g.wv(x - 18, y + 6, x + 50, y + 22, K.Y, 4, 10, { h: 1 })]; }]
  ], { c: 2, h: 60 });
  F("isom", 158, "Đồng phân: hạt nhân bị kẹt ở bậc trên vì bước xuống chênh quá nhiều spin.", function (g) {
    var K = g.K; return [g.pa("M14 34H84V120H150", 0, K.T, 3), g.ball(50, 22, 11, K.p), g.pa("M70 24Q96 30 96 96", 0, K.R, 2, 1), g.t(112, 62, "✘ kẹt", { b: 1, c: K.R, a: "s" }), g.t(48, 54, "bậc trên", { z: 11.5 }), g.t(116, 138, "bậc dưới", { z: 11.5 }), [["⁹⁹ᵐTc", "6 giờ", "chụp hình y khoa"], ["¹⁷⁸ᵐ²Hf", "31 năm", "tích 2,4 MeV"], ["¹⁸⁰ᵐTa", "chưa thấy rã", "có trong tự nhiên"], ["²²⁹ᵐTh", "≈ 10 phút", "laser kích được"]].map(function (a, i) { var y = 6 + i * 37; return [g.bx(176, y, 158, 32, "", { r: 8 }), g.t(186, y + 21, a[0], { a: "s", b: 1, z: 13 }), g.t(328, y + 14, a[1], { a: "e", b: 1, z: 11.5 }), g.t(328, y + 27, a[2], { a: "e", z: 11, c: K.M })]; })];
  });
  F("nmr", 150, "Trong từ trường, proton xếp hàng như kim la bàn. Sóng radio đúng nhịp làm chúng lật; khi quay về, chúng phát tín hiệu để dựng ảnh.", function (g) {
    var K = g.K; function mag(x) { return [g.bx(x, 6, 92, 16, "N", { f: K.R, s: "none", c: "#fff", b: 1, r: 3 }), g.bx(x, 92, 92, 16, "S", { f: K.e, s: "none", c: "#fff", b: 1, r: 3 })]; }
    function sp(x, up) { return [g.ball(x, 57, 9, K.p), up ? g.ar(x, 46, x, 28, K.T, 2.4) : g.ar(x, 68, x, 86, K.T, 2.4)]; }
    return [mag(8), sp(28, 1), sp(54, 1), sp(80, 1), g.t(54, 126, "1. xếp hàng", { b: 1, z: 11.5 }), g.ar(104, 57, 120, 57, K.M, 1.8), mag(124), sp(144, 1), sp(170, 0), sp(196, 0), g.wv(110, 74, 134, 66, K.Y, 3, 7), g.t(170, 126, "2. radio làm lật", { b: 1, z: 11.5 }), g.ar(220, 57, 236, 57, K.M, 1.8), mag(240), sp(260, 1), sp(286, 1), sp(312, 1), g.t(286, 126, "3. phát tín hiệu", { b: 1, z: 11.5 }), g.t(170, 146, "không dùng phóng xạ ✔", { b: 1, z: 11.5, c: K.G })];
  });
  F("moss", 140, "Bắn súng khi đứng trên ván trượt thì bị giật lùi. Đứng trên tảng đá thì không. Hạt nhân nằm trong tinh thể cũng vậy.", function (g) {
    var K = g.K; return [g.ball(70, 38, 13, K.p), g.ar(54, 38, 22, 38, K.R, 2.6), g.wv(86, 38, 156, 38, K.Y, 5, 13, { h: 1 }), g.t(90, 76, "hạt nhân tự do: giật lùi", { z: 11.5, b: 1 }), g.t(90, 93, "gamma mất chút năng lượng", { z: 11, c: K.M }), g.ln(170, 8, 170, 104, K.L, 1.4), [0, 1, 2].map(function (j) { return [0, 1, 2].map(function (i) { return [i < 2 ? g.ln(196 + i * 20, 16 + j * 20, 216 + i * 20, 16 + j * 20, K.M, 1.6) : "", j < 2 ? g.ln(196 + i * 20, 16 + j * 20, 196 + i * 20, 36 + j * 20, K.M, 1.6) : "", g.ball(196 + i * 20, 16 + j * 20, 6, K.p)]; }); }), g.wv(246, 36, 326, 36, K.Y, 5, 9, { h: 1 }), g.t(256, 76, "trong tinh thể: đứng yên", { z: 11.5, b: 1 }), g.t(256, 93, "gamma chính xác tuyệt vời", { z: 11, c: K.G }), g.t(170, 130, "đo được cả ánh sáng đổi năng lượng khi rơi 22,5 m", { z: 11.5, c: K.M })];
  });
  F("nclk", 128, "Đồng hồ hạt nhân: laser gõ đúng nhịp 8,4 eV vào hạt nhân thorium-229. Hạt nhân nằm sâu bên trong nên ít bị quấy rầy.", function (g) {
    var K = g.K; return [g.bx(8, 34, 62, 32, "laser", { b: 1, f: "#7048e8", c: "#fff", s: "none" }), g.wv(74, 50, 140, 50, "#7048e8", 6, 10, { h: 1 }), g.t(106, 34, "8,4 eV", { b: 1, z: 12 }), g.bx(146, 12, 78, 76, "", { f: "#a5d8ff", o: .35, s: "#339af0", r: 6 }), g.nuc(185, 42, 6, 8, 5.2), g.t(185, 82, "²²⁹Th", { b: 1, z: 11.5 }), g.ar(230, 50, 252, 50, K.M, 2), g.em(290, 64, "⏱️", 42), g.t(185, 106, "tinh thể CaF₂", { z: 11.5, c: K.M }), g.t(290, 106, "chạy từ 2026", { b: 1, z: 11.5 }), g.t(120, 124, "", {})];
  });

  /* ================= Bài 9 – hình dạng ================= */
  G("shap6", "Hạt nhân không phải lúc nào cũng tròn.", [
    ["Tròn: ¹³²Sn", function (x, y, g, K) { return g.ci(x, y, 22, "rgba(232,89,12,.25)", K.p, 2.2); }],
    ["Thuôn dài: ²³⁸U", function (x, y, g, K) { return g.el(x, y, 33, 19, "rgba(232,89,12,.25)", K.p, 2.2); }],
    ["Dẹt: vài Hg nhẹ", function (x, y, g, K) { return [g.el(x, y, 31, 13, "rgba(232,89,12,.25)", K.p, 2.2), g.pa("M" + (x - 30) + " " + (y - 2) + "Q" + x + " " + (y + 9) + " " + (x + 30) + " " + (y - 2), 0, K.p, 1.2, 1)]; }],
    ["Quả lê: ²²⁴Ra", function (x, y, g, K) { return g.pa("M" + (x - 34) + " " + y + "C" + (x - 34) + " " + (y - 14) + " " + (x - 12) + " " + (y - 12) + " " + (x + 2) + " " + (y - 20) + "C" + (x + 20) + " " + (y - 28) + " " + (x + 34) + " " + (y - 14) + " " + (x + 34) + " " + y + "C" + (x + 34) + " " + (y + 14) + " " + (x + 20) + " " + (y + 28) + " " + (x + 2) + " " + (y + 20) + "C" + (x - 12) + " " + (y + 12) + " " + (x - 34) + " " + (y + 14) + " " + (x - 34) + " " + y + "Z", "rgba(232,89,12,.25)", K.p, 2.2); }],
    ["Ba trục khác nhau", function (x, y, g, K) { return [g.el(x, y, 32, 20, "rgba(232,89,12,.25)", K.p, 2.2), g.ar(x, y, x + 30, y, K.R, 1.8), g.ar(x, y, x, y - 19, K.G, 1.8), g.ar(x, y, x - 13, y + 11, K.A, 1.8)]; }],
    ["Siêu biến dạng:\n¹⁵²Dy", function (x, y, g, K) { return [g.el(x, y, 40, 19, "rgba(232,89,12,.25)", K.p, 2.2), g.pa("M" + (x - 14) + " " + (y - 26) + "Q" + x + " " + (y - 32) + " " + (x + 14) + " " + (y - 26), 0, K.M, 1.8), g.head(x + 16, y - 25, .6, K.M, 8)]; }]
  ]);
  G("coll4", "Cả hạt nhân cùng chuyển động.", [
    ["Quay: bậc thang\nđều đặn", function (x, y, g, K) { return [g.el(x - 34, y, 22, 12, "rgba(232,89,12,.25)", K.p, 2), g.pa("M" + (x - 54) + " " + (y - 14) + "Q" + (x - 34) + " " + (y - 32) + " " + (x - 14) + " " + (y - 14), 0, K.M, 1.8), g.head(x - 12, y - 12, .9, K.M, 8), [[0, "0⁺"], [7, "2⁺"], [22, "4⁺"], [45, "6⁺"]].map(function (a) { return [g.ln(x + 10, y + 24 - a[0], x + 44, y + 24 - a[0], K.A, 2.4), a[0] === 7 ? "" : g.t(x + 56, y + 28 - a[0], a[1], { z: 11, b: 1 })]; })]; }],
    ["Dao động: rung\nnhư thạch", function (x, y, g, K) { return [g.el(x, y, 30, 17, "none", K.p, 2, 1), g.el(x, y, 19, 25, "none", K.p, 2, 1), g.ci(x, y, 21, "rgba(232,89,12,.25)", K.p, 2)]; }],
    ["Cộng hưởng khổng lồ:\np ngược với n", function (x, y, g, K) { return [g.ci(x - 9, y, 22, "rgba(232,89,12,.3)", K.p, 2), g.ci(x + 9, y, 22, "rgba(108,117,125,.3)", K.n, 2), g.ar(x - 34, y, x - 54, y, K.p, 2.4), g.ar(x + 34, y, x + 54, y, K.n, 2.4)]; }],
    ["Nhịp thở: phình ra,\nco lại", function (x, y, g, K) { return [g.ci(x, y, 13, "none", K.p, 1.8, 1), g.ci(x, y, 20, "rgba(232,89,12,.25)", K.p, 2), g.ci(x, y, 28, "none", K.p, 1.8, 1), g.ar(x + 30, y, x + 48, y, K.M, 2), g.ar(x - 30, y, x - 48, y, K.M, 2)]; }]
  ], { c: 2 });
  F("halo", 156, "¹¹Li chỉ có 11 nucleon mà to gần bằng ²⁰⁸Pb, vì hai neutron cuối bay rất xa lõi.", function (g) {
    var K = g.K; return [g.ci(88, 62, 52, "rgba(108,117,125,.16)", K.n, 1.6, 1), g.nuc(88, 62, 3, 6, 6.4), B.n(g, 54, 36, 7, ""), B.n(g, 122, 92, 7, ""), g.t(88, 134, "¹¹Li: lõi ⁹Li + 2 neutron", { b: 1, z: 11.5 }), g.t(88, 150, "11 nucleon", { z: 11, c: K.M }), g.ci(254, 62, 52, "rgba(232,89,12,.25)", K.p, 2), g.t(254, 67, "đặc kín", { z: 12, b: 1 }), g.t(254, 134, "²⁰⁸Pb", { b: 1, z: 11.5 }), g.t(254, 150, "208 nucleon", { z: 11, c: K.M })];
  });
  F("borro", 144, "Ba chiếc vòng Borromean: tháo một vòng thì hai vòng kia rời nhau. Lõi và hai neutron của ¹¹Li dính nhau kiểu này.", function (g) {
    var K = g.K, P = [[74, 40, K.R], [50, 80, K.G], [98, 80, K.A]], r = 30, w = 7;
    function arc(p, a0, a1) { return "M" + (p[0] + r * Math.cos(a0)).toFixed(1) + " " + (p[1] + r * Math.sin(a0)).toFixed(1) + "A" + r + " " + r + " 0 " + (Math.abs(a1 - a0) > PI ? 1 : 0) + " 1 " + (p[0] + r * Math.cos(a1)).toFixed(1) + " " + (p[1] + r * Math.sin(a1)).toFixed(1); }
    function cross(i, j, k) { var a = P[i], b = P[j], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), h = Math.sqrt(r * r - d * d / 4), s = k ? 1 : -1; return [a[0] + dx / 2 - s * dy / d * h, a[1] + dy / 2 + s * dx / d * h]; }
    var o = P.map(function (p) { return g.ci(p[0], p[1], r, "none", p[2], w); });
    [[0, 1], [1, 2], [2, 0]].forEach(function (e) { [0, 1].forEach(function (k) { var c = cross(e[0], e[1], k), p = P[e[0]], a = Math.atan2(c[1] - p[1], c[0] - p[0]); o.push(g.pa(arc(p, a - .3, a + .3), 0, K.C, w + 5), g.pa(arc(p, a - .36, a + .36), 0, p[2], w)); }); });
    return [o, g.t(74, 132, "ba vòng: chắc", { b: 1, z: 11.5 }), g.ar(142, 66, 170, 66, K.M, 2), g.t(156, 56, "bỏ 1", { z: 11, c: K.M }), g.ci(206, 72, 26, "none", K.G, 7), g.ci(290, 72, 26, "none", K.A, 7), g.t(248, 132, "hai vòng: rời nhau", { b: 1, z: 11.5 })];
  });
  F("nskin", 130, "Hạt nhân nặng có một lớp “da” neutron mỏng. Đo lớp da này giúp đoán được sao neutron to bao nhiêu.", function (g) {
    var K = g.K; return [g.ci(80, 56, 48, "rgba(108,117,125,.35)", K.n, 2), g.ci(80, 56, 41, "rgba(232,89,12,.35)", K.p, 1.6), g.t(80, 60, "p + n", { b: 1 }), g.ar(154, 26, 118, 34, K.M, 1.6), g.t(158, 22, "da neutron", { a: "s", b: 1, z: 11.5 }), g.t(158, 37, "0,1–0,3 fm", { a: "s", z: 11, c: K.M }), g.ar(150, 76, 218, 76, K.A, 2.4), g.t(184, 94, "to gấp 10¹⁸", { z: 11, c: K.A, b: 1 }), g.ball(272, 62, 40, "#5c7cfa"), g.t(272, 62, "sao\nneutron", { b: 1, c: "#fff" }), g.t(80, 124, "chì-208", { b: 1, z: 11.5 }), g.t(272, 124, "bán kính ≈ 12 km", { b: 1, z: 11.5 })];
  });
  F("hoyle", 138, "Hai hạt α dính hờ rồi tách ngay. Phải có hạt α thứ ba ập tới đúng lúc, và trạng thái Hoyle giúp chúng ở lại thành carbon.", function (g) {
    var K = g.K; return [B.al(g, 26, 46, 7), g.t(50, 52, "+", { b: 1, z: 16 }), B.al(g, 74, 46, 7), g.ar(94, 46, 114, 46, K.M, 2), B.al(g, 138, 46, 7), B.al(g, 164, 46, 7), g.t(151, 86, "⁸Be", { b: 1 }), g.t(151, 102, "8×10⁻¹⁷ giây", { z: 11, c: K.M }), B.al(g, 151, 12, 5), g.ar(186, 46, 208, 46, K.M, 2), g.t(197, 34, "+ α", { b: 1, z: 11.5 }), B.al(g, 246, 32, 7), B.al(g, 230, 58, 7), B.al(g, 262, 58, 7), g.t(246, 92, "Hoyle", { b: 1 }), g.t(246, 108, "7,65 MeV", { z: 11, c: K.M }), g.ar(284, 46, 300, 46, K.M, 2), g.t(320, 53, "¹²C", { b: 1, z: 16, c: K.G }), g.t(170, 132, "nhờ vậy vũ trụ có carbon, và có ta", { b: 1, z: 11.5 })];
  });

  /* ================= Bài 10 – các kiểu phân rã ================= */
  G("dec1", "Sáu kiểu phân rã thường gặp.", [
    ["Alpha: nhả ⁴He", function (x, y, g, K) { return [B.blob(g, x - 22, y, 19, "U"), g.ar(x, y, x + 20, y, K.M, 2), B.al(g, x + 35, y, 6)]; }],
    ["Beta trừ:\nn → p", function (x, y, g, K) { return [B.n(g, x - 34, y, 10), g.ar(x - 21, y, x - 8, y, K.M, 1.8), B.p(g, x + 5, y, 10), g.ar(x + 17, y - 5, x + 40, y - 20, K.e, 2), g.ar(x + 17, y + 5, x + 40, y + 20, K.nu, 1.6, 1), g.t(x + 38, y - 24, "e⁻", { z: 11, b: 1, a: "e" }), g.t(x + 46, y + 18, "ν̄", { z: 11, b: 1 })]; }],
    ["Beta cộng:\np → n", function (x, y, g, K) { return [B.p(g, x - 34, y, 10), g.ar(x - 21, y, x - 8, y, K.M, 1.8), B.n(g, x + 5, y, 10), g.ar(x + 17, y - 5, x + 40, y - 20, K.ep, 2), g.ar(x + 17, y + 5, x + 40, y + 20, K.nu, 1.6, 1), g.t(x + 38, y - 24, "e⁺", { z: 11, b: 1, a: "e" }), g.t(x + 46, y + 18, "ν", { z: 11, b: 1 })]; }],
    ["Bắt electron", function (x, y, g, K) { return [g.ci(x - 8, y, 28, "none", K.M, 1.3, 1), B.blob(g, x - 8, y, 13), g.ball(x + 20, y - 2, 6, K.e), g.ar(x + 13, y - 2, x + 6, y - 1, K.e, 2), g.ar(x + 6, y + 12, x + 40, y + 24, K.nu, 1.6, 1)]; }],
    ["Gamma", function (x, y, g, K) { return [B.blob(g, x - 24, y, 16), g.wv(x - 6, y, x + 46, y, K.Y, 6, 11, { h: 1 })]; }],
    ["Tự phân hạch", function (x, y, g, K) { return [B.blob(g, x - 24, y, 15), B.blob(g, x + 22, y, 18), g.ar(x - 40, y, x - 49, y, K.M, 1.8), g.ar(x + 41, y, x + 50, y, K.M, 1.8), [-14, 0, 14].map(function (d) { return g.ball(x - 4, y + d, 3.6, K.n); })]; }]
  ]);
  G("dec2", "Chín kiểu hiếm, tất cả đều đã thấy trong phòng thí nghiệm hoặc trong mẫu vật.", [
    ["Hai beta", function (x, y, g, K) { return [B.blob(g, x - 28, y, 14), g.ar(x - 12, y - 6, x + 26, y - 23, K.e, 2), g.ar(x - 12, y - 2, x + 34, y - 9, K.e, 2), g.ar(x - 12, y + 2, x + 34, y + 9, K.nu, 1.6, 1), g.ar(x - 12, y + 6, x + 26, y + 23, K.nu, 1.6, 1)]; }],
    ["Bắt hai electron:\n¹²⁴Xe", function (x, y, g, K) { return [g.ci(x, y, 28, "none", K.M, 1.3, 1), B.blob(g, x, y, 12), g.ball(x - 28, y, 6, K.e), g.ball(x + 28, y, 6, K.e), g.ar(x - 21, y, x - 14, y, K.e, 2), g.ar(x + 21, y, x + 14, y, K.e, 2)]; }],
    ["Beta vào thẳng\nlớp vỏ", function (x, y, g, K) { return [g.ci(x, y, 27, "none", K.M, 1.3, 1), B.blob(g, x, y, 12), g.pa("M" + (x + 11) + " " + (y - 5) + "Q" + (x + 20) + " " + (y - 18) + " " + (x + 18) + " " + (y - 19), 0, K.e, 1.8), g.ball(x + 19, y - 19, 6, K.e)]; }],
    ["Phóng xạ cụm:\nnhả cả ¹⁴C", function (x, y, g, K) { return [B.blob(g, x - 24, y, 19, "Ra"), g.ar(x - 2, y, x + 14, y, K.M, 1.8), g.nuc(x + 32, y, 6, 8, 4.2)]; }],
    ["Phát proton", function (x, y, g, K) { return [B.blob(g, x - 22, y, 18, "Lu"), g.ar(x - 1, y, x + 18, y, K.M, 1.8), B.p(g, x + 32, y, 9)]; }],
    ["Phát 2 tới 5\nproton", function (x, y, g, K) { return [B.blob(g, x - 24, y, 16, "Al"), [-18, 0, 18].map(function (d) { return [g.ar(x - 5, y + d * .3, x + 18, y + d, K.M, 1.6), B.p(g, x + 28, y + d, 7)]; })]; }],
    ["Phát 1, 2, 4\nneutron", function (x, y, g, K) { return [B.blob(g, x - 24, y, 16, "O"), [[24, -22], [36, -8], [36, 9], [24, 22]].map(function (p) { return B.n(g, x + p[0], y + p[1], 6.5, ""); })]; }],
    ["Beta rồi nhả\nthêm hạt", function (x, y, g, K) { return [B.blob(g, x - 32, y, 13), g.ar(x - 18, y - 6, x - 2, y - 22, K.e, 1.8), g.ar(x - 17, y, x - 2, y, K.M, 1.6), B.blob(g, x + 12, y, 12), g.ar(x + 25, y, x + 34, y, K.M, 1.6), B.n(g, x + 43, y, 6.5, "")]; }],
    ["Beta rồi phân\nhạch", function (x, y, g, K) { return [B.blob(g, x - 32, y, 14), g.ar(x - 17, y, x - 4, y, K.M, 1.6), g.pa("M" + (x - 1) + " " + y + "C" + x + " " + (y - 20) + " " + (x + 18) + " " + (y - 14) + " " + (x + 21) + " " + (y - 5) + "C" + (x + 26) + " " + (y - 16) + " " + (x + 46) + " " + (y - 20) + " " + (x + 46) + " " + y + "C" + (x + 46) + " " + (y + 20) + " " + (x + 26) + " " + (y + 16) + " " + (x + 21) + " " + (y + 5) + "C" + (x + 18) + " " + (y + 14) + " " + x + " " + (y + 20) + " " + (x - 1) + " " + y + "Z", "rgba(232,89,12,.2)", K.p, 1.8)]; }]
  ]);
  F("whichd", 172, "Vị trí trên bản đồ cho biết hạt nhân sẽ rã kiểu gì: nó luôn đi về phía thung lũng bền.", function (g) {
    var K = g.K; return [g.ar(34, 146, 334, 146, K.M, 1.5), g.ar(34, 146, 34, 8, K.M, 1.5), g.t(334, 162, "số neutron →", { a: "e", z: 11, c: K.M }), g.t(40, 14, "số proton", { a: "s", z: 11, c: K.M }), g.pa("M40 140Q150 86 262 34", 0, K.T, 7), g.t(142, 104, "bền", { b: 1, a: "s" }), g.pa("M40 134Q140 74 236 24L262 34Q150 86 40 140Z", "rgba(224,49,49,.22)"), g.t(94, 40, "thừa proton:\nβ⁺, bắt electron", { b: 1, z: 11.5, c: K.R }), g.pa("M44 143Q170 104 296 48L262 34Q150 86 40 140Z", "rgba(28,126,214,.25)"), g.t(256, 112, "thừa neutron:\nβ⁻", { b: 1, z: 11.5, c: K.A }), g.ci(270, 26, 22, "rgba(232,165,0,.3)", K.Y, 1.8), g.t(250, 12, "quá nặng: α, phân hạch", { b: 1, z: 11.5, a: "e", c: K.Y }).replace('x="250"', 'x="240"'), g.ar(150, 78, 160, 86, K.R, 2), g.ar(226, 80, 216, 68, K.A, 2)];
  });
  F("cons", 116, "Phương trình phân rã luôn cân: tổng các số trên bằng nhau, tổng các số dưới bằng nhau.", function (g) {
    var K = g.K; function n(x, a, z, s, c) { return [g.t(x + 2, 40, a, { a: "e", b: 1, z: 15, c: K.A }), g.t(x + 2, 62, z, { a: "e", b: 1, z: 15, c: K.p }), g.t(x + 5, 56, s, { a: "s", b: 1, z: 27 })]; }
    return [n(56, "238", "92", "U"), g.ar(92, 46, 122, 46, K.M, 2.4), n(164, "234", "90", "Th"), g.t(218, 54, "+", { b: 1, z: 22 }), n(248, "4", "2", "He"), g.t(170, 86, "238 = 234 + 4", { b: 1, c: K.A, z: 13 }), g.t(170, 106, "92 = 90 + 2", { b: 1, c: K.p, z: 13 })];
  });

  /* ================= Bài 11 – chu kì bán rã ================= */
  F("tscale", 218, "Chu kì bán rã trải từ phần nghìn tỉ tỉ của giây tới nghìn tỉ tuổi vũ trụ. Mỗi vạch nhỏ gấp 10 tỉ lần vạch trước.", function (g) {
    var K = g.K, Y = function (e) { return 200 - (e + 22) * 3.4; }, L = [[-22, "⁷H: 10⁻²² giây", 0], [-16.1, "⁸Be: 8×10⁻¹⁷ giây", 1], [-3.8, "²¹⁴Po: 0,16 mili giây", 0], [5.84, "¹³¹I: 8 ngày", 1], [11.26, "¹⁴C: 5 700 năm", 0], [17.15, "²³⁸U: 4,46 tỉ năm", 1], [26.8, "²⁰⁹Bi: 2×10¹⁹ năm", 0], [31.8, "¹²⁸Te: 2×10²⁴ năm", 1]], i, o = [];
    for (i = -20; i <= 30; i += 10) o.push(g.ln(164, Y(i), 176, Y(i), K.M, 1.6));
    return [g.ln(170, 204, 170, 10, K.M, 3), o, L.map(function (a) { return [g.ball(170, Y(a[0]), 5.5, K.A), a[2] ? g.t(184, Y(a[0]) + 4, a[1], { a: "s", b: 1, z: 12 }) : g.t(156, Y(a[0]) + 4, a[1], { a: "e", b: 1, z: 12 })]; }), g.ln(150, Y(17.64), 162, Y(17.64), K.R, 2), g.t(146, Y(17.64) + 4, "tuổi vũ trụ", { a: "e", z: 11.5, c: K.R, b: 1 }), g.ln(150, Y(0), 162, Y(0), K.G, 2), g.t(146, Y(0) + 4, "1 giây", { a: "e", z: 11.5, c: K.G, b: 1 })];
  });
  F("bqb", 118, "Becquerel là số lần phân rã mỗi giây. Cơ thể người cũng phóng xạ nhẹ, và điều đó bình thường.", function (g) {
    var K = g.K; return [["🍌", "15 Bq", "1 quả chuối", 24], ["🧍", "8 000 Bq", "1 người lớn", 0], ["🔔", "37 tỉ Bq", "1 gam radium = 1 Ci", 0]].map(function (a, i) { var x = 57 + i * 113; return [g.bx(x - 53, 4, 106, 104, ""), i < 2 ? g.em(x, 48, a[0], 32) : [g.ci(x, 36, 13, "rgba(47,158,68,.4)", K.G, 2), [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { var t = k * PI / 4; return g.ar(x + 16 * Math.cos(t), 36 + 16 * Math.sin(t), x + 27 * Math.cos(t), 36 + 27 * Math.sin(t), K.Y, 1.6); })], g.t(x, 80, a[1], { b: 1, z: 14 }), g.t(x, 98, a[2], { z: i === 2 ? 11 : 11.5, c: K.M })]; });
  });
  F("fam4", 158, "Mỗi bước α lùi 4 bậc, bước β không đổi A. Vì thế có đúng bốn “làn”, và không chuỗi nào nhảy sang làn khác.", function (g) {
    var K = g.K, L = [["4n", "²³²Th", "²⁰⁸Pb", K.G], ["4n + 1", "²³⁷Np", "²⁰⁵Tl", K.M], ["4n + 2", "²³⁸U", "²⁰⁶Pb", K.R], ["4n + 3", "²³⁵U", "²⁰⁷Pb", K.A]];
    return L.map(function (a, i) { var y = 20 + i * 33, k, o = []; for (k = 0; k < 6; k++) o.push(g.pa("M" + (112 + k * 27) + " " + y + "q13 -16 25 -1", 0, a[3], 2), g.ci(112 + k * 27, y, 3.4, a[3])); return [g.t(6, y + 5, a[0], { a: "s", b: 1, z: 12 }), g.t(104, y + 5, a[1], { a: "e", b: 1, z: 13 }), o, g.head(276, y, .5, a[3], 9), g.t(284, y + 5, a[2], { a: "s", b: 1, z: 13 })]; }).concat([g.t(170, 150, "làn 4n + 1 đã tắt trong tự nhiên vì ²³⁷Np sống quá ngắn", { z: 11, c: K.M })]);
  });
  F("secul", 146, "Cân bằng thế kỉ giống chuỗi thùng nước: thùng to rỉ rất chậm, các thùng nhỏ phía dưới chảy ra đúng bằng lượng chảy vào.", function (g) {
    var K = g.K; function b(x, y, w, h, f, l) { return [g.pa("M" + x + " " + y + "V" + (y + h) + "H" + (x + w) + "V" + y, 0, K.M, 2.2), g.pa("M" + (x + 1) + " " + (y + h - f) + "V" + (y + h - 1) + "H" + (x + w - 1) + "V" + (y + h - f) + "Z", "rgba(28,126,214,.4)"), g.t(x + w / 2, y + h - f / 2 + 5, l, { b: 1, z: 12 })]; }
    return [b(8, 6, 104, 68, 58, "²³⁸U"), g.ar(114, 66, 128, 82, K.A, 2.4), b(124, 84, 44, 34, 20, "²³⁴Th"), g.ar(170, 110, 182, 118, K.A, 2.4), g.t(196, 130, "…", { b: 1, z: 18 }), g.ar(206, 118, 216, 104, K.A, 2.4).replace(/.*/, ""), b(214, 84, 44, 34, 14, "²²²Rn"), g.ar(260, 110, 276, 122, K.A, 2.4), b(278, 84, 54, 34, 26, "²⁰⁶Pb"), g.t(230, 30, "chảy vào = chảy ra", { b: 1, c: K.G, z: 13 }), g.t(230, 48, "mọi mắt xích đang rã: cùng số Bq", { z: 11.5 }), g.t(170, 142, "", {})];
  });
  F("chgT", 124, "Đun nóng hay nén đều vô ích. Chỉ khi đụng tới các electron cạnh hạt nhân, chu kì mới đổi, và chỉ ở vài chất.", function (g) {
    var K = g.K; return [["🔥", "đun nóng", "không đổi", K.M], ["🧪", "phản ứng hoá học", "⁷Be đổi ≈ 1 %", K.Y], ["⚡", "lột sạch electron", "¹⁸⁷Re: 42 tỉ → 33 năm", K.R]].map(function (a, i) { var y = 4 + i * 39; return [g.bx(4, y, 332, 34, "", { r: 9 }), g.em(24, y + 24, a[0], 18), g.t(46, y + 22, a[1], { a: "s", b: 1, z: 12.5 }), g.t(328, y + 22, a[2], { a: "e", b: 1, z: 12.5, c: a[3] })]; });
  });
})();
