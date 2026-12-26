/* Widget cho Lộ trình nhập môn "Từ hạt nhỏ nhất đến vũ trụ":
 * roadmap (8 lớp), zoom (thang kích thước 10⁻³⁵ → 10²⁷ m), particles (Mô hình Chuẩn),
 * hadron (lắp ghép quark), forces (bốn lực cơ bản), annihil (huỷ cặp electron – positron) */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;
  var SUPD = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function sup(n) { return String(n).split("").map(function (c) { return SUPD[c] || c; }).join(""); }
  function dec(s) { return Chem.isEN() ? s : String(s).replace(/\./g, ","); }
  function alpha(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
  }

  /* ---------- 8 lớp của lộ trình ---------- */
  Chem.LAYERS = [
    { n: 1, ch: "hatcoban", c: "#e64980", t: LT("Hạt cơ bản", "Elementary particles"), d: LT("1A đã chứng minh: quark, lepton, các lực, lượng tử · 1B: câu hỏi mở & giả thuyết", "1A proven: quarks, leptons, forces, quantum rules · 1B: open questions & hypotheses"), s: "< 10⁻¹⁸ m" },
    { n: 2, ch: "nhan", c: "#fd7e14", t: LT("Proton, neutron & hạt nhân", "Protons, neutrons & nuclei"), d: LT("2A đã chứng minh: lực hạt nhân, phóng xạ, phân hạch, nhiệt hạch · 2B: câu hỏi mở & giả thuyết", "2A proven: nuclear force, radioactivity, fission, fusion · 2B: open questions & hypotheses"), s: "10⁻¹⁵ – 10⁻¹⁴ m" },
    { n: 3, ch: "l3a", c: "#fab005", t: LT("Nguyên tử & nguyên tố", "Atoms & elements"), d: LT("3A đã chứng minh: mây electron, 118 nguyên tố, bảng tuần hoàn · 3B: câu hỏi mở & giả thuyết", "3A proven: electron clouds, 118 elements, the periodic table · 3B: open questions & hypotheses"), s: "10⁻¹⁰ m" },
    { n: 4, ch: "l4a", c: "#40c057", t: LT("Phân tử & tinh thể", "Molecules & crystals"), d: LT("4A đã chứng minh: liên kết, hình dạng phân tử, tinh thể, bán dẫn, siêu dẫn · 4B: câu hỏi mở & giả thuyết", "4A proven: bonds, molecular shapes, crystals, semiconductors, superconductors · 4B: open questions & hypotheses"), s: "10⁻¹⁰ – 10⁻⁷ m" },
    { n: 5, ch: "l5a", c: "#15aabf", t: LT("Chất & phản ứng", "Substances & reactions"), d: LT("5A đã chứng minh: hỗn hợp, thể, phản ứng, năng lượng, cân bằng, pin · 5B: câu hỏi mở & giả thuyết", "5A proven: mixtures, states, reactions, energy, equilibrium, batteries · 5B: open questions & hypotheses"), s: "10⁻⁶ m →" },
    { n: 6, ch: "l6a", c: "#4c6ef5", t: LT("Sự sống", "Life"), d: LT("6A đã chứng minh: tế bào, DNA, tiến hoá, cơ thể, não · 6B: câu hỏi mở & giả thuyết", "6A proven: cells, DNA, evolution, the body, the brain · 6B: open questions & hypotheses"), s: "10⁻⁹ – 10² m" },
    { n: 7, ch: "l7a", c: "#7950f2", t: LT("Trái Đất", "Earth"), d: LT("7A đã chứng minh: lòng đất, mảng kiến tạo, khí quyển, đại dương, lịch sử Trái Đất · 7B: câu hỏi mở & giả thuyết", "7A proven: Earth's interior, plate tectonics, atmosphere, oceans, Earth history · 7B: open questions & hypotheses"), s: "10⁷ m" },
    { n: 8, ch: "l8a", c: "#be4bdb", t: LT("Vũ trụ", "The universe"), d: LT("8A đã chứng minh: hành tinh, sao, thiên hà, Vụ Nổ Lớn · 8B: câu hỏi mở & giả thuyết", "8A proven: planets, stars, galaxies, the Big Bang · 8B: open questions & hypotheses"), s: "→ 10²⁷ m" }
  ];

  W.roadmap = function (el, props) {
    var at = props.at || 1;
    el.appendChild(h("div.wt", { html: LT("🧭 Lộ trình 8 lớp: từ nhỏ nhất đến lớn nhất", "🧭 The 8-layer path: from the smallest to the largest") }));
    var list = h("div.rmap"); el.appendChild(list);
    Chem.LAYERS.forEach(function (L) {
      var ready = L.ch && Chem.LAYOUT[L.ch];
      var row = h(ready ? "a.rrow" : "div.rrow", ready ? { href: "#/chapter/" + L.ch } : {});
      if (L.n === at) row.classList.add("on");
      row.innerHTML = '<span class="rn" style="background:' + L.c + '">' + L.n + "</span><span class=\"rt\"><b>" + L.t + "</b><small>" + L.d + "</small></span>" +
        '<span class="rs">' + L.s + "<br><em>" + (L.n === at ? LT("📍 bạn ở đây", "📍 you are here") : ready ? LT("đã có", "ready") : LT("sắp có", "coming")) + "</em></span>";
      list.appendChild(row);
    });
  };

  /* ---------- Thang kích thước ---------- */
  // [log10(kích thước, m), tên VI, tên EN, lớp, 1 = giả thuyết / chỉ là giới hạn trên]
  var OBJ = [
    [-34.79, "Độ dài Planck (giả thuyết)", "Planck length (hypothetical)", 1, 1],
    [-18, "electron, quark: < 10⁻¹⁸ m", "electron, quark: < 10⁻¹⁸ m", 1, 1],
    [-14.77, "Proton", "Proton", 2],
    [-13.82, "Hạt nhân uranium", "Uranium nucleus", 2],
    [-9.97, "Nguyên tử hydrogen", "Hydrogen atom", 3],
    [-9.55, "Phân tử nước", "Water molecule", 4],
    [-8.7, "Chuỗi DNA (bề ngang)", "DNA strand (width)", 6],
    [-7, "Virus cúm", "Flu virus", 6],
    [-5.7, "Vi khuẩn", "Bacterium", 6],
    [-5.12, "Hồng cầu", "Red blood cell", 6],
    [-4.15, "Sợi tóc (bề ngang)", "Human hair (width)", 6],
    [-3.5, "Hạt muối ăn", "Grain of salt", 5],
    [-2.5, "Con kiến", "Ant", 6],
    [0.23, "Con người", "Human", 6],
    [3.95, "Núi Everest (chiều cao)", "Mount Everest (height)", 7],
    [7.1, "Trái Đất", "Earth", 7],
    [9.14, "Mặt Trời", "The Sun", 8],
    [11.48, "Quỹ đạo Trái Đất", "Earth's orbit", 8],
    [12.95, "Hệ Mặt Trời (tới Sao Hải Vương)", "Solar System (to Neptune)", 8],
    [16.6, "Tới ngôi sao gần nhất", "To the nearest star", 8],
    [21, "Dải Ngân Hà", "Milky Way", 8],
    [22.98, "Nhóm Thiên hà Địa phương", "Local Group of galaxies", 8],
    [26.94, "Vũ trụ quan sát được", "Observable universe", 8]
  ];
  var UNITS = [[-15, "fm"], [-12, "pm"], [-9, "nm"], [-6, "µm"], [-3, "mm"], [0, "m"], [3, "km"]];
  function grp(x) { // số lớn: nhóm 3 chữ số
    var r = String(Math.round(+x.toPrecision(2)));
    return r.replace(/\B(?=(\d{3})+(?!\d))/g, Chem.isEN() ? "," : "\u202f");
  }
  function fmtLen(e) {
    var v = Math.pow(10, e);
    if (e < -15.5) return "10" + sup(Math.round(e)) + " m";
    if (e < 4.5) {
      var u = UNITS[0];
      UNITS.forEach(function (x) { if (e >= x[0] - 0.0001) u = x; });
      return dec(+(v / Math.pow(10, u[0])).toPrecision(2) + "") + " " + u[1];
    }
    if (e < 15.5) return "10" + sup(Math.round(e)) + " m";
    var ly = v / 9.46e15;
    if (ly < 1e6) return (ly >= 1000 ? grp(ly) : dec(+ly.toPrecision(2) + "")) + LT(" năm ánh sáng", " light-years");
    if (ly < 1e9) return dec(+(ly / 1e6).toPrecision(2) + "") + LT(" triệu năm ánh sáng", " million light-years");
    return dec(+(ly / 1e9).toPrecision(2) + "") + LT(" tỉ năm ánh sáng", " billion light-years");
  }
  var JUMP = { 1: -18, 2: -14.4, 3: -9.8, 4: -9.2, 5: -3.3, 6: -5.4, 7: 7.3, 8: 21.3 };

  W.zoom = function (el, props) {
    var e = props.at != null ? props.at : 0, target = null, auto = false;
    el.appendChild(h("div.wt", { html: LT("🔭 Phóng to – thu nhỏ: từ độ dài Planck đến cả vũ trụ", "🔭 Zoom: from the Planck length to the whole universe") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.66, maxH: 320, minH: 210 });
    var ro = h("div.readout"); el.appendChild(ro);
    var sl = ui.slider(LT("Thước đo dài", "Scale bar"), -35, 27, 0.05, e, function (x) { auto = false; target = null; e = x; }, function (x) { return "10" + sup(Math.round(x)) + " m"; });
    el.appendChild(sl);
    var chips = h("div.row", { style: { marginTop: "6px" } });
    Chem.LAYERS.forEach(function (L) {
      var b = ui.btn(L.n, function () { auto = false; target = JUMP[L.n]; }, "sm");
      b.style.background = alpha(L.c, 0.22); b.title = L.t; chips.appendChild(b);
    });
    var ab = ui.btn(LT("▶ Tự động", "▶ Auto"), function () { auto = !auto; target = null; ab.innerHTML = auto ? LT("⏸ Dừng", "⏸ Stop") : LT("▶ Tự động", "▶ Auto"); }, "sm");
    chips.appendChild(ab);
    el.appendChild(chips);
    el.appendChild(h("p.hint", { html: LT("Kéo thanh trượt hoặc bấm số lớp 1–8. Mỗi nấc là ×10. Vòng nét đứt: kích thước chưa đo được hoặc chỉ là giả thuyết.", "Drag the slider or press a layer number 1–8. Each step is ×10. Dashed rings: sizes not yet measured, or hypothetical.") }));
    var dir = -1, lastRo = "";
    ui.loop(C.cv, function (dt) {
      if (auto) { e += dir * dt * 2.2; if (e < -35) { e = -35; dir = 1; } if (e > 27) { e = 27; dir = -1; } sl.set(+e.toFixed(2)); }
      else if (target != null) { var d = target - e; e += d * Math.min(1, dt * 4); if (Math.abs(d) < 0.01) { e = target; target = null; } sl.set(+e.toFixed(2)); }
      var th = ui.theme(), ctx = C.ctx, Wd = C.w, Hh = C.h;
      ctx.clearRect(0, 0, Wd, Hh);
      if (e > 8.5) { // nền sao cho tầm vũ trụ
        ctx.fillStyle = alpha("#ffffff", th.dark ? 0.5 : 0.0);
        for (var s = 0; s < 40; s++) { ctx.fillRect((s * 97.3) % Wd, (s * 53.1) % (Hh - 30), 1.2, 1.2); }
      }
      var bar = Wd * 0.3, base = Hh - 34, cx = Wd / 2, best = OBJ[0], bd = 99, i, o, dpx;
      for (i = 0; i < OBJ.length; i++) { var dd = Math.abs(OBJ[i][0] - (e - 0.25)); if (dd < bd) { bd = dd; best = OBJ[i]; } }
      var inside = []; // nhãn ghi bên trong vòng khi phía trên không đủ chỗ
      for (i = OBJ.length - 1; i >= 0; i--) {
        o = OBJ[i]; dpx = bar * Math.pow(10, o[0] - e);
        if (dpx < 1.5 || dpx > Hh * 6) continue;
        var col = Chem.LAYERS[o[3] - 1].c, r = dpx / 2;
        ctx.beginPath(); ctx.arc(cx, base - r, r, 0, 7);
        ctx.fillStyle = alpha(col, o[4] ? 0.06 : 0.16); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 1.6;
        if (o[4]) ctx.setLineDash([5, 4]);
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = th.text; ctx.font = "600 12px system-ui"; ctx.textAlign = "center";
        if (dpx > 16 && base - dpx - 3 >= 14) { ctx.textBaseline = "bottom"; ctx.fillText(LT(o[1], o[2]), cx, base - dpx - 3); }
        else if (dpx > 16 && (o === best || (dpx > 60 && base - dpx >= -2))) inside.push([o, Math.max(5, base - dpx + 6)]);
      }
      inside.forEach(function (x, k) {
        ctx.fillStyle = th.text; ctx.font = (x[0] === best ? "700" : "600") + " 12px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillText(LT(x[0][1], x[0][2]), cx, x[1] + (k && Math.abs(x[1] - inside[k - 1][1]) < 14 ? 15 : 0));
      });
      // thước
      ctx.strokeStyle = th.text; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(cx - bar / 2, base + 12); ctx.lineTo(cx + bar / 2, base + 12);
      ctx.moveTo(cx - bar / 2, base + 7); ctx.lineTo(cx - bar / 2, base + 17); ctx.moveTo(cx + bar / 2, base + 7); ctx.lineTo(cx + bar / 2, base + 17); ctx.stroke();
      ctx.fillStyle = th.text; ctx.font = "700 12px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      ctx.fillText(fmtLen(e), cx, base + 19);
      var L = Chem.LAYERS[best[3] - 1];
      var html = LT("<div><small>Thước dài</small><b>", "<div><small>Scale bar</small><b>") + "10" + sup(Math.round(e)) + " m</b></div>" +
        LT("<div><small>Gần với</small><b style='font-size:13px'>", "<div><small>Close to</small><b style='font-size:13px'>") + LT(best[1], best[2]) + "</b></div>" +
        LT("<div><small>Thuộc lớp</small><b style='font-size:13px'>", "<div><small>Layer</small><b style='font-size:13px'>") + '<span style="color:' + L.c + '">●</span> ' + L.n + " · " + L.t + "</b></div>";
      if (html !== lastRo) { ro.innerHTML = html; lastRo = html; }
    });
  };

  /* ---------- Mô hình Chuẩn ---------- */
  var COL = { q: "#9775fa", l: "#40c057", b: "#ff6b6b", h: "#fcc419", g: "#868e96" };
  // ký hiệu, tên VI, tên EN, khối lượng, điện tích, spin, loại, thế hệ, năm phát hiện, ghi chú VI, ghi chú EN
  var PT = [
    ["u", "quark up (lên)", "up quark", "2,2 MeV", "+⅔", "½", "q", 1, "1968", "Proton có 2 quark u, neutron có 1. Là quark nhẹ nhất.", "A proton has 2 up quarks, a neutron has 1. The lightest quark."],
    ["c", "quark charm (duyên)", "charm quark", "1,27 GeV", "+⅔", "½", "q", 2, "1974", "Phát hiện năm 1974 qua hạt J/ψ – hai nhóm ở hai bờ nước Mỹ cùng công bố trong một tuần.", "Discovered in 1974 through the J/ψ particle – two teams on opposite coasts of the USA announced it in the same week."],
    ["t", "quark top (đỉnh)", "top quark", "172,6 GeV", "+⅔", "½", "q", 3, "1995", "Nặng nhất trong mọi hạt cơ bản đã biết, gần bằng cả một nguyên tử vàng. Chỉ sống khoảng 5×10⁻²⁵ s.", "The heaviest known elementary particle, almost as heavy as a whole gold atom. It lives only about 5×10⁻²⁵ s."],
    ["g", "gluon", "gluon", "0", "0", "1", "b", 0, "1979", "Truyền lực mạnh, “dán” các quark lại với nhau. Có 8 loại gluon và bản thân chúng cũng mang tích màu.", "Carries the strong force and “glues” quarks together. There are 8 kinds, and they carry colour charge themselves."],
    ["H", "boson Higgs", "Higgs boson", "125 GeV", "0", "0", "h", 0, "2012", "Dấu hiệu của trường Higgs – trường cho các hạt cơ bản khối lượng. Tìm thấy tại CERN ngày 4/7/2012.", "The sign of the Higgs field – the field that gives elementary particles their mass. Found at CERN on 4 July 2012."],
    ["d", "quark down (xuống)", "down quark", "4,7 MeV", "−⅓", "½", "q", 1, "1968", "Proton có 1 quark d, neutron có 2. Trong phân rã beta, một quark d biến thành quark u.", "A proton has 1 down quark, a neutron has 2. In beta decay a down quark turns into an up quark."],
    ["s", "quark strange (lạ)", "strange quark", "93 MeV", "−⅓", "½", "q", 2, "1947/1968", "Các hạt “lạ” chứa quark s được thấy trong tia vũ trụ từ 1947, trước cả khi có ý tưởng quark.", "“Strange” particles containing it were seen in cosmic rays from 1947, before the quark idea existed."],
    ["b", "quark bottom (đáy)", "bottom quark", "4,19 GeV", "−⅓", "½", "q", 3, "1977", "Phát hiện tại Fermilab (Mỹ) năm 1977 qua hạt upsilon.", "Discovered at Fermilab (USA) in 1977 through the upsilon particle."],
    ["γ", "photon", "photon", "0", "0", "1", "b", 0, "1905", "Hạt ánh sáng, truyền lực điện từ – lực đứng sau mọi liên kết và phản ứng hoá học.", "The particle of light; it carries the electromagnetic force – the force behind every chemical bond and reaction."],
    ["e", "electron", "electron", "0,511 MeV", "−1", "½", "l", 1, "1897", "Hạt của hoá học: liên kết hoá học là chuyện electron được chia sẻ hay chuyển đi. Chưa từng thấy electron phân rã.", "The particle of chemistry: chemical bonds are about electrons being shared or transferred. No electron has ever been seen to decay."],
    ["μ", "muon", "muon", "105,7 MeV", "−1", "½", "l", 2, "1936", "“Electron béo”, nặng gấp ~207 lần, sống 2,2 µs. Sinh ra từ tia vũ trụ – cứ khoảng mỗi giây có một muon xuyên qua bàn tay bạn.", "A “heavy electron”, ~207 times heavier, living 2.2 µs. Made by cosmic rays – roughly one passes through your hand every second."],
    ["τ", "tau", "tau", "1,777 GeV", "−1", "½", "l", 3, "1975", "Nặng gấp ~3500 lần electron, sống chưa tới một phần nghìn tỉ giây.", "About 3500 times heavier than the electron; lives less than a trillionth of a second."],
    ["Z", "boson Z", "Z boson", "91,2 GeV", "0", "1", "b", 0, "1983", "Một trong hai hạt truyền lực yếu. Phát hiện tại CERN năm 1983.", "One of the two carriers of the weak force. Discovered at CERN in 1983."],
    ["νₑ", "neutrino electron", "electron neutrino", "< 1 eV", "0", "½", "l", 1, "1956", "Gần như không tương tác với gì: mỗi giây hàng chục tỉ neutrino từ Mặt Trời xuyên qua mỗi cm² cơ thể bạn.", "Barely interacts with anything: every second tens of billions of solar neutrinos pass through each cm² of your body."],
    ["ν_μ", "neutrino muon", "muon neutrino", "< 1 eV", "0", "½", "l", 2, "1962", "Neutrino có thể “đổi loại” khi bay (dao động neutrino) – bằng chứng chúng có khối lượng (Nobel 2015).", "Neutrinos change type as they travel (neutrino oscillation) – proof that they have mass (Nobel Prize 2015)."],
    ["ν_τ", "neutrino tau", "tau neutrino", "< 1 eV", "0", "½", "l", 3, "2000", "Hạt cuối cùng trong nhóm vật chất được thấy trực tiếp (Fermilab, 2000).", "The last matter particle to be seen directly (Fermilab, 2000)."],
    ["W", "boson W", "W boson", "80,4 GeV", "±1", "1", "b", 0, "1983", "Truyền lực yếu: gây phân rã beta và giúp Mặt Trời “đốt” hydrogen thành helium.", "Carries the weak force: it causes beta decay and lets the Sun “burn” hydrogen into helium."]
  ];
  var GRAV = ["G", "graviton", "graviton", LT("0 (dự đoán)", "0 (predicted)"), "0", "2", "g", 0, LT("chưa thấy", "not found"), "Hạt giả định truyền lực hấp dẫn. Sóng hấp dẫn đã được đo (2015), nhưng chưa ai phát hiện một graviton riêng lẻ.", "The hypothetical carrier of gravity. Gravitational waves were measured in 2015, but no single graviton has ever been detected."];
  var KIND = { q: LT("Quark", "Quark"), l: LT("Lepton", "Lepton"), b: LT("Boson truyền lực", "Force-carrier boson"), h: LT("Boson vô hướng", "Scalar boson"), g: LT("Giả thuyết", "Hypothetical") };
  function shortName(p) {
    if (p[6] === "q") return p[2].replace(" quark", "");
    if (p[0].charAt(0) === "ν") return "neutrino";
    if (p[0] === "H") return "Higgs";
    if (p[0] === "Z" || p[0] === "W") return "boson";
    return Chem.isEN() ? p[2] : p[1];
  }
  function symHTML(s) { return s.replace(/_(.+)$/, "<sub>$1</sub>"); }

  W.particles = function (el, props) {
    var sel = props.sel || "e", filt = props.focus || "all";
    el.appendChild(h("div.wt", { html: LT("🧩 Mô hình Chuẩn: 17 hạt cơ bản đã biết", "🧩 The Standard Model: the 17 known elementary particles") }));
    var seg = ui.seg([["all", LT("Tất cả", "All")], ["q", "Quark"], ["l", "Lepton"], ["b", "Boson"], ["1", LT("Vật chất thường", "Everyday matter")]], filt, function (v) { filt = v; paint(); });
    el.appendChild(seg);
    var grid = h("div.pgrid"); el.appendChild(grid);
    ["I", "II", "III", "", ""].forEach(function (t, i) { grid.appendChild(h("div.gh", { text: i < 3 ? LT("Thế hệ ", "Gen. ") + t : (i === 3 ? LT("Lực", "Forces") : "") })); });
    var cells = [];
    function cell(p, hyp) {
      var c = h("div.pcell" + (hyp ? ".hyp" : ""), { html: "<b>" + symHTML(p[0]) + "</b><small>" + shortName(p) + "</small><small>" + dec(p[3]) + "</small>" });
      c.style.borderTopColor = COL[p[6]];
      if (!hyp) c.style.background = alpha(COL[p[6]], 0.14);
      c.addEventListener("click", function () { sel = p[0]; paint(); });
      cells.push([c, p]);
      return c;
    }
    PT.forEach(function (p) { grid.appendChild(cell(p)); if (p[0] === "γ" || p[0] === "Z" || p[0] === "W") grid.appendChild(h("div")); });
    if (props.hyp !== false) {
      var row = h("div.pgrid", { style: { marginTop: "5px" } });
      row.appendChild(h("div.gh", { html: LT("Giả thuyết →", "Hypothetical →"), style: { gridColumn: "1 / 5", textAlign: "right", alignSelf: "center" } }));
      row.appendChild(cell(GRAV, true));
      el.appendChild(row);
    }
    var info = h("div.pinfo"); el.appendChild(info);
    function paint() {
      cells.forEach(function (x) {
        var p = x[1], on = filt === "all" || (filt === "1" ? (p[0] === "u" || p[0] === "d" || p[0] === "e" || p[0] === "γ" || p[0] === "g") : (filt === "b" ? (p[6] === "b" || p[6] === "h" || p[6] === "g") : p[6] === filt));
        x[0].classList.toggle("dim", !on);
        x[0].classList.toggle("on", p[0] === sel);
      });
      var p = PT.concat([GRAV]).filter(function (x) { return x[0] === sel; })[0];
      var hyp = p === GRAV;
      info.innerHTML = '<div class="pi-h"><span class="pi-s" style="color:' + COL[p[6]] + '">' + symHTML(p[0]) + "</span><div><b>" + (Chem.isEN() ? p[2] : p[1]) + "</b><br><small>" + KIND[p[6]] + (p[7] ? " · " + LT("thế hệ ", "generation ") + ["I", "II", "III"][p[7] - 1] : "") + "</small> " +
        (hyp ? '<span class="st st-hyp">' + LT("Giả thuyết", "Hypothesis") + "</span>" : '<span class="st st-ok">' + LT("Đã xác nhận", "Confirmed") + "</span>") + "</div></div>" +
        '<div class="readout"><div><small>' + LT("Khối lượng", "Mass") + "</small><b>" + dec(p[3]) + "</b></div><div><small>" + LT("Điện tích", "Charge") + "</small><b>" + p[4] + "</b></div><div><small>Spin</small><b>" + p[5] + "</b></div><div><small>" + LT("Phát hiện", "Discovered") + "</small><b>" + p[8] + "</b></div></div>" +
        '<p class="hint" style="margin-top:0">' + LT(p[9], p[10]) + "</p>";
    }
    paint();
    el.appendChild(h("p.hint", { html: LT("Bấm vào một ô để xem chi tiết. Khối lượng ghi theo đơn vị năng lượng (E = mc²): 1 GeV ≈ khối lượng một proton. Điện tích tính theo điện tích của proton.", "Tap a cell for details. Masses are given as energies (E = mc²): 1 GeV ≈ the mass of one proton. Charges are in units of the proton's charge.") }));
  };

  /* ---------- Lắp ghép quark thành hadron ---------- */
  var QK = { u: { q: 2, m: 2.16 }, d: { q: -1, m: 4.7 }, s: { q: -1, m: 92.9 }, "ū": { q: -2, m: 2.16 }, "d̄": { q: 1, m: 4.7 }, "s̄": { q: 1, m: 92.9 } };
  // khoá: các quark đã sắp xếp → [ký hiệu, tên VI, tên EN, khối lượng MeV, thời gian sống VI, EN, ghi chú VI, EN]
  var HAD = {
    uuu: ["Δ⁺⁺", "delta cộng cộng", "delta-plus-plus", 1232, "≈ 6×10⁻²⁴ s", "≈ 6×10⁻²⁴ s", "Ba quark giống hệt nhau – chính hạt này buộc các nhà vật lí phải nghĩ ra “tích màu” để không vi phạm nguyên lí Pauli.", "Three identical quarks – this particle forced physicists to invent “colour charge” so as not to break the Pauli principle."],
    uud: ["p", "proton", "proton", 938.3, "bền (> 10³⁴ năm)", "stable (> 10³⁴ years)", "Hạt nhân của nguyên tử hydrogen. Mọi nguyên tử đều có proton trong hạt nhân.", "The nucleus of a hydrogen atom. Every atom has protons in its nucleus."],
    udd: ["n", "neutron", "neutron", 939.6, "≈ 15 phút khi đứng riêng; bền trong hạt nhân", "≈ 15 min when free; stable inside nuclei", "Không mang điện. Đứng riêng thì tự phân rã thành proton + electron + phản neutrino.", "No charge. On its own it decays into a proton + electron + antineutrino."],
    ddd: ["Δ⁻", "delta trừ", "delta-minus", 1232, "≈ 6×10⁻²⁴ s", "≈ 6×10⁻²⁴ s", "Họ hàng nặng và rất ngắn ngủi của neutron.", "A heavy, very short-lived cousin of the neutron."],
    uus: ["Σ⁺", "sigma cộng", "sigma-plus", 1189.4, "8×10⁻¹¹ s", "8×10⁻¹¹ s", "Một “hyperon”: hadron có quark lạ.", "A “hyperon”: a hadron containing a strange quark."],
    uds: ["Λ⁰", "lambda", "lambda", 1115.7, "2,6×10⁻¹⁰ s", "2.6×10⁻¹⁰ s", "Cùng thành phần uds còn có Σ⁰ (1193 MeV): cùng nguyên liệu, khác cách sắp xếp spin.", "The same recipe uds also gives Σ⁰ (1193 MeV): same ingredients, different spin arrangement."],
    dds: ["Σ⁻", "sigma trừ", "sigma-minus", 1197.4, "1,5×10⁻¹⁰ s", "1.5×10⁻¹⁰ s", "Một hyperon mang điện âm.", "A negatively charged hyperon."],
    uss: ["Ξ⁰", "xi không", "xi-zero", 1314.9, "2,9×10⁻¹⁰ s", "2.9×10⁻¹⁰ s", "Có hai quark lạ.", "Contains two strange quarks."],
    dss: ["Ξ⁻", "xi trừ", "xi-minus", 1321.7, "1,6×10⁻¹⁰ s", "1.6×10⁻¹⁰ s", "Có hai quark lạ.", "Contains two strange quarks."],
    sss: ["Ω⁻", "omega trừ", "omega-minus", 1672.5, "8×10⁻¹¹ s", "8×10⁻¹¹ s", "Gell-Mann dự đoán hạt này năm 1962, hai năm sau người ta tìm thấy đúng như dự đoán – chiến thắng lớn của mô hình quark.", "Gell-Mann predicted it in 1962 and it was found two years later exactly as predicted – a big win for the quark model."],
    "uū": ["π⁰", "pion trung hoà", "neutral pion", 135, "8,4×10⁻¹⁷ s", "8.4×10⁻¹⁷ s", "Thực ra π⁰ là “chồng chập” của uū và dd̄ – một nét kì lạ của lượng tử.", "π⁰ is really a quantum “superposition” of uū and dd̄."],
    "dd̄": ["π⁰", "pion trung hoà", "neutral pion", 135, "8,4×10⁻¹⁷ s", "8.4×10⁻¹⁷ s", "Thực ra π⁰ là “chồng chập” của uū và dd̄ – một nét kì lạ của lượng tử.", "π⁰ is really a quantum “superposition” of uū and dd̄."],
    "ud̄": ["π⁺", "pion dương", "positive pion", 139.6, "2,6×10⁻⁸ s", "2.6×10⁻⁸ s", "Meson nhẹ nhất mang điện. Trao đổi pion là một phần lí do proton và neutron hút nhau trong hạt nhân (lớp 2).", "The lightest charged meson. Exchanging pions is part of why protons and neutrons attract in a nucleus (layer 2)."],
    "dū": ["π⁻", "pion âm", "negative pion", 139.6, "2,6×10⁻⁸ s", "2.6×10⁻⁸ s", "Phản hạt của π⁺.", "The antiparticle of π⁺."],
    "us̄": ["K⁺", "kaon dương", "positive kaon", 493.7, "1,2×10⁻⁸ s", "1.2×10⁻⁸ s", "Một trong những hạt “lạ” đầu tiên thấy trong tia vũ trụ.", "One of the first “strange” particles seen in cosmic rays."],
    "ds̄": ["K⁰", "kaon trung hoà", "neutral kaon", 497.6, "≈ 10⁻¹⁰ – 5×10⁻⁸ s", "≈ 10⁻¹⁰ – 5×10⁻⁸ s", "Kaon trung hoà là nơi đầu tiên (1964) người ta thấy vật chất và phản vật chất cư xử hơi khác nhau.", "Neutral kaons are where (in 1964) matter and antimatter were first seen to behave slightly differently."],
    "sū": ["K⁻", "kaon âm", "negative kaon", 493.7, "1,2×10⁻⁸ s", "1.2×10⁻⁸ s", "Phản hạt của K⁺.", "The antiparticle of K⁺."],
    "sd̄": ["K̄⁰", "phản kaon trung hoà", "neutral antikaon", 497.6, "≈ 10⁻¹⁰ – 5×10⁻⁸ s", "≈ 10⁻¹⁰ – 5×10⁻⁸ s", "Phản hạt của K⁰.", "The antiparticle of K⁰."],
    "ss̄": ["φ", "meson phi", "phi meson", 1019.5, "1,5×10⁻²² s", "1.5×10⁻²² s", "Quark lạ và phản quark lạ của chính nó.", "A strange quark with its own antiquark."]
  };
  function nfc(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k.normalize("NFC")] = o[k]; }); return r; }
  QK = nfc(QK); HAD = nfc(HAD);
  function qk(q) { return QK[q.normalize("NFC")]; }
  var THIRD = { "-2": "−⅔", "-1": "−⅓", "1": "+⅓", "2": "+⅔" };
  function chargeStr(t) { return t % 3 === 0 ? (t > 0 ? "+" : t < 0 ? "−" : "") + Math.abs(t / 3) : THIRD[t] || (t + "/3"); }

  W.hadron = function (el, props) {
    var mode = props.mode || "b", Q = (props.q || ["u", "u", "d"]).slice(), A = ["u", "d̄"], t0 = 0;
    var BASE = props.s === false ? ["u", "d"] : ["u", "d", "s"];
    el.appendChild(h("div.wt", { html: LT("🔴🟢🔵 Lắp ghép quark thành hạt", "🔴🟢🔵 Build particles from quarks") }));
    var ms = ui.seg([["b", LT("3 quark (baryon)", "3 quarks (baryon)")], ["m", LT("quark + phản quark (meson)", "quark + antiquark (meson)")]], mode, function (v) { mode = v; build(); });
    el.appendChild(ms);
    var slots = h("div.row", { style: { marginTop: "8px" } }); el.appendChild(slots);
    var cw = h("div", { style: { marginTop: "8px" } }); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.55, maxH: 250 });
    var ro = h("div"); el.appendChild(ro);
    function build() {
      slots.innerHTML = "";
      var list = mode === "b" ? Q : A;
      list.forEach(function (q, i) {
        var opts = (mode === "m" && i === 1 ? BASE.map(function (x) { return x + "\u0304"; }) : BASE).map(function (x) { return [x, x]; });
        var sg = ui.seg(opts, q, function (v) { list[i] = v; info(); });
        sg.style.flex = "1"; sg.style.minWidth = "96px";
        slots.appendChild(sg);
      });
      info();
    }
    function key() {
      if (mode === "b") return Q.slice().sort(function (a, b) { return "uds".indexOf(a) - "uds".indexOf(b); }).join("");
      return A[0] + A[1];
    }
    var cur = null;
    function info() {
      var list = mode === "b" ? Q : A, t = 0, m = 0, parts = [];
      list.forEach(function (q) { var k = qk(q); t += k.q; m += k.m; parts.push("(" + chargeStr(k.q) + ")"); });
      var hd = HAD[key().normalize("NFC")];
      cur = hd;
      var pct = hd ? m / hd[3] * 100 : 0;
      ro.innerHTML = '<div class="readout"><div><small>' + LT("Hạt tạo thành", "Particle made") + '</small><b style="font-size:18px">' + (hd ? hd[0] : "?") + "</b> " + (hd ? "<small>" + LT(hd[1], hd[2]) + "</small>" : "") + "</div>" +
        "<div><small>" + LT("Điện tích", "Charge") + "</small><b>" + chargeStr(t) + "</b><small>" + parts.join(" + ") + "</small></div>" +
        (hd ? "<div><small>" + LT("Khối lượng hạt", "Particle mass") + "</small><b>" + dec(String(hd[3])) + " MeV</b><small>" + LT("quark chỉ góp ", "quarks give only ") + dec(pct.toFixed(pct < 10 ? 1 : 0)) + "%</small></div>" +
          "<div><small>" + LT("Thời gian sống", "Lifetime") + "</small><b style='font-size:13px'>" + LT(hd[4], hd[5]) + "</b></div>" : "") + "</div>" +
        '<p class="hint" style="margin-top:0">' + (hd ? LT(hd[6], hd[7]) : "") + " " + LT("Màu đỏ – lục – lam chỉ là cách gọi “tích màu”, không phải màu thật; hạt bền vững luôn “trắng” (trung hoà màu).", "Red – green – blue is just a name for “colour charge”, not real colour; every free particle is “white” (colour-neutral).") + "</p>";
    }
    var CC = ["#ff4d4f", "#40c057", "#339af0"];
    function wavy(ctx, x1, y1, x2, y2, t) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, n = Math.max(6, Math.floor(L / 7));
      ctx.beginPath();
      for (var i = 0; i <= n; i++) { var f = i / n, a = Math.sin(f * Math.PI * n / 2 + t * 8) * 4; var x = x1 + dx * f + nx * a, y = y1 + dy * f + ny * a; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      ctx.stroke();
    }
    ui.loop(C.cv, function (dt, T) {
      t0 += dt;
      var th = ui.theme(), ctx = C.ctx, cx = C.w / 2, cy = C.h / 2, R = Math.min(C.h * 0.44, C.w * 0.3);
      ctx.clearRect(0, 0, C.w, C.h);
      var g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
      g.addColorStop(0, "rgba(255,212,59,0.20)"); g.addColorStop(1, "rgba(255,212,59,0.03)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
      ctx.strokeStyle = alpha("#fab005", 0.5); ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
      var list = mode === "b" ? Q : A, n = list.length, P = [];
      for (var i = 0; i < n; i++) {
        var a = i * Math.PI * 2 / n + Math.sin(T * 0.7 + i) * 0.5, rr = R * (0.45 + 0.12 * Math.sin(T * 1.3 + i * 2));
        P.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a) * 0.9]);
      }
      ctx.strokeStyle = alpha("#fab005", 0.9); ctx.lineWidth = 1.6;
      for (i = 0; i < n; i++) for (var j = i + 1; j < n; j++) wavy(ctx, P[i][0], P[i][1], P[j][0], P[j][1], T + i);
      var rot = Math.floor(T / 1.6); // gluon trao đổi màu: màu xoay vòng nhưng tổng luôn “trắng”
      for (i = 0; i < n; i++) {
        var q = list[i], qd = q.normalize("NFD"), base = qd.charAt(0), anti = qd.length > 1, col = mode === "b" ? CC[(i + rot) % 3] : CC[rot % 3], qr = Math.max(14, R * 0.2);
        ctx.beginPath(); ctx.arc(P[i][0], P[i][1], qr, 0, 7);
        if (anti) { ctx.fillStyle = th.card; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke(); }
        else { ctx.fillStyle = col; ctx.fill(); }
        ctx.fillStyle = anti ? th.text : "#fff"; ctx.font = "700 " + Math.round(qr * 0.95) + "px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(base, P[i][0], P[i][1] - 1);
        if (anti) { ctx.fillRect(P[i][0] - qr * 0.3, P[i][1] - qr * 0.55, qr * 0.6, 2); }
        ctx.fillStyle = th.muted; ctx.font = "600 11px system-ui";
        ctx.fillText(chargeStr(qk(q).q), P[i][0], P[i][1] + qr + 9);
      }
      ctx.fillStyle = th.muted; ctx.font = "11px system-ui"; ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.fillText(LT("〰 gluon", "〰 gluon"), 8, 8);
      ctx.textAlign = "right";
      ctx.fillText(mode === "b" ? LT("đỏ + lục + lam = trắng", "red + green + blue = white") : LT("màu + phản màu = trắng", "colour + anticolour = white"), C.w - 8, 8);
    });
    build();
  };

  /* ---------- Bốn lực cơ bản ---------- */
  var FORCES = [
    { k: "s", c: "#9775fa", n: LT("Lực mạnh", "Strong force"), v: 1, vs: "1", car: "gluon", rng: LT("≈ 10⁻¹⁵ m (cỡ một proton)", "≈ 10⁻¹⁵ m (about one proton)"), on: LT("quark và gluon (hạt có tích màu)", "quarks and gluons (anything with colour charge)"),
      d: LT("Giữ quark trong proton và neutron. Phần “rò rỉ” ra ngoài của nó giữ proton và neutron dính với nhau trong hạt nhân.", "Holds quarks inside protons and neutrons. The part that “leaks” outside holds protons and neutrons together in the nucleus.") },
    { k: "e", c: "#ff6b6b", n: LT("Lực điện từ", "Electromagnetic force"), v: 1 / 137, vs: "1/137", car: "photon", rng: LT("vô hạn (yếu dần theo khoảng cách)", "infinite (weakens with distance)"), on: LT("hạt mang điện", "electrically charged particles"),
      d: LT("Giữ electron quanh hạt nhân và tạo ra MỌI liên kết, phản ứng hoá học, ánh sáng, điện, nam châm. Cảm giác “chạm” vào mặt bàn cũng là lực điện từ.", "Holds electrons around nuclei and creates EVERY chemical bond and reaction, light, electricity and magnets. The feeling of “touching” a table is electromagnetic too.") },
    { k: "w", c: "#fcc419", n: LT("Lực yếu", "Weak force"), v: 1e-6, vs: "10⁻⁶", car: "W⁺, W⁻, Z", rng: LT("≈ 10⁻¹⁸ m", "≈ 10⁻¹⁸ m"), on: LT("mọi quark và lepton", "all quarks and leptons"),
      d: LT("Đổi loại quark (d → u): gây phân rã beta và giúp Mặt Trời biến hydrogen thành helium. Không có nó, Mặt Trời không sáng.", "Changes quark type (d → u): it causes beta decay and lets the Sun turn hydrogen into helium. Without it the Sun would not shine.") },
    { k: "g", c: "#868e96", n: LT("Lực hấp dẫn", "Gravity"), v: 6e-39, vs: "6×10⁻³⁹", car: LT("graviton (giả thuyết)", "graviton (hypothetical)"), rng: LT("vô hạn", "infinite"), on: LT("mọi thứ có khối lượng – năng lượng", "everything with mass–energy"),
      d: LT("Yếu nhất, nhưng chỉ hút chứ không đẩy và cộng dồn theo khối lượng, nên thống trị ở quy mô hành tinh, sao, thiên hà (lớp 7–8). Trong hoá học gần như không có vai trò.", "The weakest, but it only attracts and adds up with mass, so it rules at the scale of planets, stars and galaxies (layers 7–8). It plays almost no role in chemistry.") }
  ];
  W.forces = function (el, props) {
    var sel = props.sel || "e";
    el.appendChild(h("div.wt", { html: LT("⚖️ Bốn lực cơ bản – so sánh độ mạnh", "⚖️ The four fundamental forces – how strong?") }));
    var bars = h("div.fbars"); el.appendChild(bars);
    var info = h("div"); el.appendChild(info);
    var rows = FORCES.map(function (F) {
      var pct = Math.max(3, (40 + Math.log10(F.v)) / 40 * 100);
      var r = h("div.fbar", { html: '<span class="fn">' + F.n + '</span><span class="ft"><i style="width:' + pct + "%;background:" + F.c + '"></i></span><span class="fv">' + dec(F.vs) + "</span>" });
      r.addEventListener("click", function () { sel = F.k; paint(); });
      bars.appendChild(r);
      return [r, F];
    });
    function paint() {
      rows.forEach(function (x) { x[0].classList.toggle("on", x[1].k === sel); });
      var F = FORCES.filter(function (f) { return f.k === sel; })[0];
      info.innerHTML = '<div class="readout"><div><small>' + LT("Hạt truyền lực", "Force carrier") + "</small><b style='font-size:14px'>" + F.car + "</b></div><div><small>" + LT("Tầm tác dụng", "Range") + "</small><b style='font-size:13px'>" + F.rng + "</b></div><div><small>" + LT("Tác dụng lên", "Acts on") + "</small><b style='font-size:13px'>" + F.on + "</b></div></div>" +
        '<p class="hint" style="margin-top:0">' + F.d + (F.k === "e" ? " <b>" + LT("→ Đây là lực của hoá học.", "→ This is the force of chemistry.") + "</b>" : "") + "</p>";
    }
    paint();
    el.appendChild(h("p.hint", { html: LT("Độ mạnh tương đối, so ở khoảng cách cỡ một proton (thang chia theo luỹ thừa của 10 – con số chỉ để hình dung thứ bậc).", "Relative strength, compared at a distance of about one proton (logarithmic scale – the numbers only show the ranking).") }));
  };

  /* ---------- Huỷ cặp electron – positron ---------- */
  W.annihil = function (el, props) {
    var st = 0, t = 0, ang = 0.4;
    el.appendChild(h("div.wt", { html: LT("💥 Vật chất gặp phản vật chất", "💥 Matter meets antimatter") }));
    var cw = h("div"); el.appendChild(cw);
    var C = ui.canvas(cw, { aspect: 0.5, maxH: 230 });
    var ro = h("div.readout"); el.appendChild(ro);
    var row = h("div.row");
    row.appendChild(ui.btn(LT("▶ Cho gặp nhau", "▶ Bring together"), function () { st = 1; t = 0; ang = (Math.random() - 0.5) * 1.1; }, "sm"));
    row.appendChild(ui.btn(LT("↺ Làm lại", "↺ Reset"), function () { st = 0; t = 0; }, "sm"));
    el.appendChild(row);
    function setRo() {
      ro.innerHTML = st < 2
        ? LT("<div><small>Trước</small><b style='font-size:14px'>e⁻ + e⁺</b></div><div><small>Khối lượng</small><b style='font-size:14px'>2 × 0,511 MeV</b></div><div><small>Điện tích tổng</small><b>0</b></div>", "<div><small>Before</small><b style='font-size:14px'>e⁻ + e⁺</b></div><div><small>Mass</small><b style='font-size:14px'>2 × 0.511 MeV</b></div><div><small>Total charge</small><b>0</b></div>")
        : LT("<div><small>Sau</small><b style='font-size:14px'>γ + γ</b></div><div><small>Năng lượng</small><b style='font-size:14px'>2 × 511 keV</b></div><div><small>Điện tích tổng</small><b>0</b></div>", "<div><small>After</small><b style='font-size:14px'>γ + γ</b></div><div><small>Energy</small><b style='font-size:14px'>2 × 511 keV</b></div><div><small>Total charge</small><b>0</b></div>");
    }
    var shown = -1;
    ui.loop(C.cv, function (dt) {
      t += dt;
      if (st === 1 && t > 1.4) { st = 2; t = 0; }
      if (shown !== (st < 2 ? 0 : 1)) { shown = st < 2 ? 0 : 1; setRo(); }
      var th = ui.theme(), ctx = C.ctx, cx = C.w / 2, cy = C.h / 2;
      ctx.clearRect(0, 0, C.w, C.h);
      function ball(x, col, lab) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, cy, 13, 0, 7); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.font = "700 12px system-ui"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(lab, x, cy);
      }
      if (st < 2) {
        var f = st === 1 ? Math.min(1, t / 1.4) : 0, off = (C.w * 0.38) * (1 - f * f) + 13 * f;
        ball(cx - off, "#339af0", "e⁻"); ball(cx + off, "#e03131", "e⁺");
        ctx.fillStyle = th.muted; ctx.font = "12px system-ui"; ctx.textAlign = "center";
        ctx.fillText(LT("electron", "electron"), cx - off, cy + 28); ctx.fillText(LT("positron (phản electron)", "positron (anti-electron)"), cx + off, cy + 28);
      } else {
        var fl = Math.max(0, 1 - t * 1.5);
        if (fl > 0) { var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 60); g.addColorStop(0, "rgba(255,255,200," + fl + ")"); g.addColorStop(1, "rgba(255,212,59,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 60, 0, 7); ctx.fill(); }
        var dist = Math.min(t * 160, C.w * 0.4, (C.h / 2 - 24) / Math.max(0.05, Math.abs(Math.sin(ang) * 0.6)));
        [0, Math.PI].forEach(function (a0) {
          var a = ang + a0, dx = Math.cos(a), dy = Math.sin(a) * 0.6, n = 40;
          ctx.strokeStyle = "#fab005"; ctx.lineWidth = 2; ctx.beginPath();
          for (var i = 0; i <= n; i++) { var s = dist * i / n, w = Math.sin(s / 5 - t * 20) * 5; var x = cx + dx * s - dy * w, y = cy + dy * s + dx * w; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
          ctx.stroke();
          ctx.fillStyle = th.text; ctx.font = "700 13px system-ui"; ctx.textAlign = "center"; ctx.fillText("γ 511 keV", cx + dx * dist, cy + dy * dist - 12);
        });
      }
    });
    el.appendChild(h("p.hint", { html: LT("Electron và positron biến mất hoàn toàn; toàn bộ khối lượng của chúng trở thành năng lượng của hai photon bay ngược chiều nhau (E = mc²). Máy chụp PET trong bệnh viện bắt chính hai photon này.", "The electron and positron vanish completely; all their mass becomes the energy of two photons flying in opposite directions (E = mc²). Hospital PET scanners detect exactly these two photons.") }));
  };
})();
