// Autónomos: lagunas a cero. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Lagunas autónomos", marca: "0", musica: "a", prota: "luis",
  guion: `Si eres autónomo y dejas de cotizar antes de jubilarte, esos meses cuentan como cero. Y te bajan la pensión.

Los meses sin cotizar se llaman lagunas.

A un asalariado, la Seguridad Social se las rellena con la base mínima.

A un autónomo, no: cuentan como cero.

Solo se salvan los seis meses siguientes al paro de autónomos.

Si vas a cerrar, mira el convenio especial para seguir cotizando.

¿Eres autónomo? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Autónomos", titular: "Meses sin cotizar <span class=\"rojo\">= cero</span>", pose: "encoge", cara: "preocupada", acc: { en: "Y te bajan", pose: "piensa", cara: "preocupada" } },
  pasos: [
    { en: "Los meses", tipo: "titular", kicker: "Se llaman", titular: "<span class=\"ambar\">Lagunas</span>" },
    { en: "A un asalariado", tipo: "lista", filas: [["Asalariado", "Base mínima"]], set: "oficina", cara: "contenta" },
    { en: "A un autónomo", tipo: "cifra", kicker: "Autónomo", cifra: "0 €", color: "rojo", pose: "encoge", cara: "preocupada" },
    { en: "Solo se salvan", tipo: "titular", kicker: "Excepción", titular: "6 meses tras el <span class=\"verde\">cese de actividad</span>" },
    { en: "Si vas a cerrar", tipo: "titular", kicker: "Solución", titular: "Convenio <span class=\"verde\">especial</span>", pose: "pulgar", cara: "feliz" },
  ],
  pregunta: { en: "¿Eres autónomo?", titular: "¿Eres <span class=\"ambar\">autónomo?</span>" },
  final: { frase: "Guárdalo antes de <mark>cerrar el negocio</mark>", fuente: "Art. 209.1.b LGSS (integración de lagunas) y disp. adic. sobre autónomos." },
});
