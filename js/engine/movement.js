/* =========================================================
   CAMINATA NATURAL, SEGUIMIENTO, IDLE Y CÁMARA SUAVE
   ========================================================= */

const clickRipples = [];

// Mantiene a los piratas sobre la cubierta transitable evitando el hueco de las escaleras, barril, cofre y caja derecha
function clampToDeck(x, y) {
  if (state.scene === "cabin") {
    let cx = Math.max(135, Math.min(1400, x));
    let minY = 384;
    let maxY = 516;
    if (cx > 690 && cx < 980) {
      // Caminar delante de la mesa del capitán
      minY = 416;
    } else if (cx >= 1030) {
      // Caminar delante de la cama con peluches y marionetas
      minY = 446;
    }
    if (cx < 215) {
      // Pie de la escalera de madera a la izquierda
      minY = 412;
    }
    return { x: cx, y: Math.max(minY, Math.min(maxY, y)) };
  }

  if (state.scene === "popa") {
    let cx = Math.max(145, Math.min(885, x));
    let minY = 330;
    let maxY = 518;
    if (cx > 495 && cx < 818) {
      // Evitar el hueco de las escaleras a la bodega
      minY = 424;
    }
    return { x: cx, y: Math.max(minY, Math.min(maxY, y)) };
  }

  if (state.scene === "bodega") {
    let cx = Math.max(165, Math.min(865, x));
    let minY = 412;
    let maxY = 522;
    if (cx > 450 && cx < 795) {
      // Caminar delante de la mesa de los grumetillos
      minY = 448;
    }
    return { x: cx, y: Math.max(minY, Math.min(maxY, y)) };
  }

  if (state.scene === "calavera") {
    // Mientras el pirata de la fregona custodia la Puerta de la Calavera, no se puede pasar de x=655
    const maxX = state.guardMopping ? 810 : 655;
    let cx = Math.max(135, Math.min(maxX, x));
    let minY = 392;
    let maxY = 516;
    return { x: cx, y: Math.max(minY, Math.min(maxY, y)) };
  }

  let cx = Math.max(118, Math.min(1452, x));
  let minY = 358;
  let maxY = 518;

  if (cx < 454) {
    // Pasillo de cubierta justo delante de la escotilla de las escaleras
    minY = 502;
    maxY = 524;
  } else if (cx < 546) {
    // Zona abierta entre las escaleras y el barril
    minY = 392;
  } else if (cx < 782) {
    // Frente al barril y el cofre
    minY = 426;
  } else if (cx > 1280) {
    // Escalones hacia el timón
    minY = 342;
  }

  if (cx > 1328) {
    // Evitar la caja derecha del catalejo
    maxY = 426;
  }

  return { x: cx, y: Math.max(minY, Math.min(maxY, y)) };
}

function commandLeaderWalk(rawWorldX, rawWorldY, onArrive = null, showRipple = true, followBehind = true) {
  const leader = getActiveChar();
  const follower = getFollowerChar();
  const dest = clampToDeck(rawWorldX, rawWorldY);
  const dx = dest.x - leader.x;
  const dy = dest.y - leader.y;
  const dist = Math.hypot(dx, dy);

  if (showRipple) {
    clickRipples.push({ x: dest.x, y: dest.y, life: 22, maxLife: 22 });
  }

  if (dist < 6) {
    leader.moving = false;
    leader.speedCur = 0;
    leader.onArrive = null;
    if (onArrive) onArrive();
    return;
  }

  leader.tx = dest.x;
  leader.ty = dest.y;
  leader.moving = true;
  leader.onArrive = onArrive;
  if (Math.abs(dx) > 2) leader.facing = dx >= 0 ? 1 : -1;

  // El acompañante (o ambos protagonistas cuando un miembro de la tripulación lidera) sigue detrás
  const isCrewLeader = (state.activeCrewId === "garrapata" && state.garrapataJoined) || (state.activeCrewId === "paco" && state.pacoJoined) || (state.activeCrewId === "pourata" && state.pourataJoined) || (state.activeCrewId === "pirarti" && state.pirartiJoined) || (state.activeCrewId === "cesar" && state.cesarJoined) || (state.activeCrewId === "swordmaster" && state.swordMasterJoined) || (state.activeCrewId === "piratux" && state.piratuxJoined);
  if (isCrewLeader) {
    if (followBehind) {
      state.leaderTrail = [{ x: leader.x, y: leader.y }];
      const len = dist || 1;
      const followList = [
        { ch: state.chars.male, off: 88, dyOff: 0 },
        { ch: state.chars.female, off: 162, dyOff: -6 }
      ];
      followList.forEach(({ ch, off, dyOff }) => {
        if (ch.fallenTimer > 0 || ch.recoverTimer > 0) return;
        let behind = clampToDeck(dest.x - (dx / len) * off, dest.y - (dy / len) * (off * 0.38) + dyOff);
        if (Math.hypot(behind.x - dest.x, behind.y - dest.y) < 56) {
          const side = dest.x > WORLD_W / 2 ? -1 : 1;
          behind = clampToDeck(dest.x + side * off, dest.y + dyOff);
        }
        ch.tx = behind.x;
        ch.ty = behind.y;
        if (!ch.moving) ch.followDelay = off > 100 ? 0.24 : 0.12;
        ch.moving = true;
      });
    }
    return;
  }

  if (followBehind && follower.fallenTimer <= 0 && follower.recoverTimer <= 0) {
    state.leaderTrail = [{ x: leader.x, y: leader.y }];
    const len = dist || 1;
    const offset = 94;
    let behind = clampToDeck(dest.x - (dx / len) * offset, dest.y - (dy / len) * (offset * 0.4));
    if (Math.hypot(behind.x - dest.x, behind.y - dest.y) < 62) {
      const side = dest.x > WORLD_W / 2 ? -1 : 1;
      behind = clampToDeck(dest.x + side * 94, dest.y - 6);
    }
    follower.tx = behind.x;
    follower.ty = behind.y;
    if (!follower.moving) follower.followDelay = 0.14;
    follower.moving = true;
  }
}

function stepCharacterKinematics(c, targetX, targetY, maxSpeed, dt, playFootsteps) {
  const dx = targetX - c.x;
  const dy = targetY - c.y;
  const dist = Math.hypot(dx, dy);

  if (dist < 2.5) {
    c.x = targetX;
    c.y = targetY;
    c.speedCur = 0;
    c.moving = false;
    c.lastFootFrame = -1;
    return true;
  }

  const slowRadius = 44;
  const desiredSpeed = dist < slowRadius
    ? Math.max(48, maxSpeed * (dist / slowRadius))
    : maxSpeed;

  const accel = 760;
  if (c.speedCur < desiredSpeed) c.speedCur = Math.min(desiredSpeed, c.speedCur + accel * dt);
  else c.speedCur = Math.max(desiredSpeed, c.speedCur - accel * 1.15 * dt);

  const move = Math.min(dist, c.speedCur * dt);
  c.x += (dx / dist) * move;
  c.y += (dy / dist) * move;
  if (Math.abs(dx) > 1.5) c.facing = dx >= 0 ? 1 : -1;

  c.strideDist += move;
  const frame = Math.floor(c.strideDist / 34) % 4;
  if (playFootsteps && frame !== c.lastFootFrame && (frame === 0 || frame === 2)) {
    SFX.step();
  }
  c.lastFootFrame = frame;
  return false;
}

// Animaciones de inactividad (cuando no se mueve el ratón):
// - Pirata: saca un espejo del bolsillo y se peina, o saca una lima de uñas y se lima las uñas (alternativamente)
// - Capitán: usa el pollo de goma como si fuese una guitarra
const idleNotes = [];
const burnSparks = [];
let idleInactivitySec = 0;
let femaleIdleMode = "none";       // "none" | "mirror" | "nails"
let femaleIdleNext = "mirror";     // se mantiene en "mirror" (espejo + pelo)
let femaleIdleTimer = 0;
let femaleIdleElapsed = 0;
const FEMALE_IDLE_DUR = 7.4;
let maleIdleMode = "none";         // "none" | "guitar" | "rum"
let maleIdleTimer = 0;
let maleIdleElapsed = 0;
const MALE_IDLE_DUR = 6.2;
let idleNoteSpawnAcc = 0;

function resetIdleAnims() {
  idleInactivitySec = 0;
  femaleIdleMode = "none";
  femaleIdleTimer = 0;
  femaleIdleElapsed = 0;
  maleIdleMode = "none";
  maleIdleTimer = 0;
  maleIdleElapsed = 0;
}

function updateCharactersAndCamera(dt) {
  const leader = getActiveChar();
  const follower = getFollowerChar();

  Object.values(state.chars).forEach((c) => {
    if (c.sobTimer > 0) c.sobTimer = Math.max(0, c.sobTimer - dt);
    if (c.kickTimer > 0) c.kickTimer = Math.max(0, c.kickTimer - dt);
    if (c.hitHop > 0) c.hitHop = Math.max(0, c.hitHop - dt);
    if (c.hearBounce > 0) c.hearBounce = Math.max(0, c.hearBounce - dt);
    if (c.rumDrinkTimer > 0) c.rumDrinkTimer = Math.max(0, c.rumDrinkTimer - dt);
    if (c.recoverTimer > 0) c.recoverTimer = Math.max(0, c.recoverTimer - dt);
    if (c.fallenTimer > 0) {
      c.fallenTimer = Math.max(0, c.fallenTimer - dt);
      if (c.fallenTimer === 0) {
        c.rumFaintActive = false;
        c.recoverTimer = 0.55; // animación suave de reincorporarse
      }
    }
  });

  if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - dt);
  if (state.crestPopupTimer > 0) state.crestPopupTimer = Math.max(0, state.crestPopupTimer - dt);
  if (state.coinPopupTimer > 0) state.coinPopupTimer = Math.max(0, state.coinPopupTimer - dt);

  // Actualizar animaciones de inactividad cuando no se mueve el ratón ni hay diálogo/overlay abierto
  const fChar = state.chars.female;
  const mChar = state.chars.male;
  const isRoomMoving =
    (typeof lechuckRoomActors !== "undefined" && Array.isArray(lechuckRoomActors) && lechuckRoomActors.some((a) => a.moving)) ||
    (typeof tronoLechuckActors !== "undefined" && Array.isArray(tronoLechuckActors) && tronoLechuckActors.some((a) => a.moving)) ||
    (typeof cofaMastilActors !== "undefined" && Array.isArray(cofaMastilActors) && cofaMastilActors.some((a) => a.moving));
  const isGameCalm =
    !state.isBusy &&
    !state.dialogueOpen &&
    !leader.moving &&
    !follower.moving &&
    !isRoomMoving &&
    fChar.kickTimer <= 0 &&
    mChar.fallenTimer <= 0 &&
    mChar.recoverTimer <= 0 &&
    (mChar.rumDrinkTimer || 0) <= 0 &&
    mChar.sobTimer <= 0 &&
    typeof introPhase !== "undefined" && introPhase === "game" &&
    !pourataOverlay.classList.contains("visible") &&
    !spyglassActive;

  if (!isGameCalm) {
    resetIdleAnims();
  } else {
    idleInactivitySec += dt;
    if (idleInactivitySec >= 2.2) {
      // Pirata: saca del bolsillo un espejo dorado y se toca/alisa el pelo
      if (femaleIdleMode !== "none") {
        femaleIdleElapsed += dt;
      }
      femaleIdleTimer -= dt;
      if (femaleIdleTimer <= 0) {
        if (femaleIdleMode === "none") {
          femaleIdleMode = "mirror";
          femaleIdleTimer = FEMALE_IDLE_DUR;
          femaleIdleElapsed = 0;
        } else {
          femaleIdleMode = "none";
          femaleIdleTimer = 1.2;
          femaleIdleElapsed = 0;
        }
      }
      // Capitán: si ya se cogió la botella de ron, bebe de ella; si no, toca el pollo de goma como guitarra
      if (maleIdleMode !== "none") {
        maleIdleElapsed += dt;
      }
      maleIdleTimer -= dt;
      if (maleIdleTimer <= 0) {
        if (maleIdleMode === "none") {
          maleIdleMode = state.taken.botella_ron ? "rum" : "guitar";
          maleIdleTimer = MALE_IDLE_DUR;
          maleIdleElapsed = 0;
        } else {
          maleIdleMode = "none";
          maleIdleTimer = 1.3;
          maleIdleElapsed = 0;
        }
      } else if (state.taken.botella_ron && maleIdleMode === "guitar") {
        maleIdleMode = "rum";
        maleIdleTimer = MALE_IDLE_DUR;
        maleIdleElapsed = 0;
      }
      if (maleIdleMode === "guitar") {
        idleNoteSpawnAcc += dt;
        if (idleNoteSpawnAcc >= 0.42) {
          idleNoteSpawnAcc = 0;
          const scM = scaleForY(mChar.y);
          idleNotes.push({
            x: mChar.x + mChar.facing * 26 * scM + (Math.random() - 0.5) * 14,
            y: mChar.y - 134 * scM,
            vx: mChar.facing * (0.28 + Math.random() * 0.35),
            vy: -0.75 - Math.random() * 0.45,
            glyph: Math.random() < 0.5 ? "♪" : "♫",
            color: Math.random() < 0.55 ? "#ffe26a" : "#78ecff",
            life: 52,
            maxLife: 52
          });
        }
      }
    }
  }

  // 1. Movimiento del líder
  if (leader.moving && leader.fallenTimer <= 0) {
    const arrived = stepCharacterKinematics(leader, leader.tx, leader.ty, 192, dt, true);

    const last = state.leaderTrail[state.leaderTrail.length - 1];
    if (!last || Math.hypot(leader.x - last.x, leader.y - last.y) >= 16) {
      state.leaderTrail.push({ x: leader.x, y: leader.y });
      if (state.leaderTrail.length > 55) state.leaderTrail.shift();
    }

    if (arrived) {
      const cb = leader.onArrive;
      leader.onArrive = null;
      if (cb) cb();
    }
  }

  // Temporizadores de baile y susto de Pirata Paco
  if (state.pacoChar) {
    if (state.pacoChar.danceTimer > 0) state.pacoChar.danceTimer = Math.max(0, state.pacoChar.danceTimer - dt);
    if (state.pacoChar.scareTimer > 0) state.pacoChar.scareTimer = Math.max(0, state.pacoChar.scareTimer - dt);
  }
  if (state.pirartiChar && state.pirartiChar.eatTimer > 0) {
    state.pirartiChar.eatTimer = Math.max(0, state.pirartiChar.eatTimer - dt);
  }
  if (state.cesarChar && state.cesarChar.drinkTimer > 0) {
    state.cesarChar.drinkTimer = Math.max(0, state.cesarChar.drinkTimer - dt);
  }
  if (state.swordMasterChar) {
    if (state.swordMasterChar.boardGameTimer > 0) {
      state.swordMasterChar.boardGameTimer = Math.max(0, state.swordMasterChar.boardGameTimer - dt);
    }
    if (state.swordMasterChar.volleyTimer > 0) {
      state.swordMasterChar.volleyTimer = Math.max(0, state.swordMasterChar.volleyTimer - dt);
    }
  }
  if (state.piratuxChar) {
    if (state.piratuxChar.weightsTimer > 0) {
      state.piratuxChar.weightsTimer = Math.max(0, state.piratuxChar.weightsTimer - dt);
    }
    if (state.piratuxChar.photoTimer > 0) {
      state.piratuxChar.photoTimer = Math.max(0, state.piratuxChar.photoTimer - dt);
    }
  }

  // 2. Movimiento natural de los acompañantes detrás del líder
  const isCrewLeaderActive = (state.activeCrewId === "garrapata" && state.garrapataJoined) || (state.activeCrewId === "paco" && state.pacoJoined) || (state.activeCrewId === "pourata" && state.pourataJoined) || (state.activeCrewId === "pirarti" && state.pirartiJoined) || (state.activeCrewId === "cesar" && state.cesarJoined) || (state.activeCrewId === "swordmaster" && state.swordMasterJoined) || (state.activeCrewId === "piratux" && state.piratuxJoined);
  const followersToStep = isCrewLeaderActive
    ? [state.chars.male, state.chars.female]
    : [follower];

  followersToStep.forEach((fl) => {
    if (fl.moving && fl.fallenTimer <= 0 && fl.recoverTimer <= 0) {
      if (fl.followDelay > 0) {
        fl.followDelay = Math.max(0, fl.followDelay - dt);
      } else {
        let goalX = fl.tx;
        let goalY = fl.ty;
        const distToLeader = Math.hypot(leader.x - fl.x, leader.y - fl.y);

        if (!isCrewLeaderActive && leader.moving && state.leaderTrail.length > 0 && distToLeader > 92) {
          while (
            state.leaderTrail.length > 1 &&
            Math.hypot(state.leaderTrail[0].x - fl.x, state.leaderTrail[0].y - fl.y) < 26
          ) {
            state.leaderTrail.shift();
          }
          const clampedWp = clampToDeck(state.leaderTrail[0].x, state.leaderTrail[0].y);
          goalX = clampedWp.x;
          goalY = clampedWp.y;
        }

        const followSpeed = distToLeader > 165 ? 188 : 162;
        const reached = stepCharacterKinematics(fl, goalX, goalY, followSpeed, dt, false);

        if (reached) {
          if (!leader.moving) {
            fl.moving = false;
            fl.speedCur = 0;
            fl.facing = leader.x >= fl.x ? 1 : -1;
          } else {
            fl.moving = true;
          }
        }
      }
    }
  });

  // 2b. Desplazamiento del Pirata de la Fregona hacia el charco de lágrimas en el pasillo de la calavera
  if (state.scene === "calavera" && state.guardMopping) {
    const dx = state.guardTargetX - state.guardX;
    const dy = state.guardTargetY - state.guardY;
    const dist = Math.hypot(dx, dy);
    if (dist > 3) {
      const spd = 135 * dt;
      const ratio = Math.min(1, spd / dist);
      state.guardX += dx * ratio;
      state.guardY += dy * ratio;
    } else {
      state.guardX = state.guardTargetX;
      state.guardY = state.guardTargetY;
    }
  }

  // 3. Cámara panorámica horizontal (en Cubierta y en Habitación del Capitán; Popa, Bodega y Calavera son vistas fijas 960x540)
  if (state.scene === "bodega" || state.scene === "calavera") {
    state.cameraX = 0;
    panLeftBtn.style.display = "none";
    panRightBtn.style.display = "none";
    if (panUpBtn) panUpBtn.style.display = "none";
  } else if (state.scene === "popa") {
    state.cameraX = 0;
    panLeftBtn.style.display = "none";
    panRightBtn.textContent = "Cubierta ▸";
    panRightBtn.style.display = "flex";
    if (panUpBtn) panUpBtn.style.display = "none";
  } else if (state.scene === "cabin") {
    const desiredCamX = Math.max(0, Math.min(MAX_CAM_X, leader.x - VIEW_W * 0.5));
    const camDiff = desiredCamX - state.cameraX;
    if (Math.abs(camDiff) > 2) {
      state.cameraX += camDiff * Math.min(1, dt * 4.8);
    }
    panLeftBtn.textContent = "◂ Escritorio";
    panLeftBtn.style.display = state.cameraX > 42 ? "flex" : "none";
    panRightBtn.textContent = "Cama ▸";
    panRightBtn.style.display = state.cameraX < MAX_CAM_X - 42 ? "flex" : "none";
    if (panUpBtn) panUpBtn.style.display = "none";
  } else {
    const desiredCamX = Math.max(0, Math.min(MAX_CAM_X, leader.x - VIEW_W * 0.5));
    const camDiff = desiredCamX - state.cameraX;
    if (Math.abs(camDiff) > 2) {
      state.cameraX += camDiff * Math.min(1, dt * 4.8);
    }
    if (state.cameraX <= 120) {
      panLeftBtn.textContent = "◂ Ir a Popa";
      panLeftBtn.style.display = "flex";
    } else {
      panLeftBtn.textContent = "◂ Escaleras / Popa";
      panLeftBtn.style.display = "flex";
    }
    panRightBtn.textContent = "Timón ▸";
    panRightBtn.style.display = state.cameraX < MAX_CAM_X - 36 ? "flex" : "none";
    if (panUpBtn) {
      panUpBtn.textContent = "▴ Subir a la cofa";
      panUpBtn.style.display = "flex";
    }
  }

  // Globos de diálogo sincronizados
  if (speechMale.style.display === "block") positionSpeechOver(speechMale, state.chars.male);
  if (speechFemale.style.display === "block" && !activeSpeechNpc) positionSpeechOver(speechFemale, state.chars.female);
}

