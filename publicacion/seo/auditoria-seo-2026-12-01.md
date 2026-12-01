# Auditoría de SEO y rastreo (1/12/2026)

Tarea «Auditoría SEO y rastreo cada 3 días». Comparada con la del 25/11.

## Qué se ha revisado

- **164 páginas** del mapa del sitio (131 guías y 33 páginas; el 25/11 eran 177): bajan por las fusiones de guías y por las 7 guías de partidos y las 6 por tema de las elecciones, que ya no están en el mapa del sitio.
- **33 direcciones de WordPress** que no deben indexarse: autor, etiquetas y categorías dan 404 con noindex; /feed/ responde con noindex; feeds de comentarios, paginación y archivos por fecha, 301 a la portada; búsquedas con noindex. Igual que el 25/11.
- **Lighthouse en móvil** en 6 páginas tipo.

## Resultado

| Comprobación | 25/11 | 1/12 |
|---|---|---|
| Páginas que responden 200, con un H1 y canonical propia | 177/177 | 164/164 |
| Títulos de más de 60 caracteres | 5 | 1 (/elecciones/, 63) |
| Descripciones de más de 160 caracteres | 0 | 2 (arregladas hoy) |
| Títulos o descripciones duplicados | 0 | 0 |
| Anclas (#) rotas | 0 | 0 |
| Páginas huérfanas | 0 | 0 (todas a 1 o 2 clics de la portada) |
| Datos estructurados | Article, FAQPage, BreadcrumbList, WebApplication, Dataset | Iguales (131 Article, 141 FAQPage, 163 BreadcrumbList, 11 WebApplication, 5 Dataset) |

**Lighthouse en móvil (rendimiento / accesibilidad / buenas prácticas / SEO):**

| Página | Resultado | Carga del elemento principal |
|---|---|---|
| Portada | 71 / 100 / 79 / 100 | 3,5 s |
| Guía larga (anticipada voluntaria) | 84 / 100 / 79 / 100 | 2,9 s |
| Calendario de pago | 81 / 100 / 61 / 100 | 3,0 s |
| Calculadora de la subida | 97 / 100 / 100 / 100 | 2,5 s |
| Tabla de /datos/ | 86 / 100 / 79 / 100 | 3,1 s |
| Portada de Dependencia | 83 / 100 / 79 / 100 | 3,1 s |

SEO y accesibilidad siguen en 100. Las «buenas prácticas» más bajas (61 en el calendario) se deben solo al código de AdSense: la cookie de prueba de doubleclick y un aviso de `lidar.js`, de Google. Las calculadoras, sin anuncios, sacan 97-100. No se toca AdSense, por norma.

## Arreglado hoy

1. **Dos descripciones demasiado largas** (162 y 161 caracteres) en la pensión media por régimen y el complemento a mínimos por provincia. Salían de los programas mensuales de /datos/ con las cifras de noviembre. Acortadas en vivo (Rank Math) y en los programas (`pension-regimen.mjs` y `complementos-provincia.mjs`), para que no vuelva a pasar en diciembre.
2. (Del mismo día) Aviso de IndexNow de Bing: arreglado el aviso automático y reenviadas las 170 páginas (tema 2.11.48).

## Lo que no se ha tocado y por qué

- **Título de /elecciones/** (63 caracteres: «Elecciones 2026: resultado del 29N y qué cambia para tu pensión»): lo cambió hoy a las 14:19 alguien que no es esta conversación, directamente en WordPress. No se toca sin saber quién fue.
- **Velocidad de las páginas con anuncios**: igual que el 25/11 (AdSense pesa unos 300-600 ms de bloqueo). Los datos reales de los lectores siguen siendo buenos.
- **http://www** con dos saltos y el «Crawler» de LiteSpeed: ajustes de Hostinger, pendientes del titular.

## Aviso: guía sobrescrita por error

Hoy, a las 14:17, alguien subió a WordPress una versión de `/cuanto-cobrare/elecciones-y-pensiones/` con los resultados del 29N (revisión 1515). A las 14:22 esta conversación volvió a subir la guía desde el repositorio, que no tenía esos cambios, y los tapó (revisión 1518). La versión con los resultados sigue guardada en el historial de revisiones de WordPress. El intento de restaurarla quedó bloqueado por permisos: se ha pedido permiso al titular. **Resuelto el mismo día:** el titular dice que esa versión no la hizo queriendo; la guía se queda con la del repositorio y se puede volver a subir con normalidad.
