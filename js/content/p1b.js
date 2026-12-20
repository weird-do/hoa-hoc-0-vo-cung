/* PHẦN I (b): Liên kết – Phản ứng & phương trình – Mol – Acid, base, muối, oxide */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== CHƯƠNG 5: LIÊN KẾT ===================== */
  Chem.chapter({
    id: "lienket", icon: "🔗", title: "Liên kết hoá học",
    desc: "Vì sao nguyên tử kết hợp với nhau? Liên kết ion, cộng hoá trị, sự phân cực, hình học phân tử VSEPR, liên kết hydrogen và tương tác van der Waals.",
    lessons: [
      {
        title: "Quy tắc octet & liên kết ion", level: "PT", min: 11, tags: "octet lien ket ion cation anion tinh the NaCl cho nhan electron",
        lead: "Sodium là kim loại mềm bốc cháy trong nước, chlorine là khí độc màu vàng lục. Khi gặp nhau, chúng tạo ra… muối ăn.",
        body: `
<h2>1. Quy tắc octet</h2>
<div class="callout key"><b>Quy tắc octet</b>Khi tạo liên kết, các nguyên tử có xu hướng <b>nhường, nhận hoặc góp chung electron</b> để lớp ngoài cùng đạt <b>8 electron</b> giống khí hiếm gần nhất (riêng H, Li hướng tới 2 electron giống He).</div>
<h2>2. Liên kết ion</h2>
<p><b>Liên kết ion</b> là liên kết tạo bởi <b>lực hút tĩnh điện</b> giữa ion mang điện tích trái dấu. Thường hình thành giữa <b>kim loại điển hình</b> (nhóm IA, IIA) và <b>phi kim điển hình</b> (nhóm VIA, VIIA).</p>
<div class="eq">Na → Na⁺ + 1e &nbsp;&nbsp;|&nbsp;&nbsp; Cl + 1e → Cl⁻ &nbsp;&nbsp;⇒&nbsp;&nbsp; Na⁺ + Cl⁻ → NaCl</div>
<p>Chọn cặp kim loại – phi kim và bấm nút để xem electron chuyển từ kim loại sang phi kim. Chú ý cách xác định công thức từ điện tích ion:</p>
${w("ionic", { M: "Mg", X: "Cl" })}
<h2>3. Tinh thể ion</h2>
<p>Hợp chất ion không tồn tại dưới dạng phân tử riêng lẻ mà là <b>mạng tinh thể</b>: trong tinh thể NaCl, mỗi ion Na⁺ được bao quanh bởi 6 ion Cl⁻ và ngược lại. Công thức NaCl chỉ cho biết <b>tỉ lệ</b> ion 1 : 1.</p>
<table><tr><th>Tính chất của hợp chất ion</th><th>Giải thích</th></tr>
<tr><td>Rắn, nhiệt độ nóng chảy cao (NaCl: 801 °C)</td><td>Lực hút tĩnh điện trong mạng tinh thể rất mạnh</td></tr>
<tr><td>Giòn, dễ vỡ</td><td>Lớp ion trượt → các ion cùng dấu đối diện nhau → đẩy nhau</td></tr>
<tr><td>Dẫn điện khi nóng chảy hoặc tan trong nước</td><td>Các ion được tự do di chuyển</td></tr>
<tr><td>Thường tan tốt trong nước</td><td>Phân tử nước phân cực “kéo” các ion ra khỏi mạng</td></tr></table>
<div class="ex"><b>Ví dụ:</b> Viết công thức hợp chất ion tạo bởi Al (nhóm IIIA) và O (nhóm VIA).
<details><summary>Xem lời giải</summary><div>Al → Al³⁺ + 3e; O + 2e → O²⁻. Tổng điện tích bằng 0: 2 × (+3) + 3 × (−2) = 0 ⇒ <b>Al₂O₃</b>. Mẹo: “chéo hoá” điện tích: Al³⁺ O²⁻ → Al₂O₃.</div></details></div>`,
        key: ["Quy tắc octet: nguyên tử đạt 8 e lớp ngoài như khí hiếm.", "Liên kết ion = lực hút tĩnh điện giữa cation và anion (kim loại điển hình + phi kim điển hình).", "Hợp chất ion: mạng tinh thể, nóng chảy cao, giòn, dẫn điện khi nóng chảy/tan.", "Công thức ion: tổng điện tích bằng 0."],
        quiz: [
          { q: "Liên kết trong phân tử KCl là:", o: ["Cộng hoá trị không phân cực", "Cộng hoá trị phân cực", "Liên kết ion", "Liên kết kim loại"], a: 2, e: "K là kim loại kiềm điển hình, Cl là phi kim điển hình ⇒ K nhường e cho Cl tạo K⁺ và Cl⁻ ⇒ liên kết ion." },
          { q: "Công thức hợp chất tạo bởi Ca²⁺ và N³⁻ là:", o: ["CaN", "Ca₂N₃", "Ca₃N₂", "CaN₂"], a: 2, e: "3 × (+2) + 2 × (−3) = 0 ⇒ Ca₃N₂ (calcium nitride)." },
          { q: "Tinh thể NaCl rắn dẫn điện tốt.", tf: false, e: "Sai. Ở thể rắn, các ion bị giữ cố định trong mạng tinh thể. NaCl chỉ dẫn điện khi nóng chảy hoặc khi tan trong nước." },
          { q: "Khi tạo ion, nguyên tử oxygen (Z = 8) sẽ:", o: ["Nhường 2 e thành O²⁺", "Nhận 2 e thành O²⁻", "Nhường 6 e thành O⁶⁺", "Nhận 6 e"], a: 1, e: "O có 6 e lớp ngoài, nhận thêm 2 e để đạt octet (giống Ne)." },
          { q: "Ion Na⁺ có cấu hình electron giống khí hiếm nào?", o: ["He", "Ne", "Ar", "Kr"], a: 1, e: "Na⁺ có 10 e: 1s²2s²2p⁶ – giống neon." }
        ]
      },
      {
        title: "Liên kết cộng hoá trị & công thức Lewis", level: "PT", min: 12, tags: "lien ket cong hoa tri cap electron chung Lewis lien ket don doi ba sigma pi cho nhan",
        lead: "Hai nguyên tử phi kim đều “muốn nhận” electron. Giải pháp: dùng chung!",
        body: `
<h2>1. Liên kết cộng hoá trị</h2>
<p><b>Liên kết cộng hoá trị</b> được tạo nên bởi <b>một hay nhiều cặp electron dùng chung</b> giữa hai nguyên tử. Thường gặp giữa các <b>phi kim</b> với nhau.</p>
<ul>
<li><b>Liên kết đơn</b> (1 cặp e chung): H–H, H–Cl.</li>
<li><b>Liên kết đôi</b> (2 cặp): O=O, O=C=O.</li>
<li><b>Liên kết ba</b> (3 cặp): N≡N, H–C≡N.</li>
</ul>
${w("mol3d", { ids: ["h2", "hcl", "o2", "n2", "co2", "hcn", "c2h4", "c2h2"] }, "Liên kết đơn, đôi, ba – số que nối thể hiện số cặp electron dùng chung")}
<h2>2. Liên kết σ (sigma) và π (pi)</h2>
<p>Liên kết đơn luôn là một liên kết <b>σ</b> (xen phủ trục, mạnh). Liên kết đôi = 1σ + 1π; liên kết ba = 1σ + 2π. Liên kết π (xen phủ bên) kém bền hơn σ, là nơi các phản ứng cộng thường xảy ra (ví dụ ở alkene).</p>
<h2>3. Công thức Lewis</h2>
<p>Công thức Lewis biểu diễn electron hoá trị: cặp electron liên kết là gạch nối, cặp electron tự do là hai chấm.</p>
<div class="callout tip"><b>Các bước vẽ công thức Lewis</b>
<ol style="margin:0">
<li>Tính tổng số electron hoá trị (ion: cộng thêm điện tích âm, trừ điện tích dương).</li>
<li>Chọn nguyên tử trung tâm (thường có độ âm điện nhỏ hơn, không phải H); nối với các nguyên tử xung quanh bằng liên kết đơn.</li>
<li>Phân bố electron còn lại để các nguyên tử xung quanh đạt octet.</li>
<li>Nếu nguyên tử trung tâm thiếu octet, chuyển cặp electron tự do thành liên kết đôi/ba.</li>
</ol></div>
<div class="ex"><b>Ví dụ:</b> Vẽ công thức Lewis của CO₂.
<details><summary>Xem lời giải</summary><div>Tổng e hoá trị = 4 + 2 × 6 = 16. C ở trung tâm: O–C–O dùng 4 e; còn 12 e chia cho 2 O (mỗi O 6 e). C chỉ có 4 e → chuyển 1 cặp tự do của mỗi O thành liên kết: <b>O=C=O</b>, mỗi O còn 2 cặp e tự do. Mọi nguyên tử đều đủ octet.</div></details></div>
<h2>4. Liên kết cho – nhận</h2>
<p>Khi <b>cặp electron dùng chung chỉ do một nguyên tử đóng góp</b>, ta có liên kết cho – nhận (phối trí). Ví dụ: NH₃ + H⁺ → NH₄⁺, N dùng cặp e tự do của mình để liên kết với H⁺. Trong NH₄⁺, cả 4 liên kết N–H hoàn toàn giống nhau.</p>
${w("mol3d", { ids: ["nh3", "nh4", "h2o", "h3o"] })}`,
        key: ["Liên kết cộng hoá trị = cặp electron dùng chung (thường giữa phi kim).", "Đơn = 1σ; đôi = 1σ + 1π; ba = 1σ + 2π.", "Công thức Lewis: đếm e hoá trị → khung → octet → liên kết bội nếu cần.", "Liên kết cho – nhận: cặp e chung do một nguyên tử cung cấp (NH₄⁺, H₃O⁺)."],
        quiz: [
          { q: "Phân tử N₂ có liên kết:", o: ["Đơn", "Đôi", "Ba", "Ion"], a: 2, e: "Mỗi N có 5 e hoá trị, cần thêm 3 e ⇒ góp chung 3 cặp: N≡N." },
          { q: "Liên kết đôi C=C gồm:", o: ["2 liên kết σ", "2 liên kết π", "1 σ và 1 π", "1 σ và 2 π"], a: 2, e: "Mọi liên kết bội đều có đúng 1 liên kết σ, phần còn lại là π." },
          { q: "Tổng số electron hoá trị dùng để vẽ công thức Lewis của NH₄⁺ là:", num: 8, tol: 0, e: "N: 5, 4 H: 4 ⇒ 9; ion +1 ⇒ trừ 1 e ⇒ 8 electron (4 cặp liên kết N–H)." },
          { q: "Trong phân tử H₂O, nguyên tử O có bao nhiêu cặp electron tự do?", num: 2, tol: 0, e: "O có 6 e hoá trị: 2 e dùng cho 2 liên kết O–H, còn 4 e = 2 cặp tự do." },
          { q: "Liên kết σ bền hơn liên kết π.", tf: true, e: "Đúng – xen phủ trục (σ) hiệu quả hơn xen phủ bên (π)." },
          { q: "Trong ion NH₄⁺, liên kết cho – nhận khác hẳn ba liên kết N–H còn lại về độ dài.", tf: false, e: "Sai. Sau khi hình thành, 4 liên kết N–H giống hệt nhau; NH₄⁺ là tứ diện đều." }
        ]
      },
      {
        title: "Độ âm điện & sự phân cực", level: "PT", min: 10, tags: "do am dien hieu do am dien phan cuc lien ket phan tu phan cuc momen luong cuc",
        lead: "Trong liên kết H–Cl, cặp electron không được chia đều – chlorine “tham lam” hơn. Điều này giải thích vì sao nước hoà tan được muối.",
        body: `
<h2>1. Hiệu độ âm điện quyết định loại liên kết</h2>
<p>Khi hai nguyên tử có độ âm điện khác nhau, cặp electron chung bị lệch về phía nguyên tử có độ âm điện lớn hơn, tạo ra các điện tích một phần δ+ và δ−.</p>
${w("bondtype", { A: "H", B: "Cl" })}
<table><tr><th>Δχ</th><th>Loại liên kết</th><th>Ví dụ</th></tr>
<tr><td>0 ≤ Δχ &lt; 0,4</td><td>Cộng hoá trị không phân cực</td><td>H₂, Cl₂, C–H (Δχ = 0,35)</td></tr>
<tr><td>0,4 ≤ Δχ &lt; 1,7</td><td>Cộng hoá trị phân cực</td><td>H–Cl (0,96), O–H (1,24)</td></tr>
<tr><td>Δχ ≥ 1,7</td><td>Liên kết ion</td><td>NaCl (2,23), KF (3,16)</td></tr></table>
<div class="callout warn"><b>Ranh giới không tuyệt đối</b>Liên kết hoá học là một dải liên tục từ cộng hoá trị thuần tuý đến ion. Các mốc 0,4 và 1,7 chỉ là quy ước thuận tiện.</div>
<h2>2. Phân tử phân cực và không phân cực</h2>
<p>Một phân tử có các liên kết phân cực <b>chưa chắc</b> là phân tử phân cực – còn phụ thuộc vào <b>hình học</b>:</p>
<ul>
<li><b>CO₂</b> thẳng hàng: hai liên kết C=O phân cực ngược chiều nhau, triệt tiêu ⇒ <b>không phân cực</b>.</li>
<li><b>H₂O</b> dạng góc: hai liên kết O–H không triệt tiêu ⇒ <b>phân cực</b> (O mang δ−, hai H mang δ+).</li>
<li><b>CH₄, CCl₄</b> tứ diện đều ⇒ không phân cực; <b>CHCl₃</b> ⇒ phân cực.</li>
</ul>
${w("mol3d", { ids: ["co2", "h2o", "ccl4", "chcl3", "nh3"] })}
<div class="callout tip"><b>“Chất giống nhau hoà tan nhau”</b>Dung môi phân cực (nước) hoà tan tốt chất phân cực và chất ion (muối, đường); dung môi không phân cực (xăng, hexane) hoà tan chất không phân cực (dầu mỡ). Vì thế nước không rửa sạch được dầu mỡ – cần xà phòng.</div>`,
        key: ["Δχ < 0,4: cộng hoá trị không phân cực; 0,4–1,7: phân cực; ≥ 1,7: ion.", "Cặp e chung lệch về nguyên tử có độ âm điện lớn hơn (δ−).", "Phân tử phân cực hay không phụ thuộc cả độ phân cực liên kết và hình học (CO₂ không phân cực, H₂O phân cực)."],
        quiz: [
          { q: "Cho χ(H) = 2,20; χ(O) = 3,44. Liên kết O–H là:", o: ["Cộng hoá trị không phân cực", "Cộng hoá trị phân cực", "Ion", "Kim loại"], a: 1, e: "Δχ = 1,24 ∈ [0,4; 1,7) ⇒ cộng hoá trị phân cực." },
          { q: "Phân tử nào <b>không</b> phân cực dù có liên kết phân cực?", o: ["H₂O", "NH₃", "CO₂", "HCl"], a: 2, e: "CO₂ thẳng hàng nên hai momen lưỡng cực C=O triệt tiêu nhau." },
          { q: "Cho χ(Mg) = 1,31; χ(Cl) = 3,16. Hiệu độ âm điện là:", num: 1.85, tol: 0.005, e: "Δχ = 3,16 − 1,31 = 1,85 ≥ 1,7 ⇒ MgCl₂ là hợp chất ion." },
          { q: "Trong phân tử HCl, nguyên tử H mang điện tích một phần âm (δ−).", tf: false, e: "Sai. Cl có độ âm điện lớn hơn nên Cl mang δ−, H mang δ+." },
          { q: "Dầu ăn không tan trong nước vì:", o: ["Dầu nặng hơn nước", "Dầu không phân cực, nước phân cực", "Dầu là hợp chất ion", "Nước không phải dung môi"], a: 1, e: "Chất không phân cực khó tan trong dung môi phân cực." }
        ]
      },
      {
        title: "Hình học phân tử: VSEPR & lai hoá", level: "PT", min: 13, tags: "VSEPR hinh hoc phan tu lai hoa sp sp2 sp3 goc lien ket cap electron tu do",
        lead: "Vì sao phân tử nước gấp khúc còn CO₂ lại thẳng? Câu trả lời: các cặp electron đẩy nhau ra xa nhất có thể.",
        body: `
<h2>1. Ý tưởng của mô hình VSEPR</h2>
<p><b>VSEPR</b> (Valence Shell Electron Pair Repulsion – sự đẩy nhau của các cặp electron hoá trị): các <b>miền electron</b> quanh nguyên tử trung tâm (cặp liên kết hoặc cặp tự do; liên kết đôi/ba tính là một miền) sắp xếp sao cho <b>xa nhau nhất</b> để lực đẩy là nhỏ nhất.</p>
<div class="callout key"><b>Kí hiệu AXₘEₙ</b>A: nguyên tử trung tâm; X: nguyên tử liên kết với A (m nguyên tử); E: cặp electron tự do (n cặp). Tổng m + n quyết định <b>hình học miền electron</b>; còn hình học phân tử chỉ “nhìn” vị trí các nguyên tử.</div>
${w("vsepr", { type: "AX2E2" })}
<h2>2. Bảng tóm tắt (thường gặp)</h2>
<table><tr><th>Kiểu</th><th>Hình học</th><th>Góc</th><th>Ví dụ</th></tr>
<tr><td>AX₂</td><td>Đường thẳng</td><td>180°</td><td>BeCl₂, CO₂</td></tr>
<tr><td>AX₃</td><td>Tam giác phẳng</td><td>120°</td><td>BF₃, SO₃</td></tr>
<tr><td>AX₂E</td><td>Gấp khúc</td><td>&lt; 120°</td><td>SO₂</td></tr>
<tr><td>AX₄</td><td>Tứ diện</td><td>109,5°</td><td>CH₄, NH₄⁺</td></tr>
<tr><td>AX₃E</td><td>Chóp tam giác</td><td>≈ 107°</td><td>NH₃</td></tr>
<tr><td>AX₂E₂</td><td>Gấp khúc</td><td>≈ 104,5°</td><td>H₂O</td></tr></table>
<p>Cặp electron tự do chiếm không gian nhiều hơn cặp liên kết, nên ép góc liên kết nhỏ lại: CH₄ (109,5°) &gt; NH₃ (107°) &gt; H₂O (104,5°).</p>
<h2>3. Thuyết lai hoá orbital</h2>
<p>Để giải thích hình học, Pauling đề xuất: các orbital nguyên tử của nguyên tử trung tâm <b>tổ hợp</b> lại thành các orbital lai có năng lượng và hình dạng giống nhau.</p>
<table><tr><th>Lai hoá</th><th>Tổ hợp</th><th>Số orbital lai</th><th>Hình học</th><th>Ví dụ</th></tr>
<tr><td><b>sp</b></td><td>1s + 1p</td><td>2</td><td>Đường thẳng, 180°</td><td>BeH₂, C₂H₂</td></tr>
<tr><td><b>sp²</b></td><td>1s + 2p</td><td>3</td><td>Tam giác phẳng, 120°</td><td>BF₃, C₂H₄</td></tr>
<tr><td><b>sp³</b></td><td>1s + 3p</td><td>4</td><td>Tứ diện, 109,5°</td><td>CH₄, NH₃, H₂O</td></tr></table>
${w("mol3d", { ids: ["ch4", "c2h4", "c2h2", "benzene"] }, "Carbon lai hoá sp³ (CH₄), sp² (C₂H₄, benzene) và sp (C₂H₂)")}
<div class="callout tip"><b>Mẹo nhanh</b>Số miền electron quanh nguyên tử trung tâm (m + n) = 2, 3, 4 ⇒ lai hoá sp, sp², sp³.</div>`,
        key: ["VSEPR: các miền e đẩy nhau xa nhất; liên kết bội tính 1 miền.", "AX₂ thẳng, AX₃ tam giác phẳng, AX₄ tứ diện; AX₃E chóp tam giác, AX₂E₂ gấp khúc.", "Cặp e tự do làm giảm góc liên kết.", "2, 3, 4 miền e ↔ lai hoá sp, sp², sp³."],
        quiz: [
          { q: "Phân tử NH₃ có hình học:", o: ["Tam giác phẳng", "Tứ diện", "Chóp tam giác", "Gấp khúc"], a: 2, e: "N có 3 cặp liên kết + 1 cặp tự do (AX₃E) ⇒ chóp tam giác." },
          { q: "Nguyên tử C trong C₂H₄ ở trạng thái lai hoá:", o: ["sp", "sp²", "sp³", "Không lai hoá"], a: 1, e: "Mỗi C có 3 miền e (2 C–H và 1 C=C) ⇒ sp², phân tử phẳng, góc ≈ 120°." },
          { q: "Góc liên kết trong phân tử BF₃ là bao nhiêu độ?", num: 120, tol: 0, unit: "°", e: "BF₃ kiểu AX₃ – tam giác phẳng đều, góc 120°." },
          { q: "Sắp xếp đúng theo thứ tự góc liên kết giảm dần:", o: ["H₂O > NH₃ > CH₄", "CH₄ > NH₃ > H₂O", "NH₃ > CH₄ > H₂O", "CH₄ = NH₃ = H₂O"], a: 1, e: "Càng nhiều cặp e tự do, góc càng bị ép: 109,5° > 107° > 104,5°." },
          { q: "Liên kết đôi được tính là 2 miền electron trong mô hình VSEPR.", tf: false, e: "Sai. Mỗi liên kết (đơn, đôi hay ba) chỉ tính là một miền electron." }
        ]
      },
      {
        title: "Liên kết hydrogen & tương tác van der Waals", level: "PT", min: 10, tags: "lien ket hydrogen van der waals tuong tac lien phan tu nhiet do soi nuoc da noi",
        lead: "Nếu không có liên kết hydrogen, nước sẽ sôi ở khoảng −80 °C và sự sống như ta biết sẽ không tồn tại.",
        body: `
<h2>1. Liên kết hydrogen</h2>
<p><b>Liên kết hydrogen</b> là lực hút giữa nguyên tử H (đã liên kết với nguyên tử có độ âm điện lớn như <b>F, O, N</b>) với một nguyên tử F, O, N khác còn cặp electron tự do.</p>
<div class="eq">O–H<sup>δ+</sup> · · · :O<sup>δ−</sup> &nbsp;&nbsp;(dấu ··· là liên kết hydrogen)</div>
<p>Liên kết hydrogen yếu hơn nhiều so với liên kết cộng hoá trị (~5–40 kJ/mol so với ~400 kJ/mol), nhưng mạnh hơn các tương tác van der Waals thông thường.</p>
<h2>2. Hệ quả kì diệu</h2>
<ul>
<li><b>Nhiệt độ sôi cao bất thường</b>: H₂O sôi ở 100 °C trong khi H₂S (phân tử nặng hơn) sôi ở −60 °C.</li>
<li><b>Nước đá nổi trên nước</b>: trong nước đá, liên kết hydrogen tạo mạng lục giác rỗng nên khối lượng riêng nhỏ hơn nước lỏng (0,92 so với 1,00 g/cm³). Nhờ vậy ao hồ đóng băng từ mặt trên, cá vẫn sống được ở dưới.</li>
<li><b>Tan tốt trong nước</b>: ethanol, đường, ammonia tạo liên kết hydrogen với nước.</li>
<li><b>Sự sống</b>: liên kết hydrogen giữ hai mạch DNA xoắn kép và tạo cấu trúc không gian của protein.</li>
</ul>
${w("mol3d", { ids: ["h2o", "ethanol", "nh3", "glucose"] }, "Các phân tử có nhóm O–H, N–H tạo được liên kết hydrogen")}
<h2>3. Tương tác van der Waals</h2>
<p>Là lực hút yếu giữa các phân tử, xuất hiện do các <b>lưỡng cực</b> (vĩnh cửu hoặc tạm thời) hút nhau. Lực này <b>tăng khi khối lượng và kích thước phân tử tăng</b> (đám mây electron dễ bị phân cực hơn).</p>
<table><tr><th>Chất</th><th>F₂</th><th>Cl₂</th><th>Br₂</th><th>I₂</th></tr>
<tr><td>M (g/mol)</td><td>38</td><td>71</td><td>160</td><td>254</td></tr>
<tr><td>Trạng thái (25 °C)</td><td>Khí</td><td>Khí</td><td>Lỏng</td><td>Rắn</td></tr>
<tr><td>Nhiệt độ sôi</td><td>−188 °C</td><td>−34 °C</td><td>59 °C</td><td>184 °C</td></tr></table>
<div class="callout key"><b>So sánh độ mạnh</b>Liên kết ion, cộng hoá trị (trong phân tử) ≫ liên kết hydrogen &gt; tương tác van der Waals (giữa các phân tử). Nhiệt độ sôi của chất phân tử phụ thuộc vào <b>lực giữa các phân tử</b>, không phải liên kết bên trong phân tử.</div>`,
        key: ["Liên kết hydrogen: H gắn với F/O/N hút cặp e tự do của F/O/N khác.", "Giải thích: H₂O sôi cao, nước đá nổi, DNA xoắn kép.", "Van der Waals tăng theo khối lượng/kích thước phân tử (F₂ khí → I₂ rắn).", "Nhiệt độ sôi chất phân tử do lực giữa các phân tử quyết định."],
        quiz: [
          { q: "Chất nào tạo được liên kết hydrogen giữa các phân tử?", o: ["CH₄", "H₂S", "NH₃", "CO₂"], a: 2, e: "NH₃ có H gắn với N (độ âm điện lớn) và N còn cặp e tự do." },
          { q: "Nước đá nổi trên mặt nước vì:", o: ["Nước đá có khối lượng mol nhỏ hơn", "Liên kết hydrogen tạo mạng tinh thể rỗng, khối lượng riêng nhỏ hơn", "Nước đá chứa không khí", "Nước lỏng không có liên kết hydrogen"], a: 1, e: "Mạng lục giác trong nước đá có nhiều khoảng trống ⇒ D(đá) ≈ 0,92 g/cm³ < D(nước) ≈ 1,00 g/cm³." },
          { q: "Theo chiều F₂ → I₂, nhiệt độ sôi tăng chủ yếu do tương tác van der Waals tăng.", tf: true, e: "Đúng – phân tử càng lớn, càng nhiều electron, lực van der Waals càng mạnh." },
          { q: "Khi nước sôi, liên kết cộng hoá trị O–H bị phá vỡ.", tf: false, e: "Sai. Sôi chỉ phá vỡ liên kết hydrogen giữa các phân tử; phân tử H₂O vẫn nguyên vẹn (hơi nước vẫn là H₂O)." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 6: PHẢN ỨNG & PHƯƠNG TRÌNH ===================== */
  Chem.chapter({
    id: "phanung", icon: "⚗️", title: "Phản ứng hoá học & phương trình",
    desc: "Định luật bảo toàn khối lượng, cách lập và cân bằng phương trình hoá học, các loại phản ứng cơ bản.",
    lessons: [
      {
        title: "Định luật bảo toàn khối lượng", level: "NM", min: 8, tags: "Lavoisier bao toan khoi luong",
        lead: "“Không có gì tự sinh ra, không có gì mất đi, mọi thứ chỉ biến đổi.” – Antoine Lavoisier, 1789",
        body: `
<h2>1. Phát biểu</h2>
<div class="callout key"><b>Định luật bảo toàn khối lượng</b>Trong một phản ứng hoá học, <b>tổng khối lượng các chất sản phẩm bằng tổng khối lượng các chất tham gia</b> phản ứng.</div>
<div class="eq">A + B → C + D &nbsp;⇒&nbsp; m<sub>A</sub> + m<sub>B</sub> = m<sub>C</sub> + m<sub>D</sub></div>
<h2>2. Giải thích ở cấp độ hạt</h2>
<p>Trong phản ứng, chỉ <b>liên kết giữa các nguyên tử thay đổi</b>; số nguyên tử của mỗi nguyên tố được giữ nguyên, và khối lượng mỗi nguyên tử không đổi ⇒ tổng khối lượng không đổi.</p>
${w("mol3d", { ids: ["h2", "o2", "h2o"] }, "2H₂ + O₂ → 2H₂O: 4 nguyên tử H và 2 nguyên tử O trước và sau phản ứng")}
<h2>3. “Nghịch lí” thường gặp</h2>
<ul>
<li>Đốt cây nến, nến nhỏ dần – khối lượng “mất đi”? Không: CO₂ và hơi nước bay vào không khí. Nếu đốt trong bình kín, tổng khối lượng không đổi.</li>
<li>Nung miếng đồng trong không khí, khối lượng tăng – do đồng kết hợp với oxygen: 2Cu + O₂ → 2CuO.</li>
</ul>
<div class="ex"><b>Ví dụ:</b> Nung 10 g đá vôi CaCO₃ thu được 5,6 g vôi sống CaO và khí CO₂. Tính khối lượng CO₂.
<details><summary>Xem lời giải</summary><div>CaCO₃ → CaO + CO₂. Theo ĐLBTKL: m(CO₂) = 10 − 5,6 = <b>4,4 g</b>.</div></details></div>`,
        key: ["Tổng khối lượng chất tham gia = tổng khối lượng sản phẩm.", "Nguyên nhân: số nguyên tử mỗi nguyên tố không đổi, chỉ liên kết thay đổi.", "Áp dụng: biết khối lượng n − 1 chất, tính được chất còn lại."],
        quiz: [
          { q: "Đốt cháy 3,2 g sulfur cần 3,2 g oxygen, thu được bao nhiêu gam SO₂?", num: 6.4, tol: 0.001, unit: "g", e: "m(SO₂) = 3,2 + 3,2 = 6,4 g." },
          { q: "Cho 5,6 g iron tác dụng vừa đủ với 7,3 g HCl, thu được 12,7 g FeCl₂ và khí H₂. Khối lượng H₂ là:", num: 0.2, tol: 0.001, unit: "g", e: "m(H₂) = 5,6 + 7,3 − 12,7 = 0,2 g." },
          { q: "Khi nung nóng một miếng đồng trong không khí, khối lượng chất rắn tăng lên. Điều này vi phạm định luật bảo toàn khối lượng.", tf: false, e: "Không vi phạm: đồng đã kết hợp với oxygen trong không khí tạo CuO; tổng khối lượng Cu + O₂ = khối lượng CuO." },
          { q: "Định luật bảo toàn khối lượng đúng vì trong phản ứng hoá học:", o: ["Số phân tử không đổi", "Số nguyên tử mỗi nguyên tố không đổi", "Thể tích không đổi", "Số mol không đổi"], a: 1, e: "Số phân tử và số mol có thể thay đổi (2H₂ + O₂ → 2H₂O: 3 phân tử → 2 phân tử), nhưng số nguyên tử thì không." }
        ]
      },
      {
        title: "Lập phương trình hoá học", level: "NM", min: 12, tags: "can bang phuong trinh he so",
        lead: "Phương trình hoá học là “câu văn” của hoá học: ngắn gọn, chính xác và phải cân bằng.",
        body: `
<h2>1. Các bước lập phương trình</h2>
<ol>
<li><b>Viết sơ đồ phản ứng</b> bằng công thức hoá học: H₂ + O₂ ---› H₂O</li>
<li><b>Cân bằng số nguyên tử</b> mỗi nguyên tố hai vế bằng cách đặt <b>hệ số</b> trước công thức: 2H₂ + O₂ ---› 2H₂O</li>
<li><b>Viết phương trình</b>: 2H₂ + O₂ → 2H₂O</li>
</ol>
<div class="callout warn"><b>Không bao giờ sửa chỉ số!</b>Đổi H₂O thành H₂O₂ là tạo ra một chất khác (hydrogen peroxide). Chỉ được thay đổi <b>hệ số</b>.</div>
<h2>2. Mẹo cân bằng</h2>
<ul>
<li><b>Cân bằng nguyên tố xuất hiện ít nhất trước</b>, để H và O sau cùng.</li>
<li><b>Giữ nguyên nhóm nguyên tử</b> (SO₄, NO₃, PO₄, OH) nếu nó không đổi hai vế – coi như một “khối”.</li>
<li><b>Chẵn – lẻ</b>: nếu một bên có số nguyên tử lẻ, bên kia chẵn, nhân 2 bên lẻ: Al + O₂ → Al₂O₃ ⇒ 4Al + 3O₂ → 2Al₂O₃.</li>
<li>Với phản ứng cháy hợp chất hữu cơ CₓHᵧ: cân bằng C, rồi H, cuối cùng O.</li>
</ul>
<p>Thử tự cân bằng trên giấy rồi kiểm tra bằng công cụ dưới đây (công cụ giải hệ phương trình bảo toàn nguyên tử – kể cả phương trình ion):</p>
${w("balancer", { eq: "Al + O2 -> Al2O3" })}
<h2>3. Ý nghĩa của phương trình</h2>
<p>Phương trình cho biết <b>tỉ lệ số nguyên tử, phân tử</b> (và số mol) giữa các chất:</p>
<div class="eq">2H₂ + O₂ → 2H₂O &nbsp;⇒&nbsp; 2 phân tử H₂ : 1 phân tử O₂ : 2 phân tử H₂O</div>
<div class="ex"><b>Ví dụ:</b> Cân bằng: Fe₂O₃ + CO → Fe + CO₂
<details><summary>Xem lời giải</summary><div>Fe: đặt 2 trước Fe. O: vế trái có 3 (Fe₂O₃) + x (CO), vế phải 2y (CO₂); C: x = y ⇒ 3 + x = 2x ⇒ x = 3. <b>Fe₂O₃ + 3CO → 2Fe + 3CO₂</b> (phản ứng trong lò cao luyện gang).</div></details></div>`,
        key: ["3 bước: sơ đồ → cân bằng hệ số → phương trình.", "Chỉ thay đổi hệ số, không sửa chỉ số.", "Mẹo: nguyên tố ít xuất hiện trước, giữ nguyên nhóm nguyên tử, chẵn – lẻ.", "Hệ số cho biết tỉ lệ số phân tử (số mol)."],
        quiz: [
          { q: "Hệ số của O₂ trong phương trình cân bằng: CH₄ + O₂ → CO₂ + H₂O là:", num: 2, tol: 0, e: "CH₄ + 2O₂ → CO₂ + 2H₂O. O vế phải: 2 + 2 = 4 ⇒ 2O₂." },
          { q: "Phương trình nào đã cân bằng đúng?", o: ["Na + Cl₂ → NaCl", "2Na + Cl₂ → 2NaCl", "Na + Cl → NaCl", "2Na + Cl₂ → NaCl₂"], a: 1, e: "Cl₂ có 2 nguyên tử Cl ⇒ 2NaCl ⇒ 2Na. NaCl₂ là công thức sai." },
          { q: "Tổng hệ số (tối giản) của phương trình: Al + HCl → AlCl₃ + H₂ là:", num: 13, tol: 0, hint: "2Al + 6HCl → …", e: "2Al + 6HCl → 2AlCl₃ + 3H₂ ⇒ 2 + 6 + 2 + 3 = 13." },
          { q: "Để cân bằng phương trình, ta có thể đổi H₂O thành H₂O₂.", tf: false, e: "Không được sửa chỉ số – H₂O₂ là chất khác hoàn toàn." },
          { q: "Hệ số của CO₂ trong phản ứng cháy: C₃H₈ + O₂ → CO₂ + H₂O là:", num: 3, tol: 0, e: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O (cân bằng C trước: 3CO₂)." }
        ]
      },
      {
        title: "Các loại phản ứng hoá học cơ bản", level: "NM", min: 10, tags: "hoa hop phan huy the trao doi chay oxi hoa",
        lead: "Có hàng triệu phản ứng hoá học, nhưng phần lớn thuộc về vài “kiểu mẫu” cơ bản.",
        body: `
<h2>1. Phản ứng hoá hợp</h2>
<p>Hai hay nhiều chất tạo thành <b>một chất mới</b>: A + B → AB</p>
<div class="eq">CaO + H₂O → Ca(OH)₂ &nbsp;&nbsp; 4P + 5O₂ → 2P₂O₅</div>
<h2>2. Phản ứng phân huỷ</h2>
<p>Một chất bị tách thành <b>hai hay nhiều chất</b>: AB → A + B (thường cần nhiệt độ, ánh sáng hoặc dòng điện)</p>
<div class="eq">CaCO₃ —t°→ CaO + CO₂ &nbsp;&nbsp; 2KMnO₄ —t°→ K₂MnO₄ + MnO₂ + O₂</div>
<h2>3. Phản ứng thế</h2>
<p>Nguyên tử của một <b>đơn chất</b> thay thế nguyên tử của nguyên tố khác trong hợp chất: A + BC → AC + B</p>
<div class="eq">Zn + 2HCl → ZnCl₂ + H₂↑ &nbsp;&nbsp; Fe + CuSO₄ → FeSO₄ + Cu↓</div>
<h2>4. Phản ứng trao đổi</h2>
<p>Hai hợp chất <b>trao đổi thành phần</b> cho nhau: AB + CD → AD + CB. Chỉ xảy ra khi sản phẩm có <b>chất kết tủa, chất khí hoặc nước</b>.</p>
<div class="eq">NaOH + HCl → NaCl + H₂O &nbsp;&nbsp; BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl</div>
<h2>5. Phản ứng cháy (oxi hoá)</h2>
<p>Phản ứng của chất với oxygen, toả nhiều nhiệt và phát sáng:</p>
<div class="eq">C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O</div>
${w("balancer", { eq: "Fe + CuSO4 -> FeSO4 + Cu", examples: ["CaCO3 -> CaO + CO2", "P + O2 -> P2O5", "Zn + HCl -> ZnCl2 + H2", "BaCl2 + Na2SO4 -> BaSO4 + NaCl", "C2H6O + O2 -> CO2 + H2O", "KClO3 -> KCl + O2"] })}
<div class="callout tip"><b>Kí hiệu</b>↑ – chất khí thoát ra; ↓ – chất kết tủa; t° – cần đun nóng; xt – cần xúc tác. Ở các lớp trên, bạn sẽ thấy cách phân loại quan trọng hơn: phản ứng <b>oxi hoá – khử</b> (có thay đổi số oxi hoá) và phản ứng <b>không oxi hoá – khử</b>.</div>`,
        key: ["Hoá hợp: nhiều chất → 1 chất. Phân huỷ: 1 chất → nhiều chất.", "Thế: đơn chất thay thế nguyên tố trong hợp chất.", "Trao đổi: hai hợp chất đổi thành phần; cần tạo ↓, ↑ hoặc H₂O.", "Cháy: phản ứng với O₂, toả nhiệt, phát sáng."],
        quiz: [
          { q: "Phản ứng 2KClO₃ → 2KCl + 3O₂ thuộc loại:", o: ["Hoá hợp", "Phân huỷ", "Thế", "Trao đổi"], a: 1, e: "Một chất (KClO₃) tạo ra hai chất ⇒ phân huỷ." },
          { q: "Phản ứng Mg + 2HCl → MgCl₂ + H₂ thuộc loại:", o: ["Hoá hợp", "Phân huỷ", "Thế", "Trao đổi"], a: 2, e: "Đơn chất Mg thay thế H trong HCl ⇒ phản ứng thế." },
          { q: "Phản ứng trao đổi NaCl + KNO₃ → NaNO₃ + KCl xảy ra được trong dung dịch.", tf: false, e: "Sai. Các sản phẩm đều tan, không có kết tủa, khí hay nước ⇒ phản ứng không xảy ra." },
          { q: "Ngâm đinh sắt trong dung dịch CuSO₄, hiện tượng quan sát được là:", o: ["Có khí thoát ra", "Có lớp đỏ bám trên đinh, dung dịch nhạt màu xanh", "Dung dịch chuyển sang màu đỏ", "Không có hiện tượng"], a: 1, e: "Fe + CuSO₄ → FeSO₄ + Cu: đồng (màu đỏ) bám lên đinh, Cu²⁺ (màu xanh) giảm dần." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 7: MOL ===================== */
  Chem.chapter({
    id: "mol", icon: "🧮", title: "Mol & tính toán hoá học",
    desc: "Cây cầu nối thế giới hạt với thế giới cân đo: mol, khối lượng mol, thể tích khí, tính theo phương trình, hiệu suất và nồng độ dung dịch.",
    lessons: [
      {
        title: "Mol và số Avogadro", level: "NM", min: 9, tags: "mol so avogadro 6022 hat",
        lead: "Một thìa nước chứa khoảng 1 000 000 000 000 000 000 000 000 phân tử. Đếm từng cái là bất khả – nên nhà hoá học đếm theo “tá” khổng lồ: mol.",
        body: `
<h2>1. Mol là gì?</h2>
<div class="callout key"><b>Định nghĩa</b><b>Mol</b> là lượng chất chứa <b>N<sub>A</sub> = 6,022 × 10²³</b> hạt (nguyên tử, phân tử, ion…) của chất đó. N<sub>A</sub> gọi là <b>số Avogadro</b>.</div>
<p>Giống như “1 tá = 12 cái”, “1 mol = 6,022 × 10²³ hạt”. Ví dụ: 1 mol nguyên tử Fe chứa 6,022 × 10²³ nguyên tử Fe; 1 mol phân tử H₂O chứa 6,022 × 10²³ phân tử H₂O.</p>
<div class="eq">N = n × N<sub>A</sub> &nbsp;&nbsp;⇔&nbsp;&nbsp; n = N / N<sub>A</sub></div>
<p>(n: số mol; N: số hạt)</p>
<div class="callout fun"><b>6,022 × 10²³ lớn cỡ nào?</b>Nếu bạn có 6,022 × 10²³ hạt gạo và rải đều khắp mặt đất của Trái Đất, lớp gạo sẽ dày khoảng 75 m! Còn 6,022 × 10²³ giây là khoảng 19 triệu tỉ năm – gấp hơn 1 triệu lần tuổi vũ trụ.</div>
<h2>2. Cẩn thận với “mol của cái gì”</h2>
<p>1 mol phân tử O₂ chứa 6,022 × 10²³ phân tử nhưng chứa <b>2 × 6,022 × 10²³ nguyên tử O</b>. 1 mol H₂SO₄ chứa 2 mol nguyên tử H, 1 mol S, 4 mol O.</p>
<div class="ex"><b>Ví dụ:</b> 0,25 mol phân tử CO₂ chứa bao nhiêu phân tử? Bao nhiêu nguyên tử O?
<details><summary>Xem lời giải</summary><div>N(CO₂) = 0,25 × 6,022 × 10²³ = <b>1,5055 × 10²³ phân tử</b>. Mỗi phân tử có 2 O ⇒ 3,011 × 10²³ nguyên tử O.</div></details></div>`,
        key: ["1 mol = 6,022 × 10²³ hạt (số Avogadro).", "n = N / N_A.", "Luôn ghi rõ mol nguyên tử hay mol phân tử."],
        quiz: [
          { q: "3,011 × 10²³ phân tử H₂O ứng với bao nhiêu mol?", num: 0.5, tol: 0.001, unit: "mol", e: "n = 3,011 × 10²³ / 6,022 × 10²³ = 0,5 mol." },
          { q: "1 mol phân tử N₂ chứa bao nhiêu mol nguyên tử N?", num: 2, tol: 0, unit: "mol", e: "Mỗi phân tử N₂ có 2 nguyên tử N." },
          { q: "1 mol nguyên tử Fe và 1 mol nguyên tử Cu chứa cùng số nguyên tử.", tf: true, e: "Đúng – mol của bất kì chất nào cũng chứa N_A hạt." },
          { q: "Trong 0,1 mol H₂SO₄ có bao nhiêu mol nguyên tử O?", num: 0.4, tol: 0.001, unit: "mol", e: "Mỗi phân tử H₂SO₄ có 4 O ⇒ 0,1 × 4 = 0,4 mol." }
        ]
      },
      {
        title: "Khối lượng mol & tỉ khối chất khí", level: "NM", min: 11, tags: "khoi luong mol M tinh so mol ti khoi khong khi 29",
        lead: "Khối lượng mol là “trọng lượng” của một mol – con số kì diệu cho phép ta đếm hạt bằng cái cân.",
        body: `
<h2>1. Khối lượng mol (M)</h2>
<p><b>Khối lượng mol</b> của một chất là khối lượng của N<sub>A</sub> hạt chất đó, tính bằng <b>gam/mol</b>. Về trị số, M bằng nguyên tử khối hoặc phân tử khối (amu).</p>
<div class="eq">M(H₂O) = 2 × 1 + 16 = 18 g/mol &nbsp;&nbsp; M(H₂SO₄) = 2 + 32 + 4 × 16 = 98 g/mol</div>
<div class="eq">n = m / M &nbsp;&nbsp;⇔&nbsp;&nbsp; m = n × M</div>
<p>Thử tính khối lượng mol và phần trăm khối lượng các nguyên tố của bất kì chất nào:</p>
${w("molar", { f: "H2SO4" })}
<div class="callout tip"><b>Nguyên tử khối hay dùng (làm tròn)</b>H 1 · C 12 · N 14 · O 16 · Na 23 · Mg 24 · Al 27 · S 32 · Cl 35,5 · K 39 · Ca 40 · Fe 56 · Cu 64 · Zn 65 · Ag 108 · Ba 137.</div>
<h2>2. Tỉ khối của chất khí</h2>
<p>Tỉ khối cho biết khí A nặng hay nhẹ hơn khí B bao nhiêu lần:</p>
<div class="eq">d<sub>A/B</sub> = M<sub>A</sub> / M<sub>B</sub> &nbsp;&nbsp;&nbsp; d<sub>A/kk</sub> = M<sub>A</sub> / 29</div>
<p>(Không khí có khối lượng mol trung bình ≈ 29 g/mol.) Ví dụ CO₂ (44) nặng hơn không khí 44/29 ≈ 1,52 lần nên CO₂ tích tụ ở đáy giếng sâu, hang động – rất nguy hiểm. H₂ (2), He (4) nhẹ hơn không khí nhiều nên bóng bay bay lên.</p>
<div class="ex"><b>Ví dụ:</b> Tính số mol có trong 11,2 g iron.
<details><summary>Xem lời giải</summary><div>n(Fe) = 11,2 / 56 = <b>0,2 mol</b>.</div></details></div>`,
        key: ["M (g/mol) có trị số bằng nguyên tử/phân tử khối.", "n = m / M.", "d_A/B = M_A / M_B; không khí M ≈ 29."],
        quiz: [
          { q: "Khối lượng mol của CaCO₃ (Ca = 40, C = 12, O = 16) là:", num: 100, tol: 0, unit: "g/mol", e: "40 + 12 + 3 × 16 = 100 g/mol." },
          { q: "Số mol trong 4,9 g H₂SO₄ là:", num: 0.05, tol: 0.001, unit: "mol", e: "n = 4,9 / 98 = 0,05 mol." },
          { q: "Khối lượng của 0,3 mol NaOH (Na = 23) là:", num: 12, tol: 0.001, unit: "g", e: "M(NaOH) = 40 g/mol ⇒ m = 0,3 × 40 = 12 g." },
          { q: "Khí nào <b>nặng hơn</b> không khí?", o: ["H₂", "NH₃", "CH₄", "SO₂"], a: 3, e: "M(SO₂) = 64 > 29. H₂ (2), NH₃ (17), CH₄ (16) đều nhẹ hơn không khí." },
          { q: "Khí X có tỉ khối so với H₂ là 22. Khối lượng mol của X là:", num: 44, tol: 0, unit: "g/mol", e: "M_X = 22 × 2 = 44 g/mol (có thể là CO₂, N₂O, C₃H₈)." }
        ]
      },
      {
        title: "Thể tích mol của chất khí", level: "NM", min: 9, tags: "the tich mol dkc 24,79 dktc 22,4 dinh luat avogadro",
        lead: "1 mol khí H₂ nhẹ tênh và 1 mol khí CO₂ nặng gấp 22 lần – vậy mà chúng chiếm cùng một thể tích!",
        body: `
<h2>1. Định luật Avogadro</h2>
<p>Ở cùng nhiệt độ và áp suất, những thể tích <b>bằng nhau</b> của mọi chất khí chứa <b>cùng số phân tử</b>. Lí do: trong chất khí, khoảng cách giữa các phân tử rất lớn so với kích thước phân tử, nên thể tích khí không phụ thuộc vào bản chất phân tử.</p>
<h2>2. Thể tích mol ở điều kiện chuẩn</h2>
<div class="callout key"><b>Điều kiện chuẩn (đkc): 25 °C và 1 bar</b>IUPAC gọi là <b>SATP</b> (standard ambient temperature and pressure). 1 mol bất kì chất khí nào chiếm thể tích <b>24,79 L</b>.</div>
<div class="eq">V = n × 24,79 (L) &nbsp;&nbsp;⇔&nbsp;&nbsp; n = V / 24,79</div>
<div class="callout warn"><b>SATP, STP và con số 22,4 L</b>Theo IUPAC: <b>SATP</b> (25 °C, 1 bar) – 24,79 L/mol; <b>STP</b> (0 °C, 1 bar) – 22,71 L/mol. Con số quen thuộc <b>22,4 L</b> ứng với 0 °C và 1 atm – định nghĩa STP cũ, vẫn gặp trong nhiều sách Mỹ. Luôn đọc kĩ đề dùng điều kiện nào!</div>
<p>Thể tích mol phụ thuộc nhiệt độ và áp suất theo phương trình khí lí tưởng PV = nRT. Mô phỏng dưới đây mặc định n = 1 mol, V = 24,79 L, T = 300 K (gần 25 °C) – áp suất ≈ 100 kPa ≈ 1 bar. Thử tăng nhiệt độ hoặc nén khí:</p>
${w("gas", {})}
<div class="ex"><b>Ví dụ:</b> Tính thể tích ở đkc của 8,8 g CO₂.
<details><summary>Xem lời giải</summary><div>n = 8,8 / 44 = 0,2 mol ⇒ V = 0,2 × 24,79 = <b>4,958 L</b>.</div></details></div>`,
        key: ["Cùng T, P: thể tích bằng nhau ↔ số phân tử bằng nhau (Avogadro).", "Ở đkc (25 °C, 1 bar): 1 mol khí = 24,79 L.", "V = n × 24,79 (SATP); STP của IUPAC (0 °C, 1 bar): 22,71 L; con số 22,4 L ứng với 0 °C, 1 atm."],
        quiz: [
          { q: "Thể tích của 0,5 mol khí O₂ ở đkc là:", num: 12.395, tol: 0.002, unit: "L", e: "V = 0,5 × 24,79 = 12,395 L." },
          { q: "4,958 L khí N₂ ở đkc ứng với bao nhiêu mol?", num: 0.2, tol: 0.001, unit: "mol", e: "n = 4,958 / 24,79 = 0,2 mol." },
          { q: "Ở cùng điều kiện, 1 mol H₂ và 1 mol CO₂ chiếm thể tích như nhau.", tf: true, e: "Đúng – theo định luật Avogadro, thể tích khí chỉ phụ thuộc số mol (ở cùng T, P)." },
          { q: "Thể tích ở đkc của 3,2 g khí SO₂ (S = 32, O = 16) là:", num: 1.2395, tol: 0.003, unit: "L", e: "n = 3,2/64 = 0,05 mol ⇒ V = 0,05 × 24,79 = 1,2395 L." }
        ]
      },
      {
        title: "Tính theo phương trình, chất dư & hiệu suất", level: "NM", min: 13, tags: "tinh theo phuong trinh chat du hieu suat phan ung",
        lead: "Đây là kĩ năng tính toán quan trọng nhất của hoá học phổ thông: từ lượng chất này suy ra lượng chất khác.",
        body: `
<h2>1. Bốn bước tính theo phương trình</h2>
<ol>
<li>Viết và <b>cân bằng</b> phương trình.</li>
<li>Đổi dữ kiện đề bài ra <b>số mol</b>.</li>
<li>Dựa vào <b>tỉ lệ hệ số</b> để tìm số mol chất cần tìm.</li>
<li>Đổi số mol ra đại lượng đề hỏi (m, V, N…).</li>
</ol>
<div class="ex"><b>Ví dụ 1:</b> Cho 6,5 g zinc tác dụng hết với HCl. Tính thể tích H₂ (đkc).
<details><summary>Xem lời giải</summary><div>Zn + 2HCl → ZnCl₂ + H₂. n(Zn) = 6,5 / 65 = 0,1 mol. Theo phương trình n(H₂) = n(Zn) = 0,1 mol ⇒ V = 0,1 × 24,79 = <b>2,479 L</b>.</div></details></div>
<h2>2. Chất dư – chất hết (chất giới hạn)</h2>
<p>Khi biết lượng của <b>cả hai</b> chất tham gia, phải xác định chất nào phản ứng hết. Lập tỉ lệ <b>n / hệ số</b> cho từng chất: chất có tỉ lệ <b>nhỏ hơn</b> sẽ hết, tính sản phẩm theo chất này.</p>
<div class="ex"><b>Ví dụ 2:</b> Đốt 0,4 mol H₂ trong 0,1 mol O₂. Tính khối lượng nước.
<details><summary>Xem lời giải</summary><div>2H₂ + O₂ → 2H₂O. Tỉ lệ: H₂: 0,4/2 = 0,2; O₂: 0,1/1 = 0,1 ⇒ O₂ hết, H₂ dư. n(H₂O) = 2 × 0,1 = 0,2 mol ⇒ m = 0,2 × 18 = <b>3,6 g</b>. H₂ dư 0,4 − 0,2 = 0,2 mol.</div></details></div>
<h2>3. Hiệu suất phản ứng</h2>
<p>Thực tế, phản ứng thường không đạt 100% do phản ứng thuận nghịch, phản ứng phụ, hao hụt…</p>
<div class="eq">H = (lượng thực tế thu được / lượng tính theo lí thuyết) × 100%</div>
<div class="ex"><b>Ví dụ 3:</b> Nung 10 tấn đá vôi (CaCO₃ nguyên chất) thu được 4,48 tấn vôi sống. Tính hiệu suất.
<details><summary>Xem lời giải</summary><div>CaCO₃ → CaO + CO₂. Lí thuyết: 100 tấn CaCO₃ → 56 tấn CaO ⇒ 10 tấn → 5,6 tấn. H = 4,48 / 5,6 × 100% = <b>80%</b>. (Với tỉ lệ khối lượng, có thể dùng đơn vị tấn trực tiếp thay cho mol.)</div></details></div>
<p>Kiểm tra phương trình và khối lượng mol bằng các công cụ:</p>
${w("balancer", { eq: "Zn + HCl -> ZnCl2 + H2" })}`,
        key: ["Cân bằng → đổi ra mol → tỉ lệ hệ số → đổi ra đại lượng cần tìm.", "Chất hết là chất có tỉ lệ n/hệ số nhỏ hơn; tính sản phẩm theo chất hết.", "H = thực tế / lí thuyết × 100%."],
        quiz: [
          { q: "Đốt cháy hoàn toàn 2,4 g magnesium (Mg = 24) trong oxygen. Khối lượng MgO thu được là:", num: 4, tol: 0.001, unit: "g", hint: "2Mg + O₂ → 2MgO", e: "n(Mg) = 0,1 mol ⇒ n(MgO) = 0,1 mol ⇒ m = 0,1 × 40 = 4 g." },
          { q: "Cho 0,2 mol Fe tác dụng với 0,3 mol HCl (Fe + 2HCl → FeCl₂ + H₂). Chất nào dư?", o: ["Fe", "HCl", "Không chất nào dư", "Cả hai"], a: 0, e: "Tỉ lệ: Fe 0,2/1 = 0,2; HCl 0,3/2 = 0,15 ⇒ HCl hết, Fe dư (dư 0,2 − 0,15 = 0,05 mol)." },
          { q: "Theo câu trên, số mol H₂ thu được là:", num: 0.15, tol: 0.001, unit: "mol", e: "Tính theo HCl (chất hết): n(H₂) = 0,3 / 2 = 0,15 mol." },
          { q: "Lí thuyết thu được 20 g sản phẩm, thực tế thu được 15 g. Hiệu suất là:", num: 75, tol: 0.001, unit: "%", e: "H = 15/20 × 100% = 75%." },
          { q: "Khi tính lượng sản phẩm, ta luôn tính theo chất có số mol lớn hơn.", tf: false, e: "Sai. Phải tính theo chất phản ứng hết (tỉ lệ n/hệ số nhỏ hơn), không phải theo số mol lớn hay nhỏ." }
        ]
      },
      {
        title: "Dung dịch: độ tan & nồng độ", level: "NM", min: 12, tags: "dung dich do tan nong do phan tram nong do mol pha loang C% CM",
        lead: "Nước muối sinh lí 0,9% và dung dịch NaOH 1 M – hai cách nói “đậm đặc bao nhiêu”.",
        body: `
<h2>1. Dung dịch, chất tan, dung môi</h2>
<p><b>Dung dịch</b> là hỗn hợp đồng nhất của dung môi và chất tan. Dung dịch <b>chưa bão hoà</b> còn hoà tan thêm được chất tan; dung dịch <b>bão hoà</b> không hoà tan thêm được nữa (ở nhiệt độ đó).</p>
<h2>2. Độ tan (S)</h2>
<p><b>Độ tan</b> của một chất trong nước là số gam chất đó hoà tan tối đa trong <b>100 g nước</b> để tạo dung dịch bão hoà ở nhiệt độ xác định. Ví dụ NaCl: S ≈ 36 g ở 20 °C. Độ tan của chất rắn thường tăng theo nhiệt độ; độ tan của chất khí <b>giảm</b> khi tăng nhiệt độ (nước ngọt có ga để ấm sẽ nhanh hết ga).</p>
<h2>3. Nồng độ phần trăm (C%)</h2>
<div class="eq">C% = m<sub>ct</sub> / m<sub>dd</sub> × 100% &nbsp;&nbsp; với m<sub>dd</sub> = m<sub>ct</sub> + m<sub>dm</sub></div>
<h2>4. Nồng độ mol (C<sub>M</sub>)</h2>
<div class="eq">C<sub>M</sub> = n / V &nbsp;(mol/L, kí hiệu M) &nbsp;&nbsp; V tính bằng lít</div>
<div class="callout tip"><b>Chuyển đổi C% ↔ C<sub>M</sub></b>C<sub>M</sub> = (10 × D × C%) / M, với D là khối lượng riêng dung dịch (g/mL).</div>
<h2>5. Pha loãng dung dịch</h2>
<p>Khi thêm nước, số mol chất tan không đổi:</p>
<div class="eq">C₁V₁ = C₂V₂</div>
<div class="ex"><b>Ví dụ:</b> Hoà tan 8 g NaOH vào nước được 500 mL dung dịch. Tính C<sub>M</sub>. Cần lấy bao nhiêu mL dung dịch này để pha thành 200 mL dung dịch 0,1 M?
<details><summary>Xem lời giải</summary><div>n = 8 / 40 = 0,2 mol; C<sub>M</sub> = 0,2 / 0,5 = <b>0,4 M</b>.<br>C₁V₁ = C₂V₂ ⇒ 0,4 × V₁ = 0,1 × 200 ⇒ V₁ = <b>50 mL</b> (rồi thêm nước đến 200 mL).</div></details></div>
${w("molar", { f: "NaOH" })}`,
        key: ["Độ tan S: số gam chất tan tối đa trong 100 g nước (ở T xác định).", "C% = m_ct / m_dd × 100%; m_dd = m_ct + m_dm.", "C_M = n / V(L).", "Pha loãng: C₁V₁ = C₂V₂."],
        quiz: [
          { q: "Hoà tan 20 g NaCl vào 80 g nước. Nồng độ phần trăm của dung dịch là:", num: 20, tol: 0.001, unit: "%", e: "m_dd = 20 + 80 = 100 g ⇒ C% = 20/100 × 100% = 20%. (Lỗi thường gặp: chia cho 80!)" },
          { q: "Nồng độ mol của dung dịch chứa 0,1 mol HCl trong 200 mL dung dịch là:", num: 0.5, tol: 0.001, unit: "M", e: "C_M = 0,1 / 0,2 = 0,5 M." },
          { q: "Khối lượng NaCl cần để pha 500 g nước muối sinh lí 0,9% là:", num: 4.5, tol: 0.001, unit: "g", e: "m = 500 × 0,9% = 4,5 g." },
          { q: "Pha loãng 100 mL dung dịch H₂SO₄ 2 M thành 500 mL. Nồng độ mới là:", num: 0.4, tol: 0.001, unit: "M", e: "C₂ = C₁V₁/V₂ = 2 × 100 / 500 = 0,4 M." },
          { q: "Độ tan của chất khí trong nước tăng khi tăng nhiệt độ.", tf: false, e: "Sai – độ tan của chất khí giảm khi tăng nhiệt độ (và tăng khi tăng áp suất)." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 8: ACID – BASE – MUỐI – OXIDE ===================== */
  Chem.chapter({
    id: "acidbase", icon: "🧴", title: "Oxide – Acid – Base – Muối",
    desc: "Bốn loại hợp chất vô cơ quan trọng nhất, thang pH và phân bón hoá học.",
    lessons: [
      {
        title: "Oxide", level: "NM", min: 9, tags: "oxide base oxide acid luong tinh trung tinh",
        lead: "Gỉ sắt, cát, vôi sống, khí CO₂ – tất cả đều là oxide.",
        body: `
<h2>1. Khái niệm</h2>
<p><b>Oxide</b> là hợp chất gồm <b>hai nguyên tố</b>, trong đó có một nguyên tố là <b>oxygen</b>. Công thức chung MₓOᵧ.</p>
<p>Tên gọi: <i>tên nguyên tố (kèm hoá trị nếu có nhiều hoá trị) + oxide</i>: Na₂O sodium oxide; FeO iron(II) oxide; Fe₂O₃ iron(III) oxide. Với phi kim dùng tiền tố số: CO carbon monoxide, CO₂ carbon dioxide, SO₃ sulfur trioxide, P₂O₅ diphosphorus pentoxide.</p>
<h2>2. Phân loại theo tính chất</h2>
<table><tr><th>Loại</th><th>Tính chất</th><th>Ví dụ</th></tr>
<tr><td><b>Oxide base</b> (thường là oxide kim loại)</td><td>Tác dụng với acid → muối + nước</td><td>Na₂O, CaO, CuO, Fe₂O₃</td></tr>
<tr><td><b>Oxide acid</b> (thường là oxide phi kim)</td><td>Tác dụng với base → muối + nước</td><td>CO₂, SO₂, SO₃, P₂O₅</td></tr>
<tr><td><b>Oxide lưỡng tính</b></td><td>Tác dụng với cả acid và base</td><td>Al₂O₃, ZnO</td></tr>
<tr><td><b>Oxide trung tính</b></td><td>Không tác dụng với acid, base</td><td>CO, NO, N₂O</td></tr></table>
<div class="eq left">CuO + 2HCl → CuCl₂ + H₂O<br>CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O<br>CaO + H₂O → Ca(OH)₂ &nbsp;(oxide base tan tạo base)<br>SO₃ + H₂O → H₂SO₄ &nbsp;(oxide acid tạo acid)</div>
<div class="callout fun"><b>Mưa acid</b>SO₂ và NO₂ từ khí thải nhà máy, xe cộ phản ứng với hơi nước và oxygen trong không khí tạo H₂SO₄, HNO₃ – làm nước mưa có pH &lt; 5,6, ăn mòn công trình bằng đá vôi và gây hại cây trồng.</div>`,
        key: ["Oxide: 2 nguyên tố, một là O.", "Oxide base + acid → muối + nước; oxide acid + base → muối + nước.", "Al₂O₃, ZnO lưỡng tính; CO, NO trung tính."],
        quiz: [
          { q: "Chất nào là oxide acid?", o: ["CaO", "Fe₂O₃", "P₂O₅", "Na₂O"], a: 2, e: "P₂O₅ là oxide phi kim, tác dụng với base và với nước tạo H₃PO₄." },
          { q: "Oxide nào tác dụng được với cả dung dịch HCl và dung dịch NaOH?", o: ["CuO", "Al₂O₃", "CO", "SO₂"], a: 1, e: "Al₂O₃ là oxide lưỡng tính." },
          { q: "Tên gọi đúng của Fe₂O₃ là:", o: ["Iron oxide", "Iron(II) oxide", "Iron(III) oxide", "Diiron trioxide(II)"], a: 2, e: "Fe trong Fe₂O₃ có hoá trị III ⇒ iron(III) oxide." },
          { q: "CO là oxide acid vì là oxide của phi kim.", tf: false, e: "CO là oxide trung tính – không tác dụng với acid hay base ở điều kiện thường." }
        ]
      },
      {
        title: "Acid", level: "NM", min: 10, tags: "acid tinh chat hoa hoc quy tim kim loai H2 acid manh yeu",
        lead: "Vị chua của chanh, giấm, sữa chua – đều do acid.",
        body: `
<h2>1. Khái niệm</h2>
<p><b>Acid</b> là hợp chất trong phân tử có nguyên tử hydrogen liên kết với gốc acid; khi tan trong nước <b>tạo ra ion H⁺</b>.</p>
<div class="eq">HCl → H⁺ + Cl⁻ &nbsp;&nbsp; H₂SO₄ → 2H⁺ + SO₄²⁻</div>
<table><tr><th>Acid</th><th>Tên</th><th>Gốc acid</th><th>Tên gốc</th></tr>
<tr><td>HCl</td><td>hydrochloric acid</td><td>Cl⁻</td><td>chloride</td></tr>
<tr><td>H₂SO₄</td><td>sulfuric acid</td><td>SO₄²⁻</td><td>sulfate</td></tr>
<tr><td>HNO₃</td><td>nitric acid</td><td>NO₃⁻</td><td>nitrate</td></tr>
<tr><td>H₃PO₄</td><td>phosphoric acid</td><td>PO₄³⁻</td><td>phosphate</td></tr>
<tr><td>H₂CO₃</td><td>carbonic acid</td><td>CO₃²⁻</td><td>carbonate</td></tr>
<tr><td>CH₃COOH</td><td>acetic acid</td><td>CH₃COO⁻</td><td>acetate</td></tr></table>
<h2>2. Tính chất hoá học</h2>
<ol>
<li>Làm <b>quỳ tím hoá đỏ</b>.</li>
<li>Tác dụng với <b>kim loại</b> (đứng trước H trong dãy hoạt động) → muối + H₂↑: Fe + 2HCl → FeCl₂ + H₂</li>
<li>Tác dụng với <b>base</b> → muối + nước (phản ứng trung hoà): NaOH + HCl → NaCl + H₂O</li>
<li>Tác dụng với <b>oxide base</b> → muối + nước: CuO + H₂SO₄ → CuSO₄ + H₂O</li>
<li>Tác dụng với <b>muối</b> → muối mới + acid mới: CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O</li>
</ol>
<h2>3. Acid mạnh và acid yếu</h2>
<p><b>Acid mạnh</b> phân li hoàn toàn trong nước (HCl, HNO₃, H₂SO₄); <b>acid yếu</b> chỉ phân li một phần (CH₃COOH, H₂CO₃, H₂S). Cùng nồng độ, acid mạnh có pH nhỏ hơn – thử so sánh:</p>
${w("ph", { mode: "calc" })}
<div class="callout warn"><b>An toàn</b>H₂SO₄ đặc có tính háo nước mạnh (làm đen đường, giấy) và gây bỏng nặng. Luôn rót acid vào nước, không làm ngược lại.</div>`,
        key: ["Acid tan trong nước tạo H⁺.", "Tính chất: quỳ → đỏ; + kim loại → muối + H₂; + base; + oxide base; + muối.", "Acid mạnh phân li hoàn toàn, acid yếu phân li một phần."],
        quiz: [
          { q: "Kim loại nào <b>không</b> tác dụng với dung dịch HCl?", o: ["Zn", "Fe", "Mg", "Cu"], a: 3, e: "Cu đứng sau H trong dãy hoạt động hoá học nên không đẩy được H khỏi HCl." },
          { q: "Gốc acid của H₂SO₄ có tên là:", o: ["Sulfide", "Sulfite", "Sulfate", "Sulfur"], a: 2, e: "SO₄²⁻: sulfate. (SO₃²⁻ là sulfite, S²⁻ là sulfide.)" },
          { q: "Nhỏ dung dịch HCl lên đá vôi thấy sủi bọt khí. Khí đó là:", o: ["H₂", "O₂", "CO₂", "Cl₂"], a: 2, e: "CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O." },
          { q: "Acetic acid (trong giấm) là acid mạnh.", tf: false, e: "Acetic acid là acid yếu, chỉ phân li một phần (~1% ở 0,1 M)." },
          { q: "Cho 2,8 g Fe tác dụng hết với HCl dư. Thể tích H₂ (đkc) là:", num: 1.2395, tol: 0.003, unit: "L", e: "n(Fe) = 2,8/56 = 0,05 mol = n(H₂) ⇒ V = 0,05 × 24,79 = 1,2395 L." }
        ]
      },
      {
        title: "Base", level: "NM", min: 9, tags: "base kiem tinh chat hoa hoc phenolphthalein trung hoa",
        lead: "Xà phòng trơn tay, nước vôi ăn da – đó là đặc trưng của base.",
        body: `
<h2>1. Khái niệm</h2>
<p><b>Base</b> là hợp chất trong phân tử có nguyên tử kim loại liên kết với nhóm hydroxide (–OH); khi tan trong nước <b>tạo ra ion OH⁻</b>.</p>
<div class="eq">NaOH → Na⁺ + OH⁻ &nbsp;&nbsp; Ba(OH)₂ → Ba²⁺ + 2OH⁻</div>
<ul>
<li><b>Base tan (kiềm)</b>: NaOH, KOH, Ca(OH)₂ (ít tan), Ba(OH)₂.</li>
<li><b>Base không tan</b>: Cu(OH)₂ (xanh lam), Fe(OH)₃ (nâu đỏ), Mg(OH)₂ (trắng)…</li>
</ul>
<h2>2. Tính chất hoá học</h2>
<ol>
<li>Dung dịch kiềm làm <b>quỳ tím hoá xanh</b>, <b>phenolphthalein hoá hồng</b>.</li>
<li>Tác dụng với <b>acid</b> → muối + nước (trung hoà): Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O</li>
<li>Dung dịch kiềm tác dụng với <b>oxide acid</b>: 2NaOH + CO₂ → Na₂CO₃ + H₂O</li>
<li>Dung dịch kiềm tác dụng với <b>dung dịch muối</b> tạo kết tủa: 2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄</li>
<li>Base không tan bị <b>nhiệt phân</b>: Cu(OH)₂ —t°→ CuO + H₂O</li>
</ol>
<h2>3. Phản ứng trung hoà – xem trực tiếp</h2>
<p>Thêm dần NaOH vào HCl: pH tăng chậm rồi “nhảy vọt” quanh điểm tương đương; phenolphthalein chuyển hồng khi pH &gt; 8,2.</p>
${w("titration", { acid: "strong" })}`,
        key: ["Base chứa nhóm OH; kiềm tan trong nước tạo OH⁻.", "Kiềm: quỳ → xanh, phenolphthalein → hồng.", "Base + acid → muối + nước; kiềm + oxide acid; kiềm + muối → kết tủa; base không tan bị nhiệt phân."],
        quiz: [
          { q: "Nhỏ phenolphthalein vào dung dịch NaOH, dung dịch có màu:", o: ["Không màu", "Hồng", "Xanh", "Đỏ"], a: 1, e: "Phenolphthalein chuyển hồng trong môi trường base (pH > 8,2)." },
          { q: "Base nào <b>không tan</b> trong nước?", o: ["KOH", "NaOH", "Ba(OH)₂", "Fe(OH)₃"], a: 3, e: "Fe(OH)₃ là kết tủa màu nâu đỏ." },
          { q: "Cần bao nhiêu mol NaOH để trung hoà vừa đủ 0,1 mol H₂SO₄?", num: 0.2, tol: 0.001, unit: "mol", hint: "2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O", e: "Theo tỉ lệ 2 : 1 ⇒ n(NaOH) = 0,2 mol." },
          { q: "Nhiệt phân Cu(OH)₂ thu được CuO và nước.", tf: true, e: "Đúng: Cu(OH)₂ (xanh lam) → CuO (đen) + H₂O." }
        ]
      },
      {
        title: "Thang pH & chất chỉ thị", level: "NM", min: 9, tags: "pH thang pH chat chi thi quy tim phenolphthalein",
        lead: "Dạ dày của bạn có pH ≈ 1,5 – đủ acid để hoà tan một chiếc đinh. Máu của bạn lại luôn giữ pH 7,35–7,45.",
        body: `
<h2>1. Thang pH</h2>
<p><b>pH</b> là đại lượng cho biết độ acid hay base của dung dịch, thường có giá trị từ 0 đến 14 (ở 25 °C):</p>
<ul><li>pH &lt; 7: môi trường <b>acid</b> (pH càng nhỏ, tính acid càng mạnh).</li>
<li>pH = 7: <b>trung tính</b> (nước tinh khiết).</li>
<li>pH &gt; 7: môi trường <b>base</b> (pH càng lớn, tính base càng mạnh).</li></ul>
<div class="eq">pH = −log[H⁺] &nbsp;&nbsp;⇔&nbsp;&nbsp; [H⁺] = 10<sup>−pH</sup></div>
<p>Kéo thanh trượt hoặc chạm vào một chất quen thuộc để xem pH, nồng độ ion và màu các chất chỉ thị:</p>
${w("ph", { pH: 2.9 })}
<h2>2. Chất chỉ thị</h2>
<table><tr><th>Chỉ thị</th><th>Acid</th><th>Trung tính</th><th>Base</th></tr>
<tr><td>Quỳ tím</td><td>Đỏ</td><td>Tím</td><td>Xanh</td></tr>
<tr><td>Phenolphthalein</td><td>Không màu</td><td>Không màu</td><td>Hồng (pH &gt; 8,2)</td></tr>
<tr><td>Methyl da cam</td><td>Đỏ (pH &lt; 3,1)</td><td colspan="2">Vàng (pH &gt; 4,4)</td></tr></table>
<div class="callout fun"><b>Chỉ thị tự nhiên</b>Nước bắp cải tím chuyển đỏ trong acid, xanh lục – vàng trong base mạnh nhờ sắc tố anthocyanin. Bạn có thể tự làm bộ chỉ thị pH tại nhà!</div>
<h2>3. pH trong đời sống</h2>
<ul><li>Đất trồng chua (pH thấp) được cải tạo bằng vôi.</li><li>Nước mưa bình thường pH ≈ 5,6 (do CO₂ hoà tan); mưa acid pH &lt; 5,6.</li><li>Dầu gội, mĩ phẩm được điều chỉnh pH phù hợp với da (≈ 5,5).</li></ul>`,
        key: ["pH < 7 acid; = 7 trung tính; > 7 base.", "pH = −log[H⁺]; pH giảm 1 ⇔ [H⁺] tăng 10 lần.", "Quỳ: đỏ (acid) – tím – xanh (base); phenolphthalein hồng khi pH > 8,2."],
        quiz: [
          { q: "Dung dịch có [H⁺] = 10⁻³ M có pH bằng:", num: 3, tol: 0, e: "pH = −log(10⁻³) = 3 ⇒ môi trường acid." },
          { q: "Dung dịch nào có pH lớn nhất?", o: ["Nước chanh", "Nước tinh khiết", "Giấm ăn", "Nước xà phòng"], a: 3, e: "Nước xà phòng có tính base (pH ≈ 9–10)." },
          { q: "Dung dịch pH = 2 có [H⁺] gấp bao nhiêu lần dung dịch pH = 4?", num: 100, tol: 0, unit: "lần", e: "10⁻² / 10⁻⁴ = 100 lần." },
          { q: "Nhỏ quỳ tím vào nước tinh khiết, quỳ chuyển sang màu xanh.", tf: false, e: "Nước tinh khiết trung tính (pH = 7), quỳ tím giữ màu tím." }
        ]
      },
      {
        title: "Muối & phản ứng trong dung dịch", level: "NM", min: 11, tags: "muoi tinh tan ket tua phan ung trao doi dieu kien",
        lead: "Muối không chỉ là NaCl: phấn viết bảng, thạch cao, phèn chua, baking soda… đều là muối.",
        body: `
<h2>1. Khái niệm và tên gọi</h2>
<p><b>Muối</b> là hợp chất được tạo thành khi thay thế ion H⁺ của acid bằng ion kim loại (hoặc ion ammonium NH₄⁺). Tên muối = <i>tên kim loại (kèm hoá trị nếu nhiều hoá trị) + tên gốc acid</i>:</p>
<p>NaCl sodium chloride · CaCO₃ calcium carbonate · CuSO₄ copper(II) sulfate · FeCl₃ iron(III) chloride · NH₄NO₃ ammonium nitrate · NaHCO₃ sodium hydrogencarbonate (baking soda).</p>
<h2>2. Tính tan (cần nhớ)</h2>
<ul>
<li>Mọi muối của Na⁺, K⁺, NH₄⁺ và mọi muối nitrate (NO₃⁻) đều <b>tan</b>.</li>
<li>Muối chloride tan, trừ <b>AgCl↓</b> (trắng) và PbCl₂ (ít tan).</li>
<li>Muối sulfate tan, trừ <b>BaSO₄↓</b> (trắng), PbSO₄↓; CaSO₄ ít tan.</li>
<li>Muối carbonate, phosphate hầu hết <b>không tan</b> (trừ của Na⁺, K⁺, NH₄⁺).</li>
</ul>
<h2>3. Tính chất hoá học</h2>
<ol>
<li><b>Muối + kim loại</b> → muối mới + kim loại mới (kim loại mạnh đẩy kim loại yếu): Fe + CuSO₄ → FeSO₄ + Cu</li>
<li><b>Muối + acid</b> → muối mới + acid mới: Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O</li>
<li><b>Muối + base</b> (dd) → muối mới + base mới: FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl</li>
<li><b>Muối + muối</b> (dd) → hai muối mới: AgNO₃ + NaCl → AgCl↓ + NaNO₃</li>
<li>Một số muối bị <b>nhiệt phân</b>: CaCO₃ → CaO + CO₂; 2KNO₃ → 2KNO₂ + O₂</li>
</ol>
<div class="callout key"><b>Điều kiện phản ứng trao đổi trong dung dịch</b>Sản phẩm phải có ít nhất một chất <b>kết tủa</b>, <b>chất khí</b> hoặc <b>nước</b> (chất điện li yếu).</div>
${w("balancer", { eq: "FeCl3 + NaOH -> Fe(OH)3 + NaCl", examples: ["AgNO3 + NaCl -> AgCl + NaNO3", "BaCl2 + H2SO4 -> BaSO4 + HCl", "Na2CO3 + HCl -> NaCl + CO2 + H2O", "CuSO4 + NaOH -> Cu(OH)2 + Na2SO4", "Ag^+ + Cl^- -> AgCl"] })}
<div class="ex"><b>Ví dụ:</b> Làm sao nhận biết hai dung dịch không màu NaCl và Na₂SO₄?
<details><summary>Xem lời giải</summary><div>Nhỏ dung dịch BaCl₂: ống xuất hiện kết tủa trắng là Na₂SO₄ (BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl); ống không hiện tượng là NaCl.</div></details></div>`,
        key: ["Muối = ion kim loại (hoặc NH₄⁺) + gốc acid.", "Muối Na⁺, K⁺, NH₄⁺, NO₃⁻ đều tan; AgCl, BaSO₄, CaCO₃ không tan.", "Muối + kim loại / acid / base / muối; trao đổi cần ↓, ↑ hoặc H₂O."],
        quiz: [
          { q: "Muối nào <b>không tan</b> trong nước?", o: ["KNO₃", "NaCl", "BaSO₄", "(NH₄)₂SO₄"], a: 2, e: "BaSO₄ là kết tủa trắng, không tan cả trong acid – dùng để nhận biết ion sulfate." },
          { q: "Cặp chất nào phản ứng được với nhau trong dung dịch?", o: ["NaCl + KNO₃", "AgNO₃ + HCl", "Na₂SO₄ + KCl", "CuSO₄ + NaNO₃"], a: 1, e: "AgNO₃ + HCl → AgCl↓ + HNO₃ (tạo kết tủa)." },
          { q: "Tên gọi của NaHCO₃ là:", o: ["Sodium carbonate", "Sodium hydrogencarbonate", "Sodium hydroxide", "Sodium carbide"], a: 1, e: "NaHCO₃ – sodium hydrogencarbonate (baking soda, thuốc muối)." },
          { q: "Copper có thể đẩy iron ra khỏi dung dịch FeSO₄.", tf: false, e: "Sai. Cu hoạt động kém hơn Fe nên không đẩy được Fe. Ngược lại, Fe đẩy được Cu khỏi CuSO₄." },
          { q: "Cho dung dịch chứa 0,1 mol AgNO₃ tác dụng với NaCl dư. Khối lượng kết tủa AgCl (Ag = 108, Cl = 35,5) là:", num: 14.35, tol: 0.002, unit: "g", e: "n(AgCl) = n(AgNO₃) = 0,1 mol; M(AgCl) = 143,5 ⇒ m = 14,35 g." }
        ]
      },
      {
        title: "Phân bón hoá học", level: "NM", min: 8, tags: "phan bon dam lan kali NPK ure",
        lead: "Một nửa dân số thế giới có lương thực là nhờ phân bón hoá học.",
        body: `
<h2>1. Cây cần gì?</h2>
<p>Ngoài C, H, O (từ không khí và nước), cây cần các <b>nguyên tố đa lượng</b> N, P, K; trung lượng Ca, Mg, S; và vi lượng (Fe, Mn, Zn, Cu, B, Mo…).</p>
<h2>2. Các loại phân bón</h2>
<table><tr><th>Loại</th><th>Vai trò</th><th>Ví dụ</th><th>Đánh giá theo</th></tr>
<tr><td><b>Phân đạm</b> (N)</td><td>Kích thích thân, lá phát triển, lá xanh</td><td>Urea (NH₂)₂CO (~46% N), NH₄NO₃, (NH₄)₂SO₄</td><td>% N</td></tr>
<tr><td><b>Phân lân</b> (P)</td><td>Phát triển rễ, ra hoa, kết quả</td><td>Superphosphate Ca(H₂PO₄)₂, lân nung chảy</td><td>% P₂O₅</td></tr>
<tr><td><b>Phân kali</b> (K)</td><td>Tăng chất lượng hạt, quả; chống chịu sâu bệnh, rét</td><td>KCl, K₂SO₄</td><td>% K₂O</td></tr>
<tr><td><b>Phân hỗn hợp NPK</b></td><td>Cung cấp đồng thời N, P, K</td><td>NPK 16-16-8</td><td>%N - %P₂O₅ - %K₂O</td></tr></table>
${w("molar", { f: "(NH2)2CO" })}
<div class="ex"><b>Ví dụ:</b> Tính phần trăm khối lượng N trong urea (NH₂)₂CO.
<details><summary>Xem lời giải</summary><div>M = 2 × (14 + 2) + 12 + 16 = 60 g/mol; %N = 28/60 × 100% ≈ <b>46,7%</b> – hàm lượng N cao nhất trong các loại phân đạm thông dụng.</div></details></div>
<div class="callout warn"><b>Dùng phân bón có trách nhiệm</b>Bón thừa phân đạm làm nitrate tích tụ trong rau, ô nhiễm nguồn nước (phú dưỡng – tảo nở hoa làm cá chết). Không bón urea cùng vôi (mất đạm do tạo NH₃).</div>`,
        key: ["Ba nguyên tố đa lượng: N (đạm), P (lân), K (kali).", "Đạm đánh giá theo %N; lân theo %P₂O₅; kali theo %K₂O.", "Urea (NH₂)₂CO có ~46% N.", "Bón đúng loại, đúng liều, đúng lúc để tránh ô nhiễm."],
        quiz: [
          { q: "Phân bón nào là phân đạm?", o: ["KCl", "Ca(H₂PO₄)₂", "(NH₂)₂CO", "K₂SO₄"], a: 2, e: "Urea (NH₂)₂CO cung cấp nitrogen." },
          { q: "Phần trăm khối lượng N trong NH₄NO₃ (N = 14, H = 1, O = 16) là:", num: 35, tol: 0.002, unit: "%", e: "M = 80 g/mol; có 2 N ⇒ 28/80 × 100% = 35%." },
          { q: "Độ dinh dưỡng của phân lân được đánh giá theo:", o: ["% P", "% P₂O₅", "% H₃PO₄", "% Ca"], a: 1, e: "Quy ước đánh giá phân lân theo hàm lượng P₂O₅ tương ứng." },
          { q: "Bón càng nhiều phân đạm, cây càng tốt và không ảnh hưởng gì đến môi trường.", tf: false, e: "Bón thừa đạm gây tích tụ nitrate trong nông sản và ô nhiễm nguồn nước." }
        ]
      }
    ]
  });
})();
