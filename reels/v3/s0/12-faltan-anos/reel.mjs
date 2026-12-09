// Te faltan años cotizados: 4 vías. Fuente: contenido/jubilacion/faltan-anos-cotizados/articulo.md
import { cta, CAM } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  tema: "Te faltan años", marcaAgua: "+",
  guion: `A Luis le faltan años cotizados para jubilarse como quiere. Tiene cuatro vías legales para sumarlos. Y la tercera tiene fecha de caducidad.

Una: seguir trabajando, aunque sea a tiempo parcial.

Dos: firmar un convenio especial con la Seguridad Social y cotizar él mismo.

Tres: recuperar prácticas y becas antiguas. Se pueden sumar hasta 5 años, y el plazo acaba el 31 de diciembre de 2028.

Cuatro: revisar su vida laboral. Puede haber periodos sin registrar, días por parto, cuidado de hijos o años cotizados en otro país.

Y si aun así no llega a 15 años, le queda la pensión no contributiva.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Guárdatelo, o pásaselo a quien le falten años.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "preocupada", acciones: [{ en: "cuatro vías", pose: "senalaArriba", cara: "contenta" }] } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", t: 0.3, hasta: 2.4 }] },
      html: `
        <div class="kicker" data-a="fijo">¿Te faltan años cotizados?</div>
        <div class="titular relieve" data-a="fijo">4 vías legales para sumarlos</div>` },
    { en: "Una: seguir", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } } },
      html: `<div class="paso" data-a="sube"><div class="num">1</div><div class="tx">Seguir trabajando<small>aunque sea a tiempo parcial</small></div></div>` },
    { en: "Dos: firmar", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "pulgar", cara: "contenta" } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Convenio especial" }] },
      html: `<div class="paso" data-a="sube"><div class="num">2</div><div class="tx">Convenio especial<small>cotizas tú con la Seguridad Social</small></div></div>` },
    { en: "Tres: recuperar", clase: "arriba", transicion: "giro",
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
    { en: "Guárdatelo", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien le falten años</mark>", "Prácticas y becas: RD 1493/2011 y RDL 2/2023, plazo hasta el 31-12-2028.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">¿Te faltan años cotizados?</div>
    <div class="cifra xl verde" data-a="fijo">4 vías</div>`,
};
