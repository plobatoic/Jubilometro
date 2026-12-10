// Jubilación parcial. Fuente: contenido/jubilacion/parcial/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Jubilación parcial", marca: "50%", musica: "a", prota: "rosa",
  guion: `Trabajar media jornada y cobrar media pensión. Se puede hacer hasta tres años antes de jubilarte.

Se llama jubilación parcial: reduces la jornada y la Seguridad Social te paga esa parte.

Si reduces un 50 %, cobras el 50 % de la pensión y el 50 % del sueldo.

Para hacerlo antes de tu edad necesitas 33 años cotizados y 6 en la empresa.

Y la empresa contrata a otra persona con un contrato de relevo indefinido.

Ojo: no es automático. Tu empresa tiene que aceptarlo.

¿Te gustaría jubilarte poco a poco? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Media jornada", titular: "Media pensión <span class=\"verde\">+ medio sueldo</span>", pose: "piensa", cara: "contenta", acc: { en: "Se puede hacer", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Se llama", tipo: "titular", kicker: "Se llama", titular: "Jubilación <span class=\"verde\">parcial</span>" },
    { en: "Si reduces", tipo: "lista", filas: [["Pensión", "50 %"], ["Sueldo", "50 %", "y el 50 % del sueldo"]] },
    { en: "Para hacerlo", tipo: "lista", filas: [["Cotizados", "33 años"], ["En la empresa", "6 años", "y 6 en la empresa"], ["Adelanto máximo", "3 años"]], set: "oficina", cara: "contenta" },
    { en: "Y la empresa", tipo: "titular", kicker: "A cambio", titular: "Contrato de <span class=\"ambar\">relevo</span>", nota: ["indefinido", "Indefinido y a jornada completa."] },
    { en: "Ojo", tipo: "aviso", etq: "Ojo", titular: "Tu empresa <mark>tiene que aceptarlo</mark>", pose: "encoge", cara: "preocupada" },
  ],
  pregunta: { en: "¿Te gustaría", titular: "¿Te jubilarías <span class=\"ambar\">poco a poco?</span>" },
  final: { frase: "Guárdalo y <mark>pregúntalo en tu empresa</mark>", fuente: "Jubilación parcial: art. 215 LGSS, reformado por el RDL 11/2024." },
});
