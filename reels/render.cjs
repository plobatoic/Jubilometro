// Uso: node render.cjs guiones.json id audio.mp3 salida.mp4
const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');const path=require('path');
const [,,gj,id,audio,out]=process.argv;
const g=JSON.parse(fs.readFileSync(gj)).find(x=>x.id===id);
const dur=parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${audio}"`).toString());
// pausas -> segmentos por párrafo
const sd=execSync(`ffmpeg -i "${audio}" -af silencedetect=n=-35dB:d=0.35 -f null - 2>&1`).toString();
const sil=[...sd.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map(m=>[+m[1],+m[2]]).filter(s=>s[0]>0.2&&s[1]<dur-0.1);
const paras=g.voz.split(/\n\s*\n/);const n=paras.length;
// elegir los n-1 silencios más largos como cortes
const cuts=sil.sort((a,b)=>(b[1]-b[0])-(a[1]-a[0])).slice(0,n-1).sort((a,b)=>a[0]-b[0]);
const segs=[];let st=0;for(let i=0;i<n;i++){const e=i<cuts.length?cuts[i][1]:dur+0.5;segs.push({start:st,end:e,speechEnd:i<cuts.length?cuts[i][0]:dur});st=e;}
const words=[];paras.forEach((p,i)=>{const ws=p.split(/\s+/).filter(Boolean);const tot=ws.reduce((a,w)=>a+w.length+1,0);let t=segs[i].start;const span=segs[i].speechEnd-segs[i].start;
 ws.forEach(w=>{const d=span*(w.length+1)/tot;words.push({w,s:t,e:t+d});t+=d;});});
console.error(id,'dur',dur.toFixed(1),'parrafos',n,'cortes',cuts.length);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1080,height:1920}});
await pg.goto('file://'+path.resolve(__dirname,'plantilla.html'));await pg.evaluate(d=>init(d),{...g,segs,words});
const fps=30,N=Math.ceil((dur+0.6)*fps);const dir=fs.mkdtempSync('/tmp/claude-0/fr-');
for(let f=0;f<N;f++){await pg.evaluate(t=>render(t),f/fps);await pg.screenshot({path:`${dir}/${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:90});}
await b.close();
execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${dir}/%05d.jpg -i "${audio}" -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 160k -af apad -shortest "${out}"`);
fs.rmSync(dir,{recursive:true});console.error('ok',out);})();
