// Las 5 cifras de años cotizados. Fuente: contenido/jubilacion/faltan-anos-cotizados/articulo.md
import { cta } from "../../comun.mjs";
export default {
  tema: "Años cotizados", marcaAgua: "5",
  guion: `Hay cinco cifras de años cotizados que deciden tu jubilación. Apúntalas.

15 años: es el mínimo para tener pensión. Y 2 de ellos tienen que estar dentro de los últimos 15.

33 años: te abren la jubilación anticipada involuntaria, si te despiden, y también la jubilación parcial.

35 años: puedes pedir la anticipada voluntaria, hasta 2 años antes de tu edad ordinaria.

37 años: cobras el 100 % de tu base reguladora.

Y 38 años y 6 meses: te jubilas a los 65, en vez de a los 67.

¿En cuál estás tú? Mira tu vida laboral y guárdatelo.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Años cotizados</div>
        <div class="cifra azul" data-a="fijo">5 cifras</div>
        <div class="titular s" data-a="fijo">que deciden tu jubilación</div>` },
    { en: "15 años", html: `
        <div class="cifra m verde" data-a="pop">15 años</div>
        <div class="titular s" data-a="sube">Mínimo para tener pensión</div>
        <div class="nota" data-en="Y 2 de ellos" data-a="aparece">2 de ellos, dentro de los últimos 15.</div>` },
    { en: "33 años", html: `
        <div class="cifra m ambar" data-a="pop">33 años</div>
        <div class="titular s" data-a="sube">Anticipada involuntaria y jubilación parcial</div>` },
    { en: "35 años", html: `
        <div class="cifra m ambar" data-a="pop">35 años</div>
        <div class="titular s" data-a="sube">Anticipada voluntaria, hasta 2 años antes</div>` },
    { en: "37 años", html: `
        <div class="cifra m verde" data-a="pop">37 años</div>
        <div class="titular s" data-a="sube">100 % de tu base reguladora</div>` },
    { en: "Y 38 años", html: `
        <div class="cifra m azul" data-a="pop">38,5 años</div>
        <div class="nota" data-a="aparece">38 años y 6 meses cotizados</div>
        <div class="titular s" data-a="sube">Te jubilas a los 65, no a los 67</div>` },
    { en: "¿En cuál", html: cta("¿En cuál estás? <mark>Mira tu vida laboral</mark>", "Umbrales de la LGSS aplicables desde 2027. Consulta tu informe de vida laboral en la Seguridad Social.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Años cotizados</div>
    <div class="cifra xl azul" data-a="fijo">15 · 33 · 35 · 37 · 38,5</div>`,
};
