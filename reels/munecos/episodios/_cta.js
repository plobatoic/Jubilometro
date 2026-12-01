window.CTA = (M, extra) => ({ scene: M.SCENES.oficina, close: { x: 600, y: 900, z: 1.3 },
  fg: (u, h, t) => M.character({ who: 'luis', x: 640, y: 1640, s: .86, pose: 'point', expr: 'smug', look: -1 }, t),
  hud: (u) => M.bigText('GUÁRDATELO', 540, 560, 140, '#ffc24b', '#b5801f', (u - .2) / .5, -3) + `<text x="540" y="700" text-anchor="middle" font-size="56" font-weight="900" fill="#fff" stroke="#111" stroke-width="10" paint-order="stroke">jubilometro.com</text>` });
window.MOSTRADOR = `<rect x="520" y="1180" width="560" height="260" fill="#f6f1e6" stroke="#111" stroke-width="8"/><rect x="500" y="1160" width="600" height="40" rx="8" fill="#2fae7d" stroke="#111" stroke-width="6"/>`;
window.MESA = `<g transform="translate(540,1330)"><rect x="-320" y="0" width="640" height="40" rx="8" fill="#6b4a2b" stroke="#111" stroke-width="6"/></g>`;
