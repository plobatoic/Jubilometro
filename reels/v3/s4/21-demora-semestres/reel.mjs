// Demorada por semestres. Fuente: contenido/jubilacion/demorada/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Demorada", marca: "+2%", musica: "b", prota: "luis",
  guion: `Seguir trabajando seis meses más ahora también te sube la pensión. Desde el segundo año, cuentan los semestres.

Por cada año completo que retrasas la jubilación, un 4 % más para siempre.

Desde abril de 2025, a partir del segundo año, cada semestre suma un 2 %.

O puedes elegir un cheque de golpe: entre unos 4.800 y 13.500 euros por año.

Ojo: el tiempo en que ya cobras pensión no cuenta.

¿Seguirías trabajando? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Jubilación demorada", titular: "Cada semestre <span class=\"verde\">también suma</span>", pose: "senalaArriba", cara: "contenta", acc: { en: "Desde el segundo", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Por cada año", tipo: "cifra", kicker: "Cada año completo", cifra: "+4 %", color: "verde", sub: "para siempre" },
    { en: "Desde abril", tipo: "cifra", kicker: "Desde el 2.º año", cifra: "+2 % / semestre", color: "verde", set: "oficina", cara: "contenta" },
    { en: "O puedes", tipo: "cifra", kicker: "O un cheque por año", cifra: "4.800 – 13.500 €", color: "ambar", pose: "celebra", cara: "feliz" },
    { en: "Ojo", tipo: "aviso", etq: "Ojo", titular: "Si ya cobras pensión, <mark>no cuenta</mark>", pose: "encoge" },
  ],
  pregunta: { en: "¿Seguirías", titular: "¿Seguirías <span class=\"ambar\">trabajando?</span>" },
  final: { frase: "Guárdalo para <mark>cuando llegues a tu edad</mark>", fuente: "Art. 210.2 LGSS, reformado por el RDL 11/2024; importes del pago único según la Seguridad Social." },
});
