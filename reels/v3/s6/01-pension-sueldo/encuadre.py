# Cajas de cada escena del reel 01-pension-sueldo (24-12-2026) para calcular las cámaras:
# python3 reels/v3/s6/01-pension-sueldo/encuadre.py [escena…] → escribe camaras.mjs. Techo = fin de los textos de arriba + ~0,04.
import sys, os, re; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, busca_sin_solape
mun = lambda x, z, alto=3.2, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cab = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.5, x + 0.5, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"luis": mun(-0.75, 0.35, 2.9, 0.75, True), "sillon": caja(-1.25, -0.25, 0, 1.9, -0.25, 1.0), "pepe": mun(1.05, -0.35, 3.65, 0.9)}, 0.38, 0.0, 0.1, []),
 "pizza": ({"gino": mun(1.15, -1.25, 3.75, 0.85), "luis": mun(-1.35, -1.2, 3.3, 0.85), "mesa": caja(-2.15, 1.3, 0, 1.15, -0.9, 0.6), "cG": cab(1.15, -1.25, 2.0, 3.75), "cL": cab(-1.35, -1.2, 1.95, 3.3)}, 0.43, -0.3, -0.2, [("cG", "cL")]),
 "cajas": ({"luis": mun(-1.7, 0.55, 3.4, 0.9), "gino": mun(1.75, 0.45, 3.75, 0.9), "pilas": caja(-1.05, 1.15, 0, 2.8, -1.2, -0.3)}, 0.49, 0.0, 0.0, []),
 "amparo": ({"amparo": mun(-1.9, 0.35, 2.9, 0.75, True), "sillon": caja(-2.4, -1.4, 0, 1.9, -0.25, 1.0), "pepe": mun(-0.15, -0.35, 3.65, 0.9)}, 0.45, 0.0, -1.0, []),
 "tomas": ({"tomas": mun(1.9, 0.35, 2.9, 0.75, True), "sillon": caja(1.4, 2.4, 0, 1.9, -0.25, 1.0), "pepe": mun(0.15, -0.35, 3.65, 0.9)}, 0.45, 0.0, 1.0, []),
 "techo": ({"luis": mun(-1.85, 0.6, 3.65, 0.9), "techo": caja(-1.0, 2.2, 0, 3.45, -1.2, 0.1)}, 0.43, -0.2, 0.2, []),
 "pregunta": ({"luis": mun(-0.85, 0.45, 3.3), "amparo": mun(1.0, 0.2, 3.25), "globo": caja(-0.85, 0.2, 3.0, 4.1, 0.2, 0.7)}, 0.37, 0.2, 0.0, []),
 "final": ({"pepe": mun(-1.45, 0.0, 3.6, 0.8), "luis": mun(0.0, 0.45, 3.3, 0.8), "gino": mun(1.45, 0.0, 3.75, 0.8), "cP": cab(-1.45, 0.0, 1.95, 3.4), "cL": cab(0.0, 0.45), "cG": cab(1.45, 0.0, 2.0, 3.75)}, 0.53, 0.2, 0.0, [("cP", "cL"), ("cL", "cG")]),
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
