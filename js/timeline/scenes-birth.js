(function () {
  var S = window.Chem.Timeline.scenes;

  function panel(k, x, y, w, h, c, trim) { return k.rect(x, y, w, h, 4, k.dark(c, .12)) + k.line("M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "Z", trim, 4) + k.line("M" + (x + 10) + " " + (y + 10) + "h" + (w - 20) + "v" + (h - 20) + "h" + (20 - w) + "Z", k.lite(c, .3), 2, k.op(.7)); }
  function bellJar(k, x, y, w, h, inside, glow) {
    var d = "M" + (x - w / 2) + " " + y + "V" + (y - h * .55) + "Q" + (x - w / 2) + " " + (y - h) + " " + x + " " + (y - h) + "Q" + (x + w / 2) + " " + (y - h) + " " + (x + w / 2) + " " + (y - h * .55) + "V" + y + "Z";
    return (glow || "") + k.path(d, "#e6f6ff", k.op(.2)) + inside + k.path(d, "none", 'stroke="#f4fcff" stroke-opacity=".75" stroke-width="4"') + k.circ(x, y - h - 8, 9, "#e6f6ff", k.op(.7)) + k.line("M" + (x - w * .36) + " " + (y - h * .16) + "V" + (y - h * .56) + "Q" + (x - w * .34) + " " + (y - h * .82) + " " + (x - w * .1) + " " + (y - h * .9), "#fff", w * .045, k.op(.7)) + k.oval(x, y, w / 2 + 14, 11, "#c0905a") + k.oval(x, y - 3, w / 2 + 14, 10, "#e8c088", k.op(.5));
  }

  S.oxygen = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(91), wall = "#5f8a7e";
    s = k.rect(-150, -40, 2500, 820, 0, k.lin([[0, "#3e6a66"], [.6, wall], [1, "#46705f"]], [1, 0, 0, 1]));
    for (i = 0; i < 26; i++) s += k.rect(-130 + i * 96, -40, 44, 620, 0, "#7aa894", o(.16));
    for (i = 0; i < 7; i++) s += panel(k, -120 + i * 350, 600, 320, 130, "#4a6a5c", "#8ab09a");
    s += k.rect(-150, 574, 2500, 14, 3, "#a8c8a8") + k.rect(-150, 584, 2500, 7, 0, "#35544c") + k.rect(-150, -40, 2500, 50, 0, "#e8dcc0") + k.rect(-150, 6, 2500, 12, 0, "#b8a888");
    var hills = c(760, 170, 46, "#fff8d0") + k.glow(760, 170, 210, "#fff0b0", .9) + k.cloud(960, 200, .6, ["#ffffff", "#f0f8ff", "#c8e0f0"], .95, 3) + k.cloud(640, 300, .5, ["#ffffff", "#f0f8ff", "#c8e0f0"], .9, 6) + p("M560 420Q720 360 860 400T1100 380V600H560Z", "#a8cf8a") + p("M560 460Q700 420 880 452T1100 430V600H560Z", "#7ab070") + k.tree(690, 470, .62, ["#a8d070", "#6aa85a", "#3f7a50"], "#6a4a3a", 3) + k.tree(980, 462, .5, ["#a8d070", "#6aa85a", "#3f7a50"], "#6a4a3a", 8) + k.rect(800, 414, 70, 40, 2, "#e8d0b0") + p("M790 416L835 384L880 416Z", "#b0604a") + k.rect(838, 356, 14, 34, 1, "#e8d0b0");
    s += k.window(610, 110, 400, 420, { arch: "round", sky: ["#6ac0e8", "#bfe8f4", "#fff4d0"], frame: "#f0e6d2", nx: 4, ny: 4, view: hills });
    s += p("M560 40Q540 330 480 590H560Q600 330 610 40Z", "#c8584a") + p("M590 40Q580 330 524 590H560Q600 330 610 40Z", "#8a3240") + p("M1060 40Q1080 330 1140 590H1060Q1020 330 1010 40Z", "#c8584a") + p("M1030 40Q1040 330 1096 590H1060Q1020 330 1010 40Z", "#8a3240") + k.rect(520, 30, 580, 16, 8, "#d8a858") + c(516, 38, 13, "#e8c070") + c(1104, 38, 13, "#e8c070");
    s += k.shelf(1560, 250, 460, { seed: 31, H: 98, c: "#8a5a40", kind: "books" }) + k.shelf(1560, 400, 460, { seed: 37, H: 96, c: "#8a5a40" }) + k.g(k.rect(0, 0, 150, 116, 4, "#c8984a") + k.rect(12, 12, 126, 92, 2, "#e8f0e0") + p("M12 80Q50 50 80 72T138 60V104H12Z", "#7ab0a0") + c(104, 38, 12, "#ffd88a"), "translate(1230 130)") + k.g(k.oval(0, 0, 50, 50, "#c8984a") + c(0, 0, 41, "#f6ecd6") + k.line("M0 0V-26M0 0L18 10", "#4a3040", 4) + c(0, 0, 4, "#4a3040"), "translate(1450 170)");
    k.layer(.28, s);
    s = k.planks(740, ["#b07a50", "#5a3a3a", "#6e4638"], 1250) + k.oval(1250, 830, 640, 60, "#7a3a44", o(.75)) + k.oval(1250, 828, 590, 50, "none", 'stroke="#e8c088" stroke-width="5" opacity=".8"');
    k.layer(.6, s + k.beam([[620, 210], [1000, 130], [1500, 860], [900, 900]], "#fff4c0", .26));

    var ty = 640, lx = 1130, ly = 420, tx = 1320, tyy = ty - 74;
    s = k.table(900, ty, 720, 168, "#a8653e", { drawers: 3 });
    s += p(k.poly([[790, 120], [986, 112], [lx + 74, ly - 70], [lx - 74, ly + 70]]), k.lin([[0, "#fff6c8", .05], [1, "#fff6c8", .62]]), 'class="tl-pu"') + p(k.poly([[lx - 72, ly + 66], [lx + 72, ly - 66], [tx + 3, tyy], [tx - 3, tyy + 4]]), k.lin([[0, "#fff6c0", .7], [1, "#ffffff", 1]], [0, 0, 1, 1]), 'class="tl-pu"');
    s += k.g(k.rect(-8, 100, 16, ty - ly - 108, 4, "#c8984a") + k.rect(1, 100, 7, ty - ly - 108, 3, "#8a5a34") + p("M-64 " + (ty - ly) + "q64 -40 128 0z", "#c8984a") + p("M6 " + (ty - ly - 20) + "q34 2 58 20h-58z", "#8a5a34") + c(0, 104, 13, "#e8c070"), "translate(" + lx + " " + ly + ")") + k.g(k.oval(0, 0, 32, 104, "#8a5a34") + k.oval(-3, 0, 29, 100, "#e8c070") + k.oval(-2, 0, 23, 91, k.lin(["#f4fdff", "#a8dcf0", "#e6fbff"])) + k.line("M-13 -56Q-19 -10 -12 44", "#fff", 7), "translate(" + lx + " " + ly + ") rotate(43)");
    s += k.glow(tx, tyy, 170, "#fff2a0", .95, "tl-fl");
    s += bellJar(k, tx, ty - 12, 176, 224, k.oval(tx, ty - 26, 60, 10, "#8a94a8") + k.oval(tx, ty - 29, 54, 7, "#dfe6f0") + p("M" + (tx - 40) + " " + (ty - 32) + "Q" + (tx - 16) + " " + (tyy + 2) + " " + tx + " " + tyy + "Q" + (tx + 18) + " " + (tyy + 4) + " " + (tx + 42) + " " + (ty - 32) + "Q" + tx + " " + (ty - 22) + " " + (tx - 40) + " " + (ty - 32) + "Z", "#ff6a3a") + p("M" + (tx + 4) + " " + tyy + "Q" + (tx + 18) + " " + (tyy + 4) + " " + (tx + 42) + " " + (ty - 32) + "Q" + (tx + 24) + " " + (ty - 26) + " " + (tx + 10) + " " + (ty - 26) + "Z", "#b8302e") + c(tx, tyy + 2, 11, "#fffbe0", 'class="tl-fl"') + [[-30, -36], [24, -34], [36, -40]].map(function (q) { return c(tx + q[0], ty + q[1] + 6, 6, "#c8d2e0") + c(tx + q[0] - 2, ty + q[1] + 4, 2, "#fff"); }).join("") + k.bubbles(tx, tyy, 100, 130, 16, "#bfeaff", 9, .85) + o2(k, tx - 30, ty - 150) + o2(k, tx + 36, ty - 118) + o2(k, tx + 6, ty - 184));
    s += bellJar(k, 1510, ty - 6, 150, 190, k.rect(1502, ty - 74, 18, 66, 4, "#fff3d6") + k.flame(1511, ty - 76, 34, 82, ["#ffb03a", "#ffe27a", "#ffffff"], 3), k.glow(1510, ty - 110, 210, "#ffd86a", .9, "tl-fl"));
    s += k.bottle(960, ty, 92, "#7ac0d8", 0, { label: 1 }) + k.bottle(1016, ty, 70, "#e8a04a", 2);
    s += k.g(k.oval(0, 0, 25, 17, "#e6e0ea") + k.oval(5, 4, 19, 11, "#b8aec4", o(.6)) + c(-22, -5, 11, "#e6e0ea") + c(-26, -16, 6, "#f0b0b8") + c(-15, -17, 6, "#f0b0b8") + c(-27, -6, 2, "#241326") + c(-33, -2, 2.4, "#e8808a") + k.line("M24 4q22 2 26 -14", "#e8a0a8", 3.4), "translate(1420 " + (ty - 18) + ")", 'class="tl-float"');
    s += k.person({ x: 780, y: 806, s: 1.56, skin: "#f0c4a0", hc: "#d8d2dc", hair: "wig", top: "#3a3f58", bot: "#2c3048", shoe: "#1e1c2e", skirt: 26, flare: 8, lean: 14, turn: .85, lit: "r", lc: "#fff0b8", la: .6, exp: "wow", hL: [68, -148], hR: [84, -96], cuff: "#f6f0e2", brow: "#a89aa8", collar: "#fbf6ea", deco: k.path("M-12 -14L-8 92H8L12 -14Z", "#5a6284") + k.line("M0 -8V84", "#c8a858", 3, 'stroke-dasharray="3 13"') });
    k.layer(1, s);
    k.layer(1.15, k.motes(700, 200, 800, 500, 34, "#fff8d8", .9));
    s = p("M-160 930V720Q-60 700 30 740Q100 790 96 930Z", "#7a3a40") + p("M-160 930V760Q-70 740 10 774Q64 810 62 930Z", "#a8524a") + k.g(k.rect(-120, -22, 240, 24, 4, "#5a3a52") + k.rect(-108, -44, 220, 23, 4, "#c8984a") + k.rect(-96, -68, 200, 25, 4, "#3f6a72"), "translate(2060 900)") + k.g(k.rect(-60, -20, 120, 20, 3, "#a8524a"), "translate(1850 902)");
    k.layer(1.35, s);
  };
  function o2(k, x, y) { return k.g(k.circ(9, 2, 12, "#c8283a") + k.circ(-8, 0, 12, "#e8404a") + k.circ(-11, -4, 4, "#ffb0a8") + k.circ(6, -2, 4, "#ff9a98"), "translate(" + x + " " + y + ")", 'class="tl-float" style="animation-delay:-' + (x % 5) + 's"'); }

  S.lavoisier = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, W = "#aebfe0";
    s = k.rect(-150, -40, 2500, 820, 0, k.lin([[0, "#8a9cc8"], [.5, W], [1, "#c8cce8"]], [1, 0, 0, 1]));
    s += k.rect(-150, -40, 2500, 66, 0, "#f6efe0") + k.rect(-150, 20, 2500, 8, 0, "#d8a858");
    for (i = 0; i < 40; i++) s += c(-130 + i * 62, 8, 9, "#e6d4b0") + c(-130 + i * 62, 8, 4, "#d8a858");
    [[-140, 220], [340, 160], [1260, 300], [2080, 240]].forEach(function (q) { s += panel(k, q[0], 80, q[1], 480, W, "#d8b468") + p("M" + (q[0] + q[1] / 2 - 26) + " 100q26 -26 52 0q-26 18 -52 0z", "#d8b468"); });
    s += k.rect(-150, 596, 2500, 14, 3, "#f6efe0"); for (i = 0; i < 8; i++) s += panel(k, -130 + i * 310, 624, 282, 104, W, "#d8b468");
    var paris = c(700, 200, 40, "#fff4d0") + k.glow(700, 200, 200, "#ffe6a0", .9) + k.cloud(900, 240, .6, ["#ffffff", "#ffeede", "#e0b8b8"], .95, 4) + k.g(p("M-34 0Q-40 -58 0 -62Q40 -58 34 0Q18 24 10 34H-10Q-18 24 -34 0Z", "#4a7ac8") + p("M-12 32Q-22 -30 0 -62Q22 -30 12 32Z", "#ffd45a") + k.rect(-9, 44, 18, 13, 2, "#8a5a3e") + k.line("M-9 34v10M9 34v10", "#8a5a3e", 2) + k.line("M-37 -14Q0 2 37 -14", "#ffd45a", 4), "translate(1040 210)", 'class="tl-float"');
    [[590, 90, 100], [680, 70, 140], [760, 110, 90], [870, 80, 130], [950, 90, 100], [1030, 70, 120]].forEach(function (q, n) { var x = q[0] - q[1] / 2, y = 560 - q[2]; paris += k.rect(x, y, q[1], q[2], 0, n % 2 ? "#f0d8b8" : "#e6c8a8") + p("M" + (x - 4) + " " + y + "L" + (x + 10) + " " + (y - 36) + "H" + (x + q[1] - 10) + "L" + (x + q[1] + 4) + " " + y + "Z", "#6a7aa8") + k.rect(x + q[1] * .3, y - 26, 11, 18, 5, "#ffe6a8") + k.rect(x + q[1] * .62, y - 26, 11, 18, 5, "#ffe6a8") + k.rect(x + q[1] * .22, y + 18, 13, 26, 2, "#8a7a98") + k.rect(x + q[1] * .6, y + 18, 13, 26, 2, "#8a7a98") + k.rect(x + 12, y - 52, 11, 20, 1, "#c8785a"); });
    s += k.window(560, 90, 230, 450, { arch: "round", sky: ["#5a9ad8", "#a8d0ec", "#ffe0b8"], frame: "#fbf6ea", nx: 2, ny: 5, view: paris }) + k.window(900, 90, 230, 450, { arch: "round", sky: ["#5a9ad8", "#a8d0ec", "#ffe0b8"], frame: "#fbf6ea", nx: 2, ny: 5, view: paris });
    s += k.g(k.rect(0, 0, 330, 510, 6, "#8a5a48") + k.rect(14, 14, 302, 482, 2, "#4a3040"), "translate(1650 70)") + k.shelf(1668, 190, 294, { seed: 3, H: 92, c: "#8a5a48", kind: "bottles" }) + k.shelf(1668, 320, 294, { seed: 7, H: 94, c: "#8a5a48", kind: "books" }) + k.shelf(1668, 450, 294, { seed: 12, H: 92, c: "#8a5a48", kind: "bottles" }) + k.shelf(1668, 566, 294, { seed: 15, H: 88, c: "#8a5a48", kind: "books" });
    k.layer(.28, s);
    s = k.planks(742, ["#c89060", "#6a4444", "#8a5a48"], 1250) + k.oval(1250, 838, 700, 56, "#4a6aa8", o(.55)) + k.oval(1250, 836, 650, 47, "none", 'stroke="#ffe0a0" stroke-width="5" opacity=".7"');
    k.layer(.6, s + k.beam([[570, 120], [780, 120], [1120, 860], [700, 890]], "#fff4d0", .28) + k.beam([[910, 120], [1120, 120], [1520, 860], [1100, 890]], "#fff4d0", .28));

    var ty = 660, bx = 1250;
    s = k.table(860, ty, 800, 148, "#8a5a70", { drawers: 4 });
    var gold = k.lin([[0, "#8a5a2a"], [.3, "#f0c868"], [.5, "#fff0b0"], [.7, "#d8a044"], [1, "#7a4a28"]], "h");
    s += p("M" + (bx - 110) + " " + ty + "q12 -26 50 -28h120q38 2 50 28z", gold) + k.rect(bx - 11, ty - 380, 22, 356, 6, gold) + c(bx, ty - 220, 19, "#f0c868") + c(bx - 4, ty - 225, 7, "#fff6c8") + c(bx, ty - 392, 16, "#f0c868") + c(bx - 4, ty - 396, 6, "#fff6c8");
    var pan = function (x, load) { return k.line("M" + x + " -8L" + (x - 74) + " 190M" + x + " -8L" + (x + 74) + " 190M" + x + " -8V188", "#c8984a", 3) + load + p("M" + (x - 82) + " 188H" + (x + 82) + "Q" + (x + 60) + " 224 " + x + " 226Q" + (x - 60) + " 224 " + (x - 82) + " 188Z", gold) + k.oval(x, 188, 82, 11, "#fff0b0") + k.oval(x, 189, 74, 8, "#d8a044"); };
    var before = k.g(k.flask(0, 0, .74, "#c8d2e0", { level: 34 }), "translate(-214 190)") + k.g(o2(k, 0, 0), "translate(-164 150)") + k.g(o2(k, 0, 0), "translate(-262 134)"), after = k.g(p("M-52 0Q-24 -56 0 -60Q30 -54 54 0Q0 12 -52 0Z", "#ff6a3a") + p("M6 -60Q30 -54 54 0Q28 7 12 7Z", "#b8302e") + k.oval(-14, -34, 8, 4, "#ffc0a0", o(.8)), "translate(214 188)");
    s += k.g(k.g(p("M-236 -12Q0 -34 236 -12L236 0Q0 -12 -236 0Z", gold) + c(-228, -4, 9, "#f0c868") + c(228, -4, 9, "#f0c868") + c(0, -16, 12, "#fff0b0") + pan(-214, before) + pan(214, after), "", 'class="tl-bal" style="transform-origin:0 -16px"'), "translate(" + bx + " " + (ty - 348) + ")");
    s += k.flask(930, ty, .8, "#7ac8e8", { kind: "conical", level: 40 }) + k.g(k.rect(-46, -16, 92, 18, 3, "#a8323e") + k.rect(-42, -30, 84, 15, 3, "#e8c070") + k.rect(-40, -28, 80, 5, 0, "#fff6e0"), "translate(1586 " + ty + ")");
    s += k.person({ x: 780, y: 808, s: 1.58, skin: "#f0c0a0", hc: "#ece6ee", hair: "wig", top: "#7a2f4a", bot: "#f0e6d8", shoe: "#2a1c2e", skirt: 34, flare: 12, lean: 8, turn: .85, lit: "r", lc: "#fff0c8", la: .5, exp: "smile", hL: [66, -120], hR: [92, -138], cuff: "#fffaf0", brow: "#8a7a8a", collar: "#fffaf0", deco: k.path("M-13 -14L-15 110H15L13 -14Z", "#f0d8a8") + k.line("M0 -4V100", "#b8803a", 3, 'stroke-dasharray="3 13"') + k.line("M-15 -14L-20 110M15 -14L20 110", "#ffd27a", 4) });
    var curl = ""; [[-34, 6], [-40, 26], [-36, 46], [34, 6], [40, 26], [36, 46], [-28, -26], [28, -26], [0, -44], [-18, -42], [18, -42]].forEach(function (q) { curl += c(q[0], q[1], 14, "#8a4a34") + c(q[0] - 3, q[1] - 3, 9, "#b8683e"); });
    s += k.person({ x: 1748, y: 810, s: 1.5, skin: "#f4cdb0", hc: "#9a5638", hair: "bob", top: "#f6f0f4", bot: "#e6dce8", shoe: "#4a6ab8", skirt: 66, flare: 30, belt: "#4a7ac8", lean: -8, turn: -.85, lit: "l", lc: "#fff6e0", la: .5, da: .26, exp: "smile", hL: [-62, -116, 0, k.line("M0 0L-18 26", "#fff", 4) + k.path("M0 0Q10 -30 26 -36Q22 -14 4 4Z", "#7ac0d8")], hR: [-34, -84, 0, k.g(k.rect(-42, -30, 64, 42, 3, "#8a5a48") + k.rect(-38, -28, 56, 36, 2, "#fff6e0") + k.line("M-32 -18h38M-32 -9h30M-32 0h36", "#8a7a88", 2.4), "rotate(-10)")], back: k.g(curl, "translate(-10 -180)"), last: "" });
    k.layer(1, s);
    k.layer(1.15, k.motes(600, 160, 900, 560, 26, "#fffbe6", .8));
    s = k.g(p("M-100 0Q-90 -110 0 -116Q90 -110 100 0Z", "#d8e8f0", o(.5)) + k.flask(0, 0, 1.25, "#e8c04a", { level: 50, bub: 9 }), "translate(120 906)") + k.g(k.rect(-120, -24, 240, 26, 4, "#7a2f4a") + k.rect(-108, -48, 220, 25, 4, "#3a5a98") + k.rect(-96, -74, 200, 27, 4, "#c8984a"), "translate(2070 902)");
    k.layer(1.35, s);
  };

  S.dalton = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, s, r = k.rng(103);
    k.layer(0, k.sky([[0, "#22305e"], [.3, "#4a5a8a"], [.52, "#a07a90"], [.68, "#f0a878"], [.8, "#ffd8a0"]]) + k.sun(600, 500, 62, "#fff4d0", "#ffd090", .15) + k.wisp(900, 330, 360, "#ffd8b8", .35));
    k.layer(.14, S.clouds(k, [[300, 210, 1.3, 3], [1060, 150, 1.2, 7], [1720, 240, 1.5, 11]], ["#c8b0c0", "#8a86ac", "#565c8c"], .9), "drift");
    s = k.range(610, 30, k.lin(["#7a6a8a", "#c8908a"]), 4, 200);
    function mill(x, y, w, h, col) { var z = k.rect(x, y - h, w, h, 2, k.lin([k.lite(col, .1), k.dark(col, .15)])), a, b; for (a = 0; a < Math.floor(w / 26) - 1; a++) for (b = 0; b < Math.floor(h / 34); b++) z += k.rect(x + 16 + a * 26, y - h + 12 + b * 34, 12, 19, 2, (a * 7 + b * 5) % 4 ? "#ffd27a" : "#4a3a5a", o(.9)); return z + k.rect(x - 4, y - h - 7, w + 8, 10, 2, k.dark(col, .4)) + k.rect(x + w * .72, y - h, w * .28, h, 0, "#1a1a3a", o(.28)); }
    function chim(x, y, h, col) { return p("M" + (x - 13) + " " + y + "L" + (x - 8) + " " + (y - h) + "H" + (x + 8) + "L" + (x + 13) + " " + y + "Z", k.lin([k.lite(col, .15), k.dark(col, .4)], "h")) + k.rect(x - 11, y - h - 4, 22, 9, 2, k.dark(col, .4)); }
    var ch = [[420, 230, "#8a5a6a"], [660, 290, "#8a5a6a"], [980, 250, "#7a5068"], [1290, 300, "#8a5a6a"], [1560, 240, "#7a5068"], [1840, 280, "#8a5a6a"], [2080, 220, "#7a5068"]];
    ch.forEach(function (q) { s += k.smoke(q[0], 640 - q[1] - 8, { n: 9, r: 28, h: 260, drift: 220, c: ["#5a5478", "#8a7a94"], op: .75, life: 14 }) + chim(q[0], 646, q[1], q[2]); });
    [[330, 150, 120], [560, 130, 150], [860, 170, 130], [1140, 120, 100], [1350, 160, 140], [1620, 150, 110], [1900, 170, 150], [2130, 130, 110]].forEach(function (q, n) { s += mill(q[0] - 20, 648, q[1], q[2], n % 2 ? "#a8685e" : "#8e5a62"); });
    k.layer(.3, s + k.haze(540, 130, "#ffc898", .5));
    var h1 = [[-160, 660], [300, 640], [760, 656], [1200, 646], [1700, 660], [2360, 636]];
    s = k.hill(h1, k.lin(["#7a8a5e", "#4a6050"]), "#ffe0a0", 4);
    [[80, 1], [210, .8], [470, .7], [760, .6], [1480, .66], [1700, .86], [1980, 1.05], [2120, .8]].forEach(function (q, n) { s += k.tree(q[0], k.yOn(h1, q[0]) + 8, q[1], n % 2 ? ["#d8a850", "#a87848", "#6a4a48"] : ["#a8a85a", "#6a804e", "#3f5a4a"], "#4a3a40", n + 4); });
    for (i = 0; i < 15; i++) s += k.rect(-100 + i * 166, 660, 9, 44, 2, "#6a4a48") + k.rect(-100 + i * 166, 668, 166, 6, 2, "#8a6050") + k.rect(-100 + i * 166, 684, 166, 6, 2, "#6a4a48");
    k.layer(.5, s);
    var gr = [[-160, 712], [300, 704], [700, 716], [1100, 704], [1500, 714], [2360, 700]];
    s = k.hill(gr, k.lin([[0, "#8a9a56"], [.4, "#5a6e4a"], [1, "#2c3a3a"]]), "#ffe8a0", 5);
    var pond = "M1150 806Q1170 766 1290 764Q1390 756 1480 768Q1590 776 1588 812Q1590 858 1440 866Q1300 874 1210 860Q1136 846 1150 806Z";
    s += k.g(p(pond, "#3a4a3e"), "translate(0 -7)") + p(pond, k.lin([[0, "#ffcf98"], [.3, "#a88a94"], [1, "#34406a"]])) + k.clip(pond, k.shimmer(1140, 772, 460, 96, 22, "#fff0d0", 5, .8) + k.oval(1360, 812, 150, 22, "#fff4d8", o(.2)));
    [[1218, 846, .8], [1530, 842, .9], [1466, 858, .6]].forEach(function (q) { s += k.at(q[0], q[1], q[2], k.oval(0, 0, 40, 10, "#5a8a4e") + p("M0 0L36 -6L38 4Z", "#34406a") + k.oval(-8, -2, 22, 4, "#8ab86a", o(.7))); });
    [[1168, 868, 1.1], [1568, 862, 1.2], [1900, 830, 1], [820, 846, 1]].forEach(function (q) { for (var j = 0; j < 6; j++) { var bx = q[0] + (j - 3) * 13, bh = 84 + (j * 31 % 40); s += k.g(k.line("M" + bx + " " + q[1] + "q" + (j % 2 ? 6 : -6) + " " + -bh * .5 + " " + (j % 2 ? 3 : -3) + " " + -bh, "#6a8048", 4) + (j % 2 ? k.rect(bx - 2, q[1] - bh - 20, 9, 30, 4, "#7a4a3a") : ""), "", 'class="tl-sway" style="transform-origin:' + bx + "px " + q[1] + 'px"'); } });
    for (i = 0; i < 22; i++) { var tx = -40 + i * 108; s += k.tuft(tx, k.yOn(gr, tx) + 8, 1 + (i % 4) * .15, i % 2 ? "#9aac5e" : "#5f7a4a", i); }
    k.layer(.84, s);

    var A = { H: function (z) { return c(0, 0, z * .09, "#3a3048"); }, C: function (z) { return c(0, 0, z * .74, "#3a3048"); }, O: function () { return ""; }, N: function (z) { return k.line("M0 " + -z * .74 + "V" + z * .74, "#3a3048", z * .13); }, S: function (z) { return k.line("M0 " + -z * .74 + "V" + z * .74 + "M" + -z * .74 + " 0H" + z * .74, "#3a3048", z * .13); }, P: function (z) { return k.line("M0 0V" + -z * .74 + "M0 0L" + -z * .64 + " " + z * .37 + "M0 0L" + z * .64 + " " + z * .37, "#3a3048", z * .13); } };
    function atom(x, y, z, a, col, n) { return k.g(k.glow(0, 0, z * 2, col, .5) + c(0, 0, z, k.dark(col, .3)) + c(-z * .05, -z * .06, z * .92, col) + A[a](z) + c(0, 0, z * .74, "none", 'stroke="#3a3048" stroke-width="' + k.r1(z * .09) + '"') + k.oval(-z * .4, -z * .46, z * .26, z * .15, "#fff", 'opacity=".85" transform="rotate(-38 ' + -z * .4 + " " + -z * .46 + ')"'), "translate(" + x + " " + y + ")", 'class="tl-float" style="animation-delay:-' + n * .9 + 's"'); }
    s = atom(1170, 210, 74, "O", "#ffe6c0", 0) + atom(1390, 140, 48, "H", "#ffd0a8", 1) + atom(1500, 290, 66, "C", "#e6d8f0", 2) + atom(1310, 340, 54, "N", "#c8e8e0", 3) + atom(1010, 330, 44, "S", "#fff0a0", 4) + atom(1660, 160, 42, "P", "#ffc8c0", 5);
    s += k.line("M1330 640Q1300 560 1330 470M1370 610Q1400 520 1370 440", "#fff0d0", 3, 'stroke-dasharray="2 14" opacity=".7"');
    k.layer(.95, s);

    s = k.bubbles(1360, 806, 150, 60, 12, "#fff4e0", 9, .9) + k.oval(1360, 812, 90, 12, "none", 'stroke="#fff4e0" stroke-width="3" opacity=".6"');
    var jar = k.g(k.path("M-30 0V-78Q-30 -92 -14 -96V-112H14V-96Q30 -92 30 -78V0Z", "#e6f6ff", o(.32)) + k.rect(-28, -30, 56, 28, 0, "#8aa8c8", o(.5)) + k.bubbles(0, -6, 40, 74, 9, "#ffffff", 6, .8) + k.path("M-30 0V-78Q-30 -92 -14 -96V-112H14V-96Q30 -92 30 -78V0Z", "none", 'stroke="#f4fcff" stroke-opacity=".85" stroke-width="3.4"') + k.line("M-20 -20V-72", "#fff", 5, o(.7)));
    s += k.person({ x: 1060, y: 812, s: 1.58, skin: "#f0c0a0", hc: "#6e4c44", hair: "side", top: "#2f3f5e", bot: "#5a5468", shoe: "#1e1a2a", skirt: 30, flare: 10, lean: 20, turn: .85, lit: "l", lc: "#ffd8a0", la: .5, exp: "smile", glasses: "#4a4254", hL: [92, -78, 0, k.line("M-8 0L92 38", "#8a5a40", 7) + k.g(jar, "translate(112 54) rotate(4) scale(.8)")], hR: [76, -58], cuff: "#f6f0e2", collar: "#fbf6ea", deco: k.path("M-11 -14L-9 92H9L11 -14Z", "#a8685a") });
    s += k.person({ x: 1650, y: 812, s: 1.16, skin: "#f0c4a4", hc: "#a85a38", hair: "messy", top: "#a8584a", bot: "#5a5a6a", shoe: "#3a2a34", skirt: 12, lean: -8, turn: -.8, lit: "l", lc: "#ffd8a0", la: .5, exp: "open", hL: [-60, -150, 1], hR: [34, -84], hat: k.path("M-40 -14Q-40 -48 -2 -50Q40 -50 40 -16Z", "#6a5a58") + k.path("M-52 -10Q0 -26 46 -14L44 -8Q0 -18 -50 -4Z", "#4a3e44") });
    k.layer(1, s);
    s = "";
    for (i = 0; i < 40; i++) { var qx = -60 + i * 62; if (qx > 760 && qx < 1820 && i % 3) continue; s += k.tuft(qx, 906, 1.8 + (i % 5) * .2, i % 3 ? "#26323a" : "#3e5040", i + 5); }
    k.layer(1.35, k.rock(2080, 900, 340, 100, ["#4a5064", "#222a40"], 4) + k.rock(130, 902, 280, 80, ["#4a5064", "#222a40"], 9) + s);
  };

  S.mendeleev = function (k) {
    var p = k.path, c = k.circ, o = k.op, i, j, s, r = k.rng(113);
    s = k.rect(-150, -40, 2500, 820, 0, k.lin([[0, "#1c1a3e"], [.5, "#3a2a56"], [1, "#54324e"]]));
    for (i = 0; i < 26; i++) for (j = 0; j < 7; j++) s += k.g(p("M0 -16Q12 -4 0 12Q-12 -4 0 -16Z", "#6a4a7a") + c(0, 16, 3, "#6a4a7a"), "translate(" + (-110 + i * 96 + (j % 2) * 48) + " " + (30 + j * 82) + ")", o(.4));
    s += k.rect(-150, 612, 2500, 170, 0, "#3e2436") + k.rect(-150, 604, 2500, 13, 3, "#a8684a"); for (i = 0; i < 11; i++) s += k.rect(-130 + i * 226, 632, 204, 106, 4, "#4e2e3e") + k.line("M" + (-124 + i * 226) + " 732V638H" + (68 + i * 226), "#7a4a4c", 3);
    var dome = k.stars(60, 380, 5) + k.moon(560, 180, 30, "#fff4dc", "#c8d8ff") + k.rect(560, 420, 200, 160, 0, "#4a5a98") + k.rect(612, 340, 96, 84, 0, "#5a6aa8") + p("M606 344Q600 262 660 246Q720 262 714 344Z", "#e8b85a") + p("M660 246Q720 262 714 344H676Q690 280 660 246Z", "#a8743e") + k.rect(652, 214, 16, 34, 3, "#e8b85a") + k.line("M660 214v-22", "#e8b85a", 4) + k.rect(430, 470, 120, 110, 0, "#3e4c86") + k.rect(770, 454, 110, 130, 0, "#3e4c86") + [[590, 460], [640, 460], [690, 460], [450, 500], [490, 500], [790, 490], [830, 490]].map(function (q) { return k.rect(q[0], q[1], 13, 24, 5, "#ffd27a"); }).join("") + p("M400 540Q600 516 900 540V600H400Z", "#e6ecff");
    s += k.window(480, 110, 330, 430, { arch: "round", sky: ["#0c1840", "#24407a", "#7a86b8"], frame: "#c8a080", nx: 3, ny: 4, view: dome });
    s += k.shelf(60, 220, 330, { seed: 41, H: 98, c: "#8a5a44", kind: "books" }) + k.shelf(60, 370, 330, { seed: 47, H: 96, c: "#8a5a44" }) + k.shelf(60, 520, 330, { seed: 53, H: 98, c: "#8a5a44", kind: "books" }) + k.shelf(1960, 260, 330, { seed: 58, H: 98, c: "#8a5a44" }) + k.shelf(1960, 410, 330, { seed: 63, H: 98, c: "#8a5a44", kind: "books" });
    k.layer(.26, s);
    k.layer(.3, k.g(k.fall(46, "#ffffff", 4, 5, 60, 11), "", 'clip-path="' + k.def("snowwin", function (id) { return '<clipPath id="' + id + '"><path d="M484 540V275A161 161 0 0 1 806 275V540Z"/></clipPath>'; }) + '"'));

    var cols = [["H", "Li", "Na", "K", "Rb", "Cs"], ["", "Be", "Mg", "Ca", "Sr", "Ba"], ["", "B", "Al", "?68", "In", "La"], ["", "C", "Si", "?70", "Sn", ""], ["", "N", "P", "As", "Sb", "Bi"], ["", "O", "S", "Se", "Te", ""], ["", "F", "Cl", "Br", "I", ""]], hue = ["#ff8a6a", "#ffb45a", "#ffe07a", "#a8d86a", "#6ad0b0", "#6ab8f0", "#b89af0"];
    var gx = 960, gy = 96, cw = 98, chh = 78;
    s = k.glow(1300, 330, 640, "#ffd27a", .55, "tl-pu") + k.rect(gx - 34, gy - 34, cw * 7 + 62, chh * 6 + 62, 14, "#6a3e36") + k.rect(gx - 34, gy - 34, cw * 7 + 62, 12, 6, "#b87a54") + k.rect(gx - 20, gy - 20, cw * 7 + 34, chh * 6 + 34, 8, k.lin(["#23384a", "#16283c"]));
    for (i = 0; i < 7; i++) for (j = 0; j < 6; j++) {
      var e = cols[i][j], x = gx + i * cw, y = gy + j * chh; if (!e) continue;
      if (e[0] === "?") s += k.glow(x + 45, y + 34, 82, "#fff0a0", .9, "tl-pu") + k.rect(x + 2, y + 2, cw - 10, chh - 10, 8, "#1c3044", 'stroke="#fff0a0" stroke-width="4" stroke-dasharray="9 8"') + k.text(x + 45, y + 44, "?", 40, "#fff0a0", 'text-anchor="middle" class="tl-pu"') + k.text(x + 45, y + 63, e.slice(1), 13, "#fff0a0", 'text-anchor="middle"');
      else s += k.g(k.rect(4, 6, cw - 10, chh - 10, 8, "#0a1626", o(.5)) + k.rect(2, 2, cw - 10, chh - 10, 8, "#fff6e0") + k.path("M2 10a8 8 0 0 1 8 -8h" + (cw - 26) + "a8 8 0 0 1 8 8v7h-" + (cw - 10) + "z", hue[i]) + k.text(cw / 2 - 3, 53, e, 32, "#3a2440", 'text-anchor="middle"'), "translate(" + x + " " + y + ") rotate(" + k.r1((r() - .5) * 3) + " 45 35)");
    }
    k.layer(.5, s);
    s = k.planks(742, ["#7a4a44", "#2c1a34", "#4a2a3a"], 1250) + k.oval(1250, 836, 640, 56, "#7a2a3e") + k.oval(1250, 834, 590, 46, "none", 'stroke="#e8b85a" stroke-width="5" opacity=".8"') + k.oval(1200, 830, 500, 60, k.rad([[0, "#ffd27a", .4], [1, "#ffd27a", 0]]));
    k.layer(.66, s);

    var ty = 676;
    s = k.g(p("M-86 130L-80 -120Q-76 -160 0 -160Q76 -160 80 -120L86 130Z", "#7a2a3e") + p("M30 -156Q76 -150 80 -120L86 130H40Z", "#4a1a30") + p("M-62 120L-58 -112Q-54 -136 0 -136Q54 -136 58 -112L62 120Z", "#a83a48"), "translate(960 690)");
    s += k.person({ x: 966, y: 806, s: 1.66, skin: "#eebc98", hc: "#6e4a3a", bc: "#8a5e46", hair: "mane", beard: "long", top: "#3f3a52", bot: "#2c2840", shoe: "#1e1a2a", skirt: 26, flare: 6, lean: 10, turn: .75, lit: "r", lc: "#ffd27a", la: .6, exp: "smile", hL: [66, -104], hR: [92, -168, 1, k.g(k.glow(-1, -28, 60, "#fff0a0", .8, "tl-pu") + k.rect(-30, -56, 58, 52, 6, "#fff6e0") + k.rect(-30, -56, 58, 10, 4, "#a8d86a") + k.text(-1, -13, "?", 34, "#c9563e", 'text-anchor="middle"'), "rotate(10)")], cuff: "#f6f0e2", deco: k.path("M-14 -14L0 30L14 -14Z", "#f6f0e2") + k.line("M0 30V120", "#8a7aa0", 3) });
    s += k.table(840, ty, 860, 134, "#8a5240", { drawers: 4 });
    s += k.g(k.glow(0, -108, 260, "#ffd27a", .85, "tl-fl") + k.rect(-7, -74, 14, 74, 3, "#c8984a") + k.oval(0, 0, 38, 9, "#e8c070") + k.oval(0, -62, 22, 16, "#c8984a") + p("M-46 -84Q-38 -138 0 -140Q38 -138 46 -84Z", "#4aa07a") + p("M8 -139Q38 -138 46 -84H16Q24 -116 8 -139Z", "#2a6a58") + k.oval(0, -84, 46, 8, "#fff6d0"), "translate(1610 " + ty + ")");
    [["Fe", 1160, -8, 5], ["Co", 1230, 6, 3], ["Ni", 1300, -4, 4], ["Cu", 1370, 9, 0], ["Zn", 1440, -7, 1]].forEach(function (q) { s += k.g(p("M-32 0L-24 -26H24L32 0Z", "#fff6e0") + p("M-26.4 -18L-24 -26H24L26.4 -18Z", hue[q[3]]) + k.text(0, -3, q[0], 15, "#3a2440", 'text-anchor="middle"'), "translate(" + q[1] + " " + (ty + 2) + ") rotate(" + q[2] / 3 + ")"); });
    s += k.g(k.rect(-15, -24, 30, 26, 6, "#2a3a6a") + k.oval(0, -24, 13, 4, "#141c3a") + p("M2 -26Q16 -70 40 -84Q40 -50 8 -26Z", "#f0f4ff"), "translate(1520 " + ty + ")") + k.g(p("M-20 0L-17 -26H17L20 0Z", "#e6f0f8", o(.55)) + k.rect(-16, -20, 32, 18, 2, "#c8703a") + k.rect(-23, -4, 46, 7, 3, "#d8a858") + k.line("M20 -20q14 0 12 10t-14 6", "#d8a858", 4), "translate(1080 " + (ty - 2) + ")") + k.smoke(1080, ty - 34, { n: 5, r: 8, h: 70, drift: 8, c: ["#f0e6f0"], op: .5, life: 5 });
    k.layer(1, s);
    var fl = [["Mn", 760, 520, -18, 2], ["Cr", 1840, 420, 16, 4], ["Ti", 1790, 620, -12, 3], ["V", 850, 380, 12, 5]].map(function (q, n) { return k.g(k.g(k.rect(-34, -28, 68, 56, 7, "#0a0c20", 'opacity=".35" transform="translate(4 6)"') + k.rect(-34, -28, 68, 56, 7, "#fff6e0") + k.rect(-34, -28, 68, 13, 6, hue[q[4]]) + k.text(0, 18, q[0], 28, "#3a2440", 'text-anchor="middle"'), "rotate(" + q[3] + ")"), "translate(" + q[1] + " " + q[2] + ")", 'class="tl-float" style="animation-delay:-' + n * 1.3 + 's"'); }).join("");
    k.layer(1.18, fl);
    s = k.g(k.rect(-130, -24, 260, 26, 4, "#3a2a5a") + k.rect(-118, -50, 240, 27, 4, "#7a2a3e") + k.rect(-100, -78, 210, 29, 4, "#c8984a") + k.rect(-110, -104, 200, 27, 4, "#2a5a6a"), "translate(130 902)") + k.g(k.rect(-130, -24, 260, 26, 4, "#7a2a3e") + k.rect(-112, -50, 230, 27, 4, "#2a5a6a") + k.rect(-104, -76, 210, 27, 4, "#3a2a5a"), "translate(2070 902)") + k.candle(2070, 826, 1.2, 60);
    k.layer(1.35, s);
  };
})();
