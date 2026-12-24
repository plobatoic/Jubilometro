// Incapacidad permanente total y total cualificada. Fuente: contenido/incapacidad/incapacidad-total (LGSS art. 196 y 198)
import { cta, BASE, WEB } from "../../comun.mjs";
// 24-12-2026: todo nuevo. Obra con andamio, grúa y hormigonera (montacargas que sube del 55 al 75 % y se pone en pausa
// si vuelves a trabajar), consulta del tribunal médico con Inés (tarjetas «tu trabajo de siempre» ✗ / «otro trabajo» ✓)
// y río con embarcadero donde Rafa pesca y la escala del agua sube al 75 %. Rafa, albañil de 56 años con casco; Luis, su
// vecino. Encuadres: reels/v3/s6/05-incapacidad-total/encuadre.py.
import C from "./camaras.mjs";
export default {
  ...BASE("b"), volumenEfectos: 0.035, volumenMusica: 0.1,
  tema: "Incapacidad total", marcaAgua: "75 %",
  guion: `Si tienes la incapacidad total, a los 55 años tu pensión puede pasar del 55 al 75 %. Pero hay una condición.

La incapacidad total es cuando no puedes hacer tu trabajo de siempre, pero sí otro. Cobras el 55 % de tu base.

Desde los 55 años, si no trabajas, sube al 75 %. Es la total cualificada.

Si vuelves a trabajar, cobras sueldo y pensión, pero el 20 % extra se para.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Obra: el montacargas sube del 55 al 75 %
    { clase: "arriba",
      animacion: { set: "obra", camara: C.gancho, ocultar: ["andamio"], actores: {
        rafa: { pos: [1.75, 0.45], giro: -30, pose: "piensa", cara: "sorpresa", acciones: [{ en: "del 55 al 75", pose: "celebra", cara: "feliz" }, { en: "Pero hay una condición", pose: "piensa", cara: "neutra" }] } },
        atrezo: [{ tipo: "montacargas", pos: [-0.8, 0, -1.4], escala: 0.85, va: [{ en: "del 55 al 75", a: 75 }] }] },
      html: `
        <div class="kicker" data-a="fijo">Incapacidad total a los 55</div>
        <div class="titular relieve" data-a="fijo">Del 55 <span class="verde">al 75 %</span></div>
        <div class="nota" data-en="Pero hay una condición" data-a="aparece">Pero hay una condición</div>` },
    // 2 · Consulta del tribunal médico: tu trabajo de siempre no, otro sí
    { en: "La incapacidad total es", clase: "arriba", transicion: "latigo",
      animacion: { set: "consulta", camara: C.tipo, ocultar: ["rotulo"], actores: {
        ines: { pos: [1.8, 0.45], giro: -30, pose: "carpeta", cara: "seria", acciones: [{ en: "pero sí otro", pose: "pulgar", cara: "contenta" }, { en: "Cobras el 55", pose: "carpeta", cara: "contenta" }] } },
        atrezo: [{ tipo: "tarjetasOficio", pos: [-0.75, 0, -0.7], escala: 0.95, no: { en: "trabajo de siempre" }, si: { en: "pero sí otro" } }] },
      html: `
        <div class="kicker">Incapacidad total</div>
        <div class="titular s relieve" data-a="sube">No puedes hacer <span class="ambar">tu trabajo</span>, pero sí otro</div>
        <div class="cifra m verde relieve" data-en="Cobras el 55" data-a="golpe3d">55 %</div>
        <div class="nota" data-en="Cobras el 55" data-a="aparece">de tu base reguladora</div>` },
    // 3 · Río: sin trabajar, Rafa pesca y el agua sube al 75 %
    { en: "Desde los 55 años", clase: "arriba", transicion: "zoom",
      animacion: { set: "rio", camara: C.cualificada, actores: {
        rafa: { pos: [-1.7, 0.6], giro: 26, pose: "reposo", cara: "contenta", acciones: [{ en: "sube al 75", cara: "feliz" }, { en: "Es la total cualificada", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "escalaRio", pos: [0.5, 0, -0.6], sube: { en: "sube al 75" } },
                 { tipo: "canaPescar", quien: "rafa", mano: "D", desplaza: [0, 0, 0], mira: false, hasta: { en: "Es la total cualificada" } }] },
      html: `
        <div class="kicker">Desde los 55, si no trabajas</div>
        <div class="titular relieve" data-en="sube al 75" data-a="golpe3d">Sube <span class="verde">al 75 %</span></div>
        <div class="nota" data-en="Es la total cualificada" data-a="aparece">Es la incapacidad total cualificada</div>` },
    // 4 · Obra: si vuelve a trabajar, el montacargas se para y baja al 55 %
    { en: "Si vuelves a trabajar", clase: "arriba", transicion: "latigo",
      animacion: { set: "obra", camara: C.trabajo, ocultar: ["andamio"], actores: {
        rafa: { pos: [1.75, 0.45], giro: -30, pose: "pulgar", cara: "contenta", acciones: [{ en: "se para", pose: "piensa", cara: "sorpresa" }] } },
        atrezo: [{ tipo: "montacargas", pos: [-0.8, 0, -1.4], escala: 0.85, inicio: 75, pausa: { en: "se para" }, va: [{ en: "se para", a: 55 }] }] },
      html: `
        <div class="kicker">Si vuelves a trabajar</div>
        <div class="titular s relieve" data-a="sube">Cobras <span class="verde">sueldo y pensión</span></div>
        <div class="nota" data-en="se para" data-a="aparece">Pero el 20 % extra se para mientras trabajes</div>` },
    // 5 · Consulta: la pregunta
    { en: "¿Tienes dudas", clase: "arriba", transicion: "zoom",
      animacion: { set: "consulta", camara: C.pregunta, ocultar: ["rotulo"], actores: {
        luis: { pos: [-0.85, 0.45], giro: 18, pose: "piensa", cara: "neutra", acciones: [{ en: "Déjalas", pose: "senala", cara: "feliz" }] },
        ines: { pos: [1.0, 0.2], giro: -18, pose: "reposo", cara: "contenta", acciones: [{ en: "Déjalas", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Tienes dudas" }] },
      html: `
        <div class="kicker" data-a="fijo">¿Tienes dudas con tu caso?</div>
        <div class="titular relieve" data-a="golpe3d">Déjalas en <span class="ambar">los comentarios</span></div>` },
    // 6 · Cierre en el río
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "rio", camara: C.final, actores: {
        ines: { pos: [-1.45, 0.0], giro: 14, pose: "saluda", cara: "feliz" },
        rafa: { pos: [0.0, 0.45], giro: 0, pose: "pulgar", cara: "feliz", acciones: [{ en: "guárdatelo", pose: "celebra", cara: "feliz" }] },
        luis: { pos: [1.45, 0.0], giro: -14, pose: "saluda", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien tenga una incapacidad</mark>", "LGSS, art. 196.2: la incapacidad total es el 55 % de la base reguladora; desde los 55 años sube un 20 % (total cualificada) si no trabajas, y ese 20 % se suspende mientras trabajes.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Incapacidad total</div>
    <div class="titular relieve" data-a="fijo">Del 55 <span class="verde">al 75 %</span> a los 55</div>`,
};
