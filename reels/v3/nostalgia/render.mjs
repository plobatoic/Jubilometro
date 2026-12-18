// Render del reel «Érase una vez… tu pensión».
// Uso: node render.mjs <carpeta-del-reel> [--fotos 1.0,5.2,...]   (con --fotos solo saca fotogramas sueltos)
import { createRequire } from "module";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const dir = path.resolve(process.argv[2]);
const iFotos = process.argv.indexOf("--fotos");
const fotos = iFotos > 0 ? process.argv[iFotos + 1].split(",").map(Number) : null;
const FPS = 24;
const datos = JSON.parse(fs.readFileSync(path.join(dir, "datos.json"), "utf8"));

const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await pag.goto("file://" + path.resolve(path.dirname(new URL(import.meta.url).pathname), "animacion.html"));
await pag.evaluate(() => document.fonts.ready);
const info = await pag.evaluate((d) => window.inicia(d), datos);
await pag.evaluate(() => document.fonts.ready);
fs.writeFileSync(path.join(dir, "eventos.json"), JSON.stringify(info, null, 1));
console.log("duración", info.duracion.toFixed(2), "s");
const lienzo = await pag.$("#lienzo");

if (fotos) {
  for (const t of fotos) {
    await pag.evaluate((t) => window.pinta(t), t);
    await lienzo.screenshot({ path: path.join(dir, `foto-${t.toFixed(2)}.png`) });
  }
  console.log("fotos listas");
} else {
  const n = Math.ceil(info.duracion * FPS);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", path.join(dir, "imagen.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
  for (let i = 0; i < n; i++) {
    await pag.evaluate((t) => window.pinta(t), i / FPS);
    const buf = await lienzo.screenshot({ type: "jpeg", quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    if (i % 120 === 0) console.log(`fotograma ${i}/${n}`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  console.log("imagen.mp4 lista");
}
await nav.close();
