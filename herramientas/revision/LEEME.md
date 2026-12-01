# Revisión diaria de jubilometro.com

La pidió el titular el 3/11/2026: cada día, a la misma hora, revisar la web de principio a fin y arreglar lo que falle. La lanza la tarea programada «Revisión diaria completa de Jubilómetro». Esta lista es la que hay que seguir.

## 1. Técnica (todas las páginas)

- `node herramientas/revision/rastreo.mjs <salida.json>`. Rastrea las URL de los mapas del sitio, sus enlaces internos y sus imágenes propias. Hay que revisar:
  - que todas respondan 200 y sin redirecciones raras;
  - un solo H1 por página;
  - canonical propia y sin noindex por error;
  - títulos y descripciones sin duplicados;
  - imágenes con texto alternativo;
  - peso y tiempo de respuesta.

  Un 403 de «Bot Verification» es la protección de Hostinger: se repite la petición antes de darlo por roto.
- `npm run comprobar-web`: las 145 guías publicadas (H1, title, description, JSON-LD, respuesta rápida, enlaces internos y archivos).
- `robots.txt`, `sitemap_index.xml`, `ads.txt`, `llms.txt` y la clave de IndexNow responden. Hay que comprobar también:
  - que el tema activo es el de `tema/jubilometro/style.css`;
  - que el certificado HTTPS no caduca en menos de 20 días.

## 2. Enlaces externos

- `node herramientas/revision/enlaces-externos.mjs <salida.json>`.
- Solo un 404 o 410 es un enlace roto seguro. Excepción: las webs de la Comunidad de Madrid (`comunidad.madrid`) dan 404 a este entorno aunque la página exista. La herramienta no las marca como rotas; si hace falta, se comprueban con WebFetch.
- Los 403, 503 y las conexiones cortadas suelen ser bloqueos a robots o a conexiones de fuera de España. Se comprueban con WebFetch antes de cambiar nada.
- Si hay que sustituir un enlace, se busca la página oficial nueva y se anota en el historial de la guía.

## 3. Contenido y fechas

- `python3 herramientas/revision/fechas.py` busca frases en futuro con fechas ya pasadas. Se corrigen las que hayan caducado; muchas son transitorias y están bien.
- **BOE del día** (`https://www.boe.es/datosabiertos/api/boe/sumario/AAAAMMDD`). Hay que buscar pensiones, Seguridad Social, IRPF de pensionistas, dependencia, Imserso, salario mínimo e IPC. Si algo cambia una cifra de las guías o de `CFG` en `calculadoras.js`, se actualiza todo lo que dependa de ella con su verificación.
- **Cifras clave coherentes en todas las guías**: pensión máxima, mínimas, PNC, complemento de brecha, salario mínimo, límites de ingresos y edad de jubilación. Se busca con grep cualquier cifra antigua.
- **Plazos que vencen**: Imserso, termalismo, ayudas autonómicas, renta y subidas.

## 4. Calculadoras y datos

- `npm test` y una pasada con Playwright por las calculadoras (sin errores de JavaScript, resultado razonable con los datos de ejemplo).
- Las cinco tablas de `/datos/`:
  - su CSV `/datos/<tabla>.csv` responde;
  - la ficha Dataset está en el JSON-LD;
  - la fecha de los datos es la del último mes publicado.

## 5. Portada y páginas fijas

- «Ahora mismo», «Novedades del BOE», «Lo más leído» y «Las cifras de 2026» al día.
- Las páginas legales, de contacto, metodología y quiénes somos siguen siendo ciertas.

## 6. Arreglar, publicar y contar

- **Reglas**:
  - Cada dato nuevo se verifica en la fuente oficial (BOE primero) y va con su historial y su fila en `verificacion-fuentes.md`.
  - No se inventan datos ni credenciales del autor.
  - No se toca el código de AdSense ni cuándo se carga mientras no esté aprobado.
  - No se borra nada sin preguntar.
  - **Pausa de guías nuevas** (decisión del titular del 5/11/2026): hasta que salgan todos los programas de las elecciones del 29/11 no se publican guías, páginas ni secciones nuevas. Sí se corrigen las guías existentes cuando cambia un dato oficial, se actualizan las tablas de datos y se siguen las redes.
- **Antes de subir**: `npm run publicar`, `npm test` y `npm run comprobar`.
- **Para subir**:
  - las guías, con `npm run subir -- --solo=…`;
  - el tema, con `npm run subir-tema` (con la versión nueva en `style.css` y `functions.php`).
- **Después**: comprobar en vivo, apuntar en `publicacion/PLAN-PUBLICACION.md` y hacer commit y push.
- **Informe del día** (lo pidió el titular el 3/11/2026). Se hace siempre, también si todo está bien:
  - se copia `publicacion/revision/PLANTILLA.md` a `publicacion/revision/AAAA-MM-DD.md` y se rellena con números reales;
  - va en el mismo commit que los arreglos;
  - se le entrega en el chat en español sencillo: estado (verde, ámbar o rojo), qué se ha revisado, qué se ha arreglado y por qué, novedades oficiales, redes, lo que necesita su decisión y lo que viene.

## 7. Redes sociales

- Instagram (@jubilometro) y X (@Jubilometro) están abiertos. Facebook falta: el enlace que dio el titular es su perfil personal, y hace falta una página de Jubilómetro.
- Los perfiles se enlazan en la web (opción `jm_redes`: pie, «Síguenos» y `sameAs`) cuando tengan foto, biografía y alguna publicación. Nunca se enlaza un perfil personal.
- **Metricool** (conectado el 3/11; marca 7853768, con Instagram y la página de Facebook; X sin enlazar): cada día se mira con `getScheduledPosts` que haya unos 14 días programados por delante. Si faltan, se preparan con `node herramientas/redes/metricool.mjs --commit=<SHA ya subido> --desde=… --hasta=… --redes=instagram,facebook`, se programan con `createScheduledPost` y se apuntan en `publicacion/redes/programado/metricool-programadas.md`. X va por **Typefully** (social set 357816, plan gratis con pocas publicaciones al mes): con `create_draft` y `publish_at`, unas dos o tres por semana, las más útiles del calendario o las novedades del día (IPC, BOE, subida). Si Typefully da error de límite, se avisa en el informe y no se insiste.
- **Vídeos** (Metricool): Shorts de YouTube lunes, miércoles y viernes a las 13:00 (`--programa=programado-video --redes=video`) y, un día después, el mismo vídeo como Reel en Instagram y Facebook, martes, jueves y sábados a las 13:00. Para los Reels se añade el vídeo a `publicacion/redes/programado-video/reels.mjs` y se preparan con `--programa=programado-video --redes=reel`; se apuntan en `metricool-programadas.md`. El vídeo 01 (subida de 2027) no se usa hasta tener el IPC de noviembre.
- Si hay un conector de programación (Metricool u otro), se comprueba que haya publicaciones programadas para los próximos días según `publicacion/redes/programado/`. Antes de programar una, se comprueba que sus cifras coinciden con la guía de la que sale.

**Velocidad real (desde el 18/11/2026):** las estadísticas (`/wp-json/jm/v1/estadisticas?dias=7`) traen `tipos.velocidad` con claves `lcp|movil|bueno`, `inp|…`, `cls|…`. En el informe, di qué parte de las visitas en móvil está en «bueno» para cada medida y avisa si «malo» pasa del 10 %. Para una revisión a fondo de todas las páginas con navegador: `herramientas/revision/barrido-navegador.cjs`.

## Auditoría de SEO y rastreo (cada tres días)

Pedida por el titular el 26/11/2026. La lanza la tarea «Auditoría SEO y rastreo cada 3 días». La primera está en `publicacion/seo/auditoria-seo-2026-11-25.md`; cada una se escribe en `publicacion/seo/auditoria-seo-AAAA-MM-DD.md`.

1. `mkdir -p <carpeta>/html && node herramientas/revision/auditoria-bajar.mjs <carpeta>` (con run_in_background). Descarga las páginas del mapa del sitio y prueba unas 30 URL de WordPress: autor, etiquetas, categorías, feeds, búsquedas, paginación, fechas, mayúsculas, sin barra final, http y www.
2. `python3 herramientas/revision/auditoria-analiza.py <carpeta>`. Revisa título (≤ 60 caracteres y sin duplicados), descripción, canonical, robots, H1 único y orden de encabezados, texto, datos estructurados, imágenes (alt y tamaño), http mixto, imagen para redes, páginas huérfanas y profundidad, enlaces fuera del mapa del sitio y anclas (#) rotas.
3. Lighthouse en móvil en 6 páginas tipo: portada, una guía larga, el calendario de pago, una calculadora, una tabla de /datos/ y una portada de tema. Lighthouse se instala en el scratchpad (`npm i lighthouse@12.6.1`) y se lanza con `CHROME_PATH=/opt/pw-browsers/chromium/chrome-linux/chrome` y `--chrome-flags="--headless --no-sandbox"`.
4. Se compara con la auditoría anterior. Se arregla lo que salga, sin tocar AdSense, y se apunta.

## IndexNow (Bing)

La web avisa sola a IndexNow cada vez que se publica o cambia una página (también si solo cambia el título o la descripción de Rank Math) y guarda la respuesta del último envío. Para comprobarlo o para reenviar todo:

- `node herramientas/revision/indexnow.mjs` envía todas las páginas de los mapas del sitio a api.indexnow.org y a bing.com/indexnow (deben dar 200 o 202) y enseña el último envío automático (`/wp-json/jm/v1/indexnow`, solo con credenciales).
- `node herramientas/revision/indexnow.mjs --solo=/ruta/,/otra/` envía solo esas páginas.

Si Bing Webmaster Tools avisa de «páginas importantes no enviadas por IndexNow», pasa la herramienta y mira que el último envío automático tenga código 200.
