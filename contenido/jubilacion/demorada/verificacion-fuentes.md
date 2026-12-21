# Verificación de datos · Jubilación demorada

| # | Dato | Fuente primaria | Comprobación | Estado |
|---|---|---|---|---|
| 1 | +4 % por año completo cotizado tras la edad ordinaria; pago único; opción mixta | Art. 210.2 LGSS | Revista Seguridad Social (guía de demora); BBVA Mi Jubilación | Verificado |
| 2 | Requisito: periodo mínimo de cotización acreditado al cumplir la edad ordinaria | Art. 210.2 LGSS | Revista Seguridad Social | Verificado |
| 3 | Pago único entre unos 4.800 y 13.500 € por año; +10 % con 44 años y 6 meses cotizados | Art. 210.2.b) LGSS | Revista Seguridad Social (2022); BBVA Mi Jubilación | Verificado (importes de 2022: actualizar con simulación) |
| 4 | Desde el 1/4/2025, a partir del segundo año de demora, semestres completos (2 %) | RDL 11/2024 | Revista Seguridad Social; BBVA; miguelonarenas (análisis del RDL) | Verificado. Matiz pendiente: si cuenta durante el 2.º año o tras completarlo |
| 5 | Mixta desde 28/08/2026: mínimo 2 años completos; 2-8,5 años mitad y mitad; ≥ 9 años pago único de 5 años + resto en porcentaje; solo años y semestres completos; incompatible con la flexible si hay pago único o mixta | RD 416/2026 | Iberley; USO; Andersen; dxtadaptado; Pérez-Llorca | Verificado |
| 6 | Activa exige un año de demora; el complemento es compatible con la activa pero no crece durante ella | RDL 11/2024 | Iberley (criterio INSS 5/2025); BBVA | Verificado |
| 7 | Exceso sobre la pensión máxima: se cobra aparte como cantidad anual con tope | Art. 210.2 LGSS | Conocimiento del texto legal | Verificado en BOE (27/09/2026) |
| 8 | 11,6 % de jubilaciones demoradas hasta agosto de 2026 (4,8 % en 2019) | Ministerio de Inclusión (09/2026) | inclusion.gob.es | Verificado |
| 9 | Tabla: 2.000 € × 1,04 / 1,08 / 1,10 / 1,12 / 1,20 y diferencias × 14 | — | Cálculo propio | Cálculo propio |
| 10 | Recuperar un año sin pensión con un 4 % lleva 25 años (14 ÷ (0,04 × 14)) | — | Cálculo propio | Cálculo propio |
| 11 | El pago único tributa en el IRPF | Ley 35/2006 | Conocimiento general | Cotejar |


## 01/12/2026 · Fórmula del pago único

- LGSS art. 210.2.b), versión vigente desde el 1/04/2025 (redacción del RDL 11/2024, BOE-A-2024-26917), leída en la API de legislación consolidada del BOE. La fórmula es una imagen del BOE (/datos/imagenes/disp/2024/309/26917_15156830_1.png y _2.png): Pago único = 800 × (Pensión inicial anual / 500)^(1/1,65); con 44 años y 6 meses cotizados o más, 880 (un 10 % más). Por cada año completo de demora; desde el segundo año, los periodos de más de 6 meses e inferiores al año, × 0,5.
- «Pensión inicial anual»: el artículo no la define; se toma la pensión mensual × 14 pagas (interpretación, avisada como orientativa en la guía).
- Cuentas (python): 14.000 → 6.027,75; 21.000 → 7.706,86; 28.000 → 9.174,83; 35.000 → 10.503,43; 47.034,40 (máxima 2026, RD 241/2026) → 12.563,70; ×1,1: 6.630,53; 8.477,55; 10.092,31; 11.553,78; 13.820,07.
- Javier: 9.174,83 × 2,5 = 22.937,07 €. Porcentaje: 4 + 4 + 2 = 10 % de 2.000 = 200 €/mes × 14 = 2.800 €/año; 22.937,07 / 2.800 = 8,2 años.

## 21/12/2026
- Pensión máxima 2027: 3.481,00 €/mes o 48.734,00 €/año (RDL 46/2026, BOE-A-2026-26373, art. 1). No se recalcula la tabla de pago único (cálculo propio con la máxima de 2026).
