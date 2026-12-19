// Vender la vivienda habitual con más de 65 años: ganancia exenta de IRPF. Fuente: contenido/dinero/vender-vivienda-65/articulo.md
import { cta, BASE, WEB } from "../../comun.mjs";
// 19-12-2026: todo lo visual nuevo (regla del usuario: cada reel distinto al anterior, solo se repite la voz).
// Calle con el piso de Luis en venta (el cartel pasa a «VENDIDO»), notaría con Pilar, piso vacío de mudanza con cajas,
// plaza de pueblo con la segunda vivienda y el ayuntamiento, y cierre al atardecer con la pareja que compra (Javi y Marta).
// Encuadres calculados con reels/v3/s5/04-vender-casa/encuadre.py.
const C = {
  gancho: { desde: { pos: [0.35, 3.25, 14.2], mira: [0.2, 3.25, 0.3] }, hasta: { pos: [0.1, 3.2, 13.2], mira: [0.1, 3.2, 0.3] } },
  ahorro: { desde: { pos: [0.65, 3.25, 13.7], mira: [-0.1, 2.95, 0.0] }, hasta: { pos: [0.4, 3.2, 12.7], mira: [-0.2, 2.9, 0.0] } },
  requisito: { desde: { pos: [-1.05, 2.45, 13.5], mira: [0.2, 2.45, -0.3] }, hasta: { pos: [-1.3, 2.4, 12.5], mira: [0.1, 2.4, -0.3] } },
  dos: { desde: { pos: [-1.35, 4.45, 19.5], mira: [0.0, 3.35, -0.5] }, hasta: { pos: [-1.6, 4.4, 18.5], mira: [-0.1, 3.3, -0.5] } },
  ojo: { desde: { pos: [0.95, 2.45, 13.5], mira: [0.3, 2.45, -0.5] }, hasta: { pos: [0.7, 2.4, 12.5], mira: [0.2, 2.4, -0.5] } },
  plusvalia: { desde: { pos: [6.05, 3.65, 16.5], mira: [6.7, 3.65, -0.5] }, hasta: { pos: [5.8, 3.6, 15.5], mira: [6.6, 3.6, -0.5] } },
  pregunta: { desde: { pos: [1.75, 3.65, 11.7], mira: [0.3, 2.85, -0.3] }, hasta: { pos: [1.5, 3.6, 10.7], mira: [0.2, 2.8, -0.3] } },
  final: { desde: { pos: [-1.15, 4.45, 19.4], mira: [0.1, 4.05, 0.3] }, hasta: { pos: [-1.4, 4.4, 18.4], mira: [0.0, 4.0, 0.3] } },
};

export default {
  ...BASE("a"), volumenEfectos: 0.035, // efectos bajos (pedido del usuario el 19-12-2026)
  tema: "Vender tu casa con más de 65", marcaAgua: "65",
  guion: `Luis vendió su piso con 180.000 euros de ganancia. Y no pagó ni un euro a Hacienda. Porque tiene más de 65 años.

Sin esta ventaja, habría pagado unos 40.000 euros.

Requisito uno: más de 65 años el día de la venta.

Dos: que sea tu vivienda habitual. En general, tres años viviendo en ella.

Ojo: no vale para una segunda vivienda. Y la plusvalía municipal sí se paga.

¿Venderías tu casa al jubilarte? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Calle: Luis enseña las llaves del piso y el cartel «SE VENDE» pasa a «VENDIDO»
    { clase: "arriba",
      animacion: { set: "calle", camara: C.gancho, actores: {
        luis: { pos: [-0.55, 0.3], giro: 15, pose: "movilEnsena", cara: "contenta", acciones: [{ en: "Y no pagó", pose: "celebra", cara: "feliz" }, { en: "Porque tiene", pose: "senalaArriba", cara: "contenta" }] } },
        atrezo: [{ tipo: "cartelVenta", pos: [1.5, 2.3, -3.28], cambia: { en: "su piso" } }, { tipo: "llaves", quien: "luis", escala: 1.8, desplaza: [0, 0.2, 0.1], hasta: { en: "Y no pagó" } }] },
      html: `
        <div class="kicker" data-a="fijo">Vendió su piso</div>
        <div class="titular relieve" data-a="fijo"><span class="verde">0 €</span> a Hacienda</div>
        <div class="cifra m ambar relieve" data-en="Porque tiene" data-a="golpe3d">+65 años</div>` },
    // 2 · Notaría: Pilar firma la escritura y aparece el saco con lo que se ha ahorrado
    { en: "Sin esta ventaja", clase: "arriba", transicion: "latigo",
      animacion: { set: "notaria", camara: C.ahorro, actores: {
        luis: { pos: [-0.9, 0.5], giro: 22, pose: "encoge", cara: "sorpresa", acciones: [{ en: "40.000 euros", pose: "brazosArriba", cara: "feliz" }] } },
        atrezo: [{ tipo: "saco", pos: [0.75, 0, 0.3], giro: -20, escala: 1.15, en: "40.000 euros" }] },
      html: `
        <div class="kicker">Sin esta ventaja habría pagado</div>
        <div class="cifra m verde relieve" data-en="40.000 euros" data-a="cuenta" data-valor="40280" data-suf=" €">0 €</div>
        <div class="nota" data-a="aparece">Ganancia de 180.000 € (escala del ahorro de 2026).</div>` },
    // 3 · Notaría: Luis enseña el DNI (67 años) y la notaria da el visto bueno
    { en: "Requisito uno", clase: "arriba", transicion: "giro",
      animacion: { set: "notaria", camara: C.requisito, actores: {
        luis: { pos: [-0.7, 0.5], giro: 22, pose: "movilEnsena", cara: "contenta" },
        pilar: { pos: [1.3, -2.0], giro: -18, pose: "piensa", cara: "neutra", acciones: [{ en: "el día de la venta", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "dni", quien: "luis", desplaza: [0, 0.38, 0.1], ladea: 0.06 }] },
      html: `<div class="paso" data-a="sube"><div class="num">1</div><div class="tx">Más de 65 años<small>el día de la venta</small></div></div>` },
    // 4 · Piso de mudanza: «tu vivienda habitual»; los tres calendarios (año 1, 2 y 3) se marcan con ✓ en «tres años»
    { en: "Dos: que sea", clase: "arriba", transicion: "latigo",
      animacion: { set: "piso", camara: C.dos, actores: {
        luis: { pos: [1.4, 1.0], giro: -18, pose: "pulgar", cara: "contenta", acciones: [{ en: "En general", pose: "senala", cara: "contenta", gira: -45 }] } },
        atrezo: [{ tipo: "anios", pos: [-0.9, 3.2, -3.3], escala: 1.4, en: "tres años" }] },
      html: `
        <div class="paso" data-a="sube"><div class="num">2</div><div class="tx">Tu vivienda habitual<small>en general, 3 años viviendo en ella</small></div></div>
        <div class="nota" data-en="tres años" data-a="aparece">Si te fuiste a una residencia o con un hijo, tienes 2 años para venderla.</div>` },
    // 5 · Pueblo: la casa del pueblo (segunda vivienda) no vale: señal de prohibido
    { en: "Ojo: no vale", clase: "arriba", transicion: "zoom",
      animacion: { set: "pueblo", camara: C.ojo, actores: {
        luis: { pos: [0.95, 0.4], giro: -25, pose: "senala", cara: "neutra", acciones: [{ en: "segunda vivienda", pose: "encoge", cara: "preocupada" }] } },
        atrezo: [{ tipo: "letrero", texto: "2ª VIVIENDA", pos: [-1.1, 2.78, -3.74], ancho: 1.7, alto: 0.46, fondo: "#14213d" }, { tipo: "prohibido", pos: [-1.1, 1.7, -3.3], escala: 1.25, en: "no vale" }] },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Ojo</div>
          <div class="titular s">No vale para una <mark>segunda vivienda</mark></div>
        </div>` },
    // 6 · Ayuntamiento: el recibo de la plusvalía municipal
    { en: "Y la plusvalía", clase: "arriba", transicion: "latigo",
      animacion: { set: "pueblo", camara: C.plusvalia, actores: {
        luis: { pos: [6.1, 0.75], giro: 18, pose: "movilEnsena", cara: "seria", acciones: [{ en: "sí se paga", pose: "encoge", cara: "neutra" }] } },
        atrezo: [{ tipo: "solicitud", quien: "luis", titulo: "AYUNTAMIENTO", texto: "Plusvalía municipal", color: "#7a3b22", escala: 1.35, desplaza: [0, 0.42, 0.1], hasta: { en: "sí se paga" } }] },
      html: `
        <div class="kicker">Ojo</div>
        <div class="titular relieve" data-a="golpe3d">La plusvalía municipal <span class="ambar">sí se paga</span></div>
        <div class="nota" data-en="sí se paga" data-a="aparece">Es un impuesto del ayuntamiento, aparte del IRPF.</div>` },
    // 7 · Piso de mudanza: Luis, sentado en una caja, pregunta
    { en: "¿Venderías tu casa", clase: "arriba", transicion: "giro",
      animacion: { set: "piso", camara: C.pregunta, actores: {
        luis: { pos: [0.2, -0.3], giro: -10, pose: "sentado", cara: "neutra", acciones: [{ en: "Cuéntamelo", pose: "sentadoSenala", cara: "feliz" }] } },
        atrezo: [{ tipo: "cajon", texto: "SALÓN", pos: [0.2, 0, -0.45], giro: -10, w: 1.4, h: 0.5, d: 0.75 }, { tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Venderías tu casa" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Venderías tu casa <span class="ambar">al jubilarte?</span></div>` },
    // 8 · Cierre al atardecer: Luis con Javi y Marta, que ya tienen las llaves
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "calle", tono: ["atardecer"], camara: C.final, actores: {
        javi: { pos: [-1.5, 0.3], giro: 14, pose: "saluda", cara: "feliz" },
        luis: { pos: [0.0, 0.6], giro: 0, pose: "pulgar", cara: "feliz" },
        marta: { pos: [1.5, 0.3], giro: -14, pose: "saluda", cara: "feliz" } },
        atrezo: [{ tipo: "llaves", quien: "javi", escala: 1.5, desplaza: [0, 0.2, 0.05] }] },
      html: cta("Pásaselo a <mark>quien piense vender</mark>", "Ley del IRPF, art. 33.4.b. Vivienda habitual. Ejemplo ilustrativo con la escala del ahorro de 2026.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Vendió su piso</div>
    <div class="titular relieve" data-a="fijo"><span class="verde">0 €</span> a Hacienda</div>`,
};
