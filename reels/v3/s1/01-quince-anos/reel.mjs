// 15 años cotizados: qué pensión te queda. Fuente: contenido/jubilacion/15-anos-cotizados/articulo.md
import { cta } from "../../comun.mjs";
export default {
  estilo: "dinamico", velo: "suave",
  musica: "https://cdn.orshot.com/library/music/59610ed8-671e-4654-8b95-bc066c1bf45a.m4a", musicaBucle: { ini: 2.4, fin: 14.4 }, volumenMusica: 0.1,
  tema: "15 años cotizados",
  marcaAgua: "15",
  guion: `Con solo 15 años cotizados ya cobras pensión. Pero cuidado: solo el 50 % de tu base reguladora. Y hay un requisito que pilla a mucha gente.

Es el mínimo para jubilarte. Y ojo: al menos 2 de esos 15 años tienen que estar dentro de los últimos 15 antes de jubilarte.

Con 15 años, la edad de jubilación en 2027 es de 67 años. No hay atajo.

Cada año que sumas a partir de ahí sube el porcentaje, hasta llegar al 100 % con 37 años cotizados.

Y si tu pensión sale muy baja, puede entrar el complemento a mínimos, según tus ingresos.

¿Tienes dudas con tu caso? Déjalas en los comentarios.

Guárdatelo, y compártelo con quien vaya justo de años.`,
  escenas: [
    { html: `
        <div class="kicker" data-a="fijo">Solo 15 años cotizados</div>
        <div class="cifra verde" data-a="fijo">50 %</div>
        <div class="titular s relieve" data-a="fijo">de tu base reguladora: eso cobras</div>` },
    { en: "Es el mínimo", transicion: "latigo", html: `
        <div class="kicker">Los dos requisitos</div>
        <div class="fila" data-a="giro3d"><div class="ico n">1</div><div>15 años cotizados<small>el mínimo para tener pensión</small></div></div>
        <div class="fila" data-en="al menos 2" data-a="sube"><div class="ico n">2</div><div>2 de ellos en los últimos 15<small>antes de jubilarte</small></div></div>` },
    { en: "Con 15 años, la edad", transicion: "zoom", html: `
        <div class="kicker">Tu edad de jubilación en 2027</div>
        <div class="cifra m azul" data-a="golpe3d">67 años</div>
        <div class="nota" data-en="No hay atajo" data-a="aparece">Con pocos años cotizados no se adelanta.</div>` },
    { en: "Cada año", transicion: "giro", html: `
        <div class="kicker">Cuántos años, cuánto cobras</div>
        <div class="tarjeta">
          <div class="par" data-a="giro3d"><span>15 años</span><b>50 %</b></div>
          <div class="par" data-en="sube el porcentaje" data-a="sube"><span>Cada año más</span><b>sube</b></div>
          <div class="par" data-en="hasta llegar" data-a="giro3d"><span>37 años</span><b>100 %</b></div>
        </div>` },
    { en: "Y si tu pensión", transicion: "sube", html: `
        <div class="tarjeta">
          <div class="etq">Red de seguridad</div>
          <div class="titular s relieve">Complemento a <mark>mínimos</mark></div>
          <div class="nota">Si la pensión sale muy baja y tus ingresos no superan el límite.</div>
        </div>` },
    { en: "Guárdatelo", transicion: "latigo", html: cta("Guárdalo y pásaselo a <mark>quien vaya justo de años</mark>", "Ley General de la Seguridad Social, arts. 205 y 210. Edad 2027 con menos de 38 años y 6 meses cotizados.") },
  ],
  portada: `
    <div class="kicker" data-a="fijo">Con 15 años cotizados</div>
    <div class="cifra xl verde" data-a="fijo">50 %</div>
    <div class="titular relieve" data-a="fijo">de tu base reguladora</div>`,
};
