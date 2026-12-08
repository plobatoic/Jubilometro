// Edad de jubilación en 2027. Fuente: contenido/jubilacion/edad-jubilacion/articulo.md
import { cta } from "../../comun.mjs";
export default {
  tema: "Edad 2027", marcaAgua: "2027",
  guion: `En 2027 la edad de jubilación llega a su final: 67 años. Pero no para todos.

Si tienes 38 años y 6 meses cotizados o más, te jubilas a los 65, con el 100 % de pensión.

Si tienes menos, tu edad ordinaria es 67.

Y para cobrar el 100 % de la base reguladora necesitas 37 años cotizados.

Dos cifras que conviene tener a mano: 38 y medio para jubilarte a los 65, y 37 para la pensión completa.

Guárdatelo para cuando te toque.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Jubilación en 2027</div>
        <div class="cifra azul" data-a="fijo">67 años</div>
        <div class="titular s" data-a="fijo">…pero no para todos</div>` },
    { en: "Si tienes 38", html: `
        <div class="kicker">Con 38 años y 6 meses cotizados</div>
        <div class="cifra m verde" data-a="pop">65 años</div>
        <div class="fila" data-en="con el 100" data-a="sube"><div class="ico si">✓</div><div>Sin recorte<small>pensión completa</small></div></div>` },
    { en: "Si tienes menos", html: `
        <div class="kicker">Con menos años cotizados</div>
        <div class="cifra m ambar" data-a="pop">67 años</div>` },
    { en: "Y para cobrar", html: `
        <div class="kicker">Para el 100 % de la base</div>
        <div class="cifra m azul" data-en="37 años" data-a="cuenta" data-valor="37" data-suf=" años">0 años</div>
        <div class="titular s" data-a="sube">cotizados</div>` },
    { en: "Dos cifras", html: `
        <div class="tarjeta">
          <div class="etq">Para tenerlo a mano</div>
          <div class="par" data-en="38 y medio" data-a="sube"><span>Jubilarte a los 65</span><b>38,5 años</b></div>
          <div class="par" data-en="y 37" data-a="sube"><span>Pensión completa</span><b>37 años</b></div>
        </div>` },
    { en: "Guárdatelo", html: cta("Guárdalo <mark>para cuando te toque</mark>", "Disposición transitoria 7.ª LGSS (Ley 27/2011). Valores para 2027, fin del periodo transitorio.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Jubilación en 2027</div>
    <div class="cifra xl azul" data-a="fijo">65 o 67</div>
    <div class="titular" data-a="fijo">Depende de esta cifra</div>`,
};
