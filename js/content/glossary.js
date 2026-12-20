/* Thuật ngữ Việt – Anh (theo cách dùng trong giáo trình tiếng Anh và danh pháp IUPAC).
 * Chem.annotateTerms(root) chèn thuật ngữ tiếng Anh sau LẦN XUẤT HIỆN ĐẦU TIÊN của mỗi thuật ngữ trong bài học.
 * Cụm dài được ưu tiên (ví dụ "liên kết cộng hoá trị" trước "liên kết"). */
(function () {
  var Chem = window.Chem;
  Chem.GLOSSARY = [
    // Đo lường & phương pháp
    ["phương pháp khoa học", "scientific method"], ["giả thuyết", "hypothesis"], ["chữ số có nghĩa", "significant figures"],
    ["độ chính xác", "accuracy"], ["độ chụm", "precision"], ["sai số ngẫu nhiên", "random error"], ["sai số hệ thống", "systematic error"],
    ["độ lệch chuẩn", "standard deviation"], ["phân tích thứ nguyên", "dimensional analysis"], ["hệ số chuyển đổi", "conversion factor"],
    ["khối lượng riêng", "density"], ["an toàn phòng thí nghiệm", "laboratory safety"],
    // Chất
    ["chất tinh khiết", "pure substance"], ["hỗn hợp đồng nhất", "homogeneous mixture"], ["hỗn hợp không đồng nhất", "heterogeneous mixture"],
    ["hỗn hợp", "mixture"], ["đơn chất", "element (elemental substance)"], ["hợp chất", "compound"], ["biến đổi vật lí", "physical change"],
    ["biến đổi hoá học", "chemical change"], ["tính chất vật lí", "physical property"], ["tính chất hoá học", "chemical property"],
    ["sự nóng chảy", "melting"], ["sự đông đặc", "freezing"], ["sự bay hơi", "vaporization"], ["sự ngưng tụ", "condensation"], ["sự thăng hoa", "sublimation"],
    // Nguyên tử
    ["nguyên tử", "atom"], ["phân tử", "molecule"], ["hạt nhân", "nucleus"], ["nguyên tố hoá học", "chemical element"],
    ["số hiệu nguyên tử", "atomic number"], ["số khối", "mass number"], ["đồng vị", "isotope"], ["nguyên tử khối trung bình", "average atomic mass"],
    ["nguyên tử khối", "atomic mass"], ["đơn vị khối lượng nguyên tử", "atomic mass unit (amu, u)"],
    // Electron & lượng tử
    ["lớp electron", "electron shell"], ["phân lớp", "subshell"], ["cấu hình electron", "electron configuration"],
    ["electron hoá trị", "valence electrons"], ["nguyên lí Pauli", "Pauli exclusion principle"], ["quy tắc Hund", "Hund's rule"],
    ["nguyên lí vững bền", "Aufbau principle"], ["lưỡng tính sóng – hạt", "wave–particle duality"], ["số lượng tử", "quantum number"],
    ["hàm sóng", "wave function"], ["phổ vạch", "line spectrum"], ["thuyết orbital phân tử", "molecular orbital (MO) theory"],
    ["bậc liên kết", "bond order"], ["hiệu ứng quang điện", "photoelectric effect"], ["điện tích hạt nhân hiệu dụng", "effective nuclear charge"],
    // Bảng tuần hoàn
    ["bảng tuần hoàn", "periodic table"], ["định luật tuần hoàn", "periodic law"], ["độ âm điện", "electronegativity"],
    ["bán kính nguyên tử", "atomic radius"], ["năng lượng ion hoá", "ionization energy"], ["ái lực electron", "electron affinity"],
    ["kim loại kiềm thổ", "alkaline earth metals"], ["kim loại kiềm", "alkali metals"], ["kim loại chuyển tiếp", "transition metals"],
    ["khí hiếm", "noble gases"], ["á kim", "metalloid"], ["phi kim", "nonmetal"], ["nguyên tố nhóm chính", "main-group elements"],
    // Liên kết
    ["quy tắc octet", "octet rule"], ["liên kết ion", "ionic bond"], ["liên kết cộng hoá trị", "covalent bond"], ["liên kết kim loại", "metallic bond"],
    ["liên kết hydrogen", "hydrogen bond"], ["tương tác van der Waals", "van der Waals forces"], ["lực liên phân tử", "intermolecular forces"],
    ["liên kết cho – nhận", "coordinate (dative) bond"], ["liên kết đơn", "single bond"], ["liên kết đôi", "double bond"], ["liên kết ba", "triple bond"],
    ["cặp electron tự do", "lone pair"], ["công thức Lewis", "Lewis structure"], ["lai hoá", "hybridization"], ["momen lưỡng cực", "dipole moment"],
    ["hình học phân tử", "molecular geometry"], ["góc liên kết", "bond angle"], ["độ dài liên kết", "bond length"], ["năng lượng liên kết", "bond energy"],
    ["điện tích hình thức", "formal charge"], ["cấu trúc cộng hưởng", "resonance structures"], ["năng lượng mạng tinh thể", "lattice energy"],
    ["mạng tinh thể", "crystal lattice"], ["danh pháp", "nomenclature"],
    // Phản ứng & tỉ lượng
    ["phản ứng hoá học", "chemical reaction"], ["phương trình hoá học", "chemical equation"], ["định luật bảo toàn khối lượng", "law of conservation of mass"],
    ["chất tham gia", "reactant"], ["chất giới hạn", "limiting reactant"], ["hiệu suất phản ứng", "percent yield"], ["hiệu suất nguyên tử", "atom economy"],
    ["phản ứng hoá hợp", "combination (synthesis) reaction"], ["phản ứng phân huỷ", "decomposition reaction"],
    ["phản ứng trao đổi", "double-displacement (metathesis) reaction"], ["phản ứng cháy", "combustion reaction"], ["kết tủa", "precipitate"],
    ["tỉ lượng", "stoichiometry"], ["số Avogadro", "Avogadro's number"], ["khối lượng mol", "molar mass"], ["thể tích mol", "molar volume"],
    ["tỉ khối", "relative density"], ["định luật Avogadro", "Avogadro's law"],
    // Dung dịch
    ["dung dịch bão hoà", "saturated solution"], ["dung dịch", "solution"], ["dung môi", "solvent"], ["chất tan", "solute"], ["độ tan", "solubility"],
    ["nồng độ mol", "molarity"], ["nồng độ molan", "molality"], ["nồng độ phần trăm", "mass percent"], ["pha loãng", "dilution"],
    ["tính chất tập hợp", "colligative properties"], ["áp suất thẩm thấu", "osmotic pressure"], ["sự thẩm thấu", "osmosis"],
    ["hệ keo", "colloid"], ["hiệu ứng Tyndall", "Tyndall effect"], ["định luật Henry", "Henry's law"], ["định luật Raoult", "Raoult's law"],
    // Acid – base
    ["muối", "salt"], ["chất chỉ thị", "indicator"], ["quỳ tím", "litmus"], ["phản ứng trung hoà", "neutralization"], ["phân bón", "fertilizer"],
    ["oxide lưỡng tính", "amphoteric oxide"], ["lưỡng tính", "amphoteric"], ["chất điện li mạnh", "strong electrolyte"], ["chất điện li yếu", "weak electrolyte"],
    ["chất điện li", "electrolyte"], ["sự điện li", "dissociation (ionization)"], ["tích số ion của nước", "ion product of water (K_w)"],
    ["cặp acid – base liên hợp", "conjugate acid–base pair"], ["dung dịch đệm", "buffer solution"], ["chuẩn độ", "titration"],
    ["điểm tương đương", "equivalence point"], ["điểm cuối", "end point"], ["thuỷ phân", "hydrolysis"], ["tích số tan", "solubility product (K_sp)"],
    ["acid đa chức", "polyprotic acid"], ["hằng số tạo phức", "formation constant (K_f)"], ["hiệu ứng ion chung", "common-ion effect"],
    // Oxi hoá – khử & điện hoá
    ["số oxi hoá", "oxidation number"], ["chất oxi hoá", "oxidizing agent"], ["chất khử", "reducing agent"], ["quá trình oxi hoá", "oxidation"],
    ["quá trình khử", "reduction"], ["phản ứng oxi hoá – khử", "redox reaction"], ["thế điện cực chuẩn", "standard electrode potential"],
    ["pin Galvani", "galvanic (voltaic) cell"], ["cầu muối", "salt bridge"], ["sức điện động", "cell potential (emf)"], ["điện phân", "electrolysis"],
    ["ăn mòn điện hoá", "electrochemical corrosion"], ["ăn mòn hoá học", "chemical corrosion"], ["anode hi sinh", "sacrificial anode"],
    ["pin nhiên liệu", "fuel cell"], ["acquy", "rechargeable battery"],
    // Năng lượng & nhiệt động
    ["phản ứng toả nhiệt", "exothermic reaction"], ["phản ứng thu nhiệt", "endothermic reaction"], ["biến thiên enthalpy", "enthalpy change"],
    ["enthalpy tạo thành chuẩn", "standard enthalpy of formation"], ["nhiệt lượng kế", "calorimeter"], ["nhiệt dung riêng", "specific heat capacity"],
    ["định luật Hess", "Hess's law"], ["nội năng", "internal energy"], ["năng lượng tự do Gibbs", "Gibbs free energy"],
    ["nguyên lí II của nhiệt động học", "second law of thermodynamics"], ["nguyên lí III", "third law of thermodynamics"], ["tự xảy ra", "spontaneous"],
    // Động học & cân bằng
    ["tốc độ phản ứng", "reaction rate"], ["hằng số tốc độ", "rate constant"], ["năng lượng hoạt hoá", "activation energy"], ["chất xúc tác", "catalyst"],
    ["va chạm hiệu quả", "effective collision"], ["bậc phản ứng", "reaction order"], ["định luật tốc độ", "rate law"], ["chu kì bán huỷ", "half-life"],
    ["chu kì bán rã", "half-life"], ["giai đoạn quyết định tốc độ", "rate-determining step"], ["chất trung gian", "intermediate"],
    ["cân bằng hoá học", "chemical equilibrium"], ["phản ứng thuận nghịch", "reversible reaction"], ["hằng số cân bằng", "equilibrium constant"],
    ["thương số phản ứng", "reaction quotient"], ["nguyên lí Le Chatelier", "Le Chatelier's principle"], ["cân bằng động", "dynamic equilibrium"],
    // Chất khí, lỏng, rắn
    ["khí lí tưởng", "ideal gas"], ["khí thực", "real gas"], ["áp suất riêng phần", "partial pressure"], ["phân mol", "mole fraction"],
    ["độ không tuyệt đối", "absolute zero"], ["thuyết động học phân tử", "kinetic molecular theory"], ["sự khuếch tán", "diffusion"], ["sự effusion", "effusion"],
    ["áp suất hơi", "vapor pressure"], ["giản đồ pha", "phase diagram"], ["điểm ba", "triple point"], ["điểm tới hạn", "critical point"],
    ["nhiệt độ sôi", "boiling point"], ["nhiệt độ nóng chảy", "melting point"], ["sức căng bề mặt", "surface tension"], ["độ nhớt", "viscosity"],
    ["ô mạng cơ sở", "unit cell"], ["lập phương tâm khối", "body-centered cubic (bcc)"], ["lập phương tâm diện", "face-centered cubic (fcc)"],
    ["độ đặc khít", "packing efficiency"], ["chất rắn vô định hình", "amorphous solid"], ["chất bán dẫn", "semiconductor"], ["vùng cấm", "band gap"],
    // Hạt nhân
    ["phóng xạ", "radioactivity"], ["phân hạch", "nuclear fission"], ["nhiệt hạch", "nuclear fusion"], ["độ hụt khối", "mass defect"],
    ["năng lượng liên kết hạt nhân", "nuclear binding energy"],
    // Vô cơ
    ["hợp kim", "alloy"], ["dãy hoạt động hoá học", "activity series"], ["nhiệt luyện", "pyrometallurgy"], ["thuỷ luyện", "hydrometallurgy"],
    ["nước cứng", "hard water"], ["phức chất", "coordination complex"], ["phối tử", "ligand"], ["số phối trí", "coordination number"],
    ["thuyết trường tinh thể", "crystal field theory"], ["dãy hoá phổ", "spectrochemical series"], ["spin cao", "high spin"], ["spin thấp", "low spin"],
    ["thuận từ", "paramagnetic"], ["nghịch từ", "diamagnetic"], ["hợp chất cơ kim", "organometallic compound"], ["dạng thù hình", "allotrope"],
    ["sự thụ động", "passivation"], ["lò cao", "blast furnace"],
    // Hữu cơ
    ["hợp chất hữu cơ", "organic compound"], ["nhóm chức", "functional group"], ["đồng phân cấu tạo", "constitutional isomer"], ["đồng phân", "isomer"],
    ["dãy đồng đẳng", "homologous series"], ["công thức đơn giản nhất", "empirical formula"], ["công thức phân tử", "molecular formula"],
    ["công thức cấu tạo", "structural formula"], ["chưng cất phân đoạn", "fractional distillation"], ["chưng cất", "distillation"], ["sắc kí", "chromatography"],
    ["phổ khối lượng", "mass spectrometry (MS)"], ["phổ hồng ngoại", "infrared (IR) spectroscopy"], ["cộng hưởng từ hạt nhân", "nuclear magnetic resonance (NMR)"],
    ["độ dịch chuyển hoá học", "chemical shift"], ["hydrocarbon no", "saturated hydrocarbon"], ["hydrocarbon không no", "unsaturated hydrocarbon"],
    ["phản ứng cộng", "addition reaction"], ["phản ứng tách", "elimination reaction"], ["phản ứng trùng hợp", "addition polymerization"],
    ["trùng ngưng", "condensation polymerization"], ["quy tắc Markovnikov", "Markovnikov's rule"], ["quy tắc Zaitsev", "Zaitsev's rule"],
    ["tính thơm", "aromaticity"], ["dẫn xuất halogen", "alkyl halide (haloalkane)"], ["phản ứng ester hoá", "esterification"],
    ["xà phòng hoá", "saponification"], ["chất béo", "fat (triglyceride)"], ["acid béo", "fatty acid"], ["chất giặt rửa", "detergent"],
    ["tinh bột", "starch"], ["liên kết peptide", "peptide bond"], ["ion lưỡng cực", "zwitterion"], ["mắt xích", "repeating unit"],
    ["hệ số polymer hoá", "degree of polymerization"], ["chất dẻo", "plastic"], ["cao su", "rubber"], ["lưu hoá", "vulcanization"],
    ["vật liệu composite", "composite material"], ["carbon bất đối", "stereocenter (chiral carbon)"], ["đối quang", "enantiomer"],
    ["hỗn hợp racemic", "racemic mixture"], ["đồng phân hình học", "geometric (cis–trans) isomer"], ["đồng phân quang học", "optical isomer"],
    ["tổng hợp ngược", "retrosynthesis"], ["hợp chất dị vòng", "heterocyclic compound"], ["thuốc thử Grignard", "Grignard reagent"],
    ["nhóm bảo vệ", "protecting group"], ["phản ứng thế", "substitution (displacement) reaction"],
    // Hoá sinh & ứng dụng
    ["acid nucleic", "nucleic acid"], ["trao đổi chất", "metabolism"], ["đường phân", "glycolysis"], ["quang hợp", "photosynthesis"],
    ["hô hấp tế bào", "cellular respiration"], ["trung tâm hoạt động", "active site"], ["chất ức chế", "inhibitor"], ["thụ thể", "receptor"],
    ["hiệu ứng nhà kính", "greenhouse effect"], ["tầng ozone", "ozone layer"], ["mưa acid", "acid rain"], ["phú dưỡng", "eutrophication"],
    ["hoá học xanh", "green chemistry"], ["chấm lượng tử", "quantum dot"], ["quang hoá học", "photochemistry"], ["huỳnh quang", "fluorescence"],
    ["hấp phụ", "adsorption"], ["xúc tác dị thể", "heterogeneous catalysis"], ["phân tích khối lượng", "gravimetric analysis"],
    ["định luật Lambert – Beer", "Beer–Lambert law"], ["đường chuẩn", "calibration curve"],
    // Bổ sung theo khung chương trình mở rộng
    ["độ đúng", "accuracy"], ["biến độc lập", "independent variable"], ["nhũ tương", "emulsion"], ["cộng hưởng", "resonance"],
    ["hàm trạng thái", "state function"], ["khuếch tán", "diffusion"], ["phần mol", "mole fraction"], ["acid Lewis", "Lewis acid"],
    ["base Lewis", "Lewis base"], ["entropy chuẩn", "standard entropy"], ["thù hình", "allotrope"], ["sự co lanthanide", "lanthanide contraction"],
    ["đất hiếm", "rare-earth elements"], ["gang", "pig iron"], ["thép", "steel"], ["xỉ", "slag"], ["cơ kim", "organometallic"],
    ["chỉ số octane", "octane number"], ["kinh tế nguyên tử", "atom economy"], ["dị vòng", "heterocycle"], ["chuỗi xoắn kép", "double helix"],
    ["tâm hoạt động", "active site"], ["kháng sinh", "antibiotic"], ["phản ứng Maillard", "Maillard reaction"], ["chất bảo quản", "preservative"],
    ["khí nhà kính", "greenhouse gas"], ["keo tụ", "coagulation"], ["điểm chớp cháy", "flash point"], ["chất chuẩn gốc", "primary standard"],
    ["pha tĩnh", "stationary phase"], ["pha động", "mobile phase"], ["giới hạn phát hiện", "limit of detection"], ["hiệu suất lượng tử", "quantum yield"],
    ["lân quang", "phosphorescence"], ["vùng hoá trị", "valence band"], ["vùng dẫn", "conduction band"], ["khe năng lượng", "band gap"],
    ["bán dẫn", "semiconductor"], ["pha tạp", "doping"], ["siêu dẫn", "superconductivity"], ["vật liệu nano", "nanomaterial"],
    ["chất lưu siêu tới hạn", "supercritical fluid"], ["thăng hoa", "sublimation"], ["chất vô định hình", "amorphous solid"],
    ["nhiễu xạ tia X", "X-ray diffraction"], ["chuyển động Brown", "Brownian motion"], ["nguyên lí thứ nhất", "first law of thermodynamics"],
    ["nguyên lí thứ ba", "third law of thermodynamics"], ["phản ứng dây chuyền", "chain reaction"], ["liều hiệu dụng", "effective dose"],
    ["quy tắc 18 electron", "18-electron rule"], ["phản ứng aldol", "aldol reaction"], ["thẩm thấu ngược", "reverse osmosis"],
    ["thời gian lưu", "retention time"], ["đẳng nhiệt hấp phụ", "adsorption isotherm"], ["hoá trị", "valence"],
  ];

  var LETTER = /[\p{L}\p{N}]/u;
  var RE = null, MAP = null;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function build() {
    var terms = Chem.GLOSSARY.slice().sort(function (a, b) { return b[0].length - a[0].length; });
    MAP = {};
    terms.forEach(function (t) { MAP[t[0].toLowerCase()] = t[1]; });
    RE = new RegExp(terms.map(function (t) { return esc(t[0]); }).join("|"), "giu");
  }
  var SKIP = "figure, .wfig, [data-w], .eq, h1, h2, h3, .en, script, style, .meta, summary, button, sub, sup, code";

  Chem.annotateTerms = function (root) {
    try { if (!RE) build(); } catch (e) { return; }
    var used = {}, nodes = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    for (var n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.parentElement && !n.parentElement.closest(SKIP)) nodes.push(n);
    }
    nodes.forEach(function (node) {
      var text = node.nodeValue, m, cuts = [];
      RE.lastIndex = 0;
      while ((m = RE.exec(text))) {
        var a = m.index, b = a + m[0].length;
        if ((a > 0 && LETTER.test(text[a - 1])) || (b < text.length && LETTER.test(text[b]))) { RE.lastIndex = a + 1; continue; }
        var key = m[0].toLowerCase();
        if (used[key] || !MAP[key]) continue;
        used[key] = 1;
        cuts.push([b, MAP[key]]);
      }
      if (!cuts.length) return;
      var frag = document.createDocumentFragment(), pos = 0;
      cuts.forEach(function (c) {
        frag.appendChild(document.createTextNode(text.slice(pos, c[0])));
        var s = document.createElement("span"); s.className = "en"; s.textContent = " (" + c[1] + ")";
        frag.appendChild(s); pos = c[0];
      });
      frag.appendChild(document.createTextNode(text.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
  };
})();
