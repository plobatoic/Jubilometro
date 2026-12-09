// 15 años o 37 años cotizados. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { cta, CAM } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  tema: "15 o 37 años", marcaAgua: "37",
  guion: `Luis y Rosa se jubilan el mismo año, con el mismo sueldo. Pero uno cobra el doble que el otro. La diferencia está en un solo número.

Rosa cotizó 15 años. Es el mínimo, y le da el 50 % de su base reguladora.

Luis cotizó 37 años. Con eso llega al 100 %.

Misma base, mismo año, pero la pensión de Luis es el doble.

Entre 15 y 37 años, cada mes cotizado suma un poco más de porcentaje. Y para tener pensión, al menos 2 de los años cotizados tienen que estar entre los últimos 15 antes de jubilarte.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

¿Te faltan años? Cada año que sumes cuenta. Guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "reposo", cara: "neutra" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "reposo", cara: "neutra" } } },
      html: `
        <div class="kicker" data-a="fijo">Mismo sueldo, mismo año</div>
        <div class="titular relieve" data-a="fijo">Uno cobra el doble</div>` },
    { en: "Rosa cotizó", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="kicker">Rosa · 15 años cotizados</div>
        <div class="cifra m ambar" data-en="le da el 50" data-a="cuenta" data-valor="50" data-suf=" %">0 %</div>
        <div class="titular s" data-a="sube">de su base reguladora</div>` },
    { en: "Luis cotizó", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Luis · 37 años cotizados</div>
        <div class="cifra m verde" data-en="llega al 100" data-a="cuenta" data-valor="100" data-suf=" %">0 %</div>` },
    { en: "Misma base", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "brazosArriba", cara: "sorpresa" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Rosa · 15 años</span><b>50 %</b></div>
          <div class="par" data-a="sube"><span>Luis · 37 años</span><b>100 %</b></div>
        </div>` },
    { en: "Entre 15 y 37", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="fila" data-a="sube"><div class="ico si">✓</div><div>Cada mes cotizado suma<small>entre los 15 y los 37 años</small></div></div>
        <div class="fila" data-en="al menos 2" data-a="sube"><div class="ico n">!</div><div>2 años en los últimos 15<small>para tener derecho a pensión</small></div></div>` },
    { en: "¿Te faltan años?", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: cta("¿Te faltan años? <mark>Cada año cuenta</mark>", "Escala de porcentajes por años cotizados, art. 210 LGSS (valores desde 2027).") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">15 o 37 años cotizados</div>
    <div class="cifra xl verde" data-a="fijo">50 % vs 100 %</div>`,
};
