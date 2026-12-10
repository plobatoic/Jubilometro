// Flexible para autónomos. Fuente: contenido/jubilacion/flexible/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Flexible autónomos", marca: "25%", musica: "a", prota: "luis",
  guion: `Por primera vez, un jubilado puede montar un negocio como autónomo y seguir cobrando parte de la pensión.

Es la jubilación flexible, desde agosto de 2026.

Si emprendes ya jubilado, cobras el 25 % de tu pensión.

La condición: no haber sido autónomo en los tres años antes de jubilarte.

Y tienes que avisar a la Seguridad Social antes de empezar.

¿Montarías algo ya jubilado? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Jubilado y autónomo", titular: "Emprender <span class=\"verde\">cobrando pensión</span>", pose: "movilEnsena", cara: "feliz", acc: { en: "Por primera vez", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Es la jubilación", tipo: "titular", kicker: "Desde agosto de 2026", titular: "Jubilación <span class=\"verde\">flexible</span>" },
    { en: "Si emprendes", tipo: "cifra", kicker: "Pensión que cobras", cifra: "25 %", color: "verde", pose: "celebra", cara: "feliz" },
    { en: "La condición", tipo: "aviso", etq: "La condición", titular: "No ser autónomo <mark>3 años antes</mark> de jubilarte", set: "oficina" },
    { en: "Y tienes", tipo: "titular", kicker: "Importante", titular: "Avisa <span class=\"ambar\">antes de empezar</span>", pose: "senala" },
  ],
  pregunta: { en: "¿Montarías", titular: "¿Montarías algo <span class=\"ambar\">ya jubilado?</span>" },
  final: { frase: "Guárdalo si <mark>quieres emprender</mark>", fuente: "RD 416/2026, en vigor desde el 28-8-2026." },
});
