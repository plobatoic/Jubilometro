# Estilo de los reels de Jubilómetro

**Programa: 5 reels por semana para TikTok, Instagram, Facebook, YouTube y X. Solo se hacen y se guardan; no se suben.**

**Obligatorio desde la semana 02, en todas las redes (TikTok, Instagram, Facebook, YouTube y X): reels con muñequitos.**

Referencia de estilo: personajes 2D de palito (cabeza blanca grande, brazos y piernas finos, caras muy expresivas) en escenarios con volumen, contados por un narrador, con cortes de cámara cada 1-2 s, subtítulos blancos en mayúsculas con borde negro (palabra activa en amarillo), cifras grandes en 3D que «saltan» y efectos de sonido. Los personajes son propios de Jubilómetro: no se copian los de otras cuentas.

- **Voz:** voz propia generada en local y gratis con Kokoro (Apache 2.0), voz `em_santa`, pronunciación castellana. Locución: `python reels/munecos/voz/locutar.py reels/semana-NN` (revisa cada párrafo con Whisper).
- **Reparto** (`reels/munecos/motor.js`): Luis (el jubilado: gafas, bigote, chaleco azul), el jefe (traje rojo, corbata), Carmen (funcionaria, moño). Se pueden añadir más en `CAST`.
- **Escenarios:** oficina, casa, oficina de empleo, camino, escenario (cifras).
- **Un episodio = un archivo** en `reels/munecos/episodios/<id>.js`: un plano por párrafo de la locución, con un corte a primer plano a mitad.
- **Render:** `node reels/munecos/render.cjs <guiones.json> <id> <audio.mp3> <salida.mp4>`
- **Guion:** historia con un personaje (gancho con un problema → la regla con cifras → giro «ojo» → «Guárdatelo»), 30-40 s, cifras escritas en letra para la voz. Datos siempre sacados de `contenido/`.
