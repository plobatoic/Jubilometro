// Jubilación activa. Fuente: contenido/jubilacion/activa/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Jubilación activa", marca: "100", musica: "c", prota: "rosa",
  guion: `Rosa cobra su pensión entera y además sigue trabajando. Y es totalmente legal.

Se llama jubilación activa: cobras parte de la pensión y trabajas a la vez.

La condición: haber retrasado la jubilación al menos un año.

Con un año de retraso cobras el 45 %. Con dos, el 55 %. Con cinco o más, el 100 %.

Y por cada año seguido en activa, sube cinco puntos más.

Cuando dejas de trabajar, vuelves a cobrar la pensión completa.

¿Seguirías trabajando ya jubilado? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Pensión + sueldo", titular: "Cobrar la pensión <span class=\"verde\">y seguir trabajando</span>", pose: "movilEnsena", cara: "feliz", bocadillo: "€", acc: { en: "Y es totalmente", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Se llama", tipo: "titular", kicker: "Se llama", titular: "Jubilación <span class=\"verde\">activa</span>" },
    { en: "La condición", tipo: "aviso", etq: "La condición", titular: "Retrasar la jubilación <mark>al menos 1 año</mark>", set: "oficina", cara: "contenta" },
    { en: "Con un año", tipo: "lista", filas: [["1 año de retraso", "45 %"], ["2 años", "55 %", "Con dos"], ["5 años o más", "100 %", "Con cinco"]] },
    { en: "Y por cada", tipo: "cifra", kicker: "Cada año seguido en activa", cifra: "+5 puntos", color: "verde", pose: "celebra", cara: "feliz" },
    { en: "Cuando dejas", tipo: "titular", kicker: "Al dejar de trabajar", titular: "Pensión <span class=\"verde\">completa</span>" },
  ],
  pregunta: { en: "¿Seguirías trabajando", titular: "¿Seguirías trabajando <span class=\"ambar\">ya jubilado?</span>" },
  final: { frase: "Guárdalo para <mark>cuando te toque</mark>", fuente: "Jubilación activa: art. 214 LGSS, reformado por el RDL 11/2024 (desde el 1-4-2025)." },
});
