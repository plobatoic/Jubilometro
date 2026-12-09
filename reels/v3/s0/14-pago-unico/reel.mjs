// Pago único por demorar la jubilación. Fuente: contenido/jubilacion/demorada/articulo.md (tabla)
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("a"),
  tema: "Pago único", marcaAgua: "€",
  guion: `Rosa trabajó un año más de lo necesario. Y la Seguridad Social le pagó más de 9.000 euros de golpe.

Es la jubilación demorada, y está en la ley.

Con una pensión de 2.000 euros al mes, por ese año le corresponde un pago único de 9.174 euros.

Y con 44 años y medio cotizados, sería un 10 % más: 10.092 euros.

Si cobras 1.000 euros de pensión, el cheque ronda los 6.000 por año.

O, en vez del cheque, un 4 % más de pensión para toda la vida.

¿Tú qué cogerías? Dímelo en comentarios.

Importes brutos. Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta", acciones: [{ en: "le pagó", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "monedas", en: "de golpe", n: 34 }] },
      html: `
        <div class="kicker" data-a="fijo">Trabajó un año más</div>
        <div class="titular relieve" data-a="fijo">y cobró <span class="verde">+9.000 €</span> de golpe</div>` },
    { en: "Es la jubilación demorada", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">Está en la ley</div>
        <div class="titular relieve" data-a="golpe3d">Jubilación <span class="ambar">demorada</span></div>` },
    { en: "Con una pensión de", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "reposo", cara: "contenta", acciones: [{ en: "pago único", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "monedas", en: "pago único", n: 40 }] },
      html: `
        <div class="kicker">Pensión de 2.000 € al mes</div>
        <div class="cifra m verde relieve" data-en="pago único" data-a="cuenta" data-valor="9174" data-dec="0" data-suf=" €">0 €</div>
        <div class="titular s relieve" data-a="sube">por un año de demora</div>` },
    { en: "Y con 44", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "brazosArriba", cara: "sorpresa" } } },
      html: `
        <div class="kicker">Con 44,5 años cotizados</div>
        <div class="cifra m ambar relieve" data-a="golpe3d">10.092 €</div>
        <div class="titular s relieve" data-a="sube">un 10 % más</div>` },
    { en: "Si cobras 1.000", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "movilEnsena", cara: "neutra" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>Pensión 1.000 €</span><b>6.028 €</b></div>
          <div class="par" data-a="sube"><span>Pensión 2.000 €</span><b>9.174 €</b></div>
        </div>` },
    { en: "O, en vez del cheque", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="kicker">O en vez del cheque</div>
        <div class="cifra m verde relieve" data-a="golpe3d">+4 %</div>
        <div class="titular s relieve" data-a="sube">de pensión para toda la vida</div>` },
    { en: "¿Tú qué cogerías", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "piensa", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">¿Tú qué harías?</div>
        <div class="titular relieve" data-a="golpe3d">¿Cheque <span class="ambar">o +4 % para siempre?</span></div>` },
    { en: "Importes brutos", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Trabajar un año más <mark>tiene premio</mark>", "Art. 210.2 LGSS. Importes brutos por año completo de demora, sin revalorizaciones.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Trabajó un año más</div>
    <div class="titular relieve" data-a="fijo">y cobró <span class="verde">+9.000 €</span> de golpe</div>`,
};
