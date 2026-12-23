/* LỘ TRÌNH NHẬP MÔN · LỚP 2A (bài 12–21): vì sao hạt nhân rã, phản ứng, phân hạch, nhiệt hạch, nguồn gốc nguyên tố, siêu nặng, bức xạ, ứng dụng. */
(function () {
  var Chem = window.Chem, w = Chem.w, f = Chem.f, ph = Chem.ph, moi = Chem.newWords;

  Chem.extendChapter("nhan", [
      /* 12 */
      {
        title: "Vì sao hạt nhân rã? Đường hầm lượng tử & lực yếu", level: "DC", min: 11, tags: "duong ham luong tu Gamow Geiger Nuttall luc yeu Fermi Pauli neutrino pho beta Wu hai beta",
        lead: "Hạt α không đủ năng lượng để trèo qua bức tường giam nó. Vậy mà nó vẫn ra ngoài. Lời giải là một trò ảo thuật của cơ học lượng tử.",
        body: `
${moi(["<b>Rào thế</b> (potential barrier): “bức tường” năng lượng quanh hạt nhân.", "<b>Hiệu ứng đường hầm</b> (quantum tunnelling): hạt lượng tử có xác suất nhỏ xuất hiện ở bên kia tường.", "<b>Giá trị Q</b> (Q value): năng lượng toả ra trong phân rã hay phản ứng."])}
<h2>1. α: chui qua tường</h2>
<p>Trong ²³⁸U, hạt α có 4,3 MeV nhưng bức tường cao khoảng 30 MeV. Theo vật lí cổ điển thì nó kẹt mãi. Năm 1928, George <b>Gamow</b>, và độc lập là Gurney với Condon, chỉ ra rằng sóng của hạt α vẫn lọt một phần cực nhỏ ra ngoài. Hạt α va vào tường khoảng 10²¹ lần mỗi giây, và trung bình phải thử hàng tỉ năm mới thoát.</p>
${f("tunn2")}
<p>Chỉ cần nhiều năng lượng hơn một chút là tường mỏng đi rất nhiều. Đó là <b>luật Geiger – Nuttall</b> (1911): Q tăng gấp đôi, T½ có thể giảm hơn 10²⁰ lần.</p>
${f("gnlaw")}
${w("geiger", { Z: 92 })}
<h2>2. β: lực yếu đổi loại quark</h2>
<p>Trong β⁻, một quark d thành quark u nhờ boson W. Lực này rất yếu, nên phân rã β chậm: từ mili giây tới hàng tỉ năm.</p>
${f("betaq")}
<p>Electron bay ra với <b>mọi</b> năng lượng từ 0 tới một giá trị lớn nhất. Năng lượng thiếu đi đâu? Năm 1930, <b>Pauli</b> đoán có một hạt vô hình mang nó đi: <b>neutrino</b>. Năm 1934, <b>Fermi</b> viết lí thuyết hoàn chỉnh; năm 1956, Cowan và Reines bắt được neutrino cạnh lò phản ứng.</p>
${f("bspec")}
${ph("paulip", "Wolfgang Pauli, người đoán ra neutrino.", [], "small")}
<h2>3. Tự nhiên phân biệt trái và phải</h2>
<p>Năm 1957, <b>Ngô Kiện Hùng</b> (Chien-Shiung Wu) xếp các hạt nhân ⁶⁰Co quay cùng chiều và thấy electron bay ra nhiều hơn về một phía. Lực yếu <b>không đối xứng gương</b>.</p>
${f("wu2")}
<h2>4. Dễ hay khó: chuyển dời được phép và bị cấm</h2>
<p>Phân rã β nhanh nhất khi spin hạt nhân đổi ít. Loại <b>Fermi</b> không đổi spin, loại <b>Gamow – Teller</b> đổi tối đa 1. Loại đổi nhiều spin gọi là “bị cấm” (forbidden): vẫn xảy ra, nhưng chậm hơn hàng tỉ lần. ⁴⁰K sống 1,25 tỉ năm là vì vậy.</p>
${f("forb")}
<h2>5. Hai beta cùng lúc</h2>
<p>Có hạt nhân không thể β một lần (hạt nhân kế bên nặng hơn) nhưng β <b>hai lần</b> thì được. Phân rã này được dự đoán năm 1935, đo trực tiếp năm 1987 ở ⁸²Se, và là loại phóng xạ chậm nhất: 10¹⁸–10²⁴ năm. Kiểu <i>không</i> nhả neutrino thì chưa ai thấy; xem lớp 2B.</p>
${f("dbeta")}`,
        key: ["α thoát ra nhờ hiệu ứng đường hầm (Gamow, 1928).", "Luật Geiger – Nuttall: Q càng lớn, T½ càng ngắn, chênh nhau rất nhiều bậc.", "β do lực yếu; neutrino mang phần năng lượng thiếu (Pauli 1930, Fermi 1934, phát hiện 1956).", "Thí nghiệm Wu (1957): lực yếu phân biệt trái và phải.", "Hai beta kèm hai neutrino là loại phóng xạ chậm nhất đã đo."],
        quiz: [
          { q: "Hạt α thoát khỏi hạt nhân nhờ:", o: ["nhiệt độ cao", "hiệu ứng đường hầm lượng tử", "electron kéo ra", "trọng lực"], a: 1, e: "Nó không đủ năng lượng để vượt tường, nhưng có xác suất nhỏ xuất hiện ở bên kia." },
          { q: "Hạt nhân có năng lượng phân rã α lớn hơn thường có T½:", o: ["dài hơn nhiều", "ngắn hơn nhiều", "như nhau", "bằng 0"], a: 1, e: "Tường mỏng hơn nên lọt ra dễ hơn: luật Geiger – Nuttall." },
          { q: "Pauli đề xuất neutrino để giải thích:", o: ["tia gamma", "năng lượng bị thiếu trong phân rã β", "khối lượng proton", "màu của sao"], a: 1, e: "Electron β có năng lượng trải dài, nên phải có một hạt khác mang phần còn lại." },
          { q: "Thí nghiệm của Ngô Kiện Hùng chứng minh:", o: ["lực yếu vi phạm đối xứng gương", "ánh sáng là sóng", "neutron có điện tích", "electron nặng hơn proton"], a: 0, e: "Electron từ ⁶⁰Co bay ra không đều hai phía." },
          { q: "Phân rã hai beta kèm hai neutrino đã được quan sát.", tf: true, e: "Đúng, đo trực tiếp lần đầu năm 1987 ở ⁸²Se. Kiểu không có neutrino mới là chưa thấy." }
        ]
      },
      /* 13 */
      {
        title: "Phản ứng hạt nhân: biến nguyên tố này thành nguyên tố khác", level: "PT", min: 11, tags: "phan ung hat nhan gia tri Q tiet dien barn hat nhan hop phan bat neutron chuyen hoa giả kim vang ALICE Cockcroft Walton",
        lead: "Các nhà giả kim mơ biến chì thành vàng. Máy gia tốc LHC đã làm được, chỉ là mỗi lần được vài hạt nhân.",
        body: `
${moi(["<b>Phản ứng hạt nhân</b> (nuclear reaction): hai hạt nhân (hoặc một hạt và một hạt nhân) va nhau và biến đổi.", "<b>Tiết diện</b> (cross section): khả năng xảy ra phản ứng, tính như diện tích bia; 1 <b>barn</b> = 10⁻²⁸ m².", "<b>Rào Coulomb</b> (Coulomb barrier): lực đẩy điện mà hai hạt nhân dương phải vượt."])}
<h2>1. Cách viết</h2>
<div class="eq">¹⁴N + ⁴He → ¹⁷O + p &nbsp;&nbsp; viết gọn: ¹⁴N(α, p)¹⁷O</div>
<p>Đây là phản ứng nhân tạo đầu tiên, do Rutherford thực hiện (1917–1919). Năm 1932, Cockcroft và Walton dùng máy gia tốc bắn proton tách đôi lithium.</p>
${f("react1")}
${ph("cockwalt", "Máy tạo điện áp cao kiểu Cockcroft – Walton, trưng bày ở London.", [], "small")}
<h2>2. Toả hay thu năng lượng</h2>
<p><b>Q &gt; 0</b>: toả năng lượng. <b>Q &lt; 0</b>: phải cấp năng lượng thì mới xảy ra. Chỉ cần biết khối lượng trước và sau là tính được Q.</p>
${f("qpm")}
${w("qval", { i: 0 })}
<h2>3. Các loại phản ứng</h2>
<table><tr><th>Loại</th><th>Chuyện gì xảy ra</th></tr>
<tr><td><b>Tán xạ</b> đàn hồi, không đàn hồi</td><td>bật ra; có thể làm hạt nhân bị kích thích</td></tr>
<tr><td><b>Bắt neutron</b> (neutron capture)</td><td>nuốt neutron, nhả gamma; tạo đồng vị nặng hơn</td></tr>
<tr><td><b>Hạt nhân hợp phần</b> (compound nucleus)</td><td>nhập lại, “nóng” lên, rồi mới nhả hạt; Bohr đề xuất năm 1936</td></tr>
<tr><td><b>Phản ứng trực tiếp</b> (direct reaction)</td><td>lướt qua, trao đổi hoặc đánh bật vài nucleon trong 10⁻²² s</td></tr>
<tr><td><b>Phản ứng quang hạt nhân</b> (photonuclear)</td><td>gamma đánh bật nucleon</td></tr>
<tr><td><b>Bắn vỡ</b> (spallation), <b>phân mảnh</b> (fragmentation)</td><td>hạt rất nhanh làm hạt nhân văng nhiều mảnh</td></tr>
<tr><td><b>Phân hạch</b>, <b>nhiệt hạch</b></td><td>tách đôi, hoặc ghép lại (hai bài sau)</td></tr></table>
${f("rtyp")}
<h2>4. Vì sao neutron rất hữu ích?</h2>
<p>Neutron không mang điện nên không bị đẩy. Neutron <b>chậm</b> (neutron nhiệt, khoảng 0,025 eV) thường dễ bị bắt hơn neutron nhanh, vì nó ở lại gần hạt nhân lâu hơn. Fermi phát hiện điều này năm 1934. Vài hạt nhân có tiết diện khổng lồ: ¹³⁵Xe khoảng 2,6 triệu barn, nên nó “ăn” neutron trong lò phản ứng.</p>
${f("slown")}
${f("barn")}
${ph("fermip", "Enrico Fermi, thập niên 1940.", [], "small")}
<h2>5. Chì thành vàng, thật sự</h2>
<p>Ở LHC, khi hai hạt nhân chì lướt sát nhau, điện trường cực mạnh có thể đánh bật 3 proton khỏi chì (82 → 79). Thí nghiệm ALICE công bố năm 2025: khoảng 86 tỉ hạt nhân vàng được tạo ra trong đợt chạy 2015–2018, tổng cộng chừng 29 phần nghìn tỉ gam, và chúng tan ngay sau đó.</p>
${f("pbau")}`,
        key: ["Phản ứng hạt nhân bảo toàn A và điện tích; Q tính từ chênh lệch khối lượng.", "Tiết diện (barn) cho biết phản ứng dễ xảy ra đến đâu.", "Neutron chậm rất dễ bị bắt vì không bị lực điện đẩy.", "Các loại: bắt neutron, hạt nhân hợp phần, trực tiếp, bắn vỡ, phân hạch, nhiệt hạch."],
        quiz: [
          { q: "Trong ⁹Be + ⁴He → ¹²C + X, X là:", o: ["proton", "neutron", "electron", "hạt α"], a: 1, e: "A: 9 + 4 − 12 = 1; Z: 4 + 2 − 6 = 0 ⇒ neutron. Chadwick tìm ra neutron bằng phản ứng này." },
          { q: "Barn là đơn vị của:", o: ["năng lượng", "tiết diện phản ứng", "thời gian", "hoạt độ"], a: 1, e: "1 barn = 10⁻²⁸ m², “to như cái chuồng bò” đối với các nhà vật lí." },
          { q: "Phản ứng có Q = −1,19 MeV thì:", o: ["toả năng lượng", "cần hạt bay vào đủ nhanh mới xảy ra", "không bao giờ xảy ra", "chỉ xảy ra trong nước"], a: 1, e: "Q âm: phải cấp năng lượng." },
          { q: "Chì (Z = 82) phải mất mấy proton để thành vàng (Z = 79)?", num: 3, tol: 0, e: "82 − 79 = 3." },
          { q: "Neutron dễ vào hạt nhân hơn proton vì nó không bị lực điện đẩy.", tf: true, e: "Đúng, neutron trung hoà nên không gặp rào Coulomb." }
        ]
      },
      /* 14 */
      {
        title: "Phân hạch: tách hạt nhân nặng", level: "PT", min: 11, tags: "phan hach uranium 235 Hahn Strassmann Meitner Frisch phan ung day chuyen lo phan ung toi han neutron tre Oklo",
        lead: "Một neutron chậm chạm vào uranium-235, và hạt nhân vỡ đôi như giọt nước bị kéo dài. Năng lượng gấp hàng chục triệu lần một phản ứng cháy.",
        body: `
${moi(["<b>Phân hạch</b> (fission): hạt nhân nặng vỡ thành hai mảnh lớn.", "<b>Phản ứng dây chuyền</b> (chain reaction): neutron từ lần vỡ này gây ra lần vỡ sau.", "<b>Chất làm chậm</b> (moderator): chất hãm neutron, như nước hoặc than chì."])}
<h2>1. Khám phá</h2>
<p>Cuối năm 1938, Otto <b>Hahn</b> và Fritz <b>Strassmann</b> bắn neutron vào uranium và tìm thấy bari, nhẹ hơn gần một nửa. Lise <b>Meitner</b> và Otto <b>Frisch</b> giải thích: hạt nhân đã vỡ đôi như giọt chất lỏng. Chỉ Hahn được Nobel; việc bỏ sót Meitner nay được xem là bất công.</p>
${f("fiss4")}
${ph(["hahnmeit", "fisapp"], "Nơi bắt đầu của phân hạch.", ["Otto Hahn và Lise Meitner trong phòng thí nghiệm ở Berlin", "Dụng cụ của thí nghiệm năm 1938, bày ở Munich"])}
<h2>2. Chuyện gì xảy ra</h2>
<div class="eq">²³⁵U + n → ²³⁶U* → ¹⁴¹Ba + ⁹²Kr + 3n &nbsp;&nbsp; (một trong hàng trăm cách vỡ)</div>
<table><tr><th>Năng lượng một lần vỡ</th><th>≈ 200 MeV</th></tr>
<tr><td>Hai mảnh bay ra</td><td>≈ 170 MeV</td></tr><tr><td>Neutron, gamma</td><td>≈ 12 MeV</td></tr><tr><td>Mảnh phóng xạ β, γ về sau</td><td>≈ 13 MeV</td></tr><tr><td>Neutrino (bay mất)</td><td>≈ 9 MeV</td></tr></table>
${f("fise")}
<p>Hai mảnh thường <b>không bằng nhau</b>: một mảnh quanh A ≈ 95, một mảnh quanh A ≈ 140, do các vỏ của mẫu vỏ. Trung bình có <b>2,4 neutron</b> bay ra.</p>
${f("fisy")}
<h2>3. Dây chuyền có kiểm soát</h2>
<p>Gọi k là số neutron của lần vỡ này gây ra lần vỡ kế tiếp. k &lt; 1: tắt dần. <b>k = 1</b>: chạy đều, đó là lò phản ứng. k &gt; 1: tăng lên.</p>
${f("chaink")}
<p>Lò điều khiển được nhờ <b>neutron trễ</b> (delayed neutrons): khoảng 0,65 % neutron đến muộn vài giây tới cả phút, từ các mảnh vỡ như ⁸⁷Br. Nhờ chút trễ đó, thanh điều khiển kịp di chuyển.</p>
${f("delay")}
<ul>
<li>Lò đầu tiên: Chicago Pile-1, ngày 2/12/1942, nhóm Fermi.</li>
<li>Chỉ ²³⁵U (0,72 % uranium tự nhiên), ²³³U, ²³⁹Pu, ²⁴¹Pu vỡ dễ với neutron chậm: gọi là <b>fissile</b>. ²³⁸U và ²³²Th có thể nuốt neutron để thành chất đó: gọi là <b>fertile</b>.</li>
<li>Hiện nay có khoảng 440 lò, cho chừng 9 % điện thế giới.</li></ul>
${f("reactor")}
${f("fertile")}
${ph(["pellet", "cheren", "cattenom"], "Từ viên nhiên liệu tới nhà máy.", ["Một viên nhiên liệu uranium", "Lõi một lò nghiên cứu dưới nước: ánh xanh là bức xạ Cherenkov", "Nhà máy Cattenom (Pháp). “Khói” trắng ở tháp làm mát là hơi nước ngưng tụ"])}
<h2>4. Lò phản ứng của tự nhiên</h2>
<p>Ở <b>Oklo</b> (Gabon), khoảng 2 tỉ năm trước, quặng uranium ngập nước đã tự chạy phản ứng dây chuyền suốt hàng trăm nghìn năm. Khi đó ²³⁵U còn chiếm khoảng 3 %. Người ta nhận ra năm 1972 vì quặng ở đây thiếu ²³⁵U.</p>
${f("oklo")}
<h2>5. Phân hạch không cần neutron</h2>
<p>Hạt nhân rất nặng tự vỡ được (Flerov và Petrzhak, 1940). Với ²³⁸U chuyện này cực hiếm, còn ²⁵²Cf thì khoảng 3 % số lần phân rã. Đây cũng là một lí do bảng tuần hoàn có giới hạn.</p>
${f("sfis")}`,
        key: ["Neutron chậm làm ²³⁵U vỡ thành hai mảnh, toả ≈ 200 MeV và ≈ 2,4 neutron.", "Lò phản ứng giữ k = 1; neutron trễ (≈ 0,65 %) giúp điều khiển được.", "Fissile: ²³³U, ²³⁵U, ²³⁹Pu, ²⁴¹Pu. Fertile: ²³²Th, ²³⁸U.", "Oklo là lò phân hạch tự nhiên cách đây khoảng 2 tỉ năm."],
        quiz: [
          { q: "Ai giải thích rằng uranium đã vỡ đôi?", o: ["Meitner và Frisch", "Curie", "Rutherford", "Einstein"], a: 0, e: "Hahn và Strassmann làm thí nghiệm hoá học; Meitner và Frisch giải thích bằng vật lí đầu năm 1939." },
          { q: "Lò phản ứng chạy ổn định khi k bằng:", num: 1, tol: 0, e: "Mỗi lần vỡ gây ra đúng một lần vỡ tiếp theo." },
          { q: "Neutron trễ quan trọng vì:", o: ["chúng rất nhanh", "chúng làm lò thay đổi đủ chậm để điều khiển", "chúng mang điện", "chúng làm nguội lò"], a: 1, e: "Không có chúng, công suất sẽ đổi quá nhanh cho máy móc theo kịp." },
          { q: "²³⁶U* vỡ thành ¹⁴⁴Ba, ⁸⁹Kr và mấy neutron?", num: 3, tol: 0, e: "236 − 144 − 89 = 3." },
          { q: "Phản ứng phân hạch dây chuyền chỉ do con người tạo ra.", tf: false, e: "Ở Oklo (Gabon) nó tự xảy ra khoảng 2 tỉ năm trước." }
        ]
      },
      /* 15 */
      {
        title: "Nhiệt hạch: ghép hạt nhân nhẹ", level: "PT", min: 11, tags: "nhiet hach Mat Troi chuoi pp CNO tokamak ITER NIF deuterium tritium Lawson dinh Gamow",
        lead: "Mỗi giây Mặt Trời đổi hơn 4 triệu tấn vật chất thành ánh sáng. Con người đang học cách làm điều đó trong một cái bình.",
        body: `
${moi(["<b>Nhiệt hạch</b> (fusion): hai hạt nhân nhẹ ghép thành hạt nhân nặng hơn.", "<b>Plasma</b>: khí nóng đến mức electron tách khỏi hạt nhân.", "<b>Tokamak</b>: bình hình bánh vòng giữ plasma bằng từ trường."])}
<h2>1. Vì sao phải nóng?</h2>
<p>Hai hạt nhân dương đẩy nhau. Phải nóng hàng chục triệu độ chúng mới lao đủ gần. Ngay cả ở tâm Mặt Trời (15,7 triệu K), năng lượng trung bình vẫn thấp hơn rào Coulomb khoảng 1 000 lần. Phản ứng chạy được nhờ <b>hiệu ứng đường hầm</b> và nhờ một số ít hạt rất nhanh; vùng năng lượng thuận lợi nhất gọi là <b>đỉnh Gamow</b>.</p>
${f("coul")}
${f("gampk")}
<h2>2. Mặt Trời chạy bằng gì</h2>
<div class="eq">4 ¹H → ⁴He + 2 e⁺ + 2 νₑ &nbsp;&nbsp; (26,7 MeV)</div>
<ul>
<li><b>Chuỗi proton – proton</b> (pp chain): khoảng 99 % năng lượng của Mặt Trời. Bước đầu p + p cần lực yếu nên cực chậm: một proton trung bình phải đợi hàng tỉ năm. Vì vậy Mặt Trời cháy từ từ.</li>
<li><b>Chu trình CNO</b>: carbon làm “chất xúc tác”; chiếm ưu thế ở sao nặng hơn Mặt Trời. Neutrino của nó được Borexino bắt năm 2020.</li></ul>
${f("ppc")}
${f("cno")}
<h2>3. Trên Trái Đất: deuterium + tritium</h2>
<div class="eq">²H + ³H → ⁴He (3,5 MeV) + n (14,1 MeV)</div>
${w("qval", { i: 0 }, "Thử so D + T với p + ¹¹B và với phân hạch uranium.")}
<p>Cần khoảng 150 triệu độ, nóng gấp 10 lần tâm Mặt Trời, vì trên Trái Đất plasma loãng hơn nhiều. <b>Tiêu chuẩn Lawson</b> nói rằng tích của mật độ, nhiệt độ và thời gian giữ nhiệt phải đủ lớn.</p>
${f("dt")}
<h2>4. Đã làm được đến đâu</h2>
<table><tr><th>Máy</th><th>Kết quả</th></tr>
<tr><td>NIF (Mỹ, laser)</td><td>12/2022: thu 3,15 MJ từ 2,05 MJ laser, lần đầu “có lãi” ở viên nhiên liệu; 4/2025: 8,6 MJ từ 2,08 MJ</td></tr>
<tr><td>JET (Anh, tokamak)</td><td>2023: 69 MJ trong một xung khoảng 5 giây</td></tr>
<tr><td>WEST (Pháp, tokamak)</td><td>12/2/2025: giữ plasma 1 337 giây</td></tr>
<tr><td>Wendelstein 7-X (Đức, stellarator)</td><td>2025: giữ plasma nóng, đặc suốt 43 giây ở mức kỉ lục</td></tr>
<tr><td>ITER (Pháp)</td><td>đang xây</td></tr></table>
${f("fusdev")}
${ph(["nif", "jet", "w7x", "iter"], "Bốn cỗ máy nhiệt hạch.", ["Lắp buồng phản ứng của NIF (Mỹ)", "Bên trong JET (Anh)", "Wendelstein 7-X (Đức)", "Công trường ITER (Pháp), 2018"])}
<div class="callout key"><b>Chưa phải nhà máy điện</b>“Có lãi” ở NIF chỉ tính so với năng lượng laser chiếu vào viên nhiên liệu. Cả hệ thống laser tiêu thụ điện nhiều hơn khoảng 100 lần. Chưa nơi nào phát điện từ nhiệt hạch.</div>
${f("nifg")}
<h2>5. Hai cách khác đã thấy</h2>
<ul>
<li><b>Nhiệt hạch nhờ muon</b> (muon-catalysed fusion): thay electron bằng muon nặng hơn 207 lần, hai hạt nhân gần nhau đến mức tự ghép, ngay ở nhiệt độ thường. Có thật từ 1956, nhưng tạo muon tốn hơn năng lượng thu về.</li>
<li><b>Bắn chùm hạt</b> vào bia: dễ làm, dùng để tạo neutron, nhưng luôn lỗ năng lượng.</li></ul>
${f("mucf")}`,
        key: ["Nhiệt hạch cần nhiệt độ rất cao để thắng lực đẩy điện, và nhờ thêm hiệu ứng đường hầm.", "Mặt Trời: 4 ¹H → ⁴He, 26,7 MeV; chủ yếu qua chuỗi pp.", "Trên Trái Đất: D + T → ⁴He + n, 17,6 MeV, cần ≈ 150 triệu độ.", "NIF đã thu hơn năng lượng laser (2022), nhưng chưa có điện nhiệt hạch."],
        quiz: [
          { q: "Phản ứng nào dễ nhất cho lò nhiệt hạch hiện nay?", o: ["p + ¹¹B", "D + T", "He + He", "U + n"], a: 1, e: "D + T có tiết diện lớn nhất ở nhiệt độ thấp nhất." },
          { q: "D + T toả bao nhiêu MeV? (3,5 + 14,1)", num: 17.6, tol: 0.01, unit: "MeV", e: "⁴He mang 3,5 MeV, neutron mang 14,1 MeV." },
          { q: "Vì sao Mặt Trời cháy chậm hàng tỉ năm?", o: ["vì nó lạnh", "vì bước p + p cần lực yếu nên rất hiếm", "vì thiếu oxygen", "vì nó quay"], a: 1, e: "Phải có một proton thành neutron đúng lúc hai proton gặp nhau." },
          { q: "Hiện đã có nhà máy điện nhiệt hạch bán điện.", tf: false, e: "Chưa. Các kỉ lục mới là về vật lí, chưa phải điện lên lưới." },
          { q: "Năm 2022, NIF thu 3,15 MJ từ 2,05 MJ laser. Hệ số lợi ở viên nhiên liệu khoảng:", num: 1.54, tol: 0.02, e: "3,15 ÷ 2,05 ≈ 1,54." }
        ]
      },
      /* 16 */
      {
        title: "Nguyên tố sinh ra ở đâu?", level: "PT", min: 12, tags: "tong hop hat nhan Vu No Lon sao qua trinh s r p rp nu tia vu tru sao neutron kilonova nguon goc nguyen to",
        lead: "Hydrogen trong nước bạn uống có từ những phút đầu của vũ trụ. Oxygen trong đó được nấu trong một ngôi sao đã chết.",
        body: `
${moi(["<b>Tổng hợp hạt nhân</b> (nucleosynthesis): quá trình tạo ra các hạt nhân mới.", "<b>Quá trình s</b> (slow) và <b>r</b> (rapid): hạt nhân nuốt neutron chậm hoặc nhanh để lớn dần.", "<b>Kilonova</b>: vụ nổ sáng khi hai sao neutron nhập vào nhau."])}
<h2>1. Ba phút đầu tiên</h2>
<p>Từ khoảng 10 giây tới 20 phút sau Vụ Nổ Lớn, vũ trụ đủ nóng để ghép hạt nhân: thành <b>75 % hydrogen, 25 % heli</b> theo khối lượng, cùng chút ít deuterium, heli-3, lithium. Rồi nó nguội đi và dừng lại. Không có hạt nhân bền nào có A = 5 hoặc A = 8, nên con đường lên cao bị đứt.</p>
${f("bbn3")}
${f("gap58")}
<h2>2. Các ngôi sao nấu tiếp</h2>
<table><tr><th>Giai đoạn</th><th>Nhiệt độ</th><th>Tạo ra</th></tr>
<tr><td>Đốt hydrogen</td><td>≈ 15 triệu K</td><td>He</td></tr>
<tr><td>Đốt heli (ba alpha)</td><td>≈ 100 triệu K</td><td>C, O</td></tr>
<tr><td>Đốt carbon, neon, oxygen</td><td>≈ 0,6 – 2 tỉ K</td><td>Ne, Na, Mg, Si, S…</td></tr>
<tr><td>Đốt silicon</td><td>≈ 3 tỉ K</td><td>tới vùng Fe, Ni</td></tr></table>
<p>Với sao rất nặng, giai đoạn silicon chỉ kéo dài khoảng một ngày. Đến sắt – nickel thì ghép thêm không toả năng lượng nữa: lõi sụp, và sao nổ thành <b>siêu tân tinh</b>.</p>
${f("starlay")}
${ph(["kepler", "casa"], "Tàn dư của những ngôi sao đã nổ. Màu trong ảnh được thêm để phân biệt các loại ánh sáng.", ["Siêu tân tinh Kepler, thấy từ Trái Đất năm 1604", "Cassiopeia A"])}
<h2>3. Nặng hơn sắt: nuốt neutron</h2>
<table><tr><th>Quá trình</th><th>Ở đâu</th><th>Tạo ra</th></tr>
<tr><td><b>s</b> – chậm</td><td>sao khổng lồ già</td><td>Sr, Ba, Pb… khoảng một nửa số hạt nhân nặng</td></tr>
<tr><td><b>r</b> – nhanh, trong vài giây</td><td>sao neutron nhập nhau; loé khổng lồ của sao từ</td><td>vàng, bạch kim, uranium, thorium</td></tr>
<tr><td><b>γ</b> (p-process)</td><td>siêu tân tinh</td><td>vài hạt nhân hiếm giàu proton</td></tr>
<tr><td><b>rp</b> – nuốt proton nhanh</td><td>bùng nổ tia X trên sao neutron</td><td>hạt nhân giàu proton tới khoảng A ≈ 100</td></tr>
<tr><td><b>Tia vũ trụ bắn vỡ</b></td><td>khoảng không giữa các sao</td><td>phần lớn Li, Be, B</td></tr></table>
${f("heavy5")}
${f("rsproc")}
<p>Bằng chứng: năm 1952 người ta thấy <b>technetium</b> trong sao, một nguyên tố chỉ sống tối đa vài triệu năm, nên sao phải đang tạo ra nó. Ngày 17/8/2017, sóng hấp dẫn và ánh sáng của hai sao neutron nhập nhau (GW170817) cho thấy nguyên tố nặng mới sinh, trong đó có <b>strontium</b>. Năm 2025, phân tích lại một loé khổng lồ năm 2004 của sao từ SGR 1806−20 cho thấy nó cũng tạo nguyên tố nặng.</p>
<h2>4. Cơ thể bạn từ đâu mà ra</h2>
<table><tr><th>Nguyên tố</th><th>Nguồn chính</th></tr>
<tr><td>H</td><td>Vụ Nổ Lớn</td></tr><tr><td>C, N</td><td>sao nhẹ và vừa lúc về già</td></tr><tr><td>O, Mg, Na</td><td>sao nặng</td></tr><tr><td>Ca, Fe</td><td>siêu tân tinh, nhất là loại Ia với sắt</td></tr><tr><td>I</td><td>phần lớn từ quá trình r</td></tr></table>
${f("bodyel")}
<div class="callout fun"><b>Bạn là bụi sao</b>Trừ hydrogen, gần như mọi nguyên tử trong cơ thể bạn từng ở trong một ngôi sao.</div>`,
        key: ["Vụ Nổ Lớn tạo H, He và chút Li; sao tạo từ C tới Fe – Ni.", "Nặng hơn sắt chủ yếu nhờ nuốt neutron: quá trình s (chậm) và r (nhanh).", "GW170817 (2017) xác nhận sao neutron nhập nhau tạo nguyên tố nặng.", "Li, Be, B phần lớn do tia vũ trụ bắn vỡ hạt nhân khác."],
        quiz: [
          { q: "Phần lớn hydrogen trong cơ thể bạn sinh ra ở:", o: ["Mặt Trời", "Vụ Nổ Lớn", "siêu tân tinh", "Trái Đất"], a: 1, e: "Hydrogen có từ những phút đầu tiên của vũ trụ." },
          { q: "Vì sao ghép tiếp sau sắt – nickel không toả năng lượng?", o: ["vì chúng ở đỉnh đường cong năng lượng liên kết", "vì chúng là kim loại", "vì hết hydrogen", "vì quá lạnh"], a: 0, e: "Đi qua đỉnh thì sản phẩm liên kết yếu hơn." },
          { q: "Vàng chủ yếu sinh ra trong quá trình:", o: ["s", "r", "đốt heli", "Vụ Nổ Lớn"], a: 1, e: "Nuốt neutron rất nhanh, như khi hai sao neutron nhập nhau." },
          { q: "Việc thấy technetium trong sao chứng tỏ sao đang tạo nguyên tố mới.", tf: true, e: "Technetium không có đồng vị bền; nếu có từ lâu thì nó đã rã hết." },
          { q: "Ba hạt α (⁴He) ghép lại tạo hạt nhân có A bằng:", num: 12, tol: 0, e: "3 × 4 = 12: carbon-12." }
        ]
      },
      /* 17 */
      {
        title: "Nguyên tố siêu nặng & mép của bản đồ", level: "PT", min: 10, tags: "sieu nang nihonium oganesson 118 duong gioi han drip line dong vi phong xa hiem Ca-48 Dubna RIKEN FRIB",
        lead: "Uranium là nguyên tố nặng nhất có nhiều trong tự nhiên. Từ 93 đến 118, con người phải tự tạo, đôi khi từng nguyên tử một.",
        body: `
${moi(["<b>Nguyên tố siêu urani</b> (transuranium element): Z lớn hơn 92.", "<b>Nguyên tố siêu nặng</b> (superheavy element): từ Z = 104 trở đi.", "<b>Đường giới hạn</b> (drip line): vượt qua nó, hạt nhân không giữ thêm nucleon được nữa."])}
<h2>1. Lên từng nấc</h2>
<ul>
<li><b>93–94</b> (Np, Pu): 1940–1941, chiếu xạ uranium.</li>
<li><b>95–103</b>: nuốt neutron trong lò, hoặc bắn hạt nhẹ; ²⁵⁴Es và ²⁵⁷Fm là gần tới giới hạn của cách nuốt neutron.</li>
<li><b>104–113</b>: bắn ion nặng vào chì, bismuth (“nhiệt hạch nguội”, cold fusion theo nghĩa hạt nhân nguội) hoặc vào actinide.</li>
<li><b>112–118</b>: bắn ⁴⁸Ca vào các actinide như Pu, Cm, Bk, Cf.</li></ul>
${f("ladd")}
${ph("seaborg", "Glenn Seaborg, người góp phần tạo ra mười nguyên tố nặng hơn uranium.", [], "small")}
<table><tr><th>Z</th><th>Tên</th><th>Đồng vị sống lâu (đã biết)</th></tr>
<tr><td>112</td><td>copernicium</td><td>²⁸⁵Cn, cỡ nửa phút</td></tr>
<tr><td>113</td><td>nihonium</td><td>²⁸⁶Nh, cỡ 10 giây</td></tr>
<tr><td>114</td><td>flerovium</td><td>²⁸⁹Fl, cỡ 2 giây</td></tr>
<tr><td>115</td><td>moscovium</td><td>²⁹⁰Mc, dưới 1 giây</td></tr>
<tr><td>116</td><td>livermorium</td><td>²⁹³Lv, cỡ 0,07 giây</td></tr>
<tr><td>117</td><td>tennessine</td><td>²⁹⁴Ts, cỡ 0,07 giây</td></tr>
<tr><td>118</td><td>oganesson</td><td>²⁹⁴Og, dưới 1 mili giây</td></tr></table>
${f("shemake")}
${w("chain", { i: 10 }, "Các nguyên tố siêu nặng được nhận ra nhờ chuỗi α của chúng. Đây là chuỗi của ²⁹⁴Og.")}
<p class="hint">Bảng nuclide trong app còn ghi ²⁹⁵Og theo bộ số liệu NUBASE2020; dấu hiệu của nó chưa được xác nhận.</p>
<h2>2. Chuỗi 113–118 có tên từ 2012–2016</h2>
<p>Flerovium và livermorium được đặt tên năm 2012; nihonium, moscovium, tennessine, oganesson năm 2016. Hàng thứ bảy của bảng tuần hoàn đầy kín. Năm 2024, Berkeley tạo nguyên tố 116 bằng chùm <b>titanium-50</b> thay cho ⁴⁸Ca: chỉ hai nguyên tử sau 22 ngày, nhưng mở đường cho nguyên tố 120.</p>
${f("row7")}
${ph("oganes", "Yuri Oganessian. Nguyên tố 118 được đặt theo tên ông khi ông còn sống.", [], "small")}
<h2>3. Mép neutron và mép proton</h2>
<p>Thêm quá nhiều proton hay neutron thì chúng “nhỏ giọt” ra ngoài. Mép phía proton đã được đo tới tận các nguyên tố nặng. Mép phía neutron mới biết chắc tới <b>neon</b> (Z = 10). Vẽ tiếp mép này là một mục tiêu lớn của vật lí hạt nhân.</p>
${f("drip2")}
<h2>4. Săn hạt nhân hiếm</h2>
<p>Các máy như FRIB (Mỹ), RIBF (Nhật), GSI/FAIR (Đức), ISOLDE (CERN), GANIL (Pháp), HIRFL (Trung Quốc) bắn vỡ hạt nhân nặng rồi lọc lấy mảnh lạ trong vài phần triệu giây. Riêng năm 2025 có ²⁰Al (nhả ba proton), ¹⁸⁸At (nhả proton) và ²⁵⁷Sg. Khối lượng của chúng được cân trong <b>bẫy Penning</b> hoặc vòng lưu trữ, chính xác tới phần tỉ.</p>
${f("frag")}
${f("penn")}`,
        key: ["Nguyên tố 93–118 được tìm ra nhờ con người tạo chúng (tự nhiên chỉ có vết neptunium, plutonium); 113, 115, 117, 118 được đặt tên năm 2016.", "Phần lớn nguyên tố 112–118 tạo bằng cách bắn ⁴⁸Ca vào actinide.", "Càng lên cao hạt nhân càng chóng rã: ²⁹⁴Og sống dưới 1 mili giây.", "Đường giới hạn neutron mới biết chắc tới neon."],
        quiz: [
          { q: "Nguyên tố nặng nhất đã được công nhận có Z bằng:", num: 118, tol: 0, e: "Oganesson (Og)." },
          { q: "Làm sao biết đã tạo được một nguyên tử siêu nặng?", o: ["cân nó", "nhìn bằng kính hiển vi", "ghi chuỗi phân rã α của nó", "đốt nó"], a: 2, e: "Chuỗi α dẫn tới các hạt nhân đã biết, là “chữ kí” của hạt nhân mới." },
          { q: "Đường giới hạn neutron đã được đo chắc tới nguyên tố nào?", o: ["hydrogen", "neon", "sắt", "uranium"], a: 1, e: "Tới Z = 10; với nguyên tố nặng hơn mới có dự đoán." },
          { q: "⁴⁸Ca (Z = 20) + ²⁴⁹Cf (Z = 98) cho nguyên tố có Z bằng:", num: 118, tol: 0, e: "20 + 98 = 118." },
          { q: "Mọi nguyên tố trong bảng tuần hoàn đều tìm thấy với lượng cân được trong tự nhiên.", tf: false, e: "Các nguyên tố từ khoảng 95 trở đi chỉ có do con người tạo ra." }
        ]
      },
      /* 18 */
      {
        title: "Bức xạ đi qua vật chất & cơ thể", level: "PT", min: 11, tags: "buc xa ion hoa lieu hap thu gray sievert che chan LNT dau do Geiger nhap nhay phong nen tu nhien radon CT",
        lead: "Bức xạ có ở khắp nơi, kể cả trong quả chuối. Điều quan trọng là loại nào, bao nhiêu và trong bao lâu.",
        body: `
${moi(["<b>Bức xạ ion hoá</b> (ionising radiation): đủ năng lượng để đánh bật electron khỏi nguyên tử.", "<b>Gray</b> (Gy): năng lượng nhận trên mỗi kilôgam, 1 J/kg.", "<b>Sievert</b> (Sv): gray đã nhân hệ số tác hại sinh học."])}
<h2>1. Tia nào bị chặn bởi gì?</h2>
<table><tr><th>Tia</th><th>Chặn bằng</th><th>Lưu ý</th></tr>
<tr><td>α</td><td>tờ giấy, lớp da chết</td><td>nguy hiểm nếu hít hoặc nuốt vào</td></tr>
<tr><td>β</td><td>vài mm nhôm hoặc nhựa</td><td>có thể bỏng da</td></tr>
<tr><td>γ, tia X</td><td>chì, bê tông dày</td><td>giảm dần, không bao giờ hết hẳn</td></tr>
<tr><td>neutron</td><td>nước, paraffin, bê tông</td><td>có thể làm vật khác thành phóng xạ</td></tr></table>
${f("shield")}
<h2>2. Hệ số tác hại</h2>
<p>Cùng một gray, hạt α gây hại hơn vì nó dồn năng lượng vào quãng rất ngắn. Hệ số: γ, X, β là 1; proton 2; neutron 2,5–20 tuỳ năng lượng; <b>α là 20</b>.</p>
<div class="eq">Liều tương đương (Sv) = liều hấp thụ (Gy) × hệ số</div>
${f("wfac")}
<h2>3. Bao nhiêu là nhiều?</h2>
<table><tr><th>Nguồn</th><th>Liều (mSv)</th></tr>
<tr><td>Chụp X-quang ngực</td><td>≈ 0,02–0,1</td></tr>
<tr><td>Bay xuyên đại dương một chiều</td><td>≈ 0,05</td></tr>
<tr><td>Nền tự nhiên mỗi năm (trung bình thế giới)</td><td>≈ 2,4, gần một nửa từ radon</td></tr>
<tr><td>Chụp CT</td><td>≈ 2–10</td></tr>
<tr><td>Giới hạn cho công chúng, ngoài y tế, mỗi năm</td><td>1</td></tr>
<tr><td>Giới hạn cho nhân viên bức xạ, trung bình mỗi năm</td><td>20</td></tr>
<tr><td>Một lần gây bệnh phóng xạ cấp</td><td>từ ≈ 1 000</td></tr>
<tr><td>Một lần, không chữa trị, khoảng nửa số người tử vong</td><td>≈ 4 000–5 000</td></tr></table>
${f("dose")}
<h2>4. Tự bảo vệ: ba chữ</h2>
<p><b>Thời gian</b> ngắn, <b>khoảng cách</b> xa, <b>che chắn</b> dày. Ra xa gấp đôi thì liều từ một nguồn nhỏ giảm bốn lần.</p>
${f("alara")}
<div class="callout key"><b>Nhiễm xạ khác với bị chiếu xạ</b>Bị chiếu xạ (irradiated) giống như được rọi đèn: tắt đèn là hết. Nhiễm xạ (contaminated) là dính chất phóng xạ: phải rửa đi. Chụp X-quang không làm bạn thành phóng xạ.</div>
<h2>5. Nhìn thấy thứ vô hình</h2>
<ul>
<li><b>Ống đếm Geiger</b>: mỗi hạt cho một tiếng “tách”.</li>
<li><b>Đầu dò nhấp nháy</b> (scintillator): biến tia thành ánh sáng.</li>
<li><b>Đầu dò germani</b>: đo năng lượng gamma rất chính xác, nhận ra từng đồng vị.</li>
<li><b>Buồng mây</b> (cloud chamber): thấy vệt bay của hạt, có thể tự làm bằng đá khô và cồn.</li>
<li><b>Ánh sáng Cherenkov</b>: quầng xanh trong bể nước lò phản ứng, phát khi hạt bay nhanh hơn ánh sáng <i>trong nước</i>.</li></ul>
${f("detec")}
${ph(["geigerc", "cloudch"], "Nhìn thấy phóng xạ bằng dụng cụ.", ["Dùng máy đếm Geiger đo một mẫu natri-22", "Vết trong buồng mây: vệt ngắn, đậm là α; vệt dài, mảnh là β"])}`,
        key: ["α chặn bằng giấy, β bằng nhôm, γ bằng chì hoặc bê tông, neutron bằng nước.", "Gray đo năng lượng nhận vào; sievert có tính tác hại (α nhân 20).", "Nền tự nhiên ≈ 2,4 mSv mỗi năm.", "Bảo vệ: thời gian ngắn, khoảng cách xa, che chắn dày."],
        quiz: [
          { q: "Cùng 1 gray, tia nào gây hại sinh học nhiều nhất?", o: ["γ", "β", "α", "tia X"], a: 2, e: "Hệ số của α là 20, còn γ, X và β là 1." },
          { q: "Ra xa nguồn phóng xạ nhỏ gấp 3 lần thì suất liều giảm bao nhiêu lần?", num: 9, tol: 0, unit: "lần", e: "Giảm theo bình phương khoảng cách: 3² = 9." },
          { q: "Chụp X-quang xong, cơ thể bạn trở thành nguồn phóng xạ.", tf: false, e: "Bạn chỉ bị chiếu xạ, không bị nhiễm xạ." },
          { q: "Nguồn α nguy hiểm nhất khi:", o: ["đặt cách 1 mét", "đặt sau tờ giấy", "bị hít hoặc nuốt vào", "ngâm trong nước"], a: 2, e: "Bên trong cơ thể không có lớp da chết nào chặn nó." },
          { q: "0,1 Gy của hạt α tương đương bao nhiêu Sv?", num: 2, tol: 0.001, unit: "Sv", e: "0,1 × 20 = 2 Sv." }
        ]
      },
      /* 19 */
      {
        title: "Hạt nhân làm việc cho con người", level: "PT", min: 10, tags: "ung dung y hoc hat nhan PET Tc-99m Lu-177 xa tri proton dinh tuoi C-14 U-Pb RTG Voyager bao khoi",
        lead: "Chữa ung thư, định tuổi Trái Đất, thắp điện cho tàu Voyager, báo cháy trong nhà: tất cả đều nhờ hạt nhân.",
        body: `
${moi(["<b>Chất đánh dấu</b> (tracer): chất có gắn đồng vị phóng xạ để theo dõi đường đi.", "<b>Định tuổi phóng xạ</b> (radiometric dating): dùng chu kì bán rã làm đồng hồ."])}
<h2>1. Y học</h2>
<table><tr><th>Dùng</th><th>Đồng vị hoặc cách làm</th></tr>
<tr><td>Chụp xạ hình (SPECT)</td><td>⁹⁹ᵐTc, T½ 6 giờ</td></tr>
<tr><td>Chụp PET</td><td>¹⁸F, T½ 110 phút; positron gặp electron cho hai gamma ngược chiều</td></tr>
<tr><td>Trị tuyến giáp</td><td>¹³¹I</td></tr>
<tr><td>Thuốc phóng xạ “tìm và diệt” (theranostics)</td><td>¹⁷⁷Lu, ²²⁵Ac, ²²³Ra gắn vào phân tử bám khối u</td></tr>
<tr><td>Xạ trị proton và ion carbon</td><td>dồn liều vào đúng độ sâu, gọi là <b>đỉnh Bragg</b></td></tr>
<tr><td>Khử trùng dụng cụ</td><td>⁶⁰Co</td></tr></table>
${f("petf")}
${f("medi")}
${ph("tcgen", "Bộ tạo technetium-99m đầu tiên, Brookhaven, khoảng 1958.", [], "small")}
<h2>2. Đồng hồ của thời gian</h2>
<table><tr><th>Đồng hồ</th><th>T½</th><th>Định tuổi</th></tr>
<tr><td>¹⁴C → ¹⁴N</td><td>≈ 5 700 năm</td><td>gỗ, xương, vải: tới ≈ 50 000 năm</td></tr>
<tr><td>⁴⁰K → ⁴⁰Ar</td><td>1,25 tỉ năm</td><td>đá núi lửa</td></tr>
<tr><td>²³⁸U → ²⁰⁶Pb và ²³⁵U → ²⁰⁷Pb</td><td>4,46 và 0,70 tỉ năm</td><td>khoáng zircon; hai đồng hồ tự kiểm tra nhau</td></tr>
<tr><td>⁸⁷Rb → ⁸⁷Sr</td><td>≈ 50 tỉ năm</td><td>đá rất cổ, thiên thạch</td></tr></table>
${f("c14")}
${f("clocks")}
<p>Nhờ thiên thạch và chì, ta biết Trái Đất khoảng <b>4,54 tỉ năm tuổi</b>. Mẩu khoáng cổ nhất đã biết, một hạt zircon ở Úc, khoảng 4,4 tỉ năm.</p>
<h2>3. Năng lượng</h2>
<ul>
<li>Lò phân hạch: điện, tàu ngầm, tàu phá băng.</li>
<li><b>Pin đồng vị</b> (radioisotope thermoelectric generator, RTG): nhiệt từ ²³⁸Pu (T½ 88 năm) nuôi Voyager từ 1977, và các xe tự hành Curiosity, Perseverance trên Sao Hoả.</li></ul>
${f("rtg")}
${ph(["pupel", "voyager"], "Nhiệt của plutonium được đổi thành điện nuôi tàu Voyager từ năm 1977 tới nay.", ["Viên plutonium-238 đỏ rực vì chính nhiệt phân rã của nó", "Tàu Voyager (tranh của NASA)"])}
<h2>4. Công nghiệp, khoa học, đời sống</h2>
<ul>
<li>Báo khói dùng một chút ²⁴¹Am.</li>
<li>Đo độ dày giấy, thép; soi mối hàn.</li>
<li><b>Phân tích kích hoạt neutron</b> (neutron activation analysis): chiếu neutron rồi đọc gamma để biết có nguyên tố gì, tới phần tỉ.</li>
<li><b>Tán xạ neutron</b>: nhìn vị trí nguyên tử hydrogen và từ tính trong vật liệu.</li>
<li>Theo dõi nước ngầm, dòng hải lưu, phân bón trong đất.</li>
<li>Diệt khuẩn thực phẩm, tạo giống cây mới.</li></ul>
${f("indus")}
${ph("smokedet", "Bên trong một máy báo khói dùng americium-241.", [], "mid")}
<div class="callout key"><b>Chọn đồng vị thế nào?</b>Cho chụp hình: T½ vài giờ, nhả gamma, ít gây hại. Cho điều trị: nhả α hoặc β để dồn năng lượng tại chỗ. Cho định tuổi: T½ cùng cỡ với tuổi cần đo.</div>`,
        key: ["Y học: ⁹⁹ᵐTc và ¹⁸F để chụp; ¹³¹I, ¹⁷⁷Lu, ²²⁵Ac để trị.", "Định tuổi: ¹⁴C cho vài chục nghìn năm, U – Pb cho hàng tỉ năm; Trái Đất ≈ 4,54 tỉ năm.", "RTG dùng ²³⁸Pu cấp điện cho tàu vũ trụ.", "Chọn đồng vị theo T½ và loại tia phù hợp với việc cần làm."],
        quiz: [
          { q: "Chất nào dùng để chụp PET?", o: ["¹⁸F", "²³⁸U", "¹⁴C", "²⁴¹Am"], a: 0, e: "¹⁸F nhả positron, T½ khoảng 110 phút." },
          { q: "Muốn định tuổi viên đá 3 tỉ năm, nên dùng:", o: ["¹⁴C", "U – Pb", "¹³¹I", "⁹⁹ᵐTc"], a: 1, e: "T½ phải cùng cỡ với tuổi cần đo; ¹⁴C đã hết sạch từ lâu." },
          { q: "Mẫu gỗ còn một nửa ¹⁴C so với gỗ sống. Tuổi của nó khoảng bao nhiêu năm? (T½ = 5 700)", num: 5700, tol: 0.01, unit: "năm", e: "Còn một nửa là đúng một chu kì bán rã." },
          { q: "Tàu Voyager chạy bằng pin mặt trời.", tf: false, e: "Nó dùng nhiệt của ²³⁸Pu, vì ở quá xa Mặt Trời." },
          { q: "Vì sao ⁹⁹ᵐTc hợp để chụp hình?", o: ["nó bền mãi", "T½ 6 giờ và chủ yếu nhả gamma", "nó nhả α mạnh", "nó rẻ như sắt"], a: 1, e: "Đủ lâu để chụp, rồi nhanh chóng hết; gamma đi ra được khỏi cơ thể." }
        ]
      },
      /* 20 */
      {
        title: "Hạt nhân lạ & vật chất hạt nhân cực hạn đã tạo được", level: "DC", min: 11, tags: "sieu hat nhan lambda phan hat nhan antihelium plasma quark gluon sao neutron nguyen tu muon hieu ung EMC cap tuong quan",
        lead: "Thay một neutron bằng hạt lạ, ghép phản hạt nhân, hay nung vật chất tới nghìn tỉ độ: những thứ này nghe như giả thuyết, nhưng đã có thật trong phòng thí nghiệm.",
        body: `
${moi(["<b>Siêu hạt nhân</b> (hypernucleus): hạt nhân có thêm một hyperon, hạt chứa quark lạ.", "<b>Plasma quark – gluon</b> (quark–gluon plasma): vật chất nóng đến mức nucleon tan ra.", "<b>Sao neutron</b> (neutron star): lõi sao sụp lại, gần như một hạt nhân khổng lồ."])}
<h2>1. Siêu hạt nhân</h2>
<p>Năm 1952, Marian Danysz và Jerzy Pniewski thấy trong tia vũ trụ một hạt nhân chứa hạt <b>Λ</b> (uds). Vì Λ không phải proton hay neutron, nó chui được vào tận tâm hạt nhân. Đến nay có vài chục loại, gồm cả loại chứa <b>hai Λ</b> (sự kiện Nagara, 2001) và chứa hạt <b>Ξ</b>. Chúng sống khoảng 2×10⁻¹⁰ s.</p>
${f("hyper")}
<h2>2. Phản hạt nhân</h2>
<table><tr><th>Phản hạt nhân</th><th>Năm</th></tr>
<tr><td>phản deuteron</td><td>1965</td></tr><tr><td>phản heli-3</td><td>1970</td></tr><tr><td>phản siêu triton (có phản Λ)</td><td>2010</td></tr><tr><td>phản heli-4</td><td>2011, 18 hạt nhân ở RHIC</td></tr><tr><td>phản hyperhydrogen-4</td><td>2024, khoảng 16 hạt nhân ở RHIC</td></tr></table>
${f("antin")}
<h2>3. Tan nucleon thành “súp” quark</h2>
<p>Va chạm hai hạt nhân vàng hoặc chì ở RHIC (từ 2000) và LHC (từ 2010) tạo ra <b>plasma quark – gluon</b>, nóng khoảng 2 nghìn tỉ độ trở lên. Đây là trạng thái của vũ trụ trong vài phần triệu giây đầu tiên. Bất ngờ lớn: nó chảy như một <b>chất lỏng gần hoàn hảo</b>, nhớt ít nhất từng đo, chứ không loãng như khí.</p>
${f("qgps")}
<h2>4. Hạt nhân cũng sôi được</h2>
<p>Nung hạt nhân tới khoảng 5 MeV (khoảng 60 tỉ độ) thì nó vỡ thành nhiều mảnh, giống nước sôi: <b>chuyển pha lỏng – khí</b> của vật chất hạt nhân (nuclear liquid–gas transition).</p>
${f("boiln")}
<h2>5. Sao neutron</h2>
<p>Phát hiện năm 1967 nhờ pulsar (Jocelyn Bell Burnell). Nặng 1–2 lần Mặt Trời, bán kính khoảng 12 km. Lớp vỏ là hạt nhân rất giàu neutron, phía dưới gần như toàn neutron. Ngôi sao nặng nhất được cân chắc chắn là khoảng <b>2,1 lần Mặt Trời</b> (PSR J0740+6620). Lõi trong cùng là gì thì chưa biết: xem lớp 2B.</p>
${f("nstar")}
${ph("crab", "Tinh vân Con Cua, tàn dư của vụ nổ sao người ta thấy năm 1054. Ở giữa có một sao neutron quay khoảng 30 vòng mỗi giây.", [], "mid")}
<h2>6. Nguyên tử với hạt khác thay electron</h2>
<p>Muon, pion, kaon hay phản proton đều có thể quay quanh hạt nhân. Vì nặng hơn electron, chúng ở rất gần và “sờ” được hình dạng hạt nhân. Nguyên tử muon chính là thứ đã cho bán kính proton 0,84 fm.</p>
${f("exoat")}
<h2>7. Hai sự thật về nucleon bên trong hạt nhân</h2>
<ul>
<li><b>Cặp tương quan tầm ngắn</b> (short-range correlations): khoảng 20 % nucleon lúc nào cũng dính sát từng đôi, chạy rất nhanh; đa số là cặp proton – neutron.</li>
<li><b>Hiệu ứng EMC</b> (1983): quark trong nucleon ở hạt nhân chuyển động khác lúc nucleon tự do. Hiện tượng thì chắc chắn, nguyên nhân thì còn bàn.</li></ul>
${f("srcemc")}`,
        key: ["Siêu hạt nhân chứa hyperon như Λ; đã có vài chục loại.", "Phản hạt nhân nặng nhất loại thường: phản heli-4 (2011).", "Plasma quark – gluon là chất lỏng gần hoàn hảo, nóng khoảng 2 nghìn tỉ độ.", "Sao neutron nặng 1–2 lần Mặt Trời, bán kính khoảng 12 km."],
        quiz: [
          { q: "Siêu hạt nhân khác hạt nhân thường ở chỗ:", o: ["to gấp trăm lần", "có hạt chứa quark lạ", "không có proton", "không có khối lượng"], a: 1, e: "Ví dụ hạt Λ (uds) thay cho một nucleon." },
          { q: "Plasma quark – gluon hành xử giống:", o: ["chất khí loãng", "chất lỏng gần hoàn hảo", "tinh thể", "chân không"], a: 1, e: "Độ nhớt của nó thuộc loại nhỏ nhất từng biết." },
          { q: "Con người đã tạo được phản heli-4.", tf: true, e: "RHIC công bố 18 hạt nhân phản heli-4 năm 2011." },
          { q: "Sao neutron có bán kính khoảng:", o: ["12 km", "12 000 km", "700 000 km", "12 m"], a: 0, e: "Nặng hơn Mặt Trời nhưng chỉ to bằng một thành phố." },
          { q: "Phản deuteron gồm:", o: ["phản proton và phản neutron", "proton và electron", "hai positron", "hai neutron"], a: 0, e: "Deuteron là proton + neutron; phản deuteron là các phản hạt tương ứng." }
        ]
      },
      /* 21 */
      {
        title: "Tổng kết 2A: danh mục mọi khái niệm đã chứng minh", level: "NM", min: 10, tags: "tong ket lop 2 danh muc hat nhan on tap",
        lead: "Toàn bộ lớp 2A trên một trang, để ôn và để tra. Mỗi mục ghi bài tương ứng.",
        body: `${f("map2a")}

<h2>1. Hạt nhân là gì (bài 1–3)</h2>
<ul>
<li>Nucleon, proton, neutron; khối lượng từ năng lượng của gluon; bán kính proton 0,84 fm; mô men từ.</li>
<li>Z, N, A; nuclide; đồng vị, đồng khối, đồng neutron, hạt nhân gương, đồng phân; bảng nuclide; thung lũng bền; nuclide nguyên thuỷ.</li>
<li>Tán xạ Rutherford; R ≈ 1,2 A<sup>1/3</sup> fm; mật độ không đổi; phân bố Woods – Saxon.</li></ul>
<h2>2. Cái gì giữ hạt nhân (bài 4–6)</h2>
<ul>
<li>Lực hạt nhân: tầm ngắn, lõi cứng, bão hoà, độc lập điện tích, phụ thuộc spin, tensor, spin – quỹ đạo, ba nucleon; pion; deuteron; trường hiệu dụng chiral.</li>
<li>Năng lượng liên kết, độ hụt khối, đỉnh Fe – Ni, năng lượng tách nucleon.</li>
<li>Mẫu giọt: thể tích, bề mặt, Coulomb, mất cân đối, ghép cặp; siêu chảy trong hạt nhân.</li></ul>
<h2>3. Cấu trúc (bài 7–9)</h2>
<ul>
<li>Mẫu vỏ, số ma thuật, ma thuật kép, đảo nghịch, mẫu vỏ tương tác, tính ab initio.</li>
<li>Spin và chẵn lẻ, gamma, biến đổi nội, tạo cặp nội, đồng phân, NMR, MRI, hiệu ứng Mössbauer, đồng hồ hạt nhân.</li>
<li>Biến dạng, đồng tồn tại hình dạng, quay, dao động, cộng hưởng khổng lồ, quầng, Borromean, lớp da neutron, cụm α, trạng thái Hoyle, mẫu boson tương tác.</li></ul>
<h2>4. Phân rã (bài 10–12)</h2>
<ul>
<li>α, β⁻, β⁺, bắt electron, γ, hai beta, bắt hai electron, beta vào trạng thái liên kết, tự phân hạch, phóng xạ cụm, phát proton (1–5), phát neutron (1, 2, 4), phát hạt sau beta.</li>
<li>Chu kì bán rã, hoạt độ, becquerel, bốn chuỗi phân rã, cân bằng thế kỉ.</li>
<li>Đường hầm lượng tử, luật Geiger – Nuttall, lí thuyết Fermi, neutrino, vi phạm chẵn lẻ, chuyển dời Fermi, Gamow – Teller và bị cấm.</li></ul>
<h2>5. Phản ứng & năng lượng (bài 13–15)</h2>
<ul>
<li>Giá trị Q, tiết diện, barn, rào Coulomb, bắt neutron, hạt nhân hợp phần, phản ứng trực tiếp, quang hạt nhân, bắn vỡ.</li>
<li>Phân hạch, dây chuyền, hệ số k, neutron trễ, chất làm chậm, fissile, fertile, Oklo.</li>
<li>Nhiệt hạch, chuỗi pp, chu trình CNO, đỉnh Gamow, D – T, Lawson, tokamak, stellarator, laser, muon.</li></ul>
<h2>6. Vũ trụ, mép bản đồ & ứng dụng (bài 16–20)</h2>
<ul>
<li>Tổng hợp hạt nhân lúc Vụ Nổ Lớn, trong sao, quá trình s, r, γ, rp, tia vũ trụ bắn vỡ; kilonova.</li>
<li>Nguyên tố siêu urani, siêu nặng, đường giới hạn, chùm hạt nhân hiếm, bẫy Penning.</li>
<li>Gray, sievert, che chắn, nền tự nhiên, đầu dò, ánh sáng Cherenkov.</li>
<li>PET, SPECT, xạ trị, định tuổi, RTG, kích hoạt neutron, tán xạ neutron.</li>
<li>Siêu hạt nhân, phản hạt nhân, plasma quark – gluon, chuyển pha lỏng – khí, sao neutron, nguyên tử muon, cặp tương quan, hiệu ứng EMC.</li></ul>
<h2>7. Tự khám phá</h2>
${w("nucmap", { Z: 82, A: 208, view: "all", by: "be" }, "Bản đồ tô theo năng lượng liên kết: càng đậm (ở nền sáng) càng liên kết chặt.")}
<div class="callout key"><b>Đã chứng minh xong, giờ đến phần chưa biết</b>Ngay bên dưới là <b>lớp 2B</b>: câu hỏi mở, giả thuyết và những tuyên bố đã bị bác bỏ về hạt nhân, mỗi điều có nhãn mức độ chắc chắn.</div>`,
        key: ["Lớp 2A gồm: hạt nhân là gì, cái gì giữ nó, cấu trúc, phân rã, phản ứng, nguồn gốc nguyên tố, bức xạ và ứng dụng.", "Hai con số nên nhớ: R ≈ 1,2 A^(1/3) fm và 1 u = 931,494 MeV.", "Dãy số ma thuật: 2, 8, 20, 28, 50, 82, 126."],
        quiz: [
          { q: "Lực nào giữ hạt nhân lại?", o: ["lực hấp dẫn", "lực hạt nhân, phần sót lại của lực mạnh", "lực điện", "lực ma sát"], a: 1, e: "Xem bài 4." },
          { q: "Tổng hợp nguyên tố nặng như vàng cần:", o: ["quá trình r", "phản ứng cháy", "trọng lực Trái Đất", "ánh sáng"], a: 0, e: "Xem bài 16." },
          { q: "¹³¹I (T½ = 8 ngày): sau 16 ngày còn lại bao nhiêu phần trăm?", num: 25, tol: 0.01, unit: "%", e: "Hai chu kì bán rã: (½)² = 25 %." },
          { q: "α mang đi bao nhiêu nucleon?", num: 4, tol: 0, e: "2 proton và 2 neutron." },
          { q: "Một hạt nhân phóng xạ β⁻ thì A không đổi còn Z tăng 1.", tf: true, e: "Neutron thành proton nên tổng số nucleon giữ nguyên." }
        ]
      }
  ]);
})();
