// Comprueba, sin voz, que todas las anclas (en / data-en / acciones) existen en el guion y en orden.
// Uso: node reels/v3/comprobar.mjs <carpeta-reel> [...]
import { resolve } from "node:path"; import { pathToFileURL } from "node:url";
import { tokenizar } from "../../herramientas/reels/audio.mjs";
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ%]/g, "");
for (const d of process.argv.slice(2)) {
  const r = (await import(pathToFileURL(resolve(d, "reel.mjs")).href)).default;
  const tok = tokenizar(r.guion).map((w) => norm(w.texto));
  const buscar = (f, desde) => { const o = f.split(/\s+/).map(norm).filter(Boolean);
    for (let i = desde; i <= tok.length - o.length; i++) if (o.every((p, k) => tok[i + k] === p)) return i; return -1; };
  let cur = 0, mal = [];
  r.escenas.forEach((e, n) => {
    let idx = cur;
    if (n > 0) { idx = buscar(e.en, cur); if (idx < 0) { mal.push(`escena ${n}: «${e.en}»`); return; } cur = idx; }
    for (const [, f] of e.html.matchAll(/data-en="([^"]+)"/g)) if (buscar(f, idx) < 0) mal.push(`escena ${n} data-en «${f}»`);
    JSON.stringify(e.animacion || {}).replace(/"en":"([^"]+)"/g, (_, f) => { if (buscar(f, idx) < 0) mal.push(`escena ${n} anim «${f}»`); });
  });
  const pal = r.guion.replace(/\[\[[^|]+\|([^\]]+)\]\]/g, "$1").split(/\s+/).length;
  console.log(`${d}: ${mal.length ? "FALLA " + mal.join(" · ") : "ok"} · ${pal} palabras`);
}
