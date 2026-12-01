// 21 · ¿Te faltan años cotizados? 4 salidas
// Fuente: contenido/jubilacion/faltan-anos-cotizados/articulo.md: seguir trabajando, convenio especial, prácticas y becas (hasta 5 años, plazo hasta el 31/12/2028) y revisar la vida laboral.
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
  tema: "Años cotizados",
  estilo: "dinamico",
  velo: "suave",
  musica: "https://cdn.orshot.com/library/music/04ccbe32-a3e1-4c80-aa68-879342c36b94.m4a",
  musicaBucle: { ini: 2.727, fin: 13.636 },
  volumenMusica: 0.12,
  guion: `¿Te faltan años cotizados para jubilarte? Hay [[4|cuatro]] salidas legales.

Una: seguir trabajando, aunque sea a tiempo parcial.

Dos: firmar un convenio especial y cotizar tú.

Tres: recuperar prácticas y becas antiguas, hasta [[5 años|cinco años]], con plazo hasta el [[31/12/2028|treinta y uno de diciembre de dos mil veintiocho]].

Cuatro: revisar tu vida laboral, por si faltan periodos.

Guárdatelo, o pásaselo a quien le falten años.`,

  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.gancho, actores: { luis: { pos: [0, 0.4], giro: 8, pose: "piensa", cara: "preocupada", acciones: [{ en: "Hay 4", pose: "senalaArriba", cara: "contenta" }] } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?", t: 0.3, hasta: 2.0 }] },
      html: `
        <div class="kicker" data-a="fijo">Años cotizados</div>
        <div class="titular relieve" data-a="fijo">¿Te faltan años? <span class="ambar">4 salidas</span></div>`,
    },
    { en: "Una", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { rosa: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } } },
      html: `
        <div class="kicker">Salidas 1 y 2</div>
        <div class="check" data-en="Una" data-a="giro3d"><div class="ok">1</div><div>Seguir trabajando, aunque sea a tiempo parcial</div></div>
        <div class="check" data-en="Dos" data-a="giro3d"><div class="ok">2</div><div>Convenio especial: cotizas tú</div></div>`,
    },
    { en: "Tres", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.medio2, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "sorpresa", acciones: [{ en: "con plazo", pose: "pulgar", cara: "contenta" }] } } },
      html: `
        <div class="kicker">Salida 3</div>
        <div class="cifra m ambar" data-en="hasta 5" data-a="pop">hasta 5 años</div>
        <div class="titular s" data-en="con plazo" data-a="sube">de prácticas y becas · plazo: 31/12/2028</div>`,
    },
    { en: "Cuatro", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.medio, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker">Salida 4</div>
        <div class="titular relieve" data-en="Cuatro" data-a="golpe3d">Revisa tu <span class="ambar">vida laboral</span></div>
        <div class="sub" data-en="por si faltan" data-a="sube">por si faltan periodos</div>`,
    },
    { en: "Guárdatelo", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.cierre, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="cta">
          <div class="icono" data-a="latido">${GUARDAR}</div>
          <div class="titular m relieve" data-a="sube">Guárdatelo, o pásaselo a <span class="ambar">quien le falten años</span></div>
          <div class="url" data-a="sube" data-dur="0.6">Las 4 vías: jubilometro.com</div>
          <div class="aviso" data-a="aparece">Información general. Umbrales: 15 años para tener pensión, 37 para el 100 % y 38 años y 6 meses para jubilarte a los 65 (desde 2027).</div>
        </div>`,
    },
  ],

  portada: `
    <div class="kicker" data-a="fijo">Años cotizados</div>
    <div class="titular relieve" data-a="fijo">¿Te faltan años? <span class="ambar">4 salidas</span></div>
    <div class="sub" data-a="fijo">Todas legales</div>`,
};
