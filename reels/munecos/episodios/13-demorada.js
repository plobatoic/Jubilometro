window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B, coinStack } = M; return [
 { scene: S.escenario, close: { x: 700, y: 900, z: 1.5 },
   fg: (u, h, t) => `<g transform="translate(260,1400) scale(1.5)">${coinStack(0, 0, 12, u / 1.2)}</g>` + C({ who: 'luis', x: 720, y: 1660, s: .84, pose: h ? 'cheer' : 'idle', jump: h, expr: h ? 'happy' : 'smug', look: -1 }, t),
   hud: (u) => B('13.500 €', 540, 480, 200, '#34c791', '#1f7f5a', (u - .3) / .4, -4) },
 { scene: S.oficina, close: { x: 560, y: 880, z: 1.5 },
   fg: (u, h, t) => MESA + C({ who: 'luis', x: 560, y: 1640, s: .88, pose: 'hold', expr: 'happy' }, t),
   hud: (u) => B('JUBILACIÓN DEMORADA', 540, 480, 88, '#ffc24b', '#b5801f', (u - .2) / .4, -2) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(300, 1180, '+4 %', 'PARA SIEMPRE', '#34c791', (u - .2) / .5) + M.signpost(790, 1240, '€', '4.800 – 13.500 €', '#ffc24b', (u - d * .45) / .5) + C({ who: 'luis', x: 540, y: 1720, s: .8, pose: 'shrug', expr: 'happy' }, t) },
 { scene: S.oficina, close: { x: 560, y: 880, z: 1.5 },
   fg: (u, h, t) => C({ who: 'luis', x: 560, y: 1640, s: .88, pose: h ? 'stop' : 'shrug', expr: h ? 'worried' : 'happy' }, t),
   hud: (u, h) => h ? B('MÍNIMO 2 AÑOS', 540, 500, 130, '#ff6b6b', '#a8323a', u / .3, 3) : B('O MIXTA', 540, 500, 170, '#5aa0ff', '#2a5fb0', (u - .2) / .4, -3) },
 CTA(M),
]; });
