// Decorados y atrezo de los reels del 4 al 10-1-2027 (s6), todo hecho con código.
// Cada atrezo nuevo devuelve un grupo con userData.generico = true: el motor lo enseña, lo pone en la mano de `quien`
// si se pide (mano "D", "I" o "ambas"), lo hace aparecer en su ancla `en` y desaparecer en `hasta`, y llama a
// userData.actualizar(t, p, dt) en cada fotograma (p = la entrada del atrezo, con sus anclas ya en segundos).
import * as THREE from "three";
import { H } from "./escenarios.js";
const { mat, sombra, caja, lienzo, redondeado, azar, texMadera, texRuido, cieloLejano, cilindro, esferaS, rotulo, estuco, matLuz, planta, arbol, guirnalda, farolaClasica, fachada, cieloCalle, FUENTE } = H;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
const rebote = (k) => { k = clamp(k); return 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2); };
const generico = (g, actualizar) => { g.userData.generico = true; g.userData.actualizar = actualizar || (() => {}); return g; };
const plano = (w, h, tex, extra = {}) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, ...extra }));
const ajusta = (ctx, txt, w, peso, tam, min = 20) => { let f = tam; ctx.font = `${peso} ${f}px ${FUENTE}`; while (ctx.measureText(txt).width > w && f > min) { f -= 4; ctx.font = `${peso} ${f}px ${FUENTE}`; } };
// Cartel con título pequeño y cifra grande (para etiquetas de atrezo)
const etiqueta = (titulo, texto, { w = 512, h = 300, fondo = "#13213b", colT = "#ffd166", colX = "#ffffff" } = {}) => lienzo(w, h, (ctx) => {
  ctx.fillStyle = fondo; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = colT; ajusta(ctx, titulo, w - 40, 800, 74); ctx.fillText(titulo, w / 2, h * 0.3);
  ctx.fillStyle = colX; ajusta(ctx, texto, w - 40, 900, 124); ctx.fillText(texto, w / 2, h * 0.68);
});
function baldosas(c1, c2, n = 8, rep = [12, 7]) {
  const l = lienzo(512, 512, (ctx, w, h) => { const s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { ctx.fillStyle = (i + j) % 2 ? c1 : c2; ctx.fillRect(i * s, j * s, s, s); } ctx.strokeStyle = "rgba(0,0,0,0.12)"; ctx.lineWidth = 2; for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(w, i * s); ctx.stroke(); } });
  l.tex.wrapS = l.tex.wrapT = THREE.RepeatWrapping; l.tex.repeat.set(...rep); return l.tex;
}
const suelo = (g, tex, rough = 0.5, w = 30, d = 16, z = 3) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, roughness: rough })); s.rotation.x = -Math.PI / 2; s.position.z = z; s.receiveShadow = true; g.add(s); return s; };
const pared = (g, material, z, w = 30, h = 9, y = 4.5) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material); p.position.set(0, y, z); p.receiveShadow = true; g.add(p); return p; };
function texLadrillo(base = "#b5583a", junta = "#e9dcc8", sem = 41) {
  const r = azar(sem);
  const l = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = junta; ctx.fillRect(0, 0, w, h); const bw = 64, bh = 28; for (let y = 0, f = 0; y < h; y += bh + 6, f++) for (let x = (f % 2) * -32; x < w; x += bw + 6) { const v = 0.82 + r() * 0.3; const c = new THREE.Color(base).multiplyScalar(v); ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(x, y, bw, bh); } });
  l.tex.wrapS = l.tex.wrapT = THREE.RepeatWrapping; return l.tex;
}
const botella = (col, alto = 0.34, rad = 0.06) => { const b = new THREE.Group(); const cu = cilindro(rad, rad, alto * 0.7, mat(col, 0.2, { transparent: true, opacity: 0.85 }), 12); cu.position.y = alto * 0.35; b.add(cu); const cue = cilindro(rad * 0.35, rad, alto * 0.2, mat(col, 0.2), 12); cue.position.y = alto * 0.8; b.add(cue); const ta = cilindro(rad * 0.38, rad * 0.38, alto * 0.08, mat("#2b2f36", 0.4), 8); ta.position.y = alto * 0.94; b.add(ta); return b; };
const lampara = (g, x, y, z, col = "#fff1c9") => { const cable = cilindro(0.01, 0.01, 9 - y, mat("#2b2f36", 0.5), 4); cable.position.set(x, y + (9 - y) / 2, z); g.add(cable); const pan = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.3, 20, 1, true), mat("#2f4a3a", 0.5, { side: THREE.DoubleSide })); pan.position.set(x, y + 0.12, z); g.add(pan); const bo = esferaS(0.12, matLuz(col, 1.6)); bo.position.set(x, y, z); g.add(bo); };
const cuadro = (g, x, y, z, w, h, dibujar, marco = "#c9a24a") => { const m = caja(w + 0.12, h + 0.12, 0.05, mat(marco, 0.35, { metalness: 0.6 }), 0.02); m.position.set(x, y, z); g.add(m); const l = lienzo(512, Math.round(512 * h / w), dibujar); const p = plano(w, h, l.tex); p.position.set(x, y, z + 0.03); g.add(p); return p; };

// =====================================================================================================
// Reel 01 · Pensión según tu sueldo: peluquería de barrio, pizzería con horno de leña y azotea con tendedero
// =====================================================================================================

// ---------- Peluquería «PEPE»: suelo de damero, zócalo de madera, papel a rayas, espejos dorados con repisa,
// poste de barbero que gira, estantes con frascos, sillas de espera, perchero y cuadros de cortes ----------
export function peluqueria() {
  const g = new THREE.Group(), ZP = -3.4, r = azar(601);
  suelo(g, baldosas("#1d1f24", "#f3f0e8", 8, [14, 8]), 0.35);
  const papel = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#cfe8dd"; ctx.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { ctx.fillStyle = "#b8dccd"; ctx.fillRect(x, 0, 12, h); ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillRect(x + 20, 0, 3, h); } });
  papel.tex.wrapS = papel.tex.wrapT = THREE.RepeatWrapping; papel.tex.repeat.set(24, 6);
  pared(g, new THREE.MeshStandardMaterial({ map: papel.tex, roughness: 0.85 }), ZP - 0.01);
  const zm = texMadera(512, 512, 10, "#7a4a2a"); zm.tex.wrapS = THREE.RepeatWrapping; zm.tex.repeat.set(8, 1);
  const zocalo = caja(30, 1.25, 0.08, new THREE.MeshStandardMaterial({ map: zm.tex, roughness: 0.5 }), 0.01); zocalo.position.set(0, 0.625, ZP + 0.04); g.add(zocalo);
  const moldura = caja(30, 0.08, 0.12, mat("#5a3420", 0.4), 0.01); moldura.position.set(0, 1.27, ZP + 0.06); g.add(moldura);
  // Repisa con tocador y dos espejos con marco dorado
  const rep = caja(7.6, 0.95, 0.6, mat("#f4efe4", 0.5), 0.03); rep.position.set(0, 0.475, ZP + 0.36); g.add(rep);
  const tapa = caja(7.8, 0.06, 0.7, mat("#2b2f36", 0.25), 0.02); tapa.position.set(0, 0.98, ZP + 0.38); g.add(tapa);
  for (let k = 0; k < 6; k++) { const cj = caja(1.1, 0.5, 0.02, mat("#e6dfd0", 0.5), 0.02); cj.position.set(-3.1 + k * 1.24, 0.5, ZP + 0.67); g.add(cj); const ti = esferaS(0.04, mat("#c9a24a", 0.3, { metalness: 0.8 })); ti.position.set(-3.1 + k * 1.24, 0.62, ZP + 0.7); g.add(ti); }
  const espejoM = mat("#bcd2dc", 0.05, { metalness: 0.95 });
  for (const x of [-1.9, 1.9]) {
    const marco = caja(2.2, 1.9, 0.08, mat("#c9a24a", 0.3, { metalness: 0.8 }), 0.06); marco.position.set(x, 2.25, ZP + 0.05); g.add(marco);
    const es = caja(2.0, 1.7, 0.04, espejoM, 0.02); es.position.set(x, 2.25, ZP + 0.1); g.add(es);
    const brillo = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 1.6), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.18 })); brillo.position.set(x - 0.5, 2.25, ZP + 0.125); brillo.rotation.z = -0.35; g.add(brillo);
    for (const dx of [-0.35, -0.15, 0.1, 0.32]) { const b = botella(["#2a9d8f", "#e9c46a", "#c24b43", "#3a86ff"][(r() * 4) | 0], 0.28 + r() * 0.12); b.position.set(x + dx, 1.01, ZP + 0.3); g.add(b); }
    const peine = caja(0.32, 0.02, 0.06, mat("#13213b", 0.4), 0.005); peine.position.set(x + 0.6, 1.02, ZP + 0.45); g.add(peine);
    const toallas = new THREE.Group(); toallas.position.set(x + 0.62, 1.02, ZP + 0.3); g.add(toallas);
    for (let k = 0; k < 3; k++) { const tw = caja(0.4, 0.09, 0.3, mat(["#ffffff", "#cfe8dd", "#ffffff"][k], 0.95), 0.04); tw.position.y = 0.05 + k * 0.09; toallas.add(tw); }
  }
  // Poste de barbero (las rayas suben)
  const rayas = lienzo(256, 512, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); for (let k = -4; k < 12; k++) { ctx.save(); ctx.translate(0, k * 64); ctx.transform(1, -0.5, 0, 1, 0, 0); ctx.fillStyle = k % 2 ? "#d62828" : "#1f5fa8"; ctx.fillRect(0, 0, w, 26); ctx.restore(); } });
  rayas.tex.wrapS = rayas.tex.wrapT = THREE.RepeatWrapping; rayas.tex.repeat.set(1, 1.5);
  const poste = new THREE.Group(); poste.position.set(4.3, 2.4, ZP + 0.3); g.add(poste);
  const cil = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.3, 28), new THREE.MeshStandardMaterial({ map: rayas.tex, roughness: 0.2, emissive: "#ffffff", emissiveMap: rayas.tex, emissiveIntensity: 0.25 })); poste.add(cil);
  const vid = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.3, 28, 1, true), new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.15, roughness: 0.05 })); poste.add(vid);
  for (const y of [-0.72, 0.72]) { const tp = cilindro(0.23, 0.23, 0.14, mat("#c9ced4", 0.2, { metalness: 0.9 }), 24); tp.position.y = y; poste.add(tp); }
  const bola = esferaS(0.16, mat("#c9ced4", 0.2, { metalness: 0.9 })); bola.position.y = 0.88; poste.add(bola);
  const sop = caja(0.1, 0.1, 0.3, mat("#c9ced4", 0.2, { metalness: 0.9 }), 0.02); sop.position.set(0, 0, -0.2); poste.add(sop);
  g.userData.anim = (t) => { rayas.tex.offset.y = -t * 0.35; };
  // Rótulo y tablilla de precios
  const ro = rotulo("PELUQUERÍA PEPE", { w: 1400, h: 220, fondo: "#13213b", color: "#ffd166", borde: "#c9a24a", tam: 130 });
  const pro = plano(4.6, 0.72, ro.tex, { roughness: 0.4 }); pro.position.set(0, 4.05, ZP + 0.04); g.add(pro);
  g.userData.partes = { rotulo: pro };
  const precios = lienzo(512, 680, (ctx, w, h) => { ctx.fillStyle = "#1f2a24"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#a8794a"; ctx.lineWidth = 24; ctx.strokeRect(12, 12, w - 24, h - 24); ctx.fillStyle = "#fbf7ee"; ctx.textAlign = "center"; ctx.font = `800 58px ${FUENTE}`; ctx.fillText("PRECIOS", w / 2, 110); ctx.font = `700 46px ${FUENTE}`; [["Corte", "12 €"], ["Afeitado", "8 €"], ["Barba", "6 €"], ["Jubilados", "10 €"]].forEach(([a, b], i) => { ctx.textAlign = "left"; ctx.fillText(a, 60, 220 + i * 105); ctx.textAlign = "right"; ctx.fillStyle = "#ffd166"; ctx.fillText(b, w - 60, 220 + i * 105); ctx.fillStyle = "#fbf7ee"; }); });
  const pp = plano(1.1, 1.46, precios.tex); pp.position.set(-4.4, 2.3, ZP + 0.04); g.add(pp);
  // Cuadros de cortes de pelo
  const cabezaDibujo = (peinado, fondo) => (ctx, w, h) => { ctx.fillStyle = fondo; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#f0c19c"; ctx.beginPath(); ctx.ellipse(w / 2, h * 0.55, w * 0.22, h * 0.26, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#3a2c24"; ctx.beginPath(); if (peinado === 0) { ctx.ellipse(w / 2, h * 0.38, w * 0.24, h * 0.14, 0, Math.PI, 0); } else if (peinado === 1) { ctx.moveTo(w * 0.28, h * 0.42); ctx.quadraticCurveTo(w * 0.5, h * 0.05, w * 0.75, h * 0.4); ctx.lineTo(w * 0.7, h * 0.34); ctx.lineTo(w * 0.3, h * 0.36); } else { ctx.ellipse(w / 2, h * 0.36, w * 0.27, h * 0.16, 0, Math.PI * 0.9, Math.PI * 2.1); } ctx.fill(); ctx.fillStyle = "#13213b"; ctx.beginPath(); ctx.arc(w * 0.43, h * 0.55, 8, 0, 7); ctx.arc(w * 0.57, h * 0.55, 8, 0, 7); ctx.fill(); };
  [[-3.3, 3.2, 0, "#f4a261"], [3.35, 3.3, 1, "#8ecae6"], [3.35, 1.95, 2, "#e9c46a"]].forEach(([x, y, p, f]) => cuadro(g, x, y, ZP + 0.06, 0.7, 0.85, cabezaDibujo(p, f)));
  // Sillas de espera, perchero, revistero y planta
  const cromo = mat("#c9ced4", 0.2, { metalness: 0.9 }), cuero = mat("#2a9d8f", 0.45);
  for (const x of [-4.6, -3.8]) { const s = new THREE.Group(); s.position.set(x, 0, -2.2); g.add(s); const as = caja(0.7, 0.12, 0.6, cuero, 0.05); as.position.y = 0.55; s.add(as); const re = caja(0.7, 0.7, 0.1, cuero, 0.05); re.position.set(0, 0.95, -0.28); s.add(re); for (const dx of [-0.3, 0.3]) for (const dz of [-0.25, 0.25]) { const pa = cilindro(0.025, 0.025, 0.5, cromo, 8); pa.position.set(dx, 0.25, dz); s.add(pa); } }
  const per = new THREE.Group(); per.position.set(4.8, 0, -2.5); g.add(per);
  const fu = cilindro(0.04, 0.04, 2.3, mat("#5a3420", 0.5), 8); fu.position.y = 1.15; per.add(fu); const pie = cilindro(0.3, 0.32, 0.05, mat("#5a3420", 0.5), 16); pie.position.y = 0.03; per.add(pie);
  const gab = caja(0.55, 0.9, 0.25, mat("#6b4a33", 0.85), 0.1); gab.position.set(0.1, 1.75, 0.1); per.add(gab);
  const somb = cilindro(0.3, 0.3, 0.03, mat("#2b2f36", 0.8), 20); somb.position.y = 2.3; per.add(somb); const cs = cilindro(0.17, 0.19, 0.18, mat("#2b2f36", 0.8), 20); cs.position.y = 2.4; per.add(cs);
  g.add(planta(azar(607))); g.children.at(-1).position.set(-4.9, 0, -3.0);
  // Sin lámparas colgantes: quedaban detrás de los titulares
  const luz = new THREE.PointLight("#fff1d6", 9, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  return g;
}

// Sillón de barbero de cuero rojo con pie cromado (asiento a 0,6 m, como el de `sentado`)
export function sillonBarbero(color = "#b8322c") {
  const g = new THREE.Group(), cromo = mat("#d5dade", 0.15, { metalness: 0.95 }), cuero = mat(color, 0.4);
  const base = cilindro(0.42, 0.46, 0.08, cromo, 32); base.position.y = 0.04; g.add(base);
  const col = cilindro(0.1, 0.13, 0.36, cromo, 20); col.position.y = 0.26; g.add(col);
  const bajo = caja(0.86, 0.1, 0.8, cromo, 0.03); bajo.position.y = 0.46; g.add(bajo);
  const as = caja(0.86, 0.14, 0.82, cuero, 0.06); as.position.y = 0.55; g.add(as);
  const resp = caja(0.82, 1.05, 0.16, cuero, 0.07); resp.position.set(0, 1.12, -0.42); resp.rotation.x = -0.12; g.add(resp);
  const cab = caja(0.4, 0.22, 0.12, cuero, 0.05); cab.position.set(0, 1.78, -0.5); g.add(cab);
  for (const x of [-0.5, 0.5]) { const br = caja(0.14, 0.08, 0.66, cuero, 0.04); br.position.set(x, 0.86, -0.02); g.add(br); const so = cilindro(0.025, 0.025, 0.26, cromo, 8); so.position.set(x, 0.72, 0.2); g.add(so); const so2 = cilindro(0.025, 0.025, 0.26, cromo, 8); so2.position.set(x, 0.72, -0.25); g.add(so2); }
  const reposa = caja(0.62, 0.04, 0.24, cromo, 0.01); reposa.position.set(0, 0.2, 0.62); g.add(reposa);
  for (const x of [-0.25, 0.25]) { const vr = cilindro(0.018, 0.018, 0.4, cromo, 6); vr.position.set(x, 0.34, 0.5); vr.rotation.x = 0.9; g.add(vr); }
  return generico(g);
}

// Tijeras de peluquero (en la mano de `quien`): abren y cierran
export function tijeras() {
  const g = new THREE.Group(), acero = mat("#d5dade", 0.15, { metalness: 0.95 }), aro = mat("#13213b", 0.4);
  const hojas = [];
  for (const s of [-1, 1]) {
    const h = new THREE.Group(); g.add(h);
    const hoja = caja(0.05, 0.42, 0.015, acero, 0.005); hoja.position.y = 0.2; h.add(hoja);
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.016, 8, 20), aro); anillo.position.set(s * 0.06, -0.08, 0); h.add(anillo);
    hojas.push([h, s]);
  }
  const eje = cilindro(0.018, 0.018, 0.04, aro, 10); eje.rotation.x = Math.PI / 2; g.add(eje);
  return generico(g, (t) => { const a = 0.08 + 0.18 * Math.max(0, Math.sin(t * 11)); for (const [h, s] of hojas) h.rotation.z = s * a; });
}

// ---------- Pizzería «GINO»: ladrillo visto, horno de leña con fuego que tiembla, barra con mármol, estantes con latas
// y botellas, banderines tricolores, ristras de ajos y guindillas, mesa con mantel de cuadros y pizarra ----------
export function pizzeria() {
  const g = new THREE.Group(), ZP = -3.4, r = azar(613);
  const barro = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#d9c3a0"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? "#b8643c" : "#c4724a"; ctx.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); } });
  barro.tex.wrapS = barro.tex.wrapT = THREE.RepeatWrapping; barro.tex.repeat.set(16, 9); suelo(g, barro.tex, 0.7);
  const lad = texLadrillo("#b5583a", "#e9dcc8", 617); lad.repeat.set(14, 4);
  pared(g, new THREE.MeshStandardMaterial({ map: lad, roughness: 0.9 }), ZP - 0.01);
  // Horno de leña
  const horno = new THREE.Group(); horno.position.set(2.4, 0, -2.5); g.add(horno);
  const lb = texLadrillo("#9c4a30", "#d9c8b0", 619); lb.repeat.set(3, 1.5);
  const basH = caja(2.8, 1.05, 2.0, new THREE.MeshStandardMaterial({ map: lb, roughness: 0.9 }), 0.03); basH.position.y = 0.525; horno.add(basH);
  const leña = mat("#8a5a34", 0.85); for (let k = 0; k < 6; k++) { const tr = cilindro(0.08, 0.08, 0.7, leña, 8); tr.rotation.z = Math.PI / 2; tr.position.set(-0.8 + (k % 3) * 0.17, 0.12 + Math.floor(k / 3) * 0.16, 1.02); horno.add(tr); }
  const cupula = sombra(new THREE.Mesh(new THREE.SphereGeometry(1.25, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), estuco("#e7d3b5", 621, 3))); cupula.position.y = 1.05; cupula.scale.set(1, 0.85, 0.8); horno.add(cupula);
  const boca = new THREE.Mesh(new THREE.CircleGeometry(0.48, 32, 0, Math.PI), mat("#1a0f0a", 0.9)); boca.position.set(0, 1.07, 1.005); horno.add(boca);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.07, 8, 24, Math.PI), mat("#9c4a30", 0.8)); arco.position.set(0, 1.07, 1.0); horno.add(arco);
  const llamas = [];
  for (let k = 0; k < 5; k++) { const ll = new THREE.Mesh(new THREE.ConeGeometry(0.09 + r() * 0.05, 0.3 + r() * 0.15, 10), matLuz(["#ffb703", "#fb8500", "#ffd166"][k % 3], 2.2)); ll.position.set(-0.28 + k * 0.14, 1.2, 0.86); horno.add(ll); llamas.push(ll); }
  const fuego = new THREE.PointLight("#ff9a3c", 3, 5, 1.6); fuego.position.set(0, 1.3, 1.4); horno.add(fuego);
  const chim = cilindro(0.18, 0.22, 2.6, mat("#9c4a30", 0.85), 16); chim.position.set(0, 3.0, -0.3); horno.add(chim);
  const pala = new THREE.Group(); pala.position.set(1.55, 0, 0.6); pala.rotation.z = 0.12; horno.add(pala);
  const mango = cilindro(0.025, 0.025, 2.4, mat("#c29a6a", 0.6), 8); mango.position.y = 1.4; pala.add(mango);
  const pal = caja(0.42, 0.5, 0.02, mat("#d5dade", 0.2, { metalness: 0.9 }), 0.01); pal.position.y = 0.25; pala.add(pal);
  // Barra con mármol, botes de albahaca, latas y masas
  const marmol = texRuido("#f1eee8", 512, 256, 3000, 623, ["150,150,160", "120,120,130"], 0.12);
  const barra = caja(4.0, 1.05, 0.9, new THREE.MeshStandardMaterial({ map: texMadera(512, 512, 8, "#8a5a34").tex, roughness: 0.6 }), 0.03); barra.position.set(-2.1, 0.525, -2.6); g.add(barra);
  const enc = caja(4.2, 0.07, 1.0, new THREE.MeshStandardMaterial({ map: marmol.tex, roughness: 0.25 }), 0.02); enc.position.set(-2.1, 1.09, -2.6); g.add(enc);
  for (let k = 0; k < 3; k++) { const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mat("#f3e6c8", 0.8))); m.scale.set(1, 0.6, 1); m.position.set(-3.6 + k * 0.38, 1.18, -2.5); g.add(m); }
  const lata = (x, z) => { const l = lienzo(256, 128, (ctx, w, h) => { ctx.fillStyle = "#d62828"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#fff1c9"; ctx.font = `900 40px ${FUENTE}`; ctx.textAlign = "center"; ctx.fillText("POMODORO", w / 2, 80); ctx.fillStyle = "#2a9d8f"; ctx.fillRect(0, 100, w, 12); }); const c = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.26, 20), [new THREE.MeshStandardMaterial({ map: l.tex, roughness: 0.4 }), mat("#c9ced4", 0.2, { metalness: 0.9 }), mat("#c9ced4", 0.2, { metalness: 0.9 })])); c.position.set(x, 1.26, z); g.add(c); };
  lata(-1.0, -2.75); lata(-0.76, -2.75); lata(-0.88, -2.5);
  const albahaca = new THREE.Group(); albahaca.position.set(-2.4, 1.12, -2.7); g.add(albahaca);
  const tiesto = cilindro(0.14, 0.11, 0.2, mat("#b8643c", 0.65), 16); tiesto.position.y = 0.1; albahaca.add(tiesto);
  for (let k = 0; k < 12; k++) { const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mat("#3f9a3a", 0.6))); h.scale.set(1, 0.5, 1.4); h.position.set((r() - 0.5) * 0.25, 0.24 + r() * 0.15, (r() - 0.5) * 0.25); albahaca.add(h); }
  // Estantes con botellas de aceite y vino
  for (const [y, n] of [[2.3, 9], [2.95, 8]]) { const es = caja(3.6, 0.07, 0.36, mat("#6b4a33", 0.6), 0.01); es.position.set(-2.1, y, ZP + 0.2); g.add(es); for (let k = 0; k < n; k++) { const b = botella(["#2d5a27", "#5a1f2a", "#c9a24a", "#2d5a27"][k % 4], 0.38 + r() * 0.1, 0.06); b.position.set(-3.7 + k * 0.4, y + 0.04, ZP + 0.2); g.add(b); } }
  // Rótulo tricolor y banderines
  const ro = lienzo(1400, 240, (ctx, w, h) => { ctx.fillStyle = "#1f8a4a"; ctx.fillRect(0, 0, w / 3, h); ctx.fillStyle = "#fbfaf6"; ctx.fillRect(w / 3, 0, w / 3, h); ctx.fillStyle = "#c0392b"; ctx.fillRect(2 * w / 3, 0, w / 3, h); ctx.fillStyle = "rgba(19,33,59,0.88)"; redondeado(ctx, 60, 30, w - 120, h - 60, 30); ctx.fill(); ctx.fillStyle = "#ffd166"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `italic 900 130px Georgia, serif`; ctx.fillText("Pizzeria Gino", w / 2, h / 2 + 6); });
  const pro = plano(4.6, 0.79, ro.tex, { roughness: 0.4 }); pro.position.set(-2.1, 4.1, ZP + 0.04); g.add(pro);
  g.userData.partes = { rotulo: pro };
  const cols = ["#1f8a4a", "#fbfaf6", "#c0392b"].map((c) => mat(c, 0.7, { side: THREE.DoubleSide }));
  const banderines = [];
  for (const [z, y0] of []) { // 24-12: sin banderines (cruzaban los titulares); antes [[-1.0, 4.7], [0.6, 4.9]]
    const pts = []; for (let i = 0; i <= 20; i++) { const k = i / 20; pts.push(new THREE.Vector3(-6 + 12 * k, y0 - 0.5 * 4 * k * (1 - k), z)); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.01, 4), mat("#2a2a2a", 0.6)));
    for (let i = 0; i < 24; i++) { const k = (i + 0.5) / 24, x = -6 + 12 * k, y = y0 - 0.5 * 4 * k * (1 - k); const tri = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape().moveTo(-0.17, 0).lineTo(0.17, 0).lineTo(0, -0.34)), cols[i % 3]); tri.position.set(x, y, z); g.add(tri); banderines.push(tri); }
  }
  // Ristras de ajos y guindillas
  for (const [x, tipo] of [[-4.6, "ajo"], [-0.05, "guindilla"]]) { const cu = cilindro(0.01, 0.01, 1.2, mat("#c29a6a", 0.8), 4); cu.position.set(x, 3.2, ZP + 0.15); g.add(cu); for (let k = 0; k < 7; k++) { const e = tipo === "ajo" ? esferaS(0.08, mat("#f3ead8", 0.7)) : sombra(new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.16, 8), mat("#c0392b", 0.4))); e.position.set(x + (k % 2 ? 0.05 : -0.05), 3.7 - k * 0.15, ZP + 0.2); if (tipo !== "ajo") e.rotation.z = Math.PI; g.add(e); } }
  // Pizarra con la carta
  const carta = lienzo(512, 700, (ctx, w, h) => { ctx.fillStyle = "#24302a"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#a8794a"; ctx.lineWidth = 24; ctx.strokeRect(12, 12, w - 24, h - 24); ctx.fillStyle = "#fbf7ee"; ctx.textAlign = "center"; ctx.font = `800 60px ${FUENTE}`; ctx.fillText("PIZZAS", w / 2, 110); ctx.font = `700 42px ${FUENTE}`; [["Margarita", "9 €"], ["Cuatro quesos", "11 €"], ["Diavola", "10 €"], ["Calzone", "12 €"]].forEach(([a, b], i) => { ctx.textAlign = "left"; ctx.fillText(a, 50, 220 + i * 110); ctx.textAlign = "right"; ctx.fillStyle = "#ffd166"; ctx.fillText(b, w - 50, 220 + i * 110); ctx.fillStyle = "#fbf7ee"; }); });
  const pc = plano(1.15, 1.57, carta.tex); pc.position.set(4.6, 2.4, ZP + 0.04); g.add(pc);
  // Mesa con mantel de cuadros y dos sillas
  const mantel = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#fbfaf6"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(192,57,43,0.75)"; for (let i = 0; i < 8; i += 2) { ctx.fillRect(i * 32, 0, 32, h); ctx.fillRect(0, i * 32, w, 32); } });
  mantel.tex.wrapS = mantel.tex.wrapT = THREE.RepeatWrapping; mantel.tex.repeat.set(2, 2);
  const mesa = new THREE.Group(); mesa.position.set(-4.6, 0, -0.6); g.add(mesa);
  const tab = caja(1.4, 0.06, 1.0, new THREE.MeshStandardMaterial({ map: mantel.tex, roughness: 0.9 }), 0.02); tab.position.y = 0.95; mesa.add(tab);
  const fald = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.3, 1.02), new THREE.MeshStandardMaterial({ map: mantel.tex, roughness: 0.9 })); fald.position.y = 0.8; mesa.add(fald);
  for (const dx of [-0.6, 0.6]) for (const dz of [-0.4, 0.4]) { const pa = cilindro(0.03, 0.03, 0.65, mat("#5a3420", 0.6), 8); pa.position.set(dx, 0.33, dz); mesa.add(pa); }
  const vela = botella("#5a1f2a", 0.36, 0.06); vela.position.set(0, 0.98, 0); mesa.add(vela);
  // Sin lámparas colgantes: quedaban detrás de los titulares
  const luz = new THREE.PointLight("#ffe2b0", 8, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  g.userData.anim = (t) => { llamas.forEach((l, i) => l.scale.set(1, 0.8 + 0.35 * Math.abs(Math.sin(t * 9 + i * 1.7)), 1)); fuego.intensity = 2.6 + 0.6 * Math.sin(t * 13) + 0.3 * Math.sin(t * 29); banderines.forEach((b, i) => { b.rotation.x = 0.15 * Math.sin(t * 2.2 + i * 0.6); }); };
  return g;
}

// Pizza de 7 porciones en su tabla. En `reparte` las 6 primeras se van, una a una, al plato de la izquierda
// («TU PENSIÓN · 6/7») y la séptima se queda en la tabla.
export function pizza7() {
  const raiz = new THREE.Group(), g = new THREE.Group(), R = 0.62, L = (Math.PI * 2) / 7; g.position.y = 0.97; raiz.add(g);
  // Mesa con mantel de cuadros debajo de la tabla y del plato
  const mantel = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#fbfaf6"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(31,138,74,0.7)"; for (let i = 0; i < 8; i += 2) { ctx.fillRect(i * 32, 0, 32, h); ctx.fillRect(0, i * 32, w, 32); } });
  mantel.tex.wrapS = mantel.tex.wrapT = THREE.RepeatWrapping; mantel.tex.repeat.set(4, 1.5);
  const mm = new THREE.MeshStandardMaterial({ map: mantel.tex, roughness: 0.9 });
  const tab = caja(3.5, 0.06, 1.5, mm, 0.02); tab.position.set(-0.7, 0.92, 0); raiz.add(tab);
  const fald = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.32, 1.52), mm); fald.position.set(-0.7, 0.77, 0); fald.receiveShadow = true; raiz.add(fald);
  for (const dx of [-2.3, 0.9]) for (const dz of [-0.6, 0.6]) { const pa = cilindro(0.04, 0.04, 0.62, mat("#5a3420", 0.6), 8); pa.position.set(dx, 0.31, dz); raiz.add(pa); }
  const tabla = cilindro(0.74, 0.74, 0.06, new THREE.MeshStandardMaterial({ map: texMadera(256, 256, 6, "#c29a6a").tex, roughness: 0.6 }), 40); tabla.position.y = 0.03; g.add(tabla);
  const mangoT = caja(0.5, 0.06, 0.18, mat("#c29a6a", 0.6), 0.02); mangoT.position.set(0.95, 0.03, 0); g.add(mangoT);
  const queso = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#f2b33d"; ctx.fillRect(0, 0, w, h); const rr = azar(631); for (let k = 0; k < 120; k++) { ctx.fillStyle = r2(rr); ctx.beginPath(); ctx.arc(rr() * w, rr() * h, 4 + rr() * 12, 0, 7); ctx.fill(); } function r2(q) { return ["rgba(255,230,150,0.8)", "rgba(214,90,40,0.5)", "rgba(255,248,220,0.7)"][(q() * 3) | 0]; } });
  const mq = new THREE.MeshStandardMaterial({ map: queso.tex, roughness: 0.55 }), masa = mat("#d99a4e", 0.7), pep = mat("#b8322c", 0.5), alb = mat("#2d7a2a", 0.6);
  const plato = new THREE.Group(); plato.position.set(-1.65, 0, 0.1); g.add(plato);
  const pl = cilindro(0.66, 0.6, 0.05, mat("#fbfaf6", 0.25), 40); pl.position.y = 0.025; plato.add(pl);
  const borde = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.025, 8, 40), mat("#1f5fa8", 0.3)); borde.rotation.x = Math.PI / 2; borde.position.y = 0.05; plato.add(borde);
  const porciones = [];
  for (let i = 0; i < 7; i++) {
    const p = new THREE.Group(); g.add(p);
    const cuña = new THREE.Group(); cuña.rotation.y = i * L; p.add(cuña);
    const base = sombra(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.05, 12, 1, false, 0.02, L - 0.04), [masa, mq, masa])); base.position.y = 0.085; cuña.add(base);
    const bo = new THREE.Group(); bo.rotation.y = -Math.PI / 2; cuña.add(bo);
    const cor = new THREE.Mesh(new THREE.TorusGeometry(R - 0.02, 0.05, 8, 12, L - 0.04), masa); cor.rotation.x = -Math.PI / 2; cor.rotation.z = 0.02; cor.position.y = 0.1; cor.castShadow = true; bo.add(cor);
    for (const [rad, da] of [[0.38, 0.45], [0.22, 0.6], [0.48, 0.2]]) { const pe = cilindro(0.055, 0.055, 0.015, pep, 14); const a = L * da; pe.position.set(Math.sin(a) * rad, 0.118, Math.cos(a) * rad); cuña.add(pe); }
    const hj = esferaS(0.03, alb); hj.scale.set(1.4, 0.3, 1); const a2 = L * 0.75; hj.position.set(Math.sin(a2) * 0.3, 0.12, Math.cos(a2) * 0.3); cuña.add(hj);
    porciones.push({ p, mid: i * L + L / 2 });
  }
  const destinos = [[0, 0.06], [0.2, 0.18], [-0.2, 0.18], [0.18, -0.16], [-0.18, -0.16], [0, 0.1]].map(([x, z], k) => [plato.position.x + x * 0.8, 0.06 + Math.floor(k / 3) * 0.05, plato.position.z + z]);
  const etP = etiqueta("TU PENSIÓN", "6 de 7", { fondo: "#1f9d6b", colT: "#ffffff" }); const ep = plano(0.9, 0.53, etP.tex, { transparent: true }); ep.position.set(plato.position.x, 0.75, plato.position.z + 0.1); g.add(ep);
  const etB = etiqueta("TU BASE", "7 de 7"); const eb = plano(0.9, 0.53, etB.tex, { transparent: true }); eb.position.set(0, 0.75, 0.1); g.add(eb);
  return generico(raiz, (t, p) => {
    const t0 = p.reparte?.t ?? 1e9;
    porciones.forEach(({ p: q, mid }, i) => {
      if (i === 6) { q.position.set(0, 0, 0); q.rotation.set(0, 0, 0); const k = clamp((t - t0 - 6 * 0.32) / 0.4); q.position.y = 0.05 * Math.sin(k * Math.PI); return; }
      const k = suave((t - t0 - i * 0.32) / 0.45), d = destinos[i];
      // sale hacia fuera, sube y baja en el plato
      const sx = Math.sin(mid) * 0.06 * Math.min(1, k * 4), sz = Math.cos(mid) * 0.06 * Math.min(1, k * 4);
      q.position.set(sx + (d[0] - Math.sin(mid) * 0.32) * k, d[1] * k + 0.35 * Math.sin(k * Math.PI), sz + (d[2] - Math.cos(mid) * 0.32) * k);
      q.rotation.y = 0;
    });
    const kp = clamp((t - t0 - 6 * 0.32) / 0.4); ep.visible = kp > 0; ep.scale.setScalar(Math.max(0.001, rebote(kp)));
    eb.visible = t < t0 + 0.2;
  });
}

// Dos pilas de cajas de pizza que llegan a la misma altura: 12 cajas gordas (sueldo, 12 × 2.000) y 14 finas
// (pensión, 14 × 1.714). Se apilan desde `izq` y `der`; arriba, «24.000 € al año».
export function cajasPizza() {
  const g = new THREE.Group(), tapa = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#e8d2ae"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(w / 2, h / 2, 78, 0, 7); ctx.fill(); ctx.fillStyle = "#fbfaf6"; ctx.font = `italic 900 56px Georgia, serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Gino", w / 2, h / 2 + 4); });
  const lado = (col) => lienzo(256, 64, (ctx, w, h) => { ctx.fillStyle = "#d9bf94"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = col; ctx.fillRect(0, h - 10, w, 10); });
  const pilas = [];
  for (const [x, n, hh, col, tit, sub] of [[-0.6, 12, 0.14, "#1f5fa8", "SUELDO", "12 × 2.000 €"], [0.6, 14, 0.12, "#1f9d6b", "PENSIÓN", "14 × 1.714 €"]]) {
    const pila = new THREE.Group(); pila.position.x = x; g.add(pila); const cajas = [];
    const ml = new THREE.MeshStandardMaterial({ map: lado(col).tex, roughness: 0.85 }), mt = new THREE.MeshStandardMaterial({ map: tapa.tex, roughness: 0.85 });
    for (let k = 0; k < n; k++) { const c = sombra(new THREE.Mesh(new THREE.BoxGeometry(0.88, hh * 0.92, 0.88), [ml, ml, mt, ml, ml, ml])); c.position.y = hh * (k + 0.5); c.rotation.y = (k % 3 - 1) * 0.04; pila.add(c); cajas.push(c); }
    const etq = etiqueta(tit, sub, { fondo: col, colT: "#ffffff" }); const pe = plano(0.92, 0.54, etq.tex, { transparent: true }); pe.position.set(0, 0.32, 0.47); pila.add(pe);
    pilas.push({ cajas, n, hh, pe });
  }
  const tot = etiqueta("AL AÑO", "24.000 €", { fondo: "#13213b" }); const pt = plano(1.6, 0.94, tot.tex, { transparent: true }); pt.position.set(0, 2.25, 0.1); g.add(pt);
  const linea = caja(2.2, 0.025, 0.025, mat("#ffd166", 0.4, { emissive: "#ffd166", emissiveIntensity: 0.4 }), 0.005); linea.position.set(0, 12 * 0.14 + 0.02, 0.45); g.add(linea);
  return generico(g, (t, p) => {
    const ts = [p.izq?.t ?? -1, p.der?.t ?? -1]; let fin = 0;
    pilas.forEach((pi, j) => { pi.cajas.forEach((c, k) => { const kk = clamp((t - ts[j] - k * 0.08) / 0.18); c.visible = kk > 0; c.position.y = pi.hh * (k + 0.5) + (1 - kk) * 0.6; }); const listo = clamp((t - ts[j] - pi.n * 0.08) / 0.3); pi.pe.visible = t > ts[j]; pi.pe.position.y = 0.32 + listo * 0; fin = Math.max(fin, ts[j] + pi.n * 0.08); });
    const kt = clamp((t - Math.max(ts[0], ts[1]) - 14 * 0.08 - 0.1) / 0.35); pt.visible = kt > 0; pt.scale.setScalar(Math.max(0.001, rebote(kt))); linea.visible = kt > 0; linea.scale.x = Math.max(0.001, kt);
  });
}

// ---------- Azotea: baldosa de barro, pretil encalado, depósito de agua, antenas, chimenea, tendedero con ropa
// que se mueve, geranios y la ciudad al fondo ----------
export function azotea() {
  const g = new THREE.Group(), ZP = -3.2, r = azar(641);
  const bar = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#e9dcc8"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 0.9 + ((i * 7 + j * 3) % 5) * 0.04; const c = new THREE.Color("#c97a52").multiplyScalar(v); ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(i * 64 + 3, j * 64 + 3, 58, 58); } });
  bar.tex.wrapS = bar.tex.wrapT = THREE.RepeatWrapping; bar.tex.repeat.set(18, 10); suelo(g, bar.tex, 0.85, 34, 18, 2);
  const cal = estuco("#f6f2ea", 643, 6);
  const pretil = caja(34, 1.15, 0.3, cal, 0.02); pretil.position.set(0, 0.575, ZP); g.add(pretil);
  const albardilla = caja(34.2, 0.08, 0.42, mat("#b8643c", 0.8), 0.01); albardilla.position.set(0, 1.19, ZP); g.add(albardilla);
  // Geranios en el pretil
  for (const x of [-4.6, -3.2, 2.9, 4.4]) { const m = caja(0.9, 0.32, 0.3, mat("#b8643c", 0.7), 0.03); m.position.set(x, 1.39, ZP); g.add(m); for (let k = 0; k < 8; k++) { const h = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.12, 1), mat("#3f7a3a", 0.75))); h.position.set(x - 0.35 + k * 0.1, 1.62 + r() * 0.1, ZP + (r() - 0.5) * 0.15); g.add(h); if (k % 2 === 0) { const f = esferaS(0.07, mat(["#e63946", "#ff6fa1"][k % 4 ? 1 : 0], 0.5)); f.position.set(x - 0.35 + k * 0.1, 1.78 + r() * 0.08, ZP + 0.05); g.add(f); } } }
  // Depósito de agua, antenas y chimenea
  const dep = new THREE.Group(); dep.position.set(4.3, 0, -1.8); g.add(dep);
  const tanque = cilindro(0.7, 0.7, 1.3, mat("#dfe3e6", 0.4, { metalness: 0.3 }), 28); tanque.position.y = 1.35; dep.add(tanque);
  const tap = cilindro(0.72, 0.72, 0.08, mat("#2a9d8f", 0.4), 28); tap.position.y = 2.04; dep.add(tap);
  for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) { const pa = caja(0.08, 0.7, 0.08, mat("#5a6068", 0.4, { metalness: 0.6 }), 0.01); pa.position.set(dx, 0.35, dz); dep.add(pa); }
  const metal = mat("#8a9098", 0.35, { metalness: 0.7 });
  for (const [x, z, h] of [[-3.4, -2.6, 3.4], [1.6, -2.8, 2.8]]) { const mas = cilindro(0.03, 0.03, h, metal, 6); mas.position.set(x, h / 2 + 0.2, z); g.add(mas); for (let k = 0; k < 5; k++) { const v = cilindro(0.012, 0.012, 1.1 - k * 0.15, metal, 4); v.rotation.z = Math.PI / 2; v.position.set(x, h - 0.2 - k * 0.18, z); g.add(v); } }
  const chi = caja(0.6, 1.6, 0.6, new THREE.MeshStandardMaterial({ map: texLadrillo("#a8583a", "#e0d2bc", 649), roughness: 0.9 }), 0.02); chi.position.set(-1.5, 0.8, -2.7); g.add(chi);
  const sombrero = caja(0.8, 0.1, 0.8, mat("#7a3a2a", 0.8), 0.02); sombrero.position.set(-1.5, 1.7, -2.7); g.add(sombrero);
  // Tendedero con ropa tendida
  const cuerda = mat("#f4f1ea", 0.7), pos = [-5.2, 5.2];
  for (const x of pos) { const po = cilindro(0.04, 0.04, 2.8, metal, 8); po.position.set(x, 1.4, -1.1); g.add(po); const tr = cilindro(0.02, 0.02, 0.6, metal, 6); tr.rotation.x = Math.PI / 2; tr.position.set(x, 2.75, -1.1); g.add(tr); }
  for (const dz of [-0.25, 0.25]) { const c = cilindro(0.008, 0.008, 10.4, cuerda, 4); c.rotation.z = Math.PI / 2; c.position.set(0, 2.74, -1.1 + dz); g.add(c); }
  const ropa = [];
  [[-4.4, "#3a86ff", 0.8, 1.0], [-3.3, "#ffffff", 1.2, 1.4], [-2.0, "#ffd166", 0.6, 0.7], [2.1, "#e76f51", 0.7, 0.8], [3.2, "#ffffff", 1.3, 1.3], [4.4, "#2a9d8f", 0.7, 0.9]].forEach(([x, col, w, h], i) => {
    const pr = new THREE.Group(); pr.position.set(x, 2.74, -1.1 + (i % 2 ? 0.25 : -0.25)); g.add(pr);
    const tela = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 6, 6), mat(col, 0.9, { side: THREE.DoubleSide })); tela.position.y = -h / 2; tela.castShadow = true; pr.add(tela);
    for (const dx of [-w / 2 + 0.05, w / 2 - 0.05]) { const pz = caja(0.03, 0.08, 0.03, mat("#e63946", 0.5), 0.005); pz.position.set(dx, 0, 0.02); pr.add(pz); }
    ropa.push(pr);
  });
  // Mesa de plástico con dos sillas y caseta de la escalera
  const plas = mat("#f4f4f1", 0.5);
  const mesa = new THREE.Group(); mesa.position.set(-4.2, 0, 0.2); g.add(mesa);
  const tab = cilindro(0.55, 0.55, 0.05, plas, 28); tab.position.y = 0.72; mesa.add(tab); const pata = cilindro(0.05, 0.05, 0.7, plas, 10); pata.position.y = 0.36; mesa.add(pata); const pie = cilindro(0.3, 0.3, 0.04, plas, 20); pie.position.y = 0.02; mesa.add(pie);
  const vaso = cilindro(0.06, 0.05, 0.16, mat("#e9f4f8", 0.05, { transparent: true, opacity: 0.6 }), 12); vaso.position.y = 0.83; mesa.add(vaso);
  const caseta = new THREE.Group(); caseta.position.set(-5.8, 0, -1.6); g.add(caseta);
  const cuerpoC = caja(1.8, 2.6, 1.8, cal, 0.02); cuerpoC.position.y = 1.3; caseta.add(cuerpoC);
  const puerta = caja(0.9, 2.0, 0.05, mat("#2a6f97", 0.5), 0.02); puerta.position.set(0.3, 1.0, 0.92); caseta.add(puerta);
  g.add(cieloLejano("ciudad"));
  g.userData.anim = (t) => { ropa.forEach((pr, i) => { pr.rotation.x = 0.12 * Math.sin(t * 1.8 + i) + 0.08; pr.rotation.y = 0.05 * Math.sin(t * 1.3 + i * 2); }); };
  return g;
}

// Techo de cristal «MÁXIMA 2027: 3.481 €» con columnas de monedas que crecen: columnas = [{v, titulo, t}].
// Una columna que pasaría del techo se para en él, el cristal tiembla y se agrieta (pero no se rompe).
export function techoCristal(columnas = [], maximo = 3481, alto = 2.7, sep = 1.15) {
  const g = new THREE.Group(), oro = mat("#e2b84a", 0.3, { metalness: 0.8 }), oroO = mat("#b8902e", 0.35, { metalness: 0.8 });
  const n = columnas.length, ancho = Math.max(2.6, n * sep + 0.5);
  const marcoM = mat("#2b2f36", 0.35, { metalness: 0.6 });
  for (const x of [-ancho / 2, ancho / 2]) { const pa = caja(0.1, alto + 0.25, 0.1, marcoM, 0.02); pa.position.set(x, (alto + 0.25) / 2, -0.55); g.add(pa); const pb = caja(0.1, alto + 0.25, 0.1, marcoM, 0.02); pb.position.set(x, (alto + 0.25) / 2, 0.55); g.add(pb); }
  const techo = new THREE.Group(); techo.position.y = alto + 0.03; g.add(techo);
  const grieta = lienzo(1024, 512, (ctx, w, h, k = 0) => { ctx.clearRect(0, 0, w, h); if (k <= 0) return; ctx.strokeStyle = `rgba(255,255,255,${0.9 * k})`; ctx.lineWidth = 5; const rr = azar(653); const cx = w * 0.5 + (columnas.findIndex((c) => c.v > maximo) - (n - 1) / 2) * (w / ancho) * sep, cy = h / 2; for (let j = 0; j < 9; j++) { ctx.beginPath(); ctx.moveTo(cx, cy); let x = cx, y = cy; const a = (j / 9) * Math.PI * 2; for (let s = 0; s < 5; s++) { x += Math.cos(a + (rr() - 0.5)) * 40 * k; y += Math.sin(a + (rr() - 0.5)) * 30 * k; ctx.lineTo(x, y); } ctx.stroke(); } });
  const cristal = new THREE.Mesh(new THREE.BoxGeometry(ancho, 0.05, 1.2), new THREE.MeshStandardMaterial({ color: "#bfe6f5", transparent: true, opacity: 0.42, roughness: 0.05, metalness: 0.1 })); techo.add(cristal);
  const gr = new THREE.Mesh(new THREE.PlaneGeometry(ancho, 1.2), new THREE.MeshBasicMaterial({ map: grieta.tex, transparent: true, depthWrite: false })); gr.rotation.x = -Math.PI / 2; gr.position.y = 0.03; techo.add(gr);
  const filo = caja(ancho + 0.1, 0.08, 0.08, marcoM, 0.02); filo.position.set(0, 0, 0.62); techo.add(filo);
  const et = lienzo(1024, 220, (ctx, w, h) => { ctx.fillStyle = "#c24b43"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ajusta(ctx, "MÁXIMA 2027: 3.481 €", w - 60, 900, 110); ctx.fillText("MÁXIMA 2027: 3.481 €", w / 2, h / 2 + 4); });
  const pe = plano(Math.min(3.2, ancho), Math.min(3.2, ancho) * 0.215, et.tex, { transparent: true }); pe.position.set(0, 0.32, 0.64); techo.add(pe);
  const cols = columnas.map((c, i) => {
    const x = (i - (n - 1) / 2) * sep, gc = new THREE.Group(); gc.position.x = x; g.add(gc);
    const monedas = []; const nM = 40;
    for (let k = 0; k < nM; k++) { const m = cilindro(0.34, 0.34, alto / nM * 0.88, k % 2 ? oro : oroO, 28); m.position.y = (k + 0.5) * alto / nM; m.position.x = Math.sin(k * 1.7) * 0.015; gc.add(m); monedas.push(m); }
    const l = lienzo(512, 300, (ctx, w, h, v = 0) => { ctx.fillStyle = c.v > maximo ? "#13213b" : "#1f9d6b"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#ffd166"; ajusta(ctx, c.titulo || "", w - 40, 800, 70); ctx.fillText(c.titulo || "", w / 2, 85); ctx.fillStyle = "#ffffff"; const s = `${Math.round(v).toLocaleString("es-ES").replace(/\u00a0/g, ".")} €`; ajusta(ctx, s, w - 40, 900, 120); ctx.fillText(s, w / 2, 205); });
    const pl = plano(0.95, 0.56, l.tex, { transparent: true }); pl.position.z = 0.4; gc.add(pl);
    return { c, monedas, l, pl, ult: -1 };
  });
  return generico(g, (t) => {
    let golpe = -1;
    for (const o of cols) {
      const k = suave((t - (o.c.t ?? -9)) / 1.1), v = Math.min(o.c.v, maximo) * k, h = v / maximo * alto;
      if (o.c.v > maximo && k >= 0.999) golpe = (o.c.t ?? 0) + 1.1;
      const nVis = Math.round(h / alto * o.monedas.length); o.monedas.forEach((m, j) => { m.visible = j < nVis; });
      o.pl.visible = k > 0.02; o.pl.position.y = h + 0.35;
      const mostrar = k >= 1 ? Math.min(o.c.v, maximo) : Math.round(v / 10) * 10; if (mostrar !== o.ult) { o.ult = mostrar; o.l.redibujar(mostrar); }
    }
    const kg = golpe < 0 ? -1 : t - golpe;
    techo.position.y = alto + 0.03 + (kg >= 0 ? 0.04 * Math.sin(kg * 40) * Math.exp(-kg * 4) : 0);
    const kgr = kg < 0 ? 0 : clamp(kg / 0.3); if (kgr !== grieta.ultK) { grieta.ultK = kgr; grieta.redibujar(kgr); }
  });
}

// =====================================================================================================
// Reel 02 · Rescate del plan de pensiones: presa con compuertas en el río, gestoría y mirador sobre el embalse
// =====================================================================================================

// Agua animada (textura de ondas que se desplaza)
function agua(w, d, color = "#3f8fb5", rep = [6, 4]) {
  const l = lienzo(512, 512, (ctx, W, Hh) => { ctx.fillStyle = color; ctx.fillRect(0, 0, W, Hh); const rr = azar(661); for (let k = 0; k < 220; k++) { ctx.strokeStyle = `rgba(255,255,255,${0.12 + rr() * 0.25})`; ctx.lineWidth = 2 + rr() * 3; const x = rr() * W, y = rr() * Hh, a = 20 + rr() * 50; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + a / 2, y - 6, x + a, y); ctx.stroke(); } });
  l.tex.wrapS = l.tex.wrapT = THREE.RepeatWrapping; l.tex.repeat.set(...rep);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: l.tex, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.92 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  return { m, tex: l.tex };
}
function hierba(rep = [14, 6], base = "#7fae5c") { const c = texRuido(base, 512, 512, 20000, 667, ["40,80,30", "190,230,140"], 0.12); c.tex.wrapS = c.tex.wrapT = THREE.RepeatWrapping; c.tex.repeat.set(...rep); return c.tex; }
const roca = (r, s, col = "#8d8a84") => { const m = sombra(new THREE.Mesh(new THREE.DodecahedronGeometry(s, 1), mat(col, 0.95))); m.scale.set(1.2 + r() * 0.5, 0.6 + r() * 0.4, 1 + r() * 0.4); m.rotation.set(r(), r() * 3, r()); return m; };

// ---------- Presa: muro de hormigón con pasarela y barandilla, embalse detrás, río que baja por delante entre orillas
// de hierba y rocas, caseta de control con rótulo, farolas, pinos y montes ----------
export function presa() {
  const g = new THREE.Group(), r = azar(671), ZM = -4.2;
  const prado = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshStandardMaterial({ map: hierba(), roughness: 0.95 })); prado.rotation.x = -Math.PI / 2; prado.position.z = 4; prado.receiveShadow = true; g.add(prado);
  // Camino de tierra donde están los muñecos
  const tierra = texRuido("#c9ad84", 512, 512, 16000, 673, ["120,90,60", "240,220,190"], 0.1); tierra.tex.wrapS = tierra.tex.wrapT = THREE.RepeatWrapping; tierra.tex.repeat.set(8, 3);
  const camino = new THREE.Mesh(new THREE.PlaneGeometry(40, 3.4), new THREE.MeshStandardMaterial({ map: tierra.tex, roughness: 0.95 })); camino.rotation.x = -Math.PI / 2; camino.position.set(0, 0.01, 0.6); camino.receiveShadow = true; g.add(camino);
  // Río al pie de la presa (canal) con agua que corre hacia los lados
  const rio = agua(40, 2.2, "#3f8fb5", [10, 1]); rio.m.position.set(0, -0.15, -2.2); g.add(rio.m);
  const cauce = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.6), mat("#5a6a6e", 0.9)); cauce.rotation.x = -Math.PI / 2; cauce.position.set(0, -0.3, -2.2); g.add(cauce);
  const orilla = caja(40, 0.4, 0.3, mat("#9a958c", 0.9), 0.02); orilla.position.set(0, -0.1, -1.05); g.add(orilla);
  for (let k = 0; k < 14; k++) { const ro = roca(r, 0.25 + r() * 0.2); ro.position.set(-9 + k * 1.4 + r() * 0.5, -0.05, -1.0 + r() * 0.2); g.add(ro); }
  // Muro de la presa (hormigón con juntas) y pasarela arriba
  const horm = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#c9c5bc"; ctx.fillRect(0, 0, w, h); const rr = azar(677); for (let k = 0; k < 9000; k++) { ctx.fillStyle = `rgba(${rr() > 0.5 ? "90,90,90" : "255,255,255"},${0.05 + rr() * 0.06})`; ctx.fillRect(rr() * w, rr() * h, 2, 2); } ctx.strokeStyle = "rgba(80,80,80,0.35)"; ctx.lineWidth = 3; for (let y = 0; y < h; y += 128) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); } for (let x = 0; x < w; x += 170) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); } ctx.fillStyle = "rgba(60,80,70,0.25)"; for (let x = 0; x < w; x += 9) ctx.fillRect(x, h - 60 - rr() * 40, 6, 100); });
  horm.tex.wrapS = horm.tex.wrapT = THREE.RepeatWrapping; horm.tex.repeat.set(5, 1.2);
  const hm = new THREE.MeshStandardMaterial({ map: horm.tex, roughness: 0.9 });
  // 24-12: muro más bajo y sin barandilla, que quedaba detrás de los titulares
  const muro = caja(24, 4.4, 1.6, hm, 0.02); muro.position.set(0, 1.9, ZM); g.add(muro);
  const pasarela = caja(24.4, 0.22, 2.0, mat("#a9a49a", 0.85), 0.02); pasarela.position.set(0, 4.2, ZM + 0.1); g.add(pasarela);
  // Embalse detrás (agua alta) y caseta de control
  const emb = agua(60, 30, "#2f7ea6", [12, 6]); emb.m.position.set(0, 3.7, ZM - 15.8); g.add(emb.m);
  const caseta = new THREE.Group(); caseta.position.set(-7.5, 4.3, ZM); g.add(caseta);
  const cc = caja(2.6, 2.0, 1.8, estuco("#efe8d8", 679, 2), 0.02); cc.position.y = 1.0; caseta.add(cc);
  const tc = caja(2.9, 0.15, 2.1, mat("#a8432f", 0.7), 0.02); tc.position.y = 2.07; caseta.add(tc);
  const vc = caja(0.9, 0.7, 0.05, mat("#bfe0ef", 0.1, { metalness: 0.3 }), 0.01); vc.position.set(0.4, 1.2, 0.92); caseta.add(vc);
  const ro = rotulo("PRESA DEL VALLE", { w: 1400, h: 220, fondo: "#2f6f8f", color: "#ffffff", tam: 130 });
  const pro = plano(4.2, 0.66, ro.tex, { roughness: 0.5 }); pro.position.set(0, 3.3, ZM + 0.82); g.add(pro);
  g.userData.partes = { rotulo: pro };
  // Pinos y montes
  const pino = (x, z, h) => { const p = new THREE.Group(); p.position.set(x, 0, z); g.add(p); const tr = cilindro(0.12, 0.18, h * 0.4, mat("#6b4a33", 0.9), 8); tr.position.y = h * 0.2; p.add(tr); for (let k = 0; k < 3; k++) { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(h * (0.32 - k * 0.07), h * 0.45, 12), mat(["#2f6a3a", "#3a7a44", "#4a8a50"][k], 0.85))); c.position.y = h * (0.45 + k * 0.2); p.add(c); } };
  pino(-11, -1.5, 4.5); pino(-9.6, -2.6, 3.8); pino(10, -1.8, 4.4); pino(11.6, -0.6, 3.6); pino(-6.5, 1.8, 3.2); pino(6.8, 2.2, 3.4);
  for (const x of [-4.5, 4.5]) { const f = farolaClasica(x, -0.6, 0, 3.8); g.add(f); }
  g.add(cieloLejano("montes"));
  g.userData.anim = (t) => { rio.tex.offset.x = t * 0.08; emb.tex.offset.set(t * 0.01, t * 0.004); };
  return g;
}

// Tres compuertas en el muro de la presa con rótulo y chorro de agua: puertas = [{texto, color}];
// aperturas = [{t, puerta, nivel 0..1}] (la compuerta sube y el agua sale según el nivel)
export function compuertas(puertas = [{ texto: "ANTES DE 2007" }, { texto: "DESDE 2007" }]) {
  const g = new THREE.Group(), n = puertas.length, sep = 2.2, acero = mat("#4f6f7f", 0.35, { metalness: 0.6 });
  const chorros = [], hojas = [];
  puertas.forEach((pu, i) => {
    const x = (i - (n - 1) / 2) * sep;
    const marco = caja(1.9, 3.0, 0.25, mat("#5a6068", 0.4, { metalness: 0.6 }), 0.03); marco.position.set(x, 1.6, 0); g.add(marco);
    const hueco = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.6), mat("#1b2a33", 0.9)); hueco.position.set(x, 1.5, 0.13); g.add(hueco);
    const hoja = new THREE.Group(); hoja.position.set(x, 0, 0.2); g.add(hoja);
    const plancha = caja(1.6, 2.65, 0.12, acero, 0.02); plancha.position.y = 1.5; hoja.add(plancha);
    for (const y of [0.6, 1.2, 1.8, 2.4]) { const nerv = caja(1.62, 0.08, 0.16, mat("#3b5562", 0.35, { metalness: 0.6 }), 0.01); nerv.position.y = y; hoja.add(nerv); }
    const et = lienzo(640, 200, (ctx, w, h) => { ctx.fillStyle = pu.color || "#ffd166"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ajusta(ctx, pu.texto, w - 40, 900, 96); ctx.fillText(pu.texto, w / 2, h / 2 + 4); });
    // 24-12: el cartel va fijo en el dintel, por encima de la compuerta, para que no lo tape nadie
    const pe = plano(1.95, 0.61, et.tex, { transparent: true }); pe.position.set(x, 3.48, 0.2); g.add(pe);
    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 8, 24), mat("#c24b43", 0.4)); volante.position.set(x + 0.62, 2.75, 0.32); g.add(volante);
    // chorro: lámina de agua que cae al río
    const cl = lienzo(256, 512, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(190,230,250,0.95)"); gr.addColorStop(1, "rgba(120,190,230,0.6)"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 4; for (let x2 = 8; x2 < w; x2 += 22) { ctx.beginPath(); ctx.moveTo(x2, 0); ctx.lineTo(x2 + 6, h); ctx.stroke(); } });
    cl.tex.wrapT = THREE.RepeatWrapping;
    const chorro = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1, 1, 8), new THREE.MeshStandardMaterial({ map: cl.tex, transparent: true, roughness: 0.1, emissive: "#9fd4ef", emissiveIntensity: 0.25, side: THREE.DoubleSide, depthWrite: false })); g.add(chorro);
    const espuma = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 10), mat("#f4fbff", 0.6, { transparent: true, opacity: 0.85 }))); espuma.scale.set(1.6, 0.35, 0.8); espuma.position.set(x, -0.05, 1.6); g.add(espuma);
    chorros.push({ chorro, tex: cl.tex, espuma, x }); hojas.push(hoja);
  });
  return generico(g, (t, p) => {
    const niv = puertas.map(() => 0);
    for (const a of p.aperturas || []) { if (a.t === undefined || t < a.t) continue; const k = suave((t - a.t) / 1.0); niv[a.puerta] = niv[a.puerta] + (a.nivel - niv[a.puerta]) * k; }
    niv.forEach((v, i) => {
      hojas[i].position.y = v * 1.6;
      const c = chorros[i], abre = v * 1.6;
      c.chorro.visible = v > 0.02; c.espuma.visible = v > 0.02;
      // de la parte baja de la compuerta (y = abre / 2) en curva hasta el río (z = 1.6)
      const pos = c.chorro.geometry.attributes.position;
      for (let j = 0; j < pos.count; j++) { const u = pos.getY(j) + 0.5; /* 0 abajo .. 1 arriba en la geometría */ const s = 1 - u; const y = Math.max(0.02, abre * 0.5) * (1 - s * s) - 0.1 * s; const z = 0.3 + s * 1.3; pos.setXYZ(j, (pos.getX(j) / 1.4) * 1.4 * Math.max(0.3, Math.min(1, v * 1.4)), y, z); }
      pos.needsUpdate = true; c.chorro.position.set(c.x, 0, 0); c.tex.offset.y = t * 1.6;
      c.espuma.scale.set(1.6 * Math.max(0.3, v), 0.35 + 0.05 * Math.sin(t * 9 + i), 0.8);
    });
  });
}

// Sello redondo «−40 %» que cae y se queda (en una superficie o flotando frente a la cámara)
export function selloDescuento(texto = "−40 %", sub = "HACIENDA", color = "#c24b43") {
  const g = new THREE.Group();
  const l = lienzo(512, 512, (ctx, w, h) => { ctx.clearRect(0, 0, w, h); ctx.strokeStyle = color; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(w / 2, h / 2, 228, 0, 7); ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(w / 2, h / 2, 190, 0, 7); ctx.stroke(); ctx.fillStyle = color; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ajusta(ctx, texto, 330, 900, 150); ctx.fillText(texto, w / 2, h / 2 + 10); ctx.font = `800 46px ${FUENTE}`; ctx.fillText(sub, w / 2, h / 2 - 120); ctx.fillText("★ ★ ★", w / 2, h / 2 + 125); });
  const disco = new THREE.Mesh(new THREE.CircleGeometry(0.7, 48), new THREE.MeshStandardMaterial({ map: l.tex, transparent: true, roughness: 0.6, side: THREE.DoubleSide, depthWrite: false })); g.add(disco);
  return generico(g, (t, p, dt) => { const k = clamp(dt / 0.35); disco.scale.setScalar(2.2 - 1.2 * suave(k)); disco.rotation.z = -0.2 + 0.08 * (1 - k); disco.material.opacity = clamp(dt / 0.12); });
}

// ---------- Gestoría: suelo de tarima, pared gris azulada con cuadro y diplomas, mesa con ordenador, archivadores
// con carpetas de colores, estantería con códigos fiscales, ventana con persiana y planta ----------
export function gestoria() {
  const g = new THREE.Group(), ZP = -3.4, r = azar(691);
  const tm = texMadera(1024, 1024, 9, "#b08a5c"); tm.tex.wrapS = tm.tex.wrapT = THREE.RepeatWrapping; tm.tex.repeat.set(5, 3); suelo(g, tm.tex, 0.55);
  pared(g, estuco("#d5dfe6", 693, 6), ZP - 0.01);
  const zoc = caja(30, 0.16, 0.05, mat("#f4f1ea", 0.5), 0.01); zoc.position.set(0, 0.08, ZP + 0.02); g.add(zoc);
  // Ventana con persiana de lamas
  const ven = new THREE.Group(); ven.position.set(3.0, 2.6, ZP + 0.02); g.add(ven);
  const marco = caja(2.4, 2.0, 0.08, mat("#f4f1ea", 0.4), 0.02); ven.add(marco);
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.8), new THREE.MeshBasicMaterial({ map: cieloCalle(false).tex })); cielo.position.z = 0.045; ven.add(cielo);
  for (let k = 0; k < 9; k++) { const la = caja(2.2, 0.08, 0.02, mat("#e8e2d4", 0.6), 0.005); la.position.set(0, 0.85 - k * 0.12, 0.06); la.rotation.x = 0.6; ven.add(la); }
  // Mesa con ordenador, bandeja de papeles, flexo y calculadora
  const mesa = new THREE.Group(); mesa.position.set(-0.2, 0, -2.3); g.add(mesa);
  const tab = caja(3.2, 0.08, 1.2, mat("#7a5236", 0.5), 0.02); tab.position.y = 1.0; mesa.add(tab);
  for (const x of [-1.5, 1.5]) { const la = caja(0.08, 1.0, 1.1, mat("#5a6068", 0.4, { metalness: 0.5 }), 0.02); la.position.set(x, 0.5, 0); mesa.add(la); }
  const pant = caja(1.1, 0.7, 0.05, mat("#1d1f24", 0.3), 0.02); pant.position.set(-0.6, 1.55, -0.3); mesa.add(pant);
  const pl = lienzo(512, 320, (ctx, w, h) => { ctx.fillStyle = "#eef3f8"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#1f5fa8"; ctx.fillRect(0, 0, w, 50); ctx.fillStyle = "#ffffff"; ctx.font = `800 30px ${FUENTE}`; ctx.fillText("Renta 2027", 20, 35); ctx.fillStyle = "#13213b"; ctx.font = `600 24px ${FUENTE}`; for (let k = 0; k < 6; k++) { ctx.fillRect(30, 80 + k * 38, 200 + (k * 53) % 180, 14); } });
  const scr = plano(1.0, 0.6, pl.tex, { emissive: "#ffffff", emissiveMap: pl.tex, emissiveIntensity: 0.5 }); scr.position.set(-0.6, 1.55, -0.27); mesa.add(scr);
  const pie = caja(0.08, 0.3, 0.08, mat("#1d1f24", 0.3), 0.01); pie.position.set(-0.6, 1.16, -0.32); mesa.add(pie);
  const teclado = caja(0.8, 0.03, 0.25, mat("#e8e8e4", 0.4), 0.01); teclado.position.set(-0.6, 1.06, 0.05); mesa.add(teclado);
  for (let k = 0; k < 4; k++) { const pp = caja(0.42, 0.015, 0.3, mat(["#fbfaf6", "#f4e9c8", "#fbfaf6", "#dfeaf2"][k], 0.8), 0.003); pp.position.set(0.7, 1.05 + k * 0.02, 0.1); pp.rotation.y = 0.1 * (k - 1.5); mesa.add(pp); }
  const flexo = new THREE.Group(); flexo.position.set(1.3, 1.04, -0.3); mesa.add(flexo);
  const fb = cilindro(0.12, 0.14, 0.04, mat("#2a9d8f", 0.4), 16); flexo.add(fb); const fa = cilindro(0.02, 0.02, 0.6, mat("#2a9d8f", 0.4), 6); fa.position.set(0, 0.3, 0); fa.rotation.z = 0.3; flexo.add(fa);
  const fc = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.18, 16, 1, true), mat("#2a9d8f", 0.4, { side: THREE.DoubleSide })); fc.position.set(-0.17, 0.62, 0); fc.rotation.z = 0.9; flexo.add(fc);
  const calc = caja(0.22, 0.03, 0.3, mat("#3d405b", 0.4), 0.01); calc.position.set(0.15, 1.06, 0.2); mesa.add(calc);
  const silla = new THREE.Group(); silla.position.set(-0.4, 0, -3.1); g.add(silla);
  const sa = caja(0.7, 0.12, 0.6, mat("#13213b", 0.5), 0.05); sa.position.y = 0.6; silla.add(sa); const sr = caja(0.7, 0.9, 0.1, mat("#13213b", 0.5), 0.05); sr.position.set(0, 1.1, -0.28); silla.add(sr);
  // Archivadores con carpetas de colores y estantería
  for (const x of [-4.4, -3.6]) { const ar = caja(0.75, 1.6, 0.7, mat("#8a9098", 0.35, { metalness: 0.6 }), 0.02); ar.position.set(x, 0.8, ZP + 0.4); g.add(ar); for (let k = 0; k < 3; k++) { const tir = caja(0.6, 0.02, 0.02, mat("#2b2f36", 0.3), 0.005); tir.position.set(x, 0.35 + k * 0.5, ZP + 0.76); g.add(tir); } }
  for (const [y, n] of [[2.25, 12], [2.95, 10], [3.65, 11]]) { const es = caja(2.4, 0.06, 0.4, mat("#7a5236", 0.5), 0.01); es.position.set(-4.0, y, ZP + 0.22); g.add(es); for (let k = 0; k < n; k++) { const ca = caja(0.15, 0.55, 0.32, mat(["#c24b43", "#1f5fa8", "#e9c46a", "#2a9d8f", "#7b5ea7"][(k + Math.floor(y)) % 5], 0.6), 0.01); ca.position.set(-5.1 + k * 0.19, y + 0.3, ZP + 0.22); ca.rotation.z = k === n - 1 ? 0.25 : 0; g.add(ca); } }
  // Diplomas y cuadro
  const diploma = (ctx, w, h) => { ctx.fillStyle = "#fbf7ee"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#c9a24a"; ctx.lineWidth = 12; ctx.strokeRect(20, 20, w - 40, h - 40); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.font = `italic 700 46px Georgia, serif`; ctx.fillText("Gestor Administrativo", w / 2, 140); ctx.font = `500 30px ${FUENTE}`; for (let k = 0; k < 4; k++) ctx.fillRect(110, 200 + k * 40, w - 220, 8); ctx.fillStyle = "#c24b43"; ctx.beginPath(); ctx.arc(w / 2, h - 80, 30, 0, 7); ctx.fill(); };
  cuadro(g, -0.9, 3.15, ZP + 0.04, 1.0, 0.72, diploma, "#2b2f36"); cuadro(g, 0.4, 3.15, ZP + 0.04, 1.0, 0.72, diploma, "#2b2f36");
  const ro = rotulo("GESTORÍA · ASESORÍA FISCAL", { w: 1600, h: 200, fondo: "#13213b", color: "#ffffff", tam: 100 });
  const pro = plano(4.6, 0.58, ro.tex, { roughness: 0.4 }); pro.position.set(-0.2, 4.25, ZP + 0.04); g.add(pro);
  g.userData.partes = { rotulo: pro };
  g.add(planta(azar(697))); g.children.at(-1).position.set(4.6, 0, -2.6);
  const luz = new THREE.PointLight("#f4f8ff", 8, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  for (const x of [-2.5, 2.0]) { const pa = caja(1.4, 0.06, 0.4, matLuz("#f4f8ff", 1.0), 0.02); pa.position.set(x, 5.4, -1.5); g.add(pa); }
  return g;
}

// Reloj de arena gigante con tres franjas «AÑO 1 · AÑO 2 · AÑO 3» en un panel: la arena baja desde `corre` en
// `dura` segundos y cada año se enciende; en `pasa` sale «AÑO 4» tachado en rojo.
export function relojArena() {
  const g = new THREE.Group(), madera = mat("#7a4a2a", 0.5), vidrio = mat("#e6f4f8", 0.05, { transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false }), arena = mat("#e9c46a", 0.8);
  for (const y of [0.06, 2.34]) { const t = cilindro(0.75, 0.75, 0.12, madera, 28); t.position.y = y; g.add(t); }
  for (const a of [0, 2.1, 4.2]) { const c = cilindro(0.05, 0.05, 2.3, madera, 8); c.position.set(Math.cos(a) * 0.66, 1.2, Math.sin(a) * 0.66); g.add(c); }
  const perfil = []; for (let i = 0; i <= 20; i++) { const y = i / 20; perfil.push(new THREE.Vector2(0.08 + 0.5 * Math.pow(Math.abs(y - 0.5) * 2, 0.8), y * 2.1)); }
  const bulbo = new THREE.Mesh(new THREE.LatheGeometry(perfil, 32), vidrio); bulbo.position.y = 0.12; g.add(bulbo);
  const arriba = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.8, 32), arena)); arriba.rotation.x = Math.PI; arriba.position.y = 1.6; g.add(arriba);
  const abajo = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.52, 0.8, 32), arena)); abajo.position.y = 0.5; g.add(abajo);
  const hilo = cilindro(0.02, 0.02, 1.0, arena, 6); hilo.position.y = 0.9; g.add(hilo);
  // panel con los años
  const panel = new THREE.Group(); panel.position.set(1.55, 0, 0); g.add(panel);
  const fondo = caja(1.4, 2.4, 0.08, mat("#13213b", 0.5), 0.04); fondo.position.y = 1.35; panel.add(fondo);
  const pie = caja(0.1, 0.2, 0.5, mat("#13213b", 0.5), 0.02); pie.position.set(0, 0.1, 0); panel.add(pie);
  const anios = ["AÑO 1", "AÑO 2", "AÑO 3"].map((tx, i) => { const l = lienzo(512, 160, (ctx, w, h, on = 0) => { ctx.fillStyle = on ? "#1f9d6b" : "#2b3a55"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = on ? "#ffffff" : "#8a97ad"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 92px ${FUENTE}`; ctx.fillText(tx, w / 2, h / 2 + 4); }); const pl = plano(1.2, 0.375, l.tex, { transparent: true }); pl.position.set(0, 2.25 - i * 0.48, 0.05); panel.add(pl); return { l, on: -1 }; });
  const l4 = lienzo(512, 160, (ctx, w, h) => { ctx.fillStyle = "#c24b43"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 92px ${FUENTE}`; ctx.fillText("AÑO 4", w / 2, h / 2 + 4); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(40, 30); ctx.lineTo(w - 40, h - 30); ctx.stroke(); });
  const p4 = plano(1.2, 0.375, l4.tex, { transparent: true }); p4.position.set(0, 2.25 - 3 * 0.48, 0.05); panel.add(p4);
  return generico(g, (t, p) => {
    const t0 = p.corre?.t ?? -9, dur = p.dura || 3, k = clamp((t - t0) / dur);
    arriba.scale.set(Math.max(0.02, 1 - k * 0.85), Math.max(0.02, 1 - k * 0.85), Math.max(0.02, 1 - k * 0.85)); arriba.position.y = 1.6 + 0.0 * k;
    abajo.scale.set(0.35 + 0.65 * k, 0.2 + 0.8 * k, 0.35 + 0.65 * k); abajo.position.y = 0.2 + 0.3 * (0.2 + 0.8 * k);
    hilo.visible = t > t0 && k < 1;
    anios.forEach((a, i) => { const on = k >= i / 3 + 0.02 ? 1 : 0; if (on !== a.on) { a.on = on; a.l.redibujar(on); } });
    const k4 = clamp((t - (p.pasa?.t ?? 1e9)) / 0.3); p4.visible = k4 > 0; p4.scale.setScalar(Math.max(0.001, rebote(k4)));
  });
}

// Recibo largo de Hacienda que se desenrolla en las manos: filas = [[concepto, importe]], total
export function recibo(filas = [["Pensión", "20.000 €"], ["Plan de pensiones", "+ 60.000 €"]], total = "80.000 €", pie = "Todo tributa como un sueldo") {
  const g = new THREE.Group(), Hh = 1.5;
  const l = lienzo(512, 768, (ctx, w, h) => { ctx.fillStyle = "#fbfaf6"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.font = `900 54px ${FUENTE}`; ctx.fillText("HACIENDA", w / 2, 80); ctx.font = `600 30px ${FUENTE}`; ctx.fillText("IRPF · Base del año", w / 2, 125); ctx.setLineDash([10, 8]); ctx.strokeStyle = "#8a97ad"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(30, 160); ctx.lineTo(w - 30, 160); ctx.stroke(); filas.forEach(([a, b], i) => { ctx.textAlign = "left"; ctx.fillStyle = "#13213b"; ctx.font = `700 38px ${FUENTE}`; ctx.fillText(a, 34, 240 + i * 90); ctx.textAlign = "right"; ctx.fillText(b, w - 34, 240 + i * 90); }); const y = 240 + filas.length * 90; ctx.beginPath(); ctx.moveTo(30, y - 30); ctx.lineTo(w - 30, y - 30); ctx.stroke(); ctx.setLineDash([]); ctx.textAlign = "left"; ctx.font = `900 46px ${FUENTE}`; ctx.fillText("TOTAL", 34, y + 40); ctx.textAlign = "right"; ctx.fillStyle = "#c24b43"; ctx.fillText(total, w - 34, y + 40); ctx.fillStyle = "#c24b43"; ctx.textAlign = "center"; ctx.font = `800 34px ${FUENTE}`; ctx.fillText(pie, w / 2, h - 90); ctx.fillStyle = "#13213b"; for (let x = 40; x < w - 40; x += 14) ctx.fillRect(x, h - 50, (x * 7) % 5 + 3, 30); });
  const papel = new THREE.Mesh(new THREE.PlaneGeometry(1.0, Hh), new THREE.MeshStandardMaterial({ map: l.tex, roughness: 0.8, side: THREE.DoubleSide })); g.add(papel);
  const rollo = cilindro(0.06, 0.06, 1.04, mat("#fbfaf6", 0.8), 12); rollo.rotation.z = Math.PI / 2; g.add(rollo);
  return generico(g, (t, p, dt) => { const k = suave(dt / 0.9); papel.scale.y = Math.max(0.01, k); papel.position.y = -Hh / 2 * k + 0.1; rollo.position.y = -Hh * k + 0.1; l.tex.repeat.y = Math.max(0.01, k); l.tex.offset.y = 1 - Math.max(0.01, k); });
}

// ---------- Mirador sobre el embalse: tarima de madera con barandilla, banco, prismáticos de monedas, panel de
// interpretación, pinos y el lago entre montes ----------
export function mirador() {
  const g = new THREE.Group(), r = azar(701);
  const tm = texMadera(1024, 1024, 12, "#a8764a"); tm.tex.wrapS = tm.tex.wrapT = THREE.RepeatWrapping; tm.tex.repeat.set(6, 2);
  const tar = caja(16, 0.2, 7, new THREE.MeshStandardMaterial({ map: tm.tex, roughness: 0.75 }), 0.02); tar.position.set(0, -0.1, 0.5); g.add(tar);
  const prado = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), new THREE.MeshStandardMaterial({ map: hierba([12, 3]), roughness: 0.95 })); prado.rotation.x = -Math.PI / 2; prado.position.set(0, -0.25, 7); g.add(prado);
  const mad = mat("#7a5236", 0.7);
  for (let x = -7.8; x <= 7.8; x += 1.3) { const po = caja(0.12, 1.2, 0.12, mad, 0.02); po.position.set(x, 0.6, -2.9); g.add(po); }
  for (const y of [0.55, 1.15]) { const tr = caja(16, 0.1, 0.1, mad, 0.02); tr.position.set(0, y, -2.9); g.add(tr); }
  // Lago abajo y montes
  const lago = agua(80, 40, "#3a8fb7", [14, 7]); lago.m.position.set(0, -5, -24); g.add(lago.m);
  const ladera = new THREE.Mesh(new THREE.PlaneGeometry(60, 12), new THREE.MeshStandardMaterial({ map: hierba([10, 2], "#6f9e50"), roughness: 0.95 })); ladera.position.set(0, -3, -6); ladera.rotation.x = -0.9; g.add(ladera);
  const pino = (x, y, z, h) => { const p = new THREE.Group(); p.position.set(x, y, z); g.add(p); const tr = cilindro(0.12, 0.18, h * 0.4, mat("#6b4a33", 0.9), 8); tr.position.y = h * 0.2; p.add(tr); for (let k = 0; k < 3; k++) { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(h * (0.32 - k * 0.07), h * 0.45, 12), mat(["#2f6a3a", "#3a7a44", "#4a8a50"][k], 0.85))); c.position.y = h * (0.45 + k * 0.2); p.add(c); } };
  pino(-7.0, 0, -1.6, 4.6); pino(7.2, 0, -1.2, 4.2); pino(-8.6, 0, 1.5, 3.8); pino(8.8, 0, 2.0, 4.0);
  for (let k = 0; k < 10; k++) pino(-14 + k * 3 + r(), -3 - r() * 2, -9 - r() * 4, 3 + r() * 2);
  // Prismáticos de monedas
  const pr = new THREE.Group(); pr.position.set(3.3, 0, -2.1); pr.rotation.y = -0.3; g.add(pr);
  const ver = mat("#2a6f4a", 0.4, { metalness: 0.5 });
  const col = cilindro(0.08, 0.12, 1.3, ver, 12); col.position.y = 0.65; pr.add(col);
  const cab = caja(0.6, 0.35, 0.45, ver, 0.08); cab.position.y = 1.5; pr.add(cab);
  for (const x of [-0.14, 0.14]) { const ocu = cilindro(0.08, 0.08, 0.3, mat("#1d1f24", 0.3), 12); ocu.rotation.x = Math.PI / 2; ocu.position.set(x, 1.55, 0.3); pr.add(ocu); }
  // Panel de interpretación
  const pan = lienzo(768, 512, (ctx, w, h) => { ctx.fillStyle = "#5a3a22"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#f4ead0"; ctx.fillRect(24, 24, w - 48, h - 48); ctx.fillStyle = "#2f6f8f"; ctx.beginPath(); ctx.ellipse(w * 0.55, h * 0.6, 220, 90, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#3f7a3a"; ctx.beginPath(); ctx.moveTo(40, h * 0.5); ctx.lineTo(200, h * 0.25); ctx.lineTo(360, h * 0.5); ctx.fill(); ctx.fillStyle = "#13213b"; ctx.font = `900 54px ${FUENTE}`; ctx.fillText("MIRADOR DEL EMBALSE", 50, 90); ctx.font = `600 30px ${FUENTE}`; ctx.fillText("Altitud 812 m", 50, 140); });
  const pnl = new THREE.Group(); pnl.position.set(-3.4, 0, -2.3); pnl.rotation.y = 0.25; g.add(pnl);
  for (const x of [-0.7, 0.7]) { const pa = caja(0.1, 1.5, 0.1, mad, 0.02); pa.position.set(x, 0.75, 0); pnl.add(pa); }
  const pp = plano(1.7, 1.13, pan.tex); pp.position.set(0, 1.8, 0.06); pp.rotation.x = -0.15; pnl.add(pp);
  g.add(cieloLejano("montes")); g.children.at(-1).position.set(0, 4, -40); g.children.at(-1).scale.setScalar(1.6);
  g.userData.anim = (t) => { lago.tex.offset.set(t * 0.01, t * 0.005); };
  return g;
}

// =====================================================================================================
// Reel 03 · Viudedad de la pareja de hecho: verbena de barrio con farolillos, oficina del padrón y patio con flores
// =====================================================================================================

// Farolillo de papel (esfera achatada con aros) que da luz
function farolillo(col) { const f = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.9, roughness: 0.6 })); b.scale.y = 0.8; f.add(b); for (const y of [-0.17, 0.17]) { const a = cilindro(0.1, 0.1, 0.03, mat("#2b2f36", 0.5), 12); a.position.y = y; f.add(a); } return f; }

// ---------- Verbena del barrio al anochecer: plaza de tierra, fachadas con balcones, cuerdas de farolillos y
// banderines, escenario con la orquesta (batería, micro y altavoces), mesas con sillas plegables y pancarta ----------
export function verbena() {
  const g = new THREE.Group(), ZP = -5.0, r = azar(711);
  const tierra = texRuido("#b99a74", 512, 512, 16000, 713, ["120,90,60", "240,220,190"], 0.1); tierra.tex.wrapS = tierra.tex.wrapT = THREE.RepeatWrapping; tierra.tex.repeat.set(10, 6); suelo(g, tierra.tex, 0.95, 40, 20, 2);
  fachada(g, -14, -3.2, 7.5, "#e9c79a", ZP, { noche: true, semilla: 715 }); fachada(g, 3.2, 14, 7.0, "#d9a7a0", ZP, { noche: true, semilla: 717 });
  const fondoF = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), estuco("#e8dcc8", 719, 6)); fondoF.position.set(0, 7, ZP - 0.4); g.add(fondoF);
  // Escenario con orquesta
  const esc = new THREE.Group(); esc.position.set(0, 0, ZP + 1.6); g.add(esc);
  const tab = caja(6.0, 0.8, 2.6, mat("#5a3a22", 0.7), 0.03); tab.position.y = 0.4; esc.add(tab);
  const falda = new THREE.Mesh(new THREE.PlaneGeometry(6.0, 0.8), mat("#c0392b", 0.8)); falda.position.set(0, 0.4, 1.31); esc.add(falda);
  for (const x of [-2.9, 2.9]) { const po = caja(0.15, 4.0, 0.15, mat("#2b2f36", 0.4, { metalness: 0.6 }), 0.02); po.position.set(x, 2.8, -1.1); esc.add(po); }
  const viga = caja(6.0, 0.25, 0.25, mat("#2b2f36", 0.4, { metalness: 0.6 }), 0.02); viga.position.set(0, 4.8, -1.1); esc.add(viga);
  const pan = lienzo(1600, 260, (ctx, w, h) => { ctx.fillStyle = "#13213b"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#ffd166"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `italic 900 140px Georgia, serif`; ctx.fillText("Fiestas del barrio", w / 2, h / 2 + 6); });
  const ppan = plano(5.4, 0.88, pan.tex, { roughness: 0.6, emissive: "#ffffff", emissiveMap: pan.tex, emissiveIntensity: 0.25 }); ppan.position.set(0, 4.25, -1.0); esc.add(ppan);
  g.userData.partes = { pancarta: ppan };
  const bat = new THREE.Group(); bat.position.set(-1.2, 0.8, -0.4); esc.add(bat);
  const bombo = cilindro(0.45, 0.45, 0.4, mat("#f4f1ea", 0.4), 24); bombo.rotation.x = Math.PI / 2; bombo.position.y = 0.45; bat.add(bombo);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 8, 24), mat("#c0392b", 0.4)); aro.position.set(0, 0.45, 0.2); bat.add(aro);
  for (const [x, y, rr] of [[0.7, 0.7, 0.25], [-0.7, 0.7, 0.22]]) { const tom = cilindro(rr, rr, 0.25, mat("#c0392b", 0.4), 20); tom.position.set(x, y, 0); bat.add(tom); }
  for (const x of [-0.9, 1.0]) { const pl = cilindro(0.35, 0.35, 0.02, mat("#d9b048", 0.3, { metalness: 0.8 }), 24); pl.position.set(x, 1.3, -0.1); bat.add(pl); const pa = cilindro(0.015, 0.015, 1.3, mat("#8a9098", 0.3, { metalness: 0.8 }), 6); pa.position.set(x, 0.65, -0.1); bat.add(pa); }
  const micro = new THREE.Group(); micro.position.set(1.0, 0.8, 0.3); esc.add(micro);
  const pm = cilindro(0.015, 0.015, 1.5, mat("#2b2f36", 0.3, { metalness: 0.8 }), 6); pm.position.y = 0.75; micro.add(pm); const cm = esferaS(0.07, mat("#8a9098", 0.3, { metalness: 0.8 })); cm.position.y = 1.55; micro.add(cm);
  for (const x of [-3.5, 3.5]) { const alt = caja(0.8, 1.6, 0.7, mat("#1d1f24", 0.5), 0.04); alt.position.set(x, 0.8, ZP + 2.0); g.add(alt); for (const y of [0.5, 1.15]) { const co = cilindro(0.25, 0.25, 0.02, mat("#3a3f48", 0.6), 20); co.rotation.x = Math.PI / 2; co.position.set(x, y, ZP + 2.36); g.add(co); } }
  // Cuerdas de farolillos de colores y banderines por encima de la plaza
  const colores = ["#ff6b6b", "#ffd166", "#06d6a0", "#4cc9f0", "#f28bb0", "#ff9f1c"];
  const faroles = [];
  for (const [z, y0, x0, x1] of []) { // 24-12: sin farolillos (seguían detrás del titular); antes [[-3.0, 4.1, -8, 8]]
    const pts = []; for (let i = 0; i <= 20; i++) { const k = i / 20; pts.push(new THREE.Vector3(x0 + (x1 - x0) * k, y0 - 0.35 * 4 * k * (1 - k), z)); }
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012, 4), mat("#2a2a2a", 0.6)));
    for (let i = 1; i < 14; i++) { const k = i / 14, f = farolillo(colores[(i + Math.round(z)) % colores.length]); f.position.set(x0 + (x1 - x0) * k, y0 - 0.35 * 4 * k * (1 - k) - 0.28, z); g.add(f); faroles.push(f); }
  }
  for (const [x, z] of [[-4, -1.3], [4, -1.3]]) { const l = new THREE.PointLight("#ffcf8a", 5, 10, 1.5); l.position.set(x, 5, z); g.add(l); }
  // Mesas con mantel de papel y sillas plegables
  const mesa = (x, z) => { const m = new THREE.Group(); m.position.set(x, 0, z); g.add(m); const t = caja(1.6, 0.05, 0.9, mat("#fbfaf6", 0.9), 0.01); t.position.y = 0.9; m.add(t); for (const dx of [-0.7, 0.7]) { const p2 = cilindro(0.03, 0.03, 0.9, mat("#8a9098", 0.4, { metalness: 0.6 }), 6); p2.position.set(dx, 0.45, 0); m.add(p2); } for (let k = 0; k < 3; k++) { const v = cilindro(0.05, 0.04, 0.14, mat("#f2b33d", 0.2, { transparent: true, opacity: 0.8 }), 10); v.position.set(-0.4 + k * 0.4, 1.0, 0.1 * (k - 1)); m.add(v); } };
  mesa(-5.2, -1.0); mesa(5.3, -0.8);
  // Fondo de cielo de anochecer
  const cie = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshBasicMaterial({ map: cieloCalle(true).tex, fog: false })); cie.position.set(0, 12, -14); g.add(cie);
  g.userData.anim = (t) => { faroles.forEach((f, i) => { f.rotation.z = 0.08 * Math.sin(t * 1.6 + i * 0.7); }); };
  return g;
}

// Foto enmarcada de una pareja (dibujada): Julia y su pareja, «1994» abajo. En la mano de `quien`.
export function fotoPareja(pie = "Julia y Andrés · 1994") {
  const g = new THREE.Group();
  const l = lienzo(512, 640, (ctx, w, h) => {
    const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#ffd59a"); gr.addColorStop(1, "#e9897a"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#3f7a3a"; ctx.fillRect(0, h * 0.72, w, h * 0.28);
    const persona = (x, piel, pelo, ropa, largo) => { ctx.fillStyle = ropa; ctx.beginPath(); ctx.ellipse(x, h * 0.78, 80, 120, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(x - 80, h * 0.78, 160, 200); ctx.fillStyle = piel; ctx.beginPath(); ctx.arc(x, h * 0.45, 62, 0, 7); ctx.fill(); ctx.fillStyle = pelo; ctx.beginPath(); ctx.arc(x, h * 0.42, 64, Math.PI, 0); ctx.fill(); if (largo) ctx.fillRect(x - 64, h * 0.42, 22, 110), ctx.fillRect(x + 42, h * 0.42, 22, 110); ctx.fillStyle = "#13213b"; ctx.beginPath(); ctx.arc(x - 20, h * 0.46, 6, 0, 7); ctx.arc(x + 20, h * 0.46, 6, 0, 7); ctx.fill(); ctx.strokeStyle = "#7a2a2a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, h * 0.49, 22, 0.2, Math.PI - 0.2); ctx.stroke(); };
    persona(175, "#f2c7a5", "#6a4426", "#e9a23b", true); persona(340, "#e2a987", "#2e1d14", "#2f4a6e", false);
    ctx.fillStyle = "#e63946"; ctx.beginPath(); const hx = 258, hy = h * 0.22; ctx.moveTo(hx, hy + 22); ctx.bezierCurveTo(hx - 40, hy - 10, hx - 18, hy - 36, hx, hy - 14); ctx.bezierCurveTo(hx + 18, hy - 36, hx + 40, hy - 10, hx, hy + 22); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.92)"; ctx.fillRect(0, h - 90, w, 90); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ajusta(ctx, pie, w - 30, 800, 44); ctx.fillText(pie, w / 2, h - 32);
  });
  const marco = caja(0.86, 1.06, 0.05, mat("#c9a24a", 0.3, { metalness: 0.7 }), 0.03); g.add(marco);
  const foto = plano(0.74, 0.925, l.tex); foto.position.z = 0.03; g.add(foto);
  return generico(g);
}

// ---------- Oficina del padrón del ayuntamiento: suelo de terrazo, mostrador con mampara y número de turno, escudo,
// banderas, tablón de anuncios, sillas de espera, fotocopiadora y fichero ----------
export function padron() {
  const g = new THREE.Group(), ZP = -3.6, r = azar(721);
  const terr = texRuido("#e6e0d4", 512, 512, 30000, 723, ["120,110,100", "200,90,70", "60,70,90"], 0.18); terr.tex.wrapS = terr.tex.wrapT = THREE.RepeatWrapping; terr.tex.repeat.set(10, 6); suelo(g, terr.tex, 0.3);
  pared(g, estuco("#f1e9d6", 725, 6), ZP - 0.01);
  const zoc = caja(30, 1.0, 0.06, mat("#8a6a4a", 0.5), 0.01); zoc.position.set(0, 0.5, ZP + 0.03); g.add(zoc);
  // Mostrador con mampara de cristal
  const mos = new THREE.Group(); mos.position.set(-0.6, 0, -2.4); g.add(mos);
  const cuerpo = caja(5.0, 1.15, 0.8, mat("#2a6f97", 0.5), 0.03); cuerpo.position.y = 0.575; mos.add(cuerpo);
  const enc = caja(5.2, 0.07, 1.0, mat("#e9e4da", 0.3), 0.02); enc.position.y = 1.18; mos.add(enc);
  const mam = caja(5.0, 1.1, 0.03, mat("#e6f4f8", 0.05, { transparent: true, opacity: 0.25 }), 0.01); mam.position.set(0, 1.8, -0.1); mos.add(mam);
  for (const x of [-2.5, 0, 2.5]) { const pf = caja(0.05, 1.1, 0.05, mat("#8a9098", 0.3, { metalness: 0.7 }), 0.01); pf.position.set(x, 1.8, -0.1); mos.add(pf); }
  const ven = lienzo(512, 128, (ctx, w, h) => { ctx.fillStyle = "#ffd166"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 70px ${FUENTE}`; ctx.fillText("PADRÓN", w / 2, h / 2 + 4); });
  const pv = plano(1.4, 0.35, ven.tex); pv.position.set(-1.2, 2.55, -0.1); mos.add(pv);
  const pv2l = lienzo(512, 128, (ctx, w, h) => { ctx.fillStyle = "#8ecae6"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 64px ${FUENTE}`; ctx.fillText("REGISTRO", w / 2, h / 2 + 4); });
  const pv2 = plano(1.4, 0.35, pv2l.tex); pv2.position.set(1.95, 2.55, -0.1); // 24-12: fuera (tapaba la cara de quien atiende)
  const pantalla = caja(0.9, 0.55, 0.06, mat("#1d1f24", 0.3), 0.02); pantalla.position.set(-1.6, 1.5, -0.25); mos.add(pantalla);
  for (let k = 0; k < 3; k++) { const pp = caja(0.4, 0.012, 0.3, mat("#fbfaf6", 0.8), 0.003); pp.position.set(0.6 + k * 0.05, 1.23 + k * 0.012, 0.1); mos.add(pp); }
  // Escudo y banderas
  const esc = lienzo(512, 600, (ctx, w, h) => { ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.moveTo(60, 40); ctx.lineTo(w - 60, 40); ctx.lineTo(w - 60, 330); ctx.quadraticCurveTo(w / 2, 600, 60, 330); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#ffd166"; ctx.fillRect(w / 2 - 20, 80, 40, 380); ctx.fillRect(110, 180, w - 220, 40); ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(60, 40); ctx.lineTo(w - 60, 40); ctx.lineTo(w - 60, 330); ctx.quadraticCurveTo(w / 2, 600, 60, 330); ctx.closePath(); ctx.stroke(); });
  const pes = plano(0.9, 1.05, esc.tex, { transparent: true }); pes.position.set(-0.6, 3.6, ZP + 0.04); g.add(pes);
  for (const [x, c1, c2] of [[-2.4, "#c0392b", "#ffd166"], [1.2, "#1f5fa8", "#ffd166"]]) { const ms = cilindro(0.03, 0.03, 3.2, mat("#c9a24a", 0.3, { metalness: 0.8 }), 8); ms.position.set(x, 1.6, ZP + 0.3); g.add(ms); const bl = lienzo(256, 192, (ctx, w, h) => { ctx.fillStyle = c1; ctx.fillRect(0, 0, w, h); ctx.fillStyle = c2; ctx.fillRect(0, h / 3, w, h / 3); }); const ba = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7, 8, 1), mat("#ffffff", 0.8, { map: bl.tex, side: THREE.DoubleSide })); ba.position.set(x + 0.47, 2.75, ZP + 0.3); g.add(ba); }
  // Tablón de anuncios con hojas
  const tablon = lienzo(768, 512, (ctx, w, h) => { ctx.fillStyle = "#b8864a"; ctx.fillRect(0, 0, w, h); const rr = azar(727); for (let k = 0; k < 7; k++) { const x = 30 + (k % 4) * 180, y = 30 + Math.floor(k / 4) * 240; ctx.save(); ctx.translate(x + 70, y + 90); ctx.rotate((rr() - 0.5) * 0.12); ctx.fillStyle = ["#fbfaf6", "#fff3b0", "#dff3ff"][k % 3]; ctx.fillRect(-70, -90, 150, 190); ctx.fillStyle = "#13213b"; ctx.font = `800 20px ${FUENTE}`; ctx.fillText(["BANDO", "AVISO", "FIESTAS", "CURSOS", "PADRÓN", "OBRAS", "BUS"][k], -55, -55); for (let j = 0; j < 6; j++) ctx.fillRect(-55, -30 + j * 20, 100 + (j * 17) % 30, 6); ctx.fillStyle = "#c0392b"; ctx.beginPath(); ctx.arc(0, -82, 7, 0, 7); ctx.fill(); ctx.restore(); } });
  const pt = plano(2.2, 1.47, tablon.tex); pt.position.set(3.6, 2.4, ZP + 0.04); g.add(pt);
  const mt = caja(2.35, 1.6, 0.04, mat("#5a3a22", 0.6), 0.02); mt.position.set(3.6, 2.4, ZP + 0.01); g.add(mt);
  // Sillas de espera en fila, fotocopiadora y fichero
  for (let k = 0; k < 3; k++) { const s = new THREE.Group(); s.position.set(-4.9 + k * 0.75, 0, -1.8); g.add(s); const as = caja(0.65, 0.08, 0.55, mat("#e76f51", 0.5), 0.04); as.position.y = 0.5; s.add(as); const re = caja(0.65, 0.6, 0.06, mat("#e76f51", 0.5), 0.04); re.position.set(0, 0.85, -0.26); s.add(re); }
  const vig = caja(2.4, 0.06, 0.06, mat("#2b2f36", 0.4, { metalness: 0.6 }), 0.01); vig.position.set(-4.15, 0.42, -1.8); g.add(vig);
  for (const x of [-5.1, -3.2]) { const pa = cilindro(0.03, 0.03, 0.42, mat("#2b2f36", 0.4, { metalness: 0.6 }), 6); pa.position.set(x, 0.21, -1.8); g.add(pa); }
  const foto = caja(1.0, 1.1, 0.8, mat("#e8e8e4", 0.4), 0.05); foto.position.set(4.6, 0.55, -2.6); g.add(foto); const ft = caja(1.0, 0.1, 0.8, mat("#3d405b", 0.4), 0.02); ft.position.set(4.6, 1.15, -2.6); g.add(ft);
  g.add(planta(azar(729))); g.children.at(-1).position.set(-5.6, 0, -3.0);
  for (const x of [-3, 0, 3]) { const pa = caja(1.6, 0.06, 0.5, matLuz("#f4f8ff", 1.0), 0.02); pa.position.set(x, 5.5, -1.2); g.add(pa); }
  const luz = new THREE.PointLight("#f4f8ff", 8, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  return g;
}

// Documento oficial en un atril o en la mano: titulo, lineas = [texto], sello = {texto, color} que se estampa en `sella`
export function documento(titulo = "CERTIFICADO", lineas = [], sello = null, color = "#1f5fa8") {
  const g = new THREE.Group();
  const l = lienzo(512, 680, (ctx, w, h, k = 0) => {
    ctx.fillStyle = "#fbfaf6"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = color; ctx.fillRect(0, 0, w, 110);
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ajusta(ctx, titulo, w - 40, 900, 54); ctx.fillText(titulo, w / 2, 58);
    ctx.textAlign = "left"; ctx.fillStyle = "#13213b"; lineas.forEach((tx, i) => { ajusta(ctx, tx, w - 70, 700, 40); ctx.fillText(tx, 36, 180 + i * 70); });
    ctx.fillStyle = "rgba(19,33,59,0.2)"; for (let j = 0; j < 4; j++) ctx.fillRect(36, 180 + lineas.length * 70 + j * 34, w - 72 - (j * 41) % 90, 10);
    if (sello && k > 0) { ctx.save(); ctx.translate(w * 0.62, h - 150); ctx.rotate(-0.22); ctx.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); ctx.globalAlpha = Math.min(1, k * 2); ctx.strokeStyle = sello.color || "#1f9d6b"; ctx.lineWidth = 10; ctx.strokeRect(-170, -55, 340, 110); ctx.fillStyle = sello.color || "#1f9d6b"; ajusta(ctx, sello.texto, 300, 900, 60); ctx.textAlign = "center"; ctx.fillText(sello.texto, 0, 4); ctx.restore(); }
  });
  const hoja = plano(0.9, 1.2, l.tex, { side: THREE.DoubleSide }); g.add(hoja);
  let ult = -1;
  return generico(g, (t, p) => { const k = sello ? clamp((t - (p.sella?.t ?? 1e9)) / 0.3) : 0; const q = Math.round(k * 20) / 20; if (q !== ult) { ult = q; l.redibujar(suave(q)); } });
}

// Barras de tiempo (años) que se llenan: filas = [{titulo, anios, max, t, color}]
export function barrasTiempo(filas = []) {
  const g = new THREE.Group(), fondo = caja(3.6, 0.5 + filas.length * 0.9, 0.08, mat("#13213b", 0.5), 0.05); fondo.position.y = (0.5 + filas.length * 0.9) / 2 + 0.9; g.add(fondo);
  for (const x of [-1.5, 1.5]) { const pa = caja(0.1, 0.95, 0.1, mat("#2b2f36", 0.5), 0.02); pa.position.set(x, 0.47, 0); g.add(pa); }
  const barras = filas.map((f, i) => {
    const y = 0.9 + 0.5 + (filas.length - 1 - i) * 0.9;
    const tl = lienzo(768, 96, (ctx, w, h) => { ctx.fillStyle = "#ffd166"; ctx.textBaseline = "middle"; ajusta(ctx, f.titulo, w - 10, 800, 64); ctx.fillText(f.titulo, 4, h / 2); });
    const pt = plano(3.2, 0.4, tl.tex, { transparent: true }); pt.position.set(0, y + 0.22, 0.05); g.add(pt);
    const riel = caja(3.2, 0.3, 0.04, mat("#2b3a55", 0.6), 0.03); riel.position.set(0, y - 0.18, 0.05); g.add(riel);
    const bar = caja(3.2, 0.3, 0.06, mat(f.color || "#1f9d6b", 0.5), 0.03); bar.position.set(0, y - 0.18, 0.07); g.add(bar);
    const nl = lienzo(256, 128, (ctx, w, h, v = 0) => { ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 86px ${FUENTE}`; ctx.fillText(`${v} ${v === 1 ? "año" : "años"}`, w / 2, h / 2 + 4); });
    const pn = plano(0.8, 0.4, nl.tex, { transparent: true }); pn.position.set(0, y - 0.18, 0.12); g.add(pn);
    return { f, bar, nl, pn, ult: -1 };
  });
  return generico(g, (t) => { for (const b of barras) { const k = suave((t - (b.f.t ?? -9)) / 1.2), frac = (b.f.anios / (b.f.max || b.f.anios)) * k; b.bar.scale.x = Math.max(0.001, frac); b.bar.position.x = -1.6 + 1.6 * frac; const v = Math.round(b.f.anios * k); b.pn.position.x = Math.min(1.2, Math.max(-1.2, -1.6 + 3.2 * frac - 0.45)); b.pn.visible = k > 0.05; if (v !== b.ult) { b.ult = v; b.nl.redibujar(v); } } });
}

// ---------- Patio andaluz: suelo de barro y azulejo, paredes encaladas con macetas azules de geranios, buganvilla,
// fuente de azulejos en el centro, toldo de rayas, mesa de forja con sillas y una mecedora ----------
export function patio() {
  const g = new THREE.Group(), ZP = -3.8, r = azar(731);
  const bar = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#e9dcc8"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? "#c97a52" : "#d68a60"; ctx.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } ctx.fillStyle = "#1f5fa8"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.save(); ctx.translate(i * 64 + 64, j * 64 + 64); ctx.rotate(Math.PI / 4); ctx.fillRect(-9, -9, 18, 18); ctx.restore(); } });
  bar.tex.wrapS = bar.tex.wrapT = THREE.RepeatWrapping; bar.tex.repeat.set(14, 8); suelo(g, bar.tex, 0.75);
  pared(g, estuco("#fbf8f1", 733, 6), ZP - 0.01);
  const az = lienzo(256, 256, (ctx, w, h) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = i * 128, y = j * 128; ctx.fillStyle = "#fbfaf6"; ctx.fillRect(x, y, 128, 128); ctx.strokeStyle = "#1f5fa8"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(x + 64, y + 64, 40, 0, 7); ctx.stroke(); ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(x + 64, y + 64, 14, 0, 7); ctx.fill(); ctx.fillStyle = "#2a9d8f"; for (const [a, b] of [[0, 0], [128, 0], [0, 128], [128, 128]]) { ctx.beginPath(); ctx.arc(x + a, y + b, 26, 0, 7); ctx.fill(); } } });
  az.tex.wrapS = az.tex.wrapT = THREE.RepeatWrapping; az.tex.repeat.set(20, 1);
  const zocA = new THREE.Mesh(new THREE.PlaneGeometry(30, 1.2), new THREE.MeshStandardMaterial({ map: az.tex, roughness: 0.25 })); zocA.position.set(0, 0.6, ZP); g.add(zocA);
  // Macetas azules colgadas con geranios
  const azul = mat("#1f5fa8", 0.4);
  for (let k = 0; k < 9; k++) { const x = -5.6 + k * 1.4, y = 2.4 + (k % 2) * 0.9; const m = cilindro(0.2, 0.15, 0.3, azul, 16); m.position.set(x, y, ZP + 0.22); g.add(m); const ar = cilindro(0.02, 0.02, 0.25, mat("#2b2f36", 0.5), 6); ar.rotation.x = Math.PI / 2; ar.position.set(x, y, ZP + 0.1); g.add(ar); for (let j = 0; j < 6; j++) { const h = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.1, 1), mat("#3f7a3a", 0.75))); h.position.set(x + (r() - 0.5) * 0.3, y + 0.2 + r() * 0.15, ZP + 0.22 + (r() - 0.5) * 0.2); g.add(h); } for (let j = 0; j < 4; j++) { const f = esferaS(0.07, mat(["#e63946", "#ff6fa1", "#ffffff"][j % 3], 0.5)); f.position.set(x + (r() - 0.5) * 0.3, y + 0.32 + r() * 0.12, ZP + 0.3); g.add(f); } }
  // Buganvilla en la esquina
  for (let k = 0; k < 60; k++) { const f = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.16 + r() * 0.1, 0), mat(r() > 0.35 ? "#c2185b" : "#3f7a3a", 0.8))); f.position.set(4.2 + r() * 1.6, 2.0 + r() * 3.2, ZP + 0.2 + r() * 0.3); g.add(f); }
  // Fuente de azulejos
  const fu = new THREE.Group(); fu.position.set(0.0, 0, -2.4); g.add(fu);
  const tazon = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.6, 8), new THREE.MeshStandardMaterial({ map: az.tex.clone(), roughness: 0.3 })); tazon.material.map.repeat.set(4, 1); tazon.material.map.needsUpdate = true; tazon.position.y = 0.3; tazon.castShadow = true; fu.add(tazon);
  const aguaF = new THREE.Mesh(new THREE.CircleGeometry(0.92, 8), mat("#6fc2e8", 0.1, { metalness: 0.2 })); aguaF.rotation.x = -Math.PI / 2; aguaF.position.y = 0.55; fu.add(aguaF);
  const col = cilindro(0.12, 0.16, 0.9, mat("#fbfaf6", 0.4), 12); col.position.y = 0.9; fu.add(col); const pl = cilindro(0.4, 0.25, 0.12, mat("#fbfaf6", 0.4), 16); pl.position.y = 1.38; fu.add(pl);
  const chorro = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.4, 8), mat("#bfe6f5", 0.1, { transparent: true, opacity: 0.7 })); chorro.position.y = 1.62; fu.add(chorro);
  // Toldo de rayas
  const rl = lienzo(256, 64, (ctx, w, h) => { for (let x = 0; x < w; x += 32) { ctx.fillStyle = (x / 32) % 2 ? "#fbfaf6" : "#2a9d8f"; ctx.fillRect(x, 0, 32, h); } }); rl.tex.wrapS = THREE.RepeatWrapping; rl.tex.repeat.set(6, 1);
  const toldo = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.2), new THREE.MeshStandardMaterial({ map: rl.tex, roughness: 0.8, side: THREE.DoubleSide })); toldo.position.set(-1.0, 4.6, ZP + 1.0); toldo.rotation.x = 0.7; toldo.castShadow = true; // 24-12: fuera, quedaba detrás de los titulares
  // Mesa de forja con sillas y mecedora
  const forja = mat("#2b2f36", 0.4, { metalness: 0.6 });
  const mesa = new THREE.Group(); mesa.position.set(-4.3, 0, -1.4); g.add(mesa);
  const tab = cilindro(0.6, 0.6, 0.05, mat("#e9e4da", 0.3), 28); tab.position.y = 0.85; mesa.add(tab); const pa = cilindro(0.04, 0.04, 0.85, forja, 8); pa.position.y = 0.42; mesa.add(pa);
  const jarra = cilindro(0.09, 0.07, 0.26, mat("#f2b33d", 0.2, { transparent: true, opacity: 0.75 }), 12); jarra.position.y = 1.0; mesa.add(jarra);
  const mec = new THREE.Group(); mec.position.set(4.3, 0, -1.6); mec.rotation.y = -0.5; g.add(mec);
  const mm = mat("#8a5a34", 0.6);
  const asM = caja(0.75, 0.08, 0.7, mm, 0.03); asM.position.y = 0.55; mec.add(asM); const reM = caja(0.75, 1.0, 0.08, mm, 0.03); reM.position.set(0, 1.05, -0.35); reM.rotation.x = -0.2; mec.add(reM);
  for (const x of [-0.38, 0.38]) { const pat = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.035, 8, 24, 1.2), mm); pat.rotation.set(0, Math.PI / 2, Math.PI / 2 + 0.6); pat.position.set(x, 0.95, -0.1); mec.add(pat); }
  const luz = new THREE.PointLight("#fff1d6", 7, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  g.userData.anim = (t) => { chorro.scale.y = 1 + 0.15 * Math.sin(t * 12); mec.rotation.x = 0.05 * Math.sin(t * 1.5); };
  return g;
}

// Calendario de sobremesa con la fecha límite: muestra «21 OCT 2027» y en `marca` se rodea con un círculo rojo
export function fechaLimite(dia = "21", mes = "OCTUBRE", anio = "2027", titulo = "PLAZO HASTA") {
  const g = new THREE.Group();
  const l = lienzo(512, 600, (ctx, w, h, k = 0) => { ctx.fillStyle = "#fbfaf6"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = "#c0392b"; redondeado(ctx, 0, 0, w, 150, 30); ctx.fill(); ctx.fillRect(0, 100, w, 50); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `800 46px ${FUENTE}`; ctx.fillText(titulo, w / 2, 50); ctx.font = `900 60px ${FUENTE}`; ctx.fillText(mes, w / 2, 112); ctx.fillStyle = "#13213b"; ctx.font = `900 260px ${FUENTE}`; ctx.fillText(dia, w / 2, 340); ctx.font = `900 80px ${FUENTE}`; ctx.fillText(anio, w / 2, 520); if (k > 0) { ctx.strokeStyle = "#c0392b"; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(w / 2, 345, 190, 140, -0.1, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke(); } });
  const hoja = plano(1.2, 1.4, l.tex, { transparent: true }); hoja.position.set(0, 0.8, 0.02); hoja.rotation.x = -0.12; g.add(hoja);
  for (let k = 0; k < 7; k++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 6, 12), mat("#8a9098", 0.3, { metalness: 0.8 })); an.position.set(-0.45 + k * 0.15, 1.5, 0.04); g.add(an); }
  const pie = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.45, 0.04), mat("#3d405b", 0.6)); pie.position.set(0, 0.73, -0.25); pie.rotation.x = 0.3; g.add(pie);
  let ult = -1;
  return generico(g, (t, p) => { const k = clamp((t - (p.marca?.t ?? 1e9)) / 0.6); const q = Math.round(k * 24) / 24; if (q !== ult) { ult = q; l.redibujar(q); } });
}

// Quesito 3D: un disco con la porción `pct` en verde que sube y crece hasta su valor en `crece`
export function quesito(pct = 52, titulo = "DE SU BASE") {
  const g = new THREE.Group(), R = 1.0, disco = new THREE.Group(); disco.position.y = 1.0; disco.rotation.x = 0.42; g.add(disco);
  const ped = cilindro(0.32, 0.42, 1.0, mat("#fbfaf6", 0.4), 24); ped.position.y = 0.5; g.add(ped);
  const base = cilindro(R + 0.05, R + 0.05, 0.08, mat("#13213b", 0.5), 48); base.position.y = 0.04; disco.add(base);
  const resto = sombra(new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.25, 48, 1, false, 0, Math.PI * 2), mat("#d5dfe6", 0.6))); resto.position.y = 0.2; disco.add(resto);
  const porcion = new THREE.Group(); disco.add(porcion);
  const l = lienzo(512, 256, (ctx, w, h, v = 0) => { ctx.fillStyle = "#1f9d6b"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 130px ${FUENTE}`; ctx.fillText(`${v} %`, w / 2, 110); ctx.font = `800 46px ${FUENTE}`; ctx.fillText(titulo, w / 2, 205); });
  const et = plano(1.0, 0.5, l.tex, { transparent: true }); et.position.set(0, 0.34, 0.5); g.add(et);
  let malla = null, ultV = -1;
  return generico(g, (t, p) => {
    const k = suave((t - (p.crece?.t ?? -9)) / 1.2), v = Math.round(pct * k), ang = Math.max(0.01, (pct / 100) * Math.PI * 2 * k);
    if (malla) { porcion.remove(malla); malla.geometry.dispose(); }
    malla = sombra(new THREE.Mesh(new THREE.CylinderGeometry(R * 1.02, R * 1.02, 0.4, 48, 1, false, Math.PI - ang / 2, ang), mat("#1f9d6b", 0.45))); malla.position.y = 0.27 + 0.1 * k; porcion.add(malla);
    if (v !== ultV) { ultV = v; l.redibujar(v); }
  });
}

// =====================================================================================================
// Reel 04 · Prejubilación en un ERE: nave de fábrica, sala de juntas y barranco con puente de tablones
// =====================================================================================================

// ---------- Fábrica: suelo de hormigón con líneas de seguridad, pared de chapa con ventanales altos, pilares de acero,
// cinta transportadora con cajas que avanzan, estanterías con palés, carretilla elevadora, sirena que gira, taquillas,
// reloj de fichar y carteles de seguridad ----------
export function fabrica() {
  const g = new THREE.Group(), ZP = -4.0, r = azar(741);
  const horm = texRuido("#a9a8a2", 512, 512, 24000, 743, ["70,70,70", "230,230,225"], 0.08); horm.tex.wrapS = horm.tex.wrapT = THREE.RepeatWrapping; horm.tex.repeat.set(8, 5); suelo(g, horm.tex, 0.6, 40, 20, 2);
  const rayasSeg = lienzo(256, 32, (ctx, w, h) => { for (let x = -32; x < w; x += 32) { ctx.fillStyle = "#f2c230"; ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + 16, 0); ctx.lineTo(x + 32, 0); ctx.lineTo(x + 16, h); ctx.fill(); ctx.fillStyle = "#1d1f24"; ctx.beginPath(); ctx.moveTo(x + 16, h); ctx.lineTo(x + 32, 0); ctx.lineTo(x + 48, 0); ctx.lineTo(x + 32, h); ctx.fill(); } }); rayasSeg.tex.wrapS = THREE.RepeatWrapping; rayasSeg.tex.repeat.set(20, 1);
  for (const z of [-1.9, 2.4]) { const lin = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.22), new THREE.MeshStandardMaterial({ map: rayasSeg.tex, roughness: 0.6 })); lin.rotation.x = -Math.PI / 2; lin.position.set(0, 0.012, z); g.add(lin); }
  const chapa = lienzo(256, 256, (ctx, w, h) => { for (let x = 0; x < w; x += 16) { ctx.fillStyle = (x / 16) % 2 ? "#7f97a8" : "#6d8597"; ctx.fillRect(x, 0, 16, h); } }); chapa.tex.wrapS = chapa.tex.wrapT = THREE.RepeatWrapping; chapa.tex.repeat.set(12, 2);
  pared(g, new THREE.MeshStandardMaterial({ map: chapa.tex, roughness: 0.5, metalness: 0.3 }), ZP - 0.01, 40, 10, 5);
  for (let x = -12; x <= 12; x += 3.2) { const v = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshStandardMaterial({ color: "#dff1fb", emissive: "#cfe9f7", emissiveIntensity: 0.6, roughness: 0.2 })); v.position.set(x, 6.4, ZP + 0.01); g.add(v); const mv = caja(2.7, 0.08, 0.06, mat("#3b4a55", 0.4), 0.01); mv.position.set(x, 6.4, ZP + 0.03); g.add(mv); }
  const acero = mat("#2f5f8f", 0.4, { metalness: 0.5 });
  for (const x of [-6.2, 6.2]) { const pil = caja(0.35, 9, 0.35, acero, 0.01); pil.position.set(x, 4.5, ZP + 0.5); g.add(pil); }
  const vig = caja(14, 0.4, 0.3, acero, 0.01); vig.position.set(0, 7.6, ZP + 0.5); g.add(vig);
  // Cinta transportadora con rodillos y cajas que avanzan
  const cinta = new THREE.Group(); cinta.position.set(-0.5, 0, -2.9); g.add(cinta);
  const banda = lienzo(512, 64, (ctx, w, h) => { ctx.fillStyle = "#22252b"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#3a3f48"; for (let x = 0; x < w; x += 32) ctx.fillRect(x, 0, 6, h); }); banda.tex.wrapS = THREE.RepeatWrapping; banda.tex.repeat.set(6, 1);
  const bm = caja(9, 0.1, 0.9, new THREE.MeshStandardMaterial({ map: banda.tex, roughness: 0.7 }), 0.01); bm.position.y = 1.0; cinta.add(bm);
  for (const z of [-0.5, 0.5]) { const lat = caja(9, 0.22, 0.06, mat("#c9ced4", 0.3, { metalness: 0.8 }), 0.01); lat.position.set(0, 1.0, z); cinta.add(lat); }
  for (let x = -4.2; x <= 4.2; x += 1.4) for (const z of [-0.4, 0.4]) { const pa = caja(0.08, 0.95, 0.08, mat("#c9ced4", 0.3, { metalness: 0.8 }), 0.01); pa.position.set(x, 0.475, z); cinta.add(pa); }
  const cajasC = []; const cart = mat("#c99a5e", 0.85);
  for (let k = 0; k < 6; k++) { const cj = caja(0.6, 0.45, 0.55, cart, 0.02); cj.position.y = 1.28; cinta.add(cj); const cint = caja(0.62, 0.05, 0.1, mat("#d9c8a8", 0.6), 0.005); cint.position.y = 0.23; cj.add(cint); cajasC.push(cj); }
  // Estanterías con palés y cajas
  const naranja = mat("#e76f2a", 0.5, { metalness: 0.3 }), azulE = mat("#1f5fa8", 0.5, { metalness: 0.3 });
  for (const x0 of [-6.0, 4.6]) { for (const dx of [0, 2.4]) { const pa = caja(0.12, 4.2, 0.12, azulE, 0.01); pa.position.set(x0 + dx - 1.2 + 1.2, 2.1, ZP + 0.4); g.add(pa); } for (const y of [0.15, 1.5, 2.85]) { const lv = caja(2.5, 0.12, 0.9, naranja, 0.01); lv.position.set(x0 + 1.2, y, ZP + 0.6); g.add(lv); for (let k = 0; k < 3; k++) { if (r() < 0.2) continue; const cj = caja(0.7, 0.6 + r() * 0.3, 0.7, mat(["#c99a5e", "#b8864a", "#d9b07a"][k], 0.85), 0.02); cj.position.set(x0 + 0.45 + k * 0.75, y + 0.4 + 0.06, ZP + 0.6); g.add(cj); } } }
  // Carretilla elevadora
  const car = new THREE.Group(); car.position.set(5.0, 0, -1.2); car.rotation.y = -0.5; g.add(car);
  const amarillo = mat("#f2c230", 0.45);
  const cu = caja(1.2, 0.8, 1.8, amarillo, 0.08); cu.position.y = 0.7; car.add(cu);
  const asiento = caja(0.6, 0.15, 0.5, mat("#1d1f24", 0.6), 0.04); asiento.position.set(0, 1.18, -0.2); car.add(asiento);
  const techoC = caja(1.2, 0.06, 1.2, mat("#1d1f24", 0.5), 0.02); techoC.position.set(0, 2.3, -0.1); car.add(techoC);
  for (const [x, z] of [[-0.55, -0.6], [0.55, -0.6], [-0.55, 0.45], [0.55, 0.45]]) { const pa = cilindro(0.035, 0.035, 1.2, mat("#1d1f24", 0.5), 6); pa.position.set(x, 1.7, z); car.add(pa); }
  const mastil = caja(0.9, 2.6, 0.12, mat("#3b3f45", 0.5, { metalness: 0.5 }), 0.02); mastil.position.set(0, 1.3, 1.0); car.add(mastil);
  for (const x of [-0.3, 0.3]) { const hor = caja(0.12, 0.06, 1.1, mat("#3b3f45", 0.5, { metalness: 0.5 }), 0.01); hor.position.set(x, 0.15, 1.6); car.add(hor); }
  for (const [x, z] of [[-0.62, -0.6], [0.62, -0.6], [-0.62, 0.6], [0.62, 0.6]]) { const ru = cilindro(0.28, 0.28, 0.25, mat("#1d1f24", 0.8), 16); ru.rotation.z = Math.PI / 2; ru.position.set(x, 0.28, z); car.add(ru); }
  const palet = caja(1.0, 0.14, 1.0, mat("#b8864a", 0.8), 0.01); palet.position.set(0, 0.3, 1.6); car.add(palet);
  // Sirena giratoria sobre la cinta
  const sir = new THREE.Group(); sir.position.set(3.9, 2.0, -2.9); g.add(sir);
  const sb = cilindro(0.16, 0.18, 0.12, mat("#1d1f24", 0.5), 16); sir.add(sb);
  const sv = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.26, 16), new THREE.MeshStandardMaterial({ color: "#ff8a1f", emissive: "#ff7a00", emissiveIntensity: 1.4, transparent: true, opacity: 0.85 })); sv.position.y = 0.19; sir.add(sv);
  const haz = new THREE.SpotLight("#ff8a1f", 6, 9, 0.5, 0.5, 1.5); haz.position.set(0, 0.2, 0); sir.add(haz); const blanco = new THREE.Object3D(); sir.add(blanco); haz.target = blanco;
  const poste = cilindro(0.03, 0.03, 1.0, mat("#c9ced4", 0.3, { metalness: 0.8 }), 6); poste.position.y = -0.55; sir.add(poste);
  // Carteles de seguridad, reloj y taquillas
  const cartel = (texto, col, x, y, icono) => { const l = lienzo(512, 400, (ctx, w, h) => { ctx.fillStyle = "#fbfaf6"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(w / 2, 150, 110, 0, 7); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.font = `900 120px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(icono, w / 2, 158); ctx.fillStyle = "#13213b"; ajusta(ctx, texto, w - 40, 900, 54); ctx.fillText(texto, w / 2, 330); }); const p = plano(1.1, 0.86, l.tex); p.position.set(x, y, ZP + 0.03); g.add(p); };
  cartel("USO OBLIGATORIO DEL CASCO", "#1f5fa8", -3.0, 3.3, "⛑"); cartel("ZONA DE CARGA", "#e76f2a", 2.3, 3.3, "!");
  const rel = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#fbfaf6"; ctx.beginPath(); ctx.arc(128, 128, 120, 0, 7); ctx.fill(); ctx.strokeStyle = "#13213b"; ctx.lineWidth = 10; ctx.stroke(); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128, 50); ctx.moveTo(128, 128); ctx.lineTo(180, 150); ctx.stroke(); });
  const pr = new THREE.Mesh(new THREE.CircleGeometry(0.45, 32), new THREE.MeshStandardMaterial({ map: rel.tex })); pr.position.set(-0.35, 4.6, ZP + 0.03); g.add(pr);
  for (let k = 0; k < 5; k++) { const tq = caja(0.55, 2.0, 0.5, mat(["#3d6fa3", "#2f5a88"][k % 2], 0.4, { metalness: 0.4 }), 0.02); tq.position.set(-9.6 + k * 0.58, 1.0, ZP + 0.3); g.add(tq); }
  const ro = rotulo("METALÚRGICAS DEL NORTE", { w: 1600, h: 200, fondo: "#13213b", color: "#f2c230", tam: 110 });
  const pro = plano(5.2, 0.65, ro.tex, { roughness: 0.4 }); pro.position.set(-0.3, 5.4, ZP + 0.03); g.add(pro);
  g.userData.partes = { rotulo: pro };
  for (const x of [-3.5, 3.5]) { const cam = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.4, 20, 1, true), mat("#3b4a55", 0.4, { side: THREE.DoubleSide })); cam.position.set(x, 7.2, -1.0); g.add(cam); const bo = esferaS(0.18, matLuz("#fff6e0", 1.6)); bo.position.set(x, 7.0, -1.0); g.add(bo); }
  const luz = new THREE.PointLight("#f4f8ff", 9, 18, 1.4); luz.position.set(0, 6, 2.5); g.add(luz);
  g.userData.anim = (t) => { banda.tex.offset.x = -t * 0.25; cajasC.forEach((c, k) => { c.position.x = ((k * 1.5 + t * 0.6) % 9) - 4.5; }); sir.rotation.y = t * 5; blanco.position.set(Math.cos(t * 5) * 3, -1.2, Math.sin(t * 5) * 3); };
  return g;
}

// ---------- Sala de juntas: moqueta, pared de madera, mampara de cristal con el logo, mesa larga con sillas,
// pantalla grande en la pared, jarra de agua y vasos, dispensador de agua y ventanal con la ciudad ----------
export function salaJuntas() {
  const g = new THREE.Group(), ZP = -3.6, r = azar(751);
  const moq = texRuido("#5a6478", 512, 512, 30000, 753, ["40,45,60", "120,130,150"], 0.12); moq.tex.wrapS = moq.tex.wrapT = THREE.RepeatWrapping; moq.tex.repeat.set(10, 6); suelo(g, moq.tex, 0.95);
  const mad = texMadera(1024, 1024, 14, "#8a6040"); mad.tex.wrapS = mad.tex.wrapT = THREE.RepeatWrapping; mad.tex.repeat.set(6, 2);
  pared(g, new THREE.MeshStandardMaterial({ map: mad.tex, roughness: 0.55 }), ZP - 0.01);
  // Ventanal con ciudad a la derecha
  const ven = new THREE.Group(); ven.position.set(4.6, 2.8, ZP + 0.02); g.add(ven);
  const vista = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.6), new THREE.MeshBasicMaterial({ map: (() => { const l = lienzo(512, 512, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#7fb3e0"); gr.addColorStop(1, "#dfeef8"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); const rr = azar(757); for (let x = 0; x < w;) { const an = 40 + rr() * 70, al = 120 + rr() * 260; ctx.fillStyle = ["#b9c6d4", "#a9b8c8", "#cdd6e0"][(rr() * 3) | 0]; ctx.fillRect(x, h - al, an, al); ctx.fillStyle = "rgba(255,255,255,0.55)"; for (let yy = h - al + 10; yy < h - 10; yy += 22) for (let xx = x + 6; xx < x + an - 8; xx += 14) ctx.fillRect(xx, yy, 7, 10); x += an + 6; } }); return l.tex; })() })); ven.add(vista);
  for (const x of [-1.7, 0, 1.7]) { const mv = caja(0.08, 3.7, 0.08, mat("#2b2f36", 0.4, { metalness: 0.6 }), 0.01); mv.position.set(x, 0, 0.04); ven.add(mv); }
  // Pantalla grande (marco)
  const pm = caja(3.6, 2.15, 0.1, mat("#1d1f24", 0.3), 0.03); pm.position.set(-0.8, 3.0, ZP + 0.06); g.add(pm);
  const pantL = lienzo(1024, 600, (ctx, w, h) => { ctx.fillStyle = "#13213b"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#f2c230"; ctx.font = `900 60px ${FUENTE}`; ctx.fillText("PLAN SOCIAL", 60, 100); ctx.fillStyle = "#8a97ad"; for (let k = 0; k < 5; k++) ctx.fillRect(60, 170 + k * 70, 500 + (k * 97) % 300, 26); });
  const pp = plano(3.4, 1.99, pantL.tex, { emissive: "#ffffff", emissiveMap: pantL.tex, emissiveIntensity: 0.55 }); pp.position.set(-0.8, 3.0, ZP + 0.12); g.add(pp);
  g.userData.partes = { pantalla: pp };
  // Mesa larga con sillas, jarra y vasos
  const mesa = new THREE.Group(); mesa.position.set(-0.6, 0, -1.6); g.add(mesa);
  const tab = caja(5.6, 0.1, 1.6, mat("#2b2f36", 0.2), 0.04); tab.position.y = 0.98; mesa.add(tab);
  for (const x of [-2.2, 2.2]) { const pa = caja(0.15, 0.95, 1.2, mat("#c9ced4", 0.3, { metalness: 0.8 }), 0.02); pa.position.set(x, 0.48, 0); mesa.add(pa); }
  for (const x of [-2.0, -0.7, 0.6, 1.9]) { const s = new THREE.Group(); s.position.set(x, 0, -1.15); mesa.add(s); const as = caja(0.65, 0.12, 0.6, mat("#1d1f24", 0.5), 0.05); as.position.y = 0.6; s.add(as); const re = caja(0.65, 0.95, 0.1, mat("#1d1f24", 0.5), 0.05); re.position.set(0, 1.15, -0.28); s.add(re); const pie = cilindro(0.05, 0.05, 0.55, mat("#c9ced4", 0.3, { metalness: 0.8 }), 8); pie.position.y = 0.28; s.add(pie); }
  const jarra = cilindro(0.11, 0.09, 0.32, mat("#e6f4f8", 0.05, { transparent: true, opacity: 0.45 }), 16); jarra.position.set(-0.4, 1.2, 0.1); mesa.add(jarra);
  for (let k = 0; k < 4; k++) { const v = cilindro(0.05, 0.04, 0.13, mat("#e6f4f8", 0.05, { transparent: true, opacity: 0.45 }), 10); v.position.set(-1.8 + k * 1.2, 1.1, 0.4); mesa.add(v); const cu = caja(0.3, 0.02, 0.42, mat("#fbfaf6", 0.8), 0.005); cu.position.set(-1.6 + k * 1.2, 1.04, 0.35); mesa.add(cu); }
  // Dispensador de agua y planta
  const dis = new THREE.Group(); dis.position.set(-4.8, 0, -2.8); g.add(dis);
  const db = caja(0.5, 1.1, 0.45, mat("#e8e8e4", 0.4), 0.04); db.position.y = 0.55; dis.add(db);
  const bot = cilindro(0.22, 0.22, 0.55, mat("#8ecae6", 0.05, { transparent: true, opacity: 0.6 }), 20); bot.position.y = 1.38; dis.add(bot);
  g.add(planta(azar(759))); g.children.at(-1).position.set(2.5, 0, -2.9);
  const logo = lienzo(1024, 200, (ctx, w, h) => { ctx.fillStyle = "#f2c230"; ctx.font = `900 92px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("METALÚRGICAS DEL NORTE", w / 2, h / 2); });
  // 24-12: sin logo en la pared ni paneles de luz en el techo (quedaban cortados o detrás de los titulares)
  const luz = new THREE.PointLight("#fff8ec", 8, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  return g;
}

// Panel con dos columnas: «DESPIDO COLECTIVO (ERE)» con visto verde en `si` y «DESPIDO INDIVIDUAL» con cruz roja en `no`
export function panelVS(izq = "DESPIDO COLECTIVO", subIzq = "(ERE)", der = "DESPIDO INDIVIDUAL", subDer = "") {
  const g = new THREE.Group();
  const col = (titulo, sub, color) => { const l = lienzo(512, 680, (ctx, w, h, k = 0, ok = true) => { ctx.fillStyle = "#fbfaf6"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.fillStyle = color; redondeado(ctx, 0, 0, w, 210, 40); ctx.fill(); ctx.fillRect(0, 160, w, 50); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; const palabras = titulo.split(" "); ajusta(ctx, palabras[0], w - 40, 900, 74); ctx.fillText(palabras[0], w / 2, 70); ajusta(ctx, palabras.slice(1).join(" "), w - 40, 900, 74); ctx.fillText(palabras.slice(1).join(" "), w / 2, 150); if (sub) { ctx.fillStyle = "#13213b"; ctx.font = `800 54px ${FUENTE}`; ctx.fillText(sub, w / 2, 260); } if (k > 0) { ctx.save(); ctx.translate(w / 2, 470); ctx.scale(k, k); ctx.lineWidth = 46; ctx.lineCap = "round"; ctx.strokeStyle = ok ? "#1f9d6b" : "#c24b43"; ctx.beginPath(); if (ok) { ctx.moveTo(-110, 0); ctx.lineTo(-30, 85); ctx.lineTo(120, -90); } else { ctx.moveTo(-100, -100); ctx.lineTo(100, 100); ctx.moveTo(100, -100); ctx.lineTo(-100, 100); } ctx.stroke(); ctx.restore(); } }); return l; };
  const li = col(izq, subIzq, "#1f5fa8"), ld = col(der, subDer, "#5a6478");
  const pi = plano(1.5, 2.0, li.tex, { transparent: true }); pi.position.set(-0.85, 2.0, 0); g.add(pi);
  const pd = plano(1.5, 2.0, ld.tex, { transparent: true }); pd.position.set(0.85, 2.0, 0); g.add(pd);
  const atril = caja(3.6, 2.3, 0.08, mat("#2b2f36", 0.4, { metalness: 0.5 }), 0.04); atril.position.set(0, 2.0, -0.06); g.add(atril);
  for (const x of [-1.5, 1.5]) { const pa = caja(0.1, 1.0, 0.1, mat("#2b2f36", 0.4, { metalness: 0.5 }), 0.02); pa.position.set(x, 0.45, -0.06); g.add(pa); const pie = caja(0.12, 0.06, 0.8, mat("#2b2f36", 0.4, { metalness: 0.5 }), 0.02); pie.position.set(x, 0.03, -0.06); g.add(pie); }
  let ui = -1, ud = -1;
  return generico(g, (t, p) => { const ki = Math.round(rebote(clamp((t - (p.si?.t ?? 1e9)) / 0.35)) * 20) / 20, kd = Math.round(rebote(clamp((t - (p.no?.t ?? 1e9)) / 0.35)) * 20) / 20; if (ki !== ui) { ui = ki; li.redibujar(ki, true); } if (kd !== ud) { ud = kd; ld.redibujar(kd, false); } });
}

// Gráfico de barras de 6 meses con la línea de la media: barras = [importes], aparecen desde `barras` y la media en `media`
export function graficoBases(valores = [2100, 2350, 2200, 2500, 2300, 2450], titulo = "TUS BASES · ÚLTIMOS 6 MESES") {
  const g = new THREE.Group(), maxV = Math.max(...valores), alto = 1.8, sep = 0.55;
  const fondo = caja(4.0, 3.0, 0.08, mat("#fbfaf6", 0.6), 0.05); fondo.position.set(0, 1.9, -0.1); g.add(fondo);
  for (const x of [-1.8, 1.8]) { const pa = caja(0.1, 0.5, 0.1, mat("#2b2f36", 0.5), 0.02); pa.position.set(x, 0.2, -0.1); g.add(pa); }
  const tl = lienzo(1024, 120, (ctx, w, h) => { ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ajusta(ctx, titulo, w - 20, 900, 72); ctx.fillText(titulo, w / 2, h / 2); });
  const pt = plano(3.7, 0.43, tl.tex, { transparent: true }); pt.position.set(0, 3.12, -0.04); g.add(pt);
  const meses = ["M1", "M2", "M3", "M4", "M5", "M6"];
  const barras = valores.map((v, i) => { const x = (i - 2.5) * sep, h = (v / maxV) * alto; const b = caja(0.4, h, 0.2, mat(["#4cc9f0", "#3a86ff"][i % 2], 0.45), 0.03); b.position.set(x, 0.6 + h / 2, 0.02); g.add(b); const ml = lienzo(128, 64, (ctx, w, hh) => { ctx.fillStyle = "#5a6478"; ctx.font = `800 44px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(meses[i], w / 2, hh / 2); }); const pm = plano(0.4, 0.2, ml.tex, { transparent: true }); pm.position.set(x, 0.48, 0.02); g.add(pm); return { b, h }; });
  const media = valores.reduce((a, b) => a + b, 0) / valores.length, hm = (media / maxV) * alto;
  const linea = caja(3.6, 0.05, 0.05, mat("#c24b43", 0.4, { emissive: "#c24b43", emissiveIntensity: 0.4 }), 0.01); linea.position.set(0, 0.6 + hm, 0.15); g.add(linea);
  const ml = lienzo(512, 128, (ctx, w, h) => { ctx.fillStyle = "#c24b43"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 76px ${FUENTE}`; ctx.fillText("MEDIA", w / 2, h / 2 + 4); });
  const pml = plano(0.9, 0.225, ml.tex, { transparent: true }); pml.position.set(1.35, 0.6 + hm + 0.2, 0.2); g.add(pml);
  return generico(g, (t, p) => {
    barras.forEach(({ b }, i) => { const k = rebote(clamp((t - (p.barras?.t ?? -9) - i * 0.15) / 0.35)); b.scale.y = Math.max(0.001, k); b.position.y = 0.6 + (b.geometry.parameters?.height || 1) * 0; });
    barras.forEach(({ b, h }) => { b.position.y = 0.6 + (h * b.scale.y) / 2; });
    const km = clamp((t - (p.media?.t ?? 1e9)) / 0.5); linea.scale.x = Math.max(0.001, suave(km)); linea.visible = km > 0; pml.visible = km > 0.6;
  });
}

// ---------- Barranco: dos bordes de roca con hierba arriba, el río abajo entre paredes de piedra, pinos y montes.
// El hueco va de x = -1.8 a x = 1.8 (para el puente de tablones) ----------
export function barranco() {
  const g = new THREE.Group(), r = azar(761), A = 1.8;
  const rocaT = texRuido("#8d8072", 512, 512, 26000, 763, ["60,50,40", "200,190,175"], 0.14); rocaT.tex.wrapS = rocaT.tex.wrapT = THREE.RepeatWrapping; rocaT.tex.repeat.set(3, 3);
  const rm = new THREE.MeshStandardMaterial({ map: rocaT.tex, roughness: 0.95 });
  for (const s of [-1, 1]) {
    const bloque = caja(14, 6, 14, rm, 0.1); bloque.position.set(s * (A + 7), -3, 0); g.add(bloque);
    const hb = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: hierba([5, 5]), roughness: 0.95 })); hb.rotation.x = -Math.PI / 2; hb.position.set(s * (A + 7), 0.01, 0); hb.receiveShadow = true; g.add(hb);
    for (let k = 0; k < 8; k++) { const ro = roca(r, 0.25 + r() * 0.3); ro.position.set(s * (A + 0.2 + r() * 0.6), -0.6 - r() * 4, -5 + k * 1.4); g.add(ro); }
  }
  const rio = agua(A * 2, 30, "#3f8fb5", [2, 12]); rio.m.position.set(0, -5.2, 0); g.add(rio.m);
  const fondoB = caja(A * 2, 6, 1, rm, 0.05); fondoB.position.set(0, -3, -8); g.add(fondoB);
  // Cartel de madera junto al borde
  const cart = lienzo(512, 256, (ctx, w, h) => { ctx.fillStyle = "#8a5a34"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#fbf3dc"; ctx.font = `900 64px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("PASO DE LOS AÑOS", w / 2, h / 2 - 30); ctx.font = `700 44px ${FUENTE}`; ctx.fillText("55 → 63", w / 2, h / 2 + 50); });
  const cg = new THREE.Group(); cg.position.set(-5.0, 0, -1.8); cg.rotation.y = 0.35; g.add(cg);
  const pc = cilindro(0.06, 0.06, 1.8, mat("#6b4a33", 0.8), 6); pc.position.y = 0.9; cg.add(pc);
  const tc = plano(1.6, 0.8, cart.tex); tc.position.set(0, 1.9, 0.07); cg.add(tc);
  const pino = (x, z, h) => { const p = new THREE.Group(); p.position.set(x, 0, z); g.add(p); const tr = cilindro(0.12, 0.18, h * 0.4, mat("#6b4a33", 0.9), 8); tr.position.y = h * 0.2; p.add(tr); for (let k = 0; k < 3; k++) { const c = sombra(new THREE.Mesh(new THREE.ConeGeometry(h * (0.32 - k * 0.07), h * 0.45, 12), mat(["#2f6a3a", "#3a7a44", "#4a8a50"][k], 0.85))); c.position.y = h * (0.45 + k * 0.2); p.add(c); } };
  pino(-6.5, -3.0, 4.4); pino(-8.2, -1.0, 3.6); pino(6.2, -2.8, 4.6); pino(8.0, -0.5, 3.8); pino(4.6, -4.5, 3.4); pino(-4.4, -4.8, 3.2);
  g.add(cieloLejano("montes"));
  g.userData.anim = (t) => { rio.tex.offset.y = -t * 0.15; };
  return g;
}

// Puente de tablones sobre el barranco, de los 55 a los 63: postes con el año; la empresa pone (azul) de 55 a `hasta`
// desde `empresa`; desde `tu` se ponen (naranja, «TÚ») los que faltan hasta 63
export function puenteTablones(desde = 55, finEmpresa = 61, fin = 63) {
  const g = new THREE.Group(), n = fin - desde, A = 1.8, w = (2 * A) / n;
  const madP = mat("#6b4a33", 0.8);
  const tablas = [];
  for (let k = 0; k <= n; k++) {
    const x = -A + k * w, anio = desde + k;
    for (const z of [-0.75, 0.75]) { const po = cilindro(0.06, 0.07, 1.4, madP, 8); po.position.set(x, 0.3, z); g.add(po); }
    const l = lienzo(256, 160, (ctx, W, Hh) => { ctx.fillStyle = anio === finEmpresa ? "#c24b43" : anio === desde || anio === fin ? "#13213b" : "#fbf3dc"; redondeado(ctx, 0, 0, W, Hh, 26); ctx.fill(); ctx.fillStyle = anio === desde || anio === fin || anio === finEmpresa ? "#ffffff" : "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 112px ${FUENTE}`; ctx.fillText(String(anio), W / 2, Hh / 2 + 6); });
    if (anio === desde || anio === finEmpresa || anio === fin) { const et = plano(0.62, 0.39, l.tex, { transparent: true }); et.position.set(x, 1.25, 0.82); g.add(et); }
  }
  for (const z of [-0.75, 0.75]) { const cu = cilindro(0.015, 0.015, 2 * A, mat("#c9a36a", 0.8), 4); cu.rotation.z = Math.PI / 2; cu.position.set(0, 0.95, z); g.add(cu); }
  for (let k = 0; k < n; k++) {
    const empresa = desde + k < finEmpresa;
    const tl = lienzo(256, 128, (ctx, W, Hh) => { ctx.fillStyle = empresa ? "#2f6fb5" : "#e76f2a"; ctx.fillRect(0, 0, W, Hh); ctx.strokeStyle = "rgba(0,0,0,0.25)"; ctx.lineWidth = 4; for (let y = 20; y < Hh; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + 4); ctx.stroke(); } ctx.fillStyle = "#ffffff"; ctx.font = `900 ${empresa ? 34 : 60}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(empresa ? "EMPRESA" : "TÚ", W / 2, Hh / 2 + 3); });
    const t = caja(w * 0.94, 0.12, 1.5, [mat(empresa ? "#2f6fb5" : "#e76f2a", 0.7), mat(empresa ? "#2f6fb5" : "#e76f2a", 0.7), new THREE.MeshStandardMaterial({ map: tl.tex, roughness: 0.7 }), mat("#5a3a22", 0.8), mat(empresa ? "#2f6fb5" : "#e76f2a", 0.7), mat(empresa ? "#2f6fb5" : "#e76f2a", 0.7)], 0);
    t.position.set(-A + (k + 0.5) * w, -0.06, 0); g.add(t); tablas.push({ t, empresa, k });
  }
  return generico(g, (t, p) => {
    let ie = 0, it = 0;
    for (const o of tablas) {
      const t0 = o.empresa ? (p.empresaYa ? -1e9 : (p.empresa?.t ?? 1e9)) + (ie++) * 0.32 : (p.tu?.t ?? 1e9) + (it++) * 0.4;
      const k = clamp((t - t0) / 0.35); o.t.visible = k > 0; o.t.position.y = -0.06 + (1 - rebote(k)) * 1.2; o.t.rotation.z = (1 - k) * 0.3;
    }
  });
}

// =====================================================================================================
// Reel 05 · Incapacidad total: obra con andamio, grúa y hormigonera, consulta del tribunal médico y río con embarcadero
// =====================================================================================================

// ---------- Obra: suelo de tierra, edificio de ladrillo a medio hacer con forjados, andamio con tablones y red,
// grúa torre al fondo (la pluma gira), hormigonera que da vueltas, palés de ladrillos, montón de arena, carretilla,
// valla con cartel y conos ----------
export function obra() {
  const g = new THREE.Group(), ZP = -4.2, r = azar(771);
  const tierra = texRuido("#b49a78", 512, 512, 20000, 773, ["110,85,60", "230,210,180"], 0.12); tierra.tex.wrapS = tierra.tex.wrapT = THREE.RepeatWrapping; tierra.tex.repeat.set(10, 6); suelo(g, tierra.tex, 0.95, 40, 20, 2);
  // Edificio de ladrillo en obra
  const lad = texLadrillo("#c0643e", "#d9c8b0", 777); lad.repeat.set(5, 3);
  const edif = new THREE.Group(); edif.position.set(0, 0, ZP); g.add(edif);
  const muroE = caja(10, 3.0, 0.3, new THREE.MeshStandardMaterial({ map: lad, roughness: 0.9 }), 0.01); muroE.position.y = 1.5; edif.add(muroE);
  const lad2 = texLadrillo("#c0643e", "#d9c8b0", 779); lad2.repeat.set(3, 1.5);
  const muro2 = caja(6, 1.6, 0.3, new THREE.MeshStandardMaterial({ map: lad2, roughness: 0.9 }), 0.01); muro2.position.set(-2, 3.95, 0); edif.add(muro2);
  for (const y of [3.0, 6.0]) { const forj = caja(10.4, 0.25, 3.2, mat("#bdb8ae", 0.85), 0.01); forj.position.set(0, y, -1.4); edif.add(forj); }
  for (const x of [-4.8, -1.6, 1.6, 4.8]) { const pil = caja(0.35, 6.0, 0.35, mat("#bdb8ae", 0.85), 0.01); pil.position.set(x, 3.0, 0.05); edif.add(pil); for (let k = 0; k < 4; k++) { const hierro = cilindro(0.015, 0.015, 0.8, mat("#7a4a2a", 0.6), 4); hierro.position.set(x - 0.1 + (k % 2) * 0.2, 6.5, 0.05 + Math.floor(k / 2) * 0.15 - 0.07); edif.add(hierro); } }
  for (const x of [-3.2, 0, 3.2]) { const hueco = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), mat("#3b3632", 0.9)); hueco.position.set(x, 1.6, 0.16); edif.add(hueco); }
  // Andamio delante del edificio
  const tubo = mat("#c9ced4", 0.35, { metalness: 0.7 }), amarilloA = mat("#f2c230", 0.5);
  const and = new THREE.Group(); and.position.set(-1.5, 0, ZP + 0.9); g.add(and);
  for (const x of [-3, -1.2, 0.6, 2.4]) for (const z of [0, 0.9]) { const t = cilindro(0.04, 0.04, 6.2, tubo, 8); t.position.set(x, 3.1, z - 0.45); and.add(t); }
  for (const y of [2.0, 4.0]) { const pl = caja(5.6, 0.08, 0.95, mat("#b8864a", 0.8), 0.01); pl.position.set(-0.3, y, 0); and.add(pl); for (const z of [-0.45, 0.45]) { const bar = cilindro(0.03, 0.03, 5.6, amarilloA, 6); bar.rotation.z = Math.PI / 2; bar.position.set(-0.3, y + 1.0, z); and.add(bar); } }
  for (let k = 0; k < 3; k++) { const di = cilindro(0.025, 0.025, 2.6, tubo, 6); di.rotation.z = 0.75; di.position.set(-2.1 + k * 1.8, 1.0, 0.45); and.add(di); }
  const red = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 4.0), new THREE.MeshStandardMaterial({ color: "#2a9d8f", transparent: true, opacity: 0.25, side: THREE.DoubleSide })); red.position.set(-0.3, 4.1, 0.5); and.add(red);
  // Grúa torre al fondo
  const grua = new THREE.Group(); grua.position.set(5.5, 0, -9); g.add(grua);
  const gm = mat("#f2c230", 0.45);
  const torre = new THREE.Group(); grua.add(torre);
  for (const [x, z] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) { const t = cilindro(0.06, 0.06, 13, gm, 6); t.position.set(x, 6.5, z); torre.add(t); }
  for (let y = 0.5; y < 13; y += 1.0) for (const [a, b] of [[0, 0], [Math.PI / 2, 0]]) { const d = cilindro(0.03, 0.03, 1.1, gm, 4); d.rotation.set(0, a, 0.8); d.position.set(0, y, 0); torre.add(d); }
  const pluma = new THREE.Group(); pluma.position.y = 13; grua.add(pluma);
  const brazo = caja(16, 0.5, 0.5, gm, 0.02); brazo.position.x = 4; pluma.add(brazo);
  const contra = caja(2.0, 1.0, 1.0, mat("#8a9098", 0.6), 0.02); contra.position.x = -3.6; pluma.add(contra);
  const cab = caja(1.2, 1.0, 1.0, gm, 0.05); cab.position.set(0.8, -0.5, 0.7); pluma.add(cab);
  const cable = cilindro(0.02, 0.02, 5, mat("#2b2f36", 0.5), 4); cable.position.set(9, -2.5, 0); pluma.add(cable);
  const gancho = caja(0.4, 0.5, 0.4, mat("#c24b43", 0.5), 0.05); gancho.position.set(9, -5.1, 0); pluma.add(gancho);
  // Hormigonera
  const hor = new THREE.Group(); hor.position.set(3.4, 0, -2.0); hor.rotation.y = -0.6; g.add(hor);
  const bastidor = caja(1.2, 0.5, 0.8, mat("#e76f2a", 0.5), 0.03); bastidor.position.y = 0.55; hor.add(bastidor);
  for (const x of [-0.45, 0.45]) { const ru = cilindro(0.3, 0.3, 0.12, mat("#1d1f24", 0.8), 16); ru.rotation.x = Math.PI / 2; ru.position.set(x, 0.3, 0.45); hor.add(ru); }
  const bombo = new THREE.Group(); bombo.position.set(0, 1.25, 0); bombo.rotation.z = 0.5; hor.add(bombo);
  const bp = new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0.2, -0.65), new THREE.Vector2(0.55, -0.3), new THREE.Vector2(0.6, 0.1), new THREE.Vector2(0.35, 0.55), new THREE.Vector2(0.28, 0.65)], 24), mat("#e76f2a", 0.45, { side: THREE.DoubleSide })); bp.castShadow = true; bombo.add(bp);
  for (let k = 0; k < 4; k++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 6, 24), mat("#1d1f24", 0.5)); an.rotation.x = Math.PI / 2; an.position.y = 0.1; an.rotation.z = k; bombo.add(an); }
  // Palés de ladrillos, arena, carretilla y conos
  const ladM = mat("#c0643e", 0.85);
  for (const [px, pz] of [[-4.6, -1.8], [-3.3, -2.3]]) { const pal = caja(1.1, 0.14, 1.0, mat("#b8864a", 0.8), 0.01); pal.position.set(px, 0.07, pz); g.add(pal); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 4; k++) { const l = caja(0.24, 0.12, 0.3, ladM, 0.01); l.position.set(px - 0.39 + i * 0.26, 0.21 + k * 0.13, pz - 0.32 + j * 0.32); g.add(l); } }
  const arena = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.9, 24), mat("#e0c48a", 0.95))); arena.position.set(5.6, 0.45, -1.0); g.add(arena);
  const carr = new THREE.Group(); carr.position.set(-5.4, 0, 0.2); carr.rotation.y = 0.6; g.add(carr);
  const cub = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.3, 0.4, 4, 1, true), mat("#2a9d8f", 0.5, { side: THREE.DoubleSide }))); cub.rotation.y = Math.PI / 4; cub.position.y = 0.6; carr.add(cub);
  const rc = cilindro(0.17, 0.17, 0.08, mat("#1d1f24", 0.8), 14); rc.rotation.x = Math.PI / 2; rc.position.set(0, 0.17, 0.55); carr.add(rc);
  for (const x of [-0.25, 0.25]) { const br = cilindro(0.02, 0.02, 1.3, mat("#c9ced4", 0.4, { metalness: 0.7 }), 6); br.rotation.x = Math.PI / 2 - 0.25; br.position.set(x, 0.55, -0.25); carr.add(br); }
  for (const [x, z] of [[-2.6, 2.6], [2.8, 2.4], [5.2, 1.0]]) { const co = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.6, 16), mat("#ff6b1a", 0.5))); co.position.set(x, 0.3, z); g.add(co); const ba = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.1, 16, 1, true), mat("#ffffff", 0.4)); ba.position.set(x, 0.33, z); g.add(ba); }
  // Valla con cartel
  const vl = lienzo(768, 320, (ctx, w, h) => { ctx.fillStyle = "#f2c230"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 92px ${FUENTE}`; ctx.fillText("OBRA", w / 2, 100); ctx.font = `800 54px ${FUENTE}`; ctx.fillText("PROHIBIDO EL PASO", w / 2, 210); });
  const cartel = plano(1.9, 0.79, vl.tex); cartel.position.set(4.4, 1.9, ZP + 0.9); g.add(cartel);
  for (let x = 2.4; x <= 7; x += 0.9) { const v = caja(0.04, 1.6, 0.04, mat("#c9ced4", 0.4, { metalness: 0.6 }), 0.005); v.position.set(x, 0.8, ZP + 0.85); g.add(v); }
  g.userData.partes = { andamio: and };
  g.add(cieloLejano("ciudad"));
  g.userData.anim = (t) => { pluma.rotation.y = 0.35 * Math.sin(t * 0.25) - 0.3; bombo.rotation.y = t * 2.2; };
  return g;
}

// Montacargas de obra: torre de celosía con dos rellanos «55 %» (abajo) y «75 %» (arriba); la plataforma con un palé
// de ladrillos sube o baja según `va` = [{t, a: 55 | 75}]; en `pausa` sale el cartel «EN PAUSA» en el 75
export function montacargas(bajo = "55 %", alto = "75 %") {
  const g = new THREE.Group(), gm = mat("#f2c230", 0.45), Y = { 55: 0.25, 75: 2.75 };
  for (const [x, z] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) { const t = cilindro(0.05, 0.05, 4.4, gm, 6); t.position.set(x * 1.0 - 0.0, 2.2, z * 1.0 - 0.9); g.add(t); }
  for (let y = 0.4; y < 4.4; y += 0.55) { const d = cilindro(0.025, 0.025, 1.3, gm, 4); d.rotation.z = 0.8; d.position.set(0, y, -0.4); g.add(d); const d2 = cilindro(0.025, 0.025, 1.3, gm, 4); d2.rotation.z = -0.8; d2.position.set(0, y + 0.27, -0.4); g.add(d2); }
  const nivel = (txt, y, col) => { const l = lienzo(512, 220, (ctx, w, h) => { ctx.fillStyle = col; redondeado(ctx, 0, 0, w, h, 34); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 150px ${FUENTE}`; ctx.fillText(txt, w / 2, h / 2 + 8); }); const p = plano(1.35, 0.58, l.tex, { transparent: true }); p.position.set(-1.35, y + 0.6, -0.4); g.add(p); const rell = caja(0.7, 0.08, 1.2, mat("#8a9098", 0.4, { metalness: 0.6 }), 0.01); rell.position.set(-0.95, y, -0.2); g.add(rell); return p; };
  nivel(bajo, Y[55], "#5a6478"); nivel(alto, Y[75], "#1f9d6b");
  const plat = new THREE.Group(); g.add(plat);
  const base = caja(1.2, 0.1, 1.2, mat("#5a6068", 0.5, { metalness: 0.5 }), 0.01); plat.add(base);
  for (const [x, z] of [[-0.58, 0], [0.58, 0]]) { const bar = caja(0.04, 0.9, 1.2, mat("#c24b43", 0.5), 0.01); bar.position.set(x, 0.45, z); plat.add(bar); }
  const pal = caja(0.9, 0.12, 0.9, mat("#b8864a", 0.8), 0.01); pal.position.y = 0.11; plat.add(pal);
  for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) { const l = caja(0.26, 0.13, 0.8, mat("#c0643e", 0.85), 0.01); l.position.set(-0.29 + i * 0.29, 0.25 + k * 0.14, 0); plat.add(l); }
  const pl = lienzo(512, 200, (ctx, w, h) => { ctx.fillStyle = "#c24b43"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 96px ${FUENTE}`; ctx.fillText("❚❚ PAUSA", w / 2, h / 2 + 6); });
  const pausa = plano(1.2, 0.47, pl.tex, { transparent: true }); pausa.position.set(1.25, Y[75] + 0.6, -0.4); g.add(pausa);
  return generico(g, (t, p) => {
    let y = Y[p.inicio || 55], desde = y;
    for (const v of p.va || []) { if (v.t === undefined || t < v.t) break; const k = suave((t - v.t) / 1.1); y = desde + (Y[v.a] - desde) * k; desde = Y[v.a]; }
    plat.position.y = y;
    const kp = clamp((t - (p.pausa?.t ?? 1e9)) / 0.3); pausa.visible = kp > 0; pausa.scale.setScalar(Math.max(0.001, rebote(kp)));
  });
}

// ---------- Consulta del tribunal médico: suelo de baldosa clara, pared verde agua con alicatado, camilla con papel,
// negatoscopio con radiografías encendido, mesa con ordenador, optotipo, báscula, biombo y lavabo ----------
export function consulta() {
  const g = new THREE.Group(), ZP = -3.6;
  suelo(g, baldosas("#e9eef0", "#dfe6e9", 8, [12, 7]), 0.25);
  pared(g, estuco("#cfe9e1", 781, 6), ZP - 0.01);
  const ali = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#cfd6dc"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = "#fbfbf8"; ctx.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } }); ali.tex.wrapS = ali.tex.wrapT = THREE.RepeatWrapping; ali.tex.repeat.set(16, 1);
  const zoc = new THREE.Mesh(new THREE.PlaneGeometry(30, 1.5), new THREE.MeshStandardMaterial({ map: ali.tex, roughness: 0.25 })); zoc.position.set(0, 0.75, ZP); g.add(zoc);
  // Negatoscopio con radiografías (encendido)
  const neg = new THREE.Group(); neg.position.set(-0.6, 2.75, ZP + 0.05); g.add(neg);
  const marco = caja(2.6, 1.5, 0.12, mat("#e8e8e4", 0.4), 0.03); neg.add(marco);
  const rx = lienzo(1024, 560, (ctx, w, h) => { ctx.fillStyle = "#dfeef8"; ctx.fillRect(0, 0, w, h); for (const ox of [40, 530]) { ctx.fillStyle = "#11161c"; ctx.fillRect(ox, 30, 450, 500); ctx.fillStyle = "rgba(230,240,250,0.85)"; if (ox === 40) { for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.roundRect(ox + 190, 60 + k * 56, 70, 44, 10); ctx.fill(); } ctx.fillStyle = "rgba(230,240,250,0.35)"; ctx.beginPath(); ctx.ellipse(ox + 225, 280, 170, 220, 0, 0, 7); ctx.fill(); } else { ctx.beginPath(); ctx.roundRect(ox + 190, 40, 60, 200, 20); ctx.fill(); ctx.beginPath(); ctx.arc(ox + 220, 260, 50, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(ox + 195, 290, 50, 220, 20); ctx.fill(); } } });
  const prx = plano(2.4, 1.31, rx.tex, { emissive: "#ffffff", emissiveMap: rx.tex, emissiveIntensity: 0.8 }); prx.position.z = 0.07; neg.add(prx);
  // Camilla
  const cam = new THREE.Group(); cam.position.set(-3.6, 0, -2.3); g.add(cam);
  const colch = caja(2.2, 0.2, 0.8, mat("#4a7a9a", 0.5), 0.06); colch.position.y = 0.85; cam.add(colch);
  const papel = caja(2.0, 0.01, 0.6, mat("#fbfbf8", 0.8), 0.003); papel.position.y = 0.96; cam.add(papel);
  const cab = caja(0.7, 0.2, 0.8, mat("#4a7a9a", 0.5), 0.06); cab.position.set(-0.85, 1.0, 0); cab.rotation.z = 0.3; cam.add(cab);
  for (const x of [-0.95, 0.95]) for (const z of [-0.3, 0.3]) { const pa = cilindro(0.03, 0.03, 0.75, mat("#c9ced4", 0.3, { metalness: 0.8 }), 6); pa.position.set(x, 0.38, z); cam.add(pa); }
  // Mesa con ordenador y fonendo, silla
  const mesa = new THREE.Group(); mesa.position.set(3.0, 0, -2.5); g.add(mesa);
  const tab = caja(2.2, 0.07, 1.0, mat("#fbfbf8", 0.4), 0.02); tab.position.y = 1.0; mesa.add(tab);
  for (const x of [-1.0, 1.0]) { const la = caja(0.06, 1.0, 0.9, mat("#c9ced4", 0.4, { metalness: 0.6 }), 0.01); la.position.set(x, 0.5, 0); mesa.add(la); }
  const pant = caja(0.9, 0.6, 0.05, mat("#1d1f24", 0.3), 0.02); pant.position.set(-0.3, 1.45, -0.2); mesa.add(pant);
  const fon = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.015, 6, 20, 4.5), mat("#1d1f24", 0.4)); fon.rotation.x = -Math.PI / 2; fon.position.set(0.5, 1.05, 0.2); mesa.add(fon);
  // Optotipo, báscula, biombo, lavabo
  const op = lienzo(320, 480, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; [["E", 120], ["F P", 80], ["T O Z", 56], ["L P E D", 40], ["P E C F D", 28]].forEach(([s, f], i) => { ctx.font = `800 ${f}px ${FUENTE}`; ctx.fillText(s, w / 2, 120 + i * 80); }); });
  const pop = plano(0.7, 1.05, op.tex); pop.position.set(1.6, 2.7, ZP + 0.04); g.add(pop);
  const bas = new THREE.Group(); bas.position.set(4.7, 0, -2.9); g.add(bas);
  const bp = caja(0.6, 0.1, 0.5, mat("#e8e8e4", 0.4), 0.02); bp.position.y = 0.05; bas.add(bp); const bc = cilindro(0.04, 0.04, 1.6, mat("#c9ced4", 0.3, { metalness: 0.8 }), 8); bc.position.set(0, 0.85, -0.2); bas.add(bc); const bt = caja(0.4, 0.15, 0.08, mat("#e8e8e4", 0.4), 0.02); bt.position.set(0, 1.65, -0.2); bas.add(bt);
  const biombo = new THREE.Group(); biombo.position.set(-5.4, 0, -1.6); biombo.rotation.y = 0.5; g.add(biombo);
  for (let k = 0; k < 3; k++) { const pa = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.8), mat("#e9f2f6", 0.8, { side: THREE.DoubleSide })); pa.position.set(-0.8 + k * 0.8, 1.05, (k % 2) * 0.2); pa.rotation.y = (k % 2 ? -0.4 : 0.4); biombo.add(pa); }
  const lav = caja(0.7, 0.2, 0.45, mat("#fbfbf8", 0.2), 0.05); lav.position.set(4.6, 1.0, ZP + 0.25); g.add(lav);
  const ro = rotulo("TRIBUNAL MÉDICO · INSS", { w: 1400, h: 200, fondo: "#1f5fa8", color: "#ffffff", tam: 110 });
  const pro = plano(4.0, 0.57, ro.tex, { roughness: 0.4 }); pro.position.set(-0.6, 4.25, ZP + 0.04); g.add(pro);
  g.userData.partes = { rotulo: pro };
  for (const x of [-2.5, 2.0]) { const pa = caja(1.6, 0.06, 0.5, matLuz("#f4f8ff", 1.1), 0.02); pa.position.set(x, 5.4, -1.2); g.add(pa); }
  const luz = new THREE.PointLight("#f4f8ff", 8, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  return g;
}

// Dos tarjetas de oficio que se dan la vuelta: «TU TRABAJO DE SIEMPRE» (✗ en `no`) y «OTRO TRABAJO» (✓ en `si`)
export function tarjetasOficio() {
  const g = new THREE.Group(), tarjetas = [];
  const dibujo = (tipo) => (ctx, w, h) => {
    ctx.fillStyle = "#fbfaf6"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.strokeStyle = "#13213b"; ctx.lineWidth = 10; redondeado(ctx, 5, 5, w - 10, h - 10, 36); ctx.stroke();
    ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    if (tipo === 0 || tipo === 2) { // muro de ladrillos y paleta
      for (let j = 0; j < 5; j++) for (let i = -1; i < 4; i++) { ctx.fillStyle = "#c0643e"; ctx.fillRect(110 + i * 90 + (j % 2) * 45, 130 + j * 50, 82, 42); }
      ctx.fillStyle = "#8a9098"; ctx.beginPath(); ctx.moveTo(340, 110); ctx.lineTo(420, 170); ctx.lineTo(360, 200); ctx.fill();
      ctx.fillStyle = "#13213b"; ajusta(ctx, "TU TRABAJO", w - 60, 900, 62); ctx.fillText("TU TRABAJO", w / 2, 450); ajusta(ctx, "DE SIEMPRE", w - 60, 900, 62); ctx.fillText("DE SIEMPRE", w / 2, 520);
    } else { // mesa con ordenador
      ctx.fillStyle = "#7a5236"; ctx.fillRect(110, 300, 290, 26); ctx.fillStyle = "#1d1f24"; ctx.fillRect(170, 160, 170, 120); ctx.fillStyle = "#8ecae6"; ctx.fillRect(182, 172, 146, 96); ctx.fillStyle = "#1d1f24"; ctx.fillRect(240, 280, 30, 20);
      ctx.fillStyle = "#13213b"; ajusta(ctx, "OTRO", w - 60, 900, 62); ctx.fillText("OTRO", w / 2, 450); ajusta(ctx, "TRABAJO", w - 60, 900, 62); ctx.fillText("TRABAJO", w / 2, 520);
    }
    if (tipo >= 2) { ctx.lineWidth = 40; ctx.lineCap = "round"; ctx.strokeStyle = tipo === 2 ? "#c24b43" : "#1f9d6b"; ctx.beginPath(); if (tipo === 2) { ctx.moveTo(120, 110); ctx.lineTo(390, 380); ctx.moveTo(390, 110); ctx.lineTo(120, 380); } else { ctx.moveTo(130, 250); ctx.lineTo(220, 350); ctx.lineTo(390, 130); } ctx.stroke(); }
  };
  [[-0.85, 0, 2], [0.85, 1, 3]].forEach(([x, a, b], i) => {
    const t = new THREE.Group(); t.position.set(x, 1.9, 0); g.add(t);
    const fr = plano(1.4, 1.7, lienzo(512, 620, dibujo(a)).tex, { transparent: true }); t.add(fr);
    const dt = plano(1.4, 1.7, lienzo(512, 620, dibujo(b)).tex, { transparent: true }); dt.rotation.y = Math.PI; dt.position.z = -0.01; t.add(dt);
    const pie = cilindro(0.04, 0.04, 1.05, mat("#2b2f36", 0.4, { metalness: 0.6 }), 8); pie.position.set(x, 0.53, -0.05); g.add(pie);
    const base = cilindro(0.3, 0.32, 0.05, mat("#2b2f36", 0.4, { metalness: 0.6 }), 16); base.position.set(x, 0.03, -0.05); g.add(base);
    tarjetas.push({ t, ancla: i === 0 ? "no" : "si" });
  });
  return generico(g, (t, p) => { for (const o of tarjetas) { const k = clamp((t - (p[o.ancla]?.t ?? 1e9)) / 0.5); o.t.rotation.y = Math.PI * suave(k); o.t.position.y = 1.9 + 0.15 * Math.sin(k * Math.PI); } });
}

// ---------- Río con embarcadero: orilla de hierba, río ancho que corre, embarcadero de madera con postes, barca de
// remos amarrada, juncos, sauce, patos que flotan y montes ----------
export function rio() {
  const g = new THREE.Group(), r = azar(791);
  const prado = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), new THREE.MeshStandardMaterial({ map: hierba([12, 3]), roughness: 0.95 })); prado.rotation.x = -Math.PI / 2; prado.position.set(0, 0, 3.0); prado.receiveShadow = true; g.add(prado);
  const orilla = caja(40, 0.5, 0.6, mat("#8a7a5a", 0.95), 0.05); orilla.position.set(0, -0.2, -1.0); g.add(orilla);
  const agR = agua(60, 22, "#3f8fb5", [10, 4]); agR.m.position.set(0, -0.35, -12); g.add(agR.m);
  const otra = new THREE.Mesh(new THREE.PlaneGeometry(60, 12), new THREE.MeshStandardMaterial({ map: hierba([12, 2], "#7aa65a"), roughness: 0.95 })); otra.rotation.x = -Math.PI / 2; otra.position.set(0, 0.1, -27); g.add(otra);
  // Embarcadero
  const mad = texMadera(512, 512, 8, "#9a6a40"); mad.tex.wrapS = mad.tex.wrapT = THREE.RepeatWrapping; mad.tex.repeat.set(1, 3);
  const emb = new THREE.Group(); emb.position.set(-3.6, 0, -1.2); g.add(emb);
  const tab = caja(1.8, 0.15, 6.0, new THREE.MeshStandardMaterial({ map: mad.tex, roughness: 0.8 }), 0.02); tab.position.set(0, 0.05, -3.0); emb.add(tab);
  for (let k = 0; k < 4; k++) for (const x of [-0.85, 0.85]) { const po = cilindro(0.09, 0.09, 1.6, mat("#6b4a33", 0.9), 8); po.position.set(x, -0.2, -0.5 - k * 1.8); emb.add(po); }
  const noray = cilindro(0.1, 0.12, 0.3, mat("#2b2f36", 0.5, { metalness: 0.6 }), 10); noray.position.set(0.75, 0.25, -5.6); emb.add(noray);
  // Barca de remos
  const barca = new THREE.Group(); barca.position.set(-1.4, -0.3, -6.2); barca.rotation.y = 0.15; g.add(barca);
  const casco = sombra(new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat("#c24b43", 0.5, { side: THREE.DoubleSide }))); casco.scale.set(0.7, 0.45, 1.7); barca.add(casco);
  const borda = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 32), mat("#fbfaf6", 0.5)); borda.rotation.x = Math.PI / 2; borda.scale.set(0.7, 1.7, 1); barca.add(borda);
  const banco = caja(1.2, 0.06, 0.3, mat("#9a6a40", 0.7), 0.01); banco.position.y = -0.1; barca.add(banco);
  for (const s of [-1, 1]) { const remo = cilindro(0.03, 0.03, 2.0, mat("#c29a6a", 0.6), 6); remo.rotation.z = s * 1.2; remo.position.set(s * 0.9, 0.05, 0.1); barca.add(remo); }
  // Juncos, sauce y patos
  for (let k = 0; k < 40; k++) { const j = cilindro(0.015, 0.02, 0.8 + r() * 0.8, mat("#5f8a3a", 0.8), 4); const x = (r() < 0.5 ? -1 : 1) * (5 + r() * 7); j.position.set(x, 0.4, -1.3 - r() * 0.8); j.rotation.z = (r() - 0.5) * 0.3; g.add(j); }
  const sauce = new THREE.Group(); sauce.position.set(5.6, 0, -2.0); g.add(sauce);
  const tr = cilindro(0.25, 0.35, 3.2, mat("#6b4a33", 0.9), 10); tr.position.y = 1.6; sauce.add(tr);
  for (let k = 0; k < 40; k++) { const a = r() * Math.PI * 2, rad = 0.6 + r() * 1.6; const ra = cilindro(0.02, 0.02, 1.6 + r() * 1.2, mat(["#7fae5c", "#94c96a", "#5f9c4f"][k % 3], 0.8), 4); ra.position.set(Math.cos(a) * rad, 2.6 + r() * 0.6, Math.sin(a) * rad); sauce.add(ra); const hoja = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), mat(["#7fae5c", "#94c96a", "#5f9c4f"][k % 3], 0.85))); hoja.position.set(Math.cos(a) * rad * 0.7, 3.4 + r() * 0.8, Math.sin(a) * rad * 0.7); if (k < 14) sauce.add(hoja); }
  const patos = [];
  for (let k = 0; k < 3; k++) { const p = new THREE.Group(); const cu = esferaS(0.18, mat(k ? "#8a6a4a" : "#fbfaf6", 0.6)); cu.scale.set(1, 0.6, 1.5); p.add(cu); const ca = esferaS(0.1, mat(k ? "#2f6a3a" : "#fbfaf6", 0.6)); ca.position.set(0, 0.15, 0.22); p.add(ca); const pico = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 8), mat("#f2a33a", 0.5))); pico.rotation.x = Math.PI / 2; pico.position.set(0, 0.14, 0.36); p.add(pico); p.position.set(1.5 + k * 0.7, -0.25, -4.5 - k * 0.5); g.add(p); patos.push(p); }
  g.add(cieloLejano("montes"));
  g.userData.anim = (t) => { agR.tex.offset.x = t * 0.05; patos.forEach((p, i) => { p.position.x = 1.5 + i * 0.7 + Math.sin(t * 0.4 + i) * 0.8; p.rotation.y = Math.cos(t * 0.4 + i) > 0 ? Math.PI / 2 : -Math.PI / 2; p.position.y = -0.25 + 0.02 * Math.sin(t * 3 + i); }); barca.rotation.z = 0.03 * Math.sin(t * 1.2); };
  return g;
}

// Escala del río (mira limnimétrica) con marcas de % de 50 a 80: el agua sube de `desde` a `hasta` en `sube`
export function escalaRio(desde = 55, hasta = 75) {
  const g = new THREE.Group(), Hh = 2.6, v0 = 50, v1 = 80, y = (v) => 0.2 + (v - v0) / (v1 - v0) * Hh;
  const l = lienzo(256, 1024, (ctx, w, h) => { ctx.fillStyle = "#fbfaf6"; ctx.fillRect(0, 0, w, h); for (let v = v0; v <= v1; v++) { const yy = h - ((v - v0) / (v1 - v0)) * (h - 40) - 20; ctx.fillStyle = v % 5 === 0 ? "#c24b43" : "#13213b"; ctx.fillRect(0, yy - 3, v % 5 === 0 ? 130 : 60, 6); if (v % 5 === 0) { ctx.font = `900 64px ${FUENTE}`; ctx.textBaseline = "middle"; ctx.fillText(String(v), 140, yy); } } });
  const tabla = plano(0.7, Hh + 0.2, l.tex); tabla.position.set(0, 0.1 + (Hh + 0.2) / 2, 0.03); g.add(tabla);
  const poste = caja(0.18, Hh + 1.2, 0.12, mat("#2f4a6e", 0.5), 0.02); poste.position.set(0, (Hh + 1.2) / 2 - 0.5, -0.05); g.add(poste);
  const nivel = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.04, 32), mat("#4fa3cf", 0.1, { transparent: true, opacity: 0.55 })); g.add(nivel);
  const eti = lienzo(512, 220, (ctx, w, h, v = desde) => { ctx.fillStyle = v >= hasta ? "#1f9d6b" : "#13213b"; redondeado(ctx, 0, 0, w, h, 36); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 150px ${FUENTE}`; ctx.fillText(`${v} %`, w / 2, h / 2 + 8); });
  const pe = plano(0.95, 0.41, eti.tex, { transparent: true }); g.add(pe);
  let ult = -1;
  return generico(g, (t, p) => { const k = suave((t - (p.sube?.t ?? 1e9)) / 1.3), v = Math.round(desde + (hasta - desde) * k); nivel.position.y = y(desde + (hasta - desde) * k); pe.position.set(0.95, nivel.position.y + 0.3, 0.1); nivel.scale.y = 1 + 0.2 * Math.sin(t * 4); if (v !== ult) { ult = v; eti.redibujar(v); } });
}

// Caña de pescar en la mano de `quien` (la punta se mueve)
export function canaPescar() {
  const g = new THREE.Group(), cana = new THREE.Group(); g.add(cana);
  const vara = cilindro(0.012, 0.03, 2.6, mat("#2b2f36", 0.4), 8); vara.position.y = 1.3; cana.add(vara);
  const mango = cilindro(0.04, 0.04, 0.4, mat("#8a5a34", 0.7), 8); mango.position.y = 0.0; cana.add(mango);
  const carrete = cilindro(0.07, 0.07, 0.06, mat("#c9ced4", 0.3, { metalness: 0.8 }), 12); carrete.rotation.z = Math.PI / 2; carrete.position.set(0.06, 0.3, 0); cana.add(carrete);
  const hilo = cilindro(0.004, 0.004, 2.0, mat("#f4f4f1", 0.5), 3); hilo.position.set(0, 1.6, 0); cana.add(hilo);
  const corcho = esferaS(0.06, mat("#e63946", 0.4)); corcho.position.set(0, 0.6, 0); cana.add(corcho);
  return generico(g, (t) => { cana.rotation.z = 0.05 * Math.sin(t * 2); });
}

// Registro para el motor: tipo de atrezo → constructor (recibe la entrada del atrezo)
export const ATREZO_S6 = {
  sillonBarbero: (p) => sillonBarbero(p.color), tijeras: () => tijeras(), pizza7: () => pizza7(), cajasPizza: () => cajasPizza(),
  techoCristal: (p) => techoCristal(p.columnas, p.maximo, p.alto, p.sep),
  compuertas: (p) => compuertas(p.puertas), selloDescuento: (p) => selloDescuento(p.texto, p.sub, p.color), relojArena: () => relojArena(),
  recibo: (p) => recibo(p.filas, p.total, p.pie),
  fotoPareja: (p) => fotoPareja(p.pie), documento: (p) => documento(p.titulo, p.lineas, p.sello, p.color), barrasTiempo: (p) => barrasTiempo(p.filas),
  fechaLimite: (p) => fechaLimite(p.dia, p.mes, p.anio, p.titulo), quesito: (p) => quesito(p.pct, p.titulo),
  panelVS: (p) => panelVS(p.izq, p.subIzq, p.der, p.subDer), graficoBases: (p) => graficoBases(p.valores, p.titulo), puenteTablones: (p) => puenteTablones(p.desde, p.finEmpresa, p.fin),
  montacargas: (p) => montacargas(p.bajo, p.alto), tarjetasOficio: () => tarjetasOficio(), escalaRio: (p) => escalaRio(p.desde, p.hasta), canaPescar: () => canaPescar(),
};
// Decorados nuevos para la tabla SETS del motor (x = desplazamiento del decorado en el mundo)
export const SETS_S6 = {
  peluqueria: { x: 1380, crear: peluqueria, fondo: "#cfe8dd" }, pizzeria: { x: 1440, crear: pizzeria, fondo: "#e9dcc8" },
  azotea: { x: 1500, crear: azotea, fondo: "#cfe5f5" },
  presa: { x: 1560, crear: presa, fondo: "#cfe5f5" }, gestoria: { x: 1620, crear: gestoria, fondo: "#d5dfe6" }, mirador: { x: 1680, crear: mirador, fondo: "#cfe5f5" },
  verbena: { x: 1740, crear: verbena, fondo: "#2b2f55", sol: 1.1, colorSol: "#ffc9a0", ambiente: 0.6 }, padron: { x: 1800, crear: padron, fondo: "#f1e9d6" }, patio: { x: 1860, crear: patio, fondo: "#fbf8f1" },
  fabrica: { x: 1920, crear: fabrica, fondo: "#cfd8df" }, salaJuntas: { x: 1980, crear: salaJuntas, fondo: "#e8e2d6" }, barranco: { x: 2040, crear: barranco, fondo: "#cfe5f5" },
  obra: { x: 2100, crear: obra, fondo: "#cfe5f5" }, consulta: { x: 2160, crear: consulta, fondo: "#cfe9e1" }, rio: { x: 2220, crear: rio, fondo: "#cfe5f5" },
};
