// ¿Compensa jubilarse antes? Fuente: contenido/jubilacion/compensa-jubilarse-antes/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Compensa jubilarse antes", marca: "73", musica: "b", prota: "luis",
  guion: `Si te jubilas dos años antes, hay una edad a partir de la cual empiezas a perder dinero. Y llega antes de lo que crees.

Al adelantarte cobras antes, pero con un recorte para siempre.

Luis, con 39 años cotizados, se jubila a los 63: cobra 1.620 euros en vez de 2.000.

A los 73 años y medio, lo que ganó ya se lo ha comido el recorte.

Si vive la media, pierde unos 60.000 euros.

Solo compensa si no vas a tener ningún ingreso o si tu salud lo aconseja.

¿Tú te adelantarías? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Jubilarte 2 años antes", titular: "¿A qué edad <span class=\"ambar\">empiezas a perder?</span>", bocadillo: "?", acc: { en: "Y llega antes", pose: "brazosArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Al adelantarte", tipo: "aviso", etq: "El precio de adelantarte", titular: "Un recorte <mark>para siempre</mark>", set: "oficina" },
    { en: "Luis, con 39", tipo: "lista", filas: [["Esperando a los 65", "2.000 €"], ["Jubilado a los 63", "1.620 €", "cobra 1.620"]] },
    { en: "A los 73", tipo: "cifra", kicker: "Punto de equilibrio", cifra: "73,5 años", color: "ambar", sub: "ahí empieza a perder", pose: "piensa", cara: "preocupada" },
    { en: "Si vive la media", tipo: "cifra", kicker: "Hasta los 85", cifra: "−60.000 €", color: "rojo", pose: "encoge", cara: "preocupada" },
    { en: "Solo compensa", tipo: "lista", filas: [["Sin otros ingresos", "Puede compensar"], ["Si la salud lo aconseja", "Puede compensar", "o si tu salud"]] },
  ],
  pregunta: { en: "¿Tú te adelantarías?", titular: "¿Tú te <span class=\"ambar\">adelantarías?</span>" },
  final: { frase: "Antes de adelantarte, <mark>haz la cuenta</mark>", fuente: "Coeficientes reductores (art. 208 LGSS) y esperanza de vida a los 65 (INE, 2024). Ejemplo ilustrativo." },
});
