/* LỘ TRÌNH NHẬP MÔN · LỚP 5A: chất & phản ứng – những điều đã chứng minh. */
(function () {
  var Chem = window.Chem, w = Chem.w, moi = Chem.newWords, B = Chem.figBits, k = Chem.kit, F = k.F, G = k.G, E = k.E, S = k.S, X = k.X, P = k.P, tb = k.tb, ul = k.ul, ol = k.ol, deep = k.deep, box = k.box, L = k.L, mol = B.mol, water = B.water;
  /* cốc nước: mức đầy 0–1, màu, nội dung vẽ thêm */
  var cup = B.cup = function (g, x, y, wd, hh, lv, c) { var K = g.K; return ['<path d="M' + (x - wd / 2 + 2) + " " + (y - hh * lv) + "H" + (x + wd / 2 - 2) + "V" + (y - 4) + "Q" + (x + wd / 2 - 2) + " " + (y - 1) + " " + (x + wd / 2 - 6) + " " + (y - 1) + "H" + (x - wd / 2 + 6) + "Q" + (x - wd / 2 + 2) + " " + (y - 1) + " " + (x - wd / 2 + 2) + " " + (y - 4) + 'Z" fill="' + (c || "#4dabf7") + '" opacity=".38"/>', g.pa("M" + (x - wd / 2) + " " + (y - hh) + "V" + (y - 5) + "Q" + (x - wd / 2) + " " + y + " " + (x - wd / 2 + 6) + " " + y + "H" + (x + wd / 2 - 6) + "Q" + (x + wd / 2) + " " + y + " " + (x + wd / 2) + " " + (y - 5) + "V" + (y - hh), 0, K.M, 2.2)]; };
  function dots(g, a, c, r) { return a.map(function (p) { return g.ball(p[0], p[1], r || 5, p[2] || c); }); }

  Chem.chapter({
    id: "l5a", icon: "🔵", title: "Lớp 5A · Chất & phản ứng: những điều đã chứng minh",
    desc: "Từ vài phân tử tới cả một cốc: hỗn hợp, các thể, dung dịch, phản ứng, năng lượng, entropy, tốc độ, cân bằng, acid – base, pin, và hoá học làm ra đồ vật quanh bạn.",
    lessons: [
L("Từ một phân tử tới một cốc nước: chất, hỗn hợp & mol", "NM", 12, "Một cốc nước chứa nhiều phân tử hơn số cốc nước trong mọi đại dương. Làm sao đếm nổi?", `
${moi(["<b>Chất tinh khiết</b> (pure substance): chỉ một loại chất. <b>Hỗn hợp</b> (mixture): nhiều chất ở chung.", "<b>Mol</b>: một “tá” khổng lồ gồm 6,022 × 10²³ hạt.", "<b>Khối lượng mol</b> (molar mass): khối lượng của một mol, tính bằng gam."])}
<h2>1. Phân loại mọi thứ quanh bạn</h2>
${F("e_tree", 168, "Cây phân loại vật chất ở lớp 5.", g => { const K = g.K; return [g.bx(118, 4, 104, 28, "vật chất", { b: 1 }), g.ar(140, 34, 92, 52), g.ar(200, 34, 248, 52), g.bx(30, 54, 120, 28, "chất tinh khiết", { f: K.A, o: .15, s: K.A, b: 1 }), g.bx(190, 54, 120, 28, "hỗn hợp", { f: K.G, o: .15, s: K.G, b: 1 }), g.ar(66, 84, 44, 102), g.ar(110, 84, 128, 102), g.ar(228, 84, 212, 102), g.ar(276, 84, 294, 102), g.t(44, 118, "đơn chất", { b: 1 }), g.t(44, 134, "vàng, oxygen", { z: 11, c: K.M }), g.t(128, 118, "hợp chất", { b: 1 }), g.t(128, 134, "nước, muối", { z: 11, c: K.M }), g.t(212, 118, "đồng nhất", { b: 1 }), g.t(212, 134, "nước muối,\nkhông khí", { z: 11, c: K.M }), g.t(298, 118, "không\nđồng nhất", { b: 1 }), g.t(298, 150, "sữa, granite", { z: 11, c: K.M })]; })}
<h2>2. Mol: đếm bằng cách cân</h2>
<p>Không ai đếm được từng phân tử. Người ta cân. Một mol nước nặng <b>18 gam</b>, khoảng hai ngụm, chứa 6,022 × 10²³ phân tử.</p>
${G("e_mol", "Một mol của sáu chất: cùng số hạt, khác khối lượng.", [["Carbon:\n12 g", E("⚫")], ["Nước:\n18 g", E("💧")], ["Sắt:\n56 g", E("🔩")], ["Muối ăn:\n58 g", E("🧂")], ["Đường kính:\n342 g", E("🍬")], ["Khí ở 25 °C:\nkhoảng 24,5 lít", E("🎈")]])}
${box("6 × 10²³ lớn cỡ nào?", "Một mol hạt cát phủ kín Việt Nam dày hàng trăm mét. Một mol giây dài hơn tuổi vũ trụ hơn một triệu lần.", "fun")}
${w("molar", { f: "H2O" }, "Gõ công thức để tính khối lượng mol.")}
<h2>3. Nồng độ</h2>
${F("e_conc", 118, "Cùng lượng nước, nhiều hạt tan hơn là đặc hơn.", g => { const K = g.K, r = B.rnd(5), one = (x, n, t) => [B.cup(g, x, 84, 66, 66, .8), Array.from({ length: n }, () => g.ci(x - 25 + r() * 50, 38 + r() * 40, 3.2, K.R)), g.t(x, 104, t, { b: 1 })]; return [one(56, 4, "loãng"), one(170, 14, "đặc"), one(284, 34, "gần bão hoà")]; })}
<p>Nồng độ mol (molarity) là số mol chất tan trong một lít dung dịch: <b>c = n / V</b>.</p>
${deep([["chat-3", "Chất tinh khiết & hỗn hợp"], ["mol-1", "Mol & số Avogadro"], ["mol-5", "Độ tan & nồng độ"]])}`,
["Chất tinh khiết gồm đơn chất và hợp chất; hỗn hợp trộn nhiều chất.", "Một mol là 6,022 × 10²³ hạt; cân để đếm.", "Nồng độ cho biết chất tan nhiều hay ít."],
[["Nước muối là:", ["đơn chất", "hợp chất", "hỗn hợp đồng nhất", "nguyên tố"], 2, "Nhìn đâu cũng giống nhau nhưng gồm nhiều chất."], ["Một mol nước nặng bao nhiêu gam?", { num: 18, tol: .1, unit: "g" }, "2 × 1 + 16 = 18."], ["Mol dùng để làm gì?", ["đo nhiệt độ", "đếm số hạt rất lớn", "đo độ dài", "đo màu"], 1, "Giống “tá” nhưng khổng lồ."], ["Một mol sắt và một mol carbon có số nguyên tử bằng nhau.", true, "Chỉ khối lượng khác nhau."]]),

L("Rắn, lỏng, khí… và hơn thế nữa", "NM", 12, "Nước đá, nước lỏng, hơi nước: cùng một phân tử, chỉ khác cách chúng nhảy múa.", `
${moi(["<b>Thể</b> hay trạng thái (state of matter): rắn, lỏng, khí, plasma…", "<b>Điểm ba</b> (triple point): nhiệt độ và áp suất mà ba thể cùng tồn tại.", "<b>Nhiệt ẩn</b> (latent heat): nhiệt dùng để chuyển thể, không làm nóng thêm."])}
<h2>1. Bốn thể chính</h2>
${G("e_state", "Càng nóng, hạt càng chạy mạnh và rời xa nhau.", [["Rắn: rung\ntại chỗ", (x, y, g, K) => [-24, -8, 8, 24].map(a => [-16, 0, 16].map(b => g.ball(x + a, y + b, 7, K.A)))], ["Lỏng: trượt\nqua nhau", (x, y, g, K) => dots(g, [[-28, 14], [-14, 18], [1, 14], [16, 18], [29, 12], [-21, 1], [-5, 0], [10, 3], [24, -2], [-30, -11], [-12, -14], [5, -13]].map(a => [x + a[0], y + a[1]]), K.A, 7)], ["Khí: bay\ntự do", (x, y, g, K) => [[-28, -14], [20, -18], [0, 4], [-26, 18], [28, 14]].map(a => [g.ball(x + a[0], y + a[1], 6, K.A), g.ln(x + a[0] - 14, y + a[1] + 5, x + a[0] - 7, y + a[1] + 2, K.L, 2)])], ["Plasma:\ne⁻ rời ra", (x, y, g, K) => [[[-24, -12], [18, -8], [-6, 14], [30, 16]].map(a => g.ball(x + a[0], y + a[1], 7, K.p, "+")), [[-6, -14], [-30, 8], [12, 8], [32, -4], [6, -20]].map(a => g.ci(x + a[0], y + a[1], 3, K.e))]]], { c: 4, h: 62 })}
${w("states", { T: -20 }, "Kéo nhiệt độ để xem phân tử đổi cách chuyển động.")}
<h2>2. Đun đều mà nhiệt độ đứng yên</h2>
${F("e_heat", 156, "Đun nước đá: hai đoạn nằm ngang là lúc nhiệt đang phá lực giữa các phân tử, không làm nóng thêm.", g => { const K = g.K; return [g.ar(40, 128, 332, 128, K.M), g.ar(40, 128, 40, 8, K.M), g.t(332, 144, "nhiệt đã nạp", { a: "e", z: 11, c: K.M }), g.pa("M44 122L62 98H102L150 38H292L322 18", 0, K.R, 3), g.t(36, 102, "0 °C", { a: "e", z: 11, b: 1 }), g.t(36, 42, "100", { a: "e", z: 11, b: 1 }), g.t(82, 116, "tan chảy", { z: 11.5, b: 1, c: K.A }), g.t(226, 56, "sôi: tốn gấp gần 7 lần", { z: 11.5, b: 1, c: K.A }), g.t(140, 80, "lỏng", { a: "s", z: 11.5 }), g.t(312, 46, "hơi", { a: "s", z: 11.5 })]; })}
${G("e_trans", "Tên của sáu cách chuyển thể.", [["Nóng chảy", X("rắn → lỏng", 14)], ["Bay hơi, sôi", X("lỏng → khí", 14)], ["Thăng hoa", X("rắn → khí", 14)], ["Đông đặc", X("lỏng → rắn", 14)], ["Ngưng tụ", X("khí → lỏng", 14)], ["Ngưng kết", X("khí → rắn", 14)]], { h: 34 })}
${P("dryice", "Đá khô (CO₂ rắn) thăng hoa ở −78,5 °C, không chảy thành nước.", [], "mid")}
<h2>3. Bản đồ của các thể</h2>
<p>Áp suất cũng quan trọng như nhiệt độ. Trên đỉnh Everest nước sôi ở khoảng 70 °C. Trên <b>điểm tới hạn</b> (374 °C, 218 atm) không còn phân biệt được lỏng với khí: đó là chất lưu siêu tới hạn, dùng để rút caffeine khỏi cà phê (với CO₂).</p>
${w("phase", { sub: "h2o" }, "Chạm vào bản đồ để xem nước ở thể gì.")}
${P("plasma", "Quả cầu plasma: khí bị điện xé thành ion và electron nên phát sáng.", [], "mid")}
${deep([["chat-2", "Các thể của chất"], ["longran-1", "Áp suất hơi & giản đồ pha"]])}`,
["Thể của chất phụ thuộc cả nhiệt độ lẫn áp suất.", "Khi chuyển thể, nhiệt độ đứng yên dù vẫn nạp nhiệt.", "Ngoài rắn, lỏng, khí còn có plasma, siêu tới hạn và ngưng tụ Bose – Einstein."],
[["Đá khô chuyển thẳng từ rắn sang khí gọi là:", ["nóng chảy", "thăng hoa", "ngưng tụ", "đông đặc"], 1, "Ở áp suất thường CO₂ không có thể lỏng."], ["Trong lúc nước sôi, nhiệt độ nước:", ["tăng nhanh", "giữ nguyên", "giảm", "bằng 0"], 1, "Nhiệt dùng để tách các phân tử."], ["Trên núi cao nước sôi ở nhiệt độ:", ["thấp hơn 100 °C", "cao hơn 100 °C", "đúng 100 °C", "0 °C"], 0, "Áp suất thấp nên dễ sôi hơn."], ["Phần lớn vật chất nhìn thấy được trong vũ trụ ở thể plasma.", true, "Các ngôi sao đều là plasma."]]),

L("Chất khí: hàng tỉ quả bóng tí hon", "PT", 11, "Không khí quanh bạn đang bắn vào da hàng tỉ tỉ lần mỗi giây. Đó chính là áp suất.", `
${moi(["<b>Áp suất</b> (pressure): lực do hạt khí va vào thành bình.", "<b>Khí lí tưởng</b> (ideal gas): mô hình coi hạt khí như chấm nhỏ, không hút nhau.", "<b>Khuếch tán</b> (diffusion): hạt tự lan từ chỗ đông tới chỗ thưa."])}
<h2>1. Một công thức gom bốn định luật</h2>
${F("e_gas", 128, "Ba cách làm áp suất tăng: ép nhỏ lại, đun nóng lên, bơm thêm khí.", g => { const K = g.K, r = B.rnd(9), bxs = (x, wd, n, sp, t) => [g.bx(x - wd / 2, 14, wd, 62, "", { r: 2, s: K.M, w: 2 }), Array.from({ length: n }, () => { const a = x - wd / 2 + 8 + r() * (wd - 16), b = 22 + r() * 46; return [g.ci(a, b, 3.6, sp ? K.R : K.A), sp ? g.ln(a - 9, b + 4, a - 3, b + 1, K.R, 1.4) : ""]; }), g.t(x, 98, t, { b: 1 })]; return [bxs(48, 74, 8, 0, "ban đầu"), bxs(130, 38, 8, 0, "ép nhỏ"), bxs(210, 74, 8, 1, "đun nóng"), bxs(294, 74, 18, 0, "bơm thêm"), g.t(210, 118, "áp suất tăng cả ba trường hợp", { z: 11.5, c: K.M })]; })}
<p class="eq">pV = nRT</p>
${w("gas", {}, "Đổi nhiệt độ, thể tích, số hạt và xem áp suất.")}
<h2>2. Khí chạy nhanh cỡ nào?</h2>
<p>Ở 25 °C, phân tử nitrogen chạy trung bình khoảng <b>475 m/s</b>, nhanh hơn máy bay chở khách. Nhưng nó va chạm hàng tỉ lần mỗi giây, nên mùi nước hoa vẫn mất nhiều giây mới tới mũi bạn.</p>
${w("maxwell", { T: 300, Ea: 15 }, "Không phải mọi phân tử chạy cùng tốc độ. Kéo nhiệt độ để xem phân bố.")}
<h2>3. Khí ở quanh ta</h2>
${G("e_gasu", "Chất khí trong đời sống.", [["Không khí: 78 % N₂\n21 % O₂, 1 % Ar", E("🌬️")], ["Bóng bay nóng:\nkhí nóng nhẹ hơn", E("🎈")], ["Nồi áp suất: sôi\nở 120 °C", E("🍲")], ["Lặn sâu: N₂ tan\nvào máu", E("🤿")], ["Bình xịt, tủ lạnh:\nkhí nở thì lạnh", E("❄️")], ["Khí thật: hút nhau\nnên hoá lỏng được", E("💧")]])}
${deep([["chatkhi-1", "Các định luật chất khí"], ["chatkhi-3", "Thuyết động học & khí thực"]])}`,
["Áp suất là do hạt khí va vào thành bình.", "pV = nRT nối áp suất, thể tích, số mol và nhiệt độ.", "Khí thật lệch khỏi lí tưởng khi lạnh hoặc bị nén mạnh."],
[["Vì sao đun nóng bình kín thì áp suất tăng?", ["hạt to ra", "hạt chạy nhanh và va mạnh hơn", "có thêm hạt", "bình co lại"], 1, "Số hạt không đổi."], ["Giảm thể tích còn một nửa (nhiệt độ không đổi) thì áp suất:", ["giảm một nửa", "gấp đôi", "không đổi", "bằng 0"], 1, "Định luật Boyle."], ["Khí nào nhiều nhất trong không khí?", ["oxygen", "nitrogen", "CO₂", "argon"], 1, "Khoảng 78 % thể tích."], ["Mọi phân tử khí ở cùng nhiệt độ chạy cùng tốc độ.", false, "Chúng phân bố rộng, theo đường cong Maxwell – Boltzmann."]]),

L("Tan, đục & lơ lửng: dung dịch, keo, nhũ tương", "PT", 12, "Nước muối trong veo, sữa thì đục, bùn thì lắng. Khác nhau chỉ ở cỡ hạt.", `
${moi(["<b>Dung dịch</b> (solution): chất tan trộn đều tới từng phân tử hoặc ion.", "<b>Keo</b> (colloid): hạt cỡ 1–1 000 nm lơ lửng, không lắng.", "<b>Thẩm thấu</b> (osmosis): nước đi qua màng về phía đặc hơn."])}
<h2>1. Muối tan thế nào?</h2>
${F("e_diss", 132, "Phân tử nước xoay đầu âm về phía Na⁺, đầu dương về phía Cl⁻, rồi kéo từng ion ra khỏi tinh thể.", g => { const K = g.K, a = (x, y, ch, c, s) => [g.ball(x, y, 11, c, ch), [0, 1, 2, 3, 4].map(i => { const t = i * 1.257 + .3; return [g.ball(x + 22 * Math.cos(t), y + 22 * Math.sin(t), s ? 6 : 4, s ? "#e03131" : "#adb5bd"), g.ball(x + (s ? 29 : 27) * Math.cos(t + .16), y + (s ? 29 : 27) * Math.sin(t + .16), s ? 3.4 : 5.5, s ? "#adb5bd" : "#e03131")]; })]; return [B.latt(g, 62, 56, 4, 4, 22, "#e8590c", "#2f9e44", 8, 12), g.fz(124, 56), a(196, 56, "Na⁺", "#e8590c", 1), a(286, 56, "Cl⁻", "#2f9e44", 0), g.t(62, 122, "hạt muối", { b: 1 }), g.t(241, 122, "ion được nước bao quanh", { b: 1 })]; })}
<h2>2. Ba cỡ hạt</h2>
${G("e_coll", "Cỡ hạt quyết định trong, đục hay lắng.", [["Dung dịch: < 1 nm\ntrong suốt", (x, y, g) => B.cup(g, x, y + 26, 50, 50, .8, "#74c0fc")], ["Keo: 1–1 000 nm\nđục, tán xạ sáng", (x, y, g) => B.cup(g, x, y + 26, 50, 50, .8, "#ced4da")], ["Huyền phù: to hơn\nrồi lắng xuống", (x, y, g) => [B.cup(g, x, y + 26, 50, 50, .8, "#a98467"), [-14, -5, 5, 14].map(a => g.ci(x + a, y + 20, 4, "#7f5539"))]]], { h: 66 })}
${G("e_coll2", "Keo ở khắp nơi.", [["Sữa: mỡ trong nước\n(nhũ tương)", E("🥛")], ["Sương mù: nước\ntrong khí", E("🌫️")], ["Bọt, kem tươi:\nkhí trong lỏng", E("🍦")], ["Thạch: lỏng\ntrong rắn", E("🍮")], ["Khói: rắn\ntrong khí", E("💨")], ["Máu: tế bào và\nprotein trong nước", E("🩸")]])}
${P("milk", "Sữa trắng vì các giọt mỡ và hạt protein tán xạ mọi màu ánh sáng.", [], "small")}
<h2>3. Tan bao nhiêu thì no?</h2>
<p>100 g nước ở 20 °C hoà tan tối đa khoảng 36 g muối, nhưng tới 200 g đường. Chất rắn thường tan nhiều hơn khi nóng; chất khí thì ngược lại. Vì thế nước ngọt ấm mất ga nhanh, và nước sông nóng thiếu oxygen cho cá.</p>
<h2>4. Bốn tính chất chỉ đếm số hạt</h2>
${G("e_collig", "Tính chất tập hợp: chỉ phụ thuộc số hạt tan, không phụ thuộc loại hạt.", [["Hạ điểm đông: rắc muối\nlàm tan băng trên đường", E("🧂")], ["Tăng điểm sôi: nước\nmuối sôi trễ hơn", E("♨️")], ["Giảm áp suất hơi:\nbay hơi chậm hơn", E("💨")], ["Áp suất thẩm thấu: muối\nhút nước khỏi dưa", E("🥒")]], { c: 2, h: 42 })}
${deep([["dungdich-1", "Dung dịch & độ tan"], ["dungdich-2", "Tính chất tập hợp"], ["dungdich-3", "Hệ keo"]])}`,
["Dung dịch trong suốt vì hạt cực nhỏ; keo đục vì hạt to hơn, tán xạ ánh sáng.", "Nước phân cực bao quanh ion và kéo chúng khỏi tinh thể.", "Hạ điểm đông, tăng điểm sôi, thẩm thấu chỉ phụ thuộc số hạt."],
[["Vì sao sữa đục?", ["có vi khuẩn", "hạt keo tán xạ ánh sáng", "nước bẩn", "có muối"], 1, "Các giọt mỡ cỡ vài trăm nanomet tới vài micromet."], ["Rắc muối lên băng vì muối:", ["làm nước đông ở nhiệt độ thấp hơn", "nóng", "hút ánh nắng", "nặng"], 0, "Hạ điểm đông đặc."], ["Chất khí tan nhiều hơn khi nước:", ["nóng", "lạnh", "mặn", "đục"], 1, "Vì vậy nước ngọt lạnh giữ ga tốt."], ["Để yên, dung dịch muối sẽ tự lắng muối xuống đáy.", false, "Ion quá nhỏ, chuyển động nhiệt giữ chúng trộn đều mãi."]]),

L("Tách chất: từ rây bột tới máy sắc kí", "NM", 10, "Hỗn hợp trộn được thì tách được, miễn là tìm ra một điểm khác nhau.", `
${moi(["<b>Chưng cất</b> (distillation): đun cho bay hơi rồi làm lạnh, tách theo nhiệt độ sôi.", "<b>Sắc kí</b> (chromatography): cho các chất chạy đua trên một chất nền.", "<b>Chiết</b> (extraction): dùng dung môi kéo riêng một chất ra."])}
<h2>1. Tìm điểm khác nhau</h2>
${G("e_sep", "Chín cách tách, mỗi cách khai thác một sự khác nhau.", [["Lọc:\ncỡ hạt", E("☕")], ["Lắng, gạn:\nnặng nhẹ", E("🏺")], ["Li tâm: quay\nthật nhanh", E("🌀")], ["Nam châm:\nsắt hay không", E("🧲")], ["Bay hơi: giữ\nlại chất rắn", E("🧂")], ["Chưng cất:\nnhiệt độ sôi", E("🥃")], ["Chiết: tan trong\ngì", E("🍵")], ["Kết tinh: tan\nít khi lạnh", E("❄️")], ["Sắc kí: bám\nnhiều hay ít", E("🖍️")]], { h: 44 })}
<h2>2. Chưng cất dầu mỏ</h2>
${F("e_oil", 176, "Tháp chưng cất: chất nhẹ bay lên cao, chất nặng ở lại dưới.", g => { const K = g.K, R = [["khí đốt", "< 30 °C", "#74c0fc"], ["xăng", "30–180", "#a9e34b"], ["dầu hoả, máy bay", "150–270", "#ffd43b"], ["dầu diesel", "250–350", "#ffa94d"], ["dầu nhờn, nhựa đường", "> 350", "#868e96"]]; return [g.bx(90, 6, 56, 164, "", { r: 24, s: K.M, w: 2 }), R.map((r, i) => { const y = 26 + i * 31; return [g.ln(96, y + 6, 140, y + 6, r[2], 7), g.ar(148, y + 6, 172, y + 6, K.M, 1.6), g.t(178, y + 4, r[0], { a: "s", b: 1 }), g.t(178, y + 18, r[1], { a: "s", z: 11, c: K.M })]; }), g.ar(28, 150, 86, 150, K.R, 2.4), g.t(44, 122, "dầu thô\nnóng", { b: 1, z: 11.5 }), g.ar(118, 150, 118, 24, K.R, 1.6, 1)]; })}
<h2>3. Cuộc đua sắc kí</h2>
${w("chroma", { mix: "leaf" }, "Tách các màu của lá cây trên giấy.")}
<p>Máy sắc kí khí – khối phổ (GC-MS) tách và nhận ra hàng trăm chất trong một giọt nước hoa. Phòng xét nghiệm doping, cảnh sát và bệnh viện đều dùng nó.</p>
${box("Tự làm ở nhà", "Chấm bút dạ lên giấy lọc cà phê, nhúng mép giấy vào nước. Mực đen sẽ tách thành xanh, đỏ, vàng.", "fun")}
${deep([["chat-3", "Tách chất"], ["phantich-3", "Phân tích công cụ"], ["hydrocarbon-4", "Dầu mỏ"]])}`,
["Muốn tách, hãy tìm một tính chất khác nhau.", "Chưng cất tách theo nhiệt độ sôi; sắc kí tách theo độ bám.", "Tách chất là một phần lớn của hoá học thực tế."],
[["Muốn lấy muối từ nước biển, dùng:", ["lọc", "bay hơi", "nam châm", "li tâm"], 1, "Muối tan nên lọc không được."], ["Tháp chưng cất dầu mỏ tách theo:", ["màu", "nhiệt độ sôi", "từ tính", "mùi"], 1, "Chất sôi thấp lên cao."], ["Pha trà là ví dụ của:", ["chiết", "chưng cất", "đông đặc", "điện phân"], 0, "Nước nóng kéo chất tan ra khỏi lá."], ["Sắc kí tách được các màu trong mực bút dạ.", true, "Mỗi màu chạy một tốc độ."]]),

L("Phản ứng hoá học: nguyên tử đổi bạn", "NM", 12, "Trong phản ứng hoá học, không nguyên tử nào sinh ra hay mất đi. Chúng chỉ buông tay người này và nắm tay người khác.", `
${moi(["<b>Phản ứng hoá học</b> (chemical reaction): liên kết cũ gãy, liên kết mới hình thành.", "<b>Chất phản ứng</b> (reactants) → <b>sản phẩm</b> (products).", "<b>Hệ số</b> (coefficient): số đứng trước công thức để cân bằng."])}
<h2>1. Đếm nguyên tử hai bên</h2>
${F("e_ch4", 138, "Đốt methane: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Hai bên đều có 1 C, 4 H, 4 O.", g => { const K = g.K; return [mol(g, 34, 48, [[0, 0, "C"], [-19, 0, "H"], [19, 0, "H"], [0, -18, "H"], [0, 18, "H"]], [[0, 1], [0, 2], [0, 3], [0, 4]]), g.t(66, 54, "+", { z: 18, b: 1 }), [26, 70].map(y => mol(g, 98, y, [[-11, 0, "O"], [11, 0, "O"]], [[0, 1, 2]])), g.fz(136, 48), mol(g, 206, 48, [[0, 0, "C"], [-24, 0, "O"], [24, 0, "O"]], [[0, 1, 2], [0, 2, 2]]), g.t(248, 54, "+", { z: 18, b: 1 }), [26, 72].map(y => water(g, 294, y, .95)), g.t(34, 108, "methane"), g.t(98, 108, "2 oxygen"), g.t(206, 108, "carbon dioxide"), g.t(294, 108, "2 nước"), g.t(170, 130, "+ ánh sáng và nhiệt: 890 kJ mỗi mol", { b: 1, z: 11.5, c: K.R })]; })}
${w("balancer", { eq: "CH4 + O2 -> CO2 + H2O" }, "Tự cân bằng, app đếm nguyên tử giúp bạn.")}
<h2>2. Lavoisier và cái cân</h2>
<p>Năm 1789, Antoine Lavoisier công bố: khối lượng trước và sau phản ứng bằng nhau, nếu giữ cả chất khí. Củi cháy còn ít tro vì phần lớn đã bay đi dưới dạng CO₂ và hơi nước.</p>
${P("lavois", "Vợ chồng Lavoisier, tranh của Jacques-Louis David (1788). Marie-Anne Paulze Lavoisier dịch tài liệu, vẽ dụng cụ và ghi chép thí nghiệm.", [], "mid")}
<h2>3. Các kiểu phản ứng</h2>
${G("e_types", "Tám kiểu hay gặp.", [["Kết hợp: hai thành một\n2 H₂ + O₂ → 2 H₂O", X("A + B → AB", 15)], ["Phân huỷ: một thành\nnhiều, nung đá vôi", X("AB → A + B", 15)], ["Thế: chen chỗ\nZn đẩy Cu khỏi muối", X("A + BC → AC + B", 13)], ["Trao đổi: đổi bạn\nthường ra kết tủa", X("AB + CD → AD + CB", 12)], ["Cháy: với oxygen\ntoả nhiệt và sáng", E("🔥")], ["Acid – base:\ntrao proton", X("H⁺", 20)], ["Oxi hoá – khử:\ntrao electron", X("e⁻", 20)], ["Trùng hợp: nối dài\nthành polymer", X("–A–A–A–", 16)]], { c: 2, h: 38 })}
<h2>4. Dấu hiệu có phản ứng</h2>
${G("e_sign", "Năm dấu hiệu nhìn, ngửi, sờ thấy.", [["Đổi màu", E("🎨")], ["Sủi bọt khí", E("🫧")], ["Có kết tủa", E("🌨️")], ["Nóng lên hoặc\nlạnh đi", E("🌡️")], ["Phát sáng, có mùi", E("✨")]])}
${P(["cuso4", "kmno4"], "Nhiều hợp chất kim loại có màu đặc trưng.", ["Copper(II) sulfate ngậm nước: xanh lam", "Potassium permanganate: tím đen"])}
${deep([["phanung-1", "Bảo toàn khối lượng"], ["phanung-2", "Cân bằng phương trình"], ["phanung-3", "Phân loại phản ứng"]])}`,
["Phản ứng hoá học sắp xếp lại nguyên tử, không tạo hay huỷ nguyên tử.", "Phương trình cân bằng khi số nguyên tử mỗi loại hai bên bằng nhau.", "Khối lượng được bảo toàn."],
[["Trong phản ứng hoá học, thứ gì thay đổi?", ["số proton", "cách các nguyên tử nối nhau", "số nguyên tử mỗi loại", "tổng khối lượng"], 1, "Nguyên tử giữ nguyên, liên kết đổi."], ["Cân bằng: 2 H₂ + O₂ → ? H₂O. Hệ số là:", { num: 2 }, "4 H và 2 O hai bên."], ["Củi cháy còn ít tro vì:", ["khối lượng mất đi", "phần lớn thành khí bay đi", "tro nhẹ", "lửa ăn gỗ"], 1, "CO₂ và hơi nước."], ["Nung đá vôi thành vôi sống và CO₂ là phản ứng phân huỷ.", true, "Một chất thành hai chất."]]),

L("Năng lượng của phản ứng: toả hay thu?", "PT", 11, "Bếp gas nóng, túi chườm lạnh thì lạnh. Cả hai đều là phản ứng hoặc quá trình hoá học trao đổi nhiệt.", `
${moi(["<b>Toả nhiệt</b> (exothermic): trả nhiệt ra ngoài, ΔH âm.", "<b>Thu nhiệt</b> (endothermic): lấy nhiệt từ ngoài, ΔH dương.", "<b>Enthalpy</b> (H): thước đo nhiệt ở áp suất không đổi."])}
<h2>1. Sổ thu chi của liên kết</h2>
<p>Phá liên kết là chi, tạo liên kết là thu. Nếu liên kết mới bền hơn liên kết cũ thì phần dư toả ra thành nhiệt.</p>
${F("e_enth", 156, "Toả nhiệt: sản phẩm nằm thấp hơn. Thu nhiệt: sản phẩm nằm cao hơn.", g => { const K = g.K, one = (x, a, b, c, t, s) => [g.ln(x - 66, a, x - 16, a, K.M, 3.5), g.ln(x + 16, b, x + 66, b, c, 3.5), g.cv(q => { const u = (q - x + 16) / 32; return a + (b - a) * u - Math.sin(u * Math.PI) * 34; }, x - 16, x + 16, K.M, 1.8, 1), g.ar(x + 76, a, x + 76, b, c, 2.4), g.t(x - 41, a + 16, "chất đầu", { z: 11 }), g.t(x + 41, b + 16, "sản phẩm", { z: 11 }), g.t(x, 144, t, { b: 1, c: c }), g.t(x + 70, (a + b) / 2 + (b < a ? 16 : 4), s, { a: "e", z: 11.5, b: 1, c: c })]; return [one(80, 56, 104, K.R, "toả nhiệt: ΔH < 0", "ra"), one(250, 104, 56, K.A, "thu nhiệt: ΔH > 0", "vào")]; })}
${w("energy", { dH: -90, Ea: 75 }, "Kéo ΔH và năng lượng hoạt hoá.")}
<h2>2. Quanh bạn</h2>
${G("e_exo", "Toả nhiệt hay thu nhiệt?", [["Toả: đốt gas,\nnến, xăng", E("🔥")], ["Toả: túi sưởi,\nsắt gỉ nhanh", E("🧤")], ["Toả: hô hấp\ntrong tế bào", E("🏃")], ["Thu: túi chườm\nlạnh NH₄NO₃", E("🧊")], ["Thu: nướng bánh,\nluộc trứng", E("🍞")], ["Thu: quang hợp", E("🌿")]])}
${P(["bunsen", "therm"], "Hai ngọn lửa.", ["Đèn Bunsen: càng nhiều không khí, lửa càng xanh và nóng", "Phản ứng nhiệt nhôm: nóng khoảng 2 500 °C, chảy cả sắt. Chỉ dành cho người có chuyên môn"])}
<h2>3. Năng lượng không tự sinh ra</h2>
<p><b>Định luật I nhiệt động học</b>: năng lượng chỉ đổi dạng. <b>Định luật Hess</b>: đi từ chất đầu tới chất cuối bằng đường nào thì tổng nhiệt cũng như nhau.</p>
${tb(["Nhiên liệu", "Toả ra khi cháy (MJ/kg)"], [["Hydrogen", "142"], ["Khí thiên nhiên", "khoảng 55"], ["Xăng", "khoảng 46"], ["Than đá", "24–33"], ["Gỗ khô", "khoảng 16–20"], ["Pin lithium-ion (so sánh)", "dưới 1"]])}
${deep([["nangluong-1", "Nhiệt phản ứng"], ["nangluong-3", "Enthalpy & định luật Hess"]])}`,
["Toả nhiệt khi liên kết mới bền hơn liên kết cũ.", "Năng lượng được bảo toàn, chỉ đổi dạng.", "Đường đi khác nhau, tổng nhiệt như nhau (định luật Hess)."],
[["Phản ứng toả nhiệt có ΔH:", ["dương", "âm", "bằng 0", "vô hạn"], 1, "Hệ mất năng lượng ra ngoài."], ["Ví dụ nào thu nhiệt?", ["nến cháy", "quang hợp", "gỉ sắt", "nổ khí gas"], 1, "Cây nạp năng lượng từ ánh sáng."], ["Năng lượng phản ứng đến từ đâu?", ["khối lượng proton", "chênh lệch giữa liên kết cũ và mới", "không khí nén", "trọng lực"], 1, "Phá là chi, tạo là thu."], ["Một phản ứng toả nhiệt luôn tự xảy ra ngay lập tức.", false, "Nó có thể cần mồi lửa để vượt năng lượng hoạt hoá."]]),

L("Entropy: vì sao thời gian chỉ đi một chiều", "DC", 12, "Mực loang trong nước chứ không bao giờ tự gom lại. Lí do chỉ là xác suất.", `
${moi(["<b>Entropy</b> (S): số cách sắp xếp vi mô của một trạng thái; càng nhiều cách thì entropy càng lớn.", "<b>Tự diễn biến</b> (spontaneous): tự xảy ra, không cần ép liên tục.", "<b>Năng lượng Gibbs</b> (G): gộp nhiệt và entropy vào một con số."])}
<h2>1. Lộn xộn thắng vì đông hơn</h2>
${F("e_ink", 118, "Có rất ít cách để mực gom một chỗ, và vô số cách để mực loang đều.", g => { const K = g.K, r = B.rnd(3), c = (x, f, t) => [B.cup(g, x, 86, 76, 70, .85), Array.from({ length: 22 }, () => { const p = f(); return g.ci(x + p[0], p[1], 3.4, "#7048e8"); }), g.t(x, 106, t, { b: 1 })]; return [c(56, () => [-9 + r() * 18, 32 + r() * 14], "vài cách"), g.fz(102, 54), c(172, () => [-20 + r() * 40, 32 + r() * 34], "nhiều cách"), g.fz(218, 54), c(288, () => [-32 + r() * 64, 30 + r() * 50], "vô số cách")]; })}
<p class="eq">S = k·ln W</p>
<p>W là số cách sắp xếp. Công thức này được khắc trên bia mộ Ludwig Boltzmann. <b>Định luật II</b>: tổng entropy của vũ trụ không bao giờ giảm.</p>
<h2>2. Vậy sao cây vẫn lớn lên ngăn nắp?</h2>
<p>Một chỗ có thể gọn hơn nếu chỗ khác bừa hơn nhiều. Cây gọn lại nhờ ánh sáng Mặt Trời; tủ lạnh làm lạnh bên trong nhưng thải nhiệt ra sau lưng.</p>
${G("e_ent", "Entropy tăng khi…", [["Rắn → lỏng → khí", E("🧊")], ["Tan ra, trộn lẫn", E("🧂")], ["Ít phân tử thành\nnhiều phân tử", E("💥")]])}
<h2>3. Gibbs: nhiệt và entropy bỏ phiếu</h2>
<p class="eq">ΔG = ΔH − T·ΔS   (âm thì tự xảy ra)</p>
${F("e_gibbs", 142, "Bốn trường hợp. Nhiệt độ quyết định khi hai phiếu trái nhau.", g => { const K = g.K, c = (x, y, a, b, f) => g.bx(x, y, 128, 44, a + "\n" + b, { f: f, o: .18, s: f, b: 1, z: 11.5 }); return [g.t(138, 14, "entropy tăng", { b: 1 }), g.t(272, 14, "entropy giảm", { b: 1 }), g.t(66, 44, "toả\nnhiệt", { a: "e", b: 1 }), g.t(66, 94, "thu\nnhiệt", { a: "e", b: 1 }), c(74, 22, "luôn tự xảy ra", "nến cháy", K.G), c(208, 22, "khi đủ lạnh", "nước đóng băng", K.A), c(74, 74, "khi đủ nóng", "đá tan", K.Y), c(208, 74, "không bao giờ", "phải ép liên tục", K.R), g.t(170, 136, "tự xảy ra không có nghĩa là xảy ra nhanh", { z: 11.5, c: K.M })]; })}
${w("gibbs", {}, "Kéo ΔH, ΔS và nhiệt độ để xem ΔG đổi dấu.")}
${P("gibbsp", "Josiah Willard Gibbs, người dựng nền nhiệt động hoá học ở Yale.", [], "small")}
${deep([["nhietdong-1", "Entropy & định luật II"], ["nhietdong-2", "Năng lượng Gibbs"]])}`,
["Entropy đo số cách sắp xếp; tổng entropy luôn tăng.", "ΔG = ΔH − TΔS; ΔG âm thì phản ứng tự xảy ra.", "Tự xảy ra không đồng nghĩa với nhanh."],
[["Vì sao mực loang trong nước?", ["vì trọng lực", "vì trạng thái loang có nhiều cách sắp xếp hơn hẳn", "vì mực ghét nước", "vì nhiệt độ giảm"], 1, "Thuần tuý là xác suất."], ["ΔG âm nghĩa là phản ứng:", ["tự xảy ra", "không thể xảy ra", "rất nhanh", "thu nhiệt"], 0, "Nhanh hay chậm là chuyện khác."], ["Đá tan ở nhiệt độ phòng dù thu nhiệt vì:", ["entropy tăng", "entropy giảm", "không có lí do", "đá nặng"], 0, "Ở trên 0 °C phần TΔS thắng."], ["Tủ lạnh vi phạm định luật II.", false, "Nó thải nhiệt ra ngoài nhiều hơn phần làm lạnh."]]),

L("Nhanh hay chậm: tốc độ & chất xúc tác", "PT", 12, "Thuốc nổ xong trong một phần nghìn giây. Sắt gỉ mất nhiều năm. Kim cương thành than chì thì gần như không bao giờ.", `
${moi(["<b>Tốc độ phản ứng</b> (reaction rate): lượng chất đổi mỗi giây.", "<b>Năng lượng hoạt hoá</b> (activation energy, Eₐ): ngọn đồi phải leo qua.", "<b>Chất xúc tác</b> (catalyst): mở đường thấp hơn mà không bị dùng hết."])}
<h2>1. Phải va chạm đúng cách</h2>
${F("e_coll3", 116, "Va chạm chỉ thành công khi đủ mạnh và đúng hướng.", g => { const K = g.K, m = (x, y, t, s) => g.ball(x, y, 9, t, s); return [[56, "quá nhẹ ✘", K.R], [170, "sai hướng ✘", K.R], [284, "đủ mạnh, đúng hướng ✔", K.G]].map((a, i) => { const x = a[0]; return [m(x - 34, 40, "#4c6ef5"), m(x - 18, 40, "#e03131"), i === 1 ? [m(x + 28, 31, "#2f9e44"), m(x + 28, 49, "#2f9e44")] : [m(x + 18, 40, "#2f9e44"), m(x + 36, 40, "#2f9e44")], i === 2 ? g.t(x, 46, "💥", { z: 16 }) : g.ar(x - 4, 40, x + (i ? 14 : 5), 40, K.M, 1.6), g.t(x, 86, a[1].replace("đủ mạnh, ", "đủ mạnh,\n"), { b: 1, c: a[2], z: 11.5 })]; }); })}
${w("collision", {}, "Đổi nhiệt độ và nồng độ, đếm số va chạm thành công.")}
<h2>2. Bốn cách làm nhanh lên</h2>
${G("e_fast", "Bốn cách tăng tốc, và ví dụ trong bếp.", [["Nóng hơn: +10 °C\nthường nhanh gấp đôi", E("🔥")], ["Đặc hơn: than hồng\nbùng lên khi thổi", E("💨")], ["Nhỏ hơn: nghiền ra\nthì bề mặt lớn hơn", E("🧂")], ["Thêm xúc tác:\nmen, enzyme, platinum", E("🧫")]], { c: 2, h: 44 })}
<h2>3. Chất xúc tác đi đường hầm</h2>
${F("e_cat", 152, "Chất xúc tác mở một con đường thấp hơn. Điểm đầu và điểm cuối không đổi.", g => { const K = g.K, y = (h2) => x => { const u = (x - 40) / 280; return 88 + 28 / (1 + Math.exp(-(u - .55) * 16)) - h2 * Math.exp(-Math.pow((u - .48) / .15, 2)); }; return [g.cv(y(80), 40, 320, K.R, 2.8), g.cv(y(38), 40, 320, K.G, 2.8, 1), g.t(178, 14, "không xúc tác", { a: "s", b: 1, c: K.R }), g.t(172, 104, "có xúc tác", { b: 1, c: K.G }), g.t(62, 106, "chất đầu", { b: 1, z: 11.5 }), g.t(290, 134, "sản phẩm", { b: 1, z: 11.5 }), g.ar(120, 86, 120, 30, K.M, 1.6), g.t(114, 50, "Eₐ", { a: "e", b: 1 })]; })}
${G("e_catu", "Xúc tác nuôi sống và làm sạch thế giới.", [["Sắt: làm phân đạm\n(Haber – Bosch)", E("🌾")], ["Pt, Pd, Rh: lọc\nkhí thải xe", E("🚗")], ["Enzyme: nhanh gấp\nhàng triệu lần", E("🧬")]])}
<p><b>Phương trình Arrhenius</b>: k = A·e^(−Eₐ/RT). Tăng nhiệt độ một chút là số phân tử đủ sức leo đồi tăng rất nhiều.</p>
${P("arrhen", "Svante Arrhenius: phương trình tốc độ, thuyết ion, và người đầu tiên tính CO₂ làm Trái Đất nóng lên (1896).", [], "small")}
${deep([["tocdo-1", "Tốc độ phản ứng"], ["tocdo-2", "Các yếu tố ảnh hưởng tốc độ"], ["donghoc-1", "Động học: bậc & cơ chế"]])}`,
["Phản ứng cần va chạm đủ mạnh và đúng hướng.", "Nóng hơn, đặc hơn, mịn hơn hoặc có xúc tác thì nhanh hơn.", "Xúc tác hạ ngọn đồi năng lượng, không đổi đầu và cuối."],
[["Chất xúc tác làm gì?", ["tăng năng lượng sản phẩm", "hạ năng lượng hoạt hoá", "làm lạnh phản ứng", "bị dùng hết"], 1, "Nó được trả lại sau phản ứng."], ["Cất thức ăn trong tủ lạnh vì:", ["phản ứng hỏng chậm lại", "vi khuẩn biến mất hẳn", "thức ăn đông cứng", "oxygen biến mất"], 0, "Lạnh thì ít va chạm thành công hơn."], ["Bột mịn cháy nhanh hơn cả khối vì:", ["nặng hơn", "bề mặt tiếp xúc lớn hơn", "nóng hơn", "có màu"], 1, "Vì vậy bụi bột mì có thể nổ."], ["Mọi va chạm giữa các phân tử đều tạo phản ứng.", false, "Phần lớn chỉ bật ra."]]),

L("Cân bằng: phản ứng đi hai chiều", "PT", 11, "Có những phản ứng trông như đã dừng. Thật ra nó đang chạy cả hai chiều, nhanh như nhau.", `
${moi(["<b>Thuận nghịch</b> (reversible): đi được cả chiều xuôi và chiều ngược.", "<b>Cân bằng động</b> (dynamic equilibrium): hai chiều chạy bằng tốc độ.", "<b>Nguyên lí Le Chatelier</b>: bị đẩy thì hệ dịch theo hướng chống lại."])}
<h2>1. Đứng yên mà không đứng yên</h2>
${F("e_eq", 122, "Hai thang cuốn ngược chiều: số người mỗi tầng không đổi dù ai cũng đang đi.", g => { const K = g.K; return [g.bx(10, 24, 96, 56, "", { f: K.A, o: .14, s: K.A }), g.bx(234, 24, 96, 56, "", { f: K.G, o: .14, s: K.G }), [0, 1, 2, 3, 4, 5].map(i => g.ball(26 + (i % 3) * 32, 40 + Math.floor(i / 3) * 24, 8, K.A)), [0, 1, 2, 3, 4, 5, 6, 7].map(i => g.ball(246 + (i % 4) * 24, 40 + Math.floor(i / 4) * 24, 8, K.G)), g.ar(114, 42, 226, 42, K.R, 3), g.ar(226, 62, 114, 62, K.R, 3), g.t(170, 34, "xuôi", { b: 1 }), g.t(170, 80, "ngược", { b: 1 }), g.t(170, 108, "tốc độ bằng nhau → lượng mỗi bên không đổi", { z: 11.5, c: K.M })]; })}
<h2>2. Đẩy bên này, nó nghiêng bên kia</h2>
${G("e_lech", "Bốn cú đẩy vào phản ứng N₂ + 3 H₂ ⇌ 2 NH₃ (toả nhiệt).", [["Thêm N₂:\ntạo thêm NH₃", X("→", 30, "#2f9e44")], ["Lấy bớt NH₃:\ntạo thêm NH₃", X("→", 30, "#2f9e44")], ["Nén lại: về phía\nít phân tử, thêm NH₃", X("→", 30, "#2f9e44")], ["Đun nóng: về phía\nthu nhiệt, mất NH₃", X("←", 30, "#e03131")]], { c: 2, h: 40 })}
${w("equilibrium", { rxn: "haber" }, "Đẩy phản ứng Haber và xem nó dịch chuyển.")}
<h2>3. Phản ứng nuôi nửa nhân loại</h2>
<p>Fritz Haber tìm ra cách ghép nitrogen với hydrogen thành ammonia; Carl Bosch đưa nó vào nhà máy năm 1913. Ngày nay khoảng <b>một nửa</b> lượng nitrogen trong cơ thể bạn đã đi qua phản ứng này. Haber cũng là người lãnh đạo chương trình khí độc trong Thế chiến I: cùng một tri thức, hai mặt.</p>
${P("haber", "Fritz Haber, Nobel Hoá học 1918.", [], "small")}
<h2>4. Con số K</h2>
<p><b>Hằng số cân bằng K</b> lớn: nghiêng về sản phẩm. K nhỏ: nghiêng về chất đầu. K chỉ đổi khi nhiệt độ đổi. Chất xúc tác giúp tới cân bằng nhanh hơn nhưng <b>không</b> đổi K.</p>
${deep([["canbang-1", "Cân bằng hoá học"], ["canbang-2", "Nguyên lí Le Chatelier"]])}`,
["Ở cân bằng, hai chiều chạy bằng tốc độ.", "Le Chatelier: bị đẩy thì hệ dịch theo hướng chống lại.", "Xúc tác không đổi vị trí cân bằng."],
[["Ở cân bằng hoá học:", ["phản ứng dừng hẳn", "hai chiều có tốc độ bằng nhau", "chỉ còn sản phẩm", "nhiệt độ bằng 0"], 1, "Đó là cân bằng động."], ["Nén khí trong phản ứng tạo NH₃ thì cân bằng dịch về phía:", ["nhiều phân tử hơn", "ít phân tử hơn", "không đổi", "chất đầu"], 1, "4 phân tử thành 2."], ["Thêm chất xúc tác thì hằng số K:", ["tăng", "giảm", "không đổi", "bằng 1"], 2, "Chỉ tới cân bằng nhanh hơn."], ["Khi mở nắp chai nước ngọt, CO₂ thoát ra vì cân bằng bị phá.", true, "Áp suất CO₂ phía trên giảm."]]),

L("Acid & base: trò chuyền proton", "NM", 11, "Chanh chua, xà phòng trơn, dạ dày bạn có acid mạnh. Tất cả là chuyện một hạt proton được chuyền tay.", `
${moi(["<b>Acid</b>: chất cho proton H⁺. <b>Base</b>: chất nhận proton.", "<b>pH</b>: thước đo H⁺; giảm 1 đơn vị là acid gấp 10 lần.", "<b>Đệm</b> (buffer): hỗn hợp giữ pH gần như không đổi."])}
<h2>1. Chuyền proton</h2>
${F("e_prot", 116, "HCl chuyền một proton cho nước. HCl là acid, nước lúc này là base.", g => { const K = g.K; return [mol(g, 42, 44, [[-10, 0, "H", 8], [10, 0, "Cl", 13]], [[0, 1]]), g.t(78, 50, "+", { z: 18, b: 1 }), water(g, 112, 44, 1), g.fz(148, 44), mol(g, 218, 44, [[0, -2, "O", 12], [-18, 12, "H", 8], [18, 12, "H", 8], [0, -22, "H", 8]], [[0, 1], [0, 2], [0, 3]]), g.t(254, 50, "+", { z: 18, b: 1 }), g.ball(292, 44, 14, "#2f9e44", "Cl⁻"), g.pa("M32 28Q70 4 108 24", 0, K.R, 2, 1), g.t(70, 12, "H⁺", { b: 1, c: K.R }), g.t(42, 90, "acid", { b: 1 }), g.t(112, 90, "base", { b: 1 }), g.t(218, 90, "H₃O⁺", { b: 1 }), g.t(292, 90, "chloride", { b: 1 })]; })}
<h2>2. Thang pH</h2>
${F("e_ph", 132, "Thang pH của những thứ quanh bạn. Mỗi bậc là 10 lần.", g => { const K = g.K, c = ["#c92a2a", "#e03131", "#f76707", "#ff922b", "#fcc419", "#ffe066", "#c0eb75", "#51cf66", "#20c997", "#22b8cf", "#339af0", "#4c6ef5", "#5f3dc4", "#862e9c", "#5c1a78"], D = [[1.5, "dạ dày", 0], [2.4, "chanh", 1], [5, "cà phê", 0], [7, "nước", 1, -9], [7.4, "máu", 0], [8.1, "biển", 1, 9], [9.8, "xà phòng", 0], [12.6, "nước tẩy", 1]]; return [c.map((q, i) => g.bx(5 + i * 22, 50, 22, 26, String(i), { f: q, s: q, c: i > 3 && i < 9 ? "#212529" : "#fff", b: 1, r: 0 })), D.map(d => { const x = 5 + d[0] * 22 + 11; return d[2] ? [g.ln(x, 78, x, 90, K.M, 1.4), g.t(x + (d[3] || 0), 103, d[1], { z: 11.5, b: 1 })] : [g.ln(x, 48, x, 36, K.M, 1.4), g.t(x, 30, d[1], { z: 11.5, b: 1 })]; }), g.t(6, 124, "acid", { a: "s", b: 1, c: K.R }), g.t(334, 124, "base", { a: "e", b: 1, c: "#7048e8" })]; })}
${w("ph", { pH: 2.9 }, "Kéo thang pH để xem nồng độ H⁺ và ví dụ.")}
${P("phpaper", "Giấy chỉ thị pH đổi màu theo độ acid.", [], "mid")}
<h2>3. Trung hoà và đệm</h2>
<p>Acid + base → muối + nước. Thuốc kháng acid làm đúng việc đó trong dạ dày. Máu bạn giữ pH 7,35–7,45 nhờ hệ đệm carbonate; lệch 0,3 đã nguy hiểm.</p>
${G("e_ab", "Acid và base đang làm việc.", [["Vitamin C, giấm,\nnước chanh", E("🍋")], ["H₂SO₄: ắc quy,\nphân bón", E("🔋")], ["NaOH: xà phòng,\ngiấy", E("🧼")], ["Bột nở: base gặp\nacid ra CO₂", E("🧁")], ["Mưa acid: SO₂, NOₓ\ntan trong mưa", E("🌧️")], ["Hoa cẩm tú cầu:\nđổi màu theo đất", E("💐")]])}
${ul(["<b>Arrhenius</b>: acid tạo H⁺ trong nước, base tạo OH⁻.", "<b>Brønsted – Lowry</b>: cho và nhận proton.", "<b>Lewis</b>: nhận và cho cặp electron, rộng nhất."])}
${deep([["acidbase-2", "Acid"], ["acidbase-3", "Base"], ["acidbase-4", "Thang pH"], ["canbangdd-1", "Dung dịch đệm"]])}`,
["Acid cho proton, base nhận proton.", "pH giảm 1 là acid mạnh lên 10 lần.", "Hệ đệm giữ pH của máu ổn định."],
[["Theo Brønsted, acid là chất:", ["nhận proton", "cho proton", "cho electron", "có vị ngọt"], 1, "Base là chất nhận."], ["pH 3 acid hơn pH 5 bao nhiêu lần?", { num: 100 }, "10 × 10 = 100."], ["Máu người có pH khoảng:", ["2", "5", "7,4", "12"], 2, "Hơi kiềm, giữ nhờ hệ đệm."], ["Nước tinh khiết ở 25 °C có pH bằng 7.", true, "Số H⁺ bằng số OH⁻."]]),

L("Chuyền electron: cháy, gỉ, pin & điện phân", "PT", 12, "Ngọn nến, vết gỉ trên xe đạp và chiếc pin trong điện thoại là cùng một chuyện: electron đổi chủ.", `
${moi(["<b>Oxi hoá</b> (oxidation): mất electron. <b>Khử</b> (reduction): nhận electron.", "<b>Pin</b> (galvanic cell): bắt electron đi vòng qua dây để sinh điện.", "<b>Điện phân</b> (electrolysis): dùng điện ép phản ứng ngược."])}
<h2>1. Hai nửa luôn đi cùng nhau</h2>
${F("e_redox", 112, "Kẽm mất hai electron, ion đồng nhận hai electron. Không ai mất mà không có người nhận.", g => { const K = g.K; return [g.ball(48, 44, 20, "#74808c", "Zn"), g.ball(292, 44, 20, "#c2570c", "Cu²⁺"), g.pa("M70 34Q170 -4 268 32", 0, K.e, 2.4, 1), g.ci(150, 16, 5, K.e), g.ci(190, 16, 5, K.e), g.t(170, 42, "2 electron", { b: 1, c: K.e }), g.t(48, 86, "bị oxi hoá\n(mất e⁻)", { b: 1 }), g.t(292, 86, "bị khử\n(nhận e⁻)", { b: 1 })]; })}
<h2>2. Pin: cho electron đi đường vòng</h2>
${F("e_cell", 174, "Pin kẽm – đồng. Electron chạy qua dây làm đèn sáng, ion chạy qua cầu muối để khép kín mạch.", g => { const K = g.K; return [B.cup(g, 90, 158, 110, 84, .8, "#adb5bd"), B.cup(g, 250, 158, 110, 84, .8, "#4dabf7"), g.bx(80, 62, 14, 82, "", { f: "#74808c", s: "#74808c", r: 2 }), g.bx(246, 62, 14, 82, "", { f: "#c2570c", s: "#c2570c", r: 2 }), g.pa("M87 62V26H253V62", 0, K.M, 2.4), g.em(170, 34, "💡", 26), g.ar(104, 18, 142, 18, K.e, 2.4), g.t(122, 12, "e⁻", { b: 1, c: K.e }), g.pa("M118 132V88H222V132", 0, "#e0a800", 9), g.t(170, 108, "cầu\nmuối", { b: 1, z: 11.5 }), g.t(64, 74, "Zn −", { a: "e", b: 1 }), g.t(270, 74, "+ Cu", { a: "s", b: 1 }), g.t(170, 168, "1,10 V", { b: 1, z: 14 })]; })}
${w("galvanic", { a: "Zn", b: "Cu" }, "Ghép hai kim loại bất kì để xem điện áp.")}
${P("volta", "Pin Volta (1800): chồng đĩa kẽm và đồng xen giấy tẩm nước muối. Pin đầu tiên của loài người.", [], "small")}
<h2>3. Pin ngày nay & điều ngược lại</h2>
${G("e_bat", "Năm loại pin và một phản ứng ngược.", [["Pin kiềm:\nđiều khiển, đồ chơi", E("🔋")], ["Lithium-ion:\nđiện thoại, xe điện", E("📱")], ["Chì – acid:\nắc quy xe", E("🚗")], ["Pin nhiên liệu:\nH₂ + O₂ → nước", E("🚀")], ["LFP, sodium-ion:\nrẻ và bền hơn", E("🏠")], ["Điện phân: ra Al,\nCl₂, H₂, mạ kim loại", E("⚡")]])}
<h2>4. Gỉ sắt</h2>
<p>Sắt, nước và oxygen tạo thành một chiếc pin tí hon ngay trên bề mặt, và sắt bị ăn mòn. Sơn, dầu, mạ kẽm chặn được. Mỗi năm ăn mòn gây thiệt hại khoảng 3 % GDP thế giới.</p>
${P("rust", "Dây xích gỉ: sắt quay về dạng oxide, gần giống quặng ban đầu.", [], "mid")}
${deep([["oxihoa-1", "Oxi hoá – khử"], ["dienhoa-1", "Pin điện hoá"], ["dienhoa-2", "Điện phân"], ["dienhoa-3", "Ăn mòn kim loại"], ["dienhoa-4", "Pin & acquy"]])}`,
["Oxi hoá là mất electron, khử là nhận; hai nửa luôn đi cùng nhau.", "Pin bắt electron đi qua dây; điện phân làm ngược lại.", "Gỉ là ăn mòn điện hoá cần cả nước và oxygen."],
[["Oxi hoá là:", ["nhận electron", "mất electron", "nhận proton", "mất neutron"], 1, "Mẹo tiếng Anh: OIL RIG."], ["Trong pin Zn–Cu, electron chạy từ:", ["Cu sang Zn", "Zn sang Cu", "cầu muối sang dây", "không chạy"], 1, "Kẽm dễ mất electron hơn."], ["Để sắt không gỉ, cách nào đúng?", ["ngâm nước muối", "mạ kẽm", "để ngoài mưa", "đun nóng"], 1, "Kẽm bị ăn mòn thay cho sắt."], ["Sản xuất nhôm cần điện phân.", true, "Nhôm giữ oxygen rất chặt, than không khử nổi."]]),

L("Những phản ứng đặc biệt: ánh sáng, đồng hồ, nổ & phát quang", "PT", 11, "Có phản ứng chạy bằng ánh sáng, có phản ứng đập như nhịp tim, có phản ứng cháy trong một phần triệu giây.", `
${moi(["<b>Quang hoá</b> (photochemistry): phản ứng do ánh sáng khởi động.", "<b>Phản ứng dây chuyền</b> (chain reaction): mỗi bước sinh ra hạt cho bước sau.", "<b>Phản ứng dao động</b> (oscillating reaction): màu đổi qua đổi lại nhiều lần."])}
${G("e_spec", "Chín kiểu phản ứng khác thường.", [["Quang hoá:\nlá cây, vitamin D", E("☀️")], ["Hoá phát quang:\nque sáng, đom đóm", E("🌟")], ["Dao động: BZ\nđổi màu theo nhịp", E("⏲️")], ["Dây chuyền:\nH₂ + Cl₂, tầng ozone", E("⛓️")], ["Cháy: gốc tự do\nnhân lên trong lửa", E("🔥")], ["Nổ: nhanh hơn\ntiếng động", E("💥")], ["Cơ hoá học: nghiền\nmà phản ứng", E("🪨")], ["Siêu âm: bọt khí\nxẹp nóng nghìn độ", E("🔊")], ["Xuyên hầm: H đi\nxuyên ngọn đồi", E("🚇")]], { h: 46 })}
<h2>1. Ánh sáng lạnh</h2>
${P(["glow", "fworks"], "Hai cách phản ứng hoá học phát sáng.", ["Hoá phát quang: sáng mà không nóng", "Pháo hoa: muối kim loại nóng phát ra màu riêng"])}
<p>Pháo hoa: strontium cho đỏ, barium xanh lục, đồng xanh lam, natri vàng, magnesium trắng. Đó chính là các vạch màu của lớp 3.</p>
<h2>2. Dây chuyền phá ozone</h2>
${F("e_ozone", 132, "Một nguyên tử chlorine phá hàng nghìn phân tử ozone vì sau mỗi vòng nó lại được trả lại.", g => { const K = g.K; return [g.ball(48, 66, 17, "#2f9e44", "Cl"), g.ball(284, 66, 15, "#2f9e44", "Cl"), g.ball(308, 66, 12, "#e03131", "O"), g.pa("M62 46Q170 -2 264 42", 0, K.R, 2.4), g.ar(258, 38, 268, 45, K.R, 2.4), g.pa("M270 90Q170 134 70 92", 0, K.R, 2.4), g.ar(76, 95, 65, 88, K.R, 2.4), g.t(170, 46, "gặp O₃ → nhả O₂", { b: 1 }), g.t(170, 94, "gặp O → nhả O₂", { b: 1 }), g.t(170, 70, "lặp lại hàng nghìn lần", { z: 11.5, c: K.M })]; })}
<p>Mario Molina và Sherwood Rowland cảnh báo năm 1974. Nghị định thư Montreal (1987) cấm CFC, và tầng ozone đang hồi phục: một lần hiếm hoi cả thế giới cùng nghe hoá học.</p>
${P(["hydrate", "hinden"], "Hai kiểu cháy đáng nhớ.", ["Băng cháy: methane bị nhốt trong nước đá", "Khí cầu Hindenburg chứa hydrogen bốc cháy, 1937"])}
${deep([["hoali-1", "Quang hoá"], ["moitruong-1", "Môi trường khí quyển"], ["phikim-4", "Hydrogen"]])}`,
["Ánh sáng, âm thanh, lực nghiền đều có thể khởi động phản ứng.", "Phản ứng dây chuyền: mỗi bước sinh hạt cho bước tiếp.", "Màu pháo hoa là vạch phổ của kim loại."],
[["Đom đóm phát sáng nhờ:", ["điện", "phản ứng hoá phát quang", "phản xạ trăng", "phóng xạ"], 1, "Ánh sáng lạnh, gần như không toả nhiệt."], ["Vì sao một nguyên tử Cl phá được nhiều ozone?", ["nó rất nặng", "nó được trả lại sau mỗi vòng", "nó phóng xạ", "nó phát sáng"], 1, "Nó là chất xúc tác."], ["Màu đỏ của pháo hoa thường do:", ["strontium", "đồng", "natri", "nhôm"], 0, "Vạch đỏ của strontium."], ["Có phản ứng tự đổi màu qua lại theo nhịp.", true, "Phản ứng Belousov – Zhabotinsky, từng bị tạp chí từ chối vì “không thể có”."]]),

L("Hoá học làm ra thế giới quanh bạn", "NM", 11, "Từ lúc đánh răng tới lúc đi ngủ, bạn dùng vài trăm sản phẩm của các nhà máy hoá chất.", `
${moi(["<b>Hoá học xanh</b> (green chemistry): làm ít chất thải, ít độc, ít năng lượng.", "<b>Kinh tế nguyên tử</b> (atom economy): bao nhiêu phần nguyên liệu nằm lại trong sản phẩm.", "<b>Nguyên liệu gốc</b> (feedstock): thứ nhà máy bắt đầu từ đó."])}
<h2>1. Sáu trụ cột công nghiệp</h2>
${G("e_ind", "Sáu quá trình mà cả thế giới dựa vào.", [["Haber – Bosch:\nphân đạm", E("🌾")], ["Gang thép: than khử\nquặng sắt", E("🏗️")], ["Xi măng: nung\nđá vôi 1 450 °C", E("🏢")], ["Lọc hoá dầu:\nnhiên liệu, nhựa", E("🛢️")], ["Tiếp xúc: H₂SO₄,\nnhiều nhất thế giới", E("🧪")], ["Chlor – kiềm: điện\nphân nước muối", E("⚡")]])}
<h2>2. Hoá học trong một ngày</h2>
${G("e_day", "Một ngày của bạn.", [["Kem đánh răng:\nfluoride", E("🪥")], ["Bánh mì: men và\nphản ứng Maillard", E("🍞")], ["Xà phòng:\nmỡ + kiềm", E("🧼")], ["Quần áo: sợi,\nthuốc nhuộm", E("👕")], ["Thuốc: aspirin,\nkháng sinh", E("💊")], ["Màn hình:\nindium tin oxide", E("📱")]])}
${F("e_mail", 118, "Phản ứng Maillard: đường và amino acid nóng trên 140 °C tạo màu nâu và mùi thơm của bánh, thịt nướng, cà phê.", g => { const K = g.K; return [g.em(44, 46, "🍬", 28), g.t(44, 78, "đường", { b: 1 }), g.t(82, 46, "+", { z: 18, b: 1 }), g.em(122, 46, "🥩", 28), g.t(122, 78, "amino acid", { b: 1 }), g.fz(164, 38), g.t(182, 22, "> 140 °C", { b: 1, z: 11.5, c: K.R }), g.em(236, 46, "🍞", 28), g.em(278, 46, "☕", 26), g.t(262, 78, "nâu và thơm", { b: 1 }), g.t(170, 106, "hàng trăm chất thơm mới ra đời cùng lúc", { z: 11.5, c: K.M })]; })}
<h2>3. Mặt trái và cách sửa</h2>
${ul(["Xi măng, thép và ammonia thải khoảng 15–20 % CO₂ của thế giới.", "Nhựa bền tới hàng trăm năm; vi nhựa có ở khắp nơi, kể cả trong máu người.", "PFAS gần như không phân huỷ, nên gọi là “hoá chất vĩnh cửu”.", "Cách sửa: 12 nguyên tắc hoá học xanh, xúc tác tốt hơn, tái chế hoá học, hydrogen sạch."])}
${G("e_safe", "Vài kí hiệu cảnh báo GHS nên nhớ.", [["Dễ cháy", E("🔥")], ["Độc cấp tính", E("☠️")], ["Ăn mòn", E("🧪")], ["Hại môi trường", E("🐟")], ["Khí nén", E("🫙")], ["Nổ", E("💣")]])}
${box("An toàn trong nhà", "Không bao giờ trộn nước tẩy (javel) với giấm, chất tẩy bồn cầu hay ammonia: khí độc sinh ra ngay.", "warn")}
${deep([["moitruong-3", "An toàn hoá chất"], ["hoaduoc-1", "Hoá dược"], ["kimloai-6", "Gang & thép"], ["mol-4", "Hiệu suất phản ứng"]])}`,
["Phân đạm, thép, xi măng, dầu, H₂SO₄ và chlor – kiềm là sáu trụ cột.", "Hoá học xanh cố làm ít chất thải và ít độc hơn.", "Không trộn nước tẩy với acid hoặc ammonia."],
[["Hoá chất sản xuất nhiều nhất thế giới thường kể đến là:", ["vàng", "acid sulfuric", "penicillin", "neon"], 1, "Phần lớn để làm phân lân."], ["Vì sao không trộn javel với giấm?", ["tạo khí chlorine độc", "tạo nước", "làm lạnh", "tạo muối ăn"], 0, "Rất nguy hiểm trong phòng kín."], ["Mùi thơm của bánh mì nướng đến từ:", ["phản ứng Maillard", "phân hạch", "điện phân", "đông đặc"], 0, "Đường gặp amino acid ở nhiệt độ cao."], ["Sản xuất xi măng thải CO₂ ngay cả khi dùng điện sạch.", true, "Nung đá vôi CaCO₃ tự nhả CO₂."]]),

L("Tổng kết 5A: danh mục mọi khái niệm đã chứng minh", "NM", 9, "Toàn bộ lớp 5A trên một trang.", `
<h2>1. Bốn câu hỏi cho mọi phản ứng</h2>
${F("e_four", 138, "Hỏi bốn câu này là hiểu gần hết một phản ứng.", g => { const K = g.K; return [["Ra chất gì?", "cân bằng phương trình", K.A], ["Toả hay thu?", "ΔH", K.R], ["Có tự xảy ra?", "ΔG = ΔH − TΔS", K.G], ["Nhanh cỡ nào? Tới đâu?", "Eₐ, xúc tác, K", K.Y]].map((a, i) => g.bx(8 + (i % 2) * 166, 8 + Math.floor(i / 2) * 64, 158, 56, a[0] + "\n" + a[1], { f: a[2], o: .16, s: a[2], b: 1, z: 11.5 })); })}
<h2>2. Danh mục khái niệm</h2>
${tb(["Chủ đề", "Khái niệm", "Bài"], [["Chất", "đơn chất, hợp chất, hỗn hợp, mol, khối lượng mol, nồng độ", "1"], ["Thể", "rắn, lỏng, khí, plasma, siêu tới hạn, nhiệt ẩn, điểm ba, giản đồ pha", "2"], ["Khí", "áp suất, pV = nRT, phân bố Maxwell – Boltzmann, khuếch tán, khí thực", "3"], ["Dung dịch", "solvat hoá, độ tan, keo, nhũ tương, tính chất tập hợp, thẩm thấu", "4"], ["Tách chất", "lọc, chưng cất, chiết, kết tinh, sắc kí, li tâm", "5"], ["Phản ứng", "bảo toàn khối lượng, hệ số, các kiểu phản ứng", "6"], ["Năng lượng", "enthalpy, định luật I, định luật Hess, nhiệt cháy", "7"], ["Entropy", "S = k ln W, định luật II, năng lượng Gibbs", "8"], ["Tốc độ", "va chạm, năng lượng hoạt hoá, Arrhenius, xúc tác", "9"], ["Cân bằng", "cân bằng động, K, Le Chatelier, Haber – Bosch", "10"], ["Acid – base", "Arrhenius, Brønsted, Lewis, pH, trung hoà, đệm", "11"], ["Oxi hoá – khử", "electron, pin, điện phân, ăn mòn", "12"], ["Đặc biệt", "quang hoá, phát quang, dao động, dây chuyền, cơ hoá, siêu âm, xuyên hầm", "13"], ["Ứng dụng", "công nghiệp, Maillard, hoá học xanh, an toàn", "14"]])}
<h2>3. Bạn đang ở đâu</h2>
${w("roadmap", { at: 5 })}
<p><a href="#/lesson/l5b-1">Sang lớp 5B: những điều chưa chứng minh ›</a></p>`,
["Mọi phản ứng trả lời được bằng: ra gì, nhiệt, tự xảy ra không, nhanh cỡ nào.", "Nguyên tử, khối lượng, điện tích và năng lượng đều được bảo toàn.", "Entropy của vũ trụ luôn tăng."],
[["Đại lượng nào cho biết phản ứng có tự xảy ra không?", ["ΔH", "ΔG", "Eₐ", "pH"], 1, "ΔG âm thì tự xảy ra."], ["Yếu tố nào quyết định nhanh hay chậm?", ["ΔG", "năng lượng hoạt hoá", "khối lượng mol", "màu sắc"], 1, "Ngọn đồi càng cao càng chậm."], ["Trong phản ứng hoá học, thứ gì KHÔNG đổi?", ["số nguyên tử mỗi loại", "liên kết", "màu", "nhiệt độ"], 0, "Bảo toàn nguyên tử."], ["Kim cương biến thành than chì tự xảy ra nhưng cực chậm.", true, "ΔG âm nhưng ngọn đồi Eₐ rất cao."]])
    ]
  });
})();
