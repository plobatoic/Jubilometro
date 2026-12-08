// Pagas extra de la pensión. Fuente: contenido/pension/pagas-extra/articulo.md
import { cta } from "../../comun.mjs";
export default {
  tema: "Paga extra", marcaAgua: "14",
  guion: `La pensión de jubilación se cobra en 14 pagas, no en 12. Dos de ellas son extra.

La primera llega con la nómina de junio. La segunda, con la de noviembre.

Cada paga extra es igual que una mensualidad de tu pensión.

Pero ojo si te jubilas a mitad de año: la primera extra la cobras en proporción a los meses que llevas jubilado.

Por ejemplo, si te jubilas en marzo, en junio cobras solo una parte de la paga extra.

Para hacer cuentas: suma las 14 pagas y divide entre 12. Así sabes lo que cobras de verdad cada mes. Y recuerda que las pagas extra también tributan en el IRPF, como el resto de la pensión.

Guárdatelo, y que no te pille por sorpresa.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Tu pensión se cobra en</div>
        <div class="cifra verde" data-a="fijo">14 pagas</div>
        <div class="titular s" data-a="fijo">no en 12</div>` },
    { en: "La primera", html: `
        <div class="kicker">Cuándo llegan</div>
        <div class="paso" data-a="sube"><div class="num">1</div><div class="tx">Junio<small>con la nómina del mes</small></div></div>
        <div class="paso" data-en="La segunda" data-a="sube"><div class="num">2</div><div class="tx">Noviembre<small>con la nómina del mes</small></div></div>` },
    { en: "Cada paga", html: `
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Paga extra</span><b>= 1 mensualidad</b></div>
        </div>` },
    { en: "Pero ojo", html: `
        <div class="tarjeta mala">
          <div class="etq">Ojo</div>
          <div class="titular s">Si te jubilas a mitad de año, la primera extra es <mark>proporcional</mark></div>
        </div>` },
    { en: "Por ejemplo", html: `
        <div class="kicker">Te jubilas en marzo</div>
        <div class="fila" data-a="sube"><div class="ico n">⚠</div><div>En junio, solo una parte de la extra<small>según los meses jubilado</small></div></div>` },
    { en: "Para hacer cuentas", html: `
        <div class="kicker">Para hacer cuentas</div>
        <div class="tarjeta">
          <div class="par" data-a="sube"><span>Pensión anual</span><b>14 pagas</b></div>
          <div class="par" data-en="divide entre 12" data-a="sube"><span>Al mes, de verdad</span><b>÷ 12</b></div>
        </div>
        <div class="nota" data-en="también tributan" data-a="aparece">Las extras también tributan en el IRPF.</div>` },
    { en: "Guárdatelo", html: cta("Guárdalo y que <mark>no te pille por sorpresa</mark>", "Pensiones contributivas: 14 pagas, extraordinarias en junio y noviembre (Seguridad Social).") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Paga extra de la pensión</div>
    <div class="cifra xl verde" data-a="fijo">Junio y noviembre</div>`,
};
