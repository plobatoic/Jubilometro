# Mensaje para la extensión de Chrome (Search Console y Bing Webmaster Tools)

Copiar y pegar en Claude en Chrome con la sesión de Google iniciada. Repetir cada semana (los pasos 2 y 3, siempre).

---

Trabaja en Google Search Console, propiedad jubilometro.com, y después en Bing Webmaster Tools. No cambies ajustes ni borres nada: solo los pasos de abajo. Al acabar, dime en una lista qué has hecho y dónde están los archivos descargados.

**Google Search Console**

1. **Sitemaps**: comprueba que está enviado `https://jubilometro.com/sitemap_index.xml` y que su estado es «Correcto». Si no está, envíalo. Apunta cuántas URL descubiertas dice.
2. **Rendimiento → Resultados de búsqueda**: periodo «Últimos 3 meses», tipo «Web». Pulsa «Exportar» → «Descargar CSV» (o ZIP). Después cambia a «Últimos 28 días» y exporta otra vez.
3. **Inspección de URLs → Solicitar indexación**, de una en una (Google deja unas 10 al día; si sale el aviso de cuota, para y dime cuáles faltan):
   - https://jubilometro.com/cuanto-cobrare/cuanto-cobra-un-jubilado/
   - https://jubilometro.com/cuanto-cobrare/calendario-pago-pensiones/
   - https://jubilometro.com/jubilacion/bomberos/
   - https://jubilometro.com/jubilacion/militares/
   - https://jubilometro.com/jubilacion/docentes/
   - https://jubilometro.com/jubilacion/guardia-civil/
   - https://jubilometro.com/jubilacion/policia-nacional/
   - https://jubilometro.com/cuanto-cobrare/revalorizacion-pensiones/
   - https://jubilometro.com/dependencia/centro-de-dia/
   - https://jubilometro.com/jubilacion/edad-de-jubilacion/
   - Al día siguiente: /ayudas/ayudas-vivienda/, /ayudas/ayudas-autonomicas/, /ayudas/tramites-online/, /dependencia/cuidadora-interna-externa/, /dependencia/grado-discapacidad/, /incapacidad/gran-incapacidad/, /cuanto-cobrare/informe-vida-laboral/
4. **Indexación → Páginas**: apunta cuántas están indexadas y cuántas no. Abre «Rastreada: actualmente sin indexar» y «Descubierta: actualmente sin indexar» y exporta cada lista.
5. **Seguridad y acciones manuales**: abre «Acciones manuales» y «Problemas de seguridad» y dime si hay algo (debería decir «No se han detectado problemas»).
6. **Experiencia → Métricas web principales**: dime cuántas URL están en «Buenas», «Necesitan mejorar» y «Malas», en móvil y en ordenador.
7. **Enlaces**: exporta «Sitios que más enlazan».

**Bing Webmaster Tools** (bing.com/webmasters, sitio jubilometro.com)

8. **Sitemaps**: comprueba que está `https://jubilometro.com/sitemap_index.xml`; si no, añádelo.
9. **Search Performance**: últimos 3 meses, exporta la tabla de consultas y la de páginas.
10. **SEO → Recommendations**: dime qué avisos quedan. El de «Alt attribute for images is missing» debería desaparecer tras el próximo rastreo (arreglado el 8/12).

Descarga todo a la carpeta Descargas con nombres claros (por ejemplo `gsc-rendimiento-3-meses.zip`, `gsc-sin-indexar.csv`, `bing-consultas.csv`).
