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
- Cada reel es informativo, de 45 a 55 s, con una cifra en la primera frase, la fuente legal en pantalla y «Guárdatelo» al final.
- Las cifras se comprueban en los artículos de la rama `origin/claude/keen-mccarthy-i7kn75` (`contenido/jubilacion/<slug>/articulo.md`).
- Los avisos al usuario se dan en español, cortos y de vez en cuando.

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
- **Programados ya por el usuario:**
  - reels 01 a 10 (`subir/01.mp4` a `10.mp4`) del 14 al 28-12: 01 a 08 del 14 al 23, 09 el 26 y 10 el 28;
  - reels del 9 al 13-12 (`subir/2026-12-09.mp4` a `2026-12-13.mp4`). El 10 y el 12 se corrigieron el 9-12; el usuario tiene que cambiarlos en la extensión.
- **Calendario:** `reels/v3/PUBLICACION.md`. **Prompts:** `PROMPT-EXTENSION.md` y `PROMPT-EXTENSION-9a13.md`.
- **Días sin reel:** 19, 20, 24, 25 y 27-12, y del 29-12 en adelante.
- **Temas ya hechos:**
  - 15 años cotizados;
  - anticipada 63 vs 65;
  - edad 2027;
  - subsidio +52;
  - paga extra;
  - despido a los 60;
  - jubilación demorada;
  - anticipada involuntaria;
  - Marta anticipada;
  - 15 o 37 años;
  - documentos;
  - cinco cifras;
  - me faltan años;
  - cuánto tarda la pensión;
  - pago único.
