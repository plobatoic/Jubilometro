// Subida de las pensiones en enero de 2027. Fuente: contenido/cuanto-cobrare/revalorizacion-pensiones/articulo.md (RDL 46/2026)
import { cta, BASE, WEB } from "../../comun.mjs";
// 20-12-2026: todo lo visual nuevo (regla del usuario: cada reel distinto al anterior, solo se repite la voz).
// Plaza en Nochevieja con fuegos artificiales (Luis y Encarna brindan), calle nevada con el quiosco de Ramón y el cajero
// del banco, mercado de abastos con Lola, feria con el medidor de fuerza (el disco sube hasta la subida de cada mínima)
// y churrería. Encuadres calculados con reels/v3/s5/05-subida-enero/encuadre.py.
const C = {
  gancho: { desde: { pos: [-0.85, 3.65, 14.3], mira: [0.2, 3.15, 0.3] }, hasta: { pos: [-1.1, 3.6, 13.3], mira: [0.1, 3.1, 0.3] } },
  oficial: { desde: { pos: [-0.75, 3.65, 17.6], mira: [0.3, 3.35, 0.0] }, hasta: { pos: [-1.0, 3.6, 16.6], mira: [0.2, 3.3, 0.0] } },
  ejemplos: { desde: { pos: [0.65, 4.45, 16.9], mira: [0.0, 3.35, 0.0] }, hasta: { pos: [0.4, 4.4, 15.9], mira: [-0.1, 3.3, 0.0] } },
  minimas: { desde: { pos: [1.65, 3.65, 14.0], mira: [-0.3, 3.15, 0.0] }, hasta: { pos: [1.4, 3.6, 13.0], mira: [-0.4, 3.1, 0.0] } },
  conyuge: { desde: { pos: [0.85, 3.65, 16.6], mira: [0.6, 3.05, 0.0] }, hasta: { pos: [0.6, 3.6, 15.6], mira: [0.5, 3.0, 0.0] } },
  sola: { desde: { pos: [8.25, 4.45, 9.8], mira: [8.1, 2.95, -2.0] }, hasta: { pos: [8.0, 4.4, 8.8], mira: [8.0, 2.9, -2.0] } },
  pregunta: { desde: { pos: [0.25, 3.65, 16.5], mira: [0.1, 2.75, 0.0] }, hasta: { pos: [0.0, 3.6, 15.5], mira: [0.0, 2.7, 0.0] } },
  final: { desde: { pos: [0.25, 4.45, 16.3], mira: [0.1, 3.75, 0.3] }, hasta: { pos: [0.0, 4.4, 15.3], mira: [0.0, 3.7, 0.3] } },
};

export default {
  ...BASE("c"), volumenEfectos: 0.035, // efectos bajos (pedido del usuario el 19-12-2026)
  tema: "Subida de enero", marcaAgua: "3,5",
  guion: `178 euros más al mes. Es lo que sube en enero la pensión mínima con cónyuge a cargo.

Ya es oficial: las pensiones suben un 3,5 %.

Con 1.000 euros, 35 más al mes. Con 2.000, 70.

Pero las mínimas suben mucho más. Sin cónyuge, la mínima sube a 1.019 euros.

Y con cónyuge a cargo, a 1.434,90.

Y llega sola, con la pensión de enero.

¿Cuánto te sube a ti? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Nochevieja en la plaza: Luis y Encarna brindan con cava; en «con cónyuge a cargo» Luis la señala
    { clase: "arriba",
      animacion: { set: "nochevieja", camara: C.gancho, actores: {
        luis: { pos: [-0.7, 0.4], giro: 15, pose: "brinda", cara: "feliz", bufanda: true, acciones: [{ en: "Es lo que sube", pose: "celebra", cara: "feliz" }, { en: "con cónyuge a cargo", pose: "senala", cara: "contenta", gira: 30 }] },
        encarna: { pos: [0.85, 0.2], giro: -15, pose: "brinda", cara: "feliz", bufanda: true, acciones: [{ en: "con cónyuge a cargo", pose: "celebra", cara: "feliz" }] } },
        atrezo: [{ tipo: "copa", quien: "luis", escala: 1.5, hasta: { en: "con cónyuge a cargo" } }, { tipo: "copa", quien: "encarna", escala: 1.5 }] },
      html: `
        <div class="kicker" data-a="fijo">Enero de 2027</div>
        <div class="titular relieve" data-a="fijo"><span class="verde">+178 €</span> al mes</div>
        <div class="nota" data-en="la pensión mínima" data-a="aparece">Pensión mínima con cónyuge a cargo</div>` },
    // 2 · Calle nevada: Luis lee el periódico en el quiosco de Ramón
    { en: "Ya es oficial", clase: "arriba", transicion: "latigo",
      animacion: { set: "invierno", camara: C.oficial, actores: {
        luis: { pos: [-1.05, 0.6], giro: 18, pose: "periodico", cara: "sorpresa", bufanda: true, acciones: [{ en: "suben un 3,5", cara: "feliz" }] },
        ramon: { pos: [1.6, -0.5], giro: -20, pose: "senala", cara: "contenta", bufanda: true, acciones: [{ en: "suben un 3,5", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "periodico", quien: "luis", escala: 1.15, desplaza: [0, -0.24, 0.16] }] },
      html: `
        <div class="kicker">Ya es oficial</div>
        <div class="cifra verde relieve" data-a="cuenta" data-valor="3.5" data-dec="1" data-pre="+" data-suf=" %">0 %</div>
        <div class="nota" data-a="aparece">Real Decreto-ley 46/2026, BOE del 16 de diciembre.</div>` },
    // 3 · Mercado de abastos: Luis con el carro de la compra y Lola en su puesto; la pizarra dice cuánto sube
    { en: "Con 1.000 euros", clase: "arriba", transicion: "zoom",
      animacion: { set: "mercado", camara: C.ejemplos, actores: {
        luis: { pos: [-1.1, 0.5], giro: 20, pose: "pulgar", cara: "contenta", acciones: [{ en: "Con 2.000", pose: "celebra", cara: "feliz" }] },
        lola: { pos: [1.35, -0.6], giro: -22, pose: "senala", cara: "contenta", acciones: [{ en: "Con 2.000", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "carrito", pos: [-1.95, 0, -0.25], giro: 25 }, { tipo: "pizarra", pos: [0.15, 1.55, -2.0], giro: -4, pincho: true, titulo: "SUBE AL MES", textos: [{ sub: "Con 1.000 €", texto: "+35 €" }, { en: "Con 2.000", sub: "Con 2.000 €", texto: "+70 €" }] }] },
      html: `
        <div class="kicker">Si cobras… sube al mes</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>1.000 €</span><b class="verde">+35 €</b></div>
          <div class="par" data-en="Con 2.000" data-a="giro3d"><span>2.000 €</span><b class="verde">+70 €</b></div>
        </div>` },
    // 4 · Feria: Luis da con el mazo y el disco pasa del +3,5 % hasta el +8,8 % (mínima sin cónyuge)
    { en: "Pero las mínimas", clase: "arriba", transicion: "giro",
      animacion: { set: "feria", camara: C.minimas, actores: {
        luis: { pos: [-0.8, 0.5], giro: 30, pose: "mazoArriba", cara: "contenta", acciones: [{ en: "mucho más", pose: "golpe", cara: "grita" }, { en: "la mínima sube", pose: "senalaArriba", cara: "feliz" }] } },
        atrezo: [{ tipo: "mazo", quien: "luis", hasta: { en: "la mínima sube" }, deja: [-0.2, 0.3] }, { tipo: "fuerza", pos: [0.75, 0, -0.7], giro: -12, escala: 0.85, niveles: [{ en: "mucho más", nivel: 0.62, retraso: 0.3 }] }] },
      html: `
        <div class="kicker">Pensiones mínimas</div>
        <div class="titular s relieve" data-a="golpe3d">Suben <span class="ambar">mucho más</span></div>
        <div class="tarjeta" data-en="Sin cónyuge" data-a="sube">
          <div class="par"><span>Sin cónyuge (+82,80 €)</span><b class="verde">1.019 €</b></div>
        </div>` },
    // 5 · Feria: ahora Encarna da con el mazo y suena la campana (+14,2 %: mínima con cónyuge a cargo)
    { en: "Y con cónyuge a cargo", clase: "arriba", transicion: "latigo",
      animacion: { set: "feria", camara: C.conyuge, actores: {
        encarna: { pos: [-0.7, 0.55], giro: 30, pose: "mazoArriba", cara: "contenta", acciones: [{ en: "a cargo", pose: "golpe", cara: "grita" }, { en: "1.434,90", pose: "celebra", cara: "feliz" }] },
        luis: { pos: [1.75, 0.3], giro: -25, pose: "piensa", cara: "neutra", acciones: [{ en: "1.434,90", pose: "brazosArriba", cara: "sorpresa" }] } },
        atrezo: [{ tipo: "mazo", quien: "encarna", hasta: { en: "1.434,90" }, deja: [-0.3, 0.4] }, { tipo: "fuerza", pos: [0.55, 0, -0.8], giro: -8, escala: 0.85, niveles: [{ en: "a cargo", nivel: 1, retraso: 0.3 }] }, { tipo: "confeti", en: "1.434,90" }] },
      html: `
        <div class="kicker">Mínima con cónyuge a cargo</div>
        <div class="cifra m verde relieve" data-en="1.434,90" data-a="golpe3d">1.434,90 €</div>
        <div class="titular s relieve" data-en="1.434,90" data-a="sube">+178,30 € al mes</div>` },
    // 6 · Calle nevada, en el banco: la pensión de enero llega sola al cajero
    { en: "Y llega sola", clase: "arriba", transicion: "giro",
      animacion: { set: "invierno", camara: C.sola, ocultar: ["banco"], actores: {
        luis: { pos: [8.7, -2.3], giro: -38, pose: "movilEnsena", cara: "contenta", bufanda: true, acciones: [{ en: "con la pensión", pose: "pulgar", cara: "feliz", gira: -12 }] } },
        atrezo: [{ tipo: "cajero", pos: [7.0, 0, -3.75], en: "con la pensión" }] },
      html: `
        <div class="kicker">Sin pedir nada</div>
        <div class="titular relieve" data-a="golpe3d">Llega <span class="verde">sola</span></div>
        <div class="nota" data-en="con la pensión" data-a="aparece">Con la pensión de enero. El neto puede subir algo menos por el IRPF.</div>` },
    // 7 · Churrería: chocolate con churros y la pregunta
    { en: "¿Cuánto te sube", clase: "arriba", transicion: "zoom",
      animacion: { set: "churreria", camara: C.pregunta, ocultar: ["rotulo"], actores: {
        luis: { pos: [-1.05, 0.0], giro: 42, pose: "sentado", cara: "neutra", acciones: [{ en: "Cuéntamelo", pose: "sentadoSenala", cara: "feliz", gira: 15 }] },
        encarna: { pos: [1.05, 0.0], giro: -42, pose: "sentado", cara: "contenta", acciones: [{ en: "Cuéntamelo", cara: "feliz" }] } },
        atrezo: [{ tipo: "velador", pos: [0, 0, -0.1] }, { tipo: "sillaBar", pos: [-1.05, 0, 0.0], giro: 42 }, { tipo: "sillaBar", pos: [1.05, 0, 0.0], giro: -42 }, { tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Cuánto te sube" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Cuánto te sube <span class="ambar">a ti?</span></div>` },
    // 8 · Cierre en la plaza de Nochevieja: Luis y Encarna vuelven a brindar (con cuatro muñecos las caras caían bajo los subtítulos)
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "nochevieja", camara: C.final, ocultar: ["rotulo"], actores: {
        luis: { pos: [-0.7, 0.5], giro: 12, pose: "brinda", cara: "feliz", bufanda: true, acciones: [{ en: "guárdatelo", pose: "pulgar", cara: "feliz" }] },
        encarna: { pos: [0.7, 0.5], giro: -12, pose: "brinda", cara: "feliz", bufanda: true } },
        atrezo: [{ tipo: "copa", quien: "luis", escala: 1.5, hasta: { en: "guárdatelo" } }, { tipo: "copa", quien: "encarna", escala: 1.5 }, { tipo: "confeti" }] },
      html: cta("Pásaselo a <mark>un pensionista</mark>", "RDL 46/2026 (BOE 16-12-2026) y LGSS, art. 58. Mínimas de jubilación con 65 años. Importes brutos, 14 pagas.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Pensiones · enero de 2027</div>
    <div class="titular relieve" data-a="fijo"><span class="verde">+178 €</span> al mes</div>`,
};
