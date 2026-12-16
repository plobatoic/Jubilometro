# Verificación de datos · Jubilación anticipada voluntaria

**Cotejo en el BOE (27/09/2026):** las filas que estaban como «Cotejar en BOE» se han leído en el texto consolidado de las normas (LGSS, Estatuto de los Trabajadores, Ley del IRPF, LRJS, RD 416/2026, RD 1851/2009, RD 1559/1986, RD 2621/1986 y Orden TAS/2865/2003) a través de la API de datos abiertos del BOE y figuran como «Verificado en BOE». seg-social.es siguió sin ser accesible.

| # | Dato | Fuente primaria | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Hasta 2 años antes de la edad ordinaria; 35 años de cotización efectiva sin pagas extra; 2 en los últimos 15 | Art. 208.1 LGSS | La Moncloa (23/03/2026); Iberley y Gobierto (texto del art. 208) | Verificado |
| 2 | La pensión reducida debe superar la mínima que correspondería a los 65 años según la situación familiar | Art. 208.1.c) LGSS | Texto reproducido por Iberley y Gobierto | Verificado |
| 3 | Mili, prestación social sustitutoria o servicio social femenino: máximo 1 año para los 35 años | Art. 208.1.b) LGSS | BBVA Mi Jubilación; togas.biz | Verificado |
| 4 | Pensión mínima 2026 a los 65: 17.592,40 €/año con cónyuge a cargo; 13.106,80 €/año unipersonal (1.256,60 y 936,20 €/mes en 14 pagas) | RDL de revalorización de 3/02/2026 | La Moncloa, «Pensiones 2026: subida y revalorización» (10/02/2026); CaixaBank, 65ymas | Verificado |
| 5 | Edad mínima en 2027: 65 (menos de 38a 6m) o 63 (38a 6m o más) | Art. 208 + DT 7.ª LGSS | Edad ordinaria menos 2 años | Verificado |
| 6 | Recorte mensual por tramos; 1 mes: 3,26 / 3,11 / 2,96 / 2,81 %; 24 meses: 21 / 19 / 17 / 13 % | Art. 208.2 LGSS (Ley 21/2021) | La Moncloa (rango 2,81-21 %); Instituto Santalucía (3,26-21 % primer tramo); Andalucía Informa (3,11-19 % segundo tramo); calculadora-jubilacion.com (2,96-17 % tercer tramo; 13 % con 44a 6m) | Verificado en BOE (27/09/2026) |
| 7 | Los coeficientes se aplican por mes o fracción de mes y sobre la cuantía de la pensión | Art. 208.2 LGSS | calculadora-jubilacion.com; Jubilistos | Verificado en BOE (27/09/2026) |
| 8 | Si la pensión supera la máxima, reglas graduales de la DT 34.ª | DT 34.ª LGSS | Iberley (título de la DT 34.ª) | Verificado en BOE (27/09/2026) |
| 9 | Ejemplos: 2.000 × 0,81 = 1.620 €; 380 × 14 = 5.320 €; 2.200 × 0,87 = 1.914 €; 1.500 × 0,79 = 1.185 € (16.590 €/año) | — | Cálculo propio | Cálculo propio |
| 10 | Reclamación previa: 30 días desde la notificación | Art. 71 Ley reguladora de la jurisdicción social | Conocimiento general | Verificado en BOE (27/09/2026) |
| 11 | Proposición de ley de 40 años sin recortes, tomada en consideración el 22/09/2026 (178/33/136) | Congreso | Infobae (EFE), elDiario.es | Verificado |
| 12 | Anticipada involuntaria: hasta 4 años antes, 33 años, recorte máximo del 30 % | Art. 207 LGSS | Raisin, BBVA, Campmany | Verificado |

**Pendiente para el revisor:** añadir, si se desea, la tabla mensual completa del art. 208.2 (meses 1 a 24 por tramo) tras copiarla del BOE. No se ha incluido porque sus valores intermedios no se pudieron contrastar en dos fuentes.
| 13 | ¿Compensa jubilarse antes?: fórmula del punto de equilibrio, edades de equilibrio (74a 6m, 73a 6m, 74a 9m, 78a 5m), esperanza de vida a los 65 del INE (19,87 y 23,64 años), balance de Luis (45.360 €, 5.320 €/año, unos −60.000 €), +0,19 % por mes desde 2027, demorada +4 %, tributación; pasados de /jubilacion/anticipada-voluntaria/#compensa-jubilarse-antes el 17/11/2026 con su calculadora | Arts. 207, 208 y 210 LGSS; INE tabla 1415; Ley 35/2006 | Ya verificados en esa guía (filas 1 a 9); calculadora probada en navegador | Verificado |

## 02/12/2026 · Cuantías de 2027 pendientes

- Las cuantías de 2027 (mínimas incluidas) no están aprobadas a 01/12/2026: llegarán por real decreto-ley o decreto, probablemente a finales de diciembre o más tarde, con el Gobierno en funciones. Fuente: datos de referencia verificados el 01/12/2026. Se sustituye «se conocerán con la revalorización de enero».
- Recomprobado en el BOE-A-2015-11724, art. 208: coeficientes (3,26/3,11/2,96/2,81 % por 1 mes; 21/19/17/13 % por 24 meses) y requisitos sin cambios. Mínimas 2026 (17.592,40 y 13.106,80 €/año) comprobadas en el RD 241/2026 (BOE-A-2026-6977). Cuentas del punto de equilibrio y de los ejemplos rehechas con Python: coinciden.


## 02/12/2026 · Esperanza de vida de 2025

- INE, tabla 1415 (indicadores demográficos básicos), dato de 2025 publicado el 18/11/2026: a los 65 años, hombres 19,88 y mujeres 23,62 (2024: 19,87 y 23,64).

## 16/12/2026
- Mínima de jubilación a los 65 en 2027: 20.088,60 €/año con cónyuge a cargo; 14.266,00 €/año sin cónyuge (RDL 46/2026, BOE-A-2026-26373, anexo I). Mensual / 14: 1.434,90 y 1.019,00 €.
- Se retira la frase «aún no están aprobadas». Las cifras de 2026 y los ejemplos de la guía se mantienen como 2026.

## 16/12/2026
- Ejemplo de Marta (se jubila en 2027): mínima con cónyuge a cargo 20.088,60 / 14 = 1.434,90 €/mes; sin cónyuge 14.266,00 / 14 = 1.019,00 €/mes (RDL 46/2026, anexo I). 1.185 < 1.434,90 y 1.185 > 1.019; 1.185 × 14 = 16.590 < 20.088,60. La conclusión no cambia.
