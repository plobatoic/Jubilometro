"""Locución con la voz propia de Jubilómetro (Chatterbox Multilingual, MIT; revisión con Whisper, MIT).
Frase a frase, varias tomas por frase; Whisper elige la que mejor dice el texto.
Uso: python locutar.py <semana-dir> [id ...]   -> <semana>/audio/<id>.mp3
     python locutar.py --texto "..." salida.mp3
"""
import sys, os, re, json, difflib, subprocess, tempfile
import torch, torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel
from num2words import num2words

AQUI = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(AQUI, "voz-jubilometro.wav")
TOMAS, PARAMS = 3, dict(exaggeration=0.55, cfg_weight=0.4, temperature=0.7, repetition_penalty=1.8, min_p=0.05)
PAUSA_FRASE, PAUSA_PARRAFO = 0.22, 0.55   # el render corta de plano en pausas >= 0.35 s
CADENA = "highpass=f=70,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1:g=2,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=150,loudnorm=I=-16:TP=-1.5:LRA=8"

tts = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
asr = WhisperModel("small", device="cpu", compute_type="int8")
SR = tts.sr

def norm(s):
    s = re.sub(r"(\d)\.(\d{3})", r"\1\2", s)                      # 1.780 -> 1780
    s = re.sub(r"(\d+),(\d+)", r"\1 coma \2", s)                   # 7,5 -> 7 coma 5
    s = re.sub(r"\d+", lambda m: " " + num2words(int(m.group()), lang="es") + " ", s)
    s = s.lower().replace("%", " por ciento ").replace("€", " euros ")
    s = re.sub(r"[^a-záéíóúüñ ]", " ", s)
    return " ".join(s.split())

def recorta(w):
    # quita silencio inicial y final de una toma
    e = w.abs().squeeze()
    idx = (e > 0.01).nonzero()
    if len(idx) == 0: return w
    a, b = max(0, idx[0].item() - int(.03 * SR)), min(len(e), idx[-1].item() + int(.08 * SR))
    return w[:, a:b]

def mejor_toma(frase):
    best = None
    for k in range(TOMAS):
        torch.manual_seed(1000 + k)
        w = recorta(tts.generate(frase, language_id="es", audio_prompt_path=REF, **PARAMS))
        with tempfile.NamedTemporaryFile(suffix=".wav") as f:
            torchaudio.save(f.name, w, SR)
            segs, _ = asr.transcribe(f.name, language="es", beam_size=5)
            oido = " ".join(s.text for s in segs)
        score = difflib.SequenceMatcher(None, norm(frase), norm(oido)).ratio()
        dur = w.shape[1] / SR
        cps = len(frase) / max(dur, .1)          # caracteres por segundo
        if cps < 9 or cps > 19: score -= .15      # demasiado lenta o atropellada
        if best is None or score > best[0]: best = (score, w, oido)
        if score > .97: break
    return best

def locuta(texto, salida):
    trozos, informe = [], []
    for i, par in enumerate(texto.split("\n\n")):
        frases = []
        for f in [f for f in re.split(r"(?<=[.?!])\s+", par.strip()) if f]:
            if frases and (len(frases[-1]) < 40 or len(f) < 20):
                frases[-1] += " " + f      # junta frases cortas: mejor entonación y evita fallos
            else:
                frases.append(f)
        for j, fr in enumerate(frases):
            s, w, oido = mejor_toma(fr)
            informe.append((round(s, 3), fr, oido))
            trozos.append(w)
            pausa = PAUSA_PARRAFO if j == len(frases) - 1 else PAUSA_FRASE
            trozos.append(torch.zeros(1, int(pausa * SR)))
    wav = torch.cat(trozos[:-1], dim=1)
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        torchaudio.save(f.name, wav, SR)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", f.name, "-af", CADENA, "-ar", "44100", "-b:a", "192k", salida], check=True)
    peor = min(x[0] for x in informe)
    print(f"ok {salida} · peor frase {peor:.2f}")
    for s, fr, oido in informe:
        if s < .9: print(f"   REVISAR {s:.2f}: «{fr}» → oído: «{oido.strip()}»")
    return informe

if __name__ == "__main__":
    if sys.argv[1] == "--texto":
        locuta(sys.argv[2], sys.argv[3]); sys.exit()
    sem = sys.argv[1]; ids = set(sys.argv[2:])
    os.makedirs(f"{sem}/audio", exist_ok=True)
    for g in json.load(open(f"{sem}/guiones.json")):
        out = f"{sem}/audio/{g['id']}.mp3"
        if (ids and g["id"] not in ids) or (not ids and os.path.exists(out)): continue
        locuta(g["voz"], out)
