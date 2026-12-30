/* Ứng dụng: điều hướng (hash router), màn hình Học / Bảng tuần hoàn / Phân tử / Lab, cài đặt */
(function () {
  var Chem = window.Chem, ui = Chem.ui, h = ui.h, store = Chem.store, L = Chem.L;
  var main, hdrTitle, backBtn, rightBtn, tabs;
  var scrollPos = {}, currentHash = "";

  // [id, biểu tượng, tên Việt, mô tả Việt, tên Anh, mô tả Anh]
  var TOOLS = Chem.TOOLS = [
    ["balancer", "⚖️", "Cân bằng phương trình", "Tự tìm hệ số – cả phương trình ion", "Equation balancer", "Finds coefficients – ionic equations too"],
    ["molar", "🧮", "Khối lượng mol", "M, % khối lượng, g ↔ mol ↔ lít", "Molar mass", "M, mass percent, g ↔ mol ↔ litres"],
    ["ph", "🌈", "Thang pH", "Chất chỉ thị, tính pH acid/base", "pH scale", "Indicators, pH of acids and bases"],
    ["titration", "🧪", "Chuẩn độ", "Đường cong chuẩn độ acid – base", "Titration", "Acid–base titration curves"],
    ["equilibrium", "🔄", "Cân bằng hoá học", "Le Chatelier: T, P, nồng độ, xúc tác", "Chemical equilibrium", "Le Chatelier: T, P, concentration, catalyst"],
    ["collision", "💥", "Va chạm phân tử", "Tốc độ phản ứng theo thuyết va chạm", "Molecular collisions", "Reaction rate from collision theory"],
    ["maxwell", "📈", "Maxwell–Boltzmann", "Phân bố năng lượng & Eₐ", "Maxwell–Boltzmann", "Energy distribution & Eₐ"],
    ["energy", "⛰️", "Giản đồ năng lượng", "Toả nhiệt, thu nhiệt, xúc tác", "Energy diagram", "Exothermic, endothermic, catalysis"],
    ["gas", "🎈", "Khí lí tưởng", "PV = nRT với hạt chuyển động", "Ideal gas", "PV = nRT with moving particles"],
    ["gibbs", "🎯", "Năng lượng Gibbs", "ΔG = ΔH − TΔS, chiều phản ứng", "Gibbs energy", "ΔG = ΔH − TΔS, spontaneity"],
    ["galvanic", "🔋", "Pin điện hoá", "Thế điện cực, chiều electron", "Galvanic cell", "Electrode potentials, electron flow"],
    ["atom", "⚛️", "Lắp ráp nguyên tử", "Thêm/bớt proton, neutron, electron", "Build an atom", "Add/remove protons, neutrons, electrons"],
    ["econfig", "📦", "Cấu hình electron", "Ô orbital theo Pauli & Hund", "Electron configuration", "Orbital boxes – Pauli & Hund"],
    ["ionic", "⚡", "Liên kết ion", "Cho – nhận electron", "Ionic bonding", "Electron transfer"],
    ["bondtype", "🧲", "Độ âm điện", "Δχ → loại liên kết", "Electronegativity", "Δχ → bond type"],
    ["states", "🧊", "Trạng thái của chất", "Rắn – lỏng – khí ở cấp hạt", "States of matter", "Solid – liquid – gas at particle level"],
    ["halflife", "☢️", "Phân rã phóng xạ", "Chu kì bán rã", "Radioactive decay", "Half-life"],
    ["unitcell", "🧊", "Ô mạng tinh thể", "Lập phương, NaCl, CsCl, kim cương – 3D", "Unit cells", "Cubic, NaCl, CsCl, diamond – 3D"],
    ["phase", "🗺️", "Giản đồ pha", "Nước & CO₂: điểm ba, điểm tới hạn", "Phase diagram", "Water & CO₂: triple and critical points"],
    ["buffer", "🛡️", "Dung dịch đệm", "Thêm acid/base, so với nước cất", "Buffer solutions", "Add acid/base, compare with pure water"],
    ["ksp", "🧂", "Tích số tan Ksp", "Q so với Ksp, hiệu ứng ion chung", "Solubility product Ksp", "Q vs Ksp, common-ion effect"],
    ["michaelis", "🧬", "Động học enzyme", "Michaelis–Menten, chất ức chế", "Enzyme kinetics", "Michaelis–Menten, inhibitors"],
    ["chroma", "🧫", "Sắc kí bản mỏng", "Tách hỗn hợp, đo Rf", "Thin-layer chromatography", "Separate mixtures, measure Rf"],
    ["band", "🔌", "Vùng năng lượng", "Kim loại, bán dẫn, cách điện, LED", "Band theory", "Metals, semiconductors, insulators, LEDs"]
  ];

  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function levelTag(lv) { return '<span class="tag lv-' + lv + '" title="' + Chem.levelInfo(lv) + '">' + Chem.levelName(lv) + "</span>"; }
  function T(l) { return Chem.lessonTitle(l); }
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
    document.title = (opt.docTitle || title.replace(/<[^>]+>/g, "")) + L(" · Hoá Học 0→∞", " · Chemistry 0→∞");
  }
  function setTab(t) { [].forEach.call(tabs.children, function (a) { a.classList.toggle("on", a.dataset.tab === t); }); }

  /* ---------------- Màn hình: Trang chủ ---------------- */
  function viewHome() {
    setTab("learn");
    setHeader(L("Hoá Học 0 → ∞", "Chemistry 0 → ∞"), { right: ["⚙️", openSettings] });
    var total = Chem.ORDER.length, done = 0, sum = 0, n = 0;
    Chem.ORDER.forEach(function (id) { var r = store.lesson(id); if (r && r.done) done++; if (r && r.tries) { sum += r.best; n++; } });
    main.classList.add("home");
    var line = Chem.Timeline.view();
    main.appendChild(line);
    main.appendChild(Chem.Timeline.years(line));
    var col = h("div.home-col"); main.appendChild(col);
    col.appendChild(h("p.home-stat", { html: L("Đã hoàn thành", "Completed") + " <b>" + done + "/" + total + "</b> " + L("bài", "lessons") + " · " + L("Điểm trung bình", "Average score") + " <b>" + (n ? Math.round(sum / n * 100) + "%" : "—") + "</b>" }));
    var st = store.get();
    var last = st.last && Chem.LESSONS[st.last];
    if (!last) last = Chem.LESSONS[Chem.ORDER[0]];
    col.appendChild(h("a.chap", { href: "#/lesson/" + last.id, html: '<div class="em" style="background:linear-gradient(135deg,var(--accent),var(--accent2))">▶</div><div class="tx"><small>' + (st.last ? L("Tiếp tục học", "Continue") : L("Bắt đầu từ đây", "Start here")) + "</small><b>" + T(last) + "</b><small>" + Chem.chTitle(last.chapter) + '</small></div><span class="chev">›</span>' }));
    var timer = 0;
    var srch = h("div.search", {}, [h("input.inp", { type: "search", placeholder: L("Tìm mọi chủ đề, chất, công thức…", "Search any topic, substance, formula…"), on: { input: function (e) { var v = e.target.value; clearTimeout(timer); timer = setTimeout(function () { filter(v); }, 160); } } })]);
    col.appendChild(srch);
    var results = h("div"); col.appendChild(results);
    var tree = h("div"); col.appendChild(tree);
    Chem.PARTS.forEach(function (p) {
      tree.appendChild(h("div.part-title", { text: Chem.partTitle(p) }));
      tree.appendChild(h("div.part-sub", { html: Chem.isEN() ? Chem.partSub(p) : "<i>" + p.en + "</i> — " + p.sub }));
      p.chapters.forEach(function (ch) {
        var pr = chapterProgress(ch), lv = {};
        ch.lessons.forEach(function (l) { lv[l.level] = 1; });
        tree.appendChild(h("a.chap", { href: "#/chapter/" + ch.id, html: '<div class="em">' + ch.icon + '</div><div class="tx"><b>' + Chem.chTitle(ch) + "</b>" + (Chem.isEN() ? "" : '<small class="en-name">' + ch.en + "</small>") + "<small>" + ch.lessons.length + L(" bài · ", " lessons · ") + Object.keys(lv).map(function (k) { return Chem.levelName(k); }).join(", ") + '</small><div class="bar"><i style="width:' + (pr.done / pr.total * 100) + '%"></i></div></div><span class="chev">›</span>' }));
      });
    });
    function filter(q) {
      q = q.trim();
      tree.style.display = q ? "none" : "";
      Chem.renderSearch(results, q, { compact: true });
      if (q) results.appendChild(h("a.btn", { href: "#/search/" + encodeURIComponent(q), style: { display: "block", textAlign: "center", marginTop: "6px" }, text: L("Mở trang Tra cứu đầy đủ →", "Open full search →") }));
    }
  }

  function lessonRow(l) {
    var r = store.lesson(l.id);
    return h("a.lesson-row" + (r && r.done ? ".done" : ""), { href: "#/lesson/" + l.id, html: '<div class="num">' + (r && r.done ? "✓" : l.index + 1) + '</div><div class="tx"><b>' + T(l) + '</b><div class="meta">' + levelTag(l.level) + '<span class="tag">⏱ ' + (l.min || 8) + L(" phút", " min") + "</span>" + '<span class="tag">❓ ' + l.quiz.length + L(" câu", " Qs") + "</span>" + (r && r.tries ? '<span class="score">★ ' + Math.round(r.best * 100) + "%</span>" : "") + '</div></div><span class="chev">›</span>' });
  }

  /* ---------------- Màn hình: Chương ---------------- */
  function viewChapter(id) {
    setTab("learn");
    var ch = Chem.CHAPTERS.filter(function (c) { return c.id === id; })[0];
    if (!ch) return notFound();
    setHeader(ch.icon + " " + Chem.chTitle(ch), { back: true, parent: "#/" });
    var pr = chapterProgress(ch);
    main.appendChild(h("div.card", { html: (Chem.isEN() ? "" : "<p class='en-name' style='margin:0 0 6px'>" + ch.en + "</p>") + "<p style='margin:0'>" + Chem.chDesc(ch) + '</p><div class="bar"><i style="width:' + (pr.done / pr.total * 100) + '%"></i></div><p class="hint">' + L("Đã hoàn thành " + pr.done + "/" + pr.total + " bài", "Completed " + pr.done + "/" + pr.total + " lessons") + "</p>" }));
    ch.lessons.forEach(function (l) { main.appendChild(lessonRow(l)); });
  }

  /* ---------------- Màn hình: Bài học ---------------- */
  function viewLesson(id) {
    setTab("learn");
    var l0 = Chem.LESSONS[id];
    if (!l0) return notFound();
    var l = Chem.loc(l0);
    store.setLast(id);
    setHeader(l.chapter.icon + " " + Chem.chTitle(l.chapter), { back: true, parent: "#/chapter/" + l.chapter.id, docTitle: l.title });
    var art = h("article.lesson.fade-in");
    var r = store.lesson(id);
    art.innerHTML = '<div class="meta row">' + levelTag(l.level) + '<span class="tag">' + L("Bài ", "Lesson ") + (l.index + 1) + "/" + l.chapter.lessons.length + '</span><span class="tag">⏱ ' + (l.min || 8) + L(" phút", " min") + "</span>" + (r && r.tries ? '<span class="score">★ ' + Math.round(r.best * 100) + "%</span>" : "") + "</div>" +
      (Chem.isEN() && !l.translated ? '<div class="callout warn"><b>Translation pending</b>This lesson is shown in Vietnamese.</div>' : "") +
      "<h1>" + l.title + "</h1>" + (l.lead ? '<p class="lead">' + l.lead + "</p>" : "") + l.body +
      (l.key ? '<div class="keypoints"><h3>📌 ' + L("Ghi nhớ", "Key points") + "</h3><ul>" + l.key.map(function (k) { return "<li>" + k + "</li>"; }).join("") + "</ul></div>" : "");
    main.appendChild(art);
    if (!Chem.isEN() && store.setting("enTerms") !== false && Chem.annotateTerms) Chem.annotateTerms(art);
    Chem.mountWidgets(art);
    var cta = h("a.btn.pri.big-cta", { href: "#/quiz/" + id, style: { textAlign: "center" }, html: "📝 " + L("Làm quiz (" + l.quiz.length + " câu)", "Take the quiz (" + l.quiz.length + " questions)") });
    main.appendChild(cta);
    var idx = Chem.ORDER.indexOf(id), prev = Chem.ORDER[idx - 1], next = Chem.ORDER[idx + 1];
    var nav = h("div.lesson-nav");
    if (prev) nav.appendChild(h("a.btn", { href: "#/lesson/" + prev, style: { textAlign: "center" }, html: "← " + trunc(T(Chem.LESSONS[prev])) }));
    if (next) nav.appendChild(h("a.btn", { href: "#/lesson/" + next, style: { textAlign: "center" }, html: trunc(T(Chem.LESSONS[next])) + " →" }));
    main.appendChild(nav);
  }
  function trunc(s) { s = s.replace(/<[^>]+>/g, ""); return s.length > 26 ? s.slice(0, 24) + "…" : s; }

  /* ---------------- Màn hình: Quiz ---------------- */
  function viewQuiz(id) {
    setTab("learn");
    var l0 = Chem.LESSONS[id];
    if (!l0) return notFound();
    var l = Chem.loc(l0);
    setHeader("📝 " + l.title, { back: true, parent: "#/lesson/" + id, docTitle: "Quiz: " + l.title.replace(/<[^>]+>/g, "") });
    var box = h("div"); main.appendChild(box);
    Chem.renderQuiz(box, l);
  }

  /* ---------------- Màn hình: Bảng tuần hoàn ---------------- */
  function viewTable() {
    setTab("table");
    setHeader("🧱 " + L("Bảng tuần hoàn", "Periodic table"));
    var w = h("div", { "data-w": "periodic", "data-p": JSON.stringify({ title: false }) });
    main.appendChild(w);
    var srch = h("div.search", { style: { marginTop: "12px" } }, [h("input.inp", { type: "search", placeholder: L("Tìm nguyên tố: sắt, Fe, 26…", "Find an element: iron, Fe, 26…"), on: { input: function (e) { find(e.target.value); } } })]);
    main.appendChild(srch);
    var res = h("div"); main.appendChild(res);
    Chem.mountWidgets(main);
    function find(q) {
      q = norm(q.trim()); res.innerHTML = "";
      if (!q) { w._setHighlight([]); return; }
      var hits = Chem.ELEMENTS.filter(function (e) { return norm(e.name).indexOf(q) >= 0 || norm(e.vn).indexOf(q) >= 0 || norm(e.sym) === q || String(e.Z) === q; });
      w._setHighlight(hits.map(function (e) { return e.Z; }));
      hits.slice(0, 8).forEach(function (e) {
        res.appendChild(h("a.lesson-row", { href: "#/element/" + e.Z, html: '<div class="num" style="background:' + Chem.CATS[e.cat].color + ';color:#111">' + e.sym + '</div><div class="tx"><b style="text-transform:capitalize">' + Chem.elName(e) + '</b><div class="meta"><span class="tag">Z = ' + e.Z + '</span><span class="tag">' + Chem.catName(e.cat) + '</span></div></div><span class="chev">›</span>' }));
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
    var w2 = h("div", { "data-w": "periodic", "data-p": JSON.stringify({ title: L("Vị trí trong bảng", "Position in the table"), compact: true, noControls: true, highlight: [Z] }) });
    main.appendChild(w2);
    var nav = h("div.lesson-nav");
    if (Z > 1) nav.appendChild(h("a.btn", { href: "#/element/" + (Z - 1), style: { textAlign: "center" }, text: "← " + Chem.ELEMENTS[Z - 2].sym }));
    if (Z < 118) nav.appendChild(h("a.btn", { href: "#/element/" + (Z + 1), style: { textAlign: "center" }, text: Chem.ELEMENTS[Z].sym + " →" }));
    main.appendChild(nav);
    Chem.mountWidgets(main);
  }

  /* ---------------- Màn hình: Phân tử ---------------- */
  function viewMolecules(sub, molId) {
    setTab("mol");
    setHeader("🧬 " + L("Phân tử 3D", "3D molecules"));
    sub = sub || "lib";
    var seg = ui.seg([["lib", L("Thư viện phân tử", "Molecule library")], ["vsepr", "VSEPR"], ["orb", "Orbital"]], sub, function (v) { location.replace("#/molecules/" + v); });
    main.appendChild(seg);
    main.appendChild(h("div", { style: { height: "10px" } }));
    var name = { lib: "mol3d", vsepr: "vsepr", orb: "orbital" }[sub] || "mol3d";
    var w = h("div", { "data-w": name, "data-p": JSON.stringify(molId ? { id: molId } : {}) });
    main.appendChild(w);
    if (sub === "lib") {
      main.appendChild(h("p.hint", { text: L("Toạ độ 3D được tối ưu bằng trường lực MMFF94 (RDKit); H₂O, NH₃, SO₂ dùng hình học thực nghiệm.", "3D coordinates optimised with the MMFF94 force field (RDKit); H₂O, NH₃ and SO₂ use experimental geometries.") }));
      main.appendChild(h("a.btn", { href: "#/search", style: { display: "block", textAlign: "center", marginTop: "10px" }, text: L("⌬ Tra ~9.000 hợp chất khác (2D + 3D) →", "⌬ Look up ~9,000 more compounds (2D + 3D) →") }));
    }
    Chem.mountWidgets(main);
  }

  /* ---------------- Màn hình: Lab ---------------- */
  function viewLab() {
    setTab("lab");
    setHeader("🔬 " + L("Phòng thí nghiệm ảo", "Virtual lab"));
    main.appendChild(h("p.hint", { text: L("Công cụ tính toán và mô phỏng – dùng độc lập hoặc mở trong bài học.", "Calculators and simulations – use them on their own or inside lessons."), style: { margin: "0 0 12px" } }));
    var g = h("div.tool-grid");
    TOOLS.forEach(function (t) { g.appendChild(h("a.tool", { href: "#/lab/" + t[0], html: '<span class="em">' + t[1] + "</span><b>" + L(t[2], t[4]) + "</b><small>" + L(t[3], t[5]) + "</small>" })); });
    g.appendChild(h("a.tool", { href: "#/glossary", html: '<span class="em">📖</span><b>' + L("Thuật ngữ Việt – Anh", "Vietnamese–English glossary") + "</b><small>" + L((Chem.GLOSSARY || []).length + " thuật ngữ", (Chem.GLOSSARY || []).length + " terms") + "</small>" }));
    g.appendChild(h("a.tool", { href: "#/search", html: '<span class="em">⌬</span><b>' + L("Kho hợp chất", "Compound database") + "</b><small>" + L("~9.000 chất: tính chất, 2D/3D", "~9,000 compounds: properties, 2D/3D") + "</small>" }));
    main.appendChild(g);
  }
  function viewTool(name) {
    setTab("lab");
    var t = TOOLS.filter(function (x) { return x[0] === name; })[0];
    if (!t) return notFound();
    setHeader(t[1] + " " + L(t[2], t[4]), { back: true, parent: "#/lab" });
    main.appendChild(h("div", { "data-w": name, "data-p": "{}" }));
    var related = Chem.ORDER.map(function (id) { return Chem.LESSONS[id]; }).filter(function (l) { return l.body.indexOf('data-w="' + name + '"') >= 0; });
    if (related.length) {
      main.appendChild(h("h3", { text: L("Bài học liên quan", "Related lessons"), style: { margin: "20px 0 8px" } }));
      related.forEach(function (l) { main.appendChild(lessonRow(l)); });
    }
    Chem.mountWidgets(main);
  }

  /* ---------------- Từ điển thuật ngữ ---------------- */
  function viewGlossary() {
    setTab("lab");
    setHeader("📖 " + L("Thuật ngữ Việt – Anh", "Vietnamese–English glossary"), { back: true, parent: "#/lab" });
    var list = (Chem.GLOSSARY || []).slice().sort(function (a, b) { return a[0].localeCompare(b[0], "vi"); });
    if (Chem.isEN()) list.sort(function (a, b) { return a[1].localeCompare(b[1], "en"); });
    main.appendChild(h("p.hint", { text: L(list.length + " thuật ngữ, theo cách dùng trong các giáo trình tiếng Anh và danh pháp IUPAC.", list.length + " terms as used in English-language textbooks and IUPAC nomenclature."), style: { margin: "0 0 10px" } }));
    var srch = h("div.search", {}, [h("input.inp", { type: "search", placeholder: L("Tìm: liên kết, enthalpy, buffer…", "Find: bond, enthalpy, buffer…"), on: { input: function (e) { draw(e.target.value); } } })]);
    main.appendChild(srch);
    var box = h("div.gloss"); main.appendChild(box);
    function draw(q) {
      q = norm((q || "").trim()); box.innerHTML = "";
      var hits = list.filter(function (t) { return !q || norm(t[0]).indexOf(q) >= 0 || norm(t[1]).indexOf(q) >= 0; });
      if (!hits.length) { box.appendChild(h("div.empty", { text: L("Không có thuật ngữ phù hợp.", "No matching terms.") })); return; }
      box.innerHTML = hits.map(function (t) { return Chem.isEN() ? '<div class="gl-row"><b>' + t[1] + "</b><span>" + t[0] + "</span></div>" : '<div class="gl-row"><b>' + t[0] + "</b><span>" + t[1] + "</span></div>"; }).join("");
    }
    draw("");
  }

  function notFound() { setHeader(L("Không tìm thấy", "Not found"), { back: true }); main.appendChild(h("div.empty", { html: L("Trang không tồn tại.<br><a href='#/'>Về trang chủ</a>", "This page does not exist.<br><a href='#/'>Home</a>") })); }

  /* ---------------- Ngôn ngữ ---------------- */
  function setLang(v) {
    // tải lại trang để mọi chuỗi (kể cả chuỗi tạo lúc nạp script) đổi theo ngôn ngữ mới
    store.setting("lang", v);
    location.reload();
  }

  /* ---------------- Cài đặt ---------------- */
  function openSettings() {
    var box = h("div");
    box.appendChild(h("h2", { text: L("Cài đặt", "Settings"), style: { margin: "0 0 12px" } }));
    box.appendChild(h("div", { text: L("Ngôn ngữ", "Language"), style: { fontWeight: "700", marginBottom: "6px" } }));
    box.appendChild(ui.seg([["vi", "🇻🇳 Tiếng Việt"], ["en", "🇬🇧 English"]], Chem.lang(), function (v) { if (v !== Chem.lang()) setLang(v); }));
    box.appendChild(h("div", { text: L("Giao diện", "Theme"), style: { fontWeight: "700", margin: "14px 0 6px" } }));
    box.appendChild(ui.seg([["auto", L("Theo máy", "System")], ["light", "☀️ " + L("Sáng", "Light")], ["dark", "🌙 " + L("Tối", "Dark")]], store.setting("theme") || "auto", function (v) { store.setting("theme", v); applyTheme(); }));
    box.appendChild(h("div", { text: L("Cảnh mở đầu", "Opening scene"), style: { fontWeight: "700", margin: "14px 0 6px" } }));
    var again = ui.btn("▶ " + L("Xem lại từ Big Bang tới Trái Đất", "Replay from the Big Bang to Earth"), function () {
      if (Chem.intro.play({ replay: true })) { ui._sheetClose && ui._sheetClose(); if (!/^#?\/?$/.test(location.hash)) location.hash = "#/"; else window.scrollTo(0, 0); }
      else ui.toast(L("Trình duyệt này không chạy được cảnh mở đầu", "This browser cannot play the opening scene"));
    });
    box.appendChild(again);
    if (!Chem.isEN()) {
      box.appendChild(h("div", { text: "Thuật ngữ tiếng Anh song song", style: { fontWeight: "700", margin: "14px 0 6px" } }));
      box.appendChild(ui.seg([["on", "Hiện"], ["off", "Ẩn"]], store.setting("enTerms") === false ? "off" : "on", function (v) { store.setting("enTerms", v === "on"); }));
      box.appendChild(h("p.hint", { text: "Khi bật, lần đầu một thuật ngữ hay chữ viết tắt xuất hiện trong mỗi bài sẽ kèm tiếng Anh trong ngoặc." }));
    }
    box.appendChild(h("a.btn", { href: "#/glossary", style: { display: "block", textAlign: "center", marginTop: "8px" }, text: "📖 " + L("Từ điển thuật ngữ Việt – Anh", "Vietnamese–English glossary"), on: { click: function () { ui._sheetClose && ui._sheetClose(); } } }));
    // kho hợp chất offline
    box.appendChild(h("div", { text: L("Kho hợp chất (~9.000 chất)", "Compound database (~9,000 compounds)"), style: { fontWeight: "700", margin: "14px 0 6px" } }));
    var dbInfo = h("p.hint", { style: { margin: "0 0 6px" }, text: store.setting("dbOffline") ? L("✓ Đã tải về máy – tra cứu được khi offline.", "✓ Downloaded – available offline.") : L("Danh mục tìm kiếm luôn có sẵn; chi tiết từng chất được tải khi mở. Tải trọn bộ (~8 MB) để xem mọi chất khi offline.", "The search index is always available; compound details load on demand. Download everything (~8 MB) to browse offline.") });
    box.appendChild(dbInfo);
    var dbBtn = ui.btn("⬇️ " + L("Tải kho hợp chất để dùng offline", "Download compound database for offline use"), function () {
      dbBtn.disabled = true;
      Chem.downloadCompounds(function (d, n) { dbBtn.textContent = L("Đang tải… ", "Downloading… ") + Math.round(d / n * 100) + "%"; })
        .then(function () { dbBtn.textContent = "✓ " + L("Xong", "Done"); dbInfo.textContent = L("✓ Đã tải về máy – tra cứu được khi offline.", "✓ Downloaded – available offline."); })
        .catch(function () { dbBtn.disabled = false; dbBtn.textContent = L("Lỗi mạng – thử lại", "Network error – retry"); });
    });
    box.appendChild(dbBtn);
    box.appendChild(h("div.callout.key", { html: "<b>" + L("Cấp độ", "Levels") + "</b>" + Object.keys(Chem.LEVELS).map(function (k) { return levelTag(k) + " " + Chem.levelInfo(k); }).join("<br>") }));
    box.appendChild(h("div.callout.tip", { html: L("<b>Cài lên iPhone như một app</b>Mở trang này bằng <b>Safari</b> → nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) → <b>Thêm vào MH chính</b>. Sau khi tải xong dữ liệu học lần đầu khi có mạng, có thể học offline. Muốn tra cứu tất cả hợp chất khi mất mạng, tải kho hợp chất ở mục trên.", "<b>Install on iPhone as an app</b>Open this page in <b>Safari</b> → <b>Share</b> button (square with an up arrow) → <b>Add to Home Screen</b>. After the initial learning data finishes downloading online, you can study offline. To browse all compounds offline, download the compound database above.") }));
    box.appendChild(h("div.callout.key", { html: L("<b>Dữ liệu của bạn</b>Tiến độ và điểm quiz chỉ lưu trên thiết bị này (localStorage). Không có tài khoản, không gửi dữ liệu đi đâu.", "<b>Your data</b>Progress and quiz scores are stored only on this device (localStorage). No account, nothing is sent anywhere.") }));
    box.appendChild(ui.btn("🗑 " + L("Xoá toàn bộ tiến độ", "Reset all progress"), function () {
      if (confirm(L("Xoá toàn bộ điểm quiz và tiến độ học? Không thể hoàn tác.", "Delete all quiz scores and progress? This cannot be undone."))) { store.reset(); ui._sheetClose && ui._sheetClose(); route(); ui.toast(L("Đã xoá tiến độ", "Progress reset")); }
    }));
    box.appendChild(h("p.hint", { html: L("Hoá Học 0→∞ · phiên bản ", "Chemistry 0→∞ · version ") + Chem.VERSION + " · " + Chem.ORDER.length + L(" bài học · ", " lessons · ") + Chem.ELEMENTS.length + L(" nguyên tố · ", " elements · ") + Chem.MOLECULES.length + L(" phân tử 3D", " 3D molecules") }));
    ui.sheet(box);
  }

  /* ---------------- Router ---------------- */
  function route() {
    var hash = location.hash || "#/";
    if (currentHash) scrollPos[currentHash] = window.scrollY;
    var parts = hash.replace(/^#\/?/, "").split("/");
    main.innerHTML = ""; main.classList.remove("home");
    var sheet = document.querySelector(".sheet-back"); if (sheet) sheet.remove();
    switch (parts[0]) {
      case "": viewHome(); break;
      case "chapter": viewChapter(parts[1]); break;
      case "lesson": viewLesson(parts[1]); break;
      case "quiz": viewQuiz(parts[1]); break;
      case "search": Chem.viewSearch(main, parts.slice(1).join("/")); break;
      case "compound": Chem.viewCompound(main, parts[1]); break;
      case "table": viewTable(); break;
      case "element": viewElement(parts[1]); break;
      case "molecules": viewMolecules(parts[1], parts[2]); break;
      case "lab": parts[1] ? viewTool(parts[1]) : viewLab(); break;
      case "glossary": viewGlossary(); break;
      default: notFound();
    }
    currentHash = hash;
    var y = scrollPos[hash];
    window.scrollTo(0, y && (parts[0] === "" || parts[0] === "chapter" || parts[0] === "lab" || parts[0] === "table" || parts[0] === "search") ? y : 0);
  }

  Chem.VERSION = "4.10.0";
  Chem.app = { setHeader: function (t, o) { setHeader(t, o); }, setTab: function (t) { setTab(t); }, lessonRow: function (l) { return lessonRow(l); }, levelTag: levelTag, route: function () { route(); } };
  Chem.start = function () {
    Chem.finalizeCurriculum();
    applyTheme();
    Chem.applyLang();
    main = document.getElementById("main");
    hdrTitle = document.querySelector("#hdr .ttl");
    backBtn = document.getElementById("back");
    rightBtn = document.getElementById("right");
    tabs = document.getElementById("tabs");
    var langBtn = document.getElementById("lang");
    if (langBtn) langBtn.addEventListener("click", function () { setLang(Chem.isEN() ? "vi" : "en"); });
    // ngăn xếp lịch sử nội bộ để nút ← quay lại đúng trang trước (hoặc trang cha nếu mở trực tiếp)
    var stack = [location.hash || "#/"];
    Chem.app.syncHash = function (hsh) { stack[stack.length - 1] = hsh; currentHash = hsh; };
    backBtn.addEventListener("click", function () { if (stack.length > 1) history.back(); else location.hash = backBtn._parent; });
    rightBtn.addEventListener("click", function () { if (rightBtn._fn) rightBtn._fn(); });
    window.addEventListener("hashchange", function () {
      var hsh = location.hash || "#/";
      if (stack.length > 1 && stack[stack.length - 2] === hsh) stack.pop(); else stack.push(hsh);
      route();
    });
    route();
    Chem.intro.start();
  };
})();
