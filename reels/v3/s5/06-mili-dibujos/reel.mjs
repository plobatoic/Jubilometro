// Formato «dibujos retro» (Érase una vez… tu pensión), capítulo 2: la mili cuenta para la anticipada.
// Fuente: LGSS arts. 207.1 y 208.1 (el servicio militar obligatorio o la prestación social sustitutoria
// se computan, con el límite de un año, a los exclusivos efectos de acreditar el periodo mínimo de cotización).
import { WEB } from "../../comun.mjs";
import * as D from "../../../../herramientas/reels/retro/decorados.mjs";
// Escenarios lejanos (desenfocados, con paralaje): dan contexto sin quitar protagonismo
const lejos = (...xs) => `<div class="lejos">${xs.join("")}</div>`;
const SALON = (extra = "") => lejos(D.ventana(50, 360, 310, 392), D.cuadro(430, 430, 190, 152, "paisaje"), D.estanteria(790, 470, 1.05),
  D.lampara(620, 740, 0.95), D.sofa(240, 1000, 1.05, "#1d6b45"), D.planta(10, 930, 0.95), extra);
const OFICINA = (extra = "") => lejos(D.ventana(60, 300, 310, 392), D.reloj(470, 250, 0.95), D.calendario(700, 290, "ENERO", "1", 0.95),
  D.estanteria(420, 560, 1.0), D.archivador(800, 760, 1.05), D.planta(40, 1010, 0.95), extra);
const CUARTEL = (extra = "") => lejos(D.taquilla(30, 620, 0.95), D.taquilla(320, 620, 0.95), D.litera(610, 740, 0.85),
  D.cartel(640, 470, 300, "CUARTEL", "#f7ead0", 52, 2), D.banderines(-40, 300, 1120, 300, 13), extra);

const FUENTE = `<div class="fuente" data-a="aparece">Fuente: Ley General de la Seguridad Social, arts. 207 y 208 (BOE)</div>`;
const pj = (tipo, estilo, pose, cara, pasos = [], extra = "", a = "") =>
  `<div class="personaje" data-tipo="${tipo}" data-extra="${extra}" data-pose="${pose}" data-cara="${cara}" ${a} style="${estilo}">${pasos.map(([en, p, c]) => `<i data-en="${en}"${p ? ` data-pose="${p}"` : ""}${c ? ` data-cara="${c}"` : ""}></i>`).join("")}</div>`;
const RAYOS = `<div class="rayos"></div><div class="halo"></div>`;
const GUARDAR = `<svg viewBox="0 0 24 24" width="62" height="62" style="vertical-align:-10px;margin-right:14px" fill="#1f5fa8" stroke="#14213d" stroke-width="2.2" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`;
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
  volumenMusica: 0.08, volumenEfectos: 0.035,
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
    // 1 · Gancho en primer plano: el abuelo mira a cámara; la cámara se le acerca y entra en sus gafas (recuerdo)
    { clase: "fondo-salon",
      html: `${SALON()}
        <div class="camara" data-fx="540" data-fy="656" data-z="2.5" data-deriva="0.03">
          ${D.cuadro(285, 600, 180, 144, "sepia", -4)}
          ${D.reloj(640, 600, 0.8)}
          ${pj("abuelo", "left:390px;top:560px;width:300px;height:620px", "reposo", "sorpresa", [["hombre", "senala", "feliz"]])}
          <i class="cam" data-t="0" data-fy="662" data-z="2.9" data-dur="1.4"></i>
          <i class="cam" data-en="hizo" data-fx="512" data-fy="703" data-z="5.6" data-dur="0.42"></i>
        </div>
        <div class="etiqueta" style="left:50%;top:150px;font-size:38px;white-space:nowrap" data-a="fijo" data-base="translateX(-50%)">Érase una vez… tu pensión</div>
        <div class="gancho" style="top:235px" data-a="fijo">
          <div class="l1">¿Hiciste la mili?</div>
          <div class="l2">Puede jubilarte<br>2 años antes</div>
        </div>` },
    // 2 · Recuerdo en sepia: el soldado joven saluda; la cámara se aleja y aparece el cartel de la serie
    { en: "la mili", clase: "fondo-cuartel recuerdo", transicion: "flash",
      html: `${CUARTEL()}
        <div class="camara" data-fx="540" data-fy="895" data-z="2.6" data-deriva="0">
          ${pj("soldado", "left:390px;top:770px;width:300px;height:620px", "militar", "feliz")}
          <i class="cam" data-en="la mili" data-fy="964" data-z="1.85" data-dur="1.9"></i>
        </div>
        ${titulo("left:50%;top:105px;transform:translateX(-50%) scale(0.52);transform-origin:50% 0")}
        <div class="tiza" style="position:absolute;left:560px;top:1120px;font-size:84px;color:#4a3020;text-shadow:none;transform:rotate(-6deg)" data-a="aparece" data-en="gracias" data-base="rotate(-6deg)">Mili, 1982</div>
        <div class="velo-recuerdo"></div>` },
    // 3 · Vuelta al color: ¡se jubiló dos años antes! (confeti y golpe de cámara)
    { en: "se jubiló", clase: "fondo-salon", transicion: "flash",
      html: `${SALON(D.banderines(40, 470, 1040, 470, 12) + D.globo(150, 640, "#c8402e", 1) + D.globo(820, 620, "#ffc94a", 1))}
        <div class="camara" data-fx="540" data-fy="804" data-z="1.8" data-deriva="0.04">
          ${pj("abuelo", "left:390px;top:620px;width:300px;height:620px", "celebra", "contento")}
          <i class="cam" data-en="dos años" data-fy="800" data-z="2.0" data-dur="0.35"></i>
        </div>
        <div class="confeti" style="left:540px;top:980px" data-a="confeti" data-en="jubiló"></div>
        <div class="rotulo" style="left:40px;right:40px;top:175px;text-align:center;font-size:104px;line-height:1.05" data-a="pop" data-en="se jubiló">¡Se jubiló</div>
        <div class="cifra" style="left:20px;right:20px;top:295px;text-align:center;font-size:122px;color:#ffc94a" data-a="brinca" data-en="dos años">2 años antes!</div>` },
    // 4 · Pizarra: la cámara sigue a la tiza (35 años → 34 → le falta un año); el abuelo, en primer término
    { en: "Para la", clase: "fondo-aula", transicion: "barrido",
      html: `${lejos(D.reloj(870, 80, 0.85), D.cartel(150, 80, 330, "CLASE DE PENSIONES", "#ffc94a", 32, -2), D.estanteria(-40, 900, 1.0), D.globoTerraqueo(60, 760, 0.9))}
        <div class="camara" data-fx="500" data-fy="830" data-z="1.15" data-deriva="0">
          <div class="pizarra" style="left:50px;top:250px">
            <div class="tiza" style="position:absolute;left:60px;top:38px;font-size:58px" data-a="tiza" data-en="anticipada" data-dur="0.7">Jubilación anticipada voluntaria</div>
            <div class="raya" style="left:60px;width:800px;top:128px" data-a="tiza" data-en="voluntaria" data-dur="0.4"></div>
            <div class="tiza" style="position:absolute;left:70px;top:170px;font-size:60px" data-a="tiza" data-en="hacen falta" data-dur="0.5">Hacen falta:</div>
            <div class="tiza amarilla" style="position:absolute;left:380px;top:140px;font-size:120px" data-a="tiza" data-en="35" data-dur="0.6">35 años</div>
            <div class="tiza" style="position:absolute;left:70px;top:350px;font-size:60px" data-a="tiza" data-en="Él tenía" data-dur="0.45">Él tenía:</div>
            <div class="tiza rosa" style="position:absolute;left:330px;top:318px;font-size:120px" data-a="tiza" data-en="34" data-dur="0.45">34</div>
            <div class="tiza rosa" style="position:absolute;left:80px;top:500px;font-size:78px;transform:rotate(-4deg)" data-a="pop" data-en="34" data-dur="0.5" data-base="rotate(-4deg)">¡Le falta 1 año!</div>
          </div>
          <i class="cam" data-en="hacen falta" data-fx="520" data-fy="760" data-z="1.3" data-dur="0.7"></i>
          <i class="cam" data-en="Él tenía" data-fx="370" data-fy="800" data-z="1.5" data-dur="0.55"></i>
          <i class="cam" data-en="34" data-fx="540" data-fy="1000" data-z="1.0" data-dur="0.8"></i>
        </div>
        ${pj("abuelo", "left:690px;top:780px;width:420px;height:868px", "senalaIzq", "feliz", [["Él tenía", "piensa", "preocupado"]])}
        ${FUENTE}` },
    // 5 · La cartilla militar: primer plano, sello «¡CUENTA!» con sacudida y la cámara se abre al soldado
    { en: "Pero la", clase: "fondo-cuartel", transicion: "flash",
      html: `${CUARTEL()}
        <div class="camara" data-fx="340" data-fy="760" data-z="1.5" data-deriva="0">
          <div class="cartilla" style="left:110px;top:420px" data-a="entraIzq" data-en="Pero la" data-dur="0.5">
            <div class="emblema">★</div><div class="t">CARTILLA<br>MILITAR</div>
          </div>
          <div class="sello" style="left:130px;top:925px;font-size:84px" data-a="sello" data-en="cuenta" data-giro="-12">¡CUENTA!</div>
          ${pj("soldado", "left:640px;top:560px;width:340px;height:703px", "militar", "feliz")}
          <i class="cam" data-en="hasta" data-fx="540" data-fy="800" data-z="1.0" data-dur="0.8"></i>
        </div>
        <div class="etiqueta" style="left:50%;top:190px;font-size:44px;white-space:nowrap" data-a="sube" data-en="o la" data-base="translateX(-50%)">o la prestación social sustitutoria</div>
        <div class="cinta amarilla" style="left:50%;top:1110px;font-size:72px;white-space:nowrap" data-a="pop" data-en="un año" data-base="translateX(-50%)">Hasta 1 año</div>` },
    // 6 · 34 + 1 = 35: la cámara recorre la suma y se abre; entra el abuelo celebrando
    { en: "Con ella", clase: "fondo-oficina", transicion: "barrido",
      html: `${OFICINA()}
        <div class="camara" data-fx="330" data-fy="520" data-z="1.5" data-deriva="0">
          <div class="tarjeta" style="left:30px;top:300px;width:930px;height:300px" data-a="pop" data-en="Con ella">
            <div class="cifra" style="position:absolute;left:60px;top:70px;font-size:150px;color:#fbfbf9">34</div>
            <div style="position:absolute;left:290px;top:50px;text-align:center" data-a="pop" data-en="llegó">
              <div class="cifra" style="font-size:150px;color:#1d6b45">+1</div>
              <div class="etiqueta" style="position:relative;margin-top:6px;font-size:34px;padding:2px 22px">la mili</div>
            </div>
            <div class="cifra" style="position:absolute;left:540px;top:70px;font-size:150px;color:#ffc94a" data-a="brinca" data-en="35">= 35</div>
          </div>
          <i class="cam" data-en="los" data-fx="610" data-fy="520" data-z="1.38" data-dur="0.5"></i>
          <i class="cam" data-en="Y se" data-fx="540" data-fy="930" data-z="1.0" data-dur="0.9"></i>
        </div>
        <div class="cinta" style="left:50px;top:700px;font-size:62px" data-a="pop" data-en="se jubiló">Hasta 2 años antes</div>
        <div class="etiqueta" style="left:60px;top:850px;font-size:48px" data-a="sube" data-en="con recorte">con recorte en la pensión</div>
        ${pj("abuelo", "left:730px;top:760px;width:380px;height:785px", "celebra", "contento", [["con recorte", "pulgar", "feliz"]], "", 'data-a="entraDer" data-en="Y se" data-dur="0.6"')}
        ${FUENTE}` },
    // 7 · Despido: primer plano del abuelo preocupado → la tarjeta → zoom al 33 → «+ la mili»
    { en: "Si te", clase: "fondo-salon", transicion: "flash",
      html: `${SALON()}
        <div class="camara" data-fx="850" data-fy="1040" data-z="2.2" data-deriva="0">
          <div class="tarjeta" style="left:60px;top:220px;width:870px;height:430px" data-a="pop" data-en="por causas">
            <div style="position:absolute;left:40px;right:40px;top:30px;text-align:center;font-family:Fredoka;font-weight:700;font-size:58px;line-height:1.1">¿Te despiden por causas económicas?</div>
            <div class="cifra" style="position:absolute;left:0;right:0;top:200px;text-align:center;font-size:170px;color:#ffc94a" data-a="brinca" data-en="bastan">33 años</div>
          </div>
          ${pj("abuelo", "left:700px;top:900px;width:300px;height:620px", "encoge", "preocupado", [["bastan", "senala", "sorpresa"], ["también suma", "pulgar", "contento"]])}
          <i class="cam" data-en="por causas" data-fx="540" data-fy="810" data-z="1.05" data-dur="0.75"></i>
          <i class="cam" data-en="bastan" data-fx="540" data-fy="560" data-z="1.45" data-dur="0.45"></i>
          <i class="cam" data-en="Y la mili" data-fx="540" data-fy="810" data-z="1.05" data-dur="0.7"></i>
        </div>
        <div class="cinta verde" style="left:50%;top:790px;font-size:58px;white-space:nowrap" data-a="pop" data-en="también suma" data-base="translateX(-50%)">+ la mili ✓</div>
        ${FUENTE}` },
    // 8 · «Ojo»: primer plano serio del abuelo y la cámara se abre a la letra pequeña
    { en: "Ojo", clase: "fondo-oficina", transicion: "flash",
      html: `${OFICINA()}
        <div class="camara" data-fx="925" data-fy="770" data-z="2.3" data-deriva="0">
          <div class="tarjeta" style="left:40px;top:690px;width:640px" data-a="pop" data-en="solo sirve" data-dur="0.4">
            <div class="fila" data-a="sube" data-en="solo sirve"><div class="ic si">✓</div><div>Sirve para <b style="color:#1d6b45">llegar</b> a los años</div></div>
            <div class="fila" style="margin-top:30px" data-a="sube" data-en="No sube"><div class="ic no">✗</div><div><b style="color:#c8402e">No sube</b> la pensión</div></div>
          </div>
          ${pj("abuelo", "left:760px;top:600px;width:330px;height:682px", "senalaArriba", "serio", [["No sube", "senalaArriba", "preocupado"]])}
          <i class="cam" data-en="solo sirve" data-fx="560" data-fy="840" data-z="1.0" data-dur="0.8"></i>
        </div>
        <svg style="position:absolute;left:390px;top:170px;width:300px;height:264px" viewBox="0 0 420 370" data-a="brinca" data-en="Ojo">
          <path d="M210,22 L398,344 L22,344 Z" fill="#ffc94a" stroke="#14213d" stroke-width="20" stroke-linejoin="round"/>
          <text x="210" y="300" text-anchor="middle" font-family="Titan One" font-size="220" fill="#14213d">!</text></svg>
        ${FUENTE}` },
    // 9 · Pregunta: cae la foto y la cámara baja al bocadillo
    { en: "Dónde", clase: "fondo-salon", transicion: "flash",
      html: `${lejos(D.cuadro(40, 300, 200, 160, "boda", -4), D.cuadro(850, 320, 190, 152, "paisaje", 3), D.cuadro(60, 600, 180, 144, "flores", 2), D.cuadro(860, 620, 170, 136, "sepia", -3), D.lampara(870, 820, 0.9), D.sofa(230, 1010, 1.1, "#c8402e"), D.planta(0, 930, 0.95))}
        <div class="camara" data-fx="540" data-fy="560" data-z="1.15" data-deriva="0">
          <div class="rotulo" style="left:30px;right:30px;top:60px;text-align:center;font-size:96px;line-height:1.05" data-a="pop" data-en="Dónde">¿Dónde hiciste<br>tú la mili?</div>
          ${fotoMili("left:330px;top:320px;width:420px;height:470px", "¿Y la tuya?", 'data-a="cae" data-en="Dónde" data-dur="0.8" data-base="rotate(3deg)"')}
          <div class="bocadillo" style="left:190px;top:1000px;font-family:Fredoka;font-weight:700;font-size:48px" data-a="pop" data-en="Cuéntamelo">Cuéntamelo en comentarios</div>
          <i class="cam" data-en="Cuéntamelo" data-fx="540" data-fy="790" data-z="1.0" data-dur="0.6"></i>
        </div>` },
    // 10 · Cierre de noche: empieza dentro de la pantalla (la web) y se abre al abuelo con gorro y «guárdatelo»
    { en: "Calcula", clase: "fondo-dormitorio", transicion: "flash",
      html: `${lejos(D.estanteria(30, 600, 1.0), D.lampara(260, 760, 0.9), D.cuadro(90, 400, 170, 136, "boda", -3))}
        ${D.ventana(700, 110, 330, 418, true)}
        <div class="luna" style="left:790px;top:165px;transform:scale(.42);transform-origin:0 0"></div>
        ${D.estrellasEn(800, 270, 130, 220, 6, 11)}
        <div class="camara" data-fx="603" data-fy="760" data-z="2.05" data-deriva="0">
          ${tele("left:300px;top:560px", `
            <div style="position:absolute;inset:0;background:#f7ead0"></div>
            <div style="position:absolute;left:0;right:0;top:70px;text-align:center;font-family:Fredoka;font-weight:700;font-size:44px;color:#14213d">Calcula tu caso en</div>
            <div style="position:absolute;left:0;right:0;top:150px;text-align:center;font-family:'Titan One';font-size:44px;color:#1f5fa8">jubilometro.com</div>
            <div style="position:absolute;left:0;right:0;top:250px;text-align:center;font-family:Lobster;font-size:46px;color:#1d6b45">…y buenas noches</div>
            <i data-a="tele" data-en="Calcula"></i>`)}
          <i class="cam" data-en="Y ahora" data-fx="540" data-fy="820" data-z="1.0" data-dur="1.0"></i>
        </div>
        <div class="cinta amarilla" style="left:50px;top:235px;font-size:76px;white-space:nowrap" data-a="brinca" data-en="Y ahora">${GUARDAR}Guárdatelo</div>
        ${pj("abuelo", "left:-10px;top:760px;width:340px;height:703px", "senala", "feliz", [["antes", "saluda", "contento"]], "gorro", 'data-a="entraIzq" data-en="Y ahora" data-dur="0.6"')}
        <div class="fuente" data-a="aparece">LGSS, arts. 207 y 208 · Calcula tu caso en jubilometro.com</div>` },
  ],
  portada: `
    <div class="escena fondo-rayos" style="visibility:visible">${RAYOS}
      <div class="etiqueta" style="left:50%;top:230px;font-size:40px;white-space:nowrap" data-a="fijo" data-base="translateX(-50%)">Érase una vez… tu pensión · Cap. 2</div>
      <div class="rotulo" style="left:40px;right:40px;top:310px;text-align:center;font-size:150px;line-height:1.0" data-a="fijo">¿Hiciste<br>la mili?</div>
      <div class="lobster" style="left:40px;right:40px;top:640px;text-align:center;font-size:104px;line-height:1.05;color:#ffc94a;-webkit-text-stroke:11px #14213d" data-a="fijo">Puede jubilarte<br>2 años antes</div>
      ${pj("abuelo", "left:300px;top:880px;width:620px;height:1281px", "pulgar", "contento")}
      ${fotoMili("left:40px;top:1020px;width:300px;height:340px", "1982", 'data-a="fijo" data-base="rotate(-6deg)"')}
    </div>`,
};
