(function () {
  var Chem = window.Chem, TL = Chem.Timeline, h = Chem.ui.h;
  var DATA = "js/data/history/", index = null, loading = null, parts = {}, last = null;

  var KINDS = {
    d: ["Phát hiện", "Discovered"], a: ["Biết từ thời cổ", "Known since antiquity"], i: ["Tách được lần đầu", "First isolated"],
    n: ["Nhận ra là nguyên tố", "Shown to be an element"], r: ["Tìm thấy lần nữa", "Found again"], e: ["Dấu hiệu sớm", "Early sign"],
    x: ["Còn tranh cãi hoặc bị bác", "Disputed or rejected"], s: ["Chất mới", "New substance"], c: ["Phản ứng", "Reaction"], l: ["Định luật, thuyết", "Law or theory"],
    p: ["Hiện tượng", "Phenomenon"], h: ["Phương pháp", "Method"], b: ["Cấu trúc", "Structure"], g: ["Dụng cụ", "Instrument"], u: ["Vật liệu, ứng dụng", "Material or use"], m: ["Dấu mốc khác", "Other milestone"], k: ["Đồng vị", "Isotope"], o: ["Khoáng vật", "Mineral"]
  };
  var TYPES = [
    ["e", "nguyên tố", "element", "elements"], ["s", "chất mới", "new substance", "new substances"], ["c", "phản ứng", "reaction", "reactions"], ["l", "định luật, thuyết", "law or theory", "laws and theories"],
    ["p", "hiện tượng", "phenomenon", "phenomena"], ["h", "phương pháp", "method", "methods"], ["b", "cấu trúc", "structure", "structures"], ["g", "dụng cụ", "instrument", "instruments"],
    ["u", "vật liệu, ứng dụng", "material or use", "materials and uses"], ["k", "đồng vị", "isotope", "isotopes"], ["o", "khoáng vật", "mineral", "minerals"], ["m", "dấu mốc khác", "other milestone", "other milestones"]
  ];
  var MADE = {
    FE: ["Cho hai hạt nhân hợp lại thành một; hạt nhân mới còn nóng nên bay bớt vài neutron, proton.", "Two nuclei were fused into one, which was still hot and boiled off a few neutrons or protons."],
    LP: ["Bắn hạt nhẹ như neutron, proton hay hạt alpha vào bia.", "Light particles such as neutrons, protons or alpha particles were fired at a target."],
    PF: ["Bắn hạt nhân nặng rất nhanh vào bia cho chúng vỡ ra, rồi lọc lấy mảnh.", "Fast heavy nuclei were broken up on a target and the pieces were sorted."],
    MS: ["Nhận ra khối lượng nhờ điện trường và từ trường làm lệch đường bay.", "Its mass was read from how electric and magnetic fields bend its path."],
    SP: ["Bắn hạt rất nhanh làm hạt nhân nặng vỡ vụn, rồi lọc lấy mảnh.", "Very fast particles shattered heavy nuclei and the pieces were sorted."],
    NF: ["Lọc ra từ mảnh vỡ khi neutron làm hạt nhân nặng phân hạch.", "Sorted out of the pieces left when neutrons split heavy nuclei."],
    CPF: ["Lọc ra từ mảnh vỡ khi hạt mang điện làm hạt nhân nặng phân hạch.", "Sorted out of the pieces left when charged particles split heavy nuclei."],
    SF: ["Lọc ra từ mảnh vỡ của hạt nhân nặng tự phân hạch.", "Sorted out of the pieces of heavy nuclei that split on their own."],
    NC: ["Cho hạt nhân bắt thêm neutron.", "Nuclei were made to capture neutrons."],
    PC: ["Cho hạt nhân bắt thêm proton.", "Nuclei were made to capture protons."],
    DI: ["Cho hai hạt nhân nặng va sâu vào nhau và trao đổi nhiều proton, neutron.", "Two heavy nuclei collided deeply and swapped many protons and neutrons."],
    TR: ["Cho hai hạt nhân lướt qua nhau và chuyển vài proton, neutron.", "Two nuclei grazed each other and passed over a few protons or neutrons."],
    SB: ["Dùng chùm hạt nhân phóng xạ cho phản ứng thêm lần nữa.", "A beam of radioactive nuclei was made to react once more."],
    PN: ["Chiếu tia gamma năng lượng cao vào bia.", "High-energy gamma rays were shone on a target."],
    PI: ["Bắn chùm hạt pion vào bia.", "A beam of pions was fired at a target."],
    RD: ["Tìm ra khi theo dõi phân rã phóng xạ.", "Found by following radioactive decay."],
    AS: ["Nhận ra nhờ vạch quang phổ lệch đi một chút.", "Recognised by slightly shifted lines in its spectrum."],
    TNT: ["Tìm thấy trong mảnh vụn của một vụ thử bom nhiệt hạch.", "Found in the debris of a thermonuclear bomb test."]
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
  function typeOf(it) { return "adinrex".indexOf(it.k) >= 0 ? "e" : it.k; }
  function tally(items) { var c = {}; items.forEach(function (it) { var k = typeOf(it); c[k] = (c[k] || 0) + 1; }); return c; }
  function total(c) { return Object.keys(c).reduce(function (s, k) { return s + c[k]; }, 0); }
  function upper(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function get(name) { return fetch(DATA + name).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }); }
  function loadIndex() {
    if (!loading) { loading = get("index.json").then(function (d) { return (index = d); }); loading.catch(function () { loading = null; }); }
    return loading;
  }
  function loadPart(i) {
    if (!parts[i]) { parts[i] = get(index.files[i]).then(settle); parts[i].catch(function () { delete parts[i]; }); }
    return parts[i];
  }
  function settle(items) {
    items.forEach(function (it) {
      it.p.forEach(function (p) { if (p.length > 2 && !index.cities[p[0]]) { var name = p[0].slice(p[0].indexOf(":") + 1); index.cities[p[0]] = [name, name, p[2], p[3], 1]; } });
      if (it.k === "o") mineral(it);
      else if (it.v) isotope(it);
      else if (!it.s) it.s = [article(it.u)];
    });
    return items;
  }
  function article(title) { return ["Wikipedia: " + title, "https://en.wikipedia.org/wiki/" + encodeURIComponent(title.replace(/ /g, "_"))]; }
  var LISTED = "https://cnmnc.units.it/", PAGES = { P: "P–Q", Q: "P–Q", U: "U–V", V: "U–V", W: "W–X", X: "W–X", Y: "Y–Z", Z: "Y–Z" };
  function mineral(it) {
    var add = function (vi, en) { it.t[0] += " " + vi; it.t[1] += " " + en; }, first = [].concat(it.n).pop().normalize("NFD").charAt(0).toUpperCase();
    var f = it.f ? [" có công thức " + it.f, " with formula " + it.f] : ["", ""], b = it.b || 0;
    it.t = it.i ? ["Khoáng vật" + f[0] + ", hồ sơ IMA số " + it.i + ".", "Mineral" + f[1] + ", IMA number " + it.i + "."] : ["Khoáng vật" + f[0] + ".", "Mineral" + f[1] + "."];
    if (b & 1) add("Con người dùng từ lâu trước đó; năm ghi là năm có mô tả hoặc tên như ngày nay.", "In use long before; the year is that of its modern description or name.");
    else if (!it.i) add("Năm ghi là năm được mô tả hoặc đặt tên.", "The year is that of its description or naming.");
    if (b & 2) add("Tìm thấy trong thiên thạch.", "Found in a meteorite.");
    if (b & 4) add("Tìm thấy trong mẫu đá Mặt Trăng.", "Found in rock from the Moon.");
    if (b & 8) add("IMA chưa chắc đây là một loài riêng.", "The IMA lists it as a questionable species.");
    if (it.e) add("Tài liệu mô tả đầu tiên: " + it.e + ".", "First described in: " + it.e + ".");
    it.s = [];
    if (it.o) it.s.push([["Bài báo gốc", "Original paper"], "https://doi.org/" + encodeURI(it.o).replace(/#/g, "%23")]);
    if (it.j) it.s.push([["Bản tin IMA số " + it.j, "IMA newsletter " + it.j], index.news[it.j]]);
    if (it.x) it.s.push([["Wikipedia tiếng Đức: " + it.x, "German Wikipedia: " + it.x], "https://de.wikipedia.org/wiki/" + encodeURIComponent(it.x.replace(/ /g, "_"))]);
    if (it.u) it.s.push(article(it.u));
    if (it.g && it.g !== it.u) it.s.push(article(it.g));
    it.s.push([["Danh mục IMA", "IMA list"], b & 32 ? "https://en.wikipedia.org/wiki/List_of_minerals_recognized_by_the_International_Mineralogical_Association_(" + (PAGES[first] || first) + ")" : LISTED]);
    if (it.q) it.s.push(["Wikidata", "https://www.wikidata.org/wiki/Q" + it.q]);
    if (it.d) it.s.push(["Mindat", "https://www.mindat.org/min-" + it.d + ".html"]);
  }
  function isotope(it) {
    var z = it.v[0], a = it.v[1], n = a - z, e = Chem.ELEMENTS[z - 1], o = Chem.NUC && Chem.NUC.get(z, a), how = MADE[it.r] || ["", ""];
    it.n = [upper(e.name) + "-" + a, upper(e.name) + "-" + a];
    it.t = ["Đồng vị của " + e.name + (e.vn ? " (" + e.vn + ")" : "") + ": " + z + " proton, " + n + " neutron. " + how[0], "Isotope of " + e.name + ": " + plural(z, "proton", "protons") + ", " + plural(n, "neutron", "neutrons") + ". " + how[1]];
    it.s = [it.x === "nndc" ? ["NNDC", "https://www.nndc.bnl.gov/discovery/abstracts/" + z + "/" + a + ".pdf"] : ["arXiv " + it.x, "https://arxiv.org/abs/" + it.x]];
    if (o) it.s.push(["NUBASE2020", "https://doi.org/10.1088/1674-1137/abddae"]);
  }
  function life(it) {
    var o = Chem.NUC && Chem.NUC.get(it.v[0], it.v[1]);
    if (!o || (o.m !== "s" && o.lt == null)) return "";
    return o.m === "s" ? T(" Đồng vị này bền.", " It is stable.") : T(" Chu kì bán rã: ", " Half-life: ") + Chem.NUC.fmtT(o) + ".";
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
  function recorded(n) { return T("Đã ghi nhận " + n + " mục", plural(n, "entry", "entries") + " recorded"); }
  function breakdown(c) {
    return TYPES.filter(function (k) { return c[k[0]]; }).map(function (k) { var n = c[k[0]]; return T(n + " " + k[1], plural(n, k[2], k[3])); }).join(" · ");
  }
  function countText(c) { return recorded(total(c)) + ": " + breakdown(c); }

  function person(w) {
    return "<b>" + esc(L(w[0])) + "</b>" + (w[1] ? " (" + L(index.countries[w[1]]) + ")" : "");
  }
  function crowd(list) {
    if (list.length < 8) return list.map(person).join(", ");
    return list.slice(0, 6).map(person).join(", ") + ' <button type="button" class="hy-rest">' + T("và " + (list.length - 6) + " người khác", "and " + (list.length - 6) + " others") + "</button><span hidden>, " + list.slice(6).map(person).join(", ") + "</span>";
  }
  function place(p) {
    var cc = code(p[0]), city = index.cities[p[0]], s = "<b>" + L(index.countries[cc]) + "</b>" + (city ? ", " + L(city) : "");
    return s + (p[1] ? ' <span class="hy-old">(' + T("khi đó: ", "then: ") + L(p[1]) + ")</span>" : "");
  }
  function names(it) { return it.z ? it.z.map(function (z) { return Chem.elName(Chem.ELEMENTS[z - 1]); }) : [L(it.n)]; }

  function spots(items) {
    return [].concat.apply([], items.map(function (it) {
      return it.p.length ? it.p.map(function (p) { return p[0]; }) : it.w.map(function (w) { return w[1]; }).filter(Boolean);
    }));
  }

  function card(it, dated) {
    var tiles = it.z ? it.z.map(function (z) {
      var e = Chem.ELEMENTS[z - 1];
      return '<a class="hy-el" href="#/element/' + z + '" style="--k:' + Chem.CATS[e.cat].color + '" aria-label="' + esc(Chem.elName(e)) + '"><small>' + z + "</small><b>" + e.sym + "</b></a>";
    }).join("") : it.v ? '<a class="hy-el iso" href="#/element/' + it.v[0] + '" aria-label="' + esc(Chem.elName(Chem.ELEMENTS[it.v[0] - 1])) + '"><small>' + it.v[1] + "</small><b>" + Chem.ELEMENTS[it.v[0] - 1].sym + "</b></a>" : "";
    var none = "<i>" + (it.u || it.v || it.k === "o" ? T("chưa ghi", "not recorded yet") : T("không rõ", "unknown")) + "</i>";
    var who = it.w.length ? crowd(it.w) : none;
    var moon = it.k === "o" && it.b & 4;
    var where = it.p.length ? it.p.map(place).join("; ") + (it.l ? ", " + esc(it.l) : "") : moon ? "<b>" + T("Mặt Trăng", "The Moon") + "</b>" : none;
    var row = function (a, b) { return "<dt>" + a + "</dt><dd>" + b + "</dd>"; };
    var facts = !it.w.length && !it.p.length && !moon ? row(T("Ai, ở đâu", "Who, where"), none)
      : row(it.v && it.w.length === 1 || it.k === "o" && it.b & 16 ? T("Tác giả đầu", "First author") : it.k === "o" ? T("Mô tả bởi", "Described by") : T("Ai", "Who"), who) + (it.p.length || !it.w.some(function (w) { return w[1]; }) ? row(T("Ở đâu", "Where"), where) : "");
    return h("article.hy-card" + (isNew(it) ? ".new" : it.k === "o" ? ".ore" : it.k === "k" ? ".iso" : ""), { html:
      (tiles ? '<div class="hy-els' + (it.z && it.z.length > 1 ? " many" : "") + '">' + tiles + "</div>" : "") +
      '<div class="hy-tx">' + (dated ? '<button type="button" class="hy-jump" data-y="' + it.y + '">' + yearText(it.y, it.a) + "</button>" : "") +
      '<span class="hy-kind">' + L(KINDS[it.k]) + "</span><h3>" + esc(it.z ? upper(names(it).join(", ")) : L(it.n)) + "</h3>" +
      "<p>" + esc(L(it.t) + (it.v ? life(it) : "")) + '</p><dl>' + facts + "</dl>" +
      '<div class="hy-links">' + (it.m ? '<button type="button" class="hy-scene" data-m="' + it.m + '">' + T("Xem cảnh", "See the scene") + "</button>" : "") +
      (it.c ? '<a class="hy-page" href="#/compound/' + it.c + '">' + T("Xem chất này", "See this compound") + "</a>" : "") +
      it.s.map(function (s, i) { return "<span>" + (i ? "" : T("Nguồn:", "Source:") + " ") + '<a href="' + esc(s[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(L(s[0])) + "</a></span>"; }).join("") + "</div></div>" });
  }

  function blob(it) {
    if (it.blob) return it.blob;
    var a = [], b = [];
    (it.z || []).forEach(function (z) { var e = Chem.ELEMENTS[z - 1]; a.push(e.name, e.vn || "", e.sym); });
    if (it.n) a.push([].concat(it.n).join(" "));
    if (it.v) { var el = Chem.ELEMENTS[it.v[0] - 1]; a.push(el.vn ? el.vn + "-" + it.v[1] : "", el.sym + "-" + it.v[1], it.v[1] + el.sym); }
    it.w.forEach(function (w) { a.push([].concat(w[0]).join(" ")); if (w[1]) b.push(index.countries[w[1]].slice(0, 2).join(" ")); });
    it.p.forEach(function (p) { b.push(index.countries[code(p[0])].slice(0, 2).join(" "), (index.cities[p[0]] || []).slice(0, 2).join(" "), (p[1] || []).join(" ")); });
    b.push(KINDS[it.k].join(" "), String(Math.abs(it.y)), it.l || "");
    return (it.blob = [a.join(" "), b.join(" "), it.t.join(" ")].map(function (s) { return [" " + s.toLowerCase().normalize("NFC"), " " + Chem.norm(s)]; }));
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
    var tests = words.map(function (w) { return new RegExp("[^\\p{L}\\d]" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "u"); });
    items.forEach(function (it, i) {
      var score = 0, f = blob(it);
      if (sym && it.z && it.z.indexOf(sym.Z) >= 0) score = 30;
      var hit = tests.every(function (w) {
        for (var k = 0; k < 3; k++) if (w.test(f[k][plain ? 1 : 0])) { score += [8, 4, 1][k]; return true; }
        return false;
      });
      if (hit || score >= 30) out.push([score + (isNew(it) ? 2 : 0), i, it]);
    });
    return out.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (r) { return r[2]; });
  }

  function xy(key) { var p = index.cities[key] || index.countries[key]; return [(p[3] + 180) * 2, (84 - p[2]) * 2]; }

  function map() {
    var win = [0, 0, 720], dots = h("div.hy-dots", { "aria-hidden": "true" }), land = h("div.hy-land", { html: '<svg viewBox="0 0 720 282" role="img" aria-label="' + T("Bản đồ thế giới", "World map") + '"><path d="' + TL.land + '"/></svg>' }), el = h("div.hy-map", {}, [land, dots]);
    var known = Object.keys(index.cities).filter(function (c) { return !index.cities[c][4]; }).concat(Object.keys(index.countries).filter(function (c) { return index.countries[c][5]; }));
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
    var input = h("input", { type: "search", id: "hy-q", autocomplete: "off", enterkeyhint: "search", placeholder: T("Gõ năm, chất, người, nước", "Year, substance, person, country") });
    var sub = h("p.hy-sub"), rail = h("div.hy-rail"), track = h("div.hy-track", {}, [rail]), head = h("div.hy-head", { "aria-live": "polite" }), cards = h("div.hy-cards"), more = h("button.hy-more", { type: "button" }), side = h("div.hy-side"), chips = h("div.hy-chips"), types = h("div.hy-types", { role: "group", "aria-label": T("Lọc theo loại", "Filter by type") }), type = null, raw = null, sums = {}, segs = {};
    var prev = h("button.tl-arrow", { type: "button", "aria-label": T("Năm có phát hiện trước đó", "Previous year with a discovery"), html: "‹", on: { click: function () { step(-1); } } });
    var next = h("button.tl-arrow", { type: "button", "aria-label": T("Năm có phát hiện tiếp theo", "Next year with a discovery"), html: "›", on: { click: function () { step(1); } } });
    var body = h("div.hy-body", {}, [h("div.hy-main", {}, [head, cards, more]), side]);
    var strip = h("div.hy-strip", {}, [prev, track, next]);
    var flip = h("button.hy-clear.hy-flip", { type: "button", text: T("Về quả địa cầu", "Back to the globe"), on: { click: function () { view(false); } } });
    var atlas = TL.atlas({
      T: T, L: L, esc: esc, upper: upper, kinds: KINDS, names: names, crowd: crowd, life: life, yearText: yearText, shortYear: shortYear, recorded: recorded, list: view,
      step: function (d) { type = null; bars(); step(d); }, beside: function (d) { return index.years[at(cur) + d]; },
      pick: function (y) { input.value = ""; type = null; bars(); pick(y); }, ask: function (q, sure) { input.value = q; type = null; bars(); ask(q, sure); },
      scene: function (id) { stageTo(id); }
    });
    var old = h("div.hy-list"), fallen = false;
    var el = h("section.hy", { "aria-label": T("Tìm ra theo năm", "Discoveries by year") }, [atlas, old]);
    [
      h("div.hy-top", {}, [h("div", {}, [h("h2", { text: T("Tìm ra theo năm", "Discoveries by year") }), sub]), h("label.hy-find", { for: "hy-q" }, [h("span", { text: T("Tới năm hoặc tìm", "Go to a year or search") }), input])]), flip, types, strip, body].forEach(function (x) { old.appendChild(x); });
    function view(list, still) {
      TL.atlas.listing(list); el.classList.toggle("listing", list); old.hidden = !list; atlas.hidden = list;
      if (still) return;
      if (list && index) { width = 0; fit(); center(); }
      else if (!list && input.value !== atlas.input.value) atlas.input.value = input.value;
      (list ? flip : atlas.input).focus({ preventScroll: true });
      el.scrollIntoView({ block: "start", behavior: "auto" });
    }
    view(TL.atlas.listing(), true);

    function wide() { return window.innerWidth >= 820; }
    function at(y) { for (var i = 0; i < index.years.length; i++) if (index.years[i][0] === y) return i; return -1; }
    function count(y) { return type ? y[5][type] || 0 : y[1] + y[2]; }
    function beside(i, d) { do i += d; while (index.years[i] && !count(index.years[i])); return index.years[i]; }
    function step(d) { var y = beside(at(cur), d); if (y) { input.value = ""; pick(y[0]); } }
    function keep(items) { return type ? items.filter(function (it) { return typeOf(it) === type; }) : items; }

    function bars() {
      var most = 1;
      index.years.forEach(function (y) { most = Math.max(most, count(y)); });
      index.years.forEach(function (y) {
        var c = cols[y[0]], n = count(y), part = type ? { e: type === "e" ? n : 0, m: type === "o" ? n : 0, k: type === "k" ? n : 0 } : { e: y[1], m: y[5].o || 0, k: y[5].k || 0 }, tall = Math.max(4, 44 * Math.sqrt(n / most));
        part.o = Math.max(0, n - part.e - part.m - part.k);
        c.hidden = !n; c.querySelector("em").textContent = n;
        ["o", "k", "m", "e"].forEach(function (k) { var b = c.querySelector("." + k); b.hidden = !part[k]; b.style.height = Math.max(3, tall * part[k] / n) + "px"; });
      });
      Object.keys(segs).forEach(function (g) {
        var n = index.years.reduce(function (s, y) { return s + (group(y[0]) === +g ? count(y) : 0); }, 0);
        segs[g].hidden = !n; segs[g].querySelector("span").lastChild.textContent = " " + T(n + " mục", plural(n, "entry", "entries"));
      });
      [].forEach.call(types.children, function (b) { b.setAttribute("aria-pressed", String((b.dataset.t || null) === type)); });
    }
    function choose(k) {
      type = k === type ? null : k; bars();
      if (mode) { if (mode.y != null) none(mode.y); else fill(raw.items, raw.title, raw.note, true); center(); return; }
      if (!count(index.years[at(cur)])) {
        var i = at(cur), a = beside(i, -1), b = beside(i, 1);
        cur = (!a || (b && b[0] - cur < cur - a[0]) ? b : a)[0];
      }
      input.value = ""; pick(cur, true);
    }

    function build() {
      var gs = {}, order = [];
      index.years.forEach(function (y) { Object.keys(y[5]).forEach(function (k) { sums[k] = (sums[k] || 0) + y[5][k]; }); var g = group(y[0]); if (!gs[g]) { gs[g] = []; order.push(g); } gs[g].push(y); });
      order.sort(function (a, b) { return a - b; }).forEach(function (g) {
        var row = h("div.hy-row");
        gs[g].forEach(function (y) {
          row.appendChild(cols[y[0]] = h("button.hy-y", { type: "button", tabindex: "-1", "aria-label": yearText(y[0], y[4]) + ". " + countText(y[5]), html: '<span class="hy-bar"><em></em><i class="o"></i><i class="k"></i><i class="m"></i><i class="e"></i></span>' + shortYear(y[0]), on: { click: function () { input.value = ""; pick(y[0]); } } }));
        });
        rail.appendChild(segs[g] = h("div.hy-seg", {}, [h("span.hy-seg-n", {}, [h("b", { text: groupName(g) }), " "]), row]));
      });
      var places = Object.keys(index.countries).filter(function (c) { return index.countries[c][5]; });
      sub.innerHTML = '<span><i class="e"></i>' + T("nguyên tố mới", "new element") + '</span><span><i class="m"></i>' + T("khoáng vật", "mineral") + '</span><span><i class="k"></i>' + T("đồng vị", "isotope") + '</span><span><i class="o"></i>' + T("phát hiện khác", "other discovery") + "</span><span>" +
        T("Đã ghi nhận " + num(index.items) + " mục, " + index.years.length + " năm, " + places.length + " nước và vùng lãnh thổ. Còn bổ sung tiếp.", num(index.items) + " entries recorded, " + index.years.length + " years, " + places.length + " countries and territories. More to come.") + "</span>";
      types.appendChild(h("button.hy-type", { type: "button", "data-t": "", html: T("Tất cả", "All") + " <b>" + num(index.items) + "</b>", on: { click: function () { if (type) choose(type); } } }));
      TYPES.forEach(function (k) { if (sums[k[0]]) types.appendChild(h("button.hy-type", { type: "button", "data-t": k[0], html: esc(upper(T(k[1], k[3]))) + " <b>" + sums[k[0]] + "</b>", on: { click: function () { choose(k[0]); } } })); });
      bars();
      world = map(); side.appendChild(world); side.appendChild(chips);
      world.addEventListener("click", function (e) { var c = world.near(e); if (c) country(c); });
      places.sort(function (a, b) { return index.countries[b][5] - index.countries[a][5]; }).forEach(function (c) {
        var n = index.countries[c];
        chips.appendChild(h("button.hy-chip", { type: "button", "data-c": c, "aria-label": L(n) + ". " + recorded(n[5]), html: esc(L(n)) + " <b>" + n[5] + "</b>", on: { click: function () { mode && mode.c === c ? (input.value = "", pick(cur)) : country(c); } } }));
      });
      if (places.length > 24) {
        chips.classList.add("short");
        side.appendChild(h("button.hy-all", { type: "button", text: T("Xem cả " + places.length + " nước và vùng lãnh thổ", "Show all " + places.length + " countries and territories"), on: { click: function (e) { chips.classList.remove("short"); e.target.remove(); } } }));
      }
      side.appendChild(h("details.hy-how", {}, [h("summary", { text: T("Số liệu này từ đâu?", "Where does this come from?") }), h("div", { html: "<p>" + T(
        "Năm tìm ra nguyên tố lấy theo số đông trong bốn nguồn: Royal Society of Chemistry, Wikipedia, Wikidata và bảng dữ liệu mendeleev. Nếu Royal Society of Chemistry ghi năm khác thì mục đó có nói; ba nguồn kia có thể lệch vài năm.</p><p>Chất, phản ứng, phương pháp và các phát hiện khác lấy phần lớn từ Wikipedia: bài về chính thứ đó, trang của từng năm hoặc các niên biểu. Phần lớn các chất do máy rút từ câu có ghi năm trong bài Wikipedia; những câu dễ nhầm và một phần các câu còn lại đã được đọc lại, nên vẫn có thể còn mục sai. Phần lớn phương pháp, vật liệu, dụng cụ và định luật cũng do máy tìm câu có ghi năm, rồi từng mục được đọc lại cùng bài gốc. Các nguồn khác nhau có khi lệch một hai năm, vì có nơi tính lúc tìm ra, có nơi tính lúc công bố.</p><p>Khoáng vật lấy từ danh mục chính thức của Hiệp hội Khoáng vật học Quốc tế (IMA), bản tháng 11 năm 2026, giấy phép CC BY-SA 3.0: tên, công thức, nước và tài liệu mô tả đầu tiên. Từ năm 1959, năm ghi theo số hồ sơ IMA; trước đó là năm được mô tả hoặc đặt tên. Người mô tả là các tác giả của bài báo đầu tiên (theo Crossref), hoặc lấy từ bản tin của IMA, bài Wikipedia tiếng Anh, tiếng Đức và danh mục trích dẫn của các bài báo khác. Chỗ ghi “Tác giả đầu” là mới biết người đứng tên đầu. Nơi tìm thấy cụ thể phần lớn lấy từ Wikidata.</p><p>Đồng vị lấy từ loạt bài “Discovery of the isotopes” của Michael Thoennessen và cộng sự trên arXiv, cập nhật đến đầu năm 2024. Mỗi đồng vị ghi tác giả đầu của bài báo có bình duyệt đầu tiên nói rõ đã nhận ra nó, năm bài đó ra và nơi làm thí nghiệm. Đồng vị mới chỉ có trong báo cáo hội nghị thì chưa tính. Chu kì bán rã theo NUBASE2020.</p><p>“Chưa ghi” nghĩa là nguồn có thể có nhưng kho này chưa có. Độ cao cột tăng theo căn bậc hai của số mục, nên hãy nhìn con số trên cột.</p><p>Trên quả địa cầu, các nơi được đánh số 1, 2, 3… theo thứ tự tìm ra chỉ khi trong năm đó có ít nhất hai nơi đã biết ngày hoặc tháng; các nơi cùng tháng mà chưa rõ ngày thì chung một số. Nơi chưa rõ ngày thì không có số và bảng chú thích ghi rõ như vậy. Chấm rỗng là chỉ mới biết tên nước. Trái Đất được vẽ minh hoạ theo từng thời đại, biên giới là của ngày nay.</p><p>Danh sách này chưa đủ mọi phát hiện trong lịch sử và còn được bổ sung. Nước trong ngoặc là quê hoặc quốc tịch của người ấy, hay nước của hãng; mục chưa ghi nơi tìm ra thì bản đồ sáng ở nước này. “Không rõ” nghĩa là chưa tìm được nguồn đáng tin. Bản đồ: Natural Earth; toạ độ: GeoNames (CC BY 4.0).",
        "Years for elements follow the majority of four sources: the Royal Society of Chemistry, Wikipedia, Wikidata and the mendeleev data set. If the Royal Society of Chemistry gives another year, the entry says so; the other three can differ by a few years.</p><p>Substances, reactions, methods and other discoveries come mostly from Wikipedia: the article on the thing itself, the page for that year, or a timeline. Most substances were read by script from the sentence in the Wikipedia article that gives the year; the doubtful sentences and a sample of the rest were read again by hand, so a few entries may still be wrong. Most methods, materials, instruments and laws were also found by script, and each one was then read next to its article. Sources can differ by a year or two, because some count the discovery and others the publication.</p><p>Minerals come from the official list of the International Mineralogical Association (IMA), November 2026, licence CC BY-SA 3.0: name, formula, country and first reference. From 1959 the year is the one in the IMA number; before that, the year of description or naming. The describers are the authors of the first paper (from Crossref), or come from the IMA newsletters, English and German Wikipedia articles, and the reference lists of other papers. “First author” means only the first name is known so far. Exact localities come mostly from Wikidata.</p><p>Isotopes come from the “Discovery of the isotopes” papers by Michael Thoennessen and co-workers on arXiv, updated to early 2024. Each isotope names the first author of the first peer-reviewed paper that clearly identified it, the year of that paper and where the experiment was done. Isotopes known only from conference reports are left out. Half-lives are from NUBASE2020.</p><p>“Not recorded yet” means a source may exist but is not in this list. Bar height grows with the square root of the count, so read the number above the bar.</p><p>On the globe, places are numbered 1, 2, 3… in order of discovery only when at least two of them have a known day or month in that year; places dated to the same month with no day share a number. Places without a date carry no number, and the panel says so. A hollow dot means that only the country is known. The Earth is drawn to suggest each age and its borders are today’s.</p><p>This list does not hold every discovery in history and is still growing. A country in brackets is the person’s home country or nationality, or the company’s country; the map uses it when no place is recorded. “Unknown” means no reliable source was found. Map: Natural Earth; coordinates: GeoNames (CC BY 4.0).") + "</p>" })]));
    }

    function center(smooth) {
      var c = cols[cur]; if (!c || !track.clientWidth) return;
      var a = track.getBoundingClientRect(), b = c.getBoundingClientRect(), x = track.scrollLeft + b.left - a.left - (a.width - b.width) / 2;
      if (smooth && !TL.still() && track.scrollTo) track.scrollTo({ left: x, behavior: "smooth" }); else track.scrollLeft = x;
    }
    function fill(items, title, note, dated, near) {
      raw = { items: items, title: title, note: note };
      list = items = keep(items);
      if (note == null) { var c = tally(items); note = !items.length ? T("Không có mục nào thuộc loại này.", "Nothing of this type.") : type ? T("Đã ghi nhận " + breakdown(c), breakdown(c) + " recorded") : countText(c); } shown = 0; cards.innerHTML = ""; cards.classList.toggle("dated", !!dated);
      head.innerHTML = "<h3>" + title + "</h3>" + (note ? "<p>" + note + "</p>" : "");
      mode = dated ? mode || {} : null;
      el.classList.toggle("finding", !!dated);
      if (dated) head.appendChild(h("button.hy-clear", { type: "button", text: T("Về ", "Back to ") + low(yearText(cur, index.years[at(cur)][4])), on: { click: function () { input.value = ""; pick(cur); } } }));
      grow(wide() ? 12 : dated ? 6 : 4);
      if (fallen) { fallen = false; view(false, true); }
      if (!dated) { atlas.input.value = ""; atlas.show(cur, raw.items, index.years[at(cur)]); }
      else atlas.found(title, items, note, near);
      world.show(spots(items));
      [].forEach.call(chips.children, function (c) { c.classList.toggle("on", items.some(function (it) { return inCountry(it, c.dataset.c); })); c.setAttribute("aria-pressed", String(!!(mode && mode.c === c.dataset.c))); });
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
      prev.disabled = !beside(i, -1); next.disabled = !beside(i, 1);
      center(!quiet);
      loadPart(row[3]).then(function (d) {
        if (t === ticket) fill(d.filter(function (it) { return it.y === y; }), yearText(y, row[4]));
      }).catch(function () { if (t === ticket) broken(function () { pick(y); }); });
    }
    function search(work) {
      var t = ++ticket;
      loadAll().then(function (d) { if (t === ticket) work(d); }).catch(function () { if (t === ticket) broken(function () { search(work); }); });
    }
    function country(c) {
      input.value = L(index.countries[c]);
      search(function (d) {
        mode = { c: c };
        fill(d.filter(function (it) { return inCountry(it, c); }), L(index.countries[c]), null, true);
      });
    }
    function ask(q, sure) {
      q = q.trim();
      if (!q) { pick(cur); return; }
      var m = /^(?:năm |year )?(\d{1,7})\s*(tcn|bc|bce)?$/i.exec(q.replace(/(\d)[.,](?=\d{3})/g, "$1"));
      if (m) {
        if (m[1].length < 3 && !m[2] && !sure) return;
        var y = m[2] ? -m[1] : +m[1];
        if (at(y) >= 0) { if (type && !count(index.years[at(y)])) choose(type); pick(y); return; }
        if (m[1].length > 3 || sure || m[2]) none(y);
        return;
      }
      if (q.length < 2 && !Chem.ELEMENTS.some(function (e) { return e.sym.toLowerCase() === q.toLowerCase(); })) return;
      var c = countryOf(q);
      if (c) { country(c); return; }
      var word = q.toLowerCase().normalize("NFC"), kind = TYPES.filter(function (k) { return k.indexOf(word, 1) > 0 || Chem.norm(k[1]) === word; })[0];
      search(function (d) {
        var r = kind ? d.filter(function (it) { return typeOf(it) === kind[0]; }) : find(d, q); mode = {};
        fill(r, "“" + esc(q) + "”", r.length ? null : T("Chưa thấy mục nào. Thử tên nguyên tố, tên chất, tên người, nước hoặc một năm.", "Nothing found. Try an element, a substance, a person, a country or a year."), true);
      });
    }
    function none(y) {
      ticket++; mode = { y: y };
      var before = null, after = null;
      index.years.forEach(function (r) { if (r[0] < y) before = r; else if (!after) after = r; });
      fill([], yearText(y), T("Kho hiện chưa ghi phát hiện nào trong năm này. Gần nhất:", "No discovery is recorded for this year yet. Nearest:"), true, [before, after].filter(Boolean));
      [before, after].forEach(function (r) { if (r) head.insertBefore(h("button.hy-clear", { type: "button", text: yearText(r[0], r[4]), on: { click: function () { input.value = ""; go(r[0]); } } }), head.lastChild); });
      head.lastChild.remove();
    }
    function broken(again) {
      if (!TL.atlas.listing()) { fallen = true; view(true, true); }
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
      if (b.className === "hy-rest") { b.nextSibling.hidden = false; b.remove(); return; }
      if (b.dataset.y) { input.value = ""; go(+b.dataset.y); el.scrollIntoView({ block: "start", behavior: TL.still() ? "auto" : "smooth" }); }
      if (b.dataset.m) stageTo(b.dataset.m);
    });
    function stageTo(id) { TL.list.some(function (m, i) { if (m.id === id) timeline.go(i); return m.id === id; }); timeline.scrollIntoView({ block: "center", behavior: TL.still() ? "auto" : "smooth" }); }
    function link() {
      var cards = timeline.querySelectorAll(".tl-card");
      TL.list.forEach(function (m, i) {
        var y = index.scenes[m.id], text = y == null || y <= -10000 ? T("Theo năm", "By year") : yearText(y).replace(/^\d+$/, T("Năm ", "Year ") + "$&");
        cards[i].querySelector(".tl-go").insertAdjacentElement("afterend", h("button.tl-year", { type: "button", html: text + ' <span aria-hidden="true">↓</span>', on: { click: function () { input.value = ""; go(y == null ? cur : y); el.scrollIntoView({ block: "start", behavior: TL.still() ? "auto" : "smooth" }); } } }));
      });
    }
    timeline.onpick = function (m) { if (index && index.scenes[m.id] != null && !input.value) go(index.scenes[m.id]); };
    function go(y) { if (type && !count(index.years[at(y)])) choose(type); pick(y); }

    var width = 0;
    function fit() { var w = track.clientWidth; if (w === width || !index) return; width = w; center(); if (world) world.show(spots(list)); }
    if (window.ResizeObserver) new ResizeObserver(fit).observe(track); else window.addEventListener("resize", fit);

    function start() {
      loadIndex().then(function () { strip.hidden = false; build(); atlas.start(index); link(); pick(last != null && at(last) >= 0 ? last : 1898, true); requestAnimationFrame(fit); }).catch(function () { strip.hidden = true; broken(start); });
    }
    start();
    el.pick = pick; el.ask = ask; el.atlas = atlas; el.view = view;
    return el;
  };
})();
