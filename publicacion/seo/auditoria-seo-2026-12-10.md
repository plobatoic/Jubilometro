# Auditoría de SEO y rastreo (10/12/2026)

Pedida por el titular: «mejora la web para el rastreo de Google y revisa el SEO, no vaya a ser que haya un error que fuese el detonador».

## Qué se ha revisado

- 164 páginas del mapa del sitio (132 guías y 32 páginas) y 33 direcciones de WordPress que no deben indexarse (`auditoria-bajar.mjs` + `auditoria-analiza.py`).
- Acceso como Googlebot (móvil): portada, sitemaps, guías y calculadora. Todo 200, indexable, sin «Bot Verification», sin X-Robots-Tag en páginas.
- Datos estructurados de una guía: las preguntas frecuentes marcadas se ven en la página; autor y fechas coinciden.
- Enlaces internos: ninguno a http, ninguno sin barra final, ninguno con parámetros salvo los de la cabecera de WordPress.
- Cambios de la web entre el 12 y el 21/10 (el día del desplome fue el 19/10): enlaces cortos (302 con noindex, bien hechos), tres guías nuevas, IPC. Nada que explique una caída del 97 % en un día.

## Resultado

| Comprobación | Resultado |
|---|---|
| Títulos, descripciones, canonical, H1, encabezados | Sin problemas |
| Anclas rotas | 0 |
| Huérfanas y profundidad | 0; todas a 1 o 2 clics |
| Datos estructurados | Correctos (FAQ visible) |
| 404/301/noindex de WordPress | Correctos |
| Poco texto | Solo /contacto/ (normal) |
| Fuera del sitemap | /elecciones/ (noindex automático por tener pocas guías tras las elecciones) y legales: correcto |

## Arreglado hoy

- **Tema 2.11.59**: sin enlaces a la API REST ni a oEmbed en la cabecera HTML ni en la cabecera HTTP `Link`. Googlebot gastaba peticiones en `/wp-json/…` (328 enlaces de oEmbed y 132 de la API en las páginas). La API sigue funcionando.

## Conclusión sobre el desplome del 19/10

No hay un error técnico en la web que lo explique. Una caída del 97 % en un solo día, con la posición media de 22 a 60 en toda la web a la vez, es típica de una **acción manual** de Google (contenido a escala o de poco valor) o de una rebaja de confianza de todo el sitio. **Lo primero es mirar Search Console → Seguridad y acciones manuales → Acciones manuales** (primer paso de `peticion-extension-search-console.md`). Si hay acción manual, se corrige lo que diga y se pide la reconsideración; si no, se sigue `plan-recuperar-google-2026-12-10.md`.

**Actualización (titular, 10/12 por la noche):** Acciones manuales → «No se ha detectado ningún problema». Descartada la penalización manual.
