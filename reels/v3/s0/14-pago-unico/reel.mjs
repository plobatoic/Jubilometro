// Pago único por demorar la jubilación. Fuente: contenido/jubilacion/demorada/articulo.md (tabla)
import { cta, CAM } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  tema: "Pago único", marcaAgua: "€",
  guion: `Rosa sigue trabajando un año más después de su edad de jubilación. Y por eso puede cobrar un cheque. Y no es un cheque pequeño.

Su pensión es de 2.000 euros al mes. Por ese año extra, le corresponde un pago único de 9.174 euros.

Si al cumplir su edad ordinaria tuviera 44 años y 6 meses cotizados, sería un 10 % más: 10.092 euros.

Con una pensión de 1.000 euros, el cheque es de unos 6.000 euros por año.

Y si prefiere, en vez del cheque puede elegir un 4 % más de pensión para siempre.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Importes brutos. Guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Rosa trabaja un año más</div>
        <div class="titular relieve" data-a="fijo">y cobra un cheque</div>` },
    { en: "Su pensión", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "reposo", cara: "contenta", acciones: [{ en: "pago único", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "monedas", en: "pago único", n: 40 }] },
      html: `
        <div class="kicker">Pensión de 2.000 €/mes</div>
        <div class="cifra m verde" data-en="pago único" data-a="cuenta" data-valor="9174.83" data-dec="2" data-suf=" €">0,00 €</div>
        <div class="titular s" data-a="sube">por cada año de demora</div>` },
    { en: "Si al cumplir", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "sorpresa" } } },
      html: `
        <div class="kicker">Con 44 años y 6 meses cotizados</div>
        <div class="cifra m azul" data-a="pop">10.092 €</div>
        <div class="titular s" data-a="sube">un 10 % más</div>` },
    { en: "Con una pensión", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "movilEnsena", cara: "neutra" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Pensión 1.000 €</span><b>6.028 €</b></div>
          <div class="par" data-a="sube"><span>Pensión 2.000 €</span><b>9.175 €</b></div>
        </div>` },
    { en: "Y si prefiere", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="kicker">O en vez del cheque</div>
        <div class="cifra m verde" data-a="pop">+4 %</div>
        <div class="titular s" data-a="sube">de pensión para siempre</div>` },
    { en: "Importes brutos", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: cta("Trabajar un año más <mark>tiene premio</mark>", "Art. 210.2 LGSS. Importes brutos por año completo de demora, sin revalorizaciones.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Trabajar un año más</div>
    <div class="cifra xl verde" data-a="fijo">9.174 €</div>
    <div class="titular" data-a="fijo">de cheque</div>`,
};
