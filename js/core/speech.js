/* =========================================================
   GLOBOS DE DIÁLOGO DINÁMICOS, SECUENCIAS Y TOASTS
   ========================================================= */

import { SPRITE_META } from "../config/assets.js";
import { BODEGA_NPCS, GARRAPATA_NPC, H, HAMMOCK_NPC, POURATA_NPC, VIEW_W, scaleForY } from "../config/world.js";
import { SFX } from "./audio.js";
import { skipHint, speechFemale, speechMale, toastBanner } from "./dom.js";
import { state } from "./state.js";

export function positionSpeechOver(el, charObj) {
  const meta = SPRITE_META[charObj.id];
  const sc = scaleForY(charObj.y);
  const charHeight = (charObj.id === "male" && charObj.fallenTimer > 0) ? 165 : meta.headH;
  const screenX = charObj.x - state.cameraX;
  const headY = charObj.y - charHeight * sc - 8;
  const pctX = Math.max(18, Math.min(82, (screenX / VIEW_W) * 100));
  const pctY = Math.max(16, Math.min(86, (headY / H) * 100));
  el.style.left = pctX.toFixed(2) + "%";
  el.style.top = pctY.toFixed(2) + "%";
}

export let sequenceTimer = null;
export let toastTimer = null;
export let activeSkipResolve = null;

export function hideSpeeches() {
  speechMale.style.display = "none";
  speechFemale.style.display = "none";
  skipHint.style.display = "none";
}

export function cancelSequence() {
  clearTimeout(sequenceTimer);
  sequenceTimer = null;
  activeSkipResolve = null;
  hideSpeeches();
  state.isBusy = false;
}

export function advanceSpeechNow() {
  if (activeSkipResolve) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
    const fn = activeSkipResolve;
    activeSkipResolve = null;
    fn();
  }
}

export function showToast(text) {
  toastBanner.textContent = text;
  toastBanner.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastBanner.classList.remove("visible");
  }, 2800);
}

export let activeSpeechNpc = false;

// Duración de lectura cómoda: las frases largas avanzan más despacio para leerlas bien (siempre saltables con clic)
export function calcSpeechDuration(text, minMs = 1550) {
  const len = (text || "").length;
  const base = 1250 + len * 64 + Math.max(0, len - 55) * 34;
  return Math.max(minMs, Math.min(9200, Math.round(base)));
}

export async function runSequence(steps, onComplete = null) {
  cancelSequence();
  state.isBusy = true;

  for (const step of steps) {
    if (step.onStart) step.onStart();
    hideSpeeches();

    if (step.who === "garrapata" || step.who === "pourata" || step.who === "loro" || step.who === "hamaca" || step.who === "cerveza" || step.who === "lechuga" || step.who === "guardia") {
      activeSpeechNpc = true;
      const el = speechFemale;
      let wx = 405, wy = 320;
      if (step.who === "garrapata") {
        wx = state.garrapataBribed ? GARRAPATA_NPC.idleX : GARRAPATA_NPC.scrubX;
        wy = state.garrapataBribed ? GARRAPATA_NPC.idleY - 175 : GARRAPATA_NPC.scrubY - 138;
        SFX.speakGarrapata();
      } else if (step.who === "pourata") {
        wx = POURATA_NPC.x;
        wy = POURATA_NPC.y - 190;
        SFX.speakPourata();
      } else if (step.who === "hamaca") {
        wx = HAMMOCK_NPC.x - 10;
        wy = HAMMOCK_NPC.y - 72;
        if (step.isSneeze) SFX.sneeze();
        else if (state.hammockAwake) SFX.speakPaco();
        else SFX.snore();
      } else if (step.who === "cerveza") {
        wx = BODEGA_NPCS.cerveza.x + 64;
        wy = BODEGA_NPCS.cerveza.y - 4;
        SFX.speakCerveza();
      } else if (step.who === "lechuga") {
        wx = BODEGA_NPCS.lechuga.x + 88;
        wy = BODEGA_NPCS.lechuga.y - 4;
        SFX.speakLechuga();
      } else if (step.who === "guardia") {
        wx = state.guardX;
        wy = state.guardY - 246;
        SFX.speakGuard();
      } else {
        wx = 714;
        wy = 128;
        SFX.parrotSquawk();
      }
      el.textContent = step.text;
      const pctX = Math.max(18, Math.min(82, ((wx - state.cameraX) / VIEW_W) * 100));
      const pctY = Math.max(15, Math.min(84, (wy / H) * 100));
      el.style.left = pctX.toFixed(2) + "%";
      el.style.top = pctY.toFixed(2) + "%";
      el.style.display = "block";
      skipHint.style.display = "block";
    } else {
      activeSpeechNpc = false;
      const speaker = state.chars[step.who];
      const el = step.who === "female" ? speechFemale : speechMale;
      el.textContent = step.text;
      positionSpeechOver(el, speaker);
      el.style.display = "block";
      skipHint.style.display = "block";

      if (step.who === "female") {
        speaker.hearBounce = 0.24;
        SFX.speakFemale();
      } else {
        SFX.speakMale();
      }
    }

    const ms = Math.max(step.duration || 0, calcSpeechDuration(step.text));
    await new Promise((resolve) => {
      activeSkipResolve = resolve;
      sequenceTimer = setTimeout(() => {
        activeSkipResolve = null;
        resolve();
      }, ms);
    });
  }

  activeSpeechNpc = false;
  hideSpeeches();
  state.isBusy = false;
  if (onComplete) onComplete();
}

