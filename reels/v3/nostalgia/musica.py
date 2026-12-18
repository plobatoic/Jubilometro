"""Sintonía propia (estilo dibujos de la tele de los 80, melodía original), efectos suaves y mezcla final.
Uso: python3 musica.py <carpeta-del-reel>   (lee eventos.json y voz.mp3; escribe mezcla.wav)
"""
import sys, os, json, subprocess
import numpy as np

SR = 44100
d = sys.argv[1]
ev = json.load(open(os.path.join(d, "eventos.json")))
DUR = ev["duracion"]
VOFF = 1.45
rng = np.random.default_rng(7)


def carga(f):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-ar", str(SR), "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def env(n, a=.005, r=.08, s=1.0):
    e = np.ones(n) * s
    na, nr = int(a * SR), int(r * SR)
    if na: e[:na] = np.linspace(0, s, na)
    if nr and nr < n: e[-nr:] *= np.linspace(1, 0, nr)
    return e


def nota(nombre):
    m = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
    n = nombre.replace("b", "")
    semi = m[n[0]] - (1 if "b" in nombre[1:] else 0)
    return 440 * 2 ** ((semi + 12 * (int(n[-1]) + 1) - 69) / 12)


def pulso(f, dur, duty=.25, vol=.3):
    n = int(dur * SR); t = np.arange(n) / SR
    vib = 1 + .004 * np.sin(2 * np.pi * 5.5 * t) * np.clip(t * 4, 0, 1)
    ph = np.cumsum(f * vib / SR) % 1
    w = np.where(ph < duty, 1.0, -1.0) * vol
    # suaviza un poco el cuadrado (filtro de un polo)
    out = np.zeros(n); acc = 0.0; k = .35
    for i in range(0, n, 1):
        acc += k * (w[i] - acc); out[i] = acc
    return out * env(n, .01, .06, 1)


def glock(f, dur, vol=.25):
    n = int(max(dur, .9) * SR); t = np.arange(n) / SR
    w = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 14))
    return w * np.exp(-t * 4.5) * vol


def triangulo(f, dur, vol=.35):
    n = int(dur * SR); t = np.arange(n) / SR
    ph = (f * t) % 1
    return (4 * np.abs(ph - .5) - 1) * vol * env(n, .005, .05)


def pad(fs, dur, vol=.08):
    n = int(dur * SR); t = np.arange(n) / SR
    w = sum(np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t) + .15 * np.sin(2 * np.pi * 3 * f * t) for f in fs)
    return w / len(fs) * vol * env(n, .08, .2)


def bombo(vol=.6):
    n = int(.25 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 14) * vol


def caja(vol=.18):
    n = int(.18 * SR); t = np.arange(n) / SR
    r = rng.standard_normal(n)
    r = np.convolve(r, np.ones(4) / 4, "same")
    return (r * .8 + .4 * np.sin(2 * np.pi * 190 * t)) * np.exp(-t * 22) * vol


def charles(vol=.05):
    n = int(.05 * SR); r = rng.standard_normal(n); r = r - np.convolve(r, np.ones(3) / 3, "same")
    return r * np.exp(-np.arange(n) / SR * 70) * vol


def pon(buf, x, t):
    i = int(t * SR)
    if i >= len(buf): return
    x = x[: len(buf) - i]; buf[i: i + len(x)] += x


# ---------- sintonía (melodía original) ----------
BPM = 132; B = 60 / BPM
ACORDES = [["F3", "A3", "C4"], ["D3", "F3", "A3"], ["Bb2", "D3", "F3"], ["C3", "E3", "G3"],
           ["F3", "A3", "C4"], ["D3", "F3", "A3"], ["G3", "Bb3", "D4", "C3", "E3", "G3"], ["F3", "A3", "C4"]]
BAJOS = ["F2", "D2", "Bb1", "C2", "F2", "D2", "G2", "F2"]
MELODIA = [[("C5", 1), ("A4", .5), ("C5", .5), ("F5", 1.5), ("E5", .5)],
           [("D5", 1), ("A4", .5), ("D5", .5), ("F5", 1), ("E5", 1)],
           [("D5", 1), ("Bb4", .5), ("D5", .5), ("G5", 1.5), ("F5", .5)],
           [("E5", 1), ("G5", 1), ("C5", 2)],
           [("C5", 1), ("A4", .5), ("C5", .5), ("F5", 1.5), ("G5", .5)],
           [("A5", 1), ("G5", .5), ("F5", .5), ("D5", 2)],
           [("Bb4", .5), ("D5", .5), ("G5", 1), ("E5", .5), ("G5", .5), ("C6", 1)],
           [("A5", 1), ("F5", 1), ("F5", 2)]]


def compas(buf, t0, k, lead=1.0, glk=0.0, bat=1.0, cuerdas=1.0):
    ac = ACORDES[k]
    if len(ac) == 6:
        pon(buf, pad([nota(x) for x in ac[:3]], 2 * B) * cuerdas, t0); pon(buf, pad([nota(x) for x in ac[3:]], 2 * B) * cuerdas, t0 + 2 * B)
    else:
        pon(buf, pad([nota(x) for x in ac], 4 * B) * cuerdas, t0)
    fb = nota(BAJOS[k])
    for i, (m, du) in enumerate([(1, .5), (2, .5), (1, .5), (2, .5), (1, .5), (2, .5), (1.5, .5), (2, .5)]):
        pon(buf, triangulo(fb * m, du * B * .9) * bat, t0 + i * .5 * B)
    for i in range(4):
        pon(buf, bombo() * bat, t0 + i * B) if i % 2 == 0 else pon(buf, caja() * bat, t0 + i * B)
    for i in range(8):
        pon(buf, charles() * bat, t0 + i * .5 * B)
    tt = t0
    for (n_, du) in MELODIA[k]:
        if lead: pon(buf, pulso(nota(n_), du * B * .92) * lead, tt)
        if glk: pon(buf, glock(nota(n_) * 2, du * B) * glk, tt)
        tt += du * B


musica = np.zeros(int((DUR + 1) * SR))
eventos = {e["tipo"]: e["t"] for e in ev["eventos"]}
t_fin = eventos["final"]
# arranque: dos compases a todo volumen con el campanilleo, desde la carta de ajuste
inicio = 0.55
fuerte = np.zeros_like(musica)
compas(fuerte, inicio, 0, lead=1, glk=.6)
compas(fuerte, inicio + 4 * B, 1, lead=1, glk=.6)
# cama bajo la voz: el bucle entero, sin melodía principal y con el campanilleo muy suave
cama = np.zeros_like(musica)
t = inicio + 8 * B; k = 2
while t < t_fin - 4 * B:
    compas(cama, t, k % 8, lead=0, glk=.25, bat=.8)
    t += 4 * B; k += 1
# final: los dos últimos compases a todo volumen y un acorde largo
fin_t = t_fin - .2
compas(fuerte, fin_t, 6, lead=1, glk=.7)
compas(fuerte, fin_t + 4 * B, 7, lead=1, glk=.7)
n = int(3 * SR); tt = np.arange(n) / SR
acorde = sum(np.sin(2 * np.pi * nota(x) * tt) for x in ["F3", "A3", "C4", "F4"]) / 4 * np.exp(-tt * 1.2) * .3
pon(fuerte, acorde, fin_t + 8 * B)

# envolvente de la música: fuerte al principio y al final, cama bajo la voz
tl = np.arange(len(musica)) / SR
g_fuerte = np.clip(1 - (tl - (VOFF + .1)) / .5, 0, 1)            # baja al entrar la voz
g_fuerte = np.maximum(g_fuerte, np.clip((tl - (fin_t - .1)) / .3, 0, 1))
musica = fuerte * g_fuerte * 1.0 + cama * .5
# corte limpio al final del vídeo
fade = np.clip((DUR - tl) / .6, 0, 1); musica *= fade

# ---------- efectos (suaves) ----------
fx = np.zeros_like(musica)


def ruido(n): return rng.standard_normal(n)


def paso_bajo(x, k):
    y = np.zeros_like(x); a = 0.0
    for i in range(len(x)): a += k * (x[i] - a); y[i] = a
    return y


for e in ev["eventos"]:
    t, tipo = e["t"], e["tipo"]
    if tipo == "clic":
        n = int(.04 * SR); pon(fx, ruido(n) * np.exp(-np.arange(n) / SR * 120) * .5, t)
        pon(fx, np.sin(2 * np.pi * 90 * np.arange(n) / SR) * np.exp(-np.arange(n) / SR * 60) * .5, t)
    elif tipo == "estatica":
        n = int(.55 * SR); x = paso_bajo(ruido(n), .5) * .12; x *= env(n, .01, .25); pon(fx, x, t)
    elif tipo == "sello":
        n = int(.25 * SR); tt = np.arange(n) / SR
        pon(fx, np.sin(2 * np.pi * (70 + 60 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 18) * .55, t)
        pon(fx, paso_bajo(ruido(n), .4) * np.exp(-tt * 40) * .25, t)
    elif tipo == "bajada":
        n = int(.6 * SR); tt = np.arange(n) / SR
        f = 520 * np.exp(-tt * 1.6); pon(fx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .02, .2) * .14, t)
    elif tipo == "tiza":
        n = int(.5 * SR); tt = np.arange(n) / SR
        x = ruido(n); x = x - paso_bajo(x, .3); am = (np.sin(2 * np.pi * 11 * tt) > -.2).astype(float)
        pon(fx, x * am * env(n, .02, .1) * .05, t)
    elif tipo == "campana":
        pon(fx, glock(nota("C6"), 1.2, .22), t); pon(fx, glock(nota("F6"), 1.2, .16), t + .09)
    elif tipo == "hoja":
        n = int(.45 * SR); tt = np.arange(n) / SR
        x = ruido(n); k = .05 + .5 * tt / tt[-1]; y = np.zeros(n); a = 0.0
        for i in range(n): a += k[i] * (x[i] - a); y[i] = a
        pon(fx, y * env(n, .05, .2) * .18, t)
    elif tipo == "monedas":
        for j, f in enumerate([2900, 3400, 3100]):
            pon(fx, glock(f / 2.76 * 1.0, .3, .05) * np.exp(-np.arange(int(.9 * SR)) / SR * 6)[: int(.9 * SR)], t + j * .07)
    elif tipo == "pop":
        n = int(.12 * SR); tt = np.arange(n) / SR
        pon(fx, np.sin(2 * np.pi * (300 + 900 * tt / tt[-1]) * tt) * np.exp(-tt * 30) * .3, t)
    elif tipo == "tic":            # contador de años pasando: tictac de cartón que se acelera
        n = int(.025 * SR); tt = np.arange(n) / SR
        golpe = (paso_bajo(ruido(n), .6) * .5 + np.sin(2 * np.pi * 1800 * tt) * .5) * np.exp(-tt * 260)
        tc = t
        for j in range(16):
            pon(fx, golpe * (.16 if j % 2 else .12), tc); tc += max(.055, .13 - j * .006)
    elif tipo == "paso":           # salto de dibujo: «boing» al despegar y golpecito al caer
        n = int(.28 * SR); tt = np.arange(n) / SR
        f = 180 + 520 * (tt / tt[-1]) ** .7 + 25 * np.sin(2 * np.pi * 18 * tt)
        pon(fx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, .01, .12) * .1, t - .3)
        m = int(.08 * SR); tm = np.arange(m) / SR
        pon(fx, np.sin(2 * np.pi * (110 + 80 * np.exp(-tm * 40)) * tm) * np.exp(-tm * 35) * .32, t)
    elif tipo == "impresora":      # impresora matricial de la caja de ahorros
        for a, dur in [(0, .55), (.75, .4)]:
            n = int(dur * SR); tt = np.arange(n) / SR
            x = paso_bajo(ruido(n), .7) * ((np.sin(2 * np.pi * 52 * tt) > .2).astype(float) * .8 + .2)
            x += np.sign(np.sin(2 * np.pi * 105 * tt)) * .08
            pon(fx, x * env(n, .01, .04) * .07, t + a)

# ---------- mezcla ----------
voz = carga(os.path.join(d, "voz.mp3"))
mezcla = np.zeros_like(musica)
pon(mezcla, voz, VOFF)
mezcla += musica * .32 + fx
mezcla = mezcla[: int(DUR * SR)]
import soundfile as sf
sf.write(os.path.join(d, "mezcla-cruda.wav"), mezcla.astype(np.float32), SR)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(d, "mezcla-cruda.wav"),
                "-af", "loudnorm=I=-14.5:TP=-1.8:LRA=11", "-ar", str(SR), os.path.join(d, "mezcla.wav")], check=True)
print("mezcla.wav lista")
