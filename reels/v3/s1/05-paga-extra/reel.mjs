// Pagas extra de la pensión. Fuente: contenido/pension/pagas-extra/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("a"),
  tema: "Paga extra", marcaAgua: "14",
  guion: `Hay dos meses al año en los que Rosa cobra el doble de pensión. Y mucha gente se jubila sin saber cuáles son.

Porque la pensión de jubilación no se cobra en 12 pagas, sino en 14. Dos de ellas son extra.

La primera llega con la nómina de junio. La segunda, con la de noviembre.

Y cada paga extra es igual que una mensualidad de tu pensión. Por eso esos meses cobras el doble.

Pero ojo si te jubilas a mitad de año: la primera extra la cobras en proporción a los meses que llevas jubilado. Si te jubilas en marzo, en junio cobras solo una parte.

Un truco para hacer cuentas: suma las 14 pagas y divide entre 12. Así sabes lo que cobras de verdad cada mes.

¿Sabías que eran 14 pagas? Dímelo en los comentarios.

Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "movilEnsena", cara: "contenta", acciones: [{ en: "Y mucha gente", pose: "piensa", cara: "sorpresa" }] } }, atrezo: [{ tipo: "bocadillo", quien: "rosa", texto: "x2", t: 0.4, hasta: 3.2 }] },
      html: `
        <div class="kicker" data-a="fijo">Dos meses al año</div>
        <div class="titular relieve" data-a="fijo">cobras <span class="verde">el doble</span> de pensión</div>` },
    { en: "Porque la pensión", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">No son 12</div>
        <div class="cifra verde relieve" data-a="golpe3d">14 pagas</div>
        <div class="titular s relieve" data-en="Dos de ellas" data-a="sube">2 de ellas, extra</div>` },
    { en: "La primera llega", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "senala", cara: "feliz" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["JUNIO", "1", "#1f9d6b"], a: ["NOVIEMBRE", "2", "#1f9d6b"], en: "La segunda" }] },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>Primera extra</span><b>Junio</b></div>
          <div class="par" data-en="La segunda" data-a="giro3d"><span>Segunda extra</span><b>Noviembre</b></div>
        </div>` },
    { en: "Y cada paga extra", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "celebra", cara: "feliz" } }, atrezo: [{ tipo: "monedas", en: "cobras el doble", n: 30 }] },
      html: `
        <div class="kicker">Cada extra</div>
        <div class="titular relieve" data-a="golpe3d">= <span class="verde">una mensualidad</span></div>
        <div class="nota" data-en="cobras el doble" data-a="aparece">Esos meses, el doble.</div>` },
    { en: "Pero ojo", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "preocupada" } } },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Si te jubilas a mitad de año</div>
          <div class="titular s">La primera extra, <mark>en proporción</mark></div>
          <div class="nota" data-en="Si te jubilas en marzo" data-a="aparece">Jubilación en marzo: en junio, solo una parte.</div>
        </div>` },
    { en: "Un truco", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">Lo que cobras de verdad al mes</div>
        <div class="titular relieve" data-a="golpe3d">14 pagas <span class="ambar">÷ 12</span></div>` },
    { en: "¿Sabías que", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Sabías que eran <span class="ambar">14 pagas?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Guárdalo y que <mark>no te pille por sorpresa</mark>", "Pensiones contributivas: 14 pagas, extraordinarias en junio y noviembre (Seguridad Social).") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Dos meses al año</div>
    <div class="titular relieve" data-a="fijo">cobras <span class="verde">el doble</span> de pensión</div>`,
};
