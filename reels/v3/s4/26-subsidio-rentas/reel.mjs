// Subsidio +52: límite de rentas. Fuente: contenido/jubilacion/subsidio-mayores-52/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Subsidio 52 rentas", marca: "915", musica: "a", prota: "rosa",
  guion: `Para el subsidio de mayores de 52 no cuentan los ingresos de tu pareja. Solo los tuyos.

El límite: que tus rentas propias no pasen de 915 euros al mes en 2026.

Da igual lo que gane tu pareja o tu familia.

Además, necesitas 15 años cotizados y al menos seis por desempleo.

Y cumplir todo para jubilarte, menos la edad.

Paga 480 euros al mes hasta tu edad de jubilación.

¿Lo sabías? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Subsidio de mayores de 52", titular: "Lo que gane tu pareja <span class=\"verde\">no cuenta</span>", pose: "movilEnsena", cara: "contenta", acc: { en: "Solo los tuyos", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "El límite", tipo: "cifra", kicker: "Rentas propias · 2026", cifra: "915 €/mes", color: "ambar", sub: "como máximo" },
    { en: "Da igual", tipo: "titular", kicker: "Pareja y familia", titular: "<span class=\"verde\">No cuentan</span>", pose: "pulgar", cara: "feliz" },
    { en: "Además", tipo: "lista", filas: [["Cotizados", "15 años"], ["Por desempleo", "6 años", "y al menos seis"]], set: "oficina", cara: "contenta" },
    { en: "Y cumplir", tipo: "titular", kicker: "Y", titular: "Todo para jubilarte <span class=\"ambar\">menos la edad</span>" },
    { en: "Paga 480", tipo: "cifra", kicker: "Hasta tu jubilación", cifra: "480 €/mes", color: "verde", pose: "celebra", cara: "feliz" },
  ],
  pregunta: { en: "¿Lo sabías?", titular: "¿Lo <span class=\"ambar\">sabías?</span>" },
  final: { frase: "Pásaselo a <mark>quien esté en paro</mark>", fuente: "Art. 274.4 y 275 LGSS: rentas propias hasta el 75 % del SMI (2026)." },
});
