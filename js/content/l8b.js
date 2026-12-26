/* LỘ TRÌNH NHẬP MÔN · LỚP 8B: câu hỏi mở, giả thuyết và ý tưởng đã bị thay thế về vũ trụ. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, X = k.X, P = k.P, ul = k.ul, box = k.box, L = k.L;
  k.hypo(8, [
    ["inf", "Khởi đầu", "The beginning", "l8b-1"], ["dar", "Phần tối & sự giãn nở", "The dark sector & expansion", "l8b-1"],
    ["sta", "Sao, lỗ đen & thiên hà", "Stars, black holes & galaxies", "l8b-2"], ["lif", "Hệ Mặt Trời & sự sống", "Solar System & life", "l8b-2"],
    ["big", "Toàn cục & số phận", "The whole & its fate", "l8b-3"], ["exo", "Vật thể trên giấy", "Objects on paper", "l8b-3"],
    ["his", "Ý tưởng đã bị thay thế", "Ideas that were replaced", "l8b-4"], ["cla", "Tuyên bố không đứng vững", "Claims that failed", "l8b-4"]
  ], [
    ["inf", "Lạm phát vũ trụ", "cosmic inflation", "vũ trụ phình cực nhanh trong khoảng 10⁻³² giây đầu; giải thích được nhiều thứ, chưa có bằng chứng quyết định", "h", "🎈"],
    ["inf", "Sóng hấp dẫn nguyên thuỷ", "primordial gravitational waves", "dấu vết mà nhiều mô hình lạm phát đoán; đang tìm trong bức xạ nền", "p", "🌊"],
    ["inf", "Trước Big Bang có gì?", "before the Big Bang", "có thể không có “trước”; có thể là một vũ trụ khác co lại", "q", "⏪"],
    ["inf", "Vì sao vật chất thắng phản vật chất?", "baryon asymmetry", "dư khoảng một phần tỉ; các hiệu ứng đã biết quá nhỏ để tạo ra", "q", "⚖️"],
    ["inf", "Lithium thiếu ba lần", "cosmological lithium problem", "helium và deuterium khớp Big Bang, lithium thì không; có thể sao đã phá bớt", "q", "Li"],
    ["inf", "Vũ trụ nảy lại", "bouncing cosmology", "co rồi giãn thay cho điểm khởi đầu", "h", "🏀"],
    ["inf", "Dây vũ trụ", "cosmic strings", "nếp gấp còn sót từ khi vũ trụ nguội; chưa thấy", "h", "🧵"],

    ["dar", "Vật chất tối là gì?", "nature of dark matter", "WIMP, axion, neutrino trơ, lỗ đen nguyên thuỷ…; danh sách đầy đủ ở lớp 1B", "q", "🌑"],
    ["dar", "Năng lượng tối là gì?", "nature of dark energy", "hằng số vũ trụ là lời giải đơn giản nhất, nhưng con số lệch dự đoán lượng tử tới khoảng 10¹²⁰ lần", "q", "🚀"],
    ["dar", "Năng lượng tối đang yếu đi?", "evolving dark energy", "bản đồ DESI 2024–2025 gợi ý như vậy; chưa đủ chắc để kết luận", "q", "📉"],
    ["dar", "Hai cách đo tốc độ giãn không khớp", "Hubble tension", "67 từ bức xạ nền, 73 từ sao và siêu tân tinh; lỗi đo hay vật lí mới?", "q", "📏"],
    ["dar", "Sửa luật hấp dẫn thay cho vật chất tối", "MOND, modified gravity", "hợp với đường cong quay, khó với cụm thiên hà và bức xạ nền", "h", "🍏"],
    ["dar", "Lỗ đen nguyên thuỷ", "primordial black holes", "sinh từ những giây đầu; có thể là một phần vật chất tối", "h", "⚫"],

    ["sta", "Những ngôi sao đầu tiên", "Population III stars", "chỉ có H và He; có vài ứng viên từ kính Webb, chưa xác nhận hẳn", "p", "⭐"],
    ["sta", "Lỗ đen siêu nặng lớn nhanh thế nào?", "supermassive black hole seeds", "đã nặng hàng triệu tới tỉ Mặt Trời khi vũ trụ chưa đầy 1 tỉ tuổi", "q", "🕳️"],
    ["sta", "Những chấm đỏ nhỏ", "little red dots", "kính Webb thấy hàng trăm vật thể đỏ, chặt từ thuở sớm; có thể là lỗ đen bọc trong khí", "q", "🔴"],
    ["sta", "Chớp vô tuyến nhanh", "fast radio bursts", "một phần đến từ sao từ (2020); nguồn của những chớp khác chưa rõ", "q", "📻"],
    ["sta", "Vì sao vành nhật hoa nóng hơn bề mặt?", "coronal heating problem", "hơn 1 triệu độ so với 5 500; sóng từ và các vụ bùng nhỏ là ứng viên", "q", "🌞"],
    ["sta", "Tia vũ trụ mạnh nhất đến từ đâu?", "ultra-high-energy cosmic rays", "một proton mang năng lượng như quả bóng tennis; nguồn chưa rõ", "q", "☄️"],
    ["sta", "Siêu tân tinh Ia nổ thế nào?", "Type Ia progenitors", "hai lùn trắng va nhau hay một lùn trắng ăn quá no; có thể cả hai", "q", "💥"],

    ["lif", "Hành tinh thứ chín", "Planet Nine", "quỹ đạo lạ của vài vật thể xa gợi ý; đài Vera Rubin đang tìm", "h", "9️⃣"],
    ["lif", "Từng có sự sống trên Sao Hoả?", "life on Mars", "đá Cheyava Falls có đốm giống dấu vết vi sinh (2024–2025); cần mang mẫu về mới biết", "q", "🔴"],
    ["lif", "Sự sống dưới băng Europa, Enceladus", "ocean worlds", "có nước, năng lượng và hoá chất; tàu Europa Clipper tới nơi năm 2030", "q", "🧊"],
    ["lif", "Phosphine trên Sao Kim", "phosphine on Venus", "báo cáo năm 2020 còn bị tranh luận", "q", "🟡"],
    ["lif", "Khí lạ ở K2-18 b", "K2-18 b", "tín hiệu dimethyl sulfide 2025 yếu; nhiều phân tích lại không thấy", "q", "🌊"],
    ["lif", "Mọi người đâu cả rồi?", "Fermi paradox", "thiên hà già và rộng mà im ắng; có hàng chục lời giải, chưa có bằng chứng", "q", "🛸"],
    ["lif", "Tín hiệu Wow!", "Wow! signal", "72 giây, năm 1977, không lặp lại; có thể do mây hydrogen", "q", "❗"],

    ["big", "Vũ trụ vô hạn hay hữu hạn?", "size and shape of the universe", "phần nhìn thấy phẳng tới khoảng 0,2 %; ngoài đó không đo được", "q", "♾️"],
    ["big", "Đa vũ trụ", "multiverse", "nếu lạm phát kéo dài mãi thì có thể có nhiều vũ trụ; khó hoặc không thể kiểm tra", "h", "🫧"],
    ["big", "Vì sao các hằng số vừa khéo?", "fine-tuning", "tình cờ, đa vũ trụ hay một luật sâu hơn", "q", "🎚️"],
    ["big", "Cái chết nhiệt", "heat death", "kịch bản hàng đầu: sao tắt, lỗ đen bay hơi, mọi thứ nguội dần", "h", "🥶"],
    ["big", "Vụ Xé Lớn", "Big Rip", "nếu năng lượng tối mạnh dần, tới cả nguyên tử cũng bị xé", "h", "🪚"],
    ["big", "Vụ Co Lớn", "Big Crunch", "nếu năng lượng tối yếu đi rồi đổi dấu", "h", "🤏"],
    ["big", "Chân không sụp đổ", "vacuum decay", "chân không của ta có thể chỉ gần bền; nếu có xảy ra thì còn rất lâu", "h", "🫨"],
    ["big", "Vũ trụ là hình chiếu", "holographic principle", "thông tin của một vùng nằm trên biên của nó; đúng trong vài mô hình toán học", "h", "🖼️"],
    ["big", "Ta sống trong mô phỏng?", "simulation hypothesis", "chưa có cách kiểm tra, gần triết học hơn khoa học", "i", "🎮"],

    ["exo", "Lỗ giun", "wormholes", "phương trình cho phép; muốn giữ mở cần năng lượng âm", "h", "🪱"],
    ["exo", "Lỗ trắng", "white holes", "lỗ đen chạy ngược thời gian; chưa thấy", "h", "⚪"],
    ["exo", "Động cơ bẻ cong không gian", "warp drive", "nghiệm của Alcubierre (1994); cần năng lượng khổng lồ, có thể cả năng lượng âm", "h", "🚀"],
    ["exo", "Bức xạ Hawking", "Hawking radiation", "lỗ đen bay hơi rất chậm; gần như ai cũng tin, chưa đo được", "p", "♨️"],
    ["exo", "Thông tin có mất trong lỗ đen?", "black hole information paradox", "tính toán gần đây nghiêng về “không mất”; cơ chế còn bàn", "q", "💾"],
    ["exo", "Bên trong lỗ đen có gì?", "singularity", "điểm vô hạn có lẽ là dấu hiệu lí thuyết hết hiệu lực", "q", "❓"],
    ["exo", "Quả cầu Dyson", "Dyson sphere", "công trình bọc quanh sao; đã tìm, chưa thấy", "h", "🔆"],

    ["his", "Trái Đất ở trung tâm", "geocentrism", "Ptolemy thêm vòng tròn lồng vòng tròn; Copernicus, Kepler và Galileo thay bằng Mặt Trời", "x", "🌍"],
    ["his", "Vũ trụ đứng yên", "static universe", "Einstein từng thêm hằng số để giữ nó yên; thiên hà rời xa đã bác bỏ", "x", "🧍"],
    ["his", "Trạng thái dừng", "steady state theory", "vật chất sinh ra đều đặn mãi mãi; bức xạ nền bác bỏ", "x", "⏸️"],
    ["his", "Ánh sáng mệt mỏi", "tired light", "ánh sáng mất năng lượng dọc đường; siêu tân tinh xa diễn ra chậm lại đã bác bỏ", "x", "🥱"],
    ["his", "Ngân Hà là cả vũ trụ", "the Great Debate", "Hubble đo khoảng cách tới Tiên Nữ và khép lại tranh luận (1924)", "x", "🌀"],
    ["his", "Hành tinh Vulcan", "planet Vulcan", "đặt ra để giải thích quỹ đạo Sao Thuỷ; tương đối rộng giải thích xong năm 1915", "x", "🌋"],
    ["his", "Kênh đào trên Sao Hoả", "Martian canals", "Lowell vẽ; hoá ra là ảo giác của mắt", "x", "🏜️"],
    ["his", "Mặt Trời là khối than cháy", "chemical Sun", "chỉ đủ cho vài nghìn năm; nhiệt hạch mới đủ", "x", "🔥"],

    ["cla", "Chiêm tinh", "astrology", "thử nghiệm mù không hơn đoán mò", "n", "♈"],
    ["cla", "Apollo dàn dựng", "Moon landing hoax", "382 kg đá, gương laser vẫn dùng, ảnh vệ tinh chụp rõ dấu vết", "n", "🎬"],
    ["cla", "Khuôn mặt trên Sao Hoả", "Face on Mars", "ảnh rõ hơn cho thấy một ngọn đồi", "n", "🗿"],
    ["cla", "Hành tinh Nibiru sắp đâm", "Nibiru", "nếu có, ai cũng đã nhìn thấy bằng mắt thường", "n", "💢"],
    ["cla", "Trăng tròn làm người ta điên", "lunar effect", "các tổng quan lớn không thấy liên hệ", "n", "🌕"],
    ["cla", "ʻOumuamua là tàu vũ trụ", "ʻOumuamua as a probe", "vật thể liên sao thật (2017); mọi số đo giải thích được bằng cách tự nhiên", "n", "🛰️"]
  ]);
  var H = function (g, c) { return k.H(8, g, c); };

  Chem.chapter({
    id: "l8b", icon: "🔭", title: "Lớp 8B · Vũ trụ: câu hỏi mở & giả thuyết",
    desc: "Lạm phát, năng lượng tối, hai con số giãn nở không khớp, sự sống ngoài Trái Đất, đa vũ trụ, số phận vũ trụ, lỗ giun và những ý tưởng đã sụp đổ.",
    lessons: [
L("Câu hỏi mở I: khởi đầu & phần tối", "PT", 12, "Ta biết khá rõ vũ trụ từ một phần triệu triệu giây trở đi. Phần trước đó thì vẫn là giấy nháp.", `
${moi(["<b>Lạm phát</b> (inflation): giả thuyết vũ trụ phình cực nhanh trong khoảnh khắc đầu tiên.", "<b>Độ căng Hubble</b> (Hubble tension): hai cách đo tốc độ giãn nở cho hai con số khác nhau."])}
<h2>1. Khởi đầu</h2>
${F("t8_inf", 138, "Trước lạm phát, vùng ta thấy nhỏ tới mức kịp đều nhiệt. Phình ra rồi, nó phẳng và đều khắp nơi, đúng như quan sát.", g => { const K = g.K; return [g.ar(36, 112, 36, 8), g.ar(36, 112, 330, 112), g.pa("M40 106L88 98L106 26Q200 18 322 12", 0, K.R, 3), g.bx(88, 10, 18, 102, "", { f: K.Y, o: .25, s: "none", r: 0 }), g.t(97, 128, "lạm phát", { b: 1, c: K.Y, z: 11.5 }), g.t(212, 46, "giãn nở thường", { b: 1 }), g.t(44, 20, "kích\nthước", { a: "s", b: 1, z: 11 }), g.t(328, 128, "thời gian", { a: "e", b: 1, z: 11.5 })]; })}
${H("inf")}
<h2>2. Phần tối</h2>
${F("t8_ht", 138, "Hai nhóm phép đo, hai con số, sai số không chạm nhau. Đơn vị: km/s mỗi megaparsec.", g => { const K = g.K, x = v => 40 + (v - 64) * 23; return [g.ln(30, 104, 326, 104, K.M, 1.6), [65, 67, 69, 71, 73, 75].map(v => [g.ln(x(v), 100, x(v), 108, K.M, 1.4), g.t(x(v), 122, String(v), { z: 11.5 })]), g.ln(x(66.9), 40, x(67.9), 40, K.A, 8), g.ci(x(67.4), 40, 7, K.A), g.t(x(67.4), 22, "bức xạ nền: 67,4", { b: 1, z: 11.5, c: K.A }), g.ln(x(72), 78, x(74), 78, K.R, 8), g.ci(x(73), 78, 7, K.R), g.t(x(72.6), 60, "sao và siêu tân tinh: 73", { b: 1, z: 11.5, c: K.R })]; })}
${H("dar")}`,
["Lạm phát giải thích nhiều điều nhưng chưa có bằng chứng quyết định.", "Hai cách đo tốc độ giãn nở đang lệch nhau: 67 và 73.", "Bản chất của 95 % vũ trụ vẫn chưa biết."],
[["Lạm phát vũ trụ là:", ["giá cả tăng", "giả thuyết vũ trụ phình cực nhanh lúc đầu", "sao phồng to", "thiên hà va nhau"], 1, "Trong khoảng 10⁻³² giây."], ["“Độ căng Hubble” nghĩa là:", ["kính Hubble bị căng", "hai cách đo tốc độ giãn cho kết quả khác nhau", "vũ trụ sắp rách", "Hubble cãi nhau với Einstein"], 1, "67 và 73 km/s mỗi megaparsec."], ["MOND đề xuất:", ["thêm hạt mới", "sửa luật hấp dẫn ở gia tốc rất nhỏ", "bỏ Big Bang", "thêm hành tinh"], 1, "Nó gặp khó với cụm thiên hà."], ["Đã chứng minh được năng lượng tối đang yếu đi.", false, "Mới có gợi ý từ DESI, cần thêm dữ liệu."]]),

L("Câu hỏi mở II: sao, lỗ đen & sự sống ngoài kia", "NM", 12, "Trong Ngân Hà có lẽ có hàng tỉ hành tinh đá. Vậy mà điện thoại vẫn chưa reo.", `
<h2>1. Sao, lỗ đen & thiên hà</h2>
${F("t8_seed", 130, "Lỗ đen siêu nặng xuất hiện quá sớm. Mầm nhẹ thì phải ăn rất nhanh; mầm nặng thì cần điều kiện hiếm.", g => { const K = g.K; return [g.t(8, 32, "mầm nhẹ", { a: "s", b: 1, z: 11.5 }), g.ci(84, 28, 4, K.T), g.ar(94, 28, 246, 28, K.R, 2.4), g.t(168, 20, "ăn không ngừng?", { b: 1, z: 11.5, c: K.R }), g.t(8, 84, "mầm nặng", { a: "s", b: 1, z: 11.5 }), g.ci(90, 80, 12, K.T), g.ar(108, 80, 246, 70, K.G, 2.4), g.t(172, 96, "mây khí sập thẳng?", { b: 1, z: 11.5, c: K.G }), g.ci(284, 52, 27, "#000", K.Y, 3), g.t(284, 100, "tỉ Mặt Trời", { b: 1, z: 11.5 }), g.t(284, 116, "khi mới 700 triệu tuổi", { z: 10, c: K.M })]; })}
${H("sta")}
<h2>2. Hệ Mặt Trời & sự sống</h2>
${F("t8_fermi", 132, "Vài lời giải cho nghịch lí Fermi. Chưa lời giải nào có bằng chứng.", g => { const K = g.K; return [["🌱", "sự sống\nhiếm"], ["🧠", "trí tuệ\nhiếm"], ["💣", "tự diệt\nsớm"], ["📏", "quá xa\nnhau"], ["🙉", "ta chưa\nnghe đủ"]].map((a, i) => { const x = 36 + i * 67; return [g.bx(x - 30, 12, 60, 92, "", { s: K.L, r: 10 }), g.em(x, 50, a[0], 28), g.t(x, 76, a[1], { b: 1, z: 11.5 })]; }).concat(g.t(170, 126, "mới nghe được một phần rất nhỏ bầu trời", { z: 11.5, c: K.M })); })}
${H("lif")}`,
["Lỗ đen siêu nặng xuất hiện sớm hơn ta giải thích được.", "Chưa có bằng chứng xác nhận sự sống ngoài Trái Đất.", "Nghịch lí Fermi có nhiều lời giải nhưng chưa có dữ liệu để chọn."],
[["Nghịch lí Fermi hỏi:", ["vì sao trời tối", "nếu vũ trụ nhiều hành tinh thế, mọi người đâu cả?", "vì sao sao sáng", "Fermi sinh năm nào"], 1, "Enrico Fermi hỏi trong bữa trưa năm 1950."], ["Đốm đá Cheyava Falls trên Sao Hoả:", ["chứng minh có sự sống", "là dấu hiệu đáng chú ý, cần mẫu về Trái Đất", "là giả", "là nước"], 1, "Tàu Perseverance tìm thấy năm 2024."], ["Một phần chớp vô tuyến nhanh đến từ:", ["lò vi sóng", "sao từ", "Mặt Trăng", "sét"], 1, "Bắt quả tang năm 2020 trong Ngân Hà."], ["Tàu Europa Clipper sẽ tìm trực tiếp cá dưới băng.", false, "Nó kiểm tra xem nơi đó có ở được không, bằng cách bay ngang nhiều lần."]]),

L("Câu hỏi mở III: toàn cục, số phận & vật thể trên giấy", "PT", 12, "Câu hỏi lớn nhất: chuyện này kết thúc ra sao? Tin tốt là bạn còn ít nhất vài nghìn tỉ năm để đọc hết bài.", `
<h2>1. Toàn cục & số phận</h2>
${F("t8_fate", 152, "Ba số phận tuỳ năng lượng tối. Dữ liệu hiện nay hợp nhất với đường giữa.", g => { const K = g.K; return [g.ar(36, 122, 36, 8), g.ar(36, 122, 330, 122), g.cv(x => 112 - (x - 40) * .42, 40, 142, K.T, 3), g.pa("M142 69Q216 40 238 10", 0, K.R, 2.6), g.pa("M142 69Q230 36 322 26", 0, K.A, 2.6), g.pa("M142 69Q214 46 250 74T286 120", 0, K.G, 2.6), g.ci(142, 69, 5, K.Y), g.t(130, 60, "nay", { b: 1, a: "e", z: 11.5 }), g.t(192, 22, "Xé Lớn", { b: 1, z: 11.5, c: K.R }), g.t(302, 46, "nguội dần", { b: 1, z: 11.5, c: K.A }), g.t(302, 92, "Co Lớn", { b: 1, z: 11.5, c: K.G }), g.t(44, 18, "kích thước", { a: "s", b: 1, z: 11 }), g.t(328, 140, "thời gian", { a: "e", b: 1, z: 11.5 })]; })}
${H("big")}
<h2>2. Vật thể trên giấy</h2>
${F("t8_worm", 118, "Lỗ giun: đường tắt nối hai vùng không gian. Toán học cho phép, tự nhiên thì chưa thấy.", g => { const K = g.K; return [g.pa("M20 22H270Q322 22 322 56T270 90H20", 0, K.A, 2.4), g.pa("M96 22Q112 56 96 90M150 22Q134 56 150 90", 0, K.R, 2.6), g.ci(123, 22, 4, K.Y), g.ci(123, 90, 4, K.Y), g.ar(123, 32, 123, 80, K.R, 2.2, 1), g.t(178, 60, "đường tắt", { b: 1, c: K.R, a: "s", z: 11.5 }), g.t(240, 112, "đường thường: rất xa", { b: 1, c: K.A, z: 11.5 })]; })}
${H("exo")}`,
["Kịch bản hàng đầu cho tương lai xa là nguội dần.", "Đa vũ trụ và mô phỏng rất khó hoặc không thể kiểm tra.", "Bức xạ Hawking được tin rộng rãi nhưng chưa đo được."],
[["Kịch bản số phận hợp dữ liệu hiện nay nhất là:", ["Vụ Co Lớn", "nguội dần (cái chết nhiệt)", "Vụ Xé Lớn", "nổ tung"], 1, "Nếu năng lượng tối là hằng số."], ["Lỗ giun:", ["đã chụp được ảnh", "được phương trình cho phép, chưa ai thấy", "là lỗ do giun đào", "bị cấm bởi mọi lí thuyết"], 1, "Giữ mở cần năng lượng âm."], ["Bức xạ Hawking làm lỗ đen:", ["to ra", "bay hơi rất chậm", "đổi màu", "quay nhanh"], 1, "Lỗ đen cỡ Mặt Trời cần khoảng 10⁶⁷ năm."], ["Đa vũ trụ đã được chứng minh.", false, "Chưa, và có thể không bao giờ kiểm tra được."]]),

L("Ý tưởng đã bị thay thế, tuyên bố sụp đổ & bộ tra cứu lớp 8B", "NM", 10, "Mỗi lần loài người tưởng mình ở trung tâm, một chiếc kính thiên văn lại lịch sự chỉ ra điều ngược lại.", `
<h2>1. Ý tưởng lịch sử</h2>
${F("t8_geo", 158, "Ptolemy cần vòng tròn trên vòng tròn để giải thích hành tinh đi lùi. Đặt Mặt Trời vào giữa, mọi thứ gọn lại.", g => { const K = g.K; return [g.ci(84, 70, 52, "none", K.L, 1.6), B.globe(g, 84, 70, 9), [0, 1, 2, 3, 4, 5].map(i => { const a = i * 1.047; return g.ci(84 + 52 * Math.cos(a), 70 + 52 * Math.sin(a), 13, "none", K.R, 1.2); }), g.ci(84 + 52 + 13, 70, 4, "#e8590c"), g.t(84, 146, "Trái Đất ở giữa", { b: 1 }), g.ci(254, 70, 11, K.Y), [24, 38, 52].map(r => g.ci(254, 70, r, "none", K.L, 1.6)), g.ci(254 + 24, 70, 3.4, "#adb5bd"), B.globe(g, 254 - 27, 70 - 27, 5), g.ci(254 + 36, 70 + 37, 4, "#e8590c"), g.t(254, 146, "Mặt Trời ở giữa", { b: 1 })]; })}
${H("his")}
<h2>2. Tuyên bố không đứng vững</h2>
${H("cla")}
<h2>3. Tra cứu mọi mục của lớp 8B</h2>
${w("hypo", { set: 8 }, "Gõ từ khoá, hoặc lọc theo nhóm và mức độ chắc chắn.")}
${k.badges(8)}
<h2>4. Bạn đã đi hết tám lớp</h2>
<p>Từ quark tới vũ trụ: bạn vừa đi qua hơn bốn mươi bậc mười. Ở mỗi lớp, phần đã biết nằm trên, phần chưa biết nằm dưới. Phần dưới vẫn còn chỗ trống cho người tiếp theo.</p>
${w("roadmap", { at: 8 })}
<p><a href="#/lesson/hatcoban-1">Quay lại lớp 1 ›</a> · <a href="#/lesson/chat-1">Học chương trình hoá học đầy đủ ›</a></p>`,
["Trái Đất, Mặt Trời và Ngân Hà đều không ở trung tâm vũ trụ.", "Bức xạ nền bác bỏ thuyết trạng thái dừng.", "Tuyên bố phi thường cần bằng chứng phi thường."],
[["Điều gì bác bỏ thuyết trạng thái dừng?", ["bức xạ nền vũ trụ", "nhật thực", "sao chổi", "vết đen"], 0, "Penzias và Wilson, 1964."], ["Hành tinh Vulcan được nghĩ ra để giải thích:", ["quỹ đạo Sao Thuỷ", "Sao Hoả đỏ", "thuỷ triều", "sao băng"], 0, "Einstein giải thích được mà không cần nó."], ["Hubble chứng minh Tiên Nữ là thiên hà riêng nhờ:", ["sao Cepheid", "la bàn", "tia X", "đi tới đó"], 0, "Quy luật của Henrietta Leavitt."], ["Cung hoàng đạo dự đoán được tính cách.", false, "Thử nghiệm mù không hơn đoán mò."]])
    ]
  });
})();
