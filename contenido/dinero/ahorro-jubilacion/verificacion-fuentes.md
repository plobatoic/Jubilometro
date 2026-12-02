# Verificación de datos · Cuánto dinero necesitas ahorrado para jubilarte

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Gasto medio 2025 de los hogares con sustentador de 65 años o más: 31.575,53 € por hogar y 16.573,57 € por persona | INE, Encuesta de Presupuestos Familiares 2025, tabla 73787 | API del INE (29/09/2026) | Verificado |
| 2 | Persona sola de 65 años o más: 23.023,82 € al año | INE, EPF 2025, tabla 73793 | API del INE | Verificado |
| 3 | Grupos de gasto de los hogares de 65 años o más: vivienda y suministros 12.600,17 €; alimentos 5.597,57 €; transporte 2.542,19 €; restaurantes y alojamiento 2.088,21 €; sanidad 1.476,03 € | INE, EPF 2025, tabla 73801 | API del INE | Verificado |
| 4 | Alquiler imputado: 7.779,22 € por hogar en el gasto total (0 € en el gasto monetario), media de todos los hogares | INE, EPF 2025, tabla 73782 | API del INE | Verificado |
| 5 | Esperanza de vida a los 65 años en 2025: 21,86 años (hombres 19,88; mujeres 23,62) | INE, Indicadores demográficos básicos, tabla 1415 | API del INE | Verificado |
| 6 | Revalorización anual de las pensiones con el IPC | LGSS, art. 58 (mismo dato que en «Revalorización de las pensiones») | Texto del BOE | Verificado en BOE |
| 7 | Límite de aportaciones a planes de pensiones: 1.500 € (30 % de los rendimientos), +8.500 € por contribuciones empresariales o aportaciones del trabajador al mismo instrumento, +4.250 € para autónomos en planes sectoriales o de empleo simplificados | Ley del IRPF, art. 52.1 | Texto consolidado del BOE | Verificado en BOE |
| 8 | Prestaciones de planes de pensiones: rendimientos del trabajo | Ley del IRPF, art. 17.2.a.3.ª | Texto del BOE | Verificado en BOE |
| 9 | PIAS: primas de hasta 8.000 € al año y 240.000 € en total; primera prima con más de 5 años al constituir la renta vitalicia; exención de la renta puesta de manifiesto al constituirla | Ley del IRPF, DA 3.ª y art. 7.v | Texto del BOE | Verificado en BOE |
| 10 | SIALP: aportaciones de hasta 5.000 € al año; disposición solo total; garantía mínima del 85 %; rendimientos exentos si no se dispone en 5 años | Ley del IRPF, DA 26.ª y art. 7.ñ | Texto del BOE | Verificado en BOE |
| 11 | Escala del ahorro: del 19 % al 30 % | Ley del IRPF, arts. 66 y 76 (mismo dato que en «Vender la vivienda con más de 65 años») | Texto del BOE | Verificado en BOE |
| 12 | Coste medio de una plaza pública de residencia: 1.958,95 €/mes | Imserso, diciembre de 2024 (mismo dato que en «Precio de las residencias») | Documento oficial | Verificado |
| 13 | Cálculos: capital = hueco × 12 × 25 (sin rentabilidad) o valor actual de 300 pagos mensuales al 2 % real anual (tipo mensual (1,02)^(1/12) − 1): 100 → 23.642; 250 → 59.105; 500 → 118.211; 750 → 177.316; 1.000 → 236.421 | — | Cálculo propio (mismo método que la calculadora de ahorro de la web) | Cálculo propio |
| 14 | Ejemplo de Rosa: 1.300 × 14 ÷ 12 = 1.516,67; hueco 283,33 €/mes (3.400 €/año); 85.000 € o 66.986 €; ahorro mensual en 20 años: 354 € (sin rentabilidad) o 228 € (2 % real); para 85.000 € con un 2 % real, 289 € | — | Cálculo propio | Cálculo propio |

## 02/12/2026 · Cuenta de Ahorro e Inversión Financia Europa

- Novedad añadida bajo la tabla de productos de ahorro: Real Decreto-ley 29/2026, de 6 de octubre (BOE-A-2026-20823, BOE núm. 249 de 7/10/2026), artículo 6.2.5 (nuevo artículo 95 ter de la Ley del IRPF): aportaciones pendientes de recuperación hasta 150.000 €; las ganancias se integran al disponer; con aportaciones de más de 5 años se excluye de gravamen el 100 % de la ganancia hasta 10.000 € y el 20 % del resto. Verificado en el texto del BOE y en el texto consolidado de la Ley del IRPF (actualizado el 25/11/2026), donde el artículo 95 ter figura incorporado por el RDL 29/2026 (antes por el RDL 26/2026, derogado por el Congreso el 2/10/2026 y sustituido por el 29/2026). El RDL 29/2026 está convalidado: Resolución de 12/11/2026 del Congreso (BOE-A-2026-23755).
- Seguro Individual de Ahorro a Largo Plazo Financia Europa: primas de hasta 10.000 € al año (disposición adicional 26.ª de la Ley del IRPF, apartado 1.c, redacción del RDL 29/2026). El SIALP clásico mantiene su límite de 5.000 € y la garantía del 85 %.
- No se pueden contratar hasta que entren en vigor las órdenes ministeriales de información: disposición final 11.ª, apartado 3, del RDL 29/2026.
- Recomprobado en el texto consolidado de la Ley del IRPF: reducción por planes de pensiones de 1.500 € (art. 52), incremento de 8.500 € por contribuciones empresariales y de 4.250 € para autónomos (art. 52.1.b), PIAS de 8.000 € al año y 240.000 € acumulados (disposición adicional 3.ª). Tablas de capital con rentabilidad del 2 % real rehechas con Python (cuota mensual con tipo equivalente; Rosa: 66.986 €; 228 €/mes).

## 02/12/2026 · Esperanza de vida a los 65 años (INE, datos de 2025)

- El INE publicó el 18/11/2026 los datos de 2025 (Movimiento Natural de la Población / Indicadores Demográficos Básicos, https://www.ine.es/dyngs/Prensa/MNP2025.htm). Leído en la API oficial del INE, tabla 1415 (https://servicios.ine.es/wstempus/js/ES/DATOS_TABLA/1415?nult=3): esperanza de vida a los 65 años en 2025 = 21,86 (ambos sexos), 19,88 (hombres), 23,62 (mujeres); 2024 = 21,87, 19,87 y 23,64. La página del INE no se pudo abrir (error de certificado en el acceso automático).
- Cambiado en la guía: 21,87/19,87/23,64 (2024) por 21,86/19,88/23,62 (2025) en el cuadro de referencia, en «¿Cuántos años?» y en las preguntas frecuentes. Ninguna cuenta de la guía depende de este dato (el cálculo usa 25 años, hasta los 90), así que no hay cifras que rehacer.
