#!/usr/bin/env python3
"""Build the pictures shown on the globe: img/g/*.webp, js/data/globe-pics.json and the GLOBE list in sw.js.

Usage: python3 -I tools/gen_globe_photos.py <meta.json> <raw folder> <crops.json>
  meta.json   {"e:<Z>" or "p:<person>": {title, artist, credit, lic, licurl}} from the Wikimedia Commons API
  crops.json  {key: [left, top, right, bottom] as fractions, or null to leave the picture out}
Only public domain, CC0, CC BY and CC BY-SA pictures are accepted. They are cropped and scaled, nothing else.
"""
import glob, hashlib, html, json, os, re, sys, unicodedata
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OK = re.compile(r"^(public domain|no restrictions|cc0|cc by(-sa)? \d)", re.I)


def slug(key):
    return re.sub(r"[^a-z0-9]+", "-", unicodedata.normalize("NFKD", key).encode("ascii", "ignore").decode().lower()).strip("-")


AUTHOR = {
    "p:Charles Hatchett": "F. C. Lewis, after T. Phillips", "p:Heinrich Rose": "W. C. Sharpe, after l’Alemand", "p:Antoine Bussy": "L. E. Soulange Teissier, after P.-L. Pierson",
    "p:Gottfried Osann": "circle of A. von Ungern-Sternberg", "p:Thomas Johann Seebeck": "", "p:Stanislao Cannizzaro": "", "p:August Kekulé": "J. F. Lehmann, München", "p:Dmitri Mendeleev": "",
    "p:Albrecht Kossel": "Bain Collection, Library of Congress", "p:Georges Urbain": "IBPC", "p:Harold Urey": "ENERGY.GOV", "p:Selman Waksman": "Roger Higgins, New York World-Telegram",
    "p:Robert Burns Woodward": "Peter Geymayer", "e:9": "B. G. Mueller", "e:45": "Alchemist-hp, Purpy Pupple", "e:57": "Tomihahndorf, Materialscientist", "e:58": "Alchemist-hp",
    "p:Empedocles": "Wellcome Collection", "p:John Dalton": "Wellcome Collection", "p:Luigi Brugnatelli": "Wellcome Collection", "p:Joseph Bienaimé Caventou": "Wellcome Collection",
    "p:Justus von Liebig": "Wellcome Collection", "p:Emil Fischer": "Wellcome Collection", "p:Herbert McLean Evans": "Wellcome Collection", "p:Robert Bunsen": "HeidICON",
    "p:Arnold Orville Beckman": "Science History Institute", "p:Ida Tacke": "family album", "e:13": "images-of-elements.com", "e:83": "Alchemist-hp, Richard Bartz", "e:98": "US Department of Energy", "e:99": "R. G. Haire, US Department of Energy",
}


def author(key, m):
    if key in AUTHOR:
        return AUTHOR[key]
    a = re.sub(r"\s*\(.*?talk.*?\)|^(Photograph|Photo|Picture) by |derivative work.*$|\[\d\]|https?://\S+", "", html.unescape(m["artist"]), flags=re.I).strip(" .,;:")
    a = re.sub(r"^(The original uploader was |(de:)?(User|Benutzer):)| at (the )?(English|German) (Wikipedia|Wikibooks).*$| at (en|de)\.wikipedia.*$", "", a).strip(" .,;:")
    if re.match(r"(unknown|anonymous|not known|see )", a, re.I) or not a:
        return ""
    return a if len(a) <= 60 else a[:57].rsplit(" ", 1)[0] + "…"


def main():
    meta, crops = json.load(open(sys.argv[1], encoding="utf-8")), json.load(open(sys.argv[3], encoding="utf-8"))
    out = os.path.join(ROOT, "img", "g")
    os.makedirs(out, exist_ok=True)
    data, files, size = {"el": {}, "who": {}}, [], 0
    for key in sorted(meta):
        raw = [p for p in glob.glob(os.path.join(sys.argv[2], slug(key) + ".*")) if not p.endswith(".part")]
        if not raw or crops.get(key, 0) is None:
            continue
        m = meta[key]
        if not OK.match(m["lic"]):
            sys.exit("Licence not accepted: %s, %s" % (key, m["lic"]))
        im = Image.open(raw[0])
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            im = Image.alpha_composite(Image.new("RGBA", im.size, (255, 255, 255, 255)), im)
        im = im.convert("RGB")
        if crops.get(key):
            im = im.crop([round(c * s) for c, s in zip(crops[key], im.size * 2)])
        wide = 460 if key[0] == "e" else 200
        if im.width > wide:
            im = im.resize((wide, round(im.height * wide / im.width)), Image.LANCZOS)
        name = slug(key[2:] if key[0] == "p" else "element " + key[2:])
        tmp = os.path.join(out, name + ".webp")
        im.save(tmp, "WEBP", quality=70, method=6)
        name += "-" + hashlib.sha1(open(tmp, "rb").read()).hexdigest()[:6]
        os.replace(tmp, os.path.join(out, name + ".webp"))
        size += os.path.getsize(os.path.join(out, name + ".webp"))
        files.append(name)
        row = [name + ".webp", im.width, im.height, m["title"], author(key, m), m["lic"]]
        if m["licurl"]:
            row.append(m["licurl"].replace("http://", "https://"))
        data["el" if key[0] == "e" else "who"][key[2:]] = row
    for old in sorted(set(os.path.splitext(f)[0] for f in os.listdir(out)) - set(files)):
        print("no longer used:", old)
    with open(os.path.join(ROOT, "js", "data", "globe-pics.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    path = os.path.join(ROOT, "sw.js")
    text = open(path, encoding="utf-8").read()
    text = re.sub(r"var GLOBE = \[.*?\];", lambda _: "var GLOBE = [" + ", ".join('"%s"' % f for f in files) + "];", text, flags=re.S)
    open(path, "w", encoding="utf-8").write(text)
    print("%d elements, %d people, %.0f KB" % (len(data["el"]), len(data["who"]), size / 1024))


main()
