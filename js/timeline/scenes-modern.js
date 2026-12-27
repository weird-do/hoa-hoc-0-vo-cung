(function () {
  var S = window.Chem.Timeline.scenes;
  var PI = Math.PI, cos = Math.cos, sin = Math.sin;

  S.radioactivity = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(121), G = "#a8f0ff";
    s = k.rect(-150, -40, 2500, 820, 0, k.lin([[0, "#1a2a3a"], [.5, "#2c4450"], [1, "#24343e"]], [1, 0, 0, 1]));
    for (i = 0; i < 9; i++) s += k.rect(-140 + i * 290, 40, 250, 530, 4, "#1c303c", o(.55)) + k.line("M" + (-128 + i * 290) + " 552V54H" + (96 + i * 290), "#4a6a74", 3, o(.6));
    s += k.rect(-150, 596, 2500, 14, 2, "#4a6470") + k.rect(-150, 606, 2500, 8, 0, "#101c26");
    var paris = k.cloud(560, 210, 1.1, ["#a8b4c0", "#808e9e", "#5a687a"], .95, 4) + k.cloud(820, 180, 1.2, ["#a8b4c0", "#808e9e", "#5a687a"], .95, 9) + k.cloud(690, 280, .9, ["#8a98a8", "#6a788a", "#4c5a6c"], .95, 6);
    paris += k.g(p("M-74 0Q-26 -70 -13 -190L-5 -300H5L13 -190Q26 -70 74 0H42Q0 -70 -42 0Z", "#3e4a5c") + k.rect(-46, -76, 92, 9, 2, "#2c3646") + k.rect(-23, -160, 46, 8, 2, "#2c3646") + k.line("M0 -300v-26M-34 -30L20 -96M34 -30L-20 -96M-16 -110L10 -160M16 -110L-10 -160", "#2c3646", 4), "translate(740 560)");
    [[480, 90, 80], [570, 110, 110], [850, 100, 90], [950, 90, 120]].forEach(function (q) { paris += k.rect(q[0] - q[1] / 2, 560 - q[2], q[1], q[2], 0, "#4c5a6e") + p("M" + (q[0] - q[1] / 2 - 4) + " " + (560 - q[2]) + "l12 -28h" + (q[1] - 16) + "l12 28z", "#343f50") + k.rect(q[0] - 24, 580 - q[2], 12, 20, 1, "#ffd27a", o(.8)) + k.rect(q[0] + 10, 580 - q[2], 12, 20, 1, "#ffd27a", o(.5)); });
    s += k.window(480, 120, 460, 430, { arch: "round", sky: ["#5a6878", "#8494a4", "#b8c0c4"], frame: "#7a6a64", nx: 4, ny: 4, view: paris });
    s += k.shelf(1580, 240, 440, { seed: 71, H: 98, c: "#6a4a44", kind: "books" }) + k.shelf(1580, 390, 440, { seed: 76, H: 96, c: "#6a4a44", kind: "bottles" });
    k.layer(.26, s);
    k.layer(.32, k.g(k.live(rain(k, null, 0), function (el, t) { rain(k, el, t); }), "", 'clip-path="' + k.def("rainwin", function (id) { return '<clipPath id="' + id + '"><path d="M484 550V350A226 226 0 0 1 936 350V550Z"/></clipPath>'; }) + '" opacity=".5"'));
    s = k.planks(742, ["#4e4a50", "#16202c", "#2c323e"], 1250) + k.oval(1250, 830, 620, 60, k.rad([[0, G, .4], [1, G, 0]]), 'class="tl-pu"');
    k.layer(.6, s);

    var ty = 656, x0 = 1290, y0 = 560;
    s = k.table(850, ty, 860, 152, "#6e4a44", { drawers: 0 });
    s += k.rect(1000, ty + 26, 560, 66, 5, "#2a1a26") + k.rect(1010, ty + 32, 540, 26, 3, "#140c18") + p("M980 " + (ty + 62) + "H1580L1600 " + (ty + 112) + "H960Z", "#8a5e50") + p("M980 " + (ty + 62) + "H1580L1584 " + (ty + 72) + "H976Z", "#c08a6a") + k.rect(960, ty + 110, 640, 26, 4, "#5a3a3c") + c(1130, ty + 122, 8, "#e8b858") + c(1430, ty + 122, 8, "#e8b858");
    s += k.glow(x0, y0 - 40, 470, G, .75, "tl-pu");
    s += k.live(rays(k, x0, y0, true), function (el, t) { rays(k, x0, y0, false, el, t); });
    s += k.g(p(k.poly([[-150, -128], [150, -128], [150, 82], [-150, 82]]), "#0a0e16") + k.rect(-138, -116, 276, 186, 3, k.lin(["#1c2632", "#0c121c"])) + k.glow(-58, -36, 104, "#eaffff", .95, "tl-pu") + k.glow(66, -20, 96, "#eaffff", .95, "tl-pu") + k.path(k.smooth([[-104, -34], [-86, -76], [-44, -82], [-14, -54], [-18, -8], [-52, 12], [-92, 2]], true), "#d8f8ff", o(.85)) + k.path(k.smooth([[26, -16], [40, -54], [78, -62], [108, -34], [106, 8], [70, 24], [34, 14]], true), "#d8f8ff", o(.85)) + k.line("M66 -46V12M46 -26H86", "#1c2632", 11) + k.line("M-138 -116h276v186h-276z", "#c8d8e0", 5, o(.55)) + k.line("M-120 -96L-96 50", "#fff", 5, o(.18)), "translate(1290 480) rotate(-3)");
    s += k.g(k.rect(-60, -6, 120, 12, 4, "#c8984a") + p("M-52 -6L-42 -46H-20L-12 -6Z", "#c8984a"), "translate(1150 " + ty + ")") + k.g(k.rect(-60, -6, 120, 12, 4, "#c8984a") + p("M12 -6L20 -46H42L52 -6Z", "#c8984a"), "translate(1430 " + ty + ")");
    s += k.oval(x0, ty - 4, 92, 11, "#e8e0d0") + k.oval(x0, ty - 7, 82, 8, "#c8c0b0") + k.glow(x0, ty - 30, 150, "#e8ff7a", .8, "tl-pu");
    [[-46, 0, 30, 44, -14], [-16, 2, 34, 62, -3], [20, 0, 32, 52, 8], [50, 2, 26, 36, 20], [2, 4, 26, 34, 0]].forEach(function (q, n) { s += k.g(p("M" + -q[2] / 2 + " 0L" + -q[2] / 2 * .9 + " " + -q[3] * .7 + "L0 " + -q[3] + "L" + q[2] / 2 * .9 + " " + -q[3] * .7 + "L" + q[2] / 2 + " 0Z", n % 2 ? "#e8f04a" : "#d4e83a") + p("M2 " + -q[3] + "L" + q[2] / 2 * .9 + " " + -q[3] * .7 + "L" + q[2] / 2 + " 0H4L-2 " + -q[3] * .6 + "Z", "#8aa82e") + k.line("M" + -q[2] * .28 + " -8V" + -q[3] * .55, "#fffff0", 3, o(.8)), "translate(" + (x0 + q[0]) + " " + (ty - 8 + q[1]) + ") rotate(" + q[4] + ")"); });
    s += k.bottle(912, ty, 84, "#7ac0d8", 0, { label: 1 }) + k.bottle(968, ty, 64, "#c8a45a", 2, { label: 1 }) + k.candle(1640, ty, .95, 54);
    s += k.person({ x: 1810, y: 808, s: 1.6, skin: "#eebf9c", hc: "#4a3a3e", bc: "#6a544e", hair: "side", beard: "full", top: "#3a3346", bot: "#2a2636", shoe: "#16121e", skirt: 26, flare: 6, lean: -14, turn: -.85, lit: "l", lc: G, la: .75, da: .55, exp: "wow", hL: [-78, -134], hR: [-46, -92], cuff: "#f0ece4", collar: "#f6f0e6", deco: p("M-11 -14L0 26L11 -14Z", "#f6f0e6") + p("M-4 -8h8l3 26l-7 10l-7 -10z", "#8a3a4a") });
    k.layer(1, s);
    s = k.g(k.rect(-120, -22, 240, 24, 4, "#2a4a5a") + k.rect(-104, -46, 220, 25, 4, "#6a3a4a") + k.rect(-110, -72, 200, 27, 4, "#8a6a3a"), "translate(120 902)") + p("M1880 930V760Q1890 720 1950 716H2360V930Z", "#241c28") + p("M1900 930V776Q1910 744 1960 740H2360V930Z", "#4a2e36");
    k.layer(1.35, s);
  };
  function rain(k, el, t) {
    var r = k.rng(5), h = "", j; for (j = 0; j < 40; j++) { var x = 470 + r() * 500, y0 = r(), v = .7 + r() * .6; if (!el) h += k.line("M0 0l-7 30", "#dfeaf4", 2.4); else el.children[j].setAttribute("transform", "translate(" + k.r1(x - ((t * v + y0) % 1) * 50) + " " + k.r1(90 + ((t * v + y0) % 1) * 480) + ")"); } return h;
  }
  function rays(k, x, y, make, el, t) {
    var n = 22, h = "", j; for (j = 0; j < n; j++) { var a = -PI * (.06 + .88 * j / (n - 1)), col = j % 3 === 0 ? "#ffb04a" : j % 3 === 1 ? "#7affd8" : "#f4fcff";
      if (make) h += j % 3 === 2 ? k.line("M0 0q10 -14 20 0t20 0t20 0t20 0", col, 4) : k.g(k.line("M-34 0H-8", col, 5, k.op(.45)) + k.circ(0, 0, j % 3 ? 6 : 10, col));
      else { var f = (t / 2.2 + j * .381) % 1, d = 60 + f * 430; el.children[j].setAttribute("transform", "translate(" + k.r1(x + cos(a) * d) + " " + k.r1(y + sin(a) * d) + ") rotate(" + k.r1(a * 180 / PI) + ")"); el.children[j].setAttribute("opacity", k.r1(Math.min(1, f * 5) * (1 - f) * 10) / 10); } } return h;
  }

  S.electron = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(131), G = "#8affc8";
    s = k.rect(-150, -40, 2500, 820, 0, k.lin([[0, "#101a30"], [.55, "#1c3248"], [1, "#24303e"]]));
    s += k.bricks(-150, -20, 2500, 600, ["#24405a", "#142438", "#1c344c"], 17, .4, 104);
    var cam = k.stars(50, 300, 3) + k.moon(560, 190, 34, "#f4f0dc", "#c8e0ff") + k.rect(520, 420, 260, 150, 0, "#2c3c6a") + [540, 610, 680, 750].map(function (x) { return k.rect(x - 12, 330, 24, 100, 0, "#34467a") + p("M" + (x - 14) + " 332L" + x + " 278L" + (x + 14) + " 332Z", "#46588c"); }).join("") + p("M580 430V400Q610 350 645 340Q680 350 710 400V430Z", "#34467a") + [560, 600, 640, 680, 720].map(function (x) { return p("M" + x + " 520v-44q9 -20 18 0v44z", "#ffd27a"); }).join("");
    s += k.window(480, 110, 340, 430, { arch: "gothic", sky: ["#0c1638", "#2a3f74", "#6a78a8"], frame: "#8a7a74", nx: 3, ny: 4, view: cam });
    s += k.g(k.rect(0, 0, 330, 210, 6, "#6a4a44") + k.rect(12, 12, 306, 186, 3, "#1e3a3a") + k.line("M34 160H290M60 180V40", "#cfe8dc", 3, o(.7)) + k.line("M60 150Q150 146 180 110T290 50", "#ffd27a", 4, o(.8)) + k.text(238, 140, "e / m", 32, "#e6fff4", 'text-anchor="middle" opacity=".9"') + k.line("M92 60h70M92 78h46", "#cfe8dc", 3, o(.6)), "translate(1580 100)") + k.shelf(1580, 460, 420, { seed: 81, H: 96, c: "#6a4a44" }) + k.shelf(60, 320, 330, { seed: 85, H: 96, c: "#6a4a44", kind: "books" }) + k.shelf(60, 470, 330, { seed: 88, H: 96, c: "#6a4a44", kind: "bottles" });
    k.layer(.26, s);
    s = k.planks(742, ["#4a4450", "#141a2a", "#2a2c3c"], 1250) + k.oval(1300, 826, 700, 64, k.rad([[0, G, .42], [1, G, 0]]), 'class="tl-pu"');
    k.layer(.6, s);

    var ty = 650, cy = 440, xa = 910, xb = 1500;
    s = k.table(840, ty, 900, 158, "#7a4e48", { drawers: 4 });
    s += k.glow(1220, cy, 560, G, .45, "tl-pu") + k.glow(1590, cy + 34, 230, "#d8ffe0", .85, "tl-pu");
    [1000, 1450].forEach(function (x) { s += k.rect(x - 11, cy + 60, 22, ty - cy - 60, 4, k.lin(["#e8c070", "#8a5a34"], "h")) + p("M" + (x - 56) + " " + ty + "q56 -34 112 0z", "#c8984a") + p("M" + (x + 6) + " " + (ty - 17) + "q30 2 50 17h-50z", "#8a5a34") + k.rect(x - 34, cy + 50, 68, 15, 6, "#e8c070"); });
    var tube = "M" + xa + " " + (cy - 44) + "Q" + (xa - 40) + " " + (cy - 40) + " " + (xa - 40) + " " + cy + "Q" + (xa - 40) + " " + (cy + 40) + " " + xa + " " + (cy + 44) + "H1390Q1460 " + (cy + 48) + " 1500 " + (cy + 110) + "Q1550 " + (cy + 170) + " 1620 " + (cy + 150) + "Q1700 " + (cy + 116) + " 1700 " + cy + "Q1700 " + (cy - 116) + " 1620 " + (cy - 150) + "Q1550 " + (cy - 170) + " 1500 " + (cy - 110) + "Q1460 " + (cy - 48) + " 1390 " + (cy - 44) + "Z";
    s += p(tube, k.lin([[0, "#d8fff0", .1], [1, "#a8ffe0", .26]], "h")) + k.clip(tube, k.glow(1650, cy + 48, 150, "#c8ffd8", .95, "tl-pu") + p("M1650 " + (cy - 160) + "Q1720 " + cy + " 1650 " + (cy + 160) + "L1720 " + (cy + 160) + "V" + (cy - 160) + "Z", "#8affb8", o(.4)));
    var bm = "M" + (xa + 34) + " " + cy + "H1160Q1330 " + (cy + 2) + " 1662 " + (cy + 62);
    s += k.line(bm, G, 26, o(.25)) + k.line(bm, G, 12, o(.6)) + k.line(bm, "#f4fff8", 5) + k.line("M1160 " + cy + "H1676", "#ffffff", 2.4, 'stroke-dasharray="4 14" opacity=".45"') + k.glow(1664, cy + 62, 60, "#f0fff0", 1, "tl-fl") + c(1664, cy + 62, 11, "#ffffff");
    s += k.live(beam(k, xa, cy, true), function (el, t) { beam(k, xa, cy, false, el, t); });
    s += k.rect(xa - 14, cy - 28, 12, 56, 4, "#c8d2e0") + k.line("M" + (xa - 92) + " " + cy + "H" + (xa - 8), "#c8984a", 7) + k.rect(xa + 60, cy - 38, 16, 30, 3, "#e8c070") + k.rect(xa + 60, cy + 8, 16, 30, 3, "#e8c070") + k.rect(xa + 128, cy - 38, 16, 30, 3, "#e8c070") + k.rect(xa + 128, cy + 8, 16, 30, 3, "#e8c070");
    s += k.rect(1150, cy - 37, 190, 11, 4, "#7ab8ff") + k.rect(1150, cy + 27, 190, 11, 4, "#ff8a7a") + k.line("M1245 " + (cy - 37) + "V" + (cy - 96) + "M1245 " + (cy + 38) + "V" + (cy + 96), "#c8984a", 5) + k.g(c(0, 0, 17, "#3a78c8") + k.line("M-8 0H8", "#fff", 4), "translate(1245 " + (cy - 100) + ")") + k.g(c(0, 0, 17, "#c8403e") + k.line("M-8 0H8M0 -8V8", "#fff", 4), "translate(1245 " + (cy + 96) + ")");
    s += p(tube, "none", 'stroke="#eafff6" stroke-opacity=".8" stroke-width="5"') + k.line("M" + (xa + 6) + " " + (cy - 32) + "H1370M1540 " + (cy - 124) + "Q1590 " + (cy - 142) + " 1632 " + (cy - 124), "#fff", 6, o(.6));
    s += k.line("M" + (xa - 92) + " " + cy + "Q" + (xa - 150) + " " + (cy + 10) + " " + (xa - 90) + " " + (ty - 90) + "Q" + (xa - 40) + " " + (ty - 40) + " 1130 " + (ty - 62), "#3a78c8", 6) + k.line("M1245 " + (cy + 112) + "Q1250 " + (ty - 86) + " 1214 " + (ty - 76), "#c8503e", 6);
    for (i = 0; i < 4; i++) s += k.g(k.rect(-22, -62, 44, 62, 5, k.lin(["#8ad0c0", "#3a6a78"], "h")) + k.rect(-26, -70, 52, 12, 4, "#5a3a3e") + k.rect(-14, -84, 9, 16, 2, "#e8c070") + k.rect(6, -84, 9, 16, 2, "#c8d2e0"), "translate(" + (1106 + i * 54) + " " + ty + ")");
    s += k.g(k.rect(-70, -96, 140, 96, 8, "#5a3a3e") + k.rect(-70, -96, 140, 14, 6, "#8a5e54") + k.oval(0, -58, 46, 13, "none", 'stroke="#e8a45a" stroke-width="5"') + [-34, -22, -10, 2, 14, 26].map(function (x) { return k.oval(x, -52, 7, 26, "none", 'stroke="#e8a45a" stroke-width="5"'); }).join(""), "translate(1352 " + ty + ") scale(.82)");
    s += k.person({ x: 760, y: 806, s: 1.58, skin: "#eec0a0", hc: "#4a3438", hair: "side", beard: "mus", top: "#4a4260", bot: "#322c44", shoe: "#16121e", skirt: 24, flare: 6, lean: 12, turn: .85, lit: "r", lc: G, la: .7, da: .55, exp: "smile", glasses: "#d8b870", hL: [60, -120, 1], hR: [74, -96], cuff: "#f0ece4", collar: "#f6f0e6", deco: p("M-11 -14L0 26L11 -14Z", "#f6f0e6") + p("M-4 -8h8l3 26l-7 10l-7 -10z", "#3a6a8a") });
    k.layer(1, s);
    s = k.g(k.rect(-120, -24, 240, 26, 4, "#3a4a6a") + k.rect(-104, -50, 220, 27, 4, "#6a3a4a") + k.rect(-110, -76, 200, 27, 4, "#8a6a3a"), "translate(2060 902)") + k.g(k.rect(-90, -110, 180, 112, 8, "#2a2436") + k.rect(-90, -110, 180, 14, 6, "#5a4a60") + k.oval(0, -50, 38, 38, "#e8e0cc") + k.line("M0 -40L18 -74", "#c8403e", 4) + k.line("M-26 -60a30 30 0 0 1 52 0", "#4a3a4a", 3), "translate(140 904)");
    k.layer(1.35, s);
  };
  function beam(k, xa, cy, make, el, t) {
    var n = 9, h = "", j; for (j = 0; j < n; j++) { if (make) h += k.g(k.circ(0, 0, 9, "#2a8ac8") + k.circ(-1, -1, 7, "#8ae0ff") + k.line("M-3.6 0h7", "#0c2a4a", 2.4)); else { var f = (t / 2.4 + j / n) % 1, x = xa + 34 + f * 720, u = Math.max(0, (x - 1160) / 502); el.children[j].setAttribute("transform", "translate(" + k.r1(x) + " " + k.r1(cy + 62 * Math.pow(u, 1.5)) + ")"); el.children[j].setAttribute("opacity", k.r1(Math.min(1, f * 10, (1 - f) * 12) * 10) / 10); } } return h;
  }

  S.nucleus = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, j, s, r = k.rng(141);
    k.layer(0, k.sky([[0, "#0c0828"], [.4, "#24124e"], [.7, "#4a1e5e"], [1, "#2a1240"]]) + k.stars(200, 900, 61, "#e8d8ff") + k.glow(1300, 420, 900, "#c0508a", .4) + k.glow(500, 700, 700, "#3a4ac8", .35));
    s = ""; for (i = 0; i < 30; i++) { var bx = r() * 2300 - 50, by = r() * 880, br = 30 + r() * 60; s += c(bx, by, br, "#ffc65a", o(.05)) + c(bx, by, br * .5, "#ffc65a", o(.06)); }
    k.layer(.15, s);
    function atom(x, y, R, a, n) { var z = c(x, y, R, k.rad([[0, "#ffd87a", .05], [.62, "#ffb84a", .14], [.92, "#ffd87a", .34], [1, "#ffe8a8", .1]])) + c(x, y, R, "none", 'stroke="#ffd98a" stroke-width="2.6" opacity="' + a + '"'); [0, 60, 120].forEach(function (d) { z += k.oval(0, 0, R * .9, R * .32, "none", 'stroke="#ffd98a" stroke-width="2" opacity="' + a * .6 + '" transform="translate(' + x + " " + y + ") rotate(" + (d + n * 17) + ')"'); }); return z; }
    function nuc(x, y, q) { var z = k.glow(x, y, 74 * q, "#ff7a4a", .9, "tl-pu"), t = [[0, -9], [9, -2], [-9, -2], [5, 8], [-5, 8], [0, 1]]; t.forEach(function (e, n) { z += c(x + e[0] * q, y + e[1] * q, 8 * q, n % 2 ? "#8a94c0" : "#ff5a4a") + c(x + (e[0] - 2) * q, y + (e[1] - 2.4) * q, 3 * q, "#fff", o(.6)); }); return z; }
    s = ""; for (i = 0; i < 4; i++) for (j = 0; j < 6; j++) { var x = 1330 + i * 190 + (j % 2) * 95, y = 30 + j * 164; s += k.g(atom(x, y, 98, .35, i + j) + nuc(x, y, .55), "", o(.45)); }
    k.layer(.35, s);
    var FX = 1180; s = ""; var at0 = [];
    for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) { var ax = FX + 60 + i * 206 + (j % 2) * 103, ay = 60 + j * 180; at0.push([ax, ay]); s += atom(ax, ay, 108, .8, i * 2 + j) + nuc(ax, ay, 1.05); }
    at0.forEach(function (q, n) { s += k.live(k.circ(0, 0, 6, "#7ae0ff") + k.circ(0, 0, 6, "#7ae0ff") + k.circ(0, 0, 6, "#7ae0ff"), function (el, t) { for (var u = 0; u < 3; u++) { var a = t * (1.3 + u * .3) + n + u * 2.1, d = (u * 60 + ((Math.floor(n / 5) * 2 + n % 5) * 17)) * PI / 180, ex = cos(a) * 97, ey = sin(a) * 34; el.children[u].setAttribute("cx", k.r1(q[0] + ex * cos(d) - ey * sin(d))); el.children[u].setAttribute("cy", k.r1(q[1] + ex * sin(d) + ey * cos(d))); } }); });
    k.layer(.8, s);

    var T = [
      [[640, 96], [1100, 104], [1500, 118], [2300, 128]], [[640, 330], [1100, 322], [1500, 318], [2300, 322]], [[640, 600], [1100, 610], [1420, 602], [2300, 560]], [[640, 762], [1100, 752], [1600, 742], [2300, 738]],
      [[640, 228], [1080, 230], [1226, 224], [1420, 120], [1700, -80]], [[640, 424], [1060, 423], [1208, 420], [1262, 408], [1130, 300], [820, 60]], [[640, 512], [1100, 506], [1300, 520], [1560, 640], [1900, 860]]
    ];
    s = ""; T.forEach(function (q, n) { var b = n === 5; s += k.line(k.smooth(q), b ? "#ff6a5a" : n > 3 ? "#ffd05a" : "#7affc8", b ? 13 : 8, o(.2)) + k.line(k.smooth(q), b ? "#ff8a7a" : n > 3 ? "#ffe08a" : "#a8ffdc", b ? 4 : 2.6, 'opacity=".75" stroke-dasharray="3 12"'); });
    var AL = k.g(k.line("M-46 0H-12", "#ffffff", 7, o(.35)) + c(0, 0, 20, "#ffffff", o(.18)) + c(-6, -6, 9, "#ff5a4a") + c(6, 6, 9, "#ff5a4a") + c(6, -6, 9, "#a8b4e0") + c(-6, 6, 9, "#8a94c0") + c(-8, -8, 3, "#fff", o(.8)));
    s += k.live(T.concat(T).map(function () { return "<g>" + AL + "</g>"; }).join(""), function (el, t) {
      T.concat(T).forEach(function (q, n) { var f = (t / 4.2 + n * .137 + (n > 6 ? .5 : 0)) % 1, m = (q.length - 1) * f, a = Math.floor(m), u = m - a, A = q[Math.max(0, a - 1)], B = q[a], C = q[a + 1], D = q[Math.min(q.length - 1, a + 2)]; function cr(z) { return .5 * (2 * B[z] + (C[z] - A[z]) * u + (2 * A[z] - 5 * B[z] + 4 * C[z] - D[z]) * u * u + (3 * B[z] - A[z] - 3 * C[z] + D[z]) * u * u * u); } var X = cr(0), Y = cr(1), dx = C[0] - B[0], dy = C[1] - B[1]; el.children[n].setAttribute("transform", "translate(" + k.r1(X) + " " + k.r1(Y) + ") rotate(" + k.r1(Math.atan2(dy, dx) * 180 / PI) + ")"); el.children[n].setAttribute("opacity", k.r1(Math.min(1, f * 12, (1 - f) * 12) * 10) / 10); });
    });
    s += k.glow(1254, 412, 120, "#ff8a6a", .95, "tl-fl") + k.g([0, 45, 90, 135, 180, 225, 270, 315].map(function (d) { return k.line("M" + k.r1(cos(d * PI / 180) * 44) + " " + k.r1(sin(d * PI / 180) * 44) + "L" + k.r1(cos(d * PI / 180) * 66) + " " + k.r1(sin(d * PI / 180) * 66), "#ffe0c0", 5); }).join(""), "translate(1254 412)", 'class="tl-tw"');
    k.layer(1, s);

    s = k.g(k.oval(0, 6, 150, 18, "#0a0620", o(.5)) + k.rect(-120, -150, 240, 152, 14, k.lin(["#8a90b8", "#3a3a66"])) + k.rect(-120, -150, 240, 16, 8, "#c0c8e8") + k.rect(-96, -112, 120, 80, 8, "#1c1a3e") + k.glow(-36, -72, 60, "#8affc8", .9, "tl-pu") + c(-36, -72, 15, "#c8ffe8") + k.rect(100, -106, 66, 66, 6, "#5a5e8c") + k.rect(150, -88, 30, 30, 4, "#1c1a3e") + k.rect(100, -106, 66, 10, 4, "#c0c8e8") + k.line("M44 -110V-40M60 -110V-40M76 -110V-40", "#1c1a3e", 5), "translate(480 500)");
    s += k.rect(330, 500, 300, 18, 5, "#8a5e54") + k.rect(350, 514, 22, 300, 3, "#4a3040") + k.rect(588, 514, 22, 300, 3, "#4a3040");
    k.layer(1.02, s);
    s = p("M-160 930V834Q300 800 800 836T1700 852T2360 830V930Z", "#0c0624") + p("M-160 838Q300 804 800 840T1700 856T2360 834", "none", 'stroke="#8a4a9a" stroke-width="4"');
    s += k.person({ x: 905, y: 868, s: 1.6, skin: "#f0c0a0", hc: "#8a6248", hair: "side", beard: "mus", top: "#5a6a4e", bot: "#4a4256", shoe: "#1a1428", skirt: 22, flare: 5, lean: 6, turn: .8, lit: "r", lc: "#ffc87a", la: .75, da: .55, exp: "wow", hL: [50, -96], hR: [92, -142], cuff: "#f0ece4", collar: "#f6f0e6", deco: p("M-11 -14L0 26L11 -14Z", "#f6f0e6") + p("M-4 -8h8l3 26l-7 10l-7 -10z", "#a83a4a") });
    k.layer(1.12, s);
  };

  S.nylon = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(151);
    k.layer(0, k.sky([[0, "#2a5a9a"], [.4, "#7ab0d0"], [.66, "#ffd9b0"], [.8, "#ffb890"]]) + k.sun(980, 420, 54, "#fff6dc", "#ffe0a8", .16) + k.wisp(700, 210, 280, "#fff", .4) + k.wisp(1220, 160, 260, "#fff", .35));
    s = ""; [[330, 130, 300], [450, 100, 230], [560, 90, 380], [680, 130, 260], [800, 90, 330], [900, 120, 220], [1020, 100, 420], [1130, 120, 270], [1250, 90, 340], [1360, 130, 240], [1480, 100, 300]].forEach(function (q, n) { var x = q[0] - q[1] / 2, y = 640 - q[2], col = ["#8a90b8", "#a898b8", "#7a88b0"][n % 3], a, b; s += k.rect(x, y, q[1], q[2], 0, col) + k.rect(x + q[1] * .6, y, q[1] * .4, q[2], 0, k.dark(col, .2)) + (n % 2 ? k.rect(x + 16, y - 26, q[1] - 32, 28, 0, col) + k.rect(x + 34, y - 48, q[1] - 68, 24, 0, k.lite(col, .1)) + k.line("M" + q[0] + " " + (y - 48) + "v-40", "#ffe0b0", 4) : ""); for (a = 0; a < Math.floor(q[1] / 20) - 1; a++) for (b = 0; b < Math.floor(q[2] / 26); b++) if (r() < .55) s += k.rect(x + 12 + a * 20, y + 12 + b * 26, 8, 13, 1, "#ffe8b8", o(.7)); });
    k.layer(.14, s + k.haze(430, 230, "#ffdcb8", .75));
    var W = "M-160 -40H2360V770H-160Z", win = "M430 96H1500V560H430Z";
    s = p(W + win, k.lin([[0, "#e8dcc8"], [.6, "#d8c4b0"], [1, "#b8a098"]], [1, 0, 0, 1]), 'fill-rule="evenodd"');
    s += k.line("M430 96H1500V560H430Z", "#6a7a8a", 20) + k.line("M430 96H1500V560H430Z", "#a8bac8", 8) + k.line("M608 96V560M787 96V560M965 96V560M1143 96V560M1322 96V560M430 250H1500M430 405H1500", "#6a7a8a", 9) + k.rect(396, 566, 1138, 18, 4, "#f4ece0") + k.rect(396, 580, 1138, 8, 3, "#8a7a80");
    s += k.rect(-150, 26, 2500, 20, 0, "#c8a45a") + k.rect(-150, 600, 2500, 170, 0, "#5a8a90"); for (i = 0; i < 40; i++) s += k.rect(-146 + i * 62, 606, 56, 40, 3, i % 2 ? "#6a9aa0" : "#4f7f88") + k.rect(-146 + i * 62, 652, 56, 40, 3, i % 2 ? "#4f7f88" : "#6a9aa0") + k.rect(-146 + i * 62, 698, 56, 40, 3, i % 2 ? "#6a9aa0" : "#4f7f88");
    s += k.shelf(1580, 230, 460, { seed: 91, H: 100, c: "#7a5a50", kind: "bottles" }) + k.shelf(1580, 380, 460, { seed: 96, H: 98, c: "#7a5a50" }) + k.shelf(1580, 530, 460, { seed: 99, H: 98, c: "#7a5a50", kind: "bottles" });
    k.layer(.3, s);
    s = k.rect(-150, 742, 2500, 200, 0, k.lin(["#e0d0c0", "#6a5a68"])); for (i = -14; i < 15; i++) s += k.line("M" + (1250 + i * 96) + " 742L" + (1250 + i * 230) + " 930", "#a8948e", 3, o(.6)); [768, 806, 862].forEach(function (y) { s += k.line("M-150 " + y + "H2360", "#a8948e", 3, o(.6)); });
    k.layer(.6, s + k.beam([[600, 100], [1300, 100], [1740, 900], [900, 900]], "#fff0d0", .2));

    var ty = 656, bx = 1120;
    s = k.rect(830, ty + 20, 880, 146, 6, "#3f5a72") + [0, 1, 2, 3].map(function (n) { return k.rect(846 + n * 216, ty + 38, 200, 112, 5, "#4f7088") + k.rect(912 + n * 216, ty + 52, 68, 9, 4, "#c8d8e4"); }).join("") + k.oval(1270, ty + 172, 480, 14, "#2a2438", o(.35)) + k.rect(806, ty, 930, 28, 7, k.lin(["#3a4456", "#1e2434"])) + k.rect(816, ty + 3, 910, 5, 2, "#8a9ab0", o(.8));
    s += k.rect(bx - 86, ty - 22, 172, 24, 6, "#8a96a8") + k.rect(bx - 70, ty - 32, 140, 12, 4, "#ff8a4a", 'class="tl-fl"') + c(bx + 60, ty - 10, 7, "#ff5a4a");
    var bk = "M" + (bx - 82) + " " + (ty - 190) + "Q" + (bx - 74) + " " + (ty - 180) + " " + (bx - 74) + " " + (ty - 168) + "V" + (ty - 52) + "Q" + (bx - 74) + " " + (ty - 34) + " " + (bx - 56) + " " + (ty - 34) + "H" + (bx + 56) + "Q" + (bx + 74) + " " + (ty - 34) + " " + (bx + 74) + " " + (ty - 52) + "V" + (ty - 190) + "Z";
    s += k.glow(bx, ty - 90, 190, "#fff0c0", .7) + p(bk, "#e6f6ff", o(.35)) + k.clip(bk, k.rect(bx - 90, ty - 120, 180, 100, 0, k.lin(["#fff6dc", "#f0c88a"])) + k.oval(bx, ty - 120, 76, 9, "#ffffff") + k.bubbles(bx, ty - 40, 120, 76, 12, "#ffffff", 6, .8)) + p(bk, "none", 'stroke="#f6fcff" stroke-width="4.5"') + k.line("M" + (bx - 56) + " " + (ty - 60) + "V" + (ty - 160), "#fff", 8, o(.7));
    s += k.live(k.path("", "none", 'stroke="#f0d8a8" stroke-width="13" stroke-linecap="round"') + k.path("", "none", 'stroke="#ffffff" stroke-width="7" stroke-linecap="round"'), function (el, t) { var w = sin(t * 1.4) * 8, d = "M" + bx + " " + (ty - 118) + "C" + (bx + 6) + " " + (ty - 250) + " " + (bx + 60 + w) + " 330 " + (bx + 158) + " 300C1390 262 1470 330 1500 " + (470 + w); el.children[0].setAttribute("d", d); el.children[1].setAttribute("d", d); }) + p("M" + (bx - 22) + " " + (ty - 114) + "Q" + bx + " " + (ty - 160) + " " + (bx + 4) + " " + (ty - 210) + "Q" + (bx + 10) + " " + (ty - 150) + " " + (bx + 26) + " " + (ty - 114) + "Z", "#fffaf0");
    s += k.g(k.g(k.oval(0, 0, 64, 64, "#c8a45a") + k.oval(0, 0, 56, 56, "#fffaf0") + [48, 40, 32, 24].map(function (q) { return c(0, 0, q, "none", 'stroke="#e0cdb0" stroke-width="3"'); }).join("") + c(0, 0, 17, "#8a5e44") + [0, 60, 120, 180, 240, 300].map(function (d) { return k.line("M0 0L" + k.r1(cos(d * PI / 180) * 60) + " " + k.r1(sin(d * PI / 180) * 60), "#8a5e44", 5, o(.6)); }).join(""), "", 'class="tl-spin" style="animation-duration:5s;transform-origin:0 0"'), "translate(1500 528)") + p("M1478 528L1452 " + ty + "H1474L1500 540L1526 " + ty + "H1548L1522 528Z", "#5a6a7e") + c(1500, 528, 9, "#c8d8e4");
    s += k.flask(896, ty, .9, "#7ad0e8", { kind: "conical", level: 44, bub: 6 }) + k.flask(982, ty, .72, "#ff9ab0", { level: 50 }) + k.g(k.rect(-13, -66, 26, 66, 5, "#fffaf0") + k.line("M-13 -56H13M-13 -46H13M-13 -36H13M-13 -26H13M-13 -16H13", "#e0cdb0", 2.6) + k.rect(-19, -72, 38, 9, 3, "#c8a45a") + k.rect(-19, -5, 38, 9, 3, "#c8a45a"), "translate(1620 " + ty + ")") + k.g(k.rect(-13, -66, 26, 66, 5, "#ffd8dc") + k.line("M-13 -56H13M-13 -46H13M-13 -36H13M-13 -26H13M-13 -16H13", "#e8a8b0", 2.6) + k.rect(-19, -72, 38, 9, 3, "#c8a45a") + k.rect(-19, -5, 38, 9, 3, "#c8a45a"), "translate(1668 " + ty + ")");
    function coat(tie) { return k.path("M-9 -14L0 24L9 -14Z", "#dfe8f4") + k.path("M-4 -8h8l3 28l-7 10l-7 -10z", tie) + k.line("M-11 -14L0 30V140M11 -14L0 30", "#b8c4d8", 3.4) + k.rect(10, 44, 20, 5, 2, "#b8c4d8"); }
    s += k.person({ x: 760, y: 808, s: 1.56, skin: "#f0c4a4", hc: "#5a4038", hair: "side", top: "#fbfaf6", bot: "#4a5068", shoe: "#2a2230", skirt: 42, flare: 10, lean: 12, turn: .85, lit: "r", lc: "#fff0c8", la: .35, da: .3, exp: "smile", glasses: "#4a4254", hL: [66, -112], hR: [90, -130], deco: coat("#a83a4a") });
    s += k.person({ x: 1800, y: 808, s: 1.5, skin: "#f4ccb0", hc: "#a8583a", hair: "bob", top: "#fbfaf6", bot: "#f4ccb0", shoe: "#a83a4a", skirt: 50, flare: 14, lean: -8, turn: -.85, lit: "l", lc: "#fff0c8", la: .35, da: .3, exp: "smile", hL: [-70, -132, 0, k.g(k.rect(-15, -62, 30, 58, 5, "#fffaf0") + k.line("M-15 -52H15M-15 -42H15M-15 -32H15M-15 -22H15M-15 -12H15", "#d8c4a0", 2.6) + k.rect(-22, -68, 44, 9, 3, "#c8a45a") + k.rect(-22, -8, 44, 9, 3, "#c8a45a") + k.line("M-15 -36Q-60 -20 -52 20T-84 74", "#ffffff", 4), "rotate(-8)")], hR: [-30, -92], deco: coat("#c8586a") });
    k.layer(1, s);
    k.layer(1.15, chain(k));
    s = k.g(k.oval(0, 4, 110, 14, "#2a2438", o(.4)) + [0, 1, 2].map(function (n) { return k.g(k.rect(-34, -110, 68, 110, 10, ["#fffaf0", "#ffc8d0", "#c8e4f4"][n]) + k.line("M-34 -92H34M-34 -76H34M-34 -60H34M-34 -44H34M-34 -28H34M-34 -14H34", "#a8948e", 3, o(.5)) + k.rect(-46, -120, 92, 14, 5, "#c8a45a") + k.rect(-46, -6, 92, 14, 5, "#c8a45a"), "translate(" + (n * 104 - 104) + " " + (n % 2 ? 6 : 0) + ")"); }).join(""), "translate(2030 904) scale(1.2)") + k.g(k.rect(-34, -110, 68, 110, 10, "#c8e4f4") + k.line("M-34 -92H34M-34 -76H34M-34 -60H34M-34 -44H34M-34 -28H34", "#8aa8bc", 3, o(.5)) + k.rect(-46, -120, 92, 14, 5, "#c8a45a"), "translate(120 912) scale(1.4)");
    k.layer(1.35, s);
  };
  function chain(k) {
    var s = "", i, x0 = 1010, y0 = 150, pts = []; for (i = 0; i < 16; i++) pts.push([x0 + i * 40, y0 + (i % 2 ? 17 : -17)]);
    s += k.rect(x0 - 50, y0 - 66, 708, 132, 66, "#24304a", k.op(.82)) + k.rect(x0 - 50, y0 - 66, 708, 132, 66, "none", 'stroke="#ffe8c0" stroke-width="4" opacity=".8"');
    s += k.line("M" + pts.map(function (q) { return q.join(" "); }).join("L"), "#dfe8f4", 7);
    pts.forEach(function (q, n) { var t = n === 2 || n === 11 ? 1 : n === 3 || n === 10 ? 2 : 0, col = t === 1 ? "#ff5a5a" : t === 2 ? "#5a9aff" : "#5a6478", R = 13; if (t === 1) s += k.line("M" + q[0] + " " + q[1] + "V" + (q[1] + 27), "#dfe8f4", 6) + k.circ(q[0], q[1] + 28, 10, "#ff5a5a") + k.circ(q[0] - 3, q[1] + 25, 3, "#fff", k.op(.8)); col = t === 1 ? "#5a6478" : col; s += k.circ(q[0], q[1], R, k.dark(col, .3)) + k.circ(q[0] - 1.4, q[1] - 1.6, R * .82, col) + k.circ(q[0] - 4, q[1] - 5, 3.4, "#fff", k.op(.75)); });
    return k.g(s, "", 'class="tl-float"');
  }

  S.graphene = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, j, s, r = k.rng(161);
    k.layer(0, k.sky([[0, "#070720"], [.35, "#16154a"], [.55, "#3a2478"], [.68, "#8a3a98"], [.76, "#ff7ab0"]]) + k.stars(260, 520, 71) + k.sun(1290, 600, 118, "#fff0f6", "#ff8ac0", .14));
    s = ""; [[60, 120, 200], [180, 90, 300], [290, 110, 160], [400, 80, 260], [500, 110, 190], [620, 90, 340], [730, 110, 210], [850, 80, 150], [1700, 100, 170], [1810, 90, 320], [1920, 110, 230], [2030, 80, 380], [2130, 120, 260], [2240, 90, 190]].forEach(function (q, n) { var x = q[0] - q[1] / 2, y = 646 - q[2], a, b, col = n % 2 ? "#1e1a52" : "#2a2064"; s += k.rect(x, y, q[1], q[2], 3, k.lin([k.lite(col, .12), col])) + k.rect(x + q[1] * .7, y, q[1] * .3, q[2], 0, "#120f38", o(.6)); if (q[2] > 300) s += k.line("M" + q[0] + " " + y + "v-46", "#ff9ac8", 4) + c(q[0], y - 48, 5, "#ff5a8a", 'class="tl-tw"'); for (a = 0; a < Math.floor(q[1] / 17) - 1; a++) for (b = 0; b < Math.floor(q[2] / 22); b++) if (r() < .42) s += k.rect(x + 9 + a * 17, y + 10 + b * 22, 9, 10, 1, ["#7ae8ff", "#ffd27a", "#ff9ac8"][Math.floor(r() * 3)], o(.75)); });
    k.layer(.2, s + k.haze(520, 140, "#ff8ac0", .5));

    var hy = 646, cx = 1290, bin = ["", "", "", "", ""], dots = "", shine = "";
    function dot(x, y, z) { z = k.r1(z); return "M" + k.r1(x - z) + " " + k.r1(y) + "a" + z + " " + z + " 0 1 0 " + 2 * z + " 0a" + z + " " + z + " 0 1 0 " + -2 * z + " 0z"; }
    function pj(u, v) { var d = 1 / (.22 + v * .078), w = 8 * Math.sin(u * .9 + v * .7) * d * .25; return [cx + u * 27 * d * 2.4 * .42, hy + 46 * (d - .62) * 1.32 + w * .4, d]; }
    var A = 1, H = Math.sqrt(3) / 2, seen = {};
    for (j = 0; j < 22; j++) for (i = -34; i < 34; i++) {
      var ux = (i * 1.5) * A, uy = (j + (Math.abs(i) % 2 ? .5 : 0)) * 2 * H * A * .62, pts = [];
      for (var q = 0; q < 6; q++) pts.push([ux + cos(q * PI / 3) * A, uy + sin(q * PI / 3) * A * .62]);
      for (q = 0; q < 6; q++) { var a = pts[q], b = pts[(q + 1) % 6], key = [a, b].map(function (z) { return z[0].toFixed(1) + "," + z[1].toFixed(1); }).sort().join("|"); if (seen[key]) continue; seen[key] = 1; if (a[1] < -.2 || b[1] < -.2) continue; var P = pj(a[0], a[1]), Q = pj(b[0], b[1]); if (Math.max(P[0], Q[0]) < -120 || Math.min(P[0], Q[0]) > 2320 || Math.min(P[1], Q[1]) > 930) continue; var lv = P[2] < .7 ? 0 : P[2] < 1 ? 1 : P[2] < 1.5 ? 2 : P[2] < 2.3 ? 3 : 4; if (lv || j % 2 || q % 2) bin[lv] += "M" + k.r1(P[0]) + " " + k.r1(P[1]) + "L" + k.r1(Q[0]) + " " + k.r1(Q[1]); var kd = a[0].toFixed(1) + a[1].toFixed(1); if (!seen[kd] && P[2] > .72) { seen[kd] = 1; dots += dot(P[0], P[1], 1.2 + P[2] * 3); if (P[2] > 1.5) shine += dot(P[0] - P[2], P[1] - P[2] * 1.1, P[2] * 1.1); } }
    }
    s = k.rect(-150, hy, 2500, 300, 0, k.lin([[0, "#6a3a9a"], [.2, "#2a1c66"], [1, "#0c0a30"]])) + k.oval(cx, hy + 6, 700, 60, k.rad([[0, "#ff9ad0", .7], [1, "#ff9ad0", 0]])) + bin.map(function (d, n) { return k.line(d, "#6ae0ff", [1.3, 2, 3, 4.6, 7][n], o([.3, .5, .7, .85, 1][n])); }).join("") + p(dots, "#4ad8ff") + p(shine, "#f0fdff");
    s += k.live(pulses(k, null), function (el, t) { pulses(k, el, t, pj); });
    k.layer(.62, s);

    var gx = 1270, gy = 560;
    s = k.glow(gx, gy - 60, 430, "#7ae8ff", .5, "tl-pu") + k.oval(gx, 800, 260, 24, "#06041c", o(.55));
    s += p("M" + (gx - 190) + " 730L" + (gx - 150) + " 640H" + (gx + 170) + "L" + (gx + 200) + " 730Z", "#4a4a78") + p("M" + (gx - 190) + " 730H" + (gx + 200) + "V788Q" + gx + " 812 " + (gx - 190) + " 788Z", k.lin(["#34345e", "#16143a"])) + p("M" + (gx - 150) + " 640H" + (gx + 170) + "L" + (gx + 174) + " 650H" + (gx - 155) + "Z", "#8a8ac0");
    s += k.rock(gx + 6, 700, 236, 104, ["#5a5a86", "#24224c"], 6); for (i = 0; i < 6; i++) s += k.line("M" + (gx - 96 + i * 4) + " " + (690 - i * 14) + "q90 " + (-10 - i) + " " + (190 - i * 12) + " " + (i % 2 ? 4 : -4), i % 2 ? "#9a9ac8" : "#3a3868", 3, o(.8));
    var tape = "M" + (gx - 246) + " 520C" + (gx - 180) + " 524 " + (gx - 120) + " 600 " + (gx - 10) + " 604C" + (gx + 110) + " 600 " + (gx + 180) + " 524 " + (gx + 250) + " 516";
    s += k.line(tape, "#e8c87a", 64, 'opacity=".34" style="stroke-linecap:butt"') + k.g(k.line(tape, "#fff6d0", 4, o(.85)), "translate(0 -31)") + k.g(k.line(tape, "#fff6d0", 4, o(.6)), "translate(0 31)") + k.line("M" + (gx - 100) + " 588Q" + (gx - 10) + " 618 " + (gx + 84) + " 588", "#2a2850", 40, 'style="stroke-linecap:butt" opacity=".9"') + k.line("M" + (gx - 96) + " 570Q" + (gx - 10) + " 600 " + (gx + 80) + " 570", "#8a8ac8", 4);
    for (i = 0; i < 26; i++) s += c(gx - 80 + r() * 150, 588 + r() * 26, 1.6 + r() * 2.4, "#c8c8f0", o(.7));
    s += k.person({ x: 912, y: 808, s: 1.62, skin: "#f0c4a4", hc: "#6a4a3e", hair: "short", top: "#e8f0fa", bot: "#2a3a68", shoe: "#1a1838", skirt: 22, flare: 5, lean: 14, turn: .85, lit: "r", lc: "#8af0ff", la: .6, da: .5, exp: "smile", hL: [72, -146], hR: [72, -172], deco: k.line("M0 -14V110", "#a8b8d8", 4), collar: "#7ab0e8" });
    s += k.person({ x: 1650, y: 808, s: 1.62, skin: "#eebc9a", hc: "#3a2a38", hair: "messy", top: "#ff7a6a", bot: "#2a2a58", shoe: "#1a1838", skirt: 16, flare: 3, lean: -14, turn: -.85, lit: "l", lc: "#8af0ff", la: .6, da: .5, exp: "wow", glasses: "#2a2850", hL: [-82, -172], hR: [-82, -146] });
    k.layer(1, s);

    s = k.line("M1360 560Q1450 480 1510 336", "#c8f8ff", 4, 'stroke-dasharray="2 13" opacity=".9"') + k.glow(1560, 220, 220, "#7ae8ff", .6) + c(1560, 220, 134, "#e6fbff") + c(1560, 220, 123, k.rad([[0, "#2a3a88"], [1, "#0e1240"]]));
    var hx = "", at = "", sn = {}; for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) { var X = i * 1.5 * 27, Y = (j + (i % 2 ? .5 : 0)) * Math.sqrt(3) * 27; for (q = 0; q < 6; q++) { var a1 = [X + cos(q * PI / 3) * 27, Y + sin(q * PI / 3) * 27], b1 = [X + cos((q + 1) * PI / 3) * 27, Y + sin((q + 1) * PI / 3) * 27]; hx += "M" + k.r1(a1[0]) + " " + k.r1(a1[1]) + "L" + k.r1(b1[0]) + " " + k.r1(b1[1]); var kk = Math.round(a1[0]) + "_" + Math.round(a1[1]); if (!sn[kk] && a1[0] * a1[0] + a1[1] * a1[1] < 15000) { sn[kk] = 1; at += c(a1[0], a1[1], 8, "#1e8ac0") + c(a1[0] - 1, a1[1] - 1, 6.6, "#6ae8ff") + c(a1[0] - 2.4, a1[1] - 2.6, 2.2, "#fff"); } } }
    s += k.g(k.clip("M-118 0a118 118 0 1 0 236 0a118 118 0 1 0 -236 0z", k.g(k.line(hx, "#8af0ff", 4.4) + at, "", 'class="tl-spin" style="animation-duration:90s;transform-origin:0 0"')), "translate(1560 220)");
    k.layer(1.1, s + k.motes(700, 120, 1100, 500, 30, "#8af0ff", .9));
    s = p("M-160 930V868H300L360 930ZM2360 930V862H1960L1890 930Z", "#060418") + k.line("M-160 868H300L360 930M2360 862H1960L1890 930", "#6a5ad8", 4);
    k.layer(1.35, s);
  };
  function pulses(k, el, t, pj) {
    var n = 14, h = "", j; for (j = 0; j < n; j++) { if (!el) h += k.g(k.circ(0, 0, 3, "#6ae0ff", k.op(.28)) + k.circ(0, 0, 1.2, "#ffffff")); else { var f = (t / 5 + j * .27) % 1, P = pj(-22 + (j * 7.3 % 44), 21 * (1 - f)); el.children[j].setAttribute("transform", "translate(" + k.r1(P[0]) + " " + k.r1(P[1]) + ") scale(" + k.r1(1 + P[2] * 1.4) + ")"); el.children[j].setAttribute("opacity", k.r1(Math.min(1, f * 5, (1 - f) * 8) * 10) / 10); } } return h;
  }
})();
