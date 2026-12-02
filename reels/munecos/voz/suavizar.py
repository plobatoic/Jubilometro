"""Suaviza el rasgado en el ataque de cada palabra: atenúa los agudos (>3,5 kHz) solo
en los primeros ~50 ms tras cada subida brusca de energía. Uso: python suavizar.py in.wav out.wav"""
import sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
x, sr = sf.read(sys.argv[1]); x = x.astype(np.float64)
lp = sosfiltfilt(butter(4, 3500, 'low', fs=sr, output='sos'), x)        # versión sin agudos
e = np.sqrt(np.convolve(x**2, np.ones(int(.01*sr))/int(.01*sr), 'same')) + 1e-6
sube = np.maximum(0, np.diff(np.log(e), prepend=0)) * sr / 100         # ritmo de subida de energía
g = np.clip(sube / 0.35, 0, 1)                                          # 1 = ataque fuerte
k = int(.05*sr); g = np.convolve(g, np.ones(k)/k*3, 'full')[:len(x)]    # dura ~50 ms tras el ataque
g = np.clip(g, 0, 0.85)
y = (1 - g) * x + g * lp
sf.write(sys.argv[2], y, sr)
