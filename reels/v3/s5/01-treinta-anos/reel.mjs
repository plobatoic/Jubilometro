// 30 años cotizados: qué porcentaje cobras (2026 y 2027). Fuente: contenido/cuanto-cobrare/porcentaje-anos-cotizados/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "30 años cotizados", marcaAgua: "30",
  guion: `Con 30 años cotizados no cobras el 100 % de tu pensión. Cobras el 85 %. Y desde el 1 de enero, todavía menos.

Con 15 años cotizados empiezas en el 50 % de tu base reguladora.

Y cada mes que cotizas de más, sube un poco.

Con 30 años llegas al 85,18 %, si te jubilas este año.

Pero desde 2027 la escala cambia: con 30 años, el 84,20 %.

Con una base de 1.500 euros, son 1.278 euros al mes este año, y 1.263 desde enero.

Y desde 2027, para el 100 % necesitas 37 años.

¿Cuántos años llevas tú? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta", acciones: [{ en: "Cobras el 85", pose: "encoge", cara: "preocupada" }, { en: "todavía menos", pose: "piensa", cara: "sorpresa" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "30 años cotizados" }] },
      html: `
        <div class="kicker" data-a="fijo">30 años cotizados</div>
        <div class="titular relieve" data-a="fijo">Y no cobras <span class="rojo">el 100 %</span></div>
        <div class="cifra m ambar relieve" data-en="Cobras el 85" data-a="golpe3d">85 %</div>` },
    { en: "Con 15 años cotizados", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "neutra" } } },
      html: `
        <div class="kicker">Con 15 años cotizados</div>
        <div class="cifra verde relieve" data-a="golpe3d">50 %</div>
        <div class="titular s relieve" data-a="sube">de tu base reguladora</div>` },
    { en: "Y cada mes", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">Cada mes cotizado suma</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>15 años</span><b>50 %</b></div>
          <div class="par" data-a="giro3d"><span>20 años</span><b>62,38 %</b></div>
          <div class="par" data-a="sube"><span>25 años</span><b>73,78 %</b></div>
        </div>` },
    { en: "Con 30 años llegas", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "contenta" } } },
      html: `
        <div class="kicker">30 años · jubilación en 2026</div>
        <div class="cifra m verde relieve" data-a="cuenta" data-valor="85.18" data-dec="2" data-suf=" %">0 %</div>
        <div class="titular s relieve" data-en="si te jubilas" data-a="sube">si te jubilas este año</div>` },
    { en: "Pero desde 2027", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "encoge", cara: "preocupada" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["DIC", "2026", "#3d86e0"], a: ["ENE", "2027", "#c24b43"], en: "la escala cambia" }] },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Desde el 1 de enero de 2027</div>
          <div class="titular s">30 años = <mark>84,20 %</mark></div>
        </div>` },
    { en: "Con una base", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "movilEnsena", cara: "neutra" } } },
      html: `
        <div class="kicker">Base reguladora de 1.500 €</div>
        <div class="tarjeta">
          <div class="par" data-en="son 1.278" data-a="sube"><span>Jubilado en 2026</span><b class="verde">1.278 €</b></div>
          <div class="par" data-en="y 1.263" data-a="giro3d"><span>Jubilado en 2027</span><b>1.263 €</b></div>
        </div>` },
    { en: "Y desde 2027, para", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">Para cobrar el 100 % desde 2027</div>
        <div class="cifra verde relieve" data-a="golpe3d">37 años</div>
        <div class="titular s relieve" data-a="sube">cotizados</div>` },
    { en: "¿Cuántos años", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { luis: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, rosa: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuántos años <span class="ambar">llevas tú?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Pásaselo a <mark>quien esté cerca de jubilarse</mark>", "LGSS, art. 210. Escalas de 2026 y de 2027. Importes brutos sobre la base reguladora.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">30 años cotizados</div>
    <div class="titular relieve" data-a="fijo">Y no cobras <span class="rojo">el 100 %</span></div>`,
};
