// Motor de las escenas 3D de un reel. Lo carga motor.html; fondo3d.mjs llama a __init3d(datos) y luego a __frame3d(t)
// para cada fotograma. Cada escena del reel puede llevar `animacion` (ver herramientas/reels/README.md, «Muñecos 3D»).
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { BokehPass } from "three/addons/postprocessing/BokehPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { crearPersonaje, aplicar, POSES, CARAS, mezclarPose, mezclarCara, REPARTO } from "./personajes.js";
import { salon, oficina, movil, calendarioPared, bocadillo, lluviaMonedas, carpeta, sello, cuartel, plato, parque, muroAnios, arcoMeta, confeti, senalAviso, fotoMili, cajaDespido,
  playa, sillaPlaya, cajaFuerte, hucha, moneda, estacion, tren, panelSalidas, maleta, ventanilla, pantallaTurno, solicitud,
  calle, cartelVenta, llaves, notaria, sacoDinero, dni, pueblo, prohibido, letrero, cajaCarton, piso, anios,
  nochevieja, invierno, mercado, feria, churreria, copaCava, periodico, pizarraPie, carritoCompra, mazoFeria, medidorFuerza, cajeroAutomatico, sillaBar, velador,
  taller, huerto, cocina, manometro, plantasCrecen, regadera, tarta, balanza } from "./escenarios.js";
import { ATREZO_S6, SETS_S6 } from "./escenarios-s6.js";

const W = 1080, H = 1920;
const ESCALA = 1; // 9-12-2026: resolución interna del 3D (1 = 1080×1920 nativo, más lento)
const SETS = { salon: { x: 0, crear: salon, fondo: "#f4e4cf" }, oficina: { x: 60, crear: oficina, fondo: "#dfe9f2" },
  // «presentador»: sin decorado y con fondo transparente, para poner el muñeco encima de vídeo real
  presentador: { x: 120, crear: () => new THREE.Group(), fondo: null },
  // «real»: los muñecos de cuerpo entero dentro de un vídeo real (salón, cocina, oficina…). Fondo transparente
  // y un suelo invisible que solo recoge las sombras, para que parezcan apoyados en el suelo del vídeo.
  // 19-12-2026: decorados nuevos (exteriores con cielo y el plató de televisión)
  cuartel: { x: 240, crear: cuartel, fondo: "#cfe5f5" }, plato: { x: 300, crear: plato, fondo: "#0d1830" }, parque: { x: 360, crear: parque, fondo: "#cfe5f5" },
  // 19-12-2026 (plus por hijos): playa (tono: ["atardecer"] para el cierre), cámara acorazada, estación de tren y ventanilla
  playa: { x: 420, crear: playa, fondo: "#bfe3f7" }, cajaFuerte: { x: 480, crear: cajaFuerte, fondo: "#2b3440" },
  estacion: { x: 540, crear: estacion, fondo: "#cfe5f5" }, ventanilla: { x: 600, crear: ventanilla, fondo: "#eef2f5" },
  // 19-12-2026 (vender casa): calle con el piso en venta (tono: ["atardecer"]), notaría, plaza de pueblo y piso de mudanza
  calle: { x: 660, crear: calle, fondo: "#cfe5f5" }, notaria: { x: 720, crear: notaria, fondo: "#2f4f43" },
  pueblo: { x: 780, crear: pueblo, fondo: "#cfe5f5" }, piso: { x: 840, crear: piso, fondo: "#e3ebe0" },
  // 20-12-2026 (subida de enero): plaza en Nochevieja (de noche: sol y ambiente bajos), calle nevada con quiosco y banco,
  // mercado de abastos, feria con noria y churrería. sol / ambiente / colorSol = luz general en ese decorado.
  nochevieja: { x: 900, crear: nochevieja, fondo: "#0b1430", sol: 0.55, colorSol: "#9fb2ff", ambiente: 0.32 },
  invierno: { x: 960, crear: invierno, fondo: "#dfe7ef", sol: 2.0, colorSol: "#eef3ff" },
  mercado: { x: 1020, crear: mercado, fondo: "#f1e6cc" }, feria: { x: 1080, crear: feria, fondo: "#cfe5f5" },
  churreria: { x: 1140, crear: churreria, fondo: "#cfe6d8" },
  // 20-12-2026 (30 años cotizados): carpintería, huerto y cocina
  taller: { x: 1200, crear: taller, fondo: "#ece3d0" }, huerto: { x: 1260, crear: huerto, fondo: "#cfe5f5" }, cocina: { x: 1320, crear: cocina, fondo: "#f3e2b8" },
  ...SETS_S6,
  real: { x: 180, crear: () => { const g = new THREE.Group(); const suelo = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.38 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; g.add(suelo); return g; }, fondo: null } };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const salida = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const rebote = (x) => { x = clamp(x); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const v3 = (a) => new THREE.Vector3(...a);

let r, mundo, cam, sol, hemi, D, escenas = [], actores = {}, comp, bokeh;
const tmp = new THREE.Vector3();

window.__init3d = (datos) => {
  D = datos;
  r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true, premultipliedAlpha: false });
  r.setPixelRatio(ESCALA); r.setSize(W, H); // se dibuja a 720×1280 y el navegador lo escala a 1080×1920: ~2,2 veces más rápido sin tarjeta gráfica
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.outputColorSpace = THREE.SRGBColorSpace;
  document.body.appendChild(r.domElement);
  mundo = new THREE.Scene();
  // Luz de ambiente de estudio: reflejos suaves en piel, gafas y tela
  const pm = new THREE.PMREMGenerator(r); mundo.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; mundo.environmentIntensity = 0.22;
  cam = new THREE.PerspectiveCamera(30, W / H, 0.1, 200);
  hemi = new THREE.HemisphereLight("#fff7ec", "#b9a58c", 1.0); mundo.add(hemi);
  sol = new THREE.DirectionalLight("#fff0d8", 2.6); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  Object.assign(sol.shadow.camera, { left: -7, right: 7, top: 7, bottom: -3, near: 0.5, far: 40 }); sol.shadow.radius = 5; sol.shadow.bias = -0.0004;
  mundo.add(sol, sol.target);
  const relleno = new THREE.DirectionalLight("#cfe0ff", 0.7); relleno.position.set(-6, 4, 6); mundo.add(relleno);
  const contra = new THREE.DirectionalLight("#ffe2b8", 1.1); contra.position.set(2, 6, -8); mundo.add(contra);
  // 24-12-2026: solo se construyen los decorados y los muñecos que salen en el reel (arranca antes y gasta menos memoria)
  const setsUsados = new Set(D.escenas.map((e) => e.animacion && (e.animacion.set || "salon")).filter(Boolean));
  const actoresUsados = new Set(D.escenas.flatMap((e) => Object.keys(e.animacion?.actores || {})));
  for (const [k, s] of Object.entries(SETS)) { if (!setsUsados.has(k)) continue; const g = s.crear(); g.position.x = s.x; mundo.add(g); s.g = g; }
  const blob = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(40,25,10,0.5)"); g.addColorStop(1, "rgba(40,25,10,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t; })();
  for (const n of Object.keys(REPARTO)) {
    if (!actoresUsados.has(n)) continue;
    actores[n] = crearPersonaje(n); actores[n].raiz.visible = false; mundo.add(actores[n].raiz);
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.5), new THREE.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false }));
    sc.rotation.x = -Math.PI / 2; sc.position.y = 0.02; actores[n].raiz.add(sc);
  }

  // Atrezo de cada escena
  escenas = D.escenas.map((e) => {
    const a = e.animacion;
    if (!a) return { ...e };
    const ox = SETS[a.set || "salon"].x;
    const props = (a.atrezo || []).map((p) => {
      let obj;
      if (p.tipo === "movil") obj = movil();
      else if (p.tipo === "calendarioPared") obj = calendarioPared(p.de, p.a, p.pie);
      else if (p.tipo === "bocadillo") obj = bocadillo(p.texto || "?", p.color);
      else if (p.tipo === "monedas") obj = lluviaMonedas(p.n || 40, p.semilla || 3);
      else if (p.tipo === "carpeta") obj = carpeta(p.texto, p.marca, p.colorMarca);
      else if (p.tipo === "sello") obj = sello();
      else if (p.tipo === "muro") obj = muroAnios(p.total, p.columnas, p.llenos, p.etiqueta);
      else if (p.tipo === "meta") obj = arcoMeta(p.texto);
      else if (p.tipo === "confeti") obj = confeti(p.n, p.semilla);
      else if (p.tipo === "aviso") obj = senalAviso();
      else if (p.tipo === "foto") obj = fotoMili(p.texto);
      else if (p.tipo === "caja") obj = cajaDespido();
      else if (p.tipo === "hucha") obj = hucha();
      else if (p.tipo === "moneda") obj = moneda(p.texto, p.color);
      else if (p.tipo === "tren") obj = tren();
      else if (p.tipo === "panel") obj = panelSalidas(p.titulo, p.filas, p.alto);
      else if (p.tipo === "maleta") obj = maleta();
      else if (p.tipo === "turno") obj = pantallaTurno(p.de, p.a);
      else if (p.tipo === "solicitud") obj = solicitud(p.texto, p.titulo, p.color);
      else if (p.tipo === "cartelVenta") obj = cartelVenta();
      else if (p.tipo === "llaves") obj = llaves();
      else if (p.tipo === "saco") obj = sacoDinero();
      else if (p.tipo === "dni") obj = dni();
      else if (p.tipo === "prohibido") obj = prohibido();
      else if (p.tipo === "letrero") obj = letrero(p.texto, p);
      else if (p.tipo === "cajon") obj = cajaCarton(p.texto, p.w, p.h, p.d);
      else if (p.tipo === "anios") obj = anios();
      else if (p.tipo === "silla") obj = sillaPlaya(p.color);
      else if (p.tipo === "copa") obj = copaCava();
      else if (p.tipo === "periodico") obj = periodico(p.titular, p.sub);
      else if (p.tipo === "pizarra") obj = pizarraPie(p.titulo, p.pincho);
      else if (p.tipo === "carrito") obj = carritoCompra();
      else if (p.tipo === "mazo") obj = mazoFeria();
      else if (p.tipo === "fuerza") obj = medidorFuerza();
      else if (p.tipo === "cajero") obj = cajeroAutomatico();
      else if (p.tipo === "sillaBar") obj = sillaBar();
      else if (p.tipo === "velador") obj = velador();
      else if (p.tipo === "manometro") obj = manometro(p.inicial ?? 100);
      else if (p.tipo === "plantas") obj = plantasCrecen(p.filas || []);
      else if (p.tipo === "regadera") obj = regadera();
      else if (p.tipo === "tarta") obj = tarta(p.texto);
      else if (p.tipo === "balanza") obj = balanza(p.izq, p.der);
      else if (ATREZO_S6[p.tipo]) obj = ATREZO_S6[p.tipo](p);
      obj.visible = false;
      if (p.pos) obj.position.set(ox + p.pos[0], p.pos[1], p.pos[2]);
      if (p.giro) obj.rotation.y = (p.giro * Math.PI) / 180;
      if (p.tipo === "monedas" || (p.tipo === "confeti" && !p.pos)) obj.position.set(ox, 0, 0);
      if (p.escala) obj.scale.setScalar(p.escala);
      mundo.add(obj);
      return { ...p, obj };
    });
    return { ...e, ox, props };
  });
  // Cámara de foto: desenfoque de fondo y del primer plano (solo en decorados 3D, no en fondo transparente)
  comp = new EffectComposer(r); comp.setPixelRatio(ESCALA); comp.setSize(W, H);
  comp.addPass(new RenderPass(mundo, cam));
  bokeh = new BokehPass(mundo, cam, { focus: 10, aperture: 0.004, maxblur: 0.008 }); comp.addPass(bokeh);
  comp.addPass(new OutputPass());
  window.__listo3d = true;
};

// Estado de un actor en el instante t según la escena
function estadoActor(spec, t, ini) {
  let pos = [...spec.pos], giro = spec.giro || 0;
  let poseA = spec.pose || "reposo", poseB = poseA, tPose = -99;
  let caraA = spec.cara || "neutra", caraB = caraA, tCara = -99;
  let anda = false, extra = {};
  // 20-12-2026: una acción puede llevar `retraso` (segundos después de su ancla)
  const acc = (spec.acciones || []).map((a) => (a.retraso ? { ...a, t: a.t + a.retraso } : a)).sort((x, y) => x.t - y.t);
  for (const a of acc) {
    if (a.t > t) break;
    if (a.pose) { poseA = poseB; poseB = a.pose; tPose = a.t; }
    if (a.cara) { caraA = caraB; caraB = a.cara; tCara = a.t; }
    if (a.mueve) {
      const dur = a.dur || 1.2, k = clamp((t - a.t) / dur);
      const desde = [...pos];
      pos = [desde[0] + (a.mueve[0] - desde[0]) * suave(k), desde[1] + (a.mueve[1] - desde[1]) * suave(k)];
      if (k < 1) { anda = true; giro = (Math.atan2(a.mueve[0] - desde[0], a.mueve[1] - desde[1]) * 180) / Math.PI; }
      else if (a.giroFinal !== undefined) giro = a.giroFinal;
    }
    if (a.gira !== undefined) giro = a.gira;
    if (a.bote !== undefined) extra.bote = a.bote;
  }
  const pose = mezclarPose(POSES[poseA], POSES[poseB], (t - tPose) / 0.45);
  const cara = mezclarCara(CARAS[caraA], CARAS[caraB], (t - tCara) / 0.3);
  if (poseB === "saluda") extra.saludo = true;
  if (poseB === "celebra") { extra.celebra = true; extra.bote = extra.bote ?? true; }
  if (poseB === "pulgar") extra.pulgar = true;
  return { pos, giro, pose, cara, anda, extra };
}

window.__frame3d = (t) => {
  const e = escenas.find((x) => t >= x.ini && t < x.fin) || escenas.at(-1);
  const a = e.animacion;
  for (const x of escenas) for (const p of x.props || []) p.obj.visible = false;
  for (const n in actores) actores[n].raiz.visible = false;
  if (!a) { mundo.background = null; r.setClearColor(0x000000, 0); r.render(mundo, cam); return; }
  const ox = e.ox, t0 = Math.max(0, e.ini);
  const fondoSet = SETS[a.set || "salon"].fondo;
  mundo.background = fondoSet ? new THREE.Color(fondoSet) : null;
  r.setClearColor(0x000000, fondoSet ? 1 : 0);
  sol.position.set(ox + 4, 8, 6); sol.target.position.set(ox, 0, -1);
  const S = SETS[a.set || "salon"]; sol.intensity = S.sol ?? 2.6; sol.color.set(S.colorSol || "#fff0d8"); hemi.intensity = S.ambiente ?? 1.0;
  const grupoSet = SETS[a.set || "salon"].g;
  if (grupoSet?.userData.anim) grupoSet.userData.anim(t);
  if (grupoSet?.userData.partes) for (const [k, o] of Object.entries(grupoSet.userData.partes)) o.visible = !(a.ocultar || []).includes(k);
  if (grupoSet?.userData.tono) grupoSet.userData.tono(...(a.tono || grupoSet.userData.tonoBase || ["#14213d"]));

  // Actores
  for (const [n, spec] of Object.entries(a.actores || {})) {
    const p = actores[n], s = estadoActor(spec, t, t0);
    p.raiz.visible = true;
    p.raiz.position.set(ox + s.pos[0], 0, s.pos[1]);
    p.raiz.rotation.y = (s.giro * Math.PI) / 180;
    // Boca sincronizada con la voz para quien presenta (spec.habla: true)
    const habla = spec.habla && D.habla ? (D.habla[Math.round(t * (D.fps || 30))] || 0) * 0.75 : 0;
    aplicar(p, s.pose, s.cara, t, { ...s.extra, anda: s.anda, ...(spec.habla ? { habla } : {}), ...(spec.gorro !== undefined ? { gorro: spec.gorro } : {}), ...(spec.bufanda !== undefined ? { bufanda: spec.bufanda } : {}) });
  }
  mundo.updateMatrixWorld(true);

  // Cámara: de `desde` a `hasta` con frenada suave y un pulso de cámara en mano
  const c = a.camara, dur = c.dur || Math.max(0.5, e.fin - t0), k = salida((t - t0) / dur);
  const pos = v3(c.desde.pos).lerp(v3(c.hasta?.pos || c.desde.pos), k);
  const mira = v3(c.desde.mira).lerp(v3(c.hasta?.mira || c.desde.mira), k);
  pos.x += ox + 0.03 * Math.sin(t * 1.3); pos.y += 0.025 * Math.sin(t * 1.7 + 1); mira.x += ox;
  cam.position.copy(pos); cam.lookAt(mira);
  if (c.fov) { cam.fov = c.fov; cam.updateProjectionMatrix(); }

  // Atrezo
  for (const p of e.props) {
    const o = p.obj, dt = t - (p.t ?? t0) - (p.retraso || 0);
    if (o.userData.generico) {
      // 24-12-2026: atrezo genérico (escenarios-s6.js): aparece en su ancla, se va en `hasta`, puede ir en la mano de `quien`
      if (p.t !== undefined && dt < 0) continue;
      const sal = p.hasta?.t !== undefined ? 1 - clamp((t - p.hasta.t) / 0.25) : 1; if (sal <= 0) continue;
      o.visible = true;
      if (p.quien) {
        const ac = actores[p.quien], m = (p.mano === "I" ? ac.bI : ac.bD).mano.getWorldPosition(new THREE.Vector3());
        if (p.mano === "ambas") m.add(ac.bI.mano.getWorldPosition(new THREE.Vector3())).multiplyScalar(0.5);
        o.position.copy(m).add(v3(p.desplaza || [0, 0, 0]));
        if (p.mira !== false) { o.lookAt(cam.position); o.rotateX(p.inclina ?? 0); o.rotateZ(p.ladea ?? 0); }
      }
      const ent = p.t !== undefined && p.entra !== false ? Math.max(0.001, rebote(Math.min(1, dt / 0.4))) : 1;
      o.scale.setScalar((p.escala || 1) * ent * sal);
      o.userData.actualizar(t, p, dt);
      continue;
    }
    if (p.tipo === "movil") {
      o.visible = true;
      const mano = actores[p.quien].bD.mano; mano.getWorldPosition(tmp);
      o.position.copy(tmp).add(new THREE.Vector3(0, 0.22, 0.08));
      o.lookAt(cam.position); o.rotateX(p.inclina ?? -0.15);
      const ing = (p.pantallas || []).filter((x) => x.t <= t).at(-1);
      o.userData.pantalla(ing ? ing.estado : "inicio", ing ? clamp((t - ing.t) / 0.5) : 1);
    } else if (p.tipo === "bocadillo") {
      if (dt < 0 || (p.hasta !== undefined && t > p.hasta + 0.25)) continue;
      o.visible = true;
      const cab = actores[p.quien].cabeza; cab.getWorldPosition(tmp);
      o.position.copy(tmp).add(new THREE.Vector3(0.75, 0.95 + 0.05 * Math.sin(t * 3), 0.2));
      const sal = p.hasta !== undefined ? 1 - clamp((t - p.hasta) / 0.25) : 1;
      o.scale.setScalar(Math.max(0.001, rebote(dt / 0.45) * sal));
      o.lookAt(cam.position);
    } else if (p.tipo === "calendarioPared") {
      o.visible = true; o.userData.pasar(dt < 0 ? 0 : salida(dt / 0.9));
    } else if (p.tipo === "monedas") {
      if (dt < 0) continue;
      o.visible = true; o.userData.actualizar(dt);
    } else if (p.tipo === "carpeta") {
      o.visible = true; o.userData.sellar(p.t !== undefined && t >= p.t);
    } else if (p.tipo === "muro") {
      o.visible = true; o.userData.actualizar(t, p.llenar?.t ?? (p.lleno ? -99 : t0), p.mili?.t ?? (p.conMili ? -99 : 99), p.durLlenar);
    } else if (p.tipo === "meta") {
      o.visible = true; o.userData.actualizar(t);
    } else if (p.tipo === "confeti") {
      if (dt < 0) continue;
      o.visible = true; o.userData.actualizar(dt);
    } else if (p.tipo === "aviso") {
      if (dt < 0) continue;
      o.visible = true; const k = rebote(dt / 0.5); o.scale.setScalar(Math.max(0.001, k) * (p.escala || 1)); o.rotation.z = 0.12 * Math.sin(dt * 5) * Math.exp(-dt * 1.2);
    } else if (p.tipo === "foto" || p.tipo === "caja") {
      if (dt < 0) continue;
      o.visible = true;
      if (p.quien) {
        const ac = actores[p.quien], ma = ac.bD.mano.getWorldPosition(new THREE.Vector3());
        if (p.tipo === "caja") { const mi = ac.bI.mano.getWorldPosition(new THREE.Vector3()); ma.add(mi).multiplyScalar(0.5); }
        o.position.copy(ma).add(v3(p.desplaza || (p.tipo === "caja" ? [0, 0.12, 0.05] : [0, 0.3, 0.06])));
        if (p.tipo === "foto") { o.lookAt(cam.position); o.rotateX(p.inclina ?? -0.1); }
        else o.rotation.y = ac.raiz.rotation.y;
      }
      const k = Math.min(1, dt / 0.35); o.scale.setScalar((p.escala || 1) * (0.6 + 0.4 * rebote(k)));
    } else if (p.tipo === "hucha" || p.tipo === "silla") {
      o.visible = true; if (p.tipo === "hucha") o.userData.actualizar(t, p.lluvias || []);
    } else if (p.tipo === "moneda") {
      if (dt < 0) continue;
      o.visible = true;
      if (p.quien) {
        const ac = actores[p.quien]; ac.cabeza.getWorldPosition(tmp);
        o.position.copy(tmp).add(new THREE.Vector3(0, p.sobre ?? (ac.escala * 0.62 + 0.55 * (p.escala || 1)), 0));
      } else if (p.pos) o.position.set(e.ox + p.pos[0], p.pos[1], p.pos[2]);
      o.position.y += 0.05 * Math.sin(t * 3 + (p.fase || 0));
      o.lookAt(cam.position); o.rotateY(0.35 * Math.sin(t * 2.2 + (p.fase || 0)));
      const sal = p.hasta?.t !== undefined ? 1 - clamp((t - p.hasta.t) / 0.3) : 1; if (sal <= 0) { o.visible = false; continue; }
      o.scale.setScalar(Math.max(0.001, rebote(dt / 0.45) * sal) * (p.escala || 1));
    } else if (p.tipo === "tren") {
      o.visible = true; o.userData.actualizar(dt, p.dur);
    } else if (p.tipo === "panel") {
      o.visible = true; o.userData.actualizar(t, p.cuando?.t ?? t0, (p.filas || []).map((f) => f.t ?? 99));
    } else if (p.tipo === "turno") {
      o.visible = true; o.userData.poner(dt);
    } else if (p.tipo === "cartelVenta") {
      o.visible = true; o.userData.actualizar(p.vendido ? 99 : p.cambia?.t !== undefined ? t - p.cambia.t : -1);
    } else if (p.tipo === "letrero" || p.tipo === "cajon") {
      o.visible = true;
    } else if (p.tipo === "anios") {
      o.visible = true; o.userData.actualizar(dt);
    } else if (p.tipo === "saco" || p.tipo === "prohibido") {
      if (dt < 0) continue;
      o.visible = true; o.scale.setScalar(Math.max(0.001, rebote(dt / 0.45)) * (p.escala || 1));
      if (p.tipo === "prohibido") o.rotation.z = 0.15 * Math.sin(dt * 6) * Math.exp(-dt * 1.5);
    } else if (p.tipo === "llaves") {
      if (dt < 0) continue;
      o.visible = true;
      const mano = actores[p.quien].bD.mano.getWorldPosition(new THREE.Vector3());
      o.position.copy(mano).add(v3(p.desplaza || [0, 0.12, 0.08]));
      o.lookAt(cam.position); o.rotateZ(0.25 * Math.sin(t * 5));
      const salL = p.hasta?.t !== undefined ? 1 - clamp((t - p.hasta.t) / 0.25) : 1; if (salL <= 0) { o.visible = false; continue; }
      o.scale.setScalar((p.escala || 1) * Math.max(0.001, rebote(dt / 0.35)) * salL);
    } else if (p.tipo === "maleta" || p.tipo === "solicitud" || p.tipo === "dni") {
      if (dt < 0) continue;
      o.visible = true;
      const ac = actores[p.quien], mano = (p.tipo === "maleta" ? ac.bI : ac.bD).mano.getWorldPosition(new THREE.Vector3());
      o.position.copy(mano).add(v3(p.desplaza || (p.tipo === "maleta" ? [0, 0.02, 0] : [0, 0.32, 0.08])));
      if (p.tipo === "maleta") o.rotation.y = ac.raiz.rotation.y + Math.PI / 2;
      else { o.lookAt(cam.position); o.rotateX(p.inclina ?? -0.1); o.rotateZ(p.ladea ?? 0.08); }
      const salS = p.hasta?.t !== undefined ? 1 - clamp((t - p.hasta.t) / 0.25) : 1; if (salS <= 0) { o.visible = false; continue; }
      o.scale.setScalar((p.escala || 1) * salS);
    } else if (p.tipo === "copa" || p.tipo === "mazo") {
      // 20-12-2026: copa (derecha, siempre derecha hacia arriba) y mazo (el mango sigue al antebrazo)
      if (dt < 0) continue;
      // `hasta`: la copa desaparece; el mazo se queda tirado en el suelo en `deja` [x, z] (giro `dejaGiro`)
      if (p.hasta?.t !== undefined && t >= p.hasta.t) {
        if (p.tipo === "mazo" && p.deja) { o.visible = true; o.position.set(ox + p.deja[0], 0.19 * (p.escala || 1), p.deja[1]); o.rotation.set(Math.PI / 2, ((p.dejaGiro ?? 15) * Math.PI) / 180, Math.PI / 2, "YXZ"); o.scale.setScalar(p.escala || 1); }
        else o.visible = false;
        continue;
      }
      o.visible = true;
      const mano = actores[p.quien].bD.mano; mano.getWorldPosition(tmp);
      if (p.tipo === "copa") { o.position.copy(tmp).add(v3(p.desplaza || [0, -0.24, 0.1])); o.rotation.set(0, 0, 0); }
      else {
        // El mango va en la dirección hombro → mano (brazo entero), así el mazo sube con los brazos y cae al dar el golpe
        const hom = actores[p.quien].bD.hombro.getWorldPosition(new THREE.Vector3()), dir = tmp.clone().sub(hom).normalize();
        // y la cabeza siempre de lado a la cámara (si no, en alto se veía de frente, como una piruleta)
        const yv = dir.clone().negate(), vista = cam.position.clone().sub(tmp).normalize();
        const xv = new THREE.Vector3().crossVectors(yv, vista); if (xv.lengthSq() < 1e-6) xv.set(1, 0, 0); xv.normalize();
        o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xv, yv, new THREE.Vector3().crossVectors(xv, yv).normalize())); o.position.copy(tmp);
      }
      o.scale.setScalar(p.escala || 1);
    } else if (p.tipo === "periodico") {
      if (dt < 0) continue;
      o.visible = true;
      const ac = actores[p.quien], ma = ac.bD.mano.getWorldPosition(new THREE.Vector3()), mi = ac.bI.mano.getWorldPosition(new THREE.Vector3());
      o.position.copy(ma.add(mi).multiplyScalar(0.5)).add(v3(p.desplaza || [0, -0.02, 0.16]));
      o.lookAt(cam.position); o.rotateX(p.inclina ?? -0.08);
      const salP = p.hasta?.t !== undefined ? 1 - clamp((t - p.hasta.t) / 0.25) : 1; if (salP <= 0) { o.visible = false; continue; }
      o.scale.setScalar((p.escala || 1) * Math.max(0.001, 0.6 + 0.4 * rebote(Math.min(1, dt / 0.35))) * salP);
    } else if (p.tipo === "pizarra") {
      o.visible = true;
      const act = (p.textos || []).filter((x) => (x.t ?? -99) <= t).at(-1);
      o.userData.poner(act?.texto || "", act?.sub || "");
    } else if (p.tipo === "fuerza") {
      o.visible = true; o.userData.actualizar(t, p.niveles || []);
      o.userData.estrella.lookAt(cam.position);
    } else if (p.tipo === "cajero") {
      o.visible = true; o.userData.actualizar(p.t !== undefined ? t - p.t : -1);
    } else if (p.tipo === "manometro") {
      o.visible = true; o.userData.actualizar(t, p.valores || []);
    } else if (p.tipo === "plantas") {
      o.visible = true; o.userData.actualizar(t);
    } else if (p.tipo === "tarta") {
      o.visible = true; o.userData.actualizar(t);
    } else if (p.tipo === "balanza") {
      o.visible = true; o.userData.actualizar(t, p.izq?.t, p.der?.t);
    } else if (p.tipo === "regadera" && p.quien) {
      if (p.hasta?.t !== undefined && t >= p.hasta.t) { o.visible = false; continue; }
      o.visible = true; actores[p.quien].bD.mano.getWorldPosition(tmp);
      o.position.copy(tmp).add(v3(p.desplaza || [0, -0.55, 0.05])); o.rotation.set(0, ((p.giro || 0) * Math.PI) / 180, -(p.inclina ?? 0.45));
      o.scale.setScalar(p.escala || 1);
    } else if (p.tipo === "regadera") {
      o.visible = true;
    } else if (p.tipo === "carrito" || p.tipo === "sillaBar" || p.tipo === "velador") {
      o.visible = true;
    } else if (p.tipo === "sello") {
      o.visible = dt > -0.9 && dt < 1.2;
      const baja = dt < 0 ? 1 - suave((dt + 0.6) / 0.6) : suave((dt - 0.3) / 0.6);
      o.position.y = p.pos[1] + 0.1 + baja * 1.6;
      o.rotation.z = 0.12;
    }
  }
  if (fondoSet && a.desenfoque !== false) {
    // Enfoca a los actores (o al punto al que mira la cámara)
    const vivos = Object.keys(a.actores || {}).map((n) => actores[n].cabeza.getWorldPosition(new THREE.Vector3()));
    const foco = vivos.length ? vivos.reduce((m, v) => m + v.distanceTo(cam.position), 0) / vivos.length : pos.distanceTo(mira);
    bokeh.uniforms.focus.value = foco;
    comp.render();
  } else r.render(mundo, cam);
};
