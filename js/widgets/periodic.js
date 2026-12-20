/* Bảng tuần hoàn tương tác + thẻ chi tiết nguyên tố */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, W = Chem.W, LT = Chem.L;

  function lerpColor(a, b, t) {
    var A = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
    var B = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
    return "rgb(" + A.map(function (x, i) { return Math.round(x + (B[i] - x) * t); }).join(",") + ")";
  }
  function ramp(t) {
    t = Math.max(0, Math.min(1, t));
    var stops = ["#5c7cfa", "#22b8cf", "#94d82d", "#fcc419", "#ff6b6b"];
    var k = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1))), f = t * (stops.length - 1) - k;
    return lerpColor(stops[k], stops[k + 1], f);
  }
  var BLOCKC = { s: "#ff8787", p: "#ffd43b", d: "#74c0fc", f: "#b197fc" };
  var STATEC = { s: "#adb5bd", l: "#4dabf7", g: "#ffa8a8" };

  var MODES = {
    cat: { name: LT("Loại", "Category"), color: function (e) { return Chem.CATS[e.cat].color; } },
    block: { name: LT("Khối s/p/d/f", "s/p/d/f block"), color: function (e) { return BLOCKC[e.block]; } },
    en: { name: LT("Độ âm điện", "Electronegativity"), color: function (e) { return e.en == null ? null : ramp((e.en - 0.7) / 3.3); }, range: ["0,7", "3,98"], unit: "Pauling" },
    radius: { name: LT("Bán kính", "Radius"), color: function (e) { return e.radius == null ? null : ramp((e.radius - 31) / (298 - 31)); }, range: ["31 pm", "298 pm"] },
    mass: { name: LT("Khối lượng", "Mass"), color: function (e) { return ramp(Math.log(e.mass) / Math.log(294)); }, range: ["1", "294"] },
    state: { name: LT("Trạng thái (25 °C)", "State (25 °C)"), color: function (e) { return e.Z > 103 ? null : STATEC[e.state]; } },
    radio: { name: LT("Phóng xạ", "Radioactivity"), color: function (e) { return e.radioactive ? "#ff922b" : "#ced4da"; } }
  };
  Chem.ptColor = function (e, mode) { return MODES[mode].color(e) || "#5c6370"; };

  function legend(mode) {
    var L = h("div");
    if (mode === "cat") {
      L.className = "legend";
      for (var k in Chem.CATS) L.appendChild(h("span", { html: '<i style="background:' + Chem.CATS[k].color + '"></i>' + Chem.catName(k) }));
    } else if (mode === "block") {
      L.className = "legend";
      ["s", "p", "d", "f"].forEach(function (b) { L.appendChild(h("span", { html: '<i style="background:' + BLOCKC[b] + LT('"></i>Khối ', "\"></i>Block ") + b })); });
    } else if (mode === "state") {
      L.className = "legend";
      [["s", LT("Rắn", "Solid")], ["l", LT("Lỏng", "Liquid")], ["g", LT("Khí", "Gas")]].forEach(function (b) { L.appendChild(h("span", { html: '<i style="background:' + STATEC[b[0]] + '"></i>' + b[1] })); });
      L.appendChild(h("span", { html: LT('<i style="background:#5c6370"></i>Chưa xác định', "<i style=\"background:#5c6370\"></i>Unknown") }));
    } else if (mode === "radio") {
      L.className = "legend";
      L.appendChild(h("span", { html: LT('<i style="background:#ff922b"></i>Mọi đồng vị đều phóng xạ', "<i style=\"background:#ff922b\"></i>All isotopes radioactive") }));
      L.appendChild(h("span", { html: LT('<i style="background:#ced4da"></i>Có đồng vị bền', "<i style=\"background:#ced4da\"></i>Has stable isotopes") }));
    } else {
      var M = MODES[mode];
      L.appendChild(h("div.grad-legend", { style: { background: "linear-gradient(90deg,#5c7cfa,#22b8cf,#94d82d,#fcc419,#ff6b6b)" } }));
      L.appendChild(h("div.grad-labels", {}, [h("span", { text: M.range[0] }), h("span", { text: M.name + (M.unit ? " (" + M.unit + ")" : "") }), h("span", { text: M.range[1] })]));
      if (mode === "radius") L.appendChild(h("p.hint", { text: LT("Bán kính tính toán (Clementi). Ô xám: không có số liệu.", "Calculated radius (Clementi). Grey: no data.") }));
    }
    return L;
  }

  /** Vẽ bảng tuần hoàn vào el.
   *  props: mode, compact, highlight:[Z...], only:[Z...] (làm mờ phần còn lại), noControls, onPick */
  W.periodic = function (el, props) {
    props = props || {};
    var mode = props.mode || "cat", compact = props.compact != null ? props.compact : false;
    var hl = props.highlight || [], only = props.only || null;
    if (props.title !== false) el.appendChild(h("div.wt", { html: "🧱 " + (props.title || LT("Bảng tuần hoàn", "Periodic table")) + LT(" <small>– chạm vào ô để xem chi tiết</small>", " <small>– tap a cell for details</small>") }));
    var ctr = h("div");
    var leg = h("div");
    if (!props.noControls) {
      ctr.appendChild(ui.seg(Object.keys(MODES).map(function (k) { return [k, MODES[k].name]; }), mode, function (m) { mode = m; paint(); }));
      var tg = h("label", { style: { display: "flex", gap: "6px", alignItems: "center", fontSize: "13px", color: "var(--muted)", marginTop: "8px" } }, [
        h("input", { type: "checkbox", checked: compact, on: { change: function (e) { compact = e.target.checked; grid.classList.toggle("compact", compact); } } }),
        h("span", { text: LT("Thu gọn vừa màn hình", "Fit to screen") })
      ]);
      ctr.appendChild(tg);
    }
    el.appendChild(ctr);
    var wrap = h("div.pt-wrap", { style: { marginTop: "8px" } });
    var grid = h("div.pt" + (compact ? ".compact" : ""));
    wrap.appendChild(grid); el.appendChild(wrap); el.appendChild(leg);

    var cells = {};
    // nhãn nhóm & chu kì được lược bỏ để gọn; dùng tooltip
    Chem.ELEMENTS.forEach(function (e) {
      var row = e.frow ? 8 + e.frow : e.period, col = e.frow ? e.fcol : e.group;
      var c = h("button.el", { type: "button", title: e.name, html: '<span class="z">' + e.Z + '</span><span class="s">' + e.sym + '</span><span class="m">' + (e.mass < 10 ? e.mass.toFixed(2).replace(".", Chem.isEN() ? "." : ",") : Math.round(e.mass)) + "</span>" });
      c.style.gridRow = row; c.style.gridColumn = col;
      c.addEventListener("click", function () { if (props.onPick) props.onPick(e); else Chem.showElement(e.Z); });
      grid.appendChild(c); cells[e.Z] = c;
    });
    var ph1 = h("div.ph", { text: "57–71" }); ph1.style.gridRow = 6; ph1.style.gridColumn = 3;
    var ph2 = h("div.ph", { text: "89–103" }); ph2.style.gridRow = 7; ph2.style.gridColumn = 3;
    var gap = h("div"); gap.style.gridRow = 8; gap.style.gridColumn = "1 / span 18";
    grid.appendChild(ph1); grid.appendChild(ph2); grid.appendChild(gap);

    function paint() {
      Chem.ELEMENTS.forEach(function (e) {
        var c = cells[e.Z];
        c.style.background = Chem.ptColor(e, mode);
        c.classList.toggle("dim", !!only && only.indexOf(e.Z) < 0);
        c.classList.toggle("hl", hl.indexOf(e.Z) >= 0);
      });
      leg.innerHTML = ""; leg.appendChild(legend(mode));
    }
    paint();
    el._setHighlight = function (arr) { hl = arr; paint(); };
  };

  /** Nội dung chi tiết một nguyên tố (dùng cho bottom sheet và trang riêng) */
  Chem.elementCard = function (Z, opt) {
    opt = opt || {};
    var e = Chem.ELEMENTS[Z - 1], cat = Chem.CATS[e.cat];
    var box = h("div.fade-in");
    box.appendChild(h("div.el-head", {}, [
      h("div.el-big", { style: { background: cat.color }, html: '<span class="z">' + e.Z + '</span><span class="s">' + e.sym + '</span><span class="m">' + e.massStr.replace(".", Chem.isEN() ? "." : ",") + "</span>" }),
      h("div", {}, [h("h2", { text: e.name }), h("div.vn", { text: e.vn && !Chem.isEN() ? "Tên Việt: " + e.vn : "" }), h("span.tag", { text: Chem.catName(e.cat) })])
    ]));
    var ROMAN_A = { 1: "IA", 2: "IIA", 13: "IIIA", 14: "IVA", 15: "VA", 16: "VIA", 17: "VIIA", 18: "VIIIA" };
    var groupTxt = e.frow ? LT("Họ ", "Series ") + (e.frow === 1 ? "lanthanide" : "actinide") + LT(" (nhóm IIIB)", " (group IIIB)") : e.group + " (" + (ROMAN_A[e.group] || LT("nhóm B", "group B")) + ")";
    var kv = [
      [LT("Số hiệu Z", "Atomic number Z"), e.Z + " (" + e.Z + "p, " + e.Z + "e)"], [LT("Nguyên tử khối", "Atomic mass"), e.massStr.replace(".", Chem.isEN() ? "." : ",") + (e.radioactive && e.massStr[0] === "(" ? LT(" – đồng vị bền nhất", " – most stable isotope") : "")],
      [LT("Chu kì", "Period"), e.period], [LT("Nhóm", "Group"), groupTxt],
      [LT("Độ âm điện", "Electronegativity"), e.en != null ? String(e.en).replace(".", Chem.isEN() ? "." : ",") : "—"], [LT("Bán kính (tính)", "Radius (calc.)"), e.radius ? e.radius + " pm" : "—"],
      [LT("Trạng thái (25 °C)", "State (25 °C)"), { s: LT("Rắn", "Solid"), l: LT("Lỏng", "Liquid"), g: LT("Khí", "Gas") }[e.state] + (e.Z > 103 ? LT(" (dự đoán)", " (predicted)") : "")], [LT("Khối", "Block"), e.block],
      [LT("Cấu hình electron", "Electron configuration"), Chem.econf.str(Z, { short: true }), true], [LT("e mỗi lớp", "e per shell"), Chem.econf.shells(Z).join(", "), true]
    ];
    box.appendChild(h("div.kv", { html: kv.map(function (x) { return '<div class="' + (x[2] ? "wide" : "") + '"><small>' + x[0] + "</small><b>" + x[1] + "</b></div>"; }).join("") }));
    if (Chem.elNote(e)) box.appendChild(h("div.callout.fun", { html: LT("<b>Có thể bạn chưa biết</b>", "<b>Did you know?</b>") + Chem.elNote(e) }));
    // mô hình Bohr động
    var cw = h("div.widget", { style: { marginTop: "10px" } });
    box.appendChild(cw);
    setTimeout(function () {
      var C = ui.canvas(cw, { aspect: 0.7, maxH: 300 });
      var th = ui.theme(), sh = Chem.econf.shells(Z), N = Math.round(e.mass) - Z;
      ui.loop(C.cv, function (dt, t) {
        C.ctx.clearRect(0, 0, C.w, C.h);
        Chem.drawBohr(C.ctx, C.w / 2, C.h / 2, Math.min(C.w, C.h) / 2 - 6, Z, N, sh, t, th);
      });
    }, 30);
    if (!opt.noLink) box.appendChild(h("a.btn.pri.big-cta", { href: "#/element/" + Z, style: { textAlign: "center" }, text: LT("Xem ô orbital & chi tiết →", "Orbital boxes & details →") }));
    return box;
  };

  Chem.showElement = function (Z) {
    var s = ui.sheet(Chem.elementCard(Z));
    s.el.querySelector("a.btn") && s.el.querySelector("a.btn").addEventListener("click", function () { s.close(); });
  };
})();
