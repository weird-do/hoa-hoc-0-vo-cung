#!/usr/bin/env python3
"""Sinh kho hợp chất cho app (js/data/compounds/).

Nguồn: gói PyPI `chemicals` (MIT) – gồm định danh lấy từ PubChem, hằng số vật lí
CRC Handbook, Wikidata, CAS Common Chemistry và bảng nhiệt động chuẩn CRC.
Cấu trúc 2D (RDKit CoordGen) và 3D (ETKDG v3 + MMFF94/UFF) được tính tại chỗ.

Cách dùng:
  pip download chemicals==1.5.2 --no-deps -d /tmp/pkg
  python3 -I tools/gen_compounds.py /tmp/pkg/chemicals-1.5.2-py3-none-any.whl js/data/compounds [9000]

Đầu ra:
  index.json      – mảng các mục tìm kiếm [tên, công thức, M, CAS, đồng nghĩa, tên Việt, tên IUPAC]
                    (vị trí trong mảng = mã số; mảng xếp theo độ phổ biến giảm dần)
  d/NNN.json      – chi tiết 100 chất / tệp: tính chất, nhiệt động, an toàn, cấu trúc 2D + 3D
"""
import csv
import io
import json
import math
import os
import re
import sys
import zipfile
from collections import Counter, defaultdict
from multiprocessing import Pool

from rdkit import Chem, RDLogger
from rdkit.Chem import AllChem, Descriptors, rdDepictor, rdMolDescriptors

RDLogger.DisableLog("rdApp.*")
csv.field_size_limit(1 << 24)

HERE = os.path.dirname(os.path.abspath(__file__))
SHARD = 100

# ---------------------------------------------------------------- bảng phụ
EN = {
    "H": 2.20, "He": 5, "Li": 0.98, "Be": 1.57, "B": 2.04, "C": 2.55, "N": 3.04, "O": 3.44, "F": 3.98, "Ne": 5,
    "Na": 0.93, "Mg": 1.31, "Al": 1.61, "Si": 1.90, "P": 2.19, "S": 2.58, "Cl": 3.16, "Ar": 5, "K": 0.82, "Ca": 1.00,
    "Sc": 1.36, "Ti": 1.54, "V": 1.63, "Cr": 1.66, "Mn": 1.55, "Fe": 1.83, "Co": 1.88, "Ni": 1.91, "Cu": 1.90,
    "Zn": 1.65, "Ga": 1.81, "Ge": 2.01, "As": 2.18, "Se": 2.55, "Br": 2.96, "Kr": 3.00, "Rb": 0.82, "Sr": 0.95,
    "Y": 1.22, "Zr": 1.33, "Nb": 1.6, "Mo": 2.16, "Tc": 1.9, "Ru": 2.2, "Rh": 2.28, "Pd": 2.20, "Ag": 1.93,
    "Cd": 1.69, "In": 1.78, "Sn": 1.96, "Sb": 2.05, "Te": 2.1, "I": 2.66, "Xe": 2.60, "Cs": 0.79, "Ba": 0.89,
    "La": 1.10, "Ce": 1.12, "Pr": 1.13, "Nd": 1.14, "Pm": 1.13, "Sm": 1.17, "Eu": 1.2, "Gd": 1.2, "Tb": 1.1,
    "Dy": 1.22, "Ho": 1.23, "Er": 1.24, "Tm": 1.25, "Yb": 1.1, "Lu": 1.27, "Hf": 1.3, "Ta": 1.5, "W": 2.36,
    "Re": 1.9, "Os": 2.2, "Ir": 2.20, "Pt": 2.28, "Au": 2.54, "Hg": 2.00, "Tl": 1.62, "Pb": 2.33, "Bi": 2.02,
    "Po": 2.0, "At": 2.2, "Rn": 2.2, "Fr": 0.7, "Ra": 0.9, "Ac": 1.1, "Th": 1.3, "Pa": 1.5, "U": 1.38,
    "Np": 1.36, "Pu": 1.28, "Am": 1.3, "Cm": 1.3,
}
NONMETAL = set("H He B C N O F Ne Si P S Cl Ar Ge As Se Br Kr Sb Te I Xe At Rn".split())
GROUP13_15 = set("B Al Ga In C Si Ge Sn N P As Sb Bi".split())
ACIDIC_PARTNER = set("O S Se Te F Cl Br I".split())

# Sửa tay các bản ghi nguồn bị sai cấu trúc
SMILES_FIX = {
    "7784-24-9": "O.O.O.O.O.O.O.O.O.O.O.O.[O-]S(=O)(=O)[O-].[O-]S(=O)(=O)[O-].[Al+3].[K+]",
    "1333-74-0": "[H][H]",
    "142-47-2": "[Na+].N[C@@H](CCC(=O)[O-])C(=O)O",
    "1317-61-9": "[O-2].[O-2].[O-2].[O-2].[Fe+2].[Fe+3].[Fe+3]",
}
# Chất quan trọng vắng trong bảng định danh: CAS -> (tên, SMILES)
MANUAL = {
    "75-20-7": ("Calcium carbide", "[C-]#[C-].[Ca+2]"),
    "7704-34-9": ("Sulfur (S8)", "S1SSSSSSS1"),
}
FORMULA_FIX = {"74-90-8": "HCN", "7647-01-0": "HCl", "1317-61-9": "Fe3O4"}
NAME_FIX = {"22083-74-5": "Nicotine", "1333-74-0": "Hydrogen", "7704-34-9": "Sulfur (S8)",
            "142-47-2": "Monosodium glutamate", "25990-60-7": "Xylose", "1490-04-6": "Menthol"}

# ------------------------------------------------- phiên âm tên vô cơ kiểu Việt cũ
EL_VI = {
    "hydrogen": "hiđro", "lithium": "liti", "sodium": "natri", "potassium": "kali", "rubidium": "rubiđi",
    "caesium": "xesi", "cesium": "xesi", "beryllium": "beri", "magnesium": "magie", "calcium": "canxi",
    "strontium": "stronti", "barium": "bari", "aluminium": "nhôm", "aluminum": "nhôm", "gallium": "gali",
    "indium": "inđi", "thallium": "tali", "tin": "thiếc", "lead": "chì", "bismuth": "bitmut", "iron": "sắt",
    "copper": "đồng", "silver": "bạc", "gold": "vàng", "zinc": "kẽm", "mercury": "thuỷ ngân", "nickel": "niken",
    "cobalt": "coban", "manganese": "mangan", "chromium": "crom", "titanium": "titan", "vanadium": "vanađi",
    "platinum": "platin", "palladium": "palađi", "cadmium": "cađimi", "tungsten": "vonfram",
    "molybdenum": "molipđen", "zirconium": "ziriconi", "lanthanum": "lantan", "cerium": "xeri",
    "uranium": "urani", "boron": "bo", "carbon": "cacbon", "silicon": "silic", "nitrogen": "nitơ",
    "phosphorus": "photpho", "oxygen": "oxi", "sulfur": "lưu huỳnh", "selenium": "selen", "fluorine": "flo",
    "chlorine": "clo", "bromine": "brom", "iodine": "iot", "arsenic": "asen", "antimony": "antimon",
    "ammonium": "amoni", "germanium": "gecmani", "tellurium": "telu", "xenon": "xenon", "krypton": "krypton",
}
AN_VI = {
    "chloride": "clorua", "bromide": "bromua", "iodide": "iotua", "fluoride": "florua", "oxide": "oxit",
    "hydroxide": "hiđroxit", "sulfide": "sunfua", "sulfate": "sunfat", "sulfite": "sunfit", "nitrate": "nitrat",
    "nitrite": "nitrit", "carbonate": "cacbonat", "bicarbonate": "hiđrocacbonat", "phosphate": "photphat",
    "phosphite": "photphit", "acetate": "axetat", "permanganate": "pemanganat", "manganate": "manganat",
    "dichromate": "đicromat", "chromate": "cromat", "chlorate": "clorat", "perchlorate": "peclorat",
    "chlorite": "clorit", "hypochlorite": "hipoclorit", "cyanide": "xianua", "thiocyanate": "thioxianat",
    "cyanate": "xianat", "silicate": "silicat", "peroxide": "peoxit", "superoxide": "supeoxit",
    "hydride": "hiđrua", "nitride": "nitrua", "carbide": "cacbua", "oxalate": "oxalat",
    "thiosulfate": "thiosunfat", "bromate": "bromat", "iodate": "iotat", "periodate": "periotat",
    "borate": "borat", "phosphide": "photphua", "selenide": "selenua", "arsenate": "asenat", "azide": "azua",
    "bisulfate": "hiđrosunfat", "bisulfite": "hiđrosunfit", "amide": "amiđua", "formate": "fomat",
    "citrate": "xitrat", "tartrate": "tactrat", "benzoate": "benzoat", "stearate": "stearat",
    "hydrosulfide": "hiđrosunfua", "tetraborate": "tetraborat", "metabisulfite": "metabisunfit",
    "hexafluorosilicate": "hexaflorosilicat", "ferricyanide": "fericyanua", "ferrocyanide": "ferocyanua",
    "molybdate": "molipđat", "tungstate": "vonframat", "vanadate": "vanađat", "titanate": "titanat",
    "aluminate": "aluminat", "stannate": "stannat", "zincate": "zincat",
}
ACID_VI = {
    "sulfuric": "sunfuric", "sulfurous": "sunfurơ", "nitric": "nitric", "nitrous": "nitrơ",
    "hydrochloric": "clohiđric", "hydrofluoric": "flohiđric", "hydrobromic": "bromhiđric",
    "hydroiodic": "iothiđric", "phosphoric": "photphoric", "phosphorous": "photphorơ", "carbonic": "cacbonic",
    "acetic": "axetic", "formic": "fomic", "perchloric": "pecloric", "hypochlorous": "hipoclorơ",
    "chloric": "cloric", "chlorous": "clorơ", "boric": "boric", "hydrocyanic": "xianhiđric",
    "silicic": "silicic", "oxalic": "oxalic", "chromic": "cromic", "permanganic": "pemanganic",
    "iodic": "iotic", "periodic": "periođic", "bromic": "bromic", "selenic": "selenic", "arsenic": "asenic",
    "thiosulfuric": "thiosunfuric", "hydrosulfuric": "sunfuhiđric", "fluoroboric": "floboric",
}
PREF_VI = [("mono", "mono"), ("mon", "mono"), ("di", "đi"), ("tri", "tri"), ("tetra", "tetra"),
           ("tetr", "tetra"), ("penta", "penta"), ("pent", "penta"), ("hexa", "hexa"), ("hex", "hexa"),
           ("hepta", "hepta"), ("hept", "hepta"), ("octa", "octa"), ("oct", "octa"), ("nona", "nona"),
           ("deca", "đeca"), ("dodeca", "đođeca"), ("hemi", "hemi"), ("sesqui", "sesqui"), ("bis", "bis")]
PREF_VI.sort(key=lambda p: -len(p[0]))


def _vi_token(tok):
    m = re.match(r"^([a-z]+)(\([ivx,]+\))?$", tok)
    if not m:
        return None
    root, ox = m.group(1), (m.group(2) or "").upper()
    for table in (EL_VI, AN_VI):
        if root in table:
            return table[root] + ox
    if root.endswith("hydrate"):
        p = root[: -len("hydrate")]
        if p == "":
            return "hiđrat"
        for a, b in PREF_VI:
            if p == a:
                return b + "hiđrat"
        return None
    for a, b in PREF_VI:
        if root.startswith(a):
            rest = root[len(a):]
            for table in (EL_VI, AN_VI):
                if rest in table:
                    return b + table[rest] + ox
            if rest.startswith("hydrogen"):
                r2 = rest[len("hydrogen"):]
                if r2 in AN_VI:
                    return b + "hiđro" + AN_VI[r2] + ox
    if root.startswith("hydrogen") and root[8:] in AN_VI:
        return "hiđro" + AN_VI[root[8:]]
    return None


def vi_translit(name):
    s = name.lower().replace(" (", "(").strip()
    s = re.sub(r"\s+", " ", s)
    if not re.fullmatch(r"[a-z()ivx, ]+", s):
        return None
    toks = s.split(" ")
    if toks[-1] == "acid":
        if len(toks) == 2 and toks[0] in ACID_VI:
            return "axit " + ACID_VI[toks[0]]
        return None
    out = []
    i = 0
    while i < len(toks):
        t = toks[i]
        if t == "hydrogen" and i > 0 and i + 1 < len(toks) and toks[i + 1] in AN_VI:
            out.append("hiđro" + AN_VI[toks[i + 1]])
            i += 2
            continue
        if t in ("dihydrogen",) and i > 0 and i + 1 < len(toks) and toks[i + 1] in AN_VI:
            out.append("đihiđro" + AN_VI[toks[i + 1]])
            i += 2
            continue
        v = _vi_token(t)
        if v is None:
            return None
        out.append(v)
        i += 1
    r = " ".join(out)
    return r if r != s else None


# ---------------------------------------------------------------- đọc dữ liệu
def cas_dash(s):
    s = s.strip()
    if "-" in s:
        return s
    if not s.isdigit() or len(s) < 5:
        return None
    return "%s-%s-%s" % (s[:-3], s[-3:-1], s[-1])


CAS_RE = re.compile(r"^\d{2,7}-\d\d-\d$")


def fnum(x):
    try:
        v = float(x)
        return v if math.isfinite(v) else None
    except (TypeError, ValueError):
        return None


def read_rows(z, name, delim="\t"):
    with z.open(name) as f:
        t = io.TextIOWrapper(f, encoding="utf-8", errors="replace")
        for row in csv.reader(t, delimiter=delim, quoting=csv.QUOTE_NONE):
            yield row


def read_dict(z, name):
    rows = read_rows(z, name)
    head = next(rows)
    for r in rows:
        yield dict(zip(head, r))


BAD_SYN = re.compile(
    r"^(unii|einecs|ec |nsc|dtxsid|dtxcid|chembl|ccris|hsdb|brn|ai3|caswell|epa|fema|ins |schembl|zinc|mfcd|"
    r"bdbm|akos|ncgc|cas-|ksc|ls-|mls|smr|bspbio|spectrum|prestwick|nci|wln|rcra|un ?\d|dsstox|tox21|"
    r"cid|s\d|ab\d|ac-|as-|bbl|stk|cs-|hy-|sw\d|ft-|db\d|d0|c\d|q\d|wln)", re.I)


def good_syn(s):
    if len(s) < 2 or len(s) > 40:
        return False
    if CAS_RE.match(s) or BAD_SYN.match(s):
        return False
    digits = sum(ch.isdigit() for ch in s)
    if digits > 6 or (digits >= 3 and digits * 3 > len(s)):
        return False
    if re.search(r"[\[\]{}]|\bn/a\b|%|=", s):
        return False
    if re.search(r"(^|[\s-])[a-z]{1,5}[ -]?\d+[a-z]*($|[\s)])", s) and not re.match(r"^vitamin", s):
        return False
    return True


def fix_name(s):
    s = s.strip()
    s = re.sub(r"\(([ivx]+)\)", lambda m: "(" + m.group(1).upper() + ")", s)
    s = re.sub(r"\b([Aa])luminum\b", r"\1luminium", s)
    s = re.sub(r"\b([Cc])esium\b", r"\1aesium", s)
    if len(s) > 1 and s[0].islower() and s[1].isalpha():
        s = s[0].upper() + s[1:]
    return s


def load(whl):
    z = zipfile.ZipFile(whl)
    P = "chemicals/"
    ident = {}
    src = defaultdict(set)
    files = [("small", "Identifiers/chemical identifiers pubchem small.tsv"),
             ("large", "Identifiers/chemical identifiers pubchem large.tsv"),
             ("example", "Identifiers/chemical identifiers example user db.tsv"),
             ("inorg", "Identifiers/Inorganic db.tsv")]
    for tag, fn in files:
        for r in read_rows(z, P + fn):
            if len(r) < 9 or not CAS_RE.match(r[1].strip()):
                continue
            cas = r[1].strip()
            src[cas].add(tag)
            if cas in ident:
                # bổ sung đồng nghĩa
                ident[cas]["syn"].extend(x for x in r[9:] if x)
                continue
            ident[cas] = {"cid": int(r[0]) if r[0].lstrip("-").isdigit() and int(r[0]) > 0 else None,
                          "cas": cas, "hill": r[2], "mw": fnum(r[3]), "smi": r[4].strip(),
                          "ik": r[6].strip(), "iupac": r[7].strip(), "common": r[8].strip(),
                          "syn": [x for x in r[9:] if x], "tag": tag}
    crc_org = {}
    for d in read_dict(z, P + "Misc/Physical Constants of Organic Compounds.csv"):
        crc_org[d["CAS"]] = d
    crc_inorg = {}
    for d in read_dict(z, P + "Misc/Physical Constants of Inorganic Compounds.csv"):
        crc_inorg[d["CAS"]] = d
    wiki = {}
    for d in read_dict(z, P + "Misc/wikidata_properties.tsv"):
        c = cas_dash(d["CAS"])
        if c:
            wiki[c] = d
    cc = {}
    for d in read_dict(z, P + "Misc/common_chemistry_data.tsv"):
        c = cas_dash(d["CAS"])
        if c:
            cc[c] = d
    thermo = {}
    for d in read_dict(z, P + "Heat Capacity/CRC Standard Thermodynamic Properties of Chemical Substances.tsv"):
        thermo[d["CAS"]] = d
    for cas, (nm, smi) in MANUAL.items():
        if cas not in ident:
            ident[cas] = {"cid": None, "cas": cas, "hill": "", "mw": None, "smi": smi, "ik": "", "iupac": "",
                          "common": nm.lower(), "syn": [], "tag": "manual"}
    return ident, src, crc_org, crc_inorg, wiki, cc, thermo


# ---------------------------------------------------------------- công thức
def frag_formula(atoms, charge):
    """atoms: list of (symbol, [neighbor symbols])."""
    cnt = Counter(a for a, _ in atoms)
    els = list(cnt)
    if set(els) == {"O", "H"} and cnt["O"] == 1 and cnt["H"] == 1:
        return "OH"
    hs = [nb for a, nb in atoms if a == "H"]
    acidic = bool(hs) and all(nb and nb[0] in ACIDIC_PARTNER for nb in hs)
    others = [e for e in els if e != "H"]
    if "H" in cnt and len(others) == 1 and others[0] in GROUP13_15:
        order = [others[0], "H"]
    else:
        order = sorted(els, key=lambda e: (EN.get(e, 2.5), e))
        if "H" in cnt:
            order.remove("H")
            if acidic or (len(others) == 1 and others[0] not in GROUP13_15 and EN.get(others[0], 2) >= 2.2):
                order.insert(0, "H")
            else:
                # đặt H ngay sau nguyên tố kém âm điện nhất (vd NH2OH ≈ NH3O)
                pos = 0
                for k, e in enumerate(order):
                    if EN.get(e, 2.5) < 2.2:
                        pos = k + 1
                order.insert(pos if pos else 1, "H")
    return "".join(e + (str(cnt[e]) if cnt[e] > 1 else "") for e in order)


def is_organic(mol):
    for a in mol.GetAtoms():
        if a.GetSymbol() != "C":
            continue
        if a.GetTotalNumHs() > 0:
            return True
        for b in a.GetBonds():
            o = b.GetOtherAtom(a).GetSymbol()
            if o == "N" and b.GetBondType() != Chem.BondType.TRIPLE:
                return True
    return False


def conventional_formula(mol):
    molH = Chem.AddHs(mol)
    frags = Chem.GetMolFrags(molH, asMols=False)
    groups = {}
    order = []
    for fr in frags:
        atoms = []
        charge = 0
        for i in fr:
            a = molH.GetAtomWithIdx(i)
            charge += a.GetFormalCharge()
            atoms.append((a.GetSymbol(), [n.GetSymbol() for n in a.GetNeighbors()]))
        f = frag_formula(atoms, charge)
        key = (f, charge)
        if key not in groups:
            groups[key] = 0
            order.append(key)
        groups[key] += 1
    cats = [k for k in order if k[1] > 0]
    ans = [k for k in order if k[1] < 0]
    neu = [k for k in order if k[1] == 0]
    water = [k for k in neu if k[0] == "H2O"]
    neu = [k for k in neu if k[0] != "H2O"]

    def first_en(f):
        m = re.match(r"[A-Z][a-z]?", f)
        return EN.get(m.group(0), 2.5) if m else 2.5

    def poly(f):
        return len(re.findall(r"[A-Z]", f)) > 1 or bool(re.search(r"[A-Z][a-z]?\d", f))

    def part(k):
        f, n = k[0], groups[k]
        if n == 1:
            return f
        return ("(%s)%d" % (f, n)) if poly(f) else "%s%d" % (f, n)

    if not cats and not ans:
        if len(neu) == 1 and groups[neu[0]] == 1:
            main = neu[0][0]
        elif not neu:
            main = ""
        else:
            main = "·".join((str(groups[k]) if groups[k] > 1 else "") + k[0] for k in neu)
    else:
        cats.sort(key=lambda k: (k[1], first_en(k[0])))
        ans.sort(key=lambda k: (first_en(k[0]), -k[1]))
        main = "".join(part(k) for k in cats) + "".join(part(k) for k in ans)
        if neu:
            main += "".join("·" + (str(groups[k]) if groups[k] > 1 else "") + k[0] for k in neu)
    if water:
        n = groups[water[0]]
        main = (main + "·" if main else "") + ("%dH2O" % n if n > 1 else "H2O")
    return main


# ---------------------------------------------------------------- cấu trúc
def _fib(n):
    pts = []
    for i in range(n):
        y = 1 - 2 * (i + 0.5) / n
        r = math.sqrt(max(0, 1 - y * y))
        t = math.pi * (3 - math.sqrt(5)) * i
        pts.append((math.cos(t) * r, y, math.sin(t) * r))
    return pts


def embed3d(molH):
    mapping = []
    frags = Chem.GetMolFrags(molH, asMols=True, sanitizeFrags=True, fragsMolAtomMapping=mapping)
    placed = []  # (coords list, idx tuple, radius)
    for f, idx in zip(frags, mapping):
        n = f.GetNumAtoms()
        if n == 1:
            xyz = [(0.0, 0.0, 0.0)]
        else:
            ps = AllChem.ETKDGv3()
            ps.randomSeed = 20251220
            if hasattr(ps, "timeout"):
                ps.timeout = 20
            cid = AllChem.EmbedMolecule(f, ps)
            if cid < 0:
                ps.useRandomCoords = True
                cid = AllChem.EmbedMolecule(f, ps)
            if cid < 0:
                return None
            try:
                if AllChem.MMFFHasAllMoleculeParams(f):
                    AllChem.MMFFOptimizeMolecule(f, maxIters=800)
                elif AllChem.UFFHasAllMoleculeParams(f):
                    AllChem.UFFOptimizeMolecule(f, maxIters=800)
            except Exception:
                pass
            conf = f.GetConformer()
            xyz = [tuple(conf.GetAtomPosition(i)) for i in range(n)]
            cx = sum(p[0] for p in xyz) / n
            cy = sum(p[1] for p in xyz) / n
            cz = sum(p[2] for p in xyz) / n
            xyz = [(p[0] - cx, p[1] - cy, p[2] - cz) for p in xyz]
        rad = max(math.sqrt(p[0] ** 2 + p[1] ** 2 + p[2] ** 2) for p in xyz) + 1.0
        placed.append([xyz, idx, rad])
    placed.sort(key=lambda p: -len(p[1]))
    centers = [(0.0, 0.0, 0.0)]
    dirs = _fib(max(1, len(placed) - 1))
    for k in range(1, len(placed)):
        d = dirs[k - 1]
        dist = placed[0][2] + placed[k][2] + 0.4
        while True:
            c = (d[0] * dist, d[1] * dist, d[2] * dist)
            ok = all(math.dist(c, centers[j]) >= placed[j][2] + placed[k][2] + 0.3 for j in range(k))
            if ok:
                break
            dist += 0.4
        centers.append(c)
    out = [None] * molH.GetNumAtoms()
    for (xyz, idx, _), c in zip(placed, centers):
        for p, i in zip(xyz, idx):
            out[i] = (p[0] + c[0], p[1] + c[1], p[2] + c[2])
    return out


def layout2d(p2, frags, med):
    """Xếp các mảnh (ion, phân tử nước kết tinh…) thành hàng, cách nhau rõ ràng."""
    if len(frags) <= 1:
        return p2
    boxes = []
    for fr in frags:
        xs = [p2[i][0] for i in fr]
        ys = [p2[i][1] for i in fr]
        boxes.append((fr, min(xs), max(xs), min(ys), max(ys)))
    boxes.sort(key=lambda b: -len(b[0]))
    gap = 1.4 * med
    maxw = max(boxes[0][2] - boxes[0][1], 4.5 * med)
    out = list(p2)
    x = y = rowh = 0.0
    for k, (fr, x0, x1, y0, y1) in enumerate(boxes):
        w, hgt = x1 - x0, y1 - y0
        if k and x > 0 and x + w > maxw + 1e-6:
            x, y, rowh = 0.0, y - rowh - gap, 0.0
        for i in fr:
            out[i] = (p2[i][0] - x0 + x, p2[i][1] - y1 + y)
        x += w + gap
        rowh = max(rowh, hgt)
    return out


def build(job):
    cas, smi = job
    try:
        mol = Chem.MolFromSmiles(smi)
        if mol is None:
            return cas, None
        res = {"organic": is_organic(mol)}
        res["formula_rd"] = rdMolDescriptors.CalcMolFormula(mol)
        res["conv"] = None if res["organic"] else conventional_formula(mol)
        res["charge"] = Chem.GetFormalCharge(mol)
        res["mw"] = Descriptors.MolWt(mol)
        n2 = mol.GetNumAtoms()
        rdDepictor.SetPreferCoordGen(True)
        rdDepictor.Compute2DCoords(mol)
        c2 = mol.GetConformer()
        p2 = [(c2.GetAtomPosition(i).x, c2.GetAtomPosition(i).y) for i in range(n2)]
        p2 = [(x if math.isfinite(x) else 0.0, y if math.isfinite(y) else 0.0) for x, y in p2]
        bl = sorted(math.dist(p2[b.GetBeginAtomIdx()], p2[b.GetEndAtomIdx()]) for b in mol.GetBonds())
        med = bl[len(bl) // 2] if bl else 1.5
        med = med or 1.5
        p2 = layout2d(p2, Chem.GetMolFrags(mol), med)
        sc = 50.0 / med
        cx = (max(p[0] for p in p2) + min(p[0] for p in p2)) / 2
        cy = (max(p[1] for p in p2) + min(p[1] for p in p2)) / 2
        res["c2"] = [v for p in p2 for v in (round((p[0] - cx) * sc), round((p[1] - cy) * sc))]
        molH = Chem.AddHs(mol)
        res["z"] = [a.GetAtomicNum() for a in molH.GetAtoms()]
        res["q"] = [[a.GetIdx(), a.GetFormalCharge()] for a in molH.GetAtoms() if a.GetFormalCharge()]
        mk = Chem.Mol(molH)
        try:
            Chem.Kekulize(mk, clearAromaticFlags=True)
            kek = True
        except Exception:
            kek = False
        bonds = []
        for b in mk.GetBonds():
            t = b.GetBondType()
            o = {Chem.BondType.SINGLE: 1, Chem.BondType.DOUBLE: 2, Chem.BondType.TRIPLE: 3}.get(t)
            if o is None:
                o = 4 if t == Chem.BondType.AROMATIC else 1
            bonds += [b.GetBeginAtomIdx(), b.GetEndAtomIdx(), o]
        res["b"] = bonds
        res["kek"] = kek
        heavy = sum(1 for a in mol.GetAtoms() if a.GetAtomicNum() > 1)
        res["c3"] = None
        if heavy <= 90:
            xyz = embed3d(molH)
            if xyz:
                res["c3"] = [round(v * 100) for p in xyz for v in p]
        return cas, res
    except Exception as e:  # noqa
        return cas, {"error": str(e)}


# ---------------------------------------------------------------- chính
def counts_of(formula):
    c = Counter()
    for el, n in re.findall(r"([A-Z][a-z]?)(\d*)", formula):
        c[el] += int(n) if n else 1
    return c


def main():
    whl, outdir = sys.argv[1], sys.argv[2]
    N = int(sys.argv[3]) if len(sys.argv) > 3 else 9000
    ident, src, crc_org, crc_inorg, wiki, cc, thermo = load(whl)
    print("identifiers", len(ident), "crc_org", len(crc_org), "crc_inorg", len(crc_inorg),
          "wiki", len(wiki), "cc", len(cc), "thermo", len(thermo))

    vi = {}
    with open(os.path.join(HERE, "compounds_vi.tsv"), encoding="utf-8") as f:
        for line in f:
            if line.startswith("#") or not line.strip():
                continue
            cas, check, names = line.rstrip("\n").split("\t")
            vi[cas] = (check.lower(), [x.strip() for x in names.split(";") if x.strip()])

    pool_cas = set(crc_org) | set(crc_inorg) | set(thermo) | {c for c, s in src.items() if s & {"small", "inorg", "example"}}
    pool_cas |= set(vi)
    cands = []
    skipped = Counter()
    for cas in pool_cas:
        r = ident.get(cas)
        if not r:
            skipped["no-ident"] += 1
            continue
        smi = SMILES_FIX.get(cas, r["smi"])
        if not smi or "*" in smi:
            skipped["no-smiles"] += 1
            continue
        if re.search(r"\[\d+[A-Z]", smi):
            skipped["isotope"] += 1
            continue
        mw = r["mw"] or 0
        if mw > 1000 and cas not in vi:
            skipped["mw>1000"] += 1
            continue
        frs = smi.split(".")
        # bản ghi "liệt kê thành phần" (nguyên tử kim loại trung hoà rời rạc) → cấu trúc không đáng tin
        if len(frs) > 1 and any(re.fullmatch(r"\[[A-Z][a-z]?\]", x) and x[1:-1] not in NONMETAL for x in frs):
            skipped["component-list"] += 1
            continue
        s = 0.0
        tags = src.get(cas, set())
        s += 100 if "small" in tags else 0
        s += 30 if "inorg" in tags else 0
        s += 60 if cas in thermo else 0
        s += 40 if cas in crc_inorg else 0
        s += 15 if cas in crc_org else 0
        s += 40 if cas in wiki else 0
        w = wiki.get(cas, {})
        s += 4 * sum(1 for k in ("Tm", "Tb", "Hf", "S0", "LFL", "T_flash", "logP", "Hvap") if fnum(w.get(k)) is not None)
        s += 6 * math.log1p(len(r["syn"]))
        nm = (crc_org.get(cas) or {}).get("Name") or r["common"] or ""
        if len(nm) > 40:
            s -= 20
        if ", " in nm:
            s -= 15
        if mw > 500:
            s -= 30
        if mw > 800:
            s -= 60
        if cas in vi:
            s += 1000
        cands.append((s, cas, smi))
    print("candidates", len(cands), dict(skipped))
    cands.sort(key=lambda t: (-t[0], t[1]))

    # dựng cấu trúc (nhiều hơn N một chút để bù bản ghi lỗi)
    take = cands[: int(N * 1.08)]
    jobs = [(cas, smi) for _, cas, smi in take]
    built = {}
    with Pool(max(1, os.cpu_count() or 1)) as pool:
        for k, (cas, res) in enumerate(pool.imap_unordered(build, jobs, chunksize=8)):
            built[cas] = res
            if k % 500 == 0:
                print("  built", k, "/", len(jobs), flush=True)

    entries = []
    bad = Counter()
    for s, cas, smi in take:
        res = built.get(cas)
        r = ident[cas]
        if not res or "error" in res:
            bad["rdkit"] += 1
            continue
        if res["charge"] != 0:
            bad["charged"] += 1
            continue
        rc = counts_of(res["formula_rd"].replace("+", "").replace("-", ""))
        tc = counts_of(r["hill"])
        if cas not in SMILES_FIX and cas not in MANUAL and rc != tc:
            bad["formula-mismatch"] += 1
            continue
        entries.append((cas, r, res))
        if len(entries) >= N:
            break
    print("kept", len(entries), dict(bad))

    os.makedirs(os.path.join(outdir, "d"), exist_ok=True)
    for fn in os.listdir(os.path.join(outdir, "d")):
        os.remove(os.path.join(outdir, "d", fn))
    index = []
    shards = defaultdict(dict)
    vi_miss = []
    no3d = 0
    for i, (cas, r, res) in enumerate(entries):
        co, ci, w, ccd, th = crc_org.get(cas), crc_inorg.get(cas), wiki.get(cas, {}), cc.get(cas, {}), thermo.get(cas)
        crcname = (ci or {}).get("Chemical") or (co or {}).get("Name") or ""
        common = r["common"] if r["common"] and ";" not in r["common"] else ""
        if crcname and re.search(r"\d", crcname) and len(crcname) > 18 and common and \
                not re.search(r"[\d,;()\[\]]", common) and len(common) <= 25:
            name = fix_name(common)
            r["syn"].insert(0, crcname)
        else:
            name = fix_name(crcname or common or r["iupac"])
        name = NAME_FIX.get(cas, name)
        iupac = r["iupac"] if r["iupac"] and ";" not in r["iupac"] else ""
        if iupac.lower() == name.lower():
            iupac = ""
        seen = {name.lower(), iupac.lower()}
        syn = []
        for x in [r["common"]] + r["syn"]:
            xl = x.strip().lower()
            if xl in seen or not good_syn(xl) or len(xl) > 32:
                continue
            seen.add(xl)
            syn.append(xl)
            if len(syn) >= (5 if i < 1500 else 3):
                break
        vnames = []
        if cas in vi:
            check, vn = vi[cas]
            hay = " | ".join([name, iupac, r["common"]] + r["syn"]).lower()
            if check not in hay:
                vi_miss.append((cas, check, name))
            vnames += vn
        tv = vi_translit(name)
        if tv and tv not in vnames:
            vnames.append(tv)
        formula = FORMULA_FIX.get(cas) or res["conv"] or res["formula_rd"]
        mw = r["mw"] or res["mw"]
        trusted = cas in SMILES_FIX or cas in MANUAL
        mw = res["mw"] if trusted or not mw else mw
        index.append([name, formula, round(mw, 2), cas, "|".join(syn), "|".join(vnames), iupac if len(iupac) <= 48 else ""])

        # tính chất
        p = {}
        def put(key, val, nd=2):
            if val is not None:
                p[key] = round(val, nd)
        tm = fnum((co or ci or {}).get("Tm")) or fnum(w.get("Tm")) or fnum(ccd.get("Tm"))
        tb = fnum((co or ci or {}).get("Tb")) or fnum(w.get("Tb")) or fnum(ccd.get("Tb"))
        if tm and 0 < tm < 6000:
            put("tm", tm)
        if tb and 0 < tb < 7000:
            put("tb", tb)
        rho = fnum((co or ci or {}).get("rho"))
        if rho and rho > 0:
            put("rho", rho, 3)
        put("ri", fnum((co or {}).get("RI")) or fnum(w.get("RI")), 4)
        put("logp", fnum(w.get("logP")), 2)
        hf, hv = fnum(w.get("Hfus")), fnum(w.get("Hvap"))
        if hf:
            put("hfus", hf / 1000, 2)
        if hv:
            put("hvap", hv / 1000, 2)
        t = {}
        if th:
            for ph, ks in (("s", ("Hfs", "Gfs", "S0s", "Cps")), ("l", ("Hfl", "Gfl", "S0l", "Cpl")),
                           ("g", ("Hfg", "Gfg", "S0g", "Cpg"))):
                vals = [fnum(th.get(k)) for k in ks]
                if any(v is not None for v in vals):
                    t[ph] = [None if vals[0] is None else round(vals[0] / 1000, 2),
                             None if vals[1] is None else round(vals[1] / 1000, 2),
                             None if vals[2] is None else round(vals[2], 2),
                             None if vals[3] is None else round(vals[3], 2)]
        elif fnum(w.get("Hf")) is not None or fnum(w.get("S0")) is not None:
            hfw, s0w = fnum(w.get("Hf")), fnum(w.get("S0"))
            t["w"] = [None if hfw is None else round(hfw / 1000, 2), None, s0w and round(s0w, 2), None]
        x = {}
        fp, ai, lfl, ufl = fnum(w.get("T_flash")), fnum(w.get("T_autoignition")), fnum(w.get("LFL")), fnum(w.get("UFL"))
        if fp:
            x["fp"] = round(fp, 1)
        if ai:
            x["ai"] = round(ai, 1)
        if lfl:
            x["lfl"] = round(lfl * 100, 2)
        if ufl:
            x["ufl"] = round(ufl * 100, 2)
        rec = {"cas": cas, "n": name, "f": formula, "hill": res["formula_rd"], "m": round(mw, 3),
               "s": r["smi"] if cas not in SMILES_FIX else SMILES_FIX[cas], "ik": r["ik"], "o": 1 if res["organic"] else 0}
        if r["cid"]:
            rec["cid"] = r["cid"]
        if iupac:
            rec["iu"] = iupac
        if syn:
            rec["syn"] = syn
        if vnames:
            rec["vi"] = vnames
        if p:
            rec["p"] = p
        if t:
            rec["t"] = t
        if x:
            rec["x"] = x
        rec["z"] = res["z"]
        if res["q"]:
            rec["q"] = res["q"]
        rec["b"] = res["b"]
        rec["c2"] = res["c2"]
        if res["c3"]:
            rec["c3"] = res["c3"]
        else:
            no3d += 1
        shards[i // SHARD][i] = rec
    with open(os.path.join(outdir, "index.json"), "w", encoding="utf-8") as f:
        json.dump({"v": 1, "shard": SHARD, "n": len(index), "items": index}, f, ensure_ascii=False, separators=(",", ":"))
    total = 0
    for k, d in shards.items():
        fn = os.path.join(outdir, "d", "%03d.json" % k)
        with open(fn, "w", encoding="utf-8") as f:
            json.dump(d, f, ensure_ascii=False, separators=(",", ":"))
        total += os.path.getsize(fn)
    print("index bytes", os.path.getsize(os.path.join(outdir, "index.json")), "detail bytes", total,
          "shards", len(shards), "no3d", no3d)
    print("with VI names", sum(1 for e in index if e[5]), "VI mismatches:")
    for m in vi_miss:
        print("  ", m)
    missing_vi = [c for c in vi if c not in {e[3] for e in index}]
    print("curated VI not in DB:", missing_vi)


if __name__ == "__main__":
    main()
