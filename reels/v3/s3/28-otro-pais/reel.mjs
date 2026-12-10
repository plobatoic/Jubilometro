// Trabajado en otro país. Fuente: contenido/jubilacion/trabajado-en-otro-pais/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Trabajado fuera", marca: "UE", musica: "c", prota: "rosa",
  guion: `¿Trabajaste unos años en Alemania, Francia o Argentina? Esos años no se pierden para tu jubilación.

Si es un país de la Unión Europea o con convenio, los años se suman a los de España.

Rosa tiene 20 años aquí y 12 en Alemania: cuentan como 32.

Después, cada país paga su parte de la pensión. España, la de los 20 años.

Y cada país aplica su propia edad de jubilación.

Ojo: los años en un país sin convenio no cuentan.

¿Has trabajado fuera? Dime dónde en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "¿Trabajaste fuera?", titular: "Esos años <span class=\"verde\">no se pierden</span>", pose: "piensa", cara: "preocupada", bocadillo: "?", acc: { en: "Esos años", pose: "pulgar", cara: "feliz" } },
  pasos: [
    { en: "Si es un país", tipo: "titular", kicker: "UE o país con convenio", titular: "Los años <span class=\"verde\">se suman</span>" },
    { en: "Rosa tiene", tipo: "lista", filas: [["En España", "20 años"], ["En Alemania", "12 años", "y 12 en Alemania"], ["Cuentan como", "32 años", "cuentan como 32"]] },
    { en: "Después", tipo: "titular", kicker: "Al cobrar", titular: "Cada país <span class=\"ambar\">paga su parte</span>", set: "oficina", cara: "contenta" },
    { en: "Y cada país", tipo: "titular", kicker: "Edad de jubilación", titular: "La de <span class=\"ambar\">cada país</span>" },
    { en: "Ojo", tipo: "aviso", etq: "Ojo", titular: "País sin convenio: <mark>no cuentan</mark>", pose: "encoge", cara: "preocupada" },
  ],
  pregunta: { en: "¿Has trabajado fuera?", titular: "¿Has trabajado <span class=\"ambar\">fuera?</span>" },
  final: { frase: "Guárdalo si <mark>trabajaste fuera</mark>", fuente: "Reglamento (CE) 883/2004 y convenios bilaterales y multilateral iberoamericano de Seguridad Social." },
});
