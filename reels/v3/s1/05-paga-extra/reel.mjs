// Pagas extra de la pensión. Fuente: contenido/pension/pagas-extra/articulo.md
import { cta } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  musica: "https://cdn.orshot.com/library/music/26e7ebf8-2abd-406c-9eb4-bd33a4ae8d8e.m4a", musicaBucle: { ini: 2.069, fin: 14.483 }, volumenMusica: 0.1,
  tema: "Paga extra", marcaAgua: "14",
  guion: `Tu pensión no se cobra en 12 pagas, sino en 14. Y hay dos meses en los que cobras el doble. Y no todo el mundo sabe cuándo llegan.

La primera llega con la nómina de junio. La segunda, con la de noviembre.

Cada paga extra es igual que una mensualidad de tu pensión.

Pero ojo si te jubilas a mitad de año: la primera extra la cobras en proporción a los meses que llevas jubilado.

Por ejemplo, si te jubilas en marzo, en junio cobras solo una parte de la paga extra.

Para hacer cuentas: suma las 14 pagas y divide entre 12. Así sabes lo que cobras de verdad cada mes. Y recuerda que las pagas extra también tributan en el IRPF, como el resto de la pensión.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Guárdatelo, y que no te pille por sorpresa.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Tu pensión se cobra en</div>
        <div class="cifra verde" data-a="fijo">14 pagas</div>
        <div class="titular s relieve" data-a="fijo">no en 12</div>` },
    { en: "La primera", transicion: "latigo", html: `
        <div class="kicker">Cuándo llegan</div>
        <div class="paso" data-a="sube"><div class="num">1</div><div class="tx">Junio<small>con la nómina del mes</small></div></div>
        <div class="paso" data-en="La segunda" data-a="sube"><div class="num">2</div><div class="tx">Noviembre<small>con la nómina del mes</small></div></div>` },
    { en: "Cada paga", transicion: "zoom", html: `
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>Paga extra</span><b>= 1 mensualidad</b></div>
        </div>` },
    { en: "Pero ojo", transicion: "giro", html: `
        <div class="tarjeta mala">
          <div class="etq">Ojo</div>
          <div class="titular s relieve">Si te jubilas a mitad de año, la primera extra es <mark>proporcional</mark></div>
        </div>` },
    { en: "Por ejemplo", transicion: "sube", html: `
        <div class="kicker">Te jubilas en marzo</div>
        <div class="fila" data-a="sube"><div class="ico n">⚠</div><div>En junio, solo una parte de la extra<small>según los meses jubilado</small></div></div>` },
    { en: "Para hacer cuentas", transicion: "latigo", html: `
        <div class="kicker">Para hacer cuentas</div>
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>Pensión anual</span><b>14 pagas</b></div>
          <div class="par" data-en="divide entre 12" data-a="sube"><span>Al mes, de verdad</span><b>÷ 12</b></div>
        </div>
        <div class="nota" data-en="también tributan" data-a="aparece">Las extras también tributan en el IRPF.</div>` },
    { en: "Guárdatelo", transicion: "zoom", html: cta("Guárdalo y que <mark>no te pille por sorpresa</mark>", "Pensiones contributivas: 14 pagas, extraordinarias en junio y noviembre (Seguridad Social).") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Paga extra de la pensión</div>
    <div class="cifra xl verde" data-a="fijo">Junio y noviembre</div>`,
};
