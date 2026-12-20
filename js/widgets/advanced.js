/* Widget nâng cao: ô mạng tinh thể, giản đồ pha, dung dịch đệm, Ksp & kết tủa,
 * động học enzyme, sắc kí bản mỏng, lí thuyết vùng năng lượng */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;
  var KW = 1e-14, NA = 6.02214076e23;

  function readout(pairs) {
    return '<div class="readout">' + pairs.map(function (p) { return "<div><small>" + p[0] + "</small><b>" + p[1] + "</b></div>"; }).join("") + "</div>";
  }
  function bisect(f, lo, hi, n) { // f tăng dần, tìm nghiệm f = 0
    for (var i = 0; i < (n || 80); i++) { var m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }
  function supNum(e) { return ui.sup(String(e)); }

  /* ======================= Ô mạng tinh thể ======================= */
  var R3 = Math.sqrt(3), R2 = Math.sqrt(2);
  var CELLS = {
    sc: { name: LT("Lập phương đơn giản", "Simple cubic"), en: "simple cubic", ex: "Po (polonium-α)", a: 335.9, M: 208.98, Z: 1, cn: "6", rel: "a = 2r", count: LT("8 đỉnh × ⅛ = 1", "8 corners × ⅛ = 1"), dnn: 1, sp: [["Po", "#ab7c5c", 0.5, 0.11]] },
    bcc: { name: LT("Lập phương tâm khối", "Body-centred cubic"), en: "body-centred cubic (bcc)", ex: "Fe-α, Na, K, Cr, W", a: 286.65, M: 55.845, Z: 2, cn: "8", rel: "a√3 = 4r", count: LT("8 đỉnh × ⅛ + 1 tâm = 2", "8 corners × ⅛ + 1 centre = 2"), dnn: R3 / 2, sp: [["Fe", "#e06633", R3 / 4, 0.1]] },
    fcc: { name: LT("Lập phương tâm mặt", "Face-centred cubic"), en: "face-centred cubic (fcc = ccp)", ex: "Cu, Al, Ag, Au, Ni", a: 361.5, M: 63.546, Z: 4, cn: "12", rel: "a√2 = 4r", count: LT("8 đỉnh × ⅛ + 6 mặt × ½ = 4", "8 corners × ⅛ + 6 faces × ½ = 4"), dnn: R2 / 2, sp: [["Cu", "#c88033", R2 / 4, 0.1]] },
    nacl: { name: LT("Kiểu muối mỏ NaCl", "Rock-salt (NaCl) structure"), en: "rock salt", ex: "NaCl, KCl, MgO, LiF", a: 564.0, M: 58.44, Z: 4, cn: "6 : 6", rel: "a = 2(r₊ + r₋)", count: LT("Cl⁻: 8 × ⅛ + 6 × ½ = 4 · Na⁺: 12 cạnh × ¼ + 1 = 4", "Cl⁻: 8 × ⅛ + 6 × ½ = 4 · Na⁺: 12 edges × ¼ + 1 = 4"), dnn: 0.5, sp: [["Na", "#ab5cf2", 102 / 564, 0.08, "Na⁺"], ["Cl", "#1fd01f", 181 / 564, 0.13, "Cl⁻"]] },
    cscl: { name: LT("Kiểu CsCl", "CsCl structure"), en: "caesium chloride", ex: "CsCl, CsBr, NH₄Cl", a: 412.3, M: 168.36, Z: 1, cn: "8 : 8", rel: "a√3 = 2(r₊ + r₋)", count: LT("Cl⁻: 8 × ⅛ = 1 · Cs⁺: 1 (tâm)", "Cl⁻: 8 × ⅛ = 1 · Cs⁺: 1 (centre)"), dnn: R3 / 2, sp: [["Cs", "#7b3fbf", 174 / 412.3, 0.12, "Cs⁺"], ["Cl", "#1fd01f", 181 / 412.3, 0.13, "Cl⁻"]] },
    diamond: { name: LT("Kim cương", "Diamond"), en: "diamond cubic", ex: LT("C (kim cương), Si, Ge", "C (diamond), Si, Ge"), a: 356.7, M: 12.011, Z: 8, cn: "4", rel: "a√3 = 8r", count: LT("8 × ⅛ + 6 × ½ + 4 bên trong = 8", "8 × ⅛ + 6 × ½ + 4 inside = 8"), dnn: R3 / 4, sp: [["C", "#808890", R3 / 8, 0.08]] }
  };
  function cellSites(t) {
    var s = [], i, j, k;
    var corner = [], face = [[.5, .5, 0], [.5, .5, 1], [.5, 0, .5], [.5, 1, .5], [0, .5, .5], [1, .5, .5]];
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) corner.push([i, j, k]);
    function add(list, sp, site) { list.forEach(function (p) { s.push({ f: p, sp: sp, site: site }); }); }
    if (t === "nacl") {
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) {
        var n = i + j + k, nb = [i, j, k].filter(function (x) { return x === 1; }).length;
        s.push({ f: [i / 2, j / 2, k / 2], sp: n % 2 ? 0 : 1, site: ["corner", "face", "edge", "body"][nb === 0 ? 0 : nb === 1 ? 2 : nb === 2 ? 1 : 3] });
      }
      return s;
    }
    if (t === "cscl") { add(corner, 1, "corner"); add([[.5, .5, .5]], 0, "body"); return s; }
    add(corner, 0, "corner");
    if (t === "bcc") add([[.5, .5, .5]], 0, "body");
    if (t === "fcc" || t === "diamond") add(face, 0, "face");
    if (t === "diamond") add([[.25, .25, .25], [.75, .75, .25], [.75, .25, .75], [.25, .75, .75]], 0, "body");
    return s;
  }
  var SITE_COL = { corner: "#4dabf7", face: "#f783ac", edge: "#ffd43b", body: "#69db7c" };

  W.unitcell = function (el, props) {
    var type = props.type || "fcc", pack = false, siteCol = false, bonds = null;
    el.appendChild(h("div.wt", { html: LT("🧊 Ô mạng tinh thể 3D <small>– kéo để xoay</small>", "🧊 3D unit cell <small>– drag to rotate</small>") }));
    var chips = h("div.chips"); el.appendChild(chips);
    var vw = h("div"); el.appendChild(vw);
    var V = Chem.View3D(vw, { aspect: 0.85, maxH: 360 });
    var ctr = h("div.row", { style: { marginTop: "8px", flexWrap: "wrap", gap: "6px" } });
    var segPack = ui.seg([["ball", LT("Vị trí hạt", "Lattice points")], ["pack", LT("Xếp chặt (tiếp xúc)", "Close-packed (touching)")]], "ball", function (v) { pack = v === "pack"; show(); });
    ctr.appendChild(segPack);
    ctr.appendChild(ui.btn(LT("Tô màu vị trí", "Colour by site"), function () { siteCol = !siteCol; show(); }, "sm"));
    ctr.appendChild(ui.btn(LT("Liên kết", "Bonds"), function () { bonds = !bonds; show(); }, "sm"));
    el.appendChild(ctr);
    var info = h("div"); el.appendChild(info);
    Object.keys(CELLS).forEach(function (k) {
      var c = h("button.chip", { type: "button", text: CELLS[k].name, on: { click: function () { type = k; bonds = null; show(); } } });
      c.dataset.id = k; chips.appendChild(c);
    });
    function show() {
      var C = CELLS[type], LC = 3, sites = cellSites(type);
      if (bonds === null) bonds = type === "nacl" || type === "cscl" || type === "diamond";
      [].forEach.call(chips.children, function (c) { c.classList.toggle("on", c.dataset.id === type); });
      var atoms = sites.map(function (s) {
        var sp = C.sp[s.sp];
        return { el: sp[0], x: (s.f[0] - .5) * LC, y: (s.f[2] - .5) * LC, z: (s.f[1] - .5) * LC, r: (pack ? sp[2] : sp[3]) * LC,
          color: siteCol ? SITE_COL[s.site] : sp[1], label: !pack && sp[4] ? sp[4] : null };
      });
      var bl = [];
      if (bonds && !pack) {
        for (var i = 0; i < sites.length; i++) for (var j = i + 1; j < sites.length; j++) {
          var a = sites[i].f, b = sites[j].f, d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
          if (Math.abs(d - C.dnn) < 0.01) bl.push({ a: i, b: j, order: 1 });
        }
      }
      var lines = [], c0 = -LC / 2, c1 = LC / 2;
      [[c0, c0, c0, c1, c0, c0], [c0, c1, c0, c1, c1, c0], [c0, c0, c1, c1, c0, c1], [c0, c1, c1, c1, c1, c1],
        [c0, c0, c0, c0, c1, c0], [c1, c0, c0, c1, c1, c0], [c0, c0, c1, c0, c1, c1], [c1, c0, c1, c1, c1, c1],
        [c0, c0, c0, c0, c0, c1], [c1, c0, c0, c1, c0, c1], [c0, c1, c0, c0, c1, c1], [c1, c1, c0, c1, c1, c1]].forEach(function (e) {
        lines.push({ a: [e[0], e[1], e[2]], b: [e[3], e[4], e[5]], w: 1.4 });
      });
      var rmax = Math.max.apply(null, atoms.map(function (a) { return a.r; }));
      V.setModel({ atoms: atoms, bonds: bl, lines: lines, radius: LC * R3 / 2 + rmax * 0.9 });
      // hệ số xếp chặt & khối lượng riêng
      var vol = 0;
      C.sp.forEach(function (sp, k) {
        var nPer = type === "nacl" ? 4 : type === "cscl" ? 1 : C.Z;
        vol += nPer * 4 / 3 * Math.PI * Math.pow(sp[2], 3);
      });
      var a_cm = C.a * 1e-10, rho = C.Z * C.M / (NA * Math.pow(a_cm, 3));
      var zLabel = type === "nacl" ? "4 NaCl" : type === "cscl" ? "1 CsCl" : String(C.Z);
      info.innerHTML = readout([
        [LT("Kiểu mạng", "Lattice type"), C.name + ' <span class="en">(' + C.en + ")</span>"],
        [LT("Số đơn vị / ô (Z)", "Formula units per cell (Z)"), zLabel],
        [LT("Số phối trí", "Coordination number"), C.cn],
        [LT("Độ đặc khít", "Packing efficiency"), ui.num(vol * 100, 1) + "%"],
        [LT("Quan hệ a – r", "a – r relation"), C.rel],
        [LT("Ví dụ", "Examples"), C.ex]
      ]) + LT('<p class="hint"><b>Đếm:</b> ', "<p class=\"hint\"><b>Counting:</b> ") + C.count + LT("<br><b>Khối lượng riêng</b> ρ = Z·M / (N<sub>A</sub>·a³) — với ", "<br><b>Density</b> ρ = Z·M / (N<sub>A</sub>·a³) — for ") + C.ex.split(",")[0] +
        " (a = " + ui.num(C.a, 1) + " pm, M = " + ui.num(C.M, 2) + " g/mol): ρ ≈ <b>" + ui.num(rho, 2) + " g/cm³</b>" +
        (siteCol ? LT('<br><span style="color:#4dabf7">●</span> đỉnh (⅛) <span style="color:#f783ac">●</span> mặt (½) <span style="color:#ffd43b">●</span> cạnh (¼) <span style="color:#69db7c">●</span> bên trong (1)', "<br><span style=\"color:#4dabf7\">●</span> corner (⅛) <span style=\"color:#f783ac\">●</span> face (½) <span style=\"color:#ffd43b\">●</span> edge (¼) <span style=\"color:#69db7c\">●</span> inside (1)") : "") + "</p>";
      segPack.set(pack ? "pack" : "ball");
    }
    show();
  };

  /* ======================= Giản đồ pha ======================= */
  var PHASE = {
    h2o: { name: LT("Nước H₂O", "Water H₂O"), Tr: [-60, 420], Pr: [0, 8], tp: [0.01, 611.657], cp: [373.946, 22.064e6],
      vap: [[0.01, 611.657], [100, 101325], [373.946, 22.064e6]], sub: [-40, 12.84], kMelt: -13.5e6 / 5, exag: true,
      presets: [["25 °C · 1 atm", 25, 101325], [LT("Sôi ở 1 atm", "Boiling at 1 atm"), 100, 101325], [LT("Đỉnh Everest", "Top of Everest"), "boil", 33.7e3], [LT("Sấy thăng hoa", "Freeze-drying"), -10, 100], [LT("Điểm ba", "Triple point"), 0.01, 611.657], [LT("Điểm tới hạn", "Critical point"), 373.946, 22.064e6]] },
    co2: { name: "Carbon dioxide CO₂", Tr: [-120, 60], Pr: [2, 8], tp: [-56.56, 5.18e5], cp: [30.98, 7.377e6],
      vap: [[-56.56, 5.18e5], [0, 3.485e6], [30.98, 7.377e6]], sub: [-78.46, 101325], kMelt: 5.0e6,
      presets: [["25 °C · 1 atm", 25, 101325], [LT("Đá khô", "Dry ice"), -78.46, 101325], [LT("Bình CO₂ (20 °C)", "CO₂ cylinder (20 °C)"), 20, "sat"], [LT("Điểm ba", "Triple point"), -56.56, 5.18e5], [LT("Điểm tới hạn", "Critical point"), 30.98, 7.377e6], [LT("Siêu tới hạn", "Supercritical"), 40, 1.2e7]] }
  };
  function phaseModel(S) {
    var K = function (t) { return t + 273.15; };
    var xs = S.vap.map(function (p) { return 1 / K(p[0]); }), ys = S.vap.map(function (p) { return Math.log(p[1]); });
    function vapLn(T) { // nội suy bậc hai Lagrange theo 1/T
      var x = 1 / K(T), r = 0;
      for (var i = 0; i < 3; i++) { var t = ys[i]; for (var j = 0; j < 3; j++) if (j !== i) t *= (x - xs[j]) / (xs[i] - xs[j]); r += t; }
      return r;
    }
    var slopeSub = (Math.log(S.sub[1]) - Math.log(S.tp[1])) / (1 / K(S.sub[0]) - 1 / K(S.tp[0]));
    function subLn(T) { return Math.log(S.tp[1]) + slopeSub * (1 / K(T) - 1 / K(S.tp[0])); }
    function satP(T) { return T < S.tp[0] ? Math.exp(subLn(T)) : T <= S.cp[0] ? Math.exp(vapLn(T)) : Infinity; }
    function meltT(P) { return S.tp[0] + (P - S.tp[1]) / S.kMelt; }
    function phase(T, P) {
      if (T >= S.cp[0] && P >= S.cp[1]) return "sc";
      if (T > S.cp[0]) return "gas";
      if (P < satP(T)) return "gas";
      return T < meltT(P) ? "solid" : "liquid";
    }
    function boilT(P) { return bisect(function (T) { return Math.log(satP(T)) - Math.log(P); }, S.tp[0], S.cp[0]); }
    return { satP: satP, meltT: meltT, phase: phase, boilT: boilT };
  }
  var PH_NAME = { solid: [LT("Rắn", "Solid"), "rgba(77,171,247,.20)"], liquid: [LT("Lỏng", "Liquid"), "rgba(32,201,151,.20)"], gas: [LT("Khí / hơi", "Gas / vapour"), "rgba(250,176,5,.14)"], sc: [LT("Chất lưu siêu tới hạn", "Supercritical fluid"), "rgba(190,75,219,.18)"] };

  W.phase = function (el, props) {
    var sub = props.sub || "h2o", S, M, T, lp;
    el.appendChild(h("div.wt", { html: LT("🗺️ Giản đồ pha <small>– chạm vào giản đồ để chọn (T, P)</small>", "🗺️ Phase diagram <small>– tap the diagram to pick (T, P)</small>") }));
    el.appendChild(ui.seg([["h2o", LT("Nước", "Water")], ["co2", "CO₂"]], sub, function (v) { sub = v; init(); }));
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.75, maxH: 360, minH: 240 });
    var chips = h("div.chips"); el.appendChild(chips);
    var slT = ui.slider(LT("Nhiệt độ", "Temperature"), -120, 420, 0.5, 25, function (v) { T = v; draw(); }, function (v) { return ui.num(v, 1) + " °C"; });
    var slP = ui.slider(LT("Áp suất (thang log)", "Pressure (log scale)"), 0, 8, 0.01, 5, function (v) { lp = v; draw(); }, function (v) { return fmtP(Math.pow(10, v)); });
    el.appendChild(slT); el.appendChild(slP);
    var ro = h("div"); el.appendChild(ro);
    C.onresize = function () { draw(); };
    function fmtP(P) { return P >= 1e6 ? ui.num(P / 1e6, 3) + " MPa" : P >= 1e3 ? ui.num(P / 1e3, 3) + " kPa" : ui.num(P, 3) + " Pa"; }
    var box;
    function X(t) { return box.x0 + (t - S.Tr[0]) / (S.Tr[1] - S.Tr[0]) * (box.x1 - box.x0); }
    function Y(P) { return box.y1 - (Math.log10(P) - S.Pr[0]) / (S.Pr[1] - S.Pr[0]) * (box.y1 - box.y0); }
    function init() {
      S = PHASE[sub]; M = phaseModel(S);
      slT.input.min = S.Tr[0]; slT.input.max = S.Tr[1]; slP.input.min = S.Pr[0]; slP.input.max = S.Pr[1];
      T = 25; lp = Math.log10(101325); slT.set(T); slP.set(lp);
      chips.innerHTML = "";
      S.presets.forEach(function (p) {
        chips.appendChild(h("button.chip", { type: "button", text: p[0], on: { click: function () {
          var P = p[2] === "sat" ? M.satP(p[1]) : p[2], t = p[1] === "boil" ? M.boilT(P) : p[1];
          T = t; lp = Math.log10(P); slT.set(T); slP.set(lp); draw();
        } } }));
      });
      draw();
    }
    function curvePts(f, t0, t1) { var pts = []; for (var i = 0; i <= 60; i++) { var t = t0 + (t1 - t0) * i / 60; pts.push([X(t), Y(f(t))]); } return pts; }
    function draw() {
      if (!S) return;
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      box = { x0: 52, x1: C.w - 10, y0: 10, y1: C.h - 30 };
      var Pmax = Math.pow(10, S.Pr[1]), Pmin = Math.pow(10, S.Pr[0]);
      var tp = S.tp, cp = S.cp;
      var subPts = curvePts(M.satP, S.Tr[0], tp[0]), vapPts = curvePts(M.satP, tp[0], cp[0]);
      var meltPts = []; for (var i = 0; i <= 40; i++) { var lP = Math.log10(tp[1]) + (S.Pr[1] - Math.log10(tp[1])) * i / 40, P = Math.pow(10, lP); meltPts.push([X(M.meltT(P)), Y(P)]); }
      ctx.save(); ctx.beginPath(); ctx.rect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0); ctx.clip();
      function poly(pts, col) { ctx.beginPath(); pts.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
      var bigY = box.y1 + 400;
      poly([[box.x0 - 5, bigY]].concat(subPts, vapPts, [[X(cp[0]), Y(cp[1])], [box.x1 + 5, Y(cp[1])], [box.x1 + 5, bigY]]), PH_NAME.gas[1]);
      poly([[box.x0 - 5, box.y0 - 5], [box.x0 - 5, subPts[0][1]]].concat(subPts, meltPts, [[meltPts[meltPts.length - 1][0], box.y0 - 5]]), PH_NAME.solid[1]);
      poly(vapPts.concat([[X(cp[0]), box.y0 - 5]], [[meltPts[meltPts.length - 1][0], box.y0 - 5]], meltPts.slice().reverse()), PH_NAME.liquid[1]);
      poly([[X(cp[0]), Y(cp[1])], [box.x1 + 5, Y(cp[1])], [box.x1 + 5, box.y0 - 5], [X(cp[0]), box.y0 - 5]], PH_NAME.sc[1]);
      function line(pts, col, wdt, dash) { ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath(); pts.forEach(function (p, k) { if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.setLineDash([]); }
      line(subPts, th.text, 2); line(vapPts, th.text, 2); line(meltPts, th.text, 2);
      line([[X(cp[0]), Y(cp[1])], [X(cp[0]), box.y0]], th.muted, 1, [4, 4]); line([[X(cp[0]), Y(cp[1])], [box.x1, Y(cp[1])]], th.muted, 1, [4, 4]);
      line([[box.x0, Y(101325)], [box.x1, Y(101325)]], th.accent, 1, [2, 4]);
      ctx.restore();
      // nhãn vùng
      ctx.fillStyle = th.text; ctx.font = "700 12px system-ui"; ctx.textAlign = "center";
      var midT = (tp[0] + cp[0]) / 2;
      ctx.fillText(LT("RẮN", "SOLID"), X(S.Tr[0] + (tp[0] - S.Tr[0]) * 0.45), Y(Math.pow(10, S.Pr[1] - 0.8)));
      ctx.fillText(LT("LỎNG", "LIQUID"), X(midT * 0.8 + tp[0] * 0.2), Y(Math.pow(10, S.Pr[1] - 0.8)));
      ctx.fillText(LT("KHÍ", "GAS"), X(midT), Y(Math.pow(10, S.Pr[0] + 0.8)));
      ctx.font = "600 10.5px system-ui"; ctx.fillText(LT("SIÊU TỚI HẠN", "SUPERCRITICAL"), Math.min(box.x1 - 40, X(cp[0]) + 42), Y(Math.pow(10, S.Pr[1] - 0.3)));
      // điểm ba & tới hạn
      [[tp, LT("Điểm ba", "Triple point")], [cp, LT("Điểm tới hạn", "Critical point")]].forEach(function (q) {
        ctx.fillStyle = th.bad; ctx.beginPath(); ctx.arc(X(q[0][0]), Y(q[0][1]), 4, 0, 7); ctx.fill();
        var rightSide = X(q[0][0]) > box.x1 - 80;
        ctx.fillStyle = th.text; ctx.font = "10.5px system-ui"; ctx.textAlign = rightSide ? "right" : "left"; ctx.fillText(q[1], X(q[0][0]) + (rightSide ? -6 : 6), Y(q[0][1]) + 14);
      });
      // trục
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(box.x0, box.y0); ctx.lineTo(box.x0, box.y1); ctx.lineTo(box.x1, box.y1); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui"; ctx.textAlign = "right";
      for (var e = S.Pr[0]; e <= S.Pr[1]; e += 2) ctx.fillText(fmtP(Math.pow(10, e)).replace(/,000|,00(?= )|,0(?= )/, ""), box.x0 - 4, Y(Math.pow(10, e)) + 3);
      ctx.fillStyle = th.accent; ctx.fillText("1 atm", box.x0 - 4, Y(101325) - 3);
      ctx.fillStyle = th.muted; ctx.textAlign = "center";
      var step = S.Tr[1] - S.Tr[0] > 300 ? 100 : 40;
      for (var t = Math.ceil(S.Tr[0] / step) * step; t <= S.Tr[1]; t += step) ctx.fillText(t + " °C", X(t), box.y1 + 13);
      ctx.fillText(LT("Nhiệt độ →", "Temperature →"), (box.x0 + box.x1) / 2, box.y1 + 26);
      // điểm đang chọn
      var P0 = Math.pow(10, lp), ph = M.phase(T, P0);
      ctx.fillStyle = th.accent2; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(T), Y(P0), 7, 0, 7); ctx.fill(); ctx.stroke();
      // kết luận
      var sat = M.satP(T), onCurve = isFinite(sat) && Math.abs(Math.log10(P0 / sat)) < 0.025;
      var onMelt = P0 > tp[1] && Math.abs(T - M.meltT(P0)) < (S.Tr[1] - S.Tr[0]) * 0.006;
      var nearTP = Math.abs(T - tp[0]) < 1 && Math.abs(Math.log10(P0 / tp[1])) < 0.03;
      var nearCP = Math.abs(T - cp[0]) < 1.5 && Math.abs(Math.log10(P0 / cp[1])) < 0.03;
      var txt = nearTP ? LT("Điểm ba: rắn ⇌ lỏng ⇌ khí cùng tồn tại", "Triple point: solid ⇌ liquid ⇌ gas coexist") : nearCP ? LT("Điểm tới hạn: lỏng và khí không còn phân biệt", "Critical point: liquid and gas become indistinguishable") :
        onCurve ? (T < tp[0] ? LT("Cân bằng rắn ⇌ khí (thăng hoa)", "Solid ⇌ gas equilibrium (sublimation)") : LT("Cân bằng lỏng ⇌ hơi (đang sôi)", "Liquid ⇌ vapour equilibrium (boiling)")) : onMelt ? LT("Cân bằng rắn ⇌ lỏng (nóng chảy)", "Solid ⇌ liquid equilibrium (melting)") : PH_NAME[ph][0];
      var rows = [[LT("Trạng thái", "State"), txt], ["T", ui.num(T, 1) + " °C"], ["P", fmtP(P0) + (Math.abs(P0 - 101325) < 2000 ? " (≈ 1 atm)" : "")]];
      if (P0 > tp[1] && P0 < cp[1]) rows.push([LT("Nhiệt độ sôi ở P này", "Boiling point at this P"), ui.num(M.boilT(P0), 1) + " °C"]);
      if (P0 < tp[1]) rows.push([LT("Ở P này", "At this P"), LT("không có pha lỏng – chất rắn thăng hoa", "no liquid phase – the solid sublimes")]);
      ro.innerHTML = readout(rows) + LT('<p class="hint">Điểm ba: ', "<p class=\"hint\">Triple point: ") + ui.num(tp[0], 2) + " °C, " + fmtP(tp[1]) + LT(" · Điểm tới hạn: ", " · Critical point: ") + ui.num(cp[0], 1) + " °C, " + fmtP(cp[1]) +
        (S.exag ? LT("<br>Đường rắn – lỏng của nước nghiêng sang trái (băng nóng chảy dễ hơn khi bị nén); độ nghiêng được phóng đại ~5 lần để dễ nhìn.", "<br>The solid–liquid line of water slopes to the left (ice melts more easily under pressure); the slope is exaggerated ~5× for visibility.") : LT("<br>Ở 1 atm CO₂ rắn không nóng chảy mà thăng hoa ở −78,5 °C, vì điểm ba nằm trên 1 atm (5,18 bar).", "<br>At 1 atm solid CO₂ does not melt but sublimes at −78.5 °C, because its triple point lies above 1 atm (5.18 bar).")) + "</p>";
    }
    function pick(e) {
      var r = C.cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      T = Math.max(S.Tr[0], Math.min(S.Tr[1], S.Tr[0] + (x - box.x0) / (box.x1 - box.x0) * (S.Tr[1] - S.Tr[0])));
      lp = Math.max(S.Pr[0], Math.min(S.Pr[1], S.Pr[0] + (box.y1 - y) / (box.y1 - box.y0) * (S.Pr[1] - S.Pr[0])));
      slT.set(T); slP.set(lp); draw();
    }
    ui.drag(C.cv, function (dx, dy, e) { pick(e); }, pick);
    init();
  };

  /* ======================= Dung dịch đệm ======================= */
  var BUFS = {
    ac: { name: "CH₃COOH / CH₃COONa", pair: ["CH₃COOH", "CH₃COO⁻"], Ka: [1.75e-5], q0: 0, la: 0 },
    ph: { name: "NaH₂PO₄ / Na₂HPO₄", pair: ["H₂PO₄⁻", "HPO₄²⁻"], Ka: [7.5e-3, 6.2e-8, 4.8e-13], q0: 0, la: 1 },
    am: { name: "NH₄Cl / NH₃", pair: ["NH₄⁺", "NH₃"], Ka: [5.6e-10], q0: 1, la: 0 }
  };
  function avgCharge(B, H) { // điện tích trung bình của hệ acid đa nấc tại [H⁺]
    var n = B.Ka.length, beta = [1], D = 0, num = 0, i;
    for (i = 1; i <= n; i++) beta[i] = beta[i - 1] * B.Ka[i - 1];
    for (i = 0; i <= n; i++) { var t = beta[i] * Math.pow(H, n - i); D += t; num += i * t; }
    return B.q0 - num / D;
  }
  function bufferPH(B, Ca, Cb, added, V) {
    var Ct = Ca + Cb, N = Ca * (B.la - B.q0) + Cb * (B.la + 1 - B.q0) + added / V;
    return -Math.log10(Chem.solveH(function (x) { return x - KW / x + N + Ct * avgCharge(B, x); }));
  }
  function waterPH(added, V) { var N = added / V; return -Math.log10(Chem.solveH(function (x) { return x - KW / x + N; })); }

  W.buffer = function (el, props) {
    var key = props.sys || "ac", Ca = 0.1, Cb = 0.1, add = 0, V = 0.1;
    el.appendChild(h("div.wt", { html: LT("🛡️ Dung dịch đệm <small>– 100 mL, so sánh với nước cất</small>", "🛡️ Buffer solution <small>– 100 mL, compared with pure water</small>") }));
    el.appendChild(ui.select(Object.keys(BUFS).map(function (k) { return [k, BUFS[k].name + " (pKₐ " + ui.num(-Math.log10(BUFS[k].Ka[BUFS[k].la]), 2) + ")"]; }), key, function (v) { key = v; draw(); }));
    el.appendChild(ui.slider(LT("Nồng độ dạng acid", "Acid-form concentration"), 0, 0.5, 0.01, Ca, function (v) { Ca = v; draw(); }, function (v) { return ui.num(v, 2) + " M"; }));
    el.appendChild(ui.slider(LT("Nồng độ dạng base", "Base-form concentration"), 0, 0.5, 0.01, Cb, function (v) { Cb = v; draw(); }, function (v) { return ui.num(v, 2) + " M"; }));
    var slA = ui.slider(LT("Thêm HCl ← → thêm NaOH", "Add HCl ← → add NaOH"), -10, 10, 0.1, add, function (v) { add = v; draw(); }, function (v) { return v < 0 ? ui.num(-v, 1) + " mmol HCl" : v > 0 ? ui.num(v, 1) + " mmol NaOH" : LT("không thêm", "nothing added"); });
    el.appendChild(slA);
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.55, maxH: 260 });
    C.onresize = draw;
    var ro = h("div"); el.appendChild(ro);
    function draw() {
      var B = BUFS[key], pKa = -Math.log10(B.Ka[B.la]);
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var x0 = 34, x1 = C.w - 10, y0 = 8, y1 = C.h - 24;
      var Xf = function (n) { return x0 + (n + 10) / 20 * (x1 - x0); }, Yf = function (p) { return y1 - p / 14 * (y1 - y0); };
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui"; ctx.textAlign = "right";
      [0, 7, 14].forEach(function (p) { ctx.fillText(p, x0 - 4, Yf(p) + 3); });
      ctx.textAlign = "center"; ctx.fillText("10 mmol HCl", Xf(-8), y1 + 14); ctx.fillText("0", Xf(0), y1 + 14); ctx.fillText("10 mmol NaOH", Xf(8), y1 + 14);
      ctx.strokeStyle = th.muted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x0, Yf(pKa)); ctx.lineTo(x1, Yf(pKa)); ctx.stroke(); ctx.setLineDash([]);
      ctx.textAlign = "left"; ctx.fillText("pKₐ", x0 + 3, Yf(pKa) - 3);
      function curve(f, col) { ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); for (var n = -10; n <= 10.001; n += 0.2) { var p = f(n); if (n > -10) ctx.lineTo(Xf(n), Yf(p)); else ctx.moveTo(Xf(n), Yf(p)); } ctx.stroke(); }
      curve(function (n) { return waterPH(n / 1000, V); }, th.bad);
      curve(function (n) { return bufferPH(B, Ca, Cb, n / 1000, V); }, th.good);
      var pB = bufferPH(B, Ca, Cb, add / 1000, V), pW = waterPH(add / 1000, V), pB0 = bufferPH(B, Ca, Cb, 0, V);
      [[pB, th.good], [pW, th.bad]].forEach(function (q) { ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(Xf(add), Yf(q[0]), 5, 0, 7); ctx.fill(); });
      ctx.font = "11px system-ui"; ctx.fillStyle = th.good; ctx.fillText(LT("● Dung dịch đệm", "● Buffer"), x0 + 8, y0 + 12); ctx.fillStyle = th.bad; ctx.fillText(LT("● Nước cất", "● Pure water"), x0 + 120, y0 + 12);
      // mmol mỗi dạng sau khi thêm: HCl chuyển base → acid, NaOH chuyển acid → base
      var na = Ca * V * 1000 - add, nb = Cb * V * 1000 + add;
      var hh = na > 0.05 && nb > 0.05 ? "pKₐ + log(" + ui.num(nb, 2) + "/" + ui.num(na, 2) + ") = " + ui.num(pKa + Math.log10(nb / na), 2) : LT("không áp dụng được – đã vượt khả năng đệm", "not applicable – buffer capacity exceeded");
      ro.innerHTML = readout([
        ['<span style="color:' + th.good + LT('">pH dung dịch đệm</span>', "\">Buffer pH</span>"), ui.num(pB, 2) + " <small>(Δ " + (pB - pB0 >= 0 ? "+" : "") + ui.num(pB - pB0, 2) + ")</small>"],
        ['<span style="color:' + th.bad + LT('">pH nước cất</span>', "\">Pure-water pH</span>"), ui.num(pW, 2) + " <small>(Δ " + (pW - 7 >= 0 ? "+" : "") + ui.num(pW - 7, 2) + ")</small>"],
        [LT("Tỉ lệ ", "Ratio ") + B.pair[1] + " / " + B.pair[0], na > 0 && nb > 0 ? ui.num(nb / na, 3) : "—"]
      ]) + '<p class="hint">Henderson–Hasselbalch: pH ≈ ' + hh + LT("<br>Tính chính xác bằng cân bằng điện tích (bỏ qua thay đổi thể tích và hệ số hoạt độ). Đệm tốt nhất khi pH ≈ pKₐ ± 1 và nồng độ các dạng lớn.</p>", "<br>Computed exactly from the charge balance (ignoring volume changes and activity coefficients). A buffer works best when pH ≈ pKₐ ± 1 and both forms are concentrated.</p>");
    }
    draw();
  };

  /* ======================= Ksp & kết tủa ======================= */
  var KSP = [
    ["AgCl", 1.8e-10, 1, 1, "Ag⁺", "Cl⁻", "#f1f3f5"], ["AgBr", 5.0e-13, 1, 1, "Ag⁺", "Br⁻", "#fff3bf"], ["BaSO4", 1.1e-10, 1, 1, "Ba²⁺", "SO₄²⁻", "#f8f9fa"],
    ["CaF2", 3.9e-11, 1, 2, "Ca²⁺", "F⁻", "#f1f3f5"], ["PbI2", 9.8e-9, 1, 2, "Pb²⁺", "I⁻", "#fcc419"], ["Ag2CrO4", 1.1e-12, 2, 1, "Ag⁺", "CrO₄²⁻", "#b5462e"],
    ["Mg(OH)2", 5.6e-12, 1, 2, "Mg²⁺", "OH⁻", "#f1f3f5"]
  ];
  W.ksp = function (el, props) {
    var idx = props.salt ? Math.max(0, KSP.map(function (k) { return k[0]; }).indexOf(props.salt)) : 0, lm = -4, lx = -4;
    el.appendChild(h("div.wt", { html: LT("🧂 Tích số tan K<sub>sp</sub> & điều kiện kết tủa", "🧂 Solubility product K<sub>sp</sub> & precipitation") }));
    el.appendChild(ui.select(KSP.map(function (k, i) { return [i, ui.sub(k[0]) + "  (Ksp = " + ui.sci(k[1], 2) + ")"]; }), idx, function (v) { idx = +v; draw(); }));
    var slM = ui.slider(LT("[cation] sau khi trộn", "[cation] after mixing"), -8, -1, 0.05, lm, function (v) { lm = v; draw(); }, function (v) { return ui.sci(Math.pow(10, v), 2) + " M"; });
    var slX = ui.slider(LT("[anion] sau khi trộn", "[anion] after mixing"), -8, -1, 0.05, lx, function (v) { lx = v; draw(); }, function (v) { return ui.sci(Math.pow(10, v), 2) + " M"; });
    el.appendChild(slM); el.appendChild(slX);
    var row = h("div", { style: { display: "flex", gap: "10px", alignItems: "stretch" } }); el.appendChild(row);
    var cw = h("div", { style: { width: "110px", flex: "0 0 110px" } }); row.appendChild(cw);
    var C = ui.canvas(cw, { height: 150 });
    var ro = h("div", { style: { flex: "1" } }); row.appendChild(ro);
    var note = h("p.hint"); el.appendChild(note);
    var seed = []; for (var i = 0; i < 60; i++) seed.push([Math.random(), Math.random()]);
    function draw() {
      var k = KSP[idx], Ksp = k[1], m = k[2], n = k[3], cM = Math.pow(10, lm), cX = Math.pow(10, lx);
      slM.querySelector(".sl-lab").innerHTML = "[" + k[4] + LT("] sau khi trộn", "] after mixing"); slX.querySelector(".sl-lab").innerHTML = "[" + k[5] + LT("] sau khi trộn", "] after mixing");
      var Q = Math.pow(cM, m) * Math.pow(cX, n), ratio = Math.log10(Q / Ksp);
      var s0 = Math.pow(Ksp / (Math.pow(m, m) * Math.pow(n, n)), 1 / (m + n));
      var Mm = ui.molarMass(ui.parseFormula(k[0]).counts);
      var sC = bisect(function (s) { return Math.pow(m * s, m) * Math.pow(cX + n * s, n) - Ksp; }, 0, s0 * 1.0001 + 1e-30, 100);
      var expr = "[" + k[4] + "]" + (m > 1 ? "²" : "") + "[" + k[5] + "]" + (n > 1 ? "²" : "");
      var verdict = ratio > 0.02 ? [LT("Q > Ksp ⇒ có kết tủa", "Q > Ksp ⇒ a precipitate forms"), "var(--bad)"] : ratio < -0.02 ? [LT("Q < Ksp ⇒ chưa bão hoà, không kết tủa", "Q < Ksp ⇒ unsaturated, no precipitate"), "var(--good)"] : [LT("Q ≈ Ksp ⇒ dung dịch bão hoà", "Q ≈ Ksp ⇒ saturated solution"), "var(--warn)"];
      ro.innerHTML = readout([["Ksp = " + expr, ui.sci(Ksp, 2)], ["Q = " + expr, ui.sci(Q, 2)], [LT("Kết luận", "Conclusion"), '<span style="color:' + verdict[1] + '">' + verdict[0] + "</span>"]]);
      note.innerHTML = LT("Độ tan trong nước nguyên chất: s = (Ksp / ", "Solubility in pure water: s = (Ksp / ") + (m === 1 && n === 1 ? "1" : (Math.pow(m, m) * Math.pow(n, n))) + ")<sup>1/" + (m + n) + "</sup> ≈ <b>" + ui.sci(s0, 3) + " mol/L</b> ≈ " + ui.sci(s0 * Mm, 3) + " g/L" +
        LT("<br>Hiệu ứng ion chung: nếu dung dịch đã có sẵn [", "<br>Common-ion effect: if the solution already contains [") + k[5] + "] = " + ui.sci(cX, 2) + LT(" M thì độ tan giảm còn <b>", " M, the solubility drops to <b>") + ui.sci(sC, 3) + " mol/L</b> (" + ui.num(sC / s0 * 100, 1) + LT("% so với nước nguyên chất).", "% of that in pure water).");
      // cốc
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var bx = 12, bw = C.w - 24, by = 14, bh = C.h - 22;
      ctx.fillStyle = "rgba(116,192,252,0.18)"; ctx.fillRect(bx, by + 16, bw, bh - 16);
      if (ratio > 0.02) {
        var amt = Math.min(1, ratio / 4);
        ctx.fillStyle = k[6]; ctx.globalAlpha = 0.25 + 0.35 * amt;
        seed.forEach(function (p, j) { if (j < 10 + 50 * amt) { ctx.beginPath(); ctx.arc(bx + 4 + p[0] * (bw - 8), by + 20 + p[1] * (bh - 30), 1.8, 0, 7); ctx.fill(); } });
        ctx.globalAlpha = 1; ctx.fillStyle = k[6]; ctx.strokeStyle = "rgba(0,0,0,.3)";
        var lay = 4 + 26 * amt; ctx.fillRect(bx + 1, by + bh - lay, bw - 2, lay); ctx.strokeRect(bx + 1, by + bh - lay, bw - 2, lay);
      }
      ctx.strokeStyle = th.muted; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh); ctx.lineTo(bx + bw, by + bh); ctx.lineTo(bx + bw, by); ctx.stroke();
    }
    draw();
  };

  /* ======================= Động học enzyme ======================= */
  W.michaelis = function (el, props) {
    var Km = 2, iK = 0, type = "none", S = 5, view = props.view || "mm";
    el.appendChild(h("div.wt", { html: LT("🧬 Động học enzyme Michaelis–Menten", "🧬 Michaelis–Menten enzyme kinetics") }));
    el.appendChild(ui.seg([["mm", "v theo [S]"], ["lb", "Lineweaver–Burk"]], view, function (v) { view = v; draw(); }));
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 280 });
    C.onresize = draw;
    el.appendChild(ui.slider(LT("K<sub>M</sub> (ái lực enzyme – cơ chất)", "K<sub>M</sub> (enzyme–substrate affinity)"), 0.5, 10, 0.1, Km, function (v) { Km = v; draw(); }, function (v) { return ui.num(v, 1) + " mM"; }));
    el.appendChild(ui.slider("[S]", 0.2, 40, 0.1, S, function (v) { S = v; draw(); }, function (v) { return ui.num(v, 1) + " mM"; }));
    el.appendChild(ui.select([["none", LT("Không có chất ức chế", "No inhibitor")], ["comp", LT("Ức chế cạnh tranh (competitive)", "Competitive inhibition")], ["non", LT("Ức chế không cạnh tranh (noncompetitive)", "Noncompetitive inhibition")], ["un", LT("Ức chế phi cạnh tranh (uncompetitive)", "Uncompetitive inhibition")]], type, function (v) { type = v; draw(); }));
    el.appendChild(ui.slider("[I]/K<sub>i</sub>", 0, 5, 0.1, iK, function (v) { iK = v; draw(); }, function (v) { return ui.num(v, 1); }));
    var ro = h("div"); el.appendChild(ro);
    function params() {
      var V = 100, K = Km, f = 1 + iK;
      if (type === "comp") K = Km * f; else if (type === "non") V = 100 / f; else if (type === "un") { V = 100 / f; K = Km / f; }
      return { V: V, K: K };
    }
    function draw() {
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var p = params(), x0 = 40, x1 = C.w - 10, y0 = 10, y1 = C.h - 26;
      ctx.strokeStyle = th.line; ctx.lineWidth = 1;
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui";
      function path(f, a, b, X, Y, col, wdt, dash) { ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.setLineDash(dash || []); ctx.beginPath(); for (var i = 0; i <= 120; i++) { var x = a + (b - a) * i / 120, y = f(x); if (i) ctx.lineTo(X(x), Y(y)); else ctx.moveTo(X(x), Y(y)); } ctx.stroke(); ctx.setLineDash([]); }
      if (view === "mm") {
        var X = function (s) { return x0 + s / 40 * (x1 - x0); }, Y = function (v) { return y1 - v / 110 * (y1 - y0); };
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.textAlign = "right"; [0, 50, 100].forEach(function (v) { ctx.fillText(v + "%", x0 - 4, Y(v) + 3); });
        ctx.textAlign = "center"; [0, 10, 20, 30, 40].forEach(function (s) { ctx.fillText(s, X(s), y1 + 13); }); ctx.fillText("[S] (mM)", (x0 + x1) / 2, y1 + 24);
        if (type !== "none" && iK > 0) path(function (s) { return 100 * s / (Km + s); }, 0, 40, X, Y, th.muted, 1.5, [4, 4]);
        path(function (s) { return p.V * s / (p.K + s); }, 0, 40, X, Y, th.accent, 2.4);
        ctx.setLineDash([3, 3]); ctx.strokeStyle = th.good; ctx.beginPath(); ctx.moveTo(x0, Y(p.V)); ctx.lineTo(x1, Y(p.V)); ctx.stroke();
        ctx.strokeStyle = th.warn; ctx.beginPath(); ctx.moveTo(x0, Y(p.V / 2)); ctx.lineTo(X(p.K), Y(p.V / 2)); ctx.lineTo(X(p.K), y1); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = th.good; ctx.textAlign = "right"; ctx.fillText("Vmax", x1, Y(p.V) - 4);
        ctx.fillStyle = th.warn; ctx.textAlign = "left"; ctx.fillText("KM", X(p.K) + 3, y1 - 4);
        var v = p.V * S / (p.K + S); ctx.fillStyle = th.accent2; ctx.beginPath(); ctx.arc(X(S), Y(v), 5, 0, 7); ctx.fill();
      } else {
        var xa = -1 / Math.min(p.K, Km) * 1.15, xb = 2.2, ya = 0, yb = (p.K / p.V * xb + 1 / p.V) * 1.1;
        yb = Math.max(yb, (Km / 100 * xb + 0.01) * 1.1);
        var Xl = function (x) { return x0 + (x - xa) / (xb - xa) * (x1 - x0); }, Yl = function (y) { return y1 - (y - ya) / (yb - ya) * (y1 - y0); };
        ctx.beginPath(); ctx.moveTo(Xl(0), y0); ctx.lineTo(Xl(0), y1); ctx.moveTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
        ctx.textAlign = "center"; ctx.fillText("1/[S] (mM⁻¹)", (x0 + x1) / 2 + 30, y1 + 22); ctx.fillText("0", Xl(0), y1 + 12);
        ctx.save(); ctx.translate(Xl(0) - 6, y0 + 30); ctx.fillText("1/v", 0, 0); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
        if (type !== "none" && iK > 0) path(function (x) { return Km / 100 * x + 0.01; }, xa, xb, Xl, Yl, th.muted, 1.5, [4, 4]);
        path(function (x) { return p.K / p.V * x + 1 / p.V; }, xa, xb, Xl, Yl, th.accent, 2.4);
        ctx.restore();
        ctx.fillStyle = th.warn; ctx.beginPath(); ctx.arc(Xl(-1 / p.K), y1, 4, 0, 7); ctx.fill(); ctx.textAlign = "center"; ctx.fillText("−1/KM", Xl(-1 / p.K), y1 - 8);
        ctx.fillStyle = th.good; ctx.beginPath(); ctx.arc(Xl(0), Yl(1 / p.V), 4, 0, 7); ctx.fill(); ctx.textAlign = "left"; ctx.fillText("1/Vmax", Xl(0) + 6, Yl(1 / p.V) + 4);
      }
      var vS = p.V * S / (p.K + S);
      var TXT = { none: LT("Không có chất ức chế.", "No inhibitor."), comp: LT("Ức chế cạnh tranh: chất ức chế giành tâm hoạt động ⇒ K<sub>M</sub> biểu kiến tăng, V<sub>max</sub> giữ nguyên (thêm nhiều cơ chất sẽ thắng). Đường Lineweaver–Burk cắt nhau trên trục tung.", "Competitive inhibition: the inhibitor competes for the active site ⇒ apparent K<sub>M</sub> rises, V<sub>max</sub> is unchanged (enough substrate wins). Lineweaver–Burk lines meet on the y-axis."),
        non: LT("Ức chế không cạnh tranh: chất ức chế gắn vào chỗ khác (dị lập thể) ⇒ V<sub>max</sub> giảm, K<sub>M</sub> giữ nguyên. Các đường cắt nhau trên trục hoành.", "Noncompetitive inhibition: the inhibitor binds elsewhere (allosteric site) ⇒ V<sub>max</sub> falls, K<sub>M</sub> is unchanged. The lines meet on the x-axis."),
        un: LT("Ức chế phi cạnh tranh: chỉ gắn vào phức ES ⇒ cả V<sub>max</sub> và K<sub>M</sub> giảm cùng tỉ lệ. Các đường Lineweaver–Burk song song.", "Uncompetitive inhibition: binds only to the ES complex ⇒ V<sub>max</sub> and K<sub>M</sub> fall by the same factor. The Lineweaver–Burk lines are parallel.") };
      ro.innerHTML = readout([[LT("V<sub>max</sub> biểu kiến", "Apparent V<sub>max</sub>"), ui.num(p.V, 1) + "%"], [LT("K<sub>M</sub> biểu kiến", "Apparent K<sub>M</sub>"), ui.num(p.K, 2) + " mM"], [LT("v tại [S] = ", "v at [S] = ") + ui.num(S, 1) + " mM", ui.num(vS, 1) + LT("% V<sub>max</sub> gốc", "% of original V<sub>max</sub>")]]) +
        LT('<p class="hint">v = V<sub>max</sub>[S] / (K<sub>M</sub> + [S]). Khi [S] = K<sub>M</sub> thì v = V<sub>max</sub>/2. ', "<p class=\"hint\">v = V<sub>max</sub>[S] / (K<sub>M</sub> + [S]). When [S] = K<sub>M</sub>, v = V<sub>max</sub>/2. ") + TXT[type] + "</p>";
    }
    draw();
  };

  /* ======================= Sắc kí bản mỏng (TLC) ======================= */
  var CMP = {
    car: ["β-Carotene", "#f08c00", 0.02], pha: ["Pheophytin", "#6b705c", 0.22], chla: ["Chlorophyll a", "#2b8a3e", 0.36], chlb: ["Chlorophyll b", "#82c91e", 0.47], xan: ["Xanthophyll", "#fcc419", 0.6],
    y: [LT("Phẩm màu vàng", "Yellow dye"), "#fab005", 0.28], m: [LT("Phẩm màu đỏ tía", "Magenta dye"), "#e64980", 0.45], b: [LT("Phẩm màu xanh", "Blue dye"), "#1c7ed6", 0.68],
    ibu: ["Ibuprofen", "#adb5bd", 0.1], asp: ["Aspirin", "#adb5bd", 0.28], par: ["Paracetamol", "#adb5bd", 0.48], caf: ["Caffeine", "#adb5bd", 0.66]
  };
  var TLC = {
    leaf: { name: LT("Lá xanh", "Green leaf"), s: 0.3, lanes: [[LT("Dịch chiết lá", "Leaf extract"), ["car", "pha", "chla", "chlb", "xan"]]] },
    ink: { name: LT("Mực bút", "Pen ink"), s: 0.45, lanes: [[LT("Mực đen", "Black ink"), ["y", "m", "b"]], [LT("Mực tím", "Purple ink"), ["m", "b"]]] },
    drug: { name: LT("Thuốc giảm đau", "Painkiller"), s: 0.4, uv: true, lanes: [["Aspirin", ["asp"]], ["Paracetamol", ["par"]], ["Caffeine", ["caf"]], [LT("Viên X", "Tablet X"), ["par", "caf"]]] }
  };
  W.chroma = function (el, props) {
    var key = props.mix || "leaf", s = TLC[key].s, front = 0, running = false;
    el.appendChild(h("div.wt", { html: LT("🧫 Sắc kí bản mỏng (TLC) <small>– pha tĩnh silica (phân cực)</small>", "🧫 Thin-layer chromatography (TLC) <small>– silica stationary phase (polar)</small>") }));
    var segM = ui.seg(Object.keys(TLC).map(function (k) { return [k, TLC[k].name]; }), key, function (v) { key = v; s = TLC[v].s; slS.set(s); front = 0; running = false; draw(); });
    el.appendChild(segM);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.75, maxH: 320 });
    C.onresize = draw;
    var slS = ui.slider(LT("Độ phân cực pha động", "Mobile-phase polarity"), 0, 1, 0.01, s, function (v) { s = v; draw(); }, function (v) { return v < 0.25 ? LT("thấp · hexane", "low · hexane") : v < 0.6 ? LT("vừa · hexane/EtOAc", "medium · hexane/EtOAc") : "cao · EtOAc/MeOH"; });
    el.appendChild(slS);
    var ctr = h("div.row", { style: { gap: "6px" } });
    ctr.appendChild(ui.btn(LT("▶ Chạy sắc kí", "▶ Run the plate"), function () { front = 0; running = true; }, "sm primary"));
    ctr.appendChild(ui.btn(LT("↺ Bản mới", "↺ New plate"), function () { front = 0; running = false; draw(); }, "sm"));
    el.appendChild(ctr);
    var ro = h("div"); el.appendChild(ro);
    function Rf(id) { return 1 / (1 + Math.exp(7 * (CMP[id][2] - s) + 0.3)); }
    function draw() {
      var th = ui.theme(), ctx = C.ctx, T = TLC[key]; ctx.clearRect(0, 0, C.w, C.h);
      var pw = Math.min(C.w - 20, 70 * T.lanes.length + 40), px = (C.w - pw) / 2, py = 8, ph = C.h - 16;
      var base = py + ph - 30, top = py + 18, run = base - top;
      ctx.fillStyle = T.uv ? "#2b2f6b" : "#f8f9fa"; ui.roundRect(ctx, px, py, pw, ph, 6); ctx.fill();
      ctx.strokeStyle = "#adb5bd"; ctx.stroke();
      // dung môi
      ctx.fillStyle = "rgba(116,192,252,0.25)"; ctx.fillRect(px + 1, base - front * run, pw - 2, py + ph - 1 - (base - front * run));
      ctx.strokeStyle = "#868e96"; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(px + 6, base); ctx.lineTo(px + pw - 6, base); ctx.stroke(); ctx.setLineDash([]);
      if (front > 0.02) { ctx.strokeStyle = "#1c7ed6"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(px + 2, base - front * run); ctx.lineTo(px + pw - 2, base - front * run); ctx.stroke(); }
      var lw = pw / T.lanes.length;
      T.lanes.forEach(function (lane, i) {
        var cx = px + lw * (i + 0.5);
        lane[1].forEach(function (id) {
          var r = Rf(id), d = r * front * run, spread = 3 + 7 * r * front;
          ctx.fillStyle = T.uv ? "#c5f6fa" : CMP[id][1]; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.ellipse(cx, base - d, Math.min(lw * 0.32, 5 + spread * 0.6), 3 + spread * 0.35, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        });
        ctx.fillStyle = T.uv ? "#dee2e6" : "#495057"; ctx.font = "10px system-ui"; ctx.textAlign = "center"; ctx.fillText(lane[0], cx, py + ph - 10);
      });
      ctx.fillStyle = T.uv ? "#dee2e6" : "#495057"; ctx.textAlign = "left"; ctx.font = "9.5px system-ui"; ctx.fillText(LT("vạch xuất phát", "baseline"), px + 4, base + 11);
      if (front > 0.02) ctx.fillText(LT("tuyến dung môi", "solvent front"), px + 4, base - front * run - 4);
      if (front >= 1) {
        var ids = []; T.lanes.forEach(function (l) { l[1].forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
        ids.sort(function (a, b) { return Rf(b) - Rf(a); });
        ro.innerHTML = readout(ids.map(function (id) { return ['<i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + CMP[id][1] + '"></i> ' + CMP[id][0], "R<sub>f</sub> = " + ui.num(Rf(id), 2)]; })) +
          LT('<p class="hint">R<sub>f</sub> = quãng đường chất đi / quãng đường dung môi đi. Chất kém phân cực bám silica yếu ⇒ R<sub>f</sub> lớn. Tăng độ phân cực pha động ⇒ mọi vết đều chạy xa hơn.', "<p class=\"hint\">R<sub>f</sub> = distance moved by the compound / distance moved by the solvent. Less polar compounds stick weakly to silica ⇒ larger R<sub>f</sub>. A more polar mobile phase makes every spot travel further.") +
          (T.uv ? LT(" Bản dùng chất phát quang, soi dưới đèn UV 254 nm. Vết của “Viên X” trùng R<sub>f</sub> với paracetamol và caffeine ⇒ viên thuốc chứa hai chất này.", " The plate contains a fluorescent indicator and is viewed under 254 nm UV light. The spots of “Tablet X” match the R<sub>f</sub> of paracetamol and caffeine ⇒ the tablet contains both.") : "") + LT(" (R<sub>f</sub> ở đây là mô hình minh hoạ.)</p>", " (R<sub>f</sub> values here are illustrative.)</p>");
      } else ro.innerHTML = LT('<p class="hint">Bấm “Chạy sắc kí” để dung môi mao dẫn lên bản.</p>', "<p class=\"hint\">Press “Run the plate” to let the solvent rise by capillary action.</p>");
    }
    ui.loop(C.cv, function (dt) { if (running) { front = Math.min(1, front + dt / 3.5); if (front >= 1) running = false; draw(); } });
    draw();
  };

  /* ======================= Lí thuyết vùng năng lượng ======================= */
  var BAND = [["Cu", LT("Đồng (kim loại)", "Copper (metal)"), 0], ["Ge", "Germanium", 0.67], ["Si", "Silicon", 1.12], ["GaAs", "Gallium arsenide", 1.42], ["GaP", "Gallium phosphide", 2.26], ["GaN", "Gallium nitride", 3.4], ["C", LT("Kim cương", "Diamond"), 5.47], ["SiO2", LT("Thạch anh SiO₂", "Quartz SiO₂"), 8.9]];
  function waveColor(nm) {
    var r = 0, g = 0, b = 0;
    if (nm >= 380 && nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else if (nm <= 750) { r = 1; }
    return "rgb(" + [r, g, b].map(function (x) { return Math.round(255 * x); }).join(",") + ")";
  }
  W.band = function (el, props) {
    var idx = 2, T = 300, dope = "none";
    el.appendChild(h("div.wt", { html: LT("🔌 Lí thuyết vùng: kim loại – bán dẫn – cách điện", "🔌 Band theory: metal – semiconductor – insulator") }));
    el.appendChild(ui.select(BAND.map(function (b, i) { return [i, b[1] + (b[2] ? " (Eg = " + ui.num(b[2], 2) + " eV)" : "")]; }), idx, function (v) { idx = +v; draw(); }));
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 280 });
    C.onresize = draw;
    el.appendChild(ui.slider(LT("Nhiệt độ", "Temperature"), 100, 600, 10, T, function (v) { T = v; draw(); }, function (v) { return v + " K"; }));
    var segD = ui.seg([["none", LT("Tinh khiết", "Intrinsic")], ["n", LT("Pha tạp loại n (P)", "n-type doping (P)")], ["p", LT("Pha tạp loại p (B)", "p-type doping (B)")]], dope, function (v) { dope = v; draw(); });
    el.appendChild(segD);
    var ro = h("div"); el.appendChild(ro);
    var rnd = []; for (var i = 0; i < 80; i++) rnd.push([Math.random(), Math.random()]);
    function draw() {
      var b = BAND[idx], Eg = b[2], metal = Eg === 0, semi = !metal && Eg <= 4;
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var x0 = 50, x1 = C.w - 12, yTop = 10, yBot = C.h - 14, gapPx = metal ? -30 : Math.min(150, 14 + Eg * 16);
      var bandH = (yBot - yTop - Math.max(0, gapPx)) / 2;
      var vbTop = yBot - bandH, cbBot = vbTop - gapPx;
      // vùng hoá trị
      ctx.fillStyle = "rgba(77,171,247,.55)"; ui.roundRect(ctx, x0, vbTop, x1 - x0, bandH, 6); ctx.fill();
      ctx.fillStyle = "rgba(173,181,189,.25)"; ui.roundRect(ctx, x0, cbBot - bandH, x1 - x0, bandH, 6); ctx.fill();
      ctx.strokeStyle = th.line; ui.roundRect(ctx, x0, cbBot - bandH, x1 - x0, bandH, 6); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "10.5px system-ui"; ctx.textAlign = "right";
      ctx.fillText(LT("Vùng", "Band"), x0 - 6, cbBot - bandH / 2 - 2); ctx.fillText(LT("dẫn", "conduction"), x0 - 6, cbBot - bandH / 2 + 10);
      ctx.fillText(LT("Vùng", "Band"), x0 - 6, vbTop + bandH / 2 - 2); ctx.fillText(LT("hoá trị", "valence"), x0 - 6, vbTop + bandH / 2 + 10);
      var kT = 8.617e-5 * T, ni = 2.5e19 * Math.pow(T / 300, 1.5) * Math.exp(-Eg / (2 * kT)), ni0 = 2.5e19 * Math.exp(-1.12 / (2 * 8.617e-5 * 300));
      var nE = metal ? 30 : Math.max(0, Math.min(24, Math.round(3 + 1.6 * Math.log10(ni / ni0))));
      if (!metal && dope === "n" && semi) nE += 8;
      var nH = metal ? 0 : Math.max(0, Math.min(24, Math.round(3 + 1.6 * Math.log10(ni / ni0)))) + (dope === "p" && semi ? 8 : 0);
      if (metal) {
        ctx.fillStyle = "rgba(77,171,247,.55)"; ctx.fillRect(x0, cbBot - 4, x1 - x0, vbTop - cbBot + 8);
        ctx.fillStyle = th.text; ctx.textAlign = "center"; ctx.fillText(LT("Các vùng chồng lên nhau — electron tự do di chuyển", "Bands overlap — electrons move freely"), (x0 + x1) / 2, cbBot - bandH / 2);
      } else {
        ctx.strokeStyle = th.muted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(x0 + 30, vbTop); ctx.lineTo(x0 + 30, cbBot); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = th.text; ctx.textAlign = "left"; ctx.fillText("Eg = " + ui.num(Eg, 2) + " eV", x0 + 36, (vbTop + cbBot) / 2 + 4);
        if (semi && dope !== "none") {
          var ly = dope === "n" ? cbBot + 7 : vbTop - 7;
          ctx.strokeStyle = dope === "n" ? th.good : th.warn; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(x0 + 140, ly); ctx.lineTo(x1 - 10, ly); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = "right"; ctx.fillText(dope === "n" ? LT("mức donor (P)", "donor level (P)") : LT("mức acceptor (B)", "acceptor level (B)"), x1 - 10, ly + (dope === "n" ? 12 : -4));
        }
        for (var k = 0; k < nE; k++) { var p = rnd[k]; ctx.fillStyle = "#ffd43b"; ctx.beginPath(); ctx.arc(x0 + 10 + p[0] * (x1 - x0 - 20), cbBot - 6 - p[1] * (bandH - 12), 4, 0, 7); ctx.fill(); }
        for (k = 0; k < nH; k++) { var q = rnd[40 + k]; ctx.strokeStyle = th.text; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x0 + 10 + q[0] * (x1 - x0 - 20), vbTop + 6 + q[1] * (bandH - 12), 4, 0, 7); ctx.stroke(); }
      }
      var cls = metal ? LT("Kim loại (dẫn điện tốt, điện trở tăng khi nóng)", "Metal (good conductor, resistance rises when heated)") : semi ? LT("Bán dẫn (dẫn điện tăng mạnh khi nóng)", "Semiconductor (conductivity rises sharply when heated)") : LT("Cách điện (khe năng lượng quá rộng)", "Insulator (band gap too wide)");
      var lam = Eg ? 1240 / Eg : 0;
      var light = !Eg ? "—" : lam > 750 ? ui.num(lam, 0) + LT(" nm (hồng ngoại)", " nm (infrared)") : lam < 380 ? ui.num(lam, 0) + LT(" nm (tử ngoại)", " nm (ultraviolet)") : '<span style="color:' + waveColor(lam) + '">■</span> ' + ui.num(lam, 0) + " nm";
      ro.innerHTML = readout([[LT("Loại vật liệu", "Material type"), cls], [LT("Mật độ hạt tải nội tại (ước tính bậc độ lớn)", "Intrinsic carrier density (order of magnitude)"), metal ? "~10²³ e⁻/cm³" : "~" + ui.sci(ni, 1) + " cm⁻³"], [LT("Ánh sáng λ = hc/E<sub>g</sub>", "Light λ = hc/E<sub>g</sub>"), light]]) +
        LT('<p class="hint">● electron ở vùng dẫn, ○ lỗ trống ở vùng hoá trị. Pha tạp P (5 e⁻ hoá trị) cho thêm electron ⇒ bán dẫn loại n; pha tạp B (3 e⁻) tạo lỗ trống ⇒ loại p. λ = 1240/E<sub>g</sub> (nm) gần đúng với màu của LED làm từ vật liệu đó.', "<p class=\"hint\">● electrons in the conduction band, ○ holes in the valence band. Doping with P (5 valence e⁻) adds electrons ⇒ n-type; doping with B (3 e⁻) creates holes ⇒ p-type. λ = 1240/E<sub>g</sub> (nm) roughly matches the colour of an LED made from that material.") +
        (!semi && dope !== "none" ? LT(" (Pha tạp chỉ minh hoạ cho chất bán dẫn.)", " (Doping is shown for semiconductors only.)") : "") + "</p>";
    }
    draw();
  };
})();
