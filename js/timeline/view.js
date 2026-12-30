(function () {
  var Chem = window.Chem, TL = Chem.Timeline, ui = Chem.ui, h = ui.h;
  var MOVE = 900, FRAME = 32, REST = 2.4, last = 0, seen = null;

  function L(a) { return typeof a === "string" ? a : a[Chem.isEN() ? 1 : 0]; }
  function T(vi, en) { return Chem.isEN() ? en : vi; }
  function ago(m) {
    if (m.year) { var n = new Date().getFullYear() - m.year; return T(n + " năm trước", n + " years ago"); }
    return T("khoảng " + m.ago[0] + " năm trước", "about " + m.ago[1] + " years ago");
  }
  function lesson(m) { var id = L(m.go); return Chem.LESSONS[id] ? id : Chem.ORDER[0]; }
  function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }

  function card(m) {
    return '<p class="tl-when">' + L(TL.eras[m.era].n) + " · " + (/^\d.*(năm|yrs)$/.test(L(m.y)) ? ago(m) : L(m.y)) + "</p><h2>" + L(m.t) + '</h2><p class="tl-text">' + L(m.p) + "</p>" + (m.eq ? '<div class="tl-eq">' + L(m.eq) + "</div>" : "") +
      '<div class="tl-act"><a class="tl-go" href="#/lesson/' + lesson(m) + '">' + T("Vào bài học", "Open the lesson") + ' <span aria-hidden="true">→</span></a><a class="tl-src" href="' + m.src[1] + '" target="_blank" rel="noopener noreferrer">' + T("Nguồn: ", "Source: ") + m.src[0] + "</a></div>";
  }

  TL.view = function () {
    var list = TL.list, eras = Object.keys(TL.eras), still = TL.still(), cur = -1, now = null, old = null, move = null, W = 0, H = 0, px = 0, aim = 0, visible = true, raf = 0, stamp = 0, clock = 0, prevT = 0;
    var stage = h("div.tl-stage"), eraName = h("b"), eraAgo = h("span"), fill = h("i"), cards = h("div.tl-cards", { "aria-live": "polite" }), dots = [], panes = [];
    var view = h("div.tl-view", {}, [stage, h("h1.tl-title", { text: T("Dòng thời gian hoá học", "A timeline of chemistry") }), h("div.tl-era", {}, [eraName, eraAgo, h("div.tl-prog", { "aria-hidden": "true" }, [fill])])]);
    list.forEach(function (m) { var c = h("article.tl-card", { html: card(m) }); c.style.setProperty("--c", TL.eras[m.era].c); panes.push(c); cards.appendChild(c); });

    var rail = h("div.tl-rail");
    eras.forEach(function (e) {
      var box = h("div.tl-dots"), n = 0;
      list.forEach(function (m, i) {
        if (m.era !== e) return;
        var b = h("button.tl-dot", { type: "button", "aria-label": L(m.y) + ": " + L(m.t), html: "<i></i><b>" + L(m.n) + "</b><small>" + L(m.y) + "</small>", on: { click: function () { go(i); } } });
        dots[i] = b; n++; box.appendChild(b);
      });
      var seg = h("div.tl-seg", {}, [h("span.tl-seg-n", { text: L(TL.eras[e].n) }), box]);
      seg.style.setProperty("--c", TL.eras[e].c); seg.style.setProperty("--n", n);
      rail.appendChild(seg);
    });
    var track = h("div.tl-track", {}, [rail]);
    var prev = h("button.tl-arrow", { type: "button", "aria-label": T("Mốc trước", "Previous milestone"), html: "‹", on: { click: function () { go(cur - 1); } } });
    var next = h("button.tl-arrow", { type: "button", "aria-label": T("Mốc sau", "Next milestone"), html: "›", on: { click: function () { go(cur + 1); } } });
    var el = h("section.tl", { "aria-label": T("Dòng thời gian hoá học", "A timeline of chemistry") }, [view, cards, h("div.tl-bar", {}, [prev, track, next])]);

    function fit() {
      var w = view.clientWidth, t = view.clientHeight;
      if (!w || !t || (w === W && t === H)) return;
      W = w; H = t;
      if (now) now.fit(W, H, wide() ? .57 : .5);
      if (old) old.fit(W, H, wide() ? .57 : .5);
      center(true);
    }
    function wide() { return W >= 820; }
    function center(jump) {
      var d = dots[cur]; if (!d) return;
      var a = track.getBoundingClientRect(), b = d.getBoundingClientRect(), x = track.scrollLeft + b.left - a.left - (a.width - b.width) / 2;
      if (track.scrollTo && !jump && !still) track.scrollTo({ left: x, behavior: "smooth" }); else track.scrollLeft = x;
    }
    function drop() { if (old) { old.el.remove(); old = null; } }
    function place(s, side, p) { s.el.style.transform = p ? "translate3d(" + (side * p * 6).toFixed(3) + "%,0,0) scale(" + (1 + p * .13).toFixed(4) + ")" : ""; }

    function go(i, jump) {
      if (i < 0 || i >= list.length || i === cur) return;
      var m = list[i], side = i > cur ? 1 : -1, first = cur < 0;
      cur = last = i;
      drop(); old = now;
      if (old) { old.el.classList.add("tl-hold"); old.el.style.opacity = ""; place(old, 0, 0); }
      now = TL.mount(stage, m.id, m.focus || 1250);
      if (W) now.fit(W, H, wide() ? .57 : .5);
      now.tick(still ? REST : clock);
      if (first || still || jump) { drop(); move = null; } else { now.el.style.opacity = 0; place(now, side, 1); move = { side: side, t: 0, end: performance.now() + MOVE * 1.6 }; }
      panes.forEach(function (c, j) { c.classList.toggle("on", j === i); });
      dots.forEach(function (d, j) { d.classList.toggle("on", j === i); d.classList.toggle("past", j < i); if (j === i) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current"); });
      eraName.textContent = L(TL.eras[m.era].n); eraAgo.textContent = ago(m);
      el.style.setProperty("--c", TL.eras[m.era].c);
      fill.style.width = (i + 1) / list.length * 100 + "%";
      prev.disabled = i === 0; next.disabled = i === list.length - 1;
      center(first || jump); run();
      if (el.onpick) el.onpick(m);
    }

    function frame(t) {
      raf = 0;
      if (!el.isConnected || !visible) return;
      if (TL.hold) { prevT = 0; raf = requestAnimationFrame(frame); return; }
      var dt = Math.min(100, t - (prevT || t)); prevT = t;
      if (move) {
        move.t = t > move.end ? 1 : Math.min(1, move.t + dt / MOVE);
        var p = ease(move.t);
        now.el.style.opacity = Math.min(1, p * 1.5).toFixed(3); place(now, move.side, 1 - p); if (old) place(old, -move.side, p);
        if (move.t >= 1) { move = null; now.el.style.opacity = ""; place(now, 0, 0); drop(); }
      }
      clock += dt / 1000;
      if (t - stamp >= FRAME) { stamp = t; now.tick(clock); if (Math.abs(aim - px) > .05) { px += (aim - px) * .12; now.look(px); } }
      raf = requestAnimationFrame(frame);
    }
    function run() { if (!still && !raf && visible && el.isConnected) { prevT = 0; raf = requestAnimationFrame(frame); } }

    view.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" && !still) aim = (.5 - (e.clientX - view.getBoundingClientRect().left) / W) * W * .034; });
    view.addEventListener("pointerleave", function () { aim = 0; });
    [view, cards].forEach(function (z) {
      var x0 = null, y0 = 0;
      z.addEventListener("touchstart", function (e) { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
      z.addEventListener("touchend", function (e) {
        if (x0 == null) return;
        var q = e.changedTouches[0], dx = q.clientX - x0, dy = q.clientY - y0; x0 = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.6) go(cur + (dx < 0 ? 1 : -1));
      }, { passive: true });
    });

    if (seen) document.removeEventListener("keydown", seen);
    seen = function (e) {
      if (!el.isConnected) { document.removeEventListener("keydown", seen); return; }
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || !visible || document.querySelector(".sheet-back") || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    };
    document.addEventListener("keydown", seen);

    if (window.ResizeObserver) new ResizeObserver(fit).observe(view); else window.addEventListener("resize", fit);
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; el.classList.toggle("tl-off", !visible); run(); }).observe(view);
    requestAnimationFrame(function () { fit(); run(); });
    go(last, true);
    el.go = go;
    return el;
  };
})();
