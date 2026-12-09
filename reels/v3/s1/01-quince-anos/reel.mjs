// 15 años cotizados: qué pensión te queda. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "15 años cotizados", marcaAgua: "15",
  guion: `Luis cotizó 15 años justos. Pidió la jubilación… y le dieron solo la mitad. ¿Por qué?

Porque con 15 años cotizados tienes derecho a pensión, pero solo al 50 % de tu base reguladora.

Y hay un requisito que pilla a mucha gente: al menos dos de esos 15 años tienen que estar dentro de los últimos 15 antes de jubilarte.

Además, con tan pocos años no hay atajo: en 2027 te jubilas a los 67.

La buena noticia es que cada mes que sumas a partir de ahí sube el porcentaje, hasta el 100 % con 37 años cotizados.

Y si la pensión sale muy baja, puede entrar el complemento a mínimos, según tus ingresos.

¿Cuántos años llevas tú cotizados? Cuéntamelo en los comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta", acciones: [{ en: "solo la mitad", pose: "encoge", cara: "preocupada" }] } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Por qué?" }] },
      html: `
        <div class="kicker" data-a="fijo">15 años cotizados</div>
        <div class="titular relieve" data-a="fijo">Y le dieron <span class="rojo">solo la mitad</span></div>` },
    { en: "Porque con 15", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "neutra" } } },
      html: `
        <div class="kicker">Con 15 años cotizados</div>
        <div class="cifra verde relieve" data-a="golpe3d">50 %</div>
        <div class="titular s relieve" data-a="sube">de tu base reguladora</div>` },
    { en: "Y hay un requisito", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "preocupada" } } },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">El requisito que pilla a mucha gente</div>
          <div class="titular s">2 años dentro de <mark>los últimos 15</mark></div>
        </div>` },
    { en: "Además, con tan pocos", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "encoge", cara: "neutra" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["2027", "67", "#3d86e0"], a: ["2027", "67", "#3d86e0"], en: "te jubilas a los 67" }] },
      html: `
        <div class="kicker">Edad en 2027</div>
        <div class="cifra relieve" data-a="golpe3d">67 años</div>
        <div class="titular s relieve" data-a="sube">no hay atajo</div>` },
    { en: "La buena noticia", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Cada mes suma</div>
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>15 años</span><b>50 %</b></div>
          <div class="par" data-en="hasta el 100" data-a="giro3d"><span>37 años</span><b class="verde">100 %</b></div>
        </div>` },
    { en: "Y si la pensión", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "pulgar", cara: "contenta" } } },
      html: `
        <div class="kicker">Red de seguridad</div>
        <div class="titular relieve" data-a="golpe3d">Complemento <span class="ambar">a mínimos</span></div>
        <div class="nota" data-en="según tus ingresos" data-a="aparece">Según tus ingresos.</div>` },
    { en: "¿Cuántos años", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuántos años <span class="ambar">llevas tú?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Guárdalo y pásaselo a <mark>quien vaya justo de años</mark>", "LGSS, arts. 205 y 210. Edad 2027 con menos de 38 años y 6 meses cotizados.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">15 años cotizados</div>
    <div class="titular relieve" data-a="fijo">Y le dieron <span class="rojo">solo la mitad</span></div>`,
};
