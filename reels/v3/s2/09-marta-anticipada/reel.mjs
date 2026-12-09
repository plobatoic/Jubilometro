// Marta se jubila 2 años antes. Fuente: contenido/jubilacion/anticipada-voluntaria/articulo.md (ejemplo de Marta)
import { cta, CAM } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  tema: "Anticipada: el caso de Marta", marcaAgua: "21%",
  guion: `Marta quiere jubilarse 2 años antes. Tiene 35 años cotizados, justo el mínimo. Pero el recorte la acompañará toda la vida.

Su pensión a la edad ordinaria serían 1.500 euros al mes.

Pero al adelantarse 2 años con menos de 38 años y medio cotizados, el recorte es el máximo: un 21 %.

Se queda en 1.185 euros al mes. Para siempre.

El recorte depende de dos cosas: los meses que adelantas y los años que llevas cotizados. Cuantos más años cotizados, menor es el recorte.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Si esperase solo 9 meses más, el recorte bajaría bastante. Haz números antes de firmar, y guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "neutra" } }, atrezo: [{ tipo: "bocadillo", quien: "rosa", texto: "?", t: 0.3, hasta: 2.4 }] },
      html: `
        <div class="kicker" data-a="fijo">Marta, 35 años cotizados</div>
        <div class="titular relieve" data-a="fijo">Quiere jubilarse 2 años antes</div>` },
    { en: "Su pensión", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "movilEnsena", cara: "contenta" } } },
      html: `
        <div class="kicker">A la edad ordinaria</div>
        <div class="cifra m verde" data-a="cuenta" data-valor="1500" data-suf=" €">0 €</div>
        <div class="titular s" data-a="sube">al mes</div>` },
    { en: "Pero al adelantarse", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "encoge", cara: "preocupada" } } },
      html: `
        <div class="kicker">Recorte máximo</div>
        <div class="cifra m rojo" data-en="un 21" data-a="cuenta" data-valor="21" data-pre="−" data-suf=" %">0 %</div>` },
    { en: "Se queda en", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.abierta, actores: { rosa: { pos: [-0.4, 0.5], giro: 28, pose: "reposo", cara: "preocupada" } } },
      html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Sin adelantar</span><b>1.500 €</b></div>
          <div class="par" data-a="sube"><span>2 años antes</span><b>1.185 €</b></div>
        </div>
        <div class="nota" data-en="Para siempre" data-a="aparece">Para toda la jubilación.</div>` },
    { en: "El recorte depende", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.cerca, actores: { rosa: { pos: [0, 0.4], giro: 0, pose: "piensa", cara: "neutra" } } },
      html: `
        <div class="kicker">El recorte depende de</div>
        <div class="fila" data-a="sube"><div class="ico n">1</div><div>Los meses que adelantas</div></div>
        <div class="fila" data-en="y los años" data-a="sube"><div class="ico n">2</div><div>Los años cotizados<small>más años, menos recorte</small></div></div>` },
    { en: "Si esperase", clase: "arriba", transicion: "latigo",
      animacion: { set: "salon", camara: CAM.lado, actores: { rosa: { pos: [0.2, 0.5], giro: -10, pose: "senalaArriba", cara: "sorpresa" } }, atrezo: [{ tipo: "calendarioPared", pos: [1.55, 2.25, -3.08], de: ["ADELANTO", "24", "#c24b43"], a: ["ADELANTO", "15", "#1f9d6b"], en: "9 meses" }] },
      html: `
        <div class="kicker">Esperando solo</div>
        <div class="cifra m azul" data-a="pop">9 meses</div>
        <div class="titular s" data-a="sube">el recorte baja bastante</div>` },
    { en: "Haz números", clase: "arriba", transicion: "sube",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "saluda", cara: "feliz" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "pulgar", cara: "feliz" } } },
      html: cta("Haz números <mark>antes de firmar</mark>", "Coeficientes reductores, art. 208 LGSS. Ejemplo ilustrativo con 35 años cotizados.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Jubilarse 2 años antes</div>
    <div class="cifra xl rojo" data-a="fijo">−21 %</div>
    <div class="titular" data-a="fijo">El caso de Marta</div>`,
};
