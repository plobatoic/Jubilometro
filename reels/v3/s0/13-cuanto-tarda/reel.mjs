// Cuánto tarda la pensión. Fuente: contenido/jubilacion/cuanto-tarda-jubilacion/articulo.md
import { cta } from "../../comun.mjs";
export default {
  tema: "Cuánto tarda", marcaAgua: "90",
  guion: `¿Cuánto tarda la Seguridad Social en aprobar tu jubilación? Tiene un plazo máximo de 90 días.

Pero en la práctica tarda mucho menos. En octubre de 2026, la media fue de 8,9 días.

Si pasan los 90 días sin respuesta, tu solicitud se entiende denegada por silencio administrativo. Y entonces puedes reclamar.

Lo bueno: aunque la resolución se retrase, cobras los atrasos desde la fecha de efectos de tu pensión. No pierdes ni un euro.

Un consejo: pídela dentro de los 3 meses siguientes a dejar de trabajar. Así cobras desde el día siguiente a tu cese.

Guárdatelo para cuando la pidas.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">¿Cuánto tarda tu jubilación?</div>
        <div class="cifra azul" data-a="fijo">90 días</div>
        <div class="titular s" data-a="fijo">de plazo máximo</div>` },
    { en: "Pero en la práctica", html: `
        <div class="kicker">Media en octubre de 2026</div>
        <div class="cifra m verde" data-en="la media fue" data-a="cuenta" data-valor="8.9" data-dec="1" data-suf=" días">0 días</div>` },
    { en: "Si pasan", html: `
        <div class="tarjeta mala">
          <div class="etq">A los 90 días sin respuesta</div>
          <div class="titular s">Se entiende <mark>denegada</mark></div>
          <div class="nota" data-en="puedes reclamar" data-a="aparece">Y puedes reclamar.</div>
        </div>` },
    { en: "Lo bueno", html: `
        <div class="fila" data-a="sube"><div class="ico si">✓</div><div>Cobras los atrasos<small>desde la fecha de efectos</small></div></div>
        <div class="fila" data-en="No pierdes" data-a="sube"><div class="ico si">✓</div><div>No pierdes ni un euro</div></div>` },
    { en: "Un consejo", html: `
        <div class="kicker">Un consejo</div>
        <div class="cifra m ambar" data-a="pop">3 meses</div>
        <div class="titular s" data-a="sube">tras dejar de trabajar, para cobrar desde el día siguiente al cese</div>` },
    { en: "Guárdatelo", html: cta("Guárdalo <mark>para cuando la pidas</mark>", "Plazo de resolución: 90 días. Fecha de efectos: RD 453/2022. Media de octubre de 2026 según la Seguridad Social.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Tu jubilación tarda</div>
    <div class="cifra xl verde" data-a="fijo">8,9 días</div>
    <div class="titular" data-a="fijo">de media</div>`,
};
