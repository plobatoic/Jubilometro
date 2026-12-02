// Motor de muñecos de Jubilómetro: personajes 2D de palito en escenarios con volumen (2,5D).
// Todo se dibuja en SVG a partir del tiempo t, así cada fotograma es reproducible.
(function () {
  const W = 1080, H = 1920;
  const lerp = (a, b, k) => a + (b - a) * k;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const back = x => { x = clamp(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };

  // ---------- Poses (ángulos en grados; 0 = hacia abajo, positivo = hacia la derecha de pantalla)
  const POSES = {
    idle:      { la1: -12, la2: -12, ra1: 12, ra2: 12, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
    point:     { la1: -12, la2: -12, ra1: 105, ra2: -8, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
    pointL:    { la1: -105, la2: 8, ra1: 12, ra2: 12, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
    shock:     { la1: -150, la2: 25, ra1: 150, ra2: -25, ll1: -14, ll2: 6, rl1: 14, rl2: -6 },
    hips:      { la1: -50, la2: 105, ra1: 50, ra2: -105, ll1: -9, ll2: 0, rl1: 9, rl2: 0 },
    hold:      { la1: -28, la2: 85, ra1: 28, ra2: -85, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
    think:     { la1: -12, la2: -12, ra1: 30, ra2: -150, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
    cheer:     { la1: -160, la2: -10, ra1: 160, ra2: 10, ll1: -16, ll2: 10, rl1: 16, rl2: -10 },
    shrug:     { la1: -60, la2: -60, ra1: 60, ra2: 60, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
    stop:      { la1: -12, la2: -12, ra1: 80, ra2: -90, ll1: -5, ll2: 0, rl1: 5, rl2: 0 },
  };
  function mixPose(a, b, k) { const o = {}; for (const key in a) o[key] = lerp(a[key], b[key], k); return o; }

  // ---------- Personajes
  const CAST = {
    luis:  { skin: '#ffffff', shirt: '#3d7ee0', shirtDark: '#2a5fb0', pants: '#33415c', hair: 'gray', glasses: true, mustache: true },
    jefe:  { skin: '#ffffff', shirt: '#b8323a', shirtDark: '#8a2228', pants: '#2b2b33', hair: 'bald', tie: '#f2c14e', unibrow: true },
    paco:  { skin: '#ffffff', shirt: '#f2b630', shirtDark: '#c98f1c', pants: '#4a3b2b', hair: 'black' },
    carmen:{ skin: '#ffffff', shirt: '#2fae7d', shirtDark: '#1f8a61', pants: '#3b3b48', hair: 'bun', earrings: true },
    abuela:{ skin: '#ffffff', shirt: '#8e5bc8', shirtDark: '#6a3f9e', pants: '#3b3b48', hair: 'bun', hairColor: '#e4e7ee', glasses: true, earrings: true },
    medica:{ skin: '#ffffff', shirt: '#f4f6fa', shirtDark: '#cfd6e2', pants: '#4b7bd1', hair: 'bun', hairColor: '#2b1c14', acc: 'stetho' },
    bombero:{ skin: '#ffffff', shirt: '#2b2f3a', shirtDark: '#1a1d24', pants: '#2b2f3a', hair: 'black', hat: 'fire', mustache: true },
    policia:{ skin: '#ffffff', shirt: '#2a4a8a', shirtDark: '#1d3566', pants: '#1d2a44', hair: 'black', hat: 'police' },
    marinero:{ skin: '#ffffff', shirt: '#f4f6fa', shirtDark: '#cfd6e2', pants: '#1d3566', hair: 'gray', hat: 'sailor', mustache: true },
    nieto: { skin: '#ffffff', shirt: '#ff7a59', shirtDark: '#d65a3d', pants: '#3d6fd1', hair: 'black' },
  };

  function limb(x, y, a1, a2, L1, L2, w) {
    const r = Math.PI / 180;
    const x1 = x + L1 * Math.sin(a1 * r), y1 = y + L1 * Math.cos(a1 * r);
    const x2 = x1 + L2 * Math.sin((a1 + a2) * r), y2 = y1 + L2 * Math.cos((a1 + a2) * r);
    return { d: `M${x},${y} L${x1.toFixed(1)},${y1.toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)}`, x2, y2, w };
  }

  // expr: neutral | happy | worried | shocked | angry | smug | sad
  function face(c, expr, mouthOpen, look, blink) {
    const E = {
      neutral: { b: [0, 0], by: -58, eye: 1, mouth: 'line' },
      happy:   { b: [-8, 8], by: -66, eye: 1, mouth: 'smile' },
      worried: { b: [18, -18], by: -62, eye: 1, mouth: 'wave', sweat: true },
      shocked: { b: [-12, 12], by: -78, eye: 1.3, pupil: .55, mouth: 'o' },
      angry:   { b: [-24, 24], by: -50, eye: .85, mouth: 'frown' },
      smug:    { b: [-6, 14], by: -60, eye: 1, mouth: 'smirk', wink: true },
      sad:     { b: [20, -20], by: -60, eye: .9, mouth: 'frown' },
    }[expr] || {};
    const lx = look * 10;
    let s = '';
    const eyeH = 34 * (E.eye || 1) * (blink ? .08 : 1), eyeW = 26 * (E.eye || 1), pr = 11 * (E.pupil || 1);
    [[-46, 0], [46, 1]].forEach(([ex, i]) => {
      if (E.wink && i === 1) { s += `<path d="M${ex - 22},-22 Q${ex},-34 ${ex + 22},-22" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>`; return; }
      s += `<ellipse cx="${ex}" cy="-22" rx="${eyeW}" ry="${eyeH}" fill="#fff" stroke="#111" stroke-width="6"/>`;
      if (!blink) s += `<circle cx="${ex + lx}" cy="-16" r="${pr * 1.6}" fill="#111"/><circle cx="${ex + lx + 5}" cy="-22" r="4" fill="#fff"/>`;
    });
    // cejas
    const by = E.by ?? -58;
    if (c.unibrow) s += `<path d="M-80,${by + E.b[0] * .6} L0,${by + 6} L80,${by + E.b[1] * .6}" stroke="#111" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    else [[-46, E.b[0]], [46, E.b[1]]].forEach(([ex, ang]) => {
      s += `<g transform="translate(${ex},${by}) rotate(${ang})"><rect x="-24" y="-6" width="48" height="12" rx="6" fill="${c.hair === 'gray' ? '#8a8f99' : '#111'}"/></g>`;
    });
    if (c.glasses) s += `<g fill="none" stroke="#222" stroke-width="5"><circle cx="-46" cy="-20" r="40"/><circle cx="46" cy="-20" r="40"/><path d="M-6,-24 Q0,-30 6,-24"/></g>`;
    // nariz
    s += `<path d="M0,6 Q10,26 -4,30" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (c.mustache) s += `<path d="M-48,52 Q-24,32 0,46 Q24,32 48,52 Q24,58 0,52 Q-24,58 -48,52Z" fill="#8a8f99" stroke="#111" stroke-width="4"/>`;
    // boca
    const my = c.mustache ? 72 : 62;
    if (mouthOpen > .08) {
      const h = 8 + 34 * mouthOpen;
      s += `<ellipse cx="0" cy="${my + h / 2 - 8}" rx="${22 + 6 * mouthOpen}" ry="${h / 2}" fill="#5a1620" stroke="#111" stroke-width="5"/><ellipse cx="0" cy="${my + h - 12}" rx="${12}" ry="${Math.max(2, h / 6)}" fill="#e2566b"/>`;
    } else {
      const m = E.mouth;
      if (m === 'smile') s += `<path d="M-34,${my - 6} Q0,${my + 30} 34,${my - 6} Q0,${my + 8} -34,${my - 6}Z" fill="#5a1620" stroke="#111" stroke-width="5" stroke-linejoin="round"/>`;
      else if (m === 'o') s += `<ellipse cx="0" cy="${my + 8}" rx="18" ry="24" fill="#5a1620" stroke="#111" stroke-width="5"/>`;
      else if (m === 'frown') s += `<path d="M-30,${my + 12} Q0,${my - 12} 30,${my + 12}" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      else if (m === 'wave') s += `<path d="M-30,${my + 4} q10,-10 20,0 t20,0 t20,0" stroke="#111" stroke-width="6" fill="none" stroke-linecap="round"/>`;
      else if (m === 'smirk') s += `<path d="M-26,${my + 4} Q10,${my + 14} 32,${my - 10}" stroke="#111" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      else s += `<path d="M-24,${my + 4} L24,${my + 4}" stroke="#111" stroke-width="7" stroke-linecap="round"/>`;
    }
    if (E.sweat) s += `<path d="M118,-90 q14,26 0,36 q-14,-10 0,-36Z" fill="#7cc7ff" stroke="#111" stroke-width="4"/>`;
    return s;
  }

  // a: {who, x, y, s, pose, pose2, k(mezcla), expr, talk(0-1), look, flip, walk, jump, hold(svg)}
  function character(a, t) {
    const c = CAST[a.who];
    let P = POSES[a.pose] || POSES.idle;
    if (a.pose2) P = mixPose(P, POSES[a.pose2], ease(a.k ?? 0));
    P = { ...P };
    const ph = t * 2 * Math.PI;
    let bob = Math.sin(ph * 1.1 + (a.seed || 0)) * 5;
    if (a.walk) {
      const w = Math.sin(ph * 1.8);
      P.ll1 = -22 * w; P.ll2 = 18 * Math.max(0, w); P.rl1 = 22 * w; P.rl2 = 18 * Math.max(0, -w);
      if (a.pose === 'idle') { P.la1 = 20 * w - 8; P.ra1 = -20 * w + 8; }
      bob = Math.abs(Math.cos(ph * 1.8)) * -14;
    }
    if (a.talk > .1 && !a.walk) { P.ra1 += Math.sin(ph * 2.3) * 6; P.la1 -= Math.sin(ph * 1.7) * 4; }
    const jump = a.jump ? -Math.abs(Math.sin(ph * 1.6)) * 70 : 0;
    const hipY = -300, shY = -560, headY = -760;
    let s = '';
    // sombra
    s += `<ellipse cx="0" cy="6" rx="${150 + jump * .4}" ry="26" fill="rgba(0,0,0,.28)"/>`;
    s += `<g transform="translate(0,${bob + jump})">`;
    const legs = [limb(-42, hipY, P.ll1, P.ll2, 160, 150, 13), limb(42, hipY, P.rl1, P.rl2, 160, 150, 13)];
    legs.forEach((l, i) => {
      s += `<path d="${l.d}" stroke="#111" stroke-width="${l.w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<ellipse cx="${l.x2 + (i ? 18 : -18)}" cy="${l.y2 - 4}" rx="34" ry="17" fill="#111"/>`;
    });
    // pantalón corto (cadera) y torso
    s += `<path d="M-92,${hipY - 40} L92,${hipY - 40} L84,${hipY + 18} L-84,${hipY + 18}Z" fill="${c.pants}" stroke="#111" stroke-width="6" stroke-linejoin="round"/>`;
    s += `<path d="M-100,${shY + 10} Q-110,${hipY - 20} -92,${hipY - 30} L92,${hipY - 30} Q110,${hipY - 20} 100,${shY + 10} Q0,${shY - 30} -100,${shY + 10}Z" fill="${c.shirt}" stroke="#111" stroke-width="7" stroke-linejoin="round"/>`;
    s += `<path d="M30,${shY + 6} Q96,${shY + 20} 92,${hipY - 34} L60,${hipY - 34} Q64,${shY + 60} 30,${shY + 6}Z" fill="${c.shirtDark}" opacity=".55"/>`;
    if (c.acc === 'stetho') s += `<path d="M-55,${shY + 4} Q-70,${shY + 170} 0,${shY + 190} Q70,${shY + 170} 55,${shY + 4}" fill="none" stroke="#333" stroke-width="9"/><circle cx="0" cy="${shY + 200}" r="20" fill="#9aa3b2" stroke="#111" stroke-width="5"/>`;
    if (c.tie) s += `<path d="M0,${shY - 4} l-16,30 l16,150 l16,-150Z" fill="${c.tie}" stroke="#111" stroke-width="5" stroke-linejoin="round"/>`;
    else s += `<path d="M-34,${shY - 6} L0,${shY + 40} L34,${shY - 6}" fill="#fff" stroke="#111" stroke-width="5" stroke-linejoin="round"/>`;
    if (a.who === 'luis') [0, 1, 2].forEach(i => s += `<circle cx="0" cy="${shY + 70 + i * 55}" r="7" fill="#f5d36b" stroke="#111" stroke-width="3"/>`);
    const arms = [limb(-92, shY + 24, P.la1, P.la2, 150, 140, 12), limb(92, shY + 24, P.ra1, P.ra2, 150, 140, 12)];
    arms.forEach(l => {
      s += `<path d="${l.d}" stroke="#111" stroke-width="${l.w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      s += `<circle cx="${l.x2.toFixed(1)}" cy="${l.y2.toFixed(1)}" r="22" fill="#fff" stroke="#111" stroke-width="6"/>`;
    });
    if (a.hold) { const hx = (arms[0].x2 + arms[1].x2) / 2, hy = (arms[0].y2 + arms[1].y2) / 2; s += `<g transform="translate(${hx},${hy})">${a.hold}</g>`; }
    if (a.holdR) s += `<g transform="translate(${arms[1].x2},${arms[1].y2})">${a.holdR}</g>`;
    // cabeza
    const tilt = (a.tilt || 0) + Math.sin(ph * .9 + (a.seed || 0)) * 2;
    s += `<g transform="translate(0,${headY}) rotate(${tilt})">`;
    s += `<rect x="-26" y="120" width="52" height="60" fill="#fff" stroke="#111" stroke-width="6"/>`;
    s += `<ellipse cx="0" cy="0" rx="172" ry="160" fill="${c.skin}" stroke="#111" stroke-width="8"/>`;
    s += `<path d="M100,-110 Q170,-40 150,70" stroke="#d9dde6" stroke-width="22" fill="none" stroke-linecap="round" opacity=".9"/>`;
    s += `<ellipse cx="-172" cy="10" rx="20" ry="34" fill="#fff" stroke="#111" stroke-width="6"/><ellipse cx="172" cy="10" rx="20" ry="34" fill="#fff" stroke="#111" stroke-width="6"/>`;
    if (c.earrings) s += `<circle cx="-172" cy="54" r="10" fill="#f2c14e" stroke="#111" stroke-width="3"/><circle cx="172" cy="54" r="10" fill="#f2c14e" stroke="#111" stroke-width="3"/>`;
    if (c.hair === 'gray') s += `<path d="M-150,-70 Q-180,-150 -110,-150 Q-150,-110 -120,-96Z M150,-70 Q180,-150 110,-150 Q150,-110 120,-96Z" fill="#b7bcc6" stroke="#111" stroke-width="5"/><path d="M-30,-158 q20,-40 50,-10 q10,-30 30,-4" stroke="#111" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    if (c.hair === 'black') s += `<path d="M-160,-50 Q-175,-175 0,-165 Q175,-175 160,-50 Q120,-130 40,-118 Q60,-150 0,-128 Q-90,-140 -160,-50Z" fill="#1d1d24" stroke="#111" stroke-width="6"/>`;
    if (c.hair === 'bald') s += `<path d="M-60,-140 Q0,-170 60,-140" stroke="#e8ebf1" stroke-width="16" fill="none" stroke-linecap="round"/>`;
    if (c.hair === 'bun') s += `<path d="M-168,-20 Q-170,-170 0,-168 Q170,-170 168,-20 Q140,-120 0,-120 Q-140,-120 -168,-20Z" fill="${c.hairColor || '#4a2c20'}" stroke="#111" stroke-width="6"/><circle cx="0" cy="-190" r="52" fill="${c.hairColor || '#4a2c20'}" stroke="#111" stroke-width="6"/>`;
    if (c.hat === 'fire') s += `<path d="M-185,-60 Q-180,-230 0,-235 Q180,-230 185,-60 Z" fill="#d6332f" stroke="#111" stroke-width="7"/><path d="M-230,-55 L230,-55 L215,-20 L-215,-20Z" fill="#b3221f" stroke="#111" stroke-width="7"/><rect x="-40" y="-205" width="80" height="70" rx="10" fill="#f2c14e" stroke="#111" stroke-width="5"/>`;
    if (c.hat === 'police') s += `<path d="M-175,-80 Q-180,-190 0,-200 Q180,-190 175,-80Z" fill="#1d3566" stroke="#111" stroke-width="7"/><path d="M-185,-85 L185,-85 L200,-45 L-200,-45Z" fill="#111"/><circle cx="0" cy="-130" r="24" fill="#f2c14e" stroke="#111" stroke-width="5"/>`;
    if (c.hat === 'sailor') s += `<path d="M-170,-90 Q-170,-190 0,-195 Q170,-190 170,-90Z" fill="#f4f6fa" stroke="#111" stroke-width="7"/><path d="M-185,-95 L185,-95 L190,-60 L-190,-60Z" fill="#1d3566" stroke="#111" stroke-width="6"/><path d="M-70,-150 L70,-150" stroke="#f2c14e" stroke-width="10"/>`;
    s += face(c, a.expr || 'neutral', a.talk || 0, a.look || 0, a.blink);
    s += `</g></g>`;
    const sc = a.s || 1;
    return `<g transform="translate(${a.x},${a.y}) scale(${(a.flip ? -1 : 1) * sc},${sc})">${s}</g>`;
  }

  // ---------- Atrezo
  const PROPS = {
    bandera: (cols) => `<g><rect x="-6" y="-260" width="12" height="260" fill="#555" stroke="#111" stroke-width="4"/><g transform="translate(6,-255)">${cols.map((c,i)=>`<rect x="0" y="${i*40}" width="180" height="40" fill="${c}"/>`).join('')}<rect width="180" height="${cols.length*40}" fill="none" stroke="#111" stroke-width="6"/></g></g>`,
    sobre: (txt) => `<g transform="rotate(-6)"><rect x="-110" y="-75" width="220" height="150" rx="10" fill="#fdfaf2" stroke="#111" stroke-width="6"/><path d="M-110,-75 L0,10 L110,-75" fill="none" stroke="#111" stroke-width="6"/><text x="0" y="55" text-anchor="middle" font-size="26" font-weight="900" fill="#2fae7d">${txt}</text></g>`,
    carta: (txt = 'DESPIDO') => `<g transform="rotate(-8)"><rect x="-95" y="-125" width="190" height="240" rx="10" fill="#fdfaf2" stroke="#111" stroke-width="6"/><rect x="-70" y="-95" width="140" height="34" rx="6" fill="#d33b43"/><text x="0" y="-70" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">${txt}</text>${[0,1,2,3,4].map(i=>`<rect x="-70" y="${-40+i*30}" width="${140-(i%2)*40}" height="10" rx="5" fill="#c9ccd4"/>`).join('')}</g>`,
    contrato: () => `<g transform="rotate(6)"><rect x="-100" y="-130" width="200" height="250" rx="10" fill="#fdfaf2" stroke="#111" stroke-width="6"/><text x="0" y="-80" text-anchor="middle" font-size="30" font-weight="900" fill="#111">CONTRATO</text>${[0,1,2,3].map(i=>`<rect x="-72" y="${-50+i*30}" width="144" height="10" rx="5" fill="#c9ccd4"/>`).join('')}<path d="M-70,90 l140,0" stroke="#111" stroke-width="4" stroke-dasharray="10 8"/></g>`,
    boli: () => `<g transform="rotate(-40)"><rect x="-10" y="-90" width="20" height="120" rx="6" fill="#2b5fd9" stroke="#111" stroke-width="5"/><path d="M-10,30 L0,58 L10,30Z" fill="#f2c14e" stroke="#111" stroke-width="4"/></g>`,
    ticket: (txt) => `<g><rect x="-120" y="-60" width="240" height="120" rx="14" fill="#f2c14e" stroke="#111" stroke-width="6"/><text x="0" y="-8" text-anchor="middle" font-size="44" font-weight="900" fill="#111">${txt}</text><text x="0" y="36" text-anchor="middle" font-size="24" font-weight="800" fill="#111">EN EL PARO</text></g>`,
  };

  // número con volumen (extruido)
  function bigText(txt, x, y, size, col, colDark, k = 1, rot = 0) {
    const fit = Math.min(1, 860 / (String(txt).length * size * .62));
    const sc = back(k) * fit;
    let s = `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})" font-weight="900" font-size="${size}" text-anchor="middle" font-family="Inter,Arial,sans-serif">`;
    for (let i = 14; i > 0; i -= 2) s += `<text x="${i * .7}" y="${i}" fill="${colDark}" stroke="${colDark}" stroke-width="10" stroke-linejoin="round">${txt}</text>`;
    s += `<text x="0" y="0" fill="${col}" stroke="#111" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`;
    return s;
  }

  function coinStack(x, y, n, k = 1) {
    let s = '';
    const m = Math.round(n * clamp(k));
    for (let i = 0; i < m; i++) s += `<g transform="translate(${x},${y - i * 22})"><ellipse cx="0" cy="10" rx="70" ry="22" fill="#c98f1c" stroke="#111" stroke-width="5"/><rect x="-70" y="-8" width="140" height="18" fill="#c98f1c"/><ellipse cx="0" cy="-8" rx="70" ry="22" fill="#f5c542" stroke="#111" stroke-width="5"/><text x="0" y="0" text-anchor="middle" font-size="26" font-weight="900" fill="#c98f1c">€</text></g>`;
    return s;
  }

  // ---------- Escenarios (fondos con volumen falso: suelo en perspectiva, luz y sombras)
  function floor(y, c1, c2, lines = '#0002') {
    let s = `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="url(#fl)"/>`;
    s += `<defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
    for (let i = -8; i <= 8; i++) s += `<line x1="${W / 2 + i * 60}" y1="${y}" x2="${W / 2 + i * 260}" y2="${H}" stroke="${lines}" stroke-width="3"/>`;
    for (let j = 1; j < 8; j++) { const yy = y + (H - y) * Math.pow(j / 8, 1.8); s += `<line x1="0" y1="${yy}" x2="${W}" y2="${yy}" stroke="${lines}" stroke-width="3"/>`; }
    return s;
  }
  const SCENES = {
    oficina: (t) => {
      let s = `<rect width="${W}" height="${H}" fill="#e7d3b0"/>`;
      s += `<rect x="0" y="0" width="${W}" height="1050" fill="url(#ow)"/><defs><linearGradient id="ow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9c29b"/><stop offset=".5" stop-color="#ecdcbf"/><stop offset="1" stop-color="#d4bc93"/></linearGradient></defs>`;
      s += `<g transform="translate(560,170)"><rect width="440" height="560" rx="12" fill="#1b2a4a" stroke="#5a4630" stroke-width="22"/>${[0,1,2,3,4,5].map(i=>`<rect x="${30+i*68}" y="${300-((i*137)%180)}" width="50" height="${260+((i*137)%180)}" fill="#26375e"/>`).join('')}${[...Array(16)].map((_,i)=>`<rect x="${44+(i*53)%360}" y="${340+(i*71)%180}" width="14" height="18" fill="#ffd77a" opacity=".8"/>`).join('')}<line x1="220" y1="0" x2="220" y2="560" stroke="#5a4630" stroke-width="14"/></g>`;
      s += `<rect x="80" y="260" width="300" height="200" rx="8" fill="#fff" stroke="#5a4630" stroke-width="10"/><path d="M110,420 L170,360 L220,390 L290,300 L350,330" stroke="#d33b43" stroke-width="12" fill="none" stroke-linecap="round"/>`;
      s += floor(1050, '#8a5a35', '#5d3a20', '#0003');
      s += `<rect x="0" y="1035" width="${W}" height="24" fill="#5a4630"/>`;
      return s;
    },
    casa: () => {
      let s = `<rect width="${W}" height="${H}" fill="#9fd0c7"/><rect width="${W}" height="1080" fill="url(#cw)"/><defs><linearGradient id="cw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b6e0d8"/><stop offset="1" stop-color="#7fb8ae"/></linearGradient></defs>`;
      s += `<g transform="translate(120,210)"><rect width="300" height="340" rx="16" fill="#fff" stroke="#111" stroke-width="7"/><rect width="300" height="80" rx="16" fill="#d33b43" stroke="#111" stroke-width="7"/><text x="150" y="58" text-anchor="middle" font-size="44" font-weight="900" fill="#fff">2027</text>${[...Array(20)].map((_,i)=>`<rect x="${22+(i%5)*56}" y="${100+Math.floor(i/5)*56}" width="44" height="40" rx="6" fill="#eef1f6"/>`).join('')}</g>`;
      s += `<g transform="translate(640,260)"><rect width="320" height="240" rx="10" fill="#f6e7c8" stroke="#6b4a2b" stroke-width="14"/><circle cx="110" cy="120" r="50" fill="#f2c14e"/><path d="M0,240 L120,130 L200,200 L260,150 L320,220 L320,240Z" fill="#5fa86b"/></g>`;
      s += floor(1080, '#c9925d', '#9b6a3e', '#0002');
      s += `<g transform="translate(540,1240)"><rect x="-470" y="-160" width="940" height="200" rx="60" fill="#e07a3c" stroke="#111" stroke-width="8"/><rect x="-500" y="-60" width="1000" height="150" rx="50" fill="#f08c4d" stroke="#111" stroke-width="8"/></g>`;
      return s;
    },
    empleo: () => {
      let s = `<rect width="${W}" height="${H}" fill="#dfe9e2"/><rect width="${W}" height="1000" fill="#cfe1d6"/>`;
      s += `<g transform="translate(140,150)"><rect width="800" height="150" rx="20" fill="#2fae7d" stroke="#111" stroke-width="8"/><text x="400" y="98" text-anchor="middle" font-size="64" font-weight="900" fill="#fff">OFICINA DE EMPLEO</text></g>`;
      s += `<g transform="translate(120,380)">${[0,1,2].map(i=>`<rect x="${i*290}" y="0" width="230" height="300" rx="10" fill="#ffffff" stroke="#9fb8a9" stroke-width="8"/><rect x="${i*290+30}" y="40" width="170" height="20" rx="10" fill="#cfe1d6"/><rect x="${i*290+30}" y="80" width="120" height="20" rx="10" fill="#cfe1d6"/>`).join('')}</g>`;
      s += floor(1000, '#b9c7bf', '#8fa197', '#0002');
      return s;
    },
    camino: (t) => {
      let s = `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9f5a"/><stop offset=".55" stop-color="#ffd59a"/><stop offset="1" stop-color="#ffe9c4"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sk)"/>`;
      s += `<circle cx="760" cy="520" r="140" fill="#fff3c9" opacity=".9"/>`;
      s += `<path d="M0,820 Q200,700 420,800 T860,760 T1080,800 L1080,1000 L0,1000Z" fill="#9cc27a"/><path d="M0,900 Q260,820 540,900 T1080,880 L1080,1100 L0,1100Z" fill="#7bab5a"/>`;
      s += `<rect x="0" y="980" width="${W}" height="${H - 980}" fill="#6f9a4c"/>`;
      s += `<path d="M470,980 L610,980 L1000,${H} L80,${H}Z" fill="#d9b98a"/><path d="M540,990 L540,${H}" stroke="#fff" stroke-width="10" stroke-dasharray="40 50" opacity=".7"/>`;
      return s;
    },
    escenario: () => {
      let s = `<defs><radialGradient id="sp" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#2a3f6e"/><stop offset="1" stop-color="#0b1424"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#sp)"/>`;
      s += `<path d="M380,0 L700,0 L1000,1500 L80,1500Z" fill="#fff" opacity=".06"/>`;
      s += `<ellipse cx="540" cy="1470" rx="460" ry="90" fill="#1c2a4a"/><ellipse cx="540" cy="1450" rx="460" ry="90" fill="#2c3e66" stroke="#111" stroke-width="6"/>`;
      return s;
    },
  };

  function signpost(x, y, txt, sub, col, k) {
    const sc = back(k);
    return `<g transform="translate(${x},${y}) scale(${sc})"><rect x="-14" y="-380" width="28" height="380" fill="#6b4a2b" stroke="#111" stroke-width="5"/><g transform="translate(0,-400)"><path d="M-150,-90 L130,-90 L180,0 L130,90 L-150,90Z" fill="${col}" stroke="#111" stroke-width="8" stroke-linejoin="round"/><text x="0" y="20" text-anchor="middle" font-size="96" font-weight="900" fill="#fff" stroke="#111" stroke-width="8" paint-order="stroke">${txt}</text><text x="0" y="68" text-anchor="middle" font-size="28" font-weight="800" fill="#111">${sub}</text></g></g>`;
  }

  window.MUNECOS = { W, H, lerp, clamp, ease, back, character, SCENES, PROPS, bigText, coinStack, signpost };
})();
