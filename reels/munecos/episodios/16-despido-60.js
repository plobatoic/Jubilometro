window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B } = M; return [
 { scene: S.oficina, close: { x: 790, y: 880, z: 1.6 },
   fg: (u, h, t, d, env) => C({ who: 'jefe', x: 300, y: 1560, s: .82, pose: 'point', holdR: M.PROPS.carta(), expr: 'angry' }, t) + C({ who: 'luis', x: 790, y: 1600, s: .86, pose: h ? 'point' : 'shock', expr: h ? 'smug' : 'shocked', look: -1 }, t),
   hud: (u, h) => h ? B('3 PASOS', 540, 500, 200, '#34c791', '#1f7f5a', u / .3, -4) : B('60 AÑOS', 540, 500, 170, '#ff6b6b', '#a8323a', (u - .2) / .4, 4) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(700, 1180, '1', 'PARO · HASTA 2 AÑOS', '#5aa0ff', (u - .3) / .5) + C({ who: 'luis', x: 140 + Math.min(u / d, 1) * 360, y: 1720, s: .8, pose: 'idle', walk: u < d * .85, expr: 'neutral', look: 1 }, t) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(700, 1180, '2', 'SUBSIDIO +52 · 480 €', '#ffc24b', (u - .3) / .5) + C({ who: 'luis', x: 140 + Math.min(u / d, 1) * 360, y: 1720, s: .8, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(700, 1180, '3', 'JUBILACIÓN', '#34c791', (u - .3) / .5) + C({ who: 'luis', x: 140 + Math.min(u / d, 1) * 360, y: 1720, s: .8, pose: u > d * .85 ? 'cheer' : 'idle', jump: u > d * .85, walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 CTA(M),
]; });
