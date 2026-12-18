# Formato «Érase una vez… tu pensión» (piloto, 18-12-2026)

Reel que imita el **estilo de los dibujos de la tele de los 70 y 80** (TVE, series educativas con narrador, cortinilla de antes de ir a la cama), con la información de siempre de Jubilómetro. Público: 45 años o más.

**Sin copiar a nadie:** personajes, sintonía, logos y carta de ajuste son **propios** («TELE-JUBILO», Luis en 2D). Solo se toma el estilo de la época, no los personajes ni las músicas de otras series.

## Estructura (menos de 45 s)
1. **Sala de los 80** (0-1,4 s): papel pintado, tele de madera con tapete y antena, alfombra y sofá. Arriba, el gancho escrito con la cifra. La tele se enciende con un clic y sale la carta de ajuste.
2. **Zoom a la pantalla** y cabecera «Érase una vez… TU PENSIÓN · Capítulo N». La voz empieza con «Érase una vez…».
3. **Escenas dibujadas a mano** (contorno negro grueso, colores planos, papel y acuarela, líneas que «tiemblan», animación a 12 imágenes por segundo, cortinillas circulares): cocina con bocadillo de pensamiento, pizarra con tiza, calendario de taco, cartilla con monedas…
4. **«¿Tienes dudas con tu caso?»** con Luis a cámara.
5. **Cierre de noche** con gorro de dormir y vela: «Y ahora, como antes de ir a la cama… ¡guárdatelo!». Vuelta a la sala con «Fin» y «Continuará…» (anuncia el siguiente capítulo).

Siempre: cifra en la primera frase, fuente legal en pantalla, subtítulos blancos con la palabra activa en amarillo, «Guárdatelo» al final.

## Cómo se hace
- Carpeta del reel: `reels/v3/nostalgia/<NN-tema>/` con `guion.txt` (texto en pantalla, con cifras) y `guiones.json` (texto para la voz, con cifras en letra; mismos párrafos).
- Voz: `cd reels/munecos/voz && python3 locutar_qwen.py ../../v3/nostalgia/<NN-tema>` → `audio/<id>.mp3`. Se acortan las pausas a 0,33 s y se acelera un 6 % (`atempo=1.06`) para quedar por debajo de 45 s → `voz.mp3`.
- Montaje completo: `bash reels/v3/nostalgia/montar.sh reels/v3/nostalgia/<NN-tema>` (alinea con Whisper, renderiza la animación, genera la sintonía y los efectos, mezcla a −15 LUFS y comprime a unos 9,2 MB).
- Las escenas están en `animacion.html` (por ahora, las del capítulo 1). Para otro tema se cambian las escenas y las palabras clave que las disparan (`en(párrafo, "palabra")`).
- Música: `musica.py`, melodía original sintetizada (sin derechos de terceros).
- Tipografías libres (OFL): Shrikhand, Fredoka y Caveat, en `fuentes/`.

## Piloto
- `01-erase-treinta/reel.mp4`: 30 años cotizados (85,18 % en 2026, 84,20 % desde 2027; base de 1.500 € → 1.278 € y 1.263 €). Datos de `contenido/cuanto-cobrare/porcentaje-anos-cotizados/articulo.md`.
- Voz: la del padre clonada; como referencia se usaron 11 s de la voz del reel `s5/01-treinta-anos` (no estaba `voz-padre.wav` en este contenedor).

## Texto para publicar (Facebook / Instagram)
> 30 años cotizados no son el 100 % de tu pensión: son el 85,18 %. Y desde enero de 2027, el 84,20 %. ¿Te acuerdas de cuando los dibujos de la tele te lo explicaban todo? 📺
> ¿Cuántos años llevas cotizados tú? Calcula tu caso en jubilometro.com
> #jubilación #pensiones
