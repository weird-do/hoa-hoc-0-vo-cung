(function () {
  var S = window.Chem.Timeline.scenes;
  function clouds(k, list, col, op) { return k.g(list.map(function (q) { return k.cloud(q[0], q[1], q[2], col, op, q[3]); }).join(""), "", 'class="tl-dr"'); }
  S.clouds = clouds;

  S.earth = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(9);
    k.layer(0, k.sky([[0, "#0d0620"], [.25, "#2a0b36"], [.5, "#6e1838"], [.68, "#c9382e"], [.8, "#ff8a3a"], [.88, "#ffd070"]]) + k.stars(230, 420, 3) + k.glow(1250, 700, 900, "#ff7a2a", .5));
    k.layer(.1, k.moon(690, 215, 138, "#e8c3a6", "#ff9a6a"));
    k.layer(.2, k.live(meteors(k, true), function (el, t) { meteors(k, false, el, t); }));
    var ash = ["#a24a4e", "#6a2a44", "#3a1634"];
    k.layer(.22, clouds(k, [[330, 330, 1.3, 4], [1980, 300, 1.7, 9], [2120, 430, 1.4, 2]], ash, .85), "drift");

    var m1 = ["#7a2a3e", "#3e1430", "#c04a36"], far = "";
    far += k.range(600, 120, k.lin(["#7a2238", "#c8402e"]), 7, 110) + k.mountain(260, 330, 780, 420, 390, m1, 5) + k.mountain(1860, 300, 780, 440, 440, m1, 12) + k.mountain(2230, 380, 780, 330, 330, m1, 17);
    far += k.flow([[262, 334], [250, 400], [276, 470], [240, 600], [262, 760]], 6, 30, 3) + k.flow([[1858, 304], [1874, 380], [1846, 460], [1888, 610], [1860, 760]], 6, 32, 7) + k.haze(560, 200, "#ff7a34", .7);
    k.layer(.35, far);

    var vx = 1290, vy = 296, vb = 770, vd = "M" + (vx - 520) + " " + vb + "C" + (vx - 300) + " " + (vb - 80) + " " + (vx - 160) + " " + (vy + 170) + " " + (vx - 82) + " " + vy + "Q" + vx + " " + (vy + 26) + " " + (vx + 82) + " " + vy + "C" + (vx + 170) + " " + (vy + 180) + " " + (vx + 320) + " " + (vb - 70) + " " + (vx + 560) + " " + vb + "Z", inn = "";
    inn += p("M" + (vx + 10) + " " + vy + "L" + (vx + 60) + " " + (vy + 130) + "L" + (vx + 26) + " " + (vy + 220) + "L" + (vx + 120) + " " + (vy + 330) + "L" + (vx + 80) + " " + vb + "H" + (vx + 600) + "V" + (vy - 20) + "Z", "#2a0e26", o(.72));
    for (i = 0; i < 9; i++) { var q = i / 8 * 2 - 1, bx = vx + q * 470, tx = vx + q * 66; inn += p("M" + tx + " " + (vy + 10) + "Q" + (vx + q * 120) + " " + (vy + 260) + " " + bx + " " + (vb + 10) + "h" + (34 + 20 * Math.abs(q)) + "Q" + (vx + q * 120 + 22) + " " + (vy + 270) + " " + (tx + 7) + " " + (vy + 10) + "Z", i % 2 ? "#a8424a" : "#200a20", o(q < .1 ? .26 : .16)); }
    inn += k.facets(vx - 420, vy + 160, 900, 330, 26, ["#93394a", "#2a0e26", "#7a2a3e"], 6, .7);
    s = k.glow(vx, vy - 20, 460, "#ff8a2a", .8, "tl-fl") + k.smoke(vx, vy - 10, { n: 14, r: 74, h: 330, drift: 260, c: ["#5a2238", "#8e3a40"], op: .85, life: 13 });
    s += k.fountain(vx, vy + 14, { n: 36, w: 210, h: 210, r: 7, c: ["#ffd85a", "#ff9a2a", "#ff5a1a"], life: 2.1 });
    s += p(vd, k.lin([[0, "#7e2c3a"], [.5, "#5a1e34"], [1, "#341028"]])) + k.clip(vd, inn);
    s += k.oval(vx, vy + 6, 82, 15, "#ffb23a") + k.oval(vx, vy + 7, 60, 9, "#fff2a8", 'class="tl-fl"');
    s += k.flow([[vx - 26, vy + 10], [vx - 44, vy + 120], [vx - 22, vy + 220], [vx - 120, vy + 340], [vx - 176, vb + 4]], 20, 54, 5) + k.flow([[vx + 26, vy + 10], [vx + 40, vy + 100], [vx + 24, vy + 190], [vx + 96, vy + 300], [vx + 104, vb + 4]], 22, 66, 8) + k.flow([[vx - 30, vy + 190], [vx + 4, vy + 290], [vx - 14, vb + 4]], 10, 30, 2) + k.flow([[vx + 34, vy + 190], [vx + 130, vy + 280], [vx + 210, vy + 390], [vx + 300, vb + 4]], 10, 34, 4) + k.glow(vx, vb, 420, "#ffb040", .55, "tl-fl");
    k.layer(.6, s);

    var lake = "M-160 742Q300 716 760 738T1500 730T2360 744L2360 930L-160 930Z", pl = "";
    s = p(lake, k.lin([[0, "#ffb23a"], [.3, "#ff6a1a"], [1, "#b81e1a"]])) + k.g(p(lake, "#fff0a0"), "translate(0 -5)", o(.0));
    for (i = 0; i < 46; i++) { var py = 752 + Math.pow(r(), .8) * 150, pw = (30 + r() * 90) * (.4 + (py - 740) / 120), px = -100 + r() * 2400; pl += p(plate(k, px, py, pw, pw * .2, i), "#ffd45a", o(.65)) + p(plate(k, px + 2, py + 3, pw * .94, pw * .18, i), k.lin(["#5a1a2c", "#2c0e22"])) + k.line("M" + k.r1(px - pw * .3) + " " + k.r1(py - pw * .05) + "q" + k.r1(pw * .2) + " " + k.r1(-pw * .06) + " " + k.r1(pw * .4) + " 0", "#a83a3a", 3, o(.6)); }
    s += k.g(pl) + k.bubbles(1290, 800, 900, 40, 18, "#fff0a0", 7, .8) + k.sparks(1250, 760, { n: 30, w: 1500, h: 330, c: "#ffb74a", life: 4.5 });
    k.layer(.85, s);

    s = "";
    [[-20, 890, 420, 170, 3], [300, 905, 260, 92, 6], [1760, 905, 300, 96, 4], [2080, 893, 440, 200, 8], [1000, 915, 210, 54, 2]].forEach(function (q) { s += k.rock(q[0], q[1], q[2], q[3], ["#4e1a30", "#1c0a1c"], q[4]) + k.line("M" + (q[0] - q[2] * .3) + " " + (q[1] - q[3] * .3) + "q" + q[2] * .15 + " " + -q[3] * .2 + " " + q[2] * .22 + " " + q[3] * .12 + "t" + q[2] * .2 + " " + q[3] * .1, "#ff7a2a", 4, 'class="tl-pu"'); });
    k.layer(1.3, s);
  };
  function plate(k, x, y, w, h, seed) { var r = k.rng(seed + 5), a = [], i; for (i = 0; i < 8; i++) { var t = i / 8 * Math.PI * 2; a.push([x + Math.cos(t) * w / 2 * (.8 + r() * .4), y + Math.sin(t) * h / 2 * (.8 + r() * .4)]); } return k.poly(a); }
  var MET = [[300, -40, 520, 340, 9, 0], [980, -60, 420, 300, 6, .35], [1750, -80, -380, 420, 11, .62], [1350, -60, -260, 260, 5, .15], [2150, -30, -460, 330, 7, .82]];
  function meteors(k, make, el, t) {
    if (make) return MET.map(function (m) {
      var a = Math.atan2(m[3], m[2]) * 180 / Math.PI, L = m[4] * 26;
      return "<g>" + k.g(k.path("M0 " + -m[4] + "Q" + -L * .4 + " " + -m[4] * .7 + " " + -L + " 0Q" + -L * .4 + " " + m[4] * .7 + " 0 " + m[4] + "Z", k.lin([[0, "#ff5a1a", 0], [.6, "#ff9a3a", .7], [1, "#fff0b0", 1]], "h")) + k.glow(0, 0, m[4] * 5, "#ffb04a", .8) + k.circ(0, 0, m[4], "#fff4c8"), "rotate(" + k.r1(a) + ")") + "</g>";
    }).join("");
    MET.forEach(function (m, i) { var f = (t / 5.5 + m[5]) % 1, e = el.children[i], q = Math.min(1, f * 1.7); e.setAttribute("transform", "translate(" + k.r1(m[0] + m[2] * q) + " " + k.r1(m[1] + m[3] * q) + ")"); e.setAttribute("opacity", k.r1(Math.max(0, Math.min(1, q * 6, (1 - q) * 5)) * 10) / 10); });
  }

  S.fire = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(4);
    s = k.sky([[0, "#070b26"], [.3, "#10204e"], [.55, "#254a7e"], [.72, "#5a78a0"], [.8, "#c98a7a"], [.86, "#f0a468"]]);
    s += k.g(k.oval(0, 0, 900, 120, k.rad([[0, "#a9b8ff", .3], [.6, "#8a7ae0", .12], [1, "#8a7ae0", 0]])) + k.oval(80, 10, 620, 54, k.rad([[0, "#ffe0f0", .28], [1, "#c0a0ff", 0]])), "translate(800 210) rotate(-24)") + k.stars(420, 600, 8, "#f4f7ff");
    for (i = 0; i < 90; i++) { var u = (r() - .5) * 1500, v = (r() + r() - 1) * 80; s += c(800 + u * .91 + v * .4, 210 - u * .41 + v * .91, .8 + r() * 1.4, "#fff", o(.6)); }
    k.layer(0, s + k.moon(470, 180, 48, "#fff1d0", "#ffe6b0"));
    k.layer(.2, clouds(k, [[250, 480, .9, 5], [860, 520, .7, 3]], ["#8a94c0", "#5a6aa0", "#36467e"], .7), "drift");
    s = k.range(610, 90, k.lin(["#3a4a80", "#8a6a86"]), 3, 150) + k.mountain(200, 420, 680, 330, 360, ["#4e5c92", "#2c3868", "#9a7088", "#dfe6ff", "#9aa6d0"], 6, .28) + k.mountain(700, 460, 680, 300, 340, ["#4e5c92", "#2c3868", "#9a7088", "#dfe6ff", "#9aa6d0"], 14, .24) + k.haze(560, 140, "#f0a070", .55);
    k.layer(.32, s);
    var h1 = [[-160, 660], [150, 640], [500, 662], [820, 652], [1200, 668], [1700, 660], [2360, 650]];
    s = k.hill(h1, k.lin(["#2e3a62", "#1c2446"]), "#8a7a9a", 4);
    [[110, .95], [430, .72], [640, 1.1], [880, .6]].forEach(function (q) { s += acacia(k, q[0], k.yOn(h1, q[0]) + 6, q[1]); });
    k.layer(.5, s);

    var cave = "M2360 -40L1180 -40Q1240 40 1370 66Q1500 84 1580 150Q1690 214 1730 330Q1800 420 1806 540Q1850 640 1838 790L2360 830Z", ci = "";
    ci = k.facets(1180, -60, 1160, 860, 64, ["#9a5648", "#3a2038", "#7a4244", "#54303e"], 12);
    s = p(cave, k.lin([[0, "#3c2440"], [.5, "#6a3a40"], [1, "#a85a3c"]], [1, 0, .2, 1])) + k.clip(cave, ci + k.glow(1420, 620, 640, "#ff8a34", .75, "tl-fl")) + k.line("M1180 -40Q1240 40 1370 66Q1500 84 1580 150Q1690 214 1730 330Q1800 420 1806 540Q1850 640 1838 790", "#ffb066", 6, o(.75));
    [[1420, 80, 40], [1520, 118, 58], [1640, 208, 50], [1330, 62, 26]].forEach(function (q) { s += p("M" + (q[0] - 16) + " " + (q[1] - 12) + "L" + q[0] + " " + (q[1] + q[2]) + "L" + (q[0] + 18) + " " + (q[1] - 4) + "Z", "#7a4242") + p("M" + (q[0] + 2) + " " + (q[1] - 8) + "L" + q[0] + " " + (q[1] + q[2]) + "L" + (q[0] + 18) + " " + (q[1] - 4) + "Z", "#4a283a"); });
    k.layer(.72, s);

    var gr = [[-160, 742], [300, 726], [700, 734], [1000, 742], [1300, 746], [1700, 742], [2360, 730]], fx = 1250, fy = 786;
    s = k.hill(gr, k.lin([[0, "#4e3a56"], [.4, "#302440"], [1, "#160f26"]]), "#a8705e", 5) + k.oval(fx, fy, 720, 100, k.rad([[0, "#ffa24a", .75], [.5, "#e0683a", .35], [1, "#e0683a", 0]]), 'class="tl-fl"');
    for (i = 0; i < 28; i++) { var tx = -60 + i * 84; if (tx > 900 && tx < 1750) continue; s += k.tuft(tx, k.yOn(gr, tx) + 6, .9 + (i % 4) * .15, i % 2 ? "#5a4666" : "#3a2c4e", i); }
    for (i = 0; i < 30; i++) s += k.oval(fx + (r() - .5) * 1200, 768 + r() * 60, 5 + r() * 12, 3 + r() * 4, r() < .5 ? "#a86a4e" : "#2a1c34", o(.6));
    k.layer(.9, s);

    s = k.smoke(fx + 4, fy - 210, { n: 9, r: 36, h: 480, drift: -170, c: ["#4a4468", "#6a5a78"], op: .42, life: 12 });
    [[fx - 86, 26, 14], [fx + 78, 28, -16], [fx, 30, 3]].forEach(function (q, n) { s += k.g(k.rect(-105, -13, 210, 26, 13, n === 2 ? "#5a2e2e" : "#6e3c34") + k.rect(-105, -13, 210, 10, 5, "#a8623e", o(.8)) + k.oval(n ? 103 : -103, 0, 8, 13, "#e8a868") + k.oval(n ? 103 : -103, 0, 4, 7, "#a8623e") + k.rect(-40, -2, 90, 9, 4, "#ff8a2a", 'opacity=".85" class="tl-fl"'), "translate(" + (fx + (n - 1) * 26 * (n === 2 ? 0 : 1)) + " " + (fy - 8 - n * 9) + ") rotate(" + q[2] + ")"); });
    s += k.fire(fx, fy - 10, 176, 270, { sparks: 26, glow: 2.5 });
    for (i = 0; i < 9; i++) s += k.rock(fx - 150 + i * 37, fy + 20 - Math.abs(i - 4) * 4.5 + 4, 46, 27, ["#c07a5c", "#5e3a4a"], i + 21);
    var fur = function (a, b) { var z = "", j; for (j = 0; j < 26; j++) z += k.oval((j * 37 % 62) - 31, 8 + (j * 23 % 88), 4.5, 3, j % 2 ? a : b, o(.6)); return z; };
    s += k.person({ x: 940, y: 800, s: 1.5, skin: "#9a5e42", hc: "#2a1620", hair: "messy", beard: "full", top: "#a8683e", skirt: 20, bare: 1, barefoot: 1, bot: "#8a5038", lit: "r", lc: "#ffb35a", la: .75, turn: .8, exp: "smile", hip: -46, lean: 12, feet: [[-18, 0], [44, 0]], hL: [62, -88], hR: [70, -70], deco: fur("#7a4428", "#d08a50"), brow: "#2a1620" });
    s += k.person({ x: 1560, y: 800, s: 1.5, skin: "#a8684a", hc: "#3a1e26", hair: "messy", top: "#c08a5a", skirt: 34, flare: 8, bare: 1, barefoot: 1, bot: "#a8684a", lit: "l", lc: "#ffb35a", la: .75, turn: -.8, exp: "wow", hL: [-58, -150, 1, k.g(k.rect(-6, -92, 12, 128, 6, "#6e3c34") + k.rect(-6, -92, 5, 128, 3, "#a8623e") + k.flame(0, -86, 34, 74, k.FIRE, 3) + k.glow(0, -110, 90, "#ffb04a", .6, "tl-fl"), "rotate(-14)")], hR: [40, -76], aL: "tl-work", deco: fur("#8a5a38", "#e8b070"), brow: "#2a1620" });
    s += k.person({ x: 1716, y: 806, s: 1.02, skin: "#a8684a", hc: "#2a1620", hair: "messy", top: "#8a5a44", skirt: 26, bare: 1, barefoot: 1, bot: "#a8684a", lit: "l", lc: "#ffb35a", la: .7, turn: -.7, exp: "open", hL: [-44, -96], hR: [36, -96], deco: fur("#6a3c30", "#b87a50"), brow: "#2a1620" });
    s += k.g(p("M0 -34Q20 -14 12 6Q0 14 -12 6Q-20 -14 0 -34Z", "#b0a0b4") + p("M0 -34Q20 -14 12 6Q4 11 0 10L4 -10Z", "#6a5a78"), "translate(1080 816) rotate(38)") + k.g(p("M0 -30Q18 -12 11 6Q0 12 -11 6Q-18 -12 0 -30Z", "#a894a4") + p("M0 -30Q18 -12 11 6Q4 10 0 9L4 -8Z", "#5e4e6c"), "translate(1120 826) rotate(-60)");
    k.layer(1, s);

    s = k.rock(120, 884, 380, 130, ["#33284a", "#150e24"], 4) + k.rock(2090, 890, 420, 170, ["#4a2a3a", "#1c1024"], 6) + k.rock(1860, 902, 200, 62, ["#4a2a3a", "#1c1024"], 3);
    for (i = 0; i < 16; i++) s += k.tuft(280 + i * 50, 900, 1.7 + (i % 4) * .2, "#120c20", i);
    for (i = 0; i < 8; i++) s += k.tuft(1500 + i * 56, 902, 1.6 + (i % 3) * .3, "#170e22", i + 30);
    k.layer(1.35, s);
  };
  S.pottery = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(14);
    k.layer(0, k.sky([[0, "#2c7fb8"], [.3, "#63b7cf"], [.55, "#b9e2d0"], [.72, "#ffe9b8"], [.82, "#ffd29a"]]) + k.sun(560, 250, 62, "#fffbe0", "#fff0b0", .2) + k.wisp(900, 150, 300, "#ffffff", .4) + k.wisp(1700, 90, 260, "#ffffff", .3));
    k.layer(.16, clouds(k, [[980, 250, 1, 4], [200, 180, 1.15, 8], [1720, 230, .9, 6]], ["#ffffff", "#e6f4f2", "#a9d3d8"], .95), "drift");
    function karst(x, y, w, h, a, b, seed) {
      var q = k.rng(seed), L = [], R = [], n = 6, j;
      for (j = 0; j <= n; j++) { var t = j / n, hw = w / 2 * (.24 + .76 * Math.pow(t, .55)) * (j ? .92 + q() * .16 : .7); L.push([x - hw, y - h * (1 - t)]); R.unshift([x + hw, y - h * (1 - t)]); }
      var d = k.smooth(L.concat(R), true), z = p(d, a) + k.clip(d, p("M" + (x + w * .06) + " " + (y - h * 1.1) + "Q" + (x + w * .2) + " " + (y - h * .5) + " " + (x + w * .02) + " " + (y + 40) + "H" + (x + w) + "V" + (y - h * 1.2) + "Z", b, o(.75)) + k.line("M" + (x - w * .2) + " " + (y - h * .74) + "q" + w * .08 + " " + h * .2 + " " + -w * .06 + " " + h * .4 + "M" + (x + w * .2) + " " + (y - h * .6) + "q" + w * .06 + " " + h * .2 + " " + -w * .02 + " " + h * .34, b, 5, o(.5)));
      for (j = 0; j < 7; j++) z += k.oval(x + (q() - .5) * w * .42, y - h * (.93 + q() * .06), w * .1, h * .035, k.mix(b, "#3f8a5a", .5));
      return z;
    }
    s = ""; [[160, 300, 300], [420, 220, 210], [690, 260, 330], [930, 200, 230], [1140, 230, 300], [1390, 210, 240], [1640, 260, 350], [1900, 240, 270], [2130, 280, 340]].forEach(function (q, n) { s += karst(q[0], 640, q[1], q[2], "#8cc6c4", "#6aa8b0", n + 3); });
    k.layer(.24, s + k.haze(440, 230, "#fff0c8", .85));
    s = ""; [[60, 280, 330], [330, 230, 200], [840, 260, 260], [1100, 200, 170], [2060, 300, 360]].forEach(function (q, n) { s += karst(q[0], 670, q[1], q[2], "#5aa39a", "#3a7c80", n + 13); });
    var h1 = [[-160, 640], [240, 622], [640, 648], [1100, 640], [1500, 650], [2360, 630]];
    s += k.haze(540, 150, "#ffeec4", .5) + k.hill(h1, k.lin(["#6fae7e", "#3f7c66"]), "#cfe39a", 4);
    for (i = 0; i < 16; i++) { var px = 60 + i * 92 + r() * 40; s += k.pine(px, k.yOn(h1, px) + 6, 46 + r() * 42, "#3f8068", "#2a5c58"); }
    k.layer(.42, s);
    var riv = "M-160 668Q400 650 860 668T1700 664L2360 670V760Q1800 742 1300 750T-160 764Z";
    k.layer(.56, p(riv, k.lin([[0, "#d9f3e4"], [.4, "#7cc6cc"], [1, "#3f8ea6"]])) + k.clip(riv, k.shimmer(-60, 668, 2300, 90, 46, "#ffffff", 5, .8)) + k.g(p("M-70 0Q0 20 74 -2Q60 26 0 26Q-56 26 -70 0Z", "#7a4a38") + p("M-70 0Q0 14 74 -2Q0 20 -70 0Z", "#b87a50"), "translate(620 716)", 'class="tl-float"'));

    var gr = [[-160, 760], [260, 742], [640, 756], [1000, 748], [1400, 752], [1800, 744], [2360, 736]];
    s = k.hill(gr, k.lin([[0, "#c9a266"], [.3, "#a5764e"], [1, "#5a3a3e"]]), "#ffe2a0", 5);
    s += k.tree(150, 756, 1.75, ["#b9cf6a", "#6fa35a", "#3f7450"], "#6a4538", 5) + k.tree(470, 756, 1.15, ["#e6bf5e", "#c98f48", "#8a5e40"], "#6a4538", 9);
    for (i = 0; i < 30; i++) { var tx = -40 + i * 80; s += k.tuft(tx, k.yOn(gr, tx) + 6, .8 + (i % 4) * .16, i % 2 ? "#8aa35a" : "#5f8a54", i); }
    k.layer(.82, s);
    var cv = "M2360 -40H1700Q1790 60 1800 170Q1870 260 1868 390Q1930 520 1910 640Q1950 720 1930 770L2360 830Z";
    s = p(cv, k.lin(["#8c7a78", "#5a4656"], [0, 0, 1, .6])) + k.clip(cv, k.facets(1700, -60, 640, 880, 48, ["#b09a8a", "#4a384a", "#9c8880"], 5) + p("M1990 800Q1984 520 2120 420Q2260 380 2360 420V830H1990Z", "#2e1e30", o(.85))) + k.line("M1700 -40Q1790 60 1800 170Q1870 260 1868 390Q1930 520 1910 640Q1950 720 1930 770", "#ffe0b0", 6, o(.7));
    [[1742, 30, .9], [1838, 250, 1.1], [1890, 470, .9]].forEach(function (q) { s += k.bush(q[0], q[1] + 20, q[2] * .7, ["#a9c86a", "#5f9458", "#386650"]); });
    k.layer(.9, s);

    var fx = 1300, fy = 786, clay = "#c67a4e";
    s = k.oval(fx, fy, 620, 78, k.rad([[0, "#ffb050", .6], [.6, "#ff8a3a", .2], [1, "#ff8a3a", 0]]), 'class="tl-fl"') + k.oval(fx, fy + 12, 262, 38, "#3a2230") + k.oval(fx, fy + 8, 238, 29, "#1e1020") + k.smoke(fx + 10, fy - 160, { n: 11, r: 38, h: 470, drift: 190, c: ["#b9a9a8", "#ddd0c8"], op: .6, life: 12 });
    for (i = 0; i < 7; i++) s += k.g(k.rect(-74, -9, 148, 18, 9, i % 2 ? "#5a3430" : "#6e4238") + k.rect(-74, -9, 148, 7, 4, "#a86a44", o(.7)) + k.oval(74, 0, 6, 9, "#e0a868"), "translate(" + (fx - 150 + i * 50) + " " + (fy + 2 + (i % 2) * 8) + ") rotate(" + (i % 2 ? -14 : 12) + ")");
    s += k.flame(fx - 150, fy + 4, 74, 128, k.FIRE, 3) + k.flame(fx + 150, fy + 4, 76, 118, k.FIRE, 7) + k.flame(fx - 52, fy, 86, 190, k.FIRE, 5) + k.flame(fx + 62, fy, 88, 200, k.FIRE, 1);
    var early = [[14, 0], [46, 26], [66, 74], [64, 116], [70, 138]], cord = function (y, col) { return [y, 7, col]; };
    s += k.pot(fx - 78, fy + 4, 1.12, "#d8763e", { prof: early, band: [cord(100, "#7a3428")] }) + k.pot(fx + 82, fy + 6, 1.05, "#e08244", { prof: early, band: [cord(98, "#7a3428")] }) + k.pot(fx, fy + 14, 1.26, "#ea9048", { prof: early, band: [cord(104, "#8a3c2a"), cord(74, "#8a3c2a")] });
    s += k.flame(fx - 116, fy + 16, 52, 84, k.FIRE, 11) + k.flame(fx + 122, fy + 16, 54, 80, k.FIRE, 13) + k.flame(fx + 40, fy + 20, 40, 56, k.FIRE, 17) + k.flame(fx - 40, fy + 20, 38, 50, k.FIRE, 19) + k.glow(fx, fy - 70, 330, "#ff9a3a", .5, "tl-fl") + k.sparks(fx, fy - 90, { n: 18, w: 320, h: 300, c: "#ffc05a" });
    for (i = 0; i < 11; i++) s += k.rock(fx - 250 + i * 50, fy + 34 - Math.pow(Math.abs(i - 5) / 5, 2) * 22, 56, 28, ["#c9a68a", "#7a5a5e"], i + 2);
    s += k.pot(1692, 800, .8, clay, { prof: early, band: [cord(96, "#7a3a30")] }) + k.pot(1786, 806, .98, "#b86a48", { prof: early, band: [cord(100, "#6e3230"), cord(66, "#6e3230")] }) + k.pot(1874, 800, .7, "#d08a5a", { prof: early });
    var fur = ""; for (i = 0; i < 24; i++) fur += k.oval((i * 37 % 62) - 31, 6 + (i * 23 % 88), 4, 3, i % 2 ? "#8a6a4a" : "#e8c890", o(.55));
    s += k.oval(918, 812, 150, 15, "#8a5a3e") + k.oval(918, 808, 142, 12, "#d8b078");
    s += k.person({ x: 862, y: 806, s: 1.48, skin: "#d89a6e", hc: "#2e1c28", hair: "bun", top: "#b88a5a", bot: "#d89a6e", skirt: 22, bare: 1, barefoot: 1, hip: -48, lean: 14, turn: .85, lit: "r", lc: "#ffd08a", la: .6, exp: "smile", feet: [[-26, 0], [46, 0]], hL: [66, -62], hR: [84, -40], aL: "tl-work", aR: "tl-work", deco: fur, hat: k.line("M-37 -14Q0 -28 37 -14", "#e85a4a", 6) });
    s += k.pot(988, 806, .86, "#b0785a", { prof: early, fill: "#7a4a3e" }) + k.rock(1062, 812, 62, 30, ["#c08a68", "#8a5a4e"], 9) + k.rock(1092, 816, 40, 20, ["#c08a68", "#8a5a4e"], 4);
    s += k.person({ x: 1590, y: 806, s: 1.46, skin: "#c8875a", hc: "#2a1822", hair: "messy", beard: "full", top: "#8a6a5a", bot: "#c8875a", skirt: 24, bare: 1, barefoot: 1, lean: -8, turn: -.8, lit: "l", lc: "#ffc27a", la: .65, exp: "smile", hL: [-52, -104], hR: [-30, -96], deco: fur, last: k.g(k.rect(-72, -12, 128, 13, 6, "#6e4238") + k.rect(-66, -2, 128, 13, 6, "#8a5642") + k.rect(-76, 8, 128, 13, 6, "#5a3430") + k.oval(-72, -6, 4, 6, "#e0a868") + k.oval(-66, 4, 4, 6, "#e0a868") + k.oval(-76, 14, 4, 6, "#e0a868"), "translate(-36 -112) rotate(-8)") });
    k.layer(1, s);
    s = k.rock(60, 894, 340, 96, ["#7a5a56", "#3c2a3a"], 4) + k.rock(2120, 896, 420, 130, ["#6a4e52", "#33243a"], 6);
    for (i = 0; i < 34; i++) if (i < 9 || i > 23 || i % 2) s += k.tuft(-20 + i * 68, 904, 1.7 + (i % 5) * .2, i % 3 ? "#2f4a3e" : "#456a4a", i + 5);
    for (i = 0; i < 9; i++) { var gx = 230 + i * 60; s += k.line("M" + gx + " 905q" + (i % 2 ? 8 : -8) + " -40 " + (i % 2 ? 4 : -4) + " -74", "#456a4a", 4) + c(gx + (i % 2 ? 4 : -4), 828, 9, i % 3 ? "#ffd56a" : "#ff8a7a") + c(gx + (i % 2 ? 4 : -4), 828, 4, "#fff4d0"); }
    k.layer(1.35, s);
  };

  S.ferment = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(24);
    k.layer(0, k.sky([[0, "#1a3a5e"], [.25, "#3f6a86"], [.48, "#c98a6e"], [.62, "#ffb765"], [.76, "#ffe2a0"]]) + k.sun(900, 500, 70, "#fff6d0", "#ffd27a", .16) + k.wisp(400, 240, 320, "#ffd9a8", .45) + k.wisp(1380, 170, 300, "#ffc89a", .35));
    k.layer(.16, clouds(k, [[560, 180, 1, 3], [1500, 250, 1.2, 8], [1980, 170, .9, 5]], ["#ffe6c0", "#f0ab84", "#a8708a"], .9), "drift");
    k.layer(.26, k.birds(1040, 300, 1, "#5a4058", 5) + k.range(610, 90, k.lin(["#7a7a92", "#d99a78"]), 12, 200) + k.haze(490, 190, "#ffd58a", .7));
    var h1 = [[-160, 640], [300, 618], [700, 640], [1200, 628], [1700, 640], [2360, 616]];
    s = k.hill(h1, k.lin(["#8a8a54", "#556a4a"]), "#ffe08a", 4);
    [[150, .9], [330, .72], [560, .8], [1130, .62], [1420, .78], [1660, .7], [1950, 1]].forEach(function (q, n) { s += k.hut(q[0], k.yOn(h1, q[0]) + 14, q[1], [n % 2 ? "#a87a56" : "#b88a60", n % 2 ? "#c99a52" : "#d8ab5a"]); });
    s += k.smoke(330, 520, { n: 6, r: 15, h: 150, drift: 70, c: ["#d9b8a0"], op: .5, life: 10 }) + k.smoke(1420, 520, { n: 6, r: 15, h: 150, drift: 70, c: ["#d9b8a0"], op: .5, life: 11 });
    k.layer(.44, s);
    s = "";
    for (i = 0; i < 4; i++) { var y = 660 + i * 22; s += p("M-160 " + y + "Q600 " + (y - 14) + " 1200 " + (y + 4) + "T2360 " + (y - 4) + "V" + (y + 40) + "H-160Z", k.lin([[0, "#ffd98a"], [.4, "#a8a878"], [1, "#4f7a78"]])) + p("M-160 " + (y + 16) + "Q600 " + (y + 2) + " 1200 " + (y + 20) + "T2360 " + (y + 12) + "v14Q1700 " + (y + 34) + " 1200 " + (y + 32) + "T-160 " + (y + 30) + "Z", "#6a8a48"); }
    for (i = 0; i < 150; i++) { var rx = -80 + r() * 2360, ry = 672 + Math.floor(r() * 4) * 22; s += k.line("M" + k.r1(rx) + " " + ry + "l-5 -15M" + k.r1(rx) + " " + ry + "v-19M" + k.r1(rx) + " " + ry + "l5 -14", i % 2 ? "#8fb45a" : "#5f8a48", 2.6); }
    k.layer(.6, s);

    var gr = [[-160, 768], [260, 752], [700, 762], [1200, 756], [1700, 760], [2360, 748]];
    s = k.hill(gr, k.lin([[0, "#c08e58"], [.3, "#94623f"], [1, "#4c2c36"]]), "#ffd88a", 5);
    for (i = 0; i < 26; i++) { var tx = -40 + i * 92; s += k.tuft(tx, k.yOn(gr, tx) + 6, .9 + (i % 4) * .15, i % 2 ? "#8a9a4e" : "#5f7a48", i); }
    k.layer(.84, s);
    s = k.rect(1770, 40, 34, 760, 8, k.lin(["#a8744a", "#5a3636"], "h")) + k.rect(2140, 40, 34, 760, 8, k.lin(["#a8744a", "#5a3636"], "h")) + p("M1570 190Q1760 60 1960 -60H2360V20Q1900 60 1570 190Z", "#7a4c3c") + p("M1570 190Q1760 60 1960 -60H2040Q1800 60 1610 182Z", "#b07a48") + p("M1560 200Q1880 80 2360 0V-40Q1880 50 1590 150Z", "#d8a656");
    for (i = 0; i < 26; i++) s += k.line("M" + (1590 + i * 30) + " " + (188 - i * 7.6) + "l-12 34", i % 2 ? "#b8843e" : "#e8bc68", 7);
    s += k.rect(1790, 420, 380, 16, 6, "#8a5a42") + k.rect(1790, 430, 380, 7, 3, "#5a3636");
    [[1840, .62, "#b8704a"], [1930, .7, "#c98a5a"], [2030, .56, "#a86048"], [2110, .66, "#c07a50"]].forEach(function (q) { s += k.pot(q[0], 420, q[1], q[2], { band: [74, 8, "#6e3230"] }); });
    [[1850, 0], [1910, 1], [1980, 0], [2050, 1]].forEach(function (q) { var a = q[0]; s += k.line("M" + a + " 130v64", "#8a6a4a", 3) + k.oval(a - 8, 214, 10, 24, "#e8c868") + k.oval(a + 8, 218, 10, 26, "#d0a850") + k.oval(a, 226, 10, 26, "#f0d880"); });
    k.layer(.92, s);

    var jx = 1250, jy = 806, js = 2.35, prof = [[34, 0], [66, 34], [78, 80], [62, 122], [36, 142], [44, 158]];
    s = k.glow(jx, jy - 160, 520, "#ffd070", .3) + k.pot(jx, jy, js, "#c4744a", { prof: prof, band: [[128, 9, "#6e3230"]], fill: "#7a3040" });
    var cut = k.vessel(jx, jy - 22, [[62, 0], [132, 60], [162, 150], [142, 214], [112, 250]], "#5a1e34");
    s += k.path(cut.d, "#f0b98a", 'stroke="#f0b98a" stroke-width="13" stroke-linejoin="round"') + k.path(cut.d, k.lin([[0, "#3a1830"], [.24, "#5a2038"], [1, "#4a1a34"]])) + k.clip(cut.d, k.rect(jx - 200, jy - 226, 400, 220, 0, k.lin([[0, "#ffcf6a"], [.3, "#f09a44"], [1, "#b84a3e"]])) + k.oval(jx, jy - 226, 160, 13, "#fff0c0") + k.live(foam(k, jx, jy - 230), function (el, t) { for (var j = 0; j < el.children.length; j++) el.children[j].setAttribute("cy", k.r1(jy - 230 + (j % 3) * 5 + Math.sin(t * 1.6 + j) * 2.4)); }) + fruit(k, jx, jy) + k.bubbles(jx, jy - 40, 250, 180, 34, "#fff6d8", 8, .85)) + k.path(cut.d, "none", 'stroke="#fff" stroke-opacity=".3" stroke-width="3"');
    s += k.bubbles(jx, jy - 372, 90, 120, 9, "#ffe9b0", 9, .6);
    s += k.person({ x: 938, y: 808, s: 1.5, skin: "#dda074", hc: "#241826", hair: "bun", top: "#5a8a78", bot: "#4a5a5e", skirt: 50, flare: 12, belt: "#e8b860", barefoot: 1, lean: 8, turn: .85, lit: "l", lc: "#ffe0a0", la: .5, exp: "smile", hL: [60, -128], hR: [78, -150], aL: "tl-work", aR: "tl-work", deco: k.line("M-40 62q40 14 80 0", "#ffd98a", 5) + k.line("M-40 76q40 14 80 0", "#e8785a", 5), last: k.g(k.pot(0, 0, .34, "#d8925a", {}) + k.line("M16 -44Q34 -30 32 10", "#ffc23a", 8) + k.line("M16 -44Q34 -30 32 10", "#fff0a0", 3), "translate(84 -128) rotate(34)") });
    s += k.person({ x: 1566, y: 808, s: 1.5, skin: "#c98a5e", hc: "#241826", hair: "topknot", beard: "goatee", top: "#c9603e", bot: "#5a3a44", skirt: 34, flare: 8, belt: "#3a2a3a", barefoot: 1, lean: -4, turn: -.8, lit: "l", lc: "#ffdf9a", la: .55, exp: "shut", hL: [-34, -142, 1, p("M-24 -12Q0 -2 24 -12Q18 14 0 14Q-18 14 -24 -12Z", "#a85a40") + k.oval(0, -12, 24, 6, "#ffc25a")], hR: [38, -86], deco: k.line("M-26 -14L20 60", "#ffd98a", 6) });
    s += k.g(k.oval(0, 8, 78, 12, "#120a1e", o(.3)) + p("M-66 -20Q0 6 66 -20Q52 22 0 22Q-52 22 -66 -20Z", "#a86a48") + p("M-60 -20Q0 0 60 -20Q0 -52 -60 -20Z", "#f4ecd8") + k.oval(-14, -26, 12, 4, "#fff") + k.oval(18, -24, 14, 4, "#fff"), "translate(1080 818)");
    s += k.g(k.oval(0, 14, 74, 10, "#120a1e", o(.3)) + comb(k) + c(66, 2, 14, "#d8343e") + c(84, 6, 12, "#b82438") + c(74, -10, 11, "#f0555a") + c(62, -2, 3, "#ffb0a0"), "translate(1430 816)");
    k.layer(1, s);

    s = k.line("M" + (jx + 100) + " " + (jy - 190) + "L1500 380", "#fff0c0", 4, 'stroke-dasharray="2 13" opacity=".9"') + k.glow(1610, 290, 230, "#ffe0a0", .55) + c(1610, 290, 128, "#fff4d6") + c(1610, 290, 117, k.rad([[0, "#ffd98a"], [1, "#e88a4a"]]));
    var ys = ""; [[-52, -30, 27, 1], [22, -58, 23, 0], [44, 12, 31, 1], [-26, 44, 25, 1], [-84, 34, 17, 0], [78, -48, 15, 0]].forEach(function (q, n) { ys += k.g(k.oval(q[0], q[1], q[2], q[2] * .84, "#fff2cc") + k.oval(q[0] + 2, q[1] + 3, q[2] * .84, q[2] * .68, "#f0c890") + c(q[0] + q[2] * .2, q[1], q[2] * .3, "#c9785a") + k.oval(q[0] - q[2] * .4, q[1] - q[2] * .36, q[2] * .2, q[2] * .12, "#fff") + (q[3] ? c(q[0] + q[2] * .98, q[1] - q[2] * .62, q[2] * .42, "#fff2cc") + c(q[0] + q[2] * 1, q[1] - q[2] * .58, q[2] * .32, "#f0c890") : ""), "", 'class="tl-float" style="animation-delay:-' + n * .8 + 's"'); });
    k.layer(1.1, s + k.g(ys, "translate(1610 290)"));
    s = ""; for (i = 0; i < 40; i++) { var qx = -60 + i * 60; s += i % 2 && qx > 700 && qx < 1700 ? "" : k.tuft(qx, 904, 1.8 + (i % 5) * .2, i % 3 ? "#2e2a30" : "#4a4a3a", i + 5); }
    k.layer(1.35, k.rock(2060, 898, 360, 100, ["#5a3a44", "#2a1a2c"], 4) + s);
  };
  function foam(k, x, y) { var s = "", i; for (i = 0; i < 17; i++) s += k.circ(x - 150 + i * 19, y, 11 + i * 7 % 9, i % 2 ? "#fff6dc" : "#ffe6b0"); return s; }
  function fruit(k, x, y) { var s = ""; [[-70, -36], [-40, -26], [-8, -30], [30, -26], [62, -40], [-92, -58], [88, -62], [8, -52], [-30, -50]].forEach(function (q, i) { var c = ["#8a2a6a", "#c92a4a", "#6a2a7a"][i % 3]; s += k.circ(x + q[0], y + q[1], 16, k.dark(c, .3)) + k.circ(x + q[0] - 2, y + q[1] - 2, 13, c) + k.circ(x + q[0] - 6, y + q[1] - 7, 3.6, "#fff", k.op(.6)); }); return s; }
  function comb(k) {
    var d = "M-70 8Q-76 -40 -30 -52Q20 -62 40 -26Q50 6 30 14Q-20 24 -70 8Z", s = "", i, j;
    for (j = 0; j < 5; j++) for (i = 0; i < 9; i++) { var x = -72 + i * 15 + (j % 2 ? 7.5 : 0), y = -46 + j * 13, h = []; for (var a = 0; a < 6; a++) h.push([x + 7 * Math.sin(a * Math.PI / 3), y + 7 * Math.cos(a * Math.PI / 3)]); s += k.path(k.poly(h), (i + j) % 3 ? "#c9781e" : "#ffd45a"); }
    return k.path(d, "#ffb52e", 'stroke="#ffd98a" stroke-width="5"') + k.clip(d, s) + k.path("M10 10q4 22 10 0z", "#ffb52e");
  }
  function acacia(k, x, y, s) {
    var c = "#141a36", o = k.path("M-7 0Q-3 -50 -24 -104L-14 -106Q-2 -70 3 -58Q10 -86 38 -110L44 -104Q14 -66 9 0Z", c);
    [[-52, -112, 58, 15], [30, -122, 74, 18], [-6, -134, 60, 15], [66, -108, 40, 11]].forEach(function (q) { o += k.oval(q[0], q[1], q[2], q[3], c) + k.oval(q[0] - 8, q[1] - 5, q[2] * .7, q[3] * .45, "#4a5688", k.op(.6)); });
    return k.at(x, y, s, o);
  }
})();
