/* =========================================================
   EVENTOS DE RATÓN, TÁCTIL, RETRATOS, BOTONES Y TECLADO
   ========================================================= */

import { MAX_CAM_X, VIEW_W } from "../config/world.js";
import {
  SFX,
  exportHtmlWithEmbeddedMp3,
  loadCustomAudioFile,
  sfxEnabled,
  toggleMusic,
  toggleSfx,
} from "../core/audio.js";
import {
  btnCharFemale,
  btnCharMale,
  btnExportMp3,
  btnHints,
  btnLoadMp3,
  btnMenuMusic,
  btnMenuVideoclip,
  btnMusic,
  btnReset,
  btnSfx,
  cabinetEl,
  canvas,
  chapterTagEl,
  customMusic,
  dialogueMenu,
  mp3Input,
  musicJukebox,
  musicVol,
  panLeftBtn,
  panRightBtn,
  pourataOverlay,
  sceneFade,
  spyglassOverlay,
  verbBtns,
} from "../core/dom.js";
import { advanceSpeechNow, cancelSequence, runSequence } from "../core/speech.js";
import { getActiveChar, resetGameState, state } from "../core/state.js";
import { eventToWorldCoords, hitTestWorld } from "../engine/hitTest.js";
import { burnSparks, clickRipples, commandLeaderWalk, idleNotes, resetIdleAnims } from "../engine/movement.js";
import { kickBursts, puddles, splashes, tears } from "../engine/particles.js";
import { grogSteam, setCupMeltAnimTimer, setHammockTickleTimer, sneezePuffs } from "../engine/renderer.js";
import { executeGroinKickSequence, performCry, performKick, transitionToScene } from "../gameplay/actions.js";
import { advanceOverlayStepNow, closeDialogue, pourataTalking } from "../gameplay/dialogues.js";
import { interactWithTarget } from "../gameplay/interactions.js";
import {
  applySmartHoverVerb,
  clearSelectedItem,
  highlightVerbButton,
  renderInventory,
  selectRings,
  setVerb,
  switchActiveCharacter,
  syncCharacterUI,
  updateStatus,
} from "../gameplay/scumm.js";
import { closeSpyglassOverlay, spyglassActive } from "../gameplay/spyglass.js";
import { enterGameFromMenu, introPhase, setIntroPhase, showTitleMenuOverFinalFrame } from "./intro.js";

export function initInputEvents() {
  btnCharMale.addEventListener("click", (e) => {
    e.stopPropagation();
    switchActiveCharacter("male");
  });

  btnCharFemale.addEventListener("click", (e) => {
    e.stopPropagation();
    switchActiveCharacter("female");
  });

  panLeftBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.isBusy) advanceSpeechNow();
    closeDialogue();
    state.verbLocked = false;
    highlightVerbButton("Moverse");
    if (state.scene === "cabin") {
      commandLeaderWalk(360, 438);
    } else if (state.scene === "deck" && state.cameraX <= 120) {
      commandLeaderWalk(132, 512, () => {
        getActiveChar().facing = -1;
        transitionToScene("popa");
      }, true, true);
    } else {
      commandLeaderWalk(472, 452);
    }
  });

  panRightBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (state.isBusy) advanceSpeechNow();
    closeDialogue();
    state.verbLocked = false;
    highlightVerbButton("Moverse");
    if (state.scene === "cabin") {
      commandLeaderWalk(1220, 464);
    } else if (state.scene === "popa") {
      commandLeaderWalk(865, 454, () => {
        getActiveChar().facing = 1;
        transitionToScene("deck", "fromPopa");
      }, true, true);
    } else {
      commandLeaderWalk(1240, 444);
    }
  });

  canvas.addEventListener("mousemove", (e) => {
    if (state.dialogueOpen) return;
    const { wx, wy } = eventToWorldCoords(e);
    const hit = hitTestWorld(wx, wy);

    // Cambio automático contextual (Hablar sobre personas, Abrir sobre barril, Moverse sobre escenario)
    applySmartHoverVerb(hit);

    if (hit) {
      updateStatus(hit.name);
      canvas.style.cursor = "pointer";
    } else {
      updateStatus("");
      canvas.style.cursor = "crosshair";
    }
  });

  canvas.addEventListener("mouseleave", () => {
    if (!state.verbLocked && !state.dialogueOpen) {
      highlightVerbButton("Moverse");
    }
    updateStatus("");
  });

  canvas.addEventListener("click", (e) => {
    const { sx, wx, wy } = eventToWorldCoords(e);

    if (state.isBusy) {
      advanceSpeechNow();
      return;
    }
    if (state.dialogueOpen) {
      closeDialogue();
      return;
    }

    const hit = hitTestWorld(wx, wy);
    applySmartHoverVerb(hit);

    if (hit) {
      interactWithTarget(hit, wx, wy);
      return;
    }

    // Clic sobre el escenario sin objeto: por defecto moverse (y extender paseo si clica cerca del borde en escenas panorámicas)
    if (state.verbLocked && state.currentVerb === "Llorar") {
      state.verbLocked = false;
      clearSelectedItem();
      performCry("general");
      return;
    }
    if (state.verbLocked && state.currentVerb === "Patear") {
      clearSelectedItem();
      performKick(null);
      return;
    }

    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    let walkX = wx;
    if (state.scene === "deck" || state.scene === "cabin") {
      const minEdgeX = state.scene === "cabin" ? 160 : 468;
      const maxEdgeX = state.scene === "cabin" ? 1390 : 1440;
      if (sx < 110 && state.cameraX > 10) {
        walkX = Math.max(minEdgeX, wx - 220);
      } else if (sx > VIEW_W - 110 && state.cameraX < MAX_CAM_X - 10) {
        walkX = Math.min(maxEdgeX, wx + 220);
      }
    }
    commandLeaderWalk(walkX, wy);
  });

  verbBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const verb = btn.dataset.verb;
      SFX.click();
      if (verb === "Moverse") {
        setVerb("Moverse", false);
      } else if (verb === "Llorar") {
        setVerb("Llorar", false);
        performCry("general");
      } else if (verb === "Patear") {
        // Si la pirata está cerca del chico al pulsar Patear -> ¡patada en la entrepierna inmediata!
        const f = state.chars.female;
        const m = state.chars.male;
        if (state.activeId === "female" && Math.hypot(f.x - m.x, f.y - m.y) <= 215) {
          setVerb("Patear", false);
          executeGroinKickSequence();
        } else {
          setVerb("Patear", true);
        }
      } else {
        setVerb(verb, true);
      }
    });
  });

  btnSfx.addEventListener("click", () => {
    toggleSfx();
    btnSfx.classList.toggle("active", sfxEnabled);
    btnSfx.textContent = sfxEnabled ? "🔊 SFX" : "🔇 SFX";
    if (sfxEnabled) SFX.click();
  });

  btnMusic.addEventListener("click", () => {
    SFX.click();
    toggleMusic();
  });

  btnLoadMp3.addEventListener("click", () => {
    SFX.click();
    mp3Input.click();
  });

  mp3Input.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) loadCustomAudioFile(file);
    mp3Input.value = "";
  });

  musicVol.addEventListener("input", () => {
    customMusic.volume = parseFloat(musicVol.value) || 0;
  });

  // Permite arrastrar y soltar un archivo MP3 directamente sobre el juego
  cabinetEl.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  cabinetEl.addEventListener("drop", (e) => {
    e.preventDefault();
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file && (file.type.startsWith("audio/") || /\.mp3$/i.test(file.name))) {
      loadCustomAudioFile(file);
    }
  });

  btnHints.addEventListener("click", () => {
    SFX.click();
    state.hintsLocked = !state.hintsLocked;
    state.showHints = state.hintsLocked;
    btnHints.classList.toggle("active", state.hintsLocked);
  });

  pourataOverlay.addEventListener("click", (e) => {
    e.stopPropagation();
    if (pourataTalking) advanceOverlayStepNow();
  });

  spyglassOverlay.addEventListener("click", (e) => {
    e.stopPropagation();
    if (spyglassActive) advanceOverlayStepNow();
  });

  btnReset.addEventListener("click", () => {
    SFX.click();
    cancelSequence();
    closeSpyglassOverlay();
    closeDialogue();
    sceneFade.classList.remove("active");
    resetGameState();
    tears.length = 0;
    splashes.length = 0;
    puddles.length = 0;
    clickRipples.length = 0;
    kickBursts.length = 0;
    selectRings.length = 0;
    sneezePuffs.length = 0;
    grogSteam.length = 0;
    setCupMeltAnimTimer(0);
    idleNotes.length = 0;
    burnSparks.length = 0;
    resetIdleAnims();
    setHammockTickleTimer(0);
    if (chapterTagEl) chapterTagEl.textContent = "Cubierta · Escaleras al Camarote";
    btnHints.classList.remove("active");
    syncCharacterUI();
    setVerb("Moverse", false);
    renderInventory();
    runSequence([
      { who: "male", text: "¡A explorar el barco! Camina a la izquierda para ir al camarote o hasta la popa." }
    ]);
  });

  // Cualquier clic, toque, tecla o movimiento claro del ratón reinicia el temporizador de inactividad
  let lastIdleMouseX = -999;
  let lastIdleMouseY = -999;
  document.addEventListener("pointerdown", () => resetIdleAnims(), { passive: true });
  document.addEventListener("keydown", () => resetIdleAnims(), { passive: true });
  document.addEventListener("mousemove", (e) => {
    if (Math.hypot(e.clientX - lastIdleMouseX, e.clientY - lastIdleMouseY) > 6) {
      lastIdleMouseX = e.clientX;
      lastIdleMouseY = e.clientY;
      resetIdleAnims();
    }
  }, { passive: true });


  document.addEventListener("keydown", (e) => {
    if (introPhase === "video") {
      if (e.key === "Escape") {
        e.preventDefault();
        showTitleMenuOverFinalFrame();
      }
      return;
    }
    if (introPhase === "naming") {
      if (e.key === "Escape") {
        e.preventDefault();
        showTitleMenuOverFinalFrame();
      }
      return;
    }
    if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA")) {
      return;
    }
    if (introPhase === "music") {
      if (e.key === "Escape") {
        e.preventDefault();
        setIntroPhase("menu");
        musicJukebox.classList.remove("visible");
      }
      return;
    }
    if (introPhase === "menu") {
      if (e.key === "Enter" || e.key === "1") {
        e.preventDefault();
        enterGameFromMenu();
      } else if (e.key === "2") {
        btnMenuVideoclip.click();
      } else if (e.key === "3") {
        btnMenuMusic.click();
      }
      return;
    }

    if (e.key === "Tab") {
      e.preventDefault();
      state.showHints = true;
      return;
    }
    if (e.key === "Escape") {
      if (spyglassActive) { closeSpyglassOverlay(); return; }
      if (state.dialogueOpen || pourataOverlay.classList.contains("visible")) {
        closeDialogue();
        return;
      }
      if (state.selectedItem) {
        clearSelectedItem();
        setVerb("Moverse", false);
        return;
      }
    }
    if (state.dialogueOpen && ["1", "2", "3", "4", "5"].includes(e.key)) {
      const target = dialogueMenu.querySelector(`.dlg-option[data-num="${e.key}"]`);
      if (target) target.click();
      return;
    }
    if (e.key === " " && (state.isBusy || spyglassActive || pourataTalking)) {
      e.preventDefault();
      if (spyglassActive || pourataTalking) advanceOverlayStepNow();
      else advanceSpeechNow();
      return;
    }
    if (!state.dialogueOpen && !spyglassActive && !pourataOverlay.classList.contains("visible")) {
      const k = e.key.toLowerCase();
      if (k === "q") {
        switchActiveCharacter(state.activeId === "male" ? "female" : "male");
      } else if (k === "1" || k === "m") {
        SFX.click(); setVerb("Moverse", false);
      } else if (k === "2" || k === "o") {
        SFX.click(); setVerb("Mirar", true);
      } else if (k === "3" || k === "h" || (k === "i" && state.activeId === "female")) {
        SFX.click(); setVerb(state.activeId === "female" ? "Insultar" : "Hablar", true);
      } else if (k === "4" || k === "d") {
        SFX.click(); setVerb("Dar", true);
      } else if (k === "5" || k === "a") {
        SFX.click(); setVerb("Abrir", true);
      } else if (k === "6" || k === "c") {
        SFX.click(); setVerb("Coger", true);
      } else if (k === "7" || k === "u") {
        SFX.click(); setVerb("Usar", true);
      } else if (k === "8" || (k === "l" && state.activeId === "male") || (k === "p" && state.activeId === "female")) {
        const sp = state.activeId === "female" ? "Patear" : "Llorar";
        SFX.click();
        if (sp === "Llorar") {
          setVerb("Llorar", false);
          performCry("general");
        } else {
          const f = state.chars.female;
          const m = state.chars.male;
          if (Math.hypot(f.x - m.x, f.y - m.y) <= 215) {
            setVerb("Patear", false);
            executeGroinKickSequence();
          } else {
            setVerb("Patear", true);
          }
        }
      }
    }
  });

  document.addEventListener("keyup", (e) => {
    if (e.key === "Tab" && !state.hintsLocked) {
      state.showHints = false;
    }
  });

  if (btnExportMp3) {
    btnExportMp3.addEventListener("click", () => {
      SFX.click();
      exportHtmlWithEmbeddedMp3();
    });
  }

}
