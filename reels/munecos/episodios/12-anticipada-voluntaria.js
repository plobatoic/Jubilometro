window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B, coinStack, clamp } = M; return [
 { scene: S.escenario, close: { x: 700, y: 900, z: 1.5 },
   fg: (u, h, t) => `<g transform="translate(260,1400) scale(1.5)">${coinStack(0, 0, 10 - Math.round(2 * clamp((u - .6) / 1)), 1)}</g>` + C({ who: 'luis', x: 720, y: 1660, s: .84, pose: h ? 'shock' : 'cheer', jump: !h, expr: h ? 'shocked' : 'happy', look: -1 }, t),
   hud: (u, h) => h ? B('−21 %', 540, 470, 230, '#ff6b6b', '#a8323a', u / .3, -5) + B('PARA SIEMPRE', 540, 640, 96, '#fff', '#6b7790', (u - .3) / .4) : B('2 AÑOS ANTES', 540, 470, 140, '#34c791', '#1f7f5a', (u - .2) / .4, 3) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(700, 1180, '35', 'AÑOS COTIZADOS', '#34c791', (u - .3) / .5) + C({ who: 'luis', x: 140 + Math.min(u / d, 1) * 360, y: 1720, s: .8, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 { scene: S.escenario, close: { x: 640, y: 900, z: 1.3 },
   fg: (u, h, t) => C({ who: 'luis', x: 540, y: 1660, s: .84, pose: 'think', expr: 'worried' }, t),
   hud: (u) => B('2,81 % → 21 %', 540, 470, 150, '#ff6b6b', '#a8323a', (u - .3) / .4, -3) + B('DE RECORTE', 540, 630, 96, '#fff', '#6b7790', (u - .7) / .4) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(300, 1180, '65', 'EDAD MÍNIMA', '#5aa0ff', (u - .2) / .5) + M.signpost(790, 1240, '63', 'CON 38 AÑOS Y 6 MESES', '#34c791', (u - d * .45) / .5) + C({ who: 'luis', x: 120 + Math.min(u / d, 1) * 420, y: 1700, s: .8, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 CTA(M),
]; });
