/* =========================================================
   PUNTO DE ENTRADA — ARRANQUE DE ISLA MONO v16
   ========================================================= */

import { EXTRA_ASSETS, INTRO_FINAL_FRAME_SRC, MUSIC_TRACKS } from "./config/assets.js";
import { selectMusicTrack } from "./core/audio.js";
import { customMusic, introFinalImg, jukeboxVol, musicVol, namingPhoto } from "./core/dom.js";
import { gameLoop } from "./engine/renderer.js";
import { renderInventory, syncCharacterUI, updateStatus } from "./gameplay/scumm.js";
import { initInputEvents } from "./ui/input.js";
import { initIntroEvents, playIntroVideo, syncJukeboxUI } from "./ui/intro.js";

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

if (MUSIC_TRACKS.length > 0) {
  customMusic.volume = parseFloat(musicVol.value) || 0.5;
  jukeboxVol.value = musicVol.value;
  selectMusicTrack(MUSIC_TRACKS[0].id, { autoplay: false });
  syncJukeboxUI();
}

// Al arrancar el juego reproduce el vídeo de introducción (saltable con ESC)
playIntroVideo(false);

