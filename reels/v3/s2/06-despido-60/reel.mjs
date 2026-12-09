// Despido a los 60: paro, subsidio y jubilación. Fuente: contenido/jubilacion/despido-a-los-60/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("c"),
  tema: "Despido a los 60", marcaAgua: "60",
  guion: `A Luis lo despidieron con 60 años. Pensaba que se quedaba sin nada hasta la jubilación. Se equivocaba: tiene un camino de tres pasos.

Paso uno: el paro. Hasta dos años, y mientras lo cobra sigue cotizando para su pensión.

Paso dos, el que casi nadie conoce: cuando se acaba el paro, el subsidio para mayores de 52. Son 480 euros al mes, hasta su edad de jubilación.

Paso tres: la jubilación. Si el despido fue un ERE o un despido objetivo, puede adelantarla. En 2027, desde los 63. O desde los 61 si tiene 38 años y medio cotizados.

Y un consejo importante: pide el paro en los 15 días hábiles siguientes al despido.

¿Conoces a alguien a quien le haya pasado? Dímelo en los comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "encoge", cara: "preocupada", acciones: [{ en: "Se equivocaba", pose: "senalaArriba", cara: "contenta" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Despido" }] },
      html: `
        <div class="kicker" data-a="fijo">Despedido a los 60</div>
        <div class="titular relieve" data-a="fijo">No se queda <span class="verde">sin nada</span></div>
        <div class="nota" data-en="tiene un camino" data-a="aparece">3 pasos hasta la jubilación 👇</div>` },
    { en: "Paso uno", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "neutra" } } },
      html: `
        <div class="paso" data-a="giro3d"><div class="num">1</div><div class="tx">El paro<small>hasta 2 años</small></div></div>
        <div class="fila" data-en="sigue cotizando" data-a="sube"><div class="ico si">✓</div><div>Sigue cotizando para su pensión</div></div>` },
    { en: "Paso dos", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "sorpresa", acciones: [{ en: "Son 480", pose: "celebra", cara: "feliz" }] } } },
      html: `
        <div class="paso" data-a="giro3d"><div class="num">2</div><div class="tx">Subsidio para mayores de 52<small>el que casi nadie conoce</small></div></div>
        <div class="cifra m ambar relieve" data-en="Son 480" data-a="golpe3d">480 €/mes</div>
        <div class="nota" data-en="hasta su edad" data-a="aparece">Hasta la edad de jubilación.</div>` },
    { en: "Paso tres", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "pulgar", cara: "contenta" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["JUBILACIÓN", "67", "#3d86e0"], a: ["ANTICIPADA", "63", "#1f9d6b"], en: "En 2027, desde" }] },
      html: `
        <div class="paso" data-a="giro3d"><div class="num">3</div><div class="tx">Jubilación anticipada<small>si fue un ERE o despido objetivo</small></div></div>
        <div class="tarjeta">
          <div class="par" data-en="En 2027, desde" data-a="sube"><span>En 2027</span><b>desde los 63</b></div>
          <div class="par" data-en="O desde los" data-a="sube"><span>Con 38,5 años cotizados</span><b>desde los 61</b></div>
        </div>` },
    { en: "Y un consejo", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } } },
      html: `
        <div class="kicker">No te despistes</div>
        <div class="cifra relieve" data-a="golpe3d">15 días hábiles</div>
        <div class="titular s relieve" data-a="sube">para pedir el paro tras el despido</div>` },
    { en: "¿Conoces a alguien", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "piensa", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Conoces <span class="ambar">un caso así?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Guárdalo o pásaselo a <mark>quien lo necesite</mark>", "Arts. 269, 274 y 207 LGSS. La anticipada involuntaria exige 33 años cotizados y tiene recorte.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Despedido a los 60</div>
    <div class="titular relieve" data-a="fijo">No se queda <span class="verde">sin nada</span></div>`,
};
