/* Widget cho lộ trình lớp 3–8: spec (vạch phổ), tl (dòng thời gian), star (đời sao theo khối lượng),
 * codon (DNA → protein), planets (tám hành tinh), depth (từ tâm Trái Đất lên tới vũ trụ). */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L, g = Chem.figG, K = g.K;
  function dec(s) { return Chem.isEN() ? String(s) : String(s).replace(/\./g, ","); }
  function cell(a, b) { return "<div><small>" + a + "</small><b>" + b + "</b></div>"; }
  function svg(H, a, lab) { var f = function (x) { return Array.isArray(x) ? x.map(f).join("") : x == null ? "" : x; }; return '<svg viewBox="0 0 340 ' + H + '" style="width:100%;display:block" role="img" aria-label="' + lab + '">' + f(a) + "</svg>"; }
  function big(x) { return x >= 1e15 ? ui.sci(x, 2) : Math.round(+x.toPrecision(3)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, Chem.isEN() ? "," : "\u202f"); }

  /* ---------- Vạch phổ ---------- */
  function rgb(l) { // bước sóng nm → màu gần đúng
    var r = 0, gr = 0, b = 0, f = 1;
    if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { gr = (l - 440) / 50; b = 1; } else if (l < 510) { gr = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; gr = 1; } else if (l < 645) { r = 1; gr = (645 - l) / 65; } else r = 1;
    if (l < 420) f = .35 + .65 * (l - 380) / 40; else if (l > 700) f = .35 + .65 * (780 - l) / 80;
    return "rgb(" + [r, gr, b].map(function (c) { return Math.round(255 * Math.pow(Math.max(0, Math.min(1, c)) * Math.max(.2, f), .8)); }).join(",") + ")";
  }
  var SP = { H: ["hydrogen", [656.3, 486.1, 434.0, 410.2]], He: ["helium", [447.1, 471.3, 492.2, 501.6, 587.6, 667.8, 706.5]], Li: ["lithium", [460.3, 610.4, 670.8]], Na: ["sodium", [498.3, 568.8, 589.0, 589.6, 615.4]], K: ["potassium", [404.4, 766.5, 769.9]], Cs: ["caesium", [455.5, 459.3]], Ne: ["neon", [540.1, 585.2, 588.2, 603.0, 607.4, 616.4, 621.7, 626.6, 633.4, 638.3, 640.2, 650.7, 659.9, 692.9, 703.2]], Hg: [LT("thuỷ ngân (mercury)", "mercury"), [404.7, 435.8, 546.1, 577.0, 579.1]] };
  W.spec = function (el, p) {
    var cur = p.el || "H", ab = false, box = h("div"), info = h("p.hint");
    el.appendChild(h("div.wt", { html: LT("🌈 Mã vạch ánh sáng của nguyên tố", "🌈 The light barcode of an element") }));
    el.appendChild(ui.seg(Object.keys(SP).map(function (k) { return [k, k]; }), cur, function (k) { cur = k; draw(); }));
    el.appendChild(box); el.appendChild(ui.seg([["e", LT("Phát xạ", "Emission")], ["a", LT("Hấp thụ", "Absorption")]], "e", function (v) { ab = v === "a"; draw(); })); el.appendChild(info);
    function X(l) { return 10 + (l - 390) / 390 * 320; }
    function draw() {
      var s = SP[cur], o = [g.bx(4, 4, 332, 74, "", { f: "#0b0d12", s: "#0b0d12" })], l;
      if (ab) for (l = 392; l < 780; l += 2) o.push('<rect x="' + X(l).toFixed(1) + '" y="12" width="2.2" height="58" fill="' + rgb(l) + '"/>');
      s[1].forEach(function (v) { o.push('<rect x="' + (X(v) - 1).toFixed(1) + '" y="12" width="' + (ab ? 2.4 : 2.2) + '" height="58" fill="' + (ab ? "#000" : rgb(v)) + '"/>'); });
      for (l = 400; l <= 750; l += 50) o.push(g.t(X(l), 94, l, { z: 11, c: K.M }));
      box.innerHTML = svg(100, o, "phổ " + cur);
      info.innerHTML = "<b>" + cur + " · " + s[0] + "</b>: " + s[1].map(function (v) { return dec(v.toFixed(1)); }).join(" · ") + " nm" + LT(". Vạch nằm ở cùng chỗ dù phát ra hay hấp thụ.", ". Lines sit at the same place in emission and absorption.");
    }
    draw();
  };

  /* ---------- Dòng thời gian ---------- */
  var TL = Chem.TL = Chem.TL || {}; // nạp từ các tệp bài: Chem.TL.earth = {t: tiêu đề, day: tổng triệu năm (nếu đổi ra 24 giờ), e: [[thời điểm, nhãn thời gian, emoji, tên, mô tả]…]}
  W.tl = function (el, p) {
    var D = TL[p.k], i = p.at || 0, box = h("div"), card = h("div.callout.key");
    el.appendChild(h("div.wt", { html: D.t })); el.appendChild(box);
    var sl = ui.slider(LT("Kéo để đi theo thời gian", "Drag through time"), 0, D.e.length - 1, 1, i, function (v) { i = +v; draw(); }, function (v) { return (+v + 1) + "/" + D.e.length; });
    el.appendChild(sl); el.appendChild(card);
    function draw() {
      var n = D.e.length, X = D.day ? function (j) { return 12 + (1 - D.e[j][0] / D.day) * 316; } : function (j) { return 12 + j / (n - 1) * 316; };
      var o = [g.ln(12, 34, 328, 34, K.L, 5), g.ln(12, 34, X(i), 34, K.A, 5)];
      D.e.forEach(function (e, j) { o.push(g.ci(X(j), 34, j === i ? 7 : 3.6, j <= i ? K.A : K.M)); });
      o.push(g.em(Math.max(16, Math.min(324, X(i))), 21, D.e[i][2], 19)); if (D.day) o.push(g.t(12, 58, "0 giờ", { a: "s", z: 11, c: K.M }), g.t(328, 58, "24 giờ", { a: "e", z: 11, c: K.M }));
      box.innerHTML = svg(D.day ? 62 : 46, o, "dòng thời gian");
      var e = D.e[i], c = ""; if (D.day) { var s = Math.round((1 - e[0] / D.day) * 86400), H = Math.floor(s / 3600), M = Math.floor(s % 3600 / 60), S = s % 60; c = " · 🕛 " + [H, M, S].map(function (v) { return ("0" + v).slice(-2); }).join(":"); }
      card.innerHTML = "<b>" + e[2] + " " + e[3] + "</b><small>" + e[1] + c + "</small><br>" + e[4];
    }
    draw();
  };

  /* ---------- Đời sao ---------- */
  W.star = function (el, p) {
    var lm = Math.log10(p.m || 1), box = h("div"), ro = h("div.readout"), txt = h("p.hint");
    el.appendChild(h("div.wt", { html: LT("⭐ Khối lượng quyết định cả đời một ngôi sao", "⭐ Mass decides a star's whole life") })); el.appendChild(box);
    el.appendChild(ui.slider(LT("Khối lượng (Mặt Trời = 1)", "Mass (Sun = 1)"), -1.4, 1.7, .02, lm, function (v) { lm = +v; draw(); }, function (v) { var m = Math.pow(10, v); return dec(m < 10 ? m.toFixed(2) : m.toFixed(0)); }));
    el.appendChild(ro); el.appendChild(txt);
    function draw() {
      var m = Math.pow(10, lm), bd = m < .08, L = bd ? 1e-5 : m < .43 ? .23 * Math.pow(m, 2.3) : m < 2 ? Math.pow(m, 4) : m < 55 ? 1.4 * Math.pow(m, 3.5) : 32000 * m, R = bd ? .1 : m < 1 ? Math.pow(m, .85) : Math.pow(m, .57), T = 5772 * Math.pow(L, .25) / Math.sqrt(R); if (bd) T = 1500;
      var life = 1e10 * m / L, col = T < 3700 ? "#ff6b4a" : T < 5200 ? "#ffa94d" : T < 6000 ? "#ffd43b" : T < 7500 ? "#fff3bf" : T < 10000 ? "#dbe4ff" : "#91a7ff";
      var end = bd ? LT("không đủ nóng để đốt hydrogen: sao lùn nâu, nguội dần mãi", "too cool to burn hydrogen: a brown dwarf") : m < .5 ? LT("co lại thành sao lùn trắng helium", "helium white dwarf") : m < 8 ? LT("sao khổng lồ đỏ → thổi vỏ thành tinh vân → sao lùn trắng", "red giant → planetary nebula → white dwarf") : m < 20 ? LT("siêu khổng lồ → siêu tân tinh → sao neutron", "supergiant → supernova → neutron star") : LT("siêu khổng lồ → sụp đổ → thường thành lỗ đen", "supergiant → collapse → usually a black hole");
      var o = [g.bx(4, 4, 332, 150, "", { f: "#0b0d12", s: "#0b0d12" })], r = Math.max(5, Math.min(58, 14 * Math.pow(R, .75))); o.push(g.ci(84, 79, r * 1.35, col, 0, 0, 0, .18), g.ci(84, 79, r, col), g.ci(84, 79, 14, "none", "#868e96", 1, 1), g.t(84, 148, "vòng đứt = cỡ Mặt Trời", { z: 11, c: "#adb5bd" }));
      var X = function (t) { return 320 - (Math.log10(Math.max(1400, t)) - 3.14) / 1.5 * 140; }, Y = function (l) { return 128 - (Math.log10(l) + 5) / 11.2 * 108; }, k, s = "";
      for (k = -1.09; k <= 1.7; k += .05) { var mm = Math.pow(10, k), l2 = mm < .43 ? .23 * Math.pow(mm, 2.3) : mm < 2 ? Math.pow(mm, 4) : 1.4 * Math.pow(mm, 3.5), r2 = mm < 1 ? Math.pow(mm, .85) : Math.pow(mm, .57); s += (s ? "L" : "M") + X(5772 * Math.pow(l2, .25) / Math.sqrt(r2)).toFixed(1) + " " + Y(l2).toFixed(1); }
      o.push(g.pa(s, 0, "#495057", 7), g.ci(X(T), Y(L), 6, col, "#fff", 1.5), g.t(178, 20, "sáng ↑", { a: "s", z: 11, c: "#adb5bd" }), g.t(250, 146, "← nóng · nguội →", { z: 11, c: "#adb5bd" }));
      box.innerHTML = svg(158, o, "sao");
      ro.innerHTML = cell(LT("Bề mặt", "Surface"), big(T) + " K") + cell(LT("Độ sáng", "Luminosity"), (bd ? "≈ 0" : dec(L < 1 ? L.toPrecision(2) : big(L))) + " ☉") + cell(LT("Sống", "Lifetime"), bd ? "—" : life > 1e12 ? LT("nghìn tỉ năm", "trillions of yr") : life > 1e9 ? dec((life / 1e9).toPrecision(2)) + LT(" tỉ năm", " Gyr") : dec(+(life / 1e6).toPrecision(2)) + LT(" triệu năm", " Myr"));
      txt.innerHTML = "<b>" + LT("Kết thúc", "Ending") + ":</b> " + end + ". " + LT("Số liệu ước lượng theo quy luật khối lượng – độ sáng.", "Estimates from the mass–luminosity relation.");
    }
    draw();
  };

  /* ---------- DNA → protein ---------- */
  var AA = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", N4 = "UCAG";
  var AN = { F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly", "*": "STOP" };
  W.codon = function (el, p) {
    var S0 = p.s || "ATGGTGCATCTGACTCCTGAGGAGAAGTAA", s = S0, box = h("div"), nt = h("p.hint"), C = { A: "#2f9e44", U: "#c92a2a", T: "#c92a2a", G: "#e8590c", C: "#1c7ed6" };
    el.appendChild(h("div.wt", { html: LT("🧬 Từ DNA tới protein: gõ hoặc bấm đột biến", "🧬 From DNA to protein: type or mutate") }));
    var inp = h("input.inp", { value: s, "aria-label": "DNA", autocapitalize: "characters", on: { input: function () { s = inp.value.toUpperCase().replace(/U/g, "T").replace(/[^ACGT]/g, "").slice(0, 60); draw(); } } }); el.appendChild(inp);
    var row = h("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap", margin: "8px 0" } }); el.appendChild(row);
    function set(x) { s = x; inp.value = x; draw(); }
    row.appendChild(ui.btn(LT("Đột biến 1 chữ", "Point mutation"), function () { if (!s) return; var i = Math.floor(Math.random() * s.length), c = "ACGT".replace(s[i], ""); set(s.slice(0, i) + c[Math.floor(Math.random() * 3)] + s.slice(i + 1)); }));
    row.appendChild(ui.btn(LT("Mất 1 chữ", "Deletion"), function () { if (!s) return; var i = 3 + Math.floor(Math.random() * Math.max(1, s.length - 3)); set(s.slice(0, i) + s.slice(i + 1)); }));
    row.appendChild(ui.btn(LT("Hồng cầu hình liềm", "Sickle cell"), function () { set("ATGGTGCATCTGACTCCTGTGGAGAAGTAA"); })); row.appendChild(ui.btn(LT("Trở lại", "Reset"), function () { set(S0); }));
    el.appendChild(box); el.appendChild(nt);
    function tr(q) { var r = q.replace(/T/g, "U"), o = [], i, on = 1; for (i = 0; i + 2 < r.length; i += 3) { var c = r.substr(i, 3), a = AA[N4.indexOf(c[0]) * 16 + N4.indexOf(c[1]) * 4 + N4.indexOf(c[2])]; o.push([c, a, on]); if (a === "*") on = 0; } return o; }
    function draw() {
      var a = tr(s), b = tr(S0);
      box.innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:5px">' + a.map(function (x, i) { var d = !b[i] || b[i][1] !== x[1]; return '<div style="background:var(--card2);border:1.5px solid ' + (d && x[2] ? "var(--warn)" : "var(--line)") + ";border-radius:10px;padding:5px 7px;text-align:center;opacity:" + (x[2] ? 1 : .35) + '"><b style="font-family:ui-monospace,monospace;font-size:14px">' + x[0].split("").map(function (c) { return '<span style="color:' + C[c] + '">' + c + "</span>"; }).join("") + '</b><br><small style="font-weight:700">' + (x[1] === "*" ? "⛔ STOP" : AN[x[1]]) + "</small></div>"; }).join("") + "</div>";
      var pep = []; a.every(function (x) { if (x[1] === "*") return false; pep.push(AN[x[1]]); return true; });
      nt.innerHTML = LT("Ba chữ RNA là một từ (codon). Chuỗi này dịch ra <b>" + pep.length + " amino acid</b>. Ô viền vàng là chỗ khác bản gốc: đổi một chữ có khi không sao, mất một chữ thì lệch cả câu.", "Three RNA letters make one codon. This sequence gives <b>" + pep.length + " amino acids</b>. Yellow boxes differ from the original.");
    }
    draw();
  };

  /* ---------- Tám hành tinh ---------- */
  var PL = [["Sao Thuỷ", "Mercury", "#adb5bd", .387, .383, .055, "88 ngày", "176 ngày", "−173 … 427 °C", .38, 0, "Đá và một lõi sắt rất to, gần như không có khí quyển."], ["Sao Kim", "Venus", "#e8b04a", .723, .949, .815, "225 ngày", "117 ngày", "≈ 465 °C", .91, 0, "Khí quyển CO₂ dày gấp 90 lần Trái Đất, mây sulfuric acid. Nóng nhất hệ vì hiệu ứng nhà kính."], ["Trái Đất", "Earth", "#4dabf7", 1, 1, 1, "365,25 ngày", "24 giờ", "≈ 15 °C", 1, 1, "Nơi duy nhất đã biết có đại dương lỏng trên mặt và có sự sống."], ["Sao Hoả", "Mars", "#e8590c", 1.524, .532, .107, "687 ngày", "24 giờ 40 phút", "≈ −60 °C", .38, 2, "Đất đỏ vì gỉ sắt. Từng có sông hồ; nay chỉ còn băng và khí CO₂ loãng."], ["Sao Mộc", "Jupiter", "#d9a066", 5.2, 11.2, 318, "11,9 năm", "9 giờ 56 phút", "≈ −110 °C (đỉnh mây)", 2.5, 97, "Quả cầu hydrogen và helium, nặng hơn mọi hành tinh khác cộng lại."], ["Sao Thổ", "Saturn", "#ead6a6", 9.58, 9.45, 95, "29,4 năm", "10 giờ 34 phút", "≈ −140 °C (đỉnh mây)", 1.07, 274, "Vành đai bằng băng. Nhẹ hơn nước nếu tính trung bình."], ["Sao Thiên Vương", "Uranus", "#99e9f2", 19.2, 4.01, 14.5, "84 năm", "17 giờ 14 phút", "≈ −195 °C (đỉnh mây)", .89, 28, "Nằm nghiêng gần 98°. Bên trong nhiều nước, methane, ammonia."], ["Sao Hải Vương", "Neptune", "#4263eb", 30.1, 3.88, 17.1, "165 năm", "16 giờ 6 phút", "≈ −200 °C (đỉnh mây)", 1.14, 16, "Gió nhanh nhất hệ, hơn 2 000 km/giờ. Tìm ra nhờ tính toán, năm 1846."]];
  W.planets = function (el, p) {
    var i = p.i == null ? 2 : p.i, box = h("div"), ro = h("div.readout"), tx = h("p.hint"), wt = h("div", { style: { fontWeight: 700, margin: "8px 0 2px" } });
    el.appendChild(h("div.wt", { html: LT("🪐 Tám hành tinh", "🪐 The eight planets") }));
    el.appendChild(ui.seg(PL.map(function (q, j) { return [j, LT(q[0].replace("Sao ", ""), q[1])]; }), i, function (v) { i = +v; draw(); }));
    [wt, box, ro, tx].forEach(function (x) { el.appendChild(x); });
    function draw() {
      var q = PL[i], s = Math.min(62, 13 * q[4]), e = 13 * (s / (13 * q[4])), o = [g.bx(4, 4, 332, 146, "", { f: "#0b0d12", s: "#0b0d12" }), g.ci(110, 76, Math.max(2, s), q[2]), i === 5 ? g.el(110, 76, s * 1.9, s * .4, "none", "#ead6a6", 4, 0, .75) : "", g.ci(270, 76, Math.max(1.5, e), "#4dabf7"), g.t(270, 104, "Trái Đất", { z: 11, c: "#adb5bd" })], X = function (a) { return 20 + Math.log(a / .3) / Math.log(33 / .3) * 300; };
      o.push(g.ln(20, 132, 320, 132, "#495057", 2)); PL.forEach(function (r, j) { o.push(g.ci(X(r[3]), 132, j === i ? 6 : 3.4, r[2], j === i ? "#fff" : 0)); }); o.push(g.em(12, 137, "☀️", 13));
      box.innerHTML = svg(154, o, q[1]); wt.textContent = LT(q[0] + " (" + q[1] + ")", q[1]);
      ro.innerHTML = cell(LT("Cách Mặt Trời", "From the Sun"), dec(q[3]) + " AU") + cell(LT("Bề ngang", "Diameter"), "× " + dec(q[4])) + cell(LT("Khối lượng", "Mass"), "× " + dec(q[5])) + cell(LT("Một năm", "Year"), q[6]) + cell(LT("Ngày – đêm", "Solar day"), q[7]) + cell(LT("Nhiệt độ", "Temperature"), q[8]) + cell(LT("Trọng lực", "Gravity"), dec(q[9]) + " g") + cell(LT("Mặt trăng", "Moons"), q[10]);
      tx.innerHTML = q[11] + LT(" Số mặt trăng tính tới năm 2025, còn có thể tăng.", " Moon counts as of 2025.");
    }
    draw();
  };

  /* ---------- Từ tâm Trái Đất lên vũ trụ ---------- */
  // [độ cao km, nhiệt độ °C, áp suất kPa, khối lượng riêng kg/m³]
  var EP = [[-6371, 5400, 3.64e8, 13090], [-5150, 5150, 3.29e8, 12760], [-5149, 5150, 3.29e8, 12170], [-2891, 3800, 1.36e8, 9900], [-2890, 3500, 1.36e8, 5570], [-660, 1650, 2.35e7, 4380], [-410, 1450, 1.37e7, 3540], [-100, 1300, 3.1e6, 3370], [-35, 600, 9.8e5, 2900], [-12, 180, 3.2e5, 2700], [-4, 115, 1.06e5, 2650], [-1, 40, 2.7e4, 2600], [0, 15, 101.3, 1.225], [5.5, -21, 50.5, .697], [11, -56, 22.6, .365], [20, -56, 5.5, .088], [32, -44, .87, .0132], [50, -2, .076, .00098], [71, -58, .0045, 6.4e-5], [85, -86, 3.7e-4, 7e-6], [100, -78, 3.2e-5, 5.6e-7], [200, 580, 8.5e-8, 2.5e-10], [400, 720, 1.5e-9, 2.8e-12]];
  var ZN = [[-5150, "Lõi trong", "🟠", "sắt – nickel rắn, đặc vì áp suất khổng lồ"], [-2891, "Lõi ngoài", "🌊", "sắt – nickel lỏng, chảy xoáy sinh ra từ trường"], [-660, "Lớp phủ dưới", "🪨", "đá bridgmanite, rắn nhưng chảy rất chậm"], [-35, "Lớp phủ trên", "🟢", "đá peridotite nhiều olivine; có chỗ nóng chảy một phần"], [0, "Vỏ Trái Đất", "⛰️", "đá granite và basalt; hố khoan sâu nhất của người: 12,3 km (Kola)"], [12, "Tầng đối lưu", "☁️", "nơi có mây, mưa, máy bay; càng lên cao càng lạnh"], [50, "Tầng bình lưu", "🎈", "lớp ozone nằm ở đây, hút tia cực tím nên ấm dần lên"], [85, "Tầng trung lưu", "☄️", "sao băng cháy ở đây; chỗ lạnh nhất của khí quyển"], [1e9, "Tầng nhiệt", "🛰️", "cực quang, trạm vũ trụ (≈ 400 km); rất loãng nên nóng mà không bỏng"]];
  W.depth = function (el, p) {
    var u = p.u == null ? 60 : p.u, box = h("div"), ro = h("div.readout"), tx = h("p.hint");
    function alt(v) { return v < 60 ? -6371 * Math.pow((60 - v) / 60, 2.2) : 400 * Math.pow((v - 60) / 40, 1.9); }
    el.appendChild(h("div.wt", { html: LT("🛗 Thang máy: từ tâm Trái Đất lên vũ trụ", "🛗 An elevator from Earth's centre to space") })); el.appendChild(box);
    el.appendChild(ui.slider(LT("Kéo lên hoặc xuống", "Go up or down"), 0, 100, .5, u, function (v) { u = +v; draw(); }, function (v) { var a = alt(+v); return a < 0 ? LT("sâu ", "depth ") + big(-a) + " km" : LT("cao ", "height ") + dec(a < 10 ? a.toFixed(1) : big(a)) + " km"; })); el.appendChild(ro); el.appendChild(tx);
    function draw() {
      var a = alt(u), i = 0, z; while (i < EP.length - 2 && EP[i + 1][0] < a) i++;
      var A = EP[i], B = EP[i + 1], f = Math.max(0, Math.min(1, (a - A[0]) / (B[0] - A[0]))), T = A[1] + f * (B[1] - A[1]), ge = function (k) { return Math.exp(Math.log(A[k]) + f * Math.log(B[k] / A[k])); }, P = a < -4 ? A[2] + f * (B[2] - A[2]) : ge(2), D = ge(3); if (a < 0 && a > -1) D = 2600;
      ZN.some(function (q) { if (a <= q[0]) { z = q; return true; } });
      var cs = ["#ffe066", "#ffa94d", "#e8590c", "#a61e4d", "#5c3d2e", "#74c0fc", "#4dabf7", "#1c7ed6", "#0b2545"], n = ZN.length, k = ZN.indexOf(z);
      box.innerHTML = svg(196, ZN.map(function (q, j) { var y = 192 - (j + 1) * 21; return [g.bx(6, y, 328, 20, "", { f: cs[j], s: j === k ? K.T : "none", w: 2, r: 5 }), g.t(16, y + 14.5, q[1], { a: "s", z: 12, b: 1, c: j < 2 || j === 5 ? "#212529" : "#fff" }), j === k ? g.em(318, y + 16, q[2], 15) : ""]; }), "các tầng");
      var ps = P >= 1e6 ? big(P / 1e6) + " GPa" : P >= 1e3 ? big(P / 1e3) + " MPa" : P >= 1 ? big(P) + " kPa" : P > 1e-3 ? dec((P * 1000).toPrecision(2)) + " Pa" : "≈ 0";
      ro.innerHTML = cell(LT("Nhiệt độ", "Temperature"), (Math.abs(a) > 100 && a < 0 ? "≈ " : "") + big(Math.abs(T)).replace(/^/, T < 0 ? "−" : "") + " °C") + cell(LT("Áp suất", "Pressure"), ps) + cell(LT("Khối lượng riêng", "Density"), D > 1 ? big(D) + " kg/m³" : D > 1e-4 ? dec(D.toPrecision(2)) + " kg/m³" : "≈ 0");
      tx.innerHTML = "<b>" + z[1] + "</b>: " + z[3] + LT(". Nhiệt độ sâu bên trong là ước tính.", ". Deep temperatures are estimates.");
    }
    draw();
  };
})();
