#!/usr/bin/env python3
"""Build js/data/globe.json, the drawing data of the globe on the home page.

Usage: python3 -I tools/gen_globe.py <countries-50m.json from world-atlas@2> <folder of unzipped Natural Earth 50m layers>
Needs pyshp, shapely and pycountry. Natural Earth is in the public domain. Ice sheets, forests and lights are illustrative.
"""
import collections, json, math, os, random, sys, warnings
import pycountry, shapefile
from shapely import affinity
from shapely.geometry import Point, Polygon, shape
from shapely.ops import unary_union
from shapely.prepared import prep

warnings.filterwarnings("ignore")
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPO, NE = sys.argv[1], sys.argv[2]
LEVELS = (.32, .1, .035)
MIN_AREA = (.9, .06, .004)
rnd = random.Random(7)


def layer(name):
    r = shapefile.Reader(f"{NE}/{name}/{name}.shp", encoding="utf8")
    keys = [f[0].lower() for f in r.fields[1:]]
    return [(dict(zip(keys, s.record)), shape(s.shape.__geo_interface__)) for s in r.iterShapeRecords()]


def polys(g):
    return [p for p in (g.geoms if hasattr(g, "geoms") else [g]) if p.geom_type == "Polygon" and not p.is_empty]


def clean(g):
    return g if g.is_valid else g.buffer(0)


def load_countries():
    t = json.load(open(TOPO))
    (kx, ky), (tx, ty) = t["transform"]["scale"], t["transform"]["translate"]
    arcs = []
    for a in t["arcs"]:
        x = y = 0
        out = []
        for dx, dy in a:
            x += dx; y += dy
            out.append((round(x * kx + tx, 5), round(y * ky + ty, 5)))
        arcs.append(out)

    def ring(ids):
        out = []
        for i in ids:
            a = arcs[i] if i >= 0 else arcs[~i][::-1]
            out += a[1:] if out else a
        return out
    named = {"Somaliland": "XS", "Kosovo": "XK", "N. Cyprus": "XC", "Indian Ocean Ter.": "XI", "Siachen Glacier": "XG"}
    out = {}
    for g in t["objects"]["countries"]["geometries"]:
        c = pycountry.countries.get(numeric=g["id"]) if g.get("id") else None
        code = c.alpha_2 if c else named.get(g["properties"]["name"], "X" + str(len(out)))
        parts = g["arcs"] if g["type"] == "MultiPolygon" else [g["arcs"]]
        out.setdefault(code, []).extend([ring(r)[::-1] for r in p] for p in parts)
    crimea = [p for p in out["RU"] if all(32 < x < 37 and 44 < y < 46.5 for x, y in p[0])]
    out["RU"] = [p for p in out["RU"] if p not in crimea]
    out["UA"] += crimea
    return out


def flat(r):
    """Unwrap a ring that crosses the antimeridian."""
    out = [r[0]]
    for x, y in r[1:]:
        while x - out[-1][0] > 180: x -= 360
        while x - out[-1][0] < -180: x += 360
        out.append((x, y))
    return out


def solid(p):
    r = flat(p[0])
    if abs(r[-1][0] - r[0][0]) > 300: r += [(r[-1][0], -90), (r[0][0], -90)]
    return clean(Polygon(r, [flat(h) for h in p[1:] if len(h) > 3]))


def rings_of(p):
    ext, holes = list(p.exterior.coords)[:-1], [list(h.coords)[:-1] for h in p.interiors]
    area = lambda r: sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(r, r[1:] + r[:1]))
    if area(ext) < 0: ext = ext[::-1]
    return [ext] + [h[::-1] if area(h) > 0 else h for h in holes]


def wrap(p):
    x = p[0]
    while x > 180: x -= 360
    while x <= -180: x += 360
    return (round(x, 4), round(p[1], 4))


def tidy(r):
    out = []
    for p in r:
        p = wrap(p)
        if p[1] < -89.5: continue
        if not out or out[-1] != p: out.append(p)
    while len(out) > 1 and out[0] == out[-1]: out.pop()
    return out


def topology(countries):
    rings = [(c, tidy(r)) for c, ps in countries.items() for p in ps for r in p]
    rings = [(c, r) for c, r in rings if len(r) >= 3]
    near = collections.defaultdict(set)
    for _, r in rings:
        for a, b in zip(r, r[1:] + r[:1]): near[a].add(b); near[b].add(a)
    joint = {v for v, n in near.items() if len(n) > 2}
    arcs, index, uses, out = [], {}, collections.Counter(), []

    def add(pts):
        for sign, q in ((1, pts), (-1, pts[::-1])):
            i = index.get(tuple(q))
            if i is not None: return i if sign > 0 else ~i
        index[tuple(pts)] = len(arcs); arcs.append(pts)
        return len(arcs) - 1
    for c, r in rings:
        cuts = [i for i, v in enumerate(r) if v in joint]
        if cuts:
            r = r[cuts[0]:] + r[:cuts[0]] + [r[cuts[0]]]
            k = [i for i, v in enumerate(r) if v in joint]
            ids = [add(r[a:b + 1]) for a, b in zip(k, k[1:])]
        else:
            s = r.index(min(r)); r = r[s:] + r[:s]
            ids = [add(r + r[:1])]
        for i in ids: uses[i if i >= 0 else ~i] += 1
        out.append((c, ids, r))
    start = collections.defaultdict(list)
    for c, ids, _ in out:
        for i in ids:
            if uses[i if i >= 0 else ~i] == 1:
                a = arcs[i] if i >= 0 else arcs[~i][::-1]
                start[a[0]].append((i, a[-1]))
    land = []
    while start:
        v = first = next(iter(start)); ids = []
        while True:
            i, w = start[v].pop()
            if not start[v]: del start[v]
            ids.append(i); v = w
            if v == first or v not in start: break
        land.append(ids)
    border = [i for i, n in uses.items() if n > 1]
    return arcs, land, border, out


def levels(arc):
    pts = flat(arc); closed = arc[0] == arc[-1]
    n, lv = len(pts), [3] * len(pts)
    lv[0] = lv[-1] = 0

    def far(a, b):
        (x0, y0), (x1, y1) = pts[a], pts[b]
        k = math.cos(math.radians((y0 + y1) / 2)); best, d2 = a + 1, -1
        vx, vy = (x1 - x0) * k, y1 - y0; L = vx * vx + vy * vy
        for i in range(a + 1, b):
            px, py = (pts[i][0] - x0) * k, pts[i][1] - y0
            t = max(0, min(1, (px * vx + py * vy) / L)) if L else 0
            d = (px - t * vx) ** 2 + (py - t * vy) ** 2
            if d > d2: best, d2 = i, d
        return best, math.sqrt(d2)
    stack = [(0, n - 1, 0)]
    if closed and n > 4:
        m = max(range(1, n - 1), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
        lv[m] = 0; stack = [(0, m, 0), (m, n - 1, 0)]
    while stack:
        a, b, low = stack.pop()
        if b - a < 2: continue
        i, d = far(a, b)
        k = next((j for j, t in enumerate(LEVELS) if d > t), 3)
        k = max(k, low)
        if k > 2: continue
        lv[i] = k; stack += [(a, i, k), (i, b, k)]
    if closed and sum(1 for v in lv if v == 0) < 4:
        keep = [i for i, v in enumerate(lv) if v < 3]
        for i in keep[::max(1, len(keep) // 4)]: lv[i] = 0
    return lv


CH = "".join(chr(c) for c in range(35, 127) if chr(c) != "\\")


def num(v, extra=0, base=1):
    v = (v << 1 if v >= 0 else (-v << 1) - 1) * base + extra
    s = ""
    while v >= 45: s += CH[45 + v % 45]; v //= 45
    return s + CH[v]


def pack(pts, lv=None):
    s, x, y = "", 0, 0
    for i, p in enumerate(pts):
        if lv and lv[i] > 2: continue
        a, b = round(p[0] * 100), round(p[1] * 100)
        d = a - x
        if d > 18000: d -= 36000
        if d < -18000: d += 36000
        s += num(d, lv[i] if lv else 0, 3 if lv else 1) + num(b - y)
        x += d; y = b
    return s


def area(r):
    k = math.cos(math.radians(sum(p[1] for p in r) / len(r)))
    xs = [r[0][0]]
    for p in r[1:]:
        d = p[0] - xs[-1]; xs.append(xs[-1] + (d - 360 if d > 180 else d + 360 if d < -180 else d))
    return abs(sum(xs[i] * r[i + 1][1] - xs[i + 1] * r[i][1] for i in range(len(r) - 1))) / 2 * k


def rank(a):
    return next((i for i, m in enumerate(MIN_AREA) if a > m), 3)


def blob(g, r=1.6, step=2.2, jitter=.35, least=9):
    """Round an area into a hand-drawn outline: a few points that the app joins with smooth curves."""
    g = g.buffer(r).buffer(-2 * r).buffer(r)
    out = []
    for p in polys(g):
        if p.area < least: continue
        for hole, ring in enumerate([p.exterior] + [h for h in p.interiors if Polygon(h).area > least]):
            n = max(6, int(ring.length / step)); pts = []
            for i in range(n):
                q = ring.interpolate(i / n, normalized=True)
                pts.append((q.x + rnd.uniform(-jitter, jitter), max(-89, min(89, q.y + rnd.uniform(-jitter, jitter)))))
            if Polygon(pts).exterior.is_ccw == bool(hole): pts = pts[::-1]
            out.append(pts)
    return out


P = lambda *a: Polygon([(a[i], a[i + 1]) for i in range(0, len(a), 2)]).buffer(0)
FOREST = [
    P(-165, 62, -150, 66, -128, 68, -110, 62, -95, 59, -80, 53, -66, 57, -56, 52, -60, 46, -74, 45, -88, 47, -97, 51, -112, 54, -121, 50, -120, 41, -125, 40, -128, 50, -138, 59, -152, 59),
    P(-94, 46, -80, 45, -70, 46, -70, 42, -77, 37, -82, 31, -90, 30, -95, 31, -94, 38), P(-98, 19, -91, 18, -84, 15, -83, 9, -78, 8, -86, 10, -92, 14),
    P(-78, 6, -72, 7, -62, 7, -51, 4, -46, -2, -50, -8, -56, -13, -66, -15, -74, -11, -79, -4), P(-49, -16, -40, -14, -40, -20, -48, -27, -54, -27, -52, -22),
    P(-75, -38, -71, -38, -72, -47, -75, -50), P(-13, 9, -8, 5, 4, 7, 9, 5, 13, 5, 28, 5, 30, 0, 28, -6, 17, -6, 10, -2, 9, 4, 0, 5, -8, 7), P(47, -13, 50, -14, 50, -19, 47, -24, 48, -18),
    P(-5, 58, -3, 51, 3, 47, 12, 46, 16, 49, 24, 48, 30, 52, 42, 54, 60, 55, 80, 55, 100, 52, 116, 50, 130, 44, 135, 45, 141, 52, 143, 60, 150, 62, 140, 66, 118, 68, 90, 67, 62, 65, 45, 66, 30, 69, 18, 69, 8, 62, 6, 58),
    P(73, 21, 75, 9, 77, 8, 76, 15, 74, 21), P(80, 23, 87, 24, 86, 18, 81, 18), P(89, 28, 97, 28, 105, 30, 119, 32, 121, 28, 114, 23, 108, 20, 109, 12, 105, 10, 102, 14, 99, 10, 98, 17, 93, 23),
    P(95, 6, 104, 3, 106, -5, 118, -9, 119, 0, 118, 7, 109, 2, 100, 0), P(119, 1, 125, 2, 123, -6, 119, -5), P(131, -1, 141, -2, 151, -9, 146, -8, 138, -7), P(121, 18, 126, 7, 122, 7, 119, 10),
    P(130, 32, 136, 34, 141, 40, 145, 44, 141, 45, 139, 38, 132, 35), P(126, 35, 129, 36, 129, 42, 126, 42), P(152, -25, 153, -31, 149, -38, 144, -39, 147, -36, 150, -30), P(145, -15, 147, -19, 146, -20, 144, -16),
    P(144, -41, 148, -41, 147, -44, 145, -43), P(167, -45, 172, -41, 175, -37, 178, -38, 173, -43),
]
DRY = [
    P(-120, 48, -104, 49, -99, 44, -99, 33, -103, 25, -108, 24, -113, 30, -119, 35), P(-70, -21, -64, -22, -62, -34, -66, -48, -70, -50, -71, -30), P(-44, -5, -37, -6, -40, -14, -45, -13),
    P(-17, 32, 0, 35, 25, 32, 34, 31, 37, 36, 48, 36, 62, 40, 80, 48, 100, 47, 118, 47, 114, 39, 98, 36, 78, 36, 70, 24, 60, 24, 56, 17, 44, 12, 51, 11, 43, 2, 38, 3, 34, 12, 20, 12, 0, 13, -16, 14),
    P(14, -14, 27, -20, 26, -32, 18, -32, 13, -22), P(115, -22, 123, -18, 138, -18, 146, -23, 145, -32, 136, -33, 124, -33, 115, -30), P(-9, 40, -4, 42, 0, 40, -3, 37, -7, 38),
]
SHEET = [
    P(-168, 60, -156, 57, -140, 58, -128, 49, -122, 47, -110, 48, -100, 44, -90, 40, -82, 39, -74, 41, -67, 43, -58, 46, -52, 48, -58, 56, -62, 66, -72, 76, -66, 82, -84, 83, -108, 79, -124, 73, -130, 69, -146, 62, -160, 63),
    P(-10, 52, -4, 52, 4, 54, 10, 53, 20, 52, 28, 55, 36, 59, 44, 62, 52, 66, 64, 70, 72, 76, 64, 81, 40, 81, 18, 80, 14, 74, 4, 64, -4, 61, -11, 56), P(-25, 63, -13, 63, -13, 67, -25, 67),
    P(5, 44, 9, 45, 15, 46, 15, 48, 9, 48, 5, 46), P(-74, -38, -70, -38, -69, -48, -67, -55, -73, -54, -76, -48), P(166, -45, 171, -41, 173, -43, 168, -47),
]
HIGH = {"HIMALAYAS": 2, "KARAKORAM RA.": 2, "ANDES": 2, "ROCKY MOUNTAINS": 2, "ALPS": 2, "CAUCASUS MTS.": 2, "TIAN SHAN": 2, "PAMIRS": 2, "HINDU KUSH": 2, "KUNLUN MOUNTAINS": 2, "ALASKA RANGE": 2}


def scatter(area_, step, want=None):
    x0, y0, x1, y1 = area_.bounds; inside = prep(area_); out = []; y = y0
    while y <= y1:
        k = max(.25, math.cos(math.radians(y))); x = x0 + rnd.random() * step / k
        while x <= x1:
            q = (x + rnd.uniform(-.3, .3) * step / k, y + rnd.uniform(-.3, .3) * step)
            if inside.contains(Point(q)): out.append(q)
            x += step / k
        y += step
    return out


def main():
    countries = load_countries()
    arcs, land, border, rings = topology(countries)
    lv = [levels(a) for a in arcs]
    first = {}
    for c, ids, r in rings:
        for i in ids: first.setdefault(i if i >= 0 else ~i, 0)
    def outline(ids):
        out = []
        for i in ids: out += (arcs[i] if i >= 0 else arcs[~i][::-1])[:-1]
        return out
    lands = sorted(([rank(area(outline(ids)))] + ids for ids in land), key=lambda r: r[0])
    lands = [r for r in lands if r[0] < 3]
    codes = {}
    for c, ids, r in rings:
        k = rank(area(r))
        if k < 3: codes.setdefault(c, []).append([k] + ids)
    used = sorted({i if i >= 0 else ~i for r in lands for i in r[1:]} | {i if i >= 0 else ~i for rs in codes.values() for r in rs for i in r[1:]} | set(border))
    new = {a: k for k, a in enumerate(used)}
    ren = lambda ids: [new[i] if i >= 0 else ~new[~i] for i in ids]

    whole = unary_union([solid(p) for ps in countries.values() for p in ps]).simplify(.2)
    whole = unary_union([affinity.translate(whole, k) for k in (-360, 0, 360)])
    region = layer("ne_50m_geography_regions_polys")
    pick = lambda *k: [clean(g) for d, g in region if d["featurecla"] in k]
    desert = unary_union([clean(g) for d, g in region if d["featurecla"] == "Desert" and d["name"] not in ("CAATINGAS", "PUNJAB", "BETPAQDALA DESERT")])
    desert = unary_union([desert, P(35, 30, 44, 32, 52, 24, 56, 19, 50, 14, 43, 14, 37, 22), P(118, -20, 130, -20, 138, -24, 140, -29, 128, -31, 119, -28), P(52, 36, 60, 35, 61, 29, 56, 28)])
    glac = [(g, clean(g)) for d, g in layer("ne_50m_glaciated_areas") for g in polys(g) if g.area > .55]
    icecap = [r for _, g in glac if g.centroid.y > -60 for r in rings_of(g.simplify(.12))[:1] if len(r) > 5]
    lakes = [(d, g) for d, g in layer("ne_50m_lakes") if d["scalerank"] <= 1 and d["featurecla"] in ("Lake", "Alkaline Lake")]
    lake = [r for d, g in lakes for p in polys(clean(g)) for r in rings_of(p.simplify(.05))[:1] if area(r) > .12]

    forest = unary_union(FOREST).difference(desert.buffer(1))
    dry = unary_union(DRY + [desert.buffer(3)])
    peaks = []
    for d, g in region:
        if d["featurecla"] == "Range/mtn" and g.centroid.y > -58:
            big = HIGH.get(d["name"], 1 if d["scalerank"] < 3 else 0)
            for x, y in scatter(clean(g), (3.0, 2.3, 2.1)[big]):
                peaks.append((x, y, big, 0))
            for x, y in scatter(clean(g), (1.25, 1.1, 1.0)[big]):
                peaks.append((x, y, big, 1))
    inland = prep(whole.buffer(-.35)); dryish = prep(desert)
    trees = [(x, y, 0) for x, y in scatter(forest, 3.1)] + [(x, y, 1) for x, y in scatter(forest, 1.35)]
    taken = {(round(x / 2), round(y / 2)) for x, y, b, s in peaks if s == 0}
    trees = [t for t in trees if inland.contains(Point(t[:2])) and (t[2] or (round(t[0] / 2), round(t[1] / 2)) not in taken)]
    towns = sorted(((d["pop_max"], d["longitude"], d["latitude"], d["name"]) for d, _ in layer("ne_50m_populated_places") if d["pop_max"] > 250000), reverse=True)

    rows = lambda rows, k=10: [v for r in rows for v in (round(r[0] * k), round(r[1] * k), *r[2:])]
    data = {
        "arcs": [pack(arcs[a], lv[a]) for a in used],
        "land": [[r[0]] + ren(r[1:]) for r in lands], "border": ren(border),
        "country": {c: [[r[0]] + ren(r[1:]) for r in rs] for c, rs in sorted(codes.items())},
        "ice": [pack(r) for r in icecap], "lake": [pack(r) for r in lake],
        "forest": [pack(r) for r in blob(forest)], "dry": [pack(r) for r in blob(dry, 2, 2.8)], "desert": [pack(r) for r in blob(desert, 1.2, 2, .3, 6)],
        "sheet": [pack(r) for g in SHEET for r in blob(g, .6, 2.2, .5, 3)],
        "peaks": rows(sorted(peaks, key=lambda p: -p[1])), "trees": rows(sorted(trees, key=lambda t: -t[1])),
        "towns": rows([(x, y, round(math.sqrt(p / 1e6) * 10)) for p, x, y, _ in towns], 100),
    }
    s = json.dumps(data, separators=(",", ":"), ensure_ascii=True)
    open(os.path.join(ROOT, "js/data/globe.json"), "w").write(s)
    pts = [sum(1 for a in used for v in lv[a] if v <= k) for k in range(3)]
    print({k: len(json.dumps(v)) for k, v in data.items()}, "bytes", len(s))
    print("points by level", pts, "arcs", len(used), "land", len(lands), "peaks", len(peaks), "trees", len(trees), "towns", len(towns))


main()
