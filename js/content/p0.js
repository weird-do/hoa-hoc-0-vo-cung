/* LỘ TRÌNH NHẬP MÔN · LỚP 1: Hạt cơ bản – quark, electron & các lực.
 * Dành cho người chưa biết gì: mỗi bài chỉ vài khái niệm mới (hộp “Từ mới”), đi từ nhỏ nhất ra lớn dần.
 * Nhãn trạng thái: Đã xác nhận · Có bằng chứng gián tiếp · Giả thuyết. */
(function () {
  var Chem = window.Chem, w = Chem.w;
  var OK = '<span class="st st-ok">Đã xác nhận</span>',
    MID = '<span class="st st-mid">Có bằng chứng gián tiếp</span>',
    HYP = '<span class="st st-hyp">Giả thuyết</span>';
  function moi(items) {
    return '<div class="callout new"><b>🆕 Từ mới trong bài</b><ul>' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
  }

  Chem.chapter({
    id: "hatcoban", icon: "✨", title: "Lớp 1 · Hạt cơ bản: quark, electron & các lực",
    desc: "Điểm xuất phát thật sự: những thứ nhỏ nhất mà con người biết – quark, electron, neutrino – các lực giữ chúng lại với nhau, phản vật chất, luật chơi lượng tử, Mô hình Chuẩn, và cả những giả thuyết chưa được chứng minh.",
    lessons: [
      /* ---------- 1 ---------- */
      {
        title: "Phóng to vào vật chất: hành trình từ nhỏ nhất đến lớn nhất", level: "NM", min: 8,
        tags: "thang kich thuoc luy thua 10 vat chat hat lo trinh 8 lop nho nhat lon nhat vu tru",
        lead: "Trước khi học bất cứ chất nào, hãy nhìn toàn cảnh: mọi thứ – từ hạt quark đến cả vũ trụ – xếp thành từng lớp, lớp lớn được ghép từ lớp nhỏ hơn.",
        body: `
${moi(["<b>Vật chất</b> (matter): mọi thứ có khối lượng – không khí, nước, cơ thể bạn, các vì sao.", "<b>Hạt</b> (particle): một mẩu cực nhỏ của vật chất hay năng lượng.", "<b>Luỹ thừa của 10</b> (power of ten): cách viết gọn số rất lớn hoặc rất nhỏ, ví dụ 10³ = 1 000."])}
<h2>1. Cắt mãi một hạt muối thì sao?</h2>
<p>Hãy tưởng tượng bạn cầm một hạt muối và cắt đôi, rồi cắt đôi nữa, cứ thế mãi. Có lúc nào phải dừng lại không? Khoảng năm 400 trước Công nguyên, nhà triết học Hy Lạp Democritus cho rằng có: sẽ đến một mẩu nhỏ nhất không cắt được nữa, ông gọi là <i>atomos</i> – “không thể chia cắt”.</p>
<p>Hơn 2 000 năm sau, khoa học cho thấy ông đúng một nửa. Vật chất đúng là được ghép từ những mẩu cực nhỏ, nhưng thứ ta gọi là “nguyên tử” vẫn còn chia được: bên trong có <b>hạt nhân</b> và <b>electron</b>; hạt nhân lại gồm proton và neutron; proton và neutron lại gồm các <b>quark</b>. Đến quark và electron thì – theo mọi thí nghiệm đến nay – không chia nhỏ hơn được nữa.</p>
<div class="callout key"><b>Ý tưởng cốt lõi của cả lộ trình</b>Thế giới được xây như một bộ đồ chơi lắp ghép nhiều tầng: mảnh nhỏ ghép thành mảnh lớn hơn, cứ thế lên tới hành tinh, ngôi sao, thiên hà. Ta sẽ đi <b>từ mảnh nhỏ nhất ra lớn dần</b>.</div>
<h2>2. Cách viết số rất nhỏ và rất lớn</h2>
<p>Các kích thước ta sắp gặp chênh nhau khủng khiếp, nên nhà khoa học viết bằng <b>luỹ thừa của 10</b>: số mũ cho biết nhân 10 bao nhiêu lần (mũ dương) hay chia 10 bao nhiêu lần (mũ âm).</p>
<table><tr><th>Cách viết</th><th>Nghĩa là</th><th>Đọc</th></tr>
<tr><td>10³</td><td>1 000</td><td>một nghìn</td></tr>
<tr><td>10⁰</td><td>1</td><td>một</td></tr>
<tr><td>10⁻³</td><td>0,001</td><td>một phần nghìn</td></tr>
<tr><td>10⁻¹⁰</td><td>0,000 000 000 1</td><td>một phần mười tỉ</td></tr></table>
<p>Mỗi nấc số mũ là <b>gấp 10 lần</b>. Từ 10⁻¹⁰ m (một nguyên tử) lên 10⁰ m (một con người) là 10 nấc, tức gấp 10 tỉ lần.</p>
<h2>3. Thang kích thước của mọi thứ</h2>
${w("zoom", { at: 0 }, "Bắt đầu từ cỡ một con người. Kéo sang trái để chui vào bên trong vật chất, kéo sang phải để ra ngoài vũ trụ.")}
<table><tr><th>Vật</th><th>Kích thước cỡ</th></tr>
<tr><td>Quark, electron</td><td>chưa đo được; nếu có thì &lt; 10⁻¹⁸ m</td></tr>
<tr><td>Proton</td><td>≈ 10⁻¹⁵ m</td></tr>
<tr><td>Hạt nhân nguyên tử</td><td>10⁻¹⁵ – 10⁻¹⁴ m</td></tr>
<tr><td>Nguyên tử</td><td>≈ 10⁻¹⁰ m</td></tr>
<tr><td>Virus</td><td>≈ 10⁻⁷ m</td></tr>
<tr><td>Tế bào máu</td><td>≈ 10⁻⁵ m</td></tr>
<tr><td>Con người</td><td>≈ 10⁰ m (1–2 m)</td></tr>
<tr><td>Trái Đất</td><td>≈ 10⁷ m</td></tr>
<tr><td>Dải Ngân Hà</td><td>≈ 10²¹ m</td></tr>
<tr><td>Vũ trụ quan sát được</td><td>≈ 9×10²⁶ m</td></tr></table>
<div class="callout fun"><b>Nguyên tử phần lớn là khoảng trống</b>Nếu phóng một nguyên tử to bằng sân vận động, hạt nhân của nó chỉ như một hạt đậu giữa sân, còn electron là những hạt bụi mờ ở tận khán đài. Vậy mà gần như toàn bộ khối lượng nằm trong “hạt đậu” đó.</div>
<h2>4. Tám lớp của lộ trình</h2>
${w("roadmap", { at: 1 })}
<p>Mỗi lớp được ghép từ lớp trước nó. Phần lớn hoá học xảy ra ở lớp 3–5 (nguyên tử, phân tử, chất), nhưng muốn hiểu <i>vì sao</i> nguyên tử cư xử như vậy, ta bắt đầu từ lớp 1 – những hạt nhỏ nhất và các lực giữa chúng.</p>
<h2>5. Đã biết, đang nghi, hay chỉ là giả thuyết?</h2>
<p>Khoa học trung thực về giới hạn của mình. Trong lộ trình này, mỗi ý tưởng lớn được gắn nhãn:</p>
<ul>
<li>${OK} đã đo đạc, thí nghiệm lặp lại nhiều lần ở nhiều nơi.</li>
<li>${MID} thấy rõ tác động của nó, nhưng chưa bắt được trực tiếp hoặc chưa biết nó là gì.</li>
<li>${HYP} một ý tưởng hợp lí, có thể đúng, nhưng <b>chưa có bằng chứng thực nghiệm</b>.</li>
</ul>
<p>Ngay ý “nguyên tử không thể chia cắt” cũng từng được tin suốt nhiều thế kỉ rồi bị lật đổ. Vì vậy hãy luôn hỏi: <i>“Điều này đã được kiểm chứng chưa?”</i></p>`,
        key: ["Vật chất được ghép thành từng lớp: quark, electron → proton, neutron → hạt nhân → nguyên tử → phân tử → chất → sự sống → Trái Đất → vũ trụ.", "Luỹ thừa của 10: mỗi nấc số mũ là gấp 10 lần; 10⁻³ = 0,001; 10³ = 1 000.", "Từ thứ nhỏ nhất đo được đến cả vũ trụ quan sát được chênh nhau khoảng 45 nấc (10⁻¹⁸ → 10²⁷ m).", "Mỗi ý tưởng được gắn nhãn: đã xác nhận – có bằng chứng gián tiếp – giả thuyết."],
        quiz: [
          { q: "10⁻³ bằng bao nhiêu?", o: ["1 000", "0,001", "−1 000", "0,3"], a: 1, e: "Số mũ âm nghĩa là chia cho 10 ba lần: 1 : 10 : 10 : 10 = 0,001." },
          { q: "Nguyên tử cỡ 10⁻¹⁰ m, hạt nhân cỡ 10⁻¹⁵ m. Nguyên tử lớn gấp khoảng bao nhiêu lần hạt nhân?", o: ["10 lần", "1 000 lần", "100 000 lần", "10 tỉ lần"], a: 2, e: "Chênh nhau 5 nấc số mũ (−10 so với −15), tức 10⁵ = 100 000 lần – như sân vận động so với hạt đậu." },
          { q: "Electron và quark đã được đo kích thước chính xác.", tf: false, e: "Chưa. Mọi thí nghiệm đến nay đều thấy chúng như những “điểm”; nếu có kích thước thì nhỏ hơn khoảng 10⁻¹⁸ m." },
          { q: "Thứ tự nào đi từ <b>nhỏ đến lớn</b>?", o: ["nguyên tử → quark → tế bào", "quark → nguyên tử → tế bào", "tế bào → quark → nguyên tử", "quark → tế bào → nguyên tử"], a: 1, e: "Quark (&lt; 10⁻¹⁸ m) nằm trong proton, proton trong hạt nhân, hạt nhân trong nguyên tử (10⁻¹⁰ m), rất nhiều nguyên tử tạo nên tế bào (10⁻⁵ m)." },
          { q: "Nhãn <b>“Giả thuyết”</b> trong lộ trình này nghĩa là gì?", o: ["Đã được đo đạc nhiều lần", "Một ý tưởng hợp lí nhưng chưa có bằng chứng thực nghiệm", "Một điều chắc chắn sai", "Chuyện chỉ có trong phim"], a: 1, e: "Giả thuyết có thể đúng, nhưng cho tới khi có thí nghiệm xác nhận thì nó vẫn chỉ là giả thuyết." }
        ]
      },
      /* ---------- 2 ---------- */
      {
        title: "Khối lượng, điện tích & năng lượng – ba “nhãn” của mỗi hạt", level: "NM", min: 9,
        tags: "hat co ban khoi luong dien tich nang luong electronvolt eV MeV E=mc2 Einstein",
        lead: "Mỗi hạt giống như có một tấm thẻ căn cước. Ba dòng quan trọng nhất trên thẻ: nặng bao nhiêu, mang điện thế nào, chứa bao nhiêu năng lượng.",
        body: `
${moi(["<b>Hạt cơ bản</b> (elementary particle): hạt không được ghép từ thứ gì nhỏ hơn – theo hiểu biết hiện nay.", "<b>Khối lượng</b> (mass): lượng vật chất, cho biết vật “khó đẩy” đến đâu.", "<b>Điện tích</b> (electric charge): tính chất làm các hạt hút hoặc đẩy nhau; có hai loại, dương (+) và âm (−).", "<b>Electronvolt – eV</b>: đơn vị năng lượng rất nhỏ, hợp với thế giới hạt."])}
<h2>1. Hạt cơ bản và hạt ghép</h2>
<p>Hãy so với chữ viết: <b>chữ cái</b> là đơn vị nhỏ nhất, ghép thành <b>từ</b>, từ ghép thành <b>câu</b>. Trong thế giới vật chất:</p>
<ul>
<li><b>Hạt cơ bản</b> giống chữ cái: electron, quark, photon… Chưa ai tách được chúng ra thành gì nhỏ hơn.</li>
<li><b>Hạt ghép</b> giống từ: proton được ghép từ 3 quark, nguyên tử được ghép từ hạt nhân và electron.</li>
</ul>
<p>Chữ “cơ bản” luôn đi kèm “theo hiểu biết hiện nay” – nếu mai kia thí nghiệm thấy quark có cấu trúc bên trong, danh sách sẽ thay đổi. (Ý tưởng này có tên và đang là ${HYP} – bài 11.)</p>
<h2>2. Khối lượng: nặng bao nhiêu?</h2>
<p>Khối lượng cho biết một vật chứa bao nhiêu vật chất và khó làm nó chuyển động đến đâu: đẩy chiếc xe tải khó hơn đẩy chiếc xe đạp. Hạt thì nhẹ đến mức khó hình dung:</p>
<table><tr><th>Hạt</th><th>Khối lượng</th></tr>
<tr><td>Electron</td><td>0,000 000 000 000 000 000 000 000 000 000 911 kg = 9,11×10⁻³¹ kg</td></tr>
<tr><td>Proton</td><td>1,673×10⁻²⁷ kg – nặng gấp khoảng <b>1 836 lần</b> electron</td></tr></table>
<h2>3. Điện tích: hút hay đẩy?</h2>
<p>Có hai loại điện tích. Quy luật đơn giản nhất mà cũng quan trọng nhất của hoá học:</p>
<div class="callout key"><b>Trái dấu thì hút, cùng dấu thì đẩy</b>Electron (−) bị hạt nhân (+) hút – đó là lí do nguyên tử tồn tại. Hai electron (−, −) đẩy nhau – đó là lí do các electron trong nguyên tử “giãn” ra thành nhiều lớp.</div>
<p>Điện tích đến theo từng “phần” bằng nhau, gọi là <b>điện tích nguyên tố</b> e = 1,602×10⁻¹⁹ coulomb. Ta đếm theo phần đó: electron <b>−1</b>, proton <b>+1</b>, neutron <b>0</b>. Riêng quark mang điện tích lẻ: +⅔ hoặc −⅓ – nhưng chúng luôn kết hợp sao cho tổng là số nguyên (bài 4).</p>
<p><b>Bảo toàn điện tích</b> ${OK}: trong mọi quá trình từng được quan sát, tổng điện tích trước và sau luôn bằng nhau.</p>
${w("atom", { Z: 1, build: false }, "Nguyên tử hydrogen – đơn giản nhất: 1 proton (+1) ở giữa, 1 electron (−1) bên ngoài, tổng điện tích bằng 0.")}
<h2>4. Năng lượng và E = mc²</h2>
<p><b>Năng lượng</b> là khả năng gây ra thay đổi: làm vật chuyển động, nóng lên, phát sáng, phản ứng. Năm 1905, Albert Einstein phát hiện điều kì lạ: <b>khối lượng cũng là một dạng năng lượng</b>, cực kì cô đặc:</p>
<p class="eq">E = m·c²</p>
<p>trong đó c = 3×10⁸ m/s là tốc độ ánh sáng. Vì c² khổng lồ, một chút khối lượng tương đương một lượng năng lượng rất lớn ${OK} (năng lượng hạt nhân và Mặt Trời là bằng chứng).</p>
<p>Vì vậy nhà vật lí hạt thường ghi khối lượng bằng đơn vị năng lượng. <b>1 eV</b> là năng lượng một electron nhận được khi đi qua hiệu điện thế 1 volt (= 1,602×10⁻¹⁹ J).</p>
<table><tr><th>Đơn vị</th><th>Bằng</th><th>Ví dụ</th></tr>
<tr><td>keV</td><td>1 000 eV</td><td>tia X trong bệnh viện: vài chục keV</td></tr>
<tr><td>MeV</td><td>1 000 000 eV</td><td>khối lượng electron: 0,511 MeV</td></tr>
<tr><td>GeV</td><td>1 000 000 000 eV</td><td>khối lượng proton: 0,938 GeV ≈ 1 GeV</td></tr></table>
<h2>5. Vì sao hoá học là “thế giới của vài eV”?</h2>
<table><tr><th>Quá trình</th><th>Năng lượng cỡ</th></tr>
<tr><td>Một photon ánh sáng nhìn thấy</td><td>2 – 3 eV</td></tr>
<tr><td>Bẻ gãy một liên kết C–H</td><td>≈ 4,3 eV</td></tr>
<tr><td>Bứt electron khỏi nguyên tử hydrogen</td><td>13,6 eV</td></tr>
<tr><td>Giữ một proton hay neutron trong hạt nhân</td><td>≈ 8 000 000 eV (8 MeV)</td></tr></table>
<p>Phản ứng hoá học chỉ trao đổi vài eV – nhỏ hơn cả triệu lần mức cần để động tới hạt nhân. Vì thế đốt cháy, hoà tan, nấu nướng… chỉ sắp xếp lại electron, <b>không bao giờ biến nguyên tố này thành nguyên tố khác</b>. Đó cũng là lí do năng lượng hạt nhân lớn hơn năng lượng hoá học cả triệu lần.</p>`,
        key: ["Hạt cơ bản không được ghép từ gì nhỏ hơn (theo hiểu biết hiện nay); proton là hạt ghép.", "Electron −1, proton +1, neutron 0; trái dấu hút, cùng dấu đẩy; điện tích luôn được bảo toàn.", "Proton nặng gấp ≈ 1 836 lần electron.", "E = mc²: khối lượng là năng lượng cô đặc; khối lượng hạt hay ghi bằng MeV, GeV.", "Hoá học trao đổi vài eV; hạt nhân cần hàng triệu eV."],
        quiz: [
          { q: "Hạt nào dưới đây <b>không phải</b> hạt cơ bản?", o: ["Electron", "Quark up", "Proton", "Photon"], a: 2, e: "Proton được ghép từ 3 quark (uud) nên là hạt ghép." },
          { q: "Proton nặng gấp khoảng bao nhiêu lần electron? (số nguyên)", num: 1836, tol: 0.01, e: "1,673×10⁻²⁷ kg : 9,11×10⁻³¹ kg ≈ 1 836." },
          { q: "Hai hạt cùng mang điện tích âm sẽ hút nhau.", tf: false, e: "Cùng dấu thì đẩy nhau; trái dấu mới hút nhau." },
          { q: "1 MeV bằng:", o: ["1 000 eV", "1 000 000 eV", "0,001 eV", "10⁹ eV"], a: 1, e: "Tiền tố mega (M) = một triệu = 10⁶." },
          { q: "Bẻ một liên kết C–H cần khoảng 4 eV, còn tác động lên hạt nhân cần hàng triệu eV. Vì vậy:", o: ["Hạt nhân không có năng lượng", "Phản ứng hoá học không làm biến đổi hạt nhân, không đổi nguyên tố này thành nguyên tố khác", "Hạt nhân không mang điện", "Electron nặng hơn hạt nhân"], a: 1, e: "Năng lượng của phản ứng hoá học nhỏ hơn cả triệu lần mức cần cho phản ứng hạt nhân, nên nó chỉ sắp xếp lại electron." }
        ]
      },
      /* ---------- 3 ---------- */
      {
        title: "Electron & họ lepton", level: "NM", min: 9,
        tags: "electron lepton neutrino muon tau Thomson 1897 dao dong neutrino",
        lead: "Hạt cơ bản đầu tiên con người tìm ra cũng là nhân vật chính của hoá học: electron. Nó có năm người anh em, gộp lại thành họ lepton.",
        body: `
${moi(["<b>Electron</b>: hạt cơ bản mang điện −1, rất nhẹ, bao quanh hạt nhân.", "<b>Lepton</b>: họ gồm 6 hạt cơ bản “nhẹ”, không chịu lực mạnh; electron là thành viên nổi tiếng nhất.", "<b>Neutrino</b>: lepton không mang điện, nhẹ gần như bằng 0, xuyên qua hầu hết mọi thứ."])}
<h2>1. Hạt cơ bản đầu tiên</h2>
<p>Năm 1897, nhà vật lí Anh J. J. Thomson cho dòng điện chạy trong một ống thuỷ tinh gần như không có không khí. Ông thấy một chùm tia bị nam châm và điện trường bẻ cong – nghĩa là nó gồm những hạt mang điện âm, nhẹ hơn nguyên tử hydrogen cả nghìn lần. Đó là <b>electron</b> ${OK}, hạt cơ bản đầu tiên được phát hiện.</p>
<h2>2. Thẻ căn cước của electron</h2>
<table><tr><th>Thuộc tính</th><th>Giá trị</th></tr>
<tr><td>Khối lượng</td><td>9,11×10⁻³¹ kg = 0,511 MeV (≈ 1/1 836 proton)</td></tr>
<tr><td>Điện tích</td><td>−1</td></tr>
<tr><td>Kích thước</td><td>chưa đo được – mọi thí nghiệm đều thấy nó như một điểm</td></tr>
<tr><td>Tuổi thọ</td><td>chưa từng thấy phân rã; thí nghiệm cho thấy nếu có thì phải lâu hơn 10²⁸ năm</td></tr></table>
<p>Một điều kì diệu: <b>mọi electron trong vũ trụ giống hệt nhau</b>. Không có electron “cũ” hay “mới”, “to” hay “nhỏ”.</p>
<div class="callout key"><b>Vì sao hoá học xoay quanh electron?</b>Liên kết hoá học là electron được <i>dùng chung</i> hoặc <i>chuyển</i> từ nguyên tử này sang nguyên tử khác. Dòng điện là dòng electron chuyển động. Màu sắc, ánh sáng phát ra khi đốt pháo hoa – đều do electron nhảy giữa các mức năng lượng. Nói gọn: hoá học là khoa học về cách electron ở lớp ngoài cùng của nguyên tử cư xử.</div>
<h2>3. Họ lepton: sáu thành viên</h2>
<p>“Lepton” lấy từ tiếng Hy Lạp <i>leptos</i> – “nhẹ, mảnh”. Họ này gồm 3 hạt mang điện −1 và 3 neutrino không mang điện:</p>
<table><tr><th>Hạt</th><th>Nặng gấp electron</th><th>Sống được</th><th>Phát hiện</th></tr>
<tr><td>electron e</td><td>1</td><td>bền</td><td>1897</td></tr>
<tr><td>muon μ</td><td>≈ 207</td><td>2,2 phần triệu giây</td><td>1936</td></tr>
<tr><td>tau τ</td><td>≈ 3 500</td><td>3×10⁻¹³ giây</td><td>1975</td></tr>
<tr><td>3 loại neutrino ν</td><td>nhỏ hơn ít nhất nửa triệu lần</td><td>bền</td><td>1956, 1962, 2000</td></tr></table>
<p>Muon và tau giống electron như “anh em béo hơn”: cùng điện tích nhưng nặng hơn nhiều, rồi nhanh chóng phân rã. Muon sinh ra liên tục khi tia vũ trụ đập vào khí quyển; cứ khoảng mỗi giây lại có một muon xuyên qua bàn tay bạn.</p>
${w("particles", { focus: "l", sel: "e" }, "Bấm vào từng lepton (màu xanh lá) để xem thẻ căn cước.")}
<h2>4. Neutrino – “hạt ma”</h2>
<p>Năm 1930, Wolfgang Pauli thấy trong phân rã phóng xạ beta hình như có năng lượng bị “mất”. Ông đề xuất một hạt không mang điện, gần như không khối lượng, mang phần năng lượng đó đi – và tự than rằng mình đã đề xuất một hạt mà có lẽ không ai phát hiện nổi. Mãi 26 năm sau (1956), người ta mới bắt được neutrino cạnh một lò phản ứng hạt nhân ${OK}.</p>
<ul>
<li>Mỗi giây có khoảng <b>65 tỉ neutrino</b> từ Mặt Trời xuyên qua mỗi cm² cơ thể bạn – và gần như tất cả đi xuyên qua cả Trái Đất mà không chạm vào gì.</li>
<li>Neutrino có thể “đổi loại” khi bay (dao động neutrino). Điều này chỉ xảy ra được nếu chúng có khối lượng – phát hiện được giải Nobel năm 2015 ${OK}.</li>
<li>Khối lượng chính xác là bao nhiêu, và neutrino có phải phản hạt của chính nó không – <b>chưa ai biết</b> (bài 11).</li>
</ul>`,
        key: ["Electron (Thomson, 1897): điện tích −1, 0,511 MeV, như một điểm, bền vững; mọi electron giống hệt nhau.", "Hoá học là chuyện của electron lớp ngoài: dùng chung hay chuyển electron tạo liên kết.", "Họ lepton có 6 hạt: electron, muon, tau (−1) và 3 neutrino (0).", "Neutrino gần như không tương tác; có khối lượng rất nhỏ (dao động neutrino, Nobel 2015)."],
        quiz: [
          { q: "Ai phát hiện electron, năm nào?", o: ["Rutherford, 1911", "J. J. Thomson, 1897", "Einstein, 1905", "Bohr, 1913"], a: 1, e: "Thomson đo được tỉ số điện tích/khối lượng của “tia âm cực” năm 1897." },
          { q: "Họ lepton có bao nhiêu hạt (không tính phản hạt)?", o: ["3", "4", "6", "12"], a: 2, e: "Ba hạt mang điện (electron, muon, tau) và ba neutrino tương ứng." },
          { q: "Neutrino không mang điện và hầu như đi xuyên qua mọi vật.", tf: true, e: "Đúng: hàng chục tỉ neutrino từ Mặt Trời đi qua mỗi cm² cơ thể bạn mỗi giây mà bạn không hề hay biết." },
          { q: "Muon giống electron ở điểm nào?", o: ["Cùng khối lượng", "Cùng điện tích −1", "Cùng bền vững mãi mãi", "Đều được ghép từ quark"], a: 1, e: "Muon mang điện −1 như electron nhưng nặng gấp ~207 lần và chỉ sống khoảng 2,2 phần triệu giây." },
          { q: "Liên kết hoá học chủ yếu là chuyện của hạt nào?", o: ["Neutrino", "Electron", "Muon", "Neutron"], a: 1, e: "Liên kết hoá học hình thành khi electron lớp ngoài được dùng chung hoặc chuyển giữa các nguyên tử." }
        ]
      },
      /* ---------- 4 ---------- */
      {
        title: "Quark: bên trong proton và neutron", level: "NM", min: 10,
        tags: "quark proton neutron hadron up down uud udd Gell-Mann baryon meson pentaquark",
        lead: "Proton và neutron từng được coi là “viên gạch cuối cùng”. Rồi người ta nhìn kĩ hơn – và thấy bên trong mỗi hạt có ba hạt nhỏ hơn nữa.",
        body: `
${moi(["<b>Proton</b>: hạt mang điện +1 trong hạt nhân nguyên tử.", "<b>Neutron</b>: hạt không mang điện trong hạt nhân, nặng gần bằng proton.", "<b>Quark</b>: hạt cơ bản ghép nên proton và neutron; mang điện tích lẻ (+⅔ hoặc −⅓).", "<b>Hadron</b>: tên chung cho mọi hạt được ghép từ quark."])}
<h2>1. Proton và neutron</h2>
<p>Các cộng sự của Ernest Rutherford bắn những hạt nhỏ (hạt alpha) vào lá vàng mỏng và thấy hiếm hoi có hạt bật ngược trở lại – như bắn đạn vào tờ giấy mà đạn dội lại. Năm 1911, Rutherford kết luận: nguyên tử có một <b>hạt nhân</b> rất nhỏ, rất nặng ở giữa ${OK}. Sau đó người ta tìm ra hai loại hạt trong hạt nhân: <b>proton</b> (+1) và <b>neutron</b> (0, phát hiện năm 1932).</p>
<h2>2. Nhìn sâu hơn nữa</h2>
<p>Năm 1964, Murray Gell-Mann và George Zweig (độc lập với nhau) đề xuất: proton và neutron được ghép từ ba hạt nhỏ hơn. Gell-Mann đặt tên là <b>quark</b>, mượn từ một câu thơ vui trong tiểu thuyết của James Joyce. Năm 1968, ở trung tâm gia tốc SLAC (Mỹ), người ta bắn electron năng lượng cao vào proton và thấy chúng dội lại từ những “điểm” cứng bên trong – y như thí nghiệm của Rutherford, nhưng sâu hơn một tầng ${OK}.</p>
<h2>3. Công thức của proton và neutron</h2>
<p>Vật chất thường chỉ cần hai loại quark: <b>up</b> (u, điện tích +⅔) và <b>down</b> (d, điện tích −⅓).</p>
<table><tr><th>Hạt</th><th>Công thức</th><th>Cộng điện tích</th></tr>
<tr><td>Proton</td><td>u u d</td><td>(+⅔) + (+⅔) + (−⅓) = <b>+1</b></td></tr>
<tr><td>Neutron</td><td>u d d</td><td>(+⅔) + (−⅓) + (−⅓) = <b>0</b></td></tr></table>
${w("hadron", { mode: "b", q: ["u", "u", "d"] }, "Đổi từng quark để tự lắp ra proton, neutron và các hạt khác. Xem điện tích được cộng thế nào.")}
<h2>4. Sáu loại quark</h2>
<p>Ngoài u và d còn bốn loại nặng hơn. Chúng chỉ xuất hiện trong va chạm năng lượng cao (máy gia tốc, tia vũ trụ) và phân rã rất nhanh:</p>
<table><tr><th>Quark</th><th>Điện tích</th><th>Khối lượng cỡ</th><th>Thấy năm</th></tr>
<tr><td>up (u)</td><td>+⅔</td><td>2,2 MeV</td><td>1968</td></tr>
<tr><td>down (d)</td><td>−⅓</td><td>4,7 MeV</td><td>1968</td></tr>
<tr><td>strange (s)</td><td>−⅓</td><td>93 MeV</td><td>1968*</td></tr>
<tr><td>charm (c)</td><td>+⅔</td><td>1,27 GeV</td><td>1974</td></tr>
<tr><td>bottom (b)</td><td>−⅓</td><td>4,18 GeV</td><td>1977</td></tr>
<tr><td>top (t)</td><td>+⅔</td><td>173 GeV – nặng gần bằng cả một nguyên tử vàng!</td><td>1995</td></tr></table>
<p class="hint">* Các hạt “lạ” chứa quark s được thấy từ năm 1947, trước khi có ý tưởng quark.</p>
<h2>5. Hadron: gia đình hạt ghép từ quark</h2>
<ul>
<li><b>Baryon</b>: 3 quark – ví dụ proton, neutron.</li>
<li><b>Meson</b>: 1 quark + 1 phản quark (bài 8) – ví dụ pion, kaon.</li>
<li>Hạt “lạ thường” 4 quark (tetraquark) và 5 quark (pentaquark) cũng đã được quan sát ${OK} (pentaquark tại CERN, 2015).</li>
</ul>
<p>Đến nay con người đã ghi nhận hàng trăm loại hadron. Hầu hết chỉ sống một phần rất nhỏ của giây; chỉ proton là bền (neutron bền khi ở trong hạt nhân).</p>
<div class="callout fun"><b>Câu đố để dành cho bài 6</b>Cộng khối lượng 3 quark trong proton: 2,2 + 2,2 + 4,7 ≈ 9 MeV. Nhưng proton nặng 938 MeV! Quark chỉ chiếm khoảng <b>1%</b>. Vậy 99% còn lại ở đâu ra?</div>`,
        key: ["Rutherford (1911) tìm ra hạt nhân; hạt nhân gồm proton (+1) và neutron (0).", "Proton = uud, neutron = udd; quark up +⅔, quark down −⅓.", "Có 6 loại quark: up, down, strange, charm, bottom, top; vật chất thường chỉ cần u và d.", "Hadron = hạt ghép từ quark: baryon (3 quark), meson (quark + phản quark).", "Khối lượng 3 quark chỉ chiếm ≈ 1% khối lượng proton."],
        quiz: [
          { q: "Proton gồm những quark nào?", o: ["u u u", "u u d", "u d d", "d d d"], a: 1, e: "uud: (+⅔) + (+⅔) + (−⅓) = +1." },
          { q: "Tổ hợp <b>u d d</b> có điện tích bao nhiêu?", o: ["+1", "0", "−1", "+⅔"], a: 1, e: "(+⅔) + (−⅓) + (−⅓) = 0 – đó là neutron." },
          { q: "Tổ hợp <b>u u u</b> có điện tích bao nhiêu?", o: ["+1", "+2", "+3", "0"], a: 1, e: "3 × (+⅔) = +2. Hạt này có thật, tên là Δ⁺⁺, nhưng chỉ sống khoảng 6×10⁻²⁴ giây." },
          { q: "Vật chất thường quanh ta chỉ cần hai loại quark: up và down.", tf: true, e: "Đúng. Mọi proton và neutron trong nguyên tử quanh ta đều chỉ gồm quark u và d." },
          { q: "Khối lượng của 3 quark cộng lại chiếm khoảng bao nhiêu khối lượng proton?", o: ["≈ 1%", "≈ 33%", "≈ 99%", "Đúng 100%"], a: 0, e: "≈ 9 MeV trên 938 MeV, tức chỉ khoảng 1%. Phần còn lại là năng lượng – bài 6 sẽ giải thích." }
        ]
      },
      /* ---------- 5 ---------- */
      {
        title: "Bốn lực cơ bản & hạt truyền lực", level: "NM", min: 9,
        tags: "luc co ban hap dan dien tu luc manh luc yeu photon gluon boson W Z graviton",
        lead: "Mọi cú đẩy, cú kéo bạn từng biết – từ lực ma sát đến sức nặng của chính bạn – rốt cuộc đều quy về chỉ bốn lực.",
        body: `
${moi(["<b>Lực cơ bản</b> (fundamental force): bốn kiểu tương tác gốc của tự nhiên.", "<b>Lực điện từ</b> (electromagnetic force), <b>lực mạnh</b> (strong force), <b>lực yếu</b> (weak force), <b>lực hấp dẫn</b> (gravitational force).", "<b>Hạt truyền lực</b> (force carrier): hạt “mang” lực từ hạt này sang hạt kia."])}
<h2>1. Chỉ có bốn lực</h2>
<p>Lực ma sát, lực căng sợi dây, lực cơ bắp, lực giữ hai nguyên tử trong một phân tử… nghe thì nhiều, nhưng nhìn tới tận cùng chúng chỉ là biểu hiện của <b>bốn lực cơ bản</b> ${OK}.</p>
${w("forces", { sel: "e" }, "Bấm vào từng lực để xem nó do hạt nào truyền, tác dụng xa đến đâu và làm gì.")}
<table><tr><th>Lực</th><th>Hạt truyền</th><th>Làm gì</th></tr>
<tr><td>Mạnh</td><td>gluon</td><td>dán quark thành proton, neutron; giữ hạt nhân</td></tr>
<tr><td>Điện từ</td><td>photon</td><td>giữ electron quanh hạt nhân, tạo mọi liên kết hoá học, ánh sáng, điện</td></tr>
<tr><td>Yếu</td><td>W⁺, W⁻, Z</td><td>đổi loại quark: phân rã beta, giúp Mặt Trời cháy sáng</td></tr>
<tr><td>Hấp dẫn</td><td>graviton? ${HYP}</td><td>giữ bạn trên mặt đất, giữ hành tinh quanh Mặt Trời</td></tr></table>
<h2>2. Lực được “truyền” bằng hạt</h2>
<p>Vật lí hiện đại mô tả lực như sự <b>trao đổi hạt</b>: hai electron đẩy nhau vì chúng trao đổi photon. Hình dung hai người đứng trên ván trượt ném qua lại một quả bóng nặng – mỗi lần ném và bắt, cả hai bị đẩy lùi ra xa. (Hình ảnh này chỉ giúp hình dung lực đẩy; lực hút thì khó vẽ hơn, nhưng toán học mô tả cả hai rất chính xác.)</p>
<p>Photon, gluon, W và Z đều đã được phát hiện ${OK} (W và Z tại CERN năm 1983). Riêng <b>graviton</b> – hạt truyền lực hấp dẫn – mới chỉ là ${HYP}.</p>
<h2>3. Lực của hoá học</h2>
<div class="callout key"><b>Hoá học = lực điện từ</b>Từ liên kết trong phân tử nước, muối tan trong nước, đến cảm giác “cứng” khi bạn đặt tay lên mặt bàn (electron ở tay đẩy electron ở bàn) – tất cả là lực điện từ. Ba lực kia hầu như đứng ngoài các phản ứng hoá học.</div>
<h2>4. Hấp dẫn yếu khủng khiếp – vậy sao nó giữ được cả hành tinh?</h2>
<p>Giữa hai proton, lực đẩy điện mạnh hơn lực hút hấp dẫn khoảng <b>10³⁶ lần</b> (một con số có 37 chữ số!). Thế nhưng ở quy mô hành tinh, hấp dẫn lại thống trị. Vì sao?</p>
<ul>
<li>Điện tích có <b>hai dấu</b>: vật lớn có số dương và âm gần bằng nhau nên chúng triệt tiêu, gần như trung hoà.</li>
<li>Khối lượng chỉ có <b>một dấu</b>: hấp dẫn luôn hút và cộng dồn. Cả Trái Đất cùng kéo bạn xuống.</li>
</ul>
<h2>5. Các lực có phải là một?</h2>
<p>Thập niên 1960–70, lực điện từ và lực yếu được chứng minh là hai mặt của cùng một <b>lực điện – yếu</b> ở năng lượng rất cao ${OK} (giải Nobel 1979). Liệu cả bốn lực có hợp nhất thành một hay không vẫn là câu hỏi mở ${HYP} – bài 11.</p>`,
        key: ["Bốn lực cơ bản: mạnh, điện từ, yếu, hấp dẫn.", "Lực được truyền bằng hạt: gluon (mạnh), photon (điện từ), W và Z (yếu); graviton (hấp dẫn) mới là giả thuyết.", "Mọi liên kết và phản ứng hoá học là lực điện từ.", "Giữa hai proton, lực điện mạnh hơn hấp dẫn ≈ 10³⁶ lần; hấp dẫn thắng ở quy mô lớn vì khối lượng chỉ cộng dồn.", "Điện từ và yếu đã được hợp nhất thành lực điện – yếu."],
        quiz: [
          { q: "Liên kết hoá học là kết quả của lực nào?", o: ["Hấp dẫn", "Điện từ", "Lực mạnh", "Lực yếu"], a: 1, e: "Liên kết hoá học là lực hút – đẩy điện giữa electron và hạt nhân của các nguyên tử." },
          { q: "Hạt truyền lực điện từ là:", o: ["Gluon", "Photon", "Boson W", "Graviton"], a: 1, e: "Photon – cũng chính là hạt ánh sáng." },
          { q: "Graviton đã được phát hiện tại CERN.", tf: false, e: "Chưa ai phát hiện graviton; nó vẫn là giả thuyết. Sóng hấp dẫn thì đã đo được (2015), nhưng đó là sóng, chưa phải từng hạt graviton." },
          { q: "Lực nào đổi proton thành neutron trong lòng Mặt Trời, mở đường cho hydrogen biến thành helium?", o: ["Hấp dẫn", "Lực yếu", "Điện từ", "Không lực nào"], a: 1, e: "Lực yếu có thể đổi loại quark (u ↔ d), nhờ đó proton đổi thành neutron. Hấp dẫn nén khí, lực mạnh dán các hạt lại, nhưng bước đổi loại là của lực yếu." },
          { q: "Vì sao hấp dẫn – lực yếu nhất – lại thống trị ở quy mô hành tinh, thiên hà?", o: ["Vì nó chỉ tác dụng ở khoảng cách ngắn", "Vì điện tích dương và âm triệt tiêu nhau, còn khối lượng chỉ cộng dồn", "Vì photon không bay tới đó được", "Vì lực điện bằng 0 ở xa"], a: 1, e: "Vật lớn gần như trung hoà điện, nhưng khối lượng thì không bao giờ triệt tiêu – hấp dẫn của mọi hạt cộng dồn lại." }
        ]
      },
      /* ---------- 6 ---------- */
      {
        title: "Lực mạnh & gluon: vì sao không bao giờ thấy một quark đứng riêng", level: "NM", min: 9,
        tags: "luc manh gluon tich mau giam ham confinement tu do tiem can plasma quark gluon khoi luong proton",
        lead: "Quark bị nhốt vĩnh viễn: càng kéo ra xa, sợi “keo” giữa chúng càng căng. Và chính năng lượng của sợi keo đó làm nên gần hết khối lượng của bạn.",
        body: `
${moi(["<b>Gluon</b>: hạt truyền lực mạnh – “keo” dán quark (tiếng Anh <i>glue</i> = keo).", "<b>Tích màu</b> (colour charge): “điện tích” của lực mạnh, có 3 loại đặt tên đỏ, lục, lam.", "<b>Sự giam hãm</b> (confinement): quark không bao giờ thoát ra đứng riêng một mình."])}
<h2>1. Tích màu – một cách gọi tên</h2>
<p>Lực điện tác dụng lên điện tích. Lực mạnh tác dụng lên một loại “điện tích” khác, gọi là <b>tích màu</b>. Nó có ba loại, các nhà vật lí đặt tên vui là <b>đỏ, lục, lam</b> – <i>hoàn toàn không phải màu thật</i>, chỉ là tên gọi.</p>
<div class="callout key"><b>Luật “phải trắng”</b>Giống như ánh sáng đỏ + lục + lam trộn lại thành trắng, một hạt tự do phải “trắng” (trung hoà màu): hoặc 3 quark đủ ba màu (baryon), hoặc một màu với phản màu của nó (meson).</div>
<p>Vì sao lại nghĩ ra “màu”? Hạt Δ⁺⁺ gồm 3 quark u giống hệt nhau – điều mà luật lượng tử cấm (bài 9) nếu chúng không khác nhau ở một điểm nào đó. “Màu” chính là điểm khác đó, và sau này được thí nghiệm xác nhận ${OK}.</p>
${w("hadron", { mode: "b", q: ["u", "u", "d"] }, "Quan sát: màu của các quark liên tục đổi chỗ (gluon mang màu đi lại giữa chúng), nhưng tổng luôn là “trắng”.")}
<h2>2. Gluon – keo tự dính vào keo</h2>
<p>Photon không mang điện, nên các photon không hút nhau. Gluon thì khác: <b>bản thân gluon cũng mang màu</b>, nên gluon hút cả gluon. Có 8 loại gluon. Gluon được thấy lần đầu năm 1979 tại DESY (Đức) ${OK}.</p>
<h2>3. Sự giam hãm: sợi dây chun không thể đứt</h2>
<p>Lực điện yếu đi khi hai hạt ra xa nhau. Lực giữa hai quark thì ngược lại: <b>như sợi dây chun</b> – càng kéo xa, càng căng, cỡ hơn mười tấn lực. Nếu bạn dùng năng lượng thật lớn để giật một quark ra, năng lượng tích trong “sợi dây” sẽ biến thành một cặp quark – phản quark mới (E = mc²). Kết quả: không thu được quark lẻ, mà thu được thêm hadron mới.</p>
<ul>
<li>Thực nghiệm: chưa từng thấy quark tự do, dù đã tìm rất kĩ ${OK}.</li>
<li>Chứng minh bằng toán học rằng điều này <i>bắt buộc</i> xảy ra: <b>chưa ai làm được</b>. Đây là một trong bảy “Bài toán Thiên niên kỉ”, treo giải 1 triệu đô la.</li>
</ul>
<p>Điều kì lạ thứ hai: khi quark ở <b>rất gần</b> nhau, lực giữa chúng lại yếu, chúng gần như tự do (tự do tiệm cận, giải Nobel 2004) ${OK}.</p>
<h2>4. Lời giải câu đố: 99% khối lượng ở đâu ra?</h2>
<p>Ba quark của proton chỉ nặng khoảng 9 MeV, proton nặng 938 MeV. Phần còn lại là <b>năng lượng</b>: năng lượng chuyển động của quark và năng lượng của trường gluon bị nhốt bên trong. Theo E = mc², năng lượng bị nhốt đó <i>chính là</i> khối lượng ${OK} (các tính toán siêu máy tính tái tạo được khối lượng proton).</p>
<div class="callout fun"><b>Bạn nặng vì… năng lượng</b>Khoảng 99% khối lượng cơ thể bạn nằm ở proton và neutron, và gần như toàn bộ khối lượng đó là năng lượng của lực mạnh bị “đóng băng” bên trong chúng – không phải khối lượng của các quark.</div>
<h2>5. Khi proton tan chảy</h2>
<p>Ở nhiệt độ trên khoảng <b>hai nghìn tỉ độ</b>, proton và neutron “tan” thành một món súp quark và gluon tự do, gọi là plasma quark – gluon. Các máy gia tốc ở Mỹ và CERN đã tạo ra nó bằng cách đập các hạt nhân nặng vào nhau ${OK}. Vũ trụ ở trạng thái này trong vài phần triệu giây đầu tiên sau Vụ Nổ Lớn (lớp 8).</p>`,
        key: ["Lực mạnh tác dụng lên tích màu (đỏ, lục, lam – chỉ là tên gọi); hạt tự do luôn trung hoà màu.", "Gluon truyền lực mạnh và tự mang màu; có 8 loại gluon.", "Sự giam hãm: không bao giờ thấy quark lẻ; kéo mạnh chỉ sinh thêm cặp quark – phản quark. Chứng minh toán học vẫn chưa có.", "≈ 99% khối lượng proton là năng lượng của quark và gluon bên trong (E = mc²).", "Trên ~2×10¹² K, hadron tan thành plasma quark – gluon."],
        quiz: [
          { q: "“Tích màu” của quark là gì?", o: ["Màu sắc thật mà mắt nhìn thấy", "Một loại “điện tích” của lực mạnh, đặt tên theo màu cho dễ nhớ", "Nhiệt độ của quark", "Khối lượng của quark"], a: 1, e: "Đỏ – lục – lam chỉ là tên gọi ba loại tích màu, chẳng liên quan gì tới màu sắc mắt thấy." },
          { q: "Kéo hai quark ra xa, lực giữa chúng yếu dần giống như lực giữa hai nam châm.", tf: false, e: "Ngược lại: lực giữa hai quark không yếu đi khi kéo xa – như dây chun càng kéo càng căng." },
          { q: "Dùng năng lượng rất lớn để giật một quark ra khỏi proton thì:", o: ["Quark bay ra một mình", "Năng lượng tạo ra cặp quark – phản quark mới, kết quả là các hadron mới", "Proton biến thành electron", "Không có gì xảy ra"], a: 1, e: "Năng lượng trong “sợi dây” gluon biến thành khối lượng của cặp quark – phản quark mới (E = mc²), nên không bao giờ thu được quark lẻ." },
          { q: "Khoảng 99% khối lượng proton đến từ đâu?", o: ["Khối lượng của 3 quark", "Năng lượng chuyển động của quark và năng lượng gluon bên trong", "Electron nằm trong proton", "Trường Higgs trực tiếp"], a: 1, e: "Ba quark chỉ ~9 MeV trên 938 MeV; phần còn lại là năng lượng bị nhốt, hiện ra dưới dạng khối lượng." },
          { q: "Một hadron tự do luôn có tổng “màu” là:", o: ["Đỏ", "Trắng (trung hoà màu)", "Lam", "Bất kì"], a: 1, e: "Đỏ + lục + lam, hoặc màu + phản màu, đều cho “trắng” – điều kiện để một hạt tồn tại tự do." }
        ]
      },
      /* ---------- 7 ---------- */
      {
        title: "Trường Higgs: khối lượng đến từ đâu?", level: "NM", min: 8,
        tags: "truong higgs boson higgs khoi luong CERN LHC 2012 125 GeV truong luong tu",
        lead: "Năm 2012, cả thế giới vật lí vỡ oà khi CERN công bố tìm thấy boson Higgs. Hạt này cho biết vì sao electron và quark có khối lượng – và vì sao nguyên tử có thể tồn tại.",
        body: `
${moi(["<b>Trường</b> (field): một thứ có giá trị ở mọi điểm trong không gian, như nhiệt độ trên bản đồ thời tiết.", "<b>Trường Higgs</b> (Higgs field): trường lấp đầy toàn vũ trụ, cho các hạt cơ bản khối lượng.", "<b>Boson Higgs</b> (Higgs boson): “gợn sóng” của trường Higgs – bằng chứng trường đó có thật."])}
<h2>1. Trường là gì?</h2>
<p>Rắc mạt sắt quanh một thanh nam châm, bạn sẽ thấy chúng xếp thành những đường cong – đó là dấu vết của <b>từ trường</b>, thứ có mặt ở mọi điểm quanh nam châm dù mắt không thấy. Vật lí hiện đại cho rằng <b>mỗi loại hạt là một “gợn sóng” của một trường</b> trải khắp vũ trụ: electron là gợn sóng của trường electron, photon là gợn sóng của trường điện từ ${OK} (lí thuyết này cho những dự đoán chính xác nhất trong khoa học).</p>
<h2>2. Trường Higgs</h2>
<p>Năm 1964, Peter Higgs và một số nhà vật lí khác đề xuất: có một trường đặc biệt lấp đầy toàn bộ không gian. Hạt nào “tương tác” với trường này thì có khối lượng; tương tác càng mạnh thì càng nặng.</p>
<ul>
<li>Quark top tương tác mạnh nhất → nặng nhất.</li>
<li>Electron tương tác yếu → nhẹ.</li>
<li>Photon và gluon không tương tác → không có khối lượng, bay với tốc độ ánh sáng.</li>
</ul>
<p class="hint">Hình ảnh hay dùng: đi qua một bữa tiệc đông người – người nổi tiếng bị vây quanh nên khó di chuyển (nặng), người lạ đi lại dễ dàng (nhẹ). Đây chỉ là hình ảnh; trường Higgs không phải lực ma sát và không làm hạt chậm dần.</p>
<h2>3. Ngày 4/7/2012</h2>
<p>Nếu trường Higgs có thật, thì “gõ” đủ mạnh vào nó sẽ tạo ra một gợn sóng – một hạt. Để làm điều đó, CERN xây máy gia tốc LHC: một vòng ống dài 27 km dưới lòng đất gần Genève, cho proton đâm nhau ở tốc độ gần bằng ánh sáng. Ngày 4/7/2012, hai nhóm thí nghiệm ATLAS và CMS cùng công bố: tìm thấy một hạt mới nặng khoảng <b>125 GeV</b> – boson Higgs ${OK}. Năm 2013, Peter Higgs và François Englert nhận giải Nobel.</p>
${w("particles", { sel: "H" }, "Boson Higgs (màu vàng) – mảnh ghép cuối cùng của Mô hình Chuẩn được tìm thấy.")}
<p class="hint">Báo chí hay gọi đây là “hạt của Chúa” – thật ra là tên một cuốn sách phổ biến khoa học; hầu hết các nhà vật lí không thích cách gọi này.</p>
<h2>4. Hai nguồn gốc của khối lượng</h2>
<table><tr><th>Khối lượng của…</th><th>Đến từ</th></tr>
<tr><td>electron, quark và các hạt cơ bản khác</td><td>trường Higgs</td></tr>
<tr><td>proton, neutron (≈ 99% khối lượng mọi vật quanh ta)</td><td>năng lượng lực mạnh bên trong (bài 6)</td></tr></table>
<p>Vậy trong cơ thể bạn, trường Higgs trực tiếp “tạo ra” chỉ khoảng 1% khối lượng. Nhưng 1% đó sống còn:</p>
<div class="callout key"><b>Không có Higgs thì không có hoá học</b>Kích thước nguyên tử phụ thuộc vào khối lượng electron: electron càng nặng, nguyên tử càng nhỏ. Nếu electron không có khối lượng, nó không thể bị giữ lại quanh hạt nhân – sẽ không có nguyên tử, không có liên kết, không có chúng ta. Bằng chứng thú vị ${OK}: thay electron bằng muon (nặng gấp 207 lần), người ta tạo được “nguyên tử muon” nhỏ hơn khoảng 200 lần.</div>
<h2>5. Còn bỏ ngỏ</h2>
<ul>
<li>Vì sao mỗi hạt lại có đúng khối lượng như vậy? Mô hình Chuẩn không dự đoán được, phải đo.</li>
<li>Boson Higgs là hạt cơ bản hay được ghép từ gì nhỏ hơn? Các phép đo đến nay khớp với “cơ bản”, nhưng chưa thể loại trừ hoàn toàn.</li>
</ul>`,
        key: ["Mỗi loại hạt là gợn sóng của một trường lấp đầy không gian.", "Hạt tương tác với trường Higgs thì có khối lượng; photon, gluon không tương tác nên không có khối lượng.", "Boson Higgs (≈ 125 GeV) được tìm thấy tại LHC, CERN ngày 4/7/2012.", "Higgs cho khối lượng hạt cơ bản; còn ≈ 99% khối lượng vật chất thường là năng lượng lực mạnh trong proton, neutron.", "Electron có khối lượng thì nguyên tử mới tồn tại được."],
        quiz: [
          { q: "Boson Higgs được công bố tìm thấy năm nào, ở đâu?", o: ["1964, Mỹ", "2012, CERN", "1983, CERN", "1995, Fermilab"], a: 1, e: "Ngày 4/7/2012, tại máy gia tốc LHC của CERN (thí nghiệm ATLAS và CMS)." },
          { q: "Photon không tương tác với trường Higgs nên không có khối lượng.", tf: true, e: "Đúng – vì vậy photon luôn bay với tốc độ ánh sáng." },
          { q: "Phần lớn khối lượng cơ thể bạn đến từ:", o: ["Trường Higgs trực tiếp", "Năng lượng lực mạnh bên trong proton và neutron", "Electron", "Neutrino"], a: 1, e: "Higgs chỉ trực tiếp cho khoảng 1%; ≈ 99% là năng lượng của quark và gluon bị nhốt trong proton, neutron." },
          { q: "Nếu electron nặng gấp đôi, nguyên tử sẽ:", o: ["To gấp đôi", "Nhỏ lại còn khoảng một nửa", "Không thay đổi", "Biến thành hạt nhân"], a: 1, e: "Kích thước nguyên tử tỉ lệ nghịch với khối lượng electron, nên nguyên tử nhỏ lại khoảng một nửa – và mọi tính chất hoá học sẽ thay đổi." },
          { q: "Trong vật lí hiện đại, một hạt như electron được hiểu là:", o: ["Một viên bi cứng tí hon", "Một “gợn sóng” của trường tương ứng lấp đầy không gian", "Một lỗ trống trong không gian", "Một nguyên tử rất nhỏ"], a: 1, e: "Mỗi loại hạt là kích thích (gợn sóng) của một trường; electron là gợn sóng của trường electron." }
        ]
      },
      /* ---------- 8 ---------- */
      {
        title: "Phản vật chất", level: "NM", min: 8,
        tags: "phan vat chat phan hat positron huy cap Dirac Anderson PET bat doi xung vat chat",
        lead: "Mỗi loại hạt đều có một “cặp song sinh ngược dấu”. Khi hai anh em gặp nhau, cả hai biến mất trong một chớp sáng.",
        body: `
${moi(["<b>Phản hạt</b> (antiparticle): hạt cùng khối lượng nhưng ngược dấu điện tích (và các loại “tích” khác).", "<b>Phản vật chất</b> (antimatter): vật chất làm từ phản hạt.", "<b>Positron</b>: phản hạt của electron, điện tích +1.", "<b>Huỷ cặp</b> (annihilation): hạt gặp phản hạt, cả hai biến thành năng lượng."])}
<h2>1. Dự đoán từ một phương trình</h2>
<p>Năm 1928, Paul Dirac viết một phương trình mô tả electron. Phương trình có “thừa” một nghiệm: một hạt giống hệt electron nhưng mang điện dương. Năm 1932, Carl Anderson chụp được vết của đúng hạt đó trong tia vũ trụ – <b>positron</b> ${OK}. Lần đầu tiên con người tìm thấy một hạt nhờ toán học dẫn đường.</p>
<table><tr><th>Hạt</th><th>Phản hạt</th><th>Điện tích phản hạt</th></tr>
<tr><td>electron e⁻</td><td>positron e⁺</td><td>+1</td></tr>
<tr><td>proton p</td><td>phản proton p̄ (1955)</td><td>−1</td></tr>
<tr><td>neutron n</td><td>phản neutron n̄ (1956)</td><td>0 (gồm các phản quark)</td></tr>
<tr><td>quark u</td><td>phản quark ū</td><td>−⅔</td></tr></table>
<p>Một số hạt là phản hạt của chính mình: photon, boson Z, boson Higgs. Neutrino có như vậy không? Chưa biết (bài 11).</p>
<p>Năm 1995, CERN tạo được những nguyên tử <b>phản hydrogen</b> đầu tiên (một phản proton + một positron); năm 2023, thí nghiệm ALPHA-g cho thấy phản hydrogen <b>rơi xuống</b> giống vật chất thường ${OK}.</p>
<h2>2. Huỷ cặp: E = mc² trọn vẹn</h2>
${w("annihil", {}, "Bấm “Cho gặp nhau” để xem electron và positron biến thành hai photon.")}
<p>Khi electron gặp positron, cả hai biến mất, <b>toàn bộ</b> khối lượng chuyển thành năng lượng: thường là hai photon, mỗi photon 511 keV, bay ngược chiều nhau. Điện tích trước: (−1) + (+1) = 0; sau: 0 + 0 = 0 – vẫn bảo toàn.</p>
<p>Quá trình ngược lại cũng xảy ra: một photon đủ năng lượng (≥ 1,022 MeV) đi gần hạt nhân có thể <b>biến thành</b> một cặp electron + positron. Năng lượng thành vật chất ${OK}.</p>
<h2>3. Phản vật chất ở quanh ta</h2>
<ul>
<li><b>Bệnh viện</b>: chụp PET (positron emission tomography) tiêm cho bệnh nhân một loại đường có gắn fluorine-18 – chất phát ra positron. Positron huỷ cặp với electron trong cơ thể, máy bắt hai photon 511 keV và dựng hình những vùng tế bào hoạt động mạnh (như khối u).</li>
<li><b>Quả chuối</b>: chứa một lượng nhỏ potassium-40 phóng xạ, thỉnh thoảng (rất hiếm) phát ra một positron.</li>
<li><b>Giông bão</b>: kính thiên văn không gian đã ghi nhận positron sinh ra trong các cơn giông ${OK}.</li>
</ul>
<h2>4. Mạnh đến đâu?</h2>
<p>Huỷ 1 g phản vật chất với 1 g vật chất: E = mc² = 0,002 kg × (3×10⁸ m/s)² = <b>1,8×10¹⁴ J</b> – khoảng 3 lần năng lượng quả bom nguyên tử ở Hiroshima. Nhưng đừng lo: mọi phản vật chất CERN tạo ra từ trước tới nay cộng lại chỉ đủ thắp sáng một bóng đèn trong vài phút. Tạo ra nó tốn năng lượng hơn rất nhiều so với năng lượng thu lại.</p>
<h2>5. Bí ẩn lớn: phản vật chất đi đâu hết?</h2>
<p>Theo hiểu biết hiện nay, Vụ Nổ Lớn lẽ ra tạo ra vật chất và phản vật chất bằng nhau – rồi chúng huỷ nhau hết, để lại một vũ trụ chỉ có ánh sáng. Nhưng vũ trụ lại đầy vật chất: cứ khoảng một tỉ cặp thì dư ra một hạt vật chất, và phần dư đó làm nên mọi ngôi sao, hành tinh và chúng ta.</p>
<p>Người ta đã thấy vật chất và phản vật chất cư xử hơi khác nhau ${OK} (từ năm 1964), nhưng mức khác biệt đo được <b>quá nhỏ</b> để giải thích. Nguyên nhân thật sự vẫn là câu hỏi mở ${HYP}.</p>`,
        key: ["Mỗi hạt có phản hạt cùng khối lượng, ngược dấu điện tích; positron (e⁺) là phản electron (Dirac dự đoán 1928, Anderson tìm thấy 1932).", "Huỷ cặp: e⁻ + e⁺ → 2 photon × 511 keV; ngược lại, năng lượng có thể tạo cặp hạt – phản hạt.", "Ứng dụng: chụp PET dùng positron từ fluorine-18.", "1 g + 1 g phản vật chất → 1,8×10¹⁴ J.", "Vì sao vũ trụ chỉ còn vật chất là câu hỏi chưa có lời giải."],
        quiz: [
          { q: "Positron là:", o: ["Phản hạt của proton", "Phản hạt của electron, điện tích +1", "Một loại quark", "Một photon"], a: 1, e: "Positron giống electron về mọi mặt trừ điện tích: +1 thay vì −1." },
          { q: "Electron và positron đứng yên gặp nhau thường tạo ra:", o: ["Một nguyên tử hydrogen", "Hai photon, mỗi photon 511 keV", "Một proton", "Không gì cả – năng lượng biến mất"], a: 1, e: "Khối lượng 2 × 0,511 MeV chuyển hết thành năng lượng của hai photon bay ngược chiều nhau." },
          { q: "Huỷ cặp 1 g phản vật chất với 1 g vật chất: E = mc² với m = 0,002 kg, c = 3×10⁸ m/s. E bằng bao nhiêu (đơn vị 10¹⁴ J)?", num: 1.8, tol: 0.03, unit: "×10¹⁴ J", e: "E = 0,002 × (3×10⁸)² = 0,002 × 9×10¹⁶ = 1,8×10¹⁴ J." },
          { q: "Phản proton mang điện tích âm.", tf: true, e: "Đúng: proton +1 nên phản proton −1." },
          { q: "Câu hỏi nào về phản vật chất hiện <b>chưa có lời giải</b>?", o: ["Positron có tồn tại không", "Vì sao vũ trụ hầu như chỉ còn vật chất mà không còn phản vật chất", "Phản vật chất có khối lượng không", "Chụp PET có dùng positron không"], a: 1, e: "Các ý kia đã được thí nghiệm trả lời; còn sự bất đối xứng vật chất – phản vật chất vẫn là một bí ẩn lớn." }
        ]
      },
      /* ---------- 9 ---------- */
      {
        title: "Luật chơi lượng tử: sóng, hạt & spin", level: "NM", min: 10,
        tags: "luong tu luong tinh song hat spin fermion boson nguyen li Pauli bat dinh Heisenberg laser",
        lead: "Ở thế giới hạt, luật chơi khác hẳn thế giới hằng ngày: năng lượng đến từng gói, hạt cư xử như sóng, và có hai “tính cách” hạt hoàn toàn trái ngược.",
        body: `
${moi(["<b>Lượng tử</b> (quantum): “gói” nhỏ nhất không chia được của một đại lượng, như năng lượng.", "<b>Lưỡng tính sóng – hạt</b> (wave–particle duality): hạt vừa cư xử như hạt, vừa như sóng.", "<b>Spin</b>: một tính chất bẩm sinh của hạt, làm nó giống một nam châm tí hon.", "<b>Fermion</b> và <b>boson</b>: hai nhóm hạt có “tính cách” trái ngược."])}
<h2>1. Năng lượng đến từng gói</h2>
<p>Năm 1900, Max Planck phát hiện năng lượng ánh sáng không chảy liên tục mà đến theo từng <b>gói</b>, gọi là <b>lượng tử</b>; năm 1905 Einstein cho rằng mỗi gói là một hạt – photon. Giống như đi cầu thang chứ không phải đi dốc: bạn đứng ở bậc 1 hoặc bậc 2, không đứng “bậc 1,5” được. Electron trong nguyên tử cũng chỉ có những mức năng lượng nhất định ${OK} – vì vậy mỗi nguyên tố phát ra ánh sáng với những màu riêng, như “vân tay”.</p>
<h2>2. Hạt mà như sóng</h2>
<p>Bắn từng electron một qua hai khe hẹp: mỗi electron để lại một chấm trên màn như một hạt, nhưng sau hàng nghìn electron, các chấm xếp thành những vạch sáng – tối xen kẽ, đúng hình ảnh của sóng giao thoa ${OK} (thí nghiệm năm 1989). Electron, photon, thậm chí cả phân tử lớn đều có <b>lưỡng tính sóng – hạt</b>. Kính hiển vi electron tận dụng chính tính chất sóng này để nhìn thấy từng nguyên tử.</p>
<h2>3. Đám mây xác suất</h2>
<p>Vì là sóng, electron trong nguyên tử không chạy trên quỹ đạo như hành tinh. Ta chỉ biết <b>xác suất</b> tìm thấy nó ở đâu – một “đám mây” gọi là orbital. Heisenberg còn chỉ ra: không thể biết cùng lúc thật chính xác cả vị trí lẫn vận tốc của một hạt (nguyên lí bất định) – đây là bản chất của tự nhiên, không phải do máy đo kém ${OK}.</p>
${w("orbital", { orb: "1s" }, "Đám mây xác suất của electron trong nguyên tử hydrogen. Mỗi chấm là một nơi có thể tìm thấy electron.")}
<h2>4. Spin – nam châm bẩm sinh</h2>
<p>Mỗi hạt có một tính chất gọi là <b>spin</b>, làm nó cư xử như một nam châm tí hon. Tên gọi gợi ý “tự quay”, nhưng hạt không thật sự là quả bóng đang xoay – spin là tính chất bẩm sinh, như điện tích. Electron có spin ½: đo theo hướng nào cũng chỉ thấy một trong hai giá trị, “lên” hoặc “xuống” ${OK} (thí nghiệm Stern–Gerlach, 1922). Máy chụp cộng hưởng từ (MRI) trong bệnh viện hoạt động nhờ spin của proton trong cơ thể.</p>
<h2>5. Hai tính cách: fermion và boson</h2>
<table><tr><th></th><th>Fermion</th><th>Boson</th></tr>
<tr><td>Spin</td><td>½, 3/2… (lẻ một nửa)</td><td>0, 1, 2… (số nguyên)</td></tr>
<tr><td>Ví dụ</td><td>quark, electron, neutrino (hạt vật chất)</td><td>photon, gluon, W, Z, Higgs (hạt truyền lực)</td></tr>
<tr><td>Tính cách</td><td><b>“Khó gần”</b>: hai fermion giống nhau không được ở cùng một trạng thái</td><td><b>“Thích tụ tập”</b>: vô số boson có thể cùng một trạng thái</td></tr>
<tr><td>Hệ quả</td><td>electron xếp thành từng lớp → bảng tuần hoàn; vật chất không bị “sụp” vào nhau</td><td>tia laser (vô số photon giống hệt nhau), siêu dẫn</td></tr></table>
<div class="callout key"><b>Nguyên lí Pauli – nền móng của hoá học</b>Năm 1925 Wolfgang Pauli phát biểu: hai electron trong một nguyên tử không thể giống nhau hoàn toàn. Mỗi “chỗ” (orbital) chỉ chứa tối đa 2 electron với spin ngược nhau. Không có nguyên lí này, mọi electron sẽ dồn xuống mức thấp nhất, mọi nguyên tố sẽ gần giống nhau – sẽ không có hoá học.</div>`,
        key: ["Lượng tử: năng lượng đến theo từng gói; electron trong nguyên tử chỉ có những mức năng lượng nhất định.", "Lưỡng tính sóng – hạt: electron tạo vân giao thoa như sóng.", "Electron trong nguyên tử là đám mây xác suất (orbital); nguyên lí bất định Heisenberg.", "Spin: tính chất bẩm sinh như nam châm tí hon; electron có spin ½ (lên/xuống).", "Fermion (spin lẻ ½, hạt vật chất) tuân nguyên lí Pauli → lớp electron, bảng tuần hoàn; boson (spin nguyên, hạt truyền lực) có thể tụ cùng trạng thái → laser."],
        quiz: [
          { q: "“Lượng tử” nghĩa là:", o: ["Một lượng rất lớn", "“Gói” nhỏ nhất, không chia được, của một đại lượng như năng lượng", "Một loại quark", "Một đơn vị đo chiều dài"], a: 1, e: "Năng lượng (của ánh sáng, của electron trong nguyên tử…) đến theo từng gói – lượng tử." },
          { q: "Electron có thể tạo vân giao thoa giống như sóng.", tf: true, e: "Đúng – thí nghiệm hai khe với từng electron một cho ra vân giao thoa." },
          { q: "Electron và quark là fermion hay boson?", o: ["Fermion (spin ½)", "Boson (spin 1)", "Không thuộc nhóm nào", "Boson (spin 0)"], a: 0, e: "Mọi hạt vật chất (quark, lepton) đều là fermion spin ½." },
          { q: "Nguyên lí Pauli dẫn tới điều gì trong hoá học?", o: ["Electron xếp thành các lớp, tạo nên bảng tuần hoàn", "Mọi nguyên tử giống hệt nhau", "Proton phân rã", "Ánh sáng có màu"], a: 0, e: "Mỗi orbital chứa tối đa 2 electron nên electron phải xếp dần ra các lớp ngoài – nguồn gốc của tính tuần hoàn." },
          { q: "Tia laser hoạt động được vì photon là boson, nghĩa là:", o: ["Photon đẩy nhau", "Rất nhiều photon có thể cùng ở một trạng thái", "Photon mang điện tích", "Photon có khối lượng lớn"], a: 1, e: "Boson “thích tụ tập”: laser là vô số photon giống hệt nhau về màu, hướng và pha." }
        ]
      },
      /* ---------- 10 ---------- */
      {
        title: "Mô hình Chuẩn – “bảng tuần hoàn” của hạt cơ bản", level: "NM", min: 9,
        tags: "mo hinh chuan 17 hat the he fermion boson quark lepton du doan W Z top higgs",
        lead: "Mọi hạt cơ bản đã biết và ba trong bốn lực được gói gọn trong một lí thuyết duy nhất – lí thuyết khoa học được kiểm chứng chính xác nhất từ trước tới nay.",
        body: `
${moi(["<b>Mô hình Chuẩn</b> (Standard Model): lí thuyết mô tả mọi hạt cơ bản đã biết và ba lực (mạnh, yếu, điện từ).", "<b>Thế hệ hạt</b> (particle generation): mỗi “bản sao” nặng hơn của bộ hạt vật chất; có 3 thế hệ."])}
<h2>1. 17 hạt trên một tấm bảng</h2>
${w("particles", {}, "Mô hình Chuẩn: quark (tím), lepton (xanh lá), boson truyền lực (đỏ), boson Higgs (vàng). Ô nét đứt là graviton – chưa thuộc Mô hình Chuẩn và mới là giả thuyết.")}
<ul>
<li><b>12 fermion</b> (hạt vật chất): 6 quark + 6 lepton.</li>
<li><b>4 boson truyền lực</b>: gluon, photon, Z, W.</li>
<li><b>1 boson Higgs</b>.</li>
</ul>
<p class="hint">Nếu đếm cả phản hạt và ba “màu” của mỗi quark, ta được 61 hạt. Cách đếm phổ biến nhất là 17.</p>
<h2>2. Ba thế hệ</h2>
<p>Hạt vật chất xếp thành <b>3 cột</b> (thế hệ I, II, III). Mỗi cột sau là “bản sao nặng hơn” của cột trước: muon là electron nặng, quark c là quark u nặng…</p>
<ul>
<li>Mọi vật quanh ta chỉ cần <b>thế hệ I</b>: quark u, d và electron. Thế hệ II, III chỉ xuất hiện thoáng qua trong va chạm năng lượng cao.</li>
<li>Năm 1989, máy gia tốc LEP (CERN) đo được: có đúng <b>3</b> loại neutrino nhẹ ${OK} – rất khó có thế hệ thứ tư giống ba thế hệ này.</li>
<li><i>Vì sao</i> lại là 3? Chưa ai biết.</li>
</ul>
<h2>3. Những dự đoán thành công</h2>
<p>Giống như Mendeleev năm 1869 để trống ô cho những nguyên tố chưa ai biết rồi chúng được tìm thấy đúng như dự đoán, Mô hình Chuẩn đã “để trống ô” và lần lượt được lấp đầy ${OK}:</p>
<table><tr><th>Dự đoán</th><th>Tìm thấy</th></tr>
<tr><td>Boson W và Z</td><td>1983, CERN</td></tr>
<tr><td>Quark top</td><td>1995, Fermilab</td></tr>
<tr><td>Neutrino tau</td><td>2000, Fermilab</td></tr>
<tr><td>Boson Higgs</td><td>2012, CERN</td></tr></table>
<p>Đỉnh cao: lí thuyết tính ra độ “nam châm” của electron, khớp với thí nghiệm tới khoảng <b>một phần tỉ</b> – một trong những phép so sánh lí thuyết – thực nghiệm chính xác nhất của khoa học.</p>
<h2>4. Những gì Mô hình Chuẩn chưa giải thích</h2>
<ul>
<li><b>Lực hấp dẫn</b> – hoàn toàn nằm ngoài.</li>
<li><b>Vật chất tối</b> và <b>năng lượng tối</b> – chiếm khoảng 95% “nội dung” vũ trụ ${MID}.</li>
<li><b>Khối lượng neutrino</b> – phải bổ sung thêm vào lí thuyết.</li>
<li><b>Vì sao vật chất nhiều hơn phản vật chất</b>.</li>
<li><b>Vì sao các khối lượng lại có giá trị như vậy</b> – có gần 20 con số phải đo chứ không suy ra được.</li>
</ul>
<div class="callout key"><b>Rất đúng, nhưng chưa trọn vẹn</b>Mô hình Chuẩn chưa từng sai ở bất kì thí nghiệm nào trong phạm vi của nó, nhưng các nhà vật lí tin rằng nó là một phần của một bức tranh lớn hơn – bài tiếp theo là những ứng viên cho bức tranh ấy.</div>`,
        key: ["Mô hình Chuẩn: 17 hạt – 12 fermion (6 quark, 6 lepton), 4 boson truyền lực (gluon, photon, Z, W), 1 boson Higgs.", "3 thế hệ hạt vật chất; vật chất thường chỉ cần thế hệ I (u, d, electron).", "Dự đoán thành công W, Z, quark top, Higgs; khớp thí nghiệm cực kì chính xác.", "Chưa giải thích: hấp dẫn, vật chất tối, năng lượng tối, khối lượng neutrino, bất đối xứng vật chất – phản vật chất."],
        quiz: [
          { q: "Theo cách đếm thông thường, Mô hình Chuẩn có bao nhiêu hạt cơ bản?", num: 17, tol: 0, e: "6 quark + 6 lepton + 4 boson truyền lực + 1 boson Higgs = 17." },
          { q: "Vật chất thường quanh ta được làm từ những hạt cơ bản nào?", o: ["u, d, electron", "c, s, muon", "t, b, tau", "Chỉ photon"], a: 0, e: "Proton (uud), neutron (udd) và electron – toàn bộ thuộc thế hệ I." },
          { q: "Mô hình Chuẩn <b>chưa</b> mô tả lực nào?", o: ["Điện từ", "Lực mạnh", "Lực yếu", "Hấp dẫn"], a: 3, e: "Hấp dẫn nằm ngoài Mô hình Chuẩn; kết hợp hấp dẫn với lượng tử là bài toán lớn còn bỏ ngỏ." },
          { q: "Mô hình Chuẩn đã dự đoán boson Higgs và quark top trước khi chúng được tìm thấy.", tf: true, e: "Đúng – giống như Mendeleev để trống ô cho các nguyên tố chưa biết." },
          { q: "Có bao nhiêu thế hệ hạt vật chất?", o: ["1", "2", "3", "6"], a: 2, e: "Ba thế hệ; phép đo năm 1989 cho thấy chỉ có 3 loại neutrino nhẹ." }
        ]
      },
      /* ---------- 11 ---------- */
      {
        title: "Biên giới hiểu biết: giả thuyết & câu hỏi chưa có lời giải", level: "NM", min: 12,
        tags: "gia thuyet vat chat toi nang luong toi graviton sieu doi xung ly thuyet day do dai Planck phan ra proton don cuc tu preon axion WIMP Majorana",
        lead: "Đây là nơi bản đồ hết đường kẻ. Những ý tưởng dưới đây có thể làm nên cuộc cách mạng tiếp theo – hoặc bị loại bỏ. Mỗi ý tưởng đều được ghi rõ: đã biết đến đâu.",
        body: `
${moi(["<b>Vật chất tối</b> (dark matter): thứ có lực hấp dẫn nhưng không phát sáng; chưa biết là gì.", "<b>Siêu đối xứng</b> (supersymmetry): giả thuyết mỗi hạt có một “bạn đời” nặng hơn.", "<b>Lý thuyết dây</b> (string theory): giả thuyết mọi hạt là những sợi dây rung cực nhỏ.", "<b>Độ dài Planck</b> (Planck length): ≈ 1,6×10⁻³⁵ m – thang đo mà có lẽ không gian thôi “trơn”."])}
<p>Nhắc lại nhãn: ${OK} đã kiểm chứng · ${MID} thấy tác động nhưng chưa rõ bản chất · ${HYP} chưa có bằng chứng.</p>
<h2>1. Vật chất tối ${MID}</h2>
<p>Các thiên hà quay nhanh đến mức lẽ ra phải văng ra từng mảnh – trừ khi có thêm rất nhiều khối lượng không nhìn thấy giữ chúng lại. Ánh sáng từ thiên hà xa bị bẻ cong nhiều hơn mức vật chất nhìn thấy gây ra. Bức xạ còn sót lại từ Vụ Nổ Lớn cũng cần thêm khối lượng đó. Kết luận: có một dạng vật chất <b>không phát sáng, không hấp thụ ánh sáng</b>, nặng gấp khoảng 5 lần mọi nguyên tử cộng lại.</p>
<table><tr><th>“Nội dung” của vũ trụ</th><th>Tỉ lệ</th></tr>
<tr><td>Vật chất thường (mọi nguyên tử, mọi ngôi sao, chúng ta)</td><td>≈ 5%</td></tr>
<tr><td>Vật chất tối</td><td>≈ 27%</td></tr>
<tr><td>Năng lượng tối (làm vũ trụ giãn nở ngày càng nhanh – lớp 8)</td><td>≈ 68%</td></tr></table>
<p>Vật chất tối là gì? Các ứng viên đều là ${HYP}: <b>WIMP</b> (hạt nặng tương tác yếu), <b>axion</b> (hạt cực nhẹ), neutrino “trơ”, lỗ đen nguyên thuỷ… Các bể chứa hàng tấn xenon lỏng sâu dưới lòng đất đang chờ một hạt vật chất tối va vào – đến nay chưa thấy.</p>
<h2>2. Graviton & hấp dẫn lượng tử ${HYP}</h2>
<p>Ba lực kia có hạt truyền lực, nên có lẽ hấp dẫn cũng có: <b>graviton</b> (dự đoán spin 2, không khối lượng). Sóng hấp dẫn đã được đo năm 2015 ${OK} (giải Nobel 2017), nhưng bắt từng graviton riêng lẻ gần như là bất khả thi với công nghệ hiện nay. Chưa có lí thuyết nào kết hợp trọn vẹn hấp dẫn với lượng tử được thực nghiệm xác nhận.</p>
<h2>3. Lý thuyết dây ${HYP}</h2>
<p>Ý tưởng: ở tầng sâu nhất, mọi hạt không phải là điểm mà là những <b>sợi dây</b> cực nhỏ (cỡ độ dài Planck) đang rung; mỗi kiểu rung là một loại hạt, giống như một dây đàn cho nhiều nốt. Lí thuyết này tự nhiên chứa graviton, nhưng cần không gian có tới <b>10 chiều</b> (6 chiều cuộn lại quá nhỏ để thấy). Đến nay <b>chưa có thí nghiệm nào</b> kiểm tra được.</p>
<h2>4. Siêu đối xứng ${HYP}</h2>
<p>Mỗi fermion có một “bạn đời” boson và ngược lại (electron ↔ “selectron”…). Nếu đúng, nó giúp các lực hợp nhất đẹp hơn và có thể cung cấp vật chất tối. Máy LHC đã tìm rất kĩ nhưng <b>chưa thấy</b> hạt siêu đối xứng nào.</p>
<h2>5. Bảng tổng hợp các ý tưởng ở biên giới</h2>
<table><tr><th>Ý tưởng</th><th>Nói gì</th><th>Trạng thái</th></tr>
<tr><td>Thuyết thống nhất lớn</td><td>lực mạnh, yếu, điện từ là một lực ở năng lượng cực cao; dự đoán proton có thể phân rã</td><td>${HYP}</td></tr>
<tr><td>Phân rã proton</td><td>bể 50 000 tấn nước Super-Kamiokande (Nhật) chưa thấy proton nào phân rã: proton sống <b>&gt; 10³⁴ năm</b> (vũ trụ mới 1,4×10¹⁰ năm)</td><td>${HYP} (chưa thấy)</td></tr>
<tr><td>Đơn cực từ</td><td>nam châm chỉ có một cực Bắc hoặc Nam</td><td>${HYP} (chưa thấy)</td></tr>
<tr><td>Preon</td><td>quark và electron được ghép từ hạt nhỏ hơn nữa</td><td>${HYP} (không có dấu hiệu)</td></tr>
<tr><td>Neutrino Majorana</td><td>neutrino là phản hạt của chính nó</td><td>${HYP} (đang kiểm tra)</td></tr>
<tr><td>Khối lượng neutrino</td><td>neutrino có khối lượng, nhưng chưa biết chính xác bao nhiêu</td><td>${OK} có khối lượng · giá trị chưa biết</td></tr>
<tr><td>Bất đối xứng vật chất – phản vật chất</td><td>vũ trụ dư vật chất; nguyên nhân chưa rõ</td><td>${OK} hiện tượng · ${HYP} nguyên nhân</td></tr>
<tr><td>Chiều không gian phụ</td><td>không gian có thêm chiều cuộn nhỏ</td><td>${HYP}</td></tr>
<tr><td>Hấp dẫn lượng tử vòng</td><td>chính không gian được “dệt” từ những hạt nhỏ li ti</td><td>${HYP}</td></tr>
<tr><td>Tachyon</td><td>hạt nhanh hơn ánh sáng</td><td>${HYP} – đa số nhà vật lí cho là không tồn tại</td></tr>
<tr><td>Chân không không trống rỗng</td><td>chân không vẫn “sôi” những dao động lượng tử; đo được lực Casimir giữa hai tấm kim loại rất gần nhau</td><td>${OK}</td></tr>
<tr><td>Độ dài Planck là “độ dài nhỏ nhất”</td><td>dưới 1,6×10⁻³⁵ m khái niệm khoảng cách có thể mất nghĩa</td><td>${HYP}</td></tr></table>
${w("zoom", { at: -30 }, "Từ thứ nhỏ nhất đã đo (≈ 10⁻¹⁸ m) đến độ dài Planck (≈ 10⁻³⁵ m) còn 17 nấc số mũ chưa ai khám phá – vùng đất của giả thuyết.")}
<div class="callout key"><b>Cách đọc tin khoa học</b>Khi đọc “các nhà khoa học phát hiện…”, hãy hỏi: đã có thí nghiệm độc lập xác nhận chưa? Đó là đo đạc trực tiếp hay suy luận? Biên giới là nơi thú vị nhất, nhưng cũng là nơi dễ nhầm nhất.</div>`,
        key: ["Vật chất thường ≈ 5%, vật chất tối ≈ 27%, năng lượng tối ≈ 68% vũ trụ; vật chất tối có bằng chứng gián tiếp mạnh nhưng chưa biết là gì.", "Graviton, lý thuyết dây, siêu đối xứng, thống nhất lớn, đơn cực từ, preon: đều là giả thuyết, chưa có bằng chứng.", "Proton sống > 10³⁴ năm (chưa thấy phân rã).", "Sóng hấp dẫn, khối lượng neutrino, dao động chân không (lực Casimir): đã xác nhận.", "Vùng từ 10⁻¹⁸ m đến độ dài Planck 10⁻³⁵ m vẫn chưa được khám phá."],
        quiz: [
          { q: "Vật chất thường (mọi nguyên tử) chiếm khoảng bao nhiêu phần trăm “nội dung” vũ trụ?", o: ["≈ 5%", "≈ 27%", "≈ 68%", "≈ 100%"], a: 0, e: "Chỉ khoảng 5%; còn lại là vật chất tối (~27%) và năng lượng tối (~68%)." },
          { q: "Lý thuyết dây đã được thí nghiệm xác nhận.", tf: false, e: "Chưa – lý thuyết dây vẫn là giả thuyết, chưa có thí nghiệm nào kiểm tra được." },
          { q: "Bằng chứng nào cho thấy có vật chất tối?", o: ["Đã bắt được hạt vật chất tối trong phòng thí nghiệm", "Thiên hà quay nhanh hơn mức mà vật chất nhìn thấy được có thể giữ lại", "Nhìn thấy nó bằng kính hiển vi", "Vật chất tối phát sáng"], a: 1, e: "Bằng chứng là gián tiếp, qua lực hấp dẫn: thiên hà quay quá nhanh, ánh sáng bị bẻ cong quá nhiều." },
          { q: "Thí nghiệm Super-Kamiokande cho biết gì về thời gian sống của proton?", o: ["Ngắn hơn 1 giây", "Khoảng 15 phút", "Lớn hơn 10³⁴ năm – chưa thấy proton nào phân rã", "Đúng bằng tuổi vũ trụ"], a: 2, e: "Theo dõi khối nước khổng lồ nhiều năm mà không thấy proton phân rã, nên proton sống ít nhất 10³⁴ năm." },
          { q: "Điều nào dưới đây <b>đã được xác nhận</b> bằng thí nghiệm?", o: ["Graviton", "Sóng hấp dẫn", "Đơn cực từ", "Hạt siêu đối xứng"], a: 1, e: "Sóng hấp dẫn được LIGO đo năm 2015. Ba ý còn lại vẫn là giả thuyết." }
        ]
      },
      /* ---------- 12 ---------- */
      {
        title: "Tổng kết lớp 1: bản đồ khái niệm", level: "NM", min: 7,
        tags: "tong ket lop 1 ban do khai niem hat co ban on tap",
        lead: "Nhìn lại toàn bộ lớp 1 trên một trang, rồi bước lên lớp 2: quark và gluon kết lại thành proton, neutron và hạt nhân.",
        body: `
<h2>1. Câu chuyện lớp 1 trong 6 câu</h2>
<ol>
<li>Mọi vật chất đã biết được ghép từ <b>quark</b> và <b>lepton</b> (như electron) – những hạt chưa thấy có cấu trúc bên trong.</li>
<li>Chúng tác động lên nhau qua <b>bốn lực</b>; ba lực có hạt truyền (gluon, photon, W/Z), lực thứ tư (hấp dẫn) thì chưa rõ.</li>
<li><b>Lực mạnh</b> nhốt quark trong proton và neutron; năng lượng bị nhốt đó tạo nên gần hết khối lượng của mọi vật.</li>
<li><b>Trường Higgs</b> cho các hạt cơ bản khối lượng – nhờ đó electron mới bị giữ lại thành nguyên tử.</li>
<li>Mỗi hạt có <b>phản hạt</b>; gặp nhau thì huỷ thành năng lượng. Vì sao vũ trụ còn lại vật chất – chưa ai biết.</li>
<li>Luật chơi ở đây là <b>lượng tử</b>: năng lượng theo gói, hạt như sóng, và fermion “khó gần” – lí do electron xếp lớp, lí do có hoá học.</li>
</ol>
<h2>2. Bản đồ khái niệm</h2>
<table><tr><th>Khái niệm</th><th>Một câu</th><th>Trạng thái</th><th>Bài</th></tr>
<tr><td>Luỹ thừa của 10</td><td>mỗi nấc ×10</td><td>—</td><td>1</td></tr>
<tr><td>Hạt cơ bản</td><td>không ghép từ gì nhỏ hơn (đến nay)</td><td>${OK}</td><td>2</td></tr>
<tr><td>Điện tích, bảo toàn điện tích</td><td>trái dấu hút, cùng dấu đẩy</td><td>${OK}</td><td>2</td></tr>
<tr><td>E = mc², eV</td><td>khối lượng là năng lượng cô đặc</td><td>${OK}</td><td>2</td></tr>
<tr><td>Electron</td><td>−1, 0,511 MeV, hạt của hoá học</td><td>${OK}</td><td>3</td></tr>
<tr><td>Lepton, muon, tau, neutrino</td><td>6 hạt nhẹ, không chịu lực mạnh</td><td>${OK}</td><td>3</td></tr>
<tr><td>Quark (6 loại), proton = uud, neutron = udd</td><td>điện tích +⅔, −⅓</td><td>${OK}</td><td>4</td></tr>
<tr><td>Hadron: baryon, meson, tetra-/pentaquark</td><td>hạt ghép từ quark</td><td>${OK}</td><td>4</td></tr>
<tr><td>Bốn lực cơ bản, hạt truyền lực</td><td>mạnh, điện từ, yếu, hấp dẫn</td><td>${OK}</td><td>5</td></tr>
<tr><td>Graviton</td><td>hạt truyền hấp dẫn</td><td>${HYP}</td><td>5, 11</td></tr>
<tr><td>Gluon, tích màu, giam hãm</td><td>quark bị nhốt vĩnh viễn</td><td>${OK} (chưa có chứng minh toán học)</td><td>6</td></tr>
<tr><td>Plasma quark – gluon</td><td>“súp” quark ở hàng nghìn tỉ độ</td><td>${OK}</td><td>6</td></tr>
<tr><td>Trường, trường Higgs, boson Higgs</td><td>nguồn gốc khối lượng hạt cơ bản</td><td>${OK}</td><td>7</td></tr>
<tr><td>Phản hạt, positron, huỷ cặp</td><td>e⁻ + e⁺ → 2γ</td><td>${OK}</td><td>8</td></tr>
<tr><td>Lượng tử, sóng – hạt, bất định</td><td>luật chơi của thế giới hạt</td><td>${OK}</td><td>9</td></tr>
<tr><td>Spin, fermion, boson, nguyên lí Pauli</td><td>hai “tính cách” hạt</td><td>${OK}</td><td>9</td></tr>
<tr><td>Mô hình Chuẩn, 3 thế hệ</td><td>17 hạt, 3 lực</td><td>${OK}</td><td>10</td></tr>
<tr><td>Vật chất tối, năng lượng tối</td><td>95% vũ trụ chưa biết là gì</td><td>${MID}</td><td>11</td></tr>
<tr><td>Lý thuyết dây, siêu đối xứng, thống nhất lớn, preon, đơn cực từ</td><td>những bức tranh lớn hơn</td><td>${HYP}</td><td>11</td></tr></table>
<h2>3. Bước lên lớp 2</h2>
${w("roadmap", { at: 1 })}
<p>Câu hỏi mở màn lớp 2: hạt nhân chứa nhiều proton, mà proton đều mang điện dương và <b>đẩy nhau rất mạnh</b> ở khoảng cách gần như thế. Vậy cái gì giữ hạt nhân không nổ tung? Câu trả lời nằm ở phần “rò rỉ” của lực mạnh – cùng với đồng vị, năng lượng liên kết và phóng xạ.</p>
<p class="hint">Lớp 2 đang được soạn. Trong lúc chờ, bạn có thể xem chương “Nguyên tử” và “Hoá học hạt nhân” ở các phần sau.</p>`,
        key: ["Quark + lepton là viên gạch; bốn lực là chất keo; trường Higgs cho khối lượng; luật chơi là lượng tử.", "≈ 99% khối lượng vật chất thường là năng lượng lực mạnh trong proton và neutron.", "Phân biệt rõ: đã xác nhận (Mô hình Chuẩn) – bằng chứng gián tiếp (vật chất tối) – giả thuyết (graviton, dây, siêu đối xứng…).", "Lớp 2: vì sao proton dương không đẩy hạt nhân nổ tung?"],
        quiz: [
          { q: "Thứ tự nào đi từ <b>nhỏ đến lớn</b>?", o: ["quark → proton → hạt nhân → nguyên tử", "proton → quark → nguyên tử → hạt nhân", "nguyên tử → hạt nhân → proton → quark", "quark → nguyên tử → proton → hạt nhân"], a: 0, e: "Quark ghép thành proton, proton và neutron ghép thành hạt nhân, hạt nhân giữ electron thành nguyên tử." },
          { q: "Hạt nào mang điện −1 và quyết định tính chất hoá học?", o: ["Neutrino", "Electron", "Quark up", "Gluon"], a: 1, e: "Electron – liên kết hoá học là chuyện electron lớp ngoài." },
          { q: "Hạt truyền lực mạnh là:", o: ["Photon", "Gluon", "Boson W", "Boson Higgs"], a: 1, e: "Gluon “dán” các quark lại với nhau." },
          { q: "Mọi khối lượng trong cơ thể bạn đều do trường Higgs trực tiếp tạo ra.", tf: false, e: "Không: Higgs trực tiếp chỉ cho khoảng 1%; ≈ 99% là năng lượng lực mạnh bên trong proton và neutron." },
          { q: "Điều nào <b>vẫn là giả thuyết</b>?", o: ["Positron", "Boson Higgs", "Graviton", "Quark top"], a: 2, e: "Positron, Higgs và quark top đều đã được tìm thấy; graviton thì chưa." },
          { q: "Điện tích của tổ hợp uud bằng bao nhiêu (theo điện tích proton)?", num: 1, tol: 0, e: "(+⅔) + (+⅔) + (−⅓) = +1 – đó là proton." }
        ]
      }
    ]
  });
})();
