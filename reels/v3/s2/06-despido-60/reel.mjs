// Despido a los 60: paro, subsidio y jubilación. Fuente: contenido/jubilacion/despido-a-los-60/articulo.md
import { cta } from "../../comun.mjs";
export default {
  tema: "Despido a los 60", marcaAgua: "60",
  guion: `Si te despiden con 60 años, tienes un camino de tres pasos hasta la jubilación.

Paso uno: el paro. Hasta 2 años, y mientras lo cobras sigues cotizando.

Paso dos: cuando se acaba, el subsidio para mayores de 52. 480 euros al mes, hasta tu edad de jubilación.

Paso tres: la jubilación. Si el despido fue un ERE o un despido objetivo, puedes adelantarla: en 2027, desde los 63. O desde los 61 si tienes 38 años y medio cotizados.

Y un consejo: pide el paro en los 15 días hábiles siguientes al despido.

Guárdatelo, o pásaselo a quien le acaba de pasar.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Despedido a los 60</div>
        <div class="cifra azul" data-a="fijo">3 pasos</div>
        <div class="titular s" data-a="fijo">hasta tu jubilación</div>` },
    { en: "Paso uno", html: `
        <div class="paso" data-a="sube"><div class="num">1</div><div class="tx">El paro<small>hasta 2 años</small></div></div>
        <div class="fila" data-en="sigues cotizando" data-a="sube"><div class="ico si">✓</div><div>Sigues cotizando</div></div>` },
    { en: "Paso dos", html: `
        <div class="paso" data-a="sube"><div class="num">2</div><div class="tx">Subsidio para mayores de 52</div></div>
        <div class="cifra m ambar" data-en="480 euros" data-a="cuenta" data-valor="480" data-suf=" €">0 €</div>
        <div class="titular s" data-en="hasta tu edad" data-a="sube">al mes, hasta tu edad de jubilación</div>` },
    { en: "Paso tres", html: `
        <div class="paso" data-a="sube"><div class="num">3</div><div class="tx">Jubilación anticipada<small>si fue ERE o despido objetivo</small></div></div>
        <div class="tarjeta">
          <div class="par" data-en="desde los 63" data-a="sube"><span>En 2027</span><b>63 años</b></div>
          <div class="par" data-en="O desde los 61" data-a="sube"><span>Con 38,5 años cotizados</span><b>61 años</b></div>
        </div>` },
    { en: "Y un consejo", html: `
        <div class="kicker">Un consejo</div>
        <div class="cifra m rojo" data-a="pop">15 días</div>
        <div class="titular s" data-a="sube">hábiles para pedir el paro</div>` },
    { en: "Guárdatelo", html: cta("Pásaselo a <mark>quien le acaba de pasar</mark>", "Arts. 269, 274 y 207 LGSS. La anticipada involuntaria exige 33 años cotizados y tiene recorte.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Despido a los 60</div>
    <div class="cifra xl azul" data-a="fijo">3 pasos</div>
    <div class="titular" data-a="fijo">hasta jubilarte</div>`,
};
