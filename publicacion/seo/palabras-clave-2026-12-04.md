# Investigación de palabras clave (4/12/2026)

Conversación de posicionamiento. Datos: autocompletado de Google España (1.313 consultas semilla: la palabra clave de cada guía con «2027», «requisitos», «cuánto», «cómo», «cuándo», «qué es», y 15 temas generales con la a-z) y las 1.000 consultas de Search Console de los últimos 3 meses. Resultado: **5.054 búsquedas reales distintas**; 4.233 asignadas a una guía, 821 sin guía clara (casi todas ruido: otros países, nombres de pensiones de alojamiento, programas de televisión). Mapa completo en `palabras-clave-2026-12-04.csv` (búsqueda, peso en el autocompletado y guía asignada).

## Qué se ha cambiado

- **Títulos SEO nuevos** con la forma en que se busca, en 9 guías con impresiones (posición 6-30):
  - Calendario de pago → «Paga extra y calendario de pago de pensiones 2026-2027» (y descripción con la paga de Navidad): el grupo «paga extra pensionistas» (69 búsquedas) no tenía guía con ese título, y es temporada.
  - Bomberos → «¿A qué edad se jubila un bombero? A los 59 o 60, sin recorte» (consultas «a qué edad se jubila un bombero», posición 6-9).
  - Militares → «¿A qué edad se jubila un militar? Reserva, retiro y pensión».
  - Docentes → «¿Cuánto cobra un maestro jubilado? Edad y pensión docente» (y descripción con los 2.962 € de su ejemplo).
  - Guardia Civil → «Jubilación Guardia Civil: edad, reserva y cuánto se cobra».
  - Policía Nacional → «Jubilación Policía Nacional: edad, segunda actividad y pensión».
  - Centro de día → «Centro de día para mayores: precio, requisitos y cómo pedirlo» (posición 20-27 con «precio centro de día»).
  - Subida 2027 → «Subida de las pensiones 2027: 3,5 % (mínimas, hasta 14,2 %)».
  - Edad de jubilación → «Tabla de jubilación 2027: edad por año de nacimiento» («tabla de jubilación», 43 + 25 impresiones).
- **Palabras clave secundarias** en las 131 guías: hasta 10-16 búsquedas reales de España cada una (filtradas las de otros países y años pasados). Solo van a Rank Math; no cambian el texto.
- Subido con `npm run subir`: 129 guías «sin cambios» (solo metadatos de Rank Math, **sin tocar la fecha de modificación**) y 2 actualizadas (calendario y docentes, por la descripción nueva). Caché vaciada, `comprobar-web` «Todo correcto» e IndexNow de las 163 páginas (200).

## Huecos y propuestas (para el titular)

1. **«¿Cuánto cobra un jubilado en España?»** (108 búsquedas: al mes, autónomo, régimen agrario, 2026). No hay guía. Propuesta: una guía con la pensión media por régimen y provincia (datos propios de /datos/) y por tipo de pensión. Es la pieza nueva con más demanda.
2. **Agrarios: cuánto cobra un jubilado del campo** (39 impresiones en posición 7): la guía no da ninguna cuantía. Añadir un ejemplo con números.
3. **Subida de las no contributivas 2027**: añadirlo como pregunta frecuente en la guía de la subida o en la de la PNC cuando haya cuantía oficial.
4. **Cambiar la cuenta bancaria de la pensión** y **fe de vida**: preguntas cortas para la guía de trámites online o la de pensión en el extranjero.

Ritmo acordado: 2-3 piezas nuevas a la semana como mucho entre todas las conversaciones.
