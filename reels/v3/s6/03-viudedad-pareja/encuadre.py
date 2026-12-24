# Cajas de cada escena del reel 03-viudedad-pareja (24-12-2026) para calcular las cámaras:
# python3 reels/v3/s6/03-viudedad-pareja/encuadre.py [escena…] → escribe camaras.mjs. Techo = fin de los textos de arriba + ~0,04.
import sys, os, re; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, busca_sin_solape
mun = lambda x, z, alto=3.2, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cab = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.5, x + 0.5, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"julia": mun(-0.8, 0.5, 3.3, 1.0), "luis": mun(1.2, 0.2, 3.3, 0.95)}, 0.38, 0.2, 0.2, []),
 "hijos": ({"maite": mun(0.75, -3.15, 3.3, 0.9), "julia": mun(-1.7, 0.4, 3.6, 0.95), "doc": caja(1.05, 2.45, 1.85, 3.65, -2.0, -1.8), "mos": caja(-3.1, 1.9, 0, 1.3, -2.8, -2.0)}, 0.44, -1.0, 0.0, []),
 "sinHijos": ({"luis": mun(-1.75, 0.6, 3.3, 0.9), "barras": caja(-0.75, 2.15, 0, 2.2, -1.1, -0.9)}, 0.48, 0.0, 0.3, []),
 "plazo": ({"sara": mun(-1.6, 0.6, 3.65, 0.9), "julia": mun(1.65, 0.45, 3.65, 0.95), "cal": caja(-0.8, 0.8, 0, 2.1, -1.0, -0.5)}, 0.52, 0.0, 0.0, []),
 "cuantia": ({"julia": mun(-1.6, 0.6, 3.6, 0.95), "sara": mun(1.65, 0.45, 3.3, 0.9), "ques": caja(-1.0, 1.0, 0, 1.75, -1.4, 0.6)}, 0.47, 0.0, 0.0, []),
 "pregunta": ({"luis": mun(-0.85, 0.45, 3.3), "julia": mun(1.0, 0.2, 3.25), "globo": caja(-0.85, 0.2, 3.0, 4.1, 0.2, 0.7)}, 0.37, 0.2, 0.0, []),
 "final": ({"sara": mun(-1.45, 0.0, 3.3, 0.8), "julia": mun(0.0, 0.45, 3.65, 0.8), "luis": mun(1.45, 0.0, 3.3, 0.8), "cS": cab(-1.45, 0.0), "cJ": cab(0.0, 0.45), "cL": cab(1.45, 0.0)}, 0.53, 0.2, 0.0, [("cS", "cJ"), ("cJ", "cL")]),
}
if __name__ == "__main__":
    dest = os.path.join(os.path.dirname(os.path.abspath(__file__)), "camaras.mjs")
    prev = dict(re.findall(r'^  (\w+): (\{.*\}),$', open(dest).read(), re.M)) if os.path.exists(dest) else {}
    for k in (sys.argv[1:] or ESC):
        el, techo, zc, cx0, pares = ESC[k]
        r = busca_sin_solape(el, techo, pares, zc=zc, cx0=cx0); print(k, r, flush=True)
        if r: prev[k] = r
    with open(dest, "w") as f:
        f.write("// Cámaras calculadas con encuadre.py (no editar a mano: se reescribe)\nexport default {\n" + "".join(f"  {k}: {v},\n" for k, v in prev.items()) + "};\n")
