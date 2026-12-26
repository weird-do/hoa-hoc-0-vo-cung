/* LỘ TRÌNH NHẬP MÔN · LỚP 6B: câu hỏi mở, giả thuyết và ý tưởng đã bị thay thế về sự sống. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, X = k.X, P = k.P, ul = k.ul, box = k.box, L = k.L;
  k.hypo(6, [
    ["ori", "Sự sống bắt đầu thế nào?", "Origin of life", "l6b-1"], ["evo", "Bước ngoặt tiến hoá chưa rõ", "Open questions in evolution", "l6b-1"],
    ["cel", "Bí ẩn trong tế bào", "Mysteries of the cell", "l6b-2"], ["bod", "Cơ thể, tuổi già & bệnh", "Body, ageing & disease", "l6b-2"],
    ["mind", "Ý thức, giấc ngủ & trí nhớ", "Mind, sleep & memory", "l6b-3"], ["fut", "Điều sắp có thể làm được", "What may come next", "l6b-3"],
    ["his", "Ý tưởng đã bị thay thế", "Ideas that were replaced", "l6b-4"], ["cla", "Tuyên bố không đứng vững", "Claims that failed", "l6b-4"]
  ], [
    ["ori", "Thế giới RNA", "RNA world", "RNA vừa giữ thông tin vừa làm enzyme, nên có thể đã đi trước DNA và protein; được ủng hộ rộng nhưng chưa chứng minh", "h", "🧬"],
    ["ori", "Trao đổi chất có trước", "metabolism first", "vòng phản ứng tự duy trì trên khoáng chất xuất hiện trước gene", "h", "🔄"],
    ["ori", "Sinh ra ở miệng phun đáy biển", "hydrothermal vent origin", "chênh lệch proton tự nhiên giống cách tế bào ngày nay làm ATP", "h", "🌋"],
    ["ori", "Sinh ra ở ao nước ấm trên cạn", "warm little pond", "ướt rồi khô nhiều lần giúp nối các mắt xích", "h", "💧"],
    ["ori", "Mầm sống đến từ vũ trụ", "panspermia", "amino acid có trong thiên thạch thật; sinh vật sống thì chưa thấy", "h", "☄️"],
    ["ori", "Vì sao sự sống dùng amino acid trái và đường phải?", "homochirality", "chưa rõ do ngẫu nhiên, do tinh thể hay do electron xoáy", "q", "🤚"],
    ["ori", "Sự sống ra đời một hay nhiều lần?", "second genesis, shadow biosphere", "mọi sinh vật đã biết có chung một tổ tiên; chưa thấy nhánh nào khác", "q", "🌳"],

    ["evo", "Tổ tiên chung LUCA là ai?", "last universal common ancestor", "ước tính sống cách đây khoảng 4,2 tỉ năm và đã khá phức tạp; độ không chắc còn lớn", "q", "🦠"],
    ["evo", "Tế bào có nhân ra đời thế nào?", "eukaryogenesis", "cổ khuẩn Asgard ôm một vi khuẩn; thứ tự các bước còn bàn", "q", "🔬"],
    ["evo", "Vì sao có giới tính?", "paradox of sex", "sinh sản hữu tính tốn gấp đôi; lợi ích chính có thể là chống kí sinh trùng", "q", "👫"],
    ["evo", "Vì sao Cambri bùng nổ?", "Cambrian explosion", "oxygen, gene điều khiển hay chạy đua săn mồi?", "q", "🦐"],
    ["evo", "Virus đến từ đâu?", "origin of viruses", "gene trốn khỏi tế bào, tế bào thoái hoá, hay có từ trước tế bào", "q", "👾"],
    ["evo", "Vì sao loài người có ngôn ngữ?", "origin of language", "không để lại hoá thạch; có nhiều giả thuyết", "q", "🗣️"],

    ["cel", "98 % DNA không làm protein để làm gì?", "noncoding DNA", "một phần là công tắc, phần lớn có thể thật sự không có việc; tỉ lệ còn tranh luận", "q", "📖"],
    ["cel", "Protein tìm hình gấp nhanh thế nào?", "protein folding dynamics", "AI đoán được hình cuối (Nobel 2024), con đường gấp thì chưa trọn", "q", "🧶"],
    ["cel", "Gene chưa biết việc", "unknown genes", "hàng nghìn gene người còn rất ít được hiểu; tế bào tối giản cũng có gần 100 gene bí ẩn", "q", "❓"],
    ["cel", "Giọt đặc trong tế bào", "biomolecular condensates", "protein tự tụ như dầu trong nước; vai trò thật tới đâu còn bàn", "q", "🫧"],

    ["bod", "Vì sao ta già?", "causes of ageing", "hỏng DNA, telomere ngắn, rác protein, viêm…; chưa có lí thuyết thống nhất", "q", "👵"],
    ["bod", "Con người sống tối đa bao lâu?", "limit of human lifespan", "kỉ lục 122 tuổi; có trần cứng hay không vẫn tranh luận", "q", "🎂"],
    ["bod", "Nguyên nhân bệnh Alzheimer", "cause of Alzheimer's disease", "mảng amyloid có liên quan rõ; thuốc dọn mảng chỉ làm chậm một chút", "q", "🧠"],
    ["bod", "Gây mê làm mất ý thức thế nào?", "mechanism of general anaesthesia", "dùng từ năm 1846; tác động lên kênh ion và màng, bức tranh chưa trọn", "q", "😴"],
    ["bod", "Hệ vi sinh ruột ảnh hưởng tới đâu?", "gut microbiome effects", "ảnh hưởng tới tiêu hoá và miễn dịch thì rõ; tới tâm trạng thì còn sớm để nói", "q", "🦠"],
    ["bod", "Vì sao có bệnh tự miễn?", "autoimmunity", "gene, nhiễm virus và môi trường cùng góp phần, chưa đoán trước được ai mắc", "q", "🛡️"],

    ["mind", "Ý thức là gì?", "hard problem of consciousness", "vì sao xung điện lại thành cảm giác đỏ, đau? Có hơn 20 lí thuyết, chưa có người thắng", "q", "💭"],
    ["mind", "Vì sao phải ngủ?", "function of sleep", "củng cố trí nhớ, dọn rác, tiết kiệm năng lượng; chưa rõ lí do nào là gốc", "q", "🛌"],
    ["mind", "Vì sao ta mơ?", "function of dreams", "luyện tập, xử lí cảm xúc, hay chỉ là tiếng ồn", "q", "🌙"],
    ["mind", "Trí nhớ nằm ở đâu?", "memory engram", "trong mẫu nối các neuron; đọc được nội dung thì chưa", "q", "🗂️"],
    ["mind", "Chim định hướng bằng từ trường", "magnetoreception", "có thể nhờ cặp electron trong protein cryptochrome ở mắt", "h", "🐦"],
    ["mind", "Ý thức nhờ hiệu ứng lượng tử", "Orch-OR", "rất gây tranh cãi, ít bằng chứng", "n", "⚛️"],

    ["fut", "Tạo tế bào sống từ hoá chất", "synthetic cell from scratch", "đã làm được tế bào với bộ gene tổng hợp; dựng từ con số 0 thì chưa", "p", "🧪"],
    ["fut", "Đọc và đoán được mọi protein", "predictive biology", "hình dạng: gần được; hành vi trong cả tế bào: còn xa", "h", "🤖"],
    ["fut", "Vaccine ung thư cá nhân", "personalised cancer vaccines", "đang thử nghiệm giai đoạn cuối; kết quả ban đầu hứa hẹn", "h", "💉"],
    ["fut", "Đảo ngược lão hoá", "partial reprogramming", "có dấu hiệu ở chuột; ở người thì chưa", "h", "⏪"],
    ["fut", "Hồi sinh loài đã mất", "de-extinction", "hiện chỉ sửa vài gene của loài họ hàng cho giống", "h", "🦣"],
    ["fut", "Vi khuẩn soi gương", "mirror life", "sinh vật có mọi phân tử đảo chiều; nhiều nhà khoa học kêu gọi đừng làm vì rủi ro", "p", "🪞"],

    ["his", "Sinh lực luận", "vitalism", "chất hữu cơ cần “lực sống”; urea của Wöhler (1828) mở đầu cho sự sụp đổ", "x", "✨"],
    ["his", "Tự sinh từ thịt thối, bùn đất", "spontaneous generation", "Pasteur bác bỏ bằng bình cổ thiên nga khoảng năm 1860", "x", "🪰"],
    ["his", "Di truyền đặc điểm tập được", "Lamarckism", "cổ hươu không dài ra vì vươn; biểu sinh truyền được một chút, nhưng không như Lamarck nghĩ", "x", "🦒"],
    ["his", "Bệnh do “khí xấu”", "miasma theory", "thay bằng thuyết vi trùng của Pasteur và Koch", "x", "🌫️"],
    ["his", "Bốn thể dịch", "four humours", "máu, đờm, mật vàng, mật đen; đã dẫn tới việc trích máu suốt nhiều thế kỉ", "x", "🩸"],
    ["his", "Người tí hon trong tinh trùng", "preformationism", "phôi lớn dần từ một tế bào, không phải người thu nhỏ", "x", "👶"],
    ["his", "Protein mang gene", "protein as genetic material", "Avery (1944) và Hershey – Chase (1952) chứng minh là DNA", "x", "🥩"],

    ["cla", "Vi khuẩn dùng arsenic thay phosphorus", "arsenic life", "2010; các nhóm khác không thấy arsenic trong DNA, bài bị rút năm 2025", "n", "☠️"],
    ["cla", "Vaccine gây tự kỉ", "vaccine–autism claim", "bài năm 1998 là gian lận, đã bị rút; nghiên cứu trên hàng triệu trẻ không thấy liên hệ", "n", "💉"],
    ["cla", "Chỉ dùng 10 % bộ não", "ten percent myth", "mọi vùng não đều hoạt động", "n", "🧠"],
    ["cla", "Thiết kế thông minh", "intelligent design", "không đưa ra dự đoán kiểm tra được, nên không phải là giả thuyết khoa học", "n", "🕰️"],
    ["cla", "Hoá thạch trong thiên thạch Sao Hoả", "ALH84001", "1996; các dấu vết đều giải thích được mà không cần sự sống", "n", "🪨"],
    ["cla", "Nhóm máu quyết định tính cách", "blood type personality", "các khảo sát lớn không thấy liên hệ", "n", "🅰️"]
  ]);
  var H = function (g, c) { return k.H(6, g, c); };

  Chem.chapter({
    id: "l6b", icon: "🔭", title: "Lớp 6B · Sự sống: câu hỏi mở & giả thuyết",
    desc: "Sự sống bắt đầu ra sao, vì sao ta già, vì sao ngủ, ý thức là gì, tế bào nhân tạo, và những ý tưởng đã sụp đổ.",
    lessons: [
L("Câu hỏi mở I: sự sống bắt đầu thế nào?", "NM", 12, "Ta biết chắc là nó đã bắt đầu. Bằng chứng là bạn đang đọc dòng này. Còn bắt đầu thế nào thì chưa ai biết.", `
${moi(["<b>Nguồn gốc sự sống</b> (abiogenesis): từ hoá chất không sống thành thứ tự sao chép được.", "<b>LUCA</b>: tổ tiên chung gần nhất của mọi sinh vật đang sống."])}
<h2>1. Những mảnh ghép đã có và khoảng trống còn lại</h2>
${F("f6_ori", 140, "Bước đầu và bước cuối đã làm được trong phòng thí nghiệm. Chiếc cầu ở giữa thì chưa.", g => { const K = g.K; return [["🌋", "khí, nước,\ntia sét", K.G], ["🧩", "amino acid,\nbase", K.G], ["❓", "phân tử tự\nsao chép", K.R], ["🫧", "túi màng\ntự chia", K.Y], ["🦠", "tế bào", K.G]].map((a, i) => { const x = 36 + i * 67; return [g.bx(x - 29, 16, 58, 50, "", { f: a[2], o: .14, s: a[2], r: 10, d: a[2] === K.R }), g.em(x, 52, a[0], 28), g.t(x, 84, a[1], { b: 1, z: 11.5 }), i < 4 ? g.ar(x + 30, 40, x + 38, 40) : ""]; }).concat(g.t(170, 128, "xanh: đã làm được · vàng: một phần · đỏ: chưa", { z: 11.5, c: K.M })); })}
<p>Năm 1952, <b>Stanley Miller</b> phóng tia lửa điện qua hỗn hợp khí và nước. Sau một tuần, bình có amino acid. Mẫu lấy từ tiểu hành tinh <b>Bennu</b> (2023) cũng có 14 loại amino acid và cả năm base của DNA, RNA.</p>
${H("ori")}
<h2>2. Những bước ngoặt chưa rõ</h2>
${H("evo")}`,
["Viên gạch của sự sống dễ hình thành, có cả trong thiên thạch.", "Chưa ai tạo được hệ tự sao chép và tiến hoá từ hoá chất đơn giản.", "Thế giới RNA là ý tưởng được ủng hộ rộng nhưng chưa chứng minh."],
[["Thí nghiệm Miller cho thấy:", ["tạo được tế bào", "amino acid hình thành được từ khí đơn giản và tia lửa", "sự sống đến từ vũ trụ", "DNA có trước RNA"], 1, "Đó là viên gạch, chưa phải ngôi nhà."], ["Vì sao RNA là ứng viên cho phân tử đầu tiên?", ["vì nó bền nhất", "vì vừa giữ thông tin vừa xúc tác được", "vì nó to nhất", "vì nó có màu"], 1, "Ribosome ngày nay vẫn dùng RNA để nối amino acid."], ["Đã tìm thấy sinh vật sống trong thiên thạch.", false, "Chỉ có phân tử hữu cơ."], ["LUCA là viết tắt của:", ["tổ tiên chung gần nhất của mọi sinh vật", "một loại kính hiển vi", "một thiên thạch", "một gene"], 0, "Last universal common ancestor."]]),

L("Câu hỏi mở II: tế bào, tuổi già & bệnh tật", "PT", 11, "Ta đã đọc hết cuốn sách ba tỉ chữ. Hiểu hết nó thì còn lâu.", `
<h2>1. Trong tế bào</h2>
${F("f6_junk", 118, "Chỉ một phần nhỏ bộ gene làm protein. Phần còn lại có gì, làm gì, còn bàn.", g => { const K = g.K; let x = 10; return [[1.5, K.R], [8.5, K.Y], [45, K.A], [45, K.L]].map(a => { const wd = a[0] * 3.2, o = g.bx(x, 24, wd, 34, "", { f: a[1], s: a[1], o: .75, r: 0 }); x += wd; return o; }).concat([g.t(4, 16, "gene protein 1–2 %", { a: "s", b: 1, z: 11.5, c: K.R }), g.t(50, 78, "công tắc:\n≥ 8 %", { b: 1, z: 11.5 }), g.t(134, 78, "gene nhảy và\nđoạn lặp: ~ 45 %", { b: 1, z: 11.5 }), g.t(262, 78, "intron và\nphần chưa rõ", { b: 1, z: 11.5 })]); })}
${H("cel")}
<h2>2. Trong cơ thể</h2>
${F("f6_telo", 118, "Telomere ngắn dần sau mỗi lần chia, giống đầu bọc nhựa của dây giày mòn đi. Đó là một trong nhiều nguyên nhân già.", g => { const K = g.K; return [0, 1, 2].map(i => { const y = 22 + i * 28, t = [34, 20, 7][i]; return [g.t(8, y + 4, ["trẻ", "trung niên", "già"][i], { a: "s", b: 1, z: 11.5 }), g.ln(90 + 34 - t, y, 124, y, K.R, 10), g.ln(124, y, 276, y, "#5f3dc4", 10), g.ln(276, y, 276 + t, y, K.R, 10)]; }).concat(g.t(200, 104, "đỏ: telomere", { b: 1, z: 11.5, c: K.R })); })}
${H("bod")}
${box("Đọc tin y tế thế nào?", "“Ở chuột” chưa phải là ở người. “Có liên quan” chưa phải là gây ra. Một nghiên cứu nhỏ chưa đủ; hãy tìm bản tổng hợp nhiều nghiên cứu.", "tip")}`,
["Phần lớn bộ gene không làm protein; phần nào thật sự có việc còn tranh luận.", "AI đoán được hình protein nhưng chưa trọn cách nó gấp.", "Lão hoá có nhiều nguyên nhân cùng lúc, chưa có lí thuyết thống nhất."],
[["Khoảng bao nhiêu phần bộ gene người mã hoá protein?", ["1–2 %", "25 %", "50 %", "98 %"], 0, "Phần nhỏ nhất nhưng được hiểu rõ nhất."], ["AlphaFold giúp gì?", ["chữa mọi bệnh", "đoán hình ba chiều của protein", "đọc suy nghĩ", "tạo tế bào"], 1, "Nobel Hoá học 2024."], ["Người sống lâu nhất có ghi chép tin cậy là:", ["100 tuổi", "122 tuổi", "150 tuổi", "200 tuổi"], 1, "Jeanne Calment, mất năm 1997."], ["Thuốc hiệu quả ở chuột chắc chắn hiệu quả ở người.", false, "Phần lớn không qua được thử nghiệm trên người."]]),

L("Câu hỏi mở III: ý thức, giấc ngủ & tương lai", "NM", 11, "Bộ não cố hiểu chính bộ não. Tới nay tỉ số vẫn nghiêng về phía bộ não.", `
<h2>1. Tâm trí</h2>
${F("f6_con", 128, "Ta đo được mọi thứ trong não khi nhìn màu đỏ, trừ chính cảm giác đỏ.", g => { const K = g.K; return [g.em(44, 60, "🍎", 34), g.ar(68, 48, 92, 48), g.em(120, 60, "🧠", 36), g.pa("M98 78l6 -8l5 14l6 -22l6 26l6 -14l5 4h8", 0, K.R, 2), g.ar(150, 48, 176, 48), g.t(194, 56, "?", { b: 1, z: 30, c: K.R }), g.ar(212, 48, 238, 48), g.ci(284, 46, 28, "#e03131", 0, 0, 0, .85), g.t(44, 106, "vật", { b: 1 }), g.t(120, 106, "xung điện", { b: 1 }), g.t(284, 106, "“cảm giác đỏ”", { b: 1 })]; })}
<p>Năm 2023, hai lí thuyết hàng đầu về ý thức được đem ra thử đối đầu. Kết quả: mỗi bên trúng một phần, không bên nào thắng hẳn.</p>
${H("mind")}
<h2>2. Điều sắp có thể làm được</h2>
${H("fut")}`,
["Chưa ai giải thích được vì sao hoạt động của não tạo ra cảm giác.", "Ngủ rất cần thiết nhưng lí do gốc chưa rõ.", "Tạo tế bào sống hoàn toàn từ hoá chất vẫn chưa làm được."],
[["“Bài toán khó” của ý thức là:", ["đếm neuron", "vì sao xung điện lại thành cảm giác chủ quan", "chụp ảnh não", "chữa đau đầu"], 1, "Tên do David Chalmers đặt năm 1995."], ["Đã có người tạo được tế bào sống hoàn toàn từ hoá chất.", false, "Mới có tế bào mang bộ gene tổng hợp, đặt trong vỏ tế bào có sẵn."], ["Chim có thể cảm nhận từ trường nhờ:", ["nam châm trong đuôi", "protein cryptochrome trong mắt", "điện thoại", "mùi"], 1, "Giả thuyết hàng đầu, chưa chứng minh trọn."], ["Vì sao nhiều nhà khoa học phản đối tạo vi khuẩn soi gương?", ["quá đắt", "hệ miễn dịch có thể không nhận ra chúng", "không đẹp", "không thể viết báo"], 1, "Cảnh báo chung công bố cuối năm 2024."]]),

L("Ý tưởng đã bị thay thế, tuyên bố sụp đổ & bộ tra cứu lớp 6B", "NM", 9, "Trong hơn hai nghìn năm, người ta tin ruồi tự sinh ra từ thịt thối. Một chiếc bình cổ cong đã chấm dứt chuyện đó.", `
<h2>1. Ý tưởng lịch sử</h2>
${F("f6_swan", 136, "Bình cổ thiên nga của Pasteur: không khí vào được, bụi mang vi khuẩn mắc lại ở cổ cong. Nước dùng để nhiều năm vẫn trong.", g => { const K = g.K, f = (x, c) => [g.ci(x, 78, 26, c, K.M, 2, 0, .8), g.bx(x - 7, 38, 14, 18, "", { f: "none", s: K.M })]; return [f(60, "#ffe066"), g.pa("M60 40Q60 14 88 20T118 44Q124 56 136 46", 0, K.M, 5), [0, 1, 2, 3].map(i => g.ci(112 + i * 5, 46 + (i % 2) * 5, 2.2, K.R)), g.t(84, 124, "cổ cong: vẫn trong", { b: 1, c: K.G }), f(250, "#a08030"), [0, 1, 2, 3, 4, 5, 6].map(i => g.ci(238 + (i * 7) % 26, 70 + (i * 5) % 20, 2.4, K.R)), g.ar(250, 8, 250, 34, K.R, 2.4), g.t(290, 22, "bụi rơi", { b: 1, z: 11.5 }), g.t(250, 124, "cổ gãy: đục", { b: 1, c: K.R })]; })}
${H("his")}
<h2>2. Tuyên bố không đứng vững</h2>
${H("cla")}
<h2>3. Tra cứu mọi mục của lớp 6B</h2>
${w("hypo", { set: 6 }, "Gõ từ khoá, hoặc lọc theo nhóm và mức độ chắc chắn.")}
${k.badges(6)}
<h2>4. Bước lên lớp 7</h2>
<p>Mọi sinh vật từng biết đều sống trên cùng một quả cầu đá, sắt và nước, rộng gần mười ba nghìn kilomet. Nó có tim nóng, áo giáp từ và bầu khí quyển mỏng như vỏ táo.</p>
${w("roadmap", { at: 6 })}
${k.next(7)}`,
["Pasteur bác bỏ thuyết tự sinh bằng bình cổ thiên nga.", "DNA, không phải protein, mang gene.", "Vaccine không gây tự kỉ: bài báo gốc là gian lận."],
[["Thí nghiệm nào bác bỏ thuyết tự sinh?", ["bình cổ thiên nga của Pasteur", "cây đậu của Mendel", "tia X của Franklin", "tia lửa của Miller"], 0, "Khoảng năm 1860."], ["Wöhler tổng hợp chất gì năm 1828?", ["DNA", "urea", "insulin", "aspirin"], 1, "Chất hữu cơ đầu tiên làm từ chất vô cơ."], ["Bài báo nói vaccine gây tự kỉ:", ["được xác nhận", "là gian lận và đã bị rút", "chưa ai kiểm tra", "đoạt Nobel"], 1, "Rút năm 2010."], ["Hươu cao cổ có cổ dài vì tổ tiên vươn cổ và truyền lại cho con.", false, "Chọn lọc tự nhiên giữ lại những con sinh ra đã có cổ dài hơn."]])
    ]
  });
})();
