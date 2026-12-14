"""Reel con la calculadora real de jubilometro.com (grabada con reels/grabar_web.js).
Uso: node reels/grabar_web.js <carpeta> && python3 reels/reel_web_calculadora.py <carpeta>
"""
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
SRC = sys.argv[1]
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "salida", "06-calculadora-en-la-web.mp4")
meta = json.load(open(os.path.join(SRC, "meta.json"))); D = meta["D"]
imgs = [Image.open(os.path.join(SRC, f"{i}.png")).convert("RGB") for i in range(6)]
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def F(s): return ImageFont.truetype(FB, s)
def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)

formY = (meta["formY"] - 170) * D
resY = (meta["resY"] - 60) * D
# (inicio, fin, imagen, scroll_desde, scroll_hasta, toque[css x,y] o None)
SEG = [(0, 3.0, 0, 0, 0, None), (3.0, 4.4, 0, 0, formY, None),
       (4.4, 5.8, 1, formY, formY, meta["1"]["tap"]), (5.8, 7.2, 2, formY, formY, meta["2"]["tap"]),
       (7.2, 7.8, 3, formY, formY, meta["3"]["tap"]), (7.8, 9.0, 4, formY, formY, meta["4"]["tap"]),
       (9.0, 10.0, 4, formY, formY, meta["calc"]), (10.0, 11.4, 5, formY, resY, None), (11.4, 18.0, 5, resY, resY, None)]
DUR = 18.0

def banner(d, y, lines, k, fill=(18, 48, 79), fg=(255, 255, 255), size=62):
    if k <= 0: return
    hgt = len(lines) * size * 1.3 + 60; y = y + (1 - k) * 60
    d.rounded_rectangle((60, y, W - 60, y + hgt), 40, fill=fill + (int(235 * k),))
    for i, ln in enumerate(lines):
        d.text((W / 2, y + 30 + size * 0.65 + i * size * 1.3), ln, font=F(size), fill=fg + (int(255 * k),), anchor="mm")

def frame(t):
    s = next(s for s in SEG if s[0] <= t < s[1]) if t < SEG[-1][1] else SEG[-1]
    a, b, idx, y0, y1, tap = s; p = ease((t - a) / (b - a))
    y = y0 + (y1 - y0) * p
    zoom = 1 + 0.08 * ease((t - 11.6) / 2.5)  # acercamiento al resultado
    cw, ch = W / zoom, H / zoom
    im = imgs[idx].crop((int((W - cw) / 2), int(y), int((W + cw) / 2), int(y + ch))).resize((W, H), Image.LANCZOS)
    ov = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(ov)
    if tap:  # dedo que toca
        x, ty = tap[0] * D, tap[1] * D - y; q = (t - a) / (b - a)
        r = 45 + 25 * (q * 3 % 1 if q < .34 else 0)
        d.ellipse((x - r, ty - r, x + r, ty + r), fill=(29, 78, 216, 90), outline=(29, 78, 216, 220), width=6)
    banner(d, 140, ["¿A qué edad", "te jubilas TÚ?"], ease(t / .5) * (1 - ease((t - 2.6) / .4)), size=86)
    banner(d, 1500, ["Compruébalo en 10 segundos"], ease((t - .8) / .5) * (1 - ease((t - 2.6) / .4)), (245, 180, 40), (18, 48, 79), 54)
    banner(d, 1560, ["Mayo de 1965 · 39 años cotizados"], ease((t - 4.4) / .4) * (1 - ease((t - 9.8) / .3)), size=48)
    banner(d, 1440, ["Calcula la tuya gratis", "jubilometro.com"], ease((t - 13.5) / .5), size=64)
    return Image.alpha_composite(im.convert("RGBA"), ov).convert("RGB")

os.makedirs(os.path.dirname(OUT), exist_ok=True)
p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
for f in range(int(DUR * FPS)): p.stdin.write(frame(f / FPS).tobytes())
p.stdin.close(); p.wait(); print("ok", OUT)
