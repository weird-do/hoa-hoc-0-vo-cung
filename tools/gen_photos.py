#!/usr/bin/env python3
"""Sinh ảnh thật cho bài học: img/p/*.webp + js/data/photos.js + danh sách PHOTOS trong sw.js.

Dùng:  python3 -I tools/gen_photos.py <pick.json> <thư-mục-ảnh-gốc>
  pick.json: {mã: {title, artist, lic, licurl, …}} lấy từ API Wikimedia Commons (imageinfo + extmetadata).
Chỉ nhận ảnh phạm vi công cộng hoặc CC0 / CC BY / CC BY-SA. Ảnh được cắt, thu nhỏ và nén lại.
"""
import glob, json, os, re, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# mã: (bề rộng xuất, vùng cắt theo tỉ lệ (trái, trên, phải, dưới) hoặc None, tên tác giả hiển thị hoặc None = lấy từ Commons)
CFG = {
    "salt": (560, (.04, .05, .62, .63), None), "blood": (360, None, "Bruce Wetzel & Harry Schaefer (NCI)"), "virus": (360, None, "NIAID-RML"), "earth": (360, None, "NASA / Apollo 17"), "galaxy": (360, None, None), "graphite": (360, (0, 0, .77, 1), "Frank Trixler (LMU München)"),
    "cat": (436, None, "Sean McGrath"), "crt": (600, None, None), "thomson": (300, None, "không rõ tác giả"), "cosmic": (760, (0, .205, 1, 1), None), "firstnu": (640, None, None),
    "ruth": (640, (.113, .066, .872, .785), "Bộ Năng lượng Mỹ"), "slac": (760, None, None), "top": (560, None, "Fermilab"), "na49": (440, None, None), "iron": (640, None, None),
    "lhc2": (640, None, None), "higgsev": (520, None, "CERN, nhóm ATLAS và CMS"), "higgs": (340, None, None), "positron": (480, None, "Carl D. Anderson"), "pet": (360, None, "Jens Maus"), "petct": (440, None, None),
    "hudf": (560, None, "NASA, ESA, H. Teplitz, M. Rafelski"), "slit": (640, None, "A. Tonomura, Belsazar"), "htube": (300, (0, .06, 1, .94), None), "hspec": (760, None, None), "laser": (560, None, "Jeff Keyzer"),
    "fermilab": (640, None, None), "corral": (560, None, "J. Stroscio, R. Celotta và cộng sự (NIST)"), "schr": (280, None, "Quỹ Nobel"), "dirac": (300, None, "Quỹ Nobel"),
    "noether": (320, (.12, .02, .88, .66), "không rõ tác giả"), "wu": (340, None, "Viện Smithsonian"), "garg": (460, (0, .02, 1, .985), None), "sun": (480, None, None), "sn87": (480, None, "NASA / Hubble, J. Pun, R. Kirshner"),
    "feyn": (330, None, "Tamiko Thiel"), "bgp": (560, None, "Argonne National Laboratory"), "hess": (280, None, "không rõ tác giả"), "bub1": (460, (.02, .01, .99, .955), "Lawrence Berkeley Lab"), "bub3": (480, None, "Lawrence Berkeley Lab"),
    "cyc4": (400, None, "không rõ tác giả"), "cyc60": (480, (.36, .2, .98, .97), "Bộ Năng lượng Mỹ"), "atlas": (480, None, None), "pmt": (340, (0, 0, 1, .69), None), "icl": (560, None, None), "katrin": (560, None, "Dkw"), "mini": (560, None, None),
}
OK = re.compile(r"^(public domain|no restrictions|cc0|cc by(-sa)? \d)", re.I)


def main():
    meta, raw = json.load(open(sys.argv[1], encoding="utf-8")), sys.argv[2]
    out = os.path.join(ROOT, "img", "p"); os.makedirs(out, exist_ok=True)
    rows, total = [], 0
    for k, (w, crop, who) in CFG.items():
        src = glob.glob(os.path.join(raw, k + ".[jp][pn]g"))
        if not src or k not in meta: print("chưa có ảnh gốc:", k); continue
        m = meta[k]
        if not OK.match(m["lic"]): sys.exit("Giấy phép không dùng được: %s – %s" % (k, m["lic"]))
        im = Image.open(src[0]).convert("RGB")
        if crop: im = im.crop(tuple(int(round(c * s)) for c, s in zip(crop, (im.width, im.height, im.width, im.height))))
        if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        p = os.path.join(out, k + ".webp"); im.save(p, "WEBP", quality=72, method=6); total += os.path.getsize(p)
        rows.append((k, {"w": im.width, "h": im.height, "t": m["title"][5:], "a": who or m["artist"], "l": m["lic"], "u": m["licurl"].replace("http://", "https://")}))
    with open(os.path.join(ROOT, "js", "data", "photos.js"), "w", encoding="utf-8") as f:
        f.write("/* Ảnh thật trong bài học: tệp img/p/<mã>.webp. Sinh bằng tools/gen_photos.py – đừng sửa tay.\n * t: tên tệp trên Wikimedia Commons, a: tác giả, l: giấy phép, u: địa chỉ giấy phép. Ảnh đã được cắt/thu nhỏ. */\nwindow.Chem = window.Chem || {};\nwindow.Chem.PHOTOS = {\n")
        f.write(",\n".join('  "%s": %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in rows) + "\n};\n")
    p = os.path.join(ROOT, "sw.js"); s = open(p, encoding="utf-8").read()
    s = re.sub(r"var PHOTOS = \[.*?\];", "var PHOTOS = [" + ", ".join('"%s"' % k for k, _ in rows) + "];", s, flags=re.S)
    open(p, "w", encoding="utf-8").write(s)
    print("%d ảnh, %.0f KB" % (len(rows), total / 1024))


main()
