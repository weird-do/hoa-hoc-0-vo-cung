/* PHẦN I (a): Chất – Nguyên tử – Lớp vỏ electron – Bảng tuần hoàn */
(function () {
  var Chem = window.Chem, w = Chem.w;

  /* ===================== CHƯƠNG 1 ===================== */
  Chem.chapter({
    id: "chat", part: "p1", order: 1, icon: "🧪", title: "Chất và sự biến đổi của chất",
    desc: "Điểm xuất phát: hoá học nghiên cứu gì, chất tồn tại ở những thể nào, hỗn hợp và cách tách, biến đổi vật lí khác biến đổi hoá học ra sao.",
    lessons: [
      {
        title: "Hoá học là gì? Chất quanh ta", level: "K6", min: 8, tags: "vat the tinh chat vat li hoa hoc an toan",
        lead: "Mọi thứ bạn chạm vào – không khí, nước, cơ thể bạn, chiếc điện thoại – đều được tạo nên từ chất. Hoá học là khoa học về chất.",
        body: `
<h2>1. Hoá học nghiên cứu gì?</h2>
<p><b>Hoá học</b> là ngành khoa học nghiên cứu về <b>thành phần, cấu trúc, tính chất và sự biến đổi của chất</b>, cùng với năng lượng đi kèm những biến đổi đó.</p>
<div class="callout key"><b>Vật thể và chất</b>Vật thể là những gì có hình dạng, chiếm chỗ trong không gian (cái cốc, cây bút, đám mây). <b>Chất</b> là thứ tạo nên vật thể: cái cốc làm bằng <i>thuỷ tinh</i>, ruột bút chì làm bằng <i>graphite</i> (than chì), đám mây gồm những giọt <i>nước</i>.</div>
<ul>
<li><b>Vật thể tự nhiên</b>: có sẵn trong tự nhiên – cây mía, quặng sắt, nước biển.</li>
<li><b>Vật thể nhân tạo</b>: do con người làm ra – xe đạp, chai nhựa, viên thuốc.</li>
<li><b>Vật sống / vật không sống</b>: con mèo (sống) – hòn đá (không sống).</li>
</ul>
<h2>2. Tính chất của chất</h2>
<p>Mỗi chất có những tính chất riêng giúp ta nhận ra nó:</p>
<table><tr><th>Tính chất vật lí</th><th>Tính chất hoá học</th></tr>
<tr><td>Thể (rắn, lỏng, khí), màu, mùi, vị, khối lượng riêng, nhiệt độ nóng chảy, nhiệt độ sôi, tính tan, tính dẫn điện – dẫn nhiệt…</td>
<td>Khả năng <b>biến đổi thành chất khác</b>: cháy được, bị gỉ, bị phân huỷ khi đun nóng, tác dụng với acid…</td></tr>
<tr><td>Ví dụ: nước sôi ở 100 °C (áp suất 1 atm), đông đặc ở 0 °C.</td><td>Ví dụ: sắt để lâu ngoài không khí ẩm bị gỉ; cồn cháy tạo khí carbon dioxide và hơi nước.</td></tr></table>
<h2>3. Ba "tầng" để hiểu hoá học</h2>
<p>Nhà hoá học luôn suy nghĩ ở ba cấp độ cùng lúc – hãy tập thói quen này ngay từ đầu:</p>
<ol>
<li><b>Vĩ mô</b> – những gì mắt thấy: nước đá tan thành nước lỏng.</li>
<li><b>Vi mô (hạt)</b> – điều xảy ra với các phân tử: các phân tử H₂O rời khỏi vị trí cố định và trượt lên nhau.</li>
<li><b>Kí hiệu</b> – cách viết gọn: H₂O(s) → H₂O(l).</li>
</ol>
${w("atom", { Z: 8, build: false })}
<h2>4. Hoá học quanh ta</h2>
<p>Nấu ăn (protein biến tính khi chiên trứng), y học (thuốc giảm đau, vaccine), năng lượng (pin lithium-ion, xăng dầu), nông nghiệp (phân bón), vật liệu (nhựa, thép, bán dẫn), môi trường (xử lí nước, giảm khí thải)… Hiểu hoá học giúp bạn dùng các chất <b>an toàn</b> và <b>hiệu quả</b>.</p>
<h2>5. An toàn trong phòng thí nghiệm</h2>
<div class="callout warn"><b>Quy tắc vàng</b>
<ul style="margin:0">
<li>Không ăn uống, không nếm hoá chất; ngửi hoá chất bằng cách phẩy nhẹ hơi về mũi.</li>
<li>Đeo kính bảo hộ, găng tay, áo choàng; buộc gọn tóc.</li>
<li>Đọc kĩ nhãn và kí hiệu cảnh báo: dễ cháy 🔥, ăn mòn, độc ☠️, nguy hại môi trường.</li>
<li>Khi pha loãng acid đặc: <b>rót từ từ acid vào nước</b>, không làm ngược lại.</li>
<li>Báo ngay cho giáo viên khi có sự cố; rửa vùng da dính hoá chất dưới vòi nước nhiều phút.</li>
</ul></div>`,
        key: ["Hoá học nghiên cứu thành phần, cấu trúc, tính chất và sự biến đổi của chất.", "Vật thể được tạo nên từ chất.", "Tính chất vật lí không làm chất biến đổi; tính chất hoá học là khả năng biến thành chất khác.", "Luôn suy nghĩ ở 3 cấp: vĩ mô – hạt – kí hiệu."],
        quiz: [
          { q: "Trong câu “Chiếc nồi được làm bằng nhôm”, đâu là <b>chất</b>?", o: ["Chiếc nồi", "Nhôm", "Cả hai", "Không có chất nào"], a: 1, e: "Chiếc nồi là vật thể; nhôm (aluminium) là chất tạo nên vật thể đó." },
          { q: "Tính chất nào sau đây là tính chất <b>hoá học</b>?", o: ["Đồng dẫn điện tốt", "Đường tan trong nước", "Gỗ cháy được", "Nước sôi ở 100 °C"], a: 2, e: "Cháy là biến đổi tạo chất mới (CO₂, H₂O…) nên “cháy được” là tính chất hoá học. Các ý còn lại là tính chất vật lí." },
          { q: "Vật thể nào là vật thể <b>nhân tạo</b>?", o: ["Quặng bauxite", "Cây lúa", "Viên gạch", "Nước mưa"], a: 2, e: "Viên gạch do con người nung từ đất sét – vật thể nhân tạo." },
          { q: "Khi pha loãng sulfuric acid đặc, ta rót nước vào acid.", tf: false, e: "Sai và rất nguy hiểm! Phải rót từ từ acid vào nước vì quá trình hoà tan toả rất nhiều nhiệt, nước rót vào acid có thể sôi bùng và bắn acid ra ngoài." },
          { q: "Viết “H₂O(s) → H₂O(l)” là mô tả sự tan chảy của nước đá ở cấp độ nào?", o: ["Vĩ mô", "Vi mô", "Kí hiệu", "Năng lượng"], a: 2, e: "Đây là cách biểu diễn bằng kí hiệu hoá học (công thức + trạng thái)." }
        ]
      },
      {
        title: "Ba thể của chất & sự chuyển thể", level: "K6", min: 9, tags: "ran long khi nong chay soi bay hoi ngung tu thang hoa",
        lead: "Cùng là nước nhưng có thể là băng, là nước lỏng hay hơi nước. Điều gì khác nhau ở cấp độ hạt?",
        body: `
<h2>1. Ba thể cơ bản</h2>
<table><tr><th></th><th>Rắn</th><th>Lỏng</th><th>Khí</th></tr>
<tr><td><b>Sắp xếp hạt</b></td><td>Rất khít, trật tự</td><td>Khít, không trật tự</td><td>Rất xa nhau</td></tr>
<tr><td><b>Chuyển động hạt</b></td><td>Dao động tại chỗ</td><td>Trượt lên nhau</td><td>Hỗn loạn, rất nhanh</td></tr>
<tr><td><b>Hình dạng</b></td><td>Xác định</td><td>Theo bình chứa</td><td>Theo bình chứa</td></tr>
<tr><td><b>Thể tích</b></td><td>Xác định</td><td>Xác định</td><td>Chiếm toàn bộ bình</td></tr>
<tr><td><b>Nén được?</b></td><td>Hầu như không</td><td>Rất khó</td><td>Dễ</td></tr></table>
<p>Kéo thanh nhiệt độ bên dưới để thấy các phân tử nước thay đổi cách sắp xếp và chuyển động:</p>
${w("states", { T: -20 })}
<h2>2. Sự chuyển thể</h2>
<div class="eq">Rắn ⇄ Lỏng ⇄ Khí</div>
<ul>
<li><b>Nóng chảy</b>: rắn → lỏng (nước đá tan ở 0 °C). Ngược lại là <b>đông đặc</b>.</li>
<li><b>Bay hơi</b>: lỏng → khí, xảy ra ở mặt thoáng ở mọi nhiệt độ (quần áo phơi khô). <b>Sôi</b> là bay hơi mạnh trong toàn khối chất lỏng, ở nhiệt độ xác định (nước: 100 °C ở 1 atm).</li>
<li><b>Ngưng tụ</b>: khí → lỏng (hơi nước đọng thành giọt trên nắp nồi).</li>
<li><b>Thăng hoa</b>: rắn → khí trực tiếp (băng phiến, “đá khô” CO₂ rắn ở −78,5 °C). Ngược lại là <b>ngưng kết</b> (tạo sương giá).</li>
</ul>
<div class="callout key"><b>Vì sao có chuyển thể?</b>Khi đun nóng, các hạt nhận năng lượng, chuyển động mạnh hơn, đủ sức “bứt” khỏi lực hút giữa chúng. Trong lúc đang chuyển thể (vd nước đá đang tan), nhiệt độ <b>giữ nguyên</b> vì năng lượng cung cấp được dùng để phá vỡ lực hút giữa các hạt chứ không làm tăng tốc độ hạt.</div>
<div class="callout fun"><b>Thể thứ tư?</b>Ở nhiệt độ cực cao (Mặt Trời, tia sét, đèn neon), các nguyên tử bị tách electron tạo thành <b>plasma</b> – một hỗn hợp ion và electron tự do. Plasma chiếm phần lớn vật chất nhìn thấy trong vũ trụ!</div>
<div class="callout tip"><b>Nhiệt độ sôi phụ thuộc áp suất</b>Trên đỉnh Fansipan (≈ 3 143 m), áp suất khí quyển thấp hơn nên nước sôi ở khoảng 90 °C – nấu cơm lâu chín hơn. Ngược lại, nồi áp suất làm tăng áp suất nên nước sôi ở ~120 °C, thức ăn chín nhanh.</div>`,
        key: ["Rắn: hạt khít, trật tự, dao động tại chỗ. Lỏng: hạt khít, trượt lên nhau. Khí: hạt xa nhau, chuyển động hỗn loạn.", "Nóng chảy ⇄ đông đặc; bay hơi/sôi ⇄ ngưng tụ; thăng hoa ⇄ ngưng kết.", "Trong khi chuyển thể, nhiệt độ của chất tinh khiết không đổi."],
        quiz: [
          { q: "Ở thể nào các hạt ở xa nhau nhất và dễ bị nén nhất?", o: ["Rắn", "Lỏng", "Khí", "Như nhau"], a: 2, e: "Ở thể khí, khoảng cách giữa các hạt rất lớn so với kích thước hạt nên khí dễ bị nén." },
          { q: "Băng phiến để trong tủ quần áo nhỏ dần rồi biến mất. Đó là hiện tượng gì?", o: ["Nóng chảy", "Bay hơi", "Thăng hoa", "Ngưng tụ"], a: 2, e: "Băng phiến (naphthalene) chuyển trực tiếp từ rắn sang khí – sự thăng hoa." },
          { q: "Trong khi nước đá đang tan ở áp suất 1 atm, nhiệt độ hỗn hợp nước đá – nước luôn là 0 °C.", tf: true, e: "Đúng. Năng lượng nhận vào được dùng để phá vỡ lực hút giữa các phân tử, nên nhiệt độ giữ ở 0 °C cho đến khi đá tan hết." },
          { q: "Chất lỏng có đặc điểm nào?", o: ["Có hình dạng và thể tích xác định", "Có thể tích xác định, hình dạng theo bình chứa", "Không có thể tích xác định", "Hạt sắp xếp trật tự"], a: 1, e: "Chất lỏng giữ nguyên thể tích nhưng chảy theo hình dạng bình chứa." },
          { q: "Ở vùng núi cao, nước sôi ở nhiệt độ…", o: ["cao hơn 100 °C", "thấp hơn 100 °C", "đúng 100 °C", "không thể sôi"], a: 1, e: "Áp suất khí quyển thấp hơn nên phân tử nước dễ thoát ra hơn – nhiệt độ sôi giảm." }
        ]
      },
      {
        title: "Chất tinh khiết, hỗn hợp & cách tách chất", level: "K6", min: 10, tags: "don chat hop chat dung dich huyen phu nhu tuong loc chung cat chiet co can",
        lead: "Nước biển, không khí, sữa đều là hỗn hợp. Làm sao để lấy được muối từ nước biển hay cồn từ rượu?",
        body: `
<h2>1. Chất tinh khiết và hỗn hợp</h2>
<ul>
<li><b>Chất tinh khiết</b> chỉ gồm một chất, có tính chất xác định (nước cất sôi đúng 100 °C ở 1 atm).</li>
<li><b>Hỗn hợp</b> gồm hai hay nhiều chất trộn lẫn; mỗi chất vẫn giữ tính chất riêng; tính chất hỗn hợp thay đổi theo tỉ lệ (nước muối sôi trên 100 °C).</li>
</ul>
<p>Chất tinh khiết lại chia thành:</p>
<ul>
<li><b>Đơn chất</b>: tạo nên từ <b>một</b> nguyên tố – O₂, Fe, Cu, N₂, kim cương (C).</li>
<li><b>Hợp chất</b>: tạo nên từ <b>hai nguyên tố trở lên</b> – H₂O, NaCl, CO₂, C₁₂H₂₂O₁₁ (đường mía).</li>
</ul>
${w("mol3d", { ids: ["o2", "n2", "h2o", "co2", "nh3", "ch4"] }, "Đơn chất (O₂, N₂) và hợp chất (H₂O, CO₂, NH₃, CH₄)")}
<h2>2. Các loại hỗn hợp</h2>
<table><tr><th>Loại</th><th>Đặc điểm</th><th>Ví dụ</th></tr>
<tr><td><b>Đồng nhất</b> (dung dịch)</td><td>Thành phần giống nhau ở mọi nơi, không thấy được các chất riêng</td><td>Nước muối, không khí, giấm</td></tr>
<tr><td><b>Không đồng nhất</b></td><td>Thấy được ranh giới các thành phần</td><td>Nước + cát, dầu + nước</td></tr>
<tr><td>• Huyền phù</td><td>Hạt <i>rắn</i> lơ lửng trong chất lỏng, để lâu lắng xuống</td><td>Nước phù sa, nước bột sắn</td></tr>
<tr><td>• Nhũ tương</td><td>Giọt <i>lỏng</i> phân tán trong chất lỏng khác</td><td>Sữa, dầu giấm lắc đều, mayonnaise</td></tr></table>
<p>Trong dung dịch, chất bị hoà tan gọi là <b>chất tan</b>, chất lỏng hoà tan nó gọi là <b>dung môi</b> (thường là nước).</p>
<h2>3. Tách chất ra khỏi hỗn hợp</h2>
<p>Nguyên tắc: dựa vào <b>sự khác nhau về tính chất vật lí</b> của các chất.</p>
<table><tr><th>Phương pháp</th><th>Dựa vào</th><th>Ví dụ</th></tr>
<tr><td><b>Lọc</b></td><td>Chất rắn không tan bị giữ lại trên giấy lọc</td><td>Tách cát khỏi nước</td></tr>
<tr><td><b>Cô cạn (bay hơi)</b></td><td>Dung môi bay hơi, chất tan rắn ở lại</td><td>Làm muối từ nước biển</td></tr>
<tr><td><b>Chưng cất</b></td><td>Nhiệt độ sôi khác nhau</td><td>Tách ethanol (sôi 78 °C) khỏi nước; chưng cất dầu mỏ</td></tr>
<tr><td><b>Chiết</b></td><td>Hai chất lỏng không tan vào nhau, khác khối lượng riêng</td><td>Tách dầu ăn khỏi nước bằng phễu chiết</td></tr>
<tr><td><b>Dùng nam châm</b></td><td>Từ tính</td><td>Tách bột sắt khỏi bột lưu huỳnh</td></tr>
<tr><td><b>Sắc kí</b></td><td>Tốc độ di chuyển khác nhau trên pha tĩnh</td><td>Tách các sắc tố trong mực, lá cây</td></tr></table>
<div class="ex"><b>Ví dụ:</b> Làm thế nào để tách riêng muối ăn và cát từ hỗn hợp muối + cát?
<details><summary>Xem lời giải</summary><div>(1) Hoà tan hỗn hợp vào nước – muối tan, cát không tan. (2) <b>Lọc</b> để giữ cát lại trên giấy lọc, rửa và phơi khô. (3) <b>Cô cạn</b> nước lọc để thu muối.</div></details></div>`,
        key: ["Chất tinh khiết = 1 chất (đơn chất hoặc hợp chất); hỗn hợp = nhiều chất trộn lẫn.", "Đơn chất từ 1 nguyên tố; hợp chất từ ≥ 2 nguyên tố.", "Hỗn hợp đồng nhất (dung dịch) và không đồng nhất (huyền phù, nhũ tương…).", "Tách chất dựa vào khác biệt tính chất vật lí: lọc, cô cạn, chưng cất, chiết…"],
        quiz: [
          { q: "Chất nào là <b>hợp chất</b>?", o: ["O₃ (ozone)", "Fe", "NaCl", "Cl₂"], a: 2, e: "NaCl tạo từ 2 nguyên tố Na và Cl → hợp chất. O₃, Fe, Cl₂ đều chỉ có một nguyên tố → đơn chất." },
          { q: "Sữa tươi là ví dụ về…", o: ["Dung dịch", "Huyền phù", "Nhũ tương", "Chất tinh khiết"], a: 2, e: "Sữa gồm các giọt chất béo lỏng phân tán trong nước → nhũ tương." },
          { q: "Để tách ethanol ra khỏi dung dịch ethanol – nước, phương pháp phù hợp nhất là:", o: ["Lọc", "Chưng cất", "Chiết", "Dùng nam châm"], a: 1, e: "Ethanol sôi ở 78 °C, nước sôi ở 100 °C → tách bằng chưng cất dựa vào khác biệt nhiệt độ sôi." },
          { q: "Không khí là một chất tinh khiết.", tf: false, e: "Không khí là hỗn hợp (chủ yếu N₂ ~78%, O₂ ~21%, Ar, CO₂, hơi nước…)." },
          { q: "Dầu ăn và nước không tan vào nhau. Dụng cụ thích hợp để tách chúng là:", o: ["Phễu chiết", "Giấy lọc", "Nam châm", "Bát sứ cô cạn"], a: 0, e: "Phễu chiết cho phép tháo lớp nước (nặng hơn) ở dưới ra trước, giữ lại lớp dầu ở trên." }
        ]
      },
      {
        title: "Biến đổi vật lí và biến đổi hoá học", level: "K8", min: 8, tags: "hien tuong vat li hoa hoc dau hieu phan ung",
        lead: "Xé tờ giấy và đốt tờ giấy – cả hai đều làm tờ giấy “biến mất”, nhưng chỉ một trong hai tạo ra chất mới.",
        body: `
<h2>1. Phân biệt hai loại biến đổi</h2>
<table><tr><th>Biến đổi vật lí</th><th>Biến đổi hoá học (phản ứng hoá học)</th></tr>
<tr><td>Chất <b>vẫn giữ nguyên</b> là chất ban đầu; chỉ đổi thể, hình dạng, kích thước…</td><td><b>Tạo ra chất mới</b> có tính chất khác hẳn chất ban đầu.</td></tr>
<tr><td>Nước đá tan; cắt nhỏ dây đồng; hoà tan đường vào nước; thuỷ tinh nóng chảy được thổi thành bình.</td><td>Đốt cháy cồn; sắt bị gỉ; thức ăn bị ôi thiu; vôi sống gặp nước; trứng chín.</td></tr></table>
<div class="callout key"><b>Câu hỏi then chốt</b>“Có chất mới được tạo thành hay không?” – nếu có, đó là biến đổi hoá học.</div>
<h2>2. Dấu hiệu nhận biết phản ứng hoá học</h2>
<ul>
<li>🎨 <b>Thay đổi màu sắc</b>: đinh sắt trong dung dịch copper(II) sulfate CuSO₄ màu xanh bị phủ lớp đồng đỏ, dung dịch nhạt màu dần.</li>
<li>🫧 <b>Tạo chất khí</b> (sủi bọt): giấm + baking soda.</li>
<li>⬇️ <b>Tạo chất kết tủa</b> (chất rắn không tan): thổi hơi thở vào nước vôi trong → vẩn đục CaCO₃.</li>
<li>🔥 <b>Toả nhiệt, phát sáng</b>: đốt than, pháo hoa.</li>
</ul>
<div class="callout warn"><b>Cẩn thận!</b>Dấu hiệu chỉ là gợi ý: đun nước cũng sủi bọt (vật lí); hoà tan NaOH cũng toả nhiệt (chủ yếu vật lí). Phải dựa vào việc có chất mới hay không.</div>
<h2>3. Phản ứng hoá học xảy ra khi nào?</h2>
<p>Các chất tham gia phải <b>tiếp xúc</b> với nhau; nhiều phản ứng cần <b>đun nóng</b> (đốt than phải mồi lửa) hoặc cần <b>chất xúc tác</b> (enzyme giúp tiêu hoá tinh bột). Bản chất: trong phản ứng, <b>liên kết giữa các nguyên tử thay đổi</b>, nguyên tử được sắp xếp lại tạo phân tử mới – nhưng <b>số nguyên tử mỗi loại không đổi</b>.</p>
${w("energy", { dH: -60, Ea: 80 }, "Phần lớn phản ứng cần vượt qua một “ngọn đồi” năng lượng – đó là lí do phải mồi lửa để than bắt đầu cháy")}`,
        key: ["Biến đổi hoá học tạo chất mới; biến đổi vật lí thì không.", "Dấu hiệu: đổi màu, sủi khí, kết tủa, toả nhiệt/phát sáng.", "Trong phản ứng, nguyên tử được sắp xếp lại, không mất đi hay sinh ra."],
        quiz: [
          { q: "Hiện tượng nào là biến đổi <b>hoá học</b>?", o: ["Cồn để trong lọ hở bị bay hơi", "Muối ăn hoà tan vào nước", "Sữa để lâu bị chua", "Thanh sô-cô-la bị chảy ra"], a: 2, e: "Sữa chua do vi khuẩn chuyển đường lactose thành lactic acid – có chất mới." },
          { q: "Thổi hơi thở vào nước vôi trong, thấy nước vẩn đục. Dấu hiệu phản ứng ở đây là:", o: ["Tạo khí", "Tạo kết tủa", "Phát sáng", "Đổi màu chất chỉ thị"], a: 1, e: "CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O; CaCO₃ không tan tạo vẩn đục (kết tủa)." },
          { q: "Mọi quá trình có sủi bọt khí đều là phản ứng hoá học.", tf: false, e: "Sai. Nước sôi sủi bọt (hơi nước) là biến đổi vật lí; mở chai nước ngọt có ga cũng sủi bọt do CO₂ hoà tan thoát ra." },
          { q: "Trong phản ứng hoá học, điều gì <b>không</b> thay đổi?", o: ["Liên kết giữa các nguyên tử", "Loại phân tử", "Số nguyên tử của mỗi nguyên tố", "Tính chất của chất"], a: 2, e: "Nguyên tử chỉ được sắp xếp lại, số nguyên tử mỗi loại được bảo toàn – cơ sở của định luật bảo toàn khối lượng." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 2 ===================== */
  Chem.chapter({
    id: "nguyentu", part: "p1", order: 2, icon: "⚛️", title: "Nguyên tử",
    desc: "Bên trong mọi chất là nguyên tử: proton, neutron, electron. Số hiệu nguyên tử, số khối, đồng vị và hành trình khám phá cấu trúc nguyên tử.",
    lessons: [
      {
        title: "Cấu tạo nguyên tử: proton, neutron, electron", level: "K7", min: 10, tags: "hat nhan vo nguyen tu proton neutron electron dien tich khoi luong",
        lead: "Nguyên tử nhỏ đến mức một giọt nước chứa khoảng 5×10²¹ nguyên tử. Bên trong nó có gì?",
        body: `
<h2>1. Nguyên tử gồm những gì?</h2>
<p>Nguyên tử là hạt vô cùng nhỏ, <b>trung hoà về điện</b>, gồm:</p>
<ul>
<li><b>Hạt nhân</b> ở tâm, mang điện dương, chứa <b>proton (p)</b> và <b>neutron (n)</b>.</li>
<li><b>Lớp vỏ</b> gồm các <b>electron (e)</b> mang điện âm chuyển động rất nhanh quanh hạt nhân.</li>
</ul>
<table><tr><th>Hạt</th><th>Kí hiệu</th><th>Điện tích</th><th>Khối lượng (amu)</th><th>Khối lượng (kg)</th></tr>
<tr><td>Proton</td><td>p</td><td>+1</td><td>≈ 1</td><td>1,673×10⁻²⁷</td></tr>
<tr><td>Neutron</td><td>n</td><td>0</td><td>≈ 1</td><td>1,675×10⁻²⁷</td></tr>
<tr><td>Electron</td><td>e</td><td>−1</td><td>≈ 0,00055</td><td>9,109×10⁻³¹</td></tr></table>
<p>1 amu (đơn vị khối lượng nguyên tử) = 1/12 khối lượng nguyên tử carbon-12 ≈ 1,6605×10⁻²⁷ kg. Điện tích +1/−1 ở đây là bội của điện tích nguyên tố e = 1,602×10⁻¹⁹ C.</p>
<div class="callout key"><b>Hai điều cần nhớ</b>
① Nguyên tử trung hoà: <b>số p = số e</b>. ② Electron nhẹ hơn proton khoảng <b>1 836 lần</b> → khối lượng nguyên tử tập trung gần như hoàn toàn ở hạt nhân.</div>
<h2>2. Tự tay lắp ráp nguyên tử</h2>
<p>Hãy thêm/bớt từng hạt và quan sát: số proton quyết định đó là <b>nguyên tố nào</b>, số neutron tạo ra các <b>đồng vị</b>, còn số electron khác số proton tạo ra <b>ion</b>.</p>
${w("atom", { Z: 3, build: true })}
<h2>3. Nguyên tử “rỗng” đến mức nào?</h2>
<p>Đường kính nguyên tử cỡ 10⁻¹⁰ m (0,1 nm), còn hạt nhân chỉ cỡ 10⁻¹⁵ – 10⁻¹⁴ m – nhỏ hơn khoảng <b>10 000 – 100 000 lần</b>.</p>
<div class="callout fun"><b>Hình dung</b>Nếu phóng to nguyên tử bằng sân vận động Mỹ Đình, hạt nhân chỉ như một hạt đậu ở giữa sân, còn electron ở tận khán đài. Phần lớn nguyên tử là không gian trống! Vậy tại sao bàn tay không xuyên qua mặt bàn? Vì lực đẩy tĩnh điện giữa các lớp electron.</div>
<div class="ex"><b>Ví dụ:</b> Nguyên tử sodium có 11 proton và 12 neutron. Tính tổng số hạt và khối lượng gần đúng của nguyên tử (amu).
<details><summary>Xem lời giải</summary><div>Số e = số p = 11. Tổng số hạt = 11 + 12 + 11 = <b>34</b>. Khối lượng ≈ (11 + 12) × 1 amu = <b>23 amu</b> (bỏ qua khối lượng electron).</div></details></div>`,
        key: ["Nguyên tử = hạt nhân (p⁺, n⁰) + vỏ electron (e⁻).", "Nguyên tử trung hoà điện: số p = số e.", "Khối lượng nguyên tử ≈ tổng số p + n (amu); electron gần như không đáng kể.", "Hạt nhân nhỏ hơn nguyên tử 10⁴ – 10⁵ lần."],
        quiz: [
          { q: "Hạt nào <b>không mang điện</b>?", o: ["Proton", "Neutron", "Electron", "Hạt nhân"], a: 1, e: "Neutron trung hoà điện. Hạt nhân mang điện dương vì chứa proton." },
          { q: "Nguyên tử aluminium có 13 proton. Số electron của nguyên tử này là:", num: 13, tol: 0, unit: "electron", e: "Nguyên tử trung hoà điện nên số e = số p = 13." },
          { q: "Khối lượng nguyên tử tập trung chủ yếu ở…", o: ["Lớp vỏ electron", "Hạt nhân", "Phân bố đều", "Không gian trống"], a: 1, e: "Proton và neutron nặng gấp ~1 836 lần electron và đều nằm ở hạt nhân." },
          { q: "Nguyên tử X có tổng số hạt là 40, trong đó số hạt mang điện nhiều hơn số hạt không mang điện là 12. Số proton của X là:", num: 13, tol: 0, hint: "Gọi số p = e = Z, số n = N: 2Z + N = 40 và 2Z − N = 12", e: "2Z + N = 40; 2Z − N = 12 ⇒ 4Z = 52 ⇒ Z = 13 (aluminium), N = 14." },
          { q: "Đường kính nguyên tử lớn hơn đường kính hạt nhân khoảng 10 lần.", tf: false, e: "Sai: lớn hơn khoảng 10⁴ – 10⁵ lần. Nguyên tử phần lớn là không gian trống." }
        ]
      },
      {
        title: "Nguyên tố hoá học, số hiệu và số khối", level: "L10", min: 10, tags: "so hieu nguyen tu Z so khoi A ki hieu nguyen to ion cation anion",
        lead: "Tất cả nguyên tử có 6 proton đều là carbon – dù chúng có 6, 7 hay 8 neutron. Số proton chính là “chứng minh thư” của nguyên tố.",
        body: `
<h2>1. Nguyên tố hoá học</h2>
<p><b>Nguyên tố hoá học</b> là tập hợp những nguyên tử có <b>cùng số proton</b> trong hạt nhân. Đến nay đã biết <b>118 nguyên tố</b> (94 có trong tự nhiên, còn lại được tổng hợp nhân tạo).</p>
<h2>2. Số hiệu nguyên tử Z và số khối A</h2>
<div class="eq">Z = số proton = số đơn vị điện tích hạt nhân = số electron (nguyên tử trung hoà)</div>
<div class="eq">A = Z + N &nbsp;&nbsp;(N = số neutron)</div>
<h2>3. Kí hiệu nguyên tử</h2>
<div class="eq" style="font-size:22px"><sup>A</sup><sub>Z</sub>X</div>
<p>Ví dụ <sup>23</sup><sub>11</sub>Na: Z = 11 → 11 proton, 11 electron; A = 23 → N = 23 − 11 = 12 neutron.</p>
<p>Kí hiệu nguyên tố gồm 1 hoặc 2 chữ cái, chữ đầu viết hoa: C, Ca, Cl, Co, Cu… Nhiều kí hiệu lấy từ tên Latin: Na (<i>natrium</i>), K (<i>kalium</i>), Fe (<i>ferrum</i>), Cu (<i>cuprum</i>), Ag (<i>argentum</i>), Au (<i>aurum</i>), Pb (<i>plumbum</i>), Hg (<i>hydrargyrum</i>).</p>
<div class="callout tip"><b>Danh pháp IUPAC</b>Chương trình 2018 dùng tên quốc tế (IUPAC): <i>sodium</i> (natri), <i>potassium</i> (kali), <i>iron</i> (sắt), <i>copper</i> (đồng), <i>aluminium</i> (nhôm), <i>sulfur</i> (lưu huỳnh)… Ứng dụng này ghi cả hai tên để bạn đọc được cả tài liệu cũ và mới.</div>
<h2>4. Ion – khi số electron khác số proton</h2>
<ul>
<li>Nguyên tử <b>nhường</b> electron → <b>cation</b> (ion dương): Na → Na⁺ + e (11p, 10e).</li>
<li>Nguyên tử <b>nhận</b> electron → <b>anion</b> (ion âm): Cl + e → Cl⁻ (17p, 18e).</li>
</ul>
<p>Thử với chlorine: thêm 1 electron vào nguyên tử Cl để tạo ion Cl⁻.</p>
${w("atom", { Z: 17, E: 17, build: true })}
<div class="ex"><b>Ví dụ:</b> Ion <sup>56</sup><sub>26</sub>Fe<sup>3+</sup> có bao nhiêu proton, neutron, electron?
<details><summary>Xem lời giải</summary><div>p = Z = 26; n = 56 − 26 = 30; ion 3+ đã mất 3 electron nên e = 26 − 3 = <b>23</b>.</div></details></div>`,
        key: ["Nguyên tố = các nguyên tử cùng số proton Z.", "A = Z + N; kí hiệu ᴬ_Z X.", "Cation: mất e (e < p); anion: nhận e (e > p).", "Dùng tên IUPAC (sodium, iron…) kèm tên Việt quen thuộc."],
        quiz: [
          { q: "Điều gì quyết định một nguyên tử thuộc nguyên tố nào?", o: ["Số neutron", "Số khối", "Số proton", "Số electron"], a: 2, e: "Nguyên tố được xác định bởi số proton (Z). Số neutron và electron có thể thay đổi (đồng vị, ion)." },
          { q: "Nguyên tử <sup>35</sup><sub>17</sub>Cl có bao nhiêu neutron?", num: 18, tol: 0, unit: "neutron", e: "N = A − Z = 35 − 17 = 18." },
          { q: "Ion S²⁻ (Z = 16) có bao nhiêu electron?", num: 18, tol: 0, unit: "electron", e: "S²⁻ nhận thêm 2 e: 16 + 2 = 18 electron (giống khí hiếm argon)." },
          { q: "Kí hiệu hoá học của potassium (kali) là:", o: ["P", "Po", "K", "Pt"], a: 2, e: "K – từ tên Latin <i>kalium</i>. P là phosphorus, Po là polonium, Pt là platinum." },
          { q: "Ion Mg²⁺ có nhiều electron hơn nguyên tử Mg.", tf: false, e: "Mg²⁺ là cation, đã nhường 2 electron: 12 → 10 electron." },
          { q: "Nguyên tử X có 19 proton và 20 neutron. Kí hiệu đúng là:", o: ["<sup>19</sup><sub>20</sub>K", "<sup>39</sup><sub>19</sub>K", "<sup>20</sup><sub>19</sub>K", "<sup>39</sup><sub>20</sub>Ca"], a: 1, e: "Z = 19 (potassium), A = 19 + 20 = 39 ⇒ ³⁹₁₉K." }
        ]
      },
      {
        title: "Đồng vị và nguyên tử khối trung bình", level: "L10", min: 10, tags: "dong vi nguyen tu khoi trung binh deuterium tritium amu",
        lead: "Vì sao nguyên tử khối của chlorine là 35,45 chứ không phải số nguyên? Câu trả lời nằm ở đồng vị.",
        body: `
<h2>1. Đồng vị</h2>
<p><b>Đồng vị</b> là những nguyên tử của cùng một nguyên tố (cùng Z) nhưng có <b>số neutron khác nhau</b> → số khối A khác nhau. Các đồng vị có tính chất hoá học gần như giống nhau (vì cùng cấu hình electron), chỉ khác về khối lượng và tính chất hạt nhân.</p>
<table><tr><th>Đồng vị của hydrogen</th><th>p</th><th>n</th><th>Ghi chú</th></tr>
<tr><td>¹H – protium</td><td>1</td><td>0</td><td>~99,98%</td></tr>
<tr><td>²H (D) – deuterium</td><td>1</td><td>1</td><td>Có trong “nước nặng” D₂O</td></tr>
<tr><td>³H (T) – tritium</td><td>1</td><td>2</td><td>Phóng xạ, T½ ≈ 12,3 năm</td></tr></table>
<p>Một số đồng vị <b>bền</b>, một số <b>phóng xạ</b> (tự phân rã). Thử tăng/giảm neutron của carbon: ¹²C, ¹³C bền, còn ¹⁴C phóng xạ – dùng để xác định tuổi cổ vật.</p>
${w("atom", { Z: 6, N: 6, build: true })}
<h2>2. Nguyên tử khối trung bình</h2>
<p>Trong tự nhiên, nguyên tố là hỗn hợp các đồng vị với tỉ lệ gần như không đổi. Nguyên tử khối trung bình:</p>
<div class="eq">Ā = (x₁·A₁ + x₂·A₂ + …) / 100 &nbsp;&nbsp;(x: % số nguyên tử)</div>
<div class="ex"><b>Ví dụ 1:</b> Chlorine có 2 đồng vị: ³⁵Cl (75,77%) và ³⁷Cl (24,23%). Tính Ā.
<details><summary>Xem lời giải</summary><div>Ā = (75,77 × 35 + 24,23 × 37) / 100 = <b>35,48</b> (giá trị chính xác 35,45 do khối lượng thực của đồng vị không đúng bằng số khối). Trong bài tập thường lấy Cl = 35,5.</div></details></div>
<div class="ex"><b>Ví dụ 2 (bài toán ngược):</b> Copper có 2 đồng vị ⁶³Cu và ⁶⁵Cu, Ā = 63,54. Tính % ⁶³Cu.
<details><summary>Xem lời giải</summary><div>Gọi x là % ⁶³Cu: 63x + 65(100 − x) = 6354 ⇒ 6500 − 2x = 6354 ⇒ x = <b>73%</b>; ⁶⁵Cu chiếm 27%.</div></details></div>
<div class="callout fun"><b>Ứng dụng của đồng vị</b>¹⁴C: định tuổi hoá thạch (đến ~50 000 năm). ¹³¹I: chẩn đoán và điều trị bệnh tuyến giáp. ⁶⁰Co: xạ trị ung thư. ²³⁵U: nhiên liệu hạt nhân. ²H: nghiên cứu cơ chế phản ứng.</div>`,
        key: ["Đồng vị: cùng Z, khác N (khác A).", "Đồng vị có tính chất hoá học gần như giống nhau.", "Ā = Σ(xᵢ·Aᵢ)/100.", "Trong bài tập thường dùng Cl = 35,5; Cu = 64."],
        quiz: [
          { q: "Hai nguyên tử ¹⁶₈O và ¹⁸₈O là đồng vị vì chúng có:", o: ["Cùng số khối", "Cùng số neutron", "Cùng số proton, khác số neutron", "Cùng số neutron, khác số proton"], a: 2, e: "Cùng Z = 8 nhưng N lần lượt là 8 và 10." },
          { q: "Boron có 2 đồng vị: ¹⁰B (19,9%) và ¹¹B (80,1%). Nguyên tử khối trung bình của boron là:", num: 10.8, tol: 0.003, hint: "Ā = (19,9×10 + 80,1×11)/100", e: "Ā = (199 + 881,1)/100 = 10,801 ≈ 10,8." },
          { q: "Các đồng vị của cùng một nguyên tố có tính chất hoá học gần như giống nhau.", tf: true, e: "Đúng – tính chất hoá học do lớp vỏ electron quyết định, mà các đồng vị có cùng số electron." },
          { q: "Nguyên tố X có 2 đồng vị ⁷⁹X và ⁸¹X, Ā = 79,92. Phần trăm số nguyên tử của ⁷⁹X là:", num: 54, tol: 0.01, unit: "%", hint: "79x + 81(100 − x) = 7992", e: "8100 − 2x = 7992 ⇒ x = 54%. (Đây là bromine.)" },
          { q: "Đồng vị nào được dùng để định tuổi cổ vật có nguồn gốc sinh vật?", o: ["¹²C", "¹⁴C", "²³⁵U", "²H"], a: 1, e: "¹⁴C phóng xạ với chu kì bán rã 5 730 năm; đo lượng ¹⁴C còn lại sẽ biết thời gian từ khi sinh vật chết." }
        ]
      },
      {
        title: "Hành trình khám phá nguyên tử", level: "L10", min: 9, tags: "lich su mo hinh nguyen tu Dalton Thomson Rutherford Bohr Schrodinger Chadwick",
        lead: "Mô hình nguyên tử đã thay đổi năm lần trong hơn 100 năm. Mỗi lần, một thí nghiệm khéo léo đã lật đổ quan niệm cũ.",
        body: `
<h2>Dòng thời gian</h2>
<table>
<tr><th>Năm</th><th>Nhà khoa học</th><th>Phát hiện / Mô hình</th></tr>
<tr><td>~400 TCN</td><td>Democritus</td><td>Ý tưởng triết học: vật chất gồm những hạt không thể chia nhỏ – “atomos”.</td></tr>
<tr><td>1803</td><td>John Dalton</td><td>Nguyên tử là quả cầu đặc, không phân chia; nguyên tử cùng nguyên tố giống hệt nhau; phản ứng là sự sắp xếp lại nguyên tử.</td></tr>
<tr><td>1897</td><td>J. J. Thomson</td><td>Thí nghiệm <b>ống tia âm cực</b> phát hiện <b>electron</b>. Mô hình “bánh pudding nho khô”: electron rải trong khối cầu điện dương.</td></tr>
<tr><td>1911</td><td>Ernest Rutherford</td><td>Thí nghiệm <b>bắn hạt α vào lá vàng</b>: hầu hết hạt đi thẳng, rất ít bị bật ngược ⇒ nguyên tử rỗng, có <b>hạt nhân</b> nhỏ, đặc, mang điện dương. Mô hình “hành tinh”.</td></tr>
<tr><td>1913</td><td>Niels Bohr</td><td>Electron chuyển động trên các <b>quỹ đạo có năng lượng xác định</b>; nhảy giữa các quỹ đạo sẽ hấp thụ/phát ra ánh sáng có bước sóng xác định (giải thích quang phổ vạch của hydrogen).</td></tr>
<tr><td>1919 / 1932</td><td>Rutherford / Chadwick</td><td>Phát hiện <b>proton</b> / <b>neutron</b>.</td></tr>
<tr><td>1926</td><td>Schrödinger, Heisenberg</td><td><b>Mô hình cơ học lượng tử</b>: không biết chính xác quỹ đạo electron, chỉ biết <b>xác suất</b> tìm thấy nó – vùng đó gọi là <b>orbital</b> (đám mây electron).</td></tr></table>
<h2>Thí nghiệm lá vàng – vì sao quan trọng?</h2>
<p>Nếu mô hình Thomson đúng, các hạt α (nặng, tích điện dương) phải xuyên qua lá vàng gần như thẳng. Thực tế, khoảng 1/8 000 hạt bị lệch góc rất lớn, có hạt bật ngược. Rutherford ví von: “Như thể bạn bắn một viên đạn pháo vào tờ giấy lụa và nó dội ngược lại trúng bạn!” – chỉ có thể giải thích nếu điện tích dương và khối lượng tập trung trong một hạt nhân rất nhỏ.</p>
<h2>Từ quỹ đạo đến orbital</h2>
<p>Mô hình Bohr (vòng tròn) rất trực quan và vẫn dùng để đếm electron theo lớp. Nhưng mô hình hiện đại mô tả electron như đám mây xác suất. Đây là orbital 2p của hydrogen – xoay thử:</p>
${w("orbital", { orb: "2p_z" })}
<div class="callout key"><b>Bài học về khoa học</b>Mô hình khoa học không phải “chân lí cuối cùng” mà là công cụ giải thích dữ liệu thực nghiệm. Khi có dữ liệu mới không khớp, mô hình được sửa hoặc thay thế.</div>`,
        key: ["Dalton (quả cầu đặc) → Thomson (electron, 1897) → Rutherford (hạt nhân, 1911) → Bohr (quỹ đạo năng lượng, 1913) → mô hình lượng tử (orbital, 1926).", "Thí nghiệm lá vàng chứng minh nguyên tử có hạt nhân nhỏ, mang điện dương.", "Chadwick tìm ra neutron năm 1932."],
        quiz: [
          { q: "Thí nghiệm bắn hạt α vào lá vàng của Rutherford chứng minh điều gì?", o: ["Nguyên tử có electron", "Nguyên tử có hạt nhân nhỏ, mang điện dương", "Electron chuyển động trên quỹ đạo tròn", "Hạt nhân có neutron"], a: 1, e: "Hầu hết hạt α đi thẳng (nguyên tử rỗng), số ít bị lệch mạnh (gặp hạt nhân nhỏ, đặc, mang điện dương)." },
          { q: "Ai phát hiện ra electron?", o: ["Dalton", "Thomson", "Chadwick", "Bohr"], a: 1, e: "J. J. Thomson, 1897, bằng thí nghiệm ống tia âm cực." },
          { q: "Theo mô hình hiện đại, electron chuyển động trên những quỹ đạo tròn xác định quanh hạt nhân.", tf: false, e: "Sai – đó là mô hình Bohr. Mô hình lượng tử chỉ cho biết xác suất tìm thấy electron (orbital)." },
          { q: "Hạt nào được phát hiện muộn nhất?", o: ["Electron", "Proton", "Neutron", "Hạt nhân"], a: 2, e: "Neutron được Chadwick phát hiện năm 1932 – muộn vì không mang điện nên khó phát hiện." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 3 ===================== */
  Chem.chapter({
    id: "electron", part: "p1", order: 3, icon: "🌀", title: "Lớp vỏ electron",
    desc: "Electron sắp xếp theo lớp, phân lớp và orbital. Cấu hình electron giải thích vì sao nguyên tố là kim loại, phi kim hay khí hiếm.",
    lessons: [
      {
        title: "Lớp, phân lớp và orbital", level: "L10", min: 10, tags: "lop electron phan lop s p d f orbital so electron toi da 2n2",
        lead: "Electron không “nằm lộn xộn”: chúng sống trong các “tầng” (lớp), “phòng” (phân lớp) và “giường” (orbital) có sức chứa xác định.",
        body: `
<h2>1. Orbital nguyên tử</h2>
<p><b>Orbital nguyên tử</b> là vùng không gian quanh hạt nhân nơi xác suất tìm thấy electron là lớn nhất (khoảng 90%). Mỗi orbital chứa <b>tối đa 2 electron</b> (có chiều tự quay ngược nhau).</p>
${w("orbital", { orb: "1s" })}
<ul>
<li>Orbital <b>s</b>: hình cầu.</li>
<li>Orbital <b>p</b>: hình số 8 nổi (hai thuỳ), có 3 orbital p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub> vuông góc nhau.</li>
<li>Orbital <b>d</b>, <b>f</b>: hình dạng phức tạp hơn (hoa bốn cánh…).</li>
</ul>
<h2>2. Lớp electron (n)</h2>
<p>Các electron có năng lượng gần bằng nhau thuộc cùng một <b>lớp</b>. Lớp gần hạt nhân nhất có năng lượng thấp nhất.</p>
<table><tr><th>n</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>Tên lớp</td><td>K</td><td>L</td><td>M</td><td>N</td><td>O</td><td>P</td><td>Q</td></tr></table>
<h2>3. Phân lớp</h2>
<p>Mỗi lớp chia thành các <b>phân lớp</b> s, p, d, f. Lớp thứ n có <b>n phân lớp</b>:</p>
<table><tr><th>Lớp</th><th>Phân lớp</th><th>Số orbital</th><th>e tối đa</th></tr>
<tr><td>n = 1 (K)</td><td>1s</td><td>1</td><td>2</td></tr>
<tr><td>n = 2 (L)</td><td>2s, 2p</td><td>1 + 3 = 4</td><td>8</td></tr>
<tr><td>n = 3 (M)</td><td>3s, 3p, 3d</td><td>1 + 3 + 5 = 9</td><td>18</td></tr>
<tr><td>n = 4 (N)</td><td>4s, 4p, 4d, 4f</td><td>1 + 3 + 5 + 7 = 16</td><td>32</td></tr></table>
<div class="callout key"><b>Công thức</b>Phân lớp s, p, d, f chứa tối đa 2, 6, 10, 14 electron. Lớp n có n² orbital và chứa tối đa <b>2n²</b> electron.</div>
<div class="callout fun"><b>Vì sao s, p, d, f?</b>Các chữ cái đến từ tên các vạch quang phổ cổ điển: <i>sharp</i> (sắc nét), <i>principal</i> (chính), <i>diffuse</i> (mờ), <i>fundamental</i> (cơ bản).</div>`,
        key: ["Mỗi orbital chứa tối đa 2 e.", "Phân lớp s/p/d/f có 1/3/5/7 orbital → tối đa 2/6/10/14 e.", "Lớp n có n phân lớp, n² orbital, tối đa 2n² electron.", "Orbital s hình cầu, p hình số 8 nổi."],
        quiz: [
          { q: "Phân lớp d chứa tối đa bao nhiêu electron?", num: 10, tol: 0, unit: "electron", e: "Phân lớp d có 5 orbital × 2 e = 10 e." },
          { q: "Lớp M (n = 3) chứa tối đa bao nhiêu electron?", num: 18, tol: 0, unit: "electron", e: "2n² = 2 × 3² = 18." },
          { q: "Lớp L (n = 2) gồm những phân lớp nào?", o: ["2s", "2s, 2p", "2s, 2p, 2d", "2p, 2d"], a: 1, e: "Lớp thứ n có n phân lớp; lớp 2 có 2s và 2p. Không tồn tại phân lớp 2d." },
          { q: "Orbital s có dạng hình cầu.", tf: true, e: "Đúng – xác suất tìm thấy electron chỉ phụ thuộc khoảng cách đến hạt nhân, không phụ thuộc hướng." },
          { q: "Lớp thứ 4 có bao nhiêu orbital?", num: 16, tol: 0, unit: "orbital", e: "n² = 16 orbital (1 s + 3 p + 5 d + 7 f)." }
        ]
      },
      {
        title: "Quy tắc viết cấu hình electron", level: "L10", min: 12, tags: "cau hinh electron aufbau vung ben pauli hund o orbital ngoai le Cr Cu",
        lead: "Có ba quy tắc đơn giản – nắm được chúng, bạn viết được cấu hình electron cho hầu hết 118 nguyên tố.",
        body: `
<h2>1. Nguyên lí vững bền (Aufbau)</h2>
<p>Electron chiếm các orbital có <b>năng lượng từ thấp đến cao</b>. Thứ tự năng lượng (quy tắc Klechkowski, theo n + l tăng dần):</p>
<div class="eq">1s 2s 2p 3s 3p <b>4s 3d</b> 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p</div>
<div class="callout tip"><b>Mẹo nhớ</b>Viết các phân lớp thành hàng theo lớp rồi kẻ các đường chéo từ trên phải xuống dưới trái:<br>
<span class="mono">1s<br>2s 2p<br>3s 3p 3d<br>4s 4p 4d 4f<br>5s 5p 5d 5f<br>6s 6p 6d<br>7s 7p</span><br>Đọc theo các đường chéo ↙: 1s → 2s → 2p 3s → 3p 4s → 3d 4p 5s → …</div>
<h2>2. Nguyên lí Pauli</h2>
<p>Mỗi orbital chứa <b>tối đa 2 electron</b> và hai electron này có <b>chiều tự quay (spin) ngược nhau</b>, biểu diễn bằng ↑↓.</p>
<h2>3. Quy tắc Hund</h2>
<p>Trong cùng một phân lớp, electron phân bố vào các orbital sao cho <b>số electron độc thân là tối đa</b>, các electron độc thân có cùng chiều spin. Giống như hành khách lên xe buýt: mỗi người ngồi một ghế đôi trước, rồi mới ngồi ghép!</p>
<p>Chọn một nguyên tố và bấm <b>▶ Điền từng e</b> để xem electron được điền theo đúng ba quy tắc:</p>
${w("econfig", { Z: 8 })}
<h2>4. Cách viết cấu hình</h2>
<ol><li>Xác định số electron (= Z với nguyên tử).</li><li>Điền theo thứ tự năng lượng.</li><li>Viết lại theo thứ tự lớp (gom các phân lớp cùng lớp).</li></ol>
<div class="ex"><b>Ví dụ:</b> Fe (Z = 26)
<details><summary>Xem lời giải</summary><div>Điền theo năng lượng: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.<br>Viết theo lớp: <b>1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ 4s²</b>, rút gọn [Ar]3d⁶4s². Số e mỗi lớp: 2, 8, 14, 2.</div></details></div>
<h2>5. Ngoại lệ đáng nhớ</h2>
<p>Phân lớp d <b>bán bão hoà (d⁵)</b> hoặc <b>bão hoà (d¹⁰)</b> đặc biệt bền, nên một electron 4s “chuyển” sang 3d:</p>
<div class="eq">Cr (Z = 24): [Ar]3d⁵4s¹ &nbsp;(không phải 3d⁴4s²)</div>
<div class="eq">Cu (Z = 29): [Ar]3d¹⁰4s¹ &nbsp;(không phải 3d⁹4s²)</div>
<div class="callout warn"><b>Ion kim loại chuyển tiếp</b>Khi tạo ion, electron <b>4s bị mất trước</b> 3d: Fe²⁺ là [Ar]3d⁶, Fe³⁺ là [Ar]3d⁵ (bán bão hoà → khá bền).</div>`,
        key: ["Aufbau: điền từ năng lượng thấp đến cao (4s trước 3d).", "Pauli: mỗi orbital tối đa 2 e, spin ngược nhau.", "Hund: tối đa số e độc thân trong cùng phân lớp.", "Ngoại lệ: Cr 3d⁵4s¹, Cu 3d¹⁰4s¹.", "Ion kim loại chuyển tiếp mất e 4s trước."],
        quiz: [
          { q: "Cấu hình electron của sulfur (Z = 16) là:", o: ["1s² 2s² 2p⁶ 3s² 3p⁴", "1s² 2s² 2p⁶ 3s² 3p⁶", "1s² 2s² 2p⁶ 3s⁴ 3p²", "1s² 2s² 2p⁸ 3s² 3p²"], a: 0, e: "2 + 2 + 6 + 2 + 4 = 16 electron; phân lớp 3s đầy (2 e) rồi đến 3p⁴." },
          { q: "Phân lớp nào được điền electron trước?", o: ["3d", "4s", "4p", "Cùng lúc"], a: 1, e: "Theo n + l: 4s có n + l = 4, 3d có n + l = 5 ⇒ 4s có năng lượng thấp hơn nên được điền trước." },
          { q: "Nguyên tử nitrogen (Z = 7) có bao nhiêu electron độc thân?", num: 3, tol: 0, e: "N: 1s² 2s² 2p³. Theo Hund, 3 e ở 3 orbital 2p khác nhau, mỗi orbital 1 e ⇒ 3 e độc thân." },
          { q: "Cấu hình electron của Cu (Z = 29) là [Ar]3d⁹4s².", tf: false, e: "Sai. Do d¹⁰ bão hoà bền hơn, cấu hình thực là [Ar]3d¹⁰4s¹." },
          { q: "Cấu hình của ion Fe³⁺ (Z = 26) là:", o: ["[Ar]3d⁶4s²", "[Ar]3d³4s²", "[Ar]3d⁵", "[Ar]3d⁶"], a: 2, e: "Fe: [Ar]3d⁶4s². Mất 2 e ở 4s trước, rồi 1 e ở 3d ⇒ [Ar]3d⁵." },
          { q: "Một nguyên tử có cấu hình 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹. Số hiệu nguyên tử là:", num: 19, tol: 0, e: "Tổng e = 2 + 2 + 6 + 2 + 6 + 1 = 19 (potassium)." }
        ]
      },
      {
        title: "Electron lớp ngoài cùng & tính chất nguyên tố", level: "L10", min: 8, tags: "electron hoa tri lop ngoai cung kim loai phi kim khi hiem octet",
        lead: "Hoá học của một nguyên tố được quyết định chủ yếu bởi vài electron ở lớp ngoài cùng.",
        body: `
<h2>1. Electron hoá trị</h2>
<p>Các electron ở <b>lớp ngoài cùng</b> (và với kim loại chuyển tiếp, cả phân lớp d sát ngoài chưa bão hoà) tham gia tạo liên kết – gọi là <b>electron hoá trị</b>. Chúng ở xa hạt nhân nhất, liên kết yếu nhất, dễ trao đổi nhất.</p>
<h2>2. Số electron lớp ngoài cùng quyết định tính chất</h2>
<table><tr><th>Số e lớp ngoài</th><th>Xu hướng</th><th>Loại nguyên tố</th><th>Ví dụ</th></tr>
<tr><td>1, 2, 3</td><td>Dễ <b>nhường</b> e</td><td>Kim loại (trừ H, He, B)</td><td>Na, Mg, Al</td></tr>
<tr><td>4</td><td>Tuỳ nguyên tố</td><td>Phi kim hoặc kim loại</td><td>C, Si (phi kim); Sn, Pb (kim loại)</td></tr>
<tr><td>5, 6, 7</td><td>Dễ <b>nhận</b> e</td><td>Phi kim (thường gặp)</td><td>N, O, Cl</td></tr>
<tr><td>8 (He: 2)</td><td>Rất bền, khó phản ứng</td><td>Khí hiếm</td><td>Ne, Ar</td></tr></table>
<div class="callout key"><b>Cấu hình khí hiếm – đích đến của các nguyên tử</b>Lớp ngoài cùng có 8 electron (ns²np⁶; với He là 1s²) rất bền vững. Các nguyên tử khác có xu hướng nhường, nhận hoặc góp chung electron để đạt cấu hình này – đó là nền tảng của <b>quy tắc octet</b> và liên kết hoá học.</div>
<p>So sánh sodium (1 e ngoài cùng, rất dễ nhường) và chlorine (7 e ngoài cùng, rất dễ nhận):</p>
${w("ionic", { M: "Na", X: "Cl" })}
<div class="ex"><b>Ví dụ:</b> X có Z = 15. X là kim loại, phi kim hay khí hiếm?
<details><summary>Xem lời giải</summary><div>1s² 2s² 2p⁶ 3s² 3p³ → 5 electron lớp ngoài cùng ⇒ X là <b>phi kim</b> (phosphorus).</div></details></div>`,
        key: ["Electron lớp ngoài cùng quyết định tính chất hoá học.", "1–3 e ngoài cùng: thường là kim loại; 5–7 e: thường là phi kim; 8 e: khí hiếm.", "Nguyên tử có xu hướng đạt cấu hình bền của khí hiếm."],
        quiz: [
          { q: "Nguyên tử Mg (Z = 12) có bao nhiêu electron lớp ngoài cùng?", num: 2, tol: 0, e: "Mg: 1s² 2s² 2p⁶ 3s² → 2 e lớp ngoài cùng (lớp 3)." },
          { q: "Nguyên tố có Z = 17 là:", o: ["Kim loại", "Phi kim", "Khí hiếm", "Á kim"], a: 1, e: "Z = 17: [Ne]3s²3p⁵ → 7 e lớp ngoài cùng ⇒ phi kim (chlorine)." },
          { q: "Hydrogen có 1 electron lớp ngoài cùng nên là kim loại.", tf: false, e: "Sai – H là ngoại lệ, là phi kim (cùng với He và B)." },
          { q: "Khí hiếm rất kém hoạt động vì:", o: ["Có ít electron", "Lớp ngoài cùng đã bão hoà bền vững (8 e, riêng He 2 e)", "Không có hạt nhân", "Không có neutron"], a: 1, e: "Cấu hình ns²np⁶ (He: 1s²) rất bền nên khí hiếm hầu như không nhường hay nhận electron." }
        ]
      }
    ]
  });

  /* ===================== CHƯƠNG 4 ===================== */
  Chem.chapter({
    id: "bangtuanhoan", part: "p1", order: 4, icon: "🧱", title: "Bảng tuần hoàn",
    desc: "Bản đồ của toàn bộ hoá học: cấu tạo bảng tuần hoàn, xu hướng biến đổi bán kính – độ âm điện – tính kim loại, và định luật tuần hoàn.",
    lessons: [
      {
        title: "Cấu tạo bảng tuần hoàn", level: "L10", min: 11, tags: "o nguyen to chu ki nhom A B khoi s p d f vi tri",
        lead: "Năm 1869, Mendeleev xếp 63 nguyên tố đã biết thành một bảng và chừa chỗ trống cho những nguyên tố chưa ai tìm ra. Ông đã đúng.",
        body: `
<h2>1. Nguyên tắc sắp xếp</h2>
<ol>
<li>Các nguyên tố được xếp theo chiều <b>tăng dần điện tích hạt nhân Z</b>.</li>
<li>Các nguyên tố có <b>cùng số lớp electron</b> xếp thành một hàng – <b>chu kì</b>.</li>
<li>Các nguyên tố có <b>cấu hình electron hoá trị tương tự</b> (tính chất tương tự) xếp thành một cột – <b>nhóm</b>.</li>
</ol>
<h2>2. Ô nguyên tố</h2>
<p>Mỗi ô cho biết: số hiệu nguyên tử Z, kí hiệu, tên, nguyên tử khối trung bình (và thường có độ âm điện, cấu hình electron). Số thứ tự ô = Z.</p>
<h2>3. Chu kì</h2>
<p>Có <b>7 chu kì</b>; số thứ tự chu kì = <b>số lớp electron</b>. Chu kì 1 có 2 nguyên tố; chu kì 2, 3 có 8; chu kì 4, 5 có 18; chu kì 6, 7 có 32 (gồm cả họ lanthanide và actinide – hai hàng tách riêng ở dưới).</p>
<h2>4. Nhóm và khối</h2>
<p>Bảng có 18 cột: <b>8 nhóm A</b> (IA → VIIIA) và <b>8 nhóm B</b> (IIIB → IIB, riêng nhóm VIIIB gồm 3 cột). Theo IUPAC, các cột đánh số 1 → 18.</p>
<ul>
<li><b>Khối s</b> (nhóm IA, IIA): electron cuối điền vào phân lớp s.</li>
<li><b>Khối p</b> (nhóm IIIA → VIIIA): electron cuối điền vào phân lớp p.</li>
<li><b>Khối d</b> (nhóm B – kim loại chuyển tiếp).</li>
<li><b>Khối f</b> (lanthanide, actinide).</li>
</ul>
${w("periodic", { mode: "block" })}
<div class="callout key"><b>Với nguyên tố nhóm A</b>Số thứ tự nhóm = số electron lớp ngoài cùng = số electron hoá trị.</div>
<div class="ex"><b>Ví dụ:</b> Xác định vị trí nguyên tố có Z = 17 và Z = 26.
<details><summary>Xem lời giải</summary><div>
Z = 17: 1s² 2s² 2p⁶ 3s² 3p⁵ → 3 lớp ⇒ <b>chu kì 3</b>; e cuối ở phân lớp p, 7 e lớp ngoài ⇒ <b>nhóm VIIA</b> (khối p). Đó là chlorine.<br>
Z = 26: [Ar]3d⁶4s² → 4 lớp ⇒ <b>chu kì 4</b>; e cuối ở 3d ⇒ khối d; tổng e (3d + 4s) = 8 ⇒ <b>nhóm VIIIB</b> (cột 8). Đó là iron.</div></details></div>
<p>Hãy mở tab <b>🧱 Bảng TH</b> phía dưới để tra cứu đầy đủ 118 nguyên tố.</p>`,
        key: ["Xếp theo Z tăng dần; cùng số lớp e → cùng chu kì; cùng e hoá trị tương tự → cùng nhóm.", "7 chu kì; STT chu kì = số lớp e.", "Nhóm A: STT nhóm = số e lớp ngoài cùng.", "Khối s, p (nhóm A), d (nhóm B), f (lanthanide, actinide)."],
        quiz: [
          { q: "Nguyên tố có cấu hình 1s² 2s² 2p⁶ 3s² 3p¹ thuộc chu kì và nhóm nào?", o: ["Chu kì 3, nhóm IA", "Chu kì 3, nhóm IIIA", "Chu kì 2, nhóm IIIA", "Chu kì 3, nhóm IIIB"], a: 1, e: "3 lớp e ⇒ chu kì 3; 3 e lớp ngoài (3s²3p¹), khối p ⇒ nhóm IIIA (aluminium)." },
          { q: "Số thứ tự chu kì bằng:", o: ["Số electron lớp ngoài cùng", "Số lớp electron", "Số proton", "Số neutron"], a: 1, e: "Chu kì = số lớp electron." },
          { q: "Nguyên tố thuộc chu kì 4, nhóm IIA có số hiệu nguyên tử là:", num: 20, tol: 0, hint: "Cấu hình kết thúc bằng 4s²", e: "Chu kì 4, nhóm IIA: [Ar]4s² ⇒ Z = 18 + 2 = 20 (calcium)." },
          { q: "Tất cả kim loại chuyển tiếp thuộc khối d hoặc f.", tf: true, e: "Đúng – kim loại chuyển tiếp là các nguyên tố nhóm B (khối d), còn lanthanide/actinide (khối f) được gọi là kim loại chuyển tiếp trong." },
          { q: "Bảng tuần hoàn hiện đại có bao nhiêu nhóm A?", num: 8, tol: 0, e: "8 nhóm A: IA → VIIIA (các cột 1, 2, 13 → 18)." }
        ]
      },
      {
        title: "Xu hướng tuần hoàn: bán kính, độ âm điện, tính kim loại", level: "L10", min: 12, tags: "ban kinh nguyen tu do am dien nang luong ion hoa tinh kim loai phi kim xu huong",
        lead: "Đi từ trái sang phải hay từ trên xuống dưới bảng tuần hoàn, các tính chất thay đổi có quy luật. Hiểu nguyên nhân, bạn sẽ không cần học thuộc.",
        body: `
<h2>1. Hai “lực lượng” điều khiển mọi xu hướng</h2>
<ul>
<li><b>Điện tích hạt nhân</b> (hiệu dụng): càng lớn thì hút electron càng mạnh.</li>
<li><b>Số lớp electron</b>: càng nhiều lớp, electron ngoài cùng càng xa hạt nhân và bị các lớp trong “che chắn”.</li>
</ul>
<h2>2. Bán kính nguyên tử</h2>
<ul>
<li>Trong một <b>chu kì</b> (trái → phải): số lớp không đổi nhưng Z tăng ⇒ hạt nhân hút e mạnh hơn ⇒ <b>bán kính giảm</b>.</li>
<li>Trong một <b>nhóm A</b> (trên → dưới): số lớp tăng ⇒ <b>bán kính tăng</b>.</li>
</ul>
${w("periodic", { mode: "radius", compact: true })}
<h2>3. Độ âm điện (χ)</h2>
<p><b>Độ âm điện</b> đặc trưng cho khả năng <b>hút cặp electron liên kết</b> của nguyên tử trong phân tử. Thang Pauling: F lớn nhất (3,98), Cs ~0,79.</p>
<ul><li>Chu kì: <b>tăng</b> từ trái sang phải.</li><li>Nhóm A: <b>giảm</b> từ trên xuống dưới.</li></ul>
${w("periodic", { mode: "en", compact: true })}
<h2>4. Năng lượng ion hoá</h2>
<p>Năng lượng ion hoá thứ nhất (I₁) là năng lượng tối thiểu để tách 1 electron khỏi nguyên tử ở thể khí. Xu hướng giống độ âm điện: tăng theo chu kì, giảm theo nhóm. Khí hiếm có I₁ cao nhất trong chu kì; kim loại kiềm thấp nhất.</p>
<h2>5. Tính kim loại – phi kim</h2>
<table><tr><th></th><th>Chu kì (trái → phải)</th><th>Nhóm A (trên → dưới)</th></tr>
<tr><td>Bán kính</td><td>Giảm ↓</td><td>Tăng ↑</td></tr>
<tr><td>Độ âm điện, I₁</td><td>Tăng ↑</td><td>Giảm ↓</td></tr>
<tr><td>Tính kim loại (dễ nhường e)</td><td>Giảm ↓</td><td>Tăng ↑</td></tr>
<tr><td>Tính phi kim (dễ nhận e)</td><td>Tăng ↑</td><td>Giảm ↓</td></tr></table>
<div class="callout key"><b>Hai “góc” của bảng</b>Kim loại mạnh nhất ở <b>góc dưới bên trái</b> (Cs, Fr). Phi kim mạnh nhất ở <b>góc trên bên phải</b> (F) – không tính khí hiếm.</div>
<div class="ex"><b>Ví dụ:</b> Sắp xếp Na, Mg, K theo chiều tăng dần bán kính.
<details><summary>Xem lời giải</summary><div>Na, Mg cùng chu kì 3: Mg (Z lớn hơn) có bán kính nhỏ hơn Na. Na, K cùng nhóm IA: K (nhiều lớp hơn) lớn hơn Na. ⇒ <b>Mg &lt; Na &lt; K</b>.</div></details></div>`,
        key: ["Chu kì →: bán kính giảm; độ âm điện, năng lượng ion hoá, tính phi kim tăng.", "Nhóm A ↓: bán kính tăng; độ âm điện giảm; tính kim loại tăng.", "F có độ âm điện lớn nhất; kim loại mạnh nhất ở góc dưới trái."],
        quiz: [
          { q: "Trong chu kì 3, nguyên tố có bán kính nguyên tử lớn nhất là:", o: ["Na", "Al", "S", "Cl"], a: 0, e: "Trong một chu kì, bán kính giảm từ trái sang phải; Na đứng đầu chu kì 3 nên lớn nhất." },
          { q: "Nguyên tố có độ âm điện lớn nhất là:", o: ["O", "Cl", "F", "N"], a: 2, e: "Fluorine: χ = 3,98 (thang Pauling) – lớn nhất trong mọi nguyên tố." },
          { q: "Trong nhóm IA, đi từ Li đến Cs, tính kim loại tăng dần.", tf: true, e: "Đúng – bán kính tăng, electron ngoài cùng càng dễ tách ra." },
          { q: "Dãy nào sắp xếp đúng theo chiều tăng dần độ âm điện?", o: ["F < O < N < C", "C < N < O < F", "N < C < F < O", "O < F < C < N"], a: 1, e: "Cùng chu kì 2, từ trái sang phải độ âm điện tăng: C (2,55) < N (3,04) < O (3,44) < F (3,98)." },
          { q: "Vì sao bán kính giảm dần trong một chu kì?", o: ["Số lớp electron giảm", "Điện tích hạt nhân tăng mà số lớp không đổi", "Số neutron giảm", "Electron nhẹ dần"], a: 1, e: "Cùng số lớp e nhưng Z tăng ⇒ lực hút của hạt nhân với e lớp ngoài mạnh hơn ⇒ bán kính co lại." }
        ]
      },
      {
        title: "Định luật tuần hoàn & ý nghĩa", level: "L10", min: 9, tags: "dinh luat tuan hoan mendeleev oxide hydroxide hoa tri cao nhat tinh acid base",
        lead: "Bảng tuần hoàn không chỉ để tra cứu – nó cho phép dự đoán tính chất của nguyên tố mà ta chưa từng thấy.",
        body: `
<h2>1. Định luật tuần hoàn</h2>
<div class="callout key"><b>Phát biểu</b>Tính chất của các nguyên tố và đơn chất, cũng như thành phần và tính chất của các hợp chất tạo nên từ các nguyên tố đó, <b>biến đổi tuần hoàn theo chiều tăng của điện tích hạt nhân</b> nguyên tử.</div>
<p>Nguyên nhân sâu xa: cấu hình electron lớp ngoài cùng <b>lặp lại tuần hoàn</b> sau mỗi chu kì (ns¹ → ns²np⁶).</p>
<h2>2. Oxide và hydroxide cao nhất trong chu kì 3</h2>
<table><tr><th>Nhóm</th><th>IA</th><th>IIA</th><th>IIIA</th><th>IVA</th><th>VA</th><th>VIA</th><th>VIIA</th></tr>
<tr><td>Nguyên tố</td><td>Na</td><td>Mg</td><td>Al</td><td>Si</td><td>P</td><td>S</td><td>Cl</td></tr>
<tr><td>Oxide cao nhất</td><td>Na₂O</td><td>MgO</td><td>Al₂O₃</td><td>SiO₂</td><td>P₂O₅</td><td>SO₃</td><td>Cl₂O₇</td></tr>
<tr><td>Hydroxide</td><td>NaOH</td><td>Mg(OH)₂</td><td>Al(OH)₃</td><td>H₂SiO₃</td><td>H₃PO₄</td><td>H₂SO₄</td><td>HClO₄</td></tr>
<tr><td>Tính chất</td><td>base mạnh</td><td>base yếu</td><td><b>lưỡng tính</b></td><td>acid rất yếu</td><td>acid TB</td><td>acid mạnh</td><td>acid rất mạnh</td></tr></table>
<p>⇒ Trong một chu kì, theo chiều Z tăng: <b>tính base của oxide/hydroxide giảm, tính acid tăng</b>.</p>
<div class="callout tip"><b>Hoá trị</b>Với nguyên tố nhóm A: hoá trị cao nhất với oxygen = <b>số thứ tự nhóm</b>. Với phi kim, hoá trị trong hợp chất khí với hydrogen = <b>8 − số thứ tự nhóm</b> (CH₄, NH₃, H₂S, HCl).</div>
<h2>3. Sức mạnh dự đoán: câu chuyện “eka-silicon”</h2>
<p>Mendeleev để trống ô dưới silicon và dự đoán nguyên tố “eka-silicon” có nguyên tử khối ≈ 72, khối lượng riêng ≈ 5,5 g/cm³, oxide EsO₂. Năm 1886, Winkler tìm ra <b>germanium</b>: nguyên tử khối 72,6, khối lượng riêng 5,35 g/cm³, oxide GeO₂ – khớp đến kinh ngạc!</p>
${w("periodic", { mode: "cat", highlight: [14, 32, 31, 21] })}
<h2>4. Ứng dụng: từ vị trí suy ra tính chất</h2>
<div class="ex"><b>Ví dụ:</b> Nguyên tố X ở chu kì 4, nhóm VIIA. Dự đoán tính chất của X.
<details><summary>Xem lời giải</summary><div>X có 4 lớp e, 7 e lớp ngoài ⇒ phi kim (halogen) – đó là bromine. Hoá trị cao nhất với O là VII (oxide X₂O₇, acid HXO₄); hợp chất khí với H là HX. Tính phi kim yếu hơn Cl (cùng nhóm, ở dưới) nhưng mạnh hơn Se (cùng chu kì, bên trái).</div></details></div>`,
        key: ["Tính chất biến đổi tuần hoàn theo Z do cấu hình e lớp ngoài lặp lại.", "Chu kì →: tính base oxide/hydroxide giảm, tính acid tăng; Al₂O₃, Al(OH)₃ lưỡng tính.", "Nhóm A: hoá trị cao nhất với O = số nhóm; hoá trị với H (phi kim) = 8 − số nhóm.", "Mendeleev dự đoán đúng germanium (eka-silicon)."],
        quiz: [
          { q: "Oxide cao nhất của nguyên tố nhóm VIA có công thức chung:", o: ["RO", "RO₂", "RO₃", "R₂O₇"], a: 2, e: "Hoá trị cao nhất với O = 6 ⇒ RO₃ (vd SO₃)." },
          { q: "Hydroxide nào có tính <b>lưỡng tính</b>?", o: ["NaOH", "Mg(OH)₂", "Al(OH)₃", "H₂SO₄"], a: 2, e: "Al(OH)₃ vừa tác dụng với acid vừa tác dụng với base mạnh." },
          { q: "Nguyên tố R thuộc nhóm VA. Công thức hợp chất khí của R với hydrogen là:", o: ["RH", "RH₂", "RH₃", "RH₄"], a: 2, e: "Hoá trị với H = 8 − 5 = 3 ⇒ RH₃ (vd NH₃, PH₃)." },
          { q: "Trong chu kì 3, tính acid của hydroxide cao nhất tăng dần từ Na đến Cl.", tf: true, e: "Đúng: NaOH (base mạnh) … HClO₄ (acid rất mạnh)." },
          { q: "Nguyên tố mà Mendeleev gọi là “eka-silicon” ngày nay là:", o: ["Gallium", "Germanium", "Scandium", "Tin"], a: 1, e: "Germanium (Ge) – được Winkler tìm ra năm 1886 với tính chất khớp với dự đoán." }
        ]
      }
    ]
  });
})();
