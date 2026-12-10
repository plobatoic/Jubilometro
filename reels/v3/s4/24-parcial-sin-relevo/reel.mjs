// Parcial desde la edad ordinaria. Fuente: contenido/jubilacion/parcial/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Parcial sin relevo", marca: "75%", musica: "b", prota: "rosa",
  guion: `Si ya tienes tu edad de jubilación, puedes reducir jornada y cobrar parte de la pensión. Sin que tu empresa contrate a nadie.

Es la jubilación parcial desde la edad ordinaria.

Reduces tu jornada entre un 25 % y un 75 %.

Y cobras la parte de pensión de la jornada que dejas.

Solo necesitas los 15 años mínimos, dos en los últimos 15.

Tu empresa tiene que aceptar la reducción.

¿Lo conocías? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Ya con tu edad", titular: "Media jornada <span class=\"verde\">sin relevo</span>", pose: "piensa", cara: "contenta", acc: { en: "Sin que", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Es la jubilación", tipo: "titular", kicker: "Se llama", titular: "Parcial desde la <span class=\"verde\">edad ordinaria</span>" },
    { en: "Reduces", tipo: "cifra", kicker: "Reducción de jornada", cifra: "25 – 75 %", color: "ambar" },
    { en: "Y cobras", tipo: "titular", kicker: "Cobras", titular: "La pensión de <span class=\"verde\">lo que dejas</span>", set: "oficina", cara: "contenta" },
    { en: "Solo necesitas", tipo: "cifra", kicker: "Requisito", cifra: "15 años", sub: "2 en los últimos 15" },
    { en: "Tu empresa", tipo: "aviso", etq: "Ojo", titular: "Tu empresa <mark>tiene que aceptarlo</mark>", pose: "encoge" },
  ],
  pregunta: { en: "¿Lo conocías?", titular: "¿Lo <span class=\"ambar\">conocías?</span>" },
  final: { frase: "Guárdalo para <mark>tu último año</mark>", fuente: "Art. 215.1 LGSS: jubilación parcial desde la edad ordinaria." },
});
