/* BỔ SUNG 4: Hoá sinh; hoá dược & thực phẩm; hoá môi trường & an toàn; hoá phân tích;
 * hoá lí (quang hoá, bề mặt & xúc tác); khoa học vật liệu */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== HOÁ SINH ===================== */
  Chem.chapter({
    id: "hoasinh", icon: "🧬", title: "Hoá sinh",
    desc: "Hoá học của sự sống: acid nucleic DNA/RNA, enzyme và động học Michaelis–Menten, trao đổi chất và năng lượng ATP.",
    lessons: [
      {
        title: "Acid nucleic: DNA & RNA", level: "DC", min: 15, tags: "acid nucleic DNA RNA nucleotide base purine pyrimidine xoan kep Watson Crick Franklin bo ba ma di truyen sao chep phien ma dich ma PCR",
        lead: "Bốn chữ cái A, T, G, C – lặp lại khoảng 3,1 tỉ lần – là bản hướng dẫn để tạo nên bạn.",
        body: `
<h2>1. Nucleotide – viên gạch của acid nucleic</h2>
<p>Mỗi nucleotide gồm ba phần: <b>base nitrogen</b> + <b>đường 5 carbon</b> (deoxyribose trong DNA, ribose trong RNA) + <b>nhóm phosphate</b>. Các nucleotide nối nhau bằng liên kết phosphodiester tạo khung “đường – phosphate”.</p>
<table><tr><th>Base</th><th>Loại</th><th>Có trong</th></tr>
<tr><td>Adenine (A), Guanine (G)</td><td>Purine (2 vòng)</td><td>DNA và RNA</td></tr>
<tr><td>Cytosine (C)</td><td>Pyrimidine (1 vòng)</td><td>DNA và RNA</td></tr>
<tr><td>Thymine (T)</td><td>Pyrimidine</td><td>Chỉ DNA</td></tr>
<tr><td>Uracil (U)</td><td>Pyrimidine</td><td>Chỉ RNA</td></tr></table>
${w("mol3d", { ids: ["adenine", "thymine", "guanine", "cytosine", "uracil"] })}
<h2>2. Chuỗi xoắn kép</h2>
<p>Năm 1953, Watson và Crick đề xuất mô hình xoắn kép, dựa trên dữ liệu nhiễu xạ tia X của Rosalind Franklin (“ảnh 51”) và <b>quy tắc Chargaff</b>: %A = %T, %G = %C.</p>
<ul>
<li>Hai mạch <b>đối song song</b> (5'→3' và 3'→5'), khung đường – phosphate ở ngoài, base ở trong.</li>
<li>Bắt cặp bổ sung bằng liên kết hydrogen: <b>A=T (2 liên kết)</b>, <b>G≡C (3 liên kết)</b> ⇒ DNA giàu G–C bền nhiệt hơn.</li>
<li>Các base xếp chồng lên nhau (tương tác π – π) góp phần lớn vào độ bền.</li>
</ul>
<h2>3. Học thuyết trung tâm</h2>
<div class="eq">DNA —(sao chép)→ DNA &nbsp;&nbsp; DNA —(phiên mã)→ mRNA —(dịch mã)→ protein</div>
<p>Mã di truyền dùng <b>bộ ba</b> (codon): 4³ = 64 codon mã hoá 20 amino acid và tín hiệu kết thúc. Ví dụ AUG = methionine (codon mở đầu).</p>
<div class="callout fun"><b>Hoá học thay đổi y học</b>PCR (Mullis, Nobel 1993) nhân bản DNA hàng tỉ lần trong vài giờ; CRISPR–Cas9 (Charpentier & Doudna, Nobel 2020) “cắt – dán” gen chính xác; vaccine mRNA dùng uridine biến đổi để tránh bị hệ miễn dịch phá huỷ (Karikó & Weissman, Nobel Y học 2023).</div>`,
        key: ["Nucleotide = base + đường (deoxyribose/ribose) + phosphate.", "Purine: A, G; pyrimidine: C, T (DNA), U (RNA).", "Xoắn kép đối song song; A=T (2 liên kết H), G≡C (3).", "Chargaff: %A = %T, %G = %C.", "DNA → mRNA → protein; 64 codon."],
        quiz: [
          { q: "Một mẫu DNA mạch kép có 30% adenine. Phần trăm guanine là:", num: 20, tol: 0, unit: "%", e: "%A = %T = 30% ⇒ %G + %C = 40% ⇒ %G = 20%." },
          { q: "Số liên kết hydrogen trong cặp G–C là:", num: 3, tol: 0, e: "G≡C có 3 liên kết hydrogen, A=T có 2." },
          { q: "Base nào có trong RNA nhưng không có trong DNA?", o: ["Thymine", "Uracil", "Adenine", "Cytosine"], a: 1, e: "RNA dùng U thay cho T." },
          { q: "Có bao nhiêu codon (bộ ba) khác nhau tạo từ 4 loại nucleotide?", num: 64, tol: 0, e: "4³ = 64." },
          { q: "Hai mạch của DNA chạy song song cùng chiều 5'→3'.", tf: false, e: "Chúng đối song song: một mạch 5'→3', mạch kia 3'→5'." }
        ]
      },
      {
        title: "Enzyme & động học Michaelis–Menten", level: "CN", min: 15, tags: "enzyme xuc tac sinh hoc tam hoat dong khoa chim khop cam ung Michaelis Menten KM Vmax kcat chat uc che canh tranh pH nhiet do toi uu",
        lead: "Carbonic anhydrase xử lí khoảng một triệu phân tử CO₂ mỗi giây. Không chất xúc tác nhân tạo nào sánh được.",
        body: `
<h2>1. Enzyme là chất xúc tác sinh học</h2>
<ul>
<li>Phần lớn là protein (một số là RNA – ribozyme). Làm tăng tốc độ phản ứng hàng triệu đến hàng tỉ tỉ lần bằng cách <b>hạ năng lượng hoạt hoá</b>.</li>
<li>Không làm thay đổi ΔG hay hằng số cân bằng – chỉ giúp đạt cân bằng nhanh hơn.</li>
<li><b>Tâm hoạt động</b> có hình dạng và môi trường hoá học đặc thù ⇒ tính đặc hiệu cao. Mô hình “ổ khoá – chìa khoá” (Fischer) được bổ sung bằng mô hình “khớp cảm ứng” (Koshland): enzyme thay đổi hình dạng khi gắn cơ chất.</li>
</ul>
<h2>2. Động học Michaelis–Menten</h2>
<div class="eq">E + S ⇌ ES → E + P &nbsp;&nbsp;&nbsp; v = V<sub>max</sub>[S] / (K<sub>M</sub> + [S])</div>
<ul>
<li>[S] nhỏ ⇒ v tỉ lệ với [S] (bậc 1); [S] lớn ⇒ enzyme bão hoà, v → V<sub>max</sub> (bậc 0).</li>
<li><b>K<sub>M</sub></b> = [S] tại đó v = V<sub>max</sub>/2. K<sub>M</sub> nhỏ ⇒ ái lực với cơ chất cao.</li>
<li><b>k<sub>cat</sub></b> = V<sub>max</sub>/[E]<sub>tổng</sub> (số vòng quay); k<sub>cat</sub>/K<sub>M</sub> đo hiệu quả xúc tác.</li>
</ul>
${w("michaelis", {}, "Thử các loại chất ức chế và chuyển sang đồ thị Lineweaver–Burk (1/v theo 1/[S]).")}
<h2>3. Chất ức chế</h2>
<table><tr><th>Loại</th><th>Gắn vào</th><th>V<sub>max</sub></th><th>K<sub>M</sub></th><th>Ví dụ</th></tr>
<tr><td>Cạnh tranh</td><td>Tâm hoạt động</td><td>Không đổi</td><td>Tăng</td><td>Methanol vs ethanol ở alcohol dehydrogenase</td></tr>
<tr><td>Không cạnh tranh</td><td>Vị trí khác</td><td>Giảm</td><td>Không đổi</td><td>Nhiều ion kim loại nặng</td></tr>
<tr><td>Bất thuận nghịch</td><td>Liên kết cộng hoá trị</td><td colspan="2">Enzyme bị vô hiệu vĩnh viễn</td><td>Aspirin (COX), penicillin</td></tr></table>
<h2>4. Ảnh hưởng của nhiệt độ & pH</h2>
<p>Tốc độ tăng theo nhiệt độ đến tối ưu (~37 °C ở người), sau đó giảm nhanh vì protein bị <b>biến tính</b>. Mỗi enzyme có pH tối ưu: pepsin ở dạ dày ~2, trypsin ở ruột non ~8. Nhiều enzyme cần <b>cofactor</b> (ion kim loại như Zn²⁺, Mg²⁺) hoặc <b>coenzyme</b> (thường là dẫn xuất vitamin: NAD⁺ từ niacin, FAD từ riboflavin).</p>`,
        key: ["Enzyme hạ Ea, không đổi K; đặc hiệu nhờ tâm hoạt động.", "v = Vmax[S]/(KM + [S]); KM = [S] khi v = Vmax/2.", "Ức chế cạnh tranh: KM tăng; không cạnh tranh: Vmax giảm.", "Nhiệt độ, pH tối ưu; quá nhiệt ⇒ biến tính.", "Cofactor (ion kim loại), coenzyme (từ vitamin)."],
        quiz: [
          { q: "Enzyme có Vmax = 100 µM/s, KM = 2,0 mM. Tốc độ (µM/s) khi [S] = 6,0 mM là:", num: 75, tol: 0.01, unit: "µM/s", e: "v = 100 × 6 / (2 + 6) = 75 µM/s." },
          { q: "Khi [S] = KM thì v bằng:", o: ["Vmax", "Vmax/2", "Vmax/4", "0"], a: 1, e: "v = Vmax·KM/(2KM) = Vmax/2." },
          { q: "Chất ức chế cạnh tranh làm:", o: ["Vmax giảm, KM không đổi", "KM biểu kiến tăng, Vmax không đổi", "Cả hai giảm", "Không ảnh hưởng"], a: 1, e: "Có thể thắng bằng cách tăng nồng độ cơ chất ⇒ Vmax giữ nguyên." },
          { q: "Enzyme làm thay đổi hằng số cân bằng của phản ứng.", tf: false, e: "Chất xúc tác chỉ làm tăng tốc độ đạt cân bằng." },
          { q: "Ngộ độc methanol được điều trị bằng ethanol (hoặc fomepizole) vì:", o: ["Ethanol trung hoà methanol", "Ethanol cạnh tranh tâm hoạt động của alcohol dehydrogenase", "Ethanol làm bay hơi methanol", "Ethanol là kháng sinh"], a: 1, e: "Methanol không bị chuyển hoá thành formaldehyde/formic acid độc và được đào thải dần." }
        ]
      },
      {
        title: "Trao đổi chất & năng lượng ATP", level: "CN", min: 14, tags: "trao doi chat di hoa dong hoa ATP NADH duong phan chu trinh Krebs citric acid chuoi ho hap ty the quang hop len men",
        lead: "Mỗi ngày cơ thể bạn tạo ra và tiêu thụ một lượng ATP xấp xỉ khối lượng cơ thể của chính bạn.",
        body: `
<h2>1. Dị hoá & đồng hoá</h2>
<p><b>Dị hoá</b>: phân giải phân tử lớn (glucose, chất béo) thành nhỏ, giải phóng năng lượng. <b>Đồng hoá</b>: tổng hợp phân tử lớn (protein, DNA, glycogen), tiêu tốn năng lượng. “Đồng tiền năng lượng” kết nối hai quá trình là <b>ATP</b>.</p>
${w("mol3d", { ids: ["atp", "glucose"] })}
<div class="eq">ATP + H₂O → ADP + Pᵢ &nbsp;&nbsp; ΔG°' ≈ −30,5 kJ/mol</div>
<p>Năng lượng đến từ việc giảm lực đẩy giữa các nhóm phosphate mang điện âm, sự ổn định cộng hưởng và hydrat hoá tốt hơn của sản phẩm.</p>
<h2>2. Hô hấp tế bào</h2>
<div class="eq">C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O &nbsp;&nbsp; ΔG°' ≈ −2870 kJ/mol</div>
${w("balancer", { eq: "C6H12O6 + O2 -> CO2 + H2O" })}
<table><tr><th>Giai đoạn</th><th>Nơi diễn ra</th><th>Sản phẩm chính</th></tr>
<tr><td>Đường phân (glycolysis)</td><td>Tế bào chất</td><td>1 glucose → 2 pyruvate + 2 ATP (thực) + 2 NADH</td></tr>
<tr><td>Chu trình citric acid (Krebs)</td><td>Chất nền ti thể</td><td>CO₂, NADH, FADH₂, GTP</td></tr>
<tr><td>Chuỗi truyền electron & phosphoryl hoá oxi hoá</td><td>Màng trong ti thể</td><td>Phần lớn ATP; O₂ nhận electron thành H₂O</td></tr></table>
<p>Tổng cộng khoảng <b>30–32 ATP</b> mỗi glucose. Chuỗi truyền electron bơm H⁺ qua màng; dòng H⁺ chảy ngược qua enzyme ATP synthase – một “tuabin phân tử” quay – tạo ATP (thuyết hoá thẩm của Mitchell, Nobel 1978).</p>
<div class="ex"><b>Ước tính hiệu suất</b> (theo điều kiện chuẩn): 30 × 30,5 / 2870 ≈ 32%. Trong tế bào thực, ΔG thuỷ phân ATP lớn hơn (~−50 kJ/mol) nên hiệu suất thực tế cao hơn – vẫn tốt hơn nhiều động cơ đốt trong.</div>
<h2>3. Lên men & quang hợp</h2>
<ul>
<li>Thiếu O₂: pyruvate → lactate (cơ bắp mỏi) hoặc → ethanol + CO₂ (nấm men làm bia, bánh mì). Chỉ thu 2 ATP/glucose.</li>
<li><b>Quang hợp</b> là quá trình ngược: 6CO₂ + 6H₂O + ánh sáng → C₆H₁₂O₆ + 6O₂ (ΔG ≈ +2870 kJ/mol, được “trả” bằng năng lượng photon). O₂ ta thở đến từ sự phân tách nước ở quang hệ II.</li>
</ul>`,
        key: ["Dị hoá giải phóng năng lượng, đồng hoá tiêu tốn; ATP là đồng tiền năng lượng.", "ATP → ADP + Pᵢ: ΔG°' ≈ −30,5 kJ/mol.", "Đường phân (2 ATP thực, 2 NADH) → Krebs → chuỗi truyền electron (~30–32 ATP tổng).", "ATP synthase dùng dòng H⁺ (Mitchell).", "Lên men chỉ 2 ATP; quang hợp ngược với hô hấp."],
        quiz: [
          { q: "Số ATP thực thu được từ đường phân một phân tử glucose là:", num: 2, tol: 0, e: "Tạo 4 ATP, tiêu 2 ATP ở giai đoạn đầu ⇒ thực thu 2." },
          { q: "Nếu oxi hoá hoàn toàn 1 glucose tạo 32 ATP (mỗi ATP lưu 30,5 kJ/mol), hiệu suất (%) so với 2870 kJ/mol là:", num: 34, tol: 0.03, unit: "%", e: "32 × 30,5 / 2870 ≈ 34%." },
          { q: "Giai đoạn tạo ra nhiều ATP nhất trong hô hấp hiếu khí là:", o: ["Đường phân", "Chu trình Krebs", "Phosphoryl hoá oxi hoá", "Lên men"], a: 2, e: "Chuỗi truyền electron + ATP synthase tạo phần lớn ATP." },
          { q: "Đồng hoá là quá trình tổng hợp phân tử lớn và tiêu tốn năng lượng.", tf: true, e: "Ngược với dị hoá." },
          { q: "Nguồn gốc của O₂ giải phóng trong quang hợp là:", o: ["CO₂", "H₂O", "Glucose", "Không khí"], a: 1, e: "Quang hệ II tách nước: 2H₂O → O₂ + 4H⁺ + 4e⁻ (chứng minh bằng đồng vị ¹⁸O)." }
        ]
      }
    ]
  });

  /* ===================== HOÁ DƯỢC & THỰC PHẨM ===================== */
  Chem.chapter({
    id: "hoaduoc", icon: "💊", title: "Hoá dược & hoá học thực phẩm",
    desc: "Thuốc tác động lên cơ thể thế nào: thụ thể, enzyme, kháng sinh, hormone, quy tắc Lipinski; hoá học của thức ăn: năng lượng, vitamin, phản ứng Maillard và bảo quản.",
    lessons: [
      {
        title: "Hoá dược: thuốc hoạt động thế nào?", level: "DC", min: 15, tags: "hoa duoc thuoc thu the enzyme aspirin paracetamol ibuprofen penicillin khang sinh khang thuoc hormone steroid insulin Lipinski thalidomide",
        lead: "Một viên aspirin nặng 500 mg chứa khoảng 1,7 × 10²¹ phân tử – và mỗi phân tử phải tìm đúng một enzyme để khoá lại.",
        body: `
<h2>1. Đích tác dụng</h2>
<p>Thuốc thường gắn vào một <b>protein đích</b>: enzyme (ức chế), thụ thể (kích hoạt – <i>agonist</i>, hoặc chặn – <i>antagonist</i>), kênh ion hay chất vận chuyển. Sự gắn kết dựa trên liên kết hydrogen, tương tác ion, van der Waals, kị nước – giống “chìa khoá vừa ổ khoá”.</p>
${w("mol3d", { ids: ["aspirin", "paracetamol", "ibuprofen", "penicillin", "caffeine"] })}
<table><tr><th>Thuốc</th><th>Cơ chế</th><th>Ghi chú</th></tr>
<tr><td>Aspirin</td><td>Acetyl hoá không thuận nghịch enzyme COX ⇒ giảm prostaglandin</td><td>Tổng hợp 1897 (Bayer); liều thấp chống đông máu</td></tr>
<tr><td>Ibuprofen</td><td>Ức chế COX thuận nghịch</td><td>Chiral: dạng (S) có hoạt tính; bán dưới dạng racemic</td></tr>
<tr><td>Paracetamol</td><td>Giảm đau, hạ sốt, cơ chế phức tạp (trung ương)</td><td>Quá liều gây hoại tử gan</td></tr>
<tr><td>Penicillin</td><td>Vòng β-lactam căng acyl hoá enzyme xây thành tế bào vi khuẩn</td><td>Fleming 1928; Nobel 1945</td></tr>
<tr><td>Caffeine</td><td>Đối kháng thụ thể adenosine</td><td>Cấu trúc giống adenine</td></tr></table>
<h2>2. Kháng thuốc</h2>
<p>Vi khuẩn tiến hoá enzyme <b>β-lactamase</b> thuỷ phân vòng β-lactam, hoặc thay đổi protein đích. Dùng kháng sinh sai cách (không đủ liều, dùng cho bệnh do virus) thúc đẩy chọn lọc vi khuẩn kháng thuốc – một trong những mối đe doạ y tế toàn cầu lớn nhất.</p>
<h2>3. Hormone</h2>
<ul>
<li><b>Steroid</b> (khung 4 vòng từ cholesterol): testosterone, estradiol, cortisol – tan trong lipid, đi qua màng tế bào.</li>
<li><b>Peptide</b>: insulin (51 amino acid) điều hoà đường huyết; ngày nay sản xuất bằng vi khuẩn biến đổi gen.</li>
<li><b>Dẫn xuất amino acid</b>: adrenaline, thyroxine (chứa iodine).</li>
</ul>
${w("mol3d", { ids: ["cholesterol"] })}
<h2>4. Từ phân tử đến viên thuốc</h2>
<p>Quy tắc 5 của <b>Lipinski</b> (thuốc uống dễ hấp thu): M ≤ 500 g/mol, logP ≤ 5, ≤ 5 nhóm cho liên kết H, ≤ 10 nhóm nhận liên kết H. Thuốc còn phải vượt qua ADME (hấp thu, phân bố, chuyển hoá, thải trừ) và độc tính. Phát triển một thuốc mới mất trung bình 10–15 năm.</p>
<div class="callout warn"><b>Bài học thalidomide</b>Cuối những năm 1950, thalidomide được dùng chống nôn cho thai phụ và gây dị tật bẩm sinh ở hơn 10 000 trẻ. Một đối quang gây quái thai, và hai đối quang chuyển hoá lẫn nhau trong cơ thể. Thảm hoạ này dẫn tới quy định thử nghiệm thuốc nghiêm ngặt và sự chú ý tới hoá học lập thể trong dược phẩm.</div>`,
        key: ["Thuốc gắn protein đích: enzyme, thụ thể (agonist/antagonist).", "Aspirin acetyl hoá COX; penicillin dùng vòng β-lactam.", "Kháng thuốc: β-lactamase, đột biến đích.", "Hormone steroid (từ cholesterol), peptide (insulin).", "Lipinski: M ≤ 500, logP ≤ 5, HBD ≤ 5, HBA ≤ 10."],
        quiz: [
          { q: "Khối lượng mol (g/mol) của aspirin C₉H₈O₄ (C 12,011; H 1,008; O 15,999) là:", num: 180.16, tol: 0.002, unit: "g/mol", e: "9(12,011) + 8(1,008) + 4(15,999) ≈ 180,16." },
          { q: "Vòng nào là “vũ khí” của penicillin?", o: ["Benzene", "β-lactam 4 cạnh", "Pyridine", "Furan"], a: 1, e: "Vòng 4 cạnh rất căng, dễ mở vòng acyl hoá enzyme của vi khuẩn." },
          { q: "Theo quy tắc Lipinski, khối lượng mol tối đa của thuốc uống “điển hình” là:", num: 500, tol: 0, unit: "g/mol", e: "M ≤ 500 g/mol." },
          { q: "Hai đối quang của một thuốc chiral luôn có tác dụng sinh học giống nhau.", tf: false, e: "Thụ thể và enzyme đều chiral ⇒ hai đối quang có thể tác dụng rất khác (thalidomide)." },
          { q: "Hormone nào thuộc nhóm steroid?", o: ["Insulin", "Adrenaline", "Testosterone", "Thyroxine"], a: 2, e: "Testosterone có khung 4 vòng steroid, tổng hợp từ cholesterol." }
        ]
      },
      {
        title: "Hoá học thực phẩm", level: "PT", min: 13, tags: "hoa hoc thuc pham nang luong vitamin tan trong nuoc tan trong dau phan ung Maillard caramel bao quan chat bao quan chat chong oxi hoa so E",
        lead: "Mùi thơm của bánh mì nướng, màu nâu của thịt áp chảo, vị umami của nước dùng – tất cả đều là phản ứng hoá học.",
        body: `
<h2>1. Năng lượng từ thức ăn</h2>
<table><tr><th>Chất</th><th>kJ/g</th><th>kcal/g</th></tr>
<tr><td>Carbohydrate</td><td>17</td><td>4</td></tr><tr><td>Protein</td><td>17</td><td>4</td></tr>
<tr><td>Chất béo</td><td>37</td><td>9</td></tr><tr><td>Ethanol</td><td>29</td><td>7</td></tr></table>
<p>Chất béo giàu năng lượng hơn vì carbon ở trạng thái khử mạnh hơn (nhiều C–H, ít O). Giá trị này đo bằng bom nhiệt lượng rồi hiệu chỉnh phần không tiêu hoá được.</p>
<h2>2. Vitamin</h2>
<ul>
<li><b>Tan trong nước</b>: nhóm B, C – không tích luỹ lâu, cần bổ sung thường xuyên.</li>
<li><b>Tan trong chất béo</b>: A, D, E, K – tích luỹ trong mô mỡ, thừa có thể gây độc.</li>
<li>Vitamin C (ascorbic acid) là chất chống oxi hoá; người không tự tổng hợp được. Thiếu vitamin C gây bệnh scorbut của thuỷ thủ thế kỉ 18.</li>
</ul>
${w("mol3d", { ids: ["vitaminc", "glucose"] })}
<h2>3. Phản ứng khi nấu ăn</h2>
<ul>
<li><b>Phản ứng Maillard</b> (Louis-Camille Maillard, 1912): đường khử + amino acid ở nhiệt độ cao (~140–165 °C) ⇒ hàng trăm hợp chất tạo màu nâu và hương thơm (vỏ bánh mì, cà phê rang, thịt nướng). Mặt trái: asparagine + đường có thể tạo acrylamide trong khoai chiên cháy.</li>
<li><b>Caramel hoá</b>: đường đun nóng một mình (~160 °C với sucrose) phân huỷ, polymer hoá.</li>
<li><b>Biến tính protein</b>: lòng trắng trứng đông lại, thịt săn lại khi nấu.</li>
<li><b>Ôi hoá chất béo</b>: chất béo không no bị O₂ oxi hoá qua cơ chế gốc tự do ⇒ mùi khó chịu.</li>
</ul>
<h2>4. Bảo quản thực phẩm – mỗi cách là một nguyên lí hoá học</h2>
<table><tr><th>Phương pháp</th><th>Nguyên lí</th></tr>
<tr><td>Làm lạnh, cấp đông</td><td>Giảm tốc độ phản ứng và sinh trưởng vi sinh (động học)</td></tr>
<tr><td>Ướp muối, ngâm đường</td><td>Áp suất thẩm thấu cao rút nước khỏi vi khuẩn</td></tr>
<tr><td>Muối chua, ngâm giấm</td><td>pH thấp ức chế vi khuẩn</td></tr>
<tr><td>Sấy khô</td><td>Giảm hoạt độ nước</td></tr>
<tr><td>Chất bảo quản: sodium benzoate (E211), sorbate (E202), nitrite (E250), sulfite</td><td>Ức chế vi sinh; nitrite giữ màu đỏ thịt nguội, chống vi khuẩn gây ngộ độc botulinum</td></tr>
<tr><td>Chất chống oxi hoá: vitamin C (E300), vitamin E, BHT (E321)</td><td>Bẫy gốc tự do, chống ôi</td></tr></table>
<p>Hệ thống số <b>E</b> của châu Âu đánh mã các phụ gia đã được đánh giá an toàn. Bột ngọt (monosodium glutamate, E621) tạo vị <b>umami</b> – vị cơ bản thứ năm do Ikeda Kikunae phát hiện năm 1908.</p>`,
        key: ["Carbohydrate/protein 17 kJ/g; chất béo 37 kJ/g; ethanol 29 kJ/g.", "Vitamin tan trong nước (B, C) và trong chất béo (A, D, E, K).", "Maillard: đường khử + amino acid → màu nâu, hương thơm.", "Bảo quản dựa trên động học, thẩm thấu, pH, hoạt độ nước, chất chống oxi hoá."],
        quiz: [
          { q: "Một thanh ngũ cốc có 10 g chất béo, 15 g carbohydrate, 5 g protein. Năng lượng (kJ) ước tính:", num: 710, tol: 0.01, unit: "kJ", e: "10 × 37 + 15 × 17 + 5 × 17 = 370 + 255 + 85 = 710 kJ." },
          { q: "Nhóm vitamin nào tan trong chất béo?", o: ["B và C", "A, D, E, K", "Chỉ C", "B, C, D"], a: 1, e: "A, D, E, K tan trong lipid, tích luỹ trong mô mỡ." },
          { q: "Phản ứng Maillard xảy ra giữa:", o: ["Chất béo và nước", "Đường khử và amino acid", "Muối và acid", "Vitamin C và O₂"], a: 1, e: "Nhóm carbonyl của đường phản ứng với nhóm amine." },
          { q: "Ướp muối bảo quản cá chủ yếu nhờ áp suất thẩm thấu rút nước khỏi tế bào vi khuẩn.", tf: true, e: "Môi trường ưu trương làm vi khuẩn mất nước." },
          { q: "Tủ lạnh làm chậm sự hư hỏng thực phẩm vì:", o: ["Giết hết vi khuẩn", "Giảm tốc độ phản ứng hoá học và sinh học", "Tăng pH", "Loại bỏ oxygen"], a: 1, e: "Theo Arrhenius, giảm nhiệt độ làm giảm mạnh hằng số tốc độ." }
        ]
      }
    ]
  });

  /* ===================== HOÁ MÔI TRƯỜNG ===================== */
  Chem.chapter({
    id: "moitruong", icon: "🌍", title: "Hoá học môi trường & an toàn",
    desc: "Tầng ozone và CFC, hiệu ứng nhà kính, chu trình carbon, axit hoá đại dương, mưa acid; nước cứng và xử lí nước; an toàn hoá chất, cháy và nổ.",
    lessons: [
      {
        title: "Khí quyển: ozone, khí nhà kính & chu trình carbon", level: "PT", min: 16, tags: "khi quyen tang ozone CFC nghi dinh thu Montreal hieu ung nha kinh CO2 CH4 bien doi khi hau chu trinh carbon axit hoa dai duong mua acid",
        lead: "Năm 1985, các nhà khoa học phát hiện một “lỗ thủng” trên tầng ozone Nam Cực. Năm 1987, cả thế giới kí một hiệp ước để vá nó – và nó đang lành lại.",
        body: `
<h2>1. Tầng ozone và CFC</h2>
<p>Ở tầng bình lưu, O₃ liên tục được tạo và phân huỷ (chu trình Chapman), hấp thụ tia UV có hại. Các hợp chất <b>CFC</b> (như CF₂Cl₂ – freon-12) rất bền ở tầng thấp, bay lên bình lưu và bị UV cắt:</p>
<div class="eq left">CF₂Cl₂ + UV → CF₂Cl• + Cl•<br>Cl• + O₃ → ClO• + O₂<br>ClO• + O → Cl• + O₂ &nbsp;&nbsp; (Cl• được tái sinh!)</div>
<p>Cl• là <b>chất xúc tác</b>: một nguyên tử có thể phá huỷ hàng chục nghìn phân tử O₃. Molina, Rowland và Crutzen nhận Nobel Hoá học 1995 cho phát hiện này. <b>Nghị định thư Montreal (1987)</b> loại bỏ CFC; tầng ozone được dự báo phục hồi về mức năm 1980 ở Nam Cực vào khoảng năm 2066.</p>
${w("mol3d", { ids: ["cfc12", "o3", "co2", "ch4"] })}
<h2>2. Hiệu ứng nhà kính</h2>
<p>Mặt Trời chiếu ánh sáng khả kiến xuống; Trái Đất bức xạ lại tia hồng ngoại (IR). Các phân tử có dao động làm <b>thay đổi momen lưỡng cực</b> hấp thụ IR: CO₂, H₂O, CH₄, N₂O, CFC. N₂ và O₂ (hai nguyên tử giống nhau) <b>không</b> hấp thụ IR.</p>
<table><tr><th>Khí</th><th>Hệ số làm ấm toàn cầu GWP (100 năm)</th><th>Nguồn chính</th></tr>
<tr><td>CO₂</td><td>1 (chuẩn)</td><td>Đốt nhiên liệu hoá thạch, phá rừng, xi măng</td></tr>
<tr><td>CH₄</td><td>≈ 28</td><td>Chăn nuôi, lúa nước, rò rỉ khí, bãi rác</td></tr>
<tr><td>N₂O</td><td>≈ 270</td><td>Phân bón nitrogen</td></tr></table>
<p>Nồng độ CO₂ tăng từ ~280 ppm (thời tiền công nghiệp) lên hơn 420 ppm hiện nay – cao nhất trong ít nhất 800 000 năm (theo lõi băng).</p>
<h2>3. Chu trình carbon & axit hoá đại dương</h2>
<p>Carbon luân chuyển giữa khí quyển (CO₂), sinh quyển (quang hợp/hô hấp), đại dương (CO₂ hoà tan, HCO₃⁻, CO₃²⁻) và thạch quyển (đá vôi, nhiên liệu hoá thạch). Đại dương hấp thụ khoảng ¼ lượng CO₂ con người thải ra:</p>
<div class="eq">CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻; &nbsp; H⁺ + CO₃²⁻ → HCO₃⁻</div>
<p>pH bề mặt đại dương đã giảm từ ~8,2 xuống ~8,1 (tức [H⁺] tăng khoảng 25–30%), CO₃²⁻ giảm ⇒ san hô, sò ốc khó tạo vỏ CaCO₃.</p>
<h2>4. Mưa acid & khói mù</h2>
<p>Nước mưa tự nhiên có pH ≈ 5,6 (do CO₂). Mưa acid (pH &lt; 5,6) do SO₂ và NOₓ từ nhà máy điện than, xe cộ: 2SO₂ + O₂ → 2SO₃; SO₃ + H₂O → H₂SO₄. Giải pháp: khử lưu huỳnh khí thải bằng đá vôi, bộ chuyển đổi xúc tác cho ô tô.</p>`,
        key: ["Cl• từ CFC phá huỷ O₃ theo chu trình xúc tác; Nghị định thư Montreal 1987.", "Khí nhà kính hấp thụ IR do dao động thay đổi momen lưỡng cực; N₂, O₂ không hấp thụ.", "CO₂: 280 → >420 ppm; CH₄ GWP ~28; N₂O ~270.", "Đại dương hấp thụ CO₂ ⇒ pH giảm, khó tạo CaCO₃.", "Mưa acid pH < 5,6 do SO₂, NOₓ."],
        quiz: [
          { q: "pH đại dương giảm 0,10 đơn vị thì [H⁺] tăng khoảng bao nhiêu phần trăm?", num: 26, tol: 0.05, unit: "%", e: "10^0,10 ≈ 1,26 ⇒ tăng ~26%." },
          { q: "Khí nào KHÔNG phải khí nhà kính?", o: ["CO₂", "CH₄", "N₂", "H₂O"], a: 2, e: "N₂ không có momen lưỡng cực, dao động không làm xuất hiện lưỡng cực ⇒ không hấp thụ IR." },
          { q: "Trong chu trình phá huỷ ozone, nguyên tử Cl đóng vai trò:", o: ["Chất phản ứng bị tiêu hao", "Chất xúc tác được tái sinh", "Sản phẩm cuối", "Chất ức chế"], a: 1, e: "Cl• tái sinh sau mỗi vòng ⇒ một nguyên tử phá huỷ rất nhiều O₃." },
          { q: "Nước mưa không ô nhiễm có pH đúng bằng 7.", tf: false, e: "CO₂ hoà tan làm nước mưa tự nhiên có pH ≈ 5,6." },
          { q: "Hiệp ước quốc tế loại bỏ các chất làm suy giảm tầng ozone là:", o: ["Nghị định thư Kyoto", "Nghị định thư Montreal", "Thoả thuận Paris", "Công ước Basel"], a: 1, e: "Montreal (1987) – được coi là hiệp ước môi trường thành công nhất." }
        ]
      },
      {
        title: "Nước: độ cứng & xử lí nước", level: "PT", min: 13, tags: "nuoc cung tam thoi vinh cuu lam mem trao doi ion xu ly nuoc keo tu phen loc khu trung clo BOD COD kim loai nang arsenic loc nguoc",
        lead: "Chỉ khoảng 2,5% nước trên Trái Đất là nước ngọt, và phần lớn bị khoá trong băng. Biến nước sông thành nước uống là một chuỗi phản ứng hoá học.",
        body: `
<h2>1. Nước cứng</h2>
<p>Nước chứa nhiều Ca²⁺, Mg²⁺: tạo cặn ấm đun, làm xà phòng kém tạo bọt (tạo muối calcium của acid béo kết tủa).</p>
<ul>
<li><b>Cứng tạm thời</b> (Ca(HCO₃)₂, Mg(HCO₃)₂): khử được bằng cách đun sôi: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O – chính là cặn trắng trong ấm.</li>
<li><b>Cứng vĩnh cửu</b> (CaSO₄, MgCl₂): không khử bằng đun sôi; dùng Na₂CO₃ (Ca²⁺ + CO₃²⁻ → CaCO₃↓) hoặc <b>nhựa trao đổi ion</b> (thay Ca²⁺ bằng Na⁺).</li>
</ul>
${w("balancer", { eq: "Ca(HCO3)2 -> CaCO3 + CO2 + H2O" })}
<h2>2. Nhà máy nước</h2>
<ol>
<li><b>Song chắn rác</b> – loại vật lớn.</li>
<li><b>Keo tụ – tạo bông</b>: thêm phèn nhôm Al₂(SO₄)₃ hoặc PAC; Al³⁺ thuỷ phân tạo Al(OH)₃ dạng bông, trung hoà điện tích keo và cuốn theo cặn bẩn.</li>
<li><b>Lắng</b> và <b>lọc</b> qua cát; than hoạt tính hấp phụ mùi, chất hữu cơ.</li>
<li><b>Khử trùng</b>: Cl₂ + H₂O ⇌ HCl + HOCl. HOCl (hypochlorous acid) diệt vi khuẩn; giữ lại một lượng clo dư để bảo vệ đường ống. Có thể thay bằng ozone hoặc tia UV.</li>
</ol>
<h2>3. Nước thải & ô nhiễm</h2>
<ul>
<li><b>BOD</b> (nhu cầu oxygen sinh hoá) và <b>COD</b> (nhu cầu oxygen hoá học) đo lượng chất hữu cơ – càng cao nước càng bẩn.</li>
<li>Xử lí bậc 1 (lắng), bậc 2 (vi sinh vật phân huỷ chất hữu cơ – bùn hoạt tính), bậc 3 (loại N, P chống phú dưỡng).</li>
<li><b>Kim loại nặng</b>: thuỷ ngân (thảm hoạ Minamata, Nhật Bản – methylmercury tích tụ qua chuỗi thức ăn), chì, arsenic trong nước ngầm. Giới hạn hướng dẫn của WHO cho arsenic và chì đều là 10 µg/L.</li>
</ul>
<h2>4. Khử mặn</h2>
<p><b>Thẩm thấu ngược</b>: ép nước biển qua màng bán thấm với áp suất lớn hơn áp suất thẩm thấu (~27 bar với nước biển) – hiện là công nghệ khử mặn phổ biến nhất. Chưng cất tốn năng lượng hơn.</p>`,
        key: ["Nước cứng: Ca²⁺, Mg²⁺; tạm thời (HCO₃⁻) khử bằng đun sôi; vĩnh cửu dùng Na₂CO₃ hoặc trao đổi ion.", "Xử lí nước: keo tụ (phèn) → lắng → lọc → khử trùng (HOCl).", "BOD/COD đo ô nhiễm hữu cơ.", "WHO: As, Pb ≤ 10 µg/L.", "Khử mặn bằng thẩm thấu ngược."],
        quiz: [
          { q: "Nước cứng tạm thời có thể làm mềm bằng cách:", o: ["Đun sôi", "Thêm NaCl", "Làm lạnh", "Lọc qua giấy"], a: 0, e: "Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O khi đun." },
          { q: "Tác nhân diệt khuẩn chính khi cho clo vào nước là:", o: ["Cl⁻", "HOCl", "HCl", "Cl₂O₇"], a: 1, e: "Hypochlorous acid HOCl trung hoà điện, dễ xuyên màng vi khuẩn." },
          { q: "Một mẫu nước chứa 120 mg CaCO₃ (quy đổi) trong 1,0 L. Độ cứng tính theo ppm là:", num: 120, tol: 0.01, unit: "ppm", e: "Nước loãng: 1 mg/L ≈ 1 ppm." },
          { q: "Phèn nhôm làm trong nước nhờ Al³⁺ thuỷ phân tạo Al(OH)₃ dạng bông kéo cặn lắng xuống.", tf: true, e: "Al³⁺ (điện tích cao) cũng keo tụ hạt keo mang điện âm hiệu quả." },
          { q: "Giới hạn hướng dẫn của WHO cho arsenic trong nước uống là:", o: ["1 mg/L", "10 µg/L", "100 µg/L", "10 mg/L"], a: 1, e: "10 µg/L = 0,01 mg/L." }
        ]
      },
      {
        title: "An toàn hoá chất, cháy & nổ", level: "PT", min: 12, tags: "an toan hoa chat tam giac chay diem chop chay gioi han no binh chua chay no bui chat no nitroglycerin ammonium nitrate SDS LD50 khong tron chat tay",
        lead: "“Mọi chất đều là chất độc; chỉ có liều lượng quyết định” – Paracelsus, thế kỉ 16.",
        body: `
<h2>1. Tam giác cháy</h2>
<p>Đám cháy cần đủ ba yếu tố: <b>chất cháy</b>, <b>chất oxi hoá</b> (thường là O₂) và <b>nhiệt</b> (nguồn bắt lửa) – cộng với phản ứng dây chuyền gốc tự do (“tứ diện cháy”). Dập lửa = loại bỏ một yếu tố: làm mát (nước), ngăn O₂ (CO₂, bọt, chăn), cắt nhiên liệu, hoặc bẫy gốc tự do (bột chữa cháy).</p>
<ul>
<li><b>Điểm chớp cháy</b>: nhiệt độ thấp nhất mà hơi chất lỏng bắt lửa được. Xăng ≈ −43 °C ⇒ luôn nguy hiểm; diesel &gt; 52 °C.</li>
<li><b>Giới hạn nổ</b>: CH₄ chỉ cháy nổ khi chiếm 5–15% thể tích không khí; hỗn hợp quá loãng hay quá đặc đều không nổ.</li>
<li><b>Nổ bụi</b>: bột mì, bụi than, bột nhôm có diện tích bề mặt rất lớn ⇒ cháy gần như tức thời khi lơ lửng trong không khí.</li>
</ul>
<div class="callout warn"><b>Không dùng nước</b>với đám cháy dầu mỡ (nước sôi bùng, hắt dầu cháy ra xung quanh), đám cháy điện (giật điện) và kim loại kiềm, Mg (phản ứng tạo H₂). Dùng chăn chữa cháy, CO₂, bột khô hoặc cát.</div>
<h2>2. Chất nổ</h2>
<p>Chất nổ là phản ứng oxi hoá – khử cực nhanh, tạo lượng khí khổng lồ trong tích tắc. Phân tử thường chứa sẵn cả chất khử (C, H) và chất oxi hoá (nhóm –NO₂, –ONO₂):</p>
<div class="eq">4C₃H₅N₃O₉(l) → 12CO₂ + 10H₂O + 6N₂ + O₂ &nbsp;&nbsp; (nitroglycerin)</div>
${w("balancer", { eq: "C3H5N3O9 -> CO2 + H2O + N2 + O2" })}
<p>Alfred Nobel thuần hoá nitroglycerin thành dynamite (1867) và dùng tài sản để lập giải Nobel. Ammonium nitrate (phân bón) bảo quản sai cách đã gây vụ nổ cảng Beirut năm 2020 (khoảng 2750 tấn).</p>
<h2>3. Độc chất học & làm việc an toàn</h2>
<ul>
<li><b>LD₅₀</b>: liều làm chết 50% động vật thí nghiệm (mg/kg) – càng nhỏ càng độc.</li>
<li><b>Phiếu an toàn hoá chất (SDS)</b> gồm 16 mục: nhận dạng nguy hại, sơ cứu, chữa cháy, bảo quản, thải bỏ…</li>
<li><b>Không trộn lẫn chất tẩy rửa</b>: nước Javel (NaClO) + ammonia ⇒ chloramine độc; Javel + acid (chất tẩy bồn cầu) ⇒ khí Cl₂.</li>
<li>Bảo quản riêng chất oxi hoá với chất dễ cháy, acid với base, và dán nhãn GHS rõ ràng.</li>
</ul>`,
        key: ["Tam giác cháy: chất cháy + chất oxi hoá + nhiệt; dập lửa = loại bỏ một yếu tố.", "Điểm chớp cháy, giới hạn nổ (CH₄ 5–15%), nổ bụi.", "Không dập cháy dầu, điện, kim loại kiềm bằng nước.", "Chất nổ: oxi hoá – khử cực nhanh tạo nhiều khí.", "LD₅₀, SDS 16 mục; không trộn Javel với ammonia hoặc acid."],
        quiz: [
          { q: "Khí methane có thể gây nổ khi nồng độ trong không khí nằm trong khoảng:", o: ["0,1–1%", "5–15%", "30–50%", "Bất kì nồng độ nào"], a: 1, e: "Dưới 5% quá loãng, trên 15% thiếu O₂." },
          { q: "Phiếu an toàn hoá chất (SDS) theo GHS gồm bao nhiêu mục?", num: 16, tol: 0, e: "16 mục chuẩn hoá." },
          { q: "Trộn nước Javel với chất tẩy rửa chứa acid sẽ giải phóng:", o: ["O₂", "Cl₂", "H₂", "CO₂"], a: 1, e: "ClO⁻ + Cl⁻ + 2H⁺ → Cl₂ + H₂O." },
          { q: "Dùng nước để dập đám cháy chảo dầu là cách đúng.", tf: false, e: "Nước bay hơi tức thời, hắt dầu đang cháy ra ngoài. Hãy đậy nắp/chăn chữa cháy." },
          { q: "Chất có LD₅₀ = 5 mg/kg so với chất có LD₅₀ = 5000 mg/kg thì:", o: ["Ít độc hơn", "Độc hơn", "Độc như nhau", "Không so sánh được"], a: 1, e: "Chỉ cần liều nhỏ hơn 1000 lần để gây chết ⇒ độc hơn nhiều." }
        ]
      }
    ]
  });

  /* ===================== HOÁ PHÂN TÍCH ===================== */
  Chem.chapter({
    id: "phantich", icon: "🔬", title: "Hoá học phân tích",
    desc: "Phân tích định lượng: chuẩn độ oxi hoá – khử, complexon (EDTA), kết tủa và phân tích khối lượng; các phương pháp sắc kí; xử lí số liệu và phân tích công cụ.",
    lessons: [
      {
        title: "Chuẩn độ oxi hoá – khử, EDTA & phân tích khối lượng", level: "DC", min: 16, tags: "chuan do oxi hoa khu permanganate iodine thiosulfate EDTA complexon do cung chat chuan goc Mohr phan tich khoi luong ket tua BaSO4",
        lead: "Một buret, vài giọt chỉ thị và một phép tính tỉ lệ – vẫn là phương pháp chuẩn để định lượng sắt trong thuốc bổ hay độ cứng của nước.",
        body: `
<h2>1. Nguyên tắc chung</h2>
<p>Cho dung dịch chuẩn (nồng độ biết chính xác) phản ứng vừa đủ với chất cần xác định. Tại <b>điểm tương đương</b>, số mol chất chuẩn và chất phân tích đúng tỉ lệ phương trình; <b>điểm cuối</b> là lúc chỉ thị đổi màu (càng gần điểm tương đương càng tốt). Dung dịch chuẩn được chuẩn hoá bằng <b>chất chuẩn gốc</b> (tinh khiết, bền, M lớn): KHP (potassium hydrogen phthalate), Na₂CO₃, K₂Cr₂O₇.</p>
<h2>2. Các loại chuẩn độ</h2>
<table><tr><th>Loại</th><th>Phản ứng</th><th>Chỉ thị</th></tr>
<tr><td>Permanganate</td><td>MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O</td><td>Tự chỉ thị: giọt dư làm dung dịch hồng nhạt</td></tr>
<tr><td>Iod – thiosulfate</td><td>I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻</td><td>Hồ tinh bột (xanh đen → mất màu)</td></tr>
<tr><td>Complexon (EDTA)</td><td>M²⁺ + EDTA⁴⁻ → [M(EDTA)]²⁻ (luôn 1 : 1)</td><td>Eriochrome Black T (đỏ nho → xanh), đệm pH 10</td></tr>
<tr><td>Kết tủa (Mohr)</td><td>Ag⁺ + Cl⁻ → AgCl↓</td><td>CrO₄²⁻: kết tủa đỏ gạch Ag₂CrO₄ khi Ag⁺ dư</td></tr></table>
${w("balancer", { eq: "KMnO4 + FeSO4 + H2SO4 -> K2SO4 + MnSO4 + Fe2(SO4)3 + H2O" })}
<div class="ex"><b>Ví dụ:</b> Chuẩn độ Fe²⁺ trong một viên thuốc hết 20,00 mL KMnO₄ 0,0200 M.<br>n(MnO₄⁻) = 4,00 × 10⁻⁴ mol ⇒ n(Fe²⁺) = 5 × 4,00 × 10⁻⁴ = 2,00 × 10⁻³ mol ⇒ m(Fe) = 0,112 g.</div>
<h2>3. Phân tích khối lượng (gravimetry)</h2>
<p>Chuyển chất cần xác định thành kết tủa có thành phần xác định, ít tan, dễ lọc ⇒ lọc, rửa, sấy/nung, cân. Ví dụ: sulfate → BaSO₄; chloride → AgCl; Ni²⁺ → phức với dimethylglyoxime (đỏ). Đây là phương pháp “tuyệt đối” – không cần đường chuẩn – từng dùng để xác định nguyên tử khối chính xác của nhiều nguyên tố (T. W. Richards, Nobel 1914).</p>
<div class="ex"><b>Ví dụ:</b> Kết tủa sulfate trong mẫu thu được 0,2335 g BaSO₄ (M = 233,39) ⇒ n = 1,000 × 10⁻³ mol ⇒ m(SO₄²⁻) = 0,0961 g.</div>`,
        key: ["Điểm tương đương ≠ điểm cuối; chuẩn hoá bằng chất chuẩn gốc (KHP, Na₂CO₃).", "KMnO₄ tự chỉ thị: MnO₄⁻ : Fe²⁺ = 1 : 5.", "Iod – thiosulfate với hồ tinh bột; EDTA tạo phức 1 : 1.", "Mohr: Ag⁺ với chỉ thị CrO₄²⁻.", "Phân tích khối lượng: kết tủa → lọc → sấy → cân."],
        quiz: [
          { q: "20,00 mL KMnO₄ 0,0200 M phản ứng vừa đủ với Fe²⁺. Khối lượng Fe (g) là (Fe = 55,85):", num: 0.1117, tol: 0.02, unit: "g", e: "n(Fe²⁺) = 5 × 0,02000 × 0,0200 = 2,00 × 10⁻³ mol ⇒ 0,112 g." },
          { q: "Tỉ lệ mol giữa EDTA và ion kim loại trong phức là:", o: ["1 : 1", "1 : 2", "2 : 1", "Tuỳ kim loại"], a: 0, e: "EDTA là phối tử 6 càng, bọc trọn một ion kim loại." },
          { q: "Chỉ thị dùng trong chuẩn độ iod – thiosulfate là:", o: ["Phenolphthalein", "Hồ tinh bột", "Methyl da cam", "Quỳ tím"], a: 1, e: "Tinh bột tạo phức xanh đen với I₂." },
          { q: "Thu được 0,4669 g BaSO₄ (M = 233,39). Số mmol sulfate là:", num: 2.0, tol: 0.01, unit: "mmol", e: "0,4669 / 233,39 = 2,000 × 10⁻³ mol." },
          { q: "Trong chuẩn độ bằng KMnO₄ không cần thêm chất chỉ thị.", tf: true, e: "MnO₄⁻ màu tím, Mn²⁺ gần như không màu ⇒ giọt dư đầu tiên làm dung dịch hồng." }
        ]
      },
      {
        title: "Sắc kí: TLC, cột, GC & HPLC", level: "DC", min: 14, tags: "sac ki TLC ban mong sac ki cot GC sac ki khi HPLC pha tinh pha dong Rf thoi gian luu pha dao Tsvet GC MS",
        lead: "Năm 1903, nhà thực vật học Mikhail Tsvet tách dịch lá cây thành các dải màu trên cột phấn – và đặt tên cho kĩ thuật là “ghi màu”.",
        body: `
<h2>1. Nguyên lí</h2>
<p>Hỗn hợp được mang đi bởi <b>pha động</b> (lỏng hoặc khí) qua <b>pha tĩnh</b> (rắn hoặc lỏng phủ trên chất mang). Chất tương tác mạnh với pha tĩnh di chuyển chậm, chất ưa pha động đi nhanh ⇒ các chất tách thành vùng riêng.</p>
<h2>2. Sắc kí bản mỏng (TLC)</h2>
<div class="eq">R<sub>f</sub> = quãng đường chất đi / quãng đường dung môi đi &nbsp;&nbsp; (0 ≤ R<sub>f</sub> ≤ 1)</div>
<p>Pha tĩnh silica phân cực ⇒ chất <b>kém phân cực</b> có R<sub>f</sub> <b>lớn</b>. Tăng độ phân cực của dung môi ⇒ mọi vết chạy xa hơn. TLC nhanh, rẻ – dùng theo dõi phản ứng, kiểm tra độ tinh khiết, so sánh với chất chuẩn.</p>
${w("chroma", { mix: "leaf" }, "Chạy sắc kí, đổi độ phân cực pha động; thử bộ “Thuốc giảm đau” để nhận diện thành phần bằng so sánh R<sub>f</sub>.")}
<h2>3. Sắc kí cột</h2>
<p>Cùng nguyên lí nhưng ở quy mô lớn: nhồi silica vào cột, cho dung môi chảy qua, hứng từng phân đoạn ⇒ tinh chế sản phẩm tổng hợp.</p>
<h2>4. Sắc kí khí (GC)</h2>
<ul>
<li>Pha động là khí trơ (He, N₂, H₂); pha tĩnh là lớp lỏng phủ thành cột mao quản dài hàng chục mét, đặt trong lò.</li>
<li>Chỉ dùng cho chất <b>dễ bay hơi</b> và bền nhiệt. Mỗi chất ra khỏi cột ở một <b>thời gian lưu</b> đặc trưng; detector ion hoá ngọn lửa (FID) hoặc khối phổ (GC–MS) ghi nhận.</li>
<li>Ứng dụng: phân tích tinh dầu, xăng, nồng độ cồn, chất cấm trong thể thao, pháp y.</li>
</ul>
<h2>5. Sắc kí lỏng hiệu năng cao (HPLC)</h2>
<ul>
<li>Bơm cao áp đẩy dung môi qua cột hạt rất nhỏ ⇒ tách nhanh, độ phân giải cao, dùng cho chất không bay hơi (thuốc, protein, vitamin).</li>
<li>Phổ biến nhất là <b>pha đảo</b>: pha tĩnh kị nước (C18), pha động nước – methanol/acetonitrile ⇒ chất <b>phân cực ra trước</b> (ngược với silica).</li>
</ul>
<div class="callout fun"><b>Nobel 1952</b>Martin và Synge nhận Nobel Hoá học cho sắc kí phân bố – nền tảng của GC và HPLC hiện đại, công cụ không thể thiếu trong mọi phòng kiểm nghiệm dược phẩm, thực phẩm, môi trường.</div>`,
        key: ["Tách dựa trên phân bố giữa pha tĩnh và pha động.", "Rf = quãng đường chất / quãng đường dung môi; silica: kém phân cực ⇒ Rf lớn.", "GC: chất bay hơi, thời gian lưu, FID/MS.", "HPLC pha đảo (C18): chất phân cực ra trước."],
        quiz: [
          { q: "Vết chất đi được 3,0 cm khi tuyến dung môi đi được 7,5 cm. Rf bằng:", num: 0.4, tol: 0.01, e: "3,0 / 7,5 = 0,40." },
          { q: "Trên bản silica, chất nào có Rf lớn nhất?", o: ["Carboxylic acid", "Alcohol", "Hydrocarbon", "Amino acid"], a: 2, e: "Hydrocarbon kém phân cực, bám silica yếu nhất." },
          { q: "Trong HPLC pha đảo (C18), chất nào ra khỏi cột trước?", o: ["Chất kém phân cực nhất", "Chất phân cực nhất", "Chất nặng nhất", "Cùng lúc"], a: 1, e: "Pha tĩnh kị nước giữ chất kém phân cực lâu hơn." },
          { q: "Sắc kí khí dùng được cho mọi chất, kể cả protein.", tf: false, e: "GC chỉ dùng cho chất dễ bay hơi, bền nhiệt; protein dùng HPLC hoặc điện di." }
        ]
      },
      {
        title: "Xử lí số liệu & phân tích công cụ", level: "CN", min: 15, tags: "xu ly so lieu trung binh do lech chuan sai so ngau nhien he thong khoang tin cay duong chuan hoi quy tuyen tinh LOD LOQ Lambert Beer AAS ICP dien cuc",
        lead: "Một kết quả phân tích không có độ không chắc chắn đi kèm chỉ là một con số. Có nó, mới là một phép đo.",
        body: `
<h2>1. Thống kê cơ bản</h2>
<div class="eq left">Trung bình: x̄ = Σxᵢ / n<br>Độ lệch chuẩn: s = √[Σ(xᵢ − x̄)² / (n − 1)]<br>Độ lệch chuẩn tương đối: RSD = s / x̄ × 100%<br>Khoảng tin cậy: μ = x̄ ± t·s/√n</div>
<div class="ex"><b>Ví dụ:</b> 5 lần đo: 10,1; 10,3; 10,2; 10,4; 10,0 mg ⇒ x̄ = 10,2 mg; s = √(0,10/4) ≈ 0,16 mg; RSD ≈ 1,6%.</div>
<p>Sai số <b>ngẫu nhiên</b> giảm khi đo lặp nhiều lần; sai số <b>hệ thống</b> thì không – phải phát hiện bằng chất chuẩn tham chiếu hoặc phương pháp độc lập.</p>
<h2>2. Đường chuẩn</h2>
<p>Đo tín hiệu (độ hấp thụ, diện tích pic…) của một loạt dung dịch chuẩn ⇒ hồi quy tuyến tính y = mx + b ⇒ nội suy nồng độ mẫu: x = (y − b)/m.</p>
<ul>
<li><b>Giới hạn phát hiện</b> LOD ≈ 3·s<sub>mẫu trắng</sub>/m; <b>giới hạn định lượng</b> LOQ ≈ 10·s<sub>mẫu trắng</sub>/m.</li>
<li>Khi nền mẫu phức tạp: <b>thêm chuẩn</b> (standard addition) hoặc <b>nội chuẩn</b>.</li>
</ul>
<h2>3. Các phương pháp công cụ</h2>
<table><tr><th>Phương pháp</th><th>Nguyên lí</th><th>Ứng dụng</th></tr>
<tr><td>UV-Vis</td><td>Định luật Lambert–Beer: A = ε·b·c</td><td>Nồng độ chất màu, protein, DNA</td></tr>
<tr><td>Quang phổ hấp thụ nguyên tử (AAS)</td><td>Nguyên tử tự do hấp thụ vạch đặc trưng</td><td>Kim loại nặng trong nước, thực phẩm</td></tr>
<tr><td>ICP-OES / ICP-MS</td><td>Plasma ~8000 K nguyên tử hoá, ion hoá</td><td>Nhiều nguyên tố cùng lúc, đến mức ppt</td></tr>
<tr><td>Điện thế (điện cực chọn lọc ion)</td><td>Phương trình Nernst</td><td>pH, F⁻, Na⁺</td></tr>
<tr><td>Khối phổ (MS)</td><td>Tách ion theo m/z</td><td>Nhận danh, định lượng vết</td></tr></table>
<div class="ex"><b>Ví dụ:</b> Đường chuẩn A = 0,0500·c + 0,002 (c tính bằng mg/L). Mẫu có A = 0,302 ⇒ c = (0,302 − 0,002)/0,0500 = 6,00 mg/L.</div>`,
        key: ["x̄, s (chia n − 1), RSD, khoảng tin cậy x̄ ± ts/√n.", "Sai số ngẫu nhiên giảm khi lặp; sai số hệ thống thì không.", "Đường chuẩn y = mx + b; LOD ≈ 3s/m, LOQ ≈ 10s/m.", "Lambert–Beer A = εbc; AAS, ICP cho kim loại; MS nhận danh."],
        quiz: [
          { q: "Độ lệch chuẩn s của dãy 10,1; 10,3; 10,2; 10,4; 10,0 là:", num: 0.158, tol: 0.02, e: "x̄ = 10,2; Σ(xᵢ − x̄)² = 0,10; s = √(0,10/4) ≈ 0,158." },
          { q: "Đường chuẩn A = 0,0500c + 0,002. Mẫu có A = 0,302. Nồng độ (mg/L):", num: 6, tol: 0.01, unit: "mg/L", e: "c = 0,300/0,0500 = 6,00 mg/L." },
          { q: "Dung dịch có ε = 1,5 × 10⁴ L/(mol·cm), cuvet 1,00 cm, A = 0,45. Nồng độ (mol/L) là:", num: 3e-5, tol: 0.01, unit: "M", e: "c = A/(εb) = 0,45/1,5 × 10⁴ = 3,0 × 10⁻⁵ M." },
          { q: "Lặp lại phép đo nhiều lần sẽ loại bỏ được sai số hệ thống.", tf: false, e: "Chỉ giảm sai số ngẫu nhiên; sai số hệ thống lặp lại y hệt mỗi lần." },
          { q: "Phương pháp phù hợp nhất để xác định đồng thời nhiều kim loại vết trong nước ở mức ppt là:", o: ["Chuẩn độ EDTA", "ICP-MS", "TLC", "Đo pH"], a: 1, e: "ICP-MS có độ nhạy cực cao và phân tích đa nguyên tố." }
        ]
      }
    ]
  });

  /* ===================== HOÁ LÍ ===================== */
  Chem.chapter({
    id: "hoali", icon: "💡", title: "Hoá lí: quang hoá, bề mặt & xúc tác",
    desc: "Tương tác ánh sáng – vật chất (giản đồ Jablonski, huỳnh quang, hiệu suất lượng tử), hấp phụ, đẳng nhiệt Langmuir và xúc tác dị thể trong công nghiệp.",
    lessons: [
      {
        title: "Quang hoá học", level: "CN", min: 14, tags: "quang hoa hoc photon nang luong hieu suat luong tu Jablonski huynh quang lan quang trang thai kich thich thi giac retinal xuc tac quang TiO2",
        lead: "Bạn nhìn thấy dòng chữ này nhờ một phản ứng quang hoá diễn ra trong võng mạc chỉ trong khoảng 200 femto giây.",
        body: `
<h2>1. Các định luật cơ bản</h2>
<ul>
<li><b>Grotthuss–Draper</b>: chỉ ánh sáng <b>được hấp thụ</b> mới gây biến đổi hoá học.</li>
<li><b>Stark–Einstein</b>: mỗi photon hấp thụ kích thích một phân tử (trong bước sơ cấp).</li>
</ul>
<div class="eq">E(1 mol photon) = N<sub>A</sub>·h·c / λ ≈ 119 600 / λ(nm) &nbsp; kJ/mol</div>
<p>Photon 500 nm mang ~239 kJ/mol – cùng bậc độ lớn với năng lượng liên kết hoá học (Cl–Cl 242 kJ/mol). Vì vậy ánh sáng tím, UV có thể bẻ gãy liên kết.</p>
<div class="eq">Hiệu suất lượng tử Φ = (số phân tử phản ứng) / (số photon hấp thụ)</div>
<p>Φ &gt; 1 nghĩa là có <b>phản ứng dây chuyền</b>: hỗn hợp H₂ + Cl₂ chiếu sáng có thể đạt Φ ~ 10⁶ và nổ.</p>
<h2>2. Giản đồ Jablonski – số phận của phân tử bị kích thích</h2>
<table><tr><th>Quá trình</th><th>Chuyển</th><th>Thời gian</th></tr>
<tr><td>Hấp thụ</td><td>S₀ → S₁, S₂</td><td>~10⁻¹⁵ s</td></tr>
<tr><td>Chuyển đổi nội (nhả nhiệt)</td><td>S₂ → S₁</td><td>~10⁻¹² s</td></tr>
<tr><td><b>Huỳnh quang</b></td><td>S₁ → S₀ + photon</td><td>~10⁻⁹ s (ns)</td></tr>
<tr><td>Chuyển hệ (đổi spin)</td><td>S₁ → T₁</td><td>ns–µs</td></tr>
<tr><td><b>Lân quang</b></td><td>T₁ → S₀ + photon (spin “cấm”)</td><td>ms đến hàng giờ</td></tr></table>
<p>Photon phát ra luôn có năng lượng thấp hơn photon hấp thụ (dịch chuyển Stokes) ⇒ chất huỳnh quang hấp thụ UV, phát ánh sáng xanh (chất làm trắng quần áo, bút dạ quang). Đồ chơi “phát sáng trong bóng tối” dùng lân quang.</p>
<h2>3. Quang hoá trong tự nhiên & công nghệ</h2>
<ul>
<li><b>Thị giác</b>: 11-<i>cis</i>-retinal hấp thụ photon, đồng phân hoá thành all-<i>trans</i> ⇒ protein rhodopsin đổi hình dạng ⇒ tín hiệu thần kinh.</li>
<li><b>Quang hợp</b>: chlorophyll hấp thụ ánh sáng đỏ và xanh lam (vì thế lá có màu xanh lục).</li>
<li><b>Xúc tác quang</b>: TiO₂ dưới UV tạo electron – lỗ trống, phân huỷ chất bẩn (kính tự làm sạch), tách nước.</li>
<li><b>Kem chống nắng</b> hấp thụ UV rồi giải phóng năng lượng dưới dạng nhiệt; <b>quang khắc</b> tạo vi mạch; protein huỳnh quang GFP (Nobel 2008) “thắp sáng” tế bào sống.</li>
</ul>`,
        key: ["Chỉ ánh sáng được hấp thụ mới gây phản ứng; 1 photon – 1 phân tử (bước sơ cấp).", "E(mol photon) ≈ 119 600/λ(nm) kJ/mol.", "Φ > 1 ⇒ phản ứng dây chuyền.", "Jablonski: huỳnh quang (S₁→S₀, ns), lân quang (T₁→S₀, chậm).", "Thị giác: retinal cis → trans; xúc tác quang TiO₂."],
        quiz: [
          { q: "Năng lượng (kJ) của 1 mol photon có λ = 500 nm là:", num: 239, tol: 0.01, unit: "kJ/mol", e: "E = 6,022 × 10²³ × 6,626 × 10⁻³⁴ × 2,998 × 10⁸ / 500 × 10⁻⁹ ≈ 2,39 × 10⁵ J." },
          { q: "Bước sóng dài nhất (nm) có thể phân li Cl₂ (năng lượng liên kết 242 kJ/mol) là khoảng:", num: 494, tol: 0.02, unit: "nm", e: "λ = 119 600 / 242 ≈ 494 nm." },
          { q: "Lân quang kéo dài hơn huỳnh quang vì:", o: ["Phân tử nặng hơn", "Chuyển T₁ → S₀ đòi hỏi đổi spin (bị “cấm”)", "Photon chậm hơn", "Do nhiệt độ"], a: 1, e: "Chuyển dời giữa các trạng thái khác bội spin có xác suất rất thấp." },
          { q: "Hiệu suất lượng tử lớn hơn 1 chứng tỏ có phản ứng dây chuyền.", tf: true, e: "Một photon khơi mào rồi các bước lan truyền tự duy trì." },
          { q: "Phân tử nào trong mắt thay đổi cấu hình khi hấp thụ ánh sáng?", o: ["Hemoglobin", "Retinal", "Glucose", "Cholesterol"], a: 1, e: "11-cis-retinal → all-trans-retinal." }
        ]
      },
      {
        title: "Bề mặt, hấp phụ & xúc tác dị thể", level: "CN", min: 14, tags: "be mat hap phu vat ly hoa hoc dang nhiet Langmuir BET than hoat tinh xuc tac di the Sabatier bo chuyen doi xuc tac Haber Ostwald tiep xuc zeolite ngo doc xuc tac Ertl",
        lead: "Khoảng 90% quy trình hoá học công nghiệp dùng chất xúc tác – và hầu hết phản ứng xảy ra trên vài lớp nguyên tử đầu tiên của bề mặt rắn.",
        body: `
<h2>1. Hấp phụ</h2>
<table><tr><th></th><th>Hấp phụ vật lí</th><th>Hấp phụ hoá học</th></tr>
<tr><td>Lực</td><td>van der Waals</td><td>Liên kết hoá học</td></tr>
<tr><td>Nhiệt hấp phụ</td><td>Nhỏ (~20–40 kJ/mol)</td><td>Lớn (~80–400 kJ/mol)</td></tr>
<tr><td>Số lớp</td><td>Nhiều lớp</td><td>Đơn lớp</td></tr>
<tr><td>Thuận nghịch</td><td>Dễ</td><td>Khó, có thể làm đứt liên kết của chất bị hấp phụ</td></tr></table>
<div class="eq">Đẳng nhiệt Langmuir: θ = K·P / (1 + K·P)</div>
<p>θ là phần bề mặt bị phủ. P nhỏ ⇒ θ ≈ KP; P lớn ⇒ θ → 1 (bão hoà đơn lớp). Phương pháp <b>BET</b> (hấp phụ N₂ ở 77 K) đo diện tích bề mặt riêng: than hoạt tính khoảng 500–1500 m²/g – một thìa than có diện tích bằng một sân bóng đá.</p>
<h2>2. Xúc tác dị thể hoạt động thế nào?</h2>
<ol><li>Chất phản ứng khuếch tán đến và <b>hấp phụ</b> lên tâm hoạt động.</li><li>Liên kết bị yếu đi/đứt, <b>phản ứng bề mặt</b> xảy ra.</li><li>Sản phẩm <b>giải hấp</b>, trả lại tâm trống.</li></ol>
<p><b>Nguyên lí Sabatier</b>: chất xúc tác tốt nhất liên kết với chất phản ứng “vừa phải” – quá yếu thì không hoạt hoá được, quá mạnh thì sản phẩm không rời đi (đồ thị “núi lửa”). Gerhard Ertl (Nobel 2007) làm sáng tỏ từng bước của tổng hợp NH₃ trên bề mặt sắt.</p>
<h2>3. Xúc tác trong công nghiệp</h2>
<table><tr><th>Quá trình</th><th>Phản ứng</th><th>Xúc tác</th></tr>
<tr><td>Haber–Bosch</td><td>N₂ + 3H₂ ⇌ 2NH₃</td><td>Fe (+ K₂O, Al₂O₃)</td></tr>
<tr><td>Tiếp xúc (H₂SO₄)</td><td>2SO₂ + O₂ ⇌ 2SO₃</td><td>V₂O₅</td></tr>
<tr><td>Ostwald (HNO₃)</td><td>4NH₃ + 5O₂ → 4NO + 6H₂O</td><td>Lưới Pt–Rh</td></tr>
<tr><td>Bộ chuyển đổi xúc tác ô tô</td><td>CO → CO₂; NOₓ → N₂; hydrocarbon → CO₂ + H₂O</td><td>Pt, Pd, Rh trên gốm</td></tr>
<tr><td>Cracking dầu mỏ</td><td>Alkane lớn → nhỏ</td><td>Zeolite</td></tr></table>
${w("balancer", { eq: "NH3 + O2 -> NO + H2O" })}
<div class="callout warn"><b>Ngộ độc xúc tác</b>Chất hấp phụ quá mạnh chiếm chỗ tâm hoạt động: chì trong xăng pha chì làm hỏng bộ chuyển đổi xúc tác, hợp chất lưu huỳnh đầu độc Ni và Pt. Vì thế xăng không chì và nhiên liệu ít lưu huỳnh phải đi cùng nhau.</div>`,
        key: ["Hấp phụ vật lí (yếu, nhiều lớp) vs hoá học (mạnh, đơn lớp).", "Langmuir: θ = KP/(1 + KP); BET đo diện tích bề mặt.", "Xúc tác dị thể: hấp phụ → phản ứng bề mặt → giải hấp.", "Sabatier: liên kết vừa phải là tốt nhất.", "Fe (Haber), V₂O₅ (tiếp xúc), Pt–Rh (Ostwald), Pt/Pd/Rh (ô tô); ngộ độc bởi Pb, S."],
        quiz: [
          { q: "Theo Langmuir, khi K·P = 1 thì phần bề mặt bị phủ θ bằng:", num: 0.5, tol: 0.001, e: "θ = 1/(1 + 1) = 0,5." },
          { q: "Xúc tác dùng trong quá trình tiếp xúc sản xuất H₂SO₄ là:", o: ["Fe", "V₂O₅", "Ni", "Zeolite"], a: 1, e: "V₂O₅ xúc tác oxi hoá SO₂ thành SO₃." },
          { q: "Chất xúc tác làm chuyển dịch cân bằng về phía sản phẩm.", tf: false, e: "Xúc tác tăng tốc cả hai chiều như nhau, không đổi vị trí cân bằng." },
          { q: "Theo nguyên lí Sabatier, chất xúc tác tốt nhất:", o: ["Liên kết rất mạnh với chất phản ứng", "Không liên kết với chất phản ứng", "Liên kết vừa phải", "Có khối lượng lớn nhất"], a: 2, e: "Đủ mạnh để hoạt hoá, đủ yếu để sản phẩm giải hấp." },
          { q: "Hấp phụ hoá học thường tạo bao nhiêu lớp?", o: ["Đơn lớp", "Hai lớp", "Nhiều lớp không giới hạn", "Không tạo lớp"], a: 0, e: "Cần liên kết trực tiếp với nguyên tử bề mặt." }
        ]
      }
    ]
  });

  /* ===================== KHOA HỌC VẬT LIỆU ===================== */
  Chem.chapter({
    id: "vatlieu", icon: "🔩", title: "Khoa học vật liệu",
    desc: "Lí thuyết vùng năng lượng, chất bán dẫn, LED và pin mặt trời, siêu dẫn; vật liệu nano, chấm lượng tử, graphene, MOF và vật liệu thông minh.",
    lessons: [
      {
        title: "Lí thuyết vùng & chất bán dẫn", level: "CN", min: 15, tags: "li thuyet vung vung hoa tri vung dan khe nang luong ban dan pha tap loai n loai p diode LED pin mat troi transistor sieu dan",
        lead: "Silicon tinh khiết dẫn điện kém. Thêm một nguyên tử phosphorus cho mỗi triệu nguyên tử silicon, và bạn có nền móng của mọi chiếc máy tính.",
        body: `
<h2>1. Từ orbital phân tử đến vùng năng lượng</h2>
<p>N nguyên tử tổ hợp N orbital nguyên tử ⇒ N orbital phân tử. Khi N ~ 10²³, các mức sát nhau đến mức thành <b>vùng</b> liên tục. Vùng thấp chứa electron hoá trị là <b>vùng hoá trị</b>; vùng trên trống là <b>vùng dẫn</b>; khoảng giữa là <b>khe năng lượng E<sub>g</sub></b>.</p>
${w("band", {}, "Chọn vật liệu, tăng nhiệt độ, thử pha tạp loại n và p.")}
<table><tr><th>Loại</th><th>E<sub>g</sub></th><th>Dẫn điện khi tăng T</th><th>Ví dụ</th></tr>
<tr><td>Kim loại</td><td>Không có (vùng chồng lên nhau / đầy một phần)</td><td>Giảm (dao động mạng cản electron)</td><td>Cu, Al</td></tr>
<tr><td>Bán dẫn</td><td>~0,1–4 eV</td><td><b>Tăng mạnh</b> (thêm electron nhảy lên vùng dẫn)</td><td>Si 1,12 eV; GaAs 1,42 eV</td></tr>
<tr><td>Cách điện</td><td>&gt; ~4 eV</td><td>Hầu như không</td><td>Kim cương 5,5 eV; SiO₂ ~9 eV</td></tr></table>
<h2>2. Pha tạp</h2>
<ul>
<li><b>Loại n</b>: thêm nguyên tố nhóm 15 (P, As) vào Si – mỗi nguyên tử thừa 1 electron ⇒ hạt tải điện chính là electron.</li>
<li><b>Loại p</b>: thêm nguyên tố nhóm 13 (B, Ga) – thiếu 1 electron ⇒ tạo <b>lỗ trống</b> mang điện dương.</li>
<li><b>Lớp tiếp giáp p–n</b> chỉ cho dòng đi một chiều ⇒ diode. Ghép nhiều lớp ⇒ transistor (Bell Labs, 1947) – một con chip hiện đại chứa hàng chục tỉ transistor.</li>
</ul>
<h2>3. Ánh sáng và bán dẫn</h2>
<div class="eq">λ (nm) ≈ 1240 / E<sub>g</sub> (eV)</div>
<ul>
<li><b>LED</b>: electron rơi từ vùng dẫn xuống lỗ trống, phát photon có năng lượng ≈ E<sub>g</sub>. LED xanh lam từ GaN (Nobel Vật lí 2014) mở đường cho đèn LED trắng tiết kiệm điện.</li>
<li><b>Pin mặt trời</b>: quá trình ngược – photon tạo cặp electron – lỗ trống, tiếp giáp p–n tách chúng thành dòng điện. Giới hạn lí thuyết cho pin một lớp tiếp giáp khoảng 33% (giới hạn Shockley–Queisser).</li>
</ul>
<div class="callout fun"><b>Siêu dẫn</b>Một số vật liệu mất hoàn toàn điện trở dưới nhiệt độ tới hạn T<sub>c</sub>: thuỷ ngân ở 4,2 K (Onnes, 1911); gốm YBa₂Cu₃O₇ ở ~93 K – cao hơn nhiệt độ N₂ lỏng (77 K). Ứng dụng: nam châm MRI, tàu đệm từ. Siêu dẫn ở nhiệt độ phòng, áp suất thường vẫn là “chén thánh” chưa ai đạt được.</div>`,
        key: ["Vùng hoá trị, vùng dẫn, khe Eg.", "Kim loại: dẫn giảm khi nóng; bán dẫn: dẫn tăng khi nóng; cách điện: Eg lớn.", "Loại n (P, As), loại p (B, Ga); tiếp giáp p–n → diode, transistor.", "λ ≈ 1240/Eg: LED phát sáng, pin mặt trời hấp thụ.", "Siêu dẫn: điện trở bằng 0 dưới Tc."],
        quiz: [
          { q: "LED làm từ GaN (Eg = 3,4 eV) phát ánh sáng có bước sóng khoảng (nm):", num: 365, tol: 0.02, unit: "nm", e: "1240 / 3,4 ≈ 365 nm (tử ngoại gần)." },
          { q: "Để tạo silicon loại n, cần pha tạp nguyên tố:", o: ["Boron", "Phosphorus", "Germanium", "Carbon"], a: 1, e: "P (nhóm 15) có 5 electron hoá trị, thừa 1 electron." },
          { q: "Độ dẫn điện của chất bán dẫn tăng khi nhiệt độ tăng.", tf: true, e: "Nhiều electron được kích thích nhiệt lên vùng dẫn." },
          { q: "Với kim loại, khi nhiệt độ tăng thì điện trở:", o: ["Giảm", "Tăng", "Không đổi", "Bằng 0"], a: 1, e: "Dao động mạng tinh thể tán xạ electron nhiều hơn." },
          { q: "Vật liệu nào là chất cách điện?", o: ["Cu", "Si", "GaAs", "Kim cương"], a: 3, e: "Kim cương có Eg ≈ 5,5 eV." }
        ]
      },
      {
        title: "Vật liệu nano & vật liệu tiên tiến", level: "CN", min: 14, tags: "vat lieu nano ty le dien tich be mat cham luong tu vang nano plasmon graphene ong nano carbon MOF khung kim loai huu co polymer dan dien hop kim nho hinh composite aerogel",
        lead: "Vàng có màu vàng. Nhưng hạt vàng 20 nm lại có màu đỏ ruby – ở thang nano, kích thước trở thành một tính chất hoá học.",
        body: `
<h2>1. Vì sao “nano” khác biệt?</h2>
<p>Thang nano: 1–100 nm. Hai hiệu ứng chính:</p>
<ul>
<li><b>Tỉ lệ diện tích bề mặt/thể tích tăng vọt</b>: chia khối 1 cm thành các khối 1 nm, diện tích tăng 10⁷ lần ⇒ hoạt tính xúc tác, hấp phụ tăng mạnh.</li>
<li><b>Hiệu ứng lượng tử</b>: electron bị giam trong không gian nhỏ ⇒ mức năng lượng phụ thuộc kích thước.</li>
</ul>
<h2>2. Chấm lượng tử & hạt nano kim loại</h2>
<ul>
<li><b>Chấm lượng tử</b> (CdSe, InP…): hạt càng nhỏ, khe năng lượng càng lớn ⇒ phát ánh sáng càng “xanh”. Cùng một chất, đổi kích thước là đổi màu. Nobel Hoá học 2023: Bawendi, Brus, Ekimov. Ứng dụng: màn hình QLED, đánh dấu sinh học.</li>
<li><b>Vàng nano</b>: electron bề mặt dao động tập thể (cộng hưởng plasmon), hấp thụ ánh sáng xanh lục ⇒ dung dịch màu đỏ. Người La Mã đã vô tình dùng hiệu ứng này trong chiếc cốc Lycurgus (thế kỉ 4).</li>
</ul>
<h2>3. Vật liệu carbon</h2>
${w("mol3d", { ids: ["c60", "benzene"] })}
<p><b>Fullerene C₆₀</b> (Nobel 1996), <b>ống nano carbon</b> (cuộn tấm graphene; bền gấp hàng chục lần thép ở cùng khối lượng), <b>graphene</b> (một lớp nguyên tử carbon, Geim và Novoselov tách được bằng băng dính năm 2004, Nobel Vật lí 2010).</p>
<h2>4. Khung kim loại – hữu cơ (MOF)</h2>
<p>Ion kim loại (“khớp nối”) + phân tử hữu cơ (“thanh nối”) tự lắp ráp thành mạng tinh thể xốp như giàn giáo phân tử. Diện tích bề mặt có thể vượt 7000 m²/g. Ứng dụng: thu giữ CO₂, lưu trữ H₂ và CH₄, hút hơi nước từ không khí sa mạc, xúc tác. Kitagawa, Robson và Yaghi nhận Nobel Hoá học 2025 cho việc phát triển MOF.</p>
<h2>5. Vật liệu thông minh & tổ hợp</h2>
<table><tr><th>Vật liệu</th><th>Điều đặc biệt</th></tr>
<tr><td>Hợp kim nhớ hình (Nitinol, Ni–Ti)</td><td>Bị bẻ cong, hơ nóng thì trở lại hình dạng cũ – stent mạch máu, gọng kính</td></tr>
<tr><td>Polymer dẫn điện</td><td>Polyacetylene pha tạp dẫn điện như kim loại (Nobel 2000)</td></tr>
<tr><td>Composite sợi carbon</td><td>Nhẹ, bền – thân máy bay, xe đạp đua</td></tr>
<tr><td>Tinh thể lỏng</td><td>Định hướng theo điện trường – màn hình LCD</td></tr>
<tr><td>Aerogel</td><td>~99% là không khí, cách nhiệt cực tốt</td></tr></table>
<div class="callout warn"><b>Hai mặt của nano</b>Kích thước nhỏ giúp hạt nano đi vào tế bào – tốt cho dẫn thuốc nhưng cũng đặt ra câu hỏi về độc tính. Độc chất học nano là một lĩnh vực nghiên cứu đang phát triển.</div>`,
        key: ["Nano: 1–100 nm; diện tích bề mặt lớn và hiệu ứng lượng tử.", "Chấm lượng tử: nhỏ hơn ⇒ phát ánh sáng xanh hơn (Nobel 2023).", "Vàng nano màu đỏ do cộng hưởng plasmon.", "Fullerene, ống nano carbon, graphene.", "MOF: khung xốp kim loại – hữu cơ (Nobel 2025); vật liệu nhớ hình, polymer dẫn điện, composite."],
        quiz: [
          { q: "Chia khối lập phương cạnh 1 cm thành các khối cạnh 1 µm. Tổng diện tích bề mặt tăng bao nhiêu lần?", num: 10000, tol: 0.001, e: "Diện tích tổng tỉ lệ 1/cạnh: 1 cm / 1 µm = 10⁴ lần." },
          { q: "Khi giảm kích thước chấm lượng tử CdSe, ánh sáng phát ra dịch chuyển về phía:", o: ["Đỏ", "Xanh lam", "Không đổi", "Hồng ngoại"], a: 1, e: "Giam giữ mạnh hơn ⇒ khe năng lượng lớn hơn ⇒ bước sóng ngắn hơn." },
          { q: "Graphene là một lớp đơn nguyên tử carbon tách ra từ graphite.", tf: true, e: "Mạng lục giác sp² dày đúng một nguyên tử." },
          { q: "Dung dịch hạt vàng nano khoảng 20 nm thường có màu:", o: ["Vàng kim", "Đỏ ruby", "Xanh lá", "Không màu"], a: 1, e: "Hấp thụ ánh sáng xanh lục (~520 nm) do cộng hưởng plasmon ⇒ thấy màu đỏ." },
          { q: "Vật liệu khung xốp tạo từ ion kim loại và phân tử hữu cơ nối nhau gọi là:", o: ["Zeolite", "MOF", "Composite", "Aerogel"], a: 1, e: "Metal–organic framework." }
        ]
      }
    ]
  });
})();
