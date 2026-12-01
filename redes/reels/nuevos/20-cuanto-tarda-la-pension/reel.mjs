// 20 · ¿Cuánto tarda en llegar la pensión?
// Fuente: contenido/jubilacion/cuanto-tarda-jubilacion/articulo.md: plazo legal de 90 días; media de 7,46 días en julio de 2026 (datos de la Seguridad Social publicados por la prensa); silencio negativo; atrasos desde la fecha de efectos.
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
  tema: "Pedir la jubilación",
  estilo: "dinamico",
  velo: "suave",
  musica: "https://cdn.orshot.com/library/music/04ccbe32-a3e1-4c80-aa68-879342c36b94.m4a",
  musicaBucle: { ini: 2.727, fin: 13.636 },
  volumenMusica: 0.12,
  guion: `¿Cuánto tarda en llegar tu pensión de jubilación? Menos de lo que crees.

La ley da a la Seguridad Social [[90|noventa]] días para resolver. Pero en julio de [[2026|dos mil veintiséis]] tardó de media unos [[7 días y medio|siete días y medio]].

Tarda más si trabajaste en otro país o si tu vida laboral tiene errores.

Y si se retrasa, no pierdes dinero: cobras los atrasos desde la fecha de efectos.

Guárdatelo, o pásaselo a quien esté a punto de pedirla.`,

  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "neutra", acciones: [{ en: "Menos de lo", pose: "pulgar", cara: "contenta" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Jubilación", marca: "✓ EN CURSO" }] },
      html: `
        <div class="kicker" data-a="fijo">Pedir la jubilación</div>
        <div class="titular relieve" data-a="fijo">¿Cuánto tarda <span class="ambar">tu pensión?</span></div>`,
    },
    { en: "La ley da", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.medio2, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "contenta", acciones: [{ en: "tardó de media", pose: "pulgar", cara: "feliz" }] } } },
      html: `
        <div class="kicker">Plazos</div>
        <div class="tarjeta" style="zoom:0.9">
          <div class="par" data-en="La ley da" data-a="sube"><span>Plazo legal</span><b>90 días</b></div>
          <div class="par" data-en="tardó de media" data-a="sube"><span>Media real (jul. 2026)</span><b class="verde">7,5 días</b></div>
        </div>`,
    },
    { en: "Tarda más", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.medio, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "preocupada" } } },
      html: `
        <div class="kicker">Tarda más si</div>
        <div class="check" data-en="otro país" data-a="giro3d"><div class="ok">!</div><div>Trabajaste en otro país</div></div>
        <div class="check" data-en="errores" data-a="giro3d"><div class="ok">!</div><div>Hay errores en tu vida laboral</div></div>`,
    },
    { en: "Y si se retrasa", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.general2, actores: { luis: { pos: [-0.85, 0.5], giro: 12, pose: "piensa", cara: "neutra", acciones: [{ en: "cobras los atrasos", pose: "celebra", cara: "feliz" }] }, rosa: { pos: [0.85, 0.5], giro: -12, pose: "pulgar", cara: "contenta" } }, atrezo: [{ tipo: "monedas", en: "cobras los atrasos", n: 28 }] },
      html: `
        <div class="kicker">Si se retrasa</div>
        <div class="titular relieve" data-en="cobras los atrasos" data-a="golpe3d">Cobras <span class="verde">los atrasos</span></div>`,
    },
    { en: "Guárdatelo", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.cierre, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="cta">
          <div class="icono" data-a="latido">${GUARDAR}</div>
          <div class="titular m relieve" data-a="sube">Guárdatelo, o pásaselo a <span class="ambar">quien esté a punto de pedirla</span></div>
          <div class="url" data-a="sube" data-dur="0.6">Paso a paso: jubilometro.com</div>
          <div class="aviso" data-a="aparece">Información general. Plazo de 90 días para resolver; si no hay respuesta, silencio negativo y puedes reclamar. Media de 7,46 días en julio de 2026.</div>
        </div>`,
    },
  ],

  portada: `
    <div class="kicker" data-a="fijo">Pedir la jubilación</div>
    <div class="titular relieve" data-a="fijo">¿Cuánto tarda <span class="ambar">tu pensión?</span></div>
    <div class="sub" data-a="fijo">Menos de lo que crees</div>`,
};
