/* Song ngữ Việt – Anh.
 * Chuỗi giao diện viết tại chỗ theo cặp: L("Tiếng Việt", "English").
 * Nội dung bài học tiếng Anh nằm ở js/content/en/*.js: Chem.EN.lessons[id] = {title, lead, body, key, quiz:[{q,o,e,unit,hint}]}
 * – chỉ chứa phần chữ; đáp án (a, tf, num, tol…) luôn lấy từ bản tiếng Việt để hai bản không thể lệch nhau. */
(function () {
  var Chem = (window.Chem = window.Chem || {});
  Chem.EN = Chem.EN || {};
  ["lessons", "chapters", "molecules", "notes"].forEach(function (k) { Chem.EN[k] = Chem.EN[k] || {}; });

  Chem.lang = function () { return (Chem.store && Chem.store.setting("lang")) === "en" ? "en" : "vi"; };
  Chem.isEN = function () { return Chem.lang() === "en"; };
  /** Chọn chuỗi theo ngôn ngữ hiện tại */
  Chem.L = function (vi, en) { return Chem.lang() === "en" && en != null ? en : vi; };

  /* ---------- Bài học ---------- */
  var QTEXT = ["q", "o", "e", "unit", "hint"];
  /** Bản bài học theo ngôn ngữ hiện tại (không đổi đối tượng gốc) */
  Chem.loc = function (l) {
    if (!l || !Chem.isEN()) return l;
    var t = Chem.EN.lessons[l.id];
    if (!t) return l;
    if (l._en) return l._en;
    var o = {};
    for (var k in l) if (k !== "_en") o[k] = l[k];
    ["title", "lead", "body", "key"].forEach(function (k) { if (t[k] != null) o[k] = t[k]; });
    if (t.tags) o.tags = (l.tags || "") + " " + t.tags;
    o.quiz = l.quiz.map(function (q, i) {
      var e = (t.quiz || [])[i];
      if (!e) return q;
      var r = {};
      for (var kk in q) r[kk] = q[kk];
      QTEXT.forEach(function (kk) { if (e[kk] != null) r[kk] = e[kk]; });
      return r;
    });
    o.translated = true;
    l._en = o;
    return o;
  };
  Chem.lessonTitle = function (l) { return Chem.loc(l).title; };

  /* ---------- Chương, phần, cấp độ ---------- */
  Chem.chTitle = function (ch) { return Chem.isEN() ? ch.en : ch.title; };
  Chem.chDesc = function (ch) { return Chem.isEN() && Chem.EN.chapters[ch.id] ? Chem.EN.chapters[ch.id] : ch.desc; };
  var ROMAN = ["I", "II", "III", "IV", "V", "VI"];
  var PART_SUB_EN = {
    p0: "For complete beginners: layer by layer, from quarks to galaxies – only a few new ideas per lesson, hypotheses clearly labelled",
    p1: "Measurement, matter, atoms, the periodic table, bonding, reactions and stoichiometry",
    p2: "Quantum theory, thermochemistry, gases, liquids & solids, solutions, kinetics, equilibrium, thermodynamics, electrochemistry, nuclear chemistry",
    p3: "Main-group elements, metals, coordination and organometallic compounds",
    p4: "Structure, functional groups, biomolecules, mechanisms, stereochemistry, spectroscopy and synthesis",
    p5: "Nucleic acids, enzymes, metabolism, medicinal chemistry, food chemistry, environmental chemistry",
    p6: "Analytical chemistry, physical chemistry, materials chemistry and new research directions – towards infinity"
  };
  Chem.partTitle = function (p) { return Chem.isEN() ? (p.id === "p0" ? p.en : "Part " + ROMAN[+p.id.slice(1) - 1] + " · " + p.en) : p.title; };
  Chem.partSub = function (p) { return Chem.isEN() ? PART_SUB_EN[p.id] || "" : p.sub; };
  var LEVEL_EN = { NM: "Intro", PT: "High school", DC: "General", CN: "Advanced" };
  var LEVEL_INFO_EN = {
    NM: "Introductory – a first look at chemistry, no background needed",
    PT: "High school – comparable to IB Chemistry, AP Chemistry, A-level",
    DC: "General Chemistry – first-year university chemistry",
    CN: "Upper-level – specialised university courses"
  };
  Chem.levelName = function (k) { return Chem.isEN() ? LEVEL_EN[k] || k : (Chem.LEVELS || {})[k] || k; };
  Chem.levelInfo = function (k) { return Chem.isEN() ? LEVEL_INFO_EN[k] || "" : (Chem.LEVEL_INFO || {})[k] || ""; };

  /* ---------- Nguyên tố ---------- */
  var CAT_EN = {
    am: "Alkali metal", ae: "Alkaline earth metal", tm: "Transition metal", pt: "Post-transition metal",
    md: "Metalloid", nm: "Nonmetal", hg: "Halogen", ng: "Noble gas", ln: "Lanthanide", an: "Actinide", uk: "Unknown properties"
  };
  Chem.catName = function (cat) { return Chem.isEN() ? CAT_EN[cat] || cat : Chem.CATS[cat].name; };
  Chem.elNote = function (e) { return Chem.isEN() ? Chem.EN.notes[e.Z] || "" : e.note; };

  /* ---------- Phân tử 3D ---------- */
  Chem.molText = function (m) {
    var t = Chem.isEN() && Chem.EN.molecules[m.id];
    return t ? { name: t.name || m.name, cat: t.cat || m.cat, note: t.note || m.note } : { name: m.name, cat: m.cat, note: m.note };
  };

  /** Áp ngôn ngữ cho phần khung tĩnh trong index.html */
  Chem.applyLang = function () {
    var en = Chem.isEN();
    document.documentElement.lang = en ? "en" : "vi";
    var tabs = { learn: ["Học", "Learn"], search: ["Tra cứu", "Search"], table: ["Bảng TH", "Periodic"], mol: ["Phân tử", "Molecules"], lab: ["Lab", "Lab"] };
    [].forEach.call(document.querySelectorAll("#tabs a"), function (a) {
      var t = tabs[a.dataset.tab], lab = a.querySelector(".lab");
      if (t && lab) lab.textContent = en ? t[1] : t[0];
    });
    var b = document.getElementById("lang");
    if (b) { b.textContent = en ? "VI" : "EN"; b.setAttribute("aria-label", en ? "Chuyển sang tiếng Việt" : "Switch to English"); }
    var back = document.getElementById("back");
    if (back) back.setAttribute("aria-label", en ? "Back" : "Quay lại");
  };
})();
