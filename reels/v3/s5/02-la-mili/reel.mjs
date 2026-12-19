// La mili cuenta para la jubilación anticipada. Fuente: contenido/jubilacion/anticipada-voluntaria/articulo.md y anticipada-involuntaria
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
// Gancho con título de 3 líneas: cámara de oficina mirando más arriba para que la cifra no tape la cara de Luis.
const GANCHO = { desde: { pos: [0.6, 3.9, 10.6], mira: [0.2, 3.05, -0.6] }, hasta: { pos: [0.5, 3.8, 9.7], mira: [0.2, 3.0, -0.6] } };

export default {
  ...BASE("a"), volumenEfectos: 0.035, // 19-12-2026: el usuario pidió efectos más bajos
  tema: "La mili cuenta", marcaAgua: "1",
  guion: `¿Hiciste la mili? Ese año te puede dejar jubilarte dos años antes.

Para la anticipada voluntaria necesitas 35 años cotizados.

Y aquí viene lo bueno: la mili cuenta. Hasta un año.

Si tienes 34 años cotizados e hiciste la mili, llegas a los 35.

Y te puedes jubilar hasta dos años antes, con recorte.

Si te despiden, bastan 33 años, y la mili también suma.

Ojo: solo sirve para llegar a esos años. No sube la pensión.

¿Dónde hiciste tú la mili? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y guárdatelo.`,
  escenas: [
    { clase: "arriba",
      animacion: { set: "oficina", camara: GANCHO, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta", acciones: [{ en: "Ese año", pose: "senalaArriba", cara: "sorpresa" }] } }, atrezo: [{ tipo: "carpeta", pos: [0.8, 1.38, -0.95], giro: -8, texto: "Cartilla militar" }] },
      html: `
        <div class="kicker" data-a="fijo">¿Hiciste la mili?</div>
        <div class="titular relieve" data-a="fijo">Te puede <span class="verde">adelantar</span> la jubilación</div>
        <div class="cifra m ambar relieve" data-en="dos años antes" data-a="golpe3d">2 años antes</div>` },
    { en: "Para la anticipada", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senala", cara: "neutra" } } },
      html: `
        <div class="kicker">Anticipada voluntaria</div>
        <div class="cifra relieve" data-a="golpe3d">35 años</div>
        <div class="titular s relieve" data-a="sube">cotizados</div>` },
    { en: "Y aquí viene", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "celebra", cara: "feliz" } } },
      html: `
        <div class="kicker">Lo que casi nadie sabe</div>
        <div class="titular relieve" data-a="golpe3d">La mili <span class="verde">cuenta</span></div>
        <div class="nota" data-en="Hasta un año" data-a="aparece">Hasta 1 año.</div>` },
    { en: "Si tienes 34", clase: "arriba", transicion: "giro",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "movilEnsena", cara: "contenta" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Años cotizados</span><b>34</b></div>
          <div class="par" data-en="e hiciste la mili" data-a="giro3d"><span>La mili</span><b>+1</b></div>
          <div class="par" data-en="llegas a los 35" data-a="sube"><span>Total</span><b class="verde">35 ✓</b></div>
        </div>` },
    { en: "Y te puedes jubilar", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.abierta, actores: { luis: { pos: [-0.4, 0.5], giro: 28, pose: "brazosArriba", cara: "feliz" } } },
      html: `
        <div class="kicker">Te puedes jubilar</div>
        <div class="cifra m verde relieve" data-a="golpe3d">2 años antes</div>
        <div class="titular s relieve" data-en="con recorte" data-a="sube">con recorte en la pensión</div>` },
    { en: "Si te despiden", clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "preocupada" } } },
      html: `
        <div class="kicker">Si te despiden</div>
        <div class="cifra relieve" data-a="golpe3d">33 años</div>
        <div class="titular s relieve" data-en="la mili también suma" data-a="sube">y la mili <span class="verde">también suma</span></div>` },
    { en: "Ojo: solo sirve", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "senalaArriba", cara: "neutra" } } },
      html: `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">Ojo</div>
          <div class="titular s">Sirve para <mark>llegar a los años</mark></div>
          <div class="nota" data-en="No sube la pensión" data-a="aparece">No sube la pensión. También vale la prestación social sustitutoria.</div>
        </div>` },
    { en: "¿Dónde hiciste", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { luis: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, rosa: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } }, atrezo: [{ tipo: "bocadillo", quien: "luis", texto: "?" }] },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Dónde hiciste <span class="ambar">la mili?</span></div>` },
    { en: "Calcula tu caso", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Pásaselo a <mark>quien hizo la mili</mark>", "LGSS, arts. 207 y 208: servicio militar o prestación social sustitutoria, máximo 1 año, solo para acreditar los años.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">¿Hiciste la mili?</div>
    <div class="titular relieve" data-a="fijo">Te puede <span class="verde">adelantar</span> la jubilación</div>`,
};
