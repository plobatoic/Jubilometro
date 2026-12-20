// 30 años cotizados: qué porcentaje cobras (2026 y 2027). Fuente: contenido/cuanto-cobrare/porcentaje-anos-cotizados/articulo.md
// 20-12-2026: rehecho con las correcciones de los reels nuevos (decorados, muñecos y atrezo propios, encuadre calculado
// con encuadre.py y voz nueva con las pausas revisadas). Carpintería de Andrés con el manómetro «% de tu pensión»,
// huerto con tomateras que crecen, tarta de 30 años, cocina con el calendario y la balanza de 2026 frente a 2027.
import { cta, BASE, WEB } from "../../comun.mjs";
const C = {
  gancho: { desde: { pos: [-1.05, 4.45, 16.5], mira: [0.20, 3.35, 0.0] }, hasta: { pos: [-1.30, 4.40, 15.5], mira: [0.10, 3.30, 0.0] } },
  gancho2: { desde: { pos: [2.45, 4.05, 15.1], mira: [3.80, 3.35, 0.0] }, hasta: { pos: [2.20, 4.00, 14.1], mira: [3.70, 3.30, 0.0] } },
  plantas: { desde: { pos: [-0.95, 4.05, 16.8], mira: [-0.10, 3.65, 0.0] }, hasta: { pos: [-1.20, 4.00, 15.8], mira: [-0.20, 3.60, 0.0] } },
  tarta: { desde: { pos: [1.45, 2.45, 18.0], mira: [0.20, 2.45, 0.0] }, hasta: { pos: [1.20, 2.40, 17.0], mira: [0.10, 2.40, 0.0] } },
  enero: { desde: { pos: [1.15, 1.65, 18.8], mira: [0.00, 2.85, 0.0] }, hasta: { pos: [0.90, 1.60, 17.8], mira: [-0.10, 2.80, 0.0] } },
  base: { desde: { pos: [-0.95, 4.45, 19.3], mira: [0.30, 3.05, 0.0] }, hasta: { pos: [-1.20, 4.40, 18.3], mira: [0.20, 3.00, 0.0] } },
  pregunta: { desde: { pos: [1.65, 4.45, 15.9], mira: [-0.00, 2.55, 0.0] }, hasta: { pos: [1.40, 4.40, 14.9], mira: [-0.10, 2.50, 0.0] } },
  final: { desde: { pos: [0.25, 4.45, 17.5], mira: [0.10, 3.75, 0.3] }, hasta: { pos: [-0.00, 4.40, 16.5], mira: [-0.00, 3.70, 0.3] } },
};

export default {
  ...BASE("b"), volumenEfectos: 0.035,
  tema: "30 años cotizados", marcaAgua: "30",
  guion: `Con 30 años cotizados no cobras el 100 % de tu pensión. Cobras el 85 %. Y desde enero, todavía menos.

Con 15 años empiezas en el 50 %. Y cada mes de más, suma.

Con 30 años llegas al 85,18 %, si te jubilas este año.

Pero si te jubilas desde enero, se queda en el 84,20 %.

Con una base de 1.500 euros: 1.278 al mes este año. Y 1.263 desde enero.

¿Cuántos años llevas tú? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Carpintería de Andrés: el manómetro «% de tu pensión» baja del 100 al 85 y luego un poco más
    { clase: "arriba",
      animacion: { set: "taller", camara: C.gancho, ocultar: ["rotulo", "lampara"], actores: {
        luis: { pos: [-1.0, 0.5], giro: 22, pose: "senala", cara: "contenta", acciones: [{ en: "Cobras el 85", pose: "encoge", cara: "preocupada" }, { en: "todavía menos", pose: "piensa", cara: "sorpresa" }] },
        andres: { pos: [1.35, -0.2], giro: -22, pose: "pulgar", cara: "contenta", acciones: [{ en: "Cobras el 85", pose: "piensa", cara: "sorpresa" }] } },
        atrezo: [{ tipo: "manometro", pos: [0.15, 3.05, -3.22], escala: 1.05, valores: [{ en: "Cobras el 85", v: 85.18 }, { en: "todavía menos", v: 84.2 }] }] },
      html: `
        <div class="kicker" data-a="fijo">30 años cotizados</div>
        <div class="titular relieve" data-a="fijo">Y no cobras <span class="rojo">el 100 %</span></div>` },
    // 1b · Otra pared del taller (estantería de pinturas y tablones): el manómetro baja un poco más desde enero
    { en: "Y desde enero", clase: "arriba",
      animacion: { set: "taller", camara: C.gancho2, ocultar: ["rotulo", "lampara"], actores: {
        luis: { pos: [2.7, 0.5], giro: 22, pose: "encoge", cara: "preocupada", acciones: [{ en: "todavía menos", pose: "piensa", cara: "sorpresa" }] },
        andres: { pos: [4.7, -0.2], giro: -22, pose: "piensa", cara: "sorpresa" } },
        atrezo: [{ tipo: "manometro", pos: [3.7, 3.72, -3.0], escala: 0.9, inicial: 85.18, valores: [{ en: "todavía menos", v: 84.2 }] }] },
      html: `
        <div class="kicker" data-a="fijo">30 años cotizados</div>
        <div class="titular relieve" data-a="fijo">Y no cobras <span class="rojo">el 100 %</span></div>` },
    // 2 · Huerto: Luis riega y las tomateras crecen con su etiqueta (15, 20 y 25 años)
    { en: "Con 15 años empiezas", clase: "arriba", transicion: "latigo",
      animacion: { set: "huerto", camara: C.plantas, actores: {
        luis: { pos: [-1.35, 0.5], giro: 30, pose: "pulgar", cara: "contenta", acciones: [{ en: "suma", pose: "senalaArriba", cara: "feliz" }] } },
        atrezo: [{ tipo: "regadera", quien: "luis", hasta: { en: "suma" } }, { tipo: "plantas", pos: [0.85, 0, -0.5], filas: [{ en: "Con 15 años", titulo: "15 años", texto: "50 %", alto: 0.6 }, { en: "cada mes", titulo: "20 años", texto: "62,38 %", alto: 1.05 }, { en: "suma", titulo: "25 años", texto: "73,78 %", alto: 1.5 }] }] },
      html: `
        <div class="kicker">Con 15 años cotizados</div>
        <div class="titular s relieve" data-a="golpe3d">Empiezas en el <span class="verde">50 %</span></div>` },
    // 3 · Carpintería: tarta de 30 años
    { en: "Con 30 años llegas", clase: "arriba", transicion: "zoom",
      animacion: { set: "taller", camara: C.tarta, ocultar: ["rotulo", "lampara"], actores: {
        luis: { pos: [-0.3, 0.5], giro: 12, pose: "celebra", cara: "feliz", acciones: [{ en: "si te jubilas", pose: "pulgar", cara: "contenta" }] },
        andres: { pos: [1.5, -0.1], giro: -22, pose: "brazosArriba", cara: "feliz", acciones: [{ en: "si te jubilas", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "tarta", pos: [-2.1, 1.07, -2.55] }, { tipo: "confeti", en: "Con 30 años llegas" }] },
      html: `
        <div class="kicker">30 años · jubilación en 2026</div>
        <div class="cifra m verde relieve" data-a="cuenta" data-valor="85.18" data-dec="2" data-suf=" %">0 %</div>` },
    // 4 · Cocina: el calendario pasa de diciembre a enero de 2027
    { en: "Pero si te jubilas", clase: "arriba", transicion: "latigo",
      animacion: { set: "cocina", camara: C.enero, actores: {
        luis: { pos: [-0.75, 0.5], giro: 18, pose: "senala", cara: "neutra", acciones: [{ en: "se queda", pose: "encoge", cara: "preocupada" }] },
        nieves: { pos: [1.4, -0.1], giro: -22, pose: "piensa", cara: "neutra", acciones: [{ en: "se queda", cara: "sorpresa" }] } },
        atrezo: [{ tipo: "calendarioPared", pos: [-2.55, 3.0, -3.32], de: ["DICIEMBRE", "31", "#3d86e0"], a: ["ENERO", "2027", "#c24b43"], pie: ["2026", "Escala nueva"], en: "desde enero" }] },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Desde el 1 de enero de 2027</div>
          <div class="titular s">30 años = <mark>84,20 %</mark></div>
        </div>` },
    // 5 · Cocina: la balanza con 1.500 € de base, 2026 pesa más que 2027
    { en: "Con una base", clase: "arriba", transicion: "zoom",
      animacion: { set: "cocina", camara: C.base, actores: {
        luis: { pos: [-1.35, 0.5], giro: 25, pose: "senala", cara: "contenta", acciones: [{ en: "Y 1.263", pose: "encoge", cara: "preocupada" }] },
        nieves: { pos: [1.75, 0.0], giro: -25, pose: "piensa", cara: "neutra" } },
        atrezo: [{ tipo: "balanza", pos: [0.3, 1.04, -1.6], escala: 1.15, izq: { titulo: "2026", texto: "1.278 €", en: "1.278 al mes" }, der: { titulo: "2027", texto: "1.263 €", en: "Y 1.263" } }] },
      html: `
        <div class="kicker">Base reguladora de 1.500 €</div>
        <div class="tarjeta">
          <div class="par" data-en="1.278 al mes" data-a="sube"><span>Jubilado en 2026</span><b class="verde">1.278 €</b></div>
          <div class="par" data-en="Y 1.263" data-a="giro3d"><span>Jubilado en 2027</span><b>1.263 €</b></div>
        </div>` },
    // 6 · Huerto: sentados en cajas de tomates, la pregunta
    { en: "¿Cuántos años", clase: "arriba", transicion: "giro",
      animacion: { set: "huerto", camara: C.pregunta, actores: {
        luis: { pos: [-0.95, 0.3], giro: 28, pose: "sentado", cara: "contenta", acciones: [{ en: "Cuéntamelo", pose: "sentadoSenala", cara: "feliz", gira: 12 }] },
        nieves: { pos: [0.95, 0.3], giro: -28, pose: "sentado", cara: "contenta" } },
        atrezo: [{ tipo: "cajon", pos: [-0.95, 0, 0.3], giro: 28, texto: "TOMATES", h: 0.6 }, { tipo: "cajon", pos: [0.95, 0, 0.3], giro: -28, texto: "LECHUGAS", h: 0.6 }, { tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Cuántos años" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuántos años <span class="ambar">llevas tú?</span></div>` },
    // 7 · Cierre en el huerto: Luis, Nieves y Andrés
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "huerto", camara: C.final, actores: {
        andres: { pos: [-1.45, -0.2], giro: 14, pose: "saluda", cara: "feliz" },
        luis: { pos: [0.0, 0.5], giro: 0, pose: "pulgar", cara: "feliz" },
        nieves: { pos: [1.45, -0.2], giro: -14, pose: "saluda", cara: "feliz" } },
        atrezo: [{ tipo: "confeti" }] },
      html: cta("Pásaselo a <mark>quien esté cerca de jubilarse</mark>", "LGSS, art. 210. Escalas de 2026 y de 2027. Importes brutos sobre la base reguladora.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">30 años cotizados</div>
    <div class="titular relieve" data-a="fijo">Y no cobras <span class="rojo">el 100 %</span></div>`,
};
