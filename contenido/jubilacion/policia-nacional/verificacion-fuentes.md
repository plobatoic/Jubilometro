# Verificación de datos · Jubilación de la Policía Nacional

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Jubilación voluntaria con los requisitos del régimen aplicable; forzosa de oficio a los 65 años siempre que se cumplan los requisitos del régimen de Seguridad Social aplicable; por incapacidad permanente | LO 9/2015, art. 5.2 | Texto consolidado del BOE (API, 06/10/2026). La modificación del RDL 7/2024 solo añade el párrafo sobre la Dirección Adjunta Operativa; el requisito ya figuraba en la redacción de 2015 | Verificado |
| 2 | Escalas y grupos: Superior y Ejecutiva A1; Subinspección A2; Básica C1 | LO 9/2015, art. 17.3 | Texto consolidado del BOE | Verificado |
| 3 | Segunda actividad: con categoría y sin destino; a disposición del ministro del Interior por razones excepcionales de seguridad ciudadana | LO 9/2015, art. 66 | Texto consolidado del BOE | Verificado |
| 4 | Causas: insuficiencia psicofísica (tribunal médico, de oficio o a solicitud), edad, 25 años de servicios efectivos | LO 9/2015, arts. 67 y 68 | Texto consolidado del BOE | Verificado |
| 5 | Edades por petición propia: Superior 64, Ejecutiva 62, Subinspección 60, Básica 58; con 25 años de servicios, cupo fijado por Interior antes del 31 de diciembre para el año siguiente | LO 9/2015, art. 69 | Texto consolidado del BOE | Verificado |
| 6 | Régimen transitorio: en activo a 31/12/2001, 60 / 56 / 55 / 55; en activo a 20/09/2011, 62 / 58 / 58 / 58 (Superior / Ejecutiva / Subinspección / Básica) | LO 9/2015, disposición transitoria tercera | Texto consolidado del BOE | Verificado |
| 7 | Retribuciones en segunda actividad: básicas completas más el 80 % de las complementarias de carácter general; 100 % si es por accidente o enfermedad en acto de servicio | LO 9/2015, art. 73 | Texto consolidado del BOE | Verificado |
| 8 | Con menos de 20 años de servicios se reducen las complementarias; el tiempo en segunda actividad cuenta para trienios y derechos pasivos | LO 9/2015, arts. 74 y 75 | Texto consolidado del BOE | Verificado |
| 9 | Inclusión obligatoria en MUFACE; pensiones por Clases Pasivas o Régimen General según sus normas | LO 9/2015, art. 77 | Texto consolidado del BOE | Verificado |
| 10 | Jubilados: conservan la categoría, el carné profesional y la placa emblema | LO 9/2015, art. 87 | Texto consolidado del BOE | Verificado |
| 11 | Ingreso desde el 1/01/2011: Régimen General a efectos de pensiones | LGSS, disposición adicional tercera | Texto consolidado del BOE | Verificado |
| 12 | Jubilación voluntaria en Clases Pasivas con 60 años y 30 de servicios; 15 años como mínimo | Ley de Clases Pasivas, arts. 28.2.b y 29 | Texto consolidado del BOE | Verificado |
| 13 | Haberes reguladores 2026 y porcentajes (81,73 % con 30 años; 100 % con 35); pensiones de la tabla y tope en la máxima de 3.359,60 € | RDL 3/2026, anexo III; Ley de Clases Pasivas, art. 31 | BOE; recalculado (06/10/2026) | Verificado |
| 14 | Sin coeficiente reductor de la edad de jubilación para la Policía Nacional en la Seguridad Social | Búsqueda en la API de legislación consolidada del BOE | BOE | Verificado (por ausencia, a 06/10/2026) |

## 21/12/2026
- Haberes reguladores 2027 de Clases Pasivas: RDL 46/2026 (BOE-A-2026-26373, BOE 16/12/2026), anexo III: A1 54.541,46; A2 42.925,50; B 37.588,23; C1 32.967,51; C2 26.082,77; E 22.237,65 €/año (+3,5 % sobre 2026: 52.697,06 × 1,035 = 54.541,46).
- Pensión máxima 2027: 3.481,00 €/mes o 48.734,00 €/año (art. 1).
- Cuentas propias (python): pensión con 35 años = haber / 14 (A2 3.066,11; B 2.684,87; C1 2.354,82; C2 1.863,06; E 1.588,40; A1 3.895,82, limitada a 3.481); con 30 años = haber × 0,8173 / 14 (A1 3.184,05; A2 2.505,93; C1 1.924,60; C2 1.522,67). Mismo método que las cifras de 2026.
