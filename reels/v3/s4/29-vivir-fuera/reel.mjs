// Cobrar la pensión viviendo fuera. Fuente: contenido/jubilacion/trabajado-en-otro-pais/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Vivir fuera", marca: "✈", musica: "a", prota: "rosa",
  guion: `¿Te vas a vivir fuera de España al jubilarte? Puedes seguir cobrando la pensión. Pero hay dos cosas que debes saber.

La pensión española se cobra aunque vivas en otro país.

Pero tendrás que demostrar cada cierto tiempo que sigues con vida: la fe de vida.

Y el complemento a mínimos lo pierdes: exige vivir en España.

Si tu pensión es baja, haz la cuenta antes de irte.

¿Te irías a vivir fuera? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Jubilarte fuera", titular: "Cobras la pensión, <span class=\"ambar\">pero ojo</span>", pose: "movilEnsena", cara: "feliz", acc: { en: "Pero hay dos", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "La pensión española", tipo: "titular", kicker: "Viviendo fuera", titular: "La pensión <span class=\"verde\">se cobra</span>", pose: "pulgar", cara: "feliz" },
    { en: "Pero tendrás", tipo: "aviso", etq: "1 · Cada cierto tiempo", titular: "La <mark>fe de vida</mark>", set: "oficina", cara: "contenta" },
    { en: "Y el complemento", tipo: "aviso", etq: "2 · Lo pierdes", titular: "El <mark>complemento a mínimos</mark>", pose: "encoge", cara: "preocupada" },
    { en: "Si tu pensión", tipo: "titular", kicker: "Consejo", titular: "Haz la cuenta <span class=\"ambar\">antes de irte</span>" },
  ],
  pregunta: { en: "¿Te irías", titular: "¿Te irías <span class=\"ambar\">a vivir fuera?</span>" },
  final: { frase: "Guárdalo antes de <mark>hacer las maletas</mark>", fuente: "Art. 59 LGSS: el complemento a mínimos exige residir en España." },
});
