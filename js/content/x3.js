/* BỔ SUNG 3: Hoá vô cơ nhóm chính (H, O, C–Si–B, P, khí hiếm); khối f; gang thép; cơ kim;
 * dầu mỏ; tổng hợp hữu cơ (tạo liên kết C–C, tổng hợp ngược, dị vòng) */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== MỞ RỘNG: PHI KIM & Á KIM ===================== */
  Chem.extendChapter("phikim", [
    {
      title: "Hydrogen – nguyên tố đầu tiên", level: "PT", min: 12, tags: "hydrogen dong vi deuterium tritium hydride reforming hoi nuoc dien phan hydrogen xanh nhien lieu",
      lead: "Chiếm khoảng 3/4 khối lượng vật chất thường trong vũ trụ, nhưng lại là nguyên tố khó xếp chỗ nhất trong bảng tuần hoàn.",
      body: `
<h2>1. Vị trí đặc biệt</h2>
<p>H có 1 electron (1s¹) như kim loại kiềm, nhưng cũng chỉ thiếu 1 electron để đạt cấu hình khí hiếm như halogen. Nó là phi kim, tạo cả ion H⁺ (thực chất là H₃O⁺ trong nước) lẫn H⁻ (hydride).</p>
<table><tr><th>Đồng vị</th><th>Thành phần hạt nhân</th><th>Ghi chú</th></tr>
<tr><td>¹H (protium)</td><td>1p</td><td>~99,98%</td></tr>
<tr><td>²H = D (deuterium)</td><td>1p + 1n</td><td>~0,015%; D₂O “nước nặng” làm chậm neutron</td></tr>
<tr><td>³H = T (tritium)</td><td>1p + 2n</td><td>Phóng xạ β, t½ = 12,3 năm; nhiên liệu nhiệt hạch</td></tr></table>
<h2>2. Điều chế</h2>
<div class="eq left">Phòng thí nghiệm: Zn + 2HCl → ZnCl₂ + H₂<br>Reforming hơi nước: CH₄ + H₂O → CO + 3H₂ &nbsp; (Ni, ~800 °C, thu nhiệt)<br>Chuyển hoá khí nước: CO + H₂O → CO₂ + H₂<br>Điện phân nước: 2H₂O → 2H₂ + O₂</div>
${w("balancer", { eq: "CH4 + H2O -> CO + H2" })}
<p>Hiện nay phần lớn hydrogen được sản xuất từ khí thiên nhiên và than (“hydrogen xám”, thải CO₂); chưa đến 1% là “hydrogen xanh” từ điện phân bằng điện tái tạo.</p>
<h2>3. Ba kiểu hydride</h2>
<ul>
<li><b>Hydride ion</b> (kim loại kiềm, kiềm thổ): NaH, CaH₂ chứa H⁻, phản ứng mạnh với nước: NaH + H₂O → NaOH + H₂.</li>
<li><b>Hydride cộng hoá trị</b> (phi kim): CH₄, NH₃, H₂O, HF.</li>
<li><b>Hydride kim loại/xen kẽ</b>: palladium hấp thụ lượng H₂ gấp hàng trăm lần thể tích của nó – một hướng lưu trữ hydrogen.</li>
</ul>
<h2>4. Ứng dụng & an toàn</h2>
<p>Tổng hợp NH₃ (Haber–Bosch) và lọc dầu tiêu thụ phần lớn hydrogen; ngoài ra hydro hoá dầu thực vật, sản xuất methanol, pin nhiên liệu. H₂ cháy với ngọn lửa gần như vô hình, hỗn hợp với không khí nổ trong khoảng nồng độ rất rộng (4–75%) – thảm hoạ khí cầu Hindenburg (1937) đã chấm dứt kỉ nguyên khí cầu chở khách.</p>
${w("mol3d", { ids: ["h2", "ch4", "nh3", "h2o"] })}`,
      key: ["H: 1s¹, tạo H⁺ và H⁻; ba đồng vị H, D, T.", "Công nghiệp: reforming CH₄ + H₂O → CO + 3H₂; điện phân nước cho H₂ xanh.", "Hydride ion (NaH), cộng hoá trị (CH₄), kim loại (Pd–H).", "H₂ dễ cháy nổ trong khoảng 4–75% với không khí."],
      quiz: [
        { q: "Hạt nhân deuterium gồm:", o: ["1 proton", "1 proton + 1 neutron", "1 proton + 2 neutron", "2 proton"], a: 1, e: "²H: Z = 1, A = 2." },
        { q: "Phần trăm khối lượng hydrogen trong nước (H = 1,008; O = 16,00) là:", num: 11.19, tol: 0.01, unit: "%", e: "2,016 / 18,015 × 100% ≈ 11,19%." },
        { q: "Trong NaH, hydrogen có số oxi hoá:", o: ["+1", "0", "−1", "+2"], a: 2, e: "NaH là hydride ion, chứa H⁻." },
        { q: "Phản ứng reforming CH₄ + H₂O → CO + 3H₂ toả nhiệt mạnh.", tf: false, e: "Nó thu nhiệt (ΔH ≈ +206 kJ) nên cần ~800 °C." }
      ]
    },
    {
      title: "Oxygen, ozone & không khí", level: "PT", min: 13, tags: "oxygen ozone khong khi chung cat phan doan oxide peroxide superoxide tang ozone thuan tu KClO3",
      lead: "Cứ 5 phân tử không khí bạn hít vào thì có 1 phân tử O₂ – và O₂ lỏng màu xanh nhạt bị nam châm hút.",
      body: `
<h2>1. Thành phần không khí khô</h2>
<table><tr><th>Khí</th><th>% thể tích</th><th>t°s (°C)</th></tr>
<tr><td>N₂</td><td>78,08</td><td>−196</td></tr><tr><td>O₂</td><td>20,95</td><td>−183</td></tr>
<tr><td>Ar</td><td>0,93</td><td>−186</td></tr><tr><td>CO₂</td><td>≈ 0,042 (~420 ppm, đang tăng)</td><td>thăng hoa −78,5</td></tr></table>
<p>Công nghiệp tách khí bằng <b>chưng cất phân đoạn không khí lỏng</b>: khi nâng nhiệt độ, N₂ (t°s thấp nhất) bay hơi trước, O₂ còn lại sau cùng.</p>
<h2>2. Điều chế O₂ trong phòng thí nghiệm</h2>
<div class="eq left">2KClO₃ → 2KCl + 3O₂ &nbsp; (xúc tác MnO₂, đun nóng)<br>2H₂O₂ → 2H₂O + O₂ &nbsp; (xúc tác MnO₂)<br>2KMnO₄ → K₂MnO₄ + MnO₂ + O₂</div>
${w("balancer", { eq: "KClO3 -> KCl + O2" })}
<h2>3. Các loại oxide & hợp chất oxygen</h2>
<ul>
<li><b>Oxide base</b> (kim loại mạnh): Na₂O, CaO. <b>Oxide acid</b> (phi kim): SO₃, P₄O₁₀, CO₂. <b>Lưỡng tính</b>: Al₂O₃, ZnO. <b>Trung tính</b>: CO, NO, N₂O.</li>
<li><b>Peroxide</b> (O₂²⁻, O có số oxi hoá −1): H₂O₂, Na₂O₂. <b>Superoxide</b> (O₂⁻): KO₂ – dùng trong mặt nạ dưỡng khí: 4KO₂ + 2CO₂ → 2K₂CO₃ + 3O₂.</li>
<li>O₂ <b>thuận từ</b> (2 electron độc thân, thuyết MO giải thích).</li>
</ul>
<h2>4. Ozone O₃</h2>
<p>Phân tử gấp khúc (116,8°), lai cộng hưởng, là chất oxi hoá mạnh hơn O₂ nhiều (dùng khử trùng nước, tẩy màu). Tạo thành khi O₂ hấp thụ UV hoặc phóng điện: 3O₂ → 2O₃.</p>
<ul>
<li><b>Ở tầng bình lưu</b> (15–35 km): tầng ozone hấp thụ tia UV-B, UV-C có hại – “tấm kem chống nắng” của Trái Đất.</li>
<li><b>Ở mặt đất</b>: ozone là chất ô nhiễm trong khói mù quang hoá (NOₓ + hợp chất hữu cơ bay hơi + nắng), gây hại phổi.</li>
</ul>
${w("mol3d", { ids: ["o2", "o3", "h2o2"] })}`,
      key: ["Không khí khô: N₂ 78%, O₂ 21%, Ar 0,93%, CO₂ ~0,04%.", "Chưng cất không khí lỏng: N₂ bay hơi trước.", "Điều chế O₂: nhiệt phân KClO₃, KMnO₄; phân huỷ H₂O₂ (xúc tác MnO₂).", "Oxide base/acid/lưỡng tính/trung tính; peroxide O₂²⁻, superoxide O₂⁻.", "O₃: tốt ở bình lưu, xấu ở mặt đất."],
      quiz: [
        { q: "Nhiệt phân hoàn toàn 24,5 g KClO₃ (M = 122,5). Khối lượng O₂ (g) thu được:", num: 9.6, tol: 0.01, unit: "g", e: "0,200 mol KClO₃ → 0,300 mol O₂ × 32,0 = 9,60 g." },
        { q: "Khi không khí lỏng ấm dần, khí nào bay hơi đầu tiên?", o: ["O₂", "Ar", "N₂", "CO₂"], a: 2, e: "N₂ có nhiệt độ sôi thấp nhất (−196 °C)." },
        { q: "Oxide nào là oxide lưỡng tính?", o: ["CaO", "SO₃", "Al₂O₃", "CO"], a: 2, e: "Al₂O₃ tan trong cả acid mạnh và base mạnh." },
        { q: "Ozone ở mặt đất có lợi vì chặn tia tử ngoại.", tf: false, e: "Ozone ở tầng bình lưu mới có vai trò đó; ở mặt đất nó là chất ô nhiễm." },
        { q: "Số oxi hoá của O trong Na₂O₂ là:", o: ["−2", "−1", "−½", "0"], a: 1, e: "Ion peroxide O₂²⁻: mỗi O mang −1." }
      ]
    },
    {
      title: "Carbon, silicon & boron", level: "PT", min: 15, tags: "carbon thu hinh kim cuong graphite fullerene silicon silicate thuy tinh xi mang gom boron boric acid CO doc",
      lead: "Cùng nhóm IVA, carbon xây nên sự sống còn silicon xây nên đá và vi mạch. Boron bên cạnh thì luôn “đói” electron.",
      body: `
<h2>1. Các dạng thù hình của carbon</h2>
<table><tr><th>Dạng</th><th>Cấu trúc</th><th>Tính chất</th></tr>
<tr><td>Kim cương</td><td>C sp³, mạng tứ diện 3D</td><td>Cứng nhất tự nhiên, cách điện, dẫn nhiệt rất tốt</td></tr>
<tr><td>Graphite</td><td>Lớp C sp² lục giác, các lớp liên kết yếu</td><td>Mềm, trơn, dẫn điện (electron π giải toả)</td></tr>
<tr><td>Graphene</td><td>Một lớp graphite</td><td>Siêu bền, dẫn điện cực tốt</td></tr>
<tr><td>Fullerene C₆₀</td><td>Quả bóng 12 ngũ giác + 20 lục giác</td><td>Phát hiện 1985 (Nobel 1996)</td></tr></table>
${w("mol3d", { ids: ["c60", "co2", "co3", "boricacid"] })}
<h2>2. Oxide của carbon</h2>
<ul>
<li><b>CO</b>: không màu, không mùi, rất độc – gắn vào hemoglobin chặt hơn O₂ khoảng 200–250 lần. Sinh ra khi đốt thiếu không khí (bếp than, máy phát trong phòng kín).</li>
<li><b>CO₂</b>: oxide acid; CO₂ + H₂O ⇌ H₂CO₃; tạo muối carbonate (CaCO₃ – đá vôi, vỏ sò) và hydrogencarbonate (NaHCO₃ – baking soda).</li>
</ul>
<h2>3. Silicon & silicate</h2>
<p>Si là nguyên tố phổ biến thứ hai trong vỏ Trái Đất (~28% khối lượng), luôn ở dạng hợp chất với oxygen. Đơn vị cơ bản: tứ diện <b>SiO₄</b> nối với nhau qua đỉnh O.</p>
<div class="eq">SiO₂ + 2C → Si + 2CO &nbsp;&nbsp; (lò hồ quang ~2000 °C)</div>
<ul>
<li>Si siêu tinh khiết là nền của vi mạch và pin mặt trời.</li>
<li><b>Thuỷ tinh thường</b> (soda – vôi): nấu chảy SiO₂ + Na₂CO₃ + CaCO₃. <b>Thuỷ tinh borosilicate</b> (thêm B₂O₃) giãn nở nhiệt ít, chịu sốc nhiệt – dụng cụ thí nghiệm.</li>
<li><b>Xi măng Portland</b>: nung đá vôi + đất sét ~1450 °C thành clinker (calcium silicate). Sản xuất xi măng thải khoảng 7–8% lượng CO₂ toàn cầu, phần lớn từ CaCO₃ → CaO + CO₂.</li>
<li><b>Gốm sứ</b>: nung đất sét (aluminosilicate) – cứng, chịu nhiệt, cách điện.</li>
</ul>
<h2>4. Boron – nguyên tố thiếu electron</h2>
<p>B (nhóm IIIA) là á kim, chỉ có 3 electron hoá trị ⇒ các hợp chất BX₃ thiếu electron, là <b>acid Lewis</b>. Boric acid B(OH)₃ là acid yếu nhưng không nhường H⁺ của chính nó: nó <b>nhận OH⁻</b> của nước: B(OH)₃ + H₂O ⇌ [B(OH)₄]⁻ + H⁺ (pK<sub>a</sub> ≈ 9,2). Boron nitride dạng lục giác (“graphite trắng”) và dạng lập phương (cứng gần bằng kim cương).</p>`,
      key: ["Kim cương sp³ cứng, cách điện; graphite sp² dẫn điện; graphene; C₆₀.", "CO rất độc (gắn hemoglobin); CO₂ là oxide acid.", "Silicate: tứ diện SiO₄; SiO₂ + 2C → Si + 2CO.", "Thuỷ tinh, xi măng, gốm đều từ silicate; xi măng thải nhiều CO₂.", "B thiếu electron ⇒ BX₃, B(OH)₃ là acid Lewis."],
      quiz: [
        { q: "Graphite dẫn điện được là nhờ:", o: ["Các ion tự do", "Electron π giải toả trong các lớp", "Liên kết hydrogen", "Tạp chất kim loại"], a: 1, e: "Mỗi C sp² còn một electron p tham gia hệ π giải toả trên cả lớp." },
        { q: "Phần trăm khối lượng Si trong SiO₂ (Si = 28,09; O = 16,00) là:", num: 46.7, tol: 0.01, unit: "%", e: "28,09 / 60,09 × 100% ≈ 46,7%." },
        { q: "Khí nào gây ngộ độc khi đốt than trong phòng kín?", o: ["CO₂", "CO", "N₂", "O₃"], a: 1, e: "CO gắn chặt vào hemoglobin, ngăn vận chuyển O₂." },
        { q: "Boric acid B(OH)₃ thể hiện tính acid bằng cách nhận ion OH⁻ (acid Lewis).", tf: true, e: "B(OH)₃ + H₂O ⇌ [B(OH)₄]⁻ + H⁺." },
        { q: "Thêm B₂O₃ vào thuỷ tinh tạo thuỷ tinh borosilicate có ưu điểm:", o: ["Rẻ hơn", "Giãn nở nhiệt ít, chịu sốc nhiệt", "Có màu xanh", "Dẫn điện"], a: 1, e: "Dùng cho cốc, bình thí nghiệm và đồ nấu chịu nhiệt." }
      ]
    },
    {
      title: "Phosphorus & hợp chất", level: "PT", min: 12, tags: "phosphorus P trang do den P4 P4O10 phosphoric acid phosphate phan lan supephosphate ATP chu trinh phosphorus",
      lead: "Năm 1669, Hennig Brand đun cạn hàng chục xô nước tiểu để tìm “hòn đá triết gia” – và thu được một chất phát sáng trong bóng tối.",
      body: `
<h2>1. Ba dạng thù hình</h2>
<table><tr><th>Dạng</th><th>Cấu trúc</th><th>Tính chất</th></tr>
<tr><td>P trắng</td><td>Phân tử P₄ tứ diện, góc 60° rất căng</td><td>Rất hoạt động, tự bốc cháy ~30 °C, phát quang, rất độc; bảo quản dưới nước</td></tr>
<tr><td>P đỏ</td><td>Polymer (chuỗi P₄ mở vòng)</td><td>Bền hơn, ít độc; dùng ở vỏ bao diêm</td></tr>
<tr><td>P đen</td><td>Lớp như graphite</td><td>Bền nhất; lớp đơn “phosphorene” là vật liệu bán dẫn</td></tr></table>
${w("mol3d", { ids: ["p4", "h3po4", "atp"] })}
<h2>2. Sản xuất & phản ứng</h2>
<div class="eq left">2Ca₃(PO₄)₂ + 6SiO₂ + 10C → 6CaSiO₃ + 10CO + P₄ &nbsp; (lò điện)<br>P₄ + 5O₂ → P₄O₁₀ &nbsp; (khói trắng)<br>P₄O₁₀ + 6H₂O → 4H₃PO₄</div>
<p>P₄O₁₀ hút nước cực mạnh – chất làm khô. <b>H₃PO₄</b> là acid ba nấc, trung bình yếu (pK<sub>a1</sub> ≈ 2,1); có trong nước giải khát cola, dùng sản xuất phân bón và chất tẩy rửa.</p>
<h2>3. Phân lân</h2>
<p>Quặng apatite Ca₃(PO₄)₂ không tan, cây khó hấp thụ ⇒ chuyển sang dạng tan:</p>
<div class="eq">Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄ &nbsp; (superphosphate đơn)</div>
<p>Ngoài ra có phân DAP (NH₄)₂HPO₄ cung cấp cả N và P. Trữ lượng quặng phosphate tập trung chủ yếu ở Morocco – phosphorus là tài nguyên hữu hạn, không có chất thay thế trong nông nghiệp.</p>
<h2>4. Phosphorus và sự sống</h2>
<p>Khung xương DNA/RNA là chuỗi đường – phosphate; ATP lưu trữ năng lượng trong liên kết phosphoanhydride; xương và răng chứa hydroxyapatite Ca₅(PO₄)₃OH. Phosphate dư từ phân bón chảy vào ao hồ gây <b>phú dưỡng</b> – tảo nở hoa, nước thiếu oxygen.</p>`,
      key: ["P trắng (P₄, rất hoạt động), P đỏ (diêm), P đen (bền nhất).", "P₄ + 5O₂ → P₄O₁₀; P₄O₁₀ + 6H₂O → 4H₃PO₄.", "H₃PO₄ acid ba nấc.", "Superphosphate: Ca₃(PO₄)₂ + 2H₂SO₄ → Ca(H₂PO₄)₂ + 2CaSO₄.", "P trong DNA, ATP, xương; dư thừa gây phú dưỡng."],
      quiz: [
        { q: "Góc liên kết P–P–P trong phân tử P₄ là (độ):", num: 60, tol: 0, unit: "°", e: "Bốn nguyên tử ở bốn đỉnh tứ diện đều: mỗi mặt là tam giác đều ⇒ 60°." },
        { q: "Phần trăm khối lượng P trong Ca₃(PO₄)₂ (M = 310,2) là:", num: 19.97, tol: 0.01, unit: "%", e: "2 × 30,97 / 310,2 × 100% ≈ 19,97%." },
        { q: "P trắng được bảo quản dưới nước vì:", o: ["Nó tan trong nước", "Nó tự bốc cháy trong không khí", "Nó hút ẩm", "Nó bay hơi"], a: 1, e: "P₄ tự bốc cháy ở khoảng 30 °C khi tiếp xúc với O₂." },
        { q: "H₃PO₄ là acid ba nấc.", tf: true, e: "Có ba nguyên tử H liên kết với O có thể phân li lần lượt." }
      ]
    },
    {
      title: "Khí hiếm – không còn “trơ”", level: "PT", min: 10, tags: "khi hiem nhom VIIIA 18 helium neon argon krypton xenon radon XeF2 XeF4 Bartlett",
      lead: "Suốt 70 năm, sách giáo khoa gọi chúng là “khí trơ”. Năm 1962, Neil Bartlett chứng minh điều ngược lại bằng một lọ bột màu vàng cam.",
      body: `
${w("periodic", { only: [2, 10, 18, 36, 54, 86, 118], highlight: [2, 10, 18, 36, 54, 86], compact: true, noControls: true, title: "Nhóm 18 – khí hiếm" })}
<h2>1. Phát hiện</h2>
<p>Lord Rayleigh nhận thấy N₂ tách từ không khí nặng hơn N₂ điều chế hoá học khoảng 0,5%. Cùng William Ramsay, ông tìm ra <b>argon</b> (1894) – sau đó Ramsay lần lượt tìm ra He, Ne, Kr, Xe và nhận Nobel Hoá học 1904. Cả một cột mới được thêm vào bảng tuần hoàn.</p>
<h2>2. Tính chất & ứng dụng</h2>
<table><tr><th>Khí</th><th>Ứng dụng tiêu biểu</th></tr>
<tr><td>He</td><td>Bóng bay, khí cầu (không cháy); He lỏng (4,2 K) làm lạnh nam châm siêu dẫn MRI; lặn sâu (heliox)</td></tr>
<tr><td>Ne</td><td>Đèn quảng cáo màu đỏ cam</td></tr>
<tr><td>Ar</td><td>Khí bảo vệ khi hàn, trong bóng đèn sợi đốt; rẻ nhất vì chiếm 0,93% không khí</td></tr>
<tr><td>Kr, Xe</td><td>Đèn pha, đèn flash; Xe dùng gây mê và động cơ ion của tàu vũ trụ</td></tr>
<tr><td>Rn</td><td>Phóng xạ; tích tụ trong nhà từ đất đá – nguyên nhân thứ hai gây ung thư phổi sau thuốc lá</td></tr></table>
<p>Lớp vỏ ngoài đầy đủ (ns²np⁶) ⇒ năng lượng ion hoá rất cao, hầu như không phản ứng. Nhưng khi đi xuống nhóm, nguyên tử lớn hơn, electron ngoài bị giữ yếu hơn ⇒ Xe đã đủ “mềm” để phản ứng với chất oxi hoá rất mạnh.</p>
<h2>3. Hợp chất của xenon</h2>
<p>Bartlett nhận thấy PtF₆ oxi hoá được O₂ thành O₂⁺; năng lượng ion hoá của Xe (1170 kJ/mol) gần bằng O₂ (1165 kJ/mol) ⇒ ông thử với Xe và tạo được hợp chất khí hiếm đầu tiên. Ngay sau đó XeF₂, XeF₄, XeF₆, XeO₃ được tổng hợp.</p>
${w("mol3d", { ids: ["xef2"] })}
${w("vsepr", { only: ["AX2E3", "AX4E2"] }, "XeF₂: 5 cặp e quanh Xe, 3 cặp tự do ở mặt phẳng xích đạo ⇒ thẳng hàng. XeF₄: 6 cặp, 2 cặp tự do đối diện ⇒ vuông phẳng.")}`,
      key: ["Nhóm 18: ns²np⁶, năng lượng ion hoá cao, rất kém hoạt động.", "Ar phát hiện 1894 (Rayleigh, Ramsay).", "Ứng dụng: He (MRI, bóng bay), Ne (đèn), Ar (hàn), Xe (gây mê, động cơ ion).", "Rn phóng xạ – nguy cơ ung thư phổi.", "Bartlett 1962: hợp chất Xe đầu tiên; XeF₂ thẳng, XeF₄ vuông phẳng."],
      quiz: [
        { q: "Phân tử XeF₂ có hình dạng:", o: ["Gấp khúc", "Thẳng", "Tam giác phẳng", "Chữ T"], a: 1, e: "AX₂E₃: 3 cặp tự do chiếm mặt phẳng xích đạo ⇒ hai F thẳng hàng." },
        { q: "Tổng số cặp electron (liên kết + tự do) quanh Xe trong XeF₄ là:", num: 6, tol: 0, e: "4 cặp liên kết + 2 cặp tự do (AX₄E₂)." },
        { q: "Khí bóng bay helium được dùng thay hydrogen chủ yếu vì:", o: ["He nhẹ hơn H₂", "He không cháy", "He rẻ hơn", "He có màu"], a: 1, e: "H₂ nhẹ hơn nhưng dễ cháy nổ; He trơ." },
        { q: "Radon là khí hiếm phóng xạ có thể tích tụ trong nhà và gây ung thư phổi.", tf: true, e: "WHO xếp radon là nguyên nhân thứ hai gây ung thư phổi." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: KIM LOẠI ===================== */
  Chem.extendChapter("kimloai", [
    {
      title: "Khối f: lanthanide & actinide", level: "DC", min: 12, tags: "khoi f lanthanide actinide dat hiem co lap lanthanide nam cham NdFeB uranium plutonium americium Seaborg",
      lead: "Mười lăm nguyên tố giống nhau đến mức mất hơn một thế kỉ mới tách được hết. Ngày nay chúng nằm trong mọi chiếc điện thoại và tuabin gió.",
      body: `
<h2>1. Vị trí</h2>
<p>Hai hàng tách riêng ở đáy bảng tuần hoàn là <b>khối f</b>: electron điền vào phân lớp 4f (lanthanide, La–Lu, Z = 57–71) và 5f (actinide, Ac–Lr, Z = 89–103). Chúng được đặt riêng để bảng không quá rộng (32 cột).</p>
${w("periodic", { mode: "block", compact: true })}
<h2>2. Lanthanide (đất hiếm)</h2>
<ul>
<li>Electron 4f nằm sâu bên trong, ít tham gia liên kết ⇒ các lanthanide có tính chất hoá học rất giống nhau, số oxi hoá đặc trưng <b>+3</b> (ngoài ra Ce⁴⁺, Eu²⁺).</li>
<li><b>Sự co lanthanide</b>: bán kính giảm dần từ La đến Lu do electron 4f che chắn kém. Hệ quả: Hf (sau dãy lanthanide) có bán kính gần như bằng Zr ⇒ hai nguyên tố này cực khó tách.</li>
<li>“Đất hiếm” gồm 15 lanthanide + Sc + Y; thực ra không quá hiếm trong vỏ Trái Đất, nhưng phân tán và khó tách (dùng chiết dung môi, trao đổi ion qua hàng trăm bậc).</li>
</ul>
<table><tr><th>Nguyên tố</th><th>Ứng dụng</th></tr>
<tr><td>Nd</td><td>Nam châm vĩnh cửu Nd₂Fe₁₄B mạnh nhất – động cơ xe điện, tuabin gió, tai nghe</td></tr>
<tr><td>Eu, Tb</td><td>Chất phát quang đỏ, xanh lá trong màn hình, đèn huỳnh quang</td></tr>
<tr><td>Ce</td><td>CeO₂ trong bộ chuyển đổi xúc tác ô tô, bột đánh bóng kính</td></tr>
<tr><td>Nd, Er</td><td>Laser Nd:YAG; Er khuếch đại tín hiệu cáp quang</td></tr>
<tr><td>Gd</td><td>Chất tương phản MRI</td></tr></table>
<h2>3. Actinide</h2>
<ul>
<li>Tất cả đều <b>phóng xạ</b>. Chỉ Th và U tồn tại lượng lớn trong tự nhiên (²³⁸U chiếm 99,27%, ²³⁵U 0,72% uranium tự nhiên).</li>
<li>Các nguyên tố sau U (transuranium) được tổng hợp nhân tạo. Glenn Seaborg đề xuất tách actinide thành hàng riêng (1944) và nhận Nobel 1951.</li>
<li>Ứng dụng: ²³⁵U, ²³⁹Pu nhiên liệu hạt nhân; ²³⁸Pu làm pin nhiệt điện phóng xạ cho tàu Voyager, xe tự hành sao Hoả; ²⁴¹Am trong đầu báo khói.</li>
</ul>`,
      key: ["Khối f: lanthanide (4f, Z 57–71) và actinide (5f, Z 89–103).", "Lanthanide giống nhau, số oxi hoá +3; co lanthanide ⇒ Hf ≈ Zr.", "Đất hiếm = 15 lanthanide + Sc + Y; Nd trong nam châm mạnh nhất.", "Actinide đều phóng xạ; U, Pu nhiên liệu; Am-241 trong đầu báo khói."],
      quiz: [
        { q: "Dãy lanthanide (La → Lu) gồm bao nhiêu nguyên tố?", num: 15, tol: 0, e: "Z = 57 đến 71." },
        { q: "Số oxi hoá đặc trưng của các lanthanide là:", o: ["+1", "+2", "+3", "+4"], a: 2, e: "Mất 2 electron 6s và 1 electron 5d/4f." },
        { q: "Hệ quả của sự co lanthanide là:", o: ["Hf và Zr có bán kính gần bằng nhau", "Lanthanide là kim loại kiềm", "Lanthanide không phản ứng với nước", "Actinide bền"], a: 0, e: "Bán kính giảm bù đúng phần tăng thêm một lớp ⇒ Hf ≈ Zr." },
        { q: "Nam châm vĩnh cửu mạnh nhất hiện nay chứa nguyên tố đất hiếm:", o: ["Ce", "Nd", "Eu", "La"], a: 1, e: "Nam châm neodymium Nd₂Fe₁₄B." },
        { q: "Mọi actinide đều có đồng vị bền, không phóng xạ.", tf: false, e: "Ngược lại: mọi đồng vị của actinide đều phóng xạ." }
      ]
    },
    {
      title: "Luyện gang & thép", level: "PT", min: 12, tags: "luyen gang lo cao quang hematite magnetite than coc da voi xi gang thep lo thoi oxygen lo dien hong quang thep khong gi hydrogen xanh",
      lead: "Thép là vật liệu kim loại được sản xuất nhiều nhất thế giới – gần 2 tỉ tấn mỗi năm. Mọi thứ bắt đầu trong một lò cao cao hơn tòa nhà 10 tầng.",
      body: `
<h2>1. Nguyên liệu lò cao</h2>
<ul>
<li><b>Quặng sắt</b>: hematite Fe₂O₃, magnetite Fe₃O₄.</li>
<li><b>Than cốc</b> (C): nhiên liệu và chất khử.</li>
<li><b>Đá vôi</b> CaCO₃: chất trợ dung tạo xỉ, loại tạp chất SiO₂.</li>
<li><b>Không khí nóng</b> thổi từ dưới lên.</li>
</ul>
<h2>2. Các phản ứng chính (từ dưới lên)</h2>
<div class="eq left">C + O₂ → CO₂ &nbsp; (toả nhiệt mạnh, ~2000 °C ở đáy)<br>CO₂ + C → 2CO &nbsp; (tạo chất khử)<br>Fe₂O₃ + 3CO → 2Fe + 3CO₂ &nbsp; (khử oxide sắt)<br>CaCO₃ → CaO + CO₂;&nbsp; CaO + SiO₂ → CaSiO₃ (xỉ)</div>
${w("balancer", { eq: "Fe2O3 + CO -> Fe + CO2" })}
<p>Sắt nóng chảy và xỉ (nhẹ hơn, nổi lên trên) được tháo ra riêng. Sản phẩm là <b>gang</b>: chứa khoảng 4% C cùng Si, Mn, P, S ⇒ giòn, chỉ dùng đúc.</p>
<h2>3. Luyện thép</h2>
<ul>
<li><b>Lò thổi oxygen</b>: thổi O₂ tinh khiết vào gang lỏng, đốt bớt C (thành CO), Si, P ⇒ thép chứa dưới 2% C (thường 0,1–1,5%).</li>
<li><b>Lò điện hồ quang</b>: nấu chảy thép phế liệu – tái chế, ít phát thải hơn.</li>
<li><b>Thép hợp kim</b>: thép không gỉ chứa ≥ 10,5% Cr (phổ biến 18% Cr, 8% Ni) – Cr tạo lớp Cr₂O₃ mỏng tự “vá” bảo vệ; thép Mn chịu va đập; thép W làm dao cắt.</li>
</ul>
<table><tr><th>Vật liệu</th><th>% C</th><th>Tính chất</th></tr>
<tr><td>Gang</td><td>2–5</td><td>Cứng, giòn, dễ đúc</td></tr>
<tr><td>Thép carbon thấp</td><td>&lt; 0,25</td><td>Dẻo, dễ dát, hàn – xây dựng, vỏ xe</td></tr>
<tr><td>Thép carbon cao</td><td>0,6–1,5</td><td>Cứng – dao, lò xo, dụng cụ</td></tr></table>
<div class="callout fun"><b>Thép xanh</b>Ngành thép thải khoảng 7–9% CO₂ toàn cầu. Giải pháp đang thử nghiệm: dùng <b>hydrogen</b> thay than cốc để khử quặng: Fe₂O₃ + 3H₂ → 2Fe + 3H₂O – sản phẩm phụ chỉ là nước, nếu H₂ được sản xuất bằng điện tái tạo.</div>`,
      key: ["Lò cao: quặng sắt + than cốc + đá vôi + không khí nóng.", "Chất khử chính là CO: Fe₂O₃ + 3CO → 2Fe + 3CO₂.", "CaO + SiO₂ → CaSiO₃ (xỉ).", "Gang ~4% C, giòn; thép < 2% C; thép không gỉ ≥ 10,5% Cr.", "Thép xanh: khử quặng bằng H₂."],
      quiz: [
        { q: "Khối lượng sắt (kg) tối đa thu được từ 1000 kg Fe₂O₃ (Fe = 55,85; O = 16,00) là:", num: 699, tol: 0.01, unit: "kg", e: "%Fe = 2 × 55,85 / 159,7 ≈ 69,9% ⇒ 699 kg." },
        { q: "Vai trò của đá vôi trong lò cao là:", o: ["Chất khử", "Nhiên liệu", "Tạo xỉ, loại SiO₂", "Tạo hợp kim"], a: 2, e: "CaCO₃ → CaO, CaO + SiO₂ → CaSiO₃ (xỉ)." },
        { q: "Chất khử trực tiếp oxide sắt chủ yếu trong lò cao là:", o: ["C", "CO", "CO₂", "H₂"], a: 1, e: "CO sinh ra từ CO₂ + C ở nhiệt độ cao." },
        { q: "Gang chứa nhiều carbon hơn thép.", tf: true, e: "Gang ~2–5% C; thép dưới 2% C." },
        { q: "Thép không gỉ chống ăn mòn chủ yếu nhờ nguyên tố:", o: ["Carbon", "Chromium", "Mangan", "Lưu huỳnh"], a: 1, e: "Cr tạo màng Cr₂O₃ mỏng, bền, tự phục hồi." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: PHỐI TRÍ & CƠ KIM ===================== */
  Chem.extendChapter("phoitri", [
    {
      title: "Hoá học cơ kim & xúc tác đồng thể", level: "CN", min: 15, tags: "co kim organometallic quy tac 18 electron ferrocene carbonyl kim loai Grignard xuc tac dong the Suzuki Heck metathesis Ziegler Natta",
      lead: "Khi kim loại bắt tay trực tiếp với carbon, hoá học hữu cơ có thêm những công cụ đã mang về hơn chục giải Nobel.",
      body: `
<h2>1. Hợp chất cơ kim</h2>
<p>Là hợp chất có <b>liên kết kim loại – carbon</b>. Ví dụ sớm: muối Zeise K[PtCl₃(C₂H₄)] (1827); Ni(CO)₄ (Mond, 1890) – dùng tinh chế nickel: Ni + 4CO ⇌ Ni(CO)₄ ở ~50 °C, phân huỷ lại ở ~230 °C. Trong tự nhiên: vitamin B₁₂ có liên kết Co–C.</p>
<h2>2. Quy tắc 18 electron</h2>
<p>Phức cơ kim bền thường có tổng 18 electron hoá trị quanh kim loại (lấp đầy ns, np, (n−1)d – tương tự octet). Đếm theo cách trung hoà: electron của kim loại (số nhóm) + electron do phối tử cho (CO: 2; C₅H₅: 5; PR₃: 2; H, Cl, CH₃: 1).</p>
<table><tr><th>Phức</th><th>Kim loại</th><th>Phối tử</th><th>Tổng</th></tr>
<tr><td>Cr(CO)₆</td><td>6</td><td>6 × 2</td><td>18</td></tr>
<tr><td>Fe(CO)₅</td><td>8</td><td>5 × 2</td><td>18</td></tr>
<tr><td>Ni(CO)₄</td><td>10</td><td>4 × 2</td><td>18</td></tr>
<tr><td>Fe(C₅H₅)₂ (ferrocene)</td><td>8</td><td>2 × 5</td><td>18</td></tr></table>
<p><b>Ferrocene</b> (1951) có cấu trúc “bánh sandwich”: nguyên tử Fe kẹp giữa hai vòng cyclopentadienyl thơm. Việc giải cấu trúc này mở ra ngành cơ kim hiện đại (Nobel 1973: Fischer, Wilkinson).</p>
${w("mol3d", { ids: ["ferrocene"] })}
<h2>3. Thuốc thử cơ kim trong tổng hợp</h2>
<ul>
<li><b>Grignard</b> RMgX (Nobel 1912): carbon mang điện âm một phần ⇒ nucleophile mạnh, tấn công C=O tạo liên kết C–C mới. Phải dùng dung môi ether khan – nước phá huỷ ngay: RMgX + H₂O → RH + Mg(OH)X.</li>
<li>Organolithium RLi: base và nucleophile còn mạnh hơn; cuprate R₂CuLi cộng 1,4 vào enone.</li>
</ul>
<h2>4. Xúc tác đồng thể – những giải Nobel</h2>
<table><tr><th>Quá trình</th><th>Kim loại</th><th>Ứng dụng</th><th>Nobel</th></tr>
<tr><td>Trùng hợp Ziegler–Natta</td><td>Ti/Al</td><td>Polyethylene, polypropylene</td><td>1963</td></tr>
<tr><td>Hydro hoá (xúc tác Wilkinson), hydro hoá bất đối</td><td>Rh, Ru</td><td>Thuốc đơn đối quang (L-DOPA)</td><td>2001</td></tr>
<tr><td>Hoán vị olefin (metathesis)</td><td>Ru, Mo</td><td>Polymer, dược phẩm</td><td>2005</td></tr>
<tr><td>Ghép cặp chéo Heck, Negishi, Suzuki</td><td>Pd</td><td>Nối hai mảnh carbon – thuốc, OLED</td><td>2010</td></tr></table>
<p>Chu trình xúc tác điển hình của Pd: <b>cộng oxi hoá</b> (Pd⁰ chèn vào liên kết C–X) → <b>chuyển kim loại</b> (nhóm R thứ hai chuyển từ B/Zn sang Pd) → <b>khử tách</b> (tạo liên kết C–C mới, trả lại Pd⁰).</p>
<div class="callout warn"><b>Mặt tối</b>Tetraethyllead Pb(C₂H₅)₄ từng được pha vào xăng chống kích nổ suốt nửa thế kỉ, gây nhiễm độc chì toàn cầu; nó đã bị cấm trên toàn thế giới (quốc gia cuối cùng ngừng bán năm 2021).</div>`,
      key: ["Cơ kim: liên kết kim loại – carbon.", "Quy tắc 18 electron: Cr(CO)₆, Fe(CO)₅, Ni(CO)₄, ferrocene.", "Ferrocene: cấu trúc sandwich.", "Grignard RMgX là nucleophile carbon, cần môi trường khan.", "Xúc tác: Ziegler–Natta, metathesis, ghép cặp Pd (cộng oxi hoá – chuyển kim loại – khử tách)."],
      quiz: [
        { q: "Đếm tổng số electron hoá trị quanh kim loại trong Cr(CO)₆:", num: 18, tol: 0, e: "Cr (nhóm 6) cho 6 e + 6 CO × 2 e = 18." },
        { q: "Ferrocene có cấu trúc:", o: ["Tứ diện", "Vuông phẳng", "Sandwich – Fe kẹp giữa hai vòng C₅H₅", "Thẳng"], a: 2, e: "Hai vòng cyclopentadienyl song song, Fe ở giữa." },
        { q: "Giải Nobel 2010 trao cho phản ứng ghép cặp chéo xúc tác bởi:", o: ["Ni", "Pd", "Pt", "Fe"], a: 1, e: "Heck, Negishi, Suzuki – palladium." },
        { q: "Phản ứng Grignard phải tiến hành trong điều kiện khan nước.", tf: true, e: "Nước proton hoá RMgX thành RH, phá huỷ thuốc thử." },
        { q: "Quy trình Mond dùng Ni(CO)₄ để:", o: ["Sản xuất CO", "Tinh chế nickel", "Làm thuốc", "Chống kích nổ"], a: 1, e: "Ni tạo Ni(CO)₄ dễ bay hơi, tạp chất thì không; sau đó phân huỷ lại thu Ni tinh khiết." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: HYDROCARBON ===================== */
  Chem.extendChapter("hydrocarbon", [
    {
      title: "Dầu mỏ, khí thiên nhiên & lọc hoá dầu", level: "PT", min: 13, tags: "dau mo khi thien nhien chung cat phan doan cracking reforming chi so octane xang dau diesel LNG hoa dau",
      lead: "Một thùng dầu thô là hỗn hợp của hàng nghìn hydrocarbon. Nhà máy lọc dầu tách và “nặn” lại chúng thành xăng, nhựa, thuốc.",
      body: `
<h2>1. Chưng cất phân đoạn</h2>
<p>Dầu thô được đun nóng (~400 °C) và đưa vào tháp chưng cất: phân tử nhỏ (nhiệt độ sôi thấp) lên đỉnh, phân tử lớn ở lại đáy.</p>
<table><tr><th>Phân đoạn</th><th>Số C</th><th>t°s (≈ °C)</th><th>Ứng dụng</th></tr>
<tr><td>Khí</td><td>C₁–C₄</td><td>&lt; 25</td><td>LPG (propane, butane), nhiên liệu</td></tr>
<tr><td>Xăng, naphtha</td><td>C₅–C₁₀</td><td>40–200</td><td>Xăng, nguyên liệu hoá dầu</td></tr>
<tr><td>Dầu hoả (kerosene)</td><td>C₁₀–C₁₆</td><td>150–275</td><td>Nhiên liệu phản lực</td></tr>
<tr><td>Diesel</td><td>C₁₄–C₂₀</td><td>250–350</td><td>Động cơ diesel</td></tr>
<tr><td>Dầu nặng, dầu nhờn</td><td>C₂₀–C₅₀</td><td>&gt; 350</td><td>Tàu thuỷ, bôi trơn</td></tr>
<tr><td>Cặn (bitumen)</td><td>&gt; C₅₀</td><td>—</td><td>Nhựa đường</td></tr></table>
<h2>2. Chế biến</h2>
<ul>
<li><b>Cracking</b>: bẻ gãy phân tử lớn (ít giá trị) thành phân tử nhỏ – xăng và alkene. Cracking xúc tác dùng zeolite; cracking hơi nước tạo ethylene, propylene cho công nghiệp nhựa.</li>
<li><b>Reforming</b>: chuyển alkane mạch thẳng thành mạch nhánh, vòng, arene (benzene, toluene, xylene – “BTX”).</li>
<li><b>Khử lưu huỳnh</b> bằng H₂ để giảm SO₂ khi đốt.</li>
</ul>
${w("balancer", { eq: "C10H22 -> C8H18 + C2H4" })}
<h2>3. Chỉ số octane</h2>
<p>Đo khả năng chống kích nổ (tự bốc cháy sớm) của xăng. Thang chuẩn: <b>isooctane</b> (2,2,4-trimethylpentane, mạch nhánh) = 100; <b>heptane</b> (mạch thẳng) = 0. Xăng RON 95 chống kích nổ như hỗn hợp 95% isooctane + 5% heptane. Mạch nhánh, vòng và arene có chỉ số octane cao – lí do phải reforming.</p>
${w("mol3d", { ids: ["c4h10", "isobutane", "cyclohexane", "toluene"] })}
<h2>4. Khí thiên nhiên</h2>
<p>Chủ yếu là CH₄ (70–90%) cùng ethane, propane. Hoá lỏng ở −162 °C thành <b>LNG</b>, giảm thể tích khoảng 600 lần để vận chuyển bằng tàu. CH₄ cháy sạch hơn than (ít CO₂ trên mỗi đơn vị năng lượng) nhưng bản thân CH₄ rò rỉ là khí nhà kính mạnh.</p>`,
      key: ["Chưng cất phân đoạn tách dầu thô theo nhiệt độ sôi (số C).", "Cracking: phân tử lớn → xăng + alkene; reforming: tăng mạch nhánh, arene.", "Octane: isooctane 100, heptane 0.", "Khí thiên nhiên chủ yếu CH₄; LNG ở −162 °C."],
      quiz: [
        { q: "Một mẫu xăng có khả năng chống kích nổ như hỗn hợp 92% isooctane và 8% heptane. Chỉ số octane của nó là:", num: 92, tol: 0, e: "Theo định nghĩa thang octane." },
        { q: "Mục đích chính của cracking là:", o: ["Tách nước khỏi dầu", "Tăng lượng xăng và alkene từ phân đoạn nặng", "Tạo nhựa đường", "Khử lưu huỳnh"], a: 1, e: "Phân đoạn nặng dư thừa được bẻ thành sản phẩm có giá trị hơn." },
        { q: "Phân đoạn nào có nhiệt độ sôi thấp nhất?", o: ["Diesel", "Kerosene", "Khí C₁–C₄", "Dầu nhờn"], a: 2, e: "Phân tử nhỏ nhất, lực van der Waals yếu nhất." },
        { q: "Alkane mạch nhánh có chỉ số octane cao hơn đồng phân mạch thẳng.", tf: true, e: "Isooctane (100) so với octane mạch thẳng (âm)." },
        { q: "Cân bằng C₁₆H₃₄ → C₈H₁₈ + x C₂H₄. Giá trị x là:", num: 4, tol: 0, e: "C: 16 = 8 + 2x ⇒ x = 4; H: 34 = 18 + 16 ✓." }
      ]
    }
  ]);

  /* ===================== TỔNG HỢP HỮU CƠ ===================== */
  Chem.chapter({
    id: "tonghop", icon: "🧩", title: "Tổng hợp hữu cơ",
    desc: "Các phản ứng tạo liên kết C–C, chiến lược tổng hợp ngược, nhóm bảo vệ, hiệu suất – kinh tế nguyên tử, và hoá học các hợp chất dị vòng.",
    lessons: [
      {
        title: "Phản ứng tạo liên kết C–C", level: "CN", min: 16, tags: "tao lien ket C C Grignard aldol enolate Diels Alder Wittig Michael Suzuki tong hop huu co",
        lead: "Hoá học hữu cơ là nghệ thuật nối các mảnh carbon. Đây là những “mối hàn” quan trọng nhất trong hộp đồ nghề.",
        body: `
<h2>1. Nguyên tắc: nucleophile carbon + electrophile carbon</h2>
<p>Liên kết C–C mới hình thành khi một carbon giàu electron (carbanion, enolate, cơ kim) tấn công một carbon thiếu electron (C=O, C–X).</p>
<h2>2. Thuốc thử Grignard</h2>
<div class="eq left">R–MgX + H₂C=O → (sau thuỷ phân) RCH₂OH &nbsp; (alcohol bậc I)<br>R–MgX + R'CHO → RR'CHOH &nbsp; (bậc II)<br>R–MgX + R'COR'' → RR'R''COH &nbsp; (bậc III)<br>R–MgX + CO₂ → RCOOH &nbsp; (carboxylic acid, thêm 1 C)</div>
<div class="ex"><b>Ví dụ:</b> CH₃MgBr + acetone (CH₃COCH₃), sau đó H₃O⁺ ⇒ (CH₃)₃COH – <i>2-methylpropan-2-ol</i>.</div>
<h2>3. Phản ứng aldol</h2>
<p>Base tách H ở carbon α tạo <b>enolate</b>; enolate cộng vào C=O của phân tử khác ⇒ <b>β-hydroxy carbonyl</b>; đun nóng thì tách nước tạo carbonyl α,β-không no.</p>
<div class="eq">2CH₃CHO → CH₃CH(OH)CH₂CHO (3-hydroxybutanal) → CH₃CH=CHCHO + H₂O</div>
<p>Biến thể: ngưng tụ Claisen (giữa hai ester), cộng Michael (enolate cộng 1,4 vào enone). Cơ thể dùng chính phản ứng aldol trong quá trình đường phân và tổng hợp glucose.</p>
<h2>4. Phản ứng Diels–Alder [4+2]</h2>
<p>Một diene liên hợp + một dienophile ⇒ vòng 6 cạnh, tạo đồng thời <b>2 liên kết σ C–C</b> trong một bước, có tính chọn lọc lập thể cao (Nobel 1950).</p>
<div class="eq">CH₂=CH–CH=CH₂ + CH₂=CH₂ → cyclohexene</div>
${w("mol3d", { ids: ["butadiene", "c2h4", "cyclohexene"] })}
<h2>5. Các công cụ hiện đại</h2>
<ul>
<li><b>Wittig</b> (Nobel 1979): ylide phosphorus biến C=O thành C=C ở đúng vị trí mong muốn.</li>
<li><b>Ghép cặp Suzuki</b> (Nobel 2010): Ar–B(OH)₂ + Ar'–Br → Ar–Ar' (xúc tác Pd, base) – một trong những phản ứng dùng nhiều nhất trong công nghiệp dược.</li>
<li><b>Hoán vị olefin</b> (Nobel 2005): “đổi bạn nhảy” giữa hai liên kết C=C.</li>
</ul>`,
        key: ["Liên kết C–C: nucleophile carbon + electrophile carbon.", "Grignard + HCHO/aldehyde/ketone → alcohol bậc I/II/III; + CO₂ → RCOOH.", "Aldol: enolate + carbonyl → β-hydroxy carbonyl → enone.", "Diels–Alder: diene + dienophile → vòng 6, tạo 2 liên kết σ.", "Wittig (C=O → C=C), Suzuki (Ar–Ar', Pd)."],
        quiz: [
          { q: "CH₃MgBr phản ứng với acetone rồi thuỷ phân bằng acid tạo ra:", o: ["Propan-2-ol", "2-methylpropan-2-ol", "Butan-2-one", "Ethanoic acid"], a: 1, e: "Ketone + Grignard ⇒ alcohol bậc III (CH₃)₃COH." },
          { q: "Phản ứng Diels–Alder tạo đồng thời bao nhiêu liên kết σ C–C mới?", num: 2, tol: 0, e: "Hai đầu diene nối với hai carbon của dienophile." },
          { q: "Sản phẩm aldol của hai phân tử ethanal là:", o: ["Butanal", "3-hydroxybutanal", "But-2-ene", "Ethyl acetate"], a: 1, e: "Enolate của CH₃CHO cộng vào C=O của phân tử thứ hai." },
          { q: "Để chuyển CH₃CH₂Br thành CH₃CH₂COOH (thêm 1 C), có thể dùng:", o: ["Mg/ether, rồi CO₂, rồi H₃O⁺", "NaOH loãng", "KMnO₄", "H₂/Ni"], a: 0, e: "Tạo Grignard rồi carboxyl hoá bằng CO₂." },
          { q: "Thuốc thử Grignard có thể dùng trong dung môi nước.", tf: false, e: "Nước phá huỷ RMgX ngay lập tức." }
        ]
      },
      {
        title: "Tổng hợp ngược, nhóm bảo vệ & hiệu suất", level: "CN", min: 14, tags: "tong hop nguoc retrosynthesis synthon nhom bao ve chon loc hieu suat tong kinh te nguyen tu atom economy Corey",
        lead: "Muốn xây một phân tử thuốc 30 bước? Hãy bắt đầu từ đích đến và đi ngược lại.",
        body: `
<h2>1. Tổng hợp ngược (retrosynthesis)</h2>
<p>E. J. Corey (Nobel 1990) hệ thống hoá cách nghĩ: từ phân tử đích, “cắt” (disconnection) từng liên kết theo hướng ngược của một phản ứng đã biết, cho đến khi gặp các chất đầu rẻ, có sẵn. Kí hiệu mũi tên ngược ⇒.</p>
<div class="ex"><b>Ví dụ:</b> Paracetamol (4-acetamidophenol) ⇒ cắt liên kết amide ⇒ 4-aminophenol + acetic anhydride. Aspirin ⇒ cắt liên kết ester ⇒ salicylic acid + acetic anhydride.</div>
${w("mol3d", { ids: ["paracetamol", "aspirin"] })}
<h2>2. Chọn lọc & nhóm bảo vệ</h2>
<p>Phân tử có nhiều nhóm chức ⇒ cần <b>chọn lọc hoá học</b> (đúng nhóm chức), <b>chọn lọc vị trí</b>, <b>chọn lọc lập thể</b>. Khi không thể, ta tạm “che” nhóm chức nhạy cảm bằng <b>nhóm bảo vệ</b>, rồi gỡ ra sau.</p>
<table><tr><th>Nhóm cần bảo vệ</th><th>Nhóm bảo vệ</th><th>Gỡ bằng</th></tr>
<tr><td>–OH</td><td>Silyl ether (TBS)</td><td>Ion F⁻</td></tr>
<tr><td>C=O (aldehyde, ketone)</td><td>Acetal (với ethylene glycol)</td><td>Acid loãng trong nước</td></tr>
<tr><td>–NH₂</td><td>Boc / Fmoc</td><td>Acid (Boc) / base (Fmoc)</td></tr></table>
<p>Boc và Fmoc là cặp <b>bảo vệ trực giao</b>: gỡ được cái này mà không ảnh hưởng cái kia – nền tảng của tổng hợp peptide pha rắn (Merrifield, Nobel 1984).</p>
<h2>3. Hiệu suất & kinh tế nguyên tử</h2>
<div class="eq left">Hiệu suất tổng (tổng hợp tuyến tính) = tích hiệu suất các bước<br>Kinh tế nguyên tử = M(sản phẩm mong muốn) / Σ M(tất cả chất đầu) × 100%</div>
<p>10 bước, mỗi bước 90% ⇒ 0,9¹⁰ ≈ 35%. Vì thế người ta ưu tiên <b>tổng hợp hội tụ</b>: làm song song các mảnh rồi ghép lại ở cuối.</p>
<div class="ex"><b>Ví dụ:</b> C₇H₆O₃ (salicylic acid, 138,12) + C₄H₆O₃ (acetic anhydride, 102,09) → C₉H₈O₄ (aspirin, 180,16) + CH₃COOH.<br>Kinh tế nguyên tử = 180,16 / 240,21 ≈ 75%.</div>
<div class="callout fun"><b>Đỉnh cao</b>Taxol (thuốc ung thư) được hai nhóm Holton và Nicolaou tổng hợp toàn phần năm 1994 qua hàng chục bước. Ngày nay AI hỗ trợ đề xuất sơ đồ tổng hợp ngược, nhưng nhà hoá học vẫn phải đứng ở bàn thí nghiệm.</div>`,
        key: ["Tổng hợp ngược: cắt liên kết từ đích về chất đầu có sẵn.", "Nhóm bảo vệ: TBS (–OH), acetal (C=O), Boc/Fmoc (–NH₂) – trực giao.", "Hiệu suất tổng = tích hiệu suất các bước; ưu tiên tổng hợp hội tụ.", "Kinh tế nguyên tử = M(sản phẩm)/ΣM(chất đầu)."],
        quiz: [
          { q: "Một tổng hợp tuyến tính 5 bước, mỗi bước hiệu suất 80%. Hiệu suất tổng (%) là:", num: 32.8, tol: 0.01, unit: "%", e: "0,8⁵ = 0,328 ⇒ 32,8%." },
          { q: "Kinh tế nguyên tử (%) của phản ứng tổng hợp aspirin từ salicylic acid (138,12) và acetic anhydride (102,09), sản phẩm aspirin 180,16:", num: 75.0, tol: 0.01, unit: "%", e: "180,16 / 240,21 ≈ 75,0%." },
          { q: "Nhóm bảo vệ phù hợp cho aldehyde trước khi dùng thuốc thử Grignard ở chỗ khác trong phân tử là:", o: ["Acetal", "Boc", "Ester", "Nitro"], a: 0, e: "Acetal bền với base/nucleophile, gỡ bằng acid loãng." },
          { q: "Cắt liên kết amide của paracetamol theo tổng hợp ngược cho:", o: ["Phenol + ammonia", "4-aminophenol + tác nhân acetyl hoá", "Benzene + acetic acid", "Aniline + methanol"], a: 1, e: "Paracetamol được sản xuất bằng acetyl hoá 4-aminophenol." },
          { q: "Hai nhóm bảo vệ trực giao có thể gỡ riêng rẽ mà không ảnh hưởng nhau.", tf: true, e: "Ví dụ Boc (gỡ bằng acid) và Fmoc (gỡ bằng base)." }
        ]
      },
      {
        title: "Hợp chất dị vòng", level: "CN", min: 13, tags: "di vong heterocycle pyridine pyrrole furan thiophene imidazole indole purine pyrimidine thom Huckel tinh base thuoc",
        lead: "Hơn một nửa số thuốc phân tử nhỏ được FDA phê duyệt có chứa vòng chứa nitrogen. DNA, cà phê, nicotine cũng vậy.",
        body: `
<h2>1. Định nghĩa</h2>
<p><b>Dị vòng</b> là vòng có ít nhất một nguyên tử khác carbon (thường N, O, S). Nhiều dị vòng 5 và 6 cạnh là <b>thơm</b> theo quy tắc Hückel (4n + 2 electron π, vòng phẳng liên hợp).</p>
${w("mol3d", { ids: ["pyridine", "pyrrole", "furan", "adenine", "caffeine"] })}
<h2>2. Pyridine và pyrrole – hai kiểu nitrogen</h2>
<table><tr><th></th><th>Pyridine C₅H₅N</th><th>Pyrrole C₄H₄NH</th></tr>
<tr><td>Cặp e tự do của N</td><td>Ở orbital sp² nằm trong mặt phẳng, <b>không</b> thuộc hệ π</td><td><b>Thuộc</b> hệ 6 electron π thơm</td></tr>
<tr><td>Tính base</td><td>Base yếu (pK<sub>a</sub> của ion liên hợp ≈ 5,2)</td><td>Gần như không có (pK<sub>a</sub> ≈ −3,8)</td></tr>
<tr><td>Phản ứng thế electrophile</td><td>Khó hơn benzene (N hút electron)</td><td>Dễ hơn benzene (vòng giàu electron)</td></tr></table>
<p><b>Furan</b> (O) và <b>thiophene</b> (S) giống pyrrole: một cặp electron của dị tố tham gia hệ thơm. <b>Imidazole</b> có cả hai kiểu N – trong chuỗi bên của histidine, nó vừa nhận vừa cho H⁺ ở pH sinh lí, là “tay” xúc tác của nhiều enzyme.</p>
<h2>3. Dị vòng trong sự sống & thuốc</h2>
<ul>
<li><b>Purine</b> (adenine, guanine) và <b>pyrimidine</b> (cytosine, thymine, uracil) – các base của DNA/RNA.</li>
<li><b>Indole</b>: tryptophan, serotonin, melatonin. <b>Porphyrin</b>: heme trong hemoglobin, chlorophyll.</li>
<li>Caffeine là dẫn xuất purine; nicotine chứa vòng pyridine; penicillin chứa vòng β-lactam 4 cạnh; nhiều thuốc kháng nấm chứa imidazole/triazole.</li>
</ul>
<div class="callout tip"><b>Đếm electron π của pyrrole</b>4 carbon góp 4 electron (2 liên kết đôi) + cặp electron tự do của N góp 2 ⇒ 6 = 4(1) + 2 ⇒ thơm.</div>`,
        key: ["Dị vòng có N, O, S trong vòng; nhiều cái thơm (4n + 2).", "Pyridine: cặp e của N ngoài hệ π ⇒ base; pyrrole: cặp e trong hệ π ⇒ không base.", "Furan, thiophene thơm; imidazole trong histidine.", "Purine, pyrimidine là base nucleic; dị vòng N phổ biến trong thuốc."],
        quiz: [
          { q: "Số electron π trong hệ thơm của pyrrole là:", num: 6, tol: 0, e: "4 từ hai liên kết C=C + 2 từ cặp tự do của N." },
          { q: "Chất nào có tính base mạnh hơn?", o: ["Pyrrole", "Pyridine", "Bằng nhau", "Furan"], a: 1, e: "Cặp e của N trong pyridine sẵn sàng nhận H⁺; ở pyrrole thì đã tham gia hệ thơm." },
          { q: "Caffeine là dẫn xuất của dị vòng:", o: ["Pyridine", "Purine", "Furan", "Indole"], a: 1, e: "Caffeine = 1,3,7-trimethylxanthine, khung purine." },
          { q: "Furan là hợp chất thơm.", tf: true, e: "Vòng phẳng, 6 electron π (một cặp từ O)." },
          { q: "Vòng imidazole có trong amino acid:", o: ["Glycine", "Histidine", "Alanine", "Serine"], a: 1, e: "Chuỗi bên của histidine là imidazole." }
        ]
      }
    ]
  });
})();
