// Anticipada por discapacidad del 65 %. Fuente: contenido/jubilacion/anticipada-discapacidad/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Discapacidad 65 %", marca: "62", musica: "c", prota: "luis",
  guion: `Luis tiene una discapacidad del 70 %. Se jubila cinco años antes y cobra su pensión entera.

Con una discapacidad del 65 % o más, tu edad de jubilación baja.

Por cada cuatro años trabajados con ella, un año menos.

Luis ha trabajado 20 años así: se jubila a los 62 en vez de a los 67.

Si además necesitas ayuda de otra persona, es un año menos por cada dos.

El límite: no antes de los 52. Y sin recorte en la pensión.

¿Lo sabías? Compártelo con quien le sirva.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Discapacidad del 70 %", titular: "5 años antes <span class=\"verde\">y sin recorte</span>", pose: "pulgar", cara: "feliz" },
  pasos: [
    { en: "Con una discapacidad", tipo: "titular", kicker: "65 % o más", titular: "Tu edad <span class=\"verde\">baja</span>" },
    { en: "Por cada cuatro", tipo: "lista", filas: [["4 años trabajados", "−1 año de edad"]] },
    { en: "Luis ha trabajado", tipo: "lista", filas: [["Años con discapacidad", "20"], ["Edad ordinaria", "67"], ["Se jubila a los", "62", "se jubila a los 62"]], set: "oficina", cara: "contenta" },
    { en: "Si además", tipo: "titular", kicker: "Con ayuda de otra persona", titular: "<span class=\"verde\">−1 año</span> cada 2" },
    { en: "El límite", tipo: "cifra", kicker: "Edad mínima", cifra: "52 años", color: "ambar", nota: ["sin recorte", "Sin recorte en la pensión."] },
  ],
  pregunta: { en: "¿Lo sabías?", titular: "¿Lo <span class=\"ambar\">sabías?</span>" },
  final: { frase: "Compártelo con <mark>quien le sirva</mark>", fuente: "RD 1539/2003: coeficientes 0,25 y 0,50; edad mínima 52 años." },
});
