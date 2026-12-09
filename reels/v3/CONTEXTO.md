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
- 9-12-2026: el reel del 9-12 ya está subido. Todos los demás se rehacen con el listón de calidad y el usuario los vuelve a subir.
- Calendario nuevo, un reel al día del 10 al 23-12 (`subir/2026-12-DD.mp4`):
  10 cinco-cifras · 11 faltan-anos · 12 cuanto-tarda · 13 pago-unico · 14 quince-anos · 15 anticipada-63-65 · 16 edad-2027 · 17 subsidio-52-rosa · 18 paga-extra · 19 demorada · 20 despido-60 · 21 marta-anticipada · 22 involuntaria · 23 quince-o-37.
- Temas ya hechos: los 15 anteriores más documentos (10-documentos). Del 24-12 en adelante, sin reel.
