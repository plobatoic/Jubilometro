// Nacidos en 1960. Fuente: contenido/jubilacion/edad-de-jubilacion/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Nacidos en 1960", marca: "1960", musica: "c", prota: "rosa",
  guion: `Si naciste entre marzo y diciembre de 1960, muchas tablas te dicen mal tu edad de jubilación.

Te dicen 66 años y 8 meses. Pero no es así.

Lo que manda es el año en que te jubilas, no el año en que naciste.

Si no tienes 38 años y 3 meses cotizados, te jubilas a los 67. En 2027.

Si los tienes, ya podías jubilarte a los 65, en 2025.

¿Naciste en 1960? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Nacidos en 1960", titular: "Tu edad <span class=\"rojo\">no es la que dicen</span>", pose: "piensa", cara: "preocupada", bocadillo: "?", acc: { en: "muchas tablas", pose: "encoge", cara: "preocupada" } },
  pasos: [
    { en: "Te dicen", tipo: "aviso", etq: "Lo que dicen", titular: "<s>66 años y 8 meses</s>", pose: "encoge" },
    { en: "Lo que manda", tipo: "titular", kicker: "Lo que manda", titular: "El año en que <span class=\"ambar\">te jubilas</span>", set: "oficina", cara: "contenta" },
    { en: "Si no tienes", tipo: "cifra", kicker: "Sin 38 años y 3 meses", cifra: "67 años", color: "ambar", sub: "en 2027" },
    { en: "Si los tienes", tipo: "cifra", kicker: "Con ellos", cifra: "65 años", color: "verde", sub: "ya en 2025", pose: "pulgar", cara: "feliz" },
  ],
  pregunta: { en: "¿Naciste en 1960?", titular: "¿Naciste en <span class=\"ambar\">1960?</span>" },
  final: { frase: "Pásaselo a <mark>alguien del 60</mark>", fuente: "Art. 205 y disp. trans. 7.ª LGSS." },
});
