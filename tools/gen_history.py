#!/usr/bin/env python3
"""Build js/data/history/ from tools/history/*.txt.

To add entries: put a new .txt file (or lines) in tools/history/ using the
columns documented in elements.txt / milestones.txt / chem-1.txt /
minerals.txt / isotopes.txt, then run this script.
Data files are named by content hash and listed in sw.js for offline use.
"""
import glob, hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "tools", "history")
OUT = os.path.join(ROOT, "js", "data", "history")
WIKI = "https://en.wikipedia.org/wiki/"
KINDS = "adinrexsclphbgumko"
ELEMENT = "adinrex"
CHUNK = 60000

errors = []


def rows(path):
    with open(path, encoding="utf-8") as f:
        for n, line in enumerate(f, 1):
            line = line.rstrip("\n")
            if line and not line.startswith("#"):
                yield "%s:%d" % (os.path.basename(path), n), [c.strip() for c in line.split("|")]


def elements():
    text = open(os.path.join(ROOT, "js", "data", "elements.js"), encoding="utf-8").read()
    return {int(z): name for z, name in re.findall(r'"(\d+)\|[A-Z][a-z]?\|([a-z]+)\|', text)}


def places():
    countries, cities, then = {}, {}, []
    for at, c in rows(os.path.join(SRC, "places.txt")):
        if c[0] == "then":
            then.append((c[1], int(c[2]), int(c[3]), [c[4], c[5]]))
        else:
            (countries if c[0] == "country" else cities)[c[1]] = [c[2], c[3], float(c[4]), float(c[5])]
    for key in list(cities) + [t[0] for t in then]:
        if key.split(":")[0] not in countries:
            errors.append("places.txt: unknown country in " + key)
    return countries, cities, then


def old_name(then, key, year):
    for want in (key, key.split(":")[0]):
        for k, a, b, name in then:
            if k == want and a <= year <= b:
                return name
    return 0


def people(at, text, countries):
    out = []
    for raw in filter(None, (p.strip() for p in text.split(";"))):
        name, _, cc = raw.partition("@")
        if cc and cc not in countries:
            errors.append("%s: unknown country %s" % (at, cc))
        if name.startswith("{"):
            name = name.strip("{}").split("/")
            if len(name) != 2:
                errors.append(at + ": group name needs vi/en")
        out.append([name, cc] if cc else [name])
    return out


def sources(at, text, zs, names):
    out = []
    for s in re.findall(r"R\b(?!\S)|W\b(?!\S)|E:.+?(?= [RWE]\b|$| \S+>)|\S[^>]*?>\S+", text):
        if s == "R":
            out += [["RSC", "https://periodic-table.rsc.org/element/%d/%s" % (z, names[z])] for z in zs[:1]]
        elif s == "W":
            out.append(["Wikipedia", WIKI + "Discovery_of_chemical_elements"])
        elif s.startswith("E:"):
            out.append(["Wikipedia: " + s[2:], WIKI + s[2:].replace(" ", "_")])
        else:
            label, url = s.split(">", 1)
            out.append([label.strip(), url])
    if not out:
        errors.append(at + ": no source")
    for _, url in out:
        if not url.startswith("https://"):
            errors.append(at + ": bad source " + url)
    return out


def chem_sources(at, text, year):
    out = []
    for a in filter(None, (s.strip() for s in text.split(";"))):
        if ">" in a:
            label, url = a.split(">", 1)
            out.append([label.strip(), url.strip()])
            continue
        title = "%s in science" % year if a == "Y" else a
        out.append(["Wikipedia: " + title, WIKI + title.replace(" ", "_").replace("?", "%3F")])
    if not out:
        errors.append(at + ": no source")
    return out


FLAGS = {"old": 1, "meteorite": 2, "moon": 4, "questionable": 8, "first": 16, "unlisted": 32}
CREDIT = {"doi": "o", "nl": "j", "de": "x", "en": "g"}


def newsletters():
    return {c[0]: c[1] for _, c in rows(os.path.join(SRC, "newsletters.txt"))}


def minerals(countries, cities, then, native, news):
    out = []
    for at, c in rows(os.path.join(SRC, "minerals.txt")):
        if len(c) != 12:
            errors.append("%s: bad row (%d columns)" % (at, len(c)))
            continue
        name, year, ima, formula, mindat, article, wikidata, who, where, flags, first, credit = c
        it = {"k": "o", "y": int(year), "n": name}
        if name.lower() in native:
            it["n"] = [name + " tự nhiên", "Native " + name.lower()]
        for flag in flags.split():
            it["b"] = it.get("b", 0) | FLAGS[flag]
        for key, value in (("f", formula), ("i", ima), ("u", name if article == "=" else article), ("e", first)):
            if value:
                it[key] = value
        for key, value in (("d", mindat), ("q", wikidata)):
            if value:
                it[key] = int(value)
        if credit:
            kind, _, value = credit.partition(":")
            it[CREDIT[kind]] = value
            if kind == "nl" and value not in news:
                errors.append("%s: unknown newsletter %s" % (at, value))
        it["w"] = people(at, who, countries)
        it["p"] = []
        for spot in filter(None, (s.strip() for s in where.split(";"))):
            cc, _, rest = spot.partition(">")
            if cc not in countries:
                errors.append("%s: unknown country %s" % (at, cc))
                continue
            old = 0 if cc == "DE" and 1949 <= it["y"] <= 1990 else old_name(then, cc, it["y"])
            if not rest or rest.split(">")[0] in (countries[cc][1], "Czech Republic"):
                it["p"].append([cc, old] if old else [cc])
                continue
            site, lat, lon = rest.split(">")
            key = cc + ":" + site
            if key in cities:
                it["p"].append([key, old] if old else [key])
            else:
                it["p"].append([key, old, float(lat), float(lon)])
        out.append(it)
    return out


def isotopes(countries, cities, then, names):
    out, seen = [], set()
    for at, c in rows(os.path.join(SRC, "isotopes.txt")):
        if len(c) != 7:
            errors.append("%s: bad row (%d columns)" % (at, len(c)))
            continue
        year, method, who, where, lab, source, nuclides = c
        if where and where not in cities and where not in countries:
            errors.append("%s: unknown place %s" % (at, where))
            continue
        for pair in nuclides.split():
            z, a = (int(n) for n in pair.split("-"))
            if z not in names or a < z or (z, a) in seen:
                errors.append("%s: bad or repeated nuclide %s" % (at, pair))
            seen.add((z, a))
            it = {"k": "k", "y": int(year), "v": [z, a], "x": source, "w": people(at, who, countries), "p": []}
            if method:
                it["r"] = method
            if lab:
                it["l"] = lab
            if where:
                old = old_name(then, where, it["y"])
                it["p"] = [[where, old] if old else [where]]
            out.append(it)
    return out


DATES = "found made seen told read print sent file grant sold".split()


def date_items(items, names):
    by = {}
    for it in items:
        if it["k"] == "o" or "v" in it:
            continue
        for key in [it["k"] + str(z) for z in it["z"]] if "z" in it else [it["n"][1]]:
            by[(it["y"], key)] = it
    for at, c in rows(os.path.join(SRC, "dates.txt")):
        year, key, day, spot, what, src = c
        it = by.get((int(year), key))
        if not it or what not in DATES or not re.match(r"(0[1-9]|1[0-2])(-[0-3]\d)?$", day):
            errors.append("%s: no such entry or bad date: %s" % (at, " ".join(c[:3])))
            continue
        where = [i for i, p in enumerate(it["p"]) if p[0] == spot]
        if spot and not where:
            errors.append("%s: %s is not a place of this entry" % (at, spot))
            continue
        month, _, d = day.partition("-")
        it.setdefault("h", []).append([int(month) * 100 + int(d or 0), DATES.index(what)] + where)
        for s in [] if src == "=" else chem_sources(at, src[2:] if src.startswith("E:") else src, it["y"]):
            title = s[1][len(WIKI):].replace("_", " ") if s[1].startswith(WIKI) else ""
            if "u" in it:
                if title.lower() == it["u"].lower():
                    continue
                it["s"] = it.get("s") or [["Wikipedia: " + it["u"], WIKI + it["u"].replace(" ", "_")]]
            if s[1] not in [x[1] for x in it["s"]]:
                it["s"].append(s)


def headline(it, chosen):
    rank = 0 if it["k"] in "ad" else 1 if "m" in it else 4 if it["k"] in ELEMENT else 7 if "v" in it else 8 if it["k"] == "o" else 6 if "u" in it else 3
    name = it["n"] if isinstance(it.get("n"), str) else it["n"][1] if "n" in it else ""
    return -1 if chosen.get(it["y"]) == name and name else rank


def main():
    names = elements()
    countries, cities, then = places()
    with open(os.path.join(ROOT, "js", "data", "compounds", "index.json"), encoding="utf-8") as f:
        compounds = {c[3]: c[0].lower() for c in json.load(f)["items"]}
    by_name = {}
    for cas, name in compounds.items():
        by_name.setdefault(name, []).append(cas)
    items = []
    for path in sorted(glob.glob(os.path.join(SRC, "*.txt"))):
        if os.path.basename(path) in ("places.txt", "minerals.txt", "isotopes.txt", "newsletters.txt", "dates.txt", "headlines.txt"):
            continue
        chem = os.path.basename(path).startswith("chem-")
        for at, c in rows(path):
            if c[0] not in KINDS or (len(c) not in (9, 10) if chem else len(c) < 8):
                errors.append("%s: bad row (%d columns)" % (at, len(c)))
                continue
            c = [re.sub(r'"([^"]*)"', "“\\1”", x) for x in c]
            if chem:
                kind, year, who, where, name, name_vi, en, vi, src = c[:9]
                src = name if src == "=" else src
                what = ""
            else:
                kind, year, what, who, where, vi, en, src = c[:8]
            it = {"k": kind, "y": int(year.lstrip("~"))}
            if year.startswith("~"):
                it["a"] = 1
            zs = [int(z) for z in what.split(",")] if re.match(r"^[\d,]+$", what) else []
            if any(z not in names for z in zs):
                errors.append("%s: unknown element %s" % (at, what))
                continue
            if zs:
                it["z"] = zs
                scene = c[8][2:] if len(c) > 8 and c[8].startswith("s=") else ""
            elif chem:
                scene = ""
                it["n"] = [name if name_vi == "=" else name_vi, name]
            else:
                scene = what
                it["n"] = [c[8], c[9]]
            if scene:
                it["m"] = scene
            it["w"] = people(at, who, countries)
            it["p"] = []
            for key in filter(None, (p.strip() for p in re.split("[,;]", where))):
                if key not in cities and key not in countries:
                    errors.append("%s: unknown place %s" % (at, key))
                    continue
                old = old_name(then, key, it["y"])
                it["p"].append([key, old] if old else [key])
            it["t"] = [vi, en]
            if chem and len(c) == 10:
                it["u"] = src
                if c[9]:
                    it["c"] = c[9]
                    if c[9] not in compounds:
                        errors.append("%s: no compound page for %s" % (at, c[9]))
            else:
                it["s"] = chem_sources(at, src, it["y"]) if chem else sources(at, src, zs, names)
                if chem and kind == "s" and len(by_name.get(name.lower(), [])) == 1:
                    it["c"] = by_name[name.lower()][0]
            if not vi or not en:
                errors.append(at + ": missing text")
            items.append(it)

    date_items(items, names)
    news = newsletters()
    items += minerals(countries, cities, then, set(names.values()) | {"urea", "acetamide"}, news)
    recorded = {it["n"][1].lower() for it in items if it["k"] == "k"}
    items += isotopes(countries, cities, then, names)
    for it in items:
        if "v" in it and "%s-%d" % (names[it["v"][0]], it["v"][1]) in recorded:
            errors.append("%s-%d is recorded twice" % (names[it["v"][0]], it["v"][1]))
    found = [z for it in items if it["k"] in "ad" for z in it["z"]]
    for z in names:
        if found.count(z) != 1:
            errors.append("element %d appears %d times as a/d" % (z, found.count(z)))
    seen = {}
    for it in items:
        key = (it["y"], (it["n"] if isinstance(it["n"], str) else it["n"][1]).lower(), it["k"] == "o") if "n" in it else None
        if key and key in seen:
            errors.append("%s %s appears twice" % key[:2])
        seen[key] = 1
    if errors:
        sys.exit("\n".join(errors))

    order = {k: i for i, k in enumerate(KINDS)}
    items.sort(key=lambda it: (it["y"], 0 if it["k"] in ELEMENT else 1 if "m" in it else 5 if it["k"] == "o" else 4 if "v" in it else 3 if "u" in it else 2, 0 if "u" not in it else 2 - bool(it["w"]) - bool(it["p"] or any(len(w) > 1 and w[1] for w in it["w"])), order[it["k"]], it.get("z") or it.get("v") or [999]))
    chosen, best = {int(c[0]): c[1] for _, c in rows(os.path.join(SRC, "headlines.txt"))}, {}
    for it in items:
        r = headline(it, chosen)
        if it["y"] not in best or r < best[it["y"]][0]:
            best[it["y"]] = (r, it)
    for y in chosen:
        if y not in best or best[y][0] != -1:
            errors.append("headlines.txt: no entry %s in %d" % (chosen[y], y))
    if errors:
        sys.exit("\n".join(errors))
    size = lambda it: len(json.dumps(it, ensure_ascii=False).encode())
    years, chunks, cur, weight = [], [], [], 0
    for it in items:
        if not years or years[-1][0] != it["y"]:
            if weight >= CHUNK:
                chunks.append(cur)
                cur, weight = [], 0
            top = best[it["y"]][1]
            found = [z for t in items if t["y"] == it["y"] and t["k"] in "ad" for z in t["z"]]
            years.append([it["y"], 0, 0, len(chunks), it.get("a", 0), {}, found or top.get("z") or top.get("n") or top["v"]])
        n = len(it["z"]) if it["k"] in "ad" else 0
        years[-1][4] &= it.get("a", 0)
        years[-1][1] += n
        years[-1][2] += 0 if n else 1
        kind = "e" if it["k"] in ELEMENT else it["k"]
        years[-1][5][kind] = years[-1][5].get(kind, 0) + 1
        cur.append(it)
        weight += size(it)
    chunks.append(cur)

    used, count = set(), {}
    for it in items:
        here = {p[0].split(":")[0] for p in it["p"]} | {w[1] for w in it["w"] if len(w) > 1}
        used |= here | {p[0] for p in it["p"] if len(p) < 3}
        for cc in here:
            row = count.setdefault(cc, [0, 0])
            row[0] += len(it["z"]) if it["k"] in "ad" else 0
            row[1] += 1

    os.makedirs(OUT, exist_ok=True)
    files = {}
    for part in chunks:
        text = json.dumps(part, ensure_ascii=False, separators=(",", ":"))
        files["h-" + hashlib.sha256(text.encode()).hexdigest()[:10] + ".json"] = text
    index = {
        "items": len(items), "years": years, "files": list(files),
        "countries": {k: v + count.get(k, [0, 0]) for k, v in countries.items() if k in used},
        "cities": {k: v for k, v in cities.items() if k in used},
        "scenes": {it["m"]: it["y"] for it in items if "m" in it},
        "news": {it["j"]: news[it["j"]] for it in items if "j" in it},
    }
    files["index.json"] = json.dumps(index, ensure_ascii=False, separators=(",", ":"))
    for old in os.listdir(OUT):
        if old not in files and re.match(r"h-[0-9a-f]{10}\.json$", old):
            os.remove(os.path.join(OUT, old))
    for name, text in files.items():
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            f.write(text)

    sw = os.path.join(ROOT, "sw.js")
    code = open(sw, encoding="utf-8").read()
    new = re.sub(r"var HISTORY = \[.*?\];", lambda _: "var HISTORY = " + json.dumps(index["files"]) + ";", code, flags=re.S)
    if "var HISTORY" not in code:
        print("warning: sw.js has no HISTORY list")
    elif new != code:
        open(sw, "w", encoding="utf-8").write(new)
    print("%d entries, %d years, %d countries, %d files, %d KB" % (
        len(items), len(years), len(index["countries"]), len(chunks), sum(len(t.encode()) for t in files.values()) // 1024))


main()
