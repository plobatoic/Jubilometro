# Verificación de datos · Revalorización de las pensiones en 2027

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Subida = media de las tasas interanuales del IPC de los doce meses previos a diciembre del año anterior (para 2027: diciembre de 2025 a noviembre de 2026); incluye el complemento de brecha de género; máxima y mínimas se actualizan en el mismo porcentaje | Art. 58.2 LGSS | Texto consolidado del BOE (API de datos abiertos) | Verificado en BOE (28/09/2026) |
| 2 | Si la media es negativa, las pensiones no varían | Art. 58.3 LGSS | Texto del BOE | Verificado en BOE |
| 3 | El antiguo art. 58.4 (la revalorización no podía superar la pensión máxima) está derogado con efectos de 1 de enero de 2025 | Disposición derogatoria 3 del RDL 2/2023; nota del BOE en el art. 58 | Texto del BOE | Verificado en BOE |
| 4 | Pensiones no contributivas: al menos el mismo porcentaje que las contributivas | Art. 62 LGSS | Texto del BOE | Verificado en BOE |
| 5 | Desde 2027, mínima con cónyuge a cargo (65+) ≥ umbral de la pobreza de un hogar de dos adultos (1,5 × umbral unipersonal de la ECV); resto de mínimas +50 % del incremento adicional; PNC con referencia 0,75 × umbral unipersonal | DA 53.ª LGSS (bloque da-29 de la API) | Texto del BOE | Verificado en BOE |
| 6 | Pensión máxima: porcentaje del art. 58.2 + 0,115 puntos acumulativos hasta 2050 | DT 39.ª LGSS; preámbulo del RD 241/2026 | Texto del BOE | Verificado en BOE |
| 7 | IPC interanual: dic-2025 2,9; ene-2026 2,3; feb 2,3; mar 3,4; abr 3,2; may 3,2; jun 3,2; jul 3,6; ago 4,3; sep 4,9 (definitivo desde el 14/10/2026); oct 4,9 (adelantado el 30/10/2026 y definitivo el 13/11/2026, nota de prensa del INE https://www.ine.es/dyngs/Prensa/IPC1026.htm: «La tasa de variación anual del IPC del mes de octubre se situó en el 4,9%»). Media de los 11 meses: 38,2 / 11 = 3,47 % | INE, serie IPC290750 (API Tempus3, consultada el 28/09/2026, el 02/10/2026 y el 14/10/2026) | Datos oficiales | Verificado en INE |
| 8 | Escenarios: (38,2 + noviembre) / 12 → 3,0 → 3,43 %; 4,0 → 3,52 %; 4,5 → 3,56 %; 4,9 → 3,59 %; 5,5 → 3,64 %. Horquilla 3,4-3,6 %, estimación central 3,6 % | — | Cálculo propio | Cálculo propio (estimación, 13/11/2026) |
| 9 | Redondeo a un decimal: media dic-2024/nov-2025 = 2,67 % → subida 2026 del 2,7 %; media dic-2023/nov-2024 = 2,80 % → 2025 del 2,8 % | INE (IPC290750) y La Moncloa | Cálculo propio con datos oficiales | Verificado |
| 10 | Subidas 2022-2026: 2,5 %, 8,5 %, 3,8 %, 2,8 %, 2,7 % | La Moncloa, nota del 10/02/2026 | — | Verificado |
| 11 | 2026: RDL 16/2025 no convalidado el 27/01/2026; RDL 3/2026, de 3 de febrero (BOE-A-2026-2548), convalidado el 26/02/2026; subida efectiva desde el 1 de enero; se aplica al importe a 31 de diciembre | Preámbulo del RD 241/2026; La Moncloa | Texto del BOE y nota oficial | Verificado |
| 12 | 2026: mínimas con cónyuge a cargo y PNC +11,4 %; resto de mínimas más del 7 %; PNC 628,80 €/mes; brecha de género 36,90 €/mes | La Moncloa; RD 241/2026, art. 12 | — | Verificado |
| 13 | Revalorización de oficio; carta anual a los pensionistas | RD 241/2026, art. 20.1; La Moncloa | — | Verificado |
| 14 | Pensión máxima 2026: 3.359,60 €/mes | RD 241/2026, art. 3 | Texto del BOE | Verificado en BOE |
| 15 | Ley 21/2021, de garantía del poder adquisitivo de las pensiones (BOE-A-2021-21652), modificó el art. 58 | Nota del BOE en el art. 58 | — | Verificado en BOE |
| 16 | Ejemplos (tabla de subidas con 3,4/3,5/3,6 %; Carmen 1.450 × 1,035 = 1.500,75 €, +50,75 × 14 = 710,50 € al año; Rosa 700 × 1,035 = 724,50 €) | — | Cálculo propio | Cálculo propio |
| 17 | Pensión media de jubilación: 892,38 € (diciembre de 2010) y 1.577,61 € (octubre de 2026) | Excel de la nota de pensiones de octubre de 2026 (hoja «P. Media €») | Leído del archivo oficial el 30/10/2026 | Verificado (fuente oficial) |

## Pendiente de actualizar

- IPC de noviembre (adelantado el 27/11, definitivo a mediados de diciembre): con él la subida ya es la definitiva. El definitivo de octubre (13/11) confirmó el 4,9 %.
- Finales de noviembre: cifra definitiva de la subida. Finales de diciembre: norma que la aprueba y cuantías mínimas y máxima de 2027.


## 01/12/2026 · IPC adelantado de noviembre y subida provisional del 3,5 %

- IPC adelantado de noviembre de 2026: 4,1 % anual (INE, nota de 27/11/2026, https://www.ine.es/dyngs/Prensa/adIPC1126.htm). La misma nota da la serie: dic-25 2,9; ene-26 2,3; feb 2,3; mar 3,4; abr 3,2; may 3,2; jun 3,2; jul 3,6; ago 4,3; sep 4,9; oct 4,9; nov 4,1.
- Media: 42,3 / 12 = 3,525 % → 3,5 % (art. 58.2 LGSS, redondeo a un decimal).
- Umbrales: con los once meses definitivos (38,2), la media baja de 3,45 si noviembre < 3,2 ((38,2+3,2)/12 = 3,45) y llega a 3,55 si noviembre ≥ 4,4 ((38,2+4,4)/12 = 3,55).
- Seguridad Social, nota de 27/11/2026 (https://revista.seg-social.es/-/mas-de-10-6-millones-de-pensiones-contributivas%C2%A0subiran-el-3-5-por-ciento-y-las-minimas-y-no-contributivas-lo-haran-entre-el-8-8-y-el-14-2-en-2027): contributivas 3,5 % «a falta de confirmación definitiva»; mínimas y no contributivas, incluido el IMV, entre el 8,8 % y el 14,2 % (IMV 14,1 %); 774,5 € al año más para la pensión media de jubilación y 676 € para la media del sistema; 2,1 millones de mínimas, 475.000 PNC; real decreto-ley cuando se conozca el IPC definitivo.
- Ejemplos: p × 1,035 y p × 0,035 × 14 (1.000 → 1.035 y 490; 1.450 → 1.500,75 y 710,50).
- Pensión media de jubilación de noviembre de 2026: 1.580,58 € (Excel «Pensiones 11_2026.xlsx»; la nota redondea a 1.580,6).

## 16/12/2026
- Subida 3,5 %, máxima 3.481 €/mes (48.734 €/año), brecha de género 38,20 €/mes, PNC 10.045 €/año, mínimas (anexo I: 20.088,60 / 14.266,00 / 13.542,20 €/año jubilación 65 años): Real Decreto-ley 46/2026, BOE-A-2026-26373, BOE 16/12/2026, arts. 1-2 y anexo I. Mensuales = anual / 14.
- IPC definitivo noviembre 2026: 4,0 % (INE, nota IPC1126, 15/12/2026). Media dic-2025 a nov-2026 = 42,2 / 12 = 3,52 %.
- Horquilla de las mínimas: 1.019 / 936,20 = 1,0884 (+8,8 %); 1.434,90 / 1.256,60 = 1,1419 (+14,2 %); PNC 10.045 / 8.803,20 = 1,1411 (+14,1 %). Cifras de 2027 del RDL 46/2026, anexo I y art. 2.5; cifras de 2026 de la guía.
- Calendario: IPC definitivo de noviembre 4,0 % el 15/12/2026 (INE); RDL 46/2026 aprobado el 15/12 y publicado en el BOE el 16/12/2026 (BOE-A-2026-26373); efectos desde el 1/1/2027 (disposición final tercera).


## 24/12/2026
- Convalidación del Real Decreto-ley 46/2026 por el Congreso de los Diputados el 22/12/2026: Resolución de 22 de diciembre de 2026, BOE-A-2026-27038, BOE del 24/12/2026.
