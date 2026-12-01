// Episodio descrito en pocas líneas. Cada plano: [escena, quién, pose, cara, cifra, subtítulo, color, extra]
// escena: casa|oficina|empleo|camino|escenario ; color: verde|amarillo|azul|rojo
// extra: 'monedas' | 'monedas-' (bajan) | 'salta' | 'carta' | 'senal:TXT:SUB'
window.hacerSimple = function (planos) {
  const COL = { verde: ['#34c791', '#1f7f5a'], amarillo: ['#ffc24b', '#b5801f'], azul: ['#5aa0ff', '#2a5fb0'], rojo: ['#ff6b6b', '#a8323a'], blanco: ['#ffffff', '#6b7790'] };
  return hacerEpisodio(M => planos.map((p, i) => {
    if (p === 'CTA') return CTA(M);
    const [esc, who, pose, expr, big, sub, color = 'amarillo', extra = ''] = p;
    const [c1, c2] = COL[color];
    const pose2 = Array.isArray(pose) ? pose : [pose, pose];
    const expr2 = Array.isArray(expr) ? expr : [expr, expr];
    const big2 = Array.isArray(big) ? big : [big, null];
    const camino = esc === 'camino', esc2 = esc === 'escenario';
    const y = camino ? 1700 : esc === 'empleo' ? 1620 : 1600, x = extra.startsWith('senal') ? 300 : (extra.startsWith('monedas') ? 720 : 560);
    return {
      scene: M.SCENES[esc], close: { x, y: y - 700, z: camino ? 1.2 : 1.5 }, wide: { x: 540, y: camino ? 1050 : 1000, z: 1 },
      fg: (u, h, t, d) => {
        let s = '';
        if (extra.startsWith('monedas')) { const n = extra === 'monedas-' ? 10 - Math.round(3 * M.clamp((u - .5) / 1)) : 10; s += `<g transform="translate(260,${esc2 ? 1400 : 1450}) scale(1.5)">${M.coinStack(0, 0, n, extra === 'monedas-' ? 1 : u / 1.2)}</g>`; }
        if (extra.startsWith('senal')) { const [, a, b] = extra.split(':'); s += M.signpost(760, 1220, a, b, c1, (u - .3) / .5); }
        if (esc === 'empleo') s += M.character({ who: 'carmen', x: 800, y: 1330, s: .7, pose: 'point', expr: 'happy' }, t) + MOSTRADOR;
        const yy = esc === 'empleo' ? 1640 : y;
        s += M.character({ who, x: extra.startsWith('senal') ? 160 + Math.min(u / d, 1) * 260 : x, y: yy, s: .86, pose: h ? pose2[1] : pose2[0], walk: extra.startsWith('senal') && u < d * .8, jump: extra === 'salta' && h, expr: h ? expr2[1] : expr2[0], holdR: extra === 'carta' ? M.PROPS.carta() : '', look: x > 540 ? -1 : 0 }, t);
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
