// Anticipada voluntaria vs involuntaria. Fuentes: contenido/jubilacion/anticipada-voluntaria y anticipada-involuntaria
import { cta } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  musica: "https://cdn.orshot.com/library/music/04ccbe32-a3e1-4c80-aa68-879342c36b94.m4a", musicaBucle: { ini: 2.727, fin: 13.636 }, volumenMusica: 0.1,
  tema: "Voluntaria o involuntaria", marcaAgua: "2",
  guion: `Jubilarte antes no es lo mismo si te vas tú que si te echan. Hay dos formas, y no se parecen en nada. Y una te deja irte dos años antes que la otra.

La voluntaria: la eliges tú. Necesitas 35 años cotizados y te puedes adelantar hasta 2 años.

La involuntaria: cuando te despiden por un ERE o un despido objetivo. Te bastan 33 años cotizados y puedes adelantarte hasta 4 años.

En las dos hay recorte en la pensión, según los meses que adelantes y los años cotizados.

En 2027, la involuntaria se puede pedir desde los 63 años, o desde los 61 si tienes 38 años y medio cotizados. Y en la voluntaria hay un requisito más: la pensión que te quede tiene que superar la pensión mínima.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Saber cuál es la tuya puede cambiar tu edad de jubilación. Guárdatelo.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Jubilarse antes de tiempo</div>
        <div class="cifra azul" data-a="fijo">2 formas</div>
        <div class="titular s relieve" data-a="fijo">y no se parecen en nada</div>` },
    { en: "La voluntaria", transicion: "latigo", html: `
        <div class="kicker">Voluntaria · la eliges tú</div>
        <div class="tarjeta">
          <div class="par" data-en="Necesitas 35" data-a="giro3d"><span>Años cotizados</span><b>35</b></div>
          <div class="par" data-en="hasta 2 años" data-a="sube"><span>Adelanto máximo</span><b>2 años</b></div>
        </div>` },
    { en: "La involuntaria", transicion: "zoom", html: `
        <div class="kicker">Involuntaria · ERE o despido objetivo</div>
        <div class="tarjeta">
          <div class="par" data-en="Te bastan 33" data-a="giro3d"><span>Años cotizados</span><b>33</b></div>
          <div class="par" data-en="hasta 4 años" data-a="sube"><span>Adelanto máximo</span><b>4 años</b></div>
        </div>` },
    { en: "En las dos", transicion: "giro", html: `
        <div class="tarjeta mala">
          <div class="etq">En las dos</div>
          <div class="titular s relieve">Hay <mark>recorte</mark> en la pensión</div>
          <div class="nota">Según los meses que adelantes y tus años cotizados.</div>
        </div>` },
    { en: "En 2027, la involuntaria", transicion: "sube", html: `
        <div class="kicker">Involuntaria en 2027</div>
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>Desde</span><b>63 años</b></div>
          <div class="par" data-en="o desde los 61" data-a="sube"><span>Con 38,5 años cotizados</span><b>61 años</b></div>
        </div>
        <div class="nota" data-en="Y en la voluntaria" data-a="aparece">Voluntaria: la pensión resultante debe superar la mínima.</div>` },
    { en: "Saber cuál", transicion: "latigo", html: cta("Saber cuál es la tuya <mark>cambia tu edad</mark>", "Arts. 207 y 208 LGSS. Adelanto contado sobre tu edad ordinaria de jubilación.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Jubilación anticipada</div>
    <div class="cifra xl azul" data-a="fijo">2 o 4 años</div>
    <div class="titular relieve" data-a="fijo">¿Cuál es la tuya?</div>`,
};
