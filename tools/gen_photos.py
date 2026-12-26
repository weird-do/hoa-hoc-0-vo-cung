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
    # lớp 1B
    "bullet": (520, None, "NASA / CXC / M. Weiss"), "lens": (480, None, "NASA, ESA, N. Benitez và cộng sự (nhóm ACS)"), "horseshoe": (440, (.24, .1, .74, .86), "ESA/Hubble & NASA, Bulwersator"), "cmb": (640, None, "NASA / nhóm WMAP"),
    "m87": (400, (.12, .12, .88, .88), "Event Horizon Telescope"), "bohrein": (380, (0, .1, 1, .82), "Paul Ehrenfest"), "solvay": (760, None, "Benjamin Couprie"), "g2ring": (640, None, None), "ligo": (640, None, None), "lux": (520, None, "Gigaparsec"),
    "wilczek": (320, (.36, 0, .92, 1), "École polytechnique"), "witten": (320, None, None), "calabi": (340, (.08, .1, .92, .94), None), "weinberg": (320, None, None), "wheeler": (320, None, None), "thooft": (320, None, None), "penrose": (320, (.2, .05, .8, .53), None),
    "hawking": (320, (0, 0, 1, .6), None), "sakharov": (320, None, "RIA Novosti, Vladimir Fedorenko"), "kelvin": (300, None, "Messrs. Dickinson, London"), "smoke": (360, None, None), "mm87": (520, None, "A. A. Michelson & E. W. Morley"),
    "cdf": (560, None, "Bodhitha"), "ams": (560, None, None), "dom": (360, None, None), "einstein": (320, (.12, .03, 1, .84), "Ferdinand Schmutzer, phục chế: Adam Cuerden"), "casimir": (300, None, "Anefo"),
    # lớp 2
    "hofst": (280, None, "Quỹ Nobel"), "massspec": (560, None, None), "yukawa": (280, None, "Quỹ Nobel"), "goepp": (280, None, "Quỹ Nobel"), "mri": (480, (.08, 0, 1, 1), "KasugaHuang"), "mossb": (280, None, "Quỹ Nobel"), "hoylep": (320, None, "NRAO/AUI/NSF, Woodruff T. Sullivan III"),
    "becq": (320, (.02, .06, .98, .75), "Paul Nadar, phục chế: Adam Cuerden"), "becqplate": (420, None, "Henri Becquerel"), "curies": (420, None, "không rõ tác giả"), "irene": (320, (0, 0, 1, .82), None), "uranin": (360, None, "Robert M. Lavinsky"), "paulip": (280, None, "Quỹ Nobel"),
    "cockwalt": (340, None, "Geni"), "fermip": (320, None, "Bộ Năng lượng Mỹ"), "hahnmeit": (560, (.28, 0, 1, 1), "không rõ tác giả"), "fisapp": (560, None, "J Brew"), "pellet": (440, None, "NRC (Mỹ)"), "cheren": (400, (0, .36, 1, .98), "NRC (Mỹ)"), "cattenom": (560, None, None),
    "nif": (520, None, "Lawrence Livermore National Laboratory"), "jet": (560, None, None), "w7x": (520, None, None), "iter": (560, None, None), "kepler": (440, None, "NASA / ESA / JHU, R. Sankrit & W. Blair"), "casa": (440, None, "O. Krause và cộng sự, NASA/JPL-Caltech"),
    "seaborg": (320, None, "Uỷ ban Năng lượng Nguyên tử Mỹ"), "oganes": (320, None, None), "geigerc": (480, None, "L. Chang"), "cloudch": (520, (.12, .2, .88, .78), "Bionerd"), "tcgen": (340, None, "Brookhaven National Laboratory"), "pupel": (420, None, "Bộ Năng lượng Mỹ"),
    "voyager": (480, (.08, .08, 1, .95), None), "smokedet": (480, None, None), "crab": (480, None, "NASA, ESA, J. Hester & A. Loll"),
    # lớp 3
    "au100": (440, None, None), "bohrp": (440, None, "AB Lagrelius & Westphal"), "flna": (360, (0, 0, 1, 0.62), "không rõ tác giả"), "flcu": (360, (0, 0, 1, 0.62), "Herge"), "flli": (360, (0, 0, 1, 0.62), "không rõ tác giả"), "flk": (360, (0, 0, 1, 0.62), "không rõ tác giả"),
    "hetube": (360, None, "Pslawinski"), "netube": (360, None, "Pslawinski"), "artube": (360, None, "Pslawinski"), "xetube": (360, None, "Pslawinski"), "fraun": (680, None, "MaureenV, Phrood, Saperaud, Cepheiden"), "mendel": (440, (0.0, 0.12, 1, 0.95), "không rõ tác giả"),
    "mendeltab": (440, None, "Den fjättrade ankan"), "moseley": (320, None, "không rõ tác giả"), "gold": (440, None, "Alchemist-hp"), "mercury": (440, None, None), "lith": (360, None, "Tomihahndorf"), "sodium": (360, None, "Dnn87"),
    "potas": (360, None, "Dnn87"), "cesium": (360, None, "Dnn87"), "chlor": (360, None, None), "brom": (360, None, "Alchemist-hp"), "iodine": (360, None, None), "copper": (360, None, "Jonathan Zander, Materialscientist"),
    "silver": (360, None, "Alchemist-hp"), "platin": (360, None, None), "gallium": (440, None, "foobar"), "sulfur": (440, None, None), "bec": (480, None, None),
    # lớp 4
    "strider": (440, None, None), "wdrop": (440, None, "José Manuel Suárez"), "gecko": (480, None, None), "pasteur": (440, None, None), "snow": (360, None, None), "halite": (360, None, None),
    "quartz": (360, None, "JJ Harrison"), "pyrite": (360, None, "JJ Harrison"), "naica": (480, None, None), "diamond": (440, None, "USGS (Mỹ)"), "wafer": (480, None, None), "meissner": (480, None, None),
    "nemat": (480, None, None), "quasi": (440, None, "Ames Lab, Bộ Năng lượng Mỹ"), "shecht": (440, None, "Technion"), "aerogel": (480, None, "JovanCormac (bản sửa)"), "xrd": (480, None, None), "pauling": (320, None, "Quỹ Nobel"),
    # lớp 5
    "dryice": (480, None, "Richard Wheeler (Zephyris)"), "plasma": (480, None, None), "milk": (320, None, None), "lavois": (480, (0, 0.22, 1, 1), None), "cuso4": (440, None, None), "kmno4": (440, None, None),
    "bunsen": (440, None, None), "therm": (440, None, "Nikthestunned"), "gibbsp": (320, None, "không rõ tác giả"), "arrhen": (320, None, "Meisenbach Riffarth & Co"), "haber": (320, None, "Quỹ Nobel"), "phpaper": (480, (0, 0.02, 1, 0.66), None),
    "volta": (320, None, None), "rust": (480, None, None), "glow": (440, None, "everyone's idle (Flickr)"), "fworks": (440, None, None), "hydrate": (440, None, "Hải quân Mỹ (ONR)"), "hinden": (440, None, None),
    # lớp 6
    "prism": (360, None, "Jim Peaco, National Park Service"), "smoker": (360, None, "P. Rona / NOAA"), "tardi": (360, None, "E. Schokraie và cộng sự (2012)"), "franklin": (360, None, None), "watson": (360, None, "Steve Jurvetson"), "crick": (360, None, "Marc Lieberman"),
    "dnaem": (440, None, "không rõ tác giả"), "karyo": (440, None, "NHGRI (Mỹ)"), "ecoli": (360, None, None), "cellfl": (360, None, "không rõ tác giả"), "hela": (360, None, "TenOfAllTrades"), "mito": (440, None, None),
    "chlorop": (440, None, "Kristian Peters"), "mendelg": (320, None, "không rõ tác giả"), "darwin": (440, None, None), "archae": (440, None, "H. Raab"), "stroma": (360, None, None), "dickin": (360, None, "Verisimilus"),
    "trilo": (440, None, "Moussa Direct Ltd."), "lucy": (360, None, "120 (Wikimedia Commons)"), "phage": (480, None, "Graham Beards"), "penic": (440, None, "Science Museum London"), "purk": (480, None, "Santiago Ramón y Cajal (1899)"), "stoma": (320, None, None),
    "reef": (480, None, "Richard Ling"),
    # lớp 7
    "moonf": (480, None, None), "peridot": (320, None, "Vsmith"), "saf": (440, None, None), "everest": (440, None, "Luca Galuzzi"), "wegener": (320, None, "không rõ tác giả"), "lava": (360, None, "USGS, Đài quan sát Núi lửa Hawaii"),
    "volcano": (360, None, "G. E. Ulrich, USGS"), "crater": (360, None, "D. Roddy, USGS"), "causeway": (440, None, "code poet (Flickr)"), "stalac": (440, None, None), "bif": (480, None, "Graeme Churchard"), "aurora": (480, None, "Joshua Strang, Không quân Mỹ"),
    "airlimb": (480, None, None), "ozone": (320, None, "NASA"), "isabel": (440, None, "NASA, Mike Trenchard"), "thunder": (440, None, "NASA, phi hành đoàn Expedition 40"), "lightng": (480, None, "Mircea Madau"), "icecore": (440, None, "không rõ tác giả"),
    "mauna": (440, None, None), "iceberg": (440, None, None), "deadsea": (440, None, None), "antarc": (440, None, None),
    # lớp 8
    "bluedot": (480, (.44, .37, 1, .75), "NASA / JPL, Voyager 1"), "leavitt": (320, None, "không rõ tác giả"), "mercur": (360, None, "NASA / JHUAPL / Carnegie"), "venus": (360, None, "NASA hoặc Ricardo Nunes"), "mars": (360, None, "ESA & MPS, nhóm OSIRIS"), "jupiter": (440, None, "NASA, ESA, A. Simon"),
    "saturn": (440, None, "NASA / JPL / Space Science Institute"), "uranus": (440, None, None), "neptun": (440, None, None), "europa": (360, None, None), "encel": (360, None, None), "titanm": (360, None, None),
    "pluto": (360, None, "NASA / JHUAPL / SwRI"), "comet": (360, None, "ESA / Rosetta / NAVCAM"), "bennu": (360, None, None), "murch": (320, None, "Basilicofresco"), "eclipse": (480, None, None), "payne": (440, None, "Viện Smithsonian"),
    "sirius": (440, None, "NASA, ESA, H. Bond, M. Barstow"), "pillars": (440, None, "NASA, ESA, nhóm Hubble Heritage"), "orion": (440, None, "NASA, ESA, M. Robberto"), "hltau": (480, None, None), "ringneb": (440, None, "NASA, nhóm Hubble Heritage"), "sn94d": (440, None, "NASA / ESA, High-Z Supernova Search Team"),
    "sgra": (480, None, "EHT Collaboration"), "milky": (680, None, None), "m51": (360, None, "NASA, ESA"), "androm": (360, None, None), "antenn": (360, None, "NASA, ESA, nhóm Hubble Heritage"), "lss": (680, None, "IPAC / Caltech, Thomas Jarrett"),
    "hubblep": (440, (0, 0, 1, .7), None), "lemaitre": (440, None, "không rõ tác giả"), "horn": (480, None, None), "webb": (480, None, "NASA, ESA, CSA, STScI"), "alh": (320, None, None), "boot": (320, None, None),
}
PAD = {"lucy": (0, 0, 0), "karyo": (255, 255, 255)}  # đệm nền thành hình vuông để ô vuông trong bài không cắt mất phần nào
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
        if k in PAD: q = max(im.size); b = Image.new("RGB", (q, q), PAD[k]); b.paste(im, ((q - im.width) // 2, (q - im.height) // 2)); im = b
        if im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        p = os.path.join(out, k + ".webp"); im.save(p, "WEBP", quality=95 if k == "bluedot" else 72, method=6); total += os.path.getsize(p)
        rows.append((k, {"w": im.width, "h": im.height, "t": m["title"][5:], "a": who or m["artist"], "l": m["lic"], "u": m["licurl"].replace("http://", "https://")}))
    with open(os.path.join(ROOT, "js", "data", "photos.js"), "w", encoding="utf-8") as f:
        f.write("/* Ảnh thật trong bài học: tệp img/p/<mã>.webp. Sinh bằng tools/gen_photos.py – đừng sửa tay.\n * t: tên tệp trên Wikimedia Commons, a: tác giả, l: giấy phép, u: địa chỉ giấy phép. Ảnh đã được cắt/thu nhỏ. */\nwindow.Chem = window.Chem || {};\nwindow.Chem.PHOTOS = {\n")
        f.write(",\n".join('  "%s": %s' % (k, json.dumps(v, ensure_ascii=False)) for k, v in rows) + "\n};\n")
    p = os.path.join(ROOT, "sw.js"); s = open(p, encoding="utf-8").read()
    s = re.sub(r"var PHOTOS = \[.*?\];", "var PHOTOS = [" + ", ".join('"%s"' % k for k, _ in rows) + "];", s, flags=re.S)
    open(p, "w", encoding="utf-8").write(s)
    print("%d ảnh, %.0f KB" % (len(rows), total / 1024))


main()
