// Uso: node render.cjs <guiones.json> <id> <audio.mp3> <salida.mp4>
// Usa reels/munecos/episodios/<id>.js para las escenas.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { execSync } = require('child_process');
const [, , gj, id, audio, out] = process.argv;
const g = JSON.parse(fs.readFileSync(gj)).find(x => x.id === id);
const sh = c => execSync(c, { maxBuffer: 1 << 28 }).toString();
const dur = parseFloat(sh(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${audio}"`));
// Párrafos de la locución por silencios
const sd = sh(`ffmpeg -i "${audio}" -af silencedetect=n=-35dB:d=0.35 -f null - 2>&1`);
const sil = [...sd.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map(m => [+m[1], +m[2]]).filter(s => s[0] > .2 && s[1] < dur - .1);
const paras = g.voz.replace(/\[pausa\]/g, "").split(/\n\s*\n/); const n = paras.length;
const cuts = sil.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])).slice(0, n - 1).sort((a, b) => a[0] - b[0]);
const segs = []; let st = 0;
for (let i = 0; i < n; i++) { const e = i < cuts.length ? cuts[i][1] : dur + .6; segs.push({ start: st, end: e, speechEnd: i < cuts.length ? cuts[i][0] : dur }); st = e; }
const words = []; paras.forEach((p, i) => { const ws = p.split(/\s+/).filter(Boolean); const tot = ws.reduce((a, w) => a + w.length + 1, 0); let t = segs[i].start; const span = segs[i].speechEnd - segs[i].start; ws.forEach(w => { const d = span * (w.length + 1) / tot; words.push({ w, s: t, e: t + d }); t += d; }); });
// Envolvente de volumen (30 por segundo) para mover bocas
const raw = execSync(`ffmpeg -loglevel error -i "${audio}" -ac 1 -ar 3000 -f s16le -`, { maxBuffer: 1 << 28 });
const env = []; for (let i = 0; i + 200 <= raw.length / 2; i += 100) { let s = 0; for (let j = 0; j < 100; j++) { const v = raw.readInt16LE((i + j) * 2) / 32768; s += v * v; } env.push(Math.min(1, Math.sqrt(s / 100) * 5)); }
console.error(id, 'dur', dur.toFixed(1), 'párrafos', n, 'cortes', cuts.length);
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + path.join(__dirname, 'plantilla.html'));
  await pg.addScriptTag({ path: path.join(__dirname, 'episodios', '_base.js') }); await pg.addScriptTag({ path: path.join(__dirname, 'episodios', '_cta.js') }); await pg.addScriptTag({ path: path.join(__dirname, 'episodios', '_simple.js') }); await pg.addScriptTag({ path: path.join(__dirname, 'episodios', id + '.js') });
  await pg.evaluate(d => init(d), { segs, words, env });
  const fps = 30, N = Math.ceil((dur + .6) * fps); const dir = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mu-'));
  const only = process.env.FRAMES ? process.env.FRAMES.split(',').map(Number) : null;
  for (let f = 0; f < N; f++) {
    if (only && !only.includes(f)) continue;
    await pg.evaluate(t => render(t), f / fps);
    await pg.screenshot({ path: `${dir}/${String(f).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 });
  }
  await b.close();
  if (only) { for (const f of only) fs.copyFileSync(`${dir}/${String(f).padStart(5, '0')}.jpg`, `${out}.${f}.jpg`); console.error('fotogramas sueltos listos'); return; }
  // Efectos: "whoosh" en cada corte de plano y "pop" cuando sale una cifra
  const sfxDir = path.join(__dirname, 'sfx');
  const ev = [];
  segs.forEach((s, i) => { if (i) ev.push(['whoosh', s.start]); const d = s.speechEnd - s.start + .3; ev.push(['whoosh', s.start + d * .52]); });
  ev.push(['ding', segs[segs.length - 1].start + .25]);
  const inputs = ev.map(e => `-i ${sfxDir}/${e[0]}.wav`).join(' ');
  const filt = ev.map((e, i) => `[${i + 2}:a]adelay=${Math.round(e[1] * 1000)}|${Math.round(e[1] * 1000)},volume=0.35[s${i}]`).join(';');
  const mix = `[1:a]volume=1[v];${filt};[v]${ev.map((_, i) => `[s${i}]`).join('')}amix=inputs=${ev.length + 1}:normalize=0[a]`;
  execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${dir}/%05d.jpg -i "${audio}" ${inputs} -filter_complex "${mix}" -map 0:v -map "[a]" -c:v libx264 -preset slow -pix_fmt yuv420p -crf 24 -movflags +faststart -c:a aac -b:a 160k -t ${(N / fps).toFixed(2)} "${out}"`);
  fs.rmSync(dir, { recursive: true }); console.error('ok', out);
})();
