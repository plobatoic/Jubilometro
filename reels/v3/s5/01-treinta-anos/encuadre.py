# Cajas de cada escena del reel 01-treinta-anos (rehecho el 20-12-2026) para calcular las cámaras:
# python3 reels/v3/s5/01-treinta-anos/encuadre.py [escena…]. Techo = fin de los textos de arriba + ~0,04.
import sys; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, busca_sin_solape
mun = lambda x, z, alto=3.2, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cab = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.5, x + 0.5, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"luis": mun(-1.0, 0.5, 3.3), "andres": mun(1.35, -0.2, 3.25), "man": caja(-0.95, 1.25, 1.95, 4.15, -3.3, -3.1), "cL": cab(-1.0, 0.5), "cA": cab(1.35, -0.2)}, 0.34, 0.0, 0.1, [("cL", "cA")]),
 "gancho2": ({"luis": mun(2.7, 0.5, 3.3), "andres": mun(4.7, -0.2, 3.25), "man": caja(2.7, 4.6, 2.5, 4.6, -3.1, -2.9), "cL": cab(2.7, 0.5), "cA": cab(4.7, -0.2)}, 0.34, 0.0, 3.6, [("cL", "cA")]),
 "plantas": ({"luis": mun(-1.35, 0.5, 3.3, 0.95), "plantas": caja(-0.3, 2.0, 0, 2.1, -0.9, 0.0)}, 0.34, 0.0, 0.2, []),
 "tarta": ({"luis": mun(-0.3, 0.5, 3.45), "andres": mun(1.5, -0.1, 3.45), "tarta": caja(-2.7, -1.5, 1.0, 2.4, -2.9, -2.2), "cL": cab(-0.3, 0.5), "cA": cab(1.5, -0.1)}, 0.35, 0.0, 0.0, [("tarta", "cL"), ("cL", "cA")]),
 "enero": ({"luis": mun(-0.75, 0.5, 3.2), "nieves": mun(1.4, -0.1, 3.15, 0.85), "cal": caja(-3.2, -1.9, 2.2, 3.8, -3.35, -3.25), "cL": cab(-0.75, 0.5)}, 0.35, 0.0, -0.3, [("cal", "cL")]),
 "base": ({"luis": mun(-1.35, 0.5, 3.2), "nieves": mun(1.75, 0.0, 3.15, 0.85), "bal": caja(-0.95, 1.55, 0.0, 3.15, -2.2, -1.0), "cL": cab(-1.35, 0.5), "cN": cab(1.75, 0.0)}, 0.44, 0.0, 0.2, []),
 "pregunta": ({"luis": mun(-0.95, 0.3, 3.15, 0.95, True), "nieves": mun(0.95, 0.3, 3.15, 0.95, True), "globo": caja(-0.65, 0.25, 2.6, 3.5, 0.0, 0.6)}, 0.37, 0.0, 0.0, []),
 "final": ({"andres": mun(-1.45, -0.2, 3.3, 0.8), "luis": mun(0.0, 0.5, 3.3, 0.8), "nieves": mun(1.45, -0.2, 3.3, 0.8), "cA": cab(-1.45, -0.2), "cL": cab(0.0, 0.5), "cN": cab(1.45, -0.2)}, 0.53, 0.3, 0.0, [("cA", "cL"), ("cL", "cN")]),
}
if __name__ == "__main__":
    for k in (sys.argv[1:] or ESC):
        el, techo, zc, cx0, pares = ESC[k]
        print(k, busca_sin_solape(el, techo, pares, zc=zc, cx0=cx0), flush=True)
