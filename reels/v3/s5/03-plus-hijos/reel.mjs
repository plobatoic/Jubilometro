// Complemento de brecha de género (plus por hijos) en 2027. Fuente: contenido/cuanto-cobrare/complemento-brecha-genero/articulo.md
import { cta, BASE, WEB } from "../../comun.mjs";
// 19-12-2026: todo lo visual nuevo (regla del usuario: cada reel distinto al anterior, solo se repite la voz).
// Familia en la playa (Carmen, Manolo y cuatro niños), hucha de cerdito en una cámara acorazada, estación de tren con
// panel de salidas y ventanilla de la Seguridad Social con Elena. Encuadres calculados con herramientas/reels/encuadre.py.
const C = {
  gancho: { desde: { pos: [-0.75, 3.65, 16.2], mira: [0.2, 3.45, 0.3] }, hasta: { pos: [-1.0, 3.6, 15.2], mira: [0.1, 3.4, 0.3] } },
  hucha: { desde: { pos: [-0.45, 3.65, 17.1], mira: [0.2, 3.55, 0.0] }, hasta: { pos: [-0.7, 3.6, 16.1], mira: [0.1, 3.5, 0.0] } },
  ninos: { desde: { pos: [0.25, 3.65, 14.0], mira: [0.1, 2.45, 0.3] }, hasta: { pos: [-0.0, 3.6, 13.0], mira: [-0.0, 2.4, 0.3] } },
  estacion: { desde: { pos: [-0.65, 3.65, 16.9], mira: [0.0, 3.25, -0.3] }, hasta: { pos: [-0.9, 3.6, 15.9], mira: [-0.1, 3.2, -0.3] } },
  padres: { desde: { pos: [-0.95, 3.65, 15.1], mira: [0.1, 3.35, 0.3] }, hasta: { pos: [-1.2, 3.6, 14.1], mira: [-0.0, 3.3, 0.3] } },
  ventanilla: { desde: { pos: [-0.95, 1.65, 13.7], mira: [-0.0, 2.95, -0.8] }, hasta: { pos: [-1.2, 1.6, 12.7], mira: [-0.1, 2.9, -0.8] } },
  silla: { desde: { pos: [-0.55, 1.65, 14.3], mira: [-0.1, 2.95, -0.2] }, hasta: { pos: [-0.8, 1.6, 13.3], mira: [-0.2, 2.9, -0.2] } },
  final: { desde: { pos: [1.45, 1.65, 17.2], mira: [-0.0, 3.85, 0.5] }, hasta: { pos: [1.2, 1.6, 16.2], mira: [-0.1, 3.8, 0.5] } },
};

export default {
  ...BASE("b"), volumenEfectos: 0.035, // efectos bajos (pedido del usuario el 19-12-2026)
  tema: "Plus por hijos", marcaAgua: "+38",
  guion: `Si tuviste hijos, tu pensión puede llevar 38 euros más al mes por cada uno. Y casi uno de cada tres que lo cobra es un hombre.

Desde enero son 38,20 euros por hijo, en 14 pagas.

Con cuatro hijos o más, el máximo: 152,80 al mes.

Vale para pensiones desde febrero de 2021: jubilación, incapacidad o viudedad.

Lo cobran las madres y, con requisitos, también los padres.

Si no lo tienes, pídelo a la Seguridad Social.

¿Lo cobras tú? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Playa: Carmen con sus dos nietos-hijos; sale una moneda de +38 € sobre cada niño y llega Manolo: «¡yo también!»
    { clase: "arriba",
      animacion: { set: "playa", camara: C.gancho, actores: {
        carmen: { pos: [-0.75, 0.5], giro: 18, pose: "senala", cara: "contenta", gorro: "pamela", acciones: [{ en: "casi uno de cada tres", pose: "reposo", cara: "sorpresa", gira: 35 }] },
        lucas: { pos: [0.2, 1.3], giro: -8, pose: "saluda", cara: "feliz", acciones: [{ en: "por cada uno", pose: "celebra" }] },
        lucia: { pos: [0.85, 1.2], giro: -18, pose: "reposo", cara: "contenta", acciones: [{ en: "por cada uno", pose: "brazosArriba", cara: "feliz" }] },
        manolo: { pos: [3.4, -0.5], giro: -90, pose: "reposo", cara: "contenta", gorro: "paja", acciones: [{ en: "casi uno de cada tres", mueve: [1.35, -0.6], dur: 1.3, giroFinal: -14 }, { en: "es un hombre", pose: "senalaArriba", cara: "feliz" }] } },
        atrezo: [{ tipo: "moneda", quien: "lucas", texto: "+38 €", en: "38 euros", hasta: { en: "casi uno de cada tres" }, escala: 0.75 }, { tipo: "moneda", quien: "lucia", texto: "+38 €", en: "38 euros", hasta: { en: "casi uno de cada tres" }, retraso: 0.25, escala: 0.75, fase: 1.3 }] },
      html: `
        <div class="kicker" data-a="fijo">Si tuviste hijos</div>
        <div class="titular relieve" data-a="fijo"><span class="verde">+38 €</span> al mes por cada uno</div>
        <div class="nota" data-en="casi uno de cada tres" data-a="aparece">Casi 1 de cada 3 que lo cobra es un hombre.</div>` },
    // 2 · Cámara acorazada: cae la moneda de 38,20 € en la hucha de cerdito y luego las 14 pagas
    { en: "Desde enero", clase: "arriba", transicion: "latigo",
      animacion: { set: "cajaFuerte", camara: C.hucha, actores: {
        carmen: { pos: [-1.05, 0.75], giro: 28, pose: "senala", cara: "contenta", acciones: [{ en: "14 pagas", pose: "celebra", cara: "feliz" }] } },
        atrezo: [{ tipo: "hucha", pos: [0.75, 0, -0.35], giro: -28, escala: 0.95, lluvias: [{ en: "38,20 euros", n: 1, grande: true }, { en: "14 pagas", n: 14, cada: 0.08 }] }] },
      html: `
        <div class="kicker">Complemento de brecha de género</div>
        <div class="cifra m verde relieve" data-en="38,20 euros" data-a="cuenta" data-valor="38.20" data-dec="2" data-suf=" €">0 €</div>
        <div class="titular s relieve" data-en="por hijo" data-a="sube">por hijo · 14 pagas</div>` },
    // 3 · Playa: los cuatro niños, cada uno con su moneda, y confeti al llegar al máximo
    { en: "Con cuatro hijos", clase: "arriba", transicion: "zoom",
      animacion: { set: "playa", camara: C.ninos, actores: {
        lucas: { pos: [-1.2, 0.9], giro: 10, pose: "reposo", cara: "contenta", acciones: [{ en: "el máximo", pose: "celebra", cara: "feliz" }] },
        lucia: { pos: [-0.4, 1.05], giro: 4, pose: "reposo", cara: "contenta", acciones: [{ en: "el máximo", pose: "brazosArriba", cara: "feliz" }] },
        mateo: { pos: [0.4, 1.05], giro: -4, pose: "reposo", cara: "contenta", acciones: [{ en: "el máximo", pose: "celebra", cara: "feliz" }] },
        sofia: { pos: [1.2, 0.9], giro: -10, pose: "reposo", cara: "contenta", acciones: [{ en: "el máximo", pose: "brazosArriba", cara: "feliz" }] } },
        atrezo: [
          { tipo: "moneda", quien: "lucas", texto: "38,20 €", en: "Con cuatro hijos", escala: 0.62 },
          { tipo: "moneda", quien: "lucia", texto: "38,20 €", en: "Con cuatro hijos", retraso: 0.25, escala: 0.62, fase: 1 },
          { tipo: "moneda", quien: "mateo", texto: "38,20 €", en: "Con cuatro hijos", retraso: 0.5, escala: 0.62, fase: 2 },
          { tipo: "moneda", quien: "sofia", texto: "38,20 €", en: "Con cuatro hijos", retraso: 0.75, escala: 0.62, fase: 3 },
          { tipo: "confeti", en: "el máximo", n: 160 }] },
      html: `
        <div class="kicker">Con 4 hijos o más</div>
        <div class="cifra m verde relieve" data-en="152,80" data-a="cuenta" data-valor="152.80" data-dec="2" data-suf=" €">0 €</div>
        <div class="titular s relieve" data-en="el máximo" data-a="sube">al mes · el máximo</div>` },
    // 4 · Estación: entra el tren y el panel de salidas va mostrando qué pensiones valen
    { en: "Vale para pensiones", clase: "arriba", transicion: "giro",
      animacion: { set: "estacion", camara: C.estacion, actores: {
        manolo: { pos: [-1.2, 0.6], giro: 28, pose: "piensa", cara: "neutra", gorro: "paja", acciones: [{ en: "jubilación", pose: "senala", cara: "contenta" }] } },
        atrezo: [
          { tipo: "tren", pos: [0, 0.5, -4.4] },
          { tipo: "maleta", quien: "manolo" },
          { tipo: "panel", pos: [0.9, 0, -0.9], giro: -10, escala: 0.85, alto: 3.6, titulo: "PENSIONES DESDE FEB 2021", cuando: { en: "febrero de 2021" },
            filas: [{ texto: "JUBILACIÓN", en: "jubilación" }, { texto: "INCAPACIDAD", en: "incapacidad" }, { texto: "VIUDEDAD", en: "viudedad" }] }] },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Ojo: solo pensiones desde</div>
          <div class="titular s"><mark>febrero de 2021</mark></div>
        </div>` },
    // 5 · Playa: Carmen, pulgar arriba; Manolo se encoge… y también puede cobrarlo
    { en: "Lo cobran las madres", clase: "arriba", transicion: "latigo",
      animacion: { set: "playa", camara: C.padres, actores: {
        carmen: { pos: [-0.8, 0.45], giro: 15, pose: "pulgar", cara: "feliz", gorro: "pamela" },
        manolo: { pos: [0.85, 0.15], giro: -18, pose: "encoge", cara: "sorpresa", gorro: "paja", acciones: [{ en: "también los padres", pose: "celebra", cara: "feliz" }] } } },
      html: `
        <div class="kicker">¿Quién lo cobra?</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Madres</span><b class="verde">Sí</b></div>
          <div class="par" data-en="también los padres" data-a="giro3d"><span>Padres</span><b>Con requisitos</b></div>
        </div>` },
    // 6 · Ventanilla de la Seguridad Social: Carmen entrega la solicitud y Elena le da el visto bueno
    { en: "Si no lo tienes", clase: "arriba", transicion: "zoom",
      animacion: { set: "ventanilla", camara: C.ventanilla, actores: {
        elena: { pos: [1.05, -2.3], giro: -26, pose: "reposo", cara: "contenta", acciones: [{ en: "pídelo", pose: "pulgar", cara: "feliz" }] },
        carmen: { pos: [-0.8, 0.25], giro: 38, pose: "movilEnsena", cara: "neutra", acciones: [{ en: "pídelo", cara: "contenta" }] } },
        atrezo: [{ tipo: "solicitud", quien: "carmen", texto: "Complemento por hijos", desplaza: [0, 0.08, 0.1] }] },
      html: `
        <div class="kicker">Si no lo tienes</div>
        <div class="titular relieve" data-a="golpe3d"><span class="verde">Pídelo</span></div>
        <div class="nota" data-en="a la Seguridad Social" data-a="aparece">A la Seguridad Social (INSS).</div>` },
    // 7 · Playa: Carmen en su silla de rayas pregunta y Manolo se lo piensa
    { en: "¿Lo cobras tú?", clase: "arriba", transicion: "giro",
      animacion: { set: "playa", camara: C.silla, actores: {
        manolo: { pos: [-1.0, 0.15], giro: 18, pose: "piensa", cara: "sorpresa", gorro: "paja" },
        carmen: { pos: [0.45, -0.38], giro: -12, pose: "sentado", cara: "contenta", gorro: "pamela", acciones: [{ en: "Cuéntamelo", pose: "sentadoSenala", cara: "feliz" }] } },
        atrezo: [{ tipo: "silla", pos: [0.45, 0, -0.5], giro: -12, color: "#2a9d8f" }, { tipo: "bocadillo", quien: "carmen", texto: "?", en: "¿Lo cobras tú?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Lo cobras <span class="ambar">tú?</span></div>` },
    // 8 · Cierre al atardecer: toda la familia saluda
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "playa", tono: ["atardecer"], camara: C.final, actores: {
        carmen: { pos: [-0.85, -0.1], giro: 10, pose: "saluda", cara: "feliz", gorro: "pamela" },
        manolo: { pos: [0.85, -0.2], giro: -10, pose: "pulgar", cara: "feliz", gorro: "paja" },
        lucas: { pos: [-1.25, 1.3], giro: 8, pose: "saluda", cara: "feliz" },
        lucia: { pos: [-0.42, 1.45], giro: 4, pose: "celebra", cara: "feliz" },
        mateo: { pos: [0.42, 1.45], giro: -4, pose: "brazosArriba", cara: "feliz" },
        sofia: { pos: [1.25, 1.3], giro: -8, pose: "saluda", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>tu madre</mark>", "LGSS, art. 60. RDL 46/2026 (BOE 16-12-2026): 38,20 € por hijo desde enero de 2027, máximo 4 hijos.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Si tuviste hijos</div>
    <div class="titular relieve" data-a="fijo"><span class="verde">+38 €</span> al mes por cada uno</div>`,
};
