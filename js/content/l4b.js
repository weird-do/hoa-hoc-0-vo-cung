/* LỘ TRÌNH NHẬP MÔN · LỚP 4B: câu hỏi mở, giả thuyết và ý tưởng đã bị thay thế về phân tử & tinh thể. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, S = k.S, X = k.X, P = k.P, ul = k.ul, box = k.box, L = k.L;
  k.hypo(4, [
    ["bon", "Liên kết hoá học: còn bàn cãi", "What is a bond?", "l4b-1"], ["sta", "Trạng thái vật chất còn bí ẩn", "Puzzling states of matter", "l4b-1"],
    ["sup", "Siêu dẫn", "Superconductivity", "l4b-2"], ["mat", "Vật chất dự đoán, đang tìm", "Predicted matter", "l4b-2"], ["pre", "Đoán trước cấu trúc", "Predicting structure", "l4b-2"],
    ["his", "Ý tưởng đã bị thay thế", "Ideas that were replaced", "l4b-3"], ["cla", "Tuyên bố không đứng vững", "Claims that failed", "l4b-3"]
  ], [
    ["bon", "“Liên kết” chính xác là gì?", "definition of a chemical bond", "liên kết không phải đại lượng đo trực tiếp; các cách phân tích (MO, VB, mật độ electron) đôi khi cho kết luận khác nhau", "i", "🔗"],
    ["bon", "C₂ có liên kết bốn không?", "quadruple bond in C₂", "phân tử hai carbon ở trạng thái khí: bậc 2, 3 hay 4 tuỳ cách tính", "q", "C≣C"],
    ["bon", "Liên kết siêu hoá trị", "hypervalency", "SF₆, PCl₅ không cần orbital d như sách cũ viết; bản chất nay được giải thích bằng ion và ba tâm, vẫn còn tranh luận chi tiết", "i", "SF₆"],
    ["bon", "Liên kết dịch chuyển điện tích", "charge-shift bonding", "đề xuất một kiểu thứ ba bên cạnh ion và cộng hoá trị, ví dụ F₂", "h", "F₂"],
    ["bon", "Liên kết một electron giữa hai carbon", "one-electron C–C bond", "Pauling nghĩ tới từ 1931; năm 2024 có báo cáo bằng chứng trong một hợp chất bền", "m", "C·C"],
    ["bon", "Thơm nghĩa là gì, đo bằng gì?", "aromaticity criteria", "nhiều thước đo khác nhau, đôi khi mâu thuẫn", "i", "⌬"],

    ["sta", "Thuỷ tinh hình thành thế nào?", "glass transition problem", "vì sao chất lỏng đông cứng mà không xếp hàng: một trong những câu hỏi sâu nhất của vật lí chất rắn", "q", "🪟"],
    ["sta", "Nước là hai chất lỏng?", "liquid–liquid transition of water", "ở nước siêu lạnh có thể có hai dạng lỏng khác mật độ; mô phỏng và thí nghiệm (2020) ủng hộ", "m", "💧"],
    ["sta", "Kim loại hydrogen", "metallic hydrogen", "dự đoán từ 1935, có trong lõi Sao Mộc; tạo ở dạng rắn trong phòng thí nghiệm vẫn chưa được mọi người chấp nhận", "m", "H"],
    ["sta", "Chất lỏng spin lượng tử", "quantum spin liquid", "spin không bao giờ xếp hàng dù lạnh tới đâu; có vài khoáng vật ứng viên như herbertsmithite", "m", "🌀"],
    ["sta", "Siêu rắn", "supersolid", "vừa cứng vừa chảy không ma sát; đã thấy trong khí nguyên tử siêu lạnh từ 2017, chưa thấy ở helium rắn", "m", "🧊"],
    ["sta", "Tinh thể thời gian", "time crystal", "lặp lại theo thời gian mà không cần năng lượng: dạng gốc bị chứng minh không thể; dạng bị kích thích đều đặn đã tạo được từ 2017", "x", "⏳"],

    ["sup", "Siêu dẫn gốc đồng hoạt động ra sao?", "cuprate pairing mechanism", "tìm ra từ 1986 nhưng cơ chế ghép đôi vẫn chưa thống nhất", "q", "Cu–O"],
    ["sup", "Siêu dẫn gốc sắt và nickel", "iron-based & nickelate superconductors", "họ sắt (2008), họ nickel (2019, 2023): cơ chế đang được so sánh với họ đồng", "q", "Fe Ni"],
    ["sup", "Graphene xoắn 1,1°", "magic-angle graphene", "vì sao hai lớp carbon xoay lệch lại siêu dẫn: chưa có lời giải trọn vẹn", "q", "1,1°"],
    ["sup", "Siêu dẫn ở nhiệt độ phòng, áp suất thường", "room-temperature superconductor", "không luật nào cấm; chưa ai làm được", "h", "🚄"],
    ["sup", "Kim loại lạ", "strange metals", "điện trở tăng thẳng theo nhiệt độ, không giống lí thuyết kim loại thường", "q", "📈"],

    ["mat", "Nitrogen polymer", "polymeric nitrogen", "đã tạo được ở áp suất trên một triệu atm (2004); giữ được ở điều kiện thường thì chứa rất nhiều năng lượng", "m", "N–N"],
    ["mat", "Chất cứng hơn kim cương", "harder than diamond", "lonsdaleite và vài dạng carbon được tính là cứng hơn; mẫu thật còn quá nhỏ hoặc lẫn tạp", "m", "💎"],
    ["mat", "Hạt Majorana trong chất rắn", "Majorana zero modes", "có thể làm máy tính lượng tử bền; vài tuyên bố đã phải rút, các tuyên bố mới còn tranh cãi", "q", "M"],
    ["mat", "Hợp chất của helium", "helium compounds", "Na₂He được báo cáo ở áp suất rất cao (2017); ở điều kiện thường thì chưa có", "m", "Na₂He"],
    ["mat", "Không gian hoá học", "chemical space", "ước tính khoảng 10⁶⁰ phân tử nhỏ có thể tồn tại; con người mới biết hơn 10⁸", "p", "10⁶⁰"],

    ["pre", "Biết công thức có đoán được tinh thể không?", "crystal structure prediction", "ngày càng khá nhờ máy tính và AI, nhưng dạng ít bền hơn vẫn thường xuất hiện trước", "q", "🔮"],
    ["pre", "Dạng tinh thể biến mất", "disappearing polymorphs", "thuốc ritonavir (1998): một dạng mới xuất hiện rồi dạng cũ không làm lại được nữa trong nhiều tháng", "q", "💊"],
    ["pre", "Vì sao có tinh thể bất đối xứng gương?", "chiral symmetry breaking in crystals", "khuấy dung dịch natri chlorate có thể cho gần như toàn tay trái hoặc toàn tay phải; đang nghiên cứu vì liên quan nguồn gốc sự sống", "q", "🤚"],
    ["pre", "Bông tuyết: vì sao đổi dạng theo nhiệt độ?", "snow crystal morphology", "tấm, kim, rồi lại tấm khi lạnh dần; chi tiết bề mặt băng vẫn chưa rõ hết", "q", "❄️"],

    ["his", "Nguyên tử có móc", "hooked atoms", "Lucretius, Gassendi: nguyên tử dính nhau nhờ móc và khuyên", "x", "🪝"],
    ["his", "Ái lực như tình cảm", "elective affinities", "thế kỉ 18: chất nào “thích” chất nào hơn; mở đường cho nhiệt động học", "x", "❤️"],
    ["his", "Lực sống tạo ra chất hữu cơ", "vitalism in chemistry", "Wöhler làm được urea từ chất vô cơ năm 1828", "x", "🌿"],
    ["his", "Benzene hình lăng trụ, hình đan chéo", "prismane, Claus & Dewar benzene", "thế kỉ 19 có nhiều hình vẽ cho C₆H₆; các phân tử ấy sau này tạo được, nhưng là chất khác", "x", "⌬"],
    ["his", "Hai dạng benzene đổi qua lại", "Kekulé oscillation", "1872; thay bằng một phân tử duy nhất với electron trải đều", "x", "🔁"],
    ["his", "Tinh thể không thể có đối xứng bậc 5", "forbidden fivefold symmetry", "đúng với tinh thể tuần hoàn, sai với giả tinh thể", "x", "⬟"],
    ["his", "Khí hiếm không bao giờ phản ứng", "inert gases", "sai từ năm 1962", "x", "Xe"],

    ["cla", "Nước polymer", "polywater", "1966: thứ nước đặc quánh kì lạ; hoá ra là nước lẫn tạp chất trong ống thuỷ tinh", "n", "🫗"],
    ["cla", "LK-99", "", "2023: tuyên bố siêu dẫn ở nhiệt độ phòng; các phòng thí nghiệm khác cho thấy hiệu ứng do tạp chất đồng sulfide", "n", "LK-99"],
    ["cla", "Hydride siêu dẫn của nhóm Dias", "C–S–H & Lu–H–N", "hai bài báo trên Nature (2020, 2023) đều đã bị rút", "n", "📄"],
    ["cla", "Dữ liệu bịa của Schön", "Schön scandal", "hàng loạt bài về bán dẫn hữu cơ (2000–2002) bị phát hiện là giả", "n", "🚫"],
    ["cla", "Tinh thể chữa bệnh", "crystal healing", "không có tác dụng nào ngoài hiệu ứng giả dược khi thử có đối chứng", "n", "🔮"]
  ]);
  var H = function (g, c) { return k.H(4, g, c); };

  Chem.chapter({
    id: "l4b", icon: "🔭", title: "Lớp 4B · Phân tử & tinh thể: câu hỏi mở & giả thuyết",
    desc: "Liên kết hoá học thật ra là gì, vì sao thuỷ tinh đông cứng, siêu dẫn gốc đồng hoạt động ra sao, những chất mới chỉ có trên giấy, và các tuyên bố không đứng vững.",
    lessons: [
L("Câu hỏi mở I: liên kết là gì & những trạng thái bí ẩn", "PT", 11, "Hoá học dùng chữ “liên kết” mỗi ngày. Nhưng hỏi kĩ “nó chính xác là gì?” thì các nhà hoá học vẫn tranh luận.", `
${moi(["<b>Mô hình</b> (model): cách mô tả giúp ta tính và đoán, không nhất thiết là chính sự vật.", "<b>Chuyển thuỷ tinh</b> (glass transition): chất lỏng đặc dần tới mức như rắn mà không kết tinh."])}
<h2>1. Liên kết: một ý tưởng, không phải một vật</h2>
<p>Trong phân tử chỉ có hạt nhân và một đám mây electron chung. Dấu gạch nối là do con người vẽ. Với đa số phân tử, mọi cách vẽ cho cùng câu trả lời; với vài phân tử thì không.</p>
${F("d4_bond", 118, "Cùng một phân tử: bên trái là hình ta vẽ, bên phải là thứ đo được, tức mật độ electron.", g => { const K = g.K; return [B.mol(g, 80, 44, [[-24, 0, "O", 13], [24, 0, "O", 13]], [[0, 1, 2]]), g.t(80, 90, "hình ta vẽ:\ncó gạch nối", { b: 1 }), g.fz(156, 44), [44, 34, 24].map(r => g.el(250, 44, r + 16, r * .8, K.e, 0, 0, 0, .13)), g.ci(226, 44, 3.4, K.p), g.ci(274, 44, 3.4, K.p), g.t(250, 96, "thứ đo được:\nmây và hai hạt nhân", { b: 1 })]; })}
${H("bon")}
<h2>2. Những trạng thái khó hiểu</h2>
${F("d4_glass", 142, "Làm nguội chậm thì thành tinh thể. Làm nguội nhanh thì thành thuỷ tinh. Vì sao đường dưới cong lại như thế vẫn chưa có lời giải trọn vẹn.", g => { const K = g.K; return [g.ar(40, 118, 330, 118, K.M), g.ar(40, 118, 40, 8, K.M), g.t(46, 16, "thể tích", { a: "s", z: 11, c: K.M }), g.t(330, 134, "nhiệt độ", { a: "e", z: 11, c: K.M }), g.pa("M316 20L210 58V94L60 106", 0, K.A, 2.6), g.pa("M210 58L152 78Q138 84 60 90", 0, K.R, 2.6, 1), g.t(268, 62, "lỏng", { b: 1 }), g.t(196, 112, "tinh thể", { b: 1, c: K.A }), g.t(98, 78, "thuỷ tinh", { b: 1, c: K.R })]; })}
${H("sta")}`,
["Liên kết là mô hình rất hữu ích, nhưng không phải lúc nào cũng có một định nghĩa duy nhất.", "Chưa có lí thuyết trọn vẹn về việc chất lỏng hoá thuỷ tinh.", "Kim loại hydrogen và nước hai dạng lỏng đang có bằng chứng nhưng chưa ngã ngũ."],
[["Dấu gạch trong công thức cấu tạo là:", ["một sợi dây thật", "cách vẽ của con người cho mật độ electron", "một hạt", "một loại ion"], 1, "Thứ có thật là hạt nhân và mây electron."], ["Câu hỏi nào còn mở?", ["nước gồm nguyên tố gì", "vì sao chất lỏng hoá thuỷ tinh", "muối tan trong nước không", "kim cương làm từ gì"], 1, "Đây là một bài toán lớn của vật lí chất rắn."], ["Kim loại hydrogen được cho là có trong:", ["lõi Sao Mộc", "nước biển", "gỗ", "không khí"], 0, "Áp suất ở đó lên tới hàng chục triệu atm."], ["Tinh thể thời gian dạng ban đầu (không cần năng lượng) đã được chứng minh là không thể.", true, "Dạng bị kích thích đều đặn thì đã tạo được."]]),

L("Câu hỏi mở II: siêu dẫn, vật chất mới & đoán trước cấu trúc", "DC", 11, "Một dây điện không tốn điện năng ở nhiệt độ phòng sẽ thay đổi thế giới. Không luật nào cấm. Chỉ là chưa ai làm được.", `
<h2>1. Siêu dẫn: có tiền lệ, thiếu lời giải</h2>
${F("d4_tc", 162, "Kỉ lục nhiệt độ siêu dẫn. Đường xanh: áp suất thường. Chấm đỏ: phải nén cực mạnh.", g => { const K = g.K, X = y => 34 + (y - 1905) * 2.42, Y = t => 134 - t * .4; const P1 = [[1911, 4], [1930, 9], [1954, 18], [1973, 23], [1986, 35], [1987, 92], [1993, 134]]; return [g.ar(34, 134, 332, 134, K.M), g.ar(34, 134, 34, 8, K.M), g.t(38, 16, "K", { a: "s", z: 11, c: K.M }), g.ln(34, Y(293), 330, Y(293), K.Y, 1.4, 1), g.t(40, Y(293) + 14, "nhiệt độ phòng 293", { a: "s", z: 11, c: K.Y, b: 1 }), g.ln(34, Y(77), 330, Y(77), K.M, 1, 1), g.t(40, Y(77) - 4, "nitrogen lỏng 77", { a: "s", z: 11, c: K.M }), g.pa("M" + P1.map(p => X(p[0]) + " " + Y(p[1])).join("L"), 0, K.A, 2), P1.map(p => g.ci(X(p[0]), Y(p[1]), 4, K.A)), g.t(X(1993) - 8, Y(134) - 6, "gốc đồng 134", { a: "e", z: 11, b: 1, c: K.A }), g.ci(X(2015), Y(203), 4.5, K.R), g.ci(X(2019), Y(250), 4.5, K.R), g.t(X(2019) - 8, Y(250) + 4, "LaH₁₀ 250", { a: "e", z: 11, b: 1, c: K.R }), g.t(X(2015) - 8, Y(203) + 4, "H₃S 203", { a: "e", z: 11, b: 1, c: K.R }), [1911, 1950, 1986, 2020].map(y => g.t(X(y), 150, y, { z: 11, c: K.M }))]; })}
${H("sup")}
<h2>2. Chất mới đang tìm</h2>
${H("mat")}
<h2>3. Đoán trước cấu trúc</h2>
<p>Biết công thức C₉H₈O₄ thì có đoán được viên aspirin kết tinh thế nào không? Với phân tử nhỏ thì ngày càng đúng. Nhưng tự nhiên vẫn hay làm ta bất ngờ.</p>
${H("pre")}`,
["Cơ chế siêu dẫn nhiệt độ cao vẫn chưa thống nhất sau gần 40 năm.", "Chưa có siêu dẫn ở nhiệt độ phòng và áp suất thường được xác nhận.", "Số phân tử có thể tồn tại (khoảng 10⁶⁰) vượt xa số đã biết."],
[["Kỉ lục siêu dẫn LaH₁₀ có nhược điểm gì?", ["quá đắt", "cần áp suất cực lớn", "độc", "phát nổ"], 1, "Gần 2 triệu atm."], ["Cơ chế siêu dẫn gốc đồng:", ["đã rõ hoàn toàn", "vẫn chưa thống nhất", "là phản ứng cháy", "do trọng lực"], 1, "Dù đã tìm ra từ 1986."], ["Chuyện thuốc ritonavir năm 1998 minh hoạ điều gì?", ["đồng vị", "dạng tinh thể mới có thể làm dạng cũ biến mất", "siêu dẫn", "phân hạch"], 1, "Hãng thuốc phải đổi công thức viên nang."], ["Đã có luật vật lí cấm siêu dẫn ở nhiệt độ phòng.", false, "Không có luật nào cấm."]]),

L("Ý tưởng đã bị thay thế, tuyên bố sụp đổ & bộ tra cứu lớp 4B", "NM", 9, "Khoa học tự sửa mình. Đây là những lần sửa lớn nhất về phân tử và tinh thể.", `
<h2>1. Ý tưởng lịch sử</h2>
${H("his")}
<h2>2. Tuyên bố không đứng vững</h2>
<p>Điểm chung: nơi khác làm lại thì không ra. Làm lại được là bài kiểm tra quan trọng nhất của khoa học.</p>
${F("d4_rep", 112, "Bài kiểm tra quan trọng nhất: phòng thí nghiệm khác có làm lại được không?", g => { const K = g.K; return [g.em(40, 48, "📢", 28), g.t(40, 84, "tuyên bố", { b: 1 }), g.fz(76, 40), [0, 1, 2].map(i => g.em(134 + i * 34, 48, "🔬", 24)), g.t(168, 84, "nơi khác làm lại", { b: 1 }), g.fz(230, 40), g.t(290, 36, "✔ giữ", { b: 1, z: 15, c: K.G }), g.t(290, 62, "✘ bỏ", { b: 1, z: 15, c: K.R })]; })}
${H("cla")}
<h2>3. Tra cứu mọi mục của lớp 4B</h2>
${w("hypo", { set: 4 }, "Gõ từ khoá, hoặc lọc theo nhóm và mức độ chắc chắn.")}
${k.badges(4)}
<h2>4. Bước lên lớp 5</h2>
<p>Giờ ta có hàng tỉ tỉ phân tử cùng một chỗ. Chúng tan vào nhau, sôi, cháy, đổi thành chất khác. Đó là thế giới của cốc, chảo và ống nghiệm.</p>
${w("roadmap", { at: 4 })}
${k.next(5)}`,
["Tổng hợp urea năm 1828 bác bỏ ý tưởng chất hữu cơ cần “lực sống”.", "LK-99 và nước polymer sụp đổ vì nơi khác không làm lại được.", "Khả năng lặp lại là tiêu chuẩn sống còn của khoa học."],
[["LK-99 là gì?", ["siêu dẫn nhiệt độ phòng đã xác nhận", "một tuyên bố siêu dẫn không đứng vững", "một loại thuốc", "một nguyên tố"], 1, "Hiệu ứng do tạp chất đồng sulfide."], ["Wöhler tổng hợp được chất hữu cơ nào năm 1828?", ["đường", "urea", "DNA", "nylon"], 1, "Từ chất vô cơ, không cần sinh vật."], ["Điều gì kiểm chứng một tuyên bố khoa học?", ["báo chí đưa tin", "nơi khác làm lại được", "người nói nổi tiếng", "hình đẹp"], 1, "Kết quả phải lặp lại được."], ["Khí hiếm không thể tạo hợp chất.", false, "Neil Bartlett bác bỏ điều này năm 1962."]])
    ]
  });
})();
