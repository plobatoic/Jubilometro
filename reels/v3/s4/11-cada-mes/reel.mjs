// Cada mes cotizado suma. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { reel } from "../../fabrica.mjs"; import { WEB } from "../../comun.mjs";
export default reel({ tema: "Cada mes cuenta", marca: "0,19", musica: "b", prota: "luis",
  guion: `Cada mes que cotizas de más te sube la pensión para siempre. Y se puede calcular.

Con 15 años cotizados cobras el 50 % de tu base reguladora.

Desde 2027, cada mes más suma un 0,19 %.

Luis tiene 20 años cotizados: 60 meses más. Su porcentaje sube al 61,4 %.

Con una base de 1.100 euros, pasa de 550 a 675 euros al mes.

Y con 37 años llegas al 100 %.

¿Cuántos años llevas cotizados? Dímelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  gancho: { kicker: "Cada mes cotizado", titular: "te sube la pensión <span class=\"verde\">para siempre</span>", pose: "senalaArriba", cara: "contenta", acc: { en: "Y se puede", pose: "movilEnsena", cara: "feliz" } },
  pasos: [
    { en: "Con 15 años", tipo: "cifra", kicker: "Con 15 años", cifra: "50 %", sub: "de tu base reguladora" },
    { en: "Desde 2027", tipo: "cifra", kicker: "Cada mes más", cifra: "+0,19 %", color: "verde" },
    { en: "Luis tiene", tipo: "cifra", kicker: "20 años cotizados", cifra: "61,4 %", color: "verde", set: "oficina", cara: "contenta" },
    { en: "Con una base", tipo: "lista", filas: [["Con 15 años", "550 €"], ["Con 20 años", "675 €", "a 675"]], pose: "celebra", cara: "feliz" },
    { en: "Y con 37", tipo: "cifra", kicker: "Con 37 años", cifra: "100 %", color: "verde" },
  ],
  pregunta: { en: "¿Cuántos años", titular: "¿Cuántos años <span class=\"ambar\">llevas?</span>" },
  final: { frase: "Guárdalo y <mark>cuenta tus meses</mark>", fuente: "Art. 210 LGSS y disp. trans. 9.ª: escala de porcentajes desde 2027." },
});
