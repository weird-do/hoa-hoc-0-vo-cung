/* Tra cứu: tìm kiếm toàn văn trong bài học, thuật ngữ, nguyên tố, phân tử 3D, công cụ
 * và kho ~9.000 hợp chất (js/data/compounds – nạp khi cần, lưu offline bởi service worker).
 * Trang hợp chất: công thức, tên gọi, tính chất vật lí, nhiệt động chuẩn, an toàn, cấu trúc 2D + 3D. */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, L = Chem.L;
  var DATA = "js/data/compounds/";

  /* ================= Chuẩn hoá văn bản ================= */
  var SUBS = "₀₁₂₃₄₅₆₇₈₉", SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  function digitsPlain(s) {
    return s.replace(/[₀-₉]/g, function (c) { return SUBS.indexOf(c); }).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function (c) { return SUPS.indexOf(c); });
  }
  function norm(s) {
    return digitsPlain(String(s || "").normalize("NFC")).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
  }
  /** HTML → chữ thuần (giữ nguyên độ dài kí tự để ánh xạ vị trí đoạn trích) */
  function plain(html) {
    return digitsPlain(String(html || "").replace(/<(sub|sup)>(.*?)<\/\1>/g, "$2").replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#?\w+;/g, " ")
      .replace(/\s+/g, " ").trim()).normalize("NFC");
  }
  Chem.norm = norm;
  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function tokenize(qn) { return qn.split(/[\s,;]+/).filter(Boolean); }
  function wordRe(t) { return new RegExp("(^|[^a-z0-9])" + escRe(t)); }
  var VI_RE = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹàáèéìíòóùúýãõĩũỹ]/i;

  /* ================= Chỉ mục bài học ================= */
  var LIDX = null, LIDX_LANG = null;
  function lessonIndex() {
    var lang = Chem.lang();
    if (LIDX && LIDX_LANG === lang) return LIDX;
    LIDX = Chem.ORDER.map(function (id) {
      var l0 = Chem.LESSONS[id], l = Chem.loc(l0), ch = l0.chapter;
      var title = plain(l.title), lead = plain(l.lead), body = plain(l.body), key = plain((l.key || []).join(" · "));
      var raw = (lead ? lead + " · " : "") + body + " · " + key;
      var d = {
        l: l0, title: title, raw: raw, rawN: norm(raw), rawL: raw.toLowerCase(), titleL: title.toLowerCase(),
        f: [[norm(title), 12], [norm(l.tags || ""), 6], [norm(ch.title + " " + ch.en), 3], [norm(lead), 3], [norm(key), 2], [norm(body), 1]]
      };
      // Bản EN: giữ thêm các trường tiếng Việt để câu hỏi gõ có dấu (vd. “Thể rắn”) vẫn tìm đúng bài,
      // thay vì khớp nhầm “the”, “ran” trong văn bản tiếng Anh sau khi bỏ dấu.
      if (lang === "en") d.fVI = [[norm(l0.title), 12], [norm(l0.tags || ""), 6], [norm(ch.title), 3], [norm(plain(l0.lead)), 3], [norm(plain((l0.key || []).join(" · "))), 2], [norm(plain(l0.body)), 1]];
      return d;
    });
    LIDX_LANG = lang;
    return LIDX;
  }

  function searchLessons(q, max) {
    var qn = norm(q).trim(), toks = tokenize(qn), ql = q.trim().toLowerCase();
    if (!toks.length) return [];
    var res = [], res2 = toks.map(wordRe), viQ = VI_RE.test(q.normalize("NFC"));
    lessonIndex().forEach(function (d) {
      var score = 0, F = viQ && d.fVI ? d.fVI : d.f;
      for (var i = 0; i < toks.length; i++) {
        var best = 0;
        for (var j = 0; j < F.length; j++) {
          var fld = F[j][0], w = F[j][1];
          if (fld.indexOf(toks[i]) < 0) continue;
          var ws = res2[i].test(fld);
          if (!ws && toks[i].length <= 3) continue;
          best = Math.max(best, w * (ws ? 1 : 0.45));
        }
        if (!best) return;
        score += best;
      }
      if (toks.length > 1) {
        if (F[0][0].indexOf(qn) >= 0) score += 25;
        else if (d.rawN.indexOf(qn) >= 0) score += 10;
      }
      if (d.titleL.indexOf(ql) >= 0) score += 18;
      else if (d.rawL.indexOf(ql) >= 0) score += 8;
      res.push({ d: d, s: score, vi: F !== d.f });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    // bỏ các kết quả quá yếu so với kết quả tốt nhất (khớp lỏng do bỏ dấu)
    var cut = res.length ? res[0].s * 0.3 : 0;
    res = res.filter(function (r) { return r.s >= cut; });
    return res.slice(0, max || 30).map(function (r) { return { l: r.d.l, snip: snippet(r.d, qn, r.vi ? [] : toks, ql), score: r.s }; });
  }

  function snippet(d, qn, toks, ql) {
    var pos = d.rawL.indexOf(ql);
    if (pos < 0) pos = d.rawN.indexOf(qn);
    if (pos < 0) toks.forEach(function (t) { var p = d.rawN.indexOf(t); if (p >= 0 && (pos < 0 || p < pos)) pos = p; });
    if (pos < 0) pos = 0;
    var start = Math.max(0, pos - 50), end = Math.min(d.raw.length, start + 170);
    if (start > 0) { var sp = d.raw.indexOf(" ", start); if (sp > 0 && sp < pos) start = sp + 1; }
    var seg = d.raw.slice(start, end), segN = d.rawN.slice(start, end), marks = [];
    toks.forEach(function (t) {
      var i = -1;
      while ((i = segN.indexOf(t, i + 1)) >= 0) {
        // từ ngắn (≤ 3 kí tự) chỉ tô khi đứng thành từ riêng, tránh tô “the” trong “they”, “ran” trong “random”
        if (t.length <= 3 && (/[a-z0-9]/.test(segN.charAt(i - 1)) || /[a-z0-9]/.test(segN.charAt(i + t.length)))) continue;
        marks.push([i, i + t.length]);
      }
    });
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", at = 0;
    marks.forEach(function (m) { if (m[0] < at) return; out += ui.esc(seg.slice(at, m[0])) + "<mark>" + ui.esc(seg.slice(m[0], m[1])) + "</mark>"; at = m[1]; });
    out += ui.esc(seg.slice(at));
    return (start > 0 ? "…" : "") + out + (end < d.raw.length ? "…" : "");
  }

  /* ================= Nguyên tố, phân tử, công cụ, thuật ngữ ================= */
  function matchAll(hay, toks) {
    for (var i = 0; i < toks.length; i++) {
      if (hay.indexOf(toks[i]) < 0) return false;
      if (toks[i].length <= 3 && !wordRe(toks[i]).test(hay)) return false;
    }
    return true;
  }

  function searchElements(q) {
    var qt = q.trim(), qn = norm(qt);
    if (!qn) return [];
    var out = [];
    Chem.ELEMENTS.forEach(function (e) {
      var s = 0, n = norm(e.name), v = norm(e.vn);
      if (e.sym === qt || String(e.Z) === qt) s = 100;
      else if (e.sym.toLowerCase() === qn && qn.length <= 2) s = 70;
      else if (n === qn || v === qn) s = 95;
      else if (qn.length >= 3 && (n.indexOf(qn) === 0 || v.indexOf(qn) === 0)) s = 50;
      if (s) out.push({ e: e, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s || a.e.Z - b.e.Z; });
    return out.slice(0, 6).map(function (x) { return x.e; });
  }

  function searchMolecules(q) {
    var toks = tokenize(norm(q)), qf = q.replace(/\s/g, "");
    if (!toks.length) return [];
    return Chem.MOLECULES.filter(function (m) {
      var t = Chem.molText(m);
      if (digitsPlain(m.formula) === qf) return true;
      return matchAll(norm(t.name + " " + m.name + " " + m.id + " " + t.cat), toks);
    }).slice(0, 4);
  }

  function searchTools(q) {
    var toks = tokenize(norm(q));
    if (!toks.length) return [];
    return (Chem.TOOLS || []).filter(function (t) { return matchAll(norm(t.slice(2).join(" ") + " " + t[0]), toks); }).slice(0, 4);
  }

  function searchGlossary(q) {
    var toks = tokenize(norm(q));
    if (!toks.length) return [];
    var out = [];
    (Chem.GLOSSARY || []).forEach(function (g) {
      var a = norm(g[0]), b = norm(g[1]);
      if (!matchAll(a + " " + b, toks)) return;
      var qn = toks.join(" "), s = (a === qn || b === qn) ? 3 : (a.indexOf(qn) === 0 || b.indexOf(qn) === 0) ? 2 : 1;
      out.push({ g: g, s: s });
    });
    out.sort(function (x, y) { return y.s - x.s; });
    return out.slice(0, 6).map(function (x) { return x.g; });
  }

  /* ================= Kho hợp chất ================= */
  var CIDX = null, CLOAD = null, SHARDS = {};
  function loadCompounds() {
    if (CIDX) return Promise.resolve(CIDX);
    if (CLOAD) return CLOAD;
    CLOAD = fetch(DATA + "index.json").then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(function (d) {
      var byCas = {};
      var items = d.items.map(function (e, i) {
        var it = { i: i, name: e[0], f: e[1], m: e[2], cas: e[3], syn: e[4], vi: e[5], iu: e[6] };
        it.nN = norm(it.name); it.vN = norm(it.vi); it.sN = norm(it.syn); it.iN = norm(it.iu);
        it.all = it.nN + " | " + it.vN + " | " + it.sN + " | " + it.iN;
        byCas[it.cas] = it;
        return it;
      });
      CIDX = { shard: d.shard, items: items, byCas: byCas, n: items.length };
      return CIDX;
    });
    CLOAD.catch(function () { CLOAD = null; });
    return CLOAD;
  }
  function loadShard(k) {
    if (SHARDS[k]) return SHARDS[k];
    var name = ("00" + k).slice(-3);
    SHARDS[k] = fetch(DATA + "d/" + name + ".json").then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
    SHARDS[k].catch(function () { delete SHARDS[k]; });
    return SHARDS[k];
  }
  Chem.loadCompounds = loadCompounds;

  function countsKey(f) {
    try {
      var c = ui.parseFormula(f).counts;
      return Object.keys(c).sort().map(function (k) { return k + c[k]; }).join("");
    } catch (e) { return null; }
  }
  function formulaNorm(f) { return digitsPlain(f).replace(/[·.*]/g, "·").replace(/\s/g, ""); }

  function searchCompounds(ix, q, max) {
    var qt = q.trim(), qn = norm(qt), toks = tokenize(qn), out = [];
    if (!toks.length) return out;
    if (/^\d{2,7}-\d\d-\d$/.test(qt)) { var hit = ix.byCas[qt]; return hit ? [{ it: hit, s: 999, why: "CAS" }] : []; }
    var looksFormula = /^[A-Z][A-Za-z0-9()[\]·.*₀-₉]*$/.test(qt) && /[A-Z]/.test(qt) && !/\s/.test(qt), fk = null, fn = null;
    if (looksFormula) { fk = countsKey(digitsPlain(qt)); fn = formulaNorm(qt); }
    var res2 = toks.map(wordRe), short = qn.length <= 2;
    for (var k = 0; k < ix.items.length; k++) {
      var it = ix.items[k], s = 0, why = "";
      if (fk) {
        if (formulaNorm(it.f) === fn) { s = 300; why = "f"; }
        else {
          if (it.fk === undefined) it.fk = countsKey(it.f);
          if (it.fk === fk) { s = 180; why = "iso"; }
        }
      }
      if (!s) {
        if (short) {
          if (it.nN === qn) s = 100;
          else continue;
        } else if (it.nN === qn) s = 100;
        else if (("|" + it.vN + "|").indexOf("|" + qn + "|") >= 0) s = 96;
        else if (("|" + it.sN + "|").indexOf("|" + qn + "|") >= 0) s = 86;
        else if (it.iN === qn) s = 84;
        else if (it.nN.indexOf(qn) === 0) s = 62;
        else if (matchAll(it.nN, toks) && toks.every(function (t, j) { return res2[j].test(it.nN); })) s = 44;
        else if (matchAll(it.vN, toks) && toks.every(function (t, j) { return res2[j].test(it.vN); })) s = 42;
        else if (matchAll(it.all, toks)) {
          var okw = true;
          for (var t = 0; t < toks.length; t++) if (!res2[t].test(it.all)) { okw = false; break; }
          if (!okw) continue;
          s = 24;
        } else continue;
      }
      s -= it.i / ix.n * 14;
      out.push({ it: it, s: s, why: why });
    }
    out.sort(function (a, b) { return b.s - a.s; });
    return out.slice(0, max || 40);
  }

  /** Tải toàn bộ kho về máy để dùng offline (service worker sẽ lưu từng tệp) */
  Chem.downloadCompounds = function (onProgress) {
    return loadCompounds().then(function (ix) {
      var n = Math.ceil(ix.n / ix.shard), done = 0, next = 0;
      function worker() {
        if (next >= n) return Promise.resolve();
        var k = next++;
        return loadShard(k).then(function () { done++; if (onProgress) onProgress(done, n); return worker(); });
      }
      return Promise.all([worker(), worker(), worker(), worker()]).then(function () { Chem.store.setting("dbOffline", true); return n; });
    });
  };

  /* ================= Giao diện kết quả ================= */
  function fmtF(f) { return ui.formula(f); }
  function compoundRow(it, why) {
    var sub = [];
    if (Chem.isEN()) { if (it.iu) sub.push(it.iu); }
    else if (it.vi) sub.push(it.vi.split("|").slice(0, 2).join(", "));
    var tags = '<span class="tag">' + fmtF(it.f) + '</span><span class="tag">M = ' + ui.num(it.m, 2) + "</span>" +
      (why === "iso" ? '<span class="tag">' + L("cùng CTPT", "same formula") + "</span>" : "");
    return h("a.lesson-row.cpd-row", { href: "#/compound/" + it.cas, html: '<div class="num cpd-ic">⌬</div><div class="tx"><b>' + ui.esc(it.name) + "</b>" + (sub.length ? '<small class="cpd-sub">' + ui.esc(sub[0]) + "</small>" : "") + '<div class="meta">' + tags + '</div></div><span class="chev">›</span>' });
  }
  Chem.compoundRow = compoundRow;

  function sectionTitle(t, n) { return h("div.part-title.sr-title", { html: t + (n != null ? ' <span class="sr-n">' + n + "</span>" : "") }); }

  var reqId = 0;
  /** Vẽ kết quả tìm kiếm cho chuỗi q vào box */
  Chem.renderSearch = function (box, q, opt) {
    opt = opt || {};
    var my = ++reqId;
    box.innerHTML = "";
    q = (q || "").trim();
    if (!q) return;
    var app = Chem.app, any = false;
    var ls = searchLessons(q, 40);
    if (ls.length) {
      any = true;
      box.appendChild(sectionTitle("📚 " + L("Bài học", "Lessons"), ls.length >= 40 ? "40+" : ls.length));
      var lbox = h("div"); box.appendChild(lbox);
      var showL = function (n) {
        lbox.innerHTML = "";
        ls.slice(0, n).forEach(function (r) {
          var row = app.lessonRow(r.l);
          var tx = row.querySelector(".tx");
          tx.insertBefore(h("small.sr-ch", { text: Chem.chTitle(r.l.chapter) }), tx.firstChild);
          if (r.snip) tx.appendChild(h("div.snip", { html: r.snip }));
          lbox.appendChild(row);
        });
        if (ls.length > n) lbox.appendChild(ui.btn(L("Xem thêm " + (ls.length - n) + " bài", "Show " + (ls.length - n) + " more"), function () { showL(ls.length); }, "sm more-btn"));
      };
      showL(6);
    }
    var cbox = h("div"); box.appendChild(cbox);
    cbox.appendChild(h("div.hint", { text: L("Đang tra kho hợp chất…", "Searching the compound database…") }));
    var els = searchElements(q);
    if (els.length) {
      any = true;
      box.appendChild(sectionTitle("🧱 " + L("Nguyên tố", "Elements")));
      els.forEach(function (e) {
        box.appendChild(h("a.lesson-row", { href: "#/element/" + e.Z, html: '<div class="num" style="background:' + Chem.CATS[e.cat].color + ';color:#111">' + e.sym + '</div><div class="tx"><b style="text-transform:capitalize">' + Chem.elName(e) + '</b><div class="meta"><span class="tag">Z = ' + e.Z + '</span><span class="tag">' + Chem.catName(e.cat) + '</span></div></div><span class="chev">›</span>' }));
      });
    }
    var ms = searchMolecules(q);
    if (ms.length) {
      any = true;
      box.appendChild(sectionTitle("🧬 " + L("Mô hình phân tử 3D", "3D molecule models")));
      ms.forEach(function (m) {
        var t = Chem.molText(m);
        box.appendChild(h("a.lesson-row", { href: "#/molecules/lib/" + m.id, html: '<div class="num">⚛</div><div class="tx"><b>' + t.name + '</b><div class="meta"><span class="tag">' + m.formula + '</span><span class="tag">' + t.cat + '</span></div></div><span class="chev">›</span>' }));
      });
    }
    var ts = searchTools(q);
    if (ts.length) {
      any = true;
      box.appendChild(sectionTitle("🔬 " + L("Công cụ", "Tools")));
      ts.forEach(function (t) {
        box.appendChild(h("a.lesson-row", { href: "#/lab/" + t[0], html: '<div class="num">' + t[1] + '</div><div class="tx"><b>' + L(t[2], t[4]) + '</b><small class="cpd-sub">' + L(t[3], t[5]) + '</small></div><span class="chev">›</span>' }));
      });
    }
    var gs = searchGlossary(q);
    if (gs.length) {
      any = true;
      box.appendChild(sectionTitle("📖 " + L("Thuật ngữ", "Glossary")));
      box.appendChild(h("div.gloss.card", { html: gs.map(function (g) { return '<div class="gl-row"><b>' + g[0] + "</b><span>" + g[1] + "</span></div>"; }).join("") }));
    }
    loadCompounds().then(function (ix) {
      if (my !== reqId) return;
      var cs = searchCompounds(ix, q, 60);
      cbox.innerHTML = "";
      if (!cs.length) { if (!any) cbox.appendChild(h("div.empty", { html: L("Không tìm thấy kết quả cho “", "No results for “") + ui.esc(q) + "”.<br><small>" + L("Thử từ khoá ngắn hơn, tên tiếng Anh, công thức (H2SO4) hoặc số CAS (64-17-5).", "Try a shorter keyword, a formula (H2SO4) or a CAS number (64-17-5).") + "</small>" })); return; }
      cbox.appendChild(sectionTitle("⌬ " + L("Hợp chất", "Compounds"), cs.length >= 60 ? "60+" : cs.length));
      var list = h("div"); cbox.appendChild(list);
      var showC = function (n) {
        list.innerHTML = "";
        cs.slice(0, n).forEach(function (r) { list.appendChild(compoundRow(r.it, r.why)); });
        if (cs.length > n) list.appendChild(ui.btn(L("Xem thêm " + (cs.length - n) + " chất", "Show " + (cs.length - n) + " more"), function () { showC(cs.length); }, "sm more-btn"));
      };
      showC(opt.compact ? 5 : 8);
      // đưa nhóm hợp chất lên trước nếu khớp chính xác (công thức/CAS/tên)
      if (cs[0].s >= 90 && box.firstChild !== cbox) box.insertBefore(cbox, box.firstChild);
    }).catch(function () {
      if (my !== reqId) return;
      cbox.innerHTML = "";
      cbox.appendChild(h("div.hint", { text: L("Chưa tải được kho hợp chất (cần mạng ở lần đầu).", "Could not load the compound database (needs a connection the first time).") }));
      if (!any) cbox.appendChild(h("div.empty", { text: L("Không tìm thấy bài phù hợp.", "No matching lessons.") }));
    });
  };

  /* ================= Màn hình Tra cứu ================= */
  var EXAMPLES = [["thể rắn", "solid state"], ["H2SO4", "H2SO4"], ["aspirin", "aspirin"], ["khí cười", "nitrous oxide"], ["liên kết hiđro", "hydrogen bond"], ["64-17-5", "64-17-5"], ["dung dịch đệm", "buffer"], ["C2H6O", "C2H6O"], ["phèn chua", "alum"], ["ester", "ester"]];
  Chem.viewSearch = function (main, q) {
    var app = Chem.app;
    app.setTab("search");
    app.setHeader("🔎 " + L("Tra cứu", "Search"));
    q = q ? decodeURIComponent(q) : "";
    var inp = h("input.inp", { type: "search", value: q, placeholder: L("Chủ đề, chất, công thức, số CAS…", "Topic, substance, formula, CAS no.…"), autocomplete: "off", enterKeyHint: "search" });
    main.appendChild(h("div.search", {}, [inp]));
    var intro = h("div.card.sr-intro", { html: "<b>" + L("Tra cứu mọi chủ đề hoá học", "Search any chemistry topic") + "</b><p>" +
      L("Tìm trong toàn bộ " + Chem.ORDER.length + " bài học, từ điển thuật ngữ, 118 nguyên tố, " + Chem.MOLECULES.length + " mô hình 3D, các công cụ Lab và <b>kho ~9.000 hợp chất</b> (tên Việt/Anh, công thức, số CAS). Không phân biệt dấu.",
        "Searches all " + Chem.ORDER.length + " lessons, the glossary, 118 elements, " + Chem.MOLECULES.length + " 3D models, the Lab tools and a <b>~9,000-compound database</b> (name, formula, CAS number).") + "</p>" });
    var chips = h("div.chips");
    EXAMPLES.forEach(function (x) { var t = L(x[0], x[1]); chips.appendChild(h("button.chip", { type: "button", text: t, on: { click: function () { inp.value = t; run(); } } })); });
    intro.appendChild(chips);
    main.appendChild(intro);
    var box = h("div"); main.appendChild(box);
    var timer = 0;
    function run() {
      var v = inp.value.trim();
      intro.style.display = v ? "none" : "";
      Chem.renderSearch(box, v);
      var nh = "#/search" + (v ? "/" + encodeURIComponent(v) : "");
      if (location.hash !== nh) { history.replaceState(null, "", nh); app.syncHash && app.syncHash(nh); }
    }
    inp.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(run, 160); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { clearTimeout(timer); run(); inp.blur(); } });
    if (q) run(); else setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { } }, 60);
    loadCompounds().catch(function () { });
  };

  /* ================= Màn hình hợp chất ================= */
  function kToC(k) { return k - 273.15; }
  function tempStr(k) { return ui.num(kToC(k), 1) + " °C <span class='muted'>(" + ui.num(k, 1) + " K)</span>"; }
  function row(label, val) { return val == null ? "" : '<div class="pr-row"><span>' + label + "</span><b>" + val + "</b></div>"; }

  Chem.viewCompound = function (main, cas) {
    var app = Chem.app;
    app.setTab("search");
    app.setHeader("⌬ " + L("Hợp chất", "Compound"), { back: true, parent: "#/search" });
    var box = h("div"); main.appendChild(box);
    box.appendChild(h("div.empty", { text: L("Đang tải dữ liệu…", "Loading…") }));
    loadCompounds().then(function (ix) {
      var it = ix.byCas[cas];
      if (!it) throw new Error("notfound");
      return loadShard(Math.floor(it.i / ix.shard)).then(function (sh) { return [it, sh[it.i]]; });
    }).then(function (x) {
      if (!box.isConnected) return;
      renderCompound(box, x[0], x[1]);
    }).catch(function (e) {
      box.innerHTML = "";
      box.appendChild(h("div.empty", { html: e.message === "notfound" ? L("Không có chất này trong kho.", "This compound is not in the database.") :
        L("Chưa tải được dữ liệu chất này. Hãy kết nối mạng, hoặc vào Cài đặt → “Tải kho hợp chất” để dùng offline.", "Could not load this compound. Connect to the internet, or use Settings → “Download compound database” for offline use.") }));
    });
  };

  function renderCompound(box, it, r) {
    var app = Chem.app, en = Chem.isEN();
    app.setHeader("⌬ " + ui.esc(r.n), { back: true, parent: "#/search", docTitle: r.n });
    box.innerHTML = "";
    var head = h("div.card.cpd-head");
    var vi = (r.vi || []);
    head.innerHTML = "<h1>" + ui.esc(r.n) + "</h1>" +
      '<div class="cpd-formula">' + fmtF(r.f) + "</div>" +
      (!en && vi.length ? '<div class="cpd-vi">' + L("Tên thường gọi", "Common names") + ": <b>" + vi.map(ui.esc).join("</b>, <b>") + "</b></div>" : "") +
      (r.iu ? '<div class="cpd-iu">' + L("Tên hệ thống (IUPAC, systematic)", "Systematic name (IUPAC)") + ": <i>" + ui.esc(r.iu) + "</i></div>" : "") +
      '<div class="meta">' + '<span class="tag">CAS ' + r.cas + "</span>" + (r.cid ? '<span class="tag">PubChem CID ' + r.cid + "</span>" : "") +
      '<span class="tag">' + (r.o ? L("Hữu cơ", "Organic") : L("Vô cơ", "Inorganic")) + "</span></div>";
    box.appendChild(head);

    // ---- Cấu trúc ----
    var sc = h("div.card");
    sc.appendChild(h("div.wt", { html: L("Cấu trúc", "Structure") + " <small>" + L("– 2D: công thức khung; 3D: tối ưu MMFF94 (kéo để xoay)", "– 2D skeletal formula; 3D optimised with MMFF94 (drag to rotate)") + "</small>" }));
    var stage = h("div"); sc.appendChild(stage);
    var ctr = h("div.row", { style: { marginTop: "8px" } });
    var mode3 = "ball", V = null, labOn = false;
    var seg = ui.seg([["2d", "2D"], ["3d", "3D"]], "2d", function (v) { show(v); });
    ctr.appendChild(seg);
    var extra = h("span.row"); ctr.appendChild(extra);
    sc.appendChild(ctr);
    box.appendChild(sc);
    function show(v) {
      stage.innerHTML = ""; extra.innerHTML = "";
      if (v === "2d" || !r.c3) {
        var wrap = h("div.cpd-2d"); stage.appendChild(wrap);
        var C = ui.canvas(wrap, { aspect: 0.62, maxH: 320, minH: 200 });
        var draw = function () { drawStructure(C.ctx, r, C.w, C.h, ui.theme()); };
        C.onresize = draw; draw();
        document.addEventListener("themechange", draw);
        if (!r.c3) extra.appendChild(h("small.muted", { text: L("(không có mô hình 3D)", "(no 3D model)") }));
      } else {
        V = Chem.View3D(stage, { aspect: 0.85, maxH: 380 });
        V.setMode(mode3);
        V.setModel(model3d(r));
        extra.appendChild(ui.seg([["ball", L("Que – cầu", "Ball & stick")], ["space", L("Đặc", "Space-filling")]], mode3, function (m) { mode3 = m; V.setMode(m); }));
        extra.appendChild(ui.btn(L("Kí hiệu", "Labels"), function () { labOn = !labOn; V.setLabels(labOn); }, "sm"));
        extra.appendChild(ui.btn("↺", function () { V.resetView(); }, "sm"));
      }
    }
    show("2d");

    // ---- Tính chất ----
    var p = r.p || {}, mw = r.m;
    var state = null;
    if (p.tm != null && p.tm > 298.15) state = L("rắn (solid)", "solid");
    else if (p.tb != null && p.tb < 298.15) state = L("khí (gas)", "gas");
    else if (p.tm != null && p.tm <= 298.15 && (p.tb == null || p.tb > 298.15)) state = L("lỏng (liquid)", "liquid");
    var rho = null;
    if (p.rho != null) rho = p.rho < 50 && p.tb != null && p.tb < 298.15 ? ui.num(p.rho, 3) + " g/L" : ui.num(p.rho / 1000, 3) + " g/cm³";
    var props = row(L("Khối lượng mol (molar mass)", "Molar mass"), ui.num(mw, 3) + " g/mol") +
      row(L("Trạng thái ở 25 °C", "State at 25 °C"), state) +
      row(L("Nhiệt độ nóng chảy (melting point)", "Melting point"), p.tm != null ? tempStr(p.tm) : null) +
      row(L("Nhiệt độ sôi (boiling point)", "Boiling point"), p.tb != null ? tempStr(p.tb) : null) +
      row(L("Khối lượng riêng (density)", "Density"), rho) +
      row(L("Chiết suất (refractive index)", "Refractive index"), p.ri != null ? ui.num(p.ri, 4) : null) +
      row("log P (" + L("octanol/nước", "octanol/water") + ")", p.logp != null ? ui.num(p.logp, 2) : null) +
      row(L("Nhiệt nóng chảy ΔH<sub>fus</sub>", "Enthalpy of fusion ΔH<sub>fus</sub>"), p.hfus != null ? ui.num(p.hfus, 2) + " kJ/mol" : null) +
      row(L("Nhiệt hoá hơi ΔH<sub>vap</sub>", "Enthalpy of vaporisation ΔH<sub>vap</sub>"), p.hvap != null ? ui.num(p.hvap, 2) + " kJ/mol" : null);
    box.appendChild(h("div.card", { html: '<div class="wt">' + L("Tính chất vật lí", "Physical properties") + '</div><div class="pr">' + props + "</div>" }));

    // ---- Nhiệt động ----
    if (r.t) {
      var PH = { s: L("rắn", "solid"), l: L("lỏng", "liquid"), g: L("khí", "gas"), w: "—" };
      var cell = function (v, d) { return v == null ? "—" : ui.num(v, d); };
      var rows = Object.keys(r.t).map(function (k) { var v = r.t[k]; return "<tr><td>" + PH[k] + "</td><td>" + cell(v[0], 1) + "</td><td>" + cell(v[1], 1) + "</td><td>" + cell(v[2], 1) + "</td><td>" + cell(v[3], 1) + "</td></tr>"; }).join("");
      box.appendChild(h("div.card", { html: '<div class="wt">' + L("Nhiệt động chuẩn", "Standard thermodynamic data") + " <small>(298,15 K; 1 bar)</small></div>" +
        '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + L("Pha", "Phase") + "</th><th>Δ<sub>f</sub>H° <small>kJ/mol</small></th><th>Δ<sub>f</sub>G° <small>kJ/mol</small></th><th>S° <small>J/(mol·K)</small></th><th>C<sub>p</sub> <small>J/(mol·K)</small></th></tr></thead><tbody>" + rows + "</tbody></table></div>" +
        (r.t.w ? '<p class="hint">' + L("Pha không được ghi rõ trong nguồn.", "Phase not specified in the source.") + "</p>" : "") }));
    }

    // ---- An toàn ----
    var x = r.x || {};
    var safety = row(L("Điểm chớp cháy (flash point)", "Flash point"), x.fp != null ? tempStr(x.fp) : null) +
      row(L("Nhiệt độ tự bốc cháy (autoignition)", "Autoignition temperature"), x.ai != null ? tempStr(x.ai) : null) +
      row(L("Giới hạn nổ trong không khí (LFL – UFL)", "Flammability limits in air (LFL – UFL)"), x.lfl != null ? ui.num(x.lfl, 1) + " – " + (x.ufl != null ? ui.num(x.ufl, 1) : "?") + " % " + L("thể tích", "by volume") : null);
    box.appendChild(h("div.card", { html: '<div class="wt">' + L("An toàn", "Safety") + "</div>" + (safety ? '<div class="pr">' + safety + "</div>" : '<p class="hint" style="margin:0">' + L("Kho không có số liệu cháy nổ cho chất này.", "No flammability data for this compound.") + "</p>") +
      '<p class="hint">⚠️ ' + L("Chỉ để tham khảo khi học. Trước khi làm thí nghiệm luôn đọc phiếu an toàn hoá chất SDS (Safety Data Sheet) và nhãn GHS (Globally Harmonized System) của nhà cung cấp.", "For study purposes only. Before any lab work, always read the supplier's SDS (Safety Data Sheet) and GHS (Globally Harmonized System) label.") + "</p>" }));

    // ---- Tên khác ----
    if (r.syn && r.syn.length) box.appendChild(h("div.card", { html: '<div class="wt">' + L("Tên gọi khác", "Synonyms") + '</div><div class="chips">' + r.syn.map(function (s) { return '<span class="chip">' + ui.esc(s) + "</span>"; }).join("") + "</div>" }));

    // ---- Bài học liên quan ----
    var terms = [r.n].concat(en ? [] : vi.slice(0, 2)).concat([r.f.indexOf("·") < 0 ? digitsPlain(r.f) : ""]).filter(Boolean);
    var seen = {}, rel = [];
    terms.forEach(function (t) {
      searchLessons(t, 6).forEach(function (x) { if (!seen[x.l.id] && x.score >= 8) { seen[x.l.id] = 1; rel.push(x); } });
    });
    rel.sort(function (a, b) { return b.score - a.score; });
    if (rel.length) {
      box.appendChild(h("h3", { text: L("Bài học nhắc đến chất này", "Lessons mentioning this compound"), style: { margin: "18px 0 8px" } }));
      rel.slice(0, 5).forEach(function (x) { box.appendChild(app.lessonRow(x.l)); });
    }
    var links = h("div.row", { style: { margin: "14px 0" } });
    if (r.cid) links.appendChild(h("a.btn", { href: "https://pubchem.ncbi.nlm.nih.gov/compound/" + r.cid, target: "_blank", rel: "noopener", text: L("Xem trên PubChem ↗", "Open in PubChem ↗") }));
    box.appendChild(links);
    box.appendChild(h("p.hint", { html: L("Nguồn số liệu: định danh PubChem; hằng số vật lí CRC Handbook of Chemistry and Physics, Wikidata, CAS Common Chemistry (tổng hợp trong gói mã nguồn mở <i>chemicals</i>); cấu trúc 2D/3D tính bằng RDKit. Dùng cho mục đích học tập cá nhân.",
      "Data: PubChem identifiers; physical constants from the CRC Handbook of Chemistry and Physics, Wikidata and CAS Common Chemistry (compiled in the open-source <i>chemicals</i> package); 2D/3D structures computed with RDKit. For personal study use.") }));
  }

  function sym(z) { return z === 0 ? "*" : (Chem.ELEMENTS[z - 1] || { sym: "?" }).sym; }
  function model3d(r) {
    var atoms = [], bonds = [];
    for (var i = 0; i < r.z.length; i++) atoms.push({ el: sym(r.z[i]), x: r.c3[3 * i] / 100, y: r.c3[3 * i + 1] / 100, z: r.c3[3 * i + 2] / 100 });
    for (var k = 0; k < r.b.length; k += 3) bonds.push({ a: r.b[k], b: r.b[k + 1], order: r.b[k + 2] === 4 ? 1.5 : r.b[k + 2] });
    return { atoms: atoms, bonds: bonds };
  }

  /* ================= Vẽ công thức khung 2D ================= */
  var COL2 = { N: "#3b6cf6", O: "#f03e3e", S: "#e0a800", P: "#f76707", F: "#2f9e44", Cl: "#2f9e44", Br: "#a52a2a", I: "#8e2bb3" };
  function drawStructure(ctx, r, W, H, th) {
    ctx.clearRect(0, 0, W, H);
    var n = r.c2.length / 2, X = [], Y = [], i;
    if (!n) return;
    var minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    for (i = 0; i < n; i++) { X[i] = r.c2[2 * i]; Y[i] = -r.c2[2 * i + 1]; minx = Math.min(minx, X[i]); maxx = Math.max(maxx, X[i]); miny = Math.min(miny, Y[i]); maxy = Math.max(maxy, Y[i]); }
    var pad = 30, bw = Math.max(maxx - minx, 1), bh = Math.max(maxy - miny, 1);
    var s = Math.min((W - 2 * pad) / bw, (H - 2 * pad) / bh, 0.84);
    var ox = W / 2 - (minx + maxx) / 2 * s, oy = H / 2 - (miny + maxy) / 2 * s;
    for (i = 0; i < n; i++) { X[i] = X[i] * s + ox; Y[i] = Y[i] * s + oy; }
    var blen = 50 * s, fs = Math.max(10, Math.min(17, blen * 0.42));
    var z = r.z, nh = [], nb = [], chg = {};
    for (i = 0; i < n; i++) { nh[i] = 0; nb[i] = []; }
    (r.q || []).forEach(function (q) { chg[q[0]] = q[1]; });
    var bonds = [];
    for (var k = 0; k < r.b.length; k += 3) {
      var a = r.b[k], b = r.b[k + 1], o = r.b[k + 2];
      if (a < n && b < n) { bonds.push([a, b, o]); nb[a].push(b); nb[b].push(a); }
      else if (a < n && z[b] === 1) nh[a]++;
      else if (b < n && z[a] === 1) nh[b]++;
    }
    var heavy = 0; for (i = 0; i < n; i++) if (z[i] > 1) heavy++;
    var showAllC = !r.o || heavy <= 2;
    var labeled = [];
    for (i = 0; i < n; i++) labeled[i] = z[i] !== 6 || showAllC || nb[i].length === 0 || chg[i];
    ctx.lineCap = "round"; ctx.strokeStyle = th.text; ctx.lineWidth = Math.max(1.2, blen * 0.045);
    var lr = fs * 0.62;
    function line(x1, y1, x2, y2, dash) {
      ctx.setLineDash(dash ? [3, 3] : []);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    bonds.forEach(function (bd) {
      var a = bd[0], b = bd[1], o = bd[2];
      var dx = X[b] - X[a], dy = Y[b] - Y[a], len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
      var sa = labeled[a] ? lr : 0, sb = labeled[b] ? lr : 0;
      var x1 = X[a] + ux * sa, y1 = Y[a] + uy * sa, x2 = X[b] - ux * sb, y2 = Y[b] - uy * sb;
      var px = -uy, py = ux, off = Math.max(2.4, blen * 0.09);
      if (o === 1) { line(x1, y1, x2, y2); return; }
      if (o === 3) { line(x1, y1, x2, y2); line(x1 + px * off * 1.3, y1 + py * off * 1.3, x2 + px * off * 1.3, y2 + py * off * 1.3); line(x1 - px * off * 1.3, y1 - py * off * 1.3, x2 - px * off * 1.3, y2 - py * off * 1.3); return; }
      // liên kết đôi / thơm: vạch thứ hai lệch vào phía có nhiều nguyên tử lân cận hơn (phía trong vòng)
      var side = 0;
      nb[a].concat(nb[b]).forEach(function (c) { if (c === a || c === b) return; side += (X[c] - X[a]) * px + (Y[c] - Y[a]) * py > 0 ? 1 : -1; });
      if (side === 0 || (labeled[a] && labeled[b] && o === 2 && (nb[a].length === 1 || nb[b].length === 1))) {
        line(x1 + px * off / 1.6, y1 + py * off / 1.6, x2 + px * off / 1.6, y2 + py * off / 1.6);
        line(x1 - px * off / 1.6, y1 - py * off / 1.6, x2 - px * off / 1.6, y2 - py * off / 1.6, o === 4);
        return;
      }
      var sg = side > 0 ? 1 : -1, sh = 0.14 * len;
      line(x1, y1, x2, y2);
      line(x1 + px * off * 2 * sg + ux * (labeled[a] ? 0 : sh), y1 + py * off * 2 * sg + uy * (labeled[a] ? 0 : sh),
        x2 + px * off * 2 * sg - ux * (labeled[b] ? 0 : sh), y2 + py * off * 2 * sg - uy * (labeled[b] ? 0 : sh), o === 4);
    });
    ctx.setLineDash([]);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (i = 0; i < n; i++) {
      if (!labeled[i]) continue;
      var el = sym(z[i]), col = COL2[el] || th.text;
      var hs = z[i] === 1 ? 0 : nh[i];
      // H đặt bên trái nếu các liên kết chủ yếu hướng sang phải
      var dir = 0; nb[i].forEach(function (c) { dir += X[c] - X[i]; });
      var left = hs && dir > 1;
      var htxt = hs ? "H" + (hs > 1 ? ui.sub(String(hs)) : "") : "";
      ctx.font = "700 " + fs + "px system-ui";
      var w0 = ctx.measureText(el).width, wh = htxt ? ctx.measureText(htxt).width : 0;
      ctx.fillStyle = th.card;
      ctx.beginPath(); ctx.arc(X[i], Y[i], lr * 0.95, 0, 7); ctx.fill();
      ctx.fillStyle = col;
      ctx.fillText(el, X[i], Y[i]);
      if (htxt) {
        ctx.textAlign = left ? "right" : "left";
        ctx.fillText(htxt, left ? X[i] - w0 / 2 : X[i] + w0 / 2, Y[i]);
        ctx.textAlign = "center";
      }
      if (chg[i]) {
        var c = chg[i], ct = (Math.abs(c) > 1 ? Math.abs(c) : "") + (c > 0 ? "+" : "−");
        ctx.font = "700 " + Math.round(fs * 0.68) + "px system-ui";
        var cx = X[i] + w0 / 2 + (htxt && !left ? wh : 0) + 4;
        ctx.fillText(ct, cx + ctx.measureText(ct).width / 2 - 2, Y[i] - fs * 0.5);
      }
    }
  }
  Chem.drawStructure = drawStructure;
  Chem.compoundRecord = function (cas) {
    return loadCompounds().then(function (d) { var it = d.byCas[cas]; return it ? loadShard(Math.floor(it.i / d.shard)).then(function (l) { return l[it.i]; }) : null; });
  };
})();
