// Policía local: el sexto año. Fuente: contenido/jubilacion/anticipada-por-profesion/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Policía local", marca: "37", musica: "b", prota: "luis",
  guion: `Un policía local puede jubilarse seis años antes. Pero desde 2027 ese sexto año cuesta más.

Con el coeficiente de 0,20, el adelanto general es de hasta cinco años.

El sexto año exige una carrera muy larga como policía local.

Desde 2027, 37 años cotizados como policía. Antes eran 36 y medio.

Y sin recorte en la pensión: el tiempo adelantado cuenta como cotizado.

¿Eres policía local? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Policía local", titular: "El sexto año <span class=\"ambar\">cambia en 2027</span>", pose: "senalaArriba", cara: "sorpresa", acc: { en: "Pero desde", pose: "piensa", cara: "preocupada" } },
  pasos: [
    { en: "Con el coeficiente", tipo: "cifra", kicker: "Adelanto general", cifra: "5 años", color: "verde" },
    { en: "El sexto año", tipo: "aviso", etq: "El sexto año", titular: "Exige una <mark>carrera muy larga</mark>", set: "oficina" },
    { en: "Desde 2027", tipo: "lista", filas: [["Hasta 2026", "36,5 años"], ["Desde 2027", "37 años", "Antes eran"]] },
    { en: "Y sin recorte", tipo: "titular", kicker: "Pensión", titular: "<span class=\"verde\">Sin recorte</span>", pose: "pulgar", cara: "feliz" },
  ],
  pregunta: { en: "¿Eres policía", titular: "¿Eres <span class=\"ambar\">policía local?</span>" },
  final: { frase: "Pásaselo a <mark>un compañero</mark>", fuente: "RD 1449/2018 (policía local), art. 206 LGSS." },
});
