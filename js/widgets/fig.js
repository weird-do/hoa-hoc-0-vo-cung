/* HÌNH MINH HOẠ: bộ vẽ SVG nhỏ cho các bài lộ trình. Không dùng ảnh ngoài nên chạy offline và tự đổi màu sáng/tối.
 * Khai báo:  Chem.fig("id", chiều cao, "chú thích", function (g) { return [g.ball(...), ...]; });
 * Dùng trong bài:  ${f("id")}  với  var f = Chem.f;   (khung vẽ rộng 340 đơn vị, chữ ≥ 11)
 * SVG chỉ được dựng khi mở bài, nên chữ trong hình không lẫn vào kho tìm kiếm. */
(function () {
  var Chem = window.Chem, FIG = Chem.FIG = {}, W = 340;
  var K = { // màu theo vai trò – dùng thống nhất trong mọi hình
    T: "var(--text)", M: "var(--muted)", A: "var(--accent)", Y: "var(--warn)", G: "var(--good)", R: "var(--bad)", L: "var(--line)", C: "var(--card)", C2: "var(--card2)",
    p: "#e8590c", n: "#6c757d", e: "#1c7ed6", ep: "#e03131", nu: "#5c7cfa", q: "#7048e8", w: "#c2255c", h: "#e8a500",
    r: "#e03131", g: "#2f9e44", b: "#1971c2"
  };
  var QC = { u: "#7048e8", d: "#ae3ec9", s: "#0c8599", c: "#c2255c", b: "#495057", t: "#d9480f" };
  function n1(v) { return Math.round(v * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  var g = {
    K: K, W: W,
    /* chữ: o = {a: s|m|e, z: cỡ, b: đậm, c: màu, i: nghiêng}; xuống dòng bằng \n */
    t: function (x, y, s, o) {
      o = o || {}; var z = o.z || 12, a = { s: "start", m: "middle", e: "end" }[o.a || "m"];
      return String(s).split("\n").map(function (l, i) {
        return '<text x="' + n1(x) + '" y="' + n1(y + i * (z + 3)) + '" text-anchor="' + a + '" font-size="' + z + '"' + (o.b ? ' font-weight="700"' : "") + (o.i ? ' font-style="italic"' : "") + ' fill="' + (o.c || K.T) + '">' + esc(l) + "</text>";
      }).join("");
    },
    em: function (x, y, s, z) { return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="middle" font-size="' + (z || 24) + '">' + s + "</text>"; },
    ball: function (x, y, r, c, l, o) {
      o = o || {}; var z = o.z || Math.max(10, Math.min(15, r * (String(l || "").length > 2 ? 0.8 : 1.05)));
      return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + c + '"' + (o.o ? ' opacity="' + o.o + '"' : "") + (o.d ? ' fill-opacity=".12" stroke="' + c + '" stroke-width="1.6" stroke-dasharray="4 3"' : "") + "/>" +
        (r > 5 && !o.d ? '<ellipse cx="' + n1(x - r * .32) + '" cy="' + n1(y - r * .42) + '" rx="' + n1(r * .3) + '" ry="' + n1(r * .18) + '" fill="#fff" opacity=".35"/>' : "") +
        (l ? g.t(x, y + z * .36, l, { z: z, b: 1, c: o.d ? K.T : "#fff" }) : "");
    },
    /* quark theo chữ: u d s c b t; phản quark thêm dấu ~ phía trước, ví dụ "~u" */
    q: function (x, y, k, r, col) {
      var a = k[0] === "~", f = a ? k[1] : k; r = r || 13;
      return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + r + '" fill="' + (col || QC[f]) + '"' + (a ? ' stroke="var(--text)" stroke-width="2" stroke-dasharray="3 2"' : "") + "/>" +
        '<ellipse cx="' + n1(x - r * .32) + '" cy="' + n1(y - r * .45) + '" rx="' + n1(r * .3) + '" ry="' + n1(r * .16) + '" fill="#fff" opacity=".35"/>' +
        g.t(x, y + r * .36, f + (a ? "̄" : ""), { z: Math.max(10, r * 1.05), b: 1, c: "#fff" });
    },
    ln: function (x1, y1, x2, y2, c, w, d) { return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + (c || K.M) + '" stroke-width="' + (w || 1.5) + '" stroke-linecap="round"' + (d ? ' stroke-dasharray="' + (d === 1 ? "4 4" : d) + '"' : "") + "/>"; },
    head: function (x, y, an, c, s) {
      s = s || 7; var a1 = an + 2.6, a2 = an - 2.6;
      return '<path d="M' + n1(x) + " " + n1(y) + "L" + n1(x + s * Math.cos(a1)) + " " + n1(y + s * Math.sin(a1)) + "L" + n1(x + s * Math.cos(a2)) + " " + n1(y + s * Math.sin(a2)) + 'Z" fill="' + c + '"/>';
    },
    ar: function (x1, y1, x2, y2, c, w, d) {
      c = c || K.M; w = w || 2; var an = Math.atan2(y2 - y1, x2 - x1), s = 5 + w * 1.6;
      return g.ln(x1, y1, x2 - Math.cos(an) * s * .7, y2 - Math.sin(an) * s * .7, c, w, d) + g.head(x2, y2, an, c, s);
    },
    /* sóng (photon); o.h = có đầu mũi tên */
    wv: function (x1, y1, x2, y2, c, amp, len, o) {
      c = c || K.Y; amp = amp || 5; len = len || 13; o = o || {};
      var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, E = o.h ? L - 9 : L, s = "", i;
      for (i = 0; i <= E; i += 1.5) { var y = Math.sin(i / len * 2 * Math.PI) * amp; s += (i ? "L" : "M") + n1(x1 + ux * i - uy * y) + " " + n1(y1 + uy * i + ux * y); }
      return '<path d="' + s + '" fill="none" stroke="' + c + '" stroke-width="' + (o.w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>' + (o.h ? g.head(x2, y2, Math.atan2(uy, ux), c, 9) : "");
    },
    /* lò xo (gluon) */
    co: function (x1, y1, x2, y2, c, r, w) {
      c = c || K.Y; r = r || 4.5; var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, N = Math.max(2, Math.round(L / (r * 1.9))), s = "", i, M = N * 16;
      for (i = 0; i <= M; i++) { var a = i / 16 * 2 * Math.PI, p = i / M * L - Math.sin(a) * r * .9, y = (1 - Math.cos(a)) * r - r; s += (i ? "L" : "M") + n1(x1 + ux * p - uy * y) + " " + n1(y1 + uy * p + ux * y); }
      return '<path d="' + s + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round"/>';
    },
    pa: function (d, f, s, w, da) { return '<path d="' + d + '" fill="' + (f || "none") + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round" stroke-linecap="round"' : "") + (da ? ' stroke-dasharray="' + (da === 1 ? "4 4" : da) + '"' : "") + "/>"; },
    cv: function (fn, x0, x1, c, w, d, st) { var s = "", x; st = st || 2; for (x = x0; x <= x1 + .01; x += st) s += (s ? "L" : "M") + n1(x) + " " + n1(fn(x)); return g.pa(s, "none", c || K.A, w || 2.2, d); },
    bx: function (x, y, w, h, l, o) {
      o = o || {}; var z = o.z || 12, ls = String(l || "").split("\n");
      return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" rx="' + (o.r == null ? 9 : o.r) + '" fill="' + (o.f || K.C2) + '" stroke="' + (o.s || K.L) + '" stroke-width="' + (o.w || 1.2) + '"' + (o.d ? ' stroke-dasharray="4 3"' : "") + (o.o ? ' fill-opacity="' + o.o + '"' : "") + "/>" +
        (l ? g.t(x + w / 2, y + h / 2 + z * .36 - (ls.length - 1) * (z + 3) / 2, l, { z: z, b: o.b, c: o.c }) : "");
    },
    ci: function (x, y, r, f, s, w, d, o) { return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + (f || "none") + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 1.5) + '"' : "") + (d ? ' stroke-dasharray="' + (d === 1 ? "4 4" : d) + '"' : "") + (o ? ' opacity="' + o + '"' : "") + "/>"; },
    el: function (x, y, rx, ry, f, s, w, d, o) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + (f || "none") + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 1.5) + '"' : "") + (d ? ' stroke-dasharray="4 4"' : "") + (o ? ' opacity="' + o + '"' : "") + "/>"; },
    /* baryon/hadron: vòng tròn chứa các quark */
    had: function (x, y, R, qs, l, cols) {
      var n = qs.length, r = n === 1 ? R * .4 : n < 4 ? R * .36 : R * .3, d = n === 1 ? 0 : n === 2 ? R * .45 : R * .52;
      return g.ci(x, y, R, "rgba(112,72,232,.12)", "#7048e8", 1.4) + qs.map(function (k, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / n + (n === 2 ? Math.PI / 2 : 0); return g.q(x + d * Math.cos(a), y + d * Math.sin(a), k, n1(r), cols && cols[i]); }).join("") + (l ? g.t(x, y + R + 15, l, { b: 1 }) : "");
    },
    /* hạt nhân: cụm proton + neutron */
    nuc: function (x, y, z, n, r) {
      r = r || 7; var N = z + n, s = [], i, zz = 0; for (i = 0; i < N; i++) { var a = i * 2.39996, d = r * 1.02 * Math.sqrt(i + (N > 2 ? .15 : .6)), P = Math.round((i + 1) * z / N) > zz; if (P) zz++; s.push(g.ball(x + d * Math.cos(a), y + d * Math.sin(a), r, P ? K.p : K.n)); }
      return s.reverse().join("");
    },
    fz: function (x, y) { return g.ar(x, y, x + 22, y, K.M, 2.2); } // mũi tên "rồi thì"
  };
  Chem.figG = g; // bộ vẽ dùng chung cho widget
  Chem.fig = function (id, h, cap, draw) { if (FIG[id]) throw new Error("Trùng hình: " + id); FIG[id] = { h: h, c: cap, d: draw }; };
  Chem.figSVG = function (id) {
    var F = FIG[id]; if (!F) throw new Error("Thiếu hình: " + id);
    var flat = function (a) { return Array.isArray(a) ? a.map(flat).join("") : a == null ? "" : a; };
    return '<svg viewBox="0 0 ' + W + " " + F.h + '" role="img" aria-label="' + F.c.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;") + '">' + flat(F.d(g)) + "</svg>";
  };
  Chem.f = function (id) { if (!FIG[id]) throw new Error("Thiếu hình: " + id); FIG[id].used = 1; return Chem.w("fig", { id: id }, FIG[id].c).replace('class="wfig"', 'class="wfig ill"'); };
  Chem.W.fig = function (el, p) { el.innerHTML = Chem.figSVG(p.id); };
})();
