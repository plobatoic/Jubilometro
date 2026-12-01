window.EPISODIO = hacerEpisodio(M => { const { character: C, SCENES: S, bigText: B } = M; return [
 { scene: S.casa, close: { x: 560, y: 840, z: 1.5 },
   fg: (u, h, t) => C({ who: 'carmen', x: 560, y: 1580, s: .9, pose: h ? 'cheer' : 'idle', jump: h, expr: 'happy' }, t),
   hud: (u, h) => h ? B('SIN RECORTE', 540, 500, 170, '#34c791', '#1f7f5a', u / .3, -4) : B('A LOS 56', 540, 500, 190, '#5aa0ff', '#2a5fb0', (u - .2) / .4, 3) },
 { scene: S.escenario, close: { x: 640, y: 900, z: 1.3 },
   fg: (u, h, t) => C({ who: 'carmen', x: 540, y: 1660, s: .84, pose: 'point', expr: 'happy' }, t),
   hud: (u) => B('2 VÍAS', 540, 480, 200, '#ffc24b', '#b5801f', (u - .2) / .4, -3) + B('0 % DE RECORTE', 540, 640, 100, '#fff', '#6b7790', (u - .6) / .4) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(300, 1180, '65 %', 'DISCAPACIDAD', '#5aa0ff', (u - .2) / .5) + M.signpost(790, 1240, '52', 'EDAD MÍNIMA', '#34c791', (u - d * .45) / .5) + C({ who: 'carmen', x: 120 + Math.min(u / d, 1) * 420, y: 1700, s: .8, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t) },
 { scene: S.camino, close: { x: 560, y: 1050, z: 1.12 },
   fg: (u, h, t, d) => M.signpost(300, 1180, '45 %', 'ENFERMEDADES DE LA LISTA', '#ffc24b', (u - .2) / .5) + M.signpost(790, 1240, '56', 'AÑOS', '#34c791', (u - d * .3) / .5) + C({ who: 'carmen', x: 120 + Math.min(u / d, 1) * 420, y: 1700, s: .8, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t),
   hud: (u, h) => h ? B('+11 ENFERMEDADES', 540, 480, 120, '#ff6b6b', '#a8323a', u / .3, -2) : '' },
 CTA(M),
]; });
