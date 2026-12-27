/* Widget phản ứng: cân bằng phương trình, khối lượng mol, giản đồ năng lượng,
 * phân bố Maxwell–Boltzmann, mô phỏng va chạm, cân bằng hoá học, năng lượng Gibbs */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;

  /* =============== Cân bằng phương trình (đại số tuyến tính, phân số chính xác) =============== */
  function bgcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { var t = a % b; a = b; b = t; } return a; }
  function F(n, d) { d = d == null ? 1n : d; if (d < 0n) { n = -n; d = -d; } var g = bgcd(n, d) || 1n; return [n / g, d / g]; }
  function fsub(a, b) { return F(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
  function fmul(a, b) { return F(a[0] * b[0], a[1] * b[1]); }
  function fdiv(a, b) { return F(a[0] * b[1], a[1] * b[0]); }

  /** Tách phương trình thành các chất. Trả về {left:[str], right:[str]} */
  Chem.splitEquation = function (s) {
    s = s.replace(/\s*(<=>|<->|⇌|→|⟶|->|=>|=)\s*/, " → ");
    var sides = s.split(" → ");
    if (sides.length !== 2) throw new Error(LT("Cần đúng một mũi tên (→ hoặc ->) giữa hai vế", "Exactly one arrow (→ or ->) is needed between the two sides"));
    function species(side) {
      if (!side.trim()) return [];
      var protectedS = side.replace(/\^(\d*)([+-])/g, function (_, d, sg) { return "^" + d + (sg === "+" ? "§" : "¤"); });
      return protectedS.split("+").map(function (x) {
        x = x.trim().replace(/§/g, "+").replace(/¤/g, "-");
        if (!x) throw new Error(LT("Thiếu chất trước hoặc sau dấu cộng", "Missing substance before or after a plus sign"));
        var coeff = x.match(/^\d+/);
        if (coeff && (!Number.isSafeInteger(+coeff[0]) || +coeff[0] < 1)) throw new Error(LT("Hệ số phải là số nguyên dương", "Coefficient must be a positive integer"));
        return x.replace(/^\d+\s*/, "").replace(/\((s|l|g|aq|r|k|dd)\)$/i, "").trim();
      });
    }
    return { left: species(sides[0]), right: species(sides[1]) };
  };

  /** Cân bằng. Trả về {left:[{f,c}], right:[...], coeffs, multi} hoặc ném lỗi */
  Chem.balance = function (eq) {
    var sp = Chem.splitEquation(eq);
    if (!sp.left.length || !sp.right.length) throw new Error(LT("Mỗi vế cần ít nhất một chất", "Each side needs at least one substance"));
    var all = sp.left.concat(sp.right), parsed = all.map(function (f) { return ui.parseFormula(f); });
    var els = {};
    parsed.forEach(function (p) { for (var k in p.counts) els[k] = 1; });
    var rows = Object.keys(els);
    var hasCharge = parsed.some(function (p) { return p.charge; });
    var A = rows.map(function (e) { return parsed.map(function (p, j) { var v = p.counts[e] || 0; return F(BigInt(j < sp.left.length ? v : -v)); }); });
    if (hasCharge) A.push(parsed.map(function (p, j) { return F(BigInt(j < sp.left.length ? p.charge : -p.charge)); }));
    // kiểm tra nguyên tố chỉ ở một vế
    rows.forEach(function (e) {
      var l = sp.left.some(function (_, j) { return parsed[j].counts[e]; }), r = sp.right.some(function (_, j) { return parsed[j + sp.left.length].counts[e]; });
      if (!l || !r) throw new Error(LT('Nguyên tố "', "Element \"") + e + LT('" chỉ xuất hiện ở một vế – phương trình không thể cân bằng', "\" appears on one side only – the equation cannot be balanced"));
    });
    var m = A.length, n = all.length, piv = [], r = 0;
    for (var c = 0; c < n && r < m; c++) {
      var p = -1;
      for (var i = r; i < m; i++) if (A[i][c][0] !== 0n) { p = i; break; }
      if (p < 0) continue;
      var tmp = A[r]; A[r] = A[p]; A[p] = tmp;
      var pv = A[r][c];
      for (var j = 0; j < n; j++) A[r][j] = fdiv(A[r][j], pv);
      for (i = 0; i < m; i++) if (i !== r && A[i][c][0] !== 0n) { var f = A[i][c]; for (j = 0; j < n; j++) A[i][j] = fsub(A[i][j], fmul(f, A[r][j])); }
      piv.push(c); r++;
    }
    var free = [];
    for (c = 0; c < n; c++) if (piv.indexOf(c) < 0) free.push(c);
    if (!free.length) throw new Error(LT("Không tồn tại hệ số cân bằng – kiểm tra lại công thức các chất", "No balancing coefficients exist – check the formulas"));
    var x = [];
    free.forEach(function (fc) { x[fc] = F(1n); });
    piv.forEach(function (pc, ri) { var s = F(0n); free.forEach(function (fc) { s = fsub(s, fmul(A[ri][fc], x[fc])); }); x[pc] = s; });
    var L = 1n; x.forEach(function (q) { L = L / bgcd(L, q[1]) * q[1]; });
    var ints = x.map(function (q) { return q[0] * (L / q[1]); });
    var g = 0n; ints.forEach(function (v) { g = bgcd(g, v); });
    ints = ints.map(function (v) { return v / g; });
    if (ints.every(function (v) { return v < 0n; })) ints = ints.map(function (v) { return -v; });
    if (!ints.every(function (v) { return v > 0n; })) throw new Error(LT("Không tìm được bộ hệ số dương – có thể thiếu hoặc thừa chất", "No positive set of coefficients – a substance may be missing or extra"));
    var co = ints.map(Number);
    return {
      left: sp.left.map(function (f, i) { return { f: f, c: co[i], p: parsed[i] }; }),
      right: sp.right.map(function (f, i) { return { f: f, c: co[i + sp.left.length], p: parsed[i + sp.left.length] }; }),
      elements: rows, multi: free.length > 1
    };
  };

  Chem.eqHTML = function (res) {
    function side(arr) { return arr.map(function (s) { return (s.c > 1 ? '<span class="coef">' + s.c + "</span>" : "") + ui.formula(s.f); }).join(" + "); }
    return side(res.left) + " → " + side(res.right);
  };

  W.balancer = function (el, props) {
    el.appendChild(h("div.wt", { html: LT("⚖️ Cân bằng phương trình hoá học", "⚖️ Balance a chemical equation") }));
    var inp = h("input.inp.mono", { value: props.eq || "Fe + O2 -> Fe3O4", placeholder: "VD: Al + O2 -> Al2O3", autocapitalize: "off", autocorrect: "off", spellcheck: false });
    el.appendChild(inp);
    var ex = props.examples || ["H2 + O2 -> H2O", "Al + HCl -> AlCl3 + H2", "C3H8 + O2 -> CO2 + H2O", "Fe2O3 + CO -> Fe + CO2", "KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O", "Cu + HNO3 -> Cu(NO3)2 + NO + H2O", "Ca(OH)2 + H3PO4 -> Ca3(PO4)2 + H2O", "MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O"];
    var chips = h("div.chips");
    ex.forEach(function (e) { chips.appendChild(h("button.chip", { type: "button", text: e.replace(/ -> /, " → "), on: { click: function () { inp.value = e; run(); } } })); });
    var btn = ui.btn(LT("Cân bằng", "Balance"), run, "pri"); btn.style.width = "100%"; btn.style.marginTop = "8px";
    el.appendChild(btn);
    var out = h("div"); el.appendChild(out);
    el.appendChild(h("p.hint", { html: LT("Gõ công thức bình thường: số sau nguyên tố là chỉ số. Ion ghi bằng dấu ^, ví dụ <span class='mono'>Fe^3+</span>, <span class='mono'>SO4^2-</span>.", "Type formulas normally: a number after an element is a subscript. Write ions with ^, e.g. <span class='mono'>Fe^3+</span>, <span class='mono'>SO4^2-</span>.") }));
    el.appendChild(chips);
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") run(); });
    function run() {
      try {
        var r = Chem.balance(inp.value);
        var all = r.left.concat(r.right);
        var tbl = LT('<table class="tbl"><tr><th>Nguyên tố</th><th>Vế trái</th><th>Vế phải</th></tr>', "<table class=\"tbl\"><tr><th>Element</th><th>Left</th><th>Right</th></tr>") + r.elements.map(function (e) {
          var L = r.left.reduce(function (s, x) { return s + x.c * (x.p.counts[e] || 0); }, 0), R = r.right.reduce(function (s, x) { return s + x.c * (x.p.counts[e] || 0); }, 0);
          return "<tr><td><b>" + e + "</b></td><td>" + L + "</td><td>" + R + ' <span class="ok">✓</span></td></tr>';
        }).join("") + "</table>";
        var mass = all.some(function (x) { return x.p.charge; }) ? "" : (function () {
          var ml = r.left.reduce(function (s, x) { return s + x.c * ui.molarMass(x.p.counts); }, 0);
          var mr = r.right.reduce(function (s, x) { return s + x.c * ui.molarMass(x.p.counts); }, 0);
          return LT('<p class="hint">Bảo toàn khối lượng: ', "<p class=\"hint\">Conservation of mass: ") + ui.num(ml, 2) + " g = " + ui.num(mr, 2) + LT(" g (tính theo mol hệ số)</p>", " g (per coefficient mole)</p>");
        })();
        out.innerHTML = '<div class="result mono">' + Chem.eqHTML(r) + "</div>" + (r.multi ? LT('<p class="hint">⚠ Phương trình có nhiều cách cân bằng độc lập (thực chất là tổ hợp nhiều phản ứng); đây là một nghiệm.</p>', "<p class=\"hint\">⚠ This equation can be balanced in several independent ways (it is really a combination of reactions); this is one solution.</p>") : "") + tbl + mass;
      } catch (err) {
        out.innerHTML = '<div class="result no">⚠ ' + ui.esc(err.message) + "</div>";
      }
    }
    run();
  };

  /* =============== Khối lượng mol & chuyển đổi =============== */
  var NA = 6.022e23, VM = 24.79;
  W.molar = function (el, props) {
    el.appendChild(h("div.wt", { html: LT("🧮 Khối lượng mol & chuyển đổi mol", "🧮 Molar mass & mole conversions") }));
    var inp = h("input.inp.mono", { value: props.f || "H2SO4", placeholder: "VD: CuSO4·5H2O", autocapitalize: "off", autocorrect: "off", spellcheck: false });
    el.appendChild(inp);
    var chips = h("div.chips");
    ["H2O", "CO2", "NaCl", "CaCO3", "C6H12O6", "CuSO4.5H2O", "Fe2(SO4)3", "NH4NO3"].forEach(function (f) { chips.appendChild(h("button.chip", { type: "button", text: ui.formula(f), on: { click: function () { inp.value = f; calc(); } } })); });
    el.appendChild(chips);
    var out = h("div"); el.appendChild(out);
    var conv = h("div.card", { style: { marginTop: "10px", boxShadow: "none" } });
    conv.innerHTML = LT('<b>Chuyển đổi</b><p class="hint" style="margin-top:2px">Nhập một ô bất kì, các ô còn lại tự tính. Thể tích khí ở đkc (25 °C, 1 bar): V = n × 24,79 L.</p>', "<b>Conversions</b><p class=\"hint\" style=\"margin-top:2px\">Fill in any box and the others are calculated. Gas volume at SATP (25 °C, 1 bar): V = n × 24.79 L.</p>");
    var fields = {}, M = 0;
    [["m", LT("Khối lượng m (g)", "Mass m (g)")], ["n", LT("Số mol n (mol)", "Amount n (mol)")], ["N", LT("Số phân tử N", "Number of particles N")], ["V", LT("Thể tích khí V (L, đkc)", "Gas volume V (L, SATP)")]].forEach(function (f) {
      var i = h("input.inp", { inputMode: "decimal", placeholder: "—" });
      i.addEventListener("input", function () { fromField(f[0]); });
      fields[f[0]] = i;
      conv.appendChild(h("label", { style: { display: "block", margin: "8px 0" } }, [h("small", { text: f[1], style: { color: "var(--muted)" } }), i]));
    });
    var convError = h("p.hint", { role: "status", "aria-live": "polite" });
    conv.appendChild(convError); el.appendChild(conv);
    function clearFields(except) { for (var q in fields) if (q !== except) { fields[q].value = ""; fields[q].removeAttribute("aria-invalid"); } }
    function parseV(s) {
      s = String(s).trim().replace(",", ".").replace(/×10\^?/, "e").replace(/x10\^?/i, "e").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, function (c) { return "0123456789+-"["⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻".indexOf(c)]; });
      return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s) ? Number(s) : NaN;
    }
    function fromField(k) {
      var raw = fields[k].value, v = parseV(raw);
      convError.textContent = "";
      fields[k].removeAttribute("aria-invalid");
      if (!raw.trim()) { clearFields(k); return; }
      if (!Number.isFinite(v) || v < 0 || !M) {
        clearFields(k); fields[k].setAttribute("aria-invalid", "true");
        convError.textContent = LT("Nhập một số hữu hạn không âm và công thức hợp lệ.", "Enter a finite, non-negative number and a valid formula."); return;
      }
      var n = k === "m" ? v / M : k === "n" ? v : k === "N" ? v / NA : v / VM;
      var vals = { m: n * M, n: n, N: n * NA, V: n * VM };
      if (!Object.values(vals).every(Number.isFinite)) {
        clearFields(k); fields[k].setAttribute("aria-invalid", "true");
        convError.textContent = LT("Giá trị quá lớn.", "Value is too large."); return;
      }
      for (var q in fields) if (q !== k) { fields[q].removeAttribute("aria-invalid"); fields[q].value = q === "N" ? vals[q].toExponential(3).replace(".", Chem.isEN() ? "." : ",") : ui.num(vals[q], 4); }
    }
    function calc() {
      try {
        var p = ui.parseFormula(inp.value); M = ui.molarMass(p.counts);
        if (!Number.isFinite(M) || M <= 0) throw new Error(LT("Công thức phải có khối lượng mol dương", "Formula must have positive molar mass"));
        for (var k in fields) { fields[k].disabled = false; fields[k].removeAttribute("aria-invalid"); }
        var rowsH = Object.keys(p.counts).map(function (e) {
          var mm = Chem.EL[e].mass * p.counts[e];
          return "<tr><td><b>" + e + "</b></td><td>" + p.counts[e] + "</td><td>" + ui.num(Chem.EL[e].mass, 3) + "</td><td>" + ui.num(mm, 3) + "</td><td>" + ui.num(mm / M * 100, 2) + "%</td></tr>";
        }).join("");
        var bars = Object.keys(p.counts).map(function (e) { var pc = Chem.EL[e].mass * p.counts[e] / M * 100; return '<i title="' + e + '" style="width:' + pc + "%;background:" + (Chem.CPK[e] || "#adb5bd") + ';display:block;height:100%"></i>'; }).join("");
        out.innerHTML = '<div class="result"><span class="mono">M(' + ui.formula(inp.value) + ")</span> = <b>" + ui.num(M, 3) + " g/mol</b></div>" +
          '<div style="display:flex;height:12px;border-radius:6px;overflow:hidden;margin-top:8px">' + bars + "</div>" +
          LT('<table class="tbl"><tr><th>Ng.tố</th><th>Số ng.tử</th><th>NTK</th><th>Khối lượng</th><th>% khối lượng</th></tr>', "<table class=\"tbl\"><tr><th>Element</th><th>Atoms</th><th>A<sub>r</sub></th><th>Mass</th><th>Mass %</th></tr>") + rowsH + "</table>";
        fields.n.value = "1"; fromField("n");
      } catch (err) {
        M = 0; clearFields(); convError.textContent = "";
        for (var k in fields) { fields[k].disabled = true; fields[k].removeAttribute("aria-invalid"); }
        out.innerHTML = '<div class="result no">⚠ ' + ui.esc(err.message) + "</div>";
      }
    }
    inp.addEventListener("input", calc);
    calc();
  };

  /* =============== Giản đồ năng lượng phản ứng =============== */
  W.energy = function (el, props) {
    var dH = props.dH != null ? props.dH : -60, Ea = props.Ea || 80, cat = false;
    el.appendChild(h("div.wt", { html: LT("⛰️ Giản đồ năng lượng phản ứng", "⛰️ Reaction energy diagram") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 300 });
    el.appendChild(ui.slider(LT("Biến thiên enthalpy Δ<sub>r</sub>H", "Enthalpy change Δ<sub>r</sub>H"), -150, 150, 5, dH, function (v) { dH = v; draw(); }, function (v) { return (v > 0 ? "+" : "") + v + " kJ"; }));
    el.appendChild(ui.slider(LT("Năng lượng hoạt hoá E<sub>a</sub>", "Activation energy E<sub>a</sub>"), 20, 200, 5, Ea, function (v) { Ea = v; draw(); }, function (v) { return v + " kJ"; }));
    var cb = h("label", { style: { display: "flex", gap: "8px", alignItems: "center", fontSize: "14px" } }, [h("input", { type: "checkbox", on: { change: function (e) { cat = e.target.checked; draw(); } } }), h("span", { text: LT("Thêm chất xúc tác (giảm Eₐ, không đổi ΔH)", "Add a catalyst (lowers Eₐ, ΔH unchanged)") })]);
    el.appendChild(cb);
    var info = h("p.hint"); el.appendChild(info);
    C.onresize = draw;
    function draw() {
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var ea = Math.max(Ea, dH + 10), eaC = Math.max(ea * 0.55, dH + 5);
      var R = 0, P = dH, top = Math.max(R + ea, 0), bot = Math.min(0, P);
      var pad = 30, x0 = 44, x1 = C.w - 12, y0 = 16, y1 = C.h - 28;
      var Y = function (E) { return y1 - (E - (bot - 15)) / ((top + 20) - (bot - 15)) * (y1 - y0); };
      var X = function (f) { return x0 + (x1 - x0) * f; };
      function curve(peak, dash, col) {
        ctx.beginPath(); ctx.setLineDash(dash ? [6, 5] : []);
        for (var i = 0; i <= 100; i++) {
          var f = i / 100, E;
          if (f < 0.15) E = R; else if (f < 0.5) E = R + (peak - R) * (1 - Math.cos(Math.PI * (f - 0.15) / 0.35)) / 2;
          else if (f < 0.85) E = peak + (P - peak) * (1 - Math.cos(Math.PI * (f - 0.5) / 0.35)) / 2; else E = P;
          if (i) ctx.lineTo(X(f), Y(E)); else ctx.moveTo(X(f), Y(E));
        }
        ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.save(); ctx.translate(14, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "center"; ctx.fillText(LT("Năng lượng (enthalpy)", "Energy (enthalpy)"), 0, 0); ctx.restore();
      ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "center"; ctx.fillText(LT("Tiến trình phản ứng →", "Reaction progress →"), (x0 + x1) / 2, C.h - 8);
      curve(R + ea, false, "#4dabf7");
      if (cat) curve(R + eaC, true, "#40c057");
      function arrow(x, ya, yb, col, label) {
        ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x, yb); ctx.stroke();
        var d = yb > ya ? 1 : -1; ctx.beginPath(); ctx.moveTo(x, yb); ctx.lineTo(x - 5, yb - 8 * d); ctx.lineTo(x + 5, yb - 8 * d); ctx.fill();
        ctx.font = "600 12px system-ui"; ctx.textAlign = "left"; ctx.fillText(label, x + 6, (ya + yb) / 2 + 4);
      }
      arrow(X(0.32), Y(R), Y(R + ea), "#4dabf7", "Eₐ = " + ea + " kJ");
      if (cat) arrow(X(0.42), Y(R), Y(R + eaC), "#40c057", "Eₐ' = " + Math.round(eaC));
      if (dH !== 0) arrow(X(0.92), Y(R), Y(P), dH < 0 ? "#fa5252" : "#fab005", "ΔH = " + (dH > 0 ? "+" : "") + dH);
      ctx.strokeStyle = th.muted; ctx.setLineDash([3, 3]); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(0.15), Y(R)); ctx.lineTo(X(0.95), Y(R)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = th.text; ctx.font = "600 12px system-ui"; ctx.textAlign = "center";
      ctx.fillText(LT("Chất đầu", "Reactants"), X(0.08), Y(R) - 8); ctx.fillText(LT("Sản phẩm", "Products"), X(0.86), Y(P) + (dH < 0 ? 16 : -8));
      ctx.fillStyle = th.muted; ctx.fillText(LT("Trạng thái chuyển tiếp", "Transition state"), X(0.5), Y(R + ea) - 6);
      info.innerHTML = dH < 0 ? LT("<b>Phản ứng toả nhiệt</b> (ΔH < 0): sản phẩm có năng lượng thấp hơn chất đầu, nhiệt thoát ra môi trường.", "<b>Exothermic reaction</b> (ΔH < 0): the products are lower in energy than the reactants; heat is released to the surroundings.") :
        dH > 0 ? LT("<b>Phản ứng thu nhiệt</b> (ΔH > 0): sản phẩm có năng lượng cao hơn, phải lấy nhiệt từ môi trường.", "<b>Endothermic reaction</b> (ΔH > 0): the products are higher in energy; heat is absorbed from the surroundings.") : LT("ΔH = 0: năng lượng chất đầu và sản phẩm bằng nhau.", "ΔH = 0: reactants and products have the same energy.");
      if (cat) info.innerHTML += LT(" Chất xúc tác tạo con đường phản ứng khác có Eₐ thấp hơn → phản ứng nhanh hơn, nhưng ΔH không đổi.", " A catalyst provides another pathway with a lower Eₐ → the reaction is faster, but ΔH is unchanged.");
    }
    draw();
  };

  /* =============== Phân bố Maxwell–Boltzmann =============== */
  function erfc(x) { var t = 1 / (1 + 0.3275911 * x); return t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-x * x); }
  function fracAbove(Ea, T) { var x = Ea / (8.314e-3 * T); return erfc(Math.sqrt(x)) + 2 * Math.sqrt(x / Math.PI) * Math.exp(-x); }
  W.maxwell = function (el, props) {
    var T = props.T || 300, Ea = props.Ea || 15, cat = false;
    el.appendChild(h("div.wt", { html: LT("📈 Phân bố năng lượng phân tử <small>(Maxwell–Boltzmann)</small>", "📈 Molecular energy distribution <small>(Maxwell–Boltzmann)</small>") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.6, maxH: 290 });
    el.appendChild(ui.slider(LT("Nhiệt độ T", "Temperature T"), 200, 900, 10, T, function (v) { T = v; draw(); }, function (v) { return v + " K (" + Math.round(v - 273) + " °C)"; }));
    el.appendChild(ui.slider(LT("Năng lượng hoạt hoá Eₐ", "Activation energy Eₐ"), 4, 35, 1, Ea, function (v) { Ea = v; draw(); }, function (v) { return v + " kJ/mol"; }));
    el.appendChild(h("label", { style: { display: "flex", gap: "8px", alignItems: "center", fontSize: "14px" } }, [h("input", { type: "checkbox", on: { change: function (e) { cat = e.target.checked; draw(); } } }), h("span", { text: LT("Có xúc tác (Eₐ giảm 40%)", "With catalyst (Eₐ lowered by 40%)") })]));
    var ro = h("div.readout"); el.appendChild(ro);
    C.onresize = draw;
    function f(E, T) { var RT = 8.314e-3 * T; return 2 / Math.sqrt(Math.PI) * Math.pow(RT, -1.5) * Math.sqrt(E) * Math.exp(-E / RT); }
    function draw() {
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var x0 = 34, x1 = C.w - 10, y0 = 12, y1 = C.h - 26, Emax = 40, fmax = f(0.5 * 8.314e-3 * 200, 200) * 1.05;
      var X = function (E) { return x0 + (x1 - x0) * E / Emax; }, Y = function (v) { return y1 - (y1 - y0) * v / fmax; };
      var ea = cat ? Ea * 0.6 : Ea;
      // tô phần E ≥ Ea
      ctx.beginPath(); ctx.moveTo(X(ea), y1);
      for (var E = ea; E <= Emax; E += 0.2) ctx.lineTo(X(E), Y(f(E, T)));
      ctx.lineTo(X(Emax), y1); ctx.closePath(); ctx.fillStyle = "rgba(250,82,82,0.35)"; ctx.fill();
      function line(T, col, dash) {
        ctx.beginPath(); ctx.setLineDash(dash ? [5, 4] : []);
        for (var E = 0; E <= Emax; E += 0.2) { var y = Y(f(E, T)); if (E) ctx.lineTo(X(E), y); else ctx.moveTo(X(E), y); }
        ctx.strokeStyle = col; ctx.lineWidth = dash ? 1.5 : 2.5; ctx.stroke(); ctx.setLineDash([]);
      }
      if (T !== 300) line(300, th.muted, true);
      line(T, "#4dabf7", false);
      ctx.strokeStyle = "#fa5252"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(ea), y0); ctx.lineTo(X(ea), y1); ctx.stroke();
      ctx.fillStyle = "#fa5252"; ctx.font = "600 12px system-ui"; ctx.textAlign = "left"; ctx.fillText("Eₐ", X(ea) + 4, y0 + 12);
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0, y1); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "center";
      for (var k = 0; k <= Emax; k += 10) ctx.fillText(k, X(k), y1 + 13);
      ctx.fillText(LT("Năng lượng phân tử (kJ/mol) →", "Molecular energy (kJ/mol) →"), (x0 + x1) / 2, C.h - 2);
      ctx.save(); ctx.translate(12, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText(LT("Số phân tử", "Number of molecules"), 0, 0); ctx.restore();
      if (T !== 300) { ctx.fillStyle = th.muted; ctx.textAlign = "right"; ctx.fillText("--- 300 K", x1, y0 + 10); }
      var fr = fracAbove(ea, T), fr300 = fracAbove(ea, 300);
      ro.innerHTML = LT("<div><small>Phân tử có E ≥ Eₐ</small><b>", "<div><small>Molecules with E ≥ Eₐ</small><b>") + ui.num(fr * 100, 3) + LT("%</b></div><div><small>So với 300 K</small><b>× ", "%</b></div><div><small>Relative to 300 K</small><b>× ") + ui.num(fr / fr300, 2) + LT("</b></div><div><small>Tăng 10 K → nhanh hơn</small><b>× ", "</b></div><div><small>+10 K → faster by</small><b>× ") + ui.num(fracAbove(ea, T + 10) / fr, 2) + "</b></div>";
    }
    draw();
  };

  /* =============== Mô phỏng va chạm A + B → AB =============== */
  W.collision = function (el, props) {
    var T = 300, nEach = 18, cat = false, parts = [], made = 0, hits = 0, eff = 0, tsim = 0, hist = [];
    el.appendChild(h("div.wt", { html: LT("💥 Thuyết va chạm: A + B → AB", "💥 Collision theory: A + B → AB") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 300 });
    var ro = h("div.readout"); el.appendChild(ro);
    el.appendChild(ui.slider(LT("Nhiệt độ", "Temperature"), 200, 800, 10, T, function (v) { T = v; rescale(); }, function (v) { return v + " K"; }));
    el.appendChild(ui.slider(LT("Nồng độ (số hạt mỗi loại)", "Concentration (particles of each kind)"), 6, 30, 1, nEach, function (v) { nEach = v; reset(); }, function (v) { return v; }));
    var row = h("div.row");
    row.appendChild(h("label", { style: { display: "flex", gap: "8px", alignItems: "center", fontSize: "14px", flex: "1" } }, [h("input", { type: "checkbox", on: { change: function (e) { cat = e.target.checked; } } }), h("span", { text: LT("Xúc tác (giảm Eₐ)", "Catalyst (lower Eₐ)") })]));
    row.appendChild(ui.btn(LT("↺ Làm lại", "↺ Reset"), reset, "sm"));
    el.appendChild(row);
    el.appendChild(h("p.hint", { html: LT("Chỉ những va chạm <b>đủ năng lượng</b> (≥ Eₐ) và đúng hướng mới tạo sản phẩm (hạt tím). Va chạm hiệu quả nhấp nháy vàng.", "Only collisions with <b>enough energy</b> (≥ Eₐ) and the right orientation form product (purple particles). Effective collisions flash yellow.") }));
    var r = 7, flashes = [];
    function gauss() { return Math.sqrt(-2 * Math.log(Math.random() + 1e-9)) * Math.cos(2 * Math.PI * Math.random()); }
    function sigma() { return 55 * Math.sqrt(T / 300); }
    function reset() {
      parts = []; made = 0; hits = 0; eff = 0; tsim = 0; hist = [];
      for (var i = 0; i < nEach * 2; i++) parts.push({ t: i < nEach ? "A" : "B", x: r + Math.random() * (C.w - 2 * r), y: r + Math.random() * (C.h - 2 * r), vx: gauss() * sigma(), vy: gauss() * sigma(), m: 1 });
    }
    function rescale() { var s = sigma(); parts.forEach(function (p) { var sp = Math.hypot(p.vx, p.vy) || 1, target = Math.abs(gauss()) * s * 1.25 + s * 0.2; p.vx *= target / sp; p.vy *= target / sp; }); }
    reset();
    ui.loop(C.cv, function (dt) {
      tsim += dt;
      var EA = cat ? 3200 : 7000;
      parts.forEach(function (p) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        var rr = p.t === "AB" ? r * 1.35 : r;
        if (p.x < rr) { p.x = rr; p.vx = Math.abs(p.vx); } if (p.x > C.w - rr) { p.x = C.w - rr; p.vx = -Math.abs(p.vx); }
        if (p.y < rr) { p.y = rr; p.vy = Math.abs(p.vy); } if (p.y > C.h - rr) { p.y = C.h - rr; p.vy = -Math.abs(p.vy); }
      });
      for (var i = 0; i < parts.length; i++) for (var j = i + 1; j < parts.length; j++) {
        var a = parts[i], b = parts[j]; if (a.dead || b.dead) continue;
        var ra = a.t === "AB" ? r * 1.35 : r, rb = b.t === "AB" ? r * 1.35 : r;
        var dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
        if (d < ra + rb && d > 0) {
          var nx = dx / d, ny = dy / d, rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (rel <= 0) continue;
          var mu = a.m * b.m / (a.m + b.m), Erel = 0.5 * mu * rel * rel;
          if ((a.t === "A" && b.t === "B") || (a.t === "B" && b.t === "A")) {
            hits++;
            if (Erel > EA) {
              eff++; made++;
              a.t = "AB"; a.m = 2; a.vx = (a.vx + b.vx) / 2; a.vy = (a.vy + b.vy) / 2; a.x = (a.x + b.x) / 2; a.y = (a.y + b.y) / 2; b.dead = true;
              flashes.push({ x: a.x, y: a.y, t: 0.4 });
              continue;
            }
          }
          var J = 2 * rel / (1 / a.m + 1 / b.m);
          a.vx -= J / a.m * nx; a.vy -= J / a.m * ny; b.vx += J / b.m * nx; b.vy += J / b.m * ny;
          var ov = (ra + rb - d) / 2; a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
        }
      }
      parts = parts.filter(function (p) { return !p.dead; });
      if (!hist.length || tsim - hist[hist.length - 1][0] > 0.25) hist.push([tsim, nEach - made]);
      var ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var COL = { A: "#4dabf7", B: "#ff6b6b", AB: "#b197fc" };
      parts.forEach(function (p) {
        var rr = p.t === "AB" ? r * 1.35 : r;
        ctx.fillStyle = COL[p.t]; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, 7); ctx.fill();
      });
      flashes.forEach(function (f) { f.t -= dt; ctx.strokeStyle = "rgba(252,196,25," + Math.max(0, f.t / 0.4) + ")"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, 18 * (1.2 - f.t), 0, 7); ctx.stroke(); });
      flashes = flashes.filter(function (f) { return f.t > 0; });
      ro.innerHTML = LT("<div><small>Sản phẩm AB</small><b>", "<div><small>Product AB</small><b>") + made + "/" + nEach + LT("</b></div><div><small>Va chạm A–B</small><b>", "</b></div><div><small>A–B collisions</small><b>") + hits + LT("</b></div><div><small>Tỉ lệ hiệu quả</small><b>", "</b></div><div><small>Effective fraction</small><b>") + (hits ? ui.num(eff / hits * 100, 1) : 0) + LT("%</b></div><div><small>Thời gian</small><b>", "%</b></div><div><small>Time</small><b>") + tsim.toFixed(1) + " s</b></div>";
    });
  };

  /* =============== Cân bằng hoá học & Le Chatelier =============== */
  var RXN = {
    n2o4: { name: "N₂O₄ ⇌ 2NO₂", dH: 57.2, sp: [["N₂O₄", -1, "#e9ecef"], ["NO₂", 2, "#c2410c"]], T: [[273, "0 °C"], [298, "25 °C"], [373, "100 °C"]], K0: 4.6e-3, T0: 298, init: [1, 0], kf: 0.35,
      note: LT("N₂O₄ không màu, NO₂ màu nâu đỏ. Chiều thuận thu nhiệt (ΔH > 0).", "N₂O₄ is colourless, NO₂ is red-brown. The forward reaction is endothermic (ΔH > 0).") },
    haber: { name: "N₂ + 3H₂ ⇌ 2NH₃", dH: -92, sp: [["N₂", -1, "#74c0fc"], ["H₂", -3, "#e9ecef"], ["NH₃", 2, "#b197fc"]], T: [[673, "400 °C"], [773, "500 °C"], [873, "600 °C"]], K0: 0.06, T0: 773, init: [1, 3, 0], kf: 0.03,
      note: LT("Tổng hợp ammonia (quá trình Haber). Chiều thuận toả nhiệt, làm giảm số mol khí (4 → 2).", "Ammonia synthesis (Haber process). The forward reaction is exothermic and reduces the moles of gas (4 → 2).") },
    hi: { name: "H₂ + I₂ ⇌ 2HI", dH: -9.5, sp: [["H₂", -1, "#e9ecef"], ["I₂", -1, "#7048e8"], ["HI", 2, "#ffa8a8"]], T: [[600, "327 °C"], [698, "425 °C"], [800, "527 °C"]], K0: 54, T0: 698, init: [1, 1, 0], kf: 0.25,
      note: LT("Số mol khí hai vế bằng nhau (2 = 2) → thay đổi áp suất KHÔNG làm chuyển dịch cân bằng.", "Equal moles of gas on both sides (2 = 2) → changing the pressure does NOT shift the equilibrium.") }
  };
  W.equilibrium = function (el, props) {
    var key = props.rxn || "n2o4", R, c, Ti, t = 0, hist = [], catF = 1, msgT = "", msgTimer = 0;
    el.appendChild(h("div.wt", { html: LT("🔄 Cân bằng hoá học & nguyên lí Le Chatelier", "🔄 Chemical equilibrium & Le Chatelier’s principle") }));
    var segR = ui.seg(Object.keys(RXN).map(function (k) { return [k, RXN[k].name]; }), key, function (k) { key = k; setup(); });
    el.appendChild(segR);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.66, maxH: 320 });
    var ro = h("div.readout"); el.appendChild(ro);
    var status = h("div.callout.key", { style: { margin: "8px 0" } }); el.appendChild(status);
    var tRow = h("div"); el.appendChild(tRow);
    var act = h("div.chips"); el.appendChild(act);
    var note = h("p.hint"); el.appendChild(note);
    function K() { return R.K0 * Math.exp(-R.dH * 1000 / 8.314 * (1 / R.T[Ti][0] - 1 / R.T0)); }
    function Q() { var num = 1, den = 1; R.sp.forEach(function (s, i) { var v = Math.max(c[i], 1e-9); if (s[1] > 0) num *= Math.pow(v, s[1]); else den *= Math.pow(v, -s[1]); }); return num / den; }
    function flash(m) { msgT = m; msgTimer = 3.5; }
    function setup() {
      R = RXN[key]; c = R.init.slice(); Ti = 1; t = 0; hist = []; catF = 1;
      tRow.innerHTML = ""; tRow.appendChild(h("small", { text: LT("Nhiệt độ:", "Temperature:"), style: { color: "var(--muted)" } }));
      tRow.appendChild(ui.seg(R.T.map(function (x, i) { return [i, x[1]]; }), Ti, function (i) { var up = +i > Ti; Ti = +i; flash(up ? LT("Tăng nhiệt độ → cân bằng chuyển dịch theo chiều THU nhiệt (", "Raising T → the equilibrium shifts in the ENDOthermic direction (") + (R.dH > 0 ? LT("thuận →", "forward →") : LT("nghịch ←", "reverse ←")) + ")" : LT("Giảm nhiệt độ → cân bằng chuyển dịch theo chiều TOẢ nhiệt (", "Lowering T → the equilibrium shifts in the EXOthermic direction (") + (R.dH < 0 ? LT("thuận →", "forward →") : LT("nghịch ←", "reverse ←")) + ")"); }));
      act.innerHTML = "";
      R.sp.forEach(function (s, i) { act.appendChild(h("button.chip", { type: "button", text: "+ " + s[0], on: { click: function () { c[i] += 0.5; flash(LT("Thêm ", "Add ") + s[0] + LT(" → cân bằng chuyển dịch theo chiều làm GIẢM ", " → the equilibrium shifts to CONSUME ") + s[0] + " (" + (s[1] < 0 ? LT("thuận →", "forward →") : LT("nghịch ←", "reverse ←")) + ")"); } } })); });
      var dn = R.sp.reduce(function (a, s) { return a + s[1]; }, 0);
      act.appendChild(h("button.chip", { type: "button", text: LT("Nén (P × 2)", "Compress (P × 2)"), on: { click: function () { c = c.map(function (x) { return x * 2; }); flash(dn === 0 ? LT("Tăng áp suất, nhưng số mol khí hai vế bằng nhau → cân bằng không chuyển dịch", "Pressure up, but both sides have equal moles of gas → no shift") : LT("Tăng áp suất → chuyển dịch về phía ÍT mol khí hơn (", "Pressure up → shifts towards FEWER moles of gas (") + (dn < 0 ? LT("thuận →", "forward →") : LT("nghịch ←", "reverse ←")) + ")"); } } }));
      act.appendChild(h("button.chip", { type: "button", text: LT("Giãn (P ÷ 2)", "Expand (P ÷ 2)"), on: { click: function () { c = c.map(function (x) { return x / 2; }); flash(dn === 0 ? LT("Giảm áp suất – số mol khí hai vế bằng nhau → không chuyển dịch", "Pressure down – equal moles of gas → no shift") : LT("Giảm áp suất → chuyển dịch về phía NHIỀU mol khí hơn (", "Pressure down → shifts towards MORE moles of gas (") + (dn > 0 ? LT("thuận →", "forward →") : LT("nghịch ←", "reverse ←")) + ")"); } } }));
      act.appendChild(h("button.chip", { type: "button", text: LT("Xúc tác", "Catalyst"), on: { click: function () { catF = catF === 1 ? 6 : 1; flash(catF > 1 ? LT("Xúc tác tăng tốc cả hai chiều như nhau → đạt cân bằng nhanh hơn, KHÔNG chuyển dịch cân bằng", "A catalyst speeds up both directions equally → equilibrium is reached faster but NOT shifted") : LT("Bỏ xúc tác", "Remove catalyst")); } } }));
      act.appendChild(h("button.chip", { type: "button", text: LT("↺ Ban đầu", "↺ Start over"), on: { click: setup } }));
      note.textContent = R.note + LT(" (Mô phỏng định lượng theo định luật tác dụng khối lượng; K phụ thuộc T theo phương trình van 't Hoff.)", " (Quantitative simulation using the law of mass action; K depends on T via the van 't Hoff equation.)");
    }
    setup();
    ui.loop(C.cv, function (dt) {
      var k = K(), kf = R.kf * catF * Math.exp(-40000 / 8.314 * (1 / R.T[Ti][0] - 1 / R.T0)), kb = kf / k, sub = 40, hh = dt / sub;
      for (var s = 0; s < sub; s++) {
        var rf = kf, rb = kb;
        R.sp.forEach(function (sp, i) { if (sp[1] < 0) rf *= Math.pow(Math.max(c[i], 0), -sp[1]); else rb *= Math.pow(Math.max(c[i], 0), sp[1]); });
        var rate = rf - rb, lim = 0.2;
        rate = Math.max(-lim / hh, Math.min(lim / hh, rate));
        // giới hạn để không âm
        R.sp.forEach(function (sp, i) { if (rate > 0 && sp[1] < 0) rate = Math.min(rate, c[i] / (-sp[1] * hh) * 0.5); if (rate < 0 && sp[1] > 0) rate = Math.max(rate, -c[i] / (sp[1] * hh) * 0.5); });
        R.sp.forEach(function (sp, i) { c[i] += sp[1] * rate * hh; });
      }
      t += dt;
      if (!hist.length || t - hist[hist.length - 1][0] > 0.1) { hist.push([t, c.slice()]); if (hist.length > 300) hist.shift(); }
      if (msgTimer > 0) msgTimer -= dt;
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      // bình chứa
      var bw = Math.min(C.w * 0.3, 120), bx = 10, by = 14, bh = C.h - 40;
      ui.roundRect(ctx, bx, by, bw, bh, 12);
      if (key === "n2o4") { ctx.fillStyle = "rgba(194,65,12," + Math.min(0.95, c[1] * 1.1) + ")"; ctx.fill(); }
      else { ctx.fillStyle = th.card2; ctx.fill(); }
      ctx.strokeStyle = th.muted; ctx.lineWidth = 2; ctx.stroke();
      var seed = 1; function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
      R.sp.forEach(function (sp, i) {
        var n = Math.min(60, Math.round(c[i] * 14));
        ctx.fillStyle = sp[2];
        for (var q = 0; q < n; q++) { var x = bx + 8 + rnd() * (bw - 16), y = by + 8 + rnd() * (bh - 16); ctx.beginPath(); ctx.arc(x + Math.sin(t * 3 + q) * 2, y + Math.cos(t * 2.6 + q * 1.3) * 2, 4, 0, 7); ctx.fill(); }
      });
      ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "center"; ctx.fillText(R.T[Ti][1], bx + bw / 2, C.h - 10);
      // đồ thị nồng độ
      var gx = bx + bw + 30, gx1 = C.w - 6, gy = 12, gy1 = C.h - 24, cmax = 0;
      hist.forEach(function (hh) { hh[1].forEach(function (v) { cmax = Math.max(cmax, v); }); });
      cmax = Math.max(0.5, cmax * 1.1);
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy1); ctx.lineTo(gx1, gy1); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.textAlign = "right"; ctx.fillText(ui.num(cmax, 1) + " M", gx - 3, gy + 8); ctx.fillText("0", gx - 3, gy1);
      ctx.textAlign = "center"; ctx.fillText(LT("thời gian →", "time →"), (gx + gx1) / 2, C.h - 8);
      R.sp.forEach(function (sp, i) {
        ctx.strokeStyle = sp[2] === "#e9ecef" ? th.text : sp[2]; ctx.lineWidth = 2.2; ctx.beginPath();
        var span = Math.max(80, hist.length - 1);
        hist.forEach(function (hh, j) { var X = gx + (gx1 - gx) * j / span, Y = gy1 - (gy1 - gy) * hh[1][i] / cmax; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
        ctx.stroke();
        var last = hist[hist.length - 1]; var X = gx + (gx1 - gx) * (hist.length - 1) / span, Y = gy1 - (gy1 - gy) * last[1][i] / cmax;
        ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = "left"; ctx.font = "600 11px system-ui"; ctx.fillText(sp[0], Math.min(X + 4, gx1 - 30), Y - 4);
      });
      var q = Q(), dir = Math.abs(Math.log(q / k)) < 0.03 ? 0 : (q < k ? 1 : -1);
      ro.innerHTML = R.sp.map(function (sp, i) { return "<div><small>[" + sp[0] + "]</small><b>" + ui.num(c[i], 3) + " M</b></div>"; }).join("") +
        "<div><small>Q</small><b>" + ui.num(q, 3) + LT("</b></div><div><small>K<sub>C</sub> (ở ", "</b></div><div><small>K<sub>C</sub> (at ") + R.T[Ti][1] + ")</small><b>" + ui.num(k, 3) + "</b></div>";
      status.innerHTML = (msgTimer > 0 ? "<b>" + msgT + "</b>" : "") + (dir === 0 ? LT("✅ Hệ đang ở trạng thái cân bằng: Q = K, tốc độ thuận = tốc độ nghịch.", "✅ The system is at equilibrium: Q = K, forward rate = reverse rate.") : dir > 0 ? LT("➡️ Q < K → phản ứng đang xảy ra theo chiều thuận.", "➡️ Q < K → the reaction is proceeding forward.") : LT("⬅️ Q > K → phản ứng đang xảy ra theo chiều nghịch.", "⬅️ Q > K → the reaction is proceeding in reverse."));
    });
  };

  /* =============== Năng lượng tự do Gibbs =============== */
  var GP = [[LT("Tuỳ chỉnh", "Custom"), null], ["CaCO₃ → CaO + CO₂", [178, 161]], [LT("Nước đá tan chảy", "Ice melting"), [6.01, 22.0]], ["N₂ + 3H₂ → 2NH₃", [-92, -199]], ["2H₂O₂ → 2H₂O + O₂", [-196, 126]]];
  W.gibbs = function (el, props) {
    var dH = 178, dS = 161, T = 298;
    el.appendChild(h("div.wt", { html: LT("🎯 ΔG = ΔH − TΔS: phản ứng có tự xảy ra?", "🎯 ΔG = ΔH − TΔS: is the reaction spontaneous?") }));
    var chips = h("div.chips"); el.appendChild(chips);
    GP.forEach(function (g) { if (g[1]) chips.appendChild(h("button.chip", { type: "button", text: g[0], on: { click: function () { dH = g[1][0]; dS = g[1][1]; sH.set(dH); sS.set(dS); draw(); } } })); });
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.58, maxH: 280 });
    var sH = ui.slider("ΔH", -300, 300, 1, dH, function (v) { dH = v; draw(); }, function (v) { return v + " kJ/mol"; });
    var sS = ui.slider("ΔS", -300, 300, 1, dS, function (v) { dS = v; draw(); }, function (v) { return v + " J/(mol·K)"; });
    var sT = ui.slider(LT("Nhiệt độ T", "Temperature T"), 0, 2000, 10, T, function (v) { T = v; draw(); }, function (v) { return v + " K"; });
    el.appendChild(sH); el.appendChild(sS); el.appendChild(sT);
    var ro = h("div"); el.appendChild(ro);
    C.onresize = draw;
    function draw() {
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var G = function (T) { return dH - T * dS / 1000; };
      var x0 = 40, x1 = C.w - 10, y0 = 10, y1 = C.h - 24, Tm = 2000;
      var gmin = Math.min(G(0), G(Tm), -50), gmax = Math.max(G(0), G(Tm), 50);
      var X = function (t) { return x0 + (x1 - x0) * t / Tm; }, Y = function (g) { return y1 - (y1 - y0) * (g - gmin) / (gmax - gmin); };
      ctx.fillStyle = "rgba(64,192,87,0.13)"; ctx.fillRect(x0, Y(0), x1 - x0, y1 - Y(0));
      ctx.fillStyle = "rgba(250,82,82,0.10)"; ctx.fillRect(x0, y0, x1 - x0, Y(0) - y0);
      ctx.strokeStyle = th.muted; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, Y(0)); ctx.lineTo(x1, Y(0)); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "left";
      ctx.fillText(LT("ΔG < 0: tự xảy ra", "ΔG < 0: spontaneous"), x0 + 4, Math.min(y1 - 4, Y(0) + 14)); ctx.fillText(LT("ΔG > 0: không tự xảy ra", "ΔG > 0: non-spontaneous"), x0 + 4, Math.max(y0 + 10, Y(0) - 6));
      ctx.textAlign = "center"; for (var k = 0; k <= Tm; k += 500) ctx.fillText(k + " K", X(k), y1 + 14);
      ctx.strokeStyle = "#4dabf7"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(0), Y(G(0))); ctx.lineTo(X(Tm), Y(G(Tm))); ctx.stroke();
      ctx.fillStyle = G(T) < 0 ? "#40c057" : "#fa5252"; ctx.beginPath(); ctx.arc(X(T), Y(G(T)), 6, 0, 7); ctx.fill();
      var cross = dS !== 0 ? dH * 1000 / dS : null;
      var g = G(T), txt;
      if (dH < 0 && dS > 0) txt = LT("ΔH < 0, ΔS > 0 → tự xảy ra ở MỌI nhiệt độ.", "ΔH < 0, ΔS > 0 → spontaneous at ALL temperatures.");
      else if (dH > 0 && dS < 0) txt = LT("ΔH > 0, ΔS < 0 → không tự xảy ra ở bất kì nhiệt độ nào.", "ΔH > 0, ΔS < 0 → non-spontaneous at any temperature.");
      else if (dH > 0 && dS > 0) txt = LT("ΔH > 0, ΔS > 0 → chỉ tự xảy ra khi T > ΔH/ΔS ≈ ", "ΔH > 0, ΔS > 0 → spontaneous only when T > ΔH/ΔS ≈ ") + Math.round(cross) + " K (" + Math.round(cross - 273) + " °C).";
      else if (dH < 0 && dS < 0) txt = LT("ΔH < 0, ΔS < 0 → chỉ tự xảy ra khi T < ΔH/ΔS ≈ ", "ΔH < 0, ΔS < 0 → spontaneous only when T < ΔH/ΔS ≈ ") + Math.round(cross) + " K (" + Math.round(cross - 273) + " °C).";
      else txt = "";
      ro.innerHTML = LT('<div class="readout"><div><small>ΔG ở ', "<div class=\"readout\"><div><small>ΔG at ") + T + " K</small><b class='" + (g < 0 ? "ok" : "no") + "'>" + ui.num(g, 1) + LT(" kJ/mol</b></div><div><small>Kết luận</small><b>", " kJ/mol</b></div><div><small>Conclusion</small><b>") + (g < 0 ? LT("Tự xảy ra", "Spontaneous") : g > 0 ? LT("Không tự xảy ra", "Non-spontaneous") : LT("Cân bằng", "Balance")) + "</b></div></div><p class='hint'>" + txt + "</p>";
    }
    draw();
  };
})();
