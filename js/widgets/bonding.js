/* Widget liên kết: phân tử 3D, VSEPR, liên kết ion, độ âm điện & loại liên kết */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W;

  /* ---------- Thư viện phân tử 3D ---------- */
  W.mol3d = function (el, props) {
    var list = Chem.MOLECULES;
    if (props.ids) list = props.ids.map(function (id) { return Chem.MOLECULES.filter(function (m) { return m.id === id; })[0]; }).filter(Boolean);
    var cur = props.id ? list.filter(function (m) { return m.id === props.id; })[0] || list[0] : list[0];
    var mode = "ball";
    el.appendChild(h("div.wt", { html: "🧬 Phân tử 3D <small>– kéo để xoay, chụm 2 ngón để phóng to</small>" }));
    var chips = null;
    if (list.length > 1) {
      chips = h("div.mol-list");
      list.forEach(function (m) {
        var c = h("button.chip", { type: "button", html: m.formula, on: { click: function () { cur = m; show(); } } });
        c.dataset.id = m.id; chips.appendChild(c);
      });
      el.appendChild(chips);
    }
    var vw = h("div"); el.appendChild(vw);
    var V = Chem.View3D(vw, { aspect: 0.85, maxH: 380 });
    var ctr = h("div.row", { style: { marginTop: "8px" } });
    ctr.appendChild(ui.seg([["ball", "Que – cầu"], ["space", "Đặc (vdW)"]], mode, function (m) { mode = m; V.setMode(m); }));
    var labOn = false;
    ctr.appendChild(ui.btn("Kí hiệu", function () { labOn = !labOn; V.setLabels(labOn); }, "sm"));
    ctr.appendChild(ui.btn("↺", function () { V.resetView(); }, "sm"));
    el.appendChild(ctr);
    var info = h("div"); el.appendChild(info);
    function show() {
      V.setModel(Chem.molModel(cur));
      if (chips) [].forEach.call(chips.children, function (c) { c.classList.toggle("on", c.dataset.id === cur.id); });
      var cnt = {};
      cur.atoms.forEach(function (a) { cnt[a[0]] = (cnt[a[0]] || 0) + 1; });
      var legend = Object.keys(cnt).map(function (s) { return '<span><i style="background:' + (Chem.CPK[s] || "#ccc") + ';border-radius:50%"></i>' + s + " × " + cnt[s] + "</span>"; }).join("");
      var M = 0; for (var s in cnt) M += Chem.EL[s].mass * cnt[s];
      info.innerHTML = '<div style="margin-top:10px"><b style="font-size:17px">' + cur.name + '</b> <span class="tag">' + cur.cat + "</span></div>" +
        '<div class="mono" style="font-size:16px;margin:2px 0">' + cur.formula + ' · M = ' + ui.num(M, 2) + " g/mol</div>" +
        '<div class="legend">' + legend + '</div><p style="margin:8px 0 0;font-size:14.5px">' + cur.note + "</p>";
    }
    show();
  };

  /* ---------- VSEPR ---------- */
  var T = Math.sqrt(8 / 9);
  var DOM = {
    2: [[1, 0, 0], [-1, 0, 0]],
    3: [[0, 1, 0], [-0.866, -0.5, 0], [0.866, -0.5, 0]],
    4: [[0, 1, 0], [T, -1 / 3, 0], [-T / 2, -1 / 3, T * 0.866], [-T / 2, -1 / 3, -T * 0.866]],
    5: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]],
    6: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]]
  };
  // [kí hiệu, số miền, chỉ số miền là cặp e tự do, tên hình học, hình học miền e, góc, ví dụ, tâm, phối tử, lai hoá, bậc liên kết]
  var VS = [
    ["AX₂", 2, [], "Đường thẳng", "Đường thẳng", "180°", "BeCl₂ (CO₂ cũng thẳng)", "Be", "Cl", "sp"],
    ["AX₃", 3, [], "Tam giác phẳng", "Tam giác phẳng", "120°", "BF₃", "B", "F", "sp²"],
    ["AX₂E", 3, [0], "Gấp khúc (chữ V)", "Tam giác phẳng", "< 120° (SO₂ ≈ 119°)", "SO₂", "S", "O", "sp²", 2],
    ["AX₄", 4, [], "Tứ diện", "Tứ diện", "109,5°", "CH₄", "C", "H", "sp³"],
    ["AX₃E", 4, [0], "Chóp tam giác", "Tứ diện", "≈ 107° (NH₃)", "NH₃", "N", "H", "sp³"],
    ["AX₂E₂", 4, [0, 3], "Gấp khúc (chữ V)", "Tứ diện", "≈ 104,5° (H₂O)", "H₂O", "O", "H", "sp³"],
    ["AX₅", 5, [], "Lưỡng tháp tam giác", "Lưỡng tháp tam giác", "90° và 120°", "PCl₅", "P", "Cl", "sp³d"],
    ["AX₄E", 5, [2], "Bập bênh (seesaw)", "Lưỡng tháp tam giác", "< 90°, < 120°", "SF₄", "S", "F", "sp³d"],
    ["AX₃E₂", 5, [3, 4], "Chữ T", "Lưỡng tháp tam giác", "≈ 87,5° (ClF₃)", "ClF₃", "Cl", "F", "sp³d"],
    ["AX₂E₃", 5, [2, 3, 4], "Đường thẳng", "Lưỡng tháp tam giác", "180°", "XeF₂", "Xe", "F", "sp³d"],
    ["AX₆", 6, [], "Bát diện", "Bát diện", "90°", "SF₆", "S", "F", "sp³d²"],
    ["AX₅E", 6, [0], "Chóp vuông", "Bát diện", "< 90°", "BrF₅", "Br", "F", "sp³d²"],
    ["AX₄E₂", 6, [0, 1], "Vuông phẳng", "Bát diện", "90°", "XeF₄", "Xe", "F", "sp³d²"]
  ];
  W.vsepr = function (el, props) {
    var idx = 0;
    if (props.type) VS.forEach(function (v, i) { if (v[0].replace(/[₀-₉]/g, function (c) { return "₀₁₂₃₄₅₆₇₈₉".indexOf(c); }) === props.type) idx = i; });
    var list = props.only ? VS.filter(function (v) { return props.only.indexOf(v[0].replace(/[₀-₉]/g, function (c) { return "₀₁₂₃₄₅₆₇₈₉".indexOf(c); })) >= 0; }) : VS;
    if (props.only) idx = 0;
    el.appendChild(h("div.wt", { html: "🔺 Mô hình VSEPR <small>– cặp electron đẩy nhau xa nhất</small>" }));
    var seg = ui.seg(list.map(function (v, i) { return [i, v[0]]; }), idx, function (i) { idx = +i; show(); });
    el.appendChild(seg);
    var vw = h("div", { style: { marginTop: "8px" } }); el.appendChild(vw);
    var V = Chem.View3D(vw, { aspect: 0.8, maxH: 360, labels: true });
    var info = h("div"); el.appendChild(info);
    function show() {
      var v = list[idx], dirs = DOM[v[1]], atoms = [{ el: v[7], x: 0, y: 0, z: 0 }], bonds = [], lobes = [];
      var L = v[8] === "H" ? 1.25 : 1.75;
      dirs.forEach(function (d, i) {
        if (v[2].indexOf(i) >= 0) lobes.push({ from: 0, x: d[0] * 1.15, y: d[1] * 1.15, z: d[2] * 1.15 });
        else { atoms.push({ el: v[8], x: d[0] * L, y: d[1] * L, z: d[2] * L }); bonds.push({ a: 0, b: atoms.length - 1, order: v[10] || 1 }); }
      });
      V.setModel({ atoms: atoms, bonds: bonds, lobes: lobes, radius: 2.4 });
      var nb = v[1] - v[2].length, ne = v[2].length;
      info.innerHTML = '<div class="readout">' +
        "<div><small>Hình học phân tử</small><b>" + v[3] + "</b></div>" +
        "<div><small>Hình học miền electron</small><b>" + v[4] + "</b></div>" +
        "<div><small>Góc liên kết</small><b>" + v[5] + "</b></div>" +
        "<div><small>Lai hoá tâm</small><b>" + v[9] + "</b></div></div>" +
        '<p class="hint">Ví dụ: <b>' + v[6] + "</b>. Nguyên tử trung tâm có " + nb + " miền liên kết (X) và " + ne + " cặp electron tự do (E, màu hồng)." +
        (ne ? " Cặp e tự do chiếm nhiều không gian hơn nên ép các góc liên kết nhỏ lại." : "") + "</p>";
    }
    show();
  };

  /* ---------- Liên kết ion: cho – nhận electron ---------- */
  var METALS = [["Li", 1], ["Na", 1], ["K", 1], ["Mg", 2], ["Ca", 2], ["Al", 3]];
  var NONM = [["F", 7], ["Cl", 7], ["Br", 7], ["O", 6], ["S", 6], ["N", 5]];
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  W.ionic = function (el, props) {
    var M = props.M || "Na", X = props.X || "Cl", prog = 0, playing = false;
    el.appendChild(h("div.wt", { html: "⚡ Hình thành liên kết ion" }));
    var row = h("div.row");
    var s1 = ui.select(METALS.map(function (m) { return [m[0], m[0] + " – " + Chem.EL[m[0]].name]; }), M, function (v) { M = v; reset(); });
    var s2 = ui.select(NONM.map(function (m) { return [m[0], m[0] + " – " + Chem.EL[m[0]].name]; }), X, function (v) { X = v; reset(); });
    s1.style.flex = s2.style.flex = "1";
    row.appendChild(s1); row.appendChild(h("b", { text: "+" })); row.appendChild(s2);
    el.appendChild(row);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.7, maxH: 330 });
    var btn = ui.btn("▶ Cho – nhận electron", function () { if (prog >= 1) reset(); playing = true; }, "pri");
    btn.style.width = "100%"; btn.style.marginTop = "8px";
    el.appendChild(btn);
    var info = h("div"); el.appendChild(info);
    var cfg;
    function reset() {
      prog = 0; playing = false;
      var vm = METALS.filter(function (m) { return m[0] === M; })[0][1], vx = NONM.filter(function (m) { return m[0] === X; })[0][1];
      var qx = 8 - vx, l = vm * qx / gcd(vm, qx);
      cfg = { vm: vm, vx: vx, qx: qx, nM: l / vm, nX: l / qx };
      var ZM = Chem.EL[M].Z, ZX = Chem.EL[X].Z;
      var f = (cfg.nM > 1 ? M + ui.sub(String(cfg.nM)) : M) + (cfg.nX > 1 ? X + ui.sub(String(cfg.nX)) : X);
      var noble = function (z) { return { 2: "He", 10: "Ne", 18: "Ar", 36: "Kr", 54: "Xe" }[z] || ""; };
      info.innerHTML = '<div class="eq left mono" style="font-size:14px;line-height:1.8">' +
        M + " (" + Chem.econf.shells(ZM).join(",") + ") → " + M + ui.sup((vm > 1 ? vm : "") + "+") + " (" + Chem.econf.shells(ZM - vm).join(",") + ") + " + vm + "e<br>" +
        X + " (" + Chem.econf.shells(ZX).join(",") + ") + " + qx + "e → " + X + ui.sup((qx > 1 ? qx : "") + "-") + " (" + Chem.econf.shells(ZX + qx).join(",") + ")</div>" +
        '<p style="margin:6px 0 0;font-size:15px">Ion ' + M + ui.sup((vm > 1 ? vm : "") + "+") + " có cấu hình giống khí hiếm <b>" + noble(ZM - vm) + "</b>, ion " + X + ui.sup((qx > 1 ? qx : "") + "-") + " giống <b>" + noble(ZX + qx) + "</b>. " +
        "Tổng điện tích phải bằng 0: " + cfg.nM + "×(+" + vm + ") + " + cfg.nX + "×(−" + qx + ") = 0 ⇒ công thức <b class='mono' style='font-size:18px'>" + f + "</b></p>";
    }
    reset();
    var th = ui.theme();
    ui.loop(C.cv, function (dt, t) {
      if (playing) { prog = Math.min(1, prog + dt / 2.2); if (prog >= 1) { playing = false; btn.innerHTML = "↺ Làm lại"; } else btn.innerHTML = "Đang chuyển electron…"; }
      else if (prog === 0) btn.innerHTML = "▶ Cho – nhận electron";
      var ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var maxN = Math.max(cfg.nM, cfg.nX), R = Math.min(C.h / (maxN * 2.6), C.w * 0.13, 38);
      function pos(i, n, xf) { return { x: C.w * xf, y: C.h / 2 + (i - (n - 1) / 2) * R * 2.7 }; }
      var mPos = [], xPos = [];
      for (var i = 0; i < cfg.nM; i++) mPos.push(pos(i, cfg.nM, 0.24));
      for (i = 0; i < cfg.nX; i++) xPos.push(pos(i, cfg.nX, 0.72));
      var after = prog >= 1;
      function drawAtom(p, sym, r, col, label, bracket) {
        var g = ctx.createRadialGradient(p.x - r * 0.3, p.y - r * 0.3, r * 0.1, p.x, p.y, r);
        g.addColorStop(0, "#fff"); g.addColorStop(1, col);
        ctx.fillStyle = g; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = "#111"; ctx.font = "700 " + Math.round(r * 0.55) + "px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(sym, p.x, p.y);
        if (label) { ctx.fillStyle = th.text; ctx.font = "700 " + Math.round(R * 0.45) + "px system-ui"; ctx.fillText(label, p.x + r * 0.95, p.y - r * 0.95); }
        if (bracket) { ctx.strokeStyle = th.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, r * 1.55, 0, 7); ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); }
      }
      var qm = cfg.vm > 1 ? cfg.vm + "+" : "+", qxs = cfg.qx > 1 ? cfg.qx + "−" : "−";
      var rM = after ? R * 0.62 : R, rX = after ? R * 1.05 : R * 0.85;
      mPos.forEach(function (p) { drawAtom(p, M, rM, "#ced4da", after ? qm : "", false); });
      xPos.forEach(function (p) { drawAtom(p, X, rX, "#8ce99a", after ? qxs : "", after); });
      // electron
      var slot = function (p, k, r) { // 8 vị trí theo kiểu Lewis
        var side = k % 4, pair = Math.floor(k / 4), ang = [-Math.PI / 2, 0, Math.PI / 2, Math.PI][side], off = (pair ? 1 : -1) * 0.28;
        return { x: p.x + Math.cos(ang + off) * r * 1.3, y: p.y + Math.sin(ang + off) * r * 1.3 };
      };
      xPos.forEach(function (p) { for (var k = 0; k < cfg.vx; k++) { var s = slot(p, k, rX); ctx.fillStyle = "#2f9e44"; ctx.beginPath(); ctx.arc(s.x, s.y, 3.6, 0, 7); ctx.fill(); } });
      var moving = [];
      mPos.forEach(function (p, mi) { for (var k = 0; k < cfg.vm; k++) moving.push({ p: p, k: k, mi: mi }); });
      moving.forEach(function (m, j) {
        var xi = Math.floor(j / cfg.qx), slotK = cfg.vx + (j % cfg.qx);
        var start = { x: m.p.x + Math.cos(m.k / cfg.vm * Math.PI * 2 + t) * R * 1.3, y: m.p.y + Math.sin(m.k / cfg.vm * Math.PI * 2 + t) * R * 1.3 };
        var end = slot(xPos[xi], slotK, rX);
        var local = Math.max(0, Math.min(1, prog * 1.6 - j * 0.6 / moving.length));
        var e = local < 0.5 ? 2 * local * local : 1 - Math.pow(-2 * local + 2, 2) / 2;
        var cx = (start.x + end.x) / 2, cy = Math.min(start.y, end.y) - R * 1.2;
        var x = (1 - e) * (1 - e) * start.x + 2 * (1 - e) * e * cx + e * e * end.x, y = (1 - e) * (1 - e) * start.y + 2 * (1 - e) * e * cy + e * e * end.y;
        ctx.fillStyle = "#4dabf7"; ctx.beginPath(); ctx.arc(x, y, 4.2, 0, 7); ctx.fill();
      });
      ctx.fillStyle = th.muted; ctx.font = "12px system-ui"; ctx.textAlign = "left";
      ctx.fillText("● e của " + M, 8, C.h - 24); ctx.fillStyle = "#2f9e44"; ctx.fillText("● e lớp ngoài của " + X, 8, C.h - 8);
    });
  };

  /* ---------- Độ âm điện & loại liên kết ---------- */
  var ENLIST = ["H", "Li", "Be", "B", "C", "N", "O", "F", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "K", "Ca", "Br", "I", "Cs"];
  W.bondtype = function (el, props) {
    var A = props.A || "H", B = props.B || "Cl";
    el.appendChild(h("div.wt", { html: "🧲 Hiệu độ âm điện Δχ & loại liên kết" }));
    var row = h("div.row");
    var opts = ENLIST.map(function (s) { return [s, s + " (χ = " + String(Chem.EL[s].en).replace(".", ",") + ")"]; });
    var sa = ui.select(opts, A, function (v) { A = v; draw(); }), sb = ui.select(opts, B, function (v) { B = v; draw(); });
    sa.style.flex = sb.style.flex = "1";
    row.appendChild(sa); row.appendChild(sb); el.appendChild(row);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.5, maxH: 230 });
    var info = h("div"); el.appendChild(info);
    C.onresize = function () { draw(); };
    function draw() {
      var th = ui.theme(), ctx = C.ctx, ea = Chem.EL[A].en, eb = Chem.EL[B].en, d = Math.abs(ea - eb);
      ctx.clearRect(0, 0, C.w, C.h);
      var type = d < 0.4 ? 0 : d < 1.7 ? 1 : 2;
      var names = ["Cộng hoá trị không phân cực", "Cộng hoá trị phân cực", "Liên kết ion"];
      var cy = C.h * 0.42, xa = C.w * 0.33, xb = C.w * 0.67, r = Math.min(C.h * 0.22, 46);
      var shift = (eb - ea) / 3.3; // >0: lệch về B
      // đám mây electron dùng chung
      var cx = (xa + xb) / 2 + shift * (xb - xa) * (type === 2 ? 0.75 : 0.6);
      var g = ctx.createRadialGradient(cx, cy, 2, cx, cy, (xb - xa) * 0.62);
      g.addColorStop(0, "rgba(77,171,247,0.75)"); g.addColorStop(1, "rgba(77,171,247,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, (xb - xa) * 0.62, r * 1.15, 0, 0, 7); ctx.fill();
      [[xa, A, ea], [xb, B, eb]].forEach(function (q, i) {
        var gg = ctx.createRadialGradient(q[0] - r * 0.3, cy - r * 0.3, 2, q[0], cy, r);
        gg.addColorStop(0, "#fff"); gg.addColorStop(1, Chem.CPK[q[1]] || "#adb5bd");
        ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(q[0], cy, r * 0.72, 0, 7); ctx.fill();
        ctx.fillStyle = "#111"; ctx.font = "700 " + Math.round(r * 0.5) + "px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(q[1], q[0], cy);
        var other = i ? ea : eb, sign = type === 0 ? "" : (q[2] > other ? (type === 2 ? "−" : "δ−") : (type === 2 ? "+" : "δ+"));
        ctx.fillStyle = q[2] > other ? "#e03131" : "#1c7ed6"; ctx.font = "700 16px system-ui";
        ctx.fillText(sign, q[0], cy - r * 1.05);
      });
      // thang Δχ
      var x0 = 16, x1 = C.w - 16, yb = C.h - 26, sc = function (v) { return x0 + (x1 - x0) * Math.min(v, 3.3) / 3.3; };
      [[0, 0.4, "#94d82d"], [0.4, 1.7, "#fcc419"], [1.7, 3.3, "#ff6b6b"]].forEach(function (z) { ctx.fillStyle = z[2]; ctx.fillRect(sc(z[0]), yb, sc(z[1]) - sc(z[0]), 8); });
      ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "center";
      [0, 0.4, 1.7, 3.3].forEach(function (v) { ctx.fillText(String(v).replace(".", ","), sc(v), yb + 21); });
      ctx.fillStyle = th.text; ctx.beginPath(); ctx.moveTo(sc(d), yb - 2); ctx.lineTo(sc(d) - 6, yb - 12); ctx.lineTo(sc(d) + 6, yb - 12); ctx.fill();
      info.innerHTML = '<div class="readout"><div><small>Δχ = |' + String(ea).replace(".", ",") + " − " + String(eb).replace(".", ",") + "|</small><b>" + ui.num(d, 2) + "</b></div><div><small>Loại liên kết</small><b>" + names[type] + "</b></div></div>" +
        '<p class="hint">Quy ước: Δχ < 0,4 → cộng hoá trị không phân cực; 0,4 ≤ Δχ < 1,7 → cộng hoá trị phân cực; Δχ ≥ 1,7 → liên kết ion. Đây là quy ước gần đúng, có ngoại lệ (vd HF có Δχ = 1,78 nhưng là liên kết cộng hoá trị phân cực).</p>';
    }
    draw();
  };
})();
