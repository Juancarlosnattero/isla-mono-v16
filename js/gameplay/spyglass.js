/* =========================================================
   CATALEJO Y OJO DE BUEY ANIMADOS A 60 FPS
   ========================================================= */

import { images } from "../config/assets.js";
import { CABIN_HOTSPOTS } from "../config/world.js";
import { SFX } from "../core/audio.js";
import {
  skipHint,
  spyglassBadge,
  spyglassCanvas,
  spyglassCaption,
  spyglassCtx,
  spyglassOverlay,
} from "../core/dom.js";
import { cancelSequence, runSequence } from "../core/speech.js";
import { getActiveChar, getFollowerChar, state } from "../core/state.js";
import { commandLeaderWalk } from "../engine/movement.js";
import { clearOverlayTimers, closeDialogue, waitOverlayMs } from "./dialogues.js";
import { clearSelectedItem, highlightVerbButton, updateStatus } from "./scumm.js";

export let spyglassActive = false;
export let spyglassMode = "wave"; // "wave" | "distracted" | "porthole"
export let spyglassStartTime = 0;
export let spyBlinkTimer = 1.8;
export let spyBlinkProgress = 0;
export let spyNotes = [];
export let spyNoteSpawnTimer = 0;

export function renderSpyglassView(dt, now) {
  const S = spyglassCanvas.width;
  const elapsed = Math.max(0, (now - spyglassStartTime) / 1000);

  // MODO OJO DE BUEY DEL CAMAROTE: muestra la isla de la introducción con vaivén marino y antorchas vivas
  if (spyglassMode === "porthole") {
    const img = images.portholeIsland;
    const focusT = Math.min(1, elapsed / 0.55);
    const focusEase = 1 - Math.pow(1 - focusT, 3);
    const bobY = Math.sin(elapsed * 1.15) * 3.0;
    const swayX = Math.cos(elapsed * 0.72) * 2.4;
    const roll = Math.sin(elapsed * 0.65) * 0.010;
    const zoom = 1.24 - 0.05 * focusEase;

    spyglassCtx.save();
    spyglassCtx.clearRect(0, 0, S, S);
    spyglassCtx.imageSmoothingEnabled = true;
    spyglassCtx.imageSmoothingQuality = "high";

    spyglassCtx.translate(S * 0.5 + swayX, S * 0.5 + bobY);
    spyglassCtx.rotate(roll);
    spyglassCtx.scale(zoom, zoom);
    spyglassCtx.translate(-S * 0.5, -S * 0.5);

    if (img && img.complete && img.naturalWidth > 0) {
      spyglassCtx.drawImage(img, 0, 0, S, S);
    }

    // Parpadeo vivo de las antorchas de las torres y reflejo lunar en el agua
    const flick1 = 0.22 + 0.10 * Math.sin(elapsed * 7.2);
    const flick2 = 0.22 + 0.10 * Math.cos(elapsed * 6.4 + 1.1);
    const drawTorch = (tx, ty, fl) => {
      const g = spyglassCtx.createRadialGradient(tx, ty, 2, tx, ty, S * 0.07);
      g.addColorStop(0, `rgba(255, 224, 128, ${fl.toFixed(2)})`);
      g.addColorStop(1, "rgba(255, 130, 30, 0)");
      spyglassCtx.save();
      spyglassCtx.globalCompositeOperation = "screen";
      spyglassCtx.fillStyle = g;
      spyglassCtx.beginPath();
      spyglassCtx.arc(tx, ty, S * 0.07, 0, Math.PI * 2);
      spyglassCtx.fill();
      spyglassCtx.restore();
    };
    drawTorch(S * 0.18, S * 0.47, flick1);
    drawTorch(S * 0.785, S * 0.48, flick2);

    // Brillos suaves en el agua bajo la luna
    spyglassCtx.save();
    spyglassCtx.globalCompositeOperation = "screen";
    for (let i = 0; i < 6; i++) {
      const sy = S * (0.64 + i * 0.042);
      const sx = S * 0.58 + Math.sin(elapsed * 2.2 + i * 1.4) * (10 + i * 2);
      const a = 0.12 + 0.09 * Math.sin(elapsed * 3.6 + i * 1.9);
      spyglassCtx.fillStyle = `rgba(210, 238, 255, ${a.toFixed(2)})`;
      spyglassCtx.fillRect(sx - 18 - i * 3, sy, 36 + i * 6, 2.2);
    }
    spyglassCtx.restore();

    spyglassCtx.restore();
    return;
  }

  // Parpadeo natural periódico
  spyBlinkTimer -= dt;
  if (spyBlinkTimer <= 0) {
    spyBlinkProgress = 1.0;
    spyBlinkTimer = 2.2 + Math.random() * 2.0;
  }
  if (spyBlinkProgress > 0) {
    spyBlinkProgress = Math.max(0, spyBlinkProgress - dt * 6.8);
  }
  const blinkAmt = spyBlinkProgress > 0 ? Math.sin(spyBlinkProgress * Math.PI) : 0;

  // Enfoque óptico suave inicial (sin saltos ni desenfoque artificial) + pulso natural en mano + balanceo del barco
  const focusT = Math.min(1, elapsed / 0.65);
  const focusEase = 1 - Math.pow(1 - focusT, 3);
  const baseZoom = 1.13 - 0.085 * focusEase + Math.sin(elapsed * 1.35) * 0.007;
  const panInX = (spyglassMode === "wave" ? -14 : 16) * (1 - focusEase);
  const panInY = (spyglassMode === "wave" ? 9 : -8) * (1 - focusEase);
  const driftX = Math.sin(elapsed * 0.92) * 4.2 + Math.sin(elapsed * 2.05) * 1.5;
  const driftY = Math.cos(elapsed * 0.74) * 3.4 + Math.sin(elapsed * 1.62) * 1.2;
  const roll = Math.sin(elapsed * 0.58) * 0.011;

  spyglassCtx.save();
  spyglassCtx.clearRect(0, 0, S, S);
  spyglassCtx.imageSmoothingEnabled = true;
  spyglassCtx.imageSmoothingQuality = "high";

  // Aplicar pulso natural del catalejo centrado
  spyglassCtx.translate(S * 0.5 + panInX + driftX, S * 0.5 + panInY + driftY);
  spyglassCtx.rotate(roll);
  spyglassCtx.scale(baseZoom, baseZoom);
  spyglassCtx.translate(-S * 0.5, -S * 0.5);

  if (spyglassMode === "wave") {
    // MODO CHICO -> VE A LA PIRATA SALUDANDO DE VERDAD CON LA MANO
    const bg = images.spyFemaleBg;
    const hand = images.spyFemaleHand;
    if (bg && bg.complete && bg.naturalWidth > 0) {
      spyglassCtx.drawImage(bg, 0, 0, S, S);
    }

    // Animación natural de la mano saludando pivoteando en la muñeca (135, 326 en 600x600)
    if (hand && hand.complete && hand.naturalWidth > 0) {
      const waveRamp = Math.min(1, Math.max(0, (elapsed - 0.25) / 0.45));
      const wt = Math.max(0, elapsed - 0.25);
      // Oscilación orgánica de saludo de muñeca (~±12°)
      const waveAngle = (Math.sin(wt * 5.8) * 0.195 + Math.sin(wt * 11.6) * 0.022) * waveRamp;
      const wristX = (135 / 600) * S;
      const wristY = (326 / 600) * S;
      const handOffX = (-47 / 600) * S;
      const handOffY = (-140 / 600) * S;
      const handW = (106 / 600) * S;
      const handH = (162 / 600) * S;

      spyglassCtx.save();
      spyglassCtx.translate(wristX, wristY);
      spyglassCtx.rotate(waveAngle);
      spyglassCtx.drawImage(hand, handOffX, handOffY, handW, handH);
      spyglassCtx.restore();
    }

    // Parpadeo natural del ojo visible de la pirata (315, 174 en 600x600)
    if (blinkAmt > 0.03) {
      const ex = (315 / 600) * S;
      const ey = (174 / 600) * S;
      const erx = 12.5 * (S / 600);
      const ery = 7.5 * (S / 600);
      spyglassCtx.save();
      spyglassCtx.beginPath();
      spyglassCtx.ellipse(ex, ey, erx, ery, -0.05, 0, Math.PI * 2);
      spyglassCtx.clip();
      const lidH = ery * 2.2 * blinkAmt;
      spyglassCtx.fillStyle = "rgba(208, 152, 126, 0.94)";
      spyglassCtx.fillRect(ex - erx - 2, ey - ery - 1, erx * 2 + 4, lidH);
      spyglassCtx.strokeStyle = "rgba(44, 22, 16, 0.85)";
      spyglassCtx.lineWidth = 1.6;
      spyglassCtx.beginPath();
      spyglassCtx.moveTo(ex - erx, ey - ery + lidH);
      spyglassCtx.quadraticCurveTo(ex, ey - ery + lidH + 2, ex + erx, ey - ery + lidH);
      spyglassCtx.stroke();
      spyglassCtx.restore();
    }
  } else {
    // MODO CHICA -> VE AL PIRATA DISTRAÍDO MIRANDO A LAS MUSARAÑAS
    const bg = images.spyMale;
    if (bg && bg.complete && bg.naturalWidth > 0) {
      // Respiración leve y ligero desplazamiento de mirada distraída
      const breathScale = 1.0 + Math.sin(elapsed * 1.6) * 0.006;
      spyglassCtx.save();
      spyglassCtx.translate(S * 0.5, S * 0.58);
      spyglassCtx.scale(breathScale, breathScale);
      spyglassCtx.translate(-S * 0.5, -S * 0.58);
      spyglassCtx.drawImage(bg, 0, 0, S, S);
      spyglassCtx.restore();
    }

    // Parpadeo natural en ambos ojos del capitán (232, 142) y (279, 141) en 600x600
    if (blinkAmt > 0.03) {
      const drawMaleLid = (nx, ny) => {
        const ex = nx * S;
        const ey = ny * S;
        const erx = 11.5 * (S / 600);
        const ery = 6.8 * (S / 600);
        spyglassCtx.save();
        spyglassCtx.beginPath();
        spyglassCtx.ellipse(ex, ey, erx, ery, 0, 0, Math.PI * 2);
        spyglassCtx.clip();
        const lidH = ery * 2.2 * blinkAmt;
        spyglassCtx.fillStyle = "rgba(196, 142, 114, 0.94)";
        spyglassCtx.fillRect(ex - erx - 2, ey - ery - 1, erx * 2 + 4, lidH);
        spyglassCtx.strokeStyle = "rgba(38, 22, 16, 0.82)";
        spyglassCtx.lineWidth = 1.5;
        spyglassCtx.beginPath();
        spyglassCtx.moveTo(ex - erx, ey - ery + lidH);
        spyglassCtx.quadraticCurveTo(ex, ey - ery + lidH + 1.8, ex + erx, ey - ery + lidH);
        spyglassCtx.stroke();
        spyglassCtx.restore();
      };
      drawMaleLid(232 / 600, 142 / 600);
      drawMaleLid(279 / 600, 141 / 600);
    }

    // Notas musicales sutiles flotando mientras silba distraído
    spyNoteSpawnTimer -= dt;
    if (spyNoteSpawnTimer <= 0 && elapsed > 0.45) {
      spyNoteSpawnTimer = 0.85 + Math.random() * 0.45;
      spyNotes.push({
        x: S * (0.48 + Math.random() * 0.08),
        y: S * 0.34,
        vy: -26 - Math.random() * 12,
        phase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife: 2.2,
        sym: Math.random() < 0.5 ? "♪" : "♫"
      });
    }
    for (let i = spyNotes.length - 1; i >= 0; i--) {
      const n = spyNotes[i];
      n.life += dt;
      n.y += n.vy * dt;
      const nx = n.x + Math.sin(n.life * 3.0 + n.phase) * 10;
      const alpha = Math.sin(Math.min(1, n.life / n.maxLife) * Math.PI) * 0.85;
      spyglassCtx.save();
      spyglassCtx.globalAlpha = Math.max(0, alpha);
      spyglassCtx.font = "bold 24px Georgia, serif";
      spyglassCtx.fillStyle = "#ffe888";
      spyglassCtx.strokeStyle = "rgba(0,0,0,0.65)";
      spyglassCtx.lineWidth = 3;
      spyglassCtx.strokeText(n.sym, nx, n.y);
      spyglassCtx.fillText(n.sym, nx, n.y);
      spyglassCtx.restore();
      if (n.life >= n.maxLife) spyNotes.splice(i, 1);
    }
  }

  spyglassCtx.restore();
}

export function closeSpyglassOverlay() {
  clearOverlayTimers();
  spyglassActive = false;
  spyNotes = [];
  spyglassOverlay.classList.remove("visible", "mode-wave", "mode-distracted", "mode-porthole");
  spyglassCaption.style.display = "none";
  skipHint.style.display = "none";
  state.isBusy = false;
}

export async function useSpyglassSequence() {
  if (state.isBusy || spyglassActive) return;
  cancelSequence();
  closeDialogue();
  state.verbLocked = false;
  highlightVerbButton("Moverse");

  const userId = state.activeId;
  const active = getActiveChar();
  const other = getFollowerChar();
  active.moving = false;
  active.speedCur = 0;
  active.facing = other.x >= active.x ? 1 : -1;

  state.isBusy = true;
  spyglassActive = true;
  spyglassStartTime = performance.now();
  spyBlinkTimer = 1.4;
  spyBlinkProgress = 0;
  spyNotes = [];
  spyNoteSpawnTimer = 0.55;
  SFX.spyglassOpen();

  // Configurar modo animado natural dentro del círculo negro del catalejo
  if (userId === "male") {
    spyglassMode = "wave";
    spyglassBadge.textContent = "🔭 Catalejo · Enfocando a la Pirata";
  } else {
    spyglassMode = "distracted";
    spyglassBadge.textContent = "🔭 Catalejo · Enfocando al Capitán";
  }

  spyglassOverlay.classList.add("visible");
  renderSpyglassView(0.016, spyglassStartTime);
  skipHint.style.display = "block";

  const showSpyCaption = (text, color = "#ffffff", isFemaleVoice = false) => {
    spyglassCaption.textContent = text;
    spyglassCaption.style.color = color;
    spyglassCaption.style.display = "block";
    if (isFemaleVoice) SFX.speakFemale();
    else SFX.speakMale();
  };

  if (userId === "male") {
    // El pirata mira por el catalejo y la pirata saluda a la cámara
    await waitOverlayMs(650);
    showSpyCaption("¡Holaaaa! 👋 ¡Te veo enfocándome con el catalejo!", "#ffe36e", true);
    await waitOverlayMs(2700);
    showSpyCaption("¡Vaya, me ha pillado mirándola! Mejor guardo el catalejo...", "#ffffff", false);
    await waitOverlayMs(2100);
  } else {
    // La pirata mira por el catalejo y ve al pirata masculino mirando distraído
    await waitOverlayMs(650);
    showSpyCaption("*Mirando distraído a las musarañas con su pollo de goma...*", "#ffffff", false);
    await waitOverlayMs(2700);
    showSpyCaption("Qué despistado... ni se entera de que lo miro. Guardo el catalejo.", "#ffe36e", true);
    await waitOverlayMs(2200);
  }

  SFX.spyglassClose();
  closeSpyglassOverlay();
  updateStatus("");
  runSequence([
    {
      who: userId,
      text: userId === "male" ? "Guardo el catalejo. ¡Menuda sonrisa tiene!" : "Catalejo guardado. Este capitán vive en la parra.",
      duration: 2100
    }
  ]);
}

// Mirar por el ojo de buey del camarote: se ve la isla del vídeo de la introducción
export function lookThroughPortholeSequence() {
  if (state.isBusy || spyglassActive) return;
  const portholeHs = CABIN_HOTSPOTS.find((h) => h.id === "ojo_buey");
  const viewerId = state.activeId;
  commandLeaderWalk(portholeHs.walkTo.x, portholeHs.walkTo.y, async () => {
    cancelSequence();
    closeDialogue();
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = 1;

    state.isBusy = true;
    spyglassActive = true;
    spyglassMode = "porthole";
    spyglassStartTime = performance.now();
    SFX.portholeOpen();

    spyglassBadge.textContent = "⚓ Ojo de buey · Horizonte";
    spyglassOverlay.classList.add("visible", "mode-porthole");
    renderSpyglassView(0.016, spyglassStartTime);
    skipHint.style.display = "block";

    await waitOverlayMs(550);
    spyglassCaption.textContent = "Qué isla tan bonita, espero que sea Melée";
    spyglassCaption.style.color = viewerId === "female" ? "#ffe36e" : "#ffffff";
    spyglassCaption.style.display = "block";
    if (viewerId === "female") SFX.speakFemale();
    else SFX.speakMale();

    await waitOverlayMs(3400);
    closeSpyglassOverlay();
    updateStatus("");
  }, false, true);
}

