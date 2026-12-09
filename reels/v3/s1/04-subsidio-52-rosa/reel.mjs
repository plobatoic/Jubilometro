// Rosa, 56 años, en paro: el subsidio de +52. Fuente: contenido/jubilacion/subsidio-mayores-52/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("a"),
  tema: "Subsidio +52", marcaAgua: "+52",
  guion: `A Rosa, con 56 años, se le acaba el paro. Lo que no sabe es que puede cobrar una ayuda hasta jubilarse. Y casi nadie la conoce.

Es el subsidio para mayores de 52: 480 euros al mes en 2026.

Y no se acaba a los pocos meses: dura hasta su edad ordinaria de jubilación.

Además, el SEPE le cotiza por ella sobre 1.780 euros con 50 al mes. Eso cuenta para su pensión.

¿Qué le piden? Tener cotizado lo necesario para jubilarse, salvo la edad, y que sus rentas propias no pasen de 915 euros con 75 al mes.

¿Conocías esta ayuda? Dímelo en los comentarios.

Pásaselo a quien esté en paro. Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "preocupada", acciones: [{ en: "puede cobrar", pose: "senalaArriba", cara: "sorpresa" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Fin del paro" }] },
      html: `
        <div class="kicker" data-a="fijo">Rosa, 56 años</div>
        <div class="titular relieve" data-a="fijo">Se le acaba el paro</div>
        <div class="sub" data-en="puede cobrar" data-a="sube">…y puede cobrar hasta jubilarse 👇</div>` },
    { en: "Es el subsidio", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "reposo", cara: "contenta", acciones: [{ en: "480 euros", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "monedas", en: "480 euros", n: 36 }] },
      html: `
        <div class="kicker">Subsidio para mayores de 52</div>
        <div class="cifra m ambar" data-en="480 euros" data-a="cuenta" data-valor="480" data-suf=" €">0 €</div>
        <div class="titular s" data-a="sube">al mes en 2026</div>` },
    { en: "Y no se acaba", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="paso" data-a="sube"><div class="num">⏳</div><div class="tx">Dura hasta tu edad ordinaria<small>de jubilación</small></div></div>` },
    { en: "Además, el SEPE", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "movilEnsena", cara: "contenta" } } },
      html: `
        <div class="kicker">Y cotiza por ella</div>
        <div class="cifra m azul" data-en="sobre 1.780" data-a="cuenta" data-valor="1780.5" data-dec="2" data-suf=" €">0,00 €</div>
        <div class="fila" data-en="Eso cuenta" data-a="sube"><div class="ico si">✓</div><div>Cuenta para su pensión</div></div>` },
    { en: "¿Qué le piden?", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "piensa", cara: "neutra" } } },
      html: `
        <div class="fila" data-a="sube"><div class="ico n">1</div><div>Cotizado lo necesario para jubilarse<small>salvo la edad</small></div></div>
        <div class="fila" data-en="y que sus rentas" data-a="sube"><div class="ico n">2</div><div>Rentas propias hasta 915,75 €/mes</div></div>` },
    { en: "¿Conocías esta", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "piensa", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Conocías esta ayuda?</div>` },
    { en: "Pásaselo a", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Guárdalo o pásaselo a <mark>quien esté en paro</mark>", "Art. 274.4 LGSS. Cuantía: 80 % del IPREM 2026. Consulta tu caso en el SEPE.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">En paro con más de 52</div>
    <div class="cifra xl ambar" data-a="fijo">480 €</div>
    <div class="titular" data-a="fijo">hasta jubilarte</div>`,
};
