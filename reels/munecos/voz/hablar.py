"""Voz propia de Jubilómetro con Chatterbox Multilingual (licencia MIT, local, gratis).
Uso: python hablar.py <ref.wav> <salida.wav> "texto" [exageracion] [cfg]
"""
import sys, time, torch, torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
ref, out, texto = sys.argv[1], sys.argv[2], sys.argv[3]
ex = float(sys.argv[4]) if len(sys.argv) > 4 else 0.55
cfg = float(sys.argv[5]) if len(sys.argv) > 5 else 0.45
torch.manual_seed(7)
m = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
t = time.time()
wav = m.generate(texto, language_id="es", audio_prompt_path=ref, exaggeration=ex, cfg_weight=cfg)
torchaudio.save(out, wav, m.sr)
print("ok", out, round(time.time() - t, 1), "s")
