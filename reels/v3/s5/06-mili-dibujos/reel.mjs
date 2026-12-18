// Formato «dibujos retro» (Érase una vez… tu pensión), capítulo 2: la mili cuenta para la anticipada.
// Fuente: LGSS arts. 207.1 y 208.1 (el servicio militar obligatorio o la prestación social sustitutoria
// se computan, con el límite de un año, a los exclusivos efectos de acreditar el periodo mínimo de cotización).
import { WEB } from "../../comun.mjs";

const FUENTE = `<div class="fuente" data-a="aparece">Fuente: Ley General de la Seguridad Social, arts. 207 y 208 (BOE)</div>`;
const pj = (tipo, estilo, pose, cara, pasos = [], extra = "", a = "") =>
  `<div class="personaje" data-tipo="${tipo}" data-extra="${extra}" data-pose="${pose}" data-cara="${cara}" ${a} style="${estilo}">${pasos.map(([en, p, c]) => `<i data-en="${en}"${p ? ` data-pose="${p}"` : ""}${c ? ` data-cara="${c}"` : ""}></i>`).join("")}</div>`;
const RAYOS = `<div class="rayos"></div><div class="halo"></div>`;
const GUARDAR = `<svg viewBox="0 0 24 24" width="62" height="62" style="vertical-align:-10px;margin-right:14px" fill="#c8402e" stroke="#3b2618" stroke-width="2.2" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
const ESTRELLAS = [[90, 260, 40], [300, 380, 28], [560, 250, 34], [700, 420, 24], [980, 560, 30], [60, 620, 26], [470, 470, 22], [930, 220, 26]]
  .map(([x, y, s]) => `<div class="estrella" style="left:${x}px;top:${y}px;font-size:${s}px">★</div>`).join("");
const tele = (estilo, contenido, extra = "") => `
  <div class="tv" style="${estilo}" ${extra}>
    <div class="antena a"></div><div class="antena b"></div><div class="pata a"></div><div class="pata b"></div>
    <div class="caja"></div><div class="marco"></div>
    <div class="pantalla"><div class="contenido" style="position:absolute;inset:0">${contenido}</div><div class="estatica"></div><div class="brillo"></div></div>
    <div class="panel"><div class="boton"></div><div class="boton"></div><div class="rejilla"></div></div>
    <div class="placa">TELE-JUBILO</div>
  </div>`;
const titulo = (estilo) => `
  <div class="titulo" style="${estilo}">
    <div class="disco"></div>
    <div class="erase lobster">Érase una vez…</div>
    <div class="cinta">TU PENSIÓN</div>
    <div class="cap">Capítulo 2 · La mili</div>
  </div>`;
const fotoMili = (estilo, pie, a = "") => `
  <div class="foto" style="${estilo}" ${a}>
    <div class="img fondo-cuartel">
      <div class="personaje" data-tipo="soldado" data-pose="militar" data-cara="feliz" data-semilla="5" style="left:50%;margin-left:-160px;top:14px;width:320px;height:661px"></div>
    </div>
    <div class="pie">${pie}</div>
  </div>`;

export default {
  plantilla: "retro", estilo: "dinamico", alineacion: "whisper",
  musica: "https://cdn.orshot.com/library/music/26e7ebf8-2abd-406c-9eb4-bd33a4ae8d8e.m4a", musicaBucle: { ini: 2.069, fin: 14.483 },
  volumenMusica: 0.08, volumenEfectos: 0.1,
  tema: "La mili", marcaAgua: "",
  guion: `Érase una vez un hombre que hizo la mili. Y gracias a ella, se jubiló dos años antes.

Para la jubilación anticipada voluntaria hacen falta 35 años cotizados. Él tenía 34.

Pero la mili, o la prestación social, cuenta. Hasta un año.

Con ella llegó a los 35. Y se jubiló dos años antes, con recorte.

Si te despiden por causas económicas, bastan 33 años. Y la mili también suma.

Ojo: solo sirve para llegar a esos años. No sube la pensión.

¿Dónde hiciste tú la mili? Cuéntamelo en comentarios.

Calcula tu caso en ${WEB}.

Y ahora, antes de ir a la cama, guárdatelo.`,
  escenas: [
    // 1 · Gancho: la tele del salón se enciende con el cartel y la cámara entra en la pantalla
    { clase: "fondo-salon",
      html: `
        <div class="camara" style="inset:0" data-a="zoomtv" data-en="hombre" data-dur="0.6" data-fx="464" data-fy="916" data-z="3.4">
          <div style="position:absolute;left:30px;top:1180px;width:420px;height:110px;border-radius:50%;background:#2f8f7f;border:8px solid #3b2618"></div>
          <div style="position:absolute;left:900px;top:930px;width:120px;height:160px;background:#c8402e;border:8px solid #3b2618;border-radius:10px 10px 30px 30px"></div>
          <div style="position:absolute;left:925px;top:800px;width:70px;height:150px;background:#4f8a3a;border:7px solid #3b2618;border-radius:40px 40px 10px 10px"></div>
          ${tele("left:160px;top:690px;transform:scale(0.9);transform-origin:50% 0", `
            <div style="position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 55%, #f0a136 0 7.5deg, #f8c766 7.5deg 15deg)"></div>
            ${titulo("left:50%;top:52%;transform:translate(-50%,-50%) scale(0.44)")}
            <i data-a="tele" data-t="0.05"></i>`)}
          <div class="gancho" data-a="fijo">
            <div class="l1">¿Hiciste la mili?</div>
            <div class="l2">Puede jubilarte<br>2 años antes</div>
          </div>
        </div>` },
    // 2 · Cartel «Érase una vez… tu pensión» y la foto de la mili
    { en: "la mili", clase: "fondo-rayos", transicion: "iris",
      html: `${RAYOS}
        ${titulo("left:160px;top:200px;transform:scale(0.82);transform-origin:50% 0")}
        ${fotoMili("left:330px;top:800px;width:420px;height:480px", "Recuerdo de la mili", 'data-a="cae" data-en="Y gracias" data-dur="0.8" data-base="rotate(-4deg)"')}` },
    // 3 · Se jubiló dos años antes
    { en: "se jubiló", clase: "fondo-papel", transicion: "iris",
      html: `${RAYOS}
        <div class="rotulo" style="left:60px;right:60px;top:250px;text-align:center;font-size:100px;line-height:1.05" data-a="pop" data-en="se jubiló">¡Se jubiló</div>
        <div class="cifra" style="left:20px;right:20px;top:370px;text-align:center;font-size:116px;color:#ffd23f" data-a="brinca" data-en="dos años">2 años antes!</div>
        ${pj("abuelo", "left:400px;top:640px;width:280px;height:579px", "saluda", "feliz", [["jubiló", "celebra", "contento"]], "", 'data-a="entraDer" data-en="se jubiló" data-dur="0.5"')}` },
    // 4 · Pizarra: 35 años para la anticipada voluntaria; él tenía 34
    { en: "Para la", clase: "fondo-aula", transicion: "iris",
      html: `
        <div class="pizarra" style="left:50px;top:250px">
          <div class="tiza" style="position:absolute;left:60px;top:38px;font-size:58px" data-a="tiza" data-en="anticipada" data-dur="0.7">Jubilación anticipada voluntaria</div>
          <div class="raya" style="left:60px;width:800px;top:128px" data-a="tiza" data-en="voluntaria" data-dur="0.4"></div>
          <div class="tiza" style="position:absolute;left:70px;top:170px;font-size:60px" data-a="tiza" data-en="hacen falta" data-dur="0.5">Hacen falta:</div>
          <div class="tiza amarilla" style="position:absolute;left:380px;top:140px;font-size:120px" data-a="tiza" data-en="35" data-dur="0.6">35 años</div>
          <div class="tiza" style="position:absolute;left:70px;top:350px;font-size:60px" data-a="tiza" data-en="Él tenía" data-dur="0.45">Él tenía:</div>
          <div class="tiza rosa" style="position:absolute;left:330px;top:318px;font-size:120px" data-a="tiza" data-en="34" data-dur="0.45">34</div>
          <div class="tiza rosa" style="position:absolute;left:80px;top:500px;font-size:74px;transform:rotate(-4deg)" data-a="pop" data-en="34" data-dur="0.5" data-base="rotate(-4deg)">¡Le falta 1 año!</div>
        </div>
        ${pj("abuelo", "left:770px;top:720px;width:250px;height:517px", "senalaIzq", "feliz", [["Él tenía", "piensa", "preocupado"]])}
        ${FUENTE}` },
    // 5 · La cartilla militar cuenta (hasta un año)
    { en: "Pero la", clase: "fondo-rayos", transicion: "iris",
      html: `${RAYOS}
        <div class="etiqueta" style="left:90px;top:250px;font-size:44px" data-a="sube" data-en="o la">o la prestación social sustitutoria</div>
        <div class="cartilla" style="left:110px;top:360px" data-a="entraIzq" data-en="Pero la" data-dur="0.6">
          <div class="emblema">★</div><div class="t">CARTILLA<br>MILITAR</div>
        </div>
        <div class="sello" style="left:130px;top:860px;font-size:84px" data-a="sello" data-en="cuenta" data-giro="-12">¡CUENTA!</div>
        <div class="cinta amarilla" style="left:110px;top:1040px;font-size:70px" data-a="pop" data-en="Hasta un año">Hasta 1 año</div>
        ${pj("soldado", "left:660px;top:620px;width:300px;height:620px", "militar", "feliz", [], "", 'data-a="entraDer" data-en="Pero la" data-dur="0.6"')}` },
    // 6 · 34 + 1 = 35 → se jubiló hasta dos años antes, con recorte
    { en: "Con ella", clase: "fondo-papel", transicion: "iris",
      html: `
        <div class="tarjeta" style="left:60px;top:270px;width:960px;height:300px" data-a="pop" data-en="Con ella">
          <div class="cifra" style="position:absolute;left:60px;top:70px;font-size:150px;color:#f7ead0">34</div>
          <div style="position:absolute;left:290px;top:50px;text-align:center" data-a="pop" data-en="llegó">
            <div class="cifra" style="font-size:150px;color:#2f8f7f">+1</div>
            <div class="etiqueta" style="position:relative;margin-top:6px;font-size:34px;padding:2px 22px">la mili</div>
          </div>
          <div class="cifra" style="position:absolute;left:540px;top:70px;font-size:150px;color:#ffd23f" data-a="brinca" data-en="35">= 35</div>
        </div>
        <div class="cinta" style="left:60px;top:680px;font-size:60px" data-a="pop" data-en="Y se">Hasta 2 años antes</div>
        <div class="etiqueta" style="left:90px;top:820px;font-size:48px" data-a="sube" data-en="con recorte">con recorte en la pensión</div>
        ${pj("abuelo", "left:740px;top:720px;width:250px;height:517px", "reposo", "feliz", [["Y se", "celebra", "contento"], ["con recorte", "pulgar", "feliz"]])}
        ${FUENTE}` },
    // 7 · Despido por causas económicas: 33 años, y la mili también suma
    { en: "Si te", clase: "fondo-salon", transicion: "iris",
      html: `
        <div class="tarjeta" style="left:60px;top:260px;width:960px;height:430px" data-a="pop" data-en="Si te">
          <div style="position:absolute;left:40px;right:40px;top:30px;text-align:center;font-family:Fredoka;font-weight:700;font-size:58px;line-height:1.1">¿Te despiden por causas económicas?</div>
          <div class="cifra" style="position:absolute;left:0;right:0;top:200px;text-align:center;font-size:170px;color:#ffd23f" data-a="brinca" data-en="bastan">33 años</div>
        </div>
        <div class="cinta verde" style="left:360px;top:790px;font-size:56px" data-a="pop" data-en="también suma">+ la mili ✓</div>
        ${pj("abuelo", "left:70px;top:720px;width:250px;height:517px", "encoge", "sorpresa", [["bastan", "senala", "feliz"], ["también suma", "pulgar", "contento"]])}
        ${FUENTE}` },
    // 8 · Ojo: solo para llegar a los años, no sube la pensión
    { en: "Ojo", clase: "fondo-papel", transicion: "iris",
      html: `
        <svg style="left:330px;top:250px;width:420px;height:370px" viewBox="0 0 420 370" data-a="brinca" data-en="Ojo">
          <path d="M210,22 L398,344 L22,344 Z" fill="#ffd23f" stroke="#3b2618" stroke-width="20" stroke-linejoin="round"/>
          <text x="210" y="300" text-anchor="middle" font-family="Titan One" font-size="220" fill="#3b2618">!</text></svg>
        <div class="tarjeta" style="left:50px;top:690px;width:720px" data-a="pop" data-en="solo sirve" data-dur="0.4">
          <div class="fila" data-a="sube" data-en="solo sirve"><div class="ic si">✓</div><div>Sirve para <b style="color:#2f8f7f">llegar</b> a los años</div></div>
          <div class="fila" style="margin-top:30px" data-a="sube" data-en="No sube"><div class="ic no">✗</div><div><b style="color:#c8402e">No sube</b> la pensión</div></div>
        </div>
        ${pj("abuelo", "left:790px;top:740px;width:240px;height:496px", "senalaArriba", "serio", [["No sube", "senalaArriba", "preocupado"]])}
        ${FUENTE}` },
    // 9 · Pregunta para comentarios
    { en: "Dónde", clase: "fondo-rayos", transicion: "iris",
      html: `${RAYOS}
        ${fotoMili("left:310px;top:240px;width:460px;height:560px", "¿Y la tuya?", 'data-a="cae" data-en="Dónde" data-dur="0.8" data-base="rotate(3deg)"')}
        <div class="rotulo" style="left:40px;right:40px;top:880px;text-align:center;font-size:96px;line-height:1.05" data-a="pop" data-en="Dónde">¿Dónde hiciste<br>tú la mili?</div>
        <div class="bocadillo" style="left:210px;top:1105px;font-family:Fredoka;font-weight:700;font-size:46px" data-a="pop" data-en="Cuéntamelo">Cuéntamelo en comentarios</div>` },
    // 10 · Cierre de noche: la tele con la web y «guárdatelo»
    { en: "Calcula", clase: "fondo-noche", transicion: "iris",
      html: `${ESTRELLAS}
        <div class="luna" style="left:860px;top:210px"></div>
        <div class="cinta amarilla" style="left:90px;top:300px;font-size:76px" data-a="brinca" data-en="Y ahora">${GUARDAR}Guárdatelo</div>
        ${tele("left:280px;top:600px", `
          <div style="position:absolute;inset:0;background:#f7ead0"></div>
          <div style="position:absolute;left:0;right:0;top:70px;text-align:center;font-family:Fredoka;font-weight:700;font-size:44px;color:#3b2618">Calcula tu caso en</div>
          <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font-family:'Titan One';font-size:44px;color:#c8402e">jubilometro.com</div>
          <div style="position:absolute;left:0;right:0;top:250px;text-align:center;font-family:Lobster;font-size:46px;color:#2f8f7f">…y buenas noches</div>
          <i data-a="tele" data-en="Calcula"></i>`)}
        ${pj("abuelo", "left:30px;top:760px;width:230px;height:476px", "senala", "feliz", [["Y ahora", "saluda", "contento"]], "gorro")}
        <div class="fuente" data-a="aparece">LGSS, arts. 207 y 208 · Calcula tu caso en jubilometro.com</div>` },
  ],
  portada: `
    <div class="escena fondo-rayos" style="visibility:visible">${RAYOS}
      <div class="etiqueta" style="left:50%;top:250px;font-size:40px;white-space:nowrap" data-a="fijo" data-base="translateX(-50%)">Érase una vez… tu pensión · Cap. 2</div>
      <div class="rotulo" style="left:40px;right:40px;top:330px;text-align:center;font-size:150px;line-height:1.0" data-a="fijo">¿Hiciste<br>la mili?</div>
      <div class="lobster" style="left:40px;right:40px;top:660px;text-align:center;font-size:104px;line-height:1.05;color:#ffd23f;-webkit-text-stroke:11px #3b2618" data-a="fijo">Puede jubilarte<br>2 años antes</div>
      ${fotoMili("left:320px;top:920px;width:440px;height:520px", "Recuerdo de la mili", 'data-a="fijo" data-base="rotate(-3deg)"')}
    </div>`,
};
