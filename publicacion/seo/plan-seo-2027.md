# Plan de SEO para 2027 (24/12/2026)

## Dónde estamos
- 133 guías. La revisión web ya pasó a 2027 los títulos de 25 guías, la portada y las cajas de datos (21/12 y 24/12; tema 2.11.63), con las cuantías del RDL 46/2026.
- Aún llevan «2026» en el título 63 guías. Algunas están bien así: las que dicen «2026-2027» (Imserso, calendario de pagos, porcentaje) y la pensión media (es un dato de la nómina de 2026 hasta que salga la de enero).
- Google: actualización principal de diciembre en marcha. Desde el 10/12 las visitas de Google suben (648 entradas en 14 días). Search Console aún sin acceso por la API (falta dar permiso a la cuenta de servicio).
- Lo técnico está limpio (comprobación del 21/12: 0 enlaces rotos).

## Regla para pasar títulos a 2027
1. Solo se pone «2027» en el título si la guía ya tiene las cifras o las reglas de 2027 (lo hace la revisión web, con fuente). Poner «2027» sin cambiar el contenido sería engañar al lector y a Google.
2. Si la guía no depende del año (no tiene cifras que cambien cada enero), se quita el año del título en vez de cambiarlo.
3. Como mucho 5 guías al día, y no antes del 2/1/2027 (la actualización de Google y los cambios del 21 y el 24/12 son recientes). Se suben solo los metadatos (`npm run subir -- --solo=/url/`, sin cambiar la fecha) y se avisa a IndexNow.

## Orden (de más a menos búsquedas en enero)
**Tanda 1 (2-3/1), cifras que cambian en enero:** autónomos, pensión bruta y neta (IRPF), subsidio de mayores de 52, jubilación activa, cuánto se cobra de baja.
**Tanda 2 (5-7/1):** auxilio por defunción, prestación temporal de viudedad, pareja de hecho, divorcio, viudedad y jubilación, incapacidad parcial, bono social eléctrico, descuentos en transporte, jubilación anticipada por discapacidad, flexible.
**Tanda 3 (8-15/1), dependencia:** las 17 comunidades, ley de dependencia, cuidados familiares, tiempos (cuando llegue el dato del Imserso de diciembre), precio de residencias y cuidadoras.
**Tanda 4 (enero-febrero), dinero y otras:** ahorro, hipoteca inversa, vender la vivienda, herencias, pensión en el extranjero, emigrantes retornados, Régimen del Mar, agrarios (antes, traer a la repo lo que hay en vivo), solicitar por internet, ayudas autonómicas y de vivienda, turismo autonómico, baja por menopausia.
**Sin año (quitarlo):** lagunas de cotización, convenio especial, cuánto tarda la jubilación, incapacidad y trabajo (comprobar cada una).

## Temporadas de 2027 que hay que preparar
- **Enero:** subida de las pensiones y primera nómina con la subida (la guía de la subida y su calculadora son las más buscadas), pago de los atrasos si el IPC definitivo cambia, nuevas mínimas y PNC.
- **Marzo-junio:** declaración de la renta de 2026 para jubilados (`/dinero/declaracion-renta-jubilados/`): título a «Renta 2026 (se presenta en 2027)» en marzo, cuando Hacienda publique el calendario.
- **Mayo-julio:** viajes del Imserso 2027-2028 (fechas y precios nuevos).
- **Junio y noviembre:** paga extra (calendario de pagos).
- **Septiembre-noviembre:** IPC adelantado y subida de 2028.

## Lo que más ayuda ahora a Google (sigue igual)
1. Enlaces y menciones: enviar los correos de `publicacion/seo/correos/` (periódicos y asociaciones). En enero, rehacer los de prensa con la nómina de diciembre o de enero.
2. Pocas piezas nuevas (2-3 a la semana como mucho) y sin cambios en bloque.
3. Dar permiso en Search Console a la cuenta de servicio para medir cada semana.

## AdSense
Se pide cuando Search Console dé 300-500 impresiones al día durante 7 días. Revisarlo el lunes 4/1 y el 11/1, con la actualización ya terminada.
