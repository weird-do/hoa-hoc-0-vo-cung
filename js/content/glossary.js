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
    ["liên kết cho – nhận", "coordinate (dative) bond"], ["liên kết đơn", "single bond"], ["liên kết đôi", "double bond"], ["liên kết ba", "triple bond"], ["liên kết ba tâm", "three-centre bond"], ["cộng hoá trị", "covalent"], ["hoá trị liệu", "chemotherapy"], ["điện hạt nhân", "nuclear power"],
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
    // Bổ sung: các khái niệm in đậm trong bài học
    ["nhiệt phân", "thermal decomposition"], ["ăn mòn kim loại", "metal corrosion"], ["toả nhiệt", "exothermic"], ["thu nhiệt", "endothermic"],
    ["thí nghiệm có đối chứng", "controlled experiment"], ["biến phụ thuộc", "dependent variable"], ["kính bảo hộ", "safety goggles"], ["tủ hút", "fume hood"],
    ["phiếu an toàn hoá chất", "safety data sheet"], ["vật thể tự nhiên", "natural object"], ["vật thể nhân tạo", "artificial object"], ["vĩ mô", "macroscopic"],
    ["vi mô", "microscopic"], ["ngưng kết", "deposition"], ["cô cạn", "evaporation to dryness"], ["chất kết tủa", "precipitate"],
    ["ống tia âm cực", "cathode-ray tube"], ["mô hình cơ học lượng tử", "quantum-mechanical model"], ["orbital nguyên tử", "atomic orbital"], ["electron độc thân", "unpaired electron"],
    ["lớp ngoài cùng", "outermost shell"], ["điện tích hạt nhân", "nuclear charge"], ["lực hút tĩnh điện", "electrostatic attraction"], ["miền electron", "electron domain"],
    ["hình học miền electron", "electron-domain geometry"], ["lưỡng cực", "dipole"], ["lai cộng hưởng", "resonance hybrid"], ["lớp vỏ mở rộng", "expanded octet"],
    ["sơ đồ phản ứng", "reaction scheme"], ["dung dịch chưa bão hoà", "unsaturated solution"], ["oxide trung tính", "neutral oxide"], ["oxide acid", "acidic oxide"],
    ["oxide base", "basic oxide"], ["base tan", "soluble base"], ["chỉ thị tự nhiên", "natural indicator"], ["nguyên tố đa lượng", "macronutrient"],
    ["nguyên tố vi lượng", "micronutrient"], ["phân đạm", "nitrogen fertiliser"], ["phân lân", "phosphate fertiliser"], ["phân kali", "potash fertiliser"],
    ["luyện kim", "metallurgy"], ["orbital phân tử", "molecular orbital"], ["bom nhiệt lượng", "bomb calorimeter"], ["mao dẫn", "capillary action"],
    ["áp suất hơi bão hoà", "saturated vapour pressure"], ["vô định hình", "amorphous"], ["hydrat hoá", "hydration"], ["bệnh giảm áp", "decompression sickness"],
    ["nước muối sinh lí", "normal saline"], ["chất nhũ hoá", "emulsifier"], ["diện tích bề mặt", "surface area"], ["phản ứng sơ cấp", "elementary reaction"],
    ["giai đoạn sơ cấp", "elementary step"], ["phản ứng một chiều", "irreversible reaction"], ["cân bằng dị thể", "heterogeneous equilibrium"], ["chất không điện li", "non-electrolyte"],
    ["acid liên hợp", "conjugate acid"], ["base liên hợp", "conjugate base"], ["kết tủa chọn lọc", "selective precipitation"], ["phản ứng ghép cặp", "coupled reaction"],
    ["cặp oxi hoá – khử", "redox couple"], ["pin sơ cấp", "primary cell"], ["pin thứ cấp", "secondary cell"], ["mật độ năng lượng", "energy density"],
    ["định tuổi carbon-14", "radiocarbon dating"], ["khối lượng tới hạn", "critical mass"], ["tính háo nước", "dehydrating property"], ["hydride cộng hoá trị", "covalent hydride"],
    ["tầng bình lưu", "stratosphere"], ["thuỷ tinh borosilicate", "borosilicate glass"], ["xi măng Portland", "Portland cement"], ["gốm sứ", "ceramics"],
    ["ánh kim", "metallic lustre"], ["tính dẻo", "malleability"], ["phản ứng nhiệt nhôm", "thermite reaction"], ["màu ngọn lửa", "flame colour"],
    ["cứng tạm thời", "temporary hardness"], ["cứng vĩnh cửu", "permanent hardness"], ["nguyên tử trung tâm", "central atom"], ["quặng sắt", "iron ore"],
    ["than cốc", "coke"], ["lò thổi oxygen", "basic oxygen furnace"], ["lò điện hồ quang", "electric arc furnace"], ["thép hợp kim", "alloy steel"],
    ["màu bổ sung", "complementary colour"], ["cộng oxi hoá", "oxidative addition"], ["khử tách", "reductive elimination"], ["chuyển kim loại", "transmetalation"],
    ["sắc kí cột", "column chromatography"], ["phân tử khối", "molecular mass"], ["đồng đẳng", "homologue"], ["mạch chính", "main chain"],
    ["bậc alcohol", "alcohol class"], ["thuốc thử Tollens", "Tollens' reagent"], ["tráng bạc", "silver mirror reaction"], ["đầu ưa nước", "hydrophilic head"],
    ["đuôi kị nước", "hydrophobic tail"], ["nước bromine", "bromine water"], ["bậc amine", "amine class"], ["phản ứng màu biuret", "biuret test"],
    ["đông tụ", "coagulation"], ["trùng hợp", "polymerisation"], ["mũi tên cong", "curly arrow"], ["ánh sáng phân cực", "polarised light"],
    ["ion phân tử", "molecular ion"], ["tách vạch", "spin–spin splitting"], ["ghép cặp Suzuki", "Suzuki coupling"], ["hoán vị olefin", "olefin metathesis"],
    ["chọn lọc hoá học", "chemoselectivity"], ["chọn lọc vị trí", "regioselectivity"], ["chọn lọc lập thể", "stereoselectivity"], ["bảo vệ trực giao", "orthogonal protection"],
    ["tổng hợp hội tụ", "convergent synthesis"], ["quy tắc Chargaff", "Chargaff's rules"], ["đối song song", "antiparallel"], ["biến tính", "denaturation"],
    ["dị hoá", "catabolism"], ["đồng hoá", "anabolism"], ["protein đích", "target protein"], ["caramel hoá", "caramelisation"],
    ["ôi hoá", "rancidification"], ["nghị định thư Montreal", "Montreal Protocol"], ["nhựa trao đổi ion", "ion-exchange resin"], ["tạo bông", "flocculation"],
    ["khử trùng", "disinfection"], ["kim loại nặng", "heavy metal"], ["giới hạn nổ", "explosive limits"], ["nổ bụi", "dust explosion"],
    ["pha đảo", "reversed phase"], ["giới hạn định lượng", "limit of quantitation"], ["thêm chuẩn", "standard addition"], ["nội chuẩn", "internal standard"],
    ["xúc tác quang", "photocatalysis"], ["quang khắc", "photolithography"], ["giải hấp", "desorption"], ["nguyên lí Sabatier", "Sabatier principle"],
    ["ngộ độc xúc tác", "catalyst poisoning"], ["lỗ trống", "hole"], ["lớp tiếp giáp p–n", "p–n junction"], ["pin mặt trời", "solar cell"],
    ["hiệu ứng lượng tử", "quantum effect"], ["ống nano carbon", "carbon nanotube"], ["khung hữu cơ – kim loại", "metal–organic framework"], ["hoá học click", "click chemistry"],
    ["điều kiện chuẩn", "standard conditions"], ["sự oxi hoá", "oxidation"], ["sự khử", "reduction"], ["thăng bằng electron", "electron-balance method"],
    ["thụ động hoá", "passivation"], ["chu trình nitrogen", "nitrogen cycle"],
    /* Lộ trình nhập môn · lớp 1: hạt cơ bản */
    ["hạt cơ bản", "elementary particle"], ["hạt truyền lực", "force carrier"], ["lực cơ bản", "fundamental force"],
    ["lực điện từ", "electromagnetic force"], ["lực hấp dẫn", "gravitational force"], ["lực mạnh", "strong force"], ["lực yếu", "weak force"],
    ["lực điện – yếu", "electroweak force"], ["tích màu", "colour charge"], ["sự giam hãm", "(colour) confinement"], ["tự do tiệm cận", "asymptotic freedom"],
    ["plasma quark – gluon", "quark–gluon plasma"], ["trường Higgs", "Higgs field"], ["boson Higgs", "Higgs boson"], ["Mô hình Chuẩn", "Standard Model"],
    ["thế hệ hạt", "particle generation"], ["phản vật chất", "antimatter"], ["phản hạt", "antiparticle"], ["phản quark", "antiquark"], ["huỷ cặp", "annihilation"],
    ["phản hydrogen", "antihydrogen"], ["phản proton", "antiproton"], ["dao động neutrino", "neutrino oscillation"], ["vật chất tối", "dark matter"],
    ["năng lượng tối", "dark energy"], ["siêu đối xứng", "supersymmetry"], ["lý thuyết dây", "string theory"], ["độ dài Planck", "Planck length"],
    ["hấp dẫn lượng tử vòng", "loop quantum gravity"], ["hấp dẫn lượng tử", "quantum gravity"], ["sóng hấp dẫn", "gravitational wave"], ["đơn cực từ", "magnetic monopole"],
    ["phân rã proton", "proton decay"], ["thuyết thống nhất lớn", "grand unified theory"], ["chiều không gian phụ", "extra dimension"],
    ["nguyên lí bất định", "uncertainty principle"], ["bảo toàn điện tích", "conservation of charge"], ["luỹ thừa của 10", "power of ten"],
    ["vũ trụ quan sát được", "observable universe"], ["năm ánh sáng", "light-year"], ["Vụ Nổ Lớn", "Big Bang"], ["vật chất", "matter"],
    /* Lớp 1A nâng cao & 1B */
    ["phương trình Schrödinger", "Schrödinger equation"], ["phương trình Dirac", "Dirac equation"], ["quy tắc Born", "Born rule"], ["chồng chập", "superposition"],
    ["xuyên hầm", "quantum tunnelling"], ["rối lượng tử", "quantum entanglement"], ["bất đẳng thức Bell", "Bell inequality"], ["hằng số Planck", "Planck constant"],
    ["bước sóng de Broglie", "de Broglie wavelength"], ["định lí spin – thống kê", "spin–statistics theorem"], ["số baryon", "baryon number"], ["số lepton", "lepton number"],
    ["số lạ", "strangeness"], ["định lí Noether", "Noether's theorem"], ["đối xứng chẵn lẻ", "parity (P) symmetry"], ["liên hợp điện tích", "charge conjugation"],
    ["đảo thời gian", "time reversal"], ["vi phạm CP", "CP violation"], ["định lí CPT", "CPT theorem"], ["dòng mang điện", "charged current"], ["dòng trung hoà", "neutral current"],
    ["ma trận CKM", "CKM matrix"], ["ma trận PMNS", "PMNS matrix"], ["góc Weinberg", "Weinberg (weak mixing) angle"], ["hằng số Fermi", "Fermi constant"],
    ["phá vỡ đối xứng tự phát", "spontaneous symmetry breaking"], ["cơ chế Higgs", "Higgs mechanism"], ["lí thuyết trường lượng tử", "quantum field theory"],
    ["đối xứng chuẩn", "gauge symmetry"], ["giản đồ Feynman", "Feynman diagram"], ["hạt ảo", "virtual particle"], ["hằng số cấu trúc tinh tế", "fine-structure constant"],
    ["tái chuẩn hoá", "renormalization"], ["QCD mạng", "lattice QCD"], ["dịch chuyển Lamb", "Lamb shift"], ["hiệu ứng Casimir", "Casimir effect"],
    ["con đường bát phân", "eightfold way"], ["biển quark", "sea quarks"], ["tia hạt", "(particle) jet"], ["tia vũ trụ", "cosmic rays"], ["máy gia tốc", "particle accelerator"],
    ["máy va chạm", "collider"], ["buồng mây", "cloud chamber"], ["buồng bọt", "bubble chamber"], ["khối lượng bất biến", "invariant mass"], ["tiết diện", "cross section"],
    ["tỉ lệ phân nhánh", "branching ratio"], ["hạt giả định", "hypothetical particle"], ["vấn đề thứ bậc", "hierarchy problem"], ["vấn đề CP mạnh", "strong CP problem"],
    ["bài toán đo lường", "measurement problem"], ["khoảng trống khối lượng", "mass gap"], ["neutrino trơ", "sterile neutrino"], ["photon tối", "dark photon"],
    ["thuyết vạn vật", "theory of everything"], ["thuyết M", "M-theory"], ["an toàn tiệm cận", "asymptotic safety"], ["nguyên lí toàn ảnh", "holographic principle"],
    ["bọt không – thời gian", "spacetime foam"], ["cơ chế bập bênh", "seesaw mechanism"], ["sinh lepton", "leptogenesis"], ["nhiều thế giới", "many-worlds interpretation"],
    ["sóng dẫn đường", "pilot-wave theory"], ["sụp đổ khách quan", "objective-collapse theory"], ["biến ẩn cục bộ", "local hidden variables"], ["Higgs ghép", "composite Higgs"]
  ];

  /** Chữ viết tắt → tên đầy đủ tiếng Anh (khớp phân biệt hoa/thường, chỉ lần đầu trong mỗi bài) */
  Chem.ABBR = [
    ["IUPAC", "International Union of Pure and Applied Chemistry"], ["SI", "Système International d'Unités – International System of Units"],
    ["SDS", "Safety Data Sheet"], ["GHS", "Globally Harmonized System of Classification and Labelling of Chemicals"],
    ["SATP", "standard ambient temperature and pressure"], ["STP", "standard temperature and pressure"],
    ["đkc", "standard ambient conditions – SATP"], ["CTPT", "molecular formula"], ["CTĐGN", "empirical formula"], ["STT", "ordinal number"], ["TCN", "BC – before Christ"],
    ["VSEPR", "valence shell electron pair repulsion"], ["MO", "molecular orbital"], ["AO", "atomic orbital"], ["HSAB", "hard and soft acids and bases"],
    ["ICE", "Initial – Change – Equilibrium"], ["EDTA", "ethylenediaminetetraacetic acid"],
    ["DNA", "deoxyribonucleic acid"], ["RNA", "ribonucleic acid"], ["mRNA", "messenger RNA"], ["ATP", "adenosine triphosphate"], ["ADP", "adenosine diphosphate"],
    ["GTP", "guanosine triphosphate"], ["NADH", "nicotinamide adenine dinucleotide, reduced form"], ["NAD", "nicotinamide adenine dinucleotide"], ["FAD", "flavin adenine dinucleotide"],
    ["PCR", "polymerase chain reaction"], ["CRISPR-Cas9", "CRISPR-associated protein 9 gene editing"], ["CRISPR", "clustered regularly interspaced short palindromic repeats"],
    ["GFP", "green fluorescent protein"], ["COX", "cyclooxygenase"], ["ADME", "absorption, distribution, metabolism, excretion"],
    ["HBD", "hydrogen-bond donor"], ["HBA", "hydrogen-bond acceptor"], ["FDA", "U.S. Food and Drug Administration"], ["BHT", "butylated hydroxytoluene"],
    ["GC–MS", "gas chromatography–mass spectrometry"], ["MS", "mass spectrometry"], ["IR", "infrared"], ["NMR", "nuclear magnetic resonance"], ["MRI", "magnetic resonance imaging"], ["CT", "computed tomography"],
    ["UV-Vis", "ultraviolet–visible"], ["UV-B", "ultraviolet B"], ["UV-C", "ultraviolet C"], ["UV", "ultraviolet"],
    ["TLC", "thin-layer chromatography"], ["GC", "gas chromatography"], ["HPLC", "high-performance liquid chromatography"], ["FID", "flame ionisation detector"],
    ["AAS", "atomic absorption spectroscopy"], ["ICP-OES", "inductively coupled plasma optical emission spectroscopy"], ["ICP-MS", "inductively coupled plasma mass spectrometry"],
    ["LOD", "limit of detection"], ["LOQ", "limit of quantitation"], ["RSD", "relative standard deviation"], ["BET", "Brunauer–Emmett–Teller"],
    ["DFT", "density functional theory"], ["AI", "artificial intelligence"], ["AE", "atom economy"], ["TBS", "tert-butyldimethylsilyl"],
    ["LED", "light-emitting diode"], ["OLED", "organic light-emitting diode"], ["QLED", "quantum-dot light-emitting diode"], ["LCD", "liquid-crystal display"],
    ["MOF", "metal–organic framework"], ["YAG", "yttrium aluminium garnet"], ["ITER", "International Thermonuclear Experimental Reactor"],
    ["PE", "polyethylene"], ["PMMA", "poly(methyl methacrylate)"], ["PLA", "polylactic acid"], ["PAC", "polyaluminium chloride"],
    ["LNG", "liquefied natural gas"], ["LPG", "liquefied petroleum gas"], ["RON", "research octane number"], ["BTX", "benzene, toluene, xylenes"],
    ["GWP", "global warming potential"], ["BOD", "biochemical oxygen demand"], ["COD", "chemical oxygen demand"], ["DAP", "diammonium phosphate"],
    ["Ni–MH", "nickel–metal hydride"],
    ["LHC", "Large Hadron Collider"], ["CERN", "European Organization for Nuclear Research"], ["keV", "kilo-electronvolt"], ["MeV", "mega-electronvolt"], ["GeV", "giga-electronvolt"], ["eV", "electronvolt"], ["WIMP", "weakly interacting massive particle"],
    ["QED", "quantum electrodynamics"], ["QCD", "quantum chromodynamics"], ["QFT", "quantum field theory"], ["CKM", "Cabibbo–Kobayashi–Maskawa"], ["PMNS", "Pontecorvo–Maki–Nakagawa–Sakata"], ["LEP", "Large Electron–Positron Collider"], ["EIC", "Electron–Ion Collider"], ["KATRIN", "Karlsruhe Tritium Neutrino experiment"], ["JUNO", "Jiangmen Underground Neutrino Observatory"], ["PDG", "Particle Data Group"]
  ];

  var LETTER = /[\p{L}\p{N}]/u;
  var RE = null, MAP = null, RA = null, MAPA = null;
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  function build() {
    var terms = Chem.GLOSSARY.slice().sort(function (a, b) { return b[0].length - a[0].length; });
    MAP = {};
    terms.forEach(function (t) { MAP[t[0].toLowerCase()] = t[1]; });
    RE = new RegExp(terms.map(function (t) { return esc(t[0]); }).join("|"), "giu");
    var ab = Chem.ABBR.slice().sort(function (a, b) { return b[0].length - a[0].length; });
    MAPA = {};
    ab.forEach(function (t) { MAPA[t[0]] = t[1]; });
    RA = new RegExp(ab.map(function (t) { return esc(t[0]); }).join("|"), "gu");
  }
  var SKIP = "figure, .wfig, [data-w], .eq, h1, h2, h3, .en, script, style, .meta, summary, button, sub, sup, code, .hylist b, .hylist small";
  function norm(s) { return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

  /** Lần đầu mỗi thuật ngữ / chữ viết tắt xuất hiện trong bài: thêm tiếng Anh trong ngoặc.
   * Bỏ qua nếu ngay sau đã có ngoặc giải thích, hoặc cụm tiếng Anh đã có sẵn gần đó. */
  Chem.annotateTerms = function (root) {
    try { if (!RE) build(); } catch (e) { return; }
    var used = {}, nodes = [];
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    for (var n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.parentElement && !n.parentElement.closest(SKIP)) nodes.push(n);
    }
    /* Chữ đứng ngay sau nút văn bản (kể cả khi thuật ngữ nằm trong <b>…</b> và phần “(tiếng Anh)” ở ngoài thẻ) */
    function followText(n) {
      for (var k = 0; k < 3 && n; k++) {
        if (n.nextSibling) return (n.nextSibling.textContent || "").replace(/^[\s\u00a0]+/, "");
        n = n.parentNode;
      }
      return "";
    }
    function scan(text, re, map, ci, cuts, around, after) {
      var m;
      re.lastIndex = 0;
      while ((m = re.exec(text))) {
        var a = m.index, b = a + m[0].length;
        if ((a > 0 && LETTER.test(text[a - 1])) || (b < text.length && LETTER.test(text[b]))) { re.lastIndex = a + 1; continue; }
        var key = ci ? m[0].toLowerCase() : m[0], en = map[key];
        if (!en || used["k:" + key]) continue;
        used["k:" + key] = 1;
        var rest = text.slice(b).replace(/^[\s\u00a0]+/, "") || after;
        if (rest[0] === "(") continue;
        if (around.indexOf(norm(en)) >= 0) continue;
        cuts.push([b, en]);
      }
    }
    nodes.forEach(function (node) {
      var text = node.nodeValue, cuts = [];
      var par = node.parentElement, around = norm((par && par.textContent) || text);
      var after = followText(node);
      scan(text, RE, MAP, true, cuts, around, after);
      scan(text, RA, MAPA, false, cuts, around, after);
      if (!cuts.length) return;
      cuts.sort(function (x, y) { return x[0] - y[0]; });
      var frag = document.createDocumentFragment(), pos = 0;
      cuts.forEach(function (c) {
        if (c[0] < pos) return;
        frag.appendChild(document.createTextNode(text.slice(pos, c[0])));
        var s = document.createElement("span"); s.className = "en"; s.textContent = " (" + c[1] + ")";
        frag.appendChild(s); pos = c[0];
      });
      frag.appendChild(document.createTextNode(text.slice(pos)));
      node.parentNode.replaceChild(frag, node);
    });
  };
})();
