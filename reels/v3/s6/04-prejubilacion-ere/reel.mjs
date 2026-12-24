// Prejubilación: convenio especial en un despido colectivo con 55 años. Fuente: contenido/jubilacion/prejubilacion (ET art. 51.9, LGSS DA 13.ª)
import { cta, BASE, WEB } from "../../comun.mjs";
// 24-12-2026: todo nuevo. Nave de Metalúrgicas del Norte (cinta transportadora, carretilla y sirena), sala de juntas con
// Begoña de Recursos Humanos (panel colectivo/individual y gráfico de las bases de 6 meses) y barranco con el puente de
// tablones de los 55 a los 63 (azules los de la empresa hasta los 61, naranjas los tuyos). Antonio, operario de 56 años
// con casco y chaleco; Luis es su antiguo compañero; Pili, compañera. Encuadres: reels/v3/s6/04-prejubilacion-ere/encuadre.py.
import C from "./camaras.mjs";
export default {
  ...BASE("a"), volumenEfectos: 0.035, volumenMusica: 0.1,
  tema: "Prejubilación", marcaAgua: "63",
  guion: `Si te despiden en un [[ERE|ere]] con 55 años, la empresa tiene que seguir pagando tu cotización hasta los 63. Pero solo en un tipo de despido.

Tiene que ser un despido colectivo. En un despido individual, no.

La empresa paga un convenio especial con la Seguridad Social, con la media de tus bases de los últimos 6 meses.

Si el despido es por causas económicas, solo hasta los 61.

Desde ahí, lo pagas tú hasta jubilarte.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    // 1 · Fábrica: Antonio con la carta del ERE; Luis, que ya se jubiló, le explica
    { clase: "arriba",
      animacion: { set: "fabrica", camara: C.gancho, ocultar: ["rotulo"], actores: {
        antonio: { pos: [-0.9, 0.5], giro: 16, pose: "periodico", cara: "sorpresa", acciones: [{ en: "hasta los 63", cara: "contenta" }, { en: "Pero solo", pose: "piensa", cara: "neutra" }] },
        luis: { pos: [1.3, 0.2], giro: -20, pose: "piensa", cara: "neutra", acciones: [{ en: "tiene que seguir", pose: "pulgar", cara: "contenta" }, { en: "Pero solo", pose: "senalaArriba", cara: "seria" }] } },
        atrezo: [{ tipo: "documento", quien: "antonio", mano: "ambas", desplaza: [0, -0.3, 0.18], escala: 1.05, titulo: "ERE · CARTA DE DESPIDO", lineas: ["Antonio García", "Edad: 55 años", "Despido colectivo"], color: "#c24b43", hasta: { en: "Pero solo" } }] },
      html: `
        <div class="kicker" data-a="fijo">Despido en un ERE con 55 años</div>
        <div class="titular relieve" data-a="fijo">Cotizan por ti <span class="verde">hasta los 63</span></div>
        <div class="nota" data-en="Pero solo" data-a="aparece">Pero solo en un tipo de despido</div>` },
    // 2 · Sala de juntas: el panel colectivo (sí) / individual (no)
    { en: "Tiene que ser", clase: "arriba", transicion: "latigo",
      animacion: { set: "salaJuntas", camara: C.tipo, ocultar: ["pantalla"], actores: {
        begona: { pos: [1.95, 0.45], giro: -28, pose: "carpeta", cara: "seria", acciones: [{ en: "despido colectivo", pose: "pulgar", cara: "contenta" }, { en: "En un despido individual", pose: "piensa", cara: "seria" }] } },
        atrezo: [{ tipo: "panelVS", pos: [-0.7, 0, -0.8], escala: 0.85, si: { en: "despido colectivo" }, no: { en: "En un despido individual" } }] },
      html: `
        <div class="kicker">El requisito</div>
        <div class="titular relieve" data-en="despido colectivo" data-a="golpe3d">Solo en un <span class="verde">despido colectivo</span></div>` },
    // 3 · Sala de juntas: el convenio especial con la media de las bases de los últimos 6 meses
    { en: "La empresa paga", clase: "arriba", transicion: "giro",
      animacion: { set: "salaJuntas", camara: C.convenio, actores: {
        antonio: { pos: [-1.95, 0.5], giro: 28, pose: "piensa", cara: "neutra", acciones: [{ en: "La empresa paga", pose: "pulgar", cara: "contenta" }, { en: "últimos 6 meses", pose: "senala", cara: "feliz" }] } },
        atrezo: [{ tipo: "graficoBases", pos: [0.75, 0, -0.8], escala: 0.8, barras: { en: "con la media" }, media: { en: "últimos 6 meses" } }] },
      html: `
        <div class="kicker">Convenio especial con la Seguridad Social</div>
        <div class="titular s relieve" data-a="sube">Lo paga <span class="verde">la empresa</span></div>
        <div class="nota" data-en="con la media" data-a="aparece">Con la media de tus bases de los últimos 6 meses</div>` },
    // 4 · Barranco: la empresa pone los tablones de los 55 a los 61
    { en: "Si el despido es", clase: "arriba", transicion: "zoom",
      animacion: { set: "barranco", camara: C.economicas, actores: {
        antonio: { pos: [-2.45, 0.9], giro: 35, pose: "piensa", cara: "neutra", acciones: [{ en: "solo hasta los 61", pose: "senala", cara: "seria" }] } },
        atrezo: [{ tipo: "puenteTablones", pos: [0, 0, 0], empresa: { en: "causas económicas" } }] },
      html: `
        <div class="kicker">Si es por causas económicas</div>
        <div class="titular relieve" data-en="solo hasta los 61" data-a="golpe3d">La empresa, solo <span class="ambar">hasta los 61</span></div>` },
    // 5 · Barranco, al otro lado: los dos últimos tablones son tuyos
    { en: "Desde ahí", clase: "arriba", transicion: "latigo",
      animacion: { set: "barranco", camara: C.tu, actores: {
        luis: { pos: [2.45, 0.9], giro: -35, pose: "senalaArriba", cara: "seria", acciones: [{ en: "hasta jubilarte", pose: "pulgar", cara: "contenta" }] } },
        atrezo: [{ tipo: "puenteTablones", pos: [0, 0, 0], empresaYa: true, tu: { en: "lo pagas tú" } }] },
      html: `
        <div class="kicker">Desde los 61</div>
        <div class="titular relieve" data-en="lo pagas tú" data-a="golpe3d">Lo pagas <span class="ambar">tú</span></div>
        <div class="nota" data-en="hasta jubilarte" data-a="aparece">hasta jubilarte</div>` },
    // 6 · Fábrica, junto a las taquillas: la pregunta
    { en: "¿Tienes dudas", clase: "arriba", transicion: "zoom",
      animacion: { set: "fabrica", camara: C.pregunta, ocultar: ["rotulo"], actores: {
        luis: { pos: [-0.85, 0.45], giro: 18, pose: "piensa", cara: "neutra", acciones: [{ en: "Déjalas", pose: "senala", cara: "feliz" }] },
        pili: { pos: [1.0, 0.2], giro: -18, pose: "reposo", cara: "contenta", acciones: [{ en: "Déjalas", pose: "pulgar", cara: "feliz" }] } },
        atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", en: "¿Tienes dudas" }] },
      html: `
        <div class="kicker" data-a="fijo">¿Tienes dudas con tu caso?</div>
        <div class="titular relieve" data-a="golpe3d">Déjalas en <span class="ambar">los comentarios</span></div>` },
    // 7 · Cierre en la fábrica
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: { set: "fabrica", camara: C.final, ocultar: ["rotulo"], actores: {
        pili: { pos: [-1.45, 0.0], giro: 14, pose: "saluda", cara: "feliz" },
        antonio: { pos: [0.0, 0.45], giro: 0, pose: "pulgar", cara: "feliz", acciones: [{ en: "guárdatelo", pose: "celebra", cara: "feliz" }] },
        luis: { pos: [1.45, 0.0], giro: -14, pose: "saluda", cara: "feliz" } } },
      html: cta("Pásaselo a <mark>quien tenga 55 o más</mark>", "Estatuto de los Trabajadores, art. 51.9, y LGSS, DA 13.ª. Despido colectivo con 55 años o más en empresas no concursadas: la empresa paga el convenio especial hasta los 63 (61 si es por causas económicas).") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Despido a los 55</div>
    <div class="titular relieve" data-a="fijo">Cotizan por ti <span class="verde">hasta los 63</span></div>`,
};
