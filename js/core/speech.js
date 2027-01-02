/* =========================================================
   GLOBOS DE DIÁLOGO DINÁMICOS, SECUENCIAS Y TOASTS
   ========================================================= */

function positionSpeechOver(el, charObj) {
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

let sequenceTimer = null;
let toastTimer = null;
let activeSkipResolve = null;

function hideSpeeches() {
  speechMale.style.display = "none";
  speechFemale.style.display = "none";
  skipHint.style.display = "none";
}

function cancelSequence() {
  clearTimeout(sequenceTimer);
  sequenceTimer = null;
  activeSkipResolve = null;
  hideSpeeches();
  state.isBusy = false;
}

function advanceSpeechNow() {
  if (activeSkipResolve) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
    const fn = activeSkipResolve;
    activeSkipResolve = null;
    fn();
  }
}

function showToast(text) {
  toastBanner.textContent = text;
  toastBanner.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastBanner.classList.remove("visible");
  }, 2800);
}

let activeSpeechNpc = false;

// Duración de lectura cómoda: las frases largas avanzan más despacio para leerlas bien (siempre saltables con clic)
function calcSpeechDuration(text, minMs = 1550) {
  const len = (text || "").length;
  const base = 1250 + len * 64 + Math.max(0, len - 55) * 34;
  return Math.max(minMs, Math.min(9200, Math.round(base)));
}

async function runSequence(steps, onComplete = null) {
  cancelSequence();
  state.isBusy = true;

  for (const step of steps) {
    if (step.onStart) step.onStart();
    hideSpeeches();

    if (step.who === "garrapata" || step.who === "paco" || step.who === "pourata" || step.who === "pirarti" || step.who === "cesar" || step.who === "swordmaster" || step.who === "piratux" || step.who === "loro" || step.who === "hamaca" || step.who === "cerveza" || step.who === "lechuga" || step.who === "guardia") {
      activeSpeechNpc = true;
      const el = speechFemale;
      let wx = 405, wy = 320;
      if (step.who === "piratux") {
        wx = state.piratuxChar ? state.piratuxChar.x : GUARD_NPC.guardX;
        wy = (state.piratuxChar ? state.piratuxChar.y : GUARD_NPC.guardY) - 210;
        SFX.speakGarrapata();
      } else if (step.who === "garrapata") {
        if (state.activeCrewId === "garrapata" && state.garrapataChar) {
          wx = state.garrapataChar.x;
          wy = state.garrapataChar.y - 190;
        } else {
          wx = state.garrapataBribed ? GARRAPATA_NPC.idleX : GARRAPATA_NPC.scrubX;
          wy = state.garrapataBribed ? GARRAPATA_NPC.idleY - 175 : GARRAPATA_NPC.scrubY - 138;
        }
        SFX.speakGarrapata();
      } else if (step.who === "paco") {
        wx = state.pacoChar ? state.pacoChar.x : HAMMOCK_NPC.x;
        wy = (state.pacoChar ? state.pacoChar.y : HAMMOCK_NPC.walkTo.y) - 194;
        SFX.speakPaco();
      } else if (step.who === "pourata") {
        if (state.activeCrewId === "pourata" && state.pourataChar) {
          wx = state.pourataChar.x;
          wy = state.pourataChar.y - 194;
        } else {
          wx = POURATA_NPC.x;
          wy = POURATA_NPC.y - 190;
        }
        SFX.speakPourata();
      } else if (step.who === "pirarti") {
        if (state.activeCrewId === "pirarti" && state.pirartiChar) {
          wx = state.pirartiChar.x;
          wy = state.pirartiChar.y - 160;
        } else {
          wx = BODEGA_NPCS.lechuga.x + 88;
          wy = BODEGA_NPCS.lechuga.y - 4;
        }
        SFX.speakLechuga();
      } else if (step.who === "cesar") {
        if (state.activeCrewId === "cesar" && state.cesarChar) {
          wx = state.cesarChar.x;
          wy = state.cesarChar.y - 160;
        } else {
          wx = BODEGA_NPCS.cerveza.x + 64;
          wy = BODEGA_NPCS.cerveza.y - 4;
        }
        SFX.speakCerveza();
      } else if (step.who === "swordmaster") {
        wx = state.swordMasterChar ? state.swordMasterChar.x : SWORD_MASTER_NPC.x;
        wy = (state.swordMasterChar ? state.swordMasterChar.y : SWORD_MASTER_NPC.y) - 190;
        SFX.speakFemale();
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
    if (typeof lechuckRoomOpen !== "undefined" && lechuckRoomOpen && typeof showLechuckRoomSpeech === "function") {
      hideSpeeches();
      showLechuckRoomSpeech(step.text, ms);
    }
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

