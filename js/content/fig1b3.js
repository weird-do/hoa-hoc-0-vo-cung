/* HÌNH MINH HOẠ LỚP 1B – các hạt giả định khác, diễn giải lượng tử, luật đang thử, dị thường, tổng kết (mã bài hatcobangt-9, -10, -11, -4) */
(function () {
  var Chem = window.Chem, F = Chem.fig, G = Chem.figGrid, B = Chem.figBits, D = "#7048e8", PI = Math.PI;

  /* ================= Các hạt & trạng thái giả định khác ================= */
  G("grav1", "Họ hàng của graviton. Chưa hạt nào được thấy.", [
    ["Graviton\ncó khối lượng", function (x, y, g, K) { return [g.ball(x - 24, y, 14, K.R, "G", { d: 1, z: 14 }), g.em(x + 22, y + 10, "⚖️", 26)]; }],
    ["Graviton\nKaluza – Klein", function (x, y, g, K) { return [0, 1, 2, 3].map(function (i) { return [g.ln(x - 32, y + 22 - i * 14, x + 14, y + 22 - i * 14, K.R, 2.8), g.t(x + 22, y + 26 - i * 14, ["G", "G₁", "G₂", "G₃"][i], { a: "s", z: 11, b: 1 })]; }); }],
    ["Dilaton, radion", function (x, y, g, K) { return [g.ln(x - 30, y - 22, x - 30, y + 22, K.R, 3), g.ln(x + 30, y - 22, x + 30, y + 22, K.A, 3), g.ar(x - 4, y, x - 26, y, K.M, 2), g.ar(x + 4, y, x + 26, y, K.M, 2), g.t(x, y - 10, "độ rộng", { z: 11, c: K.M })]; }]
  ]);
  F("inflat", 138, "Trường “inflaton” lăn chậm trên một sườn thoải: vũ trụ phình ra chớp nhoáng. Rơi xuống đáy: năng lượng biến thành hạt.", function (g) {
    var K = g.K, f = function (x) { return x < 210 ? 34 + (x - 24) * .07 : 34 + 13 + 80 * (1 - Math.pow((x - 262) / 52, 2)); };
    return [g.cv(f, 24, 314, K.A, 3), g.ball(74, f(74) - 11, 9, K.R), g.ar(90, f(90) - 11, 168, f(168) - 10, K.R, 2, 1), g.ball(262, f(262) - 11, 8, K.R), g.t(116, 66, "lăn chậm: phình ra cực nhanh", { b: 1, z: 11.5 }), g.t(116, 82, "(lạm phát)", { z: 11, c: K.M }), [[236, 72], [290, 74], [250, 60], [278, 56]].map(function (p) { return g.em(p[0], p[1], "✨", 12); }), g.t(176, 128, "rơi xuống: sinh ra hạt →", { b: 1, z: 11.5, a: "m" })];
  });
  G("scal1", "Các trường vô hướng được đề xuất cho năng lượng tối.", [
    ["Tinh chất\nthứ năm", function (x, y, g, K) { return [g.ln(x - 44, y + 26, x + 44, y + 26, K.M, 1.4), g.ln(x - 44, y + 26, x - 44, y - 26, K.M, 1.4), g.cv(function (u) { return y - 14 + 18 / (1 + Math.exp(-(u - x) / 14)); }, x - 42, x + 44, D, 2.6), g.t(x + 6, y - 16, "đổi dần", { z: 11, c: K.M })]; }],
    ["Năng lượng ma:\nxé rách vũ trụ", function (x, y, g, K) { return [B.gal(g, x - 22, y, .6), B.gal(g, x + 24, y, .6), g.pa("M" + (x - 2) + " " + (y - 28) + "l5 11l-7 9l7 10l-6 10l5 14", 0, K.R, 2.4)]; }],
    ["Tắc kè hoa", function (x, y, g, K) { return [g.em(x - 26, y + 9, "🦎", 24), g.bx(x + 2, y - 25, 44, 50, "", { f: K.M, o: .35, r: 5 }), g.ball(x + 24, y, 15, K.G, "", { d: 1 }), g.t(x + 24, y + 4, "nặng", { z: 11, b: 1 })]; }],
    ["Symmetron", function (x, y, g, K) { return [g.bx(x - 46, y - 22, 42, 44, "đặc:\ntắt", { z: 11, f: K.M, o: .35 }), g.bx(x + 4, y - 22, 42, 44, "loãng:\nbật", { z: 11, b: 1, f: K.G, o: .2, s: K.G })]; }],
    ["Curvaton", function (x, y, g, K) { return [g.cv(function (u) { return y + 10 + 5 * Math.sin(u / 3.4) * Math.cos(u / 7); }, x - 46, x + 46, K.A, 2), B.gal(g, x - 24, y - 12, .5), B.gal(g, x + 22, y - 14, .6)]; }],
    ["Acceleron", function (x, y, g, K) { return [g.ball(x - 26, y, 10, K.nu, "ν"), g.ln(x - 14, y, x + 8, y, K.M, 2, 1), g.ball(x + 24, y, 15, D, "", { d: 1 }), g.t(x + 24, y + 4, "tối", { z: 11, b: 1 })]; }]
  ]);
  F("monop", 154, "Cắt đôi nam châm không bao giờ được một cực lẻ: mỗi nửa lại có đủ N và S. Đơn cực từ, nếu có, là một hạt chỉ có một cực.", function (g) {
    var K = g.K; function m(x, y, w) { return [g.pa("M" + x + " " + y + "h" + w / 2 + "v26h-" + w / 2 + "Z", K.R), g.pa("M" + (x + w / 2) + " " + y + "h" + w / 2 + "v26h-" + w / 2 + "Z", K.e), g.t(x + w / 4, y + 18, "N", { b: 1, c: "#fff" }), g.t(x + w * .75, y + 18, "S", { b: 1, c: "#fff" })]; }
    return [m(34, 12, 110), g.t(89, 58, "✂️ cắt", { z: 12 }), g.ar(89, 64, 89, 78, K.M, 2), m(16, 86, 64), m(98, 86, 64), g.t(89, 134, "vẫn đủ hai cực ✔", { b: 1, c: K.G }), g.ln(188, 10, 188, 140, K.L, 1.4), [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * PI / 4; return g.ar(266 + 20 * Math.cos(a), 66 + 20 * Math.sin(a), 266 + 46 * Math.cos(a), 66 + 46 * Math.sin(a), K.R, 2); }), g.ball(266, 66, 17, K.R, "N", { d: 1, z: 16 }), g.t(266, 134, "đơn cực từ ?", { b: 1, c: K.Y })];
  });
  G("mono1", "Các biến thể của đơn cực từ và photon.", [
    ["Dyon", function (x, y, g, K) { return [g.ball(x, y, 20, K.R, "", { d: 1 }), g.t(x - 7, y + 6, "N", { b: 1, z: 15, c: K.R }), g.t(x + 8, y + 6, "+", { b: 1, z: 17, c: K.p })]; }],
    ["Đơn cực\n’t Hooft – Polyakov", function (x, y, g, K) { return [[0, 1, 2, 3, 4, 5].map(function (i) { var a = i * PI / 3 + .5; return g.ar(x + 12 * Math.cos(a), y + 12 * Math.sin(a), x + 28 * Math.cos(a), y + 28 * Math.sin(a), K.h, 2); }), g.ci(x, y, 10, "rgba(232,165,0,.4)", K.h, 2)]; }],
    ["Photon có\nkhối lượng ?", function (x, y, g, K) { return [g.wv(x - 44, y - 10, x + 40, y - 10, K.Y, 5, 11, { h: 1 }), g.t(x, y + 18, "< 10⁻¹⁸ eV", { b: 1, z: 12 })]; }]
  ]);
  G("comp1", "Bên trong quark và lepton có gì không? Các ý tưởng, chưa có dấu hiệu nào.", [
    ["Rishon: T và V", function (x, y, g, K) { function b(cx, a, l) { return [g.ci(cx, y - 4, 20, "none", K.M, 1.5, 1), a.map(function (s, i) { var t = -PI / 2 + i * 2 * PI / 3; return g.ball(cx + 10 * Math.cos(t), y - 4 + 10 * Math.sin(t), 7, s === "T" ? K.R : K.G, s, { z: 11 }); }), g.t(cx, y + 28, l, { z: 11, b: 1 })]; } return [b(x - 26, ["T", "T", "T"], "e⁺"), b(x + 26, ["T", "T", "V"], "u")]; }],
    ["Preon bện", function (x, y, g, K) { return [0, 1, 2].map(function (i) { return g.cv(function (u) { return y + 13 * Math.sin((u - x) / 9 + i * 2.094); }, x - 42, x + 42, [K.R, K.G, K.A][i], 3); }); }],
    ["Quark kích thích", function (x, y, g, K) { return [g.ln(x - 34, y + 18, x + 10, y + 18, D, 3), g.ln(x - 34, y - 12, x + 10, y - 12, D, 3, 1), g.q(x - 12, y + 7, "u", 8), g.ar(x + 4, y + 13, x + 4, y - 8, K.R, 2), g.t(x + 26, y - 7, "u* ?", { b: 1, z: 13 })]; }],
    ["Geon", function (x, y, g, K) { return [B.ring(g, x, y, 21, 4, 11, K.Y, 2.2), g.t(x, y + 4, "tự giữ", { z: 11, c: K.M })]; }],
    ["Hạt Planck", function (x, y, g, K) { return [g.ci(x - 18, y, 8, "#111", "#f59f00", 2), g.t(x + 20, y - 3, "hạt =", { z: 11.5, b: 1 }), g.t(x + 20, y + 13, "lỗ đen", { z: 11.5, b: 1 })]; }],
    ["Khối lượng âm", function (x, y, g, K) { return [g.ball(x - 6, y, 15, K.M, "−m", { d: 1, z: 13 }), g.ar(x - 44, y, x - 25, y, K.A, 2.4), g.ar(x + 6, y - 22, x - 22, y - 22, K.R, 2.4), g.t(x + 32, y + 4, "ngược", { z: 11, c: K.M })]; }, "n"]
  ]);
  G("defe1", "Nếp gấp của trường, giống những vết nứt khi nước đông thành băng.", [
    ["Dây vũ trụ", function (x, y, g, K) { return [B.gal(g, x - 28, y + 14, .5), B.gal(g, x + 28, y - 14, .5), g.pa("M" + (x - 40) + " " + (y - 26) + "Q" + (x - 4) + " " + (y - 14) + " " + (x - 2) + " " + y + "T" + (x + 40) + " " + (y + 26), 0, K.R, 3)]; }],
    ["Tường miền", function (x, y, g, K) { return [g.bx(x - 44, y - 25, 42, 50, "", { f: K.A, o: .25, r: 3 }), g.bx(x + 2, y - 25, 42, 50, "", { f: K.R, o: .25, r: 3 }), g.ar(x - 23, y + 14, x - 23, y - 14, K.A, 2.4), g.ar(x + 23, y - 14, x + 23, y + 14, K.R, 2.4), g.ln(x, y - 27, x, y + 27, K.T, 3)]; }, "n"],
    ["Skyrmion", function (x, y, g, K) { return [[10, 24].map(function (r, k) { var o = [], i, n = k ? 10 : 5; for (i = 0; i < n; i++) { var a = i * 2 * PI / n; o.push(g.ar(x + (r - 6) * Math.cos(a), y + (r - 6) * Math.sin(a), x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), k ? K.A : K.R, 1.8)); } return o; })]; }],
    ["Instanton", function (x, y, g, K) { return [g.cv(function (u) { return y + 6 - 15 * Math.cos((u - x) / 7.3) * -1; }, x - 46, x + 46, K.A, 2.4), g.ball(x - 23, y - 15, 5, K.R), g.ar(x - 16, y - 13, x + 14, y - 13, K.R, 1.8, 1), g.t(x, y - 20, "chui", { z: 11, c: K.M })]; }],
    ["Kết cấu vũ trụ", function (x, y, g, K) { return [0, 1, 2, 3].map(function (i) { return g.cv(function (u) { return y - 20 + i * 13 + 10 * Math.exp(-Math.pow((u - x) / 10, 2)) * (i < 2 ? 1 : -1) * (i % 3 ? .9 : .5); }, x - 44, x + 44, K.A, 1.8); }); }],
    ["Bong bóng\nchân không", function (x, y, g, K) { return [g.bx(x - 46, y - 28, 92, 56, "", { f: K.Y, o: .16, r: 4 }), g.ci(x, y, 16, K.C, K.R, 2.6), [0, 1, 2, 3].map(function (i) { var a = i * PI / 2; return g.ar(x + 18 * Math.cos(a), y + 18 * Math.sin(a), x + 28 * Math.cos(a), y + 28 * Math.sin(a), K.R, 1.8); }), g.t(x, y + 4, "bền", { z: 11, b: 1 })]; }]
  ]);
  F("qcdph", 178, "Bản đồ trạng thái của lực mạnh. Các vùng chắc chắn ở bên trái; điểm tới hạn và siêu dẫn màu còn đang tìm (sơ lược).", function (g) {
    var K = g.K; return [g.ar(36, 146, 334, 146, K.M, 1.7), g.ar(36, 146, 36, 10, K.M, 1.7), g.t(42, 16, "nóng hơn", { a: "s", z: 11, c: K.M }), g.t(334, 162, "đặc hơn →", { a: "e", z: 11, c: K.M }), g.pa("M38 62Q90 62 138 74", 0, K.Y, 2.6, "4 4"), g.pa("M138 74Q200 92 226 144", 0, K.Y, 3), g.ball(138, 74, 6, K.R), g.t(150, 66, "điểm tới hạn ?", { a: "s", b: 1, z: 11.5, c: K.R }), g.t(196, 36, "plasma quark – gluon ✔", { b: 1, z: 11.5 }), g.t(96, 104, "proton, neutron,\nmeson ✔", { b: 1, z: 11.5 }), g.pa("M238 144Q246 112 330 106V144Z", "rgba(112,72,232,.16)", D, 1.6, 1), g.t(288, 130, "siêu dẫn màu ?", { b: 1, z: 11 }), g.ball(108, 146, 4, K.p), g.t(108, 162, "hạt nhân", { z: 11 }), g.ball(206, 146, 4, "#495057"), g.t(206, 162, "sao neutron", { z: 11 }), g.ar(48, 142, 48, 34, K.A, 1.8, 1), g.t(54, 52, "Vụ Nổ Lớn", { a: "s", z: 11, c: K.A, b: 1 })];
  });
  G("hadr1", "Hadron lạ. Nhiều ô đã có ứng viên thật trong dữ liệu.", [
    ["Glueball", function (x, y, g, K) { return [B.ring(g, x, y, 17, 5, 9, K.Y, 3), g.ci(x, y, 27, "none", K.M, 1.2, 1)]; }],
    ["Meson lai", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(112,72,232,.1)", D, 1.4), g.q(x - 14, y + 6, "u", 8), g.q(x + 14, y + 6, "~d", 8), g.co(x - 10, y - 12, x + 10, y - 12, K.Y, 5)]; }],
    ["Toponium", function (x, y, g, K) { return [g.el(x, y, 32, 17, "none", K.M, 1.4, 1), g.q(x - 26, y, "t", 12), g.q(x + 26, y, "~t", 12)]; }],
    ["Hexaquark", function (x, y, g, K) { var s = "uuuddd"; return [g.ci(x, y, 26, "rgba(112,72,232,.1)", D, 1.4), [0, 1, 2, 3, 4, 5].map(function (i) { return g.q(x + 15 * Math.cos(i * PI / 3), y + 15 * Math.sin(i * PI / 3), s[i], 7.5); })]; }],
    ["Pomeron,\nodderon", function (x, y, g, K) { return [g.ar(x - 44, y - 20, x + 44, y - 20, K.p, 2.2), g.ar(x - 44, y + 20, x + 44, y + 20, K.p, 2.2), g.co(x, y - 18, x, y + 18, K.Y, 4), g.co(x + 11, y - 18, x + 11, y + 18, K.Y, 4)]; }],
    ["Quark charm\ntrong proton", function (x, y, g, K) { return [g.ci(x, y, 27, "rgba(112,72,232,.12)", D, 1.6), g.q(x - 13, y - 8, "u", 7.5), g.q(x + 11, y - 13, "u", 7.5), g.q(x - 8, y + 13, "d", 7.5), g.ball(x + 14, y + 8, 8, "#c2255c", "c", { d: 1, z: 11 })]; }]
  ]);
  G("pred1", "Vật lí đã biết nói chín thứ này có thật. Chỉ là chưa ai tận mắt thấy.", [
    ["Muonium thật", function (x, y, g, K) { return [g.el(x, y, 32, 15, "none", K.M, 1.4, 1), g.ball(x - 28, y, 9, K.e, "μ⁻", { z: 11 }), g.ball(x + 28, y, 9, K.ep, "μ⁺", { z: 11 })]; }],
    ["Tauonium thật", function (x, y, g, K) { return [g.el(x, y, 28, 13, "none", K.M, 1.4, 1), g.ball(x - 23, y, 13, K.e, "τ⁻", { z: 12 }), g.ball(x + 23, y, 13, K.ep, "τ⁺", { z: 12 })]; }],
    ["Ba quark charm", function (x, y, g, K) { return g.had(x, y, 26, ["c", "c", "c"]); }],
    ["Sphaleron", function (x, y, g, K) { return [g.cv(function (u) { return y - 16 * Math.cos((u - x) / 9) + 6; }, x - 46, x + 46, K.A, 2.4), g.ball(x, y - 17, 6, K.R), g.t(x + 28, y - 14, "nóng", { z: 11, c: K.M })]; }],
    ["Ba Higgs gặp nhau", function (x, y, g, K) { return [[-PI / 2, PI / 6, 5 * PI / 6].map(function (a) { return [g.ln(x, y + 2, x + 20 * Math.cos(a), y + 2 + 20 * Math.sin(a), K.h, 2.4, 1), g.ball(x + (a < 0 ? 22 : 28) * Math.cos(a), y + 2 + 22 * Math.sin(a), 8, K.h, "H", { z: 11 })]; }), g.ci(x, y + 2, 4, K.T)]; }],
    ["Nền neutrino\nvũ trụ", function (x, y, g, K) { var r = B.rnd(21), o = [], i; for (i = 0; i < 17; i++) o.push(g.ci(x - 42 + 84 * r(), y - 25 + 38 * r(), 2.6, K.nu)); return [o, g.t(x, y + 28, "336 hạt mỗi cm³", { z: 11, b: 1 })]; }],
    ["Hiệu ứng\nSchwinger", function (x, y, g, K) { return [g.ln(x - 38, y - 24, x - 38, y + 24, K.p, 4), g.ln(x + 38, y - 24, x + 38, y + 24, K.e, 4), g.ar(x - 4, y, x - 26, y, K.e, 2), g.ar(x + 4, y, x + 26, y, K.ep, 2), g.t(x - 15, y - 9, "e⁻", { z: 12, b: 1 }), g.t(x + 15, y - 9, "e⁺", { z: 12, b: 1 }), g.ci(x, y, 2.6, K.Y)]; }],
    ["Bức xạ Hawking", function (x, y, g, K) { return [g.ci(x, y, 13, "#111", "#f59f00", 1.6), [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * PI / 3; return g.wv(x + 15 * Math.cos(a), y + 15 * Math.sin(a), x + 29 * Math.cos(a), y + 29 * Math.sin(a), K.Y, 2.6, 7); })]; }],
    ["Hiệu ứng Unruh", function (x, y, g, K) { return [g.em(x - 18, y + 9, "🚀", 25), g.em(x + 26, y + 9, "🌡️", 24)]; }]
  ]);

  /* ================= Diễn giải lượng tử & luật đang thử ================= */
  G("inte1", "Chín cách hiểu khác về cùng một bộ công thức.", [
    ["Nhiều tâm trí", function (x, y, g, K) { return [g.em(x - 26, y + 8, "🧑", 22), g.em(x + 22, y - 6, "💭", 18), g.em(x + 22, y + 22, "💭", 18), g.ar(x - 12, y - 3, x + 9, y - 11, K.M, 1.5), g.ar(x - 12, y + 3, x + 9, y + 11, K.M, 1.5)]; }],
    ["Thế giới đẩy nhau", function (x, y, g, K) { return [g.em(x - 30, y + 8, "🌍", 22), g.em(x + 30, y + 8, "🌍", 22), g.ar(x - 3, y, x - 15, y, K.R, 1.8), g.ar(x + 3, y, x + 15, y, K.R, 1.8)]; }],
    ["Quan hệ", function (x, y, g, K) { return [g.ball(x, y - 12, 8, K.A), g.em(x - 34, y + 18, "🧑", 18), g.em(x + 34, y + 18, "👩", 18), g.t(x - 30, y - 6, "“lên”", { z: 11, b: 1 }), g.t(x + 32, y - 6, "“?”", { z: 11, b: 1 })]; }],
    ["Lịch sử nhất quán", function (x, y, g, K) { return [[-14, 0, 14].map(function (d, i) { return g.pa("M" + (x - 44) + " " + y + "Q" + (x - 20) + " " + (y + d * 1.8) + " " + x + " " + (y + d) + "T" + (x + 44) + " " + (y + d * .6), 0, [K.R, K.A, K.G][i], 2); }), g.t(x, y + 29, "cả chuỗi sự kiện", { z: 11, c: K.M })]; }],
    ["Giao dịch", function (x, y, g, K) { return [g.ball(x - 40, y, 5, K.A), g.ball(x + 40, y, 5, K.A), g.wv(x - 33, y - 10, x + 33, y - 10, K.Y, 4, 11, { h: 1 }), g.wv(x + 33, y + 10, x - 33, y + 10, D, 4, 11, { h: 1 })]; }],
    ["Cơ học ngẫu nhiên", function (x, y, g, K) { var r = B.rnd(17), s = "M" + (x - 40) + " " + y, a = x - 40, b = y, i; for (i = 0; i < 26; i++) { a += 3.1 + (r() - .5) * 8; b = Math.max(y - 25, Math.min(y + 25, b + (r() - .5) * 20)); s += "L" + a.toFixed(1) + " " + b.toFixed(1); } return [g.pa(s, 0, K.A, 1.6), g.ball(a, b, 5, K.R)]; }],
    ["Darwin lượng tử", function (x, y, g, K) { return [g.ball(x, y, 8, K.R), [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * PI / 4, c = Math.cos(a) * 1.35, s = Math.sin(a); return [g.ar(x + 10 * c, y + 10 * s, x + 19 * c, y + 19 * s, K.M, 1.2), g.ball(x + 26 * c, y + 24 * s, 4, K.R, "", { o: .6 })]; })]; }],
    ["Nhân quả ngược", function (x, y, g, K) { return [g.t(x - 30, y + 22, "nay", { z: 11.5, b: 1 }), g.t(x + 30, y + 22, "mai", { z: 11.5, b: 1 }), g.ball(x - 30, y, 6, K.A), g.ball(x + 30, y, 6, K.A), g.pa("M" + (x + 28) + " " + (y - 8) + "Q" + x + " " + (y - 30) + " " + (x - 24) + " " + (y - 9), 0, K.R, 2.2), g.head(x - 26, y - 7, 2.5, K.R, 9)]; }],
    ["Ý thức gây sụp đổ", function (x, y, g, K) { return [g.em(x - 30, y + 8, "👁️", 22), g.ar(x - 14, y, x + 4, y, K.M, 1.8), B.pack(g, x + 27, y, 18, 15, K.A, 8)]; }]
  ]);
  G("coll1", "Các ý tưởng sửa chính cơ học lượng tử, nên có thể kiểm tra được.", [
    ["CSL: sụp đổ\ntừ từ", function (x, y, g, K) { return [[-30, 24, 5], [0, 13, 13], [30, 5, 24]].map(function (a) { return [g.cv(function (u) { return y + 24 - a[2] * 1.9 * Math.exp(-Math.pow((u - x - a[0]) / (a[1] * .5), 2)); }, x + a[0] - 14, x + a[0] + 14, K.A, 2.2, 0, 1)]; }); }],
    ["Diósi – Penrose:\ndo hấp dẫn", function (x, y, g, K) { return [g.ball(x - 26, y - 6, 9, K.A, "", { d: 1 }), g.ball(x + 26, y - 6, 9, K.A, "", { d: 1 }), g.cv(function (u) { return y + 14 + 9 * Math.exp(-Math.pow((u - x + 26) / 10, 2)) + 9 * Math.exp(-Math.pow((u - x - 26) / 10, 2)); }, x - 46, x + 46, K.R, 2)]; }],
    ["Tự hút mình", function (x, y, g, K) { return [B.pack(g, x, y, 24, 20, K.A, 9), g.ar(x - 44, y, x - 26, y, K.R, 2.2), g.ar(x + 44, y, x + 26, y, K.R, 2.2)]; }],
    ["Siêu tất định", function (x, y, g, K) { return [0, 1, 2, 3, 4].map(function (i) { return g.pa("M" + (x - 40 + i * 18) + " " + (y + 20) + "l5 -30h6l5 30Z", i ? K.A : K.R, K.M, 1).replace("<path", '<path transform="rotate(' + (i < 2 ? 14 : 0) + " " + (x - 32 + i * 18) + " " + (y + 20) + ')"'); }); }],
    ["Máy tự động\ntế bào", function (x, y, g, K) { var o = [], i, j, c = [[0, 0, 0, 0, 1, 0, 0, 0, 0], [0, 0, 0, 1, 1, 1, 0, 0, 0], [0, 0, 1, 1, 0, 0, 1, 0, 0], [0, 1, 1, 0, 1, 1, 1, 1, 0], [1, 1, 0, 0, 1, 0, 0, 0, 1]]; for (j = 0; j < 5; j++) for (i = 0; i < 9; i++) o.push(g.bx(x - 43 + i * 9.6, y - 25 + j * 10, 8.6, 8.8, "", { r: 1, f: c[j][i] ? K.A : K.C, w: .8 })); return o; }],
    ["Kiểu Leggett", function (x, y, g, K) { return [g.ball(x - 28, y, 10, K.A), g.ball(x + 28, y, 10, K.A), g.ln(x - 16, y, x + 16, y, K.R, 2.2, 1), g.t(x, y - 10, "lực kín?", { z: 11, c: K.M })]; }, "n"]
  ]);
  G("viol1", "Chín phép thử. Chưa luật nào bị phá vỡ; ô ✔ là kết quả rơi đúng như dự đoán.", [
    ["Lorentz: c như nhau\nmọi hướng?", function (x, y, g, K) { return [0, 1, 2, 3].map(function (i) { var a = i * PI / 2; return g.wv(x + 5 * Math.cos(a), y + 5 * Math.sin(a), x + (i % 2 ? 28 : 42) * Math.cos(a), y + (i % 2 ? 28 : 42) * Math.sin(a), K.Y, 3, 8, { h: 1 }); }); }],
    ["CPT: hạt =\nphản hạt?", function (x, y, g, K) { return [g.em(x, y + 14, "⚖️", 38), g.ball(x - 34, y - 12, 9, K.p, "p", { z: 11 }), g.ball(x + 34, y - 12, 9, K.p, "p̄", { d: 1, z: 11 })]; }],
    ["Beta kép không\nneutrino", function (x, y, g, K) { return [g.nuc(x - 28, y, 4, 5, 6), g.ar(x - 12, y - 4, x + 30, y - 18, K.e, 2.2), g.ar(x - 12, y + 4, x + 30, y + 18, K.e, 2.2), g.t(x + 40, y - 16, "e⁻", { z: 12, b: 1 }), g.t(x + 40, y + 24, "e⁻", { z: 12, b: 1 }), g.t(x + 24, y + 4, "không ν", { z: 11, c: K.M })]; }],
    ["Muon thành\nelectron + γ", function (x, y, g, K) { return [g.ball(x - 32, y, 11, K.e, "μ"), g.ar(x - 18, y - 3, x + 18, y - 16, K.e, 2), g.wv(x - 18, y + 4, x + 24, y + 18, K.Y, 3.4, 8, { h: 1 }), g.ball(x + 28, y - 18, 7, K.e, "e", { z: 11 })]; }],
    ["Electron có\ntròn không?", function (x, y, g, K) { return [g.ball(x - 26, y, 16, K.e, "e", { z: 15 }), g.el(x + 26, y, 13, 19, "none", K.R, 2, 1), g.t(x + 26, y - 7, "+", { b: 1, z: 13, c: K.p }), g.t(x + 26, y + 15, "−", { b: 1, z: 13, c: K.e })]; }],
    ["Hằng số có đổi?", function (x, y, g, K) { return [g.em(x - 26, y + 9, "🕰️", 25), g.t(x + 22, y + 1, "1/137", { b: 1, z: 14 }), g.t(x + 22, y + 19, "mãi mãi?", { z: 11, c: K.M })]; }],
    ["Điện tích mất đi?", function (x, y, g, K) { return [g.ball(x - 32, y, 10, K.e, "e"), g.ar(x - 18, y, x, y, K.M, 1.8), g.ball(x + 14, y - 12, 7, K.nu, "ν", { z: 11 }), g.wv(x + 8, y + 12, x + 42, y + 16, K.Y, 3, 8), g.t(x + 40, y - 8, "?", { b: 1, z: 16, c: K.Y })]; }],
    ["Rơi như nhau?", function (x, y, g, K) { return [g.ball(x - 22, y - 16, 9, K.M), g.ball(x + 22, y - 16, 9, K.h), g.ar(x - 22, y - 3, x - 22, y + 20, K.R, 2), g.ar(x + 22, y - 3, x + 22, y + 20, K.R, 2), g.ln(x - 42, y + 26, x + 42, y + 26, K.G, 3)]; }],
    ["Phản hydro\nrơi xuống", function (x, y, g, K) { return [g.ball(x, y - 14, 11, K.p, "H̄", { d: 1, z: 13 }), g.ar(x, y + 1, x, y + 22, K.R, 2.4), g.ln(x - 42, y + 27, x + 42, y + 27, K.G, 3)]; }, "ok"]
  ]);
  G("hist1", "Bảo tàng những ý tưởng từng được coi trọng. Tất cả đã được thay thế.", [
    ["Ether", function (x, y, g, K) { return [g.bx(x - 47, y - 28, 80, 56, "", { f: K.A, o: .12, r: 6 }), g.em(x - 8, y + 9, "🌍", 24), [-18, 0, 18].map(function (d) { return g.ar(x + 30, y + d, x + 10, y + d, K.A, 1.6); })]; }, "n"],
    ["Nguyên tử xoáy", function (x, y, g, K) { var s = "", i; for (i = 0; i <= 90; i++) { var t = i / 90 * 2 * PI; s += (i ? "L" : "M") + (x + 9.5 * (Math.sin(t) + 2 * Math.sin(2 * t))).toFixed(1) + " " + (y + 9 * (Math.cos(t) - 2 * Math.cos(2 * t))).toFixed(1); } return g.pa(s + "Z", 0, K.A, 4); }, "n"],
    ["Biển Dirac", function (x, y, g, K) { var o = [], i; for (i = 0; i < 20; i++) if (i !== 7) o.push(g.ball(x - 40 + (i % 10) * 9, y + 8 + Math.floor(i / 10) * 11, 4, K.e)); return [g.pa("M" + (x - 46) + " " + (y + 1) + "H" + (x + 46), 0, K.A, 1.8), o, g.ci(x + 23, y + 8, 4, "none", K.R, 1.6), g.ball(x + 23, y - 16, 5, K.e), g.ar(x + 23, y + 3, x + 23, y - 9, K.M, 1.4)]; }, "n"],
    ["Một electron\nduy nhất", function (x, y, g, K) { return [g.pa("M" + (x - 38) + " " + (y + 24) + "L" + (x - 20) + " " + (y - 22) + "L" + (x - 4) + " " + (y + 18) + "L" + (x + 14) + " " + (y - 22) + "L" + (x + 34) + " " + (y + 24), 0, K.e, 2.4), g.head(x - 20, y - 22, -1.2, K.e, 8), g.head(x + 34, y + 24, 1.1, K.e, 8), g.ln(x - 44, y, x + 44, y, K.M, 1.2, 1)]; }, "n"],
    ["Năng lượng\n“trung bình”", function (x, y, g, K) { return [g.em(x, y + 12, "⚖️", 34)]; }, "n"],
    ["Photon = ν + ν̄", function (x, y, g, K) { return [g.ball(x - 28, y - 10, 8, K.nu, "ν"), g.ball(x - 28, y + 12, 8, K.nu, "ν̄", { z: 11 }), g.t(x - 8, y + 6, "=", { b: 1, z: 16 }), g.wv(x + 4, y, x + 44, y, K.Y, 5, 11)]; }, "n"],
    ["Mô hình Sakata", function (x, y, g, K) { return [g.ball(x - 28, y, 12, K.p, "p"), g.ball(x, y, 12, K.n, "n"), g.ball(x + 28, y, 12, "#0c8599", "Λ")]; }, "n"],
    ["Dân chủ hadron", function (x, y, g, K) { var o = [], i, P = []; for (i = 0; i < 5; i++) P.push([x + 26 * Math.cos(i * 1.2566 - 1.57), y + 24 * Math.sin(i * 1.2566 - 1.57)]); P.forEach(function (a, i) { P.slice(i + 1).forEach(function (b) { o.push(g.ln(a[0], a[1], b[0], b[1], K.L, 1.4)); }); }); return [o, P.map(function (p) { return g.ball(p[0], p[1], 6, D); })]; }, "n"],
    ["Biến ẩn cục bộ", function (x, y, g, K) { return [g.em(x - 24, y + 9, "🧤", 22), g.em(x + 24, y + 9, "🧤", 22), g.t(x, y - 14, "có sẵn từ đầu", { z: 11, c: K.M })]; }, "n"]
  ]);

  /* ================= Dị thường ================= */
  F("nlife", 158, "Hai cách đo tuổi thọ neutron cho hai con số lệch nhau khoảng 10 giây. Một cách có lỗi ẩn, hay có điều gì mới?", function (g) {
    var K = g.K, X = function (t) { return 60 + (t - 874) * 13; };
    return [g.pa("M36 14V52Q36 60 44 60H84Q92 60 92 52V14", 0, K.A, 2.6), [[50, 46], [64, 34], [76, 48], [58, 24]].map(function (p) { return g.ball(p[0], p[1], 5, K.n); }), g.t(104, 32, "nhốt trong bình,", { a: "s", z: 11 }), g.t(104, 47, "đếm số còn lại", { a: "s", z: 11 }), g.ar(206, 28, 328, 28, K.n, 2.2, "8 5"), [216, 238, 262].map(function (x) { return g.ball(x, 28, 5, K.n); }), g.ball(286, 46, 5, K.p), g.ar(276, 32, 284, 41, K.M, 1.3), g.t(266, 64, "bay thành chùm, đếm proton", { z: 11 }),
      g.ln(48, 126, 326, 126, K.M, 1.5), [875, 880, 885, 890].map(function (t) { return [g.ln(X(t), 126, X(t), 131, K.M, 1.3), g.t(X(t), 145, t + " s", { z: 11, c: K.M })]; }), g.ln(X(877.5), 106, X(878.1), 106, K.A, 3), g.ball(X(877.8), 106, 5, K.A), g.t(X(877.8), 92, "bình: 877,8", { b: 1, z: 11.5, c: K.A }), g.ln(X(886.1), 106, X(890.1), 106, K.R, 3), g.ball(X(888.1), 106, 5, K.R), g.t(X(888.1), 92, "chùm: 888,1", { b: 1, z: 11.5, c: K.R }), g.ar(X(880), 106, X(884.6), 106, K.M, 1.4, 1)];
  });
  F("sigbar", 184, "Độ lệch của vài dị thường, tính bằng sigma. Từ 5σ trở lên mới gọi là phát hiện, và còn phải được nhóm khác lặp lại.", function (g) {
    var K = g.K, X = function (s) { return 122 + s * 27; }, L = [["R(D), R(D*)", 3.7], ["V(cb), V(ub)", 3], ["Đỉnh 95 GeV", 2.9], ["B⁺ → K⁺νν̄", 2.7], ["Tuổi thọ neutron", 5], ["Khối lượng W, CDF", 7]];
    return [L.map(function (a, i) { var y = 20 + i * 24; return [g.t(114, y + 9, a[0], { a: "e", z: 11.5, b: 1 }), g.bx(X(0), y, a[1] * 27, 13, "", { f: a[1] >= 5 ? K.R : a[1] >= 3 ? K.Y : K.A, s: "none", r: 3 }), g.t(X(a[1]) + 5, y + 10.5, String(a[1]).replace(".", ","), { a: "s", z: 11.5, b: 1 })]; }), g.ln(X(0), 12, X(0), 164, K.M, 1.4), g.ln(X(3), 14, X(3), 164, K.M, 1.2, 1), g.ln(X(5), 14, X(5), 164, K.R, 1.6, 1), g.t(X(3) + 8, 178, "3σ: dấu hiệu", { z: 11, c: K.M, a: "e" }), g.t(X(5) - 8, 178, "5σ: phát hiện", { z: 11, c: K.R, b: 1, a: "s" })];
  });
  G("anop1", "Các tín hiệu lạ còn mở.", [
    ["Dị thường gallium", function (x, y, g, K) { return [g.bx(x - 34, y - 26, 26, 52, "", { f: "none", s: K.M, r: 3 }), g.bx(x - 33, y - 25, 24, 50, "", { f: K.nu, s: "none", o: .35, r: 2 }), g.bx(x + 6, y - 26, 26, 52, "", { f: "none", s: K.M, r: 3 }), g.bx(x + 7, y - 14, 24, 39, "", { f: K.nu, s: "none", o: .35, r: 2 }), g.t(x + 19, y - 16, "−22%", { z: 11, b: 1, c: K.R })]; }],
    ["LSND,\nMiniBooNE", function (x, y, g, K) { return [g.ln(x - 44, y + 26, x + 44, y + 26, K.M, 1.4), [30, 24, 17, 12, 9].map(function (h, i) { return [g.bx(x - 40 + i * 17, y + 26 - h * .6, 14, h * .6, "", { f: K.A, s: "none", r: 1 }), i < 3 ? g.bx(x - 40 + i * 17, y + 26 - h * .6 - 14 + i * 3, 14, 13 - i * 3, "", { f: K.R, s: "none", r: 1 }) : ""]; }), g.t(x + 22, y - 6, "dư ở đây", { z: 11, c: K.R })]; }],
    ["Gamma dư ở tâm\nNgân Hà", function (x, y, g, K) { return [B.gal(g, x, y, 1.3), g.em(x, y + 7, "💥", 20)]; }],
    ["Vạch 3,5 keV", function (x, y, g, K) { return [g.cv(function (u) { return y + 10 - 12 * Math.exp(-Math.pow((u - x - 8) / 4, 2)) - (x + 44 - u) * .16; }, x - 44, x + 44, K.A, 2.2, 0, 1), g.ar(x + 8, y - 26, x + 8, y - 12, K.R, 1.8), g.t(x - 18, y - 14, "tia X", { z: 11, c: K.M })]; }],
    ["ANITA", function (x, y, g, K) { return [g.em(x + 24, y - 8, "🎈", 20), g.bx(x - 47, y + 8, 94, 18, "băng", { z: 11, f: "#a5d8ff", o: .5, r: 3 }), g.ar(x - 24, y + 10, x + 10, y - 12, K.R, 2, 1), g.t(x - 24, y - 8, "đi lên?", { z: 11, c: K.R })]; }],
    ["Tia vũ trụ kỉ lục", function (x, y, g, K) { return [g.ar(x + 40, y - 28, x + 4, y - 4, K.R, 3), [[-16, 24], [-4, 26], [8, 24], [-26, 18]].map(function (p) { return g.ln(x + 2, y - 2, x + p[0], y + p[1], K.Y, 1.6); }), g.ln(x - 44, y + 28, x + 44, y + 28, K.G, 3), g.t(x - 22, y - 14, "240 EeV", { z: 11, b: 1 })]; }]
  ]);
  G("ancl1", "Chín tín hiệu từng gây xôn xao, nay đã có lời giải.", [
    ["Neutrino nhanh\nhơn ánh sáng", function (x, y, g, K) { return [g.pa("M" + (x - 46) + " " + y + "H" + (x - 14), 0, K.Y, 5), g.bx(x - 16, y - 7, 12, 14, "", { r: 2, f: K.M }), g.bx(x + 6, y - 9, 16, 18, "", { r: 2, f: K.C, s: K.M }), g.pa("M" + (x + 22) + " " + y + "H" + (x + 46), 0, K.Y, 5), g.t(x, y + 26, "cáp cắm lỏng", { z: 11, b: 1, c: K.R })]; }, "ok"],
    ["Đỉnh 750 GeV", function (x, y, g, K) { return [g.cv(function (u) { return y - 8 + (u - x + 44) * .22 - 14 * Math.exp(-Math.pow((u - x) / 5, 2)); }, x - 44, x + 44, K.R, 1.8, 1, 1), g.cv(function (u) { return y - 2 + (u - x + 44) * .22; }, x - 44, x + 44, K.A, 2.4), g.t(x, y + 29, "thêm số liệu: mất", { z: 11, c: K.M })]; }, "ok"],
    ["Bán kính proton", function (x, y, g, K) { return [g.ci(x, y, 25, "none", K.R, 1.6, 1), g.ball(x, y, 21, K.p, "0,84", { z: 13 })]; }, "ok"],
    ["Muon g − 2", function (x, y, g, K) { return [g.ball(x, y, 12, K.e, "μ"), g.el(x, y, 34, 11, "none", K.M, 1.6), g.ar(x, y - 14, x + 10, y - 29, K.R, 2.2)]; }, "ok"],
    ["DAMA: tín hiệu\ntheo mùa", function (x, y, g, K) { return [g.cv(function (u) { return y - 6 + 12 * Math.sin((u - x) / 8); }, x - 44, x + 44, K.R, 2, 1), g.ln(x - 44, y + 18, x + 44, y + 18, K.A, 2.4), g.t(x, y + 31, "nơi khác: phẳng", { z: 11, c: K.M })]; }, "ok"],
    ["R(K): e và μ\nnhư nhau", function (x, y, g, K) { return [g.ball(x - 28, y, 11, K.e, "e"), g.t(x, y + 6, "=", { b: 1, z: 18, c: K.G }), g.ball(x + 28, y, 14, K.e, "μ")]; }, "ok"],
    ["Đơn cực từ 1982", function (x, y, g, K) { return [g.ln(x - 44, y + 16, x - 4, y + 16, K.A, 2.2), g.ln(x - 4, y + 16, x - 4, y - 14, K.A, 2.2), g.ln(x - 4, y - 14, x + 44, y - 14, K.A, 2.2), g.t(x + 20, y + 10, "một lần\nduy nhất", { z: 11, c: K.M })]; }, "ok"],
    ["“Oops-Leon”", function (x, y, g, K) { return [g.cv(function (u) { return y + 8 - 16 * Math.exp(-Math.pow((u - x + 24) / 4, 2)); }, x - 44, x - 4, K.R, 2, 1, 1), g.cv(function (u) { return y + 8 - 30 * Math.exp(-Math.pow((u - x - 24) / 4, 2)); }, x + 4, x + 44, K.G, 2.6, 0, 1), g.t(x - 24, y + 25, "1976 ✘", { z: 11 }), g.t(x + 24, y + 25, "1977 Υ", { z: 11, b: 1 })]; }, "ok"],
    ["Pentaquark Θ⁺", function (x, y, g, K) { var s = ["u", "u", "d", "d", "~s"]; return [g.ci(x, y, 26, "none", K.R, 1.6, 1), s.map(function (q, i) { var a = i * 1.2566 - 1.57; return g.q(x + 14 * Math.cos(a), y + 14 * Math.sin(a), q, 7.5); })]; }, "ok"]
  ]);

  /* ================= Tổng kết ================= */
  F("newsq", 214, "Năm câu hỏi nên đặt ra khi đọc tin “đã tìm ra vật lí mới”.", function (g) {
    var K = g.K, L = [["Bao nhiêu sigma?", "dưới 5σ: mới là dấu hiệu", "📏"], ["Nhóm khác lặp lại chưa?", "một nơi thấy là chưa đủ", "🔁"], ["Đã qua bình duyệt chưa?", "bản thảo có thể còn sửa", "📝"], ["Lỗi máy đã loại hết chưa?", "nhớ chuyện sợi cáp lỏng", "🔧"], ["Có cách giải thích thường không?", "thử cách đơn giản trước", "💡"]];
    return L.map(function (a, i) { var y = 4 + i * 42; return [g.bx(4, y, 332, 36, "", { r: 10 }), g.em(26, y + 25, a[2], 19), g.t(48, y + 16, a[0], { a: "s", b: 1, z: 12.5 }), g.t(48, y + 30, a[1], { a: "s", z: 11, c: K.M })]; });
  });
  F("map1b", 236, "Bản đồ lớp 1B: mỗi câu hỏi mở kéo theo một nhóm giả thuyết.", function (g) {
    var K = g.K, L = [["Vật chất tối là gì?", "axion · WIMP · lỗ đen nhỏ · sửa hấp dẫn", D], ["Vì sao Higgs nhẹ, hấp dẫn yếu?", "siêu đối xứng · chiều phụ · Higgs ghép", K.A], ["Vì sao có ba lực, ba thế hệ?", "thống nhất lớn · đối xứng mới · preon", K.G], ["Vì sao neutrino nhẹ, vật chất dư?", "bập bênh · Majorana · sinh lepton", K.nu], ["Hấp dẫn lượng tử ra sao?", "dây · mắt lưới · toàn ảnh", K.R], ["“Đo” là gì?", "Copenhagen · nhiều thế giới · sóng dẫn", K.Y]];
    return L.map(function (a, i) { var y = 3 + i * 39; return [g.bx(3, y, 334, 34, "", { r: 9 }), g.bx(3, y, 6, 34, "", { f: a[2], s: "none", r: 3 }), g.t(18, y + 15, a[0], { a: "s", b: 1, z: 12.5 }), g.t(18, y + 29, a[1], { a: "s", z: 11, c: K.M })]; });
  });
})();
