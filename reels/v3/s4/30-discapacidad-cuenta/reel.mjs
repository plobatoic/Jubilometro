// Discapacidad: los años adelantados cuentan. Fuente: contenido/jubilacion/anticipada-discapacidad/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Años que cuentan", marca: "+", musica: "b", prota: "luis",
  guion: `Con una discapacidad del 65 %, te jubilas antes. Y esos años que adelantas te suben la pensión.

Si te jubilas antes por discapacidad, la pensión no se recorta.

Y los años que adelantas cuentan como cotizados para tu porcentaje.

Si adelantas cinco años, se suman cinco años a tu cotización.

Ojo: no sirven para los 15 años mínimos. Esos los tienes que tener cotizados de verdad.

¿Conoces a alguien a quien le sirva? Compártelo.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Discapacidad del 65 %", titular: "Te jubilas antes <span class=\"verde\">y cobras más</span>", pose: "pulgar", cara: "feliz", acc: { en: "Y esos años", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Si te jubilas", tipo: "titular", kicker: "Por discapacidad", titular: "<span class=\"verde\">Sin recorte</span>" },
    { en: "Y los años", tipo: "titular", kicker: "Los años adelantados", titular: "Cuentan como <span class=\"verde\">cotizados</span>", set: "oficina", cara: "contenta" },
    { en: "Si adelantas", tipo: "cifra", kicker: "Adelantas 5 años", cifra: "+5 años", color: "verde", sub: "de cotización" },
    { en: "Ojo", tipo: "aviso", etq: "Ojo", titular: "Los 15 mínimos, <mark>de verdad</mark>", pose: "encoge" },
  ],
  pregunta: { en: "¿Conoces a alguien", titular: "¿Conoces a alguien <span class=\"ambar\">a quien le sirva?</span>" },
  final: { frase: "Compártelo con <mark>quien lo necesite</mark>", fuente: "RD 1539/2003, art. 3: cómputo del periodo de anticipación." },
});
