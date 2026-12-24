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
      winsPourata: 0,
      winsGarrapata: 0,
    };
  }
  return state.duel;
}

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

function triggerDuelClashFX(word = "¡CLANG!") {
  SFX.swordClash();
  state.screenShake = 0.22;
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
  const pool = DUEL_PAIRS.filter((p) => p.teacher === opponentId);
  // Primero busca un par del que aún falte aprender el ataque O la defensa
  const unlearned = pool.find(
    (p) => !ds.knownInsults.includes(p.id) || !ds.knownComebacks.includes(p.id)
  );
  return unlearned || pool[Math.floor(Math.random() * pool.length)];
}

function pickEnemyInsultPair(opponentId) {
  const ds = ensureDuelState();
  const pool = DUEL_PAIRS.filter((p) => p.teacher === opponentId);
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

function renderDuelChoices(mode) {
  if (!duelActive || !duelSession) return;
  const ds = ensureDuelState();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const hdr = document.createElement("div");
  hdr.style.cssText =
    "color:#ffe26a;font-weight:bold;font-size:clamp(11px,1.4vw,14px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent =
    mode === "attack"
      ? "⚔ TU TURNO DE ATACAR — Elige tu insulto:"
      : `🛡 ¡DEFIÉNDETE! — Réplica contra: «${duelSession.currentEnemyPair.insult}»`;
  dialogueMenu.appendChild(hdr);

  const ids = mode === "attack" ? ds.knownInsults : ds.knownComebacks;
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
      dialogueMenu.style.display = "none";
      state.dialogueOpen = false;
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

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML =
    mode === "attack"
      ? `<span class="verb-word">Atacar</span> a ${duelSession.opponentName} con un insulto`
      : `<span class="verb-word">Responder</span> al insulto de ${duelSession.opponentName}`;
}

async function runEnemyAttackTurn() {
  if (!duelActive || !duelSession) return;
  hideDuelLearnBanner();
  updateDuelHud(`☠ Ataca ${duelSession.opponentName}`);

  const pair = pickEnemyInsultPair(duelSession.opponentId);
  duelSession.currentEnemyPair = pair;

  triggerDuelClashFX("¡CLANG!");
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

  await duelSay("player", replyText, 1650);
  if (!duelActive) return;

  if (defenseId === enemyPair.id) {
    // ¡Réplica perfecta de Monkey Island!
    triggerDuelClashFX("¡TOCADO!");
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
    triggerDuelClashFX("¡ZAS!");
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

  triggerDuelClashFX("¡CLANG!");
  await duelSay("player", attackText, 1750);
  if (!duelActive) return;

  // El ataque inicial "¡Eres feo!" nunca vence a un pirata experto
  if (attackId === DUEL_STARTER_ATTACK.id) {
    triggerDuelClashFX("¡JA!");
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
  // Si ya la sabes, un insulto aprendido del OTRO pirata tiene alta probabilidad de dejarlo sin palabras.
  const enemyCounters =
    pair &&
    (needsThisDefense || (isOwnSpecialty ? Math.random() < 0.52 : Math.random() < 0.25));

  if (enemyCounters) {
    triggerDuelClashFX("¡ZAS!");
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
    triggerDuelClashFX("¡TOCADO!");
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
  dialogueMenu.style.display = "none";
  state.dialogueOpen = false;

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
    if (session.opponentId === "pourata") ds.winsPourata++;
    else ds.winsGarrapata++;
    updateDuelHud("🏆 ¡VICTORIA PIRATA!");
    await duelSay(
      "enemy",
      session.opponentId === "pourata"
        ? "¡Me rindo! ¡Eres un auténtico maestro de los insultos! ¡Mi garfio se quita el sombrero!"
        : "¡Vale, vale, tú ganas! ¡Tienes una lengua más afilada que mi cepillo de fregar!",
      2400
    );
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

  closeSwordDuel();

  // Resumen claro en toast y comentario final en cubierta
  if (learnedAtk > 0 || learnedDef > 0) {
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
  hideDuelSpeeches();
  hideDuelLearnBanner();
  if (duelOverlay) duelOverlay.classList.remove("visible");
  dialogueMenu.style.display = "none";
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
  const opponentName = opponentId === "pourata" ? "Pourata" : "Pirata Garrapata";
  const bgKey = getDuelBackgroundKey(playerId, opponentId);
  const bgSrc = EXTRA_ASSETS[bgKey];

  if (duelBgImg && bgSrc) {
    duelBgImg.src = bgSrc;
  }

  duelActive = true;
  state.isBusy = true;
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
  if (duelOverlay) duelOverlay.classList.add("visible");

  triggerDuelClashFX("¡EN GUARDIA!");
  await duelSay(
    "enemy",
    opponentId === "pourata"
      ? "¡Ja, ja, ja! ¡Saca esa espada de madera y demuéstrame lo que vales!"
      : "¡Por fin acción en este barco! ¡En guardia, marinero de agua dulce!",
    1900
  );
  if (!duelActive) return;

  await runEnemyAttackTurn();
}
