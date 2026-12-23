/* LỘ TRÌNH NHẬP MÔN · LỚP 2B: câu hỏi mở, giả thuyết và ý tưởng đã bị bác bỏ về hạt nhân.
 * Danh mục lấy từ hypo2.js (Chem.HYPO2) để bài học và bộ tra cứu luôn khớp nhau. */
(function () {
  var Chem = window.Chem, w = Chem.w, f = Chem.f, ph = Chem.ph, moi = Chem.newWords, H = Chem.HYPO2.list;

  Chem.chapter({
    id: "nhangt", icon: "🔭", title: "Lớp 2B · Hạt nhân: câu hỏi mở & giả thuyết",
    desc: "Những gì CHƯA được chứng minh về proton, neutron và hạt nhân: câu hỏi chưa có lời giải, đảo bền, hạt nhân chỉ gồm neutron, vật chất quark, công nghệ chưa thành, cùng các tuyên bố đã bị bác bỏ. Mỗi mục đều ghi rõ mức độ chắc chắn.",
    lessons: [
      {
        title: "Câu hỏi mở: đã đo được nhưng chưa hiểu", level: "PT", min: 12, tags: "cau hoi mo spin proton tuoi tho neutron EMC lithium qua trinh r da neutron",
        lead: "Hạt nhân đã được nghiên cứu hơn một thế kỉ. Vậy mà ngay cả proton, hạt nhân đơn giản nhất, vẫn còn giữ bí mật.",
        body: `
${moi(["<b>Câu hỏi mở</b> (open question): hiện tượng đo được rõ ràng nhưng chưa có lời giải được đồng thuận.", "<b>σ (sigma)</b>: mức chắc chắn của một phép đo; 3σ là “có bằng chứng”, 5σ mới gọi là “phát hiện”."])}
<h2>1. Bên trong proton và neutron</h2>
<p>Ta biết proton có spin ½, nhưng cộng spin của các quark lại chỉ được khoảng 30 %. Phần còn lại phải đến từ gluon và chuyển động quay của chúng. Máy va chạm electron – ion (Electron–Ion Collider) đang được xây ở Brookhaven để đo điều này.</p>
${f("spin3")}
${f("nuc8")}
${H("nuc")}
<h2>2. Lực hạt nhân & cấu trúc</h2>
${f("emc2")}
${f("str10")}
${H("str2")}
<h2>3. Hạt nhân trong vũ trụ</h2>
${f("lith")}
${f("ast10")}
${H("ast")}
<div class="callout key"><b>Vì sao điều này quan trọng?</b>Nhiều câu hỏi nối hạt nhân với bầu trời: lớp da neutron của chì cho biết sao neutron to bao nhiêu; phản ứng ¹²C + α quyết định vũ trụ có bao nhiêu carbon và oxygen.</div>`,
        key: ["Spin của các quark chỉ góp khoảng 30 % spin proton.", "Hai cách đo tuổi thọ neutron cho hai đáp số, 878 s và 888 s, chưa rõ vì sao.", "Vụ Nổ Lớn đáng ra phải tạo lithium-7 nhiều gấp khoảng 3 lần lượng thấy được.", "Câu đố bán kính proton gần như đã giải xong: 0,84 fm."],
        quiz: [
          { q: "Spin của các quark góp khoảng bao nhiêu phần spin của proton?", o: ["100 %", "70 %", "30 %", "0 %"], a: 2, e: "Phần còn lại đến từ gluon và chuyển động quay, vẫn đang được đo." },
          { q: "Kết quả ở mức 3σ được gọi là:", o: ["phát hiện", "bằng chứng", "chứng minh toán học", "sai lầm"], a: 1, e: "Vật lí hạt chỉ gọi là “phát hiện” từ 5σ trở lên." },
          { q: "“Bài toán lithium” nói rằng:", o: ["pin lithium hay hỏng", "Vụ Nổ Lớn đáng ra tạo nhiều ⁷Li hơn lượng ta thấy", "lithium không tồn tại trong sao", "lithium nặng hơn chì"], a: 1, e: "Lí thuyết cho gấp khoảng 3 lần lượng đo được ở các sao già." },
          { q: "Câu đố bán kính proton hiện:", o: ["hoàn toàn chưa rõ", "gần như đã giải, giá trị nhỏ ≈ 0,84 fm thắng", "đã giải, giá trị lớn thắng", "bị bỏ quên"], a: 1, e: "Phép đo trên hydrogen năm 2026 cho 0,8406 fm, khớp nguyên tử muon." },
          { q: "Mép neutron của bản đồ hạt nhân đã được đo cho mọi nguyên tố.", tf: false, e: "Mới chắc chắn tới neon (Z = 10)." }
        ]
      },
      {
        title: "Đảo bền & tận cùng của bảng tuần hoàn", level: "PT", min: 11, tags: "dao ben nguyen to 119 120 sieu nang Feynmanium Z 173 banh vong tan cung bang tuan hoan",
        lead: "Ở đâu đó phía sau oganesson, có thể có những nguyên tố sống hàng phút, hàng ngày, thậm chí lâu hơn. Chưa ai tới được đó.",
        body: `
${moi(["<b>Đảo bền</b> (island of stability): vùng hạt nhân siêu nặng được dự đoán bền hơn hẳn xung quanh.", "<b>Vỏ đầy kế tiếp</b>: sau 82 proton và 126 neutron, số ma thuật tiếp theo có thể là 114, 120 hoặc 126 proton và 184 neutron."])}
<h2>1. Vì sao có thể có một hòn đảo?</h2>
<p>Hạt nhân nặng muốn vỡ vì lực đẩy điện. Nhưng nếu số proton và neutron làm đầy vỏ, liên kết thêm đủ để chống lại. Các hạt nhân đã tạo ra cho thấy đúng xu hướng: càng thêm neutron về phía 184, càng sống lâu. ²⁷⁷Cn sống chưa tới 1 mili giây, ²⁸⁵Cn cỡ nửa phút.</p>
${f("island")}
${w("nucmap", { Z: 112, A: 285, view: "d", by: "t" }, "Bật chế độ bán rã và nhìn góc trên bên phải: đi sang phải (thêm neutron), màu chuyển dần về phía sống lâu.")}
${f("cnlive")}
<h2>2. Danh mục</h2>
${f("she15")}
${H("she")}
<h2>3. Khó ở chỗ nào?</h2>
<p>Muốn tới 184 neutron cần nhiên liệu rất giàu neutron, mà các hạt nhân đem bắn vào nhau đều thiếu neutron. Xác suất thành công cũng cực nhỏ: tạo nguyên tố 118 có khi phải bắn hàng tháng mới được một nguyên tử.</p>
${f("neutdef")}`,
        key: ["Xu hướng sống lâu dần khi thêm neutron ủng hộ ý tưởng đảo bền, nhưng chưa ai tới được tâm đảo.", "Tâm đảo có thể ở Z = 114, 120 hoặc 126, N ≈ 184, tuỳ mô hình.", "Nguyên tố 119 và 120 đang được tìm, tới 2026 chưa công bố thành công.", "Giới hạn cuối cùng của bảng tuần hoàn vẫn chưa biết."],
        quiz: [
          { q: "Số neutron nào được dự đoán là tâm của đảo bền?", num: 184, tol: 0, e: "Hầu hết mô hình cho N = 184 là vỏ đầy tiếp theo." },
          { q: "Bằng chứng ủng hộ đảo bền là:", o: ["đã tạo được nguyên tố bền Z = 126", "chu kì bán rã tăng khi thêm neutron", "nguyên tố siêu nặng có nhiều trong đất", "các nguyên tố siêu nặng không phóng xạ"], a: 1, e: "Ví dụ copernicium: từ dưới 1 ms tới cỡ nửa phút." },
          { q: "Nguyên tố 119 đã được công nhận.", tf: false, e: "Chưa. Các thí nghiệm ở RIKEN tới 2026 chưa công bố tìm thấy." },
          { q: "Vì sao con số 137 KHÔNG phải giới hạn thật của bảng tuần hoàn?", o: ["vì hạt nhân có kích thước, không phải một điểm", "vì 137 là số lẻ", "vì electron rất nặng", "vì đã tạo được nguyên tố 140"], a: 0, e: "Tính với hạt nhân có kích thước thật, giới hạn lùi tới khoảng Z = 173." },
          { q: "Khó khăn lớn nhất để tới tâm đảo bền là:", o: ["thiếu tiền", "hạt nhân đem bắn thiếu neutron", "thiếu điện", "trọng lực"], a: 1, e: "Kết quả ghép luôn thiếu neutron so với N = 184." }
        ]
      },
      {
        title: "Hạt nhân toàn neutron, hình dạng lạ & phân rã chưa ai thấy", level: "DC", min: 11, tags: "tetraneutron dineutron bong bong alpha Efimov hai alpha NEEC hai beta khong neutrino",
        lead: "Có thể có một “nguyên tố số 0” gồm toàn neutron không? Câu trả lời ngắn: chưa thấy loại nào bền, nhưng có những dấu hiệu rất thú vị.",
        body: `
${moi(["<b>Cộng hưởng</b> (resonance): trạng thái tồn tại trong chớp mắt, hiện ra như một đỉnh trong dữ liệu.", "<b>Trạng thái liên kết</b> (bound state): dính nhau thật sự, cần năng lượng mới tách ra được."])}
<h2>1. Chỉ có neutron</h2>
<p>Năm 2022, một nhóm bắn ⁸He vào proton và thấy bốn neutron bay ra cùng nhau với một đỉnh rõ ở 2,37 MeV. Đỉnh thì chắc chắn; đó có phải là một “hạt” bốn neutron hay chỉ là chúng kéo nhau lúc rời đi thì các nhà lí thuyết chưa thống nhất.</p>
${f("tetra")}
${f("neu5")}
${H("neu")}
<h2>2. Hình dạng & trạng thái lạ</h2>
${f("shp10")}
${H("shp")}
<h2>3. Kiểu phân rã chưa ai thấy</h2>
<p>Nhiều hạt nhân ta gọi là “bền” chỉ đơn giản là chưa ai thấy chúng rã. Danh sách dưới đây gồm cả những phân rã gần như chắc chắn có mà chưa đủ kiên nhẫn để bắt gặp.</p>
${f("dec8")}
${H("dec")}`,
        key: ["Hai neutron không liên kết; bốn neutron cho đỉnh rõ (2022) nhưng bản chất còn tranh luận.", "Vài hình dạng lạ có bằng chứng (bong bóng ³⁴Si), vài hình chỉ là dự đoán (bốn mặt, siêu biến dạng bậc ba).", "Phân rã hai beta không neutrino nếu tìm thấy sẽ chứng minh neutrino là phản hạt của chính nó.", "“Bền” đôi khi chỉ có nghĩa là chưa ai thấy nó rã."],
        quiz: [
          { q: "Thí nghiệm năm 2022 về bốn neutron thấy:", o: ["hạt nhân bền của bốn neutron", "một đỉnh rõ, bản chất còn tranh luận", "không thấy gì", "bốn proton"], a: 1, e: "Đỉnh ở 2,37 MeV; là cộng hưởng thật hay tương quan thì chưa chắc." },
          { q: "Hai neutron dính với nhau thành hạt nhân bền.", tf: false, e: "Lực hạt nhân giữa hai neutron chỉ thiếu một chút là đủ." },
          { q: "Nếu thấy phân rã hai beta KHÔNG neutrino, ta sẽ biết:", o: ["neutrino là phản hạt của chính nó", "electron có quark", "proton rã nhanh", "vũ trụ đứng yên"], a: 0, e: "Hai neutrino chỉ triệt tiêu nhau được nếu chúng là phản hạt của chính mình." },
          { q: "Hạt nhân ³⁴Si nổi tiếng vì có dấu hiệu:", o: ["rỗng ở giữa (thiếu proton)", "hình vuông", "bền tuyệt đối", "không có neutron"], a: 0, e: "Bằng chứng gián tiếp, công bố năm 2016." },
          { q: "Trạng thái Efimov đã được thấy ở đâu?", o: ["trong nguyên tử lạnh, chưa thấy trong hạt nhân", "trong hạt nhân uranium", "trên Mặt Trăng", "chưa ở đâu"], a: 0, e: "Khí nguyên tử caesium cực lạnh, năm 2006." }
        ]
      },
      {
        title: "Quark lạ, vật chất quark & lõi sao neutron", level: "DC", min: 12, tags: "dibaryon strangelet vat chat quark la sao quark sieu dan mau mi hat nhan hyperon diem toi han",
        lead: "Nếu nén vật chất tới mức nucleon chồng lên nhau, chuyện gì xảy ra? Câu trả lời nằm trong lõi sao neutron, nơi chưa ai nhìn thấy.",
        body: `
${moi(["<b>Dibaryon</b>: hạt gồm sáu quark.", "<b>Vật chất quark lạ</b> (strange quark matter): “súp” quark u, d, s.", "<b>Phương trình trạng thái</b> (equation of state): vật chất chống lại sức nén mạnh đến đâu."])}
<h2>1. Hạt nhân có hạt lạ & nhiều quark</h2>
${f("sqmat")}
${f("sqm13")}
${H("sqm")}
<div class="callout key"><b>Strangelet có nguy hiểm không?</b>Trước khi bật RHIC và LHC, các nhà vật lí đã xem xét khả năng này và kết luận là an toàn: tia vũ trụ đã va vào Mặt Trăng với năng lượng lớn hơn suốt hàng tỉ năm mà Mặt Trăng vẫn còn đó.</div>
<h2>2. Vật chất cực đặc & cực nóng</h2>
<p>Sóng hấp dẫn, kính tia X NICER và va chạm hạt nhân đang cùng nhau thu hẹp các đáp án về lõi sao neutron.</p>
${f("phase")}
${f("dns12")}
${H("dns")}`,
        key: ["Hạt H, strangelet, sao quark đều là giả thuyết; strangelet đã tìm nhiều nơi mà không thấy.", "Bí ẩn hyperon: hyperon phải làm sao neutron mềm đi, nhưng có sao nặng trên 2 lần Mặt Trời.", "Mì hạt nhân được mọi tính toán dự đoán, nhưng chưa ai thấy trực tiếp.", "Điểm tới hạn của QCD đang được tìm ở RHIC."],
        quiz: [
          { q: "Strangelet là:", o: ["một loại sao", "mẩu vật chất quark có quark lạ, mới là giả thuyết", "tên của neutron", "một loại mì"], a: 1, e: "Chưa ai thấy nó, dù đã tìm trong tia vũ trụ, đất Mặt Trăng và máy va chạm." },
          { q: "“Mì hạt nhân” được dự đoán ở đâu?", o: ["trong lò phản ứng", "vỏ trong của sao neutron", "tâm Trái Đất", "nhà bếp"], a: 1, e: "Ở đó hạt nhân bị ép thành khối, thanh và tấm." },
          { q: "Bí ẩn hyperon nảy sinh vì:", o: ["có sao neutron nặng trên 2 lần Mặt Trời", "sao neutron rất sáng", "hyperon không tồn tại", "sao neutron không quay"], a: 0, e: "Nếu lõi có hyperon, sao phải mềm hơn và không nặng được đến thế." },
          { q: "Siêu dẫn màu đã được tạo trong phòng thí nghiệm.", tf: false, e: "Chưa; cần mật độ rất cao mà lại lạnh, chỉ có thể có trong sao neutron." },
          { q: "Một dibaryon gồm bao nhiêu quark?", num: 6, tol: 0, e: "Hai baryon, mỗi baryon 3 quark." }
        ]
      },
      {
        title: "Luật đang được thử & công nghệ chưa thành", level: "PT", min: 10, tags: "hang so tu nhien X17 LNT lieu thap dien nhiet hach tritium p-B11 muon graser rac hat nhan",
        lead: "Một số ý tưởng đúng về vật lí nhưng chưa làm được trên thực tế. Số khác đang được đặt lên bàn cân.",
        body: `
${moi(["<b>Hoà vốn</b> (break-even): thu về bằng năng lượng đã cấp.", "<b>LNT</b> (linear no-threshold): giả định rằng liều nhỏ đến đâu cũng có rủi ro, tỉ lệ thuận với liều."])}
<h2>1. Những luật đang được thử</h2>
<p>Lò tự nhiên Oklo là một phép thử bất ngờ: tỉ lệ đồng vị samari để lại cho thấy hằng số cấu trúc tinh tế 2 tỉ năm trước gần như y hệt ngày nay.</p>
${f("okloc")}
${f("law6")}
${H("law")}
<h2>2. Công nghệ chưa thành</h2>
${f("tec8")}
${H("tec")}
<div class="callout key"><b>Đọc tin tức cho đúng</b>Khi báo viết “nhiệt hạch đã có lãi”, hãy hỏi: lãi so với cái gì? Năng lượng laser chiếu vào, hay toàn bộ điện của nhà máy? Hai câu trả lời khác nhau khoảng trăm lần.</div>
${f("qprof")}`,
        key: ["Chưa thấy hằng số tự nhiên nào thay đổi theo thời gian.", "Rủi ro của liều bức xạ rất thấp (dưới khoảng 100 mSv) quá nhỏ để đo chắc; luật lệ chọn cách thận trọng.", "Nhiệt hạch đã thu hơn năng lượng laser, nhưng chưa có nhà máy điện.", "Nhiệt hạch nhờ muon có thật nhưng không có lãi."],
        quiz: [
          { q: "Lò tự nhiên Oklo giúp kiểm tra điều gì?", o: ["hằng số tự nhiên có đổi theo thời gian không", "tuổi của Mặt Trời", "vận tốc ánh sáng trong nước", "khối lượng electron"], a: 0, e: "Tỉ lệ đồng vị samari ở đó rất nhạy với các hằng số." },
          { q: "Mô hình LNT giả định:", o: ["liều nhỏ hoàn toàn vô hại", "rủi ro tỉ lệ thuận với liều, kể cả liều rất nhỏ", "bức xạ có lợi", "chỉ liều lớn mới đáng lo"], a: 1, e: "Đây là lựa chọn thận trọng, chưa được chứng minh chắc ở liều rất thấp." },
          { q: "Nhiệt hạch nhờ muon không dùng để phát điện vì:", o: ["nó không có thật", "tạo muon tốn hơn năng lượng thu về", "nó quá nóng", "nó cần uranium"], a: 1, e: "Mỗi muon chỉ xúc tác được khoảng trăm lần trước khi mất đi." },
          { q: "Phản ứng p + ¹¹B hấp dẫn vì:", o: ["gần như không sinh neutron", "chạy ở nhiệt độ phòng", "dùng được nước biển thay lò", "đã phát điện"], a: 0, e: "Nhưng nó cần nóng gấp khoảng 10 lần D – T." },
          { q: "Đã có bằng chứng chắc chắn rằng hằng số tự nhiên thay đổi theo thời gian.", tf: false, e: "Các phép đo cho thấy nếu có thì cực kì nhỏ." }
        ]
      },
      {
        title: "Ý tưởng đã bị thay thế & tuyên bố không lặp lại được", level: "NM", min: 9, tags: "nhiet hach lanh tia N nguyen to 118 bac bo lich su mo hinh Thomson",
        lead: "Khoa học tiến lên cả nhờ những điều sai được phát hiện. Đây là các bài học đắt giá của ngành hạt nhân.",
        body: `
${moi(["<b>Tái lập</b> (reproducibility): người khác làm lại thí nghiệm và thấy cùng kết quả.", "<b>Bị rút lại</b> (retracted): tác giả hoặc tạp chí thu hồi công bố."])}
<h2>1. Ý tưởng lịch sử đã bị thay thế</h2>
<p>Những ý tưởng này từng hợp lí với dữ liệu thời đó. Chúng được thay khi có thí nghiệm tốt hơn.</p>
${f("his6")}
${H("his")}
<h2>2. Tuyên bố không lặp lại được</h2>
${f("cla10")}
${H("cla")}
<div class="callout key"><b>Chuyện nhiệt hạch lạnh, bản mới</b>Năm 2025, một nhóm ở Canada công bố trên Nature rằng nạp thêm deuterium vào palladium bằng điện hoá làm phản ứng nhiệt hạch tăng khoảng 15 %. Nhưng họ <b>bắn chùm ion</b> vào kim loại, và năng lượng thu vẫn nhỏ hơn cấp rất nhiều. Đó là nhiệt hạch bình thường, không phải “nhiệt hạch lạnh” của năm 1989.</div>
${f("d2025")}
<h2>3. Cách phân biệt</h2>
<ol><li>Nhóm khác có làm lại được không?</li><li>Phép đo có đủ nhạy, có đối chứng không?</li><li>Dữ liệu gốc có mở cho người khác xem không?</li><li>Kết quả có mạnh lên khi thêm dữ liệu, hay yếu đi?</li></ol>
${f("check4")}`,
        key: ["Một kết quả chỉ được tin khi nhóm khác lặp lại được.", "Nhiệt hạch lạnh (1989) không lặp lại được, kể cả trong lần thử công phu công bố năm 2019.", "Công bố nguyên tố 118 năm 1999 bị rút lại; nguyên tố thật được tạo ở Dubna từ 2002."],
        quiz: [
          { q: "Vì sao nhiệt hạch lạnh 1989 bị bác?", o: ["quá đắt", "không ai lặp lại được một cách tin cậy", "vì nguy hiểm", "vì dùng uranium"], a: 1, e: "Nhóm do Google tài trợ thử lại, công bố năm 2019, cũng không thấy bằng chứng." },
          { q: "Mô hình “bánh pudding mận” bị thí nghiệm nào bác bỏ?", o: ["lá vàng", "giọt dầu", "Mössbauer", "Oklo"], a: 0, e: "Hạt α bật ngược cho thấy điện tích dương gom vào một lõi nhỏ." },
          { q: "Một kết quả lạ đáng tin hơn khi:", o: ["lên báo nhiều", "nhiều nhóm độc lập cùng thấy", "tác giả nổi tiếng", "chỉ đo một lần"], a: 1, e: "Tái lập độc lập là tiêu chuẩn vàng." },
          { q: "Tia N là một loại tia có thật.", tf: false, e: "Năm 1903 nhiều người “thấy” nó, nhưng đó là ảo giác của người quan sát." }
        ]
      },
      {
        title: "Tổng kết 2B: tra cứu mọi câu hỏi mở & giả thuyết", level: "NM", min: 8, tags: "tong ket lop 2B tra cuu gia thuyet danh muc hat nhan",
        lead: "Mọi câu hỏi mở, giả thuyết và tuyên bố đã bị bác bỏ của lớp 2B, trong một bộ tra cứu.",
        body: `${f("map2b")}

<h2>1. Bộ tra cứu</h2>
${w("hypo", { set: 2 }, "Gõ tiếng Việt (có dấu hoặc không) hay tiếng Anh. Chạm tên nhóm để mở bài học.")}
<h2>2. Đọc nhãn thế nào</h2>
<table><tr><th>Nhãn</th><th>Nghĩa là</th></tr>
<tr><td>${Chem.HYPO2.badge("q")}</td><td>đo được rồi nhưng chưa hiểu, hoặc các phép đo chưa khớp nhau</td></tr>
<tr><td>${Chem.HYPO2.badge("p")}</td><td>lí thuyết đã kiểm chứng nói phải có, chỉ là chưa làm hoặc chưa thấy được</td></tr>
<tr><td>${Chem.HYPO2.badge("m")}</td><td>có dữ liệu ủng hộ, nhưng chưa tới mức chắc chắn</td></tr>
<tr><td>${Chem.HYPO2.badge("h")}</td><td>ý tưởng hợp lí, chưa có bằng chứng thực nghiệm</td></tr>
<tr><td>${Chem.HYPO2.badge("i")}</td><td>cùng một dữ liệu, nhiều cách hiểu</td></tr>
<tr><td>${Chem.HYPO2.badge("n")}</td><td>đã tìm kĩ mà không thấy, hoặc trái với dữ liệu</td></tr>
<tr><td>${Chem.HYPO2.badge("x")}</td><td>đã có lời giải, đã bị thay thế hoặc bị bác bỏ</td></tr></table>
<div class="callout key"><b>Danh mục này có “hết” không?</b>Không danh mục nào hết được: mỗi năm có hàng trăm bài báo đề xuất ý tưởng mới. Ở đây là những ý có tên riêng và hay được nhắc đến, tính tới cuối năm 2026.</div>
<h2>3. Vài giả thuyết của lớp 1 cũng liên quan</h2>
<p>Phân rã proton, hai beta không neutrino, axion và hạt X17 nằm ở ranh giới giữa hai lớp. Xem thêm <a href="#/lesson/hatcobangt-4">bộ tra cứu của lớp 1</a>.</p>
<h2>4. Bước lên lớp 3</h2>
<p>Hạt nhân đã xong. Giờ hãy đặt electron quanh nó: ta được <b>nguyên tử</b>, và từ đó là toàn bộ hoá học. Câu hỏi mở màn lớp 3: electron mang điện âm bị hạt nhân dương hút rất mạnh, vậy vì sao nó không rơi vào hạt nhân?</p>
<p class="hint">Lớp 3 chưa được soạn. Trong lúc chờ, bạn có thể xem chương “Nguyên tử” và “Lớp vỏ electron” ở phần sau.</p>`,
        key: ["Mỗi mục có nhãn mức độ chắc chắn, từ “đang mở” tới “đã khép lại”.", "Danh mục gồm các ý có tên riêng, tính tới cuối năm 2026; không danh mục nào hết hẳn.", "“Bị bác bỏ” cũng là kiến thức: nó cho biết điều gì không đúng."],
        quiz: [
          { q: "Nhãn “Dự đoán chắc, chưa thấy” hợp với mục nào?", o: ["nguyên tố 119", "tia N", "bánh pudding mận", "nhiệt hạch lạnh"], a: 0, e: "Không có gì cấm nguyên tố 119; chỉ là chưa tạo được." },
          { q: "Nhãn “Có ứng viên / bằng chứng gián tiếp” nghĩa là:", o: ["đã chắc chắn", "có dữ liệu ủng hộ nhưng chưa tới mức chắc chắn", "đã sai", "chưa ai nghĩ tới"], a: 1, e: "Ví dụ: bốn neutron, đảo bền." },
          { q: "Danh mục này chứa mọi giả thuyết từng được viết ra.", tf: false, e: "Không danh mục nào làm được vậy; đây là các ý có tên riêng và hay được nhắc." },
          { q: "Lớp 3 sẽ thêm gì vào hạt nhân?", o: ["electron", "quark top", "vật chất tối", "gluon"], a: 0, e: "Hạt nhân + electron = nguyên tử." }
        ]
      }
    ]
  });
})();
