# Contexto para empezar cada día (reels v3)

Léelo al empezar. Actualízalo al terminar cada sesión (sección «Estado»).

## Reglas fijas
- Rama de trabajo: `claude/serene-volta-d76awa`. Commit y push tras cada cambio.
- **No subir ni programar nada.** Yo hago los vídeos y el prompt; el usuario los programa con su extensión del navegador.
- Voz: solo la del padre del usuario (con permiso), con `reels/munecos/voz/locutar_qwen.py <carpeta> [ids]`. La referencia `voz-padre.wav` **nunca se sube a git**. Si falta, se saca de los 12,6 primeros segundos de su reel.
- Cada reel pesa **≤ 10 MB**. El audio no lleva errores ni efectos fuertes: −14/−15 LUFS, pico ≈ −1,5 dB.
- Dos formatos que se alternan:
  - **tarjetas**: infografía azul marino de cristal;
  - **3D**: abuelos `luis` y `rosa`.
- Cada reel es informativo, de menos de 45 s, con una cifra en la primera frase, la fuente legal en pantalla y «Guárdatelo» al final.
- **Cada reel distinto al anterior (regla del usuario, 19-12-2026):** mismo formato (muñecos 3D + textos encima + voz del padre), pero **sitios, muñecos y atrezo nuevos según lo que cuente el guion**. Lo único que no cambia es la voz. No repetir salón/oficina ni el cierre con Rosa de siempre; si el guion lo pide, añadir al motor decorados, personajes o atrezo nuevos (ver «Motor 3D: lo que hay» más abajo).
- Las cifras se comprueban en los artículos de la rama `origin/claude/keen-mccarthy-i7kn75` (`contenido/jubilacion/<slug>/articulo.md`).
- Los avisos al usuario se dan en español, cortos y de vez en cuando.

## Listón de calidad (obligatorio en TODOS los reels)
- **Gancho** en la primera frase: cifra o situación concreta + una frase de intriga (p. ej. «Y hay un requisito que pilla a mucha gente»).
- **Tema interesante** para mayores de 55: dinero, edad, años cotizados, despido, pagas. Nada de trámites menores ni elecciones.
- **Duración: menos de 45 s** (unas 100 palabras; pedido del usuario el 9-12-2026). Antes del cierre, la línea «¿Tienes dudas con tu caso? Déjalas en los comentarios.» y al final «Guárdatelo».
- **Edición igual que los originales** (rama eager-dijkstra):
  - azules: `estilo: "dinamico"`, `velo: "suave"`, música de orshot con `musicaBucle` y `volumenMusica: 0.1`, `transicion` en cada escena (latigo/zoom/giro/sube), titulares con `relieve`, cifras con `golpe3d` o `cuenta`, filas con `giro3d`/`sube`;
  - muñecos: solo poses que existen (reposo, saluda, senala, senalaArriba, pulgar, celebra, piensa, encoge, movil, movilEnsena, carpeta, brazosArriba). «sorpresa» es una cara, no una pose.
- **Voz**: revisar el «peor párrafo» de Whisper (≥ 0,9). Si una frase suena mal o Whisper la entiende mal, reescribirla y volver a locutar. Las frases de `data-en` deben estar en el guion para que todo cuadre con la voz.
- **Revisión final**: hoja de contacto (ningún elemento cortado, nada tapado, muñecos enteros) y ebur128 (−14/−15 LUFS, sin picos).

## Cómo se hace un reel
1. Crea `reels/v3/<sN>/<NN-tema>/reel.mjs` con `guion` y `escenas`. Copia de uno parecido; las piezas comunes están en `reels/v3/comun.mjs`. Las frases de `data-en` tienen que estar escritas tal cual en el guion.
2. Prepara la voz: `node reels/v3/preparar-voz.mjs` genera `guiones.json`. Después ejecuta `python3 reels/munecos/voz/locutar_qwen.py <carpeta>` y copia el mp3 a `voz-original.mp3`.
3. Renderiza: `NODE_PATH=$(npm root -g) node herramientas/reels/render.mjs <carpeta>`, que genera `reel.mp4`.
4. **Haz una sola locución o render a la vez**: si van en paralelo, se queda sin memoria. Ejecútalo en segundo plano y vigílalo con Monitor.
5. Revisa el resultado:
   - hoja de contacto con `ffmpeg ... fps=1/2,tile=6x4`. Una cifra a medias suele ser la animación de cuenta, no un fallo;
   - volumen con `ebur128`.
6. Comprime a 9,2 MB a dos pasadas con libx264 y `vb = 9.2*8000/dur - 128` kbps, AAC 128k y `+faststart`. Guárdalo en `reels/v3/subir/<fecha>.mp4`.
7. Envía los mp4 con SendUserFile y escribe o actualiza el prompt de la extensión en `reels/v3/PROMPT-EXTENSION*.md`.

## Estado (actualizar al final de cada sesión)

**10-12-2026 (noche):** encargo de tener hechos TODOS los reels de diciembre y enero (uno por día). No se suben: al acabar cada mes se mandan al usuario todos juntos, clasificados en `subir/AAAA-MM/AAAA-MM-DD.mp4`.
- Calidad: la del reel del día 10 (3D nativo a 30 fps, 5 tomas de voz). Muñecos con algo más de movimiento (personajes.js). Cifras largas con clase m/s automática.
- Hechos: 10 al 15-12 (en `subir/2026-12/`). Del 16 al 31-12 y del 1 al 31-01 en cola.
- Reels nuevos: `s3/` (24-31 dic) y `s4/` (1-31 ene), escritos con `fabrica.mjs` (ficha corta → reel con el mismo estilo).
- Colas automáticas: `cola.txt` (carpeta + fecha), `cola-voces.sh` (voz de una en una) y `cola-montaje.sh M1` / `M2` (monta, comprime a subir/AAAA-MM y hace commit). Si el contenedor se reinicia o caducan (2 h), relanzarlas; quitar `.lock`/`.comp` huérfanos y `.hecho` de reels sin reel.mp4 válido.
- Al final: mandar todos los de diciembre juntos y luego todos los de enero; hacer el prompt de publicación.

**10-12-2026 09:20 UTC:** diciembre completo (9–31) en reels/v3/subir/2026-12/ y entregado. Enero (s4) cancelado por el usuario: guiones escritos pero sin voz ni montaje. Cola parada. Ojo: el contenedor se reinicia si no hay tarea en segundo plano; usar run_in_background con timeout 7200000 y relevo.

**10-12-2026 (tarde):** cola depurada: `cola.txt` vacía, sin `.lock`/`.comp`/`.hecho`, ningún bucle en marcha. El usuario ya tiene todos los reels; no hay nada pendiente. El guion de `s3/24-compensa-antes` tiene la tabla corregida («Compensa» / «También compensa»), pero el mp4 de `subir/2026-12/2026-12-24.mp4` sigue siendo el antiguo (el render dio TimeoutError). Solo hacer reels nuevos si el usuario los pide.

**18-12-2026:** Facebook: los reels del 16, 17 y 18 se quedaron en 300-700 visualizaciones (no entraron en recomendaciones; página sin avisos ni restricciones). Instagram y TikTok van bien. Cambios solo en FB para el 19-22 dic: hora 10:00 → 19:45, textos con la cifra delante, 2 hashtags y una pregunta. Revisar el miércoles 23: visualizaciones, % de recomendaciones y retención media (antes 8-18 s). Lecciones: en FB funcionan los años cotizados y los casos con euros; la paga extra no funciona. Comentarios: Rosa parece mayor de 56 años → rejuvenecerla en los reels nuevos.

### Estado 18-12-2026 (noche) · nuevo formato «dibujos retro»
- Se alternan los reels de muñecos 3D con el formato **dibujos retro** «Érase una vez… tu pensión» (prototipo del usuario: tele TELE-JUBILO, pizarra, cartel con rayos, abuelo de chaleco azul). Motor: `herramientas/reels/retro/retro.html` (se activa con `plantilla: "retro"` en reel.mjs); fuentes OFL en `retro/fuentes/`.
- En estos reels usar `alineacion: "whisper"` (render.mjs + `alinear_whisper.py`): el reparto por tramos se desfasaba hasta 2,5 s.
- Hecho: `s5/06-mili-dibujos` (capítulo 2, la mili) → `subir/descartados/2026-12-25-mili-dibujos.mp4` (44,2 s, 9,19 MB, −14 LUFS). Sustituye al reel de muñecos de la mili (02-la-mili, sin renderizar). 
- El cierre de todos los guiones va en dos párrafos: «Calcula tu caso en jubilómetro punto com.» / «Y guárdatelo.» (sin la «y» arrastrada).

### Estado 18-12-2026 (madrugada) · reel 06 más inmersivo
- El usuario pidió un principio mejor y un reel «muy inmersivo, no tan lejano». Se rehízo `s5/06-mili-dibujos` con **cámara**:
  `<div class="camara" data-fx data-fy data-z data-deriva>` con claves `<i class="cam" data-en|data-t data-fx data-fy data-z data-dur>`
  (el punto (fx,fy) del contenido queda en (540,820) de pantalla con zoom z). Lo de fuera de `.camara` queda fijo (textos, primer término).
- Arranque: primer plano del abuelo + gancho fijo arriba → zoom a sus gafas → **flash** a un recuerdo en sepia (`clase: "… recuerdo"` + `.velo-recuerdo`) → vuelta al color con confeti.
- Arreglos del motor retro: `.camara > *` ahora es absoluto (antes las tarjetas/rótulos se iban arriba) y el suelo de los fondos (`::before/::after`) queda detrás de los personajes.
- `render.mjs --previa` acepta `PREVIA_PASO=0.5` para sacar un fotograma cada medio segundo (revisar movimientos de cámara).
- 19-12-2026: al usuario NO le gustó la versión con la tele + decorados nítidos («caca»). Se volvió a la versión inmersiva (e274f5c) y se mejoró:
  - **Paleta de jubilometro.com** en el motor retro (marino #14213d, azul #1f5fa8, verde #1d6b45, ámbar #ffc94a; fondos claros azulados). Los colores viejos fijos de los SVG se remapean por CSS.
  - **Escenario de fondo en todas las escenas**, pero como capa `<div class="lejos">` (desenfocada, con paralaje respecto a la cámara), hecha con `herramientas/reels/retro/decorados.mjs`. Así hay contexto sin recargar. Fondos nuevos: `fondo-oficina`, `fondo-fiesta`, `fondo-dormitorio`.
  - Al principio no solo el abuelo: su salón detrás (desenfocado) y su foto de la mili y un reloj a su lado.
  - **Efectos de sonido más bajos**: `volumenEfectos: 0.035` (antes 0.1, el usuario dijo que estaban muy fuertes).
  - **«jubilómetro punto com»**: la voz lo decía atropellado. Texto que funciona: `jubilómetro... punto... com.` (con puntos suspensivos); se elige la toma en la que Whisper oye «punto» suelto y se acortan las pausas a ~0,2 s. Script: scratchpad `cierre06.py` + `claridad.py`.
- 19-12-2026 (final): tampoco convenció el escenario desenfocado. **Versión definitiva = la inmersiva (e274f5c) con los colores de la web, SIN escenario de fondo**, efectos a 0.035 y la voz con «punto com» claro. Para los próximos reels retro: sencillos, cámara cerca, paleta web; no recargar el fondo (la capa `.lejos` y `decorados.mjs` quedan disponibles, pero no usarlos salvo que el usuario lo pida).

### Estado 19-12-2026 · vuelta al formato de siempre (muñecos 3D)
- El usuario dio por bueno el reel retro 06, pero **no le gusta el formato dibujos retro**: quiere el de siempre, **muñecos 3D con el mismo abuelo (Luis)**. No hacer más reels retro salvo que lo pida (el motor queda en el repo).
- La mili se hace con `s5/02-la-mili` (3D) → `subir/2026-12-nuevos/2026-12-22-martes-la-mili.mp4`; sustituye al 06-mili-dibujos. Primera versión (salón/oficina) gustó pero «se parece a los de antes»: rehecha con la misma voz en cuartel (Luis con gorro de recluta y el sargento), plató con el muro de 35 años y el ladrillo de la mili, parque con arco de meta, señal de aviso y Paco en el banco. Al usuario le gustó mucho; pidió mejor encuadre → cámaras recalculadas con `encuadre.py`. **APROBADO por el usuario el 19-12-2026** (versión ef68f8c).
- Regla para los próximos: si el titular del gancho ocupa 3 líneas, revisar en la previa que la cifra no pise la cara (subir `mira` de la cámara o acortar el titular).
- Siguen pendientes en 3D: 03-plus-hijos, 04-vender-casa, 05-subida-enero (uno a uno, con aprobación). Reel 01-treinta-anos: el usuario quiere algún cambio «de la voz», sin concretar.
- **19-12-2026 (tarde) · 03-plus-hijos APROBADO por el usuario** (versión 2992a50) → `subir/2026-12-nuevos/2026-12-23-miercoles-plus-hijos.mp4` (41,8 s, 9,3 MB, −14,3 LUFS, pico −1,0). Todo nuevo respecto a la mili: familia en la playa (Carmen, Manolo y 4 niños con monedas de 38,20 €), hucha de cerdito en una cámara acorazada, estación con tren y panel de salidas, ventanilla de la Seguridad Social con Elena, cierre al atardecer. Música «b». Guion recortado para bajar de 45 s (fuera el ejemplo de 2 hijos y «Si te corresponde»; el nombre del complemento queda en pantalla). Whisper small oye «viudad», medium oye «viudedad»: la voz está bien.
- **19-12-2026 (noche) · 04-vender-casa APROBADO por el usuario** (versión 2cb7868) → `subir/2026-12-nuevos/2026-12-24-jueves-vender-casa.mp4` (37,7 s, 9,2 MB, −14,3 LUFS, pico −1,4). Todo nuevo respecto a la mili y el plus por hijos:
  - Gancho en la calle con el cartel «SE VENDE» que pasa a «VENDIDO» y las llaves en la mano.
  - Notaría con Pilar: «habría pagado 40.280 €» con un saco de dinero, y el DNI de 67 años.
  - Piso vacío de mudanza con los tres calendarios que se marcan.
  - Pueblo con la «2ª vivienda» prohibida y el ayuntamiento con el recibo de la plusvalía.
  - Pregunta sentado en una caja de mudanza; cierre al atardecer con Javi y Marta, la pareja joven que compra.
  - Música «a». Guion recortado a 95 palabras para bajar de 45 s.
- **20-12-2026 · 05-subida-enero APROBADO por el usuario** (versión 5fd7b44) → `subir/2026-12-nuevos/2026-12-25-viernes-subida-enero.mp4` (39,6 s, 9,3 MB, −14,3 LUFS, pico −1,4). Todo nuevo:
  - Gancho en la plaza en Nochevieja: Luis y Encarna (su mujer) brindan con cava bajo el reloj y los fuegos artificiales.
  - Calle nevada: Luis lee «LAS PENSIONES SUBEN UN 3,5 %» en el quiosco de Ramón.
  - Mercado: Lola, la frutera, con la pizarra de precios clavada en la fruta (+35 € / +70 €) y el carro de cuadros de Luis.
  - Feria con noria: Luis da con el mazo y el disco del medidor sube a +8,8 % (mínima sin cónyuge); luego Encarna toca la campana: «¡DING!» y confeti con 1.434,90 €.
  - Cajero del banco nevado que da la pensión de enero, pregunta en la churrería con chocolate y cierre en la plaza brindando.
  - Música «c». Guion de 83 palabras (cifra en la primera frase, «cónyuge a cargo» como en la ley).
  - Voz: se alargó 0,3 s la pausa de «Con dos mil, setenta» (con música Whisper oía «2070»). Mirar siempre las pausas entre cifras seguidas.
- Siguiente: esperar a que el usuario pida el próximo reel. Queda el cambio «de la voz» del 01-treinta-anos, sin concretar.

### Motor 3D: lo que hay (19-12-2026)
- **Decorados** (`animacion.set`): `salon`, `oficina`, `cuartel` (patio con muro, puerta «CUARTEL», garita, banderín que ondea, barracón), `plato` (plató de tele marino con foco y luces; `tono: [fondo, suelo, aro]` para recolorearlo), `parque` (césped, camino, banco, árboles, farola, ciudad al fondo). Todos en `herramientas/reels/3d/escenarios.js`.
- **Muñecos** (`actores`): `luis`, `rosa`, `sargento` (uniforme y gorra de plato), `paco` (abuelo con boina, compañero de Luis). Se añaden en `REPARTO` de `personajes.js` (opciones `peinado`, `gafas: null`, `bigote`, `gorro`). Cualquier actor admite `gorro: "cuartelera" | "plato" | "boina" | null`.
- **Poses nuevas**: firmes, saludoMilitar, sentado, sentadoSenala, sentadoFoto, caja. **Caras nuevas**: seria, grita.
- **Atrezo nuevo** (`atrezo[].tipo`): `muro` (un ladrillo por año: `total`, `llenos`, `llenar: {en}`, `durLlenar`, `lleno`, `mili: {en}` = cae el ladrillo verde), `meta` (arco con pancarta `texto`), `confeti` (`en`), `aviso` (señal «!», `en`), `foto` (foto antigua en la mano de `quien`, `texto`), `caja` (caja de despido en las manos de `quien`). `escala` vale para cualquiera.
- **Añadido el 19-12-2026 para el plus por hijos:**
  - Decorados `playa` (arena, mar con olas, sombrilla, toallas, castillo de arena, casetas de rayas, palmera; `tono: ["atardecer"]` para el cierre), `cajaFuerte` (cámara acorazada: mármol a cuadros, puerta redonda con volante que gira, lingotes), `estacion` (andén, vías, marquesina verde, reloj, edificio de ladrillo) y `ventanilla` (Seguridad Social: mostrador con mampara, letrero «SEGURIDAD SOCIAL», sillas de espera).
  - Muñecos `carmen` (abuela de pelo blanco, blusa turquesa), `manolo` (canoso, jersey teja), `elena` (funcionaria) y los niños `lucas`, `lucia`, `mateo`, `sofia` (`nino: true` en REPARTO = más pequeños y sin arrugas). Sombreros nuevos: `gorro: "pamela" | "paja"`.
  - Atrezo `hucha` (cerdito gigante; `lluvias: [{en, n, cada, grande}]` = monedas que caen por la ranura), `moneda` (moneda con `texto` sobre la cabeza de `quien`, o en `pos`; `hasta: {en}` la quita), `tren` (entra en la estación al empezar la escena), `panel` (salidas con letras que giran: `titulo`, `cuando: {en}`, `filas: [{texto, en}]`, `alto`), `maleta` (mano izquierda de `quien`), `solicitud` (papel en la mano de `quien`), `turno` (pantalla de turnos `de`→`a`), `silla` (silla de playa para `sentado`). Cualquier atrezo admite `retraso` (segundos después de su `en`).
- **Añadido el 19-12-2026 para vender casa:**
  - Decorados `calle` (acera de baldosas de botones, edificio crema de tres plantas con portal nº 12, balcones de forja con geranios, ventana baja con reja, farola, árbol, panadería al lado; `tono: ["atardecer"]`), `notaria` (pared verde con zócalo, librería de tomos de leyes, mesa con tapete, lámpara de banquero, escritura, placa «NOTARÍA», sillón de cuero, reloj de pie), `pueblo` (plaza empedrada, casas encaladas con teja y macetas azules, ayuntamiento con soportales y espadaña con reloj, campanario con cigüeña, fuente) y `piso` (piso vacío de mudanza: parqué de damero, pared verde muy claro con marcas de cuadros, balconera con vistas, pilas de cajas «LIBROS/COCINA/FRÁGIL», cuadro apoyado).
  - Muñecos `javi` y `marta` (pareja joven que compra: `joven: true` = sin arrugas ni párpado caído), `pilar` (notaria con media melena y gafas granate). Peinados de mujer nuevos: `peinado: "coleta" | "melena"` (sin la permanente de Rosa/Carmen).
  - Atrezo `cartelVenta` («SE VENDE» colgado; `cambia: {en}` le pega la banda «VENDIDO»; `vendido: true` ya vendido), `llaves` (llavero en la mano derecha de `quien`; `hasta: {en}`), `saco` (saco de dinero con «€» que sale con bote en `en`), `dni` (DNI grande con «67 años» en la mano de `quien`), `anios` (tres calendarios «AÑO 1-2-3» que se marcan con ✓ en `en`), `prohibido` (señal de prohibido que sale en `en`), `letrero` (placa con `texto`, `fondo`, `ancho`, `alto`), `cajon` (caja de cartón con `texto`, `w`, `h`, `d`; sirve de asiento con `sentado`). `solicitud` admite ahora `titulo` y `color` (p. ej. recibo «AYUNTAMIENTO · Plusvalía municipal») y `hasta: {en}`.
  - `encuadre.py` tiene también `busca_sin_solape(elems, techo, pares)`: igual que el buscador normal, pero exige que ciertos pares no se pisen en pantalla (cabezas entre sí, cabeza y rótulo, muñeco y calendarios). Úsalo cuando la previa muestre caras tapadas.
- **Añadido el 20-12-2026 para la subida de enero:**
  - Decorados `nochevieja` (plaza de noche con cielo estrellado, torre con reloj iluminado, rótulo «¡FELIZ 2027!», guirnaldas de bombillas, farolas encendidas, serpentinas y fuegos artificiales animados), `invierno` (calle nevada que no para de nevar, quiosco verde «PRENSA» con revistas y periódicos, muñeco de nieve, árboles pelados, banco con pilastras y rótulo «BANCO»), `mercado` (mercado de abastos: terrazo, azulejo con cenefa, columnas de hierro verde, puestos «FRUTAS LOLA» y «VERDURAS» con toldo, jamones «IBÉRICOS»), `feria` (albero, noria que gira, casetas «TÓMBOLA», «TIRO AL BLANCO», «ALGODÓN», «PATATAS», banderines) y `churreria` (suelo hidráulico, azulejo blanco con cenefa azul, barra de mármol con churros, espejo «Chocolate con churros», pizarra de precios).
  - **Partes ocultables:** `animacion.ocultar: ["rotulo"]` quita el rótulo «¡FELIZ 2027!» (nochevieja) o el de «CHURRERÍA»; `["banco"]` quita el de «BANCO» (invierno). Úsalo cuando caigan bajo los textos de arriba.
  - Muñecos `encarna` (mujer de Luis: rizos cobrizos, gafas doradas), `ramon` (quiosquero con bigote y gorro de lana) y `lola` (frutera con coleta y delantal). Peinado nuevo `peinado: "rizos"`, gorro `gorro: "lana"` (con pompón) y bufanda de rayas con `bufanda: true` en cualquier actor (colores `bufanda`/`lana` en REPARTO).
  - Poses `brinda` (copa en alto), `mazoArriba` (mazo por encima de la cabeza), `mazoListo`, `golpe` (mazo abajo, hacia delante) y `periodico` (lo sujeta con las dos manos). Las `acciones` de un actor admiten también `retraso`.
  - Atrezo `copa` (cava en la mano derecha de `quien`; `hasta: {en}` la quita), `periodico` (con `titular`, `sub`; `desplaza` para subirlo o bajarlo respecto a las manos), `pizarra` (de pie, o `pincho: true` clavada en la fruta del puesto a la altura de las cabezas; `titulo` y `textos: [{en, sub, texto}]`), `carrito` (carro de la compra de cuadros), `mazo` (mazo de feria en la mano de `quien`; con `hasta: {en}` y `deja: [x, z]` se queda tirado en el suelo), `fuerza` (medidor de fuerza: `niveles: [{en, nivel 0-1, retraso}]`; marcas +3,5 % y +8,8 %; con nivel 1 suena la campana y sale «¡DING!»), `cajero` (cajero 24 h que da la pensión de enero y saca billetes de 50 € en `en`), `sillaBar` y `velador` (mesa de mármol con chocolate y churros).
- El formato vertical es estrecho: a 12 m de distancia solo se ven ~3,6 m de ancho. Con atrezo grande, ponlo detrás del muñeco, no al lado, y revisa la previa.
- **Encuadre (pedido del usuario: «que encuadre todo mejor»):** nada cortado por los lados ni por abajo (pies visibles) y nada bajo los textos de arriba. Las cámaras se calculan con `herramientas/reels/encuadre.py` (proyecta las cajas de muñecos y atrezo y busca la cámara más cercana que cumple) y se revisan con `PREVIA_PASO=1.5 … --previa`. Desde el 19-12-2026 el buscador va vectorizado (segundos por escena) y cada reel puede guardar sus cajas en su carpeta (ver `s5/03-plus-hijos/encuadre.py`).

**19-12-2026 (noche) · calendario nuevo:** el usuario quita lo programado y cuadra la semana de lunes a viernes. En `subir/2026-12-nuevos/`: lunes 21 treinta años, martes 22 la mili, miércoles 23 plus por hijos, jueves 24 vender casa, viernes 25 subida de enero. El de la mili en dibujos retro pasa a `subir/descartados/`.

**20-12-2026 · 01-treinta-anos rehecho** (el usuario: «cuando lo hicimos no estaba la corrección de los reels»). **APROBADO por el usuario el 20-12-2026** (versión 9f57b71). Corregido antes: el panel de herramientas parpadeaba (z-fighting con su marco: separar siempre ≥0,03 las caras planas) y el gancho se parte en dos sitios del taller desde «Y desde enero». Todo nuevo con el listón actual: voz nueva (43,4 s en bruto; Whisper lo oye todo bien, pausas entre cifras ≥0,4 s), cámaras calculadas con `s5/01-treinta-anos/encuadre.py` y la misma salida `subir/2026-12-nuevos/2026-12-21-lunes-treinta-anos.mp4`. 
- Decorados nuevos: `taller` (carpintería «CARPINTERÍA ANDRÉS»: panel de herramientas, banco de trabajo con tablero a y≈1,07, estantería de pinturas, tablones; partes ocultables `rotulo` y `lampara`), `huerto` (bancales de lechugas y tomateras, valla, caseta de aperos, espantapájaros, montes) y `cocina` (suelo de damero, azulejos, muebles, fregadero, fogones, nevera, mesa con tablero a y≈1,04; pared libre a la izquierda para el calendario).
- Muñecos `andres` (carpintero: mono azul y delantal) y `nieves` (pelo blanco, chaqueta verde, gafas azules).
- Atrezo `manometro` (aguja 50-100 % con `inicial` y `valores: [{en, v}]`), `plantas` (macetas que crecen: `filas: [{en, titulo, texto, alto}]`), `regadera` (en la mano de `quien`, con `hasta`; sin `quien`, en el suelo), `tarta` (con `texto`, velas que parpadean), `balanza` (`izq`/`der`: {en, titulo, texto}; se inclina al aparecer cada platillo). `calendarioPared` admite `pie` como texto o [antes, después].
- Lección: en `busca_sin_solape`, si un rótulo grande (manómetro, balanza) va entre dos cabezas, pedir que no pise ninguna suele no tener solución → dejar solo el par de cabezas.
- Semana del 21 al 25-12-2026 completa y aprobada (los 5 reels en `subir/2026-12-nuevos/`).

**20-12-2026 · semana 21-25 programada por el usuario** con `PROMPT-EXTENSION-21a25.md`: 25 publicaciones, sin duplicados ni errores, apuntadas en `reels/publicaciones.csv` con `hecho = programado`. Las filas antiguas de esos días (13-demorada, 14-subsidio-52, s14-baja-menopausia y 16-despido-60) se quitaron del calendario. Reglas para los próximos prompts de la extensión:
- Los comentarios fijados no se pueden programar en ninguna red: se ponen en el prompt como texto para que el usuario los fije a mano.
- Instagram (Meta Business Suite) no tiene «Compartir también en el feed»: no pedirlo.
- Facebook comparte por defecto también en la Historia; se deja así.
- En YouTube la categoría es «Educación».
- No escribir «Ya es oficial» si la norma puede no estar aún en el BOE el día de publicación.

**22-12-2026 · Plan semanal básico:** está en `reels/v3/PLAN-SEMANAL.md` y es la regla para todos los prompts de la extensión a partir de ahora.
- Se publica de lunes a viernes, 1 reel al día. No se publica en fines de semana ni en fiestas.
- Horas: Facebook 10:00, X 10:00, YouTube 16:00, TikTok 17:00 e Instagram 20:00. Facebook y X pasan a las 10:00 el 22-12 porque el público de más de 45 años usa Facebook sobre todo a media mañana.
- Los reels del 24 y del 25-12 pasan al lunes 28 y al martes 29 con `PROMPT-EXTENSION-ajustes-23-24-25.md`, que también pasa Facebook y X del miércoles 23 a las 10:00. En el calendario aparecen como «pendiente de mover» hasta que el usuario confirme.
- La tabla de «jueves y sábado ❌» de otro chat no coincide con nuestros datos: el jueves 17-12 fue el mejor día de diciembre en Instagram y TikTok.

**23-12-2026 · Plan semanal definitivo** (el usuario pidió repartir los 5 reels mirando toda la semana). Está en `reels/v3/PLAN-SEMANAL.md` y en Word, `reels/v3/Plan-semanal-reels-Jubilometro.docx`, y sustituye a todo lo anterior.
- **No usar datos de Metricool:** el usuario ya no lo usa. El plan se basa en estudios públicos de 2026 (Buffer, Sprout Social, Hootsuite, Later, SocialPilot, Adobe, CoSchedule y Hopper), en guías de Facebook para España y en Fundación MAPFRE. Cada mes se revisa con las estadísticas de cada app.
- Cada red publica en sus 5 mejores días de los 7 (hora de España; las franjas de tarde de los estudios se retrasan una hora):
  - Facebook: de lunes a viernes, a las 09:30.
  - X: de lunes a viernes, a las 10:30.
  - YouTube: de martes a viernes a las 17:00, y el sábado a las 10:30.
  - TikTok: lunes, martes y miércoles a las 18:30; el sábado a las 18:00 y el domingo a las 09:00.
  - Instagram: de lunes a jueves y el domingo, a las 19:00.
- Reel N = el día N de cada red. El tema más fuerte va como Reel 3.
- Prompt para la semana del 28-12: `PROMPT-EXTENSION-semana-28-12.md`. Sustituye a «mover-24-25», «ajustes-23-24-25» y «ajustes-semana» (borrados).
- El miércoles 23 se queda como esté: su hora en Facebook y X depende del prompt que pasara el usuario.
- El usuario dijo que había quitado el plan antiguo: se han borrado sus 655 filas de `reels/publicaciones.csv` (siguen en el historial de git).

**23-12-2026 · lista de la semana del 4 al 10-01-2027** en `reels/v3/s6/LISTA.md`, con 5 temas nuevos que no repiten ninguno anterior:
1. Pensión según tu sueldo.
2. Plan de pensiones y el 40 %.
3. Viudedad sin estar casados (el más fuerte).
4. Prejubilación en un ERE a los 55.
5. Incapacidad total del 55 al 75 %.

Cada uno lleva gancho, cifras comprobadas, fuente y decorados, muñecos y atrezo nuevos. Se hacen uno a uno, con aprobación del usuario, igual que la semana del 21-12. El 6-01 (Reyes) no se publica.

**24-12-2026 · semana s6 (4-11 ene 2027) en marcha** (el usuario pidió «hazlos de la mejor manera hoy»: los 5 a la vez, sin aprobación uno a uno).
- Hecho: las escenas de los 5 reels (`s6/0N-*/reel.mjs`) con decorados nuevos en `herramientas/reels/3d/escenarios-s6.js` (peluquería, pizzería, presa, oficina del padrón, patio con verbena, fábrica, sala de juntas, barranco con puente de tablones, obra con montacargas, tribunal médico, río con escala) y Luis en todos. Las cámaras salen de `encuadre.py` y cada reel se revisa con previa.
- Lecciones de encuadre:
  - Los subtítulos caen a la altura de la cara (y ≈ 2,2–2,9), así que los carteles del atrezo van por debajo de ~2,1 o muy por encima.
  - Nada colgado detrás de los titulares: lámparas, guirnaldas, toldos, barandillas o volantes.
  - El muñeco de la derecha no señala hacia fuera: se le saca el brazo del encuadre.
  - Para las escenas con atrezo grande: un solo muñeco y el atrezo (z ≈ 17–19).
  - Las cámaras altas (mirando abajo) se probaron en el puente del reel 4 y quedaban peor.
- Voz: el fallo de la voz (balbuceos y tomas eternas) venía de que `REF_TXT` no era lo que dice `voz-padre.wav` («Luis cotizó quince años justos…»). Ya está corregido en `locutar_qwen.py`, con caché de tomas en `<sem>/audio/.tomas/` y un tope de tokens. Ahora los 5 reels se locutan en unos 25 min (peor párrafo ≥ 0,98).
- Pausas entre cifras seguidas: `alarga_pausas.py` (scratchpad, dentro de `final.sh`) las alarga a 0,45 s. Volúmenes: efectos 0,035 y música 0,1 en cada `reel.mjs`.
- Hecho (24-12, tarde): los 5 finales están en `subir/2027-01-nuevos/` (≈ −14 LUFS, < 10 MB, 35–41 s). Se quitaron los banderines de la pizzería, los farolillos de la verbena y el cartel REGISTRO del padrón porque quedaban detrás de los titulares o tapaban la cara de Maite.
- Montaje: se hace con `final.sh` (scratchpad): copiar la voz, render, ebur128, compresión a 9,2 MB en `subir/2027-01-nuevos/` con los nombres de `s6/PUBLICACION.md`.
- Calendario: los finales se llaman `2027-01-04-reel-N-*.mp4` (el 2 es el ERE y el 4 el plan de pensiones). Los días y horas de cada red están en `PROMPT-EXTENSION-semana-04-01.md`, según `PLAN-SEMANAL.md`. El miércoles 6 (Reyes) no sale nada: cada red que publicaba ese día usa su sexto mejor día, y la semana se cierra el domingo 10, sin pisar la siguiente.
- **Auditoría de redes del 26-12** (`AUDITORIA-REDES.md`): hay que leerla antes de preparar la lista de cada semana. Ahí están el patrón de gancho que funciona, los temas ganadores y flojos, lo que falta en cada red y la monetización.

**2-1-2027 · semana s7 (4-10 ene 2027):** el usuario pidió analizar todos los vídeos, sacar ganchos nuevos «a la altura de los más vistos» y reels muy ambientados, como el de la mili.
- Análisis y lista en `s7/LISTA.md`, con un resumen en `AUDITORIA-REDES.md`, sección 8.
- Clave: la ambientación tiene que ser un **recuerdo del espectador**, no un decorado bonito. Cada escena lleva algo que se mueve.
- Los 5 reels, **pendientes de aprobar:**
  1. Empezaste a trabajar con 16.
  2. 15 o 25 años, la misma pensión.
  3. 112 días por parto (el más fuerte).
  4. Cumplir 65 tiene premio.
  5. Pensión en favor de familiares.
- Hay 4 temas de reserva.
- Se hacen uno a uno tras la aprobación.
- La s6 ya se publicó del 28-12 al 3-1, así que `PROMPT-EXTENSION-semana-04-01.md` ya no sirve para la s6. El calendario del 4 al 10-1, con Reyes, se usará para la s7.
