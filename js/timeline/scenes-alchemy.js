(function () {
  var S = window.Chem.Timeline.scenes;

  S.distill = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(61);
    k.layer(0, k.sky([[0, "#0a1440"], [.35, "#22306e"], [.6, "#5a4a92"], [.74, "#d07a8a"], [.84, "#ffb67a"]]) + k.stars(330, 620, 44) + k.moon(560, 230, 44, "#fff3d0", "#ffe0b0"));
    function dome(x, y, w, h, col) { return k.rect(x - w / 2, y - h * .5, w, h * .5 + 10, 2, col) + k.rect(x + w * .1, y - h * .5, w * .4, h * .5 + 10, 0, k.dark(col, .3)) + p("M" + (x - w * .56) + " " + (y - h * .5) + "Q" + (x - w * .66) + " " + (y - h * .92) + " " + x + " " + (y - h * 1.2) + "Q" + (x + w * .66) + " " + (y - h * .92) + " " + (x + w * .56) + " " + (y - h * .5) + "Z", k.lite(col, .18)) + p("M" + x + " " + (y - h * 1.2) + "Q" + (x + w * .66) + " " + (y - h * .92) + " " + (x + w * .56) + " " + (y - h * .5) + "H" + (x + w * .12) + "Q" + (x + w * .3) + " " + (y - h * .9) + " " + x + " " + (y - h * 1.2) + "Z", k.dark(col, .25)) + k.line("M" + x + " " + (y - h * 1.2) + "v-20", "#ffd27a", 4) + k.rect(x - w * .1, y - h * .34, w * .2, h * .34, w * .1, "#ffd27a", o(.75)); }
    function minaret(x, y, h, col) { return k.rect(x - 10, y - h, 20, h, 2, col) + k.rect(x + 2, y - h, 8, h, 0, k.dark(col, .35)) + k.rect(x - 16, y - h * .82, 32, 9, 3, k.lite(col, .3)) + p("M" + (x - 13) + " " + (y - h) + "Q" + x + " " + (y - h - 46) + " " + (x + 13) + " " + (y - h) + "Z", "#4aa0a8"); }
    s = "";
    [[420, 130, 170, "#4a4a92"], [640, 90, 120, "#5a4e96"], [930, 160, 220, "#4a4a92"], [1160, 100, 130, "#5a4e96"], [1500, 170, 210, "#4a4a92"], [1720, 110, 140, "#5a4e96"]].forEach(function (q) { s += dome(q[0], 660, q[1] * 1.15, q[2] * 1.45, q[3]); });
    s += minaret(690, 660, 330, "#6a68b0") + minaret(850, 660, 390, "#6a68b0") + minaret(1250, 660, 360, "#6a68b0") + minaret(1370, 660, 300, "#6a68b0") + minaret(260, 660, 360, "#6a68b0");
    for (i = 0; i < 40; i++) { var bw = 40 + r() * 60, bh = 40 + r() * 70, bx = r() * 2200; s += k.rect(bx, 710 - bh, bw, bh, 2, i % 2 ? "#3a3c80" : "#444488") + (i % 2 ? k.rect(bx + bw * .4, 710 - bh * .7, 8, 12, 2, "#ffd27a", o(.85)) : ""); }
    k.layer(.14, s + k.haze(540, 200, "#ff9a8a", .3));

    function arch(x, w, top, bot) { var h = w / 2; return "M" + (x - h) + " " + bot + "V" + (top + w * .78) + "C" + (x - h * 1.18) + " " + (top + w * .42) + " " + (x - h * .7) + " " + (top + w * .12) + " " + x + " " + top + "C" + (x + h * .7) + " " + (top + w * .12) + " " + (x + h * 1.18) + " " + (top + w * .42) + " " + (x + h) + " " + (top + w * .78) + "V" + bot + "Z"; }
    var A = [[230, 330], [760, 330], [1290, 330]], wall = "M-160 -40H2360V760H-160Z", holes = A.map(function (a) { return arch(a[0], a[1], 130, 640); }).join("");
    s = p(wall + holes, k.lin([[0, "#14405a"], [.45, "#1d6470"], [1, "#0f3346"]]), 'fill-rule="evenodd"');
    var tile = "";
    for (i = 0; i < 40; i++) { var tx = -140 + i * 62; tile += p("M0 -24L7 -7L24 0L7 7L0 24L-7 7L-24 0L-7 -7Z", i % 2 ? "#e8b85a" : "#4ac0b8", 'transform="translate(' + tx + ' 62)"') + p("M0 -24L7 -7L24 0L7 7L0 24L-7 7L-24 0L-7 -7Z", "#f0785a", 'opacity=".8" transform="translate(' + (tx + 31) + ' 62) scale(.5)"'); }
    s += k.rect(-150, 26, 2500, 72, 0, "#0d2c40") + tile + k.rect(-150, 22, 2500, 7, 0, "#e8b85a") + k.rect(-150, 96, 2500, 7, 0, "#e8b85a");
    A.forEach(function (a) { var d = arch(a[0], a[1], 130, 640); s += k.line(d, "#0c2a3c", 34) + k.line(d, "#d8a85a", 22) + k.line(d, "#fff0c0", 4, o(.7)) + k.line(d, "#c0563e", 9, 'stroke-dasharray="26 26"'); s += k.rect(a[0] - a[1] / 2 - 24, 640, a[1] + 48, 18, 4, "#e8b85a") + k.rect(a[0] - a[1] / 2 - 24, 652, a[1] + 48, 9, 3, "#7a4a3a"); });
    for (i = 0; i < 90; i++) { var wx = -120 + r() * 2450, wy = 120 + r() * 610; if (A.some(function (a) { return Math.abs(wx - a[0]) < a[1] / 2 + 50; })) continue; s += k.g(p("M0 -13L13 0L0 13L-13 0Z", i % 2 ? "#2f8a8e" : "#17505e", o(.7)), "translate(" + k.r1(wx) + " " + k.r1(wy) + ")"); }
    s += k.shelf(1590, 300, 420, { seed: 5, H: 96, c: "#8a5a44", kind: "bottles" }) + k.shelf(1590, 450, 420, { seed: 9, H: 92, c: "#8a5a44" }) + k.shelf(1590, 600, 420, { seed: 14, H: 92, c: "#8a5a44", kind: "bottles" });
    k.layer(.34, s);
    s = k.rect(-150, 742, 2500, 200, 0, k.lin([[0, "#7a4038"], [.4, "#54283a"], [1, "#1e1430"]])) + k.rect(-150, 738, 2500, 7, 0, "#e8b85a");
    for (i = 0; i < 28; i++) for (var j = 0; j < 3; j++) { var q = 18 + j * 13, yy = 762 + j * 38, xx = 1250 + (i - 14 + (j % 2) * .5) * (96 + j * 30); s += p(k.poly([[xx - q * 1.6, yy], [xx, yy - q * .55], [xx + q * 1.6, yy], [xx, yy + q * .55]]), i % 2 ? "#a85a44" : "#e8b85a", o(.38)); }
    s += p("M560 812L700 764H1840L1990 812Z", "#a8323e") + p("M610 806L722 770H1816L1940 806Z", "none", 'stroke="#ffd27a" stroke-width="5"') + p("M560 812H1990V822H560Z", "#5a1a2e");
    for (i = 0; i < 58; i++) s += k.rect(566 + i * 24.6, 820, 5, 13, 2, "#ffd27a");
    k.layer(.7, s);
    s = "";
    [[500, 210, .9], [1030, 176, 1.05], [1560, 214, .85]].forEach(function (q) { s += k.line("M" + q[0] + " -20V" + q[1], "#e8b85a", 3) + k.glow(q[0], q[1] + 40, 170, "#ffc25a", .75, "tl-fl") + k.at(q[0], q[1], q[2], p("M-10 0h20l6 12h-32z", "#e8b85a") + p("M-30 34Q-26 12 0 10Q26 12 30 34Q26 66 0 76Q-26 66 -30 34Z", "#ffdf9a") + p("M-30 34Q-26 12 0 10V76Q-26 66 -30 34Z", "#ffb63e", o(.6)) + k.line("M-30 34H30M-18 14Q-24 40 -12 70M18 14Q24 40 12 70M0 10V76", "#c0803a", 4) + p("M-8 76h16l-8 18z", "#e8b85a")); });
    k.layer(.8, s);

    var tx0 = 850, ty = 660;
    s = k.table(tx0, ty, 780, 146, "#a8603e", { drawers: 4 });
    var bx = 1130;
    s += k.g(k.rect(-74, -64, 148, 64, 8, k.lin(["#c0785a", "#5a3040"], "h")) + k.bricks(-70, -58, 142, 56, ["#e6a878", "#6a3a40"], 5, .6, 34) + p("M-26 0v-24q0-20 26-20t26 20v24z", "#2a1220"), "translate(" + bx + " " + ty + ")") + k.flame(bx, ty - 2, 42, 44, k.FIRE, 3) + k.glow(bx, ty - 30, 190, "#ff9a3a", .65, "tl-fl");
    var cu = [[0, "#6a2a2e"], [.2, "#d8784a"], [.38, "#ffd0a0"], [.55, "#c8643e"], [1, "#54202e"]];
    s += k.oval(bx, ty - 64, 84, 13, "#8a4438") + k.vessel(bx, ty - 64, [[58, 0], [92, 34], [92, 86], [54, 118], [40, 128]], k.lin(cu, "h")).svg + k.rect(bx - 48, ty - 200, 96, 14, 5, k.lin(cu, "h"));
    s += p("M" + (bx - 46) + " " + (ty - 200) + "C" + (bx - 84) + " " + (ty - 250) + " " + (bx - 58) + " " + (ty - 318) + " " + bx + " " + (ty - 330) + "C" + (bx + 60) + " " + (ty - 322) + " " + (bx + 86) + " " + (ty - 268) + " " + (bx + 80) + " " + (ty - 236) + "Q" + (bx + 60) + " " + (ty - 206) + " " + (bx + 46) + " " + (ty - 200) + "Z", k.lin(cu, "h")) + c(bx, ty - 334, 11, "#ffd0a0") + c(bx + 2, ty - 332, 9, "#c8643e");
    var sp = "M" + (bx + 62) + " " + (ty - 290) + "Q" + (bx + 170) + " " + (ty - 270) + " " + (bx + 296) + " " + (ty - 122);
    s += k.line(sp, "#54202e", 30) + k.line(sp, "#c8643e", 24) + k.g(k.line(sp, "#ffd0a0", 7, o(.9)), "translate(-3 -6)");
    s += k.oval(bx, ty - 100, 60, 8, "#ffe0b0", o(.35));
    var fx = bx + 306;
    s += k.rect(fx - 48, ty - 26, 96, 26, 6, "#7a4a44") + k.rect(fx - 48, ty - 26, 96, 9, 4, "#c0805e") + k.flask(fx, ty - 26, 1.05, "#ff9ab8", { level: 58, bub: 0, glow: 120, gc: "#ff9ab8" });
    s += k.live([0, 1, 2].map(function () { return k.path("M0 -9Q7 2 0 7Q-7 2 0 -9Z", "#ffd0e0"); }).join(""), function (el, t) { for (var j = 0; j < 3; j++) { var f = (t / 1.5 + j / 3) % 1, y = ty - 118 + f * f * 42; el.children[j].setAttribute("transform", "translate(" + (fx - 3) + " " + k.r1(y) + ") scale(" + k.r1(.5 + f * .6) + ")"); el.children[j].setAttribute("opacity", f > .96 ? 0 : 1); } });
    s += k.bottle(890, ty, 74, "#5ab0a8", 0) + k.bottle(938, ty, 58, "#e8785a", 2) + k.g(p("M-52 -34H52L38 0H-38Z", "#c08a4e") + p("M10 -34H52L38 0H8Z", "#7a4a3a") + k.line("M-48 -22H48M-44 -11H44", "#7a4a3a", 3) + [[-34, -40, 1], [-12, -46, 0], [12, -44, 1], [34, -40, 0], [0, -56, 1], [-22, -54, 0], [22, -56, 0]].map(function (q) { return rose(k, q[0], q[1], q[2]); }).join(""), "translate(1012 " + ty + ")");
    s += k.paper(1496, ty - 46, 88, 58, 12) + k.g(p("M0 0L26 -64Q36 -58 30 -46L6 2Z", "#fff6e0"), "translate(1560 " + (ty - 8) + ")");
    s += k.person({ x: 1730, y: 806, s: 1.56, skin: "#c08a60", hc: "#2a1c28", hair: "short", beard: "full", top: "#3a56a0", bot: "#3a56a0", shoe: "#c0563e", skirt: 58, flare: 14, belt: "#e8b85a", lean: -12, turn: -.85, lit: "l", lc: "#ffc27a", la: .6, exp: "smile", hL: [-64, -118, 0, k.line("M0 0L-26 14", "#fff6e0", 5)], hR: [-40, -82], cuff: "#ffd27a", deco: k.line("M0 -20V150", "#ffd27a", 8) + k.line("M-50 122q50 14 100 0", "#ffd27a", 6), hat: turban("#f6ecd4", "#e8485a") });
    s += k.person({ x: 730, y: 808, s: 1.4, skin: "#a8704a", hc: "#241826", hair: "short", top: "#c8643e", bot: "#6a3a44", shoe: "#3a2430", skirt: 40, flare: 10, belt: "#4ac0b8", lean: 12, turn: .85, lit: "r", lc: "#ffc27a", la: .55, exp: "smile", hL: [58, -118, 0, rose(k, 14, -8, 1) + rose(k, 24, 4, 0)], hR: [72, -104], aL: "tl-work", hat: k.path("M-37 -12Q-34 -48 0 -48Q34 -48 37 -12Q0 -24 -37 -12Z", "#4ac0b8") + k.path("M4 -48Q34 -48 37 -12Q24 -18 12 -19Q22 -36 4 -48Z", "#2a7a84") + k.line("M-36 -13Q0 -25 36 -13", "#ffd27a", 5) });
    k.layer(1, s);
    s = k.pot(120, 908, 1.5, "#1f5a70", { band: [84, 12, "#e8b85a"], fill: "#081a28" }) + k.pot(300, 912, .9, "#7a3a44", {}) + k.pot(2090, 908, 1.45, "#1a4c62", { band: [84, 12, "#e8b85a"], fill: "#081a28" });
    for (i = 0; i < 7; i++) s += rose(k, 380 + i * 34, 884 + (i % 3) * 9, i % 2, 1.2);
    k.layer(1.35, s);
  };
  function rose(k, x, y, a, q) { var col = a ? "#ff6a8a" : "#e8405e"; return k.g(k.circ(0, 0, 14, k.dark(col, .3)) + k.circ(-2, -2, 12, col) + k.line("M-6 -2a6 6 0 1 1 6 6M-2 -4a3 3 0 1 1 3 4", k.lite(col, .5), 2.4) + k.path("M10 8q12 0 14 9q-12 2 -14 -9z", "#4f9a5a"), "translate(" + x + " " + y + ") scale(" + (q || 1) + ")"); }
  function turban(a, b) {
    var k = window.Chem.Timeline;
    return k.path("M-38 -8C-50 -30 -34 -60 0 -62C34 -60 50 -30 38 -8Q0 -28 -38 -8Z", a) + k.path("M8 -61C34 -58 50 -30 38 -8Q28 -14 18 -17Q34 -40 8 -61Z", k.dark(a, .28)) + k.line("M-40 -18Q-10 -46 30 -52M-36 -10Q6 -30 40 -34M-34 -36Q-10 -56 14 -59", k.dark(a, .3), 3.4) + k.circ(-2, -36, 6, b) + k.circ(-3.6, -37.6, 2, "#fff");
  }

  S.gunpowder = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(72);
    k.layer(0, k.sky([[0, "#0c0a30"], [.3, "#23215c"], [.55, "#553a84"], [.72, "#b0568a"], [.84, "#f0987e"]]) + k.stars(300, 560, 51) + k.moon(680, 210, 78, "#ffeec6", "#ffd9a0"));
    k.layer(.16, S.clouds(k, [[330, 300, 1.1, 5], [1060, 170, .8, 9], [1860, 260, 1.3, 2]], ["#a88ac0", "#6e5aa0", "#453a7e"], .75), "drift");
    var m = ["#5e4a92", "#3c3272", "#a0608e", "#d8c8ec", "#9a8ac6"];
    s = k.mountain(300, 260, 700, 330, 300, m, 5, .16) + k.mountain(880, 330, 700, 260, 280, m, 11, .14) + k.mountain(1420, 210, 700, 330, 350, m, 16, .18) + k.mountain(1990, 280, 700, 330, 330, m, 23, .16);
    k.layer(.26, s + k.haze(440, 220, "#f0a0a0", .7));
    function pagoda(x, y, sc, n) {
      var z = "", h = 0, w = 120, j; for (j = 0; j < n; j++) { var hh = 58 - j * 5; z += k.rect(-w * .36, -h - hh, w * .72, hh, 2, "#8a3a4a") + k.rect(w * .08, -h - hh, w * .28, hh, 0, "#4e2240") + k.rect(-w * .12, -h - hh * .72, w * .24, hh * .72, 3, "#ffc65a", 'class="tl-pu"') + k.rect(-w * .3, -h - hh * .7, w * .1, hh * .4, 2, "#ffc65a", o(.8)) + p("M" + -w * .72 + " " + (-h - hh + 4) + "Q" + -w * .42 + " " + (-h - hh - 4) + " " + -w * .3 + " " + (-h - hh - 24) + "H" + w * .3 + "Q" + w * .42 + " " + (-h - hh - 4) + " " + w * .72 + " " + (-h - hh + 4) + "Q" + w * .66 + " " + (-h - hh + 12) + " " + w * .5 + " " + (-h - hh + 10) + "H" + -w * .5 + "Q" + -w * .66 + " " + (-h - hh + 12) + " " + -w * .72 + " " + (-h - hh + 4) + "Z", "#2c2a5a") + p("M0 " + (-h - hh - 24) + "H" + w * .3 + "Q" + w * .42 + " " + (-h - hh - 4) + " " + w * .72 + " " + (-h - hh + 4) + "Q" + w * .66 + " " + (-h - hh + 12) + " " + w * .5 + " " + (-h - hh + 10) + "H" + w * .1 + "Z", "#1a183e") + k.line("M" + -w * .72 + " " + (-h - hh + 4) + "Q" + -w * .42 + " " + (-h - hh - 4) + " " + -w * .3 + " " + (-h - hh - 24), "#ff9a7a", 3, o(.8)); h += hh + 18; w *= .86; }
      return k.at(x, y, sc, z + k.line("M0 " + (-h + 6) + "v-44", "#ffc65a", 5) + c(0, -h - 10, 6, "#ffc65a"));
    }
    var h1 = [[-160, 660], [200, 610], [480, 650], [900, 640], [1300, 664], [1700, 640], [2050, 590], [2360, 630]];
    s = k.hill(h1, k.lin(["#3c2f6c", "#221c48"]), "#d87a90", 4);
    for (i = 0; i < 22; i++) { var px = r() * 2300 - 40; s += k.pine(px, k.yOn(h1, px) + 8, 50 + r() * 60, "#2e2a62", "#1a183e"); }
    s += pagoda(1880, 624, 1.25, 5) + pagoda(300, 628, .8, 4) + k.haze(600, 120, "#e08a9a", .5);
    k.layer(.46, s);
    s = k.wisp(200, 660, 480, "#f0b8c0", .35) + k.wisp(1300, 640, 460, "#f0b8c0", .3);
    k.layer(.55, k.g(s, "", 'class="tl-dr"'), "drift");
    s = k.rect(-150, 752, 2500, 180, 0, k.lin([[0, "#7a5478"], [.35, "#4a345e"], [1, "#1c1636"]])) + k.rect(-150, 748, 2500, 7, 0, "#ffc0a0");
    for (i = -9; i <= 9; i++) s += k.line("M" + (1250 + i * 130) + " 754L" + (1250 + i * 290) + " 930", "#2c2048", 3.4, o(.55));
    [782, 826, 884].forEach(function (y) { s += k.line("M-150 " + y + "H2360", "#2c2048", 3.4, o(.5)); });
    for (i = 0; i < 19; i++) { var rx = -100 + i * 130; if (rx > 1000 && rx < 1500) continue; s += k.rect(rx, 640, 16, 116, 3, "#c8443e") + k.rect(rx + 9, 640, 7, 116, 2, "#7a2238") + c(rx + 8, 636, 11, "#ffb45a"); }
    [[-150, 1150], [1490, 870]].forEach(function (q) { s += k.rect(q[0], 660, q[1], 13, 4, "#e05a48") + k.rect(q[0], 668, q[1], 6, 3, "#7a2238") + k.rect(q[0], 706, q[1], 10, 4, "#c8443e"); });
    k.layer(.78, s);
    function lantern(x, y, q) { return k.line("M" + x + " -30V" + (y - 40 * q), "#3a2448", 3) + k.glow(x, y, 130 * q, "#ff7a3a", .7, "tl-fl") + k.at(x, y, q, k.oval(0, 0, 38, 32, "#e8382e") + k.oval(-8, -4, 25, 26, "#ff6a3e") + k.oval(-12, -7, 11, 17, "#ffc06a", o(.9)) + k.line("M-20 -27Q-30 0 -20 27M20 -27Q30 0 20 27M0 -32V32", "#a81e2a", 2.6) + k.rect(-17, -39, 34, 9, 3, "#ffc65a") + k.rect(-17, 30, 34, 9, 3, "#ffc65a") + k.line("M0 40v28M-6 40v20M6 40v20", "#ffc65a", 3)); }
    s = p("M2360 -60H1580Q1690 60 1800 74Q2080 92 2360 90Z", "#241e4a") + p("M1580 -60Q1690 60 1800 74Q2080 92 2360 90V104Q2060 108 1790 90Q1660 70 1552 -60Z", "#ff9a6a") + k.rect(1960, 96, 32, 700, 4, k.lin(["#d8483e", "#6a1e34"], "h")) + k.rect(1948, 764, 56, 28, 5, "#8a7a94");
    s += lantern(1700, 190, 1) + lantern(1860, 238, 1.15) + lantern(2090, 220, 1.2);
    k.layer(.92, s);

    var fx = 1250, fy = 800;
    s = k.glow(fx, fy - 250, 720, "#ffb84a", .85, "tl-fl") + k.oval(fx, fy + 8, 420, 44, "#ffb84a", o(.35)) + k.smoke(fx, fy - 290, { n: 14, r: 70, h: 430, drift: 120, c: ["#6a4a7a", "#b07a8a"], op: .75, life: 9 });
    var rays = ""; for (i = 0; i < 18; i++) { var a = -Math.PI * (.04 + .92 * i / 17), L = 250 + (i * 53 % 130); rays += p(k.poly([[Math.cos(a - .045) * 60, Math.sin(a - .045) * 60], [Math.cos(a) * L, Math.sin(a) * L], [Math.cos(a + .045) * 60, Math.sin(a + .045) * 60]]), i % 2 ? "#ffe07a" : "#ff9a3a", o(.8)); }
    s += k.g(k.g(rays, "", 'class="tl-fl"'), "translate(" + fx + " " + (fy - 220) + ")");
    var burst = function (R, n, z) { var q = [], j; for (j = 0; j < n * 2; j++) { var a = j / n * Math.PI, d = j % 2 ? R * .62 : R * (.88 + (j * 37 % 20) / 80); q.push([Math.cos(a) * d, Math.sin(a) * d * .94]); } return z ? k.smooth(q, true) : k.poly(q); };
    s += k.g(p(burst(178, 11), "#ff6a24") + p(burst(136, 11), "#ffb03a") + p(burst(92, 10), "#ffe88a") + c(0, 0, 44, "#fffbe6"), "translate(" + fx + " " + (fy - 236) + ")", 'class="tl-boom" style="transform-origin:0 0"');
    s += k.fountain(fx, fy - 226, { n: 44, w: 560, h: 210, r: 6, c: ["#fff2a8", "#ffc23e", "#ff7a2a", "#ff4a3a"], life: 1.7 });
    s += k.oval(fx, fy + 8, 176, 20, "#160e2a", o(.5)) + p("M" + (fx - 98) + " " + fy + "l18 -80h22l-12 80zM" + (fx + 98) + " " + fy + "l-18 -80h-22l12 80zM" + (fx - 13) + " " + (fy + 10) + "v-70h26v70z", "#3e4a5e") + k.pot(fx, fy - 44, 1.36, "#5e7078", { prof: [[40, 0], [88, 30], [98, 74], [92, 96], [100, 106]], band: [64, 12, "#c8a45a"], fill: "#fff0a8" }) + k.rect(fx - 146, fy - 214, 24, 44, 6, "#5e7078") + k.rect(fx + 122, fy - 214, 24, 44, 6, "#3e4a5e");
    s += k.flame(fx - 36, fy + 4, 50, 54, k.FIRE, 3) + k.flame(fx + 38, fy + 4, 50, 50, k.FIRE, 8);
    var rob = function (col, trim) { return k.path("M-14 -14L6 24L-10 160H-60V-14Z", k.dark(col, .1)) + k.line("M-13 -14L8 26L-2 150M13 -14L-2 12", trim, 8); };
    s += k.person({ x: 912, y: 806, s: 1.54, skin: "#e6b088", hc: "#241a34", hair: "topknot", beard: "goatee", top: "#3a6aa0", bot: "#2e4a7a", skirt: 56, flare: 14, belt: "#ffc65a", lean: -20, hx: -26, turn: .8, lit: "r", lc: "#ffd27a", la: .8, exp: "wow", hL: [34, -164], hR: [62, -142], cuff: "#d8e6f4", deco: rob("#3a6aa0", "#d8e6f4") });
    s += k.person({ x: 1606, y: 808, s: 1.48, skin: "#dca27a", hc: "#241a34", hair: "topknot", top: "#c0563e", bot: "#8a3a3e", skirt: 56, flare: 14, belt: "#3a2a44", lean: 20, hx: 26, turn: -.8, lit: "l", lc: "#ffd27a", la: .8, exp: "wow", hL: [-62, -146], hR: [66, -152, 1], cuff: "#ffe0b0", deco: rob("#c0563e", "#ffe0b0") });
    s += k.g(k.oval(0, 6, 56, 8, "#160e2a", o(.4)) + p("M-44 0Q-20 -34 0 -36Q24 -32 46 0Q0 10 -44 0Z", "#ffe24a") + p("M4 -36Q24 -32 46 0Q26 6 12 6Z", "#c89a2a"), "translate(1060 824)") + k.g(p("M-34 0Q-14 -26 0 -28Q18 -24 36 0Q0 8 -34 0Z", "#f0f4fa") + p("M4 -28Q18 -24 36 0Q20 5 10 5Z", "#b0b8d0"), "translate(1430 826)") + k.g(p("M-34 0Q-14 -26 0 -28Q18 -24 36 0Q0 8 -34 0Z", "#4a4458") + p("M4 -28Q18 -24 36 0Q20 5 10 5Z", "#241e38"), "translate(1510 830)");
    k.layer(1, s);
    s = k.rock(90, 896, 330, 120, ["#3a2c5a", "#150f2c"], 4) + k.rock(2110, 898, 380, 130, ["#3a2c5a", "#150f2c"], 7) + k.pine(260, 912, 250, "#241e4a", "#120e2a") + k.pine(1950, 912, 210, "#241e4a", "#120e2a");
    k.layer(1.35, s);
  };

  S.phosphorus = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(83), G = "#9dffc0";
    k.layer(0, k.rect(-150, -40, 2500, 980, 0, "#0a0f24") + k.rect(200, 60, 800, 620, 0, k.lin(["#101f4a", "#2c4a80"])) + k.g(k.stars(120, 400, 9), "translate(0 40)") + k.moon(700, 230, 66, "#eef4e0", "#c0e0ff"));
    var wh = "M-160 -40H2360V770H-160Z", win = "M560 520V300Q560 180 700 110Q840 180 840 300V520Z";
    s = p(wh + win, k.lin([[0, "#1a2036"], [.5, "#2f3450"], [1, "#1c1f38"]]), 'fill-rule="evenodd"') + k.bricks(-150, -20, 700, 780, ["#454b6c", "#20243e", "#3a4060"], 7, .5, 96) + k.bricks(860, -20, 1480, 780, ["#454b6c", "#20243e", "#3a4060"], 13, .5, 96) + k.bricks(560, 540, 290, 220, ["#454b6c", "#20243e"], 3, .5, 96);
    s += k.line(win, "#12162a", 30) + k.line(win, "#5a628a", 15) + k.line("M700 116V520M560 320H840M560 420H840M630 154V520M770 154V520", "#12162a", 9) + k.rect(530, 520, 340, 22, 4, "#5a628a") + k.rect(530, 535, 340, 9, 3, "#12162a");
    s += p("M-160 -40V120Q600 -40 1250 -30T2360 120V-40Z", "#12162a") + p("M980 -40Q1010 180 960 300L1000 300Q1060 130 1130 -40Z", "#1a1e36") + p("M1890 -40Q1870 180 1930 300L1890 300Q1810 130 1760 -40Z", "#1a1e36");
    s += k.glow(1290, 520, 760, G, .5, "tl-pu");
    s += k.shelf(1520, 300, 420, { seed: 21, H: 96, c: "#5a4a5a", cols: ["#5ab08a", "#c8a45a", "#5a7ab0", "#b0586a"], kind: "bottles" }) + k.shelf(1520, 440, 420, { seed: 25, H: 90, c: "#5a4a5a", cols: ["#8a6a4a", "#5a7ab0", "#b0586a", "#c8a45a"] });
    k.layer(.3, s);
    k.layer(.36, k.beam([[560, 300], [700, 112], [840, 300], [1240, 780], [760, 780]], "#a8ccff", .3));
    s = k.rect(-150, 752, 2500, 190, 0, k.lin([[0, "#474a68"], [.3, "#2c2e4a"], [1, "#0e1024"]])) + k.rect(-150, 749, 2500, 5, 0, "#8a9ac0", o(.6));
    for (i = 0; i < 60; i++) { var fy0 = 766 + Math.pow(r(), 1.2) * 130, fw = 60 + (fy0 - 750) * 1.1; s += k.oval(r() * 2300 - 40, fy0, fw * .6, fw * .13, i % 2 ? "#3e4262" : "#262a44", o(.6)); }
    s += k.oval(1290, 806, 560, 66, k.rad([[0, G, .6], [.6, G, .16], [1, G, 0]]), 'class="tl-pu"');
    k.layer(.6, s);

    var ox = 960, oy = 800;
    s = k.g(k.rect(-120, -230, 240, 232, 8, k.lin(["#9a5a4c", "#3e2438"], "h")) + k.bricks(-114, -222, 230, 220, ["#c8785a", "#5a3040", "#a8644e"], 6, .7, 50) + k.rect(-132, -244, 264, 20, 6, "#c8785a") + k.rect(-132, -230, 264, 8, 3, "#5a3040") + p("M-50 2V-52Q-50 -98 0 -98Q50 -98 50 -52V2Z", "#1e0e1c") + p("M-40 2V-50Q-40 -86 0 -86Q40 -86 40 -50V2Z", k.rad([[0, "#ffe27a"], [.5, "#ff8a2a"], [1, "#a8281e"]], .5, .9, .9)), "translate(" + ox + " " + oy + ")") + k.flame(ox - 16, oy, 46, 74, k.FIRE, 4) + k.flame(ox + 18, oy, 42, 62, k.FIRE, 9) + k.glow(ox, oy - 40, 230, "#ff8a3a", .55, "tl-fl") + k.rect(ox - 34, oy - 600, 68, 330, 4, k.lin(["#7a4a4c", "#30203a"], "h")) + k.bricks(ox - 32, oy - 590, 64, 340, ["#a8644e", "#4a2c40"], 4, .6, 34);
    var ry = oy - 244, rt = "M" + (ox - 62) + " " + (ry - 50) + "C" + (ox - 66) + " " + (ry - 120) + " " + (ox + 20) + " " + (ry - 138) + " " + (ox + 74) + " " + (ry - 104) + "C" + (ox + 160) + " " + (ry - 96) + " " + (ox + 300) + " " + (ry - 92) + " " + (ox + 314) + " " + (ry + 16) + "L" + (ox + 290) + " " + (ry + 16) + "C" + (ox + 284) + " " + (ry - 56) + " " + (ox + 170) + " " + (ry - 58) + " " + (ox + 66) + " " + (ry - 44) + "C" + (ox + 62) + " " + (ry + 6) + " " + (ox - 58) + " " + (ry + 10) + " " + (ox - 62) + " " + (ry - 50) + "Z";
    s += p(rt, "#d0f0e8", o(.22)) + k.clip(rt, k.rect(ox - 80, ry - 46, 160, 60, 0, k.lin(["#e0a84a", "#8a5a2e"])) + k.oval(ox, ry - 46, 66, 8, "#ffd88a") + k.bubbles(ox, ry, 100, 46, 10, "#ffe6a8", 6, .7)) + p(rt, "none", 'stroke="#e6fff6" stroke-opacity=".6" stroke-width="4"') + k.line("M" + (ox - 44) + " " + (ry - 70) + "q10 -36 46 -42", "#fff", 7, o(.6));
    var gx = 1262, gy = 746;
    s += k.g(p("M-58 58L-30 -6H-20L-44 58ZM58 58L30 -6H20L44 58Z", "#3a3450") + k.rect(-44, -10, 88, 13, 5, "#6a628a"), "translate(" + gx + " 744)");
    s += k.glow(gx, 640, 420, G, .95, "tl-pu") + k.glow(gx, 660, 160, "#f0fff0", .95) + k.flask(gx, gy - 12, 1.5, "#c8ffd8", { level: 62, bub: 12, glow: 110, gc: "#eafff0" });
    for (i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2; s += k.line("M" + k.r1(gx + Math.cos(a) * 128) + " " + k.r1(664 + Math.sin(a) * 128) + "L" + k.r1(gx + Math.cos(a) * (i % 2 ? 176 : 156)) + " " + k.r1(664 + Math.sin(a) * (i % 2 ? 176 : 156)), "#e6ffee", 5, 'opacity=".7" class="tl-tw"'); }
    s += k.smoke(gx, 520, { n: 8, r: 26, h: 330, drift: 60, c: ["#5ab08a", "#a8f0c8"], op: .45, life: 10 });
    s += k.person({ x: 1560, y: 806, s: 1.62, skin: "#e8b894", hc: "#8a7a78", hair: "bob", beard: "full", bc: "#a89a94", top: "#6a3a4e", bot: "#3a2a44", skirt: 58, flare: 20, hip: -48, feet: [[-20, 0], [34, 0]], lean: -16, turn: -.85, lit: "l", lc: G, la: .85, da: .6, exp: "wow", hL: [-76, -122, 1], hR: [-52, -86], cuff: "#e8d8c0", collar: "#f0e6d0", deco: k.line("M0 -14V130", "#c8a45a", 7), hat: k.path("M-42 -16Q-46 -58 -4 -60Q44 -62 42 -14Q0 -30 -42 -16Z", "#4a3050") + k.path("M-45 -10Q-46 -28 0 -30Q46 -28 45 -10Q0 -24 -45 -10Z", "#b08a6a") + k.path("M10 -29Q46 -28 45 -10Q28 -16 14 -18Z", "#6a4a4e") });
    function barrel(x, y, q) { var d = "M-46 0Q-62 -58 -46 -116H46Q62 -58 46 0Q0 14 -46 0Z"; return k.at(x, y, q, k.oval(0, 4, 60, 10, "#060814", o(.5)) + p(d, k.lin(["#a87a50", "#7a4e40", "#33203a"], "h")) + k.clip(d, k.line("M-30 -120Q-40 -58 -30 10M-10 -120V10M12 -120V10M32 -120Q40 -58 32 10", "#3e2838", 3.4) + k.line("M-70 -92Q0 -82 70 -92M-70 -24Q0 -12 70 -24", "#9aa0b8", 9)) + k.oval(0, -116, 46, 11, "#5a3a3c") + k.oval(0, -115, 38, 8, "#e8c85a")); }
    s += barrel(1800, 806, 1.1) + barrel(1916, 818, 1.2) + barrel(700, 806, 1);
    k.layer(1, s);
    s = k.table(1960, 780, 500, 200, "#4a3444", {}) + k.candle(2060, 780, 1.2, 62) + k.g(k.rect(-60, -18, 120, 18, 3, "#6a3a4a") + k.rect(-56, -34, 112, 17, 3, "#3a5a6a") + k.rect(-50, -48, 100, 15, 3, "#8a6a3a"), "translate(2190 780)") + k.rect(-150, 880, 2500, 60, 0, "#080a18", o(.8));
    s += barrel(90, 906, 1.6) + barrel(260, 912, 1.15);
    k.layer(1.35, s);
  };
})();
