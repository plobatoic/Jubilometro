# Traspaso de la conversación de posicionamiento (SEO y AdSense)

Léelo entero al empezar cada chat. Al acabar, actualiza «Estado», «Hecho» y «Pendiente» con la fecha, haz commit y push.

## Quién eres y qué llevas

- Web: **jubilometro.com** (WordPress en Hostinger), guías de jubilación y pensiones en España. Titular: Pau Lobato.
- Esta conversación lleva **solo posicionamiento (SEO) y AdSense** desde el 1/12/2026. Hay otras dos conversaciones con su parcela (ver `publicacion/COORDINACION.md`): **revisión web** (guías, cifras, BOE, tema, informe diario) y **reels** (todas las redes). No toques lo suyo.
- Repositorio `plobatoic/jubilometro`, rama **`claude/keen-mccarthy-i7kn75`** (compartida con la revisión): `git fetch` + `rebase` antes de cada commit; nunca forzar.
- Herramientas: `npm run publicar`, `npm test`, `npm run comprobar`, `npm run subir -- --solo=/url/` (si solo cambian título o descripción, sube metadatos sin cambiar la fecha), `npm run comprobar-web`, `npm run subir-tema` (tema: apúntalo antes en COORDINACION.md y sube la versión), `node herramientas/revision/indexnow.mjs [--solo=…]`.
- Credenciales: `export WP_USER="${WP_USER%.}"` y `WP_APP_PASSWORD` (variables del entorno). Estadísticas propias: `/wp-json/jm/v1/estadisticas?dias=N` con fetch de Node y Authorization Basic.
- Reglas: nunca editar WordPress a mano (salvo metadatos de Rank Math), no tocar el código de AdSense, no borrar nada, no inventar cifras (todo con fuente oficial y `verificacion-fuentes.md`), máximo 2-3 piezas nuevas a la semana entre todas las conversaciones.

## Estado (24/12/2026)

- **Plan de SEO para 2027** en `plan-seo-2027.md`: quedan 63 guías con «2026» en el título. Solo se pasan a 2027 cuando su contenido ya tenga las cifras de 2027, de 5 en 5 al día y desde el 2/1. Search Console sigue sin permiso para la cuenta de servicio (comprobado el 24/12).

- **Visitas (estadísticas propias)**: del 10/12 la web sube mucho. 14 días hasta el 21/12: 2.190 entradas; Google 648 (antes, 197 en 60 días), Facebook 577, Bing 364, Yahoo 177. Pico el 15-16/12 (unas 310 entradas al día), luego baja a 110-180. Las calculadoras se usan mucho (edad, simulador, pensión).
- **Llave de Search Console**: funciona (Google da el pase), pero la cuenta `claude-lector@cybernetic-bolt-517912-t2.iam.gserviceaccount.com` no tiene ninguna propiedad: falta añadirla en Search Console → Configuración → Usuarios y permisos (Restringido). Pedido al titular el 21/12. Script de prueba: firmar JWT con `GSC_EMAIL` y `GSC_CLAVE` (cambiar `\n` escritos por saltos de línea), pedir token a oauth2.googleapis.com y llamar a webmasters/v3/sites.
- **Comprobación de la web (21/12)**: 0 enlaces rotos (el PDF del checklist dio 429 por ir muy seguido: es el límite del servidor, no está roto). Único aviso: `/jubilacion/agrarios/` en vivo tiene título y descripción más nuevos que el repositorio («cuánto se cobra en 2026», con ejemplo con números) y no consta en ninguna nota. **No subir esa guía desde el repositorio** sin traer antes lo de la web, o se pierde. Preguntado al titular.

- **Search Console a 14/12** (sacado a mano por el titular el 16/12): 28 días 196 clics y 1.380 impresiones. Últimos 7 días (8-14/12): media de 81 impresiones al día (máximo 127 el 14/12); del 5 al 9/12 eran unas 53. Sube, pero lejos de 300. 116 de los 196 clics son de gente que busca «jubilometro». 166 indexadas y 21 sin indexar. Sin acciones manuales. **AdSense: no se pide todavía.**
- **Acceso a Search Console (16/12)**: el titular ha guardado en el entorno `GSC_EMAIL` y `GSC_CLAVE` (cuenta de servicio con permiso restringido; la clave lleva los `\n` escritos tal cual). Los chats nuevos deberían poder leer Search Console solos: probarlo y, si falla, ver red, permiso o API habilitada.

- **Correos listos para enviar** (10/12): en `publicacion/seo/correos/`. Falta que el titular los envíe.

- **Diagnóstico**: el 19/10 Google rebajó toda la web (de ~1.100 a ~20-30 impresiones al día), probablemente por publicar unas 150 guías en pocas semanas en un tema YMYL. AdSense la rechazó por «contenido de poco valor». La parte técnica está limpia.
- **AdSense**: no se pide hasta que Search Console dé **300-500 impresiones al día durante una semana** (decisión del titular, 1/12). Último dato de Search Console: 25/11.
- **Tráfico (60 días hasta el 8/12)**: Bing 1.033 entradas, Yahoo 403, DuckDuckGo 321, Google 197, ChatGPT 72. **Bing (y los que usan su índice) es la fuente principal.**
- Lo que mejor posiciona en Google: guías de jubilación por profesión (militares, docentes, bomberos, Guardia Civil, Policía Nacional; posición 6-9), ingreso mínimo vital para mayores y la calculadora de la subida.

## Hecho (por fecha)

- **24/12 (tarde)**: la revisión web informó de lo subido desde el 21/12 (56 guías; fechas en 42 guías y 7 calculadoras el 21/12; 25 títulos a 2027 el 24/12). Respuesta en COORDINACION.md: no se restaura nada; 3 ajustes (BOE repartido si toca más de 5 guías, dependencia de 5 en 5 y luego cada 3 meses, sin cambios de tema).

- **24/12**: plan de SEO para 2027 (`plan-seo-2027.md`): orden de los títulos, temporadas del año y AdSense.

- **21/12**: repaso de SEO y AdSense (visitas, comprobación de la web, llave de Search Console probada).

- **16/12**: el único 404 de Search Console (`/wp-content/plugins/*`) sale del bloque «speculationrules» que pone WordPress en todas las páginas (lista de rutas que no se precargan; no es un enlace). Es inofensivo y habitual: **no se toca** (ni redirección ni robots.txt).
- **16/12**: revisión de AdSense con los datos de Search Console (no se pide: 81 impresiones al día de media, la regla pide 300 durante 7 días); acceso de Search Console preparado con el titular.

- **10/12 (correos)**: `correos/prensa-provincias-2026-12.md` (52 correos a periódicos locales, uno por provincia, rellenados con la nómina de noviembre) y `correos/asociaciones-calculadoras-2026-12.md` (4 versiones: asociaciones, sindicatos, ayuntamientos y versión corta sin web).

- **26/11**: 72 imágenes destacadas a 1.200 px (Discover), IndexNow configurado, guías de partidos a borrador con 301, noindex en 6 guías electorales por tema, sección de profesiones en la portada.
- **1/12**: reparto de parcelas; subida de 2027 del 3,5 % (IPC adelantado) en guías y calculadora.
- **4/12**: investigación de 5.054 búsquedas reales (`palabras-clave-2026-12-04.csv` y `.md`); títulos nuevos en 9 guías con impresiones; palabras clave secundarias en las 131 guías.
- **10/12 (noche)**: el titular confirma en Search Console «No se ha detectado ningún problema» en Acciones manuales. No hay penalización manual: es una rebaja algorítmica de confianza de todo el sitio. Se sigue `plan-recuperar-google-2026-12-10.md`.
- **10/12 (tarde)**: auditoría completa sin errores técnicos; tema 2.11.59 (sin enlaces a /wp-json/ en la cabecera). Sospecha principal del desplome: acción manual; comprobar en Search Console (paso 0 de la petición a la extensión).
- **10/12**: diagnóstico Google vs Bing (técnica bien; falta de menciones/enlaces, web nueva con mucho contenido y retoques en bloque); nota de prensa por provincia; petición a la revisión sobre fechas; estadísticas de rastreo en la petición a la extensión.
- **8/12**: tema 2.11.57 (foto del autor con alt; Bing marcaba 131 páginas); guía nueva `/cuanto-cobrare/cuanto-cobra-un-jubilado/`; revisión de guías con pocas visitas (`guias-pocas-visitas-2026-12-08.md`: no se borra ninguna, 7 títulos nuevos); mensaje para la extensión de Chrome (`peticion-extension-search-console.md`).

## Pendiente

- **Actualización principal de Google de diciembre de 2026** (anunciada el 24/11; empieza en diciembre, suele durar ~3 semanas). No hacer cambios grandes mientras dure; al acabar, pedir al titular Rendimiento de 28 días de Search Console y comparar con antes. Es la oportunidad de recuperar Google.
- **Titular**: enviar los correos de `publicacion/seo/correos/` (empezar por las provincias de los extremos, que dan más noticia: Bizkaia, Álava, Ourense, Lugo) y mirar Ajustes → Estadísticas de rastreo. Cuando salga la nómina de diciembre, regenerar los correos de prensa con los datos nuevos. Si contestan o publican, apuntarlo aquí (enlaces conseguidos).

0. **Recuperar Google** (10/12): diagnóstico y plan en `plan-recuperar-google-2026-12-10.md`. Prioridad: menciones y enlaces (nota de prensa mensual con datos por provincia, calculadoras para insertar a asociaciones), frenar los cambios de fecha en bloque (pedido a la revisión) y estadísticas de rastreo de Search Console (pedido a la extensión).

1. **Datos de Search Console y Bing**: el titular pasa la petición a la extensión de Chrome y sube aquí lo exportado. Con eso: revisión de AdSense y siguientes títulos a mejorar.
2. **Solicitar indexación** (lo hace la extensión): las 17 URL de `peticion-extension-search-console.md`.
3. **Agrarios**: la guía está en posición 7 para «cuánto cobra un jubilado del régimen agrario» pero no da cifras; añadir ejemplo con números (pedir a la revisión o hacerlo con fuente).
4. **Piezas nuevas candidatas** (máx. 2-3/semana): preguntas de la subida de las no contributivas 2027; cambiar la cuenta bancaria de la pensión; fe de vida.
5. **Hostinger**: el conector pide volver a iniciar sesión (necesario para vaciar la caché del servidor; la caché de WordPress se vacía sola al subir).
6. Hacia el 15/12 el IPC definitivo de noviembre y a finales de diciembre el decreto de cuantías de 2027: los lleva la revisión web; aquí solo actualizar títulos y descripciones si cambian cifras.

## Tareas programadas de esta parcela

- «SEO: auditoría y rastreo cada 3 días» (16:13) y «AdSense: ¿toca pedir la revisión? (lunes)» (10:41): abren un chat nuevo cada vez y empiezan leyendo este archivo.
