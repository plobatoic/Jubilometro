// Rescate del plan de pensiones: reducción del 40 %. Fuente: contenido/dinero/rescate-plan-pensiones/articulo.md (DT 12.ª Ley 35/2006 del IRPF)
import { cta, BASE, WEB } from "../../comun.mjs";
// 24-12-2026: todo nuevo. Presa del valle con compuertas (la de «ANTES DE 2007» lleva el sello del −40 %), gestoría
// de Rocío con un reloj de arena de 3 años y el recibo de Hacienda, y mirador sobre el embalse. Luis va con su amigo
// Fernando (exbancario). Encuadres: reels/v3/s6/02-plan-pensiones/encuadre.py.
import C from "./camaras.mjs";
export default {
  ...BASE("b"), volumenEfectos: 0.035, volumenMusica: 0.1,
  tema: "Plan de pensiones", marcaAgua: "40 %",
  guion: `Si metiste dinero en un plan de pensiones antes de 2007, Hacienda te rebaja un 40 % de esa parte. Pero solo si lo sacas a tiempo.

Tienes que cobrarlo de una vez, el año en que te jubilas o en los 2 siguientes. Si te pasas, la pierdes.

Y ojo: todo lo que cobras tributa como un sueldo, sumado a tu pensión.

Por eso, el resto conviene sacarlo poco a poco, en varios años.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Presa: dos compuertas; la de antes de 2007 se lleva el sello del −40 % y se abre «a tiempo»
    { clase: "arriba",
      animacion: { set: "presa", camara: C.gancho, ocultar: ["rotulo"], actores: {
        fernando: { pos: [-1.95, 0.9], giro: 28, pose: "senalaArriba", cara: "contenta", acciones: [{ en: "un 40 %", pose: "celebra", cara: "feliz" }, { en: "Pero solo si", pose: "senala", cara: "seria" }, { en: "a tiempo", pose: "pulgar", cara: "contenta" }] } },
        atrezo: [{ tipo: "compuertas", pos: [0.75, 0, -3.3], escala: 0.8, puertas: [{ texto: "ANTES DE 2007", color: "#ffd166" }, { texto: "DESDE 2007", color: "#8ecae6" }], aperturas: [{ en: "a tiempo", puerta: 0, nivel: 0.7 }] },
          { tipo: "selloDescuento", pos: [-0.13, 1.45, -2.85], en: "un 40 %", texto: "−40 %", sub: "HACIENDA", escala: 0.7 }] },
      html: `
        <div class="kicker" data-a="fijo">Plan de pensiones antes de 2007</div>
        <div class="titular relieve" data-a="fijo">Hacienda te rebaja <span class="verde">un 40 %</span></div>
        <div class="nota" data-en="Pero solo si" data-a="aparece">…pero solo si lo sacas a tiempo</div>` },
    // 2 · Gestoría: Rocío explica el plazo con el reloj de arena de tres años
    { en: "Tienes que cobrarlo", clase: "arriba", transicion: "latigo",
      animacion: { set: "gestoria", camara: C.plazo, ocultar: ["rotulo"], actores: {
        rocio: { pos: [1.85, 0.45], giro: -28, pose: "carpeta", cara: "contenta", acciones: [{ en: "Si te pasas", pose: "senalaArriba", cara: "seria" }] } },
        atrezo: [{ tipo: "relojArena", pos: [-1.25, 0, -0.9], escala: 0.9, corre: { en: "el año en que te jubilas" }, dura: 2.6, pasa: { en: "Si te pasas" } }] },
      html: `
        <div class="kicker">Para tener el −40 %</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Cobro</span><b>De una vez</b></div>
          <div class="par" data-en="el año en que te jubilas" data-a="giro3d"><span>Plazo</span><b class="verde">Año de jubilación + 2</b></div>
        </div>` },
    // 3 · Gestoría, en la mesa: el recibo de Hacienda se desenrolla
    { en: "Y ojo", clase: "arriba", transicion: "zoom",
      animacion: { set: "gestoria", camara: C.recibo, ocultar: ["rotulo"], actores: {
        fernando: { pos: [-0.95, 0.5], giro: 12, pose: "periodico", cara: "sorpresa", acciones: [{ en: "sumado a tu pensión", cara: "seria" }] },
        rocio: { pos: [1.5, -0.1], giro: -20, pose: "carpeta", cara: "seria", acciones: [{ en: "sumado a tu pensión", pose: "encoge", cara: "neutra" }] } },
        atrezo: [{ tipo: "recibo", quien: "fernando", mano: "ambas", desplaza: [0, 0.1, 0.24], en: "todo lo que cobras", escala: 1.35, filas: [["Pensión", "20.000 €"], ["Plan (de golpe)", "+ 60.000 €"]], total: "80.000 €", pie: "Ejemplo: todo suma en tu renta" }] },
      html: `
        <div class="kicker">Ojo</div>
        <div class="titular relieve" data-en="como un sueldo" data-a="golpe3d">Tributa como <span class="ambar">un sueldo</span></div>
        <div class="nota" data-en="sumado a tu pensión" data-a="aparece">Se suma a tu pensión en la renta de ese año</div>` },
    // 4 · Presa, de lado: tres compuertas que se abren poco a poco, una cada año
    { en: "Por eso", clase: "arriba", transicion: "giro",
      animacion: { set: "presa", camara: C.poco, ocultar: ["rotulo"], actores: {
        luis: { pos: [-1.95, 0.9], giro: 28, pose: "senala", cara: "contenta", acciones: [{ en: "poco a poco", pose: "celebra", cara: "feliz" }, { en: "en varios años", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "compuertas", pos: [0.75, 0, -3.3], escala: 0.6, puertas: [{ texto: "AÑO 1", color: "#a8e6cf" }, { texto: "AÑO 2", color: "#a8e6cf" }, { texto: "AÑO 3", color: "#a8e6cf" }], aperturas: [{ en: "poco a poco", puerta: 0, nivel: 0.35 }, { en: "a poco", puerta: 1, nivel: 0.35, retraso: 0.4 }, { en: "en varios años", puerta: 2, nivel: 0.35 }] }] },
      html: `
        <div class="kicker">El resto</div>
        <div class="titular relieve" data-en="poco a poco" data-a="golpe3d">Mejor <span class="verde">poco a poco</span></div>
        <div class="nota" data-en="en varios años" data-a="aparece">En varios años, para que no suba tanto tu IRPF</div>` },
    // 5 · Mirador: la pregunta
    { en: "¿Tienes dudas", clase: "arriba", transicion: "zoom",
      animacion: { set: "mirador", camara: C.pregunta, actores: {
        luis: { pos: [-0.85, 0.45], giro: 18, pose: "piensa", cara: "neutra", acciones: [{ en: "Déjalas", pose: "senala", cara: "feliz" }] },
        fernando: { pos: [1.0, 0.2], giro: -18, pose: "reposo", cara: "contenta", acciones: [{ en: "Déjalas", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Tienes dudas" }] },
      html: `
        <div class="kicker" data-a="fijo">¿Tienes dudas con tu caso?</div>
        <div class="titular relieve" data-a="golpe3d">Déjalas en <span class="ambar">los comentarios</span></div>` },
    // 6 · Cierre en el mirador: Rocío, Luis y Fernando
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "mirador", camara: C.final, actores: {
        rocio: { pos: [-1.45, 0.0], giro: 14, pose: "saluda", cara: "feliz" },
        luis: { pos: [0.0, 0.45], giro: 0, pose: "pulgar", cara: "feliz", acciones: [{ en: "guárdatelo", pose: "celebra", cara: "feliz" }] },
        fernando: { pos: [1.45, 0.0], giro: -14, pose: "saluda", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien tenga un plan</mark>", "Ley 35/2006 del IRPF, DT 12.ª. El 40 % solo se aplica a lo aportado hasta el 31-12-2006 y cobrado en forma de capital, en el año de la jubilación o en los 2 siguientes.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Plan de pensiones</div>
    <div class="titular relieve" data-a="fijo">El <span class="verde">−40 %</span> que se pierde</div>`,
};
