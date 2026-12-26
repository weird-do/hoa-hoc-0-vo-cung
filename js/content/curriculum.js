/* Sổ đăng kí chương trình học: Phần → Chương → Bài.
 * Khung chương trình theo trình tự của giáo trình phương Tây (OpenStax Chemistry 2e cho hoá đại cương,
 * IB/AP cho bậc phổ thông, các giáo trình đại học cho phần chuyên ngành); quy ước và danh pháp theo IUPAC.
 * Mỗi file nội dung gọi Chem.chapter({...}) để khai báo chương, hoặc Chem.extendChapter(id, [...]) để thêm bài
 * vào cuối một chương đã có. Vị trí của chương (phần, thứ tự, tên tiếng Anh) nằm DUY NHẤT trong LAYOUT bên dưới. */
(function () {
  var Chem = (window.Chem = window.Chem || {});

  /** Cấp độ (tương ứng chuẩn quốc tế) */
  Chem.LEVELS = { NM: "Nhập môn", PT: "Phổ thông", DC: "Đại cương", CN: "Chuyên ngành" };
  Chem.LEVEL_INFO = {
    NM: "Introductory – làm quen với hoá học, không cần kiến thức nền",
    PT: "High school – tương đương IB Chemistry, AP Chemistry, A-level",
    DC: "General Chemistry – hoá đại cương năm nhất đại học",
    CN: "Upper-level – các môn chuyên ngành bậc đại học"
  };

  Chem.PARTS = [
    { id: "p0", title: "Lộ trình nhập môn · Từ hạt nhỏ nhất đến vũ trụ", en: "Beginner Path: From the Smallest Particles to the Universe", sub: "Cho người chưa biết gì: đi từng lớp, từ quark đến thiên hà – mỗi bài chỉ vài khái niệm mới, giả thuyết được ghi rõ" },
    { id: "p1", title: "Phần I · Nền tảng", en: "Foundations", sub: "Đo lường, chất, nguyên tử, bảng tuần hoàn, liên kết, phản ứng và tỉ lượng" },
    { id: "p2", title: "Phần II · Hoá đại cương", en: "General Chemistry", sub: "Lượng tử, nhiệt hoá học, chất khí, lỏng – rắn, dung dịch, động học, cân bằng, nhiệt động, điện hoá, hạt nhân" },
    { id: "p3", title: "Phần III · Hoá vô cơ", en: "Inorganic Chemistry", sub: "Nguyên tố nhóm chính, kim loại, phức chất và hợp chất cơ kim" },
    { id: "p4", title: "Phần IV · Hoá hữu cơ", en: "Organic Chemistry", sub: "Cấu trúc, nhóm chức, phân tử sinh học, cơ chế, lập thể, phổ học và tổng hợp" },
    { id: "p5", title: "Phần V · Hoá sinh & hoá ứng dụng", en: "Biochemistry & Applied Chemistry", sub: "Acid nucleic, enzyme, trao đổi chất, hoá dược, hoá thực phẩm, hoá môi trường" },
    { id: "p6", title: "Phần VI · Chuyên ngành & biên giới", en: "Advanced Topics", sub: "Hoá phân tích, hoá lí, hoá vật liệu và các hướng nghiên cứu mới – tiến tới vô cùng" }
  ];

  /** id chương → [phần, thứ tự, tên tiếng Anh] */
  Chem.LAYOUT = {
    hatcoban: ["p0", 0, "Layer 1A · Elementary Particles: What Has Been Proven"],
    hatcobangt: ["p0", 1, "Layer 1B · Elementary Particles: Open Questions & Hypotheses"],
    nhan: ["p0", 2, "Layer 2A · Protons, Neutrons & Nuclei: What Has Been Proven"],
    nhangt: ["p0", 3, "Layer 2B · Nuclei: Open Questions & Hypotheses"],
    l3a: ["p0", 4, "Layer 3A · Atoms & Elements: What Has Been Proven"],
    l3b: ["p0", 5, "Layer 3B · Atoms & Elements: Open Questions & Hypotheses"],
    //4 l4a: ["p0", 6, "Layer 4A · Molecules & Crystals: What Has Been Proven"],
    //4 l4b: ["p0", 7, "Layer 4B · Molecules & Crystals: Open Questions & Hypotheses"],
    //5 l5a: ["p0", 8, "Layer 5A · Substances & Reactions: What Has Been Proven"],
    //5 l5b: ["p0", 9, "Layer 5B · Substances & Reactions: Open Questions & Hypotheses"],
    //6 l6a: ["p0", 10, "Layer 6A · Life: What Has Been Proven"],
    //6 l6b: ["p0", 11, "Layer 6B · Life: Open Questions & Hypotheses"],
    //7 l7a: ["p0", 12, "Layer 7A · Earth: What Has Been Proven"],
    //7 l7b: ["p0", 13, "Layer 7B · Earth: Open Questions & Hypotheses"],
    //8 l8a: ["p0", 14, "Layer 8A · The Universe: What Has Been Proven"],
    //8 l8b: ["p0", 15, "Layer 8B · The Universe: Open Questions & Hypotheses"],

    dolong: ["p1", 1, "Measurement & the Scientific Method"],
    chat: ["p1", 2, "Matter and Its Changes"],
    nguyentu: ["p1", 3, "Atoms"],
    electron: ["p1", 4, "Electronic Structure of Atoms"],
    bangtuanhoan: ["p1", 5, "The Periodic Table"],
    lienket: ["p1", 6, "Chemical Bonding & Molecular Geometry"],
    phanung: ["p1", 7, "Chemical Reactions & Equations"],
    mol: ["p1", 8, "The Mole & Stoichiometry"],
    acidbase: ["p1", 9, "Oxides, Acids, Bases & Salts"],
    oxihoa: ["p1", 10, "Oxidation–Reduction Reactions"],

    luongtu: ["p2", 11, "Quantum Theory & Molecular Orbitals"],
    nangluong: ["p2", 12, "Thermochemistry"],
    chatkhi: ["p2", 13, "Gases"],
    longran: ["p2", 14, "Liquids & Solids"],
    dungdich: ["p2", 15, "Solutions & Colloids"],
    tocdo: ["p2", 16, "Reaction Rates"],
    donghoc: ["p2", 17, "Chemical Kinetics"],
    canbang: ["p2", 18, "Chemical Equilibrium"],
    canbangdd: ["p2", 19, "Ionic Equilibria: Buffers, Solubility & Complexes"],
    nhietdong: ["p2", 20, "Thermodynamics"],
    dienhoa: ["p2", 21, "Electrochemistry"],
    nernst: ["p2", 22, "Electrochemistry II: The Nernst Equation"],
    hatnhan: ["p2", 23, "Nuclear Chemistry"],

    phikim: ["p3", 24, "Nonmetals & Metalloids"],
    kimloai: ["p3", 25, "Metals"],
    phoitri: ["p3", 26, "Coordination & Organometallic Chemistry"],

    daicuonghc: ["p4", 27, "Introduction to Organic Chemistry"],
    hydrocarbon: ["p4", 28, "Hydrocarbons"],
    alcohol: ["p4", 29, "Alkyl Halides, Alcohols & Phenols"],
    carbonyl: ["p4", 30, "Carbonyl Compounds & Carboxylic Acids"],
    ester: ["p4", 31, "Esters, Lipids & Carbohydrates"],
    amine: ["p4", 32, "Amines, Amino Acids, Proteins & Polymers"],
    cochehc: ["p4", 33, "Reaction Mechanisms & Stereochemistry"],
    phohoc: ["p4", 34, "Structure Determination: Spectroscopy"],
    tonghop: ["p4", 35, "Organic Synthesis & Heterocycles"],

    hoasinh: ["p5", 36, "Biochemistry"],
    hoaduoc: ["p5", 37, "Medicinal & Food Chemistry"],
    moitruong: ["p5", 38, "Environmental Chemistry & Safety"],

    phantich: ["p6", 39, "Analytical Chemistry"],
    hoali: ["p6", 40, "Photochemistry & Surface Chemistry"],
    vatlieu: ["p6", 41, "Solid-State & Materials Chemistry"],
    vocung: ["p6", 42, "Frontiers of Chemistry"]
  };

  Chem.CHAPTERS = [];
  Chem.LESSONS = {};
  Chem.ORDER = [];
  var declared = [], extensions = [];

  Chem.chapter = function (ch) { declared.push(ch); };
  Chem.extendChapter = function (id, lessons) { extensions.push([id, lessons]); };

  /** Gọi sau khi nạp hết nội dung: gắn bài thêm, xếp chương vào phần, đánh số bài */
  Chem.finalizeCurriculum = function () {
    var byId = {};
    declared.forEach(function (ch) {
      if (byId[ch.id]) throw new Error("Trùng id chương " + ch.id);
      var lay = Chem.LAYOUT[ch.id];
      if (!lay) throw new Error("Chương chưa có trong LAYOUT: " + ch.id);
      ch.part = lay[0]; ch.order = lay[1]; ch.en = lay[2];
      byId[ch.id] = ch;
    });
    extensions.forEach(function (x) {
      var ch = byId[x[0]];
      if (!ch) throw new Error("extendChapter: không có chương " + x[0]);
      ch.lessons = ch.lessons.concat(x[1]);
    });
    Object.keys(Chem.LAYOUT).forEach(function (id) { if (!byId[id]) throw new Error("LAYOUT có chương chưa khai báo: " + id); });
    Chem.LESSONS = {}; Chem.ORDER = []; Chem.CHAPTERS = [];
    Chem.PARTS.forEach(function (p) {
      p.chapters = declared.filter(function (c) { return c.part === p.id; }).sort(function (a, b) { return a.order - b.order; });
      p.chapters.forEach(function (c) {
        Chem.CHAPTERS.push(c);
        c.lessons.forEach(function (l, i) {
          l.id = l.id || c.id + "-" + (i + 1);
          l.chapter = c; l.index = i;
          if (Chem.LESSONS[l.id]) throw new Error("Trùng id bài học " + l.id);
          Chem.LESSONS[l.id] = l;
          Chem.ORDER.push(l.id);
        });
      });
    });
  };
})();
