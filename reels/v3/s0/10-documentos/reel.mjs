// Documentos para pedir la jubilación. Fuente: contenido/jubilacion/documentos-jubilacion/articulo.md
import { cta } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  musica: "https://cdn.orshot.com/library/music/26e7ebf8-2abd-406c-9eb4-bd33a4ae8d8e.m4a", musicaBucle: { ini: 2.069, fin: 14.483 }, volumenMusica: 0.1,
  tema: "Papeles para jubilarte", marcaAgua: "3",
  guion: `Pedir la jubilación es más fácil de lo que crees: en la mayoría de los casos te bastan tres cosas.

Tu documento de identidad, tu cuenta bancaria y la solicitud. La Seguridad Social ya tiene tus cotizaciones.

Pero según tu caso, te pedirán algo más.

Si tienes cónyuge, el libro de familia o el certificado de matrimonio.

Si te jubilas anticipadamente por despido, la carta de despido y el justificante de la indemnización.

Y si has trabajado en otro país, los documentos de esos periodos.

Guárdatelo y ve preparando los papeles.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Para pedir la jubilación</div>
        <div class="cifra azul" data-a="fijo">3 cosas</div>
        <div class="titular s relieve" data-a="fijo">te bastan en la mayoría de casos</div>` },
    { en: "Tu documento", transicion: "latigo", html: `
        <div class="fila" data-a="giro3d"><div class="ico n">1</div><div>Documento de identidad</div></div>
        <div class="fila" data-en="tu cuenta" data-a="sube"><div class="ico n">2</div><div>Cuenta bancaria</div></div>
        <div class="fila" data-en="y la solicitud" data-a="giro3d"><div class="ico n">3</div><div>La solicitud</div></div>
        <div class="nota" data-en="ya tiene tus" data-a="aparece">Tus cotizaciones ya las tiene la Seguridad Social.</div>` },
    { en: "Pero según", transicion: "zoom", html: `
        <div class="kicker">Según tu caso, además</div>
        <div class="titular s relieve">te pedirán <mark>algo más</mark></div>` },
    { en: "Si tienes cónyuge", transicion: "giro", html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Con cónyuge</span><b>Libro de familia</b></div>
          <div class="par" data-en="por despido" data-a="giro3d"><span>Anticipada por despido</span><b>Carta + indemnización</b></div>
          <div class="par" data-en="en otro país" data-a="sube"><span>Trabajo en otro país</span><b>Esos periodos</b></div>
        </div>` },
    { en: "Guárdatelo", transicion: "sube", html: cta("Guárdalo y ve <mark>preparando los papeles</mark>", "Documentación habitual de la solicitud de jubilación de la Seguridad Social.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Papeles para jubilarte</div>
    <div class="cifra xl azul" data-a="fijo">3 cosas</div>`,
};
