# Formato «Érase una vez… tu pensión» (piloto, 18-12-2026)

Reel que imita el **estilo de los dibujos de la tele de los 70 y 80** (TVE, series educativas con narrador, cortinilla de antes de ir a la cama), con la información de siempre de Jubilómetro. Público: 45 años o más.

**Sin copiar a nadie:** personajes, sintonía, logos y carta de ajuste son **propios** («TELE-JUBILO», Luis en 2D). Solo se toma el estilo de la época, no los personajes ni las músicas de otras series.

## Estructura (menos de 45 s) — versión 2
Todo el vídeo se ve **dentro de la tele de la sala**, como si lo estuvieras viendo de niño en el sofá:

1. **Sala de los 80** (0-1,2 s): papel pintado, tele de madera con tapete, antena y florero, lámpara, reloj de pared, alfombra con zapatillas de cuadros y, en primer plano, **padre e hijo de espaldas en el sofá** (con tapetes de ganchillo). Arriba, el gancho con la cifra. La tele se enciende (clic, raya blanca, destello) y sale la carta de ajuste «TELE-JUBILO».
2. **Acercamiento a la tele** (con parallax: el sofá baja y la tele crece) y cabecera «Érase una vez… TU PENSIÓN · Capítulo N».
3. **Composición fija para el resto del vídeo:**
   - **Rótulo grande arriba** (el gancho se queda y va cambiando con cada dato: «15 años = 50 %», «30 años = 85,18 %», «2027: 1.263 €/mes»…). Amarillo para lo bueno, rojo para lo que baja.
   - **Pantalla 4:3** con aspecto de tele antigua: rayas de barrido, viñeta, reflejo del cristal, imagen que «baila» un poco, ruido de VHS en los cambios de escena y líneas que tiemblan (animación a 12 imágenes por segundo).
   - **Subtítulos de teletexto** (letra VT323, fondo negro, palabra activa en amarillo) y cabecera de teletexto con la fuente legal (`P210 Fuente: LGSS art. 210 y DT 9.ª (BOE)`) en las escenas con datos.
   - **Padre e hijo en el sofá** abajo: el niño se mueve con la sintonía y mira al padre cuando llega la mala noticia.
4. **Escenas** (capítulo 1): espiral del tiempo con contador de años y Luis envejeciendo · mesa camilla con brasero y reloj de péndulo (bocadillo 100 % → sello 85 %) · escalera de barras con la altura de cada porcentaje y la meta del 100 % · calendario de taco (31 DIC → 1 ENE) · **libreta de ahorros** que se imprime con euros y pesetas · plató del «CONSULTORIO» con bombillas · noche con gorro y vela.
5. **Cierre:** «¡Guárdatelo!», vuelta a la sala con «Fin · Continuará…», web y fuente.

Siempre: cifra en la primera frase, fuente legal en pantalla, «¿Tienes dudas…? Déjalas en los comentarios» y «Guárdatelo» al final.

## Cómo se hace
- Carpeta del reel: `reels/v3/nostalgia/<NN-tema>/` con `guion.txt` (texto en pantalla, con cifras) y `guiones.json` (texto para la voz, con cifras en letra; mismos párrafos).
- Voz: `cd reels/munecos/voz && python3 locutar_qwen.py ../../v3/nostalgia/<NN-tema>` → `audio/<id>.mp3`. Se acortan las pausas a 0,33 s y se acelera un 6 % (`atempo=1.06`) para quedar por debajo de 45 s → `voz.mp3`.
- Montaje completo: `bash reels/v3/nostalgia/montar.sh reels/v3/nostalgia/<NN-tema>` (alinea con Whisper, renderiza la animación, genera la sintonía y los efectos, mezcla a −15 LUFS y comprime a unos 9,2 MB).
- Las escenas están en `animacion.html` (por ahora, las del capítulo 1). Para otro tema se cambian las escenas y las palabras clave que las disparan (`en(párrafo, "palabra")`).
- Música: `musica.py`, melodía original sintetizada (sin derechos de terceros).
- Tipografías libres (OFL): Shrikhand, Fredoka, Caveat, VT323 (teletexto) y Courier Prime (libreta), en `fuentes/`.
- Efectos (en `musica.py`): clic de encendido, estática, sello, bajada, tictac del contador, «boing» de los saltos, impresora matricial de la libreta, campanilla y «pop».
- Fotogramas de prueba: `node render.mjs <carpeta> --fotos 3.3,7.5,13.0` (saca `foto-T.png`).

## Piloto
- v1 (18-12): solo la entrada era de tele; luego, dibujo a pantalla completa. **v2 (18-12):** todo dentro de la tele, rótulo que cambia arriba y sofá con padre e hijo (a petición del usuario: «que se parezca más durante el vídeo» y «que los gráficos molen mucho»).
- `01-erase-treinta/reel.mp4`: 30 años cotizados (85,18 % en 2026, 84,20 % desde 2027; base de 1.500 € → 1.278 € y 1.263 €). Datos de `contenido/cuanto-cobrare/porcentaje-anos-cotizados/articulo.md`.
- Voz: la del padre clonada; como referencia se usaron 11 s de la voz del reel `s5/01-treinta-anos` (no estaba `voz-padre.wav` en este contenedor).

## Texto para publicar (Facebook / Instagram)
> 30 años cotizados no son el 100 % de tu pensión: son el 85,18 %. Y desde enero de 2027, el 84,20 %. ¿Te acuerdas de cuando los dibujos de la tele te lo explicaban todo? 📺
> ¿Cuántos años llevas cotizados tú? Calcula tu caso en jubilometro.com
> #jubilación #pensiones
