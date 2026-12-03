"""Locución con la voz oficial (clon, Chatterbox Multilingual, licencia MIT; local, gratis e ilimitada).
Párrafo a párrafo, hasta 3 tomas; Whisper (MIT) elige la que dice el texto exacto.
Uso: python locutar_clon.py <carpeta-con-guiones.json> [id ...]  -> <carpeta>/audio/<id>.mp3
     python locutar_clon.py --texto "..." salida.mp3
"""
import sys, os, re, json, difflib, subprocess, tempfile
import torch, torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel
from num2words import num2words

AQUI = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(AQUI, "voz-oficial-ref.wav")
PARAMS = dict(exaggeration=0.7, cfg_weight=0.5)
PAUSA_PARRAFO = 0.6
CADENA = "rubberband=pitch=1.056:formant=preserved,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=150,loudnorm=I=-16:TP=-1.5:LRA=8"
tts = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
asr = WhisperModel("small", device="cpu", compute_type="int8")
SR = tts.sr

def norm(s):
    s = re.sub(r"(\d)\.(\d{3})", r"\1\2", s); s = re.sub(r"(\d+),(\d+)", r"\1 coma \2", s)
    s = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="es") + " ", s)
    s = s.lower().replace("%", " por ciento ").replace("€", " euros ")
    return " ".join(re.sub(r"[^a-záéíóúüñ ]", " ", s).split())

def recorta(w):
    e = w.abs().squeeze(); idx = (e > 0.01).nonzero()
    if len(idx) == 0: return w
    return w[:, max(0, idx[0].item() - int(.03 * SR)): idx[-1].item() + int(.1 * SR)]

def toma(texto):
    best = None
    for k in range(3):
        torch.manual_seed(7 + k)
        w = recorta(tts.generate(texto, language_id="es", audio_prompt_path=REF, **PARAMS))
        with tempfile.NamedTemporaryFile(suffix=".wav") as f:
            torchaudio.save(f.name, w, SR)
            oido = " ".join(s.text for s in asr.transcribe(f.name, language="es", beam_size=5)[0])
        sc = difflib.SequenceMatcher(None, norm(texto), norm(oido)).ratio()
        if best is None or sc > best[0]: best = (sc, w, oido)
        if sc > .96: break
    return best

def trozos(par):
    # frases cortas juntas; párrafos largos en trozos de ~200 caracteres (el modelo va mejor así)
    fr = [f for f in re.split(r"(?<=[.?!])\s+", par.strip()) if f]; out = []
    for f in fr:
        if out and (len(out[-1]) < 60 or len(out[-1]) + len(f) < 200): out[-1] += " " + f
        else: out.append(f)
    return out

def locuta(texto, salida):
    partes, inf = [], []
    for par in [p for p in texto.split("\n\n") if p.strip()]:
        for i, t in enumerate(trozos(par)):
            s, w, oido = toma(t); inf.append((s, t, oido)); partes += [w, torch.zeros(1, int(.25 * SR))]
        partes[-1] = torch.zeros(1, int(PAUSA_PARRAFO * SR))
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        torchaudio.save(f.name, torch.cat(partes[:-1], dim=1), SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f.name, "-af", CADENA, "-ar", "44100", "-b:a", "160k", salida], check=True)
    print(f"ok {salida} · peor trozo {min(x[0] for x in inf):.2f}")
    for s, t, o in inf:
        if s < .9: print(f"   REVISAR {s:.2f}: «{t}» → oído: «{o.strip()}»")

if __name__ == "__main__":
    if sys.argv[1] == "--texto": locuta(sys.argv[2], sys.argv[3]); sys.exit()
    sem, ids = sys.argv[1], set(sys.argv[2:]); os.makedirs(f"{sem}/audio", exist_ok=True)
    for g in json.load(open(f"{sem}/guiones.json")):
        out = f"{sem}/audio/{g['id']}.mp3"
        if (ids and g["id"] not in ids) or (not ids and os.path.exists(out)): continue
        locuta(g["voz"], out)
