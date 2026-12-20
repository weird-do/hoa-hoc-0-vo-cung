/* BỔ SUNG 1: Đo lường & phương pháp; danh pháp vô cơ; điện tích hình thức & năng lượng mạng;
 * nhiệt hoá học (nguyên lí I, Hess); thuyết động học & khí thực; lỏng – rắn; dung dịch */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== ĐO LƯỜNG & PHƯƠNG PHÁP KHOA HỌC ===================== */
  Chem.chapter({
    id: "dolong", icon: "📏", title: "Đo lường & phương pháp khoa học",
    desc: "Phương pháp khoa học, an toàn phòng thí nghiệm, hệ đơn vị SI, chữ số có nghĩa, sai số và phân tích thứ nguyên – công cụ đầu tiên của mọi nhà hoá học.",
    lessons: [
      {
        title: "Phương pháp khoa học & an toàn phòng thí nghiệm", level: "NM", min: 10, tags: "phuong phap khoa hoc gia thuyet thi nghiem ly thuyet dinh luat an toan GHS phong thi nghiem",
        lead: "Hoá học không phải là học thuộc – nó là cách đặt câu hỏi cho tự nhiên và kiểm chứng câu trả lời bằng thí nghiệm.",
        body: `
<h2>1. Phương pháp khoa học</h2>
<ol>
<li><b>Quan sát</b> – định tính (màu, mùi, trạng thái) hoặc định lượng (có số đo và đơn vị).</li>
<li><b>Đặt câu hỏi & giả thuyết</b> – một lời giải thích có thể kiểm chứng được (và có thể bị bác bỏ).</li>
<li><b>Thí nghiệm có đối chứng</b> – chỉ thay đổi một <b>biến độc lập</b>, đo <b>biến phụ thuộc</b>, giữ nguyên các biến kiểm soát.</li>
<li><b>Phân tích & kết luận</b> – dữ liệu ủng hộ hay bác bỏ giả thuyết? Kết quả phải lặp lại được bởi người khác.</li>
</ol>
<table><tr><th>Khái niệm</th><th>Nghĩa</th><th>Ví dụ</th></tr>
<tr><td>Định luật</td><td>Mô tả điều <i>xảy ra</i>, thường bằng công thức</td><td>Định luật bảo toàn khối lượng</td></tr>
<tr><td>Lí thuyết (thuyết)</td><td>Giải thích <i>vì sao</i>, đã được kiểm chứng rộng rãi</td><td>Thuyết nguyên tử, thuyết động học phân tử</td></tr>
<tr><td>Mô hình</td><td>Hình ảnh đơn giản hoá để suy luận</td><td>Mẫu nguyên tử Bohr</td></tr></table>
<div class="callout tip"><b>Lí thuyết ≠ phỏng đoán</b>Trong khoa học, “lí thuyết” là cấp độ hiểu biết cao nhất: một hệ thống giải thích đã vượt qua vô số thí nghiệm. Nhưng nó vẫn có thể được sửa khi có bằng chứng mới – mẫu nguyên tử đã thay đổi 5 lần trong 100 năm.</div>
<h2>2. An toàn phòng thí nghiệm</h2>
<ul>
<li>Luôn đeo <b>kính bảo hộ</b>, áo blouse, găng tay phù hợp; buộc tóc gọn; không ăn uống trong phòng thí nghiệm.</li>
<li><b>Rót acid vào nước</b>, không làm ngược lại: pha loãng H₂SO₄ đặc toả rất nhiều nhiệt, nước rót vào acid có thể sôi bùng và bắn acid ra ngoài.</li>
<li>Làm việc với khí độc, dung môi bay hơi trong <b>tủ hút</b>. Không ngửi trực tiếp – phẩy nhẹ hơi về phía mũi.</li>
<li>Đọc <b>phiếu an toàn hoá chất (SDS)</b> trước khi dùng; phân loại chất thải, không đổ dung môi hữu cơ vào bồn rửa.</li>
</ul>
<h2>3. Hệ thống hài hoà toàn cầu GHS</h2>
<p>Liên Hợp Quốc ban hành <b>GHS</b> với 9 biểu tượng hình thoi viền đỏ, dùng chung trên toàn thế giới:</p>
<table><tr><th>Biểu tượng</th><th>Nguy cơ</th></tr>
<tr><td>🔥 Ngọn lửa</td><td>Dễ cháy</td></tr><tr><td>⭕🔥 Ngọn lửa trên vòng tròn</td><td>Chất oxi hoá</td></tr>
<tr><td>💥 Quả bom nổ</td><td>Chất nổ, tự phản ứng</td></tr><tr><td>🧪 Ăn mòn</td><td>Ăn mòn da, kim loại</td></tr>
<tr><td>🫙 Bình khí</td><td>Khí nén dưới áp suất</td></tr><tr><td>☠️ Đầu lâu xương chéo</td><td>Độc cấp tính</td></tr>
<tr><td>❗ Chấm than</td><td>Kích ứng, độc nhẹ</td></tr><tr><td>🫁 Nguy hại sức khoẻ</td><td>Gây ung thư, đột biến, độc hô hấp</td></tr>
<tr><td>🐟 Môi trường</td><td>Độc với sinh vật thuỷ sinh</td></tr></table>`,
        key: ["Quan sát → giả thuyết → thí nghiệm có đối chứng → kết luận; kết quả phải lặp lại được.", "Định luật mô tả, lí thuyết giải thích.", "Rót acid vào nước; dùng tủ hút; đọc SDS trước khi làm.", "GHS: 9 biểu tượng nguy hiểm thống nhất toàn cầu."],
        quiz: [
          { q: "Trong thí nghiệm có đối chứng, đại lượng mà người làm thí nghiệm chủ động thay đổi gọi là:", o: ["Biến phụ thuộc", "Biến độc lập", "Biến kiểm soát", "Sai số"], a: 1, e: "Biến độc lập được thay đổi; biến phụ thuộc là đại lượng đo được để xem nó phản ứng thế nào." },
          { q: "Khi pha loãng sulfuric acid đặc, cách làm đúng là:", o: ["Rót nước vào acid thật nhanh", "Rót từ từ acid vào nước, khuấy đều", "Đun nóng acid trước rồi thêm nước", "Cách nào cũng được"], a: 1, e: "Quá trình hoà tan H₂SO₄ toả rất nhiều nhiệt; rót acid vào lượng nước lớn giúp nhiệt phân tán, tránh sôi bùng." },
          { q: "Trong khoa học, “lí thuyết” chỉ là một phỏng đoán chưa được kiểm chứng.", tf: false, e: "Lí thuyết là hệ thống giải thích đã được kiểm chứng rộng rãi, ví dụ thuyết nguyên tử." },
          { q: "Biểu tượng GHS hình ngọn lửa trên vòng tròn cảnh báo:", o: ["Chất dễ cháy", "Chất oxi hoá", "Chất nổ", "Khí nén"], a: 1, e: "Chất oxi hoá (như KMnO₄, KClO₃) làm đám cháy dữ dội hơn; ngọn lửa đơn thuần mới là chất dễ cháy." }
        ]
      },
      {
        title: "Đơn vị SI, chữ số có nghĩa & sai số", level: "NM", min: 14, tags: "don vi SI tien to chu so co nghia lam tron sai so do chinh xac do chum ky hieu khoa hoc kelvin",
        lead: "Một con số không có đơn vị là vô nghĩa; một con số có quá nhiều chữ số là nói dối.",
        body: `
<h2>1. Bảy đơn vị cơ bản SI</h2>
<table><tr><th>Đại lượng</th><th>Đơn vị</th><th>Kí hiệu</th></tr>
<tr><td>Độ dài</td><td>metre</td><td>m</td></tr><tr><td>Khối lượng</td><td>kilogram</td><td>kg</td></tr>
<tr><td>Thời gian</td><td>second</td><td>s</td></tr><tr><td>Cường độ dòng điện</td><td>ampere</td><td>A</td></tr>
<tr><td>Nhiệt độ nhiệt động</td><td>kelvin</td><td>K</td></tr><tr><td>Lượng chất</td><td>mole</td><td>mol</td></tr>
<tr><td>Cường độ sáng</td><td>candela</td><td>cd</td></tr></table>
<p>Từ năm 2019, mọi đơn vị SI được định nghĩa qua các hằng số tự nhiên có giá trị <b>chính xác tuyệt đối</b>, ví dụ N<sub>A</sub> = 6,022 140 76 × 10²³ mol⁻¹ và h = 6,626 070 15 × 10⁻³⁴ J·s.</p>
<div class="eq">T (K) = t (°C) + 273,15 &nbsp;&nbsp; 1 L = 1 dm³ = 1000 cm³ &nbsp;&nbsp; 1 mL = 1 cm³</div>
<p><b>Tiền tố:</b> giga G 10⁹ · mega M 10⁶ · kilo k 10³ · centi c 10⁻² · milli m 10⁻³ · micro µ 10⁻⁶ · nano n 10⁻⁹ · pico p 10⁻¹².</p>
<h2>2. Chữ số có nghĩa (significant figures)</h2>
<ul>
<li>Mọi chữ số khác 0 đều có nghĩa; số 0 nằm giữa có nghĩa (205 → 3 c.s.c.n.).</li>
<li>Số 0 đứng đầu không có nghĩa: 0,00420 → 3 chữ số có nghĩa (4, 2, 0 cuối).</li>
<li>Số 0 cuối sau dấu thập phân có nghĩa: 2,50 g cho biết cân chính xác đến 0,01 g.</li>
<li>Số đếm và số định nghĩa (12 quả trứng, 1 m = 100 cm) có vô số chữ số có nghĩa.</li>
</ul>
<div class="callout key"><b>Quy tắc tính toán</b><b>Nhân/chia:</b> kết quả có số chữ số có nghĩa bằng số liệu <i>ít chữ số có nghĩa nhất</i>: 1,50 × 2,0 = 3,0.<br><b>Cộng/trừ:</b> kết quả có số chữ số thập phân bằng số liệu <i>ít chữ số thập phân nhất</i>: 12,11 + 18,0 + 1,013 = 31,1.</div>
<h2>3. Độ đúng, độ chụm & sai số</h2>
<ul>
<li><b>Độ đúng (accuracy)</b>: kết quả gần giá trị thật đến đâu. Bị ảnh hưởng bởi <b>sai số hệ thống</b> (cân chưa hiệu chuẩn, đọc vạch sai cách).</li>
<li><b>Độ chụm (precision)</b>: các lần đo lặp gần nhau đến đâu. Bị ảnh hưởng bởi <b>sai số ngẫu nhiên</b>.</li>
</ul>
<p>Giống bắn bia: các phát dồn một chỗ nhưng lệch tâm là <i>chụm mà không đúng</i>.</p>
<div class="ex"><b>Ví dụ:</b> Sai số tương đối khi đo khối lượng riêng của nhôm được 2,65 g/cm³ (giá trị thật 2,70 g/cm³): |2,65 − 2,70| / 2,70 × 100% ≈ 1,9%.</div>`,
        key: ["7 đơn vị SI cơ bản; mol là đơn vị lượng chất.", "T(K) = t(°C) + 273,15.", "Nhân/chia theo số c.s.c.n. ít nhất; cộng/trừ theo số chữ số thập phân ít nhất.", "Độ đúng ↔ sai số hệ thống; độ chụm ↔ sai số ngẫu nhiên."],
        quiz: [
          { q: "Số 0,004 20 có bao nhiêu chữ số có nghĩa?", num: 3, tol: 0, e: "Các số 0 đứng đầu không có nghĩa; còn lại 4, 2, 0 ⇒ 3 chữ số có nghĩa." },
          { q: "Kết quả của 1,50 × 2,0 viết đúng số chữ số có nghĩa là:", o: ["3", "3,0", "3,00", "3,000"], a: 1, e: "2,0 có 2 chữ số có nghĩa ⇒ kết quả có 2 chữ số có nghĩa: 3,0." },
          { q: "25 °C tương ứng bao nhiêu kelvin?", num: 298.15, tol: 0.0005, unit: "K", e: "T = 25 + 273,15 = 298,15 K." },
          { q: "Ba lần cân cho 5,02 g; 5,01 g; 5,02 g trong khi khối lượng thật là 5,50 g. Phép đo này:", o: ["Đúng và chụm", "Chụm nhưng không đúng", "Đúng nhưng không chụm", "Không đúng, không chụm"], a: 1, e: "Các giá trị rất gần nhau (chụm) nhưng lệch xa giá trị thật – dấu hiệu sai số hệ thống." },
          { q: "1 nanometre bằng bao nhiêu metre?", o: ["10⁻³ m", "10⁻⁶ m", "10⁻⁹ m", "10⁻¹² m"], a: 2, e: "nano = 10⁻⁹." }
        ]
      },
      {
        title: "Phân tích thứ nguyên & chuyển đổi đơn vị", level: "NM", min: 10, tags: "phan tich thu nguyen chuyen doi don vi he so chuyen doi khoi luong rieng density factor label",
        lead: "Bí quyết giải bài toán hoá học mà không cần thuộc công thức: để đơn vị dẫn đường.",
        body: `
<h2>1. Hệ số chuyển đổi</h2>
<p>Một đẳng thức như 1 inch = 2,54 cm cho ta hai <b>hệ số chuyển đổi</b> bằng 1: (2,54 cm / 1 in) và (1 in / 2,54 cm). Nhân với một hệ số bằng 1 không đổi giá trị, chỉ đổi đơn vị. Chọn hệ số sao cho <b>đơn vị cũ triệt tiêu</b>.</p>
<div class="eq">72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 20 m/s</div>
<h2>2. Khối lượng riêng</h2>
<div class="eq">ρ = m / V &nbsp;&nbsp; (g/cm³, g/mL hoặc kg/m³; 1 g/cm³ = 1000 kg/m³)</div>
<table><tr><th>Chất (20–25 °C)</th><th>ρ (g/cm³)</th></tr>
<tr><td>Nước</td><td>≈ 1,00</td></tr><tr><td>Ethanol</td><td>0,789</td></tr><tr><td>Nhôm</td><td>2,70</td></tr>
<tr><td>Sắt</td><td>7,87</td></tr><tr><td>Thuỷ ngân</td><td>13,5</td></tr><tr><td>Vàng</td><td>19,3</td></tr></table>
<div class="ex"><b>Ví dụ:</b> Khối lượng của 250 mL ethanol: 250 mL × 0,789 g/mL = 197 g (3 chữ số có nghĩa).</div>
<h2>3. Chuỗi chuyển đổi trong hoá học</h2>
<p>Hầu hết bài toán lượng chất là một chuỗi: <b>gam → mol → mol chất khác → gam/lít/hạt</b>. Mỗi mũi tên là một hệ số: khối lượng mol M, tỉ lệ hệ số phương trình, N<sub>A</sub>, thể tích mol.</p>
<div class="ex"><b>Ví dụ:</b> Có bao nhiêu phân tử trong 9,0 g nước?<br>9,0 g × (1 mol / 18,02 g) × (6,022 × 10²³ phân tử / 1 mol) = 3,0 × 10²³ phân tử.</div>
<div class="callout tip"><b>Mẹo kiểm tra</b>Nếu đơn vị cuối cùng không đúng như yêu cầu (ví dụ ra g²/mol), chắc chắn đã lật ngược một hệ số. Phân tích thứ nguyên bắt lỗi trước khi bạn bấm máy tính.</div>
${w("molar", { f: "H2O" })}`,
        key: ["Hệ số chuyển đổi bằng 1; chọn sao cho đơn vị cũ triệt tiêu.", "ρ = m/V; 1 g/cm³ = 1000 kg/m³.", "Chuỗi: gam → mol → mol → gam/lít/hạt.", "Đơn vị sai ⇒ phép tính sai."],
        quiz: [
          { q: "Đổi 72 km/h sang m/s.", num: 20, tol: 0.01, unit: "m/s", e: "72 × 1000 / 3600 = 20 m/s." },
          { q: "Khối lượng (g) của 250 mL ethanol (ρ = 0,789 g/mL) là:", num: 197, tol: 0.01, unit: "g", e: "250 × 0,789 = 197 g." },
          { q: "Khối lượng riêng 2,70 g/cm³ bằng bao nhiêu kg/m³?", num: 2700, tol: 0.001, unit: "kg/m³", e: "1 g/cm³ = 1000 kg/m³ ⇒ 2700 kg/m³." },
          { q: "Một khối kim loại 54,0 g chiếm 20,0 cm³. Đó có thể là:", o: ["Nhôm", "Sắt", "Vàng", "Thuỷ ngân"], a: 0, e: "ρ = 54,0/20,0 = 2,70 g/cm³ – đúng với nhôm." }
        ]
      }
    ]
  });

  /* ===================== MỞ RỘNG: LIÊN KẾT ===================== */
  Chem.extendChapter("lienket", [
    {
      title: "Công thức & danh pháp hợp chất vô cơ (IUPAC)", level: "PT", min: 14, tags: "danh phap IUPAC ten goi hop chat vo co ion da nguyen tu so La Ma Stock tien to oxoacid hydrate hoa tri",
      lead: "Fe₂(SO₄)₃ đọc thế nào? Hệ thống tên IUPAC cho phép một nhà hoá học ở Hà Nội và một ở Boston hiểu nhau ngay lập tức.",
      body: `
<h2>1. Hợp chất ion: tổng điện tích bằng 0</h2>
<p>Công thức được viết sao cho điện tích dương và âm triệt tiêu. Khái niệm cũ “hoá trị” vẫn hữu ích để nhớ, nhưng IUPAC hiện dùng <b>điện tích ion</b> và <b>số oxi hoá</b>.</p>
<div class="ex"><b>Ví dụ:</b> Al³⁺ và SO₄²⁻ ⇒ cần 2 × (+3) = 3 × (−2) ⇒ Al₂(SO₄)₃ – <i>aluminium sulfate</i>.</div>
<p><b>Tên = tên cation + tên anion.</b> Với kim loại có nhiều số oxi hoá, ghi số La Mã trong ngoặc (danh pháp Stock): FeCl₂ – <i>iron(II) chloride</i>, FeCl₃ – <i>iron(III) chloride</i>, Cu₂O – <i>copper(I) oxide</i>.</p>
<h2>2. Các ion đa nguyên tử cần thuộc</h2>
<table><tr><th>Ion</th><th>Tên</th><th>Ion</th><th>Tên</th></tr>
<tr><td>NH₄⁺</td><td>ammonium</td><td>OH⁻</td><td>hydroxide</td></tr>
<tr><td>NO₃⁻</td><td>nitrate</td><td>NO₂⁻</td><td>nitrite</td></tr>
<tr><td>SO₄²⁻</td><td>sulfate</td><td>SO₃²⁻</td><td>sulfite</td></tr>
<tr><td>CO₃²⁻</td><td>carbonate</td><td>HCO₃⁻</td><td>hydrogencarbonate</td></tr>
<tr><td>PO₄³⁻</td><td>phosphate</td><td>HPO₄²⁻ / H₂PO₄⁻</td><td>hydrogen- / dihydrogenphosphate</td></tr>
<tr><td>MnO₄⁻</td><td>permanganate</td><td>Cr₂O₇²⁻ / CrO₄²⁻</td><td>dichromate / chromate</td></tr>
<tr><td>CH₃COO⁻</td><td>acetate</td><td>CN⁻</td><td>cyanide</td></tr></table>
<p><b>Họ oxoanion của chlorine</b> (nhiều O nhất → ít nhất): ClO₄⁻ <i>perchlorate</i>, ClO₃⁻ <i>chlorate</i>, ClO₂⁻ <i>chlorite</i>, ClO⁻ <i>hypochlorite</i>. Quy luật: <b>-ate</b> nhiều O hơn <b>-ite</b>; tiền tố <b>per-</b> (nhiều nhất), <b>hypo-</b> (ít nhất).</p>
<h2>3. Hợp chất phân tử (hai phi kim)</h2>
<p>Dùng tiền tố đếm: mono-, di-, tri-, tetra-, penta-, hexa-… (thường bỏ “mono” ở nguyên tố đầu): CO – <i>carbon monoxide</i>, N₂O₄ – <i>dinitrogen tetroxide</i>, P₄O₁₀ – <i>tetraphosphorus decoxide</i>, SF₆ – <i>sulfur hexafluoride</i>.</p>
<h2>4. Acid & muối ngậm nước</h2>
<table><tr><th>Anion</th><th>Acid tương ứng</th></tr>
<tr><td>-ide (Cl⁻)</td><td>hydro-…-ic acid: HCl(aq) <i>hydrochloric acid</i></td></tr>
<tr><td>-ate (SO₄²⁻, NO₃⁻)</td><td>-ic acid: H₂SO₄ <i>sulfuric acid</i>, HNO₃ <i>nitric acid</i></td></tr>
<tr><td>-ite (SO₃²⁻, ClO⁻)</td><td>-ous acid: H₂SO₃ <i>sulfurous acid</i>, HClO <i>hypochlorous acid</i></td></tr></table>
<p>Muối ngậm nước: CuSO₄·5H₂O – <i>copper(II) sulfate pentahydrate</i> (tinh thể xanh lam; mất nước thành bột trắng).</p>
${w("molar", { f: "CuSO4·5H2O" })}`,
      key: ["Hợp chất ion: tổng điện tích = 0; tên = cation + anion.", "Kim loại nhiều số oxi hoá: số La Mã – iron(III) chloride.", "-ate nhiều O hơn -ite; per- nhiều nhất, hypo- ít nhất.", "Phân tử hai phi kim: tiền tố di-, tri-, tetra-…", "-ate → -ic acid; -ite → -ous acid; -ide → hydro-…-ic acid."],
      quiz: [
        { q: "Tên IUPAC của Fe₂(SO₄)₃ là:", o: ["iron(II) sulfate", "iron(III) sulfate", "diiron trisulfate", "iron(III) sulfite"], a: 1, e: "SO₄²⁻ là sulfate; 3 × (−2) = −6 chia cho 2 Fe ⇒ Fe³⁺ ⇒ iron(III) sulfate." },
        { q: "Công thức của calcium phosphate là:", o: ["CaPO₄", "Ca₂(PO₄)₃", "Ca₃(PO₄)₂", "Ca(PO₄)₂"], a: 2, e: "Ca²⁺ và PO₄³⁻: 3 × (+2) = 2 × (−3) ⇒ Ca₃(PO₄)₂." },
        { q: "N₂O₅ có tên là:", o: ["nitrogen oxide", "dinitrogen pentoxide", "nitrogen(V) oxide pentahydrate", "pentanitrogen dioxide"], a: 1, e: "Hai phi kim ⇒ dùng tiền tố: di-nitrogen penta-oxide." },
        { q: "Acid HClO có tên là:", o: ["chloric acid", "chlorous acid", "hypochlorous acid", "perchloric acid"], a: 2, e: "ClO⁻ là hypochlorite (-ite) ⇒ hypochlorous acid." },
        { q: "Số oxi hoá của Cr trong K₂Cr₂O₇ là bao nhiêu?", num: 6, tol: 0, e: "2(+1) + 2x + 7(−2) = 0 ⇒ x = +6." }
      ]
    },
    {
      title: "Điện tích hình thức, cộng hưởng & năng lượng mạng tinh thể", level: "DC", min: 16, tags: "dien tich hinh thuc cong huong resonance octet mo rong nang luong mang tinh the Born Haber Coulomb",
      lead: "Khi một phân tử có nhiều công thức Lewis hợp lí, cái nào đúng? Câu trả lời: không cái nào – và tất cả.",
      body: `
<h2>1. Điện tích hình thức (formal charge)</h2>
<div class="eq">FC = (số e hoá trị của nguyên tử) − (số e không liên kết) − ½(số e liên kết)</div>
<p>Công thức Lewis tốt nhất có các điện tích hình thức <b>nhỏ nhất</b>, và điện tích âm (nếu có) nằm trên nguyên tử <b>âm điện hơn</b>. Tổng FC bằng điện tích của phân tử/ion.</p>
<div class="ex"><b>Ví dụ:</b> Trong O₃ (O=O–O): O giữa có 6 − 2 − 3 = <b>+1</b>; O nối đôi 6 − 4 − 2 = 0; O nối đơn 6 − 6 − 1 = <b>−1</b>.</div>
<h2>2. Cộng hưởng (resonance)</h2>
<p>Khi electron có thể đặt theo nhiều cách tương đương, phân tử thật là <b>lai cộng hưởng</b> – một cấu trúc trung bình, không “nhảy qua lại”. Bằng chứng: trong NO₃⁻ và CO₃²⁻, cả ba liên kết dài bằng nhau, bậc liên kết 4/3 ≈ 1,33; trong O₃ hai liên kết O–O đều dài 128 pm (giữa O–O 148 pm và O=O 121 pm).</p>
${w("mol3d", { ids: ["no3", "co3", "o3", "benzene"] })}
<h2>3. Ngoại lệ quy tắc octet</h2>
<ul>
<li><b>Thiếu electron:</b> BF₃ (B chỉ có 6 e) – vì thế BF₃ là acid Lewis mạnh.</li>
<li><b>Số electron lẻ:</b> NO, NO₂ – gốc tự do.</li>
<li><b>Lớp vỏ mở rộng:</b> PCl₅ (10 e), SF₆ (12 e), XeF₂ – các nguyên tố từ chu kì 3 trở đi.</li>
</ul>
<h2>4. Năng lượng mạng tinh thể (lattice energy)</h2>
<p>Là năng lượng cần để tách 1 mol tinh thể ion thành các ion khí. Theo định luật Coulomb:</p>
<div class="eq">U ∝ |q₊·q₋| / (r₊ + r₋)</div>
<table><tr><th>Hợp chất</th><th>U (kJ/mol)</th><th>Nhận xét</th></tr>
<tr><td>KCl</td><td>715</td><td>ion lớn</td></tr><tr><td>NaCl</td><td>787</td><td></td></tr>
<tr><td>NaF</td><td>923</td><td>ion nhỏ hơn</td></tr><tr><td>MgO</td><td>≈ 3800</td><td>điện tích 2+/2− ⇒ gấp ~4 lần</td></tr></table>
<p>Năng lượng mạng lớn ⇒ nhiệt độ nóng chảy cao (MgO 2852 °C so với NaCl 801 °C), độ cứng lớn.</p>
<h2>5. Chu trình Born – Haber</h2>
<p>Không đo trực tiếp được U, nhưng tính được nhờ định luật Hess. Với NaCl(s):</p>
<div class="eq left">Na(s) → Na(g) &nbsp; +107 kJ (thăng hoa)<br>Na(g) → Na⁺(g) + e⁻ &nbsp; +496 kJ (năng lượng ion hoá)<br>½Cl₂(g) → Cl(g) &nbsp; +122 kJ (½ năng lượng liên kết)<br>Cl(g) + e⁻ → Cl⁻(g) &nbsp; −349 kJ (ái lực electron)<br>Na⁺(g) + Cl⁻(g) → NaCl(s) &nbsp; −U<br>Tổng: Na(s) + ½Cl₂(g) → NaCl(s) &nbsp; ΔH<sub>f</sub>° = −411 kJ</div>
<p>⇒ −U = −411 − (107 + 496 + 122 − 349) = −787 kJ ⇒ <b>U = 787 kJ/mol</b>. Bước tạo mạng toả nhiệt rất mạnh chính là “động lực” khiến Na và Cl₂ phản ứng dữ dội.</p>`,
      key: ["FC = e hoá trị − e không liên kết − ½ e liên kết; chọn cấu trúc có FC nhỏ nhất.", "Lai cộng hưởng: liên kết trung bình (NO₃⁻, CO₃²⁻ bậc 4/3).", "Ngoại lệ octet: BF₃ (thiếu), NO (lẻ), SF₆ (mở rộng).", "U ∝ q₊q₋/(r₊ + r₋): điện tích lớn, ion nhỏ ⇒ U lớn.", "Born–Haber: tính U từ ΔH_f bằng định luật Hess."],
      quiz: [
        { q: "Điện tích hình thức của N trong ion NH₄⁺ là:", num: 1, tol: 0, e: "N có 5 e hoá trị, 0 e không liên kết, 8 e liên kết: 5 − 0 − 4 = +1." },
        { q: "Bậc liên kết C–O trung bình trong ion carbonate CO₃²⁻ là (làm tròn 2 chữ số thập phân):", num: 1.33, tol: 0.01, e: "4 cặp e liên kết chia cho 3 liên kết ⇒ 4/3 ≈ 1,33." },
        { q: "Hợp chất có năng lượng mạng tinh thể lớn nhất là:", o: ["NaCl", "KCl", "MgO", "NaF"], a: 2, e: "Mg²⁺ và O²⁻ mang điện tích gấp đôi ⇒ tích điện tích gấp 4 lần." },
        { q: "Dùng chu trình Born–Haber: ΔH_f°(KCl) = −437; thăng hoa K +89; IE(K) +419; ½ liên kết Cl₂ +122; EA(Cl) −349 (kJ/mol). Năng lượng mạng U của KCl (kJ/mol) là:", num: 718, tol: 0.01, unit: "kJ/mol", e: "U = −(−437) + 89 + 419 + 122 − 349 = 718 kJ/mol (giá trị tra bảng ~715–718)." },
        { q: "BF₃ là ví dụ của phân tử có lớp vỏ mở rộng (nhiều hơn 8 electron quanh B).", tf: false, e: "Ngược lại: B chỉ có 6 electron – phân tử thiếu electron." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: NĂNG LƯỢNG ===================== */
  Chem.extendChapter("nangluong", [
    {
      title: "Nguyên lí I, nhiệt lượng kế & định luật Hess", level: "PT", min: 16, tags: "nguyen li I nhiet dong hoc noi nang cong nhiet ham trang thai nhiet luong ke calorimetry Hess q mcΔT",
      lead: "Năng lượng không tự sinh ra cũng không mất đi – nhưng nó có thể được đo bằng một chiếc cốc xốp và một nhiệt kế.",
      body: `
<h2>1. Nguyên lí thứ nhất</h2>
<div class="eq">ΔU = q + w</div>
<p><b>U</b> là nội năng của hệ. Theo quy ước IUPAC: q &gt; 0 khi hệ <b>nhận</b> nhiệt, w &gt; 0 khi hệ <b>nhận</b> công. Công giãn nở chống áp suất ngoài không đổi: <b>w = −P·ΔV</b>.</p>
<p>Ở áp suất không đổi (phần lớn phản ứng trong cốc mở), nhiệt trao đổi bằng biến thiên <b>enthalpy</b>:</p>
<div class="eq">H = U + PV &nbsp;&nbsp;&nbsp; ΔH = q<sub>p</sub></div>
<p>U, H là <b>hàm trạng thái</b>: biến thiên chỉ phụ thuộc trạng thái đầu và cuối, không phụ thuộc con đường – giống độ cao leo núi không phụ thuộc lối mòn. Ngược lại q và w phụ thuộc con đường.</p>
<h2>2. Nhiệt lượng kế (calorimetry)</h2>
<div class="eq">q = m · c · ΔT &nbsp;&nbsp;&nbsp; c(nước) = 4,184 J/(g·K)</div>
<ul>
<li><b>Cốc xốp</b> (áp suất không đổi) ⇒ đo ΔH. Nhiệt phản ứng = −(nhiệt dung dịch hấp thụ).</li>
<li><b>Bom nhiệt lượng</b> (thể tích không đổi, w = 0) ⇒ đo ΔU; dùng xác định năng lượng thực phẩm, nhiên liệu.</li>
</ul>
<div class="ex"><b>Ví dụ:</b> Trộn 50,0 mL HCl 1,00 M với 50,0 mL NaOH 1,00 M, nhiệt độ tăng 6,8 K. Coi dung dịch có m = 100 g, c = 4,184 J/(g·K).<br>q<sub>dd</sub> = 100 × 4,184 × 6,8 ≈ 2,85 kJ; n(H₂O) = 0,0500 mol<br>ΔH<sub>trung hoà</sub> = −2,85 / 0,0500 ≈ <b>−57 kJ/mol</b>.</div>
<h2>3. Định luật Hess</h2>
<p>Vì H là hàm trạng thái, nếu một phản ứng là tổng của nhiều bước thì ΔH tổng bằng tổng ΔH các bước. Đảo chiều phương trình ⇒ đổi dấu ΔH; nhân hệ số ⇒ nhân ΔH.</p>
<div class="ex"><b>Ví dụ:</b> Tính ΔH cho C(s) + ½O₂(g) → CO(g) (không đo trực tiếp được vì luôn lẫn CO₂):<br>(1) C(s) + O₂(g) → CO₂(g) &nbsp; ΔH₁ = −393,5 kJ<br>(2) CO(g) + ½O₂(g) → CO₂(g) &nbsp; ΔH₂ = −283,0 kJ<br>Lấy (1) − (2): ΔH = −393,5 − (−283,0) = <b>−110,5 kJ</b>.</div>
${w("energy", { dH: -110, Ea: 60 })}`,
      key: ["ΔU = q + w (IUPAC: dương khi hệ nhận); w = −PΔV.", "ΔH = q_p; U, H là hàm trạng thái.", "q = mcΔT; c(nước) = 4,184 J/(g·K).", "Cốc xốp đo ΔH, bom nhiệt lượng đo ΔU.", "Hess: cộng phương trình ⇒ cộng ΔH; đảo chiều ⇒ đổi dấu."],
      quiz: [
        { q: "Nhiệt lượng (kJ) cần để đun 200 g nước từ 25 °C lên 75 °C là:", num: 41.8, tol: 0.01, unit: "kJ", e: "q = 200 × 4,184 × 50 = 41 840 J ≈ 41,8 kJ." },
        { q: "Một hệ nhận 50 J nhiệt và sinh công 20 J ra môi trường. ΔU (J) bằng:", num: 30, tol: 0.001, unit: "J", e: "q = +50, w = −20 ⇒ ΔU = +30 J." },
        { q: "Cho S + O₂ → SO₂ ΔH = −296,8 kJ và SO₂ + ½O₂ → SO₃ ΔH = −98,9 kJ. ΔH (kJ) của S + 3/2 O₂ → SO₃ là:", num: -395.7, tol: 0.002, unit: "kJ", e: "Cộng hai phương trình: −296,8 + (−98,9) = −395,7 kJ." },
        { q: "Đại lượng nào KHÔNG phải hàm trạng thái?", o: ["Enthalpy H", "Nội năng U", "Nhiệt q", "Nhiệt độ T"], a: 2, e: "Nhiệt và công phụ thuộc con đường thực hiện quá trình." },
        { q: "Bom nhiệt lượng (thể tích không đổi) đo trực tiếp ΔH của phản ứng cháy.", tf: false, e: "Thể tích không đổi ⇒ w = 0 ⇒ đo ΔU; ΔH được suy ra sau bằng hiệu chỉnh Δn(khí)·RT." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: CHẤT KHÍ ===================== */
  Chem.extendChapter("chatkhi", [
    {
      title: "Thuyết động học phân tử, khuếch tán & khí thực", level: "DC", min: 15, tags: "thuyet dong hoc phan tu toc do can quan phuong Graham khuech tan effusion khi thuc van der Waals he so nen",
      lead: "Không khí quanh bạn là một trận mưa đạn: mỗi phân tử N₂ lao đi với tốc độ khoảng 500 m/s.",
      body: `
<h2>1. Các giả thuyết của thuyết động học phân tử</h2>
<ol>
<li>Khí gồm rất nhiều hạt, kích thước rất nhỏ so với khoảng cách giữa chúng.</li>
<li>Các hạt chuyển động hỗn loạn, liên tục theo đường thẳng; va chạm hoàn toàn đàn hồi.</li>
<li>Giữa các hạt không có lực hút hay đẩy (trừ lúc va chạm).</li>
<li>Động năng trung bình tỉ lệ với nhiệt độ tuyệt đối.</li>
</ol>
<div class="eq">E<sub>k, tb</sub> = (3/2)·RT (mỗi mol) &nbsp;&nbsp;&nbsp; u<sub>rms</sub> = √(3RT / M) &nbsp; (M tính bằng kg/mol)</div>
<div class="ex"><b>Ví dụ:</b> N₂ ở 298 K: u<sub>rms</sub> = √(3 × 8,314 × 298 / 0,0280) ≈ 515 m/s. H₂ ở cùng nhiệt độ: ≈ 1920 m/s.</div>
${w("maxwell", { T: 300, Ea: 15 })}
<h2>2. Khuếch tán & định luật Graham</h2>
<div class="eq">tốc độ₁ / tốc độ₂ = √(M₂ / M₁)</div>
<p>Khí nhẹ thoát qua lỗ nhỏ (effusion) và khuếch tán nhanh hơn. Thí nghiệm kinh điển: bông tẩm NH₃ (M = 17) và HCl (M = 36,5) ở hai đầu ống; vòng khói trắng NH₄Cl xuất hiện <b>gần đầu HCl hơn</b>. Dự án Manhattan đã dùng chính định luật này để làm giàu ²³⁵UF₆ so với ²³⁸UF₆ (tỉ lệ tốc độ chỉ 1,0043).</p>
<h2>3. Khí thực</h2>
<p>Khí thực lệch khỏi PV = nRT khi <b>áp suất cao</b> (thể tích riêng của phân tử đáng kể) và <b>nhiệt độ thấp</b> (lực hút giữa các phân tử đáng kể). Hệ số nén Z = PV/(nRT) bằng 1 với khí lí tưởng.</p>
<div class="eq">(P + a·n²/V²)(V − n·b) = nRT &nbsp;&nbsp; (phương trình van der Waals)</div>
<table><tr><th>Khí</th><th>a (L²·bar/mol²)</th><th>b (L/mol)</th></tr>
<tr><td>He</td><td>0,0346</td><td>0,0238</td></tr><tr><td>N₂</td><td>1,37</td><td>0,0387</td></tr>
<tr><td>CO₂</td><td>3,64</td><td>0,0427</td></tr><tr><td>H₂O</td><td>5,54</td><td>0,0305</td></tr></table>
<p><b>a</b> phản ánh lực hút (lớn với phân tử phân cực, dễ hoá lỏng), <b>b</b> phản ánh thể tích riêng phân tử. Khí gần lí tưởng nhất: nhiệt độ cao, áp suất thấp, phân tử nhỏ và không phân cực như He.</p>
${w("gas", {})}`,
      key: ["Động năng trung bình chỉ phụ thuộc T: (3/2)RT mỗi mol.", "u_rms = √(3RT/M), M theo kg/mol.", "Graham: tốc độ tỉ lệ nghịch với √M.", "Khí thực lệch nhiều ở P cao, T thấp; van der Waals hiệu chỉnh bằng a (lực hút) và b (thể tích)."],
      quiz: [
        { q: "Tỉ lệ tốc độ khuếch tán He (M = 4,00) so với CH₄ (M = 16,0) là:", num: 2, tol: 0.01, e: "√(16,0/4,00) = 2." },
        { q: "Động năng tịnh tiến trung bình (kJ) của 1 mol khí lí tưởng ở 300 K là:", num: 3.74, tol: 0.01, unit: "kJ", e: "(3/2)·8,314·300 = 3741 J ≈ 3,74 kJ – như nhau với mọi khí." },
        { q: "Trong thí nghiệm NH₃ – HCl, vòng NH₄Cl hình thành ở đâu?", o: ["Chính giữa ống", "Gần đầu NH₃", "Gần đầu HCl", "Không hình thành"], a: 2, e: "NH₃ nhẹ hơn nên khuếch tán nhanh hơn, đi được quãng đường dài hơn ⇒ gặp nhau gần đầu HCl." },
        { q: "Khí thực có tính chất gần khí lí tưởng nhất ở điều kiện nhiệt độ cao và áp suất thấp.", tf: true, e: "Khi đó phân tử xa nhau (thể tích riêng không đáng kể) và động năng lớn át lực hút." },
        { q: "Hằng số a trong phương trình van der Waals phản ánh:", o: ["Thể tích riêng của phân tử", "Lực hút giữa các phân tử", "Khối lượng mol", "Tốc độ trung bình"], a: 1, e: "a hiệu chỉnh áp suất do lực hút; b hiệu chỉnh thể tích." }
      ]
    }
  ]);

  /* ===================== LỎNG & RẮN ===================== */
  Chem.chapter({
    id: "longran", icon: "🧊", title: "Chất lỏng, chất rắn & giản đồ pha",
    desc: "Áp suất hơi, phương trình Clausius–Clapeyron, giản đồ pha, các kiểu chất rắn và ô mạng tinh thể.",
    lessons: [
      {
        title: "Chất lỏng, áp suất hơi & giản đồ pha", level: "PT", min: 15, tags: "chat long ap suat hoi diem soi Clausius Clapeyron do nhot suc cang be mat gian do pha diem ba diem toi han sieu toi han thang hoa",
        lead: "Vì sao nấu cơm trên đỉnh núi lâu chín, còn nồi áp suất thì nấu nhanh? Tất cả nằm trên một tấm bản đồ gọi là giản đồ pha.",
        body: `
<h2>1. Tính chất của chất lỏng</h2>
<ul>
<li><b>Độ nhớt</b> – lực cản chảy; tăng khi lực liên phân tử mạnh (glycerol nhớt hơn nước nhiều), giảm khi nóng.</li>
<li><b>Sức căng bề mặt</b> – các phân tử ở bề mặt bị kéo vào trong ⇒ giọt nước tròn, con nhện nước đi trên mặt ao.</li>
<li><b>Mao dẫn</b> – nước dâng lên trong ống hẹp do lực bám dính với thuỷ tinh mạnh hơn lực kết dính.</li>
</ul>
<h2>2. Áp suất hơi & sự sôi</h2>
<p>Trong bình kín, tốc độ bay hơi bằng tốc độ ngưng tụ ⇒ <b>áp suất hơi bão hoà</b>. Nó tăng rất nhanh theo nhiệt độ. Chất lỏng <b>sôi</b> khi áp suất hơi bằng áp suất bên ngoài.</p>
<div class="eq">ln(P₂/P₁) = −(ΔH<sub>vap</sub>/R)·(1/T₂ − 1/T₁) &nbsp;&nbsp; (Clausius–Clapeyron)</div>
<div class="ex"><b>Ví dụ:</b> Trên đỉnh Everest (P ≈ 34 kPa), nước sôi ở khoảng 71–72 °C. Trong nồi áp suất (≈ 200 kPa), nước sôi ở khoảng 120 °C.</div>
<h2>3. Giản đồ pha</h2>
<p>Giản đồ pha cho biết pha bền ở mỗi cặp (T, P):</p>
<ul>
<li><b>Đường cong</b>: hai pha cân bằng (sôi/ngưng tụ, nóng chảy/đông đặc, thăng hoa/ngưng kết).</li>
<li><b>Điểm ba</b>: ba pha cùng tồn tại (nước: 0,01 °C, 611,657 Pa).</li>
<li><b>Điểm tới hạn</b>: trên đó lỏng và khí không còn phân biệt – <b>chất lưu siêu tới hạn</b> (nước: 374 °C, 22,06 MPa).</li>
</ul>
${w("phase", { sub: "h2o" }, "Chạm vào giản đồ hoặc dùng các nút gợi ý. Thử chuyển sang CO₂.")}
<div class="callout fun"><b>Hai điểm bất thường</b>Đường rắn – lỏng của nước nghiêng <b>sang trái</b> vì băng nhẹ hơn nước lỏng – hiếm có chất nào như vậy. Với CO₂, điểm ba ở 5,18 bar &gt; 1 atm nên ở áp suất thường CO₂ rắn (đá khô) <b>thăng hoa</b> ở −78,5 °C mà không bao giờ nóng chảy. CO₂ siêu tới hạn được dùng để khử caffeine khỏi cà phê.</div>`,
        key: ["Sôi khi áp suất hơi = áp suất ngoài; P ngoài thấp ⇒ sôi ở T thấp.", "Clausius–Clapeyron liên hệ áp suất hơi với T qua ΔH_vap.", "Giản đồ pha: đường = cân bằng 2 pha; điểm ba; điểm tới hạn.", "Nước: đường nóng chảy dốc âm; CO₂: thăng hoa ở 1 atm."],
        quiz: [
          { q: "Áp suất hơi của nước ở 100 °C là 101,3 kPa, ΔH_vap = 40,7 kJ/mol. Ước tính áp suất hơi (kPa) ở 90 °C.", num: 70.6, tol: 0.03, unit: "kPa", e: "ln(P/101,3) = −(40700/8,314)(1/363,15 − 1/373,15) ≈ −0,361 ⇒ P ≈ 70,6 kPa (thực nghiệm 70,1 kPa)." },
          { q: "Nồi áp suất nấu chín thức ăn nhanh hơn vì:", o: ["Nước sôi ở nhiệt độ thấp hơn", "Nước sôi ở nhiệt độ cao hơn", "Hơi nước nhiều hơn", "Không khí bị đẩy ra"], a: 1, e: "Áp suất cao hơn ⇒ cần nhiệt độ cao hơn để áp suất hơi đạt áp suất ngoài." },
          { q: "Tại điểm ba của một chất:", o: ["Chỉ tồn tại pha khí", "Lỏng và khí không phân biệt được", "Rắn, lỏng, khí cùng cân bằng", "Chất bắt đầu phân huỷ"], a: 2, e: "Điểm ba là giao của ba đường cân bằng." },
          { q: "Ở 1 atm, khi đun nóng, CO₂ rắn sẽ:", o: ["Nóng chảy ở −56,6 °C", "Thăng hoa ở −78,5 °C", "Sôi ở 31 °C", "Không đổi"], a: 1, e: "Điểm ba của CO₂ ở 5,18 bar > 1 atm ⇒ ở 1 atm không có pha lỏng bền." },
          { q: "Glycerol nhớt hơn nước vì phân tử có nhiều nhóm –OH tạo liên kết hydrogen hơn.", tf: true, e: "Ba nhóm –OH mỗi phân tử ⇒ mạng liên kết hydrogen dày đặc." }
        ]
      },
      {
        title: "Chất rắn tinh thể & ô mạng cơ sở", level: "DC", min: 16, tags: "chat ran tinh the vo dinh hinh o mang co so lap phuong tam khoi tam mat so phoi tri do dac khit khoi luong rieng nhieu xa tia X Bragg",
        lead: "Kim cương và than chì đều là carbon. Khác biệt duy nhất: cách các nguyên tử xếp hàng.",
        body: `
<h2>1. Bốn kiểu chất rắn tinh thể</h2>
<table><tr><th>Kiểu</th><th>Hạt & lực</th><th>Tính chất</th><th>Ví dụ</th></tr>
<tr><td>Ion</td><td>Ion, lực tĩnh điện</td><td>Cứng, giòn, t°nc cao; dẫn điện khi nóng chảy</td><td>NaCl, MgO</td></tr>
<tr><td>Phân tử</td><td>Phân tử, lực liên phân tử</td><td>Mềm, t°nc thấp</td><td>Nước đá, I₂, đường</td></tr>
<tr><td>Cộng hoá trị mạng</td><td>Nguyên tử, liên kết cộng hoá trị</td><td>Rất cứng, t°nc rất cao</td><td>Kim cương, SiO₂</td></tr>
<tr><td>Kim loại</td><td>Ion dương trong “biển electron”</td><td>Dẫn điện, dẻo, có ánh kim</td><td>Cu, Fe, Na</td></tr></table>
<p>Chất <b>vô định hình</b> (thuỷ tinh, nhựa) không có trật tự xa, mềm dần khi đun thay vì nóng chảy ở một nhiệt độ xác định.</p>
<h2>2. Ô mạng cơ sở</h2>
<p>Ô mạng cơ sở là “viên gạch” nhỏ nhất lặp lại trong không gian. Khi đếm số hạt thuộc một ô: hạt ở <b>đỉnh</b> góp ⅛, ở <b>cạnh</b> ¼, ở <b>mặt</b> ½, ở <b>bên trong</b> 1.</p>
${w("unitcell", { type: "fcc" }, "Bật “Tô màu vị trí” để đếm, “Xếp chặt” để thấy các quả cầu tiếp xúc.")}
<table><tr><th>Kiểu mạng</th><th>Z</th><th>Số phối trí</th><th>Độ đặc khít</th><th>Ví dụ</th></tr>
<tr><td>Lập phương đơn giản</td><td>1</td><td>6</td><td>52%</td><td>Po</td></tr>
<tr><td>Lập phương tâm khối (bcc)</td><td>2</td><td>8</td><td>68%</td><td>Fe-α, Na, W</td></tr>
<tr><td>Lập phương tâm mặt (fcc)</td><td>4</td><td>12</td><td>74%</td><td>Cu, Al, Au</td></tr>
<tr><td>Lục phương xếp chặt (hcp)</td><td>2</td><td>12</td><td>74%</td><td>Mg, Zn, Ti</td></tr></table>
<div class="eq">ρ = Z·M / (N<sub>A</sub>·a³)</div>
<div class="ex"><b>Ví dụ:</b> Đồng kết tinh fcc, a = 361,5 pm = 3,615 × 10⁻⁸ cm.<br>ρ = 4 × 63,55 / (6,022 × 10²³ × (3,615 × 10⁻⁸)³) ≈ 8,93 g/cm³ (thực nghiệm 8,96 g/cm³).</div>
<h2>3. Nhiễu xạ tia X</h2>
<p>Khoảng cách giữa các mặt tinh thể (cỡ 100 pm) xấp xỉ bước sóng tia X ⇒ tinh thể nhiễu xạ tia X như cách tử. Điều kiện Bragg:</p>
<div class="eq">n·λ = 2d·sin θ</div>
<p>Từ góc nhiễu xạ suy ra d và cấu trúc. Kĩ thuật này đã giải cấu trúc NaCl (cha con Bragg, 1913), DNA (ảnh 51 của Rosalind Franklin) và hàng trăm nghìn protein.</p>`,
        key: ["4 kiểu rắn tinh thể: ion, phân tử, cộng hoá trị mạng, kim loại.", "Đếm: đỉnh ⅛, cạnh ¼, mặt ½, trong 1.", "SC: Z=1, CN 6, 52%; bcc: Z=2, CN 8, 68%; fcc: Z=4, CN 12, 74%.", "ρ = Z·M/(N_A·a³).", "Bragg: nλ = 2d sin θ."],
        quiz: [
          { q: "Số nguyên tử trong một ô mạng lập phương tâm mặt là:", num: 4, tol: 0, e: "8 × ⅛ + 6 × ½ = 4." },
          { q: "Nhôm kết tinh fcc, a = 404,95 pm, M = 26,98 g/mol. Khối lượng riêng (g/cm³) là:", num: 2.70, tol: 0.02, unit: "g/cm³", e: "ρ = 4 × 26,98 / (6,022 × 10²³ × (4,0495 × 10⁻⁸)³) ≈ 2,70 g/cm³." },
          { q: "Số phối trí của Na⁺ trong tinh thể NaCl là:", num: 6, tol: 0, e: "Mỗi Na⁺ được 6 Cl⁻ bao quanh theo hình bát diện." },
          { q: "Kim cương thuộc loại tinh thể:", o: ["Ion", "Phân tử", "Cộng hoá trị mạng", "Kim loại"], a: 2, e: "Mỗi C liên kết cộng hoá trị với 4 C khác trong mạng ba chiều." },
          { q: "Thuỷ tinh là chất rắn vô định hình nên không có nhiệt độ nóng chảy xác định.", tf: true, e: "Nó mềm dần trong một khoảng nhiệt độ." }
        ]
      }
    ]
  });

  /* ===================== DUNG DỊCH ===================== */
  Chem.chapter({
    id: "dungdich", icon: "🫗", title: "Dung dịch & tính chất tập hợp",
    desc: "Quá trình hoà tan, định luật Henry, các cách biểu diễn nồng độ, tính chất tập hợp (Raoult, tăng điểm sôi, hạ điểm đông, áp suất thẩm thấu) và hệ keo.",
    lessons: [
      {
        title: "Quá trình hoà tan, nồng độ & định luật Henry", level: "PT", min: 14, tags: "hoa tan giong nhau hoa tan nhau nhiet hoa tan do tan theo nhiet do dinh luat Henry molality phan mol ppm",
        lead: "Một lon nước ngọt xì hơi khi mở nắp – đó là định luật Henry đang diễn ra trước mắt bạn.",
        body: `
<h2>1. “Giống nhau hoà tan nhau”</h2>
<p>Chất phân cực và chất ion tan tốt trong dung môi phân cực (nước); chất không phân cực tan trong dung môi không phân cực (xăng hoà tan dầu mỡ). Quá trình hoà tan gồm ba bước: tách các hạt chất tan (thu nhiệt), tách các phân tử dung môi (thu nhiệt), solvat hoá – với nước gọi là <b>hydrat hoá</b> (toả nhiệt).</p>
<table><tr><th>Chất</th><th>Hoà tan trong nước</th><th>Ứng dụng</th></tr>
<tr><td>NH₄NO₃</td><td>Thu nhiệt mạnh</td><td>Túi chườm lạnh</td></tr>
<tr><td>CaCl₂, NaOH</td><td>Toả nhiệt mạnh</td><td>Túi sưởi, rải đường tan băng</td></tr></table>
<h2>2. Độ tan phụ thuộc nhiệt độ & áp suất</h2>
<ul>
<li>Hầu hết chất rắn tan nhiều hơn khi nóng (ngoại lệ: Ce₂(SO₄)₃, một phần Ca(OH)₂).</li>
<li><b>Chất khí luôn tan ít hơn khi nóng</b> – nước ấm chứa ít O₂, cá dễ ngạt vào mùa hè.</li>
</ul>
<div class="eq">c = k<sub>H</sub> · P &nbsp;&nbsp; (định luật Henry)</div>
<p>Ở 25 °C, k<sub>H</sub>(O₂) ≈ 1,3 × 10⁻³ mol/(L·atm). Không khí có P(O₂) ≈ 0,21 atm ⇒ c ≈ 2,7 × 10⁻⁴ M ≈ 8–9 mg/L. Thợ lặn nổi lên quá nhanh: N₂ hoà tan trong máu thoát ra thành bọt ⇒ <b>bệnh giảm áp</b>.</p>
<h2>3. Các cách biểu diễn nồng độ</h2>
<table><tr><th>Tên</th><th>Định nghĩa</th><th>Ghi chú</th></tr>
<tr><td>Nồng độ mol (molarity) c</td><td>mol chất tan / L dung dịch</td><td>Đổi theo nhiệt độ</td></tr>
<tr><td>Nồng độ molan (molality) b hay m</td><td>mol chất tan / kg dung môi</td><td>Không đổi theo nhiệt độ</td></tr>
<tr><td>Phần mol x</td><td>n<sub>i</sub> / n<sub>tổng</sub></td><td>Không thứ nguyên</td></tr>
<tr><td>Phần trăm khối lượng</td><td>m chất tan / m dung dịch × 100%</td><td></td></tr>
<tr><td>ppm, ppb</td><td>1 phần triệu, 1 phần tỉ (theo khối lượng)</td><td>Với nước loãng: 1 ppm ≈ 1 mg/L</td></tr></table>
<div class="ex"><b>Ví dụ:</b> Hoà tan 18,0 g glucose (M = 180 g/mol) vào 500 g nước: b = 0,100 mol / 0,500 kg = 0,200 mol/kg.</div>`,
        key: ["Giống nhau hoà tan nhau; hoà tan có thể toả hoặc thu nhiệt.", "Khí tan ít hơn khi nóng; c = k_H·P.", "Molarity: mol/L dung dịch; molality: mol/kg dung môi.", "Nước loãng: 1 ppm ≈ 1 mg/L."],
        quiz: [
          { q: "Nồng độ molan của dung dịch gồm 18,0 g glucose trong 500 g nước là (mol/kg):", num: 0.2, tol: 0.01, unit: "mol/kg", e: "0,100 mol / 0,500 kg = 0,200 mol/kg." },
          { q: "k_H(CO₂) = 3,4 × 10⁻² mol/(L·atm). Nồng độ CO₂ (M) trong chai nước ngọt nạp dưới P(CO₂) = 2,5 atm là:", num: 0.085, tol: 0.02, unit: "M", e: "c = 3,4 × 10⁻² × 2,5 = 0,085 M." },
          { q: "Độ tan của chất khí trong nước tăng khi nhiệt độ tăng.", tf: false, e: "Ngược lại – khí tan ít hơn khi nóng." },
          { q: "Chất nào phù hợp để làm túi chườm lạnh tức thời?", o: ["NaOH", "CaCl₂", "NH₄NO₃", "H₂SO₄"], a: 2, e: "NH₄NO₃ hoà tan thu nhiệt mạnh." },
          { q: "Đơn vị nồng độ nào KHÔNG thay đổi khi nhiệt độ thay đổi?", o: ["Nồng độ mol (mol/L)", "Nồng độ molan (mol/kg)", "g/L", "mg/mL"], a: 1, e: "Molality dựa trên khối lượng, không phụ thuộc thể tích giãn nở." }
        ]
      },
      {
        title: "Tính chất tập hợp: Raoult, điểm sôi, điểm đông & thẩm thấu", level: "DC", min: 16, tags: "tinh chat tap hop Raoult tang diem soi ha diem dong ap suat tham thau van t Hoff nuoc muoi sinh ly tham thau nguoc",
        lead: "Rắc muối lên đường băng, ướp cá bằng muối, truyền nước muối sinh lí – cùng một nguyên lí: số hạt chất tan mới quan trọng, không phải bản chất của chúng.",
        body: `
<h2>1. Tính chất tập hợp là gì?</h2>
<p>Là các tính chất của dung dịch chỉ phụ thuộc <b>số lượng hạt</b> chất tan (không bay hơi), không phụ thuộc bản chất hạt. Hệ số <b>van 't Hoff i</b> = số hạt tạo ra từ một đơn vị công thức: glucose i = 1, NaCl i ≈ 2, CaCl₂ i ≈ 3 (thực tế hơi nhỏ hơn do cặp ion).</p>
<h2>2. Bốn tính chất</h2>
<div class="eq left">Giảm áp suất hơi (Raoult): P = x<sub>dung môi</sub> · P°<br>Tăng điểm sôi: ΔT<sub>s</sub> = i · K<sub>b</sub> · b &nbsp;&nbsp; K<sub>b</sub>(nước) = 0,512 K·kg/mol<br>Hạ điểm đông: ΔT<sub>đ</sub> = i · K<sub>f</sub> · b &nbsp;&nbsp; K<sub>f</sub>(nước) = 1,86 K·kg/mol<br>Áp suất thẩm thấu: π = i · c · R · T</div>
<div class="ex"><b>Ví dụ:</b> Dung dịch NaCl 1,00 mol/kg đông đặc ở khoảng 0 − 2 × 1,86 × 1,00 = −3,72 °C. Nước biển (~0,6 mol/kg NaCl) đông ở khoảng −2 °C.</div>
<h2>3. Thẩm thấu</h2>
<p>Dung môi đi qua màng bán thấm từ dung dịch loãng sang dung dịch đặc. Áp suất thẩm thấu rất lớn: dung dịch glucose 0,10 M ở 25 °C có π = 0,10 × 0,08314 × 298 ≈ 2,5 bar – tương đương cột nước cao 25 m.</p>
<ul>
<li><b>Nước muối sinh lí 0,9%</b> (≈ 0,154 M NaCl) đẳng trương với máu. Truyền nước cất ⇒ hồng cầu trương lên và vỡ.</li>
<li><b>Thẩm thấu ngược</b>: tác dụng áp suất lớn hơn π lên phía nước mặn ⇒ đẩy nước ngọt qua màng – công nghệ khử mặn chính hiện nay.</li>
<li>Đo π là cách chính xác để xác định <b>khối lượng mol của protein, polymer</b>.</li>
</ul>
<div class="callout fun"><b>Chống đông cho xe</b>Hỗn hợp ethylene glycol – nước 50:50 vừa hạ điểm đông xuống khoảng −37 °C vừa nâng điểm sôi lên khoảng 106 °C – cùng một “công thức” bảo vệ động cơ cả mùa đông lẫn mùa hè.</div>`,
        key: ["Tính chất tập hợp chỉ phụ thuộc số hạt chất tan (hệ số i).", "Raoult: P = x·P°.", "ΔT_s = iK_b·b (0,512); ΔT_đ = iK_f·b (1,86) cho nước.", "π = icRT; nước muối sinh lí 0,9% đẳng trương; thẩm thấu ngược khử mặn."],
        quiz: [
          { q: "Nhiệt độ đông đặc (°C) của dung dịch NaCl 1,00 mol/kg (coi i = 2) là:", num: -3.72, tol: 0.01, unit: "°C", e: "ΔT = 2 × 1,86 × 1,00 = 3,72 K ⇒ −3,72 °C." },
          { q: "Áp suất thẩm thấu (bar) của dung dịch glucose 0,100 M ở 25 °C (R = 0,08314 L·bar/(mol·K)) là:", num: 2.48, tol: 0.02, unit: "bar", e: "π = 0,100 × 0,08314 × 298,15 ≈ 2,48 bar." },
          { q: "Áp suất hơi của nước nguyên chất ở 25 °C là 3,17 kPa. Dung dịch có phần mol nước 0,900 có áp suất hơi (kPa):", num: 2.85, tol: 0.01, unit: "kPa", e: "P = 0,900 × 3,17 ≈ 2,85 kPa." },
          { q: "Cùng nồng độ molan, dung dịch nào có điểm đông thấp nhất?", o: ["Glucose", "NaCl", "CaCl₂", "Urea"], a: 2, e: "CaCl₂ → 3 ion (i ≈ 3) nhiều hạt nhất." },
          { q: "Ngâm hồng cầu trong nước cất, hồng cầu sẽ teo lại.", tf: false, e: "Nước đi VÀO tế bào (môi trường nhược trương) ⇒ tế bào trương và có thể vỡ." }
        ]
      },
      {
        title: "Hệ keo: sữa, sương mù & thạch", level: "PT", min: 10, tags: "he keo colloid hieu ung Tyndall chuyen dong Brown nhu tuong sol gel aerosol bot keo tu phen chua micelle",
        lead: "Sữa trông đồng nhất nhưng không phải dung dịch thật. Chiếu một tia laser qua là biết ngay.",
        body: `
<h2>1. Ba loại hỗn hợp theo kích thước hạt</h2>
<table><tr><th></th><th>Dung dịch thật</th><th>Hệ keo</th><th>Huyền phù</th></tr>
<tr><td>Kích thước hạt</td><td>&lt; 1 nm</td><td>1 – 1000 nm</td><td>&gt; 1000 nm</td></tr>
<tr><td>Lắng khi để yên?</td><td>Không</td><td>Không (hoặc rất chậm)</td><td>Có</td></tr>
<tr><td>Lọc qua giấy lọc?</td><td>Qua</td><td>Qua</td><td>Bị giữ lại</td></tr>
<tr><td>Hiệu ứng Tyndall</td><td>Không</td><td>Có</td><td>Có thể</td></tr></table>
<p><b>Hiệu ứng Tyndall</b>: hạt keo tán xạ ánh sáng ⇒ thấy rõ đường đi của tia sáng (vệt nắng qua sương mù, đèn pha trong mưa phùn). <b>Chuyển động Brown</b>: hạt keo bị phân tử dung môi va đập hỗn loạn – bằng chứng trực tiếp về sự tồn tại của phân tử (Einstein, 1905; Perrin đo được N<sub>A</sub>).</p>
<h2>2. Phân loại hệ keo</h2>
<table><tr><th>Pha phân tán / môi trường</th><th>Tên</th><th>Ví dụ</th></tr>
<tr><td>Lỏng trong khí</td><td>Sol khí (aerosol)</td><td>Sương mù, bình xịt</td></tr>
<tr><td>Rắn trong khí</td><td>Sol khí</td><td>Khói, bụi mịn PM2.5</td></tr>
<tr><td>Khí trong lỏng</td><td>Bọt</td><td>Bọt bia, kem cạo râu</td></tr>
<tr><td>Lỏng trong lỏng</td><td>Nhũ tương</td><td>Sữa, mayonnaise</td></tr>
<tr><td>Rắn trong lỏng</td><td>Sol</td><td>Mực tàu, sơn, máu</td></tr>
<tr><td>Lỏng trong rắn</td><td>Gel</td><td>Thạch, bơ</td></tr></table>
<h2>3. Làm bền & phá keo</h2>
<ul>
<li>Hạt keo thường mang điện cùng dấu ⇒ đẩy nhau, không kết tụ. <b>Chất nhũ hoá</b> (lecithin trong lòng đỏ trứng, xà phòng) bao quanh giọt dầu tạo <b>micelle</b>.</li>
<li><b>Keo tụ</b> bằng chất điện li: ion ngược dấu điện tích càng cao, keo tụ càng mạnh (quy tắc Schulze–Hardy: Al³⁺ ≫ Ca²⁺ &gt; Na⁺). Vì thế người ta dùng <b>phèn nhôm</b> để làm trong nước, và phù sa lắng nhanh ở cửa sông khi gặp nước biển mặn.</li>
<li>Đun nóng làm đông tụ keo protein (luộc trứng).</li>
</ul>`,
        key: ["Keo: hạt 1–1000 nm, không lắng, qua giấy lọc, có hiệu ứng Tyndall.", "Chuyển động Brown là bằng chứng của phân tử.", "Nhũ tương (sữa), sol khí (sương), gel (thạch), bọt.", "Keo tụ: ion ngược dấu điện tích cao hiệu quả hơn – phèn nhôm làm trong nước."],
        quiz: [
          { q: "Cách đơn giản để phân biệt hệ keo với dung dịch thật là:", o: ["Lọc qua giấy lọc", "Chiếu chùm sáng hẹp (hiệu ứng Tyndall)", "Để yên một ngày", "Đo khối lượng"], a: 1, e: "Hạt keo tán xạ ánh sáng; dung dịch thật thì không." },
          { q: "Sữa là ví dụ của:", o: ["Dung dịch thật", "Nhũ tương", "Sol khí", "Huyền phù"], a: 1, e: "Giọt chất béo lỏng phân tán trong nước." },
          { q: "Ion nào keo tụ keo đất sét mang điện âm hiệu quả nhất?", o: ["Na⁺", "K⁺", "Ca²⁺", "Al³⁺"], a: 3, e: "Theo Schulze–Hardy, điện tích càng cao càng hiệu quả." },
          { q: "Sương mù là hệ keo lỏng phân tán trong khí.", tf: true, e: "Đó là một sol khí (aerosol)." }
        ]
      }
    ]
  });
})();
