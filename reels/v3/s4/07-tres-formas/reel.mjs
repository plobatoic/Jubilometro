// Parcial, activa o flexible. Fuente: contenido/jubilacion/flexible-activa-o-parcial/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Pensión y trabajo", marca: "3", musica: "a", prota: "luis",
  guion: `Hay tres formas legales de cobrar la pensión y trabajar a la vez. Y cada una sirve para un momento distinto.

La parcial: antes de jubilarte del todo, reduces jornada en tu empresa.

La activa: si retrasaste la jubilación un año, trabajas y cobras del 45 al 100 %.

La flexible: ya jubilado, vuelves a trabajar a tiempo parcial.

Si eres autónomo, solo te valen la activa y la flexible.

¿Cuál elegirías tú? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Pensión + trabajo", titular: "<span class=\"verde\">3 formas</span> legales", pose: "senalaArriba", cara: "contenta", acc: { en: "Y cada una", pose: "piensa", cara: "sorpresa" } },
  pasos: [
    { en: "La parcial", tipo: "titular", kicker: "1 · Antes de jubilarte", titular: "<span class=\"verde\">Parcial</span>", nota: ["reduces jornada", "Reduces jornada en tu empresa."], set: "oficina", cara: "contenta" },
    { en: "La activa", tipo: "titular", kicker: "2 · Tras retrasarla 1 año", titular: "<span class=\"verde\">Activa</span>", nota: ["del 45", "Cobras del 45 % al 100 %."] },
    { en: "La flexible", tipo: "titular", kicker: "3 · Ya jubilado", titular: "<span class=\"verde\">Flexible</span>", nota: ["a tiempo parcial", "Vuelves a tiempo parcial."] },
    { en: "Si eres autónomo", tipo: "lista", filas: [["Parcial", "No"], ["Activa", "Sí", "solo te valen"], ["Flexible", "Sí", "y la flexible"]] },
  ],
  pregunta: { en: "¿Cuál elegirías", titular: "¿Cuál <span class=\"ambar\">elegirías tú?</span>" },
  final: { frase: "Guárdalo y <mark>elige bien</mark>", fuente: "Arts. 213, 214 y 215 LGSS; RDL 11/2024 y RD 416/2026." },
});
