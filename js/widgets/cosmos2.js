/* Widget nâng cao cho Lớp 1: giản đồ Feynman, kiểm tra định luật bảo toàn, tìm "đỉnh" khối lượng (như cách tìm boson Higgs) */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;
  function dec(s) { return Chem.isEN() ? String(s) : String(s).replace(/\./g, ","); }

  /* ---------- Giản đồ Feynman (SVG) ---------- */
  var NS = "http://www.w3.org/2000/svg";
  function svgEl(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function wavyPath(a, b, amp, wl) {
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, n = Math.max(2, Math.round(L / wl)), d = "", N = n * 12;
    for (var i = 0; i <= N; i++) { var f = i / N, w = Math.sin(f * n * Math.PI * 2) * amp; d += (i ? "L" : "M") + (a[0] + dx * f + nx * w).toFixed(1) + " " + (a[1] + dy * f + ny * w).toFixed(1); }
    return d;
  }
  function curlyPath(a, b) { // đường xoắn của gluon: cycloid kéo dài
    var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, n = Math.max(3, Math.round(L / 12)), R = 6, N = n * 20, d = "";
    for (var i = 0; i <= N; i++) {
      var f = i / N, th = f * n * Math.PI * 2, along = f * L - R * Math.sin(th), side = R * (1 - Math.cos(th));
      d += (i ? "L" : "M") + (a[0] + ux * along + nx * side).toFixed(1) + " " + (a[1] + uy * along + ny * side).toFixed(1);
    }
    return d;
  }
  var C_F = "#4dabf7", C_B = "#fab005", C_G = "#e64980", C_H = "#40c057";
  // mỗi đường: [loại, điểm đầu, điểm cuối, nhãn, phản hạt?]; loại: f (fermion), w (photon/W/Z), g (gluon), h (Higgs)
  var DIAG = {
    qed: { t: LT("Hai electron đẩy nhau (QED)", "Two electrons repel (QED)"), L: [["f", [20, 40], [150, 62], "e⁻"], ["f", [150, 62], [300, 40], "e⁻"], ["f", [20, 170], [150, 148], "e⁻"], ["f", [150, 148], [300, 170], "e⁻"], ["w", [150, 62], [150, 148], "γ"]],
      d: LT("Hai electron trao đổi một photon ảo nên bị đẩy ra xa. Mỗi điểm nối có “độ mạnh” liên quan tới hằng số α ≈ 1/137 – nhỏ, nên các giản đồ phức tạp hơn chỉ đóng góp rất ít, và QED tính được cực kì chính xác.", "The two electrons exchange a virtual photon and are pushed apart. Each vertex carries a strength related to α ≈ 1/137 – small, so more complicated diagrams contribute very little and QED can be calculated extremely precisely.") },
    ann: { t: LT("Huỷ cặp: e⁻ + e⁺ → γ + γ", "Annihilation: e⁻ + e⁺ → γ + γ"), L: [["f", [20, 40], [150, 70], "e⁻"], ["f", [20, 170], [150, 140], "e⁺", 1], ["f", [150, 70], [150, 140], ""], ["w", [150, 70], [300, 30], "γ"], ["w", [150, 140], [300, 180], "γ"]],
      d: LT("Mũi tên chạy ngược chiều thời gian nghĩa là phản hạt (positron). Electron và positron biến mất, để lại hai photon.", "An arrow running backwards in time means an antiparticle (positron). The electron and positron vanish, leaving two photons.") },
    beta: { t: LT("Phân rã beta: n → p + e⁻ + ν̄ₑ", "Beta decay: n → p + e⁻ + ν̄ₑ"), L: [["f", [20, 110], [130, 110], "d"], ["f", [130, 110], [300, 110], "u"], ["w", [130, 110], [215, 58], "W⁻"], ["f", [215, 58], [300, 22], "e⁻"], ["f", [215, 58], [300, 82], "ν̄ₑ", 1], ["f", [20, 150], [300, 150], "u"], ["f", [20, 178], [300, 178], "d"]],
      d: LT("Một quark d trong neutron phát ra boson W⁻ và biến thành quark u – neutron (udd) thành proton (uud). W⁻ lập tức phân rã thành electron và phản neutrino. Hai quark dưới cùng chỉ “đứng xem”. Đây là lực yếu.", "A down quark in the neutron emits a W⁻ boson and becomes an up quark – the neutron (udd) becomes a proton (uud). The W⁻ immediately decays into an electron and an antineutrino. The two bottom quarks are just “spectators”. This is the weak force.") },
    qcd: { t: LT("Hai quark trao đổi gluon (QCD)", "Two quarks exchange a gluon (QCD)"), L: [["f", [20, 40], [150, 62], "q"], ["f", [150, 62], [300, 40], "q"], ["f", [20, 170], [150, 148], "q"], ["f", [150, 148], [300, 170], "q"], ["g", [150, 62], [150, 148], "g"]],
      d: LT("Giống QED nhưng hạt trao đổi là gluon (đường xoắn), và màu của hai quark đổi cho nhau. Hằng số của lực mạnh lớn (≈ 0,1–1), nên ở năng lượng thấp phải tính bằng siêu máy tính (QCD mạng).", "Like QED but the exchanged particle is a gluon (curly line), and the two quarks swap colours. The strong coupling is large (≈ 0.1–1), so at low energy calculations need supercomputers (lattice QCD).") },
    z: { t: LT("e⁻ + e⁺ → Z → μ⁻ + μ⁺", "e⁻ + e⁺ → Z → μ⁻ + μ⁺"), L: [["f", [20, 30], [115, 105], "e⁻"], ["f", [20, 180], [115, 105], "e⁺", 1], ["w", [115, 105], [205, 105], "Z"], ["f", [205, 105], [300, 30], "μ⁻"], ["f", [205, 105], [300, 180], "μ⁺", 1]],
      d: LT("Electron và positron hợp thành một boson Z (91 GeV), Z sống khoảng 3×10⁻²⁵ s rồi tách thành cặp muon. Máy LEP ở CERN đã tạo ra hàng triệu Z như vậy và đo được: có đúng 3 loại neutrino nhẹ.", "An electron and positron merge into a Z boson (91 GeV), which lives about 3×10⁻²⁵ s and splits into a muon pair. CERN's LEP collider made millions of Zs this way and measured exactly 3 light neutrino types.") },
    higgs: { t: LT("Tạo boson Higgs: g + g → H → γ + γ", "Making a Higgs: g + g → H → γ + γ"), L: [["g", [20, 40], [110, 75], "g"], ["g", [20, 170], [110, 135], "g"], ["f", [110, 75], [110, 135], "t"], ["f", [110, 75], [165, 105], ""], ["f", [165, 105], [110, 135], ""], ["h", [165, 105], [235, 105], "H"], ["w", [235, 105], [300, 50], "γ"], ["w", [235, 105], [300, 160], "γ"]],
      d: LT("Hai gluon trong proton tạo một “vòng” quark top ảo, vòng này sinh ra boson Higgs (đường đứt). Higgs thường phân rã thành hai quark b; kênh hai photon hiếm hơn nhưng sạch, và là một trong hai kênh giúp tìm ra Higgs năm 2012. (Higgs không tương tác trực tiếp với photon: bước H → γγ cũng đi qua một vòng hạt ảo, ở đây vẽ gọn thành một điểm.)", "Two gluons in the protons make a loop of virtual top quarks, which produces a Higgs boson (dashed line). The Higgs usually decays to two b quarks; the two-photon channel is rarer but clean, and was one of the two channels that revealed the Higgs in 2012. (The Higgs does not couple directly to photons: H → γγ also goes through a loop of virtual particles, drawn here as a single point.)") }
  };
  W.feynman = function (el, props) {
    var key = props.d || "qed";
    el.appendChild(h("div.wt", { html: LT("✏️ Giản đồ Feynman – cách vẽ các va chạm hạt", "✏️ Feynman diagrams – how to draw particle interactions") }));
    var keys = props.only || Object.keys(DIAG);
    el.appendChild(ui.seg(keys.map(function (k) { return [k, { qed: "QED", ann: LT("Huỷ cặp", "Annihil."), beta: "β⁻", qcd: "QCD", z: "Z", higgs: "Higgs" }[k]]; }), key, function (k) { key = k; draw(); }));
    var box = h("div", { style: { marginTop: "8px", background: "var(--card2)", borderRadius: "12px", padding: "4px" } }); el.appendChild(box);
    var svg = svgEl("svg", { viewBox: "0 0 320 210", width: "100%", style: "display:block;max-height:260px" }); box.appendChild(svg);
    var cap = h("div"); el.appendChild(cap);
    el.appendChild(h("p.hint", { html: LT("Thời gian chạy từ trái sang phải. Đường thẳng có mũi tên: fermion (electron, quark…); mũi tên ngược: phản hạt. Lượn sóng: photon, W, Z. Xoắn: gluon. Đứt nét: Higgs. Mỗi chấm (đỉnh) là một lần tương tác; đường nằm giữa hai đỉnh là hạt ảo.", "Time runs left to right. Straight line with arrow: fermion (electron, quark…); reversed arrow: antiparticle. Wavy: photon, W, Z. Curly: gluon. Dashed: Higgs. Each dot (vertex) is one interaction; a line between two vertices is a virtual particle.") }));
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var th = ui.theme(), D = DIAG[key], verts = {};
      D.L.forEach(function (ln) {
        var a = ln[1], b = ln[2], col = ln[0] === "f" ? C_F : ln[0] === "g" ? C_G : ln[0] === "h" ? C_H : C_B, d;
        if (ln[0] === "w") d = wavyPath(a, b, 5, 14); else if (ln[0] === "g") d = curlyPath(a, b); else d = "M" + a[0] + " " + a[1] + "L" + b[0] + " " + b[1];
        svg.appendChild(svgEl("path", { d: d, fill: "none", stroke: col, "stroke-width": 2.4, "stroke-dasharray": ln[0] === "h" ? "7 5" : "none", "stroke-linecap": "round" }));
        if (ln[0] === "f") { // mũi tên ở giữa
          var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, an = Math.atan2(b[1] - a[1], b[0] - a[0]) + (ln[4] ? Math.PI : 0), s = 7;
          var p = [[mx + Math.cos(an) * s, my + Math.sin(an) * s], [mx + Math.cos(an + 2.5) * s, my + Math.sin(an + 2.5) * s], [mx + Math.cos(an - 2.5) * s, my + Math.sin(an - 2.5) * s]];
          svg.appendChild(svgEl("polygon", { points: p.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "), fill: col }));
        }
        if (ln[3]) {
          var lx = (a[0] + b[0]) / 2, ly = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), off = 15;
          var t = svgEl("text", { x: (lx - dy / L * off).toFixed(1), y: (ly + dx / L * off + 5).toFixed(1), "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: th.text, "font-family": "system-ui" });
          t.textContent = ln[3]; svg.appendChild(t);
        }
        [a, b].forEach(function (q) { var k = q.join(","); verts[k] = (verts[k] || 0) + 1; });
      });
      Object.keys(verts).forEach(function (k) { if (verts[k] > 1) { var q = k.split(","); svg.appendChild(svgEl("circle", { cx: q[0], cy: q[1], r: 4.5, fill: th.text })); } });
      cap.innerHTML = '<p style="margin:8px 0 0"><b>' + D.t + "</b></p><p class=\"hint\" style=\"margin-top:2px\">" + D.d + "</p>";
    }
    draw();
  };

  /* ---------- Kiểm tra định luật bảo toàn ---------- */
  // ký hiệu: [Q, B, Lₑ, L_μ, khối lượng MeV]
  var PP = {
    "p": [1, 1, 0, 0, 938.27], "p̄": [-1, -1, 0, 0, 938.27], "n": [0, 1, 0, 0, 939.57], "e⁻": [-1, 0, 1, 0, 0.511], "e⁺": [1, 0, -1, 0, 0.511],
    "νₑ": [0, 0, 1, 0, 0], "ν̄ₑ": [0, 0, -1, 0, 0], "μ⁻": [-1, 0, 0, 1, 105.66], "μ⁺": [1, 0, 0, -1, 105.66], "ν_μ": [0, 0, 0, 1, 0], "ν̄_μ": [0, 0, 0, -1, 0],
    "γ": [0, 0, 0, 0, 0], "π⁺": [1, 0, 0, 0, 139.57], "π⁻": [-1, 0, 0, 0, 139.57], "π⁰": [0, 0, 0, 0, 134.98]
  };
  var RX = [
    [["n"], ["p", "e⁻", "ν̄ₑ"], LT("Phân rã beta của neutron – xảy ra hằng ngày (neutron tự do sống ≈ 15 phút).", "Beta decay of the neutron – happens all the time (a free neutron lives ≈ 15 min).")],
    [["n"], ["p", "e⁻"], LT("Thiếu phản neutrino: số lepton từ 0 thành +1. Chính vì vậy Pauli (1930) phải đoán ra neutrino.", "Missing the antineutrino: lepton number goes from 0 to +1. This is exactly why Pauli (1930) had to guess the neutrino existed.")],
    [["p"], ["e⁺", "γ"], LT("Điện tích được bảo toàn, nhưng số baryon và số lepton thì không – chưa từng thấy proton nào phân rã kiểu này.", "Charge is conserved, but baryon and lepton numbers are not – no proton has ever been seen to decay this way.")],
    [["p"], ["n", "e⁺", "νₑ"], LT("Các “nhãn” đều cân bằng, nhưng proton tự do nhẹ hơn neutron nên thiếu năng lượng. Chỉ xảy ra trong một số hạt nhân (phân rã β⁺, dùng trong chụp PET).", "All the labels balance, but a free proton is lighter than a neutron, so there is not enough energy. It only happens inside some nuclei (β⁺ decay, used in PET scans).")],
    [["μ⁻"], ["e⁻", "ν̄ₑ", "ν_μ"], LT("Phân rã của muon – cách mọi muon trong tia vũ trụ kết thúc (sau ≈ 2,2 µs).", "Muon decay – how every cosmic-ray muon ends up (after ≈ 2.2 µs).")],
    [["μ⁻"], ["e⁻", "γ"], LT("Đổi muon thành electron trực tiếp vi phạm số lepton riêng từng loại. Đã tìm rất kĩ, chưa từng thấy.", "Turning a muon directly into an electron breaks the separate lepton-flavour numbers. Searched for very carefully, never seen.")],
    [["π⁺"], ["μ⁺", "ν_μ"], LT("Cách pion dương phân rã (sau ≈ 26 ns) – nguồn của chùm neutrino trong máy gia tốc.", "How a positive pion decays (after ≈ 26 ns) – the source of accelerator neutrino beams.")],
    [["e⁻", "e⁺"], ["γ", "γ"], LT("Huỷ cặp – mọi nhãn đều về 0 ở cả hai phía.", "Annihilation – every label is 0 on both sides.")],
    [["p", "p̄"], ["π⁺", "π⁻", "π⁰"], LT("Proton gặp phản proton thường huỷ thành vài pion.", "A proton meeting an antiproton usually annihilates into a few pions.")],
    [["γ"], ["e⁻", "e⁺"], LT("Các nhãn cân bằng, nhưng một photon đơn độc trong chân không không thể vừa bảo toàn năng lượng vừa bảo toàn động lượng – cần một hạt nhân ở gần để “đỡ” (tạo cặp).", "The labels balance, but a lone photon in vacuum cannot conserve both energy and momentum – a nearby nucleus is needed to take the recoil (pair production).")]
  ];
  function pname(s, html) { return html ? s.replace(/_(.)/, "<sub>$1</sub>") : s.replace("_", ""); }
  function sgn(x) { return x < 0 ? "−" + (-x) : String(x); }
  W.conserve = function (el, props) {
    var k = props.r || 0;
    el.appendChild(h("div.wt", { html: LT("⚖️ Phản ứng này có được phép không? <small>(kiểm tra các định luật bảo toàn)</small>", "⚖️ Is this reaction allowed? <small>(checking conservation laws)</small>") }));
    el.appendChild(ui.select(RX.map(function (r, i) { return [i, r[0].map(function (x) { return pname(x); }).join(" + ") + " → " + r[1].map(function (x) { return pname(x); }).join(" + ")]; }), k, function (v) { k = +v; draw(); }));
    var out = h("div", { style: { marginTop: "8px" } }); el.appendChild(out);
    function sum(list, j) { return list.reduce(function (a, s) { return a + PP[s][j]; }, 0); }
    function draw() {
      var r = RX[k], rows = [[LT("Điện tích Q", "Charge Q"), 0], [LT("Số baryon B", "Baryon number B"), 1], [LT("Số lepton loại electron Lₑ", "Electron lepton number Lₑ"), 2], [LT("Số lepton loại muon L<sub>μ</sub>", "Muon lepton number L<sub>μ</sub>"), 3]], ok = true;
      var html = '<table><tr><th>' + LT("Đại lượng", "Quantity") + "</th><th>" + LT("Trước", "Before") + "</th><th>" + LT("Sau", "After") + "</th><th></th></tr>";
      rows.forEach(function (x) {
        var a = sum(r[0], x[1]), b = sum(r[1], x[1]), good = a === b; ok = ok && good;
        html += "<tr><td>" + x[0] + "</td><td>" + sgn(a) + "</td><td>" + sgn(b) + "</td><td>" + (good ? "✅" : "❌") + "</td></tr>";
      });
      var mi = sum(r[0], 4), mo = sum(r[1], 4), eok, etxt;
      if (r[0].length === 1 && mi === 0) { eok = false; etxt = LT("photon đơn lẻ không tự tách được", "a lone photon cannot split by itself"); }
      else if (r[0].length === 1) { eok = mi >= mo; etxt = dec(mi.toFixed(1)) + " → " + dec(mo.toFixed(1)) + " MeV"; }
      else { eok = true; etxt = LT("đủ nếu va chạm có động năng", "enough if the collision supplies kinetic energy"); }
      html += "<tr><td>" + LT("Năng lượng (khối lượng)", "Energy (mass)") + "</td><td colspan=2 style='font-size:12px'>" + etxt + "</td><td>" + (eok ? "✅" : "❌") + "</td></tr></table>";
      ok = ok && eok;
      html += '<p style="margin:6px 0 0"><b>' + (ok ? LT("✅ Được phép – và đã quan sát thấy.", "✅ Allowed – and observed.") : LT("❌ Bị cấm – chưa từng quan sát.", "❌ Forbidden – never observed.")) + '</b></p><p class="hint" style="margin-top:2px">' + r[2] + "</p>";
      out.innerHTML = html;
    }
    draw();
  };

  /* ---------- Tìm đỉnh khối lượng (mô phỏng cách tìm Higgs) ---------- */
  W.peak = function (el, props) {
    var M0 = 100, M1 = 160, NB = 30, BW = (M1 - M0) / NB, bins, lum, running = false, MH = props.m || 125, SIG = 1.7;
    var BPER = 3000, SPER = 30; // số sự kiện nền / tín hiệu cho mỗi "đơn vị dữ liệu"
    el.appendChild(h("div.wt", { html: LT("📈 Đi tìm một hạt mới: “đỉnh” nhô lên giữa nền nhiễu <small>(mô phỏng đơn giản)</small>", "📈 Hunting a new particle: a “bump” rising above the background <small>(simplified simulation)</small>") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.6, maxH: 280 });
    var ro = h("div.readout"); el.appendChild(ro);
    var row = h("div.row");
    var rb = ui.btn(LT("▶ Thu dữ liệu", "▶ Collect data"), function () { running = !running; rb.innerHTML = running ? LT("⏸ Dừng", "⏸ Pause") : LT("▶ Thu dữ liệu", "▶ Collect data"); }, "sm");
    row.appendChild(rb); row.appendChild(ui.btn(LT("↺ Làm lại", "↺ Reset"), reset, "sm"));
    el.appendChild(row);
    el.appendChild(h("p.hint", { html: LT("Mỗi va chạm cho ra hai photon; từ năng lượng và hướng của chúng tính được “khối lượng bất biến”. Hầu hết là nền ngẫu nhiên (đường đứt nét). Nếu có một hạt nặng 125 GeV phân rã thành hai photon, sẽ dần hiện ra một đỉnh nhỏ. Các nhà vật lí chỉ tuyên bố “phát hiện” khi độ tin cậy đạt 5σ.", "Each collision gives two photons; from their energies and directions we compute an “invariant mass”. Most events are random background (dashed curve). If a 125 GeV particle decays into two photons, a small bump slowly appears. Physicists only claim a “discovery” at 5σ.") }));
    function bgFrac(a, b) { return Math.exp(-(a - M0) / 30) - Math.exp(-(b - M0) / 30); }
    var norm = bgFrac(M0, M1);
    function reset() { bins = []; for (var i = 0; i < NB; i++) bins.push(0); lum = 0; }
    reset();
    function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function fill(n, sig) {
      for (var i = 0; i < n; i++) {
        var m;
        if (sig) m = MH + gauss() * SIG;
        else m = M0 - 30 * Math.log(1 - Math.random() * norm);
        var b = Math.floor((m - M0) / BW); if (b >= 0 && b < NB) bins[b]++;
      }
    }
    var acc = 0, last = "";
    ui.loop(C.cv, function (dt) {
      if (running && lum < 40) { acc += dt * 0.6; while (acc > 0.05) { acc -= 0.05; lum += 0.05; fill(Math.max(0, Math.round(BPER * 0.05 + gauss() * Math.sqrt(BPER * 0.05))), false); fill(Math.max(0, Math.round(SPER * 0.05 + gauss() * Math.sqrt(SPER * 0.05))), true); } }
      var th = ui.theme(), ctx = C.ctx, x0 = 34, x1 = C.w - 8, y0 = 10, y1 = C.h - 26;
      ctx.clearRect(0, 0, C.w, C.h);
      var mx = 10; bins.forEach(function (v) { mx = Math.max(mx, v); }); mx *= 1.15;
      ctx.strokeStyle = th.line; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
      var bw = (x1 - x0) / NB;
      bins.forEach(function (v, i) {
        var cxm = M0 + (i + 0.5) * BW, inWin = Math.abs(cxm - MH) < 4;
        var hh = (y1 - y0) * v / mx; ctx.fillStyle = inWin ? "rgba(230,73,128,.75)" : "rgba(77,171,247,.6)";
        ctx.fillRect(x0 + i * bw + 1, y1 - hh, bw - 2, hh);
      });
      if (lum > 0) { // nền kì vọng
        ctx.strokeStyle = th.muted; ctx.setLineDash([5, 4]); ctx.beginPath();
        for (var k = 0; k <= 60; k++) { var m = M0 + (M1 - M0) * k / 60, e = BPER * lum * bgFrac(m - BW / 2, m + BW / 2) / norm, X = x0 + (m - M0) / (M1 - M0) * (x1 - x0), Y = y1 - (y1 - y0) * e / mx; if (k) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.fillStyle = th.muted; ctx.font = "10px system-ui"; ctx.textAlign = "center";
      for (var g = 100; g <= 160; g += 10) ctx.fillText(g, x0 + (g - M0) / (M1 - M0) * (x1 - x0), y1 + 12);
      ctx.fillText(LT("khối lượng bất biến của cặp photon (GeV)", "two-photon invariant mass (GeV)"), (x0 + x1) / 2, y1 + 23);
      // độ tin cậy trong cửa sổ MH ± 4 GeV
      var Nw = 0, Bw = 0;
      bins.forEach(function (v, i) { var lo = M0 + i * BW; if (Math.abs(lo + BW / 2 - MH) < 4) { Nw += v; Bw += BPER * lum * bgFrac(lo, lo + BW) / norm; } });
      var Z = Bw > 0 ? Math.max(0, (Nw - Bw) / Math.sqrt(Bw)) : 0;
      var html = LT("<div><small>Dữ liệu đã thu</small><b>", "<div><small>Data collected</small><b>") + dec(lum.toFixed(1)) + LT(" đơn vị", " units") + "</b></div><div><small>" + LT("Sự kiện", "Events") + "</small><b>" + bins.reduce(function (a, b) { return a + b; }, 0) + "</b></div><div><small>" + LT("Độ tin cậy", "Significance") + "</small><b style='color:" + (Z >= 5 ? "var(--good)" : "inherit") + "'>" + dec(Z.toFixed(1)) + " σ" + (Z >= 5 ? LT(" – phát hiện!", " – discovery!") : Z >= 3 ? LT(" – có dấu hiệu", " – evidence") : "") + "</b></div>";
      if (html !== last) { ro.innerHTML = html; last = html; }
    });
  };

  /* ---------- Bộ tra cứu giả thuyết (dữ liệu: js/content/hypo.js) ---------- */
  W.hypo = function (el, props) {
    var HY = (Chem.HYPOS || { 1: Chem.HYPO, 2: Chem.HYPO2 })[props.set || 1], en = Chem.isEN(), q = "", grp = props.g || "", st = "";
    function fold(s) { return String(s).toLowerCase().replace(/đ/g, "d").normalize("NFKD").replace(/[\u0300-\u036f]/g, ""); }
    var IDX = HY.items.map(function (x) { return fold(x[1] + " " + x[2] + " " + x[3]); });
    el.appendChild(h("div.wt", { html: LT("🗂️ Tra cứu giả thuyết <small>(lớp " + HY.layer + ")</small>", "🗂️ Hypothesis finder <small>(layer " + HY.layer + ")</small>") }));
    el.appendChild(h("input.inp", { type: "search", placeholder: props.set > 2 ? LT("Gõ từ khoá, có dấu hoặc không…", "Type a keyword…") : props.set === 2 ? LT("Tìm: đảo bền, neutron, quark…", "Search: island, neutron, quark…") : LT("Tìm: axion, siêu đối xứng, seesaw…", "Search: axion, supersymmetry, seesaw…"), "aria-label": LT("Tìm giả thuyết", "Search hypotheses"), on: { input: function (e) { q = e.target.value; draw(); } } }));
    var s1 = ui.select([["", LT("Tất cả các nhóm", "All groups")]].concat(HY.groups.map(function (g) { return [g[0], g[en ? 2 : 1]]; })), grp, function (v) { grp = v; draw(); });
    var s2 = ui.select([["", LT("Mọi mức độ", "Any status")]].concat(Object.keys(HY.ST).map(function (k) { return [k, HY.ST[k][en ? 2 : 1] + " (" + HY.count(k) + ")"]; })), st, function (v) { st = v; draw(); });
    [s1, s2].forEach(function (s) { s.style.marginTop = "8px"; el.appendChild(s); });
    var n = h("p.hint", { style: { margin: "8px 0 0" } }), box = h("div.hybox"); el.appendChild(n); el.appendChild(box);
    function draw() {
      var toks = fold(q).split(/\s+/).filter(Boolean), tot = 0, html = "";
      HY.groups.forEach(function (g) {
        if (grp && g[0] !== grp) return;
        var li = "";
        HY.items.forEach(function (x, i) {
          if (x[0] !== g[0] || (st && x[4] !== st)) return;
          if (!toks.every(function (t) { return IDX[i].indexOf(t) >= 0; })) return;
          tot++;
          var a = en && x[2] ? x[2] : x[1], b = en ? (x[2] ? x[1] : "") : x[2];
          li += "<li><b>" + a + "</b>" + (b ? " <small>(" + b + ")</small>" : "") + " " + HY.badge(x[4], en) + "<br>" + x[3] + "</li>";
        });
        if (li) html += '<a class="hygrp" href="#/lesson/' + HY.lessonId[g[3]] + '">' + g[en ? 2 : 1] + ' ›</a><ul class="hylist">' + li + "</ul>";
      });
      n.textContent = LT("Đang hiện " + tot + " / " + HY.items.length + " mục", "Showing " + tot + " / " + HY.items.length + " entries");
      box.innerHTML = html || "<p>" + LT("Không có mục nào khớp.", "No matching entry.") + "</p>";
      box.scrollTop = 0;
    }
    draw();
  };
})();
