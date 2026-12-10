// Activa compatible con demora. Fuente: contenido/jubilacion/activa/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Demora + activa", marca: "2x", musica: "c", prota: "rosa",
  guion: `Puedes ganar el premio por retrasar tu jubilación y después seguir trabajando cobrando pensión. Desde 2025 se suman.

Si retrasas la jubilación, ganas un 4 % por año, o un cheque.

Desde abril de 2025, ese premio es compatible con la jubilación activa.

Carmen retrasó un año: tiene su 4 % y, trabajando, cobra el 45 % de su pensión.

Lo único: mientras estás en activa, el premio no sigue creciendo.

¿Te lo plantearías? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Desde 2025", titular: "Premio por retrasarla <span class=\"verde\">+ pensión trabajando</span>", pose: "movilEnsena", cara: "feliz", acc: { en: "Desde 2025", pose: "celebra", cara: "feliz" } },
  pasos: [
    { en: "Si retrasas", tipo: "lista", filas: [["Cada año", "+4 %"], ["O", "Un cheque", "o un cheque"]] },
    { en: "Desde abril", tipo: "titular", kicker: "Novedad", titular: "Compatible con la <span class=\"verde\">activa</span>", set: "oficina", cara: "contenta" },
    { en: "Carmen retrasó", tipo: "lista", filas: [["Premio", "+4 %"], ["Pensión trabajando", "45 %", "cobra el 45"]] },
    { en: "Lo único", tipo: "aviso", etq: "Ojo", titular: "En activa el premio <mark>no crece</mark>", pose: "encoge" },
  ],
  pregunta: { en: "¿Te lo plantearías?", titular: "¿Te lo <span class=\"ambar\">plantearías?</span>" },
  final: { frase: "Guárdalo y <mark>planifícalo</mark>", fuente: "Arts. 210 y 214 LGSS, reformados por el RDL 11/2024 (desde el 1-4-2025)." },
});
