/* LỘ TRÌNH NHẬP MÔN · LỚP 1 (tiếp)
 * 1A (bài 11–18): các khái niệm nâng cao ĐÃ CHỨNG MINH – hàm sóng, số lượng tử, đối xứng C/P/T, lực yếu,
 *    QED/QCD/điện–yếu & giản đồ Feynman, vườn thú hadron, công cụ khám phá, danh mục toàn bộ khái niệm.
 * 1B: CHƯA CHỨNG MINH – câu hỏi mở, giả thuyết về hạt mới, giả thuyết về khung lí thuyết, danh mục.
 * Số liệu hạt đối chiếu với bảng khối lượng – độ rộng của Particle Data Group (Review of Particle Physics, bản 2026). */
(function () {
  var Chem = window.Chem, w = Chem.w, f = Chem.f, ph = Chem.ph;
  var OK = '<span class="st st-ok">Đã xác nhận</span>',
    MID = '<span class="st st-mid">Có bằng chứng gián tiếp</span>',
    HYP = '<span class="st st-hyp">Giả thuyết</span>',
    OPEN = '<span class="st st-q">Chưa có lời giải</span>',
    NO = '<span class="st st-no">Phần lớn đã bị loại</span>';
  var HY = Chem.HYPO, H = HY.list; // danh mục giả thuyết: js/content/hypo.js
  function moi(items) {
    return '<div class="callout new"><b>🆕 Từ mới trong bài</b><ul>' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>";
  }

  /* ======================= LỚP 1A – phần nâng cao (đã chứng minh) ======================= */
  Chem.extendChapter("hatcoban", [
    /* ---------- 11 ---------- */
    {
      title: "Hàm sóng & các phương trình của lượng tử: Schrödinger, Dirac", level: "PT", min: 11,
      tags: "ham song phuong trinh Schrodinger Dirac Klein Gordon chong chap xuyen ham roi luong tu Bell Born hang so Planck de Broglie spin thong ke",
      lead: "Bài 9 cho biết luật chơi; bài này cho biết “công thức” đằng sau: một hàm toán học mô tả mọi thứ ta có thể biết về một hạt, và những phương trình điều khiển nó.",
      body: `
${moi(["<b>Hàm sóng</b> ψ (wave function): hàm toán học chứa mọi thông tin về trạng thái của hạt.", "<b>Phương trình Schrödinger</b> (Schrödinger equation): phương trình cho biết hàm sóng thay đổi thế nào.", "<b>Chồng chập</b> (superposition): hạt có thể ở “nhiều trạng thái cùng lúc” cho đến khi được đo.", "<b>Xuyên hầm</b> (tunnelling): hạt đi qua được rào chắn mà theo vật lí cổ điển nó không đủ sức vượt.", "<b>Rối lượng tử</b> (entanglement): hai hạt chia chung một hàm sóng dù ở xa nhau."])}
<h2>1. Hàm sóng và xác suất</h2>
<p>Năm 1926, Erwin Schrödinger mô tả electron bằng một <b>hàm sóng</b> ψ. Cùng năm, Max Born chỉ ra ý nghĩa của nó: <b>|ψ|²</b> (bình phương độ lớn) cho biết <b>xác suất</b> tìm thấy hạt ở mỗi nơi ${OK}. Đám mây orbital bạn thấy ở bài 9 chính là hình vẽ của |ψ|².</p>
${ph("schr", "Erwin Schrödinger, 1933.", [], "small")}
${f("psi")}
${w("orbital", { orb: "2p_z" }, "Orbital 2p của hydrogen: hai thuỳ là nơi |ψ|² lớn; mặt phẳng giữa là nơi xác suất bằng 0. Màu khác nhau = ψ mang dấu khác nhau.")}
<h2>2. Phương trình Schrödinger</h2>
<p class="eq">iħ ∂ψ/∂t = Ĥψ</p>
<p>Đọc nôm na: “năng lượng của hệ quyết định hàm sóng thay đổi theo thời gian thế nào”. Với trạng thái không đổi theo thời gian, phương trình thành <b>Ĥψ = Eψ</b>. Giải nó cho nguyên tử hydrogen ra đúng các mức năng lượng đo được ${OK}:</p>
<p class="eq">Eₙ = −13,6 eV / n²  (n = 1, 2, 3…)</p>
<p>Vì sao năng lượng chỉ nhận những giá trị rời rạc? Giống dây đàn guitar: dây bị giữ hai đầu chỉ rung được những nốt nhất định. Electron bị hạt nhân “giữ” nên sóng của nó cũng chỉ có những kiểu rung nhất định – đó là nguồn gốc của các lớp electron và của toàn bộ hoá học (lớp 3).</p>
${f("guitar")}
${f("levels")}
<h2>3. Những hằng số và hệ thức nền</h2>
<table><tr><th>Hệ thức</th><th>Ý nghĩa</th></tr>
<tr><td>h = 6,626 070 15×10⁻³⁴ J·s (hằng số Planck); ħ = h/2π</td><td>“cỡ hạt” của mọi hiệu ứng lượng tử</td></tr>
<tr><td>E = h·f</td><td>năng lượng một photon tỉ lệ với tần số ánh sáng (Planck 1900, Einstein 1905)</td></tr>
<tr><td>λ = h/p</td><td>mọi hạt có bước sóng de Broglie (1924); hạt càng nhanh, bước sóng càng ngắn</td></tr>
<tr><td>Δx·Δp ≥ ħ/2</td><td>nguyên lí bất định Heisenberg (1927)</td></tr></table>
${f("ehf")}
${f("dbro")}
<h2>4. Chồng chập và phép đo</h2>
<p>Hàm sóng có thể là tổng của nhiều trạng thái – ví dụ spin vừa “lên” vừa “xuống”. Khi đo, ta chỉ nhận được <b>một</b> kết quả, với xác suất do |ψ|² quy định ${OK}. Máy tính lượng tử khai thác chính sự chồng chập này. (Còn <i>bản chất</i> của việc “đo làm hàm sóng chọn một kết quả” là gì thì vẫn là câu hỏi mở – phần 1B.)</p>
${f("superp")}
<h2>5. Xuyên hầm</h2>
<p>Sóng không dừng đột ngột ở bức tường mà “rò” sang bên kia một chút. Vì thế hạt có xác suất nhỏ xuất hiện ở phía bên kia một rào chắn mà lẽ ra nó không đủ năng lượng vượt qua ${OK}. Xuyên hầm giải thích phân rã alpha (Gamow, 1928), giúp Mặt Trời tổng hợp hạt nhân ở nhiệt độ “thấp” hơn mức cổ điển đòi hỏi, và là nguyên lí của kính hiển vi quét xuyên hầm (1981) – thiết bị đầu tiên chụp được từng nguyên tử trên bề mặt.</p>
${f("tunnel")}
${ph("corral", "“Hàng rào lượng tử”: mỗi đỉnh nhọn là một nguyên tử cobalt, xếp thành hình elip trên mặt đồng, đo bằng kính hiển vi quét xuyên hầm. Các gợn bên trong là sóng của electron. (Màu do máy tính thêm vào.)")}
<h2>6. Phương trình Dirac: thêm thuyết tương đối</h2>
<p>Phương trình Schrödinger không tính tới thuyết tương đối của Einstein. Năm 1928, Paul Dirac viết phương trình cho electron chuyển động nhanh. Từ đó <b>tự động</b> xuất hiện hai điều: electron phải có spin ½, và phải tồn tại phản electron (positron, tìm thấy 1932) ${OK}. Hạt spin 0 được mô tả bằng phương trình Klein–Gordon.</p>
${ph("dirac", "Paul Dirac, 1933.", [], "small")}
${f("dirac")}
<h2>7. Rối lượng tử</h2>
<p>Hai hạt sinh ra cùng nhau có thể chia chung một hàm sóng: đo hạt này lập tức cho biết kết quả đo hạt kia, dù chúng cách nhau rất xa. Năm 1964, John Bell đưa ra một bất đẳng thức để phân biệt điều này với “thông tin giấu sẵn từ đầu”. Các thí nghiệm của Clauser, Aspect (1982), Zeilinger và thí nghiệm không kẽ hở năm 2015 cho thấy tự nhiên vi phạm bất đẳng thức Bell – rối lượng tử là thật ${OK} (giải Nobel 2022). Nhưng rối lượng tử <b>không</b> cho phép gửi tin nhanh hơn ánh sáng.</p>
${f("entang")}
<h2>8. Spin và thống kê</h2>
<p>Định lí spin – thống kê (Pauli, 1940) chứng minh: hạt spin bán nguyên (½, 3/2…) bắt buộc là fermion, tuân nguyên lí Pauli; hạt spin nguyên (0, 1, 2) bắt buộc là boson ${OK}. Đây là lí do sâu xa vì sao electron xếp lớp còn photon thì tụ được thành tia laser.</p>
${f("spinst")}`,
      key: ["Hàm sóng ψ mô tả trạng thái hạt; |ψ|² là xác suất (Born 1926).", "Phương trình Schrödinger cho năng lượng rời rạc, ví dụ hydrogen Eₙ = −13,6 eV/n².", "h = 6,626×10⁻³⁴ J·s; E = hf; λ = h/p; Δx·Δp ≥ ħ/2.", "Chồng chập, xuyên hầm, rối lượng tử (thí nghiệm Bell, Nobel 2022) đều đã được xác nhận.", "Phương trình Dirac (1928) dự đoán spin ½ và phản vật chất; định lí spin – thống kê nối spin với fermion/boson."],
      quiz: [
        { q: "|ψ|² (bình phương độ lớn hàm sóng) cho biết điều gì?", o: ["Khối lượng của hạt", "Xác suất tìm thấy hạt ở mỗi vị trí", "Điện tích của hạt", "Tốc độ ánh sáng"], a: 1, e: "Theo Max Born (1926), |ψ|² là mật độ xác suất – chính là “đám mây” orbital." },
        { q: "Năng lượng electron của nguyên tử hydrogen ở mức n = 2 là bao nhiêu eV? (Eₙ = −13,6/n²)", num: -3.4, tol: 0.02, unit: "eV", e: "E₂ = −13,6 / 2² = −13,6 / 4 = −3,4 eV." },
        { q: "Phương trình Dirac (1928) dẫn tới dự đoán bất ngờ nào?", o: ["Hạt nhân có proton", "Tồn tại phản vật chất (positron)", "Ánh sáng là sóng", "Có 118 nguyên tố"], a: 1, e: "Phương trình có nghiệm “thừa” ứng với hạt giống electron nhưng mang điện dương – positron, tìm thấy năm 1932." },
        { q: "Nhờ xuyên hầm, hạt có thể xuất hiện ở bên kia một rào chắn dù không đủ năng lượng vượt qua theo vật lí cổ điển.", tf: true, e: "Đúng – giải thích phân rã alpha, phản ứng trong Mặt Trời và kính hiển vi quét xuyên hầm." },
        { q: "Rối lượng tử cho phép gửi tin nhắn nhanh hơn ánh sáng.", tf: false, e: "Không. Kết quả đo ở mỗi bên vẫn ngẫu nhiên; chỉ khi so sánh (qua kênh thông thường) mới thấy tương quan." }
      ]
    },
    /* ---------- 12 ---------- */
    {
      title: "Số lượng tử & các định luật bảo toàn", level: "PT", min: 10,
      tags: "so luong tu bao toan dien tich so baryon so lepton vi so la isospin dinh li Noether doi xung",
      lead: "Mỗi hạt mang một bộ “nhãn” số. Có những nhãn mà tổng của chúng không bao giờ thay đổi – nhờ đó ta biết phản ứng nào xảy ra được và phản ứng nào bị cấm.",
      body: `
${moi(["<b>Số lượng tử</b> (quantum number): một “nhãn” số của hạt, như điện tích hay spin.", "<b>Số baryon</b> (baryon number) B: quark +⅓, phản quark −⅓, nên proton và neutron có B = +1.", "<b>Số lepton</b> (lepton number) L: electron, neutrino +1; phản hạt của chúng −1.", "<b>Định lí Noether</b> (Noether's theorem): mỗi đối xứng của tự nhiên sinh ra một đại lượng bảo toàn."])}
<h2>1. Những nhãn luôn được bảo toàn</h2>
<table><tr><th>Đại lượng</th><th>Ví dụ</th><th>Trạng thái</th></tr>
<tr><td>Năng lượng, động lượng, mômen động lượng</td><td>tổng trước = tổng sau trong mọi quá trình</td><td>${OK}</td></tr>
<tr><td>Điện tích Q</td><td>electron −1, proton +1</td><td>${OK}</td></tr>
<tr><td>Tích màu</td><td>hạt tự do luôn “trắng”</td><td>${OK}</td></tr>
<tr><td>Số baryon B</td><td>p, n: +1; p̄: −1; electron: 0</td><td>${OK} chưa từng thấy vi phạm</td></tr>
<tr><td>Số lepton L</td><td>e⁻, νₑ: +1; e⁺, ν̄ₑ: −1</td><td>${OK} chưa từng thấy vi phạm</td></tr></table>
${f("tags")}
<p>Số lepton còn được tính riêng cho từng loại: Lₑ (electron), L<sub>μ</sub> (muon), L<sub>τ</sub> (tau). Các số riêng này được bảo toàn trong mọi phản ứng đã quan sát – ngoại trừ khi neutrino “đổi loại” lúc bay (dao động neutrino, bài 14).</p>
${w("conserve", { r: 0 }, "Chọn một phản ứng: bảng sẽ cộng các nhãn trước và sau. Chỉ cần một dòng ❌ là phản ứng bị cấm.")}
<h2>2. Những nhãn chỉ được bảo toàn “một phần”</h2>
<p>Mỗi loại quark có nhãn riêng: <b>số lạ</b> S (quark s: −1), <b>số duyên</b> C, <b>số đáy</b> B′, <b>số đỉnh</b> T; proton và neutron còn được xem như hai trạng thái của cùng một “nucleon” qua nhãn <b>isospin</b> (Heisenberg, 1932). Lực mạnh và lực điện từ giữ nguyên các nhãn này; <b>lực yếu thì không</b> – nó đổi được loại quark ${OK}. Vì thế các hạt “lạ” sinh ra rất nhanh (lực mạnh, theo cặp) nhưng phân rã rất chậm (phải chờ lực yếu) – điều đã làm các nhà vật lí thập niên 1950 thấy “lạ”, và là nguồn gốc của cái tên.</p>
${f("strange")}
${ph("bub1", "Vết thật của hạt lạ trong buồng bọt (Berkeley, khoảng 1959): hạt Λ và phản Λ trung hoà không để lại vết, chỉ lộ ra ở những chỗ hình chữ V, nơi chúng phân rã thành các hạt mang điện. Góc phải là bản vẽ lại.", [], "mid")}
${f("isospin")}
<table><tr><th>Nhãn</th><th>Lực mạnh</th><th>Điện từ</th><th>Lực yếu</th></tr>
<tr><td>Q, B, L, năng lượng</td><td>✅</td><td>✅</td><td>✅</td></tr>
<tr><td>Loại quark (S, C, B′, T)</td><td>✅</td><td>✅</td><td>❌</td></tr>
<tr><td>Đối xứng gương P (bài 13)</td><td>✅</td><td>✅</td><td>❌</td></tr></table>
<h2>3. Định lí Noether: đối xứng ⇒ bảo toàn</h2>
<p>Năm 1918, nhà toán học Emmy Noether chứng minh một kết quả đẹp bậc nhất của vật lí ${OK}:</p>
<table><tr><th>Đối xứng (điều gì không thay đổi)</th><th>Đại lượng được bảo toàn</th></tr>
<tr><td>Định luật vật lí hôm nay giống ngày mai</td><td>năng lượng</td></tr>
<tr><td>Định luật vật lí ở đây giống ở kia</td><td>động lượng</td></tr>
<tr><td>Định luật vật lí không phụ thuộc hướng quay</td><td>mômen động lượng</td></tr>
<tr><td>Đối xứng “pha” của trường điện từ</td><td>điện tích</td></tr></table>
${ph("noether", "Emmy Noether, khoảng năm 1900.", [], "small")}
${f("noether")}
<div class="callout key"><b>Liên hệ với hoá học</b>Định luật bảo toàn khối lượng và bảo toàn nguyên tố khi cân bằng phương trình hoá học (lớp 5) là hệ quả “cỡ lớn” của các định luật này: phản ứng hoá học không đủ năng lượng để đổi proton thành neutron, nên số proton – tức nguyên tố – giữ nguyên.</div>
${f("atomsk")}`,
      key: ["Luôn bảo toàn: năng lượng, động lượng, mômen động lượng, điện tích, tích màu; số baryon và số lepton chưa từng thấy bị vi phạm.", "Số lepton riêng từng loại (Lₑ, L<sub>μ</sub>, L<sub>τ</sub>) bảo toàn, trừ dao động neutrino.", "Loại quark (lạ, duyên, đáy, đỉnh) được lực mạnh và điện từ giữ nguyên, lực yếu thì đổi được.", "Định lí Noether (1918): mỗi đối xứng ứng với một đại lượng bảo toàn."],
      quiz: [
        { q: "Số baryon của proton bằng bao nhiêu?", num: 1, tol: 0, e: "Proton gồm 3 quark, mỗi quark +⅓ ⇒ B = +1." },
        { q: "Vì sao chưa từng thấy p → e⁺ + γ, dù điện tích vẫn cân bằng (+1 = +1)?", o: ["Vì vi phạm bảo toàn số baryon và số lepton", "Vì photon quá nặng", "Vì positron không tồn tại", "Vì proton không mang điện"], a: 0, e: "Trước: B = 1, L = 0. Sau: B = 0, L = −1. Hai nhãn đều không cân bằng." },
        { q: "Trong n → p + e⁻ + ?, hạt còn thiếu là:", o: ["Photon", "Neutrino electron νₑ", "Phản neutrino electron ν̄ₑ", "Positron"], a: 2, e: "Trước L = 0; e⁻ có L = +1 nên cần một hạt L = −1 và không mang điện: phản neutrino electron." },
        { q: "Lực yếu có thể thay đổi số lạ (đổi quark s thành quark u).", tf: true, e: "Đúng – vì vậy các hạt lạ phân rã chậm: chúng phải chờ lực yếu." },
        { q: "Theo định lí Noether, bảo toàn năng lượng gắn với đối xứng nào?", o: ["Định luật vật lí không đổi theo thời gian", "Không gian ba chiều", "Đối xứng gương", "Hạt và phản hạt"], a: 0, e: "Định luật vật lí hôm nay giống ngày mai (đối xứng tịnh tiến thời gian) ⇒ năng lượng được bảo toàn." }
      ]
    },
    /* ---------- 13 ---------- */
    {
      title: "Đối xứng C, P, T – và khi tự nhiên phá vỡ chúng", level: "PT", min: 9,
      tags: "doi xung chan le P lien hop dien tich C dao thoi gian T vi pham CP dinh li CPT Wu Lee Yang kaon",
      lead: "Thế giới trong gương có cư xử y hệt thế giới thật không? Phản vật chất có phải bản sao hoàn hảo của vật chất? Câu trả lời đã làm chấn động vật lí năm 1957 và 1964.",
      body: `
${moi(["<b>P – đối xứng chẵn lẻ</b> (parity): lật mọi thứ như nhìn trong gương.", "<b>C – liên hợp điện tích</b> (charge conjugation): đổi mọi hạt thành phản hạt.", "<b>T – đảo thời gian</b> (time reversal): cho “cuộn phim” chạy ngược.", "<b>Định lí CPT</b> (CPT theorem): làm cả ba phép cùng lúc thì định luật vật lí luôn giữ nguyên."])}
<h2>1. Gương bị vỡ (1956–1957)</h2>
<p>Trước 1956, ai cũng tin tự nhiên không phân biệt trái – phải. Tsung-Dao Lee và Chen-Ning Yang nhận ra chưa ai kiểm tra điều đó với lực yếu. Năm 1957, bà Ngô Kiện Hùng (Chien-Shiung Wu) làm lạnh cobalt-60 trong từ trường: electron phân rã beta bay ra <b>ưu tiên một phía</b> – thế giới trong gương sẽ cho kết quả ngược lại. Lực yếu <b>vi phạm đối xứng P</b> ${OK}. Lee và Yang nhận giải Nobel ngay năm đó.</p>
${ph("wu", "Ngô Kiện Hùng (Chien-Shiung Wu).", [], "small")}
${f("wu")}
<p>Hệ quả: neutrino luôn “xoay trái” (spin ngược chiều chuyển động), phản neutrino luôn “xoay phải” ${OK} (đo năm 1958). Lực yếu chỉ tác dụng lên hạt “xoay trái”.</p>
${f("helic")}
<h2>2. CP – và vết nứt thứ hai (1964)</h2>
${f("cpsq")}
<p>Lực yếu cũng vi phạm C. Người ta hi vọng ít nhất <b>CP</b> (đổi hạt thành phản hạt <i>và</i> soi gương) được giữ nguyên. Năm 1964, James Cronin và Val Fitch phát hiện kaon trung hoà vi phạm CP một chút ${OK} (Nobel 1980). Sau đó vi phạm CP được thấy ở meson B (2001), meson D (2019) và cả ở baryon (2025) ${OK}. Trong Mô hình Chuẩn, vi phạm CP đến từ một “pha” trong ma trận CKM (bài 14).</p>
${f("kaon")}
<h2>3. T và định lí CPT</h2>
<p>Vi phạm đối xứng đảo thời gian T được đo trực tiếp năm 2012 ở meson B ${OK}. Nhưng <b>CPT</b> – làm cả ba phép cùng lúc – được một định lí toán học bảo đảm cho mọi lí thuyết lượng tử tuân theo thuyết tương đối. Hệ quả: hạt và phản hạt có <b>khối lượng và thời gian sống đúng bằng nhau</b>. Thí nghiệm kiểm tra rất gắt gao: phổ của phản hydrogen trùng với hydrogen tới vài phần nghìn tỉ; tỉ số điện tích/khối lượng của proton và phản proton bằng nhau tới vài chục phần nghìn tỉ ${OK}. Chưa từng thấy vi phạm CPT.</p>
${f("trev")}
${f("cpt")}
<table><tr><th>Phép</th><th>Lực mạnh</th><th>Điện từ</th><th>Lực yếu</th></tr>
<tr><td>P</td><td>✅</td><td>✅</td><td>❌ (tối đa)</td></tr>
<tr><td>C</td><td>✅</td><td>✅</td><td>❌ (tối đa)</td></tr>
<tr><td>CP và T</td><td>✅</td><td>✅</td><td>❌ (rất nhỏ)</td></tr>
<tr><td>CPT</td><td>✅</td><td>✅</td><td>✅</td></tr></table>
<div class="callout key"><b>Vì sao điều này quan trọng?</b>Năm 1967, Andrei Sakharov chỉ ra: muốn vũ trụ sinh ra nhiều vật chất hơn phản vật chất thì cần vi phạm CP. Vi phạm CP là có thật – nhưng mức đo được trong Mô hình Chuẩn quá nhỏ để giải thích lượng vật chất ta thấy. Phần còn thiếu là câu hỏi mở ở phần 1B.</div>
${f("sakh")}`,
      key: ["P: gương; C: hạt ↔ phản hạt; T: đảo thời gian.", "Lực yếu vi phạm P (Wu, 1957) và C; neutrino luôn xoay trái.", "Vi phạm CP: kaon 1964, meson B 2001, meson D 2019, baryon 2025; vi phạm T đo trực tiếp 2012.", "CPT luôn được bảo toàn (định lí CPT): hạt và phản hạt có cùng khối lượng, thời gian sống."],
      quiz: [
        { q: "Thí nghiệm của bà Ngô Kiện Hùng (Wu) năm 1957 cho thấy điều gì?", o: ["Lực yếu vi phạm đối xứng gương (P)", "Electron có spin", "Proton gồm 3 quark", "Ánh sáng có hạt"], a: 0, e: "Electron từ cobalt-60 bay ưu tiên về một phía – thế giới trong gương sẽ khác." },
        { q: "Phép biến đổi C làm gì?", o: ["Soi gương", "Đổi mọi hạt thành phản hạt", "Đảo chiều thời gian", "Đổi màu quark"], a: 1, e: "C – liên hợp điện tích – đổi hạt thành phản hạt (electron ↔ positron…)." },
        { q: "Vi phạm CP được phát hiện đầu tiên (1964) ở hạt nào?", o: ["Electron", "Proton", "Kaon trung hoà", "Photon"], a: 2, e: "Cronin và Fitch thấy kaon trung hoà dài sống đôi khi phân rã thành hai pion – điều CP cấm." },
        { q: "Theo định lí CPT, hạt và phản hạt có khối lượng đúng bằng nhau.", tf: true, e: "Đúng – và thí nghiệm xác nhận tới mức vài phần nghìn tỉ." },
        { q: "Lực mạnh và lực điện từ cũng vi phạm đối xứng gương như lực yếu.", tf: false, e: "Không – chỉ lực yếu vi phạm P. Vì vậy phân tử thuận tay và ngược tay có cùng năng lượng trong hoá học thông thường." }
      ]
    },
    /* ---------- 14 ---------- */
    {
      title: "Lực yếu chi tiết: phân rã beta, W, Z & sự trộn loại hạt", level: "DC", min: 11,
      tags: "luc yeu phan ra beta W Z dong mang dien dong trung hoa Fermi CKM Cabibbo Kobayashi Maskawa PMNS dao dong neutrino goc Weinberg pha vo doi xung",
      lead: "Lực yếu là lực duy nhất biến được một loại hạt thành loại khác. Nó làm Mặt Trời sáng, làm carbon-14 phân rã, và giữ chìa khoá của câu chuyện vật chất – phản vật chất.",
      body: `
${moi(["<b>Dòng mang điện</b> (charged current): tương tác qua W⁺/W⁻, đổi loại hạt và điện tích.", "<b>Dòng trung hoà</b> (neutral current): tương tác qua Z, không đổi loại hạt.", "<b>Ma trận CKM</b> (CKM matrix): bảng số cho biết quark loại này biến thành loại kia dễ đến đâu.", "<b>Phá vỡ đối xứng tự phát</b> (spontaneous symmetry breaking): định luật có đối xứng nhưng trạng thái thực tế thì không."])}
<h2>1. Ba kiểu phân rã beta</h2>
<table><tr><th>Kiểu</th><th>Ở cấp nucleon</th><th>Ở cấp quark</th></tr>
<tr><td>β⁻</td><td>n → p + e⁻ + ν̄ₑ</td><td>d → u + W⁻, rồi W⁻ → e⁻ + ν̄ₑ</td></tr>
<tr><td>β⁺ (trong hạt nhân)</td><td>p → n + e⁺ + νₑ</td><td>u → d + W⁺, rồi W⁺ → e⁺ + νₑ</td></tr>
<tr><td>Bắt electron</td><td>p + e⁻ → n + νₑ</td><td>u + e⁻ → d + νₑ (qua W)</td></tr></table>
${f("beta3")}
${w("feynman", { d: "beta", only: ["beta", "z", "qed"] }, "Giản đồ Feynman của phân rã beta: quark d phát ra W⁻ và hoá thành quark u.")}
<h2>2. Vì sao lực yếu “yếu”?</h2>
<p>Năm 1933, Enrico Fermi viết lí thuyết đầu tiên của phân rã beta với một hằng số G<sub>F</sub> ≈ 1,166×10⁻⁵ GeV⁻². Ngày nay ta hiểu: lực yếu không thật sự yếu, mà hạt truyền của nó – <b>W (80,4 GeV)</b> và <b>Z (91,2 GeV)</b> – <b>rất nặng</b>. Hạt ảo nặng chỉ “mượn” được năng lượng trong thời gian cực ngắn, nên lực chỉ với tới khoảng 10⁻¹⁸ m và hiếm khi tác dụng ở năng lượng thấp. Ở năng lượng cỡ 100 GeV, lực yếu mạnh ngang lực điện từ ${OK}.</p>
${f("heavyw")}
<h2>3. Dòng mang điện và dòng trung hoà</h2>
<p>Trao đổi W đổi loại hạt và chuyển điện tích (phân rã beta). Trao đổi Z thì không đổi gì cả – neutrino có thể chỉ “va” vào electron rồi bay tiếp. Dòng trung hoà được phát hiện năm 1973 ở CERN; chính W và Z được tìm thấy năm 1983 ${OK} (Nobel 1984). Máy LEP sau đó tạo ra hàng triệu hạt Z và đo các tính chất của lực yếu cực kì chính xác.</p>
${f("ccnc")}
${ph("garg", "Bằng chứng đầu tiên của dòng trung hoà (buồng bọt Gargamelle, CERN 1973): một neutrino vô hình đến từ phía dưới, va vào một electron rồi bay tiếp. Vết sáng dài chạy dọc ảnh là của electron bị va; các nhánh xoắn là electron và positron sinh thêm.", [], "mid")}
<h2>4. Quark trộn lẫn: ma trận CKM</h2>
<p>Khi phát ra W, quark u không nhất thiết biến thành d; đôi khi nó biến thành s, hiếm hơn thành b. Năm 1963, Nicola Cabibbo mô tả điều này bằng một góc trộn (≈ 13°). Năm 1973, Makoto Kobayashi và Toshihide Maskawa mở rộng thành ma trận 3×3 và chỉ ra: muốn có vi phạm CP thì <b>phải có ít nhất 3 thế hệ quark</b> – khi đó mới biết 2 thế hệ. Quark b (1977) và t (1995) được tìm thấy đúng như vậy ${OK} (Nobel 2008).</p>
${f("ckm")}
<h2>5. Neutrino trộn lẫn: ma trận PMNS và dao động</h2>
<p>Với lepton cũng có một bảng trộn tương tự (ma trận PMNS). Hệ quả: neutrino sinh ra là loại electron có thể đến nơi dưới dạng loại muon hay tau. Super-Kamiokande (1998, neutrino từ khí quyển) và SNO (2001, neutrino Mặt Trời) xác nhận điều này ${OK} (Nobel 2015). Dao động chỉ xảy ra nếu neutrino có khối lượng; đã đo được <i>hiệu</i> các bình phương khối lượng, nhưng chưa biết khối lượng tuyệt đối (phần 1B).</p>
${f("oscp")}
<h2>6. Điện – yếu và cơ chế Higgs</h2>
<p>Lí thuyết điện – yếu (Glashow, Weinberg, Salam) cho rằng ở năng lượng rất cao, lực điện từ và lực yếu là một, với bốn hạt truyền không khối lượng. Trường Higgs “đông cứng” lại khi vũ trụ nguội đi – <b>phá vỡ đối xứng tự phát</b>, giống như nước đông thành băng chọn một hướng tinh thể dù định luật vật lí không ưu tiên hướng nào. Kết quả: ba hạt (W⁺, W⁻, Z) trở nên nặng, một hạt (photon) vẫn không khối lượng ${OK}. Tỉ lệ pha trộn được mô tả bằng góc Weinberg, sin²θ<sub>W</sub> ≈ 0,23.</p>
${f("hat")}
<div class="callout fun"><b>Lực yếu quanh ta</b>Mặt Trời: bước p + p → ²H + e⁺ + νₑ cần lực yếu nên diễn ra rất chậm – nhờ vậy Mặt Trời cháy được hàng tỉ năm. Định tuổi bằng carbon-14 (β⁻), chụp PET (β⁺). Năm 1987, các máy dò trên Trái Đất bắt được khoảng 24 neutrino từ một siêu tân tinh cách 168 000 năm ánh sáng.</div>
${ph("sun", "Mặt Trời chụp trong tia cực tím (đài SDO của NASA, màu giả). Năng lượng của nó bắt đầu từ bước p + p chậm chạp nhờ lực yếu.", [], "mid")}
${f("sunpp")}
${ph("sn87", "Tàn dư siêu tân tinh 1987A do kính Hubble chụp. Hàng dưới: đám mảnh vụn ở giữa nở dần từ tháng 2/1994 đến tháng 2/1996.", [], "mid")}
${f("sn87")}`,
      key: ["Phân rã β⁻: d → u + W⁻ → u + e⁻ + ν̄ₑ; còn có β⁺ và bắt electron.", "Lực yếu yếu vì W (80,4 GeV) và Z (91,2 GeV) rất nặng; dòng trung hoà (1973), W và Z (1983).", "Ma trận CKM: quark trộn loại; cần ≥ 3 thế hệ để có vi phạm CP (Kobayashi – Maskawa).", "Ma trận PMNS và dao động neutrino ⇒ neutrino có khối lượng.", "Điện – yếu: trường Higgs phá vỡ đối xứng tự phát, cho W, Z khối lượng, photon vẫn không khối lượng."],
      quiz: [
        { q: "Ở cấp độ quark, phân rã β⁻ là:", o: ["u → d + W⁺", "d → u + W⁻, rồi W⁻ → e⁻ + ν̄ₑ", "Proton tách thành 3 quark", "Electron biến thành photon"], a: 1, e: "Một quark d hoá thành u bằng cách phát ra W⁻; neutron (udd) thành proton (uud)." },
        { q: "Vì sao lực yếu “yếu” ở năng lượng thấp?", o: ["Vì W và Z rất nặng nên lực có tầm cực ngắn", "Vì W và Z không tồn tại", "Vì nó chỉ tác dụng lên photon", "Vì nó bị lực hấp dẫn triệt tiêu"], a: 0, e: "Hạt truyền nặng ⇒ tầm tác dụng ~10⁻¹⁸ m; ở năng lượng ~100 GeV nó mạnh ngang lực điện từ." },
        { q: "Kobayashi và Maskawa (1973) đã dự đoán cần ít nhất 3 thế hệ quark trước khi quark b và t được tìm thấy.", tf: true, e: "Đúng – để có vi phạm CP trong ma trận trộn quark; b tìm thấy 1977, t năm 1995." },
        { q: "Khối lượng W ≈ 80,4 GeV, proton ≈ 0,938 GeV. W nặng gấp khoảng bao nhiêu lần proton? (số nguyên)", num: 86, tol: 0.03, e: "80,4 / 0,938 ≈ 85,7 ≈ 86 lần." },
        { q: "Dao động neutrino chứng tỏ điều gì?", o: ["Neutrino mang điện", "Neutrino có khối lượng (khác 0)", "Neutrino là quark", "Neutrino nhanh hơn ánh sáng"], a: 1, e: "Neutrino chỉ đổi loại khi bay nếu các trạng thái khối lượng khác nhau – tức chúng có khối lượng." }
      ]
    },
    /* ---------- 15 ---------- */
    {
      title: "Ba lí thuyết trường: QED, QCD, điện – yếu & giản đồ Feynman", level: "DC", min: 12,
      tags: "ly thuyet truong luong tu QED QCD dien yeu doi xung chuan gauge SU(3) SU(2) U(1) gian do Feynman hat ao hang so cau truc tinh te tai chuan hoa hang so chay QCD mang Casimir Lamb",
      lead: "Mô hình Chuẩn thực chất là ba lí thuyết trường lượng tử ghép lại. Bài này giới thiệu cả ba, cùng “ngôn ngữ hình vẽ” mà các nhà vật lí dùng để tính toán: giản đồ Feynman.",
      body: `
${moi(["<b>Lí thuyết trường lượng tử</b> (quantum field theory, QFT): cơ học lượng tử + thuyết tương đối + trường.", "<b>Đối xứng chuẩn</b> (gauge symmetry): đòi hỏi định luật không đổi khi “xoay pha” ở từng điểm – sinh ra các hạt truyền lực.", "<b>Giản đồ Feynman</b> (Feynman diagram): hình vẽ biểu diễn một khả năng tương tác của các hạt.", "<b>Hạt ảo</b> (virtual particle): hạt xuất hiện bên trong tương tác, không bay ra ngoài để đo được trực tiếp."])}
<h2>1. Lí thuyết trường lượng tử</h2>
<p>Như bài 7, mỗi hạt là gợn sóng của một trường. QFT là bộ toán học mô tả các trường đó, cách chúng sinh ra, huỷ đi và tác động lên nhau ${OK}. Nó giải thích vì sao mọi electron giống hệt nhau (cùng là gợn của một trường) và vì sao hạt có thể sinh ra từ năng lượng.</p>
${f("fields")}
<h2>2. Đối xứng chuẩn: lực sinh ra từ đối xứng</h2>
<p>Ý tưởng sâu sắc nhất của vật lí thế kỉ 20: nếu đòi hỏi định luật giữ nguyên khi ta “xoay pha” hàm sóng một cách <i>khác nhau ở từng điểm</i>, thì bắt buộc phải có thêm một trường để “bù” lại – và trường đó chính là một lực. Mỗi nhóm đối xứng cho một lực:</p>
${f("gauge")}
<table><tr><th>Nhóm đối xứng</th><th>Lực</th><th>Số hạt truyền</th></tr>
<tr><td>SU(3)</td><td>lực mạnh</td><td>8 gluon</td></tr>
<tr><td>SU(2) × U(1)</td><td>điện – yếu</td><td>4: W⁺, W⁻, Z, photon</td></tr></table>
<p>Mô hình Chuẩn = <b>SU(3) × SU(2) × U(1)</b> ${OK}. Hấp dẫn không nằm trong đó.</p>
${f("sm3")}
<h2>3. Giản đồ Feynman</h2>
${w("feynman", { d: "qed" }, "Chọn từng giản đồ để xem cách đọc. Mỗi hình là một “cách” để các hạt tương tác; cộng mọi cách lại sẽ ra xác suất của quá trình.")}
<p>Richard Feynman nghĩ ra các hình vẽ này năm 1948. Mỗi hình tương ứng với một biểu thức toán chính xác. Hạt ảo (đường nằm giữa hai đỉnh) không tuân theo quan hệ năng lượng – khối lượng như hạt thật và không bao giờ bay ra để máy dò bắt được, nhưng tác động của chúng đo được rất rõ ${OK}.</p>
${ph("feyn", "Richard Feynman, 1984.", [], "small")}
${f("fread")}
<h2>4. QED – điện động lực học lượng tử</h2>
<p>Lí thuyết của electron và photon, hoàn thiện cuối thập niên 1940 bởi Feynman, Schwinger, Tomonaga (Nobel 1965) và Dyson. Độ mạnh của mỗi đỉnh liên quan đến <b>hằng số cấu trúc tinh tế α ≈ 1/137,036</b>. Vì α nhỏ, các giản đồ phức tạp đóng góp rất ít và QED tính được cực kì chính xác ${OK}:</p>
<ul>
<li>Độ “nam châm” của electron: lí thuyết khớp thí nghiệm tới cỡ một phần tỉ.</li>
<li>Dịch chuyển Lamb (1947): hai mức năng lượng của hydrogen lẽ ra bằng nhau lại lệch nhau một chút – do electron tương tác với các dao động của chân không.</li>
<li>Hiệu ứng Casimir: hai tấm kim loại rất gần nhau trong chân không bị đẩy lại gần, do dao động lượng tử của trường điện từ – đo được năm 1997.</li>
</ul>
${f("lamb")}
${f("casi")}
<h2>5. QCD – sắc động lực học lượng tử</h2>
<p>Lí thuyết của quark và gluon (1973). Hằng số tương tác αₛ ≈ 0,118 ở năng lượng cỡ Z, và <b>thay đổi theo năng lượng</b>: nhỏ ở năng lượng cao (tự do tiệm cận – Gross, Politzer, Wilczek, Nobel 2004), lớn ở năng lượng thấp (giam hãm). Khi αₛ lớn, không thể tính từng giản đồ; người ta chia không – thời gian thành lưới và tính bằng siêu máy tính (<b>QCD mạng</b>, Wilson 1974) – cách này đã tính ra khối lượng proton và neutron khớp thực nghiệm ${OK}.</p>
${f("runs")}
${f("latt")}
${ph("bgp", "Siêu máy tính Blue Gene/P ở Argonne (Mỹ). Máy loại này từng được dùng cho QCD mạng.")}
<h2>6. Lí thuyết điện – yếu</h2>
<p>Glashow (1961), Weinberg (1967), Salam (1968) hợp nhất lực điện từ và lực yếu; ’t Hooft và Veltman (1971) chứng minh lí thuyết cho kết quả hữu hạn, tính được (Nobel 1999) ${OK}. Nó dự đoán dòng trung hoà, W, Z và boson Higgs – tất cả đều đã được tìm thấy (bài 14, 7).</p>
${f("ewpred")}
<h2>7. Tái chuẩn hoá và hằng số “chạy”</h2>
<p>Tính thẳng các giản đồ có vòng kín thường ra vô hạn. <b>Tái chuẩn hoá</b> là kĩ thuật gom các vô hạn đó vào vài đại lượng đo được (khối lượng, điện tích), để lại dự đoán hữu hạn và chính xác ${OK}. Hệ quả: “hằng số” tương tác thực ra phụ thuộc vào năng lượng ta dùng để đo – α của QED tăng từ 1/137 lên khoảng 1/128 ở năng lượng cỡ hạt Z.</p>
${f("screen")}`,
      key: ["QFT: mỗi hạt là gợn sóng của trường; giải thích sinh – huỷ hạt.", "Đối xứng chuẩn sinh ra lực; Mô hình Chuẩn = SU(3) × SU(2) × U(1): 8 gluon + W⁺, W⁻, Z, photon.", "Giản đồ Feynman: thời gian trái → phải, đỉnh = tương tác, đường giữa hai đỉnh = hạt ảo.", "QED (α ≈ 1/137): chính xác nhất (mômen từ electron, dịch chuyển Lamb, hiệu ứng Casimir).", "QCD: αₛ chạy theo năng lượng (tự do tiệm cận ↔ giam hãm), QCD mạng; điện – yếu (Glashow – Weinberg – Salam); tái chuẩn hoá."],
      quiz: [
        { q: "Trong giản đồ Feynman, đường lượn sóng thường biểu diễn:", o: ["Electron", "Photon (hoặc W, Z)", "Quark", "Proton"], a: 1, e: "Lượn sóng: photon, W, Z; xoắn: gluon; thẳng có mũi tên: fermion; đứt nét: Higgs." },
        { q: "Hằng số cấu trúc tinh tế α ≈ 1/? (số nguyên gần đúng)", num: 137, tol: 0.01, e: "α ≈ 1/137,036 – độ mạnh của lực điện từ ở năng lượng thấp." },
        { q: "QCD là lí thuyết của lực nào?", o: ["Lực hấp dẫn", "Lực mạnh (quark và gluon)", "Lực yếu", "Lực ma sát"], a: 1, e: "Quantum chromodynamics – “chromo” là màu, ám chỉ tích màu." },
        { q: "Hạt ảo trong giản đồ Feynman có thể bị máy dò bắt trực tiếp như hạt thật.", tf: false, e: "Không – hạt ảo chỉ tồn tại bên trong tương tác; ta chỉ đo được tác động của chúng." },
        { q: "Nhóm đối xứng của Mô hình Chuẩn là:", o: ["SU(3) × SU(2) × U(1)", "SU(5)", "Chỉ U(1)", "SO(10)"], a: 0, e: "SU(3) cho lực mạnh, SU(2) × U(1) cho điện – yếu. SU(5), SO(10) là các giả thuyết thống nhất lớn (phần 1B)." }
      ]
    },
    /* ---------- 16 ---------- */
    {
      title: "Vườn thú hadron: baryon, meson & hạt lạ thường", level: "PT", min: 10,
      tags: "hadron baryon meson con duong bat phan Gell-Mann omega cong huong isospin J/psi upsilon D B tetraquark pentaquark jet parton quark bien",
      lead: "Thập niên 1950–60, máy gia tốc tìm ra hàng trăm hạt mới đến mức người ta gọi là “vườn thú hạt”. Quark đã sắp xếp lại cả vườn thú ấy – y như bảng tuần hoàn sắp xếp các nguyên tố.",
      body: `
${moi(["<b>Baryon</b>: hadron gồm 3 quark (proton, neutron…).", "<b>Meson</b>: hadron gồm 1 quark + 1 phản quark (pion, kaon…).", "<b>Cộng hưởng</b> (resonance): hạt sống cực ngắn, chỉ thấy như một “đỉnh” trong đồ thị năng lượng.", "<b>Tia hạt</b> (jet): chùm hadron bay cùng hướng, sinh ra từ một quark hay gluon năng lượng cao."])}
<h2>1. Từ vườn thú đến trật tự</h2>
<p>Năm 1961, Murray Gell-Mann và Yuval Ne’eman sắp các hadron thành những nhóm 8 và 10 hạt theo điện tích và số lạ (“con đường bát phân”). Nhóm 10 còn thiếu một ô; Gell-Mann dự đoán hạt Ω⁻ với khối lượng và tính chất cụ thể – năm 1964 nó được tìm thấy ở Brookhaven (Mỹ) ${OK}. Giống như Mendeleev đoán trước gallium và germanium.</p>
${f("octet")}
${f("decu")}
<h2>2. Baryon tiêu biểu</h2>
<table><tr><th>Hạt</th><th>Quark</th><th>Khối lượng (MeV)</th></tr>
<tr><td>proton p, neutron n</td><td>uud, udd</td><td>938,3; 939,6</td></tr>
<tr><td>Δ (4 trạng thái)</td><td>uuu, uud, udd, ddd</td><td>1232</td></tr>
<tr><td>Λ⁰</td><td>uds</td><td>1115,7</td></tr>
<tr><td>Σ⁺, Σ⁰, Σ⁻</td><td>uus, uds, dds</td><td>1189 – 1197</td></tr>
<tr><td>Ξ⁰, Ξ⁻</td><td>uss, dss</td><td>1315; 1322</td></tr>
<tr><td>Ω⁻</td><td>sss</td><td>1672,5</td></tr>
<tr><td>Λc⁺ (duyên), Λb⁰ (đáy)</td><td>udc, udb</td><td>2286,5; 5619,6</td></tr></table>
${f("barpic")}
<h2>3. Meson tiêu biểu</h2>
<table><tr><th>Hạt</th><th>Quark</th><th>Khối lượng (MeV)</th></tr>
<tr><td>pion π⁺, π⁰, π⁻</td><td>ud̄, (uū, dd̄), dū</td><td>139,6; 135,0</td></tr>
<tr><td>kaon K⁺, K⁰</td><td>us̄, ds̄</td><td>493,7; 497,6</td></tr>
<tr><td>η, η′</td><td>trộn uū, dd̄, ss̄</td><td>547,9; 957,8</td></tr>
<tr><td>ρ, ω, φ</td><td>uū/dd̄, ss̄</td><td>775; 783; 1019</td></tr>
<tr><td>J/ψ (1974)</td><td>cc̄</td><td>3096,9</td></tr>
<tr><td>D⁰, D⁺</td><td>cū, cd̄</td><td>1864,8; 1869,7</td></tr>
<tr><td>B⁺, B⁰</td><td>ub̄, db̄</td><td>5279,4; 5279,7</td></tr>
<tr><td>Υ (1977)</td><td>bb̄</td><td>9460,4</td></tr></table>
<p class="hint">Số liệu theo bảng của Particle Data Group (bản 2026). Quark top không tạo hadron: nó phân rã trước khi kịp kết hợp.</p>
${f("mespic")}
${w("hadron", { mode: "m", q: ["u", "u", "d"] }, "Chuyển sang “quark + phản quark” để tự lắp các meson.")}
<h2>4. Cộng hưởng và độ rộng</h2>
<p>Nhiều hadron sống chỉ cỡ 10⁻²³ giây – không kịp để lại vết trong máy dò. Ta chỉ thấy chúng như một <b>đỉnh</b> khi vẽ số va chạm theo năng lượng. Đỉnh càng rộng thì hạt sống càng ngắn: thời gian sống τ ≈ ħ/Γ (Γ là độ rộng của đỉnh) ${OK}. Ví dụ Δ có Γ ≈ 117 MeV ⇒ τ ≈ 6×10⁻²⁴ s.</p>
${f("width")}
<h2>5. Hai khối lượng của một quark</h2>
<p>Quark u “trần” chỉ nặng ~2 MeV, nhưng bên trong proton nó cư xử như nặng ~300 MeV, vì kéo theo cả đám gluon và cặp quark – phản quark quanh nó. Người ta gọi hai con số này là khối lượng “dòng” và khối lượng “thành phần” ${OK}.</p>
${f("dress")}
<h2>6. Hadron lạ thường</h2>
<ul>
<li><b>Tetraquark</b> (2 quark + 2 phản quark): X(3872) thấy năm 2003; T<sub>cc</sub>⁺ năm 2021 ${OK}.</li>
<li><b>Pentaquark</b> (4 quark + 1 phản quark): LHCb công bố năm 2015 ${OK}.</li>
<li>Baryon có hai quark duyên Ξcc⁺⁺: 2017 ${OK}.</li>
<li><b>Glueball</b> (hạt chỉ gồm gluon): QCD dự đoán, có ứng viên nhưng chưa xác nhận chắc chắn – xem phần 1B.</li>
</ul>
${f("exot")}
<h2>7. Bên trong proton thật sự có gì?</h2>
<p>Bắn electron năng lượng rất cao vào proton (từ 1968) cho thấy: ngoài 3 quark “hoá trị” uud còn vô số cặp <b>quark – phản quark</b> liên tục sinh ra rồi mất đi (“biển quark”) và rất nhiều gluon. Gluon mang khoảng <b>một nửa</b> động lượng của proton ${OK}. Feynman gọi chung các thành phần này là “parton”. Khi một quark hay gluon bị đánh văng ra, nó kéo theo cặp mới và hoá thành một <b>tia hạt</b> (jet); sự kiện ba tia năm 1979 là bằng chứng gluon tồn tại.</p>
${f("sea")}
${f("jets")}
${ph("top", "Tia hạt trong dữ liệu thật: ở va chạm sinh ra quark top này (Fermilab, máy dò CDF), các vết tụ lại thành từng chùm hẹp. Mỗi chùm bắt nguồn từ một quark hay gluon.", [], "mid")}`,
      key: ["Con đường bát phân (1961) xếp hadron thành nhóm; dự đoán Ω⁻, tìm thấy 1964.", "Baryon = 3 quark (p, n, Δ, Λ, Σ, Ξ, Ω, Λc, Λb); meson = quark + phản quark (π, K, η, ρ, ω, φ, J/ψ, D, B, Υ).", "Cộng hưởng: τ ≈ ħ/Γ; khối lượng quark “dòng” ~2 MeV vs “thành phần” ~300 MeV.", "Tetraquark, pentaquark, Ξcc⁺⁺ đã quan sát; glueball chưa xác nhận.", "Trong proton: quark hoá trị, biển quark, gluon (~½ động lượng); jet."],
      quiz: [
        { q: "Hạt Ω⁻ (sss) quan trọng trong lịch sử vì:", o: ["Nó là hạt nhẹ nhất", "Gell-Mann dự đoán trước rồi mới tìm thấy (1964)", "Nó không có quark", "Nó là phản proton"], a: 1, e: "Ô trống trong nhóm 10 hạt được lấp đúng như dự đoán – chiến thắng của mô hình quark." },
        { q: "Meson gồm:", o: ["3 quark", "1 quark + 1 phản quark", "Chỉ gluon", "2 electron"], a: 1, e: "Ví dụ π⁺ = u + d̄." },
        { q: "Hạt J/ψ (1974) được tạo từ:", o: ["u ū", "c c̄", "s s̄", "b b̄"], a: 1, e: "J/ψ là quark duyên cùng phản quark duyên – bằng chứng đầu tiên của quark c." },
        { q: "Bên trong proton chỉ có đúng 3 quark và không có gì khác.", tf: false, e: "Còn có biển cặp quark – phản quark và rất nhiều gluon; gluon mang khoảng nửa động lượng proton." },
        { q: "Một “cộng hưởng” trong vật lí hạt là:", o: ["Một hạt sống cực ngắn, thấy như một đỉnh trong đồ thị năng lượng", "Một loại sóng âm", "Một nguyên tử bền", "Một loại máy gia tốc"], a: 0, e: "Đỉnh càng rộng, hạt sống càng ngắn: τ ≈ ħ/Γ." }
      ]
    },
    /* ---------- 17 ---------- */
    {
      title: "Công cụ khám phá: tia vũ trụ, máy gia tốc & máy dò", level: "PT", min: 10,
      tags: "tia vu tru Hess may gia toc may va cham LHC CERN Fermilab SLAC may do buong may buong bot ATLAS CMS Super-Kamiokande IceCube khoi luong bat bien 5 sigma tiet dien PDG",
      lead: "Không ai nhìn thấy được quark hay boson Higgs. Mọi điều trong lớp 1 được biết nhờ một số ít công cụ tài tình – và một quy tắc thống kê nghiêm khắc.",
      body: `
${moi(["<b>Tia vũ trụ</b> (cosmic rays): hạt năng lượng cao từ vũ trụ liên tục đập vào khí quyển.", "<b>Máy gia tốc</b> (particle accelerator) và <b>máy va chạm</b> (collider): tăng tốc hạt rồi cho chúng đâm nhau.", "<b>Khối lượng bất biến</b> (invariant mass): khối lượng của “hạt mẹ” tính ngược từ các mảnh phân rã.", "<b>5 sigma</b> (5σ): ngưỡng thống kê để tuyên bố một phát hiện."])}
<h2>1. Tia vũ trụ – máy gia tốc miễn phí</h2>
<p>Năm 1912, Victor Hess mang máy đo phóng xạ lên khinh khí cầu và thấy bức xạ <b>tăng</b> theo độ cao: nó đến từ vũ trụ ${OK} (Nobel 1936). Khoảng 90% tia vũ trụ là proton, khoảng 9% là hạt nhân helium. Khi đâm vào khí quyển chúng tạo “mưa” hạt thứ cấp. Positron (1932), muon (1936), pion và kaon (1947) đều được tìm thấy trong tia vũ trụ. Hạt mạnh nhất từng ghi nhận (1991) mang khoảng 3,2×10²⁰ eV – năng lượng của một quả bóng chày ném mạnh dồn vào một hạt duy nhất.</p>
${ph("hess", "Victor Hess, người tìm ra tia vũ trụ.", [], "small")}
${f("hess")}
<h2>2. Nhìn thấy vết của hạt</h2>
<table><tr><th>Máy dò</th><th>Năm</th><th>Nguyên lí</th></tr>
<tr><td>Buồng mây (Wilson)</td><td>1911</td><td>hạt mang điện để lại vệt sương trong hơi bão hoà</td></tr>
<tr><td>Nhũ tương ảnh</td><td>1940s</td><td>vết đen trên phim dày</td></tr>
<tr><td>Buồng bọt (Glaser)</td><td>1952</td><td>chuỗi bọt li ti trong chất lỏng quá nhiệt</td></tr>
<tr><td>Buồng dây (Charpak)</td><td>1968</td><td>tín hiệu điện, đọc bằng máy tính</td></tr>
<tr><td>Máy dò silicon, nhiệt lượng kế, buồng muon</td><td>nay</td><td>đo vết, năng lượng, nhận diện từng loại hạt</td></tr></table>
${ph("cosmic", "Vết thật trong một buồng mây đặt trên núi Pic du Midi (Pháp), cao 2 877 m. Hạt alpha: vệt ngắn, đậm. Proton: vệt dài, dày. Electron và muon: vệt mảnh; electron chậm thì ngoằn ngoèo.")}
${ph("bub3", "Vết hạt trong buồng bọt ở Berkeley, năm 1957. Các vòng xoắn bên trái là electron bị từ trường cuộn lại.", [], "mid")}
${f("chamb")}
<p>Đặt máy dò trong từ trường: hạt mang điện đi theo đường cong – cong về phía nào cho biết dấu điện tích, cong nhiều hay ít cho biết động lượng.</p>
${f("bfield")}
<h2>3. Máy gia tốc</h2>
<ul>
<li>1932: Cockcroft và Walton dùng proton được gia tốc để lần đầu tách hạt nhân lithium.</li>
<li>1931: Ernest Lawrence chế tạo cyclotron – cho hạt chạy vòng xoắn ốc trong từ trường.</li>
<li>Synchrotron: hạt chạy trong một vòng cố định, từ trường tăng dần theo năng lượng.</li>
<li>Máy gia tốc thẳng SLAC (Mỹ) dài 3,2 km – nơi lần đầu “thấy” quark (1968).</li>
<li>Máy va chạm: LEP (CERN, 1989–2000), Tevatron (Fermilab, tìm ra quark top 1995), <b>LHC</b> (CERN, từ 2008): vòng 27 km, năng lượng va chạm 13,6 TeV, hơn 1 200 nam châm siêu dẫn làm lạnh tới 1,9 K – lạnh hơn khoảng không vũ trụ.</li>
</ul>
${ph(["cyc4", "cyc60"], "Từ lòng bàn tay đến cả gian nhà: hai cyclotron của nhóm Ernest Lawrence ở Berkeley.", ["Một trong những chiếc đầu tiên, rộng khoảng 10 cm", "Chiếc 60 inch (≈ 1,5 m), 1939"])}
${f("cyc")}
${f("linring")}
${ph("fermilab", "Fermilab (Mỹ) nhìn từ trên cao: mỗi vòng tròn trên mặt đất nằm phía trên một vòng gia tốc.")}
<p>Máy dò khổng lồ của LHC: ATLAS (dài 46 m, nặng khoảng 7 000 tấn), CMS (khoảng 14 000 tấn), LHCb (chuyên vật chất – phản vật chất), ALICE (plasma quark – gluon).</p>
${ph("atlas", "Máy dò ATLAS khi đang lắp ráp, tháng 11/2006.", [], "mid")}
${f("onion")}
<h2>4. Bắt neutrino</h2>
<p>Neutrino gần như không tương tác nên cần máy dò khổng lồ: Super-Kamiokande (Nhật) chứa 50 000 tấn nước siêu sạch với hơn 11 000 ống nhân quang; IceCube dùng một khối băng 1 km³ ở Nam Cực; KATRIN (Đức) cân khối lượng neutrino; JUNO (Trung Quốc, bắt đầu 2025) đo thứ tự khối lượng neutrino.</p>
${f("superk")}
${ph(["pmt", "mini", "icl", "katrin"], "Những “cái bẫy” neutrino ngoài đời.", ["Ống nhân quang rộng khoảng 50 cm, loại dùng ở Super-Kamiokande", "Bên trong máy dò MiniBooNE (Mỹ)", "Trạm IceCube ở Nam Cực, đêm đông", "Phổ kế KATRIN đi qua một thị trấn Đức, 2006"])}
<h2>5. Phát hiện một hạt mới như thế nào?</h2>
${w("peak", { m: 125 }, "Mô phỏng đơn giản hoá cách tìm boson Higgs năm 2012: bấm “Thu dữ liệu” và quan sát đỉnh ở 125 GeV dần nổi lên.")}
<ul>
<li><b>Khối lượng bất biến</b>: từ năng lượng và hướng bay của các mảnh, tính ra khối lượng của hạt mẹ. Nếu có hạt thật, các va chạm sẽ dồn lại ở một giá trị – thành một đỉnh.</li>
<li><b>Nền</b>: rất nhiều va chạm bình thường cũng cho ra các mảnh giống vậy; cần thật nhiều dữ liệu để đỉnh nổi lên khỏi nhiễu.</li>
<li><b>5σ</b>: chỉ tuyên bố “phát hiện” khi xác suất đỉnh chỉ là may rủi nhỏ hơn khoảng 1 phần 3,5 triệu; 3σ chỉ được gọi là “có dấu hiệu”.</li>
<li><b>Xác nhận độc lập</b>: Higgs được công bố khi cả ATLAS và CMS – hai nhóm, hai máy dò khác nhau – cùng thấy.</li>
<li>Các đại lượng khác: <b>tiết diện</b> (khả năng xảy ra một phản ứng, đơn vị barn = 10⁻²⁸ m²), <b>độ sáng</b> (số va chạm mỗi giây), <b>tỉ lệ phân nhánh</b> (hạt phân rã theo kiểu nào bao nhiêu phần trăm).</li>
</ul>
${f("invm")}
${f("xsec")}
${f("sigma")}
<div class="callout key"><b>Nguồn số liệu chuẩn</b>Mọi khối lượng, thời gian sống trong lớp này được đối chiếu với <i>Review of Particle Physics</i> của Particle Data Group (PDG) – bộ tổng hợp quốc tế được cập nhật hai năm một lần từ mọi thí nghiệm trên thế giới.</div>`,
      key: ["Tia vũ trụ (Hess 1912): nơi tìm ra positron, muon, pion, kaon.", "Máy dò: buồng mây, nhũ tương, buồng bọt, buồng dây, silicon, nhiệt lượng kế; từ trường bẻ cong vết.", "Máy gia tốc: Cockcroft–Walton, cyclotron, synchrotron, SLAC; máy va chạm LEP, Tevatron, LHC (27 km, 13,6 TeV).", "Máy dò neutrino: Super-Kamiokande, IceCube, KATRIN, JUNO.", "Phát hiện = đỉnh khối lượng bất biến trên nền, đạt 5σ, được xác nhận độc lập."],
      quiz: [
        { q: "Ai phát hiện tia vũ trụ bằng khinh khí cầu năm 1912?", o: ["Victor Hess", "Albert Einstein", "Marie Curie", "Enrico Fermi"], a: 0, e: "Victor Hess thấy bức xạ tăng theo độ cao – nó đến từ vũ trụ." },
        { q: "Ngưỡng “5σ” nghĩa là:", o: ["Có 5 nhóm thí nghiệm xác nhận", "Xác suất kết quả chỉ là may rủi nhỏ hơn khoảng 1 phần 3,5 triệu", "Hạt nặng 5 GeV", "Đo trong 5 năm"], a: 1, e: "5σ là tiêu chuẩn rất khắt khe để tránh “phát hiện” nhầm do dao động thống kê." },
        { q: "Vòng gia tốc LHC dài khoảng bao nhiêu km?", num: 27, tol: 0.05, unit: "km", e: "Khoảng 27 km, nằm sâu khoảng 100 m dưới biên giới Pháp – Thuỵ Sĩ." },
        { q: "“Khối lượng bất biến” dùng để làm gì?", o: ["Đo khối lượng máy dò", "Tính ngược khối lượng hạt mẹ từ các mảnh phân rã", "Đo nhiệt độ nam châm", "Cân proton trên cân"], a: 1, e: "Nếu nhiều va chạm cho cùng một khối lượng bất biến, có một hạt thật nặng đúng bằng giá trị đó." },
        { q: "Positron, muon và pion đều được phát hiện lần đầu trong tia vũ trụ.", tf: true, e: "Đúng: positron 1932, muon 1936, pion 1947." }
      ]
    },
    /* ---------- 18 ---------- */
    {
      title: "Tổng kết 1A: danh mục mọi khái niệm đã chứng minh", level: "NM", min: 9,
      tags: "tong ket lop 1A danh muc khai niem da chung minh hang so co ban on tap",
      lead: "Toàn bộ những gì con người đã chứng minh ở tầng nhỏ nhất của vật chất, trên một trang. Phần chưa chứng minh nằm ngay bên dưới, ở lớp 1B.",
      body: `
<h2>1. Câu chuyện 1A trong 6 câu</h2>
<ol>
<li>Mọi vật chất đã biết được ghép từ <b>6 quark</b> và <b>6 lepton</b>, cùng phản hạt của chúng.</li>
<li>Chúng tác động lên nhau qua <b>lực mạnh, lực điện từ và lực yếu</b>, truyền bởi gluon, photon, W và Z – mô tả bằng QCD, QED và lí thuyết điện – yếu; cùng với <b>lực hấp dẫn</b>.</li>
<li><b>Trường Higgs</b> cho các hạt cơ bản khối lượng; <b>năng lượng lực mạnh</b> làm nên ≈ 99% khối lượng vật chất thường.</li>
<li>Luật chơi là <b>lượng tử</b>: hàm sóng, xác suất, chồng chập, spin, fermion – boson, nguyên lí Pauli.</li>
<li><b>Đối xứng</b> quyết định cái gì được bảo toàn (định lí Noether); lực yếu phá vỡ đối xứng gương và CP.</li>
<li>Tất cả được kiểm chứng bằng tia vũ trụ, máy gia tốc và tiêu chuẩn 5σ.</li>
</ol>
${f("map1a")}
<h2>2. Danh mục khái niệm</h2>
<table><tr><th>Nhóm</th><th>Khái niệm</th><th>Bài</th></tr>
<tr><td>Thang đo & đại lượng</td><td>luỹ thừa của 10, bậc độ lớn, khối lượng, điện tích, điện tích nguyên tố, năng lượng, E = mc², electronvolt (eV, keV, MeV, GeV, TeV)</td><td>1, 2</td></tr>
<tr><td>Lepton</td><td>electron, muon, tau, neutrino electron, neutrino muon, neutrino tau</td><td>3</td></tr>
<tr><td>Quark</td><td>up, down, strange, charm, bottom, top; điện tích +⅔/−⅓; khối lượng dòng và thành phần</td><td>4, 16</td></tr>
<tr><td>Hạt truyền lực & Higgs</td><td>photon, 8 gluon, W⁺, W⁻, Z, boson Higgs</td><td>5–7</td></tr>
<tr><td>Hadron</td><td>baryon (p, n, Δ, Λ, Σ, Ξ, Ω, Λc, Λb, Ξcc), meson (π, K, η, η′, ρ, ω, φ, J/ψ, D, B, Υ), tetraquark, pentaquark, cộng hưởng, con đường bát phân, isospin, parton, biển quark, jet</td><td>4, 16</td></tr>
<tr><td>Lực mạnh</td><td>tích màu, gluon, giam hãm, tự do tiệm cận, plasma quark – gluon, QCD, QCD mạng, khối lượng từ năng lượng</td><td>6, 15</td></tr>
<tr><td>Lực điện từ</td><td>photon, QED, hằng số cấu trúc tinh tế, dịch chuyển Lamb, hiệu ứng Casimir, dao động chân không</td><td>5, 15</td></tr>
<tr><td>Lực yếu</td><td>phân rã β⁻, β⁺, bắt electron, dòng mang điện, dòng trung hoà, hằng số Fermi, ma trận CKM, ma trận PMNS, dao động neutrino, góc Weinberg</td><td>14</td></tr>
<tr><td>Hợp nhất & khối lượng</td><td>lí thuyết điện – yếu, trường, trường Higgs, cơ chế Higgs, phá vỡ đối xứng tự phát</td><td>7, 14, 15</td></tr>
<tr><td>Lực hấp dẫn</td><td>lực hấp dẫn, sóng hấp dẫn (đo 2015)</td><td>5</td></tr>
<tr><td>Phản vật chất</td><td>phản hạt, positron, phản proton, phản neutron, phản hydrogen, huỷ cặp, tạo cặp</td><td>8</td></tr>
<tr><td>Lượng tử</td><td>lượng tử, hằng số Planck, lưỡng tính sóng – hạt, bước sóng de Broglie, hàm sóng, quy tắc Born, phương trình Schrödinger, Dirac, Klein–Gordon, chồng chập, nguyên lí bất định, xuyên hầm, rối lượng tử, bất đẳng thức Bell, spin, fermion, boson, định lí spin – thống kê, nguyên lí Pauli</td><td>9, 11</td></tr>
<tr><td>Đối xứng & bảo toàn</td><td>bảo toàn năng lượng, động lượng, mômen động lượng, điện tích, màu, số baryon, số lepton (Lₑ, L<sub>μ</sub>, L<sub>τ</sub>), số lạ/duyên/đáy/đỉnh, định lí Noether, P, C, T, vi phạm P, vi phạm CP, vi phạm T, định lí CPT, đối xứng chuẩn SU(3) × SU(2) × U(1)</td><td>12, 13, 15</td></tr>
<tr><td>Lí thuyết</td><td>lí thuyết trường lượng tử, giản đồ Feynman, hạt ảo, tái chuẩn hoá, hằng số chạy, Mô hình Chuẩn, 3 thế hệ</td><td>10, 15</td></tr>
<tr><td>Công cụ</td><td>tia vũ trụ, buồng mây, buồng bọt, máy gia tốc, cyclotron, synchrotron, máy va chạm (LEP, Tevatron, LHC), máy dò (ATLAS, CMS, LHCb, ALICE), máy dò neutrino, khối lượng bất biến, tiết diện, độ rộng, tỉ lệ phân nhánh, 5σ, PDG</td><td>17</td></tr></table>
<h2>3. Các hằng số cơ bản</h2>
<table><tr><th>Hằng số</th><th>Giá trị</th></tr>
<tr><td>Tốc độ ánh sáng c</td><td>299 792 458 m/s (chính xác theo định nghĩa)</td></tr>
<tr><td>Hằng số Planck h</td><td>6,626 070 15×10⁻³⁴ J·s (chính xác)</td></tr>
<tr><td>Điện tích nguyên tố e</td><td>1,602 176 634×10⁻¹⁹ C (chính xác)</td></tr>
<tr><td>Hằng số cấu trúc tinh tế α</td><td>≈ 1/137,036</td></tr>
<tr><td>Hằng số hấp dẫn G</td><td>≈ 6,674×10⁻¹¹ N·m²/kg²</td></tr>
<tr><td>Hằng số Fermi G<sub>F</sub></td><td>≈ 1,166×10⁻⁵ GeV⁻²</td></tr>
<tr><td>Khối lượng electron / proton / neutron</td><td>0,511 / 938,272 / 939,565 MeV</td></tr>
<tr><td>Độ dài Planck (tính từ G, ħ, c)</td><td>≈ 1,616×10⁻³⁵ m – con số đã biết; ý nghĩa “độ dài nhỏ nhất” là giả thuyết (1B)</td></tr></table>
<p>Tiếp theo, ngay bên dưới: <b>Lớp 1B – câu hỏi mở và giả thuyết</b>.</p>`,
      key: ["1A gồm: 17 hạt của Mô hình Chuẩn + phản hạt + hàng trăm hadron; 3 lí thuyết trường (QED, QCD, điện – yếu) + hấp dẫn.", "Luật lượng tử, đối xứng và định luật bảo toàn quyết định điều gì được phép xảy ra.", "Mọi điều trong 1A đã được thực nghiệm kiểm chứng, số liệu đối chiếu với PDG.", "Phần chưa chứng minh: lớp 1B."],
      quiz: [
        { q: "Thứ tự nào đi từ <b>nhỏ đến lớn</b>?", o: ["quark → proton → hạt nhân → nguyên tử", "proton → quark → nguyên tử → hạt nhân", "nguyên tử → hạt nhân → proton → quark", "quark → nguyên tử → proton → hạt nhân"], a: 0, e: "Quark ghép thành proton, proton và neutron ghép thành hạt nhân, hạt nhân giữ electron thành nguyên tử." },
        { q: "Hạt truyền lực mạnh là:", o: ["Photon", "Gluon", "Boson W", "Boson Higgs"], a: 1, e: "Gluon “dán” các quark lại với nhau." },
        { q: "Mọi khối lượng trong cơ thể bạn đều do trường Higgs trực tiếp tạo ra.", tf: false, e: "Higgs trực tiếp chỉ cho khoảng 1%; ≈ 99% là năng lượng lực mạnh bên trong proton và neutron." },
        { q: "Lực nào vi phạm đối xứng gương (P)?", o: ["Lực mạnh", "Lực điện từ", "Lực yếu", "Cả ba"], a: 2, e: "Chỉ lực yếu (thí nghiệm của Wu, 1957)." },
        { q: "Điện tích của tổ hợp uud bằng bao nhiêu (theo điện tích proton)?", num: 1, tol: 0, e: "(+⅔) + (+⅔) + (−⅓) = +1 – đó là proton." },
        { q: "Giá trị của tốc độ ánh sáng c = 299 792 458 m/s là:", o: ["Ước lượng có sai số lớn", "Chính xác tuyệt đối vì được dùng để định nghĩa mét", "Chưa đo được", "Thay đổi theo mùa"], a: 1, e: "Từ năm 1983, mét được định nghĩa qua c, nên c có giá trị chính xác." }
      ]
    }
  ]);

  /* ======================= LỚP 1B – chưa chứng minh ======================= */
  Chem.chapter({
    id: "hatcobangt", icon: "❓", title: "Lớp 1B · Hạt cơ bản: câu hỏi mở & giả thuyết",
    desc: "Những gì CHƯA được chứng minh ở tầng nhỏ nhất của vật chất: các câu hỏi đã thấy hiện tượng nhưng chưa hiểu nguyên nhân, các hạt giả định chưa ai tìm thấy, và các lí thuyết lớn hơn Mô hình Chuẩn – mỗi điều đều ghi rõ đã biết đến đâu.",
    lessons: [
      /* ---------- B1 ---------- */
      {
        title: "Câu hỏi mở: đã thấy nhưng chưa hiểu", level: "NM", min: 12,
        tags: "cau hoi mo bat doi xung vat chat phan vat chat khoi luong neutrino van de thu bac hap dan yeu CP manh vi the he luong tu hoa dien tich spin proton khoang trong khoi luong chan khong vat chat toi hang so vu tru do luong muon g-2",
        lead: "Đây không phải chuyện viễn tưởng: mỗi câu hỏi dưới đây xuất phát từ một hiện tượng đã đo được chắc chắn – chỉ có điều chưa ai giải thích được vì sao.",
        body: `
<p>Nhắc lại nhãn: ${OK} hiện tượng đã đo · ${MID} có bằng chứng gián tiếp · ${OPEN} nguyên nhân chưa ai biết · ${HYP} ý tưởng chưa có bằng chứng.</p>
<h2>1. Vì sao vật chất nhiều hơn phản vật chất?</h2>
<p><b>Đã biết</b> ${OK}: vũ trụ quan sát được gần như chỉ có vật chất; cứ khoảng một tỉ cặp hạt – phản hạt lúc đầu thì dư ra một hạt vật chất. Vi phạm CP có thật (bài 13).<br><b>Chưa biết</b> ${OPEN}: vi phạm CP trong Mô hình Chuẩn quá nhỏ – thiếu nhiều bậc độ lớn. Phải có nguồn vi phạm CP mới, hoặc một quá trình chưa biết.</p>
${f("cpgap")}
<h2>2. Neutrino: vì sao có khối lượng, và nặng bao nhiêu?</h2>
<p><b>Đã biết</b> ${OK}: neutrino có khối lượng (dao động neutrino); đã đo hiệu các bình phương khối lượng; khối lượng nhỏ hơn khoảng 0,5 eV (KATRIN).<br><b>Chưa biết</b> ${OPEN}: khối lượng tuyệt đối; loại nào nặng nhất (“thứ tự khối lượng”); neutrino có phải phản hạt của chính nó (Majorana) không; vì sao nhẹ hơn electron cả triệu lần.</p>
${f("nuord")}
<h2>3. Vì sao hấp dẫn yếu đến thế? (vấn đề thứ bậc)</h2>
<p><b>Đã biết</b> ${OK}: giữa hai proton, hấp dẫn yếu hơn lực điện khoảng 10³⁶ lần; khối lượng Higgs (125 GeV) nhỏ hơn thang Planck (≈ 10¹⁹ GeV) khoảng 10¹⁷ lần.<br><b>Chưa biết</b> ${OPEN}: vì sao có khoảng cách khổng lồ đó, và vì sao các hiệu ứng lượng tử không đẩy khối lượng Higgs lên rất cao (vấn đề “tự nhiên”).</p>
${f("hier")}
<h2>4. Vấn đề CP mạnh</h2>
<p><b>Đã biết</b> ${OK}: phương trình QCD <i>cho phép</i> lực mạnh vi phạm CP, nhưng đo mômen lưỡng cực điện của neutron cho thấy mức vi phạm nhỏ hơn 10⁻¹⁰ so với kì vọng tự nhiên.<br><b>Chưa biết</b> ${OPEN}: vì sao lại nhỏ như vậy. Ứng viên nổi tiếng nhất là hạt axion (bài B2).</p>
${f("scp")}
<h2>5. Câu đố về loại hạt (vị)</h2>
<p><b>Đã biết</b> ${OK}: có đúng 3 thế hệ; khối lượng trải từ neutrino (&lt; 1 eV) đến quark top (172,6 GeV); Mô hình Chuẩn cần khoảng 19 con số phải đo (khoảng 26 nếu tính neutrino).<br><b>Chưa biết</b> ${OPEN}: vì sao là 3 thế hệ; vì sao các khối lượng và góc trộn có giá trị như vậy.</p>
${f("fmass")}
<h2>6. Vì sao điện tích “tròn số”?</h2>
<p><b>Đã biết</b> ${OK}: điện tích proton và electron bằng nhau, ngược dấu, chính xác tới hơn 20 chữ số; điện tích quark đúng bằng ⅓ và ⅔.<br><b>Chưa biết</b> ${OPEN}: lí do sâu xa. Thuyết thống nhất lớn hoặc đơn cực từ có thể giải thích – nhưng đều là giả thuyết.</p>
${f("qround")}
<h2>7. Spin của proton đến từ đâu?</h2>
<p><b>Đã biết</b> ${OK}: proton có spin ½; thí nghiệm năm 1987 cho thấy spin của quark chỉ góp khoảng 30% – phần còn lại từ gluon và chuyển động quay của các thành phần.<br><b>Chưa biết</b> ${OPEN}: chia phần chính xác; máy va chạm electron – ion (EIC) đang được xây ở Mỹ để đo.</p>
${f("pspin")}
<h2>8. Chứng minh toán học cho sự giam hãm</h2>
<p><b>Đã biết</b> ${OK}: chưa từng thấy quark tự do; QCD mạng tính đúng khối lượng hadron.<br><b>Chưa biết</b> ${OPEN}: chứng minh chặt chẽ rằng lí thuyết Yang – Mills có “khoảng trống khối lượng” – một trong bảy Bài toán Thiên niên kỉ (giải thưởng 1 triệu đô la từ năm 2000).</p>
${f("ymgap")}
<h2>9. Chân không của vũ trụ có bền không?</h2>
<p><b>Đã biết</b> ${OK}: khối lượng Higgs và quark top đã đo chính xác.<br><b>Chưa biết</b> ${OPEN}: nếu không có vật lí mới, tính toán gợi ý chân không hiện tại có thể chỉ “gần bền” (giả bền) – với thời gian sống lâu hơn tuổi vũ trụ rất, rất nhiều. Kết luận phụ thuộc vào những điều chưa biết ở năng lượng cao.</p>
${f("vacmet")}
<h2>10. Vật chất tối là gì?</h2>
<p><b>Đã biết</b> ${MID}: thiên hà quay quá nhanh, ánh sáng bị bẻ cong quá mức, bức xạ nền vũ trụ – tất cả cần thêm khối lượng gấp ~5 lần vật chất thường.<br><b>Chưa biết</b> ${OPEN}: nó được làm từ hạt gì. Chưa máy dò nào bắt được (ứng viên ở bài B2).</p>
${f("rotc")}
${ph(["bullet", "lens"], "Hai lí do để tin có vật chất tối.", ["Cụm thiên hà Viên Đạn sau một cú va chạm: vùng hồng là khí nóng, vùng xanh là nơi tập trung khối lượng. Hai vùng lệch nhau", "Cụm Abell 1689: các vệt cong là ảnh thiên hà phía sau, bị khối lượng ở giữa bẻ cong"])}
<h2>11. Năng lượng của chân không</h2>
<p><b>Đã biết</b> ${OK}: dao động chân không có thật (Casimir, Lamb); vũ trụ giãn nở ngày càng nhanh (năng lượng tối, lớp 8).<br><b>Chưa biết</b> ${OPEN}: ước lượng năng lượng chân không từ lí thuyết trường lớn hơn giá trị đo được tới khoảng 10¹²⁰ lần – có lẽ là dự đoán lệch nhất của vật lí.</p>
${f("vac120")}
${ph("casimir", "Hendrik Casimir, 1958.", [], "small")}
<h2>12. Hấp dẫn lượng tử</h2>
<p><b>Đã biết</b> ${OK}: thuyết tương đối rộng và cơ học lượng tử đều đúng trong phạm vi của mình.<br><b>Chưa biết</b> ${OPEN}: lí thuyết kết hợp cả hai – cần cho tâm lỗ đen và khoảnh khắc đầu của Vụ Nổ Lớn; nghịch lí thông tin lỗ đen.</p>
${f("qgr")}
<h2>13. Bài toán đo lường trong lượng tử</h2>
<p><b>Đã biết</b> ${OK}: quy tắc xác suất Born dự đoán đúng mọi thí nghiệm.<br><b>Chưa biết</b> ${OPEN}: điều gì thật sự xảy ra khi “đo” – hàm sóng sụp đổ, hay vũ trụ tách nhánh, hay cách hiểu khác? Các cách diễn giải ở bài B3.</p>
${f("measq")}
${ph("bohrein", "Niels Bohr và Albert Einstein, hai người tranh luận nhiều năm về ý nghĩa của lượng tử.", [], "mid")}
<h2>14. Mômen từ dị thường của muon (g − 2): đã gần khép lại</h2>
<p>Từ 2001 đến 2021, số đo mômen từ của muon lệch khỏi dự đoán khoảng 4σ, gây nhiều hi vọng về vật lí mới. Năm 2025, kết quả cuối cùng của Fermilab cùng các tính toán QCD mạng mới cho thấy lí thuyết và thực nghiệm <b>khớp nhau</b>. Bài học: một “dị thường” cần thời gian và kiểm tra độc lập.</p>
${f("g2p")}
${ph("g2ring", "Vòng nam châm của thí nghiệm g − 2 ở Fermilab, đường kính khoảng 14 mét. Muon chạy vòng bên trong nó.", [])}`,
        key: ["Mỗi câu hỏi mở bắt đầu từ một hiện tượng đã đo chắc chắn.", "Chưa biết: nguồn gốc dư vật chất, khối lượng neutrino, vì sao hấp dẫn yếu, CP mạnh, vì sao 3 thế hệ, vì sao điện tích tròn số, spin proton.", "Chưa chứng minh toán học: giam hãm (khoảng trống khối lượng Yang – Mills).", "Chưa biết: vật chất tối là gì, năng lượng chân không, hấp dẫn lượng tử, bài toán đo lường.", "Dị thường muon g − 2 nay khớp lí thuyết: dị thường cần kiểm chứng độc lập."],
        quiz: [
          { q: "Điều nào là <b>hiện tượng đã đo</b> (không phải giả thuyết)?", o: ["Vũ trụ gần như chỉ có vật chất, không có phản vật chất", "Có hạt siêu đối xứng", "Có graviton", "Proton phân rã"], a: 0, e: "Sự dư vật chất là quan sát chắc chắn; điều chưa biết là nguyên nhân." },
          { q: "Vấn đề thứ bậc hỏi điều gì?", o: ["Vì sao hấp dẫn yếu hơn các lực khác nhiều đến thế", "Vì sao có 118 nguyên tố", "Vì sao electron mang điện âm", "Vì sao ánh sáng có màu"], a: 0, e: "Khối lượng Higgs nhỏ hơn thang Planck ~10¹⁷ lần – vì sao?" },
          { q: "Spin của các quark góp bao nhiêu vào spin proton (khoảng)?", o: ["100%", "Khoảng 30%", "0%", "200%"], a: 1, e: "Chỉ khoảng 30%; phần còn lại từ gluon và chuyển động quay – vẫn đang được đo." },
          { q: "Chứng minh toán học rằng quark bị giam hãm đã hoàn thành.", tf: false, e: "Chưa – đây là một Bài toán Thiên niên kỉ (khoảng trống khối lượng Yang – Mills)." },
          { q: "Dị thường muon g − 2 hiện nay (2025) ra sao?", o: ["Đã chứng minh có hạt mới", "Lí thuyết và thực nghiệm đã khớp nhau sau các tính toán mới", "Chưa từng đo", "Muon không có mômen từ"], a: 1, e: "Kết quả cuối của Fermilab và tính toán QCD mạng mới cho thấy không còn độ lệch đáng kể." }
        ]
      },
      /* ---------- B2 ---------- */
      {
        title: "Giả thuyết: những hạt chưa ai tìm thấy", level: "PT", min: 12,
        tags: "gia thuyet graviton axion WIMP neutralino neutrino tro dark photon Majorana don cuc tu leptoquark Z' X Y glueball preon tachyon the he thu tu quark tu do lo den nho X17",
        lead: "Mỗi hạt dưới đây được đề xuất vì một lí do nghiêm túc. Chưa hạt nào được tìm thấy – và một số đã gần như bị loại.",
        body: `
${moi(["<b>Hạt giả định</b> (hypothetical particle): hạt được lí thuyết đề xuất nhưng chưa được thực nghiệm xác nhận."])}
<table><tr><th>Hạt</th><th>Vì sao được đề xuất</th><th>Đã tìm thế nào</th><th>Trạng thái</th></tr>
<tr><td><b>Graviton</b></td><td>hạt truyền hấp dẫn (spin 2, không khối lượng)</td><td>quá yếu để bắt từng hạt; sóng hấp dẫn đo được 2015</td><td>${HYP}</td></tr>
<tr><td><b>Axion</b> và hạt giống axion</td><td>giải vấn đề CP mạnh; ứng viên vật chất tối</td><td>khoang vi sóng trong từ trường mạnh (ADMX), kính nhìn Mặt Trời (CAST)</td><td>${HYP}</td></tr>
<tr><td><b>WIMP</b>, neutralino</td><td>hạt nặng tương tác yếu làm vật chất tối; neutralino đến từ siêu đối xứng</td><td>bể xenon lỏng hàng tấn dưới lòng đất (LZ, XENONnT, PandaX), LHC</td><td>${HYP} (vùng khả dĩ thu hẹp dần)</td></tr>
<tr><td><b>Neutrino trơ</b></td><td>neutrino “xoay phải” chỉ chịu hấp dẫn; giải thích khối lượng neutrino, vật chất tối</td><td>một số dị thường cũ không được các thí nghiệm mới xác nhận</td><td>${HYP}</td></tr>
<tr><td><b>Photon tối</b></td><td>“photon” của một khu vực vật chất tối</td><td>tìm ở máy gia tốc năng lượng thấp</td><td>${HYP}</td></tr>
<tr><td><b>Neutrino Majorana</b></td><td>neutrino là phản hạt của chính nó</td><td>tìm phân rã beta kép không neutrino: chưa thấy, chu kì bán rã &gt; 10²⁶ năm (xenon-136)</td><td>${HYP}</td></tr>
</table>
${f("hyp1")}
${ph("ligo", "Đài LIGO ở Hanford (Mỹ), mỗi cánh tay dài 4 km. LIGO đã bắt được sóng hấp dẫn; còn hạt graviton thì chưa ai thấy.", [])}
<table><tr><th>Hạt</th><th>Vì sao được đề xuất</th><th>Đã tìm thế nào</th><th>Trạng thái</th></tr>
<tr><td><b>Đơn cực từ</b></td><td>Dirac (1931): nếu tồn tại sẽ giải thích vì sao điện tích “tròn số”; thuyết thống nhất lớn dự đoán</td><td>một tín hiệu duy nhất năm 1982 không lặp lại; MoEDAL ở LHC, IceCube</td><td>${HYP}</td></tr>
<tr><td><b>Leptoquark</b></td><td>hạt biến quark thành lepton</td><td>LHC</td><td>${HYP}</td></tr>
<tr><td><b>Z′, W′</b></td><td>bản nặng hơn của Z và W</td><td>LHC: chưa thấy tới vài TeV</td><td>${HYP}</td></tr>
<tr><td><b>Boson X, Y</b></td><td>thuyết thống nhất lớn; gây phân rã proton</td><td>gián tiếp qua phân rã proton: chưa thấy</td><td>${HYP}</td></tr>
<tr><td><b>Glueball</b></td><td>QCD dự đoán hạt chỉ gồm gluon</td><td>có vài ứng viên, khó tách khỏi meson thường</td><td>${MID} dự đoán mạnh, chưa xác nhận</td></tr>
<tr><td><b>Preon</b></td><td>quark và lepton được ghép từ hạt nhỏ hơn</td><td>LHC: quark, electron vẫn như điểm ở mọi năng lượng đã thử</td><td>${HYP} (không có dấu hiệu)</td></tr>
</table>
${f("hyp2")}
${ph("dom", "Một “mắt” của IceCube trước khi thả sâu vào băng Nam Cực. Ngoài neutrino, IceCube còn tìm cả đơn cực từ.", [], "small")}
${ph("wilczek", "Frank Wilczek, một trong hai người đoán ra axion năm 1978. Ông đặt tên nó theo một nhãn bột giặt.", [], "small")}
<table><tr><th>Hạt</th><th>Vì sao được đề xuất</th><th>Đã tìm thế nào</th><th>Trạng thái</th></tr>
<tr><td><b>Tachyon</b></td><td>hạt luôn nhanh hơn ánh sáng</td><td>không có bằng chứng; đa số coi là không tồn tại</td><td>${NO}</td></tr>
<tr><td><b>Thế hệ thứ tư</b> giống ba thế hệ đã biết</td><td>“vì sao chỉ có 3?”</td><td>LEP: chỉ 3 neutrino nhẹ; dữ liệu Higgs loại phương án đơn giản</td><td>${NO}</td></tr>
<tr><td><b>Quark tự do</b> (điện tích ⅓ lẻ)</td><td>kiểm tra giam hãm</td><td>tìm trong nước biển, thiên thạch, máy gia tốc: không thấy</td><td>${NO}</td></tr>
<tr><td><b>Lỗ đen siêu nhỏ</b> ở LHC</td><td>nếu có chiều không gian phụ lớn</td><td>LHC: không thấy</td><td>${NO} (với các mô hình đơn giản)</td></tr>
<tr><td><b>Hạt X17</b></td><td>một dị thường trong phân rã hạt nhân (2016)</td><td>chưa được thí nghiệm độc lập xác nhận</td><td>${HYP} (gây tranh cãi)</td></tr>
<tr><td><b>Hạt siêu đối xứng</b> (selectron, squark, gluino…)</td><td>mỗi hạt có “bạn đời” (bài B3)</td><td>LHC: chưa thấy tới cỡ 1–2 TeV</td><td>${HYP}</td></tr></table>
${f("hyp3")}
${w("particles", { sel: "G" }, "Graviton – ô nét đứt nằm dưới bảng Mô hình Chuẩn: hạt giả định nổi tiếng nhất.")}
<p class="hint">Đây là những cái tên nổi tiếng nhất. Danh sách đầy đủ, gồm cả các biến thể nhỏ, ở bài 4–10.</p>
<div class="callout key"><b>“Chưa tìm thấy” không phải “không tồn tại”</b>Mỗi lần tìm mà không thấy, ta biết được hạt đó (nếu có) phải nặng hơn, hoặc tương tác yếu hơn một giới hạn nào đó. Kết quả “không thấy” vẫn là kiến thức – nó loại bỏ dần các khả năng.</div>`,
        key: ["Graviton, axion, WIMP/neutralino, neutrino trơ, photon tối, neutrino Majorana, đơn cực từ, leptoquark, Z′/W′, boson X/Y, preon, hạt siêu đối xứng: giả thuyết, chưa tìm thấy.", "Glueball: QCD dự đoán mạnh, có ứng viên, chưa xác nhận.", "Phần lớn đã bị loại: tachyon, thế hệ thứ tư đơn giản, quark tự do, lỗ đen siêu nhỏ ở LHC.", "Kết quả “không thấy” vẫn thu hẹp các khả năng."],
        quiz: [
          { q: "Axion ban đầu được đề xuất để giải quyết vấn đề nào?", o: ["Vấn đề CP mạnh", "Khối lượng proton", "Màu của quark", "Tốc độ ánh sáng"], a: 0, e: "Axion làm tham số vi phạm CP của lực mạnh tự động gần bằng 0; sau đó nó thành ứng viên vật chất tối." },
          { q: "Đơn cực từ đã được tìm thấy và xác nhận.", tf: false, e: "Chưa – chỉ có một tín hiệu năm 1982 không bao giờ lặp lại." },
          { q: "Vì sao “thế hệ thứ tư” giống ba thế hệ đã biết gần như bị loại?", o: ["LEP đo được chỉ có 3 loại neutrino nhẹ, và dữ liệu Higgs không cho phép", "Vì không ai tìm", "Vì Mendeleev đã cấm", "Vì quark top quá nhẹ"], a: 0, e: "Độ rộng của hạt Z cho đúng 3 neutrino nhẹ; quark thế hệ 4 sẽ làm thay đổi mạnh tốc độ tạo Higgs – điều không thấy." },
          { q: "Glueball là gì?", o: ["Hạt chỉ gồm gluon, QCD dự đoán", "Một loại electron", "Quả bóng keo trong phòng thí nghiệm", "Phản proton"], a: 0, e: "Gluon tự hút nhau nên có thể tạo hạt riêng – có ứng viên nhưng chưa xác nhận chắc chắn." },
          { q: "Một thí nghiệm tìm WIMP không thấy gì là thí nghiệm vô ích.", tf: false, e: "Không – nó loại bỏ một vùng khối lượng và độ mạnh tương tác, thu hẹp nơi cần tìm." }
        ]
      },
      /* ---------- B3 ---------- */
      {
        title: "Giả thuyết: những bức tranh lớn hơn Mô hình Chuẩn", level: "PT", min: 13,
        tags: "sieu doi xung thong nhat lon SU(5) SO(10) phan ra proton thuyet van vat ly thuyet day M-theory hap dan luong tu vong an toan tiem can chieu khong gian phu Kaluza Klein Randall Sundrum technicolor Higgs ghep seesaw leptogenesis nguyen ly toan anh AdS/CFT do dai Planck bot khong thoi gian dien giai co hoc luong tu nhieu the gioi Bohm Copenhagen",
        lead: "Mô hình Chuẩn đúng nhưng chưa trọn. Đây là những ứng viên cho “tầng tiếp theo” – từ những ý tưởng đang được kiểm tra đến những ý tưởng mà công nghệ hiện nay chưa thể chạm tới.",
        body: `
${moi(["<b>Siêu đối xứng</b> (supersymmetry): mỗi fermion có một boson “bạn đời” và ngược lại.", "<b>Thuyết thống nhất lớn</b> (grand unified theory): lực mạnh, yếu, điện từ là một lực ở năng lượng cực cao.", "<b>Lý thuyết dây</b> (string theory): hạt là những sợi dây rung cực nhỏ.", "<b>Hấp dẫn lượng tử vòng</b> (loop quantum gravity): chính không gian được “dệt” từ những mắt lưới nhỏ li ti."])}
<h2>1. Siêu đối xứng ${HYP}</h2>
<p>Mỗi hạt có một “bạn đời” chênh spin ½: electron ↔ selectron, quark ↔ squark, gluon ↔ gluino, photon ↔ photino… Lợi ích: giúp khối lượng Higgs ổn định (vấn đề thứ bậc), làm ba lực hội tụ đẹp hơn ở năng lượng cao, và hạt bạn đời nhẹ nhất (neutralino) có thể là vật chất tối. LHC chưa thấy hạt nào; nếu có, chúng nặng hơn nhiều so với hi vọng ban đầu.</p>
${f("susy")}
<h2>2. Thống nhất lớn và phân rã proton ${HYP}</h2>
<p>Georgi và Glashow (1974) đề xuất nhóm SU(5); sau đó có SO(10) và nhiều phương án khác: ở khoảng 10¹⁵–10¹⁶ GeV, ba lực là một. Hệ quả kiểm tra được: <b>proton phải phân rã</b>, rất chậm. Bể 50 000 tấn nước Super-Kamiokande theo dõi hàng chục năm: chưa thấy proton nào phân rã kiểu p → e⁺ + π⁰ – thời gian sống lớn hơn khoảng 2,4×10³⁴ năm (vũ trụ mới 1,4×10¹⁰ năm). Phương án SU(5) đơn giản nhất đã bị loại; các phương án khác vẫn còn.</p>
${f("gutrun")}
${f("pdec")}
<h2>3. Thuyết vạn vật ${HYP}</h2>
<p>Mục tiêu cuối cùng: một lí thuyết duy nhất gồm cả bốn lực và mọi hạt. Chưa có ứng viên nào được thực nghiệm xác nhận.</p>
${f("toe")}
${ph("einstein", "Albert Einstein, 1921. Ông tìm một lí thuyết thống nhất cho tới cuối đời mà không thành.", [], "small")}
<h2>4. Lý thuyết dây và thuyết M ${HYP}</h2>
<p>Hạt là những sợi dây cực nhỏ (cỡ độ dài Planck) đang rung; mỗi kiểu rung là một loại hạt, và một kiểu rung tự nhiên có tính chất của graviton. Lí thuyết dây siêu đối xứng cần <b>10 chiều</b> không – thời gian (6 chiều cuộn lại); năm 1995 Edward Witten đề xuất thuyết M với <b>11 chiều</b>, nối năm phiên bản lí thuyết dây. Khó khăn: có thể có tới khoảng 10⁵⁰⁰ cách cuộn các chiều phụ (“phong cảnh dây”), và chưa có dự đoán nào kiểm tra được bằng thí nghiệm hiện nay.</p>
${f("strg")}
${f("mweb")}
${ph("witten", "Edward Witten, người đề xuất thuyết M.", [], "small")}
<h2>5. Các hướng hấp dẫn lượng tử khác ${HYP}</h2>
<ul>
<li><b>Hấp dẫn lượng tử vòng</b>: diện tích và thể tích có giá trị nhỏ nhất; không gian có “hạt” rời rạc.</li>
<li><b>An toàn tiệm cận</b> (Weinberg, 1979): hấp dẫn có thể vẫn tính được ở năng lượng cực cao.</li>
<li><b>Tập nhân quả</b>, <b>hấp dẫn nổi lên</b>: không – thời gian và hấp dẫn sinh ra từ thứ gì đó cơ bản hơn.</li>
<li><b>Nguyên lí toàn ảnh</b> và đối ngẫu <b>AdS/CFT</b> (Maldacena, 1997): mọi thông tin trong một vùng không gian có thể “ghi” trên mặt biên của nó. Là giả thuyết được dùng rất rộng rãi, nhưng chưa được chứng minh cho vũ trụ của ta.</li>
<li><b>Bọt không – thời gian</b> (Wheeler, 1955) và <b>độ dài nhỏ nhất</b>: dưới độ dài Planck ≈ 1,6×10⁻³⁵ m, khái niệm khoảng cách có thể mất nghĩa.</li>
</ul>
${f("qgs")}
${ph(["weinberg", "wheeler"], "Hai người đi tìm hấp dẫn lượng tử bằng con đường khác.", ["Steven Weinberg: an toàn tiệm cận", "John Wheeler: bọt không – thời gian"], "small")}
<h2>6. Chiều không gian phụ ${HYP}</h2>
<p>Kaluza (1921) và Klein (1926) thử thêm chiều thứ năm cuộn nhỏ để hợp nhất hấp dẫn với điện từ. Năm 1998–1999, các mô hình chiều phụ “lớn” (ADD) và “cong” (Randall – Sundrum) có thể giải thích vì sao hấp dẫn yếu. Kiểm tra: định luật hấp dẫn của Newton vẫn đúng tới khoảng cách cỡ 50 micromet; LHC chưa thấy dấu hiệu nào.</p>
${f("xdim")}
${ph("calabi", "Một không gian Calabi – Yau, kiểu cuộn các chiều phụ trong lí thuyết dây. Đây là hình máy tính dựng, không phải ảnh chụp.", [], "small")}
${f("leak")}
<h2>7. Higgs ghép và technicolor ${HYP}</h2>
<p>Có thể boson Higgs không cơ bản mà được ghép từ những hạt nhỏ hơn bị một lực mạnh mới giữ lại – giống pion được ghép từ quark. Technicolor phiên bản đơn giản đã bị loại sau khi đo được Higgs; các mô hình “Higgs ghép” vẫn được nghiên cứu.</p>
${f("comph")}
<h2>8. Cơ chế bập bênh và sinh lepton ${HYP}</h2>
<p>Nếu tồn tại neutrino “xoay phải” rất nặng, chúng sẽ đẩy neutrino thường xuống rất nhẹ – như hai đầu bập bênh (seesaw). Sự phân rã của các neutrino nặng ấy trong vũ trụ sơ khai có thể đã tạo ra dư thừa vật chất (leptogenesis). Một lời giải đẹp cho hai câu hỏi cùng lúc – nhưng chưa có bằng chứng trực tiếp.</p>
${f("seesw")}
<h2>9. Các cách diễn giải cơ học lượng tử</h2>
<p>Mọi cách dưới đây cho <b>cùng</b> dự đoán thực nghiệm đã kiểm tra; chúng khác nhau ở câu chuyện “thực tại là gì”:</p>
<ul>
<li><b>Copenhagen</b>: hàm sóng là công cụ tính xác suất; phép đo cho ra một kết quả.</li>
<li><b>Nhiều thế giới</b> (Everett, 1957): mọi kết quả đều xảy ra, vũ trụ tách nhánh.</li>
<li><b>Sóng dẫn đường</b> (de Broglie 1927, Bohm 1952): hạt luôn có vị trí xác định, được một sóng dẫn đi.</li>
<li><b>Sụp đổ khách quan</b> (GRW, 1986): hàm sóng tự sụp đổ ngẫu nhiên – có thể kiểm tra được và đang được thử.</li>
<li><b>QBism</b> và các cách hiểu dựa trên thông tin.</li>
</ul>
${f("itp")}
${ph("solvay", "Hội nghị Solvay 1927, nơi lượng tử được đem ra tranh cãi. Trong 29 người có 17 người đã hoặc sẽ nhận giải Nobel.", [])}
<p>Một điều <b>đã</b> được loại ${OK}: các “biến ẩn cục bộ” – thông tin giấu sẵn trong hạt từ đầu – bị các thí nghiệm Bell bác bỏ.</p>
<p class="hint">Mỗi ý lớn ở trên có nhiều phiên bản. Tên từng phiên bản ở bài 5 (siêu đối xứng), bài 6 (thống nhất lớn, Higgs, neutrino), bài 7 (dây, hấp dẫn lượng tử, chiều phụ) và bài 9 (diễn giải lượng tử).</p>
${w("zoom", { at: -30 }, "Từ thứ nhỏ nhất đã đo (≈ 10⁻¹⁸ m) đến độ dài Planck (≈ 10⁻³⁵ m) còn 17 nấc số mũ chưa ai khám phá – vùng đất của các giả thuyết trên.")}`,
        key: ["Siêu đối xứng: chưa thấy hạt bạn đời nào ở LHC.", "Thống nhất lớn dự đoán phân rã proton; proton sống > 2,4×10³⁴ năm (p → e⁺π⁰); SU(5) đơn giản đã bị loại.", "Lý thuyết dây (10 chiều), thuyết M (11 chiều), hấp dẫn lượng tử vòng, an toàn tiệm cận, toàn ảnh/AdS-CFT: chưa có kiểm chứng thực nghiệm.", "Chiều không gian phụ, Higgs ghép, cơ chế bập bênh – sinh lepton: giả thuyết.", "Các cách diễn giải lượng tử cho cùng dự đoán; biến ẩn cục bộ đã bị loại."],
        quiz: [
          { q: "Thuyết thống nhất lớn đưa ra dự đoán kiểm tra được nào?", o: ["Proton phân rã (rất chậm)", "Electron có màu", "Có 118 nguyên tố", "Ánh sáng chậm lại"], a: 0, e: "Proton có thể phân rã – Super-Kamiokande chưa thấy, nên proton sống ít nhất ~10³⁴ năm." },
          { q: "Lý thuyết dây siêu đối xứng cần bao nhiêu chiều không – thời gian?", num: 10, tol: 0, e: "10 chiều (thuyết M: 11 chiều); các chiều thừa được cho là cuộn lại rất nhỏ." },
          { q: "Lý thuyết dây đã được thí nghiệm xác nhận.", tf: false, e: "Chưa – chưa có dự đoán nào kiểm tra được bằng công nghệ hiện nay." },
          { q: "Theo siêu đối xứng, “bạn đời” của electron là:", o: ["Positron", "Selectron", "Photon", "Muon"], a: 1, e: "Selectron – boson spin 0. Positron là phản hạt, không phải bạn đời siêu đối xứng." },
          { q: "Điều nào ĐÃ bị thí nghiệm loại bỏ?", o: ["Lý thuyết dây", "Biến ẩn cục bộ (qua thí nghiệm Bell)", "Siêu đối xứng", "Nhiều thế giới"], a: 1, e: "Thí nghiệm Bell bác bỏ biến ẩn cục bộ; các ý còn lại chưa được xác nhận cũng chưa bị loại." }
        ]
      },
      /* ---------- B4 (id hatcobangt-5) ---------- */
      {
        id: "hatcobangt-5",
        title: "Biến thể I: các ứng viên vật chất tối", level: "PT", min: 12,
        tags: "vat chat toi axion ALP KSVZ DFSZ fuzzy majoron familon relaxion WIMP neutralino Kaluza Klein SIMP FIMP ELDER WIMPzilla photon toi higgs toi vat chat guong lo den nguyen thuy MACHO strangelet Q-ball sexaquark MOND TeVeS AeST",
        lead: "Ta biết vật chất tối nặng bao nhiêu, nhưng không biết nó là gì. Vì thế có hàng chục ứng viên – nhẹ hơn electron hàng tỉ tỉ tỉ lần, hoặc nặng bằng cả một tiểu hành tinh.",
        body: `
<p>Từ bài này đến bài 10 là <b>danh mục các biến thể</b>: mỗi giả thuyết lớn thường có nhiều phiên bản nhỏ. Bạn không cần nhớ hết – hãy đọc câu mở đầu của mỗi nhóm, còn danh sách để tra cứu. Nhãn: ${OPEN} · ${HYP} · <span class="st st-mid">Dự đoán chắc, chưa thấy</span> · <span class="st st-mid">Có ứng viên / bằng chứng gián tiếp</span> · ${NO}.</p>
${moi(["<b>Ứng viên</b> (candidate): một lời giải có thể đúng, chưa được chứng minh.", "<b>Khu vực tối</b> (dark sector): cả một nhóm hạt và lực riêng, gần như không chạm vào hạt thường."])}
${f("dmscale")}
<h2>1. Rất nhẹ: họ axion</h2>
<p>Ý chung: hạt nhẹ đến mức cư xử như <b>sóng</b> tràn ngập khắp thiên hà.</p>
${f("axdial")}
${f("dmax1")}
${H("dmax")}
<h2>2. Nặng vừa: họ WIMP</h2>
<p>Ý chung: hạt nặng cỡ nguyên tử, chỉ chạm nhẹ vào hạt thường. Đây là nhóm được tìm kĩ nhất. Cuối năm 2025, máy dò LZ công bố kết quả từ 417 ngày đo: vẫn chưa thấy.</p>
${f("wfreeze")}
${f("xetank")}
${ph("lux", "Máy dò LUX (Mỹ) trong bể nước che chắn, đời trước của LZ.", [], "mid")}
${f("dmwi1")}
${H("dmwi")}
<h2>3. Khác nhau ở cách sinh ra</h2>
<p>Ý chung: vũ trụ sơ khai để lại vật chất tối bằng một con đường khác WIMP.</p>
${f("dmot1")}
${f("dmtemp")}
${ph("cmb", "Ánh sáng cổ nhất của vũ trụ, do vệ tinh WMAP đo trong 9 năm. Kích thước các đốm cho biết vật chất tối chiếm khoảng một phần tư vũ trụ.", [])}
${H("dmot")}
<h2>4. Cả một thế giới tối</h2>
<p>Ý chung: tại sao chỉ có một hạt? Vật chất thường có nhiều hạt và nhiều lực, thế giới tối cũng có thể vậy.</p>
${f("portals")}
${f("dmse1")}
${H("dmse")}
<h2>5. Không phải hạt lẻ mà là vật thể</h2>
${f("dmma1")}
${H("dmma")}
<h2>6. Hay là không có vật chất tối?</h2>
<p>Ý chung: có thể định luật hấp dẫn cần sửa. Khó khăn lớn nhất là phải giải thích cùng lúc thiên hà quay, cụm thiên hà và bức xạ nền vũ trụ.</p>
${f("mond")}
${ph("horseshoe", "“Móng ngựa vũ trụ”: thiên hà ở giữa uốn ánh sáng của thiên hà phía sau thành một vòng gần kín. Ai muốn sửa định luật hấp dẫn phải giải thích được cả những cảnh như thế này.", [], "mid")}
${f("dmgr1")}
${H("dmgr")}`,
        key: ["Ứng viên vật chất tối trải từ ~10⁻²² eV (vật chất tối mờ) đến khối lượng tiểu hành tinh (lỗ đen nguyên thuỷ).", "Ba họ lớn: axion (rất nhẹ, như sóng), WIMP (nặng vừa), khu vực tối (nhiều hạt và lực riêng).", "Đã bị loại phần lớn: axion bản đầu tiên, sneutrino xoay trái, neutrino nặng thế hệ 4, neutrino thường (vật chất tối nóng), MACHO, TeVeS bản gốc.", "Hướng khác: sửa định luật hấp dẫn (MOND và các bản tương đối tính)."],
        quiz: [
          { q: "Vì sao neutrino thường không thể là phần chính của vật chất tối?", o: ["Chúng chạy quá nhanh nên không gom lại thành thiên hà được", "Chúng mang điện", "Chúng chưa được phát hiện", "Chúng quá nặng"], a: 0, e: "Neutrino là “vật chất tối nóng”: tốc độ cao xoá mất các cấu trúc nhỏ mà ta thấy trong vũ trụ." },
          { q: "“Vật chất tối mờ” là gì?", o: ["Hạt siêu nhẹ, sóng của nó dài cỡ nghìn năm ánh sáng", "Bụi giữa các sao", "Sao lùn nâu", "Một loại WIMP rất nặng"], a: 0, e: "Khối lượng cỡ 10⁻²² eV; bước sóng khổng lồ làm mờ các cấu trúc nhỏ." },
          { q: "Lỗ đen nguyên thuỷ khác lỗ đen thường ở điểm nào?", o: ["Sinh ngay sau Vụ Nổ Lớn, không từ sao chết", "Không có khối lượng", "Phát sáng mạnh", "Chỉ có trong máy gia tốc"], a: 0, e: "Chúng sinh từ những vùng đặc trong vũ trụ sơ khai; còn khả dĩ ở khối lượng cỡ tiểu hành tinh." },
          { q: "MOND giải thích thiên hà quay nhanh bằng cách nào?", o: ["Thêm hạt WIMP", "Đổi định luật hấp dẫn khi gia tốc rất nhỏ", "Thêm phản vật chất", "Cho rằng thiên hà đứng yên"], a: 1, e: "MOND (Milgrom, 1983) không cần vật chất tối trong thiên hà, nhưng gặp khó với cụm thiên hà và bức xạ nền." },
          { q: "MACHO (sao lùn, hành tinh tối) có thể chiếm toàn bộ vật chất tối.", tf: false, e: "Không – đếm bằng vi thấu kính hấp dẫn cho thấy chúng không đủ." }
        ]
      },
      /* ---------- B5 (id hatcobangt-6) ---------- */
      {
        id: "hatcobangt-6",
        title: "Biến thể II: siêu đối xứng & các hạt “bạn đời”", level: "DC", min: 10,
        tags: "sieu doi xung selectron smuon stau squark stop gluino bino wino photino zino higgsino neutralino chargino gravitino goldstino axino saxion singlino sgluon R-hadron MSSM CMSSM mSUGRA NMSSM pMSSM split GMSB AMSB R-parity sieu hap dan N=8 N=4",
        lead: "Siêu đối xứng dự đoán cả một “bảng tuần hoàn” thứ hai của hạt cơ bản. Dưới đây là tên từng hạt, và các phiên bản của lí thuyết.",
        body: `
${moi(["<b>Bạn đời</b> (superpartner): hạt có mọi tích giống nhau nhưng spin chênh ½.", "<b>R-parity</b>: nhãn +1 cho hạt thường, −1 cho bạn đời. Nếu được bảo toàn, bạn đời nhẹ nhất sẽ bền mãi mãi."])}
<div class="callout key"><b>Mẹo đọc tên</b>Bạn đời của <b>fermion</b> thêm chữ <b>s-</b> ở đầu: electron → <b>s</b>electron, quark → <b>s</b>quark. Bạn đời của <b>boson</b> thêm đuôi <b>-ino</b>: gluon → glu<b>ino</b>, Higgs → higgs<b>ino</b>.</div>
${f("suname")}
<h2>1. Danh sách các hạt</h2>
<p>Tất cả đều chưa được tìm thấy. LHC đã loại nhiều vùng khối lượng tới cỡ 1–2 TeV, nhưng giới hạn chính xác phụ thuộc vào phiên bản.</p>
${f("sutab")}
${f("susp1")}
${H("susp")}
<h2>2. Các phiên bản</h2>
<p>Vì chưa thấy bạn đời nào nặng bằng hạt gốc, siêu đối xứng (nếu có) phải bị <b>phá vỡ</b>. Các phiên bản khác nhau chủ yếu ở câu hỏi: phá vỡ như thế nào, và hạt nào nhẹ nhất?</p>
${f("sumed")}
${f("rpar")}
${f("suspec")}
${H("susm")}`,
        key: ["Quy tắc tên: fermion → thêm s- (selectron, squark); boson → thêm -ino (gluino, higgsino).", "Neutralino và chargino là hỗn hợp của bino, wino, higgsino; gravitino có spin 3/2.", "Siêu đối xứng cần ít nhất năm boson Higgs.", "Phiên bản: MSSM (tối thiểu), CMSSM (phần lớn đã bị loại), NMSSM, tách đôi, truyền bằng lực chuẩn, vi phạm R-parity, siêu hấp dẫn…", "Chưa có hạt bạn đời nào được tìm thấy."],
        quiz: [
          { q: "Bạn đời siêu đối xứng của gluon tên là gì?", o: ["Sgluon", "Gluino", "Glueball", "Coloron"], a: 1, e: "Gluon là boson nên thêm đuôi -ino. (Sgluon là hạt khác, chỉ có trong các bản nhiều siêu đối xứng.)" },
          { q: "Vì sao siêu đối xứng, nếu có, phải bị phá vỡ?", o: ["Vì nếu không, bạn đời sẽ nặng bằng hạt gốc và ta đã thấy từ lâu", "Vì toán học cấm", "Vì graviton nặng", "Vì proton phân rã"], a: 0, e: "Một selectron nặng 0,511 MeV sẽ rất dễ tạo ra – không ai thấy, nên bạn đời phải nặng hơn." },
          { q: "Siêu đối xứng cần ít nhất bao nhiêu boson Higgs?", num: 5, tol: 0, e: "h, H, A, H⁺ và H⁻." },
          { q: "Gravitino có spin bằng bao nhiêu?", o: ["0", "½", "1", "3/2"], a: 3, e: "Graviton có spin 2, bạn đời chênh ½ nên gravitino có spin 3/2." },
          { q: "Nếu R-parity bị vi phạm thì bạn đời nhẹ nhất vẫn bền và là vật chất tối.", tf: false, e: "Không – khi đó nó có thể phân rã thành hạt thường, và vật chất tối phải là thứ khác." }
        ]
      },
      /* ---------- B6 (id hatcobangt-7) ---------- */
      {
        id: "hatcobangt-7",
        title: "Biến thể III: thống nhất lớn, Higgs mới, neutrino & loại hạt", level: "DC", min: 13,
        tags: "SU(5) SO(10) E6 E8 Pati Salam trai phai trinification 331 B-L 2HDM Higgs tam tuyen little twin composite technicolor unparticle da vu tru seesaw bap benh Zee scotogenic nuMSM Froggatt Nielsen A4 Koide Nelson Barr Z' W' leptoquark axigluon vector-like luc thu nam sinh baryon leptogenesis Affleck Dine",
        lead: "Các cách “nối thêm” vào Mô hình Chuẩn: thêm đối xứng, thêm boson Higgs, thêm neutrino, thêm lực. Mỗi cách trả lời một câu hỏi mở của bài 1.",
        body: `
${moi(["<b>Nhóm đối xứng</b> (symmetry group): tập hợp các phép “xoay” không làm đổi định luật. SU(5), SO(10), E₆… là tên các nhóm này – chỉ cần coi chúng như tên riêng.", "<b>Cơ chế bập bênh</b> (seesaw mechanism): hạt đối tác càng nặng thì neutrino càng nhẹ."])}
<h2>1. Gộp ba lực thành một</h2>
<p>Trả lời câu hỏi: vì sao điện tích “tròn số”, vì sao có ba lực? Nhóm càng lớn, càng nhiều hạt mới.</p>
${f("gutnest")}
${f("gut1")}
${H("gut")}
<h2>2. Higgs mới và câu hỏi “vì sao hấp dẫn yếu thế”</h2>
${f("higg1")}
${f("clockw")}
${H("higg")}
<h2>3. Vì sao neutrino nhẹ thế?</h2>
${f("neut1")}
${H("neut")}
<h2>4. Vì sao có ba thế hệ, và có lực nào khác không?</h2>
${f("flav1")}
${H("flav")}
<h2>5. Vì sao vật chất thắng phản vật chất?</h2>
<p>Năm 1967, Andrei Sakharov chỉ ra ba điều kiện cần: số baryon phải có thể thay đổi; C và CP phải bị vi phạm; và vũ trụ phải có lúc lệch khỏi cân bằng nhiệt. Mỗi giả thuyết dưới đây là một cách thoả cả ba (hoặc né chúng).</p>
${ph("sakharov", "Andrei Sakharov.", [], "small")}
${f("bary1")}
${H("bary")}`,
        key: ["Thống nhất lớn: SU(5) (bản đơn giản bị loại), SU(5) lật, SO(10), Pati – Salam, trái – phải, E₆…", "Higgs mới: hai lưỡng tuyến, đơn tuyến, tam tuyến, ghép, nhỏ, song sinh; technicolor và mô hình không Higgs phần lớn đã bị loại.", "Khối lượng neutrino: Dirac, bập bênh loại I – II – III, vòng lặp; neutrino trơ cỡ eV bản đơn giản bị loại ở mức 95% (2025).", "Ba điều kiện Sakharov: đổi số baryon, vi phạm C và CP, lệch khỏi cân bằng."],
        quiz: [
          { q: "Trong mô hình Pati – Salam, lepton được coi là gì?", o: ["“Màu thứ tư” của quark", "Phản quark", "Một loại gluon", "Hạt Higgs"], a: 0, e: "Pati và Salam (1974) gộp lepton với quark bằng cách coi lepton là màu thứ tư." },
          { q: "Ý tưởng “bập bênh” nói rằng neutrino rất nhẹ vì:", o: ["đối tác của nó rất nặng", "nó mang điện", "nó chạy chậm", "nó là phản electron"], a: 0, e: "Giống hai đầu bập bênh: đối tác càng nặng, neutrino thường càng nhẹ." },
          { q: "Điều nào KHÔNG thuộc ba điều kiện Sakharov?", o: ["Số baryon có thể thay đổi", "Vi phạm C và CP", "Lệch khỏi cân bằng nhiệt", "Có đúng 118 nguyên tố"], a: 3, e: "Ba điều kiện là để giải thích dư vật chất trong vũ trụ sơ khai, trước khi có nguyên tố nào." },
          { q: "Việc tìm ra boson Higgs năm 2012 đã loại trực tiếp nhóm mô hình nào?", o: ["Mô hình không Higgs", "SO(10)", "Bập bênh loại I", "Lý thuyết dây"], a: 0, e: "Các mô hình không có boson Higgs nào thì mâu thuẫn ngay với phát hiện này." },
          { q: "SU(5) đơn giản nhất bị loại vì proton sống lâu hơn dự đoán của nó.", tf: true, e: "Đúng – thí nghiệm không thấy proton phân rã nhanh như bản SU(5) tối thiểu đoán." }
        ]
      },
      /* ---------- B7 (id hatcobangt-8) ---------- */
      {
        id: "hatcobangt-8",
        title: "Biến thể IV: lý thuyết dây, hấp dẫn lượng tử & chiều phụ", level: "DC", min: 12,
        tags: "day boson loai I IIA IIB heterotic thuyet M F-theory D-brane mang phong canh dam lay KKLT BFSS AdS/CFT toan anh hap dan luong tu vong bot spin CDT Regge tap nhan qua an toan tiem can Horava twistor khong giao hoan entropy ER=EPR Oppenheim chronon tuong lua fuzzball dao Kaluza Klein ADD Randall Sundrum DGP chieu toi",
        lead: "Tất cả đều nhắm tới một câu hỏi: hấp dẫn và lượng tử gặp nhau thế nào ở thang nhỏ nhất, khoảng 10⁻³⁵ mét?",
        body: `
<p>Chưa phương án nào dưới đây có bằng chứng thực nghiệm. Chúng được so sánh chủ yếu qua việc toán học có tự nhất quán không, và có tái tạo được thuyết tương đối rộng ở thang lớn không.</p>
${moi(["<b>Màng</b> (brane): vật thể nhiều chiều mà dây có thể bám vào – “dây” là màng một chiều.", "<b>Toàn ảnh</b> (holography): thông tin của một vùng không gian ghi trên mặt biên của nó.", "<b>Chiều phụ</b> (extra dimension): hướng không gian ngoài ba hướng ta biết, có thể cuộn rất nhỏ."])}
${w("zoom", { at: -34 }, "Độ dài Planck – sân chơi của mọi giả thuyết trong bài này.")}
<h2>1. Họ dây</h2>
<p>Có năm phiên bản dây 10 chiều; thuyết M cho thấy chúng có thể là năm góc nhìn của cùng một thứ.</p>
${f("str1")}
${f("ads")}
${ph("thooft", "Gerard ’t Hooft, người đưa ra nguyên lí toàn ảnh năm 1993.", [], "small")}
${H("str")}
<h2>2. Hấp dẫn lượng tử không dùng dây</h2>
${f("qg1")}
${f("qg2")}
${H("qg")}
<h2>3. Thông tin rơi vào lỗ đen đi đâu?</h2>
<p>Lượng tử nói thông tin không bao giờ mất. Nhưng theo tính toán của Hawking, lỗ đen bốc hơi và dường như xoá sạch thông tin. Các lời giải được đề xuất:</p>
${ph("m87", "Lỗ đen ở tâm thiên hà M87, ảnh công bố năm 2019. Quầng sáng là khí nóng quanh nó.", [], "mid")}
${ph("hawking", "Stephen Hawking, 2006.", [], "small")}
${f("bhinfo")}
${f("bh1")}
${H("bh")}
<h2>4. Chiều không gian phụ</h2>
${f("xd1")}
${H("xd")}`,
        key: ["Năm loại dây 10 chiều: I, IIA, IIB, lai SO(32), lai E₈ × E₈; thuyết M (11 chiều) nối chúng.", "Dây boson (26 chiều) không mô tả được electron và quark.", "Không dùng dây: hấp dẫn lượng tử vòng, tam giác hoá động nhân quả, tập nhân quả, an toàn tiệm cận, Hořava – Lifshitz…", "Nghịch lí thông tin: bù trừ, tường lửa, cuộn lông, tàn dư, đảo lượng tử…", "Chiều phụ: Kaluza – Klein, ADD, Randall – Sundrum, phổ quát, chiều tối."],
        quiz: [
          { q: "Có bao nhiêu phiên bản lý thuyết dây siêu đối xứng 10 chiều?", num: 5, tol: 0, e: "Loại I, IIA, IIB, lai SO(32) và lai E₈ × E₈." },
          { q: "Vì sao dây boson không thể mô tả thế giới thật?", o: ["Nó không chứa electron hay quark (fermion)", "Nó cần quá ít chiều", "Nó đã được đo và sai", "Nó không có toán học"], a: 0, e: "Dây boson chỉ có boson, lại chứa tachyon và cần 26 chiều." },
          { q: "“Tường lửa” là lời giải đề xuất cho câu hỏi nào?", o: ["Thông tin rơi vào lỗ đen đi đâu", "Vì sao có ba thế hệ", "Khối lượng neutrino", "Tuổi thọ neutron"], a: 0, e: "Đề xuất năm 2012: rìa lỗ đen có thể là một bức tường năng lượng cao." },
          { q: "Mô hình ADD giải thích hấp dẫn yếu như thế nào?", o: ["Hấp dẫn “rò” vào các chiều phụ lớn", "Graviton rất nặng", "Khối lượng là ảo giác", "Lực điện che mất hấp dẫn"], a: 0, e: "Nếu chỉ hấp dẫn lan vào chiều phụ, phần còn lại trong ba chiều của ta sẽ trông rất yếu." },
          { q: "Hấp dẫn lượng tử vòng đã được thí nghiệm xác nhận.", tf: false, e: "Chưa – chưa phương án hấp dẫn lượng tử nào có bằng chứng thực nghiệm." }
        ]
      },
      /* ---------- B8 (id hatcobangt-9) ---------- */
      {
        id: "hatcobangt-9",
        title: "Biến thể V: các hạt & trạng thái giả định khác", level: "PT", min: 12,
        tags: "graviton khoi luong radion dilaton moduli inflaton curvaton quintessence chameleon symmetron galileon don cuc tu Dirac dyon photon tu preon rishon haplon geon day vu tru tuong mien instanton skyrmion glueball odderon pomeron meson lai toponium hexaquark H-dibaryon muonium tauonium sphaleron Hawking Unruh Schwinger",
        lead: "Những cái tên còn lại trong “sở thú” giả định – và một nhóm đặc biệt: những thứ mà vật lí đã biết dự đoán gần như chắc chắn, chỉ là chưa ai tận mắt thấy.",
        body: `
${moi(["<b>Trường vô hướng</b> (scalar field): trường chỉ có độ lớn, không có hướng – như bản đồ nhiệt độ. Trường Higgs là ví dụ duy nhất đã xác nhận ở tầng cơ bản.", "<b>Khuyết tật tôpô</b> (topological defect): “vết gấp” của một trường không thể vuốt phẳng, giống nếp xoắn trên tấm thảm."])}
<h2>1. Họ hàng của graviton</h2>
${f("grav1")}
${H("grav")}
<h2>2. Trường vô hướng của vũ trụ</h2>
<p>Được đề xuất để giải thích lạm phát vũ trụ và năng lượng tối. Chi tiết ở lớp 8.</p>
${f("inflat")}
${f("scal1")}
${H("scal")}
<h2>3. Photon lạ và đơn cực từ</h2>
${f("monop")}
${f("mono1")}
${H("mono")}
<h2>4. Bên trong quark và lepton có gì không?</h2>
<p>Đến nay quark và electron vẫn như những điểm. Nếu có cấu trúc, nó phải nhỏ hơn khoảng 10⁻¹⁹ mét.</p>
${f("comp1")}
${H("comp")}
<h2>5. Nếp gấp của trường</h2>
${f("defe1")}
${H("defe")}
<h2>6. Hadron và trạng thái lạ của lực mạnh</h2>
<p>Nhiều mục ở đây đã có ứng viên thật trong dữ liệu; câu hỏi còn lại là hiểu đúng bản chất của chúng.</p>
${f("qcdph")}
${f("hadr1")}
${H("hadr")}
<h2>7. Gần như chắc chắn có, chưa ai thấy</h2>
<p>Khác với các mục trên, nhóm này <b>không cần vật lí mới</b>: chúng là hệ quả của các lí thuyết đã được kiểm chứng.</p>
${f("pred1")}
${H("pred")}`,
        key: ["Graviton có thể có họ hàng: radion, dilaton, moduli, graviton Kaluza – Klein.", "Trường vô hướng giả định: inflaton, tinh chất thứ năm, tắc kè hoa…", "Đơn cực từ có nhiều loại: Dirac, ’t Hooft – Polyakov, điện – yếu, dyon.", "Có ứng viên thật: glueball X(2370), meson lai, toponium (2025), odderon.", "Dự đoán chắc nhưng chưa thấy: muonium thật, tauonium thật, sphaleron, bức xạ Hawking, nền neutrino vũ trụ."],
        quiz: [
          { q: "Nhóm nào là <b>dự đoán của vật lí đã biết</b>, chỉ là chưa thấy?", o: ["Muonium thật, bức xạ Hawking", "Rishon, haplon", "Tắc kè hoa, galileon", "Radion, dilaton"], a: 0, e: "Hai thứ này không cần hạt hay lực mới; các nhóm còn lại đều cần vật lí mới." },
          { q: "Rishon là gì?", o: ["Hạt giả định nằm bên trong quark và lepton", "Một loại meson", "Bạn đời của photon", "Hạt vật chất tối"], a: 0, e: "Harari và Shupe (1979): chỉ hai loại rishon T và V ghép ra mọi quark và lepton." },
          { q: "Toponium là trạng thái gần như liên kết của cặp hạt nào?", o: ["Quark top và phản top", "Electron và positron", "Muon và phản muon", "Hai proton"], a: 0, e: "CMS và ATLAS thấy tín hiệu mạnh gần ngưỡng tạo cặp top năm 2025; cách hiểu chính xác còn được nghiên cứu." },
          { q: "Hạt vừa mang điện tích vừa mang từ tích gọi là:", o: ["Dyon", "Gluon", "Inflaton", "Geon"], a: 0, e: "Dyon là “đơn cực từ có thêm điện tích”." },
          { q: "Muonium thật (μ⁺μ⁻) đã được quan sát.", tf: false, e: "Chưa – lí thuyết chắc chắn, nhưng tới nay chưa thí nghiệm nào thấy." }
        ]
      },
      /* ---------- B9 (id hatcobangt-10) ---------- */
      {
        id: "hatcobangt-10",
        title: "Biến thể VI: diễn giải lượng tử & những luật có thể bị phá vỡ", level: "PT", min: 11,
        tags: "dien giai Copenhagen nhieu the gioi nhieu tam tri Bohm lich su nhat quan quan he QBism tap hop giao dich hai vector tinh thai ngau nhien Wigner Darwin logic nhan qua nguoc GRW CSL Diosi Penrose sieu tat dinh Lorentz CPT Pauli mu e gamma EDM hang so thay doi ether bien Dirac Sakata bootstrap",
        lead: "Có những giả thuyết không thêm hạt nào, mà đặt câu hỏi về chính các định luật: hàm sóng có thật không, và luật nào có thể không đúng tuyệt đối?",
        body: `
${moi(["<b>Cách diễn giải</b> (interpretation): cùng công thức, cùng dự đoán, khác câu chuyện về “thực tại”.", "<b>Mômen lưỡng cực điện</b> (electric dipole moment, EDM): nếu khác 0, hạt hơi “méo” về điện – dấu hiệu vi phạm CP mới."])}
<h2>1. Cùng công thức, khác câu chuyện</h2>
<p>Các cách dưới đây không bị thí nghiệm phân biệt (trừ mục cuối đã bị loại). Chọn cách nào hiện là vấn đề quan điểm.</p>
${f("inte1")}
${H("inte")}
<h2>2. Sửa chính cơ học lượng tử</h2>
<p>Khác nhóm trên, những ý này <b>đổi phương trình</b> hoặc đổi giả định gốc, nên một số có thể kiểm tra được.</p>
${f("coll1")}
${ph("penrose", "Roger Penrose cho rằng chính trọng lực làm hàm sóng sụp đổ.", [], "small")}
${H("coll")}
<h2>3. Đi tìm vết nứt của các định luật</h2>
<p>Đây là các phép thử: chưa luật nào bị phá vỡ, nhưng mỗi giới hạn mới loại bớt nhiều lí thuyết.</p>
${f("viol1")}
${H("viol")}
<h2>4. Bảo tàng: những giả thuyết đã bị thay thế</h2>
<p>Từng được các nhà khoa học giỏi nhất nghiêm túc cân nhắc. Chúng nhắc ta rằng nhiều ý tưởng ở trên rồi cũng sẽ vào bảo tàng này.</p>
${f("hist1")}
${ph(["kelvin", "smoke"], "Lord Kelvin từng đoán nguyên tử là những vòng xoáy trong ether, giống vòng khói.", ["Lord Kelvin", "Một vòng khói"], "small")}
${ph("mm87", "Hình trong bài báo năm 1887 của Michelson và Morley. Máy đặt trên phiến đá nổi trong thuỷ ngân để xoay được. Họ không tìm thấy ether.", [], "mid")}
${H("hist")}`,
        key: ["Diễn giải lượng tử: cùng dự đoán, khác câu chuyện – chưa thí nghiệm nào phân biệt được.", "Các mô hình sụp đổ (GRW, CSL, Diósi – Penrose) đổi phương trình nên kiểm tra được.", "Chưa thấy vi phạm: Lorentz, CPT, Pauli, bảo toàn điện tích; μ → eγ < 1,5×10⁻¹³ (2025); mômen lưỡng cực điện electron < 4,1×10⁻³⁰ e·cm.", "Phản hydro rơi xuống như vật chất thường (ALPHA-g, 2023).", "Đã bị thay thế: ether, nguyên tử xoáy, biển Dirac, mô hình Sakata."],
        quiz: [
          { q: "Vì sao chưa thể nói “nhiều thế giới” hay “Copenhagen” đúng hơn bằng thí nghiệm?", o: ["Chúng cho cùng dự đoán", "Chưa ai tính", "Bị cấm nghiên cứu", "Cả hai đã bị loại"], a: 0, e: "Cùng công thức nên cùng kết quả đo; khác nhau ở cách hiểu." },
          { q: "Điểm khác của mô hình sụp đổ GRW so với các cách diễn giải là:", o: ["Nó đổi phương trình nên có thể kiểm tra được", "Nó không dùng toán", "Nó cần 26 chiều", "Nó đã được xác nhận"], a: 0, e: "GRW thêm sự sụp đổ ngẫu nhiên thật sự – có hệ quả đo được." },
          { q: "Thí nghiệm ALPHA-g (2023) cho thấy phản hydro:", o: ["Rơi lên", "Rơi xuống", "Đứng yên", "Biến mất"], a: 1, e: "Phản vật chất rơi xuống trong trọng trường Trái Đất, đúng như dự đoán." },
          { q: "Nếu thấy phân rã beta kép không neutrino, ta kết luận được điều gì?", o: ["Số lepton không được bảo toàn và neutrino là phản hạt của chính nó", "Neutrino không có khối lượng", "Electron có màu", "Proton bền tuyệt đối"], a: 0, e: "Hai neutrino “triệt tiêu” nhau chỉ khi chúng là hạt Majorana. Tới nay chưa thấy." },
          { q: "Ether – môi trường để ánh sáng truyền – vẫn được vật lí hiện đại sử dụng.", tf: false, e: "Không – thí nghiệm Michelson – Morley (1887) và thuyết tương đối hẹp đã khiến ý tưởng này không còn cần thiết." }
        ]
      },
      /* ---------- B10 (id hatcobangt-11) ---------- */
      {
        id: "hatcobangt-11",
        title: "Dị thường: những tín hiệu lạ còn mở & đã khép lại", level: "PT", min: 10,
        tags: "di thuong tuoi tho neutron R(D) R(D*) B K mu mu Cabibbo gallium BEST LSND MiniBooNE 95 GeV X17 CDF W tam Ngan Ha 3,5 keV ANITA Amaterasu KM3NeT muon g-2 R(K) ban kinh proton DAMA XENON1T 750 GeV OPERA pentaquark 17 keV Oops-Leon",
        lead: "Vật lí mới thường bắt đầu bằng một con số không khớp. Nhưng phần lớn con số không khớp lại là nhiễu, lỗi máy hoặc tính toán chưa đủ kĩ.",
        body: `
${moi(["<b>Dị thường</b> (anomaly): kết quả đo lệch khỏi dự đoán, chưa rõ vì sao.", "<b>Sigma (σ)</b>: thước đo độ lệch so với nhiễu. 3σ là dấu hiệu, 5σ mới gọi là phát hiện (bài 17 của lớp 1A)."])}
<h2>1. Còn mở</h2>
<p>Tình trạng tính đến cuối năm 2026. Con số có thể đổi khi có dữ liệu mới.</p>
${f("nlife")}
${f("sigbar")}
${f("anop1")}
${ph(["cdf", "ams"], "Hai máy đo có mặt trong danh sách trên.", ["CDF (Fermilab): số đo khối lượng W năm 2022 cao hơn mọi nhóm khác", "AMS-02, máy đếm positron trên Trạm Vũ trụ Quốc tế (hình dựng của NASA)"])}
${H("anop")}
<h2>2. Đã khép lại</h2>
<p>Mỗi mục từng lên báo như “sắp có vật lí mới”.</p>
${f("ancl1")}
${H("ancl")}
${w("peak", { m: 125 }, "Thu ít dữ liệu, nhiễu tự tạo ra những “đỉnh” giả. Thu nhiều hơn, đỉnh giả biến mất – còn đỉnh thật lớn dần.")}
<div class="callout key"><b>Ba câu hỏi trước một dị thường</b>Có nhóm độc lập nào thấy giống vậy không? Dự đoán lí thuyết có chắc không? Thêm dữ liệu thì độ lệch tăng hay giảm?</div>`,
        key: ["Còn mở: tuổi thọ neutron (877,8 s so với 888,1 s), R(D) và R(D*), gallium, LSND – MiniBooNE, X17, khối lượng W của CDF, tâm Ngân Hà…", "Đã khép lại: muon g − 2, R(K), DAMA/LIBRA, 750 GeV, neutrino nhanh hơn ánh sáng, pentaquark Θ⁺…", "Nguyên nhân thường gặp: nhiễu thống kê, lỗi thiết bị, tính toán chưa đủ.", "Phải có xác nhận độc lập."],
        quiz: [
          { q: "“Câu đố tuổi thọ neutron” là gì?", o: ["Hai cách đo cho hai giá trị lệch nhau khoảng 10 giây", "Neutron không bao giờ phân rã", "Neutron sống 10 năm", "Không ai đo được"], a: 0, e: "Đo trong bình được 877,8 s, đếm trong chùm được 888,1 s." },
          { q: "“Neutrino nhanh hơn ánh sáng” (2011) hoá ra do:", o: ["Một dây cáp quang cắm lỏng", "Chiều phụ", "Tachyon", "Lỗ sâu"], a: 0, e: "Nhóm OPERA tự tìm ra lỗi thiết bị vào năm 2012." },
          { q: "Vì sao đỉnh 750 GeV (2015) biến mất?", o: ["Thêm dữ liệu cho thấy đó chỉ là nhiễu thống kê", "Hạt đã phân rã hết", "LHC bị tắt", "Dữ liệu bị xoá"], a: 0, e: "Một độ lệch ngẫu nhiên; tới tháng 8/2016 dữ liệu mới không còn thấy." },
          { q: "Một kết quả 7σ của đúng một thí nghiệm, trong khi các thí nghiệm khác không đồng ý, có đủ để kết luận không?", o: ["Có, 7σ là chắc chắn", "Chưa, cần hiểu vì sao các phép đo mâu thuẫn"], a: 1, e: "Khối lượng W của CDF (2022) là ví dụ: CMS và ATLAS lại khớp với dự đoán." },
          { q: "Dị thường muon g − 2 hiện vẫn là bằng chứng mạnh nhất cho hạt mới.", tf: false, e: "Không – đến năm 2025, tính toán mới và số đo cuối cùng đã khớp nhau." }
        ]
      },
      /* ---------- Tổng kết (giữ id hatcobangt-4 để không mất điểm quiz đã lưu) ---------- */
      {
        id: "hatcobangt-4",
        title: "Tổng kết 1B: tra cứu mọi câu hỏi mở & giả thuyết", level: "NM", min: 8,
        tags: "tong ket lop 1B danh muc gia thuyet cau hoi mo cach doc tin khoa hoc",
        lead: "Tất cả giả thuyết của lớp 1B trong một bộ tra cứu, kèm bảng tóm tắt theo mức độ. Sau đó, bước lên lớp 2.",
        body: `
<h2>1. Bộ tra cứu</h2>
<p>Có <b>${HY.items.length}</b> mục trong ${HY.groups.length} nhóm. Gõ tên tiếng Việt hoặc tiếng Anh, có dấu hay không dấu đều được; hoặc lọc theo nhóm và mức độ.</p>
${w("hypo", {}, "Chạm vào tên nhóm để mở bài học tương ứng.")}
<div class="callout warn"><b>Danh mục này có “hết” không?</b>Không danh mục giả thuyết nào có thể hết: mỗi tuần các nhà lí thuyết lại đăng thêm ý tưởng mới. Ở đây có những giả thuyết có tên riêng và được nhắc đến nhiều; các mô hình chỉ xuất hiện trong vài bài báo thì không liệt kê.</div>
${f("map1b")}
<h2>2. Tóm tắt theo mức độ</h2>
<table><tr><th>Mức độ</th><th>Gồm</th></tr>
<tr><td>${OPEN} hiện tượng đã đo, nguyên nhân chưa biết</td><td>dư vật chất so với phản vật chất; khối lượng và bản chất neutrino; vấn đề thứ bậc (hấp dẫn yếu); vấn đề CP mạnh; câu đố vị (3 thế hệ, ~19 tham số); lượng tử hoá điện tích; spin proton; giam hãm (chưa chứng minh toán học); độ bền chân không; vật chất tối là gì; năng lượng chân không (10¹²⁰); hấp dẫn lượng tử; bài toán đo lường</td></tr>
<tr><td>${HY.badge("p")}</td><td>muonium thật, tauonium thật, baryon ba quark charm, sphaleron, Higgs tự tương tác, nền neutrino vũ trụ, hiệu ứng Schwinger, bức xạ Hawking, hiệu ứng Unruh</td></tr>
<tr><td>${HY.badge("m")}</td><td>glueball, meson lai, toponium, odderon, hexaquark d*(2380), instanton</td></tr>
<tr><td>${HYP} hạt giả định</td><td>graviton, axion, WIMP, neutralino, neutrino trơ, photon tối, neutrino Majorana, đơn cực từ, leptoquark, Z′, W′, boson X/Y, preon, hạt siêu đối xứng, X17, inflaton, radion, dilaton… (bài 4–8)</td></tr>
<tr><td>${HYP} khung lí thuyết</td><td>siêu đối xứng, thống nhất lớn (SU(5), SO(10)), phân rã proton, thuyết vạn vật, lý thuyết dây, thuyết M, hấp dẫn lượng tử vòng, an toàn tiệm cận, tập nhân quả, hấp dẫn nổi lên, nguyên lí toàn ảnh, AdS/CFT, bọt không – thời gian, độ dài nhỏ nhất, chiều không gian phụ (Kaluza – Klein, ADD, Randall – Sundrum), Higgs ghép, cơ chế bập bênh, sinh lepton… (bài 5–7)</td></tr>
<tr><td>Cách diễn giải (cùng dự đoán)</td><td>Copenhagen, nhiều thế giới, sóng dẫn đường, sụp đổ khách quan, QBism</td></tr>
<tr><td>${NO}</td><td>tachyon, thế hệ thứ tư đơn giản, quark tự do, lỗ đen siêu nhỏ ở LHC, technicolor đơn giản, SU(5) đơn giản, biến ẩn cục bộ, MACHO, TeVeS bản gốc, dây boson, E₈ của Lisi, ether…</td></tr>
<tr><td>${HY.badge("q")} dị thường</td><td>tuổi thọ neutron, R(D) và R(D*), gallium, X17, khối lượng W của CDF… (bài 10)</td></tr>
<tr><td>${HY.badge("x")} dị thường</td><td>muon g − 2, R(K), DAMA/LIBRA, 750 GeV, neutrino nhanh hơn ánh sáng… (bài 10)</td></tr></table>
<h2>3. Cách đọc một tin khoa học</h2>
<ul>
<li>Đã có <b>thí nghiệm độc lập</b> xác nhận chưa, hay mới một nhóm?</li>
<li>Độ tin cậy bao nhiêu sigma? 3σ chỉ là “dấu hiệu”, 5σ mới là “phát hiện”.</li>
<li>Đó là <b>đo trực tiếp</b> hay suy luận từ mô hình?</li>
<li>“Các nhà khoa học cho rằng…” thường là giả thuyết; “đã đo được…” mới là kết quả.</li>
</ul>
${f("newsq")}
<h2>4. Bước lên lớp 2</h2>
${w("roadmap", { at: 1 })}
<p>Câu hỏi mở màn lớp 2: hạt nhân chứa nhiều proton đều mang điện dương và <b>đẩy nhau rất mạnh</b>. Vậy cái gì giữ hạt nhân không nổ tung? Câu trả lời nằm ở phần “rò rỉ” của lực mạnh – cùng với đồng vị, năng lượng liên kết và phóng xạ.</p>
<p><a href="#/chapter/nhan">Mở lớp 2 ›</a></p>`,
        key: ["Bộ tra cứu gồm các giả thuyết có tên riêng của lớp 1; không danh mục nào có thể hết hẳn.", "1B xếp theo mức độ: câu hỏi mở → dự đoán chưa xác nhận → hạt giả định → khung lí thuyết → đã bị loại.", "3σ là dấu hiệu, 5σ là phát hiện; cần xác nhận độc lập.", "Lớp 2: vì sao hạt nhân không nổ tung?"],
        quiz: [
          { q: "Điều nào <b>vẫn là giả thuyết</b>?", o: ["Positron", "Boson Higgs", "Graviton", "Quark top"], a: 2, e: "Positron, Higgs và quark top đều đã được tìm thấy; graviton thì chưa." },
          { q: "Một kết quả 3σ trong vật lí hạt được gọi là:", o: ["Phát hiện chắc chắn", "Dấu hiệu, cần thêm dữ liệu", "Sai chắc chắn", "Định luật"], a: 1, e: "Phải đạt 5σ và được xác nhận độc lập mới gọi là phát hiện." },
          { q: "Tachyon (hạt nhanh hơn ánh sáng) thuộc nhóm nào?", o: ["Đã xác nhận", "Phần lớn đã bị loại", "Dự đoán mạnh", "Hạt của Mô hình Chuẩn"], a: 1, e: "Không có bằng chứng và đa số nhà vật lí cho rằng không tồn tại." },
          { q: "Vật chất tối là câu hỏi mở vì đã thấy tác động hấp dẫn của nó nhưng chưa biết nó là hạt gì.", tf: true, e: "Đúng – bằng chứng gián tiếp rất mạnh, bản chất chưa biết." }
        ]
      }
    ]
  });
})();
