// Envía a IndexNow (Bing, Yandex, Seznam…) todas las páginas de los mapas del sitio de una vez.
// Uso: node herramientas/revision/indexnow.mjs [--solo=/ruta/,/otra/]
// Con credenciales (WP_USER y WP_APP_PASSWORD) también enseña el último envío automático de la web.
const SITIO = 'https://jubilometro.com';
const CLAVE = '3337a9d98f536ce6049cb37171761901';
const UA = 'JubilometroBot/1.0 (https://jubilometro.com)';
const solo = process.argv.find(a => a.startsWith('--solo='));

async function texto(url) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { 'User-Agent': UA } });
    if (r.ok) return r.text();
    await new Promise(res => setTimeout(res, 20000));
  }
  throw new Error('No responde: ' + url);
}

let urls;
if (solo) {
  urls = solo.slice(7).split(',').map(r => SITIO + r.trim());
} else {
  const indice = await texto(SITIO + '/sitemap_index.xml');
  const mapas = [...indice.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  urls = [];
  for (const m of mapas) {
    const x = await texto(m);
    urls.push(...[...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).filter(u => !/\.(webp|jpe?g|png)$/i.test(u)));
  }
  urls = [...new Set(urls)];
}

const cuerpo = JSON.stringify({ host: 'jubilometro.com', key: CLAVE, keyLocation: `${SITIO}/${CLAVE}.txt`, urlList: urls });
for (const ep of ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow']) {
  const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8', 'User-Agent': UA }, body: cuerpo });
  console.log(`${ep}: ${r.status} (${urls.length} páginas)`);
}

const user = (process.env.WP_USER || '').replace(/\.$/, '');
if (user && process.env.WP_APP_PASSWORD) {
  const auth = 'Basic ' + Buffer.from(`${user}:${process.env.WP_APP_PASSWORD}`).toString('base64');
  const r = await fetch(SITIO + '/wp-json/jm/v1/indexnow', { headers: { Authorization: auth, 'User-Agent': UA } });
  console.log('Último envío automático de la web:', r.ok ? JSON.stringify(await r.json()) : r.status);
}
