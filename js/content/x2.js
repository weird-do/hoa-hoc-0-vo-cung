/* BỔ SUNG 2: Cân bằng trong dung dịch (đệm, Ksp, Lewis & phức); Kp – bảng ICE; nguyên lí III & ΔG(T);
 * pin – acquy – pin nhiên liệu; năng lượng hạt nhân & tác dụng sinh học của bức xạ */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== MỞ RỘNG: CÂN BẰNG HOÁ HỌC ===================== */
  Chem.extendChapter("canbang", [
    {
      title: "Kp, thương số phản ứng Q & bảng ICE", level: "DC", min: 16, tags: "Kp Kc thuong so phan ung Q bang ICE can bang di the bien doi hang so can bang nhan dao chieu",
      lead: "Biết K là biết đích đến. Biết Q là biết mình đang ở đâu trên đường đi.",
      body: `
<h2>1. Kc và Kp</h2>
<p>Với cân bằng khí, có thể viết hằng số theo áp suất riêng phần (bar). Liên hệ:</p>
<div class="eq">K<sub>p</sub> = K<sub>c</sub> · (RT)<sup>Δn</sup> &nbsp;&nbsp; R = 0,08314 L·bar/(mol·K), Δn = Σn(khí sản phẩm) − Σn(khí chất đầu)</div>
<p><b>Cân bằng dị thể</b>: chất rắn và chất lỏng nguyên chất không có mặt trong biểu thức K. Ví dụ CaCO₃(s) ⇌ CaO(s) + CO₂(g): K<sub>p</sub> = P(CO₂).</p>
<h2>2. Thao tác với K</h2>
<table><tr><th>Thao tác với phương trình</th><th>K mới</th></tr>
<tr><td>Đảo chiều</td><td>1/K</td></tr><tr><td>Nhân mọi hệ số với n</td><td>K<sup>n</sup></td></tr>
<tr><td>Cộng hai phương trình</td><td>K₁ · K₂</td></tr></table>
<h2>3. Thương số phản ứng Q</h2>
<p>Q có cùng dạng biểu thức với K nhưng dùng nồng độ (áp suất) <b>tại thời điểm bất kì</b>.</p>
<ul><li>Q &lt; K ⇒ phản ứng diễn ra theo chiều <b>thuận</b>.</li><li>Q &gt; K ⇒ diễn ra theo chiều <b>nghịch</b>.</li><li>Q = K ⇒ hệ đang ở cân bằng.</li></ul>
<h2>4. Bảng ICE (Initial – Change – Equilibrium)</h2>
<div class="ex"><b>Ví dụ:</b> H₂(g) + I₂(g) ⇌ 2HI(g), K<sub>c</sub> = 54,3 ở 430 °C. Ban đầu [H₂] = [I₂] = 0,500 M.<br>
<table><tr><th></th><th>H₂</th><th>I₂</th><th>HI</th></tr><tr><td>Ban đầu</td><td>0,500</td><td>0,500</td><td>0</td></tr><tr><td>Biến đổi</td><td>−x</td><td>−x</td><td>+2x</td></tr><tr><td>Cân bằng</td><td>0,500 − x</td><td>0,500 − x</td><td>2x</td></tr></table>
(2x)²/(0,500 − x)² = 54,3 ⇒ 2x/(0,500 − x) = 7,37 ⇒ x ≈ 0,393<br>⇒ [HI] ≈ 0,787 M; [H₂] = [I₂] ≈ 0,107 M.</div>
${w("equilibrium", { rxn: "hi" })}
<div class="callout tip"><b>Xấp xỉ “x nhỏ”</b>Khi K rất nhỏ (ví dụ K &lt; 10⁻⁴ so với nồng độ đầu), có thể coi c − x ≈ c để tránh giải phương trình bậc hai. Kiểm tra lại: x/c &lt; 5% thì chấp nhận.</div>`,
      key: ["Kp = Kc(RT)^Δn; chất rắn, lỏng nguyên chất không vào biểu thức K.", "Đảo chiều → 1/K; nhân hệ số n → Kⁿ; cộng → K₁K₂.", "Q < K: thuận; Q > K: nghịch; Q = K: cân bằng.", "Bảng ICE: ban đầu – biến đổi – cân bằng."],
      quiz: [
        { q: "N₂ + 3H₂ ⇌ 2NH₃ có Kc = 0,105 ở 472 °C (745 K). Tính Kp (theo bar).", num: 2.74e-5, tol: 0.03, e: "Δn = −2 ⇒ Kp = 0,105 × (0,08314 × 745)⁻² ≈ 2,74 × 10⁻⁵." },
        { q: "Phản ứng A ⇌ B có K = 4,0. Hằng số cân bằng của B ⇌ A là:", num: 0.25, tol: 0.001, e: "Đảo chiều ⇒ 1/K = 0,25." },
        { q: "Với N₂O₄ ⇌ 2NO₂ (Kc = 4,6 × 10⁻³), tại một thời điểm Q = 1,0 × 10⁻². Phản ứng sẽ:", o: ["Diễn ra theo chiều thuận", "Diễn ra theo chiều nghịch", "Đã cân bằng", "Không xác định được"], a: 1, e: "Q > K ⇒ quá nhiều sản phẩm ⇒ chuyển dịch theo chiều nghịch." },
        { q: "Biểu thức Kp của CaCO₃(s) ⇌ CaO(s) + CO₂(g) là:", o: ["P(CO₂)·[CaO]/[CaCO₃]", "P(CO₂)", "1/P(CO₂)", "[CaO]·P(CO₂)"], a: 1, e: "Chất rắn nguyên chất có hoạt độ bằng 1." },
        { q: "Nếu nhân mọi hệ số của phương trình với 2 thì K mới bằng 2K.", tf: false, e: "K mới bằng K²." }
      ]
    }
  ]);

  /* ===================== CÂN BẰNG TRONG DUNG DỊCH ===================== */
  Chem.chapter({
    id: "canbangdd", icon: "⚗️", title: "Cân bằng trong dung dịch nước",
    desc: "Dung dịch đệm và phương trình Henderson–Hasselbalch, acid đa chức, tích số tan Ksp và kết tủa, acid–base Lewis và cân bằng tạo phức.",
    lessons: [
      {
        title: "Dung dịch đệm & acid đa chức", level: "DC", min: 16, tags: "dung dich dem buffer Henderson Hasselbalch kha nang dem mau acid da chuc da nac H3PO4 H2CO3 luong tinh",
        lead: "Máu của bạn luôn có pH 7,35 – 7,45 dù bạn vừa uống nước chanh hay chạy bộ đến hụt hơi. Bí mật: dung dịch đệm.",
        body: `
<h2>1. Dung dịch đệm là gì?</h2>
<p>Hỗn hợp một <b>acid yếu và base liên hợp</b> của nó (hoặc base yếu và acid liên hợp) với nồng độ đáng kể. Thêm H⁺ ⇒ base liên hợp “hút” lấy; thêm OH⁻ ⇒ acid yếu trung hoà. pH chỉ đổi rất ít.</p>
<div class="eq left">CH₃COO⁻ + H⁺ → CH₃COOH<br>CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O</div>
<div class="eq">pH = pK<sub>a</sub> + log([A⁻] / [HA]) &nbsp;&nbsp; (Henderson–Hasselbalch)</div>
${w("buffer", { sys: "ac" }, "Kéo thanh “Thêm HCl/NaOH”: đường xanh (đệm) gần như nằm ngang, đường đỏ (nước) nhảy vọt.")}
<h2>2. Khả năng đệm</h2>
<ul>
<li>Đệm hiệu quả nhất trong khoảng <b>pH = pK<sub>a</sub> ± 1</b> ⇒ chọn cặp có pK<sub>a</sub> gần pH mong muốn.</li>
<li>Nồng độ các dạng càng lớn ⇒ khả năng đệm càng lớn. Khi một dạng bị dùng hết, đệm “sụp đổ”.</li>
</ul>
<div class="callout fun"><b>Đệm trong máu</b>H₂CO₃/HCO₃⁻ có pK<sub>a</sub> hiệu dụng ≈ 6,1 ở 37 °C. Với pH 7,4: [HCO₃⁻]/[H₂CO₃] = 10^(7,4 − 6,1) ≈ 20. Phổi điều chỉnh CO₂, thận điều chỉnh HCO₃⁻ – hệ đệm “mở” hiệu quả hơn nhiều so với trong ống nghiệm.</div>
<h2>3. Acid đa chức</h2>
<p>Acid nhường nhiều H⁺ theo từng nấc, mỗi nấc khó hơn nấc trước (K<sub>a1</sub> ≫ K<sub>a2</sub> ≫ K<sub>a3</sub>):</p>
<table><tr><th>Acid</th><th>pK<sub>a1</sub></th><th>pK<sub>a2</sub></th><th>pK<sub>a3</sub></th></tr>
<tr><td>H₃PO₄</td><td>2,1</td><td>7,2</td><td>12,3</td></tr>
<tr><td>H₂CO₃ (CO₂ + H₂O)</td><td>6,35</td><td>10,33</td><td>—</td></tr>
<tr><td>H₂S</td><td>7,0</td><td><tr><td>H₂S</td><td>7,0</td><td>≈ 14 (tranh cãi)</td><td>—</td></tr>gt; 14 (rất nhỏ, khó đo)</td><td>—</td></tr></table>
<ul>
<li>pH của dung dịch acid đa chức chủ yếu do <b>nấc thứ nhất</b> quyết định.</li>
<li>Ion lưỡng tính (HCO₃⁻, H₂PO₄⁻, HPO₄²⁻): pH ≈ (pK<sub>a1</sub> + pK<sub>a2</sub>)/2 ⇒ dung dịch NaHCO₃ có pH ≈ 8,3.</li>
<li>Cặp H₂PO₄⁻/HPO₄²⁻ (pK<sub>a</sub> 7,2) là đệm chính bên trong tế bào.</li>
</ul>`,
      key: ["Đệm = acid yếu + base liên hợp với lượng đáng kể.", "pH = pKa + log([A⁻]/[HA]); đệm tốt nhất ở pKa ± 1.", "Máu: H₂CO₃/HCO₃⁻, tỉ lệ ~1 : 20 ở pH 7,4.", "Acid đa chức: Ka1 ≫ Ka2; pH do nấc 1; ion lưỡng tính pH ≈ (pKa1 + pKa2)/2."],
      quiz: [
        { q: "pH của dung dịch CH₃COOH 0,10 M + CH₃COONa 0,20 M (pKa = 4,76) là:", num: 5.06, tol: 0.005, e: "pH = 4,76 + log(0,20/0,10) = 4,76 + 0,30 = 5,06." },
        { q: "Ở pH 7,4 và pKa = 6,1, tỉ lệ [HCO₃⁻]/[H₂CO₃] trong máu xấp xỉ:", num: 20, tol: 0.05, e: "10^(7,4 − 6,1) = 10^1,3 ≈ 20." },
        { q: "Để pha đệm pH ≈ 9,3, nên chọn cặp nào?", o: ["CH₃COOH/CH₃COO⁻ (pKa 4,76)", "H₂PO₄⁻/HPO₄²⁻ (pKa 7,2)", "NH₄⁺/NH₃ (pKa 9,25)", "HCl/Cl⁻"], a: 2, e: "Chọn cặp có pKa gần pH cần đệm." },
        { q: "pH gần đúng của dung dịch NaHCO₃ (pKa1 = 6,35; pKa2 = 10,33) là:", num: 8.34, tol: 0.01, e: "(6,35 + 10,33)/2 = 8,34." },
        { q: "Dung dịch đệm có thể chịu được lượng acid thêm vào bất kì mà pH không đổi.", tf: false, e: "Khả năng đệm có hạn: khi base liên hợp bị dùng hết, pH giảm mạnh." }
      ]
      },
      {
        title: "Tích số tan Ksp, kết tủa & hiệu ứng ion chung", level: "DC", min: 15, tags: "tich so tan Ksp do tan mol ket tua Q hieu ung ion chung ket tua chon loc anh huong pH",
        lead: "“Không tan” chỉ là cách nói. AgCl vẫn tan – khoảng 1,9 mg trong một lít nước. Ksp cho ta con số chính xác.",
        body: `
<h2>1. Tích số tan</h2>
<p>Với muối ít tan M<sub>m</sub>X<sub>n</sub>(s) ⇌ mM<sup>n+</sup>(aq) + nX<sup>m−</sup>(aq):</p>
<div class="eq">K<sub>sp</sub> = [M]<sup>m</sup>·[X]<sup>n</sup> &nbsp;&nbsp; độ tan mol s: K<sub>sp</sub> = (ms)<sup>m</sup>(ns)<sup>n</sup></div>
<table><tr><th>Muối</th><th>K<sub>sp</sub> (25 °C)</th><th>Liên hệ</th><th>s (mol/L)</th></tr>
<tr><td>AgCl</td><td>1,8 × 10⁻¹⁰</td><td>s²</td><td>1,3 × 10⁻⁵</td></tr>
<tr><td>BaSO₄</td><td>1,1 × 10⁻¹⁰</td><td>s²</td><td>1,0 × 10⁻⁵</td></tr>
<tr><td>CaF₂</td><td>3,9 × 10⁻¹¹</td><td>4s³</td><td>2,1 × 10⁻⁴</td></tr>
<tr><td>Ag₂CrO₄</td><td>1,1 × 10⁻¹²</td><td>4s³</td><td>6,5 × 10⁻⁵</td></tr></table>
<div class="callout warn"><b>Cẩn thận khi so sánh</b>K<sub>sp</sub> nhỏ hơn chưa chắc tan ít hơn nếu hai muối có kiểu công thức khác nhau: Ag₂CrO₄ có K<sub>sp</sub> nhỏ hơn AgCl nhưng lại tan nhiều hơn (6,5 × 10⁻⁵ so với 1,3 × 10⁻⁵ mol/L).</div>
<h2>2. Điều kiện kết tủa</h2>
<p>Tính Q (cùng dạng với K<sub>sp</sub>) ngay sau khi trộn: <b>Q &gt; K<sub>sp</sub> ⇒ kết tủa</b>; Q &lt; K<sub>sp</sub> ⇒ không kết tủa. Nhớ tính lại nồng độ sau khi pha trộn (thể tích tăng).</p>
${w("ksp", { salt: "AgCl" })}
<h2>3. Hiệu ứng ion chung & pH</h2>
<ul>
<li>Thêm ion chung (Cl⁻ vào dung dịch AgCl) ⇒ cân bằng chuyển trái ⇒ <b>độ tan giảm</b> mạnh. Ứng dụng: rửa kết tủa bằng dung dịch chứa ion chung để giảm hao hụt.</li>
<li>Muối có anion là base (OH⁻, CO₃²⁻, F⁻, S²⁻) tan nhiều hơn trong acid: CaCO₃ tan trong giấm, Mg(OH)₂ tan trong HCl. Mưa acid ăn mòn tượng đá vôi; men răng (hydroxyapatite) bị acid trong miệng hoà tan – fluoride thay OH⁻ tạo fluorapatite bền hơn.</li>
<li><b>Kết tủa chọn lọc</b>: thêm từ từ thuốc thử, ion có Q vượt K<sub>sp</sub> trước sẽ kết tủa trước – nền tảng của phân tích định tính cation.</li>
</ul>`,
      key: ["Ksp = [M]^m[X]^n; s tính từ Ksp theo kiểu công thức.", "So sánh độ tan bằng s, không bằng Ksp khi kiểu công thức khác nhau.", "Q > Ksp ⇒ kết tủa.", "Ion chung làm giảm độ tan; anion base tan tốt hơn trong acid."],
      quiz: [
        { q: "Độ tan mol của AgCl (Ksp = 1,8 × 10⁻¹⁰) trong nước nguyên chất là:", num: 1.34e-5, tol: 0.02, unit: "mol/L", e: "s = √(1,8 × 10⁻¹⁰) ≈ 1,34 × 10⁻⁵ M." },
        { q: "Độ tan của CaF₂ là 2,1 × 10⁻⁴ mol/L. Ksp của CaF₂ là:", num: 3.7e-11, tol: 0.03, e: "Ksp = 4s³ = 4 × (2,1 × 10⁻⁴)³ ≈ 3,7 × 10⁻¹¹." },
        { q: "Trộn thể tích bằng nhau AgNO₃ 2,0 × 10⁻⁴ M và NaCl 2,0 × 10⁻⁴ M. Có kết tủa AgCl không?", o: ["Có, vì Q = 1,0 × 10⁻⁸ > Ksp", "Không, vì Q < Ksp", "Có, vì Q = 4,0 × 10⁻⁸ > Ksp", "Không xác định được"], a: 0, e: "Sau trộn mỗi ion 1,0 × 10⁻⁴ M ⇒ Q = 1,0 × 10⁻⁸ > 1,8 × 10⁻¹⁰." },
        { q: "Độ tan mol của PbI₂ (Ksp = 9,8 × 10⁻⁹) là:", num: 1.35e-3, tol: 0.02, unit: "mol/L", e: "Ksp = 4s³ ⇒ s = (9,8 × 10⁻⁹/4)^(1/3) ≈ 1,35 × 10⁻³ M." },
        { q: "Thêm NaCl vào dung dịch bão hoà AgCl làm độ tan của AgCl tăng.", tf: false, e: "Hiệu ứng ion chung làm độ tan giảm." }
      ]
      },
      {
        title: "Acid – base Lewis & cân bằng tạo phức", level: "DC", min: 14, tags: "acid base Lewis cap electron adduct hang so tao phuc Kf hidroxide luong tinh ion kim loai hydrat hoa HSAB",
        lead: "Brønsted nói về proton. Lewis nói về cặp electron – và mở rộng khái niệm acid sang cả những chất không có hydrogen.",
        body: `
<h2>1. Định nghĩa Lewis (1923)</h2>
<p><b>Acid Lewis</b> nhận cặp electron; <b>base Lewis</b> cho cặp electron. Sản phẩm là <b>adduct</b> có liên kết cho – nhận.</p>
<div class="eq left">BF₃ + :NH₃ → F₃B←NH₃<br>Cu²⁺ + 4 :NH₃ → [Cu(NH₃)₄]²⁺<br>CO₂ + OH⁻ → HCO₃⁻</div>
<p>Mọi base Brønsted đều là base Lewis (phải có cặp electron để nhận H⁺); nhưng acid Lewis bao gồm cả BF₃, AlCl₃, các ion kim loại, CO₂, SO₃ – không cần H.</p>
<h2>2. Ion kim loại hydrat hoá có tính acid</h2>
<p>Ion nhỏ, điện tích cao kéo mạnh electron của nước phối trí ⇒ giải phóng H⁺:</p>
<div class="eq">[Fe(H₂O)₆]³⁺ ⇌ [Fe(H₂O)₅(OH)]²⁺ + H⁺ &nbsp;&nbsp; pK<sub>a</sub> ≈ 2,2</div>
<p>Vì vậy dung dịch FeCl₃, Al₂(SO₄)₃ có tính acid rõ rệt – mạnh ngang acetic acid hoặc hơn.</p>
<h2>3. Hằng số tạo phức K<sub>f</sub></h2>
<div class="eq">Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ &nbsp;&nbsp; K<sub>f</sub> = 1,7 × 10⁷</div>
<p>Kết hợp với K<sub>sp</sub>: AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻ có K = K<sub>sp</sub>·K<sub>f</sub> = 1,8 × 10⁻¹⁰ × 1,7 × 10⁷ ≈ 3,1 × 10⁻³ – đủ lớn để AgCl tan trong ammonia đặc, trong khi AgI (K<sub>sp</sub> ≈ 8,5 × 10⁻¹⁷) thì không. Đây là cách phân biệt các kết tủa bạc halide.</p>
<h2>4. Hydroxide lưỡng tính</h2>
<div class="eq left">Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O<br>Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻</div>
<p>Al(OH)₃, Zn(OH)₂, Cr(OH)₃ tan trong cả acid lẫn base mạnh – dùng để tách Al³⁺ khỏi Fe³⁺ (Fe(OH)₃ không tan trong kiềm dư).</p>
<div class="callout tip"><b>Acid – base cứng, mềm (HSAB, Pearson)</b>Acid cứng (nhỏ, điện tích cao: H⁺, Li⁺, Mg²⁺, Al³⁺) ưa base cứng (F⁻, OH⁻, H₂O); acid mềm (lớn, dễ phân cực: Ag⁺, Hg²⁺, Pb²⁺) ưa base mềm (I⁻, S²⁻, CN⁻). Vì thế thuỷ ngân và chì liên kết chặt với nhóm –SH trong protein – một lí do chúng độc.</div>`,
      key: ["Acid Lewis nhận cặp e, base Lewis cho cặp e.", "Ion kim loại nhỏ, điện tích cao có tính acid khi hydrat hoá.", "Kf đo độ bền phức; K(hoà tan qua phức) = Ksp·Kf.", "Al(OH)₃, Zn(OH)₂ lưỡng tính.", "HSAB: cứng – cứng, mềm – mềm."],
      quiz: [
        { q: "Trong phản ứng BF₃ + NH₃ → F₃B–NH₃, acid Lewis là:", o: ["NH₃", "BF₃", "Cả hai", "Không có"], a: 1, e: "BF₃ thiếu electron, nhận cặp electron của N." },
        { q: "Tính hằng số K của AgCl(s) + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻ (Ksp = 1,8 × 10⁻¹⁰; Kf = 1,7 × 10⁷).", num: 3.06e-3, tol: 0.03, e: "K = Ksp × Kf ≈ 3,1 × 10⁻³." },
        { q: "Hydroxide nào tan được trong dung dịch NaOH dư?", o: ["Fe(OH)₃", "Mg(OH)₂", "Al(OH)₃", "Cu(OH)₂"], a: 2, e: "Al(OH)₃ lưỡng tính, tạo [Al(OH)₄]⁻." },
        { q: "Mọi base Brønsted đều là base Lewis.", tf: true, e: "Muốn nhận H⁺ phải có cặp electron tự do để tạo liên kết." },
        { q: "Dung dịch FeCl₃ có môi trường:", o: ["Acid", "Trung tính", "Base", "Tuỳ nồng độ, luôn trung tính"], a: 0, e: "[Fe(H₂O)₆]³⁺ là acid yếu, pKa ≈ 2,2." }
      ]
      }
    ]
  });

  /* ===================== MỞ RỘNG: NHIỆT ĐỘNG HỌC ===================== */
  Chem.extendChapter("nhietdong", [
    {
      title: "Nguyên lí III, entropy chuẩn & ΔG theo nhiệt độ", level: "DC", min: 15, tags: "nguyen li III entropy tuyet doi entropy chuan Boltzmann nguyen li II vu tru nhiet do dao chieu phan ung ghep cap ATP",
      lead: "Ở 0 K, một tinh thể hoàn hảo chỉ có đúng một cách sắp xếp. Từ đó, ta đo được entropy tuyệt đối của mọi chất.",
      body: `
<h2>1. Ba nguyên lí trong một trang</h2>
<ul>
<li><b>Nguyên lí II</b>: mọi quá trình tự diễn biến làm entropy của vũ trụ tăng: ΔS<sub>vũ trụ</sub> = ΔS<sub>hệ</sub> + ΔS<sub>môi trường</sub> &gt; 0, với ΔS<sub>môi trường</sub> = −ΔH<sub>hệ</sub>/T.</li>
<li><b>Nguyên lí III</b>: entropy của tinh thể hoàn hảo ở 0 K bằng 0 ⇒ entropy có giá trị <b>tuyệt đối</b> (khác với H chỉ có giá trị tương đối).</li>
<li><b>Boltzmann</b>: S = k·ln W, W là số vi trạng thái – entropy đo “số cách sắp xếp”.</li>
</ul>
<h2>2. Entropy mol chuẩn S° (J/(mol·K), 298 K)</h2>
<table><tr><th>Chất</th><th>S°</th><th>Chất</th><th>S°</th></tr>
<tr><td>C (kim cương)</td><td>2,4</td><td>C (graphite)</td><td>5,7</td></tr>
<tr><td>H₂O(l)</td><td>69,9</td><td>H₂O(g)</td><td>188,8</td></tr>
<tr><td>H₂(g)</td><td>130,7</td><td>O₂(g)</td><td>205,2</td></tr>
<tr><td>N₂(g)</td><td>191,6</td><td>NH₃(g)</td><td>192,5</td></tr>
<tr><td>CO₂(g)</td><td>213,8</td><td>CH₄(g)</td><td>186,3</td></tr></table>
<p>Quy luật: rắn &lt; lỏng &lt; khí; phân tử càng lớn, càng mềm dẻo ⇒ S° càng lớn; tinh thể cứng như kim cương có S° rất nhỏ.</p>
<div class="eq">Δ<sub>r</sub>S° = Σν·S°(sản phẩm) − Σν·S°(chất đầu)</div>
<div class="ex"><b>Ví dụ:</b> N₂ + 3H₂ → 2NH₃: Δ<sub>r</sub>S° = 2(192,5) − [191,6 + 3(130,7)] = −198,7 J/K (4 mol khí → 2 mol khí ⇒ S giảm).<br>Với Δ<sub>r</sub>H° = −92,2 kJ: Δ<sub>r</sub>G°(298 K) = −92,2 − 298 × (−0,1987) ≈ <b>−33,0 kJ</b> ⇒ tự diễn biến ở 25 °C.</div>
<h2>3. ΔG phụ thuộc nhiệt độ</h2>
<div class="eq">ΔG° ≈ ΔH° − T·ΔS° &nbsp;&nbsp; nhiệt độ “đảo chiều” T* = ΔH°/ΔS°</div>
<table><tr><th>ΔH</th><th>ΔS</th><th>Tự diễn biến khi</th><th>Ví dụ</th></tr>
<tr><td>−</td><td>+</td><td>Mọi T</td><td>Cháy, nổ</td></tr>
<tr><td>+</td><td>−</td><td>Không bao giờ</td><td>3O₂ → 2O₃</td></tr>
<tr><td>−</td><td>−</td><td>T thấp (T &lt; T*)</td><td>Tổng hợp NH₃ (T* ≈ 464 K)</td></tr>
<tr><td>+</td><td>+</td><td>T cao (T &gt; T*)</td><td>Nung vôi CaCO₃ → CaO + CO₂</td></tr></table>
${w("gibbs", {})}
<div class="callout fun"><b>Phản ứng ghép cặp</b>Cơ thể tổng hợp protein (ΔG &gt; 0) bằng cách “ghép” với thuỷ phân ATP (ΔG°' ≈ −30,5 kJ/mol): tổng ΔG của hai quá trình âm ⇒ cả cặp diễn ra. Luyện kim cũng vậy: ghép khử oxide kim loại với C + O₂ → CO.</div>`,
      key: ["Nguyên lí II: ΔS_vũ trụ > 0 cho quá trình tự diễn biến; ΔS_mt = −ΔH/T.", "Nguyên lí III: S(tinh thể hoàn hảo, 0 K) = 0 ⇒ S tuyệt đối.", "ΔS° = ΣνS°(sp) − ΣνS°(cđ); khí ≫ lỏng > rắn.", "T* = ΔH°/ΔS° là nhiệt độ đảo chiều.", "Ghép cặp với phản ứng có ΔG rất âm (ATP)."],
      quiz: [
        { q: "CaCO₃(s) → CaO(s) + CO₂(g) có ΔH° = +178 kJ, ΔS° = +160 J/K. Nhiệt độ (K) tối thiểu để phản ứng tự diễn biến (ở áp suất chuẩn) là:", num: 1112, tol: 0.02, unit: "K", e: "T = 178 000 / 160 ≈ 1112 K (≈ 840 °C)." },
        { q: "Tính ΔS° (J/K) của 2H₂(g) + O₂(g) → 2H₂O(l), dùng S° trong bảng.", num: -326.8, tol: 0.01, unit: "J/K", e: "2(69,9) − [2(130,7) + 205,2] = −326,8 J/K." },
        { q: "Phản ứng có ΔH < 0, ΔS < 0 sẽ tự diễn biến:", o: ["Ở mọi nhiệt độ", "Chỉ ở nhiệt độ thấp", "Chỉ ở nhiệt độ cao", "Không bao giờ"], a: 1, e: "ΔG = ΔH − TΔS âm khi T đủ nhỏ để |ΔH| thắng |TΔS|." },
        { q: "Entropy của một tinh thể hoàn hảo ở 0 K bằng 0.", tf: true, e: "Đó là nội dung nguyên lí III." },
        { q: "Chất nào có entropy mol chuẩn lớn nhất?", o: ["C (kim cương)", "H₂O(l)", "H₂O(g)", "C (graphite)"], a: 2, e: "Pha khí có rất nhiều vi trạng thái." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: ĐIỆN HOÁ ===================== */
  Chem.extendChapter("dienhoa", [
    {
      title: "Pin, acquy & pin nhiên liệu", level: "PT", min: 14, tags: "pin acquy chi acid lithium ion pin nhien lieu hydrogen pin kiem dung luong mAh Wh mat do nang luong",
      lead: "Chiếc điện thoại trong túi bạn chứa một phản ứng oxi hoá – khử được “đóng gói” khéo đến mức đoạt giải Nobel 2019.",
      body: `
<h2>1. Ba loại nguồn điện hoá học</h2>
<ul>
<li><b>Pin sơ cấp</b> (dùng một lần): phản ứng không đảo ngược được.</li>
<li><b>Pin thứ cấp – acquy</b> (sạc lại được): nạp điện = điện phân, đảo ngược phản ứng.</li>
<li><b>Pin nhiên liệu</b>: chất phản ứng được cấp liên tục từ bên ngoài, không cần sạc.</li>
</ul>
${w("galvanic", { a: "Zn", b: "Cu" })}
<h2>2. Các loại pin phổ biến</h2>
<table><tr><th>Loại</th><th>Phản ứng chính (phóng điện)</th><th>Điện áp/ngăn</th></tr>
<tr><td>Pin kiềm (alkaline)</td><td>Zn + 2MnO₂ → ZnO + Mn₂O₃</td><td>1,5 V</td></tr>
<tr><td>Acquy chì – acid</td><td>Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O</td><td>≈ 2,0 V (6 ngăn ⇒ 12 V)</td></tr>
<tr><td>Ni–MH</td><td>MH + NiO(OH) → M + Ni(OH)₂</td><td>1,2 V</td></tr>
<tr><td>Lithium-ion</td><td>LiC₆ + CoO₂ → C₆ + LiCoO₂</td><td>≈ 3,6–3,7 V</td></tr>
<tr><td>Pin nhiên liệu H₂–O₂</td><td>2H₂ + O₂ → 2H₂O</td><td>1,23 V lí thuyết (thực tế 0,6–0,9 V)</td></tr></table>
${w("balancer", { eq: "Pb + PbO2 + H2SO4 -> PbSO4 + H2O" })}
<h2>3. Pin lithium-ion</h2>
<p>Ion Li⁺ “đung đưa” giữa hai điện cực: khi phóng điện, Li⁺ rời các lớp graphite (anode) đi qua chất điện li hữu cơ vào cấu trúc lớp của oxide kim loại (cathode); electron đi qua mạch ngoài. Li là kim loại nhẹ nhất và có thế khử rất âm (−3,04 V) ⇒ <b>mật độ năng lượng cao</b>. Giải Nobel Hoá học 2019: John Goodenough, Stanley Whittingham, Akira Yoshino.</p>
<div class="callout warn"><b>An toàn</b>Pin Li-ion bị đâm thủng, quá nhiệt hoặc sạc quá mức có thể “thoát nhiệt” (thermal runaway): chất điện li hữu cơ cháy. Vật liệu LiFePO₄ (3,2 V) an toàn hơn LiCoO₂; pin thể rắn đang được phát triển.</div>
<h2>4. Dung lượng & năng lượng</h2>
<div class="eq">Điện lượng: 1 A·h = 3600 C &nbsp;&nbsp; Năng lượng (Wh) = Điện áp (V) × Dung lượng (Ah)</div>
<div class="ex"><b>Ví dụ:</b> Pin điện thoại 3,7 V – 4000 mAh lưu 3,7 × 4,0 = 14,8 Wh ≈ 53 kJ.</div>
<p><b>Pin nhiên liệu</b> chỉ thải ra nước; hiệu suất có thể vượt 50% vì không bị giới hạn bởi chu trình nhiệt như động cơ đốt trong. Thách thức: sản xuất, lưu trữ H₂ và giá chất xúc tác platinum.</p>`,
      key: ["Pin sơ cấp – acquy (sạc lại) – pin nhiên liệu (cấp liên tục).", "Acquy chì: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O, 2 V/ngăn.", "Li-ion ≈ 3,7 V, mật độ năng lượng cao (Nobel 2019).", "Wh = V × Ah; 1 Ah = 3600 C.", "Pin nhiên liệu H₂–O₂: 1,23 V lí thuyết, sản phẩm là nước."],
      quiz: [
        { q: "Một acquy ô tô gồm 6 ngăn, mỗi ngăn 2,05 V. Điện áp tổng (V):", num: 12.3, tol: 0.01, unit: "V", e: "6 × 2,05 = 12,3 V (mắc nối tiếp)." },
        { q: "Năng lượng (Wh) của pin 3,7 V – 3000 mAh là:", num: 11.1, tol: 0.01, unit: "Wh", e: "3,7 × 3,0 = 11,1 Wh." },
        { q: "Khi acquy chì phóng điện, nồng độ H₂SO₄:", o: ["Tăng", "Giảm", "Không đổi", "Tăng rồi giảm"], a: 1, e: "H₂SO₄ bị tiêu thụ tạo PbSO₄ và nước – đo khối lượng riêng dung dịch để biết mức sạc." },
        { q: "Pin nhiên liệu cần được sạc điện như acquy.", tf: false, e: "Pin nhiên liệu được cấp nhiên liệu liên tục, không sạc." },
        { q: "Vì sao lithium là lựa chọn lí tưởng cho pin mật độ năng lượng cao?", o: ["Rẻ nhất", "Nhẹ nhất trong các kim loại và có thế khử rất âm", "Không phản ứng với nước", "Có màu đẹp"], a: 1, e: "M = 6,94 g/mol, E° = −3,04 V ⇒ nhiều năng lượng trên mỗi kg." }
      ]
    }
  ]);

  /* ===================== MỞ RỘNG: HẠT NHÂN ===================== */
  Chem.extendChapter("hatnhan", [
    {
      title: "Năng lượng liên kết, phân hạch, nhiệt hạch & tác dụng sinh học", level: "DC", min: 16, tags: "hut khoi nang luong lien ket hat nhan E mc2 phan hach nhiet hach phan ung day chuyen lo phan ung sievert gray becquerel lieu chieu",
      lead: "Mặt Trời không “cháy”. Nó biến 4 triệu tấn khối lượng thành năng lượng mỗi giây – đúng như E = mc² dự đoán.",
      body: `
<h2>1. Độ hụt khối & năng lượng liên kết</h2>
<p>Khối lượng hạt nhân luôn <b>nhỏ hơn</b> tổng khối lượng các nucleon riêng rẽ. Phần hụt Δm chuyển thành năng lượng liên kết:</p>
<div class="eq">E<sub>lk</sub> = Δm·c² &nbsp;&nbsp; 1 u ⇔ 931,5 MeV</div>
<div class="ex"><b>Ví dụ:</b> ⁴He: 2 × 1,007825 (nguyên tử ¹H) + 2 × 1,008665 (n) − 4,002603 = 0,030377 u ⇒ E<sub>lk</sub> ≈ 28,3 MeV ⇒ 7,07 MeV/nucleon.</div>
<p>Đồ thị năng lượng liên kết/nucleon đạt cực đại quanh <b>⁵⁶Fe và ⁶²Ni</b> (~8,8 MeV). Hạt nhân nhẹ <b>hợp nhất</b> hoặc hạt nhân nặng <b>tách đôi</b> đều tiến về vùng đỉnh ⇒ giải phóng năng lượng.</p>
<h2>2. Phân hạch (fission)</h2>
<div class="eq">²³⁵U + ¹n → ¹⁴¹Ba + ⁹²Kr + 3 ¹n + ~200 MeV</div>
<p>Mỗi phân hạch giải phóng 2–3 neutron ⇒ <b>phản ứng dây chuyền</b>. Lò phản ứng điều khiển bằng thanh hấp thụ neutron (B, Cd) và chất làm chậm (nước, graphite); bom nguyên tử là dây chuyền không kiểm soát, cần vượt <b>khối lượng tới hạn</b>. 1 kg ²³⁵U phân hạch hết cho năng lượng cỡ 8 × 10¹³ J – bằng đốt khoảng 3 triệu kg than.</p>
<h2>3. Nhiệt hạch (fusion)</h2>
<div class="eq">²H + ³H → ⁴He + ¹n + 17,6 MeV</div>
<p>Cần hàng trăm triệu độ để thắng lực đẩy Coulomb. Mặt Trời hợp nhất hydrogen thành helium (chu trình proton – proton); các nguyên tố đến sắt được “nấu” trong lõi sao, nặng hơn sắt hình thành trong siêu tân tinh và va chạm sao neutron – ta là “bụi sao” theo nghĩa đen. Dự án ITER (Pháp) đang xây dựng lò tokamak thử nghiệm.</p>
<h2>4. Bức xạ & cơ thể người</h2>
<table><tr><th>Đơn vị</th><th>Đo gì</th></tr>
<tr><td>Becquerel (Bq)</td><td>Hoạt độ: 1 phân rã/giây</td></tr>
<tr><td>Gray (Gy)</td><td>Liều hấp thụ: 1 J/kg</td></tr>
<tr><td>Sievert (Sv)</td><td>Liều hiệu dụng: Gy × trọng số theo loại bức xạ và cơ quan</td></tr></table>
<ul>
<li>Liều phông nền tự nhiên trung bình thế giới ≈ <b>2,4 mSv/năm</b> (một nửa từ khí radon). Một lần chụp CT ngực ≈ 5–7 mSv.</li>
<li>Bức xạ ion hoá phá vỡ liên kết và tạo gốc tự do (•OH) làm tổn thương DNA. Tế bào phân chia nhanh nhạy nhất – vì thế xạ trị diệt được khối u.</li>
<li>Hạt α bị tờ giấy chặn lại nhưng <b>cực kì nguy hiểm khi hít/nuốt vào</b>; tia γ cần chì/bê tông dày.</li>
<li>Y học hạt nhân: ⁹⁹ᵐTc (t½ = 6 giờ) chụp xạ hình; ¹⁸F (t½ ≈ 110 phút) trong chụp PET; ¹³¹I điều trị tuyến giáp.</li>
</ul>
${w("halflife", {})}`,
      key: ["E_lk = Δm·c²; 1 u ⇔ 931,5 MeV.", "Năng lượng liên kết/nucleon cực đại ở Fe–Ni.", "Phân hạch U-235 ~200 MeV, dây chuyền nhờ neutron.", "Nhiệt hạch D–T 17,6 MeV; năng lượng của các vì sao.", "Bq (hoạt độ), Gy (J/kg), Sv (liều hiệu dụng); phông nền ~2,4 mSv/năm."],
      quiz: [
        { q: "Độ hụt khối của một hạt nhân là 0,030377 u. Năng lượng liên kết (MeV) là:", num: 28.3, tol: 0.01, unit: "MeV", e: "0,030377 × 931,5 ≈ 28,3 MeV (hạt nhân ⁴He)." },
        { q: "²³⁵U + n → ¹⁴⁰Xe + ⁹⁴Sr + x n. Giá trị x là:", num: 2, tol: 0, e: "Bảo toàn số khối: 236 = 140 + 94 + x ⇒ x = 2. Bảo toàn điện tích: 92 = 54 + 38 ✓." },
        { q: "Hạt nhân nào có năng lượng liên kết trên mỗi nucleon lớn nhất (bền nhất)?", o: ["²H", "⁴He", "⁵⁶Fe / ⁶²Ni", "²³⁵U"], a: 2, e: "Đỉnh của đường cong năng lượng liên kết ~8,8 MeV/nucleon." },
        { q: "Đơn vị đo liều hiệu dụng, có tính đến mức độ nguy hại của từng loại bức xạ, là:", o: ["Becquerel", "Gray", "Sievert", "Curie"], a: 2, e: "Sv = Gy × trọng số bức xạ và mô." },
        { q: "Hạt alpha không gây nguy hiểm vì bị một tờ giấy chặn lại.", tf: false, e: "Bên ngoài cơ thể thì ít nguy hiểm, nhưng nếu hít/nuốt chất phát α (radon, polonium) thì tổn thương mô rất nặng." }
      ]
    }
  ]);
})();
