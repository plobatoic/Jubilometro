# Instrucciones para Claude

- Al empezar cada tarea, usa la skill `anthropic-skills:enrutador` para decidir qué modelo hace cada parte (Haiku, Sonnet u Opus) y empieza la respuesta con su línea 🧠.
- **Reels (todas las plataformas):** desde la semana 02, todos los reels se hacen con los muñequitos de `reels/munecos/` (ver `reels/ESTILO.md`). No volver al formato de tarjetas de la semana 01.
- **Programa semanal:** cada semana se hacen **5 reels** pensados para todas las redes (TikTok, Instagram, Facebook, YouTube y X). **No se suben ni se programan:** solo se hacen y se guardan; la publicación la hace el usuario. Cada semana va en `reels/semana-NN/` con su `guiones.json` (5 guiones) y su `PUBLICACION.md`.
- **Voz oficial (desde el 3-12-2026):** Qwen A, con `reels/munecos/voz/locutar_qwen.py` (referencia `voz-qwen-A.wav`). Se mantienen los gráficos de muñecos actuales; no hacer minijuegos. Los reels ya publicados no se retocan. **Pendiente para el martes 8-12-2026:** volver a poner voz con Qwen A a todos los reels aún no publicados (solo cambia el audio; se vuelve a renderizar con `render.cjs`). Tarda unos 8 min por reel.
