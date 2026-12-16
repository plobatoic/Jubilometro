# Verificación de datos · Cuánto cobra un jubilado en España

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Pensión media de jubilación 1.580,58 €; 6.787.474 pensiones; por régimen (General 1.738,87; RETA 1.064,82; Mar 1.745,98; Carbón 3.016,13; AT 1.633,99; EP 2.007,23; SOVI 538,63) | Seguridad Social, nómina de noviembre de 2026 (archivo de datos de la nota) | `publicacion/datos/pension-media-regimen-2026-11.csv`, leído del Excel oficial | Verificado (datos oficiales) |
| 2 | Media de todas las pensiones 1.379,05 €, 10.568.107 pensiones; incapacidad 1.255,78; viudedad 978,30 | Misma nota | `pension-media-regimen-2026-11.csv` y `evolucion-pension-media-2026-11.csv` | Verificado (datos oficiales) |
| 3 | Provincias: Bizkaia 1.945,59; Álava 1.930,04; Gipuzkoa 1.864,38; Asturias 1.841,83; Madrid 1.803,58; Ourense 1.150,92; Lugo 1.246,21; Almería 1.303,19; Jaén 1.321,86; Cáceres 1.324,56; diferencia 794,67 | Misma nota | `pension-media-provincia-2026-11.csv` | Verificado (datos oficiales) |
| 4 | Diciembre de 2010: 892,38 €; +77,1 % hasta noviembre de 2026; +4,5 % desde diciembre de 2025 (1.512,73 €) | Series de la Seguridad Social | `evolucion-pension-media-2026-11.csv`; cálculo propio | Cálculo propio |
| 5 | Pensión máxima 2026 3.359,60 €; mínima de 65 años o más sin cónyuge 936,20 € | RD 241/2026, art. 3.1 y anexo I | Mismo dato que la guía de pensión mínima y máxima | Verificado en BOE |
| 6 | Subida de 2027: 3,5 % provisional (IPC adelantado de noviembre); 1.580,58 × 1,035 = 1.635,90 | Guía de revalorización (verificada) | Cálculo propio | Cálculo propio |
| 7 | 1.580,58 × 14 = 22.128,12 € al año; diferencia General − RETA = 674,05 € | — | Cálculo propio | Cálculo propio |
| 8 | Trabajadores agrarios por cuenta ajena en el Régimen General (sistema especial) desde 2012 | Ley 28/2011 | Mismo dato que la guía de agrarios | Verificado en BOE |

## 16/12/2026
- Subida de 2027: 3,5 % confirmada (Real Decreto-ley 46/2026, BOE-A-2026-26373, BOE 16/12/2026, art. 2.1; IPC definitivo de noviembre 4,0 %, INE 15/12/2026). Ya no es provisional.
- Pensión media de jubilación de 2027: 1.580,58 × 1,035 = 1.635,90 €/mes (cálculo propio sobre la media de noviembre de 2026; no es una cifra oficial).
- Máxima 2027 3.481 €/mes (art. 1); mínima 65+ sin cónyuge 14.266 / 14 = 1.019 €/mes (anexo I).
