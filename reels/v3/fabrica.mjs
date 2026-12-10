// Fábrica de reels de muñecos (10-12-2026): escribe un reel con una ficha corta.
// Mismo estilo que los reels del 10 al 23-12 (salón/oficina, cifras con golpe, tarjetas, pregunta y cierre).
import { cta, CAM, BASE, FINAL } from "./comun.mjs";

const TRANS = ["latigo", "zoom", "giro"];
const POSES = ["senala", "senalaArriba", "pulgar", "piensa", "movilEnsena", "celebra"];
const CAMS = [CAM.lado, CAM.cerca, CAM.abierta];
const tam = (t) => { const n = t.replace(/<[^>]+>/g, "").length; return n >= 12 ? " s" : n >= 8 ? " m" : ""; };
const en = (x) => (x ? ` data-en="${x}"` : "");

function actor(quien, i, p = {}) {
  if (p.set === "oficina") return { set: "oficina", camara: CAM.oficina, actores: { [quien]: { pos: [-0.55, 0.15], giro: 22, pose: p.pose || "carpeta", cara: p.cara || "preocupada", ...(p.acc ? { acciones: [p.acc] } : {}) } }, ...(p.atrezo ? { atrezo: p.atrezo } : {}) };
  const pos = [[0.2, 0.5, -10], [0, 0.4, 0], [-0.4, 0.5, 28]][i % 3];
  return { set: "salon", camara: CAMS[i % 3], actores: { [quien]: { pos: [pos[0], pos[1]], giro: pos[2], pose: p.pose || POSES[i % POSES.length], cara: p.cara || "contenta", ...(p.acc ? { acciones: [p.acc] } : {}) } }, ...(p.atrezo ? { atrezo: p.atrezo } : {}) };
}

function html(p) {
  switch (p.tipo) {
    case "cifra": return `
        ${p.kicker ? `<div class="kicker">${p.kicker}</div>` : ""}
        <div class="cifra${tam(p.cifra)} ${p.color || ""} relieve"${en(p.cifraEn)} data-a="golpe3d">${p.cifra}</div>
        ${p.sub ? `<div class="titular s relieve"${en(p.subEn)} data-a="sube">${p.sub}</div>` : ""}
        ${p.nota ? `<div class="nota"${en(p.nota[0])} data-a="aparece">${p.nota[1]}</div>` : ""}`;
    case "lista": return `
        <div class="tarjeta">
          ${p.filas.map(([a, b, e], k) => `<div class="par"${en(e)} data-a="${k % 2 ? "giro3d" : "sube"}"><span>${a}</span><b>${b}</b></div>`).join("\n          ")}
        </div>`;
    case "aviso": return `
        <div class="tarjeta mala" data-a="sube">
          <div class="etq">${p.etq}</div>
          <div class="titular s">${p.titular}</div>
          ${p.nota ? `<div class="nota"${en(p.nota[0])} data-a="aparece">${p.nota[1]}</div>` : ""}
        </div>`;
    default: return `
        ${p.kicker ? `<div class="kicker">${p.kicker}</div>` : ""}
        <div class="titular relieve" data-a="golpe3d">${p.titular}</div>
        ${p.nota ? `<div class="nota"${en(p.nota[0])} data-a="aparece">${p.nota[1]}</div>` : ""}`;
  }
}

export function reel(f) {
  const q = f.prota || "luis", otro = q === "luis" ? "rosa" : "luis";
  const g = f.gancho;
  const escenas = [
    { clase: "arriba",
      animacion: { set: g.set || "salon", camara: g.set === "oficina" ? CAM.oficina : CAM.cerca,
        actores: { [q]: { pos: g.set === "oficina" ? [-0.55, 0.15] : [0, 0.4], giro: g.set === "oficina" ? 22 : 0, pose: g.pose || "piensa", cara: g.cara || "preocupada", ...(g.acc ? { acciones: [g.acc] } : {}) } },
        ...(g.bocadillo ? { atrezo: [{ tipo: "bocadillo", quien: q, texto: g.bocadillo, t: 0.3, hasta: 2.8 }] } : {}) },
      html: `
        <div class="kicker" data-a="fijo">${g.kicker}</div>
        <div class="titular relieve" data-a="fijo">${g.titular}</div>` },
    ...f.pasos.map((p, i) => ({ en: p.en, clase: "arriba", transicion: TRANS[i % 3], animacion: actor(p.quien || q, i, p), html: html(p) })),
    { en: f.pregunta.en, clase: "arriba", transicion: "giro",
      animacion: { set: "salon", camara: CAM.final, actores: { [q]: { pos: [-0.75, 0.6], giro: 8, pose: "senala", cara: "contenta" }, [otro]: { pos: [0.95, 0.3], giro: -10, pose: "piensa", cara: "sorpresa" } } },
      html: `
        <div class="kicker" data-a="fijo">Cuéntamelo</div>
        <div class="titular relieve" data-a="golpe3d">${f.pregunta.titular}</div>` },
    { en: f.final.en || "Calcula tu caso", clase: "arriba", transicion: "sube", animacion: FINAL(), html: cta(f.final.frase, f.final.fuente) },
  ];
  return { ...BASE(f.musica || "a"), tema: f.tema, marcaAgua: f.marca, guion: f.guion, escenas,
    portada: `
    <div class="kicker" data-a="fijo">${g.kicker}</div>
    <div class="titular relieve" data-a="fijo">${g.titular}</div>` };
}
