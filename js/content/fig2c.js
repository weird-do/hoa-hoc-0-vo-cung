/* HÌNH MINH HOẠ LỚP 2B – câu hỏi mở & giả thuyết về hạt nhân (bài 21–28). Dùng figGrid (fig1b.js) và figBits (fig1b.js, fig2a.js, fig2b.js). */
(function () {
  var Chem = window.Chem, F = Chem.fig, G = Chem.figGrid, B = Chem.figBits, PI = Math.PI;
  var kq = "#7048e8", ks = "#0c8599", NS = "#5c7cfa";
  function ns(g, x, y, r) { return g.ball(x, y, r, NS); }
  function dots(g, x, y, R, n, seed, r, cs) { var q = B.rnd(seed), o = [], i; for (i = 0; i < n; i++) { var a = q() * 6.28, d = Math.sqrt(q()) * R; o.push(g.ci(x + d * Math.cos(a), y + d * Math.sin(a), r || 2.6, cs[i % cs.length])); } return o; }
  function gl(g, x, y, R, n, seed) { return [g.ci(x, y, R, "rgba(245,159,0,.16)", kq, 1.6), dots(g, x, y, R - 5, n, seed, 2, ["#f59f00"])]; }
  function tria(g, x, y, r) { return [g.ball(x, y - r, r * .8, g.K.p), g.ball(x - r * .9, y + r * .6, r * .8, g.K.n), g.ball(x + r * .9, y + r * .6, r * .8, g.K.p)]; }

  /* ================= Bài 21 – câu hỏi mở ================= */
  F("spin3", 132, "Spin của proton, chia theo những gì đã đo: quark góp khoảng 30 %, phần còn lại chưa chia xong.", function (g) {
    var K = g.K; return [g.had(54, 54, 38, ["u", "u", "d"]), g.ar(54, 14, 54, 0, K.R, 3), g.t(54, 112, "spin ½", { b: 1, z: 13 }), g.bx(116, 26, 66, 40, "30 %", { f: kq, s: "none", c: "#fff", b: 1, r: 4, z: 14 }), g.bx(183, 26, 150, 40, "?", { f: K.Y, o: .25, s: K.Y, b: 1, r: 4, z: 20 }), g.t(149, 86, "spin quark", { b: 1, z: 11.5 }), g.t(258, 86, "spin gluon +\nchuyển động quay", { b: 1, z: 11.5 }), g.t(224, 126, "máy va chạm electron – ion sẽ đo", { z: 11.5, c: K.M })];
  });
  G("nuc8", "Tám câu hỏi về bên trong proton và neutron. ✔ là câu gần như đã giải xong.", [
    ["Spin proton\ntừ đâu?", function (x, y, g, K) { return [g.had(x, y + 4, 21, ["u", "u", "d"]), g.ar(x, y - 18, x, y - 30, K.R, 2.4), B.qm(g, x + 36, y + 6)]; }],
    ["Khối lượng chia\nra sao?", function (x, y, g, K) { return [g.ci(x, y, 25, "rgba(112,72,232,.2)", kq, 1.6), [[0, 1.9], [1.9, 3.9], [3.9, 6.28]].map(function (a, i) { return g.pa("M" + x + " " + y + "L" + (x + 25 * Math.cos(a[0])) + " " + (y + 25 * Math.sin(a[0])) + "A25 25 0 0 1 " + (x + 25 * Math.cos(a[1])) + " " + (y + 25 * Math.sin(a[1])) + "Z", [kq, K.Y, ks][i], g.K.C, 1.5); }), g.t(x, y + 6, "?", { b: 1, z: 17, c: "#fff" })]; }],
    ["Áp suất ở tâm", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(224,49,49,.1)", kq, 1.6), g.ci(x, y, 9, K.R), [0, 1, 2, 3].map(function (i) { var a = i * PI / 2; return g.ar(x + 10 * Math.cos(a), y + 10 * Math.sin(a), x + 22 * Math.cos(a), y + 22 * Math.sin(a), K.R, 2); })]; }],
    ["Tuổi neutron:\n878 hay 888 s?", function (x, y, g, K) { return [g.pa("M" + (x - 40) + " " + (y - 18) + "V" + (y + 14) + "Q" + (x - 40) + " " + (y + 22) + " " + (x - 32) + " " + (y + 22) + "H" + (x - 18) + "Q" + (x - 10) + " " + (y + 22) + " " + (x - 10) + " " + (y + 14) + "V" + (y - 18), 0, K.A, 2), [[-30, 8], [-19, 0], [-25, -10]].map(function (p) { return B.n(g, x + p[0], y + p[1], 5, ""); }), [6, 20, 34].map(function (d) { return B.n(g, x + d, y, 5, ""); }), g.ar(x + 6, y + 14, x + 46, y + 14, K.M, 1.8)]; }],
    ["Quark duyên\ncó sẵn?", function (x, y, g, K) { return [g.ci(x, y, 27, "rgba(112,72,232,.12)", kq, 1.6), g.q(x - 11, y - 9, "u", 8), g.q(x + 11, y - 9, "u", 8), g.q(x - 11, y + 11, "d", 8), g.ball(x + 11, y + 11, 8, "#c2255c", "c", { z: 11, o: .6 })]; }],
    ["Gluon bão hoà", function (x, y, g, K) { return [gl(g, x - 26, y, 19, 9, 5), g.ar(x - 5, y, x + 5, y, K.M, 1.8), gl(g, x + 27, y, 19, 70, 9)]; }],
    ["Odderon:\nlẻ gluon", function (x, y, g, K) { return [B.p(g, x - 38, y, 9), B.p(g, x + 38, y, 9), [-14, 0, 14].map(function (d) { return g.co(x - 28, y + d * .5, x + 28, y + d * .5, "#f59f00", 3); })]; }],
    ["Bán kính proton:\n0,84 fm", function (x, y, g, K) { return [g.ci(x, y, 25, "none", K.M, 1.4, 1), g.ci(x, y, 22, "rgba(47,158,68,.2)", K.G, 2), g.ar(x, y, x + 21, y, K.R, 2), g.t(x - 4, y - 6, "0,84", { b: 1, z: 11 })]; }, "ok"]
  ]);
  F("emc2", 122, "Hiệu ứng EMC: cùng một nucleon, nhưng khi ở trong hạt nhân thì quark của nó mang động lượng khác đi.", function (g) {
    var K = g.K; return [g.ar(30, 92, 200, 92, K.M, 1.5), g.ar(30, 92, 30, 8, K.M, 1.5), g.ln(30, 44, 196, 44, K.M, 1.4, 1), g.cv(function (x) { var t = (x - 32) / 160; return 44 - 12 * (Math.sin(t * 5.2 + .1) * .8 - t * 1.7) - (t > .86 ? (t - .86) * 330 : 0); }, 34, 190, K.R, 2.8), g.t(36, 16, "trong hạt nhân ÷ tự do", { a: "s", z: 11, c: K.M }), g.t(200, 108, "phần động lượng của quark", { a: "e", z: 11, c: K.M }), g.t(204, 48, "1", { a: "s", b: 1 }), g.nuc(272, 44, 6, 7, 8), g.t(272, 94, "nếu không đổi gì,\nđường sẽ nằm ở số 1", { z: 11.5, b: 1 })];
  });
  G("str10", "Mười câu hỏi về lực hạt nhân và cấu trúc. ✔ là câu đã giải phần lớn.", [
    ["Tính lực từ QCD", function (x, y, g, K) { return [g.bx(x - 36, y - 25, 72, 48, "", { f: "none", s: K.M, r: 2 }), [0, 1, 2].map(function (i) { return [g.ln(x - 36, y - 13 + i * 12, x + 36, y - 13 + i * 12, K.L, 1.2), g.ln(x - 18 + i * 18, y - 25, x - 18 + i * 18, y + 23, K.L, 1.2)]; }), B.p(g, x - 15, y, 9), B.n(g, x + 15, y, 9)]; }],
    ["Hiệu ứng EMC", function (x, y, g, K) { return [g.ci(x, y, 28, "rgba(232,89,12,.12)", K.p, 1.4, 1), g.had(x, y, 19, ["u", "u", "d"]), B.qm(g, x + 42, y + 6, 17)]; }],
    ["Bí ẩn A_y".replace("_y", "ᵧ"), function (x, y, g, K) { return [B.n(g, x - 40, y, 7, ""), g.ar(x - 40, y - 8, x - 40, y - 23, K.R, 2), g.ar(x - 31, y, x - 14, y, K.M, 1.8), B.p(g, x - 1, y - 6, 7, ""), B.n(g, x + 7, y + 5, 7, ""), g.ar(x + 16, y - 6, x + 42, y - 22, K.A, 2.6), g.ar(x + 16, y + 6, x + 42, y + 20, K.A, 1.4)]; }],
    ["Da neutron: dày\nhay mỏng?", function (x, y, g, K) { return [g.ci(x - 24, y, 21, "rgba(108,117,125,.45)", K.n, 1.4), g.ci(x - 24, y, 14, "rgba(232,89,12,.8)"), g.ci(x + 24, y, 17, "rgba(108,117,125,.45)", K.n, 1.4), g.ci(x + 24, y, 15, "rgba(232,89,12,.8)"), g.t(x - 24, y + 4, "Pb", { b: 1, z: 11, c: "#fff" }), g.t(x + 24, y + 4, "Ca", { b: 1, z: 11, c: "#fff" })]; }],
    ["²⁰⁸Pb hơi thuôn", function (x, y, g, K) { return [g.ci(x, y, 21, "none", K.M, 1.4, 1), g.el(x, y, 27, 20, "rgba(232,89,12,.25)", K.p, 2.2)]; }],
    ["Mép neutron\nở đâu?", function (x, y, g, K) { return [g.pa("M" + (x - 42) + " " + (y + 24) + "Q" + (x - 6) + " " + (y - 2) + " " + (x + 34) + " " + (y - 26), 0, K.T, 4), g.pa("M" + (x - 36) + " " + (y + 24) + "L" + (x - 16) + " " + (y + 16), 0, K.A, 2.4), g.pa("M" + (x - 16) + " " + (y + 16) + "Q" + (x + 20) + " " + (y + 8) + " " + (x + 44) + " " + (y - 6), 0, K.A, 2, 1), B.qm(g, x + 32, y + 22, 16)]; }],
    ["7 000 hạt nhân?\nmới thấy 3 300", function (x, y, g, K) { var o = [], i; for (i = 0; i < 40; i++) o.push(g.bx(x - 40 + (i % 10) * 8.2, y - 17 + Math.floor(i / 10) * 9, 6.6, 7.4, "", { f: i % 10 < 5 ? K.A : "none", s: i % 10 < 5 ? K.A : K.M, r: 1 })); return o; }],
    ["Mảnh vỡ quay\ntừ đâu?", function (x, y, g, K) { return [B.blob(g, x - 24, y + 4, 14), B.blob(g, x + 24, y + 4, 14), g.pa("M" + (x - 36) + " " + (y - 15) + "Q" + (x - 24) + " " + (y - 24) + " " + (x - 13) + " " + (y - 15), 0, K.R, 2), g.head(x - 10, y - 12, .8, K.R, 8), g.pa("M" + (x + 36) + " " + (y - 15) + "Q" + (x + 24) + " " + (y - 24) + " " + (x + 13) + " " + (y - 15), 0, K.R, 2), g.head(x + 10, y - 12, 2.3, K.R, 8)]; }],
    ["Cặp p – n có\nthật không?", function (x, y, g, K) { return [B.p(g, x - 11, y, 10), B.n(g, x + 11, y, 10), g.el(x, y, 32, 18, "none", K.Y, 2, 1)]; }],
    ["Beta chậm hơn\nlí thuyết", function (x, y, g, K) { return [B.n(g, x - 28, y - 4, 8), g.ar(x - 17, y - 4, x - 5, y - 4, K.M, 1.6), B.p(g, x + 6, y - 4, 8), g.ar(x + 16, y - 8, x + 40, y - 18, K.e, 2), g.el(x - 10, y - 4, 32, 18, "none", K.G, 1.6, 1)]; }, "ok"]
  ]);
  F("lith", 128, "Bài toán lithium: lí thuyết Vụ Nổ Lớn đúng với hydrogen, heli, deuterium, nhưng lithium thì đo được ít hơn khoảng 3 lần.", function (g) {
    var K = g.K; return [["²H", 40, 40], ["⁴He", 60, 60], ["⁷Li", 66, 22]].map(function (a, i) { var x = 40 + i * 112; return [g.bx(x - 16, 84 - a[1], 26, a[1], "", { f: K.A, s: "none", r: 3 }), g.bx(x + 14, 84 - a[2], 26, a[2], "", { f: i === 2 ? K.R : K.G, s: "none", r: 3 }), g.t(x + 12, 102, a[0], { b: 1, z: 14 }), g.t(x + (i === 2 ? 27 : 12), i === 2 ? 54 : 16, i === 2 ? "✘" : "✔", { b: 1, c: i === 2 ? K.R : K.G, z: 14 })]; }).concat([g.t(170, 124, "lam: tính ra · lục, đỏ: đo được", { z: 11.5, c: K.M })]);
  });
  G("ast10", "Mười câu hỏi về hạt nhân trong vũ trụ.", [
    ["Lithium thiếu\n3 lần", function (x, y, g, K) { return [[-26, -13, 0].map(function (d) { return g.ball(x + d - 10, y, 7, K.A, "", { o: .45 }); }), g.ball(x + 32, y, 7, K.R), g.t(x + 12, y + 5, "≠", { b: 1, z: 17 })]; }],
    ["Vàng, uranium\ntừ đâu nhiều nhất?", function (x, y, g, K) { return [B.boom(g, x - 24, y, 21), ns(g, x - 30, y, 7), ns(g, x - 18, y, 7), g.ball(x + 26, y, 11, "#e8a500", "Au", { z: 11 })]; }],
    ["Sao nổ khi\nquay nhanh", function (x, y, g, K) { return [B.boom(g, x, y, 25, "#ffa94d"), g.el(x, y, 34, 8, "none", K.R, 2), g.head(x + 33, y + 3, 1.2, K.R, 8)]; }],
    ["Quá trình i:\ngiữa s và r", function (x, y, g, K) { return [["s", -34, K.A], ["i", 0, K.Y], ["r", 34, K.R]].map(function (a) { return g.bx(x + a[1] - 13, y - 14, 26, 28, a[0], { b: 1, z: 15, s: a[2] }); }); }],
    ["Mo, Ru nhẹ:\ntính ra quá ít", function (x, y, g, K) { return [g.bx(x - 30, y + 14, 22, 8, "", { f: K.A, s: "none", r: 2 }), g.bx(x + 8, y - 24, 22, 46, "", { f: K.G, s: "none", r: 2 }), g.t(x - 19, y + 8, "tính", { z: 11 }), g.t(x - 12, y - 14, "có thật", { z: 11, a: "e" }).replace(/x="[\d.]+"/, 'x="' + (x + 2) + '"')]; }],
    ["νp và νr: neutrino\ngóp tay", function (x, y, g, K) { return [g.ar(x - 48, y - 12, x - 16, y - 5, K.nu, 2, 1), g.ar(x - 48, y + 12, x - 16, y + 5, K.nu, 2, 1), g.nuc(x + 6, y, 6, 5, 5.5), g.ar(x + 26, y, x + 46, y, K.p, 2)]; }],
    ["Tốc độ\n¹²C + α → ¹⁶O", function (x, y, g, K) { return [g.nuc(x - 30, y, 6, 6, 4.6), B.al(g, x + 2, y, 5), g.ar(x + 14, y, x + 24, y, K.M, 1.6), B.qm(g, x + 38, y + 7, 20)]; }],
    ["Mặt Trời chứa bao\nnhiêu kim loại?", function (x, y, g, K) { return [B.sun(g, x, y, 15), g.t(x - 38, y + 4, "1,3 %", { z: 11, b: 1 }), g.t(x + 38, y + 4, "1,8 %", { z: 11, b: 1 })]; }],
    ["Phân hạch\nquay vòng", function (x, y, g, K) { return [B.blob(g, x - 28, y, 12), g.pa("M" + (x - 18) + " " + (y - 14) + "Q" + x + " " + (y - 28) + " " + (x + 17) + " " + (y - 14), 0, K.G, 2), g.head(x + 20, y - 11, .9, K.G, 8), B.blob(g, x + 20, y - 1, 9), B.blob(g, x + 35, y - 1, 9), g.pa("M" + (x + 17) + " " + (y + 14) + "Q" + x + " " + (y + 28) + " " + (x - 18) + " " + (y + 14), 0, K.R, 2), g.head(x - 21, y + 11, 4, K.R, 8)]; }],
    ["Sao Thorne –\nŻytkow", function (x, y, g, K) { return [g.ci(x, y, 28, "#ff8787", "#e03131", 1.4), g.ci(x, y, 16, "#ffa8a8"), ns(g, x, y, 5)]; }]
  ]);

  /* ================= Bài 22 – đảo bền ================= */
  F("island", 176, "Đảo bền: từ “lục địa” các hạt nhân bền, đi qua dải cát ngầm, có thể tới một hòn đảo nhỏ ở 184 neutron. Ta mới chạm bờ.", function (g) {
    var K = g.K; return [g.bx(0, 6, 340, 120, "", { f: "#4dabf7", o: .28, s: "none", r: 10 }), g.pa("M0 112Q40 96 96 84T190 52Q204 60 192 74T96 112L30 124H0Z", "#8ce99a", "#2f9e44", 1.6), g.t(82, 104, "hạt nhân bền", { b: 1, z: 11.5, c: "#1b4332" }), g.ball(188, 60, 5, K.R), g.t(174, 42, "²⁰⁸Pb", { b: 1, z: 11.5 }), g.pa("M204 58Q236 40 264 42", 0, "#d4a373", 9, "2 6"), g.t(248, 82, "dải mỏng manh", { z: 11, b: 1, c: K.M }), g.el(300, 38, 30, 17, "#ffe066", "#e8a500", 1.8), g.t(300, 43, "đảo?", { b: 1, z: 13, c: "#5c4300" }), g.ln(312, 58, 312, 126, K.M, 1.4, 1), g.t(312, 142, "184", { b: 1, z: 12 }), g.ln(188, 66, 188, 126, K.M, 1.4, 1), g.t(188, 142, "126", { b: 1, z: 12 }), g.ball(268, 44, 4.5, K.A), g.t(262, 27, "ta ở đây", { b: 1, z: 11, c: K.A, a: "e" }), g.t(170, 164, "số neutron →", { z: 11.5, c: K.M })];
  });
  F("cnlive", 104, "Cùng nguyên tố 112, thêm 8 neutron thì sống lâu hơn hàng chục nghìn lần.", function (g) {
    var K = g.K; return [["²⁷⁷Cn", "165 neutron", "chưa tới 1 ms", 14, K.R], ["²⁸⁵Cn", "173 neutron", "cỡ nửa phút", 210, K.G]].map(function (a, i) { var y = 8 + i * 46; return [g.t(8, y + 16, a[0], { a: "s", b: 1, z: 15 }), g.t(8, y + 32, a[1], { a: "s", z: 11, c: K.M }), g.bx(88, y + 2, a[3], 24, "", { f: a[4], s: "none", r: 4 }), g.t(i ? 193 : 110, y + 19, a[2], { a: i ? "m" : "s", b: 1, z: 12.5, c: i ? "#fff" : K.T })]; });
  });
  G("she15", "Mười lăm ý tưởng về nguyên tố siêu nặng. ✘ là ý đã bị bác hoặc không tìm thấy dấu vết.", [
    ["Đảo bền", function (x, y, g, K) { return [g.bx(x - 46, y - 24, 92, 50, "", { f: "#4dabf7", o: .3, s: "none", r: 6 }), g.el(x, y + 6, 26, 12, "#ffe066", "#e8a500", 1.6), g.em(x, y + 6, "🌴", 24)]; }],
    ["Tâm ở 114, 184?", function (x, y, g, K) { return [g.ci(x, y, 24, "rgba(255,224,102,.35)", "#e8a500", 1.6), g.t(x, y - 1, "114 p", { b: 1, z: 12 }), g.t(x, y + 14, "184 n", { z: 11.5 })]; }],
    ["Hay ở 120?", function (x, y, g, K) { return [g.ci(x, y, 24, "rgba(255,224,102,.35)", "#e8a500", 1.6, 1), g.t(x, y - 1, "120 p", { b: 1, z: 12 }), g.t(x, y + 14, "172, 184", { z: 11 })]; }],
    ["Hay ở 124–126?", function (x, y, g, K) { return [g.ci(x, y, 24, "rgba(255,224,102,.35)", "#e8a500", 1.6, 1), g.t(x, y - 1, "126 p", { b: 1, z: 12 }), g.t(x, y + 14, "184 n", { z: 11.5 })]; }],
    ["Đảo thứ hai\nquanh 164", function (x, y, g, K) { return [g.bx(x - 46, y - 24, 92, 50, "", { f: "#4dabf7", o: .3, s: "none", r: 6 }), g.el(x - 26, y + 8, 14, 7, "#ffe066", "#e8a500", 1.4), g.el(x + 28, y - 8, 11, 5, "#ffe066", "#e8a500", 1.4), B.qm(g, x + 28, y + 16, 16)]; }],
    ["Nguyên tố 119", function (x, y, g, K) { return [g.ball(x - 34, y, 8, K.A, "V", { z: 11 }), g.ar(x - 22, y, x - 8, y, K.R, 2), g.ball(x + 8, y, 13, K.G, "Cm", { z: 11 }), B.qm(g, x + 38, y + 7)]; }],
    ["Nguyên tố 120", function (x, y, g, K) { return [g.ball(x - 34, y, 8, K.A, "Ti", { z: 11 }), g.ar(x - 22, y, x - 8, y, K.R, 2), g.ball(x + 8, y, 13, K.G, "Cf", { z: 11 }), B.qm(g, x + 38, y + 7)]; }],
    ["Hình bánh vòng", function (x, y, g, K) { return [g.el(x, y, 28, 17, "rgba(232,89,12,.4)", K.p, 2), g.el(x, y - 1, 10, 5, K.C, K.p, 2)]; }],
    ["Rỗng ruột", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(232,89,12,.5)", K.p, 2), g.ci(x, y, 13, K.C, K.p, 1.4, 1)]; }],
    ["Đồng phân sống\nlâu hơn: ²⁷⁰Ds", function (x, y, g, K) { return [g.ln(x - 40, y - 14, x + 4, y - 14, K.G, 3), g.ln(x - 40, y + 16, x + 4, y + 16, K.R, 3), g.t(x + 27, y - 9, "vài ms", { b: 1, z: 11.5 }), g.t(x + 28, y + 20, "0,2 ms", { b: 1, z: 11.5 })]; }],
    ["Dừng ở 137", function (x, y, g, K) { return [g.bx(x - 20, y - 21, 40, 42, "", { r: 5 }), g.t(x, y + 6, "137", { b: 1, z: 15 }), B.x(g, x, y, 15)]; }, "n"],
    ["Giới hạn 173:\nchân không nứt", function (x, y, g, K) { return [g.ball(x, y, 13, K.p, "173", { z: 11 }), g.ar(x - 15, y - 4, x - 42, y - 16, K.ep, 2), g.ar(x + 42, y - 16, x + 15, y - 4, K.e, 2), g.t(x - 38, y + 6, "e⁺", { b: 1 }), g.t(x + 38, y + 6, "e⁻", { b: 1 })]; }],
    ["Tự vỡ trước khi\ncó electron", function (x, y, g, K) { return [B.blob(g, x - 15, y, 14), B.blob(g, x + 15, y, 14), g.ar(x - 31, y, x - 44, y, K.R, 2), g.ar(x + 31, y, x + 44, y, K.R, 2)]; }],
    ["Có sẵn trong\nquặng?", function (x, y, g, K) { return [g.em(x - 12, y + 12, "🪨", 34), g.em(x + 22, y + 14, "🔍", 26)]; }, "n"],
    ["²⁵⁴Cf thắp sáng\nvụ nhập sao", function (x, y, g, K) { return [B.boom(g, x - 20, y, 22), g.cv(function (u) { return y + 20 - 40 * Math.exp(-(u - x - 2) / 16); }, x + 4, x + 46, K.R, 2.4)]; }]
  ]);
  F("neutdef", 128, "Vì sao khó tới 184 neutron: ghép hai hạt nhân có sẵn thì luôn thiếu neutron.", function (g) {
    var K = g.K; return [g.ball(36, 40, 16, K.A, "Ca", { z: 13 }), g.t(36, 78, "28 n", { b: 1, z: 13 }), g.t(74, 46, "+", { b: 1, z: 20 }), g.ball(118, 40, 24, K.G, "Cf", { z: 15 }), g.t(118, 82, "151 n", { b: 1, z: 13 }), g.t(160, 46, "=", { b: 1, z: 20 }), g.ball(206, 40, 27, K.p, "Og", { z: 16 }), g.t(206, 86, "179 n", { b: 1, z: 13 }), g.ar(242, 40, 282, 40, K.R, 2, 1), g.t(308, 47, "184", { b: 1, z: 18, c: K.Y }), g.t(170, 116, "còn thiếu, và vài neutron nữa bay mất lúc ghép", { z: 11.5, c: K.M })];
  });

  /* ================= Bài 23 – toàn neutron, hình lạ, phân rã ================= */
  F("tetra", 144, "Thí nghiệm 2022: bắn heli-8 vào proton. Heli-4 văng ra, để lại đúng bốn neutron trong chớp mắt.", function (g) {
    var K = g.K; return [B.al(g, 36, 44, 7), [[14, 28], [58, 28], [14, 62], [58, 62]].map(function (p) { return B.n(g, p[0], p[1], 6, ""); }), g.t(36, 94, "⁸He", { b: 1 }), g.ar(74, 44, 98, 44, K.M, 2.4), B.p(g, 112, 44, 9), g.ar(130, 44, 154, 44, K.M, 2.4), B.al(g, 178, 22, 6), g.ar(190, 16, 212, 6, K.M, 1.8), [[-8, -7], [8, -7], [-8, 8], [8, 8]].map(function (p) { return B.n(g, 184 + p[0], 66 + p[1], 7, ""); }), g.ci(184, 66, 25, "none", K.Y, 2, 1), g.t(184, 108, "4 neutron", { b: 1 }), g.ln(236, 90, 334, 90, K.M, 1.4), g.cv(function (x) { return 88 - 60 * Math.exp(-Math.pow((x - 262) / 8, 2)) - 26 * Math.exp(-Math.pow((x - 306) / 22, 2)); }, 238, 332, K.R, 2.6), g.t(270, 20, "đỉnh 2,37 MeV", { b: 1, z: 11.5 }), g.t(285, 106, "năng lượng", { z: 11, c: K.M }), g.t(170, 136, "là một “hạt” hay chỉ kéo nhau lúc rời đi?", { b: 1, z: 11.5, c: K.Y })];
  });
  G("neu5", "Hạt nhân chỉ có neutron: từ hai tới cả một giọt.", [
    ["Hai neutron:\nsuýt dính", function (x, y, g, K) { return [B.n(g, x - 14, y, 10), B.n(g, x + 14, y, 10), g.ln(x - 4, y, x + 4, y, K.Y, 2.4, 1)]; }],
    ["Ba neutron", function (x, y, g, K) { return [B.n(g, x, y - 12, 9), B.n(g, x - 12, y + 9, 9), B.n(g, x + 12, y + 9, 9), B.qm(g, x + 38, y + 6)]; }],
    ["Bốn neutron:\ncó đỉnh", function (x, y, g, K) { return [[-9, 9].map(function (a) { return [-9, 9].map(function (b) { return B.n(g, x + a, y + b, 8); }); }), g.ci(x, y, 26, "none", K.Y, 1.8, 1)]; }],
    ["Sáu, tám neutron", function (x, y, g, K) { return [[0, 1, 2, 3, 4, 5].map(function (i) { return g.ball(x + 17 * Math.cos(i * PI / 3), y + 17 * Math.sin(i * PI / 3), 7, K.n, "", { o: .5 }); }), B.qm(g, x, y + 7)]; }],
    ["Giọt neutron\ntrong sao", function (x, y, g, K) { return [dots(g, x, y, 20, 40, 77, 4, [K.n, "#868e96"]), g.ci(x, y, 27, "none", NS, 2)]; }]
  ]);
  G("shp10", "Mười hình dạng và trạng thái còn đang tìm hoặc còn tranh cãi.", [
    ["Bong bóng: ³⁴Si", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(232,89,12,.45)", K.p, 2), g.ci(x, y, 10, "rgba(255,255,255,.75)", K.p, 1.2, 1)]; }],
    ["Ba α cùng một nhịp", function (x, y, g, K) { return [B.al(g, x, y - 13, 5), B.al(g, x - 16, y + 10, 5), B.al(g, x + 16, y + 10, 5), g.ci(x, y, 29, "none", K.Y, 1.6, 1)]; }],
    ["Chuỗi α thẳng", function (x, y, g, K) { return [[-28, 0, 28].map(function (d) { return B.al(g, x + d, y, 6); }), g.ln(x - 18, y, x - 10, y, K.M, 1.6), g.ln(x + 10, y, x + 18, y, K.M, 1.6)]; }],
    ["Efimov: ba thì\ndính, hai thì không", function (x, y, g, K) { return [B.n(g, x, y - 14, 7, ""), B.n(g, x - 17, y + 12, 7, ""), B.n(g, x + 17, y + 12, 7, ""), g.ci(x, y + 2, 27, "none", kq, 1.8, 1)]; }],
    ["Quầng khổng lồ", function (x, y, g, K) { return [g.ci(x, y, 28, "rgba(108,117,125,.16)", K.n, 1.4, 1), g.nuc(x, y, 5, 6, 3.6), [0, 1, 2, 3, 4, 5].map(function (i) { return B.n(g, x + 22 * Math.cos(i * 1.05), y + 22 * Math.sin(i * 1.05), 4, ""); })]; }],
    ["Dài gấp ba", function (x, y, g, K) { return g.el(x, y, 42, 14, "rgba(232,89,12,.25)", K.p, 2.2); }],
    ["Bốn mặt", function (x, y, g, K) { return g.pa("M" + x + " " + (y - 27) + "Q" + (x + 8) + " " + (y - 20) + " " + (x + 28) + " " + (y + 14) + "Q" + (x + 30) + " " + (y + 24) + " " + (x + 20) + " " + (y + 24) + "H" + (x - 20) + "Q" + (x - 30) + " " + (y + 24) + " " + (x - 28) + " " + (y + 14) + "Q" + (x - 8) + " " + (y - 20) + " " + x + " " + (y - 27) + "Z", "rgba(232,89,12,.25)", K.p, 2.2).concat(g.pa("M" + x + " " + (y - 24) + "L" + (x + 6) + " " + (y + 8) + "L" + (x - 24) + " " + (y + 20) + "M" + (x + 6) + " " + (y + 8) + "L" + (x + 25) + " " + (y + 20), 0, K.p, 1.3, 1)); }],
    ["Tay trái, tay phải", function (x, y, g, K) { return [g.em(x - 24, y + 10, "🤚", 28), g.ln(x, y - 24, x, y + 24, "#74c0fc", 3), '<g transform="translate(' + 2 * (x + 0) + ' 0) scale(-1 1)">' + g.em(x - 24, y + 10, "🤚", 28) + "</g>"]; }],
    ["Quả lê dò\nvi phạm CP", function (x, y, g, K) { return [g.pa("M" + (x - 32) + " " + y + "C" + (x - 32) + " " + (y - 13) + " " + (x - 12) + " " + (y - 11) + " " + (x + 2) + " " + (y - 18) + "C" + (x + 18) + " " + (y - 26) + " " + (x + 32) + " " + (y - 13) + " " + (x + 32) + " " + y + "C" + (x + 32) + " " + (y + 13) + " " + (x + 18) + " " + (y + 26) + " " + (x + 2) + " " + (y + 18) + "C" + (x - 12) + " " + (y + 11) + " " + (x - 32) + " " + (y + 13) + " " + (x - 32) + " " + y + "Z", "rgba(232,89,12,.25)", K.p, 2), g.t(x - 18, y + 5, "+", { b: 1, z: 15 }), g.t(x + 16, y + 5, "−", { b: 1, z: 15 })]; }],
    ["Màu ẩn: sáu quark\nchung túi", function (x, y, g, K) { return [g.ci(x, y, 28, "rgba(112,72,232,.12)", kq, 1.8), ["#e03131", "#2f9e44", "#1c7ed6", "#e03131", "#2f9e44", "#1c7ed6"].map(function (c, i) { return g.ball(x + 16 * Math.cos(i * PI / 3), y + 16 * Math.sin(i * PI / 3), 6, c); })]; }]
  ]);
  G("dec8", "Tám kiểu phân rã chưa ai thấy, hoặc thấy rồi mà chưa lặp lại được.", [
    ["Hai α cùng lúc", function (x, y, g, K) { return [B.blob(g, x, y, 14), g.ar(x - 15, y, x - 27, y, K.M, 1.6), g.ar(x + 15, y, x + 27, y, K.M, 1.6), B.al(g, x - 38, y, 5), B.al(g, x + 38, y, 5)]; }],
    ["Hai beta không\nneutrino", function (x, y, g, K) { return [B.blob(g, x - 26, y, 14), g.ar(x - 10, y - 4, x + 32, y - 18, K.e, 2.4), g.ar(x - 10, y + 4, x + 32, y + 18, K.e, 2.4), g.t(x + 24, y + 5, "0 ν", { b: 1, z: 12, c: K.R })]; }],
    ["Hai positron", function (x, y, g, K) { return [B.blob(g, x - 26, y, 14), g.ar(x - 10, y - 4, x + 28, y - 18, K.ep, 2.4), g.ar(x - 10, y + 4, x + 28, y + 18, K.ep, 2.4), g.t(x + 38, y - 14, "e⁺", { b: 1 }), g.t(x + 38, y + 24, "e⁺", { b: 1 })]; }],
    ["Bốn beta: ¹⁵⁰Nd", function (x, y, g, K) { return [B.blob(g, x - 24, y, 16, "Nd"), [-24, -8, 8, 24].map(function (d) { return g.ar(x - 5, y + d * .35, x + 36, y + d, K.e, 2.2); })]; }],
    ["¹⁸⁰ᵐTa", function (x, y, g, K) { return [g.ln(x - 40, y - 12, x - 4, y - 12, K.T, 3), g.ln(x + 4, y + 18, x + 40, y + 18, K.T, 3), g.ball(x - 24, y - 21, 7, K.p), g.ar(x - 4, y - 8, x + 16, y + 12, K.M, 1.8, 1), B.qm(g, x + 26, y - 4)]; }],
    ["“Bền” mà không\nbền: ²⁰⁴Pb", function (x, y, g, K) { return [B.blob(g, x - 20, y, 17, "Pb"), g.ar(x, y, x + 18, y, K.M, 1.8, 1), B.al(g, x + 32, y, 5)]; }],
    ["Electron rơi vào,\nhạt nhân bật lên", function (x, y, g, K) { return [g.ci(x + 10, y, 25, "none", K.M, 1.3, 1), B.blob(g, x + 10, y, 9), g.ball(x - 44, y - 20, 5, K.e), g.ar(x - 38, y - 18, x - 18, y - 11, K.e, 2), g.pa("M" + (x + 10) + " " + (y - 12) + "V" + (y - 20), 0, K.R, 2), g.head(x + 10, y - 23, -1.57, K.R, 8)]; }],
    ["Neutron biến mất", function (x, y, g, K) { return [g.nuc(x - 18, y, 5, 5, 6), g.ci(x + 24, y, 8, "none", K.n, 1.8, 1), B.qm(g, x + 24, y + 6, 14)]; }]
  ]);

  /* ================= Bài 24 – vật chất quark lạ ================= */
  F("sqmat", 140, "Giả thuyết vật chất lạ: thêm quark s vào u và d, có thêm chỗ thấp để xếp, nên tổng năng lượng có thể nhỏ hơn cả sắt.", function (g) {
    var K = g.K; function lv(x, n, c, l) { var o = [], i; for (i = 0; i < 4; i++) o.push(g.ln(x - 20, 82 - i * 18, x + 20, 82 - i * 18, K.L, 1.6)); for (i = 0; i < n; i++) o.push(g.ball(x + (i % 2 ? 9 : -9), 82 - Math.floor(i / 2) * 18 - 7, 6, c)); o.push(g.t(x, 100, l, { b: 1, z: 13 })); return o; }
    return [lv(38, 6, kq, "u"), lv(92, 6, "#ae3ec9", "d"), g.t(65, 122, "hai loại: xếp cao", { b: 1, z: 11.5 }), g.ar(130, 56, 164, 56, K.M, 2.4), lv(198, 4, kq, "u"), lv(250, 4, "#ae3ec9", "d"), lv(302, 4, ks, "s"), g.t(250, 122, "ba loại: xếp thấp hơn", { b: 1, z: 11.5, c: K.G }), g.t(170, 138, "", {})];
  });
  G("sqm13", "Mười ba vật thể có hạt lạ hoặc nhiều quark. ✘ là thứ đã tìm mà không thấy.", [
    ["Hạt H: uuddss", function (x, y, g, K) { return [g.ci(x, y, 28, "rgba(112,72,232,.12)", kq, 1.6), ["u", "u", "d", "d", "s", "s"].map(function (l, i) { return g.q(x + 17 * Math.cos(i * PI / 3), y + 17 * Math.sin(i * PI / 3), l, 7); })]; }],
    ["Kaon dính\nhai proton", function (x, y, g, K) { return [B.p(g, x - 17, y + 6, 10), B.p(g, x + 17, y + 6, 10), g.ball(x, y - 9, 9, ks, "K", { z: 11 })]; }],
    ["Hạt nhân có η", function (x, y, g, K) { return [g.nuc(x, y, 5, 5, 6.5), g.ball(x, y, 9, "#f59f00", "η", { z: 12 })]; }],
    ["Có quark duyên", function (x, y, g, K) { return [g.nuc(x, y, 5, 5, 6.5), g.ball(x, y, 10, "#c2255c", "Λc", { z: 11 })]; }],
    ["J/ψ dính\nhạt nhân", function (x, y, g, K) { return [g.nuc(x - 16, y, 4, 5, 6), g.co(x + 2, y, x + 22, y, "#f59f00", 3), g.ball(x + 33, y, 10, "#c2255c", "J/ψ", { z: 11 })]; }],
    ["nnΛ", function (x, y, g, K) { return [B.n(g, x - 13, y + 7, 10), B.n(g, x + 13, y + 7, 10), g.ball(x, y - 12, 10, "#ae3ec9", "Λ")]; }, "n"],
    ["d*(2380)", function (x, y, g, K) { return [g.ln(x - 44, y + 22, x + 44, y + 22, K.M, 1.4), g.cv(function (u) { return y + 18 - 38 * Math.exp(-Math.pow((u - x) / 9, 2)); }, x - 42, x + 42, K.R, 2.6)]; }],
    ["Vật chất lạ\nbền nhất?", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(12,133,153,.14)", ks, 1.8), dots(g, x, y, 21, 36, 51, 3, [kq, "#ae3ec9", ks])]; }],
    ["Strangelet", function (x, y, g, K) { return [g.ci(x, y, 14, "rgba(12,133,153,.2)", ks, 1.8), dots(g, x, y, 10, 9, 23, 2.6, [kq, "#ae3ec9", ks]), g.em(x + 32, y + 12, "🔍", 22)]; }, "n"],
    ["Vật chất u – d", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(112,72,232,.14)", kq, 1.8), dots(g, x, y, 21, 36, 81, 3, [kq, "#ae3ec9"])]; }],
    ["Phản lithium-6", function (x, y, g, K) { return [0, 1, 2, 3, 4, 5].map(function (i) { return g.ci(x + [-16, 0, 16, -8, 8, 0][i], y + [-6, -6, -6, 7, 7, 18][i], 8, "rgba(224,49,49,.14)", i % 2 ? K.M : K.R, 1.8, "3 2"); }); }],
    ["Phản hyperheli-4:\n3,5σ", function (x, y, g, K) { return [[-8, 8].map(function (d) { return g.ci(x + d - 14, y - 7, 8, "rgba(224,49,49,.14)", K.R, 1.8, "3 2"); }), g.ci(x - 22, y + 8, 8, "none", K.M, 1.8, "3 2"), g.ci(x - 6, y + 8, 8, "rgba(174,62,201,.2)", "#ae3ec9", 1.8, "3 2"), g.t(x + 30, y + 5, "3,5σ", { b: 1, z: 12, c: K.Y })]; }],
    ["Phản heli từ\nvũ trụ?", function (x, y, g, K) { return [g.em(x + 20, y + 14, "🛰️", 28), g.ar(x - 44, y - 22, x - 2, y - 2, K.R, 2.2, 1), g.ci(x - 34, y + 8, 8, "rgba(224,49,49,.14)", K.R, 1.8, "3 2"), g.t(x - 34, y + 12, "He", { z: 11, b: 1 })]; }]
  ]);
  F("phase", 186, "Bản đồ trạng thái của vật chất hạt nhân. Đường đậm và điểm tới hạn vẫn là dự đoán.", function (g) {
    var K = g.K; return [g.ar(36, 150, 334, 150, K.M, 1.6), g.ar(36, 150, 36, 8, K.M, 1.6), g.t(42, 14, "nóng hơn", { a: "s", z: 11, c: K.M }), g.t(334, 167, "đặc hơn →", { a: "e", z: 11, c: K.M }), g.pa("M36 60Q120 60 158 76L158 150H36Z", "rgba(28,126,214,.12)"), g.pa("M36 60Q110 60 158 76", 0, K.A, 2.4, 1), g.pa("M158 76Q222 100 248 150", 0, K.T, 3), g.ball(158, 76, 6, K.R), g.t(166, 68, "điểm tới hạn?", { a: "s", b: 1, z: 11.5, c: K.R }), g.t(200, 32, "plasma quark – gluon", { b: 1, z: 13, c: "#d9480f" }), g.t(104, 106, "hạt thường\n(hadron)", { b: 1, z: 12, c: K.A }), g.ball(184, 150, 5, K.p), g.t(184, 168, "hạt nhân", { z: 11, b: 1 }), ns(g, 226, 142, 7), g.t(292, 112, "siêu dẫn\nmàu?", { b: 1, z: 12, c: kq }), g.ar(48, 26, 48, 54, K.R, 2.2), g.t(56, 44, "Vụ Nổ Lớn", { a: "s", z: 11, b: 1 }), g.t(226, 183, "chấm lam: lõi sao neutron", { z: 11, c: NS }), g.pa("M226 172V152", 0, "none")];
  });
  G("dns12", "Mười hai ý tưởng về vật chất cực đặc và cực nóng.", [
    ["Lõi gồm gì?", function (x, y, g, K) { return [ns(g, x, y, 26), g.ci(x, y, 12, "#1b2a6b"), g.t(x, y + 6, "?", { b: 1, z: 17, c: "#ffd43b" })]; }],
    ["Bí ẩn hyperon", function (x, y, g, K) { return [ns(g, x - 18, y, 18), g.ball(x - 18, y, 8, "#ae3ec9", "Λ", { z: 11 }), g.t(x + 26, y - 2, "mềm đi\nmà vẫn nặng", { z: 11, b: 1 }).replace(/mà vẫn nặng/, "mà nặng?")]; }],
    ["Mì hạt nhân", function (x, y, g, K) { return [[[-38, -12], [-28, 4], [-42, 12]].map(function (p) { return g.ci(x + p[0], y + p[1], 5, K.p); }), [-14, -5, 4].map(function (d) { return g.ln(x - 14, y + d * 1.8 + 6, x + 10, y + d * 1.8 + 6, K.p, 4); }), [22, 32, 42].map(function (d) { return g.ln(x + d, y - 20, x + d, y + 20, K.p, 5); })]; }],
    ["Neutron siêu chảy", function (x, y, g, K) { return [g.ln(x - 44, y - 14, x - 6, y + 4, K.A, 2.6), g.ln(x - 6, y + 4, x - 6, y - 12, K.R, 2.6), g.ln(x - 6, y - 12, x + 40, y + 10, K.A, 2.6), g.t(x + 24, y - 14, "vấp!", { b: 1, z: 11.5, c: K.R })]; }],
    ["Sao quark", function (x, y, g, K) { return [g.ci(x, y, 24, "rgba(12,133,153,.2)", ks, 2), dots(g, x, y, 19, 34, 19, 3, [kq, "#ae3ec9", ks])]; }],
    ["Sao lai", function (x, y, g, K) { return [ns(g, x, y, 27), g.ci(x, y, 15, "#ffd8a8"), dots(g, x, y, 12, 14, 29, 2.6, [kq, "#ae3ec9", ks])]; }],
    ["Siêu dẫn màu", function (x, y, g, K) { return [[-26, 0, 26].map(function (d, i) { return [g.ball(x + d - 6, y, 6, ["#e03131", "#2f9e44", "#1c7ed6"][i]), g.ball(x + d + 6, y, 6, ["#2f9e44", "#1c7ed6", "#e03131"][i])]; }), g.ar(x - 38, y + 18, x + 40, y + 18, K.M, 2)]; }],
    ["Ngưng tụ pion,\nkaon", function (x, y, g, K) { return [ns(g, x, y, 27), [[-9, -7], [9, -7], [0, 9]].map(function (p, i) { return g.ball(x + p[0], y + p[1], 8, i === 2 ? ks : kq, i === 2 ? "K" : "π", { z: 11 }); })]; }],
    ["Quarkyonic", function (x, y, g, K) { return [g.ci(x, y, 27, "rgba(28,126,214,.16)", K.A, 1.6), g.ci(x, y, 16, "rgba(245,159,0,.3)", "#f59f00", 1.4), dots(g, x, y, 12, 14, 63, 2.6, [kq, "#ae3ec9"]), [0, 1, 2, 3, 4, 5].map(function (i) { return B.n(g, x + 22 * Math.cos(i * 1.05), y + 22 * Math.sin(i * 1.05), 4, ""); })]; }],
    ["Điểm tới hạn QCD", function (x, y, g, K) { return [g.pa("M" + (x - 40) + " " + (y - 14) + "Q" + (x - 12) + " " + (y - 12) + " " + x + " " + (y - 4), 0, K.A, 2.2, 1), g.pa("M" + x + " " + (y - 4) + "Q" + (x + 26) + " " + (y + 8) + " " + (x + 34) + " " + (y + 26), 0, K.T, 3), g.ball(x, y - 4, 6, K.R), B.qm(g, x + 14, y - 10, 15)]; }],
    ["Hiệu ứng từ chiral", function (x, y, g, K) { return [g.ci(x, y, 17, "rgba(245,159,0,.35)", "#f59f00", 1.6), g.ar(x, y + 28, x, y - 28, K.A, 2.4), g.t(x + 28, y - 10, "+", { b: 1, z: 16, c: K.R }), g.t(x + 28, y + 18, "−", { b: 1, z: 16, c: K.e })]; }],
    ["Giọt plasma nhỏ?", function (x, y, g, K) { return [B.p(g, x - 42, y, 6, ""), g.ar(x - 34, y, x - 24, y, K.M, 1.6), g.ci(x, y, 13, "rgba(245,159,0,.4)", "#f59f00", 1.6), dots(g, x, y, 9, 8, 39, 2.2, [kq, "#ae3ec9"]), g.ar(x + 14, y, x + 40, y, K.R, 2.4), g.ar(x + 8, y - 11, x + 22, y - 25, K.R, 1.6), g.ar(x + 8, y + 11, x + 22, y + 25, K.R, 1.6)]; }]
  ]);

  /* ================= Bài 25 – luật đang thử, công nghệ ================= */
  F("okloc", 124, "Oklo như một chiếc đồng hồ ghi luật tự nhiên: tỉ lệ samari để lại 2 tỉ năm trước khớp với luật của hôm nay.", function (g) {
    var K = g.K; return [g.em(50, 56, "🪨", 40), g.t(50, 82, "Oklo, 2 tỉ năm trước", { b: 1, z: 11 }).replace('x="50"', 'x="62"'), g.em(286, 56, "🔬", 38), g.t(286, 82, "phòng thí nghiệm nay", { b: 1, z: 11 }).replace('x="286"', 'x="272"'), g.t(170, 54, "=", { b: 1, z: 34, c: K.G }), g.t(170, 18, "hằng số cấu trúc tinh tế", { z: 11.5, c: K.M }), g.t(170, 112, "nếu có thay đổi thì cực nhỏ", { b: 1, z: 12.5, c: K.G })];
  });
  G("law6", "Sáu luật đang được thử bằng hạt nhân. ✘: đã tìm mà không thấy.", [
    ["Hằng số thay đổi\ntheo thời gian?", function (x, y, g, K) { return [g.ln(x - 42, y, x + 42, y, K.G, 3), g.pa("M" + (x - 42) + " " + (y + 14) + "L" + (x + 42) + " " + (y - 18), 0, K.R, 2, 1)]; }, "n"],
    ["Đồng hồ hạt nhân\ndò vật chất tối", function (x, y, g, K) { return [g.em(x + 18, y + 12, "⏱️", 32), B.pack(g, x - 28, y, 20, 14, kq, 7)]; }],
    ["Proton trong\nhạt nhân rã?", function (x, y, g, K) { return [g.nuc(x - 14, y, 5, 5, 6), g.ar(x + 8, y - 4, x + 38, y - 18, K.ep, 2, 1), g.wv(x + 8, y + 5, x + 40, y + 16, K.Y, 3, 8, { h: 1 })]; }],
    ["Hạt nhân lệch\nđiện: EDM", function (x, y, g, K) { return [g.ci(x, y, 24, "rgba(232,89,12,.14)", K.p, 1.8), g.t(x, y - 8, "+", { b: 1, z: 17, c: K.R }), g.t(x, y + 19, "−", { b: 1, z: 17, c: K.e }), g.ar(x + 34, y + 18, x + 34, y - 20, K.Y, 2)]; }],
    ["Hạt X17", function (x, y, g, K) { return [B.blob(g, x - 34, y, 12, "Be"), g.ln(x - 21, y, x + 2, y, K.Y, 2.4, 1), g.t(x - 10, y - 7, "X?", { b: 1, z: 11 }), g.ar(x + 3, y, x + 38, y - 20, K.e, 2.2), g.ar(x + 3, y, x + 38, y + 20, K.ep, 2.2)]; }],
    ["Liều thấp có hại\ntới đâu?", function (x, y, g, K) { return [g.ln(x - 42, y + 22, x + 42, y + 22, K.M, 1.4), g.ln(x + 2, y + 2, x + 38, y - 22, K.R, 2.8), g.ln(x - 40, y + 22, x + 2, y + 2, K.R, 2, 1), B.qm(g, x - 20, y, 16)]; }]
  ]);
  G("tec8", "Tám công nghệ hạt nhân chưa thành. ✘: đã rõ là không có lãi với cách hiện nay.", [
    ["Điện nhiệt hạch", function (x, y, g, K) { return [B.sun(g, x - 26, y, 12), g.ar(x - 4, y, x + 14, y, K.M, 2, 1), g.em(x + 30, y + 9, "💡", 25)]; }],
    ["Tự tạo tritium", function (x, y, g, K) { return [B.n(g, x - 42, y, 6, ""), g.ar(x - 34, y, x - 20, y, K.M, 1.8), g.bx(x - 17, y - 22, 24, 44, "Li", { b: 1, z: 13 }), g.ar(x + 9, y, x + 20, y, K.M, 1.8), B.p(g, x + 34, y - 8, 7), B.n(g, x + 27, y + 5, 7), B.n(g, x + 41, y + 5, 7)]; }],
    ["p + ¹¹B", function (x, y, g, K) { return [B.p(g, x - 44, y, 6), g.t(x - 32, y + 5, "+", { b: 1 }), g.nuc(x - 10, y, 5, 6, 3.8), g.ar(x + 7, y, x + 18, y, K.M, 1.6), [-18, 0, 18].map(function (d) { return B.al(g, x + 33, y + d, 4); })]; }],
    ["Nhờ muon", function (x, y, g, K) { return [g.el(x, y, 28, 15, "rgba(112,72,232,.16)", kq, 1.8, 1), g.ball(x - 8, y, 7, K.p, "D", { z: 11 }), g.ball(x + 8, y, 7, K.p, "T", { z: 11 })]; }, "n"],
    ["Trong lưới\nkim loại", function (x, y, g, K) { return [[0, 1, 2, 3].map(function (i) { return [0, 1, 2].map(function (j) { return g.ball(x - 27 + i * 18, y - 18 + j * 18, 6, "#adb5bd"); }); }), [[-18, -9], [0, 9], [18, -9]].map(function (p) { return g.ball(x + p[0], y + p[1], 3.6, K.p); }), g.ar(x - 48, y + 26, x - 32, y + 24, K.R, 1.8)]; }],
    ["Laser gamma", function (x, y, g, K) { return [[-10, 0, 10].map(function (d) { return g.wv(x - 16, y + d, x + 44, y + d, K.Y, 3, 9, { h: 1 }); }), g.bx(x - 44, y - 17, 26, 34, "", { f: "#495057", s: "none", r: 4 })]; }],
    ["Pin đồng phân", function (x, y, g, K) { return [g.em(x - 18, y + 12, "🔋", 30), g.ln(x + 8, y - 14, x + 40, y - 14, K.R, 2.8), g.ln(x + 8, y + 16, x + 40, y + 16, K.T, 2.8), g.ar(x + 24, y - 10, x + 24, y + 12, K.Y, 2, 1)]; }],
    ["Đốt rác hạt nhân", function (x, y, g, K) { return [g.em(x - 30, y + 11, "☢️", 26), g.t(x + 16, y - 2, "vạn năm →\nvài trăm", { z: 11, b: 1 })]; }]
  ]);
  F("qprof", 126, "Khi báo viết “đã có lãi”, hỏi ngay: lãi so với cái gì? Ba vạch đích rất khác nhau.", function (g) {
    var K = g.K; return [g.ar(14, 66, 330, 66, K.M, 2.4), [[92, "hơn laser\nchiếu vào", "đã qua ✔", K.G], [196, "hơn điện\ncấp cho máy", "chưa", K.Y], [292, "hơn tiền\nxây nhà máy", "chưa", K.R]].map(function (a) { return [g.ln(a[0], 48, a[0], 82, a[3], 4), g.t(a[0], 24, a[1], { b: 1, z: 11.5 }), g.t(a[0], 100, a[2], { b: 1, z: 12.5, c: a[3] })]; }), g.t(38, 58, "xuất phát", { z: 11, c: K.M }), g.t(170, 122, "", {})];
  });

  /* ================= Bài 26 – đã thay thế, không lặp lại ================= */
  G("his6", "Sáu ý tưởng cũ và cái đã thay chúng.", [
    ["Bánh pudding mận", function (x, y, g, K) { return [g.ci(x, y, 26, "rgba(232,89,12,.25)", K.p, 1.8), [[-10, -9], [9, -12], [0, 4], [-13, 10], [13, 9]].map(function (p) { return g.ball(x + p[0], y + p[1], 4.4, K.e); })]; }, "n"],
    ["Electron nằm\ntrong hạt nhân", function (x, y, g, K) { return [g.nuc(x, y, 7, 5, 6.4), [[-7, -5], [8, 6]].map(function (p) { return g.ball(x + p[0], y + p[1], 5, K.e); })]; }, "n"],
    ["Mọi thứ ghép\ntừ hydrogen", function (x, y, g, K) { return [[-40, -28, -16].map(function (d) { return g.ball(x + d, y, 6, K.p, "H", { z: 11 }).replace(/<text[^>]*>H<\/text>/, ""); }), g.ar(x - 6, y, x + 10, y, K.M, 1.8), g.nuc(x + 30, y, 6, 6, 4.6)]; }, "n"],
    ["Năng lượng\nmất đi thật", function (x, y, g, K) { return [B.blob(g, x - 28, y, 12), g.ar(x - 14, y - 4, x + 16, y - 16, K.e, 2.2), g.ar(x - 14, y + 4, x + 16, y + 16, K.nu, 2, 1), g.t(x + 32, y + 22, "ν ✔", { b: 1, z: 11.5, c: K.G })]; }, "n"],
    ["Nguyên tố là\nbất biến", function (x, y, g, K) { return [g.ball(x - 28, y, 13, K.G, "U", { z: 13 }), g.ar(x - 12, y, x + 10, y, K.M, 2), g.ball(x + 26, y, 12, K.A, "Th", { z: 12 })]; }, "n"],
    ["Mặt Trời nóng\nnhờ co lại", function (x, y, g, K) { return [B.sun(g, x, y, 11), g.ci(x, y, 26, "none", K.M, 1.4, 1), [0, 1, 2, 3].map(function (i) { var a = i * PI / 2 + .78; return g.ar(x + 38 * Math.cos(a), y + 28 * Math.sin(a), x + 24 * Math.cos(a), y + 19 * Math.sin(a), K.M, 1.8); })]; }, "n"]
  ]);
  G("cla10", "Mười tuyên bố không ai lặp lại được.", [
    ["Nhiệt hạch lạnh", function (x, y, g, K) { return [g.pa("M" + (x - 18) + " " + (y - 22) + "V" + (y + 22) + "H" + (x + 18) + "V" + (y - 22), 0, K.M, 2), g.bx(x - 17, y - 8, 34, 29, "", { f: "#74c0fc", o: .5, s: "none", r: 1 }), g.ln(x - 7, y - 26, x - 7, y + 14, "#495057", 4), g.ln(x + 7, y - 26, x + 7, y + 14, "#adb5bd", 4)]; }, "n"],
    ["Trong bọt khí", function (x, y, g, K) { return [[[-22, 6, 8], [0, -4, 13], [24, 8, 6], [18, -16, 5]].map(function (p) { return g.ci(x + p[0], y + p[1], p[2], "rgba(116,192,252,.25)", "#339af0", 1.6); })]; }, "n"],
    ["Nguyên tố 118\nnăm 1999", function (x, y, g, K) { return [g.bx(x - 20, y - 22, 40, 44, "", { r: 5 }), g.t(x, y - 6, "118", { z: 11.5, c: K.M }), g.t(x, y + 13, "?", { b: 1, z: 18 })]; }, "n"],
    ["Nguyên tố 122\ntrong quặng", function (x, y, g, K) { return [g.em(x - 14, y + 13, "🪨", 34), g.t(x + 26, y + 5, "122?", { b: 1, z: 12 })]; }, "n"],
    ["Masurium,\nflorentium…", function (x, y, g, K) { return [["43", -30], ["85", 0], ["61", 30]].map(function (a) { return g.bx(x + a[1] - 13, y - 15, 26, 30, a[0], { b: 1, z: 13 }); }); }, "n"],
    ["Kích nổ hafni", function (x, y, g, K) { return [g.wv(x - 46, y, x - 18, y, K.Y, 4, 7, { h: 1 }), g.ball(x, y, 13, K.G, "Hf", { z: 12 }), g.pa("M" + (x + 16) + " " + (y - 8) + "l10 -8M" + (x + 18) + " " + y + "h14M" + (x + 16) + " " + (y + 8) + "l10 8", 0, K.M, 2, 1)]; }, "n"],
    ["Tia N", function (x, y, g, K) { return [g.em(x - 22, y + 11, "👁️", 28), g.wv(x + 2, y, x + 42, y, K.M, 4, 9), g.t(x + 22, y - 12, "N?", { b: 1 })]; }, "n"],
    ["Rã theo khoảng\ncách Mặt Trời", function (x, y, g, K) { return [B.sun(g, x - 6, y, 8), g.el(x, y, 38, 22, "none", K.M, 1.3, 1), g.ball(x + 38, y, 5, K.A)]; }, "n"],
    ["Nhịp lạ 7 giây", function (x, y, g, K) { return [g.ln(x - 42, y + 24, x + 42, y + 24, K.M, 1.4), g.cv(function (u) { var t = (u - x + 42) / 84; return y + 18 - 38 * Math.exp(-t * 2.2) * (1 + .22 * Math.sin(t * 25)); }, x - 41, x + 42, K.R, 2.2)]; }, "n"],
    ["Gà tự đổi\nnguyên tố", function (x, y, g, K) { return [g.em(x - 22, y + 11, "🐔", 28), g.t(x + 20, y + 5, "K → Ca?", { b: 1, z: 11.5 })]; }, "n"]
  ]);
  F("d2025", 142, "Thí nghiệm Canada 2025: bắn ion vào palladium. Nạp thêm deuterium bằng điện hoá thì có thêm khoảng 15 % phản ứng, nhưng vẫn lỗ năng lượng rất xa.", function (g) {
    var K = g.K; return [g.ball(18, 48, 7, K.p, "D", { z: 11 }), g.ar(30, 48, 74, 48, K.R, 3), [0, 1, 2].map(function (i) { return [0, 1, 2].map(function (j) { return g.ball(94 + i * 22, 24 + j * 22, 9, "#adb5bd"); }); }), [[105, 35], [127, 35], [105, 57], [127, 57]].map(function (p) { return g.ball(p[0], p[1], 4, K.p); }), g.t(116, 98, "palladium chứa D", { b: 1, z: 11.5 }), g.ln(182, 8, 182, 110, K.L, 1.4), [["thường", 60, K.A, 0], ["nạp thêm", 69, K.G, 1]].map(function (a) { var x = 198 + a[3] * 56; return [g.bx(x, 82 - a[1], 36, a[1], "", { f: a[2], s: "none", r: 3 }), g.t(x + 18, 98, a[0], { z: 11.5, b: 1 })]; }), g.t(314, 34, "+15 %", { b: 1, z: 12, c: K.G, a: "m" }), g.t(170, 134, "nhiệt hạch bình thường, không phải “lạnh”", { b: 1, z: 12 })];
  });
  F("check4", 190, "Bốn câu hỏi để thử một tuyên bố lớn.", function (g) {
    var K = g.K; return [["👥", "Nhóm khác có làm lại được không?"], ["⚖️", "Đủ nhạy, có đối chứng không?"], ["📂", "Dữ liệu gốc có mở không?"], ["📈", "Thêm dữ liệu thì mạnh lên hay yếu đi?"]].map(function (a, i) { var y = 3 + i * 47; return [g.bx(3, y, 334, 40, "", { r: 10 }), g.em(26, y + 28, a[0], 21), g.t(50, y + 25, a[1], { a: "s", b: 1, z: 13 })]; });
  });

  /* ================= Bài 27 – tổng kết 2B ================= */
  F("map2b", 158, "Lớp 2B trên một hình: những chỗ còn trống trên bản đồ hạt nhân.", function (g) {
    var K = g.K; return [g.ar(30, 138, 334, 138, K.M, 1.5), g.ar(30, 138, 30, 6, K.M, 1.5), g.pa("M34 134Q120 88 226 50", 0, K.T, 7), g.pa("M34 134Q110 78 214 34L236 62Q140 104 52 138Z", "rgba(28,126,214,.14)"), g.t(120, 78, "đã biết", { b: 1, z: 12, a: "e" }), g.el(296, 24, 28, 14, "#ffe066", "#e8a500", 1.6), g.t(296, 29, "đảo bền?", { b: 1, z: 11, c: "#5c4300" }), g.pa("M56 138Q150 116 262 84", 0, K.R, 2, 1), g.t(258, 126, "mép neutron ở đâu?", { b: 1, z: 11.5, c: K.R }), g.t(98, 34, "bên trong nucleon?", { b: 1, z: 11.5, c: kq }), B.n(g, 52, 128, 0, "").replace(/.*/, ""), g.t(334, 154, "số neutron →", { a: "e", z: 11, c: K.M }), g.t(36, 14, "số proton", { a: "s", z: 11, c: K.M }), g.t(92, 154, "bốn neutron?", { b: 1, z: 11.5, c: K.Y }), ns(g, 318, 78, 12), g.t(318, 104, "", {}), g.t(300, 62, "lõi sao?", { b: 1, z: 11, c: NS, a: "m" })];
  });
})();
