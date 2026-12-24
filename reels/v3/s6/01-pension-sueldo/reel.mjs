// Pensión según tu sueldo. Fuente: contenido/cuanto-cobrare/pension-segun-sueldo/articulo.md (LGSS art. 209-210, RDL 46/2026)
import { cta, BASE, WEB } from "../../comun.mjs";
// 24-12-2026: todo nuevo. Peluquería de barrio de Pepe (Luis, Amparo y Tomás se cortan el pelo), pizzería de Gino con
// horno de leña (pizza de 7 porciones: 6 para tu pensión; 12 cajas gordas = 14 finas) y azotea con tendedero y un techo
// de cristal (la columna de 5.000 € se para en la máxima). Encuadres: reels/v3/s6/01-pension-sueldo/encuadre.py.
import C from "./camaras.mjs";
export default {
  ...BASE("a"), volumenEfectos: 0.035, volumenMusica: 0.1,
  tema: "Pensión según tu sueldo", marcaAgua: "6/7",
  guion: `Si cotizas toda tu vida por 2.000 euros al mes, tu pensión será de unos 1.714. Y hay una cuenta que casi nadie hace.

Con la carrera completa, cobras 6 de cada 7 euros de tu base. Pero en 14 pagas: al año, lo mismo que tu sueldo.

Con 1.500 de base, unos 1.286.

Con 3.000, unos 2.571.

Pero hay un techo: en 2027, la máxima es de [[3.481 euros|tres mil cuatrocientos ochenta y un euros]].

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Peluquería: Luis en el sillón y Pepe con las tijeras
    { clase: "arriba",
      animacion: { set: "peluqueria", camara: C.gancho, ocultar: ["rotulo"], actores: {
        luis: { pos: [-0.75, 0.35], giro: 12, pose: "sentado", cara: "neutra", acciones: [{ en: "unos 1.714", pose: "sentadoSenala", cara: "sorpresa" }, { en: "Y hay una cuenta", pose: "sentado", cara: "contenta" }] },
        pepe: { pos: [1.05, -0.35], giro: -22, pose: "movil", cara: "contenta", acciones: [{ en: "Y hay una cuenta", pose: "piensa", cara: "neutra" }, { en: "casi nadie hace", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "sillonBarbero", pos: [-0.75, 0, 0.35], giro: 12 }, { tipo: "tijeras", quien: "pepe", desplaza: [0, 0.12, 0.12], escala: 1.5, hasta: { en: "Y hay una cuenta" } }] },
      html: `
        <div class="kicker" data-a="fijo">Si cotizas por 2.000 € al mes</div>
        <div class="titular relieve" data-a="fijo">Tu pensión: <span class="verde">1.714 €</span></div>
        <div class="nota" data-en="Y hay una cuenta" data-a="aparece">Y una cuenta que casi nadie hace…</div>` },
    // 2 · Pizzería: la pizza de 7 porciones; 6 se van al plato de tu pensión
    { en: "Con la carrera completa", clase: "arriba", transicion: "latigo",
      animacion: { set: "pizzeria", camara: C.pizza, ocultar: ["rotulo"], actores: {
        gino: { pos: [1.15, -1.25], giro: -12, pose: "senala", cara: "contenta", acciones: [{ en: "6 de cada 7", pose: "pulgar", cara: "feliz" }] },
        luis: { pos: [-1.35, -1.2], giro: 14, pose: "piensa", cara: "neutra", acciones: [{ en: "6 de cada 7", pose: "celebra", cara: "feliz", retraso: 1.2 }] } },
        atrezo: [{ tipo: "pizza7", pos: [0.45, 0, -0.15], reparte: { en: "6 de cada 7" } }] },
      html: `
        <div class="kicker">Con la carrera completa</div>
        <div class="titular s relieve" data-en="6 de cada 7" data-a="golpe3d">Cobras <span class="verde">6 de cada 7</span> euros de tu base</div>` },
    // 3 · Pizzería, junto al horno: 12 cajas gordas (sueldo) llegan a la misma altura que 14 finas (pensión)
    { en: "Pero en 14 pagas", clase: "arriba", transicion: "giro",
      animacion: { set: "pizzeria", camara: C.cajas, ocultar: ["rotulo"], actores: {
        luis: { pos: [-1.7, 0.55], giro: 22, pose: "piensa", cara: "neutra", acciones: [{ en: "lo mismo que tu sueldo", pose: "celebra", cara: "feliz" }] },
        gino: { pos: [1.75, 0.45], giro: -22, pose: "senala", cara: "contenta", acciones: [{ en: "lo mismo que tu sueldo", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "cajasPizza", pos: [0.05, 0, -0.75], izq: { en: "Pero en 14 pagas" }, der: { en: "al año" } }] },
      html: `
        <div class="kicker">En 14 pagas</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Sueldo · 12 × 2.000 €</span><b>24.000 €</b></div>
          <div class="par" data-en="al año" data-a="giro3d"><span>Pensión · 14 × 1.714 €</span><b class="verde">24.000 €</b></div>
        </div>` },
    // 4 · Peluquería, sillón de la izquierda: Amparo (base 1.500)
    { en: "Con 1.500 de base", clase: "arriba", transicion: "zoom",
      animacion: { set: "peluqueria", camara: C.amparo, ocultar: ["rotulo"], actores: {
        amparo: { pos: [-1.9, 0.35], giro: 14, pose: "sentado", cara: "contenta", acciones: [{ en: "unos 1.286", pose: "sentadoSenala", cara: "feliz" }] },
        pepe: { pos: [-0.15, -0.35], giro: -26, pose: "movil", cara: "contenta", acciones: [{ en: "unos 1.286", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "sillonBarbero", pos: [-1.9, 0, 0.35], giro: 14, color: "#1f5fa8" }, { tipo: "tijeras", quien: "pepe", desplaza: [0, 0.12, 0.12], escala: 1.5, hasta: { en: "unos 1.286" } }] },
      html: `
        <div class="kicker">Base de 1.500 €</div>
        <div class="cifra verde relieve" data-en="unos 1.286" data-a="cuenta" data-valor="1286" data-suf=" €">0 €</div>
        <div class="nota" data-en="unos 1.286" data-a="aparece">de pensión al mes</div>` },
    // 5 · Peluquería, sillón de la derecha: Tomás (base 3.000)
    { en: "Con 3.000", clase: "arriba", transicion: "latigo",
      animacion: { set: "peluqueria", camara: C.tomas, ocultar: ["rotulo"], actores: {
        tomas: { pos: [1.9, 0.35], giro: -14, pose: "sentado", cara: "neutra", acciones: [{ en: "unos 2.571", pose: "sentadoSenala", cara: "feliz" }] },
        pepe: { pos: [0.15, -0.35], giro: 26, pose: "movil", cara: "contenta", acciones: [{ en: "unos 2.571", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "sillonBarbero", pos: [1.9, 0, 0.35], giro: -14 }, { tipo: "tijeras", quien: "pepe", desplaza: [0, 0.12, 0.12], escala: 1.5, hasta: { en: "unos 2.571" } }] },
      html: `
        <div class="kicker">Base de 3.000 €</div>
        <div class="cifra verde relieve" data-en="unos 2.571" data-a="cuenta" data-valor="2571" data-suf=" €">0 €</div>
        <div class="nota" data-en="unos 2.571" data-a="aparece">de pensión al mes</div>` },
    // 6 · Azotea: tres columnas de monedas; la de 5.000 € choca con el techo de cristal de la máxima
    { en: "Pero hay un techo", clase: "arriba", transicion: "giro",
      animacion: { set: "azotea", camara: C.techo, actores: {
        luis: { pos: [-1.85, 0.6], giro: 28, pose: "senalaArriba", cara: "sorpresa", acciones: [{ en: "la máxima", pose: "encoge", cara: "neutra" }] } },
        atrezo: [{ tipo: "techoCristal", pos: [0.6, 0, -0.6], sep: 0.9, columnas: [{ v: 1714, titulo: "BASE 2.000", en: "Pero hay un techo" }, { v: 2571, titulo: "BASE 3.000", en: "un techo" }, { v: 4286, titulo: "BASE 5.000", en: "en 2027" }] }] },
      html: `
        <div class="kicker">Pero hay un techo</div>
        <div class="cifra m relieve" data-en="la máxima es de" data-a="golpe3d">3.481 €</div>
        <div class="nota" data-en="la máxima es de" data-a="aparece">Pensión máxima en 2027, al mes en 14 pagas</div>` },
    // 7 · Azotea, junto al tendedero: la pregunta
    { en: "¿Tienes dudas", clase: "arriba", transicion: "zoom",
      animacion: { set: "azotea", camara: C.pregunta, actores: {
        luis: { pos: [-0.85, 0.45], giro: 18, pose: "piensa", cara: "neutra", acciones: [{ en: "Déjalas", pose: "senala", cara: "feliz" }] },
        amparo: { pos: [1.0, 0.2], giro: -18, pose: "reposo", cara: "contenta", acciones: [{ en: "Déjalas", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Tienes dudas" }] },
      html: `
        <div class="kicker" data-a="fijo">¿Tienes dudas con tu caso?</div>
        <div class="titular relieve" data-a="golpe3d">Déjalas en <span class="ambar">los comentarios</span></div>` },
    // 8 · Cierre en la pizzería: Luis, Gino y Pepe saludan
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "pizzeria", camara: C.final, ocultar: ["rotulo"], actores: {
        pepe: { pos: [-1.45, 0.0], giro: 14, pose: "saluda", cara: "feliz" },
        luis: { pos: [0.0, 0.45], giro: 0, pose: "pulgar", cara: "feliz", acciones: [{ en: "guárdatelo", pose: "celebra", cara: "feliz" }] },
        gino: { pos: [1.45, 0.0], giro: -14, pose: "saluda", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien trabaja</mark>", "LGSS, art. 209 y 210 · RDL 46/2026. Carrera completa (37 años en 2027), sin reducciones y cotizando siempre por la misma base. Importes brutos, 14 pagas.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Tu pensión según tu sueldo</div>
    <div class="titular relieve" data-a="fijo">2.000 € → <span class="verde">1.714 €</span></div>`,
};
