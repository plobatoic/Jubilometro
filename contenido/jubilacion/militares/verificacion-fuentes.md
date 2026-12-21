# Verificación de datos · Jubilación de los militares

| # | Dato | Fuente | Comprobación | Estado |
|---|---|---|---|---|
| 1 | Reserva por tiempo en el empleo: generales (4 / 7 / 10 años); coroneles y suboficiales mayores con 6 años en el empleo, no antes de los 58; oficiales y suboficiales a los 61 en todo caso; tropa y marinería (militares de carrera) a los 58 | Ley 39/2007, art. 113.1 y 113.4 | Texto consolidado del BOE (API, 06/10/2026) | Verificado |
| 2 | Reserva voluntaria con 25 años de servicios, en los cupos del ministro de Defensa; sin 20 años de servicios, retiro directo | Ley 39/2007, art. 113.3 y 113.6 | Texto consolidado del BOE | Verificado |
| 3 | En la reserva no hay ascensos; destinos propios de la reserva; retribuciones de activo sin destino hasta los 63, después básicas y complemento de disponibilidad; el tiempo cuenta para trienios y derechos pasivos | Ley 39/2007, art. 113.7, 113.8, 113.10 y 113.11 | Texto consolidado del BOE | Verificado |
| 4 | Retiro a los 65, voluntario en las condiciones de la jubilación voluntaria de Clases Pasivas, por incapacidad permanente; militar retirado con derechos asistenciales del régimen de las Fuerzas Armadas (ISFAS) | Ley 39/2007, arts. 114 y 115 | Texto consolidado del BOE | Verificado |
| 5 | Equivalencias para derechos pasivos: general de ejército a teniente A1; alférez y suboficial mayor a sargento A2; cabo mayor a soldado permanente C1; cabo primero a soldado temporal C2 | Ley 39/2007, disposición final tercera (art. 152.2 de la Ley 17/1999) | Texto consolidado del BOE | Verificado |
| 6 | Tropa: compromiso inicial de 2 o 3 años renovable hasta 6; larga duración con más de 5 años y nacionalidad española, hasta los 45; permanente con 14 años de servicio y título de técnico | Ley 8/2006, arts. 6 a 10 y 12 | Texto consolidado del BOE (API, 06/10/2026) | Verificado |
| 7 | Reservista de especial disponibilidad con 18 años de servicios a los 45, hasta los 65; no es militar; asignación de 7.200 €/año en 12 mensualidades, actualizable en los presupuestos e incompatible con retribuciones públicas; conserva derechos pasivos | Ley 8/2006, arts. 17 y 19 | Texto consolidado del BOE | Verificado. La cuantía actualizada no se ha comprobado: el artículo dice «7.200 euros al año según la ley» |
| 8 | Prima por servicios prestados si a los 45 no se pasa a reservista de especial disponibilidad | Ley 8/2006, art. 10.5 | Texto consolidado del BOE | Verificado |
| 9 | Ingreso desde el 1/01/2011: Régimen General a efectos de pensiones | LGSS, disposición adicional tercera | Texto consolidado del BOE | Verificado |
| 10 | Haberes reguladores 2026: A1 52.697,06; A2 41.473,91; C1 31.852,67; C2 25.200,74 € | Real Decreto-ley 3/2026, anexo III | BOE | Verificado |
| 11 | Porcentajes 81,73 % (30 años) y 100 % (35); pensiones de la tabla (haber × porcentaje / 14) y tope de 3.359,60 €; 15 años mínimos; voluntaria con 60 años y 30 de servicios | Ley de Clases Pasivas, arts. 28, 29 y 31 | Texto consolidado del BOE; recalculado (06/10/2026) | Verificado |
| 12 | Sin coeficiente reductor de la edad de jubilación para militares en la Seguridad Social | Búsqueda en la API de legislación consolidada del BOE | BOE | Verificado (por ausencia, a 06/10/2026) |

**Pendiente para el revisor:** comprobar en la Ley de Presupuestos vigente la cuantía actualizada de la asignación por disponibilidad de los reservistas de especial disponibilidad.

## 21/12/2026
- Haberes reguladores 2027 de Clases Pasivas: RDL 46/2026 (BOE-A-2026-26373, BOE 16/12/2026), anexo III: A1 54.541,46; A2 42.925,50; B 37.588,23; C1 32.967,51; C2 26.082,77; E 22.237,65 €/año (+3,5 % sobre 2026: 52.697,06 × 1,035 = 54.541,46).
- Pensión máxima 2027: 3.481,00 €/mes o 48.734,00 €/año (art. 1).
- Cuentas propias (python): pensión con 35 años = haber / 14 (A2 3.066,11; B 2.684,87; C1 2.354,82; C2 1.863,06; E 1.588,40; A1 3.895,82, limitada a 3.481); con 30 años = haber × 0,8173 / 14 (A1 3.184,05; A2 2.505,93; C1 1.924,60; C2 1.522,67). Mismo método que las cifras de 2026.
