// Jubilación de autónomos. Fuente: contenido/jubilacion/autonomos/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Autónomos", marca: "670", musica: "a", prota: "luis",
  guion: `Un autónomo jubilado cobra de media 670 euros menos al mes que un asalariado. Y tiene una razón.

En agosto de 2026, la pensión media de un autónomo era de 1.062 euros. La del régimen general, 1.734.

La razón: casi todos cotizaron por la base mínima.

Y si debes cuotas, no cobras hasta pagarlas. Te dan 30 días.

Lo que más sube tu pensión: cotizar más en los últimos años y llegar a 37 años cotizados.

¿Eres autónomo? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Autónomos", titular: "<span class=\"rojo\">670 € menos</span> al mes de pensión", pose: "encoge", cara: "preocupada", acc: { en: "Y tiene una razón", pose: "senalaArriba", cara: "contenta" } },
  pasos: [
    { en: "En agosto", tipo: "lista", filas: [["Autónomo", "1.062 €"], ["Régimen general", "1.734 €", "La del régimen"]] },
    { en: "La razón", tipo: "aviso", etq: "La razón", titular: "Cotizar por la <mark>base mínima</mark>", pose: "piensa", cara: "preocupada" },
    { en: "Y si debes", tipo: "cifra", kicker: "Si debes cuotas", cifra: "30 días", color: "ambar", sub: "para pagarlas", set: "oficina" },
    { en: "Lo que más", tipo: "lista", filas: [["Cotizar más al final", "Sube tu base"], ["37 años cotizados", "100 %", "y llegar a 37"]], pose: "pulgar", cara: "feliz" },
  ],
  pregunta: { en: "¿Eres autónomo?", titular: "¿Eres <span class=\"ambar\">autónomo?</span>" },
  final: { frase: "Guárdalo y <mark>planifica tu pensión</mark>", fuente: "Pensiones medias de agosto de 2026 (Seguridad Social). Invitación al pago: art. 47 LGSS." },
});
