# a-todo-gas-vs-gta-6

Vídeo vertical (1080×1920, 30 s) para TikTok, Reels y Shorts que compara una escena de GTA 6 con la de *A Todo Gas 7*.

- `gta6_vs_a_todo_gas_7.mp4`: vídeo final.
- `scene.html`: recreación animada de la película, rótulos y textos (canvas).
- `render.js`: exporta los 900 fotogramas de `scene.html` a `o/`.
- `audio.py`: genera la música (`mu.wav`) y los efectos (`fx.wav`).
- `build.py`: monta la reacción, el clip de GTA 6, la animación y el audio.
- `miniatura.png`: miniatura vertical; la genera `node thumb.js original.mp4`.
- `miniatura_2.png`: segunda miniatura; la genera `node thumb2.js original.mp4`.
- `reel_patada/`: Reel "Esta señora solo quería su coche"; se regenera con `reel_patada/build.sh original.mp4` (rutas absolutas).
- `reel_patada/miniatura_patada.png`: su miniatura; la genera `reel_patada/thumb.js`.
- `reel_caida/`: Reel "¿Qué acaba de caer?"; se regenera con `reel_caida/build.sh original.mp4` (rutas absolutas). Miniatura: `node reel_caida/thumb.js` (usa los recortes mejorados con IA de `reel_caida/ia/`).
- `reel_caida/reel_caida_kick_twitch.mp4` y `reel_caida/miniatura_caida_kick_twitch.png`: versión con los canales de Twitch y Kick (es la que generan ahora los scripts).
- `obs/`: seis escenas animadas para OBS (1920×1080) y su copia en PNG; cómo montarlas, en `obs/LEEME.txt`. Se regeneran con `node obs/build.js` a partir de `obs/plantilla.html`.
- `fonts/`: tipografía Anton y su licencia.

## Regenerar el vídeo

Hace falta Node con Playwright, Python con NumPy, FFmpeg y el clip original de 30 s, que no está en el repositorio.

```sh
node render.js all
python3 audio.py
python3 build.py original.mp4
```

La parte de la película es una recreación animada, no metraje real.
