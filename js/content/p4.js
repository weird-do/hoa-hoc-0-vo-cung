/* PHẦN IV: Đại học & xa hơn (trình bày cô đọng) */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== CHƯƠNG 23: LƯỢNG TỬ ===================== */
  Chem.chapter({
    id: "luongtu", part: "p4", order: 23, icon: "🌌", title: "Cơ học lượng tử & cấu trúc nguyên tử",
    desc: "Lưỡng tính sóng – hạt, phương trình Schrödinger, bốn số lượng tử, phổ nguyên tử hydrogen và thuyết orbital phân tử.",
    lessons: [
      {
        title: "Sóng, hạt & bốn số lượng tử", level: "DH", min: 15, tags: "luong tu de Broglie Heisenberg Schrodinger so luong tu orbital pho hydrogen Bohr",
        lead: "Electron không phải hòn bi chạy trên quỹ đạo. Nó là một “đám mây xác suất” – và điều đó thay đổi mọi thứ.",
        body: `
<h2>1. Lưỡng tính sóng – hạt</h2>
<ul>
<li><b>Planck (1900), Einstein (1905)</b>: ánh sáng gồm các photon có năng lượng E = hν = hc/λ (h = 6,626 × 10⁻³⁴ J·s).</li>
<li><b>de Broglie (1924)</b>: mọi hạt chuyển động đều có tính sóng, λ = h/(mv). Electron có λ cỡ kích thước nguyên tử ⇒ tính sóng là bản chất.</li>
<li><b>Heisenberg (1927)</b>: Δx·Δp ≥ h/(4π) – không thể đồng thời biết chính xác vị trí và động lượng ⇒ khái niệm “quỹ đạo” mất ý nghĩa.</li>
</ul>
<h2>2. Phương trình Schrödinger & orbital</h2>
<p>Ĥψ = Eψ. Nghiệm ψ (hàm sóng) mô tả trạng thái electron; <b>|ψ|²</b> là mật độ xác suất tìm thấy electron. Mỗi nghiệm được đặc trưng bởi các số lượng tử:</p>
<table><tr><th>Số lượng tử</th><th>Giá trị</th><th>Ý nghĩa</th></tr>
<tr><td>Chính n</td><td>1, 2, 3, …</td><td>Lớp, năng lượng, kích thước</td></tr>
<tr><td>Phụ (orbital) l</td><td>0 … n − 1 (s, p, d, f)</td><td>Hình dạng orbital, phân lớp</td></tr>
<tr><td>Từ m<sub>l</sub></td><td>−l … +l</td><td>Định hướng trong không gian (2l + 1 orbital)</td></tr>
<tr><td>Spin m<sub>s</sub></td><td>+½, −½</td><td>Chiều tự quay của electron</td></tr></table>
<p>Số nút: tổng n − 1, trong đó l nút góc và n − l − 1 nút xuyên tâm. Quan sát các orbital của nguyên tử hydrogen (mỗi chấm là một “lần đo” vị trí electron):</p>
${w("orbital", { orb: "2p_z" })}
<h2>3. Phổ nguyên tử hydrogen</h2>
<div class="eq">E<sub>n</sub> = −13,6 eV / n² &nbsp;&nbsp;&nbsp; ΔE = 13,6 (1/n<sub>d</sub>² − 1/n<sub>c</sub>²) eV &nbsp;&nbsp;&nbsp; λ(nm) ≈ 1240 / ΔE(eV)</div>
<p>Chuyển từ n = 3 về n = 2: ΔE = 13,6(1/4 − 1/9) = 1,89 eV ⇒ λ ≈ 656 nm – vạch đỏ H<sub>α</sub> của dãy Balmer. Phổ vạch là “vân tay” giúp nhận ra nguyên tố trong các vì sao.</p>
<div class="callout key"><b>Hệ quả</b>Số orbital trong lớp n là n², số electron tối đa 2n². Nguyên lí Pauli: không có 2 electron cùng bộ 4 số lượng tử.</div>`,
        key: ["E = hν; λ = h/(mv); Δx·Δp ≥ h/4π.", "|ψ|² = mật độ xác suất; orbital = vùng tìm thấy e.", "n, l (0…n−1), m_l (−l…+l), m_s (±½); lớp n có n² orbital, 2n² e.", "Hydrogen: E_n = −13,6/n² eV."],
        quiz: [
          { q: "Với n = 3, số lượng tử l có thể nhận bao nhiêu giá trị?", num: 3, tol: 0, e: "l = 0, 1, 2 (3s, 3p, 3d)." },
          { q: "Số orbital trong phân lớp có l = 3 (phân lớp f) là:", num: 7, tol: 0, e: "2l + 1 = 7." },
          { q: "Năng lượng (eV) cần để ion hoá nguyên tử hydrogen ở trạng thái cơ bản là:", num: 13.6, tol: 0.001, unit: "eV", e: "Từ n = 1 (−13,6 eV) lên n = ∞ (0 eV)." },
          { q: "Orbital 3p có bao nhiêu nút xuyên tâm?", num: 1, tol: 0, e: "n − l − 1 = 3 − 1 − 1 = 1." },
          { q: "Theo cơ học lượng tử, electron chuyển động trên các quỹ đạo tròn xác định quanh hạt nhân.", tf: false, e: "Đó là mẫu Bohr (1913). Cơ học lượng tử chỉ cho biết xác suất tìm thấy electron (orbital)." }
        ]
      },
      {
        title: "Thuyết orbital phân tử (MO)", level: "DH", min: 12, tags: "orbital phan tu MO bac lien ket thuan tu O2 lien ket antibonding",
        lead: "Thuyết Lewis không giải thích được vì sao oxygen lỏng bị nam châm hút. Thuyết MO thì làm được.",
        body: `
<h2>1. Ý tưởng</h2>
<p>Các orbital nguyên tử (AO) tổ hợp tuyến tính thành <b>orbital phân tử (MO)</b> trải trên toàn phân tử: tổ hợp cộng tạo <b>MO liên kết</b> (năng lượng thấp hơn), tổ hợp trừ tạo <b>MO phản liên kết</b> (kí hiệu *, năng lượng cao hơn). Số MO = số AO tham gia.</p>
<div class="eq">Bậc liên kết = (số e ở MO liên kết − số e ở MO phản liên kết) / 2</div>
<h2>2. Áp dụng</h2>
<table><tr><th>Phân tử</th><th>Bậc liên kết</th><th>Từ tính</th><th>Ghi chú</th></tr>
<tr><td>H₂</td><td>1</td><td>Nghịch từ</td><td>σ1s²</td></tr>
<tr><td>He₂</td><td>0</td><td>—</td><td>Không tồn tại bền</td></tr>
<tr><td>N₂</td><td>3</td><td>Nghịch từ</td><td>Rất bền, rất trơ</td></tr>
<tr><td>O₂</td><td>2</td><td><b>Thuận từ</b></td><td>2 electron độc thân trên π*</td></tr>
<tr><td>O₂⁻ (superoxide)</td><td>1,5</td><td>Thuận từ</td><td></td></tr>
<tr><td>O₂²⁻ (peroxide)</td><td>1</td><td>Nghịch từ</td><td>Như trong H₂O₂</td></tr></table>
${w("mol3d", { ids: ["h2", "n2", "o2", "benzene"] })}
<div class="callout fun"><b>Benzene theo MO</b>6 orbital p tạo 6 MO π; 6 electron lấp đầy 3 MO liên kết ⇒ giải toả trên cả vòng – nguồn gốc của tính thơm (quy tắc Hückel 4n + 2 electron π).</div>
<p>Bậc liên kết càng cao ⇒ liên kết càng ngắn và càng bền: N≡N (110 pm, 945 kJ/mol) &gt; O=O (121 pm, 498 kJ/mol).</p>`,
        key: ["AO tổ hợp thành MO liên kết và phản liên kết; số MO = số AO.", "Bậc liên kết = (e liên kết − e phản liên kết)/2.", "O₂ thuận từ (2e độc thân ở π*) – thuyết Lewis không giải thích được.", "Bậc càng cao ⇒ liên kết ngắn và bền hơn."],
        quiz: [
          { q: "Bậc liên kết của ion O₂⁺ là:", num: 2.5, tol: 0.001, e: "O₂ có bậc 2; bỏ 1 e khỏi MO π* ⇒ (8 − 3)/2 = 2,5." },
          { q: "Phân tử nào thuận từ?", o: ["N₂", "O₂", "H₂", "F₂"], a: 1, e: "O₂ có 2 electron độc thân trên hai MO π*." },
          { q: "Phân tử He₂ có bậc liên kết bằng 0 nên không tồn tại bền.", tf: true, e: "Đúng – 2 e ở σ1s và 2 e ở σ*1s triệt tiêu nhau." },
          { q: "So với O₂, liên kết O–O trong ion O₂²⁻:", o: ["Ngắn và bền hơn", "Dài và kém bền hơn", "Như nhau", "Không có liên kết"], a: 1, e: "Bậc liên kết giảm từ 2 xuống 1 ⇒ liên kết dài hơn, yếu hơn." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 24: NHIỆT ĐỘNG HỌC ===================== */
  Chem.chapter({
    id: "nhietdong", part: "p4", order: 24, icon: "♨️", title: "Nhiệt động học hoá học",
    desc: "Entropy, nguyên lí II, năng lượng tự do Gibbs và mối liên hệ với hằng số cân bằng.",
    lessons: [
      {
        title: "Entropy & năng lượng tự do Gibbs", level: "DH", min: 15, tags: "entropy nguyen li II Gibbs tu xay ra delta G hang so can bang",
        lead: "Vì sao đá tự tan ở nhiệt độ phòng dù quá trình đó thu nhiệt? Câu trả lời: entropy.",
        body: `
<h2>1. Entropy S</h2>
<p><b>Entropy</b> đo mức độ “phân tán” năng lượng và vật chất – số cách sắp xếp vi mô W ứng với cùng một trạng thái vĩ mô: <b>S = k<sub>B</sub> ln W</b> (Boltzmann). S(khí) ≫ S(lỏng) &gt; S(rắn).</p>
<p>Δ<sub>r</sub>S &gt; 0 khi phản ứng tạo thêm khí (CaCO₃ → CaO + CO₂), hoà tan, nóng chảy, bay hơi.</p>
<div class="callout key"><b>Nguyên lí II của nhiệt động học</b>Mọi quá trình tự xảy ra đều làm <b>tăng entropy của vũ trụ</b> (hệ + môi trường): ΔS<sub>vũ trụ</sub> &gt; 0.</div>
<h2>2. Năng lượng tự do Gibbs</h2>
<div class="eq">ΔG = ΔH − TΔS &nbsp;&nbsp; (T, P không đổi)</div>
<p>ΔG &lt; 0: quá trình <b>tự xảy ra</b>; ΔG = 0: cân bằng; ΔG &gt; 0: không tự xảy ra (chiều ngược lại tự xảy ra).</p>
<table><tr><th>ΔH</th><th>ΔS</th><th>Tự xảy ra khi</th><th>Ví dụ</th></tr>
<tr><td>−</td><td>+</td><td>Mọi nhiệt độ</td><td>Đốt cháy nhiên liệu</td></tr>
<tr><td>+</td><td>−</td><td>Không bao giờ</td><td>3O₂ → 2O₃</td></tr>
<tr><td>−</td><td>−</td><td>Nhiệt độ thấp</td><td>Nước đông đặc</td></tr>
<tr><td>+</td><td>+</td><td>Nhiệt độ cao (T &gt; ΔH/ΔS)</td><td>Nhiệt phân CaCO₃, nước đá tan</td></tr></table>
${w("gibbs", {})}
<h2>3. ΔG° và hằng số cân bằng</h2>
<div class="eq">ΔG° = −RT ln K &nbsp;&nbsp;&nbsp; ΔG = ΔG° + RT ln Q</div>
<p>ΔG° = 0 ⇔ K = 1; mỗi −5,7 kJ/mol của ΔG° (ở 298 K) làm K tăng 10 lần.</p>
<div class="callout warn"><b>Nhiệt động ≠ động học</b>ΔG &lt; 0 chỉ cho biết phản ứng <i>có thể</i> xảy ra, không cho biết <i>nhanh</i> hay chậm. Kim cương → than chì có ΔG° &lt; 0 nhưng kim cương vẫn “mãi mãi” vì tốc độ cực chậm.</div>`,
        key: ["Entropy đo mức phân tán; S = k ln W; khí ≫ lỏng > rắn.", "Nguyên lí II: ΔS_vũ trụ > 0 cho quá trình tự xảy ra.", "ΔG = ΔH − TΔS; ΔG < 0 tự xảy ra.", "ΔG° = −RT ln K; nhiệt động không nói gì về tốc độ."],
        quiz: [
          { q: "CaCO₃ → CaO + CO₂ có ΔH° = +178 kJ, ΔS° = +161 J/K. Nhiệt độ tối thiểu (K) để phản ứng tự xảy ra (coi ΔH, ΔS không đổi) xấp xỉ:", num: 1106, tol: 0.005, unit: "K", e: "T > ΔH/ΔS = 178 000/161 ≈ 1106 K (≈ 833 °C)." },
          { q: "Ở 298 K, phản ứng có ΔG° = −5,7 kJ/mol thì hằng số cân bằng K xấp xỉ:", num: 10, tol: 0.05, e: "K = e^(5700/(8,314 × 298)) = e^2,30 ≈ 10." },
          { q: "Phản ứng có ΔH < 0 và ΔS > 0:", o: ["Tự xảy ra ở mọi nhiệt độ", "Không bao giờ tự xảy ra", "Chỉ tự xảy ra ở nhiệt độ cao", "Chỉ tự xảy ra ở nhiệt độ thấp"], a: 0, e: "ΔG = ΔH − TΔS luôn âm." },
          { q: "Phản ứng có ΔG° < 0 luôn xảy ra nhanh.", tf: false, e: "ΔG chỉ cho biết chiều tự diễn biến; tốc độ phụ thuộc năng lượng hoạt hoá." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 25: ĐỘNG HỌC ===================== */
  Chem.chapter({
    id: "donghoc", part: "p4", order: 25, icon: "📈", title: "Động học hoá học",
    desc: "Định luật tốc độ, bậc phản ứng, phương trình động học tích phân, chu kì bán huỷ, phương trình Arrhenius và cơ chế phản ứng.",
    lessons: [
      {
        title: "Bậc phản ứng & phương trình Arrhenius", level: "DH", min: 15, tags: "dinh luat toc do bac phan ung chu ki ban huy Arrhenius co che giai doan quyet dinh toc do",
        lead: "Quy tắc “tăng 10 °C thì tốc độ gấp đôi” không phải phép màu – nó rơi ra từ một hàm mũ.",
        body: `
<h2>1. Định luật tốc độ</h2>
<div class="eq">v = k[A]<sup>m</sup>[B]<sup>n</sup> &nbsp;&nbsp; bậc phản ứng = m + n</div>
<p>m, n được <b>xác định bằng thực nghiệm</b> (phương pháp tốc độ đầu), không nhất thiết bằng hệ số tỉ lượng. Chỉ với <b>phản ứng sơ cấp</b> (một giai đoạn) thì bậc mới bằng phân tử số.</p>
<h2>2. Phương trình động học tích phân</h2>
<table><tr><th>Bậc</th><th>Phương trình</th><th>Đồ thị thẳng</th><th>t<sub>½</sub></th></tr>
<tr><td>0</td><td>[A] = [A]₀ − kt</td><td>[A] theo t</td><td>[A]₀/(2k)</td></tr>
<tr><td>1</td><td>ln[A] = ln[A]₀ − kt</td><td>ln[A] theo t</td><td><b>ln2/k</b> (không phụ thuộc [A]₀)</td></tr>
<tr><td>2</td><td>1/[A] = 1/[A]₀ + kt</td><td>1/[A] theo t</td><td>1/(k[A]₀)</td></tr></table>
<p>Phân rã phóng xạ là ví dụ điển hình của động học bậc 1 – xem chương Hoá học hạt nhân.</p>
<h2>3. Phương trình Arrhenius</h2>
<div class="eq">k = A · e<sup>−E<sub>a</sub>/RT</sup> &nbsp;&nbsp;&nbsp; ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂)</div>
<p>Thừa số e<sup>−Ea/RT</sup> chính là phần phân tử có năng lượng ≥ E<sub>a</sub> trong phân bố Maxwell – Boltzmann. Kéo thanh trượt để thấy phần diện tích này nhạy với nhiệt độ thế nào:</p>
${w("maxwell", { T: 300, Ea: 50 })}
<h2>4. Cơ chế phản ứng</h2>
<p>Phản ứng tổng thường gồm nhiều <b>giai đoạn sơ cấp</b>. Giai đoạn chậm nhất là <b>giai đoạn quyết định tốc độ</b>. <b>Chất trung gian</b> sinh ra rồi mất đi; <b>chất xúc tác</b> tham gia rồi được tái tạo.</p>
${w("energy", { dH: -40, Ea: 90 })}`,
        key: ["v = k[A]^m[B]^n; bậc xác định bằng thực nghiệm.", "Bậc 1: ln[A] = ln[A]₀ − kt; t½ = ln2/k.", "Arrhenius: k = A·e^(−Ea/RT).", "Giai đoạn chậm nhất quyết định tốc độ."],
        quiz: [
          { q: "Phản ứng bậc 1 có k = 0,0231 phút⁻¹. Chu kì bán huỷ (phút) là:", num: 30, tol: 0.005, unit: "phút", e: "t½ = 0,693/0,0231 = 30 phút." },
          { q: "Phản ứng có Ea = 50 kJ/mol. Tăng nhiệt độ từ 300 K lên 310 K, hằng số tốc độ tăng khoảng bao nhiêu lần?", num: 1.91, tol: 0.02, unit: "lần", e: "ln(k₂/k₁) = 50 000/8,314 × (1/300 − 1/310) ≈ 0,647 ⇒ k₂/k₁ ≈ 1,91 – đúng tinh thần quy tắc van 't Hoff (γ ≈ 2)." },
          { q: "Với phản ứng bậc 1, sau 3 chu kì bán huỷ, phần trăm chất đầu còn lại là:", num: 12.5, tol: 0.001, unit: "%", e: "(1/2)³ = 1/8 = 12,5%." },
          { q: "Thực nghiệm: tăng [A] gấp đôi, tốc độ tăng 4 lần; tăng [B] gấp đôi, tốc độ không đổi. Bậc tổng của phản ứng là:", num: 2, tol: 0, e: "Bậc 2 theo A, bậc 0 theo B ⇒ bậc tổng 2." },
          { q: "Bậc phản ứng luôn bằng tổng hệ số tỉ lượng của chất phản ứng trong phương trình.", tf: false, e: "Chỉ đúng với phản ứng sơ cấp; nói chung phải xác định bằng thực nghiệm." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 26: ĐIỆN HOÁ NÂNG CAO ===================== */
  Chem.chapter({
    id: "nernst", part: "p4", order: 26, icon: "⚡", title: "Điện hoá nâng cao",
    desc: "Phương trình Nernst, quan hệ giữa sức điện động, năng lượng Gibbs và hằng số cân bằng.",
    lessons: [
      {
        title: "Phương trình Nernst & ΔG = −nFE", level: "DH", min: 13, tags: "Nernst suc dien dong nong do Gibbs hang so can bang pin nong do pH ke",
        lead: "Pin “chết” không phải vì hết kim loại – mà vì nồng độ ion thay đổi đến khi sức điện động bằng 0.",
        body: `
<h2>1. Liên hệ với nhiệt động học</h2>
<div class="eq">ΔG = −nFE &nbsp;&nbsp;&nbsp; ΔG° = −nFE° = −RT ln K</div>
<p>E &gt; 0 ⇔ ΔG &lt; 0 ⇔ phản ứng trong pin tự xảy ra. Pin Zn–Cu: ΔG° = −2 × 96 485 × 1,10 ≈ −212 kJ/mol.</p>
<h2>2. Phương trình Nernst</h2>
<div class="eq">E = E° − (RT/nF) ln Q &nbsp;&nbsp;=&nbsp;&nbsp; E° − (0,0592/n) log Q &nbsp;(25 °C)</div>
<div class="ex"><b>Ví dụ:</b> Pin Zn | Zn²⁺ (0,010 M) ‖ Cu²⁺ (1,0 M) | Cu. Tính E<sub>pin</sub>.
<details><summary>Xem lời giải</summary><div>Zn + Cu²⁺ → Zn²⁺ + Cu; Q = [Zn²⁺]/[Cu²⁺] = 0,010.<br>E = 1,10 − (0,0592/2) × log(0,010) = 1,10 + 0,0592 ≈ <b>1,16 V</b>.</div></details></div>
${w("galvanic", { a: "Zn", b: "Cu" })}
<h2>3. Hằng số cân bằng từ E°</h2>
<div class="eq">log K = nE° / 0,0592</div>
<p>Pin Zn–Cu: log K = 2 × 1,10/0,0592 ≈ 37 ⇒ K ≈ 10³⁷ – phản ứng gần như hoàn toàn.</p>
<div class="callout fun"><b>pH kế</b>Điện cực thuỷ tinh tạo ra thế phụ thuộc vào [H⁺] theo phương trình Nernst: mỗi đơn vị pH thay đổi khoảng 59 mV ở 25 °C – đó là cách máy đo pH hoạt động.</div>`,
        key: ["ΔG = −nFE; ΔG° = −nFE° = −RT ln K.", "Nernst: E = E° − (0,0592/n) log Q (25 °C).", "log K = nE°/0,0592.", "Pin hết khi E = 0 (Q = K)."],
        quiz: [
          { q: "Tính E (V) của pin Zn | Zn²⁺ (0,010 M) ‖ Cu²⁺ (1,0 M) | Cu (E° = 1,10 V, 25 °C):", num: 1.16, tol: 0.005, unit: "V", e: "E = 1,10 − (0,0592/2) log 0,010 = 1,1592 ≈ 1,16 V." },
          { q: "ΔG° (kJ/mol) của pin Zn–Cu (n = 2, E° = 1,10 V) xấp xỉ:", num: -212, tol: 0.005, unit: "kJ/mol", e: "ΔG° = −2 × 96 485 × 1,10 = −212 267 J ≈ −212 kJ." },
          { q: "Khi pin đạt trạng thái cân bằng thì:", o: ["E = E°", "E = 0", "Q = 0", "ΔG° = 0"], a: 1, e: "Ở cân bằng ΔG = 0 ⇒ E = 0 và Q = K." },
          { q: "Tăng nồng độ Cu²⁺ trong pin Zn–Cu làm tăng sức điện động.", tf: true, e: "Đúng – Q = [Zn²⁺]/[Cu²⁺] giảm ⇒ E tăng." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 27: PHỐI TRÍ ===================== */
  Chem.chapter({
    id: "phoitri", part: "p4", order: 27, icon: "💎", title: "Hoá học phối trí",
    desc: "Thuyết trường tinh thể, màu sắc và từ tính của phức chất, đồng phân hình học.",
    lessons: [
      {
        title: "Thuyết trường tinh thể & màu của phức chất", level: "DH", min: 14, tags: "truong tinh the tach muc d spin cao spin thap day hoa pho mau phuc cisplatin",
        lead: "Hồng ngọc đỏ và ngọc lục bảo xanh đều có màu nhờ cùng một ion: Cr³⁺. Khác biệt nằm ở “trường” xung quanh nó.",
        body: `
<h2>1. Sự tách mức năng lượng d</h2>
<p>Trong phức bát diện, các phối tử tiến lại theo các trục x, y, z. Hai orbital <b>e<sub>g</sub></b> (d<sub>z²</sub>, d<sub>x²−y²</sub>) hướng thẳng vào phối tử ⇒ bị đẩy lên cao; ba orbital <b>t<sub>2g</sub></b> (d<sub>xy</sub>, d<sub>xz</sub>, d<sub>yz</sub>) nằm giữa các trục ⇒ thấp hơn. Khoảng cách gọi là <b>Δ<sub>o</sub></b>.</p>
${w("orbital", { orb: "3d_z²" })}
<h2>2. Dãy hoá phổ</h2>
<div class="eq">I⁻ &lt; Br⁻ &lt; Cl⁻ &lt; F⁻ &lt; OH⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; NO₂⁻ &lt; CN⁻ &lt; CO</div>
<p>Phối tử trường mạnh (CN⁻, CO) ⇒ Δ<sub>o</sub> lớn ⇒ electron ghép đôi ở t<sub>2g</sub> trước (<b>spin thấp</b>). Phối tử trường yếu ⇒ electron chiếm e<sub>g</sub> trước khi ghép đôi (<b>spin cao</b>).</p>
<table><tr><th>Phức (d⁶)</th><th>Trường</th><th>Cấu hình</th><th>e độc thân</th><th>Từ tính</th></tr>
<tr><td>[Fe(H₂O)₆]²⁺</td><td>Yếu</td><td>t<sub>2g</sub>⁴e<sub>g</sub>²</td><td>4</td><td>Thuận từ</td></tr>
<tr><td>[Fe(CN)₆]⁴⁻</td><td>Mạnh</td><td>t<sub>2g</sub>⁶</td><td>0</td><td>Nghịch từ</td></tr></table>
<h2>3. Màu sắc</h2>
<p>Electron hấp thụ photon có năng lượng đúng bằng Δ<sub>o</sub> để nhảy từ t<sub>2g</sub> lên e<sub>g</sub>. Ta thấy <b>màu bổ sung</b> của màu bị hấp thụ: [Ti(H₂O)₆]³⁺ (d¹) hấp thụ ánh sáng lục – vàng (~500 nm) nên có màu tím. Ion d⁰ (Sc³⁺) và d¹⁰ (Zn²⁺) không có chuyển dời d–d ⇒ thường không màu.</p>
<h2>4. Đồng phân hình học</h2>
<p>Phức vuông phẳng [PtCl₂(NH₃)₂] có hai đồng phân: <b>cis</b> (cisplatin – thuốc chống ung thư, gắn vào DNA) và <b>trans</b> (không có hoạt tính tương tự).</p>`,
        key: ["Bát diện: d tách thành t₂g (thấp) và e_g (cao), cách nhau Δo.", "Dãy hoá phổ: I⁻ < … < H₂O < NH₃ < … < CN⁻ < CO.", "Trường mạnh ⇒ spin thấp; trường yếu ⇒ spin cao.", "Màu = màu bổ sung của ánh sáng bị hấp thụ; d⁰, d¹⁰ thường không màu."],
        quiz: [
          { q: "Số electron độc thân của phức spin cao [CoF₆]³⁻ (Co³⁺ là d⁶) là:", num: 4, tol: 0, e: "Trường yếu: t₂g⁴e_g² ⇒ 4 e độc thân." },
          { q: "Phối tử nào gây tách trường mạnh nhất?", o: ["Cl⁻", "H₂O", "NH₃", "CN⁻"], a: 3, e: "CN⁻ đứng gần cuối dãy hoá phổ." },
          { q: "Dung dịch chứa ion [Zn(H₂O)₆]²⁺ không màu vì:", o: ["Zn không phải kim loại", "Zn²⁺ là d¹⁰, không có chuyển dời d–d", "Δo bằng 0", "Phối tử là nước"], a: 1, e: "Phân lớp d đã bão hoà nên không thể có chuyển dời t₂g → e_g." },
          { q: "Phức hấp thụ ánh sáng đỏ sẽ có màu đỏ.", tf: false, e: "Ta thấy màu bổ sung của màu bị hấp thụ (hấp thụ đỏ ⇒ thấy lục – lam)." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 28: CƠ CHẾ HỮU CƠ ===================== */
  Chem.chapter({
    id: "cochehc", part: "p4", order: 28, icon: "🔀", title: "Cơ chế phản ứng hữu cơ & lập thể",
    desc: "Carbocation, thế nucleophile SN1/SN2, tách E1/E2, cộng electrophile và đồng phân quang học.",
    lessons: [
      {
        title: "SN1, SN2 & cộng electrophile", level: "DH", min: 15, tags: "co che SN1 SN2 E1 E2 carbocation nucleophile electrophile Walden",
        lead: "Các quy tắc Markovnikov, Zaitsev mà bạn học thuộc ở phổ thông đều có lời giải thích rất “vật lí” ở cấp độ cơ chế.",
        body: `
<h2>1. Tác nhân</h2>
<ul><li><b>Nucleophile</b> (Nu, “ưa hạt nhân”): giàu electron – OH⁻, CN⁻, NH₃, H₂O.</li>
<li><b>Electrophile</b> (E⁺, “ưa electron”): nghèo electron – H⁺, Br⁺, NO₂⁺, carbocation.</li></ul>
<h2>2. Carbocation</h2>
<p>Ion carbon mang điện dương, lai hoá sp², phẳng. Độ bền: <b>bậc III &gt; bậc II &gt; bậc I &gt; CH₃⁺</b> (các nhóm alkyl đẩy electron, siêu liên hợp). Đây là gốc rễ của quy tắc Markovnikov: H⁺ cộng vào để tạo carbocation bền hơn.</p>
<h2>3. Thế nucleophile</h2>
<table><tr><th></th><th>S<sub>N</sub>2</th><th>S<sub>N</sub>1</th></tr>
<tr><td>Số giai đoạn</td><td>1 (đồng bộ)</td><td>2 (qua carbocation)</td></tr>
<tr><td>Định luật tốc độ</td><td>v = k[RX][Nu]</td><td>v = k[RX]</td></tr>
<tr><td>Thuận lợi với</td><td>CH₃X, bậc I</td><td>Bậc III</td></tr>
<tr><td>Lập thể</td><td>Nghịch đảo cấu hình (Walden)</td><td>Racemic hoá</td></tr>
<tr><td>Dung môi</td><td>Phân cực không proton</td><td>Phân cực có proton</td></tr></table>
<p>Cạnh tranh với thế là <b>tách</b> E2 (một giai đoạn, base mạnh) và E1 (qua carbocation), thường cho sản phẩm Zaitsev.</p>
<h2>4. Cộng electrophile vào alkene</h2>
<div class="eq left">CH₂=CH–CH₃ + H⁺ → CH₃–C⁺H–CH₃ (carbocation bậc II, bền hơn bậc I)<br>CH₃–C⁺H–CH₃ + Br⁻ → CH₃–CHBr–CH₃</div>
${w("energy", { dH: -30, Ea: 70 })}
<div class="callout tip"><b>Mũi tên cong</b>Trong cơ chế, mũi tên cong chỉ sự dịch chuyển của <b>một cặp electron</b>: đuôi ở nơi electron xuất phát (cặp e tự do, liên kết), đầu ở nơi electron đến.</div>`,
        key: ["Nucleophile giàu e; electrophile nghèo e.", "Carbocation: III > II > I > CH₃⁺ ⇒ giải thích Markovnikov.", "SN2: 1 giai đoạn, v = k[RX][Nu], nghịch đảo cấu hình; SN1: qua carbocation, v = k[RX], racemic.", "E1/E2 cạnh tranh với thế, cho sản phẩm Zaitsev."],
        quiz: [
          { q: "Tác nhân nào là nucleophile?", o: ["H⁺", "NO₂⁺", "OH⁻", "BF₃"], a: 2, e: "OH⁻ giàu electron, có cặp e tự do." },
          { q: "Dẫn xuất nào phản ứng theo SN1 nhanh nhất?", o: ["CH₃Br", "CH₃CH₂Br", "(CH₃)₂CHBr", "(CH₃)₃CBr"], a: 3, e: "Tạo carbocation bậc III bền nhất." },
          { q: "Phản ứng SN2 có tốc độ chỉ phụ thuộc nồng độ dẫn xuất halogen.", tf: false, e: "SN2 là bậc 2: v = k[RX][Nu]. Mô tả trên là của SN1." },
          { q: "Carbocation có cấu trúc:", o: ["Tứ diện, sp³", "Phẳng, sp²", "Thẳng, sp", "Chóp tam giác"], a: 1, e: "Carbon mang điện dương có 3 liên kết, lai hoá sp², phẳng." }
        ]
      },
      {
        title: "Đồng phân quang học & tính chiral", level: "DH", min: 11, tags: "chiral doi quang carbon bat doi R S racemic thalidomide",
        lead: "Hai bàn tay của bạn giống hệt nhau nhưng không thể chồng khít lên nhau. Nhiều phân tử cũng vậy.",
        body: `
<h2>1. Tính chiral</h2>
<p>Phân tử <b>chiral</b> không chồng khít được lên ảnh của nó qua gương. Nguyên nhân phổ biến nhất: <b>carbon bất đối</b> (stereocenter) – nguyên tử C liên kết với <b>4 nhóm khác nhau</b>.</p>
${w("mol3d", { ids: ["alanine", "glycine", "glucose"] }, "Alanine có C bất đối (H, CH₃, NH₂, COOH); glycine thì không (2 nguyên tử H)")}
<h2>2. Đối quang (enantiomer)</h2>
<ul>
<li>Hai đồng phân là ảnh qua gương của nhau. Tính chất vật lí giống nhau, trừ khả năng <b>quay mặt phẳng ánh sáng phân cực</b> (ngược chiều, cùng độ lớn).</li>
<li>Gọi tên theo quy tắc Cahn – Ingold – Prelog: <b>R</b> / <b>S</b>. Hỗn hợp 1 : 1 gọi là <b>racemic</b>, không quay ánh sáng phân cực.</li>
<li>Phân tử có n carbon bất đối có tối đa 2ⁿ đồng phân lập thể.</li>
</ul>
<div class="callout warn"><b>Bài học thalidomide</b>Thập niên 1950 – 1960, thalidomide được bán làm thuốc an thần cho phụ nữ mang thai. Một đối quang có tác dụng an thần, đối quang kia gây dị tật thai nhi – và hai dạng còn chuyển hoá lẫn nhau trong cơ thể. Hơn 10 000 trẻ em bị ảnh hưởng. Từ đó, việc kiểm tra từng đối quang trở thành bắt buộc.</div>
<div class="callout fun"><b>Sự sống là chiral</b>Gần như mọi amino acid trong protein có dạng L, đường trong DNA có dạng D. Enzyme phân biệt được hai đối quang như găng tay phải chỉ vừa tay phải.</div>`,
        key: ["Chiral: không chồng khít với ảnh gương; thường do C bất đối (4 nhóm khác nhau).", "Enantiomer: tính chất vật lí như nhau, quay ánh sáng phân cực ngược chiều.", "Kí hiệu R/S; hỗn hợp racemic 1 : 1.", "n C bất đối ⇒ tối đa 2ⁿ đồng phân lập thể."],
        quiz: [
          { q: "Chất nào có carbon bất đối?", o: ["Propan-2-ol", "Butan-2-ol", "Ethanol", "Glycine"], a: 1, e: "C2 của butan-2-ol nối với H, OH, CH₃, C₂H₅ – bốn nhóm khác nhau." },
          { q: "Glucose dạng mạch hở có 4 carbon bất đối. Số đồng phân lập thể tối đa là:", num: 16, tol: 0, e: "2⁴ = 16 (glucose là một trong số đó)." },
          { q: "Hai đối quang có nhiệt độ nóng chảy khác nhau.", tf: false, e: "Các đối quang có tính chất vật lí giống nhau (trừ tương tác với ánh sáng phân cực và môi trường chiral)." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 29: PHỔ HỌC ===================== */
  Chem.chapter({
    id: "phohoc", part: "p4", order: 29, icon: "🔬", title: "Các phương pháp phổ",
    desc: "Phổ hồng ngoại IR, phổ khối lượng MS, cộng hưởng từ hạt nhân NMR và quang phổ UV-Vis.",
    lessons: [
      {
        title: "IR, MS, NMR & UV-Vis", level: "DH", min: 15, tags: "pho hong ngoai IR pho khoi luong MS NMR do dich chuyen hoa hoc UV-Vis Lambert-Beer",
        lead: "Nhà hoá học hiện đại hiếm khi “nếm thử” chất lạ. Họ chiếu sáng nó, bắn phá nó, đặt nó vào nam châm – và đọc cấu trúc từ các phổ.",
        body: `
<h2>1. Phổ hồng ngoại (IR) – nhận ra nhóm chức</h2>
<p>Liên kết dao động hấp thụ bức xạ IR ở số sóng đặc trưng (cm⁻¹):</p>
<table><tr><th>Liên kết</th><th>Số sóng (cm⁻¹)</th><th>Đặc điểm</th></tr>
<tr><td>O–H alcohol</td><td>3200 – 3550</td><td>Rộng, mạnh</td></tr>
<tr><td>O–H carboxylic acid</td><td>2500 – 3300</td><td>Rất rộng</td></tr>
<tr><td>N–H</td><td>3300 – 3500</td><td>Trung bình</td></tr>
<tr><td>C–H</td><td>2850 – 3100</td><td></td></tr>
<tr><td>C=O</td><td>1650 – 1750</td><td>Mạnh, sắc – dễ nhận nhất</td></tr></table>
<h2>2. Phổ khối lượng (MS) – cân phân tử</h2>
<p>Phân tử bị ion hoá, vỡ thành mảnh; máy ghi tỉ lệ m/z. <b>Peak ion phân tử M⁺</b> cho phân tử khối. Đồng vị để lại dấu vết: hợp chất có 1 Cl cho cặp peak M : M+2 ≈ 3 : 1; có 1 Br cho ≈ 1 : 1.</p>
<h2>3. Cộng hưởng từ hạt nhân ¹H-NMR – bản đồ hydrogen</h2>
<ul>
<li><b>Số tín hiệu</b> = số nhóm H không tương đương.</li>
<li><b>Độ dịch chuyển hoá học δ</b> (ppm): H gần nguyên tử âm điện / nhóm hút e cho δ lớn (CH₃–C ~0,9; CH₃–O ~3,3; H vòng benzene ~7; CHO ~9–10; COOH ~11–12).</li>
<li><b>Tích phân</b> tỉ lệ với số H. <b>Tách vạch</b> theo quy tắc n + 1 (n là số H lân cận).</li>
</ul>
${w("mol3d", { ids: ["ethanol", "acetone", "ethylacetate", "caffeine"] }, "Ethanol: 3 tín hiệu ¹H (CH₃ ba vạch, CH₂ bốn vạch, OH) – tỉ lệ 3 : 2 : 1")}
<h2>4. UV-Vis & định luật Lambert – Beer</h2>
<div class="eq">A = ε · b · C</div>
<p>(A: độ hấp thụ; ε: hệ số hấp thụ mol, L·mol⁻¹·cm⁻¹; b: chiều dày cuvet, cm; C: nồng độ, M.) Dùng để định lượng nồng độ chất có màu hoặc có nối đôi liên hợp.</p>
<div class="callout fun"><b>MRI trong bệnh viện</b>Chụp cộng hưởng từ (MRI) chính là NMR của hạt nhân ¹H trong nước và mỡ của cơ thể.</div>`,
        key: ["IR: nhóm chức (C=O ~1700 cm⁻¹, O–H rộng ~3300 cm⁻¹).", "MS: peak M⁺ cho phân tử khối; Cl (3 : 1), Br (1 : 1).", "¹H-NMR: số tín hiệu, δ, tích phân, tách vạch n + 1.", "Lambert – Beer: A = εbC."],
        quiz: [
          { q: "Peak mạnh, sắc ở khoảng 1715 cm⁻¹ trong phổ IR cho thấy có nhóm:", o: ["O–H", "C=O", "C–H", "N–H"], a: 1, e: "Dao động C=O hấp thụ mạnh ở 1650–1750 cm⁻¹." },
          { q: "Số tín hiệu trong phổ ¹H-NMR của acetone (CH₃COCH₃) là:", num: 1, tol: 0, e: "Hai nhóm CH₃ tương đương nhau ⇒ 1 tín hiệu." },
          { q: "Dung dịch có A = 0,50; ε = 5000 L·mol⁻¹·cm⁻¹; b = 1 cm. Nồng độ (M) là:", num: 0.0001, tol: 0.001, unit: "M", e: "C = A/(εb) = 0,5/5000 = 1,0 × 10⁻⁴ M." },
          { q: "Phổ khối của một hợp chất có cặp peak M và M+2 cao xấp xỉ bằng nhau. Hợp chất có thể chứa:", o: ["1 nguyên tử Cl", "1 nguyên tử Br", "1 nguyên tử N", "1 nguyên tử O"], a: 1, e: "⁷⁹Br và ⁸¹Br có độ phong phú gần bằng nhau (~1 : 1)." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 30: HẠT NHÂN ===================== */
  Chem.chapter({
    id: "hatnhan", part: "p4", order: 30, icon: "☢️", title: "Hoá học hạt nhân",
    desc: "Phóng xạ α, β, γ, chu kì bán rã, định tuổi bằng carbon-14, phân hạch và nhiệt hạch.",
    lessons: [
      {
        title: "Phóng xạ & chu kì bán rã", level: "DH", min: 13, tags: "phong xa alpha beta gamma chu ki ban ra carbon-14 dinh tuoi y hoc hat nhan",
        lead: "Hạt nhân không bất biến. Một số tự vỡ ra – theo một nhịp đều đặn đến mức có thể dùng làm đồng hồ cho hàng nghìn năm.",
        body: `
<h2>1. Các loại phóng xạ</h2>
<table><tr><th>Loại</th><th>Bản chất</th><th>Thay đổi hạt nhân</th><th>Khả năng đâm xuyên</th></tr>
<tr><td>α</td><td>Hạt nhân ⁴He (+2)</td><td>A − 4, Z − 2</td><td>Yếu – tờ giấy chặn được</td></tr>
<tr><td>β⁻</td><td>Electron (n → p + e⁻ + ν̄)</td><td>A giữ nguyên, Z + 1</td><td>Trung bình – lá nhôm vài mm</td></tr>
<tr><td>β⁺</td><td>Positron (p → n + e⁺ + ν)</td><td>A giữ nguyên, Z − 1</td><td>Trung bình</td></tr>
<tr><td>γ</td><td>Photon năng lượng cao</td><td>Không đổi A, Z</td><td>Mạnh – cần chì, bê tông dày</td></tr></table>
<div class="eq left">²³⁸U → ²³⁴Th + ⁴He &nbsp;&nbsp; ¹⁴C → ¹⁴N + e⁻ &nbsp;&nbsp; (bảo toàn số khối A và điện tích Z)</div>
${w("periodic", { mode: "radio", compact: true })}
<h2>2. Chu kì bán rã</h2>
<p>Phân rã phóng xạ tuân theo động học bậc 1: N = N₀·(½)<sup>t/t½</sup>. Sau mỗi chu kì bán rã, một nửa số hạt nhân còn lại bị phân rã – <b>không phụ thuộc</b> nhiệt độ, áp suất hay trạng thái hoá học.</p>
${w("halflife", {})}
<h2>3. Ứng dụng</h2>
<ul>
<li><b>Định tuổi carbon-14</b> (t½ = 5730 năm): sinh vật sống luôn giữ tỉ lệ ¹⁴C/¹²C như khí quyển; khi chết, ¹⁴C giảm dần. Áp dụng tới khoảng 50 000 năm.</li>
<li><b>Y học</b>: I-131 (t½ ≈ 8 ngày) điều trị tuyến giáp; Tc-99m (t½ ≈ 6 giờ) chụp xạ hình; F-18 (t½ ≈ 110 phút) chụp PET.</li>
<li><b>Năng lượng</b>: phân hạch ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n (~200 MeV) trong nhà máy điện hạt nhân; nhiệt hạch ²H + ³H → ⁴He + n (17,6 MeV) – nguồn năng lượng của Mặt Trời. Năng lượng đến từ độ hụt khối: E = Δm·c².</li>
</ul>`,
        key: ["α: A − 4, Z − 2; β⁻: Z + 1; γ: không đổi A, Z. Đâm xuyên α < β < γ.", "N = N₀(½)^(t/t½); không phụ thuộc điều kiện hoá học.", "C-14 (5730 năm) định tuổi mẫu sinh học.", "Phân hạch và nhiệt hạch giải phóng năng lượng E = Δmc²."],
        quiz: [
          { q: "Mẫu gỗ cổ còn 25% lượng ¹⁴C so với gỗ tươi. Tuổi mẫu gỗ (năm) là:", num: 11460, tol: 0.002, unit: "năm", e: "25% = (½)² ⇒ 2 chu kì bán rã = 2 × 5730 = 11 460 năm." },
          { q: "Sau 24 ngày, phần trăm I-131 (t½ = 8 ngày) còn lại là:", num: 12.5, tol: 0.001, unit: "%", e: "24/8 = 3 chu kì ⇒ (½)³ = 12,5%." },
          { q: "²²⁶Ra phóng xạ α tạo thành hạt nhân con có số khối là:", num: 222, tol: 0, e: "A − 4 = 222 (đó là ²²²Rn)." },
          { q: "Loại tia nào có khả năng đâm xuyên mạnh nhất?", o: ["α", "β⁻", "β⁺", "γ"], a: 3, e: "Tia γ là photon năng lượng cao, không mang điện." },
          { q: "Đun nóng mẫu phóng xạ làm chu kì bán rã giảm đi.", tf: false, e: "Chu kì bán rã là tính chất của hạt nhân, không phụ thuộc nhiệt độ hay liên kết hoá học." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 31: TIẾN TỚI VÔ CÙNG ===================== */
  Chem.chapter({
    id: "vocung", part: "p4", order: 31, icon: "♾️", title: "Tiến tới vô cùng",
    desc: "Hoá học xanh, vật liệu mới, hoá sinh, hoá tính toán – bản đồ các hướng đi tiếp theo.",
    lessons: [
      {
        title: "Biên giới của hoá học hiện đại", level: "DH", min: 12, tags: "hoa hoc xanh hieu suat nguyen tu vat lieu nano graphene MOF cham luong tu hoa sinh AlphaFold Nobel",
        lead: "Bạn đã đi từ “chất là gì” đến cơ học lượng tử. Đây không phải điểm cuối – đây là chỗ bắt đầu của nghiên cứu.",
        body: `
<h2>1. Hoá học xanh</h2>
<p>Thiết kế quá trình hoá học giảm thiểu chất thải, chất độc và năng lượng (12 nguyên tắc của Anastas & Warner). Một thước đo quan trọng là <b>hiệu suất nguyên tử</b> (atom economy):</p>
<div class="eq">AE = M(sản phẩm mong muốn) / Σ M(chất đầu) × 100%</div>
<p>Phản ứng cộng (CH₂=CH₂ + H₂O → C₂H₅OH) có AE = 100%; phản ứng thế, tách luôn sinh ra sản phẩm phụ nên AE &lt; 100%.</p>
<h2>2. Vật liệu mới</h2>
<ul>
<li><b>Fullerene C₆₀</b> (Nobel 1996), <b>graphene</b> – một lớp nguyên tử carbon (Nobel Vật lí 2010), ống nano carbon.</li>
<li><b>Chấm lượng tử</b> (Nobel 2023): tinh thể nano bán dẫn, màu phụ thuộc kích thước – dùng trong màn hình QLED.</li>
<li><b>Khung hữu cơ – kim loại (MOF)</b> (Nobel 2025): vật liệu xốp như “bọt biển phân tử”, có thể hút CO₂, thu nước từ không khí sa mạc.</li>
</ul>
<h2>3. Hoá sinh & hoá học sự sống</h2>
<ul>
<li><b>Hoá học click</b> và hoá học trực giao sinh học (Nobel 2022): ghép phân tử nhanh, sạch, kể cả trong tế bào sống.</li>
<li><b>CRISPR-Cas9</b> (Nobel 2020): “kéo cắt gen” phân tử.</li>
<li><b>Thiết kế và dự đoán cấu trúc protein</b> bằng tính toán & AI (Nobel 2024).</li>
</ul>
${w("mol3d", { ids: ["caffeine", "aspirin", "glucose", "naphthalene"] })}
<h2>4. Hoá học tính toán</h2>
<p>Giải gần đúng phương trình Schrödinger cho phân tử (Hartree – Fock, DFT – Nobel 1998), mô phỏng động lực học phân tử (Nobel 2013). Các phân tử 3D trong ứng dụng này được tạo bằng chính các phương pháp như vậy (ETKDG + trường lực MMFF94).</p>
<div class="callout key"><b>Đi tiếp như thế nào?</b>Hoá phân tích · Hoá lí · Hoá vô cơ · Hoá hữu cơ · Hoá sinh · Hoá polymer & vật liệu · Hoá môi trường · Hoá dược · Hoá tính toán. Mỗi hướng là một “vô cùng” riêng.</div>`,
        key: ["Hoá học xanh: giảm chất thải; AE = M(sp mong muốn)/ΣM(cđ) × 100%.", "Vật liệu mới: fullerene, graphene, chấm lượng tử, MOF.", "Hoá sinh hiện đại: click chemistry, CRISPR, thiết kế protein.", "Hoá tính toán: DFT, mô phỏng động lực học phân tử."],
        quiz: [
          { q: "Hiệu suất nguyên tử của phản ứng CH₂=CH₂ + H₂O → C₂H₅OH là:", num: 100, tol: 0.001, unit: "%", e: "Phản ứng cộng: mọi nguyên tử chất đầu đều đi vào sản phẩm." },
          { q: "Tính AE (%) của phản ứng CaCO₃ → CaO + CO₂ nếu sản phẩm mong muốn là CaO (M: 100; 56):", num: 56, tol: 0.001, unit: "%", e: "AE = 56/100 × 100% = 56%." },
          { q: "Màu của chấm lượng tử phụ thuộc chủ yếu vào:", o: ["Kích thước hạt", "Nhiệt độ phòng", "Khối lượng mol dung môi", "Áp suất khí quyển"], a: 0, e: "Hạt càng nhỏ, khoảng cách năng lượng càng lớn ⇒ phát xạ ánh sáng có bước sóng ngắn hơn." },
          { q: "Graphene là một lớp đơn nguyên tử carbon sắp xếp theo mạng lục giác.", tf: true, e: "Đúng – được tách lần đầu năm 2004 bằng băng dính." }
        ]
      }
    ]
  });
})();
