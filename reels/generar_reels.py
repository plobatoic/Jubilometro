"""Genera 5 reels verticales (1080x1920, 30 fps, sin audio) para promocionar Jubilometro.com.
Uso: python3 reels/generar_reels.py  -> reels/salida/*.mp4
Los datos salen de los artículos de contenido/jubilacion/.
"""
import math, os, subprocess
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1080, 1920, 30
NAVY, NAVY2, GREEN, RED, CREAM, WHITE, GOLD = (18, 48, 79), (29, 78, 216), (21, 128, 61), (200, 45, 45), (250, 246, 238), (255, 255, 255), (245, 180, 40)
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
_fc = {}
def F(s, b=True):
    k = (s, b)
    if k not in _fc: _fc[k] = ImageFont.truetype(FB if b else FR, s)
    return _fc[k]

def clamp(x): return max(0.0, min(1.0, x))
def ease(x): x = clamp(x); return 1 - (1 - x) ** 3
def seg(t, a, b): return ease((t - a) / (b - a))
def mix(c1, c2, k): return tuple(int(c1[i] + (c2[i] - c1[i]) * k) for i in range(3))

def text(d, xy, s, size, fill, bold=True, anchor="mm", alpha=1.0, bg=None):
    if alpha <= 0: return
    if bg is not None: fill = mix(bg, fill, alpha)
    d.text(xy, s, font=F(size, bold), fill=fill, anchor=anchor)

def wrap(d, s, size, maxw, bold=True):
    words, lines, cur = s.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=F(size, bold)) <= maxw: cur = t
        else: lines.append(cur); cur = w
    lines.append(cur); return lines

def para(d, cx, y, s, size, fill, maxw=900, bold=True, alpha=1.0, bg=None, lh=1.25):
    for i, ln in enumerate(wrap(d, s, size, maxw, bold)):
        text(d, (cx, y + i * size * lh), ln, size, fill, bold, alpha=alpha, bg=bg)

def brand(d, bg, fg, t, dur):
    """Marca arriba y llamada a la acción al final."""
    text(d, (W / 2, 120), "JUBILÓMETRO", 44, fg, bg=bg)
    k = seg(t, dur - 3.2, dur - 2.4)
    if k > 0:
        y = 1660 + (1 - k) * 80
        d.rounded_rectangle((140, y - 70, W - 140, y + 70), 70, fill=mix(bg, GOLD, k))
        text(d, (W / 2, y), "jubilometro.com", 58, NAVY, bg=GOLD, alpha=k)
        text(d, (W / 2, y + 130), "Calcula la tuya gratis · enlace en la bio", 34, fg, False, bg=bg, alpha=k)

# ---------- Reel 1: ruleta de años de nacimiento ----------
EDADES = [(1958, "66 años y 6 meses"), (1959, "66 a 8 m · 66 a 10 m"), (1960, "66 años y 10 m / 67"), (1961, "67 años"),
          (1962, "67 años"), (1963, "67 años"), (1965, "67 años"), (1968, "67 años"), (1970, "67 años")]
def reel_edad(t, dur):
    bg = NAVY; im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
    brand(d, bg, WHITE, t, dur)
    para(d, W / 2, 300, "¿A qué edad te jubilas?", 76, WHITE, alpha=seg(t, 0, .6), bg=bg)
    text(d, (W / 2, 520), "Busca tu año de nacimiento 👇".replace(" 👇", ""), 40, GOLD, False, alpha=seg(t, .4, 1), bg=bg)
    # carrusel de años que se desliza
    pos = min(len(EDADES) - 1, max(0.0, (t - 1.2) * 1.15))
    for i, (yr, ed) in enumerate(EDADES):
        off = i - pos
        if abs(off) > 1.6: continue
        y = 900 + off * 190; k = 1 - min(1, abs(off) / 1.6)
        big = abs(off) < .5
        if big: d.rounded_rectangle((90, y - 85, W - 90, y + 85), 30, fill=NAVY2)
        text(d, (250, y), str(yr), 70 if big else 54, WHITE, alpha=k, bg=NAVY2 if big else bg)
        text(d, (680, y), ed, 46 if big else 36, GOLD if big else WHITE, alpha=k, bg=NAVY2 if big else bg)
    k = seg(t, 9.5, 10.3)
    if k > 0:
        d.rectangle((0, 1250, W, 1520), fill=mix(bg, GREEN, k))
        para(d, W / 2, 1310, "¿Tienes 38 años y 6 meses cotizados? Te jubilas a los 65", 46, WHITE, 940, alpha=k, bg=GREEN)
    return im

# ---------- Reel 2: barra de porcentaje según años cotizados ----------
def reel_porcentaje(t, dur):
    bg = CREAM; im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
    brand(d, bg, NAVY, t, dur)
    para(d, W / 2, 330, "¿Cuánta pensión te quedará según lo que has cotizado?", 64, NAVY, 960, alpha=seg(t, 0, .6), bg=bg)
    p = seg(t, 1.5, 9)
    years = 15 + p * 22; pct = 50 + p * 50
    x0, x1, y0 = 120, W - 120, 860
    d.rounded_rectangle((x0, y0, x1, y0 + 120), 60, fill=(225, 220, 210))
    col = mix(RED, GREEN, p)
    d.rounded_rectangle((x0, y0, x0 + max(120, (x1 - x0) * pct / 100), y0 + 120), 60, fill=col)
    text(d, (W / 2, 720), f"{pct:.0f} %", 150, col, bg=bg)
    text(d, (W / 2, 1080), f"{years:.0f} años cotizados", 62, NAVY, bg=bg)
    text(d, (W / 2, 1160), "de tu base reguladora", 40, NAVY, False, bg=bg)
    for yy, lab in [(15, "15 años → 50 %"), (37, "37 años → 100 %")]:
        k = seg(t, 2 if yy == 15 else 9, 2.6 if yy == 15 else 9.6)
        text(d, (W / 2, 1300 if yy == 15 else 1380), lab, 46, NAVY2, alpha=k, bg=bg)
    para(d, W / 2, 1480, "Con menos de 15 años no hay pensión contributiva", 36, RED, 900, False, alpha=seg(t, 10, 10.6), bg=bg)
    return im

# ---------- Reel 3: gráfico de líneas «¿compensa jubilarse antes?» ----------
def reel_compensa(t, dur):
    bg = WHITE; im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
    brand(d, bg, NAVY, t, dur)
    para(d, W / 2, 300, "¿Compensa jubilarse 2 años antes?", 66, NAVY, 960, alpha=seg(t, 0, .6), bg=bg)
    text(d, (W / 2, 470), "Dinero acumulado (ejemplo con recorte del 15 %)", 32, NAVY, False, alpha=seg(t, .5, 1), bg=bg)
    gx0, gx1, gy0, gy1 = 130, 980, 560, 1360
    d.line((gx0, gy1, gx1, gy1), fill=NAVY, width=4); d.line((gx0, gy0, gx0, gy1), fill=NAVY, width=4)
    A0, A1 = 65, 85
    def acum(age, start, f): return max(0, age - start) * f
    vmax = acum(A1, 65, .85)
    def P(age, v): return gx0 + (age - A0) / (A1 - A0) * (gx1 - gx0), gy1 - v / vmax * (gy1 - gy0)
    for a in range(65, 86, 5): text(d, (P(a, 0)[0], gy1 + 40), str(a), 32, NAVY, False)
    prog = seg(t, 1.5, 9)
    amax = A0 + prog * (A1 - A0)
    for start, f, col, lab in [(65, .85, RED, "A los 65 (con recorte)"), (67, 1.0, GREEN, "A los 67 (pensión entera)")]:
        pts = [P(a / 10, acum(a / 10, start, f)) for a in range(A0 * 10, int(amax * 10) + 1)]
        if len(pts) > 1: d.line(pts, fill=col, width=10, joint="curve")
    text(d, (gx0 + 20, 1450), "● A los 65, con recorte", 36, RED, anchor="lm", alpha=seg(t, 1.5, 2), bg=bg)
    text(d, (gx0 + 20, 1510), "● A los 67, pensión entera", 36, GREEN, anchor="lm", alpha=seg(t, 1.5, 2), bg=bg)
    cross = 67 / (1 - .85)  # años en que se igualan: 65+? -> f*(a-65)=a-67
    ac = (67 - .85 * 65) / (1 - .85)
    k = seg(t, 9.2, 9.8)
    if k > 0:
        x, y = P(ac, acum(ac, 67, 1)); r = 26 * k
        d.ellipse((x - r, y - r, x + r, y + r), fill=GOLD)
        d.rounded_rectangle((x - 420, y - 200, x + 40, y - 60), 20, fill=NAVY)
        text(d, (x - 190, y - 130), f"A los {ac:.0f} ya pierdes", 34, WHITE, alpha=k, bg=NAVY)
    return im

# ---------- Reel 4: quiz verdadero/falso ----------
def reel_quiz(t, dur):
    reveal = t > 6.5
    bg = (RED if reveal else NAVY); im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
    brand(d, bg, WHITE, t, dur)
    text(d, (W / 2, 330), "¿VERDADERO O FALSO?", 64, GOLD, alpha=seg(t, 0, .5), bg=bg)
    para(d, W / 2, 560, "«Si me jubilo antes, el recorte de la pensión se acaba cuando cumplo los 67»", 58, WHITE, 940, alpha=seg(t, .4, 1.2), bg=bg)
    if not reveal:
        n = 3 - int((t - 2.5) // 1.33) if t > 2.5 else 3
        if t > 2.5: text(d, (W / 2, 1120), str(max(1, n)), 260, GOLD)
    else:
        k = seg(t, 6.5, 7)
        text(d, (W / 2, 1060), "FALSO", 180, WHITE, alpha=k, bg=bg)
        para(d, W / 2, 1260, "El recorte (hasta un 21 %) es para siempre.", 48, WHITE, 940, alpha=seg(t, 7.3, 8), bg=bg)
    return im

# ---------- Reel 5: 3 datos rápidos en tarjetas ----------
DATOS = [("4 %", "más de pensión por cada año que retrasas la jubilación"),
         ("7,5 días", "tardó de media la Seguridad Social en resolver una jubilación (julio 2026)"),
         ("33 años", "cotizados para jubilarte hasta 4 años antes si te despiden")]
def reel_datos(t, dur):
    bg = (240, 244, 250); im = Image.new("RGB", (W, H), bg); d = ImageDraw.Draw(im)
    brand(d, bg, NAVY, t, dur)
    para(d, W / 2, 300, "3 datos de la jubilación que casi nadie sabe", 62, NAVY, 960, alpha=seg(t, 0, .6), bg=bg)
    for i, (big, small) in enumerate(DATOS):
        st = 1.2 + i * 3.2; k = seg(t, st, st + .6)
        if k <= 0: continue
        y = 640 + i * 330; x = (1 - k) * W
        d.rounded_rectangle((80 + x, y, W - 80 + x, y + 290), 36, fill=WHITE, outline=(210, 220, 235), width=3)
        d.ellipse((120 + x, y + 30, 200 + x, y + 110), fill=NAVY2)
        text(d, (160 + x, y + 70), str(i + 1), 44, WHITE)
        text(d, (240 + x, y + 72), big, 76, GREEN, anchor="lm")
        for j, ln in enumerate(wrap(d, small, 36, 800, False)):
            text(d, (130 + x, y + 160 + j * 46), ln, 36, NAVY, False, anchor="lm")
    return im

REELS = [("01-edad-ruleta", reel_edad, 14), ("02-porcentaje-barra", reel_porcentaje, 14),
         ("03-compensa-grafico", reel_compensa, 14), ("04-quiz-verdadero-falso", reel_quiz, 12),
         ("05-tres-datos", reel_datos, 14)]

if __name__ == "__main__":
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "salida"); os.makedirs(out, exist_ok=True)
    for name, fn, dur in REELS:
        path = os.path.join(out, name + ".mp4")
        p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                              "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20", "-movflags", "+faststart", path], stdin=subprocess.PIPE)
        for f in range(dur * FPS): p.stdin.write(fn(f / FPS, dur).tobytes())
        p.stdin.close(); p.wait(); print("ok", path)
