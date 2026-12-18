"""Alineación precisa guion ↔ voz con Whisper (marcas de tiempo por palabra).
Uso: python3 alinear_whisper.py <voz.wav>  < palabras.json  > tiempos.json
  palabras.json: lista de textos dichos (uno por palabra del guion)
  salida: lista de [ini, fin] en segundos, una por palabra del guion.
Empareja letra a letra (texto normalizado) para que números, «punto com» o palabras unidas no descoloquen nada."""
import sys, json, re, difflib, unicodedata
from faster_whisper import WhisperModel

def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = s.replace("punto com", "com").replace(".com", "com")
    return re.sub(r"[^a-z0-9ñ]", "", s)

wav = sys.argv[1]
palabras = json.load(sys.stdin)
modelo = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = modelo.transcribe(wav, language="es", word_timestamps=True)
oidas = [(w.word, w.start, w.end) for s in segs for w in s.words]

# Cadenas de letras con el índice de palabra de cada letra
g_txt, g_idx = "", []
for i, p in enumerate(palabras):
    n = norm(p); g_txt += n; g_idx += [i] * len(n)
o_txt, o_idx = "", []
for j, (w, a, b) in enumerate(oidas):
    n = norm(w); o_txt += n; o_idx += [j] * len(n)

ini = [None] * len(palabras); fin = [None] * len(palabras)
sm = difflib.SequenceMatcher(None, g_txt, o_txt, autojunk=False)
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag not in ("equal", "replace"): continue
    for k in range(i2 - i1):
        gi = g_idx[i1 + k]
        oj = o_idx[min(j2 - 1, j1 + round(k * (j2 - j1) / max(1, i2 - i1)))]
        a, b = oidas[oj][1], oidas[oj][2]
        ini[gi] = a if ini[gi] is None else min(ini[gi], a)
        fin[gi] = b if fin[gi] is None else max(fin[gi], b)

# Palabras sin pareja: se reparten entre sus vecinas
n = len(palabras)
for i in range(n):
    if ini[i] is None:
        a = next((fin[k] for k in range(i - 1, -1, -1) if fin[k] is not None), 0.0)
        j = next((k for k in range(i + 1, n) if ini[k] is not None), None)
        b = ini[j] if j is not None else a + 0.3
        huecos = (j if j is not None else n) - i
        paso = max(0.05, (b - a) / (huecos + 1))
        ini[i] = a + paso * 0.2; fin[i] = ini[i] + paso * 0.8
# Monótono y sin solapes
for i in range(1, n):
    if ini[i] < ini[i - 1]: ini[i] = ini[i - 1] + 0.02
    if fin[i - 1] > ini[i]: fin[i - 1] = max(ini[i - 1] + 0.05, ini[i])
    if fin[i] <= ini[i]: fin[i] = ini[i] + 0.12
if sm.ratio() < 0.85: sys.exit(f"alineación whisper poco fiable (parecido {sm.ratio():.2f})")
print(json.dumps([[round(a, 3), round(b, 3)] for a, b in zip(ini, fin)]))
print(f"alineación whisper: {n} palabras, parecido {sm.ratio():.2f}", file=sys.stderr)
