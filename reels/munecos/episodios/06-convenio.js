window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, PROPS: P, bigText: B, coinStack } = M; return [
 { scene: S.casa, close: { x: 560, y: 840, z: 1.6 },
   fg: (u, h, t) => C({ who: 'luis', x: 560, y: 1580, s: .9, pose: h ? 'shrug' : 'idle', expr: h ? 'smug' : 'sad', look: h ? 0 : -1 }, t),
   hud: (u, h) => h ? B('¿CÓMO?', 540, 520, 180, '#ffc24b', '#b5801f', u / .3, -5) : B('SIN PARO', 540, 520, 160, '#ff6b6b', '#a8323a', (u - .2) / .4, 4) },
 { scene: S.oficina, close: { x: 760, y: 900, z: 1.6 },
   fg: (u, h, t) => `<g transform="translate(540,1330)"><rect x="-320" y="0" width="640" height="40" rx="8" fill="#6b4a2b" stroke="#111" stroke-width="6"/></g><g transform="translate(540,1250)">${P.contrato()}</g>`
     + C({ who: 'carmen', x: 260, y: 1640, s: .84, pose: 'point', expr: 'happy' }, t) + C({ who: 'luis', x: 820, y: 1640, s: .84, pose: 'idle', pose2: 'hold', k: u / .5, hold: P.boli(), expr: 'happy', look: -1 }, t),
   hud: (u) => B('CONVENIO ESPECIAL', 540, 480, 96, '#34c791', '#1f7f5a', (u - .2) / .5, -2) },
 { scene: S.escenario, close: { x: 700, y: 900, z: 1.3 },
   fg: (u, h, t) => `<g transform="translate(300,1400) scale(1.5)">${coinStack(0, 0, 7, u / 1.2)}</g>` + C({ who: 'luis', x: 740, y: 1650, s: .84, pose: 'think', expr: 'neutral', look: -1 }, t),
   hud: (u, h) => B('392 €', 540, 470, 230, '#ffc24b', '#b5801f', (u - .3) / .5, -4) + (h ? B('AL MES', 540, 640, 100, '#fff', '#6b7790', u / .5) : '') },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(230, 1150, '15', 'MÍNIMO', '#5aa0ff', (u - .2) / .5) + M.signpost(560, 1120, '37', 'EL 100 %', '#34c791', (u - .8) / .5) + M.signpost(880, 1160, '38½', 'A LOS 65', '#ffc24b', (u - 1.4) / .5)
     + C({ who: 'luis', x: 140 + Math.min(u / d, 1) * 400, y: 1720, s: .78, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 { scene: S.oficina, close: { x: 600, y: 900, z: 1.3 },
   fg: (u, h, t) => C({ who: 'luis', x: 640, y: 1640, s: .86, pose: 'point', expr: 'smug', look: -1 }, t),
   hud: (u) => B('GUÁRDATELO', 540, 560, 140, '#ffc24b', '#b5801f', (u - .2) / .5, -3) + `<text x="540" y="700" text-anchor="middle" font-size="56" font-weight="900" fill="#fff" stroke="#111" stroke-width="10" paint-order="stroke">jubilometro.com</text>` },
]; });
