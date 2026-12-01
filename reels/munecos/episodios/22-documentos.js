window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B, PROPS: P } = M;
 const PILA = (n) => [...Array(n)].map((_, i) => `<g transform="translate(${(i % 2) * 8},${-i * 14}) rotate(${(i * 37) % 9 - 4})"><rect x="-110" y="-70" width="220" height="140" rx="8" fill="#fdfaf2" stroke="#111" stroke-width="5"/></g>`).join('');
 return [
 { scene: S.empleo, close: { x: 330, y: 880, z: 1.6 },
   fg: (u, h, t) => C({ who: 'carmen', x: 770, y: 1330, s: .72, pose: 'shrug', expr: 'happy' }, t) + MOSTRADOR + C({ who: 'luis', x: 310, y: 1620, s: .84, pose: 'hold', hold: `<g transform="translate(0,-60)">${PILA(12)}</g>`, expr: h ? 'shocked' : 'worried', look: 1 }, t),
   hud: (u, h) => h ? B('SOLO 3', 540, 500, 220, '#34c791', '#1f7f5a', u / .3, -4) : B('UNA CARPETA ENTERA', 540, 500, 110, '#ff6b6b', '#a8323a', (u - .2) / .4, 3) },
 { scene: S.escenario, close: { x: 640, y: 900, z: 1.3 },
   fg: (u, h, t) => C({ who: 'luis', x: 540, y: 1660, s: .84, pose: 'cheer', expr: 'happy' }, t),
   hud: (u) => B('1 · DNI', 540, 420, 130, '#5aa0ff', '#2a5fb0', (u - .2) / .4) + B('2 · CUENTA BANCARIA', 540, 560, 90, '#ffc24b', '#b5801f', (u - .9) / .4) + B('3 · SOLICITUD', 540, 690, 110, '#34c791', '#1f7f5a', (u - 1.6) / .4) },
 { scene: S.empleo, close: { x: 760, y: 900, z: 1.6 },
   fg: (u, h, t) => C({ who: 'carmen', x: 300, y: 1600, s: .8, pose: 'point', expr: 'happy' }, t) + C({ who: 'luis', x: 780, y: 1620, s: .84, pose: 'idle', expr: 'happy', look: -1 }, t),
   hud: (u) => B('TUS COTIZACIONES', 540, 480, 120, '#5aa0ff', '#2a5fb0', (u - .2) / .4) + B('YA LAS TIENEN', 540, 620, 100, '#fff', '#6b7790', (u - .6) / .4) },
 { scene: S.oficina, close: { x: 560, y: 880, z: 1.5 },
   fg: (u, h, t) => C({ who: 'luis', x: 560, y: 1640, s: .88, pose: 'think', expr: 'neutral' }, t),
   hud: (u) => B('SEGÚN TU CASO', 540, 480, 140, '#ffc24b', '#b5801f', (u - .2) / .4, -3) + `<text x="540" y="610" text-anchor="middle" font-size="44" font-weight="900" fill="#fff" stroke="#111" stroke-width="9" paint-order="stroke">LIBRO DE FAMILIA · DESPIDO</text><text x="540" y="670" text-anchor="middle" font-size="44" font-weight="900" fill="#fff" stroke="#111" stroke-width="9" paint-order="stroke">DISCAPACIDAD · EXTRANJERO</text>` },
 CTA(M),
]; });
