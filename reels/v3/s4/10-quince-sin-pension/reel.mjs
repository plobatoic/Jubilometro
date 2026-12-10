// 15 años y sin pensión. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "15 años sin pensión", marca: "15", musica: "a", prota: "rosa",
  guion: `Carmen cotizó 15 años. Y aun así no tiene derecho a pensión. Le falta un detalle.

Además de los 15 años, dos tienen que estar dentro de los últimos 15.

Carmen dejó de cotizar hace 20 años. No los cumple.

Si te pasa, aún puedes cotizar con un convenio especial o volviendo a trabajar.

Y si tus ingresos son bajos, queda la pensión no contributiva.

¿Conocías esta trampa? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "15 años cotizados", titular: "y <span class=\"rojo\">sin pensión</span>", pose: "encoge", cara: "preocupada", acc: { en: "Le falta", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Además de", tipo: "cifra", kicker: "El detalle", cifra: "2 de 15", color: "ambar", sub: "en los últimos 15 años" },
    { en: "Carmen dejó", tipo: "aviso", etq: "Carmen", titular: "Dejó de cotizar <mark>hace 20 años</mark>", pose: "piensa", cara: "preocupada" },
    { en: "Si te pasa", tipo: "lista", filas: [["Convenio especial", "✓"], ["Volver a trabajar", "✓", "o volviendo"]], set: "oficina", cara: "contenta" },
    { en: "Y si tus ingresos", tipo: "titular", kicker: "Última opción", titular: "Pensión <span class=\"ambar\">no contributiva</span>" },
  ],
  pregunta: { en: "¿Conocías", titular: "¿Conocías <span class=\"ambar\">esta trampa?</span>" },
  final: { frase: "Pásaselo a <mark>quien le falte poco</mark>", fuente: "Art. 205.1.b LGSS: 15 años, 2 dentro de los 15 anteriores." },
});
