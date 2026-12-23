#!/usr/bin/env python3
"""Sinh js/data/nuclides.js – bảng nuclide rút gọn cho lớp 2 của lộ trình.

Chạy:  python3 -I tools/gen_nuclides.py <đường-dẫn>/mendeleev/elements.db js/data/nuclides.js

Nguồn: cơ sở dữ liệu của gói Python `mendeleev` (giấy phép MIT), trong đó
  - chu kì bán rã, kiểu phân rã, năm phát hiện: NUBASE2020 (Kondev và cộng sự, 2021);
  - khối lượng nguyên tử: bảng khối lượng IUPAC / AME.
Chỉ lấy nuclide đã có năm phát hiện (tức đã quan sát được); bỏ các mục chỉ là ngoại suy.

Mỗi nuclide: [A, tổng năng lượng liên kết (keV), log10(T½ / s) × 10000, kiểu phân rã chính, năm phát hiện]
"""
import collections
import math
import sqlite3
import sys

U = 931494.10242          # keV / Da
MH, MN = 1.00782503190, 1.00866491590
SEC = dict(ysec=1e-24, zsec=1e-21, asec=1e-18, fsec=1e-15, psec=1e-12, nsec=1e-9, usec=1e-6, msec=1e-3, sec=1.0,
           minute=60.0, hour=3600.0, day=86400.0)
YR = 31556926.0
for k, v in dict(year=1, kyear=1e3, Myear=1e6, Gyear=1e9, Tyear=1e12, Pyear=1e15, Eyear=1e18, Zyear=1e21, Yyear=1e24).items():
    SEC[k] = v * YR
# Hạt nhân trong bảng nguồn bị ghi "không phóng xạ" nhưng NUBASE2020 có chu kì bán rã (bắt hai electron)
FIX = {(36, 78): (9.2e21 * YR, "2B+"), (54, 124): (1.8e22 * YR, "2B+"), (56, 130): (1.0e21 * YR, "2B+")}
# s bền · a alpha · b beta trừ · e beta cộng / bắt electron · d hai beta · p proton · q hai proton trở lên · n neutron · f tự phân hạch · c cụm · u chưa rõ
# Năm phát hiện ghi nhầm trong bảng nguồn (²²⁷Ac ghi 1851); actinium được tìm ra năm 1899
YEAR = {(89, 227): 1899}
CODE = {"A": "a", "B-": "b", "B+": "e", "EC": "e", "e+": "e", "EC+B+": "e", "2B-": "d", "2B+": "d", "p": "p", "2p": "q", "3p": "q",
        "n": "n", "2n": "n", "3n": "n", "4n": "n", "SF": "f"}


def main(db, out):
    c = sqlite3.connect("file:%s?mode=ro" % db, uri=True)
    modes = collections.defaultdict(list)
    for iid, m, rel, inten, notobs in c.execute(
            "select isotope_id, mode, relation, intensity, is_allowed_not_observed from isotopedecaymodes order by id"):
        modes[iid].append((m, rel, inten, notobs))
    rows = collections.defaultdict(list)
    stat = collections.Counter()
    for iid, z, a, mass, ab, rad, hl, unit, year in c.execute(
            "select id, atomic_number, mass_number, mass, abundance, is_radioactive, half_life, half_life_unit, discovery_year "
            "from isotopes order by atomic_number, mass_number"):
        if not year:
            stat["bỏ: chưa quan sát"] += 1
            continue
        year = YEAR.get((z, a), year)
        be = (z * MH + (a - z) * MN - mass) * U
        if (z, a) in FIX:
            t, m0 = FIX[(z, a)]
            lt, code = round(math.log10(t) * 10000), CODE[m0]
        elif ab is not None and not rad:
            lt, code = "", "s"
        else:
            lt = round(math.log10(hl * SEC[unit]) * 10000) if hl else ""
            main_modes = [x for x in modes[iid] if x[0] in CODE and not x[3]]
            main_modes.sort(key=lambda x: -(x[2] if x[2] is not None else -1))
            code = CODE[main_modes[0][0]] if main_modes else "u"
        stat[code] += 1
        rows[z].append("%d,%d,%s,%s,%d" % (a, round(be), lt, code, year))
    n = sum(len(v) for v in rows.values())
    with open(out, "w", encoding="utf-8") as f:
        f.write("/* TỰ SINH bởi tools/gen_nuclides.py – đừng sửa tay.\n"
                " * %d nuclide đã quan sát được. Nguồn: NUBASE2020 (Kondev 2021) & bảng khối lượng IUPAC, qua gói mendeleev (MIT, © Lukasz Mentel).\n"
                " * Mỗi mục: A, tổng năng lượng liên kết (keV), log10(T½/s)×10000, kiểu phân rã chính, năm phát hiện. */\n" % n)
        f.write("window.Chem = window.Chem || {};\nwindow.Chem.NUCLIDES_RAW = {\n")
        f.write(",\n".join('%d:"%s"' % (z, ";".join(rows[z])) for z in sorted(rows)))
        f.write("\n};\n")
    print("nuclide:", n, dict(stat))


main(sys.argv[1], sys.argv[2])
