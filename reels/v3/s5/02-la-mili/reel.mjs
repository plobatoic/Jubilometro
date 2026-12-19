// La mili cuenta para la jubilación anticipada. Fuente: contenido/jubilacion/anticipada-voluntaria/articulo.md y anticipada-involuntaria
import { cta, BASE, WEB } from "../../comun.mjs";
// 19-12-2026 (v2): misma voz, todo lo visual nuevo para que no se parezca a los reels anteriores:
// cuartel con un sargento, plató de televisión con el muro de los años, parque con Paco (compañero de mili de Luis).
// 19-12-2026: encuadres calculados proyectando muñecos y atrezo con la cámara (nada cortado, nada bajo los textos)
const C = {
  gancho: { desde: { pos: [0.45, 3.65, 16.0], mira: [0.5, 3.55, 0.3] }, hasta: { pos: [0.2, 3.6, 15.0], mira: [0.4, 3.5, 0.3] } },
  muro: { desde: { pos: [-0.75, 3.65, 14.9], mira: [-0.1, 2.95, 0.0] }, hasta: { pos: [-1.0, 3.6, 13.9], mira: [-0.2, 2.9, 0.0] } },
  sargento: { desde: { pos: [1.25, 2.65, 12.8], mira: [-0.1, 2.75, 0.0] }, hasta: { pos: [1.0, 2.6, 11.8], mira: [-0.2, 2.7, 0.0] } },
  hueco: { desde: { pos: [-0.75, 2.45, 13.8], mira: [0.1, 2.45, 0.0] }, hasta: { pos: [-1.0, 2.4, 12.8], mira: [-0.0, 2.4, 0.0] } },
  meta: { desde: { pos: [1.15, 1.85, 16.6], mira: [1.0, 3.75, 0.4] }, hasta: { pos: [0.9, 1.8, 15.6], mira: [0.9, 3.7, 0.4] } },
  muroRojo: { desde: { pos: [-0.75, 3.65, 14.1], mira: [-0.0, 2.65, 0.0] }, hasta: { pos: [-1.0, 3.6, 13.1], mira: [-0.1, 2.6, 0.0] } },
  aviso: { desde: { pos: [-0.55, 2.85, 14.2], mira: [0.3, 2.85, 0.4] }, hasta: { pos: [-0.8, 2.8, 13.2], mira: [0.2, 2.8, 0.4] } },
  banco: { desde: { pos: [0.35, 3.65, 11.7], mira: [0.2, 2.95, -0.6] }, hasta: { pos: [0.1, 3.6, 10.7], mira: [0.1, 2.9, -0.6] } },
  final: { desde: { pos: [1.45, 3.65, 16.5], mira: [-0.0, 3.75, 0.3] }, hasta: { pos: [1.2, 3.6, 15.5], mira: [-0.1, 3.7, 0.3] } },
};

export default {
  ...BASE("c"), volumenEfectos: 0.035, // 19-12-2026: el usuario pidió efectos más bajos
  tema: "La mili cuenta", marcaAgua: "1",
  guion: `¿Hiciste la mili? Ese año te puede dejar jubilarte dos años antes.

Para la anticipada voluntaria necesitas 35 años cotizados.

Y aquí viene lo bueno: la mili cuenta. Hasta un año.

Si tienes 34 años cotizados e hiciste la mili, llegas a los 35.

Y te puedes jubilar hasta dos años antes, con recorte.

Si te despiden, bastan 33 años, y la mili también suma.

Ojo: solo sirve para llegar a esos años. No sube la pensión.

¿Dónde hiciste tú la mili? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Cuartel: Luis cuadrado, con su gorro de recluta, y el sargento señalándole
    { clase: "arriba",
      animacion: { set: "cuartel", camara: C.gancho, actores: {
        luis: { pos: [-0.55, 0.9], giro: 12, pose: "firmes", cara: "neutra", gorro: "cuartelera", acciones: [{ en: "Ese año", pose: "saludoMilitar", cara: "contenta" }] },
        sargento: { pos: [1.35, -0.2], giro: -28, pose: "senala", cara: "seria", acciones: [{ en: "dos años antes", pose: "pulgar", cara: "contenta" }] } } },
      html: `
        <div class="kicker" data-a="fijo">¿Hiciste la mili?</div>
        <div class="titular relieve" data-a="fijo">Te puede <span class="verde">adelantar</span> la jubilación</div>
        <div class="cifra m ambar relieve" data-en="dos años antes" data-a="golpe3d">2 años antes</div>` },
    // 2 · Plató: el muro de los 35 años se va llenando y queda un hueco
    { en: "Para la anticipada", clase: "arriba", transicion: "zoom",
      animacion: { set: "plato", camara: C.muro, actores: { luis: { pos: [-1.0, 0.9], giro: 28, pose: "senala", cara: "neutra" } },
        atrezo: [{ tipo: "muro", pos: [0.4, 0, -0.7], escala: 1.15, total: 35, llenos: 34, llenar: { en: "necesitas 35" }, durLlenar: 1.8 }] },
      html: `
        <div class="kicker">Anticipada voluntaria</div>
        <div class="cifra relieve" data-a="golpe3d">35 años</div>
        <div class="titular s relieve" data-a="sube">cotizados</div>` },
    // 3 · Cuartel: el sargento lo anuncia a voces
    { en: "Y aquí viene", clase: "arriba", transicion: "latigo",
      animacion: { set: "cuartel", camara: C.sargento, actores: {
        sargento: { pos: [0.25, 0.6], giro: 12, pose: "firmes", cara: "seria", acciones: [{ en: "la mili cuenta", pose: "senalaArriba", cara: "grita" }, { en: "Hasta un año", pose: "pulgar", cara: "contenta" }] },
        luis: { pos: [-0.95, -0.7], giro: 20, pose: "saludoMilitar", cara: "contenta", gorro: "cuartelera", acciones: [{ en: "Hasta un año", pose: "celebra", cara: "feliz" }] } } },
      html: `
        <div class="kicker">Lo que casi nadie sabe</div>
        <div class="titular relieve" data-a="golpe3d">La mili <span class="verde">cuenta</span></div>
        <div class="nota" data-en="Hasta un año" data-a="aparece">Hasta 1 año.</div>` },
    // 4 · Plató (tono verde): cae el ladrillo de la mili en el hueco → 35
    { en: "Si tienes 34", clase: "arriba", transicion: "giro",
      animacion: { set: "plato", tono: ["#0f2a22", "#163a2e", "#6fd3a0"], camara: C.hueco, actores: { luis: { pos: [-0.55, 1.2], giro: 30, pose: "piensa", cara: "neutra", acciones: [{ en: "e hiciste la mili", pose: "senalaArriba", cara: "sorpresa" }, { en: "llegas a los 35", pose: "celebra", cara: "feliz" }] } },
        atrezo: [{ tipo: "muro", pos: [0.4, 0, -0.7], escala: 1.15, total: 35, llenos: 34, lleno: true, mili: { en: "e hiciste la mili" } }] },
      html: `
        <div class="kicker">Si tienes 34 años</div>
        <div class="titular relieve" data-en="e hiciste la mili" data-a="golpe3d">+ la mili = <span class="verde">35</span></div>` },
    // 5 · Parque: Luis cruza el arco de la jubilación y cae confeti
    { en: "Y te puedes jubilar", clase: "arriba", transicion: "sube",
      animacion: { set: "parque", camara: C.meta, actores: { luis: { pos: [-1.6, 0.9], giro: 90, pose: "reposo", cara: "contenta", acciones: [{ en: "Y te puedes jubilar", mueve: [0.9, 0.9], dur: 1.6, giroFinal: 15 }, { en: "dos años antes", pose: "brazosArriba", cara: "feliz" }] } },
        atrezo: [{ tipo: "meta", pos: [0.9, 0, 0.3], texto: "JUBILACIÓN" }, { tipo: "confeti", en: "dos años antes", n: 160 }] },
      html: `
        <div class="kicker">Te puedes jubilar</div>
        <div class="cifra m verde relieve" data-a="golpe3d">2 años antes</div>
        <div class="titular s relieve" data-en="con recorte" data-a="sube">con recorte en la pensión</div>` },
    // 6 · Plató (tono rojo): despido con la caja de cartón; muro de 33 y la mili también encaja
    { en: "Si te despiden", clase: "arriba", transicion: "latigo",
      animacion: { set: "plato", tono: ["#2e1018", "#3d1620", "#e05a6a"], camara: C.muroRojo, actores: { luis: { pos: [-1.0, 0.9], giro: 25, pose: "caja", cara: "preocupada", acciones: [{ en: "la mili también suma", cara: "contenta" }] } },
        atrezo: [{ tipo: "caja", quien: "luis" }, { tipo: "muro", pos: [0.4, 0, -0.7], escala: 1.15, total: 33, llenos: 32, llenar: { en: "bastan 33" }, durLlenar: 1.2, mili: { en: "la mili también suma" } }] },
      html: `
        <div class="kicker">Si te despiden</div>
        <div class="cifra relieve" data-a="golpe3d">33 años</div>
        <div class="titular s relieve" data-en="la mili también suma" data-a="sube">y la mili <span class="verde">también suma</span></div>` },
    // 7 · Parque: señal de aviso
    { en: "Ojo: solo sirve", clase: "arriba", transicion: "zoom",
      animacion: { set: "parque", camara: C.aviso, actores: { luis: { pos: [-0.5, 0.9], giro: 18, pose: "senalaArriba", cara: "neutra" } },
        atrezo: [{ tipo: "aviso", pos: [1.15, 0, 0.2], giro: -15, en: "Ojo: solo sirve" }] },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Ojo</div>
          <div class="titular s">Sirve para <mark>llegar a los años</mark></div>
          <div class="nota" data-en="No sube la pensión" data-a="aparece">No sube la pensión. También vale la prestación social sustitutoria.</div>
        </div>` },
    // 8 · Parque: Luis y Paco en el banco, con la foto de la mili
    { en: "¿Dónde hiciste", clase: "arriba", transicion: "giro",
      animacion: { set: "parque", camara: C.banco, actores: {
        luis: { pos: [-0.6, -0.78], giro: 8, pose: "sentadoFoto", cara: "contenta" },
        paco: { pos: [0.78, -0.78], giro: -16, pose: "sentado", cara: "sorpresa", acciones: [{ en: "Cuéntamelo", pose: "sentadoSenala", cara: "feliz" }] } },
        atrezo: [{ tipo: "foto", quien: "luis", texto: "Mi mili", escala: 1.2, desplaza: [-0.12, -0.02, 0.15] }, { tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Dónde hiciste" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Dónde hiciste <span class="ambar">la mili?</span></div>` },
    // 9 · Cierre: los dos compañeros saludan
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "parque", camara: C.final, actores: {
        luis: { pos: [-0.8, 0.7], giro: 10, pose: "saludoMilitar", cara: "feliz", gorro: "cuartelera" },
        paco: { pos: [0.85, 0.5], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien hizo la mili</mark>", "LGSS, arts. 207 y 208: servicio militar o prestación social sustitutoria, máximo 1 año, solo para acreditar los años.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">¿Hiciste la mili?</div>
    <div class="titular relieve" data-a="fijo">Te puede <span class="verde">adelantar</span> la jubilación</div>`,
};
