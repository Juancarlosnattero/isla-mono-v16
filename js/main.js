/* =========================================================
   PUNTO DE ENTRADA — ARRANQUE DE ISLA MONO v16
   ========================================================= */

import { DEFAULT_MUSIC_URI, EXTRA_ASSETS, INTRO_FINAL_FRAME_SRC } from "./config/assets.js";
import { setCustomMusicLoaded } from "./core/audio.js";
import { customMusic, introFinalImg, jukeboxVol, musicVol, namingPhoto } from "./core/dom.js";
import { gameLoop } from "./engine/renderer.js";
import { renderInventory, syncCharacterUI, updateStatus } from "./gameplay/scumm.js";
import { initInputEvents } from "./ui/input.js";
import { initIntroEvents, playIntroVideo } from "./ui/intro.js";

initInputEvents();
initIntroEvents();

syncCharacterUI();
renderInventory();
updateStatus("");
requestAnimationFrame(gameLoop);

if (INTRO_FINAL_FRAME_SRC) {
  introFinalImg.src = INTRO_FINAL_FRAME_SRC;
}

if (EXTRA_ASSETS.namingPhoto && namingPhoto) {
  namingPhoto.src = EXTRA_ASSETS.namingPhoto;
}

if (DEFAULT_MUSIC_URI) {
  customMusic.src = DEFAULT_MUSIC_URI;
  customMusic.volume = parseFloat(musicVol.value) || 0.5;
  jukeboxVol.value = musicVol.value;
  setCustomMusicLoaded(true);
}

// Al arrancar el juego reproduce el vídeo de introducción (saltable con ESC)
playIntroVideo(false);

