import time, soundfile as sf
from voxcpm import VoxCPM
m = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
T = "¿Sabías que tu pensión de diciembre puede llegar antes de lo que crees? La mayoría de los bancos la adelantan, y llega entre el veintidós y el veintiséis del mismo mes."
V = {
 "1": "Hombre español de Madrid de unos cuarenta años, acento castellano de España, voz cálida y segura, presentador de redes sociales con energía, entonación muy expresiva",
 "2": "Locutor de radio español de unos cincuenta años, acento castellano peninsular, voz grave y cercana, natural y con mucha confianza",
}
for k, d in V.items():
    t = time.time(); wav = m.generate(text=f"({d}){T}", cfg_value=2.0, inference_timesteps=10)
    sf.write(f"vox-{k}.wav", wav, m.tts_model.sample_rate); print("ok", k, round(time.time()-t), "s")
