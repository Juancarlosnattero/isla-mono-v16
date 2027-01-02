/* =========================================================
   SECUENCIAS DE ACCIÓN, TRANSICIONES Y PUZLES PRINCIPALES
   ========================================================= */

function openBarrelAction() {
  const activeId = state.activeId;
  const otherId = activeId === "male" ? "female" : "male";
  const barrelHs = STATIC_HOTSPOTS.find((h) => h.id === "barril");

  commandLeaderWalk(barrelHs.walkTo.x, barrelHs.walkTo.y, () => {
    state.verbLocked = false;
    getActiveChar().facing = -1;

    if (!state.barrelOpen) {
      state.barrelOpen = true;
      state.crestPopupTimer = 2.2;
      SFX.openBarrel();
      setTimeout(() => {
        addItem("atleti", "Escudo del Atleti", [613, 250], true);
      }, 280);
      runSequence([
        { who: activeId, text: "Oh, esto sí que es un tesoro.", duration: 2800 },
        {
          who: otherId,
          text: otherId === "female"
            ? "¿Qué? ¡Ah, el escudo del Atleti! ¡Aúpa Atleti!"
            : "¡Un escudo del Atlético de Madrid! ¡Más valioso que cien cofres de oro!"
        }
      ]);
    } else {
      runSequence([
        { who: activeId, text: "El barril ya está abierto... ¡y el escudo del Atleti está a salvo en el inventario!" }
      ]);
    }
  }, false, true);
}

/* =========================================================
   13. ACCIONES ESPECIALES: LLORAR (CHICO) Y PATADA EN LA ENTREPIERNA (CHICA)
   ========================================================= */
function afterCryChecks() {
  checkWetHandkerchiefUnlock();
  checkCalaveraGuardMopTrigger();
}

function performCry(context = "general") {
  state.flags.cryCountTotal++;
  const m = state.chars.male;
  const f = state.chars.female;

  if (context === "guardia_fregona") {
    m.facing = state.guardX >= m.x ? 1 : -1;
    runSequence([
      { who: "male", text: "*¡BUAAAAA! ¡Sniff... qué duro es ser pirata! ¡Voy a inundar este suelo seco!*", onStart: () => spawnCryBurst(28) }
    ], afterCryChecks);
    return;
  }

  if (context === "female") {
    state.flags.cryCountAtFemale++;
    const n = state.flags.cryCountAtFemale;
    m.facing = f.x >= m.x ? 1 : -1;
    f.facing = m.x >= f.x ? 1 : -1;

    if (n === 1) {
      runSequence([
        { who: "male", text: "*Sniff... ¡buaaaaa! ¡Nadie me escucha en este barco!*", onStart: () => spawnCryBurst(22) },
        { who: "female", text: "¿Qué? ¿Estás llorando con un pollo de goma?" }
      ], afterCryChecks);
    } else if (n === 2) {
      runSequence([
        { who: "male", text: "*¡Huuuaaaa! ¡Voy a inundar toda la cubierta!*", onStart: () => spawnCryBurst(26) },
        { who: "female", text: "¡¿Qué?! ¡Deja de mojar las tablas, que resbalan!" }
      ], afterCryChecks);
    } else if (!state.flags.gotDoblon) {
      state.flags.gotDoblon = true;
      runSequence([
        { who: "male", text: "*¡BUAAAAA! ¡Solo quería que me oyeras y un doblón!*", onStart: () => spawnCryBurst(30) },
        { who: "female", text: "¿Qué? ¡Toma este doblón oxidado y deja de hacer ruido!", onStart: () => addItem("doblon", "Doblón oxidado", [f.x, f.y - 110]) },
        { who: "male", text: "*Sniff...* Gracias... creo." }
      ], afterCryChecks);
    } else {
      runSequence([
        { who: "male", text: "*Sniff... lloro de pura emoción pirata.*", onStart: () => spawnCryBurst(18) },
        { who: "female", text: "¿Eh? ¿Qué dices ahora?" }
      ], afterCryChecks);
    }
    return;
  }

  if (context === "pollo") {
    runSequence([
      { who: "male", text: "*Sniff... al menos tú sí me oyes, fiel pollo de goma.*", onStart: () => { spawnCryBurst(18); setTimeout(() => SFX.chicken(), 650); } },
      { who: "male", text: "(*¡PÍÍÍÍ-CUAAC!*)" }
    ], afterCryChecks);
    return;
  }

  const soloLines = [
    "*Sniff... buaaaa... ¡Yo solo quería ser un pirata temible!*",
    "*¡Huuuaaa! ¿Por qué nadie me oye en este galeón?*",
    "*Sniff...* No estoy llorando, es salitre del Caribe en mis ojos.",
    "*¡Buaaaaa!* ¡Que alguien traiga una fregona a cubierta!"
  ];
  runSequence([
    { who: "male", text: soloLines[(state.flags.cryCountTotal - 1) % soloLines.length], onStart: () => spawnCryBurst(22) }
  ], afterCryChecks);
}

function triggerFemaleKickAnimation(hitWord = "¡ZAS!", strong = true) {
  const f = state.chars.female;
  f.kickTimer = 0.48;
  SFX.kick(strong);
  const sc = scaleForY(f.y);
  const tipX = f.x + f.facing * (72 * sc);
  const tipY = f.y - (74 * sc);
  spawnKickFX(tipX, tipY, hitWord, strong);
}

// Secuencia cómica completa: patada en la entrepierna -> cae al suelo llorando -> se reincorpora
function executeGroinKickSequence() {
  const f = state.chars.female;
  const m = state.chars.male;

  // Detenemos al chico para que reciba el golpe en su sitio
  m.moving = false;
  m.speedCur = 0;

  const side = f.x <= m.x ? -1 : 1;
  const spot = clampToDeck(m.x + side * 74, m.y + 2);

  commandLeaderWalk(spot.x, spot.y, () => {
    state.verbLocked = false;
    f.facing = m.x >= f.x ? 1 : -1;
    m.facing = f.x >= m.x ? 1 : -1;
    state.flags.kickMaleCount++;
    state.flags.cryCountTotal++;

    // 1. ¡PATADA EN LA ENTREPIERNA!
    triggerFemaleKickAnimation("¡CRACK!", true);
    m.hitHop = 0.35;
    SFX.groinSqueak();
    setTimeout(() => SFX.chicken(), 140);

    // 2. Cae al suelo llorando tras el saltito del impacto, y luego se reincorpora
    setTimeout(() => {
      m.fallenTimer = 4.2; // permanece caído llorando durante los diálogos y luego se levanta
      spawnCryBurst(28, true);
    }, 280);

    const quips = [
      "¡Ups! Apunté demasiado bajo... así no te pegas tanto, grumete.",
      "¡Toma lección de esgrima pirata sin espada!",
      "Te avisé que estas botas tienen punta reforzada."
    ];
    const fLine = quips[(state.flags.kickMaleCount - 1) % quips.length];

    runSequence([
      { who: "male", text: "¡AYYYYYY! ¡¡MI TESORO REAL!!", duration: 1500 },
      { who: "male", text: "*¡BUAAAAA! ¡Sniff... eso es golpe bajo pirata!*", duration: 2400 },
      { who: "female", text: fLine, duration: 2100 },
      {
        who: "male",
        text: "*Uff...* Ya... ya me reincorporo. Qué bota más dura...",
        duration: 2100,
        onStart: () => {
          m.fallenTimer = 0;
          m.recoverTimer = 0.45;
        }
      }
    ], () => {
      m.fallenTimer = 0;
      afterCryChecks();
    });
  }, false, false);
}

function performKick(target = null) {
  const f = state.chars.female;
  const m = state.chars.male;

  // Si usa Patear directamente (botón/aire) pero está CERCA del pirata -> ¡le patea en la entrepierna!
  if (!target) {
    const distToMale = Math.hypot(f.x - m.x, f.y - m.y);
    if (distToMale <= 215) {
      executeGroinKickSequence();
      return;
    }
    state.verbLocked = false;
    triggerFemaleKickAnimation("¡HI-YAA!", false);
    runSequence([{ who: "female", text: "¡Patada pirata al aire! Si el capitán estuviera más cerca..." }]);
    return;
  }

  if (target.id === "male") {
    executeGroinKickSequence();
    return;
  }

  if (target.id === "cofre") {
    commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
      state.verbLocked = false;
      f.facing = -1;
      state.flags.kickChestCount++;
      triggerFemaleKickAnimation("¡CLANG!", true);
      if (state.flags.kickChestCount >= 2 && !state.flags.gotDoblon) {
        state.flags.gotDoblon = true;
        runSequence([
          { who: "female", text: "¡Vaya patadón! Salió rodando un doblón oxidado de debajo del cofre.", onStart: () => addItem("doblon", "Doblón oxidado", [716, 350]) },
          { who: "male", text: "¡Oye, qué técnica más eficaz!" }
        ]);
      } else {
        runSequence([{ who: "female", text: "¡CLANG! Sigue cerrado con siete candados, pero me he quedado a gusto." }]);
      }
    }, false, true);
    return;
  }

  if (target.id === "barril") {
    commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
      state.verbLocked = false;
      f.facing = -1;
      triggerFemaleKickAnimation("¡POM!", true);
      runSequence([{ who: "female", text: "Suena hueco por dentro... mejor probar a abrirlo." }]);
    }, false, true);
    return;
  }

  if (target.id === "timon") {
    commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
      state.verbLocked = false;
      f.facing = 1;
      triggerFemaleKickAnimation("¡CRACK!", true);
      runSequence([
        { who: "female", text: "¡Rumbo aleatorio hacia el Caribe profundo!" },
        { who: "male", text: "¡Que nos vamos a estampar contra un arrecife!" }
      ]);
    }, false, true);
    return;
  }

  if (target.id === "hamaca") {
    commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
      state.verbLocked = false;
      f.facing = -1;
      setHammockExtraSwing(0.14);
      triggerFemaleKickAnimation("¡BOING!", true);
      runSequence([
        { who: "female", text: "¡Oye, despierta, vago!" },
        { who: "hamaca", text: "Zzz... qué gustito de oleaje... zzz..." }
      ]);
    }, false, true);
    return;
  }

  if (target.id === "mastil") {
    commandLeaderWalk(target.walkTo.x, target.walkTo.y, () => {
      state.verbLocked = false;
      triggerFemaleKickAnimation("¡TOC!", true);
      runSequence([{ who: "female", text: "¡Ay! Ese mástil está más duro que la cabeza del capitán." }]);
    }, false, true);
    return;
  }

  state.verbLocked = false;
  triggerFemaleKickAnimation("¡HI-YAA!", false);
  runSequence([{ who: "female", text: "¡Patada pirata de advertencia!" }]);
}


function transitionToScene(targetScene, fromHint = null) {
  if (state.isBusy) return;
  cancelSequence();
  closeDialogue();
  clearSelectedItem();
  state.verbLocked = false;
  highlightVerbButton("Moverse");
  state.isBusy = true;
  SFX.stairsStep();
  sceneFade.classList.add("active");

  setTimeout(() => {
    state.scene = targetScene;
    tears.length = 0;
    splashes.length = 0;
    puddles.length = 0;
    clickRipples.length = 0;
    sneezePuffs.length = 0;
    idleNotes.length = 0;
    resetIdleAnims();
    setHammockTickleTimer(0);
    state.leaderTrail = [];

    const active = getActiveChar();
    const follower = getFollowerChar();
    active.moving = false;
    active.speedCur = 0;
    active.onArrive = null;
    follower.moving = false;
    follower.speedCur = 0;
    follower.onArrive = null;

    if (targetScene === "cabin") {
      state.cameraX = 0;
      active.x = 275; active.y = 438; active.facing = 1;
      follower.x = 195; follower.y = 446; follower.facing = 1;
      if (chapterTagEl) chapterTagEl.textContent = "Habitación del Capitán";
      showToast("⚓ Habitación del Capitán");
    } else if (targetScene === "popa") {
      state.cameraX = 0;
      if (fromHint === "fromBodega") {
        active.x = 468; active.y = 438; active.facing = -1;
        follower.x = 548; follower.y = 452; follower.facing = -1;
      } else {
        active.x = 812; active.y = 458; active.facing = -1;
        follower.x = 876; follower.y = 468; follower.facing = -1;
      }
      if (chapterTagEl) chapterTagEl.textContent = "Popa · Hamaca y Escaleras a la Bodega";
      showToast("⚓ Popa del Barco Pirata");
    } else if (targetScene === "bodega") {
      state.cameraX = 0;
      if (fromHint === "fromCalavera") {
        active.x = 772; active.y = 446; active.facing = -1;
        follower.x = 838; follower.y = 458; follower.facing = -1;
      } else {
        active.x = 258; active.y = 444; active.facing = 1;
        follower.x = 176; follower.y = 456; follower.facing = 1;
      }
      if (chapterTagEl) chapterTagEl.textContent = "La Bodega · Barriles de Grog";
      showToast("⚓ La Bodega de Grog");
    } else if (targetScene === "calavera") {
      state.cameraX = 0;
      active.x = 224; active.y = 448; active.facing = 1;
      follower.x = 154; follower.y = 460; follower.facing = 1;
      if (state.guardMopping) {
        state.guardX = state.guardTargetX;
        state.guardY = state.guardTargetY;
        puddles.push({ x: state.guardPuddleX, y: state.guardPuddleY, level: 0.95, persist: true });
      }
      if (chapterTagEl) chapterTagEl.textContent = "Pasillo · Puerta de la Calavera";
      showToast("☠ Pasillo de la Puerta de la Calavera");
    } else {
      state.cameraX = 0;
      if (fromHint === "fromPopa") {
        active.x = 195; active.y = 514; active.facing = 1;
        follower.x = 132; follower.y = 516; follower.facing = 1;
      } else {
        active.x = 472; active.y = 456; active.facing = 1;
        follower.x = 548; follower.y = 448; follower.facing = -1;
      }
      if (chapterTagEl) chapterTagEl.textContent = "Cubierta · Escaleras al Camarote";
      showToast("⚓ Cubierta del Barco Pirata");
    }

    setTimeout(() => {
      sceneFade.classList.remove("active");
      state.isBusy = false;
      updateStatus("");
      if (targetScene === "cabin") {
        runSequence([
          { who: state.activeId, text: "¡Hemos llegado a la habitación del capitán! Qué estantería, un loro verde, una mesa... y hacia la derecha parece que está su cama." }
        ]);
      } else if (targetScene === "popa" && fromHint !== "fromBodega") {
        runSequence([
          {
            who: state.activeId,
            text: state.hammockAwake
              ? "La popa del barco. ¡Y ahí siguen las escaleras para bajar a la bodega!"
              : "La popa del barco... Hay un pirata roncando en una hamaca y unas escaleras hacia la bodega."
          }
        ]);
      } else if (targetScene === "bodega" && fromHint !== "fromCalavera") {
        runSequence([
          {
            who: state.activeId,
            text: "¡Menuda bodega llena de barriles de grog! Mira esos dos grumetillos en la mesa... ¡y al fondo a la derecha hay una puerta!"
          }
        ]);
      } else if (targetScene === "calavera") {
        runSequence([
          {
            who: state.activeId,
            text: state.skullDoorOpen
              ? "¡La Puerta de la Calavera está abierta de par en par y el pirata sigue obsesionado fregando el charco!"
              : state.guardMopping
                ? "El forzudo de la fregona sigue limpiando el charco sin parar. ¡La Puerta de la Calavera está libre!"
                : "¡Vaya armario empotrado con fregona! Está custodiando esa enorme puerta con una calavera..."
          }
        ]);
      }
    }, 120);
  }, 260);
}

// Secuencia: usar la Pluma del camarote para hacer cosquillas y despertar al pirata de la hamaca con un estornudo
function wakeHammockWithFeatherSequence() {
  const activeId = state.activeId;
  commandLeaderWalk(HAMMOCK_NPC.walkTo.x, HAMMOCK_NPC.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = -1;

    if (state.hammockAwake) {
      runSequence([
        { who: activeId, text: "Ya está bien despierto y con la nariz roja del estornudo. ¡Mejor no repetir!" }
      ]);
      return;
    }

    runSequence([
      {
        who: activeId,
        text: "A ver qué pasa si le paso la pluma despacito por la nariz...",
        duration: 1850,
        onStart: () => {
          setHammockTickleTimer(78);
          setHammockExtraSwing(0.03);
        }
      },
      {
        who: "hamaca",
        text: "¡AAAAACHÍÍÍÍÍÍÍÍS! ¡¿QUÉ DEMONIOS?! ¡ESTABA SOÑANDO CON PALOMAS!",
        duration: 3300,
        onStart: () => {
          setHammockTickleTimer(0);
          state.hammockAwake = true;
          setHammockExtraSwing(0.25);
          state.screenShake = 0.25;
          SFX.sneeze();
          for (let i = 0; i < 22; i++) {
            const ang = -0.55 + Math.random() * 1.15;
            const spd = 2.0 + Math.random() * 4.2;
            sneezePuffs.push({
              x: 204 + (Math.random() - 0.5) * 10,
              y: 204 + (Math.random() - 0.5) * 8,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.6,
              r: 2.5 + Math.random() * 3.8,
              life: 32 + Math.floor(Math.random() * 18),
              maxLife: 50
            });
          }
          showToast("★ ¡Has despertado al pirata de la hamaca de un estornudo! ★");
        }
      },
      {
        who: activeId,
        text: "¡Ja, ja, ja! ¡Menudo estornudo, casi mandas la popa a pique!"
      },
      {
        who: "hamaca",
        text: "Uf, qué garganta más seca me ha dejado el estornudo... Oye, ¿me traes un trago de grog, por favor?"
      }
    ]);
  }, false, true);
}

// Secuencia 1 (Bodega): abrir el barril de grog con grifo -> sale grog corrosivo que funde todo donde cae
function openGrogTapAction() {
  const activeId = state.activeId;
  const tapHs = BODEGA_HOTSPOTS.find((h) => h.id === "grifo_grog");
  commandLeaderWalk(tapHs.walkTo.x, tapHs.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = 1;

    if (state.grogTapOpen) {
      SFX.grogMelt();
      runSequence([
        {
          who: activeId,
          text: "¡El grifo ya está abierto y el grog sigue fundiendo los tablones del suelo! Mejor recojo un poco con algún recipiente resistente."
        }
      ]);
      return;
    }

    state.grogTapOpen = true;
    const firstUnlock = !state.grogTapUsed;
    state.grogTapUsed = true;
    state.screenShake = 0.16;
    SFX.grogMelt();
    for (let i = 0; i < 14; i++) {
      grogSteam.push({
        x: 385 + (Math.random() - 0.5) * 28,
        y: 404 - Math.random() * 14,
        vx: (Math.random() - 0.5) * 0.8,
        vy: -0.9 - Math.random() * 0.9,
        r: 3 + Math.random() * 4,
        life: 40 + Math.floor(Math.random() * 18),
        maxLife: 58
      });
    }
    runSequence([
      {
        who: activeId,
        text: "¡Madre mía! ¡Al abrir el grifo sale grog hirviendo que funde absolutamente todo donde cae!"
      }
    ], () => {
      if (firstUnlock) {
        showToast("★ ¡Nuevo tema desbloqueado! Prueba a hablar con Pourata en cubierta ★");
      }
    });
  }, false, true);
}

// Secuencia 2 (Bodega): usar el vaso de plástico de las Fiestas de Gràcia en el grifo -> se desintegra
function useCupOnGrogTapSequence() {
  const activeId = state.activeId;
  const tapHs = BODEGA_HOTSPOTS.find((h) => h.id === "grifo_grog");
  commandLeaderWalk(tapHs.walkTo.x, tapHs.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = 1;

    const firstUnlock = !state.grogTapUsed;
    state.grogTapOpen = true;
    state.grogTapUsed = true;
    state.cupMelted = true;
    removeItem("vaso");
    setCupMeltAnimTimer(70);
    state.screenShake = 0.2;
    SFX.grogMelt();
    for (let i = 0; i < 20; i++) {
      grogSteam.push({
        x: 385 + (Math.random() - 0.5) * 32,
        y: 368 + (Math.random() - 0.5) * 20,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -1.1 - Math.random() * 1.1,
        r: 3.5 + Math.random() * 4.5,
        life: 44 + Math.floor(Math.random() * 20),
        maxLife: 64
      });
    }
    runSequence([
      {
        who: activeId,
        text: "Voy a llenar el vaso de las Fiestas de Gràcia con un poco de grog..."
      },
      {
        who: activeId,
        text: "¡AAAH! ¡El grog ha desintegrado el vaso de plástico en medio segundo! Necesito algo metálico bien resistente..."
      }
    ], () => {
      if (firstUnlock) {
        showToast("★ ¡El vaso se ha desintegrado! Habla con Pourata en cubierta ★");
      } else {
        showToast("★ ¡El vaso de las Fiestas de Gràcia se ha desintegrado! ★");
      }
    });
  }, false, true);
}

// Secuencia 3 (Bodega): usar el Garfio metálico de Pourata en el grifo -> Garfio con grog
function fillHookWithGrogSequence() {
  const activeId = state.activeId;
  const tapHs = BODEGA_HOTSPOTS.find((h) => h.id === "grifo_grog");
  commandLeaderWalk(tapHs.walkTo.x, tapHs.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = 1;

    state.grogTapOpen = true;
    state.grogTapUsed = true;
    removeItem("garfio");
    SFX.grogFill();
    addItem("garfio_grog", "Garfio con grog", [385, 344]);
    for (let i = 0; i < 14; i++) {
      grogSteam.push({
        x: 385 + (Math.random() - 0.5) * 20,
        y: 348 + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.9 - Math.random() * 0.7,
        r: 3 + Math.random() * 3,
        life: 36 + Math.floor(Math.random() * 16),
        maxLife: 52
      });
    }
    runSequence([
      {
        who: activeId,
        text: "¡Toma ya! El garfio de metal de Pourata aguanta el grog sin derretirse... ¡listo para servir un trago!"
      }
    ]);
  }, false, true);
}

// Secuencia 4 (Popa): dar el Garfio con grog al Pirata Paco despierto
// Paco nos da el Radiocassete de Gigatron + la Llave con forma de calavera y nos devuelve el garfio con grog
function giveHookGrogToHammockSequence() {
  const activeId = state.activeId;
  commandLeaderWalk(HAMMOCK_NPC.walkTo.x, HAMMOCK_NPC.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = -1;

    if (!state.hammockAwake) {
      SFX.nope();
      runSequence([
        { who: activeId, text: "Está profundamente dormido, si le echo grog encima le derrito la hamaca. Primero tengo que despertarlo con la pluma." }
      ]);
      return;
    }

    if (state.hammockGivenGrog) {
      runSequence([
        { who: "hamaca", text: "¡Ya me bebí mi buen trago y te di el radiocassete de Gigatron y la llave calavera! Devuélvele ese garfio a Pourata." }
      ]);
      return;
    }

    // Paco bebe un trago y nos devuelve el garfio (¡todavía con grog!) + nos da el Radiocassete Gigatron y la Llave calavera
    state.hammockGivenGrog = true;
    setHammockExtraSwing(0.14);
    SFX.grogDrink();
    spawnPickupSparkles(HAMMOCK_NPC.x - 16, HAMMOCK_NPC.y - 24, false);

    runSequence([
      {
        who: activeId,
        text: "Aquí tienes tu trago de grog recién tirado, Paco... ¡servido en el mismísimo garfio de Pourata!"
      },
      {
        who: "hamaca",
        text: "*GLUP, GLUP... ¡AAAAAH!* ¡Brrr! ¡Esto sí que hidrata la garganta! Toma, en agradecimiento te doy mi radiocassete de Gigatron y esta llave con forma de calavera.",
        onStart: () => {
          addItem("radiocassete", "Radiocassete Gigatron", [HAMMOCK_NPC.x - 18, HAMMOCK_NPC.y - 24]);
          setTimeout(() => {
            addItem("llave_calavera", "Llave calavera", [HAMMOCK_NPC.x + 18, HAMMOCK_NPC.y - 16]);
          }, 260);
        }
      },
      {
        who: "hamaca",
        text: "Ah, y quédate el garfio, que todavía le queda grog dentro. ¡Mejor devuélveselo a Pourata!"
      },
      {
        who: activeId,
        text: "¡Genial! Radiocassete de Gigatron, llave calavera... ¡y ya podemos volver a hablar con Pourata para devolverle el garfio!"
      }
    ], () => {
      showToast("★ ¡Conseguiste Radiocassete Gigatron y Llave calavera! Ya puedes devolver el garfio a Pourata ★");
    });
  }, false, true);
}


// En el camarote del capitán, al mirar o intentar coger la vela, el pirata hombre SIEMPRE se quema y la dejan donde está
function candleBurnSequence() {
  const activeId = state.activeId;
  const velaHs = CABIN_HOTSPOTS.find((h) => h.id === "vela");
  commandLeaderWalk(velaHs.walkTo.x, velaHs.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");

    const m = state.chars.male;
    const f = state.chars.female;
    m.facing = 1;
    m.hitHop = 0.42;
    state.screenShake = 0.14;
    SFX.burnOuch();

    // Ráfaga de chispas cálidas al quemarse el dedo en la vela
    for (let i = 0; i < 16; i++) {
      const ang = -Math.PI + Math.random() * Math.PI;
      const spd = 1.4 + Math.random() * 2.8;
      burnSparks.push({
        x: 920 + (Math.random() - 0.5) * 10,
        y: 210 + (Math.random() - 0.5) * 8,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.9,
        sz: 2 + Math.floor(Math.random() * 3),
        col: Math.random() < 0.5 ? "#ffe26a" : "#ff6b2b",
        life: 24 + Math.floor(Math.random() * 14),
        maxLife: 38
      });
    }

    if (activeId === "male") {
      runSequence([
        { who: "male", text: "¡AY! ¡QUEMA! ¡Me he achicharrado los dedos con la vela! Mejor la dejamos donde está...", duration: 3100 }
      ]);
    } else {
      f.facing = m.x >= f.x ? 1 : -1;
      runSequence([
        { who: "male", text: "¡Deja, que la miro yo de cerca...! ¡AAAY! ¡QUEMA! ¡Me he quemado los dedos!", duration: 2900 },
        { who: "female", text: "Madre mía, siempre te quemas igual... Mejor la dejamos donde está.", duration: 2600 }
      ]);
    }
  }, false, true);
}


function walkToTalkToCompanion() {
  const active = getActiveChar();
  const other = getFollowerChar();
  const dist = Math.hypot(active.x - other.x, active.y - other.y);
  if (dist <= 135) {
    active.moving = false;
    active.speedCur = 0;
    other.moving = false;
    other.speedCur = 0;
    active.facing = other.x >= active.x ? 1 : -1;
    other.facing = active.x >= other.x ? 1 : -1;
    openWithOptionalInsult(() => openDialogue());
    return;
  }
  const side = active.x >= other.x ? 1 : -1;
  const spot = clampToDeck(other.x + side * 102, other.y + 4);
  other.moving = false;
  other.speedCur = 0;
  other.facing = active.x >= other.x ? 1 : -1;
  commandLeaderWalk(spot.x, spot.y, () => {
    active.facing = other.x >= active.x ? 1 : -1;
    other.facing = active.x >= other.x ? 1 : -1;
    openWithOptionalInsult(() => openDialogue());
  }, false, false);
}

function openChestWithKeyAction() {
  const activeId = state.activeId;
  const chestHs = STATIC_HOTSPOTS.find((h) => h.id === "cofre");
  commandLeaderWalk(chestHs.walkTo.x, chestHs.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = -1;

    if (state.chestOpened) {
      runSequence([{ who: activeId, text: "El cofre ya está abierto y vacío. Solo había aquella única moneda dentro." }]);
      return;
    }

    if (!hasItem("llave")) {
      SFX.nope();
      runSequence([{ who: activeId, text: "Está cerrado a cal y canto con un candado. Me hace falta una llave." }]);
      return;
    }

    state.chestOpened = true;
    state.coinPopupTimer = 1.9;
    removeItem("llave");
    SFX.unlockChest();
    setTimeout(() => {
      SFX.coinClink();
      state.taken.moneda = true;
      addItem("moneda", "Moneda de oro", [716, 316]);
    }, 300);
    runSequence([
      { who: activeId, text: "¡La llave encaja! ¡Abierto! ...Tanto candado para que dentro haya una sola moneda de oro.", duration: 3100 }
    ]);
  }, false, true);
}

function inspectLoosePlankAction() {
  const activeId = state.activeId;
  const tablonHs = STATIC_HOTSPOTS.find((h) => h.id === "tablon");
  commandLeaderWalk(tablonHs.walkTo.x, tablonHs.walkTo.y, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    if (!state.taken.llave) {
      state.taken.llave = true;
      addItem("llave", "Llave oxidada", [1090, 408]);
      runSequence([
        { who: activeId, text: "¡Anda! Este tablón junto al mástil está un poco salido... ¡y dentro hay una llave escondida!", duration: 2900 }
      ]);
    } else {
      runSequence([
        { who: activeId, text: "Es el tablón suelto junto al mástil. Ya nos llevamos la llave que escondía." }
      ]);
    }
  }, false, true);
}

function tryEnterCabinStairs() {
  const activeId = state.activeId;
  if (!state.garrapataBribed) {
    commandLeaderWalk(GARRAPATA_NPC.scrubWalkTo.x, GARRAPATA_NPC.scrubWalkTo.y, () => {
      state.verbLocked = false;
      clearSelectedItem();
      getActiveChar().facing = -1;
      runSequence([
        { who: "garrapata", text: "¡Alto ahí! ¡No puedes pasar, estoy fregando! ¡No me pises lo fregao!", duration: 2500 },
        { who: activeId, text: "El Pirata Garrapata bloquea la escotilla... Tendré que darle algo que le convenza." }
      ]);
    }, true, true);
    return;
  }

  commandLeaderWalk(462, 456, () => {
    getActiveChar().facing = -1;
    transitionToScene("cabin");
  }, true, true);
}

function tryInteractSkullDoor(withKey = false) {
  const activeId = state.activeId;
  if (!state.guardMopping) {
    commandLeaderWalk(GUARD_NPC.walkTo.x, GUARD_NPC.walkTo.y, () => {
      state.verbLocked = false;
      getActiveChar().facing = 1;
      SFX.nope();
      runSequence([
        { who: "guardia", text: "¡Ni un paso más! Tengo el suelo seco, que siga así", duration: 2500 },
        { who: activeId, text: "No nos deja acercarnos a la puerta... ¡como no mojemos el suelo para distraerlo!" }
      ]);
    }, false, true);
    return;
  }

  commandLeaderWalk(744, 434, () => {
    state.verbLocked = false;
    clearSelectedItem();
    highlightVerbButton("Moverse");
    getActiveChar().facing = 1;

    if (state.skullDoorOpen) {
      SFX.stairsStep();
      enterLechuckRoom();
      return;
    }

    if (withKey || hasItem("llave_calavera")) {
      removeItem("llave_calavera");
      state.skullDoorOpen = true;
      SFX.skullUnlock();
      spawnPickupSparkles(802, 272, false);
      runSequence([
        {
          who: activeId,
          text: "¡CLAC! ¡La llave con forma de calavera de Paco encaja a la perfección! ¡Vamos adentro!",
          duration: 2800
        }
      ], () => {
        showToast("★ ¡Has abierto la Puerta de la Calavera! ★");
        enterLechuckRoom();
      });
    } else {
      SFX.nope();
      runSequence([
        {
          who: activeId,
          text: "Está cerrada con llave. Tiene una gran cerradura con forma de calavera... ¡solo se podrá abrir con la llave de Paco!"
        }
      ]);
    }
  }, false, true);
}

/* =========================================================
   BLOQUE 1 — CÁMARA INTERIOR TRAS LA PUERTA DE LA CALAVERA
   (Armario grande cerrado, Puerta de LeChuck y Cuadro con enlace)
   ========================================================= */

let lechuckRoomOpen = false;
let lechuckRoomRaf = null;
let lechuckRoomEventsReady = false;
let lechuckRoomSpeechTimer = null;
let lechuckRoomHoverId = null;

function ensureLechuckRoomFlags() {
  if (typeof state.lechuckWardrobeOpen !== "boolean") state.lechuckWardrobeOpen = false;
}

function getLechuckRoomEls() {
  return {
    overlay: document.getElementById("camara-lechuck-overlay"),
    canvas: document.getElementById("camara-lechuck-canvas"),
    backBtn: document.getElementById("lechuck-back-btn"),
    speech: document.getElementById("lechuck-room-speech"),
    cuadroOverlay: document.getElementById("cuadro-overlay")
  };
}

function showLechuckRoomSpeech(text, ms = 4200) {
  const { speech } = getLechuckRoomEls();
  if (!speech) return;
  clearTimeout(lechuckRoomSpeechTimer);
  speech.textContent = text;
  speech.style.display = "block";
  lechuckRoomSpeechTimer = setTimeout(() => {
    speech.style.display = "none";
  }, ms);
}

function hideLechuckRoomSpeech() {
  clearTimeout(lechuckRoomSpeechTimer);
  const { speech } = getLechuckRoomEls();
  if (speech) speech.style.display = "none";
}

function closeCuadroOverlay() {
  const { cuadroOverlay } = getLechuckRoomEls();
  if (cuadroOverlay) cuadroOverlay.classList.remove("visible");
}

function registerEasterEgg(id, label) {
  if (!Array.isArray(state.easterEggsFound)) state.easterEggsFound = [];
  const total = typeof TOTAL_EASTER_EGGS === "number" ? TOTAL_EASTER_EGGS : 4;
  const isNew = !state.easterEggsFound.includes(id);
  if (isNew) {
    state.easterEggsFound.push(id);
  }
  const countEl = document.getElementById("easter-egg-count");
  const totalEl = document.getElementById("easter-egg-total");
  const pillEl = document.getElementById("easter-egg-counter");
  if (countEl) countEl.textContent = String(state.easterEggsFound.length);
  if (totalEl) totalEl.textContent = String(total);
  if (isNew) {
    if (pillEl) {
      pillEl.classList.remove("just-found");
      void pillEl.offsetWidth;
      pillEl.classList.add("just-found");
    }
    if (typeof SFX !== "undefined" && typeof SFX.treasureFanfare === "function") SFX.treasureFanfare();
    showToast(`🥚 ¡Nuevo Easter egg descubierto${label ? `: ${label}` : ""}! (${state.easterEggsFound.length}/${total})`);
  }
}

function openCuadroCinturonMenu() {
  registerEasterEgg("cuadro_cinturon", "Cuadro «Cinturón de Castidad»");
  const { cuadroOverlay } = getLechuckRoomEls();
  if (cuadroOverlay) cuadroOverlay.classList.add("visible");
  hideLechuckRoomSpeech();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const hdr = document.createElement("div");
  hdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.4vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent = "Cuadro «Cinturón de Castidad» — ¿Quieres abrir el enlace?";
  dialogueMenu.appendChild(hdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = CUADRO_CINTURON_URL;
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, abrir el enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeCuadroOverlay();
    closeDialogue();
    showToast("★ Abriendo el enlace del cuadro... ★");
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No, volver a la cámara`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeCuadroOverlay();
    closeDialogue();
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Mirar</span> Cuadro «Cinturón de Castidad»`;
}

function drawLechuckRoom(now = 0) {
  const { canvas: rCanvas } = getLechuckRoomEls();
  if (!rCanvas) return;
  const rctx = rCanvas.getContext("2d");
  if (!rctx) return;

  const t = now * 0.001;
  ensureLechuckRoomFlags();

  const useOpenBg = state.lechuckWardrobeOpen && images.camaraLechuckOpen && images.camaraLechuckOpen.complete && images.camaraLechuckOpen.naturalWidth > 0;
  const bg = useOpenBg ? images.camaraLechuckOpen : images.camaraLechuck;
  if (bg && bg.complete && bg.naturalWidth > 0) {
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    rctx.drawImage(bg, 0, 0, 960, 540);
  } else {
    rctx.fillStyle = "#1c120b";
    rctx.fillRect(0, 0, 960, 540);
  }

  // Parpadeo cálido sutil en el farol de pared
  const flick = 0.85 + Math.sin(t * 7.2) * 0.12;
  const lg = rctx.createRadialGradient(686, 198, 4, 686, 198, 92);
  lg.addColorStop(0, `rgba(255, 212, 112, ${(0.24 * flick).toFixed(2)})`);
  lg.addColorStop(1, "rgba(255, 160, 40, 0)");
  rctx.fillStyle = lg;
  rctx.fillRect(594, 106, 184, 184);

  // Cofre pirata abierto HD en la habitación de la calavera (una vez abierto)
  if (state.calaveraChestOpened && images.cofreAbierto && images.cofreAbierto.complete && images.cofreAbierto.naturalWidth > 0) {
    rctx.save();
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    // Sombra suave bajo la base del cofre abierto
    rctx.fillStyle = "rgba(14, 8, 3, 0.45)";
    rctx.beginPath();
    rctx.ellipse(738, 448, 56, 10, 0, 0, Math.PI * 2);
    rctx.fill();
    // Espejado horizontalmente para coincidir con la orientación del cofre de camara_lechuck.jpg
    rctx.translate(794, 336);
    rctx.scale(-1, 1);
    rctx.drawImage(images.cofreAbierto, 0, 0, 112, 116);
    rctx.restore();
  }

  // Mesilla de madera tallada HD junto al armario con la botella de Ron Almirante HD
  {
    const tx = 444, ty = 342, tw = 74, th = 76;
    rctx.save();
    // Sombra suave en el suelo
    rctx.fillStyle = "rgba(16, 8, 3, 0.48)";
    rctx.beginPath();
    rctx.ellipse(tx + tw * 0.5, ty + th - 2, 42, 9.5, 0, 0, Math.PI * 2);
    rctx.fill();

    if (images.mesillaRon && images.mesillaRon.complete && images.mesillaRon.naturalWidth > 0) {
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = "high";
      rctx.drawImage(images.mesillaRon, tx, ty, tw, th);
    }

    // Botella de Ron Almirante HD sobre la mesilla (solo visible mientras no se haya cogido)
    if (!state.taken.botella_ron) {
      const bx = tx + tw * 0.5;
      const by = ty + 14;
      const bh = 52;
      const bw = 24;
      // Sombra de contacto sobre la madera
      rctx.fillStyle = "rgba(16, 7, 2, 0.45)";
      rctx.beginPath();
      rctx.ellipse(bx + 1, by, 12, 3.6, 0, 0, Math.PI * 2);
      rctx.fill();

      if (images.botellaRon && images.botellaRon.complete && images.botellaRon.naturalWidth > 0) {
        rctx.imageSmoothingEnabled = true;
        rctx.imageSmoothingQuality = "high";
        rctx.drawImage(images.botellaRon, bx - bw * 0.5, by - bh, bw, bh);
      }

      // Destello suave animado sobre el cristal esmeralda
      const sh = 0.25 + Math.sin(t * 2.6) * 0.14;
      const glow = rctx.createRadialGradient(bx - 4, by - bh * 0.55, 1, bx - 4, by - bh * 0.55, 16);
      glow.addColorStop(0, `rgba(190, 255, 205, ${sh.toFixed(2)})`);
      glow.addColorStop(1, "rgba(150, 255, 180, 0)");
      rctx.fillStyle = glow;
      rctx.beginPath();
      rctx.arc(bx - 4, by - bh * 0.55, 16, 0, Math.PI * 2);
      rctx.fill();
    }
    rctx.restore();
  }

  // Objetos visibles dentro del armario abierto (SIEMPRE detrás de los personajes)
  if (state.lechuckWardrobeOpen) {
    drawOpenLechuckWardrobe(rctx, t);
  }

  // Actualizar y dibujar personajes dentro de la cámara de LeChuck (por delante del armario)
  updateLechuckRoomActors(now);
  drawLechuckRoomActors(rctx, t);

  // Maestra de la Espada (aparece bloqueando la puerta derecha tras intentar abrirla por primera vez)
  if (state.swordMasterRevealed && !(state.activeCrewId === "swordmaster" && state.swordMasterJoined) && images.swordMaster && images.swordMaster.complete && images.swordMaster.naturalWidth > 0) {
    const smX = (state.swordMasterJoined || (state.swordMasterDefeated && typeof allCrewRecruited === "function" && allCrewRecruited())) ? 718 : 810;
    const smY = (state.swordMasterJoined || (state.swordMasterDefeated && typeof allCrewRecruited === "function" && allCrewRecruited())) ? 448 : 492;
    const smSc = (state.swordMasterJoined || (state.swordMasterDefeated && typeof allCrewRecruited === "function" && allCrewRecruited())) ? 0.72 : 0.84;
    const smH = 232 * smSc;
    const smW = (images.swordMaster.naturalWidth / images.swordMaster.naturalHeight) * smH;
    const smBob = Math.sin(t * 2.7 + 0.6) * 1.4;
    rctx.save();
    rctx.fillStyle = "rgba(18, 8, 3, 0.48)";
    rctx.beginPath();
    rctx.ellipse(smX, smY - 2, 34 * smSc, 8 * smSc, 0, 0, Math.PI * 2);
    rctx.fill();
    rctx.translate(Math.round(smX), Math.round(smY + smBob));
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    rctx.drawImage(images.swordMaster, -smW * 0.5, -smH, smW, smH);
    rctx.restore();
  }

  // Resaltado de objetos interactivos únicamente cuando se activa "Pistas"
  if (state.showHints) {
    LECHUCK_ROOM_HOTSPOTS.forEach((hs) => {
      if (hs.id === "botella_ron" && state.taken.botella_ron) return;
      if (hs.id === "sword_master" && !state.swordMasterRevealed) return;
      rctx.strokeStyle = "rgba(125,226,255,0.75)";
      rctx.lineWidth = 2;
      rctx.setLineDash([6, 4]);
      rctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
      rctx.setLineDash([]);
    });
    if (state.lechuckWardrobeOpen && typeof LECHUCK_WARDROBE_ITEMS !== "undefined") {
      LECHUCK_WARDROBE_ITEMS.forEach((it) => {
        if (state.taken[it.id] || hasItem(it.id)) return;
        rctx.strokeStyle = "rgba(255,224,102,0.9)";
        rctx.lineWidth = 2;
        rctx.strokeRect(it.x, it.y, it.w, it.h);
      });
    }
  }
}

function drawOpenLechuckWardrobe(rctx, t) {
  rctx.save();
  rctx.lineJoin = "round";
  rctx.lineCap = "round";

  // Luz cálida ambiental muy sutil sobre las baldas del armario HD abierto (camara_lechuck_open.jpg)
  const wg = rctx.createRadialGradient(346, 232, 10, 346, 250, 105);
  wg.addColorStop(0, "rgba(255, 226, 152, 0.16)");
  wg.addColorStop(1, "rgba(255, 190, 90, 0)");
  rctx.fillStyle = wg;
  rctx.fillRect(262, 178, 168, 165);

  // Objetos visibles dentro de las baldas del armario (desaparecen al cogerlos)
  const items = typeof LECHUCK_WARDROBE_ITEMS !== "undefined" ? LECHUCK_WARDROBE_ITEMS : [];
  items.forEach((it, idx) => {
    if (state.taken[it.id] || hasItem(it.id)) return;
    const cx = it.x + it.w * 0.5;
    const cy = it.y + it.h * 0.52;

    // Brillo suave en la balda para que se distingan claramente
    const pulse = 0.22 + 0.14 * Math.sin(t * 2.8 + idx * 1.1);
    const gg = rctx.createRadialGradient(cx, cy, 4, cx, cy, 26);
    gg.addColorStop(0, `rgba(255, 232, 140, ${pulse.toFixed(2)})`);
    gg.addColorStop(1, "rgba(255, 210, 100, 0)");
    rctx.fillStyle = gg;
    rctx.beginPath();
    rctx.arc(cx, cy, 26, 0, Math.PI * 2);
    rctx.fill();

    rctx.save();
    rctx.translate(cx, cy);
    if (it.id === "boina") {
      rctx.fillStyle = "#1a1f28";
      rctx.strokeStyle = "#080a0d";
      rctx.lineWidth = 1.6;
      rctx.beginPath();
      rctx.ellipse(0, 6, 17, 9, -0.1, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#2b3240";
      rctx.beginPath();
      rctx.ellipse(-2, 4, 11, 4.5, -0.1, 0, Math.PI * 2);
      rctx.fill();
      rctx.fillRect(-1.5, -5, 3, 5);
    } else if (it.id === "cinta_temazos") {
      rctx.fillStyle = "#2457a6";
      rctx.strokeStyle = "#0b1a33";
      rctx.lineWidth = 1.5;
      rctx.beginPath();
      rctx.roundRect(-16, -6, 32, 20, 3);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#ffe066";
      rctx.fillRect(-13, -3, 26, 8);
      rctx.fillStyle = "#101824";
      rctx.beginPath();
      rctx.arc(-6, 7, 3.2, 0, Math.PI * 2);
      rctx.arc(6, 7, 3.2, 0, Math.PI * 2);
      rctx.fill();
    } else if (it.id === "camara_fotos") {
      // Cámara de fotos de juguete colorida (roja, azul cielo, botón amarillo)
      rctx.fillStyle = "#ffe047";
      rctx.strokeStyle = "#241010";
      rctx.lineWidth = 1.3;
      rctx.beginPath();
      rctx.roundRect(-12, -10, 8, 5, 1.5);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#3fa9f5";
      rctx.beginPath();
      rctx.roundRect(-3, -12, 11, 6, 1.5);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#fff6b8";
      rctx.fillRect(-1, -10.5, 7, 3);
      rctx.fillStyle = "#e63946";
      rctx.beginPath();
      rctx.roundRect(-16, -6, 32, 21, 4);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#3fa9f5";
      rctx.fillRect(-15.5, 0, 31, 9);
      rctx.fillStyle = "#ffe047";
      rctx.beginPath();
      rctx.arc(0, 4.5, 7.2, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#1a3b5c";
      rctx.beginPath();
      rctx.arc(0, 4.5, 4.6, 0, Math.PI * 2);
      rctx.fill();
      rctx.fillStyle = "#a8ecff";
      rctx.beginPath();
      rctx.arc(-1.8, 2.8, 1.6, 0, Math.PI * 2);
      rctx.fill();
    } else if (it.id === "abrelatas_garfios") {
      rctx.rotate(-0.35);
      rctx.fillStyle = "#8a99ad";
      rctx.strokeStyle = "#1d232b";
      rctx.lineWidth = 1.5;
      rctx.beginPath();
      rctx.roundRect(-14, -4, 24, 7, 3);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#d9e4f2";
      rctx.beginPath();
      rctx.arc(10, 0, 6.5, 0, Math.PI * 2);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#e63946";
      rctx.fillRect(-12, -3, 10, 5);
    } else if (it.id === "sazonador_lechugas") {
      rctx.fillStyle = "#d9e3ea";
      rctx.strokeStyle = "#1c2c20";
      rctx.lineWidth = 1.4;
      rctx.beginPath();
      rctx.roundRect(-8, -11, 16, 6, 2);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#48b058";
      rctx.beginPath();
      rctx.roundRect(-9, -6, 18, 22, 3.5);
      rctx.fill();
      rctx.stroke();
      rctx.fillStyle = "#fff4cf";
      rctx.fillRect(-7, 1, 14, 9);
      rctx.fillStyle = "#2b7a38";
      rctx.beginPath();
      rctx.arc(0, 5.5, 3, 0, Math.PI * 2);
      rctx.fill();
    } else if (it.id === "birrete_estudiante") {
      rctx.fillStyle = "#1c2230";
      rctx.strokeStyle = "#080b10";
      rctx.lineWidth = 1.5;
      rctx.fillRect(-9, 1, 18, 12);
      rctx.strokeRect(-9, 1, 18, 12);
      rctx.beginPath();
      rctx.moveTo(0, -10);
      rctx.lineTo(18, -2);
      rctx.lineTo(0, 6);
      rctx.lineTo(-18, -2);
      rctx.closePath();
      rctx.fill();
      rctx.stroke();
      // Borla dorada
      rctx.strokeStyle = "#ffd95a";
      rctx.lineWidth = 2;
      rctx.beginPath();
      rctx.moveTo(0, -2);
      rctx.lineTo(14, 4);
      rctx.lineTo(14, 14);
      rctx.stroke();
      rctx.fillStyle = "#ffd95a";
      rctx.beginPath();
      rctx.arc(14, 14, 2.5, 0, Math.PI * 2);
      rctx.fill();
    }
    rctx.restore();
  });

  rctx.restore();
}

let lechuckRoomActors = [];
let lechuckRoomLastTs = 0;

function isLechuckRoomBlocked(x, y) {
  const pad = 16;
  const obs = typeof LECHUCK_ROOM_OBSTACLES !== "undefined" ? LECHUCK_ROOM_OBSTACLES : [];
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i];
    if (x >= o.x - pad && x <= o.x + o.w + pad && y >= o.y - 6 && y <= o.y + o.h + 6) {
      return true;
    }
  }
  return false;
}

function clampLechuckFloor(rawX, rawY) {
  let x = Math.max(162, Math.min(782, rawX));
  let y = Math.max(418, Math.min(508, rawY));
  if (!isLechuckRoomBlocked(x, y)) return { x, y };

  // Deslizar suavemente fuera del mueble/silla más cercano
  const candidates = [];
  for (let r = 14; r <= 240; r += 16) {
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      const cx = Math.max(162, Math.min(782, x + Math.cos(ang) * r));
      const cy = Math.max(418, Math.min(508, y + Math.sin(ang) * r * 0.72));
      if (!isLechuckRoomBlocked(cx, cy)) {
        candidates.push({ x: cx, y: cy, d: Math.hypot(cx - x, cy - y) });
      }
    }
    if (candidates.length > 0) break;
  }
  if (candidates.length === 0) return { x: 348, y: 446 };
  candidates.sort((a, b) => a.d - b.d);
  return { x: candidates[0].x, y: candidates[0].y };
}

function getLechuckRoomRoster() {
  const activeId = state.activeId;
  const otherId = activeId === "male" ? "female" : "male";
  if (state.activeCrewId === "garrapata" && state.garrapataJoined) return ["garrapata", "male", "female"];
  if (state.activeCrewId === "paco" && state.pacoJoined) return ["paco", "male", "female"];
  if (state.activeCrewId === "pourata" && state.pourataJoined) return ["pourata", "male", "female"];
  if (state.activeCrewId === "pirarti" && state.pirartiJoined) return ["pirarti", "male", "female"];
  if (state.activeCrewId === "cesar" && state.cesarJoined) return ["cesar", "male", "female"];
  if (state.activeCrewId === "swordmaster" && state.swordMasterJoined) return ["swordmaster", "male", "female"];
  if (state.activeCrewId === "piratux" && state.piratuxJoined) return ["piratux", "male", "female"];
  return [activeId, otherId];
}

function initLechuckRoomActors() {
  const roster = getLechuckRoomRoster();
  lechuckRoomActors = roster.map((id, idx) => {
    const startX = 248 - idx * 54;
    const startY = 468 - (idx % 2) * 8;
    const p = clampLechuckFloor(startX, startY);
    return {
      id,
      x: p.x,
      y: p.y,
      tx: p.x,
      ty: p.y,
      facing: 1,
      moving: false,
      stride: 0,
      onArrive: null
    };
  });
  lechuckRoomLastTs = performance.now();
}

function commandLechuckWalk(tx, ty, onArrive = null) {
  const roster = getLechuckRoomRoster();
  if (lechuckRoomActors.length === 0 || lechuckRoomActors[0].id !== roster[0]) {
    initLechuckRoomActors();
  }
  const dest = clampLechuckFloor(tx, ty);
  const leader = lechuckRoomActors[0];
  leader.tx = dest.x;
  leader.ty = dest.y;
  leader.moving = Math.hypot(dest.x - leader.x, dest.y - leader.y) > 4;
  leader.onArrive = onArrive;
  if (!leader.moving && onArrive) {
    leader.onArrive = null;
    onArrive();
    return;
  }
  const dx = dest.x - leader.x;
  const dy = dest.y - leader.y;
  const len = Math.hypot(dx, dy) || 1;
  for (let i = 1; i < lechuckRoomActors.length; i++) {
    const f = lechuckRoomActors[i];
    const off = i * 68;
    const fp = clampLechuckFloor(dest.x - (dx / len) * off, dest.y - (dy / len) * (off * 0.28) - (i % 2) * 6);
    f.tx = fp.x;
    f.ty = fp.y;
    f.moving = true;
    f.onArrive = null;
  }
}

function updateLechuckRoomActors(now) {
  const roster = getLechuckRoomRoster();
  if (lechuckRoomActors.length === 0 || lechuckRoomActors[0].id !== roster[0]) {
    initLechuckRoomActors();
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - (lechuckRoomLastTs || now)) / 1000));
  lechuckRoomLastTs = now;

  lechuckRoomActors.forEach((a, idx) => {
    if (!a.moving) return;
    const speed = idx === 0 ? 195 : 178;
    const dx = a.tx - a.x;
    const dy = a.ty - a.y;
    const dist = Math.hypot(dx, dy);
    if (Math.abs(dx) > 1.5) a.facing = dx >= 0 ? 1 : -1;
    if (dist <= speed * dt) {
      const snapped = clampLechuckFloor(a.tx, a.ty);
      a.x = snapped.x;
      a.y = snapped.y;
      a.moving = false;
      if (a.onArrive) {
        const cb = a.onArrive;
        a.onArrive = null;
        cb();
      }
      return;
    }
    const nx = a.x + (dx / dist) * speed * dt;
    const ny = a.y + (dy / dist) * speed * dt;
    if (!isLechuckRoomBlocked(nx, ny)) {
      a.x = nx;
      a.y = ny;
    } else if (!isLechuckRoomBlocked(nx, a.y)) {
      a.x = nx;
    } else if (!isLechuckRoomBlocked(a.x, ny)) {
      a.y = ny;
    } else {
      a.moving = false;
      if (a.onArrive) {
        const cb = a.onArrive;
        a.onArrive = null;
        cb();
      }
      return;
    }
    a.stride += speed * dt;
  });
}

function drawLechuckRoomActors(rctx, t) {
  const sorted = [...lechuckRoomActors].sort((a, b) => a.y - b.y);
  sorted.forEach((a) => {
    const sc = 0.72 + ((a.y - 418) / 98) * 0.24;
    let img = null;
    let dw = 84;
    let dh = 192;
    let anchorX = 0.5;
    let sx = 0, sy = 0, sw = 0, sh = 0;
    let useSlice = false;

    if (a.id === "male" || a.id === "female") {
      const meta = SPRITE_META[a.id];
      const batSuit = state.wearingBatSuits ? (a.id === "male" ? images.maleBatman : images.femaleRobin) : null;
      const batWalk = state.wearingBatSuits ? (a.id === "male" ? images.maleBatmanWalk : images.femaleRobinWalk) : null;
      const walkImg = a.id === "male" ? images.maleWalk : images.femaleWalk;
      const idleImg = a.id === "male" ? images.maleIdle : images.femaleIdle;
      if (a.moving && batWalk && batWalk.complete && batWalk.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = batWalk.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = batWalk.naturalHeight;
        img = batWalk;
        dh = meta.idleH;
        dw = dh * (cellW / batWalk.naturalHeight);
        anchorX = 0.5;
        useSlice = true;
      } else if (batSuit && batSuit.complete && batSuit.naturalWidth > 0) {
        img = batSuit;
        dh = meta.idleH;
        dw = dh * (batSuit.naturalWidth / batSuit.naturalHeight);
        anchorX = 0.5;
      } else if (a.moving && walkImg && walkImg.complete && walkImg.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = walkImg.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = walkImg.naturalHeight;
        img = walkImg;
        dw = meta.walkCellW;
        dh = meta.walkCellH;
        anchorX = meta.walkAnchorX;
        useSlice = true;
      } else if (idleImg && idleImg.complete && idleImg.naturalWidth > 0) {
        img = idleImg;
        dw = meta.idleW;
        dh = meta.idleH;
        anchorX = meta.idleAnchorX;
      }
    } else if (a.id === "garrapata") {
      img = images.garrapataIdle;
      dw = GARRAPATA_NPC.idleW;
      dh = GARRAPATA_NPC.idleH;
    } else if (a.id === "paco") {
      const pc = state.pacoChar;
      if (pc && pc.scareTimer > 0) {
        const st = pc.scareStyle || "jump";
        const scImg = (st === "shiver" && images.pacoScareShiver && images.pacoScareShiver.complete && images.pacoScareShiver.naturalWidth > 0)
          ? images.pacoScareShiver
          : (st === "scream" && images.pacoScareScream && images.pacoScareScream.complete && images.pacoScareScream.naturalWidth > 0)
            ? images.pacoScareScream
            : (images.pacoScareJump && images.pacoScareJump.complete && images.pacoScareJump.naturalWidth > 0)
              ? images.pacoScareJump
              : images.pacoIdle;
        img = scImg;
        dh = HAMMOCK_NPC.idleH * (scImg === images.pacoScareJump ? 1.06 : 1);
        dw = dh * (scImg.naturalWidth / scImg.naturalHeight);
        anchorX = 0.5;
      } else if (pc && pc.danceTimer > 0) {
        const dStyle = pc.danceStyle || "disco";
        const dMap = {
          disco: images.pacoDanceDisco,
          robot: images.pacoDanceRobot,
          salsa: images.pacoDanceSalsa,
          moonwalk: images.pacoDanceMoonwalk
        };
        const dImg = (dMap[dStyle] && dMap[dStyle].complete && dMap[dStyle].naturalWidth > 0) ? dMap[dStyle] : images.pacoIdle;
        img = dImg;
        dh = HAMMOCK_NPC.idleH * (dStyle === "disco" ? 1.08 : 1);
        dw = dh * (dImg.naturalWidth / dImg.naturalHeight);
        anchorX = 0.5;
      } else if (a.moving && images.pacoWalk && images.pacoWalk.complete && images.pacoWalk.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = images.pacoWalk.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = images.pacoWalk.naturalHeight;
        img = images.pacoWalk;
        dh = HAMMOCK_NPC.idleH;
        dw = dh * (cellW / images.pacoWalk.naturalHeight);
        anchorX = 0.5;
        useSlice = true;
      } else {
        img = images.pacoIdle;
        dw = HAMMOCK_NPC.idleW;
        dh = HAMMOCK_NPC.idleH;
      }
    } else if (a.id === "pourata") {
      img = images.pourata;
      dw = POURATA_NPC.w;
      dh = POURATA_NPC.h;
    } else if (a.id === "pirarti") {
      img = (images.pirartiIdle && images.pirartiIdle.complete && images.pirartiIdle.naturalWidth > 0)
        ? images.pirartiIdle
        : images.bodegaLechuga;
      dw = BODEGA_NPCS.lechuga.idleW;
      dh = BODEGA_NPCS.lechuga.idleH;
    } else if (a.id === "cesar") {
      img = (images.cesarIdle && images.cesarIdle.complete && images.cesarIdle.naturalWidth > 0)
        ? images.cesarIdle
        : images.bodegaCerveza;
      dw = BODEGA_NPCS.cerveza.idleW;
      dh = BODEGA_NPCS.cerveza.idleH;
    } else if (a.id === "swordmaster") {
      img = images.swordMaster;
      dw = SWORD_MASTER_NPC.idleW;
      dh = SWORD_MASTER_NPC.idleH;
    } else if (a.id === "piratux") {
      const ptx = state.piratuxChar;
      if (ptx && ptx.weightsTimer > 0 && images.piratuxWeightsDown && images.piratuxWeightsUp && images.piratuxWeightsDown.complete && images.piratuxWeightsUp.complete) {
        const up = Math.sin((2.8 - ptx.weightsTimer) * 6.5) > 0;
        const wImg = up ? images.piratuxWeightsUp : images.piratuxWeightsDown;
        img = wImg;
        dh = (GUARD_NPC.idleH || 222) * (up ? 1.06 : 1);
        dw = dh * (wImg.naturalWidth / wImg.naturalHeight);
        anchorX = 0.5;
      } else if (ptx && ptx.photoTimer > 0 && images.piratuxPhotoAim && images.piratuxPhotoAim.complete && images.piratuxPhotoAim.naturalWidth > 0) {
        img = images.piratuxPhotoAim;
        dh = GUARD_NPC.idleH || 222;
        dw = dh * (img.naturalWidth / img.naturalHeight);
        anchorX = 0.5;
      } else {
        img = (images.piratuxCamera && images.piratuxCamera.complete && images.piratuxCamera.naturalWidth > 0)
          ? images.piratuxCamera
          : images.guardMopIdle;
        dw = GUARD_NPC.idleW || 112;
        dh = GUARD_NPC.idleH || 222;
      }
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const w = dw * sc;
    const h = dh * sc;
    let bob = 0, sway = 0, tilt = 0, sxScale = 1, syScale = 1, shScale = 1;
    if (a.moving) {
      const phase = a.stride * 0.135;
      const s = Math.sin(phase);
      const arc = Math.abs(s);
      bob = -arc * 6.5 * sc;
      sway = Math.cos(phase) * 1.3 * sc;
      tilt = !useSlice ? s * 0.058 : 0;
      if (!useSlice) {
        sxScale = 1 + (0.5 - arc) * 0.05;
        syScale = 1 - (0.5 - arc) * 0.05;
      }
      shScale = 1 - arc * 0.14;
    } else {
      const breath = Math.sin(t * 2.4 + (a.id === "female" ? 1.2 : 0));
      bob = breath * 0.7;
      syScale = 1 + breath * 0.011;
      sxScale = 1 - breath * 0.007;
    }

    const isMaleRumDrink = a.id === "male" && (state.chars.male.rumDrinkTimer || 0) > 0;
    const isMaleFallen = a.id === "male" && (state.chars.male.fallenTimer || 0) > 0;
    const isMaleRecover = a.id === "male" && (state.chars.male.recoverTimer || 0) > 0;

    const fallenImg = (state.wearingBatSuits && images.maleBatmanFallen && images.maleBatmanFallen.complete && images.maleBatmanFallen.naturalWidth > 0)
      ? images.maleBatmanFallen
      : images.maleFallen;
    if (isMaleFallen && fallenImg && fallenImg.complete && fallenImg.naturalWidth > 0) {
      const fh = SPRITE_META.male.fallenH * sc;
      const fw = fallenImg === images.maleBatmanFallen ? fh * (fallenImg.naturalWidth / fallenImg.naturalHeight) : SPRITE_META.male.fallenW * sc;
      rctx.save();
      rctx.fillStyle = "rgba(18, 8, 3, 0.44)";
      rctx.beginPath();
      rctx.ellipse(a.x, a.y - 2, 48 * sc, 11 * sc, 0, 0, Math.PI * 2);
      rctx.fill();
      rctx.translate(Math.round(a.x), Math.round(a.y));
      rctx.drawImage(fallenImg, -fw * SPRITE_META.male.fallenAnchorX, -fh + 6 * sc, fw, fh);
      if (state.chars.male.rumFaintActive) {
        for (let i = 0; i < 3; i++) {
          const ang = t * 5.2 + i * ((Math.PI * 2) / 3);
          const sx = Math.cos(ang) * 26 * sc;
          const sy = -fh * 0.62 + Math.sin(ang) * 7 * sc;
          rctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#a8ff7a";
          rctx.beginPath();
          rctx.arc(sx, sy, 4 * sc, 0, Math.PI * 2);
          rctx.fill();
        }
        rctx.font = `bold ${Math.round(13 * sc)}px 'Courier New', monospace`;
        rctx.textAlign = "center";
        rctx.fillStyle = "#ffe680";
        rctx.strokeStyle = "#1a0e06";
        rctx.lineWidth = 3;
        const hy = -fh * 0.78 - Math.abs(Math.sin(t * 3.8)) * 7 * sc;
        rctx.strokeText("Hic!", 8 * sc, hy);
        rctx.fillText("Hic!", 8 * sc, hy);
      }
      rctx.restore();
      return;
    }

    if (a.id === "paco" && state.pacoChar && state.pacoChar.scareTimer > 0) {
      const st = state.pacoChar.scareStyle || "jump";
      if (st === "shiver") {
        sway = Math.sin(t * 28) * 4.2 * sc;
        bob = -Math.abs(Math.sin(t * 14)) * 2.5 * sc;
        tilt = Math.sin(t * 24) * 0.04;
      } else if (st === "scream") {
        sway = Math.sin(t * 20) * 3.8 * sc;
        bob = -Math.abs(Math.sin(t * 11)) * 10 * sc;
        tilt = Math.sin(t * 16) * 0.05;
      } else {
        const leap = Math.abs(Math.sin(state.pacoChar.scareTimer * 5.2));
        sway = Math.sin(t * 16) * 4.5 * sc;
        bob = -leap * 30 * sc;
        tilt = Math.sin(t * 12) * 0.08;
        shScale = 1 - leap * 0.34;
      }
    } else if (a.id === "paco" && state.pacoChar && state.pacoChar.danceTimer > 0) {
      const ds = state.pacoChar.danceStyle || "disco";
      sway = Math.sin(t * (ds === "moonwalk" ? 3.2 : 5.4)) * (ds === "moonwalk" ? 20 : 12) * sc;
      bob = -Math.abs(Math.sin(t * 7.8)) * (ds === "moonwalk" ? 4 : 11) * sc;
      tilt = Math.sin(t * 5.4) * (ds === "moonwalk" ? 0.05 : 0.11);
    } else if (a.id === "pirarti" && state.pirartiChar && state.pirartiChar.eatTimer > 0) {
      bob = -Math.abs(Math.sin(t * 12)) * 5 * sc;
      tilt = Math.sin(t * 10) * 0.06;
    } else if (a.id === "cesar" && state.cesarChar && state.cesarChar.drinkTimer > 0) {
      tilt = -0.11 + Math.sin(t * 9) * 0.04;
      bob = -Math.abs(Math.sin(t * 9)) * 2.5 * sc;
    } else if (a.id === "swordmaster" && state.swordMasterChar && (state.swordMasterChar.boardGameTimer > 0 || state.swordMasterChar.volleyTimer > 0)) {
      bob = -Math.abs(Math.sin(t * 8)) * 6 * sc;
      tilt = Math.sin(t * 7) * 0.07;
    }

    rctx.save();
    // Sombra de contacto en la alfombra/suelo
    rctx.fillStyle = "rgba(18, 8, 3, 0.44)";
    rctx.beginPath();
    rctx.ellipse(a.x + sway * 0.3, a.y - 2, 26 * sc * shScale, 7.5 * sc * shScale, 0, 0, Math.PI * 2);
    rctx.fill();

    const rumTilt = isMaleRumDrink ? -0.14 + Math.sin(t * 11) * 0.04 : 0;
    const rumBob = isMaleRumDrink ? -Math.abs(Math.sin(t * 11)) * 3 * sc : 0;
    if (isMaleRecover) {
      const p = 1 - state.chars.male.recoverTimer / 0.55;
      syScale = 0.72 + p * 0.28;
      sxScale = 1.12 - p * 0.12;
    }
    rctx.translate(a.x + sway, a.y + bob + rumBob);
    if (tilt || rumTilt) rctx.rotate(tilt + rumTilt);
    rctx.scale((a.facing === -1 ? -1 : 1) * sxScale, syScale);
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    if (useSlice) {
      rctx.drawImage(img, sx, sy, sw, sh, -w * anchorX, -h, w, h);
    } else if (a.id === "female" && (state.chars.female.kickTimer || 0) > 0 && images.femaleKick && images.femaleKick.complete && images.femaleKick.naturalWidth > 0) {
      const kw = SPRITE_META.female.kickW * sc;
      const kh = SPRITE_META.female.kickH * sc;
      rctx.drawImage(images.femaleKick, -kw * SPRITE_META.female.kickAnchorX, -kh, kw, kh);
    } else if (
      a.id === "male" &&
      !a.moving &&
      !isMaleRumDrink &&
      !isMaleFallen &&
      !isMaleRecover &&
      typeof maleIdleMode !== "undefined" &&
      maleIdleMode === "rum" &&
      state.taken.botella_ron &&
      typeof drawMaleIdleRum === "function"
    ) {
      drawMaleIdleRum(rctx, img, w, h, anchorX, sc, t, maleIdleElapsed, MALE_IDLE_DUR);
    } else if (
      a.id === "female" &&
      !a.moving &&
      typeof femaleIdleMode !== "undefined" &&
      femaleIdleMode === "mirror" &&
      typeof drawFemaleIdleMirror === "function"
    ) {
      drawFemaleIdleMirror(rctx, img, w, h, anchorX, sc, t, femaleIdleElapsed, FEMALE_IDLE_DUR);
    } else {
      rctx.drawImage(img, -w * anchorX, -h, w, h);
    }
    if (a.id === "swordmaster" && state.swordMasterChar) {
      const sm = state.swordMasterChar;
      if ((sm.boardGameTimer || 0) > 0 && images.barajaEspanola && images.barajaEspanola.complete && images.barajaEspanola.naturalWidth > 0) {
        const cardProg = Math.max(0, Math.min(1, 1 - (sm.boardGameTimer / 3.6)));
        const pullEase = cardProg < 0.24
          ? 1 - Math.pow(1 - cardProg / 0.24, 3)
          : (cardProg > 0.78 ? Math.max(0, 1 - Math.pow((cardProg - 0.78) / 0.22, 2)) : 1);
        const cardW = 54 * sc * (0.72 + pullEase * 0.34);
        const cardH = cardW * (images.barajaEspanola.naturalHeight / images.barajaEspanola.naturalWidth);
        const cx = 24 * sc * pullEase;
        const cy = -h * 0.52 - Math.sin(cardProg * Math.PI) * 16 * sc;
        rctx.save();
        rctx.translate(cx, cy);
        rctx.rotate(Math.sin(t * 6) * 0.08 * pullEase);
        rctx.globalAlpha = Math.max(0.15, pullEase);
        rctx.drawImage(images.barajaEspanola, -cardW * 0.5, -cardH * 0.5, cardW, cardH);
        rctx.restore();
      } else if ((sm.volleyTimer || 0) > 0 && images.pelotaVoley && images.pelotaVoley.complete && images.pelotaVoley.naturalWidth > 0) {
        const vp = Math.max(0, Math.min(1, 1 - (sm.volleyTimer / 3.6)));
        let bx = 26 * sc, by = -h * 0.45, bRot = 0;
        if (vp < 0.44) {
          const tt = vp / 0.44;
          bx = (24 + Math.sin(tt * Math.PI) * 12) * sc;
          by = -h * 0.45 - Math.sin(tt * Math.PI * 0.85) * 95 * sc;
          bRot = tt * 3.5;
        } else if (vp < 0.82) {
          const ft = (vp - 0.44) / 0.38;
          bx = (34 + ft * 260) * sc;
          by = -h * 0.92 - Math.sin(ft * Math.PI) * 58 * sc + ft * 22 * sc;
          bRot = 3.5 + ft * 14;
        }
        if (vp < 0.82) {
          const bs = 36 * sc;
          rctx.save();
          rctx.translate(bx, by);
          rctx.rotate(bRot);
          rctx.drawImage(images.pelotaVoley, -bs * 0.5, -bs * 0.5, bs, bs);
          rctx.restore();
        }
      }
    }
    if (isMaleRumDrink) {
      rctx.save();
      rctx.translate(10 * sc, -h * 0.77);
      rctx.rotate(-0.95 - Math.abs(Math.sin(t * 11)) * 0.25);
      rctx.scale(1.04, 1.04);
      if (typeof drawRonAlmiranteBottle === "function") {
        drawRonAlmiranteBottle(rctx, sc);
      } else {
        rctx.fillStyle = "#1e6e36";
        rctx.strokeStyle = "#0b2412";
        rctx.lineWidth = 1.6;
        rctx.fillRect(-5 * sc, -16 * sc, 10 * sc, 24 * sc);
        rctx.strokeRect(-5 * sc, -16 * sc, 10 * sc, 24 * sc);
      }
      rctx.restore();
    }
    rctx.restore();
  });
}

function stepLechuckRoomLoop(now) {
  if (!lechuckRoomOpen) {
    lechuckRoomRaf = null;
    return;
  }
  drawLechuckRoom(now);
  lechuckRoomRaf = requestAnimationFrame(stepLechuckRoomLoop);
}

function getLechuckRoomCoords(e) {
  const { canvas: rCanvas } = getLechuckRoomEls();
  if (!rCanvas) return null;
  const rect = rCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 960,
    y: ((e.clientY - rect.top) / rect.height) * 540
  };
}

function hitTestLechuckRoom(e) {
  const pt = getLechuckRoomCoords(e);
  if (!pt) return null;
  if (state.lechuckWardrobeOpen && typeof LECHUCK_WARDROBE_ITEMS !== "undefined") {
    const wItem = LECHUCK_WARDROBE_ITEMS.find((it) => {
      if (state.taken[it.id] || hasItem(it.id)) return false;
      return pt.x >= it.x && pt.x <= it.x + it.w && pt.y >= it.y && pt.y <= it.y + it.h;
    });
    if (wItem) return { ...wItem, isWardrobeItem: true };
  }
  return LECHUCK_ROOM_HOTSPOTS.find((hs) => {
    if (hs.id === "botella_ron" && state.taken.botella_ron) return false;
    if (hs.id === "sword_master") {
      if (!state.swordMasterRevealed) return false;
      if (state.activeCrewId === "swordmaster" && state.swordMasterJoined) return false;
      const moved = state.swordMasterJoined || (state.swordMasterDefeated && typeof allCrewRecruited === "function" && allCrewRecruited());
      const smX = moved ? 718 : 810;
      const smY = moved ? 448 : 492;
      const smSc = moved ? 0.72 : 0.84;
      const smH = 232 * smSc;
      const smW = Math.max(96, 128 * smSc);
      return pt.x >= smX - smW * 0.5 && pt.x <= smX + smW * 0.5 && pt.y >= smY - smH && pt.y <= smY;
    }
    return pt.x >= hs.x && pt.x <= hs.x + hs.w && pt.y >= hs.y && pt.y <= hs.y + hs.h;
  }) || null;
}

function openSwordMasterDialogue() {
  const hasSword = Boolean(state.taken.espada_madera || hasItem("espada_madera"));
  SFX.click();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";
  let num = 1;

  const addOption = (label, onClick) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(num);
    btn.innerHTML = `<span class="dlg-num">${num}.</span>${label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      closeDialogue();
      onClick();
    });
    dialogueMenu.appendChild(btn);
    num++;
  };

  addOption("¡Te desafío a un duelo de espadas!", () => {
    if (!hasSword && !state.swordMasterDefeated) {
      SFX.nope();
      showLechuckRoomSpeech("¡Ni siquiera traes una espada de madera! Consigue una si te atreves a desafiarme.", 4200);
      return;
    }
    const facedCount = typeof getDistinctPiratesFacedCount === "function" ? getDistinctPiratesFacedCount() : 0;
    if (!state.swordMasterDefeated && facedCount < 2) {
      SFX.nope();
      showLechuckRoomSpeech(
        `No voy a malgastar mi tiempo contigo. Primero enfréntate al menos a dos piratas distintos en duelo de insultos (llevas ${facedCount}/2).`,
        5000
      );
      return;
    }
    startSwordDuel("swordmaster");
  });

  if (state.swordMasterDefeated && !state.swordMasterJoined) {
    if (typeof allCrewRecruited === "function" && allCrewRecruited()) {
      addOption("Ya tenemos a toda la tripulación. ¡Únete a nosotros!", () => {
        state.swordMasterJoined = true;
        SFX.treasureFanfare();
        if (typeof syncCharacterUI === "function") syncCharacterUI();
        showToast("La Maestra de la Espada se une a tu tripulación");
        showLechuckRoomSpeech(
          "¡Impresionante! Has reunido a toda la tripulación. ¡Me uno a vosotros y la puerta queda abierta!",
          4800
        );
      });
    } else {
      addOption("¿Quién me falta por reclutar?", () => {
        const missing = [];
        if (!state.garrapataJoined) missing.push("Garrapata");
        if (!state.pacoJoined) missing.push("Paco");
        if (!state.pourataJoined) missing.push("Pourata");
        if (!state.pirartiJoined) missing.push("PirArti");
        if (!state.cesarJoined) missing.push("Cesar");
        SFX.nope();
        showLechuckRoomSpeech(
          `Todavía te falta reclutar a: ${missing.join(", ")}. ¡Usa la llave en el armario!`,
          4800
        );
      });
    }
  }

  addOption("¿Qué puedes decirme de Naruto?", () => {
    openSwordMasterNarutoMenu();
  });

  addOption("¿Cuál es el código para acceder a la batcueva?", () => {
    showLechuckRoomSpeech("Humm, creo que tiene que ver con el guionista de esta aberración.", 3600);
    setTimeout(() => {
      if (!lechuckRoomOpen) return;
      showLechuckRoomSpeech("Su cumpleaños, tal vez...", 2800);
    }, 3700);
    setTimeout(() => {
      if (!lechuckRoomOpen) return;
      showLechuckRoomSpeech("Hay alguien de la tripulación que te lo podrá decir.", 3600);
    }, 6600);
  });

  addOption("Ahora vuelvo...", () => {
    showLechuckRoomSpeech(
      state.swordMasterJoined ? "¡Cuando quieras practicamos un duelo o jugamos una partida!" : "¡Aquí te espero, grumete!"
    );
  });

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Hablar</span> con Maestra de la Espada`;
}

function openSwordMasterNarutoMenu() {
  registerEasterEgg("swordmaster_naruto", "Naruto (Maestra de la Espada)");
  hideLechuckRoomSpeech();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const hdr = document.createElement("div");
  hdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.4vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent = "Maestra de la Espada: «¿Quieres ir al enlace sobre Naruto?»";
  dialogueMenu.appendChild(hdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = SWORD_MASTER_NARUTO_URL;
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, ir al enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showToast("★ Abriendo el enlace de Naruto en el navegador... ★");
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No, mejor volvemos`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showLechuckRoomSpeech("¡Tú te lo pierdes! ¡Deberas verlo algún día!");
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Hablar</span> con Maestra de la Espada — Naruto`;
}

function handleLechuckRoomClick(hs) {
  if (!hs) return;
  if (hs.isWardrobeItem) {
    if (state.taken[hs.id] || hasItem(hs.id)) return;
    const verb = state.verbLocked ? state.currentVerb : "Coger";
    const lookTexts = {
      boina: "Una elegante boina de paño negro. ¡Tiene pinta de quedarle de lujo a Pirata Garrapata!",
      cinta_temazos: "Una cinta de radiocassette con la etiqueta «Temazos piratas» escrita a rotulador.",
      camara_fotos: "Una cámara de fotos de juguete de colores. ¡Saca flashes de mentira cuando aprietas el botón!",
      abrelatas_garfios: "Un abrelatas especial diseñado para garfios oxidados. Muy útil para cualquier pirata manco.",
      sazonador_lechugas: "Un frasco de sazonador especial para lechugas. ¡Ideal para conquistar el estómago de PirArti!",
      birrete_estudiante: "Un birrete de estudiante con borla dorada. ¡Seguro que al Grumete Cesar le viene de perlas!"
    };
    if (verb === "Mirar") {
      showLechuckRoomSpeech(lookTexts[hs.id] || `Es ${hs.name}.`, 4200);
      return;
    }
    state.taken[hs.id] = true;
    addItem(hs.id, hs.name);
    if (hs.id === "cinta_temazos") state.temazosUnlocked = true;
    SFX.pickup();
    showLechuckRoomSpeech(`¡Me llevo ${hs.name}!`, 3000);
    return;
  }
  const verb = state.verbLocked ? state.currentVerb : (
    hs.id === "cuadro_cinturon" ? "Mirar" :
    hs.id === "botella_ron" ? "Coger" :
    hs.id === "sword_master" ? "Hablar" :
    hs.id === "salir_camara_lechuck" ? "Moverse" : "Abrir"
  );
  if (hs.id === "salir_camara_lechuck") {
    SFX.stairsStep();
    exitLechuckRoom();
    return;
  }
  if (hs.id === "cofre_calavera") {
    if (verb === "Mirar") {
      showLechuckRoomSpeech(
        state.calaveraChestOpened
          ? "El cofre está abierto y vacío. Solo guardaba aquella gloriosa bandera del pollo de goma."
          : "Un cofre pirata de madera reforzado con hierro. ¡A ver qué esconde dentro!",
        3800
      );
      return;
    }
    if (!state.calaveraChestOpened) {
      state.calaveraChestOpened = true;
      state.taken.bandera_pollo = true;
      addItem("bandera_pollo", "Bandera de pollo de goma", [738, 360]);
      SFX.chestOpen ? SFX.chestOpen() : SFX.treasureFanfare();
      if (typeof SFX.treasureFanfare === "function") SFX.treasureFanfare();
      showToast("🏴 ¡Encontraste: Bandera de pollo de goma!");
      showLechuckRoomSpeech("¡Anda! ¡Una bandera pirata con la imagen de un pollo de goma! ¡Es una obra de arte!", 4400);
    } else {
      showLechuckRoomSpeech("El cofre ya está abierto y vacío. ¡Solo tenía la bandera del pollo de goma!", 3600);
    }
    return;
  }
  if (hs.id === "sword_master") {
    if (verb === "Mirar") {
      if (!state.swordMasterDefeated) {
        showLechuckRoomSpeech("Es la temida Maestra de la Espada. Guarda la puerta de LeChuck con gesto implacable y un pulso de hierro.", 4400);
      } else if (!state.swordMasterJoined) {
        showLechuckRoomSpeech("La Maestra de la Espada espera junto a la puerta. Solo se unirá cuando convenzamos a toda la tripulación.", 4400);
      } else {
        showLechuckRoomSpeech("¡Nuestra Maestra de la Espada! Siempre lista para un duelo de insultos o una partida de juegos de mesa.", 4200);
      }
      return;
    }
    openSwordMasterDialogue();
    return;
  }
  if (hs.id === "botella_ron") {
    if (state.taken.botella_ron) return;
    if (verb === "Mirar") {
      showLechuckRoomSpeech("Ron almirante. Vaya, esto es peor que anticongelante", 4200);
      return;
    }
    state.taken.botella_ron = true;
    addItem("botella_ron", "Ron Almirante");
    showLechuckRoomSpeech("¡Me llevo esta botella de ron Almirante!", 3200);
    return;
  }
  if (hs.id === "cuadro_cinturon") {
    SFX.click();
    if (verb === "Mirar" || !state.verbLocked) {
      openCuadroCinturonMenu();
    } else {
      showLechuckRoomSpeech("Es un cuadro enorme de «Cinturón de Castidad». Si lo miro de cerca seguro que veo algún detalle...");
    }
    return;
  }
  if (hs.id === "puerta_lechuck") {
    if (!state.swordMasterRevealed) {
      state.swordMasterRevealed = true;
      const revealAfterVideo = () => {
        showLechuckRoomSpeech(
          "¡Alto ahí! Nadie pasa por esta puerta sin derrotarme antes en un duelo de espadas e insultos.",
          4800
        );
      };
      if (typeof playCinematicVideo === "function" && typeof SWORD_MASTER_VIDEO_SRC === "string") {
        playCinematicVideo(SWORD_MASTER_VIDEO_SRC, revealAfterVideo);
      } else {
        revealAfterVideo();
      }
      return;
    }
    if (!state.swordMasterDefeated) {
      if (state.taken.espada_madera || hasItem("espada_madera")) {
        openSwordMasterDialogue();
      } else {
        SFX.nope();
        showLechuckRoomSpeech("¡Ni siquiera traes una espada de madera! Consigue una si te atreves a desafiarme.", 4200);
      }
      return;
    }
    if (!state.swordMasterJoined) {
      if (typeof allCrewRecruited === "function" && allCrewRecruited()) {
        state.swordMasterJoined = true;
        SFX.treasureFanfare();
        if (typeof syncCharacterUI === "function") syncCharacterUI();
        showToast("La Maestra de la Espada se une a tu tripulación");
        showLechuckRoomSpeech(
          "¡Impresionante! Has reunido a toda la tripulación. ¡Me uno a vosotros y la puerta queda abierta!",
          4800
        );
      } else {
        const missing = [];
        if (!state.garrapataJoined) missing.push("Garrapata");
        if (!state.pacoJoined) missing.push("Paco");
        if (!state.pourataJoined) missing.push("Pourata");
        if (!state.pirartiJoined) missing.push("PirArti");
        if (!state.cesarJoined) missing.push("Cesar");
        SFX.nope();
        showLechuckRoomSpeech(
          `Todavía no puedes pasar. Aún te falta reclutar a: ${missing.join(", ")}. ¡Usa la llave en el armario!`,
          5000
        );
      }
      return;
    }
    SFX.stairsStep();
    enterTronoLechuck();
    return;
  }
  if (hs.id === "armario_lechuck") {
    if (verb === "Mirar") {
      showLechuckRoomSpeech("Un armario muy grande de madera maciza. Está cerrado con llave.");
    } else {
      SFX.nope();
      showLechuckRoomSpeech("El armario está cerrado con llave. Necesito conseguir la llave para abrirlo.");
    }
  }
}

function initLechuckRoomEvents() {
  if (lechuckRoomEventsReady) return;
  const { canvas: rCanvas, backBtn, cuadroOverlay } = getLechuckRoomEls();
  if (!rCanvas) return;
  lechuckRoomEventsReady = true;

  rCanvas.addEventListener("mousemove", (e) => {
    if (!lechuckRoomOpen) return;
    const hit = hitTestLechuckRoom(e);
    lechuckRoomHoverId = hit ? hit.id : null;
    rCanvas.style.cursor = hit ? "pointer" : "crosshair";
    updateStatus(hit ? hit.name : "");
  });

  rCanvas.addEventListener("click", (e) => {
    if (!lechuckRoomOpen) return;
    e.stopPropagation();
    const pt = getLechuckRoomCoords(e);
    const hit = hitTestLechuckRoom(e);
    if (!hit) {
      if (pt) commandLechuckWalk(pt.x, pt.y);
      return;
    }
    const smMoved = state.swordMasterJoined || (state.swordMasterDefeated && typeof allCrewRecruited === "function" && allCrewRecruited());
    const walkTargets = {
      salir_camara_lechuck: { x: 140, y: 472 },
      armario_lechuck: { x: 348, y: 432 },
      botella_ron: { x: 484, y: 428 },
      cuadro_cinturon: { x: 565, y: 428 },
      cofre_calavera: { x: 642, y: 468 },
      sword_master: smMoved ? { x: 626, y: 454 } : { x: 696, y: 472 },
      puerta_lechuck: { x: 778, y: 458 }
    };
    const dest = hit.isWardrobeItem
      ? { x: 348, y: 432 }
      : (walkTargets[hit.id] || { x: hit.x + hit.w * 0.5, y: 456 });
    commandLechuckWalk(dest.x, dest.y, () => {
      handleLechuckRoomClick(hit);
    });
  });

  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.stairsStep();
      exitLechuckRoom();
    });
  }

  if (cuadroOverlay) {
    cuadroOverlay.addEventListener("click", (e) => {
      e.stopPropagation();
      closeCuadroOverlay();
      closeDialogue();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lechuckRoomOpen) return;
    if (e.key === "Escape") {
      const { cuadroOverlay: co } = getLechuckRoomEls();
      if (co && co.classList.contains("visible")) {
        e.preventDefault();
        closeCuadroOverlay();
        closeDialogue();
      } else {
        e.preventDefault();
        exitLechuckRoom();
      }
    }
  });
}

function enterLechuckRoom() {
  initLechuckRoomEvents();
  ensureLechuckRoomFlags();
  cancelSequence();
  closeDialogue();
  closeSpyglassOverlay();
  closeCuadroOverlay();
  hideLechuckRoomSpeech();
  initLechuckRoomActors();
  const { overlay } = getLechuckRoomEls();
  if (!overlay) return;
  lechuckRoomOpen = true;
  overlay.classList.add("visible");
  if (chapterTagEl) chapterTagEl.textContent = "Cámara · Puerta de LeChuck";
  showToast("☠ Cámara del Armario y la Puerta de LeChuck");
  if (lechuckRoomRaf) cancelAnimationFrame(lechuckRoomRaf);
  lechuckRoomRaf = requestAnimationFrame(stepLechuckRoomLoop);
}

function exitLechuckRoom() {
  lechuckRoomOpen = false;
  lechuckRoomHoverId = null;
  if (lechuckRoomRaf) {
    cancelAnimationFrame(lechuckRoomRaf);
    lechuckRoomRaf = null;
  }
  closeCuadroOverlay();
  closeDialogue();
  hideLechuckRoomSpeech();
  const { overlay } = getLechuckRoomEls();
  if (overlay) overlay.classList.remove("visible");
  if (chapterTagEl) chapterTagEl.textContent = "Pasillo · Puerta de la Calavera";
  updateStatus("");
}

/* =====================================================================
 * CAMAROTE DEL CAPITÁN LECHUCK (estancia tras la puerta de Sword Master)
 * ===================================================================== */
let tronoLechuckOpen = false;
let tronoLechuckRaf = null;
let tronoLechuckEventsReady = false;
let tronoLechuckSpeechTimer = null;
let tronoLechuckHoverId = null;
let tronoLechuckActors = [];
let tronoLechuckLastTs = 0;
let tronoLechuckStandStart = 0;
let tronoLechuckFadeStart = 0;
let tronoRealSmRunStart = 0;
let tronoRealCrewStart = 0;
let tronoRealConfetti = [];
let tronoRealConfettiStart = 0;

// Orden exacto de las 8 cinemáticas descargadas del Final Real
const FINAL_REAL_VIDEOS = [
  { id: "final_juancalimocho", title: "Juancalimocho",      src: "./assets/media/final_juancalimocho.mp4" },
  { id: "final_sword_master",  title: "Sword Master",       src: "./assets/media/final_sword_master.mp4" },
  { id: "final_garrapata",     title: "Pirata Garrapata",   src: "./assets/media/final_garrapata.mp4" },
  { id: "final_pou",           title: "Pourata",            src: "./assets/media/final_pou.mp4" },
  { id: "final_cesar",         title: "Grumete César",      src: "./assets/media/final_cesar.mp4" },
  { id: "final_arti",          title: "PirArti",            src: "./assets/media/final_arti.mp4" },
  { id: "final_paco",          title: "Pirata Paco",        src: "./assets/media/final_paco.mp4" },
  { id: "final_tux",           title: "PiraTux",            src: "./assets/media/final_tux.mp4" }
];

function spawnRealEndingConfetti() {
  const palette = ["#ffe26a", "#ff4d6d", "#4cc9f0", "#52e58c", "#ff9f1c", "#c77dff", "#ffffff", "#ff6ee7"];
  tronoRealConfetti = [];
  for (let i = 0; i < 165; i++) {
    tronoRealConfetti.push({
      x: Math.random() * 960,
      y: -20 - Math.random() * 520,
      vx: (Math.random() - 0.5) * 44,
      vy: 68 + Math.random() * 110,
      w: 5 + Math.random() * 7,
      h: 7 + Math.random() * 9,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 8,
      sway: 1.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
      round: i % 5 === 0
    });
  }
  tronoRealConfettiStart = performance.now();
}

function playRealEndingVideoSequence(onDone) {
  const existing = document.getElementById("final-real-cinema-overlay");
  if (existing) existing.remove();

  // Pausar la música de fondo durante todo el Final Real para escuchar solo las cinemáticas
  const wasPlayingMusic = typeof customMusic !== "undefined" && customMusic && !customMusic.paused && !customMusic.ended;
  if (typeof customMusic !== "undefined" && customMusic) {
    try { customMusic.pause(); } catch (_) {}
  }

  let idx = 0;
  let autoSkipTimer = null;
  const clearSkip = () => {
    if (autoSkipTimer) { clearTimeout(autoSkipTimer); autoSkipTimer = null; }
  };

  const overlay = document.createElement("div");
  overlay.id = "final-real-cinema-overlay";
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "background:radial-gradient(circle at 50% 40%, #17120c, #040302)",
    "display:flex",
    "flex-direction:column",
    "align-items:center",
    "justify-content:center",
    "z-index:10000",
    "padding:20px",
    "gap:14px"
  ].join(";");

  overlay.innerHTML = `
    <div id="final-real-cinema-header" style="color:#ffe26a;font-family:Georgia,serif;font-size:clamp(16px,2.4vw,24px);font-weight:bold;text-align:center;text-shadow:0 2px 10px rgba(255,190,40,0.4);"></div>
    <div style="position:relative;max-width:92vw;max-height:72vh;width:min(960px,92vw);aspect-ratio:16/9;background:#000;border:2px solid #d4a644;border-radius:10px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,0.85);display:flex;align-items:center;justify-content:center;">
      <video id="final-real-cinema-video" playsinline controls style="width:100%;height:100%;object-fit:contain;background:#000;"></video>
      <div id="final-real-cinema-fallback" style="display:none;position:absolute;inset:0;padding:24px;color:#f3e6c8;font-family:Georgia,serif;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;background:rgba(12,8,5,0.94);">
        <div style="font-size:22px;color:#ffe26a;">🎬 Cinemática pendiente de archivo</div>
        <div id="final-real-cinema-fb-name" style="font-size:15px;color:#e6d5b2;"></div>
        <div style="font-size:12px;color:#a89578;">Coloca el vídeo correspondiente en assets/media/ para reproducirlo automáticamente.</div>
      </div>
    </div>
    <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
      <button id="btn-final-real-next" type="button" style="cursor:pointer;background:linear-gradient(180deg,#f2c85b,#c99024);color:#1d1106;border:2px solid #fff0b0;border-radius:8px;padding:10px 22px;font-size:15px;font-weight:bold;">Siguiente ›</button>
      <button id="btn-final-real-skip" type="button" style="cursor:pointer;background:rgba(40,28,18,0.9);color:#f3e6c8;border:1px solid #8a6c3a;border-radius:8px;padding:10px 20px;font-size:14px;">Ir al final</button>
    </div>
  `;

  document.body.appendChild(overlay);
  const hdr = overlay.querySelector("#final-real-cinema-header");
  const vid = overlay.querySelector("#final-real-cinema-video");
  const fb = overlay.querySelector("#final-real-cinema-fallback");
  const fbName = overlay.querySelector("#final-real-cinema-fb-name");
  const nextBtn = overlay.querySelector("#btn-final-real-next");
  const skipBtn = overlay.querySelector("#btn-final-real-skip");

  function finish() {
    clearSkip();
    try { vid.pause(); } catch (_) {}
    overlay.remove();
    if (wasPlayingMusic && typeof customMusic !== "undefined" && customMusic && !customMusic.ended) {
      try {
        const p = customMusic.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {}
    }
    if (typeof onDone === "function") onDone();
  }

  function loadCurrent() {
    clearSkip();
    if (idx >= FINAL_REAL_VIDEOS.length) {
      finish();
      return;
    }
    const item = FINAL_REAL_VIDEOS[idx];
    if (typeof unlockVideoBySrc === "function") unlockVideoBySrc(item.src);
    const displayName = item.id === "final_juancalimocho"
      ? ((state.chars && state.chars.male && state.chars.male.name) || item.title)
      : item.title;
    if (hdr) hdr.textContent = `Final Real · ${idx + 1}/${FINAL_REAL_VIDEOS.length} — ${displayName}`;
    if (nextBtn) nextBtn.textContent = idx === FINAL_REAL_VIDEOS.length - 1 ? "Finalizar ›" : "Siguiente ›";
    if (fb) fb.style.display = "none";
    if (vid) {
      vid.style.display = "block";
      vid.src = item.src;
      vid.currentTime = 0;
      vid.load();
      const p = vid.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }

  function showFallback() {
    clearSkip();
    const item = FINAL_REAL_VIDEOS[idx];
    if (vid) vid.style.display = "none";
    if (fb) fb.style.display = "flex";
    if (fbName && item) fbName.textContent = `${item.title} (${item.src})`;
    autoSkipTimer = setTimeout(() => {
      idx++;
      loadCurrent();
    }, 1800);
  }

  if (vid) {
    vid.addEventListener("ended", () => {
      idx++;
      loadCurrent();
    });
    vid.addEventListener("error", () => showFallback());
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      idx++;
      loadCurrent();
    });
  }
  if (skipBtn) {
    skipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      finish();
    });
  }

  loadCurrent();
}

function getTronoLechuckEls() {
  return {
    overlay: document.getElementById("trono-lechuck-overlay"),
    canvas: document.getElementById("trono-lechuck-canvas"),
    backBtn: document.getElementById("trono-back-btn"),
    speech: document.getElementById("trono-lechuck-speech")
  };
}

function showTronoLechuckSpeech(text, ms = 4200) {
  const { speech } = getTronoLechuckEls();
  if (!speech) return;
  clearTimeout(tronoLechuckSpeechTimer);
  speech.textContent = text;
  speech.style.display = "block";
  tronoLechuckSpeechTimer = setTimeout(() => {
    speech.style.display = "none";
  }, ms);
}

function hideTronoLechuckSpeech() {
  const { speech } = getTronoLechuckEls();
  clearTimeout(tronoLechuckSpeechTimer);
  if (speech) speech.style.display = "none";
}

function isTronoBlocked(x, y) {
  const pad = 16;
  const obs = typeof LECHUCK_THRONE_OBSTACLES !== "undefined" ? LECHUCK_THRONE_OBSTACLES : [];
  for (let i = 0; i < obs.length; i++) {
    const o = obs[i];
    if (x >= o.x - pad && x <= o.x + o.w + pad && y >= o.y - 6 && y <= o.y + o.h + 6) {
      return true;
    }
  }
  return false;
}

function clampToTronoWalkable(rawX, rawY) {
  let x = Math.max(168, Math.min(758, rawX));
  let y = Math.max(368, Math.min(504, rawY));
  if (!isTronoBlocked(x, y)) return { x, y };

  // Empujar suavemente fuera del mueble/obstáculo más cercano
  const candidates = [];
  for (let r = 14; r <= 240; r += 16) {
    for (let a = 0; a < 16; a++) {
      const ang = (a / 16) * Math.PI * 2;
      const cx = Math.max(168, Math.min(758, x + Math.cos(ang) * r));
      const cy = Math.max(368, Math.min(504, y + Math.sin(ang) * r * 0.72));
      if (!isTronoBlocked(cx, cy)) {
        const d = Math.hypot(cx - x, cy - y);
        candidates.push({ x: cx, y: cy, d });
      }
    }
    if (candidates.length > 0) break;
  }
  if (candidates.length === 0) return { x: 356, y: 428 };
  candidates.sort((a, b) => a.d - b.d);
  return { x: candidates[0].x, y: candidates[0].y };
}

function initTronoLechuckActors() {
  const roster = typeof getLechuckRoomRoster === "function" ? getLechuckRoomRoster() : ["male", "female"];
  tronoLechuckActors = roster.map((id, idx) => {
    const startX = idx === 0 ? 318 : idx === 1 ? 256 : 212;
    const startY = idx === 0 ? 416 : idx === 1 ? 412 : 408;
    const p = clampToTronoWalkable(startX, startY);
    return {
      id,
      x: p.x,
      y: p.y,
      tx: p.x,
      ty: p.y,
      facing: 1,
      moving: false,
      stride: 0,
      onArrive: null
    };
  });
  tronoLechuckLastTs = performance.now();
}

function commandTronoLechuckWalk(tx, ty, onArrive = null) {
  const roster = typeof getLechuckRoomRoster === "function" ? getLechuckRoomRoster() : ["male", "female"];
  if (tronoLechuckActors.length === 0 || tronoLechuckActors[0].id !== roster[0]) {
    initTronoLechuckActors();
  }
  const dest = clampToTronoWalkable(tx, ty);
  const leader = tronoLechuckActors[0];
  leader.tx = dest.x;
  leader.ty = dest.y;
  leader.onArrive = onArrive;
  const dist = Math.hypot(dest.x - leader.x, dest.y - leader.y);
  if (dist < 10) {
    leader.moving = false;
    if (typeof onArrive === "function") {
      leader.onArrive = null;
      onArrive();
    }
    return;
  }
  leader.moving = true;
  leader.facing = dest.x >= leader.x ? 1 : -1;

  for (let i = 1; i < tronoLechuckActors.length; i++) {
    const f = tronoLechuckActors[i];
    const dir = leader.facing || 1;
    const fPos = clampToTronoWalkable(dest.x - dir * (58 * i), dest.y - 6 * (i % 2));
    f.tx = fPos.x;
    f.ty = fPos.y;
    f.moving = true;
    f.onArrive = null;
  }
}

function updateTronoLechuckActors(now) {
  const roster = typeof getLechuckRoomRoster === "function" ? getLechuckRoomRoster() : ["male", "female"];
  if (tronoLechuckActors.length === 0 || tronoLechuckActors[0].id !== roster[0]) {
    initTronoLechuckActors();
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - (tronoLechuckLastTs || now)) / 1000));
  tronoLechuckLastTs = now;

  tronoLechuckActors.forEach((a, idx) => {
    if (!a.moving) return;
    const dx = a.tx - a.x;
    const dy = a.ty - a.y;
    const dist = Math.hypot(dx, dy);
    const speed = idx === 0 ? 158 : 142;
    if (dist <= speed * dt + 2) {
      const snapped = clampToTronoWalkable(a.tx, a.ty);
      a.x = snapped.x;
      a.y = snapped.y;
      a.moving = false;
      if (idx === 0 && typeof a.onArrive === "function") {
        const cb = a.onArrive;
        a.onArrive = null;
        cb();
      }
      return;
    }
    const nx = a.x + (dx / dist) * speed * dt;
    const ny = a.y + (dy / dist) * speed * dt;

    // Deslizamiento natural si el siguiente paso toca un mueble
    if (!isTronoBlocked(nx, ny)) {
      a.x = nx;
      a.y = ny;
    } else if (!isTronoBlocked(nx, a.y)) {
      a.x = nx;
    } else if (!isTronoBlocked(a.x, ny)) {
      a.y = ny;
    } else {
      a.moving = false;
      if (idx === 0 && typeof a.onArrive === "function") {
        const cb = a.onArrive;
        a.onArrive = null;
        cb();
      }
      return;
    }
    a.facing = dx >= 0 ? 1 : -1;
    a.stride += speed * dt;
  });
}

function drawTronoLechuckActors(rctx, t) {
  const sorted = [...tronoLechuckActors].sort((a, b) => a.y - b.y);
  sorted.forEach((a) => {
    // Escala en perspectiva acorde al camarote de LeChuck
    const sc = 0.68 + ((a.y - 368) / 136) * 0.24;
    let img = null;
    let dw = 84;
    let dh = 192;
    let anchorX = 0.5;
    let sx = 0, sy = 0, sw = 0, sh = 0;
    let useSlice = false;

    if (a.id === "male" || a.id === "female") {
      const meta = SPRITE_META[a.id];
      const batSuit = state.wearingBatSuits ? (a.id === "male" ? images.maleBatman : images.femaleRobin) : null;
      const batWalk = state.wearingBatSuits ? (a.id === "male" ? images.maleBatmanWalk : images.femaleRobinWalk) : null;
      const walkImg = a.id === "male" ? images.maleWalk : images.femaleWalk;
      const idleImg = a.id === "male" ? images.maleIdle : images.femaleIdle;
      if (a.moving && batWalk && batWalk.complete && batWalk.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = batWalk.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = batWalk.naturalHeight;
        img = batWalk;
        dh = meta.idleH;
        dw = dh * (cellW / batWalk.naturalHeight);
        anchorX = 0.5;
        useSlice = true;
      } else if (batSuit && batSuit.complete && batSuit.naturalWidth > 0) {
        img = batSuit;
        dh = meta.idleH;
        dw = dh * (batSuit.naturalWidth / batSuit.naturalHeight);
        anchorX = 0.5;
      } else if (a.moving && walkImg && walkImg.complete && walkImg.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = walkImg.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = walkImg.naturalHeight;
        img = walkImg;
        dw = meta.walkCellW;
        dh = meta.walkCellH;
        anchorX = meta.walkAnchorX;
        useSlice = true;
      } else if (idleImg && idleImg.complete && idleImg.naturalWidth > 0) {
        img = idleImg;
        dw = meta.idleW;
        dh = meta.idleH;
        anchorX = meta.idleAnchorX;
      }
    } else if (a.id === "garrapata") {
      img = images.garrapataIdle;
      dw = GARRAPATA_NPC.idleW;
      dh = GARRAPATA_NPC.idleH;
    } else if (a.id === "paco") {
      if (a.moving && images.pacoWalk && images.pacoWalk.complete && images.pacoWalk.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = images.pacoWalk.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = images.pacoWalk.naturalHeight;
        img = images.pacoWalk;
        dh = HAMMOCK_NPC.idleH;
        dw = dh * (cellW / images.pacoWalk.naturalHeight);
        anchorX = 0.5;
        useSlice = true;
      } else {
        img = images.pacoIdle;
        dw = HAMMOCK_NPC.idleW;
        dh = HAMMOCK_NPC.idleH;
      }
    } else if (a.id === "pourata") {
      img = images.pourata;
      dw = POURATA_NPC.w;
      dh = POURATA_NPC.h;
    } else if (a.id === "pirarti") {
      img = (images.pirartiIdle && images.pirartiIdle.complete && images.pirartiIdle.naturalWidth > 0)
        ? images.pirartiIdle
        : images.bodegaLechuga;
      dw = BODEGA_NPCS.lechuga.idleW;
      dh = BODEGA_NPCS.lechuga.idleH;
    } else if (a.id === "cesar") {
      img = (images.cesarIdle && images.cesarIdle.complete && images.cesarIdle.naturalWidth > 0)
        ? images.cesarIdle
        : images.bodegaCerveza;
      dw = BODEGA_NPCS.cerveza.idleW;
      dh = BODEGA_NPCS.cerveza.idleH;
    } else if (a.id === "swordmaster") {
      img = images.swordMaster;
      dw = SWORD_MASTER_NPC.idleW;
      dh = SWORD_MASTER_NPC.idleH;
    } else if (a.id === "piratux") {
      img = (images.piratuxCamera && images.piratuxCamera.complete && images.piratuxCamera.naturalWidth > 0)
        ? images.piratuxCamera
        : images.guardMopIdle;
      dw = GUARD_NPC.idleW || 112;
      dh = GUARD_NPC.idleH || 222;
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const w = dw * sc;
    const h = dh * sc;
    let bob = 0, sway = 0, tilt = 0, sxScale = 1, syScale = 1, shScale = 1;
    if (a.moving) {
      const phase = a.stride * 0.135;
      const s = Math.sin(phase);
      const arc = Math.abs(s);
      bob = -arc * 6.0 * sc;
      sway = Math.cos(phase) * 1.2 * sc;
      tilt = !useSlice ? s * 0.056 : 0;
      if (!useSlice) {
        sxScale = 1 + (0.5 - arc) * 0.05;
        syScale = 1 - (0.5 - arc) * 0.05;
      }
      shScale = 1 - arc * 0.14;
    } else {
      const breath = Math.sin(t * 2.4 + (a.id === "female" ? 1.2 : 0));
      bob = breath * 0.7;
      syScale = 1 + breath * 0.011;
      sxScale = 1 - breath * 0.007;
    }

    rctx.save();
    rctx.fillStyle = "rgba(18, 8, 3, 0.48)";
    rctx.beginPath();
    rctx.ellipse(a.x + sway * 0.3, a.y - 2, 26 * sc * shScale, 7.5 * sc * shScale, 0, 0, Math.PI * 2);
    rctx.fill();

    rctx.translate(Math.round(a.x + sway), Math.round(a.y + bob));
    if (tilt) rctx.rotate(tilt);
    rctx.scale((a.facing === -1 ? -1 : 1) * sxScale, syScale);
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    const isMaleDuelPose =
      a.id === "male" &&
      (tronoDuelPhase === "male_draw" ||
       tronoDuelPhase === "lechuck_reply" ||
       tronoDuelPhase === "male_reply" ||
       tronoDuelPhase === "female_kick" ||
       tronoDuelPhase === "lechuck_down" ||
       tronoDuelPhase === "choice");

    if (
      isMaleDuelPose &&
      images.maleWoodenSword && images.maleWoodenSword.complete && images.maleWoodenSword.naturalWidth > 0
    ) {
      const mImg = images.maleWoodenSword;
      const mh = h * 1.02;
      const mw = mh * (mImg.naturalWidth / mImg.naturalHeight);
      const lungeX = tronoDuelPhase === "male_reply" ? Math.sin(t * 14) * 4 * sc : 0;
      const pointTilt = (tronoDuelPhase === "lechuck_down" || tronoDuelPhase === "choice") ? 0.14 : 0;
      rctx.save();
      rctx.translate(lungeX, 0);
      rctx.rotate(pointTilt);
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = "high";
      rctx.drawImage(mImg, -mw * 0.34, -mh, mw, mh);
      rctx.restore();
    } else if (
      a.id === "female" &&
      tronoDuelPhase === "female_kick" &&
      images.femaleKick && images.femaleKick.complete && images.femaleKick.naturalWidth > 0
    ) {
      const kw = SPRITE_META.female.kickW * sc;
      const kh = SPRITE_META.female.kickH * sc;
      rctx.drawImage(images.femaleKick, -kw * SPRITE_META.female.kickAnchorX, -kh, kw, kh);
    } else if (useSlice) {
      rctx.drawImage(img, sx, sy, sw, sh, -w * anchorX, -h, w, h);
    } else if (
      a.id === "male" &&
      !a.moving &&
      tronoDuelPhase === "none" &&
      typeof maleIdleMode !== "undefined" &&
      maleIdleMode === "rum" &&
      state.taken.botella_ron &&
      typeof drawMaleIdleRum === "function"
    ) {
      drawMaleIdleRum(rctx, img, w, h, anchorX, sc, t, maleIdleElapsed, MALE_IDLE_DUR);
    } else if (
      a.id === "female" &&
      !a.moving &&
      tronoDuelPhase === "none" &&
      typeof femaleIdleMode !== "undefined" &&
      femaleIdleMode === "mirror" &&
      typeof drawFemaleIdleMirror === "function"
    ) {
      drawFemaleIdleMirror(rctx, img, w, h, anchorX, sc, t, femaleIdleElapsed, FEMALE_IDLE_DUR);
    } else {
      rctx.drawImage(img, -w * anchorX, -h, w, h);
    }
    rctx.restore();
  });
}

let tronoDuelPhase = "none"; // "none" | "male_draw" | "lechuck_reply" | "male_reply" | "female_kick" | "lechuck_down" | "choice" | "ended"
let tronoDuelTimers = [];
let tronoShakeTimer = 0;

function isTronoDuelLocked() {
  return (
    tronoDuelPhase === "male_draw" ||
    tronoDuelPhase === "lechuck_reply" ||
    tronoDuelPhase === "male_reply" ||
    tronoDuelPhase === "female_kick" ||
    (typeof tronoDuelPhase === "string" && tronoDuelPhase.startsWith("real_"))
  );
}

function clearTronoDuelTimers() {
  tronoDuelTimers.forEach((id) => clearTimeout(id));
  tronoDuelTimers = [];
}

function drawTronoWoodenSword(rctx, sc) {
  rctx.save();
  rctx.lineJoin = "round";
  rctx.lineCap = "round";
  // Pomo y empuñadura roja
  rctx.fillStyle = "#e2a936";
  rctx.strokeStyle = "#1c0e05";
  rctx.lineWidth = Math.max(1.1, 1.5 * sc);
  rctx.beginPath();
  rctx.arc(-8 * sc, 0, 4.2 * sc, 0, Math.PI * 2);
  rctx.fill();
  rctx.stroke();

  rctx.fillStyle = "#b82424";
  rctx.fillRect(-4 * sc, -3.5 * sc, 14 * sc, 7 * sc);
  rctx.strokeRect(-4 * sc, -3.5 * sc, 14 * sc, 7 * sc);

  // Guarda cruzada de madera oscura
  rctx.fillStyle = "#6e3814";
  rctx.fillRect(10 * sc, -13 * sc, 6.5 * sc, 26 * sc);
  rctx.strokeRect(10 * sc, -13 * sc, 6.5 * sc, 26 * sc);

  // Hoja de madera de roble clara con filo iluminado
  rctx.fillStyle = "#dfa358";
  rctx.beginPath();
  rctx.moveTo(16.5 * sc, -4.8 * sc);
  rctx.lineTo(62 * sc, -3.2 * sc);
  rctx.lineTo(72 * sc, 0);
  rctx.lineTo(62 * sc, 3.2 * sc);
  rctx.lineTo(16.5 * sc, 4.8 * sc);
  rctx.closePath();
  rctx.fill();
  rctx.stroke();

  rctx.fillStyle = "#ffe0a6";
  rctx.fillRect(17 * sc, -3.8 * sc, 44 * sc, 2.5 * sc);
  rctx.restore();
}

function drawTronoLechuckFallen(rctx, t) {
  const cx = 562;
  const cy = 472;
  const groanBob = Math.sin(t * 7.5) * 1.8;

  let fadeAlpha = 1;
  let fadeP = 0;
  if (tronoLechuckFadeStart > 0) {
    fadeP = Math.max(0, Math.min(1, (performance.now() - tronoLechuckFadeStart) / 2600));
    fadeAlpha = Math.max(0, 1 - fadeP);
    // Niebla y chispas verdes fantasmagóricas subiendo al desvanecerse
    rctx.save();
    for (let i = 0; i < 10; i++) {
      const p = (t * 0.65 + i * 0.1) % 1;
      const sx = cx + Math.sin(t * 3.1 + i * 1.7) * (18 + p * 52);
      const sy = cy - p * 145;
      const sa = (0.42 * (1 - p)) * Math.sin(Math.min(1, fadeP * 1.4) * Math.PI * 0.5 + 0.3);
      rctx.fillStyle = `rgba(110, 255, 185, ${Math.max(0, sa).toFixed(3)})`;
      rctx.beginPath();
      rctx.arc(sx, sy, 5 + p * 11, 0, Math.PI * 2);
      rctx.fill();
    }
    rctx.restore();
  }
  if (fadeAlpha <= 0.01) return;

  // Sombra oscura del cuerpo caído en el suelo
  rctx.save();
  rctx.globalAlpha = fadeAlpha;
  rctx.fillStyle = "rgba(10, 4, 2, 0.56)";
  rctx.beginPath();
  rctx.ellipse(cx + 4, cy + 20, 92, 20, -0.04, 0, Math.PI * 2);
  rctx.fill();

  rctx.translate(cx, cy + groanBob - fadeP * 18);

  if (images.lechuckFallen && images.lechuckFallen.complete && images.lechuckFallen.naturalWidth > 0) {
    const fImg = images.lechuckFallen;
    const fh = 136;
    const fw = fh * (fImg.naturalWidth / fImg.naturalHeight);
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    rctx.drawImage(fImg, -fw * 0.5, -fh * 0.72, fw, fh);

    // Estrellas de dolor girando sobre la cabeza
    for (let i = 0; i < 3; i++) {
      const a = t * 5.2 + i * ((Math.PI * 2) / 3);
      const sx = -46 + Math.cos(a) * 28;
      const sy = -58 + Math.sin(a) * 8;
      rctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#80ffbd";
      rctx.beginPath();
      rctx.arc(sx, sy, 4.4, 0, Math.PI * 2);
      rctx.fill();
    }
    rctx.restore();
    return;
  }

  rctx.rotate(-0.12);

  // Casaca roja maldita tirada en el suelo
  rctx.strokeStyle = "#120906";
  rctx.lineWidth = 2.4;
  rctx.fillStyle = "#9e231e";
  rctx.beginPath();
  rctx.roundRect(-22, -16, 56, 28, 10);
  rctx.fill();
  rctx.stroke();

  // Botas piratas y piernas encogidas de dolor
  rctx.fillStyle = "#2b1d14";
  rctx.beginPath();
  rctx.ellipse(42, 4, 15, 8.5, 0.45, 0, Math.PI * 2);
  rctx.ellipse(38, -10, 14, 7.5, -0.35, 0, Math.PI * 2);
  rctx.fill();
  rctx.stroke();

  // Manos verdosas cubriéndose la entrepierna
  rctx.fillStyle = "#62b58e";
  rctx.beginPath();
  rctx.arc(16, 2, 8.5, 0, Math.PI * 2);
  rctx.arc(12, -5, 7.5, 0, Math.PI * 2);
  rctx.fill();
  rctx.stroke();

  // Cabeza fantasmagórica verde y barba oscura humeante
  rctx.fillStyle = "#66c297";
  rctx.beginPath();
  rctx.arc(-32, -4, 17, 0, Math.PI * 2);
  rctx.fill();
  rctx.stroke();

  // Barba oscura enmarañada
  rctx.fillStyle = "#1b2024";
  rctx.beginPath();
  rctx.ellipse(-28, 10, 15, 9, 0.25, 0, Math.PI * 2);
  rctx.fill();
  rctx.stroke();

  // Ojos de dolor apretados (><)
  rctx.strokeStyle = "#ff4e32";
  rctx.lineWidth = 2.2;
  rctx.beginPath();
  rctx.moveTo(-40, -9); rctx.lineTo(-34, -5); rctx.lineTo(-40, -1);
  rctx.moveTo(-25, -9); rctx.lineTo(-31, -5); rctx.lineTo(-25, -1);
  rctx.stroke();

  // Sombrero pirata con calavera ladeado al caer
  rctx.fillStyle = "#1a1f28";
  rctx.strokeStyle = "#090b0f";
  rctx.lineWidth = 2;
  rctx.beginPath();
  rctx.moveTo(-64, -2);
  rctx.quadraticCurveTo(-48, -28, -24, -18);
  rctx.lineTo(-48, 8);
  rctx.closePath();
  rctx.fill();
  rctx.stroke();

  // Estrellas de dolor girando sobre la cabeza
  for (let i = 0; i < 3; i++) {
    const a = t * 5.2 + i * ((Math.PI * 2) / 3);
    const sx = -32 + Math.cos(a) * 26;
    const sy = -30 + Math.sin(a) * 8;
    rctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#80ffbd";
    rctx.beginPath();
    rctx.arc(sx, sy, 4.2, 0, Math.PI * 2);
    rctx.fill();
  }
  rctx.restore();
}

function drawTronoLechuckCharacter(rctx, t, now) {
  if (tronoDuelPhase === "real_confetti") return;
  const seatedImg = images.lechuckSeated;
  const standingImg = images.lechuckStanding;
  const hasSeated = seatedImg && seatedImg.complete && seatedImg.naturalWidth > 0;
  const hasStanding = standingImg && standingImg.complete && standingImg.naturalWidth > 0;
  if (!hasSeated && !hasStanding) return;

  // Desaparición fantasmagórica en el Final Real
  let vanishP = 0;
  if (tronoDuelPhase === "real_lechuck_vanish" && tronoLechuckFadeStart > 0) {
    vanishP = Math.max(0, Math.min(1, (now - tronoLechuckFadeStart) / 2100));
  }
  const vanishAlpha = Math.max(0, 1 - Math.pow(vanishP, 1.35));

  // Progreso suave de levantarse del sillón (0 = sentado, 1 = de pie)
  const standDur = 1150;
  let rawP = 0;
  if (tronoDuelPhase === "none") {
    rawP = 0;
  } else if (tronoLechuckStandStart > 0) {
    rawP = Math.max(0, Math.min(1, (now - tronoLechuckStandStart) / standDur));
  } else {
    rawP = 1;
  }
  // Curva ease-in-out cúbica para movimiento natural
  const ease = rawP < 0.5
    ? 4 * rawP * rawP * rawP
    : 1 - Math.pow(-2 * rawP + 2, 3) / 2;

  // Alturas proporcionadas pero imponentes junto a los protagonistas (~181px en y=430)
  const seatedH = 186;
  const seatedW = hasSeated ? seatedH * (seatedImg.naturalWidth / seatedImg.naturalHeight) : 114;
  const standH = 224;
  const standW = hasStanding ? standH * (standingImg.naturalWidth / standingImg.naturalHeight) : 150;

  // Posición anclada al sillón rojo -> paso natural hacia delante al levantarse
  const seatX = 594;
  const seatY = 446;
  const standX = 556;
  const standY = 448;
  const curX = seatX + (standX - seatX) * ease;
  const curY = seatY + (standY - seatY) * ease - vanishP * 28;

  // Sombra suave bajo las botas
  rctx.save();
  rctx.globalAlpha = vanishAlpha;
  const shadowAlpha = 0.34 + ease * 0.16;
  rctx.fillStyle = `rgba(12, 5, 2, ${shadowAlpha.toFixed(3)})`;
  rctx.beginPath();
  rctx.ellipse(curX - 6 * ease, 446, (34 + ease * 14) * (1 - vanishP * 0.45), 9 + ease * 2.5, 0, 0, Math.PI * 2);
  rctx.fill();
  rctx.restore();

  // Remolino de ectoplasma y humo esmeralda al desaparecer LeChuck
  if (vanishP > 0) {
    rctx.save();
    rctx.globalCompositeOperation = "screen";
    const auraR = 76 + vanishP * 70;
    const vg = rctx.createRadialGradient(curX, curY - 102, 10, curX, curY - 102, auraR);
    vg.addColorStop(0, `rgba(130, 255, 195, ${(0.58 * (1 - vanishP * 0.35)).toFixed(3)})`);
    vg.addColorStop(0.5, `rgba(40, 210, 130, ${(0.34 * (1 - vanishP * 0.55)).toFixed(3)})`);
    vg.addColorStop(1, "rgba(20, 120, 80, 0)");
    rctx.fillStyle = vg;
    rctx.beginPath();
    rctx.arc(curX, curY - 102, auraR, 0, Math.PI * 2);
    rctx.fill();

    for (let i = 0; i < 3; i++) {
      const ry = curY - 26 - ((vanishP * 180 + i * 54) % 196);
      const rx = 28 + Math.sin(t * 9 + i * 2) * 14 + vanishP * 24;
      rctx.strokeStyle = `rgba(145, 255, 200, ${(0.68 * (1 - vanishP)).toFixed(3)})`;
      rctx.lineWidth = 3.2;
      rctx.beginPath();
      rctx.ellipse(curX, ry, rx, 9, 0, 0, Math.PI * 2);
      rctx.stroke();
    }
    for (let s = 0; s < 10; s++) {
      const a = t * 5 + s * 0.63;
      const sx = curX + Math.cos(a) * (24 + vanishP * 58);
      const sy = curY - 50 - vanishP * 140 - (s % 4) * 26;
      rctx.fillStyle = `rgba(120, 255, 185, ${(0.44 * (1 - vanishP)).toFixed(3)})`;
      rctx.beginPath();
      rctx.arc(sx, sy, 8 + (s % 3) * 5, 0, Math.PI * 2);
      rctx.fill();
    }
    rctx.restore();
  }

  // Resplandor fantasmagórico verde cuando se levanta
  if (rawP > 0.08 && rawP < 0.96) {
    const flare = Math.sin(rawP * Math.PI);
    rctx.save();
    rctx.globalCompositeOperation = "screen";
    const g = rctx.createRadialGradient(curX, curY - 96, 12, curX, curY - 96, 98);
    g.addColorStop(0, `rgba(110, 255, 185, ${(0.34 * flare).toFixed(3)})`);
    g.addColorStop(1, "rgba(40, 180, 120, 0)");
    rctx.fillStyle = g;
    rctx.beginPath();
    rctx.arc(curX, curY - 96, 98, 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();
  }

  // Cruce natural de sentado a de pie: inclinación de impulso -> elevación -> asentamiento
  const seatedAlpha = hasSeated ? Math.max(0, 1 - Math.max(0, (rawP - 0.28) / 0.34)) : 0;
  const standAlpha = hasStanding ? Math.max(0, Math.min(1, (rawP - 0.26) / 0.38)) : 0;

  if (seatedAlpha > 0.01 && hasSeated) {
    // Pequeña inclinación hacia delante al impulsarse del sillón
    const lean = Math.sin(Math.min(1, rawP / 0.55) * Math.PI) * -0.09;
    const lift = ease * 24;
    const breath = Math.sin(t * 2.2) * 1.6;
    const syScale = 1 + ease * 0.08;
    const sxScale = 1 - ease * 0.04;
    rctx.save();
    rctx.globalAlpha = seatedAlpha;
    rctx.translate(curX, curY - lift);
    rctx.rotate(lean);
    rctx.scale(sxScale, syScale);
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    rctx.drawImage(seatedImg, -seatedW * 0.5, -seatedH + breath, seatedW, seatedH);
    rctx.restore();

    // Humo esmeralda del puro mientras está sentado
    if (rawP < 0.35) {
      rctx.save();
      for (let i = 0; i < 4; i++) {
        const p = (t * 0.34 + i * 0.25) % 1;
        const smx = curX - 24 + Math.sin(t * 2.2 + i * 1.9) * (5 + p * 10);
        const smy = curY - seatedH * 0.72 - p * 44;
        rctx.fillStyle = `rgba(116, 238, 192, ${(0.24 * (1 - p) * seatedAlpha).toFixed(3)})`;
        rctx.beginPath();
        rctx.arc(smx, smy, 3.5 + p * 8.5, 0, Math.PI * 2);
        rctx.fill();
      }
      rctx.restore();
    }
  }

  if (standAlpha > 0.01 && hasStanding) {
    // Movimiento de incorporación: empieza ligeramente agachado y se yergue con rebote sutil
    const riseT = Math.max(0, Math.min(1, (rawP - 0.26) / 0.74));
    const settle = riseT < 0.78
      ? riseT / 0.78
      : 1 + Math.sin(((riseT - 0.78) / 0.22) * Math.PI) * 0.032;
    const scaleY = 0.84 + 0.16 * settle;
    const scaleX = 1.06 - 0.06 * settle;
    const tilt = (1 - riseT) * -0.07 + Math.sin(t * 1.8) * 0.012;
    const breath = Math.sin(t * 2.6) * 2.0;

    rctx.save();
    rctx.globalAlpha = standAlpha * vanishAlpha;
    rctx.translate(curX, curY);
    rctx.rotate(tilt + vanishP * 0.14);
    rctx.scale(scaleX * (1 - vanishP * 0.34), scaleY * (1 + vanishP * 0.12));
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    rctx.drawImage(standingImg, -standW * 0.5, -standH + breath, standW, standH);
    rctx.restore();

    // Partículas verdes fantasmagóricas alrededor al ponerse en pie
    rctx.save();
    for (let i = 0; i < 5; i++) {
      const p = (t * 0.5 + i * 0.2) % 1;
      const ex = curX + Math.sin(t * 2.8 + i * 1.7) * 44;
      const ey = curY - 12 - p * 175;
      rctx.fillStyle = `rgba(120, 255, 195, ${(0.22 * (1 - p) * standAlpha).toFixed(3)})`;
      rctx.beginPath();
      rctx.arc(ex, ey, 2.5 + (1 - p) * 3.5, 0, Math.PI * 2);
      rctx.fill();
    }
    rctx.restore();
  }
}

function drawTronoRealEndingCast(rctx, t, now) {
  // 1. Maestra de la Espada: entra corriendo estilo Naruto y se frena delante de los capitanes
  const smActive = tronoDuelPhase !== "real_lechuck_laugh";
  if (smActive) {
    const runDur = 980;
    const elapsed = tronoRealSmRunStart > 0 ? Math.max(0, now - tronoRealSmRunStart) : runDur;
    const rawP = Math.min(1, elapsed / runDur);
    // Ease-out cúbico para una frenada en seco muy natural
    const ease = 1 - Math.pow(1 - rawP, 3);
    const startX = 118, startY = 416;
    const endX = 472, endY = 438;
    const smX = startX + (endX - startX) * ease;
    const smY = startY + (endY - startY) * ease;
    const isRunning = rawP < 0.96;

    // Sombra en el suelo
    rctx.save();
    rctx.fillStyle = "rgba(18, 8, 3, 0.46)";
    rctx.beginPath();
    rctx.ellipse(smX, smY - 2, isRunning ? 38 : 30, 8.5, 0, 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();

    if (isRunning && images.swordMasterNarutoRun && images.swordMasterNarutoRun.complete && images.swordMasterNarutoRun.naturalWidth > 0) {
      const rImg = images.swordMasterNarutoRun;
      const rh = 158;
      const rw = rh * (rImg.naturalWidth / rImg.naturalHeight);
      const bob = -Math.abs(Math.sin(t * 24)) * 7;

      // Líneas de velocidad y polvo estilo anime
      rctx.save();
      rctx.strokeStyle = "rgba(255, 248, 210, 0.72)";
      rctx.lineWidth = 2.4;
      rctx.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        const lx = smX - 42 - i * 18;
        const ly = smY - 46 - i * 26 + Math.sin(t * 32 + i) * 4;
        rctx.beginPath();
        rctx.moveTo(lx, ly);
        rctx.lineTo(lx - (28 + i * 10), ly);
        rctx.stroke();
      }
      for (let d = 0; d < 3; d++) {
        const dp = (t * 3.8 + d * 0.33) % 1;
        rctx.fillStyle = `rgba(226, 200, 160, ${(0.45 * (1 - dp)).toFixed(2)})`;
        rctx.beginPath();
        rctx.arc(smX - 24 - dp * 46, smY - 4 - dp * 12, 6 + dp * 10, 0, Math.PI * 2);
        rctx.fill();
      }
      rctx.restore();

      rctx.save();
      rctx.translate(Math.round(smX), Math.round(smY + bob));
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = "high";
      rctx.drawImage(rImg, -rw * 0.5, -rh, rw, rh);
      rctx.restore();
    } else if (images.swordMaster && images.swordMaster.complete && images.swordMaster.naturalWidth > 0) {
      const sImg = images.swordMaster;
      const sh = 178;
      const sw = sh * (sImg.naturalWidth / sImg.naturalHeight);
      const stopAge = Math.max(0, (elapsed - runDur) / 1000);
      const settle = stopAge < 0.25 ? Math.sin((stopAge / 0.25) * Math.PI) * 0.04 : 0;
      const breath = Math.sin(t * 2.5) * 1.4;

      // Nube breve de polvo al frenar
      if (stopAge < 0.45) {
        const da = 1 - stopAge / 0.45;
        rctx.save();
        rctx.fillStyle = `rgba(232, 210, 172, ${(0.52 * da).toFixed(2)})`;
        rctx.beginPath();
        rctx.arc(smX + 20 + stopAge * 36, smY - 6, 8 + stopAge * 20, 0, Math.PI * 2);
        rctx.arc(smX - 18 - stopAge * 20, smY - 5, 6 + stopAge * 14, 0, Math.PI * 2);
        rctx.fill();
        rctx.restore();
      }

      rctx.save();
      rctx.translate(Math.round(smX), Math.round(smY + breath));
      rctx.scale(1 + settle, 1 - settle);
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = "high";
      rctx.drawImage(sImg, -sw * 0.5, -sh, sw, sh);
      rctx.restore();
    }
  }

  // 2. Resto de la tripulación (Pourata, Paco, PirArti, César, Garrapata y PiraTux) en formación escalonada muy visible
  const crewActive =
    tronoDuelPhase === "real_crew_enter" ||
    tronoDuelPhase === "real_crew_shout" ||
    tronoDuelPhase === "real_lechuck_aghhh" ||
    tronoDuelPhase === "real_lechuck_retreat" ||
    tronoDuelPhase === "real_lechuck_vanish" ||
    tronoDuelPhase === "real_confetti";
  if (crewActive && tronoRealCrewStart > 0) {
    const squad = [
      // Fila trasera (algo más altos en pantalla, y menor)
      { id: "garrapata", img: images.garrapataIdle,   tx: 136, ty: 410, h: 152, delay: 0.00 },
      { id: "paco",      img: images.pacoIdle,        tx: 204, ty: 408, h: 152, delay: 0.12 },
      { id: "pirarti",   img: images.pirartiIdle,     tx: 268, ty: 410, h: 152, delay: 0.24 },
      // Fila delantera (muy nítidos, y mayor)
      { id: "pourata",   img: images.pourata,         tx: 112, ty: 462, h: 168, delay: 0.34 },
      { id: "cesar",     img: images.cesarIdle,       tx: 186, ty: 466, h: 168, delay: 0.46 },
      { id: "piratux",   img: images.piratuxCamera || images.guardMopIdle, tx: 260, ty: 462, h: 170, delay: 0.58 }
    ];

    const celebrating = tronoDuelPhase === "real_confetti";
    const elapsedSec = Math.max(0, (now - tronoRealCrewStart) / 1000);
    const drawList = squad
      .map((m) => {
        const localT = elapsedSec - m.delay;
        if (localT <= 0) return null;
        const p = Math.min(1, localT / 0.92);
        const ease = 1 - Math.pow(1 - p, 3);
        const x = 62 + (m.tx - 62) * ease;
        const y = m.ty - (1 - ease) * 10;
        const walking = p < 0.98;
        const bob = walking
          ? -Math.abs(Math.sin(t * 15 + m.delay * 9)) * 5
          : (celebrating ? -Math.abs(Math.sin(t * 7.5 + m.delay * 6)) * 10 : Math.sin(t * 2.4 + m.delay * 5) * 1.2);
        const tilt = walking
          ? Math.sin(t * 15 + m.delay * 9) * 0.045
          : (celebrating ? Math.sin(t * 5.2 + m.delay * 4) * 0.05 : 0);
        return { ...m, x, y, bob, tilt, alpha: Math.min(1, localT * 4.5) };
      })
      .filter(Boolean)
      .sort((a, b) => a.y - b.y);

    drawList.forEach((m) => {
      if (!m.img || !m.img.complete || m.img.naturalWidth === 0) return;
      const w = m.h * (m.img.naturalWidth / m.img.naturalHeight);
      rctx.save();
      rctx.globalAlpha = m.alpha;
      // Sombra en el suelo
      rctx.fillStyle = "rgba(18, 8, 3, 0.44)";
      rctx.beginPath();
      rctx.ellipse(m.x, m.y - 2, w * 0.34, 8, 0, 0, Math.PI * 2);
      rctx.fill();

      rctx.translate(Math.round(m.x), Math.round(m.y + m.bob));
      if (m.tilt) rctx.rotate(m.tilt);
      rctx.imageSmoothingEnabled = true;
      rctx.imageSmoothingQuality = "high";
      rctx.drawImage(m.img, -w * 0.5, -m.h, w, m.h);
      rctx.restore();
    });
  }

  // 3. Efecto cómico de exclamación/pánico cuando LeChuck dice "¡Aghhh!"
  if (tronoDuelPhase === "real_lechuck_aghhh") {
    rctx.save();
    rctx.translate(556, 232 + Math.sin(t * 36) * 4);
    rctx.font = "bold 28px Georgia, serif";
    rctx.textAlign = "center";
    rctx.strokeStyle = "#1a0606";
    rctx.lineWidth = 4;
    rctx.strokeText("¡AGHHH!", 0, 0);
    rctx.fillStyle = "#ffe066";
    rctx.fillText("¡AGHHH!", 0, 0);
    rctx.restore();
  }

  // 4. Lluvia épica de confeti y rayos dorados de victoria cuando desaparece LeChuck
  if ((tronoDuelPhase === "real_lechuck_vanish" || tronoDuelPhase === "real_confetti") && tronoRealConfetti.length > 0) {
    if (tronoDuelPhase === "real_confetti") {
      // Haces de luz dorada celebrando desde el techo
      rctx.save();
      rctx.globalCompositeOperation = "screen";
      for (let i = 0; i < 5; i++) {
        const bx = 180 + i * 155 + Math.sin(t * 1.4 + i) * 28;
        const grad = rctx.createLinearGradient(bx, 0, bx, 480);
        grad.addColorStop(0, "rgba(255, 230, 120, 0.22)");
        grad.addColorStop(1, "rgba(255, 210, 90, 0)");
        rctx.fillStyle = grad;
        rctx.beginPath();
        rctx.moveTo(bx - 28, 0);
        rctx.lineTo(bx + 28, 0);
        rctx.lineTo(bx + 88, 520);
        rctx.lineTo(bx - 88, 520);
        rctx.closePath();
        rctx.fill();
      }
      rctx.restore();

      // Cartel dorado épico flotante sobre la tripulación
      const bannerPulse = 1 + Math.sin(t * 5.2) * 0.04;
      rctx.save();
      rctx.translate(480, 118);
      rctx.scale(bannerPulse, bannerPulse);
      rctx.font = "bold 46px Georgia, serif";
      rctx.textAlign = "center";
      rctx.strokeStyle = "#2b1204";
      rctx.lineWidth = 8;
      rctx.strokeText("🏆 ¡VICTORIA! 🏆", 0, 0);
      const tGrad = rctx.createLinearGradient(0, -36, 0, 8);
      tGrad.addColorStop(0, "#fff8b8");
      tGrad.addColorStop(0.5, "#ffd447");
      tGrad.addColorStop(1, "#e58e19");
      rctx.fillStyle = tGrad;
      rctx.fillText("🏆 ¡VICTORIA! 🏆", 0, 0);
      rctx.font = "bold 20px Georgia, serif";
      rctx.lineWidth = 5;
      rctx.strokeText("¡El Final Real!", 0, 32);
      rctx.fillStyle = "#ffffff";
      rctx.fillText("¡El Final Real!", 0, 32);
      rctx.restore();
    }

    // Confeti multicolor cayendo y girando suavemente
    const dtSec = Math.max(0, (now - tronoRealConfettiStart) / 1000);
    rctx.save();
    for (let i = 0; i < tronoRealConfetti.length; i++) {
      const p = tronoRealConfetti[i];
      const py = ((p.y + dtSec * p.vy + 600) % 590) - 25;
      const px = (p.x + dtSec * p.vx + Math.sin(dtSec * p.sway + p.phase) * 24 + 980) % 980 - 10;
      const rot = p.rot + dtSec * p.vrot;
      const flip = Math.cos(dtSec * p.sway * 2.2 + p.phase);
      rctx.save();
      rctx.translate(px, py);
      rctx.rotate(rot);
      rctx.scale(1, Math.max(0.25, Math.abs(flip)));
      rctx.fillStyle = p.color;
      if (p.round) {
        rctx.beginPath();
        rctx.arc(0, 0, p.w * 0.55, 0, Math.PI * 2);
        rctx.fill();
      } else {
        rctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
      }
      rctx.restore();
    }
    rctx.restore();
  }
}

function drawTronoLechuck(now = performance.now()) {
  const { canvas: tCanvas } = getTronoLechuckEls();
  if (!tCanvas) return;
  const rctx = tCanvas.getContext("2d");
  const t = now * 0.001;

  updateTronoLechuckActors(now);

  rctx.clearRect(0, 0, 960, 540);
  rctx.save();
  if (tronoShakeTimer > 0) {
    tronoShakeTimer = Math.max(0, tronoShakeTimer - 0.016);
    const amp = tronoShakeTimer * 18;
    rctx.translate(Math.sin(t * 90) * amp, Math.cos(t * 75) * amp * 0.6);
  }

  const bg = (images.camaraTronoLechuckEmpty && images.camaraTronoLechuckEmpty.complete && images.camaraTronoLechuckEmpty.naturalWidth > 0)
    ? images.camaraTronoLechuckEmpty
    : images.camaraTronoLechuck;
  if (bg && bg.complete && bg.naturalWidth > 0) {
    rctx.drawImage(bg, 0, 0, 960, 540);
  } else {
    rctx.fillStyle = "#180f0a";
    rctx.fillRect(0, 0, 960, 540);
  }

  // Resplandor cálido parpadeante de la chimenea encendida
  const flicker = 0.85 + Math.sin(t * 7.8) * 0.1 + Math.sin(t * 14.2) * 0.06;
  rctx.save();
  rctx.globalCompositeOperation = "screen";
  const fireGrad = rctx.createRadialGradient(880, 345, 16, 860, 355, 195 * flicker);
  fireGrad.addColorStop(0, "rgba(255, 190, 82, 0.28)");
  fireGrad.addColorStop(0.45, "rgba(255, 108, 28, 0.14)");
  fireGrad.addColorStop(1, "rgba(255, 70, 10, 0)");
  rctx.fillStyle = fireGrad;
  rctx.fillRect(640, 160, 320, 380);

  // Halo suave en la lámpara de araña central
  const chandGrad = rctx.createRadialGradient(508, 128, 14, 508, 128, 185 * (0.94 + Math.sin(t * 4.5) * 0.05));
  chandGrad.addColorStop(0, "rgba(255, 224, 140, 0.18)");
  chandGrad.addColorStop(1, "rgba(255, 190, 80, 0)");
  rctx.fillStyle = chandGrad;
  rctx.fillRect(300, 0, 420, 290);
  rctx.restore();

  const lechuckKnockedDown = tronoDuelPhase === "lechuck_down" || tronoDuelPhase === "choice" || tronoDuelPhase === "ended";

  // Si LeChuck está en el suelo dolido, dibujarlo tumbado; si no, dibujarlo sentado o levantándose/de pie en su silla vacía
  if (lechuckKnockedDown) {
    drawTronoLechuckFallen(rctx, t);
  } else {
    drawTronoLechuckCharacter(rctx, t, now);
  }

  // Pelota de fútbol de cuero cosido a mano junto al sillón rojo de LeChuck (Easter egg)
  if (!state.taken.pelota_futbol) {
    drawTronoSoccerBall(rctx, 453, 455, 22, t);
  }

  // Personajes caminando con naturalidad por la madera (sin pisar muebles ni sillón)
  drawTronoLechuckActors(rctx, t);

  // Secuencia del Final Real: entrada de la Maestra de la Espada (estilo Naruto) y toda la tripulación
  if (typeof tronoDuelPhase === "string" && tronoDuelPhase.startsWith("real_")) {
    drawTronoRealEndingCast(rctx, t, now);
  }

  // Explosión cómica de impacto durante la patada en la entrepierna
  if (tronoDuelPhase === "female_kick") {
    rctx.save();
    rctx.translate(542, 376);
    const pulse = 1 + Math.sin(t * 26) * 0.12;
    rctx.scale(pulse, pulse);
    rctx.fillStyle = "#ffe066";
    rctx.strokeStyle = "#b81d24";
    rctx.lineWidth = 3;
    rctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const r = i % 2 === 0 ? 44 : 20;
      const a = (i / 12) * Math.PI * 2;
      if (i === 0) rctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else rctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    rctx.closePath();
    rctx.fill();
    rctx.stroke();
    rctx.font = "bold 20px 'Courier New', monospace";
    rctx.textAlign = "center";
    rctx.textBaseline = "middle";
    rctx.fillStyle = "#b81d24";
    rctx.fillText("¡PUM!", 0, 2);
    rctx.restore();
  }

  // Confeti dorado si se elige el FINAL REAL
  if (tronoDuelPhase === "ended") {
    for (let i = 0; i < 18; i++) {
      const x = ((i * 63 + t * 50) % 940) + 10;
      const y = ((i * 41 + t * 75) % 520) + 10;
      rctx.fillStyle = i % 3 === 0 ? "#ffe066" : i % 3 === 1 ? "#7dffb3" : "#ff85a2";
      rctx.fillRect(x, y, 7, 7);
    }
  }

  rctx.restore();

  // Resaltado de objetos interactivos únicamente cuando se activa "Pistas"
  if (tronoDuelPhase === "none" && state.showHints) {
    const list = typeof LECHUCK_THRONE_HOTSPOTS !== "undefined" ? LECHUCK_THRONE_HOTSPOTS : [];
    list.forEach((hs) => {
      if (hs.id === "pelota_futbol" && state.taken.pelota_futbol) return;
      rctx.save();
      rctx.strokeStyle = "rgba(125,226,255,0.75)";
      rctx.lineWidth = 2;
      rctx.setLineDash([6, 4]);
      rctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
      rctx.setLineDash([]);
      rctx.restore();
    });
  }
}

function drawTronoSoccerBall(rctx, cx, cy, r, t) {
  rctx.save();
  rctx.lineJoin = "round";
  rctx.lineCap = "round";

  // Halo sutil dorado para llamar ligeramente la atención sin romper la estética
  const glowA = 0.14 + 0.08 * Math.sin(t * 2.6);
  const aura = rctx.createRadialGradient(cx, cy, r * 0.4, cx, cy, r * 1.9);
  aura.addColorStop(0, `rgba(255, 232, 168, ${glowA.toFixed(3)})`);
  aura.addColorStop(1, "rgba(255, 210, 120, 0)");
  rctx.fillStyle = aura;
  rctx.beginPath();
  rctx.arc(cx, cy, r * 1.9, 0, Math.PI * 2);
  rctx.fill();

  // Sombra de contacto realista sobre las tablas (proyectada hacia la izquierda lejos de la chimenea)
  rctx.fillStyle = "rgba(10, 5, 2, 0.62)";
  rctx.beginPath();
  rctx.ellipse(cx - 5, cy + r * 0.88, r * 1.08, r * 0.30, -0.06, 0, Math.PI * 2);
  rctx.fill();

  // Esfera base con sombreado 3D (luz superior izquierda + rebote cálido de la chimenea a la derecha)
  rctx.save();
  rctx.beginPath();
  rctx.arc(cx, cy, r, 0, Math.PI * 2);
  rctx.clip();

  const baseGrad = rctx.createRadialGradient(cx - r * 0.35, cy - r * 0.38, r * 0.1, cx, cy, r * 1.08);
  baseGrad.addColorStop(0, "#ffffff");
  baseGrad.addColorStop(0.42, "#eef0f2");
  baseGrad.addColorStop(0.76, "#b7bec9");
  baseGrad.addColorStop(1, "#5c6472");
  rctx.fillStyle = baseGrad;
  rctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Reflejo cálido anaranjado muy suave de la chimenea encendida en el lado derecho
  const rimGrad = rctx.createRadialGradient(cx + r * 0.85, cy + r * 0.15, 2, cx + r * 0.72, cy + r * 0.15, r * 0.95);
  rimGrad.addColorStop(0, "rgba(255, 165, 78, 0.38)");
  rimGrad.addColorStop(1, "rgba(255, 140, 40, 0)");
  rctx.fillStyle = rimGrad;
  rctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Costuras y paneles clásicos de cuero (pentágono central + 5 paneles perimetrales curvos)
  const pentPts = [];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + i * ((Math.PI * 2) / 5) + 0.18;
    pentPts.push([cx + Math.cos(a) * r * 0.41, cy + Math.sin(a) * r * 0.41, a]);
  }

  // Costuras oscuras radiales desde cada vértice hacia el borde
  rctx.strokeStyle = "#2b303a";
  rctx.lineWidth = 1.65;
  pentPts.forEach(([px, py, a]) => {
    const ex = cx + Math.cos(a) * r * 1.06;
    const ey = cy + Math.sin(a) * r * 1.06;
    rctx.beginPath();
    rctx.moveTo(px, py);
    rctx.quadraticCurveTo(
      cx + Math.cos(a) * r * 0.72,
      cy + Math.sin(a) * r * 0.72,
      ex,
      ey
    );
    rctx.stroke();

    // Panel oscuro exterior en la curvatura de la esfera
    const oA = a - 0.31;
    const oB = a + 0.31;
    const innerR = r * 0.78;
    const outerR = r * 1.12;
    rctx.fillStyle = "#1d222c";
    rctx.beginPath();
    rctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
    rctx.lineTo(cx + Math.cos(oA) * r * 0.88, cy + Math.sin(oA) * r * 0.88);
    rctx.lineTo(cx + Math.cos(oA) * outerR, cy + Math.sin(oA) * outerR);
    rctx.lineTo(cx + Math.cos(oB) * outerR, cy + Math.sin(oB) * outerR);
    rctx.lineTo(cx + Math.cos(oB) * r * 0.88, cy + Math.sin(oB) * r * 0.88);
    rctx.closePath();
    rctx.fill();
  });

  // Pentágono negro central con leve volumen
  const pGrad = rctx.createRadialGradient(cx - 2, cy - 3, 1, cx, cy, r * 0.48);
  pGrad.addColorStop(0, "#3a4252");
  pGrad.addColorStop(0.65, "#1b2029");
  pGrad.addColorStop(1, "#0e1117");
  rctx.fillStyle = pGrad;
  rctx.strokeStyle = "#0e1117";
  rctx.lineWidth = 1.4;
  rctx.beginPath();
  pentPts.forEach(([px, py], idx) => {
    if (idx === 0) rctx.moveTo(px, py);
    else rctx.lineTo(px, py);
  });
  rctx.closePath();
  rctx.fill();
  rctx.stroke();

  // Brillo especular de cuero pulido en la parte superior izquierda
  rctx.fillStyle = "rgba(255, 255, 255, 0.56)";
  rctx.beginPath();
  rctx.ellipse(cx - r * 0.30, cy - r * 0.44, r * 0.28, r * 0.14, -0.52, 0, Math.PI * 2);
  rctx.fill();

  // Sombra sutil inferior para asentarla sobre la madera
  const botGrad = rctx.createLinearGradient(cx, cy + r * 0.2, cx, cy + r);
  botGrad.addColorStop(0, "rgba(0,0,0,0)");
  botGrad.addColorStop(1, "rgba(12, 8, 6, 0.34)");
  rctx.fillStyle = botGrad;
  rctx.fillRect(cx - r, cy + r * 0.2, r * 2, r * 0.8);
  rctx.restore();

  // Contorno exterior nítido
  rctx.strokeStyle = "#161214";
  rctx.lineWidth = 1.85;
  rctx.beginPath();
  rctx.arc(cx, cy, r, 0, Math.PI * 2);
  rctx.stroke();

  // Pequeño destello estelar intermitente
  const gl = Math.max(0, Math.sin(t * 3.1));
  if (gl > 0.45) {
    rctx.fillStyle = `rgba(255, 248, 210, ${((gl - 0.45) * 1.6).toFixed(2)})`;
    const gx = cx - r * 0.38, gy = cy - r * 0.46;
    rctx.fillRect(gx - 4, gy - 0.9, 8, 1.8);
    rctx.fillRect(gx - 0.9, gy - 4, 1.8, 8);
  }
  rctx.restore();
}

function stepTronoLechuckLoop(now) {
  if (!tronoLechuckOpen) {
    tronoLechuckRaf = null;
    return;
  }
  drawTronoLechuck(now);
  tronoLechuckRaf = requestAnimationFrame(stepTronoLechuckLoop);
}

function getTronoLechuckCoords(e) {
  const { canvas: tCanvas } = getTronoLechuckEls();
  if (!tCanvas) return null;
  const rect = tCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 960,
    y: ((e.clientY - rect.top) / rect.height) * 540
  };
}

function hitTestTronoLechuck(e) {
  const pt = getTronoLechuckCoords(e);
  if (!pt) return null;
  const list = typeof LECHUCK_THRONE_HOTSPOTS !== "undefined" ? LECHUCK_THRONE_HOTSPOTS : [];
  return list.find((hs) => {
    if (hs.id === "pelota_futbol" && state.taken.pelota_futbol) return false;
    return pt.x >= hs.x && pt.x <= hs.x + hs.w && pt.y >= hs.y && pt.y <= hs.y + hs.h;
  }) || null;
}

function openLechuckDialogue() {
  SFX.click();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";
  let num = 1;

  const addOption = (label, onClick) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(num);
    btn.innerHTML = `<span class="dlg-num">${num}.</span>${label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      closeDialogue();
      onClick();
    });
    dialogueMenu.appendChild(btn);
    num++;
  };

  addOption("¿No te parece peligroso tener una chimenea encendida en un barco de madera?", () => {
    showTronoLechuckSpeech("LeChuck: ¡Bah! ¡El fuego me tiene miedo! Además, los ladrillos son ignífugos... creo.", 4800);
  });
  addOption("¿Fumas puros fantasmales o es solo olor a barba quemada?", () => {
    showTronoLechuckSpeech("LeChuck: ¡Es tabaco de las profundidades del infierno! Y mi barba lleva siglos ardiendo con estilo.", 4800);
  });
  addOption("¿Ese sillón rojo lo robaste o te lo montaste en un IKEA pirata?", () => {
    showTronoLechuckSpeech("LeChuck: ¡Es terciopelo maldito de primera! Aunque venía sin instrucciones y me sobró un tornillo...", 4800);
  });
  addOption("¿Qué bebes en esa jarra? ¿Grog sin alcohol?", () => {
    showTronoLechuckSpeech("LeChuck: ¡Grog triple maldito con canela! Un sorbo y te disuelve hasta los calcetines.", 4600);
  });
  addOption("¡Te desafío, pirata malnacido!", () => {
    startLechuckScriptedDuel();
  });
  addOption("Ahora vuelvo... (disimuladamente)", () => {
    showTronoLechuckSpeech("LeChuck: ¡Más te vale, mequetrefe! De mi camarote nadie escapa sin mi permiso.", 4200);
  });

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Hablar</span> con Capitán LeChuck`;
}

function positionActorsForLechuckDuel(maleX, maleY, femaleX, femaleY) {
  let male = tronoLechuckActors.find((a) => a.id === "male");
  let female = tronoLechuckActors.find((a) => a.id === "female");
  if (!male) {
    male = { id: "male", x: maleX, y: maleY, tx: maleX, ty: maleY, facing: 1, moving: false, stride: 0, onArrive: null };
    tronoLechuckActors.push(male);
  }
  if (!female) {
    female = { id: "female", x: femaleX, y: femaleY, tx: femaleX, ty: femaleY, facing: 1, moving: false, stride: 0, onArrive: null };
    tronoLechuckActors.push(female);
  }
  male.x = maleX; male.y = maleY; male.tx = maleX; male.ty = maleY; male.moving = false; male.facing = 1; male.onArrive = null;
  female.x = femaleX; female.y = femaleY; female.tx = femaleX; female.ty = femaleY; female.moving = false; female.facing = 1; female.onArrive = null;
  tronoLechuckActors.forEach((a) => {
    if (a.id !== "male" && a.id !== "female") {
      a.moving = false;
      a.facing = 1;
      a.onArrive = null;
    }
  });
}

function startLechuckScriptedDuel() {
  clearTronoDuelTimers();
  closeDialogue();
  tronoDuelPhase = "male_draw";
  tronoLechuckStandStart = performance.now();
  positionActorsForLechuckDuel(418, 428, 344, 438);
  SFX.click();
  showTronoLechuckSpeech("Capitán: «Eres feo»", 2200);

  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "lechuck_reply";
    SFX.speakGarrapata();
    showTronoLechuckSpeech("LeChuck: «Tú más»", 2100);
  }, 2250));

  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "male_reply";
    SFX.speakMale();
    showTronoLechuckSpeech("Capitán: «No, tú más»", 2100);
  }, 4450));

  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "female_kick";
    positionActorsForLechuckDuel(416, 428, 486, 426);
    tronoShakeTimer = 0.48;
    SFX.nope();
    showTronoLechuckSpeech("Capitana: «¡Basta!»", 1800);
  }, 6650));

  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "lechuck_down";
    positionActorsForLechuckDuel(422, 432, 346, 438);
    showTronoLechuckSpeech("LeChuck: «¡Ay, ay, ay...! ¡Mis doblones fantasma...!»", 2400);
  }, 8550));

  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "choice";
    openLechuckEndingChoiceMenu();
  }, 10950));
}

function openLechuckEndingChoiceMenu() {
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";
  const totalEggs = typeof TOTAL_EASTER_EGGS === "number" ? TOTAL_EASTER_EGGS : 6;
  const foundEggs = Array.isArray(state.easterEggsFound) ? state.easterEggsFound.length : 0;
  const allEggsCompleted = foundEggs >= totalEggs;

  const hdr = document.createElement("div");
  hdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.4vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent = "El Capitán apunta a LeChuck con su espada de madera. ¿Qué haces?";
  dialogueMenu.appendChild(hdr);

  let num = 1;
  const addChoice = (label, onClick, isSpecial = false) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(num);
    if (isSpecial) {
      btn.style.color = "#ffe26a";
      btn.style.fontWeight = "bold";
    }
    btn.innerHTML = `<span class="dlg-num">${num}.</span>${label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      closeDialogue();
      onClick();
    });
    dialogueMenu.appendChild(btn);
    num++;
  };

  addChoice("Acabar con LeChuck", () => {
    state.lechuckDefeated = true;
    tronoDuelPhase = "lechuck_down";
    tronoLechuckFadeStart = performance.now();
    tronoShakeTimer = 0.25;
    SFX.speakGarrapata();
    showTronoLechuckSpeech("LeChuck: «¡JA, JA, JA! Has elegido tu propio destino»", 2800);

    tronoDuelTimers.push(setTimeout(() => {
      if (!tronoLechuckOpen) return;
      hideTronoLechuckSpeech();
      const afterVideo = () => {
        showLechuckForgiveEndScreen("Has acabado con el Capitán LeChuck");
      };
      if (typeof playCinematicVideo === "function" && typeof LECHUCK_FINISH_VIDEO_SRC === "string") {
        playCinematicVideo(LECHUCK_FINISH_VIDEO_SRC, afterVideo);
      } else {
        afterVideo();
      }
    }, 2850));
  });

  addChoice("Perdonar a LeChuck", () => {
    state.lechuckDefeated = true;
    tronoDuelPhase = "lechuck_down";
    const maleName = (state.chars && state.chars.male && state.chars.male.name) || "Juancalimocho";
    SFX.speakGarrapata();
    showTronoLechuckSpeech(`LeChuck: «Gracias, ${maleName}»`, 2200);

    tronoDuelTimers.push(setTimeout(() => {
      if (!tronoLechuckOpen) return;
      SFX.speakGarrapata();
      showTronoLechuckSpeech("LeChuck: «Tengo que confesarte algo...»", 2200);
    }, 2250));

    tronoDuelTimers.push(setTimeout(() => {
      if (!tronoLechuckOpen) return;
      hideTronoLechuckSpeech();
      const afterVideo = () => {
        showLechuckForgiveEndScreen();
      };
      if (typeof playCinematicVideo === "function" && typeof LECHUCK_FORGIVE_VIDEO_SRC === "string") {
        playCinematicVideo(LECHUCK_FORGIVE_VIDEO_SRC, afterVideo);
      } else {
        afterVideo();
      }
    }, 4500));
  });

  const realBtn = document.createElement("button");
  realBtn.type = "button";
  realBtn.className = "dlg-option";
  realBtn.dataset.num = String(num);
  if (allEggsCompleted) {
    realBtn.style.color = "#ffe26a";
    realBtn.style.fontWeight = "bold";
    realBtn.innerHTML = `<span class="dlg-num">${num}.</span>Final real`;
    realBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      closeDialogue();
      startLechuckRealEnding();
    });
  } else {
    realBtn.disabled = true;
    realBtn.style.opacity = "0.48";
    realBtn.style.cursor = "not-allowed";
    realBtn.style.color = "#9aa7b8";
    realBtn.innerHTML = `<span class="dlg-num">${num}.</span>🔒 Final real (${foundEggs}/${totalEggs} Easter eggs)`;
  }
  dialogueMenu.appendChild(realBtn);
  num++;

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Decidir</span> el destino de LeChuck`;
}

function startLechuckRealEnding() {
  clearTronoDuelTimers();
  closeDialogue();
  state.lechuckDefeated = true;
  tronoLechuckFadeStart = 0;
  tronoRealSmRunStart = 0;
  tronoRealCrewStart = 0;
  tronoDuelPhase = "real_lechuck_laugh";
  // Colocar a los protagonistas con sitio delante para la Maestra de la Espada y toda la tripulación detrás
  positionActorsForLechuckDuel(392, 438, 326, 444);

  // 1. LeChuck se ríe y se burla
  SFX.speakGarrapata();
  showTronoLechuckSpeech("LeChuck: «¡JA, JA, JA! Nunca podréis acabar conmigo vosotros solos»", 2800);

  // 2. Entra la Maestra de la Espada corriendo estilo Naruto
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_sm_run";
    tronoRealSmRunStart = performance.now();
    SFX.kick();
  }, 2800));

  // 3. Frena delante y dice: "No están solos"
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_sm_stop";
    SFX.speakFemale();
    showTronoLechuckSpeech("Maestra de la Espada: «No están solos»", 2200);
  }, 3850));

  // 4. LeChuck responde confiado
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_lechuck_three";
    SFX.speakGarrapata();
    showTronoLechuckSpeech("LeChuck: «Bueno, no hay dos sin tres. Podré con tres sin problemas»", 2800);
  }, 6150));

  // 5. Entra el resto de la tripulación (Pourata, Paco, PirArti, César, Garrapata y PiraTux)
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_crew_enter";
    tronoRealCrewStart = performance.now();
    SFX.stairsStep();
  }, 9050));

  // 6. Todos juntos gritan: "¡No somos tres!"
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_crew_shout";
    SFX.treasureFanfare();
    showTronoLechuckSpeech("Tripulación: «¡No somos tres!»", 2300);
  }, 10750));

  // 7. LeChuck entra en pánico: "¡Aghhh!"
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_lechuck_aghhh";
    tronoShakeTimer = 0.55;
    SFX.nope();
    showTronoLechuckSpeech("LeChuck: «¡Aghhh!»", 2300);
  }, 13150));

  // 8. LeChuck anuncia su retirada épica
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_lechuck_retreat";
    SFX.speakGarrapata();
    showTronoLechuckSpeech("LeChuck: «Bueno, mejor me marcho... pero volveré, en la segunda parte»", 3200);
  }, 15550));

  // 9. LeChuck desaparece en ectoplasma esmeralda y comienza a caer confeti
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_lechuck_vanish";
    tronoLechuckFadeStart = performance.now();
    spawnRealEndingConfetti();
    SFX.pickup();
    hideTronoLechuckSpeech();
  }, 18850));

  // 10. ¡Celebración épica con toda la tripulación y lluvia de confeti!
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    tronoDuelPhase = "real_confetti";
    SFX.treasureFanfare();
    showTronoLechuckSpeech("Tripulación: «¡Hemos salvado la Isla del Mono! ¡Fiesta en cubierta!»", 3200);
  }, 21050));

  // 11. Reproduce las 9 cinemáticas del Final Real en orden y luego muestra la pantalla final para volver
  tronoDuelTimers.push(setTimeout(() => {
    if (!tronoLechuckOpen) return;
    hideTronoLechuckSpeech();
    playRealEndingVideoSequence(() => {
      showLechuckForgiveEndScreen("🏆 ¡FINAL REAL! Toda la tripulación ha unido fuerzas contra LeChuck");
    });
  }, 24800));
}

function showLechuckForgiveEndScreen(subtitle = "Has perdonado al Capitán LeChuck") {
  const existing = document.getElementById("lechuck-end-overlay");
  if (existing) existing.remove();

  const maleName = (state.chars && state.chars.male && state.chars.male.name) || "Juancalimocho";
  const overlay = document.createElement("div");
  overlay.id = "lechuck-end-overlay";
  overlay.style.cssText = [
    "position:fixed",
    "inset:0",
    "background:radial-gradient(circle at 50% 38%, rgba(28,16,10,0.92), rgba(6,4,3,0.98))",
    "display:flex",
    "align-items:center",
    "justify-content:center",
    "z-index:9999",
    "padding:24px",
    "backdrop-filter:blur(4px)"
  ].join(";");

  overlay.innerHTML = `
    <div style="text-align:center;max-width:560px;width:100%;padding:36px 28px;border:2px solid #d4a644;border-radius:14px;background:linear-gradient(180deg, rgba(38,24,14,0.96), rgba(18,10,6,0.98));box-shadow:0 24px 64px rgba(0,0,0,0.75);">
      <div style="font-size:clamp(28px,5vw,44px);font-weight:bold;color:#ffe26a;text-shadow:0 3px 14px rgba(255,190,40,0.35);letter-spacing:2px;font-family:Georgia,serif;margin-bottom:10px;">
        FIN DEL JUEGO
      </div>
      <div style="font-size:clamp(15px,2.2vw,19px);color:#f3e6c8;font-family:Georgia,serif;margin-bottom:8px;">
        ${subtitle}
      </div>
      <div style="font-size:13px;color:#b8a586;margin-bottom:28px;">
        Gracias por jugar, ${maleName}. Puedes volver al momento del desafío para elegir otro final.
      </div>
      <button id="btn-lechuck-end-back" type="button" style="cursor:pointer;background:linear-gradient(180deg,#f2c85b,#c99024);color:#1d1106;border:2px solid #fff0b0;border-radius:8px;padding:12px 30px;font-size:16px;font-weight:bold;letter-spacing:0.5px;box-shadow:0 6px 18px rgba(0,0,0,0.45);">
        ↩ Volver
      </button>
    </div>
  `;

  document.body.appendChild(overlay);
  const backBtn = overlay.querySelector("#btn-lechuck-end-back");
  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      overlay.remove();
      clearTronoDuelTimers();
      closeDialogue();
      hideTronoLechuckSpeech();
      state.lechuckDefeated = false;
      tronoDuelPhase = "none";
      tronoLechuckStandStart = 0;
      tronoLechuckFadeStart = 0;
      tronoRealSmRunStart = 0;
      tronoRealCrewStart = 0;
      tronoShakeTimer = 0;
      positionActorsForLechuckDuel(422, 432, 346, 438);
      if (typeof openLechuckDialogue === "function") {
        openLechuckDialogue();
      }
    });
  }
}

function openPelotaFutbolMenu() {
  registerEasterEgg("pelota_futbol", "Pelota de fútbol");
  hideTronoLechuckSpeech();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const hdr = document.createElement("div");
  hdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.4vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent = "Pelota de fútbol — ¿Quieres ir al enlace secreto?";
  dialogueMenu.appendChild(hdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = PELOTA_FUTBOL_URL;
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, ir al enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showToast("★ Abriendo el enlace de la pelota de fútbol... ★");
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No, mejor sigo jugando`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Mirar</span> Pelota de fútbol — ¿Abrir el enlace?`;
}

function openJarraPonyMenu(source = "jarra") {
  registerEasterEgg("jarra_pony", "El Pony Pisador");
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const isLute = source === "laud";
  const hdr = document.createElement("div");
  hdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.4vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent = isLute
    ? "Oh, un laud con el logo de la taverna El Pony Pisador — ¿Quieres ir al enlace?"
    : "Una jarra de la mítica taberna El Pony Pisador — ¿Quieres ir al enlace?";
  dialogueMenu.appendChild(hdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = typeof JARRA_PONY_URL !== "undefined" ? JARRA_PONY_URL : "https://www.youtube.com/watch?v=2O4Y108MUcg";
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, ir al enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showToast("★ Abriendo el enlace de El Pony Pisador... ★");
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No, mejor sigo jugando`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Mirar</span> ${isLute ? "Laúd" : "Jarra"} «El Pony Pisador» — ¿Abrir el enlace?`;
}

function handleTronoLechuckClick(hs) {
  if (!hs) return;
  const verb = state.verbLocked ? state.currentVerb : (
    hs.id === "pelota_futbol" ? "Coger" :
    hs.id === "lechuck_boss" ? "Hablar" :
    hs.id === "salir_trono_lechuck" ? "Moverse" : "Mirar"
  );
  if (hs.id === "salir_trono_lechuck") {
    SFX.stairsStep();
    exitTronoLechuck();
    return;
  }
  if (hs.id === "pelota_futbol") {
    if (state.taken.pelota_futbol) return;
    if (verb === "Mirar") {
      showTronoLechuckSpeech("Una pelota de fútbol de cuero cosido a mano, tirada junto al sillón de LeChuck. ¡Si la cojo y la observo en el inventario seguro que esconde algo!", 4400);
      return;
    }
    state.taken.pelota_futbol = true;
    addItem("pelota_futbol", "Pelota de fútbol");
    SFX.treasureFanfare();
    showTronoLechuckSpeech("¡Me llevo esta pelota de fútbol! Qué rara se ve junto al sillón de LeChuck... ¡voy a observarla en el inventario!", 4200);
    return;
  }
  if (hs.id === "chimenea_lechuck") {
    showTronoLechuckSpeech("Una chimenea de ladrillo encendida en pleno barco de madera. ¡El sentido común murió aquí hace siglos!", 4600);
    return;
  }
  if (hs.id === "cofres_lechuck") {
    showTronoLechuckSpeech("Cofres repletos de botín maldito y un barril sospechosamente cerca del sillón de LeChuck.", 4000);
    return;
  }
  if (hs.id === "lechuck_boss") {
    if (verb === "Mirar") {
      showTronoLechuckSpeech("¡El temido Capitán LeChuck! Tan tranquilo en su sillón rojo con puro humeante, jarra de grog y chimenea encendida.", 4800);
      return;
    }
    openLechuckDialogue();
  }
}

function initTronoLechuckEvents() {
  if (tronoLechuckEventsReady) return;
  const { canvas: tCanvas, backBtn } = getTronoLechuckEls();
  if (!tCanvas) return;
  tronoLechuckEventsReady = true;

  tCanvas.addEventListener("mousemove", (e) => {
    if (!tronoLechuckOpen) return;
    if (isTronoDuelLocked()) {
      tronoLechuckHoverId = null;
      tCanvas.style.cursor = "wait";
      updateStatus("⚔ Duelo en curso...");
      return;
    }
    const hit = hitTestTronoLechuck(e);
    tronoLechuckHoverId = hit ? hit.id : null;
    tCanvas.style.cursor = hit ? "pointer" : "crosshair";
    updateStatus(hit ? hit.name : "");
  });

  tCanvas.addEventListener("click", (e) => {
    if (!tronoLechuckOpen) return;
    e.stopPropagation();
    if (isTronoDuelLocked()) return;
    const pt = getTronoLechuckCoords(e);
    const hit = hitTestTronoLechuck(e);
    if (!hit) {
      if (pt) commandTronoLechuckWalk(pt.x, pt.y);
      return;
    }
    const walkTargets = {
      salir_trono_lechuck: { x: 245, y: 414 },
      pelota_futbol: { x: 404, y: 452 },
      lechuck_boss: { x: 422, y: 432 },
      chimenea_lechuck: { x: 726, y: 412 },
      cofres_lechuck: { x: 382, y: 404 }
    };
    const dest = walkTargets[hit.id] || { x: 388, y: 428 };
    commandTronoLechuckWalk(dest.x, dest.y, () => {
      handleTronoLechuckClick(hit);
    });
  });

  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isTronoDuelLocked()) return;
      SFX.stairsStep();
      exitTronoLechuck();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!tronoLechuckOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (isTronoDuelLocked()) return;
      if (state.dialogueOpen) {
        closeDialogue();
      } else {
        exitTronoLechuck();
      }
    }
  });
}

function enterTronoLechuck() {
  initTronoLechuckEvents();
  clearTronoDuelTimers();
  tronoDuelPhase = state.lechuckDefeated ? "ended" : "none";
  tronoShakeTimer = 0;
  cancelSequence();
  closeDialogue();
  closeSpyglassOverlay();
  closeCuadroOverlay();
  hideLechuckRoomSpeech();
  hideTronoLechuckSpeech();

  const revealRoom = () => {
    initTronoLechuckActors();
    const { overlay } = getTronoLechuckEls();
    if (!overlay) return;
    tronoLechuckOpen = true;
    overlay.classList.add("visible");
    if (chapterTagEl) chapterTagEl.textContent = "Camarote · Capitán LeChuck";
    showToast("🔥 Camarote del temido Capitán LeChuck");
    if (tronoLechuckRaf) cancelAnimationFrame(tronoLechuckRaf);
    tronoLechuckRaf = requestAnimationFrame(stepTronoLechuckLoop);
  };

  if (typeof playCinematicVideo === "function" && typeof LECHUCK_ENTRADA_VIDEO_SRC === "string") {
    playCinematicVideo(LECHUCK_ENTRADA_VIDEO_SRC, revealRoom);
  } else {
    revealRoom();
  }
}

function exitTronoLechuck() {
  clearTronoDuelTimers();
  tronoDuelPhase = "none";
  tronoLechuckStandStart = 0;
  tronoLechuckFadeStart = 0;
  tronoRealSmRunStart = 0;
  tronoRealCrewStart = 0;
  tronoShakeTimer = 0;
  tronoLechuckOpen = false;
  tronoLechuckHoverId = null;
  if (tronoLechuckRaf) {
    cancelAnimationFrame(tronoLechuckRaf);
    tronoLechuckRaf = null;
  }
  closeDialogue();
  hideTronoLechuckSpeech();
  const { overlay } = getTronoLechuckEls();
  if (overlay) overlay.classList.remove("visible");
  if (chapterTagEl) chapterTagEl.textContent = "Cámara · Puerta de LeChuck";
  updateStatus("");
}

/* =====================================================================
 * COFA DEL MÁSTIL (subir por el mástil en la primera escena / cubierta)
 * ===================================================================== */
let cofaMastilOpen = false;
let cofaMastilRaf = null;
let cofaMastilEventsReady = false;
let cofaMastilSpeechTimer = null;
let cofaMastilHoverId = null;
let cofaMastilActors = [];
let cofaMastilLastTs = 0;
let cofaProudTimer = 0;

function getCofaMastilEls() {
  return {
    overlay: document.getElementById("cofa-mastil-overlay"),
    canvas: document.getElementById("cofa-mastil-canvas"),
    backBtn: document.getElementById("cofa-back-btn"),
    speech: document.getElementById("cofa-mastil-speech")
  };
}

function showCofaMastilSpeech(text, ms = 4200) {
  const { speech } = getCofaMastilEls();
  if (!speech) return;
  clearTimeout(cofaMastilSpeechTimer);
  speech.textContent = text;
  speech.style.display = "block";
  cofaMastilSpeechTimer = setTimeout(() => {
    speech.style.display = "none";
  }, ms);
}

function hideCofaMastilSpeech() {
  const { speech } = getCofaMastilEls();
  clearTimeout(cofaMastilSpeechTimer);
  if (speech) speech.style.display = "none";
}

function isCofaBlocked(x, y) {
  // Poste central del mástil
  if (x >= 448 && x <= 506 && y >= 332 && y <= 368) return true;
  // Barril, caja y cubo en el borde derecho-fondo de la cofa
  if (x >= 540 && x <= 666 && y >= 324 && y <= 364) return true;
  return false;
}

function clampToCofaWalkable(rawX, rawY) {
  // Plataforma elíptica interior de madera de la cofa (siempre por dentro de la barandilla)
  const cx = 468;
  const cy = 366;
  const rx = 160;
  const ry = 24;
  let x = Math.max(308, Math.min(624, rawX));
  let y = Math.max(342, Math.min(386, rawY));

  const dx = (x - cx) / rx;
  const dy = (y - cy) / ry;
  const d = Math.hypot(dx, dy);
  if (d > 1) {
    x = cx + (dx / d) * rx;
    y = cy + (dy / d) * ry;
  }

  if (isCofaBlocked(x, y)) {
    // Deslizar suavemente por delante del poste/barril sin salir de la barandilla
    if (x >= 448 && x <= 506) y = 374;
    else y = 368;
  }
  return { x, y };
}

function initCofaMastilActors() {
  const roster = typeof getLechuckRoomRoster === "function" ? getLechuckRoomRoster() : ["male", "female"];
  cofaMastilActors = roster.map((id, idx) => {
    const startX = idx === 0 ? 412 : idx === 1 ? 364 : 328;
    const startY = idx === 0 ? 372 : idx === 1 ? 368 : 364;
    const p = clampToCofaWalkable(startX, startY);
    return {
      id,
      x: p.x,
      y: p.y,
      tx: p.x,
      ty: p.y,
      facing: 1,
      moving: false,
      stride: 0,
      onArrive: null
    };
  });
  cofaMastilLastTs = performance.now();
  cofaProudTimer = 0;
}

function commandCofaMastilWalk(tx, ty, onArrive = null) {
  const roster = typeof getLechuckRoomRoster === "function" ? getLechuckRoomRoster() : ["male", "female"];
  if (cofaMastilActors.length === 0 || cofaMastilActors[0].id !== roster[0]) {
    initCofaMastilActors();
  }
  const dest = clampToCofaWalkable(tx, ty);
  const leader = cofaMastilActors[0];
  leader.tx = dest.x;
  leader.ty = dest.y;
  leader.onArrive = onArrive;
  const dist = Math.hypot(dest.x - leader.x, dest.y - leader.y);
  if (dist < 10) {
    leader.moving = false;
    if (typeof onArrive === "function") {
      leader.onArrive = null;
      onArrive();
    }
    return;
  }
  leader.moving = true;
  leader.facing = dest.x >= leader.x ? 1 : -1;

  for (let i = 1; i < cofaMastilActors.length; i++) {
    const f = cofaMastilActors[i];
    const dir = leader.facing || 1;
    const fPos = clampToCofaWalkable(dest.x - dir * (56 * i), dest.y - 4 * (i % 2));
    f.tx = fPos.x;
    f.ty = fPos.y;
    f.moving = true;
    f.onArrive = null;
  }
}

function updateCofaMastilActors(now) {
  const roster = typeof getLechuckRoomRoster === "function" ? getLechuckRoomRoster() : ["male", "female"];
  if (cofaMastilActors.length === 0 || cofaMastilActors[0].id !== roster[0]) {
    initCofaMastilActors();
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - (cofaMastilLastTs || now)) / 1000));
  cofaMastilLastTs = now;
  if (cofaProudTimer > 0) cofaProudTimer = Math.max(0, cofaProudTimer - dt);

  cofaMastilActors.forEach((a, idx) => {
    if (!a.moving) return;
    const dx = a.tx - a.x;
    const dy = a.ty - a.y;
    const dist = Math.hypot(dx, dy);
    const speed = idx === 0 ? 150 : 135;
    if (dist <= speed * dt + 2) {
      const snapped = clampToCofaWalkable(a.tx, a.ty);
      a.x = snapped.x;
      a.y = snapped.y;
      a.moving = false;
      if (idx === 0 && typeof a.onArrive === "function") {
        const cb = a.onArrive;
        a.onArrive = null;
        cb();
      }
      return;
    }
    const nx = a.x + (dx / dist) * speed * dt;
    const ny = a.y + (dy / dist) * speed * dt;
    const clamped = clampToCofaWalkable(nx, ny);
    a.x = clamped.x;
    a.y = clamped.y;
    a.facing = dx >= 0 ? 1 : -1;
    a.stride += speed * dt;
  });
}

function drawCofaMastilActors(rctx, t) {
  const sorted = [...cofaMastilActors].sort((a, b) => a.y - b.y);
  const isProud = cofaProudTimer > 0;
  sorted.forEach((a) => {
    const sc = 0.60 + ((a.y - 352) / 84) * 0.14;
    let img = null;
    let dw = 84;
    let dh = 192;
    let anchorX = 0.5;
    let sx = 0, sy = 0, sw = 0, sh = 0;
    let useSlice = false;

    if (a.id === "male" || a.id === "female") {
      const meta = SPRITE_META[a.id];
      const batSuit = state.wearingBatSuits ? (a.id === "male" ? images.maleBatman : images.femaleRobin) : null;
      const batWalk = state.wearingBatSuits ? (a.id === "male" ? images.maleBatmanWalk : images.femaleRobinWalk) : null;
      const walkImg = a.id === "male" ? images.maleWalk : images.femaleWalk;
      const idleImg = a.id === "male" ? images.maleIdle : images.femaleIdle;
      if (a.moving && batWalk && batWalk.complete && batWalk.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = batWalk.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = batWalk.naturalHeight;
        img = batWalk;
        dh = meta.idleH;
        dw = dh * (cellW / batWalk.naturalHeight);
        anchorX = 0.5;
        useSlice = true;
      } else if (batSuit && batSuit.complete && batSuit.naturalWidth > 0) {
        img = batSuit;
        dh = meta.idleH;
        dw = dh * (batSuit.naturalWidth / batSuit.naturalHeight);
        anchorX = 0.5;
      } else if (a.moving && walkImg && walkImg.complete && walkImg.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = walkImg.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = walkImg.naturalHeight;
        img = walkImg;
        dw = meta.walkCellW;
        dh = meta.walkCellH;
        anchorX = meta.walkAnchorX;
        useSlice = true;
      } else if (idleImg && idleImg.complete && idleImg.naturalWidth > 0) {
        img = idleImg;
        dw = meta.idleW;
        dh = meta.idleH;
        anchorX = meta.idleAnchorX;
      }
    } else if (a.id === "garrapata") {
      img = images.garrapataIdle;
      dw = GARRAPATA_NPC.idleW;
      dh = GARRAPATA_NPC.idleH;
    } else if (a.id === "paco") {
      if (a.moving && images.pacoWalk && images.pacoWalk.complete && images.pacoWalk.naturalWidth > 0) {
        const frameIdx = Math.floor(a.stride * 0.055) % 4;
        const cellW = images.pacoWalk.naturalWidth / 4;
        sx = Math.floor(frameIdx * cellW);
        sy = 0;
        sw = Math.floor(cellW);
        sh = images.pacoWalk.naturalHeight;
        img = images.pacoWalk;
        dh = HAMMOCK_NPC.idleH;
        dw = dh * (cellW / images.pacoWalk.naturalHeight);
        anchorX = 0.5;
        useSlice = true;
      } else {
        img = images.pacoIdle;
        dw = HAMMOCK_NPC.idleW;
        dh = HAMMOCK_NPC.idleH;
      }
    } else if (a.id === "pourata") {
      img = images.pourata;
      dw = POURATA_NPC.w;
      dh = POURATA_NPC.h;
    } else if (a.id === "pirarti") {
      img = (images.pirartiIdle && images.pirartiIdle.complete && images.pirartiIdle.naturalWidth > 0)
        ? images.pirartiIdle
        : images.bodegaLechuga;
      dw = BODEGA_NPCS.lechuga.idleW;
      dh = BODEGA_NPCS.lechuga.idleH;
    } else if (a.id === "cesar") {
      img = (images.cesarIdle && images.cesarIdle.complete && images.cesarIdle.naturalWidth > 0)
        ? images.cesarIdle
        : images.bodegaCerveza;
      dw = BODEGA_NPCS.cerveza.idleW;
      dh = BODEGA_NPCS.cerveza.idleH;
    } else if (a.id === "swordmaster") {
      img = images.swordMaster;
      dw = SWORD_MASTER_NPC.idleW;
      dh = SWORD_MASTER_NPC.idleH;
    } else if (a.id === "piratux") {
      img = (images.piratuxCamera && images.piratuxCamera.complete && images.piratuxCamera.naturalWidth > 0)
        ? images.piratuxCamera
        : images.guardMopIdle;
      dw = GUARD_NPC.idleW || 112;
      dh = GUARD_NPC.idleH || 222;
    }
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const w = dw * sc;
    const h = dh * sc;
    let bob = 0, sway = 0, tilt = 0, sxScale = 1, syScale = 1, shScale = 1;
    if (a.moving) {
      const phase = a.stride * 0.135;
      const s = Math.sin(phase);
      const arc = Math.abs(s);
      bob = -arc * 5.6 * sc;
      sway = Math.cos(phase) * 1.1 * sc;
      tilt = !useSlice ? s * 0.052 : 0;
      shScale = 1 - arc * 0.14;
    } else if (isProud) {
      // Pose erguida y orgullosa mirando hacia la bandera pirata
      bob = -Math.abs(Math.sin(t * 2.2)) * 1.8 * sc;
      tilt = -0.045 * (a.facing || 1);
      syScale = 1.035;
      sxScale = 0.985;
    } else {
      const breath = Math.sin(t * 2.4 + (a.id === "female" ? 1.2 : 0));
      bob = breath * 0.7;
      syScale = 1 + breath * 0.011;
      sxScale = 1 - breath * 0.007;
    }

    rctx.save();
    // Halo dorado orgulloso mientras admiran la bandera pirata
    if (isProud) {
      const pg = rctx.createRadialGradient(a.x, a.y - h * 0.55, 4, a.x, a.y - h * 0.55, h * 0.58);
      pg.addColorStop(0, "rgba(255, 230, 128, 0.28)");
      pg.addColorStop(1, "rgba(255, 210, 80, 0)");
      rctx.fillStyle = pg;
      rctx.beginPath();
      rctx.arc(a.x, a.y - h * 0.55, h * 0.58, 0, Math.PI * 2);
      rctx.fill();
    }

    rctx.fillStyle = "rgba(18, 12, 8, 0.44)";
    rctx.beginPath();
    rctx.ellipse(a.x + sway * 0.3, a.y - 2, 24 * sc * shScale, 7 * sc * shScale, 0, 0, Math.PI * 2);
    rctx.fill();

    rctx.translate(Math.round(a.x + sway), Math.round(a.y + bob));
    if (tilt) rctx.rotate(tilt);
    rctx.scale((a.facing === -1 ? -1 : 1) * sxScale, syScale);
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    if (useSlice) {
      rctx.drawImage(img, sx, sy, sw, sh, -w * anchorX, -h, w, h);
    } else if (
      a.id === "male" &&
      !a.moving &&
      !isProud &&
      typeof maleIdleMode !== "undefined" &&
      maleIdleMode === "rum" &&
      state.taken.botella_ron &&
      typeof drawMaleIdleRum === "function"
    ) {
      drawMaleIdleRum(rctx, img, w, h, anchorX, sc, t, maleIdleElapsed, MALE_IDLE_DUR);
    } else if (
      a.id === "female" &&
      !a.moving &&
      !isProud &&
      typeof femaleIdleMode !== "undefined" &&
      femaleIdleMode === "mirror" &&
      typeof drawFemaleIdleMirror === "function"
    ) {
      drawFemaleIdleMirror(rctx, img, w, h, anchorX, sc, t, femaleIdleElapsed, FEMALE_IDLE_DUR);
    } else {
      rctx.drawImage(img, -w * anchorX, -h, w, h);
    }
    rctx.restore();

    // Estrellitas de orgullo mirando hacia lo alto de la bandera
    if (isProud) {
      for (let i = 0; i < 2; i++) {
        const p = (t * 0.9 + i * 0.5) % 1;
        const sx = a.x + (a.facing || 1) * (10 + i * 14) * sc;
        const sy = a.y - h - (4 + p * 18) * sc;
        rctx.fillStyle = `rgba(255, 240, 148, ${(0.9 * (1 - p)).toFixed(2)})`;
        rctx.fillRect(Math.round(sx - 3), Math.round(sy - 0.8), 6, 1.6);
        rctx.fillRect(Math.round(sx - 0.8), Math.round(sy - 3), 1.6, 6);
      }
    }
  });
}

function drawCofaMastil(now = performance.now()) {
  const { canvas: cCanvas } = getCofaMastilEls();
  if (!cCanvas) return;
  const rctx = cCanvas.getContext("2d");
  const t = now * 0.001;

  updateCofaMastilActors(now);

  rctx.clearRect(0, 0, 960, 540);
  const useChickenFlagBg = state.cofaChickenFlag && images.cofaMastilPollo && images.cofaMastilPollo.complete && images.cofaMastilPollo.naturalWidth > 0;
  const bg = useChickenFlagBg ? images.cofaMastilPollo : images.cofaMastil;
  if (bg && bg.complete && bg.naturalWidth > 0) {
    rctx.drawImage(bg, 0, 0, 960, 540);
  } else {
    rctx.fillStyle = "#1c2238";
    rctx.fillRect(0, 0, 960, 540);
  }

  // Halo cálido parpadeante del farol de la cofa
  const flicker = 0.9 + Math.sin(t * 6.5) * 0.07 + Math.sin(t * 13.0) * 0.04;
  rctx.save();
  rctx.globalCompositeOperation = "screen";
  const lanternGrad = rctx.createRadialGradient(552, 224, 6, 552, 224, 120 * flicker);
  lanternGrad.addColorStop(0, "rgba(255, 218, 128, 0.32)");
  lanternGrad.addColorStop(0.5, "rgba(255, 168, 68, 0.14)");
  lanternGrad.addColorStop(1, "rgba(255, 140, 40, 0)");
  rctx.fillStyle = lanternGrad;
  rctx.fillRect(420, 100, 260, 250);

  // Destello suave sobre la bandera pirata cuando los personajes la admiran con orgullo
  if (cofaProudTimer > 0) {
    const flagGlow = rctx.createRadialGradient(596, 68, 14, 596, 68, 118);
    flagGlow.addColorStop(0, "rgba(255, 232, 138, 0.28)");
    flagGlow.addColorStop(1, "rgba(255, 210, 80, 0)");
    rctx.fillStyle = flagGlow;
    rctx.fillRect(470, 0, 255, 195);
  }
  rctx.restore();

  drawCofaMastilActors(rctx, t);

  // Resaltado de objetos interactivos únicamente cuando se activa "Pistas"
  if (state.showHints) {
    const list = typeof COFA_HOTSPOTS !== "undefined" ? COFA_HOTSPOTS : [];
    list.forEach((hs) => {
      rctx.save();
      rctx.strokeStyle = "rgba(125,226,255,0.75)";
      rctx.lineWidth = 2;
      rctx.setLineDash([6, 4]);
      rctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
      rctx.setLineDash([]);
      rctx.restore();
    });
  }
}

function stepCofaMastilLoop(now) {
  if (!cofaMastilOpen) {
    cofaMastilRaf = null;
    return;
  }
  drawCofaMastil(now);
  cofaMastilRaf = requestAnimationFrame(stepCofaMastilLoop);
}

function getCofaMastilCoords(e) {
  const { canvas: cCanvas } = getCofaMastilEls();
  if (!cCanvas) return null;
  const rect = cCanvas.getBoundingClientRect();
  return {
    x: ((e.clientX - rect.left) / rect.width) * 960,
    y: ((e.clientY - rect.top) / rect.height) * 540
  };
}

function hitTestCofaMastil(e) {
  const pt = getCofaMastilCoords(e);
  if (!pt) return null;
  const list = typeof COFA_HOTSPOTS !== "undefined" ? COFA_HOTSPOTS : [];
  return list.find((hs) => pt.x >= hs.x && pt.x <= hs.x + hs.w && pt.y >= hs.y && pt.y <= hs.y + hs.h) || null;
}

function admirePirateFlagInCofa() {
  cofaProudTimer = 3.8;
  cofaMastilActors.forEach((a) => {
    a.facing = a.x <= 590 ? 1 : -1;
  });
  SFX.treasureFanfare();
  if (state.cofaChickenFlag) {
    showCofaMastilSpeech("No aporta nada al desarrollo de la partida, pero es una bandera muy bonita.", 4600);
    return;
  }
  const leaderId = cofaMastilActors[0] ? cofaMastilActors[0].id : state.activeId;
  const lines = {
    male: "¡Mira qué orgullosa ondea nuestra bandera pirata al atardecer! ¡Que tiemble todo el Caribe!",
    female: "¡La bandera pirata más temida de los siete mares! Con esa calavera al viento no hay quien nos pare.",
    garrapata: "¡Por una vez no me quejo! ¡Esa bandera impone de verdad!",
    paco: "¡Esa calavera tiene un ritmazo ondeando con la brisa!",
    pourata: "¡Jolly Roger en lo más alto! ¡Así da gusto navegar!",
    pirarti: "¡Qué frescor da esa bandera allá arriba!",
    cesar: "¡Símbolo indiscutible de soberanía marítima y geopolítica pirata!",
    swordmaster: "¡Ni la mejor hoja brilla tanto como esa bandera pirata!",
    piratux: "¡Déjame hacerle una foto a esa bandera con la cámara de juguete!"
  };
  showCofaMastilSpeech(lines[leaderId] || lines.male, 4400);
}

function openCofaCatalejoMenu() {
  registerEasterEgg("cofa_catalejo", "Catalejo de la cofa");
  hideCofaMastilSpeech();
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const hdr = document.createElement("div");
  hdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.4vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  hdr.textContent = "Catalejo de la cofa — ¿Quieres clicar en el enlace secreto?";
  dialogueMenu.appendChild(hdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = COFA_CATALEJO_URL;
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, abrir el enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showToast("★ Abriendo el enlace del catalejo en el navegador... ★");
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No, seguir en la cofa`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showCofaMastilSpeech("¡Qué vistas tan épicas desde lo alto del mástil!");
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Usar</span> Catalejo de bronce — ¿Abrir el enlace?`;
}

function handleCofaMastilClick(hs) {
  if (!hs) return;
  if (hs.id === "bajar_mastil") {
    SFX.stairsStep();
    exitCofaMastil();
    return;
  }
  if (hs.id === "bandera_pirata") {
    const usingChickenFlag = (state.selectedItem && state.selectedItem.id === "bandera_pollo") ||
      (state.verbLocked && state.currentVerb === "Usar" && hasItem("bandera_pollo"));
    if (usingChickenFlag && !state.cofaChickenFlag) {
      state.cofaChickenFlag = true;
      removeItem("bandera_pollo");
      state.selectedItem = null;
      if (typeof resetVerb === "function") resetVerb();
      cofaProudTimer = 4.0;
      cofaMastilActors.forEach((a) => { a.facing = a.x <= 590 ? 1 : -1; });
      SFX.treasureFanfare();
      showToast("★ ¡Has cambiado la bandera por la del pollo de goma! ★");
      showCofaMastilSpeech("¡Listo! No aporta nada al desarrollo de la partida, pero es una bandera muy bonita.", 4800);
      return;
    }
    if (state.verbLocked && state.currentVerb === "Coger") {
      if (state.cofaChickenFlag) {
        SFX.nope();
        showCofaMastilSpeech("Mejor la dejamos ondear al viento. ¡Queda demasiado épica!", 3800);
      } else {
        SFX.nope();
        showCofaMastilSpeech("No pienso robar la bandera pirata. Hasta los piratas tenemos un código ético", 4200);
      }
      return;
    }
    admirePirateFlagInCofa();
    return;
  }
  if (hs.id === "catalejo_cofa") {
    if (typeof playCinematicVideo === "function" && typeof COFA_CATALEJO_VIDEO_SRC === "string") {
      playCinematicVideo(COFA_CATALEJO_VIDEO_SRC, () => {
        openCofaCatalejoMenu();
      });
    } else {
      openCofaCatalejoMenu();
    }
    return;
  }
  if (hs.id === "farol_cofa") {
    showCofaMastilSpeech("El farol de la cofa ilumina la plataforma con una luz cálida contra el viento salado.", 3800);
  }
}

function initCofaMastilEvents() {
  if (cofaMastilEventsReady) return;
  const { canvas: cCanvas, backBtn } = getCofaMastilEls();
  if (!cCanvas) return;
  cofaMastilEventsReady = true;

  cCanvas.addEventListener("mousemove", (e) => {
    if (!cofaMastilOpen) return;
    const hit = hitTestCofaMastil(e);
    cofaMastilHoverId = hit ? hit.id : null;
    cCanvas.style.cursor = hit ? "pointer" : "crosshair";
    const lbl = hit
      ? (hit.id === "bandera_pirata" && state.cofaChickenFlag ? "Bandera del pollo de goma" : hit.name)
      : "";
    updateStatus(lbl);
  });

  cCanvas.addEventListener("click", (e) => {
    if (!cofaMastilOpen) return;
    e.stopPropagation();
    const pt = getCofaMastilCoords(e);
    const hit = hitTestCofaMastil(e);
    if (!hit) {
      if (pt) commandCofaMastilWalk(pt.x, pt.y);
      return;
    }
    if (hit.id === "bandera_pirata") {
      commandCofaMastilWalk(416, 372, () => handleCofaMastilClick(hit));
      return;
    }
    if (hit.id === "catalejo_cofa") {
      commandCofaMastilWalk(342, 368, () => handleCofaMastilClick(hit));
      return;
    }
    if (hit.id === "farol_cofa") {
      commandCofaMastilWalk(522, 372, () => handleCofaMastilClick(hit));
      return;
    }
    if (hit.id === "bajar_mastil") {
      commandCofaMastilWalk(566, 376, () => handleCofaMastilClick(hit));
    }
  });

  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.stairsStep();
      exitCofaMastil();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!cofaMastilOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      exitCofaMastil();
    }
  });
}

function enterCofaMastil() {
  initCofaMastilEvents();
  cancelSequence();
  closeDialogue();
  closeSpyglassOverlay();
  hideCofaMastilSpeech();
  initCofaMastilActors();
  const { overlay } = getCofaMastilEls();
  if (!overlay) return;
  SFX.stairsStep();
  cofaMastilOpen = true;
  overlay.classList.add("visible");
  if (chapterTagEl) chapterTagEl.textContent = "Cofa del mástil";
  showToast("🏴‍☠️ Cofa del mástil · ¡Mira la bandera pirata!");
  if (cofaMastilRaf) cancelAnimationFrame(cofaMastilRaf);
  cofaMastilRaf = requestAnimationFrame(stepCofaMastilLoop);
}

function exitCofaMastil() {
  cofaMastilOpen = false;
  cofaMastilHoverId = null;
  cofaProudTimer = 0;
  if (cofaMastilRaf) {
    cancelAnimationFrame(cofaMastilRaf);
    cofaMastilRaf = null;
  }
  closeDialogue();
  hideCofaMastilSpeech();
  const { overlay } = getCofaMastilEls();
  if (overlay) overlay.classList.remove("visible");
  if (chapterTagEl) chapterTagEl.textContent = "Cubierta principal";
  updateStatus("");
}




