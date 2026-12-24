# Cajas de cada escena del reel 04-prejubilacion-ere (24-12-2026) para calcular las cámaras:
# python3 reels/v3/s6/04-prejubilacion-ere/encuadre.py [escena…] → escribe camaras.mjs. Techo = fin de los textos de arriba + ~0,04.
import sys, os, re; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, busca_sin_solape
mun = lambda x, z, alto=3.2, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cab = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.5, x + 0.5, y0, y1, z - 0.3, z + 0.3)
# «economicas» y «tu» (puente): cámaras fijas en camaras.mjs (probada una cámara alta el 24-12 y quedaba peor).
ESC = {
 "gancho": ({"antonio": mun(-0.9, 0.5, 3.65, 0.95), "luis": mun(1.3, 0.2, 3.3, 0.95)}, 0.38, 0.2, 0.2, []),
 "tipo": ({"begona": mun(1.95, 0.45, 3.65, 0.9), "panel": caja(-2.25, 0.85, 0, 2.7, -0.9, -0.7)}, 0.40, 0.0, 0.0, []),
 "convenio": ({"antonio": mun(-1.95, 0.5, 3.65, 0.9), "graf": caja(-0.85, 2.35, 0, 2.75, -0.95, -0.75)}, 0.45, 0.0, 0.2, []),
 "pregunta": ({"luis": mun(-0.85, 0.45, 3.3), "pili": mun(1.0, 0.2, 3.65), "globo": caja(-0.85, 0.2, 3.0, 4.1, 0.2, 0.7)}, 0.37, 0.2, 0.0, []),
 "final": ({"pili": mun(-1.45, 0.0, 3.65, 0.8), "antonio": mun(0.0, 0.45, 3.65, 0.8), "luis": mun(1.45, 0.0, 3.3, 0.8), "cP": cab(-1.45, 0.0, 1.95, 3.45), "cA": cab(0.0, 0.45, 1.95, 3.45), "cL": cab(1.45, 0.0)}, 0.53, 0.2, 0.0, [("cP", "cA"), ("cA", "cL")]),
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
