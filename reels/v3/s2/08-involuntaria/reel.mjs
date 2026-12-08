// Anticipada voluntaria vs involuntaria. Fuentes: contenido/jubilacion/anticipada-voluntaria y anticipada-involuntaria
import { cta } from "../../comun.mjs";
export default {
  tema: "Voluntaria o involuntaria", marcaAgua: "2",
  guion: `Hay dos formas de jubilarse antes de tiempo, y no se parecen en nada.

La voluntaria: la eliges tú. Necesitas 35 años cotizados y te puedes adelantar hasta 2 años.

La involuntaria: cuando te despiden por un ERE o un despido objetivo. Te bastan 33 años cotizados y puedes adelantarte hasta 4 años.

En las dos hay recorte en la pensión, según los meses que adelantes y los años cotizados.

Saber cuál es la tuya puede cambiar tu edad de jubilación. Guárdatelo.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Jubilarse antes de tiempo</div>
        <div class="cifra azul" data-a="fijo">2 formas</div>
        <div class="titular s" data-a="fijo">y no se parecen en nada</div>` },
    { en: "La voluntaria", html: `
        <div class="kicker">Voluntaria · la eliges tú</div>
        <div class="tarjeta">
          <div class="par" data-en="Necesitas 35" data-a="sube"><span>Años cotizados</span><b>35</b></div>
          <div class="par" data-en="hasta 2 años" data-a="sube"><span>Adelanto máximo</span><b>2 años</b></div>
        </div>` },
    { en: "La involuntaria", html: `
        <div class="kicker">Involuntaria · ERE o despido objetivo</div>
        <div class="tarjeta">
          <div class="par" data-en="Te bastan 33" data-a="sube"><span>Años cotizados</span><b>33</b></div>
          <div class="par" data-en="hasta 4 años" data-a="sube"><span>Adelanto máximo</span><b>4 años</b></div>
        </div>` },
    { en: "En las dos", html: `
        <div class="tarjeta mala">
          <div class="etq">En las dos</div>
          <div class="titular s">Hay <mark>recorte</mark> en la pensión</div>
          <div class="nota">Según los meses que adelantes y tus años cotizados.</div>
        </div>` },
    { en: "Saber cuál", html: cta("Saber cuál es la tuya <mark>cambia tu edad</mark>", "Arts. 207 y 208 LGSS. Adelanto contado sobre tu edad ordinaria de jubilación.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Jubilación anticipada</div>
    <div class="cifra xl azul" data-a="fijo">2 o 4 años</div>
    <div class="titular" data-a="fijo">¿Cuál es la tuya?</div>`,
};
