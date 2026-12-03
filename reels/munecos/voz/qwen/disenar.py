import sys, time, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
print("idiomas:", m.get_supported_languages())
T = "¿Sabías que tu pensión de diciembre puede llegar antes de lo que crees? La mayoría de los bancos la adelantan, y llega entre el veintidós y el veintiséis del mismo mes."
V = {
 "A": "Hombre de unos cuarenta años de Madrid, España, con acento castellano peninsular marcado (pronuncia la z y la c como en España). Voz cálida, cercana y segura, con energía de presentador de reels: ritmo ágil, entonación muy expresiva, enfatiza las cifras y las sorpresas. Dicción muy clara.",
 "B": "Mujer de unos treinta y cinco años de España, acento castellano peninsular. Voz clara, simpática y enérgica, como una divulgadora de redes sociales que engancha desde la primera frase. Entonación viva y natural, dicción impecable.",
 "C": "Hombre maduro de unos cincuenta y cinco años, español de España con acento castellano. Voz grave, cálida y de confianza, como un periodista de radio veterano. Ritmo pausado pero con energía, entonación natural y expresiva, dicción perfecta.",
}
for k, d in V.items():
    t = time.time(); wavs, sr = m.generate_voice_design(text=T, instruct=d, language="Spanish")
    sf.write(f"qwen-{k}.wav", wavs[0], sr); print("ok", k, round(time.time()-t), "s", round(len(wavs[0])/sr,1), "s audio")
