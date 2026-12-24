# Cajas de cada escena del reel 02-plan-pensiones (24-12-2026) para calcular las cámaras:
# python3 reels/v3/s6/02-plan-pensiones/encuadre.py [escena…] → escribe camaras.mjs. Techo = fin de los textos de arriba + ~0,04.
import sys, os, re; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, busca_sin_solape
mun = lambda x, z, alto=3.2, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cab = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.5, x + 0.5, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"fernando": mun(-1.95, 0.9, 3.65, 0.95), "comp": caja(-0.85, 2.35, 0, 3.15, -3.5, -3.0)}, 0.43, -0.5, 0.3, []),
 "plazo": ({"rocio": mun(1.85, 0.45, 3.65, 0.9), "reloj": caja(-1.95, 0.8, 0, 2.3, -1.6, -0.2)}, 0.48, -0.2, 0.0, []),
 "recibo": ({"fernando": mun(-0.95, 0.5, 3.3, 0.9), "rocio": mun(1.5, -0.1, 3.3, 0.9)}, 0.45, 0.2, 0.2, []),
 "poco": ({"luis": mun(-1.95, 0.9, 3.3, 0.95), "comp": caja(-1.2, 2.7, 0, 2.3, -3.45, -3.1)}, 0.45, -0.5, 0.3, []),
 "pregunta": ({"luis": mun(-0.85, 0.45, 3.3), "fernando": mun(1.0, 0.2, 3.25), "globo": caja(-0.85, 0.2, 3.0, 4.1, 0.2, 0.7)}, 0.37, 0.2, 0.0, []),
 "final": ({"rocio": mun(-1.45, 0.0, 3.3, 0.8), "luis": mun(0.0, 0.45, 3.3, 0.8), "fernando": mun(1.45, 0.0, 3.3, 0.8), "cR": cab(-1.45, 0.0), "cL": cab(0.0, 0.45), "cF": cab(1.45, 0.0)}, 0.53, 0.2, 0.0, [("cR", "cL"), ("cL", "cF")]),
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
