// Decorados para el formato «dibujos retro»: objetos de fondo que dan contexto a cada escena.
// Cada función devuelve un <svg> (o <div>) con posición absoluta en coordenadas del lienzo 1080×1920.
// Se ponen ANTES de los personajes en el HTML (quedan detrás). Dentro de .camara se mueven con la cámara.
const T = "#3b2618", W = 8;
const caja = (x, y, w, h, vb, cuerpo, extra = "") =>
  `<svg class="deco" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;overflow:visible;${extra}" viewBox="${vb}">${cuerpo}</svg>`;

// Cuadro colgado: interior "sepia" (soldado), "paisaje", "boda" o "flores"
export function cuadro(x, y, w, h, interior = "paisaje", giro = 0) {
  const ins = {
    paisaje: `<rect x="22" y="22" width="156" height="116" fill="#9fd3e6"/><path d="M22,110 L70,62 L104,96 L132,70 L178,116 L178,138 L22,138Z" fill="#6aa457" stroke="${T}" stroke-width="5"/><circle cx="146" cy="46" r="14" fill="#ffd23f"/>`,
    sepia: `<rect x="22" y="22" width="156" height="116" fill="#d9c08f"/><circle cx="100" cy="66" r="22" fill="#e9cfa2" stroke="${T}" stroke-width="5"/><path d="M76,52 Q100,30 124,52Z" fill="#6f7041" stroke="${T}" stroke-width="5"/><path d="M62,138 Q64,96 100,92 Q136,96 138,138Z" fill="#7a7a48" stroke="${T}" stroke-width="5"/>`,
    boda: `<rect x="22" y="22" width="156" height="116" fill="#e6d3ad"/><circle cx="76" cy="64" r="17" fill="#ecd2a6" stroke="${T}" stroke-width="5"/><circle cx="124" cy="64" r="17" fill="#ecd2a6" stroke="${T}" stroke-width="5"/><path d="M52,138 Q56,92 76,88 Q96,92 98,138Z" fill="#4a4a4a" stroke="${T}" stroke-width="5"/><path d="M100,138 Q104,92 124,88 Q144,92 150,138Z" fill="#fbf6ea" stroke="${T}" stroke-width="5"/>`,
    flores: `<rect x="22" y="22" width="156" height="116" fill="#f3e6c6"/><path d="M100,130 L100,80" stroke="#4f8a3a" stroke-width="7"/><circle cx="100" cy="66" r="20" fill="#c8402e" stroke="${T}" stroke-width="5"/><circle cx="70" cy="86" r="15" fill="#ffd23f" stroke="${T}" stroke-width="5"/><circle cx="130" cy="86" r="15" fill="#2f5d9e" stroke="${T}" stroke-width="5"/>`,
  }[interior] || "";
  return caja(x, y, w, h, "0 0 200 160", `<rect x="6" y="6" width="188" height="148" rx="8" fill="#b9793f" stroke="${T}" stroke-width="${W}"/>${ins}<rect x="22" y="22" width="156" height="116" fill="none" stroke="${T}" stroke-width="5"/>`, giro ? `transform:rotate(${giro}deg)` : "");
}

// Ventana con cortinas: de día (cielo y nube) o de noche (cielo oscuro; la luna y las estrellas se ponen aparte)
export function ventana(x, y, w, h, noche = false) {
  const cielo = noche ? `<rect x="30" y="30" width="240" height="300" fill="#1c2c57"/>` : `<rect x="30" y="30" width="240" height="300" fill="#a9dcef"/><path d="M60,110 q14,-26 40,-14 q16,-20 40,0 q22,0 18,18 h-98 q-12,0 0,-4Z" fill="#fff" stroke="${T}" stroke-width="5"/>`;
  return caja(x, y, w, h, "0 0 300 380", `<rect x="14" y="14" width="272" height="332" rx="10" fill="#f1e3c3" stroke="${T}" stroke-width="${W}"/>${cielo}
    <path d="M150,30 V330 M30,180 H270" stroke="#f1e3c3" stroke-width="14"/><path d="M150,30 V330 M30,180 H270" stroke="${T}" stroke-width="4" fill="none"/>
    <path d="M-10,0 H70 Q60,180 76,340 Q30,360 -10,350Z" fill="#c8402e" stroke="${T}" stroke-width="${W}"/>
    <path d="M310,0 H230 Q240,180 224,340 Q270,360 310,350Z" fill="#c8402e" stroke="${T}" stroke-width="${W}"/>
    <rect x="-20" y="-14" width="340" height="22" rx="10" fill="#8b532b" stroke="${T}" stroke-width="6"/>
    <rect x="0" y="342" width="300" height="24" rx="6" fill="#d9c7a3" stroke="${T}" stroke-width="6"/>`);
}

export const lampara = (x, y, s = 1) => caja(x, y, 200 * s, 520 * s, "0 0 200 520",
  `<path d="M40,10 H160 L190,140 H10Z" fill="#f6c264" stroke="${T}" stroke-width="${W}" stroke-linejoin="round"/>
   <path d="M30,60 H170" stroke="#e9973c" stroke-width="10"/><rect x="92" y="140" width="16" height="340" fill="${T}"/>
   <ellipse cx="100" cy="490" rx="70" ry="22" fill="#5a3820" stroke="${T}" stroke-width="6"/>`);

export const planta = (x, y, s = 1) => caja(x, y, 220 * s, 360 * s, "0 0 220 360",
  `<path d="M110,220 Q60,120 20,110 Q70,90 108,170 Q96,60 120,10 Q140,80 116,180 Q150,90 200,90 Q170,140 116,222Z" fill="#4f8a3a" stroke="${T}" stroke-width="${W}" stroke-linejoin="round"/>
   <path d="M50,220 H170 L152,350 H68Z" fill="#c8402e" stroke="${T}" stroke-width="${W}" stroke-linejoin="round"/><rect x="40" y="210" width="140" height="30" rx="8" fill="#e0603f" stroke="${T}" stroke-width="6"/>`);

export const reloj = (x, y, s = 1) => caja(x, y, 170 * s, 170 * s, "0 0 170 170",
  `<circle cx="85" cy="85" r="76" fill="#f7ead0" stroke="${T}" stroke-width="${W}"/><circle cx="85" cy="85" r="62" fill="none" stroke="#b9793f" stroke-width="6"/>
   ${[0, 1, 2, 3].map((k) => `<rect x="81" y="28" width="8" height="16" fill="${T}" transform="rotate(${k * 90} 85 85)"/>`).join("")}
   <path d="M85,85 L85,44 M85,85 L114,98" stroke="${T}" stroke-width="7" stroke-linecap="round"/><circle cx="85" cy="85" r="7" fill="#c8402e"/>`);

export const sofa = (x, y, s = 1, color = "#2f8f7f") => caja(x, y, 560 * s, 300 * s, "0 0 560 300",
  `<rect x="60" y="20" width="440" height="150" rx="40" fill="${color}" stroke="${T}" stroke-width="${W}"/>
   <rect x="20" y="140" width="520" height="110" rx="30" fill="${color}" stroke="${T}" stroke-width="${W}"/>
   <rect x="0" y="90" width="90" height="170" rx="36" fill="${color}" stroke="${T}" stroke-width="${W}"/><rect x="470" y="90" width="90" height="170" rx="36" fill="${color}" stroke="${T}" stroke-width="${W}"/>
   <path d="M280,40 V150" stroke="${T}" stroke-width="5" opacity=".5"/><rect x="60" y="250" width="22" height="40" fill="${T}"/><rect x="478" y="250" width="22" height="40" fill="${T}"/>
   <rect x="110" y="70" width="110" height="80" rx="22" fill="#f6c264" stroke="${T}" stroke-width="6" transform="rotate(-8 165 110)"/>`);

export const mesita = (x, y, s = 1, encima = "radio") => {
  const obj = {
    radio: `<rect x="40" y="10" width="160" height="100" rx="18" fill="#b9793f" stroke="${T}" stroke-width="${W}"/><circle cx="90" cy="60" r="28" fill="#e2d3b2" stroke="${T}" stroke-width="5"/><circle cx="165" cy="45" r="11" fill="#f7ead0" stroke="${T}" stroke-width="4"/><circle cx="165" cy="80" r="11" fill="#f7ead0" stroke="${T}" stroke-width="4"/><path d="M60,10 L40,-50" stroke="${T}" stroke-width="5"/>`,
    leche: `<path d="M100,40 H150 L144,108 H106Z" fill="#fff" stroke="${T}" stroke-width="6"/><rect x="40" y="70" width="44" height="40" rx="6" fill="#c8402e" stroke="${T}" stroke-width="5"/><path d="M84,80 q14,0 14,14 q0,10 -14,10" fill="none" stroke="${T}" stroke-width="5"/>`,
    carta: `<rect x="40" y="70" width="150" height="40" rx="4" fill="#fbf4e3" stroke="${T}" stroke-width="5" transform="rotate(-6 115 90)"/><path d="M60,84 H160 M60,96 H140" stroke="#8a6d44" stroke-width="4" transform="rotate(-6 115 90)"/>`,
    tarta: `<rect x="60" y="50" width="120" height="60" rx="10" fill="#f7ead0" stroke="${T}" stroke-width="6"/><path d="M60,70 q20,14 40,0 q20,14 40,0 q20,14 40,0" fill="none" stroke="#e0603f" stroke-width="6"/><rect x="114" y="14" width="10" height="38" fill="#2f5d9e" stroke="${T}" stroke-width="3"/><path d="M119,2 q8,8 0,14 q-8,-6 0,-14" fill="#ffd23f" stroke="${T}" stroke-width="3"/>`,
  }[encima] || "";
  return caja(x, y, 240 * s, 300 * s, "0 0 240 300", `${obj}<rect x="10" y="108" width="220" height="30" rx="8" fill="#8b532b" stroke="${T}" stroke-width="${W}"/>
    <rect x="34" y="136" width="20" height="160" fill="#6b3e1f" stroke="${T}" stroke-width="5"/><rect x="186" y="136" width="20" height="160" fill="#6b3e1f" stroke="${T}" stroke-width="5"/>`);
};

export const estanteria = (x, y, s = 1) => {
  const cols = ["#c8402e", "#2f5d9e", "#ffd23f", "#2f8f7f", "#e0603f", "#7a7a48"];
  let libros = "";
  for (const fila of [0, 1, 2]) { let px = 22; for (let i = 0; i < 6; i++) { const w = 22 + ((i * 7 + fila * 5) % 14), h = 70 + ((i * 13 + fila) % 24);
    libros += `<rect x="${px}" y="${30 + fila * 120 + (96 - h)}" width="${w}" height="${h}" fill="${cols[(i + fila) % 6]}" stroke="${T}" stroke-width="4"/>`; px += w + 4; } }
  return caja(x, y, 260 * s, 400 * s, "0 0 260 400", `<rect x="6" y="6" width="248" height="388" rx="8" fill="#a8693a" stroke="${T}" stroke-width="${W}"/>
    ${libros}${[126, 246, 366].map((yy) => `<rect x="10" y="${yy}" width="240" height="14" fill="#8b532b" stroke="${T}" stroke-width="4"/>`).join("")}`);
};

// Banderines de fiesta entre dos puntos (en línea con caída)
export function banderines(x1, y1, x2, y2, n = 9) {
  const cols = ["#c8402e", "#ffd23f", "#2f8f7f", "#2f5d9e", "#f7ead0", "#ec9a35"];
  const w = x2 - x1, dy = y2 - y1, caida = 80; let s = `<path d="M0,0 Q${w / 2},${caida * 2} ${w},${dy}" fill="none" stroke="${T}" stroke-width="6"/>`;
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, bx = w * t, by = 2 * (1 - t) * t * caida * 2 + t * t * dy;
    s += `<path d="M${bx - 26},${by} L${bx + 26},${by} L${bx},${by + 62}Z" fill="${cols[i % 6]}" stroke="${T}" stroke-width="5" stroke-linejoin="round"/>`; }
  return caja(x1, y1, w, Math.max(dy, 0) + 260, `0 0 ${w} ${Math.max(dy, 0) + 260}`, s);
}

export const globo = (x, y, color = "#c8402e", s = 1) => caja(x, y, 130 * s, 330 * s, "0 0 130 330",
  `<path d="M65,150 Q60,230 74,320" fill="none" stroke="${T}" stroke-width="4"/><ellipse cx="65" cy="78" rx="56" ry="70" fill="${color}" stroke="${T}" stroke-width="${W}"/>
   <path d="M58,146 L72,146 L65,158Z" fill="${color}" stroke="${T}" stroke-width="4"/><ellipse cx="44" cy="54" rx="12" ry="20" fill="#fff" opacity=".5"/>`);

export const cartel = (x, y, w, texto, color = "#f7ead0", tam = 46, giro = 0) =>
  `<div class="deco" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;padding:14px 10px;background:#b9793f;border:8px solid ${T};border-radius:14px;box-shadow:8px 9px 0 rgba(59,38,24,.3);font-family:'Titan One';font-size:${tam}px;line-height:1.05;color:${color};text-align:center;-webkit-text-stroke:6px ${T};paint-order:stroke fill;transform:rotate(${giro}deg)">${texto}</div>`;

export const taquilla = (x, y, s = 1) => caja(x, y, 300 * s, 620 * s, "0 0 300 620",
  [0, 1].map((k) => `<rect x="${8 + k * 146}" y="8" width="140" height="600" rx="8" fill="#7d8a43" stroke="${T}" stroke-width="${W}"/>
    ${[40, 62, 84].map((yy) => `<rect x="${40 + k * 146}" y="${yy}" width="76" height="9" rx="4" fill="${T}"/>`).join("")}
    <rect x="${108 + k * 146}" y="290" width="12" height="46" rx="5" fill="#d9c7a3" stroke="${T}" stroke-width="4"/>`).join(""));

export const litera = (x, y, s = 1) => caja(x, y, 520 * s, 560 * s, "0 0 520 560",
  `<rect x="10" y="10" width="24" height="540" fill="#6b6b6b" stroke="${T}" stroke-width="6"/><rect x="486" y="10" width="24" height="540" fill="#6b6b6b" stroke="${T}" stroke-width="6"/>
   ${[120, 400].map((yy) => `<rect x="34" y="${yy}" width="452" height="70" rx="12" fill="#eadfc4" stroke="${T}" stroke-width="${W}"/><rect x="40" y="${yy - 26}" width="120" height="40" rx="16" fill="#fbf4e3" stroke="${T}" stroke-width="6"/><rect x="200" y="${yy + 20}" width="286" height="50" fill="#7a7a48" stroke="${T}" stroke-width="6"/>`).join("")}`);

export const calendario = (x, y, mes, dia, s = 1) =>
  `<div class="deco" style="position:absolute;left:${x}px;top:${y}px;width:${200 * s}px;transform-origin:0 0;background:#fbf4e3;border:7px solid ${T};border-radius:12px;box-shadow:7px 8px 0 rgba(59,38,24,.3);text-align:center;overflow:hidden">
     <div style="background:#c8402e;color:#f7ead0;font-family:'Titan One';font-size:${34 * s}px;padding:6px 0;border-bottom:6px solid ${T}">${mes}</div>
     <div style="font-family:'Titan One';font-size:${96 * s}px;line-height:1.2;color:${T}">${dia}</div></div>`;

export const archivador = (x, y, s = 1) => caja(x, y, 220 * s, 460 * s, "0 0 220 460",
  `<rect x="8" y="8" width="204" height="444" rx="10" fill="#9aa7a0" stroke="${T}" stroke-width="${W}"/>
   ${[0, 1, 2].map((k) => `<rect x="24" y="${26 + k * 142}" width="172" height="124" rx="8" fill="#b6c2bb" stroke="${T}" stroke-width="6"/><rect x="80" y="${56 + k * 142}" width="60" height="16" rx="7" fill="${T}"/><rect x="70" y="${88 + k * 142}" width="80" height="24" fill="#f7ead0" stroke="${T}" stroke-width="4"/>`).join("")}`);

export const escritorio = (x, y, s = 1) => caja(x, y, 620 * s, 360 * s, "0 0 620 360",
  `<rect x="10" y="120" width="600" height="40" rx="8" fill="#8b532b" stroke="${T}" stroke-width="${W}"/>
   <rect x="30" y="160" width="200" height="190" fill="#7a4a26" stroke="${T}" stroke-width="${W}"/><rect x="50" y="190" width="160" height="60" rx="6" fill="#8b532b" stroke="${T}" stroke-width="5"/><rect x="50" y="270" width="160" height="60" rx="6" fill="#8b532b" stroke="${T}" stroke-width="5"/>
   <rect x="560" y="160" width="26" height="190" fill="#6b3e1f" stroke="${T}" stroke-width="5"/>
   <path d="M470,120 L470,60 L420,20" fill="none" stroke="${T}" stroke-width="10" stroke-linecap="round"/><path d="M380,0 L450,4 L436,56Z" fill="#2f8f7f" stroke="${T}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="470" cy="118" rx="34" ry="10" fill="#2f8f7f" stroke="${T}" stroke-width="5"/>
   <rect x="250" y="80" width="130" height="40" fill="#fbf4e3" stroke="${T}" stroke-width="5"/><rect x="258" y="66" width="130" height="40" fill="#fbf4e3" stroke="${T}" stroke-width="5"/><rect x="266" y="52" width="130" height="40" fill="#fbf4e3" stroke="${T}" stroke-width="5"/>
   <rect x="60" y="60" width="110" height="60" rx="8" fill="#c8402e" stroke="${T}" stroke-width="6"/><rect x="74" y="44" width="82" height="22" rx="6" fill="#3b2618"/>`);

export const globoTerraqueo = (x, y, s = 1) => caja(x, y, 200 * s, 260 * s, "0 0 200 260",
  `<circle cx="100" cy="100" r="80" fill="#6fb8d8" stroke="${T}" stroke-width="${W}"/><path d="M60,60 q20,-10 34,6 q-4,20 -24,24 q-14,10 -22,-6Z M110,110 q26,-6 34,14 q-10,24 -30,20Z" fill="#6aa457" stroke="${T}" stroke-width="5"/>
   <path d="M20,100 A80,80 0 0 0 180,100" fill="none" stroke="#b9793f" stroke-width="10"/><rect x="92" y="180" width="16" height="50" fill="${T}"/><rect x="50" y="226" width="100" height="24" rx="10" fill="#8b532b" stroke="${T}" stroke-width="6"/>`);

export const alfombra = (x, y, w, h, color = "#c8402e") =>
  `<div class="deco" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:50%;background:radial-gradient(ellipse, ${color} 0 55%, #f6c264 56% 63%, ${color} 64%);border:8px solid ${T}"></div>`;

export const estrellasEn = (x, y, w, h, n = 7, semilla = 3) => {
  let r = semilla, s = "";
  const azar = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < n; i++) s += `<div class="estrella" style="left:${Math.round(x + azar() * w)}px;top:${Math.round(y + azar() * h)}px;font-size:${Math.round(22 + azar() * 16)}px">★</div>`;
  return s;
};
