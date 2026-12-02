"""Transcribe audios generados para comprobar que dicen el texto. Uso: python revisar.py a.wav [b.wav ...]"""
import sys
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
for f in sys.argv[1:]:
    segs, _ = m.transcribe(f, language="es", beam_size=5)
    print(f, "→", " ".join(s.text.strip() for s in segs))
