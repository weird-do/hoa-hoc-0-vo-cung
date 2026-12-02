"""Sinh icon PNG cho PWA/iOS: python3 tools/gen_icons.py"""
import math, os
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def make(size, maskable=False, rounded=False):
    S = size * 4  # vẽ lớn rồi thu nhỏ để khử răng cưa
    img = Image.new("RGBA", (S, S))
    # nền gradient chéo tím → xanh → teal
    top, mid, bot = (112, 72, 232), (28, 126, 214), (11, 114, 133)
    px = img.load()
    for y in range(S):
        for x in range(0, S):
            t = (x + y) / (2 * S)
            if t < 0.5:
                f = t / 0.5; c = tuple(int(top[i] + (mid[i] - top[i]) * f) for i in range(3))
            else:
                f = (t - 0.5) / 0.5; c = tuple(int(mid[i] + (bot[i] - mid[i]) * f) for i in range(3))
            px[x, y] = c + (255,)
    d = ImageDraw.Draw(img)
    cx = cy = S / 2
    scale = 0.62 if maskable else 0.8
    R = S * 0.42 * scale
    w = max(4, int(S * 0.028))
    # ba quỹ đạo elip
    for k in range(3):
        ang = math.radians(k * 60)
        orbit = Image.new("RGBA", (S, S), (0, 0, 0, 0))
        od = ImageDraw.Draw(orbit)
        od.ellipse([cx - R, cy - R * 0.38, cx + R, cy + R * 0.38], outline=(255, 255, 255, 235), width=w)
        orbit = orbit.rotate(-k * 60, center=(cx, cy), resample=Image.BICUBIC)
        img.alpha_composite(orbit)
        # electron trên quỹ đạo
        a = math.radians(40 + k * 120)
        ex, ey = R * math.cos(a), R * 0.38 * math.sin(a)
        rx = ex * math.cos(ang) - ey * math.sin(ang); ry = ex * math.sin(ang) + ey * math.cos(ang)
        er = S * 0.045 * scale
        d.ellipse([cx + rx - er, cy + ry - er, cx + rx + er, cy + ry + er], fill=(255, 212, 59, 255))
    # hạt nhân
    nr = S * 0.11 * scale
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([cx - nr * 1.8, cy - nr * 1.8, cx + nr * 1.8, cy + nr * 1.8], fill=(255, 107, 107, 120))
    glow = glow.filter(ImageFilter.GaussianBlur(S * 0.03))
    img.alpha_composite(glow)
    d = ImageDraw.Draw(img)
    d.ellipse([cx - nr, cy - nr, cx + nr, cy + nr], fill=(255, 107, 107, 255))
    d.ellipse([cx - nr * 0.55, cy - nr * 0.6, cx - nr * 0.05, cy - nr * 0.1], fill=(255, 201, 201, 255))
    img = img.resize((size, size), Image.LANCZOS)
    if rounded:
        m = Image.new("L", (size, size), 0)
        ImageDraw.Draw(m).rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=255)
        img.putalpha(m)
    return img

make(192).save(os.path.join(ROOT, "icons/icon-192.png"))
make(512).save(os.path.join(ROOT, "icons/icon-512.png"))
make(512, maskable=True).save(os.path.join(ROOT, "icons/icon-maskable-512.png"))
make(180).convert("RGB").save(os.path.join(ROOT, "icons/apple-touch-icon.png"))  # iOS tự bo góc; không dùng alpha
print("ok")
