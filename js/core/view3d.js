/* Bộ dựng hình 3D nhẹ trên canvas 2D: mô hình que-cầu, đặc (space-filling),
 * cặp electron tự do và đám mây điểm (orbital). Xoay bằng kéo, phóng to bằng 2 ngón. */
(function () {
  var Chem = (window.Chem = window.Chem || {});
  var ui = Chem.ui;

  var CPK = {
    H: "#ffffff", C: "#8f8f8f", N: "#3050f8", O: "#ff0d0d", F: "#90e050", Cl: "#1ff01f", Br: "#a62929", I: "#940094",
    S: "#ffff30", P: "#ff8000", B: "#ffb5b5", Be: "#c2ff00", Xe: "#429eb0", Si: "#f0c8a0", Na: "#ab5cf2", Mg: "#8aff00",
    Al: "#bfa6a6", K: "#8f40d4", Ca: "#3dff00", Fe: "#e06633", Cu: "#c88033", Zn: "#7d80b0", Li: "#cc80ff", He: "#d9ffff",
    Ne: "#b3e3f5", Ar: "#80d1e3", X: "#7fd4ff", A: "#ffb347",
    Sc: "#e6e6e6", Ti: "#bfc2c7", V: "#a6a6ab", Cr: "#8a99c7", Mn: "#9c7ac7", Co: "#f090a0", Ni: "#50d050", Ga: "#c28f8f",
    Ge: "#668f8f", As: "#bd80e3", Se: "#ffa100", Kr: "#5cb8d1", Rb: "#702eb0", Sr: "#00ff00", Y: "#94ffff", Zr: "#94e0e0",
    Nb: "#73c2c9", Mo: "#54b5b5", Tc: "#3b9e9e", Ru: "#248f8f", Rh: "#0a7d8c", Pd: "#006985", Ag: "#c0c0c0", Cd: "#ffd98f",
    In: "#a67573", Sn: "#668080", Sb: "#9e63b5", Te: "#d47a00", Cs: "#57178f", Ba: "#00c900", La: "#70d4ff", Ce: "#ffffc7",
    Pr: "#d9ffc7", Nd: "#c7ffc7", Sm: "#8fffc7", Eu: "#61ffc7", Gd: "#45ffc7", Tb: "#30ffc7", Dy: "#1fffc7", Ho: "#00ff9c",
    Er: "#00e675", Tm: "#00d452", Yb: "#00bf38", Lu: "#00ab24", Hf: "#4dc2ff", Ta: "#4da6ff", W: "#2194d6", Re: "#267dab",
    Os: "#266696", Ir: "#175487", Pt: "#d0d0e0", Au: "#ffd123", Hg: "#b8b8d0", Tl: "#a6544d", Pb: "#575961", Bi: "#9e4fb5",
    Po: "#ab5c00", Rn: "#428296", Ra: "#007d00", Th: "#00baff", U: "#008fff", Np: "#0080ff", Pu: "#006bff"
  };
  var COV = { H: 0.31, C: 0.76, N: 0.71, O: 0.66, F: 0.57, Cl: 1.02, Br: 1.2, I: 1.39, S: 1.05, P: 1.07, B: 0.84, Be: 0.96, Xe: 1.4, Si: 1.11, Fe: 1.32, Na: 1.66, K: 2.03, Mg: 1.41, Ca: 1.76, Cu: 1.32, Zn: 1.22, Al: 1.21, Cs: 2.44,
    Li: 1.28, Ti: 1.6, Cr: 1.39, Mn: 1.39, Co: 1.26, Ni: 1.24, Ag: 1.45, Au: 1.36, Pt: 1.36, Hg: 1.32, Pb: 1.46, Sn: 1.39,
    Ba: 2.15, Sr: 1.95, Se: 1.2, As: 1.19, Ge: 1.2, Ga: 1.22, Rb: 2.2, U: 1.96, Sb: 1.39, Te: 1.38, Bi: 1.48, Cd: 1.44, Mo: 1.54, W: 1.62 };
  var VDW = { H: 1.2, C: 1.7, N: 1.55, O: 1.52, F: 1.47, Cl: 1.75, Br: 1.85, I: 1.98, S: 1.8, P: 1.8, B: 1.92, Be: 1.53, Xe: 2.16, Si: 2.1, Fe: 2.0, Na: 2.27, K: 2.75, Mg: 1.73, Ca: 2.31, Cu: 1.4, Zn: 1.39, Al: 1.84, Cs: 3.43 };
  Chem.CPK = CPK;

  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
    return "rgb(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + ")";
  }
  function lum(hex) {
    var n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  }
  function mul(A, B) {
    var C = [];
    for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) C[i * 3 + j] = A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j];
    return C;
  }
  function rotY(a) { var c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; }
  function rotX(a) { var c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; }

  Chem.View3D = function (parent, opt) {
    opt = opt || {};
    var C = ui.canvas(parent, { aspect: opt.aspect || 0.8, maxH: opt.maxH || 420, minH: 220 });
    var ctx = C.ctx;
    var R = mul(rotX(-0.35), rotY(0.5));
    var model = { atoms: [], bonds: [], lobes: [], points: [] };
    var zoom = 1, mode = opt.mode || "ball", auto = opt.autoRotate !== false, idle = 0;
    var radius = 1;
    var showLabels = !!opt.labels;

    function setModel(m) {
      model = { atoms: m.atoms || [], bonds: m.bonds || [], lobes: m.lobes || [], points: m.points || [], lines: m.lines || [], axes: !!m.axes, labels: m.labels };
      radius = 0.5;
      model.atoms.forEach(function (a) { radius = Math.max(radius, Math.hypot(a.x, a.y, a.z) + (mode === "space" ? (VDW[a.el] || 1.6) : 0.5)); });
      model.lobes.forEach(function (l) { radius = Math.max(radius, Math.hypot(l.x, l.y, l.z) + 0.3); });
      model.points.forEach(function (p) { radius = Math.max(radius, Math.hypot(p.x, p.y, p.z)); });
      if (m.radius) radius = m.radius;
      else if (mode !== "space") radius = Math.max(radius, 1.6);
      draw();
    }

    // ---- tương tác ----
    var pointers = {}, pinchD = 0;
    C.cv.style.touchAction = "none";
    C.cv.addEventListener("pointerdown", function (e) {
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      C.cv.setPointerCapture(e.pointerId); idle = 0; auto = false;
      var ids = Object.keys(pointers);
      if (ids.length === 2) { var a = pointers[ids[0]], b = pointers[ids[1]]; pinchD = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    C.cv.addEventListener("pointermove", function (e) {
      var p = pointers[e.pointerId];
      if (!p) return;
      var ids = Object.keys(pointers);
      if (ids.length === 1) {
        var dx = e.clientX - p.x, dy = e.clientY - p.y;
        R = mul(mul(rotY(dx * 0.01), rotX(dy * 0.01)), R);
      }
      p.x = e.clientX; p.y = e.clientY;
      if (ids.length === 2) {
        var a = pointers[ids[0]], b = pointers[ids[1]], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (pinchD) zoom = Math.max(0.4, Math.min(4, zoom * d / pinchD));
        pinchD = d;
      }
      draw();
    });
    function up(e) { delete pointers[e.pointerId]; pinchD = 0; }
    C.cv.addEventListener("pointerup", up);
    C.cv.addEventListener("pointercancel", up);
    C.cv.addEventListener("wheel", function (e) { e.preventDefault(); zoom = Math.max(0.4, Math.min(4, zoom * (e.deltaY < 0 ? 1.1 : 0.9))); draw(); }, { passive: false });
    C.onresize = function () { draw(); };

    function atomR(a) { return a.r != null ? a.r : (mode === "space" ? (VDW[a.el] || 1.6) : 0.18 + 0.32 * (COV[a.el] || 0.8)); }
    function project(x, y, z, scale, cam) {
      var X = R[0] * x + R[1] * y + R[2] * z, Y = R[3] * x + R[4] * y + R[5] * z, Z = R[6] * x + R[7] * y + R[8] * z;
      var f = cam / (cam - Z);
      return { x: C.w / 2 + X * scale * f, y: C.h / 2 - Y * scale * f, z: Z, f: f };
    }

    function draw() {
      var th = ui.theme();
      ctx.clearRect(0, 0, C.w, C.h);
      var scale = Math.min(C.w, C.h) * 0.45 / radius * zoom;
      var cam = radius * 5;
      var items = [];
      var P = model.atoms.map(function (a) { return project(a.x, a.y, a.z, scale, cam); });

      if (model.axes) {
        [["x", 1, 0, 0], ["y", 0, 1, 0], ["z", 0, 0, 1]].forEach(function (ax) {
          var L = radius * 0.95, p0 = project(-ax[1] * L, -ax[2] * L, -ax[3] * L, scale, cam), p1 = project(ax[1] * L, ax[2] * L, ax[3] * L, scale, cam);
          items.push({ z: -1e9, fn: function () {
            ctx.strokeStyle = th.muted; ctx.globalAlpha = 0.5; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke(); ctx.setLineDash([]);
            ctx.globalAlpha = 1; ctx.fillStyle = th.muted; ctx.font = "12px system-ui"; ctx.fillText(ax[0], p1.x + 4, p1.y - 4);
          } });
        });
      }

      // đoạn thẳng mảnh (cạnh ô mạng, trục…)
      (model.lines || []).forEach(function (ln) {
        var p0 = project(ln.a[0], ln.a[1], ln.a[2], scale, cam), p1 = project(ln.b[0], ln.b[1], ln.b[2], scale, cam);
        items.push({ z: (p0.z + p1.z) / 2 - 0.5, fn: function () {
          ctx.strokeStyle = ln.c || th.muted; ctx.globalAlpha = ln.alpha || 0.8; ctx.lineWidth = ln.w || 1.3;
          if (ln.dash) ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
          ctx.setLineDash([]); ctx.globalAlpha = 1;
        } });
      });

      // đám mây điểm
      if (model.points.length) {
        var pts = model.points.map(function (p) { var q = project(p.x, p.y, p.z, scale, cam); q.c = p.c; return q; });
        items.push({ z: -1e8, fn: function () {
          ctx.globalCompositeOperation = th.dark ? "lighter" : "source-over";
          ctx.globalAlpha = th.dark ? 0.55 : 0.45;
          pts.forEach(function (q) { ctx.fillStyle = q.c; var s = 1.6 * q.f; ctx.fillRect(q.x - s / 2, q.y - s / 2, s, s); });
          ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
        } });
      }

      if (mode !== "space") {
        model.bonds.forEach(function (b) {
          var A = model.atoms[b.a], B = model.atoms[b.b];
          var mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, mz = (A.z + B.z) / 2, pm = project(mx, my, mz, scale, cam);
          // que bắt đầu từ mép đĩa 2D của nguyên tử ⇒ không bao giờ đè lên chính nguyên tử (và nhãn của nó)
          var order = b.order || 1;
          var w = Math.max(2, 0.13 * scale * pm.f * (order > 1 ? 0.62 : 1));
          var gap = w * 1.25;
          function edge(i, atom) {
            var c = P[i], dx = pm.x - c.x, dy = pm.y - c.y, L = Math.hypot(dx, dy), r2 = atomR(atom) * scale * c.f * 0.93;
            if (L <= r2) return null;
            return { x: c.x + dx / L * r2, y: c.y + dy / L * r2, z: c.z };
          }
          var pa = edge(b.a, A), pb = edge(b.b, B);
          var ref = pa || pb; if (!ref) return;
          var dx = pm.x - P[b.a].x, dy = pm.y - P[b.a].y, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
          [[pa, A, b.a], [pb, B, b.b]].forEach(function (end) {
            var p = end[0]; if (!p) return;
            var col = end[1].color || CPK[end[1].el] || "#ccc";
            items.push({ z: (p.z + pm.z) / 2 - 0.01, fn: function () {
              ctx.lineCap = "round";
              for (var k = 0; k < order; k++) {
                var off = (k - (order - 1) / 2) * gap;
                ctx.strokeStyle = shade(col, -0.35); ctx.lineWidth = w + 1.5;
                ctx.beginPath(); ctx.moveTo(p.x + nx * off, p.y + ny * off); ctx.lineTo(pm.x + nx * off, pm.y + ny * off); ctx.stroke();
                ctx.strokeStyle = shade(col, 0.05); ctx.lineWidth = w;
                ctx.beginPath(); ctx.moveTo(p.x + nx * off, p.y + ny * off); ctx.lineTo(pm.x + nx * off, pm.y + ny * off); ctx.stroke();
              }
            } });
          });
        });
      }

      model.lobes.forEach(function (l) {
        var c0 = model.atoms[l.from || 0];
        var p0 = P[l.from || 0], tip = project(c0.x + l.x, c0.y + l.y, c0.z + l.z, scale, cam);
        var mid = project(c0.x + l.x * 0.55, c0.y + l.y * 0.55, c0.z + l.z * 0.55, scale, cam);
        items.push({ z: mid.z, fn: function () {
          var ang = Math.atan2(tip.y - p0.y, tip.x - p0.x), L = Math.hypot(tip.x - p0.x, tip.y - p0.y);
          var wdt = 0.42 * scale * mid.f;
          ctx.save(); ctx.translate(p0.x, p0.y); ctx.rotate(ang);
          ctx.beginPath(); ctx.moveTo(0, 0);
          ctx.bezierCurveTo(L * 0.35, -wdt, L * 1.05, -wdt * 0.9, L * 1.05, 0);
          ctx.bezierCurveTo(L * 1.05, wdt * 0.9, L * 0.35, wdt, 0, 0);
          ctx.fillStyle = "rgba(255,105,180,0.28)"; ctx.fill();
          ctx.strokeStyle = "rgba(255,105,180,0.8)"; ctx.lineWidth = 1.2; ctx.stroke();
          ctx.fillStyle = "#ff69b4";
          var dr = Math.max(2, 0.06 * scale * mid.f);
          ctx.beginPath(); ctx.arc(L * 0.68, -wdt * 0.28, dr, 0, 7); ctx.arc(L * 0.68, wdt * 0.28, dr, 0, 7); ctx.fill();
          ctx.restore();
        } });
      });

      model.atoms.forEach(function (a, i) {
        var p = P[i];
        var r = atomR(a) * scale * p.f;
        var col = a.color || CPK[a.el] || "#ccc";
        items.push({ z: p.z, fn: function () {
          var g = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.4, r * 0.1, p.x, p.y, r);
          g.addColorStop(0, shade(col, 0.7)); g.addColorStop(0.45, col); g.addColorStop(1, shade(col, -0.55));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
          if (!th.dark) { ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 0.8; ctx.stroke(); }
          var lab = a.label || ((showLabels || model.labels) ? a.el : null);
          if (lab && r > 7) {
            ctx.fillStyle = lum(col) > 0.55 ? "#222" : "#fff";
            ctx.font = "600 " + Math.min(18, Math.max(9, r * 0.8)) + "px system-ui";
            ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lab, p.x, p.y + 0.5);
          }
        } });
      });

      items.sort(function (a, b) { return a.z - b.z; });
      items.forEach(function (it) { it.fn(); });
    }

    ui.loop(C.cv, function (dt) {
      idle += dt;
      if (!auto && idle > 4 && opt.autoRotate !== false) auto = true;
      if (auto) { R = mul(rotY(dt * 0.5), R); draw(); }
    });

    return {
      setModel: setModel,
      setMode: function (m) { mode = m; setModel(model); },
      setLabels: function (v) { showLabels = v; draw(); },
      resetView: function () { R = mul(rotX(-0.35), rotY(0.5)); zoom = 1; draw(); },
      canvas: C.cv,
      redraw: draw
    };
  };

  /** Chuyển dữ liệu molecules.js thành model */
  Chem.molModel = function (m) {
    return {
      atoms: m.atoms.map(function (a) { return { el: a[0], x: a[1], y: a[2], z: a[3] }; }),
      bonds: m.bonds.map(function (b) { return { a: b[0], b: b[1], order: b[2] }; })
    };
  };
})();
