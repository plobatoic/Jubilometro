// Te faltan años cotizados: 4 vías. Fuente: contenido/jubilacion/faltan-anos-cotizados/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "Te faltan años", marcaAgua: "+",
  guion: `¿Te faltan años cotizados para jubilarte? No lo des por perdido. Hay cuatro formas legales de sumarlos, y una caduca en 2028.

Una: seguir trabajando, aunque sea a tiempo parcial. Cada día cotizado cuenta.

Dos: firmar un convenio especial con la Seguridad Social y pagar tú mismo las cotizaciones.

Tres, la que caduca: recuperar prácticas y becas antiguas. Puedes sumar hasta 5 años, pero el plazo acaba el 31 de diciembre de 2028.

Cuatro: revisar tu vida laboral. Puede haber trabajos sin registrar, días por parto, por cuidado de hijos o años cotizados en otro país.

Y si aun así no llegas a 15 años, te queda la pensión no contributiva.

¿Cuántos años te faltan a ti? Cuéntamelo en los comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "preocupada", acciones: [{ en: "No lo des", pose: "senalaArriba", cara: "contenta" }] } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", t: 0.3, hasta: 2.4 }] },
      html: `
        <div class="kicker" data-a="fijo">¿Te faltan años cotizados?</div>
        <div class="titular relieve" data-a="fijo">4 formas legales <span class="ambar">de sumarlos</span></div>
        <div class="nota" data-en="y una caduca" data-a="aparece">Una caduca en 2028</div>` },
    { en: "Una: seguir", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } } },
      html: `<div class="paso" data-a="sube"><div class="num">1</div><div class="tx">Seguir trabajando<small>aunque sea a tiempo parcial</small></div></div>` },
    { en: "Dos: firmar", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "pulgar", cara: "contenta" } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Convenio especial" }] },
      html: `<div class="paso" data-a="sube"><div class="num">2</div><div class="tx">Convenio especial<small>cotizas tú con la Seguridad Social</small></div></div>` },
    { en: "Tres, la que caduca", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "brazosArriba", cara: "sorpresa" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["PLAZO", "2028", "#c24b43"], a: ["31 DIC", "2028", "#c24b43"], en: "el plazo acaba" }] },
      html: `
        <div class="paso" data-a="sube"><div class="num">3</div><div class="tx">Prácticas y becas antiguas<small>hasta 5 años</small></div></div>
        <div class="nota" data-en="el plazo acaba" data-a="aparece">Plazo: 31 de diciembre de 2028.</div>` },
    { en: "Cuatro: revisar", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "movilEnsena", cara: "neutra" } } },
      html: `
        <div class="paso" data-a="sube"><div class="num">4</div><div class="tx">Revisar la vida laboral<small>periodos sin registrar, parto, hijos, otro país</small></div></div>` },
    { en: "Y si aun así", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "encoge", cara: "neutra" } } },
      html: `
        <div class="tarjeta">
          <div class="etq">Si no llegas a 15 años</div>
          <div class="titular s">Pensión <mark>no contributiva</mark></div>
        </div>` },
    { en: "¿Cuántos años", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuántos años <span class="ambar">te faltan?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Pásaselo a <mark>quien le falten años</mark>", "Prácticas y becas: RD 1493/2011 y RDL 2/2023, plazo hasta el 31-12-2028.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">¿Te faltan años cotizados?</div>
    <div class="cifra xl verde" data-a="fijo">4 vías</div>`,
};
