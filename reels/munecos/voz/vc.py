import sys, torch, torchaudio
from chatterbox.vc import ChatterboxVC
vc = ChatterboxVC.from_pretrained(device="cpu")
src, ref = sys.argv[1], sys.argv[2]
for out in sys.argv[3:4]:
    w = vc.generate(src, target_voice_path=ref)
    torchaudio.save(out, w, vc.sr); print("ok", out)
