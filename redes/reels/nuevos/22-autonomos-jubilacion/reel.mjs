// 22 · Autónomos: a qué edad te jubilas y cuánto cobras
// Fuente: contenido/jubilacion/autonomos/articulo.md: misma edad que asalariados (67, o 65 con 38 años y 6 meses en 2027), estar al corriente de cuotas (invitación al pago de 30 días), pensión media de 1.062 € frente a 1.734 € del Régimen General (agosto de 2026).
// Muñecos 3D en el salón y la oficina hechos con código (Pau, 25/11). Voz: herramientas/reels/voz.mjs.
const GUARDAR = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
const CAM = {
  gancho: { desde: { pos: [-1.2, 2.9, 10.4], mira: [0, 2.85, 0] }, hasta: { pos: [-0.4, 2.8, 8.8], mira: [0, 2.8, 0] } },
  medio: { desde: { pos: [0, 2.9, 8.8], mira: [0, 3.05, 0] }, hasta: { pos: [0, 2.85, 7.9], mira: [0, 3.0, 0] } },
  medio2: { desde: { pos: [1.6, 2.9, 10.6], mira: [0, 2.95, 0] }, hasta: { pos: [1.0, 2.85, 9.6], mira: [0, 2.9, 0] } },
  oficina: { desde: { pos: [0.6, 3.9, 10.6], mira: [0.2, 2.35, -0.6] }, hasta: { pos: [0.5, 3.8, 9.7], mira: [0.2, 2.3, -0.6] } },
  general2: { desde: { pos: [0, 3.0, 12.6], mira: [0, 2.9, 0] }, hasta: { pos: [0, 2.9, 11.2], mira: [0, 2.85, 0] } },
  cierre: { desde: { pos: [0.2, 2.9, 12.0], mira: [0, 3.35, 0] }, hasta: { pos: [0.1, 2.9, 11.2], mira: [0, 3.3, 0] } },
};

export default {
  tema: "Autónomos",
  estilo: "dinamico",
  velo: "suave",
  musica: "https://cdn.orshot.com/library/music/04ccbe32-a3e1-4c80-aa68-879342c36b94.m4a",
  musicaBucle: { ini: 2.727, fin: 13.636 },
  volumenMusica: 0.12,
  guion: `¿Eres autónomo? Te jubilas a la misma edad que un asalariado: [[67|sesenta y siete]], o [[65|sesenta y cinco]] con [[38 años y medio|treinta y ocho años y medio]] cotizados.

Pero hay una condición más: estar al corriente de las cuotas. Si debes algo, tienes [[30 días|treinta días]] para pagarlo.

Y ojo con la pensión: la media de los autónomos es de [[1.062|mil sesenta y dos]] euros al mes, frente a [[1.734|mil setecientos treinta y cuatro]] en el régimen general.

Lo que cotices en los últimos años es lo que más cuenta.

Guárdatelo, o pásaselo a un autónomo.`,

  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "neutra", acciones: [{ en: "a la misma edad", pose: "senala", cara: "contenta" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Autónomo" }] },
      html: `
        <div class="kicker" data-a="fijo">Autónomos</div>
        <div class="titular relieve" data-a="fijo">Te jubilas a <span class="ambar">67 (o 65)</span></div>`,
    },
    { en: "Pero hay", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.medio2, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "preocupada" } } },
      html: `
        <div class="kicker">La condición</div>
        <div class="titular relieve" data-en="al corriente" data-a="golpe3d">Al corriente <span class="ambar">de las cuotas</span></div>
        <div class="sub" data-en="30 días" data-a="sube">si debes algo, 30 días para pagarlo</div>`,
    },
    { en: "Y ojo", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.general2, actores: { luis: { pos: [-0.85, 0.5], giro: 12, pose: "encoge", cara: "preocupada" }, rosa: { pos: [0.85, 0.5], giro: -12, pose: "piensa", cara: "neutra" } } },
      html: `
        <div class="kicker">Pensión media · agosto 2026</div>
        <div class="tarjeta">
          <div class="par" data-en="la media de los autónomos" data-a="sube"><span>Autónomos</span><b class="rojo">1.062 €</b></div>
          <div class="par" data-en="frente a" data-a="sube"><span>Régimen General</span><b>1.734 €</b></div>
        </div>`,
    },
    { en: "Lo que cotices", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.medio, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">El truco</div>
        <div class="titular relieve" data-en="Lo que cotices" data-a="golpe3d">Cuentan sobre todo <span class="verde">los últimos años</span></div>`,
    },
    { en: "Guárdatelo", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.cierre, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="cta">
          <div class="icono" data-a="latido">${GUARDAR}</div>
          <div class="titular m relieve" data-a="sube">Guárdatelo, o pásaselo a <span class="ambar">un autónomo</span></div>
          <div class="url" data-a="sube" data-dur="0.6">Requisitos y cálculo: jubilometro.com</div>
          <div class="aviso" data-a="aparece">Información general. Edades de 2027. Pensión media de jubilación de agosto de 2026 (Seguridad Social).</div>
        </div>`,
    },
  ],

  portada: `
    <div class="kicker" data-a="fijo">Autónomos</div>
    <div class="titular relieve" data-a="fijo">¿Cuándo te jubilas <span class="ambar">y cuánto cobras?</span></div>
    <div class="sub" data-a="fijo">1.062 € de media</div>`,
};
