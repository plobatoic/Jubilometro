# Cajas de cada escena del reel 05-subida-enero para calcular las cámaras: python3 reels/v3/s5/05-subida-enero/encuadre.py [escena…]
# (coordenadas relativas al decorado; techo = dónde acaban los textos de arriba, de 0 a 1, con ~0,04 de margen)
# 20-12-2026 (2.ª pasada): muñecos más separados, menos texto en las mínimas y cámaras sin pisar caras ni el cajero.
import sys; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, resuelve, busca_sin_solape, proyecta
mun = lambda x, z, alto=3.15, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cabeza = lambda x, z, y0=1.95, y1=3.2: caja(x - 0.6, x + 0.6, y0, y1, z - 0.3, z + 0.3)
ESC = {
 "gancho": ({"luis": mun(-0.7, 0.4, 3.45, 0.95), "encarna": mun(0.85, 0.2, 3.45, 0.95)}, 0.38, 0.3, 0.1),
 "oficial": ({"luis": mun(-1.05, 0.6, 3.5, 0.95), "ramon": mun(1.6, -0.5, 3.5, 0.9)}, 0.42, 0.0, 0.2),
 "minimas": ({"luis": mun(-0.8, 0.5, 3.7, 1.1), "medidor": caja(0.15, 1.35, 0, 3.35, -1.3, -0.2)}, 0.40, 0.0, 0.2),
 "conyuge": ({"encarna": mun(-0.7, 0.55, 3.7, 0.8), "medidor": caja(-0.05, 1.15, 0, 3.75, -1.4, -0.3), "luis": mun(1.75, 0.3, 3.4, 0.8)}, 0.40, 0.0, 0.4),
 "pregunta": ({"luis": mun(-1.05, 0.0, 3.15, 0.95, True), "encarna": mun(1.05, 0.0, 3.15, 0.95, True), "velador": caja(-0.55, 0.55, 0, 1.05, -0.65, 0.45), "globo": caja(-0.75, 0.15, 2.6, 3.5, -0.3, 0.3)}, 0.37, 0.0, 0.0),
}
cab = lambda x, z: caja(x - 0.5, x + 0.5, 1.95, 3.2, z - 0.3, z + 0.3)
SOLA = ({"luis": mun(8.7, -2.3, 3.5, 0.75), "cajero": caja(6.35, 7.65, 0, 2.25, -4.0, -3.55)}, 0.38)
# Final: Luis y Encarna brindando (con cuatro muñecos las caras caían bajo los subtítulos)
FINAL = {"luis": mun(-0.7, 0.5, 3.45, 0.85), "encarna": mun(0.7, 0.5, 3.45, 0.85), "cL": cab(-0.7, 0.5), "cE": cab(0.7, 0.5)}
# Mercado: la pizarra de precios va clavada en la fruta, entre las dos cabezas
EJEMPLOS = {"luis": mun(-1.1, 0.5, 3.4, 0.85), "carrito": caja(-2.3, -1.6, 0, 1.75, -0.5, 0.0), "lola": mun(1.35, -0.6, 3.15, 0.75), "pizarra": caja(-0.4, 0.7, 1.75, 3.05, -2.1, -1.9),
            "cL": cab(-1.1, 0.5), "cO": cab(1.35, -0.6)}
if __name__ == "__main__":
    sel = sys.argv[1:]
    if not sel or any(s in ESC for s in sel): resuelve(ESC, [s for s in sel if s in ESC] or None)
    if not sel or "ejemplos" in sel: print("ejemplos", busca_sin_solape(EJEMPLOS, 0.44, [("cL", "pizarra"), ("pizarra", "cO")], zc=0.0, cx0=0.0))
    if not sel or "sola" in sel: print("sola", busca_sin_solape(SOLA[0], SOLA[1], [("luis", "cajero")], zc=-2.0, cx0=7.6))
    if not sel or "final" in sel: print("final", busca_sin_solape(FINAL, 0.53, [("cL", "cE")], zc=0.3, cx0=0.0))
