const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const D=1080/405;
const c=await b.newContext({viewport:{width:405,height:720},deviceScaleFactor:D,isMobile:true,hasTouch:true});
const p=await c.newPage();const w=ms=>p.waitForTimeout(ms);
await p.goto('https://jubilometro.com/calculadoras/edad-jubilacion/',{waitUntil:'networkidle'});
const acc=p.getByRole('button',{name:'Aceptar'});if(await acc.isVisible().catch(()=>false))await acc.click();await w(800);
await p.evaluate(()=>{document.querySelectorAll('header,.site-header').forEach(h=>{if(getComputedStyle(h).position=='sticky'||getComputedStyle(h).position=='fixed')h.style.position='static'})});
const meta={};let n=0;const pos=async s=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return [r.left+scrollX+r.width/2,r.top+scrollY+r.height/2]});
const shot=async(name,tap)=>{await w(400);await p.screenshot({path:`st/${n}.png`,fullPage:true});meta[n]={name,tap:tap?await pos(tap):null};n++};
const formY=await p.$eval('#ceda-nacMes',e=>e.getBoundingClientRect().top+scrollY);
await shot('inicio');
await p.selectOption('#ceda-nacMes',{index:4});await shot('mes','#ceda-nacMes');
await p.selectOption('#ceda-nacAnio','1965');await shot('anio','#ceda-nacAnio');
await p.fill('#ceda-cotAnios','3');await shot('a3','#ceda-cotAnios');
await p.fill('#ceda-cotAnios','39');await shot('a39','#ceda-cotAnios');
const calc=await pos('button[type=submit]:has-text("Calcular")');
await p.click('button[type=submit]:has-text("Calcular")');await w(1000);
const r=await p.evaluate(()=>{const e=[...document.querySelectorAll('*')].find(x=>x.children.length==0&&x.textContent.trim().toLowerCase()=='resultado');return e.getBoundingClientRect().top+scrollY});
await shot('res');meta.formY=formY;meta.resY=r;meta.calc=calc;meta.D=D;
fs.writeFileSync('st/meta.json',JSON.stringify(meta));await b.close()})()
