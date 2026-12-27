(function () {
  var Chem = (window.Chem = window.Chem || {});
  var TL = (Chem.Timeline = { scenes: {}, W: 2200, H: 900 });
  var seq = 0, PI = Math.PI, sin = Math.sin, cos = Math.cos;

  function r1(v) { return Math.round(v * 10) / 10; }
  function rng(seed) {
    var a = (seed * 2654435761) >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rgb(c) { c = c.slice(1); if (c.length === 3) c = c.replace(/./g, "$&$&"); return [0, 2, 4].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function mix(a, b, t) {
    var p = rgb(a), q = rgb(b);
    return "#" + p.map(function (v, i) { return ("0" + Math.round(v + (q[i] - v) * t).toString(16)).slice(-2); }).join("");
  }
  function dark(c, t) { return mix(c, "#1a0f2e", t); }
  function lite(c, t) { return mix(c, "#fff3d6", t); }

  function smooth(p, closed) {
    var n = p.length, d = "M" + r1(p[0][0]) + " " + r1(p[0][1]);
    function at(i) { return closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; }
    for (var i = 0; i < (closed ? n : n - 1); i++) {
      var a = at(i - 1), b = at(i), c = at(i + 1), e = at(i + 2);
      d += "C" + r1(b[0] + (c[0] - a[0]) / 6) + " " + r1(b[1] + (c[1] - a[1]) / 6) + " " + r1(c[0] - (e[0] - b[0]) / 6) + " " + r1(c[1] - (e[1] - b[1]) / 6) + " " + r1(c[0]) + " " + r1(c[1]);
    }
    return d + (closed ? "Z" : "");
  }
  function poly(p) { return "M" + p.map(function (q) { return r1(q[0]) + " " + r1(q[1]); }).join("L") + "Z"; }
  function path(d, fill, more) { return '<path d="' + d + '" fill="' + fill + '"' + (more ? " " + more : "") + "/>"; }
  function line(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (more ? " " + more : "") + "/>"; }
  function circ(x, y, r, fill, more) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (more ? " " + more : "") + "/>"; }
  function oval(x, y, a, b, fill, more) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(a) + '" ry="' + r1(b) + '" fill="' + fill + '"' + (more ? " " + more : "") + "/>"; }
  function rect(x, y, w, h, r, fill, more) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (more ? " " + more : "") + "/>"; }
  function g(inner, tr, more) { if (tr && more && more.indexOf('class="tl-') >= 0) return g(g(inner, "", more), tr); return "<g" + (tr ? ' transform="' + tr + '"' : "") + (more ? " " + more : "") + ">" + inner + "</g>"; }
  function at(x, y, s, inner, flip) { return g(inner, "translate(" + r1(x) + " " + r1(y) + ") scale(" + (flip ? -s : s) + " " + s + ")"); }
  function op(v) { return 'opacity="' + v + '"'; }
  function text(x, y, s, size, fill, more) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-size="' + size + '" fill="' + fill + '"' + (more ? " " + more : "") + ">" + s + "</text>"; }

  function Kit() {
    this.id = "tl" + (++seq) + "-"; this.n = 0; this.defs = ""; this.cache = {}; this.layers = []; this.lives = [];
  }
  var K = Kit.prototype;
  var U = { rng: rng, mix: mix, dark: dark, lite: lite, smooth: smooth, poly: poly, path: path, line: line, circ: circ, oval: oval, rect: rect, g: g, at: at, op: op, text: text, r1: r1 };
  for (var u in U) TL[u] = K[u] = U[u];

  function stops(s) {
    return s.map(function (e, i) {
      var a = typeof e === "string" ? [i / (s.length - 1), e] : e;
      return '<stop offset="' + a[0] + '" stop-color="' + a[1] + '"' + (a[2] != null ? ' stop-opacity="' + a[2] + '"' : "") + "/>";
    }).join("");
  }
  K.def = function (key, make) {
    if (!this.cache[key]) { var id = this.id + (this.n++); this.cache[key] = id; this.defs += make(id); }
    return "url(#" + this.cache[key] + ")";
  };
  K.lin = function (s, dir) {
    var v = dir === "h" ? [0, 0, 1, 0] : Array.isArray(dir) ? dir : [0, 0, 0, 1];
    return this.def("l" + JSON.stringify([s, v]), function (id) { return '<linearGradient id="' + id + '" x1="' + v[0] + '" y1="' + v[1] + '" x2="' + v[2] + '" y2="' + v[3] + '">' + stops(s) + "</linearGradient>"; });
  };
  K.rad = function (s, cx, cy, r) {
    return this.def("r" + JSON.stringify([s, cx, cy, r]), function (id) { return '<radialGradient id="' + id + '" cx="' + (cx == null ? .5 : cx) + '" cy="' + (cy == null ? .5 : cy) + '" r="' + (r || .5) + '">' + stops(s) + "</radialGradient>"; });
  };
  K.clip = function (d, inner) {
    var ref = this.def("c" + d, function (id) { return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>'; });
    return '<g clip-path="' + ref + '">' + inner + "</g>";
  };
  K.layer = function (depth, html, cls) { this.layers.push([depth, html, cls || ""]); };
  K.live = function (html, fn, more) {
    var id = this.id + "v" + this.lives.length;
    this.lives.push([id, fn]);
    return '<g id="' + id + '"' + (more ? " " + more : "") + ">" + html + "</g>";
  };

  K.glow = function (x, y, r, c, o, cls) {
    return circ(x, y, r, this.rad([[0, c, o], [.35, c, o * .55], [.7, c, o * .16], [1, c, 0]]), cls ? 'class="' + cls + '"' : "");
  };
  K.sky = function (s) { return rect(-150, -20, 2500, 940, 0, this.lin(s)); };
  K.haze = function (y, h, c, o) { return rect(-150, y, 2500, h, 0, this.lin([[0, c, 0], [.6, c, o], [1, c, o]])); };
  K.stars = function (n, h, seed, c) {
    var r = rng(seed || 1), out = ["", "", ""], col = c || "#fff";
    for (var i = 0; i < n; i++) {
      var x = r() * 2300 - 50, y = Math.pow(r(), 1.25) * h, z = r(), a = r1((1 - y / h * .75) * (.45 + z * .55) * 10) / 10;
      out[i % 3] += z > .955 ? path("M" + r1(x) + " " + r1(y - 9) + "q1 8 9 9q-8 1-9 9q-1-8-9-9q8-1 9-9z", col, op(a)) : circ(x, y, .9 + z * z * 2.1, col, op(a));
    }
    return g(out[0]) + g(out[1], "", 'class="tl-tw"') + g(out[2], "", 'class="tl-tw" style="animation-delay:-2.1s"');
  };
  K.sun = function (x, y, r, core, halo, o) {
    var s = this.glow(x, y, r * 6.5, halo, .55), i;
    o = o || .13;
    for (i = 4; i > 0; i--) s += circ(x, y, r * (1 + i * .42), halo, op(o));
    return s + circ(x, y, r, this.rad([[0, "#ffffff"], [.55, core], [1, mix(core, halo, .45)]], .42, .4, .62));
  };
  K.moon = function (x, y, r, c, halo) {
    var s = this.glow(x, y, r * 5, halo || c, .42) + circ(x, y, r * 1.35, c, op(.1)) + circ(x, y, r * 1.75, c, op(.07)) + circ(x, y, r, c), d = mix(c, "#4a4a7a", .28);
    var body = circ(x + r * .42, y + r * .25, r * 1.02, d, op(.45)) + [[-.35, -.3, .2], [.2, -.5, .12], [.05, .1, .26], [-.45, .35, .13], [.5, .3, .18], [-.1, .62, .12]].map(function (m) { return circ(x + m[0] * r, y + m[1] * r, m[2] * r, d, op(.55)) + circ(x + m[0] * r + 1.5, y + m[1] * r + 2, m[2] * r * .8, mix(c, d, .5), op(.6)); }).join("");
    return s + this.clip("M" + r1(x - r) + " " + y + "a" + r + " " + r + " 0 1 0 " + 2 * r + " 0a" + r + " " + r + " 0 1 0 " + -2 * r + " 0z", body);
  };
  K.cloud = function (x, y, s, c, o, seed) {
    var r = rng(seed || Math.round(x + y * 7)), n = 6 + Math.floor(r() * 3), b = [], low = "", mid = "", top = "", i;
    for (i = 0; i < n; i++) { var f = i / (n - 1), R = 20 + sin(f * PI) * 34 + r() * 12; b.push([(f - .5) * 250, -R * .62 - sin(f * PI) * 10, R]); }
    low = rect(-150, -30, 300, 34, 17, c[2]);
    b.forEach(function (q) { low += circ(q[0], q[1], q[2], c[2]); });
    b.forEach(function (q) { mid += circ(q[0] - 4, q[1] - q[2] * .13, q[2] * .86, c[1]); });
    b.forEach(function (q, j) { if (j && j < n - 1) top += circ(q[0] - 9, q[1] - q[2] * .3, q[2] * .62, c[0]); });
    top += rect(b[1][0] - 9, -34, b[n - 2][0] - b[1][0], 14, 7, c[0]) + rect(b[1][0] + 20, -14, 70, 7, 4, c[0], op(.55)) + rect(b[2][0] + 60, -6, 44, 6, 3, c[0], op(.4));
    return g(low + mid + top, "translate(" + r1(x) + " " + r1(y) + ") scale(" + s + ")", op(o || 1));
  };
  K.wisp = function (x, y, w, c, o) {
    return rect(x, y, w, 12, 6, c, op(o)) + rect(x + w * .16, y - 11, w * .5, 12, 6, c, op(o)) + rect(x + w * .34, y + 11, w * .52, 10, 5, c, op(o * .8));
  };
  K.mountain = function (x, y, base, wl, wr, c, seed, snow) {
    var r = rng(seed), L = [], Rr = [], M = [], n = 7, i, t, H = base - y;
    for (i = 0; i <= n; i++) {
      t = i / n; var j = i && i < n ? 1 : 0;
      L.push([x - wl * Math.pow(t, 1.08) + j * (r() - .5) * wl * .1, y + H * t]);
      Rr.push([x + wr * Math.pow(t, 1.05) + j * (r() - .5) * wr * .1, y + H * t]);
      M.push([x + (wr * .16) * t + j * ((i % 2 ? 1 : -1) * wr * .085 + (r() - .5) * wr * .05), y + H * t]);
    }
    var lit = c[0], sh = c[1], full = poly(L.slice().reverse().concat(Rr)), s = path(full, this.lin([lit, mix(lit, c[2] || lit, .75)]), 'stroke="' + lit + '" stroke-width="5" stroke-linejoin="round"');
    s += path(poly(M.concat(Rr.slice().reverse())), this.lin([sh, mix(sh, c[2] || sh, .7)]));
    for (i = 1; i < 4; i++) {
      var a = L[i + 1], b = M[i + 1], q = M[i];
      s += path(poly([[q[0] - (q[0] - L[i][0]) * .25, q[1] + 6], [b[0] - (b[0] - a[0]) * .2, b[1] + H * .02], [b[0] - (b[0] - a[0]) * .52, b[1] + H * .06]]), sh, op(.22));
      s += path(poly([[Rr[i][0] - (Rr[i][0] - q[0]) * .35, q[1] + 8], [Rr[i + 1][0] - wr * .05, Rr[i + 1][1]], [b[0] + (Rr[i + 1][0] - b[0]) * .42, b[1] + H * .03]]), lit, op(.16));
    }
    if (snow) {
      var sn = snow === true ? .36 : snow, e = Math.max(2, Math.round(n * sn)), z = [], zz = [], w1 = L[e], w2 = Rr[e], m = M[e], k;
      for (k = 0; k <= 6; k++) z.push([w1[0] + (m[0] - w1[0]) * k / 6, w1[1] + (k % 2 ? H * .075 : -H * .012) + r() * H * .02]);
      for (k = 0; k <= 6; k++) zz.push([m[0] + (w2[0] - m[0]) * k / 6, m[1] + (k % 2 ? H * .07 : -H * .012) + r() * H * .02]);
      s += path(poly(L.slice(0, e + 1).concat(z, M.slice(0, e + 1).reverse())), c[3] || "#fff", 'stroke="' + (c[3] || "#fff") + '" stroke-width="4" stroke-linejoin="round"');
      s += path(poly(M.slice(0, e + 1).concat(zz, Rr.slice(0, e + 1).reverse())), c[4] || "#b9c4e6");
    }
    return s;
  };
  K.range = function (y, amp, c, seed, step) {
    var r = rng(seed), p = [[-160, 930]], x = -160, up = true;
    while (x < 2380) { p.push([x, y - (up ? amp * (.55 + r() * .45) : amp * r() * .3)]); x += (step || 120) * (.6 + r() * .7); up = !up; }
    p.push([x, 930]);
    return path(poly(p), c, 'stroke="none"');
  };
  K.hill = function (pts, fill, rim, rimW) {
    var top = smooth(pts), a = pts[0], b = pts[pts.length - 1], d = top + "L" + b[0] + " 930L" + a[0] + " 930Z";
    return (rim ? g(path(d, rim), "translate(0 " + -(rimW || 5) + ")") : "") + path(d, fill);
  };
  K.wave = function (y, amp, seed, step) {
    var r = rng(seed), p = [], x;
    for (x = -160; x <= 2380; x += step || 180) p.push([x, y + (r() - .5) * 2 * amp]);
    return p;
  };
  K.yOn = function (pts, x) {
    for (var i = 0; i < pts.length - 1; i++) if (x >= pts[i][0] && x <= pts[i + 1][0]) { var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); t = t * t * (3 - 2 * t); return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t; }
    return pts[0][1];
  };

  K.pine = function (x, y, h, c, c2, sway) {
    var w = h * .4, s = rect(x - h * .035, y - h * .14, h * .07, h * .16, 2, dark(c2, .45)), i;
    for (i = 0; i < 4; i++) {
      var b = y - h * (.1 + i * .2), t = b - h * (.4 - i * .035), hw = w * (.5 - i * .095);
      s += path("M" + r1(x) + " " + r1(t) + "Q" + r1(x - hw * .35) + " " + r1(b - h * .1) + " " + r1(x - hw) + " " + r1(b) + "Q" + r1(x) + " " + r1(b + h * .06) + " " + r1(x + hw) + " " + r1(b) + "Q" + r1(x + hw * .35) + " " + r1(b - h * .1) + " " + r1(x) + " " + r1(t) + "Z", c);
      s += path("M" + r1(x) + " " + r1(t) + "Q" + r1(x + hw * .12) + " " + r1(b - h * .12) + " " + r1(x + hw * .06) + " " + r1(b + h * .03) + "Q" + r1(x + hw * .6) + " " + r1(b + h * .02) + " " + r1(x + hw) + " " + r1(b) + "Q" + r1(x + hw * .35) + " " + r1(b - h * .1) + " " + r1(x) + " " + r1(t) + "Z", c2);
    }
    return sway ? g(s, "", 'class="tl-sway" style="transform-origin:' + r1(x) + "px " + r1(y) + 'px"') : s;
  };
  K.tree = function (x, y, s, c, trunk, seed) {
    var r = rng(seed || Math.round(x)), b = [], i, o = path("M-9 0Q-6 -50 -16 -92L-4 -76Q0 -96 2 -120L8 -80L26 -100Q9 -50 12 0Z", trunk) + path("M4 0Q2 -50 6 -84L8 -80L26 -100Q9 -50 12 0Z", dark(trunk, .35));
    for (i = 0; i < 9; i++) { var a = i / 9 * 2 * PI; b.push([cos(a) * 44 * (.8 + r() * .5), -140 + sin(a) * 34 * (.8 + r() * .5), 30 + r() * 16]); }
    b.push([0, -142, 50]);
    [[c[2], 1, 0, 0], [c[1], .82, -5, -8], [c[0], .5, -11, -17]].forEach(function (l) { b.forEach(function (q) { o += circ(q[0] + l[2], q[1] + l[3], q[2] * l[1], l[0]); }); });
    for (i = 0; i < 16; i++) { var an = r() * 2 * PI, ra = 18 + r() * 52; o += oval(cos(an) * ra - 4, -146 + sin(an) * ra * .8, 5 + r() * 6, 3 + r() * 3, i % 3 ? c[1] : lite(c[0], .3), op(.55)); }
    return at(x, y, s, g(o, "", 'class="tl-sway"'));
  };
  K.bush = function (x, y, s, c, seed) {
    var r = rng(seed || Math.round(x)), b = [], i, o = "";
    for (i = 0; i < 6; i++) b.push([(i - 2.5) * 26, -14 - sin(i / 5 * PI) * 24 - r() * 8, 22 + r() * 12]);
    [[c[2], 1, 0], [c[1], .82, -6], [c[0], .48, -14]].forEach(function (l) { b.forEach(function (q) { o += circ(q[0] - l[2] * -.5, q[1] + l[2], q[2] * l[1], l[0]); }); });
    return at(x, y, s, o);
  };
  K.palm = function (x, y, s, c, trunk) {
    var o = path("M-10 0Q-4 -110 22 -214L36 -212Q14 -110 12 0Z", trunk) + path("M4 0Q4 -110 30 -213L36 -212Q14 -110 12 0Z", dark(trunk, .4)), i;
    for (i = 1; i < 9; i++) o += line("M" + r1(-9 + i * 2.4) + " " + -i * 24 + "q9 5 17 0", dark(trunk, .4), 2.5, op(.7));
    var f = "";
    [[-150, 30, 1], [-128, -34, 0], [-62, -88, 0], [40, -96, 1], [118, -50, 0], [150, 22, 1], [90, 62, 1], [-86, 74, 1]].forEach(function (q) {
      var a = q[0], b = q[1], col = q[2] ? c[1] : c[0];
      f += path("M0 0Q" + r1(a * .45) + " " + r1(b * .5 - 48) + " " + a + " " + b + "Q" + r1(a * .55) + " " + r1(b * .5 - 14) + " 0 0Z", col) + path("M0 0Q" + r1(a * .5) + " " + r1(b * .5 - 31) + " " + a + " " + b + "Q" + r1(a * .55) + " " + r1(b * .5 - 14) + " 0 0Z", c[2], op(.55));
    });
    f += circ(-7, 7, 8, dark(trunk, .2)) + circ(8, 9, 8, dark(trunk, .35));
    return at(x, y, s, o + g(g(f, "", 'class="tl-sway"'), "translate(29 -212)"));
  };
  K.rock = function (x, y, w, h, c, seed) {
    var r = rng(seed || Math.round(x + w)), p = [], n = 9, i;
    for (i = 0; i < n; i++) { var a = PI + i / (n - 1) * PI; p.push([x + cos(a) * w / 2 * (.92 + r() * .16), y + sin(a) * h * (.82 + r() * .28)]); }
    p.push([x + w * .47, y + h * .12], [x - w * .47, y + h * .12]);
    var d = smooth(p, true), cx = x + w * (.04 + r() * .1), in1 = path(poly([[cx, y - h * 1.2], [cx - w * .1, y - h * .5], [cx + w * .06, y - h * .1], [cx - w * .04, y + h * .2], [x + w * .7, y + h * .2], [x + w * .7, y - h * 1.2]]), c[1]);
    in1 += path(poly([[x - w * .5, y - h * .35], [x - w * .22, y - h * .5], [cx - w * .1, y - h * .5], [cx + w * .06, y - h * .1], [x - w * .2, y + h * .2], [x - w * .6, y + h * .2]]), mix(c[0], c[1], .45));
    return path(d, c[0]) + this.clip(d, in1) + line(smooth(p.slice(1, 5)), lite(c[0], .35), 3, op(.6));
  };
  K.tuft = function (x, y, s, c, seed) {
    var r = rng(seed || Math.round(x * 3 + y)), o = "", i;
    for (i = 0; i < 5; i++) { var dx = (i - 2) * 6, lean = (i - 2) * 7 + (r() - .5) * 8, h = 22 + r() * 20; o += path("M" + (dx - 3) + " 2Q" + r1(dx + lean * .2) + " " + r1(-h * .6) + " " + r1(dx + lean) + " " + r1(-h) + "Q" + r1(dx + lean * .4 + 4) + " " + r1(-h * .5) + " " + (dx + 3) + " 2Z", c); }
    return at(x, y, s, o);
  };
  K.shimmer = function (x, y, w, h, n, c, seed, o) {
    var r = rng(seed), s = ["", ""], i;
    for (i = 0; i < n; i++) { var yy = y + h * Math.pow(i / n, 1.3), l = (18 + r() * 70) * (.5 + (yy - y) / h); s[i % 2] += rect(x + r() * w - l / 2, yy, l, 2.5 + (yy - y) / h * 4, 3, c, op(r1((.25 + r() * .55) * (o || 1) * 100) / 100)); }
    return g(s[0], "", 'class="tl-wa"') + g(s[1], "", 'class="tl-wa" style="animation-delay:-1.7s"');
  };

  K.vessel = function (x, y, prof, fill, more) {
    var l = prof.map(function (q) { return [x - q[0], y - q[1]]; }), r = prof.map(function (q) { return [x + q[0], y - q[1]]; }).reverse(), top = prof[prof.length - 1], bot = prof[0];
    var d = smooth(l) + "L" + r1(r[0][0]) + " " + r1(r[0][1]) + smooth(r).replace(/^M[^C]*/, "") + "Q" + x + " " + r1(y - bot[1] + bot[0] * .16) + " " + r1(l[0][0]) + " " + r1(l[0][1]) + "Z";
    return { d: d, top: top, svg: path(d, fill, more) };
  };
  K.pot = function (x, y, s, c, o) {
    o = o || {};
    var prof = (o.prof || [[34, 0], [62, 36], [68, 74], [50, 112], [32, 128], [40, 142]]).map(function (q) { return [q[0] * s, q[1] * s]; });
    var v = this.vessel(x, y, prof, this.lin([[0, dark(c, .35)], [.22, c], [.42, lite(c, .32)], [.62, c], [1, dark(c, .55)]], "h")), t = v.top, deco = "", i;
    if (o.band) (Array.isArray(o.band[0]) ? o.band : [o.band]).forEach(function (b) {
      var yy = y - b[0] * s, z = "";
      for (i = -8; i <= 8; i++) z += (i > -8 ? "L" : "M") + r1(x + i * 11 * s) + " " + r1(yy + (i % 2 ? -b[1] : b[1]) * s * .5);
      deco += line(z, b[2], 5 * s, op(.8)) + line("M" + r1(x - 90 * s) + " " + r1(yy - b[1] * s) + "h" + 180 * s, b[2], 3 * s, op(.8)) + line("M" + r1(x - 90 * s) + " " + r1(yy + b[1] * s) + "h" + 180 * s, b[2], 3 * s, op(.8));
    });
    return oval(x, y + 3 * s, prof[1][0] * 1.05, 9 * s, "#120a1e", op(.3)) + v.svg + (deco ? this.clip(v.d, deco) : "") + oval(x, y - t[1], t[0], t[0] * .24, lite(c, .2)) + oval(x, y - t[1] + 1, t[0] * .82, t[0] * .17, o.fill || dark(c, .72)) + (o.extra || "");
  };

  function flameD(w, h, t, s) {
    var L = [], R = [], n = 8, i, H = h * (1 + .07 * sin(t * 5.2 + s));
    for (i = 0; i <= n; i++) {
      var v = i / n, hw = w / 2 * (v < .22 ? .66 + .34 * sin(v / .22 * PI / 2) : Math.pow(1 - (v - .22) / .78, .92)), cx = w * (.17 * v * v * sin(t * 2.7 + s + v * 2.2) + .08 * v * sin(t * 6.1 + s * 2 - v * 6));
      var e = 1 + .2 * v * sin(t * 7.5 + s - v * 8), f = 1 + .2 * v * sin(t * 8.1 + s * 1.7 - v * 7 + 2);
      L.push([cx - hw * e, -H * v]); if (i < n) R.unshift([cx + hw * f, -H * v]);
    }
    return smooth(L.concat(R), true);
  }
  K.flame = function (x, y, w, h, c, seed) {
    var s = seed || x * .01, set = [[1, 1, c[0]], [.7, .74, c[1]], [.42, .48, c[2]]];
    var html = set.map(function (q, i) { return path(flameD(w * q[0], h * q[1], .4 + i, s + i), q[2]); }).join("");
    return g(this.live(html, function (el, t) { for (var i = 0; i < 3; i++) el.children[i].setAttribute("d", flameD(w * set[i][0], h * set[i][1], t, s + i * .6)); }), "translate(" + r1(x) + " " + r1(y) + ")");
  };
  var FIRE = ["#ff6a1a", "#ffa726", "#fff0a8"];
  K.FIRE = FIRE;
  K.fire = function (x, y, w, h, o) {
    o = o || {}; var c = o.c || FIRE;
    return this.glow(x, y - h * .4, Math.max(w, h) * (o.glow || 2.4), c[0], .5, "tl-fl") +
      this.flame(x - w * .27, y, w * .46, h * .62, c, 1.3 + x) + this.flame(x + w * .28, y, w * .44, h * .56, c, 4.1 + x) + this.flame(x, y + 2, w * .72, h, c, 2.2 + x) +
      (o.sparks === 0 ? "" : this.sparks(x, y - h * .5, { n: o.sparks || 14, w: w * 1.1, h: h * 2.2, c: c[1] }));
  };
  function pool(n, fn) { var s = "", i; for (i = 0; i < n; i++) s += fn(i); return s; }
  K.sparks = function (x, y, o) {
    var n = o.n || 14, r = rng(Math.round(x + y + n)), q = [], i, life = o.life || 2.6;
    for (i = 0; i < n; i++) q.push([(r() - .5) * o.w, r(), .7 + r() * .6, 1.3 + r() * 2.4, r() * 6]);
    function put(el, p, t) {
      var f = (t / (life * p[2]) + p[1]) % 1;
      el.setAttribute("cx", r1(x + p[0] * (1 + f * .7) + sin(f * 7 + p[4]) * 11 * f)); el.setAttribute("cy", r1(y - f * o.h)); el.setAttribute("opacity", r1(Math.min(1, f * 8) * (1 - f) * 10) / 10);
    }
    return this.live(pool(n, function (i) { return circ(0, 0, q[i][3], o.c); }), function (el, t) { for (var j = 0; j < n; j++) put(el.children[j], q[j], t); });
  };
  K.smoke = function (x, y, o) {
    var n = o.n || 9, r = rng(Math.round(x * 3 + y)), q = [], i, life = o.life || 9, c = o.c || ["#8a7a94", "#a897ae"];
    for (i = 0; i < n; i++) q.push([(i + r() * .6) / n, r() * 6, .75 + r() * .5]);
    return this.live(pool(n, function (i) { return "<g><circle r=\"1\" fill=\"" + c[0] + "\"/><circle cx=\"-.22\" cy=\"-.24\" r=\".68\" fill=\"" + (c[1] || c[0]) + "\"/></g>"; }), function (el, t) {
      for (var j = 0; j < n; j++) {
        var p = q[j], f = (t / life + p[0]) % 1, R = o.r * (.3 + f * 1.25) * p[2];
        el.children[j].setAttribute("transform", "translate(" + r1(x + (o.drift || 0) * f * f + sin(f * 5 + p[1]) * o.r * .35) + " " + r1(y - o.h * f) + ") scale(" + r1(R) + ")");
        el.children[j].setAttribute("opacity", Math.round(Math.min(1, f * 7) * Math.pow(1 - f, 1.1) * (o.op || .5) * 100) / 100);
      }
    });
  };
  K.motes = function (x, y, w, h, n, c, o) {
    var r = rng(Math.round(x + w + n)), q = [], i;
    for (i = 0; i < n; i++) q.push([x + r() * w, y + r() * h, r() * 6, 1 + r() * 2.2, .3 + r() * .7]);
    return this.live(pool(n, function (i) { return circ(q[i][0], q[i][1], q[i][3], c, op(.5)); }), function (el, t) {
      for (var j = 0; j < n; j++) { var p = q[j], e = el.children[j]; e.setAttribute("cx", r1(p[0] + sin(t * .3 * p[4] + p[2]) * 26)); e.setAttribute("cy", r1(p[1] + cos(t * .37 * p[4] + p[2]) * 18)); e.setAttribute("opacity", r1((o || .7) * (.5 + .5 * sin(t * p[4] * 1.4 + p[2])) * 10) / 10); }
    });
  };
  K.fall = function (n, c, rmax, seed, wind, speed) {
    var r = rng(seed || 3), q = [], i;
    for (i = 0; i < n; i++) q.push([r() * 2400 - 100, r(), .6 + r() * .8, rmax * (.3 + r() * .7), r() * 6]);
    return this.live(pool(n, function (i) { return circ(0, 0, q[i][3], c, op(r1((.35 + r() * .6) * 10) / 10)); }), function (el, t) {
      for (var j = 0; j < n; j++) { var p = q[j], f = (t * p[2] / (speed || 14) + p[1]) % 1; el.children[j].setAttribute("cx", r1(p[0] + (wind || 0) * f + sin(f * 10 + p[4]) * 16)); el.children[j].setAttribute("cy", r1(f * 940 - 20)); }
    });
  };
  K.bellows = function (x, y, s, c, flip) {
    return at(x, y, s, oval(0, 6, 78, 9, "#120a1e", op(.3)) + path("M-66 0Q-74 -40 -30 -46Q30 -46 62 -18L96 -8V2L62 4Z", c) + path("M-66 0Q-70 -18 -30 -20Q30 -20 62 -10L96 -4V2L62 4Z", dark(c, .4)) + line("M-46 -40L-40 0M-22 -45L-16 0M4 -44L10 0", dark(c, .5), 3.4, op(.7)) + g(rect(-78, -58, 74, 11, 5, "#8a5a3e") + rect(-78, -58, 74, 4, 2, "#c08a5a"), "", 'class="tl-work" style="transform-origin:0 -46px"'), flip);
  };
  K.bubbles = function (x, y, w, h, n, c, rmax, o) {
    var r = rng(Math.round(x + y * 3 + n)), q = [], i;
    for (i = 0; i < n; i++) q.push([(r() - .5) * w, r(), .7 + r() * .7, (rmax || 5) * (.35 + r() * .65), r() * 6]);
    return this.live(pool(n, function () { return circ(0, 0, 1, c); }), function (el, t) {
      for (var j = 0; j < n; j++) { var p = q[j], e = el.children[j], f = (t / (3.2 * p[2]) + p[1]) % 1; e.setAttribute("cx", r1(x + p[0] + sin(f * 9 + p[4]) * 3)); e.setAttribute("cy", r1(y - h * f)); e.setAttribute("r", r1(p[3] * (.5 + f * .6))); e.setAttribute("opacity", r1(Math.min(1, f * 6, (1 - f) * 6) * (o || .8) * 10) / 10); }
    });
  };

  K.birds = function (x, y, s, c, n) {
    var o = "", i, r = rng(Math.round(x));
    for (i = 0; i < (n || 5); i++) { var bx = i * 34 + r() * 20, by = Math.abs(i - 2) * 14 + r() * 14, w = 11 + r() * 6; o += path("M" + r1(bx - w) + " " + r1(by - 5) + "Q" + r1(bx - w * .4) + " " + r1(by - 9) + " " + r1(bx) + " " + r1(by) + "Q" + r1(bx + w * .4) + " " + r1(by - 9) + " " + r1(bx + w) + " " + r1(by - 5) + "Q" + r1(bx + w * .4) + " " + r1(by - 4) + " " + r1(bx) + " " + r1(by + 4) + "Q" + r1(bx - w * .4) + " " + r1(by - 4) + " " + r1(bx - w) + " " + r1(by - 5) + "Z", c); }
    return at(x, y, s, g(o, "", 'class="tl-float"'));
  };
  K.fountain = function (x, y, o) {
    var n = o.n || 24, r = rng(Math.round(x + n)), q = [], i, life = o.life || 1.8;
    for (i = 0; i < n; i++) q.push([(r() - .5) * 2, .6 + r() * .4, r(), o.r * (.4 + r() * .8), .8 + r() * .5]);
    return this.live(pool(n, function (i) { return circ(0, 0, q[i][3], o.c[i % o.c.length]); }), function (el, t) {
      for (var j = 0; j < n; j++) { var p = q[j], f = (t / (life * p[4]) + p[2]) % 1, e = el.children[j]; e.setAttribute("cx", r1(x + p[0] * o.w * f)); e.setAttribute("cy", r1(y - o.h * p[1] * 4 * f * (1 - f * .92))); e.setAttribute("opacity", r1(Math.min(1, (1 - f) * 5) * 10) / 10); }
    });
  };
  K.lava = function (d, w, o) {
    return line(d, "#5a1420", w * 1.7, op(o || .8)) + line(d, "#e8381a", w) + line(d, "#ff8a2a", w * .62) + line(d, "#ffd86a", w * .26, 'class="tl-pu"');
  };
  K.flow = function (pts, w0, w1, seed) {
    var r = rng(seed || 3), c = [], n = pts.length, i, j, k = this;
    for (i = 0; i < n - 1; i++) for (j = 0; j < 4; j++) { var t = j / 4, e = t * t * (3 - 2 * t); c.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * e, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t]); }
    c.push(pts[n - 1]);
    var ns = c.map(function () { return .7 + r() * .7; });
    return [[1.7, "#4a1020", .75], [1.15, "#d9301a", 1], [.72, "#ff8426", 1], [.3, "#ffdc72", 1]].map(function (q, z) {
      var L = [], R = [], m = c.length;
      c.forEach(function (a, h) { var w = (w0 + (w1 - w0) * h / (m - 1)) / 2 * ns[h] * q[0]; L.push([a[0] - w, a[1]]); R.unshift([a[0] + w * (1.1 - ns[h] * .1), a[1]]); });
      return path(smooth(L) + "L" + smooth(R).slice(1) + "Z", q[1], op(q[2]) + (z === 3 ? ' class="tl-pu"' : ""));
    }).join("");
  };
  K.facets = function (x, y, w, h, n, c, seed, o) {
    var r = rng(seed || 1), s = "", i;
    for (i = 0; i < n; i++) { var a = x + r() * w, b = y + r() * h, u = 40 + r() * 110, v = 26 + r() * 70; s += path(poly([[a, b], [a + u * .55, b - v * .3], [a + u, b + v * .25], [a + u * .7, b + v], [a + u * .15, b + v * .8]]), c[i % c.length], op(r1((.18 + r() * .4) * (o || 1) * 10) / 10)); }
    return s;
  };
  K.beam = function (pts, c, a, b, dir) { return path(poly(pts), this.lin([[0, c, a], [1, c, b || 0]], dir), 'class="tl-pu"'); };

  K.bricks = function (x, y, w, h, c, seed, dens, bw) {
    var r = rng(seed || 1), o = "", i, j, W = bw || 62, H = W * .42;
    for (j = 0; j * H < h; j++) for (i = -1; i * W < w; i++) if (r() < (dens || .3)) { var bx = x + i * W + (j % 2 ? W / 2 : 0), ww = W - 6; if (bx < x || bx + ww > x + w) continue; o += rect(bx, y + j * H, ww, H - 6, 5, c[Math.floor(r() * c.length)], op(r1((.3 + r() * .5) * 10) / 10)); }
    return o;
  };
  K.planks = function (y, c, cx) {
    var o = rect(-150, y, 2500, 930 - y, 0, this.lin([c[0], c[1]])), i;
    for (i = -26; i <= 26; i++) o += line("M" + r1(cx + i * 60) + " " + y + "L" + r1(cx + i * 150) + " 930", c[2], 3, op(.55));
    [.16, .4, .72].forEach(function (f, n) { var yy = y + (930 - y) * f; for (i = -9 + n; i < 10; i += 2) o += line("M" + r1(cx + i * (60 + 90 * f) * 1.0) + " " + r1(yy) + "h" + r1(60 + 90 * f), c[2], 3, op(.5)); });
    return o + rect(-150, y - 3, 2500, 6, 0, c[2], op(.7));
  };
  K.window = function (x, y, w, h, o) {
    var a = o.arch ? w / 2 : 0, k = this;
    function shape(e) { var W = w + e * 2, H = h + e * 2, X = x - e, Y = y - e, A = a ? W / 2 : 0; return a ? "M" + X + " " + (Y + H) + "V" + (Y + A) + (o.arch === "gothic" ? "Q" + X + " " + (Y + A * .3) + " " + (X + W / 2) + " " + (Y - A * .35) + "Q" + (X + W) + " " + (Y + A * .3) + " " + (X + W) + " " + (Y + A) : "A" + A + " " + A + " 0 0 1 " + (X + W) + " " + (Y + A)) + "V" + (Y + H) + "Z" : "M" + X + " " + Y + "h" + W + "v" + H + "h" + -W + "Z"; }
    var fr = o.frame || "#6a4a4a", d = shape(0), i, bars = "";
    for (i = 1; i < (o.nx || 2); i++) bars += rect(x + w * i / (o.nx || 2) - 4, y - h * .2, 8, h * 1.3, 0, fr) + rect(x + w * i / (o.nx || 2) + 1, y - h * .2, 3, h * 1.3, 0, dark(fr, .35));
    for (i = 1; i < (o.ny || 3); i++) bars += rect(x, y + h * i / (o.ny || 3) - 4, w, 8, 0, fr) + rect(x, y + h * i / (o.ny || 3) + 2, w, 3, 0, dark(fr, .35));
    return path(shape(22), dark(fr, .45)) + path(shape(16), fr) + path(shape(5), dark(fr, .55)) + k.clip(d, rect(x - 5, y - h * .4, w + 10, h * 1.5, 0, k.lin(o.sky)) + (o.view || "") + bars + path(poly([[x + w * .1, y + h], [x + w * .5, y - h * .2], [x + w * .72, y - h * .2], [x + w * .32, y + h]]), "#fff", op(.07))) +
      rect(x - 34, y + h + 14, w + 68, 18, 5, lite(fr, .14)) + rect(x - 34, y + h + 26, w + 68, 8, 4, dark(fr, .4));
  };
  K.table = function (x, y, w, h, c, o) {
    o = o || {}; var d = dark(c, .5), s = oval(x + w / 2, y + h + 4, w * .54, 14, "#0e0718", op(.4)), i;
    [18, w - 46].forEach(function (lx) { s += rect(x + lx, y + 20, 28, h - 18, 4, dark(c, .3)) + rect(x + lx + 17, y + 20, 11, h - 18, 4, d); });
    s += rect(x + 30, y + 20, w - 60, 40, 3, dark(c, .4));
    for (i = 0; i < (o.drawers || 0); i++) { var dw = (w - 90) / o.drawers; s += rect(x + 45 + i * dw, y + 26, dw - 10, 28, 4, dark(c, .22)) + circ(x + 40 + i * dw + dw / 2, y + 40, 4, "#e8b860"); }
    return s + rect(x, y, w, 24, 6, this.lin([[0, lite(c, .22)], [.3, c], [1, dark(c, .35)]])) + rect(x + 6, y + 2, w - 12, 4, 2, lite(c, .5), op(.5));
  };
  K.bottle = function (x, y, h, c, kind, o) {
    o = o || {}; var w = h * (kind === 1 ? .52 : kind === 2 ? .7 : .4), nk = w * .26, pr = kind === 2 ? [[w * .4, 0], [w * .5, h * .2], [w * .42, h * .42], [nk, h * .58], [nk, h * .86], [nk * 1.3, h * .88]] : [[w * .46, 0], [w * .5, h * .06], [w * .5, h * .52], [nk * 1.05, h * .7], [nk, h * .88], [nk * 1.3, h * .9]];
    var v = this.vessel(x, y, pr, mix(c, "#cfe4ff", .55), op(o.glassOp || .32)), L = o.fill == null ? .45 : o.fill;
    return v.svg + this.clip(v.d, rect(x - w, y - h * L, w * 2, h, 0, this.lin([lite(c, .25), c])) + oval(x, y - h * L, w * .5, w * .07, lite(c, .5))) + path(v.d, "none", 'stroke="#eaf4ff" stroke-opacity=".5" stroke-width="2.2"') + line("M" + r1(x - w * .32) + " " + r1(y - h * .1) + "V" + r1(y - h * .44), "#fff", w * .07 + 1.5, op(.55)) + (o.cork === 0 ? "" : rect(x - nk * .9, y - h, nk * 1.8, h * .14, 3, "#a8744e")) + (o.label ? rect(x - w * .3, y - h * .34, w * .6, h * .18, 2, "#f3e2c0", op(.9)) : "");
  };
  K.shelf = function (x, y, w, o) {
    o = o || {}; var r = rng(o.seed || Math.round(x + y)), c = o.c || "#7a4a3e", s = "", X = x + 14, cols = o.cols || ["#e8785a", "#5ab0a8", "#f0b95a", "#8a6ab8", "#7ab86a", "#d8607a"], H = o.h || 78, i = 0;
    while (X < x + w - 26) {
      var kd = r(), col = cols[Math.floor(r() * cols.length)];
      if ((o.kind === "books" || (o.kind !== "bottles" && kd < .4))) { var bw = 11 + r() * 12, bh = H * (.62 + r() * .36); s += rect(X, y - bh, bw, bh, 2, col) + rect(X + bw * .6, y - bh, bw * .4, bh, 2, dark(col, .35)) + rect(X, y - bh * .82, bw, 3, 0, lite(col, .5), op(.8)) + rect(X, y - bh * .25, bw, 3, 0, lite(col, .5), op(.8)); X += bw + 1 + (r() < .16 ? 16 : 0); }
      else { var bh2 = H * (.55 + r() * .4), kk = i % 3; s += this.bottle(X + bh2 * .3, y, bh2, col, kk, { label: r() < .4 }); X += bh2 * .72; }
      i++;
    }
    return s + rect(x, y, w, 13, 4, lite(c, .12)) + rect(x, y + 8, w, 7, 3, dark(c, .4)) + rect(x + 20, y + 14, 10, 20, 2, dark(c, .35)) + rect(x + w - 30, y + 14, 10, 20, 2, dark(c, .35));
  };
  K.candle = function (x, y, s, h) {
    var H = h || 56;
    return this.glow(x, y - (H + 18) * s, 190 * s, "#ffb44a", .5, "tl-fl") + at(x, y, s, path("M-24 0q0-9 10-9h28q10 0 10 9z", "#c8923e") + rect(-9, -H, 18, H - 6, 4, this.lin(["#fff3d6", "#e8c79a"], "h")) + path("M-9 " + (-H + 4) + "q3 14 7 2q4 18 11 -3v-5h-18z", "#fffaf0") + line("M0 " + -H + "v-7", "#3a2430", 2.4)) + this.flame(x, y - (H + 5) * s, 17 * s, 36 * s, FIRE, x);
  };
  K.flask = function (x, y, s, c, o) {
    o = o || {}; var pr = o.kind === "conical" ? [[46, 0], [47, 6], [14, 78], [13, 104], [17, 108]] : [[18, 0], [46, 26], [46, 62], [14, 92], [12, 140], [16, 145]];
    pr = pr.map(function (q) { return [q[0] * s, q[1] * s]; });
    var v = this.vessel(x, y, pr, "#dff0ff", op(.2)), L = (o.level || 46) * s, w = 60 * s;
    return (o.glow ? this.glow(x, y - 40 * s, o.glow * s, o.gc || c, .75, "tl-pu") : "") + v.svg + this.clip(v.d, rect(x - w, y - L, w * 2, L + 20, 0, this.lin([lite(c, .35), c, dark(c, .2)])) + oval(x, y - L, 47 * s, 6 * s, lite(c, .6)) + (o.bub ? this.bubbles(x, y, 60 * s, L, o.bub, "#ffffff", 5 * s, .6) : "")) + path(v.d, "none", 'stroke="#f2faff" stroke-opacity=".65" stroke-width="' + r1(3 * s) + '"') + line("M" + r1(x - 32 * s) + " " + r1(y - (o.kind === "conical" ? 18 : 34) * s) + (o.kind === "conical" ? "l" + r1(16 * s) + " " + r1(-46 * s) : "q" + r1(-4 * s) + " " + r1(-16 * s) + " " + r1(6 * s) + " " + r1(-26 * s)), "#fff", 5 * s, op(.65));
  };
  K.paper = function (x, y, w, h, rot, more) {
    var o = rect(0, 0, w, h, 3, "#f6e6c4") + path("M" + w * .55 + " 0h" + w * .45 + "v" + h + "h" + -w * .2 + "z", "#e6cd9e", op(.6)), i;
    if (!more) for (i = 0; i < Math.floor(h / 13) - 1; i++) o += rect(w * .12, 11 + i * 13, w * (.5 + (i * 37 % 30) / 100), 3, 1.5, "#8a6a5a", op(.7));
    return g(o + (more || ""), "translate(" + x + " " + y + ") rotate(" + (rot || 0) + ")");
  };
  K.hut = function (x, y, s, c) {
    var w = path("M-62 0V-52H62V0Z", c[0]) + path("M8 0V-52H62V0Z", dark(c[0], .3)) + path("M-17 0V-26Q-17 -42 0 -42Q17 -42 17 -26V0Z", "#2a1428") + circ(0, -10, 14, "#ffb04a", op(.6)), i;
    w += path("M-88 -40Q-40 -92 -6 -136Q0 -142 6 -136Q40 -92 88 -40Q0 -22 -88 -40Z", c[1]) + path("M4 -138Q40 -92 88 -40Q50 -31 14 -30Q24 -84 4 -138Z", dark(c[1], .32));
    for (i = 0; i < 9; i++) w += line("M" + (-72 + i * 18) + " " + (-38 + (4 - Math.abs(i - 4)) * 2) + "L" + r1((-72 + i * 18) * .42) + " -94", dark(c[1], .4), 2.4, op(.5));
    return at(x, y, s, w);
  };

  function ik(a, b, l1, l2, bend) {
    var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.sqrt(dx * dx + dy * dy), l1 + l2 - .5) || 1, m = Math.sqrt(dx * dx + dy * dy) || 1;
    dx /= m; dy /= m;
    var q = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - q * q));
    return { e: [a[0] + dx * q - dy * h * bend, a[1] + dy * q + dx * h * bend], b: [a[0] + dx * d, a[1] + dy * d] };
  }
  function bend2(a, b, l1, l2, side, force) {
    if (force) return ik(a, b, l1, l2, force);
    var p = ik(a, b, l1, l2, 1), q = ik(a, b, l1, l2, -1);
    return p.e[1] + side * p.e[0] * .6 > q.e[1] + side * q.e[0] * .6 ? p : q;
  }
  var HAIR = {
    short: "M-36 3C-42 -30 -24 -46 2 -46C28 -46 41 -28 36 3C35 -8 31 -15 23 -20C8 -13 -12 -13 -24 -21C-31 -15 -35 -8 -36 3Z",
    messy: "M-37 8C-46 -4 -44 -20 -36 -27C-37 -41 -22 -48 -13 -45C-4 -55 14 -53 19 -46C33 -46 42 -33 38 -22C45 -13 42 1 36 8C36 -6 31 -14 24 -17L15 -9L9 -18L-1 -10L-9 -19L-18 -9L-26 -17C-32 -11 -35 -2 -37 8Z",
    side: "M-36 4C-43 -26 -26 -47 0 -47C26 -47 42 -28 36 6C36 -6 33 -14 27 -19C10 -13 -10 -19 -19 -30C-23 -20 -34 -12 -36 4Z",
    recede: "M-36 8C-41 -12 -38 -26 -30 -34C-31 -20 -31 -10 -32 6ZM36 8C41 -12 38 -26 30 -34C31 -20 31 -10 32 6Z",
    wig: "M-38 12C-46 -26 -28 -53 0 -53C28 -53 46 -26 38 12C37 -8 30 -24 20 -28C8 -33 -8 -33 -20 -28C-30 -24 -37 -8 -38 12Z",
    long: "M-37 14C-44 -26 -26 -47 0 -47C26 -47 44 -26 37 14C36 -8 26 -24 2 -32C-26 -24 -36 -8 -37 14Z",
    bob: "M-40 24C-48 -26 -28 -48 0 -48C28 -48 48 -26 40 24C34 26 30 22 31 8C32 -6 30 -14 24 -20C8 -12 -10 -13 -23 -21C-30 -14 -32 -6 -31 8C-30 22 -34 26 -40 24Z"
  };
  K.person = function (o) {
    var k = this, s = o.s || 1, skin = o.skin || "#e8b088", sk2 = mix(skin, "#6b2a3a", .3), hc = o.hc || "#3a2430", top = o.top || "#b5563c", bot = o.bot || dark(top, .35), shoe = o.shoe || "#3a2430";
    var hip = o.hip || -68, lean = o.lean || 0, sx = lean, sy = hip - 70, hx = sx + (o.hx || lean * .25), hy = sy - 42 + (o.hy || 0), turn = o.turn || 0;
    var lit = o.lit === "r" ? 1 : -1, lc = o.lc || "#ffd9a0", la = o.la == null ? .4 : o.la, da = o.da == null ? .38 : o.da;
    var sh = k.lin(lit < 0 ? [[0, lc, la], [.4, lc, 0], [.55, "#1a0a2e", 0], [1, "#1a0a2e", da]] : [[0, "#1a0a2e", da], [.45, "#1a0a2e", 0], [.6, lc, 0], [1, lc, la]], "h");
    function limb(a, el, b, w, c) { var d = "M" + r1(a[0]) + " " + r1(a[1]) + "Q" + r1(el[0]) + " " + r1(el[1]) + " " + r1(b[0]) + " " + r1(b[1]); return line(d, dark(c, .28), w) + g(line(d, c, w * .78), "translate(" + lit * w * .1 + " " + -w * .06 + ")"); }
    function arm(side, tgt, cls) {
      if (!tgt) return "";
      var a = [sx + side * 21, sy + 5], q = bend2(a, tgt, 40, 38, side, tgt[2]), slv = o.slv || top, bare = o.bare, h = q.b, w = o.aw || 17;
      var c1 = [2 * q.e[0] - (a[0] + h[0]) / 2, 2 * q.e[1] - (a[1] + h[1]) / 2], ctl = [(q.e[0] * 1.5 + c1[0] * .5) / 2, (q.e[1] * 1.5 + c1[1] * .5) / 2];
      var arms = bare ? limb(a, ctl, h, w * .82, skin) + limb(a, [(a[0] + q.e[0]) / 2, (a[1] + q.e[1]) / 2], [a[0] + (q.e[0] - a[0]) * .55, a[1] + (q.e[1] - a[1]) * .55], w * 1.12, slv) : limb(a, ctl, h, w, slv);
      if (o.cuff && !bare) arms += circ(h[0], h[1], w * .56, o.cuff);
      var hand = circ(h[0] + (h[0] - q.e[0]) * .12, h[1] + (h[1] - q.e[1]) * .12, w * .5, sk2) + circ(h[0] + (h[0] - q.e[0]) * .12 + lit * 1.2, h[1] + (h[1] - q.e[1]) * .12 - 1, w * .43, skin);
      var hold = tgt[3] ? g(tgt[3], "translate(" + r1(h[0]) + " " + r1(h[1]) + ")") : "";
      return g(arms + hold + hand, "", cls ? 'class="' + cls + '" style="transform-origin:' + r1(a[0]) + "px " + r1(a[1]) + 'px"' : "");
    }
    function leg(side, f) {
      var a = [side * 13, hip - 4], q = ik(a, [f[0], f[1] - 8], 38, 36, f[2] || (f[0] >= a[0] ? -.6 : .6)), w = o.lw || 22, c = side < 0 ? bot : dark(bot, .12);
      var d = "M" + r1(a[0]) + " " + r1(a[1]) + "Q" + r1(q.e[0]) + " " + r1(q.e[1]) + " " + r1(q.b[0]) + " " + r1(q.b[1]), dir = f[3] || (turn < 0 ? -1 : 1);
      return line(d, c, w) + (o.barefoot ? "" : "") + path("M" + r1(q.b[0] - dir * 11) + " " + r1(f[1]) + "v-13q" + dir * 12 + " -6 " + dir * 20 + " 2q" + dir * 13 + " 2 " + dir * 13 + " 11z", o.barefoot ? sk2 : shoe);
    }
    var F = o.feet || [[-14, 0], [14, 0]], sk = o.skirt == null ? 18 : o.skirt, w = (o.w || 29), fl = o.flare == null ? 4 + sk * .12 : o.flare;
    var bd = "M" + r1(sx - 27) + " " + r1(sy + 8) + "Q" + r1(sx - 28) + " " + r1(sy - 11) + " " + r1(sx - 9) + " " + r1(sy - 14) + "L" + r1(sx + 9) + " " + r1(sy - 14) + "Q" + r1(sx + 28) + " " + r1(sy - 11) + " " + r1(sx + 27) + " " + r1(sy + 8) + "Q" + r1(sx * .5 + w) + " " + r1(hip - 30) + " " + r1(w + fl) + " " + r1(hip + sk) + "Q0 " + r1(hip + sk + 8) + " " + r1(-w - fl) + " " + r1(hip + sk) + "Q" + r1(sx * .5 - w) + " " + r1(hip - 30) + " " + r1(sx - 27) + " " + r1(sy + 8) + "Z";
    var body = path(bd, top) + (o.deco ? k.clip(bd, g(o.deco, "translate(" + r1(sx) + " " + r1(sy) + ")")) : "") + path(bd, sh);
    if (o.belt) body += line("M" + r1(-w + 1) + " " + (hip - 6) + "Q0 " + (hip + 3) + " " + r1(w - 1) + " " + (hip - 6), o.belt, 7);
    var hd = "M-33 -4C-34 -26 -20 -36 0 -36C20 -36 34 -26 33 -4C32 18 18 34 0 34C-18 34 -32 18 -33 -4Z", tx = turn * 11, h = "";
    var hs = o.hair || "short";
    if (hs === "long") h += path("M-38 -8C-42 -40 -24 -48 0 -48C24 -48 42 -40 38 -8C40 18 46 34 40 52C24 62 -24 62 -40 52C-46 34 -40 18 -38 -8Z", dark(hc, .25));
    if (hs === "mane") h += path("M-40 -8C-46 -42 -24 -52 0 -52C26 -52 46 -40 40 -6C48 10 52 30 44 46C20 54 -20 54 -44 46C-52 30 -46 10 -40 -8Z", dark(hc, .25));
    if (hs === "bun" || hs === "topknot") h += circ(hs === "bun" ? -turn * 26 : 0, hs === "bun" ? -38 : -52, hs === "bun" ? 17 : 12, dark(hc, .2)) + circ(hs === "bun" ? -turn * 26 - 3 : -2, hs === "bun" ? -41 : -54, hs === "bun" ? 13 : 9, hc);
    if (hs === "wig") h += circ(-39, 14, 12, dark(hc, .2)) + circ(39, 14, 12, dark(hc, .2)) + circ(-38, 0, 12, hc) + circ(38, 0, 12, hc) + path("M-10 30Q0 60 12 34Z", dark(hc, .15));
    h += circ(-33, 2, 8, sk2) + circ(33, 2, 8, sk2) + path(hd, skin);
    var ex = o.exp || "smile", ey = 2, eo = 12.5;
    h += oval(tx - 18, 13, 6.5, 4.5, "#ff6b5e", op(.28)) + oval(tx + 18, 13, 6.5, 4.5, "#ff6b5e", op(.28));
    if (ex === "wow") h += circ(tx - eo, ey - 1, 7.2, "#fff") + circ(tx + eo, ey - 1, 7.2, "#fff") + circ(tx - eo + turn * 2, ey - 1, 3.6, "#241326") + circ(tx + eo + turn * 2, ey - 1, 3.6, "#241326");
    else if (ex === "shut") h += line("M" + (tx - eo - 5) + " " + ey + "q5 5 10 0M" + (tx + eo - 5) + " " + ey + "q5 5 10 0", "#241326", 2.6);
    else h += oval(tx - eo, ey, 3.7, 5.2, "#241326") + oval(tx + eo, ey, 3.7, 5.2, "#241326") + circ(tx - eo + 1.3, ey - 2, 1.4, "#fff") + circ(tx + eo + 1.3, ey - 2, 1.4, "#fff");
    var bz = ex === "focus" ? 3 : ex === "wow" ? -5 : 0;
    h += line("M" + r1(tx - eo - 6) + " " + (-9 - (ex === "focus" ? 2 : 0) + (bz < 0 ? bz : 0)) + "q6 -3 12 " + bz + "M" + r1(tx + eo + 6) + " " + (-9 - (ex === "focus" ? 2 : 0) + (bz < 0 ? bz : 0)) + "q-6 -3 -12 " + bz, o.brow || dark(hc, .2), 3.2);
    h += oval(tx * 1.35, 9, 4.6, 3.6, sk2, op(.75));
    if (ex === "wow") h += oval(tx, 21, 4.5, 5.5, "#5a1f2e"); else if (ex === "focus") h += line("M" + r1(tx - 5) + " 20h10", "#5a1f2e", 2.6); else if (ex === "open") h += path("M" + r1(tx - 8) + " 17q8 3 16 0q-2 11 -8 11q-6 0 -8 -11z", "#5a1f2e"); else h += line("M" + r1(tx - 7) + " 18q7 7 14 0", "#5a1f2e", 2.6);
    var bc = o.bc || hc;
    if (o.beard === "full") h += path("M-34 -2C-33 24 -20 40 0 41C20 40 33 24 34 -2C30 8 24 13 " + r1(tx + 11) + " 13Q" + r1(tx) + " 9 " + r1(tx - 11) + " 13C-24 13 -30 8 -34 -2Z", bc) + path("M" + r1(tx - 8) + " 20q8 3 16 0q-2 7 -8 7q-6 0 -8 -7z", "#c9606a");
    if (o.beard === "long") h += path("M-34 -2C-35 26 -30 56 0 74C30 56 35 26 34 -2C30 8 24 13 " + r1(tx + 11) + " 13Q" + r1(tx) + " 9 " + r1(tx - 11) + " 13C-24 13 -30 8 -34 -2Z", bc) + line("M-14 34Q-10 52 -2 62M12 32Q10 50 6 60M-24 20Q-22 34 -16 44M24 20Q23 34 17 44", dark(bc, .3), 2.4, op(.6)) + path("M" + r1(tx - 7) + " 20q7 3 14 0q-2 6 -7 6q-5 0 -7 -6z", "#c9606a");
    if (o.beard === "mus" || o.beard === "goatee") h += path("M" + r1(tx) + " 13C" + r1(tx - 8) + " 11 " + r1(tx - 16) + " 14 " + r1(tx - 21) + " 21C" + r1(tx - 12) + " 21 " + r1(tx - 6) + " 20 " + r1(tx) + " 17C" + r1(tx + 6) + " 20 " + r1(tx + 12) + " 21 " + r1(tx + 21) + " 21C" + r1(tx + 16) + " 14 " + r1(tx + 8) + " 11 " + r1(tx) + " 13Z", bc);
    if (o.beard === "goatee") h += path("M" + r1(tx - 9) + " 26Q" + r1(tx) + " 24 " + r1(tx + 9) + " 26Q" + r1(tx + 7) + " 44 " + r1(tx) + " 52Q" + r1(tx - 7) + " 44 " + r1(tx - 9) + " 26Z", bc);
    h += path(hd, sh);
    if (HAIR[hs] || hs === "bun" || hs === "topknot" || hs === "mane") { var hp = HAIR[hs] || (hs === "mane" ? HAIR.messy : HAIR.short); h += path(hp, hc) + g(path(hp, sh), "", op(.8)); if (hs !== "recede") h += line(lit < 0 ? "M-29 -24Q-20 -39 -3 -40" : "M29 -24Q20 -39 3 -40", lite(hc, .45), 4, op(.55)); }
    if (o.glasses) h += line("M" + r1(tx - eo - 9) + " 2a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M" + r1(tx + eo - 9) + " 2a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M" + r1(tx - 3.5) + " 1h7", o.glasses, 2.4) + circ(tx - eo, 2, 9, "#fff", op(.14)) + circ(tx + eo, 2, 9, "#fff", op(.14));
    if (o.hat) h += o.hat;
    var neck = line("M" + r1(sx) + " " + r1(sy - 8) + "L" + r1(hx) + " " + r1(hy + 28), sk2, 17);
    var head = g(g(h, "translate(" + r1(hx) + " " + r1(hy) + ")" + (o.tilt ? " rotate(" + o.tilt + ")" : "")), "", 'class="tl-nod" style="transform-origin:' + r1(hx) + "px " + r1(hy + 30) + "px;animation-delay:-" + r1((o.x || 0) % 5) + 's"');
    var col = o.collar ? path("M" + r1(sx - 14) + " " + r1(sy - 15) + "L" + r1(sx) + " " + r1(sy + 7) + "L" + r1(sx + 14) + " " + r1(sy - 15) + "Q" + r1(sx) + " " + r1(sy - 8) + " " + r1(sx - 14) + " " + r1(sy - 15) + "Z", o.collar) : "";
    var out = oval((F[0][0] + F[1][0]) / 2, 2, 46 + Math.abs(F[1][0] - F[0][0]) * .3, 8, "#120a1e", op(.32));
    out += (o.back || "") + arm(turn < 0 ? -1 : 1, turn < 0 ? o.hL : o.hR, turn < 0 ? o.aL : o.aR) + leg(turn < 0 ? -1 : 1, F[turn < 0 ? 0 : 1]) + leg(turn < 0 ? 1 : -1, F[turn < 0 ? 1 : 0]) + neck + body + col + (o.front || "") + head + (o.over || "") + arm(turn < 0 ? 1 : -1, turn < 0 ? o.hR : o.hL, turn < 0 ? o.aR : o.aL) + (o.last || "");
    return at(o.x || 0, o.y || 0, s, out, o.flip);
  };

  TL.build = function (name) { var k = new Kit(); TL.scenes[name](k); return k; };
})();
