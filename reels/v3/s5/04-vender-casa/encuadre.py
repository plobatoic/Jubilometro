# Cajas de cada escena del reel 04-vender-casa para calcular las cámaras: python3 reels/v3/s5/04-vender-casa/encuadre.py [escena…]
# (coordenadas relativas al decorado; techo = dónde acaban los textos de arriba, de 0 a 1)
import sys; sys.path.insert(0, 'herramientas/reels')
from encuadre import caja, muneco, resuelve
mun = lambda x, z, alto=3.15, ancho=0.9, sent=False: muneco(x, z, alto, ancho, sent)
cartel = caja(0.7, 2.3, 1.8, 2.85, -3.3, -3.2)  # «SE VENDE» en la reja de la ventana baja
ESC = {
 "gancho": ({"luis": mun(-0.55, 0.3, 3.2, 1.0), "cartel": cartel}, 0.50, 0.3, 0.3),
 "ahorro": ({"luis": mun(-0.9, 0.5), "saco": caja(0.1, 1.45, 0, 1.75, -0.2, 0.9)}, 0.46, 0.0, 0.0),
 "requisito": ({"luis": caja(-1.6, 0.4, 0, 3.35, 0.2, 1.1), "pilar": mun(1.3, -2.0, 3.25, 0.85)}, 0.33, -0.3, -0.1),
 "dos": ({"luis": mun(1.4, 1.0, 3.15, 0.75), "anios": caja(-2.79, 0.99, 2.49, 3.91, -3.35, -3.25), "cajas": caja(-2.5, -1.5, 0, 1.75, -2.9, -2.1)}, 0.34, -0.5, -0.2),  # sin solape Luis/calendarios
 "ojo": ({"luis": mun(0.95, 0.4), "letrero": caja(-2.0, -0.2, 2.5, 3.05, -3.8, -3.7), "prohibido": caja(-2.0, -0.2, 0.8, 2.6, -3.4, -3.2)}, 0.34, -0.5, -0.5),
 "plusvalia": ({"luis": caja(5.2, 7.0, 0, 3.4, 0.3, 1.2), "rotulo": caja(5.6, 8.8, 3.34, 3.96, -2.8, -2.75)}, 0.46, -0.5, 7.0),  # cámara elegida a mano: la cabeza de Luis por debajo del rótulo (pos [5.8, 3.6, 15.5], mira [6.6, 3.6, -0.5])
 "pregunta": ({"luis": mun(0.2, -0.3, 3.15, 0.95, True), "caja": caja(-0.25, 0.65, 0, 0.5, -0.8, -0.1), "globo": caja(0.5, 1.4, 2.6, 3.5, -0.4, -0.2)}, 0.37, -0.3, 0.3),
 "final": ({"javi": caja(-2.4, -0.6, 0, 3.6, 0.0, 0.6), "luis": mun(0.0, 0.6, 3.15, 0.95), "marta": mun(1.5, 0.3, 3.3, 0.95)}, 0.53, 0.3, 0.0),  # sin solape de cabezas
}
# «dos» y «final» se calcularon con busca_sin_solape (que no se pisen cabezas ni calendarios):
#   busca_sin_solape({**ESC["final"][0], "cJ": cabeza(-1.5, 0.3), "cL": cabeza(0, 0.6), "cM": cabeza(1.5, 0.3)}, 0.53, [("cJ", "cL"), ("cL", "cM")])
#   busca_sin_solape(ESC["dos"][0], 0.34, [("luis", "anios")], zc=-0.5, cx0=-0.2)
# «plusvalia», a mano (ver arriba). cabeza = lambda x, z: caja(x - 0.6, x + 0.6, 1.95, 3.15, z - 0.3, z + 0.3)
if __name__ == "__main__": resuelve(ESC, sys.argv[1:])
