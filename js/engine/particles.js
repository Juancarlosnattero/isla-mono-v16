/* =========================================================
   PARTÍCULAS FX (LÁGRIMAS, IMPACTOS, DESTELLOS Y GAVIOTAS)
   ========================================================= */

import { SPRITE_META } from "../config/assets.js";
import { scaleForY } from "../config/world.js";
import { SFX } from "../core/audio.js";
import { runSequence, showToast } from "../core/speech.js";
import { state } from "../core/state.js";

export const tears = [];
export const splashes = [];
export const sparkles = [];
export const puddles = [];
export const kickBursts = [];

export const seagulls = [
  { x: 180, y: 54, vx: 0.42, phase: 0, scale: 1.9 },
  { x: 780, y: 40, vx: -0.34, phase: 2.1, scale: 1.6 },
  { x: 1280, y: 62, vx: -0.28, phase: 1.0, scale: 1.5 }
];

export const waterGlints = [
  { x: 180, y: 298, p: 0.6 }, { x: 320, y: 310, p: 1.8 }, { x: 470, y: 294, p: 2.9 },
  { x: 800, y: 295, p: 0.1 }, { x: 848, y: 306, p: 1.4 }, { x: 902, y: 298, p: 2.6 },
  { x: 970, y: 312, p: 0.8 }, { x: 1028, y: 300, p: 1.9 }, { x: 1175, y: 308, p: 3.0 },
  { x: 1228, y: 296, p: 1.2 }, { x: 1345, y: 294, p: 2.3 }
];

export function spawnCryBurst(intensity = 22, fromFallen = false) {
  const m = state.chars.male;
  m.sobTimer = 1.4;
  SFX.cry();

  for (let i = 0; i < intensity; i++) {
    setTimeout(() => {
      const curSc = scaleForY(m.y);
      let e1, e2, curEyeY;
      if (fromFallen || m.fallenTimer > 0) {
        const fw = SPRITE_META.male.fallenW * curSc;
        const fh = SPRITE_META.male.fallenH * curSc;
        // Ojos del sprite caído (aprox. x: 38%-46%, y: 28% desde arriba)
        curEyeY = m.y - fh + fh * 0.29;
        e1 = m.x - fw * 0.10;
        e2 = m.x - fw * 0.02;
      } else {
        const curW = SPRITE_META.male.idleW * curSc;
        const curH = SPRITE_META.male.idleH * curSc;
        curEyeY = m.y - curH + curH * 0.175;
        e1 = m.x + (m.facing === 1 ? -0.14 : 0.14) * curW;
        e2 = m.x + (m.facing === 1 ? -0.04 : 0.04) * curW;
      }
      const isLeft = i % 2 === 0;
      tears.push({
        x: (isLeft ? e1 : e2) + (Math.random() * 3 - 1.5),
        y: curEyeY,
        vx: (isLeft ? -0.9 : 0.9) + (Math.random() * 0.7 - 0.35),
        vy: -0.7 - Math.random() * 0.7,
        size: Math.max(3, Math.round(4.5 * curSc)),
        floorY: m.y + (Math.random() * 6 - 3)
      });
    }, i * 70);
  }

  const px = m.x + (fromFallen ? 8 : 0);
  const py = m.y + 4;
  const existing = puddles.find((pd) => Math.hypot(pd.x - px, pd.y - py) < 52);
  if (existing) {
    existing.level = Math.min(1, existing.level + 0.42);
    existing.persist = true;
  } else {
    puddles.push({ x: px, y: py, level: 0.82, persist: true });
  }
}

// Si lloramos (con Llorar o tras una patada) frente al Pirata de la fregona en el pasillo de la calavera, va a limpiar el charco
export function checkCalaveraGuardMopTrigger() {
  if (state.scene !== "calavera" || state.guardMopping) return;
  const m = state.chars.male;
  const px = Math.max(255, Math.min(550, m.x));
  const py = Math.max(422, Math.min(486, m.y + 4));
  state.guardMopping = true;
  state.guardPuddleX = px;
  state.guardPuddleY = py;
  state.guardTargetX = px + 58;
  state.guardTargetY = py + 4;

  // Asegurar un charco bien visible exactamente donde limpiará
  const near = puddles.find((pd) => Math.hypot(pd.x - px, pd.y - py) < 60);
  if (near) {
    near.x = px;
    near.y = py;
    near.level = 0.95;
    near.persist = true;
  } else {
    puddles.push({ x: px, y: py, level: 0.95, persist: true });
  }

  SFX.mopSwish();
  runSequence([
    {
      who: "guardia",
      text: "¡NOOO! ¡MI SUELO SECO! ¡HABÉIS FORMADO UN CHARCO DE LÁGRIMAS! ¡Voy a fregarlo ahora mismo!",
      duration: 3100
    },
    {
      who: state.activeId,
      text: "¡Toma ya! Está obsesionado limpiando el charco... ¡la Puerta de la Calavera ha quedado libre!",
      duration: 2700
    }
  ], () => {
    showToast("★ ¡Paso libre! El pirata limpia el charco: ya puedes abrir la Puerta de la Calavera con la llave de Paco ★");
  });
}

export function spawnKickFX(wx, wy, word = "¡ZAS!", strong = true) {
  if (strong) state.screenShake = 0.26;
  kickBursts.push({ x: wx, y: wy, word, life: 32, maxLife: 32 });
  for (let i = 0; i < 16; i++) {
    const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.3;
    const spd = 1.7 + Math.random() * 3.2;
    sparkles.push({
      x: wx, y: wy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 0.8,
      life: 18 + Math.random() * 14,
      maxLife: 32,
      color: i % 3 === 0 ? "#ff5252" : (i % 3 === 1 ? "#ffe066" : "#ffffff")
    });
  }
}

export function spawnPickupSparkles(wx, wy, atletiColors = false) {
  for (let i = 0; i < 22; i++) {
    const ang = (Math.PI * 2 * i) / 22 + Math.random() * 0.3;
    const spd = 1.3 + Math.random() * 2.6;
    const palette = atletiColors
      ? ["#e53935", "#ffffff", "#2a52a8", "#ffe066"]
      : ["#ffe46b", "#ffffff"];
    sparkles.push({
      x: wx, y: wy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 1.4,
      life: 34 + Math.random() * 18,
      maxLife: 52,
      color: palette[i % palette.length]
    });
  }
}

