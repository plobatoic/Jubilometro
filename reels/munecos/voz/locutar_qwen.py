"""Voz oficial de Jubilómetro: Qwen3-TTS (Apache 2.0), voz «Qwen A» reproducida con el modelo base
a partir de voz-qwen-A.wav, para que suene igual en todos los reels. Local, gratis e ilimitada.
Párrafo a párrafo, hasta 3 tomas; Whisper elige la que dice el texto exacto.
Uso: python locutar_qwen.py <carpeta-con-guiones.json> [id ...]  -> <carpeta>/audio/<id>.mp3
     Un párrafo que termina en «[pausa]» deja 2,8 s de silencio después (cuenta atrás de los juegos).
"""
import sys, os, re, json, difflib, subprocess, tempfile
import numpy as np, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel

AQUI = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(AQUI, os.environ.get("REF_VOZ", "voz-padre.wav"))  # voz del padre (no se sube a git)
REF_TXT = os.environ.get("REF_TXT_VOZ", "Si tienes cincuenta y dos años o más y estás en paro, hay un subsidio que te paga hasta que te jubilas. Y encima cotiza por ti. Son cuatrocientos ochenta euros al mes en dos mil veintiséis y dura hasta tu edad ordinaria.")  # 9-12-2026: texto corregido (antes acababa en «de», que no se oye en la grabación, y la voz lo arrastraba al empezar)
PAUSA, PAUSA_LARGA = 0.6, 2.8
GEN = json.loads(os.environ.get("GEN_VOZ", '{"temperature": 0.7, "top_p": 0.85}'))  # 9-12-2026: voz «D» elegida por el usuario (más estable)
TOMAS = int(os.environ.get("TOMAS_VOZ", 3))  # 9-12-2026: 3 tomas por párrafo (antes 5), más rápido; la comprobación con Whisper sigue
CADENA = os.environ.get("CADENA_VOZ", "highpass=f=60,equalizer=f=180:t=q:w=1:g=1.5,equalizer=f=4500:t=q:w=1.5:g=-2.5,lowpass=f=10500,acompressor=threshold=-22dB:ratio=1.5:attack=20:release=200,loudnorm=I=-15:TP=-1.5:LRA=11")  # 9-12-2026: filtro cálido de la voz «D» (sin reductor de ruido ni brillo: sonaba metálica)
tts = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-Base", device_map="cpu", dtype=torch.float32)
sys.path.insert(0, AQUI)
from faster_whisper import WhisperModel
from num2words import num2words
asr = WhisperModel("small", device="cpu", compute_type="int8")
prompt = tts.create_voice_clone_prompt(ref_audio=REF, ref_text=REF_TXT) if hasattr(tts, "create_voice_clone_prompt") else None

def norm(s):
    s = re.sub(r"(\d)\.(\d{3})", r"\1\2", s); s = re.sub(r"(\d+),(\d+)", r"\1 coma \2", s)
    s = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="es") + " ", s)
    s = s.lower().replace(".com", " punto com").replace("%", " por ciento ").replace("€", " euros ")
    return " ".join(re.sub(r"[^a-záéíóúüñ ]", " ", s).split())

def recorta(a, sr):
    i = np.nonzero(np.abs(a) > 0.01)[0]
    if len(i) == 0: return a
    a = a[max(0, i[0] - int(.15 * sr)): i[-1] + int(.15 * sr)].copy()  # margen amplio: no comerse la primera consonante
    n = int(.015 * sr); a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n)
    return a

def toma(texto):
    best = None
    for k in range(TOMAS):
        torch.manual_seed(7 + k)
        kw = dict(voice_clone_prompt=prompt) if prompt is not None else dict(ref_audio=REF, ref_text=REF_TXT)
        w, sr = tts.generate_voice_clone(text=texto, language="Spanish", **kw, **GEN)
        a = recorta(np.asarray(w[0], dtype=np.float32), sr)
        with tempfile.NamedTemporaryFile(suffix=".wav") as f:
            sf.write(f.name, a, sr); oido = " ".join(s.text for s in asr.transcribe(f.name, language="es")[0])
        sc = difflib.SequenceMatcher(None, norm(texto), norm(oido)).ratio()
        t0, o0 = norm(texto).split()[:3], norm(oido).split()[:3]
        if t0 != o0: sc -= .05  # el arranque tiene que oírse exacto: es donde la voz suele fallar
        if best is None or sc > best[0]: best = (sc, a, sr, oido)
        if sc > .97: break
    return best

def locuta(texto, salida):
    partes, inf, sr = [], [], 24000
    for par in [p.strip() for p in texto.split("\n\n") if p.strip()]:
        larga = par.endswith("[pausa]"); par = par.replace("[pausa]", "").strip()
        s, a, sr, o = toma(par); inf.append((s, par, o))
        partes += [a, np.zeros(int((PAUSA_LARGA if larga else PAUSA) * sr), dtype=np.float32)]
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        sf.write(f.name, np.concatenate(partes[:-1]), sr)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f.name, "-af", CADENA, "-ar", "44100", "-b:a", "192k", salida], check=True)
    print(f"ok {salida} · peor párrafo {min(x[0] for x in inf):.2f}")
    for s, p, o in inf:
        if s < .9: print(f"   REVISAR {s:.2f}: «{p}» → oído: «{o.strip()}»")

if __name__ == "__main__":
    sem, ids = sys.argv[1], set(sys.argv[2:]); os.makedirs(f"{sem}/audio", exist_ok=True)
    for g in json.load(open(f"{sem}/guiones.json")):
        out = f"{sem}/audio/{g['id']}.mp3"
        if (ids and g["id"] not in ids) or (not ids and os.path.exists(out)): continue
        locuta(g["voz"], out)
