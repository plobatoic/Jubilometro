// La mili cuenta. Fuente: contenido/jubilacion/anticipada-voluntaria/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "La mili cuenta", marca: "1", musica: "a", prota: "luis",
  guion: `¿Hiciste la mili? Ese año puede adelantarte la jubilación.

Para la jubilación anticipada voluntaria hacen falta 35 años cotizados.

Y para la involuntaria, 33.

En las dos, la mili cuenta como cotizada. Hasta un año.

También cuenta la prestación social sustitutoria.

Si te falta un año para llegar, pide el certificado del servicio militar.

¿Hiciste la mili? Dime dónde en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "¿Hiciste la mili?", titular: "Puede <span class=\"verde\">adelantar tu jubilación</span>", pose: "senalaArriba", cara: "sorpresa", acc: { en: "Ese año", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Para la jubilación", tipo: "cifra", kicker: "Anticipada voluntaria", cifra: "35 años" },
    { en: "Y para la", tipo: "cifra", kicker: "Anticipada involuntaria", cifra: "33 años" },
    { en: "En las dos", tipo: "cifra", kicker: "La mili cuenta", cifra: "+1 año", color: "verde", pose: "celebra", cara: "feliz" },
    { en: "También cuenta", tipo: "titular", kicker: "También", titular: "Prestación <span class=\"verde\">sustitutoria</span>" },
    { en: "Si te falta", tipo: "aviso", etq: "Pídelo", titular: "Certificado del <mark>servicio militar</mark>", set: "oficina", cara: "contenta" },
  ],
  pregunta: { en: "¿Hiciste la mili?", titular: "¿Hiciste <span class=\"ambar\">la mili?</span>" },
  final: { frase: "Pásaselo a <mark>quien hizo la mili</mark>", fuente: "Arts. 207 y 208 LGSS: cómputo de hasta 1 año de servicio militar." },
});
