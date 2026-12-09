// Las 5 cifras de años cotizados. Fuente: contenido/jubilacion/faltan-anos-cotizados/articulo.md
import { cta } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  musica: "https://cdn.orshot.com/library/music/59610ed8-671e-4654-8b95-bc066c1bf45a.m4a", musicaBucle: { ini: 2.4, fin: 14.4 }, volumenMusica: 0.1,
  tema: "Años cotizados", marcaAgua: "5",
  guion: `Cinco cifras de años cotizados deciden cuándo y cuánto cobras de jubilación. Apúntalas. La última es la que menos gente conoce.

15 años: es el mínimo para tener pensión. Y 2 de ellos tienen que estar dentro de los últimos 15.

33 años: te abren la jubilación anticipada involuntaria, si te despiden, y también la jubilación parcial.

35 años: puedes pedir la anticipada voluntaria, hasta 2 años antes de tu edad ordinaria.

37 años: cobras el 100 % de tu base reguladora.

Y 38 años y 6 meses: te jubilas a los 65, en vez de a los 67.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

¿En cuál estás tú? Mira tu vida laboral y guárdatelo.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Años cotizados</div>
        <div class="cifra azul" data-a="fijo">5 cifras</div>
        <div class="titular s relieve" data-a="fijo">que deciden tu jubilación</div>` },
    { en: "15 años", transicion: "latigo", html: `
        <div class="cifra m verde" data-a="golpe3d">15 años</div>
        <div class="titular s relieve" data-a="sube">Mínimo para tener pensión</div>
        <div class="nota" data-en="Y 2 de ellos" data-a="aparece">2 de ellos, dentro de los últimos 15.</div>` },
    { en: "33 años", transicion: "zoom", html: `
        <div class="cifra m ambar" data-a="golpe3d">33 años</div>
        <div class="titular s relieve" data-a="sube">Anticipada involuntaria y jubilación parcial</div>` },
    { en: "35 años", transicion: "giro", html: `
        <div class="cifra m ambar" data-a="golpe3d">35 años</div>
        <div class="titular s relieve" data-a="sube">Anticipada voluntaria, hasta 2 años antes</div>` },
    { en: "37 años", transicion: "sube", html: `
        <div class="cifra m verde" data-a="golpe3d">37 años</div>
        <div class="titular s relieve" data-a="sube">100 % de tu base reguladora</div>` },
    { en: "Y 38 años", transicion: "latigo", html: `
        <div class="cifra m azul" data-a="golpe3d">38,5 años</div>
        <div class="nota" data-a="aparece">38 años y 6 meses cotizados</div>
        <div class="titular s relieve" data-a="sube">Te jubilas a los 65, no a los 67</div>` },
    { en: "¿En cuál", transicion: "zoom", html: cta("¿En cuál estás? <mark>Mira tu vida laboral</mark>", "Umbrales de la LGSS aplicables desde 2027. Consulta tu informe de vida laboral en la Seguridad Social.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Años cotizados</div>
    <div class="cifra xl azul" data-a="fijo">15 · 33 · 35 · 37 · 38,5</div>`,
};
