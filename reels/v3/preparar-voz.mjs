// Genera <dir>/guiones.json (texto que lee la voz) a partir de los reel.mjs de cada subcarpeta.
// Luego: /home/user/tts-qwen/bin/python reels/munecos/voz/locutar_qwen.py <dir>  → <dir>/audio/<id>.mp3
import { readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { locucion, numeroEnPalabras } from "../../herramientas/reels/audio.mjs";
const decir = (t) => locucion(t).replace(/\[[^\[\]|]+\]\s*/g, "").replace(/(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?/g, (_, e, d) => numeroEnPalabras(+e.replace(/\./g, "")) + (d ? " coma " + numeroEnPalabras(+d) : "")).replace(/\s*%/g, " por ciento").replace(/\s*€/g, " euros");
const dir = resolve(process.argv[2]);
const out = [];
for (const id of readdirSync(dir)) {
  const f = join(dir, id, "reel.mjs"); if (!existsSync(f)) continue;
  const r = (await import(pathToFileURL(f).href)).default;
  out.push({ id, voz: decir(r.guion).split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).join("\n\n") });
}
writeFileSync(join(dir, "guiones.json"), JSON.stringify(out, null, 1));
console.log(out.map(o => o.id + ": " + o.voz.slice(0, 80)).join("\n"));
