/* LỘ TRÌNH NHẬP MÔN · LỚP 7B: câu hỏi mở, giả thuyết và ý tưởng đã bị thay thế về Trái Đất. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, X = k.X, P = k.P, ul = k.ul, box = k.box, L = k.L;
  k.hypo(7, [
    ["beg", "Thuở ban đầu", "The early Earth", "l7b-1"], ["dee", "Dưới sâu", "The deep Earth", "l7b-1"],
    ["sky", "Trên trời", "Sky & weather", "l7b-2"], ["cli", "Khí hậu & tương lai", "Climate & the future", "l7b-2"],
    ["his", "Ý tưởng đã bị thay thế", "Ideas that were replaced", "l7b-3"], ["cla", "Tuyên bố không đứng vững", "Claims that failed", "l7b-3"]
  ], [
    ["beg", "Nước trên Trái Đất đến từ đâu?", "origin of Earth's water", "từ đá ban đầu, tiểu hành tinh hay sao chổi; tỉ lệ từng nguồn còn bàn", "q", "💧"],
    ["beg", "Mặt Trăng sinh ra chính xác thế nào?", "details of the giant impact", "vì sao đồng vị hai bên giống nhau đến vậy vẫn cần giải thích", "q", "🌕"],
    ["beg", "Mảng kiến tạo bắt đầu từ khi nào?", "onset of plate tectonics", "các ước tính trải từ hơn 4 tỉ tới dưới 1 tỉ năm trước", "q", "🧩"],
    ["beg", "Nghịch lí Mặt Trời non mờ", "faint young Sun paradox", "Mặt Trời lúc đầu yếu hơn 25–30 % mà biển không đóng băng; khí nhà kính là lời giải hàng đầu", "q", "🌤️"],
    ["beg", "Trận mưa thiên thạch muộn", "Late Heavy Bombardment", "đỉnh va chạm 3,9 tỉ năm trước có thể chỉ là ảo giác do mẫu đá", "q", "☄️"],
    ["beg", "Vì sao oxygen tăng muộn thế?", "timing of the Great Oxidation", "vi khuẩn lam có thể đã có trước đó hàng trăm triệu năm", "q", "🫧"],

    ["dee", "Hai khối khổng lồ đáy lớp phủ là gì?", "large low-velocity provinces", "to bằng lục địa, nằm dưới châu Phi và Thái Bình Dương; có thể là mảnh của hành tinh Theia", "q", "🫀"],
    ["dee", "Lõi trong có một lõi nhỏ hơn?", "innermost inner core", "sóng động đất đi khác hướng ở khoảng 650 km trong cùng", "q", "🎯"],
    ["dee", "Lõi trong quay chậm lại?", "inner core rotation changes", "dữ liệu 2023–2024 gợi ý nó đổi nhịp; cách giải thích còn tranh luận", "q", "🔄"],
    ["dee", "Trong lõi ngoài sắt còn gì?", "light elements in the core", "thiếu khoảng 5–10 % khối lượng riêng: silicon, oxygen, sulfur, hydrogen hay carbon?", "q", "❓"],
    ["dee", "Động đất ở độ sâu 700 km", "deep-focus earthquakes", "đá ở đó phải mềm, không gãy được; có lẽ do olivine đổi cấu trúc", "q", "📉"],
    ["dee", "Điểm nóng Hawaii từ đâu lên?", "mantle plumes", "cột đá nóng từ đáy lớp phủ: có nhiều bằng chứng, chưa trọn", "h", "🌺"],
    ["dee", "Đoán trước động đất", "earthquake prediction", "biết nơi và xác suất; ngày giờ thì chưa, có thể không bao giờ", "q", "📆"],
    ["dee", "Đảo cực từ tiếp theo", "next geomagnetic reversal", "chưa có dấu hiệu chắc chắn; mỗi lần đảo mất hàng nghìn năm", "q", "🧲"],
    ["dee", "Sự sống sâu dưới lòng đất tới đâu?", "deep biosphere", "vi khuẩn đã thấy ở độ sâu vài km; tổng khối lượng còn chưa chắc", "q", "🦠"],
    ["dee", "Mỏ hydrogen tự nhiên", "natural hydrogen", "có thật; nhiều tới mức khai thác lớn hay không thì chưa biết", "h", "H₂"],

    ["sky", "Sét bắt đầu thế nào?", "lightning initiation", "điện trường đo trong mây yếu hơn mức cần khoảng 10 lần; có thể nhờ tia vũ trụ hoặc hạt băng", "q", "⚡"],
    ["sky", "Sét hòn", "ball lightning", "nhiều người kể lại, rất ít số đo; chưa có lời giải", "q", "🔮"],
    ["sky", "Mây ảnh hưởng khí hậu ra sao?", "cloud feedback", "phần lớn là làm nóng thêm; đây là nguồn sai số lớn nhất của các mô hình", "q", "☁️"],
    ["sky", "Vì sao băng tích điện khi va nhau?", "cloud electrification", "hướng tích điện đổi theo nhiệt độ; cơ chế chưa trọn", "q", "❄️"],
    ["sky", "Mưa động vật", "raining animals", "lốc cuốn cá, ếch lên rồi thả xuống là lời giải hợp lí, ít khi được quan sát trọn vẹn", "h", "🐟"],
    ["sky", "Ánh sáng trước động đất", "earthquake lights", "có ảnh và lời kể; nguyên nhân chưa rõ", "q", "💡"],

    ["cli", "CO₂ gấp đôi thì nóng thêm bao nhiêu?", "climate sensitivity", "khả năng cao 2,5–4 °C, tốt nhất là 3 °C (IPCC 2021)", "q", "🌡️"],
    ["cli", "Dòng Đại Tây Dương có sụp không?", "AMOC collapse", "có thể yếu đi trong thế kỉ này; có sụp hẳn không thì chưa chắc", "q", "🌊"],
    ["cli", "Điểm tới hạn của các dải băng", "ice-sheet tipping points", "Greenland và Tây Nam Cực có ngưỡng; chưa biết chính xác ở đâu", "q", "🧊"],
    ["cli", "Vì sao chu kì băng hà đổi nhịp?", "Mid-Pleistocene transition", "khoảng 1 triệu năm trước, từ 41 000 sang 100 000 năm", "q", "⏲️"],
    ["cli", "Che nắng nhân tạo", "solar geoengineering", "phun hạt lên tầng bình lưu làm mát được; tác dụng phụ còn lớn và chưa rõ", "p", "🌂"],
    ["cli", "Hút CO₂ khỏi không khí", "direct air capture", "làm được, còn đắt và quy mô rất nhỏ", "p", "🌀"],
    ["cli", "Siêu lục địa tương lai", "Pangaea Proxima, Amasia", "khoảng 200–300 triệu năm nữa; có vài kịch bản", "h", "🗺️"],
    ["cli", "Ta đang ở kỉ Nhân sinh?", "Anthropocene", "dấu vết con người có thật; đề xuất tên gọi chính thức bị bác năm 2024", "i", "🏙️"],

    ["his", "Trái Đất phẳng", "flat Earth", "người Hi Lạp đã biết nó tròn; Eratosthenes đo chu vi khoảng năm 240 trước Công nguyên", "x", "🫓"],
    ["his", "Trái Đất rỗng", "hollow Earth", "Halley từng đề xuất năm 1692; sóng động đất bác bỏ", "x", "🕳️"],
    ["his", "Trái Đất 6 000 tuổi", "young Earth", "tính từ kinh sách; phóng xạ cho 4,54 tỉ năm", "x", "📜"],
    ["his", "Kelvin: 20–100 triệu năm", "Kelvin's cooling age", "tính từ tốc độ nguội, chưa biết phóng xạ và đối lưu", "x", "🕯️"],
    ["his", "Mọi đá kết tủa từ biển cổ", "Neptunism", "thua thuyết của Hutton: đá cũng sinh ra từ nóng chảy", "x", "🌊"],
    ["his", "Lục địa đứng yên, núi do vỏ co lại", "contracting Earth", "thay bằng kiến tạo mảng những năm 1960", "x", "🍎"],
    ["his", "Lục địa chìm Lemuria, Mu", "lost continents", "từng được dựng lên để giải thích hoá thạch; mảng trôi giải thích tốt hơn", "x", "🏝️"],

    ["cla", "Tam giác Bermuda", "Bermuda Triangle", "số tai nạn không cao hơn vùng biển khác có cùng lượng tàu", "n", "🔺"],
    ["cla", "Vệt khói máy bay là chất độc", "chemtrails", "là hơi nước đóng băng, giống hơi thở mùa đông", "n", "✈️"],
    ["cla", "Động vật báo trước động đất", "animal prediction", "chưa có thử nghiệm nào cho kết quả lặp lại được", "n", "🐕"],
    ["cla", "Trái Đất đang phồng to", "expanding Earth", "GPS đo được bán kính không đổi trong phạm vi dưới một milimet mỗi năm", "n", "🎈"],
    ["cla", "Ấm lên do Mặt Trời", "solar warming claim", "từ năm 1980 độ sáng Mặt Trời không tăng, tầng bình lưu lại lạnh đi", "n", "☀️"],
    ["cla", "Que dò nước ngầm", "dowsing", "không hơn đoán ngẫu nhiên khi thử có kiểm soát", "n", "🪄"]
  ]);
  var H = function (g, c) { return k.H(7, g, c); };

  Chem.chapter({
    id: "l7b", icon: "🔭", title: "Lớp 7B · Trái Đất: câu hỏi mở & giả thuyết",
    desc: "Nước từ đâu tới, hai khối khổng lồ dưới lớp phủ, sét hòn, độ nhạy khí hậu, Trái Đất rỗng và tam giác Bermuda.",
    lessons: [
L("Câu hỏi mở I: thuở ban đầu & dưới sâu", "PT", 11, "Ta có ảnh chụp thiên hà cách mười ba tỉ năm ánh sáng, nhưng chưa ai thấy đá lớp phủ ở đúng chỗ của nó.", `
${moi(["<b>Lớp phủ dưới</b> (lower mantle): từ 660 tới 2 890 km.", "<b>Theia</b>: tên đặt cho thiên thể được cho là đã va vào Trái Đất non."])}
<h2>1. Thuở ban đầu</h2>
${F("j7_water", 148, "Tỉ lệ deuterium trong nước là dấu vân tay. Một số thiên thạch và vài sao chổi khớp với biển, nhiều sao chổi khác thì không.", g => { const K = g.K, bar = (x, h, e, t, c) => [g.bx(x - 20, 92 - h, 40, h, "", { f: c, s: "none", r: 3, o: .85 }), g.em(x, 84 - h, e, 22), g.t(x, 110, t, { b: 1, z: 11.5 })]; return [g.ln(20, 92, 320, 92, K.M, 1.6), g.ln(20, 72, 320, 72, K.A, 1.6, 1), bar(60, 20, "🌊", "biển", "#1c7ed6"), bar(134, 19, "🪨", "thiên thạch\ncarbon", "#8d6e4f"), bar(208, 64, "☄️", "sao chổi\n67P", "#868e96"), bar(282, 21, "💫", "sao chổi\n103P", "#22b8cf"), g.t(170, 142, "tỉ lệ deuterium so với hydrogen thường", { z: 11, c: K.M })]; })}
${H("beg")}
<h2>2. Dưới sâu</h2>
${F("j7_blob", 158, "Hai khối đá lạ to bằng lục địa nằm sát lõi, cao tới cả nghìn kilomet. Sóng động đất đi qua chúng chậm hẳn lại.", g => { const K = g.K; return [B.cut(g, 104, 78, 70), g.pa("M66 66Q44 52 52 84Q58 104 72 98Q64 80 66 66Z", "#5f3dc4", 0, 0, 0, .9), g.pa("M142 66Q164 48 158 84Q152 106 136 98Q144 80 142 66Z", "#5f3dc4", 0, 0, 0, .9), g.ln(160, 74, 204, 50, K.M, 1.4), g.t(208, 46, "khối dưới\nThái Bình Dương", { a: "s", b: 1, z: 11.5 }), g.ln(56, 92, 204, 108, K.M, 1.4), g.t(208, 106, "khối dưới\nchâu Phi", { a: "s", b: 1, z: 11.5 }), g.t(208, 140, "mảnh của Theia?", { a: "s", z: 11.5, c: K.R, b: 1 })]; })}
${H("dee")}`,
["Nguồn gốc nước của Trái Đất vẫn đang được cân đo bằng deuterium.", "Hai khối khổng lồ ở đáy lớp phủ có thật; bản chất thì chưa rõ.", "Chưa ai đoán trước được ngày giờ động đất."],
[["Người ta so nguồn gốc nước bằng:", ["màu nước", "tỉ lệ deuterium", "nhiệt độ", "độ mặn"], 1, "Hydrogen nặng so với hydrogen thường."], ["Hai khối lạ ở đáy lớp phủ được phát hiện nhờ:", ["khoan", "sóng động đất đi chậm lại", "vệ tinh chụp ảnh", "từ trường"], 1, "Như siêu âm cho Trái Đất."], ["Mặt Trời thời Trái Đất non:", ["mờ hơn nay 25–30 %", "sáng gấp đôi", "chưa có", "giống hệt"], 0, "Vì sao biển không đóng băng là một nghịch lí."], ["Đã xác định chắc chắn thời điểm mảng kiến tạo bắt đầu.", false, "Các ước tính cách nhau hơn 3 tỉ năm."]]),

L("Câu hỏi mở II: bầu trời, khí hậu & tương lai", "NM", 11, "Franklin thả diều từ năm 1752. Gần ba trăm năm sau, ta vẫn chưa chắc tia sét bắt đầu ra sao.", `
<h2>1. Trên trời</h2>
${F("j7_spark", 124, "Điện trường đo được trong mây chỉ khoảng một phần mười mức cần để xé không khí. Cái gì đã châm ngòi?", g => { const K = g.K; return [g.bx(96, 14, 230, 24, "", { f: K.L, s: K.M, r: 4 }), g.bx(96, 14, 230, 24, "", { f: K.R, o: .22, s: "none", r: 4 }), g.t(211, 31, "cần: 3 triệu V mỗi mét", { b: 1, z: 12 }), g.bx(96, 52, 24, 24, "", { f: K.A, s: K.A, r: 4 }), g.t(128, 69, "đo được: ~ 0,3 triệu", { a: "s", b: 1, z: 12 }), g.em(46, 56, "🌩️", 44), g.t(170, 106, "tia vũ trụ? hạt băng nhọn? cả hai?", { b: 1, c: K.R })]; })}
${H("sky")}
<h2>2. Khí hậu và tương lai xa</h2>
${F("j7_sens", 132, "CO₂ gấp đôi: khoảng 3 °C. Việc Trái Đất ấm lên thì chắc chắn, còn mạnh tới đâu thì có dải.", g => { const K = g.K, x = v => 20 + v * 50, c = px => { const v = (px - 20) / 50; return 100 - 70 * Math.exp(-Math.pow((v - 3) / (v < 3 ? .62 : .95), 2)); }; return [g.bx(x(2.5), 24, x(4) - x(2.5), 76, "", { f: K.A, o: .14, s: "none", r: 0 }), g.ln(20, 100, 326, 100, K.M, 1.6), g.cv(c, 20 + 50 * .6, x(5.8), K.A, 2.6), [1, 2, 3, 4, 5].map(v => g.t(x(v), 116, v + " °C", { z: 11.5, b: v === 3 })), g.t(x(3.25), 16, "khả năng cao: 2,5–4 °C", { b: 1, z: 11.5 }), g.t(170, 130, "đồ thị minh hoạ hình dạng, không phải số liệu gốc", { z: 10.5, c: K.M })]; })}
${H("cli")}`,
["Cách tia sét khởi đầu vẫn chưa rõ.", "CO₂ gấp đôi làm Trái Đất ấm thêm khoảng 2,5–4 °C, khả năng cao nhất 3 °C.", "Mây là nguồn không chắc chắn lớn nhất của mô hình khí hậu."],
[["Vì sao sự khởi đầu của sét là bí ẩn?", ["mây không có điện", "điện trường đo được yếu hơn mức cần", "sét không có thật", "vì trời mưa"], 1, "Khoảng 10 lần."], ["“Độ nhạy khí hậu” là:", ["cảm giác của bạn khi nóng", "mức ấm lên khi CO₂ gấp đôi", "số cơn bão", "độ ẩm"], 1, "Tốt nhất hiện nay: 3 °C."], ["Nguồn sai số lớn nhất của mô hình khí hậu là:", ["mây", "núi", "cá", "Mặt Trăng"], 0, "Mây vừa che nắng vừa giữ nhiệt."], ["Còn điều chưa chắc nghĩa là không biết gì về biến đổi khí hậu.", false, "Hướng và nguyên nhân đã rõ; độ mạnh có dải sai số."]]),

L("Ý tưởng đã bị thay thế, tuyên bố sụp đổ & bộ tra cứu lớp 7B", "NM", 9, "Hơn 2 200 năm trước, một người thủ thư đo được chu vi Trái Đất bằng một cái que, một cái giếng và một phép nhân.", `
<h2>1. Ý tưởng lịch sử</h2>
${F("j7_erat", 140, "Eratosthenes: cùng buổi trưa, ở Syene cọc không có bóng, ở Alexandria bóng lệch 7,2°. Tức là 1/50 vòng tròn.", g => { const K = g.K; return [g.pa("M10 122Q170 60 330 122", 0, "#8d6e4f", 5), g.ln(114, 97, 105, 62, K.T, 3.4), g.ln(226, 97, 226, 62, K.T, 3.4), [96, 114, 226].map(x => g.ar(x, 8, x, 52, K.Y, 2)), g.pa("M105 62V98", 0, K.R, 1.6, 1), g.t(92, 84, "7,2°", { b: 1, c: K.R, a: "e" }), g.t(98, 118, "Alexandria", { b: 1, z: 11.5 }), g.t(236, 118, "Syene", { b: 1, z: 11.5 }), g.t(170, 138, "800 km × 50 = 40 000 km", { b: 1, c: K.A })]; })}
${H("his")}
<h2>2. Tuyên bố không đứng vững</h2>
${H("cla")}
<h2>3. Tra cứu mọi mục của lớp 7B</h2>
${w("hypo", { set: 7 }, "Gõ từ khoá, hoặc lọc theo nhóm và mức độ chắc chắn.")}
${k.badges(7)}
<h2>4. Bước lên lớp 8</h2>
<p>Lùi ra xa. Trái Đất co lại thành một chấm xanh, rồi mất hút. Còn một lớp cuối cùng, lớp lớn nhất: vũ trụ.</p>
${w("roadmap", { at: 7 })}
${k.next(8)}`,
["Trái Đất tròn đã được đo từ hơn 2 200 năm trước.", "Kelvin tính sai tuổi Trái Đất vì chưa biết phóng xạ và đối lưu.", "GPS bác bỏ ý tưởng Trái Đất phồng to."],
[["Eratosthenes đo chu vi Trái Đất bằng:", ["vệ tinh", "bóng của cọc ở hai thành phố", "đi bộ vòng quanh", "thuyền"], 1, "Khoảng năm 240 trước Công nguyên."], ["Kelvin tính Trái Đất trẻ hơn thật vì thiếu hiểu biết về:", ["toán học", "phóng xạ và đối lưu trong lớp phủ", "Mặt Trăng", "núi lửa"], 1, "Lòng đất vẫn được nung nóng."], ["Vệt trắng sau máy bay là:", ["chất độc", "hơi nước đóng băng", "khói dầu", "bụi"], 1, "Như hơi thở mùa đông."], ["Tam giác Bermuda có tỉ lệ tai nạn cao bất thường.", false, "Không, khi so với lượng tàu bè qua lại."]])
    ]
  });
})();
