// Autónomos: plan de pensiones. Fuente: contenido/jubilacion/autonomos/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Ahorro autónomos", marca: "5.750", musica: "b", prota: "luis",
  guion: `Un autónomo puede ahorrar para su jubilación hasta 5.750 euros al año y desgravárselos.

Hasta 1.500 euros en un plan de pensiones individual.

Y 4.250 más en un plan de empleo simplificado para autónomos.

Todo eso se resta de tu base en la renta.

Y para la pensión pública, lo que más pesa es cotizar más en los últimos años.

¿Tienes plan de pensiones? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Autónomos", titular: "<span class=\"verde\">5.750 €</span> al año desgravables", pose: "movilEnsena", cara: "contenta", acc: { en: "y desgravárselos", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Hasta 1.500", tipo: "lista", filas: [["Plan individual", "1.500 €"]] },
    { en: "Y 4.250", tipo: "lista", filas: [["Plan individual", "1.500 €"], ["Plan de empleo autónomos", "4.250 €"], ["Total", "5.750 €"]] },
    { en: "Todo eso", tipo: "titular", kicker: "En la renta", titular: "Se resta <span class=\"verde\">de tu base</span>", set: "oficina", cara: "contenta" },
    { en: "Y para la pensión", tipo: "aviso", etq: "Pensión pública", titular: "Cotiza más <mark>en los últimos años</mark>", pose: "senala" },
  ],
  pregunta: { en: "¿Tienes plan", titular: "¿Tienes <span class=\"ambar\">plan de pensiones?</span>" },
  final: { frase: "Guárdalo para <mark>la próxima renta</mark>", fuente: "Art. 51 y 52 Ley del IRPF: límites de aportación vigentes." },
});
