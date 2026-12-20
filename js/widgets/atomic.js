/* Widget về nguyên tử: mô hình Bohr, ô orbital, trạng thái chất, đám mây orbital, phân rã phóng xạ */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;

  /* ---------- Vẽ mô hình Bohr ---------- */
  Chem.drawBohr = function (ctx, cx, cy, R, p, n, shellArr, t, th) {
    var nShell = Math.max(1, shellArr.length);
    var nucR = Math.min(R * 0.24, 6 + Math.sqrt(p + n) * 2.6);
    var gap = (R - nucR - 6) / nShell;
    // lớp electron
    for (var s = 0; s < shellArr.length; s++) {
      var r = nucR + 8 + gap * (s + 0.75);
      ctx.strokeStyle = th.line; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      var ne = shellArr[s], w = 0.9 / Math.pow(s + 1, 1.1);
      for (var k = 0; k < ne; k++) {
        var a = t * w + (k / ne) * Math.PI * 2 + s * 0.7;
        var ex = cx + r * Math.cos(a), ey = cy + r * Math.sin(a);
        var er = Math.max(2.5, Math.min(5, gap * 0.22));
        ctx.fillStyle = "#4dabf7"; ctx.beginPath(); ctx.arc(ex, ey, er, 0, Math.PI * 2); ctx.fill();
        if (er > 3.5) { ctx.fillStyle = "#fff"; ctx.fillRect(ex - er * 0.5, ey - 0.6, er, 1.2); }
      }
    }
    // hạt nhân: xếp kiểu hoa hướng dương
    var total = p + n;
    if (total === 0) return;
    var show = Math.min(total, 80), pr = Math.max(1.6, nucR / Math.sqrt(show) * 0.95);
    var ratio = p / total, order = [], i;
    // phân bố đều proton xen kẽ neutron
    for (i = 0; i < show; i++) order.push(Math.floor((i + 1) * ratio + 1e-9) > Math.floor(i * ratio + 1e-9) ? 1 : 0);
    for (i = show - 1; i >= 0; i--) {
      var rr = nucR * Math.sqrt((i + 0.5) / show) * 0.92, aa = i * 2.39996;
      var x = cx + rr * Math.cos(aa), y = cy + rr * Math.sin(aa);
      var g = ctx.createRadialGradient(x - pr * 0.3, y - pr * 0.3, pr * 0.1, x, y, pr);
      if (order[i]) { g.addColorStop(0, "#ffc9c9"); g.addColorStop(1, "#e03131"); }
      else { g.addColorStop(0, "#f1f3f5"); g.addColorStop(1, "#868e96"); }
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, pr, 0, Math.PI * 2); ctx.fill();
    }
  };

  /* ---------- Widget: mô hình nguyên tử (lắp ghép) ---------- */
  W.atom = function (el, props) {
    var Z0 = props.Z || 6, E0 = Chem.ELEMENTS[Z0 - 1];
    var st = { p: Z0, n: props.N != null ? props.N : Math.round(E0.mass) - Z0, e: props.E != null ? props.E : Z0 };
    var build = props.build !== false;
    el.appendChild(h("div.wt", { html: LT("⚛️ Mô hình nguyên tử <small>(Bohr)</small>", "⚛️ Atom model <small>(Bohr)</small>") }));
    var cvWrap = h("div"); el.appendChild(cvWrap);
    var C = ui.canvas(cvWrap, { aspect: 0.75, maxH: 340 });
    var info = h("div.readout"); el.appendChild(info);
    var msg = h("p.hint"); el.appendChild(msg);
    if (build) {
      var ctr = h("div.row", { style: { justifyContent: "space-between", marginTop: "6px" } });
      [["p", "Proton", "#e03131"], ["n", "Neutron", "#868e96"], ["e", "Electron", "#4dabf7"]].forEach(function (d) {
        var lab = h("b", { text: "" });
        var box = h("div", { style: { textAlign: "center", flex: "1" } }, [
          h("div", { html: '<span style="color:' + d[2] + '">●</span> ' + d[1], style: { fontSize: "13px", color: "var(--muted)" } }),
          h("div.row", { style: { justifyContent: "center", marginTop: "4px", gap: "6px" } }, [
            ui.btn("−", function () { st[d[0]] = Math.max(0, st[d[0]] - 1); upd(); }, "sm"),
            lab,
            ui.btn("+", function () { st[d[0]] = Math.min(d[0] === "n" ? 180 : 118, st[d[0]] + 1); upd(); }, "sm")
          ])
        ]);
        box._lab = lab; box._k = d[0];
        ctr.appendChild(box);
      });
      el.appendChild(ctr);
      el._ctr = ctr;
    }
    function upd() {
      if (el._ctr) [].forEach.call(el._ctr.children, function (b) { b._lab.textContent = st[b._k]; b._lab.style.minWidth = "28px"; b._lab.style.display = "inline-block"; });
      var p = st.p, n = st.n, e = st.e, E = p ? Chem.ELEMENTS[p - 1] : null;
      var A = p + n, q = p - e;
      var qs = q === 0 ? "" : (Math.abs(q) === 1 ? "" : Math.abs(q)) + (q > 0 ? "+" : "−");
      var cells = [
        [LT("Nguyên tố", "Element"), E ? "<span style='text-transform:capitalize'>" + E.name + "</span>" + (E.vn && !Chem.isEN() ? " <small>(" + E.vn + ")</small>" : "") : "—"],
        [LT("Kí hiệu", "Symbol"), E ? "<sup>" + A + "</sup><sub>" + p + "</sub>" + E.sym + (qs ? "<sup>" + qs + "</sup>" : "") : "—"],
        [LT("Số khối A = Z + N", "Mass number A = Z + N"), A], [LT("Điện tích", "Charge"), q === 0 ? LT("0 (trung hoà)", "0 (neutral)") : (q > 0 ? "+" + q + " (cation)" : q + " (anion)")]
      ];
      info.innerHTML = cells.map(function (c) { return "<div><small>" + c[0] + "</small><b>" + c[1] + "</b></div>"; }).join("");
      var txt = "";
      if (!p) txt = LT("Chưa có proton → chưa phải nguyên tố nào. Số proton quyết định nguyên tố!", "No protons → not an element yet. The number of protons decides the element!");
      else {
        var common = Math.round(E.mass) - p;
        if (E.radioactive && p > 83) txt = LT("Mọi đồng vị của ", "All isotopes of ") + E.sym + LT(" đều phóng xạ.", " are radioactive.");
        else if (n === common) txt = LT("✔ Đây là đồng vị phổ biến nhất của ", "✔ This is the most common isotope of ") + E.sym + " (N = " + common + ").";
        else if (Math.abs(n - common) <= 2) txt = LT("Đây là một đồng vị khác của ", "This is another isotope of ") + E.sym + LT(" (đồng vị phổ biến có N = ", " (the common isotope has N = ") + common + LT("). Cùng số proton, khác số neutron.", "). Same number of protons, different number of neutrons.");
        else txt = LT("⚠ Hạt nhân có N = ", "⚠ A nucleus with N = ") + n + LT(" lệch xa giá trị bền (≈", " is far from the stable value (≈") + common + LT(") → rất không bền, sẽ phân rã.", ") → very unstable, it will decay.");
        if (e > 0 && q !== 0) txt += LT(" Khi số electron khác số proton, ta có ion.", " When the numbers of electrons and protons differ, we have an ion.");
      }
      msg.textContent = txt;
    }
    upd();
    var th = ui.theme();
    ui.loop(C.cv, function (dt, t) {
      var ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var sh = st.e ? Chem.econf.shells(Math.min(118, st.e)) : [];
      Chem.drawBohr(ctx, C.w / 2, C.h / 2, Math.min(C.w, C.h) / 2 - 6, st.p, st.n, sh, t, th);
      if (st.e) {
        ctx.fillStyle = th.muted; ctx.font = "12px system-ui"; ctx.textAlign = "left";
        ctx.fillText(LT("Electron mỗi lớp: ", "Electrons per shell: ") + sh.join(", "), 8, C.h - 8);
      }
    });
    document.addEventListener("themechange", function () { th = ui.theme(); });
  };

  /* ---------- Widget: cấu hình electron & ô orbital ---------- */
  W.econfig = function (el, props) {
    var Z = props.Z || 8;
    el.appendChild(h("div.wt", { html: LT("📦 Cấu hình electron & ô orbital", "📦 Electron configuration & orbital boxes") }));
    var top = h("div.row");
    var elSel = ui.select(Chem.ELEMENTS.map(function (e) { return [e.Z, e.Z + " · " + e.sym + " – " + e.name]; }), Z, function (v) { Z = +v; step = null; render(); });
    elSel.style.flex = "1";
    var playBtn = ui.btn(LT("▶ Điền từng e", "▶ Fill one e at a time"), function () { play(); }, "sm");
    top.appendChild(elSel); top.appendChild(playBtn);
    el.appendChild(top);
    var box = h("div.orbs"); el.appendChild(box);
    var info = h("div"); el.appendChild(info);
    var step = null, timer = null;

    function boxesFor(sub, count) {
      var nb = { s: 1, p: 3, d: 5, f: 7 }[sub[1]], arr = [];
      for (var i = 0; i < nb; i++) arr.push(0);
      for (var k = 0; k < count; k++) { if (k < nb) arr[k] = 1; else arr[k - nb] = 2; } // Hund: lấp đơn trước, rồi ghép đôi
      return arr;
    }
    function render() {
      var fill = Chem.econf.fill(Z);
      var shown = step == null ? Z : step, left = shown;
      var html = "";
      fill.forEach(function (x) {
        var c = Math.min(x.e, left); left -= c;
        var arr = boxesFor(x.sub, c);
        html += '<div class="orb"><div class="ob-row">' + arr.map(function (v) {
          return '<span class="ob">' + (v >= 1 ? '<i class="up">↑</i>' : "") + (v === 2 ? '<i class="dn">↓</i>' : "") + "</span>";
        }).join("") + '</div><div class="ob-lab">' + x.sub + "<sup>" + c + "</sup></div></div>";
      });
      box.innerHTML = html;
      var E = Chem.ELEMENTS[Z - 1];
      var unpaired = 0;
      fill.forEach(function (x) { var nb = { s: 1, p: 3, d: 5, f: 7 }[x.l]; unpaired += x.e <= nb ? x.e : 2 * nb - x.e; });
      var exc = Chem.econf.str(Z, { energyOrder: true }).replace(/ /g, "") !== naive(Z);
      var val = Chem.econf.valence(Z);
      info.innerHTML =
        '<div class="readout">' +
        LT("<div><small>Theo lớp</small><b class='mono' style='font-size:14px'>", "<div><small>By shell</small><b class='mono' style='font-size:14px'>") + Chem.econf.str(Z) + "</b></div>" +
        LT("<div><small>Rút gọn</small><b class='mono' style='font-size:14px'>", "<div><small>Condensed</small><b class='mono' style='font-size:14px'>") + Chem.econf.str(Z, { short: true }) + "</b></div>" +
        LT("<div><small>e mỗi lớp</small><b>", "<div><small>e per shell</small><b>") + Chem.econf.shells(Z).join(", ") + "</b></div>" +
        LT("<div><small>e độc thân</small><b>", "<div><small>Unpaired e</small><b>") + unpaired + "</b></div>" +
        (val != null ? LT("<div><small>e hoá trị (nhóm A)</small><b>", "<div><small>Valence e (main group)</small><b>") + val + "</b></div>" : "") +
        LT("<div><small>Khối</small><b>", "<div><small>Block</small><b>") + E.block + "</b></div></div>" +
        (step != null ? LT('<p class="hint">Đang điền: ', "<p class=\"hint\">Filling: ") + step + "/" + Z + LT(" electron – theo thứ tự năng lượng 1s → 2s → 2p → 3s → 3p → 4s → 3d …</p>", " electrons – in energy order 1s → 2s → 2p → 3s → 3p → 4s → 3d …</p>") : "") +
        (exc ? LT('<div class="callout warn" style="margin:8px 0 0"><b>Ngoại lệ!</b>', "<div class=\"callout warn\" style=\"margin:8px 0 0\"><b>Exception!</b>") + E.sym + LT(" không theo đúng thứ tự điền thông thường – cấu hình bán bão hoà/bão hoà (d⁵, d¹⁰) hoặc có năng lượng thấp hơn nên bền hơn.</div>", " does not follow the usual filling order – a half-filled/filled configuration (d⁵, d¹⁰) or a lower-energy arrangement is more stable.</div>") : "");
    }
    function naive(Z) {
      var left = Z, s = "";
      Chem.econf.order.forEach(function (sub) { if (left <= 0) return; var c = Math.min({ s: 2, p: 6, d: 10, f: 14 }[sub[1]], left); left -= c; s += sub + Chem.econf.sup(c); });
      return s;
    }
    function play() {
      clearInterval(timer); step = 0; render();
      timer = setInterval(function () {
        if (!el.isConnected) return clearInterval(timer);
        step++; render();
        if (step >= Z) { clearInterval(timer); setTimeout(function () { step = null; render(); }, 1200); }
      }, Z > 40 ? 90 : 260);
    }
    render();
  };

  /* ---------- Widget: ba trạng thái của chất ---------- */
  W.states = function (el, props) {
    el.appendChild(h("div.wt", { html: LT("🧊 Hạt trong chất rắn – lỏng – khí <small>(ví dụ: nước)</small>", "🧊 Particles in solid – liquid – gas <small>(example: water)</small>") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 300 });
    var T = props.T != null ? props.T : -20;
    var label = h("div.readout"); el.appendChild(label);
    el.appendChild(ui.slider(LT("Nhiệt độ", "Temperature"), -60, 160, 1, T, function (v) { T = v; }, function (v) { return v + " °C"; }));
    var expl = h("p.hint"); el.appendChild(expl);
    var N = 42, P = [], cols = 7, rows = 6;
    for (var i = 0; i < N; i++) P.push({ x: 0, y: 0, vx: 0, vy: 0, lx: 0, ly: 0 });
    var r = 9, first = true;
    function lattice() {
      var d = r * 2.15, x0 = C.w / 2 - (cols - 1) * d / 2, y0 = C.h - 12 - r - (rows - 1) * d;
      P.forEach(function (p, i) { p.lx = x0 + (i % cols) * d; p.ly = y0 + Math.floor(i / cols) * d; if (first) { p.x = p.lx; p.y = p.ly; } });
      first = false;
    }
    lattice(); C.onresize = lattice;
    var lastState = "";
    ui.loop(C.cv, function (dt) {
      var K = T + 273.15, state = T < 0 ? "s" : T < 100 ? "l" : "g";
      var vth = Math.sqrt(K / 300) * 90;
      if (state !== lastState) {
        lastState = state;
        var names = { s: [LT("Rắn", "Solid"), LT("nước đá", "ice")], l: [LT("Lỏng", "Liquid"), LT("nước", "water")], g: [LT("Khí", "Gas"), LT("hơi nước", "steam")] };
        label.innerHTML = LT("<div><small>Trạng thái</small><b>", "<div><small>State</small><b>") + names[state][0] + " (" + names[state][1] + LT(")</b></div><div><small>Khoảng cách hạt</small><b>", ")</b></div><div><small>Particle spacing</small><b>") + (state === "s" ? LT("rất gần, cố định", "very close, fixed") : state === "l" ? LT("gần, trượt lên nhau", "close, sliding past each other") : LT("rất xa nhau", "far apart")) + "</b></div>";
        expl.textContent = state === "s" ? LT("Các hạt sắp xếp trật tự, chỉ dao động tại chỗ → chất rắn có hình dạng và thể tích xác định.", "Particles are ordered and only vibrate in place → a solid has a definite shape and volume.") :
          state === "l" ? LT("Các hạt vẫn gần nhau nhưng chuyển động trượt lên nhau → chất lỏng có thể tích xác định nhưng hình dạng theo bình chứa.", "Particles stay close but slide past each other → a liquid has a definite volume but takes the shape of its container.") :
            LT("Các hạt chuyển động hỗn loạn, rất nhanh và xa nhau → chất khí chiếm toàn bộ bình, dễ bị nén.", "Particles move randomly, fast and far apart → a gas fills its whole container and is easily compressed.");
      }
      var sub = 3, h2 = dt / sub;
      for (var s = 0; s < sub; s++) {
        P.forEach(function (p, i) {
          if (state === "s") {
            var amp = 0.6 + K / 273 * 1.4;
            p.vx += (p.lx - p.x) * 60 * h2 + (Math.random() - 0.5) * amp * 40;
            p.vy += (p.ly - p.y) * 60 * h2 + (Math.random() - 0.5) * amp * 40;
            p.vx *= 0.85; p.vy *= 0.85;
          } else if (state === "l") {
            p.vy += 400 * h2;
            p.vx += (Math.random() - 0.5) * vth * 0.5; p.vy += (Math.random() - 0.5) * vth * 0.5;
            p.vx *= 0.97; p.vy *= 0.97;
          } else {
            var sp = Math.hypot(p.vx, p.vy) || 1, target = vth * 2.2;
            p.vx *= 1 + (target / sp - 1) * 0.05; p.vy *= 1 + (target / sp - 1) * 0.05;
            if (sp < 5) { p.vx = (Math.random() - 0.5) * target; p.vy = (Math.random() - 0.5) * target; }
          }
        });
        if (state !== "g") {
          for (var a = 0; a < N; a++) for (var b = a + 1; b < N; b++) {
            var A = P[a], B = P[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy) || 0.01, min = r * 2;
            if (d < min) {
              var push = (min - d) / 2, ux = dx / d, uy = dy / d;
              A.x -= ux * push; A.y -= uy * push; B.x += ux * push; B.y += uy * push;
              var rel = (B.vx - A.vx) * ux + (B.vy - A.vy) * uy;
              if (rel < 0) { A.vx += rel * ux * 0.5; A.vy += rel * uy * 0.5; B.vx -= rel * ux * 0.5; B.vy -= rel * uy * 0.5; }
            }
          }
        }
        P.forEach(function (p) {
          p.x += p.vx * h2; p.y += p.vy * h2;
          if (p.x < r) { p.x = r; p.vx = Math.abs(p.vx); } if (p.x > C.w - r) { p.x = C.w - r; p.vx = -Math.abs(p.vx); }
          if (p.y < r) { p.y = r; p.vy = Math.abs(p.vy); } if (p.y > C.h - r) { p.y = C.h - r; p.vy = -Math.abs(p.vy) * (state === "l" ? 0.3 : 1); }
        });
      }
      var ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var col = state === "s" ? "#74c0fc" : state === "l" ? "#4dabf7" : "#a5d8ff";
      P.forEach(function (p) {
        var g = ctx.createRadialGradient(p.x - 3, p.y - 3, 1, p.x, p.y, r);
        g.addColorStop(0, "#fff"); g.addColorStop(0.35, col); g.addColorStop(1, "#1864ab");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      });
    });
  };

  /* ---------- Widget: đám mây orbital (hydrogen) ---------- */
  var ORBS = {
    "1s": { n: 1, L: 6, f: function (x, y, z, r) { return Math.exp(-r); } },
    "2s": { n: 2, L: 14, f: function (x, y, z, r) { return (2 - r) * Math.exp(-r / 2); } },
    "2p_z": { n: 2, L: 12, f: function (x, y, z, r) { return z * Math.exp(-r / 2); } },
    "2p_x": { n: 2, L: 12, f: function (x, y, z, r) { return x * Math.exp(-r / 2); } },
    "3s": { n: 3, L: 26, f: function (x, y, z, r) { return (27 - 18 * r + 2 * r * r) * Math.exp(-r / 3); } },
    "3p_z": { n: 3, L: 24, f: function (x, y, z, r) { return (6 - r) * z * Math.exp(-r / 3); } },
    "3d_z²": { n: 3, L: 22, f: function (x, y, z, r) { return (3 * z * z - r * r) * Math.exp(-r / 3); } },
    "3d_xy": { n: 3, L: 20, f: function (x, y, z, r) { return x * y * Math.exp(-r / 3); } },
    "3d_x²−y²": { n: 3, L: 20, f: function (x, y, z, r) { return (x * x - y * y) * Math.exp(-r / 3); } }
  };
  var ORB_INFO = {
    "1s": LT("n = 1, l = 0. Hình cầu, không có mặt nút. Xác suất lớn nhất ở r = a₀ (52,9 pm).", "n = 1, l = 0. Spherical, no nodes. Maximum radial probability at r = a₀ (52.9 pm)."),
    "2s": LT("n = 2, l = 0. Hình cầu, có 1 mặt nút cầu (n − l − 1 = 1) – nhìn thấy lớp vỏ trong và ngoài.", "n = 2, l = 0. Spherical with 1 radial node (n − l − 1 = 1) – inner and outer shells are visible."),
    "2p_z": LT("n = 2, l = 1. Hai thuỳ dọc trục z, ngăn bởi mặt phẳng nút xy. Màu thể hiện dấu (pha) của hàm sóng.", "n = 2, l = 1. Two lobes along z, separated by the xy nodal plane. Colour shows the sign (phase) of the wavefunction."),
    "2p_x": LT("n = 2, l = 1. Giống 2p_z nhưng hướng theo trục x. Ba orbital 2p (x, y, z) vuông góc nhau.", "n = 2, l = 1. Like 2p_z but along x. The three 2p orbitals (x, y, z) are mutually perpendicular."),
    "3s": LT("n = 3, l = 0. Hình cầu với 2 mặt nút cầu.", "n = 3, l = 0. Spherical with 2 radial nodes."),
    "3p_z": LT("n = 3, l = 1. Hai thuỳ dọc z, mỗi thuỳ có thêm 1 nút cầu (tổng 2 nút).", "n = 3, l = 1. Two lobes along z, each with an extra radial node (2 nodes in total)."),
    "3d_z²": LT("n = 3, l = 2. Hai thuỳ dọc z và một 'vòng xuyến' quanh mặt phẳng xy (2 mặt nút hình nón).", "n = 3, l = 2. Two lobes along z and a 'doughnut' around the xy plane (2 conical nodes)."),
    "3d_xy": LT("n = 3, l = 2. Bốn thuỳ nằm giữa các trục x và y (hình hoa bốn cánh).", "n = 3, l = 2. Four lobes between the x and y axes (a four-leaf clover)."),
    "3d_x²−y²": LT("n = 3, l = 2. Bốn thuỳ nằm dọc theo trục x và y.", "n = 3, l = 2. Four lobes along the x and y axes.")
  };
  W.orbital = function (el, props) {
    var key = props.orb || "2p_z";
    el.appendChild(h("div.wt", { html: LT("☁️ Đám mây orbital <small>(nguyên tử hiđro, |ψ|²)</small>", "☁️ Orbital clouds <small>(hydrogen atom, |ψ|²)</small>") }));
    var seg = ui.seg(Object.keys(ORBS).map(function (k) { return [k, k.replace(/_(.+)/, "<sub>$1</sub>")]; }), key, function (k) { key = k; gen(); });
    el.appendChild(seg);
    var vw = h("div", { style: { marginTop: "8px" } }); el.appendChild(vw);
    var V = Chem.View3D(vw, { aspect: 0.9, maxH: 380 });
    var info = h("p.hint"); el.appendChild(info);
    function gen() {
      var o = ORBS[key], pts = [], L = o.L, max = 0, i, x, y, z, r, v;
      for (i = 0; i < 4000; i++) { x = (Math.random() * 2 - 1) * L; y = (Math.random() * 2 - 1) * L; z = (Math.random() * 2 - 1) * L; r = Math.hypot(x, y, z); v = o.f(x, y, z, r); max = Math.max(max, v * v); }
      var tries = 0;
      while (pts.length < 3500 && tries < 600000) {
        tries++;
        x = (Math.random() * 2 - 1) * L; y = (Math.random() * 2 - 1) * L; z = (Math.random() * 2 - 1) * L; r = Math.hypot(x, y, z);
        v = o.f(x, y, z, r);
        if (Math.random() * max * 1.05 < v * v) pts.push({ x: x, y: z, z: y, c: v >= 0 ? "#4dabf7" : "#ff6b6b" });
      }
      V.setModel({ atoms: [{ el: "X", x: 0, y: 0, z: 0, r: L * 0.03, color: "#ffd43b" }], points: pts, axes: true, radius: L * 0.95 });
      info.textContent = ORB_INFO[key];
    }
    gen();
  };

  /* ---------- Widget: phân rã phóng xạ & chu kì bán rã ---------- */
  var ISO = [
    ["C-14", "¹⁴C → ¹⁴N + e⁻ (β⁻)", 5730, LT("năm", "years")], ["I-131", "¹³¹I → ¹³¹Xe + e⁻ (β⁻)", 8.02, LT("ngày", "days")],
    ["Rn-222", "²²²Rn → ²¹⁸Po + ⁴He (α)", 3.82, LT("ngày", "days")], ["U-238", "²³⁸U → ²³⁴Th + ⁴He (α)", 4.47e9, LT("năm", "years")]
  ];
  W.halflife = function (el, props) {
    var iso = ISO[0], N0 = 400, alive, t = 0, running = true, hist;
    el.appendChild(h("div.wt", { html: LT("☢️ Phân rã phóng xạ & chu kì bán rã", "☢️ Radioactive decay & half-life") }));
    el.appendChild(ui.seg(ISO.map(function (x, i) { return [i, x[0]]; }), 0, function (i) { iso = ISO[+i]; reset(); }));
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.62, maxH: 300 });
    var ro = h("div.readout"); el.appendChild(ro);
    var ctr = h("div.row");
    var pb = ui.btn(LT("⏸ Dừng", "⏸ Pause"), function () { running = !running; pb.innerHTML = running ? LT("⏸ Dừng", "⏸ Pause") : LT("▶ Chạy", "▶ Run"); }, "sm");
    ctr.appendChild(pb); ctr.appendChild(ui.btn(LT("↺ Làm lại", "↺ Reset"), reset, "sm"));
    el.appendChild(ctr);
    el.appendChild(h("p.hint", { html: LT("Mỗi chấm là một hạt nhân. Không thể biết <i>hạt nào</i> phân rã lúc nào, nhưng cứ sau mỗi chu kì bán rã T½, số hạt nhân còn lại giảm một nửa: N = N₀·(½)<sup>t/T½</sup>.", "Each dot is a nucleus. We cannot know <i>which</i> one decays when, but after every half-life T½ the number remaining halves: N = N₀·(½)<sup>t/T½</sup>.") }));
    function reset() { alive = []; for (var i = 0; i < N0; i++) alive.push(1); t = 0; hist = [[0, N0]]; }
    reset();
    var SEC = 2.5; // 1 chu kì bán rã = 2,5 giây thực
    ui.loop(C.cv, function (dt) {
      if (running && t < 6) {
        var dth = dt / SEC, p = 1 - Math.pow(0.5, dth);
        for (var i = 0; i < N0; i++) if (alive[i] === 1 && Math.random() < p) alive[i] = 0.999;
        t += dth;
        hist.push([t, alive.filter(function (a) { return a === 1; }).length]);
      }
      for (i = 0; i < N0; i++) if (alive[i] < 1 && alive[i] > 0) alive[i] = Math.max(0, alive[i] - dt * 1.5);
      var th = ui.theme(), ctx = C.ctx; ctx.clearRect(0, 0, C.w, C.h);
      var gw = Math.min(C.w * 0.45, C.h), cols = 20, cs = gw / cols;
      for (i = 0; i < N0; i++) {
        var x = (i % cols) * cs + cs / 2 + 6, y = Math.floor(i / cols) * cs + cs / 2 + (C.h - gw) / 2;
        ctx.fillStyle = alive[i] === 1 ? "#40c057" : (alive[i] > 0 ? "rgba(250,176,5," + alive[i] + ")" : th.line);
        ctx.beginPath(); ctx.arc(x, y, cs * 0.36, 0, 7); ctx.fill();
      }
      // đồ thị
      var gx = gw + 24, gx2 = C.w - 8, gy = 12, gy2 = C.h - 22;
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.strokeRect(gx, gy, gx2 - gx, gy2 - gy);
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui"; ctx.textAlign = "center";
      for (var k = 0; k <= 6; k++) { var xx = gx + (gx2 - gx) * k / 6; ctx.fillText(k + "T½", xx, gy2 + 13); }
      ctx.strokeStyle = th.muted; ctx.setLineDash([4, 3]); ctx.beginPath();
      for (k = 0; k <= 60; k++) { var tt = k / 10, X = gx + (gx2 - gx) * tt / 6, Y = gy2 - (gy2 - gy) * Math.pow(0.5, tt); if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = "#40c057"; ctx.lineWidth = 2; ctx.beginPath();
      hist.forEach(function (pt, j) { var X = gx + (gx2 - gx) * pt[0] / 6, Y = gy2 - (gy2 - gy) * pt[1] / N0; if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); });
      ctx.stroke();
      var n = hist[hist.length - 1][1];
      ro.innerHTML = LT("<div><small>Phản ứng</small><b style='font-size:13px'>", "<div><small>Reaction</small><b style='font-size:13px'>") + iso[1] + "</b></div><div><small>T½</small><b>" + ui.num(iso[2], 3) + " " + iso[3] + "</b></div>" +
        LT("<div><small>Thời gian</small><b>", "<div><small>Time</small><b>") + ui.num(t * iso[2], 3) + " " + iso[3] + LT("</b></div><div><small>Còn lại</small><b>", "</b></div><div><small>Remaining</small><b>") + n + "/" + N0 + " (" + Math.round(n / N0 * 100) + "%)</b></div>";
    });
  };
})();
