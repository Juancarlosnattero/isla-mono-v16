# ☠ Isla Mono v16 — Una Aventura de Piratas

Nueva base de proyecto modular en **HTML, CSS y JavaScript puro** generada a partir de **Isla Mono v15.0**, ejecutable directamente con doble clic en `index.html` o en GitHub Pages.

Aventura gráfica pirata estilo *Monkey Island* (interfaz SCUMM) jugable en ordenador y móvil, sin dependencias ni paso de compilación (*build*).

## Estructura del proyecto

```text
isla-mono-v16/
├── index.html                  # Documento principal (estructura SCUMM + overlays)
├── .nojekyll                   # Publicación directa en GitHub Pages
├── assets/
│   ├── images/
│   │   ├── scenes/             # Fondos panorámicos (cubierta, camarote, popa, bodega, calavera, ojo de buey)
│   │   ├── sprites/            # Sprites de protagonistas, NPCs y objetos
│   │   ├── closeups/           # Retratos HD para diálogos en primer plano y catalejo
│   │   └── ui/                 # Retratos de la barra superior y foto de la pantalla de nombres
│   └── media/                  # intro.mp4, intro_last_frame.jpg, la_isla_del_mono.mp3, el_pepino_de_mar.mp3, monkey_island.mp3
├── css/
│   ├── base.css                # Reset, cabina náutica, barra superior y selector de personajes
│   ├── scene.css               # Escenario 16:9, globos de diálogo, toasts y overlays HD
│   ├── scumm.css               # Barra inferior SCUMM, verbos, inventario y diseño móvil
│   └── intro.css               # Vídeo de intro, menú principal, reproductor de música y nombres
└── js/
    ├── config/
    │   ├── assets.js           # Rutas de imágenes/audio, precarga y metadatos de sprites
    │   ├── world.js            # Dimensiones, NPCs, áreas transitables y hotspots por escena
    │   └── items.js            # Iconos SVG del inventario, frases y enlaces
    ├── core/
    │   ├── dom.js              # Referencias al DOM y contextos Canvas 2D
    │   ├── state.js            # Estado central del juego y protagonistas
    │   ├── audio.js            # Sintetizador retro Web Audio (SFX) y reproductor de música
    │   └── speech.js           # Globos de diálogo, secuencias narrativas y toasts
    ├── engine/
    │   ├── movement.js         # Caminata natural, seguimiento, animaciones idle y cámara suave
    │   ├── hitTest.js          # Detección de colisiones y clics en coordenadas del mundo
    │   ├── particles.js        # Lágrimas, salpicaduras, destellos, gaviotas y efectos
    │   └── renderer.js         # Renderizado Canvas 2D por escena y game loop principal
    ├── gameplay/
    │   ├── scumm.js            # Frase de acción, verbo inteligente, cambio de personaje e inventario
    │   ├── actions.js          # Secuencias especiales, transiciones de escena y puzles
    │   ├── dialogues.js        # Diálogos, primeros planos HD animados (visemas/parpadeo) y menús
    │   ├── spyglass.js         # Vistas animadas a 60 FPS del catalejo y el ojo de buey
    │   └── interactions.js     # Lógica de los 8 verbos SCUMM e interacciones del inventario
    ├── ui/
    │   ├── intro.js            # Intro de vídeo, menú principal, jukebox y pantalla de nombres
    │   └── input.js            # Eventos de ratón, táctil, botones y atajos de teclado
    └── main.js                 # Punto de entrada y arranque del juego
```

## Cómo ejecutar

- **En local (doble clic):** abre directamente `index.html` en tu navegador (Chrome, Edge, Firefox o Safari), igual que en la v15, sin necesidad de servidor ni compilación.
- **En público (GitHub Pages):** activa GitHub Pages en **Settings → Pages → rama `main` / carpeta `/ (root)`** y quedará jugable desde ordenador y móvil.
