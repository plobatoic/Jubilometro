// Cuánto tarda la pensión. Fuente: contenido/jubilacion/cuanto-tarda-jubilacion/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("c"),
  tema: "Cuánto tarda", marcaAgua: "90",
  guion: `Rosa acaba de pedir la jubilación. ¿Cuánto tardará en cobrarla? La respuesta la sorprendió.

La ley da a la Seguridad Social hasta 90 días para responder.

Pero en la práctica tarda mucho menos: en octubre de 2026, la media fue de 8,9 días.

¿Y si pasan 90 días sin respuesta? Se entiende denegada, y puede reclamar.

Lo bueno: aunque se retrase, cobra los atrasos desde la fecha de efectos. No pierde ni un euro.

Un consejo: pídela en los tres meses tras dejar de trabajar, y cobras desde el día siguiente.

¿Cuánto tardó la tuya? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "neutra", acciones: [{ en: "La respuesta", pose: "piensa", cara: "sorpresa" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Jubilación" }] },
      html: `
        <div class="kicker" data-a="fijo">Pedir la jubilación</div>
        <div class="titular relieve" data-a="fijo">¿Cuánto tardas <span class="ambar">en cobrarla?</span></div>` },
    { en: "La ley da", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "neutra" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["PLAZO", "90", "#c24b43"], a: ["PLAZO", "90", "#c24b43"], en: "hasta 90 días" }] },
      html: `
        <div class="kicker">Plazo legal</div>
        <div class="cifra relieve" data-a="golpe3d">90 días</div>
        <div class="titular s relieve" data-a="sube">como máximo</div>` },
    { en: "Pero en la práctica", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Media real · octubre de 2026</div>
        <div class="cifra verde relieve" data-a="golpe3d">8,9 días</div>
        <div class="titular s relieve" data-a="sube">mucho menos de lo que crees</div>` },
    { en: "¿Y si pasan", clase: "arriba", transicion: "giro",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "encoge", cara: "preocupada", acciones: [{ en: "puede reclamar", pose: "senalaArriba", cara: "contenta" }] } } },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">90 días sin respuesta</div>
          <div class="titular s">Se entiende <mark>denegada</mark></div>
          <div class="nota" data-en="puede reclamar" data-a="aparece">Y puedes reclamar.</div>
        </div>` },
    { en: "Lo bueno", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "pulgar", cara: "feliz" } }, atrezo: [{ tipo: "monedas", en: "cobra los atrasos", n: 26 }] },
      html: `
        <div class="kicker">Si se retrasa</div>
        <div class="titular relieve" data-en="cobra los atrasos" data-a="golpe3d">Cobras <span class="verde">los atrasos</span></div>
        <div class="nota" data-en="No pierde" data-a="aparece">No pierdes ni un euro.</div>` },
    { en: "Un consejo", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">Un consejo</div>
        <div class="cifra ambar relieve" data-a="golpe3d">3 meses</div>
        <div class="titular s relieve" data-a="sube">tras dejar de trabajar: cobras desde el día siguiente al cese</div>` },
    { en: "¿Cuánto tardó", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "contenta" } }, atrezo: [{ tipo: "bocadillo", quien: "rosa", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuánto tardó <span class="ambar">la tuya?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Guárdalo <mark>para cuando la pidas</mark>", "Plazo de resolución: 90 días; silencio negativo. Fecha de efectos: RD 453/2022. Media de octubre de 2026 según la Seguridad Social.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Pedir la jubilación</div>
    <div class="titular relieve" data-a="fijo">¿Cuánto tardas <span class="ambar">en cobrarla?</span></div>`,
};
