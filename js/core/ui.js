/* Tiện ích giao diện dùng chung: tạo DOM, canvas HiDPI, vòng lặp hoạt ảnh, thanh trượt,
 * bộ phân tích công thức hoá học, định dạng chỉ số dưới/trên. */
(function () {
  var Chem = (window.Chem = window.Chem || {});
  var ui = (Chem.ui = {});

  /** h('div.cls#id', {on:{click}, html, style}, [children]) */
  ui.h = function (sel, attrs, kids) {
    var m = sel.match(/^([a-z0-9]+)?((?:[.#][\w-]+)*)$/i);
    var el = document.createElement((m && m[1]) || "div");
    if (m && m[2]) m[2].replace(/([.#])([\w-]+)/g, function (_, t, v) { if (t === ".") el.classList.add(v); else el.id = v; });
    attrs = attrs || {};
    for (var k in attrs) {
      var v = attrs[k];
      if (v == null) continue;
      if (k === "on") for (var ev in v) el.addEventListener(ev, v[ev]);
      else if (k === "html") el.innerHTML = v;
      else if (k === "text") el.textContent = v;
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k in el && k !== "list" && k !== "type") { try { el[k] = v; } catch (e) { el.setAttribute(k, v); } }
      else el.setAttribute(k, v);
    }
    (kids || []).forEach(function (c) { if (c != null) el.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return el;
  };
  var h = ui.h;

  ui.esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /** Đọc màu chủ đề từ biến CSS */
  ui.theme = function () {
    var cs = getComputedStyle(document.documentElement);
    function v(n) { return cs.getPropertyValue(n).trim(); }
    return {
      bg: v("--bg"), card: v("--card"), card2: v("--card2"), text: v("--text"), muted: v("--muted"),
      line: v("--line"), accent: v("--accent"), accent2: v("--accent2"), good: v("--good"), bad: v("--bad"), warn: v("--warn"),
      dark: document.documentElement.getAttribute("data-theme-resolved") !== "light"
    };
  };

  /** Canvas tự co giãn theo khung, sắc nét trên màn hình Retina */
  ui.canvas = function (parent, opt) {
    opt = opt || {};
    var cv = h("canvas.wcanvas");
    parent.appendChild(cv);
    var ctx = cv.getContext("2d");
    var api = { cv: cv, ctx: ctx, w: 0, h: 0, dpr: 1, onresize: null };
    function fit() {
      var w = parent.clientWidth || 320;
      var hh = opt.height ? opt.height : Math.round(w * (opt.aspect || 0.6));
      if (opt.maxH) hh = Math.min(hh, opt.maxH);
      if (opt.minH) hh = Math.max(hh, opt.minH);
      var dpr = Math.min(window.devicePixelRatio || 1, 3);
      cv.style.width = w + "px"; cv.style.height = hh + "px";
      cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      api.w = w; api.h = hh; api.dpr = dpr;
      if (api.onresize) api.onresize();
    }
    fit();
    if (window.ResizeObserver) {
      var lastW = parent.clientWidth;
      var ro = new ResizeObserver(function () { if (Math.abs(parent.clientWidth - lastW) > 1) { lastW = parent.clientWidth; fit(); } });
      ro.observe(parent);
    } else window.addEventListener("resize", fit);
    api.fit = fit;
    return api;
  };

  /** Vòng lặp hoạt ảnh – tự dừng khi phần tử bị gỡ khỏi trang, tạm dừng khi tab ẩn */
  ui.loop = function (el, fn) {
    var last = performance.now(), running = true;
    function tick(t) {
      if (!running) return;
      if (!el.isConnected) { running = false; return; }
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      if (!document.hidden) fn(dt, t / 1000);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    return { stop: function () { running = false; } };
  };

  /** Thanh trượt có nhãn */
  ui.slider = function (label, min, max, step, value, onInput, fmt) {
    fmt = fmt || function (x) { return x; };
    var out = h("span.sl-val", { text: fmt(value) });
    var inp = h("input", { type: "range", min: min, max: max, step: step, value: value });
    inp.addEventListener("input", function () { var x = parseFloat(inp.value); out.textContent = fmt(x); onInput(x); });
    var wrap = h("label.slider", {}, [h("span.sl-lab", { html: label }), out, inp]);
    wrap.set = function (x) { inp.value = x; out.textContent = fmt(x); };
    wrap.input = inp;
    return wrap;
  };

  /** Nút chọn dạng phân đoạn */
  ui.seg = function (options, value, onChange) {
    var wrap = h("div.seg");
    options.forEach(function (o) {
      var b = h("button", { type: "button", html: o[1], on: { click: function () { set(o[0]); onChange(o[0]); } } });
      b.dataset.v = o[0];
      wrap.appendChild(b);
    });
    function set(v) { [].forEach.call(wrap.children, function (b) { b.classList.toggle("on", b.dataset.v === String(v)); }); }
    set(value);
    wrap.set = set;
    return wrap;
  };

  ui.btn = function (html, onClick, cls) {
    return h("button.btn" + (cls ? "." + cls.split(" ").join(".") : ""), { type: "button", html: html, on: { click: onClick } });
  };

  ui.select = function (options, value, onChange) {
    var s = h("select.sel");
    options.forEach(function (o) { var op = h("option", { value: o[0], text: o[1] }); if (String(o[0]) === String(value)) op.selected = true; s.appendChild(op); });
    s.addEventListener("change", function () { onChange(s.value); });
    return s;
  };

  /** Dấu thập phân theo ngôn ngữ: phẩy (tiếng Việt), chấm (tiếng Anh) */
  function dec(s) { return Chem.lang && Chem.lang() === "en" ? s : s.replace(".", ","); }
  ui.num = function (x, d) {
    if (x == null || isNaN(x)) return "—";
    if (d == null) d = 3;
    var s = Math.abs(x) >= 1e5 || (Math.abs(x) < 1e-3 && x !== 0) ? ui.sci(x, d) : (+x.toFixed(d)).toString();
    return dec(s);
  };
  ui.sci = function (x, d) {
    if (x === 0) return "0";
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (+m.toFixed(d - 1) >= 10) { m /= 10; e++; }
    return dec((+m.toFixed(d - 1)).toString()) + "×10" + supStr(String(e));
  };

  /* ---------- Chỉ số dưới / trên ---------- */
  var SUB = "₀₁₂₃₄₅₆₇₈₉", SUPD = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function subStr(s) { return s.replace(/\d/g, function (d) { return SUB[+d]; }); }
  function supStr(s) { return s.replace(/\d/g, function (d) { return SUPD[+d]; }).replace(/\+/g, "⁺").replace(/-/g, "⁻"); }
  ui.sub = subStr; ui.sup = supStr;

  /** "CuSO4·5H2O" → "CuSO₄·5H₂O", "Fe^3+" → "Fe³⁺" */
  ui.formula = function (s) {
    s = String(s).trim();
    var charge = "";
    var m = s.match(/\^\{?(\d*[+-])\}?$/);
    if (m) { charge = supStr(m[1]); s = s.slice(0, m.index); }
    var parts = s.split(/[·*]|\.(?=\d|[A-Z])/);
    return parts.map(function (p, i) {
      var lead = "";
      var mm = p.match(/^(\d+)(.*)$/);
      if (mm && i > 0) { lead = mm[1]; p = mm[2]; }
      return lead + p.replace(/([A-Za-z\)\]])(\d+)/g, function (_, a, d) { return a + subStr(d); });
    }).join("·") + charge;
  };

  /* ---------- Bộ phân tích công thức ---------- */
  /** Trả về {counts:{Fe:1,O:2}, charge:0} hoặc ném lỗi tiếng Việt */
  ui.parseFormula = function (input) {
    var s = String(input).trim().replace(/\s+/g, "").replace(/[₀-₉]/g, function (c) { return SUB.indexOf(c); });
    if (!s) throw new Error(Chem.L ? Chem.L("Công thức trống", "Empty formula") : "Công thức trống");
    var charge = 0;
    var cm = s.match(/\^\{?(\d*)([+-])\}?$/);
    if (cm) { charge = (cm[1] ? +cm[1] : 1) * (cm[2] === "+" ? 1 : -1); s = s.slice(0, cm.index); }
    if (s === "e" || s === "e-") return { counts: {}, charge: charge || -1, electron: true };
    var total = {};
    s.split(/[·*]|\.(?=\d|[A-Z(\[])/).forEach(function (part) {
      var mult = 1, mm = part.match(/^(\d+)(.*)$/);
      if (mm) { mult = +mm[1]; part = mm[2]; }
      if (!Number.isSafeInteger(mult) || mult < 1 || !part) throw new Error(Chem.L("Hệ số công thức phải là số nguyên dương", "Formula multiplier must be a positive integer"));
      var c = parseGroup(part);
      if (!Object.keys(c).length) throw new Error(Chem.L("Công thức thiếu nguyên tố", "Formula is missing an element"));
      for (var k in c) {
        var count = (total[k] || 0) + c[k] * mult;
        if (!Number.isSafeInteger(count) || count < 1) throw new Error(Chem.L("Số nguyên tử không hợp lệ", "Invalid atom count"));
        total[k] = count;
      }
    });
    return { counts: total, charge: charge };
  };

  function parseGroup(s) {
    var i = 0, stack = [{}];
    function add(obj, el, n) { obj[el] = (obj[el] || 0) + n; }
    function readNum() {
      var st = i; while (i < s.length && /\d/.test(s[i])) i++;
      var n = st === i ? 1 : +s.slice(st, i);
      if (!Number.isSafeInteger(n) || n < 1) throw new Error(Chem.L("Chỉ số nguyên tử hoặc nhóm phải là số nguyên dương", "Atom or group subscript must be a positive integer"));
      return n;
    }
    while (i < s.length) {
      var ch = s[i];
      if (ch === "(" || ch === "[") { stack.push({}); i++; }
      else if (ch === ")" || ch === "]") {
        i++;
        if (stack.length < 2) throw new Error(Chem.L("Thừa dấu đóng ngoặc", "Unmatched closing bracket"));
        var top = stack.pop(), n = readNum();
        for (var k in top) add(stack[stack.length - 1], k, top[k] * n);
      } else if (/[A-Z]/.test(ch)) {
        var sym = ch; i++;
        while (i < s.length && /[a-z]/.test(s[i])) { sym += s[i]; i++; }
        // thử khớp kí hiệu dài nhất hợp lệ (vd "Co" vs "C"+"o")
        while (sym.length > 1 && !Chem.EL[sym]) { sym = sym.slice(0, -1); i--; }
        if (!Chem.EL[sym]) throw new Error(Chem.L('Không có nguyên tố "', 'Unknown element "') + sym + '"');
        add(stack[stack.length - 1], sym, readNum());
      } else throw new Error(Chem.L('Kí tự không hợp lệ: "', 'Invalid character: "') + ch + '"');
    }
    if (stack.length !== 1) throw new Error(Chem.L("Thiếu dấu đóng ngoặc", "Missing closing bracket"));
    return stack[0];
  }

  ui.molarMass = function (counts) {
    var M = 0;
    for (var k in counts) M += Chem.EL[k].mass * counts[k];
    return M;
  };

  /** Thông báo nổi ngắn */
  ui.toast = function (msg) {
    var t = h("div.toast", { html: msg });
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2200);
  };

  /** Bảng trượt từ dưới lên (bottom sheet) */
  ui.sheet = function (contentEl, opt) {
    opt = opt || {};
    var back = h("div.sheet-back");
    var sh = h("div.sheet", {}, [h("div.sheet-grip"), contentEl]);
    back.appendChild(sh);
    function close() { back.classList.remove("show"); setTimeout(function () { back.remove(); if (opt.onclose) opt.onclose(); }, 250); }
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    var y0 = null;
    sh.querySelector(".sheet-grip").addEventListener("pointerdown", function (e) { y0 = e.clientY; });
    window.addEventListener("pointerup", function (e) { if (y0 != null && e.clientY - y0 > 60) close(); y0 = null; }, { once: false });
    document.body.appendChild(back);
    requestAnimationFrame(function () { back.classList.add("show"); });
    ui._sheetClose = close;
    return { close: close, el: sh };
  };

  /* ---------- Đăng kí & gắn widget ---------- */
  Chem.W = Chem.W || {};
  /** Tìm mọi <div data-w="ten" data-p='{json}'> trong root và khởi tạo */
  Chem.mountWidgets = function (root) {
    [].forEach.call(root.querySelectorAll("[data-w]"), function (el) {
      if (el._mounted) return;
      el._mounted = true;
      var name = el.getAttribute("data-w"), props = {};
      try { props = JSON.parse(el.getAttribute("data-p") || "{}"); } catch (e) { }
      var fn = Chem.W[name];
      el.classList.add("widget");
      if (!fn) { el.innerHTML = '<div class="werr">' + Chem.L("Không tìm thấy mô phỏng: ", "Simulation not found: ") + ui.esc(name) + "</div>"; return; }
      try { fn(el, props); } catch (err) { console.error(err); el.innerHTML = '<div class="werr">' + Chem.L("Lỗi mô phỏng ", "Simulation error ") + ui.esc(name) + ": " + ui.esc(err.message) + "</div>"; }
    });
  };
  /** Tạo chuỗi HTML nhúng widget trong bài học */
  Chem.w = function (name, props, caption) {
    return '<figure class="wfig"><div data-w="' + name + '" data-p=\'' + JSON.stringify(props || {}).replace(/'/g, "&#39;") + "'></div>" +
      (caption ? "<figcaption>" + caption + "</figcaption>" : "") + "</figure>";
  };

  /* ---------- Xử lý chạm/kéo đơn giản ---------- */
  ui.drag = function (el, onMove, onDown, onUp) {
    var active = null;
    el.style.touchAction = "none";
    el.addEventListener("pointerdown", function (e) {
      active = { x: e.clientX, y: e.clientY, id: e.pointerId };
      el.setPointerCapture(e.pointerId);
      if (onDown) onDown(e);
    });
    el.addEventListener("pointermove", function (e) {
      if (!active || e.pointerId !== active.id) return;
      var dx = e.clientX - active.x, dy = e.clientY - active.y;
      active.x = e.clientX; active.y = e.clientY;
      onMove(dx, dy, e);
    });
    function up(e) { if (active && e.pointerId === active.id) { active = null; if (onUp) onUp(e); } }
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };

  /** Vẽ chữ có chỉ số dưới/trên trên canvas (đơn giản: dùng kí tự Unicode) */
  ui.roundRect = function (ctx, x, y, w, hh, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + hh, r); ctx.arcTo(x + w, y + hh, x, y + hh, r);
    ctx.arcTo(x, y + hh, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
})();
