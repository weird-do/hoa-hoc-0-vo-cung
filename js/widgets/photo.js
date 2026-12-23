/* ẢNH THẬT trong bài học: ảnh phạm vi công cộng hoặc Creative Commons lấy từ Wikimedia Commons, đã thu nhỏ/cắt, lưu sẵn trong img/p/ nên xem được offline.
 * Danh sách + tác giả + giấy phép: js/data/photos.js (sinh bằng tools/gen_photos.py).
 * Dùng trong bài:  ${ph("salt", "chú thích")}  hoặc  ${ph(["blood", "virus"], "chú thích", ["nhãn 1", "nhãn 2"])}  với  var ph = Chem.ph;
 * Nguồn ảnh chỉ được dựng khi mở bài nên không lẫn vào kho tìm kiếm. */
(function () {
  var Chem = window.Chem, P = Chem.PHOTOS || {};
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function lic(l) { return /public domain|no restrictions/i.test(l) ? (Chem.L ? Chem.L("phạm vi công cộng", "public domain") : l) : l; }
  Chem.photoCredit = function (k) {
    var p = P[k];
    return '<a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.t.replace(/ /g, "_")) + '" target="_blank" rel="noopener">' + esc(p.a) + "</a>, " + (p.u ? '<a href="' + esc(p.u) + '" target="_blank" rel="noopener">' + esc(lic(p.l)) + "</a>" : esc(lic(p.l)));
  };
  Chem.ph = function (ks, cap, labels, cls) {
    ks = [].concat(ks); ks.forEach(function (k) { if (!P[k]) throw new Error("Thiếu ảnh: " + k); P[k].used = 1; });
    return Chem.w("photo", { k: ks, l: labels || [], c: cls || "", alt: cap.replace(/<[^>]+>/g, "").replace(/['"]/g, "’") }, cap).replace('class="wfig"', 'class="wfig ill pho"');
  };
  Chem.W.photo = function (el, o) {
    el.innerHTML = '<div class="pg pg' + o.k.length + " " + (o.c || "") + '">' + o.k.map(function (k, i) {
      var p = P[k];
      return '<div class="pi"><img src="img/p/' + k + '.webp" width="' + p.w + '" height="' + p.h + '" loading="lazy" decoding="async" alt="' + esc(o.l[i] || o.alt) + '">' + (o.l[i] ? "<b>" + esc(o.l[i]) + "</b>" : "") + "</div>";
    }).join("") + '</div><div class="psrc">' + (Chem.L ? Chem.L("Ảnh: ", "Photo: ") : "Ảnh: ") + o.k.map(Chem.photoCredit).join(" · ") + (Chem.L ? Chem.L(" (đã thu nhỏ/cắt)", " (resized/cropped)") : "") + "</div>";
  };
})();
