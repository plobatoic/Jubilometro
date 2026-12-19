# Cajas de cada escena del reel 03-plus-hijos para calcular las cámaras: python3 reels/v3/s5/03-plus-hijos/encuadre.py [escena…]
# (coordenadas relativas al decorado; techo = dónde acaban los textos de arriba, de 0 a 1)
import sys; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, resuelve
mun = lambda x, z, alto=3.15, ancho=0.75, sent=False: muneco(x, z, alto, ancho, sent)
nino = lambda x, z, alto=2.45, ancho=0.42: caja(x - ancho, x + ancho, 0, alto, z - 0.3, z + 0.3)  # niño con su moneda encima
ESC = {
 "gancho": ({"carmen": mun(-0.75, 0.5, 3.5, 1.05), "lucas": nino(0.2, 1.3, 2.6), "lucia": nino(0.85, 1.2, 2.6), "manolo": mun(1.35, -0.6, 3.45, 0.95)}, 0.46, 0.3, 0.2),
 "hucha": ({"carmen": mun(-1.05, 0.75, 3.4, 0.95), "hucha": caja(-0.7, 2.2, 0, 2.3, -1.35, 0.65)}, 0.46, 0.0, -0.1),
 "ninos": ({n: nino(x, z) for n, x, z in [("lucas", -1.2, 0.9), ("lucia", -0.4, 1.05), ("mateo", 0.4, 1.05), ("sofia", 1.2, 0.9)]}, 0.46, 0.3, 0.0),
 "estacion": ({"manolo": mun(-1.2, 0.6, 3.4, 1.0), "panel": caja(-0.35, 2.15, 0, 3.95, -1.2, -0.6)}, 0.24, -0.3, 0.3),  # luego mira.y +0.8 para bajar la composición
 "padres": ({"carmen": mun(-0.8, 0.45, 3.5, 1.05), "manolo": mun(0.85, 0.15, 3.5, 1.0)}, 0.46, 0.3, 0.0),
 "ventanilla": ({"carmen": mun(-0.8, 0.25, 3.15, 0.9), "elena": mun(1.05, -2.3, 3.15, 0.8), "letrero": caja(-1.95, 1.95, 3.24, 4.0, -1.6, -1.5)}, 0.36, -0.8, 0.0),
 "silla": ({"carmen": mun(0.45, -0.38, 3.5, 1.05, True), "silla": caja(-0.15, 1.05, 0, 1.5, -0.9, -0.1), "manolo": mun(-1.0, 0.15, 3.45, 0.95), "globo": caja(0.75, 1.65, 2.65, 3.55, -0.3, -0.1)}, 0.37, -0.2, 0.0),
 "final": ({"carmen": mun(-0.85, -0.1, 3.5, 1.05), "manolo": mun(0.85, -0.2, 3.45, 0.95), **{n: nino(x, z, 2.0, 0.45) for n, x, z in [("lucas", -1.25, 1.3), ("lucia", -0.42, 1.45), ("mateo", 0.42, 1.45), ("sofia", 1.25, 1.3)]}}, 0.53, 0.5, 0.0),
}
if __name__ == "__main__": resuelve(ESC, sys.argv[1:])
