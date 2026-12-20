# Hoá Học 0 → ∞

Ứng dụng học hoá học trên điện thoại, đi từ con số 0 đến bậc đại học. Kiến thức được trực quan hoá và có quiz kiểm tra cuối mỗi bài.
Ứng dụng là một **PWA** (Progressive Web App): cài được lên màn hình chính iPhone/Android như app thật, **chạy offline**, không cần App Store, không có máy chủ và không thu thập dữ liệu (tiến độ học chỉ lưu trong máy, ở `localStorage`).

## Nội dung

Khung chương trình theo cách tổ chức của giáo trình phương Tây (OpenStax *Chemistry 2e*, IB/AP/A-level cho phổ thông; giáo trình hoá đại cương và chuyên ngành bậc đại học). Danh pháp và quy ước theo **IUPAC**: SATP 25 °C, 1 bar (24,79 L/mol); STP 0 °C, 1 bar (22,71 L/mol); dấu của công và nhiệt theo quy ước IUPAC. Lời giảng bằng tiếng Việt, thuật ngữ tiếng Anh hiện song song (bật/tắt trong Cài đặt) và có từ điển Việt – Anh hơn 360 mục.

| Phần | Chương |
|---|---|
| I · Nền tảng *(Foundations)* | Đo lường & phương pháp khoa học · Chất · Nguyên tử · Electron · Bảng tuần hoàn · Liên kết & danh pháp · Phản ứng · Mol · Acid – base – muối · Oxi hoá – khử |
| II · Hoá đại cương *(General Chemistry)* | Lượng tử & MO · Nhiệt hoá học · Chất khí · Lỏng, rắn & giản đồ pha · Dung dịch & tính chất tập hợp · Tốc độ · Động học · Cân bằng (Kp, Q, ICE) · Cân bằng trong dung dịch (đệm, Ksp, Lewis & phức) · Nhiệt động học · Điện hoá & pin · Nernst · Hạt nhân |
| III · Hoá vô cơ *(Inorganic)* | Phi kim & á kim (halogen, N, S, H, O, C – Si – B, P, khí hiếm) · Kim loại (khối s, d, f; gang thép) · Phối trí & cơ kim |
| IV · Hoá hữu cơ *(Organic)* | Đại cương · Hydrocarbon & dầu mỏ · Dẫn xuất halogen – alcohol – phenol · Carbonyl · Ester – lipid – carbohydrate · Amine – protein – polymer · Cơ chế & lập thể · Phổ học · Tổng hợp hữu cơ & dị vòng |
| V · Hoá sinh & hoá ứng dụng *(Biochemistry & Applied)* | Hoá sinh (DNA/RNA, enzyme, trao đổi chất) · Hoá dược & thực phẩm · Môi trường & an toàn hoá chất |
| VI · Chuyên ngành & biên giới *(Advanced Topics)* | Hoá phân tích · Hoá lí (quang hoá, bề mặt & xúc tác) · Khoa học vật liệu · Biên giới hoá học hiện đại |

Tổng cộng **42 chương, 127 bài, 587 câu hỏi**. Mỗi bài có cấp độ: **Nhập môn** (introductory) · **Phổ thông** (high school – IB/AP/A-level) · **Đại cương** (general chemistry, năm 1 đại học) · **Chuyên ngành** (upper-level). Mỗi bài có ý chính và quiz (trắc nghiệm, đúng/sai, điền số) kèm lời giải; ứng dụng lưu điểm cao nhất của từng bài.

**Trực quan hoá & công cụ (tab Lab, 24 công cụ):**
- Bảng tuần hoàn tương tác 118 nguyên tố, tô màu theo loại, khối, độ âm điện, bán kính, khối lượng, trạng thái, phóng xạ.
- Mô hình nguyên tử Bohr động, tự “lắp” nguyên tử từ p, n, e, cấu hình electron và ô orbital (Aufbau, Pauli, Hund).
- 75 phân tử 3D xoay được (toạ độ tối ưu bằng RDKit ETKDG + MMFF94; P₄, ferrocene, C₆₀… dựng hình học riêng), mô hình VSEPR, đám mây orbital hydrogen.
- Ô mạng tinh thể 3D (lập phương đơn giản, bcc, fcc, NaCl, CsCl, kim cương) với đếm hạt, số phối trí, độ đặc khít, khối lượng riêng.
- Giản đồ pha của nước và CO₂; dung dịch đệm (cân bằng điện tích chính xác); Ksp và hiệu ứng ion chung.
- Động học enzyme Michaelis–Menten (3 kiểu ức chế, đồ thị Lineweaver–Burk); sắc kí bản mỏng; lí thuyết vùng năng lượng và LED.
- Cân bằng phương trình (kể cả phương trình ion, hydrate), tính khối lượng mol.
- Giản đồ năng lượng, phân bố Maxwell – Boltzmann, mô phỏng va chạm, cân bằng & Le Chatelier, ΔG = ΔH − TΔS.
- Thang pH, tính pH, đường chuẩn độ, khí lí tưởng PV = nRT, pin Galvani, phân rã phóng xạ.

## Chạy trên máy tính (local)

Ứng dụng không cần bước build. Chỉ cần một web server tĩnh bất kì:

```bash
cd hoa-hoc-0-vo-cung
python3 -m http.server 8000
# mở http://localhost:8000
```

> Mở trực tiếp file `index.html` (đường dẫn `file://`) cũng hiển thị được, nhưng service worker (chế độ offline) chỉ hoạt động trên `http://localhost` hoặc `https://`.

**Xem thử trên điện thoại cùng mạng Wi-Fi:** chạy lệnh trên ở máy tính, rồi mở `http://<IP-máy-tính>:8000` trên điện thoại. Cách này chỉ để xem thử. iOS chỉ cho service worker chạy trên HTTPS, nên muốn cài app và dùng offline thì làm theo phần dưới.

## Cài lên iPhone (dùng offline)

1. Đưa ứng dụng lên một địa chỉ HTTPS **một lần**, ví dụ GitHub Pages (xem bên dưới).
2. Trên iPhone, mở địa chỉ đó bằng **Safari**.
3. Bấm nút **Chia sẻ** (ô vuông có mũi tên lên), chọn **Thêm vào MH chính** (Add to Home Screen).
4. Mở app từ biểu tượng trên màn hình chính **một lần khi còn mạng** để app tải toàn bộ dữ liệu. Từ đó app chạy được cả khi tắt mạng.

Android (Chrome) làm tương tự: menu ⋮, chọn **Cài đặt ứng dụng** / **Thêm vào màn hình chính**.

## Đưa lên GitHub Pages

1. Vào repository trên GitHub: **Settings → Pages**.
2. Mục *Build and deployment*: *Source* = **Deploy from a branch**; *Branch* = nhánh chứa mã (ví dụ `main`), thư mục **/ (root)**, rồi bấm **Save**.
3. Sau khoảng 1 phút, ứng dụng có ở `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

Mọi đường dẫn trong app đều là đường dẫn tương đối, nên app chạy đúng ở thư mục con của GitHub Pages.

**Khi cập nhật nội dung:** tăng `VERSION` trong `sw.js` (ví dụ `hoahoc-v2.0.1`) để thiết bị đã cài tải bản mới. Bản mới có hiệu lực sau khi mở lại app.

## Cấu trúc mã

```
index.html               Khung app, nạp các script theo thứ tự
manifest.webmanifest     Thông tin cài đặt PWA
sw.js                    Service worker: cache-first, chạy offline
css/app.css              Giao diện mobile (sáng/tối, safe-area iPhone)
js/core/ui.js            Tiện ích DOM, canvas, slider, công thức hoá học
js/core/store.js         Lưu tiến độ, điểm quiz (localStorage)
js/core/view3d.js        Bộ dựng hình 3D bằng Canvas 2D (không cần WebGL)
js/data/elements.js      118 nguyên tố + cấu hình electron
js/data/molecules.js     75 phân tử 3D (sinh bởi tools/gen_molecules.py)
js/widgets/*.js          Các widget trực quan hoá
js/content/curriculum.js Phần, bảng LAYOUT (vị trí chương), cấp độ
js/content/glossary.js   Từ điển Việt – Anh, chú thích thuật ngữ tự động
js/content/p*.js, x*.js  Nội dung bài học và quiz
js/quiz.js               Bộ chạy quiz
js/app.js                Router (hash), các màn hình
tools/                   Script sinh dữ liệu, icon và kiểm thử
```

### Thêm bài học

Vị trí của mọi chương (phần, thứ tự, tên tiếng Anh) nằm duy nhất trong bảng `Chem.LAYOUT` của `js/content/curriculum.js`. Nội dung khai báo bằng `Chem.chapter({...})`, hoặc thêm bài vào cuối chương có sẵn bằng `Chem.extendChapter(id, [...])`:

```js
// 1) curriculum.js: thêm dòng  vidu: ["p2", 99, "Example Chapter"]  vào Chem.LAYOUT
// 2) file nội dung:
Chem.chapter({
  id: "vidu", icon: "🧪", title: "Tên chương", desc: "Mô tả",
  lessons: [{
    title: "Tên bài", level: "PT", min: 10, tags: "tu khoa tim kiem",
    lead: "Câu dẫn", body: `<h2>…</h2> ${w("balancer", { eq: "H2 + O2 -> H2O" })}`,
    key: ["Ý chính 1", "Ý chính 2"],
    quiz: [
      { q: "Trắc nghiệm?", o: ["A", "B", "C"], a: 1, e: "Giải thích" },
      { q: "Đúng hay sai?", tf: true, e: "Giải thích" },
      { q: "Điền số?", num: 2.479, tol: 0.003, unit: "L", e: "Giải thích" }
    ]
  }]
});
Chem.extendChapter("chatkhi", [{ title: "Bài thêm", level: "DC", /* … */ }]);
```

`level` là một trong `NM` (nhập môn), `PT` (phổ thông), `DC` (đại cương), `CN` (chuyên ngành). Với câu điền số, `tol` là sai số tương đối (mặc định 2%). Người dùng được nhập dấu phẩy thập phân, dấu trừ và dạng khoa học (`2,74e-5`, `2,74×10^-5`); dưới ô nhập có nút chèn “−” và “×10ⁿ” vì bàn phím số của iPhone không có hai kí tự này. Nhớ thêm file mới vào `index.html` và danh sách `ASSETS` trong `sw.js`.

## Kiểm thử

```bash
python3 -m http.server 8765 &
node tools/smoke-test.js http://localhost:8765 [thư-mục-ảnh]
```

Lệnh này cần Node.js và Playwright (Chromium). Script mô phỏng iPhone 13 và kiểm tra:
- Dữ liệu quiz hợp lệ (đủ câu hỏi, có lời giải, chỉ số đáp án đúng).
- Mọi bài học mở được, mọi widget được gắn vào trang, mọi quiz làm được đến hết.
- Các tab và công cụ Lab mở không lỗi.
- Công cụ cân bằng cho kết quả đúng trên các phương trình mẫu.
- App vẫn tải được sau khi tắt mạng.

### Sinh lại dữ liệu

```bash
pip install rdkit pillow
python3 tools/gen_molecules.py   # js/data/molecules.js
python3 tools/gen_icons.py       # icons/*.png
```
