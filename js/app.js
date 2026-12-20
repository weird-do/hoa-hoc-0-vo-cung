/* Ứng dụng: điều hướng (hash router), màn hình Học / Bảng tuần hoàn / Phân tử / Lab, cài đặt */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, store = Chem.store;
  var main, hdrTitle, backBtn, rightBtn, tabs;
  var scrollPos = {}, currentHash = "";

  var TOOLS = [
    ["balancer", "⚖️", "Cân bằng phương trình", "Tự tìm hệ số – cả phương trình ion"],
    ["molar", "🧮", "Khối lượng mol", "M, % khối lượng, g ↔ mol ↔ lít"],
    ["ph", "🌈", "Thang pH", "Chất chỉ thị, tính pH acid/base"],
    ["titration", "🧪", "Chuẩn độ", "Đường cong chuẩn độ acid – base"],
    ["equilibrium", "🔄", "Cân bằng hoá học", "Le Chatelier: T, P, nồng độ, xúc tác"],
    ["collision", "💥", "Va chạm phân tử", "Tốc độ phản ứng theo thuyết va chạm"],
    ["maxwell", "📈", "Maxwell–Boltzmann", "Phân bố năng lượng & Eₐ"],
    ["energy", "⛰️", "Giản đồ năng lượng", "Toả nhiệt, thu nhiệt, xúc tác"],
    ["gas", "🎈", "Khí lí tưởng", "PV = nRT với hạt chuyển động"],
    ["gibbs", "🎯", "Năng lượng Gibbs", "ΔG = ΔH − TΔS, chiều phản ứng"],
    ["galvanic", "🔋", "Pin điện hoá", "Thế điện cực, chiều electron"],
    ["atom", "⚛️", "Lắp ráp nguyên tử", "Thêm/bớt proton, neutron, electron"],
    ["econfig", "📦", "Cấu hình electron", "Ô orbital theo Pauli & Hund"],
    ["ionic", "⚡", "Liên kết ion", "Cho – nhận electron"],
    ["bondtype", "🧲", "Độ âm điện", "Δχ → loại liên kết"],
    ["states", "🧊", "Trạng thái của chất", "Rắn – lỏng – khí ở cấp hạt"],
    ["halflife", "☢️", "Phân rã phóng xạ", "Chu kì bán rã"],
    ["unitcell", "🧊", "Ô mạng tinh thể", "Lập phương, NaCl, CsCl, kim cương – 3D"],
    ["phase", "🗺️", "Giản đồ pha", "Nước & CO₂: điểm ba, điểm tới hạn"],
    ["buffer", "🛡️", "Dung dịch đệm", "Thêm acid/base, so với nước cất"],
    ["ksp", "🧂", "Tích số tan Ksp", "Q so với Ksp, hiệu ứng ion chung"],
    ["michaelis", "🧬", "Động học enzyme", "Michaelis–Menten, chất ức chế"],
    ["chroma", "🧫", "Sắc kí bản mỏng", "Tách hỗn hợp, đo Rf"],
    ["band", "🔌", "Vùng năng lượng", "Kim loại, bán dẫn, cách điện, LED"]
  ];

  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); }
  function levelTag(lv) { return '<span class="tag lv-' + lv + '" title="' + ((Chem.LEVEL_INFO || {})[lv] || "") + '">' + (Chem.LEVELS[lv] || lv) + "</span>"; }
  function chapterProgress(ch) {
    var done = 0; ch.lessons.forEach(function (l) { var r = store.lesson(l.id); if (r && r.done) done++; });
    return { done: done, total: ch.lessons.length };
  }

  /* ---------------- Chủ đề sáng/tối ---------------- */
  function applyTheme() {
    var pref = store.setting("theme") || "auto";
    var light = pref === "light" || (pref === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches);
    document.documentElement.setAttribute("data-theme-resolved", light ? "light" : "dark");
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", light ? "#f3f5fa" : "#0d1220");
    document.dispatchEvent(new Event("themechange"));
  }
  if (window.matchMedia) { var mq = matchMedia("(prefers-color-scheme: light)"); if (mq.addEventListener) mq.addEventListener("change", applyTheme); }

  /* ---------------- Khung ---------------- */
  function setHeader(title, opt) {
    opt = opt || {};
    hdrTitle.innerHTML = title;
    backBtn.classList.toggle("hide", !opt.back);
    backBtn._parent = opt.parent || "#/";
    rightBtn.classList.toggle("hide", !opt.right);
    rightBtn.innerHTML = opt.right ? opt.right[0] : "";
    rightBtn._fn = opt.right ? opt.right[1] : null;
    document.title = (opt.docTitle || title.replace(/<[^>]+>/g, "")) + " · Hoá Học 0→∞";
  }
  function setTab(t) { [].forEach.call(tabs.children, function (a) { a.classList.toggle("on", a.dataset.tab === t); }); }

  /* ---------------- Màn hình: Trang chủ ---------------- */
  function viewHome() {
    setTab("learn");
    setHeader("Hoá Học 0 → ∞", { right: ["⚙️", openSettings] });
    var total = Chem.ORDER.length, done = 0, sum = 0, n = 0;
    Chem.ORDER.forEach(function (id) { var r = store.lesson(id); if (r && r.done) done++; if (r && r.tries) { sum += r.best; n++; } });
    var hero = h("div.hero", { html: "<h1>Hoá học từ số 0 đến vô cùng</h1><p>" + Chem.CHAPTERS.length + " chương · " + total + " bài học · quiz cuối mỗi bài · chạy hoàn toàn offline</p>" +
      '<div class="stat"><div>Đã hoàn thành <b>' + done + "/" + total + "</b></div><div>Điểm TB <b>" + (n ? Math.round(sum / n * 100) + "%" : "—") + "</b></div></div>" });
    var hc = h("canvas.hero-atom"); hero.appendChild(hc);
    main.appendChild(hero);
    (function () {
      var dpr = window.devicePixelRatio || 1; hc.width = 130 * dpr; hc.height = 130 * dpr;
      var c = hc.getContext("2d"); c.scale(dpr, dpr);
      var th = { line: "rgba(255,255,255,.55)" };
      ui.loop(hc, function (dt, t) { c.clearRect(0, 0, 130, 130); Chem.drawBohr(c, 65, 65, 60, 6, 6, [2, 4], t, th); });
    })();
    var st = store.get();
    var last = st.last && Chem.LESSONS[st.last];
    if (!last) last = Chem.LESSONS[Chem.ORDER[0]];
    main.appendChild(h("a.chap", { href: "#/lesson/" + last.id, html: '<div class="em" style="background:linear-gradient(135deg,var(--accent),var(--accent2))">▶</div><div class="tx"><small>' + (st.last ? "Tiếp tục học" : "Bắt đầu từ đây") + "</small><b>" + last.title + "</b><small>" + last.chapter.title + '</small></div><span class="chev">›</span>' }));
    var srch = h("div.search", {}, [h("input.inp", { type: "search", placeholder: "Tìm bài học: mol, pH, ester, VSEPR…", on: { input: function (e) { filter(e.target.value); } } })]);
    main.appendChild(srch);
    var results = h("div"); main.appendChild(results);
    var tree = h("div"); main.appendChild(tree);
    Chem.PARTS.forEach(function (p) {
      tree.appendChild(h("div.part-title", { text: p.title }));
      tree.appendChild(h("div.part-sub", { html: "<i>" + p.en + "</i> — " + p.sub }));
      p.chapters.forEach(function (ch) {
        var pr = chapterProgress(ch), lv = {};
        ch.lessons.forEach(function (l) { lv[l.level] = 1; });
        tree.appendChild(h("a.chap", { href: "#/chapter/" + ch.id, html: '<div class="em">' + ch.icon + '</div><div class="tx"><b>' + ch.title + '</b><small class="en-name">' + ch.en + "</small><small>" + ch.lessons.length + " bài · " + Object.keys(lv).map(function (k) { return Chem.LEVELS[k]; }).join(", ") + '</small><div class="bar"><i style="width:' + (pr.done / pr.total * 100) + '%"></i></div></div><span class="chev">›</span>' }));
      });
    });
    function filter(q) {
      q = norm(q.trim());
      results.innerHTML = "";
      tree.style.display = q ? "none" : "";
      if (!q) return;
      var hits = Chem.ORDER.map(function (id) { return Chem.LESSONS[id]; }).filter(function (l) { return norm(l.title + " " + l.chapter.title + " " + (l.tags || "")).indexOf(q) >= 0; });
      if (!hits.length) { results.appendChild(h("div.empty", { text: "Không tìm thấy bài phù hợp." })); return; }
      hits.slice(0, 40).forEach(function (l) { results.appendChild(lessonRow(l)); });
    }
  }

  function lessonRow(l) {
    var r = store.lesson(l.id);
    return h("a.lesson-row" + (r && r.done ? ".done" : ""), { href: "#/lesson/" + l.id, html: '<div class="num">' + (r && r.done ? "✓" : l.index + 1) + '</div><div class="tx"><b>' + l.title + '</b><div class="meta">' + levelTag(l.level) + '<span class="tag">⏱ ' + (l.min || 8) + " phút</span>" + '<span class="tag">❓ ' + l.quiz.length + " câu</span>" + (r && r.tries ? '<span class="score">★ ' + Math.round(r.best * 100) + "%</span>" : "") + '</div></div><span class="chev">›</span>' });
  }

  /* ---------------- Màn hình: Chương ---------------- */
  function viewChapter(id) {
    setTab("learn");
    var ch = Chem.CHAPTERS.filter(function (c) { return c.id === id; })[0];
    if (!ch) return notFound();
    setHeader(ch.icon + " " + ch.title, { back: true, parent: "#/" });
    var pr = chapterProgress(ch);
    main.appendChild(h("div.card", { html: "<p class='en-name' style='margin:0 0 6px'>" + ch.en + "</p><p style='margin:0'>" + ch.desc + '</p><div class="bar"><i style="width:' + (pr.done / pr.total * 100) + '%"></i></div><p class="hint">Đã hoàn thành ' + pr.done + "/" + pr.total + " bài</p>" }));
    ch.lessons.forEach(function (l) { main.appendChild(lessonRow(l)); });
  }

  /* ---------------- Màn hình: Bài học ---------------- */
  function viewLesson(id) {
    setTab("learn");
    var l = Chem.LESSONS[id];
    if (!l) return notFound();
    store.setLast(id);
    setHeader(l.chapter.icon + " " + l.chapter.title, { back: true, parent: "#/chapter/" + l.chapter.id, docTitle: l.title });
    var art = h("article.lesson.fade-in");
    var r = store.lesson(id);
    art.innerHTML = '<div class="meta row">' + levelTag(l.level) + '<span class="tag">Bài ' + (l.index + 1) + "/" + l.chapter.lessons.length + '</span><span class="tag">⏱ ' + (l.min || 8) + " phút</span>" + (r && r.tries ? '<span class="score">★ ' + Math.round(r.best * 100) + "%</span>" : "") + "</div>" +
      "<h1>" + l.title + "</h1>" + (l.lead ? '<p class="lead">' + l.lead + "</p>" : "") + l.body +
      (l.key ? '<div class="keypoints"><h3>📌 Ghi nhớ</h3><ul>' + l.key.map(function (k) { return "<li>" + k + "</li>"; }).join("") + "</ul></div>" : "");
    main.appendChild(art);
    if (store.setting("enTerms") !== false && Chem.annotateTerms) Chem.annotateTerms(art);
    Chem.mountWidgets(art);
    var cta = h("a.btn.pri.big-cta", { href: "#/quiz/" + id, style: { textAlign: "center" }, html: "📝 Làm quiz (" + l.quiz.length + " câu)" });
    main.appendChild(cta);
    var idx = Chem.ORDER.indexOf(id), prev = Chem.ORDER[idx - 1], next = Chem.ORDER[idx + 1];
    var nav = h("div.lesson-nav");
    if (prev) nav.appendChild(h("a.btn", { href: "#/lesson/" + prev, style: { textAlign: "center" }, html: "← " + trunc(Chem.LESSONS[prev].title) }));
    if (next) nav.appendChild(h("a.btn", { href: "#/lesson/" + next, style: { textAlign: "center" }, html: trunc(Chem.LESSONS[next].title) + " →" }));
    main.appendChild(nav);
  }
  function trunc(s) { s = s.replace(/<[^>]+>/g, ""); return s.length > 26 ? s.slice(0, 24) + "…" : s; }

  /* ---------------- Màn hình: Quiz ---------------- */
  function viewQuiz(id) {
    setTab("learn");
    var l = Chem.LESSONS[id];
    if (!l) return notFound();
    setHeader("📝 " + l.title, { back: true, parent: "#/lesson/" + id, docTitle: "Quiz: " + l.title });
    var box = h("div"); main.appendChild(box);
    Chem.renderQuiz(box, l);
  }

  /* ---------------- Màn hình: Bảng tuần hoàn ---------------- */
  function viewTable() {
    setTab("table");
    setHeader("🧱 Bảng tuần hoàn");
    var w = h("div", { "data-w": "periodic", "data-p": JSON.stringify({ title: false }) });
    main.appendChild(w);
    var srch = h("div.search", { style: { marginTop: "12px" } }, [h("input.inp", { type: "search", placeholder: "Tìm nguyên tố: sắt, Fe, 26…", on: { input: function (e) { find(e.target.value); } } })]);
    main.appendChild(srch);
    var res = h("div"); main.appendChild(res);
    Chem.mountWidgets(main);
    function find(q) {
      q = norm(q.trim()); res.innerHTML = "";
      if (!q) { w._setHighlight([]); return; }
      var hits = Chem.ELEMENTS.filter(function (e) { return norm(e.name).indexOf(q) >= 0 || norm(e.vn).indexOf(q) >= 0 || norm(e.sym) === q || String(e.Z) === q; });
      w._setHighlight(hits.map(function (e) { return e.Z; }));
      hits.slice(0, 8).forEach(function (e) {
        res.appendChild(h("a.lesson-row", { href: "#/element/" + e.Z, html: '<div class="num" style="background:' + Chem.CATS[e.cat].color + ';color:#111">' + e.sym + '</div><div class="tx"><b style="text-transform:capitalize">' + e.name + (e.vn ? " (" + e.vn + ")" : "") + '</b><div class="meta"><span class="tag">Z = ' + e.Z + '</span><span class="tag">' + Chem.CATS[e.cat].name + '</span></div></div><span class="chev">›</span>' }));
      });
    }
  }

  function viewElement(Z) {
    setTab("table");
    Z = +Z;
    var e = Chem.ELEMENTS[Z - 1];
    if (!e) return notFound();
    setHeader(e.sym + " · " + e.name, { back: true, parent: "#/table" });
    main.appendChild(h("div.card", {}, [Chem.elementCard(Z, { noLink: true })]));
    var w1 = h("div", { "data-w": "econfig", "data-p": JSON.stringify({ Z: Z }) });
    main.appendChild(w1);
    main.appendChild(h("div", { style: { height: "12px" } }));
    var w2 = h("div", { "data-w": "periodic", "data-p": JSON.stringify({ title: "Vị trí trong bảng", compact: true, noControls: true, highlight: [Z] }) });
    main.appendChild(w2);
    var nav = h("div.lesson-nav");
    if (Z > 1) nav.appendChild(h("a.btn", { href: "#/element/" + (Z - 1), style: { textAlign: "center" }, text: "← " + Chem.ELEMENTS[Z - 2].sym }));
    if (Z < 118) nav.appendChild(h("a.btn", { href: "#/element/" + (Z + 1), style: { textAlign: "center" }, text: Chem.ELEMENTS[Z].sym + " →" }));
    main.appendChild(nav);
    Chem.mountWidgets(main);
  }

  /* ---------------- Màn hình: Phân tử ---------------- */
  function viewMolecules(sub) {
    setTab("mol");
    setHeader("🧬 Phân tử 3D");
    sub = sub || "lib";
    var seg = ui.seg([["lib", "Thư viện phân tử"], ["vsepr", "VSEPR"], ["orb", "Orbital"]], sub, function (v) { location.replace("#/molecules/" + v); });
    main.appendChild(seg);
    main.appendChild(h("div", { style: { height: "10px" } }));
    var name = { lib: "mol3d", vsepr: "vsepr", orb: "orbital" }[sub] || "mol3d";
    var w = h("div", { "data-w": name, "data-p": "{}" });
    main.appendChild(w);
    if (sub === "lib") main.appendChild(h("p.hint", { text: "Toạ độ 3D được tối ưu bằng trường lực MMFF94 (RDKit); H₂O, NH₃, SO₂ dùng hình học thực nghiệm." }));
    Chem.mountWidgets(main);
  }

  /* ---------------- Màn hình: Lab ---------------- */
  function viewLab() {
    setTab("lab");
    setHeader("🔬 Phòng thí nghiệm ảo");
    main.appendChild(h("p.hint", { text: "Công cụ tính toán và mô phỏng – dùng độc lập hoặc mở trong bài học.", style: { margin: "0 0 12px" } }));
    var g = h("div.tool-grid");
    TOOLS.forEach(function (t) { g.appendChild(h("a.tool", { href: "#/lab/" + t[0], html: '<span class="em">' + t[1] + "</span><b>" + t[2] + "</b><small>" + t[3] + "</small>" })); });
    main.appendChild(g);
  }
  function viewTool(name) {
    setTab("lab");
    var t = TOOLS.filter(function (x) { return x[0] === name; })[0];
    if (!t) return notFound();
    setHeader(t[1] + " " + t[2], { back: true, parent: "#/lab" });
    main.appendChild(h("div", { "data-w": name, "data-p": "{}" }));
    var related = Chem.ORDER.map(function (id) { return Chem.LESSONS[id]; }).filter(function (l) { return l.body.indexOf('data-w="' + name + '"') >= 0; });
    if (related.length) {
      main.appendChild(h("h3", { text: "Bài học liên quan", style: { margin: "20px 0 8px" } }));
      related.forEach(function (l) { main.appendChild(lessonRow(l)); });
    }
    Chem.mountWidgets(main);
  }

  /* ---------------- Từ điển thuật ngữ ---------------- */
  function viewGlossary() {
    setTab("lab");
    setHeader("📖 Thuật ngữ Việt – Anh", { back: true, parent: "#/lab" });
    var list = (Chem.GLOSSARY || []).slice().sort(function (a, b) { return a[0].localeCompare(b[0], "vi"); });
    main.appendChild(h("p.hint", { text: list.length + " thuật ngữ, theo cách dùng trong các giáo trình tiếng Anh và danh pháp IUPAC.", style: { margin: "0 0 10px" } }));
    var srch = h("div.search", {}, [h("input.inp", { type: "search", placeholder: "Tìm: liên kết, enthalpy, buffer…", on: { input: function (e) { draw(e.target.value); } } })]);
    main.appendChild(srch);
    var box = h("div.gloss"); main.appendChild(box);
    function draw(q) {
      q = norm((q || "").trim()); box.innerHTML = "";
      var hits = list.filter(function (t) { return !q || norm(t[0]).indexOf(q) >= 0 || norm(t[1]).indexOf(q) >= 0; });
      if (!hits.length) { box.appendChild(h("div.empty", { text: "Không có thuật ngữ phù hợp." })); return; }
      box.innerHTML = hits.map(function (t) { return '<div class="gl-row"><b>' + t[0] + "</b><span>" + t[1] + "</span></div>"; }).join("");
    }
    draw("");
  }

  function notFound() { setHeader("Không tìm thấy", { back: true }); main.appendChild(h("div.empty", { html: "Trang không tồn tại.<br><a href='#/'>Về trang chủ</a>" })); }

  /* ---------------- Cài đặt ---------------- */
  function openSettings() {
    var box = h("div");
    box.appendChild(h("h2", { text: "Cài đặt", style: { margin: "0 0 12px" } }));
    box.appendChild(h("div", { text: "Giao diện", style: { fontWeight: "700", marginBottom: "6px" } }));
    box.appendChild(ui.seg([["auto", "Theo máy"], ["light", "☀️ Sáng"], ["dark", "🌙 Tối"]], store.setting("theme") || "auto", function (v) { store.setting("theme", v); applyTheme(); }));
    box.appendChild(h("div", { text: "Thuật ngữ tiếng Anh song song", style: { fontWeight: "700", margin: "14px 0 6px" } }));
    box.appendChild(ui.seg([["on", "Hiện"], ["off", "Ẩn"]], store.setting("enTerms") === false ? "off" : "on", function (v) { store.setting("enTerms", v === "on"); }));
    box.appendChild(h("a.btn", { href: "#/glossary", style: { display: "block", textAlign: "center", marginTop: "8px" }, text: "📖 Từ điển thuật ngữ Việt – Anh", on: { click: function () { ui._sheetClose && ui._sheetClose(); } } }));
    box.appendChild(h("div.callout.key", { html: "<b>Cấp độ</b>" + Object.keys(Chem.LEVELS).map(function (k) { return levelTag(k) + " " + Chem.LEVEL_INFO[k]; }).join("<br>") }));
    box.appendChild(h("div.callout.tip", { html: "<b>Cài lên iPhone như một app</b>Mở trang này bằng <b>Safari</b> → nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) → <b>Thêm vào MH chính</b>. Sau lần mở đầu tiên, app chạy hoàn toàn offline." }));
    box.appendChild(h("div.callout.key", { html: "<b>Dữ liệu của bạn</b>Tiến độ và điểm quiz chỉ lưu trên thiết bị này (localStorage). Không có tài khoản, không gửi dữ liệu đi đâu." }));
    box.appendChild(ui.btn("🗑 Xoá toàn bộ tiến độ", function () {
      if (confirm("Xoá toàn bộ điểm quiz và tiến độ học? Không thể hoàn tác.")) { store.reset(); ui._sheetClose && ui._sheetClose(); route(); ui.toast("Đã xoá tiến độ"); }
    }));
    box.appendChild(h("p.hint", { html: "Hoá Học 0→∞ · phiên bản " + Chem.VERSION + " · " + Chem.ORDER.length + " bài học · " + Chem.ELEMENTS.length + " nguyên tố · " + Chem.MOLECULES.length + " phân tử 3D" }));
    ui.sheet(box);
  }

  /* ---------------- Router ---------------- */
  function route() {
    var hash = location.hash || "#/";
    if (currentHash) scrollPos[currentHash] = window.scrollY;
    var parts = hash.replace(/^#\/?/, "").split("/");
    main.innerHTML = "";
    var sheet = document.querySelector(".sheet-back"); if (sheet) sheet.remove();
    switch (parts[0]) {
      case "": viewHome(); break;
      case "chapter": viewChapter(parts[1]); break;
      case "lesson": viewLesson(parts[1]); break;
      case "quiz": viewQuiz(parts[1]); break;
      case "table": viewTable(); break;
      case "element": viewElement(parts[1]); break;
      case "molecules": viewMolecules(parts[1]); break;
      case "lab": parts[1] ? viewTool(parts[1]) : viewLab(); break;
      case "glossary": viewGlossary(); break;
      default: notFound();
    }
    currentHash = hash;
    var y = scrollPos[hash];
    window.scrollTo(0, y && (parts[0] === "" || parts[0] === "chapter" || parts[0] === "lab" || parts[0] === "table") ? y : 0);
  }

  Chem.VERSION = "1.0.0";
  Chem.start = function () {
    Chem.finalizeCurriculum();
    applyTheme();
    main = document.getElementById("main");
    hdrTitle = document.querySelector("#hdr .ttl");
    backBtn = document.getElementById("back");
    rightBtn = document.getElementById("right");
    tabs = document.getElementById("tabs");
    // ngăn xếp lịch sử nội bộ để nút ← quay lại đúng trang trước (hoặc trang cha nếu mở trực tiếp)
    var stack = [location.hash || "#/"];
    backBtn.addEventListener("click", function () { if (stack.length > 1) history.back(); else location.hash = backBtn._parent; });
    rightBtn.addEventListener("click", function () { if (rightBtn._fn) rightBtn._fn(); });
    window.addEventListener("hashchange", function () {
      var hsh = location.hash || "#/";
      if (stack.length > 1 && stack[stack.length - 2] === hsh) stack.pop(); else stack.push(hsh);
      route();
    });
    route();
  };
})();
