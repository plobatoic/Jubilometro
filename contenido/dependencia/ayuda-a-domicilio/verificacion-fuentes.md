# Verificación de datos · Ayuda a domicilio

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Definición y contenido: atención personal y necesidades domésticas por entidades acreditadas; las domésticas solo junto con las personales, salvo excepción motivada en el PIA | Ley 39/2006 (BOE-A-2006-21990), arts. 15.1 c) y 23; RD 1051/2013 (BOE-A-2013-13811), art. 8.5 | Texto consolidado del BOE | Verificado en BOE (29/09/2026) |
| 2 | Horas mensuales: grado I 20-37, grado II 38-64, grado III 65-94; las administraciones pueden fijar intensidades superiores | RD 1051/2013, art. 8.3 y anexo II (redacción del RD 675/2023) | Texto del BOE | Verificado en BOE |
| 3 | La hora como módulo asistencial; el PIA diferencia horas domésticas y personales | RD 1051/2013, art. 8.4 y 8.5 | Texto del BOE | Verificado en BOE |
| 4 | Intensidad media real: 20,86, 44,81 y 67,47 horas (grados I, II y III) | Imserso, estadística SAAD a 31-8-2026, hoja 7IntensidadCCAA | Hoja de cálculo oficial | Verificado |
| 5 | 414.984 prestaciones de ayuda a domicilio (16,24 %) | Imserso, estadística SAAD, hoja 41benpresaad | Hoja de cálculo oficial | Verificado |
| 6 | Copago según capacidad económica; nadie queda fuera por falta de recursos | Ley 39/2006, art. 33.1 y 33.4 | Texto del BOE | Verificado en BOE |
| 7 | Prestación vinculada: máximos 313,50 / 445,30 / 747,25 € | RD 1051/2013, anexo IV (ver ficha de la ley de dependencia) | Texto del BOE | Verificado en BOE |
| 8 | Cuantía media de la vinculada a ayuda a domicilio: 246,10 / 387,38 / 614,47 € | Imserso, estadística SAAD, hoja 8CuantíaPEVsad_CCAA | Hoja de cálculo oficial | Verificado |
| 9 | Compatibilidades: con teleasistencia, prevención y promoción; con centro de día o cuidados familiares si la comunidad lo establece sin superar la intensidad máxima | Ley 39/2006, art. 25 bis; RD 1051/2013, art. 16 | Texto del BOE | Verificado en BOE |
| 10 | Ayuda a domicilio + teleasistencia: 275.137 personas | Imserso, estadística SAAD, hoja 53combprest | Hoja de cálculo oficial | Verificado |
| 11 | Equivalencia horas/día laborable y ejemplo de Pilar | — | Cálculo propio (21,7 días laborables al mes) | Cálculo propio |

## 01/12/2026 · Mínimo de la vinculada, servicio compartido, copago y ejemplo

Cotejo en el BOE (01/12/2026), versión consolidada vigente a través de la API de datos abiertos.

- Cuantías mínimas de la prestación económica vinculada (100, 150 y 200 € para grados I, II y III) y aplicación de un coeficiente reductor sin bajar de ellas: Real Decreto 1051/2013 (BOE-A-2013-13811), anexo V y artículo 13.2 (redacción del RDL 36/2026, BOE-A-2026-23605, disposición final segunda, apartado cuatro).
- Máximos de la vinculada (313,50 / 445,30 / 747,25 €): anexo IV, sin cambios. Grado III+: máximo de 9.859 € para la vinculada a ayuda a domicilio y la asistencia personal, anexo IV (redacción del RDL 11/2025, BOE-A-2025-21205, artículo 3); el RDL fija el nivel mínimo garantizado de 4.930 €/mes. La cifra se lee en el anexo IV sin unidad escrita; se trata como mensual igual que el resto del anexo.
- Servicio de ayuda a domicilio organizado de forma conjunta: Ley 39/2006, artículo 23.2 y 23.3 (Ley 4/2026); Real Decreto 1051/2013, artículo 8.7 y 8.8 (RDL 36/2026, en vigor el 12/11/2026): cada persona conserva su intensidad, horas compartidas imputadas por igual, sin reducir cuidados personales, derecho a volver al servicio individual; la contratación conjunta no altera la cuantía individual.
- Prioridad de acceso (grado, tiempo de espera, capacidad económica), derecho a la vinculada y servicio o prestación transitoria para grados II y III: Ley 39/2006, artículo 14.4 y 14.5 (Ley 4/2026).
- Copago: mínimo exento, que no tenga efecto disuasorio y publicación anual: Ley 39/2006, artículo 33.3 y 33.6 (Ley 4/2026, artículo 2.33). Corrección de la fila 6: «nadie queda fuera por falta de recursos» es ahora el artículo 33.5 (antes 33.4), y la capacidad económica del 33.1 sigue igual.
- Corrección de la fila 9: el artículo 25 bis de la Ley 39/2006 ya no regula incompatibilidades (sección 4.ª suprimida por el artículo 2.23 de la Ley 4/2026). La compatibilidad está en el artículo 16 del Real Decreto 1051/2013 (RDL 36/2026) y en la disposición adicional 21.ª de la Ley (comunidades adaptadas antes del 1/01/2030). El artículo 8.5 del Real Decreto, citado en la fila 1, mantiene su contenido con otra redacción.
- Ejemplo de Mercedes: 80 horas dentro de 65-94 (anexo II). 80 ÷ 21,7 = 3,69 ≈ 3,7 h al día laborable. 94 − 80 = 14 h. Media real de la vinculada en grado III 614,47 € (fila 8, Imserso) ÷ máximo 747,25 € = 0,8223 ≈ 82 %. Mínimo 200 € (anexo V).


## 02/12/2026 · Datos del Imserso a 31 de octubre de 2026

- Fuente: Imserso, «Información estadística del SAAD. Situación a 31 de octubre de 2026» (estsisaad_20261031.xlsx, https://imserso.es/documents/20123/11151734/estsisaad_20261031.xlsx), descargado el 2/12/2026.
- Método: cada cifra de la guía que venía del informe a 30/09/2026 (estsisaad_20260930.xlsx) se localizó en su celda (hoja, fila de la comunidad o «Total Nacional», columna) y se sustituyó por la misma celda del informe de octubre. Hojas: 9TiempoEspera (tiempos), 10pend (personas esperando seis meses o más), 41benpresaad y 12BenefEfect (personas con PIA y prestaciones), 63cperfcuidadorCCAA (parentesco del cuidador), 7IntensidadCCAA (horas), 8Cuantía* (cuantías medias). Los tiempos se calculan sobre las resoluciones del 1/11/2025 al 31/10/2026.
- Comparaciones revisadas con los datos nuevos (más rápidas: Ceuta 71, Aragón 107, Castilla y León 122, La Rioja 124, País Vasco 130; más lentas: Murcia 527, Asturias 407, Andalucía 396; ocho territorios por debajo de 180 días; media de España 277).

## 21/12/2026 · Datos del Imserso a 30 de noviembre de 2026

- Fuente: Imserso, «Información estadística del SAAD. Situación a 30 de noviembre de 2026» (estsisaad_20261130.xlsx, https://imserso.es/documents/20123/11151734/estsisaad_20261130.xlsx/90346f8d-d359-3dd4-0c6b-b67c66b10f2e), descargado el 21/12/2026 con el User-Agent de Jubilómetro.
- Método: cada cifra de la guía que venía del informe a 31/10/2026 se localizó en su celda (hoja, fila de la comunidad o «Total Nacional», columna) y se sustituyó por la misma celda del informe de noviembre; las cifras que no cuadraban con ninguna celda del informe de octubre se releyeron en el de noviembre. Hojas: 4.1 (41benpresaad: personas con ayuda a domicilio), 7.1 (7IntensidadCCAA: horas medias) y 8.1.c (8CuantíaPEVsad_CCAA: ayuda vinculada media). Los tiempos se calculan sobre las resoluciones del 1/12/2025 al 30/11/2026.
- Las cifras que no vienen del informe del Imserso (plazos legales, cuantías máximas, teléfonos, trámites, datos de otras administraciones) no se han tocado.
- Valores nacionales a 30/11/2026: tiempos 206 / 48 / 268 días; personas esperando seis meses o más 108.583 (4,4 % de las solicitudes).
- Comparaciones y clasificaciones revisadas con los datos nuevos (más rápidas: Ceuta 71, Aragón 105, Castilla y León 122, La Rioja 124, País Vasco 129; más lentas: Murcia 526, Asturias 401, Andalucía 393; nueve territorios por debajo de 180 días; media de España 268).
