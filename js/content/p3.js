/* PHẦN III: Hoá hữu cơ */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== CHƯƠNG 17: ĐẠI CƯƠNG HỮU CƠ ===================== */
  Chem.chapter({
    id: "daicuonghc", part: "p3", order: 17, icon: "🌿", title: "Đại cương hoá hữu cơ",
    desc: "Hợp chất hữu cơ là gì, nhóm chức, phương pháp tách biệt – tinh chế, công thức phân tử, công thức cấu tạo và đồng phân.",
    lessons: [
      {
        title: "Hợp chất hữu cơ, nhóm chức & tách biệt", level: "L11", min: 11, tags: "hop chat huu co nhom chuc chung cat chiet ket tinh sac ki",
        lead: "Hơn 99% trong số hàng trăm triệu hợp chất đã biết là hợp chất của carbon. Vì sao một nguyên tố lại “được ưu ái” đến vậy?",
        body: `
<h2>1. Hợp chất hữu cơ</h2>
<p><b>Hợp chất hữu cơ</b> là hợp chất của carbon (trừ CO, CO₂, muối carbonate, cyanide, carbide…). Carbon có 4 electron hoá trị, tạo được 4 liên kết cộng hoá trị bền, liên kết với nhau thành <b>mạch dài, mạch nhánh, mạch vòng</b> – nên số hợp chất là vô tận.</p>
<ul>
<li>Thành phần nhất thiết có C, thường có H, hay gặp O, N, halogen, S, P.</li>
<li>Liên kết chủ yếu là <b>cộng hoá trị</b> ⇒ thường nhiệt độ nóng chảy, sôi thấp; ít tan trong nước, tan trong dung môi hữu cơ; dễ cháy.</li>
<li>Phản ứng thường <b>chậm</b>, không hoàn toàn, theo nhiều hướng ⇒ tạo hỗn hợp sản phẩm.</li>
</ul>
<h2>2. Nhóm chức</h2>
<p><b>Nhóm chức</b> là nhóm nguyên tử gây ra những phản ứng hoá học đặc trưng của phân tử.</p>
<table><tr><th>Loại hợp chất</th><th>Nhóm chức</th><th>Ví dụ</th></tr>
<tr><td>Alcohol</td><td>–OH (gắn C no)</td><td>C₂H₅OH ethanol</td></tr>
<tr><td>Phenol</td><td>–OH gắn vòng benzene</td><td>C₆H₅OH</td></tr>
<tr><td>Aldehyde</td><td>–CHO</td><td>CH₃CHO acetaldehyde</td></tr>
<tr><td>Ketone</td><td>&gt;C=O</td><td>CH₃COCH₃ acetone</td></tr>
<tr><td>Carboxylic acid</td><td>–COOH</td><td>CH₃COOH</td></tr>
<tr><td>Ester</td><td>–COO–</td><td>CH₃COOC₂H₅</td></tr>
<tr><td>Amine</td><td>–NH₂, –NH–, &gt;N–</td><td>CH₃NH₂</td></tr></table>
${w("mol3d", { ids: ["ethanol", "phenol", "ch3cho", "acetone", "ch3cooh", "ethylacetate", "methylamine"] }, "Các nhóm chức quan trọng – quan sát nguyên tử O (đỏ) và N (xanh)")}
<h2>3. Tách biệt và tinh chế</h2>
<table><tr><th>Phương pháp</th><th>Nguyên tắc</th><th>Ví dụ</th></tr>
<tr><td><b>Chưng cất</b></td><td>Khác nhau về nhiệt độ sôi</td><td>Nấu rượu, chưng cất dầu mỏ</td></tr>
<tr><td><b>Chiết</b></td><td>Khác nhau về độ tan trong hai dung môi không trộn lẫn</td><td>Tách tinh dầu khỏi nước</td></tr>
<tr><td><b>Kết tinh</b></td><td>Độ tan thay đổi theo nhiệt độ</td><td>Làm đường kính từ nước mía</td></tr>
<tr><td><b>Sắc kí cột</b></td><td>Khả năng hấp phụ khác nhau trên pha tĩnh</td><td>Tách sắc tố lá cây</td></tr></table>`,
        key: ["Hợp chất hữu cơ: hợp chất của C (trừ CO, CO₂, carbonate, cyanide, carbide…).", "Liên kết cộng hoá trị; phản ứng chậm, nhiều hướng.", "Nhóm chức quyết định tính chất đặc trưng.", "Tách biệt: chưng cất (t° sôi), chiết (độ tan), kết tinh, sắc kí."],
        quiz: [
          { q: "Chất nào là hợp chất hữu cơ?", o: ["CO₂", "CaCO₃", "CH₃COOH", "NaCN"], a: 2, e: "CO₂, carbonate và cyanide được xếp vào hợp chất vô cơ." },
          { q: "Nhóm chức –CHO đặc trưng cho:", o: ["Alcohol", "Aldehyde", "Ketone", "Carboxylic acid"], a: 1, e: "–CHO là nhóm formyl của aldehyde." },
          { q: "Nấu rượu từ cơm rượu (hỗn hợp ethanol – nước) là áp dụng phương pháp:", o: ["Chiết", "Kết tinh", "Chưng cất", "Sắc kí"], a: 2, e: "Ethanol (sôi 78 °C) và nước (100 °C) có nhiệt độ sôi khác nhau." },
          { q: "Phản ứng hữu cơ thường xảy ra nhanh, hoàn toàn và theo một hướng duy nhất.", tf: false, e: "Ngược lại: thường chậm, không hoàn toàn, theo nhiều hướng." }
        ]
      },
      {
        title: "Công thức phân tử, cấu tạo & đồng phân", level: "L11", min: 13, tags: "cong thuc don gian nhat cong thuc phan tu pho khoi luong cong thuc cau tao dong phan dong dang",
        lead: "C₂H₆O có thể là ethanol (thức uống) hoặc dimethyl ether (khí ga bình xịt). Cùng công thức, khác hẳn tính chất!",
        body: `
<h2>1. Lập công thức phân tử</h2>
<ol>
<li>Phân tích nguyên tố ⇒ phần trăm khối lượng ⇒ <b>công thức đơn giản nhất</b> (tỉ lệ số nguyên tử tối giản): x : y : z = %C/12 : %H/1 : %O/16.</li>
<li>Xác định <b>phân tử khối</b> M (ngày nay dùng <b>phổ khối lượng MS</b>: peak ion phân tử [M⁺] có m/z lớn nhất).</li>
<li>Công thức phân tử = (CTĐGN)<sub>n</sub> với n = M / M<sub>CTĐGN</sub>.</li>
</ol>
<div class="ex"><b>Ví dụ:</b> Chất X có 40,00% C; 6,67% H; 53,33% O; phổ MS cho M = 60. Tìm công thức phân tử.
<details><summary>Xem lời giải</summary><div>x : y : z = 40/12 : 6,67/1 : 53,33/16 = 3,33 : 6,67 : 3,33 = 1 : 2 : 1 ⇒ CTĐGN CH₂O (M = 30) ⇒ n = 2 ⇒ <b>C₂H₄O₂</b> (có thể là CH₃COOH hoặc HCOOCH₃).</div></details></div>
${w("molar", { f: "C2H4O2" })}
<h2>2. Công thức cấu tạo & thuyết cấu tạo hoá học</h2>
<ul>
<li>Trong phân tử, các nguyên tử liên kết theo <b>đúng hoá trị và một thứ tự nhất định</b>; thay đổi thứ tự ⇒ chất khác.</li>
<li>Carbon có hoá trị IV; liên kết với nhau tạo mạch hở (không nhánh, có nhánh) và mạch vòng.</li>
<li>Tính chất phụ thuộc vào <b>thành phần</b> và <b>cấu tạo</b> (thứ tự liên kết).</li>
</ul>
<h2>3. Đồng đẳng và đồng phân</h2>
<p><b>Đồng đẳng</b>: các chất có cấu tạo và tính chất tương tự nhau, hơn kém nhau một hay nhiều nhóm CH₂ (CH₄, C₂H₆, C₃H₈…).</p>
<p><b>Đồng phân</b>: các chất <b>cùng công thức phân tử</b> nhưng <b>khác cấu tạo</b>:</p>
<ul><li>Đồng phân mạch carbon: butane / isobutane (2-methylpropane).</li>
<li>Đồng phân vị trí nhóm chức: propan-1-ol / propan-2-ol.</li>
<li>Đồng phân nhóm chức: ethanol / dimethyl ether; CH₃COOH / HCOOCH₃.</li></ul>
${w("mol3d", { ids: ["c4h10", "isobutane", "ch3cooh", "hcooh"] }, "Butane và isobutane: cùng C₄H₁₀, khác mạch carbon")}`,
        key: ["CTĐGN từ tỉ lệ %m/M nguyên tố; M từ phổ khối lượng; CTPT = (CTĐGN)ₙ.", "Cấu tạo = thứ tự liên kết; thay đổi thứ tự ⇒ chất khác.", "Đồng đẳng: hơn kém nhau nhóm CH₂.", "Đồng phân: cùng CTPT, khác cấu tạo (mạch C, vị trí, nhóm chức)."],
        quiz: [
          { q: "Số đồng phân cấu tạo của C₅H₁₂ là:", num: 3, tol: 0, e: "Pentane, 2-methylbutane, 2,2-dimethylpropane." },
          { q: "Cặp chất nào là đồng đẳng của nhau?", o: ["C₂H₅OH và CH₃OCH₃", "CH₄ và C₃H₈", "C₂H₄ và C₂H₆", "CH₃COOH và HCOOCH₃"], a: 1, e: "CH₄ và C₃H₈ cùng dãy alkane, hơn kém 2 nhóm CH₂." },
          { q: "Hydrocarbon X có %C = 85,71%, phổ MS cho M = 42. Số nguyên tử C trong X là:", num: 3, tol: 0, hint: "C : H = 85,71/12 : 14,29/1", e: "C : H = 7,14 : 14,29 = 1 : 2 ⇒ CTĐGN CH₂ (14) ⇒ n = 3 ⇒ C₃H₆." },
          { q: "Ethanol và dimethyl ether là đồng phân của nhau.", tf: true, e: "Đúng – cùng C₂H₆O, khác nhóm chức (đồng phân nhóm chức)." },
          { q: "Số đồng phân cấu tạo của C₂H₆O là:", num: 2, tol: 0, e: "CH₃CH₂OH và CH₃OCH₃." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 18: HYDROCARBON ===================== */
  Chem.chapter({
    id: "hydrocarbon", part: "p3", order: 18, icon: "⛽", title: "Hydrocarbon",
    desc: "Alkane, alkene, alkyne và arene – từ khí đốt, xăng dầu đến nhựa và thuốc nhuộm.",
    lessons: [
      {
        title: "Alkane – hydrocarbon no", level: "L11", min: 12, tags: "alkane danh phap IUPAC phan ung the cracking dau mo",
        lead: "Khí bình gas, xăng, dầu hoả, nến – tất cả chủ yếu là alkane.",
        body: `
<h2>1. Dãy đồng đẳng và cấu tạo</h2>
<p><b>Alkane</b> là hydrocarbon <b>no, mạch hở</b>, chỉ có liên kết đơn: công thức chung <b>CₙH₂ₙ₊₂</b> (n ≥ 1). Mỗi C lai hoá sp³, góc liên kết ≈ 109,5° ⇒ mạch carbon là đường gấp khúc.</p>
${w("mol3d", { ids: ["ch4", "c2h6", "c3h8", "c4h10", "isobutane", "cyclohexane"] })}
<h2>2. Danh pháp IUPAC</h2>
<table><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr>
<tr><td>Tên mạch</td><td>meth</td><td>eth</td><td>prop</td><td>but</td><td>pent</td><td>hex</td><td>hept</td><td>oct</td><td>non</td><td>dec</td></tr></table>
<p>Quy tắc: chọn <b>mạch chính dài nhất</b>, đánh số từ đầu gần nhánh hơn; tên = <i>vị trí nhánh – tên nhánh + tên mạch chính + “ane”</i>.</p>
<div class="eq">CH₃–CH(CH₃)–CH₂–CH₃ : 2-methylbutane &nbsp;&nbsp; (CH₃)₃C–CH₃ : 2,2-dimethylpropane</div>
<h2>3. Tính chất</h2>
<ul>
<li><b>Vật lí</b>: C1–C4 khí, C5–C17 lỏng, ≥ C18 rắn; không tan trong nước, nhẹ hơn nước.</li>
<li><b>Phản ứng thế halogen</b> (ánh sáng): CH₄ + Cl₂ —as→ CH₃Cl + HCl. Nguyên tử H ở <b>C bậc cao hơn</b> dễ bị thế hơn.</li>
<li><b>Cracking</b>: C₄H₁₀ —t°, xt→ CH₄ + C₃H₆ hoặc C₂H₆ + C₂H₄.</li>
<li><b>Cháy</b>: CₙH₂ₙ₊₂ + (3n+1)/2 O₂ → nCO₂ + (n+1)H₂O, toả nhiều nhiệt; n(H₂O) &gt; n(CO₂).</li>
</ul>
${w("balancer", { eq: "C4H10 + O2 -> CO2 + H2O", examples: ["CH4 + Cl2 -> CH3Cl + HCl", "C3H8 + O2 -> CO2 + H2O", "C8H18 + O2 -> CO2 + H2O", "C4H10 -> CH4 + C3H6"] })}
<div class="callout fun"><b>Chỉ số octane</b>Isooctane (2,2,4-trimethylpentane) chống kích nổ tốt được gán chỉ số 100; heptane gán 0. Xăng RON 95 có khả năng chống kích nổ như hỗn hợp 95% isooctane – 5% heptane.</div>`,
        key: ["Alkane CₙH₂ₙ₊₂: no, mạch hở, C lai hoá sp³.", "Tên IUPAC: vị trí – nhánh + mạch chính + ane.", "Phản ứng đặc trưng: thế halogen (as), cracking, cháy (n_H₂O > n_CO₂)."],
        quiz: [
          { q: "Tên IUPAC của CH₃–CH(CH₃)–CH₃ là:", o: ["Butane", "2-methylpropane", "1-methylpropane", "Isopentane"], a: 1, e: "Mạch chính 3 C (propane), nhánh methyl ở C2 ⇒ 2-methylpropane (isobutane)." },
          { q: "Đốt cháy hoàn toàn 0,1 mol C₃H₈ thu được bao nhiêu mol H₂O?", num: 0.4, tol: 0.001, unit: "mol", e: "C₃H₈ → 4H₂O ⇒ 0,4 mol." },
          { q: "Phản ứng đặc trưng của alkane là phản ứng:", o: ["Cộng", "Thế", "Trùng hợp", "Tráng bạc"], a: 1, e: "Alkane chỉ có liên kết σ bền ⇒ phản ứng thế (với halogen khi chiếu sáng)." },
          { q: "Đốt cháy alkane luôn thu được số mol H₂O lớn hơn số mol CO₂.", tf: true, e: "n(H₂O) − n(CO₂) = n(alkane) > 0." }
        ]
      },
      {
        title: "Alkene & alkyne – hydrocarbon không no", level: "L11", min: 14, tags: "alkene alkyne phan ung cong Markovnikov trung hop nuoc bromine acetylene ethylene",
        lead: "Một chiếc liên kết π “dễ vỡ” biến ethylene thành nguyên liệu số một của ngành hoá dầu.",
        body: `
<h2>1. Cấu tạo</h2>
<ul>
<li><b>Alkene</b>: có 1 liên kết đôi C=C, công thức <b>CₙH₂ₙ</b> (n ≥ 2). Hai C mang nối đôi lai hoá sp², phẳng. Có thể có <b>đồng phân hình học cis – trans</b> (but-2-ene).</li>
<li><b>Alkyne</b>: có 1 liên kết ba C≡C, công thức <b>CₙH₂ₙ₋₂</b> (n ≥ 2). C mang nối ba lai hoá sp, thẳng hàng.</li>
</ul>
${w("mol3d", { ids: ["c2h4", "c2h2", "vinylcl"] })}
<p>Tên: thay “ane” bằng “ene”/“yne”, kèm vị trí liên kết bội: CH₂=CH–CH₂–CH₃ but-1-ene; CH≡C–CH₃ propyne.</p>
<h2>2. Phản ứng cộng (đặc trưng)</h2>
<div class="eq left">CH₂=CH₂ + H₂ —Ni, t°→ CH₃–CH₃<br>CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br &nbsp;(<b>làm mất màu nước bromine</b> – nhận biết)<br>CH₂=CH₂ + H₂O —H⁺, t°→ CH₃CH₂OH</div>
<div class="callout key"><b>Quy tắc Markovnikov</b>Khi cộng HX (hoặc H₂O) vào alkene bất đối xứng, nguyên tử H ưu tiên cộng vào C mang nhiều H hơn, X cộng vào C mang ít H hơn: CH₂=CH–CH₃ + HBr → CH₃–CHBr–CH₃ (sản phẩm chính).</div>
<h2>3. Trùng hợp và oxi hoá</h2>
<div class="eq left">nCH₂=CH₂ —t°, p, xt→ (–CH₂–CH₂–)ₙ &nbsp;(polyethylene – PE)<br>3CH₂=CH₂ + 2KMnO₄ + 4H₂O → 3HOCH₂–CH₂OH + 2MnO₂ + 2KOH &nbsp;(mất màu tím)</div>
<h2>4. Phản ứng riêng của alkyne đầu mạch</h2>
<p>Nguyên tử H gắn với C≡C ở đầu mạch có thể bị thay bằng Ag: HC≡CH + 2[Ag(NH₃)₂]OH → AgC≡CAg↓ (vàng) + 4NH₃ + 2H₂O. Alkyne giữa mạch (but-2-yne) không có phản ứng này.</p>
<div class="callout fun"><b>Ethylene – hormone làm chín quả</b>Quả chín tự sinh ra ethylene; đặt chuối xanh cạnh quả táo chín sẽ chín nhanh hơn. Acetylene cháy với oxygen cho ngọn lửa ~3000 °C, dùng hàn cắt kim loại.</div>`,
        key: ["Alkene CₙH₂ₙ (1 C=C, sp²); alkyne CₙH₂ₙ₋₂ (1 C≡C, sp).", "Phản ứng cộng H₂, Br₂ (mất màu nước Br₂), HX, H₂O.", "Markovnikov: H vào C nhiều H hơn.", "Trùng hợp tạo polymer; alkyne đầu mạch tạo kết tủa vàng với AgNO₃/NH₃."],
        quiz: [
          { q: "Sản phẩm chính khi cộng HBr vào propene là:", o: ["1-bromopropane", "2-bromopropane", "1,2-dibromopropane", "Propane"], a: 1, e: "Theo Markovnikov, Br cộng vào C2 (mang ít H hơn)." },
          { q: "Thuốc thử phân biệt ethane và ethylene là:", o: ["Nước bromine", "Quỳ tím", "Dung dịch NaOH", "Nước vôi trong"], a: 0, e: "Ethylene làm mất màu nước bromine; ethane thì không." },
          { q: "Chất nào tạo kết tủa vàng với dung dịch AgNO₃ trong NH₃?", o: ["Ethylene", "But-2-yne", "Propyne", "Benzene"], a: 2, e: "Propyne CH≡C–CH₃ là alkyne đầu mạch." },
          { q: "0,1 mol ethylene làm mất màu tối đa bao nhiêu mol Br₂?", num: 0.1, tol: 0.001, unit: "mol", e: "1 liên kết π cộng 1 Br₂." },
          { q: "0,1 mol acetylene cộng tối đa bao nhiêu mol H₂ (Ni, t°)?", num: 0.2, tol: 0.001, unit: "mol", e: "Liên kết ba có 2 liên kết π ⇒ cộng 2 H₂ thành ethane." }
        ]
      },
      {
        title: "Arene – benzene & đồng đẳng", level: "L11", min: 12, tags: "benzene toluene arene the bromine nitro hoa thom Kekule",
        lead: "Kekulé kể rằng ông mơ thấy con rắn cắn đuôi mình – và nghĩ ra cấu trúc vòng của benzene.",
        body: `
<h2>1. Cấu tạo của benzene</h2>
<p>Benzene C₆H₆: vòng 6 C <b>phẳng, lục giác đều</b>, mỗi C lai hoá sp², góc 120°. 6 electron π <b>giải toả đều</b> trên cả vòng (không phải 3 liên kết đôi cố định) ⇒ mọi liên kết C–C dài bằng nhau (139 pm), vòng rất bền – gọi là <b>tính thơm</b>.</p>
${w("mol3d", { ids: ["benzene", "toluene", "naphthalene", "phenol", "aniline"] })}
<h2>2. Tính chất hoá học: dễ thế, khó cộng, bền với chất oxi hoá</h2>
<div class="eq left">C₆H₆ + Br₂ —FeBr₃, t°→ C₆H₅Br + HBr &nbsp;(benzene không làm mất màu nước bromine)<br>C₆H₆ + HNO₃ —H₂SO₄ đặc→ C₆H₅NO₂ (nitrobenzene) + H₂O<br>C₆H₆ + 3H₂ —Ni, t°→ C₆H₁₂ (cyclohexane)<br>C₆H₆ + 3Cl₂ —as→ C₆H₆Cl₆</div>
<h2>3. Toluene và quy tắc thế</h2>
<ul>
<li>Nhóm đẩy electron (–CH₃, –OH, –NH₂) làm phản ứng thế <b>dễ hơn</b> benzene và ưu tiên vị trí <b>ortho, para</b>.</li>
<li>Nhóm hút electron (–NO₂, –COOH) làm thế <b>khó hơn</b>, ưu tiên vị trí <b>meta</b>.</li>
<li>Toluene bị KMnO₄ oxi hoá khi đun nóng (nhóm CH₃ → COOH): benzene thì không.</li>
</ul>
<div class="callout warn"><b>Benzene độc</b>Benzene gây ung thư máu; ngày nay thay bằng toluene làm dung môi. Naphthalene (băng phiến) từng dùng chống gián, mối mọt.</div>`,
        key: ["Benzene: vòng phẳng, 6e π giải toả – tính thơm.", "Dễ thế (Br₂/FeBr₃, HNO₃/H₂SO₄), khó cộng, bền với KMnO₄.", "Nhóm đẩy e: thế dễ hơn, o/p; nhóm hút e: khó hơn, meta.", "Toluene làm mất màu KMnO₄ khi đun nóng."],
        quiz: [
          { q: "Để điều chế bromobenzene từ benzene cần:", o: ["Nước bromine", "Br₂ khan, xúc tác FeBr₃", "HBr", "Br₂, ánh sáng"], a: 1, e: "Phản ứng thế vòng benzene cần Br₂ khan và xúc tác FeBr₃ (hoặc bột Fe)." },
          { q: "Toluene phản ứng với HNO₃ đặc (H₂SO₄ đặc) ưu tiên tạo sản phẩm thế ở vị trí:", o: ["meta", "ortho và para", "Chỉ ortho", "Nhóm CH₃"], a: 1, e: "–CH₃ là nhóm đẩy electron, định hướng ortho/para." },
          { q: "Benzene làm mất màu nước bromine ở điều kiện thường.", tf: false, e: "Vòng thơm bền, không cộng Br₂ ở điều kiện thường (chỉ chiết Br₂ vào lớp benzene)." },
          { q: "Khối lượng nitrobenzene (M = 123) thu được từ 7,8 g benzene với hiệu suất 100% là:", num: 12.3, tol: 0.001, unit: "g", e: "n = 7,8/78 = 0,1 mol ⇒ m = 12,3 g." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 19: DẪN XUẤT HALOGEN – ALCOHOL – PHENOL ===================== */
  Chem.chapter({
    id: "alcohol", part: "p3", order: 19, icon: "🍶", title: "Dẫn xuất halogen – Alcohol – Phenol",
    desc: "Phản ứng thế và tách của dẫn xuất halogen; alcohol đơn chức, đa chức; phenol.",
    lessons: [
      {
        title: "Dẫn xuất halogen", level: "L11", min: 9, tags: "dan xuat halogen phan ung the OH phan ung tach Zaitsev CFC",
        lead: "Freon từng làm lạnh mọi tủ lạnh trên thế giới – cho đến khi người ta phát hiện nó đục thủng tầng ozone.",
        body: `
<h2>1. Khái niệm</h2>
<p>Khi thay thế nguyên tử H trong hydrocarbon bằng nguyên tử halogen ta được <b>dẫn xuất halogen</b>: CH₃Cl, CH₂=CHCl, C₆H₅Br… Liên kết C–X phân cực (C mang δ+) ⇒ dễ bị tấn công.</p>
${w("mol3d", { ids: ["ch3cl", "chcl3", "ccl4", "vinylcl"] })}
<h2>2. Tính chất hoá học</h2>
<div class="eq left"><b>Thế nguyên tử X bằng OH</b> (đun với NaOH loãng):<br>CH₃CH₂Br + NaOH —t°→ CH₃CH₂OH + NaBr<br><b>Tách HX</b> (đun với KOH/ethanol):<br>CH₃–CHBr–CH₂–CH₃ —KOH, C₂H₅OH, t°→ CH₃–CH=CH–CH₃ (chính) + HBr</div>
<div class="callout key"><b>Quy tắc Zaitsev</b>Trong phản ứng tách, nguyên tử H bị tách ưu tiên ở <b>C bậc cao hơn</b> bên cạnh ⇒ tạo alkene <b>nhiều nhóm thế hơn</b> (bền hơn).</div>
<h2>3. Ứng dụng và tác hại</h2>
<ul><li>PVC (từ vinyl chloride), Teflon (từ CF₂=CF₂), thuốc gây mê halothane, dung môi.</li>
<li><b>CFC (freon)</b> phân huỷ ở tầng bình lưu tạo gốc Cl· phá huỷ ozone ⇒ bị cấm theo Nghị định thư Montreal (1987).</li></ul>`,
        key: ["Dẫn xuất halogen: thay H bằng X; liên kết C–X phân cực.", "Thế X bằng OH (NaOH, t°) ⇒ alcohol.", "Tách HX (KOH/ethanol) ⇒ alkene theo Zaitsev.", "CFC phá huỷ tầng ozone."],
        quiz: [
          { q: "Đun CH₃CH₂Cl với dung dịch NaOH loãng thu được:", o: ["CH₂=CH₂", "CH₃CH₂OH", "CH₃CHO", "CH₃COOH"], a: 1, e: "Phản ứng thế Cl bằng OH." },
          { q: "Tách HBr từ 2-bromobutane, sản phẩm chính là:", o: ["But-1-ene", "But-2-ene", "Butane", "Butan-2-ol"], a: 1, e: "Zaitsev: H tách ở C bậc cao hơn (C3) ⇒ but-2-ene." },
          { q: "Các hợp chất CFC bị hạn chế sử dụng vì gây suy giảm tầng ozone.", tf: true, e: "Đúng – theo Nghị định thư Montreal 1987." }
        ]
      },
      {
        title: "Alcohol", level: "L11", min: 14, tags: "alcohol ethanol methanol bac alcohol tach nuoc oxi hoa glycerol Cu(OH)2",
        lead: "Ethanol: dung môi, nhiên liệu, chất sát khuẩn – và là chất gây nghiện phổ biến nhất của loài người.",
        body: `
<h2>1. Khái niệm và phân loại</h2>
<p><b>Alcohol</b>: hợp chất có nhóm <b>–OH gắn với C no</b>. Alcohol no, đơn chức, mạch hở: <b>CₙH₂ₙ₊₁OH</b>.</p>
<ul>
<li><b>Bậc alcohol</b> = bậc của C mang OH: CH₃CH₂OH (bậc I), CH₃CH(OH)CH₃ (bậc II), (CH₃)₃COH (bậc III).</li>
<li>Tên: <i>tên hydrocarbon (bỏ “e”) + vị trí + “ol”</i>: propan-2-ol; ethane-1,2-diol (ethylene glycol); propane-1,2,3-triol (glycerol).</li>
</ul>
${w("mol3d", { ids: ["methanol", "ethanol", "glycol", "glycerol"] })}
<h2>2. Tính chất vật lí</h2>
<p>Có <b>liên kết hydrogen</b> ⇒ nhiệt độ sôi cao hơn hẳn hydrocarbon và ether có phân tử khối tương đương (ethanol 78 °C, dimethyl ether −24 °C); các alcohol nhỏ tan vô hạn trong nước.</p>
<h2>3. Tính chất hoá học</h2>
<div class="eq left">① Với kim loại kiềm: 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂↑<br>② Tách nước: C₂H₅OH —H₂SO₄ đặc, 170 °C→ CH₂=CH₂ + H₂O &nbsp;(theo Zaitsev)<br>&nbsp;&nbsp;&nbsp;&nbsp;2C₂H₅OH —H₂SO₄ đặc, 140 °C→ C₂H₅OC₂H₅ + H₂O<br>③ Oxi hoá bởi CuO, t°: bậc I → aldehyde; bậc II → ketone; bậc III không bị oxi hoá<br>&nbsp;&nbsp;&nbsp;&nbsp;CH₃CH₂OH + CuO → CH₃CHO + Cu + H₂O<br>④ Cháy: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O</div>
<div class="callout key"><b>Nhận biết polyalcohol (có các nhóm OH kề nhau)</b>Glycerol, ethylene glycol hoà tan Cu(OH)₂ ở nhiệt độ thường tạo <b>dung dịch xanh lam</b>. Ethanol không có phản ứng này.</div>
<div class="callout warn"><b>Methanol cực độc</b>Chỉ 10 mL methanol có thể gây mù, 30 mL có thể gây tử vong. Rượu pha methanol (rượu giả) là nguyên nhân nhiều vụ ngộ độc.</div>`,
        key: ["Alcohol: –OH gắn C no; CₙH₂ₙ₊₁OH (no, đơn chức).", "Liên kết hydrogen ⇒ sôi cao, tan tốt trong nước.", "Phản ứng: + Na → H₂; tách nước (170 °C → alkene; 140 °C → ether); oxi hoá (I → aldehyde, II → ketone).", "Polyalcohol có OH kề nhau hoà tan Cu(OH)₂ → xanh lam."],
        quiz: [
          { q: "Alcohol nào là alcohol bậc II?", o: ["CH₃CH₂OH", "CH₃CH(OH)CH₃", "(CH₃)₃COH", "CH₃OH"], a: 1, e: "C mang OH liên kết với 2 nguyên tử C." },
          { q: "Oxi hoá propan-2-ol bằng CuO, đun nóng thu được:", o: ["Propanal", "Acetone", "Propanoic acid", "Propene"], a: 1, e: "Alcohol bậc II bị oxi hoá thành ketone: CH₃COCH₃." },
          { q: "Cho 4,6 g ethanol tác dụng với Na dư. Thể tích H₂ (đkc, L) là:", num: 1.2395, tol: 0.003, unit: "L", e: "n(C₂H₅OH) = 0,1 mol ⇒ n(H₂) = 0,05 mol ⇒ V = 1,2395 L." },
          { q: "Thuốc thử phân biệt ethanol và glycerol là:", o: ["Na", "Cu(OH)₂", "Quỳ tím", "Nước bromine"], a: 1, e: "Glycerol hoà tan Cu(OH)₂ thành dung dịch xanh lam; ethanol không." },
          { q: "Ethanol có nhiệt độ sôi cao hơn dimethyl ether chủ yếu do có liên kết hydrogen giữa các phân tử.", tf: true, e: "Đúng – ether không có H gắn với O nên không tạo liên kết hydrogen giữa các phân tử." }
        ]
      },
      {
        title: "Phenol", level: "L11", min: 10, tags: "phenol tinh acid nuoc bromine 2,4,6-tribromophenol",
        lead: "Phenol (acid carbolic) là chất sát khuẩn đầu tiên trong phẫu thuật – Joseph Lister dùng nó từ năm 1867.",
        body: `
<h2>1. Cấu tạo</h2>
<p><b>Phenol</b>: nhóm –OH gắn <b>trực tiếp</b> vào vòng benzene. Chất đơn giản nhất C₆H₅OH. Lưu ý: C₆H₅CH₂OH (benzyl alcohol) là alcohol thơm, không phải phenol.</p>
${w("mol3d", { ids: ["phenol", "benzene", "aspirin"] })}
<h2>2. Ảnh hưởng qua lại giữa vòng và nhóm OH</h2>
<ul>
<li>Vòng benzene hút electron làm liên kết O–H phân cực hơn ⇒ phenol có <b>tính acid yếu</b> (mạnh hơn alcohol, yếu hơn carbonic acid; không làm đổi màu quỳ):
<div class="eq left">C₆H₅OH + NaOH → C₆H₅ONa + H₂O<br>C₆H₅ONa + CO₂ + H₂O → C₆H₅OH + NaHCO₃</div></li>
<li>Nhóm OH đẩy electron vào vòng ⇒ thế vòng <b>dễ hơn benzene</b>, ở vị trí ortho, para:
<div class="eq left">C₆H₅OH + 3Br₂ → C₆H₂Br₃OH↓ (2,4,6-tribromophenol, trắng) + 3HBr</div></li>
</ul>
<div class="callout key"><b>So sánh</b>Phenol tác dụng với Na, NaOH; ethanol chỉ tác dụng với Na. Phenol làm mất màu nước bromine và tạo kết tủa trắng ngay ở nhiệt độ thường – không cần xúc tác như benzene.</div>
<div class="callout warn"><b>An toàn</b>Phenol độc, gây bỏng da. Ứng dụng: sản xuất nhựa phenol-formaldehyde, thuốc diệt nấm, chất sát trùng, aspirin.</div>`,
        key: ["Phenol: OH gắn trực tiếp vào vòng benzene.", "Tính acid yếu: tác dụng NaOH; yếu hơn H₂CO₃; không đổi màu quỳ.", "Thế vòng dễ: + 3Br₂ → kết tủa trắng 2,4,6-tribromophenol."],
        quiz: [
          { q: "Chất nào là phenol?", o: ["C₆H₅CH₂OH", "C₆H₅OH", "C₆H₁₁OH", "CH₃OH"], a: 1, e: "Chỉ C₆H₅OH có OH gắn trực tiếp vào vòng benzene." },
          { q: "Phenol tác dụng được với chất nào mà ethanol không tác dụng?", o: ["Na", "NaOH", "O₂", "HCl"], a: 1, e: "Phenol có tính acid nên tác dụng với NaOH." },
          { q: "Cho phenol dư tác dụng với 0,3 mol Br₂. Khối lượng kết tủa 2,4,6-tribromophenol (M = 331) thu được là:", num: 33.1, tol: 0.002, unit: "g", e: "3 Br₂ cho 1 kết tủa ⇒ n = 0,1 mol ⇒ 33,1 g." },
          { q: "Dung dịch phenol làm quỳ tím hoá đỏ.", tf: false, e: "Phenol là acid rất yếu (pKa ≈ 10), không đủ làm đổi màu quỳ tím." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 20: CARBONYL & CARBOXYLIC ACID ===================== */
  Chem.chapter({
    id: "carbonyl", part: "p3", order: 20, icon: "🍋", title: "Hợp chất carbonyl & carboxylic acid",
    desc: "Aldehyde, ketone và carboxylic acid: tráng bạc, phản ứng iodoform, tính acid và phản ứng ester hoá.",
    lessons: [
      {
        title: "Aldehyde & ketone", level: "L11", min: 12, tags: "aldehyde ketone trang bac Tollens Cu(OH)2 iodoform formaldehyde acetone",
        lead: "Mùi quế, mùi vani, mùi hạnh nhân – đều là aldehyde. Còn acetone là thứ bạn dùng để chùi sơn móng tay.",
        body: `
<h2>1. Cấu tạo</h2>
<p>Nhóm <b>carbonyl</b> &gt;C=O. <b>Aldehyde</b>: –CHO gắn với gốc hydrocarbon hoặc H (HCHO, CH₃CHO). <b>Ketone</b>: &gt;C=O gắn với hai gốc hydrocarbon (CH₃COCH₃).</p>
${w("mol3d", { ids: ["hcho", "ch3cho", "acetone"] })}
<p>Tên: aldehyde – <i>tên hydrocarbon + “al”</i>: methanal (HCHO), ethanal (CH₃CHO). Ketone – <i>“one”</i>: propan-2-one (acetone).</p>
<h2>2. Tính chất hoá học</h2>
<div class="eq left">① Khử bằng H₂ (Ni, t°): aldehyde → alcohol bậc I; ketone → alcohol bậc II<br>&nbsp;&nbsp;&nbsp;&nbsp;CH₃CHO + H₂ → CH₃CH₂OH<br>② Aldehyde bị oxi hoá (ketone thì không):<br>&nbsp;&nbsp;&nbsp;&nbsp;<b>Tráng bạc (thuốc thử Tollens)</b>: RCHO + 2[Ag(NH₃)₂]OH → RCOONH₄ + 2Ag↓ + 3NH₃ + H₂O<br>&nbsp;&nbsp;&nbsp;&nbsp;<b>Với Cu(OH)₂/NaOH, t°</b>: RCHO + 2Cu(OH)₂ + NaOH → RCOONa + Cu₂O↓ (đỏ gạch) + 3H₂O<br>③ Phản ứng iodoform: hợp chất có nhóm CH₃CO– + I₂/NaOH → CHI₃↓ (vàng)</div>
<div class="callout tip"><b>Trường hợp đặc biệt: HCHO</b>Methanal có 2 nguyên tử H gắn với C=O nên 1 mol HCHO tráng bạc tạo <b>4 mol Ag</b>.</div>
<div class="callout warn"><b>Formalin</b>Dung dịch 37–40% HCHO dùng ngâm mẫu sinh vật, sản xuất nhựa. Formaldehyde độc, gây ung thư – tuyệt đối không dùng để bảo quản thực phẩm.</div>`,
        key: ["Aldehyde –CHO; ketone >C=O giữa hai gốc.", "Khử bằng H₂: aldehyde → alcohol bậc I; ketone → bậc II.", "Aldehyde tráng bạc, khử Cu(OH)₂ → Cu₂O đỏ gạch; ketone không.", "HCHO → 4Ag; CH₃CO– cho phản ứng iodoform (CHI₃ vàng)."],
        quiz: [
          { q: "Chất nào có phản ứng tráng bạc?", o: ["Acetone", "Ethanol", "Acetaldehyde", "Acetic acid"], a: 2, e: "CH₃CHO có nhóm –CHO bị oxi hoá bởi thuốc thử Tollens." },
          { q: "Cho 0,1 mol CH₃CHO tráng bạc hoàn toàn. Khối lượng Ag (g) thu được là:", num: 21.6, tol: 0.001, unit: "g", e: "1 CHO → 2Ag ⇒ 0,2 mol × 108 = 21,6 g." },
          { q: "0,05 mol HCHO tráng bạc hoàn toàn tạo bao nhiêu mol Ag?", num: 0.2, tol: 0.001, unit: "mol", e: "HCHO → 4Ag ⇒ 0,2 mol." },
          { q: "Khử acetone bằng H₂ (Ni, t°) thu được:", o: ["Propan-1-ol", "Propan-2-ol", "Propanal", "Propene"], a: 1, e: "Ketone bị khử thành alcohol bậc II." },
          { q: "Ketone bị oxi hoá bởi thuốc thử Tollens.", tf: false, e: "Ketone không có H gắn với C=O nên không tráng bạc." }
        ]
      },
      {
        title: "Carboxylic acid & phản ứng ester hoá", level: "L11", min: 12, tags: "carboxylic acid acetic acid tinh acid ester hoa giam an",
        lead: "Vị chua của giấm, của kiến cắn, của bơ ôi – đều từ carboxylic acid.",
        body: `
<h2>1. Cấu tạo và danh pháp</h2>
<p>Nhóm <b>carboxyl –COOH</b>. Acid no, đơn chức, mạch hở: <b>CₙH₂ₙ₊₁COOH</b> (n ≥ 0). Tên: <i>tên hydrocarbon + “oic acid”</i>.</p>
<table><tr><th>Công thức</th><th>Tên IUPAC</th><th>Tên thường</th><th>Nguồn</th></tr>
<tr><td>HCOOH</td><td>methanoic acid</td><td>formic acid</td><td>Nọc kiến</td></tr>
<tr><td>CH₃COOH</td><td>ethanoic acid</td><td>acetic acid</td><td>Giấm (2–5%)</td></tr>
<tr><td>C₂H₅COOH</td><td>propanoic acid</td><td>propionic acid</td><td>Chất bảo quản</td></tr>
<tr><td>C₃H₇COOH</td><td>butanoic acid</td><td>butyric acid</td><td>Bơ ôi</td></tr></table>
${w("mol3d", { ids: ["hcooh", "ch3cooh", "aspirin"] })}
<h2>2. Tính chất</h2>
<ul>
<li><b>Nhiệt độ sôi cao</b> (cao hơn alcohol cùng M) do tạo liên kết hydrogen bền, tồn tại dạng dimer.</li>
<li><b>Tính acid yếu</b> (mạnh hơn H₂CO₃, phenol): làm quỳ hoá đỏ; tác dụng với kim loại trước H, base, oxide base, muối carbonate:
<div class="eq left">2CH₃COOH + Na₂CO₃ → 2CH₃COONa + CO₂↑ + H₂O</div></li>
<li><b>Phản ứng ester hoá</b> (thuận nghịch, xúc tác H₂SO₄ đặc, đun nóng):
<div class="eq">CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O</div></li>
</ul>
<div class="callout tip"><b>Tăng hiệu suất ester hoá</b>Theo Le Chatelier: dùng dư một chất đầu (thường alcohol), H₂SO₄ đặc hút nước, chưng cất tách ester ra khỏi hỗn hợp.</div>
<div class="ex"><b>Ví dụ:</b> Phản ứng ester hoá giữa 1 mol CH₃COOH và 1 mol C₂H₅OH có K<sub>C</sub> = 4. Tính hiệu suất tại cân bằng.
<details><summary>Xem lời giải</summary><div>x² / (1 − x)² = 4 ⇒ x / (1 − x) = 2 ⇒ x = 2/3 ⇒ H ≈ <b>66,7%</b>.</div></details></div>`,
        key: ["Carboxylic acid –COOH; no đơn chức CₙH₂ₙ₊₁COOH.", "Sôi cao nhờ liên kết hydrogen (dimer).", "Acid yếu nhưng mạnh hơn H₂CO₃: đẩy CO₂ khỏi carbonate.", "Ester hoá thuận nghịch, xúc tác H₂SO₄ đặc."],
        quiz: [
          { q: "Chất có nhiệt độ sôi cao nhất trong các chất sau (M xấp xỉ nhau):", o: ["C₃H₈", "CH₃CHO", "C₂H₅OH", "HCOOH"], a: 3, e: "Carboxylic acid có liên kết hydrogen bền nhất (dimer)." },
          { q: "Cho 6 g CH₃COOH tác dụng với NaHCO₃ dư. Thể tích CO₂ (đkc, L) là:", num: 2.479, tol: 0.003, unit: "L", e: "n(CH₃COOH) = 0,1 mol = n(CO₂) ⇒ V = 2,479 L." },
          { q: "Đun 6 g CH₃COOH với C₂H₅OH dư (H₂SO₄ đặc) thu được 5,28 g ethyl acetate (M = 88). Hiệu suất phản ứng là:", num: 60, tol: 0.002, unit: "%", e: "Lí thuyết 0,1 mol × 88 = 8,8 g ⇒ H = 5,28/8,8 × 100% = 60%." },
          { q: "Phản ứng ester hoá là phản ứng một chiều.", tf: false, e: "Ester hoá là phản ứng thuận nghịch (⇌)." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 21: ESTER – LIPID – CARBOHYDRATE ===================== */
  Chem.chapter({
    id: "ester", part: "p3", order: 21, icon: "🧈", title: "Ester – Lipid – Carbohydrate",
    desc: "Ester, chất béo, xà phòng và chất giặt rửa; glucose, fructose, saccharose, tinh bột, cellulose.",
    lessons: [
      {
        title: "Ester, chất béo & xà phòng", level: "L12", min: 13, tags: "ester chat beo lipid xa phong hoa chat giat rua thuy phan",
        lead: "Mùi chuối chín là isoamyl acetate; mùi dứa là ethyl butanoate. Còn chất béo trong bơ, mỡ – cũng là ester.",
        body: `
<h2>1. Ester</h2>
<p>Thay nhóm –OH của carboxylic acid bằng nhóm –OR' ta được <b>ester</b> RCOOR'. Ester no, đơn chức, mạch hở: <b>CₙH₂ₙO₂</b> (n ≥ 2).</p>
<p>Tên = <i>tên gốc R' + tên gốc acid (đuôi “ate”)</i>: HCOOCH₃ methyl formate; CH₃COOC₂H₅ ethyl acetate; CH₃COOCH=CH₂ vinyl acetate.</p>
${w("mol3d", { ids: ["ethylacetate", "glycerol", "aspirin"] })}
<h2>2. Phản ứng thuỷ phân</h2>
<div class="eq left">Trong acid (thuận nghịch): CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH<br>Trong base – <b>xà phòng hoá</b> (một chiều): CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH</div>
<h2>3. Chất béo (lipid)</h2>
<p><b>Chất béo</b> là <b>triester của glycerol với acid béo</b> (acid đơn chức, mạch dài, không nhánh, số C chẵn):</p>
<ul><li>No: palmitic acid C₁₅H₃₁COOH, stearic acid C₁₇H₃₅COOH ⇒ chất béo rắn (mỡ động vật).</li>
<li>Không no: oleic acid C₁₇H₃₃COOH, linoleic acid C₁₇H₃₁COOH ⇒ chất béo lỏng (dầu thực vật).</li></ul>
<div class="eq left">(C₁₇H₃₅COO)₃C₃H₅ + 3NaOH → 3C₁₇H₃₅COONa (xà phòng) + C₃H₅(OH)₃ (glycerol)<br>(C₁₇H₃₃COO)₃C₃H₅ + 3H₂ —Ni→ (C₁₇H₃₅COO)₃C₃H₅ &nbsp;(hydrogen hoá dầu → bơ thực vật)</div>
<h2>4. Xà phòng và chất giặt rửa</h2>
<p>Phân tử có <b>đầu ưa nước</b> (–COO⁻Na⁺) và <b>đuôi kị nước</b> (gốc hydrocarbon dài). Đuôi “chui” vào vết dầu mỡ, đầu hướng ra nước ⇒ tạo micelle kéo dầu mỡ vào nước.</p>
<div class="callout tip"><b>Vì sao giặt bằng nước cứng kém sạch?</b>Ca²⁺, Mg²⁺ tạo muối (C₁₇H₃₅COO)₂Ca kết tủa với xà phòng. Chất giặt rửa tổng hợp (sodium alkylbenzenesulfonate) không bị kết tủa nên vẫn dùng được với nước cứng.</div>`,
        key: ["Ester RCOOR'; no đơn chức CₙH₂ₙO₂; tên = gốc R' + gốc acid “ate”.", "Thuỷ phân trong acid: thuận nghịch; trong base (xà phòng hoá): một chiều.", "Chất béo = triester của glycerol và acid béo; dầu (không no) + H₂ → mỡ rắn.", "Xà phòng: đầu ưa nước + đuôi kị nước; kém hiệu quả trong nước cứng."],
        quiz: [
          { q: "Tên của CH₃COOCH₃ là:", o: ["Ethyl formate", "Methyl acetate", "Methyl formate", "Ethyl acetate"], a: 1, e: "Gốc R' = methyl, gốc acid = acetate." },
          { q: "Xà phòng hoá hoàn toàn 8,9 g tristearin (M = 890) cần bao nhiêu mol NaOH?", num: 0.03, tol: 0.001, unit: "mol", e: "n(chất béo) = 0,01 mol, mỗi phân tử có 3 nhóm ester ⇒ 0,03 mol NaOH." },
          { q: "Theo câu trên, khối lượng glycerol (M = 92) thu được là:", num: 0.92, tol: 0.001, unit: "g", e: "n(glycerol) = n(chất béo) = 0,01 mol ⇒ 0,92 g." },
          { q: "Dầu thực vật ở thể lỏng vì chứa chủ yếu gốc acid béo không no.", tf: true, e: "Đúng – liên kết đôi cis làm mạch gấp khúc, các phân tử khó xếp chặt." },
          { q: "Thuỷ phân ester trong môi trường base là phản ứng thuận nghịch.", tf: false, e: "Xà phòng hoá là phản ứng một chiều (muối carboxylate không phản ứng ngược với alcohol)." }
        ]
      },
      {
        title: "Carbohydrate", level: "L12", min: 14, tags: "carbohydrate glucose fructose saccharose maltose tinh bot cellulose iodine len men",
        lead: "Mỗi năm, thực vật trên Trái Đất tổng hợp khoảng 100 tỉ tấn carbohydrate từ CO₂, nước và ánh sáng Mặt Trời.",
        body: `
<h2>1. Phân loại</h2>
<table><tr><th>Loại</th><th>Đại diện</th><th>Công thức</th></tr>
<tr><td><b>Monosaccharide</b> (không thuỷ phân)</td><td>Glucose, fructose</td><td>C₆H₁₂O₆</td></tr>
<tr><td><b>Disaccharide</b></td><td>Saccharose (đường mía), maltose</td><td>C₁₂H₂₂O₁₁</td></tr>
<tr><td><b>Polysaccharide</b></td><td>Tinh bột, cellulose</td><td>(C₆H₁₀O₅)ₙ</td></tr></table>
<h2>2. Glucose và fructose</h2>
<p>Glucose có 5 nhóm OH và 1 nhóm CHO (dạng mạch hở) – trong dung dịch tồn tại chủ yếu dạng <b>vòng 6 cạnh</b>. Fructose là đồng phân, có nhóm ketone (C=O ở C2). Máu người chứa khoảng 0,1% glucose.</p>
${w("mol3d", { ids: ["glucose"] }, "β-glucose dạng vòng (ghế) – mọi nhóm OH lớn đều ở vị trí xích đạo nên rất bền")}
<div class="eq left">① Tính chất polyalcohol: hoà tan Cu(OH)₂ ở nhiệt độ thường → dung dịch xanh lam<br>② Tính chất aldehyde: tráng bạc; khử Cu(OH)₂/OH⁻, t° → Cu₂O đỏ gạch (fructose cũng có do chuyển hoá thành glucose trong môi trường base)<br>③ Lên men rượu: C₆H₁₂O₆ —enzyme, 30–35 °C→ 2C₂H₅OH + 2CO₂</div>
<div class="callout tip"><b>Phân biệt glucose và fructose</b>Dùng <b>nước bromine</b>: glucose làm mất màu (CHO bị oxi hoá), fructose thì không.</div>
<h2>3. Saccharose</h2>
<p>Tạo bởi một gốc glucose và một gốc fructose. <b>Không tráng bạc</b>, nhưng hoà tan Cu(OH)₂ (nhiều OH kề nhau). Thuỷ phân: C₁₂H₂₂O₁₁ + H₂O —H⁺→ glucose + fructose.</p>
<h2>4. Tinh bột và cellulose</h2>
<ul>
<li><b>Tinh bột</b>: gồm amylose (không nhánh) và amylopectin (phân nhánh) từ các gốc α-glucose. Tác dụng với <b>iodine</b> cho màu <b>xanh tím</b>. Thuỷ phân hoàn toàn → glucose.</li>
<li><b>Cellulose</b>: mạch thẳng các gốc β-glucose, dạng sợi bền (bông ~98% cellulose). Không tan trong nước; tan trong nước Schweizer; nguyên liệu sản xuất giấy, tơ visco, tơ acetate.</li>
</ul>
<div class="callout fun"><b>Vì sao bò ăn được cỏ còn người thì không?</b>Ruột người không có enzyme cắt liên kết β-glycoside của cellulose; vi sinh vật trong dạ cỏ của bò thì có.</div>`,
        key: ["Mono (glucose, fructose C₆H₁₂O₆), di (saccharose, maltose C₁₂H₂₂O₁₁), poly (tinh bột, cellulose).", "Glucose: polyalcohol (Cu(OH)₂ xanh lam) + aldehyde (tráng bạc, Cu₂O); lên men → ethanol.", "Nước bromine phân biệt glucose (mất màu) với fructose.", "Tinh bột + I₂ → xanh tím; cellulose dạng sợi, β-glucose."],
        quiz: [
          { q: "Chất nào <b>không</b> có phản ứng tráng bạc?", o: ["Glucose", "Fructose", "Saccharose", "Maltose"], a: 2, e: "Saccharose không có nhóm CHO tự do (cả hai gốc đều “khoá” ở liên kết glycoside)." },
          { q: "Lên men 180 g glucose (H = 100%), khối lượng ethanol (g) thu được là:", num: 92, tol: 0.001, unit: "g", e: "1 mol glucose → 2 mol C₂H₅OH ⇒ 2 × 46 = 92 g." },
          { q: "Nhỏ dung dịch iodine lên mặt cắt củ khoai lang, thấy màu:", o: ["Đỏ", "Vàng", "Xanh tím", "Không đổi"], a: 2, e: "Tinh bột tạo màu xanh tím với iodine." },
          { q: "Thuốc thử phân biệt glucose và fructose là:", o: ["Cu(OH)₂", "AgNO₃/NH₃", "Nước bromine", "Quỳ tím"], a: 2, e: "Chỉ glucose làm mất màu nước bromine. (Cả hai đều tráng bạc và hoà tan Cu(OH)₂.)" },
          { q: "Thuỷ phân hoàn toàn 16,2 g tinh bột thu được bao nhiêu gam glucose?", num: 18, tol: 0.001, unit: "g", hint: "(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆", e: "Mỗi mắt xích 162 g → 180 g glucose ⇒ 16,2 × 180/162 = 18 g." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 22: HỢP CHẤT CHỨA N & POLYMER ===================== */
  Chem.chapter({
    id: "amine", part: "p3", order: 22, icon: "🧬", title: "Amine – Amino acid – Protein – Polymer",
    desc: "Hợp chất chứa nitrogen của sự sống và các vật liệu polymer trong đời sống hiện đại.",
    lessons: [
      {
        title: "Amine", level: "L12", min: 11, tags: "amine bac amine tinh base aniline methylamine nuoc bromine",
        lead: "Mùi tanh của cá chính là các amine – vì thế vắt chanh khi ăn cá làm hết mùi.",
        body: `
<h2>1. Khái niệm và phân loại</h2>
<p>Thay thế nguyên tử H trong NH₃ bằng gốc hydrocarbon ta được <b>amine</b>. <b>Bậc amine</b> = số gốc hydrocarbon gắn với N:</p>
<div class="eq">CH₃NH₂ (bậc I) &nbsp;&nbsp; (CH₃)₂NH (bậc II) &nbsp;&nbsp; (CH₃)₃N (bậc III) &nbsp;&nbsp; C₆H₅NH₂ aniline (bậc I)</div>
${w("mol3d", { ids: ["nh3", "methylamine", "aniline", "caffeine"] }, "Nguyên tử N còn một cặp electron tự do – nguồn gốc tính base")}
<h2>2. Tính base</h2>
<p>Cặp electron tự do trên N nhận proton H⁺ ⇒ amine có tính base:</p>
<div class="eq left">CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻ &nbsp;(quỳ hoá xanh)<br>C₆H₅NH₂ + HCl → C₆H₅NH₃Cl</div>
<div class="callout key"><b>So sánh tính base</b>(CH₃)₂NH &gt; CH₃NH₂ &gt; NH₃ &gt; C₆H₅NH₂<br>Gốc alkyl đẩy electron làm tăng mật độ e trên N ⇒ base mạnh hơn; vòng benzene hút electron ⇒ aniline là base rất yếu, <b>không làm đổi màu quỳ tím</b>.</div>
<h2>3. Phản ứng của aniline với nước bromine</h2>
<div class="eq">C₆H₅NH₂ + 3Br₂ → C₆H₂Br₃NH₂↓ (trắng) + 3HBr</div>
<p>Giống phenol: nhóm –NH₂ đẩy electron vào vòng, thế ở vị trí 2, 4, 6. Aniline là nguyên liệu sản xuất phẩm nhuộm, thuốc, polymer.</p>`,
        key: ["Bậc amine = số gốc hydrocarbon gắn với N.", "Tính base do cặp e tự do trên N.", "(CH₃)₂NH > CH₃NH₂ > NH₃ > C₆H₅NH₂; aniline không đổi màu quỳ.", "Aniline + 3Br₂ → kết tủa trắng."],
        quiz: [
          { q: "Amine nào là amine bậc II?", o: ["CH₃NH₂", "(CH₃)₂NH", "(CH₃)₃N", "C₆H₅NH₂"], a: 1, e: "N liên kết với 2 gốc methyl." },
          { q: "Chất có tính base mạnh nhất là:", o: ["NH₃", "C₆H₅NH₂", "CH₃NH₂", "(CH₃)₂NH"], a: 3, e: "Hai gốc methyl đẩy electron ⇒ (CH₃)₂NH base mạnh nhất trong dãy." },
          { q: "Dung dịch aniline làm quỳ tím hoá xanh.", tf: false, e: "Aniline là base rất yếu, không đổi màu quỳ." },
          { q: "Cho 9,3 g aniline (M = 93) tác dụng với HCl dư. Khối lượng muối (g) thu được là:", num: 12.95, tol: 0.002, unit: "g", e: "n = 0,1 mol ⇒ m(C₆H₅NH₃Cl) = 0,1 × 129,5 = 12,95 g." }
        ]
      },
      {
        title: "Amino acid, peptide & protein", level: "L12", min: 14, tags: "amino acid luong tinh peptide protein phan ung biuret enzyme dong tu",
        lead: "Chỉ với 20 loại amino acid, sự sống tạo ra hàng chục nghìn loại protein khác nhau trong cơ thể bạn.",
        body: `
<h2>1. Amino acid</h2>
<p>Là hợp chất hữu cơ tạp chức, có đồng thời nhóm <b>amino –NH₂</b> và nhóm <b>carboxyl –COOH</b>. Các α-amino acid (NH₂ gắn ở C cạnh COOH) là đơn vị cấu tạo của protein.</p>
${w("mol3d", { ids: ["glycine", "alanine"] }, "Glycine H₂N–CH₂–COOH và alanine CH₃–CH(NH₂)–COOH")}
<ul>
<li>Tồn tại dạng <b>ion lưỡng cực</b> H₃N⁺–CH₂–COO⁻ ⇒ chất rắn kết tinh, nóng chảy cao, tan tốt trong nước.</li>
<li><b>Lưỡng tính</b>: tác dụng với cả acid (HCl) và base (NaOH).</li>
<li>Trùng ngưng tạo peptide/polyamide.</li>
</ul>
<h2>2. Peptide</h2>
<p><b>Liên kết peptide</b> –CO–NH– hình thành giữa nhóm COOH của amino acid này và NH₂ của amino acid kia (tách nước). Dipeptide có 1 liên kết peptide, tripeptide có 2…</p>
<div class="eq">H₂N–CH₂–CO–NH–CH(CH₃)–COOH &nbsp;(Gly–Ala)</div>
<h2>3. Protein</h2>
<ul>
<li>Polypeptide cao phân tử (hàng chục đến hàng nghìn gốc amino acid). Cấu trúc không gian được giữ nhờ liên kết hydrogen, cầu disulfide…</li>
<li><b>Phản ứng màu biuret</b>: peptide (từ tripeptide trở lên) và protein + Cu(OH)₂/OH⁻ → <b>màu tím</b>.</li>
<li><b>Đông tụ</b> khi đun nóng hoặc gặp acid, base, muối kim loại nặng (luộc trứng, nấu canh cua, làm phô mai).</li>
<li>Thuỷ phân (acid, base hoặc enzyme) → các α-amino acid.</li>
</ul>
<div class="callout fun"><b>Enzyme</b>Hầu hết enzyme là protein, xúc tác cực kì chọn lọc và hiệu quả. Đun nóng làm enzyme mất hoạt tính – vì thế sốt cao trên 41 °C rất nguy hiểm.</div>`,
        key: ["Amino acid: có –NH₂ và –COOH; tồn tại dạng ion lưỡng cực; lưỡng tính.", "Liên kết peptide –CO–NH–; dipeptide có 1 liên kết.", "Protein: phản ứng biuret (màu tím), đông tụ khi đun nóng/acid/base.", "Enzyme: protein xúc tác chọn lọc."],
        quiz: [
          { q: "Số dipeptide tối đa tạo từ glycine và alanine (có thể lặp lại) là:", num: 4, tol: 0, e: "Gly–Gly, Ala–Ala, Gly–Ala, Ala–Gly." },
          { q: "Cho 7,5 g glycine (M = 75) tác dụng vừa đủ với NaOH. Số mol NaOH cần dùng là:", num: 0.1, tol: 0.001, unit: "mol", e: "Glycine có 1 nhóm COOH ⇒ n(NaOH) = n(Gly) = 0,1 mol." },
          { q: "Chất nào cho phản ứng màu biuret?", o: ["Glycine", "Gly–Ala", "Gly–Ala–Gly", "Glucose"], a: 2, e: "Cần từ 2 liên kết peptide trở lên (tripeptide)." },
          { q: "Khi đun nóng, lòng trắng trứng bị đông tụ.", tf: true, e: "Đúng – protein bị biến tính, cấu trúc không gian bị phá vỡ." },
          { q: "Amino acid ở điều kiện thường là chất lỏng, dễ bay hơi.", tf: false, e: "Do tồn tại dạng ion lưỡng cực, amino acid là chất rắn kết tinh, nóng chảy cao." }
        ]
      },
      {
        title: "Polymer & vật liệu polymer", level: "L12", min: 13, tags: "polymer trung hop trung ngung chat deo to cao su PE PVC nylon composite",
        lead: "Thế kỉ XX đôi khi được gọi là “thời đại nhựa” – polymer có mặt từ chai nước đến áo chống đạn.",
        body: `
<h2>1. Khái niệm</h2>
<p><b>Polymer</b> là hợp chất có phân tử khối rất lớn, do nhiều đơn vị nhỏ (<b>mắt xích</b>) liên kết với nhau. Số mắt xích n gọi là <b>hệ số polymer hoá</b>. Chất đầu gọi là <b>monomer</b>.</p>
<h2>2. Điều chế</h2>
<ul>
<li><b>Trùng hợp</b>: nhiều monomer có liên kết bội (hoặc vòng kém bền) kết hợp thành polymer, không tách phân tử nhỏ:
<div class="eq left">nCH₂=CH₂ → (–CH₂–CH₂–)ₙ PE &nbsp;&nbsp; nCH₂=CHCl → (–CH₂–CHCl–)ₙ PVC</div></li>
<li><b>Trùng ngưng</b>: monomer có ít nhất 2 nhóm chức phản ứng, tạo polymer và <b>giải phóng phân tử nhỏ</b> (H₂O):
<div class="eq left">nH₂N[CH₂]₆NH₂ + nHOOC[CH₂]₄COOH → nylon-6,6 + 2nH₂O</div></li>
</ul>
${w("mol3d", { ids: ["c2h4", "vinylcl", "glycol"] }, "Monomer: ethylene (→ PE), vinyl chloride (→ PVC), ethylene glycol (→ PET cùng terephthalic acid)")}
<h2>3. Vật liệu polymer</h2>
<table><tr><th>Loại</th><th>Ví dụ</th></tr>
<tr><td><b>Chất dẻo</b></td><td>PE (túi nilon), PVC (ống nước), PS (hộp xốp), PMMA (thuỷ tinh hữu cơ), Teflon (chảo chống dính), nhựa phenol-formaldehyde</td></tr>
<tr><td><b>Tơ</b></td><td>Thiên nhiên: bông, tơ tằm, len. Bán tổng hợp: tơ visco, tơ acetate. Tổng hợp: nylon-6,6, capron, nitron (olon), lavsan (PET)</td></tr>
<tr><td><b>Cao su</b></td><td>Cao su thiên nhiên (polyisoprene), cao su buna, buna-S, buna-N; lưu hoá bằng sulfur để tăng độ bền, đàn hồi</td></tr>
<tr><td><b>Keo dán & composite</b></td><td>Keo epoxy; vật liệu composite (polymer + sợi thuỷ tinh/carbon) cho máy bay, vợt tennis</td></tr></table>
<div class="callout warn"><b>Vấn đề rác thải nhựa</b>Nhựa PE, PET phân huỷ hàng trăm năm, vỡ thành vi nhựa đi vào chuỗi thức ăn. Giải pháp: giảm dùng, tái chế, polymer phân huỷ sinh học (PLA).</div>`,
        key: ["Polymer: nhiều mắt xích; n = hệ số polymer hoá.", "Trùng hợp: monomer có liên kết bội, không tách phân tử nhỏ (PE, PVC).", "Trùng ngưng: monomer ≥ 2 nhóm chức, tách H₂O (nylon-6,6, PET).", "Vật liệu: chất dẻo, tơ, cao su, keo dán, composite."],
        quiz: [
          { q: "Polymer nào được điều chế bằng phản ứng trùng ngưng?", o: ["PE", "PVC", "Nylon-6,6", "Polystyrene"], a: 2, e: "Nylon-6,6 tạo từ hexamethylenediamine và adipic acid, tách nước." },
          { q: "Một mẫu PE có phân tử khối trung bình 28 000. Hệ số polymer hoá là:", num: 1000, tol: 0, e: "n = 28 000 / 28 = 1000." },
          { q: "Tơ tằm thuộc loại:", o: ["Tơ tổng hợp", "Tơ bán tổng hợp", "Tơ thiên nhiên", "Chất dẻo"], a: 2, e: "Tơ tằm là protein thiên nhiên." },
          { q: "Lưu hoá cao su giúp cao su bền và đàn hồi hơn.", tf: true, e: "Đúng – cầu nối disulfide –S–S– liên kết các mạch polyisoprene thành mạng lưới." }
        ]
      }
    ]
  });
})();
