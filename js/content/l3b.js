/* LỘ TRÌNH NHẬP MÔN · LỚP 3B: câu hỏi mở, giả thuyết và ý tưởng đã bị thay thế về nguyên tử & nguyên tố. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, S = k.S, X = k.X, P = k.P, tb = k.tb, ul = k.ul, ol = k.ol, box = k.box, L = k.L;
  k.hypo(3, [
    ["mea", "Phép đo chưa khớp", "Measurements that disagree", "l3b-1"], ["sym", "Đối xứng đang được thử trên nguyên tử", "Symmetries tested with atoms", "l3b-1"],
    ["end", "Tận cùng của bảng tuần hoàn", "The end of the periodic table", "l3b-2"], ["pos", "Tranh luận: xếp vào đâu, gọi là gì", "Placement & definition debates", "l3b-2"], ["exo", "Nguyên tử dự đoán nhưng chưa tạo được", "Predicted atoms not yet made", "l3b-2"],
    ["his", "Ý tưởng đã bị thay thế", "Ideas that were replaced", "l3b-3"], ["cla", "“Nguyên tố” và tuyên bố đã bị bác bỏ", "Refuted elements & claims", "l3b-3"]
  ], [
    ["mea", "Hằng số α: caesium và rubidium cho hai số", "fine-structure constant tension", "đo bằng nguyên tử Cs (2018) và Rb (2020) lệch nhau hơn 5σ; chưa rõ bên nào sai", "q", "α"],
    ["mea", "Bán kính proton", "proton radius puzzle", "hydrogen thường từng cho 0,88 fm, hydrogen muon cho 0,84 fm; các phép đo mới nghiêng hẳn về 0,84", "x", "0,84"],
    ["mea", "Vạch của positronium", "positronium fine-structure anomaly", "một phép đo năm 2020 lệch lí thuyết khoảng 4,5σ; có thể do hiệu ứng thiết bị", "q", "e⁺e⁻"],
    ["mea", "Helium: lí thuyết và phép đo", "helium ionization energy discrepancy", "vài mức năng lượng của helium lệch với tính toán rất chính xác; đang kiểm tra lại cả hai phía", "q", "He"],
    ["mea", "Moment từ của electron", "electron g−2", "đo tới 13 chữ số (2023), khớp lí thuyết; muốn thử sâu hơn phải chờ số α thống nhất", "q", "🧲"],
    ["mea", "Hằng số tự nhiên có trôi không?", "varying constants", "so hai loại đồng hồ nguyên tử nhiều năm: nếu có trôi thì dưới một phần tỉ tỉ mỗi năm", "n", "⏱️"],

    ["sym", "Hydrogen và phản hydrogen có y hệt nhau?", "CPT test with antihydrogen", "vạch 1S–2S giống nhau tới khoảng 2 phần nghìn tỉ; đang đo kĩ hơn", "q", "🪞"],
    ["sym", "Phản nguyên tử rơi đúng 1 g?", "antimatter gravity", "ALPHA-g (2023): rơi xuống, khoảng 0,75 ± 0,2 g; chưa đủ chính xác để nói bằng đúng 1 g", "q", "🍎"],
    ["sym", "Electron có méo không?", "electron electric dipole moment", "phép đo với ion phân tử (2023) thấy electron tròn trong giới hạn cực nhỏ; vài thuyết mới đoán nó hơi méo", "q", "🥚"],
    ["sym", "Vật chất tối làm đồng hồ lệch nhịp", "dark matter and atomic clocks", "nếu có sóng vật chất tối siêu nhẹ, tần số nguyên tử sẽ dao động; chưa thấy", "h", "🌑"],
    ["sym", "Lực thứ năm giữa electron và neutron", "isotope-shift King plot", "đo dịch chuyển đồng vị của calcium, ytterbium để tìm lực mới; độ lệch thấy ở ytterbium có thể do hình dạng hạt nhân", "q", "5"],

    ["end", "Nguyên tố 119 và 120", "ununennium & unbinilium", "RIKEN đang bắn vanadium vào curium; Dubna và Berkeley thử titan, chromium. Tới 2026 chưa công bố thành công", "p", "119"],
    ["end", "Khối g ở chu kì 8", "g-block", "từ khoảng nguyên tố 121 có thể bắt đầu lấp phân lớp 5g; các mô hình chưa thống nhất thứ tự", "p", "5g"],
    ["end", "Giới hạn Z ≈ 173", "supercritical atoms", "qua mốc này, electron trong cùng “chìm” vào biển chân không và có thể sinh positron", "p", "173"],
    ["end", "Oganesson là chất rắn?", "solid oganesson", "tính toán cho rằng nó rắn ở nhiệt độ phòng và là chất bán dẫn, khác hẳn khí hiếm; chưa đủ nguyên tử để thử", "p", "Og"],
    ["end", "Flerovium: kim loại hay gần như khí hiếm?", "flerovium chemistry", "thí nghiệm với vài nguyên tử cho thấy nó dễ bay hơi nhưng vẫn bám được vào vàng", "q", "Fl"],
    ["end", "Nguyên tố siêu nặng trong tự nhiên", "natural superheavy elements", "tìm trong quặng, thiên thạch, tia vũ trụ: chưa có bằng chứng được xác nhận", "n", "🪨"],

    ["pos", "Hydrogen đứng ở đâu?", "position of hydrogen", "trên lithium, trên fluorine, hay đứng riêng: mỗi cách có lí lẽ", "i", "H"],
    ["pos", "Helium: cạnh neon hay trên beryllium?", "position of helium", "theo hoá tính thì cạnh neon, theo cấu hình 1s² thì trên beryllium", "i", "He"],
    ["pos", "Nhóm 3: La–Ac hay Lu–Lr?", "group 3 question", "nhóm làm việc của IUPAC (2021) nghiêng về lutetium và lawrencium; chưa phải quyết định cuối", "i", "3"],
    ["pos", "Đâu là ranh giới á kim?", "metalloid line", "polonium, astatine thường bị tranh cãi; không có định nghĩa chính thức", "i", "Po At"],
    ["pos", "Số oxi hoá cao nhất", "highest oxidation state", "+9 đã thấy ở ion IrO₄⁺ (2014); +10 mới chỉ có trong tính toán", "p", "+9"],
    ["pos", "Nguyên tử to bao nhiêu?", "definition of atomic radius", "đám mây không có mép, nên có nhiều cách định nghĩa: cộng hoá trị, kim loại, van der Waals", "i", "📏"],

    ["exo", "Muonium thật (μ⁺μ⁻)", "true muonium, dimuonium", "phải tồn tại theo QED, sống khoảng 2 phần nghìn tỉ giây; chưa ai thấy", "p", "μ⁺μ⁻"],
    ["exo", "Tauonium (τ⁺τ⁻)", "tauonium", "nguyên tử nhỏ nhất theo QED; đang đề xuất tìm ở máy va chạm electron – positron", "p", "τ⁺τ⁻"],
    ["exo", "Nguyên tử phản helium", "antihelium atom", "hạt nhân phản helium đã có, nhưng chưa ghép được với positron thành nguyên tử", "p", "💫"],
    ["exo", "Laser tia gamma từ positronium", "positronium gamma-ray laser", "cần ngưng tụ rất nhiều positronium lạnh; năm 2024 đã làm lạnh được nó bằng laser", "h", "🔦"],
    ["exo", "Phân tử Rydberg khổng lồ nhiều nguyên tử", "polyatomic Rydberg molecules", "loại hai nguyên tử đã thấy từ 2009; các dạng lớn hơn được dự đoán và đang tìm", "m", "🫧"],

    ["his", "Nguyên tử không chia được", "indivisible atoms", "Democritus, rồi Dalton (1803); đúng phần “có hạt”, sai phần “không chia được”", "x", "⚫"],
    ["his", "Bốn nguyên tố: đất, nước, khí, lửa", "classical elements", "Hi Lạp cổ; giống ba thể và năng lượng hơn là nguyên tố", "x", "🔥"],
    ["his", "Mọi nguyên tử làm từ hydrogen", "Prout's hypothesis", "1815; gần đúng một cách bất ngờ: hạt nhân làm từ proton và neutron", "x", "H"],
    ["his", "Bộ ba và quãng tám", "Döbereiner's triads, Newlands' octaves", "1829 và 1865; những mảnh đầu tiên của bảng tuần hoàn", "x", "🎵"],
    ["his", "Bánh pudding mận", "plum pudding model", "Thomson 1904; bị thí nghiệm lá vàng loại", "x", "🍮"],
    ["his", "Nguyên tử kiểu Sao Thổ", "Saturnian model", "Nagaoka 1904; có lõi nặng ở giữa, nhưng vòng electron không bền", "x", "🪐"],
    ["his", "Nguyên tử hình lập phương", "cubical atom", "Lewis 1916; tiền thân của quy tắc bát tử", "x", "🧊"],
    ["his", "Quỹ đạo tròn và bầu dục", "Bohr & Bohr–Sommerfeld model", "1913–1916; đúng năng lượng hydrogen, sai hình ảnh", "x", "⭕"],

    ["cla", "Coronium", "", "vạch xanh lạ của quầng Mặt Trời (1869); hoá ra là sắt mất 13 electron", "x", "🌞"],
    ["cla", "Nebulium", "", "vạch lục của tinh vân (1864); hoá ra là oxygen mất 2 electron ở môi trường cực loãng", "x", "🌫️"],
    ["cla", "Nguyên tố ether của Mendeleev", "Mendeleev's ether element", "ông đề xuất một nguyên tố nhẹ hơn hydrogen (1902); không có thật", "x", "👻"],
    ["cla", "Nipponium", "", "Ogawa (1908) tưởng là nguyên tố 43; thật ra có lẽ là rhenium, lúc đó chưa ai biết", "x", "Np?"],
    ["cla", "Giả kim: biến chì thành vàng bằng lò lửa", "alchemical transmutation", "phản ứng hoá học không đổi được hạt nhân; máy gia tốc thì làm được, nhưng đắt hơn vàng rất nhiều", "x", "⚗️"],
    ["cla", "“Hydrino”", "", "tuyên bố có hydrogen thấp hơn bậc cơ bản; trái với cơ học lượng tử và không ai độc lập xác nhận", "n", "H?"]
  ]);
  var H = function (g, c) { return k.H(3, g, c); };

  Chem.chapter({
    id: "l3b", icon: "🔭", title: "Lớp 3B · Nguyên tử: câu hỏi mở & giả thuyết",
    desc: "Những phép đo chưa khớp, tận cùng của bảng tuần hoàn, các nguyên tử mới chỉ có trên giấy, chuyện xếp chỗ còn tranh cãi, và những ý tưởng đã bị thay thế. Mỗi mục có nhãn mức độ chắc chắn.",
    lessons: [
L("Câu hỏi mở: khi nguyên tử được đo tới 13 chữ số", "PT", 11, "Nguyên tử là thứ con người đo chính xác nhất. Chính vì thế, một lệch lạc rất nhỏ cũng có thể là dấu hiệu của vật lí mới.", `
${moi(["<b>Hằng số cấu trúc tinh tế α</b>: con số cho biết lực điện từ mạnh bao nhiêu, khoảng 1/137,036.", "<b>σ (sigma)</b>: mức chắc chắn; 5σ mới gọi là phát hiện."])}
<h2>1. Những phép đo chưa khớp</h2>
<p>Hai nhóm đo cùng một hằng số α bằng hai loại nguyên tử và ra hai số khác nhau ở chữ số thứ mười. Một bên có lỗi chưa tìm ra, hoặc có điều gì đó ta chưa hiểu.</p>
${F("b3_alpha", 124, "Hai phép đo 1/α rất chính xác nhưng không chồng lên nhau.", g => { const K = g.K; return [g.ln(20, 78, 320, 78, K.M, 2), g.bx(66, 40, 60, 30, "Rb\n2020", { f: "#e8590c", o: .25, s: "#e8590c", b: 1, z: 11.5 }), g.bx(206, 40, 66, 30, "Cs\n2018", { f: "#1c7ed6", o: .25, s: "#1c7ed6", b: 1, z: 11.5 }), g.ln(96, 72, 96, 84, "#e8590c", 3), g.ln(239, 72, 239, 84, "#1c7ed6", 3), g.ar(130, 55, 202, 55, K.R, 2), g.ar(202, 55, 130, 55, K.R, 2), g.t(166, 46, "> 5σ", { b: 1, c: K.R }), g.t(96, 100, "137,035 999 206", { z: 11 }), g.t(239, 100, "137,035 999 046", { z: 11 }), g.t(170, 118, "1 / α", { b: 1 }), g.t(170, 18, "cùng một hằng số, hai câu trả lời", { b: 1 })]; })}
${H("mea")}
<h2>2. Dùng nguyên tử để thử các đối xứng</h2>
<p>Máy gia tốc khổng lồ tìm hạt mới bằng năng lượng. Nguyên tử tìm bằng độ chính xác, và chỉ cần một căn phòng.</p>
${H("sym")}
${box("Vì sao đo chính xác lại quan trọng?", "Năm 1947, một lệch lạc nhỏ của hydrogen (dịch chuyển Lamb) đã mở đường cho điện động lực học lượng tử, lí thuyết chính xác nhất con người có.")}`,
["Hai phép đo α bằng Cs và Rb lệch nhau hơn 5σ, chưa rõ vì sao.", "Hydrogen và phản hydrogen giống nhau trong mọi phép đo tới nay.", "Chưa thấy hằng số tự nhiên nào trôi theo thời gian."],
[["Vấn đề đang mở về hằng số α là gì?", ["không ai đo được", "hai phép đo rất chính xác cho hai số khác nhau", "nó bằng 0", "nó thay đổi mỗi ngày"], 1, "Caesium 2018 và rubidium 2020 lệch hơn 5σ."], ["Phản hydrogen rơi thế nào theo thí nghiệm năm 2023?", ["bay lên", "rơi xuống, nhưng chưa đo đủ chính xác để nói đúng 1 g", "đứng yên", "biến mất trước khi rơi"], 1, "Kết quả khoảng 0,75 ± 0,2 g."], ["Đã có bằng chứng chắc chắn rằng electron bị méo.", false, "Mọi phép đo cho thấy nó tròn trong giới hạn rất nhỏ."], ["Dịch chuyển Lamb năm 1947 dẫn tới lí thuyết nào?", ["thuyết tương đối", "điện động lực học lượng tử (QED)", "thuyết tiến hoá", "thuyết dây"], 1, "Một lệch lạc nhỏ mở ra cả một ngành."]]),

L("Tận cùng của bảng & những nguyên tử chỉ có trên giấy", "PT", 11, "Bảng tuần hoàn dừng ở 118 vì ta mới làm được tới đó, không phải vì tự nhiên cấm.", `
${moi(["<b>Chu kì 8</b> (period 8): hàng tiếp theo của bảng, bắt đầu từ nguyên tố 119.", "<b>Khối g</b> (g-block): 18 ô mới, chưa nguyên tố nào thuộc về."])}
<h2>1. Đi tiếp thì gặp gì?</h2>
${F("b3_end", 132, "Hàng thứ tám của bảng tuần hoàn còn trống. Con số 173 là giới hạn được tính cho electron, chưa ai kiểm tra được.", g => { const K = g.K; return [g.bx(8, 24, 118, 30, "tới 118: đã có", { f: K.G, o: .25, s: K.G, b: 1 }), g.bx(130, 24, 40, 30, "119\n120", { f: K.Y, o: .25, s: K.Y, b: 1, z: 11, d: 1 }), g.bx(174, 24, 80, 30, "khối g ?", { f: "#ae3ec9", o: .2, s: "#ae3ec9", b: 1, d: 1 }), g.bx(258, 24, 48, 30, "?", { b: 1, d: 1 }), g.ln(312, 12, 312, 76, K.R, 3, 1), g.t(312, 92, "Z ≈ 173", { a: "m", b: 1, z: 11, c: K.R }), g.t(150, 18, "đang bắn thử", { z: 11, b: 1, c: K.Y }), g.t(222, 74, "chỉ có trên giấy", { z: 11, c: K.M }), g.t(170, 122, "mỗi bước cần hàng tháng bắn phá để được một nguyên tử", { z: 11.5, c: K.M })]; })}
${H("end")}
<h2>2. Xếp vào đâu, gọi là gì?</h2>
<p>Đây không phải chuyện thiếu dữ liệu. Mọi người đồng ý về số đo, nhưng khác nhau về cách sắp xếp.</p>
${H("pos")}
<h2>3. Nguyên tử dự đoán nhưng chưa tạo được</h2>
${H("exo")}`,
["Nguyên tố 119 và 120 đang được thử tạo; tới 2026 chưa công bố thành công.", "Vị trí của H, He và nhóm 3 còn tranh luận vì mỗi cách xếp có lí riêng.", "Các nguyên tử như μ⁺μ⁻ phải tồn tại theo lí thuyết nhưng chưa ai thấy."],
[["Nguyên tố 119 sẽ mở đầu chu kì mấy?", { num: 8 }, "Nó đứng dưới francium."], ["Vì sao vị trí của helium gây tranh cãi?", ["chưa đo được khối lượng", "cấu hình 1s² giống nhóm 2 nhưng hoá tính giống khí hiếm", "nó phóng xạ", "nó chưa có tên"], 1, "Hai tiêu chí cho hai chỗ đứng khác nhau."], ["Khối g bắt đầu có nguyên tố thật chưa?", ["rồi, từ 1990", "chưa, dự đoán từ khoảng Z = 121", "có 18 nguyên tố", "chỉ có trên Mặt Trời"], 1, "Chưa ai tạo được nguyên tố nào quá 118."], ["Đã tìm thấy nguyên tố siêu nặng trong quặng tự nhiên.", false, "Mọi tuyên bố tới nay đều không được xác nhận."]]),

L("Ý tưởng đã bị thay thế & bộ tra cứu lớp 3B", "NM", 9, "Coronium, nebulium, nguyên tử hình khối lập phương: mỗi ý tưởng sai đều dạy ta một điều.", `
<h2>1. Ý tưởng lịch sử</h2>
${H("his")}
<h2>2. “Nguyên tố” không có thật</h2>
<p>Hai vạch sáng lạ trên trời từng được đặt tên thành nguyên tố mới. Hoá ra đó là sắt và oxygen quen thuộc, nhưng bị lột mất nhiều electron.</p>
${F("b3_cor", 118, "Coronium chính là sắt mất 13 electron vì quầng Mặt Trời nóng hơn một triệu độ.", g => { const K = g.K; return [g.ball(50, 44, 24, "#b35a1f", "Fe"), g.t(50, 88, "26 electron", { b: 1 }), g.ar(84, 44, 136, 44, K.R, 2.4), g.t(110, 34, "> 10⁶ °C", { z: 11, b: 1, c: K.R }), g.ball(166, 44, 14, "#b35a1f", "Fe¹³⁺", { z: 10 }), g.t(166, 88, "còn 13", { b: 1 }), g.wv(188, 44, 262, 44, "#2f9e44", 5, 12, { h: 1 }), g.t(300, 42, "vạch lục\n530,3 nm", { b: 1, z: 11.5, c: "#2f9e44" }), g.t(170, 112, "không cần nguyên tố mới nào", { z: 11.5, c: K.M })]; })}
${H("cla")}
<h2>3. Tra cứu mọi mục của lớp 3B</h2>
${w("hypo", { set: 3 }, "Gõ từ khoá, hoặc lọc theo nhóm và mức độ chắc chắn.")}
${k.badges(3)}
<h2>4. Bước lên lớp 4</h2>
<p>Một nguyên tử đứng một mình thì hiếm. Phần lớn thích nắm tay nhau. Câu hỏi mở màn lớp 4: vì sao hai nguyên tử hydrogen gặp nhau lại dính, còn hai nguyên tử helium thì không?</p>
${w("roadmap", { at: 3 })}
${k.next(4)}`,
["Ý tưởng bị thay thế khi có phép đo tốt hơn.", "Coronium là Fe¹³⁺, nebulium là O²⁺.", "Phản ứng hoá học không biến được chì thành vàng."],
[["Coronium thật ra là gì?", ["nguyên tố nhẹ hơn hydrogen", "sắt mất 13 electron", "một loại vàng", "helium"], 1, "Edlén và Grotrian giải ra khoảng năm 1940."], ["Vì sao lò lửa không biến chì thành vàng?", ["lửa chưa đủ nóng một chút", "phản ứng hoá học không đổi được số proton", "thiếu oxygen", "chì quá mềm"], 1, "Phải đổi hạt nhân, cần năng lượng gấp hàng triệu lần."], ["Mẫu nào bị thí nghiệm lá vàng loại bỏ?", ["bánh pudding mận", "mẫu Bohr", "đám mây", "bộ ba"], 0, "Hạt α bật ngược chứng tỏ có hạt nhân."], ["Ý tưởng “mọi nguyên tử làm từ hydrogen” của Prout hoàn toàn vô nghĩa.", false, "Nó gần đúng: hạt nhân làm từ proton và neutron."]])
    ]
  });
})();
