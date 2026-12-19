# Cajas de cada escena del reel 05-subida-enero para calcular las cámaras: python3 reels/v3/s5/05-subida-enero/encuadre.py [escena…]
# (coordenadas relativas al decorado; techo = dónde acaban los textos de arriba, de 0 a 1)
import sys; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, resuelve, busca_sin_solape
mun = lambda x, z, alto=3.15, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cabeza = lambda x, z, y0=1.95, y1=3.15: caja(x - 0.6, x + 0.6, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"luis": mun(-0.7, 0.4, 3.3, 0.95), "encarna": mun(0.85, 0.2, 3.3, 0.95)}, 0.45, 0.3, 0.1),
 "oficial": ({"luis": mun(-0.75, 0.6, 3.45, 0.95), "ramon": mun(1.35, -0.3, 3.45, 0.9)}, 0.47, 0.0, 0.2),
 "ejemplos": ({"luis": mun(-0.85, 0.5), "carrito": caja(-2.1, -1.4, 0, 1.75, 0.2, 0.7), "lola": mun(1.3, -0.6), "pizarra": caja(-0.25, 0.85, 0, 1.6, -1.3, -0.5)}, 0.47, 0.0, 0.0),
 "minimas": ({"luis": mun(-0.8, 0.5, 4.0, 1.0), "medidor": caja(0.15, 1.35, 0, 3.7, -1.3, -0.2)}, 0.52, 0.0, 0.2),
 "conyuge": ({"encarna": mun(-0.75, 0.55, 4.0, 1.0), "medidor": caja(-0.05, 1.15, 0, 4.05, -1.4, -0.3), "luis": mun(1.95, 0.3, 3.3, 0.95)}, 0.48, 0.0, 0.5),
 "sola": ({"luis": mun(8.0, -2.2, 3.45, 0.9), "cajero": caja(6.35, 7.65, 0, 2.25, -4.0, -3.55)}, 0.45, -2.0, 7.4),
 "pregunta": ({"luis": mun(-0.85, 0.1, 3.15, 0.95, True), "encarna": mun(0.85, 0.1, 3.15, 0.95, True), "velador": caja(-0.55, 0.55, 0, 1.15, -1.0, 0.1), "globo": caja(-0.55, 0.35, 2.6, 3.5, -0.2, 0.4)}, 0.40, 0.0, 0.0),
 "final": ({"ramon": mun(-1.9, -0.5, 3.45), "luis": mun(-0.6, 0.6), "encarna": mun(0.65, 0.5, 3.3), "lola": mun(1.95, -0.4, 3.3)}, 0.53, 0.0, 0.0),
}
if __name__ == "__main__":
    sel = sys.argv[1:]
    resuelve({k: v for k, v in ESC.items() if k != "final"}, [s for s in sel if s != "final"] or None if sel else None)
    if not sel or "final" in sel:
        el = {**ESC["final"][0], "cR": cabeza(-1.9, -0.5), "cL": cabeza(-0.6, 0.6), "cE": cabeza(0.65, 0.5), "cO": cabeza(1.95, -0.4)}
        print("final", busca_sin_solape(el, 0.53, [("cR", "cL"), ("cL", "cE"), ("cE", "cO")], zc=0.0, cx0=0.0))
