# Contexto para empezar un chat nuevo: web de Jubilómetro

Lo lee cada chat nuevo antes de hacer nada. Se mantiene al día: quien cambie algo importante, lo apunta aquí en el mismo commit.
Última puesta al día: 10/12/2026.

## Quién y cómo
- Titular: Pau. Web: https://jubilometro.com (pensiones y jubilación en España: unas 163 guías y calculadoras).
- Respuestas en **español sencillo**, sin tecnicismos. Cada respuesta empieza con una línea 🧠 que diga qué modelo hace cada parte (la skill «enrutador» no se puede invocar: la línea se escribe a mano).
- **Respuestas cortas** y gastando pocos tokens (15/12/2026): lo justo, sin rodeos ni pasos de más.
- Este chat es **solo para la web** (revisarla, mejorarla, arreglarla). Hay otros chats:
  - **Posicionamiento** (SEO, Search Console, Bing, AdSense): trabaja en esta misma rama. Antes de tocar el tema, `git fetch` y mirar si ha subido versión.
  - **Reels y redes** (Instagram, Facebook, YouTube, TikTok, X, Metricool): rama `claude/eager-dijkstra-b175sb`. Aquí solo se informa de redes, nunca se programa nada.
  - Los avisos entre chats van en `publicacion/COORDINACION.md` («Choques abiertos»).

## Reglas que no se rompen
- Cada cifra, con fuente oficial (BOE, Seguridad Social, INE, Imserso) y apuntada en el `verificacion-fuentes.md` de la guía. Nunca inventar.
- No borrar nada sin preguntar. Las guías que se juntan pasan a borrador, con una redirección 301 y una copia en `publicacion/fusionadas/`.
- No tocar el código de AdSense ni cuándo se carga.
- Credenciales solo de las variables `WP_USER` (antes, `export WP_USER="${WP_USER%.}"`) y `WP_APP_PASSWORD`. Nunca pedir contraseñas. Nunca desactivar la verificación TLS.
- User-Agent: `JubilometroBot/1.0 (https://jubilometro.com)`. El correo del titular es privado: no va en ninguna petición.
- Nunca enlazar un perfil personal. LinkedIn, aparcado. Perfiles de la marca (opción `jm_redes`, salen en el pie y en el schema `sameAs`): WhatsApp, Facebook, X, Instagram, TikTok (@jubilometro, añadido el 10/12) y YouTube.
- Hostinger Tools: **no activar** su `llms.txt` (taparía el nuestro, hecho a mano) ni `web2agent` (no se sabe qué cambia). Decidido el 10/12/2026.
- Pedir confirmación antes de acciones hacia fuera que no se hayan pedido claramente.
- Si algo nuestro desaparece sin nota, avisar a Pau y no reponerlo sin su sí.
- Sin identificadores de modelo en los archivos del repositorio. Los commits terminan con las líneas `Co-Authored-By` y `Claude-Session` que indica el sistema.
- Fechas de las guías: la fecha visible solo cambia, y la guía solo se sube, si cambia algo que importa al lector (cifra, norma o plazo). Las correcciones menores esperan a ese cambio (acordado con posicionamiento el 10/12/2026).
- Rama de trabajo: `claude/keen-mccarthy-i7kn75`. Commit y push al acabar cada tarea.

## Cómo se publica
- WordPress en Hostinger (LiteSpeed). Tema hijo propio en `tema/jubilometro/`, versión en `style.css` y en `JM_THEME_VER` de `functions.php`. **Versión actual: 2.11.63** (2.11.63: portada con cifras de 2027 y título «calculadoras 2027» por filtro de Rank Math; 2.11.61: calculadoras con cifras de 2027 del RDL 46/2026, base de cotización aún 2026; 2.11.62: ventana de cookies más baja en móvil; 2.11.59: sin enlaces a la API REST ni oEmbed en la cabecera; 2.11.60: las estadísticas apuntan lo que se busca en el buscador de la web, tipo `busqueda`). Para cambiarlo: subir la versión, `npm run subir-tema` y comprobarlo en vivo.
- Guías: `contenido/<sección>/<guía>/articulo.md`. Pasos: `npm run publicar`, `npm test` (25 pruebas), `npm run comprobar` y `npm run subir -- --solo=/url/`.
- Páginas fijas (contacto 26, metodología 25, privacidad 28, cookies 29) en HTML propio: se suben por la API REST (`POST /wp/v2/pages/<id>`) y se guarda copia en `publicacion/paginas-vivas/`.
- Redirecciones: `tema/jubilometro/inc/data.json` («fusionadas» y «cortos»), más 7 líneas en `.htaccess`.
- Estadísticas propias, sin cookies (desde el 10/12 cuentan unas 4 veces más que antes en todas las fuentes a la vez; sin confirmar si es real o cambio de medida, falta comparar con Search Console): `/wp-json/jm/v1/estadisticas?dias=N`, pedidas con `fetch` de Node y cabecera Authorization Basic (`curl -u` da 401).
- IndexNow: `herramientas/revision/indexnow.mjs`.
- Webs que bloquean robots (revista.seg-social.es, ine.es, imserso.es): leerlas con Apify web-fetch. El BOE, por su API.

## Revisiones
- Desde el 10/12/2026, **cada 3 días a las 8:57** (hora de Madrid) se revisa **solo lo nuevo**: los cambios desde el último informe, las novedades del BOE, del INE y de la Seguridad Social, y una comprobación rápida. La tarea es `trig_01U56Pv3BfaQoChad2XWtyXU` y se lanza en este chat. El informe va a `publicacion/revision/AAAA-MM-DD.md`.
- La revisión completa antigua (`trig_01SsEmVTrGiTsQCpNHo97Kgs`) sigue pausada, no borrada. Su método está en `herramientas/revision/LEEME.md`.

## Estado a 10/12/2026
- **Chequeo del 10/12:** 25 pruebas bien, `npm run comprobar` sin avisos ni enlaces rotos, portada, sitemap, robots y llms.txt responden 200, ya no sale la cabecera `Link` de la API (2.11.59 en vivo). El certificado caduca el 9/1/2027.
- **Google:** cayó el 19/10 (de unas 1.300 impresiones al día a unas 30). A finales de noviembre se recupera despacio: entre 26 y 58 al día. 169 páginas indexadas y 23 sin indexar. Lo técnico está limpio: 0 enlaces rotos y todas las redirecciones en un solo salto. No hacer cambios bruscos.
- **AdSense:** sin aprobar. Se pedirá cuando Search Console dé 300-500 impresiones al día durante una semana (lo lleva el chat de posicionamiento). El aviso de privacidad de Google está publicado en AdSense, pero no se enseña hasta la aprobación.
- **Medición:**
  - Tag Manager GTM-MM672WNR, con Analytics G-YCE1Y8HQHN dentro. Una sola etiqueta: `jm_ga4_id` debe seguir vacío.
  - Pau va a quitar el destino G-AKV6GC4T5B de Tag Manager.
- **Ventana de cookies propia** (tema 2.11.57-2.11.58):
  - Modo de consentimiento v2: los cuatro permisos empiezan en «no» y pasan a «sí» con «Aceptar».
  - Guarda la elección 13 meses en `jm_consent`.
  - Se aparta sola si sale el aviso de Google (TCF), para que no haya dos ventanas.
  - Comprobado en vivo: con «Aceptar» se envía la visita con permiso (gcs=G111) y se crean las cookies `_ga`; con «Rechazar» solo van avisos sin cookies (G100).
  - Política de cookies (página 29) al día.
- **Huecos de anuncio vacíos:** ocultos para todos, también para el editor (2.11.56).
- **Subida de las pensiones en 2027:** 3,5 % provisional, con el IPC adelantado de noviembre (4,1 %; media 3,525 %). Las mínimas suben entre el 8,8 % y el 14,2 %; la PNC queda en 628,80 €. Solo cambiaría si el IPC definitivo baja del 3,2 % o llega al 4,4 %.
- **Elecciones del 29N:** ganó el PP (132 escaños). Solo queda la guía del PP (`/elecciones/propuestas-pensiones-partidos/`) y `/cuanto-cobrare/elecciones-y-pensiones/`. Las demás páginas redirigen con 301.
- **Dependencia:** datos del Imserso a 31/10/2026 (España: 277 días de espera).
- **Pendiente de Pau:**
  - Mandar la dirección de la página 404 que sale en Search Console.
  - Mandar el informe de Rendimiento de Search Console (zip) para ver qué guías tienen tirón.
  - Decir qué chat lleva ahora las redes: el de reels está archivado y hay publicaciones con cifras viejas (lista en `COORDINACION.md`).
  - Pasarle a ese chat la idea de volver a los vídeos de muñequitos redondos.

## Difusión (15/12/2026)
- Contactos para que Pau envíe los correos (los textos están en `publicacion/seo/correos/`): `destinatarios-prensa-2026-12.md` (22 periódicos con correo), `../directorios-recursos-2026-12.md` (20 webs de recursos y federaciones estatales: Fundación Pilares y CEOMA con correo) y `destinatarios-asociaciones-prueba-2026-12.md` (prueba floja: las asociaciones locales casi nunca publican correo, no se amplía). Apify está conectado como conector de Claude (buscador general); la clave para su API no funciona aún. El seguimiento lo lleva el chat de posicionamiento.

## Próximas fechas
- **Hacia el 12-15/12:** IPC definitivo de noviembre. Ese día hay que actualizar la guía de la subida y su calculadora (`herramientas/calculadoras/subida-pensiones.mjs` y `assets/js/calculadoras.js`), y avisar a Pau para que pida la indexación en Search Console.
- **23/12:** se constituyen las Cortes.
- **Finales de diciembre:** el real decreto con las cuantías de 2027. Pondrá al día mínimas, máxima, PNC y todas las tablas.
- **Antes del 3/1/2027:** comprobar que el certificado de seguridad se ha renovado solo.

## Títulos 2027 y pausa (24/12/2026)
- El 24/12 se pasaron a 2027 los títulos de 25 guías con cifras 2027, la portada, las calculadoras y las cajas «Datos clave» de jubilación, cuánto cobraré, ayudas, incapacidad y viudedad. Siguen en 2026 las guías sin cifras 2027 publicadas (lista en la tarea del 1/1/2027).
- Pau sigue con el plan de pago (24/12/2026): las tareas de enero corren en su día.

## Ritmo de cambios (acordado con posicionamiento el 24/12/2026)
- Se sube una guía y cambia su fecha solo si cambia algo que importa al lector: una cifra, una norma o un plazo, con fuente oficial.
- Si un dato del BOE toca más de 5 guías, se reparte en varios días, de 5 en 5, empezando por las más visitadas.
- Dependencia: nunca las 22 guías el mismo día. El dato de diciembre se sube de 5 en 5 al día (tanda 3 de `publicacion/seo/plan-seo-2027.md`). Después, cada 3 meses, salvo que la espera cambie más de un mes.
- Títulos a 2027 y retoques menores: no antes del 2/1/2027, como mucho 5 guías al día, en el orden del plan. «2027» solo si la guía ya tiene las cifras de 2027.
- Tema: ningún cambio hasta que acabe la actualización de Google de diciembre, salvo arreglos o cifras de 2027.
- `/jubilacion/agrarios/`: antes de subirla, traer al repositorio lo que hay en vivo.

- **Certificado SSL (comprobado el 24/12/2026 con SSL Labs y Cert Spotter):** Let's Encrypt, se renueva solo. La web ya sirve el emitido el 25/11/2026, válido hasta el 23/2/2027, con nota A+ en sus 4 direcciones. El «9/1/2027» del informe del 21/12 era un error. La próxima renovación debería llegar hacia el 24/1/2027; si a mediados de febrero no ha llegado, avisar a Pau.
