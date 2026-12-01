// 23 · Jubilación por discapacidad: antes y sin recorte
// Fuente: contenido/jubilacion/anticipada-discapacidad/articulo.md: RD 1539/2003 (65 % o más, coeficiente 0,25, mínimo 52 años; ejemplo de Luis, 70 %, 20 años → 62) y vía del 45 % por enfermedades de la lista (56 años; desde el 31/07/2026, 11 patologías nuevas, entre ellas el párkinson).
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
  tema: "Jubilación anticipada",
  estilo: "dinamico",
  velo: "suave",
  musica: "https://cdn.orshot.com/library/music/04ccbe32-a3e1-4c80-aa68-879342c36b94.m4a",
  musicaBucle: { ini: 2.727, fin: 13.636 },
  volumenMusica: 0.12,
  guion: `¿Tienes una discapacidad? Puedes jubilarte antes y sin recorte en la pensión.

Con un [[65 %|sesenta y cinco por ciento]] o más, tu edad baja según los años trabajados con ella, hasta los [[52|cincuenta y dos]].

Pongamos que Luis tiene un [[70 %|setenta por ciento]] y ha trabajado [[20 años|veinte años]] así: se jubila [[5 años|cinco años]] antes, a los [[62|sesenta y dos]].

Y con un [[45 %|cuarenta y cinco por ciento]] por ciertas enfermedades, como el párkinson, a los [[56|cincuenta y seis]].

Guárdatelo, o pásaselo a quien le pueda servir.`,

  escenas: [
    { clase: "arriba",
      animacion: { set: "salon", camara: CAM.gancho, actores: { rosa: { pos: [0, 0.4], giro: 8, pose: "piensa", cara: "neutra", acciones: [{ en: "sin recorte", pose: "pulgar", cara: "feliz" }] } } },
      html: `
        <div class="kicker" data-a="fijo">Discapacidad</div>
        <div class="titular relieve" data-a="fijo">Jubílate antes <span class="verde">sin recorte</span></div>`,
    },
    { en: "Con un 65", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.medio2, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker">Con un 65 % o más</div>
        <div class="titular relieve" data-en="tu edad baja" data-a="golpe3d">Tu edad <span class="ambar">baja</span></div>
        <div class="sub" data-en="hasta los 52" data-a="sube">según los años trabajados con ella, hasta los 52</div>`,
    },
    { en: "Pongamos que Luis", clase: "arriba", transicion: "giro",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "neutra", acciones: [{ en: "se jubila", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Luis", marca: "✓ 62 AÑOS" }] },
      html: `
        <div class="kicker">Ejemplo · Luis</div>
        <div class="tarjeta" style="zoom:0.9">
          <div class="par" data-en="tiene un 70" data-a="sube"><span>Discapacidad</span><b>70 %</b></div>
          <div class="par" data-en="ha trabajado" data-a="sube"><span>Años trabajados así</span><b>20</b></div>
          <div class="par" data-en="se jubila" data-a="sube"><span>Se jubila a los</span><b class="verde">62</b></div>
        </div>`,
    },
    { en: "Y con un 45", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.medio, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "contenta" } } },
      html: `
        <div class="kicker">Con un 45 % por ciertas enfermedades</div>
        <div class="gigante relieve ambar" data-a="golpe3d" style="font-size:170px">56 años</div>
        <div class="sub" data-en="como el párkinson" data-a="sube">párkinson y otras de la lista oficial</div>`,
    },
    { en: "Guárdatelo", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.cierre, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="cta">
          <div class="icono" data-a="latido">${GUARDAR}</div>
          <div class="titular m relieve" data-a="sube">Guárdatelo, o pásaselo a <span class="ambar">quien le pueda servir</span></div>
          <div class="url" data-a="sube" data-dur="0.6">Lista y requisitos: jubilometro.com</div>
          <div class="aviso" data-a="aparece">Información general (RD 1539/2003 y RD 1851/2009). Mínimo de 52 años. Los años adelantados no cuentan para los 15 mínimos. Lista ampliada el 31/07/2026.</div>
        </div>`,
    },
  ],

  portada: `
    <div class="kicker" data-a="fijo">Discapacidad</div>
    <div class="titular relieve" data-a="fijo">Jubílate antes <span class="verde">sin recorte</span></div>
    <div class="sub" data-a="fijo">Desde los 52 o los 56</div>`,
};
