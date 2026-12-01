// Episodio: jubilación anticipada involuntaria. Un plano por párrafo de la locución,
// cada uno con un corte de cámara a mitad (plano general -> primer plano).
window.EPISODIO = function (p, u, d, t, M, env) {
  const { character: C, SCENES: S, PROPS: P, bigText: B, coinStack, signpost, clamp } = M;
  const half = u > d * 0.52;
  let scene = '', fg = '', hud = '', cam = { x: 540, y: 960, z: 1 }, sfx = [];
  const push = (k) => 1 + 0.06 * clamp(u / d);
  switch (p) {
    case 0: { // El jefe le da la carta de despido
      scene = S.oficina(t);
      fg += C({ who: 'jefe', x: 300, y: 1560, s: .82, pose: 'idle', pose2: 'point', k: u / .6, expr: 'angry', talk: env(t) * 1.1, holdR: P.carta(), seed: 1 }, t);
      fg += C({ who: 'luis', x: 790, y: 1600, s: .86, pose: 'idle', pose2: 'shock', k: (u - d * .5) / .3, expr: half ? 'shocked' : 'worried', look: -1, seed: 2 }, t);
      cam = half ? { x: 790, y: 900, z: 1.75 * push() } : { x: 540, y: 1000, z: push() };
      break;
    }
    case 1: { // Puedes adelantarla hasta 4 años
      scene = S.casa();
      const k = (u - .3) / .5;
      fg += C({ who: 'luis', x: 560, y: 1580, s: .9, pose: 'think', pose2: half ? 'cheer' : 'think', k: (u - d * .5) / .3, expr: half ? 'happy' : 'neutral', jump: half, look: half ? 0 : -1 }, t);
      hud += B('−4 AÑOS', 540, 520, 190, '#34c791', '#1f7f5a', k, -4);
      cam = half ? { x: 560, y: 820, z: 1.35 * push() } : { x: 540, y: 1000, z: push() };
      break;
    }
    case 2: { // 33 años cotizados + 6 meses en el paro
      scene = S.empleo();
      fg += C({ who: 'carmen', x: 760, y: 1330, s: .72, pose: 'idle', pose2: 'point', k: (u - .4) / .5, expr: 'happy', seed: 3 }, t);
      fg += `<g><rect x="520" y="1180" width="560" height="260" fill="#f6f1e6" stroke="#111" stroke-width="8"/><rect x="500" y="1160" width="600" height="40" rx="8" fill="#2fae7d" stroke="#111" stroke-width="6"/></g>`;
      fg += C({ who: 'luis', x: 290, y: 1620, s: .84, pose: 'hold', expr: half ? 'happy' : 'neutral', look: 1, hold: P.ticket('6 MESES'), seed: 4 }, t);
      fg += coinStack(640, 1150, 12, u / (d * .6));
      hud += B('33 AÑOS', 540, 500, 150, '#ffc24b', '#b5801f', (u - .2) / .5, 3);
      cam = half ? { x: 330, y: 1050, z: 1.5 * push() } : { x: 540, y: 960, z: push() };
      break;
    }
    case 3: { // Edad mínima 63, o 61 con 38 años y 6 meses
      scene = S.camino(t);
      fg += signpost(300, 1180, '63', 'EDAD MÍNIMA', '#5aa0ff', (u - .2) / .5);
      fg += signpost(790, 1240, '61', 'CON 38 AÑOS Y 6 MESES', '#34c791', (u - d * .45) / .5);
      const x = 120 + Math.min(u / d, 1) * 420;
      fg += C({ who: 'luis', x, y: 1700, s: .8, pose: 'idle', walk: u < d * .85, expr: 'happy', look: 1 }, t);
      cam = half ? { x: 560, y: 1050, z: 1.12 * push() } : { x: 540, y: 1000, z: push() };
      break;
    }
    case 4: { // Recorte de hasta el 30 %, para siempre
      scene = S.escenario();
      const n = 10 - Math.round(3 * clamp((u - .5) / 1.2));
      fg += `<g transform="translate(260,1380) scale(1.5)">${coinStack(0, 0, n, 1)}</g>`;
      fg += C({ who: 'luis', x: 720, y: 1660, s: .84, pose: 'idle', pose2: 'shock', k: (u - .4) / .3, expr: u > .5 ? 'shocked' : 'worried', look: -1 }, t);
      hud += B('−30 %', 540, 420, 230, '#ff6b6b', '#a8323a', (u - .3) / .5, -5);
      if (half) hud += B('PARA SIEMPRE', 540, 590, 96, '#ffffff', '#6b7790', (u - d * .52) / .4, 0);
      cam = half ? { x: 640, y: 1050, z: 1.15 * push() } : { x: 540, y: 1000, z: push() };
      break;
    }
    default: { // Guárdatelo antes de firmar nada
      scene = S.oficina(t);
      fg += `<g transform="translate(540,1330)"><rect x="-300" y="0" width="600" height="40" rx="8" fill="#6b4a2b" stroke="#111" stroke-width="6"/></g>`;
      fg += `<g transform="translate(300,1260)">${P.contrato()}</g>`;
      fg += C({ who: 'luis', x: 700, y: 1640, s: .86, pose: 'idle', pose2: 'stop', k: u / .4, expr: 'smug', look: -1 }, t);
      hud += B('GUÁRDATELO', 540, 560, 140, '#ffc24b', '#b5801f', (u - .2) / .5, -3);
      hud += `<text x="540" y="700" text-anchor="middle" font-size="56" font-weight="900" fill="#fff" stroke="#111" stroke-width="10" paint-order="stroke">jubilometro.com</text>`;
      cam = { x: 540, y: 1000, z: push() };
    }
  }
  return { scene, fg, hud, cam, cut: d * 0.52 };
};
window.EPISODIO.pops = [ [1, .3], [2, .2], [3, .2], [4, .3], [5, .2] ]; // [párrafo, segundos] donde aparece un número
