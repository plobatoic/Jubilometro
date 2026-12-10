// Anticipada voluntaria: la pensión mínima. Fuente: contenido/jubilacion/anticipada-voluntaria/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Anticipada y mínima", marca: "35", musica: "a", prota: "rosa",
  guion: `Rosa tiene 35 años cotizados y quiere jubilarse antes. Y le dicen que no. Por un requisito que casi nadie conoce.

Para la anticipada voluntaria necesitas 35 años cotizados y adelantar como máximo dos años.

Pero hay más: tu pensión, ya con el recorte, debe superar la mínima de los 65.

Si queda por debajo, no puedes adelantarte. Y no te la completan.

Por eso deja fuera a muchas pensiones bajas.

¿Lo sabías? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "35 años cotizados", titular: "y <span class=\"rojo\">no la dejan</span> jubilarse antes", pose: "encoge", cara: "preocupada", acc: { en: "Por un requisito", pose: "senalaArriba", cara: "sorpresa" } },
  pasos: [
    { en: "Para la anticipada", tipo: "lista", filas: [["Cotizados", "35 años"], ["Adelanto máximo", "2 años", "y adelantar"]] },
    { en: "Pero hay más", tipo: "aviso", etq: "El requisito oculto", titular: "Tu pensión recortada, <mark>por encima de la mínima</mark>", set: "oficina" },
    { en: "Si queda", tipo: "titular", kicker: "Si no llega", titular: "<span class=\"rojo\">No puedes</span> adelantarte", pose: "encoge", cara: "preocupada" },
    { en: "Por eso", tipo: "titular", kicker: "A quién afecta", titular: "A muchas <span class=\"ambar\">pensiones bajas</span>" },
  ],
  pregunta: { en: "¿Lo sabías?", titular: "¿Lo <span class=\"ambar\">sabías?</span>" },
  final: { frase: "Guárdalo antes de <mark>pedirla</mark>", fuente: "Art. 208.1.c LGSS: la pensión resultante debe superar la mínima a los 65 años." },
});
