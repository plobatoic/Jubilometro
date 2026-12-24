# Cajas de cada escena del reel 05-incapacidad-total (24-12-2026) para calcular las cámaras:
# python3 reels/v3/s6/05-incapacidad-total/encuadre.py [escena…] → escribe camaras.mjs. Techo = fin de los textos de arriba + ~0,04.
import sys, os, re; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, busca_sin_solape
mun = lambda x, z, alto=3.2, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cab = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.5, x + 0.5, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"rafa": mun(1.75, 0.45, 3.65, 1.1), "monta": caja(-2.45, 0.8, 0, 3.8, -2.3, -1.4)}, 0.45, -0.3, 0.0, []),
 "tipo": ({"ines": mun(1.8, 0.45, 3.45, 1.05), "tarj": caja(-2.3, 0.8, 0, 2.7, -0.8, -0.6)}, 0.53, 0.0, 0.0, []),
 "cualificada": ({"rafa": mun(-1.7, 0.6, 3.65, 0.95), "escala": caja(0.05, 2.0, 0, 3.45, -0.8, -0.4), "cana": caja(-1.9, -0.4, 1.0, 4.3, 0.3, 1.0)}, 0.45, 0.0, 0.0, []),
 "trabajo": ({"rafa": mun(1.75, 0.45, 3.65, 1.1), "monta": caja(-2.45, 0.8, 0, 3.8, -2.3, -1.4)}, 0.45, -0.3, 0.0, []),
 "pregunta": ({"luis": mun(-0.85, 0.45, 3.3), "ines": mun(1.0, 0.2, 3.45), "globo": caja(-0.85, 0.2, 3.0, 4.1, 0.2, 0.7)}, 0.37, 0.2, 0.0, []),
 "final": ({"ines": mun(-1.45, 0.0, 3.45, 0.8), "rafa": mun(0.0, 0.45, 3.65, 0.8), "luis": mun(1.45, 0.0, 3.3, 0.8), "cI": cab(-1.45, 0.0, 1.95, 3.45), "cR": cab(0.0, 0.45, 1.95, 3.65), "cL": cab(1.45, 0.0)}, 0.53, 0.2, 0.0, [("cI", "cR"), ("cR", "cL")]),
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
