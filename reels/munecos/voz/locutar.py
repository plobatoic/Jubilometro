"""Locuta los guiones de una semana con la voz clonada del usuario (XTTS v2, sin créditos).
Requisitos (una vez): pip install coqui-tts   (descarga el modelo, ~2 GB)
Uso: python3 reels/munecos/voz/locutar.py reels/munecos/voz/muestra.wav reels/semana-02
Genera <semana>/audio/<id>.mp3 para cada guion que aún no tenga audio.
"""
import json, os, subprocess, sys
from TTS.api import TTS

muestra, semana = sys.argv[1], sys.argv[2]
tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2")
os.makedirs(f"{semana}/audio", exist_ok=True)
for g in json.load(open(f"{semana}/guiones.json")):
    mp3 = f"{semana}/audio/{g['id']}.mp3"
    if os.path.exists(mp3):
        continue
    partes = []
    for i, parrafo in enumerate(g["voz"].split("\n\n")):
        wav = f"/tmp/{g['id']}-{i}.wav"
        tts.tts_to_file(text=parrafo, speaker_wav=muestra, language="es", file_path=wav)
        partes.append(wav)
    # Une los párrafos con una pausa de 0,5 s (el render detecta los cortes de plano por esas pausas)
    lista = "/tmp/lista.txt"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.5", "/tmp/pausa.wav"], check=True)
    with open(lista, "w") as f:
        for j, w in enumerate(partes):
            f.write(f"file '{w}'\n")
            if j < len(partes) - 1:
                f.write("file '/tmp/pausa.wav'\n")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista,
                    "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "44100", "-b:a", "160k", mp3], check=True)
    print("ok", mp3)
