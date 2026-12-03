// Genera reels/CALENDARIO.md y reels/calendario.csv. Uso: node reels/munecos/calendario.js
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const semanas = fs.readdirSync(R).filter(d => /^semana-\d+$/.test(d) && d !== "semana-01").sort();
const pub = s => { const t = fs.readFileSync(`${R}/${s}/PUBLICACION.md`, "utf8"); const o = {};
  for (const b of t.split(/\n## /).slice(1)) { const id = b.split("\n")[0].trim();
    o[id] = { texto: (b.match(/\*\*Texto:\*\* (.*)/) || [])[1] || "", tags: (b.match(/\n(#[^\n]+)/) || [])[1] || "#jubilacion #pensiones" }; } return o; };
let lista = semanas.map(s => JSON.parse(fs.readFileSync(`${R}/${s}/guiones.json`)).map(g => ({ ...g, semana: s, ...(pub(s)[g.id] || {}) })));
// Adelanta los reels con fecha a las primeras semanas (intercambio con el 5.º reel de esas semanas)
const urgentes = ["s22-revalorizacion", "s20-elecciones", "s14-baja-menopausia"];
urgentes.forEach((id, k) => { const [i, j] = (() => { for (let a = 0; a < lista.length; a++) { const b = lista[a].findIndex(x => x.id === id); if (b >= 0) return [a, b]; } })();
  const dest = Math.min(k, lista.length - 1), pos = 4 - k; [lista[dest][pos], lista[i][j]] = [lista[i][j], lista[dest][pos]]; });
const dias = [[0, "Lunes", "19:30"], [1, "Martes", "19:30"], [3, "Jueves", "19:30"], [4, "Viernes", "19:30"], [6, "Domingo", "12:00"]];
const inicio = new Date(Date.UTC(2026, 11, 7));
const fmt = d => d.toISOString().slice(0, 10), bonita = d => d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
let md = `# Calendario de publicación\n\n5 reels por semana en **TikTok, Instagram (Reels), Facebook (Reels), YouTube (Shorts) y X**, mismo día y hora en todas.\n**Lunes, martes, jueves y viernes a las 19:30; domingo a las 12:00** (hora peninsular).\n\n- Archivo: ruta del vídeo en este repositorio.\n- **YouTube:** usa el título + \`#shorts\`; descripción = texto.\n- **TikTok, Instagram, Facebook y X:** texto + hashtags (en X, si no cabe, solo el título).\n- Los reels con cifras «de 2026» que salgan a partir de febrero de 2027 conviene revisarlos antes con las cifras nuevas.\n\n`;
const csv = [["fecha", "hora", "dia", "semana", "redes", "archivo", "titulo", "texto", "hashtags"]];
// Reels extra antes de empezar: jueves 3, viernes 4 y sábado 5 de diciembre
{ const ex = JSON.parse(fs.readFileSync(`${R}/extra-diciembre/guiones.json`)), pe = pub("extra-diciembre");
  md += `## Arranque: 3, 4 y 5 de diciembre de 2026\n\n| Día | Hora | Reel | Título | Archivo |\n|---|---|---|---|---|\n`;
  ex.forEach((r, i) => { const f = new Date(Date.UTC(2026, 11, 3 + i)), dia = ["Jueves", "Viernes", "Sábado"][i], arch = `reels/extra-diciembre/${r.id}.mp4`, p = pe[r.id] || {};
    md += `| ${dia} ${f.getUTCDate()} | 19:30 | ${r.id} | ${r.titulo} | \`${arch}\` |\n`;
    csv.push([fmt(f), "19:30", dia, "arranque", "TikTok;Instagram;Facebook;YouTube;X", arch, r.titulo, p.texto, p.tags]); });
  md += "\n"; }
lista.forEach((sem, w) => { const lunes = new Date(inicio.getTime() + w * 7 * 864e5);
  md += `## Semana del ${bonita(lunes)}\n\n| Día | Hora | Reel | Título | Archivo |\n|---|---|---|---|---|\n`;
  sem.forEach((r, i) => { const [off, dia, hora] = dias[i], f = new Date(lunes.getTime() + off * 864e5), arch = `reels/${r.semana}/${r.id}.mp4`;
    md += `| ${dia} ${f.getUTCDate()} | ${hora} | ${r.id} | ${r.titulo} | \`${arch}\` |\n`;
    csv.push([fmt(f), hora, dia, `semana ${w + 1}`, "TikTok;Instagram;Facebook;YouTube;X", arch, r.titulo, r.texto, r.tags]); });
  md += "\n"; });
fs.writeFileSync(`${R}/CALENDARIO.md`, md);
fs.writeFileSync(`${R}/calendario.csv`, csv.map(l => l.map(c => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"));
console.log(lista.length + " semanas, " + (csv.length - 1) + " reels, del " + fmt(inicio) + " al " + csv[csv.length - 1][0]);
