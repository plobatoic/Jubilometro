// Ayuda común: cada episodio define planos(p) -> {scene, fg(u,half,t), hud(u,half), wide, close}
window.hacerEpisodio = function (planos) {
  return function (p, u, d, t, M, env) {
    const pl = planos(M)[Math.min(p, planos(M).length - 1)];
    const half = u > d * .52, push = 1 + .06 * M.clamp(u / d);
    const cw = pl.wide || { x: 540, y: 1000, z: 1 }, cc = pl.close || { x: 540, y: 900, z: 1.5 };
    const cam = half ? { x: cc.x, y: cc.y, z: cc.z * push } : { x: cw.x, y: cw.y, z: cw.z * push };
    return { scene: pl.scene(t), fg: pl.fg(u, half, t, d, env), hud: pl.hud ? pl.hud(u, half, d) : '', cam, cut: d * .52 };
  };
};
