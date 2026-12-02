// Regenera reels/ESTADO.md. Uso: node reels/munecos/estado.js
import fs from "fs"; import path from "path"; import {fileURLToPath} from "url"; const __dirname=path.dirname(fileURLToPath(import.meta.url));
const R=path.join(__dirname,"..");
const sem=fs.readdirSync(R).filter(d=>/^semana-\d+$/.test(d)).sort();let o="",tot=0,ok=0;
for(const d of sem){const s=d.slice(7);const g=JSON.parse(fs.readFileSync(`${R}/${d}/guiones.json`));const k=g.filter(x=>fs.existsSync(`${R}/${d}/${x.id}.mp4`)).length;tot+=g.length;ok+=k;
 o+=`## Semana ${s} — ${k}/${g.length} terminados${s==="01"?" (formato antiguo de tarjetas)":""}\n\n| # | Reel | Gancho | Estado |\n|---|---|---|---|\n`;
 g.forEach((x,i)=>{const h=fs.existsSync(`${R}/${d}/${x.id}.mp4`);o+=`| ${i+1} | ${x.id} | ${x.titulo||x.voz.split("\n")[0]} | ${h?(s==="01"?"🗂️ ✅":"✅"):"🎙️"} |\n`});o+="\n"}
fs.writeFileSync(`${R}/ESTADO.md`,`# Estado de los reels\n\n5 reels por semana, para TikTok, Instagram, Facebook, YouTube y X. **Se hacen y se guardan; no se suben.**\nVoz oficial: Kokoro em_santa (local y gratis). Leyenda: ✅ terminado (vídeo listo) · 🎙️ pendiente · 🗂️ formato antiguo de tarjetas\n\n**Total: ${tot} reels en ${sem.length} semanas · ${ok} terminados · ${tot-ok} pendientes.**\n\n${o}`);
console.log(ok+"/"+tot);
