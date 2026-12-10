// ERE con 55 años: convenio especial. Fuente: contenido/jubilacion/convenio-especial/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "ERE con 55", marca: "55", musica: "c", prota: "luis",
  guion: `Si te despiden en un ERE con 55 años o más, la empresa tiene que pagarte las cotizaciones un tiempo. Por ley.

En los despidos colectivos de trabajadores de 55 o más, es obligatorio firmar un convenio especial.

Durante un tiempo, lo paga la empresa.

Después, lo pagas tú hasta jubilarte.

Así no dejas lagunas y tu pensión no baja.

Pide a tu empresa los detalles del convenio.

¿Te ha tocado un ERE? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "ERE con 55 años", titular: "La empresa <span class=\"verde\">cotiza por ti</span>", pose: "carpeta", cara: "preocupada", set: "oficina", acc: { en: "Por ley", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "En los despidos", tipo: "titular", kicker: "ERE con 55 o más", titular: "Convenio especial <span class=\"ambar\">obligatorio</span>" },
    { en: "Durante un tiempo", tipo: "lista", filas: [["Primero", "Paga la empresa"]], pose: "pulgar", cara: "feliz" },
    { en: "Después", tipo: "lista", filas: [["Primero", "Paga la empresa"], ["Después", "Pagas tú"]] },
    { en: "Así no dejas", tipo: "titular", kicker: "Resultado", titular: "Sin lagunas: <span class=\"verde\">tu pensión no baja</span>" },
    { en: "Pide a tu empresa", tipo: "aviso", etq: "Consejo", titular: "Pide los <mark>detalles del convenio</mark>", set: "oficina", cara: "contenta" },
  ],
  pregunta: { en: "¿Te ha tocado", titular: "¿Te ha tocado <span class=\"ambar\">un ERE?</span>" },
  final: { frase: "Guárdalo por <mark>si te toca</mark>", fuente: "Art. 51.9 del Estatuto de los Trabajadores y disp. adic. 31.ª LGSS." },
});
