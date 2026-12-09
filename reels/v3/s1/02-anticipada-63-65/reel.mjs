// Jubilarse a los 63 o esperar a los 65. Fuente: contenido/jubilacion/anticipada-voluntaria/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("c"),
  tema: "63 o 65", marcaAgua: "63",
  guion: `Luis tiene 63 años. Si se jubila ya, en vez de esperar a los 65, puede perder unos 60.000 euros. Te explico por qué.

Luis tiene más de 38 años y medio cotizados, así que su edad ordinaria es 65. Puede adelantarse hasta 2 años, si tiene al menos 35 cotizados.

Pero adelantarse tiene precio: un 19 % menos de pensión, para siempre. Y ese recorte no se recupera nunca, ni siquiera al cumplir los 65.

Su pensión de 2.000 euros se queda en 1.620 euros al mes.

Son 380 euros menos cada mes. En toda la jubilación, unos 60.000 euros.

¿Tú te jubilarías antes o esperarías? Dímelo en los comentarios.

Antes de decidir, calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "neutra" } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", t: 0.3, hasta: 2.4 }] },
      html: `
        <div class="kicker" data-a="fijo">Luis, 63 años</div>
        <div class="titular relieve" data-a="fijo">¿Jubilarse ya o esperar a los 65?</div>` },
    { en: "Luis tiene más", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "contenta" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["EDAD ORDINARIA", "65", "#3d86e0"], a: ["ANTICIPADA", "63", "#c24b43"], en: "Puede adelantarse" }] },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>38,5 años cotizados</span><b>65 años</b></div>
          <div class="par" data-en="Puede adelantarse" data-a="sube"><span>Adelanto máximo</span><b>2 años</b></div>
          <div class="par" data-en="si tiene al menos" data-a="sube"><span>Requisito</span><b>35 cotizados</b></div>
        </div>` },
    { en: "Pero adelantarse", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="kicker">El precio</div>
        <div class="cifra m rojo" data-en="un 19" data-a="cuenta" data-valor="19" data-pre="−" data-suf=" %">0 %</div>
        <div class="titular s" data-en="para siempre" data-a="sube">de pensión, para siempre</div>` },
    { en: "Su pensión", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "movilEnsena", cara: "neutra" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>A los 65</span><b>2.000 €</b></div>
          <div class="par" data-en="se queda en" data-a="sube"><span>A los 63</span><b>1.620 €</b></div>
        </div>` },
    { en: "Son 380", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "brazosArriba", cara: "sorpresa" } }, atrezo: [{ tipo: "monedas", en: "60.000", n: 30 }] },
      html: `
        <div class="cifra m ambar" data-a="pop">−380 €/mes</div>
        <div class="titular s" data-en="En toda" data-a="sube">En toda la jubilación, unos</div>
        <div class="cifra m rojo" data-en="60.000" data-a="cuenta" data-valor="60000" data-suf=" €">0 €</div>` },
    { en: "¿Tú te", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "piensa", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Tú te jubilarías antes o esperarías?</div>` },
    { en: "Antes de decidir", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Antes de decidir, <mark>haz tu cálculo</mark>", "Coeficientes reductores de la jubilación anticipada voluntaria (art. 208 LGSS). Ejemplo ilustrativo.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">¿A los 63 o a los 65?</div>
    <div class="cifra xl rojo" data-a="fijo">−19 %</div>
    <div class="titular" data-a="fijo">para siempre</div>`,
};
