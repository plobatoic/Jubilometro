// Involuntaria: prueba de la indemnización. Fuente: contenido/jubilacion/anticipada-involuntaria/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Despido e indemnización", marca: "!", musica: "c", prota: "luis",
  guion: `Si te despiden y quieres jubilarte antes, guarda un papel. Sin él, te la pueden denegar.

En un ERE o un despido objetivo puedes jubilarte hasta cuatro años antes.

Pero tienes que demostrar que cobraste la indemnización.

Guarda el justificante de la transferencia. O, si no te pagaron, la prueba de que la reclamaste.

Y apúntate como demandante de empleo: hacen falta seis meses inscrito.

Un despido disciplinario o una baja voluntaria no sirven.

¿Te ha pasado? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Si te despiden", titular: "Guarda <span class=\"ambar\">este papel</span>", pose: "carpeta", cara: "preocupada", set: "oficina", acc: { en: "Sin él", pose: "encoge", cara: "preocupada" } },
  pasos: [
    { en: "En un ERE", tipo: "cifra", kicker: "ERE o despido objetivo", cifra: "4 años antes", color: "verde", sub: "como máximo" },
    { en: "Pero tienes", tipo: "aviso", etq: "El requisito", titular: "Demostrar que <mark>cobraste la indemnización</mark>", set: "oficina" },
    { en: "Guarda el justificante", tipo: "lista", filas: [["Justificante de la transferencia", "✓"], ["O la reclamación", "✓", "la prueba de que"]] },
    { en: "Y apúntate", tipo: "cifra", kicker: "Inscrito en el paro", cifra: "6 meses", color: "ambar", pose: "movil" },
    { en: "Un despido disciplinario", tipo: "lista", filas: [["Despido disciplinario", "No sirve"], ["Baja voluntaria", "No sirve", "o una baja"]], pose: "encoge", cara: "preocupada" },
  ],
  pregunta: { en: "¿Te ha pasado?", titular: "¿Te ha <span class=\"ambar\">pasado?</span>" },
  final: { frase: "Guárdalo por <mark>si te toca</mark>", fuente: "Art. 207 LGSS: jubilación anticipada por causa no imputable al trabajador." },
});
