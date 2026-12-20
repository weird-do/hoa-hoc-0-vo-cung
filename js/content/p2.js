/* PHẦN II: Oxi hoá – khử, năng lượng, tốc độ, cân bằng, chất khí, phi kim, điện hoá, kim loại */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== CHƯƠNG 9: OXI HOÁ – KHỬ ===================== */
  Chem.chapter({
    id: "oxihoa", icon: "🔥", title: "Phản ứng oxi hoá – khử",
    desc: "Số oxi hoá, chất oxi hoá – chất khử, cân bằng phương trình bằng phương pháp thăng bằng electron.",
    lessons: [
      {
        title: "Số oxi hoá", level: "PT", min: 10, tags: "so oxi hoa quy tac xac dinh",
        lead: "Số oxi hoá là “sổ kế toán electron”: nó cho biết nguyên tử đã (giả định) cho hay nhận bao nhiêu electron.",
        body: `
<h2>1. Khái niệm</h2>
<p><b>Số oxi hoá</b> của một nguyên tử trong phân tử là <b>điện tích của nguyên tử đó</b> nếu giả định rằng tất cả các liên kết đều là liên kết ion (cặp electron chung thuộc hẳn về nguyên tử có độ âm điện lớn hơn). Kí hiệu đặt phía trên nguyên tố, dấu trước số: <sup>+1</sup>Na, <sup>−2</sup>O.</p>
<h2>2. Quy tắc xác định</h2>
<ol>
<li>Số oxi hoá của nguyên tử trong <b>đơn chất</b> bằng 0: Na, Fe, H₂, O₂, Cl₂.</li>
<li>Trong hợp chất: <b>H thường là +1</b> (trừ hydride kim loại như NaH: −1); <b>O thường là −2</b> (trừ H₂O₂: −1; OF₂: +2).</li>
<li>Kim loại kiềm luôn +1; kiềm thổ luôn +2; Al luôn +3; F luôn −1.</li>
<li><b>Tổng số oxi hoá</b> các nguyên tử trong phân tử bằng 0; trong ion bằng điện tích ion.</li>
</ol>
<div class="ex"><b>Ví dụ:</b> Xác định số oxi hoá của Mn trong KMnO₄, S trong H₂SO₄ và Cr trong Cr₂O₇²⁻.
<details><summary>Xem lời giải</summary><div>KMnO₄: (+1) + x + 4(−2) = 0 ⇒ x = <b>+7</b>.<br>H₂SO₄: 2(+1) + x + 4(−2) = 0 ⇒ x = <b>+6</b>.<br>Cr₂O₇²⁻: 2x + 7(−2) = −2 ⇒ x = <b>+6</b>.</div></details></div>
<h2>3. Một nguyên tố – nhiều số oxi hoá</h2>
<table><tr><th>Nguyên tố</th><th>Các số oxi hoá thường gặp</th></tr>
<tr><td>N</td><td>−3 (NH₃), 0 (N₂), +1 (N₂O), +2 (NO), +4 (NO₂), +5 (HNO₃)</td></tr>
<tr><td>S</td><td>−2 (H₂S), 0 (S), +4 (SO₂), +6 (H₂SO₄)</td></tr>
<tr><td>Cl</td><td>−1 (HCl), 0 (Cl₂), +1 (HClO), +5 (KClO₃), +7 (HClO₄)</td></tr>
<tr><td>Fe</td><td>0, +2 (FeO), +3 (Fe₂O₃), +8/3 (trung bình trong Fe₃O₄)</td></tr></table>
<div class="callout tip"><b>Số oxi hoá ≠ hoá trị</b>Hoá trị là số liên kết, luôn dương và nguyên. Số oxi hoá có dấu, có thể bằng 0 hoặc là phân số trung bình (Fe₃O₄: +8/3).</div>
${w("mol3d", { ids: ["h2o2", "h2so4", "hno3", "so2"] }, "Trong H₂O₂, mỗi O chỉ liên kết với một H và một O khác ⇒ số oxi hoá −1")}`,
        key: ["Đơn chất: số oxi hoá = 0.", "H thường +1, O thường −2; kim loại kiềm +1, kiềm thổ +2, Al +3, F −1.", "Tổng số oxi hoá = 0 (phân tử) hoặc = điện tích (ion)."],
        quiz: [
          { q: "Số oxi hoá của N trong HNO₃ là:", num: 5, tol: 0, e: "(+1) + x + 3(−2) = 0 ⇒ x = +5." },
          { q: "Số oxi hoá của S trong SO₄²⁻ là:", num: 6, tol: 0, e: "x + 4(−2) = −2 ⇒ x = +6." },
          { q: "Trong H₂O₂, số oxi hoá của oxygen là:", o: ["−2", "−1", "0", "+1"], a: 1, e: "Peroxide: 2(+1) + 2x = 0 ⇒ x = −1." },
          { q: "Số oxi hoá của N trong ion NH₄⁺ là:", num: -3, tol: 0, e: "x + 4(+1) = +1 ⇒ x = −3." },
          { q: "Số oxi hoá của nguyên tử Cl trong phân tử Cl₂ là −1.", tf: false, e: "Cl₂ là đơn chất ⇒ số oxi hoá bằng 0." }
        ]
      },
      {
        title: "Chất oxi hoá, chất khử & cân bằng electron", level: "PT", min: 14, tags: "chat oxi hoa chat khu qua trinh oxi hoa khu thang bang electron",
        lead: "Mỗi khi có ai đó cho electron, phải có người nhận. Oxi hoá và khử luôn đi cùng nhau.",
        body: `
<h2>1. Các khái niệm</h2>
<div class="callout key"><b>Nhớ nhanh: “Khử cho – O nhận”</b>
<b>Chất khử</b> = chất <b>nhường electron</b> (số oxi hoá <b>tăng</b>) – nó bị oxi hoá.<br>
<b>Chất oxi hoá</b> = chất <b>nhận electron</b> (số oxi hoá <b>giảm</b>) – nó bị khử.</div>
<ul>
<li><b>Quá trình oxi hoá</b>: quá trình nhường electron. Fe → Fe²⁺ + 2e</li>
<li><b>Quá trình khử</b>: quá trình nhận electron. Cu²⁺ + 2e → Cu</li>
<li><b>Phản ứng oxi hoá – khử</b>: có sự chuyển electron, tức là có sự <b>thay đổi số oxi hoá</b> của ít nhất một nguyên tố.</li>
</ul>
<div class="eq"><sup>0</sup>Fe + <sup>+2</sup>CuSO₄ → <sup>+2</sup>FeSO₄ + <sup>0</sup>Cu &nbsp;&nbsp; Fe: chất khử; Cu²⁺: chất oxi hoá</div>
<h2>2. Cân bằng bằng phương pháp thăng bằng electron</h2>
<p>Nguyên tắc: <b>tổng số electron chất khử nhường = tổng số electron chất oxi hoá nhận</b>.</p>
<ol>
<li>Xác định số oxi hoá, tìm chất oxi hoá và chất khử.</li>
<li>Viết quá trình oxi hoá và quá trình khử.</li>
<li>Tìm hệ số sao cho số e nhường = số e nhận (bội chung nhỏ nhất).</li>
<li>Đặt hệ số vào phương trình, cân bằng các nguyên tố còn lại (thường H và O sau cùng).</li>
</ol>
<div class="ex"><b>Ví dụ:</b> Cân bằng: Cu + HNO₃ (loãng) → Cu(NO₃)₂ + NO + H₂O
<details><summary>Xem lời giải</summary><div>
Cu⁰ → Cu⁺² + 2e &nbsp;| × 3<br>
N⁺⁵ + 3e → N⁺² &nbsp;| × 2<br>
⇒ 3Cu + 2HNO₃(bị khử) … ; cần thêm 6 NO₃⁻ tạo muối ⇒ tổng 8HNO₃.<br>
<b>3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O</b>. Lưu ý: HNO₃ vừa là chất oxi hoá (2 phân tử) vừa là môi trường (6 phân tử).</div></details></div>
<p>Kiểm tra kết quả bằng công cụ cân bằng (thuật toán đại số – độc lập với phương pháp electron):</p>
${w("balancer", { eq: "KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O", examples: ["Cu + HNO3 -> Cu(NO3)2 + NO + H2O", "Cu + HNO3 -> Cu(NO3)2 + NO2 + H2O", "Fe3O4 + HNO3 -> Fe(NO3)3 + NO + H2O", "Al + HNO3 -> Al(NO3)3 + N2O + H2O", "MnO2 + HCl -> MnCl2 + Cl2 + H2O", "K2Cr2O7 + HCl -> KCl + CrCl3 + Cl2 + H2O", "MnO4^- + Fe^2+ + H^+ -> Mn^2+ + Fe^3+ + H2O"] })}
<h2>3. Oxi hoá – khử quanh ta</h2>
<ul>
<li><b>Hô hấp & quang hợp</b>: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (và ngược lại nhờ ánh sáng).</li>
<li><b>Luyện kim</b>: Fe₂O₃ + 3CO → 2Fe + 3CO₂.</li>
<li><b>Pin, acquy</b>: năng lượng của phản ứng oxi hoá – khử chuyển thành điện năng.</li>
<li><b>Ăn mòn kim loại</b>: sắt bị oxi hoá thành gỉ.</li>
</ul>`,
        key: ["Chất khử nhường e (số oxi hoá tăng); chất oxi hoá nhận e (số oxi hoá giảm).", "Phản ứng oxi hoá – khử: có thay đổi số oxi hoá.", "Thăng bằng electron: Σe nhường = Σe nhận.", "Một chất có thể vừa là chất oxi hoá vừa là môi trường (HNO₃, HCl)."],
        quiz: [
          { q: "Trong phản ứng Zn + CuSO₄ → ZnSO₄ + Cu, chất khử là:", o: ["Zn", "CuSO₄", "ZnSO₄", "Cu"], a: 0, e: "Zn⁰ → Zn⁺² + 2e: Zn nhường electron ⇒ chất khử." },
          { q: "Phản ứng nào <b>không</b> phải phản ứng oxi hoá – khử?", o: ["2Na + Cl₂ → 2NaCl", "CaCO₃ → CaO + CO₂", "Fe + 2HCl → FeCl₂ + H₂", "2H₂ + O₂ → 2H₂O"], a: 1, e: "Trong CaCO₃ → CaO + CO₂, số oxi hoá của Ca (+2), C (+4), O (−2) đều không đổi." },
          { q: "Trong phản ứng 4HCl + MnO₂ → MnCl₂ + Cl₂ + 2H₂O, số phân tử HCl đóng vai trò chất khử là:", num: 2, tol: 0, e: "Chỉ 2 Cl⁻ bị oxi hoá thành Cl₂; 2 Cl⁻ còn lại đi vào MnCl₂ (vai trò môi trường)." },
          { q: "Hệ số của HNO₃ trong phương trình cân bằng: Al + HNO₃ → Al(NO₃)₃ + NO + H₂O là:", num: 4, tol: 0, hint: "Al → Al³⁺ + 3e; N⁺⁵ + 3e → N⁺²", e: "Al + 4HNO₃ → Al(NO₃)₃ + NO + 2H₂O." },
          { q: "Chất oxi hoá là chất có số oxi hoá tăng sau phản ứng.", tf: false, e: "Sai. Chất oxi hoá nhận e nên số oxi hoá giảm." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 10: NĂNG LƯỢNG ===================== */
  Chem.chapter({
    id: "nangluong", icon: "🌡️", title: "Năng lượng hoá học",
    desc: "Phản ứng toả nhiệt và thu nhiệt, enthalpy, tính biến thiên enthalpy từ năng lượng liên kết và enthalpy tạo thành.",
    lessons: [
      {
        title: "Phản ứng toả nhiệt, thu nhiệt & enthalpy", level: "PT", min: 11, tags: "toa nhiet thu nhiet enthalpy delta H dieu kien chuan gian do nang luong",
        lead: "Gas cháy làm sôi nước, túi chườm lạnh tự mát lại khi bóp – hoá học luôn đi kèm với năng lượng.",
        body: `
<h2>1. Toả nhiệt và thu nhiệt</h2>
<ul>
<li><b>Phản ứng toả nhiệt</b>: giải phóng năng lượng (nhiệt) ra môi trường. Ví dụ: đốt cháy nhiên liệu, phản ứng trung hoà, vôi sống tác dụng với nước.</li>
<li><b>Phản ứng thu nhiệt</b>: nhận năng lượng từ môi trường. Ví dụ: nhiệt phân đá vôi, quang hợp, hoà tan NH₄NO₃ vào nước (túi chườm lạnh).</li>
</ul>
<h2>2. Biến thiên enthalpy</h2>
<p><b>Biến thiên enthalpy</b> (nhiệt phản ứng) Δ<sub>r</sub>H là nhiệt lượng toả ra hay thu vào của phản ứng ở áp suất không đổi. Ở <b>điều kiện chuẩn</b> (1 bar, chất tan 1 M, thường chọn 25 °C = 298 K) kí hiệu Δ<sub>r</sub>H°<sub>298</sub>.</p>
<div class="callout key"><b>Dấu của ΔH</b>Δ<sub>r</sub>H &lt; 0: phản ứng <b>toả nhiệt</b> (hệ mất năng lượng).<br>Δ<sub>r</sub>H &gt; 0: phản ứng <b>thu nhiệt</b> (hệ nhận năng lượng).</div>
<div class="eq left">CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l) &nbsp;&nbsp; Δ<sub>r</sub>H°<sub>298</sub> = −890,3 kJ<br>CaCO₃(s) → CaO(s) + CO₂(g) &nbsp;&nbsp; Δ<sub>r</sub>H°<sub>298</sub> = +178,3 kJ</div>
<p>Phương trình nhiệt hoá học phải ghi rõ <b>trạng thái</b> các chất (s, l, g, aq) vì nhiệt phản ứng phụ thuộc vào trạng thái.</p>
<h2>3. Giản đồ năng lượng</h2>
<p>Kéo các thanh trượt để thay đổi ΔH và năng lượng hoạt hoá; bật xúc tác để xem xúc tác làm giảm E<sub>a</sub> nhưng <b>không đổi ΔH</b>:</p>
${w("energy", { dH: -90, Ea: 75 })}
<div class="callout tip"><b>Quy tắc tỉ lệ</b>Nếu nhân hệ số phương trình với k thì ΔH cũng nhân với k. Đảo chiều phản ứng thì ΔH đổi dấu.</div>`,
        key: ["Toả nhiệt: ΔH < 0; thu nhiệt: ΔH > 0.", "Điều kiện chuẩn: 1 bar, 1 M, thường 298 K.", "Ghi trạng thái chất trong phương trình nhiệt hoá học.", "Nhân hệ số với k ⇒ ΔH × k; đảo chiều ⇒ đổi dấu ΔH."],
        quiz: [
          { q: "Phản ứng nào là phản ứng thu nhiệt?", o: ["Đốt cháy than", "Nhiệt phân CaCO₃", "CaO + H₂O", "Trung hoà HCl bằng NaOH"], a: 1, e: "Muốn phân huỷ CaCO₃ phải nung liên tục ⇒ thu nhiệt (ΔH = +178,3 kJ)." },
          { q: "Biết 2H₂(g) + O₂(g) → 2H₂O(l) có ΔH = −571,6 kJ. ΔH của phản ứng H₂(g) + ½O₂(g) → H₂O(l) là (kJ):", num: -285.8, tol: 0.001, unit: "kJ", e: "Chia đôi hệ số ⇒ ΔH chia đôi: −571,6/2 = −285,8 kJ." },
          { q: "Phản ứng có ΔH > 0 là phản ứng toả nhiệt.", tf: false, e: "ΔH > 0 ⇒ thu nhiệt." },
          { q: "Chất xúc tác làm thay đổi đại lượng nào?", o: ["ΔH của phản ứng", "Năng lượng hoạt hoá", "Trạng thái cân bằng", "Khối lượng sản phẩm"], a: 1, e: "Xúc tác mở ra con đường phản ứng có E_a thấp hơn; ΔH và vị trí cân bằng không đổi." }
        ]
      },
      {
        title: "Tính ΔH: năng lượng liên kết & enthalpy tạo thành", level: "PT", min: 13, tags: "nang luong lien ket enthalpy tao thanh tinh delta H",
        lead: "Phá vỡ liên kết tốn năng lượng, hình thành liên kết giải phóng năng lượng. Hiệu hai con số đó chính là ΔH.",
        body: `
<h2>1. Enthalpy tạo thành chuẩn Δ<sub>f</sub>H°</h2>
<p>Là nhiệt kèm theo phản ứng tạo thành <b>1 mol</b> chất từ các <b>đơn chất bền nhất</b> ở điều kiện chuẩn. Δ<sub>f</sub>H° của đơn chất bền (O₂, H₂, C graphite, N₂…) bằng <b>0</b>.</p>
<div class="eq">Δ<sub>r</sub>H°<sub>298</sub> = Σ Δ<sub>f</sub>H°(sản phẩm) − Σ Δ<sub>f</sub>H°(chất đầu)</div>
<table><tr><th>Chất</th><th>CO₂(g)</th><th>H₂O(l)</th><th>H₂O(g)</th><th>CH₄(g)</th><th>CaCO₃(s)</th><th>CaO(s)</th></tr>
<tr><td>Δ<sub>f</sub>H° (kJ/mol)</td><td>−393,5</td><td>−285,8</td><td>−241,8</td><td>−74,8</td><td>−1206,9</td><td>−635,1</td></tr></table>
<div class="ex"><b>Ví dụ 1:</b> Tính Δ<sub>r</sub>H° của phản ứng đốt cháy methane tạo nước lỏng.
<details><summary>Xem lời giải</summary><div>CH₄ + 2O₂ → CO₂ + 2H₂O(l)<br>Δ<sub>r</sub>H° = [−393,5 + 2(−285,8)] − [−74,8 + 2 × 0] = <b>−890,3 kJ</b>.</div></details></div>
<h2>2. Năng lượng liên kết E<sub>b</sub></h2>
<p>Năng lượng liên kết là năng lượng cần để <b>phá vỡ</b> 1 mol liên kết ở thể khí. Với phản ứng mà mọi chất ở thể khí:</p>
<div class="eq">Δ<sub>r</sub>H°<sub>298</sub> = Σ E<sub>b</sub>(chất đầu) − Σ E<sub>b</sub>(sản phẩm)</div>
<div class="callout warn"><b>Chú ý thứ tự ngược nhau!</b>Với Δ<sub>f</sub>H: <i>sản phẩm − chất đầu</i>. Với E<sub>b</sub>: <i>chất đầu − sản phẩm</i> (vì phá liên kết của chất đầu tốn năng lượng, tạo liên kết của sản phẩm giải phóng năng lượng).</div>
<div class="ex"><b>Ví dụ 2:</b> Cho E<sub>b</sub>(H–H) = 436, E<sub>b</sub>(Cl–Cl) = 243, E<sub>b</sub>(H–Cl) = 432 kJ/mol. Tính ΔH của H₂ + Cl₂ → 2HCl.
<details><summary>Xem lời giải</summary><div>ΔH = (436 + 243) − 2 × 432 = <b>−185 kJ</b> ⇒ toả nhiệt (hỗn hợp H₂ và Cl₂ có thể nổ khi chiếu sáng).</div></details></div>
${w("mol3d", { ids: ["h2", "hcl", "ch4", "co2", "h2o"] })}
<div class="callout fun"><b>Vì sao nhiên liệu toả nhiều nhiệt?</b>Liên kết C=O trong CO₂ (≈ 799 kJ/mol) và O–H trong H₂O (≈ 463 kJ/mol) rất bền. Khi đốt nhiên liệu, tạo ra các liên kết bền này giải phóng nhiều năng lượng hơn năng lượng phá vỡ liên kết C–H và O=O.</div>`,
        key: ["Δ_fH° của đơn chất bền = 0.", "Δ_rH° = ΣΔ_fH°(sp) − ΣΔ_fH°(cđ).", "Δ_rH° = ΣE_b(cđ) − ΣE_b(sp) (chất khí).", "Liên kết sản phẩm bền hơn ⇒ phản ứng toả nhiệt."],
        quiz: [
          { q: "Dùng bảng trong bài, tính Δ_rH° (kJ) của phản ứng CaCO₃(s) → CaO(s) + CO₂(g):", num: 178.3, tol: 0.002, unit: "kJ", e: "ΔH = (−635,1 − 393,5) − (−1206,9) = +178,3 kJ." },
          { q: "Cho E_b(N≡N) = 945, E_b(H–H) = 436, E_b(N–H) = 391 kJ/mol. ΔH (kJ) của N₂ + 3H₂ → 2NH₃ là:", num: -93, tol: 0.01, unit: "kJ", hint: "NH₃ có 3 liên kết N–H", e: "ΔH = (945 + 3 × 436) − 6 × 391 = 2253 − 2346 = −93 kJ (giá trị thực nghiệm ≈ −92 kJ)." },
          { q: "Enthalpy tạo thành chuẩn của O₂(g) bằng 0.", tf: true, e: "Đúng – O₂(g) là dạng đơn chất bền nhất của oxygen." },
          { q: "Đốt cháy 1 mol CH₄ toả 890,3 kJ. Đốt 3,2 g CH₄ (M = 16) toả ra bao nhiêu kJ?", num: 178.06, tol: 0.002, unit: "kJ", e: "n = 0,2 mol ⇒ Q = 0,2 × 890,3 = 178,06 kJ." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 11: TỐC ĐỘ PHẢN ỨNG ===================== */
  Chem.chapter({
    id: "tocdo", icon: "⏱️", title: "Tốc độ phản ứng",
    desc: "Phản ứng nhanh hay chậm? Định luật tác dụng khối lượng, thuyết va chạm và các yếu tố ảnh hưởng đến tốc độ.",
    lessons: [
      {
        title: "Tốc độ phản ứng & định luật tác dụng khối lượng", level: "PT", min: 10, tags: "toc do phan ung trung binh hang so toc do dinh luat tac dung khoi luong",
        lead: "Thuốc nổ phản ứng trong phần nghìn giây, gỉ sắt mất nhiều năm. Đo “nhanh – chậm” thế nào cho chính xác?",
        body: `
<h2>1. Tốc độ phản ứng</h2>
<p><b>Tốc độ phản ứng</b> là đại lượng đặc trưng cho sự thay đổi nồng độ của chất phản ứng hoặc sản phẩm theo thời gian. Với phản ứng tổng quát aA + bB → cC + dD, tốc độ trung bình:</p>
<div class="eq">v̄ = −(1/a)·ΔC<sub>A</sub>/Δt = −(1/b)·ΔC<sub>B</sub>/Δt = (1/c)·ΔC<sub>C</sub>/Δt = (1/d)·ΔC<sub>D</sub>/Δt</div>
<p>Dấu “−” vì nồng độ chất đầu giảm; chia cho hệ số để tốc độ là <b>duy nhất</b> cho cả phản ứng. Đơn vị: M/s (mol L⁻¹ s⁻¹).</p>
<div class="ex"><b>Ví dụ:</b> Phản ứng 2N₂O₅ → 4NO₂ + O₂. Sau 100 s, [N₂O₅] giảm từ 0,0200 M xuống 0,0169 M. Tính tốc độ trung bình.
<details><summary>Xem lời giải</summary><div>v̄ = −½ × (0,0169 − 0,0200)/100 = <b>1,55 × 10⁻⁵ M/s</b>.</div></details></div>
<h2>2. Định luật tác dụng khối lượng</h2>
<p>Ở nhiệt độ không đổi, với phản ứng đơn giản aA + bB → sản phẩm:</p>
<div class="eq">v = k · C<sub>A</sub><sup>a</sup> · C<sub>B</sub><sup>b</sup></div>
<p>k là <b>hằng số tốc độ</b> – chỉ phụ thuộc bản chất phản ứng và nhiệt độ (không phụ thuộc nồng độ). Khi C<sub>A</sub> = C<sub>B</sub> = 1 M thì v = k nên k còn gọi là tốc độ riêng.</p>
<div class="callout warn"><b>Chỉ áp dụng trực tiếp cho phản ứng đơn giản</b>Với phản ứng phức tạp (nhiều giai đoạn), số mũ phải xác định bằng thực nghiệm – bạn sẽ học ở chương Động học (Phần IV).</div>
${w("collision", {})}`,
        key: ["Tốc độ = biến thiên nồng độ / thời gian, chia hệ số tỉ lượng.", "v = k·C_A^a·C_B^b (phản ứng đơn giản).", "k chỉ phụ thuộc bản chất phản ứng và nhiệt độ."],
        quiz: [
          { q: "Cho phản ứng đơn giản 2NO + O₂ → 2NO₂. Nếu tăng nồng độ NO lên 2 lần (giữ nguyên O₂), tốc độ tăng bao nhiêu lần?", num: 4, tol: 0, unit: "lần", e: "v = k[NO]²[O₂] ⇒ (2)² = 4 lần." },
          { q: "Phản ứng A → B: [A] giảm từ 0,5 M xuống 0,3 M trong 40 s. Tốc độ trung bình (M/s) là:", num: 0.005, tol: 0.001, unit: "M/s", e: "v̄ = (0,5 − 0,3)/40 = 0,005 M/s." },
          { q: "Hằng số tốc độ k thay đổi khi thay đổi nồng độ chất phản ứng.", tf: false, e: "k không phụ thuộc nồng độ; chỉ phụ thuộc bản chất phản ứng, nhiệt độ (và xúc tác)." },
          { q: "Với phản ứng H₂ + I₂ → 2HI, tốc độ tạo HI so với tốc độ tiêu thụ H₂:", o: ["Bằng nhau", "Gấp đôi", "Bằng một nửa", "Gấp bốn"], a: 1, e: "Mỗi mol H₂ phản ứng tạo 2 mol HI ⇒ tốc độ tạo HI gấp đôi." }
        ]
      },
      {
        title: "Các yếu tố ảnh hưởng đến tốc độ", level: "PT", min: 12, tags: "nong do ap suat nhiet do dien tich be mat xuc tac van t Hoff thuyet va cham nang luong hoat hoa",
        lead: "Vì sao thực phẩm để tủ lạnh lâu hỏng hơn? Vì sao bột mì có thể gây nổ trong khi bao bột thì không?",
        body: `
<h2>1. Thuyết va chạm</h2>
<p>Phản ứng chỉ xảy ra khi các hạt <b>va chạm</b> với nhau, với <b>đủ năng lượng</b> (≥ năng lượng hoạt hoá E<sub>a</sub>) và <b>đúng hướng</b>. Va chạm như vậy gọi là <b>va chạm hiệu quả</b>.</p>
<h2>2. Năm yếu tố</h2>
<table><tr><th>Yếu tố</th><th>Ảnh hưởng</th><th>Giải thích</th></tr>
<tr><td><b>Nồng độ</b></td><td>Tăng nồng độ ⇒ tăng tốc độ</td><td>Nhiều hạt hơn ⇒ va chạm nhiều hơn</td></tr>
<tr><td><b>Áp suất</b> (chất khí)</td><td>Tăng áp suất ⇒ tăng tốc độ</td><td>Tương đương tăng nồng độ khí</td></tr>
<tr><td><b>Nhiệt độ</b></td><td>Tăng nhiệt độ ⇒ tăng tốc độ (mạnh)</td><td>Nhiều hạt có năng lượng ≥ E<sub>a</sub></td></tr>
<tr><td><b>Diện tích bề mặt</b></td><td>Chia nhỏ chất rắn ⇒ tăng tốc độ</td><td>Bề mặt tiếp xúc lớn hơn</td></tr>
<tr><td><b>Chất xúc tác</b></td><td>Tăng tốc độ, không bị tiêu hao</td><td>Giảm năng lượng hoạt hoá</td></tr></table>
<h2>3. Nhiệt độ – quy tắc van 't Hoff</h2>
<p>Với nhiều phản ứng, khi tăng nhiệt độ thêm 10 °C, tốc độ tăng γ lần (γ = 2 ÷ 4 – hệ số nhiệt độ):</p>
<div class="eq">v<sub>2</sub> / v<sub>1</sub> = γ<sup>(T<sub>2</sub> − T<sub>1</sub>)/10</sup></div>
<p>Phân bố Maxwell – Boltzmann giải thích vì sao: tăng nhiệt độ một chút làm <b>phần diện tích dưới đường cong vượt quá E<sub>a</sub></b> tăng rất mạnh.</p>
${w("maxwell", { T: 300, Ea: 50 })}
<h2>4. Mô phỏng va chạm</h2>
<p>Thay đổi nồng độ, nhiệt độ và bật xúc tác, quan sát số va chạm hiệu quả:</p>
${w("collision", {})}
<div class="callout fun"><b>Xúc tác trong đời sống</b>Bộ chuyển đổi xúc tác trên ô tô (Pt, Pd, Rh) biến CO, NO thành CO₂, N₂. Enzyme trong cơ thể là chất xúc tác sinh học: enzyme catalase phân huỷ H₂O₂ nhanh gấp hàng triệu lần.</div>`,
        key: ["Va chạm hiệu quả: đủ năng lượng (≥ E_a) và đúng hướng.", "Tăng nồng độ, áp suất, nhiệt độ, diện tích bề mặt, dùng xúc tác ⇒ tốc độ tăng.", "Van 't Hoff: v₂/v₁ = γ^(ΔT/10), γ = 2–4.", "Xúc tác làm giảm E_a, không bị tiêu hao."],
        quiz: [
          { q: "Một phản ứng có γ = 2. Tăng nhiệt độ từ 20 °C lên 50 °C, tốc độ tăng bao nhiêu lần?", num: 8, tol: 0, unit: "lần", e: "2^((50−20)/10) = 2³ = 8 lần." },
          { q: "Cho cùng khối lượng đá vôi vào HCl, dạng nào phản ứng nhanh nhất?", o: ["Một viên lớn", "Vài viên nhỏ", "Dạng bột", "Như nhau"], a: 2, e: "Dạng bột có diện tích bề mặt lớn nhất." },
          { q: "Bảo quản thực phẩm trong tủ lạnh là vận dụng yếu tố nào?", o: ["Nồng độ", "Nhiệt độ", "Xúc tác", "Áp suất"], a: 1, e: "Nhiệt độ thấp làm chậm các phản ứng gây hư hỏng (và sự phát triển của vi khuẩn)." },
          { q: "Chất xúc tác bị tiêu hao dần trong quá trình phản ứng.", tf: false, e: "Xúc tác không bị tiêu hao về lượng và bản chất hoá học sau phản ứng." },
          { q: "Phản ứng tăng tốc độ 27 lần khi tăng thêm 30 °C. Hệ số nhiệt độ γ là:", num: 3, tol: 0.001, e: "γ³ = 27 ⇒ γ = 3." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 12: CÂN BẰNG ===================== */
  Chem.chapter({
    id: "canbang", icon: "⚖️", title: "Cân bằng hoá học",
    desc: "Phản ứng thuận nghịch, hằng số cân bằng, nguyên lí Le Chatelier, cân bằng trong dung dịch nước, pH và chuẩn độ.",
    lessons: [
      {
        title: "Phản ứng thuận nghịch & hằng số cân bằng", level: "PT", min: 12, tags: "thuan nghich can bang dong hang so can bang Kc",
        lead: "Ở trạng thái cân bằng, phản ứng không dừng lại – nó chạy hai chiều với tốc độ bằng nhau.",
        body: `
<h2>1. Phản ứng một chiều và thuận nghịch</h2>
<p><b>Phản ứng một chiều</b> chỉ xảy ra theo chiều từ trái sang phải (dùng →). <b>Phản ứng thuận nghịch</b> xảy ra theo cả hai chiều ở cùng điều kiện (dùng ⇌):</p>
<div class="eq">N₂O₄(g, không màu) ⇌ 2NO₂(g, nâu đỏ)</div>
<h2>2. Trạng thái cân bằng</h2>
<p>Ban đầu tốc độ thuận lớn, tốc độ nghịch bằng 0. Theo thời gian v<sub>t</sub> giảm, v<sub>n</sub> tăng, đến khi <b>v<sub>t</sub> = v<sub>n</sub></b>: nồng độ các chất không đổi nữa. Đây là <b>cân bằng động</b> – phản ứng vẫn diễn ra ở cả hai chiều.</p>
<h2>3. Hằng số cân bằng K<sub>C</sub></h2>
<p>Với phản ứng aA + bB ⇌ cC + dD (ở nhiệt độ xác định):</p>
<div class="eq">K<sub>C</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)</div>
<ul>
<li>[X] là nồng độ mol <b>tại cân bằng</b>.</li>
<li><b>Chất rắn và nước (dung môi) không có mặt</b> trong biểu thức K<sub>C</sub>. Ví dụ CaCO₃(s) ⇌ CaO(s) + CO₂(g): K<sub>C</sub> = [CO₂].</li>
<li>K<sub>C</sub> chỉ phụ thuộc <b>nhiệt độ</b>. K<sub>C</sub> lớn ⇒ cân bằng nghiêng về sản phẩm.</li>
</ul>
<p>Quan sát hệ đạt cân bằng; theo dõi thương số Q tiến dần đến K:</p>
${w("equilibrium", { rxn: "n2o4" })}
<div class="ex"><b>Ví dụ:</b> Ở 445 °C, cân bằng H₂ + I₂ ⇌ 2HI có [H₂] = [I₂] = 0,10 M; [HI] = 0,70 M. Tính K<sub>C</sub>.
<details><summary>Xem lời giải</summary><div>K<sub>C</sub> = 0,70² / (0,10 × 0,10) = <b>49</b>.</div></details></div>`,
        key: ["Phản ứng thuận nghịch dùng ⇌; cân bằng là cân bằng động (v_t = v_n).", "K_C = [sp]^hệ số / [cđ]^hệ số tại cân bằng; bỏ qua chất rắn và dung môi.", "K_C chỉ phụ thuộc nhiệt độ."],
        quiz: [
          { q: "Biểu thức K_C của phản ứng C(s) + CO₂(g) ⇌ 2CO(g) là:", o: ["[CO]²/([C][CO₂])", "[CO]²/[CO₂]", "[CO]/[CO₂]", "[CO₂]/[CO]²"], a: 1, e: "Chất rắn C không có mặt trong biểu thức K_C." },
          { q: "Cho N₂ + 3H₂ ⇌ 2NH₃, tại cân bằng [N₂] = 0,5; [H₂] = 1; [NH₃] = 0,5 M. Giá trị K_C là:", num: 0.5, tol: 0.001, e: "K_C = 0,5² / (0,5 × 1³) = 0,25/0,5 = 0,5." },
          { q: "Ở trạng thái cân bằng, phản ứng dừng lại hoàn toàn.", tf: false, e: "Cân bằng là cân bằng động: phản ứng thuận và nghịch vẫn xảy ra với tốc độ bằng nhau." },
          { q: "Hằng số cân bằng K_C thay đổi khi thay đổi:", o: ["Nồng độ", "Áp suất", "Nhiệt độ", "Chất xúc tác"], a: 2, e: "K_C chỉ phụ thuộc nhiệt độ." }
        ]
      },
      {
        title: "Nguyên lí chuyển dịch cân bằng Le Chatelier", level: "PT", min: 12, tags: "Le Chatelier chuyen dich can bang Haber tong hop ammonia",
        lead: "Một hệ cân bằng giống như một người “thích ngược”: bạn tác động gì, nó chống lại điều đó.",
        body: `
<h2>1. Phát biểu</h2>
<div class="callout key"><b>Nguyên lí Le Chatelier</b>Một phản ứng thuận nghịch đang ở trạng thái cân bằng, khi chịu một tác động từ bên ngoài (thay đổi nồng độ, áp suất, nhiệt độ) thì cân bằng sẽ <b>chuyển dịch theo chiều làm giảm tác động</b> đó.</div>
<table><tr><th>Tác động</th><th>Cân bằng chuyển dịch theo chiều</th></tr>
<tr><td>Tăng nồng độ một chất</td><td>Làm giảm nồng độ chất đó</td></tr>
<tr><td>Tăng áp suất (hệ khí)</td><td>Làm giảm tổng số mol khí</td></tr>
<tr><td>Tăng nhiệt độ</td><td><b>Thu nhiệt</b> (ΔH &gt; 0)</td></tr>
<tr><td>Giảm nhiệt độ</td><td><b>Toả nhiệt</b> (ΔH &lt; 0)</td></tr>
<tr><td>Thêm xúc tác</td><td><b>Không chuyển dịch</b> (chỉ đạt cân bằng nhanh hơn)</td></tr></table>
<h2>2. Thí nghiệm ảo: tổng hợp ammonia</h2>
<div class="eq">N₂(g) + 3H₂(g) ⇌ 2NH₃(g) &nbsp;&nbsp; Δ<sub>r</sub>H° = −92 kJ</div>
<p>Thử tăng nhiệt độ, thêm chất, nén hệ… rồi quan sát nồng độ và đồ thị:</p>
${w("equilibrium", { rxn: "haber" })}
<h2>3. Quá trình Haber – Bosch</h2>
<p>Phản ứng toả nhiệt và giảm số mol khí (4 → 2), nên về lí thuyết nên dùng <b>nhiệt độ thấp, áp suất cao</b>. Nhưng ở nhiệt độ thấp tốc độ quá chậm ⇒ thực tế chọn <b>~450 °C</b> (thoả hiệp), <b>~200 bar</b>, xúc tác <b>Fe</b>, và tách NH₃ lỏng ra liên tục để cân bằng chuyển dịch sang phải.</p>
<div class="callout fun"><b>Bánh mì từ không khí</b>Quá trình Haber – Bosch (Nobel 1918 và 1931) sản xuất hơn 150 triệu tấn NH₃ mỗi năm để làm phân bón – khoảng một nửa lượng nitrogen trong cơ thể bạn đã đi qua nhà máy Haber – Bosch!</div>`,
        key: ["Cân bằng chuyển dịch theo chiều chống lại tác động.", "Tăng P ⇒ chiều giảm số mol khí; tăng T ⇒ chiều thu nhiệt.", "Xúc tác không làm chuyển dịch cân bằng.", "Haber: ~450 °C, ~200 bar, xúc tác Fe, tách NH₃ liên tục."],
        quiz: [
          { q: "Với cân bằng 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH < 0. Yếu tố nào làm cân bằng chuyển dịch sang phải?", o: ["Tăng nhiệt độ", "Giảm áp suất", "Tăng áp suất", "Thêm xúc tác V₂O₅"], a: 2, e: "Tăng áp suất ⇒ chiều giảm số mol khí (3 → 2) ⇒ chiều thuận." },
          { q: "Với cân bằng N₂O₄(g) ⇌ 2NO₂(g), ΔH > 0: ngâm bình vào nước đá, màu nâu của hỗn hợp:", o: ["Đậm hơn", "Nhạt đi", "Không đổi", "Chuyển xanh"], a: 1, e: "Giảm nhiệt độ ⇒ chiều toả nhiệt (nghịch) ⇒ NO₂ (nâu) giảm." },
          { q: "Cân bằng H₂(g) + I₂(g) ⇌ 2HI(g) không chuyển dịch khi thay đổi áp suất.", tf: true, e: "Đúng – số mol khí hai vế bằng nhau (2 = 2)." },
          { q: "Thêm chất xúc tác vào hệ cân bằng sẽ làm tăng hiệu suất phản ứng.", tf: false, e: "Xúc tác chỉ giúp đạt cân bằng nhanh hơn, không làm thay đổi vị trí cân bằng (hiệu suất)." },
          { q: "Trong cân bằng Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (đỏ máu), thêm vài giọt dung dịch KSCN thì màu đỏ:", o: ["Đậm hơn", "Nhạt hơn", "Không đổi", "Mất hẳn"], a: 0, e: "Tăng [SCN⁻] ⇒ cân bằng chuyển dịch theo chiều làm giảm SCN⁻ (chiều thuận) ⇒ màu đỏ đậm hơn." }
        ]
      },
      {
        title: "Sự điện li & thuyết Brønsted – Lowry", level: "PT", min: 12, tags: "dien li chat dien li manh yeu Bronsted Lowry acid base lien hop Kw tich so ion cua nuoc",
        lead: "Vì sao nước muối dẫn điện còn nước đường thì không?",
        body: `
<h2>1. Sự điện li</h2>
<p><b>Sự điện li</b> là quá trình phân li các chất trong nước (hoặc khi nóng chảy) thành ion. Chất điện li: acid, base, muối.</p>
<ul>
<li><b>Chất điện li mạnh</b>: phân li hoàn toàn (dùng →): acid mạnh HCl, HNO₃, H₂SO₄; base mạnh NaOH, KOH, Ba(OH)₂; hầu hết muối.</li>
<li><b>Chất điện li yếu</b>: phân li một phần (dùng ⇌): acid yếu CH₃COOH, HF, H₂S, H₂CO₃; base yếu NH₃; nước.</li>
<li><b>Chất không điện li</b>: đường saccharose, ethanol, glycerol…</li>
</ul>
<div class="eq">NaCl → Na⁺ + Cl⁻ &nbsp;&nbsp; CH₃COOH ⇌ CH₃COO⁻ + H⁺</div>
<h2>2. Thuyết Brønsted – Lowry (1923)</h2>
<div class="callout key"><b>Định nghĩa</b><b>Acid</b> là chất <b>cho proton H⁺</b>. <b>Base</b> là chất <b>nhận proton H⁺</b>.</div>
<div class="eq left">NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ &nbsp;&nbsp;(H₂O là acid, NH₃ là base)<br>CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ &nbsp;&nbsp;(H₂O là base)</div>
<p>Nước vừa có thể là acid vừa là base ⇒ <b>lưỡng tính</b>. Cặp CH₃COOH/CH₃COO⁻ gọi là <b>cặp acid – base liên hợp</b>.</p>
${w("mol3d", { ids: ["h2o", "h3o", "nh3", "nh4", "ch3cooh"] })}
<h2>3. Tích số ion của nước</h2>
<div class="eq">H₂O ⇌ H⁺ + OH⁻ &nbsp;&nbsp; K<sub>w</sub> = [H⁺][OH⁻] = 1,0 × 10⁻¹⁴ (25 °C)</div>
<p>Do đó pH + pOH = 14. Trong nước nguyên chất [H⁺] = [OH⁻] = 10⁻⁷ M ⇒ pH = 7.</p>
<h2>4. Ý nghĩa của K<sub>a</sub></h2>
<p>Với acid yếu HA ⇌ H⁺ + A⁻: K<sub>a</sub> = [H⁺][A⁻]/[HA]. K<sub>a</sub> càng lớn, acid càng mạnh. CH₃COOH: K<sub>a</sub> = 1,75 × 10⁻⁵. Gần đúng (khi phân li ít): [H⁺] ≈ √(K<sub>a</sub>·C).</p>
${w("ph", { mode: "calc" })}`,
        key: ["Điện li mạnh: phân li hoàn toàn (→); điện li yếu: một phần (⇌).", "Brønsted – Lowry: acid cho H⁺, base nhận H⁺; H₂O lưỡng tính.", "K_w = [H⁺][OH⁻] = 10⁻¹⁴ (25 °C) ⇒ pH + pOH = 14.", "Acid yếu: [H⁺] ≈ √(K_a·C)."],
        quiz: [
          { q: "Chất nào là chất điện li yếu?", o: ["NaCl", "HCl", "CH₃COOH", "NaOH"], a: 2, e: "Acetic acid chỉ phân li một phần trong nước." },
          { q: "Theo Brønsted – Lowry, trong phản ứng HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻, ion HCO₃⁻ đóng vai trò:", o: ["Acid", "Base", "Muối trung hoà", "Không phải acid hay base"], a: 1, e: "HCO₃⁻ nhận H⁺ (thành H₂CO₃) ⇒ base." },
          { q: "Dung dịch có [OH⁻] = 10⁻³ M (25 °C) có pH bằng:", num: 11, tol: 0, e: "pOH = 3 ⇒ pH = 14 − 3 = 11." },
          { q: "pH của dung dịch HCl 0,01 M là:", num: 2, tol: 0, e: "HCl điện li hoàn toàn ⇒ [H⁺] = 0,01 = 10⁻² ⇒ pH = 2." },
          { q: "Dung dịch saccharose (đường mía) dẫn điện tốt.", tf: false, e: "Saccharose không phân li ra ion ⇒ là chất không điện li." }
        ]
      },
      {
        title: "Chuẩn độ acid – base & thuỷ phân muối", level: "PT", min: 12, tags: "chuan do diem tuong duong chat chi thi thuy phan muoi dung dich dem",
        lead: "Chuẩn độ là cách nhà hoá học “đếm” lượng acid trong một mẫu, chính xác đến từng giọt.",
        body: `
<h2>1. Nguyên tắc chuẩn độ</h2>
<p>Thêm từ từ dung dịch chuẩn (đã biết nồng độ, đựng trong burette) vào dung dịch cần xác định cho đến khi phản ứng vừa đủ – <b>điểm tương đương</b>. Chất chỉ thị đổi màu báo hiệu <b>điểm cuối</b> chuẩn độ.</p>
<div class="eq">Tại điểm tương đương (acid đơn chức + NaOH): C<sub>a</sub>·V<sub>a</sub> = C<sub>b</sub>·V<sub>b</sub></div>
${w("titration", { acid: "strong" })}
<h2>2. Đường chuẩn độ</h2>
<ul>
<li><b>Acid mạnh – base mạnh</b>: bước nhảy pH rất lớn (khoảng 4 → 10) quanh điểm tương đương, pH tương đương = 7. Có thể dùng phenolphthalein hoặc methyl đỏ.</li>
<li><b>Acid yếu – base mạnh</b>: bước nhảy hẹp hơn, pH tương đương &gt; 7 (do CH₃COO⁻ thuỷ phân) ⇒ dùng <b>phenolphthalein</b>. Tại nửa điểm tương đương, pH = pK<sub>a</sub>.</li>
</ul>
<h2>3. Thuỷ phân muối</h2>
<table><tr><th>Muối tạo bởi</th><th>Môi trường</th><th>Ví dụ</th></tr>
<tr><td>Acid mạnh + base mạnh</td><td>Trung tính (pH = 7)</td><td>NaCl, KNO₃, Na₂SO₄</td></tr>
<tr><td>Acid yếu + base mạnh</td><td>Base (pH &gt; 7)</td><td>CH₃COONa, Na₂CO₃</td></tr>
<tr><td>Acid mạnh + base yếu</td><td>Acid (pH &lt; 7)</td><td>NH₄Cl, AlCl₃, FeCl₃</td></tr></table>
<div class="eq left">CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻ &nbsp;(soda có tính tẩy rửa)<br>NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺</div>
<div class="callout fun"><b>Dung dịch đệm – lá chắn của máu</b>Hỗn hợp acid yếu và base liên hợp (như H₂CO₃/HCO₃⁻ trong máu) giữ pH gần như không đổi khi thêm một ít acid hay base. Nhờ đó pH máu luôn trong khoảng 7,35 – 7,45.</div>`,
        key: ["Điểm tương đương: C_a·V_a = C_b·V_b (acid, base đơn chức).", "Acid mạnh – base mạnh: pH tương đương = 7; acid yếu – base mạnh: > 7, dùng phenolphthalein.", "Muối acid yếu + base mạnh ⇒ môi trường base; acid mạnh + base yếu ⇒ acid."],
        quiz: [
          { q: "Chuẩn độ 20 mL HCl bằng NaOH 0,1 M thấy hết 15 mL. Nồng độ HCl (M) là:", num: 0.075, tol: 0.001, unit: "M", e: "C_a = 0,1 × 15/20 = 0,075 M." },
          { q: "Dung dịch muối nào có pH > 7?", o: ["NaCl", "NH₄Cl", "Na₂CO₃", "KNO₃"], a: 2, e: "CO₃²⁻ là base yếu, thuỷ phân tạo OH⁻." },
          { q: "Khi chuẩn độ CH₃COOH bằng NaOH, chất chỉ thị phù hợp nhất là:", o: ["Methyl da cam", "Phenolphthalein", "Quỳ tím", "Không cần chỉ thị"], a: 1, e: "pH tương đương ≈ 8,7, nằm trong khoảng đổi màu của phenolphthalein (8,2–10)." },
          { q: "Dung dịch NH₄Cl có môi trường acid.", tf: true, e: "Đúng – NH₄⁺ cho proton cho nước tạo H₃O⁺." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 13: CHẤT KHÍ ===================== */
  Chem.chapter({
    id: "chatkhi", icon: "🎈", title: "Chất khí",
    desc: "Các định luật chất khí, phương trình trạng thái khí lí tưởng và áp suất riêng phần.",
    lessons: [
      {
        title: "Các định luật chất khí & PV = nRT", level: "PT", min: 12, tags: "Boyle Charles Gay Lussac Avogadro khi li tuong PV nRT",
        lead: "Hàng tỉ tỉ phân tử khí chạy hỗn loạn – nhưng tổng thể chúng tuân theo một phương trình cực kì đơn giản.",
        body: `
<h2>1. Mô hình động học phân tử</h2>
<p>Chất khí gồm các phân tử chuyển động <b>hỗn loạn, không ngừng</b>; kích thước phân tử rất nhỏ so với khoảng cách giữa chúng; <b>áp suất</b> sinh ra do phân tử va chạm vào thành bình; <b>nhiệt độ</b> càng cao, phân tử chuyển động càng nhanh.</p>
<h2>2. Các định luật</h2>
<table><tr><th>Định luật</th><th>Giữ không đổi</th><th>Biểu thức</th></tr>
<tr><td>Boyle (đẳng nhiệt)</td><td>n, T</td><td>P₁V₁ = P₂V₂</td></tr>
<tr><td>Charles (đẳng áp)</td><td>n, P</td><td>V₁/T₁ = V₂/T₂</td></tr>
<tr><td>Gay-Lussac (đẳng tích)</td><td>n, V</td><td>P₁/T₁ = P₂/T₂</td></tr>
<tr><td>Avogadro</td><td>P, T</td><td>V₁/n₁ = V₂/n₂</td></tr></table>
<div class="callout warn"><b>Nhiệt độ phải dùng kelvin!</b>T (K) = t (°C) + 273,15. Ở 0 K (−273,15 °C) – độ không tuyệt đối – theo định luật Charles, thể tích khí lí tưởng sẽ bằng 0.</div>
<h2>3. Phương trình trạng thái khí lí tưởng</h2>
<div class="eq">PV = nRT &nbsp;&nbsp; R = 8,314 J/(mol·K) = 8,314 kPa·L/(mol·K)</div>
<p>Với P (kPa), V (L), T (K). Ở đkc (25 °C, 1 bar = 100 kPa): V = 1 × 8,314 × 298,15 / 100 = 24,79 L – chính là thể tích mol bạn đã học!</p>
${w("gas", {})}
<div class="ex"><b>Ví dụ:</b> Một bình 10 L chứa 0,5 mol khí ở 27 °C. Tính áp suất.
<details><summary>Xem lời giải</summary><div>T = 300 K; P = nRT/V = 0,5 × 8,314 × 300 / 10 = <b>124,7 kPa</b>.</div></details></div>`,
        key: ["Boyle PV = const; Charles V/T = const; Gay-Lussac P/T = const.", "Luôn dùng T theo kelvin.", "PV = nRT, R = 8,314 kPa·L/(mol·K)."],
        quiz: [
          { q: "Nén đẳng nhiệt 6 L khí từ 100 kPa lên 300 kPa. Thể tích mới là:", num: 2, tol: 0.001, unit: "L", e: "V₂ = P₁V₁/P₂ = 100 × 6/300 = 2 L." },
          { q: "Đun nóng đẳng áp 2 L khí từ 300 K lên 450 K. Thể tích mới là:", num: 3, tol: 0.001, unit: "L", e: "V₂ = V₁ × T₂/T₁ = 2 × 450/300 = 3 L." },
          { q: "2 mol khí ở 300 K trong bình 24,94 L có áp suất (kPa) xấp xỉ:", num: 200, tol: 0.005, unit: "kPa", e: "P = 2 × 8,314 × 300 / 24,94 ≈ 200 kPa." },
          { q: "Khi tăng nhiệt độ từ 10 °C lên 20 °C (đẳng tích), áp suất khí tăng gấp đôi.", tf: false, e: "Phải tính theo kelvin: 293/283 ≈ 1,035 – chỉ tăng khoảng 3,5%." }
        ]
      },
      {
        title: "Hỗn hợp khí & áp suất riêng phần", level: "PT", min: 8, tags: "Dalton ap suat rieng phan phan mol khoi luong mol trung binh",
        lead: "Không khí là hỗn hợp: mỗi khí “góp” một phần áp suất, như thể nó đứng một mình trong bình.",
        body: `
<h2>1. Định luật Dalton</h2>
<p>Áp suất tổng của hỗn hợp khí (không phản ứng với nhau) bằng <b>tổng áp suất riêng phần</b> của các khí thành phần:</p>
<div class="eq">P = p<sub>1</sub> + p<sub>2</sub> + … &nbsp;&nbsp; p<sub>i</sub> = x<sub>i</sub> · P &nbsp;&nbsp; (x<sub>i</sub> = n<sub>i</sub>/n<sub>tổng</sub> – phân mol)</div>
<p>Không khí khô: ~78% N₂, ~21% O₂, ~0,9% Ar, ~0,04% CO₂ (theo số mol). Ở mực nước biển, p(O₂) ≈ 21 kPa; trên đỉnh Everest (P ≈ 34 kPa) chỉ còn ≈ 7 kPa – vì thế người leo núi cần bình oxygen.</p>
<h2>2. Khối lượng mol trung bình</h2>
<div class="eq">M̄ = Σ x<sub>i</sub>·M<sub>i</sub> = m<sub>hh</sub> / n<sub>hh</sub></div>
<div class="ex"><b>Ví dụ:</b> Tính M̄ của không khí (coi gồm 80% N₂ và 20% O₂ theo thể tích).
<details><summary>Xem lời giải</summary><div>M̄ = 0,8 × 28 + 0,2 × 32 = <b>28,8 ≈ 29 g/mol</b>.</div></details></div>
<div class="callout tip"><b>Thể tích = số mol</b>Với chất khí (cùng T, P), phần trăm thể tích bằng phần trăm số mol.</div>`,
        key: ["P = Σp_i; p_i = x_i·P.", "%V = %n đối với hỗn hợp khí.", "M̄ = Σx_i·M_i = m_hh/n_hh."],
        quiz: [
          { q: "Hỗn hợp gồm 0,2 mol O₂ và 0,8 mol N₂ có áp suất 100 kPa. Áp suất riêng phần của O₂ là:", num: 20, tol: 0.001, unit: "kPa", e: "x(O₂) = 0,2 ⇒ p = 0,2 × 100 = 20 kPa." },
          { q: "Hỗn hợp X gồm H₂ và CO₂ có tỉ lệ mol 1 : 1. Khối lượng mol trung bình của X là:", num: 23, tol: 0.001, unit: "g/mol", e: "M̄ = (2 + 44)/2 = 23 g/mol." },
          { q: "Phần trăm thể tích của một khí trong hỗn hợp bằng phần trăm số mol của khí đó.", tf: true, e: "Đúng – theo định luật Avogadro." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 14: PHI KIM ===================== */
  Chem.chapter({
    id: "phikim", icon: "☁️", title: "Phi kim & á kim",
    desc: "Các nguyên tố nhóm chính phi kim và á kim: halogen, nitrogen, sulfur, hydrogen, oxygen, carbon – silicon – boron, phosphorus, khí hiếm.",
    lessons: [
      {
        title: "Nhóm halogen (VIIA)", level: "PT", min: 13, tags: "halogen fluorine chlorine bromine iodine hydrogen halide nuoc Javel nhan biet",
        lead: "“Halogen” nghĩa là “tạo muối”. Đây là những phi kim hoạt động mạnh nhất.",
        body: `
${w("periodic", { only: [9, 17, 35, 53, 85, 117], highlight: [9, 17, 35, 53], compact: true, noControls: true, title: "Nhóm VIIA – halogen" })}
<h2>1. Đặc điểm chung</h2>
<p>Lớp ngoài cùng <b>ns²np⁵</b> (7 electron) ⇒ dễ nhận 1 e tạo ion X⁻; là <b>chất oxi hoá mạnh</b>. Trong tự nhiên chỉ tồn tại ở dạng hợp chất.</p>
<table><tr><th></th><th>F₂</th><th>Cl₂</th><th>Br₂</th><th>I₂</th></tr>
<tr><td>Trạng thái, màu (25 °C)</td><td>Khí, lục nhạt</td><td>Khí, vàng lục</td><td>Lỏng, nâu đỏ</td><td>Rắn, tím đen</td></tr>
<tr><td>Độ âm điện</td><td>3,98</td><td>3,16</td><td>2,96</td><td>2,66</td></tr>
<tr><td>Tính oxi hoá</td><td colspan="4" style="text-align:center">giảm dần F₂ &gt; Cl₂ &gt; Br₂ &gt; I₂ →</td></tr></table>
<h2>2. Tính chất hoá học của chlorine</h2>
<div class="eq left">2Na + Cl₂ → 2NaCl &nbsp;&nbsp; 2Fe + 3Cl₂ → 2FeCl₃ (Fe lên +3)<br>H₂ + Cl₂ —as→ 2HCl<br>Cl₂ + H₂O ⇌ HCl + HClO &nbsp;(HClO có tính tẩy màu, diệt khuẩn)<br>Cl₂ + 2NaOH → NaCl + NaClO + H₂O &nbsp;(nước Javel)<br>Cl₂ + 2NaBr → 2NaCl + Br₂ &nbsp;(halogen mạnh đẩy halogen yếu)</div>
<p><b>Điều chế</b>: phòng thí nghiệm MnO₂ + 4HCl đặc → MnCl₂ + Cl₂ + 2H₂O; công nghiệp: điện phân dung dịch NaCl có màng ngăn 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂.</p>
<h2>3. Hydrogen halide & ion halide</h2>
<ul>
<li>Tính acid: <b>HF &lt; HCl &lt; HBr &lt; HI</b> (HF là acid yếu). Tính khử của X⁻ tăng từ F⁻ đến I⁻.</li>
<li>HF ăn mòn thuỷ tinh: SiO₂ + 4HF → SiF₄ + 2H₂O (dùng khắc chữ lên kính).</li>
<li><b>Nhận biết ion halide bằng AgNO₃</b>: AgCl↓ trắng, AgBr↓ vàng nhạt, AgI↓ vàng; AgF tan.</li>
</ul>
${w("mol3d", { ids: ["hcl", "ccl4", "ch3cl", "vinylcl"] }, "Hợp chất của chlorine: HCl, CCl₄, CH₃Cl, vinyl chloride (nguyên liệu nhựa PVC)")}
<div class="callout warn"><b>Chlorine rất độc</b>Từng được dùng làm vũ khí hoá học năm 1915. Không trộn nước Javel với chất tẩy chứa acid – sinh ra khí Cl₂.</div>`,
        key: ["Halogen: ns²np⁵, chất oxi hoá mạnh; tính oxi hoá F₂ > Cl₂ > Br₂ > I₂.", "Cl₂ + H₂O ⇌ HCl + HClO (tẩy màu); Cl₂ + NaOH → nước Javel.", "Tính acid HF < HCl < HBr < HI; HF ăn mòn thuỷ tinh.", "AgNO₃: AgCl trắng, AgBr vàng nhạt, AgI vàng."],
        quiz: [
          { q: "Halogen nào ở thể lỏng ở nhiệt độ thường?", o: ["F₂", "Cl₂", "Br₂", "I₂"], a: 2, e: "Bromine là chất lỏng màu nâu đỏ, dễ bay hơi." },
          { q: "Acid nào dùng để khắc chữ lên thuỷ tinh?", o: ["HCl", "HF", "HBr", "HI"], a: 1, e: "SiO₂ + 4HF → SiF₄ + 2H₂O." },
          { q: "Khi cho Fe tác dụng với Cl₂ dư, sản phẩm là:", o: ["FeCl₂", "FeCl₃", "Fe₂Cl₃", "Hỗn hợp FeCl₂ và FeCl₃"], a: 1, e: "Cl₂ là chất oxi hoá mạnh, oxi hoá Fe lên +3: 2Fe + 3Cl₂ → 2FeCl₃." },
          { q: "Nhỏ AgNO₃ vào dung dịch NaF, xuất hiện kết tủa trắng.", tf: false, e: "AgF tan trong nước nên không có kết tủa." },
          { q: "Phản ứng nào chứng minh Cl₂ có tính oxi hoá mạnh hơn Br₂?", o: ["Cl₂ + 2NaBr → 2NaCl + Br₂", "Br₂ + 2NaCl → 2NaBr + Cl₂", "Cl₂ + H₂O ⇌ HCl + HClO", "H₂ + Br₂ → 2HBr"], a: 0, e: "Cl₂ đẩy được Br₂ ra khỏi muối bromide." }
        ]
      },
      {
        title: "Nitrogen, ammonia & nitric acid", level: "PT", min: 13, tags: "nitrogen ammonia NH3 nitric acid HNO3 muoi ammonium nitrate thu dong",
        lead: "78% không khí là nitrogen – trơ đến mức hầu hết sinh vật không thể dùng trực tiếp, dù nó là thành phần thiết yếu của protein.",
        body: `
<h2>1. Nitrogen N₂</h2>
<p>Liên kết ba N≡N rất bền (≈ 945 kJ/mol) ⇒ N₂ <b>khá trơ</b> ở nhiệt độ thường. Ở nhiệt độ cao, N₂ thể hiện cả tính oxi hoá và tính khử:</p>
<div class="eq left">N₂ + 3H₂ ⇌ 2NH₃ (t°, p, xt) &nbsp;&nbsp; N₂ + O₂ ⇌ 2NO (tia lửa điện, ~3000 °C)</div>
<h2>2. Ammonia NH₃</h2>
<ul>
<li>Khí không màu, mùi khai, <b>tan rất nhiều trong nước</b> (thí nghiệm “phun nước” nổi tiếng). Phân tử hình chóp tam giác, phân cực, có cặp e tự do trên N.</li>
<li><b>Tính base yếu</b>: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ (quỳ ẩm hoá xanh); NH₃ + HCl → NH₄Cl (khói trắng).</li>
<li><b>Tính khử</b>: 4NH₃ + 5O₂ —Pt, 850 °C→ 4NO + 6H₂O (giai đoạn đầu sản xuất HNO₃).</li>
</ul>
${w("mol3d", { ids: ["n2", "nh3", "nh4", "hno3", "urea"] })}
<h2>3. Nitric acid HNO₃</h2>
<ul>
<li><b>Acid mạnh</b> và <b>chất oxi hoá rất mạnh</b> (N⁺⁵). Oxi hoá được hầu hết kim loại (trừ Au, Pt), kể cả Cu, Ag – nhưng <b>không giải phóng H₂</b>. Sản phẩm khử: NO₂, NO, N₂O, N₂, NH₄NO₃ tuỳ nồng độ và kim loại.</li>
<li>Cu + 4HNO₃ đặc → Cu(NO₃)₂ + 2NO₂↑ (nâu đỏ) + 2H₂O</li>
<li><b>Fe, Al, Cr bị thụ động</b> trong HNO₃ đặc nguội (và H₂SO₄ đặc nguội) ⇒ có thể chứa acid đặc nguội trong bình bằng nhôm, sắt.</li>
<li>Kém bền với ánh sáng: 4HNO₃ → 4NO₂ + O₂ + 2H₂O ⇒ bảo quản trong chai tối màu.</li>
</ul>
<h2>4. Muối ammonium & hiện tượng phú dưỡng</h2>
<ul>
<li><b>Muối ammonium</b> (NH₄Cl, (NH₄)₂SO₄, NH₄NO₃) đều tan, là phân đạm. Với kiềm giải phóng NH₃ (mùi khai, làm quỳ ẩm hoá xanh) – cách nhận biết ion NH₄⁺: NH₄⁺ + OH⁻ → NH₃↑ + H₂O.</li>
<li>Bị nhiệt phân: NH₄Cl ⇌ NH₃ + HCl; NH₄NO₃ —t°→ N₂O + 2H₂O.</li>
<li><b>Phú dưỡng</b>: nitrate và phosphate từ phân bón, nước thải chảy vào ao hồ làm tảo phát triển bùng nổ; tảo chết phân huỷ tiêu thụ hết oxygen hoà tan ⇒ cá chết, nước bốc mùi.</li>
</ul>
<div class="callout fun"><b>Chu trình nitrogen</b>Tia sét cố định khoảng 5–8% lượng nitrogen tự nhiên (N₂ → NO → NO₂ → HNO₃ theo nước mưa → nitrate cho cây), phần lớn còn lại nhờ vi khuẩn nốt sần ở rễ cây họ đậu.</div>`,
        key: ["N₂ trơ do liên kết ba bền.", "NH₃: tan nhiều, base yếu, có tính khử; NH₃ + HCl → khói trắng NH₄Cl.", "HNO₃: acid mạnh, oxi hoá mạnh, không giải phóng H₂ với kim loại.", "Fe, Al, Cr thụ động trong HNO₃ đặc nguội."],
        quiz: [
          { q: "Nhúng hai đũa thuỷ tinh tẩm HCl đặc và NH₃ đặc lại gần nhau, thấy:", o: ["Khí màu nâu", "Khói trắng", "Kết tủa vàng", "Không hiện tượng"], a: 1, e: "NH₃ + HCl → NH₄Cl (tinh thể rắn rất nhỏ – khói trắng)." },
          { q: "Kim loại nào bị thụ động trong HNO₃ đặc, nguội?", o: ["Cu", "Ag", "Al", "Zn"], a: 2, e: "Al, Fe, Cr bị thụ động (tạo lớp oxide bền bảo vệ)." },
          { q: "Cho 0,1 mol Cu tác dụng hết với HNO₃ loãng (sản phẩm khử duy nhất NO). Số mol NO là:", num: 0.0667, tol: 0.01, unit: "mol", hint: "Bảo toàn electron: 2n(Cu) = 3n(NO)", e: "n(NO) = 2 × 0,1 / 3 ≈ 0,0667 mol." },
          { q: "Mg tác dụng với HNO₃ loãng giải phóng khí H₂.", tf: false, e: "HNO₃ oxi hoá bằng N⁺⁵ nên sản phẩm khử là hợp chất của nitrogen, không phải H₂." }
        ]
      },
      {
        title: "Sulfur, sulfur dioxide & sulfuric acid", level: "PT", min: 13, tags: "sulfur luu huynh SO2 H2SO4 dac hao nuoc san xuat sulfuric acid mua acid",
        lead: "Sulfuric acid được sản xuất nhiều nhất trong mọi hoá chất – sản lượng H₂SO₄ từng được dùng để đo trình độ công nghiệp của một quốc gia.",
        body: `
<h2>1. Sulfur S</h2>
<p>Chất rắn màu vàng, không tan trong nước. Số oxi hoá: −2, 0, +4, +6 ⇒ S vừa có tính oxi hoá (Fe + S → FeS; Hg + S → HgS – dùng thu gom thuỷ ngân rơi vãi) vừa có tính khử (S + O₂ → SO₂).</p>
<h2>2. Sulfur dioxide SO₂</h2>
<ul>
<li>Khí không màu, mùi hắc, độc. Là <b>oxide acid</b>: SO₂ + H₂O ⇌ H₂SO₃.</li>
<li>S⁺⁴ ở trạng thái trung gian ⇒ vừa có <b>tính khử</b> (làm mất màu nước bromine: SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr) vừa có <b>tính oxi hoá</b> (SO₂ + 2H₂S → 3S + 2H₂O).</li>
<li>Gây mưa acid; được dùng tẩy trắng giấy, bột gỗ, chống nấm mốc.</li>
</ul>
${w("mol3d", { ids: ["so2", "h2so4"] }, "SO₂ dạng góc (≈ 119°) và H₂SO₄ với S ở trung tâm tứ diện")}
<h2>3. Sulfuric acid H₂SO₄</h2>
<p><b>Loãng</b>: là acid mạnh, có đủ tính chất chung của acid (Fe + H₂SO₄ loãng → FeSO₄ + H₂).</p>
<p><b>Đặc</b>:</p>
<ul>
<li><b>Tính oxi hoá mạnh</b> (S⁺⁶): Cu + 2H₂SO₄ đặc → CuSO₄ + SO₂↑ + 2H₂O. Với Fe (đun nóng): 2Fe + 6H₂SO₄ đặc → Fe₂(SO₄)₃ + 3SO₂ + 6H₂O.</li>
<li><b>Tính háo nước</b>: C₁₂H₂₂O₁₁ —H₂SO₄ đặc→ 12C + 11H₂O (đường hoá than, cột than xốp dâng lên).</li>
</ul>
<div class="callout warn"><b>Pha loãng an toàn</b>Rót <b>từ từ acid vào nước</b> và khuấy đều, không bao giờ làm ngược lại – nước sôi tức thời làm acid bắn ra gây bỏng.</div>
<h2>4. Sản xuất H₂SO₄ (phương pháp tiếp xúc)</h2>
<div class="eq left">① S + O₂ → SO₂ (hoặc đốt quặng pyrite FeS₂)<br>② 2SO₂ + O₂ ⇌ 2SO₃ &nbsp;(V₂O₅, 450 – 500 °C; ΔH &lt; 0)<br>③ Hấp thụ SO₃ bằng H₂SO₄ 98% → oleum H₂SO₄·nSO₃, rồi pha loãng</div>
${w("balancer", { eq: "Cu + H2SO4 -> CuSO4 + SO2 + H2O", examples: ["Fe + H2SO4 -> Fe2(SO4)3 + SO2 + H2O", "FeS2 + O2 -> Fe2O3 + SO2", "SO2 + Br2 + H2O -> H2SO4 + HBr", "SO2 + H2S -> S + H2O"] })}`,
        key: ["S: −2, 0, +4, +6; vừa oxi hoá vừa khử.", "SO₂: oxide acid, vừa khử (mất màu nước Br₂) vừa oxi hoá.", "H₂SO₄ đặc: oxi hoá mạnh (tạo SO₂), háo nước; pha loãng: rót acid vào nước.", "Sản xuất: S/FeS₂ → SO₂ → SO₃ (V₂O₅) → oleum → H₂SO₄."],
        quiz: [
          { q: "Khí nào làm mất màu dung dịch nước bromine?", o: ["CO₂", "SO₂", "N₂", "O₂"], a: 1, e: "SO₂ + Br₂ + 2H₂O → H₂SO₄ + 2HBr (SO₂ thể hiện tính khử)." },
          { q: "Cho đường saccharose vào H₂SO₄ đặc, đường hoá đen. Đây là tính chất:", o: ["Tính acid", "Tính háo nước", "Tính khử", "Tính base"], a: 1, e: "H₂SO₄ đặc lấy H và O (dạng H₂O) của đường, để lại carbon." },
          { q: "Cu tác dụng với H₂SO₄ đặc nóng. Số mol SO₂ tạo thành khi 0,2 mol Cu phản ứng hết là:", num: 0.2, tol: 0.001, unit: "mol", e: "Cu → Cu²⁺ + 2e; S⁺⁶ + 2e → S⁺⁴ ⇒ n(SO₂) = n(Cu) = 0,2 mol." },
          { q: "Khi pha loãng H₂SO₄ đặc, ta rót từ từ nước vào acid.", tf: false, e: "Sai và nguy hiểm! Phải rót từ từ acid vào nước." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 15: ĐIỆN HOÁ ===================== */
  Chem.chapter({
    id: "dienhoa", icon: "🔋", title: "Điện hoá học",
    desc: "Thế điện cực chuẩn, pin Galvani, điện phân, định luật Faraday và sự ăn mòn kim loại.",
    lessons: [
      {
        title: "Thế điện cực chuẩn & pin Galvani", level: "PT", min: 14, tags: "the dien cuc chuan cap oxi hoa khu pin Galvani suc dien dong day dien hoa",
        lead: "Một quả chanh, hai miếng kim loại khác nhau – và bạn có một chiếc pin. Bí mật nằm ở “sức đẩy electron” khác nhau của các kim loại.",
        body: `
<h2>1. Cặp oxi hoá – khử và thế điện cực chuẩn</h2>
<p>Mỗi kim loại M cùng ion của nó tạo thành <b>cặp oxi hoá – khử</b> Mⁿ⁺/M: Mⁿ⁺ + ne ⇌ M. <b>Thế điện cực chuẩn E°</b> của cặp được đo so với điện cực hydrogen chuẩn (E°(2H⁺/H₂) = 0,00 V) ở 25 °C, ion 1 M.</p>
<div class="callout key"><b>Ý nghĩa của E°</b>E° càng <b>nhỏ</b> (âm): kim loại có <b>tính khử càng mạnh</b>.<br>E° càng <b>lớn</b> (dương): ion kim loại có <b>tính oxi hoá càng mạnh</b>.<br>Quy tắc α: chất oxi hoá mạnh hơn + chất khử mạnh hơn → chất oxi hoá yếu hơn + chất khử yếu hơn.</div>
<table><tr><th>Cặp</th><th>K⁺/K</th><th>Mg²⁺/Mg</th><th>Al³⁺/Al</th><th>Zn²⁺/Zn</th><th>Fe²⁺/Fe</th><th>2H⁺/H₂</th><th>Cu²⁺/Cu</th><th>Ag⁺/Ag</th></tr>
<tr><td>E° (V)</td><td>−2,93</td><td>−2,37</td><td>−1,66</td><td>−0,76</td><td>−0,44</td><td>0,00</td><td>+0,34</td><td>+0,80</td></tr></table>
<h2>2. Pin Galvani</h2>
<p>Hai điện cực kim loại nhúng trong dung dịch muối của chúng, nối với nhau bằng <b>cầu muối</b> và dây dẫn:</p>
<ul>
<li><b>Anode (cực âm)</b>: kim loại có E° nhỏ hơn – xảy ra <b>sự oxi hoá</b>. Zn → Zn²⁺ + 2e</li>
<li><b>Cathode (cực dương)</b>: xảy ra <b>sự khử</b>. Cu²⁺ + 2e → Cu</li>
<li>Electron đi từ anode sang cathode qua dây dẫn; cầu muối giữ cho các dung dịch trung hoà điện.</li>
</ul>
<div class="eq">E°<sub>pin</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub> &nbsp;&nbsp; (Zn–Cu: 0,34 − (−0,76) = 1,10 V)</div>
<p>Chọn hai kim loại để lắp pin và xem sức điện động, chiều electron:</p>
${w("galvanic", { a: "Zn", b: "Cu" })}
<div class="callout fun"><b>Pin lithium-ion</b>Lithium có E° rất âm (−3,04 V) và rất nhẹ ⇒ pin Li-ion cho điện áp cao (~3,7 V) với khối lượng nhỏ – có mặt trong điện thoại bạn đang cầm. Giải Nobel Hoá học 2019 trao cho những người phát triển nó.</div>`,
        key: ["E° càng âm ⇒ kim loại khử càng mạnh; E° càng dương ⇒ ion oxi hoá càng mạnh.", "Pin Galvani: anode (−) oxi hoá, cathode (+) khử.", "E°pin = E°cathode − E°anode.", "Cầu muối duy trì trung hoà điện."],
        quiz: [
          { q: "Sức điện động chuẩn của pin Mg–Ag là (V):", num: 3.17, tol: 0.005, unit: "V", e: "E° = 0,80 − (−2,37) = 3,17 V." },
          { q: "Trong pin Zn–Cu, điện cực nào bị mòn dần?", o: ["Cu", "Zn", "Cả hai", "Không điện cực nào"], a: 1, e: "Zn là anode, bị oxi hoá thành Zn²⁺ tan vào dung dịch." },
          { q: "Kim loại nào khử được ion Cu²⁺ nhưng không khử được ion Zn²⁺?", o: ["Mg", "Fe", "Ag", "Al"], a: 1, e: "E°(Zn²⁺/Zn) = −0,76 < E°(Fe²⁺/Fe) = −0,44 < E°(Cu²⁺/Cu) = +0,34 ⇒ Fe khử được Cu²⁺, không khử được Zn²⁺." },
          { q: "Trong pin Galvani, electron di chuyển từ cathode sang anode qua dây dẫn.", tf: false, e: "Electron đi từ anode (cực âm, nơi oxi hoá) sang cathode (cực dương)." }
        ]
      },
      {
        title: "Điện phân & định luật Faraday", level: "PT", min: 13, tags: "dien phan nong chay dung dich Faraday ma dien",
        lead: "Pin biến hoá năng thành điện năng; điện phân làm điều ngược lại – dùng điện để “ép” phản ứng không tự xảy ra.",
        body: `
<h2>1. Điện phân là gì?</h2>
<p><b>Điện phân</b> là quá trình oxi hoá – khử xảy ra ở bề mặt điện cực khi cho dòng điện một chiều đi qua chất điện li nóng chảy hoặc dung dịch.</p>
<div class="callout key"><b>Cực trong điện phân (ngược với pin!)</b><b>Cathode (cực âm)</b>: xảy ra <b>sự khử</b> – cation về đây.<br><b>Anode (cực dương)</b>: xảy ra <b>sự oxi hoá</b> – anion về đây.<br>Mẹo chung cho cả pin và điện phân: <b>anode = oxi hoá</b>, <b>cathode = khử</b>.</div>
<h2>2. Điện phân nóng chảy</h2>
<div class="eq left">2NaCl —đpnc→ 2Na + Cl₂ &nbsp;&nbsp; 2Al₂O₃ —đpnc, cryolite→ 4Al + 3O₂</div>
<p>Dùng để điều chế kim loại mạnh (K, Na, Ca, Mg, Al) – những kim loại không thể điều chế bằng cách khác.</p>
<h2>3. Điện phân dung dịch (điện cực trơ)</h2>
<ul>
<li><b>Ở cathode</b>: ion kim loại sau Al (Zn²⁺, Fe²⁺, Cu²⁺, Ag⁺…) bị khử; nếu là ion K⁺, Na⁺, Ca²⁺, Al³⁺ thì <b>nước bị khử</b>: 2H₂O + 2e → H₂ + 2OH⁻.</li>
<li><b>Ở anode</b>: Cl⁻, Br⁻, I⁻ bị oxi hoá; nếu là SO₄²⁻, NO₃⁻ thì <b>nước bị oxi hoá</b>: 2H₂O → O₂ + 4H⁺ + 4e.</li>
</ul>
<div class="eq left">CuSO₄: 2CuSO₄ + 2H₂O → 2Cu + O₂ + 2H₂SO₄<br>NaCl (có màng ngăn): 2NaCl + 2H₂O → 2NaOH + H₂ + Cl₂</div>
<h2>4. Định luật Faraday</h2>
<div class="eq">n<sub>e</sub> = I·t / F &nbsp;&nbsp;&nbsp; m = A·I·t / (n·F) &nbsp;&nbsp; F = 96 485 C/mol</div>
<p>(I: cường độ dòng điện, A; t: thời gian, s; A: khối lượng mol; n: số electron trao đổi.)</p>
<div class="ex"><b>Ví dụ:</b> Điện phân dung dịch CuSO₄ với I = 5 A trong 1930 s. Tính khối lượng Cu bám vào cathode.
<details><summary>Xem lời giải</summary><div>n<sub>e</sub> = 5 × 1930 / 96 485 ≈ 0,1 mol ⇒ n(Cu) = 0,05 mol ⇒ m = 0,05 × 64 = <b>3,2 g</b>.</div></details></div>
<div class="callout tip"><b>Ứng dụng</b>Mạ điện (mạ vàng, bạc, chrome), tinh chế đồng (anode Cu thô, cathode Cu tinh khiết), sản xuất NaOH, Cl₂, H₂, nhôm.</div>`,
        key: ["Điện phân: cathode (−) khử, anode (+) oxi hoá.", "Điện phân nóng chảy điều chế K, Na, Ca, Mg, Al.", "Dung dịch: ion kim loại sau Al bị khử; SO₄²⁻, NO₃⁻ không điện phân (nước bị oxi hoá).", "n_e = It/F; F = 96 485 C/mol."],
        quiz: [
          { q: "Điện phân dung dịch CuSO₄ với I = 2 A trong 965 s. Khối lượng Cu (g) thu được là:", num: 0.64, tol: 0.005, unit: "g", e: "n_e = 2 × 965/96 485 = 0,02 mol ⇒ n(Cu) = 0,01 ⇒ m = 0,64 g." },
          { q: "Kim loại nào chỉ điều chế được bằng điện phân nóng chảy?", o: ["Cu", "Fe", "Al", "Ag"], a: 2, e: "Al là kim loại mạnh; công nghiệp điện phân Al₂O₃ nóng chảy (có cryolite)." },
          { q: "Điện phân dung dịch NaCl (điện cực trơ, có màng ngăn), ở cathode thu được:", o: ["Na", "Cl₂", "H₂", "O₂"], a: 2, e: "Na⁺ không bị khử trong dung dịch; nước bị khử: 2H₂O + 2e → H₂ + 2OH⁻." },
          { q: "Trong điện phân, anode là cực âm.", tf: false, e: "Trong điện phân, anode nối với cực dương của nguồn (nơi xảy ra oxi hoá)." }
        ]
      },
      {
        title: "Ăn mòn kim loại & chống ăn mòn", level: "PT", min: 10, tags: "an mon hoa hoc an mon dien hoa chong an mon phuong phap dien hoa ton sat tay",
        lead: "Mỗi năm, khoảng 1/4 – 1/5 lượng thép sản xuất ra chỉ để thay thế phần bị ăn mòn.",
        body: `
<h2>1. Ăn mòn hoá học và ăn mòn điện hoá</h2>
<p><b>Ăn mòn kim loại</b> là sự phá huỷ kim loại do tác dụng của các chất trong môi trường: M → Mⁿ⁺ + ne.</p>
<table><tr><th></th><th>Ăn mòn hoá học</th><th>Ăn mòn điện hoá</th></tr>
<tr><td>Bản chất</td><td>Electron chuyển trực tiếp đến chất oxi hoá</td><td>Hình thành pin điện, có dòng electron</td></tr>
<tr><td>Ví dụ</td><td>Thiết bị lò đốt, ống xả tiếp xúc khí nóng</td><td>Gỉ sắt trong không khí ẩm, vỏ tàu biển</td></tr></table>
<div class="callout key"><b>Điều kiện ăn mòn điện hoá (đủ cả 3)</b>① Hai điện cực khác bản chất (hai kim loại, hoặc kim loại – phi kim như Fe–C).<br>② Tiếp xúc trực tiếp hoặc qua dây dẫn.<br>③ Cùng nhúng trong dung dịch chất điện li (kể cả lớp hơi ẩm).</div>
<p>Kim loại <b>mạnh hơn</b> đóng vai trò anode và <b>bị ăn mòn</b>. Gang, thép (Fe–C) trong không khí ẩm: Fe là anode → Fe²⁺ → gỉ Fe₂O₃·nH₂O.</p>
${w("galvanic", { a: "Zn", b: "Fe" })}
<h2>2. Chống ăn mòn</h2>
<ul>
<li><b>Bảo vệ bề mặt</b>: sơn, bôi dầu mỡ, mạ (Cr, Ni, Sn, Zn).</li>
<li><b>Phương pháp điện hoá (anode hi sinh)</b>: gắn khối Zn lên vỏ tàu thép – Zn mạnh hơn bị ăn mòn thay cho Fe.</li>
<li>Dùng hợp kim chống gỉ (thép không gỉ inox: Fe–Cr–Ni).</li>
</ul>
<div class="callout tip"><b>Tôn và sắt tây</b>Tôn = sắt tráng kẽm: khi bị xước, Zn (mạnh hơn) bị ăn mòn trước, sắt vẫn được bảo vệ. Sắt tây = sắt tráng thiếc: khi bị xước, <b>sắt bị ăn mòn nhanh hơn</b> vì Fe mạnh hơn Sn.</div>`,
        key: ["Ăn mòn hoá học: e chuyển trực tiếp; điện hoá: hình thành pin.", "Điều kiện ăn mòn điện hoá: 2 điện cực khác nhau + tiếp xúc + dung dịch điện li.", "Kim loại mạnh hơn là anode, bị ăn mòn.", "Chống ăn mòn: phủ bề mặt, anode hi sinh (Zn), hợp kim."],
        quiz: [
          { q: "Để bảo vệ vỏ tàu biển bằng thép, người ta gắn vào vỏ tàu khối kim loại:", o: ["Cu", "Zn", "Sn", "Pb"], a: 1, e: "Zn mạnh hơn Fe, đóng vai trò anode hi sinh." },
          { q: "Vật làm bằng sắt tây (sắt tráng thiếc) bị xước sâu tới lớp sắt, kim loại bị ăn mòn trước là:", o: ["Sn", "Fe", "Cả hai cùng lúc", "Không bị ăn mòn"], a: 1, e: "Fe mạnh hơn Sn ⇒ Fe là anode, bị ăn mòn." },
          { q: "Nhúng thanh Zn vào dung dịch HCl có thêm vài giọt CuSO₄, khí thoát ra nhanh hơn. Nguyên nhân là:", o: ["CuSO₄ là xúc tác", "Xảy ra ăn mòn điện hoá (pin Zn–Cu)", "Nồng độ HCl tăng", "Nhiệt độ tăng"], a: 1, e: "Zn khử Cu²⁺ tạo Cu bám lên Zn ⇒ hình thành pin Zn–Cu trong dung dịch điện li ⇒ ăn mòn điện hoá nhanh." },
          { q: "Một thanh sắt nguyên chất để trong không khí khô hầu như không bị ăn mòn điện hoá.", tf: true, e: "Đúng – thiếu dung dịch chất điện li và không có điện cực thứ hai." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 16: KIM LOẠI ===================== */
  Chem.chapter({
    id: "kimloai", icon: "🔩", title: "Kim loại",
    desc: "Liên kết kim loại, tính chất chung, điều chế, hợp kim; kim loại kiềm, kiềm thổ, nhôm; kim loại chuyển tiếp và phức chất.",
    lessons: [
      {
        title: "Đại cương về kim loại", level: "PT", min: 13, tags: "lien ket kim loai tinh chat vat li hoa hoc day hoat dong",
        lead: "Vì sao kim loại sáng bóng, dẫn điện, dát mỏng được? Tất cả bắt nguồn từ “biển electron”.",
        body: `
<h2>1. Liên kết kim loại</h2>
<p>Trong tinh thể kim loại, các <b>ion dương</b> nằm ở nút mạng, còn các <b>electron hoá trị tự do</b> chuyển động trong toàn mạng như một “biển electron”. Lực hút tĩnh điện giữa ion dương và biển electron tạo nên <b>liên kết kim loại</b>.</p>
<h2>2. Tính chất vật lí chung (do electron tự do)</h2>
<ul>
<li><b>Dẫn điện</b> (Ag &gt; Cu &gt; Au &gt; Al &gt; Fe), <b>dẫn nhiệt</b>.</li>
<li><b>Ánh kim</b>: electron tự do phản xạ ánh sáng.</li>
<li><b>Tính dẻo</b>: các lớp ion trượt lên nhau mà biển electron vẫn giữ chúng lại (vàng dát được lá dày 0,1 µm).</li>
</ul>
<table><tr><th>Kỉ lục</th><th>Kim loại</th></tr>
<tr><td>Nhẹ nhất</td><td>Li (0,53 g/cm³)</td></tr><tr><td>Nặng nhất</td><td>Os (22,6 g/cm³)</td></tr>
<tr><td>Nóng chảy thấp nhất</td><td>Hg (−39 °C)</td></tr><tr><td>Nóng chảy cao nhất</td><td>W (3422 °C)</td></tr>
<tr><td>Cứng nhất</td><td>Cr</td></tr><tr><td>Dẫn điện tốt nhất</td><td>Ag</td></tr></table>
<h2>3. Tính chất hoá học chung: tính khử</h2>
<div class="eq">M → Mⁿ⁺ + ne</div>
<ol>
<li>Tác dụng với phi kim: 2Fe + 3Cl₂ → 2FeCl₃; 4Al + 3O₂ → 2Al₂O₃.</li>
<li>Tác dụng với acid (HCl, H₂SO₄ loãng): kim loại trước H giải phóng H₂.</li>
<li>Tác dụng với nước: kim loại kiềm, Ca, Sr, Ba phản ứng ở nhiệt độ thường: 2Na + 2H₂O → 2NaOH + H₂.</li>
<li>Tác dụng với dung dịch muối: kim loại mạnh (không tan trong nước) đẩy kim loại yếu: Fe + CuSO₄ → FeSO₄ + Cu.</li>
</ol>
<div class="callout key"><b>Dãy hoạt động hoá học</b>K Na Ba Ca Mg Al Zn Fe Ni Sn Pb (H) Cu Hg Ag Pt Au<br><i>“Khi Nào Bạn Cần May Áo Záp Sắt Nhớ Sang Phố Hỏi Cửa Hàng Á Phi Âu”</i></div>
${w("periodic", { mode: "cat", compact: true })}`,
        key: ["Liên kết kim loại: ion dương + biển electron tự do.", "Tính chất vật lí chung (dẫn điện, dẫn nhiệt, ánh kim, dẻo) do electron tự do.", "Tính chất hoá học chung: tính khử M → Mⁿ⁺ + ne.", "Dãy hoạt động: K Na Ba Ca Mg Al Zn Fe Ni Sn Pb H Cu Hg Ag Pt Au."],
        quiz: [
          { q: "Kim loại dẫn điện tốt nhất là:", o: ["Cu", "Au", "Ag", "Al"], a: 2, e: "Ag dẫn điện tốt nhất, sau đó là Cu, Au, Al." },
          { q: "Kim loại ở thể lỏng ở nhiệt độ thường là:", o: ["Na", "Hg", "Ga", "Cs"], a: 1, e: "Thuỷ ngân nóng chảy ở −39 °C. (Ga nóng chảy ở 29,8 °C, Cs ở 28,4 °C.)" },
          { q: "Ngâm thanh Fe vào dung dịch CuSO₄. Khi có 0,1 mol Fe phản ứng, khối lượng thanh kim loại tăng (g):", num: 0.8, tol: 0.001, unit: "g", e: "Mỗi mol Fe (56 g) tan, 1 mol Cu (64 g) bám vào ⇒ tăng 8 g/mol ⇒ 0,1 × 8 = 0,8 g." },
          { q: "Tính dẫn điện của kim loại là do các ion dương chuyển động tự do trong mạng tinh thể.", tf: false, e: "Do electron tự do; các ion dương dao động quanh nút mạng." },
          { q: "Kim loại Na cho vào dung dịch CuSO₄ sẽ đẩy được Cu ra khỏi muối.", tf: false, e: "Na phản ứng với nước trước: 2Na + 2H₂O → 2NaOH + H₂, sau đó NaOH + CuSO₄ → Cu(OH)₂↓ xanh. Không thu được Cu." }
        ]
      },
      {
        title: "Điều chế kim loại & hợp kim", level: "PT", min: 10, tags: "dieu che kim loai nhiet luyen thuy luyen dien phan hop kim gang thep",
        lead: "Hầu hết kim loại nằm trong quặng dưới dạng oxide, sulfide, muối. Luyện kim là nghệ thuật khử chúng về kim loại.",
        body: `
<h2>1. Nguyên tắc</h2>
<div class="eq">Mⁿ⁺ + ne → M &nbsp;(khử ion kim loại)</div>
<h2>2. Ba phương pháp</h2>
<table><tr><th>Phương pháp</th><th>Nội dung</th><th>Áp dụng</th></tr>
<tr><td><b>Nhiệt luyện</b></td><td>Dùng chất khử (C, CO, H₂, Al) khử oxide ở nhiệt độ cao: Fe₂O₃ + 3CO → 2Fe + 3CO₂</td><td>Kim loại trung bình, yếu (sau Al)</td></tr>
<tr><td><b>Thuỷ luyện</b></td><td>Dùng kim loại mạnh khử ion trong dung dịch: Fe + CuSO₄ → FeSO₄ + Cu</td><td>Kim loại yếu (Cu, Ag, Au)</td></tr>
<tr><td><b>Điện phân</b></td><td>Nóng chảy (K → Al) hoặc dung dịch (sau Al)</td><td>Mọi kim loại; bắt buộc với K, Na, Ca, Mg, Al</td></tr></table>
<div class="callout fun"><b>Phản ứng nhiệt nhôm</b>2Al + Fe₂O₃ → Al₂O₃ + 2Fe toả nhiệt cực mạnh (&gt; 2000 °C), sắt nóng chảy – dùng để hàn đường ray tàu hoả.</div>
<h2>3. Hợp kim</h2>
<p><b>Hợp kim</b> là vật liệu kim loại có chứa một kim loại cơ bản và một số kim loại hoặc phi kim khác. Hợp kim thường cứng hơn, bền hơn, nóng chảy thấp hơn và dẫn điện kém hơn kim loại nguyên chất.</p>
<table><tr><th>Hợp kim</th><th>Thành phần</th><th>Ứng dụng</th></tr>
<tr><td>Gang</td><td>Fe + 2–5% C</td><td>Đúc bệ máy, ống dẫn</td></tr>
<tr><td>Thép</td><td>Fe + &lt; 2% C</td><td>Xây dựng, chế tạo máy</td></tr>
<tr><td>Inox</td><td>Fe – Cr – Ni</td><td>Dụng cụ nhà bếp, y tế</td></tr>
<tr><td>Duralumin</td><td>Al – Cu – Mg – Mn</td><td>Máy bay, ô tô</td></tr>
<tr><td>Đồng thau</td><td>Cu – Zn</td><td>Nhạc cụ, chi tiết máy</td></tr>
<tr><td>Đồng thiếc (đồng điếu)</td><td>Cu – Sn</td><td>Trống đồng, tượng</td></tr></table>`,
        key: ["Điều chế kim loại = khử ion kim loại.", "Nhiệt luyện (C, CO, H₂, Al) – kim loại sau Al; thuỷ luyện – kim loại yếu; điện phân – mọi kim loại.", "Gang 2–5% C, thép < 2% C; hợp kim cứng hơn, bền hơn kim loại nguyên chất."],
        quiz: [
          { q: "Phương pháp nào điều chế được Na?", o: ["Nhiệt luyện Na₂O bằng CO", "Thuỷ luyện", "Điện phân NaCl nóng chảy", "Điện phân dung dịch NaCl"], a: 2, e: "Na là kim loại mạnh, chỉ điều chế bằng điện phân nóng chảy." },
          { q: "Khí CO khử được oxide nào sau đây ở nhiệt độ cao?", o: ["Al₂O₃", "MgO", "CuO", "CaO"], a: 2, e: "CO chỉ khử được oxide của kim loại đứng sau Al." },
          { q: "Khử hoàn toàn 16 g Fe₂O₃ bằng CO. Khối lượng Fe (g) thu được là:", num: 11.2, tol: 0.001, unit: "g", e: "n(Fe₂O₃) = 0,1 mol ⇒ n(Fe) = 0,2 mol ⇒ 11,2 g." },
          { q: "Thép là hợp kim của sắt với carbon chứa từ 2% đến 5% carbon.", tf: false, e: "Đó là gang. Thép chứa dưới 2% C." }
        ]
      },
      {
        title: "Kim loại nhóm IA, IIA & nhôm", level: "PT", min: 13, tags: "kim loai kiem kiem tho nhom nuoc cung mau ngon lua luong tinh",
        lead: "Sodium cắt được bằng dao, phải ngâm trong dầu hoả. Nhôm thì ngược lại – bền đến mức làm vỏ máy bay.",
        body: `
${w("periodic", { only: [3, 11, 19, 37, 55, 87, 4, 12, 20, 38, 56, 88, 13], highlight: [11, 12, 13, 20], compact: true, noControls: true, title: "Nhóm IA, IIA và nhôm" })}
<h2>1. Kim loại kiềm (IA)</h2>
<ul>
<li>Cấu hình <b>ns¹</b> ⇒ tính khử <b>rất mạnh</b>, tăng từ Li đến Cs. Mềm, nhẹ, nóng chảy thấp.</li>
<li>Tác dụng mãnh liệt với nước: 2Na + 2H₂O → 2NaOH + H₂↑ (K, Rb, Cs gây nổ). <b>Bảo quản trong dầu hoả</b>.</li>
<li><b>Màu ngọn lửa</b>: Li đỏ tía, Na vàng, K tím nhạt – dùng làm pháo hoa.</li>
</ul>
${w("atom", { Z: 11 })}
<h2>2. Kim loại kiềm thổ (IIA) & nước cứng</h2>
<ul>
<li>Cấu hình <b>ns²</b>, tính khử mạnh (kém kiềm). Ca, Sr, Ba tác dụng với nước ở nhiệt độ thường; Mg phản ứng chậm với nước nóng; Be không phản ứng.</li>
<li>Màu ngọn lửa: Ca đỏ cam (đỏ gạch), Sr đỏ son, Ba lục vàng.</li>
<li><b>Nước cứng</b>: chứa nhiều Ca²⁺, Mg²⁺. Gây đóng cặn ấm, giảm tác dụng xà phòng.
<br>– <b>Tạm thời</b> (Ca(HCO₃)₂, Mg(HCO₃)₂): đun sôi: Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O.
<br>– <b>Vĩnh cửu</b> (CaCl₂, MgSO₄…): dùng Na₂CO₃, Na₃PO₄ hoặc nhựa trao đổi ion.</li>
</ul>
<h2>3. Nhôm Al</h2>
<ul>
<li>Nhẹ (2,7 g/cm³), dẫn điện tốt, bền trong không khí nhờ <b>lớp Al₂O₃ mỏng, bền</b> bảo vệ.</li>
<li>Al₂O₃ và Al(OH)₃ <b>lưỡng tính</b>: Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O; Al(OH)₃ + NaOH → Na[Al(OH)₄].</li>
<li>Al tan trong dung dịch kiềm: 2Al + 2NaOH + 6H₂O → 2Na[Al(OH)₄] + 3H₂↑.</li>
<li>Sản xuất: điện phân Al₂O₃ nóng chảy (từ quặng bauxite) có cryolite Na₃AlF₆ để hạ nhiệt độ nóng chảy.</li>
</ul>`,
        key: ["IA: ns¹, khử rất mạnh, tác dụng mạnh với nước, bảo quản trong dầu hoả.", "Màu ngọn lửa: Li đỏ tía, Na vàng, K tím, Ca đỏ cam, Ba lục vàng.", "Nước cứng tạm thời (HCO₃⁻) – đun sôi; vĩnh cửu – Na₂CO₃, Na₃PO₄, trao đổi ion.", "Al bền nhờ lớp Al₂O₃; Al₂O₃, Al(OH)₃ lưỡng tính."],
        quiz: [
          { q: "Kim loại kiềm được bảo quản bằng cách:", o: ["Ngâm trong nước", "Ngâm trong dầu hoả", "Để ngoài không khí", "Ngâm trong ethanol"], a: 1, e: "Dầu hoả không phản ứng và ngăn kim loại tiếp xúc với O₂, hơi nước." },
          { q: "Đốt muối của kim loại nào cho ngọn lửa màu vàng?", o: ["Li", "Na", "K", "Ca"], a: 1, e: "Ngọn lửa sodium có màu vàng đặc trưng (vạch D 589 nm – cũng là màu đèn đường cao áp sodium)." },
          { q: "Nước cứng tạm thời có thể làm mềm bằng cách:", o: ["Đun sôi", "Thêm NaCl", "Lọc qua giấy", "Thêm HCl"], a: 0, e: "Ca(HCO₃)₂ → CaCO₃↓ + CO₂ + H₂O khi đun sôi." },
          { q: "Cho 2,7 g Al tác dụng hết với dung dịch NaOH dư. Thể tích H₂ (đkc, L) là:", num: 3.7185, tol: 0.003, unit: "L", hint: "2Al → 3H₂", e: "n(Al) = 0,1 mol ⇒ n(H₂) = 0,15 mol ⇒ V = 0,15 × 24,79 = 3,7185 L." },
          { q: "Al(OH)₃ tan được trong cả dung dịch HCl và dung dịch NaOH.", tf: true, e: "Đúng – Al(OH)₃ là hydroxide lưỡng tính." }
        ]
      },
      {
        title: "Kim loại chuyển tiếp & phức chất", level: "PT", min: 13, tags: "kim loai chuyen tiep day thu nhat sat dong crom phuc chat phoi tu so phoi tri",
        lead: "Màu xanh của đồng sulfate, đỏ của hồng ngọc, lục của ngọc lục bảo – tất cả đều nhờ ion kim loại chuyển tiếp.",
        body: `
<h2>1. Kim loại chuyển tiếp dãy thứ nhất (Sc → Cu)</h2>
<p>Các nguyên tố khối d, electron được điền vào phân lớp <b>3d</b>. Đặc điểm: nhiều số oxi hoá, hợp chất thường <b>có màu</b>, nhiều chất là <b>xúc tác</b> (Fe trong Haber, V₂O₅ trong sản xuất H₂SO₄), tạo được <b>phức chất</b>.</p>
${w("econfig", { Z: 26 })}
<h2>2. Sắt Fe – [Ar]3d⁶4s²</h2>
<ul>
<li>Fe → Fe²⁺ (3d⁶) hoặc Fe³⁺ (3d⁵ – bán bão hoà, bền hơn).</li>
<li>Fe tác dụng với HCl, H₂SO₄ loãng → Fe²⁺; với Cl₂, HNO₃, H₂SO₄ đặc nóng → Fe³⁺.</li>
<li>Fe(OH)₂ trắng hơi xanh → để ngoài không khí hoá Fe(OH)₃ nâu đỏ: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.</li>
<li>Nhận biết Fe³⁺: tạo màu đỏ máu với SCN⁻.</li>
</ul>
<h2>3. Đồng Cu – [Ar]3d¹⁰4s¹ và Chromium Cr – [Ar]3d⁵4s¹</h2>
<p>Hai trường hợp “ngoại lệ” trong cấu hình electron (phân lớp d bão hoà hoặc bán bão hoà bền hơn). Cr cứng nhất, dùng mạ và chế tạo inox; các hợp chất Cr(VI) như K₂Cr₂O₇ (da cam) là chất oxi hoá mạnh, rất độc.</p>
<h2>4. Phức chất</h2>
<p><b>Phức chất</b> gồm <b>nguyên tử/ion trung tâm</b> (thường là kim loại chuyển tiếp) liên kết với các <b>phối tử</b> (phân tử hoặc ion có cặp e tự do: H₂O, NH₃, Cl⁻, CN⁻…) bằng <b>liên kết cho – nhận</b>. Số liên kết σ từ phối tử đến trung tâm là <b>số phối trí</b>.</p>
<table><tr><th>Phức chất</th><th>Số phối trí</th><th>Hình học</th><th>Màu</th></tr>
<tr><td>[Cu(H₂O)₆]²⁺</td><td>6</td><td>Bát diện</td><td>Xanh lam</td></tr>
<tr><td>[Cu(NH₃)₄(H₂O)₂]²⁺</td><td>6</td><td>Bát diện (lệch)</td><td>Xanh đậm</td></tr>
<tr><td>[Ag(NH₃)₂]⁺</td><td>2</td><td>Đường thẳng</td><td>Không màu</td></tr>
<tr><td>[Ni(CO)₄]</td><td>4</td><td>Tứ diện</td><td>Không màu (chất lỏng)</td></tr></table>
<div class="eq left">Cu(OH)₂↓ (xanh) + 4NH₃ + 2H₂O → [Cu(NH₃)₄(H₂O)₂](OH)₂ (dung dịch xanh lam đậm)</div>
<div class="callout fun"><b>Phức chất trong cơ thể</b>Hemoglobin là phức của Fe²⁺ với vòng porphyrin; chlorophyll (diệp lục) là phức của Mg²⁺; vitamin B₁₂ là phức của Co. CO gây ngộ độc vì liên kết với Fe trong hemoglobin bền hơn O₂ khoảng 200 lần.</div>`,
        key: ["Kim loại chuyển tiếp: điền e vào phân lớp d; nhiều số oxi hoá, hợp chất có màu, xúc tác.", "Fe: Fe²⁺ (3d⁶), Fe³⁺ (3d⁵, bền hơn); Fe(OH)₂ trắng xanh → Fe(OH)₃ nâu đỏ.", "Cu: 3d¹⁰4s¹; Cr: 3d⁵4s¹.", "Phức chất: trung tâm + phối tử (liên kết cho – nhận); số phối trí thường 2, 4, 6."],
        quiz: [
          { q: "Cấu hình electron của ion Fe³⁺ (Z = 26) là:", o: ["[Ar]3d⁶", "[Ar]3d⁵", "[Ar]3d³4s²", "[Ar]3d⁴4s¹"], a: 1, e: "Fe [Ar]3d⁶4s² mất 2 e ở 4s rồi 1 e ở 3d ⇒ [Ar]3d⁵." },
          { q: "Số phối trí của Cu trong phức [Cu(NH₃)₄(H₂O)₂]²⁺ là:", num: 6, tol: 0, e: "4 phối tử NH₃ + 2 phối tử H₂O = 6 liên kết cho – nhận." },
          { q: "Nhỏ dung dịch NaOH vào dung dịch FeCl₃ thấy kết tủa màu:", o: ["Trắng xanh", "Xanh lam", "Nâu đỏ", "Vàng"], a: 2, e: "FeCl₃ + 3NaOH → Fe(OH)₃↓ (nâu đỏ) + 3NaCl." },
          { q: "Trong phức chất, liên kết giữa phối tử và ion trung tâm là liên kết cho – nhận, cặp electron do phối tử cung cấp.", tf: true, e: "Đúng – phối tử là base Lewis, ion trung tâm là acid Lewis." },
          { q: "Khi tạo ion, nguyên tử Fe mất electron ở phân lớp 3d trước 4s.", tf: false, e: "Electron 4s bị mất trước (dù được điền trước 3d)." }
        ]
      }
    ]
  });
})();
