// Involuntaria en 2027. Fuente: contenido/jubilacion/anticipada-involuntaria/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Despido 2027", marca: "61", musica: "c", prota: "luis",
  guion: `Si te despiden en 2027, puedes jubilarte a los 61. Pero solo si cumples esto.

La jubilación por despido permite adelantarte hasta cuatro años.

Con 33 años cotizados, en 2027 puedes desde los 63.

Con 38 años y medio, desde los 61.

El recorte depende de los meses que adelantes: hasta un 30 % si son los cuatro años. Y es para siempre.

¿Te han despedido cerca de los 60? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Despido en 2027", titular: "Jubilarte <span class=\"verde\">a los 61</span>", pose: "carpeta", cara: "preocupada", set: "oficina", acc: { en: "Pero solo si", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "La jubilación", tipo: "cifra", kicker: "Por despido", cifra: "−4 años", color: "verde", sub: "como máximo" },
    { en: "Con 33", tipo: "cifra", kicker: "Con 33 años cotizados", cifra: "63 años", color: "ambar" },
    { en: "Con 38", tipo: "cifra", kicker: "Con 38,5 años cotizados", cifra: "61 años", color: "verde", pose: "celebra", cara: "feliz" },
    { en: "El recorte", tipo: "aviso", etq: "El precio", titular: "Hasta un <mark>30 % menos</mark>, para siempre", pose: "encoge", cara: "preocupada" },
  ],
  pregunta: { en: "¿Te han despedido", titular: "¿Te han despedido <span class=\"ambar\">cerca de los 60?</span>" },
  final: { frase: "Guárdalo por <mark>si te toca</mark>", fuente: "Art. 207 LGSS y coeficientes del art. 207.2 (edades de 2027)." },
});
