/* Widget dung dịch & điện hoá: thang pH, chuẩn độ, khí lí tưởng, pin điện hoá */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;
  var KW = 1e-14;

  var UNI = [[0, "#c92a2a"], [2, "#f03e3e"], [3, "#fd7e14"], [4, "#fab005"], [5, "#fcc419"], [6, "#a9e34b"], [7, "#40c057"], [8, "#12b886"], [9, "#15aabf"], [10, "#1c7ed6"], [11, "#4263eb"], [12, "#5f3dc4"], [14, "#862e9c"]];
  function hex(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
  Chem.uniColor = function (pH) {
    pH = Math.max(0, Math.min(14, pH));
    for (var i = 0; i < UNI.length - 1; i++) if (pH <= UNI[i + 1][0]) {
      var f = (pH - UNI[i][0]) / (UNI[i + 1][0] - UNI[i][0]), a = hex(UNI[i][1]), b = hex(UNI[i + 1][1]);
      return "rgb(" + a.map(function (x, k) { return Math.round(x + (b[k] - x) * f); }).join(",") + ")";
    }
    return UNI[UNI.length - 1][1];
  };
  function litmus(pH) { return pH < 5 ? [LT("đỏ", "red"), "#e03131"] : pH <= 8 ? [LT("tím", "purple"), "#9c36b5"] : ["xanh", "#1971c2"]; }
  function phenol(pH) { return pH < 8.2 ? [LT("không màu", "colourless"), "transparent"] : [LT("hồng", "pink"), "#f06595"]; }
  function methylOrange(pH) { return pH < 3.1 ? [LT("đỏ", "red"), "#e03131"] : pH <= 4.4 ? ["cam", "#fd7e14"] : [LT("vàng", "yellow"), "#fab005"]; }

  /** Giải [H⁺] từ phương trình trung hoà điện (chia đôi theo log) */
  function solveH(f) {
    var lo = -15, hi = 1.5;
    for (var i = 0; i < 80; i++) { var mid = (lo + hi) / 2; if (f(Math.pow(10, mid)) > 0) hi = mid; else lo = mid; }
    return Math.pow(10, (lo + hi) / 2);
  }
  Chem.solveH = solveH;

  var SUBST = [[1.5, LT("Dịch vị dạ dày", "Stomach acid")], [2.4, LT("Nước chanh", "Lemon juice")], [2.9, LT("Giấm ăn", "Vinegar")], [3.5, LT("Nước cam", "Orange juice")], [5, LT("Cà phê", "Coffee")], [5.6, LT("Nước mưa", "Rainwater")], [6.6, LT("Sữa bò", "Cow's milk")], [7, LT("Nước tinh khiết", "Pure water")], [7.4, LT("Máu người", "Human blood")], [8.1, LT("Nước biển", "Seawater")], [8.3, "Baking soda"], [10, LT("Nước xà phòng", "Soapy water")], [11.6, LT("Nước ammonia", "Household ammonia")], [12.4, LT("Nước vôi trong", "Limewater")], [13, LT("Nước tẩy Javel", "Bleach")], [14, "NaOH 1 M"]];

  W.ph = function (el, props) {
    var pH = props.pH != null ? props.pH : 7, mode = props.mode || "scale";
    el.appendChild(h("div.wt", { html: LT("🌈 Thang pH & chất chỉ thị", "🌈 pH scale & indicators") }));
    var seg = ui.seg([["scale", "Thang pH"], ["calc", LT("Tính pH dung dịch", "Calculate the pH")]], mode, function (m) { mode = m; build(); });
    el.appendChild(seg);
    var body = h("div", { style: { marginTop: "10px" } }); el.appendChild(body);
    function build() { body.innerHTML = ""; if (mode === "scale") scale(); else calc(); }

    function showPH(target, v) {
      var env = v < 6.95 ? "Acid" : v > 7.05 ? LT("Base (kiềm)", "Base (alkaline)") : LT("Trung tính", "Neutral");
      var L = litmus(v), P = phenol(v), M = methylOrange(v);
      target.innerHTML =
        '<div style="display:flex;gap:10px;align-items:stretch">' +
        '<div style="width:86px;border-radius:14px;background:' + Chem.uniColor(v) + ';display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)"><small>pH</small><b style="font-size:28px">' + ui.num(v, 2) + '</b></div>' +
        '<div class="readout" style="flex:1;margin:0;grid-template-columns:1fr 1fr">' +
        LT("<div><small>Môi trường</small><b>", "<div><small>Medium</small><b>") + env + "</b></div><div><small>pOH = 14 − pH</small><b>" + ui.num(14 - v, 2) + "</b></div>" +
        "<div><small>[H⁺]</small><b>" + ui.sci(Math.pow(10, -v), 3) + " M</b></div><div><small>[OH⁻]</small><b>" + ui.sci(Math.pow(10, v - 14), 3) + " M</b></div></div></div>" +
        '<div class="readout">' +
        LT('<div><small>Quỳ tím</small><b><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:', "<div><small>Litmus</small><b><i style=\"display:inline-block;width:12px;height:12px;border-radius:3px;background:") + L[1] + '"></i> ' + L[0] + "</b></div>" +
        '<div><small>Phenolphthalein</small><b><i style="display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--line);background:' + P[1] + '"></i> ' + P[0] + "</b></div>" +
        '<div><small>Methyl da cam</small><b><i style="display:inline-block;width:12px;height:12px;border-radius:3px;background:' + M[1] + '"></i> ' + M[0] + "</b></div></div>";
    }
    function scale() {
      var out = h("div"); body.appendChild(out);
      var bar = h("div", { style: { position: "relative", height: "34px", borderRadius: "10px", margin: "12px 0 4px", background: "linear-gradient(90deg," + UNI.map(function (u) { return u[1] + " " + (u[0] / 14 * 100) + "%"; }).join(",") + ")" } });
      var mark = h("div", { style: { position: "absolute", top: "-6px", width: "4px", height: "46px", background: "var(--text)", borderRadius: "2px", transform: "translateX(-2px)" } });
      bar.appendChild(mark); body.appendChild(bar);
      body.appendChild(h("div.grad-labels", {}, [h("span", { text: LT("0 – acid mạnh", "0 – strong acid") }), h("span", { text: "7" }), h("span", { text: LT("base mạnh – 14", "strong base – 14") })]));
      var sl = ui.slider(LT("Kéo để đổi pH", "Drag to change pH"), 0, 14, 0.1, pH, function (v) { pH = v; upd(); }, function (v) { return ui.num(v, 1); });
      body.appendChild(sl);
      var chips = h("div.chips");
      SUBST.forEach(function (s) { chips.appendChild(h("button.chip", { type: "button", html: s[1] + " <b>" + ui.num(s[0], 1) + "</b>", on: { click: function () { pH = s[0]; sl.set(pH); upd(); } } })); });
      body.appendChild(h("small", { text: LT("Chất quen thuộc:", "Everyday substances:"), style: { color: "var(--muted)" } }));
      body.appendChild(chips);
      body.appendChild(h("p.hint", { text: LT("pH = −log[H⁺]. Mỗi khi pH giảm 1 đơn vị, nồng độ H⁺ tăng gấp 10 lần: nước chanh (pH 2,4) có [H⁺] lớn hơn cà phê (pH 5) khoảng 400 lần.", "pH = −log[H⁺]. Each drop of 1 pH unit means 10 times more H⁺: lemon juice (pH 2.4) has about 400 times the [H⁺] of coffee (pH 5).") }));
      function upd() { mark.style.left = (pH / 14 * 100) + "%"; showPH(out, pH); }
      upd();
    }
    function calc() {
      var type = "sa", logc = -2;
      var TYPES = { sa: [LT("Acid mạnh (HCl)", "Strong acid (HCl)"), 0], sb: [LT("Base mạnh (NaOH)", "Strong base (NaOH)"), 0], wa: [LT("Acid yếu (CH₃COOH, Kₐ = 1,75×10⁻⁵)", "Weak acid (CH₃COOH, Kₐ = 1.75×10⁻⁵)"), 1.75e-5], wb: [LT("Base yếu (NH₃, K_b = 1,8×10⁻⁵)", "Weak base (NH₃, K_b = 1.8×10⁻⁵)"), 1.8e-5] };
      var sel = ui.select(Object.keys(TYPES).map(function (k) { return [k, TYPES[k][0]]; }), type, function (v) { type = v; upd(); });
      body.appendChild(sel);
      body.appendChild(ui.slider(LT("Nồng độ C", "Concentration C"), -7, 0, 0.1, logc, function (v) { logc = v; upd(); }, function (v) { return ui.sci(Math.pow(10, v), 2) + " M"; }));
      var out = h("div"); body.appendChild(out);
      var how = h("div.eq.left", { style: { fontSize: "14px" } }); body.appendChild(how);
      function upd() {
        var c = Math.pow(10, logc), K = TYPES[type][1], H;
        if (type === "sa") H = solveH(function (x) { return x - KW / x - c; });
        else if (type === "sb") H = solveH(function (x) { return x + c - KW / x; });
        else if (type === "wa") H = solveH(function (x) { return x - KW / x - c * K / (K + x); });
        else H = solveH(function (x) { var Ka = KW / K; return x + c * x / (Ka + x) - KW / x; });
        var v = -Math.log10(H);
        showPH(out, v);
        var cs = ui.sci(c, 2);
        how.innerHTML = type === "sa" ? LT("HCl → H⁺ + Cl⁻ (phân li hoàn toàn)<br>[H⁺] ≈ C = ", "HCl → H⁺ + Cl⁻ (complete dissociation)<br>[H⁺] ≈ C = ") + cs + " M ⇒ pH = −log(" + cs + ") ≈ " + ui.num(-Math.log10(c), 2) + (c < 1e-6 ? LT("<br>⚠ C rất nhỏ: phải tính thêm H⁺ do nước phân li → pH thực ≈ ", "<br>⚠ Very small C: H⁺ from water autoionisation matters → actual pH ≈ ") + ui.num(v, 2) : "") :
          type === "sb" ? "NaOH → Na⁺ + OH⁻<br>[OH⁻] ≈ " + cs + " M ⇒ pOH ≈ " + ui.num(-Math.log10(c), 2) + " ⇒ pH = 14 − pOH ≈ " + ui.num(14 + Math.log10(c), 2) :
            type === "wa" ? LT("CH₃COOH ⇌ CH₃COO⁻ + H⁺ (phân li một phần)<br>Kₐ = x²/(C − x) ⇒ x = [H⁺] ≈ ", "CH₃COOH ⇌ CH₃COO⁻ + H⁺ (partial dissociation)<br>Kₐ = x²/(C − x) ⇒ x = [H⁺] ≈ ") + ui.sci(H, 3) + LT(" M<br>Độ điện li α = x/C ≈ ", " M<br>Degree of dissociation α = x/C ≈ ") + ui.num(Math.min(1, H / c) * 100, 2) + "%" :
              "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻<br>K_b = x²/(C − x) ⇒ [OH⁻] ≈ " + ui.sci(KW / H, 3) + " M";
      }
      upd();
    }
    build();
  };

  /* =============== Chuẩn độ acid – base =============== */
  W.titration = function (el, props) {
    var acid = props.acid || "strong", Vb = 0, ind = "phenol", Ca = 0.1, Va = 25, Cb = 0.1, Ka = 1.75e-5;
    el.appendChild(h("div.wt", { html: LT("🧪 Chuẩn độ acid bằng NaOH 0,100 M", "🧪 Titrating an acid with 0.100 M NaOH") }));
    el.appendChild(ui.seg([["strong", LT("HCl 0,1 M (acid mạnh)", "0.1 M HCl (strong acid)")], ["weak", LT("CH₃COOH 0,1 M (acid yếu)", "0.1 M CH₃COOH (weak acid)")]], acid, function (v) { acid = v; draw(); }));
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 300 });
    var sl = ui.slider(LT("Thể tích NaOH đã thêm", "Volume of NaOH added"), 0, 50, 0.1, Vb, function (v) { Vb = v; draw(); }, function (v) { return ui.num(v, 1) + " mL"; });
    el.appendChild(sl);
    el.appendChild(ui.seg([["phenol", "Phenolphthalein"], ["mo", "Methyl da cam"]], ind, function (v) { ind = v; draw(); }));
    var ro = h("div"); el.appendChild(ro);
    C.onresize = draw;
    function pHat(vb) {
      var tot = (Va + vb) / 1000, na = Cb * vb / 1000 / tot, ca = Ca * Va / 1000 / tot;
      var H = acid === "strong" ? solveH(function (x) { return x + na - KW / x - ca; }) : solveH(function (x) { return x + na - KW / x - ca * Ka / (Ka + x); });
      return -Math.log10(H);
    }
    function draw() {
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var p = pHat(Vb);
      // bình tam giác
      var fx = 12, fw = Math.min(C.w * 0.3, 120), fy = 20, fh = C.h - 40;
      var col = ind === "phenol" ? (p >= 8.2 ? "rgba(240,101,149," + Math.min(0.85, 0.35 + (p - 8.2) * 0.2) + ")" : "rgba(200,220,255,0.25)") : methylOrange(p)[1];
      // buret
      var bx = fx + fw / 2;
      ctx.fillStyle = th.card2; ctx.fillRect(bx - 5, fy - 14, 10, fh * 0.35);
      ctx.fillStyle = "rgba(77,171,247,0.6)"; var lvl = (1 - Vb / 50) * fh * 0.35; ctx.fillRect(bx - 5, fy - 14 + (fh * 0.35 - lvl), 10, lvl);
      ctx.strokeStyle = th.muted; ctx.lineWidth = 1.5; ctx.strokeRect(bx - 5, fy - 14, 10, fh * 0.35);
      var ny = fy + fh * 0.42, by = fy + fh;
      ctx.beginPath(); ctx.moveTo(bx - 10, ny); ctx.lineTo(bx - 10, ny + 16); ctx.lineTo(fx, by); ctx.lineTo(fx + fw, by); ctx.lineTo(bx + 10, ny + 16); ctx.lineTo(bx + 10, ny); ctx.closePath();
      ctx.save(); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(fx, by - fh * 0.3, fw, fh * 0.3); ctx.restore();
      ctx.strokeStyle = th.muted; ctx.lineWidth = 2; ctx.stroke();
      // đường cong chuẩn độ
      var gx = fx + fw + 34, gx1 = C.w - 8, gy = 10, gy1 = C.h - 24;
      var X = function (v) { return gx + (gx1 - gx) * v / 50; }, Y = function (q) { return gy1 - (gy1 - gy) * q / 14; };
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx, gy1); ctx.lineTo(gx1, gy1); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui"; ctx.textAlign = "right";
      [0, 7, 14].forEach(function (q) { ctx.fillText(q, gx - 4, Y(q) + 3); });
      ctx.textAlign = "center"; [0, 25, 50].forEach(function (v) { ctx.fillText(v + " mL", X(v), gy1 + 13); });
      // vùng đổi màu chỉ thị
      var r0 = ind === "phenol" ? 8.2 : 3.1, r1 = ind === "phenol" ? 10 : 4.4;
      ctx.fillStyle = ind === "phenol" ? "rgba(240,101,149,0.15)" : "rgba(253,126,20,0.15)"; ctx.fillRect(gx, Y(r1), gx1 - gx, Y(r0) - Y(r1));
      ctx.strokeStyle = "#4dabf7"; ctx.lineWidth = 2.2; ctx.beginPath();
      for (var v = 0; v <= 50; v += 0.25) { var q = pHat(v); if (v) ctx.lineTo(X(v), Y(q)); else ctx.moveTo(X(v), Y(q)); }
      ctx.stroke();
      ctx.strokeStyle = th.muted; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(X(25), gy); ctx.lineTo(X(25), gy1); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#fa5252"; ctx.beginPath(); ctx.arc(X(Vb), Y(p), 5.5, 0, 7); ctx.fill();
      var eqp = pHat(25), phase = Vb < 24.95 ? LT("Trước điểm tương đương (acid dư)", "Before the equivalence point (excess acid)") : Vb <= 25.05 ? LT("Điểm tương đương!", "Equivalence point!") : LT("Sau điểm tương đương (NaOH dư)", "After the equivalence point (excess NaOH)");
      ro.innerHTML = LT('<div class="readout"><div><small>pH hiện tại</small><b>', "<div class=\"readout\"><div><small>Current pH</small><b>") + ui.num(p, 2) + LT("</b></div><div><small>Giai đoạn</small><b style='font-size:13px'>", "</b></div><div><small>Stage</small><b style='font-size:13px'>") + phase + LT("</b></div><div><small>pH tại điểm tương đương</small><b>", "</b></div><div><small>pH at equivalence</small><b>") + ui.num(eqp, 2) + "</b></div></div>" +
        '<p class="hint">' + (acid === "strong" ? LT("HCl + NaOH → NaCl + H₂O. Muối NaCl trung tính nên điểm tương đương có pH = 7; bước nhảy pH rất lớn (≈ 4 → 10) nên cả hai chỉ thị đều dùng được.", "HCl + NaOH → NaCl + H₂O. NaCl is a neutral salt, so the equivalence point is at pH 7; the pH jump is huge (≈ 4 → 10), so either indicator works.") :
          LT("CH₃COOH + NaOH → CH₃COONa + H₂O. Ion CH₃COO⁻ thuỷ phân tạo môi trường base nên điểm tương đương có pH ≈ 8,7 → nên dùng phenolphthalein. Tại V = 12,5 mL (nửa tương đương), pH = pKₐ = 4,76.", "CH₃COOH + NaOH → CH₃COONa + H₂O. The CH₃COO⁻ ion hydrolyses to give a basic solution, so the equivalence point is at pH ≈ 8.7 → use phenolphthalein. At V = 12.5 mL (half-equivalence), pH = pKₐ = 4.76.")) + "</p>";
    }
    draw();
  };

  /* =============== Khí lí tưởng PV = nRT =============== */
  W.gas = function (el, props) {
    var n = 1, T = 300, V = 24.79, lockP = false, P0, hits = 0, hitT = 0, hitRate = 0;
    el.appendChild(h("div.wt", { html: LT("🎈 Chất khí lí tưởng: PV = nRT", "🎈 Ideal gas: PV = nRT") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.6, maxH: 300 });
    var ro = h("div.readout"); el.appendChild(ro);
    var sN = ui.slider(LT("Lượng khí n", "Amount of gas n"), 0.2, 3, 0.1, n, function (v) { n = v; syncP(); }, function (v) { return ui.num(v, 1) + " mol"; });
    var sT = ui.slider(LT("Nhiệt độ T", "Temperature T"), 100, 1000, 5, T, function (v) { T = v; syncP(); }, function (v) { return v + " K (" + Math.round(v - 273.15) + " °C)"; });
    var sV = ui.slider(LT("Thể tích V", "Volume V"), 5, 60, 0.5, V, function (v) { V = v; if (lockP) { lockP = false; cb.checked = false; } }, function (v) { return ui.num(v, 1) + " L"; });
    el.appendChild(sN); el.appendChild(sT); el.appendChild(sV);
    var cb = h("input", { type: "checkbox", on: { change: function (e) { lockP = e.target.checked; P0 = n * 8.314 * T / V; } } });
    el.appendChild(h("label", { style: { display: "flex", gap: "8px", alignItems: "center", fontSize: "14px" } }, [cb, h("span", { text: LT("Giữ áp suất không đổi (piston tự do) – định luật Charles", "Keep pressure constant (free piston) – Charles’s law") })]));
    el.appendChild(h("p.hint", { html: LT("R = 8,314 J/(mol·K). Với V tính bằng lít, P = nRT/V cho ra kPa. Ở đkc (25 °C, 1 bar), 1 mol khí chiếm 24,79 L.", "R = 8.314 J/(mol·K). With V in litres, P = nRT/V gives kPa. At SATP (25 °C, 1 bar), 1 mol of gas occupies 24.79 L.") }));
    function syncP() { if (lockP) { V = Math.max(5, Math.min(60, n * 8.314 * T / P0)); sV.set(V); } }
    var parts = [];
    function ensure() {
      var want = Math.round(n * 22);
      while (parts.length < want) { var a = Math.random() * 7; parts.push({ x: 20 + Math.random() * 100, y: 20 + Math.random() * (C.h - 40), a: a, s: 0.6 + Math.random() * 0.8 }); }
      parts.length = want;
    }
    ui.loop(C.cv, function (dt) {
      ensure();
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var x0 = 10, y0 = 10, H = C.h - 20, Wmax = C.w - 90, Wd = 60 + (Wmax - 60) * (V - 5) / 55;
      var speed = 70 * Math.sqrt(T / 300);
      parts.forEach(function (p) {
        p.x += Math.cos(p.a) * speed * p.s * dt; p.y += Math.sin(p.a) * speed * p.s * dt;
        if (p.x < x0 + 4) { p.x = x0 + 4; p.a = Math.PI - p.a; }
        if (p.x > x0 + Wd - 4) { p.x = x0 + Wd - 4; p.a = Math.PI - p.a; hits++; }
        if (p.y < y0 + 4) { p.y = y0 + 4; p.a = -p.a; }
        if (p.y > y0 + H - 4) { p.y = y0 + H - 4; p.a = -p.a; }
      });
      hitT += dt; if (hitT > 1) { hitRate = hits / hitT; hits = 0; hitT = 0; }
      ctx.strokeStyle = th.muted; ctx.lineWidth = 2; ctx.strokeRect(x0, y0, Wd, H);
      var tcol = T < 300 ? "#4dabf7" : T < 600 ? "#fab005" : "#fa5252";
      ctx.fillStyle = tcol;
      parts.forEach(function (p) { ctx.beginPath(); ctx.arc(p.x, p.y, 3.6, 0, 7); ctx.fill(); });
      ctx.fillStyle = th.card2; ctx.fillRect(x0 + Wd, y0 - 4, 10, H + 8);
      ctx.fillStyle = th.muted; ctx.fillRect(x0 + Wd + 10, y0 + H / 2 - 4, C.w - (x0 + Wd + 10) - 4, 8);
      var P = n * 8.314 * T / V;
      ro.innerHTML = LT("<div><small>Áp suất P</small><b>", "<div><small>Pressure P</small><b>") + ui.num(P, 1) + " kPa</b></div><div><small>= </small><b>" + ui.num(P / 101.325, 3) + LT(" atm</b></div><div><small>Va chạm vào piston</small><b>", " atm</b></div><div><small>Hits on the piston</small><b>") + Math.round(hitRate) + "/s</b></div>";
    });
  };

  /* =============== Pin điện hoá (pin Galvani) =============== */
  var EL = [
    ["Mg", "Mg²⁺/Mg", -2.37, 2, "#dee2e6", "rgba(200,220,255,0.25)"], ["Al", "Al³⁺/Al", -1.66, 3, "#ced4da", "rgba(200,220,255,0.25)"],
    ["Zn", "Zn²⁺/Zn", -0.76, 2, "#adb5bd", "rgba(200,220,255,0.25)"], ["Fe", "Fe²⁺/Fe", -0.44, 2, "#868e96", "rgba(180,230,180,0.35)"],
    ["Ni", "Ni²⁺/Ni", -0.257, 2, "#a9a9a0", "rgba(80,200,120,0.4)"], ["Sn", "Sn²⁺/Sn", -0.137, 2, "#c0c0c0", "rgba(200,220,255,0.25)"],
    ["Pb", "Pb²⁺/Pb", -0.126, 2, "#6c757d", "rgba(200,220,255,0.25)"], ["H2", "2H⁺/H₂", 0, 2, "#e9ecef", "rgba(200,220,255,0.25)"],
    ["Cu", "Cu²⁺/Cu", 0.34, 2, "#d9822b", "rgba(51,154,240,0.45)"], ["Ag", "Ag⁺/Ag", 0.799, 1, "#e9ecef", "rgba(200,220,255,0.25)"],
    ["Au", "Au³⁺/Au", 1.5, 3, "#fcc419", "rgba(250,220,100,0.35)"]
  ];
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  W.galvanic = function (el, props) {
    var a = props.a || "Zn", b = props.b || "Cu";
    el.appendChild(h("div.wt", { html: LT("🔋 Pin điện hoá (pin Galvani)", "🔋 Galvanic (voltaic) cell") }));
    var row = h("div.row");
    var opts = EL.map(function (e) { return [e[0], e[1] + " (E° = " + (e[2] > 0 ? "+" : "") + String(e[2]).replace(".", Chem.isEN() ? "." : ",") + " V)"]; });
    var s1 = ui.select(opts, a, function (v) { a = v; info(); }), s2 = ui.select(opts, b, function (v) { b = v; info(); });
    s1.style.flex = s2.style.flex = "1";
    row.appendChild(s1); row.appendChild(s2); el.appendChild(row);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.66, maxH: 320 });
    var out = h("div"); el.appendChild(out);
    function get(k) { return EL.filter(function (e) { return e[0] === k; })[0]; }
    var an, ca, E;
    function info() {
      var A = get(a), B = get(b);
      if (a === b) { an = A; ca = B; E = 0; out.innerHTML = LT('<p class="hint">Hai điện cực giống nhau → không có hiệu điện thế (E = 0).</p>', "<p class=\"hint\">Identical electrodes → no potential difference (E = 0).</p>"); return; }
      an = A[2] < B[2] ? A : B; ca = an === A ? B : A; E = ca[2] - an[2];
      var ion = function (x) { return x[1].split("/")[0].replace(/^2/, ""); };
      var sym = function (x) { return x[0] === "H2" ? "H₂" : x[0]; };
      var na = an[3], nc = ca[3], l = na * nc / gcd(na, nc);
      var anodeR = an[0] === "H2" ? "H₂ → 2H⁺ + 2e" : sym(an) + " → " + ion(an) + " + " + na + "e";
      var cathR = ca[0] === "H2" ? "2H⁺ + 2e → H₂" : ion(ca) + " + " + nc + "e → " + sym(ca);
      var ka = l / na, kc = l / nc;
      var coef = function (k, s) { return (k > 1 ? k : "") + s; };
      var anIon = an[0] === "H2" ? "2H⁺" : ion(an), caIon = ca[0] === "H2" ? "2H⁺" : ion(ca);
      var overall = coef(ka, sym(an)) + " + " + coef(kc, caIon) + " → " + coef(ka, anIon) + " + " + coef(kc, sym(ca));
      out.innerHTML = '<div class="readout"><div><small>E°<sub>pin</sub> = E°(+) − E°(−)</small><b>' + ui.num(E, 3) + LT(" V</b></div><div><small>Anode (cực −)</small><b>", " V</b></div><div><small>Anode (−)</small><b>") + sym(an) + LT("</b></div><div><small>Cathode (cực +)</small><b>", "</b></div><div><small>Cathode (+)</small><b>") + sym(ca) + "</b></div></div>" +
        LT('<div class="eq left mono" style="font-size:14px;line-height:1.9">Anode (oxi hoá): ', "<div class=\"eq left mono\" style=\"font-size:14px;line-height:1.9\">Anode (oxidation): ") + anodeR + LT("<br>Cathode (khử): ", "<br>Cathode (reduction): ") + cathR + LT("<br><b>Tổng: ", "<br><b>Overall: ") + overall + "</b></div>" +
        LT('<p class="hint">Kim loại có E° nhỏ hơn (mạnh hơn về tính khử) bị oxi hoá, làm anode. Electron đi từ anode qua dây dẫn sang cathode; cầu muối giữ trung hoà điện cho hai dung dịch.</p>', "<p class=\"hint\">The metal with the lower E° (the stronger reducing agent) is oxidised and acts as the anode. Electrons flow from the anode through the wire to the cathode; the salt bridge keeps both solutions electrically neutral.</p>");
    }
    info();
    var th = ui.theme(), bubbles = [];
    ui.loop(C.cv, function (dt, t) {
      th = ui.theme();
      var ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var L = get(a), R = get(b), bw = C.w * 0.32, bh = C.h * 0.45, by = C.h - bh - 10, lx = C.w * 0.08, rx = C.w - C.w * 0.08 - bw;
      [[L, lx], [R, rx]].forEach(function (q) {
        var e = q[0], x = q[1];
        ctx.fillStyle = e[5]; ctx.fillRect(x, by + bh * 0.25, bw, bh * 0.75);
        ctx.strokeStyle = th.muted; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, by); ctx.lineTo(x, by + bh); ctx.lineTo(x + bw, by + bh); ctx.lineTo(x + bw, by); ctx.stroke();
        var ex = x + bw * 0.35;
        ctx.fillStyle = e[0] === "H2" ? "#adb5bd" : e[4]; ctx.fillRect(ex, by - bh * 0.25, 16, bh * 0.95);
        ctx.fillStyle = th.text; ctx.font = "700 12px system-ui"; ctx.textAlign = "center";
        ctx.textAlign = "left"; ctx.fillText(e[0] === "H2" ? "Pt (H₂)" : e[0], ex + 22, by + bh * 0.12); ctx.textAlign = "center";
        ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.fillText(e[1].split("/")[0] + " (1 M)", x + bw / 2, by + bh - 6);
        if (e[0] === "H2" && Math.random() < 0.3) bubbles.push({ x: ex + 8 + (Math.random() - 0.5) * 20, y: by + bh * 0.7, v: 20 + Math.random() * 20 });
      });
      bubbles.forEach(function (bb) { bb.y -= bb.v * dt; ctx.strokeStyle = th.muted; ctx.beginPath(); ctx.arc(bb.x, bb.y, 2.5, 0, 7); ctx.stroke(); });
      bubbles = bubbles.filter(function (bb) { return bb.y > by + bh * 0.25; });
      // cầu muối
      ctx.strokeStyle = "rgba(250,176,5,0.7)"; ctx.lineWidth = 12; ctx.lineCap = "butt"; ctx.beginPath();
      ctx.moveTo(lx + bw * 0.8, by + bh * 0.55); ctx.lineTo(lx + bw * 0.8, by - 4); ctx.lineTo(rx + bw * 0.2, by - 4); ctx.lineTo(rx + bw * 0.2, by + bh * 0.55); ctx.stroke();
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui"; ctx.textAlign = "center"; ctx.fillText(LT("cầu muối (KNO₃)", "salt bridge (KNO₃)"), C.w / 2, by + 10);
      // dây & vôn kế
      var wy = 18, lex = lx + bw * 0.35 + 8, rex = rx + bw * 0.35 + 8;
      ctx.strokeStyle = th.text; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lex, by - bh * 0.25); ctx.lineTo(lex, wy); ctx.lineTo(rex, wy); ctx.lineTo(rex, by - bh * 0.25); ctx.stroke();
      ctx.fillStyle = th.card; ctx.strokeStyle = th.text; ctx.beginPath(); ctx.arc(C.w / 2, wy, 16, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = th.text; ctx.font = "700 11px system-ui"; ctx.fillText(ui.num(E, 2) + "V", C.w / 2, wy + 4);
      if (E > 0) {
        var fromLeft = an === L, path = [[fromLeft ? lex : rex, by - bh * 0.25], [fromLeft ? lex : rex, wy], [fromLeft ? rex : lex, wy], [fromLeft ? rex : lex, by - bh * 0.25]];
        var segs = [], tot = 0;
        for (var i = 0; i < 3; i++) { var d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(d); tot += d; }
        for (var k = 0; k < 10; k++) {
          var s = ((t * 60 * Math.min(2, 0.5 + E / 2) + k * tot / 10) % tot), j = 0;
          while (s > segs[j]) { s -= segs[j]; j++; }
          var f = s / segs[j], x = path[j][0] + (path[j + 1][0] - path[j][0]) * f, y = path[j][1] + (path[j + 1][1] - path[j][1]) * f;
          ctx.fillStyle = "#4dabf7"; ctx.beginPath(); ctx.arc(x, y, 3.5, 0, 7); ctx.fill();
        }
        ctx.font = "700 12px system-ui"; ctx.fillStyle = "#fa5252";
        ctx.fillText("− anode", (fromLeft ? lx : rx) + bw / 2, by - 20);
        ctx.fillStyle = "#40c057"; ctx.fillText("+ cathode", (fromLeft ? rx : lx) + bw / 2, by - 20);
        ctx.fillStyle = "#4dabf7"; ctx.font = "11px system-ui"; ctx.fillText("e⁻ →", C.w / 2 + (fromLeft ? 40 : -40), wy - 6);
      }
    });
  };
})();
