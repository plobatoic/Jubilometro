# Calendario de cambios de enero de 2027 (revisión web, 24/12/2026)

Sigue `publicacion/seo/plan-seo-2027.md` y «Ritmo de cambios» de `CONTEXTO-WEB.md`.
- Como mucho 5 guías al día. Dentro de cada tanda, primero las más visitadas (visitas de los 30 días hasta el 24/12).
- «2027» en el título solo si la guía ya tiene las cifras de 2027 con fuente. Si la guía no depende del año, se quita el año. Si le faltan las cifras, se deja y se apunta aquí.
- Solo cambia la fecha visible si cambia una cifra, una norma o un plazo. Si solo cambian el título o la descripción, se suben los metadatos sin tocar la fecha.
- Se avisa a IndexNow. Al acabar cada grupo, se marca [x] aquí, se apunta en COORDINACION.md y se hace commit y push.
- Si un día no se hace (fallo, sesión parada…), el grupo pasa al siguiente día libre; nunca se juntan dos grupos el mismo día. Si al acabar enero queda algún grupo, lo hace la revisión de cada 3 días, uno cada vez.
- Si la revisión de cada 3 días cae el mismo día que un grupo (7, 13, 22 y 25/1), entre las dos no pasan de 5 guías.
- Cada tarea hace solo los grupos de su apartado. Las de las tandas 1 a 4 no hacen los de «Cifras de 2026 que aún salen como actuales», y al revés.
- El cupo de 5 es para toda la web: si otra conversación (posicionamiento, auditoría) ya subió guías ese día, se restan. Se mira en git log y en COORDINACION.md.

## Tanda 1: cifras que cambian en enero
- [x] 2/1: autonomos, activa y cuanto-se-cobra-de-baja con título de 2027, solo metadatos y sin cambio de fecha. subsidio-mayores-52 y pension-bruta-y-neta esperan cifras (ver «Pendientes de cifras»).

## Tanda 2
- [ ] 5/1: viudedad-y-jubilacion, descuentos-transporte, incapacidad-parcial, bono-social-electrico, divorcio-separacion
- [ ] 7/1: anticipada-discapacidad, flexible, auxilio-por-defuncion, pareja-de-hecho, prestacion-temporal.

## Sin año (quitar el año del título si no depende de él)
- [ ] 8/1: cuanto-tarda-jubilacion, lagunas-de-cotizacion, convenio-especial, incapacidad-y-trabajo

## Tanda 4: dinero y otras
Va antes que la 3 porque el dato de diciembre del Imserso no sale hasta hacia el 20/1.
- [ ] 12/1: agrarios (antes, traer al repositorio lo que hay en vivo), emigrantes-retornados, solicitar-jubilacion-internet, pension-extranjero, ahorro-jubilacion
- [ ] 13/1: regimen-del-mar, baja-menopausia, ayudas-autonomicas, hipoteca-inversa, vender-vivienda-65
- [ ] 14/1: turismo-autonomico, ayudas-vivienda, herencias-donaciones

## Tanda 3: dependencia, con el dato del Imserso a 31/12/2026
Solo cuando el Imserso lo haya publicado; si no ha salido, no se hace nada y se deja para el día siguiente. Las comunidades y servicios llevan el dato nuevo; ley-dependencia, prestacion-cuidados-familiares, precio-residencias y cuidadora-interna-externa solo cambian el título (si tienen cifras de 2027). Después, el dato del Imserso se actualiza cada 3 meses, salvo que la espera cambie más de un mes.
- [ ] 20/1: ley-dependencia, prestacion-cuidados-familiares, precio-residencias, comunitat-valenciana, teleasistencia
- [ ] 21/1: cataluna, pais-vasco, tiempos-dependencia, galicia, ayuda-a-domicilio
- [ ] 22/1: aragon, asturias, canarias, cantabria, cuidadora-interna-externa
- [ ] 25/1: andalucia, castilla-la-mancha, convenio-cuidador, extremadura, madrid
- [ ] 26/1: baleares, castilla-y-leon, centro-de-dia, la-rioja, murcia
- [ ] 27/1: navarra

## Cifras de 2026 que aún salen como actuales (aprobado por Pau el 2/1/2027)
Detalle en `publicacion/revision/2027-01-02-repaso-informacion.md`. Son días sin ninguna otra tarea que toque la web: ni grupo del calendario, ni revisión de cada 3 días, ni auditoría de SEO, ni la tarea de AdSense de los lunes.
Cómo se hace cada guía:
- Las cifras de 2027 pasan a ser las actuales en el resumen del principio, los ejemplos, las tablas y las preguntas frecuentes. La de 2026 se deja solo como «en 2026 era…» donde ayude.
- Hay que buscar las cifras viejas (3.359,60; 9.442; 11.013; 628,80; 709,40; 9.931,60; 19.373,60; 13.106,80…) y las frases tipo «en 2026 es».
- Las cifras de 2027 salen del Real Decreto-ley 46/2026 (BOE-A-2026-26373) u otra fuente oficial, y se apuntan en verificacion-fuentes.md. Una suma de dos cifras oficiales se explica con las dos.
- Las bases de cotización de 2026 (1.424,40 y 5.101,20) siguen valiendo hasta la orden de cotización de 2027: se deja dicho así, sin inventar las de 2027.
- Es un cambio para el lector: cambia la fecha visible y se añade una línea al historial. El título no se toca, salvo que le falte el año 2027 y ya tenga las cifras.
- Si una guía no necesita nada, se deja sin subir y se dice en el informe.
- [ ] 3/1: jubilacion/edad-de-jubilacion (ejemplos y preguntas frecuentes), cuanto-cobrare/calendario-pago-pensiones, cuanto-cobrare/pension-minima, cuanto-cobrare/como-se-calcula-la-pension, ayudas/ingreso-minimo-vital-mayores
- [ ] 6/1: cuanto-cobrare/pension-segun-sueldo, cuanto-cobrare/complemento-a-minimos, jubilacion/trabajado-en-otro-pais, cuanto-cobrare/revalorizacion-pensiones, ayudas/pension-no-contributiva
- [ ] 9/1: imserso/viajes-imserso, jubilacion/demorada, jubilacion/docentes, jubilacion/15-anos-cotizados, jubilacion/pension-sovi
- [ ] 15/1: cuanto-cobrare/pension-maxima, viudedad/cuantia, incapacidad/incapacidad-y-jubilacion, cuanto-cobrare/mei-cuota-solidaridad (solidaridad de 2027: 1,38 %, 1,50 % y 1,75 %, disposición transitoria 42.ª de la LGSS; MEI del 1 %), jubilacion/militares
- [ ] 17/1: cuanto-cobrare/informe-vida-laboral, jubilacion/guardia-civil, incapacidad/grados-incapacidad, cuanto-cobrare/complemento-brecha-genero, jubilacion/funcionarios
- [ ] 23/1: jubilacion/empleadas-de-hogar, jubilacion/policia-nacional, viudedad/compatibilidad-trabajo, imserso/termalismo, incapacidad/incapacidad-total
- [ ] 24/1: viudedad/requisitos, incapacidad/incapacidad-absoluta, ayudas/pnc-invalidez, viudedad/pension-orfandad, incapacidad/gran-incapacidad
- [ ] 29/1: calculadora de la edad de jubilación (preguntas frecuentes escritas desde 2026)
- Se arreglan el mismo día de su grupo, con el contenido además del título: viudedad-y-jubilacion e incapacidad-parcial (5/1), lagunas-de-cotizacion y convenio-especial (8/1), agrarios (12/1), prestacion-cuidados-familiares (20/1) y convenio-cuidador (25/1).

## Pendientes de cifras (se hacen cuando salgan, en un día libre, contando en el cupo de 5)
- subsidio-mayores-52: la cuantía (80 % del IPREM) y la base por la que cotiza (125 % de la base mínima). Espera al IPREM de 2027 y a la orden de cotización de 2027.
- pension-bruta-y-neta: la tabla de retenciones de IRPF de 2027 (Agencia Tributaria o BOE). Si se confirma que no cambia, basta con citar esa fuente y poner el título en 2027.

## Cifras del BOE (cuando salgan)
Bases y tope de cotización de 2027 (las reglas ya están en el artículo 3 del Real Decreto-ley 46/2026: las bases mínimas suben como el salario mínimo; para los autónomos, las tablas de 2025, la tarifa plana de 80 euros y el reintegro por pluriactividad por encima de 18.138,72 euros; los importes en euros llegan con la orden de cotización), IPREM, mínimo y límites de la no contributiva, retenciones de IRPF, cuotas de empleadas de hogar y Abono Único. Las mete la revisión de cada 3 días. Si tocan más de 5 guías, se reparten de 5 en 5, empezando por las más visitadas.
