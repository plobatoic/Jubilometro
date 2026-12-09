// Anticipada voluntaria vs involuntaria. Fuentes: contenido/jubilacion/anticipada-voluntaria y anticipada-involuntaria
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "Jubilarte antes", marcaAgua: "−",
  guion: `Rosa se jubiló antes porque quiso. A Luis lo despidieron. Los dos se jubilan antes de tiempo, pero Luis puede irse dos años antes que Rosa.

Lo de Rosa es la anticipada voluntaria. Necesitas 35 años cotizados y te puedes adelantar hasta dos años.

Lo de Luis es la anticipada involuntaria: cuando te despiden por un ERE o un despido objetivo. Bastan 33 años cotizados y puedes adelantarte hasta cuatro años.

En 2027, la involuntaria se puede pedir desde los 63. O desde los 61, si tienes 38 años y medio cotizados.

Eso sí, las dos tienen recorte en la pensión, según los meses que adelantes y los años cotizados. Y en la voluntaria, la pensión que te quede tiene que superar la mínima.

¿Tú cuál podrías pedir? Dímelo en los comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "encoge", cara: "preocupada", acciones: [{ en: "pero Luis puede", pose: "senalaArriba", cara: "contenta" }] } } },
      html: `
        <div class="kicker" data-a="fijo">Jubilarse antes</div>
        <div class="titular relieve" data-a="fijo">Ella porque quiso. <span class="ambar">Él, despedido.</span></div>
        <div class="nota" data-en="pero Luis puede" data-a="aparece">Y él puede irse 2 años antes que ella 👇</div>` },
    { en: "Lo de Rosa", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker">Voluntaria</div>
        <div class="tarjeta">
          <div class="par" data-en="Necesitas 35" data-a="giro3d"><span>Años cotizados</span><b>35</b></div>
          <div class="par" data-en="hasta dos años" data-a="giro3d"><span>Adelanto máximo</span><b>2 años</b></div>
        </div>` },
    { en: "Lo de Luis", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "neutra", acciones: [{ en: "hasta cuatro años", pose: "pulgar", cara: "contenta" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "ERE" }] },
      html: `
        <div class="kicker">Involuntaria · ERE o despido objetivo</div>
        <div class="tarjeta">
          <div class="par" data-en="Bastan 33" data-a="giro3d"><span>Años cotizados</span><b>33</b></div>
          <div class="par" data-en="hasta cuatro años" data-a="giro3d"><span>Adelanto máximo</span><b class="verde">4 años</b></div>
        </div>` },
    { en: "En 2027, la involuntaria", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "contenta" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["EDAD", "67", "#3d86e0"], a: ["DESDE", "63", "#1f9d6b"], en: "desde los 63" }] },
      html: `
        <div class="kicker">Involuntaria en 2027</div>
        <div class="cifra verde relieve" data-en="desde los 63" data-a="golpe3d">desde los 63</div>
        <div class="titular s relieve" data-en="O desde los 61" data-a="sube">o desde los 61 con 38,5 años cotizados</div>` },
    { en: "Eso sí", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">En las dos</div>
          <div class="titular s">Hay <mark>recorte</mark> en la pensión</div>
          <div class="nota" data-en="Y en la voluntaria" data-a="aparece">Voluntaria: la pensión tiene que superar la mínima.</div>
        </div>` },
    { en: "¿Tú cuál", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "piensa", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Tú cuál <span class="ambar">podrías pedir?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Saber cuál es la tuya <mark>cambia tu edad</mark>", "Arts. 207 y 208 LGSS. Adelanto contado sobre tu edad ordinaria de jubilación.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Jubilarse antes</div>
    <div class="titular relieve" data-a="fijo">Ella porque quiso. <span class="ambar">Él, despedido.</span></div>`,
};
