(function () {
  var Chem = window.Chem, I = Chem.intro, AT = I.times, root = document.documentElement, OUT = .95, busy = null;
  var SAY = [
    [.35, "Thuở đầu, vũ trụ nóng và đặc đến khó tưởng tượng.", "In the beginning, the universe was unimaginably hot and dense."],
    [AT.bang + .25, "Vụ nổ lớn (Big Bang): không gian giãn ra và nguội dần.", "The Big Bang: space expands and cools."],
    [AT.atoms, "380.000 năm sau, những nguyên tử đầu tiên ra đời: hydrogen và helium.", "380,000 years later, the first atoms form: hydrogen and helium."],
    [AT.stars, "Khí tụ lại, những ngôi sao đầu tiên bừng sáng.", "Gas gathers, and the first stars light up."],
    [AT.giant, "Sao lớn rèn ra carbon, oxygen, sắt, rồi nổ tung.", "Big stars forge carbon, oxygen and iron, then explode."],
    [AT.dust, "Bụi từ những ngôi sao ấy va vào nhau rồi dính lại.", "Dust from those stars collides and sticks together."],
    [AT.swirl, "Khí và bụi cuộn thành một vòng xoáy khổng lồ.", "Gas and dust spin into a giant swirling disk."],
    [AT.sun, "Ở giữa vòng xoáy, Mặt Trời bừng sáng.", "At its center, the Sun lights up."],
    [AT.earth, "Quanh Mặt Trời, đá va vào đá, lớn dần thành Trái Đất.", "Around it, rock hits rock and grows into Earth."],
    [AT.close, "Câu chuyện hoá học bắt đầu từ đây.", "The story of chemistry starts here."]
  ];
  var AGE = [[AT.stars, 13.8], [AT.stars + 1.2, 13.6], [AT.nova, 13.6], [AT.dust + .6, 4.6], [AT.sun, 4.6], [AT.close, 4.54]];

  function T(vi, en) { return Chem.isEN() ? en : vi; }
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function age(t) {
    if (t <= AGE[0][0]) return AGE[0][1];
    for (var i = 1; i < AGE.length; i++) if (t < AGE[i][0]) { var x = (t - AGE[i - 1][0]) / (AGE[i][0] - AGE[i - 1][0]); x = x * x * (3 - 2 * x); return AGE[i - 1][1] + (AGE[i][1] - AGE[i - 1][1]) * x; }
    return AGE[AGE.length - 1][1];
  }

  function toLessons() {
    var el = document.querySelector(".home-col"), stop = performance.now() + 5000, off = false, evs = ["wheel", "touchstart", "keydown", "pointerdown", "hashchange"];
    if (!el) return;
    function quit() { off = true; evs.forEach(function (e) { window.removeEventListener(e, quit, true); }); }
    evs.forEach(function (e) { window.addEventListener(e, quit, true); });
    (function hold() {
      if (off) return; if (!el.isConnected || performance.now() > stop) return quit();
      var bar = document.getElementById("hdr"), d = el.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().bottom : 0) - 8;
      if (Math.abs(d) > 2) window.scrollBy(0, d); requestAnimationFrame(hold);
    })();
  }

  function play(o) {
    if (busy) return busy;
    o = o || {};
    var h = Chem.ui.h, canvas = document.createElement("canvas"), eng = null;
    try { eng = new I.Engine(canvas); if (!eng.draw) eng = null; } catch (e) { eng = null; }
    if (!eng) { root.classList.remove("intro-wait"); return null; }
    var num = h("b"), say = h("p", { "aria-live": "polite" }), fill = h("i"), tags = h("div.intro-tags", { "aria-hidden": "true" }), chips = {};
    var skip = h("button.intro-skip", { type: "button", html: T("Bỏ qua, vào bài học", "Skip to the lessons") + ' <span aria-hidden="true">›</span>', on: { click: function () { finish(true); } } });
    var el = h("div.intro", { role: "dialog", "aria-modal": "true", tabindex: "-1", "aria-label": T("Cảnh mở đầu: từ Big Bang tới Trái Đất", "Opening: from the Big Bang to Earth") }, [canvas, tags, h("div.intro-age", {}, [h("div.intro-year", {}, [num, h("span", { text: T("tỉ năm trước", "billion years ago") })]), say]), h("div.intro-bar", { "aria-hidden": "true" }, [fill]), skip]);
    var t = 0, prev = 0, raf = 0, going = false, over = false, quality = 1, slow = 0, seen = 0, said = -1, started = performance.now(), back = document.activeElement, bar = document.querySelector("meta[name=theme-color]"), tint = bar && bar.content, hidden = [].filter.call(document.body.children, function (x) { return !/^(SCRIPT|STYLE)$/.test(x.tagName); });

    function fit() { eng.size(el.clientWidth || innerWidth, el.clientHeight || innerHeight, quality); }
    function mark() {
      var seen = {};
      eng.tags().forEach(function (g) {
        var c = chips[g.n], atom = g.n === "H" || g.n === "He"; seen[g.n] = 1;
        if (!c) { c = chips[g.n] = h("span" + (atom ? ".atom" : ""), { text: atom ? (g.n === "H" ? "Hydrogen (H)" : "Helium (He)") : g.n }); tags.appendChild(c); }
        c.style.opacity = g.k.toFixed(3); c.style.transform = "translate(" + ((g.x * .5 + .5) * el.clientWidth).toFixed(1) + "px," + ((.5 - g.y * .5) * el.clientHeight).toFixed(1) + "px) translate(-50%,-50%) scale(" + g.z.toFixed(3) + ")";
      });
      Object.keys(chips).forEach(function (n) { if (!seen[n]) { chips[n].remove(); delete chips[n]; } });
    }
    function text() {
      var n = age(t).toFixed(2), i = -1; SAY.forEach(function (x, j) { if (t >= x[0]) i = j; });
      num.textContent = Chem.isEN() ? n : n.replace(".", ","); el.classList.toggle("counting", t >= AT.bang + .25); fill.style.transform = "scaleX(" + Math.min(1, t / AT.end).toFixed(4) + ")";
      if (i !== said) { said = i; say.textContent = i < 0 ? "" : T(SAY[i][1], SAY[i][2]); say.classList.remove("on"); void say.offsetWidth; if (i >= 0) say.classList.add("on"); }
    }
    function show(x) { t = x; text(); eng.draw(Math.min(t, AT.end + .3)); mark(); }
    function finish(skipped) {
      if (over) return; if (skipped) o.skipped = true; if (!going) return end(); over = true; if (bar) bar.content = tint;
      hidden.forEach(function (x) { x.inert = false; }); root.classList.remove("intro-run"); Chem.Timeline.hold = false;
      if (o.skipped) toLessons(); el.classList.add("leaving"); setTimeout(end, OUT * 1000 + 60);
    }
    function end() {
      if (!busy) return; busy = null; cancelAnimationFrame(raf); window.removeEventListener("resize", fit); document.removeEventListener("keydown", key, true);
      if (bar) bar.content = tint; hidden.forEach(function (x) { x.inert = false; }); root.classList.remove("intro-run", "intro-wait"); Chem.Timeline.hold = false; el.remove(); eng.free();
      if (o.skipped && !over) toLessons(); over = true; if (back && back.isConnected && back.focus) back.focus({ preventScroll: true });
    }
    function key(e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); finish(true); } }
    function begin() {
      if (!eng.check()) return false;
      quality = .5; fit(); var ms = 0; [3, 12.6, 16.4, 28].forEach(function (x) { eng.time(x); ms = Math.max(ms, eng.time(x)); });
      if (!o.replay) Chem.store.setting("introDay", today());
      if (ms > 420 && !o.replay) return false;
      quality = Math.min(1, .5 * Math.sqrt(14 / ms)); if (quality < .5) quality = Math.max(.3, Math.min(.5, .5 * Math.sqrt(30 / ms)));
      return true;
    }
    function frame(now) {
      raf = 0; if (!busy) return; if (eng.lost()) return end();
      if (!going) {
        if (document.hidden) { started = now; raf = requestAnimationFrame(frame); return; }
        if (!eng.ready()) { if (now - started > (o.replay ? 20000 : 8000)) return end(); raf = requestAnimationFrame(frame); return; }
        if (!begin()) return end();
        fit(); show(0); going = true; if (o.replay) { var tl = document.querySelector(".tl"); if (tl) tl.go(0, true); }
        el.classList.add("on"); root.classList.add("intro-run"); root.classList.remove("intro-wait"); Chem.Timeline.hold = true;
      } else {
        var dt = now - prev; seen++;
        if (seen > 3 && dt < 1000) { slow = slow * .88 + dt * .12; if (slow > 30 && quality > .31 && seen % 10 === 0) { quality = Math.max(.3, quality * .75); slow = 18; fit(); } }
        show(t + (dt < 1000 ? dt : 16) / 1000);
      }
      prev = now; if (t >= AT.end - OUT) finish(); raf = requestAnimationFrame(frame);
    }

    if (bar) bar.content = "#000000"; hidden.forEach(function (x) { x.inert = true; }); document.body.appendChild(el); window.addEventListener("resize", fit); document.addEventListener("keydown", key, true); el.focus({ preventScroll: true });
    busy = { el: el, skip: function () { finish(true); }, at: function (x) { cancelAnimationFrame(raf); if (!going) { if (!eng.check()) return false; fit(); going = true; el.classList.add("on"); root.classList.remove("intro-wait"); } show(x); return true; }, eng: eng };
    if (!o.paused) raf = requestAnimationFrame(frame);
    return busy;
  }

  I.play = play;
  I.on = function () { return !!busy; };
  I.start = function () { if (root.classList.contains("intro-wait")) requestAnimationFrame(function () { play(); }); };
})();
