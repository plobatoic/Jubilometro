# Semana del 4 al 10 de enero de 2027 · 5 reels nuevos (s6)

Se hacen igual que los 5 de la semana del 21-12 (ver `reels/v3/CONTEXTO.md`) y **uno a uno, con aprobación del usuario**:
- **Formato:** muñecos 3D con la voz del padre.
- **Decorados, muñecos y atrezo nuevos en cada reel.** No se repite ninguno de los 21 decorados que ya hay.
- **Guion:** menos de 45 s (unas 85-95 palabras), con una cifra y algo de intriga en la primera frase. La fuente legal sale en pantalla.
- **Cierre del guion:**
  - «¿Tienes dudas con tu caso? Déjalas en los comentarios.»
  - «Calcula tu caso en jubilómetro... punto... com.»
  - «Y guárdatelo.»
- **Encuadre:** cámaras calculadas con `encuadre.py`. Nada cortado, pies visibles, nada bajo los textos y ninguna cara tapada.
- **Voz y audio:**
  - Pausas de al menos 0,4 s entre cifras seguidas.
  - Revisión con Whisper.
  - Efectos a 0,035 y música a 0,1.
  - −14 LUFS y como mucho 10 MB.

Las cifras están comprobadas en los artículos de `origin/claude/keen-mccarthy-i7kn75`.

**Reyes:** el miércoles 6 es festivo. Al hacer el prompt de la extensión se cuadra para que ese día no salga nada.

---

## Reel 1 · Tu pensión según tu sueldo (`01-pension-sueldo`) · música «a»
- **Gancho:** «Si cotizas por 2.000 euros al mes, tu pensión será de unos 1.714. Y hay una cuenta que casi nadie hace.»
- **Lo que cuenta:**
  - Con 37 años cotizados y siempre la misma base, la pensión es 6/7 de la base, pero en 14 pagas: al año cobras lo mismo que tu sueldo bruto.
  - Con una base de 1.500 €, unos 1.286 € al mes. Con una de 3.000 €, unos 2.571 €.
  - Hay un techo: en 2027 la pensión máxima es de 3.481 € al mes, aunque cotices más.
- **Fuente en pantalla:** art. 209 y 210 LGSS · Real Decreto-ley 46/2026 (artículo `cuanto-cobrare/pension-segun-sueldo`).
- **Escenarios nuevos:**
  - **Peluquería de barrio** «PELUQUERÍA PEPE»: tres clientes en los sillones. En el espejo aparecen la base y la pensión de cada uno.
  - **Pizzería**: una pizza cortada en 7 porciones, de las que Luis se lleva 6, y 14 cajas de pizza al año.
  - **Azotea** con un techo de cristal: «MÁXIMA 2027: 3.481 €».
- **Muñecos nuevos:** Pepe (peluquero con bata y tijeras), Amparo y Tomás (clientes) y Gino (pizzero).
- **Atrezo nuevo:** espejo con cifras, pizza de 7 porciones, cajas de pizza y techo de cristal.

## Reel 2 · El plan de pensiones y el 40 % (`02-plan-pensiones`) · música «b»
- **Gancho:** «Si metiste dinero en tu plan de pensiones antes de 2007, Hacienda te rebaja un 40 % de esa parte. Pero solo si lo sacas a tiempo.»
- **Lo que cuenta:**
  - La rebaja solo vale si lo cobras de una vez, el año en que te jubilas o en los dos siguientes.
  - Todo lo demás tributa como un sueldo, sumado a tu pensión. Sacarlo todo de golpe puede costarte miles de euros.
  - No hay prisa para el resto: puedes repartirlo en varios años.
- **Fuente en pantalla:** disposición transitoria 12.ª de la Ley del IRPF (artículo `dinero/rescate-plan-pensiones`).
- **Escenarios nuevos:**
  - **Presa con compuertas**: el plan es el agua. Si abres todas de golpe, el agua se desborda (Hacienda); si las abres poco a poco, no.
  - **Gestoría** con archivadores y una calculadora de rollo.
  - **Mirador** junto al embalse para el cierre.
- **Muñecos nuevos:** Fernando (jubilado de banca, con americana) y Rocío (gestora con gafas de pasta).
- **Atrezo nuevo:** compuertas que se abren, reloj de arena con «AÑO 1 · 2 · 3», sello «−40 %» y recibo de Hacienda.

## Reel 3 · Viudedad sin estar casados (`03-viudedad-pareja`) · música «c» · el más fuerte
- **Gancho:** «Vivió 30 años con su pareja sin casarse… y se quedó sin viudedad. Desde octubre, eso puede cambiar.»
- **Lo que cuenta:**
  - Si tenéis hijos en común, desde el 21 de octubre de 2026 basta con 2 años de convivencia demostrados con el padrón, sin registro.
  - Sin hijos en común, hace falta estar inscritos 2 años antes y llevar 5 años conviviendo.
  - Si tu pareja falleció antes, puedes pedirla hasta el 21 de octubre de 2027.
  - La pensión es el 52 % de la base de tu pareja.
- **Fuente en pantalla:** art. 221 LGSS · Real Decreto-ley 31/2026 (artículos `viudedad/pareja-de-hecho` y `viudedad/cuantia`).
- **Escenarios nuevos:**
  - **Verbena de pueblo** con farolillos, en recuerdo, donde se conocieron.
  - **Oficina del padrón** del ayuntamiento, con su mostrador y el certificado de empadronamiento.
  - **Terraza con macetas** y álbum de fotos.
- **Muñecos nuevos:** Julia (68 años) y su hija Sara. La pareja de Julia solo sale en fotos. Además, un funcionario del padrón.
- **Atrezo nuevo:** farolillos, certificado de empadronamiento, álbum de fotos y calendario con «21-10-2027» marcado.
- **Ojo:** tema delicado. Sin entierros ni nada triste en pantalla: el recuerdo es alegre (la verbena) y el final, con esperanza.

## Reel 4 · Prejubilación: el ERE a los 55 (`04-prejubilacion-ere`) · música «a»
- **Gancho:** «Si te despiden en un ERE con 55 años, la empresa tiene que pagarte la cotización hasta los 63. Pero solo en un tipo de despido.»
- **Lo que cuenta:**
  - Solo pasa en un despido colectivo, no en uno individual.
  - La empresa paga un convenio especial con la media de tus bases de los últimos 6 meses.
  - Si el despido es por causas económicas, solo hasta los 61. Desde ahí, lo pagas tú hasta jubilarte.
- **Fuente en pantalla:** art. 51.9 del Estatuto de los Trabajadores · disposición adicional 13.ª LGSS (artículo `jubilacion/prejubilacion`).
- **Escenarios nuevos:**
  - **Fábrica**: nave con cinta transportadora, carretilla elevadora y sirena.
  - **Sala de juntas** del comité con la carta «DESPIDO COLECTIVO».
  - **Puente de tablones** sobre un río, del 55 al 63: la empresa pone un tablón por año, y del 61 en adelante los pone Antonio.
- **Muñecos nuevos:** Antonio (operario de 56 años con casco y chaleco reflectante), Pili (compañera) y Begoña (de recursos humanos).
- **Atrezo nuevo:** casco, carta del ERE, tablones con años y carretilla.

## Reel 5 · Incapacidad total: del 55 al 75 % (`05-incapacidad-total`) · música «b»
- **Gancho:** «Si tienes la incapacidad total, a los 55 años tu pensión puede pasar del 55 al 75 %. Pero hay una condición.»
- **Lo que cuenta:**
  - La incapacidad total se da cuando no puedes hacer tu trabajo de siempre, pero sí otro.
  - Desde los 55 años, si no trabajas, sube al 75 %: es la «total cualificada».
  - Si vuelves a trabajar, cobras el sueldo y la pensión a la vez, pero el 20 % extra se suspende mientras trabajes.
- **Fuente en pantalla:** art. 196 y 198 LGSS (artículo `incapacidad/incapacidad-total`).
- **Escenarios nuevos:**
  - **Obra** con andamio, grúa y hormigonera.
  - **Consulta del tribunal médico**, con camilla y negatoscopio.
  - **Río con embarcadero** para el cierre: Rafa pescando.
- **Muñecos nuevos:** Rafa (albañil de 57 años) y la doctora Inés.
- **Atrezo nuevo:** montacargas de obra que sube del 55 % al 75 %, casco, radiografía y caña de pescar.
