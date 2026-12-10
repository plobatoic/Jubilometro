// Nacidos en 1962. Fuente: contenido/jubilacion/edad-de-jubilacion/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Nacidos en 1962", marca: "1962", musica: "a", prota: "luis",
  guion: `Si naciste en 1962, este año puedes jubilarte a los 65. Pero solo si cumples una condición.

Necesitas 38 años y medio cotizados al cumplir los 65.

Si los tienes, te jubilas en 2027, sin ningún recorte.

Si no llegas, tu edad es 67: te jubilas en 2029.

Dos años de diferencia por unos meses de cotización.

Por eso, revisa tu vida laboral ya y cuenta los meses que te faltan.

¿Naciste en 1962? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Nacidos en 1962", titular: "¿Te jubilas <span class=\"ambar\">este año?</span>", pose: "piensa", cara: "preocupada", bocadillo: "?", acc: { en: "Pero solo si", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Necesitas", tipo: "cifra", kicker: "La condición", cifra: "38,5 años", color: "verde", sub: "cotizados a los 65" },
    { en: "Si los tienes", tipo: "cifra", kicker: "Con ellos", cifra: "65 en 2027", color: "verde", sub: "sin recorte", pose: "celebra", cara: "feliz" },
    { en: "Si no llegas", tipo: "cifra", kicker: "Sin ellos", cifra: "67 en 2029", color: "rojo", pose: "encoge", cara: "preocupada" },
    { en: "Dos años", tipo: "titular", kicker: "La diferencia", titular: "<span class=\"ambar\">2 años</span> por unos meses" },
    { en: "Por eso", tipo: "aviso", etq: "Hazlo ya", titular: "Revisa tu <mark>vida laboral</mark>", set: "oficina", pose: "movil", cara: "contenta" },
  ],
  pregunta: { en: "¿Naciste en 1962?", titular: "¿Naciste en <span class=\"ambar\">1962?</span>" },
  final: { frase: "Pásaselo a <mark>alguien del 62</mark>", fuente: "Art. 205 y disp. trans. 7.ª LGSS: edad ordinaria en 2027." },
});
