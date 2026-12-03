"""Locución con la voz oficial de Jubilómetro: Kokoro (Apache 2.0), voz «em_santa», pronunciación castellana.
Local y gratis. Se genera párrafo a párrafo; Whisper (MIT) comprueba cada párrafo y, si falla,
se repite con otra velocidad.
Uso: python locutar.py <semana-dir> [id ...]   -> <semana>/audio/<id>.mp3
     python locutar.py --texto "..." salida.mp3
"""
import sys, os, re, json, difflib, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro import KPipeline
from faster_whisper import WhisperModel
from num2words import num2words

VOZ, SR = os.environ.get("VOZ", "em_santa"), 24000
VELOCIDADES = (1.0, 0.96, 1.04)          # tomas alternativas si un párrafo sale mal
PAUSA_PARRAFO = 0.6                       # el render corta de plano en las pausas largas
CADENA = "highpass=f=70,equalizer=f=3500:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=150,loudnorm=I=-16:TP=-1.5:LRA=8"

tts = KPipeline(lang_code="e")
asr = WhisperModel("small", device="cpu", compute_type="int8")

def norm(s):
    s = re.sub(r"(\d)\.(\d{3})", r"\1\2", s)
    s = re.sub(r"(\d+),(\d+)", r"\1 coma \2", s)
    s = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="es") + " ", s)
    s = s.lower().replace("%", " por ciento ").replace("€", " euros ")
    s = re.sub(r"[^a-záéíóúüñ ]", " ", s)
    return " ".join(s.split())

def recorta(a):
    idx = np.nonzero(np.abs(a) > 0.01)[0]
    if len(idx) == 0: return a
    return a[max(0, idx[0] - int(.03 * SR)): idx[-1] + int(.1 * SR)]

def parrafo(texto):
    best = None
    for v in VELOCIDADES:
        a = recorta(np.concatenate([x.numpy() for _, _, x in tts(texto, voice=VOZ, speed=v)]))
        with tempfile.NamedTemporaryFile(suffix=".wav") as f:
            sf.write(f.name, a, SR)
            oido = " ".join(s.text for s in asr.transcribe(f.name, language="es", beam_size=5)[0])
        score = difflib.SequenceMatcher(None, norm(texto), norm(oido)).ratio()
        if best is None or score > best[0]: best = (score, a, oido)
        if score > .97: break
    return best

def locuta(texto, salida):
    trozos, informe = [], []
    for par in [p.strip() for p in texto.split("\n\n") if p.strip()]:
        s, a, oido = parrafo(par)
        informe.append((s, par, oido))
        trozos += [a, np.zeros(int(PAUSA_PARRAFO * SR), dtype=np.float32)]
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        sf.write(f.name, np.concatenate(trozos[:-1]), SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f.name, "-af", CADENA,
                        "-ar", "44100", "-b:a", "192k", salida], check=True)
    print(f"ok {salida} · peor párrafo {min(x[0] for x in informe):.2f}")
    for s, par, oido in informe:
        if s < .9: print(f"   REVISAR {s:.2f}: «{par}» → oído: «{oido.strip()}»")

if __name__ == "__main__":
    if sys.argv[1] == "--texto":
        locuta(sys.argv[2], sys.argv[3]); sys.exit()
    sem, ids = sys.argv[1], set(sys.argv[2:])
    os.makedirs(f"{sem}/audio", exist_ok=True)
    for g in json.load(open(f"{sem}/guiones.json")):
        out = f"{sem}/audio/{g['id']}.mp3"
        if (ids and g["id"] not in ids) or (not ids and os.path.exists(out)): continue
        locuta(g["voz"], out)
