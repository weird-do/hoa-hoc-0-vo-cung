/* Dữ liệu 118 nguyên tố hoá học.
 * Khối lượng: nguyên tử khối chuẩn IUPAC (rút gọn); [số khối] của đồng vị bền nhất với nguyên tố phóng xạ.
 * Độ âm điện: thang Pauling. Bán kính: bán kính nguyên tử tính toán (Clementi 1967), pm — chỉ cho khối s, p, d (Z ≤ 86).
 * Cấu hình electron: tính theo nguyên lý vững bền (Aufbau) + bảng ngoại lệ thực nghiệm.
 */
(function () {
  var Chem = (window.Chem = window.Chem || {});

  // Z | kí hiệu | tên IUPAC | tên Việt (nếu khác) | khối lượng | nhóm loại | độ âm điện | bán kính | trạng thái (s/l/g)
  var RAW = [
    "1|H|hydrogen|hiđro|1.008|nm|2.20|53|g",
    "2|He|helium|heli|4.0026|ng||31|g",
    "3|Li|lithium|liti|6.94|am|0.98|167|s",
    "4|Be|beryllium|beri|9.0122|ae|1.57|112|s",
    "5|B|boron|bo|10.81|md|2.04|87|s",
    "6|C|carbon|cacbon|12.011|nm|2.55|67|s",
    "7|N|nitrogen|nitơ|14.007|nm|3.04|56|g",
    "8|O|oxygen|oxi|15.999|nm|3.44|48|g",
    "9|F|fluorine|flo|18.998|hg|3.98|42|g",
    "10|Ne|neon||20.180|ng||38|g",
    "11|Na|sodium|natri|22.990|am|0.93|190|s",
    "12|Mg|magnesium|magie|24.305|ae|1.31|145|s",
    "13|Al|aluminium|nhôm|26.982|pt|1.61|118|s",
    "14|Si|silicon|silic|28.085|md|1.90|111|s",
    "15|P|phosphorus|photpho|30.974|nm|2.19|98|s",
    "16|S|sulfur|lưu huỳnh|32.06|nm|2.58|88|s",
    "17|Cl|chlorine|clo|35.45|hg|3.16|79|g",
    "18|Ar|argon|agon|39.95|ng||71|g",
    "19|K|potassium|kali|39.098|am|0.82|243|s",
    "20|Ca|calcium|canxi|40.078|ae|1.00|194|s",
    "21|Sc|scandium|scanđi|44.956|tm|1.36|184|s",
    "22|Ti|titanium|titan|47.867|tm|1.54|176|s",
    "23|V|vanadium|vanađi|50.942|tm|1.63|171|s",
    "24|Cr|chromium|crom|51.996|tm|1.66|166|s",
    "25|Mn|manganese|mangan|54.938|tm|1.55|161|s",
    "26|Fe|iron|sắt|55.845|tm|1.83|156|s",
    "27|Co|cobalt|coban|58.933|tm|1.88|152|s",
    "28|Ni|nickel|niken|58.693|tm|1.91|149|s",
    "29|Cu|copper|đồng|63.546|tm|1.90|145|s",
    "30|Zn|zinc|kẽm|65.38|tm|1.65|142|s",
    "31|Ga|gallium|gali|69.723|pt|1.81|136|s",
    "32|Ge|germanium|gemani|72.630|md|2.01|125|s",
    "33|As|arsenic|asen|74.922|md|2.18|114|s",
    "34|Se|selenium|selen|78.971|nm|2.55|103|s",
    "35|Br|bromine|brom|79.904|hg|2.96|94|l",
    "36|Kr|krypton|kripton|83.798|ng|3.00|88|g",
    "37|Rb|rubidium|rubiđi|85.468|am|0.82|265|s",
    "38|Sr|strontium|stronti|87.62|ae|0.95|219|s",
    "39|Y|yttrium|ytri|88.906|tm|1.22|212|s",
    "40|Zr|zirconium|ziriconi|91.224|tm|1.33|206|s",
    "41|Nb|niobium|niobi|92.906|tm|1.6|198|s",
    "42|Mo|molybdenum|molipđen|95.95|tm|2.16|190|s",
    "43|Tc|technetium|tecneti|[98]|tm|1.9|183|s",
    "44|Ru|ruthenium|ruteni|101.07|tm|2.2|178|s",
    "45|Rh|rhodium|rođi|102.91|tm|2.28|173|s",
    "46|Pd|palladium|palađi|106.42|tm|2.20|169|s",
    "47|Ag|silver|bạc|107.87|tm|1.93|165|s",
    "48|Cd|cadmium|cađimi|112.41|tm|1.69|161|s",
    "49|In|indium|indi|114.82|pt|1.78|156|s",
    "50|Sn|tin|thiếc|118.71|pt|1.96|145|s",
    "51|Sb|antimony|antimon|121.76|md|2.05|133|s",
    "52|Te|tellurium|telu|127.60|md|2.1|123|s",
    "53|I|iodine|iot|126.90|hg|2.66|115|s",
    "54|Xe|xenon||131.29|ng|2.6|108|g",
    "55|Cs|caesium|xesi|132.91|am|0.79|298|s",
    "56|Ba|barium|bari|137.33|ae|0.89|253|s",
    "57|La|lanthanum|lantan|138.91|ln|1.10||s",
    "58|Ce|cerium|xeri|140.12|ln|1.12||s",
    "59|Pr|praseodymium|prazeođim|140.91|ln|1.13||s",
    "60|Nd|neodymium|neođim|144.24|ln|1.14||s",
    "61|Pm|promethium|prometi|[145]|ln|1.13||s",
    "62|Sm|samarium|samari|150.36|ln|1.17||s",
    "63|Eu|europium|europi|151.96|ln|1.2||s",
    "64|Gd|gadolinium|gađolini|157.25|ln|1.2||s",
    "65|Tb|terbium|tecbi|158.93|ln|1.1||s",
    "66|Dy|dysprosium|đysprosi|162.50|ln|1.22||s",
    "67|Ho|holmium|honmi|164.93|ln|1.23||s",
    "68|Er|erbium|ecbi|167.26|ln|1.24||s",
    "69|Tm|thulium|tuli|168.93|ln|1.25||s",
    "70|Yb|ytterbium|ytecbi|173.05|ln|1.1||s",
    "71|Lu|lutetium|luteti|174.97|ln|1.27||s",
    "72|Hf|hafnium|hafini|178.49|tm|1.3|208|s",
    "73|Ta|tantalum|tantan|180.95|tm|1.5|200|s",
    "74|W|tungsten|vonfram|183.84|tm|2.36|193|s",
    "75|Re|rhenium|reni|186.21|tm|1.9|188|s",
    "76|Os|osmium|osmi|190.23|tm|2.2|185|s",
    "77|Ir|iridium|iriđi|192.22|tm|2.20|180|s",
    "78|Pt|platinum|bạch kim|195.08|tm|2.28|177|s",
    "79|Au|gold|vàng|196.97|tm|2.54|174|s",
    "80|Hg|mercury|thuỷ ngân|200.59|tm|2.00|171|l",
    "81|Tl|thallium|tali|204.38|pt|1.62|156|s",
    "82|Pb|lead|chì|207.2|pt|2.33|154|s",
    "83|Bi|bismuth|bitmut|208.98|pt|2.02|143|s",
    "84|Po|polonium|poloni|[209]|pt|2.0|135|s",
    "85|At|astatine|atatin|[210]|hg|2.2|127|s",
    "86|Rn|radon||[222]|ng|2.2|120|g",
    "87|Fr|francium|franxi|[223]|am|0.7||s",
    "88|Ra|radium|rađi|[226]|ae|0.9||s",
    "89|Ac|actinium|actini|[227]|an|1.1||s",
    "90|Th|thorium|thori|232.04|an|1.3||s",
    "91|Pa|protactinium|protactini|231.04|an|1.5||s",
    "92|U|uranium|urani|238.03|an|1.38||s",
    "93|Np|neptunium|neptuni|[237]|an|1.36||s",
    "94|Pu|plutonium|plutoni|[244]|an|1.28||s",
    "95|Am|americium|americi|[243]|an|1.13||s",
    "96|Cm|curium|curi|[247]|an|1.28||s",
    "97|Bk|berkelium|beckeli|[247]|an|1.3||s",
    "98|Cf|californium|californi|[251]|an|1.3||s",
    "99|Es|einsteinium|ensteini|[252]|an|1.3||s",
    "100|Fm|fermium|fecmi|[257]|an|1.3||s",
    "101|Md|mendelevium|menđelevi|[258]|an|1.3||s",
    "102|No|nobelium|nobeli|[259]|an|1.3||s",
    "103|Lr|lawrencium|lorenxi|[266]|an|1.3||s",
    "104|Rf|rutherfordium||[267]|tm|||s",
    "105|Db|dubnium||[268]|tm|||s",
    "106|Sg|seaborgium||[269]|tm|||s",
    "107|Bh|bohrium||[270]|tm|||s",
    "108|Hs|hassium||[269]|tm|||s",
    "109|Mt|meitnerium||[278]|uk|||s",
    "110|Ds|darmstadtium||[281]|uk|||s",
    "111|Rg|roentgenium||[282]|uk|||s",
    "112|Cn|copernicium||[285]|uk|||s",
    "113|Nh|nihonium||[286]|uk|||s",
    "114|Fl|flerovium||[289]|uk|||s",
    "115|Mc|moscovium||[290]|uk|||s",
    "116|Lv|livermorium||[293]|uk|||s",
    "117|Ts|tennessine||[294]|uk|||s",
    "118|Og|oganesson||[294]|uk|||s"
  ];

  var CATS = {
    am: { name: "Kim loại kiềm", color: "#ff6b6b" },
    ae: { name: "Kim loại kiềm thổ", color: "#ffa94d" },
    tm: { name: "Kim loại chuyển tiếp", color: "#ffd43b" },
    pt: { name: "Kim loại sau chuyển tiếp", color: "#8ce99a" },
    md: { name: "Á kim (metalloid)", color: "#38d9a9" },
    nm: { name: "Phi kim", color: "#4dabf7" },
    hg: { name: "Halogen", color: "#9775fa" },
    ng: { name: "Khí hiếm", color: "#f783ac" },
    ln: { name: "Họ lanthanide", color: "#e599f7" },
    an: { name: "Họ actinide", color: "#c0a0ff" },
    uk: { name: "Chưa rõ tính chất", color: "#adb5bd" }
  };

  // Ghi chú ngắn cho các nguyên tố thường gặp
  var NOTES = {
    1: "Nguyên tố nhẹ nhất và phổ biến nhất vũ trụ (~75% khối lượng vật chất thường). H₂ là nhiên liệu sạch: cháy chỉ tạo ra nước.",
    2: "Khí hiếm, rất trơ; nhẹ hơn không khí nên dùng bơm bóng bay, khinh khí cầu. Heli lỏng (−269 °C) làm lạnh nam châm siêu dẫn trong máy MRI.",
    3: "Kim loại nhẹ nhất (D = 0,53 g/cm³). Là thành phần chủ chốt của pin lithium-ion trong điện thoại, xe điện.",
    6: "Nền tảng của hoá hữu cơ và sự sống. Có các dạng thù hình: kim cương, graphite, fullerene, graphene.",
    7: "Chiếm ~78% thể tích không khí. N₂ có liên kết ba rất bền nên khá trơ; là nguyên tố thiết yếu trong protein và phân bón.",
    8: "Chiếm ~21% thể tích không khí, cần cho sự hô hấp và sự cháy. Là nguyên tố phổ biến nhất trong vỏ Trái Đất.",
    9: "Phi kim có độ âm điện lớn nhất (3,98). Hợp chất fluoride dùng trong kem đánh răng; F₂ cực kì độc và hoạt động.",
    10: "Khí hiếm phát ánh sáng đỏ cam đặc trưng trong đèn quảng cáo (đèn neon).",
    11: "Kim loại kiềm mềm, cắt được bằng dao, phản ứng mãnh liệt với nước. Ion Na⁺ có trong muối ăn NaCl.",
    12: "Kim loại nhẹ, cháy với ánh sáng trắng chói. Ion Mg²⁺ nằm ở trung tâm phân tử chlorophyll (diệp lục).",
    13: "Kim loại phổ biến nhất vỏ Trái Đất. Nhẹ, dẫn điện tốt, bền nhờ lớp màng oxide Al₂O₃ bảo vệ.",
    14: "Á kim bán dẫn – nền tảng của chip máy tính và pin mặt trời. SiO₂ là thành phần chính của cát.",
    15: "Có dạng thù hình photpho trắng (rất độc, tự bốc cháy) và photpho đỏ (bền hơn, dùng làm diêm). Có trong DNA, ATP, xương.",
    16: "Chất rắn màu vàng. Dùng sản xuất sulfuric acid H₂SO₄ – hoá chất công nghiệp quan trọng bậc nhất.",
    17: "Khí màu vàng lục, độc. Dùng khử trùng nước, sản xuất PVC; ion Cl⁻ có trong muối ăn.",
    18: "Khí hiếm chiếm ~0,93% không khí; dùng làm khí bảo vệ khi hàn và trong bóng đèn sợi đốt.",
    19: "Kim loại kiềm, phản ứng với nước còn mạnh hơn sodium. Ion K⁺ cần cho dẫn truyền thần kinh; có trong phân kali.",
    20: "Kim loại kiềm thổ; Ca²⁺ có trong xương, răng, đá vôi (CaCO₃), thạch cao (CaSO₄).",
    22: "Kim loại nhẹ, rất bền, chống ăn mòn – dùng trong máy bay và khớp xương nhân tạo.",
    24: "Kim loại cứng nhất; mạ crom chống gỉ và tạo bề mặt sáng bóng. Cấu hình ngoại lệ [Ar]3d⁵4s¹.",
    25: "Dùng trong thép mangan siêu cứng; KMnO₄ (thuốc tím) là chất oxi hoá mạnh.",
    26: "Kim loại được sử dụng nhiều nhất (thép, gang). Fe²⁺ trong hemoglobin vận chuyển oxygen trong máu.",
    27: "Có trong vitamin B₁₂; dùng trong hợp kim siêu bền và pin.",
    28: "Dùng mạ kim loại, sản xuất thép không gỉ (inox) và pin Ni-MH.",
    29: "Dẫn điện rất tốt (chỉ sau bạc), dùng làm dây điện. Cấu hình ngoại lệ [Ar]3d¹⁰4s¹.",
    30: "Dùng mạ sắt chống gỉ (tôn kẽm), làm vỏ pin; vi chất cần thiết cho hệ miễn dịch.",
    35: "Một trong hai nguyên tố ở thể lỏng ở nhiệt độ phòng (cùng với thuỷ ngân); lỏng màu nâu đỏ, dễ bay hơi, độc.",
    47: "Kim loại dẫn điện và dẫn nhiệt tốt nhất; có tính sát khuẩn.",
    50: "Dùng làm hợp kim hàn và mạ hộp sắt tây; đồng thau là Cu–Zn, đồng thiếc (bronze) là Cu–Sn.",
    53: "Chất rắn màu tím đen, thăng hoa tạo hơi tím. Cần cho tuyến giáp – vì vậy muối ăn được bổ sung iodine.",
    55: "Kim loại có độ âm điện nhỏ nhất trong số các nguyên tố bền; đồng hồ nguyên tử caesium định nghĩa giây.",
    78: "Kim loại quý, rất trơ; làm chất xúc tác trong bộ chuyển đổi khí thải ô tô.",
    79: "Kim loại quý, rất trơ, dễ dát mỏng nhất; chỉ tan trong nước cường toan (HNO₃ + 3HCl).",
    80: "Kim loại duy nhất ở thể lỏng ở nhiệt độ phòng; hơi thuỷ ngân rất độc.",
    82: "Kim loại nặng, mềm; dùng trong ắc quy chì. Độc tích luỹ với hệ thần kinh.",
    86: "Khí hiếm phóng xạ, có thể tích tụ trong tầng hầm; là nguyên nhân gây ung thư phổi đứng thứ hai sau thuốc lá.",
    88: "Được Marie và Pierre Curie phát hiện năm 1898; phóng xạ mạnh.",
    92: "Đồng vị ²³⁵U phân hạch được – nhiên liệu của lò phản ứng hạt nhân.",
    94: "Nguyên tố nhân tạo, dùng trong vũ khí hạt nhân và pin nguyên tử cho tàu vũ trụ.",
    118: "Nguyên tố nặng nhất được biết đến (2006), chỉ tồn tại vài phần nghìn giây."
  };

  // Thứ tự điền phân lớp theo quy tắc Klechkowski (n + l)
  var ORDER = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s", "4d", "5p", "6s", "4f", "5d", "6p", "7s", "5f", "6d", "7p"];
  var CAP = { s: 2, p: 6, d: 10, f: 14 };
  // Ngoại lệ thực nghiệm: ghi đè số electron ở các phân lớp
  var EXC = {
    24: { "3d": 5, "4s": 1 }, 29: { "3d": 10, "4s": 1 },
    41: { "4d": 4, "5s": 1 }, 42: { "4d": 5, "5s": 1 }, 44: { "4d": 7, "5s": 1 }, 45: { "4d": 8, "5s": 1 },
    46: { "4d": 10, "5s": 0 }, 47: { "4d": 10, "5s": 1 },
    57: { "4f": 0, "5d": 1 }, 58: { "4f": 1, "5d": 1 }, 64: { "4f": 7, "5d": 1 },
    78: { "5d": 9, "6s": 1 }, 79: { "5d": 10, "6s": 1 },
    89: { "5f": 0, "6d": 1 }, 90: { "5f": 0, "6d": 2 }, 91: { "5f": 2, "6d": 1 }, 92: { "5f": 3, "6d": 1 },
    93: { "5f": 4, "6d": 1 }, 96: { "5f": 7, "6d": 1 }, 103: { "6d": 0, "7p": 1 }
  };
  var NOBLE = [[86, "Rn"], [54, "Xe"], [36, "Kr"], [18, "Ar"], [10, "Ne"], [2, "He"]];
  var SUP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  function sup(n) { return String(n).split("").map(function (d) { return SUP[d]; }).join(""); }

  /** Trả về mảng [{sub:"1s", n:1, l:"s", e:2}] theo thứ tự năng lượng (Aufbau) */
  function configFill(Z) {
    var left = Z, map = {}, i;
    for (i = 0; i < ORDER.length && left > 0; i++) {
      var s = ORDER[i], c = Math.min(CAP[s[1]], left);
      map[s] = c; left -= c;
    }
    var ex = EXC[Z];
    if (ex) for (var k in ex) map[k] = ex[k];
    var out = [];
    ORDER.forEach(function (s) { if (map[s]) out.push({ sub: s, n: +s[0], l: s[1], e: map[s] }); });
    return out;
  }

  function sortByShell(arr) {
    var L = { s: 0, p: 1, d: 2, f: 3 };
    return arr.slice().sort(function (a, b) { return a.n - b.n || L[a.l] - L[b.l]; });
  }

  /** Cấu hình đầy đủ, viết theo lớp (1s²2s²2p⁶...) */
  function configString(Z, opt) {
    opt = opt || {};
    var fill = configFill(Z);
    var core = "", coreZ = 0;
    if (opt.short) {
      for (var i = 0; i < NOBLE.length; i++) if (NOBLE[i][0] < Z) { coreZ = NOBLE[i][0]; core = "[" + NOBLE[i][1] + "]"; break; }
    }
    var coreSet = {};
    if (coreZ) configFill(coreZ).forEach(function (x) { coreSet[x.sub] = x.e; });
    var parts = (opt.energyOrder ? fill : sortByShell(fill)).filter(function (x) { return !(coreSet[x.sub] && coreSet[x.sub] === x.e); });
    return core + parts.map(function (x) { return x.sub + sup(x.e); }).join(" ");
  }

  /** Số electron trên từng lớp (cho mô hình Bohr) */
  function shells(Z) {
    var sh = [];
    configFill(Z).forEach(function (x) { sh[x.n - 1] = (sh[x.n - 1] || 0) + x.e; });
    for (var i = 0; i < sh.length; i++) sh[i] = sh[i] || 0;
    return sh;
  }

  var PSTART = [1, 3, 11, 19, 37, 55, 87];
  function position(Z) {
    var p = 0;
    for (var k = PSTART.length - 1; k >= 0; k--) if (Z >= PSTART[k]) { p = k + 1; break; }
    var i = Z - PSTART[p - 1], g = null, frow = null, fcol = null;
    if (p === 1) g = Z === 1 ? 1 : 18;
    else if (p <= 3) g = i < 2 ? i + 1 : i + 11;
    else if (p <= 5) g = i + 1;
    else {
      if (i < 2) g = i + 1;
      else if (i <= 16) { frow = p === 6 ? 1 : 2; fcol = i + 1; g = 3; }
      else g = i - 13;
    }
    return { period: p, group: g, frow: frow, fcol: fcol };
  }

  function block(Z) {
    var pos = position(Z);
    if (Z === 2 || pos.group <= 2) return "s";
    if (pos.frow) return "f";
    return pos.group >= 13 ? "p" : "d";
  }

  var ELEMENTS = RAW.map(function (line) {
    var a = line.split("|");
    var Z = +a[0];
    var massStr = a[4], radioactive = massStr[0] === "[";
    var pos = position(Z);
    return {
      Z: Z,
      sym: a[1],
      name: a[2],
      vn: a[3] || "",
      massStr: massStr.replace("[", "(").replace("]", ")"),
      mass: parseFloat(massStr.replace(/[\[\]]/g, "")),
      cat: a[5],
      en: a[6] ? +a[6] : null,
      radius: a[7] ? +a[7] : null,
      state: a[8],
      radioactive: radioactive || Z === 43 || Z === 61 || Z >= 84,
      period: pos.period,
      group: pos.group,
      frow: pos.frow,
      fcol: pos.fcol,
      note: NOTES[Z] || ""
    };
  });
  ELEMENTS.forEach(function (e) { e.block = block(e.Z); });

  var BY_SYM = {};
  ELEMENTS.forEach(function (e) { BY_SYM[e.sym] = e; });

  /** Số electron hoá trị (nhóm A) – dùng cho mô hình Lewis */
  function valence(Z) {
    var g = ELEMENTS[Z - 1].group;
    if (Z === 2) return 2;
    if (g === 1 || g === 2) return g;
    if (g >= 13 && g <= 18) return g - 10;
    return null;
  }

  function displayName(e) { return e.vn && !(Chem.isEN && Chem.isEN()) ? e.name + " (" + e.vn + ")" : e.name; }

  Chem.ELEMENTS = ELEMENTS;
  Chem.EL = BY_SYM;
  Chem.CATS = CATS;
  Chem.econf = { fill: configFill, str: configString, shells: shells, valence: valence, order: ORDER, sup: sup };
  Chem.elName = displayName;
})();
