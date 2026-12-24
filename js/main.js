/* =========================================================
   PUNTO DE ENTRADA — ARRANQUE DE ISLA MONO v16
   ========================================================= */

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

