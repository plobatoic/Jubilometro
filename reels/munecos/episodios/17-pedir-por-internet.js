window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B } = M;
 const PANT = (txt, col) => `<g transform="translate(540,1250)"><rect x="-200" y="-150" width="400" height="260" rx="20" fill="#1b2a4a" stroke="#111" stroke-width="10"/><rect x="-175" y="-125" width="350" height="210" rx="10" fill="${col}"/><text x="0" y="0" text-anchor="middle" font-size="40" font-weight="900" fill="#fff">${txt}</text><rect x="-240" y="110" width="480" height="30" rx="10" fill="#8a8f99" stroke="#111" stroke-width="6"/></g>`;
 return [
 { scene: S.casa, close: { x: 560, y: 840, z: 1.5 },
   fg: (u, h, t) => C({ who: 'luis', x: 560, y: 1580, s: .9, pose: h ? 'cheer' : 'hold', jump: h, hold: h ? '' : M.PROPS.sobre('ENVIADA'), expr: h ? 'happy' : 'smug' }, t),
   hud: (u, h) => h ? B('SIN CITA', 540, 500, 180, '#34c791', '#1f7f5a', u / .3, -4) : B('DESDE EL SOFÁ', 540, 500, 150, '#ffc24b', '#b5801f', (u - .2) / .4, 3) },
 { scene: S.casa, close: { x: 540, y: 1100, z: 1.4 },
   fg: (u, h, t) => PANT('SOLICITUD', '#2fae7d') + C({ who: 'luis', x: 840, y: 1640, s: .78, pose: 'point', pose2: 'pointL', k: 1, expr: 'happy', look: -1 }, t),
   hud: (u) => B('2 FORMAS', 540, 480, 190, '#5aa0ff', '#2a5fb0', (u - .2) / .4, -3) },
 { scene: S.casa, close: { x: 540, y: 1100, z: 1.4 },
   fg: (u, h, t) => PANT('CLAVE · DNIe', '#3d7ee0') + C({ who: 'luis', x: 840, y: 1640, s: .78, pose: 'hold', expr: 'happy', look: -1 }, t),
   hud: (u) => B('1 · CON CERTIFICADO', 540, 480, 100, '#5aa0ff', '#2a5fb0', (u - .2) / .4, -2) },
 { scene: S.casa, close: { x: 760, y: 860, z: 1.6 },
   fg: (u, h, t) => PANT('📷 SELFI', '#b8323a') + C({ who: 'luis', x: 840, y: 1640, s: .78, pose: 'cheer', expr: 'smug', look: -1 }, t),
   hud: (u) => B('2 · SIN CERTIFICADO', 540, 480, 100, '#34c791', '#1f7f5a', (u - .2) / .4, 2) + B('CORREO + FOTO + SELFI', 540, 620, 80, '#fff', '#6b7790', (u - .6) / .4) },
 CTA(M),
]; });
