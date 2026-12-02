/* Sổ đăng kí chương trình học: Phần → Chương → Bài.
 * Mỗi file nội dung gọi Chem.chapter({...}) để thêm chương. */
(function () {
  var Chem = (window.Chem = window.Chem || {});
  Chem.LEVELS = { K6: "KHTN 6", K7: "KHTN 7", K8: "KHTN 8", K9: "KHTN 9", L10: "Lớp 10", L11: "Lớp 11", L12: "Lớp 12", DH: "Đại học" };
  Chem.PARTS = [
    { id: "p1", title: "Phần I · Nền tảng", sub: "Bắt đầu từ con số 0: chất, nguyên tử, bảng tuần hoàn, liên kết, phản ứng, mol, acid – base", chapters: [] },
    { id: "p2", title: "Phần II · Phản ứng, năng lượng & vô cơ", sub: "Oxi hoá – khử, nhiệt hoá học, tốc độ, cân bằng, chất khí, phi kim, điện hoá, kim loại", chapters: [] },
    { id: "p3", title: "Phần III · Hoá hữu cơ", sub: "Từ hydrocarbon đến protein và polymer", chapters: [] },
    { id: "p4", title: "Phần IV · Đại học & xa hơn", sub: "Lượng tử, nhiệt động, động học, cơ chế, phổ học, hạt nhân – tiến tới vô cùng", chapters: [] }
  ];
  Chem.CHAPTERS = [];
  Chem.LESSONS = {};
  Chem.ORDER = [];
  Chem.chapter = function (ch) {
    var part = Chem.PARTS.filter(function (p) { return p.id === ch.part; })[0];
    if (!part) throw new Error("Không có phần " + ch.part);
    ch.lessons.forEach(function (l, i) {
      l.id = l.id || ch.id + "-" + (i + 1);
      l.chapter = ch;
      l.index = i;
      if (Chem.LESSONS[l.id]) console.warn("Trùng id bài học", l.id);
      Chem.LESSONS[l.id] = l;
    });
    part.chapters.push(ch);
    Chem.CHAPTERS.push(ch);
  };
  /** Gọi sau khi nạp hết nội dung để xếp thứ tự toàn cục */
  Chem.finalizeCurriculum = function () {
    Chem.ORDER = [];
    Chem.CHAPTERS = [];
    Chem.PARTS.forEach(function (p) {
      p.chapters.sort(function (a, b) { return a.order - b.order; });
      p.chapters.forEach(function (c) { Chem.CHAPTERS.push(c); c.lessons.forEach(function (l) { Chem.ORDER.push(l.id); }); });
    });
  };
})();
