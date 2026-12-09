// Jubilación demorada. Fuente: contenido/jubilacion/jubilacion-demorada/articulo.md
import { cta, CAM, BASE, WEB, FINAL } from "../../comun.mjs";
export default {
  ...BASE("b"),
  tema: "Jubilación demorada", marcaAgua: "+4%",
  guion: `Luis podía jubilarse ya, pero siguió trabajando. Y eso le sube la pensión para siempre. Además, puede cobrar el premio de golpe.

Por cada año completo que retrasa la jubilación, gana un 4 % más de pensión. Para siempre.

O, si lo prefiere, puede cobrar ese premio de golpe: un pago único que va de unos 4.800 a 13.500 euros por año, según su pensión.

Y desde 2022, también cuenta cada semestre: un 2 % más por cada seis meses.

Y puedes elegir: el 4 % más para siempre, el pago único, o una combinación de los dos. Eso sí, tienes que haber cumplido tu edad ordinaria y tener al menos 15 años cotizados.

¿Tú seguirías trabajando? Dímelo en los comentarios.

Si te gusta tu trabajo, seguir puede salir a cuenta. Calcula tu caso en ${WEB}. Y guárdatelo.`,
  escenas: [
    { clase: "arriba", transicion: "zoom",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "carpeta", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Luis podría jubilarse ya</div>
        <div class="titular relieve" data-a="fijo">Pero sigue trabajando</div>
        <div class="sub" data-en="Y eso le sube" data-a="sube">…y le sube la pensión 👇</div>` },
    { en: "Por cada año", clase: "arriba", transicion: "latigo",
      animacion: { set: "oficina", camara: CAM.oficina, actores: { luis: { pos: [-0.55, 0.15], giro: 22, pose: "senalaArriba", cara: "feliz" } } },
      html: `
        <div class="kicker">Por cada año que retrasa</div>
        <div class="cifra m verde" data-a="cuenta" data-valor="4" data-pre="+" data-suf=" %">0 %</div>
        <div class="titular s" data-en="Para siempre" data-a="sube">de pensión, para siempre</div>` },
    { en: "O, si lo prefiere", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "reposo", cara: "contenta", acciones: [{ en: "de golpe", pose: "celebra", cara: "feliz" }] } }, atrezo: [{ tipo: "monedas", en: "de golpe", n: 40 }] },
      html: `
        <div class="kicker">O de golpe</div>
        <div class="tarjeta">
          <div class="par" data-en="un pago único" data-a="sube"><span>Pago único por año</span><b>4.800 – 13.500 €</b></div>
        </div>
        <div class="nota" data-en="según su pensión" data-a="aparece">Según la cuantía de la pensión.</div>` },
    { en: "Y desde 2022", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.cerca, actores: { luis: { pos: [0, 0.4], giro: 0, pose: "pulgar", cara: "feliz" } } },
      html: `
        <div class="kicker">También por semestres</div>
        <div class="cifra m azul" data-a="pop">+2 %</div>
        <div class="titular s" data-a="sube">por cada 6 meses</div>` },
    { en: "Y puedes elegir", clase: "arriba", transicion: "zoom",
      animacion: { set: "salon", camara: CAM.lado, actores: { luis: { pos: [0.2, 0.5], giro: -10, pose: "piensa", cara: "contenta" } } },
      html: `
        <div class="kicker">Tú eliges</div>
        <div class="fila" data-a="sube"><div class="ico n">1</div><div>+4 % para siempre</div></div>
        <div class="fila" data-en="el pago único" data-a="sube"><div class="ico n">2</div><div>Pago único</div></div>
        <div class="fila" data-en="una combinación" data-a="sube"><div class="ico n">3</div><div>Una mezcla de los dos</div></div>
        <div class="nota" data-en="Eso sí" data-a="aparece">Requisito: edad ordinaria cumplida y 15 años cotizados.</div>` },
    { en: "¿Tú seguirías", clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { rosa: { pos: [-0.75, 0.6], giro: 8, pose: "piensa", cara: "contenta" }, luis: { pos: [0.95, 0.3], giro: -10, pose: "senala", cara: "contenta" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">¿Tú seguirías trabajando?</div>` },
    { en: "Si te gusta", clase: "arriba", transicion: "sube",
      animacion: FINAL(),
      html: cta("Seguir trabajando <mark>puede salir a cuenta</mark>", "Art. 210.2 LGSS (Ley 21/2021). Requiere la edad ordinaria y los años mínimos cotizados.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Retrasar la jubilación</div>
    <div class="cifra xl verde" data-a="fijo">+4 %</div>
    <div class="titular" data-a="fijo">por cada año</div>`,
};
