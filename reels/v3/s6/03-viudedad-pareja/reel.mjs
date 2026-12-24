// Viudedad de la pareja de hecho. Fuente: contenido/viudedad/pareja-de-hecho y viudedad/cuantia (LGSS art. 221, RDL 31/2026)
import { cta, BASE, WEB } from "../../comun.mjs";
// 24-12-2026: todo nuevo y sin nada triste en pantalla. Verbena del barrio con farolillos (Julia enseña la foto con su
// pareja), oficina del padrón con Maite (certificado de convivencia y el registro que ya no hace falta) y patio andaluz
// con fuente (calendario del plazo y el quesito del 52 %). Luis es el vecino de Julia; Sara, su hija.
// Encuadres: reels/v3/s6/03-viudedad-pareja/encuadre.py.
import C from "./camaras.mjs";
export default {
  ...BASE("c"), volumenEfectos: 0.035, volumenMusica: 0.1,
  tema: "Viudedad sin estar casados", marcaAgua: "52 %",
  guion: `Vivió 30 años con su pareja sin casarse, y se quedó sin viudedad. Desde octubre, eso puede cambiar.

Si tenéis hijos en común, ahora bastan 2 años de convivencia en el padrón. Sin registro de parejas.

Sin hijos, hace falta estar inscritos 2 años antes y 5 de convivencia.

Y si tu pareja falleció antes de octubre, puedes pedirla hasta el 21 de octubre de 2027.

Es el 52 % de la base reguladora de tu pareja.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Verbena: Julia enseña la foto con su pareja; Luis, su vecino, escucha
    { clase: "arriba",
      animacion: { set: "verbena", camara: C.gancho, ocultar: ["pancarta"], actores: {
        julia: { pos: [-0.8, 0.5], giro: 16, pose: "movilEnsena", cara: "contenta", acciones: [{ en: "se quedó sin viudedad", cara: "seria" }, { en: "eso puede cambiar", pose: "celebra", cara: "feliz" }] },
        luis: { pos: [1.2, 0.2], giro: -20, pose: "piensa", cara: "neutra", acciones: [{ en: "se quedó sin viudedad", pose: "encoge", cara: "sorpresa" }, { en: "eso puede cambiar", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "fotoPareja", quien: "julia", desplaza: [0, 0.38, 0.08], escala: 1.15, hasta: { en: "eso puede cambiar" } }] },
      html: `
        <div class="kicker" data-a="fijo">Parejas sin casar</div>
        <div class="titular relieve" data-a="fijo">30 años juntos… <span class="ambar">y sin viudedad</span></div>
        <div class="nota" data-en="Desde octubre" data-a="aparece">Desde octubre de 2026, eso puede cambiar</div>` },
    // 2 · Padrón: con hijos en común basta el certificado de convivencia de 2 años
    { en: "Si tenéis hijos", clase: "arriba", transicion: "latigo",
      animacion: { set: "padron", camara: C.hijos, actores: {
        maite: { pos: [0.75, -3.15], giro: -8, pose: "senala", cara: "contenta", acciones: [{ en: "bastan 2 años", pose: "pulgar", cara: "feliz" }] },
        julia: { pos: [-1.7, 0.4], giro: 24, pose: "reposo", cara: "contenta", acciones: [{ en: "bastan 2 años", pose: "celebra", cara: "feliz" }] } },
        atrezo: [{ tipo: "documento", pos: [1.75, 2.75, -1.9], titulo: "CERTIFICADO DE CONVIVENCIA", lineas: ["Julia Martín", "Andrés Ruiz", "Mismo domicilio"], sello: { texto: "2 AÑOS ✓", color: "#1f9d6b" }, sella: { en: "bastan 2 años" }, escala: 1.05 }] },
      html: `
        <div class="kicker">Con hijos en común</div>
        <div class="tarjeta">
          <div class="par" data-en="bastan 2 años" data-a="sube"><span>Convivencia</span><b class="verde">2 años</b></div>
          <div class="par" data-en="Sin registro" data-a="giro3d"><span>Registro de parejas</span><b>No hace falta</b></div>
        </div>
` },
    // 3 · Padrón, en la sala de espera: sin hijos, las dos barras (2 años inscritos y 5 de convivencia)
    { en: "Sin hijos", clase: "arriba", transicion: "giro",
      animacion: { set: "padron", camara: C.sinHijos, actores: {
        luis: { pos: [-1.75, 0.6], giro: 26, pose: "senala", cara: "contenta", acciones: [{ en: "y 5 de convivencia", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "barrasTiempo", pos: [0.7, 0, -1.0], escala: 0.8, filas: [{ titulo: "Inscritos como pareja", anios: 2, max: 5, color: "#4cc9f0", en: "estar inscritos" }, { titulo: "Convivencia", anios: 5, max: 5, color: "#1f9d6b", en: "y 5 de convivencia" }] }] },
      html: `
        <div class="kicker">Sin hijos en común</div>
        <div class="tarjeta">
          <div class="par" data-en="estar inscritos" data-a="sube"><span>Pareja inscrita</span><b>2 años antes</b></div>
          <div class="par" data-en="y 5 de convivencia" data-a="giro3d"><span>Convivencia</span><b class="verde">5 años</b></div>
        </div>` },
    // 4 · Patio andaluz: el calendario del plazo
    { en: "Y si tu pareja falleció", clase: "arriba", transicion: "zoom",
      animacion: { set: "patio", camara: C.plazo, actores: {
        sara: { pos: [-1.6, 0.6], giro: 22, pose: "senala", cara: "contenta", acciones: [{ en: "21 de octubre", pose: "senalaArriba", cara: "feliz" }] },
        julia: { pos: [1.65, 0.45], giro: -22, pose: "piensa", cara: "neutra", acciones: [{ en: "puedes pedirla", pose: "celebra", cara: "feliz" }] } },
        atrezo: [{ tipo: "fechaLimite", pos: [0.0, 0, -0.6], escala: 1.3, marca: { en: "21 de octubre" } }] },
      html: `
        <div class="kicker">Si falleció antes de la reforma</div>
        <div class="titular s relieve" data-en="puedes pedirla" data-a="sube">Puedes pedirla hasta el</div>
        <div class="cifra s verde relieve" data-en="21 de octubre" data-a="golpe3d">21-10-2027</div>` },
    // 5 · Patio, junto a la fuente: el quesito del 52 %
    { en: "Es el 52", clase: "arriba", transicion: "latigo",
      animacion: { set: "patio", camara: C.cuantia, actores: {
        julia: { pos: [-1.6, 0.6], giro: 22, pose: "celebra", cara: "feliz" },
        sara: { pos: [1.65, 0.45], giro: -22, pose: "pulgar", cara: "feliz" } },
        atrezo: [{ tipo: "quesito", pos: [0.0, 0.0, -0.4], escala: 1.0, pct: 52, titulo: "DE SU BASE", crece: { en: "Es el 52" } }] },
      html: `
        <div class="kicker">La pensión de viudedad</div>
        <div class="cifra verde relieve" data-a="cuenta" data-valor="52" data-suf=" %">0 %</div>
        <div class="nota" data-en="base reguladora" data-a="aparece">de la base reguladora de tu pareja</div>` },
    // 6 · Patio: la pregunta
    { en: "¿Tienes dudas", clase: "arriba", transicion: "zoom",
      animacion: { set: "patio", camara: C.pregunta, actores: {
        luis: { pos: [-0.85, 0.45], giro: 18, pose: "piensa", cara: "neutra", acciones: [{ en: "Déjalas", pose: "senala", cara: "feliz" }] },
        julia: { pos: [1.0, 0.2], giro: -18, pose: "reposo", cara: "contenta", acciones: [{ en: "Déjalas", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Tienes dudas" }] },
      html: `
        <div class="kicker" data-a="fijo">¿Tienes dudas con tu caso?</div>
        <div class="titular relieve" data-a="golpe3d">Déjalas en <span class="ambar">los comentarios</span></div>` },
    // 7 · Cierre en la verbena
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "verbena", camara: C.final, ocultar: ["pancarta"], actores: {
        sara: { pos: [-1.45, 0.0], giro: 14, pose: "saluda", cara: "feliz" },
        julia: { pos: [0.0, 0.45], giro: 0, pose: "pulgar", cara: "feliz", acciones: [{ en: "guárdatelo", pose: "celebra", cara: "feliz" }] },
        luis: { pos: [1.45, 0.0], giro: -14, pose: "saluda", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien viva en pareja</mark>", "LGSS, art. 221 (redacción del RDL 31/2026, en vigor desde el 21-10-2026). Sin hijos en común: inscripción 2 años antes y 5 de convivencia. Pensión: 52 % de la base reguladora.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Parejas sin casar</div>
    <div class="titular relieve" data-a="fijo">Viudedad: <span class="verde">lo que cambia</span></div>`,
};
