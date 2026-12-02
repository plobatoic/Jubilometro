// Episodio descrito en pocas líneas. Cada plano: [escena, quién, pose, cara, cifra, subtítulo, color, extras]
// escena: casa|oficina|empleo|camino|escenario|hospital|banco|playa|balneario|tren|autobus|parque|cocina|
//         supermercado|residencia|juzgado|aula|campo|puerto|bomberos|notaria|ciudad|jardin|noche|despacho
// quién: luis|carmen|paco|jefe|abuela|medica|bombero|policia|marinero|nieto
// extras (se combinan con '+'): monedas | monedas- | lluvia | salta | camina | carta | movil[:TXT] | baston |
//   maleta | hucha | papeles | sevende[:TXT] | reloj | calendario[:TXT] | senal:TXT:SUB (solo camino) |
//   con:QUIÉN[:POSE[:CARA]] (segundo personaje)
window.hacerSimple = function (planos) {
  const COL = { verde: ['#34c791', '#1f7f5a'], amarillo: ['#ffc24b', '#b5801f'], azul: ['#5aa0ff', '#2a5fb0'], rojo: ['#ff6b6b', '#a8323a'], blanco: ['#ffffff', '#6b7790'] };
  const SUELO = { camino: 1700, playa: 1660, parque: 1660, jardin: 1660, tren: 1640, autobus: 1660, balneario: 1680, campo: 1680, puerto: 1660, bomberos: 1660, empleo: 1640 };
  return hacerEpisodio(M => planos.map((p, i) => {
    if (p === 'CTA') return CTA(M);
    const [esc, who, pose, expr, big, sub, color = 'amarillo', extraTxt = ''] = p;
    const ex = {}; String(extraTxt).split('+').filter(Boolean).forEach(e => { const [k, ...r] = e.split(':'); ex[k] = r; });
    const [c1, c2] = COL[color] || COL.amarillo;
    const pose2 = Array.isArray(pose) ? pose : [pose, pose];
    const expr2 = Array.isArray(expr) ? expr : [expr, expr];
    const big2 = Array.isArray(big) ? big : [big, null];
    const y = SUELO[esc] || 1600;
    const hayCon = !!ex.con, objSuelo = ex.monedas || ex['monedas-'] || ex.hucha || ex.papeles || ex.sevende || ex.maleta;
    const x = ex.senal ? 300 : hayCon ? 340 : objSuelo ? 700 : 560;
    const xObj = hayCon ? 540 : 270;
    return {
      scene: M.SCENES[esc] || M.SCENES.casa, close: { x, y: y - 700, z: esc === 'camino' ? 1.2 : 1.5 }, wide: { x: 540, y: esc === 'camino' ? 1050 : 1000, z: 1 },
      fg: (u, h, t, d) => {
        let s = '';
        if (ex.reloj) s += `<g transform="translate(${hayCon ? 540 : 840},700) scale(.8)">${M.PROPS.reloj(t)}</g>`;
        if (ex.calendario) s += `<g transform="translate(${hayCon ? 540 : 830},720) scale(.85)">${M.PROPS.calendario(t, ex.calendario[0])}</g>`;
        if (ex.monedas || ex['monedas-']) { const n = ex['monedas-'] ? 10 - Math.round(3 * M.clamp((u - .5) / 1)) : 10; s += `<g transform="translate(${xObj},${y - 150}) scale(1.4)">${M.coinStack(0, 0, n, ex['monedas-'] ? 1 : u / 1.2)}</g>`; }
        if (ex.hucha) s += `<g transform="translate(${xObj},${y - 120})">${M.PROPS.hucha()}</g>`;
        if (ex.papeles) s += `<g transform="translate(${xObj},${y - 60})">${M.PROPS.papeles(10)}</g>`;
        if (ex.maleta) s += `<g transform="translate(${xObj},${y - 20})">${M.PROPS.maleta()}</g>`;
        if (ex.sevende) s += `<g transform="translate(${xObj},${y - 260})">${M.PROPS.sevende(ex.sevende[0])}</g>`;
        if (ex.senal) s += M.signpost(760, 1220, ex.senal[0], ex.senal[1] || '', c1, (u - .3) / .5);
        if (esc === 'empleo') s += M.character({ who: 'carmen', x: 800, y: 1330, s: .7, pose: 'point', expr: 'happy' }, t) + MOSTRADOR;
        if (ex.con) s += M.character({ who: ex.con[0], x: 760, y, s: ex.con[0] === 'nieto' ? .6 : .82, pose: ex.con[1] || 'idle', expr: ex.con[2] || 'happy', look: -1, seed: 5 }, t);
        const anda = ex.senal || ex.camina;
        const xx = anda ? 160 + Math.min(u / d, 1) * (ex.camina ? 700 : 260) : x;
        const holdR = ex.carta ? M.PROPS.carta() : ex.movil ? M.PROPS.movil(ex.movil[0] || '') : ex.baston ? M.PROPS.baston() : '';
        s += M.character({ who, x: xx, y: esc === 'empleo' ? 1640 : y, s: who === 'nieto' ? .62 : .86, pose: h ? pose2[1] : pose2[0], walk: anda && u < d * .8, jump: ex.salta && h, expr: h ? expr2[1] : expr2[0], holdR, look: hayCon ? 1 : x > 540 ? -1 : 0 }, t);
        if (ex.lluvia) s += M.lluvia(t);
        return s;
      },
      hud: (u, h) => {
        const b = h && big2[1] ? big2[1] : big2[0];
        let s = M.bigText(b, 540, 480, 200, c1, c2, h && big2[1] ? u / .3 : (u - .2) / .4, i % 2 ? 3 : -3);
        if (sub) s += M.bigText(sub, 540, 640, 90, '#ffffff', '#6b7790', (u - .6) / .4);
        return s;
      },
    };
  }));
};
