// Personajes de Jubilómetro en 3D, hechos solo con código (three.js). Estilo muñeco de juguete: cabeza grande,
// colores cálidos y movimientos tranquilos. Cada personaje tiene un esqueleto sencillo (torso, cabeza, brazos con codo,
// piernas), poses con nombre que se mezclan suavemente y expresiones de cara.
import * as THREE from "three";

const mat = (color, rough = 0.6, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
// Piel: algo de terciopelo (sheen) para que no parezca plástico
const matPiel = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.52, sheen: 0.5, sheenRoughness: 0.6, sheenColor: new THREE.Color("#ffd2bf"), clearcoat: 0.04 });
// Punto de rebeca: canalé vertical como relieve
let _punto = null;
const punto = () => {
  if (_punto) return _punto;
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d");
  x.fillStyle = "#808080"; x.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i += 8) { const g = x.createLinearGradient(i, 0, i + 8, 0); g.addColorStop(0, "#5a5a5a"); g.addColorStop(0.5, "#c8c8c8"); g.addColorStop(1, "#5a5a5a"); x.fillStyle = g; x.fillRect(i, 0, 8, 128); }
  for (let j = 0; j < 128; j += 6) { x.fillStyle = "rgba(0,0,0,0.12)"; x.fillRect(0, j, 128, 1); }
  _punto = new THREE.CanvasTexture(c); _punto.wrapS = _punto.wrapT = THREE.RepeatWrapping; _punto.repeat.set(10, 6);
  return _punto;
};
const matTela = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, bumpMap: punto(), bumpScale: 1.2, sheen: 0 });
const sombra = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
const esfera = (r, m, ws = 32, hs = 24) => sombra(new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), m));
const capsula = (r, l, m) => sombra(new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 10, 24), m));
const caja2 = (w, h, d, m) => sombra(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m));

export const REPARTO = {
  rosa: { tipo: "mujer", piel: "#f2c7a5", mejillas: "#f09a88", pelo: "#7b5a43", ropa: "#c9524b", ropa2: "#34445f", cuello: "#fbf6ee", zapato: "#4a2f25", gafas: "#8a5a3a", iris: "#5b7a99", bolsa: false },
  luis: { tipo: "hombre", piel: "#e8b993", mejillas: "#e59a82", pelo: "#d6d2cb", ropa: "#c99a3e", ropa2: "#4a5568", cuello: "#eef3fa", zapato: "#2f2a28", gafas: "#2f3540", iris: "#6b4a2e", bigote: true },
  // 19-12-2026: muñecos nuevos. peinado «corto»/«lleno» = pelo en toda la cabeza (Luis es calvo con pelo a los lados);
  // gafas null = sin gafas; gorro = el que lleva por defecto (se puede cambiar por escena con `gorro` en el actor).
  sargento: { tipo: "hombre", piel: "#e9b08a", mejillas: "#e08a72", pelo: "#3a2c24", peinado: "corto", ropa: "#5f6b3a", ropa2: "#4b5530", cuello: "#d8d0a8", zapato: "#1d1a18", gafas: null, iris: "#3b2a1e", bigote: true, gorro: "plato", liso: true },
  paco: { tipo: "hombre", piel: "#f0c19c", mejillas: "#ec9c86", pelo: "#efeee9", peinado: "lleno", ropa: "#3f7a6a", ropa2: "#6b5a48", cuello: "#fbf6ee", zapato: "#3a2a20", gafas: null, iris: "#4a6a8a", bigote: false, gorro: "boina" },
  // 19-12-2026 (reel del plus por hijos): familia nueva. Carmen (madre y abuela, pelo blanco, pamela en la playa),
  // Manolo (su marido, pelo canoso, sombrero de paja), Elena (funcionaria de la Seguridad Social) y cuatro niños.
  // nino: true = muñeco de niño (más pequeño y sin arrugas).
  carmen: { tipo: "mujer", piel: "#f1c6a3", mejillas: "#ef9884", pelo: "#ebe7e1", ropa: "#2a9d8f", ropa2: "#27476e", cuello: "#fdf8f0", zapato: "#8a5a3a", gafas: null, iris: "#5a3f2a", goma: "#f4a261" },
  manolo: { tipo: "hombre", piel: "#dcae8a", mejillas: "#d98f78", pelo: "#9a948c", peinado: "corto", ropa: "#d9644a", ropa2: "#d8c8a8", cuello: "#fdf8f0", zapato: "#6b4a33", gafas: null, iris: "#3f5a3a", bigote: false },
  elena: { tipo: "mujer", piel: "#e9b896", mejillas: "#e5927e", pelo: "#3a2418", ropa: "#1f5fa8", ropa2: "#2b2f36", cuello: "#ffffff", zapato: "#1d1a18", gafas: "#2f3540", iris: "#3b2a1e", goma: "#1f5fa8" },
  lucas: { tipo: "hombre", nino: true, piel: "#f3cba9", mejillas: "#f29a8a", pelo: "#6a4426", peinado: "corto", ropa: "#ef8a3c", ropa2: "#2f6fdb", cuello: "#ffffff", zapato: "#e04a4a", gafas: null, iris: "#5a3a22" },
  lucia: { tipo: "mujer", nino: true, piel: "#f3cba9", mejillas: "#f29a8a", pelo: "#9a5d2c", ropa: "#f28bb0", ropa2: "#d9497f", cuello: "#ffffff", zapato: "#ffffff", gafas: null, iris: "#3f6a8a", goma: "#ffd166" },
  mateo: { tipo: "hombre", nino: true, piel: "#e2b48e", mejillas: "#e08f7c", pelo: "#e3bc6a", peinado: "lleno", ropa: "#ffd166", ropa2: "#3a86ff", cuello: "#ffffff", zapato: "#2a9d8f", gafas: null, iris: "#4a7a5a" },
  sofia: { tipo: "mujer", nino: true, piel: "#e2b48e", mejillas: "#e08f7c", pelo: "#2e1d14", ropa: "#7fc8e8", ropa2: "#7b5ea7", cuello: "#ffffff", zapato: "#f28bb0", gafas: null, iris: "#3b2a1e", goma: "#e05a6a" },
  // 19-12-2026 (vender casa): joven = sin arrugas ni párpado caído; peinado de mujer «coleta» o «melena» (sin permanente).
  javi: { tipo: "hombre", joven: true, piel: "#e9b896", mejillas: "#e5927e", pelo: "#4a2f1f", peinado: "lleno", ropa: "#3f8f5a", ropa2: "#3b5b8a", cuello: "#f4f1ea", zapato: "#f4f4f4", gafas: null, iris: "#4a3222", bigote: false },
  marta: { tipo: "mujer", joven: true, peinado: "coleta", piel: "#f2c7a5", mejillas: "#f09a88", pelo: "#a85a2a", ropa: "#e9b949", ropa2: "#2f3e5a", cuello: "#ffffff", zapato: "#c24b43", gafas: null, iris: "#4a7a5a", goma: "#2f3e5a" },
  // 20-12-2026 (subida de enero): Encarna (mujer de Luis, pelo corto rizado), Ramón (quiosquero con gorro de lana)
  // y Lola (frutera con delantal). bufanda = color de la bufanda (se pone por escena con `bufanda: true` en el actor);
  // lana = color del gorro de lana (`gorro: "lana"`); delantal = color del delantal (siempre puesto).
  encarna: { tipo: "mujer", peinado: "rizos", piel: "#efc29f", mejillas: "#ec9584", pelo: "#7a3328", ropa: "#8e2f4f", ropa2: "#3f4152", cuello: "#fbf6ee", zapato: "#3a2a24", gafas: "#b8923a", iris: "#4a3222", bufanda: "#e9b949", lana: "#2a9d8f" },
  ramon: { tipo: "hombre", piel: "#e2a987", mejillas: "#dc8a74", pelo: "#5b524a", peinado: "corto", ropa: "#2f4a6e", ropa2: "#6b4a33", cuello: "#f4efe4", zapato: "#2a211c", gafas: null, iris: "#3b2a1e", bigote: true, gorro: "lana", lana: "#c24b43", bufanda: "#3f7a5a" },
  // 20-12-2026 (30 años cotizados): Andrés (carpintero, compañero de Luis, mono azul y mandil de cuero) y Nieves (vecina del huerto, melena blanca).
  andres: { tipo: "hombre", piel: "#e4ad88", mejillas: "#de8f78", pelo: "#bdb7ae", peinado: "corto", ropa: "#3d6fa3", ropa2: "#2f5a88", cuello: "#3d6fa3", zapato: "#3a2a20", gafas: null, iris: "#3b2a1e", bigote: false, delantal: "#8a5a34" },
  nieves: { tipo: "mujer", peinado: "melena", piel: "#f1c4a2", mejillas: "#ee9783", pelo: "#ece8e1", ropa: "#6f9a4a", ropa2: "#5a4636", cuello: "#fbf6ee", zapato: "#5a4636", gafas: "#3a6a8a", iris: "#4a6a8a" },
  lola: { tipo: "mujer", peinado: "coleta", piel: "#e6b28e", mejillas: "#e18c78", pelo: "#2e1d14", ropa: "#e07a5f", ropa2: "#3d405b", cuello: "#ffffff", zapato: "#3d405b", gafas: null, iris: "#3b2a1e", goma: "#f2cc8f", delantal: "#f4f1de" },
  pilar: { tipo: "mujer", peinado: "melena", piel: "#ecc1a0", mejillas: "#e8968a", pelo: "#5b5550", ropa: "#2f3a5c", ropa2: "#262a33", cuello: "#ffffff", zapato: "#1d1a18", gafas: "#7a2f3a", iris: "#3b2a1e" },
  // 24-12-2026 (reels del 4 al 10-1-2027). gorro «cocinero» (gorro alto blanco), «casco» (casco de obra, color: c.casco);
  // rayas: true = dos bandas reflectantes en el torso (chaleco de obra o de fábrica).
  // Pensión según sueldo: Pepe (peluquero, bata blanca), Amparo y Tomás (clientes), Gino (pizzero)
  pepe: { tipo: "hombre", piel: "#e6b08c", mejillas: "#e0907a", pelo: "#2e2a28", peinado: "corto", ropa: "#f4f4f1", ropa2: "#2b2f36", cuello: "#2a9d8f", zapato: "#1d1a18", gafas: null, iris: "#3b2a1e", bigote: true },
  amparo: { tipo: "mujer", peinado: "rizos", piel: "#f0c4a2", mejillas: "#ee9583", pelo: "#cfc8bf", ropa: "#b5487a", ropa2: "#3f3a52", cuello: "#fbf6ee", zapato: "#5a2f3a", gafas: "#5a3f6a", iris: "#4a6a8a" },
  tomas: { tipo: "hombre", piel: "#dca684", mejillas: "#d88a74", pelo: "#a8a29a", peinado: "corto", ropa: "#4f7a3a", ropa2: "#5a4a3a", cuello: "#f4efe4", zapato: "#3a2a20", gafas: "#2f3540", iris: "#4a3222", bigote: false },
  gino: { tipo: "hombre", piel: "#e2a987", mejillas: "#dc8a74", pelo: "#2a1d16", peinado: "lleno", ropa: "#c0392b", ropa2: "#2b2f36", cuello: "#ffffff", zapato: "#1d1a18", gafas: null, iris: "#3b2a1e", bigote: true, gorro: "cocinero", delantal: "#fbfaf6" },
  // Plan de pensiones: Fernando (exbancario, traje) y Rocío (gestora)
  fernando: { tipo: "hombre", piel: "#efc19f", mejillas: "#ea9884", pelo: "#ecebe6", peinado: "lleno", ropa: "#2b3a55", ropa2: "#262c3a", cuello: "#ffffff", zapato: "#1d1a18", gafas: "#8a6a3a", iris: "#4a6a8a", bigote: false },
  rocio: { tipo: "mujer", joven: true, peinado: "melena", piel: "#ebb994", mejillas: "#e6927e", pelo: "#5a3420", ropa: "#7b5ea7", ropa2: "#2f2a40", cuello: "#ffffff", zapato: "#2f2a40", gafas: "#2f3540", iris: "#3b2a1e" },
  // Viudedad: Julia (68), su hija Sara y Maite (funcionaria del padrón)
  julia: { tipo: "mujer", peinado: "melena", piel: "#f2c7a5", mejillas: "#f09a88", pelo: "#dcd6cd", ropa: "#c94f6d", ropa2: "#4a4a5a", cuello: "#fdf8f0", zapato: "#6b4a33", gafas: "#b06a3a", iris: "#5a3f2a", goma: "#2a9d8f" },
  sara: { tipo: "mujer", joven: true, peinado: "coleta", piel: "#efbf9c", mejillas: "#ec9584", pelo: "#5a3a22", ropa: "#3a86ff", ropa2: "#2f3e5a", cuello: "#ffffff", zapato: "#f4f4f4", gafas: null, iris: "#5a3f2a", goma: "#ffd166" },
  maite: { tipo: "mujer", peinado: "rizos", piel: "#e2ad8a", mejillas: "#dc8f7a", pelo: "#3a2418", ropa: "#2a9d8f", ropa2: "#2b2f36", cuello: "#ffffff", zapato: "#1d1a18", gafas: "#8a2f3a", iris: "#3b2a1e" },
  // Prejubilación: Antonio (56, operario con casco y chaleco), Pili (compañera) y Begoña (Recursos Humanos)
  antonio: { tipo: "hombre", piel: "#e2a987", mejillas: "#dc8a74", pelo: "#6b6157", peinado: "corto", ropa: "#f07f2a", ropa2: "#2f4a6e", cuello: "#2f4a6e", zapato: "#3a2a20", gafas: null, iris: "#3b2a1e", bigote: true, gorro: "casco", casco: "#f2c230", rayas: true },
  pili: { tipo: "mujer", peinado: "coleta", piel: "#efc29f", mejillas: "#ec9584", pelo: "#8a4a2a", ropa: "#c9d94a", ropa2: "#2f4a6e", cuello: "#2f4a6e", zapato: "#3a2a20", gafas: null, iris: "#4a6a3a", goma: "#2f4a6e", gorro: "casco", casco: "#ffffff", rayas: true },
  begona: { tipo: "mujer", peinado: "melena", piel: "#f1c4a2", mejillas: "#ee9783", pelo: "#2e1d14", ropa: "#3d405b", ropa2: "#262a33", cuello: "#f4f1de", zapato: "#1d1a18", gafas: "#2f3540", iris: "#3b2a1e" },
  // Incapacidad total: Rafa (albañil, 57) y la doctora Inés
  rafa: { tipo: "hombre", piel: "#d9a07c", mejillas: "#d4846e", pelo: "#3a2c24", peinado: "corto", ropa: "#3f6fb5", ropa2: "#5a5a52", cuello: "#3f6fb5", zapato: "#5a4636", gafas: null, iris: "#3b2a1e", bigote: false, gorro: "casco", casco: "#e9e9e4", rayas: true },
  ines: { tipo: "mujer", peinado: "coleta", piel: "#f2c7a5", mejillas: "#f09a88", pelo: "#a8742a", ropa: "#f4f6f8", ropa2: "#3a6a8a", cuello: "#7fc8e8", zapato: "#f4f4f4", gafas: "#2f3540", iris: "#4a7a5a", goma: "#3a6a8a" },
};

// Ángulos de cada pose: hombros (x adelante, z hacia fuera), codos (x), cabeza y torso.
// pier: giro de las piernas hacia delante (sentado) y sube: altura del cuerpo (negativo = más bajo).
const P = (o) => ({ hIx: 0, hIz: -0.12, hDx: 0, hDz: 0.12, cI: -0.15, cD: -0.15, cbx: 0, cby: 0, cbz: 0, tx: 0, ty: 0, pier: 0, sube: 0, hDy: 0, largoD: 1, ...o });
export const POSES = {
  reposo: P({}),
  saluda: P({ hDz: 2.55, hDx: -0.15, cD: -0.35 }),
  senala: P({ hDz: 1.25, hDx: -0.55, cD: -0.05, cby: -0.25 }),
  senalaArriba: P({ hDz: 2.2, hDx: -0.5, cD: -0.1, cby: -0.2, cbx: -0.15 }),
  pulgar: P({ hDx: -1.15, hDz: 0.35, cD: -1.35, cbz: -0.06 }),
  celebra: P({ hIz: -2.6, hDz: 2.6, cI: -0.3, cD: -0.3, cbx: -0.12 }),
  piensa: P({ hDx: -0.85, hDz: 0.42, cD: -2.35, cbz: 0.16, cbx: 0.06 }),
  encoge: P({ hIz: -0.55, hDz: 0.55, hIx: -0.3, hDx: -0.3, cI: -1.1, cD: -1.1, cbz: 0.1 }),
  movil: P({ hDx: -0.95, hDz: 0.12, cD: -1.25, cbx: 0.32, cby: -0.12 }),
  movilEnsena: P({ hDx: -1.45, hDz: 0.25, cD: -0.25, cbx: 0.05, cbz: -0.05 }),
  carpeta: P({ hIx: -0.75, hIz: -0.18, hDx: -0.75, hDz: 0.18, cI: -1.05, cD: -1.05, cbx: 0.2 }),
  brazosArriba: P({ hIz: -2.3, hDz: 2.3, hIx: -0.4, hDx: -0.4, cI: -0.6, cD: -0.6 }),
  // 19-12-2026
  firmes: P({ hIz: -0.05, hDz: 0.05, cI: -0.02, cD: -0.02, cbx: -0.1 }),
  // Saludo militar: hombro girado (hDy) y brazo un poco más largo para que la mano llegue a la visera con esta cabeza tan grande
  saludoMilitar: P({ hIz: -0.05, cI: -0.02, hDx: -0.8, hDy: -1.2, hDz: 1.9, cD: -0.7, largoD: 1.12, cbx: -0.06, cbz: 0.05 }),
  sentado: P({ hIx: -0.6, hDx: -0.6, hIz: -0.2, hDz: 0.2, cI: -0.75, cD: -0.75, pier: -1.45, sube: -0.4 }),
  sentadoSenala: P({ hIx: -0.6, hIz: -0.2, cI: -0.75, hDz: 1.2, hDx: -0.55, cD: -0.05, cby: -0.2, pier: -1.45, sube: -0.4 }),
  sentadoFoto: P({ hIx: -0.6, hIz: -0.2, cI: -0.75, hDx: -1.15, hDz: 0.3, cD: -0.6, cbx: 0.2, pier: -1.45, sube: -0.4 }),
  caja: P({ hIx: -0.95, hIz: -0.28, hDx: -0.95, hDz: 0.28, cI: -0.55, cD: -0.55, cbx: 0.12 }),
  // 20-12-2026: brindar (copa en alto, hacia delante), coger el mazo arriba y dar el mazazo, leer el periódico abierto
  brinda: P({ hDx: -1.75, hDz: 0.5, cD: -0.75, cbx: -0.06, cbz: -0.04 }),
  mazoArriba: P({ hIx: -2.75, hDx: -2.75, hIz: -0.12, hDz: 0.12, cI: -0.35, cD: -0.35, cbx: -0.15 }), // por encima de la cabeza, para el golpe hacia delante
  mazoListo: P({ hIz: -0.2, hDz: 0.38, hIx: -0.35, hDx: -0.35, cI: -0.5, cD: -0.25, cbz: -0.05 }),
  golpe: P({ hIx: -1.05, hDx: -1.05, hIz: -0.12, hDz: 0.12, cI: -0.15, cD: -0.15, cbx: 0.2, tx: 0.08 }),
  periodico: P({ hIx: -1.0, hIz: -0.42, hDx: -1.0, hDz: 0.42, cI: -0.9, cD: -0.9, cbx: 0.08 }),
};

// Expresiones: cejas (altura y giro), sonrisa (+ sonríe, − preocupa) y boca abierta.
export const CARAS = {
  neutra: { cejaY: 0, cejaR: 0, sonrisa: 0.35, abierta: 0 },
  feliz: { cejaY: 0.03, cejaR: -0.08, sonrisa: 1, abierta: 0.15 },
  preocupada: { cejaY: 0.04, cejaR: 0.32, sonrisa: -0.7, abierta: 0 },
  sorpresa: { cejaY: 0.08, cejaR: -0.05, sonrisa: 0, abierta: 0.9 },
  contenta: { cejaY: 0.02, cejaR: -0.04, sonrisa: 0.8, abierta: 0 },
  seria: { cejaY: -0.035, cejaR: -0.32, sonrisa: -0.25, abierta: 0 },
  grita: { cejaY: -0.03, cejaR: -0.32, sonrisa: 0, abierta: 0.95 },
};

export function crearPersonaje(nombre) {
  const c = REPARTO[nombre];
  const raiz = new THREE.Group(); raiz.name = nombre;
  const piel = matPiel(c.piel), ropa = matTela(c.ropa), ropa2 = mat(c.ropa2, 0.85), pelo = mat(c.pelo, 0.75), oscuro = mat("#1f1a17", 0.3);
  const cadera = new THREE.Group(); cadera.position.y = 0.92; raiz.add(cadera);

  // Piernas
  const piernas = [];
  for (const x of [-0.19, 0.19]) {
    const g = new THREE.Group(); g.position.set(x, 0.02, 0); cadera.add(g);
    const pierna = capsula(0.135, 0.5, c.tipo === "hombre" ? ropa2 : piel); pierna.position.y = -0.4; g.add(pierna);
    const zap = esfera(0.17, mat(c.zapato, 0.45)); zap.scale.set(1, 0.55, 1.45); zap.position.set(0, -0.83, 0.07); g.add(zap);
    piernas.push(g);
  }
  // Torso
  const torso = new THREE.Group(); cadera.add(torso);
  // Tronco torneado: hombros caídos, cintura y, en Luis, algo de barriga
  const perfil = (c.tipo === "hombre"
    ? [[0, -0.1], [0.46, -0.08], [0.55, 0.15], [0.57, 0.38], [0.52, 0.62], [0.47, 0.8], [0.36, 0.95], [0.17, 1.03], [0, 1.05]]
    : [[0, -0.1], [0.45, -0.08], [0.5, 0.12], [0.51, 0.36], [0.5, 0.6], [0.46, 0.8], [0.35, 0.95], [0.16, 1.03], [0, 1.05]]).map(([x, y]) => new THREE.Vector2(x, y));
  const cuerpo = sombra(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(perfil).getPoints(40), 48), ropa)); cuerpo.scale.set(1, 1, 0.84); torso.add(cuerpo);
  if (c.tipo === "mujer") {
    const falda = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.66, 0.62, 40, 1, true), ropa2));
    falda.material.side = THREE.DoubleSide; falda.position.y = -0.08; torso.add(falda);
    const cierre = sombra(new THREE.Mesh(new THREE.CircleGeometry(0.66, 40), ropa2)); cierre.rotation.x = Math.PI / 2; cierre.position.y = -0.39; torso.add(cierre);
  } else {
    const cinturon = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.49, 0.1, 40), mat("#3b2f2a", 0.5))); cinturon.position.y = 0.06; torso.add(cinturon);
    const pant = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.42, 0.3, 40), ropa2)); pant.position.y = -0.1; torso.add(pant);
  }
  // Rebeca o jersey: tira delantera, botones y cuello de camisa
  const tira = sombra(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 0.05), mat(new THREE.Color(c.ropa).multiplyScalar(0.8), 0.85)));
  tira.position.set(0, 0.48, 0.42); torso.add(tira);
  if (c.tipo === "mujer") for (const y of [0.25, 0.48, 0.71]) { const b = esfera(0.035, mat("#f3e3c3", 0.3), 12, 8); b.position.set(0, y, 0.45); torso.add(b); }
  for (const s of [-1, 1]) {
    const solapa = esfera(0.13, mat(c.cuello, 0.6), 24, 16); solapa.scale.set(0.9, 0.28, 0.6);
    solapa.rotation.set(0.5, 0, s * 0.6); solapa.position.set(s * 0.12, 0.97, 0.33); torso.add(solapa);
    const hom = esfera(0.2, ropa, 24, 16); hom.position.set(0.44 * s, 0.86, 0); torso.add(hom);
  }
  const cuello = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.2, 24), piel)); cuello.position.y = 1.08; torso.add(cuello);

  // Brazos (hombro → codo → mano)
  const brazo = (lado) => {
    const hombro = new THREE.Group(); hombro.position.set(0.52 * lado, 0.9, 0); torso.add(hombro);
    const sup = capsula(0.13, 0.3, ropa); sup.position.y = -0.24; hombro.add(sup);
    const codo = new THREE.Group(); codo.position.y = -0.46; hombro.add(codo);
    const ante = capsula(0.12, 0.28, ropa); ante.position.y = -0.2; codo.add(ante);
    const puno = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.06, 20), mat(c.cuello, 0.6))); puno.position.y = -0.39; codo.add(puno);
    const mano = new THREE.Group(); mano.position.y = -0.5; codo.add(mano);
    const palma = esfera(0.14, piel); palma.scale.set(1, 1.08, 0.82); mano.add(palma);
    const pulgar = capsula(0.045, 0.08, piel); pulgar.position.set(-0.1 * lado, 0.05, 0.06); pulgar.rotation.z = 0.6 * lado; mano.add(pulgar);
    for (let i = 0; i < 3; i++) { const d = capsula(0.036, 0.09, piel); d.position.set((i - 1) * 0.07, -0.15, 0.01); d.rotation.x = 0.15; mano.add(d); }
    return { hombro, codo, mano, pulgar };
  };
  const bI = brazo(-1), bD = brazo(1);

  // Cabeza
  const cabeza = new THREE.Group(); cabeza.position.y = 1.62; torso.add(cabeza);
  const craneo = esfera(0.58, piel, 48, 36); craneo.scale.set(1, 0.97, 0.94); cabeza.add(craneo);
  for (const s of [-1, 1]) { const oreja = esfera(0.11, piel); oreja.scale.set(0.5, 1, 0.8); oreja.position.set(0.57 * s, -0.02, -0.02); cabeza.add(oreja); }
  if (c.tipo === "mujer") {
    const casco = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 36, 0, Math.PI * 2, 0, Math.PI * 0.52), pelo));
    casco.scale.set(1, 1, 0.98); casco.position.set(0, 0.03, -0.05); casco.rotation.x = -0.22; cabeza.add(casco);
    const nuca = esfera(0.55, pelo); nuca.scale.set(1.08, 0.95, 0.7); nuca.position.set(0, -0.08, -0.22); cabeza.add(nuca);
    if (c.peinado === "coleta") {
      // Coleta alta con goma y flequillo de lado
      const goma = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.035, 10, 24), mat(c.goma || "#c24b43", 0.5))); goma.position.set(0, 0.36, -0.52); goma.rotation.x = 0.5; cabeza.add(goma);
      const col = esfera(0.2, pelo, 24, 16); col.scale.set(0.85, 1.9, 0.85); col.position.set(0, 0.0, -0.72); col.rotation.x = 0.35; cabeza.add(col);
      const fl = esfera(0.4, pelo, 28, 18); fl.scale.set(1.3, 0.38, 0.6); fl.position.set(0.12, 0.36, 0.3); fl.rotation.set(0.35, 0, -0.18); cabeza.add(fl);
    } else if (c.peinado === "melena") {
      // Media melena lisa hasta la mandíbula, con raya al lado
      for (const sx of [-1, 1]) { const lado = esfera(0.36, pelo, 28, 18); lado.scale.set(0.55, 1.15, 0.95); lado.position.set(0.47 * sx, -0.08, -0.04); cabeza.add(lado); }
      const fl = esfera(0.42, pelo, 28, 18); fl.scale.set(1.35, 0.36, 0.62); fl.position.set(-0.1, 0.38, 0.28); fl.rotation.set(0.35, 0, 0.2); cabeza.add(fl);
      const atras = esfera(0.55, pelo); atras.scale.set(1.12, 1.05, 0.8); atras.position.set(0, -0.1, -0.26); cabeza.add(atras);
    } else if (c.peinado === "rizos") {
      // Pelo corto rizado (de peluquería): rizos por arriba, los lados y la nuca, sin moño
      for (let fila = 0; fila < 3; fila++) for (let i = -3; i <= 3; i++) { if (fila === 2 && Math.abs(i) > 2) continue; const f = esfera(0.15 - fila * 0.01, pelo, 18, 12); f.position.set(i * 0.15 + (fila % 2) * 0.07, 0.36 + fila * 0.14 - Math.abs(i) * 0.03, 0.4 - fila * 0.2 - Math.abs(i) * 0.05); cabeza.add(f); }
      for (let k = 0; k < 16; k++) { const a = (k / 15) * Math.PI * 1.3 - Math.PI * 0.15, f = esfera(0.15, pelo, 18, 12); f.position.set(Math.cos(a) * 0.6, 0.1 + 0.07 * Math.sin(k * 1.9), -Math.sin(a) * 0.47 - 0.06); cabeza.add(f); }
      for (let k = 0; k < 7; k++) { const a = (k / 6) * Math.PI, f = esfera(0.16, pelo, 18, 12); f.position.set(Math.cos(a) * 0.42, 0.48 + 0.05 * Math.sin(k * 2.3), -Math.sin(a) * 0.32 - 0.12); cabeza.add(f); }
    } else {
    const mono = esfera(0.25, pelo); mono.position.set(0, 0.55, -0.3); cabeza.add(mono);
    const goma = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.035, 10, 24), mat(c.goma || "#c24b43", 0.5))); goma.position.set(0, 0.42, -0.24); goma.rotation.x = 1.0; cabeza.add(goma);
    // Permanente: dos filas de rizos que tapan la frente y rizos por los lados y la nuca
    for (let i = -3; i <= 3; i++) { const f = esfera(0.14, pelo, 20, 14); f.scale.set(1.1, 0.8, 0.85); f.position.set(i * 0.135, 0.36 - Math.abs(i) * 0.035, 0.44 - Math.abs(i) * 0.06); cabeza.add(f); }
    for (let i = -2; i <= 2; i++) { const f = esfera(0.13, pelo, 20, 14); f.position.set(i * 0.16 + 0.08, 0.5 - Math.abs(i) * 0.03, 0.34 - Math.abs(i) * 0.05); cabeza.add(f); }
    for (let k = 0; k < 14; k++) { const a = (k / 13) * Math.PI * 1.25 - Math.PI * 0.125, f = esfera(0.15, pelo, 18, 12); f.position.set(Math.cos(a) * 0.6, 0.12 + 0.06 * Math.sin(k * 1.7), -Math.sin(a) * 0.45 - 0.05); cabeza.add(f); }
    }
  } else {
    if (!c.peinado) craneo.material = new THREE.MeshPhysicalMaterial({ color: c.piel, roughness: 0.38, sheen: 0.4, sheenColor: new THREE.Color("#ffd2bf"), clearcoat: 0.25, clearcoatRoughness: 0.4 });
    else {
      // Pelo en toda la cabeza: casquete y flequillo (corto = pegado; lleno = más volumen, de abuelo con pelo blanco)
      const vol = c.peinado === "lleno" ? 1.07 : 1.025;
      const casco = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.6 * vol, 48, 36, 0, Math.PI * 2, 0, Math.PI * 0.5), pelo));
      casco.scale.set(1, 0.98, 0.97); casco.position.set(0, 0.04, -0.03); casco.rotation.x = -0.3; cabeza.add(casco);
      const nuca = esfera(0.56 * vol, pelo); nuca.scale.set(1.02, 0.85, 0.75); nuca.position.set(0, -0.02, -0.2); cabeza.add(nuca);
      if (c.peinado === "lleno") for (let i = -2; i <= 2; i++) { const f = esfera(0.15, pelo, 20, 14); f.scale.set(1.15, 0.7, 0.8); f.position.set(i * 0.16, 0.4 - Math.abs(i) * 0.04, 0.4 - Math.abs(i) * 0.07); cabeza.add(f); }
      else { const fl = esfera(0.42, pelo); fl.scale.set(1.25, 0.32, 0.6); fl.position.set(0, 0.36, 0.26); fl.rotation.x = 0.35; cabeza.add(fl); }
    }
    for (let k = 0; k < 12; k++) { const a = (k / 11) * Math.PI * 1.1 - Math.PI * 0.05, m = esfera(0.14, pelo, 18, 12); m.scale.set(1, 0.85, 1); m.position.set(Math.cos(a) * 0.56, 0.02 + 0.04 * Math.sin(k * 2.3), -Math.sin(a) * 0.5 - 0.04); cabeza.add(m); }
    for (const s of [-1, 1]) { const p = esfera(0.17, pelo, 20, 14); p.scale.set(0.7, 1.1, 1); p.position.set(0.52 * s, 0.05, -0.08); cabeza.add(p); }
  }
  // Ojos, cejas, nariz, mejillas, boca y gafas
  const ojos = [], cejas = [];
  for (const s of [-1, 1]) {
    const ojo = new THREE.Group(); ojo.position.set(0.19 * s, 0.04, 0.47); cabeza.add(ojo); ojos.push(ojo);
    const blanco = esfera(0.092, mat("#fbf8f3", 0.25), 32, 24); ojo.add(blanco);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.058, 28, 20), mat(c.iris, 0.3)); iris.scale.set(1, 1, 0.35); iris.position.z = 0.072; ojo.add(iris);
    const pupila = new THREE.Mesh(new THREE.SphereGeometry(0.03, 20, 14), oscuro); pupila.scale.set(1, 1, 0.3); pupila.position.z = 0.088; ojo.add(pupila);
    const brillo = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 8), new THREE.MeshBasicMaterial({ color: "#ffffff" })); brillo.position.set(0.022, 0.026, 0.094); ojo.add(brillo);
    // Párpado de arriba, algo caído: mirada de abuelo
    if (!c.nino && !c.joven) { const parp = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.1, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.3), piel)); parp.rotation.x = -0.15; parp.position.set(0.19 * s, 0.045, 0.47); cabeza.add(parp); }
    // Patas de gallo
    if (!c.nino && !c.joven) for (const k of [0, 1]) { const ar = new THREE.Mesh(new THREE.TorusGeometry(0.05 + k * 0.025, 0.006, 6, 12, Math.PI * 0.5), mat(new THREE.Color(c.piel).multiplyScalar(0.62), 0.7)); ar.position.set(0.3 * s, 0.03, 0.47 - k * 0.02); ar.rotation.set(0, s * 0.9, s > 0 ? -Math.PI * 0.25 : Math.PI * 0.75); cabeza.add(ar); }
    const ceja = capsula(c.tipo === "hombre" ? 0.04 : 0.025, 0.12, mat(new THREE.Color(c.pelo).multiplyScalar(c.tipo === "hombre" ? 0.85 : 0.72), 0.8)); ceja.rotation.z = Math.PI / 2;
    const cg = new THREE.Group(); cg.position.set(0.19 * s, 0.24, 0.53); cg.add(ceja); cg.userData.s = s; cabeza.add(cg); cejas.push(cg);
    const mej = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), mat(c.mejillas, 0.9)); mej.scale.set(1, 0.6, 0.25); mej.position.set(0.31 * s, -0.12, 0.49); cabeza.add(mej);
    if (c.gafas) { const lente = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.017, 10, 36), mat(c.gafas, 0.35))); lente.position.set(0.19 * s, 0.05, 0.59); cabeza.add(lente);
    const cristal = new THREE.Mesh(new THREE.CircleGeometry(0.132, 36), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.1 })); cristal.position.set(0.19 * s, 0.05, 0.595); cabeza.add(cristal);
    const patilla = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), mat(c.gafas, 0.35)); patilla.rotation.x = Math.PI / 2; patilla.position.set(0.32 * s, 0.07, 0.33); cabeza.add(patilla); }
  }
  if (c.gafas) { const puente = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.11, 8), mat(c.gafas, 0.35)); puente.rotation.z = Math.PI / 2; puente.position.set(0, 0.08, 0.61); cabeza.add(puente); }
  const nariz = esfera(0.075, mat(new THREE.Color(c.piel).multiplyScalar(0.93), 0.55), 20, 14); nariz.position.set(0, -0.06, 0.58); cabeza.add(nariz);
  if (c.bigote) for (const s of [-1, 1]) { const big = esfera(0.075, pelo, 20, 14); big.scale.set(1.35, 0.6, 0.6); big.position.set(0.075 * s, -0.165, 0.565); big.rotation.z = -0.3 * s; cabeza.add(big); }
  // Surco de la sonrisa
  if (!c.nino && !c.joven) for (const s of [-1, 1]) { const surco = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.006, 6, 14, Math.PI * 0.35), mat(new THREE.Color(c.piel).multiplyScalar(0.66), 0.7)); surco.position.set(0.1 * s, -0.17, 0.53); surco.rotation.set(0, 0, s > 0 ? -0.35 : Math.PI - 0.35 + 0.7); cabeza.add(surco); }
  const boca = new THREE.Group(); boca.position.set(0, c.bigote ? -0.29 : -0.25, 0.535); cabeza.add(boca);
  const sonrisa = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 8, 24, Math.PI), mat("#7a2a2a", 0.5)); sonrisa.rotation.z = Math.PI; boca.add(sonrisa);
  const abierta = new THREE.Mesh(new THREE.SphereGeometry(0.085, 24, 16), mat("#6e1f22", 0.5)); abierta.scale.set(1, 0.01, 0.4); boca.add(abierta);
  const dientes = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.02), mat("#fbf7ee", 0.3)); dientes.position.set(0, 0.06, 0.03); abierta.add(dientes);
  const lengua = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), mat("#d9706d", 0.6)); lengua.scale.set(1, 0.5, 0.4); lengua.position.set(0, -0.035, 0.015); abierta.add(lengua);

  // Gorros (19-12-2026): todos los personajes los tienen escondidos; el motor enseña el que toque en cada escena.
  const gorros = {};
  {
    const verdeMili = mat("#5c6a3a", 0.85), oscuroG = mat("#22251c", 0.35), oro = mat("#d9b048", 0.3, { metalness: 0.8 });
    // Gorra de plato (sargento): copa ancha, cinta y visera de charol
    const pl = new THREE.Group(); pl.position.set(0, 0.5, 0.02); pl.rotation.x = -0.12; cabeza.add(pl);
    const banda = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.24, 40), verdeMili)); pl.add(banda);
    const cinta = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.565, 0.605, 0.07, 40), oscuroG)); cinta.position.y = -0.06; pl.add(cinta);
    const copa = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.6, 0.14, 40), verdeMili)); copa.position.y = 0.17; pl.add(copa);
    const visera = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 8, -Math.PI * 0.32, Math.PI * 0.64, Math.PI * 0.5, 0.14), oscuroG)); visera.material.side = THREE.DoubleSide; visera.position.set(0, -0.03, 0); visera.rotation.y = 0; pl.add(visera);
    const escudo = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 6), oro)); escudo.rotation.x = Math.PI / 2; escudo.position.set(0, 0.02, 0.61); pl.add(escudo);
    gorros.plato = pl;
    // Gorro cuartelero (de recluta): barquito alargado de delante a atrás
    const cu = new THREE.Group(); cu.position.set(0, 0.62, 0.02); cu.rotation.set(-0.15, 0, 0.12); cabeza.add(cu);
    const cuerpo = sombra(new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.62, 10, 24), verdeMili)); cuerpo.rotation.x = Math.PI / 2; cuerpo.scale.set(1.15, 1, 0.75); cu.add(cuerpo);
    const borde = sombra(new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.1, 0.92), verdeMili)); borde.position.y = -0.1; cu.add(borde);
    const estrella = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 5), oro)); estrella.rotation.z = Math.PI / 2; estrella.position.set(0.24, -0.02, 0.18); cu.add(estrella);
    gorros.cuartelera = cu;
    // Boina (Paco)
    const bo = new THREE.Group(); bo.position.set(0.04, 0.46, -0.02); bo.rotation.set(-0.12, 0, -0.16); cabeza.add(bo);
    const pano = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.66, 40, 24), mat("#2b3440", 0.95))); pano.scale.set(1, 0.3, 1); bo.add(pano);
    const rabito = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.09, 8), mat("#2b3440", 0.95))); rabito.position.y = 0.22; bo.add(rabito);
    gorros.boina = bo;
    // 19-12-2026 · Pamela de paja con cinta (Carmen en la playa) y sombrero de paja con cinta oscura (Manolo)
    const texPaja = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = "#e8cf8f"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 8) { x.fillStyle = "rgba(150,110,50,0.25)"; x.fillRect(0, i, 256, 3); x.fillStyle = "rgba(255,245,210,0.35)"; x.fillRect(i, 0, 2, 256); } const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 3); t.colorSpace = THREE.SRGBColorSpace; return t; })();
    const paja = new THREE.MeshStandardMaterial({ map: texPaja, roughness: 0.9, side: THREE.DoubleSide });
    const pa = new THREE.Group(); pa.position.set(0, 0.42, -0.04); pa.rotation.set(-0.14, 0, 0.06); cabeza.add(pa);
    const ala = sombra(new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.12, 0.03, 48), paja)); ala.position.y = 0.02; pa.add(ala);
    const copaP = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.66, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), paja)); copaP.scale.set(1, 0.78, 1); pa.add(copaP);
    const cintaP = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.665, 0.665, 0.13, 40, 1, true), mat(c.goma || "#e05a6a", 0.6))); cintaP.position.y = 0.09; cintaP.material.side = THREE.DoubleSide; pa.add(cintaP);
    const lazo = esfera(0.12, mat(c.goma || "#e05a6a", 0.6), 16, 12); lazo.scale.set(1.4, 0.8, 0.6); lazo.position.set(0.5, 0.1, -0.42); pa.add(lazo);
    gorros.pamela = pa;
    const sp = new THREE.Group(); sp.position.set(0, 0.5, -0.02); sp.rotation.set(-0.1, 0, -0.05); cabeza.add(sp);
    const alaS = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.9, 0.03, 40), paja)); sp.add(alaS);
    const copaS = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.42, 40), paja)); copaS.position.y = 0.21; copaS.scale.set(1, 1, 0.92); sp.add(copaS);
    const hundido = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 10, 0, Math.PI * 2, 0, Math.PI * 0.25), paja)); hundido.scale.set(1, 0.25, 0.92); hundido.position.y = 0.38; sp.add(hundido);
    const cintaS = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.585, 0.6, 0.1, 40), mat("#2b2f36", 0.6))); cintaS.position.y = 0.07; sp.add(cintaS);
    gorros.paja = sp;
    // 20-12-2026 · Gorro de lana con vuelta y pompón (color: c.lana)
    const lanaM = new THREE.MeshStandardMaterial({ color: c.lana || "#c24b43", roughness: 0.95, bumpMap: punto(), bumpScale: 1.5 });
    const la = new THREE.Group(); la.position.set(0, 0.12, -0.02); la.rotation.set(-0.16, 0, 0.04); cabeza.add(la);
    const copaL = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.645, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.55), lanaM)); copaL.scale.set(1, 1.02, 0.98); la.add(copaL);
    const vuelta = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.665, 0.672, 0.2, 40), lanaM)); vuelta.position.y = 0.0; la.add(vuelta);
    const pompon = esfera(0.16, mat("#f4efe4", 1), 20, 14); pompon.position.y = 0.69; la.add(pompon);
    gorros.lana = la;
    // 24-12-2026 · Gorro de cocinero (Gino) y casco de obra (color: c.casco)
    const blancoG = mat("#fbfaf6", 0.85);
    const co = new THREE.Group(); co.position.set(0, 0.42, -0.02); co.rotation.set(-0.1, 0, 0.04); cabeza.add(co);
    const bandaC = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.22, 40), blancoG)); bandaC.position.y = 0.06; co.add(bandaC);
    for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const s2 = esfera(0.32, blancoG, 20, 14); s2.position.set(Math.cos(a) * 0.38, 0.5, Math.sin(a) * 0.38); co.add(s2); }
    const centro = esfera(0.42, blancoG, 22, 16); centro.position.y = 0.55; co.add(centro);
    const cuerpoC = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.6, 0.4, 40), blancoG)); cuerpoC.position.y = 0.32; co.add(cuerpoC);
    gorros.cocinero = co;
    const cascoM = mat(c.casco || "#f2c230", 0.35);
    const ca = new THREE.Group(); ca.position.set(0, 0.3, -0.02); ca.rotation.set(-0.1, 0, 0); cabeza.add(ca);
    const copaK = sombra(new THREE.Mesh(new THREE.SphereGeometry(0.66, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.5), cascoM)); copaK.scale.set(1, 0.95, 1.05); ca.add(copaK);
    const alaK = sombra(new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.76, 0.04, 40), cascoM)); alaK.position.y = 0.01; ca.add(alaK);
    const viseraK = sombra(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.32), cascoM)); viseraK.position.set(0, 0.02, 0.78); viseraK.rotation.x = 0.12; ca.add(viseraK);
    const crestaK = sombra(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 1.15), cascoM)); crestaK.position.set(0, 0.6, 0); ca.add(crestaK);
    gorros.casco = ca;
    for (const k in gorros) gorros[k].visible = false;
  }
  // 20-12-2026 · Bufanda de lana con rayas (color: c.bufanda), visible por escena con `bufanda: true`
  const bufanda = new THREE.Group(); bufanda.visible = false; torso.add(bufanda);
  {
    const cv = document.createElement("canvas"); cv.width = 64; cv.height = 256; const x = cv.getContext("2d");
    x.fillStyle = c.bufanda || "#c24b43"; x.fillRect(0, 0, 64, 256); x.fillStyle = "rgba(255,255,255,0.75)"; for (let y = 20; y < 256; y += 64) x.fillRect(0, y, 64, 14);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
    const bm = new THREE.MeshStandardMaterial({ map: tx, roughness: 0.95, bumpMap: punto(), bumpScale: 1.4 });
    const vuelta = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.1, 14, 32), bm)); vuelta.rotation.x = Math.PI / 2 - 0.12; vuelta.scale.set(1, 0.92, 1.25); vuelta.position.set(0, 1.0, 0.02); bufanda.add(vuelta);
    const caida = caja2(0.2, 0.62, 0.06, bm); caida.position.set(0.17, 0.66, 0.44); caida.rotation.set(-0.12, 0, 0.1); bufanda.add(caida);
    const caida2 = caja2(0.19, 0.42, 0.06, bm); caida2.position.set(0.02, 0.76, 0.47); caida2.rotation.set(-0.16, 0, -0.08); bufanda.add(caida2);
  }
  // 24-12-2026 · Bandas reflectantes (chaleco de obra o de fábrica)
  if (c.rayas) {
    const refl = new THREE.MeshStandardMaterial({ color: "#e8eef2", emissive: "#9aa4ad", emissiveIntensity: 0.35, roughness: 0.3, metalness: 0.3 });
    for (const y of [0.18, 0.46]) { const banda = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 8, 40), refl)); banda.rotation.x = Math.PI / 2; banda.scale.set(1.02, 0.9, 1); banda.position.y = y; torso.add(banda); }
  }
  // 20-12-2026 · Delantal (color: c.delantal) con bolsillo y lazo
  if (c.delantal) {
    const dm = mat(c.delantal, 0.9);
    const pecho = caja2(0.56, 0.62, 0.03, dm); pecho.position.set(0, 0.48, 0.47); pecho.rotation.x = -0.06; torso.add(pecho);
    const falda = caja2(0.82, 0.68, 0.03, dm); falda.position.set(0, -0.06, 0.6); falda.rotation.x = -0.3; torso.add(falda);
    const bolsillo = caja2(0.36, 0.2, 0.02, mat(new THREE.Color(c.delantal).multiplyScalar(0.9), 0.9)); bolsillo.position.set(0, -0.14, 0.64); bolsillo.rotation.x = -0.3; torso.add(bolsillo);
    const cinta = sombra(new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 8, 40), dm)); cinta.rotation.x = Math.PI / 2; cinta.scale.set(1, 0.86, 1); cinta.position.y = 0.22; torso.add(cinta);
    for (const sx of [-1, 1]) { const ti = caja2(0.05, 0.5, 0.02, dm); ti.position.set(0.22 * sx, 0.9, 0.3); ti.rotation.set(-0.5, 0, -0.35 * sx); torso.add(ti); }
  }

  const escala = c.escala || (c.nino ? 0.56 : 1);
  if (escala !== 1) { cadera.scale.setScalar(escala); cadera.position.y *= escala; }
  return { nombre, raiz, cadera, torso, cabeza, piernas, bI, bD, ojos, cejas, boca, sonrisa, abierta, cfg: c, gorros, escala, bufanda };
}

const lerp = (a, b, k) => a + (b - a) * k;
const suave = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };

// Aplica pose y cara ya mezcladas, más los movimientos de vida (respirar, balanceo, parpadeo, saludo).
export function aplicar(p, pose, cara, t, extra = {}) {
  const gorro = extra.gorro !== undefined ? extra.gorro : p.cfg.gorro;
  for (const k in p.gorros) p.gorros[k].visible = k === gorro;
  if (p.bufanda) p.bufanda.visible = !!extra.bufanda;
  const sem = { rosa: 0, luis: 1.7, sargento: 3.1, paco: 4.4 }[p.nombre] ?? [...p.nombre].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 997, 7) / 97;
  const respira = Math.sin(t * 2.1 + sem);
  p.torso.scale.set(1, 1 + 0.012 * respira, 1);
  p.torso.rotation.x = pose.tx + 0.015 * respira;
  // 9-12-2026: algo más de vida (balanceo, giro de hombros, gesto suave de brazos y asentir), sin pasarse
  const gesto = Math.pow(Math.max(0, Math.sin(t * 1.5 + sem * 2)), 3); // un gesto cada ~4 s
  p.torso.rotation.y = pose.ty + 0.06 * Math.sin(t * 0.8 + sem);
  p.torso.rotation.z = 0.04 * Math.sin(t * 0.9 + sem);
  const ola = extra.saludo ? Math.sin(t * 9) * 0.35 : 0;
  const bote = extra.bote ? Math.abs(Math.sin(t * 7)) * 0.12 : 0;
  p.raiz.position.y = (extra.y || 0) + bote + (pose.sube || 0);
  p.bI.hombro.rotation.set(pose.hIx + 0.05 * Math.sin(t * 1.3 + sem) - 0.12 * gesto, 0, pose.hIz + (extra.celebra ? 0.15 * Math.sin(t * 8) : 0));
  const quieto = (pose.largoD || 1) > 1.01 ? 0.25 : 1; // en el saludo militar el brazo apenas se mueve
  p.bD.hombro.rotation.set(pose.hDx + (0.05 * Math.sin(t * 1.2 + sem) - 0.2 * gesto) * quieto, pose.hDy || 0, pose.hDz + ola * 0.5 + (extra.celebra ? 0.15 * Math.sin(t * 8 + 1) : 0));
  p.bD.hombro.scale.setScalar(pose.largoD || 1);
  p.bI.codo.rotation.x = pose.cI;
  p.bD.codo.rotation.x = pose.cD - 0.15 * gesto * quieto;
  p.bD.codo.rotation.z = ola * 0.6;
  p.bD.pulgar.rotation.x = extra.pulgar ? -1.4 : 0;
  p.cabeza.rotation.set(pose.cbx + 0.04 * Math.sin(t * 1.1 + sem) + 0.05 * gesto, pose.cby + 0.09 * Math.sin(t * 0.7 + sem), pose.cbz + 0.045 * Math.sin(t * 1.4 + sem));
  // Cara
  for (const cg of p.cejas) { cg.position.y = 0.24 + cara.cejaY; cg.rotation.z = -cg.userData.s * cara.cejaR; }
  const ab = Math.max(cara.abierta, extra.habla || 0);
  p.abierta.scale.set(1, 0.01 + ab * 0.85, 0.4);
  p.sonrisa.visible = ab < 0.35;
  p.sonrisa.rotation.z = cara.sonrisa >= 0 ? Math.PI : 0;
  p.sonrisa.scale.set(0.7 + 0.5 * Math.abs(cara.sonrisa), 0.4 + 0.8 * Math.abs(cara.sonrisa), 1);
  p.sonrisa.position.y = cara.sonrisa >= 0 ? 0.03 : -0.06;
  const ciclo = (t + sem) % 3.7, parpado = ciclo < 0.13 ? 0.12 : 1;
  for (const o of p.ojos) o.scale.y = parpado;
  // Pasos al andar
  const paso = extra.anda ? Math.sin(t * 9) * 0.45 : 0;
  p.piernas[0].rotation.x = paso + (pose.pier || 0); p.piernas[1].rotation.x = -paso + (pose.pier || 0);
  if (extra.anda) { p.bI.hombro.rotation.x += -paso * 0.5; p.bD.hombro.rotation.x += paso * 0.5; p.raiz.position.y += Math.abs(Math.sin(t * 9)) * 0.05; }
}

export function mezclarPose(a, b, k) { const o = {}; for (const key in a) o[key] = lerp(a[key], b[key], suave(k)); return o; }
export function mezclarCara(a, b, k) { const o = {}; for (const key in a) o[key] = lerp(a[key], b[key], suave(k)); return o; }
