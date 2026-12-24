// Escenarios y atrezo de los reels en 3D: salón, oficina, móvil con pantalla, calendario de pared que pasa la hoja,
// bocadillos, monedas que caen, carpeta y sello. Todo hecho con código.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const mat = (color, rough = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
const sombra = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
const caja = (w, h, d, m, r = 0.04) => sombra(new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), m));
const FUENTE = '"Inter Display", "Inter", system-ui, sans-serif';

// Lienzo de dibujo convertido en textura
export function lienzo(w, h, dibujar) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const ctx = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const redibujar = (...a) => { ctx.clearRect(0, 0, w, h); dibujar(ctx, w, h, ...a); tex.needsUpdate = true; };
  redibujar();
  return { tex, redibujar, ctx };
}
function redondeado(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }

// ---------- Salón ----------
// Salón de casa de abuelos, todo en código: tarima de roble, papel pintado, zócalo, ventana con cortinas,
// sillón orejero, sofá, aparador con fotos, estantería con libros, reloj, lámpara de pie que da luz y plantas.
const azar = (s) => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
function texMadera(w = 1024, h = 1024, tablas = 8, base = "#b98a5a") {
  const r = azar(11);
  return lienzo(w, h, (ctx) => {
    const alto = h / tablas;
    for (let i = 0; i < tablas; i++) {
      const tono = 0.86 + r() * 0.22, c = new THREE.Color(base).multiplyScalar(tono);
      ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(0, i * alto, w, alto);
      // veta
      for (let k = 0; k < 26; k++) { const y = i * alto + r() * alto; ctx.strokeStyle = `rgba(70,40,15,${0.05 + r() * 0.09})`; ctx.lineWidth = 1 + r() * 2; ctx.beginPath(); ctx.moveTo(0, y); for (let x = 0; x <= w; x += 64) ctx.lineTo(x, y + Math.sin(x * 0.01 + k) * 3 * r()); ctx.stroke(); }
      // nudos
      if (r() < 0.5) { const x = r() * w, y = i * alto + alto / 2; const g = ctx.createRadialGradient(x, y, 1, x, y, 14); g.addColorStop(0, "rgba(60,30,10,0.55)"); g.addColorStop(1, "rgba(60,30,10,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 22, 9, 0, 0, 7); ctx.fill(); }
      ctx.fillStyle = "rgba(40,22,8,0.45)"; ctx.fillRect(0, i * alto + alto - 2, w, 2);
      const corte = (r() * w) | 0; ctx.fillRect(corte, i * alto, 2, alto);
    }
  });
}
function texPapel() {
  return lienzo(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#efe1c8"; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(x, 0, 22, h); }
    ctx.fillStyle = "rgba(176,120,80,0.16)";
    for (let y = 32; y < h; y += 64) for (let x = 43; x < w; x += 64) { ctx.beginPath(); ctx.ellipse(x, y + ((x / 64) % 2) * 32, 6, 11, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y + 14 + ((x / 64) % 2) * 32, 3, 0, 7); ctx.fill(); }
  });
}
function texAlfombra() {
  return lienzo(1024, 768, (ctx, w, h) => {
    ctx.fillStyle = "#9a5a4c"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#e8cf9f"; ctx.lineWidth = 18; ctx.strokeRect(40, 40, w - 80, h - 80);
    ctx.strokeStyle = "#4a5a6e"; ctx.lineWidth = 34; ctx.strokeRect(90, 90, w - 180, h - 180);
    ctx.fillStyle = "#e8cf9f"; ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(Math.PI / 4); ctx.fillRect(-120, -120, 240, 240); ctx.restore();
    ctx.fillStyle = "#4a5a6e"; ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(Math.PI / 4); ctx.fillRect(-70, -70, 140, 140); ctx.restore();
    for (const [x, y] of [[230, 220], [w - 230, 220], [230, h - 220], [w - 230, h - 220]]) { ctx.fillStyle = "#c98a3c"; ctx.beginPath(); ctx.arc(x, y, 44, 0, 7); ctx.fill(); }
    const r = azar(5); for (let k = 0; k < 9000; k++) { ctx.fillStyle = `rgba(${r() < 0.5 ? "0,0,0" : "255,255,255"},0.05)`; ctx.fillRect(r() * w, r() * h, 2, 2); }
  });
}
function texFoto(semilla) {
  const r = azar(semilla);
  return lienzo(256, 320, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, ["#9cc3e0", "#e7c79b", "#b9d3a9"][semilla % 3]); g.addColorStop(1, "#e9dcc6"); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let k = 0; k < 2 + (semilla % 2); k++) { const x = 70 + k * 70 + r() * 20; ctx.fillStyle = ["#c9524b", "#3f6c99", "#d9a441"][k % 3]; ctx.beginPath(); ctx.ellipse(x, h - 60, 32, 70, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#f2c7a5"; ctx.beginPath(); ctx.arc(x, h - 150, 26, 0, 7); ctx.fill(); }
    ctx.fillStyle = "rgba(120,90,50,0.18)"; ctx.fillRect(0, 0, w, h);
  });
}
function planta(r) {
  const g = new THREE.Group(), verde = [mat("#4f8a46", 0.7, { side: THREE.DoubleSide }), mat("#3f7a3a", 0.7, { side: THREE.DoubleSide }), mat("#66a35a", 0.7, { side: THREE.DoubleSide })];
  const maceta = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.55, 28), mat("#b8643c", 0.65))); maceta.position.y = 0.275; g.add(maceta);
  const tierra = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), mat("#3b2a1e", 1)); tierra.rotation.x = -Math.PI / 2; tierra.position.y = 0.52; g.add(tierra);
  const hoja = new THREE.ShapeGeometry(new THREE.Shape().moveTo(0, 0).quadraticCurveTo(0.16, 0.3, 0, 0.62).quadraticCurveTo(-0.16, 0.3, 0, 0));
  for (let k = 0; k < 22; k++) {
    const a = r() * Math.PI * 2, alto = 0.55 + r() * 0.9, h = sombra(new THREE.Mesh(hoja, verde[k % 3]));
    h.position.set(Math.cos(a) * 0.08, alto, Math.sin(a) * 0.08); h.rotation.set(-0.5 - r() * 0.7, a, 0); h.rotateX(-0.3); h.scale.setScalar(0.8 + r() * 0.6); g.add(h);
    const tallo = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, alto - 0.5, 5), verde[1]); tallo.position.set(Math.cos(a) * 0.04, 0.5 + (alto - 0.5) / 2, Math.sin(a) * 0.04); g.add(tallo);
  }
  return g;
}
export function salon() {
  const g = new THREE.Group(), r = azar(3);
  // Suelo de tarima
  const madera = texMadera(); madera.tex.wrapS = madera.tex.wrapT = THREE.RepeatWrapping; madera.tex.repeat.set(4, 6);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: madera.tex, roughness: 0.42, metalness: 0 }));
  suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  // Paredes con papel pintado y zócalo de madera
  const papel = texPapel(); papel.tex.wrapS = papel.tex.wrapT = THREE.RepeatWrapping; papel.tex.repeat.set(10, 4);
  const mPapel = new THREE.MeshStandardMaterial({ map: papel.tex, roughness: 0.92 });
  const pared = sombra(new THREE.Mesh(new THREE.PlaneGeometry(24, 10), mPapel)); pared.position.set(0, 5, -3.2); g.add(pared);
  const lat = sombra(new THREE.Mesh(new THREE.PlaneGeometry(12, 10), mPapel.clone())); lat.material.map = papel.tex; lat.rotation.y = Math.PI / 2; lat.position.set(-6.5, 5, 2.8); g.add(lat);
  const mZoc = new THREE.MeshStandardMaterial({ color: "#7a4e2d", roughness: 0.45 });
  const zoc = caja(24, 1.1, 0.06, mZoc, 0); zoc.position.set(0, 0.55, -3.16); g.add(zoc);
  const mold = caja(24, 0.08, 0.1, mat("#f6ede0", 0.5), 0.02); mold.position.set(0, 1.12, -3.13); g.add(mold);
  const techo = caja(24, 0.14, 0.14, mat("#f6ede0", 0.5), 0.02); techo.position.set(0, 7.0, -3.12); g.add(techo);
  // Ventana con cielo, luz y cortinas con pliegues
  const cielo = lienzo(512, 640, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#8fbde6"); gr.addColorStop(0.65, "#d8ebf7"); gr.addColorStop(0.66, "#9cbf8a"); gr.addColorStop(1, "#6f9a62"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(255,255,255,0.8)"; for (const [x, y, s] of [[120, 120, 50], [170, 110, 40], [360, 200, 34], [400, 190, 44]]) { ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } ctx.fillStyle = "#4f7a45"; for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.arc(40 + k * 90, 430, 60, 0, 7); ctx.fill(); } });
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.7), new THREE.MeshBasicMaterial({ map: cielo.tex })); vid.position.set(-3.1, 3.4, -3.14); g.add(vid);
  const mMarco = mat("#fbf7f0", 0.4);
  for (const [w, h, x, y] of [[2.4, 0.14, -3.1, 4.82], [2.4, 0.2, -3.1, 1.98], [0.14, 2.9, -4.25, 3.4], [0.14, 2.9, -1.95, 3.4], [0.07, 2.7, -3.1, 3.4], [2.1, 0.07, -3.1, 3.9]]) { const b = caja(w, h, 0.12, mMarco, 0.02); b.position.set(x, y, -3.08); g.add(b); }
  const alfeizar = caja(2.7, 0.08, 0.36, mMarco, 0.02); alfeizar.position.set(-3.1, 1.92, -2.98); g.add(alfeizar);
  const pliegues = (ancho, alto) => { const geo = new THREE.PlaneGeometry(ancho, alto, 40, 8); const p = geo.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(p.getX(k) * 18) * 0.06); geo.computeVertexNormals(); return geo; };
  const mCort = new THREE.MeshStandardMaterial({ color: "#c98f52", roughness: 0.95, side: THREE.DoubleSide });
  for (const x of [-4.6, -1.6]) { const c = sombra(new THREE.Mesh(pliegues(0.9, 4.6), mCort)); c.position.set(x, 3.0, -2.95); g.add(c); }
  const barra = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.8, 10), mat("#5a3a22", 0.4))); barra.rotation.z = Math.PI / 2; barra.position.set(-3.1, 5.3, -2.92); g.add(barra);
  // Sillón orejero
  const terc = new THREE.MeshStandardMaterial({ color: "#6b7f5a", roughness: 0.96, bumpMap: texPapel().tex, bumpScale: 0.4 });
  const sillon = new THREE.Group(); sillon.position.set(-2.9, 0, -1.7); sillon.rotation.y = 0.55; g.add(sillon);
  const sA = caja(1.5, 0.45, 1.3, terc, 0.14); sA.position.y = 0.65; sillon.add(sA);
  const sR = caja(1.5, 1.7, 0.35, terc, 0.16); sR.position.set(0, 1.45, -0.55); sillon.add(sR);
  for (const sx of [-1, 1]) { const b = caja(0.28, 0.75, 1.3, terc, 0.12); b.position.set(0.7 * sx, 0.95, 0); sillon.add(b); const o = caja(0.22, 0.75, 0.5, terc, 0.1); o.position.set(0.65 * sx, 1.9, -0.4); sillon.add(o); const pt = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.42, 10), mat("#4a2e1a", 0.4))); pt.position.set(0.6 * sx, 0.21, 0.5); sillon.add(pt); const pt2 = pt.clone(); pt2.position.z = -0.5; sillon.add(pt2); }
  const manta = caja(0.9, 0.06, 1.2, new THREE.MeshStandardMaterial({ color: "#d9c4a0", roughness: 1, bumpMap: texPapel().tex, bumpScale: 1 }), 0.03); manta.position.set(0.3, 0.9, 0.1); manta.rotation.z = -0.25; sillon.add(manta);
  // Sofá
  const tela = new THREE.MeshStandardMaterial({ color: "#8c5a4a", roughness: 0.95 });
  const sofa = new THREE.Group(); sofa.position.set(0.2, 0, -2.45); g.add(sofa);
  for (const sx of [-0.78, 0.78]) { const a = caja(1.5, 0.42, 1.15, tela, 0.14); a.position.set(sx, 0.64, 0.05); sofa.add(a); const rp = caja(1.5, 0.95, 0.32, tela, 0.15); rp.position.set(sx, 1.25, -0.42); rp.rotation.x = -0.08; sofa.add(rp); }
  const base = caja(3.2, 0.36, 1.2, tela, 0.06); base.position.y = 0.3; sofa.add(base);
  for (const sx of [-1, 1]) { const b = caja(0.32, 0.78, 1.2, tela, 0.14); b.position.set(1.72 * sx, 0.72, 0); sofa.add(b); }
  for (const [x, col, rz] of [[-1.15, "#e6b35c", 0.18], [1.2, "#6f8fa8", -0.15], [0.05, "#efe3cf", 0.05]]) { const c = caja(0.62, 0.55, 0.2, mat(col, 0.95), 0.12); c.position.set(x, 1.2, -0.18); c.rotation.set(-0.2, 0, rz); sofa.add(c); }
  // Aparador con fotos y reloj encima
  const mMueble = new THREE.MeshStandardMaterial({ map: texMadera(512, 512, 5, "#7a4b2a").tex, roughness: 0.38 });
  const apa = caja(2.4, 1.05, 0.55, mMueble, 0.03); apa.position.set(4.4, 0.62, -2.88); g.add(apa);
  for (let k = 0; k < 3; k++) { const cj = caja(0.72, 0.36, 0.04, mMueble, 0.02); cj.position.set(3.6 + k * 0.8, 0.8, -2.59); g.add(cj); const ti = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), mat("#d8b46a", 0.25, { metalness: 0.8 }))); ti.position.set(3.6 + k * 0.8, 0.8, -2.55); g.add(ti); }
  for (const [x, sem, rot] of [[3.6, 1, 0.2], [4.35, 2, -0.05], [5.0, 3, -0.25]]) { const marco = caja(0.36, 0.44, 0.04, mat("#d8b46a", 0.3, { metalness: 0.6 }), 0.01); marco.position.set(x, 1.38, -2.85); marco.rotation.set(-0.12, rot, 0); g.add(marco); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.29, 0.36), new THREE.MeshStandardMaterial({ map: texFoto(sem).tex, roughness: 0.4 })); f.position.set(0, 0, 0.022); marco.add(f); }
  const reloj = new THREE.Group(); reloj.position.set(-0.9, 3.6, -3.12); g.add(reloj);
  const esfR = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 40), mat("#5a3a22", 0.4))); esfR.rotation.x = Math.PI / 2; reloj.add(esfR);
  const caraR = lienzo(256, 256, (ctx, w) => { ctx.fillStyle = "#fbf5e6"; ctx.beginPath(); ctx.arc(128, 128, 126, 0, 7); ctx.fill(); ctx.fillStyle = "#3a2a1a"; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ctx.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 4, 8, 8); } ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.strokeStyle = "#3a2a1a"; ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(128 + 55, 128 - 20); ctx.moveTo(128, 128); ctx.lineTo(128 - 10, 128 - 85); ctx.stroke(); });
  const disco = new THREE.Mesh(new THREE.CircleGeometry(0.36, 40), new THREE.MeshStandardMaterial({ map: caraR.tex, roughness: 0.5 })); disco.position.z = 0.045; reloj.add(disco);
  // Estantería con libros
  const est = new THREE.Group(); est.position.set(-5.2, 0, -2.75); g.add(est);
  const lado = (x) => { const l = caja(0.08, 3.6, 0.5, mMueble, 0.01); l.position.set(x, 1.8, 0); est.add(l); }; lado(-0.75); lado(0.75);
  for (let k = 0; k < 5; k++) { const bal = caja(1.5, 0.06, 0.5, mMueble, 0.01); bal.position.set(0, 0.1 + k * 0.85, 0); est.add(bal); if (k === 4) continue; let x = -0.68; while (x < 0.6) { const an = 0.06 + r() * 0.06, al = 0.45 + r() * 0.25; const lib = caja(an, al, 0.36, mat(["#8e3b35", "#2e4a6b", "#d9a441", "#4f6f4a", "#e8dcc4", "#6b3f5a"][(r() * 6) | 0], 0.7), 0.01); lib.position.set(x + an / 2, 0.13 + k * 0.85 + al / 2, 0.02); if (r() < 0.12) lib.rotation.z = 0.2; est.add(lib); x += an + 0.01; } }
  // Lámpara de pie con luz cálida
  const lamp = new THREE.Group(); lamp.position.set(2.45, 0, -2.5); g.add(lamp);
  const lb = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.06, 24), mat("#3a2a1a", 0.35, { metalness: 0.6 }))); lb.position.y = 0.03; lamp.add(lb);
  const lp = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.0, 10), mat("#3a2a1a", 0.35, { metalness: 0.6 }))); lp.position.y = 1.5; lamp.add(lp);
  const tulipa = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, 0.6, 32, 1, true), new THREE.MeshStandardMaterial({ color: "#f6e3c0", emissive: "#ffcf8a", emissiveIntensity: 1.1, side: THREE.DoubleSide, roughness: 0.9 })); tulipa.position.y = 3.05; lamp.add(tulipa);
  const bombilla = new THREE.PointLight("#ffbf73", 9, 9, 1.6); bombilla.position.y = 2.95; lamp.add(bombilla);
  // Plantas
  const p1 = planta(r); p1.position.set(-1.95, 0, -2.75); g.add(p1);
  const p2 = planta(r); p2.position.set(4.9, 1.15, -2.85); p2.scale.setScalar(0.45); g.add(p2);
  // Alfombra con flecos
  const alf = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.4), new THREE.MeshStandardMaterial({ map: texAlfombra().tex, roughness: 1 })); alf.rotation.x = -Math.PI / 2; alf.position.set(0.2, 0.012, 0.6); alf.receiveShadow = true; g.add(alf);
  for (const sz of [-1, 1]) for (let k = 0; k < 40; k++) { const fl = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.005, 0.16), mat("#e8cf9f", 1)); fl.position.set(-3.0 + k * 0.16 + 0.2, 0.013, 0.6 + sz * 2.28); g.add(fl); }
  // Cuadro de paisaje
  const cuadro = lienzo(512, 384, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fc9ea"); gr.addColorStop(1, "#f6d9a8"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#6aa36a"; ctx.beginPath(); ctx.moveTo(0, h); ctx.quadraticCurveTo(w * 0.3, h * 0.45, w * 0.6, h * 0.7); ctx.quadraticCurveTo(w * 0.8, h * 0.55, w, h * 0.65); ctx.lineTo(w, h); ctx.fill(); ctx.fillStyle = "#ffd36b"; ctx.beginPath(); ctx.arc(w * 0.75, h * 0.3, 40, 0, 7); ctx.fill(); });
  const marcoC = caja(1.7, 1.3, 0.08, mat("#d8b46a", 0.3, { metalness: 0.5 }), 0.03); marcoC.position.set(1.0, 3.5, -3.12); g.add(marcoC);
  const lam = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 1.05), new THREE.MeshStandardMaterial({ map: cuadro.tex, roughness: 0.9 })); lam.position.set(1.0, 3.5, -3.07); g.add(lam);
  // Luz de día que entra por la ventana
  const dia = new THREE.SpotLight("#dfeeff", 30, 18, 0.55, 0.6, 1.2); dia.position.set(-3.1, 4.6, -1.0); dia.target.position.set(0.5, 0, 1.5); dia.castShadow = false; g.add(dia, dia.target);
  return g;
}

// ---------- Oficina ----------
export function oficina() {
  // Oficina de atención al público (25/11): suelo de baldosa con veta, zócalo de madera, ventana con persianas y luz,
  // mesa de madera con ordenador, sillas, archivadores, fluorescentes, reloj y planta. La mesa conserva su sitio
  // (x 0.9, z −1.2, tablero a 1.36 m) porque la carpeta y el sello de los reels se colocan encima.
  const g = new THREE.Group(), r = azar(21);
  const baldosa = lienzo(1024, 1024, (ctx, w, h) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
      const tono = 0.93 + r() * 0.1, c = new THREE.Color("#d9d4c9").multiplyScalar(tono);
      ctx.fillStyle = `#${c.getHexString()}`; ctx.fillRect(x * 256, y * 256, 256, 256);
      for (let k = 0; k < 6; k++) { ctx.strokeStyle = `rgba(120,110,95,${0.06 + r() * 0.08})`; ctx.lineWidth = 1 + r() * 2; ctx.beginPath(); const sx = x * 256 + r() * 256, sy = y * 256 + r() * 256; ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx + 60, sy + r() * 80 - 40, sx + 120, sy + r() * 80 - 40, sx + 200, sy + r() * 60 - 30); ctx.stroke(); }
    }
    ctx.strokeStyle = "rgba(90,80,70,0.35)"; ctx.lineWidth = 3; for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 256, 0); ctx.lineTo(i * 256, h); ctx.moveTo(0, i * 256); ctx.lineTo(w, i * 256); ctx.stroke(); }
  });
  baldosa.tex.wrapS = baldosa.tex.wrapT = THREE.RepeatWrapping; baldosa.tex.repeat.set(5, 5);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: baldosa.tex, roughness: 0.28, metalness: 0.02 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  const mPared = mat("#e9eef2", 0.92);
  const pared = sombra(new THREE.Mesh(new THREE.PlaneGeometry(24, 10), mPared)); pared.position.set(0, 5, -3.2); g.add(pared);
  const lat = sombra(new THREE.Mesh(new THREE.PlaneGeometry(12, 10), mPared)); lat.rotation.y = Math.PI / 2; lat.position.set(-6.5, 5, 2.8); g.add(lat);
  const mMadera = new THREE.MeshStandardMaterial({ map: texMadera(512, 512, 5, "#a77b52").tex, roughness: 0.4 });
  const zoc = caja(24, 1.0, 0.06, mMadera, 0); zoc.position.set(0, 0.5, -3.16); g.add(zoc);
  const mold = caja(24, 0.06, 0.1, mat("#ffffff", 0.5), 0.02); mold.position.set(0, 1.02, -3.13); g.add(mold);
  // Ventana con persianas y luz de día
  const cielo = lienzo(256, 320, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fc6ea"); gr.addColorStop(1, "#e4f0f8"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#b9c4cc"; ctx.fillRect(20, 190, 70, 130); ctx.fillRect(110, 160, 60, 160); ctx.fillRect(185, 210, 60, 110); });
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.4), new THREE.MeshBasicMaterial({ map: cielo.tex })); vid.position.set(-3.4, 3.3, -3.14); g.add(vid);
  for (const [w, h, x, y] of [[2.25, 0.12, -3.4, 4.56], [2.25, 0.12, -3.4, 2.04], [0.12, 2.6, -4.47, 3.3], [0.12, 2.6, -2.33, 3.3]]) { const b = caja(w, h, 0.12, mat("#f4f6f8", 0.4), 0.02); b.position.set(x, y, -3.08); g.add(b); }
  for (let k = 0; k < 14; k++) { const l = caja(2.0, 0.035, 0.07, mat("#eef1f4", 0.5), 0.01); l.position.set(-3.4, 4.45 - k * 0.1, -3.02); l.rotation.x = -0.6; g.add(l); }
  // Cartel y pantalla de turnos
  const cartel = lienzo(1024, 256, (ctx, w, h) => { ctx.fillStyle = "#1f3a5f"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = `800 96px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("Atención al público", w / 2, h / 2 + 4); });
  const cart = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.55), new THREE.MeshStandardMaterial({ map: cartel.tex, transparent: true, roughness: 0.6 })); cart.position.set(1.9, 3.3, -3.1); // oculto: tapaba los titulares de arriba
  // g.add(cart);
  const turno = lienzo(512, 256, (ctx, w, h) => { ctx.fillStyle = "#0c1424"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.fillStyle = "#6fd3a0"; ctx.font = `800 120px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("A-27", w / 2, h / 2 + 6); });
  const tur = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), new THREE.MeshStandardMaterial({ map: turno.tex, emissive: "#ffffff", emissiveMap: turno.tex, emissiveIntensity: 0.6, transparent: true })); tur.position.set(3.0, 3.7, -3.1); g.add(tur);
  // Reloj
  const reloj = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.07, 40), mat("#2b3440", 0.4))); reloj.rotation.x = Math.PI / 2; reloj.position.set(-1.0, 3.9, -3.12); g.add(reloj);
  const caraR = lienzo(256, 256, (ctx) => { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(128, 128, 126, 0, 7); ctx.fill(); ctx.fillStyle = "#2b3440"; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ctx.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 4, 8, 8); } ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.strokeStyle = "#2b3440"; ctx.beginPath(); ctx.moveTo(128, 128); ctx.lineTo(178, 108); ctx.moveTo(128, 128); ctx.lineTo(118, 45); ctx.stroke(); });
  const disco = new THREE.Mesh(new THREE.CircleGeometry(0.31, 40), new THREE.MeshStandardMaterial({ map: caraR.tex, roughness: 0.5 })); disco.position.set(-1.0, 3.9, -3.08); g.add(disco);
  // Mesa de madera (mismo sitio que antes) con faldón, ordenador, teclado, papeles y lámpara
  const mesa = caja(3.6, 0.12, 1.5, mMadera, 0.03); mesa.position.set(0.9, 1.3, -1.2); g.add(mesa);
  const frente = caja(3.6, 1.2, 0.08, mat("#2f5d8a", 0.65), 0.02); frente.position.set(0.9, 0.66, -0.47); g.add(frente);
  for (const x of [-0.8, 2.6]) { const p = caja(0.1, 1.25, 1.4, mMadera, 0.02); p.position.set(x, 0.62, -1.2); g.add(p); }
  const monitor = caja(1.2, 0.75, 0.06, mat("#1c2433", 0.35), 0.04); monitor.position.set(2.0, 2.0, -1.6); monitor.rotation.y = -0.35; g.add(monitor);
  const ui = lienzo(512, 300, (ctx, w, h) => { ctx.fillStyle = "#eef4fb"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#1f3a5f"; ctx.fillRect(0, 0, w, 40); ctx.fillStyle = "#cfdcea"; for (let k = 0; k < 6; k++) ctx.fillRect(30, 70 + k * 36, 300 + (k % 3) * 40, 16); ctx.fillStyle = "#6fd3a0"; ctx.fillRect(360, 230, 120, 40); });
  const pant = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.65), new THREE.MeshStandardMaterial({ map: ui.tex, emissive: "#ffffff", emissiveMap: ui.tex, emissiveIntensity: 0.55 })); pant.position.set(1.99, 2.0, -1.56); pant.rotation.y = -0.35; g.add(pant);
  const pieM = caja(0.08, 0.35, 0.08, mat("#1c2433", 0.4), 0); pieM.position.set(2.02, 1.53, -1.65); g.add(pieM);
  const teclado = caja(0.8, 0.03, 0.26, mat("#2b3440", 0.5), 0.01); teclado.position.set(1.7, 1.38, -1.05); teclado.rotation.y = -0.3; g.add(teclado);
  for (let i = 0; i < 5; i++) { const h = caja(0.8, 0.02, 0.6, mat(i % 2 ? "#ffffff" : "#f3efe6", 0.9), 0); h.position.set(-0.2, 1.37 + i * 0.022, -1.5); h.rotation.y = 0.05 * (i - 2); g.add(h); }
  const taza = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.15, 20), mat("#c24b43", 0.4))); taza.position.set(2.4, 1.44, -0.75); g.add(taza);
  // Silla del funcionario y dos sillas de espera
  const silla = (x, z, giro, color) => { const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = giro; g.add(s); const as = caja(0.75, 0.1, 0.7, mat(color, 0.8), 0.04); as.position.y = 0.8; s.add(as); const rp = caja(0.75, 0.75, 0.08, mat(color, 0.8), 0.04); rp.position.set(0, 1.2, -0.32); s.add(rp); for (const [px, pz] of [[-0.3, -0.28], [0.3, -0.28], [-0.3, 0.28], [0.3, 0.28]]) { const pt = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.78, 8), mat("#9aa3ad", 0.3, { metalness: 0.7 }))); pt.position.set(px, 0.39, pz); s.add(pt); } };
  silla(1.4, -2.3, 0, "#2b3440");
  silla(4.3, -1.8, -0.5, "#3f6c99"); silla(5.2, -1.4, -0.5, "#3f6c99");
  // Archivadores con carpetas de colores
  const arch = caja(1.6, 2.6, 0.6, mat("#b8c2cd", 0.45), 0.03); arch.position.set(-3.3, 1.3, -2.85); g.add(arch);
  for (let f = 0; f < 3; f++) { let x = -4.0; while (x < -2.65) { const an = 0.08 + r() * 0.05; const c = caja(an, 0.62, 0.42, mat(["#c24b43", "#3f6c99", "#e0b04a", "#4f8a46", "#efe7d8"][(r() * 5) | 0], 0.6), 0.01); c.position.set(x + an / 2, 0.45 + f * 0.82, -2.6); g.add(c); x += an + 0.015; } }
  // Fluorescentes del techo y luz fría de oficina
  for (const x of [-2, 1, 4]) { const t = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 0.4), new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: "#eef6ff", emissiveIntensity: 1.2 })); t.position.set(x, 6.8, -0.8); g.add(t); }
  const techo = new THREE.PointLight("#eef4ff", 6, 12, 1.5); techo.position.set(1, 6.2, 0); g.add(techo);
  const dia = new THREE.SpotLight("#e3f0ff", 24, 16, 0.6, 0.6, 1.2); dia.position.set(-3.4, 4.3, -1.2); dia.target.position.set(0.5, 0, 1.0); g.add(dia, dia.target);
  // Planta
  const p1 = planta(r); p1.position.set(4.9, 0, -2.6); g.add(p1);
  return g;
}

// ---------- Atrezo ----------
export function movil() {
  const g = new THREE.Group();
  const cuerpo = caja(0.34, 0.66, 0.05, mat("#1d2330", 0.35), 0.05); g.add(cuerpo);
  const p = lienzo(340, 660, () => {});
  const pantalla = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.6), new THREE.MeshStandardMaterial({ map: p.tex, emissive: "#ffffff", emissiveMap: p.tex, emissiveIntensity: 0.85, roughness: 0.3 }));
  pantalla.position.z = 0.027; g.add(pantalla);
  let estado = null;
  // estados: "inicio" o "ingreso" (notificación del banco), con avance 0..1 para la animación
  g.userData.pantalla = (nuevo, k = 1) => {
    const clave = `${nuevo}-${Math.round(k * 20)}`;
    if (clave === estado) return; estado = clave;
    p.redibujar = p.redibujar || (() => {});
    const ctx = p.ctx, w = 340, h = 660;
    const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#2b4c7e"); gr.addColorStop(1, "#13213b");
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = `700 64px ${FUENTE}`; ctx.fillText("09:41", w / 2, 120);
    ctx.font = `600 22px ${FUENTE}`; ctx.fillStyle = "rgba(255,255,255,0.8)"; ctx.fillText("lunes, 23 de noviembre", w / 2, 156);
    if (nuevo === "ingreso") {
      const y = 200 + (1 - k) * -60;
      ctx.globalAlpha = Math.min(1, k * 1.5);
      ctx.fillStyle = "rgba(255,255,255,0.95)"; redondeado(ctx, 16, y, w - 32, 170, 26); ctx.fill();
      ctx.fillStyle = "#6fd3a0"; redondeado(ctx, 34, y + 22, 52, 52, 14); ctx.fill();
      ctx.fillStyle = "#0b1220"; ctx.font = `900 34px ${FUENTE}`; ctx.fillText("€", 60, y + 60);
      ctx.textAlign = "left"; ctx.fillStyle = "#13213b"; ctx.font = `800 24px ${FUENTE}`; ctx.fillText("Tu banco", 100, y + 44);
      ctx.fillStyle = "#4a5568"; ctx.font = `600 18px ${FUENTE}`; ctx.fillText("ahora", 100, y + 68);
      ctx.fillStyle = "#13213b"; ctx.font = `800 25px ${FUENTE}`; ctx.fillText("Ingreso recibido:", 34, y + 112);
      ctx.fillStyle = "#1f7a52"; ctx.fillText("pensión + paga extra", 34, y + 146);
      ctx.globalAlpha = 1; ctx.textAlign = "center";
    }
    p.tex.needsUpdate = true;
  };
  g.userData.pantalla("inicio");
  return g;
}

export function calendarioPared(de = ["NOVIEMBRE", "23", "#c24b43"], a = ["DICIEMBRE", "1", "#1f9d6b"], pie = "2026") {
  const g = new THREE.Group();
  // pie: texto de abajo de cada hoja (un texto, o [de, a]); "" para quitarlo
  const hoja = (mes, dia, color, pieH = "2026") => lienzo(512, 600, (ctx, w, h) => {
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = color; ctx.fillRect(0, 0, w, 150);
    ctx.fillStyle = "#fff"; let fm = 70; ctx.font = `800 ${fm}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; while (ctx.measureText(mes).width > w - 40 && fm > 30) { fm -= 4; ctx.font = `800 ${fm}px ${FUENTE}`; } ctx.fillText(mes, w / 2, 82);
    ctx.fillStyle = "#13213b"; let fs = 330; ctx.font = `900 ${fs}px ${FUENTE}`; while (ctx.measureText(dia).width > w - 50 && fs > 80) { fs -= 10; ctx.font = `900 ${fs}px ${FUENTE}`; } ctx.fillText(dia, w / 2, 370);
    ctx.fillStyle = "#7d8aa0"; ctx.font = `700 40px ${FUENTE}`; ctx.fillText(pieH, w / 2, 548);
  });
  const [pd, pa] = Array.isArray(pie) ? pie : [pie, pie];
  const atras = hoja(a[0], a[1], a[2], pa), frente = hoja(de[0], de[1], de[2], pd);
  const tabla = caja(1.25, 1.55, 0.06, mat("#8a5a3a", 0.5), 0.03); g.add(tabla);
  const fondo = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshStandardMaterial({ map: atras.tex, roughness: 0.9 })); fondo.position.set(0, -0.05, 0.035); g.add(fondo);
  const bisagra = new THREE.Group(); bisagra.position.set(0, 0.6, 0.045); g.add(bisagra);
  const pag = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshStandardMaterial({ map: frente.tex, roughness: 0.9 })); pag.position.y = -0.65; bisagra.add(pag);
  const dorso = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.3), mat("#f1ece4", 0.9)); dorso.rotation.y = Math.PI; dorso.position.y = -0.65; bisagra.add(dorso);
  for (const x of [-0.35, 0.35]) { const a = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 8, 16), mat("#9aa3ad", 0.3, { metalness: 0.8 }))); a.position.set(x, 0.66, 0.05); g.add(a); }
  g.userData.pasar = (k) => { bisagra.rotation.x = -Math.PI * 0.98 * k; pag.visible = dorso.visible = k < 0.98; };
  return g;
}

export function bocadillo(texto, color = "#13213b") {
  const g = new THREE.Group();
  const l = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = color; ctx.font = `900 190px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(texto, w / 2, h / 2 + 10); });
  const globo = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 24), mat("#ffffff", 0.4))); globo.scale.set(1, 1, 0.6); g.add(globo);
  const sig = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: l.tex, transparent: true })); sig.position.z = 0.26; g.add(sig);
  for (const [r, x, y] of [[0.1, -0.32, -0.45], [0.06, -0.45, -0.65]]) { const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), mat("#ffffff", 0.4))); b.position.set(x, y, 0); g.add(b); }
  return g;
}

export function lluviaMonedas(n = 40, semilla = 3) {
  const g = new THREE.Group();
  let a = semilla; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  const geo = new THREE.CylinderGeometry(0.18, 0.18, 0.04, 32), m = new THREE.MeshStandardMaterial({ color: "#f2b93b", metalness: 0.85, roughness: 0.25 });
  const monedas = [];
  for (let i = 0; i < n; i++) {
    const mo = sombra(new THREE.Mesh(geo, m)); g.add(mo);
    monedas.push({ mo, x: (rnd() - 0.5) * 7, z: (rnd() - 0.5) * 2.5 + 0.3, y0: 6 + rnd() * 3, ret: rnd() * 1.2, gx: rnd() * 6, gz: rnd() * 6, suelo: 0.02 + rnd() * 0.05 });
  }
  g.userData.actualizar = (dt) => {
    for (const c of monedas) {
      const tt = dt - c.ret;
      if (tt < 0) { c.mo.visible = false; continue; }
      c.mo.visible = true;
      let y = c.y0 - 4.9 * tt * tt * 1.4, rot = tt;
      if (y < c.suelo) { const tc = Math.sqrt((c.y0 - c.suelo) / 6.86), td = tt - tc; y = c.suelo + Math.max(0, 1.2 * td - 4.9 * td * td * 1.4) * 0.5; rot = tc; }
      c.mo.position.set(c.x, y, c.z);
      c.mo.rotation.set(c.gx * rot * 2 + (y <= c.suelo + 0.01 ? Math.PI / 2 - c.gx * rot * 2 : 0), 0, c.gz * rot * 2);
      if (y <= c.suelo + 0.01) c.mo.rotation.set(0, c.gx, 0);
    }
  };
  return g;
}

export function carpeta(etiqueta = "Expediente", marcaTexto = "✓ EN CURSO", marcaColor = "#1f9d6b") {
  const g = new THREE.Group();
  const l = lienzo(512, 360, (ctx, w, h) => {
    ctx.fillStyle = "#f2c66d"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff"; redondeado(ctx, 60, 60, w - 120, 110, 16); ctx.fill();
    ctx.fillStyle = "#13213b"; ctx.font = `800 ${etiqueta.length > 14 ? 40 : 54}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(etiqueta, w / 2, 117);
  });
  const tapa = sombra(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.06, 0.78), [mat("#e2b259"), mat("#e2b259"), new THREE.MeshStandardMaterial({ map: l.tex, roughness: 0.8 }), mat("#e2b259"), mat("#e2b259"), mat("#e2b259")]));
  g.add(tapa);
  // Marca del sello (aparece al sellar)
  const marca = lienzo(512, 256, (ctx, w, h) => {
    ctx.strokeStyle = marcaColor; ctx.lineWidth = 16; redondeado(ctx, 20, 20, w - 40, h - 40, 30); ctx.stroke();
    ctx.fillStyle = marcaColor; ctx.font = `900 ${marcaTexto.length > 11 ? 70 : 84}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(marcaTexto, w / 2, h / 2 + 6);
  });
  const sello = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), new THREE.MeshBasicMaterial({ map: marca.tex, transparent: true }));
  sello.rotation.x = -Math.PI / 2; sello.rotation.z = 0.12; sello.position.set(0, 0.035, 0.12); sello.visible = false; g.add(sello);
  g.userData.sellar = (v) => { sello.visible = v; };
  return g;
}

export function sello() {
  const g = new THREE.Group();
  const base = caja(0.7, 0.16, 0.42, mat("#2f3540", 0.5), 0.03); g.add(base);
  const goma = caja(0.66, 0.05, 0.38, mat("#1f9d6b", 0.6), 0.01); goma.position.y = -0.1; g.add(goma);
  const mango = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.5, 20), mat("#8a5a3a", 0.5))); mango.position.y = 0.33; g.add(mango);
  const pomo = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), mat("#c24b43", 0.4))); pomo.position.y = 0.66; g.add(pomo);
  return g;
}

// =====================================================================================================
// 19-12-2026 · Decorados y atrezo nuevos (cada reel en sitios distintos): cuartel, plató y parque;
// muro de años, arco de meta, confeti, señal de aviso, foto enmarcada y caja de despido.
// =====================================================================================================
function texRuido(base, w = 512, h = 512, n = 14000, semilla = 7, motas = ["0,0,0", "255,255,255"], alfa = 0.07) {
  const r = azar(semilla);
  return lienzo(w, h, (ctx) => { ctx.fillStyle = base; ctx.fillRect(0, 0, w, h); for (let k = 0; k < n; k++) { ctx.fillStyle = `rgba(${motas[(r() * motas.length) | 0]},${alfa * (0.4 + r())})`; const s = 1 + r() * 3; ctx.fillRect(r() * w, r() * h, s, s); } });
}
// Telón de cielo lejano con montañas o edificios (para los exteriores)
function cieloLejano(tipo = "montes") {
  const l = lienzo(2048, 1024, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#7fb3e0"); g.addColorStop(0.55, "#cfe5f5"); g.addColorStop(1, "#eef5fa"); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    for (const [x, y, s] of [[260, 220, 70], [330, 200, 90], [410, 230, 60], [1300, 170, 80], [1390, 150, 100], [1480, 185, 70], [1800, 260, 55], [1860, 245, 70]]) { ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
    if (tipo === "montes") {
      ctx.fillStyle = "#a9bfd3"; ctx.beginPath(); ctx.moveTo(0, 760); for (let x = 0; x <= w; x += 128) ctx.lineTo(x, 640 - 120 * Math.sin(x * 0.0031) - 70 * Math.sin(x * 0.011)); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
      ctx.fillStyle = "#8fae95"; ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= w; x += 96) ctx.lineTo(x, 760 - 60 * Math.sin(x * 0.005 + 1) - 30 * Math.sin(x * 0.017)); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();
    } else {
      const r = azar(21);
      for (let x = 0; x < w; ) { const an = 120 + r() * 180, al = 220 + r() * 330; ctx.fillStyle = ["#c9d3df", "#b9c6d4", "#d6dde6"][(r() * 3) | 0]; ctx.fillRect(x, h - 120 - al, an, al + 120); ctx.fillStyle = "rgba(255,255,255,0.55)"; for (let yy = h - 100 - al; yy < h - 140; yy += 46) for (let xx = x + 16; xx < x + an - 24; xx += 36) ctx.fillRect(xx, yy, 18, 24); x += an + 10 + r() * 30; }
      ctx.fillStyle = "#7fa572"; for (let x = 0; x < w; x += 70) { ctx.beginPath(); ctx.arc(x, h - 90 - 20 * Math.sin(x), 70, 0, 7); ctx.fill(); }
    }
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(64, 32), new THREE.MeshBasicMaterial({ map: l.tex, fog: false })); m.position.set(0, 9, -22); return m;
}
const cilindro = (rt, rb, h, m, seg = 20) => sombra(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m));

// ---------- Cuartel: patio de armas con muro encalado, puerta, garita, mástil con banderín y barracón ----------
export function cuartel() {
  const g = new THREE.Group(), r = azar(9);
  const tierra = texRuido("#d9c29a", 1024, 1024, 26000, 4, ["110,80,40", "255,245,220"], 0.09); tierra.tex.wrapS = tierra.tex.wrapT = THREE.RepeatWrapping; tierra.tex.repeat.set(5, 5);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: tierra.tex, roughness: 0.95 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  // Líneas blancas de formación en el suelo
  for (const z of [0.9, 2.2]) { const l = new THREE.Mesh(new THREE.PlaneGeometry(9, 0.07), mat("#f7f1e4", 0.9)); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.01, z); g.add(l); }
  // Barracón al fondo: bloque crema con ventanas de contraventanas verdes y tejado
  const barr = caja(16, 4.6, 2, mat("#efe3c8", 0.9), 0.02); barr.position.set(0, 2.3, -8.5); g.add(barr);
  const tej = caja(16.6, 0.35, 2.6, mat("#b5583a", 0.8), 0.02); tej.position.set(0, 4.75, -8.4); g.add(tej);
  for (let i = 0; i < 9; i++) for (const y of [1.4, 3.3]) { const x = -7 + i * 1.75; const v = caja(0.7, 0.95, 0.05, mat("#33465c", 0.3), 0.01); v.position.set(x, y, -7.47); g.add(v); for (const s of [-1, 1]) { const c = caja(0.35, 0.95, 0.04, mat("#3f6b4a", 0.7), 0.01); c.position.set(x + s * 0.55, y, -7.45); g.add(c); } }
  // Muro encalado con zócalo ocre y albardilla, y una puerta con arco
  const mMuro = new THREE.MeshStandardMaterial({ map: texRuido("#f6f1e6", 512, 512, 9000, 8, ["120,110,90"], 0.05).tex, roughness: 0.95 });
  for (const [x, w] of [[-6.1, 7.8], [6.1, 7.8]]) {
    const m = caja(w, 3.0, 0.45, mMuro, 0.02); m.position.set(x, 1.5, -4); g.add(m);
    const z = caja(w + 0.02, 0.7, 0.47, mat("#c9a05a", 0.9), 0.01); z.position.set(x, 0.35, -4); g.add(z);
    const al = caja(w + 0.1, 0.16, 0.6, mat("#b9b2a4", 0.8), 0.02); al.position.set(x, 3.06, -4); g.add(al);
  }
  for (const s of [-1, 1]) { const pil = caja(0.75, 4.2, 0.75, mMuro, 0.03); pil.position.set(s * 2.25, 2.1, -4); g.add(pil); const bola = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 14), mat("#b9b2a4", 0.6))); bola.position.set(s * 2.25, 4.5, -4); g.add(bola); }
  const dintel = caja(5.25, 0.8, 0.6, mMuro, 0.03); dintel.position.set(0, 4.0, -4); g.add(dintel);
  const cartel = lienzo(1024, 160, (ctx, w, h) => { ctx.fillStyle = "#14213d"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#ffc94a"; ctx.lineWidth = 8; ctx.strokeRect(10, 10, w - 20, h - 20); ctx.fillStyle = "#ffffff"; ctx.font = `900 92px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("CUARTEL", w / 2, h / 2 + 4); });
  const cart = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.56), new THREE.MeshStandardMaterial({ map: cartel.tex, roughness: 0.6 })); cart.position.set(0, 4.0, -3.69); g.add(cart);
  // Garita a rayas con tejadillo
  const garita = new THREE.Group(); garita.position.set(3.6, 0, -2.6); garita.rotation.y = -0.35; g.add(garita);
  const rayas = lienzo(256, 512, (ctx, w, h) => { for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : "#1f5fa8"; ctx.fillRect(0, (i * h) / 8, w, h / 8); } });
  const mRay = new THREE.MeshStandardMaterial({ map: rayas.tex, roughness: 0.7 });
  const gc = caja(1.2, 2.5, 1.2, mRay, 0.04); gc.position.y = 1.25; garita.add(gc);
  const hueco = caja(0.8, 1.8, 0.05, mat("#2a2f38", 0.9), 0.02); hueco.position.set(0, 1.15, 0.6); garita.add(hueco);
  const techoG = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.7, 4), mat("#14213d", 0.6))); techoG.position.y = 2.85; techoG.rotation.y = Math.PI / 4; garita.add(techoG);
  // Sacos terreros
  for (let f = 0; f < 3; f++) for (let i = 0; i < 4 - f; i++) { const s = esferaS(0.32, mat("#c8b48a", 0.95)); s.scale.set(1.25, 0.55, 0.8); s.position.set(-4.6 + i * 0.72 + f * 0.36, 0.17 + f * 0.33, -2.2 + r() * 0.06); g.add(s); }
  // Mástil con banderín que ondea
  const mastil = cilindro(0.05, 0.07, 7, mat("#f4f4f4", 0.3, { metalness: 0.4 })); mastil.position.set(-2.9, 3.5, -3.3); g.add(mastil);
  const pomo = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), mat("#d9b048", 0.3, { metalness: 0.8 }))); pomo.position.set(-2.9, 7.05, -3.3); g.add(pomo);
  // Banderín triangular (neutro: marino con ribete blanco y estrella dorada)
  const telaL = lienzo(512, 320, (ctx, w, h) => { ctx.clearRect(0, 0, w, h); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, h / 2); ctx.lineTo(0, h); ctx.closePath(); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(w - 40, h / 2); ctx.lineTo(0, h - 18); ctx.closePath(); ctx.fillStyle = "#14213d"; ctx.fill(); ctx.fillStyle = "#ffc94a"; ctx.beginPath(); for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? 26 : 62; ctx.lineTo(150 + Math.cos(an) * rr, h / 2 + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); });
  const geoB = new THREE.PlaneGeometry(1.8, 1.1, 24, 6); geoB.translate(0.9, 0, 0);
  const band = sombra(new THREE.Mesh(geoB, new THREE.MeshStandardMaterial({ map: telaL.tex, side: THREE.DoubleSide, roughness: 0.8, transparent: true, alphaTest: 0.5 }))); band.position.set(-2.85, 6.3, -3.3); g.add(band);
  const base0 = geoB.attributes.position.array.slice();
  g.userData.anim = (t) => { const p = geoB.attributes.position; for (let k = 0; k < p.count; k++) { const x = base0[k * 3]; p.setZ(k, Math.sin(x * 3.2 - t * 5) * 0.12 * x); p.setY(k, base0[k * 3 + 1] - 0.05 * x * x); } p.needsUpdate = true; geoB.computeVertexNormals(); };
  // Farolas de pared y un banco de madera
  const banco = bancoParque(); banco.position.set(-4.2, 0, -3.3); banco.scale.setScalar(0.9); g.add(banco);
  g.add(cieloLejano("montes"));
  const luz = new THREE.PointLight("#fff3dc", 4, 14, 1.4); luz.position.set(0, 5, 3); g.add(luz);
  return g;
}
const esferaS = (rad, m) => sombra(new THREE.Mesh(new THREE.SphereGeometry(rad, 20, 14), m));

// ---------- Plató: ciclorama de televisión con foco en el suelo y luces de fondo ----------
export function plato() {
  const g = new THREE.Group();
  const mFondo = new THREE.MeshStandardMaterial({ color: "#14213d", roughness: 0.85, side: THREE.BackSide });
  const cic = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 16, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8), mFondo); cic.position.set(0, 8, 2); cic.receiveShadow = true; g.add(cic);
  const mSuelo = new THREE.MeshStandardMaterial({ color: "#1a2a4d", roughness: 0.35, metalness: 0.1 });
  const suelo = new THREE.Mesh(new THREE.CircleGeometry(12, 64), mSuelo); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  // Círculo de foco en el suelo
  const fo = lienzo(512, 512, (ctx, w, h) => { const gr = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, "rgba(255,240,200,0.55)"); gr.addColorStop(0.6, "rgba(255,240,200,0.18)"); gr.addColorStop(1, "rgba(255,240,200,0)"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); });
  const foco = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), new THREE.MeshBasicMaterial({ map: fo.tex, transparent: true, depthWrite: false })); foco.rotation.x = -Math.PI / 2; foco.position.set(0, 0.015, 0.3); g.add(foco);
  // Anillo luminoso en el suelo y luces de fondo (bokeh)
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.03, 8, 96), new THREE.MeshBasicMaterial({ color: "#ffc94a" })); anillo.rotation.x = -Math.PI / 2; anillo.position.set(0, 0.02, 0.3); g.add(anillo);
  const r = azar(13), luces = [];
  for (let k = 0; k < 46; k++) { const a = Math.PI * (0.65 + r() * 0.7), rad = 7.5 + r() * 1.2; const b = new THREE.Mesh(new THREE.SphereGeometry(0.05 + r() * 0.09, 12, 8), new THREE.MeshBasicMaterial({ color: ["#ffc94a", "#6fb3ff", "#ffffff", "#6fd3a0"][k % 4] })); b.position.set(Math.cos(a) * rad, 1 + r() * 8, 2 + Math.sin(a) * rad); g.add(b); luces.push({ b, f: r() * 6 }); }
  const spot = new THREE.SpotLight("#fff1d6", 40, 20, 0.5, 0.5, 1.2); spot.position.set(0, 9, 4); spot.target.position.set(0, 0, 0); spot.castShadow = false; g.add(spot, spot.target);
  const azul = new THREE.PointLight("#6fa8ff", 6, 14, 1.4); azul.position.set(-4, 3, -3); g.add(azul);
  g.userData.tono = (fondo, suelo2, aro) => { mFondo.color.set(fondo); mSuelo.color.set(suelo2 || new THREE.Color(fondo).multiplyScalar(1.25)); if (aro) anillo.material.color.set(aro); };
  g.userData.anim = (t) => { for (const l of luces) l.b.scale.setScalar(0.7 + 0.3 * Math.sin(t * 1.5 + l.f)); };
  return g;
}

// ---------- Parque: césped, camino, árboles, setos, farola, banco y ciudad al fondo ----------
export function bancoParque() {
  const b = new THREE.Group(), madera = mat("#a8683c", 0.6), hierro = mat("#2b2f36", 0.4, { metalness: 0.6 });
  for (let i = 0; i < 3; i++) { const l = caja(2.6, 0.07, 0.17, madera, 0.02); l.position.set(0, 0.47, -0.2 + i * 0.2); b.add(l); }
  for (let i = 0; i < 3; i++) { const l = caja(2.6, 0.15, 0.06, madera, 0.02); l.position.set(0, 0.72 + i * 0.2, -0.36 - i * 0.03); l.rotation.x = -0.12; b.add(l); }
  for (const x of [-1.1, 1.1]) { const pa = caja(0.08, 0.47, 0.6, hierro, 0.02); pa.position.set(x, 0.235, -0.05); b.add(pa); const rp = caja(0.08, 0.75, 0.08, hierro, 0.02); rp.position.set(x, 0.85, -0.4); rp.rotation.x = -0.12; b.add(rp); const br = caja(0.08, 0.06, 0.55, hierro, 0.02); br.position.set(x, 0.66, 0); b.add(br); }
  return b;
}
function arbol(r, alto = 3.2) {
  const a = new THREE.Group();
  const tronco = cilindro(0.16, 0.24, alto, mat("#6b4a33", 0.9), 12); tronco.position.y = alto / 2; a.add(tronco);
  const verdes = ["#4f8a46", "#5f9c4f", "#3f7a3a"].map((c) => mat(c, 0.85));
  for (let k = 0; k < 6; k++) { const s = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.8 + r() * 0.5, 2), verdes[k % 3])); s.position.set((r() - 0.5) * 1.4, alto + 0.2 + r() * 1.1, (r() - 0.5) * 1.1); a.add(s); }
  return a;
}
export function parque() {
  const g = new THREE.Group(), r = azar(17);
  const cesped = texRuido("#86b86a", 1024, 1024, 30000, 6, ["40,80,20", "200,240,160"], 0.1); cesped.tex.wrapS = cesped.tex.wrapT = THREE.RepeatWrapping; cesped.tex.repeat.set(6, 6);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: cesped.tex, roughness: 0.95 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  const grava = texRuido("#e2d3b4", 512, 512, 12000, 5, ["120,100,70", "255,255,255"], 0.12); grava.tex.wrapS = grava.tex.wrapT = THREE.RepeatWrapping; grava.tex.repeat.set(6, 2);
  const camino = new THREE.Mesh(new THREE.PlaneGeometry(30, 3.2), new THREE.MeshStandardMaterial({ map: grava.tex, roughness: 0.95 })); camino.rotation.x = -Math.PI / 2; camino.position.set(0, 0.01, 0.6); camino.receiveShadow = true; g.add(camino);
  for (const z of [-1.0, 2.2]) { const bord = caja(30, 0.08, 0.12, mat("#cfc6b4", 0.8), 0.02); bord.position.set(0, 0.04, z); g.add(bord); }
  // Setos y flores
  for (let i = 0; i < 7; i++) { const s = caja(1.9, 0.75, 0.8, mat("#3f7a3a", 0.9), 0.3); s.position.set(-7 + i * 2.3, 0.37, -3.6); g.add(s); }
  const colores = ["#e05a6a", "#ffc94a", "#ffffff", "#c38be0"].map((c) => mat(c, 0.6));
  for (let k = 0; k < 70; k++) { const f = esferaS(0.07, colores[k % 4]); f.position.set(-6 + r() * 12, 0.08, -2.7 + r() * 0.9); g.add(f); }
  // Árboles al fondo
  for (const [x, z, al] of [[-5.2, -5.5, 3.4], [-1.8, -6.6, 3.8], [1.9, -6.0, 3.2], [5.4, -5.2, 3.6], [8, -7, 3.9], [-8.4, -6.8, 3.5]]) { const a = arbol(r, al); a.position.set(x, 0, z); g.add(a); }
  // Farola
  const hierro = mat("#2b2f36", 0.4, { metalness: 0.6 });
  const pie = cilindro(0.07, 0.11, 4, hierro, 14); pie.position.set(3.5, 2, -1.6); g.add(pie);
  const faro = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.5, 6), new THREE.MeshStandardMaterial({ color: "#fff4d8", emissive: "#ffe6a8", emissiveIntensity: 0.6 }))); faro.position.set(3.5, 4.2, -1.6); g.add(faro);
  const tapa = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.3, 6), hierro)); tapa.position.set(3.5, 4.6, -1.6); g.add(tapa);
  // Banco
  const banco = bancoParque(); banco.position.set(0, 0, -0.9); g.add(banco);
  // Papelera
  const pap = cilindro(0.25, 0.22, 0.75, mat("#3f6b4a", 0.6), 20); pap.position.set(-1.9, 0.375, -1.2); g.add(pap);
  g.add(cieloLejano("ciudad"));
  return g;
}

// ---------- Atrezo nuevo ----------
// Muro de años: un ladrillo por año cotizado. `llenos` ladrillos azules aparecen uno tras otro; el hueco que falta
// lo rellena el ladrillo verde de la mili, que cae desde arriba (userData.actualizar(t, tLlenar, tMili)).
export function muroAnios(total = 35, columnas = 5, llenos = 34, etiqueta = "MILI") {
  const g = new THREE.Group(), filas = Math.ceil(total / columnas), W = 0.5, H = 0.3, D = 0.3;
  const geo = new RoundedBoxGeometry(W - 0.05, H - 0.05, D, 3, 0.04);
  const ladr = [];
  for (let i = 0; i < total; i++) {
    const f = Math.floor(i / columnas), c = i % columnas, x = (c - (columnas - 1) / 2) * W, y = H / 2 + f * H;
    const esMili = i === llenos;
    const num = lienzo(256, 160, (ctx, w, h) => { ctx.fillStyle = esMili ? "#2fa36b" : "#1f5fa8"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#ffffff"; ctx.font = `900 ${esMili ? 78 : 92}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(esMili ? etiqueta : String(i + 1), w / 2, h / 2 + 6); });
    const color = esMili ? "#2fa36b" : "#1f5fa8";
    const mats = [mat(color, 0.45), mat(color, 0.45), mat(color, 0.45), mat(color, 0.45), new THREE.MeshStandardMaterial({ map: num.tex, roughness: 0.45, emissive: "#ffffff", emissiveMap: num.tex, emissiveIntensity: 0.12 }), mat(color, 0.45)];
    const m = sombra(new THREE.Mesh(geo, mats)); m.position.set(x, y, 0); g.add(m);
    // Hueco (fantasma) para los que aún no están
    const fant = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, H - 0.06, D * 0.9), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.1, depthWrite: false })); fant.position.set(x, y, 0); g.add(fant);
    const borde = new THREE.LineSegments(new THREE.EdgesGeometry(fant.geometry), new THREE.LineBasicMaterial({ color: esMili ? "#6fd3a0" : "#9cc3ff", transparent: true, opacity: 0.6 })); borde.position.copy(fant.position); g.add(borde);
    ladr.push({ m, fant, borde, x, y, esMili, i });
  }
  const brillo = new THREE.PointLight("#6fd3a0", 0, 4, 1.5); brillo.position.set(0, filas * H + 0.3, 0.8); g.add(brillo);
  g.userData.actualizar = (t, tLlenar = -99, tMili = 99, durLlenar = 1.6) => {
    for (const l of ladr) {
      if (l.i > llenos) { l.m.visible = false; l.fant.visible = l.borde.visible = true; l.borde.material.opacity = 0.6; continue; }
      if (l.esMili) {
        const dt = t - tMili;
        l.borde.material.opacity = 0.35 + 0.45 * Math.abs(Math.sin(t * 4));
        if (dt < 0) { l.m.visible = false; l.fant.visible = l.borde.visible = true; continue; }
        l.m.visible = true; l.fant.visible = l.borde.visible = false;
        const k = Math.min(1, dt / 0.5), caida = (1 - k * k) * 2.2;
        const bote = dt > 0.5 && dt < 0.9 ? Math.sin(((dt - 0.5) / 0.4) * Math.PI) * 0.08 : 0;
        l.m.position.set(l.x, l.y + caida + bote, 0); l.m.rotation.z = (1 - k) * 0.6;
        brillo.intensity = dt > 0.45 ? Math.max(0, 6 * (1 - (dt - 0.45) / 1.2)) : 0;
        continue;
      }
      const ti = tLlenar + (l.i / Math.max(1, llenos)) * durLlenar, dt = t - ti;
      if (dt < 0) { l.m.visible = false; l.fant.visible = l.borde.visible = true; continue; }
      l.m.visible = true; l.fant.visible = l.borde.visible = false;
      const s = dt < 0.25 ? 0.4 + 0.6 * Math.sin((dt / 0.25) * Math.PI / 2) * 1.08 : 1;
      l.m.scale.setScalar(Math.min(1.05, s)); l.m.position.set(l.x, l.y, 0); l.m.rotation.z = 0;
    }
  };
  g.userData.alto = filas * H; g.userData.ancho = columnas * W;
  return g;
}

// Arco de meta con pancarta
export function arcoMeta(texto = "JUBILACIÓN") {
  const g = new THREE.Group();
  const rayas = lienzo(64, 512, (ctx, w, h) => { for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : "#1d6b45"; ctx.fillRect(0, (i * h) / 12, w, h / 12); } });
  for (const x of [-1.8, 1.8]) { const p = cilindro(0.09, 0.09, 4.3, new THREE.MeshStandardMaterial({ map: rayas.tex, roughness: 0.5 }), 16); p.position.set(x, 2.15, 0); g.add(p); const b = esferaS(0.14, mat("#ffc94a", 0.3, { metalness: 0.5 })); b.position.set(x, 4.35, 0); g.add(b); }
  const pan = lienzo(1024, 220, (ctx, w, h) => { ctx.fillStyle = "#14213d"; ctx.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 40) { ctx.fillStyle = (x / 40) % 2 ? "#ffffff" : "#14213d"; ctx.fillRect(x, 0, 40, 20); ctx.fillStyle = (x / 40) % 2 ? "#14213d" : "#ffffff"; ctx.fillRect(x, h - 20, 40, 20); } ctx.fillStyle = "#ffc94a"; ctx.font = `900 120px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(texto, w / 2, h / 2 + 6); });
  const geo = new THREE.PlaneGeometry(3.5, 0.75, 20, 2);
  const tela = sombra(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: pan.tex, side: THREE.DoubleSide, roughness: 0.7 }))); tela.position.set(0, 3.85, 0); g.add(tela);
  const base0 = geo.attributes.position.array.slice();
  g.userData.actualizar = (t) => { const p = geo.attributes.position; for (let k = 0; k < p.count; k++) p.setZ(k, Math.sin(base0[k * 3] * 2 + t * 3) * 0.05); p.needsUpdate = true; };
  return g;
}

// Confeti de colores de la web, que cae dando vueltas
export function confeti(n = 140, semilla = 5) {
  const g = new THREE.Group(); let a = semilla; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  const cols = ["#ffc94a", "#2fa36b", "#1f5fa8", "#ffffff", "#e05a6a"].map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, side: THREE.DoubleSide }));
  const geo = new THREE.PlaneGeometry(0.09, 0.14), pz = [];
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, cols[i % cols.length]); g.add(m); pz.push({ m, x: (rnd() - 0.5) * 5, z: (rnd() - 0.5) * 2.5 + 0.5, y0: 4.2 + rnd() * 2.5, v: 0.9 + rnd() * 0.7, ret: rnd() * 0.5, f: rnd() * 6, gx: 2 + rnd() * 5, gz: 2 + rnd() * 5 }); }
  g.userData.actualizar = (dt) => { for (const c of pz) { const tt = dt - c.ret; if (tt < 0) { c.m.visible = false; continue; } c.m.visible = true; const y = Math.max(0.02, c.y0 - c.v * tt * 1.6); const quieto = y <= 0.021; c.m.position.set(c.x + (quieto ? 0 : 0.25 * Math.sin(tt * 3 + c.f)), y, c.z); if (quieto) c.m.rotation.set(-Math.PI / 2, 0, c.f); else c.m.rotation.set(tt * c.gx, c.f, tt * c.gz); } };
  return g;
}

// Señal triangular de aviso «!» sobre un poste
export function senalAviso() {
  const g = new THREE.Group();
  const poste = cilindro(0.05, 0.05, 1.9, mat("#9aa3ad", 0.3, { metalness: 0.7 }), 12); poste.position.y = 0.95; g.add(poste);
  const tri = new THREE.Shape(); const R = 0.85; for (let k = 0; k < 3; k++) { const an = Math.PI / 2 + (k * 2 * Math.PI) / 3; k ? tri.lineTo(Math.cos(an) * R, Math.sin(an) * R) : tri.moveTo(Math.cos(an) * R, Math.sin(an) * R); }
  const placa = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(tri, { depth: 0.06, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.03, bevelSegments: 3 }), mat("#e05a4a", 0.5))); placa.position.set(0, 2.15, 0); g.add(placa);
  const cara = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#ffc94a"; ctx.beginPath(); for (let k = 0; k < 3; k++) { const an = -Math.PI / 2 + (k * 2 * Math.PI) / 3; const x = w / 2 + Math.cos(an) * 200, y = h * 0.58 + Math.sin(an) * 200; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.fill(); ctx.fillStyle = "#14213d"; ctx.font = `900 240px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("!", w / 2, h * 0.64); });
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7), new THREE.MeshStandardMaterial({ map: cara.tex, transparent: true, roughness: 0.5 })); fr.position.set(0, 2.15 - 0.05, 0.13); g.add(fr);
  return g;
}

// Foto antigua enmarcada (en sepia): un recluta con gorro y un pie de foto
export function fotoMili(pie = "Mi mili") {
  const g = new THREE.Group();
  const foto = lienzo(400, 500, (ctx, w, h) => {
    const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#d9c39a"); gr.addColorStop(1, "#b7976a"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#8a6a44"; ctx.fillRect(0, h * 0.72, w, h * 0.28);
    ctx.fillStyle = "#5e4a30"; ctx.beginPath(); ctx.ellipse(w / 2, h * 0.86, 110, 150, 0, Math.PI, 0); ctx.fill(); ctx.fillRect(w / 2 - 110, h * 0.86, 220, 100);
    ctx.fillStyle = "#c9a27a"; ctx.beginPath(); ctx.arc(w / 2, h * 0.47, 70, 0, 7); ctx.fill();
    ctx.fillStyle = "#4a3a24"; ctx.beginPath(); ctx.ellipse(w / 2, h * 0.36, 82, 30, 0, 0, 7); ctx.fill(); ctx.fillRect(w / 2 - 60, h * 0.31, 120, 26);
    ctx.fillStyle = "#3a2a18"; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(w / 2 + s * 24, h * 0.47, 7, 0, 7); ctx.fill(); }
    ctx.strokeStyle = "#3a2a18"; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(w / 2, h * 0.5, 26, 0.3, Math.PI - 0.3); ctx.stroke();
    ctx.fillStyle = "rgba(255,250,235,0.92)"; ctx.fillRect(0, h - 70, w, 70); ctx.fillStyle = "#4a3a24"; ctx.font = `800 40px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(pie, w / 2, h - 34);
    const r = azar(3); for (let k = 0; k < 2500; k++) { ctx.fillStyle = `rgba(60,40,20,${0.08 * r()})`; ctx.fillRect(r() * w, r() * h, 2, 2); }
  });
  const marco = caja(0.72, 0.88, 0.05, mat("#7a4e2d", 0.45), 0.02); g.add(marco);
  const img = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.75), new THREE.MeshStandardMaterial({ map: foto.tex, roughness: 0.7 })); img.position.z = 0.03; g.add(img);
  return g;
}

// Caja de cartón de despido, con una planta, papeles y una taza asomando
export function cajaDespido() {
  const g = new THREE.Group(), carton = mat("#c89a62", 0.9);
  const fondo = caja(0.9, 0.04, 0.6, carton, 0.01); fondo.position.y = -0.28; g.add(fondo);
  for (const [w, d, x, z] of [[0.9, 0.04, 0, 0.3], [0.9, 0.04, 0, -0.3], [0.04, 0.6, 0.45, 0], [0.04, 0.6, -0.45, 0]]) { const p = caja(w, 0.56, d, carton, 0.01); p.position.set(x, 0, z); g.add(p); }
  for (const [x, z, rz, rx] of [[0, 0.32, 0, 0.7], [0, -0.32, 0, -0.7]]) { const s = caja(0.88, 0.02, 0.25, carton, 0.005); s.position.set(x, 0.3, z + Math.sign(z) * 0.1); s.rotation.x = rx; g.add(s); }
  const hojas = caja(0.5, 0.3, 0.35, mat("#ffffff", 0.9), 0.01); hojas.position.set(-0.12, 0.18, -0.05); hojas.rotation.z = 0.12; g.add(hojas);
  const taza = cilindro(0.08, 0.07, 0.17, mat("#1f5fa8", 0.4), 20); taza.position.set(0.24, 0.22, 0.08); g.add(taza);
  const pl = planta(azar(4)); pl.scale.setScalar(0.32); pl.position.set(0.2, 0.05, -0.12); g.add(pl);
  return g;
}

// ======================================================================================================
// 19-12-2026 · Reel del plus por hijos: playa, cámara acorazada, estación de tren y ventanilla de la Seguridad Social
// ======================================================================================================
const rotulo = (texto, { w = 1024, h = 200, fondo = "#14213d", color = "#ffffff", borde = null, peso = 900, tam = 110 } = {}) => lienzo(w, h, (ctx) => {
  ctx.fillStyle = fondo; ctx.fillRect(0, 0, w, h);
  if (borde) { ctx.strokeStyle = borde; ctx.lineWidth = 10; ctx.strokeRect(12, 12, w - 24, h - 24); }
  ctx.fillStyle = color; let f = tam; ctx.font = `${peso} ${f}px ${FUENTE}`; while (ctx.measureText(texto).width > w - 60 && f > 30) { f -= 4; ctx.font = `${peso} ${f}px ${FUENTE}`; }
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(texto, w / 2, h / 2 + 4);
});

// ---------- Playa: arena, mar con olas, sombrilla, toallas, castillo de arena, caseta de rayas y cielo (día o atardecer) ----------
function cieloPlaya(atardecer) {
  return lienzo(2048, 1024, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    if (atardecer) { g.addColorStop(0, "#3d4f8f"); g.addColorStop(0.45, "#e9897a"); g.addColorStop(0.78, "#ffc07a"); g.addColorStop(1, "#ffe0a8"); }
    else { g.addColorStop(0, "#5fa8e6"); g.addColorStop(0.6, "#bfe1f7"); g.addColorStop(1, "#eaf6fc"); }
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    // Sol
    const sx = atardecer ? w * 0.62 : w * 0.78, sy = atardecer ? h * 0.8 : h * 0.22;
    const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, atardecer ? 260 : 200); sg.addColorStop(0, atardecer ? "rgba(255,236,170,1)" : "rgba(255,255,240,1)"); sg.addColorStop(0.25, atardecer ? "rgba(255,200,120,0.9)" : "rgba(255,250,220,0.8)"); sg.addColorStop(1, "rgba(255,220,160,0)");
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, atardecer ? 260 : 200, 0, 7); ctx.fill();
    ctx.fillStyle = atardecer ? "rgba(255,214,190,0.7)" : "rgba(255,255,255,0.9)";
    for (const [x, y, s] of [[300, 260, 60], [370, 240, 80], [450, 268, 55], [1150, 180, 70], [1240, 160, 90], [1330, 190, 60], [1700, 330, 45], [1760, 318, 60]]) { ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
    // Cabo lejano con un faro
    ctx.fillStyle = atardecer ? "#6d5a7a" : "#8fa9b8"; ctx.beginPath(); ctx.moveTo(0, h * 0.86); ctx.quadraticCurveTo(w * 0.12, h * 0.72, w * 0.26, h * 0.8); ctx.lineTo(w * 0.34, h * 0.9); ctx.lineTo(0, h * 0.9); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.fillRect(w * 0.15, h * 0.66, 18, 70); ctx.fillStyle = "#e05a4a"; ctx.fillRect(w * 0.15, h * 0.69, 18, 14); ctx.fillRect(w * 0.15, h * 0.73, 18, 14);
  });
}
export function sillaPlaya(color = "#2a9d8f") {
  const g = new THREE.Group(), tubo = mat("#e9eef2", 0.3, { metalness: 0.6 });
  const rayas = lienzo(256, 256, (ctx, w, h) => { for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : color; ctx.fillRect((i * w) / 8, 0, w / 8, h); } });
  const tela = new THREE.MeshStandardMaterial({ map: rayas.tex, roughness: 0.85, side: THREE.DoubleSide });
  const asiento = caja(1.1, 0.05, 0.7, tela, 0.02); asiento.position.set(0, 0.45, 0); g.add(asiento);
  const resp = caja(1.1, 1.0, 0.05, tela, 0.02); resp.position.set(0, 0.95, -0.42); resp.rotation.x = -0.25; g.add(resp);
  for (const x of [-0.58, 0.58]) {
    for (const [z, rx] of [[0.25, 0.35], [-0.25, -0.35]]) { const p = cilindro(0.03, 0.03, 0.95, tubo, 8); p.position.set(x, 0.42, z); p.rotation.x = rx; g.add(p); }
    const br = cilindro(0.03, 0.03, 0.7, tubo, 8); br.rotation.x = Math.PI / 2; br.position.set(x, 0.72, -0.05); g.add(br);
  }
  return g;
}
export function playa() {
  const g = new THREE.Group(), r = azar(23);
  const ar = texRuido("#ecd3a0", 1024, 1024, 30000, 12, ["150,110,60", "255,250,230"], 0.1); ar.tex.wrapS = ar.tex.wrapT = THREE.RepeatWrapping; ar.tex.repeat.set(6, 4);
  const mArena = new THREE.MeshStandardMaterial({ map: ar.tex, roughness: 0.97 });
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), mArena); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 9; suelo.receiveShadow = true; g.add(suelo);
  // Arena mojada junto a la orilla
  const moj = new THREE.Mesh(new THREE.PlaneGeometry(60, 1.6), new THREE.MeshStandardMaterial({ color: "#c9ad7c", roughness: 0.5 })); moj.rotation.x = -Math.PI / 2; moj.position.set(0, 0.005, -5.2); g.add(moj);
  // Mar con olas
  const agua = lienzo(512, 1024, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1d5f9a"); gr.addColorStop(0.7, "#2f93c4"); gr.addColorStop(1, "#5cc6d6"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); const rr = azar(31); for (let k = 0; k < 260; k++) { ctx.fillStyle = `rgba(255,255,255,${0.08 + rr() * 0.18})`; ctx.fillRect(rr() * w, rr() * h, 20 + rr() * 60, 3); } });
  agua.tex.wrapS = THREE.RepeatWrapping; agua.tex.repeat.set(4, 1);
  const geoMar = new THREE.PlaneGeometry(80, 40, 80, 40);
  const mMar = new THREE.MeshStandardMaterial({ map: agua.tex, roughness: 0.18, metalness: 0.05 });
  const mar = new THREE.Mesh(geoMar, mMar); mar.rotation.x = -Math.PI / 2; mar.position.set(0, -0.05, -26); g.add(mar);
  const base0 = geoMar.attributes.position.array.slice();
  // Espuma de la orilla
  const esp = lienzo(1024, 64, (ctx, w, h) => { const rr = azar(8); ctx.clearRect(0, 0, w, h); for (let x = 0; x < w; x += 6) { const a = h * (0.35 + 0.25 * Math.sin(x * 0.05) + 0.1 * rr()); ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.fillRect(x, h - a, 6, a); } });
  esp.tex.wrapS = THREE.RepeatWrapping; esp.tex.repeat.set(6, 1);
  const espuma = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.7), new THREE.MeshBasicMaterial({ map: esp.tex, transparent: true, depthWrite: false })); espuma.rotation.x = -Math.PI / 2; espuma.position.set(0, 0.012, -5.9); g.add(espuma);
  // Cielo (día / atardecer)
  const dia = cieloPlaya(false), tarde = cieloPlaya(true);
  const mCielo = new THREE.MeshBasicMaterial({ map: dia.tex, fog: false });
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), mCielo); cielo.position.set(0, 12, -46); g.add(cielo);
  // Sombrilla de rayas
  const somb = new THREE.Group(); somb.position.set(-2.6, 0, -2.2); g.add(somb);
  const palo = cilindro(0.05, 0.05, 3.6, mat("#f4f4f4", 0.4), 10); palo.position.y = 1.8; palo.rotation.z = 0.08; somb.add(palo);
  const gajos = lienzo(512, 64, (ctx, w, h) => { for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : "#e05a4a"; ctx.fillRect((i * w) / 12, 0, w / 12, h); } });
  const lona = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.75, 12, 1, true), new THREE.MeshStandardMaterial({ map: gajos.tex, roughness: 0.8, side: THREE.DoubleSide }))); lona.position.set(0.28, 3.55, 0); lona.rotation.z = 0.08; somb.add(lona);
  // Toallas
  for (const [x, z, c1, c2, rot] of [[-2.2, -1.0, "#3a86ff", "#ffffff", 0.15], [2.4, -2.6, "#ffd166", "#e05a6a", -0.2]]) {
    const t = lienzo(256, 512, (ctx, w, h) => { for (let i = 0; i < 10; i++) { ctx.fillStyle = i % 2 ? c2 : c1; ctx.fillRect(0, (i * h) / 10, w, h / 10); } });
    const to = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.03, 2.3), new THREE.MeshStandardMaterial({ map: t.tex, roughness: 0.95 })); to.position.set(x, 0.016, z); to.rotation.y = rot; to.receiveShadow = true; g.add(to);
  }
  // Castillo de arena con cubo y pala
  const mCast = mat("#d9b878", 0.95);
  const cast = new THREE.Group(); cast.position.set(2.3, 0, -1.4); g.add(cast);
  const baseC = caja(1.3, 0.45, 0.9, mCast, 0.06); baseC.position.y = 0.22; cast.add(baseC);
  for (const [x, z, h] of [[-0.5, -0.3, 0.75], [0.5, -0.3, 0.75], [-0.5, 0.3, 0.6], [0.5, 0.3, 0.6], [0, 0, 1.05]]) { const to = cilindro(0.17, 0.2, h, mCast, 12); to.position.set(x, 0.45 + h / 2, z); cast.add(to); for (let k = 0; k < 4; k++) { const al = caja(0.08, 0.08, 0.08, mCast, 0.01); const a = (k / 4) * Math.PI * 2; al.position.set(x + Math.cos(a) * 0.14, 0.45 + h + 0.04, z + Math.sin(a) * 0.14); cast.add(al); } }
  const band = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.18), mat("#e05a4a", 0.6, { side: THREE.DoubleSide })); band.position.set(0.14, 1.88, 0); cast.add(band);
  const asta = cilindro(0.012, 0.012, 0.45, mat("#ffffff", 0.5), 6); asta.position.set(0, 1.78, 0); cast.add(asta);
  const cubo = cilindro(0.24, 0.18, 0.38, mat("#e05a4a", 0.4), 20); cubo.position.set(3.35, 0.19, -0.9); g.add(cubo);
  const asaC = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 6, 20, Math.PI), mat("#ffd166", 0.4)); asaC.position.set(3.35, 0.38, -0.9); g.add(asaC);
  const pala = new THREE.Group(); pala.position.set(1.4, 0.05, -0.8); pala.rotation.set(-Math.PI / 2 + 0.1, 0, 0.6); g.add(pala);
  const mango = cilindro(0.025, 0.025, 0.55, mat("#3a86ff", 0.4), 8); pala.add(mango); const hoja = caja(0.22, 0.26, 0.02, mat("#3a86ff", 0.4), 0.01); hoja.position.y = 0.38; pala.add(hoja);
  // Pelota de playa
  const pel = lienzo(512, 256, (ctx, w, h) => { const cs = ["#e05a4a", "#ffffff", "#ffd166", "#ffffff", "#3a86ff", "#ffffff"]; for (let i = 0; i < 6; i++) { ctx.fillStyle = cs[i]; ctx.fillRect((i * w) / 6, 0, w / 6, h); } });
  const pelota = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 20), new THREE.MeshStandardMaterial({ map: pel.tex, roughness: 0.35 }))); pelota.position.set(-1.0, 0.32, -2.8); g.add(pelota);
  // Casetas de baño a rayas al fondo
  for (const [x, c] of [[4.6, "#3a86ff"], [6.1, "#e05a4a"], [7.6, "#2a9d8f"]]) {
    const ray = lienzo(256, 512, (ctx, w, h) => { for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "#ffffff" : c; ctx.fillRect((i * w) / 8, 0, w / 8, h); } });
    const cs = caja(1.3, 2.4, 1.3, new THREE.MeshStandardMaterial({ map: ray.tex, roughness: 0.8 }), 0.03); cs.position.set(x, 1.2, -4.4); g.add(cs);
    const te = sombra(new THREE.Mesh(new THREE.ConeGeometry(1.05, 0.6, 4), mat("#f4f4f4", 0.7))); te.position.set(x, 2.7, -4.4); te.rotation.y = Math.PI / 4; g.add(te);
  }
  // Palmera a la izquierda
  const palm = new THREE.Group(); palm.position.set(-5.2, 0, -3.6); g.add(palm);
  for (let k = 0; k < 9; k++) { const s = cilindro(0.17 - k * 0.008, 0.19 - k * 0.008, 0.6, mat("#8a6a44", 0.9), 10); s.position.set(Math.sin(k * 0.18) * 0.5, 0.3 + k * 0.58, 0); s.rotation.z = -0.1 - k * 0.02; palm.add(s); }
  const hojaP = new THREE.ShapeGeometry(new THREE.Shape().moveTo(0, 0).quadraticCurveTo(0.9, 0.35, 2.1, -0.4).quadraticCurveTo(0.9, 0.05, 0, 0));
  for (let k = 0; k < 8; k++) { const h = sombra(new THREE.Mesh(hojaP, mat(k % 2 ? "#3f8a3a" : "#4f9c46", 0.7, { side: THREE.DoubleSide }))); h.position.set(1.0, 5.3, 0); h.rotation.set(0.5 * Math.sin(k), (k / 8) * Math.PI * 2, -0.25); palm.add(h); }
  g.add(new THREE.HemisphereLight("#fff6e0", "#e8cf9f", 0.25));
  const tardeLuz = new THREE.PointLight("#ff9a5a", 0, 30, 1.2); tardeLuz.position.set(3, 5, -8); g.add(tardeLuz);
  g.userData.tonoBase = ["dia"];
  g.userData.tono = (modo) => { const t = modo === "atardecer"; mCielo.map = t ? tarde.tex : dia.tex; mMar.color.set(t ? "#f0b8a0" : "#ffffff"); mArena.color.set(t ? "#ffd9b8" : "#ffffff"); tardeLuz.intensity = t ? 30 : 0; };
  g.userData.anim = (t) => {
    const p = geoMar.attributes.position;
    for (let k = 0; k < p.count; k++) { const x = base0[k * 3], y = base0[k * 3 + 1]; p.setZ(k, 0.06 * Math.sin(x * 0.6 + t * 1.6) + 0.05 * Math.sin(y * 0.9 - t * 2.1)); }
    p.needsUpdate = true; agua.tex.offset.x = t * 0.01; esp.tex.offset.x = t * 0.03; espuma.position.z = -5.9 + 0.18 * Math.sin(t * 1.1);
  };
  return g;
}

// ---------- Cámara acorazada: suelo de mármol a cuadros, puerta redonda de la caja fuerte y lingotes ----------
export function cajaFuerte() {
  const g = new THREE.Group();
  const cuad = lienzo(512, 512, (ctx, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = (i + j) % 2 ? "#26364a" : "#efe6d2"; ctx.fillRect((i * w) / 4, (j * h) / 4, w / 4, h / 4); } const rr = azar(41); for (let k = 0; k < 400; k++) { ctx.strokeStyle = `rgba(150,140,120,${0.08 + rr() * 0.1})`; ctx.lineWidth = 1; ctx.beginPath(); const x = rr() * w, y = rr() * h; ctx.moveTo(x, y); ctx.lineTo(x + (rr() - 0.5) * 60, y + (rr() - 0.5) * 60); ctx.stroke(); } });
  cuad.tex.wrapS = cuad.tex.wrapT = THREE.RepeatWrapping; cuad.tex.repeat.set(8, 8);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: cuad.tex, roughness: 0.22, metalness: 0.05 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  // Pared de paneles de acero con remaches
  const pan = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#7d8996"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const x = i * 256, y = j * 256; const gr = ctx.createLinearGradient(x, y, x + 256, y + 256); gr.addColorStop(0, "#97a3af"); gr.addColorStop(1, "#6c7783"); ctx.fillStyle = gr; ctx.fillRect(x + 6, y + 6, 244, 244); ctx.fillStyle = "#4f5964"; for (const [a, b] of [[20, 20], [236, 20], [20, 236], [236, 236], [128, 20], [128, 236], [20, 128], [236, 128]]) { ctx.beginPath(); ctx.arc(x + a, y + b, 6, 0, 7); ctx.fill(); } } });
  pan.tex.wrapS = pan.tex.wrapT = THREE.RepeatWrapping; pan.tex.repeat.set(8, 4);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(32, 16), new THREE.MeshStandardMaterial({ map: pan.tex, roughness: 0.45, metalness: 0.55 })); pared.position.set(0, 8, -4.2); pared.receiveShadow = true; g.add(pared);
  // Puerta redonda
  const acero = mat("#b9c2cb", 0.28, { metalness: 0.85 }), oscuroA = mat("#59636e", 0.35, { metalness: 0.8 }), oro = mat("#d9b048", 0.25, { metalness: 0.9 });
  const marco = sombra(new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.22, 20, 72), oscuroA)); marco.position.set(0, 2.7, -4.0); g.add(marco);
  const puerta = new THREE.Group(); puerta.position.set(0, 2.7, -3.9); g.add(puerta);
  const disco = sombra(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.35, 72), acero)); disco.rotation.x = Math.PI / 2; puerta.add(disco);
  for (const rr of [1.8, 1.2]) { const an = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.04, 10, 64), oscuroA); an.position.z = 0.19; puerta.add(an); }
  for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; const b = cilindro(0.08, 0.08, 0.12, oscuroA, 12); b.rotation.x = Math.PI / 2; b.position.set(Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0.2); puerta.add(b); }
  const volante = new THREE.Group(); volante.position.z = 0.32; puerta.add(volante);
  const cubo = cilindro(0.28, 0.28, 0.2, oro, 24); cubo.rotation.x = Math.PI / 2; volante.add(cubo);
  for (let k = 0; k < 3; k++) { const rad = caja(1.5, 0.12, 0.1, oro, 0.04); rad.rotation.z = (k / 3) * Math.PI; volante.add(rad); for (const s of [-1, 1]) { const bo = esferaS(0.11, oro); bo.position.set(Math.cos((k / 3) * Math.PI) * 0.78 * s, Math.sin((k / 3) * Math.PI) * 0.78 * s, 0); volante.add(bo); } }
  // Estanterías con lingotes a los lados
  const lingote = () => { const s = new THREE.Shape(); s.moveTo(-0.3, 0); s.lineTo(0.3, 0); s.lineTo(0.24, 0.16); s.lineTo(-0.24, 0.16); s.closePath(); const m = sombra(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.24, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }), oro)); m.geometry.translate(0, 0, -0.12); return m; };
  for (const sx of [-1, 1]) {
    const est = new THREE.Group(); est.position.set(sx * 4.2, 0, -3.4); g.add(est);
    for (const y of [0.9, 1.9, 2.9]) { const bal = caja(2.2, 0.08, 0.7, oscuroA, 0.02); bal.position.y = y; est.add(bal); for (let i = 0; i < 3; i++) for (let f = 0; f < 2; f++) { const l = lingote(); l.position.set(-0.65 + i * 0.65 + f * 0.3, y + 0.04 + f * 0.17, -0.05); est.add(l); } }
    for (const x of [-1.05, 1.05]) { const p = caja(0.08, 3.4, 0.7, oscuroA, 0.02); p.position.set(x, 1.7, 0); est.add(p); }
  }
  // Columnas de monedas en el suelo
  const mMon = mat("#e0b24a", 0.3, { metalness: 0.85 });
  for (const [x, z, n] of [[-2.6, -1.8, 7], [-2.2, -2.2, 4], [2.5, -1.9, 9], [2.9, -2.3, 5], [2.1, -2.5, 3]]) for (let k = 0; k < n; k++) { const m = cilindro(0.2, 0.2, 0.06, mMon, 24); m.position.set(x + (k % 2) * 0.01, 0.03 + k * 0.065, z); g.add(m); }
  const luzOro = new THREE.PointLight("#ffd58a", 10, 14, 1.4); luzOro.position.set(0, 4.5, 1.5); g.add(luzOro);
  const luzFr = new THREE.PointLight("#9cc3ff", 5, 12, 1.4); luzFr.position.set(-4, 3, -1); g.add(luzFr);
  g.userData.anim = (t) => { volante.rotation.z = t * 0.25; };
  return g;
}

// Hucha de cerdito gigante: las monedas caen por la ranura (userData.actualizar(t, lluvias)), lluvias = [{t, n, cada, grande}]
export function hucha() {
  const g = new THREE.Group(), cer = new THREE.MeshPhysicalMaterial({ color: "#f4a3b5", roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.2 });
  const cuerpo = new THREE.Group(); g.add(cuerpo);
  const panza = esferaS(1, cer); panza.scale.set(1.3, 1.0, 1.0); panza.position.y = 1.3; cuerpo.add(panza);
  const hocico = cilindro(0.34, 0.38, 0.32, cer, 32); hocico.rotation.z = Math.PI / 2; hocico.position.set(1.32, 1.22, 0); cuerpo.add(hocico);
  const naso = new THREE.Mesh(new THREE.CircleGeometry(0.33, 32), mat("#e8899e", 0.4)); naso.rotation.y = Math.PI / 2; naso.position.set(1.485, 1.22, 0); cuerpo.add(naso);
  for (const z of [-0.12, 0.12]) { const o = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), mat("#7a2f44", 0.5)); o.rotation.y = Math.PI / 2; o.position.set(1.49, 1.22, z); cuerpo.add(o); }
  for (const z of [-0.42, 0.42]) {
    const ojo = esferaS(0.09, mat("#1f1a17", 0.2)); ojo.position.set(1.02, 1.62, z); cuerpo.add(ojo);
    const br = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" })); br.position.set(1.09, 1.66, z + 0.03); cuerpo.add(br);
    const oreja = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.45, 3), cer)); oreja.position.set(0.62, 2.18, z * 1.05); oreja.rotation.set(z > 0 ? 0.35 : -0.35, 0, -0.35); cuerpo.add(oreja);
    const mej = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), mat("#f07f98", 0.9)); mej.scale.set(0.4, 0.6, 1); mej.position.set(1.08, 1.38, z * 1.35); cuerpo.add(mej);
  }
  for (const [x, z] of [[-0.65, -0.5], [-0.65, 0.5], [0.65, -0.5], [0.65, 0.5]]) { const pata = cilindro(0.22, 0.2, 0.5, cer, 20); pata.position.set(x, 0.25, z); cuerpo.add(pata); }
  const rabo = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.045, 10, 24, Math.PI * 1.6), cer)); rabo.position.set(-1.36, 1.45, 0); rabo.rotation.y = Math.PI / 2; cuerpo.add(rabo);
  const ranura = caja(0.62, 0.05, 0.13, mat("#3a1a24", 0.6), 0.02); ranura.position.set(0, 2.3, 0); cuerpo.add(ranura);
  // Monedas
  const mOro = mat("#e7b84a", 0.25, { metalness: 0.9 });
  const caraM = lienzo(256, 256, (ctx, w, h) => { const gr = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, "#ffe28a"); gr.addColorStop(1, "#d39a2a"); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, 7); ctx.fill(); ctx.strokeStyle = "#b07d1c"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 18, 0, 7); ctx.stroke(); ctx.fillStyle = "#9a6a12"; ctx.font = `900 150px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("€", w / 2, h / 2 + 8); });
  const mCara = new THREE.MeshStandardMaterial({ map: caraM.tex, roughness: 0.3, metalness: 0.6 });
  const monedas = [];
  for (let i = 0; i < 20; i++) { const m = new THREE.Group(); const c = cilindro(0.28, 0.28, 0.06, mOro, 32); c.rotation.x = Math.PI / 2; m.add(c); for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.27, 32), mCara); f.position.z = 0.031 * s; if (s < 0) f.rotation.y = Math.PI; m.add(f); } m.visible = false; g.add(m); monedas.push(m); }
  g.userData.actualizar = (t, lluvias = []) => {
    let i = 0, sacude = 0;
    for (const ll of lluvias) for (let k = 0; k < ll.n && i < monedas.length; k++, i++) {
      const m = monedas[i], dt = t - (ll.t + k * (ll.cada || 0.18)), dur = 0.55;
      if (dt < 0 || dt > dur) { m.visible = false; if (dt > dur && dt < dur + 0.35) sacude = Math.max(sacude, 1 - (dt - dur) / 0.35); continue; }
      const k2 = dt / dur; m.visible = true; const s = ll.grande ? 1.6 : 1; m.scale.setScalar(s);
      m.position.set(0, 4.6 - (4.6 - 2.3) * k2 * k2, 0); m.rotation.set(0, Math.PI / 2 + dt * 9, 0);
    }
    cuerpo.scale.set(1 + 0.04 * sacude, 1 - 0.06 * sacude, 1 + 0.04 * sacude);
  };
  return g;
}

// Moneda grande con texto (p. ej. «+38 €»): flota sobre la cabeza de un muñeco o en su sitio
export function moneda(texto = "+38 €", color = "#f2c14e") {
  const g = new THREE.Group(), borde = mat(new THREE.Color(color).multiplyScalar(0.8), 0.25, { metalness: 0.85 });
  const c = cilindro(0.5, 0.5, 0.09, borde, 48); c.rotation.x = Math.PI / 2; g.add(c);
  const caraT = lienzo(512, 512, (ctx, w, h) => { const gr = ctx.createRadialGradient(w * 0.4, h * 0.35, 20, w / 2, h / 2, w / 2); gr.addColorStop(0, "#fff0b0"); gr.addColorStop(0.6, color); gr.addColorStop(1, new THREE.Color(color).multiplyScalar(0.75).getStyle()); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(120,80,10,0.55)"; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 30, 0, 7); ctx.stroke(); ctx.fillStyle = "#6b4508"; let f = 170; ctx.font = `900 ${f}px ${FUENTE}`; while (ctx.measureText(texto).width > w - 110 && f > 50) { f -= 6; ctx.font = `900 ${f}px ${FUENTE}`; } ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(texto, w / 2, h / 2 + 10); });
  const mC = new THREE.MeshStandardMaterial({ map: caraT.tex, roughness: 0.35, metalness: 0.35, emissive: "#ffffff", emissiveMap: caraT.tex, emissiveIntensity: 0.15 });
  for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.49, 48), mC); f.position.z = 0.047 * s; if (s < 0) f.rotation.y = Math.PI; g.add(f); }
  return g;
}

// ---------- Estación de tren: andén, vías, marquesina, reloj, banco y edificio de ladrillo ----------
export function estacion() {
  const g = new THREE.Group();
  const hormi = texRuido("#cfcac0", 1024, 1024, 22000, 15, ["90,90,90", "255,255,255"], 0.08); hormi.tex.wrapS = hormi.tex.wrapT = THREE.RepeatWrapping; hormi.tex.repeat.set(6, 4);
  const anden = new THREE.Mesh(new THREE.BoxGeometry(60, 1.1, 24), new THREE.MeshStandardMaterial({ map: hormi.tex, roughness: 0.9 })); anden.position.set(0, -0.55, 9.6); anden.receiveShadow = true; g.add(anden);
  // Borde: franja amarilla y banda de botones
  const lin = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.22), mat("#ffc94a", 0.6)); lin.rotation.x = -Math.PI / 2; lin.position.set(0, 0.006, -1.75); g.add(lin);
  const bot = lienzo(512, 64, (ctx, w, h) => { ctx.fillStyle = "#d9d4c8"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#bdb6a8"; for (let x = 8; x < w; x += 16) for (let y = 8; y < h; y += 16) { ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); } });
  bot.tex.wrapS = THREE.RepeatWrapping; bot.tex.repeat.set(30, 1);
  const bt = new THREE.Mesh(new THREE.PlaneGeometry(60, 0.5), new THREE.MeshStandardMaterial({ map: bot.tex, roughness: 0.9 })); bt.rotation.x = -Math.PI / 2; bt.position.set(0, 0.005, -2.15); g.add(bt);
  // Vías
  const balasto = texRuido("#8a8178", 512, 512, 16000, 19, ["50,45,40", "200,190,180"], 0.2); balasto.tex.wrapS = balasto.tex.wrapT = THREE.RepeatWrapping; balasto.tex.repeat.set(20, 3);
  const lecho = new THREE.Mesh(new THREE.PlaneGeometry(60, 9), new THREE.MeshStandardMaterial({ map: balasto.tex, roughness: 1 })); lecho.rotation.x = -Math.PI / 2; lecho.position.set(0, -1.1, -6.9); lecho.receiveShadow = true; g.add(lecho);
  const hierro = mat("#8f969e", 0.3, { metalness: 0.8 });
  for (const z of [-3.4, -5.4]) { const rail = caja(60, 0.16, 0.12, hierro, 0.01); rail.position.set(0, -0.95, z); g.add(rail); }
  for (let x = -30; x < 30; x += 0.9) { const tr = caja(0.3, 0.1, 2.9, mat("#5a4636", 0.9), 0.01); tr.position.set(x, -1.05, -4.4); g.add(tr); }
  // Edificio de ladrillo al fondo con ventanas en arco
  const ladr = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#d9cbb6"; ctx.fillRect(0, 0, w, h); const rr = azar(51); for (let y = 0; y < h; y += 32) for (let x = -(y / 32 % 2) * 32; x < w; x += 64) { const c = new THREE.Color("#b5583a").multiplyScalar(0.85 + rr() * 0.25); ctx.fillStyle = c.getStyle(); ctx.fillRect(x + 2, y + 2, 60, 28); } });
  ladr.tex.wrapS = ladr.tex.wrapT = THREE.RepeatWrapping; ladr.tex.repeat.set(10, 4);
  const muro = new THREE.Mesh(new THREE.PlaneGeometry(60, 14), new THREE.MeshStandardMaterial({ map: ladr.tex, roughness: 0.9 })); muro.position.set(0, 5.9, -11.2); g.add(muro);
  const vent = lienzo(256, 512, (ctx, w, h) => { ctx.fillStyle = "#f4efe6"; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, w / 2); ctx.arc(w / 2, w / 2, w / 2, Math.PI, 0); ctx.lineTo(w, h); ctx.fill(); ctx.fillStyle = "#35506b"; ctx.beginPath(); ctx.moveTo(18, h - 18); ctx.lineTo(18, w / 2); ctx.arc(w / 2, w / 2, w / 2 - 18, Math.PI, 0); ctx.lineTo(w - 18, h - 18); ctx.fill(); ctx.fillStyle = "#f4efe6"; ctx.fillRect(w / 2 - 5, 30, 10, h); ctx.fillRect(0, h * 0.55, w, 10); });
  for (let x = -12; x <= 12; x += 3) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.2), new THREE.MeshStandardMaterial({ map: vent.tex, transparent: true, roughness: 0.5 })); v.position.set(x, 3.6, -11.15); g.add(v); }
  // Marquesina de hierro verde con columnas
  const verde = mat("#2f5d4a", 0.5, { metalness: 0.4 });
  for (const x of [-4.2, 4.2]) { const col = cilindro(0.11, 0.14, 5.6, verde, 16); col.position.set(x, 2.8, -0.6); g.add(col); const cap = cilindro(0.22, 0.12, 0.25, verde, 16); cap.position.set(x, 5.6, -0.6); g.add(cap); const base = cilindro(0.2, 0.22, 0.3, verde, 16); base.position.set(x, 0.15, -0.6); g.add(base); }
  const tejado = caja(20, 0.18, 6, verde, 0.03); tejado.position.set(0, 5.8, 1.2); tejado.rotation.x = -0.08; g.add(tejado);
  const viga = caja(20, 0.3, 0.2, verde, 0.03); viga.position.set(0, 5.55, -0.6); g.add(viga);
  // Reloj colgante de dos caras
  const esfR = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, 7); ctx.fill(); ctx.fillStyle = "#14213d"; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ctx.fillRect(w / 2 + Math.cos(a) * 100 - 4, h / 2 + Math.sin(a) * 100 - 4, 8, 8); } ctx.strokeStyle = "#14213d"; ctx.lineCap = "round"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2 + 50, h / 2 - 30); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2 - 10, h / 2 - 85); ctx.stroke(); });
  const reloj = new THREE.Group(); reloj.position.set(-2.2, 4.6, -0.6); g.add(reloj);
  const caj = cilindro(0.5, 0.5, 0.16, verde, 32); caj.rotation.x = Math.PI / 2; reloj.add(caj);
  for (const s of [1, -1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.44, 32), new THREE.MeshStandardMaterial({ map: esfR.tex, roughness: 0.4 })); e.position.z = 0.085 * s; if (s < 0) e.rotation.y = Math.PI; reloj.add(e); }
  const varilla = cilindro(0.03, 0.03, 0.7, verde, 8); varilla.position.set(-2.2, 5.25, -0.6); g.add(varilla);
  // Banco del andén y papelera
  const banco = bancoParque(); banco.position.set(-3.4, 0, 0.2); banco.rotation.y = 0.5; banco.scale.setScalar(0.85); g.add(banco);
  const luz = new THREE.PointLight("#fff1d6", 6, 16, 1.4); luz.position.set(0, 5, 2); g.add(luz);
  g.add(cieloLejano("ciudad"));
  return g;
}

// Tren de cercanías que entra en la estación (userData.actualizar(dt): llega en ~3 s)
export function tren() {
  const g = new THREE.Group(), cuerpo = new THREE.Group(); g.add(cuerpo);
  const piel = lienzo(2048, 512, (ctx, w, h) => {
    ctx.fillStyle = "#f4f6f8"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#e05a4a"; ctx.fillRect(0, h * 0.74, w, h * 0.1); ctx.fillStyle = "#1f5fa8"; ctx.fillRect(0, h * 0.84, w, h * 0.05);
    for (let x = 60; x < w - 60; x += 180) { if ((x / 180 | 0) % 4 === 2) { ctx.fillStyle = "#c9ced4"; ctx.fillRect(x, h * 0.18, 120, h * 0.66); ctx.fillStyle = "#2b3c50"; ctx.fillRect(x + 10, h * 0.22, 46, h * 0.34); ctx.fillRect(x + 64, h * 0.22, 46, h * 0.34); continue; } ctx.fillStyle = "#2b3c50"; ctx.fillRect(x, h * 0.2, 150, h * 0.36); ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(x + 8, h * 0.22, 40, h * 0.1); }
  });
  const mPiel = new THREE.MeshStandardMaterial({ map: piel.tex, roughness: 0.4, metalness: 0.2 });
  const caja1 = caja(13, 3.6, 2.6, [mat("#f4f6f8", 0.4), mat("#f4f6f8", 0.4), mat("#dfe4ea", 0.4), mat("#dfe4ea", 0.4), mPiel, mPiel], 0.25); caja1.position.set(0, 1.0, 0); cuerpo.add(caja1);
  // Morro redondeado con parabrisas, hacia la izquierda (por donde entra)
  const morro = sombra(new THREE.Mesh(new THREE.SphereGeometry(1.4, 32, 20, 0, Math.PI), mat("#f4f6f8", 0.35))); morro.scale.set(1.0, 1.28, 0.93); morro.rotation.y = Math.PI / 2 + Math.PI; morro.position.set(-6.5, 1.0, 0); cuerpo.add(morro);
  const parab = sombra(new THREE.Mesh(new THREE.SphereGeometry(1.42, 32, 12, Math.PI * 0.2, Math.PI * 0.6, Math.PI * 0.18, Math.PI * 0.26), mat("#22303f", 0.15, { metalness: 0.3 }))); parab.scale.set(1.0, 1.28, 0.93); parab.rotation.y = Math.PI / 2 + Math.PI; parab.position.set(-6.5, 1.0, 0); cuerpo.add(parab);
  for (const z of [-0.8, 0.8]) { const faro = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 10), new THREE.MeshStandardMaterial({ color: "#fff8d8", emissive: "#fff2b0", emissiveIntensity: 1.2 })); faro.position.set(-7.75, 0.0, z); cuerpo.add(faro); }
  for (const x of [-4.2, 4.2]) { const bog = caja(2.6, 0.5, 2.2, mat("#2b2f36", 0.6), 0.05); bog.position.set(x, -1.0, 0); cuerpo.add(bog); for (const xx of [-0.75, 0.75]) for (const z of [-1.0, 1.0]) { const r = cilindro(0.32, 0.32, 0.12, mat("#3a3f46", 0.4, { metalness: 0.6 }), 20); r.rotation.x = Math.PI / 2; r.position.set(x + xx, -1.05, z); cuerpo.add(r); } }
  const pant = caja(1.2, 0.6, 0.05, mat("#14213d", 0.4), 0.02); pant.position.set(-5.4, 2.4, 1.31); cuerpo.add(pant);
  g.userData.actualizar = (dt, dur = 3.2) => { const k = Math.min(1, Math.max(0, dt / dur)); cuerpo.position.x = Math.pow(1 - k, 3) * 22; };
  return g;
}

// Panel de salidas con letras que giran (estilo paleta). filas = [{texto}], userData.actualizar(t, tTitulo, tFilas[])
export function panelSalidas(titulo = "PENSIONES DESDE FEB 2021", filas = [], alto = 2.55) {
  const g = new THREE.Group(), negro = mat("#1b1f26", 0.5, { metalness: 0.3 });
  for (const x of [-1.15, 1.15]) { const p = cilindro(0.06, 0.06, alto - 0.75, negro, 10); p.position.set(x, (alto - 0.75) / 2, 0); g.add(p); }
  const marcoP = caja(2.9, 2.0, 0.2, negro, 0.05); marcoP.position.y = alto; g.add(marcoP);
  const ALF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let ultimo = "";
  const L = lienzo(1024, 700, (ctx, w, h, estado) => {
    ctx.fillStyle = "#0e1116"; ctx.fillRect(0, 0, w, h);
    const fila = (y, alto, texto, k, color, semilla) => {
      const n = Math.max(texto.length, 1), cw = Math.min(56, (w - 80) / n), x0 = 40;
      ctx.font = `800 ${alto * 0.62}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (let i = 0; i < n; i++) {
        const x = x0 + i * cw;
        ctx.fillStyle = "#1d232c"; ctx.fillRect(x + 2, y, cw - 4, alto); ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(x + 2, y + alto / 2 - 1, cw - 4, 2);
        if (k <= 0) continue;
        const fijo = k >= 1 || i < Math.floor(k * n * 1.3);
        const ch = texto[i] === " " ? " " : fijo ? texto[i] : ALF[(Math.floor(k * 40) * 7 + i * 13 + semilla) % ALF.length];
        ctx.fillStyle = color; ctx.fillText(ch, x + cw / 2, y + alto / 2 + 3);
      }
    };
    fila(40, 92, estado?.titulo || "", estado?.kt ?? 1, "#ffc94a", 3);
    ctx.fillStyle = "#2b333e"; ctx.fillRect(30, 150, w - 60, 4);
    (estado?.filas || []).forEach((f, j) => {
      const y = 200 + j * 160; fila(y, 110, f.texto, f.k, "#ffffff", j * 5);
      if (f.k >= 1) { ctx.fillStyle = "#2fa36b"; ctx.beginPath(); ctx.arc(w - 80, y + 55, 42, 0, 7); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 12; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(w - 100, y + 56); ctx.lineTo(w - 86, y + 72); ctx.lineTo(w - 60, y + 38); ctx.stroke(); }
    });
  });
  const pantalla = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.85), new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.4, emissive: "#ffffff", emissiveMap: L.tex, emissiveIntensity: 0.55 })); pantalla.position.set(0, alto, 0.105); g.add(pantalla);
  g.userData.actualizar = (t, tTitulo = -99, tFilas = []) => {
    const q = (x) => Math.round(Math.min(1, Math.max(0, x)) * 24) / 24;
    const est = { titulo, kt: q((t - tTitulo) / 0.7), filas: filas.map((f, j) => ({ texto: f.texto, k: q((t - (tFilas[j] ?? 99)) / 0.6) })) };
    const clave = JSON.stringify(est); if (clave !== ultimo) { ultimo = clave; L.redibujar(est); }
  };
  return g;
}

// Maleta con asa (cuelga de la mano izquierda)
export function maleta() {
  const g = new THREE.Group();
  const cuerpo = caja(0.8, 0.6, 0.28, mat("#8a4b2e", 0.55), 0.06); cuerpo.position.y = -0.42; g.add(cuerpo);
  for (const x of [-0.22, 0.22]) { const c = caja(0.06, 0.62, 0.3, mat("#5a3420", 0.6), 0.01); c.position.set(x, -0.42, 0); g.add(c); }
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 8, 16, Math.PI), mat("#3a2418", 0.5)); asa.position.y = -0.12; g.add(asa);
  const pegat = new THREE.Mesh(new THREE.CircleGeometry(0.09, 20), mat("#ffc94a", 0.6)); pegat.position.set(-0.08, -0.36, 0.145); g.add(pegat);
  return g;
}

// ---------- Ventanilla de la Seguridad Social: mostrador con mampara, letrero, pantalla de turnos y sillas de espera ----------
export function ventanilla() {
  const g = new THREE.Group();
  const terr = texRuido("#d8dde2", 1024, 1024, 26000, 61, ["120,130,140", "255,255,255", "70,90,120"], 0.12); terr.tex.wrapS = terr.tex.wrapT = THREE.RepeatWrapping; terr.tex.repeat.set(6, 6);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshStandardMaterial({ map: terr.tex, roughness: 0.4 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), mat("#eef2f5", 0.9)); pared.position.set(0, 7, -3.6); pared.receiveShadow = true; g.add(pared);
  const franja = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.35), mat("#1f5fa8", 0.6)); franja.position.set(0, 1.1, -3.58); g.add(franja);
  const franja2 = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.12), mat("#ffc94a", 0.6)); franja2.position.set(0, 1.4, -3.58); g.add(franja2);
  // Letrero
  const let1 = rotulo("SEGURIDAD SOCIAL", { fondo: "#1f5fa8", color: "#ffffff", tam: 112 });
  // Letrero encima de la mampara (más bajo, para que no quede detrás de los textos del reel)
  const cart = new THREE.Mesh(new THREE.PlaneGeometry(3.9, 0.76), new THREE.MeshStandardMaterial({ map: let1.tex, roughness: 0.5 })); cart.position.set(0, 3.62, -1.52); g.add(cart);
  const cartF = caja(4.0, 0.84, 0.06, mat("#14213d", 0.5), 0.02); cartF.position.set(0, 3.62, -1.57); g.add(cartF);
  // Mostrador
  const blanco = mat("#f7f7f4", 0.5), azul = mat("#1f5fa8", 0.55);
  const most = caja(7.5, 1.45, 0.9, blanco, 0.04); most.position.set(0, 0.725, -1.4); g.add(most);
  const frente = caja(7.52, 0.3, 0.92, azul, 0.02); frente.position.set(0, 0.25, -1.4); g.add(frente);
  const enc = caja(7.7, 0.08, 1.05, mat("#b98a5a", 0.5), 0.02); enc.position.set(0, 1.49, -1.4); g.add(enc);
  const rot = rotulo("ATENCIÓN AL PÚBLICO", { fondo: "#f7f7f4", color: "#1f5fa8", tam: 96, w: 1024, h: 160 });
  const rp = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.4), new THREE.MeshStandardMaterial({ map: rot.tex, roughness: 0.5 })); rp.position.set(0, 0.95, -0.94); g.add(rp);
  // Mampara de cristal con marco de aluminio y hueco para hablar
  const alu = mat("#c9d0d6", 0.3, { metalness: 0.7 });
  const cristal = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 1.5), new THREE.MeshStandardMaterial({ color: "#dff1ff", roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.16, depthWrite: false })); cristal.position.set(0, 2.45, -1.55); g.add(cristal);
  for (const x of [-3.7, -1.25, 1.25, 3.7]) { const p = caja(0.06, 1.5, 0.06, alu, 0.01); p.position.set(x, 2.45, -1.55); g.add(p); }
  const tra = caja(7.5, 0.06, 0.06, alu, 0.01); tra.position.set(0, 3.2, -1.55); g.add(tra);
  // Números de ventanilla
  for (const [x, n] of [[-2.5, "1"], [0, "2"], [2.5, "3"]]) { const l = rotulo(n, { w: 128, h: 128, fondo: "#ffc94a", color: "#14213d", tam: 100 }); const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshStandardMaterial({ map: l.tex, roughness: 0.5 })); pl.position.set(x + 0.9, 2.95, -1.53); g.add(pl); }
  // Sillas de espera
  const sillaE = () => { const s = new THREE.Group(); const as = caja(0.6, 0.08, 0.55, azul, 0.03); as.position.y = 0.5; s.add(as); const re = caja(0.6, 0.6, 0.07, azul, 0.03); re.position.set(0, 0.85, -0.26); re.rotation.x = -0.1; s.add(re); return s; };
  const fila = new THREE.Group(); fila.position.set(-4.6, 0, 0.6); fila.rotation.y = Math.PI / 2; g.add(fila);
  const barra = caja(2.3, 0.06, 0.1, alu, 0.02); barra.position.y = 0.4; fila.add(barra);
  for (const x of [-0.7, 0, 0.7]) { const s = sillaE(); s.position.x = x; fila.add(s); }
  for (const x of [-1.0, 1.0]) { const p = caja(0.08, 0.4, 0.5, alu, 0.02); p.position.set(x, 0.2, 0); fila.add(p); }
  // Planta y expositor de folletos
  const pl = planta(azar(9)); pl.position.set(4.6, 0, -2.6); pl.scale.setScalar(1.3); g.add(pl);
  const expo = new THREE.Group(); expo.position.set(-4.4, 0, -2.6); g.add(expo);
  const ex = caja(0.9, 1.6, 0.35, alu, 0.03); ex.position.y = 0.8; expo.add(ex);
  for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) { const f = caja(0.36, 0.42, 0.03, mat(["#1f5fa8", "#ffc94a", "#2fa36b"][(k + j) % 3], 0.6), 0.01); f.position.set(-0.2 + j * 0.4, 0.45 + k * 0.5, 0.19); f.rotation.x = -0.2; expo.add(f); }
  const luz = new THREE.PointLight("#ffffff", 7, 14, 1.4); luz.position.set(0, 5, 2); g.add(luz);
  return g;
}

// Pantalla de turnos: «TURNO» y el número, que cambia (con un parpadeo) en userData.poner(k)
export function pantallaTurno(de = "A-037", a = "A-038") {
  const g = new THREE.Group();
  const marcoT = caja(1.7, 0.95, 0.14, mat("#1b1f26", 0.4), 0.04); g.add(marcoT);
  const L = lienzo(512, 256, (ctx, w, h, num = de, on = true) => { ctx.fillStyle = "#0b0d10"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#ffc94a"; ctx.font = `800 54px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("TURNO", w / 2, 52); if (on) { ctx.fillStyle = "#ff5a4a"; ctx.font = `900 120px ${FUENTE}`; ctx.fillText(num, w / 2, 160); } });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.8), new THREE.MeshStandardMaterial({ map: L.tex, emissive: "#ffffff", emissiveMap: L.tex, emissiveIntensity: 0.7, roughness: 0.4 })); p.position.z = 0.075; g.add(p);
  let ult = "";
  g.userData.poner = (dt) => { const num = dt < 0 ? de : a, on = dt < 0 || dt > 0.9 || Math.floor(dt / 0.15) % 2 === 0; const k = num + on; if (k !== ult) { ult = k; L.redibujar(num, on); } };
  return g;
}

// Solicitud en papel (en la mano): «SOLICITUD · Complemento por hijos» con casillas
export function solicitud(sub = "Complemento por hijos", titulo = "SOLICITUD", color = "#1f5fa8") {
  const g = new THREE.Group();
  const L = lienzo(420, 560, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = color; ctx.fillRect(0, 0, w, 90); ctx.fillStyle = "#ffffff"; ctx.font = `900 ${titulo.length > 10 ? 40 : 52}px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(titulo, w / 2, 48); ctx.fillStyle = "#14213d"; ctx.font = `800 32px ${FUENTE}`; ctx.fillText(sub, w / 2, 130); ctx.textAlign = "left"; for (let k = 0; k < 4; k++) { const y = 190 + k * 80; ctx.strokeStyle = "#14213d"; ctx.lineWidth = 4; ctx.strokeRect(36, y, 40, 40); ctx.fillStyle = "#c9ced4"; ctx.fillRect(96, y + 14, 270, 12); if (k < 3) { ctx.strokeStyle = "#2fa36b"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(42, y + 20); ctx.lineTo(54, y + 34); ctx.lineTo(72, y + 6); ctx.stroke(); } } });
  const hoja = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.01), [mat("#ffffff"), mat("#ffffff"), mat("#ffffff"), mat("#ffffff"), new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.8 }), mat("#f4f1ea")]); hoja.castShadow = true; g.add(hoja);
  return g;
}

// =====================================================================================================
// 19-12-2026 · Vender casa con más de 65: calle con el piso en venta, notaría, plaza de pueblo y piso de mudanza.
// Atrezo: cartel «SE VENDE» que pasa a «VENDIDO», llaves, saco de dinero, DNI, tres calendarios de «años»,
// señal de prohibido, letrero, caja de cartón y recibo (solicitud con otro título).
// =====================================================================================================
function cieloCalle(atardecer) {
  return lienzo(2048, 1024, (ctx, w, h) => {
    const gr = ctx.createLinearGradient(0, 0, 0, h);
    if (atardecer) { gr.addColorStop(0, "#41558f"); gr.addColorStop(0.5, "#e9897a"); gr.addColorStop(1, "#ffd59a"); }
    else { gr.addColorStop(0, "#6aa9e0"); gr.addColorStop(0.6, "#c4e0f5"); gr.addColorStop(1, "#eef6fb"); }
    ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = atardecer ? "rgba(255,206,186,0.75)" : "rgba(255,255,255,0.9)";
    for (const [x, y, s] of [[280, 240, 70], [360, 220, 90], [450, 250, 60], [1220, 170, 80], [1310, 150, 100], [1400, 185, 70], [1760, 300, 55], [1820, 288, 70]]) { ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
  });
}
const estuco = (base, s, rep = 4) => { const t = texRuido(base, 512, 512, 16000, s, ["120,100,80", "255,255,255"], 0.06); t.tex.wrapS = t.tex.wrapT = THREE.RepeatWrapping; t.tex.repeat.set(rep, rep); return new THREE.MeshStandardMaterial({ map: t.tex, roughness: 0.92 }); };
const hierroForja = () => mat("#23262b", 0.45, { metalness: 0.6 });

// ---------- Calle: edificio de tres plantas con portal, balcones de forja, reja, farola y árbol ----------
export function calle() {
  const g = new THREE.Group(), r = azar(71), ZF = -3.6;
  const bald = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#bdb5a8"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128, y = j * 128; ctx.fillStyle = "#d6cfc3"; ctx.fillRect(x + 3, y + 3, 122, 122); ctx.fillStyle = "#c4bcaf"; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) { ctx.beginPath(); ctx.arc(x + 16 + a * 32, y + 16 + b * 32, 9, 0, 7); ctx.fill(); } } });
  bald.tex.wrapS = bald.tex.wrapT = THREE.RepeatWrapping; bald.tex.repeat.set(30, 3.5);
  const acera = new THREE.Mesh(new THREE.PlaneGeometry(60, 7), new THREE.MeshStandardMaterial({ map: bald.tex, roughness: 0.85 })); acera.rotation.x = -Math.PI / 2; acera.position.z = -0.1; acera.receiveShadow = true; g.add(acera);
  const bord = caja(60, 0.22, 0.3, mat("#9a9890", 0.8), 0.03); bord.position.set(0, -0.1, 3.4); g.add(bord);
  const asf = texRuido("#55585e", 512, 512, 18000, 73, ["20,20,20", "200,200,200"], 0.12); asf.tex.wrapS = asf.tex.wrapT = THREE.RepeatWrapping; asf.tex.repeat.set(20, 8);
  const calz = new THREE.Mesh(new THREE.PlaneGeometry(60, 24), new THREE.MeshStandardMaterial({ map: asf.tex, roughness: 0.95 })); calz.rotation.x = -Math.PI / 2; calz.position.set(0, -0.2, 15.5); calz.receiveShadow = true; g.add(calz);
  for (let z = 4.2; z < 11; z += 0.9) { const fr = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.45), mat("#f4f4f0", 0.7)); fr.rotation.x = -Math.PI / 2; fr.position.set(0, -0.19, z); g.add(fr); }
  // Fachadas: la del piso (crema) y las vecinas (azul y teja)
  const crema = estuco("#efdcb8", 5), blancoP = mat("#f4efe4", 0.7);
  for (const [x0, x1, m, alto] of [[-14, -4, estuco("#a9c0cf", 3), 9.2], [-4, 4, crema, 10], [4, 14, estuco("#d98a63", 7), 9.2]]) {
    const ancho = x1 - x0, cx = (x0 + x1) / 2;
    const muro = caja(ancho, alto, 0.4, m, 0.01); muro.position.set(cx, alto / 2, ZF - 0.2); g.add(muro);
    const zoc = caja(ancho, 0.9, 0.5, mat("#8f8b84", 0.85), 0.02); zoc.position.set(cx, 0.45, ZF - 0.15); g.add(zoc);
    for (const y of [3.05, 6.15]) { const imp = caja(ancho, 0.16, 0.55, blancoP, 0.02); imp.position.set(cx, y, ZF - 0.12); g.add(imp); }
    const corn = caja(ancho + 0.1, 0.35, 0.8, blancoP, 0.03); corn.position.set(cx, alto, ZF); g.add(corn);
  }
  // Portal de madera con cristales y número
  const madera = mat("#6b3f24", 0.55), laton = mat("#d9b45a", 0.3, { metalness: 0.8 });
  const portal = new THREE.Group(); portal.position.set(-1.5, 0, ZF); g.add(portal);
  const marco = caja(1.9, 2.95, 0.2, mat("#e9e2d3", 0.7), 0.03); marco.position.set(0, 1.475, 0.05); portal.add(marco);
  for (const s of [-1, 1]) {
    const hoja = caja(0.74, 2.6, 0.12, madera, 0.03); hoja.position.set(0.38 * s, 1.32, 0.16); portal.add(hoja);
    const cr = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.95), mat("#2b3c50", 0.15, { metalness: 0.3 })); cr.position.set(0.38 * s, 1.8, 0.225); portal.add(cr);
    const cuar = caja(0.5, 0.6, 0.04, mat("#5a321c", 0.6), 0.02); cuar.position.set(0.38 * s, 0.62, 0.23); portal.add(cuar);
    const pomo = esferaS(0.05, laton); pomo.position.set(0.1 * s, 1.25, 0.25); portal.add(pomo);
  }
  const num = rotulo("12", { w: 256, h: 256, fondo: "#1f5fa8", color: "#ffffff", tam: 170, borde: "#ffffff" });
  const pn = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshStandardMaterial({ map: num.tex, roughness: 0.5 })); pn.position.set(0, 2.78, 0.16); portal.add(pn);
  const aplique = esferaS(0.12, new THREE.MeshStandardMaterial({ color: "#fff4d0", emissive: "#ffe39a", emissiveIntensity: 0.5 })); aplique.position.set(1.15, 2.5, 0.25); portal.add(aplique);
  // Ventanas bajas con reja
  const ventanaBaja = (x) => {
    const v = new THREE.Group(); v.position.set(x, 0, ZF); g.add(v);
    const hueco = caja(1.4, 1.7, 0.1, mat("#2b3c50", 0.2, { metalness: 0.3 }), 0.01); hueco.position.set(0, 1.85, 0.02); v.add(hueco);
    const visillo = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.8), mat("#f4efe4", 0.9)); visillo.position.set(0, 1.45, 0.08); v.add(visillo);
    const alf = caja(1.6, 0.1, 0.3, blancoP, 0.02); alf.position.set(0, 0.97, 0.12); v.add(alf);
    const hi = hierroForja();
    for (let k = 0; k < 7; k++) { const b = cilindro(0.018, 0.018, 1.75, hi, 6); b.position.set(-0.6 + k * 0.2, 1.88, 0.24); v.add(b); }
    for (const y of [1.05, 2.72]) { const tr = caja(1.45, 0.05, 0.05, hi, 0.01); tr.position.set(0, y, 0.24); v.add(tr); }
  };
  ventanaBaja(1.5); ventanaBaja(-5.4); ventanaBaja(5.6);
  // Balcones de forja con persiana verde y macetas de geranios
  const pers = lienzo(128, 256, (ctx, w, h) => { ctx.fillStyle = "#3f7a5a"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(0,0,0,0.25)"; for (let y = 0; y < h; y += 10) ctx.fillRect(0, y, w, 3); });
  const mPers = new THREE.MeshStandardMaterial({ map: pers.tex, roughness: 0.7 });
  const balcon = (x, y, macetas) => {
    const b = new THREE.Group(); b.position.set(x, y, ZF); g.add(b);
    const pu = caja(1.2, 2.3, 0.08, mat("#2b3c50", 0.2, { metalness: 0.3 }), 0.01); pu.position.set(0, 1.25, 0.02); b.add(pu);
    const pe = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.0), mPers); pe.position.set(0, 1.9, 0.07); b.add(pe);
    const din = caja(1.4, 0.12, 0.14, blancoP, 0.02); din.position.set(0, 2.45, 0.05); b.add(din);
    const losa = caja(1.9, 0.14, 0.7, mat("#e9e2d3", 0.7), 0.02); losa.position.set(0, 0.07, 0.35); b.add(losa);
    const hi = hierroForja();
    const pas = caja(1.9, 0.06, 0.06, hi, 0.01); pas.position.set(0, 1.05, 0.68); b.add(pas);
    for (let k = 0; k <= 12; k++) { const bb = cilindro(0.014, 0.014, 0.9, hi, 6); bb.position.set(-0.93 + k * 0.155, 0.6, 0.68); b.add(bb); }
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const bb = cilindro(0.014, 0.014, 0.9, hi, 6); bb.position.set(0.93 * s, 0.6, 0.14 + k * 0.18); b.add(bb); }
    if (macetas) for (const s of [-0.6, 0.55]) { const mac = cilindro(0.13, 0.1, 0.22, mat("#b8643c", 0.7), 14); mac.position.set(s, 0.25, 0.45); b.add(mac); for (let k = 0; k < 6; k++) { const fl = esferaS(0.06, mat(k % 2 ? "#e0414f" : "#3f8a3a", 0.7)); fl.position.set(s + (r() - 0.5) * 0.22, 0.42 + r() * 0.12, 0.45 + (r() - 0.5) * 0.15); b.add(fl); } }
  };
  for (const y of [3.13, 6.23]) { balcon(-1.6, y, y < 4); balcon(1.6, y, y > 4); for (const x of [-6.2, -9.6, 6.2, 9.6]) balcon(x, y, false); }
  // Panadería en la casa de al lado
  const pan = rotulo("PANADERÍA", { fondo: "#7a3b22", color: "#ffe2a8", tam: 120 });
  const pp = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshStandardMaterial({ map: pan.tex, roughness: 0.6 })); pp.position.set(8.4, 2.75, ZF + 0.02); g.add(pp);
  // Farola fernandina y árbol en su alcorque
  const negro = mat("#1f2328", 0.4, { metalness: 0.6 });
  const far = new THREE.Group(); far.position.set(-2.9, 0, -2.2); g.add(far);
  const bas = cilindro(0.16, 0.22, 0.6, negro, 14); bas.position.y = 0.3; far.add(bas);
  const fus = cilindro(0.07, 0.1, 3.6, negro, 12); fus.position.y = 2.3; far.add(fus);
  const farol = cilindro(0.3, 0.16, 0.6, new THREE.MeshStandardMaterial({ color: "#fff4d0", emissive: "#ffe39a", emissiveIntensity: 0.4, roughness: 0.3 }), 6); farol.position.y = 4.45; far.add(farol);
  const tapa = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.3, 6), negro); tapa.position.y = 4.9; far.add(tapa);
  const arb = arbol(azar(77), 3.4); arb.position.set(3.3, 0, -2.3); g.add(arb);
  const alc = caja(1.2, 0.08, 1.2, mat("#6b5a48", 0.95), 0.02); alc.position.set(3.3, 0.02, -2.3); g.add(alc);
  // Cielo (día / atardecer)
  const dia = cieloCalle(false), tarde = cieloCalle(true);
  const mCielo = new THREE.MeshBasicMaterial({ map: dia.tex, fog: false });
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(90, 40), mCielo); cielo.position.set(0, 14, -30); g.add(cielo);
  g.add(new THREE.HemisphereLight("#fff6e0", "#c9bfae", 0.25));
  const tardeLuz = new THREE.PointLight("#ff9a5a", 0, 30, 1.2); tardeLuz.position.set(4, 6, 6); g.add(tardeLuz);
  g.userData.tonoBase = ["dia"];
  g.userData.tono = (modo) => { const t = modo === "atardecer"; mCielo.map = t ? tarde.tex : dia.tex; crema.color.set(t ? "#ffd2b0" : "#ffffff"); tardeLuz.intensity = t ? 26 : 0; };
  return g;
}

// Cartel «SE VENDE» colgado; userData.actualizar(dt): con dt >= 0 se le pega una banda roja de «VENDIDO»
export function cartelVenta() {
  const g = new THREE.Group();
  let ult = -1;
  const L = lienzo(1024, 560, (ctx, w, h, k = 0) => {
    ctx.fillStyle = "#ffd93b"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#d62828"; ctx.lineWidth = 22; ctx.strokeRect(18, 18, w - 36, h - 36);
    ctx.fillStyle = "#d62828"; ctx.font = `900 210px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("SE VENDE", w / 2, h * 0.42);
    ctx.fillStyle = "#14213d"; ctx.font = `800 64px ${FUENTE}`; ctx.fillText("Razón: portería", w / 2, h * 0.78);
    if (k > 0) {
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(-0.22); const s = 0.6 + 0.4 * k; ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 1.5);
      ctx.fillStyle = "#1f9d6b"; ctx.fillRect(-560, -105, 1120, 210); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 12; ctx.strokeRect(-545, -90, 1090, 180);
      ctx.fillStyle = "#ffffff"; ctx.font = `900 170px ${FUENTE}`; ctx.fillText("VENDIDO", 0, 10); ctx.restore();
    }
  });
  const pl = caja(1.6, 0.88, 0.03, [mat("#ffd93b"), mat("#ffd93b"), mat("#ffd93b"), mat("#ffd93b"), new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.6 }), mat("#e9c62a")], 0.01); g.add(pl);
  for (const s of [-1, 1]) { const cu = cilindro(0.008, 0.008, 0.5, mat("#3a3f46", 0.6), 5); cu.position.set(0.7 * s, 0.6, -0.02); cu.rotation.z = 0.25 * s; g.add(cu); }
  g.userData.actualizar = (dt) => { const k = dt < 0 ? 0 : Math.round(Math.min(1, dt / 0.35) * 12) / 12; if (k !== ult) { ult = k; L.redibujar(k); } };
  return g;
}

// Llavero con dos llaves doradas y etiqueta «PISO» (va en la mano derecha)
export function llaves() {
  const g = new THREE.Group(), oro = mat("#e2b84a", 0.25, { metalness: 0.85 }), plata = mat("#c9ced4", 0.25, { metalness: 0.85 });
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 8, 24), plata); g.add(aro);
  for (const [a, l] of [[-0.35, 0.34], [0.3, 0.28]]) {
    const ll = new THREE.Group(); ll.rotation.z = a; g.add(ll);
    const ojo = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.022, 8, 20), oro); ojo.position.y = -0.14; ll.add(ojo);
    const cana = cilindro(0.022, 0.022, l, oro, 8); cana.position.y = -0.2 - l / 2; ll.add(cana);
    for (let k = 0; k < 3; k++) { const d = caja(0.06, 0.035, 0.02, oro, 0.005); d.position.set(0.04, -0.28 - l + 0.1 + k * 0.06, 0); ll.add(d); }
  }
  const et = rotulo("PISO", { w: 256, h: 128, fondo: "#e05a4a", color: "#ffffff", tam: 90 });
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.13), new THREE.MeshStandardMaterial({ map: et.tex, roughness: 0.6, side: THREE.DoubleSide })); tag.position.set(0, 0.17, 0); g.add(tag);
  return g;
}

// ---------- Notaría: suelo de madera, pared verde con zócalo, librería de leyes, mesa con lámpara de banquero ----------
function lomos(semilla) {
  const r = azar(semilla);
  return lienzo(1024, 160, (ctx, w, h) => {
    ctx.fillStyle = "#2a1a10"; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; ) { const an = 22 + r() * 22, al = h * (0.72 + r() * 0.26); const c = ["#6b1f2a", "#1f3a5f", "#2f5a3a", "#7a5a2a", "#3a2a4a", "#8a2f2a"][(r() * 6) | 0];
      ctx.fillStyle = c; ctx.fillRect(x, h - al, an - 2, al); ctx.fillStyle = "#d9b45a"; ctx.fillRect(x + 2, h - al + 12, an - 6, 4); ctx.fillRect(x + 2, h - 22, an - 6, 4); ctx.fillRect(x + an / 2 - 5, h - al + 30, 8, 14); x += an; if (r() < 0.06) x += 30; }
  });
}
export function notaria() {
  const g = new THREE.Group(), ZP = -3.4;
  const md = texMadera(1024, 1024, 10, "#7a4e2d"); md.tex.wrapS = md.tex.wrapT = THREE.RepeatWrapping; md.tex.repeat.set(4, 4);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshStandardMaterial({ map: md.tex, roughness: 0.45 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  const alf = lienzo(1024, 640, (ctx, w, h) => { ctx.fillStyle = "#6b1f2a"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#d9b45a"; ctx.lineWidth = 16; ctx.strokeRect(36, 36, w - 72, h - 72); ctx.strokeStyle = "#1f3a5f"; ctx.lineWidth = 30; ctx.strokeRect(80, 80, w - 160, h - 160); ctx.fillStyle = "#d9b45a"; ctx.beginPath(); ctx.ellipse(w / 2, h / 2, 170, 110, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#6b1f2a"; ctx.beginPath(); ctx.ellipse(w / 2, h / 2, 120, 70, 0, 0, 7); ctx.fill(); });
  const al = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4), new THREE.MeshStandardMaterial({ map: alf.tex, roughness: 0.95 })); al.rotation.x = -Math.PI / 2; al.position.set(0, 0.006, 0.4); al.receiveShadow = true; g.add(al);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), mat("#2f4f43", 0.9)); pared.position.set(0, 7, ZP); pared.receiveShadow = true; g.add(pared);
  const zocM = new THREE.MeshStandardMaterial({ map: texMadera(512, 512, 6, "#5a341d").tex, roughness: 0.5 });
  const zoc = caja(30, 1.2, 0.1, zocM, 0.01); zoc.position.set(0, 0.6, ZP + 0.05); g.add(zoc);
  const dorado = mat("#c9a35a", 0.35, { metalness: 0.5 });
  const mol = caja(30, 0.08, 0.14, dorado, 0.01); mol.position.set(0, 1.22, ZP + 0.07); g.add(mol);
  // Librería
  const mLib = mat("#4a2a16", 0.55), lib = new THREE.Group(); lib.position.set(0, 0, ZP + 0.35); g.add(lib);
  for (const x of [-2.9, 2.9]) { const lat = caja(0.14, 4.7, 0.62, mLib, 0.02); lat.position.set(x, 2.35, 0); lib.add(lat); }
  const fondoL = caja(5.8, 4.7, 0.05, mat("#2a1a10", 0.8), 0.01); fondoL.position.set(0, 2.35, -0.28); lib.add(fondoL);
  for (const y of [1.1, 1.95, 2.8, 3.65, 4.6]) { const es = caja(5.7, 0.08, 0.6, mLib, 0.01); es.position.set(0, y, 0); lib.add(es); }
  [1.15, 2.0, 2.85, 3.7].forEach((y, i) => { const fila = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.78), new THREE.MeshStandardMaterial({ map: lomos(101 + i * 7).tex, roughness: 0.6 })); fila.position.set(0, y + 0.4, 0.05); lib.add(fila); });
  for (const x of [-2.1, -0.7, 0.7, 2.1]) { const pu = caja(1.32, 0.95, 0.06, mLib, 0.02); pu.position.set(x, 0.55, 0.3); lib.add(pu); const ti = esferaS(0.035, dorado); ti.position.set(x + (x < 0 ? 0.5 : -0.5), 0.6, 0.35); lib.add(ti); }
  // Cuadros a los lados y reloj de pie
  for (const x of [-4.1, 4.1]) { const mc = caja(1.1, 1.4, 0.08, dorado, 0.02); mc.position.set(x, 3.0, ZP + 0.05); g.add(mc); const lam = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshStandardMaterial({ map: texFoto(x < 0 ? 4 : 5).tex, roughness: 0.6 })); lam.position.set(x, 3.0, ZP + 0.1); g.add(lam); }
  const rel = new THREE.Group(); rel.position.set(-4.3, 0, ZP + 0.4); g.add(rel);
  const cajR = caja(0.8, 3.4, 0.5, mat("#5a321c", 0.45), 0.04); cajR.position.y = 1.7; rel.add(cajR);
  const esf = new THREE.Mesh(new THREE.CircleGeometry(0.3, 32), mat("#f4ecd8", 0.5)); esf.position.set(0, 2.8, 0.26); rel.add(esf);
  const pend = cilindro(0.1, 0.1, 0.03, dorado, 24); pend.rotation.x = Math.PI / 2; pend.position.set(0, 1.3, 0.26); rel.add(pend);
  const pl = planta(azar(19)); pl.position.set(4.2, 0, -2.4); pl.scale.setScalar(1.3); g.add(pl);
  // Sillón de la notaria, mesa de despacho y lo que hay encima
  const sillon = new THREE.Group(); sillon.position.set(0.35, 0, -2.55); g.add(sillon);
  const cuero = mat("#5a2e1c", 0.45);
  const resp = caja(1.3, 1.8, 0.3, cuero, 0.12); resp.position.set(0, 1.9, -0.1); sillon.add(resp);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const bt = esferaS(0.035, mat("#3a1a0e", 0.4)); bt.position.set(-0.4 + i * 0.4, 1.5 + j * 0.4, 0.06); sillon.add(bt); }
  const mesa = new THREE.Group(); mesa.position.set(0, 0, -1.2); g.add(mesa);
  const mM = mat("#5a321c", 0.4);
  const tab = caja(3.8, 0.1, 1.4, mM, 0.03); tab.position.y = 1.32; mesa.add(tab);
  const tapete = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 1.0), mat("#2f5a3a", 0.75)); tapete.rotation.x = -Math.PI / 2; tapete.position.set(0, 1.375, 0); mesa.add(tapete);
  const fal = caja(3.7, 1.2, 0.08, mM, 0.02); fal.position.set(0, 0.68, 0.62); mesa.add(fal);
  for (const x of [-1.2, 0, 1.2]) { const cu = caja(1.0, 0.8, 0.04, mat("#6b3f24", 0.45), 0.02); cu.position.set(x, 0.68, 0.67); mesa.add(cu); }
  for (const x of [-1.8, 1.8]) { const pa = caja(0.16, 1.27, 1.3, mM, 0.02); pa.position.set(x, 0.635, 0); mesa.add(pa); }
  const placa = rotulo("NOTARÍA", { w: 768, h: 160, fondo: "#c9a35a", color: "#2a1a10", tam: 110 });
  const pla = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.24), new THREE.MeshStandardMaterial({ map: placa.tex, roughness: 0.3, metalness: 0.4 })); pla.position.set(0, 1.0, 0.7); mesa.add(pla);
  // Lámpara de banquero
  const lamp = new THREE.Group(); lamp.position.set(-1.35, 1.37, -0.25); mesa.add(lamp);
  const pie = cilindro(0.16, 0.18, 0.06, dorado, 20); pie.position.y = 0.03; lamp.add(pie);
  const vara = cilindro(0.025, 0.025, 0.5, dorado, 8); vara.position.y = 0.3; lamp.add(vara);
  const pant = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.7, 24, 1, false, 0, Math.PI), new THREE.MeshStandardMaterial({ color: "#1f6b4a", roughness: 0.2, emissive: "#0f5a3a", emissiveIntensity: 0.4, side: THREE.DoubleSide }))); pant.rotation.z = Math.PI / 2; pant.rotation.y = Math.PI / 2; pant.position.y = 0.6; lamp.add(pant);
  const bomb = new THREE.PointLight("#ffdca0", 3, 4, 1.5); bomb.position.y = 0.45; lamp.add(bomb);
  // Escritura de compraventa, estilográfica y tintero
  const escr = lienzo(512, 640, (ctx, w, h) => { ctx.fillStyle = "#fbf7ee"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#14213d"; ctx.font = `900 46px ${FUENTE}`; ctx.textAlign = "center"; ctx.fillText("ESCRITURA DE", w / 2, 80); ctx.fillText("COMPRAVENTA", w / 2, 134); ctx.fillStyle = "#c9ced4"; for (let y = 190; y < h - 120; y += 34) ctx.fillRect(50, y, w - 100 - ((y * 7) % 90), 10); ctx.strokeStyle = "#1f5fa8"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(300, h - 70); ctx.bezierCurveTo(330, h - 120, 360, h - 30, 400, h - 80); ctx.bezierCurveTo(420, h - 100, 440, h - 60, 470, h - 75); ctx.stroke(); });
  const papel = caja(0.75, 0.05, 0.95, [mat("#fbf7ee"), mat("#fbf7ee"), new THREE.MeshStandardMaterial({ map: escr.tex, roughness: 0.8 }), mat("#fbf7ee"), mat("#fbf7ee"), mat("#fbf7ee")], 0.005); papel.position.set(0.45, 1.4, 0.05); papel.rotation.y = -0.12; mesa.add(papel);
  const pluma = cilindro(0.025, 0.02, 0.42, mat("#14213d", 0.2, { metalness: 0.4 }), 10); pluma.rotation.z = Math.PI / 2; pluma.rotation.y = 0.5; pluma.position.set(1.05, 1.4, 0.2); mesa.add(pluma);
  const tint = cilindro(0.1, 0.12, 0.14, mat("#1d2a3a", 0.1, { metalness: 0.2 }), 16); tint.position.set(1.4, 1.44, -0.3); mesa.add(tint);
  const luz = new THREE.PointLight("#ffd9a0", 6, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  return g;
}

// Saco de dinero con «€» (sale con un bote)
export function sacoDinero() {
  const g = new THREE.Group(), tela = mat("#d9c28f", 0.95);
  const cuerpo = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.55, 32, 24), tela)); cuerpo.scale.set(1, 0.95, 0.85); cuerpo.position.y = 0.5; g.add(cuerpo);
  const cuello = cilindro(0.16, 0.24, 0.25, tela, 16); cuello.position.y = 1.05; g.add(cuello);
  const boca = sombra(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.28, 16, 1, true), tela)); boca.rotation.x = Math.PI; boca.position.y = 1.26; g.add(boca);
  const cuerda = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.03, 8, 24), mat("#8a5a2a", 0.8)); cuerda.rotation.x = Math.PI / 2; cuerda.position.y = 1.0; g.add(cuerda);
  const eu = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#1f9d6b"; ctx.font = `900 200px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("€", w / 2, h / 2 + 10); });
  const sim = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.55), new THREE.MeshStandardMaterial({ map: eu.tex, transparent: true, roughness: 0.8 })); sim.position.set(0, 0.5, 0.48); g.add(sim);
  for (let k = 0; k < 5; k++) { const mo = cilindro(0.11, 0.11, 0.03, mat("#f2c14e", 0.3, { metalness: 0.7 }), 20); mo.position.set(-0.55 + k * 0.28, 0.015 + (k % 2) * 0.03, 0.55 + (k % 3) * 0.08); g.add(mo); }
  return g;
}

// DNI de cartón grande con la cara de Luis y «67 años» (en la mano)
export function dni() {
  const g = new THREE.Group();
  const L = lienzo(860, 540, (ctx, w, h) => {
    ctx.fillStyle = "#e9f1f7"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#1f5fa8"; ctx.fillRect(0, 0, w, 96);
    ctx.fillStyle = "#ffffff"; ctx.font = `900 64px ${FUENTE}`; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText("DNI", 40, 50);
    ctx.fillStyle = "#cfe0ee"; ctx.fillRect(40, 130, 250, 320);
    ctx.fillStyle = "#c99a3e"; ctx.beginPath(); ctx.ellipse(165, 450, 110, 90, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#e8b993"; ctx.beginPath(); ctx.arc(165, 270, 80, 0, 7); ctx.fill();
    ctx.fillStyle = "#d6d2cb"; ctx.beginPath(); ctx.arc(95, 262, 26, 0, 7); ctx.arc(235, 262, 26, 0, 7); ctx.fill(); ctx.fillRect(140, 318, 50, 12);
    ctx.strokeStyle = "#2f3540"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(135, 262, 22, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(195, 262, 22, 0, 7); ctx.stroke();
    ctx.fillStyle = "#14213d"; ctx.font = `800 40px ${FUENTE}`; ctx.fillText("LUIS", 330, 160); ctx.fillStyle = "#8a9aaa"; ctx.font = `700 30px ${FUENTE}`; ctx.fillText("Nacimiento: 1959", 330, 214);
    ctx.fillStyle = "#c9ced4"; ctx.fillRect(330, 250, 380, 14); ctx.fillRect(330, 290, 300, 14);
    ctx.fillStyle = "#1f9d6b"; redondeado(ctx, 330, 340, 470, 150, 28); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.font = `900 92px ${FUENTE}`; ctx.fillText("67 años", 360, 420);
  });
  const tarj = caja(0.86, 0.54, 0.02, [mat("#e9f1f7"), mat("#e9f1f7"), mat("#e9f1f7"), mat("#e9f1f7"), new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.5 }), mat("#cfe0ee")], 0.03); g.add(tarj);
  return g;
}

// ---------- Plaza de pueblo: casas encaladas con teja, ayuntamiento con soportales, campanario y fuente ----------
export function pueblo() {
  const g = new THREE.Group(), r = azar(83), ZF = -3.8;
  const emp = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#857d70"; ctx.fillRect(0, 0, w, h); const rr = azar(85); for (let y = 0; y < h; y += 32) for (let x = -((y / 32) % 2) * 20; x < w; x += 40) { const c = new THREE.Color("#c9bfae").multiplyScalar(0.8 + rr() * 0.3); ctx.fillStyle = c.getStyle(); ctx.beginPath(); ctx.ellipse(x + 20, y + 16, 17, 13, rr(), 0, 7); ctx.fill(); } });
  emp.tex.wrapS = emp.tex.wrapT = THREE.RepeatWrapping; emp.tex.repeat.set(24, 12);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ map: emp.tex, roughness: 0.9 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 8; suelo.receiveShadow = true; g.add(suelo);
  const teja = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#a8502e"; ctx.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) { for (let x = 0; x < w; x += 32) { ctx.fillStyle = (y / 32) % 2 ? "rgba(90,30,10,0.35)" : "rgba(230,140,90,0.35)"; ctx.beginPath(); ctx.arc(x + 16, y + 32, 16, Math.PI, 0); ctx.fill(); } ctx.fillStyle = "rgba(60,20,5,0.35)"; ctx.fillRect(0, y + 30, w, 3); } });
  teja.tex.wrapS = teja.tex.wrapT = THREE.RepeatWrapping; teja.tex.repeat.set(3, 2);
  const mTeja = new THREE.MeshStandardMaterial({ map: teja.tex, roughness: 0.8 });
  const blanco = estuco("#f6f2ea", 87, 3), hi = hierroForja();
  const casa = (x, ancho, alto, cPuerta, cZoc, z = ZF) => {
    const c = new THREE.Group(); c.position.set(x, 0, z); g.add(c);
    const cu = caja(ancho, alto, 3, blanco, 0.03); cu.position.set(0, alto / 2, -1.5); c.add(cu);
    const zo = caja(ancho + 0.02, 0.6, 3.02, mat(cZoc, 0.8), 0.02); zo.position.set(0, 0.3, -1.5); c.add(zo);
    for (const s of [-1, 1]) { const ag = caja(ancho + 0.3, 0.12, 1.75, mTeja, 0.02); ag.position.set(0, alto + 0.42, -1.5 + s * 0.78); ag.rotation.x = s * 0.5; c.add(ag); }
    const pu = caja(0.95, 2.1, 0.1, mat(cPuerta, 0.5), 0.02); pu.position.set(-ancho * 0.22, 1.05, 0.02); c.add(pu);
    const ve = new THREE.Group(); ve.position.set(ancho * 0.22, 1.9, 0); c.add(ve);
    const hu = caja(0.9, 1.1, 0.08, mat("#2b3c50", 0.2, { metalness: 0.3 }), 0.01); hu.position.z = 0.02; ve.add(hu);
    const ma = caja(1.05, 1.25, 0.06, mat(cPuerta, 0.5), 0.02); ma.position.z = -0.01; ve.add(ma);
    for (let k = 0; k < 5; k++) { const b = cilindro(0.015, 0.015, 1.15, hi, 6); b.position.set(-0.36 + k * 0.18, 0, 0.16); ve.add(b); }
    // Macetas azules colgadas con geranios
    for (let k = 0; k < 3; k++) { const mx = -ancho * 0.36 + k * (ancho * 0.36), my = alto - 0.75; const mac = cilindro(0.12, 0.09, 0.2, mat("#2f6fdb", 0.5), 14); mac.position.set(mx, my, 0.14); c.add(mac); for (let j = 0; j < 5; j++) { const fl = esferaS(0.055, mat(j % 2 ? "#e0414f" : "#3f8a3a", 0.7)); fl.position.set(mx + (r() - 0.5) * 0.2, my + 0.14 + r() * 0.1, 0.16 + (r() - 0.5) * 0.12); c.add(fl); } }
    return c;
  };
  casa(-4.6, 3.4, 3.6, "#2f6b4a", "#d9a441"); casa(-1.1, 3.2, 4.0, "#1f5fa8", "#d9a441"); casa(2.4, 3.4, 3.5, "#8a3b2a", "#2f6fdb");
  // Ayuntamiento con soportales, balcón y espadaña con reloj
  const ay = new THREE.Group(); ay.position.set(7.2, 0, ZF); g.add(ay);
  const ocre = estuco("#e8c98f", 89, 3), piedra = mat("#cdbfa6", 0.85);
  const cuerpo = caja(5.2, 6.4, 3.4, ocre, 0.03); cuerpo.position.set(0, 3.2, -1.7); ay.add(cuerpo);
  for (const x of [-2.4, -0.8, 0.8, 2.4]) { const col = cilindro(0.18, 0.2, 3.3, piedra, 14); col.position.set(x, 1.65, 0.85); ay.add(col); }
  const viga = caja(5.3, 0.7, 1.8, ocre, 0.02); viga.position.set(0, 3.65, 0.1); ay.add(viga);
  const techoS = caja(5.2, 0.1, 1.8, piedra, 0.01); techoS.position.set(0, 3.28, 0.1); ay.add(techoS);
  const fondoS = caja(5.0, 3.3, 0.1, mat("#d9c39a", 0.9), 0.01); fondoS.position.set(0, 1.65, -0.75); ay.add(fondoS);
  for (const x of [-1.6, 0, 1.6]) { const pu = caja(0.9, 2.1, 0.08, mat("#5a321c", 0.5), 0.02); pu.position.set(x, 1.05, -0.68); ay.add(pu); }
  const rotA = rotulo("AYUNTAMIENTO", { fondo: "#f6efe0", color: "#7a3b22", tam: 100, borde: "#7a3b22" });
  const ra = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.62), new THREE.MeshStandardMaterial({ map: rotA.tex, roughness: 0.6 })); ra.position.set(0, 3.65, 1.01); ay.add(ra);
  for (const x of [-1.6, 0, 1.6]) { const vb = caja(0.9, 1.6, 0.08, mat("#2b3c50", 0.2, { metalness: 0.3 }), 0.01); vb.position.set(x, 5.1, 0.02); ay.add(vb); const lo = caja(1.2, 0.1, 0.5, piedra, 0.02); lo.position.set(x, 4.32, 0.25); ay.add(lo); const ba = caja(1.2, 0.05, 0.05, hi, 0.01); ba.position.set(x, 5.0, 0.48); ay.add(ba); for (let k = 0; k < 7; k++) { const b = cilindro(0.012, 0.012, 0.65, hi, 6); b.position.set(x - 0.54 + k * 0.18, 4.67, 0.48); ay.add(b); } }
  const esp = caja(2.0, 2.0, 0.5, ocre, 0.02); esp.position.set(0, 7.4, -0.2); ay.add(esp);
  const reloj = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshStandardMaterial({ map: (() => { const l = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#fbf7ee"; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2, 0, 7); ctx.fill(); ctx.strokeStyle = "#14213d"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 6, 0, 7); ctx.stroke(); ctx.lineCap = "round"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2, 50); ctx.stroke(); ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2 + 60, h / 2 + 20); ctx.stroke(); }); return l.tex; })(), roughness: 0.5 })); reloj.position.set(0, 7.4, 0.06); ay.add(reloj);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.12, 8, 20, Math.PI), ocre); arco.position.set(0, 8.4, -0.2); ay.add(arco);
  const camp = esferaS(0.22, mat("#b88a3a", 0.3, { metalness: 0.7 })); camp.scale.set(1, 1.2, 1); camp.position.set(0, 8.55, -0.2); ay.add(camp);
  // Campanario de ladrillo con nido de cigüeña al fondo
  const torre = new THREE.Group(); torre.position.set(-2.6, 0, -11); g.add(torre);
  const lad = caja(2.2, 11, 2.2, mat("#c98a5a", 0.9), 0.02); lad.position.y = 5.5; torre.add(lad);
  const cuerpoC = caja(2.0, 1.8, 2.0, mat("#d9a070", 0.85), 0.02); cuerpoC.position.y = 11.9; torre.add(cuerpoC);
  const hueco = caja(1.0, 1.2, 2.05, mat("#2a1a10", 0.9), 0.01); hueco.position.y = 11.9; torre.add(hueco);
  const nido = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.6, 0.45, 16), mat("#7a5a3a", 1)); nido.position.y = 13.05; torre.add(nido);
  const cig = esferaS(0.32, mat("#ffffff", 0.6)); cig.scale.set(1.3, 0.8, 0.8); cig.position.set(0, 13.45, 0); torre.add(cig);
  // Fuente de piedra y farol
  const fu = new THREE.Group(); fu.position.set(-3.6, 0, -0.6); g.add(fu);
  const pila = cilindro(1.0, 1.05, 0.6, piedra, 28); pila.position.y = 0.3; fu.add(pila);
  const agua = new THREE.Mesh(new THREE.CircleGeometry(0.92, 28), mat("#5aa6d6", 0.1, { metalness: 0.2 })); agua.rotation.x = -Math.PI / 2; agua.position.y = 0.58; fu.add(agua);
  const pil = cilindro(0.14, 0.18, 1.3, piedra, 12); pil.position.y = 1.1; fu.add(pil);
  const taza = cilindro(0.42, 0.2, 0.18, piedra, 20); taza.position.y = 1.8; fu.add(taza);
  g.add(cieloLejano("montes"));
  g.add(new THREE.HemisphereLight("#fff6e0", "#cdbfa6", 0.25));
  return g;
}

// Señal de prohibido (círculo rojo con barra), que sale con un bote
export function prohibido() {
  const g = new THREE.Group(), rojo = mat("#d62828", 0.4);
  const fondoP = new THREE.Mesh(new THREE.CircleGeometry(0.62, 40), new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.35, roughness: 0.5 })); g.add(fondoP);
  const aro = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.1, 14, 48), rojo)); g.add(aro);
  const barra = caja(1.22, 0.18, 0.1, rojo, 0.04); barra.rotation.z = -Math.PI / 4; g.add(barra);
  return g;
}

// Letrero sencillo (placa con texto y marco). opts: texto, fondo, color, ancho, alto
export function letrero(texto = "2ª VIVIENDA", { fondo = "#14213d", color = "#ffffff", ancho = 1.8, alto = 0.5, borde = null } = {}) {
  const g = new THREE.Group();
  const l = rotulo(texto, { w: 1024, h: Math.round((1024 * alto) / ancho), fondo, color, borde, tam: Math.round(1024 * alto / ancho * 0.6) });
  const marco = caja(ancho + 0.1, alto + 0.1, 0.06, mat("#2b2f36", 0.5), 0.02); g.add(marco);
  const cara = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto), new THREE.MeshStandardMaterial({ map: l.tex, roughness: 0.5 })); cara.position.z = 0.035; g.add(cara);
  return g;
}

// Caja de mudanza de cartón con cinta y etiqueta escrita a rotulador
export function cajaCarton(texto = "LIBROS", w = 0.9, h = 0.65, d = 0.7) {
  const g = new THREE.Group();
  const et = lienzo(512, 256, (ctx, cw, ch) => { ctx.fillStyle = "#c8a06a"; ctx.fillRect(0, 0, cw, ch); ctx.fillStyle = "rgba(255,255,255,0.15)"; ctx.fillRect(0, 0, cw, 8); ctx.fillStyle = "#1d1a18"; ctx.font = `italic 900 96px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(texto, cw / 2, ch / 2 + 6); ctx.strokeStyle = "#1d1a18"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cw * 0.22, ch * 0.78); ctx.lineTo(cw * 0.78, ch * 0.78); ctx.stroke(); });
  const carton = mat("#c8a06a", 0.9), frente = new THREE.MeshStandardMaterial({ map: et.tex, roughness: 0.9 });
  const cu = caja(w, h, d, [carton, carton, carton, carton, frente, carton], 0.015); cu.position.y = h / 2; g.add(cu);
  const cinta = new THREE.Mesh(new THREE.PlaneGeometry(0.16, d + 0.01), mat("#a8824e", 0.4)); cinta.rotation.x = -Math.PI / 2; cinta.position.set(0, h + 0.002, 0); g.add(cinta);
  const cinta2 = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.18), mat("#a8824e", 0.4)); cinta2.position.set(0, h - 0.09, d / 2 + 0.002); g.add(cinta2);
  return g;
}

// ---------- Piso de mudanza: parqué de damero, paredes blancas con marcas de cuadros, balconera y cajas ----------
export function piso() {
  const g = new THREE.Group(), ZP = -3.4;
  const par = lienzo(512, 512, (ctx, w, h) => { const rr = azar(93); const u = 128; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const hor = (i + j) % 2 === 0; for (let k = 0; k < 4; k++) { const c = new THREE.Color("#d2a878").multiplyScalar(0.86 + rr() * 0.2); ctx.fillStyle = c.getStyle(); if (hor) ctx.fillRect(i * u, j * u + k * 32, u, 31); else ctx.fillRect(i * u + k * 32, j * u, 31, u); } } ctx.fillStyle = "rgba(90,60,30,0.08)"; for (let k = 0; k < 3000; k++) ctx.fillRect(rr() * w, rr() * h, 2, 1); });
  par.tex.wrapS = par.tex.wrapT = THREE.RepeatWrapping; par.tex.repeat.set(12, 8);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshStandardMaterial({ map: par.tex, roughness: 0.4 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), mat("#e3ebe0", 0.92)); pared.position.set(0, 7, ZP); pared.receiveShadow = true; g.add(pared);
  const rod = caja(30, 0.16, 0.04, mat("#ffffff", 0.5), 0.01); rod.position.set(0, 0.08, ZP + 0.02); g.add(rod);
  // Marcas de los cuadros que ya no están, y un clavo
  for (const [x, y, w, h] of [[-2.2, 2.9, 1.0, 1.3], [-0.9, 3.2, 0.7, 0.9], [-3.6, 2.6, 0.8, 0.6]]) { const mk = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat("#eef3ec", 0.95)); mk.position.set(x, y, ZP + 0.005); g.add(mk); const cl = esferaS(0.025, mat("#6b6b6b", 0.4, { metalness: 0.6 })); cl.position.set(x, y + h / 2 + 0.08, ZP + 0.02); g.add(cl); }
  // Balconera con vistas a la ciudad
  const vista = lienzo(512, 1024, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#8ec1ea"); gr.addColorStop(1, "#e7f2fa"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); const rr = azar(95); for (let x = -20; x < w; ) { const an = 70 + rr() * 90, al = 260 + rr() * 380; ctx.fillStyle = ["#d9c8b0", "#c9a98a", "#e6dccb", "#b8c4d0"][(rr() * 4) | 0]; ctx.fillRect(x, h - al, an, al); ctx.fillStyle = "rgba(60,80,110,0.45)"; for (let yy = h - al + 20; yy < h - 20; yy += 40) for (let xx = x + 10; xx < x + an - 18; xx += 26) ctx.fillRect(xx, yy, 14, 22); x += an + 6; } });
  const bal = new THREE.Group(); bal.position.set(1.9, 0, ZP); g.add(bal);
  const cr = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.9), new THREE.MeshBasicMaterial({ map: vista.tex })); cr.position.set(0, 1.55, 0.01); bal.add(cr);
  const bl = mat("#ffffff", 0.45);
  for (const x of [-0.95, 0, 0.95]) { const p = caja(0.1, 3.0, 0.12, bl, 0.01); p.position.set(x, 1.55, 0.05); bal.add(p); }
  for (const y of [0.05, 3.05, 1.7]) { const tr = caja(2.0, 0.1, 0.12, bl, 0.01); tr.position.set(0, y, 0.05); bal.add(tr); }
  const cajon = caja(2.2, 0.35, 0.3, bl, 0.02); cajon.position.set(0, 3.3, 0.12); bal.add(cajon);
  const barra = cilindro(0.025, 0.025, 2.8, mat("#b8b8b8", 0.3, { metalness: 0.7 }), 8); barra.rotation.z = Math.PI / 2; barra.position.set(0, 3.6, 0.25); bal.add(barra);
  // Cajas de la mudanza, alfombra enrollada, cuadro apoyado, planta y bombilla colgando
  const pilas = [[-2.0, -2.5, [["LIBROS", 0.9, 0.65, 0.7], ["COCINA", 0.85, 0.6, 0.65], ["FRÁGIL", 0.7, 0.5, 0.55]]], [3.3, -2.4, [["FOTOS", 0.8, 0.6, 0.65], ["ROPA", 0.75, 0.55, 0.6]]]];
  for (const [x, z, cs] of pilas) { let y = 0; cs.forEach(([t, w, h, d], k) => { const c = cajaCarton(t, w, h, d); c.position.set(x + (k % 2 ? 0.06 : -0.04), y, z); c.rotation.y = (k % 2 ? 0.08 : -0.06); g.add(c); y += h; }); }
  const cu = new THREE.Group(); cu.position.set(-0.4, 0, ZP + 0.3); cu.rotation.x = -0.15; g.add(cu);
  const mc = caja(1.0, 0.8, 0.06, mat("#b98a5a", 0.5), 0.02); mc.position.y = 0.42; cu.add(mc);
  const lam = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.64), new THREE.MeshStandardMaterial({ map: texFoto(6).tex, roughness: 0.6 })); lam.position.set(0, 0.42, 0.035); cu.add(lam);
  const pl = planta(azar(97)); pl.position.set(-3.4, 0, -2.2); pl.scale.setScalar(1.15); g.add(pl);
  const luz = new THREE.PointLight("#fff1d6", 7, 16, 1.4); luz.position.set(0.5, 5, 2); g.add(luz);
  return g;
}

// Tres calendarios en la pared («AÑO 1, 2, 3»): están desde el principio y con dt >= 0 se marcan con ✓ uno tras otro, con un bote
export function anios() {
  const g = new THREE.Group(), hojas = [];
  for (let k = 0; k < 3; k++) {
    const dib = (marca) => lienzo(300, 360, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = marca ? "#e05a4a" : "#9aa3ad"; ctx.fillRect(0, 0, w, 90); ctx.fillStyle = "#ffffff"; ctx.font = `900 64px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("AÑO", w / 2, 48); ctx.fillStyle = marca ? "#14213d" : "#8a94a0"; ctx.font = `900 190px ${FUENTE}`; ctx.fillText(String(k + 1), w / 2, 220);
      if (marca) { ctx.fillStyle = "#1f9d6b"; ctx.beginPath(); ctx.arc(w - 62, h - 62, 48, 0, 7); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 14; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(w - 86, h - 62); ctx.lineTo(w - 68, h - 44); ctx.lineTo(w - 38, h - 80); ctx.stroke(); } });
    const sin = dib(false), con = dib(true);
    const cara = new THREE.MeshStandardMaterial({ map: sin.tex, roughness: 0.6 });
    const hoja = new THREE.Group(); hoja.position.x = (k - 1) * 0.95; hoja.rotation.z = 0.05 * (k - 1); g.add(hoja);
    const p = caja(0.8, 0.96, 0.03, [mat("#ffffff"), mat("#ffffff"), mat("#ffffff"), mat("#ffffff"), cara, mat("#ffffff")], 0.01); hoja.add(p);
    for (const s of [-1, 1]) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 8, 16), mat("#9aa3ad", 0.3, { metalness: 0.7 })); an.position.set(0.18 * s, 0.48, 0.02); hoja.add(an); }
    hojas.push({ hoja, cara, sin, con });
  }
  g.userData.actualizar = (dt) => hojas.forEach((h, k) => { const x = (dt - k * 0.35) / 0.4; h.cara.map = x > 0 ? h.con.tex : h.sin.tex; const q = Math.min(1, Math.max(0, x)); const s = x > 0 ? 1 + 0.18 * Math.sin(q * Math.PI) : 1; h.hoja.scale.setScalar(s); });
  return g;
}

// =====================================================================================================
// 20-12-2026 · Subida de las pensiones en enero: plaza en Nochevieja (fuegos artificiales y guirnaldas), calle nevada
// con quiosco de prensa y banco, mercado de abastos, feria con medidor de fuerza y churrería.
// Atrezo: copa de cava, periódico, pizarra de precios, carro de la compra, mazo, medidor de fuerza, cajero,
// silla de bar y velador con chocolate y churros.
// =====================================================================================================
const lim01 = (x) => Math.min(1, Math.max(0, x));
const bombillaGeo = new THREE.SphereGeometry(0.075, 10, 8);
const matLuz = (c, i = 1.2) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i, roughness: 0.4 });
// Guirnalda de bombillas colgada entre dos puntos (catenaria)
function guirnalda(g, x0, x1, y, z, caida = 0.6, n = 18, cols = ["#ffe6a8", "#ffd166", "#ff8fa3", "#8ee3c8"]) {
  const ms = cols.map((c) => matLuz(c));
  const pts = []; for (let i = 0; i <= 24; i++) { const k = i / 24; pts.push(new THREE.Vector3(x0 + (x1 - x0) * k, y - caida * 4 * k * (1 - k) + 0.07, z)); }
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.012, 5), mat("#2a2a2a", 0.6)));
  for (let i = 0; i <= n; i++) { const k = i / n, b = new THREE.Mesh(bombillaGeo, ms[i % ms.length]); b.position.set(x0 + (x1 - x0) * k, y - caida * 4 * k * (1 - k), z); g.add(b); }
}
// Farola clásica; con luz > 0 da luz de verdad
function farolaClasica(x, z, luz = 0, alto = 4.4) {
  const f = new THREE.Group(); f.position.set(x, 0, z);
  const negro = mat("#1f2328", 0.4, { metalness: 0.6 });
  const bas = cilindro(0.16, 0.22, 0.6, negro, 14); bas.position.y = 0.3; f.add(bas);
  const fus = cilindro(0.07, 0.1, alto - 0.9, negro, 12); fus.position.y = 0.6 + (alto - 0.9) / 2; f.add(fus);
  const farol = cilindro(0.3, 0.16, 0.6, new THREE.MeshStandardMaterial({ color: "#fff4d0", emissive: "#ffd98a", emissiveIntensity: luz ? 1.1 : 0.4, roughness: 0.3 }), 6); farol.position.y = alto + 0.05; f.add(farol);
  const tapa = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.3, 6), negro); tapa.position.y = alto + 0.5; f.add(tapa);
  if (luz) { const pl = new THREE.PointLight("#ffc77a", luz, 10, 1.4); pl.position.y = alto - 0.2; f.add(pl); }
  return f;
}
// Fachada con ventanas (encendidas de noche) y cornisa
function fachada(g, x0, x1, alto, color, ZF, { noche = false, semilla = 1, nieve = false } = {}) {
  const r = azar(semilla), ancho = x1 - x0, cx = (x0 + x1) / 2;
  const muro = caja(ancho, alto, 0.4, estuco(color, semilla, 4), 0.01); muro.position.set(cx, alto / 2, ZF - 0.2); g.add(muro);
  const zoc = caja(ancho, 0.8, 0.5, mat("#7f7b74", 0.85), 0.02); zoc.position.set(cx, 0.4, ZF - 0.15); g.add(zoc);
  const corn = caja(ancho + 0.1, 0.3, 0.8, mat("#f2ede2", 0.7), 0.03); corn.position.set(cx, alto, ZF); g.add(corn);
  if (nieve) { const nv = caja(ancho + 0.1, 0.16, 0.85, mat("#ffffff", 0.95), 0.06); nv.position.set(cx, alto + 0.22, ZF); g.add(nv); }
  const luzOn = new THREE.MeshStandardMaterial({ color: "#ffd99a", emissive: "#ffc46b", emissiveIntensity: 0.9, roughness: 0.4 });
  const cristal = mat(noche ? "#1d2740" : "#3a4d63", 0.2, { metalness: 0.3 }), marco = mat("#f4efe4", 0.7);
  for (const y of [1.9, 4.6, 7.2]) {
    if (y > alto - 1) continue;
    for (let x = x0 + 0.9; x < x1 - 0.6; x += 1.8) {
      const enc = noche && r() < 0.65;
      const v = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.4), enc ? luzOn : cristal); v.position.set(x, y, ZF + 0.01); g.add(v);
      const m = caja(1.05, 0.1, 0.18, marco, 0.02); m.position.set(x, y - 0.75, ZF + 0.05); g.add(m);
      if (nieve) { const nv = caja(1.05, 0.08, 0.2, mat("#ffffff", 0.95), 0.04); nv.position.set(x, y - 0.66, ZF + 0.06); g.add(nv); }
    }
  }
}

// ---------- Plaza en Nochevieja: adoquines, fachadas con ventanas encendidas, reloj, guirnaldas y fuegos artificiales ----------
export function nochevieja() {
  const g = new THREE.Group(), r = azar(101), ZF = -6.5;
  const ado = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#2c2e36"; ctx.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = -1; i < 8; i++) { const x = i * 64 + (j % 2) * 32, y = j * 64, c = 0.78 + r() * 0.3; ctx.fillStyle = `rgb(${(92 * c) | 0},${(92 * c) | 0},${(104 * c) | 0})`; redondeado(ctx, x + 3, y + 3, 58, 58, 10); ctx.fill(); } });
  ado.tex.wrapS = ado.tex.wrapT = THREE.RepeatWrapping; ado.tex.repeat.set(30, 15);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ map: ado.tex, roughness: 0.5 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 4; suelo.receiveShadow = true; g.add(suelo);
  fachada(g, -16, -3.4, 6.2, "#7d6450", ZF, { noche: true, semilla: 103 });
  fachada(g, 3.4, 16, 6.2, "#6e4440", ZF, { noche: true, semilla: 107 });
  // Edificio del reloj (centro): torrecilla con el reloj a las doce y letrero luminoso «¡FELIZ 2027!»
  fachada(g, -3.4, 3.4, 6.8, "#8f8472", ZF - 0.3, { noche: true, semilla: 109 });
  const torre = caja(2.4, 2.6, 1.0, estuco("#8f8472", 111, 2), 0.02); torre.position.set(0, 8.1, ZF - 0.7); g.add(torre);
  const tejadillo = new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.2, 4), mat("#3b3f4a", 0.6)); tejadillo.rotation.y = Math.PI / 4; tejadillo.position.set(0, 10.0, ZF - 0.7); g.add(tejadillo);
  const relojL = lienzo(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#fff4d6"; ctx.beginPath(); ctx.arc(w / 2, h / 2, 240, 0, 7); ctx.fill(); ctx.lineWidth = 18; ctx.strokeStyle = "#1f2328"; ctx.stroke();
    ctx.fillStyle = "#1f2328"; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; ctx.save(); ctx.translate(w / 2 + Math.sin(a) * 200, h / 2 - Math.cos(a) * 200); ctx.rotate(a); ctx.fillRect(-7, -22, 14, 44); ctx.restore(); }
    ctx.lineCap = "round"; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2, h / 2 - 130); ctx.stroke(); ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(w / 2, h / 2); ctx.lineTo(w / 2 + 6, h / 2 - 190); ctx.stroke();
    ctx.beginPath(); ctx.arc(w / 2, h / 2, 18, 0, 7); ctx.fill();
  });
  const esfReloj = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48), new THREE.MeshStandardMaterial({ map: relojL.tex, emissive: "#fff1c9", emissiveIntensity: 0.9, emissiveMap: relojL.tex, roughness: 0.5 })); esfReloj.position.set(0, 8.1, ZF - 0.18); g.add(esfReloj);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.07, 10, 48), mat("#d9b45a", 0.3, { metalness: 0.8 })); aro.position.set(0, 8.1, ZF - 0.16); g.add(aro);
  const feliz = rotulo("¡FELIZ 2027!", { w: 1024, h: 220, fondo: "#14213d", color: "#ffd166", tam: 150, borde: "#ffd166" });
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.95), new THREE.MeshStandardMaterial({ map: feliz.tex, emissive: "#ffffff", emissiveMap: feliz.tex, emissiveIntensity: 0.9, roughness: 0.5 })); fl.scale.setScalar(0.86); fl.position.set(0, 4.05, ZF - 0.05); g.add(fl);
  g.userData.partes = { rotulo: fl }; // una escena puede ocultarlo con animacion.ocultar: ["rotulo"] (en el cierre caía bajo la llamada final)
  // Guirnaldas de bombillas cruzando la plaza, farolas y serpentinas en el suelo
  guirnalda(g, -8, 0, 5.2, -3.2, 0.7, 20); guirnalda(g, 0, 8, 5.2, -3.2, 0.7, 20); guirnalda(g, -7, 7, 5.9, -5.2, 0.9, 28, ["#ffe6a8", "#ffd166"]);
  g.add(farolaClasica(-3.4, -2.2, 7), farolaClasica(3.6, -2.2, 7));
  const serp = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0"].map((c) => mat(c, 0.6, { side: THREE.DoubleSide }));
  for (let k = 0; k < 70; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.14), serp[k % 4]); m.rotation.set(-Math.PI / 2, 0, r() * 6); m.position.set((r() - 0.5) * 12, 0.015, -4 + r() * 7); g.add(m); }
  // Cielo de noche con estrellas
  const cieloL = lienzo(2048, 1024, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#070d22"); gr.addColorStop(0.7, "#1a2a55"); gr.addColorStop(1, "#2d3f72"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); for (let k = 0; k < 500; k++) { ctx.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.7})`; const s = r() < 0.1 ? 3 : 1.6; ctx.fillRect(r() * w, r() * h * 0.8, s, s); } });
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(110, 50), new THREE.MeshBasicMaterial({ map: cieloL.tex, fog: false })); cielo.position.set(0, 14, -34); g.add(cielo);
  // Luz cálida de frente para las caras (de noche el sol está bajo)
  const frente = new THREE.PointLight("#ffd8a8", 16, 13, 1.3); frente.position.set(0.5, 4.2, 5.5); g.add(frente);
  const fuegos = fuegosArtificiales(7); g.add(fuegos);
  g.userData.anim = (t) => fuegos.userData.anim(t);
  return g;
}
// Fuegos artificiales: palmeras de chispas que estallan una tras otra en el cielo
function fuegosArtificiales(semilla = 3) {
  const g = new THREE.Group(), r = azar(semilla), cols = ["#ffd166", "#ef476f", "#06d6a0", "#4cc9f0", "#ffffff", "#f8961e"], fuegos = [];
  for (let b = 0; b < 8; b++) {
    const n = 110, pos = new Float32Array(n * 3), dirs = [];
    for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - u * u), v = 0.75 + r() * 0.25; dirs.push([s * Math.cos(a) * v, u * v, s * Math.sin(a) * v * 0.4]); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: cols[b % cols.length], size: 0.42, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    const p = new THREE.Points(geo, m); p.frustumCulled = false; g.add(p);
    fuegos.push({ p, geo, pos, dirs, m, c: [-9 + (b % 4) * 6 + (r() - 0.5) * 2, 8.5 + r() * 3.5, -15 - r() * 5], periodo: 2.4 + r() * 1.2, fase: r() * 3, rad: 3.2 + r() * 1.6 });
  }
  g.userData.anim = (t) => {
    for (const f of fuegos) {
      const lt = (t + f.fase) % f.periodo, vida = 1.9;
      if (lt > vida) { f.p.visible = false; continue; }
      f.p.visible = true; const k = lt / vida, e = (1 - Math.pow(1 - Math.min(1, k * 1.6), 3)) * f.rad, cae = 1.1 * k * k;
      for (let i = 0; i < f.dirs.length; i++) { const d = f.dirs[i]; f.pos[i * 3] = f.c[0] + d[0] * e; f.pos[i * 3 + 1] = f.c[1] + d[1] * e - cae; f.pos[i * 3 + 2] = f.c[2] + d[2] * e; }
      f.geo.attributes.position.needsUpdate = true; f.m.opacity = 1 - k * k;
    }
  };
  return g;
}

// ---------- Calle nevada: quiosco de prensa, banco con cajero, muñeco de nieve, árboles sin hojas y nieve que cae ----------
export function invierno() {
  const g = new THREE.Group(), r = azar(131), ZF = -3.8;
  const nieveT = texRuido("#f4f7fb", 512, 512, 9000, 133, ["170,190,215", "255,255,255"], 0.08); nieveT.tex.wrapS = nieveT.tex.wrapT = THREE.RepeatWrapping; nieveT.tex.repeat.set(12, 6);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ map: nieveT.tex, roughness: 0.95 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 4; suelo.receiveShadow = true; g.add(suelo);
  const blanco = mat("#ffffff", 0.95);
  for (let k = 0; k < 16; k++) { const m = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.5 + r() * 0.5, 16, 10), blanco)); m.scale.set(1.6, 0.35, 0.8); m.position.set(-12 + k * 1.7 + r(), 0.02, ZF + 0.35); g.add(m); }
  fachada(g, -16, 3.6, 9.5, "#e6cf98", ZF, { semilla: 137, nieve: true });
  // Banco: piedra gris, pilastras, rótulo «BANCO»
  fachada(g, 3.6, 16, 9.5, "#cfc8bb", ZF, { semilla: 139, nieve: true });
  const piedra = mat("#b9b1a3", 0.85);
  for (const x of [4.2, 5.6, 8.4, 9.8]) { const pil = caja(0.42, 3.4, 0.3, piedra, 0.02); pil.position.set(x, 1.7, ZF + 0.12); g.add(pil); }
  const banco = rotulo("BANCO", { w: 1024, h: 200, fondo: "#14213d", color: "#e2b84a", tam: 130 });
  const pb = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.7), new THREE.MeshStandardMaterial({ map: banco.tex, roughness: 0.5 })); pb.position.set(7.0, 3.85, ZF + 0.3); g.add(pb);
  g.userData.partes = { banco: pb }; // se oculta con animacion.ocultar: ["banco"] cuando caería bajo los textos
  const puertaB = caja(1.0, 2.5, 0.1, mat("#2b3c50", 0.2, { metalness: 0.4 }), 0.02); puertaB.position.set(4.9, 1.25, ZF + 0.05); g.add(puertaB);
  // Quiosco de prensa (verde) con revistas, periódicos colgados y nieve en el tejado
  const q = new THREE.Group(); q.position.set(0.3, 0, -2.4); g.add(q);
  const verde = mat("#2f5d50", 0.6);
  const cuerpo = caja(2.3, 2.3, 1.4, verde, 0.03); cuerpo.position.set(0, 1.15, 0); q.add(cuerpo);
  const revL = lienzo(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = "#1d2b26"; ctx.fillRect(0, 0, w, h);
    const cols = ["#e63946", "#f4a261", "#2a9d8f", "#e9c46a", "#457b9d", "#f28bb0", "#8ac926", "#ffffff"];
    for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const x = 14 + i * 144, y = 12 + j * 166; ctx.fillStyle = cols[(i + j * 3) % cols.length]; ctx.fillRect(x, y, 128, 152); ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(x + 10, y + 10, 108, 20); ctx.fillStyle = "rgba(255,255,255,0.7)"; ctx.fillRect(x + 18, y + 44, 92, 62); ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x + 10, y + 118, 80, 10); }
  });
  const rev = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.0), new THREE.MeshStandardMaterial({ map: revL.tex, roughness: 0.6 })); rev.position.set(0, 1.65, 0.71); q.add(rev);
  const mostr = caja(2.4, 0.12, 0.45, mat("#244a40", 0.6), 0.02); mostr.position.set(0, 1.05, 0.85); q.add(mostr);
  const pilaP = lienzo(256, 128, (ctx, w, h) => { ctx.fillStyle = "#f1ede4"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#1f2328"; ctx.font = `900 30px ${FUENTE}`; ctx.fillText("DIARIO", 12, 34); for (let k = 0; k < 5; k++) ctx.fillRect(12, 50 + k * 14, 200 - k * 20, 6); });
  for (const x of [-0.75, 0, 0.75]) { const pp = caja(0.62, 0.16, 0.38, [mat("#e8e3d8"), mat("#e8e3d8"), new THREE.MeshStandardMaterial({ map: pilaP.tex }), mat("#e8e3d8"), mat("#e8e3d8"), mat("#e8e3d8")], 0.01); pp.position.set(x, 1.19, 0.86); q.add(pp); }
  const tejado = caja(2.9, 0.16, 2.0, verde, 0.04); tejado.position.set(0, 2.38, 0.15); q.add(tejado);
  const nevado = caja(2.95, 0.14, 2.05, blanco, 0.07); nevado.position.set(0, 2.52, 0.15); q.add(nevado);
  const prensa = rotulo("PRENSA", { w: 1024, h: 200, fondo: "#ffd166", color: "#14213d", tam: 130 });
  const pr = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 0.39), new THREE.MeshStandardMaterial({ map: prensa.tex, roughness: 0.5 })); pr.position.set(0, 2.25, 1.16); q.add(pr);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const pe = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), new THREE.MeshStandardMaterial({ map: pilaP.tex, roughness: 0.7, side: THREE.DoubleSide })); pe.position.set(1.16 * s, 1.85 - k * 0.6, 0.45 - k * 0.05); pe.rotation.y = (Math.PI / 2) * s; q.add(pe); }
  // Muñeco de nieve con bufanda, ojos de carbón y nariz de zanahoria
  const mn = new THREE.Group(); mn.position.set(-3.1, 0, -1.4); g.add(mn);
  for (const [rad, y] of [[0.6, 0.5], [0.45, 1.3], [0.33, 1.9]]) { const b = sombra(new THREE.Mesh(new THREE.SphereGeometry(rad, 24, 16), blanco)); b.position.y = y; mn.add(b); }
  for (const s of [-1, 1]) { const o = esferaS(0.045, mat("#1f2328", 0.4)); o.position.set(0.11 * s, 1.98, 0.29); mn.add(o); }
  const zan = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 12), mat("#f08a24", 0.6)); zan.rotation.x = Math.PI / 2; zan.position.set(0, 1.9, 0.45); mn.add(zan);
  const buf = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.07, 10, 24), mat("#e63946", 0.9)); buf.rotation.x = Math.PI / 2; buf.position.y = 1.62; mn.add(buf);
  const somb = cilindro(0.24, 0.24, 0.34, mat("#1f2328", 0.5), 20); somb.position.y = 2.32; mn.add(somb); const ala = cilindro(0.36, 0.36, 0.04, mat("#1f2328", 0.5), 20); ala.position.y = 2.16; mn.add(ala);
  for (const s of [-1, 1]) { const br = cilindro(0.025, 0.03, 0.8, mat("#6b4a33", 0.8), 6); br.position.set(0.62 * s, 1.45, 0); br.rotation.z = s * 1.0; mn.add(br); }
  // Árboles sin hojas con nieve, farola
  const tronco = mat("#5a4230", 0.9);
  for (const [x, z] of [[-6.0, -2.6], [3.3, -2.8], [12.2, -2.6]]) {
    const a = new THREE.Group(); a.position.set(x, 0, z); g.add(a);
    const t = cilindro(0.14, 0.22, 3.6, tronco, 10); t.position.y = 1.8; a.add(t);
    for (let k = 0; k < 7; k++) { const rr = cilindro(0.03, 0.07, 1.5, tronco, 6), an = (k / 7) * Math.PI * 2; rr.position.set(Math.cos(an) * 0.45, 3.4 + (k % 3) * 0.35, Math.sin(an) * 0.45); rr.rotation.set(Math.sin(an) * 0.7, 0, -Math.cos(an) * 0.7); a.add(rr); const nv = esferaS(0.12, blanco); nv.scale.set(1.5, 0.5, 1.5); nv.position.set(Math.cos(an) * 0.8, 3.95 + (k % 3) * 0.35, Math.sin(an) * 0.8); a.add(nv); }
  }
  g.add(farolaClasica(-1.9, -2.9, 0));
  // Cielo de invierno
  const cieloL = lienzo(1024, 512, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#9fb3c8"); gr.addColorStop(1, "#e7eef5"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); });
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(110, 50), new THREE.MeshBasicMaterial({ map: cieloL.tex, fog: false })); cielo.position.set(0, 16, -34); g.add(cielo);
  // Nieve que cae
  const N = 900, pos = new Float32Array(N * 3), base = [];
  for (let i = 0; i < N; i++) base.push([-7 + r() * 22, r() * 9, -4 + r() * 11, r() * 6]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const copos = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffffff", size: 0.075, transparent: true, opacity: 0.95, depthWrite: false })); copos.frustumCulled = false; g.add(copos);
  g.userData.anim = (t) => { for (let i = 0; i < N; i++) { const b = base[i]; pos[i * 3] = b[0] + 0.25 * Math.sin(t * 0.9 + b[3]); pos[i * 3 + 1] = ((b[1] - t * 0.55) % 9 + 9) % 9; pos[i * 3 + 2] = b[2] + 0.15 * Math.cos(t * 0.7 + b[3]); } geo.attributes.position.needsUpdate = true; };
  return g;
}

// ---------- Mercado de abastos: azulejos, columnas de hierro verde, puesto de fruta con toldo, jamones y otro puesto ----------
function puestoFruta(g, x, z, rotuloTexto, semilla, conToldo = true) {
  const r = azar(semilla), p = new THREE.Group(); p.position.set(x, 0, z); g.add(p);
  const frente = lienzo(512, 128, (ctx, w, h) => { ctx.fillStyle = "#f4efe4"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 32) for (let j = 0; j < h; j += 32) { ctx.fillStyle = (i / 32 + j / 32) % 2 ? "#2f7a5a" : "#f4efe4"; ctx.fillRect(i + 1, j + 1, 30, 30); } });
  frente.tex.wrapS = THREE.RepeatWrapping; frente.tex.repeat.set(2, 1);
  const mostr = caja(3.4, 0.95, 1.0, [mat("#c8b89a"), mat("#c8b89a"), mat("#c8b89a"), mat("#c8b89a"), new THREE.MeshStandardMaterial({ map: frente.tex, roughness: 0.4 }), mat("#c8b89a")], 0.02); mostr.position.y = 0.475; p.add(mostr);
  const encimera = caja(3.5, 0.06, 1.1, mat("#e9e4da", 0.3), 0.02); encimera.position.y = 0.98; p.add(encimera);
  const fruta = [["#f08a24", 0.11], ["#d62839", 0.1], ["#f6d743", 0.09], ["#6ab04c", 0.13], ["#7b2d8b", 0.06], ["#8ac926", 0.1]];
  const geos = {};
  for (let c = 0; c < 6; c++) {
    const cx = -1.35 + (c % 3) * 1.35 + (c < 3 ? 0 : 0.0), cz = c < 3 ? -0.22 : 0.25, cy = c < 3 ? 1.28 : 1.12;
    const cr = caja(1.15, 0.24, 0.48, mat("#b98a5a", 0.8), 0.01); cr.position.set(cx, cy - 0.1, cz); cr.rotation.x = 0.25; p.add(cr);
    const [col, rad] = fruta[(c + semilla) % fruta.length]; const geo = geos[rad] || (geos[rad] = new THREE.SphereGeometry(rad, 14, 10)); const m = mat(col, 0.55);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) { const f = new THREE.Mesh(geo, m); f.castShadow = true; f.position.set(cx - 0.47 + i * 0.135 + (r() - 0.5) * 0.03, cy + 0.06 + (2 - j) * 0.03 + r() * 0.03, cz - 0.15 + j * 0.15); p.add(f); }
  }
  if (conToldo) {
    const toldoL = lienzo(512, 256, (ctx, w, h) => { for (let i = 0; i < w; i += 64) { ctx.fillStyle = (i / 64) % 2 ? "#ffffff" : "#2f8f5a"; ctx.fillRect(i, 0, 64, h); } ctx.fillStyle = "rgba(0,0,0,0.08)"; ctx.fillRect(0, h - 30, w, 30); });
    const toldo = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.5), new THREE.MeshStandardMaterial({ map: toldoL.tex, roughness: 0.8, side: THREE.DoubleSide })); toldo.position.set(0, 2.85, -0.05); toldo.rotation.x = -1.0; p.add(toldo);
    for (const s of [-1, 1]) { const po = cilindro(0.04, 0.04, 2.6, mat("#c9ced4", 0.3, { metalness: 0.7 }), 8); po.position.set(1.78 * s, 1.3, -0.65); p.add(po); }
    const rt = rotulo(rotuloTexto, { w: 1024, h: 180, fondo: "#2f8f5a", color: "#ffffff", tam: 110 });
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.46), new THREE.MeshStandardMaterial({ map: rt.tex, roughness: 0.6 })); pr.position.set(0, 3.55, -0.62); p.add(pr);
  }
  return p;
}
export function mercado() {
  const g = new THREE.Group(), r = azar(151), ZP = -3.4;
  const terr = texRuido("#d9d4c9", 512, 512, 22000, 153, ["90,90,90", "160,120,90", "255,255,255"], 0.18);
  const sueloL = lienzo(512, 512, (ctx, w, h) => { ctx.drawImage(terr.ctx.canvas, 0, 0); ctx.strokeStyle = "rgba(90,80,70,0.35)"; ctx.lineWidth = 3; for (let i = 0; i <= w; i += 128) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, h); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(w, i); ctx.stroke(); } });
  sueloL.tex.wrapS = sueloL.tex.wrapT = THREE.RepeatWrapping; sueloL.tex.repeat.set(16, 8);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(50, 26), new THREE.MeshStandardMaterial({ map: sueloL.tex, roughness: 0.35 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 3; suelo.receiveShadow = true; g.add(suelo);
  // Pared: azulejo blanco con cenefa verde abajo y pared crema arriba con ventanales
  const azul = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#c9c4ba"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = "#f7f5ef"; ctx.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } });
  azul.tex.wrapS = azul.tex.wrapT = THREE.RepeatWrapping; azul.tex.repeat.set(20, 2);
  const zocalo = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), new THREE.MeshStandardMaterial({ map: azul.tex, roughness: 0.25 })); zocalo.position.set(0, 1.2, ZP); g.add(zocalo);
  const cen = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.3), mat("#2f7a5a", 0.3)); cen.position.set(0, 2.55, ZP + 0.01); g.add(cen);
  const arriba = new THREE.Mesh(new THREE.PlaneGeometry(40, 9), estuco("#f1e6cc", 155, 6)); arriba.position.set(0, 7.2, ZP - 0.01); g.add(arriba);
  for (let x = -12; x <= 12; x += 3) { const v = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.6), mat("#cfe3f0", 0.2, { emissive: "#bcd8ee", emissiveIntensity: 0.35 })); v.position.set(x, 5.6, ZP + 0.02); g.add(v); const a = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24, 0, Math.PI), v.material); a.position.set(x, 6.9, ZP + 0.02); g.add(a); }
  // Columnas de hierro fundido verdes con capitel
  const hierro = mat("#2f6b55", 0.45, { metalness: 0.5 });
  for (const x of [-5.6, 5.6, -11, 11]) { const c = cilindro(0.16, 0.2, 7.5, hierro, 14); c.position.set(x, 3.75, ZP + 0.6); g.add(c); const cap = caja(0.6, 0.25, 0.6, hierro, 0.04); cap.position.set(x, 7.5, ZP + 0.6); g.add(cap); const base = caja(0.5, 0.4, 0.5, hierro, 0.04); base.position.set(x, 0.2, ZP + 0.6); g.add(base); }
  const viga = caja(30, 0.3, 0.3, hierro, 0.03); viga.position.set(0, 7.6, ZP + 0.6); g.add(viga);
  // Puestos: fruta (centro), verduras (derecha) y jamones (izquierda)
  puestoFruta(g, 0.3, -2.25, "FRUTAS LOLA", 3);
  puestoFruta(g, 6.6, -2.25, "VERDURAS", 6);
  const jam = new THREE.Group(); jam.position.set(-5.0, 0, -2.3); g.add(jam);
  const mj = caja(3.0, 0.95, 1.0, mat("#a8633e", 0.7), 0.02); mj.position.y = 0.475; jam.add(mj);
  const vitr = caja(3.0, 0.5, 0.9, mat("#dff0f5", 0.05, { transparent: true, opacity: 0.35 }), 0.02); vitr.position.y = 1.2; jam.add(vitr);
  const barra = cilindro(0.03, 0.03, 3.2, mat("#c9ced4", 0.3, { metalness: 0.7 }), 8); barra.rotation.z = Math.PI / 2; barra.position.set(0, 2.75, -0.2); jam.add(barra);
  for (let k = 0; k < 5; k++) { const j = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12), mat("#8a3b26", 0.55))); j.scale.set(1, 2.4, 0.75); j.position.set(-1.2 + k * 0.6, 2.05, -0.2); j.rotation.z = 0.08 * (k - 2); jam.add(j); const pez = cilindro(0.04, 0.05, 0.3, mat("#3a2a20", 0.5), 8); pez.position.set(-1.2 + k * 0.6, 2.62, -0.2); jam.add(pez); }
  const jr = rotulo("IBÉRICOS", { w: 1024, h: 180, fondo: "#7a3b22", color: "#ffe2a8", tam: 110 });
  const jp = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.42), new THREE.MeshStandardMaterial({ map: jr.tex, roughness: 0.6 })); jp.position.set(0, 3.35, -0.25); jam.add(jp);
  // Lámparas colgantes
  for (const x of [-5, 0.3, 6.6]) { const l = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.35, 20, 1, true), mat("#2f6b55", 0.5, { side: THREE.DoubleSide })); l.position.set(x, 4.3, -1.6); g.add(l); const b = esferaS(0.12, matLuz("#fff1c9", 1.5)); b.position.set(x, 4.15, -1.6); g.add(b); const cab = cilindro(0.01, 0.01, 3.5, mat("#222", 0.5), 4); cab.position.set(x, 6.1, -1.6); g.add(cab); }
  const luz = new THREE.PointLight("#fff0d6", 10, 18, 1.3); luz.position.set(0.3, 5, 2.5); g.add(luz);
  return g;
}

// ---------- Feria: albero, noria que gira, casetas con toldos de rayas, banderines y guirnaldas ----------
export function feria() {
  const g = new THREE.Group(), r = azar(171);
  const alb = texRuido("#d9a54e", 512, 512, 20000, 173, ["140,90,30", "255,230,170"], 0.12); alb.tex.wrapS = alb.tex.wrapT = THREE.RepeatWrapping; alb.tex.repeat.set(14, 7);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(70, 40), new THREE.MeshStandardMaterial({ map: alb.tex, roughness: 0.95 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 2; suelo.receiveShadow = true; g.add(suelo);
  // Noria
  const noria = new THREE.Group(); noria.position.set(-4.5, 7.2, -13); g.add(noria);
  const rueda = new THREE.Group(); noria.add(rueda);
  const blancoM = mat("#f4f1ea", 0.5), rojo = mat("#e63946", 0.5);
  for (const z of [-0.5, 0.5]) { const aro = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.12, 10, 64), blancoM); aro.position.z = z; rueda.add(aro); }
  for (let k = 0; k < 16; k++) { const rad = cilindro(0.05, 0.05, 5.6, blancoM, 6); const a = (k / 16) * Math.PI * 2; rad.position.set(Math.cos(a) * 2.8, Math.sin(a) * 2.8, 0); rad.rotation.z = a - Math.PI / 2; rueda.add(rad); }
  const cabinas = [], colsC = ["#e63946", "#ffd166", "#06d6a0", "#4cc9f0", "#f28bb0", "#f8961e"];
  for (let k = 0; k < 12; k++) { const cb = caja(0.9, 0.8, 0.8, mat(colsC[k % colsC.length], 0.5), 0.12); noria.add(cb); cabinas.push({ cb, a: (k / 12) * Math.PI * 2 }); for (let i = 0; i < 2; i++) { const lb = new THREE.Mesh(bombillaGeo, matLuz("#ffe6a8")); lb.position.set(Math.cos((k / 12) * Math.PI * 2) * 5.7, Math.sin((k / 12) * Math.PI * 2) * 5.7, 0.6); rueda.add(lb); } }
  for (const s of [-1, 1]) { const pata = cilindro(0.18, 0.25, 8.4, mat("#c9ced4", 0.4, { metalness: 0.5 }), 10); pata.position.set(s * 2.0, -3.6, -0.9); pata.rotation.z = s * 0.26; noria.add(pata); }
  const eje = cilindro(0.35, 0.35, 1.6, mat("#c9ced4", 0.4, { metalness: 0.5 }), 16); eje.rotation.x = Math.PI / 2; noria.add(eje);
  // Casetas
  const caseta = (x, z, texto, c1, premios) => {
    const p = new THREE.Group(); p.position.set(x, 0, z); g.add(p);
    const fondo = caja(3.0, 2.6, 0.2, mat("#f4f1ea", 0.7), 0.02); fondo.position.set(0, 1.3, -0.9); p.add(fondo);
    const mostr = caja(3.0, 1.0, 0.6, mat(c1, 0.6), 0.03); mostr.position.set(0, 0.5, 0.3); p.add(mostr);
    for (const s of [-1, 1]) { const lado = caja(0.12, 2.8, 1.3, mat(c1, 0.6), 0.02); lado.position.set(1.5 * s, 1.4, -0.3); p.add(lado); }
    const tl = lienzo(512, 256, (ctx, w, h) => { for (let i = 0; i < w; i += 64) { ctx.fillStyle = (i / 64) % 2 ? "#ffffff" : c1; ctx.fillRect(i, 0, 64, h); } for (let i = 0; i < w; i += 64) { ctx.fillStyle = (i / 64) % 2 ? "#ffffff" : c1; ctx.beginPath(); ctx.arc(i + 32, h - 4, 32, 0, Math.PI); ctx.fill(); } });
    const toldo = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3), new THREE.MeshStandardMaterial({ map: tl.tex, roughness: 0.8, side: THREE.DoubleSide })); toldo.position.set(0, 3.05, 0.0); toldo.rotation.x = -1.05; p.add(toldo);
    const rt = rotulo(texto, { w: 1024, h: 200, fondo: "#14213d", color: "#ffd166", tam: 120 });
    const pr = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshStandardMaterial({ map: rt.tex, emissive: "#ffffff", emissiveMap: rt.tex, emissiveIntensity: 0.25 })); pr.position.set(0, 3.75, -0.5); p.add(pr);
    for (let k = 0; k < premios; k++) { const pe = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), mat(colsC[(k + 2) % colsC.length], 0.8))); pe.position.set(-1.1 + (k % 6) * 0.44, 1.55 + Math.floor(k / 6) * 0.55, -0.7); p.add(pe); const ore = esferaS(0.08, pe.material); ore.position.set(pe.position.x + 0.13, pe.position.y + 0.2, -0.7); p.add(ore); const ore2 = esferaS(0.08, pe.material); ore2.position.set(pe.position.x - 0.13, pe.position.y + 0.2, -0.7); p.add(ore2); }
  };
  caseta(-3.9, -4.6, "TÓMBOLA", "#e63946", 12); caseta(3.9, -4.6, "TIRO AL BLANCO", "#1f5fa8", 6); caseta(8.2, -5.4, "ALGODÓN", "#f28bb0", 6); caseta(-8.2, -5.4, "PATATAS", "#2a9d8f", 0);
  // Banderines y guirnaldas
  const band = ["#e63946", "#ffd166", "#06d6a0", "#4cc9f0", "#ffffff"].map((c) => mat(c, 0.7, { side: THREE.DoubleSide }));
  const banderines = (x0, x1, y, z, caida) => { const tri = new THREE.ShapeGeometry(new THREE.Shape().moveTo(-0.16, 0).lineTo(0.16, 0).lineTo(0, -0.34).lineTo(-0.16, 0)); for (let i = 0; i <= 24; i++) { const k = i / 24, b = new THREE.Mesh(tri, band[i % band.length]); b.position.set(x0 + (x1 - x0) * k, y - caida * 4 * k * (1 - k), z); g.add(b); } guirnalda(g, x0, x1, y + 0.05, z, caida, 0); };
  banderines(-9, 0, 5.4, -3.2, 0.6); banderines(0, 9, 5.4, -3.2, 0.6);
  guirnalda(g, -9, 9, 6.4, -4.2, 1.0, 30);
  for (const x of [-9, 0, 9]) { const po = cilindro(0.06, 0.08, 6.6, mat("#c9ced4", 0.4, { metalness: 0.5 }), 8); po.position.set(x, 3.3, -3.4); g.add(po); }
  const cieloL = lienzo(2048, 1024, (ctx, w, h) => { const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#5fa8e6"); gr.addColorStop(0.65, "#bfe1f7"); gr.addColorStop(1, "#f2f8fc"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(255,255,255,0.9)"; for (const [x, y, s] of [[300, 250, 80], [390, 230, 100], [480, 260, 70], [1400, 200, 80], [1490, 180, 100], [1580, 210, 70]]) { ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); } });
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(120, 55), new THREE.MeshBasicMaterial({ map: cieloL.tex, fog: false })); cielo.position.set(0, 16, -36); g.add(cielo);
  g.userData.anim = (t) => { const a = t * 0.12; rueda.rotation.z = a; for (const c of cabinas) { const an = c.a + a; c.cb.position.set(Math.cos(an) * 5.6, Math.sin(an) * 5.6 - 0.55, 0); } };
  return g;
}

// ---------- Churrería: suelo hidráulico, azulejo con cenefa azul, barra de mármol con churros, cafetera y espejo ----------
export function churreria() {
  const g = new THREE.Group(), ZP = -3.4;
  const hid = lienzo(512, 512, (ctx, w, h) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const x = i * 128, y = j * 128; ctx.fillStyle = "#efe6d4"; ctx.fillRect(x, y, 128, 128);
      ctx.fillStyle = "#a8432f"; ctx.beginPath(); ctx.moveTo(x + 64, y + 8); ctx.lineTo(x + 120, y + 64); ctx.lineTo(x + 64, y + 120); ctx.lineTo(x + 8, y + 64); ctx.fill();
      ctx.fillStyle = "#efe6d4"; ctx.beginPath(); ctx.arc(x + 64, y + 64, 30, 0, 7); ctx.fill();
      ctx.fillStyle = "#2f4a6e"; ctx.beginPath(); ctx.arc(x + 64, y + 64, 16, 0, 7); ctx.fill();
      ctx.fillStyle = "#2f4a6e"; for (const [a, b] of [[0, 0], [128, 0], [0, 128], [128, 128]]) { ctx.beginPath(); ctx.arc(x + a, y + b, 22, 0, 7); ctx.fill(); }
    }
  });
  hid.tex.wrapS = hid.tex.wrapT = THREE.RepeatWrapping; hid.tex.repeat.set(12, 7);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), new THREE.MeshStandardMaterial({ map: hid.tex, roughness: 0.45 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 3; suelo.receiveShadow = true; g.add(suelo);
  const az = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#cfd6dc"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = "#fbfbf8"; ctx.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } });
  az.tex.wrapS = az.tex.wrapT = THREE.RepeatWrapping; az.tex.repeat.set(16, 1.5);
  const zoc = new THREE.Mesh(new THREE.PlaneGeometry(30, 1.6), new THREE.MeshStandardMaterial({ map: az.tex, roughness: 0.25 })); zoc.position.set(0, 0.8, ZP); g.add(zoc);
  const cenL = lienzo(512, 64, (ctx, w, h) => { ctx.fillStyle = "#1f5fa8"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#ffffff"; for (let x = 0; x < w; x += 64) { ctx.beginPath(); ctx.arc(x + 32, 32, 18, 0, 7); ctx.fill(); ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(x + 32, 32, 7, 0, 7); ctx.fill(); ctx.fillStyle = "#ffffff"; } });
  cenL.tex.wrapS = THREE.RepeatWrapping; cenL.tex.repeat.set(30, 1);
  const cen = new THREE.Mesh(new THREE.PlaneGeometry(30, 0.28), new THREE.MeshStandardMaterial({ map: cenL.tex, roughness: 0.3 })); cen.position.set(0, 1.72, ZP + 0.01); g.add(cen);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), estuco("#cfe6d8", 181, 5)); pared.position.set(0, 5.85, ZP - 0.01); g.add(pared);
  // Barra de mármol con vitrina de churros y porras, cafetera y espejo con letras
  const marmol = texRuido("#f1eee8", 512, 256, 3000, 183, ["150,150,160", "120,120,130"], 0.12);
  const barra = caja(5.6, 1.15, 0.9, mat("#7a4a2a", 0.6), 0.03); barra.position.set(-1.4, 0.575, -2.6); g.add(barra);
  const enc = caja(5.8, 0.08, 1.0, new THREE.MeshStandardMaterial({ map: marmol.tex, roughness: 0.25 }), 0.02); enc.position.set(-1.4, 1.19, -2.6); g.add(enc);
  const vit = caja(2.2, 0.5, 0.6, mat("#e6f4f8", 0.05, { transparent: true, opacity: 0.3 }), 0.02); vit.position.set(-2.4, 1.48, -2.6); g.add(vit);
  const masa = mat("#d9a24e", 0.6);
  for (let k = 0; k < 14; k++) { const ch = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.35, 6, 10), masa)); ch.rotation.set(Math.PI / 2, 0, 0.3 * Math.sin(k)); ch.position.set(-3.3 + k * 0.13, 1.32 + (k % 2) * 0.05, -2.6); g.add(ch); }
  const rueda = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 10, 40, Math.PI * 5.5), masa); rueda.rotation.x = -Math.PI / 2; rueda.position.set(-0.6, 1.3, -2.6); rueda.castShadow = true; g.add(rueda);
  const cafe = caja(0.9, 0.7, 0.55, mat("#c9ced4", 0.2, { metalness: 0.8 }), 0.06); cafe.position.set(0.8, 1.58, -2.75); g.add(cafe);
  const tazasM = mat("#ffffff", 0.3); for (let k = 0; k < 4; k++) { const tz = cilindro(0.07, 0.06, 0.1, tazasM, 12); tz.position.set(0.5 + k * 0.2, 1.99, -2.75); g.add(tz); }
  const esp = caja(4.2, 1.6, 0.06, mat("#9fb4c0", 0.08, { metalness: 0.9 }), 0.02); esp.position.set(-1.4, 2.75, ZP + 0.04); g.add(esp);
  const marcoE = caja(4.4, 1.8, 0.04, mat("#c9a24a", 0.3, { metalness: 0.8 }), 0.02); marcoE.position.set(-1.4, 2.75, ZP + 0.01); g.add(marcoE);
  const letras = lienzo(1024, 384, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.font = `italic 800 96px Georgia, serif`; ctx.textAlign = "center"; ctx.fillText("Chocolate", w / 2, 150); ctx.fillText("con churros", w / 2, 280); });
  const le = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 1.5), new THREE.MeshBasicMaterial({ map: letras.tex, transparent: true })); le.position.set(-1.4, 2.75, ZP + 0.08); g.add(le);
  // Rótulo y pizarra de precios
  const ch = rotulo("CHURRERÍA", { w: 1024, h: 200, fondo: "#a8432f", color: "#fff1c9", tam: 120 });
  const pch = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.58), new THREE.MeshStandardMaterial({ map: ch.tex, roughness: 0.5 })); pch.position.set(-1.4, 4.0, ZP + 0.03); g.add(pch);
  g.userData.partes = { rotulo: pch }; // animacion.ocultar: ["rotulo"] cuando cae bajo los textos de arriba
  const menu = lienzo(512, 640, (ctx, w, h) => { ctx.fillStyle = "#24302a"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#a8794a"; ctx.lineWidth = 26; ctx.strokeRect(13, 13, w - 26, h - 26); ctx.fillStyle = "#fbf7ee"; ctx.font = `700 52px ${FUENTE}`; ctx.textAlign = "center"; ctx.fillText("CHOCOLATE", w / 2, 130); ctx.fillText("CON CHURROS", w / 2, 195); ctx.font = `900 96px ${FUENTE}`; ctx.fillStyle = "#ffd166"; ctx.fillText("3,50 €", w / 2, 330); ctx.fillStyle = "#fbf7ee"; ctx.font = `700 46px ${FUENTE}`; ctx.fillText("Porras ... 1,80", w / 2, 450); ctx.fillText("Café ...... 1,40", w / 2, 520); });
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.62), new THREE.MeshStandardMaterial({ map: menu.tex, roughness: 0.7 })); pm.position.set(2.7, 2.75, ZP + 0.04); g.add(pm);
  g.add(planta(azar(187))); g.children.at(-1).position.set(3.9, 0, -2.6);
  const luz = new THREE.PointLight("#ffe2b0", 8, 16, 1.4); luz.position.set(0, 5, 2.5); g.add(luz);
  for (const x of [-3, 0.5]) { const l = esferaS(0.22, matLuz("#fff1c9", 1.2)); l.position.set(x, 4.9, -1.2); g.add(l); }
  return g;
}

// ---------- Atrezo de la subida de enero ----------
// Copa de cava (en la mano derecha de `quien`)
export function copaCava() {
  const g = new THREE.Group();
  const vidrio = new THREE.MeshStandardMaterial({ color: "#dcecf7", roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
  const perfil = [[0.0, 0], [0.09, 0], [0.09, 0.012], [0.012, 0.03], [0.012, 0.2], [0.05, 0.24], [0.075, 0.36], [0.08, 0.48], [0.075, 0.48]].map(([x, y]) => new THREE.Vector2(x, y));
  const copa = new THREE.Mesh(new THREE.LatheGeometry(perfil, 24), vidrio); g.add(copa);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.046, 0.2, 20), new THREE.MeshStandardMaterial({ color: "#f2c14e", roughness: 0.25, emissive: "#d9a22a", emissiveIntensity: 0.55 })); liq.position.y = 0.34; g.add(liq);
  const esp = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.07, 0.03, 20), mat("#fff7dd", 0.6)); esp.position.y = 0.445; g.add(esp);
  for (let k = 0; k < 5; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 4), mat("#fffbe8", 0.3)); b.position.set(0.025 * Math.sin(k * 2.1), 0.27 + k * 0.035, 0.05); g.add(b); }
  return g;
}
// Periódico abierto con el titular (se sujeta con las dos manos)
export function periodico(titular = ["LAS PENSIONES", "SUBEN UN 3,5 %"], sub = "Ya es oficial: el BOE publica la subida de 2027") {
  const L = lienzo(1024, 700, (ctx, w, h) => {
    ctx.fillStyle = "#f3efe6"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1f2328"; ctx.textAlign = "center"; ctx.font = `900 84px Georgia, serif`; ctx.fillText("EL DIARIO", w / 2, 92);
    ctx.font = `600 24px ${FUENTE}`; ctx.fillText("Miércoles, 16 de diciembre de 2026", w / 2, 128);
    ctx.fillRect(40, 142, w - 80, 4); ctx.fillRect(40, 150, w - 80, 1.5);
    ctx.font = `900 86px ${FUENTE}`; ctx.fillStyle = "#14213d"; ctx.fillText(titular[0], w / 2, 250); ctx.fillStyle = "#1d6b45"; ctx.fillText(titular[1], w / 2, 345);
    ctx.fillStyle = "#3a3f46"; ctx.font = `600 32px ${FUENTE}`; ctx.fillText(sub, w / 2, 400);
    ctx.fillStyle = "#cfd8e0"; ctx.fillRect(60, 430, 380, 230); ctx.strokeStyle = "#1d6b45"; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(90, 630); ctx.lineTo(200, 580); ctx.lineTo(300, 600); ctx.lineTo(410, 470); ctx.stroke(); ctx.fillStyle = "#1d6b45"; ctx.beginPath(); ctx.moveTo(420, 455); ctx.lineTo(385, 470); ctx.lineTo(415, 495); ctx.fill();
    ctx.fillStyle = "rgba(40,40,40,0.45)"; for (let c = 0; c < 2; c++) for (let k = 0; k < 11; k++) ctx.fillRect(480 + c * 260, 438 + k * 21, 230 - (k % 4 === 3 ? 60 : 0), 8);
    ctx.fillStyle = "rgba(0,0,0,0.06)"; ctx.fillRect(w / 2 - 3, 0, 6, h);
  });
  const geo = new THREE.PlaneGeometry(1.1, 0.75, 16, 1); const pa = geo.attributes.position;
  for (let i = 0; i < pa.count; i++) pa.setZ(i, -0.09 * Math.abs(pa.getX(i)) / 0.55);
  geo.computeVertexNormals();
  const g = new THREE.Group(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.85, side: THREE.DoubleSide })); m.castShadow = true; g.add(m);
  return g;
}
// Pizarra de pie (de las de los puestos) con un texto que cambia: userData.poner(texto, sub)
// pincho = true: sin patas, clavada con un palo en las cajas de fruta del mostrador (pos y ≈ 1,55), a la altura de las cabezas
export function pizarraPie(titulo = "SUBE AL MES", pincho = false) {
  const g = new THREE.Group(); let ult = null;
  const L = lienzo(512, 640, (ctx, w, h, texto = "", sub = "") => {
    ctx.fillStyle = "#24302a"; ctx.fillRect(0, 0, w, h);
    const r = azar(5); for (let k = 0; k < 400; k++) { ctx.fillStyle = `rgba(255,255,255,${0.02 + r() * 0.04})`; ctx.fillRect(r() * w, r() * h, 6 + r() * 30, 2 + r() * 6); }
    ctx.textAlign = "center"; ctx.fillStyle = "#f4f1e8"; ctx.font = `700 52px "Comic Sans MS", ${FUENTE}`; ctx.fillText(titulo, w / 2, 95);
    if (sub) { ctx.font = `700 64px "Comic Sans MS", ${FUENTE}`; ctx.fillText(sub, w / 2, 215); }
    if (texto) { ctx.fillStyle = "#ffd166"; let f = 180; ctx.font = `900 ${f}px ${FUENTE}`; while (ctx.measureText(texto).width > w - 60) { f -= 6; ctx.font = `900 ${f}px ${FUENTE}`; } ctx.fillText(texto, w / 2, 410); }
    ctx.strokeStyle = "rgba(255,255,255,0.55)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(120, 505); ctx.quadraticCurveTo(256, 470, 392, 505); ctx.stroke();
  });
  const madera = mat("#a8794a", 0.7);
  const tabla = caja(1.0, 1.25, 0.05, [madera, madera, madera, madera, new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.9 }), madera], 0.02); tabla.position.set(0, 0.85, 0); tabla.rotation.x = -0.18; g.add(tabla);
  const marco = caja(1.1, 1.35, 0.04, madera, 0.02); marco.position.set(0, 0.85, -0.03); marco.rotation.x = -0.18; g.add(marco);
  if (pincho) { tabla.rotation.x = marco.rotation.x = -0.05; const palo = cilindro(0.035, 0.035, 0.9, madera, 8); palo.position.set(0, -0.2, -0.04); g.add(palo); }
  else for (const s of [-1, 1]) { const pata = caja(0.06, 1.55, 0.06, madera, 0.01); pata.position.set(0.5 * s, 0.75, -0.42); pata.rotation.x = 0.28; g.add(pata); }
  g.userData.poner = (texto, sub) => { const k = texto + "|" + sub; if (k !== ult) { ult = k; L.redibujar(texto, sub); } };
  return g;
}
// Carro de la compra de cuadros escoceses
export function carritoCompra() {
  const g = new THREE.Group();
  const esc = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#b3262f"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(20,40,70,0.55)"; for (let i = 0; i < w; i += 64) { ctx.fillRect(i + 8, 0, 22, h); ctx.fillRect(0, i + 8, w, 22); } ctx.fillStyle = "rgba(255,210,100,0.7)"; for (let i = 0; i < w; i += 64) { ctx.fillRect(i + 44, 0, 4, h); ctx.fillRect(0, i + 44, w, 4); } });
  esc.tex.wrapS = esc.tex.wrapT = THREE.RepeatWrapping; esc.tex.repeat.set(2, 3);
  const bolsa = sombra(new THREE.Mesh(new RoundedBoxGeometry(0.6, 0.9, 0.4, 4, 0.1), new THREE.MeshStandardMaterial({ map: esc.tex, roughness: 0.9 }))); bolsa.position.set(0, 0.78, 0); g.add(bolsa);
  const tapa = caja(0.62, 0.08, 0.42, mat("#2b2f36", 0.7), 0.04); tapa.position.set(0, 1.25, 0); g.add(tapa);
  const metal = mat("#c9ced4", 0.3, { metalness: 0.8 });
  for (const s of [-1, 1]) { const tubo = cilindro(0.02, 0.02, 1.5, metal, 8); tubo.position.set(0.26 * s, 0.85, -0.24); g.add(tubo); const rueda = cilindro(0.14, 0.14, 0.06, mat("#2b2f36", 0.6), 20); rueda.rotation.z = Math.PI / 2; rueda.position.set(0.33 * s, 0.14, -0.2); g.add(rueda); }
  const asa = cilindro(0.03, 0.03, 0.6, mat("#2b2f36", 0.5), 10); asa.rotation.z = Math.PI / 2; asa.position.set(0, 1.6, -0.24); g.add(asa);
  const pie = caja(0.55, 0.04, 0.3, metal, 0.01); pie.position.set(0, 0.3, 0.05); g.add(pie);
  g.rotation.x = -0.12;
  const h = new THREE.Group(); h.add(g); return h;
}
// Mazo de feria (en la mano derecha: el mango sigue al antebrazo)
export function mazoFeria() {
  const g = new THREE.Group();
  const mango = cilindro(0.04, 0.045, 1.1, mat("#d9b07a", 0.6), 10); mango.position.y = -0.3; g.add(mango);
  const cabeza = cilindro(0.18, 0.18, 0.56, mat("#c0392b", 0.5), 22); cabeza.rotation.z = Math.PI / 2; cabeza.position.y = -0.9; g.add(cabeza);
  for (const s of [-1, 1]) { const aro = cilindro(0.19, 0.19, 0.06, mat("#2b2f36", 0.4, { metalness: 0.6 }), 22); aro.rotation.z = Math.PI / 2; aro.position.set(0.25 * s, -0.9, 0); g.add(aro); }
  return g;
}
// Medidor de fuerza de feria: el disco sube hasta un nivel (0..1) y, si llega arriba, suena la campana.
// userData.actualizar(t, niveles=[{t, nivel}]). Marcas: +3,5 % (0,27), +8,8 % (0,62) y +14,2 % (campana)
export function medidorFuerza() {
  const g = new THREE.Group(), H = 3.1, Y0 = 0.55;
  const madera = mat("#8a5a34", 0.7), rojo = mat("#d62839", 0.5), oro = mat("#e2b84a", 0.25, { metalness: 0.85 });
  const base = caja(1.4, 0.3, 1.1, madera, 0.04); base.position.set(0, 0.15, 0.1); g.add(base);
  const pad = cilindro(0.3, 0.34, 0.12, rojo, 24); pad.position.set(0, 0.36, 0.35); g.add(pad);
  const marcas = [[0.27, "+3,5 %", "#ffd166"], [0.62, "+8,8 %", "#ff9f1c"]];
  const L = lienzo(256, 1280, (ctx, w, h) => {
    const gr = ctx.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, "#2a9d8f"); gr.addColorStop(0.45, "#e9c46a"); gr.addColorStop(1, "#e63946"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.85)"; for (let k = 1; k < 20; k++) { const y = h - (k / 20) * h; ctx.fillRect(0, y - 3, k % 5 ? 50 : 90, 6); ctx.fillRect(w - (k % 5 ? 50 : 90), y - 3, k % 5 ? 50 : 90, 6); }
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const [f, tx] of marcas) { const y = h - f * h; ctx.fillStyle = "#14213d"; redondeado(ctx, 14, y - 52, w - 28, 104, 22); ctx.fill(); ctx.fillStyle = "#ffffff"; ctx.font = `900 60px ${FUENTE}`; ctx.fillText(tx, w / 2, y + 2); }
    ctx.fillStyle = "#14213d"; redondeado(ctx, 14, 20, w - 28, 104, 22); ctx.fill(); ctx.fillStyle = "#ffd166"; ctx.font = `900 56px ${FUENTE}`; ctx.fillText("+14,2 %", w / 2, 74);
  });
  const tablero = caja(0.62, H, 0.12, [madera, madera, madera, madera, new THREE.MeshStandardMaterial({ map: L.tex, roughness: 0.6 }), madera], 0.02); tablero.position.set(0, Y0 + H / 2, -0.25); g.add(tablero);
  for (const s of [-1, 1]) { const poste = caja(0.12, H + 0.3, 0.16, rojo, 0.03); poste.position.set(0.37 * s, Y0 + H / 2 + 0.1, -0.22); g.add(poste); }
  const guia = cilindro(0.025, 0.025, H, mat("#c9ced4", 0.3, { metalness: 0.8 }), 8); guia.position.set(0, Y0 + H / 2, -0.1); g.add(guia);
  const disco = new THREE.Group(); g.add(disco);
  const dd = cilindro(0.22, 0.22, 0.1, oro, 28); dd.rotation.x = Math.PI / 2; disco.add(dd);
  const flecha = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.22, 3), rojo); flecha.rotation.z = Math.PI / 2; flecha.position.set(0.34, 0, 0); disco.add(flecha);
  const flecha2 = flecha.clone(); flecha2.rotation.z = -Math.PI / 2; flecha2.position.x = -0.34; disco.add(flecha2);
  const campana = new THREE.Group(); campana.position.set(0, Y0 + H + 0.32, -0.15); g.add(campana);
  const cp = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.3, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), oro)); campana.add(cp);
  const brilloC = new THREE.PointLight("#ffd166", 0, 4, 1.5); campana.add(brilloC);
  const ding = lienzo(512, 512, (ctx, w, h) => { ctx.fillStyle = "#ffd166"; ctx.beginPath(); for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2, rr = k % 2 ? 150 : 240; ctx.lineTo(w / 2 + Math.cos(a) * rr, h / 2 + Math.sin(a) * rr); } ctx.fill(); ctx.fillStyle = "#e63946"; ctx.font = `900 120px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("¡DING!", w / 2, h / 2 + 6); });
  const estrella = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: ding.tex, transparent: true, depthWrite: false })); estrella.position.set(0.0, Y0 + H + 0.4, 0.15); estrella.visible = false; g.add(estrella);
  g.userData.estrella = estrella;
  g.userData.actualizar = (t, niveles) => {
    let prev = 0, act = null;
    // cada nivel: {t, nivel, retraso} (retraso = segundos después del ancla, p. ej. lo que tarda en caer el mazo)
    for (const n of niveles) { const tn = n.t === undefined ? undefined : n.t + (n.retraso || 0); if (tn === undefined || tn > t) break; if (act) prev = act.nivel; act = { ...n, t: tn }; }
    let nivel = 0, k = 1;
    if (act) { k = lim01((t - act.t) / 0.55); nivel = prev + (act.nivel - prev) * (1 - Math.pow(1 - k, 3)); }
    disco.position.set(0, Y0 + 0.12 + (H - 0.24) * Math.min(1, nivel), -0.02);
    const arriba = act && act.nivel >= 1 && k >= 1, dt = arriba ? t - act.t - 0.55 : 0;
    campana.rotation.z = arriba ? 0.35 * Math.sin(dt * 22) * Math.exp(-dt * 2) : 0;
    brilloC.intensity = arriba ? 12 * Math.exp(-dt * 1.2) + 2 : 0;
    estrella.visible = !!arriba; if (arriba) { const s = Math.max(0.001, 1 + 0.12 * Math.sin(dt * 9)) * Math.min(1, dt / 0.25); estrella.scale.setScalar(s); estrella.rotation.z = 0.1 * Math.sin(dt * 5); }
  };
  return g;
}
// Cajero automático (va en la pared del banco): con dt >= 0 la pantalla da la pensión de enero y salen billetes
export function cajeroAutomatico() {
  const g = new THREE.Group(); let ult = -1;
  const marco = caja(1.3, 2.25, 0.3, mat("#3b4350", 0.4, { metalness: 0.5 }), 0.03); marco.position.set(0, 1.125, -0.1); g.add(marco);
  const panel = caja(1.05, 1.6, 0.16, mat("#c9ced6", 0.3, { metalness: 0.7 }), 0.03); panel.position.set(0, 1.0, 0.08); g.add(panel);
  const P = lienzo(512, 384, (ctx, w, h, ok = 0) => {
    const gr = ctx.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, ok ? "#1d6b45" : "#1f5fa8"); gr.addColorStop(1, ok ? "#12482f" : "#14213d"); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center";
    if (!ok) { ctx.font = `800 46px ${FUENTE}`; ctx.fillText("Bienvenido", w / 2, 150); ctx.font = `600 30px ${FUENTE}`; ctx.fillText("Introduzca su tarjeta", w / 2, 220); }
    else { ctx.font = `800 40px ${FUENTE}`; ctx.fillText("PENSIÓN DE ENERO", w / 2, 92); ctx.font = `900 120px ${FUENTE}`; ctx.fillStyle = "#ffd166"; ctx.fillText("✓", w / 2, 222); ctx.fillStyle = "#ffffff"; ctx.font = `800 44px ${FUENTE}`; ctx.fillText("Ya con la subida", w / 2, 310); }
  });
  const pant = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.5), new THREE.MeshStandardMaterial({ map: P.tex, emissive: "#ffffff", emissiveMap: P.tex, emissiveIntensity: 0.6, roughness: 0.3 })); pant.position.set(0, 1.42, 0.17); pant.rotation.x = -0.1; g.add(pant);
  const tec = lienzo(256, 192, (ctx, w, h) => { ctx.fillStyle = "#8f969e"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = "#e9ecef"; redondeado(ctx, 14 + i * 60, 10 + j * 45, 50, 36, 6); ctx.fill(); } const cs = ["#e63946", "#ffd166", "#2a9d8f"]; for (let j = 0; j < 3; j++) { ctx.fillStyle = cs[j]; redondeado(ctx, 196, 10 + j * 45, 50, 36, 6); ctx.fill(); } });
  const tecl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3), new THREE.MeshStandardMaterial({ map: tec.tex, roughness: 0.5 })); tecl.position.set(-0.1, 0.98, 0.2); tecl.rotation.x = -0.7; g.add(tecl);
  const ranura = caja(0.2, 0.05, 0.06, mat("#1f2328", 0.4), 0.01); ranura.position.set(0.33, 1.05, 0.18); g.add(ranura);
  const boca = caja(0.56, 0.07, 0.06, mat("#1f2328", 0.4), 0.01); boca.position.set(0, 0.74, 0.17); g.add(boca);
  const rt = rotulo("CAJERO 24 H", { w: 1024, h: 200, fondo: "#1f5fa8", color: "#ffffff", tam: 120 });
  const pr = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.24), new THREE.MeshStandardMaterial({ map: rt.tex, emissive: "#ffffff", emissiveMap: rt.tex, emissiveIntensity: 0.35 })); pr.position.set(0, 2.02, 0.06); g.add(pr);
  const B = lienzo(256, 128, (ctx, w, h) => { ctx.fillStyle = "#7fbf8f"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "#2f6b45"; ctx.lineWidth = 8; ctx.strokeRect(6, 6, w - 12, h - 12); ctx.fillStyle = "#1d4a30"; ctx.font = `900 70px ${FUENTE}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("50 €", w / 2, h / 2 + 4); });
  const billetes = []; for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.24), new THREE.MeshStandardMaterial({ map: B.tex, roughness: 0.8, side: THREE.DoubleSide })); b.visible = false; g.add(b); billetes.push(b); }
  g.userData.actualizar = (dt) => {
    const ok = dt >= 0 ? 1 : 0; if (ok !== ult) { ult = ok; P.redibujar(ok); }
    billetes.forEach((b, k) => { const tt = dt - 0.35 - k * 0.18; if (tt < 0) { b.visible = false; return; } b.visible = true; const s = lim01(tt / 0.4); b.position.set((k - 1) * 0.05, 0.74 + 0.02 * k, 0.17 + 0.22 * s); b.rotation.set(-Math.PI / 2 + 0.5 * s, 0, (k - 1) * 0.15); });
  };
  return g;
}
// Silla de bar de madera curvada (para sentar a un muñeco)
export function sillaBar() {
  const g = new THREE.Group(), madera = mat("#5a3420", 0.55);
  const asiento = cilindro(0.34, 0.34, 0.06, mat("#7a4a2a", 0.6), 24); asiento.position.y = 0.5; g.add(asiento);
  for (const [x, z] of [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]]) { const p = cilindro(0.025, 0.03, 0.5, madera, 8); p.position.set(x, 0.25, z); g.add(p); }
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.02, 8, 24), madera); aro.rotation.x = Math.PI / 2; aro.position.y = 0.2; g.add(aro);
  const resp = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.03, 8, 24, Math.PI), madera); resp.position.set(0, 0.95, -0.3); g.add(resp);
  for (const s of [-1, 1]) { const pa = cilindro(0.025, 0.025, 0.5, madera, 8); pa.position.set(0.3 * s, 0.75, -0.3); g.add(pa); }
  return g;
}
// Velador de mármol con dos tazas de chocolate y un plato de churros
export function velador() {
  const g = new THREE.Group();
  const marmol = texRuido("#f1eee8", 256, 256, 1500, 191, ["150,150,160"], 0.12);
  const tapa = cilindro(0.55, 0.55, 0.05, new THREE.MeshStandardMaterial({ map: marmol.tex, roughness: 0.2 }), 32); tapa.position.y = 0.95; g.add(tapa);
  const pie = cilindro(0.05, 0.07, 0.92, mat("#1f2328", 0.4, { metalness: 0.6 }), 10); pie.position.y = 0.48; g.add(pie);
  const base = cilindro(0.3, 0.34, 0.05, mat("#1f2328", 0.4, { metalness: 0.6 }), 24); base.position.y = 0.03; g.add(base);
  const loza = mat("#ffffff", 0.25), choco = mat("#4a2414", 0.35);
  for (const [x, z] of [[-0.25, 0.1], [0.27, 0.12]]) { const pl = cilindro(0.15, 0.13, 0.02, loza, 24); pl.position.set(x, 0.985, z); g.add(pl); const tz = cilindro(0.1, 0.075, 0.16, loza, 20); tz.position.set(x, 1.07, z); g.add(tz); const ch = new THREE.Mesh(new THREE.CircleGeometry(0.092, 20), choco); ch.rotation.x = -Math.PI / 2; ch.position.set(x, 1.14, z); g.add(ch); }
  const plato = cilindro(0.2, 0.17, 0.025, loza, 24); plato.position.set(0, 0.99, -0.2); g.add(plato);
  const masa = mat("#d9a24e", 0.6);
  for (let k = 0; k < 5; k++) { const c = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.035, 8, 16, Math.PI * 1.2), masa)); c.rotation.set(-Math.PI / 2, 0, k * 1.2); c.position.set(-0.06 + (k % 3) * 0.06, 1.03 + Math.floor(k / 3) * 0.04, -0.22 + (k % 2) * 0.05); g.add(c); }
  return g;
}

// =====================================================================================================
// 20-12-2026 · 30 años cotizados: carpintería, huerto y cocina; manómetro, plantas que crecen, tarta,
// balanza y regadera.
// =====================================================================================================
// ---------- Carpintería: suelo de cemento con serrín, pared encalada con friso de madera, panel de herramientas,
// banco de trabajo con tornillo y tablones, estantería con botes de pintura, ventana y lámpara colgante ----------
export function taller() {
  const g = new THREE.Group(), ZP = -3.4, r = azar(301);
  const ce = texRuido("#b8ad9b", 512, 512, 20000, 303, ["90,80,60", "255,250,235"], 0.08); ce.tex.wrapS = ce.tex.wrapT = THREE.RepeatWrapping; ce.tex.repeat.set(8, 5);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), new THREE.MeshStandardMaterial({ map: ce.tex, roughness: 0.85 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 3; suelo.receiveShadow = true; g.add(suelo);
  // serrín y virutas por el suelo
  const serrin = mat("#e2c58f", 0.9);
  for (let k = 0; k < 60; k++) { const v = new THREE.Mesh(new THREE.TorusGeometry(0.05 + r() * 0.05, 0.012, 5, 10, Math.PI * 1.4), serrin); v.rotation.set(Math.PI / 2 + (r() - 0.5), r() * 6, 0); v.position.set(-4 + r() * 5, 0.02, -2.2 + r() * 2.4); g.add(v); }
  const fr = texMadera(1024, 512, 6, "#9c6b42"); fr.tex.wrapS = THREE.RepeatWrapping; fr.tex.repeat.set(6, 1);
  const friso = new THREE.Mesh(new THREE.PlaneGeometry(30, 1.4), new THREE.MeshStandardMaterial({ map: fr.tex, roughness: 0.7 })); friso.position.set(0, 0.7, ZP); g.add(friso);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(30, 8.6), estuco("#ece3d0", 305, 5)); pared.position.set(0, 5.7, ZP - 0.01); g.add(pared);
  const moldura = caja(30, 0.08, 0.08, mat("#6b4a33", 0.6), 0.01); moldura.position.set(0, 1.42, ZP + 0.04); g.add(moldura);
  // Panel de herramientas perforado con siluetas
  const pan = lienzo(1024, 640, (ctx, w, h) => {
    ctx.fillStyle = "#c7a374"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(60,35,15,0.55)";
    for (let x = 48; x < w; x += 96) for (let y = 48; y < h; y += 96) { ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); } // separados y grandes: a 40 px hacían moiré y el panel parpadeaba (20-12-2026)
    ctx.fillStyle = "rgba(40,30,25,0.22)";
    const sil = (x, y, w2, h2, rr = 8) => { ctx.beginPath(); ctx.roundRect(x, y, w2, h2, rr); ctx.fill(); };
    sil(80, 70, 40, 260); sil(60, 60, 80, 60); sil(200, 70, 30, 300); sil(290, 80, 220, 120, 14); sil(560, 70, 26, 240); sil(620, 70, 26, 200); sil(680, 70, 26, 160); sil(760, 90, 180, 60); sil(300, 300, 160, 40); sil(560, 360, 360, 50);
  });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.1), new THREE.MeshStandardMaterial({ map: pan.tex, roughness: 0.8 })); panel.position.set(-2.4, 3.0, ZP + 0.06); g.add(panel);
  const marcoP = caja(3.55, 2.25, 0.05, mat("#6b4a33", 0.6), 0.02); marcoP.position.set(-2.4, 3.0, ZP + 0.005); g.add(marcoP);
  // herramientas en 3D colgadas: martillos, sierra, llaves, serrucho
  const acero = mat("#9aa3ad", 0.3, { metalness: 0.85 }), mango = mat("#a0522d", 0.5), rojo = mat("#c0392b", 0.45);
  for (const [x, col] of [[-3.82, mango], [-3.45, rojo]]) { const m = cilindro(0.035, 0.035, 0.7, col, 8); m.position.set(x, 3.25, ZP + 0.12); g.add(m); const c = caja(0.28, 0.1, 0.1, acero, 0.02); c.position.set(x, 3.62, ZP + 0.12); g.add(c); }
  const sierra = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape().moveTo(0, 0).lineTo(0.9, 0.06).lineTo(0.9, -0.22).lineTo(0, -0.3).lineTo(0, 0)), mat("#c9ced4", 0.25, { metalness: 0.8, side: THREE.DoubleSide })); sierra.position.set(-3.0, 3.6, ZP + 0.1); g.add(sierra);
  const asaS = caja(0.26, 0.32, 0.06, mat("#8a5a34", 0.5), 0.04); asaS.position.set(-3.12, 3.47, ZP + 0.11); g.add(asaS);
  for (let k = 0; k < 3; k++) { const ll = caja(0.08, 0.75 - k * 0.12, 0.03, acero, 0.015); ll.position.set(-2.05 + k * 0.2, 3.35 - k * 0.06, ZP + 0.1); g.add(ll); }
  const metro = caja(0.36, 0.36, 0.12, mat("#f4c430", 0.4), 0.06); metro.position.set(-1.35, 3.45, ZP + 0.12); g.add(metro);
  // Banco de trabajo
  const madC = mat("#c89562", 0.55), madO = mat("#7a5232", 0.6);
  const tapa = caja(3.6, 0.14, 1.0, new THREE.MeshStandardMaterial({ map: texMadera(1024, 512, 5, "#c89562").tex, roughness: 0.55 }), 0.02); tapa.position.set(-2.4, 1.0, -2.75); g.add(tapa);
  for (const x of [-4.05, -0.75]) for (const z of [-3.15, -2.35]) { const p = caja(0.12, 0.93, 0.12, madO, 0.01); p.position.set(x, 0.47, z); g.add(p); }
  const balda = caja(3.4, 0.06, 0.8, madO, 0.01); balda.position.set(-2.4, 0.3, -2.75); g.add(balda);
  for (let k = 0; k < 4; k++) { const tb = caja(3.0, 0.07, 0.22, madC, 0.01); tb.position.set(-2.4, 0.37 + k * 0.075, -2.6 - (k % 2) * 0.25); g.add(tb); }
  const tornillo = caja(0.45, 0.32, 0.3, mat("#3f6f9a", 0.4, { metalness: 0.5 }), 0.03); tornillo.position.set(-3.95, 1.2, -2.3); g.add(tornillo);
  const husillo = cilindro(0.03, 0.03, 0.5, acero, 8); husillo.rotation.x = Math.PI / 2; husillo.position.set(-3.95, 1.15, -2.0); g.add(husillo);
  const listón = caja(1.6, 0.08, 0.16, madC, 0.01); listón.position.set(-2.9, 1.11, -2.6); listón.rotation.y = 0.08; g.add(listón);
  const cepillo = caja(0.5, 0.14, 0.16, mat("#9c6b42", 0.5), 0.03); cepillo.position.set(-2.0, 1.14, -2.55); g.add(cepillo);
  for (let k = 0; k < 10; k++) { const v = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 5, 10, Math.PI * 1.5), serrin); v.rotation.set(r() * 3, r() * 3, 0); v.position.set(-1.7 + r() * 0.7, 1.1, -2.9 + r() * 0.5); g.add(v); }
  // Estantería con botes de pintura y cajas
  const est = new THREE.Group(); est.position.set(3.3, 0, -3.0); g.add(est);
  for (const y of [0.05, 1.0, 1.95, 2.9]) { const b = caja(2.0, 0.06, 0.6, madO, 0.01); b.position.y = y; est.add(b); }
  for (const x of [-0.98, 0.98]) { const l = caja(0.06, 2.95, 0.6, madO, 0.01); l.position.set(x, 1.47, 0); est.add(l); }
  const botes = ["#2a9d8f", "#e9c46a", "#e76f51", "#3d5a80", "#f4f1de", "#8ab17d"];
  for (let f = 0; f < 3; f++) for (let k = 0; k < 4; k++) {
    if ((f + k) % 3 === 0) { const cj = caja(0.4, 0.3, 0.35, mat("#c8a171", 0.85), 0.01); cj.position.set(-0.65 + k * 0.43, 0.25 + f * 0.95, 0); est.add(cj); continue; }
    const bt = cilindro(0.15, 0.15, 0.34, mat(botes[(f * 4 + k) % 6], 0.4), 18); bt.position.set(-0.65 + k * 0.43, 0.26 + f * 0.95, 0); est.add(bt);
    const tp = cilindro(0.155, 0.155, 0.03, acero, 18); tp.position.set(-0.65 + k * 0.43, 0.44 + f * 0.95, 0); est.add(tp);
  }
  // Tablones apoyados en la pared
  for (let k = 0; k < 4; k++) { const tb = caja(0.26, 3.4, 0.07, mat(["#d8a873", "#c89562", "#b98a5a", "#e0b483"][k], 0.6), 0.01); tb.position.set(5.0 + k * 0.3, 1.66, ZP + 0.35); tb.rotation.z = 0.08; tb.rotation.x = -0.1; g.add(tb); }
  // Ventana con cielo
  const vent = lienzo(512, 512, (ctx, w, h) => { const gg = ctx.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, "#8ec5ea"); gg.addColorStop(1, "#e4f2fb"); ctx.fillStyle = gg; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#9cc58a"; ctx.beginPath(); ctx.arc(120, 520, 180, 0, 7); ctx.arc(420, 540, 200, 0, 7); ctx.fill(); });
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.6), new THREE.MeshBasicMaterial({ map: vent.tex })); vid.position.set(1.1, 3.1, ZP + 0.02); g.add(vid);
  const mv = mat("#5a7a5a", 0.5);
  for (const [w2, h2, x, y] of [[1.9, 0.1, 1.1, 3.95], [1.9, 0.1, 1.1, 2.25], [0.1, 1.8, 0.2, 3.1], [0.1, 1.8, 2.0, 3.1], [0.06, 1.6, 1.1, 3.1], [1.7, 0.06, 1.1, 3.1]]) { const m = caja(w2, h2, 0.08, mv, 0.01); m.position.set(x, y, ZP + 0.06); g.add(m); }
  const alf = caja(2.0, 0.08, 0.25, mv, 0.01); alf.position.set(1.1, 2.18, ZP + 0.12); g.add(alf);
  const maceta = planta(azar(307)); maceta.scale.setScalar(0.45); maceta.position.set(1.5, 2.22, ZP + 0.15); g.add(maceta);
  // Rótulo de la carpintería (ocultable)
  const rt = rotulo("CARPINTERÍA ANDRÉS", { w: 1024, h: 160, fondo: "#6b4a33", color: "#fff1c9", tam: 90 });
  const pr = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.56), new THREE.MeshStandardMaterial({ map: rt.tex, roughness: 0.6 })); pr.position.set(-2.4, 4.55, ZP + 0.03); g.add(pr);
  g.userData.partes = { rotulo: pr };
  // Lámpara colgante y luz
  const cable = cilindro(0.01, 0.01, 2.0, mat("#222", 0.5), 4); cable.position.set(-1.6, 6.0, -1.6); g.add(cable);
  const tul = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.4, 24, 1, true), mat("#2f5d50", 0.5, { side: THREE.DoubleSide })); tul.position.set(-1.6, 4.85, -1.6); g.add(tul);
  const bom = esferaS(0.12, matLuz("#fff1c9", 1.4)); bom.position.set(-1.6, 4.7, -1.6); g.add(bom);
  const lamp = new THREE.Group(); [cable, tul, bom].forEach((o) => lamp.add(o)); g.add(lamp); g.userData.partes = { ...(g.userData.partes || {}), lampara: lamp };
  const luz = new THREE.PointLight("#ffe2b0", 9, 14, 1.4); luz.position.set(-1.0, 4.6, 1.5); g.add(luz);
  return g;
}

// ---------- Huerto: tierra con bancales de lechugas y tomateras, valla de madera, caseta de aperos, árbol,
// espantapájaros, regadera y montes al fondo ----------
export function huerto() {
  const g = new THREE.Group(), r = azar(311);
  const tie = texRuido("#8a6544", 512, 512, 26000, 313, ["50,30,15", "190,150,110"], 0.12); tie.tex.wrapS = tie.tex.wrapT = THREE.RepeatWrapping; tie.tex.repeat.set(10, 6);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshStandardMaterial({ map: tie.tex, roughness: 0.95 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = -2; suelo.receiveShadow = true; g.add(suelo);
  const cesped = texRuido("#7fae5c", 512, 512, 20000, 317, ["40,80,30", "190,230,140"], 0.12); cesped.tex.wrapS = cesped.tex.wrapT = THREE.RepeatWrapping; cesped.tex.repeat.set(14, 3);
  const prado = new THREE.Mesh(new THREE.PlaneGeometry(60, 12), new THREE.MeshStandardMaterial({ map: cesped.tex, roughness: 0.95 })); prado.rotation.x = -Math.PI / 2; prado.position.set(0, 0.01, -12); prado.receiveShadow = true; g.add(prado);
  // Bancales con lechugas, coles y tomateras con cañas
  const tierraM = mat("#6b4a30", 0.95), verdes = ["#7bbf5a", "#5f9c4f", "#94c96a"].map((c) => mat(c, 0.75)), tomate = mat("#d62828", 0.4), cana = mat("#d9c08a", 0.7);
  const bancal = (x, z, largo, tipo) => {
    const b = caja(largo, 0.25, 0.9, tierraM, 0.08); b.position.set(x, 0.12, z); g.add(b);
    for (let k = 0; k < Math.floor(largo / 0.6); k++) {
      const px = x - largo / 2 + 0.35 + k * 0.6;
      if (tipo === "lechuga") { const l = new THREE.Group(); for (let j = 0; j < 7; j++) { const h = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), verdes[j % 3])); h.scale.set(1, 0.6, 1); h.position.set((r() - 0.5) * 0.2, 0.08 + r() * 0.06, (r() - 0.5) * 0.2); l.add(h); } l.position.set(px, 0.25, z); g.add(l); }
      else { const t2 = new THREE.Group(); const c = cilindro(0.02, 0.02, 1.7, cana, 5); c.position.y = 0.85; t2.add(c); for (let j = 0; j < 8; j++) { const h = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 1), verdes[j % 3])); h.position.set((r() - 0.5) * 0.35, 0.3 + j * 0.17, (r() - 0.5) * 0.3); t2.add(h); } for (let j = 0; j < 4; j++) { const tm = esferaS(0.07, tomate); tm.position.set((r() - 0.5) * 0.3, 0.4 + r() * 0.9, 0.12 + r() * 0.08); t2.add(tm); } t2.position.set(px, 0.25, z); g.add(t2); }
    }
  };
  bancal(-4.2, -2.6, 4.2, "tomate"); bancal(3.6, -2.6, 4.8, "tomate"); bancal(-0.3, -4.2, 6.0, "lechuga"); bancal(-6.5, -0.9, 2.4, "lechuga"); bancal(6.4, -0.9, 2.4, "lechuga");
  // Valla de madera
  const vm = mat("#b08a5c", 0.8);
  for (let x = -12; x <= 12; x += 1.0) { const p = caja(0.12, 1.3, 0.08, vm, 0.02); p.position.set(x, 0.65, -6.2); g.add(p); }
  for (const y of [0.45, 1.05]) { const tv = caja(24.5, 0.1, 0.05, vm, 0.01); tv.position.set(0, y, -6.14); g.add(tv); }
  // Caseta de aperos con tejado de chapa
  const cas = new THREE.Group(); cas.position.set(5.2, 0, -4.6); g.add(cas);
  const tb = texMadera(512, 512, 7, "#5f8a9c"); const cuerpo = caja(2.6, 2.4, 1.8, new THREE.MeshStandardMaterial({ map: tb.tex, roughness: 0.75 }), 0.03); cuerpo.position.y = 1.2; cas.add(cuerpo);
  const chapa = lienzo(256, 256, (ctx, w, h) => { for (let x = 0; x < w; x += 16) { ctx.fillStyle = (x / 16) % 2 ? "#b9bec4" : "#9aa1a8"; ctx.fillRect(x, 0, 16, h); } }); chapa.tex.wrapS = THREE.RepeatWrapping; chapa.tex.repeat.set(3, 1);
  const tej = caja(3.0, 0.08, 2.3, new THREE.MeshStandardMaterial({ map: chapa.tex, roughness: 0.4, metalness: 0.4 }), 0.01); tej.position.set(0, 2.55, 0.1); tej.rotation.x = 0.18; cas.add(tej);
  const puerta = caja(0.9, 1.8, 0.05, mat("#3f6474", 0.6), 0.02); puerta.position.set(-0.4, 0.92, 0.92); cas.add(puerta);
  const azada = cilindro(0.03, 0.03, 1.8, mat("#a0743f", 0.6), 6); azada.position.set(0.75, 0.9, 1.0); azada.rotation.z = 0.15; cas.add(azada);
  const hoja = caja(0.28, 0.2, 0.03, mat("#6c7378", 0.4, { metalness: 0.7 }), 0.01); hoja.position.set(0.88, 1.8, 1.0); cas.add(hoja);
  // Árbol, espantapájaros, regadera y carretilla
  const ar = arbol(azar(319), 3.4); ar.position.set(-7.5, 0, -5.0); g.add(ar);
  const ar2 = arbol(azar(323), 2.8); ar2.position.set(9.5, 0, -7.0); g.add(ar2);
  const esp = new THREE.Group(); esp.position.set(-2.6, 0, -5.4); g.add(esp);
  const palo = cilindro(0.05, 0.05, 2.6, cana, 6); palo.position.y = 1.3; esp.add(palo);
  const brazos = cilindro(0.04, 0.04, 1.6, cana, 6); brazos.rotation.z = Math.PI / 2; brazos.position.y = 1.95; esp.add(brazos);
  const camisa = caja(0.8, 0.8, 0.3, mat("#c0392b", 0.9), 0.08); camisa.position.y = 1.75; esp.add(camisa);
  const cabeza = esferaS(0.26, mat("#e9d8a6", 0.9)); cabeza.position.y = 2.45; esp.add(cabeza);
  const ala = cilindro(0.48, 0.48, 0.04, mat("#d9b45a", 0.8), 20); ala.position.y = 2.62; esp.add(ala);
  const copa = cilindro(0.22, 0.26, 0.25, mat("#d9b45a", 0.8), 16); copa.position.y = 2.76; esp.add(copa);
  const reg = regadera(); reg.position.set(1.9, 0, -1.8); reg.rotation.y = -0.6; g.add(reg);
  // cielo y montes
  g.add(cieloLejano("montes"));
  return g;
}

// ---------- Cocina: suelo de baldosa a cuadros, azulejo blanco con cenefa verde, muebles bajos y altos, fogón,
// fregadero, nevera con imanes, ventana con cortina, mesa con mantel de cuadros ----------
export function cocina() {
  const g = new THREE.Group(), ZP = -3.4;
  const bal = lienzo(256, 256, (ctx, w, h) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = (i + j) % 2 ? "#a65a3a" : "#e8dcc6"; ctx.fillRect(i * 128, j * 128, 128, 128); } });
  bal.tex.wrapS = bal.tex.wrapT = THREE.RepeatWrapping; bal.tex.repeat.set(15, 8);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(30, 16), new THREE.MeshStandardMaterial({ map: bal.tex, roughness: 0.4 })); suelo.rotation.x = -Math.PI / 2; suelo.position.z = 3; suelo.receiveShadow = true; g.add(suelo);
  const az = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#d5dcd8"; ctx.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { ctx.fillStyle = "#fbfbf6"; ctx.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } });
  az.tex.wrapS = az.tex.wrapT = THREE.RepeatWrapping; az.tex.repeat.set(20, 2.6);
  const alic = new THREE.Mesh(new THREE.PlaneGeometry(30, 2.6), new THREE.MeshStandardMaterial({ map: az.tex, roughness: 0.25 })); alic.position.set(0, 1.3, ZP); g.add(alic);
  const cen = caja(30, 0.16, 0.03, mat("#3f8f5a", 0.3), 0.01); cen.position.set(0, 2.66, ZP + 0.02); g.add(cen);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(30, 8), estuco("#f3e2b8", 331, 5)); pared.position.set(0, 6.7, ZP - 0.01); g.add(pared);
  // muebles bajos con encimera, fregadero y fogón (a la derecha); a la izquierda, pared libre para el calendario
  const frente = mat("#7fae9c", 0.55), encM = mat("#e9e4da", 0.3), metal = mat("#c9ced4", 0.25, { metalness: 0.8 });
  for (let k = 0; k < 5; k++) { const m = caja(0.98, 0.86, 0.7, frente, 0.03); m.position.set(0.0 + k * 1.0, 0.45, ZP + 0.37); g.add(m); const tir = caja(0.3, 0.05, 0.05, metal, 0.02); tir.position.set(0.0 + k * 1.0, 0.75, ZP + 0.74); g.add(tir); }
  const enc = caja(5.1, 0.07, 0.78, encM, 0.02); enc.position.set(2.0, 0.92, ZP + 0.38); g.add(enc);
  const pila = caja(0.8, 0.04, 0.5, metal, 0.02); pila.position.set(1.0, 0.96, ZP + 0.38); g.add(pila);
  const grifo = cilindro(0.025, 0.025, 0.4, metal, 8); grifo.position.set(1.0, 1.15, ZP + 0.15); g.add(grifo);
  const caño = cilindro(0.02, 0.02, 0.25, metal, 8); caño.rotation.x = Math.PI / 2; caño.position.set(1.0, 1.33, ZP + 0.27); g.add(caño);
  const fog = caja(0.9, 0.05, 0.6, mat("#2b2f36", 0.4), 0.02); fog.position.set(3.2, 0.97, ZP + 0.38); g.add(fog);
  for (const [x, z] of [[2.98, 0.25], [3.42, 0.25], [2.98, 0.5], [3.42, 0.5]]) { const q = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.015, 6, 18), mat("#555", 0.5)); q.rotation.x = Math.PI / 2; q.position.set(x, 1.0, ZP + z); g.add(q); }
  const olla = cilindro(0.22, 0.2, 0.3, mat("#c24b43", 0.35), 20); olla.position.set(3.42, 1.15, ZP + 0.5); g.add(olla);
  const cafetera = new THREE.Group(); const c1 = cilindro(0.1, 0.12, 0.22, metal, 8); c1.position.y = 0.11; cafetera.add(c1); const c2 = cilindro(0.12, 0.1, 0.22, metal, 8); c2.position.y = 0.33; cafetera.add(c2); cafetera.position.set(2.98, 1.0, ZP + 0.25); g.add(cafetera);
  // muebles altos
  for (let k = 0; k < 4; k++) { const m = caja(0.98, 0.9, 0.45, mat("#e9f1ec", 0.5), 0.03); m.position.set(0.5 + k * 1.0, 3.35, ZP + 0.24); g.add(m); const tir = caja(0.05, 0.25, 0.05, metal, 0.02); tir.position.set(0.85 + k * 1.0, 3.1, ZP + 0.48); g.add(tir); }
  // nevera con imanes
  const nev = caja(1.1, 2.6, 0.8, mat("#f1f3f4", 0.25), 0.08); nev.position.set(5.3, 1.3, ZP + 0.42); g.add(nev);
  const asaN = caja(0.05, 0.7, 0.06, metal, 0.02); asaN.position.set(4.85, 1.5, ZP + 0.85); g.add(asaN);
  for (const [x, y, c] of [[5.4, 2.1, "#e76f51"], [5.6, 1.8, "#2a9d8f"], [5.25, 1.6, "#e9c46a"]]) { const im = cilindro(0.07, 0.07, 0.03, mat(c, 0.4), 12); im.rotation.x = Math.PI / 2; im.position.set(x, y, ZP + 0.83); g.add(im); }
  const nota = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.38), mat("#fff8c4", 0.9)); nota.position.set(5.45, 1.95, ZP + 0.825); nota.rotation.z = 0.08; g.add(nota);
  // ventana con cortina (centro-izquierda, encima de nada)
  const vent = lienzo(512, 512, (ctx, w, h) => { const gg = ctx.createLinearGradient(0, 0, 0, h); gg.addColorStop(0, "#8ec5ea"); gg.addColorStop(1, "#e4f2fb"); ctx.fillStyle = gg; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#c9d3df"; ctx.fillRect(0, 330, 200, 200); ctx.fillStyle = "#b9c6d4"; ctx.fillRect(260, 280, 160, 260); });
  const vid = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.4), new THREE.MeshBasicMaterial({ map: vent.tex })); vid.position.set(-0.9, 3.5, ZP + 0.02); g.add(vid);
  const mv = mat("#ffffff", 0.4);
  for (const [w2, h2, x, y] of [[1.7, 0.1, -0.9, 4.25], [1.7, 0.1, -0.9, 2.75], [0.1, 1.6, -1.75, 3.5], [0.1, 1.6, -0.05, 3.5], [0.06, 1.4, -0.9, 3.5]]) { const m = caja(w2, h2, 0.08, mv, 0.01); m.position.set(x, y, ZP + 0.06); g.add(m); }
  const cort = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#fdf6e3"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "#e07a5f"; for (let x = 0; x < w; x += 32) for (let y = 0; y < h; y += 32) if (((x + y) / 32) % 2 === 0) ctx.fillRect(x, y, 32, 32); });
  const cu = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.45), new THREE.MeshStandardMaterial({ map: cort.tex, roughness: 0.9, side: THREE.DoubleSide })); cu.position.set(-0.9, 4.1, ZP + 0.12); g.add(cu);
  // mesa con mantel de cuadros
  const man = lienzo(256, 256, (ctx, w, h) => { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); ctx.fillStyle = "rgba(42,110,170,0.55)"; for (let x = 0; x < w; x += 32) ctx.fillRect(x, 0, 16, h); for (let y = 0; y < h; y += 32) ctx.fillRect(0, y, w, 16); });
  man.tex.wrapS = man.tex.wrapT = THREE.RepeatWrapping; man.tex.repeat.set(3, 2);
  const mesa = new THREE.Group(); mesa.position.set(0.3, 0, -1.6); g.add(mesa);
  const tapaM = caja(2.0, 0.08, 1.1, new THREE.MeshStandardMaterial({ map: man.tex, roughness: 0.85 }), 0.02); tapaM.position.y = 1.0; mesa.add(tapaM);
  const faldon = caja(2.04, 0.3, 1.14, new THREE.MeshStandardMaterial({ map: man.tex, roughness: 0.85 }), 0.02); faldon.position.y = 0.85; mesa.add(faldon);
  for (const x of [-0.9, 0.9]) for (const z of [-0.45, 0.45]) { const p = caja(0.08, 0.8, 0.08, mat("#7a5232", 0.6), 0.01); p.position.set(x, 0.4, z); mesa.add(p); }
  const taza = cilindro(0.09, 0.07, 0.14, mat("#ffffff", 0.3), 16); taza.position.set(-0.7, 1.11, 0.2); mesa.add(taza);
  const luz = new THREE.PointLight("#ffe9c4", 7, 14, 1.4); luz.position.set(0, 4.8, 2); g.add(luz);
  return g;
}

// Manómetro grande de pared: «% de tu pensión», aguja de 50 a 100. userData.actualizar(t, valores=[{t, v}], inicial)
export function manometro(inicial = 100) {
  const g = new THREE.Group(); let ult = null;
  const ang = (v) => (-120 + (Math.min(100, Math.max(50, v)) - 50) / 50 * 240) * Math.PI / 180;
  const esf = lienzo(1024, 1024, (ctx, w, h, v = inicial) => {
    const cx = w / 2, cy = h / 2; ctx.fillStyle = "#fbf7ee"; ctx.beginPath(); ctx.arc(cx, cy, 500, 0, 7); ctx.fill();
    const arco = (a0, a1, col) => { ctx.strokeStyle = col; ctx.lineWidth = 60; ctx.beginPath(); ctx.arc(cx, cy, 400, a0 - Math.PI / 2, a1 - Math.PI / 2); ctx.stroke(); };
    arco(ang(50), ang(85.5), "#f4a261"); arco(ang(85.5), ang(99.3), "#e9c46a"); arco(ang(99.3), ang(100), "#2a9d8f");
    ctx.strokeStyle = "#13213b"; ctx.fillStyle = "#13213b"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (let k = 50; k <= 100; k += 5) { const a = ang(k) - Math.PI / 2, lar = k % 10 === 0 ? 70 : 40; ctx.lineWidth = k % 10 === 0 ? 10 : 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 440, cy + Math.sin(a) * 440); ctx.lineTo(cx + Math.cos(a) * (440 - lar), cy + Math.sin(a) * (440 - lar)); ctx.stroke(); if (k % 10 === 0) { ctx.font = `800 64px ${FUENTE}`; ctx.fillText(String(k), cx + Math.cos(a) * 300, cy + Math.sin(a) * 300); } }
    ctx.font = `800 52px ${FUENTE}`; ctx.fillStyle = "#5a6478"; ctx.fillText("% DE TU PENSIÓN", cx, cy + 200);
    const txt = Math.abs(v - Math.round(v)) < 0.05 ? `${Math.round(v)} %` : `${v.toFixed(2).replace(".", ",")} %`;
    ctx.fillStyle = v >= 99.9 ? "#1f9d6b" : "#c24b43"; ctx.font = `900 140px ${FUENTE}`; ctx.fillText(txt, cx, cy + 330);
  });
  const cuerpo = cilindro(1.0, 1.0, 0.18, mat("#b08d57", 0.3, { metalness: 0.8 }), 48); cuerpo.rotation.x = Math.PI / 2; g.add(cuerpo);
  const cara = new THREE.Mesh(new THREE.CircleGeometry(0.9, 64), new THREE.MeshStandardMaterial({ map: esf.tex, roughness: 0.5 })); cara.position.z = 0.095; g.add(cara);
  const vidrio = new THREE.Mesh(new THREE.CircleGeometry(0.9, 64), new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.08, roughness: 0.05 })); vidrio.position.z = 0.13; g.add(vidrio);
  const eje = new THREE.Group(); eje.position.z = 0.11; g.add(eje);
  const aguja = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape().moveTo(-0.035, 0).lineTo(0, 0.72).lineTo(0.035, 0).lineTo(0, -0.12).lineTo(-0.035, 0)), mat("#c24b43", 0.4)); eje.add(aguja);
  const boton = cilindro(0.07, 0.07, 0.05, mat("#13213b", 0.3), 20); boton.rotation.x = Math.PI / 2; boton.position.z = 0.12; g.add(boton);
  g.userData.actualizar = (t, valores = []) => {
    let v = inicial, desde = inicial;
    for (const x of valores) { if (x.t === undefined || t < x.t) break; const k = Math.min(1, (t - x.t) / 0.7); const e = 1 - Math.pow(1 - k, 3); v = desde + (x.v - desde) * e + (k < 1 ? Math.sin(k * 9) * (1 - k) * 0.8 : 0); desde = x.v; }
    eje.rotation.z = -ang(v);
    const mostrar = Math.round(v * 100) / 100; if (mostrar !== ult) { ult = mostrar; esf.redibujar(mostrar); }
  };
  return g;
}

// Plantas que crecen con su etiqueta: filas = [{t, titulo, texto, alto}]. Crecen desde el suelo en su momento.
export function plantasCrecen(filas = []) {
  const g = new THREE.Group(), r = azar(337), sep = 1.05, plantas = [];
  const verdes = ["#5f9c4f", "#7bbf5a", "#4f8a46"].map((c) => mat(c, 0.75)), tomate = mat("#d62828", 0.4), cana = mat("#d9c08a", 0.7);
  filas.forEach((f, i) => {
    const x = (i - (filas.length - 1) / 2) * sep, alto = f.alto || 1.2;
    const maceta = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.45, 24), mat("#b8643c", 0.65))); maceta.position.set(x, 0.225, 0); g.add(maceta);
    const tierra = new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), mat("#4a3322", 1)); tierra.rotation.x = -Math.PI / 2; tierra.position.set(x, 0.44, 0); g.add(tierra);
    const p = new THREE.Group(); p.position.set(x, 0.44, 0); g.add(p);
    const c = cilindro(0.02, 0.02, alto + 0.2, cana, 5); c.position.y = (alto + 0.2) / 2; p.add(c);
    const n = Math.round(alto * 6);
    for (let j = 0; j < n; j++) { const h = sombra(new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 1), verdes[j % 3])); h.position.set((r() - 0.5) * 0.36, 0.15 + (j / n) * alto, (r() - 0.5) * 0.3); p.add(h); }
    for (let j = 0; j < Math.max(1, Math.round(alto * 2.5)); j++) { const tm = esferaS(0.075, tomate); tm.position.set((r() - 0.5) * 0.3, 0.3 + r() * (alto - 0.3), 0.14 + r() * 0.06); p.add(tm); }
    // etiqueta en un palo delante de la maceta
    const et = lienzo(512, 320, (ctx, w, h) => { ctx.fillStyle = "#fffdf6"; redondeado(ctx, 0, 0, w, h, 30); ctx.fill(); ctx.strokeStyle = "#3f7a3a"; ctx.lineWidth = 14; redondeado(ctx, 7, 7, w - 14, h - 14, 26); ctx.stroke(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#13213b"; ctx.font = `800 78px ${FUENTE}`; ctx.fillText(f.titulo || "", w / 2, 100); ctx.fillStyle = "#1f9d6b"; let fs = 120; ctx.font = `900 ${fs}px ${FUENTE}`; while (ctx.measureText(f.texto || "").width > w - 50) { fs -= 6; ctx.font = `900 ${fs}px ${FUENTE}`; } ctx.fillText(f.texto || "", w / 2, 220); });
    const cartel = new THREE.Group(); cartel.position.set(x, 0, 0.42); g.add(cartel);
    const palo = cilindro(0.025, 0.025, 0.9, cana, 5); palo.position.y = 0.45; cartel.add(palo);
    const tabl = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.53), new THREE.MeshStandardMaterial({ map: et.tex, roughness: 0.7, transparent: true })); tabl.position.set(0, 0.95, 0.03); cartel.add(tabl);
    plantas.push({ p, cartel, f });
  });
  g.userData.actualizar = (t) => {
    for (const { p, cartel, f } of plantas) {
      const k = f.t === undefined ? 1 : Math.max(0, Math.min(1, (t - f.t) / 0.8)), e = k <= 0 ? 0.001 : 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2);
      p.scale.set(Math.max(0.001, Math.min(1.1, e)), Math.max(0.001, e), Math.max(0.001, Math.min(1.1, e)));
      const kc = f.t === undefined ? 1 : Math.max(0, Math.min(1, (t - f.t - 0.15) / 0.4)); cartel.visible = kc > 0; cartel.scale.setScalar(Math.max(0.001, kc));
    }
  };
  return g;
}

// Regadera de zinc (en la mano derecha de `quien` o en el suelo)
export function regadera() {
  const g = new THREE.Group(), zinc = mat("#a9b4bd", 0.3, { metalness: 0.75 });
  const cuerpo = cilindro(0.22, 0.25, 0.5, zinc, 22); cuerpo.position.y = 0.25; g.add(cuerpo);
  const pitorro = cilindro(0.03, 0.05, 0.6, zinc, 10); pitorro.rotation.z = -0.9; pitorro.position.set(0.42, 0.42, 0); g.add(pitorro);
  const roseta = cilindro(0.08, 0.05, 0.06, zinc, 12); roseta.rotation.z = -0.9; roseta.position.set(0.66, 0.6, 0); g.add(roseta);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 20, Math.PI), zinc); asa.position.set(-0.05, 0.5, 0); asa.castShadow = true; g.add(asa);
  return g;
}

// Tarta con velas de «30» encendidas (sobre el banco o una mesa)
export function tarta(texto = "30") {
  const g = new THREE.Group();
  const b1 = cilindro(0.5, 0.5, 0.3, mat("#f7e1c6", 0.6), 32); b1.position.y = 0.15; g.add(b1);
  const b2 = cilindro(0.36, 0.36, 0.24, mat("#fdf2e4", 0.6), 32); b2.position.y = 0.42; g.add(b2);
  for (const [rad, y] of [[0.5, 0.3], [0.36, 0.54]]) { const l = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.035, 8, 40), mat("#e56b8a", 0.5)); l.rotation.x = Math.PI / 2; l.position.y = y; g.add(l); }
  for (let k = 0; k < 8; k++) { const f = esferaS(0.05, mat("#d62828", 0.4)); const a = k / 8 * Math.PI * 2; f.position.set(Math.cos(a) * 0.43, 0.33, Math.sin(a) * 0.43); g.add(f); }
  const plato = cilindro(0.62, 0.6, 0.04, mat("#ffffff", 0.3), 32); plato.position.y = -0.01; g.add(plato);
  const num = lienzo(512, 512, (ctx, w, h) => { ctx.clearRect(0, 0, w, h); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.font = `900 360px ${FUENTE}`; ctx.lineWidth = 26; ctx.strokeStyle = "#ffffff"; ctx.strokeText(texto, w / 2, h / 2 + 20); ctx.fillStyle = "#3a86ff"; ctx.fillText(texto, w / 2, h / 2 + 20); });
  const vela = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshStandardMaterial({ map: num.tex, transparent: true, roughness: 0.5, side: THREE.DoubleSide })); vela.position.set(0, 0.86, 0); g.add(vela);
  const llamas = [];
  for (const x of [-0.14, 0.14]) { const ll = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.14, 10), matLuz("#ffb703", 2.2)); ll.position.set(x, 1.24, 0.01); g.add(ll); llamas.push(ll); }
  const luz = new THREE.PointLight("#ffb703", 1.2, 3, 2); luz.position.set(0, 1.3, 0.3); g.add(luz);
  g.userData.actualizar = (t) => { llamas.forEach((l, i) => { l.scale.set(1, 0.85 + 0.25 * Math.sin(t * 17 + i * 2), 1); }); };
  return g;
}

// Balanza de platillos con dos importes: izq / der = {titulo, texto}. userData.actualizar(t, tIzq, tDer)
export function balanza(izq = { titulo: "2026", texto: "1.278 €" }, der = { titulo: "2027", texto: "1.263 €" }) {
  const g = new THREE.Group(), oro = mat("#d4a841", 0.3, { metalness: 0.85 }), oscuro = mat("#5a3a22", 0.5);
  const base = cilindro(0.38, 0.45, 0.12, oscuro, 28); base.position.y = 0.06; g.add(base);
  const col = cilindro(0.05, 0.06, 1.6, oro, 14); col.position.y = 0.9; g.add(col);
  const pomo = esferaS(0.09, oro); pomo.position.y = 1.75; g.add(pomo);
  const brazo = new THREE.Group(); brazo.position.y = 1.65; g.add(brazo);
  const viga = caja(2.0, 0.06, 0.06, oro, 0.02); brazo.add(viga);
  const platos = [];
  const etiqueta = (d) => lienzo(512, 300, (ctx, w, h) => { ctx.fillStyle = "#13213b"; redondeado(ctx, 0, 0, w, h, 40); ctx.fill(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#ffd166"; ctx.font = `800 80px ${FUENTE}`; ctx.fillText(d.titulo, w / 2, 85); ctx.fillStyle = "#ffffff"; let fs = 120; ctx.font = `900 ${fs}px ${FUENTE}`; while (ctx.measureText(d.texto).width > w - 40) { fs -= 6; ctx.font = `900 ${fs}px ${FUENTE}`; } ctx.fillText(d.texto, w / 2, 205); });
  for (const [s, d, n] of [[-1, izq, 6], [1, der, 5]]) {
    const colg = new THREE.Group(); colg.position.x = s * 0.95; brazo.add(colg);
    for (const a of [0, 2.1, 4.2]) { const h = cilindro(0.006, 0.006, 0.75, oro, 4); h.position.set(Math.cos(a) * 0.17, -0.37, Math.sin(a) * 0.17); h.rotation.z = -Math.cos(a) * 0.22; h.rotation.x = Math.sin(a) * 0.22; colg.add(h); }
    const plato = cilindro(0.4, 0.32, 0.06, oro, 28); plato.position.y = -0.75; colg.add(plato);
    const monedas = new THREE.Group(); monedas.position.y = -0.7; colg.add(monedas);
    for (let k = 0; k < n; k++) { const m = cilindro(0.13, 0.13, 0.04, mat("#e2b84a", 0.3, { metalness: 0.8 }), 20); m.position.set((k % 2) * 0.05 - 0.02, k * 0.045, 0); monedas.add(m); }
    const et = etiqueta(d); const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.5), new THREE.MeshStandardMaterial({ map: et.tex, roughness: 0.5, transparent: true })); pl.position.set(0, -1.15, 0.35); colg.add(pl);
    platos.push({ colg, monedas, pl });
  }
  g.userData.actualizar = (t, tI, tD) => {
    const k = (x) => (x === undefined ? 1 : Math.max(0, Math.min(1, (t - x) / 0.5)));
    const ki = k(tI), kd = k(tD);
    platos[0].monedas.scale.setScalar(Math.max(0.001, ki)); platos[0].pl.scale.setScalar(Math.max(0.001, ki));
    platos[1].monedas.scale.setScalar(Math.max(0.001, kd)); platos[1].pl.scale.setScalar(Math.max(0.001, kd));
    const objetivo = 0.2 * ki - 0.13 * kd, osc = Math.sin(t * 5) * 0.02 * Math.max(0, 1 - Math.min(1, (t - (tD ?? tI ?? 0)) / 2));
    brazo.rotation.z = objetivo + osc;
    for (const pp of platos) pp.colg.rotation.z = -brazo.rotation.z;
  };
  return g;
}

// 24-12-2026: piezas comunes para los decorados de escenarios-s6.js (reels del 4 al 10-1-2027)
export const H = { mat, sombra, caja, lienzo, redondeado, azar, texMadera, texRuido, cieloLejano, cilindro, esferaS, rotulo, estuco, matLuz, planta, arbol, guirnalda, farolaClasica, fachada, cieloCalle, FUENTE };
