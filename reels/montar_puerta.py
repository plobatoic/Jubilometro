"""Monta el reel «La puerta» a partir de los frames de Blender.
Uso: python3 reels/montar_puerta.py <carpeta_frames>
"""
import glob, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
fr = sorted(glob.glob(os.path.join(sys.argv[1], "f_*.png")))
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "salida", "07-la-puerta-3d.mp4")
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"; FS = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)

def texto(im, k, t):
    if k <= 0: return im
    ov = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(ov)
    sh = Image.new("RGBA", (W, H)); ds = ImageDraw.Draw(sh)
    for dd, fill in ((ds, (0, 0, 0, int(160 * k))), (d, (255, 255, 255, int(255 * k)))):
        dd.text((W / 2, 520), "¿Cuándo se abre", font=ImageFont.truetype(FB, 78), fill=fill, anchor="mm")
        dd.text((W / 2, 620), "tu puerta?", font=ImageFont.truetype(FB, 78), fill=fill, anchor="mm")
    k2 = ease((t - 1.0) / .6)
    for dd, fill in ((ds, (0, 0, 0, int(160 * k2))), (d, (255, 255, 255, int(255 * k2)))):
        dd.text((W / 2, 1600), "jubilometro.com", font=ImageFont.truetype(FS, 62), fill=fill, anchor="mm")
    sh = sh.filter(ImageFilter.GaussianBlur(8))
    return Image.alpha_composite(Image.alpha_composite(im.convert("RGBA"), sh), ov).convert("RGB")

p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
n = len(fr); hold = 3 * FPS
for i in range(n + hold):
    im = Image.open(fr[min(i, n - 1)]).convert("RGB").resize((W, H), Image.LANCZOS)
    if i < 12: im = Image.blend(Image.new("RGB", (W, H)), im, i / 12)  # entrada desde negro
    t = (i - (n - 40)) / FPS
    im = texto(im, ease(t / .6), t)
    p.stdin.write(im.tobytes())
p.stdin.close(); p.wait(); print("ok", OUT)
