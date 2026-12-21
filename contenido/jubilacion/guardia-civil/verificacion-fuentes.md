# Verificación de datos · Jubilación de la Guardia Civil

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Pase a la reserva: oficiales generales por tiempo en el empleo (4 años de general de brigada, 7 hasta general de división, 10 hasta teniente general); oficiales a los 61; suboficiales a los 58; cabos y guardias a los 58 | Ley 29/2014, art. 93.1 | Texto consolidado del BOE (API, 06/10/2026) | Verificado |
| 2 | Continuación en activo a petición, por periodos de un año, hasta los 60 (suboficiales) y los 65 (cabos y guardias) | Ley 29/2014, art. 93.2 | Texto consolidado del BOE | Verificado |
| 3 | Reserva voluntaria con 25 años de servicios, en los cupos que autorizan periódicamente los ministros de Defensa e Interior | Ley 29/2014, art. 93.4 | Texto consolidado del BOE | Verificado |
| 4 | Sin 20 años de servicios no se pasa a la reserva: retiro directo | Ley 29/2014, art. 93.6 | Texto consolidado del BOE | Verificado |
| 5 | En la reserva no hay ascensos; a disposición del ministro del Interior; retribuciones básicas y complemento de disponibilidad para el personal sin destino | Ley 29/2014, art. 93.7, 93.8 y 93.10 | Texto consolidado del BOE | Verificado |
| 6 | Retiro de oficio a los 65 años, voluntario o por incapacidad permanente; pensión en Clases Pasivas o en el Régimen General según la normativa; se mantienen los derechos asistenciales del régimen de las Fuerzas Armadas (ISFAS) | Ley 29/2014, art. 94.1, 94.3 y 94.4 | Texto consolidado del BOE | Verificado |
| 7 | Equivalencia de empleos y grupos: de teniente a teniente general, A1; de sargento a suboficial mayor, A2; de guardia civil a cabo mayor, C1 | Ley 29/2014, art. 105 | Texto consolidado del BOE | Verificado |
| 8 | Ingreso desde el 1/01/2011: Régimen General de la Seguridad Social a efectos de pensiones | LGSS, disposición adicional tercera | Texto consolidado del BOE | Verificado |
| 9 | Retiro voluntario en Clases Pasivas con 60 años y 30 de servicios; 15 años de servicios como mínimo para causar pensión | Ley de Clases Pasivas, arts. 28.2.b y 29 | Texto consolidado del BOE | Verificado |
| 10 | Haberes reguladores 2026: A1 52.697,06 €; A2 41.473,91 €; C1 31.852,67 € | Real Decreto-ley 3/2026, anexo III | BOE (BOE-A-2026-2548) | Verificado |
| 11 | Porcentajes: 81,73 % con 30 años; 100 % con 35 o más | Ley de Clases Pasivas, art. 31 | Texto consolidado del BOE | Verificado |
| 12 | Pensiones de la tabla (haber × porcentaje / 14): C1 1.859,51 / 2.275,19 €; A2 2.421,19 / 2.962,42 €; A1 3.076,38 € y tope en la pensión máxima de 2026 (3.359,60 €) | Cálculo propio con los datos 10 y 11 | Recalculado (06/10/2026) | Verificado |
| 13 | No hay real decreto de coeficientes reductores de la edad de jubilación para la Guardia Civil en la Seguridad Social (sí para policías locales, RD 1449/2018, y bomberos, RD 383/2008) | Búsqueda en la API de legislación consolidada del BOE de normas sobre edad de jubilación y coeficientes | BOE | Verificado (por ausencia, a 06/10/2026) |

**Pendiente para el revisor:** si se aprueba un coeficiente reductor para la Guardia Civil o la Policía Nacional (hay propuestas sindicales), actualizar la sección de la Seguridad Social y la pregunta frecuente.

## 21/12/2026
- Haberes reguladores 2027 de Clases Pasivas: RDL 46/2026 (BOE-A-2026-26373, BOE 16/12/2026), anexo III: A1 54.541,46; A2 42.925,50; B 37.588,23; C1 32.967,51; C2 26.082,77; E 22.237,65 €/año (+3,5 % sobre 2026: 52.697,06 × 1,035 = 54.541,46).
- Pensión máxima 2027: 3.481,00 €/mes o 48.734,00 €/año (art. 1).
- Cuentas propias (python): pensión con 35 años = haber / 14 (A2 3.066,11; B 2.684,87; C1 2.354,82; C2 1.863,06; E 1.588,40; A1 3.895,82, limitada a 3.481); con 30 años = haber × 0,8173 / 14 (A1 3.184,05; A2 2.505,93; C1 1.924,60; C2 1.522,67). Mismo método que las cifras de 2026.
