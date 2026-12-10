// Complemento a mínimos. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Complemento a mínimos", marca: "936", musica: "c", prota: "rosa",
  guion: `A Juana le quedó una pensión de 550 euros. Pero puede cobrar hasta 936. Hay un complemento que casi nadie pide.

Se llama complemento a mínimos: completa tu pensión hasta la mínima.

En 2026, si vives sola, la mínima a partir de los 65 es de 936 euros al mes.

Requisito: que tus otros ingresos no pasen de 9.442 euros al año, y vivir en España.

El complemento tiene un tope: 628 euros al mes.

¿Conoces a alguien con pensión baja? Compártelo.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Pensión de 550 €", titular: "y puede cobrar <span class=\"verde\">936 €</span>", pose: "movilEnsena", cara: "contenta", acc: { en: "Hay un complemento", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Se llama", tipo: "titular", kicker: "Se llama", titular: "Complemento <span class=\"verde\">a mínimos</span>" },
    { en: "En 2026", tipo: "cifra", kicker: "Mínima 2026 · vive sola", cifra: "936 €/mes", color: "verde" },
    { en: "Requisito", tipo: "lista", filas: [["Otros ingresos", "≤ 9.442 €/año"], ["Residencia", "En España", "y vivir en España"]], set: "oficina", cara: "contenta" },
    { en: "El complemento", tipo: "cifra", kicker: "Tope del complemento", cifra: "628 €/mes", color: "ambar" },
  ],
  pregunta: { en: "¿Conoces a alguien", titular: "¿Conoces a alguien <span class=\"ambar\">con pensión baja?</span>" },
  final: { frase: "Compártelo con <mark>quien lo necesite</mark>", fuente: "Art. 59 LGSS y cuantías mínimas de 2026 (La Moncloa)." },
});
