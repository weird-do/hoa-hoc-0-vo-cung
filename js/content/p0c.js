/* LỘ TRÌNH NHẬP MÔN · LỚP 2A (bài 1–11): proton, neutron & hạt nhân – những điều đã chứng minh.
 * Bài 12–21 nằm ở p0d.js; phần chưa chứng minh (2B) ở p0e.js. */
(function () {
  var Chem = window.Chem, w = Chem.w, f = Chem.f, ph = Chem.ph;
  var moi = Chem.newWords = function (items) {
    return '<div class="callout new"><b>🆕 Từ mới trong bài</b><ul>' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
  };

  Chem.chapter({
    id: "nhan", icon: "⚛️", title: "Lớp 2A · Proton, neutron & hạt nhân: những điều đã chứng minh",
    desc: "Từ quark lên hạt nhân: proton và neutron, lực giữ hạt nhân, năng lượng liên kết, mẫu giọt và mẫu vỏ, hình dạng, mọi kiểu phóng xạ, phản ứng, phân hạch, nhiệt hạch, nguồn gốc các nguyên tố, nguyên tố siêu nặng, bức xạ và ứng dụng. Phần chưa chứng minh nằm ngay bên dưới, ở lớp 2B.",
    lessons: [
      /* 1 */
      {
        title: "Từ quark lên nucleon: proton & neutron", level: "NM", min: 9, tags: "nucleon proton neutron quark ban kinh khoi luong gluon spin tuoi tho neutron",
        lead: "Ba quark cộng một biển gluon thành một proton hay một neutron. Từ hai viên gạch này, cả 118 nguyên tố được xây nên.",
        body: `
${moi(["<b>Nucleon</b>: tên chung của proton và neutron.", "<b>Femtômét</b> (fm): 10⁻¹⁵ m, thước đo của thế giới hạt nhân.", "<b>Hạt nhân</b> (nucleus): cụm nucleon ở tâm nguyên tử."])}
<h2>1. Hai viên gạch</h2>
<table><tr><th></th><th>Proton</th><th>Neutron</th></tr>
<tr><td>Quark</td><td>u u d</td><td>u d d</td></tr>
<tr><td>Điện tích</td><td>+1</td><td>0</td></tr>
<tr><td>Khối lượng</td><td>938,27 MeV</td><td>939,57 MeV</td></tr>
<tr><td>Spin</td><td>½</td><td>½</td></tr>
<tr><td>Khi đứng một mình</td><td>chưa từng thấy phân rã</td><td>rã sau trung bình ≈ 15 phút</td></tr></table>
${f("nucl2")}
<p>Hai hạt gần như sinh đôi: neutron chỉ nặng hơn proton 0,14 %. Chính chênh lệch nhỏ đó cho phép neutron tự do biến thành proton: <b>n → p + e⁻ + ν̄ₑ</b>. Nếu ngược lại, proton nặng hơn, thì hydrogen sẽ không bền và không có nước, không có chúng ta.</p>
${f("nrad")}
<h2>2. Khối lượng đến từ đâu?</h2>
<p>Ba quark trong proton cộng lại chỉ nặng khoảng 9 MeV, tức chừng <b>1 %</b>. Phần còn lại là năng lượng của gluon và của quark chuyển động rất nhanh bên trong, theo E = mc². Gần như toàn bộ khối lượng cơ thể bạn là <b>năng lượng bị nhốt</b> trong các nucleon.</p>
${f("mass99")}
${w("hadron", {})}
<h2>3. Proton to bao nhiêu?</h2>
<p>Bắn electron vào proton rồi xem chúng lệch thế nào (Hofstadter, thập niên 1950), hoặc đo chính xác ánh sáng của hydrogen, ta biết bán kính điện tích của proton là khoảng <b>0,84 fm</b>. Suốt hơn mười năm, hai cách đo cho hai con số 0,84 và 0,88. Phép đo hydrogen công bố đầu năm 2026 cho 0,8406 fm, ủng hộ con số nhỏ.</p>
${f("prad")}
${ph("hofst", "Robert Hofstadter, người đo được kích thước proton. Nobel 1961.", [], "small")}
<p>Neutron trung hoà nhưng không “trống”: bên trong có vùng dương và vùng âm bù nhau. Bằng chứng là neutron vẫn hành xử như một nam châm nhỏ.</p>
${f("nchg")}
<h2>4. Hai nam châm nhỏ</h2>
<p>Mỗi nucleon có <b>mô men từ</b>: proton +2,793, neutron −1,913 (đơn vị magneton hạt nhân). Nếu chúng là hạt điểm như electron, các số này phải gần 1 và 0. Độ lệch đó, đo được từ năm 1933, là manh mối đầu tiên cho thấy nucleon có cấu trúc bên trong.</p>
${f("mumom")}
<div class="callout key"><b>Ghi nhớ</b>Số proton quyết định đó là <b>nguyên tố nào</b>. Số neutron quyết định hạt nhân <b>nặng nhẹ và bền hay không</b>.</div>`,
        key: ["Nucleon = proton (uud, +1) và neutron (udd, 0), nặng gần như nhau, khoảng 1 GeV.", "Khoảng 99 % khối lượng nucleon là năng lượng của gluon và quark chuyển động.", "Bán kính proton ≈ 0,84 fm.", "Neutron tự do sống trung bình ≈ 15 phút; proton chưa từng thấy phân rã."],
        quiz: [
          { q: "Nucleon là tên chung của:", o: ["proton và electron", "proton và neutron", "quark và gluon", "electron và neutrino"], a: 1, e: "Proton và neutron cùng nằm trong hạt nhân (nucleus), nên gọi chung là nucleon." },
          { q: "Phần lớn khối lượng của proton đến từ:", o: ["khối lượng riêng của 3 quark", "electron bên trong", "năng lượng của gluon và quark chuyển động", "trọng lực"], a: 2, e: "Ba quark chỉ góp khoảng 1 %; phần còn lại là năng lượng, theo E = mc²." },
          { q: "Neutron đứng một mình thì bền mãi.", tf: false, e: "Nó rã thành proton, electron và phản neutrino sau trung bình khoảng 15 phút. Trong nhiều hạt nhân thì neutron lại bền." },
          { q: "Neutron có bao nhiêu quark d?", num: 2, tol: 0, e: "Neutron = u d d: điện tích +2/3 − 1/3 − 1/3 = 0." },
          { q: "Điều gì cho thấy neutron có cấu trúc bên trong dù trung hoà về điện?", o: ["Nó nặng hơn proton", "Nó có mô men từ", "Nó bay thẳng", "Nó có màu sắc"], a: 1, e: "Một hạt điểm không mang điện sẽ không có mô men từ như vậy; bên trong phải có các điện tích chuyển động." }
        ]
      },
      /* 2 */
      {
        title: "Thẻ căn cước của hạt nhân: Z, N, A & bảng nuclide", level: "NM", min: 10, tags: "so proton so neutron so khoi dong vi dong khoi nuclide isobar isotone isomer bang nuclide",
        lead: "Bảng tuần hoàn có 118 ô. Nhưng đếm cả số neutron, con người đã thấy hơn 3 300 loại hạt nhân. Đây là tấm bản đồ của chúng.",
        body: `
${moi(["<b>Số proton Z</b> (atomic number): cho biết nguyên tố.", "<b>Số khối A</b> (mass number): tổng proton và neutron, A = Z + N.", "<b>Nuclide</b>: một loại hạt nhân với Z và N xác định.", "<b>Đồng vị</b> (isotope): cùng Z, khác N."])}
<h2>1. Đọc kí hiệu</h2>
<div class="eq">¹⁴C: A = 14, Z = 6 (carbon) ⇒ N = 14 − 6 = 8</div>
${f("azn")}
<table><tr><th>Họ hàng</th><th>Cùng nhau</th><th>Ví dụ</th></tr>
<tr><td><b>Đồng vị</b> (isotope)</td><td>số proton Z</td><td>¹²C, ¹³C, ¹⁴C</td></tr>
<tr><td><b>Đồng khối</b> (isobar)</td><td>số khối A</td><td>¹⁴C và ¹⁴N</td></tr>
<tr><td><b>Đồng neutron</b> (isotone)</td><td>số neutron N</td><td>¹⁴C và ¹⁶O (N = 8)</td></tr>
<tr><td><b>Hạt nhân gương</b> (mirror nuclei)</td><td>Z và N đổi chỗ cho nhau</td><td>³H và ³He</td></tr>
<tr><td><b>Đồng phân</b> (nuclear isomer)</td><td>cả Z và N, khác năng lượng</td><td>⁹⁹ᵐTc và ⁹⁹Tc</td></tr></table>
${f("iso5")}
<p>Hydrogen là nguyên tố duy nhất mà các đồng vị có tên riêng: ¹H <b>proti</b>, ²H <b>deuteri</b> (D), ³H <b>triti</b> (T).</p>
<h2>2. Bản đồ của mọi hạt nhân</h2>
${w("nucmap", { Z: 6, A: 14, view: "all" }, "Mỗi ô là một hạt nhân đã quan sát được. Chọn vùng, chạm vào ô, hoặc bấm Z ± 1, N ± 1 để đi từng bước.")}
<p>Các ô đen (hay trắng ở nền tối) là hạt nhân bền. Chúng nằm thành một dải hẹp gọi là <b>thung lũng bền</b> (valley of stability). Càng xa dải này, hạt nhân càng chóng rã.</p>
${f("valley")}
<h2>3. Vài con số đáng nhớ</h2>
<ul>
<li>Hơn <b>3 300</b> nuclide đã được quan sát; khoảng <b>251</b> loại chưa từng thấy phân rã.</li>
<li>Có <b>286</b> nuclide sống đủ lâu để còn lại từ lúc Trái Đất hình thành, trong đó 35 loại có phóng xạ, như ⁴⁰K, ²³²Th, ²³⁸U.</li>
<li>Thiếc (Sn, Z = 50) nhiều đồng vị bền nhất: <b>10</b>. Technetium (43) và promethium (61) không có đồng vị bền nào.</li>
<li>Mọi nguyên tố nặng hơn chì (Z &gt; 82) đều phóng xạ, kể cả bismuth: ²⁰⁹Bi có T½ ≈ 2×10¹⁹ năm.</li>
</ul>
<h2>4. Vì sao khối lượng nguyên tử là số lẻ?</h2>
<p>Chlorine trong tự nhiên gồm khoảng ¾ ³⁵Cl và ¼ ³⁷Cl, nên bảng tuần hoàn ghi 35,45. Đó là trung bình có trọng số của các đồng vị.</p>
${f("clavg")}
${ph("massspec", "Khối phổ kế của Francis Aston (bản dựng lại). Loại máy này tách và cân được từng đồng vị.", [])}
<div class="callout fun"><b>Chữ “isotope” từ một bữa tối</b>Năm 1913, bác sĩ Margaret Todd gợi ý cho Frederick Soddy từ tiếng Hi Lạp <i>isos topos</i>, “cùng một chỗ”: các đồng vị nằm chung một ô trong bảng tuần hoàn.</div>`,
        key: ["A = Z + N; Z quyết định nguyên tố.", "Đồng vị cùng Z, đồng khối cùng A, đồng neutron cùng N, đồng phân cùng cả hai nhưng khác năng lượng.", "Đã quan sát hơn 3 300 nuclide, khoảng 251 loại chưa từng thấy phân rã.", "Các hạt nhân bền nằm trong một dải hẹp gọi là thung lũng bền."],
        quiz: [
          { q: "²³⁸U (Z = 92) có bao nhiêu neutron?", num: 146, tol: 0, e: "N = A − Z = 238 − 92 = 146." },
          { q: "¹⁴C và ¹⁴N là:", o: ["đồng vị", "đồng khối", "đồng neutron", "đồng phân"], a: 1, e: "Cùng số khối A = 14, khác số proton (6 và 7)." },
          { q: "Hai đồng vị của cùng một nguyên tố khác nhau ở:", o: ["số proton", "số electron", "số neutron", "tên nguyên tố"], a: 2, e: "Cùng Z nên cùng nguyên tố; chỉ số neutron khác nhau." },
          { q: "Phần lớn hạt nhân đã biết là bền.", tf: false, e: "Chỉ khoảng 251 trong hơn 3 300 loại chưa từng thấy phân rã." },
          { q: "Nguyên tố có nhiều đồng vị bền nhất là:", o: ["carbon", "sắt", "thiếc", "vàng"], a: 2, e: "Thiếc có 10 đồng vị bền, nhờ số proton 50 là số ma thuật (xem bài 7)." }
        ]
      },
      /* 3 */
      {
        title: "Tìm ra hạt nhân & đo kích thước của nó", level: "NM", min: 9, tags: "Rutherford la vang tan xa alpha kich thuoc hat nhan mat do Chadwick Moseley Hofstadter",
        lead: "Bắn hạt alpha vào một lá vàng, vài hạt bật ngược lại. Cú bật đó làm sụp đổ cả một mô hình nguyên tử.",
        body: `
${moi(["<b>Hạt alpha</b> (α): hạt nhân heli, 2 proton và 2 neutron.", "<b>Tán xạ</b> (scattering): bắn hạt vào mục tiêu và xem chúng lệch đi thế nào."])}
<h2>1. Bốn bước khám phá</h2>
<table><tr><th>Năm</th><th>Ai</th><th>Điều tìm ra</th></tr>
<tr><td>1909–1911</td><td>Geiger, Marsden, Rutherford</td><td>Vài hạt α bật ngược khỏi lá vàng ⇒ điện tích dương gom vào một lõi cực nhỏ</td></tr>
<tr><td>1913</td><td>Moseley</td><td>Tia X cho biết điện tích hạt nhân ⇒ số thứ tự Z có ý nghĩa vật lí</td></tr>
<tr><td>1917–1920</td><td>Rutherford</td><td>Đánh bật được hạt nhân hydrogen ra khỏi nitơ, đặt tên là <b>proton</b></td></tr>
<tr><td>1932</td><td>Chadwick</td><td>Tìm ra <b>neutron</b></td></tr></table>
${f("disc4")}
<p>Rutherford kể lại rằng chuyện đó khó tin như thể bạn bắn một quả đạn đại bác vào tờ giấy lụa mà nó bật ngược lại trúng bạn.</p>
<h2>2. Hạt nhân to bao nhiêu?</h2>
<div class="eq">R ≈ 1,2 fm × A<sup>1/3</sup></div>
<p>Thể tích tỉ lệ với số nucleon: thêm nucleon thì hạt nhân lớn ra, nhưng <b>độ đặc không đổi</b>, giống như thêm nước vào giọt nước. ¹²C có R ≈ 2,7 fm; ²⁰⁸Pb có R ≈ 7,1 fm.</p>
${f("rsize")}
<h2>3. Đặc đến mức nào?</h2>
<p>Mọi hạt nhân đều có mật độ khoảng <b>2,3×10¹⁷ kg/m³</b> (0,16 nucleon trong mỗi fm³). Một thìa cà phê vật chất hạt nhân nặng khoảng <b>một tỉ tấn</b>.</p>
${f("spoon")}
<h2>4. Mép hạt nhân không sắc</h2>
<p>Bắn electron năng lượng cao vào hạt nhân (Hofstadter, Nobel 1961) cho thấy bên trong gần như đều, còn ở mép mật độ giảm dần trong khoảng 2–3 fm. Hình dạng này được mô tả bằng <b>phân bố Woods – Saxon</b>.</p>
${f("woods")}
<p>Ngày nay người ta còn đo hạt nhân bằng tia laser (dịch chuyển đồng vị), bằng nguyên tử có muon thay electron, và bằng va chạm ở máy gia tốc.</p>
${f("prob4")}`,
        key: ["Thí nghiệm lá vàng (1909–1911) chứng minh nguyên tử có một lõi dương cực nhỏ.", "R ≈ 1,2 fm × A^(1/3); mọi hạt nhân đặc gần như nhau, ≈ 2,3×10¹⁷ kg/m³.", "Proton được đặt tên năm 1920, neutron tìm ra năm 1932."],
        quiz: [
          { q: "Việc vài hạt α bật ngược khỏi lá vàng cho thấy:", o: ["lá vàng rất dày", "điện tích dương tập trung ở một lõi rất nhỏ", "electron rất nặng", "hạt α có điện tích âm"], a: 1, e: "Chỉ một lõi nhỏ, nặng, mang điện dương mới đẩy ngược được hạt α nhanh như vậy." },
          { q: "Hạt nhân có A = 125 có bán kính khoảng bao nhiêu fm (R = 1,2 × A^(1/3))?", num: 6, tol: 0.02, unit: "fm", e: "∛125 = 5, nên R ≈ 1,2 × 5 = 6 fm." },
          { q: "Hạt nhân càng nặng thì càng đặc.", tf: false, e: "Mật độ gần như không đổi; hạt nhân nặng chỉ to hơn." },
          { q: "Ai tìm ra neutron năm 1932?", o: ["Rutherford", "Chadwick", "Bohr", "Fermi"], a: 1, e: "James Chadwick, học trò của Rutherford, nhận Nobel Vật lí 1935." },
          { q: "Hạt nhân A = 216 có bán kính gấp mấy lần hạt nhân A = 27?", num: 2, tol: 0.01, unit: "lần", e: "∛216 ÷ ∛27 = 6 ÷ 3 = 2." }
        ]
      },
      /* 4 */
      {
        title: "Lực hạt nhân: vì sao hạt nhân không nổ tung", level: "PT", min: 11, tags: "luc hat nhan Yukawa pion loi cung deuteron luc ba nucleon bao hoa spin tensor",
        lead: "Các proton trong hạt nhân đẩy nhau dữ dội. Cái giữ chúng lại là phần “rò rỉ” ra ngoài của lực mạnh.",
        body: `
${moi(["<b>Lực hạt nhân</b> (nuclear force): lực giữa các nucleon, phần còn sót lại của lực mạnh.", "<b>Meson pi</b> (pion): hạt trao đổi chính giữa hai nucleon ở xa.", "<b>Deuteron</b>: hạt nhân đơn giản nhất có hai nucleon, ²H."])}
<h2>1. Hai lực giằng co</h2>
<p>Hai proton cách nhau 1 fm đẩy nhau bằng lực cỡ 230 newton, bằng trọng lượng một vật 23 kg, đặt lên một hạt nặng 10⁻²⁷ kg. Lực hạt nhân phải mạnh hơn thế.</p>
${f("tug")}
${w("npot", { r: 1 })}
<h2>2. Tính cách của lực hạt nhân</h2>
<table><tr><th>Tính chất</th><th>Nghĩa là</th></tr>
<tr><td><b>Tầm rất ngắn</b></td><td>mạnh nhất ở khoảng 1 fm, gần như hết ở 3 fm</td></tr>
<tr><td><b>Có lõi cứng</b> (hard core)</td><td>dưới khoảng 0,5 fm thì đẩy nhau, nên hạt nhân không sụp lại</td></tr>
<tr><td><b>Gần như không phân biệt điện tích</b> (charge independence)</td><td>p–p, n–n, p–n hút nhau gần như nhau (sau khi trừ lực điện)</td></tr>
<tr><td><b>Phụ thuộc spin</b></td><td>p–n cùng chiều spin hút mạnh hơn: vì thế deuteron tồn tại, còn hai neutron thì không dính nhau</td></tr>
<tr><td><b>Có phần tensor</b> (tensor force)</td><td>phụ thuộc hướng, làm deuteron hơi thuôn như quả bóng bầu dục</td></tr>
<tr><td><b>Phụ thuộc spin – quỹ đạo</b> (spin–orbit)</td><td>chìa khoá của các số ma thuật ở bài 7</td></tr>
<tr><td><b>Bão hoà</b> (saturation)</td><td>mỗi nucleon chỉ hút các láng giềng gần, nên hạt nhân có mật độ không đổi</td></tr>
<tr><td><b>Có lực ba nucleon</b> (three-nucleon force)</td><td>tính chỉ với từng đôi thì ³H bị thiếu khoảng 10 % năng lượng liên kết</td></tr></table>
${f("nforce")}
<h2>3. Lực đến từ đâu?</h2>
<p>Nucleon không mang “màu”, nên về nguyên tắc không cảm thấy lực mạnh của nhau. Nhưng khi đủ gần, các quark bên trong vẫn kéo nhau một chút, giống như hai phân tử trung hoà vẫn hút nhau bằng lực van der Waals.</p>
<p>Năm 1935, <b>Yukawa</b> đoán rằng lực này do một hạt nặng truyền đi, và tầm ngắn của lực cho biết khối lượng hạt đó. Năm 1947, <b>pion</b> được tìm thấy trong tia vũ trụ, nặng khoảng 140 MeV, đúng cỡ ông đoán.</p>
${f("yuk")}
${ph("yukawa", "Hideki Yukawa. Nobel 1949.", [], "small")}
<p>Ngày nay lực hạt nhân được mô tả bằng <b>lí thuyết trường hiệu dụng chiral</b> (chiral effective field theory), xây trên các đối xứng của QCD, và đã tính được gần đúng từ chính QCD trên siêu máy tính.</p>
<h2>4. Deuteron: phòng thí nghiệm nhỏ nhất</h2>
<p>Deuteron liên kết chỉ <b>2,22 MeV</b>, rất lỏng. Nó không có trạng thái kích thích nào. Nếu lực hạt nhân yếu hơn vài phần trăm, deuteron sẽ không tồn tại, và chuỗi phản ứng của Mặt Trời sẽ tắc ngay bước đầu.</p>
${f("deut")}`,
        key: ["Lực hạt nhân là phần còn sót lại của lực mạnh; hút mạnh nhất ở khoảng 1 fm, đẩy ở dưới 0,5 fm, hết ở khoảng 3 fm.", "Gần như không phân biệt proton và neutron, nhưng phụ thuộc spin.", "Yukawa (1935) dự đoán pion; tìm thấy năm 1947.", "Deuteron chỉ liên kết 2,22 MeV; n–n và p–p không tạo hạt nhân bền."],
        quiz: [
          { q: "Vì sao hạt nhân không sụp thành một điểm dù nucleon hút nhau?", o: ["vì có electron", "vì ở rất gần, nucleon đẩy nhau (lõi cứng)", "vì trọng lực yếu", "vì neutron mang điện"], a: 1, e: "Dưới khoảng 0,5 fm lực hạt nhân đổi thành lực đẩy rất mạnh." },
          { q: "Hạt mà Yukawa dự đoán để giải thích lực hạt nhân là:", o: ["muon", "neutrino", "pion", "boson Higgs"], a: 2, e: "Pion (khoảng 140 MeV) được tìm thấy năm 1947." },
          { q: "Lực hạt nhân mạnh hơn lực điện ở mọi khoảng cách.", tf: false, e: "Lực hạt nhân tầm ngắn; ở vài fm trở đi, lực điện thắng thế. Vì vậy hạt nhân quá to sẽ kém bền." },
          { q: "Hạt nhân nào chỉ gồm 2 nucleon mà vẫn bền?", o: ["2 proton", "2 neutron", "1 proton + 1 neutron", "không có"], a: 2, e: "Đó là deuteron. Hai proton hay hai neutron không đủ lực để dính nhau." },
          { q: "Lực hạt nhân “bão hoà” nghĩa là:", o: ["mỗi nucleon chỉ hút các láng giềng gần", "lực tăng mãi theo số nucleon", "lực bằng 0", "chỉ có trong nước"], a: 0, e: "Vì tầm ngắn, thêm nucleon ở xa không làm lực trên mỗi nucleon tăng thêm." }
        ]
      },
      /* 5 */
      {
        title: "Năng lượng liên kết & khối lượng bị hụt", level: "PT", min: 11, tags: "nang luong lien ket khoi luong hut E=mc2 sat nickel duong cong Aston don vi khoi luong",
        lead: "Đặt hai proton và hai neutron lên cân, rồi ghép chúng thành heli và cân lại: nhẹ hơn. Phần hụt đó thắp sáng mọi ngôi sao.",
        body: `
${moi(["<b>Năng lượng liên kết</b> (binding energy): năng lượng cần để tách hẳn hạt nhân thành từng nucleon.", "<b>Độ hụt khối</b> (mass defect): phần khối lượng “biến mất” khi ghép hạt nhân.", "<b>u</b>: đơn vị khối lượng nguyên tử, 1/12 khối lượng ¹²C; 1 u = 931,494 MeV/c²."])}
<h2>1. Cân trước, cân sau</h2>
<table><tr><th></th><th>Khối lượng (u)</th></tr>
<tr><td>2 nguyên tử hydrogen + 2 neutron</td><td>4,03298</td></tr>
<tr><td>1 nguyên tử heli-4</td><td>4,00260</td></tr>
<tr><td><b>Hụt</b></td><td><b>0,03038</b></td></tr></table>
<div class="eq">E = Δm·c² = 0,03038 × 931,494 ≈ 28,3 MeV</div>
<p>Năng lượng đó bay đi khi hạt nhân hình thành. Muốn xé heli ra, bạn phải trả lại đúng 28,3 MeV.</p>
${f("bscale")}
<h2>2. Đường cong quan trọng nhất của vật lí hạt nhân</h2>
${w("bind", { A: 56 })}
<ul>
<li>Bên trái dốc đứng: ghép hạt nhân nhẹ toả nhiều năng lượng ⇒ <b>nhiệt hạch</b>.</li>
<li>Đỉnh ở vùng <b>sắt – nickel</b>, khoảng 8,8 MeV mỗi nucleon.</li>
<li>Bên phải thoai thoải đi xuống: tách hạt nhân rất nặng cũng toả năng lượng ⇒ <b>phân hạch</b>.</li>
<li>⁴He nhô cao bất thường: nó đặc biệt bền, nên phóng xạ hay nhả ra cả hạt α.</li></ul>
${f("bcur2")}
<div class="callout key"><b>Chi tiết hay bị nói sai</b>Hạt nhân liên kết chặt nhất tính theo mỗi nucleon là <b>⁶²Ni</b> (8,795 MeV), rồi tới ⁵⁸Fe và ⁵⁶Fe (8,790 MeV). ⁵⁶Fe thì có <b>khối lượng trung bình mỗi nucleon nhỏ nhất</b>, vì nó có nhiều proton hơn, mà proton nhẹ hơn neutron.</div>
<h2>3. So với hoá học</h2>
<p>Đốt một phân tử methane toả khoảng 9 eV. Ghép một hạt nhân heli toả khoảng 28 triệu eV. Năng lượng hạt nhân lớn gấp <b>hàng triệu lần</b> năng lượng hoá học, vì lực mạnh lớn hơn lực điện giữa các electron rất nhiều.</p>
${f("chemnu")}
<h2>4. Năng lượng tách một nucleon</h2>
<p>Năng lượng để rút ra <b>một</b> proton hay neutron (separation energy) thường khoảng 5–10 MeV. Khi nó bằng 0, hạt nhân không giữ thêm được nữa: đó là <b>đường giới hạn</b> (drip line), mép của bản đồ nuclide.</p>
${f("sepn")}`,
        key: ["Hạt nhân nhẹ hơn tổng các nucleon tạo ra nó; phần hụt là năng lượng liên kết, 1 u = 931,494 MeV.", "Năng lượng liên kết mỗi nucleon đạt đỉnh ≈ 8,8 MeV ở vùng Fe – Ni (cao nhất: ⁶²Ni).", "Đi về phía đỉnh từ hai bên đều toả năng lượng: nhiệt hạch và phân hạch.", "Năng lượng hạt nhân lớn gấp hàng triệu lần năng lượng hoá học."],
        quiz: [
          { q: "Ghép các nucleon thành hạt nhân thì tổng khối lượng:", o: ["tăng", "giảm", "không đổi", "bằng 0"], a: 1, e: "Một phần khối lượng thành năng lượng bay đi, gọi là độ hụt khối." },
          { q: "Độ hụt khối của một hạt nhân là 0,1 u. Năng lượng liên kết khoảng bao nhiêu MeV? (1 u = 931,5 MeV)", num: 93.15, tol: 0.01, unit: "MeV", e: "0,1 × 931,5 = 93,15 MeV." },
          { q: "Hạt nhân liên kết chặt nhất (tính theo mỗi nucleon) là:", o: ["⁴He", "⁶²Ni", "²⁰⁸Pb", "²³⁸U"], a: 1, e: "⁶²Ni: 8,795 MeV mỗi nucleon, nhỉnh hơn ⁵⁸Fe và ⁵⁶Fe một chút." },
          { q: "Vì sao cả tách uranium và ghép hydrogen đều toả năng lượng?", o: ["vì cả hai đều nóng", "vì cả hai đi về phía đỉnh sắt – nickel", "vì cả hai có electron", "vì cả hai là kim loại"], a: 1, e: "Sản phẩm của cả hai quá trình liên kết chặt hơn chất ban đầu." },
          { q: "⁵⁶Fe có tổng năng lượng liên kết 492,2 MeV. Mỗi nucleon khoảng bao nhiêu MeV?", num: 8.79, tol: 0.01, unit: "MeV", e: "492,2 ÷ 56 ≈ 8,79 MeV." }
        ]
      },
      /* 6 */
      {
        title: "Mẫu giọt chất lỏng & thung lũng bền", level: "PT", min: 10, tags: "mau giot cong thuc khoi luong Weizsacker Bethe be mat Coulomb bat doi xung ghep cap thung lung ben",
        lead: "Coi hạt nhân như một giọt nước, chỉ cần năm con số là đoán được khối lượng của gần như mọi hạt nhân.",
        body: `
${moi(["<b>Công thức khối lượng bán thực nghiệm</b> (semi-empirical mass formula): công thức năm số hạng của Weizsäcker (1935) và Bethe (1936).", "<b>Ghép cặp</b> (pairing): hai proton hoặc hai neutron ngược spin thích đi đôi."])}
<h2>1. Năm số hạng</h2>
<ol>
<li><b>Thể tích</b>: mỗi nucleon hút các láng giềng ⇒ bền hơn.</li>
<li><b>Bề mặt</b>: nucleon ở mặt ngoài thiếu láng giềng ⇒ kém bền, giống sức căng mặt nước.</li>
<li><b>Lực đẩy điện</b>: proton đẩy nhau ⇒ kém bền, nặng dần khi Z lớn.</li>
<li><b>Mất cân đối</b>: chênh lệch N – Z quá lớn ⇒ kém bền, do nguyên lí Pauli.</li>
<li><b>Ghép cặp</b>: số chẵn proton và chẵn neutron ⇒ bền hơn một chút.</li></ol>
${f("semf5")}
${w("semf", { Z: 26, N: 30 })}
<p>Với hạt nhân vừa và nặng, công thức này sai lệch thường dưới 1 %.</p>
<h2>2. Vì sao hạt nhân nặng cần nhiều neutron?</h2>
<p>Hạt nhân nhẹ thích N ≈ Z (¹²C: 6 và 6). Nhưng càng nặng, lực đẩy điện càng lớn, phải thêm neutron làm “keo”. ²⁰⁸Pb có 82 proton và 126 neutron, tức 1,54 neutron cho mỗi proton. Vì thế thung lũng bền <b>cong</b> dần về phía nhiều neutron.</p>
${f("nzline")}
<h2>3. Chẵn thì thắng</h2>
<table><tr><th>Z – N</th><th>Số nuclide chưa thấy phân rã</th></tr>
<tr><td>chẵn – chẵn</td><td>144</td></tr><tr><td>chẵn – lẻ hoặc lẻ – chẵn</td><td>102</td></tr><tr><td>lẻ – lẻ</td><td>5: ²H, ⁶Li, ¹⁰B, ¹⁴N và đồng phân ¹⁸⁰ᵐTa</td></tr></table>
${f("evod")}
<p>Ghép cặp cũng làm nucleon trong hạt nhân <b>siêu chảy</b>, tương tự electron trong chất siêu dẫn (Bohr, Mottelson và Pines, 1958).</p>
<h2>4. Mẫu giọt giải thích được gì, và không giải thích được gì</h2>
<p>Nó giải thích phân hạch, thung lũng bền, và vì sao không có hạt nhân nặng vô hạn. Nhưng nó không giải thích được vì sao vài con số nucleon lại bền lạ thường. Muốn hiểu, ta cần mẫu vỏ.</p>
${f("dropok")}`,
        key: ["Năm số hạng: thể tích (+), bề mặt (−), lực đẩy điện (−), mất cân đối (−), ghép cặp (±).", "Hạt nhân nặng cần nhiều neutron hơn proton để bù lực đẩy điện: ²⁰⁸Pb có N/Z ≈ 1,54.", "Chẵn – chẵn bền nhất; lẻ – lẻ rất hiếm khi bền."],
        quiz: [
          { q: "Số hạng nào giống sức căng bề mặt của giọt nước?", o: ["thể tích", "bề mặt", "ghép cặp", "mất cân đối"], a: 1, e: "Nucleon ở mặt ngoài có ít láng giềng nên liên kết yếu hơn." },
          { q: "Vì sao hạt nhân nặng có nhiều neutron hơn proton?", o: ["neutron nhẹ hơn", "thêm neutron tăng lực hút mà không tăng lực đẩy điện", "proton không bền", "do electron"], a: 1, e: "Neutron là “keo”: góp lực hạt nhân nhưng không đẩy điện." },
          { q: "Tỉ số N/Z của ²⁰⁸Pb (Z = 82) khoảng:", num: 1.54, tol: 0.01, e: "N = 126; 126 ÷ 82 ≈ 1,54." },
          { q: "Loại hạt nhân nào hiếm khi bền nhất?", o: ["chẵn – chẵn", "chẵn – lẻ", "lẻ – chẵn", "lẻ – lẻ"], a: 3, e: "Chỉ có 5 loại, vì cả proton và neutron đều còn một hạt lẻ không ghép cặp." },
          { q: "Mẫu giọt chất lỏng giải thích được các số ma thuật.", tf: false, e: "Không. Số ma thuật cần mẫu vỏ." }
        ]
      },
      /* 7 */
      {
        title: "Mẫu vỏ & các số ma thuật", level: "DC", min: 11, tags: "mau vo so ma thuat 2 8 20 28 50 82 126 spin quy dao Goeppert Mayer Jensen ma thuat kep dao nghich",
        lead: "2, 8, 20, 28, 50, 82, 126. Hạt nhân có đúng số proton hay neutron này bền lạ thường, như thể có phép.",
        body: `
${moi(["<b>Số ma thuật</b> (magic number): số proton hoặc neutron làm đầy trọn một vỏ.", "<b>Ma thuật kép</b> (doubly magic): cả Z và N đều là số ma thuật.", "<b>Spin – quỹ đạo</b> (spin–orbit coupling): năng lượng phụ thuộc việc nucleon tự quay cùng hay ngược chiều với quỹ đạo."])}
<h2>1. Nucleon cũng có vỏ</h2>
<p>Trong nguyên tử, electron xếp thành lớp; lớp đầy cho khí hiếm. Trong hạt nhân, proton và neutron cũng xếp vào các mức năng lượng riêng, mỗi loại một bộ. Đầy một vỏ thì hạt nhân rất bền.</p>
${f("shvs")}
${w("shellfill", { n: 28 })}
<h2>2. Chìa khoá: spin – quỹ đạo</h2>
<p>Tính theo giếng thế đơn giản chỉ ra 2, 8, 20, rồi sai từ 28. Năm 1949, <b>Maria Goeppert Mayer</b> và nhóm <b>Hans Jensen</b> độc lập nhận ra phải thêm lực spin – quỹ đạo rất mạnh. Mức 1f tách đôi, và 28, 50, 82, 126 hiện ra đúng chỗ. Hai người nhận Nobel 1963, cùng năm với Eugene Wigner.</p>
${f("spinorb")}
${ph("goepp", "Maria Goeppert Mayer. Nobel 1963.", [], "small")}
<h2>3. Bằng chứng</h2>
<ul>
<li>Thiếc (Z = 50) có 10 đồng vị bền, nhiều nhất bảng tuần hoàn.</li>
<li>Năng lượng để tách nucleon tụt hẳn ngay sau số ma thuật.</li>
<li>Các hạt nhân ma thuật khó bị kích thích, và ít “ăn” thêm neutron.</li>
<li>Mọi chuỗi phóng xạ tự nhiên của uranium và thorium dừng ở chì, Z = 82.</li></ul>
${f("magev")}
<h2>4. Những hạt nhân ma thuật kép</h2>
<p>⁴He, ¹⁶O, ⁴⁰Ca, ⁴⁸Ca, ⁵⁶Ni, ⁷⁸Ni (xác nhận năm 2019), ¹⁰⁰Sn, ¹³²Sn, ²⁰⁸Pb. Trong số này, ²⁰⁸Pb là hạt nhân bền nặng nhất.</p>
${f("dmag")}
<h2>5. Phép thuật có thể biến mất</h2>
<p>Ở xa thung lũng bền, các vỏ đổi chỗ. Quanh ³²Mg, số 20 không còn ma thuật: vùng này gọi là <b>đảo nghịch</b> (island of inversion). Ngược lại, 16 trở thành ma thuật ở ²⁴O, và 32, 34 ở vùng calcium. Năm 2023, ²⁸O (8 proton, 20 neutron) lần đầu được quan sát: đáng ra ma thuật kép, nhưng nó tan ngay thành ²⁴O và bốn neutron.</p>
<h2>6. Vượt ra ngoài mẫu vỏ đơn giản</h2>
<p>Với hạt nhân có nhiều nucleon ngoài vỏ đầy, máy tính trộn rất nhiều cách xếp với nhau (mẫu vỏ tương tác), hoặc tính <b>từ đầu</b> (ab initio) chỉ bằng lực giữa các nucleon. Năm 2022, người ta đã tính ab initio tới tận ²⁰⁸Pb.</p>
${f("shx")}`,
        key: ["Số ma thuật: 2, 8, 20, 28, 50, 82, 126.", "Lực spin – quỹ đạo giải thích các số từ 28 trở đi (Goeppert Mayer, Jensen, 1949).", "²⁰⁸Pb là hạt nhân ma thuật kép và là hạt nhân bền nặng nhất.", "Ở hạt nhân rất giàu neutron, vài số ma thuật biến mất và số mới xuất hiện (16, 32, 34)."],
        quiz: [
          { q: "Số nào KHÔNG phải số ma thuật?", o: ["8", "28", "40", "82"], a: 2, e: "Dãy chuẩn: 2, 8, 20, 28, 50, 82, 126. Số 40 chỉ là vỏ phụ yếu." },
          { q: "Hạt nhân nào là ma thuật kép?", o: ["¹⁴N", "¹⁶O", "⁵⁶Fe", "²³⁸U"], a: 1, e: "¹⁶O có 8 proton và 8 neutron." },
          { q: "Điều gì cần thêm vào để giải thích các số 28, 50, 82, 126?", o: ["lực hấp dẫn", "tương tác spin – quỹ đạo mạnh", "electron trong hạt nhân", "vật chất tối"], a: 1, e: "Đây là phát hiện năm 1949 của Goeppert Mayer và nhóm Jensen." },
          { q: "⁴⁸Ca (Z = 20) có số neutron là số ma thuật nào?", num: 28, tol: 0, e: "48 − 20 = 28, nên ⁴⁸Ca là ma thuật kép." },
          { q: "Các số ma thuật đúng cho mọi hạt nhân, kể cả hạt nhân cực giàu neutron.", tf: false, e: "Không. ²⁸O có 8 proton và 20 neutron nhưng không bền như một hạt nhân ma thuật kép." }
        ]
      },
      /* 8 */
      {
        title: "Spin, từ tính & trạng thái kích thích của hạt nhân", level: "DC", min: 10, tags: "spin hat nhan mo men tu chan le dong phan gamma bien doi noi NMR MRI Mossbauer thorium 229",
        lead: "Hạt nhân cũng nhảy lên nhảy xuống giữa các bậc năng lượng như electron, chỉ khác là các bậc cao hơn hàng nghìn lần.",
        body: `
${moi(["<b>Trạng thái kích thích</b> (excited state): hạt nhân có thêm năng lượng so với bình thường.", "<b>Tia gamma</b> (γ): photon hạt nhân nhả ra khi xuống bậc thấp hơn.", "<b>Đồng phân hạt nhân</b> (isomer): trạng thái kích thích sống lâu, kí hiệu chữ m."])}
<h2>1. Spin và chẵn lẻ</h2>
<p>Mỗi trạng thái hạt nhân có <b>spin J</b> và <b>chẵn lẻ</b> (parity, + hoặc −), viết gọn J<sup>π</sup>. Mọi hạt nhân chẵn – chẵn ở trạng thái nền đều là <b>0⁺</b>, vì các nucleon ghép cặp triệt tiêu spin của nhau. Hạt nhân lẻ lấy spin từ nucleon lẻ.</p>
${f("pair0")}
<h2>2. Xuống bậc bằng cách nào?</h2>
<table><tr><th>Cách</th><th>Chuyện gì xảy ra</th></tr>
<tr><td><b>Phát gamma</b></td><td>nhả một photon, thường 0,1–10 MeV</td></tr>
<tr><td><b>Biến đổi nội</b> (internal conversion)</td><td>trao thẳng năng lượng cho một electron của nguyên tử, electron bay ra</td></tr>
<tr><td><b>Tạo cặp nội</b> (internal pair creation)</td><td>nếu trên 1,02 MeV: sinh electron và positron</td></tr>
<tr><td><b>Phát hai photon</b></td><td>hiếm, đã quan sát</td></tr></table>
${f("deex")}
<p>Nếu hai bậc chênh nhau quá nhiều spin, hạt nhân bị “kẹt” ở trên: đó là đồng phân.</p>
<table><tr><th>Đồng phân</th><th>T½</th><th>Đặc biệt</th></tr>
<tr><td>⁹⁹ᵐTc</td><td>6,0 giờ</td><td>chất dùng nhiều nhất trong y học hạt nhân</td></tr>
<tr><td>¹⁷⁸ᵐ²Hf</td><td>31 năm</td><td>tích 2,4 MeV</td></tr>
<tr><td>¹⁸⁰ᵐTa</td><td>chưa từng thấy rã</td><td>đồng phân duy nhất có sẵn trong tự nhiên</td></tr>
<tr><td>²²⁹ᵐTh</td><td>≈ 10 phút trong tinh thể</td><td>chỉ cao 8,4 eV: laser kích được</td></tr></table>
${f("isom")}
<h2>3. Nam châm hạt nhân và ảnh MRI</h2>
<p>Hạt nhân có spin khác 0 là một nam châm nhỏ. Đặt vào từ trường rồi chiếu sóng radio đúng tần số, nó “lật”. Đó là <b>cộng hưởng từ hạt nhân</b> (NMR; Bloch và Purcell, 1946). Hoá học dùng nó để đọc cấu trúc phân tử; bệnh viện dùng nó để chụp <b>MRI</b>, nhìn proton của nước trong cơ thể. MRI không dùng phóng xạ.</p>
${f("nmr")}
${ph("mri", "Máy chụp MRI trong bệnh viện. Bên trong vòng là nam châm siêu dẫn.", [], "mid")}
<h2>4. Gamma không giật lùi</h2>
<p>Hạt nhân tự do bị giật lùi khi phát gamma, giống súng khi bắn. Năm 1958, Rudolf <b>Mössbauer</b> thấy rằng trong tinh thể, cả khối tinh thể nhận cú giật nên gamma giữ năng lượng cực chính xác. Nhờ ⁵⁷Fe, người ta đo được cả sự thay đổi năng lượng ánh sáng khi rơi 22,5 mét trong trọng trường Trái Đất.</p>
${f("moss")}
${ph("mossb", "Rudolf Mössbauer. Nobel 1961, khi mới 32 tuổi.", [], "small")}
<h2>5. Đồng hồ hạt nhân</h2>
<p>Năm 2024, ba nhóm dùng laser làm hạt nhân ²²⁹Th nhảy bậc. Tháng 10 năm 2026, hai nhóm ở Vienna và Bắc Kinh công bố các <b>đồng hồ hạt nhân</b> (nuclear clock) đầu tiên hoạt động được, dùng thorium trong tinh thể calcium fluoride. Hạt nhân ít bị môi trường quấy rầy, nên về lâu dài có thể chính xác hơn đồng hồ nguyên tử.</p>
${f("nclk")}`,
        key: ["Hạt nhân có các bậc năng lượng; xuống bậc bằng gamma, biến đổi nội hoặc tạo cặp.", "Mọi hạt nhân chẵn – chẵn ở trạng thái nền có spin 0⁺.", "Đồng phân là trạng thái kích thích sống lâu, ví dụ ⁹⁹ᵐTc (6 giờ).", "NMR và MRI dựa trên spin hạt nhân, không dùng phóng xạ.", "²²⁹Th cho phép làm đồng hồ hạt nhân (2024–2026)."],
        quiz: [
          { q: "Tia gamma là:", o: ["electron nhanh", "photon do hạt nhân phát ra", "hạt nhân heli", "neutron"], a: 1, e: "Gamma là ánh sáng năng lượng rất cao, phát khi hạt nhân xuống bậc thấp hơn." },
          { q: "Spin của ¹²C ở trạng thái nền (6 proton, 6 neutron) là:", num: 0, tol: 0, e: "Chẵn – chẵn nên các spin ghép đôi triệt tiêu, J = 0. Vì vậy ¹²C không cho tín hiệu NMR, phải dùng ¹³C." },
          { q: "Chụp MRI làm cơ thể nhiễm phóng xạ.", tf: false, e: "MRI chỉ dùng từ trường và sóng radio để lật spin của proton trong nước." },
          { q: "Chữ m trong ⁹⁹ᵐTc nghĩa là:", o: ["kim loại (metal)", "đồng phân – trạng thái kích thích sống lâu", "từ tính", "khối lượng mol"], a: 1, e: "m là metastable, giả bền." },
          { q: "Vì sao ²²⁹Th đặc biệt?", o: ["nó nặng nhất", "bậc kích thích của nó thấp đến mức laser với tới", "nó không phóng xạ", "nó có trong nước biển"], a: 1, e: "Chỉ khoảng 8,4 eV, trong khi các hạt nhân khác thường cần hàng nghìn tới hàng triệu eV." }
        ]
      },
      /* 9 */
      {
        title: "Hình dạng, chuyển động & hạt nhân có quầng", level: "DC", min: 11, tags: "bien dang bau duc qua le quay dao dong cong huong khong lo quang neutron Li-11 Borromean da neutron cum Hoyle",
        lead: "Hạt nhân không chỉ là quả bóng tròn. Có hạt dài như bóng bầu dục, có hạt hình quả lê, có hạt mang quầng sương neutron.",
        body: `
${moi(["<b>Hạt nhân biến dạng</b> (deformed nucleus): không tròn.", "<b>Quầng neutron</b> (neutron halo): một hay hai neutron bay rất xa lõi.", "<b>Cụm</b> (cluster): các nhóm nucleon, thường là hạt α, tụ lại bên trong hạt nhân."])}
<h2>1. Nhiều hình dạng</h2>
<table><tr><th>Hình</th><th>Ví dụ</th></tr>
<tr><td>Tròn</td><td>các hạt nhân ma thuật kép</td></tr>
<tr><td>Thuôn dài (prolate)</td><td>¹⁵⁴Sm, ²³⁸U và phần lớn hạt nhân biến dạng</td></tr>
<tr><td>Dẹt (oblate)</td><td>một số đồng vị thuỷ ngân nhẹ</td></tr>
<tr><td>Quả lê (octupole)</td><td>²²⁴Ra, đo năm 2013</td></tr>
<tr><td>Ba trục khác nhau (triaxial)</td><td>vài hạt nhân osmium, lutetium; quay chao đảo như con quay</td></tr>
<tr><td>Siêu biến dạng (superdeformed)</td><td>¹⁵²Dy quay nhanh, dài gấp đôi rộng (1986)</td></tr></table>
${f("shap6")}
<p>Có hạt nhân cùng lúc có vài hình dạng ở gần nhau về năng lượng: ¹⁸⁶Pb có cả ba dạng tròn, dẹt và thuôn (<b>đồng tồn tại hình dạng</b>, shape coexistence). Ngay ²⁰⁸Pb, tưởng tròn hoàn hảo, năm 2025 được đo là hơi thuôn khi bị kích thích.</p>
<h2>2. Cả hạt nhân cùng chuyển động</h2>
<ul>
<li><b>Quay</b> (rotation): cho một dãy bậc năng lượng đều đặn 0⁺, 2⁺, 4⁺, 6⁺…</li>
<li><b>Dao động</b> (vibration): phình ra co lại như thạch rung.</li>
<li><b>Cộng hưởng khổng lồ</b> (giant resonance): toàn bộ proton dao động ngược với neutron, ở khoảng 13–25 MeV; thấy từ 1947.</li>
<li><b>Nhịp thở</b> (giant monopole resonance): cả hạt nhân co giãn, cho biết vật chất hạt nhân khó nén đến đâu.</li></ul>
${f("coll4")}
<p>Aage Bohr, Ben Mottelson và James Rainwater nhận Nobel 1975 vì nối chuyển động tập thể này với mẫu vỏ. Sau đó, <b>mẫu boson tương tác</b> (interacting boson model, 1975) mô tả gọn cả quay lẫn dao động.</p>
<h2>3. Hạt nhân có quầng</h2>
<p>Năm 1985, Isao Tanihata thấy <b>¹¹Li</b> chỉ có 11 nucleon mà to gần bằng ²⁰⁸Pb. Lõi ⁹Li ở giữa, hai neutron cuối bay xa như một lớp sương. Bỏ một trong ba phần (lõi, neutron, neutron) thì hai phần còn lại rời nhau. Kiểu liên kết này gọi là <b>Borromean</b>, theo ba chiếc vòng móc nhau.</p>
${f("halo")}
${f("borro")}
<p>Quầng cũng có ở ⁶He, ¹¹Be, ¹⁹C, ²²C; ⁸B có quầng proton.</p>
<h2>4. Lớp da neutron</h2>
<p>Hạt nhân nặng có neutron lấn ra ngoài proton một lớp mỏng khoảng 0,1–0,3 fm (neutron skin). Đo lớp da này giúp suy ra kích thước của sao neutron, một vật to hơn nó 10¹⁸ lần.</p>
${f("nskin")}
<h2>5. Hạt nhân ghép từ hạt α</h2>
<p>⁸Be gần như là hai hạt α dính hờ và tách ra sau khoảng 8×10⁻¹⁷ giây. ¹²C có một trạng thái đặc biệt ở 7,65 MeV gồm ba cụm α: <b>trạng thái Hoyle</b>. Fred Hoyle đoán nó phải tồn tại vào năm 1953, vì nếu không thì các ngôi sao không tạo đủ carbon cho sự sống. Thí nghiệm tìm thấy nó đúng chỗ.</p>
${f("hoyle")}
${ph("hoylep", "Fred Hoyle, 1988.", [], "small")}`,
        key: ["Hạt nhân có thể tròn, thuôn, dẹt, quả lê hoặc siêu biến dạng.", "Cả hạt nhân có thể quay, dao động và cộng hưởng khổng lồ.", "Hạt nhân quầng như ¹¹Li có neutron ở rất xa lõi; hai neutron và lõi tạo liên kết Borromean.", "Trạng thái Hoyle của ¹²C (7,65 MeV) giúp các ngôi sao tạo ra carbon."],
        quiz: [
          { q: "¹¹Li nổi tiếng vì:", o: ["rất nặng", "có quầng hai neutron làm nó to bất thường", "không phóng xạ", "là kim loại lỏng"], a: 1, e: "Chỉ 11 nucleon mà to gần bằng ²⁰⁸Pb." },
          { q: "Mọi hạt nhân đều tròn.", tf: false, e: "Phần lớn hạt nhân ở giữa các số ma thuật bị biến dạng, thường là thuôn dài." },
          { q: "Trạng thái Hoyle quan trọng vì nó giúp tạo ra:", o: ["hydrogen", "carbon trong các ngôi sao", "vàng", "neutron"], a: 1, e: "Nó làm phản ứng ba alpha nhanh lên rất nhiều." },
          { q: "Dãy bậc năng lượng 0⁺, 2⁺, 4⁺, 6⁺ đều đặn là dấu hiệu của:", o: ["hạt nhân quay", "hạt nhân bền tuyệt đối", "phân rã beta", "electron nhảy lớp"], a: 0, e: "Hạt nhân biến dạng quay như con quay, cho các bậc tỉ lệ với J(J + 1)." },
          { q: "Liên kết Borromean nghĩa là:", o: ["ba phần dính nhau, nhưng từng đôi thì không", "hai proton dính nhau", "liên kết hoá học", "liên kết với electron"], a: 0, e: "Giống ba vòng Borromeo: gỡ một vòng thì hai vòng kia rời ra." }
        ]
      },
      /* 10 */
      {
        title: "Phóng xạ: tất cả các kiểu phân rã đã thấy", level: "PT", min: 12, tags: "phong xa alpha beta gamma bat electron tu phan hach phat proton neutron cum hai beta Becquerel Curie",
        lead: "Hạt nhân kém bền tìm mọi cách để bền hơn. Đến nay con người đã thấy hơn một chục cách.",
        body: `
${moi(["<b>Phóng xạ</b> (radioactivity): hạt nhân tự biến đổi và nhả hạt hoặc ánh sáng.", "<b>Hạt nhân mẹ, hạt nhân con</b> (parent, daughter): trước và sau phân rã."])}
<h2>1. Khởi đầu</h2>
<p>1896: Henri <b>Becquerel</b> để muối uranium cạnh phim ảnh trong ngăn kéo, phim bị đen. 1898: Marie và Pierre <b>Curie</b> tìm ra polonium và radium. Rutherford đặt tên tia α và β, còn γ do Villard tìm ra năm 1900. 1934: Irène và Frédéric <b>Joliot-Curie</b> lần đầu tạo ra chất phóng xạ nhân tạo.</p>
${ph(["becq", "becqplate"], "Phát hiện ra phóng xạ, 1896.", ["Henri Becquerel", "Tấm phim của ông: muối uranium tự in vết lên phim trong bóng tối"], "small")}
${ph(["curies", "irene"], "Hai thế hệ nhà Curie.", ["Pierre và Marie Curie trong phòng thí nghiệm", "Irène, con gái họ, người cùng chồng tạo ra chất phóng xạ nhân tạo đầu tiên"], "small")}
<h2>2. Bảng đầy đủ</h2>
<table><tr><th>Kiểu</th><th>Thay đổi</th><th>Ví dụ</th></tr>
<tr><td><b>Alpha</b> (α)</td><td>Z − 2, A − 4</td><td>²³⁸U → ²³⁴Th</td></tr>
<tr><td><b>Beta trừ</b> (β⁻)</td><td>Z + 1; n → p + e⁻ + ν̄</td><td>¹⁴C → ¹⁴N</td></tr>
<tr><td><b>Beta cộng</b> (β⁺)</td><td>Z − 1; p → n + e⁺ + ν</td><td>¹⁸F → ¹⁸O</td></tr>
<tr><td><b>Bắt electron</b> (electron capture)</td><td>Z − 1; p + e⁻ → n + ν</td><td>⁷Be → ⁷Li</td></tr>
<tr><td><b>Gamma & biến đổi nội</b></td><td>Z, A không đổi</td><td>⁹⁹ᵐTc → ⁹⁹Tc</td></tr>
<tr><td><b>Hai beta</b> (2νββ)</td><td>Z ± 2</td><td>¹³⁶Xe, ⁷⁶Ge</td></tr>
<tr><td><b>Bắt hai electron</b></td><td>Z − 2</td><td>¹²⁴Xe (2019)</td></tr>
<tr><td><b>Beta vào trạng thái liên kết</b> (bound-state β⁻)</td><td>electron vào thẳng lớp vỏ</td><td>¹⁶³Dy bị lột hết electron (1992)</td></tr>
<tr><td><b>Tự phân hạch</b> (spontaneous fission)</td><td>vỡ làm hai mảnh lớn</td><td>²⁵²Cf</td></tr>
<tr><td><b>Phóng xạ cụm</b> (cluster decay)</td><td>nhả cả ¹⁴C, ²⁴Ne…</td><td>²²³Ra → ²⁰⁹Pb + ¹⁴C (1984)</td></tr>
<tr><td><b>Phát proton</b></td><td>Z − 1</td><td>¹⁵¹Lu (1981)</td></tr>
<tr><td><b>Phát 2, 3, 4, 5 proton</b></td><td>cạnh giàu proton</td><td>⁴⁵Fe (2p, 2002), ²⁰Al (3p, 2025), ¹⁸Mg (4p, 2021), ⁹N (5p, 2023)</td></tr>
<tr><td><b>Phát 1, 2, 4 neutron</b></td><td>cạnh giàu neutron</td><td>⁵He, ¹⁶Be (2n), ²⁸O (4n, 2023)</td></tr>
<tr><td><b>Phát hạt sau beta</b> (beta-delayed emission)</td><td>β rồi nhả n, p, α, hoặc phân hạch</td><td>⁸⁷Br → n, dùng để điều khiển lò phản ứng</td></tr></table>
${f("dec1")}
${f("dec2")}
${w("nucmap", { Z: 88, A: 223, view: "d", by: "m" }, "Màu cho biết kiểu phân rã chính. Ở vùng nặng, α và tự phân hạch chiếm chỗ.")}
<h2>3. Ai rã kiểu gì?</h2>
<ul>
<li>Thừa neutron ⇒ <b>β⁻</b>. Thừa proton ⇒ <b>β⁺</b> hoặc bắt electron.</li>
<li>Quá nặng ⇒ <b>α</b> hoặc tự phân hạch.</li>
<li>Vượt qua đường giới hạn ⇒ nhả thẳng proton hoặc neutron.</li></ul>
${f("whichd")}
<h2>4. Luật bất di bất dịch</h2>
<p>Trong mọi phân rã, số nucleon A, điện tích, năng lượng, động lượng và số lepton đều được <b>bảo toàn</b>. Nhờ vậy ta viết được phương trình: tổng số ở trên và ở dưới hai vế phải bằng nhau.</p>
${f("cons")}`,
        key: ["α: Z − 2, A − 4. β⁻: Z + 1. β⁺ và bắt electron: Z − 1. γ: không đổi.", "Còn có: hai beta, tự phân hạch, phóng xạ cụm, phát proton, phát neutron, phát hạt sau beta.", "Thừa neutron thì β⁻; thừa proton thì β⁺ hoặc bắt electron; quá nặng thì α hoặc phân hạch.", "A và điện tích luôn được bảo toàn."],
        quiz: [
          { q: "²²⁶Ra (Z = 88) phóng xạ α. Hạt nhân con có số proton là:", num: 86, tol: 0, e: "α mang đi 2 proton: 88 − 2 = 86, là radon ²²²Rn." },
          { q: "¹⁴C thừa neutron nên phân rã kiểu:", o: ["α", "β⁻", "β⁺", "tự phân hạch"], a: 1, e: "Một neutron thành proton: ¹⁴C → ¹⁴N + e⁻ + ν̄." },
          { q: "Trong bắt electron, hạt nhân:", o: ["nhả một electron", "nuốt một electron của nguyên tử, proton thành neutron", "nhả hạt α", "không đổi Z"], a: 1, e: "p + e⁻ → n + ν, nên Z giảm 1." },
          { q: "Khi ²³⁸U qua một lần α rồi hai lần β⁻, số khối là:", num: 234, tol: 0, e: "α giảm A đi 4, β không đổi A: 238 − 4 = 234." },
          { q: "Phóng xạ γ làm thay đổi nguyên tố.", tf: false, e: "Gamma chỉ mang năng lượng đi; Z và A giữ nguyên." }
        ]
      },
      /* 11 */
      {
        title: "Chu kì bán rã, hoạt độ & chuỗi phân rã", level: "PT", min: 11, tags: "chu ki ban ra hoat do becquerel curie chuoi phan ra uranium thorium neptunium can bang phong xa Te-128 Xe-124",
        lead: "Không ai biết một hạt nhân sẽ rã lúc nào. Nhưng với hàng tỉ hạt nhân, con số chính xác đến lạ.",
        body: `
${moi(["<b>Chu kì bán rã T½</b> (half-life): thời gian để một nửa số hạt nhân phân rã.", "<b>Hoạt độ</b> (activity): số phân rã mỗi giây; đơn vị <b>becquerel</b> (Bq) = 1 phân rã/giây.", "<b>Chuỗi phân rã</b> (decay chain): hạt nhân con lại phóng xạ, cứ thế nối tiếp."])}
<h2>1. Ngẫu nhiên từng hạt, đều đặn cả đám</h2>
${w("halflife", {})}
<div class="eq">N = N₀·(½)<sup>t/T½</sup> = N₀·e<sup>−λt</sup> &nbsp;&nbsp; λ = ln 2 / T½ &nbsp;&nbsp; A = λN</div>
<p>Đơn vị cũ: 1 <b>curie</b> (Ci) = 3,7×10¹⁰ Bq, xấp xỉ hoạt độ của 1 gam radium-226. Cơ thể một người lớn có khoảng 8 000 Bq, chủ yếu từ ⁴⁰K và ¹⁴C.</p>
${f("bqb")}
<h2>2. Khoảng thời gian rộng nhất trong khoa học</h2>
<table><tr><th>Hạt nhân</th><th>T½</th></tr>
<tr><td>⁵H, ⁷H và vài hạt nhân cực lạ</td><td>cỡ 10⁻²² s</td></tr>
<tr><td>⁸Be</td><td>≈ 8×10⁻¹⁷ s</td></tr>
<tr><td>²¹⁴Po</td><td>≈ 0,16 ms</td></tr>
<tr><td>¹³¹I</td><td>8 ngày</td></tr>
<tr><td>¹⁴C</td><td>≈ 5 700 năm</td></tr>
<tr><td>²³⁸U</td><td>4,46 tỉ năm, gần bằng tuổi Trái Đất</td></tr>
<tr><td>²⁰⁹Bi</td><td>≈ 2×10¹⁹ năm</td></tr>
<tr><td>¹²⁴Xe</td><td>≈ 10²² năm, phân rã hiếm nhất từng đo trực tiếp</td></tr>
<tr><td>¹²⁸Te</td><td>≈ 2×10²⁴ năm, suy ra từ đá cổ</td></tr></table>
${f("tscale")}
<p>Vũ trụ mới 1,4×10¹⁰ tuổi. Làm sao đo được 10²² năm? Không cần chờ: lấy thật nhiều nguyên tử (vài tấn xenon) và đếm vài lần phân rã.</p>
<h2>3. Bốn gia đình lớn</h2>
<p>Phân rã α giảm A đi 4, β giữ nguyên A. Vì vậy các hạt nhân nặng chia thành đúng <b>bốn chuỗi</b>, theo số dư khi chia A cho 4.</p>
<table><tr><th>Chuỗi</th><th>Bắt đầu</th><th>Kết thúc</th></tr>
<tr><td>4n</td><td>²³²Th</td><td>²⁰⁸Pb</td></tr><tr><td>4n + 1</td><td>²³⁷Np (đã tắt trong tự nhiên)</td><td>²⁰⁵Tl</td></tr><tr><td>4n + 2</td><td>²³⁸U</td><td>²⁰⁶Pb</td></tr><tr><td>4n + 3</td><td>²³⁵U</td><td>²⁰⁷Pb</td></tr></table>
${f("fam4")}
${w("chain", { i: 0 }, "Chọn hạt nhân bắt đầu. Khí radon trong nhà bạn là một mắt xích của chuỗi ²³⁸U. (Ở bước ²³⁴Pa, phần lớn thật ra đi qua một đồng phân sống chỉ 1,2 phút.)")}
${ph("uranin", "Uraninite, một loại quặng uranium. Bên trong nó, cả chuỗi từ uranium tới chì vẫn đang chạy.", [], "small")}
<h2>4. Cân bằng trong chuỗi</h2>
<p>Khi mẹ sống lâu hơn con rất nhiều, sau một thời gian mỗi mắt xích phân rã đúng bằng tốc độ được sinh ra. Đây là <b>cân bằng thế kỉ</b> (secular equilibrium): mọi thành viên có cùng hoạt độ.</p>
${f("secul")}
<h2>5. Có thay đổi được chu kì bán rã không?</h2>
<p>Đun nóng, nén, hay phản ứng hoá học gần như không ảnh hưởng. Ngoại lệ có thật nhưng hiếm: bắt electron cần electron, nên ⁷Be đổi khoảng 1 % tuỳ hợp chất. Lột sạch electron của ¹⁸⁷Re thì T½ tụt từ 42 tỉ năm xuống khoảng 33 năm.</p>
${f("chgT")}`,
        key: ["N = N₀·(½)^(t/T½); hoạt độ A = λN, đơn vị becquerel.", "T½ trải từ cỡ 10⁻²² s tới cỡ 10²⁴ năm.", "Bốn chuỗi phân rã: 4n, 4n + 1, 4n + 2, 4n + 3; ²³⁸U dừng ở ²⁰⁶Pb.", "Nhiệt độ và hoá học hầu như không đổi được T½, trừ vài ngoại lệ liên quan đến electron."],
        quiz: [
          { q: "Sau 3 chu kì bán rã, còn lại bao nhiêu phần trăm?", num: 12.5, tol: 0.01, unit: "%", e: "(½)³ = 1/8 = 12,5 %." },
          { q: "1 Bq nghĩa là:", o: ["1 gam chất phóng xạ", "1 phân rã mỗi giây", "1 năm", "1 MeV"], a: 1, e: "Becquerel đo số phân rã mỗi giây." },
          { q: "Chuỗi ²³⁸U kết thúc ở hạt nhân bền nào?", o: ["²⁰⁶Pb", "²⁰⁸Pb", "²⁰⁹Bi", "¹⁹⁷Au"], a: 0, e: "238 = 4 × 59 + 2 và 206 = 4 × 51 + 2: cùng gia đình 4n + 2." },
          { q: "Chuỗi ²³⁸U → ²⁰⁶Pb có bao nhiêu phân rã α?", num: 8, tol: 0, e: "(238 − 206) ÷ 4 = 8. Kèm theo 6 phân rã β⁻." },
          { q: "Ta có thể nói trước chính xác lúc nào một hạt nhân cụ thể sẽ phân rã.", tf: false, e: "Không. Phân rã là ngẫu nhiên lượng tử; chỉ xác suất là biết trước." }
        ]
      }
    ]
  });
})();
