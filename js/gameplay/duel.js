/* =========================================================
   DUELOS DE ESPADAS E INSULTOS ESTILO MONKEY ISLAND
   ========================================================= */

const DUEL_STARTER_ATTACK = {
  id: "starter_feo",
  insult: "¡Eres feo!",
};

const DUEL_STARTER_DEFENSE = {
  id: "starter_cola",
  comeback: "¡Yo soy cola, tú pegamento!",
};

// Insultos y réplicas clásicos de "El Secreto de Monkey Island" (5 por pirata)
const DUEL_PAIRS = [
  // Repertorio de Pourata
  {
    id: "mi_granjero",
    teacher: "pourata",
    insult: "¡Luchas como un granjero!",
    comeback: "Qué apropiado, tú peleas como una vaca.",
  },
  {
    id: "mi_pincho",
    teacher: "pourata",
    insult: "¡Pronto llevarás mi espada como si fueras un pincho moruno!",
    comeback: "Primero deberías dejar de usarla como un plumero.",
  },
  {
    id: "mi_perro",
    teacher: "pourata",
    insult: "¡Una vez tuve un perro más listo que tú!",
    comeback: "Te habrá enseñado todo lo que sabes.",
  },
  {
    id: "mi_palabras",
    teacher: "pourata",
    insult: "¡No hay palabras para describir lo asqueroso que eres!",
    comeback: "Sí que las hay, solo que nunca las has aprendido.",
  },
  {
    id: "mi_vomitar",
    teacher: "pourata",
    insult: "¡Me das ganas de vomitar!",
    comeback: "Me haces pensar que alguien ya lo ha hecho.",
  },
  // Repertorio de Pirata Garrapata
  {
    id: "mi_simios",
    teacher: "garrapata",
    insult: "¡He hablado con simios más educados que tú!",
    comeback: "Me alegra saber que asististe a tu reunión familiar diaria.",
  },
  {
    id: "mi_sentado",
    teacher: "garrapata",
    insult: "¡No pienso aguantar tu insolencia aquí sentado!",
    comeback: "Ya te están otra vez molestando las almorranas, ¿eh?",
  },
  {
    id: "mi_panuelo",
    teacher: "garrapata",
    insult: "¡Mi pañuelo limpiará tu sangre!",
    comeback: "Ah, ¿ya has obtenido ese trabajo de portero?",
  },
  {
    id: "mi_sangre",
    teacher: "garrapata",
    insult: "¡Nadie me ha sacado sangre jamás, y nadie lo hará!",
    comeback: "¿TAN rápido corres?",
  },
  {
    id: "mi_panales",
    teacher: "garrapata",
    insult: "¿Has dejado ya de usar pañales?",
    comeback: "¿Por qué? ¿Acaso querías pedir uno prestado?",
  },
  // Repertorio de Pirata Paco (3 insultos clásicos de Monkey Island)
  {
    id: "mi_mona",
    teacher: "paco",
    insult: "Eres tan repugnante como una mona marrana.",
    comeback: "¿Es que TANTO me parezco a tu prometida?",
  },
  {
    id: "mi_mendigo",
    teacher: "paco",
    insult: "Tienes los modales de un mendigo.",
    comeback: "Quería asegurarme de que te sintieras a gusto conmigo.",
  },
  {
    id: "mi_soplon",
    teacher: "paco",
    insult: "¡He oído que eres un soplón despreciable!",
    comeback: "Qué pena que nadie haya oído hablar de ti.",
  },
  // Repertorio de Grumete Cesar (2 insultos movidos desde Paco)
  {
    id: "mi_lengua",
    teacher: "cesar",
    insult: "¡Mi lengua es más afilada que cualquier espada!",
    comeback: "Primero deberías dejar de usarla como plumero.",
  },
  {
    id: "mi_cerebro",
    teacher: "cesar",
    insult: "¡Ahora entiendo lo que significan basura y estupidez!",
    comeback: "Me alegra que asistieras a tu reunión familiar.",
  },
  // Repertorio de PirArti (2 insultos nuevos)
  {
    id: "mi_aliento",
    teacher: "pirarti",
    insult: "¡La gente cae a mis pies al verme llegar!",
    comeback: "¿Incluso antes de que huelan tu aliento?",
  },
  {
    id: "mi_lechuga",
    teacher: "pirarti",
    insult: "¡Te haré picadillo como una lechuga iceberg!",
    comeback: "Pues primero tendrás que aprender a sujetar el cuchillo.",
  },
];

const DUEL_FAIL_REPLIES = [
  "¡Ja, ja! ¿Eso es lo mejor que sabes decir?",
  "¡Qué réplica tan floja! ¡Toma estocada!",
  "¡Con ese nivel no asustas ni a un percebe!",
  "¡Buen intento, marinero de agua dulce!",
];

const DUEL_STUMPED_REPLIES = [
  "¿Eh?... ¡Maldición, me has dejado sin palabras!",
  "¡Grrr! ¡No se me ocurre ninguna réplica!",
  "¡Agh! ¡Esa lengua tuya corta más que el acero!",
  "¡Oye, ese insulto no me lo sabía!",
];

let duelActive = false;
let duelSession = null;
let duelWaitTimer = null;
let duelWaitResolve = null;

function ensureDuelState() {
  if (!state.duel) {
    state.duel = {
      knownInsults: ["starter_feo"],
      knownComebacks: ["starter_cola"],
      learnedFromPourata: 0,
      learnedFromGarrapata: 0,
      learnedFromPaco: 0,
      learnedFromPirarti: 0,
      learnedFromCesar: 0,
      winsPourata: 0,
      winsGarrapata: 0,
      winsPaco: 0,
      winsPirarti: 0,
      winsCesar: 0,
      facedPirates: [],
    };
  }
  if (typeof state.duel.learnedFromPaco !== "number") state.duel.learnedFromPaco = 0;
  if (typeof state.duel.winsPaco !== "number") state.duel.winsPaco = 0;
  if (typeof state.duel.learnedFromPirarti !== "number") state.duel.learnedFromPirarti = 0;
  if (typeof state.duel.winsPirarti !== "number") state.duel.winsPirarti = 0;
  if (typeof state.duel.learnedFromCesar !== "number") state.duel.learnedFromCesar = 0;
  if (typeof state.duel.winsCesar !== "number") state.duel.winsCesar = 0;
  if (typeof state.duel.winsSwordMaster !== "number") state.duel.winsSwordMaster = 0;
  if (!Array.isArray(state.duel.facedPirates)) state.duel.facedPirates = [];
  return state.duel;
}

function getDistinctPiratesFacedCount() {
  const ds = ensureDuelState();
  const eligible = ["garrapata", "paco", "pourata", "pirarti", "cesar"];
  const set = new Set((ds.facedPirates || []).filter((id) => eligible.includes(id)));
  if (ds.winsGarrapata > 0) set.add("garrapata");
  if (ds.winsPaco > 0) set.add("paco");
  if (ds.winsPourata > 0) set.add("pourata");
  if (ds.winsPirarti > 0) set.add("pirarti");
  if (ds.winsCesar > 0) set.add("cesar");
  return set.size;
}

// La Maestra de la Espada conoce TODOS los insultos de los demás piratas, pero NO todas las respuestas
const SWORD_MASTER_KNOWN_COMEBACKS = new Set([
  "mi_granjero",
  "mi_pincho",
  "mi_perro",
  "mi_simios",
  "mi_sentado",
  "mi_panuelo",
  "mi_mona"
]);

function getDuelPairById(id) {
  return DUEL_PAIRS.find((p) => p.id === id) || null;
}

function getAttackLabel(id) {
  if (id === DUEL_STARTER_ATTACK.id) return DUEL_STARTER_ATTACK.insult;
  const p = getDuelPairById(id);
  return p ? p.insult : id;
}

function getDefenseLabel(id) {
  if (id === DUEL_STARTER_DEFENSE.id) return DUEL_STARTER_DEFENSE.comeback;
  const p = getDuelPairById(id);
  return p ? p.comeback : id;
}

function getDuelBackgroundKey(playerId, opponentId) {
  if (opponentId === "pourata") {
    return playerId === "female" ? "duelFemalePourata" : "duelMalePourata";
  }
  if (opponentId === "paco") {
    return playerId === "female" ? "duelFemalePaco" : "duelMalePaco";
  }
  if (opponentId === "pirarti") {
    return playerId === "female" ? "duelFemalePirarti" : "duelMalePirarti";
  }
  if (opponentId === "cesar") {
    return playerId === "female" ? "duelFemaleCesar" : "duelMaleCesar";
  }
  if (opponentId === "swordmaster") {
    return playerId === "female" ? "duelFemaleSwordMaster" : "duelMaleSwordMaster";
  }
  if (opponentId === "lechuck") {
    return "camaraTronoLechuck";
  }
  return playerId === "female" ? "duelFemaleGarrapata" : "duelMaleGarrapata";
}

function advanceDuelWaitNow() {
  if (duelWaitTimer) {
    clearTimeout(duelWaitTimer);
    duelWaitTimer = null;
  }
  if (duelWaitResolve) {
    const r = duelWaitResolve;
    duelWaitResolve = null;
    r();
  }
}

function waitDuelMs(ms) {
  return new Promise((resolve) => {
    duelWaitResolve = resolve;
    duelWaitTimer = setTimeout(() => {
      duelWaitTimer = null;
      duelWaitResolve = null;
      resolve();
    }, ms);
  });
}

let duelFxRaf = null;
let duelFxLastTs = 0;
let duelParticles = [];
let duelSlashes = [];
let duelRings = [];
let duelAmbientAccum = 0;
let duelBgAnimTimer = null;

function triggerDuelBgAnim(animClass, durationMs = 460) {
  if (!duelBgImg) return;
  const classes = ["anim-clash", "anim-lunge-player", "anim-lunge-enemy", "anim-hit-enemy", "anim-hit-player"];
  duelBgImg.classList.remove(...classes);
  if (duelBgAnimTimer) {
    clearTimeout(duelBgAnimTimer);
    duelBgAnimTimer = null;
  }
  void duelBgImg.offsetWidth;
  duelBgImg.classList.add(animClass);
  duelBgAnimTimer = setTimeout(() => {
    duelBgAnimTimer = null;
    if (duelBgImg) duelBgImg.classList.remove(...classes);
  }, durationMs);
}

function spawnDuelSlashFX(kind = "clash") {
  // Punto de cruce de la espada de madera contra el sable en el lienzo 960x540
  const cx = 480 + (Math.random() - 0.5) * 26;
  const cy = 224 + (Math.random() - 0.5) * 18;

  // Arcos luminosos de espadazo
  if (kind === "player" || kind === "win") {
    duelSlashes.push({
      x: cx + 10, y: cy, radius: 96,
      startA: -2.45, endA: -0.45, life: 0.34, maxLife: 0.34,
      color: "#ffdf78", core: "#fff9db", width: 9
    });
  } else if (kind === "enemy") {
    duelSlashes.push({
      x: cx - 10, y: cy, radius: 96,
      startA: -2.65, endA: -0.65, life: 0.34, maxLife: 0.34,
      color: "#b8ecff", core: "#ffffff", width: 9
    });
  } else {
    duelSlashes.push(
      { x: cx, y: cy, radius: 84, startA: -2.35, endA: -0.75, life: 0.30, maxLife: 0.30, color: "#ffd966", core: "#fffbe0", width: 7 },
      { x: cx, y: cy, radius: 74, startA: 0.45, endA: 2.05, life: 0.28, maxLife: 0.28, color: "#8fe6ff", core: "#ffffff", width: 6 }
    );
  }

  // Onda de choque en el cruce de espadas
  duelRings.push({
    x: cx, y: cy, r: 10, maxR: kind === "win" ? 150 : 88,
    life: 0.36, maxLife: 0.36,
    color: kind === "enemy" ? "#ff9b7a" : "#ffe67a"
  });

  // Chispas metálicas + astillas de madera volando desde la espada de madera
  const count = kind === "win" ? 44 : 26;
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 110 + Math.random() * (kind === "win" ? 310 : 240);
    const isWood = i % 3 === 0;
    duelParticles.push({
      x: cx + (Math.random() - 0.5) * 14,
      y: cy + (Math.random() - 0.5) * 14,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - (55 + Math.random() * 80),
      size: isWood ? 3.2 + Math.random() * 3.5 : 2 + Math.random() * 2.8,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 16,
      life: 0.38 + Math.random() * 0.42,
      maxLife: 0.80,
      isWood,
      color: isWood
        ? (Math.random() < 0.5 ? "#e6ab5c" : "#b8742e")
        : (Math.random() < 0.5 ? "#fff6b0" : "#ffae36")
    });
  }
}

function stepDuelFxLoop(ts) {
  if (!duelActive) {
    duelFxRaf = null;
    if (duelFxCtx && duelFxCanvas) duelFxCtx.clearRect(0, 0, duelFxCanvas.width, duelFxCanvas.height);
    return;
  }
  const dt = duelFxLastTs ? Math.min(0.05, (ts - duelFxLastTs) / 1000) : 0.016;
  duelFxLastTs = ts;

  // Pequeños roces continuos de espadas en combate (chispitas sutiles en el cruce)
  duelAmbientAccum += dt;
  if (duelAmbientAccum >= 0.42) {
    duelAmbientAccum = 0;
    const cx = 480 + (Math.random() - 0.5) * 16;
    const cy = 224 + (Math.random() - 0.5) * 14;
    for (let i = 0; i < 3; i++) {
      const ang = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
      const spd = 45 + Math.random() * 85;
      duelParticles.push({
        x: cx, y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        size: 1.8 + Math.random() * 1.6,
        rot: 0, vrot: 0,
        life: 0.32 + Math.random() * 0.25,
        maxLife: 0.57,
        isWood: false,
        color: "#ffe896"
      });
    }
  }

  if (duelFxCtx && duelFxCanvas) {
    const c = duelFxCtx;
    c.clearRect(0, 0, duelFxCanvas.width, duelFxCanvas.height);

    // 1. Ondas de choque
    for (let i = duelRings.length - 1; i >= 0; i--) {
      const r = duelRings[i];
      r.life -= dt;
      if (r.life <= 0) { duelRings.splice(i, 1); continue; }
      const p = 1 - r.life / r.maxLife;
      const curR = r.r + (r.maxR - r.r) * (1 - (1 - p) * (1 - p));
      c.save();
      c.globalAlpha = (1 - p) * 0.78;
      c.strokeStyle = r.color;
      c.lineWidth = Math.max(1.5, 5 * (1 - p));
      c.beginPath();
      c.arc(r.x, r.y, curR, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }

    // 2. Arcos de espadazo
    for (let i = duelSlashes.length - 1; i >= 0; i--) {
      const s = duelSlashes[i];
      s.life -= dt;
      if (s.life <= 0) { duelSlashes.splice(i, 1); continue; }
      const alpha = s.life / s.maxLife;
      c.save();
      c.globalAlpha = alpha * 0.92;
      c.lineCap = "round";
      c.strokeStyle = s.color;
      c.lineWidth = s.width * alpha + 2;
      c.beginPath();
      c.arc(s.x, s.y, s.radius, s.startA, s.endA);
      c.stroke();
      c.strokeStyle = s.core;
      c.lineWidth = Math.max(1.5, s.width * alpha * 0.45);
      c.beginPath();
      c.arc(s.x, s.y, s.radius, s.startA + 0.12, s.endA - 0.12);
      c.stroke();
      c.restore();
    }

    // 3. Chispas y astillas de madera
    for (let i = duelParticles.length - 1; i >= 0; i--) {
      const pt = duelParticles[i];
      pt.life -= dt;
      if (pt.life <= 0) { duelParticles.splice(i, 1); continue; }
      pt.vy += 420 * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vrot * dt;
      const alpha = Math.min(1, pt.life / 0.25);
      c.save();
      c.globalAlpha = alpha;
      c.translate(pt.x, pt.y);
      c.rotate(pt.rot);
      if (pt.isWood) {
        // Astilla de espada de madera
        c.fillStyle = pt.color;
        c.strokeStyle = "#3d2108";
        c.lineWidth = 1;
        c.fillRect(-pt.size * 1.1, -pt.size * 0.35, pt.size * 2.2, pt.size * 0.7);
        c.strokeRect(-pt.size * 1.1, -pt.size * 0.35, pt.size * 2.2, pt.size * 0.7);
      } else {
        // Chispa luminosa con estela
        c.strokeStyle = pt.color;
        c.lineWidth = pt.size * 0.75;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(-pt.vx * 0.025, -pt.vy * 0.025);
        c.stroke();
      }
      c.restore();
    }
  }

  duelFxRaf = requestAnimationFrame(stepDuelFxLoop);
}

function startDuelFxLoop() {
  duelParticles = [];
  duelSlashes = [];
  duelRings = [];
  duelAmbientAccum = 0;
  duelFxLastTs = 0;
  if (duelFxRaf) cancelAnimationFrame(duelFxRaf);
  duelFxRaf = requestAnimationFrame(stepDuelFxLoop);
}

function stopDuelFxLoop() {
  if (duelFxRaf) {
    cancelAnimationFrame(duelFxRaf);
    duelFxRaf = null;
  }
  if (duelBgAnimTimer) {
    clearTimeout(duelBgAnimTimer);
    duelBgAnimTimer = null;
  }
  duelParticles = [];
  duelSlashes = [];
  duelRings = [];
  if (duelFxCtx && duelFxCanvas) {
    duelFxCtx.clearRect(0, 0, duelFxCanvas.width, duelFxCanvas.height);
  }
  if (duelBgImg) {
    duelBgImg.classList.remove("anim-clash", "anim-lunge-player", "anim-lunge-enemy", "anim-hit-enemy", "anim-hit-player");
  }
}

function triggerDuelClashFX(word = "¡CLANG!", mode = "clash") {
  SFX.swordClash();
  state.screenShake = 0.22;
  const animMap = {
    clash: "anim-clash",
    player: "anim-lunge-player",
    enemy: "anim-lunge-enemy",
    hitEnemy: "anim-hit-enemy",
    hitPlayer: "anim-hit-player",
    win: "anim-hit-enemy"
  };
  triggerDuelBgAnim(animMap[mode] || "anim-clash");
  spawnDuelSlashFX(mode === "hitEnemy" || mode === "player" ? "player" : mode === "hitPlayer" || mode === "enemy" ? "enemy" : mode);
  if (duelClashFlash) {
    duelClashFlash.classList.remove("flash");
    void duelClashFlash.offsetWidth;
    duelClashFlash.classList.add("flash");
  }
  if (duelClashWord) {
    duelClashWord.textContent = word;
    duelClashWord.classList.remove("pop");
    void duelClashWord.offsetWidth;
    duelClashWord.classList.add("pop");
  }
}

function showDuelLearnBanner(text) {
  if (!duelLearnBanner) return;
  duelLearnBanner.textContent = text;
  duelLearnBanner.classList.add("visible");
  SFX.pickup();
}

function hideDuelLearnBanner() {
  if (!duelLearnBanner) return;
  duelLearnBanner.classList.remove("visible");
}

function hideDuelSpeeches() {
  if (duelSpeechPlayer) duelSpeechPlayer.style.display = "none";
  if (duelSpeechEnemy) duelSpeechEnemy.style.display = "none";
}

function updateDuelHud(turnText) {
  if (!duelSession) return;
  const playerName = state.chars[duelSession.playerId].name;
  const enemyName = duelSession.opponentName;
  if (duelScorePlayer) {
    duelScorePlayer.textContent = `⚔ ${playerName}: ${duelSession.playerScore} / 3`;
  }
  if (duelScoreEnemy) {
    duelScoreEnemy.textContent = `☠ ${enemyName}: ${duelSession.enemyScore} / 3`;
  }
  if (duelTurnBadge && turnText) {
    duelTurnBadge.textContent = turnText;
  }
}

function learnDuelAttack(pairId) {
  const ds = ensureDuelState();
  if (ds.knownInsults.includes(pairId)) return false;
  ds.knownInsults.push(pairId);
  if (duelSession) duelSession.learnedAttacks.push(pairId);
  const p = getDuelPairById(pairId);
  if (p) showDuelLearnBanner(`⚔ ¡Nuevo ataque aprendido!: «${p.insult}»`);
  return true;
}

function learnDuelDefense(pairId) {
  const ds = ensureDuelState();
  if (ds.knownComebacks.includes(pairId)) return false;
  ds.knownComebacks.push(pairId);
  if (duelSession) duelSession.learnedDefenses.push(pairId);
  const p = getDuelPairById(pairId);
  if (p) showDuelLearnBanner(`🛡 ¡Nueva defensa aprendida!: «${p.comeback}»`);
  return true;
}

async function duelSay(side, text, minMs = 1750) {
  if (!duelActive) return;
  hideDuelSpeeches();
  const el = side === "player" ? duelSpeechPlayer : duelSpeechEnemy;
  if (el) {
    el.textContent = text;
    el.style.display = "block";
  }
  if (side === "player") {
    if (duelSession && duelSession.playerId === "female") SFX.speakFemale();
    else SFX.speakMale();
  } else if (duelSession && duelSession.opponentId === "pourata") {
    SFX.speakPourata();
  } else if (duelSession && duelSession.opponentId === "paco") {
    SFX.speakPaco();
  } else if (duelSession && duelSession.opponentId === "pirarti") {
    SFX.speakLechuga();
  } else if (duelSession && duelSession.opponentId === "cesar") {
    SFX.speakCerveza();
  } else if (duelSession && duelSession.opponentId === "swordmaster") {
    SFX.speakFemale();
  } else if (duelSession && duelSession.opponentId === "lechuck") {
    SFX.speakGarrapata();
  } else {
    SFX.speakGarrapata();
  }
  if (skipHint) skipHint.style.display = "block";
  const dur = calcSpeechDuration(text, minMs);
  await waitDuelMs(dur);
  if (el) el.style.display = "none";
  if (skipHint) skipHint.style.display = "none";
}

function pickNextLessonPair(opponentId) {
  const ds = ensureDuelState();
  if (opponentId === "swordmaster" || opponentId === "lechuck") {
    const smUnlearned = DUEL_PAIRS.find(
      (p) => !ds.knownInsults.includes(p.id) || !ds.knownComebacks.includes(p.id)
    );
    return smUnlearned || DUEL_PAIRS[Math.floor(Math.random() * DUEL_PAIRS.length)];
  }
  const pool = DUEL_PAIRS.filter((p) => p.teacher === opponentId);
  // Primero busca un par del que aún falte aprender el ataque O la defensa
  const unlearned = pool.find(
    (p) => !ds.knownInsults.includes(p.id) || !ds.knownComebacks.includes(p.id)
  );
  return unlearned || pool[Math.floor(Math.random() * pool.length)];
}

function pickEnemyInsultPair(opponentId) {
  const ds = ensureDuelState();
  // La Sword Master y LeChuck saben TODOS los insultos del resto de piratas
  const pool = (opponentId === "swordmaster" || opponentId === "lechuck")
    ? DUEL_PAIRS
    : DUEL_PAIRS.filter((p) => p.teacher === opponentId);
  // Prioriza el par de lección de este combate si aún no se ha usado como ataque enemigo
  if (
    duelSession &&
    duelSession.lessonPair &&
    !duelSession.usedEnemyInsults.includes(duelSession.lessonPair.id)
  ) {
    duelSession.usedEnemyInsults.push(duelSession.lessonPair.id);
    return duelSession.lessonPair;
  }
  // Luego cualquiera de este pirata no repetido en este duelo
  const fresh = pool.filter((p) => !duelSession.usedEnemyInsults.includes(p.id));
  if (fresh.length > 0) {
    const chosen = fresh[Math.floor(Math.random() * fresh.length)];
    duelSession.usedEnemyInsults.push(chosen.id);
    return chosen;
  }
  // Si ya usó todos los suyos, toma uno cualquiera del pool completo
  const anyOther = DUEL_PAIRS.filter((p) => !duelSession.usedEnemyInsults.includes(p.id));
  const chosen = anyOther.length > 0
    ? anyOther[Math.floor(Math.random() * anyOther.length)]
    : pool[Math.floor(Math.random() * pool.length)];
  duelSession.usedEnemyInsults.push(chosen.id);
  return chosen;
}

function showDuelWaitingNote(text) {
  if (!duelActive || !dialogueMenu) return;
  dialogueMenu.classList.remove("duel-grid");
  dialogueMenu.innerHTML = `<div class="duel-dlg-header" style="color:#b8dcf5;font-weight:bold;font-size:clamp(12px,1.4vw,15px);text-align:center;padding:8px 12px;opacity:0.9;">${text}</div>`;
  dialogueMenu.style.display = "flex";
}

function renderDuelChoices(mode) {
  if (!duelActive || !duelSession) return;
  const ds = ensureDuelState();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const hdr = document.createElement("div");
  hdr.className = "duel-dlg-header";
  hdr.style.cssText =
    "color:#ffe26a;font-weight:bold;font-size:clamp(11px,1.35vw,14px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent =
    mode === "attack"
      ? "⚔ TU TURNO DE ATACAR — Elige tu insulto:"
      : `🛡 ¡DEFIÉNDETE! — Réplica contra: «${duelSession.currentEnemyPair.insult}»`;
  dialogueMenu.appendChild(hdr);

  const ids = mode === "attack" ? ds.knownInsults : ds.knownComebacks;
  const useGrid = ids.length + 1 >= 4;
  dialogueMenu.classList.toggle("duel-grid", useGrid);

  ids.forEach((id, idx) => {
    const label = mode === "attack" ? getAttackLabel(id) : getDefenseLabel(id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    const icon = mode === "attack" ? "⚔" : "🛡";
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${icon} ${label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      dialogueMenu.classList.remove("duel-grid");
      state.dialogueOpen = false;
      showDuelWaitingNote("⚔ ¡Espadas cruzadas! (Clic o Espacio para acelerar)");
      if (mode === "attack") handlePlayerDuelAttack(id);
      else handlePlayerDuelDefense(id);
    });
    dialogueMenu.appendChild(btn);
  });

  const quitBtn = document.createElement("button");
  quitBtn.type = "button";
  quitBtn.className = "dlg-option";
  quitBtn.dataset.num = String(ids.length + 1);
  quitBtn.innerHTML = `<span class="dlg-num">${ids.length + 1}.</span>🏳 Rendirse y guardar la espada`;
  quitBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    finishSwordDuel("surrender");
  });
  dialogueMenu.appendChild(quitBtn);

  dialogueMenu.style.display = useGrid ? "grid" : "flex";
  statusLine.innerHTML =
    mode === "attack"
      ? `<span class="verb-word">Atacar</span> a ${duelSession.opponentName} con un insulto`
      : `<span class="verb-word">Responder</span> al insulto de ${duelSession.opponentName}`;
}

async function runEnemyAttackTurn() {
  if (!duelActive || !duelSession) return;
  hideDuelLearnBanner();
  updateDuelHud(`☠ Ataca ${duelSession.opponentName}`);
  showDuelWaitingNote(`☠ ${duelSession.opponentName} lanza una estocada...`);

  const pair = pickEnemyInsultPair(duelSession.opponentId);
  duelSession.currentEnemyPair = pair;

  triggerDuelClashFX("¡CLANG!", "enemy");
  await duelSay("enemy", pair.insult, 1900);
  if (!duelActive) return;

  // Al escuchar un insulto nuevo, el jugador lo aprende como ataque
  if (learnDuelAttack(pair.id)) {
    await waitDuelMs(850);
    if (!duelActive) return;
  }

  renderDuelChoices("defend");
}

async function handlePlayerDuelDefense(defenseId) {
  if (!duelActive || !duelSession) return;
  hideDuelLearnBanner();
  const enemyPair = duelSession.currentEnemyPair;
  const replyText = getDefenseLabel(defenseId);

  triggerDuelBgAnim("anim-lunge-player", 360);
  await duelSay("player", replyText, 1650);
  if (!duelActive) return;

  if (defenseId === enemyPair.id) {
    // ¡Réplica perfecta de Monkey Island!
    triggerDuelClashFX("¡TOCADO!", "hitEnemy");
    duelSession.playerScore++;
    updateDuelHud("⚔ ¡Punto para ti!");
    await duelSay("enemy", "¡Agh! ¡Buena réplica, maldita sea!", 1400);
    if (!duelActive) return;

    if (duelSession.playerScore >= 3) {
      await finishSwordDuel("win");
      return;
    }
    // Ganas la iniciativa: ahora atacas tú
    updateDuelHud("⚔ ¡Tu turno de atacar!");
    renderDuelChoices("attack");
  } else {
    // Réplica fallida (p. ej. "Yo soy cola, tú pegamento" o respuesta que no corresponde)
    triggerDuelClashFX("¡ZAS!", "hitPlayer");
    duelSession.enemyScore++;
    updateDuelHud(`☠ Punto para ${duelSession.opponentName}`);
    const mockLine =
      defenseId === DUEL_STARTER_DEFENSE.id
        ? "¡Ja, ja! «Yo soy cola, tú pegamento» solo sirve en el patio del colegio."
        : DUEL_FAIL_REPLIES[Math.floor(Math.random() * DUEL_FAIL_REPLIES.length)];
    await duelSay("enemy", mockLine, 1700);
    if (!duelActive) return;

    if (duelSession.enemyScore >= 3) {
      await finishSwordDuel("lose");
      return;
    }
    // Alternamos iniciativa para que el jugador siempre pueda atacar y aprender defensas en el mismo duelo
    if (!duelSession.playerHadAttackTurn) {
      duelSession.playerHadAttackTurn = true;
      updateDuelHud("⚔ ¡Contraataca ahora!");
      renderDuelChoices("attack");
    } else {
      await runEnemyAttackTurn();
    }
  }
}

async function handlePlayerDuelAttack(attackId) {
  if (!duelActive || !duelSession) return;
  hideDuelLearnBanner();
  duelSession.playerHadAttackTurn = true;
  const attackText = getAttackLabel(attackId);

  triggerDuelClashFX("¡CLANG!", "player");
  await duelSay("player", attackText, 1750);
  if (!duelActive) return;

  // El ataque inicial "¡Eres feo!" nunca vence a un pirata experto
  if (attackId === DUEL_STARTER_ATTACK.id) {
    triggerDuelClashFX("¡JA!", "hitPlayer");
    duelSession.enemyScore++;
    updateDuelHud(`☠ Punto para ${duelSession.opponentName}`);
    await duelSay("enemy", "¡Ja, ja! ¿«Eres feo»? ¡Con esa cara no deberías ni abrir la boca!", 1850);
    if (!duelActive) return;

    if (duelSession.enemyScore >= 3) {
      await finishSwordDuel("lose");
      return;
    }
    await runEnemyAttackTurn();
    return;
  }

  const pair = getDuelPairById(attackId);
  const ds = ensureDuelState();
  const needsThisDefense = pair && !ds.knownComebacks.includes(pair.id);
  const isOwnSpecialty = pair && pair.teacher === duelSession.opponentId;

  // Si aún no sabes la defensa de este insulto, el rival SIEMPRE la responde para enseñártela.
  // La Sword Master conoce todos los insultos, pero NO todas las respuestas (solo las de SWORD_MASTER_KNOWN_COMEBACKS).
  const enemyCounters =
    pair && (
      duelSession.opponentId === "swordmaster"
        ? SWORD_MASTER_KNOWN_COMEBACKS.has(pair.id)
        : (needsThisDefense || (isOwnSpecialty ? Math.random() < 0.52 : Math.random() < 0.25))
    );

  if (enemyCounters) {
    triggerDuelClashFX("¡ZAS!", "hitPlayer");
    duelSession.enemyScore++;
    updateDuelHud(`☠ ${duelSession.opponentName} te responde`);
    await duelSay("enemy", pair.comeback, 2000);
    if (!duelActive) return;

    if (learnDuelDefense(pair.id)) {
      await waitDuelMs(900);
      if (!duelActive) return;
    }

    if (duelSession.enemyScore >= 3) {
      await finishSwordDuel("lose");
      return;
    }
    await runEnemyAttackTurn();
  } else {
    // ¡El rival se queda sin réplica! Punto para el jugador
    triggerDuelClashFX("¡TOCADO!", "hitEnemy");
    duelSession.playerScore++;
    updateDuelHud("⚔ ¡Punto para ti!");
    const stumped = DUEL_STUMPED_REPLIES[Math.floor(Math.random() * DUEL_STUMPED_REPLIES.length)];
    await duelSay("enemy", stumped, 1650);
    if (!duelActive) return;

    if (duelSession.playerScore >= 3) {
      await finishSwordDuel("win");
      return;
    }
    // Sigues teniendo iniciativa si quieres volver a atacar, o si ya atacaste 2 veces seguidas ataca el rival
    duelSession.consecutivePlayerAttacks = (duelSession.consecutivePlayerAttacks || 0) + 1;
    if (duelSession.consecutivePlayerAttacks >= 2) {
      duelSession.consecutivePlayerAttacks = 0;
      await runEnemyAttackTurn();
    } else {
      updateDuelHud("⚔ ¡Sigue atacando!");
      renderDuelChoices("attack");
    }
  }
}

async function finishSwordDuel(outcome) {
  if (!duelActive || !duelSession) return;
  const session = duelSession;
  const ds = ensureDuelState();
  state.dialogueOpen = false;
  showDuelWaitingNote("⚔ Fin del duelo de espadas...");

  // Garantizar que en cada enfrentamiento con un pirata aprendas 1 ataque y 1 defensa nuevos (si aún quedan por aprender de él)
  const lp = session.lessonPair;
  if (outcome !== "surrender" && lp) {
    if (session.learnedAttacks.length === 0 && !ds.knownInsults.includes(lp.id)) {
      learnDuelAttack(lp.id);
    }
    if (session.learnedDefenses.length === 0 && !ds.knownComebacks.includes(lp.id)) {
      await duelSay(
        "enemy",
        `Por cierto, la próxima vez que oigas «${lp.insult}», la buena réplica es: «${lp.comeback}». ¡Aprende!`,
        2600
      );
      if (!duelActive) return;
      learnDuelDefense(lp.id);
      await waitDuelMs(950);
      if (!duelActive) return;
    }
  }

  if (outcome === "win") {
    SFX.duelWin();
    triggerDuelClashFX("¡VICTORIA!", "win");
    if (session.opponentId === "pourata") ds.winsPourata++;
    else if (session.opponentId === "paco") ds.winsPaco++;
    else if (session.opponentId === "pirarti") ds.winsPirarti++;
    else if (session.opponentId === "cesar") ds.winsCesar++;
    else if (session.opponentId === "swordmaster") {
      ds.winsSwordMaster++;
      state.swordMasterDefeated = true;
    } else if (session.opponentId === "lechuck") {
      ds.winsLechuck = (ds.winsLechuck || 0) + 1;
      state.lechuckDefeated = true;
    }
    else ds.winsGarrapata++;
    updateDuelHud("🏆 ¡VICTORIA PIRATA!");
    if (session.opponentId === "swordmaster") {
      await duelSay("enemy", "¡Enhorabuena! Pero no podrás hacer nada frente a LeChuck tú solo.", 2500);
      if (duelActive) {
        await duelSay("enemy", "Deberás convencer al resto de la tripulación para que se unan a ti. Toma la llave del armario.", 2800);
      }
    } else if (session.opponentId === "lechuck") {
      await duelSay("enemy", "¡NOOOO! ¡Imposible! ¡Derrotado en mi propio camarote por un puñado de piratas patosos!", 2800);
      if (duelActive) {
        await duelSay("enemy", "¡El barco es vuestro... por ahora! ¡Pero la venganza de LeChuck no ha hecho más que empezar!", 2800);
      }
    } else {
      await duelSay(
        "enemy",
        session.opponentId === "pourata"
          ? "¡Me rindo! ¡Eres un auténtico maestro de los insultos! ¡Mi garfio se quita el sombrero!"
          : session.opponentId === "paco"
            ? "¡Me rindo! ¡Qué paliza! Ahora sí que me merezco una buena siesta en mi hamaca..."
            : session.opponentId === "pirarti"
              ? "¡Me rindo! ¡Con esa lengua afilada ni mi lechuga más fresca se salva!"
              : session.opponentId === "cesar"
                ? "¡Me rindo! ¡Brindo por ti con mi jarra de cerveza, vaya repaso!"
                : "¡Vale, vale, tú ganas! ¡Tienes una lengua más afilada que mi cepillo de fregar!",
        2400
      );
    }
  } else if (outcome === "lose") {
    SFX.nope();
    updateDuelHud("☠ Derrota — ¡Pero has aprendido!");
    await duelSay(
      "enemy",
      "¡Ja, ja, ja! Todavía te falta práctica, grumete. ¡Vuelve cuando sepas más insultos!",
      2200
    );
  } else {
    await duelSay("enemy", "¡Eso pensaba! Guarda esa espada de madera antes de hacerte daño.", 1700);
  }

  const learnedAtk = session.learnedAttacks.length;
  const learnedDef = session.learnedDefenses.length;
  const playerId = session.playerId;
  const opponentName = session.opponentName;
  const wasSwordMasterWin = outcome === "win" && session.opponentId === "swordmaster";
  const wasLechuckWin = outcome === "win" && session.opponentId === "lechuck";

  closeSwordDuel();

  if (wasSwordMasterWin && !hasItem("llave_armario") && !state.lechuckWardrobeOpen) {
    addItem("llave_armario", "Llave del armario");
  }

  // Resumen claro en toast y comentario final en cubierta
  if (wasLechuckWin) {
    SFX.treasureFanfare();
    showToast("🏆 ¡VICTORIA FINAL! ¡Has derrotado al temido Capitán LeChuck y el motín es un éxito!");
  } else if (wasSwordMasterWin) {
    showToast("🔑 ¡Has recibido la Llave del armario! Ahora puedes abrir el armario y reclutar a la tripulación.");
  } else if (learnedAtk > 0 || learnedDef > 0) {
    const parts = [];
    if (learnedAtk > 0) parts.push(`${learnedAtk} ataque${learnedAtk > 1 ? "s" : ""}`);
    if (learnedDef > 0) parts.push(`${learnedDef} defensa${learnedDef > 1 ? "s" : ""}`);
    showToast(`⚔ Duelo terminado · ¡Aprendiste ${parts.join(" y ")} nuevo${learnedAtk + learnedDef > 1 ? "s" : ""}! ⚔`);
  } else if (outcome === "win") {
    showToast(`🏆 ¡Has derrotado a ${opponentName} en un duelo de insultos!`);
  }

  if (outcome === "win") {
    runSequence([
      {
        who: playerId,
        text: `¡Toma ya! ¡He derrotado a ${opponentName} en un auténtico duelo de espadas e insultos!`,
        duration: 2800,
      },
    ]);
  } else if (outcome === "lose" && (learnedAtk > 0 || learnedDef > 0)) {
    runSequence([
      {
        who: playerId,
        text: "¡Me ha dado una paliza, pero me he quedado con sus mejores insultos y réplicas para el próximo duelo!",
        duration: 2900,
      },
    ]);
  }
}

function closeSwordDuel() {
  advanceDuelWaitNow();
  duelActive = false;
  duelSession = null;
  stopDuelFxLoop();
  hideDuelSpeeches();
  hideDuelLearnBanner();
  if (duelOverlay) duelOverlay.classList.remove("visible");
  if (scummBar) scummBar.classList.remove("duel-mode");
  dialogueMenu.classList.remove("duel-grid");
  dialogueMenu.style.display = "none";
  dialogueMenu.innerHTML = "";
  state.dialogueOpen = false;
  state.isBusy = false;
  updateStatus("");
}

async function startSwordDuel(opponentId) {
  if (duelActive) return;
  closeDialogue();
  cancelSequence();
  closeSpyglassOverlay();

  const playerId = state.activeId;
  const opponentName = opponentId === "pourata"
    ? "Pourata"
    : opponentId === "paco"
      ? "Pirata Paco"
      : opponentId === "pirarti"
        ? "PirArti"
        : opponentId === "cesar"
          ? "Grumete Cesar"
          : opponentId === "swordmaster"
            ? "Maestra de la Espada"
            : opponentId === "lechuck"
              ? "Capitán LeChuck"
              : "Pirata Garrapata";
  const bgKey = getDuelBackgroundKey(playerId, opponentId);
  const bgSrc = EXTRA_ASSETS[bgKey];

  if (duelBgImg && bgSrc) {
    duelBgImg.src = bgSrc;
  }

  duelActive = true;
  state.isBusy = true;
  const dsFaced = ensureDuelState();
  if (["garrapata", "paco", "pourata", "pirarti", "cesar"].includes(opponentId) && !dsFaced.facedPirates.includes(opponentId)) {
    dsFaced.facedPirates.push(opponentId);
  }
  duelSession = {
    playerId,
    opponentId,
    opponentName,
    playerScore: 0,
    enemyScore: 0,
    lessonPair: pickNextLessonPair(opponentId),
    usedEnemyInsults: [],
    learnedAttacks: [],
    learnedDefenses: [],
    currentEnemyPair: null,
    playerHadAttackTurn: false,
    consecutivePlayerAttacks: 0,
  };

  hideDuelSpeeches();
  hideDuelLearnBanner();
  updateDuelHud("⚔ ¡En guardia!");
  if (scummBar) scummBar.classList.add("duel-mode");
  if (duelOverlay) duelOverlay.classList.add("visible");
  startDuelFxLoop();
  showDuelWaitingNote("⚔ ¡Duelo de espadas e insultos en curso! (Clic o Espacio para acelerar)");

  triggerDuelClashFX("¡EN GUARDIA!", "clash");
  await duelSay(
    "enemy",
    opponentId === "pourata"
      ? "¡Ja, ja, ja! ¡Saca esa espada de madera y demuéstrame lo que vales!"
      : opponentId === "paco"
        ? "¡Acabo de despertar y ya tengo ganas de cruzar espadas! ¡En guardia!"
        : opponentId === "pirarti"
          ? "¡Deja que termine este bocado de lechuga y te doy una lección de esgrima!"
          : opponentId === "cesar"
            ? "¡Me basta una mano para el sable y la otra para la birra! ¡En guardia!"
            : opponentId === "swordmaster"
              ? "¡Nadie cruza esta puerta sin vencerme! ¡Conozco todos los insultos de este barco!"
              : opponentId === "lechuck"
                ? "¡¿Cómo te atreves a desafiarme en mi propio camarote?! ¡Te voy a convertir en astillas!"
                : "¡Por fin acción en este barco! ¡En guardia, marinero de agua dulce!",
    1900
  );
  if (!duelActive) return;

  await runEnemyAttackTurn();
}
