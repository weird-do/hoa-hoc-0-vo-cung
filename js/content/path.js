/* BỘ KHUNG soạn bài lộ trình lớp 3–8 (Chem.kit). Nạp sau fig1b.js.
 *  F(id, cao, chú thích, vẽ)      – khai báo một hình và chèn ngay tại chỗ
 *  G(id, chú thích, ô, tuỳ chọn)  – bảng hình nhỏ (Chem.figGrid) và chèn ngay
 *  E(emoji, cỡ)                   – ô vẽ một emoji cho bảng hình
 *  S(kí hiệu, màu) – ô nguyên tố; X(chữ, cỡ, màu) – ô chữ hoặc công thức
 *  P(mã, chú thích, nhãn, cỡ)     – ảnh thật; ảnh chưa có trong img/p thì bỏ qua và ghi vào Chem.kit.miss
 *  tb(đầu cột, hàng) · ul(mục) · ol(mục) · deep([[id bài, tên]…]) – bảng, danh sách, “đào sâu”
 *  L(tên, cấp, phút, mở bài, thân, ý chính, câu đố) – một bài học; câu đố viết gọn:
 *     ["câu hỏi", ["đúng/sai…"], vị trí đúng, "giải thích"] · ["câu hỏi", true|false, "giải thích"] · ["câu hỏi", {num, tol}, "giải thích"]
 *  H(n, nhóm) – cả nhóm của danh mục lớp n; mục danh mục giả thuyết: Chem.HYPOS[lớp] */
(function () {
  var Chem = window.Chem;
  function fold(s) { return String(s).replace(/<[^>]+>/g, "").toLowerCase().replace(/đ/g, "d").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, " "); }
  function li(a) { return a.map(function (x) { return "<li>" + x + "</li>"; }).join(""); }
  var K = Chem.kit = {
    miss: [], links: [],
    F: function (id, h, cap, draw) { Chem.fig(id, h, cap, draw); return Chem.f(id); },
    G: function (id, cap, items, o) { Chem.figGrid(id, cap, items, o); return Chem.f(id); },
    E: function (e, z) { return function (x, y, g) { return g.em(x, y + (z || 32) * .36, e, z || 32); }; },
    S: function (sym, c) { return function (x, y, g) { return [g.bx(x - 21, y - 22, 42, 44, "", { f: c, s: c, r: 7 }), g.t(x, y + 8, sym, { z: 21, b: 1, c: "#fff" })]; }; }, // ô nguyên tố
    X: function (t, z, c) { return function (x, y, g) { return g.t(x, y + 6 - (String(t).split("\n").length - 1) * ((z || 17) + 3) / 2, t, { z: z || 17, b: 1, c: c }); }; }, // chữ/công thức
    P: function (ks, cap, labels, cls) {
      ks = [].concat(ks); labels = labels || [];
      var ok = ks.filter(function (k, i) { var has = Chem.PHOTOS && Chem.PHOTOS[k]; if (!has) K.miss.push(k); return has; });
      if (!ok.length) return "";
      if (ks.length > 1 && ok.length === 1 && labels.length) cap = labels[ks.indexOf(ok[0])] + ".";
      return Chem.ph(ok, cap, ok.length > 1 ? ok.map(function (k) { return labels[ks.indexOf(k)]; }) : [], ks.length > 1 && ok.length === 1 ? "mid" : cls);
    },
    tb: function (hd, rows) { return "<table><tr>" + hd.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr>" + rows.map(function (r) { return "<tr>" + r.map(function (x) { return "<td>" + x + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>"; },
    ul: function (a) { return "<ul>" + li(a) + "</ul>"; },
    ol: function (a) { return "<ol>" + li(a) + "</ol>"; },
    deep: function (a) { a.forEach(function (x) { K.links.push(x[0]); }); return '<div class="callout tip"><b>⛏️ Đào sâu trong app</b>' + a.map(function (x) { return '<a href="#/lesson/' + x[0] + '">' + x[1] + " ›</a>"; }).join(" · ") + "</div>"; },
    box: function (t, s, c) { return '<div class="callout ' + (c || "key") + '"><b>' + t + "</b>" + s + "</div>"; },
    L: function (title, level, min, lead, body, key, quiz) {
      return { title: title, level: level, min: min, tags: fold(title), lead: lead, body: body, key: key, quiz: quiz.map(function (q) {
        if (Array.isArray(q[1])) return { q: q[0], o: q[1], a: q[2], e: q[3] };
        if (typeof q[1] === "boolean") return { q: q[0], tf: q[1], e: q[2] };
        return { q: q[0], num: q[1].num, tol: q[1].tol || 0, unit: q[1].unit, e: q[2] };
      }) };
    }
  };
  Chem.HYPOS = { 1: Chem.HYPO, 2: Chem.HYPO2 };
  /** Danh mục giả thuyết của lớp n: nhóm [mã, tên Việt, tên Anh, id bài], mục như hypo.js */
  K.hypo = function (n, groups, items) {
    var ids = {}; groups.forEach(function (g) { ids[g[3]] = g[3]; });
    return Chem.HYPOS[n] = Chem.makeHypo(groups, items, ids, n);
  };
  /** Lối sang lớp sau: có liên kết khi lớp đó đã nằm trong LAYOUT */
  K.next = function (n) { return Chem.LAYOUT["l" + n + "a"] ? '<p><a href="#/lesson/l' + n + 'a-1">Mở lớp ' + n + " ›</a></p>" : '<p class="hint">Lớp ' + n + " đang được soạn.</p>"; };
  /** Một nhóm của danh mục lớp n: bảng hình (emoji ở cột 6 của mỗi mục) + danh sách có nhãn */
  function wrap(t, n) { var o = [""]; t.split(" ").forEach(function (x) { var c = o[o.length - 1]; if (c && (c + " " + x).length > n) o.push(x); else o[o.length - 1] = c ? c + " " + x : x; }); return o.join("\n"); }
  K.H = function (n, g, cap) {
    var H = Chem.HYPOS[n], it = H.items.filter(function (x) { return x[0] === g; }), nm = H.groups.filter(function (x) { return x[0] === g; })[0][1], c = it.length === 4 || it.length === 2 ? 2 : 3;
    return K.G("h" + n + g, cap || nm + ": " + it.length + " mục." + (it.some(function (x) { return x[4] === "n"; }) ? " ✘ là phần lớn đã bị loại." : ""), it.map(function (x) { return [wrap(x[1].replace(/ \(.*\)/, ""), c === 2 ? 27 : 17), typeof x[5] === "function" ? x[5] : /^[\x20-\x7e₀-₉⁰-⁹⁺⁻α-ωΑ-Ωħ∞→±≈≠½]+$/.test(x[5]) ? K.X(x[5], 18) : K.E(x[5], 28), x[4] === "n" ? "n" : ""]; }), { c: c, h: 42 }) + H.list(g);
  };
  var B = Chem.kit.badges = function (n) {
    var H = Chem.HYPOS[n]; return K.tb(["Nhãn", "Nghĩa là"], [["q", "đo được rồi nhưng chưa hiểu, hoặc các phép đo chưa khớp"], ["p", "lí thuyết đã kiểm chứng nói phải có, chỉ là chưa làm hoặc chưa thấy"], ["m", "có dữ liệu ủng hộ nhưng chưa chắc chắn"], ["h", "ý tưởng hợp lí, chưa có bằng chứng"], ["i", "cùng dữ liệu, nhiều cách hiểu"], ["n", "đã tìm kĩ mà không thấy, hoặc trái dữ liệu"], ["x", "đã có lời giải, đã bị thay thế hoặc bác bỏ"]].map(function (r) { return [H.badge(r[0]) + " <small>(" + H.count(r[0]) + ")</small>", r[1]]; }));
  };
})();
