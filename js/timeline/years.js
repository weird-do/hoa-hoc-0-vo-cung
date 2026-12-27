(function () {
  var Chem = window.Chem, TL = Chem.Timeline, h = Chem.ui.h;
  var DATA = "js/data/history/", index = null, loading = null, parts = {}, last = null;

  var KINDS = {
    d: ["Phát hiện", "Discovered"], a: ["Biết từ thời cổ", "Known since antiquity"], i: ["Tách được lần đầu", "First isolated"],
    n: ["Nhận ra là nguyên tố", "Shown to be an element"], r: ["Tìm thấy lần nữa", "Found again"], e: ["Dấu hiệu sớm", "Early sign"],
    x: ["Còn tranh cãi hoặc bị bác", "Disputed or rejected"], m: ["Dấu mốc hoá học", "Chemistry milestone"]
  };
  var ALIAS = { anh: "GB", uk: "GB", england: "GB", britain: "GB", "great britain": "GB", "nuoc anh": "GB", "hoa ky": "US", usa: "US", us: "US", america: "US", "nuoc my": "US", "nuoc phap": "FR", "nuoc duc": "DE", "nuoc nga": "RU", italia: "IT", nhat: "JP" };

  function T(vi, en) { return Chem.isEN() ? en : vi; }
  function L(a) { return typeof a === "string" ? a : a[Chem.isEN() ? 1 : 0]; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function num(n) { return n < 10000 ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, T(".", ",")); }
  function low(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function isNew(it) { return it.k === "d" || it.k === "a"; }
  function code(key) { return key.split(":")[0]; }

  function get(name) { return fetch(DATA + name).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); }
  function loadIndex() {
    if (!loading) { loading = get("index.json").then(function (d) { return (index = d); }); loading.catch(function () { loading = null; }); }
    return loading;
  }
  function loadPart(i) {
    if (!parts[i]) { parts[i] = get(index.files[i]); parts[i].catch(function () { delete parts[i]; }); }
    return parts[i];
  }
  function loadAll() { return Promise.all(index.files.map(function (f, i) { return loadPart(i); })).then(function (all) { return [].concat.apply([], all); }); }
  TL.history = { index: loadIndex, all: function () { return loadIndex().then(loadAll); }, kinds: KINDS };

  function yearText(y, approx) {
    if (y <= -100000) { var m = num(Math.round(-y / 1e5) / 10); return T(m + " triệu năm trước", m + " million years ago"); }
    var s = y < 0 ? num(-y) + T(" TCN", " BC") : String(y);
    return approx ? T("Khoảng " + (y < 0 ? "" : "năm ") + s, "About " + (y < 0 || y > 999 ? "" : "AD ") + s) : T("Năm " + s, s);
  }
  function shortYear(y) {
    if (y <= -100000) return "<b>" + num(Math.round(-y / 1e5) / 10) + "</b><small>" + T("triệu năm", "million yrs") + "</small>";
    return y < 0 ? "<b>" + num(-y) + "</b><small>" + T("TCN", "BC") + "</small>" : "<b>" + y + "</b>";
  }
  function countText(el, other) {
    var a = [];
    if (el) a.push(T(el + " nguyên tố mới", plural(el, "new element", "new elements")));
    if (other) a.push(T(other + (el ? " việc khác" : " sự kiện"), plural(other, el ? "other event" : "event", el ? "other events" : "events")));
    return a.join(" · ");
  }

  function person(w) {
    return "<b>" + esc(L(w[0])) + "</b>" + (w[1] ? " (" + L(index.countries[w[1]]) + ")" : "");
  }
  function place(p) {
    var cc = code(p[0]), city = index.cities[p[0]], s = "<b>" + L(index.countries[cc]) + "</b>" + (city ? ", " + L(city) : "");
    return s + (p[1] ? ' <span class="hy-old">(' + T("khi đó: ", "then: ") + L(p[1]) + ")</span>" : "");
  }
  function names(it) { return it.z ? it.z.map(function (z) { return Chem.elName(Chem.ELEMENTS[z - 1]); }) : [L(it.n)]; }

  function card(it, dated) {
    var tiles = it.z ? it.z.map(function (z) {
      var e = Chem.ELEMENTS[z - 1];
      return '<a class="hy-el" href="#/element/' + z + '" style="--k:' + Chem.CATS[e.cat].color + '" aria-label="' + esc(Chem.elName(e)) + '"><small>' + z + "</small><b>" + e.sym + "</b></a>";
    }).join("") : "";
    var who = it.w.length ? it.w.map(person).join(", ") : "<i>" + T("không rõ", "unknown") + "</i>";
    var where = it.p.length ? it.p.map(place).join("; ") : "<i>" + T("không rõ", "unknown") + "</i>";
    return h("article.hy-card" + (isNew(it) ? ".new" : ""), { html:
      (tiles ? '<div class="hy-els' + (it.z.length > 1 ? " many" : "") + '">' + tiles + "</div>" : "") +
      '<div class="hy-tx">' + (dated ? '<button type="button" class="hy-jump" data-y="' + it.y + '">' + yearText(it.y, it.a) + "</button>" : "") +
      '<span class="hy-kind">' + L(KINDS[it.k]) + "</span><h3>" + esc(names(it).join(", ")) + "</h3>" +
      "<p>" + esc(L(it.t)) + '</p><dl><dt>' + T("Ai", "Who") + "</dt><dd>" + who + "</dd><dt>" + T("Ở đâu", "Where") + "</dt><dd>" + where + "</dd></dl>" +
      '<div class="hy-links">' + (it.m ? '<button type="button" class="hy-scene" data-m="' + it.m + '">' + T("Xem cảnh", "See the scene") + "</button>" : "") +
      "<span>" + T("Nguồn:", "Source:") + "</span>" + it.s.map(function (s) { return '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(s[0]) + "</a>"; }).join("") + "</div></div>" });
  }

  function blob(it) {
    if (it.q) return it.q;
    var a = [], b = [];
    (it.z || []).forEach(function (z) { var e = Chem.ELEMENTS[z - 1]; a.push(e.name, e.vn || "", e.sym); });
    if (it.n) a.push(it.n[0], it.n[1]);
    it.w.forEach(function (w) { a.push([].concat(w[0]).join(" ")); if (w[1]) b.push(index.countries[w[1]].slice(0, 2).join(" ")); });
    it.p.forEach(function (p) { b.push(index.countries[code(p[0])].slice(0, 2).join(" "), (index.cities[p[0]] || []).slice(0, 2).join(" "), (p[1] || []).join(" ")); });
    b.push(KINDS[it.k].join(" "), String(Math.abs(it.y)));
    return (it.q = [a.join(" "), b.join(" "), it.t.join(" ")].map(function (s) { return [" " + s.toLowerCase().normalize("NFC"), " " + Chem.norm(s)]; }));
  }
  function inCountry(it, cc) { return it.p.some(function (p) { return code(p[0]) === cc; }) || it.w.some(function (w) { return w[1] === cc; }); }
  function countryOf(q) {
    var n = Chem.norm(q);
    if (ALIAS[n]) return ALIAS[n];
    return Object.keys(index.countries).filter(function (c) { return Chem.norm(index.countries[c][0]) === n || Chem.norm(index.countries[c][1]) === n; })[0] || null;
  }
  function find(items, q) {
    var low = q.toLowerCase().normalize("NFC"), plain = low === low.normalize("NFD").replace(/[\u0300-\u036f]/g, "") && low.indexOf("đ") < 0;
    var words = (plain ? Chem.norm(q) : low).split(/[\s,;]+/).filter(Boolean), sym = Chem.ELEMENTS.filter(function (e) { return e.sym.toLowerCase() === low; })[0], out = [];
    items.forEach(function (it, i) {
      var score = 0, f = blob(it);
      if (sym && it.z && it.z.indexOf(sym.Z) >= 0) score = 30;
      var hit = words.every(function (w) {
        for (var k = 0; k < 3; k++) if (f[k][plain ? 1 : 0].search(new RegExp("[^\\p{L}\\d]" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "u")) >= 0) { score += [8, 4, 1][k]; return true; }
        return false;
      });
      if (hit || score >= 30) out.push([score + (isNew(it) ? 2 : 0), i, it]);
    });
    return out.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (r) { return r[2]; });
  }

  function xy(key) { var p = index.cities[key] || index.countries[key]; return [(p[3] + 180) * 2, (84 - p[2]) * 2]; }

  function map() {
    var win = [0, 0, 720], dots = h("div.hy-dots", { "aria-hidden": "true" }), land = h("div.hy-land", { html: '<svg viewBox="0 0 720 282" role="img" aria-label="' + T("Bản đồ thế giới", "World map") + '"><path d="' + TL.land + '"/></svg>' }), el = h("div.hy-map", {}, [land, dots]);
    var known = Object.keys(index.cities).concat(Object.keys(index.countries).filter(function (c) { return index.countries[c][5]; }));
    el.show = function (keys) {
      var on = {}, boxes = [], w = el.clientWidth || 360, scale;
      dots.innerHTML = "";
      keys.forEach(function (k) { on[k] = (on[k] || 0) + 1; });
      frame(Object.keys(on).map(xy)); scale = w / win[2];
      Object.keys(on).forEach(function (k) { var p = spot(k), x = p[0] * scale, y = p[1] * scale; boxes.push([x - 7, y - 7, x + 7, y + 7]); });
      known.forEach(function (k) { if (!on[k]) add(k, "i"); });
      Object.keys(on).sort(function (a, b) { return on[b] - on[a]; }).forEach(function (k) {
        var d = add(k, "i.on"), p = spot(k), name = L(index.cities[k] || index.countries[k]).split(",")[0], x = p[0] * scale, y = p[1] * scale, bw = name.length * 7.2 + 8, bh = 17;
        if (Object.keys(on).length > 14) return;
        [[10, -bh / 2], [-bw - 10, -bh / 2], [-bw / 2, -bh - 9], [-bw / 2, 9], [7, -bh - 7], [7, 7], [-bw - 7, -bh - 7], [-bw - 7, 7]].some(function (o) {
          var b = [x + o[0], y + o[1], x + o[0] + bw, y + o[1] + bh];
          if (b[0] < 2 || b[2] > w - 2 || b[1] < 2 || boxes.some(function (c) { return b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]; })) return false;
          boxes.push(b); d.appendChild(h("b", { text: name, style: { left: o[0] + "px", top: o[1] + "px" } }));
          return true;
        });
      });
    };
    function spot(k) { var p = xy(k); return [p[0] - win[0], p[1] - win[1]]; }
    function frame(ps) {
      var a = [720, 282, 0, 0], w = 720, x = 0, y = 0;
      ps.forEach(function (p) { a = [Math.min(a[0], p[0]), Math.min(a[1], p[1]), Math.max(a[2], p[0]), Math.max(a[3], p[1])]; });
      if (ps.length) {
        w = Math.min(720, Math.max(300, a[2] - a[0] + 130, (a[3] - a[1] + 60) * 720 / 282));
        x = Math.max(0, Math.min(720 - w, (a[0] + a[2] - w) / 2)); y = Math.max(0, Math.min(282 * (1 - w / 720), (a[1] + a[3]) / 2 - w * 141 / 720));
      }
      win = [x, y, w];
      land.style.transform = "scale(" + 720 / w + ") translate(" + -x / 7.2 + "%," + -y / 2.82 + "%)";
    }
    function add(k, tag) {
      var p = spot(k), d = h(tag, { style: { left: p[0] / win[2] * 100 + "%", top: p[1] / win[2] * 720 / 2.82 + "%" } });
      dots.appendChild(d); return d;
    }
    el.near = function (e) {
      var r = el.getBoundingClientRect(), s = win[2] / r.width, x = win[0] + (e.clientX - r.left) * s, y = win[1] + (e.clientY - r.top) * s, best = null, d0 = 26 * s;
      known.forEach(function (k) { var p = xy(k), d = Math.hypot(p[0] - x, p[1] - y); if (d < d0) { d0 = d; best = code(k); } });
      return best;
    };
    return el;
  }

  function group(y) { return y < 1600 ? 0 : Math.floor(y / 100); }
  function groupName(g) { return g === 0 ? T("Trước 1600", "Before 1600") : g >= 20 ? T("Từ 2000", "2000 on") : g + "00–" + g + "99"; }

  TL.years = function (timeline) {
    var cur = null, mode = null, shown = 0, list = [], cols = {}, timer = 0, ticket = 0, world = null;
    var input = h("input", { type: "search", id: "hy-q", autocomplete: "off", enterkeyhint: "search", placeholder: T("Gõ năm, nguyên tố, người, nước", "Year, element, person, country") });
    var sub = h("p.hy-sub"), rail = h("div.hy-rail"), track = h("div.hy-track", {}, [rail]), head = h("div.hy-head", { "aria-live": "polite" }), cards = h("div.hy-cards"), more = h("button.hy-more", { type: "button" }), side = h("div.hy-side"), chips = h("div.hy-chips");
    var prev = h("button.tl-arrow", { type: "button", "aria-label": T("Năm có phát hiện trước đó", "Previous year with a discovery"), html: "‹", on: { click: function () { step(-1); } } });
    var next = h("button.tl-arrow", { type: "button", "aria-label": T("Năm có phát hiện tiếp theo", "Next year with a discovery"), html: "›", on: { click: function () { step(1); } } });
    var body = h("div.hy-body", {}, [h("div.hy-main", {}, [head, cards, more]), side]);
    var strip = h("div.hy-strip", {}, [prev, track, next]);
    var el = h("section.hy", { "aria-label": T("Tìm ra theo năm", "Discoveries by year") }, [
      h("div.hy-top", {}, [h("div", {}, [h("h2", { text: T("Tìm ra theo năm", "Discoveries by year") }), sub]), h("label.hy-find", { for: "hy-q" }, [h("span", { text: T("Tới năm hoặc tìm", "Go to a year or search") }), input])]), strip, body]);

    function wide() { return window.innerWidth >= 820; }
    function at(y) { for (var i = 0; i < index.years.length; i++) if (index.years[i][0] === y) return i; return -1; }
    function step(d) { var i = at(cur) + d; if (index.years[i]) { input.value = ""; pick(index.years[i][0]); } }

    function build() {
      var most = 1, gs = {}, order = [];
      index.years.forEach(function (y) { most = Math.max(most, y[1] + y[2]); var g = group(y[0]); if (!gs[g]) { gs[g] = []; order.push(g); } gs[g].push(y); });
      var unit = Math.min(9, 58 / most);
      el.style.setProperty("--u", unit + "px"); el.classList.toggle("dense", unit < 5);
      order.sort(function (a, b) { return a - b; }).forEach(function (g) {
        var row = h("div.hy-row"), n = 0;
        gs[g].forEach(function (y) {
          n += y[1];
          row.appendChild(cols[y[0]] = h("button.hy-y", { type: "button", tabindex: "-1", "aria-label": yearText(y[0], y[4]) + ": " + countText(y[1], y[2]), html: '<span class="hy-bar"><i class="o" style="--n:' + y[2] + '"></i><i class="e" style="--n:' + y[1] + '"></i></span>' + shortYear(y[0]), on: { click: function () { input.value = ""; pick(y[0]); } } }));
        });
        rail.appendChild(h("div.hy-seg", {}, [h("span.hy-seg-n", {}, [h("b", { text: groupName(g) }), " " + T(n + " nguyên tố", plural(n, "element", "elements"))]), row]));
      });
      var places = Object.keys(index.countries).filter(function (c) { return index.countries[c][5]; });
      sub.innerHTML = '<span><i class="e"></i>' + T("nguyên tố mới", "new element") + '</span><span><i class="o"></i>' + T("sự kiện khác", "other event") + "</span><span>" +
        T("118 nguyên tố, " + index.items + " mục, " + index.years.length + " năm, " + places.length + " nước", "118 elements, " + index.items + " entries, " + index.years.length + " years, " + places.length + " countries") + "</span>";
      world = map(); side.appendChild(world); side.appendChild(chips);
      world.addEventListener("click", function (e) { var c = world.near(e); if (c) country(c); });
      places.sort(function (a, b) { return index.countries[b][5] - index.countries[a][5]; }).forEach(function (c) {
        var n = index.countries[c];
        chips.appendChild(h("button.hy-chip", { type: "button", "data-c": c, "aria-label": L(n) + ": " + countText(n[4], n[5] - n[4]), html: esc(L(n)) + " <b>" + n[5] + "</b>", on: { click: function () { mode && mode.c === c ? (input.value = "", pick(cur)) : country(c); } } }));
      });
      side.appendChild(h("details.hy-how", {}, [h("summary", { text: T("Số liệu này từ đâu?", "Where does this come from?") }), h("p", { html: T(
        "Năm lấy theo số đông trong bốn nguồn: Royal Society of Chemistry, Wikipedia, Wikidata và bảng dữ liệu mendeleev. Nếu Royal Society of Chemistry ghi năm khác thì mục đó có nói; ba nguồn kia có thể lệch vài năm. Nước trong ngoặc sau tên người là quê của người ấy. “Không rõ” nghĩa là chưa tìm được nguồn đáng tin. Bản đồ: Natural Earth; toạ độ: GeoNames (CC BY 4.0).",
        "Years follow the majority of four sources: the Royal Society of Chemistry, Wikipedia, Wikidata and the mendeleev data set. If the Royal Society of Chemistry gives another year, the entry says so; the other three can differ by a few years. A country in brackets after a name is where that person came from. “Unknown” means no reliable source was found. Map: Natural Earth; coordinates: GeoNames (CC BY 4.0).") })]));
    }

    function center(smooth) {
      var c = cols[cur]; if (!c || !track.clientWidth) return;
      var a = track.getBoundingClientRect(), b = c.getBoundingClientRect(), x = track.scrollLeft + b.left - a.left - (a.width - b.width) / 2;
      if (smooth && !TL.still() && track.scrollTo) track.scrollTo({ left: x, behavior: "smooth" }); else track.scrollLeft = x;
    }
    function fill(items, title, note, dated) {
      list = items; shown = 0; cards.innerHTML = ""; cards.classList.toggle("dated", !!dated);
      head.innerHTML = "<h3>" + title + "</h3>" + (note ? "<p>" + note + "</p>" : "");
      mode = dated ? mode || {} : null;
      el.classList.toggle("finding", !!dated);
      if (dated) head.appendChild(h("button.hy-clear", { type: "button", text: T("Về ", "Back to ") + low(yearText(cur, index.years[at(cur)][4])), on: { click: function () { input.value = ""; pick(cur); } } }));
      grow(wide() ? 12 : dated ? 6 : 4);
      var keys = [];
      items.forEach(function (it) { it.p.forEach(function (p) { keys.push(p[0]); }); });
      world.show(keys);
      [].forEach.call(chips.children, function (c) { c.classList.toggle("on", keys.some(function (k) { return code(k) === c.dataset.c; })); c.setAttribute("aria-pressed", String(!!(mode && mode.c === c.dataset.c))); });
    }
    function grow(n) {
      list.slice(shown, shown + n).forEach(function (it) { cards.appendChild(card(it, cards.classList.contains("dated"))); });
      shown = Math.min(list.length, shown + n);
      more.hidden = shown >= list.length;
      more.textContent = T("Xem thêm " + (list.length - shown) + " mục", "Show " + (list.length - shown) + " more");
    }
    more.addEventListener("click", function () { grow(24); });

    function pick(y, quiet) {
      var i = at(y); if (i < 0) return;
      var row = index.years[i], t = ++ticket; cur = last = y; mode = null;
      Object.keys(cols).forEach(function (k) { var on = +k === y; cols[k].classList.toggle("on", on); cols[k].tabIndex = on ? 0 : -1; if (on) cols[k].setAttribute("aria-current", "true"); else cols[k].removeAttribute("aria-current"); });
      prev.disabled = i === 0; next.disabled = i === index.years.length - 1;
      center(!quiet);
      loadPart(row[3]).then(function (d) {
        if (t === ticket) fill(d.filter(function (it) { return it.y === y; }), yearText(y, row[4]), countText(row[1], row[2]));
      }).catch(function () { if (t === ticket) broken(function () { pick(y); }); });
    }
    function search(work) {
      var t = ++ticket;
      loadAll().then(function (d) { if (t === ticket) work(d); }).catch(function () { if (t === ticket) broken(function () { search(work); }); });
    }
    function country(c) {
      input.value = L(index.countries[c]);
      search(function (d) {
        var r = d.filter(function (it) { return inCountry(it, c); }), n = r.reduce(function (s, it) { return s + (isNew(it) ? it.z.length : 0); }, 0);
        mode = { c: c };
        fill(r, L(index.countries[c]), T(r.length + " mục, trong đó " + n + " nguyên tố mới", plural(r.length, "entry", "entries") + ", including " + plural(n, "new element", "new elements")), true);
      });
    }
    function ask(q, sure) {
      q = q.trim();
      if (!q) { pick(cur); return; }
      var m = /^(?:năm |year )?(\d{1,7})\s*(tcn|bc|bce)?$/i.exec(q.replace(/(\d)[.,](?=\d{3})/g, "$1"));
      if (m) {
        if (m[1].length < 3 && !m[2] && !sure) return;
        var y = m[2] ? -m[1] : +m[1];
        if (at(y) >= 0) { pick(y); return; }
        if (m[1].length > 3 || sure || m[2]) none(y);
        return;
      }
      if (q.length < 2 && !Chem.ELEMENTS.some(function (e) { return e.sym.toLowerCase() === q.toLowerCase(); })) return;
      var c = countryOf(q);
      if (c) { country(c); return; }
      search(function (d) {
        var r = find(d, q); mode = {};
        fill(r, "“" + esc(q) + "”", r.length ? T(r.length + " mục", plural(r.length, "entry", "entries")) : T("Chưa thấy mục nào. Thử tên nguyên tố, tên người, nước hoặc một năm.", "Nothing found. Try an element, a person, a country or a year."), true);
      });
    }
    function none(y) {
      ticket++; mode = {};
      var before = null, after = null;
      index.years.forEach(function (r) { if (r[0] < y) before = r; else if (!after) after = r; });
      fill([], yearText(y), T("Kho hiện chưa ghi phát hiện nào trong năm này. Gần nhất:", "No discovery is recorded for this year yet. Nearest:"), true);
      [before, after].forEach(function (r) { if (r) head.insertBefore(h("button.hy-clear", { type: "button", text: yearText(r[0], r[4]), on: { click: function () { input.value = ""; pick(r[0]); } } }), head.lastChild); });
      head.lastChild.remove();
    }
    function broken(again) {
      head.innerHTML = ""; cards.innerHTML = ""; more.hidden = true;
      head.appendChild(h("p", { text: T("Chưa tải được dữ liệu các năm.", "Could not load the discoveries.") }));
      head.appendChild(h("button.hy-clear", { type: "button", text: T("Thử lại", "Try again"), on: { click: again } }));
    }

    input.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { if (index) ask(input.value); }, 180); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { clearTimeout(timer); if (index) ask(input.value, true); if (!wide()) input.blur(); } else if (e.key === "Escape") { input.value = ""; if (index) pick(cur); } });
    strip.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault(); e.stopPropagation(); step(e.key === "ArrowRight" ? 1 : -1); if (cols[cur]) cols[cur].focus({ preventScroll: true });
    });
    cards.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.y) { input.value = ""; pick(+b.dataset.y); el.scrollIntoView({ block: "start", behavior: TL.still() ? "auto" : "smooth" }); }
      if (b.dataset.m) { TL.list.some(function (m, i) { if (m.id === b.dataset.m) timeline.go(i); return m.id === b.dataset.m; }); timeline.scrollIntoView({ block: "center", behavior: TL.still() ? "auto" : "smooth" }); }
    });
    function link() {
      var cards = timeline.querySelectorAll(".tl-card");
      TL.list.forEach(function (m, i) {
        var y = index.scenes[m.id], text = y == null || y <= -10000 ? T("Theo năm", "By year") : yearText(y).replace(/^\d+$/, T("Năm ", "Year ") + "$&");
        cards[i].querySelector(".tl-go").insertAdjacentElement("afterend", h("button.tl-year", { type: "button", html: text + ' <span aria-hidden="true">↓</span>', on: { click: function () { input.value = ""; pick(y == null ? cur : y); el.scrollIntoView({ block: "start", behavior: TL.still() ? "auto" : "smooth" }); } } }));
      });
    }
    timeline.onpick = function (m) { if (index && index.scenes[m.id] != null && !input.value) pick(index.scenes[m.id]); };

    var width = 0;
    function fit() { var w = track.clientWidth; if (w === width || !index) return; width = w; center(); if (world) world.show([].concat.apply([], list.map(function (it) { return it.p.map(function (p) { return p[0]; }); }))); }
    if (window.ResizeObserver) new ResizeObserver(fit).observe(track); else window.addEventListener("resize", fit);

    function start() {
      loadIndex().then(function () { strip.hidden = false; build(); link(); pick(last != null && at(last) >= 0 ? last : 1898, true); requestAnimationFrame(fit); }).catch(function () { strip.hidden = true; broken(start); });
    }
    start();
    el.pick = pick; el.ask = ask;
    return el;
  };
})();
