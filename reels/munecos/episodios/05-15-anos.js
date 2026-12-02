window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, PROPS: P, bigText: B, coinStack, clamp } = M; return [
 { scene: S.empleo, close: { x: 330, y: 880, z: 1.7 },
   fg: (u, h, t) => C({ who: 'carmen', x: 770, y: 1330, s: .72, pose: 'idle', pose2: 'point', k: u / .5, expr: 'neutral' }, t)
     + `<rect x="520" y="1180" width="560" height="260" fill="#f6f1e6" stroke="#111" stroke-width="8"/><rect x="500" y="1160" width="600" height="40" rx="8" fill="#2fae7d" stroke="#111" stroke-width="6"/>`
     + C({ who: 'luis', x: 310, y: 1620, s: .84, pose: h ? 'shock' : 'hold', expr: h ? 'shocked' : 'happy', hold: h ? '' : P.sobre('PENSIÓN'), look: 1 }, t),
   hud: (u, h) => h ? B('½', 540, 520, 300, '#ff6b6b', '#a8323a', (u - 0) / .3, -6) : '' },
 { scene: S.escenario, close: { x: 700, y: 900, z: 1.3 },
   fg: (u, h, t) => `<g transform="translate(300,1400) scale(1.5)">${coinStack(0, 0, 10, 1)}</g><g transform="translate(300,1400) scale(1.5)" opacity=".25">${''}</g>` + C({ who: 'luis', x: 740, y: 1650, s: .84, pose: 'shrug', expr: 'sad', look: -1 }, t),
   hud: (u, h) => B('50 %', 540, 470, 230, '#ffc24b', '#b5801f', (u - .3) / .5, -4) + (h ? B('A LOS 67 (2027)', 540, 650, 110, '#fff', '#6b7790', (u) / .5) : '') },
 { scene: S.casa, close: { x: 560, y: 840, z: 1.4 },
   fg: (u, h, t) => C({ who: 'luis', x: 560, y: 1580, s: .9, pose: 'idle', pose2: 'think', k: u / .5, expr: h ? 'worried' : 'neutral', look: -1 }, t),
   hud: (u, h) => B('2 DE 15', 540, 500, 190, '#5aa0ff', '#2a5fb0', (u - .3) / .5, 3) + (h ? B('EN LOS ÚLTIMOS 15', 540, 660, 80, '#fff', '#6b7790', u / .5) : '') },
 { scene: S.empleo, close: { x: 540, y: 880, z: 1.35 },
   fg: (u, h, t) => C({ who: 'carmen', x: 300, y: 1600, s: .8, pose: 'point', expr: 'happy', talk: 0 }, t) + C({ who: 'luis', x: 780, y: 1620, s: .84, pose: h ? 'cheer' : 'idle', jump: h, expr: 'happy', look: -1 }, t),
   hud: (u, h) => B('936 €', 540, 500, 210, '#34c791', '#1f7f5a', (u - .3) / .5, -3) + B('/MES EN 2026', 540, 640, 90, '#fff', '#6b7790', (u - .6) / .5) },
 { scene: S.oficina, close: { x: 600, y: 900, z: 1.3 },
   fg: (u, h, t) => C({ who: 'luis', x: 640, y: 1640, s: .86, pose: 'point', expr: 'smug', look: -1 }, t),
   hud: (u) => B('GUÁRDATELO', 540, 560, 140, '#ffc24b', '#b5801f', (u - .2) / .5, -3) + `<text x="540" y="700" text-anchor="middle" font-size="56" font-weight="900" fill="#fff" stroke="#111" stroke-width="10" paint-order="stroke">jubilometro.com</text>` },
]; });
