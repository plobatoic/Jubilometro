// Subsidio +52: cotiza por ti. Fuente: contenido/jubilacion/subsidio-mayores-52/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Subsidio 52", marca: "52", musica: "b", prota: "luis",
  guion: `Si cobras el subsidio de mayores de 52, el SEPE cotiza por ti. Pero eso puede bajarte la pensión.

Mientras lo cobras, cotiza sobre 1.780 euros al mes.

Si tus bases eran cercanas a la mínima, te mantiene o incluso te mejora.

Pero si cotizabas mucho más, esos años bajan tu base reguladora.

En ese caso, compara con la anticipada involuntaria o con un convenio especial.

¿Cobras el subsidio? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Subsidio de mayores de 52", titular: "Cotiza por ti… <span class=\"rojo\">¿y te baja la pensión?</span>", pose: "piensa", cara: "preocupada", bocadillo: "?", acc: { en: "Pero eso", pose: "encoge", cara: "preocupada" } },
  pasos: [
    { en: "Mientras lo cobras", tipo: "cifra", kicker: "Cotiza sobre", cifra: "1.780 €/mes", color: "ambar", set: "oficina", cara: "contenta" },
    { en: "Si tus bases", tipo: "lista", filas: [["Bases cercanas a la mínima", "Te mantiene o mejora"]], pose: "pulgar", cara: "feliz" },
    { en: "Pero si cotizabas", tipo: "aviso", etq: "Ojo", titular: "Bases altas: <mark>baja tu base reguladora</mark>", pose: "encoge", cara: "preocupada" },
    { en: "En ese caso", tipo: "lista", filas: [["Alternativa 1", "Anticipada involuntaria"], ["Alternativa 2", "Convenio especial", "o con un convenio"]] },
  ],
  pregunta: { en: "¿Cobras el subsidio?", titular: "¿Cobras <span class=\"ambar\">el subsidio?</span>" },
  final: { frase: "Guárdalo y <mark>haz la cuenta</mark>", fuente: "Art. 280 LGSS: cotización del subsidio sobre el 125 % de la base mínima (2026)." },
});
