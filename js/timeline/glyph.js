(function () {
  "use strict";
  var Chem = window.Chem, TL = Chem.Timeline, seq = 0;
  var SKY = { s: ["#1d3f78", "#122650"], c: ["#5a2f63", "#331b45"], l: ["#24506b", "#143146"], p: ["#3a2f7c", "#211a50"], h: ["#6a3b3a", "#3c2130"], b: ["#1f5a63", "#12363f"], g: ["#34436f", "#1d2748"], u: ["#5b4a2f", "#33291f"], m: ["#4a3a63", "#2a2040"], k: ["#5c2f3c", "#331b2a"], o: ["#234a5e", "#13293c"], e: ["#2a3f80", "#172350"] };

  function hash(s) { var x = 7, i; for (i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) % 99991; return x; }
  function poly(p, f, o) { return '<path d="M' + p.map(function (a) { return a[0].toFixed(1) + " " + a[1].toFixed(1); }).join("L") + 'Z" fill="' + f + '"' + (o || "") + "/>"; }
  function ball(x, y, r, f) {
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="' + f + '"/><path d="M' + (x + r * .5).toFixed(1) + " " + (y - r * .866).toFixed(1) + "A" + r + " " + r + " 0 1 1 " + (x - r * .866).toFixed(1) + " " + (y + r * .5).toFixed(1) + "A" + r * 1.15 + " " + r * 1.15 + " 0 0 0 " + (x + r * .5).toFixed(1) + " " + (y - r * .866).toFixed(1) + 'Z" fill="#0b1124" opacity=".2"/><ellipse cx="' + (x - r * .3).toFixed(1) + '" cy="' + (y - r * .42).toFixed(1) + '" rx="' + (r * .3).toFixed(1) + '" ry="' + (r * .2).toFixed(1) + '" fill="#fff" opacity=".62" transform="rotate(-32 ' + (x - r * .3).toFixed(1) + " " + (y - r * .42).toFixed(1) + ')"/>';
  }
  function stick(a, b, w, c) { return '<path d="M' + a[0] + " " + a[1] + "L" + b[0] + " " + b[1] + '" stroke="' + (c || "#dfe5f6") + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }

  var ART = {
    s: function (r) {
      var c = [["#4fd1c5", "#2f9e9a"], ["#ff8f6b", "#dc6143"], ["#ffd166", "#e0a43a"], ["#8fd16a", "#5fa845"], ["#c79bff", "#9a68dc"]][r % 5];
      return '<ellipse cx="170" cy="166" rx="72" ry="8" fill="#0b1124" opacity=".35"/><path d="M152 34h36v44l40 66c7 12-1 24-14 24h-88c-13 0-21-12-14-24l40-66z" fill="#e8f1ff" opacity=".2"/><path d="M133 110h74l21 34c7 12-1 24-14 24h-88c-13 0-21-12-14-24z" fill="' + c[0] + '"/><path d="M190 110h17l21 34c7 12-1 24-14 24h-26c20-14 18-36 2-58z" fill="' + c[1] + '"/><ellipse cx="170" cy="110" rx="37" ry="6" fill="#fff" opacity=".4"/>' +
        '<circle cx="152" cy="138" r="7" fill="#fff" opacity=".45"/><circle cx="173" cy="150" r="4.5" fill="#fff" opacity=".45"/><circle cx="168" cy="126" r="3.4" fill="#fff" opacity=".55"/><circle cx="170" cy="94" r="4" fill="' + c[0] + '" opacity=".8"/><circle cx="178" cy="74" r="2.8" fill="' + c[0] + '" opacity=".7"/>' +
        '<path d="M152 34h36v44l40 66c7 12-1 24-14 24h-88c-13 0-21-12-14-24l40-66z" fill="none" stroke="#f4f8ff" stroke-width="3.4" stroke-linejoin="round"/><rect x="144" y="26" width="52" height="11" rx="5.5" fill="#f4f8ff"/><path d="M160 46v34l-32 54" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>' +
        mol(66, 78, 20) + mol(276, 66, 17);
      function mol(x, y, q) { var p = [0, 1, 2, 3, 4, 5].map(function (i) { return [x + Math.cos(i * Math.PI / 3 + .52) * q, y + Math.sin(i * Math.PI / 3 + .52) * q]; }); return '<g opacity=".72"><path d="M' + p.map(function (a) { return a[0].toFixed(1) + " " + a[1].toFixed(1); }).join("L") + 'Z" fill="none" stroke="#dfe9ff" stroke-width="3"/>' + stick([p[5][0].toFixed(1), p[5][1].toFixed(1)], [(p[5][0] + q * .8).toFixed(1), (p[5][1] - q * .45).toFixed(1)], 3) + ball(p[5][0] + q * .8, p[5][1] - q * .45, 6, c[0]) + ball(p[2][0], p[2][1], 5, "#ff8f6b") + "</g>"; }
    },
    c: function () {
      return stick([52, 100], [84, 84], 8, "#cfd8f3") + ball(52, 100, 19, "#ff7b72") + ball(86, 82, 13, "#f2f5ff") + ball(124, 116, 19, "#58a6ff") +
        '<path d="M160 95h34" stroke="#ffd166" stroke-width="8" stroke-linecap="round"/><path d="M190 80l22 15-22 15z" fill="#ffd166"/><path d="M158 76l8-14M176 70l2-16M194 72l8-12" stroke="#ffd166" stroke-width="3.4" stroke-linecap="round" opacity=".75"/>' +
        stick([246, 106], [284, 90], 8, "#cfd8f3") + stick([246, 106], [240, 70], 8, "#cfd8f3") + ball(246, 106, 20, "#ff7b72") + ball(286, 88, 19, "#58a6ff") + ball(238, 66, 13, "#f2f5ff");
    },
    l: function () {
      return '<g transform="rotate(-3 170 95)"><rect x="76" y="26" width="188" height="140" rx="12" fill="#0b1124" opacity=".3" transform="translate(6 8)"/><rect x="76" y="26" width="188" height="140" rx="12" fill="#f3efe2"/><path d="M76 54h188M76 82h188M76 110h188M76 138h188M104 26v140M136 26v140M168 26v140M200 26v140M232 26v140" stroke="#cfd9d6" stroke-width="1.4"/><path d="M100 42v104h146" fill="none" stroke="#24344f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M108 138c34-6 50-22 66-50s34-36 66-38" fill="none" stroke="#e2604f" stroke-width="6" stroke-linecap="round"/><path d="M174 88v58M174 88h-74" stroke="#3b82c4" stroke-width="2.6" stroke-dasharray="6 6"/></g>' + ball(171, 89, 8, "#ffd166");
    },
    p: function () {
      return '<path d="M18 128l116-28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' + ["#ff6b6b", "#ffa94d", "#ffe066", "#69db7c", "#4dabf7", "#9775fa"].map(function (c, i) { return poly([[190, 84 + i * 3.4], [330, 58 + i * 15], [330, 73 + i * 15], [190, 87.4 + i * 3.4]], c); }).join("") +
        poly([[166, 32], [232, 146], [100, 146]], "#dbe9ff", ' opacity=".32"') + poly([[166, 32], [232, 146], [184, 146]], "#8fb4ee", ' opacity=".4"') + '<path d="M166 32l66 114H100z" fill="none" stroke="#f4f8ff" stroke-width="4" stroke-linejoin="round"/><path d="M134 100l56-14" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M158 56l-34 60" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>';
    },
    h: function () {
      function tube(x, c, d, y) { return '<path d="M' + (x - 11) + " " + y + "h22v" + (142 - y) + "a11 11 0 0 1-22 0z" + '" fill="' + c + '"/><path d="M' + (x + 3) + " " + y + "h8v" + (142 - y) + 'a11 11 0 0 1-8 10z" fill="' + d + '"/><path d="M' + (x - 11) + ' 44h22v98a11 11 0 0 1-22 0z" fill="#fff" opacity=".16"/><path d="M' + (x - 11) + ' 44v98a11 11 0 0 0 22 0V44" fill="none" stroke="#f4f8ff" stroke-width="3"/><path d="M' + (x - 15) + ' 44h30" stroke="#f4f8ff" stroke-width="5" stroke-linecap="round"/><path d="M' + (x - 5) + ' 56v70" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".55"/>'; }
      return '<rect x="72" y="150" width="136" height="13" rx="5" fill="#8a5a3a"/><rect x="72" y="70" width="136" height="12" rx="4" fill="#b87b4e"/><rect x="78" y="70" width="9" height="84" fill="#a26a42"/><rect x="193" y="70" width="9" height="84" fill="#8a5a3a"/>' + tube(110, "#ff8f6b", "#dc6143", 98) + tube(140, "#ffd166", "#e0a43a", 84) + tube(170, "#4fd1c5", "#2f9e9a", 108) +
        '<path d="M242 163h52l-8-12h-36z" fill="#5d6b93"/><rect x="262" y="98" width="12" height="56" fill="#aab6d6"/><rect x="268" y="98" width="6" height="56" fill="#8492b8"/><rect x="258" y="118" width="20" height="9" rx="3" fill="#5d6b93"/><path d="M268 24c18 26 22 40 20 54a20 20 0 0 1-40 0c-2-14 6-28 20-54z" fill="#4dabf7"/><path d="M268 52c10 14 12 22 11 30a11 11 0 0 1-22 0c-1-8 2-16 11-30z" fill="#d6ecff"/>';
    },
    b: function () {
      var f = [[112, 62], [204, 62], [204, 146], [112, 146]], q = f.map(function (p) { return [p[0] + 40, p[1] - 30]; }), s = "";
      [0, 1, 2, 3].forEach(function (i) { s += stick(q[i], q[(i + 1) % 4], 6, "#7fa9b8"); }); q.forEach(function (p, i) { s += ball(p[0], p[1], 10, i % 2 ? "#ffd166" : "#5cc8ff"); });
      [0, 1, 2, 3].forEach(function (i) { s += stick(f[i], q[i], 6, "#a9ccd8"); }); [0, 1, 2, 3].forEach(function (i) { s += stick(f[i], f[(i + 1) % 4], 7, "#dff1f7"); }); f.forEach(function (p, i) { s += ball(p[0], p[1], 14, i % 2 ? "#5cc8ff" : "#ffd166"); });
      return s + ball(178, 89, 12, "#ff7b72");
    },
    g: function () {
      return '<ellipse cx="172" cy="168" rx="70" ry="7" fill="#0b1124" opacity=".35"/><path d="M116 166h106a8 8 0 0 0 0-14H116a8 8 0 0 0 0 14z" fill="#7785ad"/><path d="M196 152c26-20 34-62 4-88l-12 12c16 18 12 48-10 66z" fill="#e8edfb"/><path d="M206 144c18-22 22-56-6-80l-6 6c18 24 14 50-6 74z" fill="#b4c0dd"/><rect x="118" y="122" width="66" height="9" rx="4" fill="#aab6d6"/><rect x="134" y="117" width="34" height="5" rx="2" fill="#4fd1c5"/><g transform="rotate(-24 172 74)"><rect x="158" y="34" width="26" height="62" rx="6" fill="#ffd166"/><rect x="174" y="34" width="10" height="62" rx="5" fill="#e0a43a"/><rect x="162" y="16" width="18" height="22" rx="4" fill="#5d6b93"/><rect x="163" y="94" width="16" height="16" rx="3" fill="#5d6b93"/></g><circle cx="204" cy="112" r="9" fill="#ff7b72"/><path d="M122 100l24 16M112 118l22 2" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>';
    },
    u: function () {
      function slab(y, a, b, c) { return poly([[92, y], [170, y - 34], [248, y], [170, y + 34]], a) + poly([[92, y], [170, y + 34], [170, y + 50], [92, y + 16]], b) + poly([[248, y], [170, y + 34], [170, y + 50], [248, y + 16]], c); }
      return '<ellipse cx="170" cy="160" rx="92" ry="16" fill="#0b1124" opacity=".3"/>' + slab(122, "#9fb1da", "#6f82b3", "#56689a") + slab(98, "#ffb86b", "#dc8a3f", "#b96f2e") + slab(74, "#7fe0d0", "#45b3a4", "#2f9183") + '<path d="M122 74l48-21 24 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>';
    },
    m: function () {
      return '<path d="M170 152c-26-16-56-18-92-12V48c36-6 66-4 92 12z" fill="#fbf6e6"/><path d="M170 152c26-16 56-18 92-12V48c-36-6-66-4-92 12z" fill="#ece3c8"/><path d="M78 140c36-6 66-4 92 12 26-16 56-18 92-12v12c-36-6-66-4-92 12-26-16-56-18-92-12z" fill="#c86b4a"/><path d="M94 70c22-2 42 0 60 8M94 90c22-2 42 0 60 8M94 110c22-2 42 0 60 8" fill="none" stroke="#b9ad8b" stroke-width="4" stroke-linecap="round"/>' + stick([200, 92], [226, 78], 4, "#6f82b3") + stick([200, 92], [222, 112], 4, "#6f82b3") + ball(200, 92, 11, "#ff7b72") + ball(227, 77, 8, "#58a6ff") + ball(224, 113, 8, "#58a6ff");
    },
    o: function (r) {
      var c = [["#8fd3ff", "#57a5e0", "#3579b8"], ["#b79bff", "#8a66e0", "#6444b4"], ["#7fe0b0", "#46b585", "#2d8a62"], ["#ffb0a0", "#e87f6c", "#b9574a"], ["#ffe08a", "#e6b54a", "#b98a2c"]][r % 5];
      function gem(x, w, t, b, k) { return '<g transform="rotate(' + k + " " + x + " " + b + ')">' + poly([[x - w, b], [x - w, t + w], [x - w * .2, t], [x - w * .2, b]], c[0]) + poly([[x - w * .2, b], [x - w * .2, t], [x + w * .45, t + w * .7], [x + w * .45, b]], c[1]) + poly([[x + w * .45, b], [x + w * .45, t + w * .7], [x + w, t + w * 1.3], [x + w, b]], c[2]) + '<path d="M' + (x - w * .68) + " " + (t + w * 1.4) + "V" + (b - 14) + '" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".5"/></g>'; }
      return gem(118, 15, 74, 150, -26) + gem(226, 16, 66, 150, 24) + gem(146, 19, 44, 152, -9) + gem(200, 17, 58, 152, 10) + gem(174, 23, 24, 154, 1) + '<path d="M82 164c4-18 26-22 44-20 20-10 60-12 84 0 24-4 46 2 50 20z" fill="#6d6478"/><path d="M196 146c24-4 60-4 64 18h-92c14-2 26-8 28-18z" fill="#4f485c"/>';
    },
    k: function (r, it) {
      var z = it.v[0], a = it.v[1], s = "", i, n = Math.min(a, 260), q = Math.min(11, 74 / Math.sqrt(n + 3)), l = [];
      for (i = 0; i < n; i++) { var t = i * 2.39996, d = q * .98 * Math.sqrt(i); l.push([170 + Math.cos(t) * d, 95 + Math.sin(t) * d]); }
      var p = Math.round(n * z / a), rank = l.map(function (_, j) { return [(j * 7919 + 13) % 1009, j]; }).sort(function (x, y) { return x[0] - y[0]; }), red = {};
      rank.slice(0, p).forEach(function (x) { red[x[1]] = 1; });
      l = l.map(function (o, j) { return o.concat(!!red[j]); });
      l.reverse().forEach(function (o) { s += n > 70 ? '<circle cx="' + o[0].toFixed(1) + '" cy="' + o[1].toFixed(1) + '" r="' + (q * 1.06).toFixed(1) + '" fill="' + (o[2] ? "#ff7b72" : "#6fa8ff") + '" stroke="#1a1230" stroke-width=".7"/>' : ball(o[0], o[1], +(q * 1.08).toFixed(1), o[2] ? "#ff7b72" : "#6fa8ff"); });
      return '<ellipse cx="170" cy="95" rx="140" ry="44" fill="none" stroke="#ffd166" stroke-width="2" opacity=".5" transform="rotate(-18 170 95)"/><ellipse cx="170" cy="95" rx="140" ry="44" fill="none" stroke="#ffd166" stroke-width="2" opacity=".5" transform="rotate(18 170 95)"/>' + s + ball(37, 138, 5, "#ffd166") + ball(303, 138, 5, "#ffd166");
    },
    e: function (r, it) {
      var z = it.z[0], e = Chem.ELEMENTS[z - 1], c = Chem.CATS[e.cat].color;
      return '<ellipse cx="170" cy="95" rx="138" ry="46" fill="none" stroke="#ffd166" stroke-width="2" opacity=".5" transform="rotate(-20 170 95)"/><ellipse cx="170" cy="95" rx="138" ry="46" fill="none" stroke="#ffd166" stroke-width="2" opacity=".5" transform="rotate(20 170 95)"/>' + ball(41, 142, 6, "#ffd166") + ball(299, 142, 6, "#ffd166") + ball(300, 47, 6, "#ffd166") +
        '<rect x="118" y="38" width="110" height="122" rx="18" fill="#0b1124" opacity=".32"/><rect x="114" y="32" width="112" height="124" rx="18" fill="' + c + '"/><path d="M190 32h18a18 18 0 0 1 18 18v88a18 18 0 0 1-18 18h-52c34-30 44-80 34-124z" fill="#0b1124" opacity=".1"/><text x="128" y="58" font-size="20" font-weight="700" fill="#10162c">' + z + '</text><text x="170" y="116" font-size="56" font-weight="800" text-anchor="middle" fill="#10162c">' + e.sym + '</text><text x="170" y="142" font-size="14" font-weight="600" text-anchor="middle" fill="#10162c">' + e.name + "</text>";
    }
  };

  TL.glyph = function (it) {
    var k = "adinrex".indexOf(it.k) >= 0 ? "e" : it.k === "k" && !it.v ? "b" : it.k, c = SKY[k], id = "gy" + (++seq), r = hash([].concat(it.n || String(it.z)).pop() + ""), s = "", i, x = r;
    for (i = 0; i < 16; i++) { x = (x * 73 + 41) % 9973; s += '<circle cx="' + x % 340 + '" cy="' + (x * 7) % 190 + '" r="' + (.8 + x % 3 * .5) + '" fill="#fff" opacity="' + (.15 + x % 5 * .07).toFixed(2) + '"/>'; }
    return '<svg viewBox="0 0 340 190" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + Chem.L("Hình minh hoạ", "Illustration") + '"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="340" height="190" fill="url(#' + id + ')"/>' + s +
      '<circle cx="170" cy="98" r="132" fill="#fff" opacity=".045"/><circle cx="170" cy="98" r="100" fill="#fff" opacity=".05"/><circle cx="170" cy="98" r="70" fill="#fff" opacity=".06"/>' + ART[k](r, it) + "</svg>";
  };
})();
