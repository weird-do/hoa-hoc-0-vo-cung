/* Widget cho Lớp 2 (hạt nhân). Số liệu lấy từ js/data/nuclides.js (NUBASE2020 & bảng khối lượng IUPAC).
 * nucmap bảng nuclide · bind đường năng lượng liên kết · semf công thức giọt lỏng · shellfill mẫu vỏ
 * chain chuỗi phân rã · geiger Geiger–Nuttall · qval năng lượng phản ứng · npot thế giữa hai nucleon */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;
  function dec(s) { return Chem.isEN() ? String(s) : String(s).replace(/\./g, ","); }
  function minus(s) { return String(s).replace("-", "−"); }

  /* ---------- Dữ liệu ---------- */
  var T = {}, LIST = [];
  Object.keys(Chem.NUCLIDES_RAW).forEach(function (z) {
    T[z] = {};
    Chem.NUCLIDES_RAW[z].split(";").forEach(function (s) {
      var f = s.split(","), o = { Z: +z, A: +f[0], N: f[0] - z, be: f[1] / 1000 / f[0], lt: f[2] === "" ? null : f[2] / 10000, m: f[3], y: +f[4] };
      T[z][o.A] = o; LIST.push(o);
    });
  });
  function get(Z, A) { return T[Z] && T[Z][A]; }
  function B(Z, A) { if (Z === 0) return 0; var o = get(Z, A); return o ? o.be * A : null; } // MeV
  function sym(Z) { return Z ? Chem.ELEMENTS[Z - 1].sym || Chem.ELEMENTS[Z - 1].s : "n"; }
  function name(Z, A) { return ui.sup(String(A)) + sym(Z); }
  function fmtT(o) {
    if (o.m === "s") return LT("bền", "stable");
    if (o.lt == null) return LT("chưa đo được", "not measured");
    var s = Math.pow(10, o.lt), y = s / 31556926;
    var U = [[1, LT("năm", "yr"), y], [1, LT("ngày", "d"), s / 86400], [1, LT("giờ", "h"), s / 3600], [1, LT("phút", "min"), s / 60], [1, "s", s], [1e-3, "ms", s * 1e3], [1e-6, "µs", s * 1e6], [1e-9, "ns", s * 1e9]];
    if (y >= 1e4) return ui.sci(y, 2) + " " + LT("năm", "yr");
    if (s < 1e-9) return ui.sci(s, 2) + " s";
    for (var i = 0; i < U.length; i++) if (U[i][2] >= 1 || i === U.length - 1) return dec(+U[i][2].toPrecision(3)) + " " + U[i][1];
  }
  var MODE = {
    s: LT("bền", "stable"), a: "α", b: "β⁻", e: LT("β⁺ / bắt electron", "β⁺ / electron capture"), d: LT("hai beta", "double beta"), p: LT("phát proton", "proton emission"),
    q: LT("phát hai proton trở lên", "two-or-more-proton emission"), n: LT("phát neutron", "neutron emission"), f: LT("tự phân hạch", "spontaneous fission"), u: LT("chưa rõ", "unknown")
  };
  Chem.NUC = { get: get, B: B, list: LIST, fmtT: fmtT, name: name, mode: MODE };

  /* Màu: 5 màu phân loại theo thứ tự cố định (đã kiểm tra mù màu), bền = màu chữ, chưa rõ = xám */
  function pal(th) {
    return th.dark
      ? { s: "#ffffff", b: "#338ced", e: "#e76624", a: "#00a888", f: "#d28e05", p: "#e24d8b", q: "#e24d8b", n: "#e24d8b", d: "#8b93a7", u: "#55607a" }
      : { s: "#111827", b: "#257de0", e: "#f47230", a: "#00b894", f: "#f2a600", p: "#ee7fac", q: "#ee7fac", n: "#ee7fac", d: "#8b93a7", u: "#c3c9d6" };
  }
  var RAMP = ["#cce3fd", "#b6d5f8", "#9dc8f7", "#84b9f3", "#6aabf1", "#519ced", "#338ced", "#257de0", "#2370cd", "#1b64be", "#1757ac", "#0f4a96", "#0e3d7e"];
  function ramp(f, dark) { f = Math.max(0, Math.min(1, f)); if (dark) f = 1 - f; return RAMP[Math.round(f * (RAMP.length - 1))]; }
  function chip(c, t) { return '<span style="display:inline-flex;align-items:center;gap:5px;margin:0 12px 4px 0;white-space:nowrap"><i style="width:10px;height:10px;border-radius:3px;background:' + c + ';border:1px solid var(--line)"></i>' + t + "</span>"; }
  function cell(k, v) { return "<div><small>" + k + "</small><b style='font-size:14px'>" + v + "</b></div>"; }
  var MAGIC = [2, 8, 20, 28, 50, 82, 126];

  /* ---------- Bảng nuclide ---------- */
  W.nucmap = function (el, props) {
    var VIEW = { all: [0, 119, 0, 180], a: [0, 21, 0, 33], b: [18, 51, 15, 86], c: [48, 83, 44, 138], d: [78, 119, 92, 180] };
    var view = props.view || "all", by = props.by || "m", cur = get(props.Z || 26, props.A || 56);
    el.appendChild(h("div.wt", { html: LT("🗺️ Bảng nuclide <small>(" + LIST.length + " hạt nhân đã quan sát được)</small>", "🗺️ Chart of nuclides <small>(" + LIST.length + " observed nuclei)</small>") }));
    el.appendChild(ui.seg([["all", LT("Toàn cảnh", "All")], ["a", "Z ≤ 20"], ["b", "20–50"], ["c", "50–82"], ["d", "≥ 80"]], view, function (v) { view = v; draw(); }));
    var s2 = ui.seg([["m", LT("Kiểu phân rã", "Decay mode")], ["t", LT("Bán rã", "Half-life")], ["be", LT("Năng lượng LK", "Binding")]], by, function (v) { by = v; draw(); }); s2.style.marginTop = "6px"; el.appendChild(s2);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.8, maxH: 420 }), leg = h("div.hint"), ro = h("div.readout"), ctr = h("div.row");
    el.appendChild(leg); el.appendChild(ro);
    [["Z − 1", -1, 0], ["Z + 1", 1, 0], ["N − 1", 0, -1], ["N + 1", 0, 1]].forEach(function (b) {
      ctr.appendChild(ui.btn(b[0], function () { var o = get(cur.Z + b[1], cur.A + b[1] + b[2]); if (o) { cur = o; fitView(); draw(); } else ui.toast(LT("Chưa ai quan sát được hạt nhân ở ô đó", "No nucleus has been observed there")); }, "sm"));
    });
    el.appendChild(ctr);
    el.appendChild(h("p.hint", { html: LT("Chạm vào một ô để xem hạt nhân đó. Trục ngang: số neutron N; trục dọc: số proton Z. Đường mảnh là các số ma thuật.", "Tap a cell to inspect that nucleus. Horizontal: neutron number N; vertical: proton number Z. Thin lines mark the magic numbers.") }));
    function fitView() { var v = VIEW[view]; if (cur.Z < v[0] || cur.Z >= v[1] || cur.N < v[2] || cur.N >= v[3]) view = "all"; }
    var G;
    function geo() {
      var v = VIEW[view], L = 26, Bt = 20, cs = Math.min((C.w - L - 4) / (v[3] - v[2]), (C.h - Bt - 4) / (v[1] - v[0]));
      return { v: v, cs: cs, x0: L, y0: C.h - Bt, X: function (N) { return L + (N - v[2]) * cs; }, Y: function (Z) { return C.h - Bt - (Z - v[0] + 1) * cs; } };
    }
    function draw() {
      var th = ui.theme(), P = pal(th), ctx = C.ctx; G = geo(); var v = G.v, cs = G.cs;
      ctx.clearRect(0, 0, C.w, C.h);
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.fillStyle = th.muted; ctx.font = "10px system-ui";
      MAGIC.forEach(function (m) {
        var x = G.X(m) + cs / 2, y = G.Y(m) + cs / 2;
        if (m >= v[2] && m < v[3]) { ctx.beginPath(); ctx.moveTo(x, 4); ctx.lineTo(x, G.y0); ctx.stroke(); ctx.textAlign = "center"; if (!(view === "all" && m === 2)) ctx.fillText(m, x, C.h - 7); }
        if (m >= v[0] && m < v[1] && m < 120) { ctx.beginPath(); ctx.moveTo(G.x0, y); ctx.lineTo(C.w - 4, y); ctx.stroke(); ctx.textAlign = "right"; if (!(view === "all" && m === 2)) ctx.fillText(m, G.x0 - 4, y + 3); }
      });
      ctx.textAlign = "left"; ctx.fillText("Z ↑", 2, 12); ctx.textAlign = "right"; ctx.fillText("N →", C.w - 4, G.y0 - 4);
      var gap = cs > 6 ? 1 : 0;
      LIST.forEach(function (o) {
        if (o.Z < v[0] || o.Z >= v[1] || o.N < v[2] || o.N >= v[3]) return;
        ctx.fillStyle = by === "m" ? P[o.m] : o.m === "s" ? P.s : by === "be" ? ramp((o.be - 5) / 3.8, th.dark) : o.lt == null ? P.u : ramp((o.lt + 9) / 27, th.dark);
        if (by === "be" && o.m === "s") ctx.fillStyle = ramp((o.be - 5) / 3.8, th.dark);
        ctx.fillRect(G.X(o.N), G.Y(o.Z), Math.max(cs - gap, 1), Math.max(cs - gap, 1));
        if (cs > 15 && o.m === "s") { ctx.fillStyle = th.dark ? "#000" : "#fff"; if (by !== "be") { ctx.font = "600 " + Math.round(cs * 0.5) + "px system-ui"; ctx.textAlign = "center"; ctx.fillText(sym(o.Z), G.X(o.N) + cs / 2, G.Y(o.Z) + cs * 0.68); } }
      });
      ctx.strokeStyle = th.card; ctx.lineWidth = 4; var r = Math.max(cs, 7), cx = G.X(cur.N) + cs / 2, cy = G.Y(cur.Z) + cs / 2;
      ctx.strokeRect(cx - r / 2 - 2, cy - r / 2 - 2, r + 4, r + 4); ctx.strokeStyle = th.text; ctx.lineWidth = 2; ctx.strokeRect(cx - r / 2 - 2, cy - r / 2 - 2, r + 4, r + 4);
      leg.innerHTML = by === "m"
        ? chip(P.s, LT("bền", "stable")) + chip(P.b, "β⁻") + chip(P.e, LT("β⁺ / bắt e⁻", "β⁺ / EC")) + chip(P.a, "α") + chip(P.f, LT("tự phân hạch", "spont. fission")) + chip(P.p, LT("phát p hoặc n", "p or n emission")) + chip(P.d, LT("hai beta", "double beta")) + chip(P.u, LT("chưa rõ", "unknown"))
        : by === "t" ? chip(ramp(0, th.dark), "≤ 1 ns") + chip(ramp(9 / 27, th.dark), "1 s") + chip(ramp(16.5 / 27, th.dark), LT("1 năm", "1 yr")) + chip(ramp(1, th.dark), LT("≥ 30 tỉ năm", "≥ 30 Gyr")) + chip(P.s, LT("bền", "stable"))
          : chip(ramp(0, th.dark), LT("≤ 5 MeV mỗi nucleon", "≤ 5 MeV per nucleon")) + chip(ramp(0.5, th.dark), dec("6.9")) + chip(ramp(1, th.dark), dec("8.8") + " MeV");
      ro.innerHTML = cell(LT("Hạt nhân", "Nucleus"), name(cur.Z, cur.A)) + cell(LT("Z proton · N neutron", "Z protons · N neutrons"), cur.Z + " · " + cur.N) + cell("T½", fmtT(cur)) +
        cell(LT("Phân rã chính", "Main decay"), MODE[cur.m]) + cell(LT("E liên kết / nucleon", "Binding / nucleon"), dec(cur.be.toFixed(2)) + " MeV") + cell(LT("Tìm ra năm", "Discovered"), cur.y);
    }
    C.cv.addEventListener("click", function (e) {
      var r = C.cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, best = null, bd = 1e9;
      LIST.forEach(function (o) {
        if (o.Z < G.v[0] || o.Z >= G.v[1] || o.N < G.v[2] || o.N >= G.v[3]) return;
        var dx = G.X(o.N) + G.cs / 2 - px, dy = G.Y(o.Z) + G.cs / 2 - py, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = o; }
      });
      if (best && bd < 900) { cur = best; draw(); }
    });
    C.onresize = draw; draw();
  };

  /* ---------- Công thức khối lượng bán thực nghiệm (giọt chất lỏng) ---------- */
  function terms(Z, A) {
    var N = A - Z, t = { v: 15.75 * A, s: -17.8 * Math.pow(A, 2 / 3), c: -0.711 * Z * (Z - 1) / Math.pow(A, 1 / 3), a: -23.7 * (N - Z) * (N - Z) / A, p: 0 };
    t.p = (Z % 2 === 0 && N % 2 === 0 ? 1 : Z % 2 && N % 2 ? -1 : 0) * 11.18 / Math.sqrt(A);
    t.sum = t.v + t.s + t.c + t.a + t.p; return t;
  }

  /* ---------- Đường năng lượng liên kết ---------- */
  W.bind = function (el, props) {
    var best = []; LIST.forEach(function (o) { if (!best[o.A] || o.be > best[o.A].be) best[o.A] = o; });
    var A = props.A || 56, MX = 270;
    el.appendChild(h("div.wt", { html: LT("⛰️ Năng lượng liên kết của mỗi nucleon", "⛰️ Binding energy per nucleon") }));
    var cw = h("div"); el.appendChild(cw); var C = ui.canvas(cw, { aspect: 0.62, maxH: 320 });
    var ro = h("div.readout"); el.appendChild(ro);
    var sl = ui.slider(LT("Số khối A", "Mass number A"), 2, MX, 1, A, function (x) { A = x; draw(); }); el.appendChild(sl);
    el.appendChild(h("p.hint", { html: LT("Đường liền: hạt nhân bền nhất đo được ở mỗi số khối. Đường đứt: công thức giọt chất lỏng. Chạm vào đồ thị để chọn.", "Solid: the most tightly bound measured nucleus at each mass number. Dashed: the liquid-drop formula. Tap the plot to select.") }));
    var L = 30, R = 8, Tp = 12, Bt = 22;
    function X(a) { return L + (C.w - L - R) * a / MX; } function Y(e) { return C.h - Bt - (C.h - Bt - Tp) * e / 9.2; }
    function draw() {
      var th = ui.theme(), ctx = C.ctx, i; ctx.clearRect(0, 0, C.w, C.h); ctx.font = "10px system-ui"; ctx.lineWidth = 1; ctx.strokeStyle = th.line; ctx.fillStyle = th.muted;
      for (i = 0; i <= 8; i += 2) { ctx.beginPath(); ctx.moveTo(L, Y(i)); ctx.lineTo(C.w - R, Y(i)); ctx.stroke(); ctx.textAlign = "right"; ctx.fillText(i, L - 5, Y(i) + 3); }
      ctx.textAlign = "center"; for (i = 50; i <= 250; i += 50) ctx.fillText(i, X(i), C.h - 8);
      ctx.textAlign = "left"; ctx.fillText("MeV", 2, 9); ctx.textAlign = "right"; ctx.fillText("A →", C.w - R, C.h - Bt - 5);
      ctx.strokeStyle = th.muted; ctx.setLineDash([4, 4]); ctx.beginPath(); var st = 0;
      for (i = 12; i <= MX; i++) if (best[i]) { var y = Y(terms(best[i].Z, i).sum / i); if (st) ctx.lineTo(X(i), y); else ctx.moveTo(X(i), y); st = 1; } ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = th.accent; ctx.lineWidth = 2; ctx.beginPath(); st = 0;
      for (i = 2; i <= MX; i++) if (best[i]) { if (st) ctx.lineTo(X(i), Y(best[i].be)); else ctx.moveTo(X(i), Y(best[i].be)); st = 1; } ctx.stroke();
      ctx.fillStyle = th.text; ctx.textAlign = "left"; ctx.font = "600 11px system-ui";
      ctx.fillText("⁴He", X(16), Y(6.7)); ctx.textAlign = "center"; ctx.fillText(LT("Fe–Ni: đỉnh", "Fe–Ni: peak"), X(66), Y(8.8) - 6);
      ctx.fillText(LT("nhiệt hạch →", "fusion →"), X(48), Y(4.6)); ctx.fillText(LT("← phân hạch", "← fission"), X(205), Y(6.2));
      var o = best[A];
      if (o) { ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(A), Tp); ctx.lineTo(X(A), C.h - Bt); ctx.stroke(); ctx.fillStyle = th.card; ctx.beginPath(); ctx.arc(X(A), Y(o.be), 7, 0, 7); ctx.fill(); ctx.fillStyle = th.accent; ctx.beginPath(); ctx.arc(X(A), Y(o.be), 5, 0, 7); ctx.fill(); }
      ro.innerHTML = o ? cell(LT("Liên kết chặt nhất ở A = ", "Most bound at A = ") + A, name(o.Z, A)) + cell(LT("Mỗi nucleon", "Per nucleon"), dec(o.be.toFixed(3)) + " MeV") + cell(LT("Cả hạt nhân", "Whole nucleus"), dec((o.be * A).toFixed(1)) + " MeV") +
        cell(LT("Khối lượng hụt", "Mass defect"), dec((o.be * A / 931.494).toFixed(4)) + " u") : cell("A = " + A, LT("không có hạt nhân nào", "no such nucleus"));
    }
    C.cv.addEventListener("click", function (e) { var r = C.cv.getBoundingClientRect(); A = Math.max(2, Math.min(MX, Math.round((e.clientX - r.left - L) / (C.w - L - R) * MX))); sl.set(A); draw(); });
    C.onresize = draw; draw();
  };

  W.semf = function (el, props) {
    var Z = props.Z || 26, N = props.N || 30;
    el.appendChild(h("div.wt", { html: LT("💧 Hạt nhân như một giọt chất lỏng <small>(5 số hạng)</small>", "💧 The nucleus as a liquid drop <small>(5 terms)</small>") }));
    var box = h("div"), ro = h("div.readout"); el.appendChild(box); el.appendChild(ro);
    el.appendChild(ui.slider(LT("Proton Z", "Protons Z"), 2, 110, 1, Z, function (x) { Z = x; draw(); }));
    el.appendChild(ui.slider(LT("Neutron N", "Neutrons N"), 2, 170, 1, N, function (x) { N = x; draw(); }));
    el.appendChild(h("p.hint", { html: LT("Mỗi thanh là phần đóng góp tính trên một nucleon (MeV): sang phải làm hạt nhân bền hơn, sang trái làm kém bền đi.", "Each bar is the contribution per nucleon (MeV): to the right binds the nucleus, to the left loosens it.") }));
    var ROW = [["v", LT("Thể tích", "Volume")], ["s", LT("Bề mặt", "Surface")], ["c", LT("Lực đẩy điện", "Coulomb")], ["a", LT("Mất cân đối N – Z", "Asymmetry")], ["p", LT("Ghép cặp", "Pairing")]];
    function draw() {
      var A = Z + N, t = terms(Z, A), th = ui.theme(), pos = th.dark ? "#338ced" : "#257de0", neg = th.dark ? "#e76624" : "#f47230";
      box.innerHTML = ROW.map(function (r) {
        var x = t[r[0]] / A, w = Math.min(50, Math.abs(x) / 16 * 50);
        return '<div style="display:grid;grid-template-columns:104px 1fr 58px;gap:8px;align-items:center;font-size:12.5px;margin:7px 0"><span>' + r[1] + '</span><span style="position:relative;height:14px;background:var(--card2);border-radius:4px;overflow:hidden"><i style="position:absolute;top:0;bottom:0;width:' + w + "%;" + (x >= 0 ? "left:50%;background:" + pos : "right:50%;background:" + neg) + '"></i></span><span style="text-align:right;font-variant-numeric:tabular-nums">' + (x > 0 ? "+" : "") + dec(minus(x.toFixed(2))) + "</span></div>";
      }).join("");
      var o = get(Z, A);
      ro.innerHTML = cell(LT("Hạt nhân", "Nucleus"), name(Z, A)) + cell(LT("Công thức", "Formula"), dec(minus((t.sum / A).toFixed(2))) + " MeV") + cell(LT("Đo được", "Measured"), o ? dec(o.be.toFixed(2)) + " MeV" : LT("chưa quan sát được", "never observed")) + cell("T½", o ? fmtT(o) : "—");
    }
    draw();
  };

  /* ---------- Mẫu vỏ ---------- */
  var LEV = [["1s½", 2, 1], ["1p3⁄2", 4, 2], ["1p½", 2, 2], ["1d5⁄2", 6, 3], ["2s½", 2, 3], ["1d3⁄2", 4, 3], ["1f7⁄2", 8, 4], ["2p3⁄2", 4, 5], ["1f5⁄2", 6, 5], ["2p½", 2, 5], ["1g9⁄2", 10, 5],
    ["1g7⁄2", 8, 6], ["2d5⁄2", 6, 6], ["2d3⁄2", 4, 6], ["3s½", 2, 6], ["1h11⁄2", 12, 6], ["1h9⁄2", 10, 7], ["2f7⁄2", 8, 7], ["2f5⁄2", 6, 7], ["3p3⁄2", 4, 7], ["3p½", 2, 7], ["1i13⁄2", 14, 7]];
  W.shellfill = function (el, props) {
    var n = props.n || 20;
    el.appendChild(h("div.wt", { html: LT("🧅 Xếp nucleon vào các vỏ", "🧅 Filling the nuclear shells") }));
    var box = h("div"), ro = h("div.readout");
    el.appendChild(ui.slider(LT("Số proton (hoặc neutron)", "Number of protons (or neutrons)"), 1, 126, 1, n, function (x) { n = x; draw(); }));
    el.appendChild(ro); el.appendChild(box);
    el.appendChild(h("p.hint", { html: LT("Mỗi chấm là một chỗ cho một nucleon. Đầy hết một vỏ thì số nucleon là <b>số ma thuật</b>. Thứ tự các mức trong cùng một vỏ có thể đổi chỗ tuỳ hạt nhân.", "Each dot is a place for one nucleon. When a whole shell is full, the count is a <b>magic number</b>. The order of levels inside one shell can vary from nucleus to nucleus.") }));
    function draw() {
      var left = n, tot = 0, html = "", sh = 0;
      LEV.forEach(function (l, i) {
        if (l[2] !== sh) { sh = l[2]; html += (html ? "</div>" : "") + '<div style="border:1px solid var(--line);border-radius:10px;padding:5px 8px;margin:6px 0">'; }
        var f = Math.min(left, l[1]); left -= f; tot += l[1]; var d = "";
        for (var k = 0; k < l[1]; k++) d += '<i style="display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 3px 0 0;background:' + (k < f ? "var(--accent)" : "var(--line)") + '"></i>';
        html += '<div style="display:grid;grid-template-columns:52px 1fr 34px;align-items:center;font-size:12.5px;line-height:1.7"><span>' + l[0] + "</span><span>" + d + '</span><b style="text-align:right">' + (!LEV[i + 1] || LEV[i + 1][2] !== sh ? tot : "") + "</b></div>";
      });
      box.innerHTML = html + "</div>";
      var mg = MAGIC.indexOf(n) >= 0, nx = MAGIC.filter(function (m) { return m > n; })[0];
      ro.innerHTML = cell(LT("Số nucleon", "Nucleons"), n) + cell(LT("Trạng thái", "Status"), mg ? LT("✨ số ma thuật – vỏ đầy", "✨ magic – full shell") : LT("vỏ còn dở dang", "open shell")) + (nx ? cell(LT("Còn thiếu để đầy vỏ", "Needed to fill the shell"), mg ? 0 : nx - n) : "");
    }
    draw();
  };

  /* ---------- Chuỗi phân rã: đi theo kiểu phân rã chính trong dữ liệu ---------- */
  W.chain = function (el, props) {
    var ST = [[92, 238], [92, 235], [90, 232], [93, 237], [88, 226], [86, 222], [55, 137], [38, 90], [94, 239], [95, 241], [118, 294], [115, 288]], cur = props.i || 0;
    el.appendChild(h("div.wt", { html: LT("⛓️ Chuỗi phân rã", "⛓️ Decay chains") }));
    el.appendChild(ui.select(ST.map(function (s, i) { return [i, LT("Bắt đầu từ ", "Start from ") + name(s[0], s[1])]; }), cur, function (v) { cur = +v; draw(); }));
    var ro = h("div.readout"), box = h("div", { style: { maxHeight: "380px", overflowY: "auto" } }); el.appendChild(ro); el.appendChild(box);
    el.appendChild(h("p.hint", { html: LT("Mỗi bước đi theo kiểu phân rã hay gặp nhất; vài hạt nhân còn có nhánh phụ ít gặp hơn.", "Each step follows the most common decay; some nuclei also have rarer side branches.") }));
    function draw() {
      var Z = ST[cur][0], A = ST[cur][1], o, na = 0, nb = 0, rows = [], g = 0;
      while ((o = get(Z, A)) && g++ < 40) {
        rows.push(o);
        if (o.m === "a") { Z -= 2; A -= 4; na++; } else if (o.m === "b") { Z++; nb++; } else if (o.m === "e") { Z--; nb++; } else break;
      }
      var end = rows[rows.length - 1];
      ro.innerHTML = cell(LT("Số lần α", "α decays"), na) + cell(LT("Số lần β", "β decays"), nb) + cell(LT("Kết thúc ở", "Ends at"), name(end.Z, end.A) + (end.m === "s" ? LT(" (bền)", " (stable)") : ""));
      box.innerHTML = rows.map(function (r) {
        return '<div style="display:grid;grid-template-columns:62px 1fr auto;gap:8px;align-items:center;padding:6px 2px;border-bottom:1px solid var(--line);font-size:13.5px"><b>' + name(r.Z, r.A) + "</b><span>" + (r.m === "s" ? LT("bền", "stable") : "T½ = " + fmtT(r)) + '</span><span style="color:var(--muted)">' + (r.m === "s" ? "■" : MODE[r.m] + " ↓") + "</span></div>";
      }).join("");
      box.scrollTop = 0;
    }
    draw();
  };

  /* ---------- Geiger–Nuttall: năng lượng α và chu kì bán rã ---------- */
  W.geiger = function (el, props) {
    var PTS = LIST.filter(function (o) { return o.m === "a" && o.Z >= 84 && o.Z <= 98 && o.Z % 2 === 0 && o.N % 2 === 0 && o.N > 126 && o.lt != null && B(o.Z - 2, o.A - 4) != null; })
      .map(function (o) { return { o: o, q: B(o.Z - 2, o.A - 4) + B(2, 4) - B(o.Z, o.A) }; });
    var Zs = PTS.map(function (p) { return p.o.Z; }).filter(function (z, i, a) { return a.indexOf(z) === i; }).sort(function (a, b) { return a - b; }), cur = props.Z || 92, sel = null;
    el.appendChild(h("div.wt", { html: LT("🚇 α càng nhiều năng lượng, hạt nhân càng chóng rã", "🚇 The more energetic the α, the faster the decay") }));
    el.appendChild(ui.seg(Zs.map(function (z) { return [z, sym(z)]; }), cur, function (z) { cur = +z; sel = null; draw(); }));
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw); var C = ui.canvas(cw, { aspect: 0.75, maxH: 340 }), ro = h("div.readout"); el.appendChild(ro);
    el.appendChild(h("p.hint", { html: LT("Trục ngang: năng lượng phân rã Q (MeV). Trục dọc: chu kì bán rã, mỗi vạch gấp 100 000 lần. Chạm vào một chấm để xem.", "Horizontal: decay energy Q (MeV). Vertical: half-life, each line is a factor of 100,000. Tap a dot to inspect.") }));
    var L = 44, R = 10, Tp = 10, Bt = 22;
    function X(q) { return L + (C.w - L - R) * (q - 3.8) / 6; } function Y(l) { return C.h - Bt - (C.h - Bt - Tp) * (l + 8) / 27; }
    function draw() {
      var th = ui.theme(), ctx = C.ctx, i; ctx.clearRect(0, 0, C.w, C.h); ctx.font = "10px system-ui"; ctx.lineWidth = 1; ctx.strokeStyle = th.line; ctx.fillStyle = th.muted;
      for (i = -5; i <= 15; i += 5) { ctx.beginPath(); ctx.moveTo(L, Y(i)); ctx.lineTo(C.w - R, Y(i)); ctx.stroke(); ctx.textAlign = "right"; ctx.fillText(i ? "10" + ui.sup(String(i)) + " s" : "1 s", L - 5, Y(i) + 3); }
      ctx.textAlign = "center"; for (i = 4; i <= 9; i++) ctx.fillText(i, X(i), C.h - 8);
      ctx.textAlign = "left"; ctx.fillText("Q, MeV", 2, C.h - 8);
      var on = PTS.filter(function (p) { return p.o.Z === cur; }).sort(function (a, b) { return a.q - b.q; });
      PTS.forEach(function (p) { if (p.o.Z === cur) return; ctx.fillStyle = th.muted; ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(X(p.q), Y(p.o.lt), 3, 0, 7); ctx.fill(); ctx.globalAlpha = 1; });
      ctx.strokeStyle = th.accent; ctx.lineWidth = 2; ctx.beginPath(); on.forEach(function (p, i) { if (i) ctx.lineTo(X(p.q), Y(p.o.lt)); else ctx.moveTo(X(p.q), Y(p.o.lt)); }); ctx.stroke();
      if (!sel || sel.o.Z !== cur) sel = on[0];
      on.forEach(function (p) { ctx.fillStyle = th.card; ctx.beginPath(); ctx.arc(X(p.q), Y(p.o.lt), p === sel ? 9 : 6, 0, 7); ctx.fill(); ctx.fillStyle = th.accent; ctx.beginPath(); ctx.arc(X(p.q), Y(p.o.lt), p === sel ? 7 : 4, 0, 7); ctx.fill(); });
      ro.innerHTML = sel ? cell(LT("Hạt nhân", "Nucleus"), name(sel.o.Z, sel.o.A)) + cell("Q", dec(sel.q.toFixed(2)) + " MeV") + cell("T½", fmtT(sel.o)) : "";
    }
    C.cv.addEventListener("click", function (e) { var r = C.cv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, bd = 1e9; PTS.forEach(function (p) { if (p.o.Z !== cur) return; var d = Math.hypot(X(p.q) - px, Y(p.o.lt) - py); if (d < bd) { bd = d; sel = p; } }); draw(); });
    C.onresize = draw; draw();
  };

  /* ---------- Năng lượng phản ứng hạt nhân, tính từ khối lượng đo được ---------- */
  var RX = [
    [LT("D + T → ⁴He + n (lò nhiệt hạch)", "D + T → ⁴He + n (fusion reactors)"), [[1, 2], [1, 3]], [[2, 4], [0, 1]]],
    ["D + D → ³He + n", [[1, 2], [1, 2]], [[2, 3], [0, 1]]], ["D + D → ³H + p", [[1, 2], [1, 2]], [[1, 3], [1, 1]]],
    ["D + ³He → ⁴He + p", [[1, 2], [2, 3]], [[2, 4], [1, 1]]], ["p + ¹¹B → 3 ⁴He", [[1, 1], [5, 11]], [[2, 4], [2, 4], [2, 4]]],
    [LT("4 ¹H → ⁴He (tổng cộng trong Mặt Trời)", "4 ¹H → ⁴He (overall, in the Sun)"), [[1, 1], [1, 1], [1, 1], [1, 1]], [[2, 4]]],
    [LT("3 ⁴He → ¹²C (ba alpha)", "3 ⁴He → ¹²C (triple alpha)"), [[2, 4], [2, 4], [2, 4]], [[6, 12]]],
    [LT("²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n (phân hạch)", "²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n (fission)"), [[92, 235], [0, 1]], [[56, 141], [36, 92], [0, 1], [0, 1], [0, 1]]],
    [LT("p + ⁷Li → 2 ⁴He (Cockcroft – Walton 1932)", "p + ⁷Li → 2 ⁴He (Cockcroft – Walton 1932)"), [[1, 1], [3, 7]], [[2, 4], [2, 4]]],
    [LT("⁴He + ¹⁴N → ¹⁷O + p (Rutherford)", "⁴He + ¹⁴N → ¹⁷O + p (Rutherford)"), [[2, 4], [7, 14]], [[8, 17], [1, 1]]],
    [LT("⁴He + ⁹Be → ¹²C + n (Chadwick 1932)", "⁴He + ⁹Be → ¹²C + n (Chadwick 1932)"), [[2, 4], [4, 9]], [[6, 12], [0, 1]]],
    [LT("²³⁸U → ²³⁴Th + ⁴He (phóng xạ α)", "²³⁸U → ²³⁴Th + ⁴He (α decay)"), [[92, 238]], [[90, 234], [2, 4]]],
    [LT("⁵⁶Fe → 13 ⁴He + 4n (xé hạt nhân sắt)", "⁵⁶Fe → 13 ⁴He + 4n (tearing iron apart)"), [[26, 56]], [[2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [2, 4], [0, 1], [0, 1], [0, 1], [0, 1]]]
  ];
  // Khi tổng Z hai vế khác nhau (4 ¹H → ⁴He kèm 2 e⁺), cộng thêm hiệu khối lượng n – H cho mỗi proton đã đổi thành neutron
  function Q(r) {
    function sum(a) { return a.reduce(function (s, x) { return s + B(x[0], x[1]); }, 0); } function zz(a) { return a.reduce(function (s, x) { return s + x[0]; }, 0); }
    return sum(r[2]) - sum(r[1]) - (zz(r[1]) - zz(r[2])) * 0.78235;
  }
  W.qval = function (el, props) {
    var i = props.i || 0;
    el.appendChild(h("div.wt", { html: LT("⚖️ Phản ứng toả hay thu bao nhiêu năng lượng?", "⚖️ How much energy does a reaction release?") }));
    el.appendChild(ui.select(RX.map(function (r, k) { return [k, r[0]]; }), i, function (v) { i = +v; draw(); }));
    var ro = h("div.readout"), p = h("p.hint"); el.appendChild(ro); el.appendChild(p);
    function draw() {
      var r = RX[i], q = Q(r), A = r[1].reduce(function (s, x) { return s + x[1]; }, 0), J = Math.abs(q) * 1.602176634e-13, perKg = J * 6.02214076e23 / (A * 1e-3);
      ro.innerHTML = cell(q > 0 ? LT("Toả ra", "Released") : LT("Phải cấp vào", "Must be supplied"), dec(Math.abs(q).toFixed(2)) + " MeV") + cell(LT("Mỗi nucleon", "Per nucleon"), dec((Math.abs(q) / A).toFixed(2)) + " MeV") + cell(LT("Khối lượng biến đổi", "Mass converted"), dec((Math.abs(q) / 931.494 / A * 100).toFixed(3)) + " %");
      p.innerHTML = q > 0 ? LT("Một kilôgam chất tham gia cho khoảng <b>", "One kilogram of reactants gives about <b>") + ui.sci(perKg, 2) + LT(" J</b> – bằng đốt chừng ", " J</b> – like burning roughly ") + ui.sci(perKg / 2.9e7 / 1000, 2) + LT(" tấn than. Tính từ khối lượng hạt nhân đo được.", " tonnes of coal. Computed from measured nuclear masses.")
        : LT("Phản ứng thu năng lượng: hạt bay vào phải đủ nhanh thì mới xảy ra. Tính từ khối lượng hạt nhân đo được.", "This reaction absorbs energy: the incoming particle must be fast enough. Computed from measured nuclear masses.");
    }
    draw();
  };
  Chem.NUC.Q = function (i) { return Q(RX[i]); };

  /* ---------- Thế tương tác giữa hai nucleon (Reid 1968, trạng thái ¹S₀) ---------- */
  function reid(r) { var x = 0.7 * r; return (-10.463 * Math.exp(-x) - 1650.6 * Math.exp(-4 * x) + 6484.2 * Math.exp(-7 * x)) / x; }
  W.npot = function (el, props) {
    var r0 = props.r || 1;
    el.appendChild(h("div.wt", { html: LT("🧲 Hai nucleon kéo hay đẩy nhau?", "🧲 Do two nucleons pull or push?") }));
    var cw = h("div"); el.appendChild(cw); var C = ui.canvas(cw, { aspect: 0.62, maxH: 300 }), ro = h("div.readout"); el.appendChild(ro);
    el.appendChild(ui.slider(LT("Khoảng cách (fm)", "Distance (fm)"), 0.5, 4, 0.05, r0, function (x) { r0 = x; draw(); }, function (x) { return dec(x.toFixed(2)) + " fm"; }));
    el.appendChild(h("p.hint", { html: LT("Đường liền: thế hạt nhân theo mô hình Reid (1968) cho hai nucleon có spin ngược nhau. Đường đứt: lực đẩy điện giữa hai proton. Dưới vạch 0 là hút.", "Solid: nuclear potential from the Reid model (1968) for two nucleons with opposite spins. Dashed: electric repulsion between two protons. Below zero means attraction.") }));
    var L = 36, R = 8, Tp = 10, Bt = 22;
    function X(r) { return L + (C.w - L - R) * r / 4; } function Y(v) { return Tp + (C.h - Bt - Tp) * (150 - Math.min(150, v)) / 280; }
    function draw() {
      var th = ui.theme(), ctx = C.ctx, r; ctx.clearRect(0, 0, C.w, C.h); ctx.font = "10px system-ui"; ctx.lineWidth = 1; ctx.fillStyle = th.muted; ctx.textAlign = "right";
      [100, 0, -100].forEach(function (v) { ctx.strokeStyle = v ? th.line : th.muted; ctx.beginPath(); ctx.moveTo(L, Y(v)); ctx.lineTo(C.w - R, Y(v)); ctx.stroke(); ctx.fillText(minus(v), L - 5, Y(v) + 3); });
      ctx.textAlign = "left"; ctx.fillText("MeV", 2, 9); ctx.textAlign = "center"; for (r = 1; r <= 3; r++) ctx.fillText(r + " fm", X(r), C.h - 7);
      ctx.strokeStyle = th.muted; ctx.setLineDash([4, 4]); ctx.beginPath(); for (r = 0.3; r <= 4; r += 0.05) { if (r > 0.3) ctx.lineTo(X(r), Y(1.44 / r)); else ctx.moveTo(X(r), Y(1.44 / r)); } ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = th.accent; ctx.lineWidth = 2; ctx.beginPath(); var st = 0; for (r = 0.5; r <= 4; r += 0.02) { var v = reid(r); if (v > 150) continue; if (st) ctx.lineTo(X(r), Y(v)); else ctx.moveTo(X(r), Y(v)); st = 1; } ctx.stroke();
      ctx.fillStyle = th.text; ctx.font = "600 11px system-ui"; ctx.textAlign = "left"; ctx.fillText(LT("lõi cứng: đẩy", "hard core: repels"), X(0.62) + 14, Y(120)); ctx.fillText(LT("vùng hút", "attraction"), X(1.35), Y(-75)); ctx.fillText(LT("gần như không còn lực", "almost no force"), X(2.3), Y(22));
      var V = reid(r0), y = Y(V); ctx.fillStyle = th.card; ctx.beginPath(); ctx.arc(X(r0), y, 8, 0, 7); ctx.fill(); ctx.fillStyle = th.accent; ctx.beginPath(); ctx.arc(X(r0), y, 6, 0, 7); ctx.fill();
      ro.innerHTML = cell(LT("Thế hạt nhân", "Nuclear potential"), (V > 0 ? "+" : "") + dec(minus(Math.abs(V) < 10 ? V.toFixed(1) : V.toFixed(0))) + " MeV") + cell(LT("Đẩy điện (p – p)", "Electric (p – p)"), "+" + dec((1.44 / r0).toFixed(1)) + " MeV") +
        cell(LT("Kết quả", "Result"), V > 1 ? LT("đẩy ra", "push apart") : V < -1 ? LT("hút vào", "pull together") : LT("gần như không lực", "almost nothing"));
    }
    C.onresize = draw; draw();
  };
})();
