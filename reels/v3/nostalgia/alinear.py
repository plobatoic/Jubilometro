"""Alinea el guion (con cifras) con la voz usando Whisper y escribe datos.json para la animación.
Uso: python3 alinear.py <carpeta-del-reel>   (lee guion.txt y voz.mp3)
"""
import sys, os, re, json, difflib, subprocess
import numpy as np
from faster_whisper import WhisperModel
from num2words import num2words

d = sys.argv[1]
guion = open(os.path.join(d, "guion.txt"), encoding="utf-8").read().strip()
voz = os.path.join(d, "voz.mp3")


def unidades(s):
    """Palabras habladas de un texto (las cifras se escriben en letra)."""
    s = s.replace("jubilometro.com", "jubilómetro punto com")
    s = re.sub(r"(\d)\.(\d{3})", r"\1\2", s)
    s = re.sub(r"(\d+),(\d+)", r"\1 coma \2", s)
    s = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="es") + " ", s)
    s = s.lower().replace(".com", " punto com").replace("%", " por ciento ").replace("€", " euros ")
    s = s.replace("á", "a").replace("é", "e").replace("í", "i").replace("ó", "o").replace("ú", "u")
    return re.sub(r"[^a-zñü ]", " ", s).split()


a = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", voz, "-ar", "16000", "-ac", "1", "-f", "s16le", "-"],
                                 capture_output=True, check=True).stdout, np.int16).astype(np.float32) / 32768
dur = len(a) / 16000
asr = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = asr.transcribe(a, language="es", word_timestamps=True)
oidas = []  # (unidad, t0, t1)
for s in segs:
    for w in s.words:
        us = unidades(w.word)
        if not us:
            continue
        paso = (w.end - w.start) / len(us)
        for i, u in enumerate(us):
            oidas.append((u, w.start + i * paso, w.start + (i + 1) * paso))

# fichas del guion: (párrafo, texto a mostrar, unidades)
fichas = []
for p, par in enumerate([x.strip() for x in guion.split("\n\n") if x.strip()]):
    for tok in [x for x in par.split(" ") if x]:  # no partir en el espacio duro de «85,18 %»
        fichas.append({"p": p, "txt": tok, "u": unidades(tok)})
plano = [(i, u) for i, f in enumerate(fichas) for u in f["u"]]
sm = difflib.SequenceMatcher(None, [u for _, u in plano], [o[0] for o in oidas], autojunk=False)
t_un = [None] * len(plano)
for bl in sm.get_matching_blocks():
    for k in range(bl.size):
        t_un[bl.a + k] = (oidas[bl.b + k][1], oidas[bl.b + k][2])
print(f"unidades emparejadas: {sum(x is not None for x in t_un)}/{len(plano)}")

# tiempo de cada ficha = el de su primera unidad emparejada; las que faltan se interpolan
for f in fichas:
    f["t0"] = None
for (i, _), t in zip(plano, t_un):
    if t is not None:
        if fichas[i]["t0"] is None:
            fichas[i]["t0"] = t[0]
        fichas[i]["t1"] = t[1]
conocidos = [k for k, f in enumerate(fichas) if f["t0"] is not None]
for k, f in enumerate(fichas):
    if f["t0"] is None:
        antes = max([c for c in conocidos if c < k], default=None)
        despues = min([c for c in conocidos if c > k], default=None)
        ta = fichas[antes]["t1"] if antes is not None else 0
        tb = fichas[despues]["t0"] if despues is not None else dur
        f["t0"] = ta + (tb - ta) * 0.3
        f["t1"] = ta + (tb - ta) * 0.7
        print("interpolada:", f["txt"])
for f in fichas:
    del f["u"]
    f["t0"] = round(f["t0"], 3)
    f["t1"] = round(f["t1"], 3)
json.dump({"dur": round(dur, 3), "fichas": fichas}, open(os.path.join(d, "datos.json"), "w"), ensure_ascii=False, indent=1)
print("datos.json listo · duración de la voz", round(dur, 2), "s")
