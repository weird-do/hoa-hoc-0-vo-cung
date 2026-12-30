(function () {
  "use strict";
  var TL = window.Chem.Timeline, RAD = Math.PI / 180, TAU = Math.PI * 2;
  var VIEW = { min: .8, max: 12 };
  var raw = null, loading = null;

  function load() {
    if (!loading) {
      loading = fetch("js/data/globe.json").then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(prepare);
      loading.catch(function () { loading = null; });
    }
    return loading;
  }

  function vec(lon, lat, out, i) {
    var c = Math.cos(lat * RAD);
    out[i] = c * Math.cos(lon * RAD); out[i + 1] = c * Math.sin(lon * RAD); out[i + 2] = Math.sin(lat * RAD);
    return out;
  }
  function read(s, leveled) {
    var i = 0, x = 0, y = 0, pts = [], lv = [];
    function next() {
      var v = 0, m = 1, c;
      do { c = s.charCodeAt(i++); c -= c > 92 ? 36 : 35; v += (c >= 45 ? c - 45 : c) * m; m *= 45; } while (c >= 45);
      return v;
    }
    function sign(v) { return v & 1 ? -((v + 1) / 2) : v / 2; }
    while (i < s.length) {
      var a = next();
      if (leveled) { lv.push(a % 3); a = Math.floor(a / 3); }
      x += sign(a); y += sign(next());
      pts.push(x / 100, y / 100);
    }
    return { p: pts, lv: lv };
  }
  function solid(flat) {
    var n = flat.length / 2, out = new Float32Array(n * 3), i;
    for (i = 0; i < n; i++) vec(flat[2 * i], flat[2 * i + 1], out, 3 * i);
    return out;
  }
  function cap(p) {
    var n = p.length, c = [0, 0, 0], i, l, r = 1;
    for (i = 0; i < n; i += 3) { c[0] += p[i]; c[1] += p[i + 1]; c[2] += p[i + 2]; }
    l = Math.hypot(c[0], c[1], c[2]) || 1; c = [c[0] / l, c[1] / l, c[2] / l];
    for (i = 0; i < n; i += 3) r = Math.min(r, p[i] * c[0] + p[i + 1] * c[1] + p[i + 2] * c[2]);
    return { p: p, c: c, r: Math.acos(Math.max(-1, r)) };
  }

  function prepare(d) {
    var arcs = d.arcs.map(function (s) { return read(s, true); });
    function arcAt(id, k) {
      var a = arcs[id < 0 ? ~id : id], out = [], i, n = a.lv.length;
      for (i = 0; i < n; i++) if (a.lv[i] <= k) out.push(a.p[2 * i], a.p[2 * i + 1]);
      if (id < 0) { var r = []; for (i = out.length - 2; i >= 0; i -= 2) r.push(out[i], out[i + 1]); return r; }
      return out;
    }
    function ring(ids, k) {
      var out = [];
      ids.forEach(function (id) { var a = arcAt(id, k); a.length -= 2; for (var i = 0; i < a.length; i++) out.push(a[i]); });
      return cap(solid(out));
    }
    function rings(list) {
      var memo = [];
      return function (k) {
        return memo[k] || (memo[k] = list.filter(function (r) { return r[0] <= k; }).map(function (r) { return ring(r.slice(1), k); }).filter(function (r) { return r.p.length > 6; }));
      };
    }
    var blobs = function (l) { return l.map(function (s) { return cap(solid(read(s).p)); }); };
    var country = {}, lines = [];
    Object.keys(d.country).forEach(function (c) { country[c] = rings(d.country[c]); });
    function triples(list, k) {
      var out = [];
      for (var i = 0; i < list.length; i += k === 100 ? 3 : 4) out.push({ v: vec(list[i] / k, list[i + 1] / k, [0, 0, 0], 0), lat: list[i + 1] / k, lon: list[i] / k, a: list[i + 2], b: list[i + 3] });
      return out;
    }
    var trees = [], t = d.trees;
    for (var i = 0; i < t.length; i += 3) trees.push({ v: vec(t[i] / 10, t[i + 1] / 10, [0, 0, 0], 0), lat: t[i + 1] / 10, b: t[i + 2], r: ((i * 7919) % 100) / 100 });
    return (raw = {
      land: rings(d.land), country: country, border: function (k) { return lines[k] || (lines[k] = d.border.map(function (id) { return cap(solid(arcAt(id, k))); })); },
      ice: blobs(d.ice), lake: blobs(d.lake), forest: blobs(d.forest), dry: blobs(d.dry), desert: blobs(d.desert), sheet: blobs(d.sheet),
      peaks: triples(d.peaks, 10), trees: trees, towns: triples(d.towns, 100)
    });
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function step(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  function ramp(list, x) {
    var i = 0;
    if (x <= list[0]) return list[1];
    for (i = 2; i < list.length; i += 2) if (x <= list[i]) return lerp(list[i - 1], list[i + 1], (x - list[i - 2]) / (list[i] - list[i - 2]));
    return list[list.length - 1];
  }
  function mix(a, b, t) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = 0, s;
    for (s = 16; s >= 0; s -= 8) o |= Math.round(lerp(x >> s & 255, y >> s & 255, t)) << s;
    return "#" + (o + 16777216).toString(16).slice(1);
  }

  var ERAS = [
    [-12000, "Kỉ băng hà", "Ice age"], [-3300, "Những làng đầu tiên", "First villages"], [-500, "Thời kim loại cổ", "Early metals"], [500, "Thời cổ đại", "Antiquity"], [1500, "Thời Trung cổ", "Middle Ages"],
    [1780, "Thời thuyền buồm", "Age of sail"], [1880, "Thời máy hơi nước", "Age of steam"], [1957, "Thời điện khí", "Age of electricity"], [1e9, "Thời vũ trụ", "Space age"]
  ];
  function eraName(y) { return ERAS.filter(function (e) { return y < e[0]; })[0]; }
  function eraOf(y) {
    return {
      ice: ramp([-1000000, .55, -26000, 1, -18000, 1, -11000, .4, -7000, 0], y),
      arctic: ramp([-18000, 70, -7000, 78, 1900, 79, 2020, 82], y),
      wood: ramp([-18000, .75, -7000, 1, 1500, 1, 2000, .84], y),
      fire: ramp([-1000000, .5, -9000, .7, 1850, 1, 1900, 0], y),
      power: ramp([1880, 0, 1930, .3, 1960, .55, 2010, 1], y),
      sail: ramp([700, 0, 1000, .25, 1500, .6, 1600, 1, 1850, 1, 1900, .2, 1930, 0], y),
      steam: ramp([1825, 0, 1880, 1, 1940, 1, 1960, 0], y),
      cargo: ramp([1935, 0, 1965, 1], y), plane: ramp([1925, 0, 1955, .6, 1990, 1], y), space: ramp([1956, 0, 1957, .2, 1975, .6, 2020, 1], y),
      year: y
    };
  }

  var HEARTHS = [
    [23.6, -27.9, -1100000, -9000], [36.8, -1, -1100000, -9000], [35, 32.5, -800000, 1900], [133.9, -13, -30000, -5000], [4.4, 44.4, -30000, -9000], [16, 49, -30000, -9000], [116, 28.7, -20000, -9000], [138, 36, -15000, 300],
    [35.4, 31.9, -9000, -5000], [32.8, 37.7, -7500, -5600], [45.6, 31.3, -5000, 0], [31.2, 29.9, -4000, 1900], [32.6, 25.7, -3000, -300], [68.1, 27.3, -2600, -1800], [44.4, 32.5, -2300, -300], [114.3, 36.1, -1600, -1000], [23.7, 38, -1400, 1900],
    [108.9, 34.3, -1100, 1900], [12.5, 41.9, -700, 1900], [10.3, 36.8, -800, 1900], [85.1, 25.6, -500, 1900], [29.9, 31.2, -330, 1900], [-98.8, 19.7, 0, 650], [29, 41, 330, 1900], [44.4, 33.3, 762, 1900], [-89.6, 17.2, 200, 900], [2.3, 48.9, 900, 1900],
    [103.9, 13.4, 900, 1430], [114.3, 34.8, 950, 1900], [-4.8, 37.9, 750, 1900], [116.4, 39.9, 1270, 1900], [77.2, 28.6, 1200, 1900], [-72, -13.5, 1200, 1900], [-99.1, 19.4, 1325, 1900], [-3, 16.8, 1200, 1700], [0, 51.5, 1100, 1900], [12.3, 45.4, 1000, 1900],
    [135.8, 35, 800, 1900], [105.8, 21, 1010, 1900], [37.6, 55.8, 1300, 1900], [4.9, 52.4, 1550, 1900], [18.1, 59.3, 1500, 1900], [13.4, 52.5, 1650, 1900], [-74, 40.7, 1700, 1900], [-43.2, -22.9, 1700, 1900], [139.7, 35.7, 1650, 1900], [30.3, 59.9, 1710, 1900], [88.4, 22.6, 1750, 1900], [16.4, 48.2, 1300, 1900], [120.2, 30.3, 1130, 1900]
  ].map(function (h) { return { v: vec(h[0], h[1], [0, 0, 0], 0), from: h[2], to: h[3], k: (h[0] * 13.7 % 1 + 1) % 1 }; });
  var SEA = [
    [[45, 12, 60, 12, 74, 7, 92, 5, 101, 3], 700], [[106, 7, 113, 14, 121, 24, 130, 30], 700], [[-6, 48, -30, 46, -55, 43, -71, 40], 1500], [[-10, 38, -20, 15, -14, -12, 4, -34, 30, -37, 55, -18, 72, 6], 1498], [[-80, 6, -110, 14, -150, 18, 172, 15, 142, 13, 126, 13], 1565],
    [[-41, -23, -30, -4, -24, 18, -11, 37], 1530], [[141, 35, 172, 44, -152, 44, -126, 38], 1850], [[78, 2, 95, -14, 110, -33, 128, -37, 148, -40], 1790], [[-68, 38, -73, 26, -62, 16, -40, 4], 1600]
  ].map(track);
  var AIR = [[[0, 51, -30, 57, -73, 41], 1927], [[2, 48, -17, 15, -43, -23], 1930], [[140, 36, 180, 48, -122, 37], 1936], [[104, 1, 130, -14, 151, -34], 1934], [[55, 25, 30, 42, 0, 51], 1950], [[-118, 34, -157, 21, 170, -20, 151, -34], 1950], [[37, 56, 80, 58, 116, 40], 1955], [[77, 28, 60, 40, 9, 50], 1948]].map(track);
  function track(r) {
    var flat = r[0], n = flat.length / 2, pts = [], i, j, a, b, p, l;
    for (i = 0; i < n - 1; i++) {
      a = vec(flat[2 * i], flat[2 * i + 1], [0, 0, 0], 0); b = vec(flat[2 * i + 2], flat[2 * i + 3], [0, 0, 0], 0);
      for (j = 0; j < 12; j++) { p = [0, 1, 2].map(function (k) { return lerp(a[k], b[k], j / 12); }); l = Math.hypot(p[0], p[1], p[2]); pts.push([p[0] / l, p[1] / l, p[2] / l]); }
    }
    pts.push(b);
    return { p: pts, from: r[1], at: function (t) { var s = t * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(s)), f = s - k; return [0, 1, 2].map(function (q) { return lerp(pts[k][q], pts[k + 1][q], f); }); } };
  }
  var PUFFS = [[[-.52, -.2, .27], [-.05, -.36, .4], [.46, -.2, .3]], [[-.42, -.3, .34], [.12, -.2, .28], [.56, -.13, .2]], [[-.6, -.12, .18], [-.2, -.24, .3], [.3, -.34, .36]]].map(function (c) {
    var p = new Path2D(); p.moveTo(-.86, -.26); p.arc(-.86, -.13, .13, -Math.PI / 2, Math.PI / 2, true); p.lineTo(.86, 0); p.arc(.86, -.13, .13, Math.PI / 2, -Math.PI / 2, true); p.closePath();
    c.forEach(function (o) { p.moveTo(o[0] + o[2], o[1]); p.arc(o[0], o[1], o[2], 0, TAU, true); }); return p;
  });
  var CLOUDS = (function () {
    var rnd = TL.rng(41), out = [];
    [[56, 5], [36, 5], [16, 5], [-4, 6], [-24, 5], [-45, 6], [-62, 4], [74, 3]].forEach(function (band) {
      for (var i = 0; i < band[1]; i++) {
        var lon = (i + rnd() * .7) * 360 / band[1], lat = band[0] + rnd() * 12 - 6, w = 4.4 + rnd() * 4.4, s = .5 + rnd() * .7;
        out.push({ lon: lon, lat: lat, w: w, k: i % 3, s: s });
        if (rnd() > .45) out.push({ lon: lon + w * 1.5, lat: lat - 2.6, w: w * .55, k: (i + 1) % 3, s: s });
      }
    });
    return out;
  })();

  function Globe(host, opt) {
    var ctxOf = function (c) { return c.getContext("2d"); }, make = function () { return document.createElement("canvas"); };
    var sky = make(), view = make(), base = make(), landC = make(), S = ctxOf(sky), V = ctxOf(view), B = ctxOf(base), L = ctxOf(landC);
    sky.className = "gb-sky"; view.className = "gb-view"; sky.setAttribute("aria-hidden", "true"); view.setAttribute("role", "img");
    host.appendChild(sky); host.appendChild(view);
    var W = 0, H = 0, dpr = 1, unit = 200, mid = [0, 0], q = 1;
    var cam = { lon: 20, lat: 24, z: 1 }, era = eraOf(1900), eraTo = era, fly = null, spin = null, dirty = true, live = false, seen = false, raf = 0, last = 0, tick = 0, slow = 0, quick = 0;
    var spots = [], chosen = null, hover = null, marks = [], names = [], hue = null, anchor = null, now = 0;
    var ex, ey, ez, nx, ny, nz, vx, vy, vz, R, cx, cy, buf = new Float32Array(6000);
    var glow = halo("255,190,90"), ember = halo("255,120,40"), white = halo("255,255,255");

    function halo(rgb) {
      var c = make(), g, x; c.width = c.height = 64; x = ctxOf(c); g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(" + rgb + ",1)"); g.addColorStop(.18, "rgba(" + rgb + ",.75)"); g.addColorStop(.5, "rgba(" + rgb + ",.2)"); g.addColorStop(1, "rgba(" + rgb + ",0)");
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return c;
    }
    function aim(scale) {
      var a = cam.lon * RAD, b = cam.lat * RAD, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      vx = cb * ca; vy = cb * sa; vz = sb; ex = -sa; ey = ca; ez = 0; nx = -sb * ca; ny = -sb * sa; nz = cb;
      R = unit * cam.z * scale; cx = mid[0] * scale; cy = mid[1] * scale;
    }
    function put(v) { return [cx + (v[0] * ex + v[1] * ey) * R, cy - (v[0] * nx + v[1] * ny + v[2] * nz) * R, v[0] * vx + v[1] * vy + v[2] * vz]; }

    function trace(path, line, ring, soft, w, h) {
      var p = ring.p, n = p.length / 3, i, x, y, z, k, any = false, turn = 0, px, py, sx, sy, c = ring.c, near = Math.acos(Math.max(-1, Math.min(1, c[0] * vx + c[1] * vy + c[2] * vz)));
      if (near - ring.r > Math.PI / 2 + .02) return;
      if (R * Math.sin(Math.min(Math.PI / 2, ring.r)) < R && near + ring.r < Math.PI / 2) {
        sx = cx + (c[0] * ex + c[1] * ey) * R; sy = cy - (c[0] * nx + c[1] * ny + c[2] * nz) * R; k = ring.r * R + 60;
        if (sx + k < 0 || sx - k > w || sy + k < 0 || sy - k > h) return;
      }
      if (buf.length < n * 3 + 600) buf = new Float32Array(n * 4 + 600);
      var m = 0, last = null, th, d, t;
      px = p[3 * n - 3] * ex + p[3 * n - 2] * ey; py = p[3 * n - 3] * nx + p[3 * n - 2] * ny + p[3 * n - 1] * nz;
      if (p[3 * n - 3] * vx + p[3 * n - 2] * vy + p[3 * n - 1] * vz <= 0) last = Math.atan2(py, px);
      for (i = 0; i < n; i++) {
        x = p[3 * i] * ex + p[3 * i + 1] * ey; y = p[3 * i] * nx + p[3 * i + 1] * ny + p[3 * i + 2] * nz; z = p[3 * i] * vx + p[3 * i + 1] * vy + p[3 * i + 2] * vz;
        if ((py <= 0) !== (y <= 0)) { k = x + (px - x) * y / (y - py); if (k > 0) turn += y > py ? 1 : -1; }
        px = x; py = y; k = R;
        if (z > 0) { any = true; last = null; } else {
          k = R / (Math.hypot(x, y) || 1e-6); th = Math.atan2(y, x);
          if (last !== null) {
            d = th - last; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU;
            if (Math.abs(d) > .12 && m * 3 + 90 < buf.length) for (t = .1; t < Math.abs(d); t += .1) { buf[3 * m] = cx + Math.cos(last + (d < 0 ? -t : t)) * R; buf[3 * m + 1] = cy - Math.sin(last + (d < 0 ? -t : t)) * R; buf[3 * m + 2] = -1; m++; }
          }
          last = th;
        }
        buf[3 * m] = cx + x * k; buf[3 * m + 1] = cy - y * k; buf[3 * m + 2] = z; m++;
      }
      n = m;
      if (!any) return;
      if (soft) {
        sx = (buf[3 * n - 3] + buf[0]) / 2; sy = (buf[3 * n - 2] + buf[1]) / 2; path.moveTo(sx, sy);
        for (i = 0; i < n; i++) { k = (i + 1) % n; path.quadraticCurveTo(buf[3 * i], buf[3 * i + 1], (buf[3 * i] + buf[3 * k]) / 2, (buf[3 * i + 1] + buf[3 * k + 1]) / 2); }
      } else {
        var out = function (j) { var a = buf[3 * j], b = buf[3 * j + 1]; return (a < -40 ? 1 : a > w + 40 ? 2 : 0) | (b < -40 ? 4 : b > h + 40 ? 8 : 0); }, sides = out(0), to;
        path.moveTo(buf[0], buf[1]);
        for (i = 1; i < n; i++) {
          to = out(i); sides &= to;
          if (sides & out((i + 1) % n)) continue;
          path.lineTo(buf[3 * i], buf[3 * i + 1]); sides = to;
        }
        if (line) {
          var pen = false;
          for (i = 0; i <= n; i++) {
            k = i % n;
            if (buf[3 * k + 2] <= 0 || out(k)) { pen = false; continue; }
            if (pen) line.lineTo(buf[3 * k], buf[3 * k + 1]); else line.moveTo(buf[3 * k], buf[3 * k + 1]);
            pen = true;
          }
        }
      }
      path.closePath();
      if (turn === -1) { path.moveTo(cx + R, cy); path.arc(cx, cy, R, 0, TAU); path.closePath(); }
    }
    function shape(rings, soft, w, h, line) { var p = new Path2D(); rings.forEach(function (r) { trace(p, line, r, soft, w, h); }); return p; }
    function lines(list, w, h) {
      var out = new Path2D();
      list.forEach(function (r) {
        var p = r.p, n = p.length / 3, i, z, x, y, pen = false, c = r.c;
        if (c[0] * vx + c[1] * vy + c[2] * vz < Math.cos(Math.min(Math.PI, Math.PI / 2 + r.r))) return;
        for (i = 0; i < n; i++) {
          z = p[3 * i] * vx + p[3 * i + 1] * vy + p[3 * i + 2] * vz; x = cx + (p[3 * i] * ex + p[3 * i + 1] * ey) * R; y = cy - (p[3 * i] * nx + p[3 * i + 1] * ny + p[3 * i + 2] * nz) * R;
          if (z <= .02 || x < -60 || x > w + 60 || y < -60 || y > h + 60) { pen = false; continue; }
          if (pen) out.lineTo(x, y); else out.moveTo(x, y);
          pen = true;
        }
      });
      return out;
    }
    function polar(lat, seed, south) {
      var out = new Float32Array(48 * 3), i, l;
      for (i = 0; i < 48; i++) { l = i * 7.5; vec(l, (lat + 2.6 * Math.sin(l * RAD * 3 + seed) + 1.7 * Math.sin(l * RAD * 7 + seed * 2)) * (south ? -1 : 1), out, 3 * i); }
      return cap(out);
    }

    function paint(scale) {
      var w = Math.round(W * scale), h = Math.round(H * scale), k, land, coast = new Path2D(), u = scale, z = cam.z, i, p;
      if (base.width !== w || base.height !== h) { base.width = landC.width = w; base.height = landC.height = h; }
      aim(scale); B.clearRect(0, 0, w, h); L.clearRect(0, 0, w, h);
      k = R / scale < 520 ? 0 : R / scale < 1250 ? 1 : 2;
      var far = Math.max(0, 1 - (z - 1) / 5);

      [[.17, .07], [.1, .1], [.045, .16]].forEach(function (a) { disc(B, R * (1 + a[0] * far) + 3 * u, "rgba(126,196,255," + a[1] + ")"); });
      disc(B, R, "#16478c");
      B.save(); B.beginPath(); B.arc(cx, cy, R, 0, TAU); B.clip();
      [["#1a559f", .93, .05], ["#1f65b3", .8, .13], ["#2776c6", .63, .22], ["#3187d4", .42, .31]].forEach(function (a) { B.fillStyle = a[0]; B.beginPath(); B.arc(cx - R * a[2], cy - R * a[2], R * a[1], 0, TAU); B.fill(); });
      land = shape(raw.land(k), false, w, h, coast);
      B.lineJoin = B.lineCap = "round";
      B.strokeStyle = "rgba(120,205,240,.2)"; B.lineWidth = Math.min(26 * u, Math.max(7 * u, R * .03)); B.stroke(coast);
      B.strokeStyle = "rgba(150,225,245,.32)"; B.lineWidth = Math.min(12 * u, Math.max(3.4 * u, R * .012)); B.stroke(coast);
      p = shape([polar(era.arctic, 1.4)], true, w, h);
      B.fillStyle = "rgba(170,215,240,.8)"; B.save(); B.translate(0, 2.5 * u); B.fill(p, "evenodd"); B.restore(); B.fillStyle = "#e9f5fd"; B.fill(p, "evenodd");
      B.save(); B.translate(2 * u + R * .004, 3 * u + R * .006); B.fillStyle = "rgba(10,38,92,.42)"; B.fill(land, "evenodd"); B.restore();

      L.globalCompositeOperation = "source-over"; L.fillStyle = mix("#7dbf6b", "#9cc08e", era.ice); L.fill(land, "evenodd");
      L.globalCompositeOperation = "source-atop";
      var under = function (list, dark, tone, alpha, lift) {
        var s = shape(list, true, w, h); L.globalAlpha = alpha == null ? 1 : alpha;
        if (dark) { L.fillStyle = dark; L.fill(s, "evenodd"); L.save(); L.translate(0, -(lift || 2.4) * u); }
        L.fillStyle = tone; L.fill(s, "evenodd"); if (dark) L.restore(); L.globalAlpha = 1;
      };
      p = shape([polar(64, 3.1)], true, w, h); L.fillStyle = "#a5c3a0"; L.fill(p, "evenodd");
      p = shape([polar(70, .4)], true, w, h); L.fillStyle = "#c3d6c4"; L.fill(p, "evenodd");
      under(raw.dry, null, "#c3bd68"); under(raw.desert, "#d99f4e", "#eebc6c");
      under(raw.forest, null, mix("#a9b873", "#429f60", era.wood), .55 + .45 * era.wood);
      p = shape((raw.country.AQ || function () { return []; })(k), false, w, h); L.fillStyle = "#b9d8ee"; L.fill(p, "evenodd"); L.save(); L.translate(0, -3 * u); L.fillStyle = "#f1f8fd"; L.fill(p, "evenodd"); L.restore();
      under(raw.ice, "#b9d8ee", "#f1f8fd");
      var home = hue && raw.country[hue] && step(1.3, 2.4, z);
      if (home) { home = [shape(raw.country[hue](k), false, w, h), home]; L.fillStyle = "rgba(255,221,130," + .34 * home[1] + ")"; L.fill(home[0], "evenodd"); }
      p = shape(raw.lake, false, w, h); L.fillStyle = "#1f65b3"; L.fill(p, "evenodd"); L.save(); L.translate(1.2 * u, 1.6 * u); L.fillStyle = "#3187d4"; L.fill(p, "evenodd"); L.restore();
      i = step(1.7, 3.2, z);
      if (i > 0) { p = lines(raw.border(k), w, h); L.strokeStyle = "rgba(24,52,70," + .34 * i + ")"; L.lineWidth = 1.3 * u; L.setLineDash([5 * u, 4 * u]); L.stroke(p); L.setLineDash([]); }
      if (home) { L.lineJoin = "round"; L.strokeStyle = "rgba(255,236,180," + .95 * home[1] + ")"; L.lineWidth = 4.4 * u; L.stroke(home[0]); }
      if (era.ice > .02) {
        var sheet = shape(raw.sheet, true, w, h); L.globalAlpha = Math.min(1, era.ice * 1.6); L.fillStyle = "#a9cfe9"; L.fill(sheet, "evenodd"); L.save(); L.translate(0, -4 * u); L.fillStyle = "#eef7fd"; L.fill(sheet, "evenodd"); L.restore(); L.globalAlpha = 1;
      }
      L.globalCompositeOperation = "source-over";
      relief(w, h, u, z);
      B.drawImage(landC, 0, 0);
      B.restore();
      B.strokeStyle = "rgba(190,230,255," + .5 * far + ")"; B.lineWidth = Math.max(1.5 * u, R * .012); B.beginPath(); B.arc(cx, cy, R - B.lineWidth / 2, Math.PI * .86, Math.PI * 1.64); B.stroke();
      tags(w, h, u, z);
    }
    function disc(c, r, fill) { c.fillStyle = fill; c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.fill(); }

    function relief(w, h, u, z) {
      var deg = R * RAD * Math.pow(Math.max(1, z), -.38), dark = new Path2D(), light = new Path2D(), snow = new Path2D(), foot = new Path2D(), fine = step(1.9, 3, z), t;
      var seen = function (v, m) { t = put(v); return t[2] > .16 && t[0] > -m && t[0] < w + m && t[1] > -m && t[1] < h + m; };
      var pine = [new Path2D(), new Path2D()], crown = [new Path2D(), new Path2D()];
      raw.trees.forEach(function (a) {
        if (a.b && fine < a.r) return;
        if (!a.b && a.r > .3 + .7 * era.wood) return;
        if (era.ice > .4 && a.lat > 48) return;
        if (!seen(a.v, 40)) return;
        var s = deg * (a.b ? .62 : 1.12) * (.8 + a.r * .4) * Math.min(1, .45 + t[2] * .6), x = t[0], y = t[1];
        if (s < 1.6 * u) return;
        if (Math.abs(a.lat) > 47) {
          pine[0].moveTo(x, y - s * 1.25); pine[0].lineTo(x + s * .5, y + s * .3); pine[0].lineTo(x, y + s * .3); pine[0].closePath();
          pine[1].moveTo(x, y - s * 1.25); pine[1].lineTo(x - s * .5, y + s * .3); pine[1].lineTo(x, y + s * .3); pine[1].closePath();
        } else {
          crown[0].moveTo(x + s * .56, y); crown[0].arc(x, y, s * .56, 0, TAU);
          crown[1].moveTo(x + s * .26, y - s * .16); crown[1].arc(x - s * .12, y - s * .16, s * .38, 0, TAU);
        }
      });
      L.fillStyle = "#1f7a54"; L.fill(pine[0]); L.fillStyle = "#2f9163"; L.fill(pine[1]); L.fillStyle = "#2a8450"; L.fill(crown[0]); L.fillStyle = "#55b36a"; L.fill(crown[1]);
      raw.peaks.forEach(function (a) {
        if (a.b && !fine) return;
        if (!seen(a.v, 60)) return;
        var s = deg * (a.b ? .6 * fine : 1.3) * (1 + a.a * .24) * Math.min(1, .4 + t[2] * .7), x = t[0], y = t[1] + s * .3, m = s * .92, d = s * .62;
        if (s < 1.5 * u) return;
        foot.moveTo(x - d, y); foot.ellipse(x, y, d * 1.08, s * .12, 0, 0, TAU);
        dark.moveTo(x, y - m); dark.lineTo(x + d, y); dark.lineTo(x - d * .12, y); dark.lineTo(x + d * .1, y - m * .46); dark.closePath();
        light.moveTo(x, y - m); light.lineTo(x + d * .1, y - m * .46); light.lineTo(x - d * .12, y); light.lineTo(x - d, y); light.closePath();
        if (a.a > 1 || era.ice > .5) { snow.moveTo(x, y - m); snow.lineTo(x + d * .36, y - m * .64); snow.lineTo(x + d * .12, y - m * .56); snow.lineTo(x - d * .06, y - m * .68); snow.lineTo(x - d * .32, y - m * .68); snow.closePath(); }
      });
      L.fillStyle = "rgba(20,50,50,.18)"; L.fill(foot); L.fillStyle = "#6a5276"; L.fill(dark); L.fillStyle = "#a58aa6"; L.fill(light); L.fillStyle = "#f4f9fd"; L.fill(snow);
    }

    function tags(w, h, u, z) {
      var a = step(2.2, 3.4, z), used = [];
      if (!a || !names.length) return;
      B.textAlign = "center"; B.textBaseline = "middle"; B.lineJoin = "round"; B.font = "600 " + 12 * u + "px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
      if ("letterSpacing" in B) B.letterSpacing = 1.2 * u + "px";
      spots.forEach(function (s) { var t = put(s.v); if (t[2] > 0) used.push([t[0] - 20 * u, t[1] - 20 * u, t[0] + (s === chosen ? 130 : 20) * u, t[1] + 20 * u]); });
      names.forEach(function (n) {
        var t = put(n.v), m, b;
        if (t[2] < .3 || t[0] < 0 || t[0] > w || t[1] < 0 || t[1] > h) return;
        m = B.measureText(n.t).width / 2; b = [t[0] - m - 6 * u, t[1] - 10 * u, t[0] + m + 6 * u, t[1] + 10 * u];
        if (used.some(function (o) { return b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]; })) return;
        used.push(b); B.globalAlpha = a * .92; B.strokeStyle = "rgba(20,48,60,.6)"; B.lineWidth = 3.4 * u; B.strokeText(n.t, t[0], t[1]); B.fillStyle = "#fff"; B.fillText(n.t, t[0], t[1]);
      });
      B.globalAlpha = 1; if ("letterSpacing" in B) B.letterSpacing = "0px";
    }

    function draw() {
      var u = dpr, z = cam.z, t = now / 1000;
      V.setTransform(1, 0, 0, 1, 0, 0); V.clearRect(0, 0, view.width, view.height);
      V.imageSmoothingQuality = "high"; V.drawImage(base, 0, 0, view.width, view.height);
      aim(dpr);
      behind(u, t, false);
      V.save(); V.beginPath(); V.arc(cx, cy, R, 0, TAU); V.clip();
      sailing(u, t, z); clouds(u, t, z); night(u, t, z);
      V.restore();
      behind(u, t, true);
      dots(u, t);
    }

    function clouds(u, t, z) {
      var a = 1 - step(1.5, 3.2, z), deg = R * RAD, list;
      if (a <= 0) return;
      list = CLOUDS.map(function (c) { return [c, put(vec(c.lon + t * c.s * .9, c.lat, [0, 0, 0], 0))]; }).filter(function (c) { return c[1][2] > .12; });
      function stamp(c, lift, dx, dy, fill, k) {
        var p = c[1], x = cx + (p[0] - cx) * lift + dx, y = cy + (p[1] - cy) * lift + dy, th = Math.atan2(p[1] - cy, p[0] - cx), m = Math.max(.42, p[2]), s = c[0].w * deg * k;
        V.save(); V.translate(x, y); V.rotate(th); V.scale(m, 1); V.rotate(-th); V.scale(s, s); V.globalAlpha = a * Math.min(1, (p[2] - .12) * 5) * (fill === "#06204c" ? .24 : 1); V.fillStyle = fill; V.fill(PUFFS[c[0].k]); V.restore();
      }
      list.forEach(function (c) { stamp(c, 1, deg * 1.7, deg * 2.7, "#06204c", 1); });
      list.forEach(function (c) { stamp(c, 1.012, 0, 0, "#bcd3ee", 1); stamp(c, 1.012, -.02 * c[0].w * deg, -.09 * c[0].w * deg, "#f8fbff", .95); });
      V.globalAlpha = 1;
    }

    function dusk(x, y) {
      var a = 0;
      NIGHT.forEach(function (n) { if (Math.hypot(x - (cx - R * n[0]), y - (cy - R * n[0] * .8)) > R * n[1]) a += .34; });
      return Math.min(1, a);
    }
    var NIGHT = [[.36, 1.06, .3], [.52, 1.05, .34], [.68, 1.05, .4]];
    function night(u, t, z) {
      var shade = 1 - step(2.2, 4, z);
      if (shade > 0) NIGHT.forEach(function (n) {
        V.globalAlpha = shade; V.fillStyle = "rgba(9,12,48," + n[2] + ")"; V.beginPath(); V.arc(cx, cy, R + 2, 0, TAU); V.arc(cx - R * n[0], cy - R * n[0] * .8, R * n[1], 0, TAU); V.fill("evenodd");
      });
      V.globalAlpha = 1; V.globalCompositeOperation = "lighter";
      if (era.power > .01 && shade > 0) {
        var limit = lerp(26, 5, era.power);
        raw.towns.forEach(function (c) {
          var early = c.lat > 33 && (c.lon < 45 && c.lon > -130 || c.lon > 128 && c.lon < 146) ? 1.7 : 1;
          if (c.a * early < limit) return;
          var p = put(c.v), d, s;
          if (p[2] < .05 || p[0] < 0 || p[1] < 0 || p[0] > view.width || p[1] > view.height) return;
          d = dusk(p[0], p[1]) * shade; if (!d) return;
          s = (5 + Math.sqrt(c.a) * 1.6) * u * (.6 + .5 * era.power) * Math.min(1.6, .75 + z * .16) * (.4 + p[2] * .6);
          V.globalAlpha = Math.min(1, d * .95); V.drawImage(glow, p[0] - s, p[1] - s, 2 * s, 2 * s);
        });
      }
      if (era.fire > .01) HEARTHS.forEach(function (c) {
        if (era.year < c.from || era.year > c.to) return;
        var p = put(c.v), d, s; if (p[2] < .05) return;
        d = dusk(p[0], p[1]); s = (8 + 2 * Math.sin(t * 5 + c.k * 40)) * u * Math.min(2, .8 + z * .2);
        V.globalAlpha = era.fire * (.4 + .6 * d); V.drawImage(ember, p[0] - s, p[1] - s, 2 * s, 2 * s);
      });
      V.globalCompositeOperation = "source-over"; V.globalAlpha = 1;
    }

    function sailing(u, t, z) {
      var fade = 1 - step(3.4, 5, z), k = u * Math.min(1.5, .75 + z * .25);
      if (fade <= 0) return;
      SEA.forEach(function (r, i) {
        if (era.year < r.from) return;
        [["sail", 0], ["steam", .37], ["cargo", .68]].forEach(function (kind) {
          var a = era[kind[0]]; if (a < .05 || (i / SEA.length > a + .15)) return;
          var f = ((t * .006 + i * .37 + kind[1]) % 1), p = put(r.at(f)), b = put(r.at(Math.min(1, f + .01)));
          if (p[2] < .18) return;
          V.globalAlpha = fade * Math.min(1, a * 1.5) * Math.min(1, (p[2] - .18) * 5) * Math.min(1, f * 12, (1 - f) * 12);
          V.save(); V.translate(p[0], p[1] + Math.sin(t * 1.6 + i) * .8 * u); V.scale((b[0] < p[0] ? -1 : 1) * k, k); boat(kind[0], t, i); V.restore();
        });
      });
      V.globalAlpha = 1;
    }
    function poly(fill, a) { V.fillStyle = fill; V.beginPath(); for (var i = 0; i < a.length; i += 2) V.lineTo(a[i], a[i + 1]); V.closePath(); V.fill(); }
    function boat(kind, t, i) {
      V.fillStyle = "rgba(210,238,255,.5)"; V.beginPath(); V.ellipse(-3, 4.6, 14, 1.7, 0, 0, TAU); V.fill();
      if (kind === "sail") {
        poly("#5c3a35", [-9, 1, 9, 1, 6, 5, -7, 5]); poly("#7d5147", [-9, 1, 9, 1, 8.4, 2.4, -8.6, 2.4]); poly("#4a2f2c", [-3.4, 1, -2.6, 1, -2.6, -13, -3.4, -13, -3.4, 1]); poly("#4a2f2c", [3.6, 1, 4.3, 1, 4.3, -10, 3.6, -10]);
        V.fillStyle = "#fdf3dc"; V.beginPath(); V.moveTo(-6.6, -12.4); V.quadraticCurveTo(4, -7, -6.6, -.6); V.lineTo(-3, -.6); V.lineTo(-3, -12.4); V.fill(); V.fillStyle = "#ead9b4"; V.beginPath(); V.moveTo(1.4, -9.4); V.quadraticCurveTo(9.6, -5, 1.4, -.6); V.fill();
      } else if (kind === "steam") {
        poly("#2b2f52", [-12, 0, 12, -.6, 9.6, 5, -10, 5]); poly("#c8443f", [-11, 3, 10.6, 3, 9.6, 5, -10, 5]); poly("#f2ead6", [-7, -3, 6, -3, 6, 0, -7, 0]); poly("#d95845", [-3, -9, 0, -9, 0, -3, -3, -3]); poly("#d95845", [2, -9, 4.6, -9, 4.6, -3, 2, -3]);
        for (var j = 0; j < 4; j++) { var f = (t * .35 + j / 4) % 1; V.fillStyle = "rgba(70,66,92," + .55 * (1 - f) + ")"; V.beginPath(); V.arc(-2 - f * 15, -10 - f * 6, 1.5 + f * 3.6, 0, TAU); V.fill(); }
      } else {
        poly("#32406e", [-14, 0, 14, -.4, 11.6, 5, -12.6, 5]); ["#f0a03c", "#e4574b", "#4cb18f", "#f0a03c", "#6f8ce0"].forEach(function (c, n) { V.fillStyle = c; V.fillRect(-6.6 + n * 3.4, -4 - (n % 2) * 1.4, 3, 4 + (n % 2) * 1.4); }); poly("#f4f6fb", [-12, -7, -8, -7, -8, 0, -12, 0]);
      }
    }

    function moon(u, fade) {
      var r = unit * u * .15, x = cx + (R + unit * u * .34) * .8, y = cy - (R + unit * u * .34) * .66, k = r / 40;
      if (x - r * 2 > view.width || y + r * 2 < 0) return;
      V.globalAlpha = fade; [[1.75, .06], [1.38, .1]].forEach(function (a) { V.fillStyle = "rgba(255,236,206," + a[1] + ")"; V.beginPath(); V.arc(x, y, r * a[0], 0, TAU); V.fill(); });
      V.save(); V.beginPath(); V.arc(x, y, r, 0, TAU); V.fillStyle = "#d9c3ab"; V.fill(); V.clip();
      V.fillStyle = "#f1dfc6"; V.beginPath(); V.arc(x - r * .22, y - r * .2, r * .98, 0, TAU); V.fill();
      [[-14, -12, 8], [10, 4, 10], [-8, 16, 6], [16, -18, 5], [-24, 4, 4], [2, -26, 4]].forEach(function (c) { V.fillStyle = "#c9b096"; V.beginPath(); V.arc(x + c[0] * k, y + c[1] * k, c[2] * k, 0, TAU); V.fill(); V.fillStyle = "#dcc7ae"; V.beginPath(); V.arc(x + (c[0] + 1.4) * k, y + (c[1] + 1.4) * k, c[2] * .78 * k, 0, TAU); V.fill(); });
      V.restore(); V.globalAlpha = 1;
    }

    function behind(u, t, front) {
      var i, n, fade = 1 - step(1.7, 2.8, cam.z);
      if (fade <= 0) return;
      if (!front) moon(u, fade);
      if (front && era.plane > .05) AIR.forEach(function (r, i) {
        if (era.year < r.from || i / AIR.length > era.plane + .1) return;
        var f = (t * .021 + i * .29) % 1, p = put(r.at(f)), b = put(r.at(Math.min(1, f + .02))), a, h = 1.045, x, y, j, q;
        if (p[2] < .1) return;
        x = cx + (p[0] - cx) * h; y = cy + (p[1] - cy) * h; a = Math.atan2(b[1] - p[1], b[0] - p[0]); V.globalAlpha = fade * Math.min(1, (p[2] - .1) * 5) * Math.min(1, f * 10, (1 - f) * 10);
        V.lineCap = "round"; V.lineWidth = 1.3 * u;
        for (j = 1; j < 9; j++) { q = put(r.at(Math.max(0, f - j * .011))); var o = put(r.at(Math.max(0, f - (j - 1) * .011))); V.strokeStyle = "rgba(255,255,255," + .55 * (1 - j / 9) + ")"; V.beginPath(); V.moveTo(cx + (o[0] - cx) * h, cy + (o[1] - cy) * h); V.lineTo(cx + (q[0] - cx) * h, cy + (q[1] - cy) * h); V.stroke(); }
        V.save(); V.translate(x, y); V.rotate(a); V.scale(u * .82, u * .82);
        poly("#dfe8f6", [-1, 0, 2, 0, -3, 9, -5, 9]); poly("#dfe8f6", [-1, 0, 2, 0, -3, -9, -5, -9]); poly("#c4d2ea", [-8, 0, -6, 0, -8.6, 3.6, -10, 3.6]); poly("#c4d2ea", [-8, 0, -6, 0, -8.6, -3.6, -10, -3.6]);
        V.fillStyle = "#fff"; V.beginPath(); V.ellipse(-1, 0, 9, 1.8, 0, 0, TAU); V.fill(); V.restore();
      });
      n = era.space <= 0 ? 0 : era.year < 1960 ? 1 : Math.round(1 + era.space * 5);
      for (i = 0; i < n; i++) {
        var a = t * (.12 + i * .013) + i * 2.1, tilt = [-.42, .5, -.95, .12, 1.15, -.1][i], o = R * (1.22 + i * .055), px = Math.cos(a) * o, py = Math.sin(a) * o * .3, back = Math.sin(a) < 0;
        if (back === front) continue;
        var sx = cx + px * Math.cos(tilt) - py * Math.sin(tilt), sy = cy + px * Math.sin(tilt) + py * Math.cos(tilt);
        if (back && Math.hypot(sx - cx, sy - cy) < R + 8 * u) continue;
        V.globalAlpha = fade * Math.min(1, era.space * 6); V.save(); V.translate(sx, sy); V.scale(u * .95, u * .95); V.rotate(tilt * .6 + Math.sin(a) * .15);
        if (era.year < 1960) {
          V.strokeStyle = "#cfd8ea"; V.lineWidth = 1.1; [-.5, -.18, .18, .5].forEach(function (d) { V.beginPath(); V.moveTo(0, 0); V.lineTo(-19, d * 26); V.stroke(); });
          V.fillStyle = "#aab6d0"; V.beginPath(); V.arc(0, 0, 5.4, 0, TAU); V.fill(); V.fillStyle = "#f4f7fd"; V.beginPath(); V.arc(-1, -1.2, 3.8, 0, TAU); V.fill();
        } else {
          [-1, 1].forEach(function (s) { V.fillStyle = "#3f6fd1"; V.fillRect(s > 0 ? 5 : -17, -3.4, 12, 6.8); V.fillStyle = "#86aef0"; V.fillRect(s > 0 ? 5 : -17, -3.4, 12, 2.2); V.fillStyle = "#1c2c5a"; V.fillRect(s > 0 ? 10.6 : -11.4, -3.4, .9, 6.8); });
          V.fillStyle = "#e9c46a"; V.fillRect(-4, -4.6, 8, 9.2); V.fillStyle = "#fdf0c4"; V.fillRect(-4, -4.6, 3.2, 9.2); V.fillStyle = "#fff"; V.beginPath(); V.arc(0, 6.4, 2.6, 0, Math.PI); V.fill();
        }
        V.restore();
      }
      V.globalAlpha = 1;
    }

    function dots(u, t) {
      var used = [], order = spots.slice().sort(function (a, b) { return (b === chosen) - (a === chosen) || (b === hover) - (a === hover) || (a.n || 99) - (b.n || 99) || b.w - a.w; }), list = [];
      marks = [];
      order.forEach(function (s) {
        var p = put(s.v), on = s === chosen, r, small;
        if (p[2] < .04) return;
        r = on ? 13 : s.n ? 11 : 7.5;
        small = !on && used.some(function (o) { return Math.hypot(o[0] - p[0], o[1] - p[1]) < (o[2] + r + 1) * u; });
        if (small) r = 4.5; used.push([p[0], p[1], r]);
        marks.push({ s: s, x: p[0] / u, y: p[1] / u, r: r }); list.push([s, p, r, small]);
      });
      if (chosen && anchor) {
        var c = marks.filter(function (m) { return m.s === chosen; })[0];
        if (c && c.x > 0 && c.x < W && c.y > 0 && c.y < H) {
          var ax = anchor[0], ay = anchor[1], side = ax > c.x ? 1 : -1, bend = ax - side * Math.min(46, Math.abs(ax - c.x) * .4);
          if (Math.abs(ax - c.x) > 26) {
            V.strokeStyle = "rgba(11,17,36,.45)"; V.lineJoin = "round"; V.lineWidth = 4 * u; lead(); V.strokeStyle = "#ffd166"; V.lineWidth = 1.8 * u; lead();
          }
        }
      }
      function lead() { V.beginPath(); V.moveTo((c.x + side * 13) * u, c.y * u); V.lineTo(bend * u, ay * u); V.lineTo(ax * u, ay * u); V.stroke(); }
      list.reverse().forEach(function (a) {
        var s = a[0], x = a[1][0], y = a[1][1], r = a[2] * u, on = s === chosen, f = Math.min(1, (a[1][2] - .04) * 8);
        V.globalAlpha = f;
        if (on) for (var j = 0; j < 2; j++) { var g = TL.still() ? .35 + j * .3 : (t * .5 + j / 2) % 1; V.globalAlpha = f * (1 - g) * .8; V.strokeStyle = "#ffd166"; V.lineWidth = 2.4 * u; V.beginPath(); V.arc(x, y, r + g * 26 * u, 0, TAU); V.stroke(); }
        V.globalAlpha = f * (on ? .55 : .3); V.drawImage(glow, x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2); V.globalAlpha = f;
        V.fillStyle = "#0b1124"; V.beginPath(); V.arc(x, y, r + 2 * u, 0, TAU); V.fill();
        V.fillStyle = s.solid ? (on || s === hover ? "#ffe08a" : "#ffd166") : "#0b1124"; V.beginPath(); V.arc(x, y, r, 0, TAU); V.fill();
        if (!s.solid) { V.strokeStyle = "#ffd166"; V.lineWidth = Math.min(3, a[2] * .4) * u; V.beginPath(); V.arc(x, y, r - V.lineWidth / 2, 0, TAU); V.stroke(); }
        else if (!a[3]) { V.fillStyle = "rgba(255,255,255,.55)"; V.beginPath(); V.arc(x - r * .28, y - r * .3, r * .3, 0, TAU); if (!s.n) V.fill(); }
        if (s.n && !a[3]) { V.fillStyle = s.solid ? "#10162c" : "#ffd166"; V.font = "800 " + (on ? 15 : 13) * u + "px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"; V.textAlign = "center"; V.textBaseline = "middle"; V.fillText(s.n, x, y + .8 * u); }
        if (on || s === hover) {
          V.font = "700 " + 14 * u + "px system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"; V.textBaseline = "middle"; V.textAlign = "left";
          var m = V.measureText(s.label).width, left = on && anchor && anchor[0] > x / u, bx = left ? x - r - m - 26 * u : x + r + 8 * u, by = y - 14 * u;
          if (bx < 6 * u) bx = x + r + 8 * u; if (bx + m + 18 * u > view.width) bx = x - r - m - 26 * u;
          V.fillStyle = "rgba(11,17,36,.86)"; V.beginPath(); round(bx, by, m + 18 * u, 28 * u, 9 * u); V.fill(); V.fillStyle = "#fff"; V.fillText(s.label, bx + 9 * u, y + .5 * u);
        }
      });
      V.globalAlpha = 1;
    }
    function round(x, y, w, h, r) { V.moveTo(x + r, y); V.arcTo(x + w, y, x + w, y + h, r); V.arcTo(x + w, y + h, x, y + h, r); V.arcTo(x, y + h, x, y, r); V.arcTo(x, y, x + w, y, r); V.closePath(); }

    function space() {
      var k = Math.min(2, window.devicePixelRatio || 1), w = sky.width = Math.round(W * 1.1 * k), h = sky.height = Math.round(H * k), g, r = TL.rng(9), i, x, y, s;
      g = S.createLinearGradient(0, 0, w * .35, h); g.addColorStop(0, "#1b1446"); g.addColorStop(.45, "#121238"); g.addColorStop(1, "#0a0f26"); S.fillStyle = g; S.fillRect(0, 0, w, h);
      [["#3a2170", .5, .16, .12, .62, .3], ["#4d2a78", .34, .2, .06, .36, .17], ["#1c3a74", .5, .8, .86, .5, .3], ["#264b8a", .3, .86, .94, .3, .17]].forEach(function (n) { S.globalAlpha = n[1]; S.fillStyle = n[0]; S.beginPath(); S.ellipse(n[2] * w, n[3] * h, n[4] * h, n[5] * h, -.35, 0, TAU); S.fill(); });
      S.globalAlpha = 1;
      for (i = 0; i < W * H / 3600; i++) { x = r() * w; y = r() * h; s = (.5 + r() * r() * 1.5) * k; S.fillStyle = ["#fff", "#cfe0ff", "#ffe6bd"][i % 3]; S.globalAlpha = .35 + r() * .6; S.beginPath(); S.arc(x, y, s, 0, TAU); S.fill(); }
      S.fillStyle = "#e8ecff";
      for (i = 0; i < 12; i++) { x = r() * w; y = r() * h; s = (4 + r() * 5) * k; S.globalAlpha = .55 + r() * .4; S.beginPath(); S.moveTo(x, y - s); S.quadraticCurveTo(x, y, x + s, y); S.quadraticCurveTo(x, y, x, y + s); S.quadraticCurveTo(x, y, x - s, y); S.quadraticCurveTo(x, y, x, y - s); S.fill(); }
      S.globalAlpha = 1;
    }
    function drift() { sky.style.transform = "translate3d(" + (-W * .05 + Math.sin(cam.lon * RAD) * W * .045).toFixed(1) + "px,0,0)"; }

    function resize() {
      var w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
      dpr = Math.min(2, window.devicePixelRatio || 1); dpr = Math.min(dpr, Math.sqrt(5.2e6 / (w * h)));
      if (w !== W || h !== H || view.width !== Math.round(w * dpr)) {
        W = w; H = h; view.width = Math.round(w * dpr); view.height = Math.round(h * dpr); sky.style.width = W * 1.1 + "px"; space();
      }
      var room = opt.room ? opt.room(W, H) : [0, 0, W, H]; mid = [(room[0] + room[2]) / 2, (room[1] + room[3]) / 2]; unit = Math.max(90, Math.min(room[2] - room[0], room[3] - room[1]) * .44); dirty = true; wake();
    }

    function wake() { if (!raf && live && seen && raw) raf = requestAnimationFrame(frame); }
    function frame(ts) {
      raf = 0; if (!live || !seen) return;
      var dt = Math.min(60, ts - (last || ts)), moving = false; last = ts; now += TL.still() ? 0 : dt;
      if (fly) { moving = true; advance(ts); }
      if (spin) { moving = true; cam.lon -= spin[0] * dt; cam.lat = Math.max(-80, Math.min(80, cam.lat + spin[1] * dt)); spin[0] *= Math.pow(.994, dt); spin[1] *= Math.pow(.994, dt); if (Math.hypot(spin[0], spin[1]) * cam.z < .002) spin = null; dirty = true; }
      if (era !== eraTo) {
        var k = TL.still() ? 1 : 1 - Math.pow(.9965, dt), rest = 0, next = {}; Object.keys(eraTo).forEach(function (n) { next[n] = n === "year" ? eraTo.year : lerp(era[n], eraTo[n], k); rest = Math.max(rest, Math.abs(next[n] - eraTo[n]) / (n === "arctic" ? 10 : 1)); if (n === "year") rest = Math.max(rest, 0); });
        era = rest < .01 ? eraTo : next; dirty = true; moving = true;
      }
      if (dirty) {
        var t0 = performance.now(), low = (moving || held.length) && slow > 5; paint(dpr * (low ? .6 : 1)); drift(); dirty = low;
        var cost = performance.now() - t0; if (moving && !low) slow = Math.max(0, Math.min(8, slow + (cost > 19 ? 1 : -.5)));
        quick = 0;
      }
      tick++;
      if (moving || held.length || quick < 3 || tick % 2) draw();
      quick++;
      if (moving || !TL.still() || held.length || dirty) wake();
    }

    function advance(ts) {
      var f = fly; if (!f.t0) f.t0 = ts;
      var x = Math.min(1, (ts - f.t0) / f.ms), k = x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, a = f.a, b = f.b, s = Math.sin(f.arc), v, l;
      if (f.arc < 1e-4) v = b; else v = [0, 1, 2].map(function (i) { return (a[i] * Math.sin((1 - k) * f.arc) + b[i] * Math.sin(k * f.arc)) / s; });
      l = Math.hypot(v[0], v[1], v[2]); cam.lat = Math.asin(v[2] / l) / RAD; cam.lon = Math.atan2(v[1], v[0]) / RAD;
      cam.z = Math.exp(lerp(Math.log(f.z0), Math.log(f.z1), k) - f.dip * Math.sin(Math.PI * k)); dirty = true;
      if (x >= 1) { fly = null; cam.lon = f.to[0]; cam.lat = f.to[1]; cam.z = f.z1; if (opt.landed) opt.landed(); }
    }
    function go(lon, lat, z, calm) {
      z = Math.max(VIEW.min, Math.min(VIEW.max, z)); spin = null; lat = Math.max(-80, Math.min(80, lat));
      var a = vec(cam.lon, cam.lat, [0, 0, 0], 0), b = vec(lon, lat, [0, 0, 0], 0), arc = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])));
      if (arc > 3.1) { cam.lat += 4; a = vec(cam.lon, cam.lat, a, 0); arc = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))); }
      if (TL.still() || calm === 0) { fly = null; cam.lon = lon; cam.lat = lat; cam.z = z; dirty = true; wake(); if (opt.landed) opt.landed(); return; }
      var low = Math.min(cam.z, z), want = Math.max(.95, 1.5 - arc), dip = arc > .25 && low > want ? Math.log(low / want) * Math.min(1, arc * 1.4) : 0;
      fly = { a: a, b: b, arc: arc, z0: cam.z, z1: z, dip: dip, to: [lon, lat], ms: calm || 1100 + Math.min(1500, arc * 700 + dip * 420 + Math.abs(Math.log(z / cam.z)) * 260) }; wake();
    }

    var held = [], grab = null;
    function at(e) { var r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function hit(p) {
      var best = null, d = 24;
      marks.forEach(function (m) { var k = Math.hypot(m.x - p[0], m.y - p[1]) - m.r * .5; if (k < d) { d = k; best = m.s; } });
      return best;
    }
    view.addEventListener("pointerdown", function (e) {
      if (e.button) return;
      held = held.filter(function (h) { return h.id !== e.pointerId; }); held.push({ id: e.pointerId, p: at(e) }); fly = null; spin = null;
      if (view.setPointerCapture) try { view.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events have no capture */ }
      grab = { p: at(e), t: performance.now(), move: 0, v: [0, 0], z: cam.z, gap: gap() }; wake();
    });
    function gap() { return held.length > 1 ? Math.hypot(held[0].p[0] - held[1].p[0], held[0].p[1] - held[1].p[1]) : 0; }
    view.addEventListener("pointermove", function (e) {
      var p = at(e), h = held.filter(function (x) { return x.id === e.pointerId; })[0];
      if (!h) { var n = e.pointerType === "mouse" ? hit(p) : null; if (n !== hover) { hover = n; view.style.cursor = n ? "pointer" : ""; quick = 0; wake(); } return; }
      var dx = p[0] - h.p[0], dy = p[1] - h.p[1], t = performance.now(), k = 1 / (unit * cam.z * RAD) / held.length; h.p = p;
      grab.move += Math.hypot(dx, dy);
      var lon = dx * k / Math.max(.3, Math.cos(cam.lat * RAD)), lat = dy * k; cam.lon -= lon; cam.lat = Math.max(-80, Math.min(80, cam.lat + lat));
      if (held.length > 1 && grab.gap) cam.z = Math.max(VIEW.min, Math.min(VIEW.max, grab.z * gap() / grab.gap));
      var dt = Math.max(4, t - grab.t); grab.v = [lerp(grab.v[0], lon / dt, .4), lerp(grab.v[1], lat / dt, .4)]; grab.t = t; dirty = true; wake();
    });
    function drop(e) {
      var h = held.length; held = held.filter(function (x) { return x.id !== e.pointerId; }); if (!h || !grab) return;
      if (held.length) { grab.gap = gap(); grab.z = cam.z; return; }
      if (e.type === "pointerup" && grab.move < 7) { var s = hit(at(e)); if (s && opt.pick) opt.pick(s); }
      else if (e.type === "pointerup" && performance.now() - grab.t < 60 && !TL.still()) spin = grab.v;
      grab = null; dirty = true; wake();
    }
    view.addEventListener("pointerup", drop); view.addEventListener("pointercancel", drop);
    view.addEventListener("wheel", function (e) {
      if (!e.ctrlKey && !e.metaKey) { if (opt.nudge && Math.abs(e.deltaY) > 3) opt.nudge(); return; }
      e.preventDefault(); fly = null; cam.z = Math.max(VIEW.min, Math.min(VIEW.max, cam.z * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * .008))); dirty = true; wake();
    }, { passive: false });
    view.addEventListener("dblclick", function (e) { if (!hit(at(e))) zoom(1.8); });
    function zoom(f) { go(cam.lon, cam.lat, cam.z * f, 420); }

    var me = {
      view: view, resize: resize, go: go, zoom: zoom, cam: cam,
      whole: function () { go(cam.lon, Math.max(-35, Math.min(35, cam.lat)), 1); },
      year: function (y) { eraTo = eraOf(y); if (TL.still()) era = eraTo; dirty = true; wake(); },
      names: function (list) { names = list.map(function (n) { return { t: n[0].toUpperCase(), v: vec(n[2], n[1], [0, 0, 0], 0) }; }); dirty = true; wake(); },
      spots: function (list) { spots = list; list.forEach(function (s) { s.v = vec(s.lon, s.lat, [0, 0, 0], 0); }); chosen = hover = null; hue = null; dirty = true; wake(); },
      choose: function (s) { chosen = s; hue = s ? s.cc : null; dirty = true; wake(); },
      lead: function (p) { anchor = p; quick = 0; wake(); },
      describe: function (t) { view.setAttribute("aria-label", t); },
      live: function (on) { live = on; last = 0; if (on) { dirty = true; wake(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } },
      busy: function () { return !!fly || !!spin || era !== eraTo; },
      still: function (o) { if (o.lon != null) { cam.lon = o.lon; cam.lat = o.lat; } if (o.z) cam.z = o.z; if (o.t != null) now = o.t; if (o.year != null) era = eraTo = eraOf(o.year); fly = spin = null; dirty = true; paint(dpr); drift(); draw(); },
      cost: function (n) { var t = performance.now(); for (var i = 0; i < n; i++) { cam.lon += 1; paint(dpr); draw(); } return (performance.now() - t) / n; },
      marks: function () { return marks; }
    };
    if (window.ResizeObserver) new ResizeObserver(resize).observe(host); else window.addEventListener("resize", resize);
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { seen = l[l.length - 1].isIntersecting; last = 0; if (seen) wake(); }).observe(host); else seen = true;
    document.addEventListener("visibilitychange", function back() {
      if (!host.isConnected) { document.removeEventListener("visibilitychange", back); return; }
      last = 0; if (!document.hidden) wake();
    });
    return me;
  }

  TL.globe = { load: load, make: Globe, era: function (y) { var e = eraName(y); return Chem.L(e[1], e[2]); } };
})();
