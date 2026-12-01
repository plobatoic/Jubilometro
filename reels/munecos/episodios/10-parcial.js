window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B, coinStack } = M; return [
 { scene: S.oficina, close: { x: 540, y: 880, z: 1.5 },
   fg: (u, h, t) => MESA + C({ who: 'luis', x: 540, y: 1640, s: .88, pose: h ? 'cheer' : 'hold', jump: h, expr: 'happy' }, t),
   hud: (u, h) => B('½ JORNADA', 540, 470, 150, '#5aa0ff', '#2a5fb0', (u - .2) / .4, -3) + (h ? B('+ ½ PENSIÓN', 540, 640, 130, '#34c791', '#1f7f5a', u / .3, 3) : '') },
 { scene: S.escenario, close: { x: 640, y: 900, z: 1.3 },
   fg: (u, h, t) => `<g transform="translate(260,1400) scale(1.4)">${coinStack(0, 0, 6, u / 1)}</g>` + C({ who: 'luis', x: 720, y: 1660, s: .84, pose: 'point', pose2: 'pointL', k: 1, expr: 'happy', look: -1 }, t),
   hud: (u) => B('JUBILACIÓN PARCIAL', 540, 480, 96, '#ffc24b', '#b5801f', (u - .2) / .4, -2) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(250, 1160, '−3', 'AÑOS ANTES', '#5aa0ff', (u - .2) / .5) + M.signpost(560, 1120, '33', 'COTIZADOS', '#34c791', (u - .8) / .5) + M.signpost(880, 1160, '6', 'EN LA EMPRESA', '#ffc24b', (u - 1.4) / .5) + C({ who: 'luis', x: 140 + Math.min(u / d, 1) * 400, y: 1720, s: .78, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 { scene: S.oficina, close: { x: 790, y: 880, z: 1.6 },
   fg: (u, h, t) => C({ who: 'jefe', x: 300, y: 1620, s: .84, pose: 'hold', hold: M.PROPS.contrato(), expr: 'neutral' }, t) + C({ who: 'paco', x: 790, y: 1640, s: .84, pose: h ? 'cheer' : 'idle', jump: h, expr: 'happy', look: -1 }, t),
   hud: (u) => B('CONTRATO DE RELEVO', 540, 480, 92, '#ff6b6b', '#a8323a', (u - .2) / .4, -2) },
 CTA(M),
]; });
