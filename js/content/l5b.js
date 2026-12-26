/* LỘ TRÌNH NHẬP MÔN · LỚP 5B: câu hỏi mở, giả thuyết và ý tưởng đã bị thay thế về chất & phản ứng. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, X = k.X, P = k.P, ul = k.ul, box = k.box, L = k.L;
  k.hypo(5, [
    ["phe", "Hiện tượng quen thuộc, lời giải chưa trọn", "Familiar but unsolved", "l5b-1"], ["mec", "Cơ chế còn tranh luận", "Disputed mechanisms", "l5b-1"],
    ["goa", "Những phản ứng mơ ước", "Dream reactions", "l5b-2"], ["pri", "Nguyên lí & cách hiểu", "Principles & interpretation", "l5b-2"],
    ["his", "Ý tưởng đã bị thay thế", "Ideas that were replaced", "l5b-3"], ["cla", "Tuyên bố không đứng vững", "Claims that failed", "l5b-3"]
  ], [
    ["phe", "Nước nóng đông nhanh hơn nước lạnh?", "Mpemba effect", "đôi khi có, đôi khi không; kết quả phụ thuộc cách đo, chưa có lời giải chung", "q", "🥶"],
    ["phe", "Vì sao băng trơn?", "why ice is slippery", "lớp nước mỏng trên mặt băng là chắc chắn; do áp suất, ma sát hay bản chất bề mặt là chính thì còn bàn, có đề xuất mới năm 2025", "q", "⛸️"],
    ["phe", "Tĩnh điện khi cọ xát", "triboelectricity", "electron, ion hay mảnh vật liệu nhảy sang? 2 600 năm sau người Hi Lạp vẫn chưa có lí thuyết đoán đúng mọi cặp vật liệu", "q", "⚡"],
    ["phe", "Tinh thể đầu tiên ra đời thế nào?", "nucleation", "lí thuyết cổ điển có khi sai hàng tỉ tỉ lần về tốc độ; nhiều chất đi qua dạng trung gian lộn xộn", "q", "🌱"],
    ["phe", "Chảy rối", "turbulence", "khói, sông, gió: phương trình có từ 1845 nhưng chưa ai giải trọn; giải thưởng một triệu đô la vẫn còn", "q", "🌪️"],
    ["phe", "Ion làm nước “trật tự” hay “rối” hơn?", "Hofmeister series", "thứ tự ion kết tủa protein biết từ 1888, lí do đầy đủ thì chưa", "q", "🧂"],

    ["mec", "Điều gì thật sự xảy ra trên bề mặt xúc tác?", "nature of active sites", "bề mặt đổi hình ngay khi làm việc; các phương pháp quan sát tại chỗ đang mở ra câu trả lời", "q", "🔬"],
    ["mec", "Phản ứng nhanh bất thường trong giọt nước li ti", "microdroplet chemistry", "có báo cáo nhanh hơn hàng nghìn lần và tự sinh H₂O₂; nhóm khác cho là do tạp chất hoặc khí ozone", "q", "💧"],
    ["mec", "Ánh sáng trong bọt siêu âm", "sonoluminescence", "bọt khí xẹp phát chớp sáng; phần lớn giải thích được bằng plasma nóng, chi tiết vẫn còn bàn", "q", "🔊"],
    ["mec", "Rung động lượng tử giúp enzyme?", "quantum effects in enzymes", "hydrogen xuyên hầm đã rõ; vai trò của rung động protein thì còn tranh luận", "q", "🧬"],
    ["mec", "Phản ứng tự khuếch đại tay trái", "Soai reaction", "từ lệch 0,00005 % thành gần 100 %: cơ chế chi tiết còn nghiên cứu", "q", "🤚"],
    ["mec", "Quang hợp dùng tính lượng tử?", "quantum coherence in photosynthesis", "tín hiệu năm 2007 từng được cho là electron đi nhiều đường cùng lúc; nay phần lớn quy cho rung động phân tử", "q", "🌿"],

    ["goa", "Làm phân đạm ở nhiệt độ thường", "ambient nitrogen fixation", "vi khuẩn làm được; con người còn kém xa về hiệu suất", "h", "🦠"],
    ["goa", "Quang hợp nhân tạo", "artificial photosynthesis", "đã chạy ở phòng thí nghiệm; chưa đủ rẻ và bền", "h", "🍃"],
    ["goa", "Methane thẳng thành methanol", "direct methane to methanol", "một bước, không cháy quá đà: “chén thánh” của xúc tác", "h", "🏆"],
    ["goa", "CO₂ thành nhiên liệu rẻ", "CO₂ reduction", "hoá học làm được, năng lượng và chọn lọc là vấn đề", "h", "🔄"],
    ["goa", "Tái chế nhựa mãi mãi", "infinitely recyclable plastics", "vài polymer tháo ra lắp lại được; chưa thay nổi nhựa thường", "h", "♻️"],
    ["goa", "Phá huỷ PFAS dễ dàng", "PFAS destruction", "có cách ở nhiệt độ thấp cho một số loại (2022); chưa có cách rẻ cho mọi loại", "h", "🚱"],
    ["goa", "Pin lithium – không khí", "lithium–air battery", "trên lí thuyết chứa năng lượng gần bằng xăng; hiện hỏng rất nhanh", "h", "🔋"],
    ["goa", "AI tự nghĩ ra phản ứng mới", "AI-driven discovery", "đã lập được đường tổng hợp cho nhiều chất; phát minh kiểu phản ứng mới vẫn hiếm", "q", "🤖"],

    ["pri", "Vì sao entropy lúc đầu thấp thế?", "past hypothesis", "định luật II cần vũ trụ bắt đầu rất trật tự; vì sao như vậy thì chưa biết", "q", "⏳"],
    ["pri", "Con quỷ Maxwell", "Maxwell's demon", "có vẻ phá định luật II; được giải khi hiểu rằng xoá thông tin cũng tốn năng lượng", "x", "😈"],
    ["pri", "Trật tự tự sinh khi xa cân bằng", "dissipative structures", "đã thấy trong phản ứng BZ và ô đối lưu; chưa có định luật chung", "q", "🌀"],
    ["pri", "Hoá học có quy hết về vật lí không?", "reduction of chemistry to physics", "phương trình thì có, khái niệm như “acid” hay “liên kết” thì vẫn cần cách nói riêng", "i", "🤔"],

    ["his", "Phlogiston", "", "chất “cháy được” bay ra khi đốt; Lavoisier thay bằng oxygen", "x", "🔥"],
    ["his", "Caloric", "caloric theory", "nhiệt là một chất lỏng vô hình; thay bằng chuyển động của phân tử", "x", "🌡️"],
    ["his", "Mọi acid đều chứa oxygen", "Lavoisier's oxygen theory of acids", "HCl không có oxygen; chính hydrogen mới là chìa khoá", "x", "O?"],
    ["his", "Chỉ phản ứng toả nhiệt mới tự xảy ra", "Thomsen–Berthelot principle", "đá tan và muối tan thu nhiệt vẫn tự xảy ra; thiếu entropy", "x", "ΔH"],
    ["his", "Thành phần hợp chất thay đổi tuỳ ý", "Berthollet vs Proust", "Proust thắng cho phần lớn hợp chất; vài oxide và hợp kim lại đúng ý Berthollet", "x", "⚖️"],
    ["his", "Phản ứng tuần hoàn là không thể", "rejection of oscillating reactions", "bài của Belousov bị từ chối năm 1951; nay là thí nghiệm lớp học", "x", "⏲️"],

    ["cla", "Nước có trí nhớ", "water memory", "1988; khi thử mù thì hiệu ứng biến mất", "n", "🫗"],
    ["cla", "Vi lượng đồng căn", "homeopathy", "pha loãng tới mức không còn phân tử thuốc nào; các tổng quan không thấy hơn giả dược", "n", "💧"],
    ["cla", "Nước kiềm, nước hydrogen chữa bách bệnh", "alkaline water claims", "dạ dày trung hoà ngay; chưa có bằng chứng tốt cho phần lớn lời quảng cáo", "n", "🥤"],
    ["cla", "Xe chạy bằng nước", "water-fuelled car", "nước là tro của hydrogen, đã cháy rồi; tách nó tốn năng lượng hơn phần thu lại", "n", "🚗"],
    ["cla", "Động cơ vĩnh cửu", "perpetual motion", "trái định luật I hoặc II; cục sáng chế các nước từ chối", "n", "⚙️"],
    ["cla", "Nhiệt hạch trong bọt siêu âm", "bubble fusion", "2002; không ai lặp lại được, tác giả bị kết luận sai phạm", "n", "🫧"]
  ]);
  var H = function (g, c) { return k.H(5, g, c); };

  Chem.chapter({
    id: "l5b", icon: "🔭", title: "Lớp 5B · Chất & phản ứng: câu hỏi mở & giả thuyết",
    desc: "Vì sao băng trơn, tĩnh điện từ đâu ra, giọt nước li ti có gì lạ, những phản ứng mơ ước, phlogiston và nước có trí nhớ.",
    lessons: [
L("Câu hỏi mở I: những chuyện trong bếp chưa ai giải trọn", "NM", 11, "Không cần tới máy gia tốc mới gặp câu hỏi mở. Một khay đá và một quả bóng bay là đủ.", `
${moi(["<b>Mầm tinh thể</b> (nucleus): cụm phân tử nhỏ đầu tiên để tinh thể lớn lên từ đó.", "<b>Tranh luận khoa học</b>: hai nhóm có dữ liệu thật nhưng giải thích khác nhau."])}
<h2>1. Quen thuộc mà khó</h2>
${F("e5_ice", 136, "Bề mặt băng luôn có một lớp phân tử lỏng lẻo dày cỡ vài nanomet, ngay cả dưới 0 °C.", g => { const K = g.K, o = [], r = B.rnd(11); for (let i = 0; i < 13; i++) for (let j = 0; j < 3; j++) o.push(g.ball(26 + i * 24 + (j % 2) * 12, 78 + j * 16, 6.5, "#74c0fc")); for (let i = 0; i < 22; i++) o.push(g.ball(18 + i * 14.4 + r() * 5, 50 + r() * 15, 5.5, "#1c7ed6")); return [o, g.bx(120, 14, 100, 18, "lưỡi giày trượt", { f: "#868e96", s: "#868e96", c: "#fff", b: 1, z: 11, r: 3 }), g.ar(228, 23, 268, 23, K.M, 2), g.t(334, 38, "lớp lỏng lẻo", { a: "e", b: 1, z: 11.5, c: K.e }), g.t(170, 131, "băng: xếp hàng ngay ngắn", { b: 1, z: 11.5 })]; })}
${H("phe")}
<h2>2. Cơ chế còn tranh luận</h2>
<p>Biết chất đầu và chất cuối thì dễ. Biết chính xác các nguyên tử đi đường nào ở giữa thì khó hơn nhiều, vì mỗi bước chỉ dài một phần nghìn tỉ giây.</p>
${H("mec")}`,
["Vì sao băng trơn và vì sao cọ xát sinh điện vẫn chưa có lời giải trọn.", "Sự ra đời của tinh thể đầu tiên khó đoán đến bất ngờ.", "Một số tuyên bố mới, như giọt nước tự sinh H₂O₂, đang được kiểm tra."],
[["Điều gì về băng là chắc chắn?", ["bề mặt có lớp phân tử lỏng lẻo", "băng nóng", "băng có dầu", "băng là kim loại"], 0, "Nguyên nhân chính làm nó trơn thì còn bàn."], ["Hiệu ứng Mpemba nói về:", ["nước nóng có khi đông nhanh hơn", "nước tự sôi", "băng cháy", "nước có trí nhớ"], 0, "Tên một học sinh Tanzania hỏi thầy năm 1963."], ["Đã có lí thuyết đoán đúng mọi trường hợp tĩnh điện do cọ xát.", false, "Vẫn là câu hỏi mở."], ["Vì sao cơ chế phản ứng khó quan sát?", ["vì phân tử không có thật", "vì mỗi bước cực nhanh và cực nhỏ", "vì đắt tiền", "vì cần ánh trăng"], 1, "Cỡ một phần nghìn tỉ giây."]]),

L("Câu hỏi mở II: phản ứng mơ ước & những nguyên lí sâu", "PT", 11, "Nếu làm được một trong những phản ứng dưới đây với giá rẻ, bạn sẽ có tên trong mọi cuốn sách giáo khoa.", `
<h2>1. Những phản ứng mơ ước</h2>
${F("e5_n2", 130, "Nhà máy cần 400–500 °C và 200 atm. Vi khuẩn trên rễ đậu làm ở nhiệt độ thường. Bí quyết là cụm Fe–Mo trong enzyme nitrogenase.", g => { const K = g.K; return [g.em(70, 50, "🏭", 38), g.t(70, 82, "Haber – Bosch", { b: 1 }), g.t(70, 98, "450 °C, 200 atm", { z: 11.5, c: K.R }), g.t(170, 50, "N₂ → NH₃", { b: 1, z: 15 }), g.em(270, 50, "🌱", 38), g.t(270, 82, "vi khuẩn rễ đậu", { b: 1 }), g.t(270, 98, "25 °C, 1 atm", { z: 11.5, c: K.G }), g.t(170, 122, "con người chưa bắt chước được hiệu quả", { z: 11.5, c: K.M })]; })}
${H("goa")}
<h2>2. Những câu hỏi sâu hơn</h2>
${F("e5_demon", 124, "Con quỷ Maxwell mở cửa cho hạt nhanh sang phải, hạt chậm sang trái. Nó có vẻ phá định luật II, cho tới khi ta tính cả công ghi nhớ và xoá thông tin.", g => { const K = g.K; return [g.bx(30, 12, 280, 78, "", { r: 3, s: K.M, w: 2 }), g.ln(170, 12, 170, 40, K.M, 3), g.ln(170, 62, 170, 90, K.M, 3), g.em(170, 58, "😈", 20), [[60, 30], [96, 66], [120, 28], [54, 72], [140, 78]].map(p => g.ci(p[0], p[1], 5, K.A)), [[212, 30], [246, 70], [282, 34], [214, 76], [290, 74]].map(p => [g.ci(p[0], p[1], 5, K.R), g.ln(p[0] - 14, p[1] + 4, p[0] - 7, p[1] + 1, K.R, 1.6)]), g.t(98, 112, "hạt chậm: lạnh", { b: 1, c: K.A }), g.t(242, 112, "hạt nhanh: nóng", { b: 1, c: K.R })]; })}
${H("pri")}`,
["Cố định nitrogen ở điều kiện thường là giấc mơ lớn của hoá học.", "Quang hợp nhân tạo đã chạy trong phòng thí nghiệm nhưng chưa rẻ và bền.", "Vì sao vũ trụ bắt đầu với entropy thấp là câu hỏi mở."],
[["Sinh vật nào cố định nitrogen ở nhiệt độ thường?", ["cá", "vi khuẩn", "chim", "nấm men"], 1, "Nhờ enzyme nitrogenase."], ["Con quỷ Maxwell không phá định luật II vì:", ["quỷ không có thật nên không tính", "xoá thông tin cũng tốn năng lượng và sinh nhiệt", "hộp bị hở", "hạt không chuyển động"], 1, "Nguyên lí Landauer, đã được đo năm 2012."], ["Trở ngại chính của quang hợp nhân tạo là:", ["vi phạm định luật vật lí", "giá và độ bền", "không có ánh sáng", "không có nước"], 1, "Về nguyên lí thì làm được."], ["AI đã thay thế hoàn toàn nhà hoá học.", false, "Nó giúp lập kế hoạch và đoán, thí nghiệm vẫn cần người và robot kiểm tra."]]),

L("Ý tưởng đã bị thay thế, tuyên bố sụp đổ & bộ tra cứu lớp 5B", "NM", 9, "Phlogiston từng giải thích được mọi ngọn lửa. Chỉ có một điều nó không giải thích được: cái cân.", `
<h2>1. Ý tưởng lịch sử</h2>
${F("e5_phlo", 126, "Đốt kim loại thì nặng lên. Nếu phlogiston bay ra thì phải nhẹ đi. Cái cân đã phân xử.", g => { const K = g.K; return [g.t(84, 16, "phlogiston nói", { b: 1, c: K.R }), g.t(256, 16, "cái cân nói", { b: 1, c: K.G }), g.ball(48, 52, 17, "#74808c", "Mg"), g.ar(70, 52, 100, 52), g.ball(122, 52, 13, "#adb5bd"), g.t(84, 92, "nhẹ đi ✘", { b: 1 }), g.ball(220, 52, 15, "#74808c", "Mg"), g.ar(240, 52, 268, 52), g.ball(292, 52, 15, "#74808c", "Mg"), g.ball(312, 46, 11, "#e03131", "O"), g.t(256, 92, "nặng lên ✔", { b: 1 }), g.t(170, 118, "kim loại đã bắt oxygen từ không khí", { z: 11.5, c: K.M })]; })}
${H("his")}
<h2>2. Tuyên bố không đứng vững</h2>
${H("cla")}
<h2>3. Tra cứu mọi mục của lớp 5B</h2>
${w("hypo", { set: 5 }, "Gõ từ khoá, hoặc lọc theo nhóm và mức độ chắc chắn.")}
${k.badges(5)}
<h2>4. Bước lên lớp 6</h2>
<p>Lấy một túi màng mỡ, cho vào nước, protein và một sợi DNA. Khi hàng nghìn phản ứng chạy nhịp nhàng và túi ấy tự nhân đôi, ta gọi nó bằng một cái tên khác: sự sống.</p>
${w("roadmap", { at: 5 })}
${k.next(6)}`,
["Cái cân bác bỏ phlogiston: khi cháy, khối lượng kim loại tăng lên.", "Vi lượng đồng căn và nước có trí nhớ không qua được thử nghiệm mù.", "Không thể chạy xe bằng nước vì nước đã là sản phẩm cháy."],
[["Điều gì bác bỏ thuyết phlogiston?", ["màu ngọn lửa", "kim loại nặng lên khi đốt", "tiếng nổ", "mùi khói"], 1, "Nó bắt thêm oxygen."], ["Vì sao xe không thể chạy bằng nước?", ["nước quá nặng", "nước là sản phẩm cháy của hydrogen, tách ra tốn năng lượng hơn", "nước có muối", "bị cấm"], 1, "Định luật bảo toàn năng lượng."], ["Phản ứng dao động từng bị cho là:", ["bình thường", "không thể có", "phóng xạ", "ma thuật"], 1, "Belousov bị từ chối đăng bài."], ["Thử nghiệm mù giúp loại bỏ sai lệch do mong đợi của người làm.", true, "Đó là lí do “nước có trí nhớ” sụp đổ."]])
    ]
  });
})();
