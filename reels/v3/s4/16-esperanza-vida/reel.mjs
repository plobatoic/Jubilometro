// Esperanza de vida a los 65. Fuente: contenido/jubilacion/compensa-jubilarse-antes/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Cuántos años cobras", marca: "23", musica: "c", prota: "rosa",
  guion: `Si llegas a los 65, cobrarás la pensión de media casi 20 años. Si eres mujer, más de 23.

Según el INE, a los 65 un hombre vive de media casi 20 años más. Una mujer, 23 y medio.

Por eso, un recorte por jubilarte antes pesa mucho: lo pagas todos esos años.

Y un 4 % más por retrasarla, también lo cobras todos esos años.

Antes de decidir, piensa en 20 años, no en dos.

¿Te lo esperabas? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Desde los 65", titular: "<span class=\"verde\">20 años</span> cobrando pensión", pose: "movilEnsena", cara: "sorpresa", acc: { en: "Si eres mujer", pose: "celebra", cara: "feliz" } },
  pasos: [
    { en: "Según el INE", tipo: "lista", filas: [["Hombres", "19,9 años"], ["Mujeres", "23,6 años", "Una mujer"]] },
    { en: "Por eso", tipo: "aviso", etq: "Jubilarte antes", titular: "El recorte <mark>lo pagas todos esos años</mark>", set: "oficina" },
    { en: "Y un 4", tipo: "cifra", kicker: "Retrasarla un año", cifra: "+4 %", color: "verde", sub: "todos esos años", pose: "pulgar", cara: "feliz" },
    { en: "Antes de decidir", tipo: "titular", kicker: "Consejo", titular: "Piensa en <span class=\"ambar\">20 años</span>, no en 2" },
  ],
  pregunta: { en: "¿Te lo esperabas?", titular: "¿Te lo <span class=\"ambar\">esperabas?</span>" },
  final: { frase: "Guárdalo antes de <mark>decidir</mark>", fuente: "INE: esperanza de vida a los 65 años (2024): 19,87 hombres y 23,64 mujeres." },
});
