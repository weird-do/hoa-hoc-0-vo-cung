(function () {
  "use strict";
  var Chem = window.Chem, TL = Chem.Timeline, h = Chem.ui.h;
  var WIDE = 1080, MID = 700;
  var ZOOM = { US: 2.5, RU: 1.9, CN: 2.6, CA: 2, AU: 2.6, BR: 2.6, IN: 3, AR: 2.6, KZ: 2.9, GL: 2, CD: 3, ID: 2.6, AQ: 1.5, MN: 3.2, MX: 3.2, NZ: 3.6, NO: 3.4, SE: 3.4, FI: 3.6 };
  var WHAT = [["Tìm ra", "Found"], ["Làm ra được", "First made"], ["Nhận ra", "Identified"], ["Công bố", "Announced"], ["Trình trước hội khoa học", "Presented to a learned society"],
    ["Bài báo ra", "Published"], ["Gửi bài báo", "Paper submitted"], ["Nộp bằng sáng chế", "Patent filed"], ["Được cấp bằng sáng chế", "Patent granted"], ["Bắt đầu bán", "First sold"]];
  var MONTHS = "January February March April May June July August September October November December".split(" ");
  var REAL = { Penicillin: "penic", "The periodic table": "mendeltab", Radioactivity: "becqplate", "Bose–Einstein condensate": "bec", Superconductivity: "meissner", Aerogel: "aerogel", "Mass spectrograph": "massspec", "X-ray diffraction by crystals": "xrd", "Ozone hole": "ozone", "Nuclear fission": "fisapp" };
  var SAMPLE = { 1: "htube", 2: "hetube", 3: "lith", 6: "diamond", 10: "netube", 11: "sodium", 16: "sulfur", 17: "chlor", 18: "artube", 19: "potas", 29: "copper", 31: "gallium", 35: "brom", 47: "silver", 53: "iodine", 54: "xetube", 55: "cesium", 78: "platin", 79: "gold", 80: "mercury" };
  var TUBE = /^\w{1,2}Tube\.jpg$/i, pics = null, listing = false;

  TL.atlas = function (H) {
    var T = H.T, L = H.L, esc = H.esc, index = null, globe = null, W = 0;
    var year = null, row = null, spots = [], lost = [], spot = null, at = 0, want = null, seen = false, only = false, ready = null;
    var host = h("div.gb-host");
    var big = h("button.gb-big", { type: "button", "aria-expanded": "false", on: { click: function () { open(!left.classList.contains("open")); } } });
    var prev = h("button.tl-arrow", { type: "button", "aria-label": T("Mốc trước", "Previous milestone"), html: "‹", on: { click: function () { H.step(-1); } } });
    var next = h("button.tl-arrow", { type: "button", "aria-label": T("Mốc sau", "Next milestone"), html: "›", on: { click: function () { H.step(1); } } });
    var sub = h("p.gb-sub"), tabs = h("div.gb-tabs", { role: "group", "aria-label": T("Lọc mốc", "Filter milestones") }), rail = h("div.gb-list", { "aria-label": T("Các mốc thời gian", "Milestones") }), hits = h("div.gb-list.hits", { "aria-live": "polite" });
    var input = h("input", { type: "search", id: "gb-q", autocomplete: "off", enterkeyhint: "search", placeholder: T("Gõ năm, chất, người, nước", "Year, substance, person, country"), "aria-label": T("Tới năm hoặc tìm", "Go to a year or search") });
    var flip = h("button.gb-flip", { type: "button", text: T("Xem dạng danh sách", "Show as a list"), on: { click: function () { H.list(true); } } });
    var note = h("p.gb-note", { text: T("Trái Đất vẽ minh hoạ theo thời đại; biên giới là của ngày nay.", "The Earth is an illustration of each age; borders are today’s.") });
    var drop = h("div.gb-drop", {}, [input, tabs, rail, hits, flip, note]);
    var left = h("div.gb-left", {}, [h("div.gb-card", {}, [h("h2", { text: T("Tìm ra theo năm", "Discoveries by year") }), h("div.gb-now", {}, [prev, big, next]), sub]), drop]);
    var panel = h("aside.gb-panel", { "aria-label": T("Chú thích", "Details") }), dock = h("div.gb-dock"), toast = h("div.gb-toast", { role: "status" });
    var tools = h("div.gb-tools", {}, [
      h("button", { type: "button", "aria-label": T("Phóng to", "Zoom in"), html: "+", on: { click: function () { if (globe) globe.zoom(1.7); } } }),
      h("button", { type: "button", "aria-label": T("Thu nhỏ", "Zoom out"), html: "−", on: { click: function () { if (globe) globe.zoom(1 / 1.7); } } }),
      h("button", { type: "button", "aria-label": T("Nhìn cả Trái Đất", "See the whole Earth"), html: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 12h17M12 3.5c3.2 3 3.2 14 0 17M12 3.5c-3.2 3-3.2 14 0 17" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>', on: { click: function () { if (globe) globe.whole(); } } })]);
    var stage = h("div.gb-stage", {}, [host, tools, toast, left, dock]), el = h("div.gb", {}, [stage, panel]);

    function mode() { return W >= WIDE ? 2 : W >= MID ? 1 : 0; }
    function room(w, hh) {
      W = el.clientWidth || w; var m = mode();
      el.classList.toggle("wide", m === 2); el.classList.toggle("mid", m === 1); el.classList.toggle("slim", m === 0);
      if (m === 0) return [4, 104, w - 4, hh - 58];
      var r = panel.offsetWidth + 34, l = m === 2 ? left.offsetWidth + 34 : 0;
      return [l, m === 2 ? 14 : 78, w - r, hh - 62];
    }
    function anchor() {
      if (!globe) return;
      if (mode() === 0 || !spot) { globe.lead(null); return; }
      var a = host.getBoundingClientRect(), b = panel.getBoundingClientRect();
      globe.lead([b.left - a.left, b.top - a.top + 34]);
    }
    function open(on) {
      if (mode() === 2) on = false;
      left.classList.toggle("open", on); big.setAttribute("aria-expanded", String(on)); el.classList.toggle("picking", on);
      if (on) center();
    }

    function day(it, i, sure) {
      var d = 0;
      if (sure || !it.p.length) (it.h || []).forEach(function (r) { if ((r.length < 3 || r.indexOf(i, 2) >= 0) && (!d || r[0] < d[0])) d = r; });
      return d;
    }
    function dayText(d) { var m = Math.floor(d / 100), n = d % 100; return Chem.isEN() ? (n ? n + " " : "") + MONTHS[m - 1] : (n ? n + " tháng " : "Tháng ") + m; }
    function same(a, b) { return a === b || Math.floor(a / 100) === Math.floor(b / 100) && (a % 100 === 0 || b % 100 === 0); }

    function sort(items) {
      var by = {}, none = [], out = [];
      items.forEach(function (it) {
        var once = {}, keys = it.p.length ? it.p.map(function (p, i) { return [p[0], true, i]; }) : it.w.map(function (w) { return [w[1], false, 0]; }).filter(function (k) { return k[0] && !once[k[0]] && (once[k[0]] = 1); });
        if (!keys.length) { none.push([it, false, 0]); return; }
        keys.forEach(function (k) {
          var c = index.cities[k[0]] || index.countries[k[0]], s = by[k[0]];
          if (!s) { s = by[k[0]] = { key: k[0], cc: k[0].split(":")[0], lat: c[2], lon: c[3], label: L(c).split(",")[0], solid: !!index.cities[k[0]], n: 0, day: 0, w: 0, list: [], el: 0 }; out.push(s); }
          s.list.push([it, k[1], k[2]]); s.w++; if (it.k === "d" || it.k === "a") s.el++;
          var d = k[1] && day(it, k[2], true); if (d && (!s.day || d[0] < s.day)) s.day = d[0];
        });
      });
      var dated = out.filter(function (s) { return s.day; }).sort(function (a, b) { return a.day - b.day; }), n = 0;
      if (dated.length > 1) dated.forEach(function (s, i) { s.n = i && same(dated[i - 1].day, s.day) ? n : ++n; });
      out.forEach(function (s) { s.list = s.list.map(function (e, i) { var d = e[1] && day(e[0], e[2], true); return [e, d ? d[0] : 9999, i]; }).sort(function (a, b) { return a[1] - b[1] || a[2] - b[2]; }).map(function (r) { return r[0]; }); });
      out.sort(function (a, b) { return (a.n || 999) - (b.n || 999) || b.el - a.el || b.solid - a.solid || b.w - a.w; });
      return { spots: out, lost: none };
    }
    function title(it) { return it.z ? H.upper(H.names(it).join(", ")) : L(it.n); }
    function heads(it) {
      var t = row && row[6]; if (!t) return false;
      if (typeof t[0] === "number") return it.z ? it.z.some(function (z) { return t.indexOf(z) >= 0; }) && (!row[1] || it.k === "d" || it.k === "a") : !!it.v && it.v[0] === t[0] && it.v[1] === t[1];
      return [].concat(it.n || "").join() === [].concat(t).join();
    }

    function show(y, items, r) {
      var s = sort(items), pickOne = null, i = 0;
      year = y; row = r; spots = s.spots; lost = s.lost; shut();
      big.innerHTML = "<b>" + H.yearText(y, r[4]).replace(/^(Năm|Khoảng năm|Khoảng|About) /, function (m) { return "<small>" + m.trim() + "</small> "; }) + '</b><i aria-hidden="true">▾</i>';
      big.classList.toggle("long", big.textContent.length > 11);
      sub.innerHTML = "<b>" + esc(TL.globe.era(y)) + "</b> · " + H.recorded(items.length);
      prev.disabled = !H.beside(-1); next.disabled = !H.beside(1);
      mark();
      if (want) spots.some(function (p) { return p.list.some(function (e, k) { if (e[0] === want) { pickOne = p; i = k; } return !!pickOne; }); });
      if (want && !pickOne) lost.some(function (e, k) { if (e[0] === want) { pickOne = "lost"; i = k; } return !!pickOne; });
      want = null;
      if (!pickOne) spots.some(function (p) { return p.list.some(function (e, k) { if (heads(e[0])) { pickOne = p; i = k; } return !!pickOne; }); });
      if (!pickOne) lost.some(function (e, k) { if (heads(e[0])) { pickOne = "lost"; i = k; } return !!pickOne; });
      chips();
      if (globe) { globe.year(y); globe.spots(spots); }
      choose(pickOne || spots[0] || "lost", i);
    }
    function chips() {
      dock.innerHTML = "";
      spots.forEach(function (s, i) {
        dock.appendChild(h("button.gb-chip" + (s.solid ? "" : ".soft"), { type: "button", "data-i": i, "aria-label": (s.n ? s.n + ". " : "") + s.label + ". " + H.recorded(s.w), html: (s.n ? "<i>" + s.n + "</i>" : "<u></u>") + "<span>" + esc(s.label) + "</span>" + (s.w > 1 ? " <small>" + s.w + "</small>" : ""), on: { click: function () { choose(s, 0); } } }));
      });
      if (lost.length) dock.appendChild(h("button.gb-chip.none", { type: "button", "data-i": "x", html: "<span>" + T("Chưa rõ nơi", "Place unknown") + "</span> <small>" + lost.length + "</small>", on: { click: function () { choose("lost", 0); } } }));
    }
    function choose(s, i, stay) {
      var moved = s !== spot;
      spot = s === "lost" ? null : s; at = i || 0;
      [].forEach.call(dock.children, function (c) { var on = c.dataset.i === (spot ? String(spots.indexOf(spot)) : "x"); c.setAttribute("aria-pressed", String(on)); if (on) c.scrollIntoView ? slide(c) : 0; });
      fill();
      if (!globe) return;
      globe.choose(spot); anchor();
      if (moved && !stay && seen) fly();
    }
    function slide(c) { dock.scrollTo ? dock.scrollTo({ left: c.offsetLeft - (dock.clientWidth - c.offsetWidth) / 2, behavior: TL.still() ? "auto" : "smooth" }) : 0; }
    function fly() {
      if (spot) globe.go(spot.lon, spot.lat, (spot.solid ? 4.3 : ZOOM[spot.cc] || 4) * (mode() ? 1 : .9));
      else globe.whole();
    }

    function credit(p) {
      return '<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p[3].replace(/ /g, "_")) + '" target="_blank" rel="noopener noreferrer">' + esc(p[4] || T("không rõ tác giả", "unknown author")) + "</a>, " + (p[6] ? '<a href="' + esc(p[6]) + '" target="_blank" rel="noopener noreferrer">' + esc(p[5]) + "</a>" : /public domain/i.test(p[5]) ? T("phạm vi công cộng", "public domain") : esc(p[5]));
    }
    function face(w) {
      var p = pics && pics.who[Array.isArray(w[0]) ? w[0][1] : w[0]];
      return p ? '<img src="img/g/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(L(w[0])) + '" decoding="async">' : "";
    }
    function picture(it, box) {
      var z = it.z && it.z.filter(function (n) { return pics && pics.el[n]; })[0], real = it.z ? SAMPLE[it.z.filter(function (n) { return SAMPLE[n]; })[0]] : it.n && REAL[[].concat(it.n).pop()], p = z && pics.el[z], out = [], sceneId = it.m && TL.scenes && TL.scenes[it.m];
      if (p) {
        box.innerHTML = '<img src="img/g/' + p[0] + '" width="' + p[1] + '" height="' + p[2] + '" alt="' + esc(Chem.elName(Chem.ELEMENTS[z - 1])) + '" decoding="async">'; box.classList.toggle("whole", TUBE.test(p[3])); out.push(credit(p));
      } else if (sceneId) scene(box, it.m);
      else if (real && Chem.PHOTOS && Chem.PHOTOS[real]) {
        var q = Chem.PHOTOS[real]; box.classList.toggle("whole", TUBE.test(q.t)); box.innerHTML = '<img src="img/p/' + real + '.webp" width="' + q.w + '" height="' + q.h + '" alt="' + esc(title(it)) + '" decoding="async">'; out.push(credit([0, 0, 0, q.t, Chem.isEN() ? q.a.replace("(bản sửa)", "(edited)").replace("(Mỹ)", "(US)") : q.a, q.l, q.u]));
      } else {
        box.innerHTML = TL.glyph(it); box.classList.add("drawn");
        if (it.c && Chem.compoundRecord) Chem.compoundRecord(it.c).then(function (r) { if (box.isConnected && r && r.c2 && r.z.length > 1) molecule(box, r); }).catch(function () { /* the drawing stays */ });
      }
      return out;
    }
    function molecule(box, r) {
      var w = box.clientWidth, hh = box.clientHeight, k = Math.min(2, window.devicePixelRatio || 1), c = h("canvas", { role: "img", "aria-label": T("Công thức cấu tạo", "Structural formula") }), x = c.getContext("2d");
      c.width = w * k; c.height = hh * k; x.setTransform(k, 0, 0, k, 0, 0);
      box.innerHTML = ""; box.classList.add("mol"); box.appendChild(c); Chem.drawStructure(x, r, w, hh, { text: "#1c2541", card: "#f6f4ee" });
    }
    function scene(box, id) {
      var m = TL.list.filter(function (x) { return x.id === id; })[0] || {}, s = TL.mount(box, id, m.focus || 1250);
      box.classList.add("scene", "tl-hold");
      s.fit(box.clientWidth || 340, box.clientHeight || 190, .5); s.tick(0);
    }

    function fill() {
      var list = spot ? spot.list : lost, e = list[at] || list[0]; panel.innerHTML = ""; panel.scrollTop = 0;
      if (!e) { panel.appendChild(h("p", { text: T("Chưa ghi phát hiện nào.", "Nothing recorded.") })); return; }
      var it = e[0], p = e[1] ? it.p[e[2]] : null, cc = spot && spot.cc, i = spot ? spots.indexOf(spot) : -1, all = spots.length + (lost.length ? 1 : 0), moon = it.k === "o" && it.b & 4;
      var where = !spot ? (moon ? T("Mặt Trăng", "The Moon") : T("Chưa rõ nơi", "Place unknown")) : spot.solid ? L(index.cities[spot.key]) : L(index.countries[cc]);
      var lines = [];
      if (spot && spot.solid) lines.push(esc(L(index.countries[cc])) + (p && p[1] ? ' <span>(' + T("khi đó: ", "then: ") + esc(L(p[1])) + ")</span>" : ""));
      else if (p) lines.push(T("Nguồn chỉ ghi tên nước, chưa rõ nơi nào.", "The source names only the country.") + (p[1] ? " <span>(" + T("Khi đó: ", "Then: ") + esc(L(p[1])) + ")</span>" : ""));
      else if (spot) lines.push(T("Chưa rõ nơi tìm ra. Chấm đặt ở nước của người hoặc hãng tìm ra.", "Place unknown. The dot marks the home country of the finder or company."));
      else if (moon) lines.push(T("Tìm thấy trong mẫu đá Mặt Trăng.", "Found in rock from the Moon."));
      else lines.push(T("Kho chưa có nguồn nào ghi nơi tìm ra.", "No source for the place is recorded yet."));
      panel.appendChild(h("div.gb-head", {}, [
        spot ? h(spot.n ? "i.gb-no" : "i.gb-no.dot" + (spot.solid ? "" : ".soft"), { text: spot.n || "" }) : h("i.gb-no.q", { text: "?" }),
        h("div", { html: "<h3>" + esc(where) + "</h3><p>" + lines[0] + "</p>" }),
        all > 1 ? h("div.gb-hop", {}, [hop(-1, "‹", T("Nơi trước", "Previous place")), hop(1, "›", T("Nơi sau", "Next place"))]) : null].filter(Boolean)));
      function hop(d, s, t) { return h("button", { type: "button", "aria-label": t, html: s, on: { click: function () { var n = ((spot ? i : spots.length) + d + all) % all; choose(n < spots.length ? spots[n] : "lost", 0); var b = panel.querySelectorAll(".gb-hop button")[d < 0 ? 0 : 1]; if (b) b.focus({ preventScroll: true }); } } }); }

      var box = h("div.gb-pic"), fig = h("figure", {}, [box]); panel.appendChild(fig);
      var from = picture(it, box), ds = e[1] || !it.p.length ? day(it, e[2], e[1]) : 0;
      var faces = it.w.map(function (w) { return [w, face(w)]; }), shown = faces.filter(function (f) { return f[1]; }).slice(0, 4);
      shown.forEach(function (f) { from.push(credit(pics.who[Array.isArray(f[0][0]) ? f[0][0][1] : f[0][0]])); });
      var when = ds ? L(WHAT[ds[1]]) + ": <b>" + dayText(ds[0]) + (year > 0 ? (Chem.isEN() ? " " : ", ") + year : "") + "</b>" : "<b>" + H.yearText(year, it.a) + "</b> · " + T("chưa rõ ngày", "day not known");
      var body = h("div.gb-text", { html: '<span class="hy-kind">' + L(H.kinds[it.k]) + "</span><h4>" + esc(title(it)) + '</h4><p class="gb-day">' + when + "</p>" +
        '<div class="gb-who' + (shown.length > 1 ? " many" : "") + '">' + (shown.length ? '<div class="gb-faces">' + shown.map(function (f) { return "<span>" + f[1] + (shown.length > 1 ? "<em>" + esc(L(f[0][0])) + "</em>" : "") + "</span>"; }).join("") + "</div>" : "") + "<p>" + (it.w.length ? T(it.k === "o" ? "Mô tả bởi " : it.v ? "Tác giả đầu: " : "Người tìm ra: ", it.k === "o" ? "Described by " : it.v ? "First author: " : "Found by ") + H.crowd(it.w) : T("Chưa rõ ai tìm ra.", "Who found it is not known.")) + "</p></div>" +
        "<p>" + esc(L(it.t) + (it.v ? H.life(it) : "")) + '</p><div class="hy-links">' +
        (it.z ? '<a class="hy-page" href="#/element/' + it.z[0] + '">' + T("Xem nguyên tố này", "See this element") + "</a>" : "") + (it.c ? '<a class="hy-page" href="#/compound/' + it.c + '">' + T("Xem chất này", "See this compound") + "</a>" : "") + (it.m ? '<button type="button" class="hy-scene" data-m="' + it.m + '">' + T("Xem cảnh", "See the scene") + "</button>" : "") +
        "<span>" + T("Nguồn: ", "Source: ") + it.s.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(L(s[0])) + "</a>"; }).join(" · ") + "</span>" + (from.length ? "<span>" + T("Ảnh: ", "Photo: ") + from.join(" · ") + "</span>" : "") + "</div>" });
      panel.appendChild(body);
      if (list.length > 1) {
        var more = h("div.gb-more", {}, [h("b", { text: T("Cùng năm, ", "Same year, ") + (spot ? T("ở ", "in ") + where : T("chưa rõ nơi", "place unknown")) + " (" + list.length + ")" })]), n = 12;
        var add = function (a, b) { list.slice(a, b).forEach(function (o, j) { var k = a + j; more.appendChild(h("button", { type: "button", "aria-pressed": String(k === at), html: esc(title(o[0])), on: { click: function () { at = k; fill(); panel.scrollTop = 0; } } })); }); };
        add(0, Math.max(n, at + 1));
        if (list.length > Math.max(n, at + 1)) more.appendChild(h("button.rest", { type: "button", text: T("và " + (list.length - Math.max(n, at + 1)) + " mục nữa", "and " + (list.length - Math.max(n, at + 1)) + " more"), on: { click: function (ev) { var a = Math.max(n, at + 1); ev.currentTarget.remove(); add(a, list.length); } } }));
        panel.appendChild(more);
      }
      if (globe) globe.describe(T("Trái Đất, ", "The Earth, ") + H.yearText(year, row[4]) + ". " + where + ": " + title(it) + ".");
    }
    panel.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.className === "hy-rest") { b.nextSibling.hidden = false; b.remove(); }
      if (b.dataset.m) H.scene(b.dataset.m);
    });

    function text(t, y) {
      if (typeof t === "string") return t;
      if (typeof t[0] !== "number") return L(t);
      if (!y[5].e) return H.upper(Chem.elName(Chem.ELEMENTS[t[0] - 1])) + "-" + t[1];
      var n = t.map(function (z) { return Chem.elName(Chem.ELEMENTS[z - 1]); });
      return H.upper(n.slice(0, 5).join(", ")) + (n.length > 5 ? "…" : "");
    }
    function build() {
      var group = null;
      index.years.forEach(function (y) {
        var g = y[0] < 0 ? T("Trước Công nguyên", "BC") : y[0] < 1000 ? T("Đến năm 999", "Up to 999") : y[0] < 1600 ? "1000–1599" : Math.floor(y[0] / 100) + "00–" + Math.floor(y[0] / 100) + "99";
        if (g !== group) { rail.appendChild(h("h3", { text: g })); group = g; }
        rail.appendChild(h("button.gb-row" + (y[1] ? ".new" : ""), { type: "button", tabindex: "-1", "data-y": y[0], html: "<b>" + H.shortYear(y[0]).replace(/<\/?b>/g, "") + "</b><span>" + esc(text(y[6], y)) + "</span><small>" + (y[1] + y[2]) + "</small>" }));
      });
      var fresh = index.years.filter(function (y) { return y[1]; }).length;
      [[false, T("Mọi mốc", "All"), index.years.length], [true, T("Nguyên tố mới", "New elements"), fresh]].forEach(function (t) {
        tabs.appendChild(h("button", { type: "button", "aria-pressed": String(only === t[0]), html: t[1] + " <b>" + t[2] + "</b>", on: { click: function () { only = t[0]; rail.classList.toggle("only", only); [].forEach.call(tabs.children, function (b, i) { b.setAttribute("aria-pressed", String(!!i === only)); }); center(); } } }));
      });
    }
    function mark() {
      [].forEach.call(rail.querySelectorAll(".gb-row"), function (b) { var on = +b.dataset.y === year; b.classList.toggle("on", on); b.tabIndex = on ? 0 : -1; if (on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      center();
    }
    function center() { var b = rail.querySelector(".gb-row.on"); if (b && rail.clientHeight) rail.scrollTop = b.offsetTop - (rail.clientHeight - b.offsetHeight) / 2; }
    function lines(box) { return [].filter.call(box.querySelectorAll(".gb-row"), function (b) { return b.offsetParent; }); }
    drop.addEventListener("click", function (e) {
      var b = e.target.closest(".gb-row"); if (!b) return;
      if (b.it) want = b.it;
      input.value = ""; shut(); open(false); H.pick(+b.dataset.y);
    });
    drop.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      var l = lines(hits.hidden ? rail : hits), i = l.indexOf(document.activeElement), d = e.key === "ArrowDown" ? 1 : -1, n = i < 0 ? l.filter(function (b) { return b.classList.contains("on"); })[0] || l[0] : l[i + d];
      if (n) { e.preventDefault(); n.focus({ preventScroll: true }); n.scrollIntoView({ block: "nearest" }); }
    });
    left.addEventListener("keydown", function (e) { if (e.key === "Escape" && left.classList.contains("open")) { open(false); big.focus(); } });
    stage.addEventListener("pointerdown", function (e) { if (left.classList.contains("open") && !left.contains(e.target)) open(false); });

    function shut() { hits.hidden = true; hits.innerHTML = ""; rail.hidden = tabs.hidden = false; }
    function found(name, items, memo, near) {
      hits.innerHTML = ""; hits.hidden = false; rail.hidden = tabs.hidden = true;
      hits.appendChild(h("h3", { html: name + "<small>" + (items.length ? H.recorded(items.length) : memo) + "</small>" }));
      (near || []).forEach(function (r) { hits.appendChild(h("button.gb-row.new", { type: "button", "data-y": r[0], html: "<b>" + H.shortYear(r[0]).replace(/<\/?b>/g, "") + "</b><span>" + esc(text(r[6], r)) + "</span>" })); });
      items.slice(0, 120).forEach(function (it) {
        var b = h("button.gb-row" + (it.k === "d" || it.k === "a" ? ".new" : ""), { type: "button", "data-y": it.y, html: "<b>" + H.shortYear(it.y).replace(/<\/?b>/g, "") + "</b><span>" + esc(title(it)) + "<em>" + L(H.kinds[it.k]) + "</em></span>" });
        b.it = it; hits.appendChild(b);
      });
      if (items.length > 120) hits.appendChild(h("button.gb-all", { type: "button", text: T("Xem cả " + items.length + " mục ở dạng danh sách", "See all " + items.length + " as a list"), on: { click: function () { H.list(true); } } }));
      hits.scrollTop = 0;
    }
    var timer = 0;
    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { if (index) H.ask(input.value); }, 180); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { clearTimeout(timer); if (index) H.ask(input.value, true); if (mode() === 0) input.blur(); }
      else if (e.key === "Escape" && input.value) { e.stopPropagation(); input.value = ""; H.ask(""); }
    });

    function first() { seen = true; if (spot) globe.go(spot.lon, spot.lat * .6, 1); }
    function boot() {
      if (TL.hold) { setTimeout(boot, 400); return; }
      if (ready) return; ready = true;
      Promise.all([TL.globe.load(), pics || fetch("js/data/globe-pics.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })]).then(function (d) {
        pics = d[1];
        globe = TL.globe.make(host, {
          room: room, pick: function (s) { choose(s, 0); }, landed: anchor,
          nudge: function () { toast.textContent = /Mac/.test(navigator.platform) ? T("Giữ ⌘ rồi lăn chuột để phóng to", "Hold ⌘ and scroll to zoom") : T("Giữ Ctrl rồi lăn chuột để phóng to", "Hold Ctrl and scroll to zoom"); toast.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { toast.classList.remove("on"); }, 1600); }
        });
        el.globe = globe; globe.view.tabIndex = 0;
        globe.view.addEventListener("keydown", function (e) {
          var k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], c = globe.cam, s = 18 / c.z;
          if (k) { e.preventDefault(); globe.go(c.lon + k[0] * s, Math.max(-80, Math.min(80, c.lat + k[1] * s)), c.z, 260); }
          else if (e.key === "+" || e.key === "=") globe.zoom(1.5); else if (e.key === "-") globe.zoom(1 / 1.5); else if (e.key === "0") globe.whole();
        });
        globe.names(Object.keys(index.countries).map(function (c) { var n = index.countries[c]; return [L(n), n[2], n[3]]; }));
        globe.live(true); globe.resize();
        if (window.IntersectionObserver) { var o = new IntersectionObserver(function (l) { if (l.some(function (x) { return x.isIntersecting; })) { o.disconnect(); first(); } }, { threshold: .45 }); o.observe(host); } else first();
        if (year != null) { globe.year(year); globe.spots(spots); globe.choose(spot); fill(); anchor(); }
        if (window.ResizeObserver) new ResizeObserver(function () { globe.resize(); anchor(); }).observe(panel);
      }).catch(function () { ready = null; toast.textContent = T("Chưa tải được quả địa cầu. Danh sách bên dưới vẫn dùng được.", "Could not load the globe. The list below still works."); toast.classList.add("on"); H.list(true); });
    }

    el.start = function (ix) {
      index = ix; build(); shut();
      if (window.IntersectionObserver) { var o = new IntersectionObserver(function (l) { if (l.some(function (x) { return x.isIntersecting; })) { o.disconnect(); boot(); } }, { rootMargin: "700px 0px" }); o.observe(el); } else boot();
    };
    el.show = show; el.found = found; el.input = input; el.open = open;
    el.state = function () { return { year: year, spots: spots, lost: lost, spot: spot, at: at }; };
    el.choose = choose;
    return el;
  };
  TL.atlas.listing = function (v) { if (v != null) listing = v; return listing; };
})();
