/* Bộ máy quiz cuối bài: trắc nghiệm (o), đúng/sai (tf), điền số (num). Có giải thích từng câu. */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, L = Chem.L;

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function qType(q) { return q.tf != null || typeof q.a === "boolean" ? "tf" : q.num != null ? "num" : "mc"; }
  Chem.qType = qType;

  /** Đọc số người dùng nhập: chấp nhận dấu phẩy thập phân, dấu trừ Unicode, 2,74e-5, 2,74×10^-5, 2,74×10⁻⁵ */
  var SUPC = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+" };
  function parseNum(raw) {
    var s = String(raw).replace(/\s/g, "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/g, function (c) { return SUPC[c]; }).replace(/[−–]/g, "-").replace(",", ".");
    var m = s.match(/^([+-]?\d*\.?\d+)[x×*·]10\^?([+-]?\d+)$/i);
    if (m) return parseFloat(m[1]) * Math.pow(10, +m[2]);
    m = s.match(/^10\^([+-]?\d+)$/);
    if (m) return Math.pow(10, +m[1]);
    var v = Number(s);
    return isNaN(v) ? parseFloat(s) : v;
  }
  Chem.parseNum = parseNum;

  function checkNum(q, raw) {
    var v = parseNum(raw);
    if (isNaN(v)) return null;
    var target = q.num, tol = q.tol != null ? q.tol : 0.02;
    return Math.abs(v - target) <= Math.abs(target) * tol + (q.abs || 1e-9);
  }

  Chem.renderQuiz = function (root, lesson, onFinish) {
    var qs = lesson.quiz.map(function (q) {
      var t = qType(q), item = { q: q, t: t };
      if (t === "mc") { var idx = q.o.map(function (_, i) { return i; }); item.order = q.fixed ? idx : shuffle(idx); }
      return item;
    });
    var i = 0, correct = 0, answers = [];
    root.innerHTML = "";
    var top = h("div.quiz-top", {}, [h("div.bar", {}, [h("i", { style: { width: "0%" } })]), h("span.cnt")]);
    var stage = h("div.fade-in");
    root.appendChild(top); root.appendChild(stage);

    function progress() {
      top.querySelector(".bar i").style.width = (i / qs.length * 100) + "%";
      top.querySelector(".cnt").textContent = Math.min(i + 1, qs.length) + "/" + qs.length;
    }

    function show() {
      progress();
      var it = qs[i], q = it.q, chosen = null, done = false;
      stage.innerHTML = ""; stage.className = "fade-in";
      void stage.offsetWidth;
      stage.appendChild(h("div.qtype", { text: { mc: L("Trắc nghiệm", "Multiple choice"), tf: L("Đúng hay sai?", "True or false?"), num: L("Tính toán – điền số", "Calculation – enter a number") }[it.t] }));
      stage.appendChild(h("p.qtext", { html: q.q }));
      var area = h("div"); stage.appendChild(area);
      var foot = h("div.quiz-foot"); var btn = ui.btn(L("Kiểm tra", "Check"), submit, "pri"); btn.disabled = true; foot.appendChild(btn);
      var expl = h("div");
      stage.appendChild(expl); stage.appendChild(foot);
      var optEls = [];
      if (it.t === "mc") {
        it.order.forEach(function (oi, k) {
          var b = h("button.opt", { type: "button", html: '<span class="k">' + "ABCDEF"[k] + "</span><span>" + q.o[oi] + "</span>" });
          b.addEventListener("click", function () { if (done) return; chosen = oi; optEls.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); btn.disabled = false; });
          b._oi = oi; optEls.push(b); area.appendChild(b);
        });
      } else if (it.t === "tf") {
        var row = h("div.tf");
        [[true, "✓ " + L("Đúng", "True")], [false, "✗ " + L("Sai", "False")]].forEach(function (o) {
          var b = h("button.opt", { type: "button", html: o[1] });
          b.addEventListener("click", function () { if (done) return; chosen = o[0]; optEls.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); btn.disabled = false; });
          b._oi = o[0]; optEls.push(b); row.appendChild(b);
        });
        area.appendChild(row);
      } else {
        var inp = h("input.inp", { inputMode: "decimal", placeholder: L("Nhập kết quả", "Enter your answer"), autocomplete: "off" });
        inp.addEventListener("input", function () { chosen = inp.value; btn.disabled = !inp.value.trim(); });
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !btn.disabled) btn.click(); });
        area.appendChild(h("div.numin", {}, [inp, q.unit ? h("span.unit", { html: q.unit }) : null]));
        // Bàn phím số của iPhone không có dấu trừ và luỹ thừa ⇒ thêm nút chèn nhanh
        var ins = function (t) {
          var a = inp.selectionStart != null ? inp.selectionStart : inp.value.length, b = inp.selectionEnd != null ? inp.selectionEnd : a;
          inp.value = inp.value.slice(0, a) + t + inp.value.slice(b);
          try { inp.focus({ preventScroll: true }); inp.setSelectionRange(a + t.length, a + t.length); } catch (e) { }
          chosen = inp.value; btn.disabled = !inp.value.trim();
        };
        area.appendChild(h("div.num-tools", {}, [
          h("button.chip", { type: "button", text: "−", title: L("Dấu trừ", "Minus sign"), on: { mousedown: function (e) { e.preventDefault(); }, click: function () { ins("-"); } } }),
          h("button.chip", { type: "button", html: "×10<sup>n</sup>", title: L("Luỹ thừa 10", "Power of ten"), on: { mousedown: function (e) { e.preventDefault(); }, click: function () { ins("×10^"); } } }),
          h("small", { text: L("Ví dụ: 2,74×10^-5 hoặc 2,74e-5", "e.g. 2.74×10^-5 or 2.74e-5") })
        ]));
        if (q.hint) area.appendChild(h("p.hint", { html: L("Gợi ý: ", "Hint: ") + q.hint }));
        setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { } }, 50);
      }
      function submit() {
        if (done) { i++; if (i < qs.length) show(); else finish(); return; }
        var ok;
        if (it.t === "mc") ok = chosen === q.a;
        else if (it.t === "tf") ok = chosen === (q.tf != null ? q.tf : q.a);
        else { ok = checkNum(q, chosen); if (ok === null) { ui.toast(L("Hãy nhập một số", "Please enter a number")); return; } }
        done = true;
        if (ok) correct++;
        answers.push({ it: it, chosen: chosen, ok: ok });
        optEls.forEach(function (b) {
          b.disabled = true;
          var right = it.t === "mc" ? b._oi === q.a : b._oi === (q.tf != null ? q.tf : q.a);
          if (right) b.classList.add("right"); else if (b.classList.contains("sel")) b.classList.add("wrong");
        });
        if (it.t === "num") area.querySelector("input").disabled = true;
        var ans = it.t === "num" ? L("Đáp án: ", "Answer: ") + "<b>" + ui.num(q.num, 4) + (q.unit ? " " + q.unit : "") + "</b>. " : "";
        expl.appendChild(h("div.explain" + (ok ? "" : ".bad"), { html: '<b class="v ' + (ok ? "ok" : "no") + '">' + (ok ? L("Chính xác! 🎉", "Correct! 🎉") : L("Chưa đúng", "Not quite")) + "</b>" + ans + (q.e || "") }));
        btn.textContent = i + 1 < qs.length ? L("Câu tiếp theo →", "Next question →") : L("Xem kết quả", "See results");
        btn.disabled = false;
        setTimeout(function () { expl.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 50);
      }
    }

    function finish() {
      i = qs.length; progress();
      var res = Chem.store.recordQuiz(lesson.id, correct, qs.length);
      var pct = Math.round(correct / qs.length * 100);
      stage.innerHTML = "";
      var ring = h("canvas.res-ring"); stage.appendChild(ring);
      var dpr = window.devicePixelRatio || 1; ring.width = 150 * dpr; ring.height = 150 * dpr;
      var c = ring.getContext("2d"); c.scale(dpr, dpr);
      var th = ui.theme(), t0 = performance.now();
      (function anim(now) {
        var f = Math.min(1, (now - t0) / 700), p = f * correct / qs.length;
        c.clearRect(0, 0, 150, 150);
        c.lineWidth = 14; c.lineCap = "round"; c.strokeStyle = th.card2; c.beginPath(); c.arc(75, 75, 60, 0, 7); c.stroke();
        c.strokeStyle = pct >= 80 ? th.good : pct >= 50 ? th.warn : th.bad; c.beginPath(); c.arc(75, 75, 60, -Math.PI / 2, -Math.PI / 2 + p * Math.PI * 2); c.stroke();
        c.fillStyle = th.text; c.font = "800 30px system-ui"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(Math.round(p * 100) + "%", 75, 75);
        if (f < 1) requestAnimationFrame(anim);
      })(t0);
      var msg = pct === 100 ? L("Xuất sắc! Hoàn hảo 🏆", "Outstanding – perfect score 🏆") : pct >= 80 ? L("Rất tốt! 🌟", "Very good! 🌟") : pct >= 50 ? L("Khá ổn – ôn lại vài ý nhé 👍", "Not bad – review a few points 👍") : L("Cần ôn lại bài 📚", "Time to review the lesson 📚");
      stage.appendChild(h("div.res-title", { text: msg }));
      stage.appendChild(h("p.res-sub", { html: L("Đúng " + correct + "/" + qs.length + " câu · Điểm cao nhất: ", correct + "/" + qs.length + " correct · Best score: ") + "<b>" + Math.round(res.best * 100) + "%</b>" + (res.improved ? L(" (kỉ lục mới!)", " (new record!)") : "") }));
      var acts = h("div.lesson-nav");
      acts.appendChild(ui.btn("↺ " + L("Làm lại", "Try again"), function () { Chem.renderQuiz(root, lesson, onFinish); window.scrollTo(0, 0); }));
      var nextId = Chem.ORDER[Chem.ORDER.indexOf(lesson.id) + 1];
      if (nextId) acts.appendChild(ui.btn(L("Bài tiếp →", "Next lesson →"), function () { location.hash = "#/lesson/" + nextId; }, "pri"));
      stage.appendChild(acts);
      stage.appendChild(h("h3", { text: L("Xem lại", "Review"), style: { margin: "22px 0 8px" } }));
      answers.forEach(function (a, k) {
        var q = a.it.q, yours, right;
        if (a.it.t === "mc") { yours = q.o[a.chosen]; right = q.o[q.a]; }
        else if (a.it.t === "tf") { yours = a.chosen ? L("Đúng", "True") : L("Sai", "False"); right = (q.tf != null ? q.tf : q.a) ? L("Đúng", "True") : L("Sai", "False"); }
        else { yours = a.chosen; right = ui.num(q.num, 4) + (q.unit ? " " + q.unit : ""); }
        stage.appendChild(h("div.review-item." + (a.ok ? "r" : "w"), { html: "<b>" + L("Câu ", "Q") + (k + 1) + ".</b> " + q.q + "<br>" + (a.ok ? '<span class="ok">✓ ' + yours + "</span>" : '<span class="no">✗ ' + yours + '</span> → <span class="ok">' + right + "</span>") + (q.e ? '<div class="hint">' + q.e + "</div>" : "") }));
      });
      if (onFinish) onFinish(correct, qs.length);
    }
    show();
  };
})();
