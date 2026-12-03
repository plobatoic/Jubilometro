import torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
m = Qwen3TTSModel.from_pretrained("Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign", device_map="cpu", dtype=torch.float32)
T = "¿Sabías que tu pensión de diciembre puede llegar antes de lo que crees? La mayoría de los bancos la adelantan, y llega entre el veintidós y el veintiséis del mismo mes."
d = "Hombre de unos cuarenta años nacido y criado en Madrid, España. Habla español de España con acento castellano peninsular auténtico: distingue la ce y la zeta, sin ningún rasgo latinoamericano. Voz masculina cálida, con cuerpo y segura. Tono de presentador de vídeos virales: engancha, sonríe al hablar, sube la entonación en las preguntas y remarca las cifras. Ritmo ágil pero claro, dicción perfecta."
for k in ("A2","A3"):
    w, sr = m.generate_voice_design(text=T, instruct=d, language="Spanish"); sf.write(f"qwen-{k}.wav", w[0], sr); print("ok", k)
