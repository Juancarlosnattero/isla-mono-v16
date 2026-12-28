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
        text: "¡AAAAACHÍÍÍÍÍÍÍÍS! ¡¿QUÉ DEMONIOS?! ¡ESTABA SOÑANDO CON UNA ISLA DE CROQUETAS!",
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

function openCuadroCinturonMenu() {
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

  const bg = images.camaraLechuck;
  if (bg && bg.complete && bg.naturalWidth > 0) {
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    rctx.drawImage(bg, 0, 0, 960, 540);
  } else {
    rctx.fillStyle = "#1c120b";
    rctx.fillRect(0, 0, 960, 540);
  }

  // Parpadeo cálido sutil en el farol de pared y la vela de la mesa
  const flick = 0.85 + Math.sin(t * 7.2) * 0.12;
  const lg = rctx.createRadialGradient(686, 198, 4, 686, 198, 92);
  lg.addColorStop(0, `rgba(255, 212, 112, ${(0.24 * flick).toFixed(2)})`);
  lg.addColorStop(1, "rgba(255, 160, 40, 0)");
  rctx.fillStyle = lg;
  rctx.fillRect(594, 106, 184, 184);

  const cg = rctx.createRadialGradient(514, 344, 3, 514, 344, 72);
  cg.addColorStop(0, `rgba(255, 224, 130, ${(0.28 * flick).toFixed(2)})`);
  cg.addColorStop(1, "rgba(255, 160, 40, 0)");
  rctx.fillStyle = cg;
  rctx.fillRect(442, 272, 144, 144);

  // Mesilla de madera junto al armario con la botella de Ron Almirante
  {
    const tx = 456, ty = 354, tw = 56, th = 58;
    rctx.save();
    // Sombra en el suelo
    rctx.fillStyle = "rgba(16, 8, 3, 0.45)";
    rctx.beginPath();
    rctx.ellipse(tx + tw * 0.5, ty + th + 2, 33, 8, 0, 0, Math.PI * 2);
    rctx.fill();
    // Patas torneadas traseras y delanteras
    rctx.fillStyle = "#3d2210";
    rctx.strokeStyle = "#1a0c04";
    rctx.lineWidth = 1.6;
    [tx + 6, tx + tw - 13].forEach((lx) => {
      rctx.fillRect(lx, ty + 8, 7, th - 6);
      rctx.strokeRect(lx, ty + 8, 7, th - 6);
    });
    // Balda inferior
    rctx.fillStyle = "#5c3419";
    rctx.fillRect(tx + 5, ty + th - 18, tw - 10, 6);
    rctx.strokeRect(tx + 5, ty + th - 18, tw - 10, 6);
    // Cajón superior con tirador de latón
    const drGrad = rctx.createLinearGradient(tx, ty + 6, tx, ty + 24);
    drGrad.addColorStop(0, "#7a4722");
    drGrad.addColorStop(1, "#4f2c14");
    rctx.fillStyle = drGrad;
    rctx.fillRect(tx + 4, ty + 6, tw - 8, 18);
    rctx.strokeRect(tx + 4, ty + 6, tw - 8, 18);
    rctx.fillStyle = "#e8bc4b";
    rctx.beginPath();
    rctx.arc(tx + tw * 0.5, ty + 15, 2.8, 0, Math.PI * 2);
    rctx.fill();
    // Tablero biselado
    const topGrad = rctx.createLinearGradient(tx, ty - 4, tx, ty + 8);
    topGrad.addColorStop(0, "#a86c3a");
    topGrad.addColorStop(1, "#6b3e1d");
    rctx.fillStyle = topGrad;
    rctx.beginPath();
    rctx.roundRect(tx - 3, ty - 3, tw + 6, 11, 2);
    rctx.fill();
    rctx.stroke();

    // Botella de Ron Almirante (solo visible mientras no se haya cogido)
    if (!state.taken.botella_ron) {
      const bx = tx + tw * 0.5;
      const by = ty - 2;
      // Sombra de la botella sobre la mesilla
      rctx.fillStyle = "rgba(18, 8, 3, 0.42)";
      rctx.beginPath();
      rctx.ellipse(bx + 1, by, 10, 3, 0, 0, Math.PI * 2);
      rctx.fill();
      // Cuerpo de cristal verde esmeralda oscuro
      const bGrad = rctx.createLinearGradient(bx - 9, by - 36, bx + 9, by);
      bGrad.addColorStop(0, "#154724");
      bGrad.addColorStop(0.45, "#2b8a47");
      bGrad.addColorStop(1, "#0f2e18");
      rctx.fillStyle = bGrad;
      rctx.strokeStyle = "#0a1f10";
      rctx.lineWidth = 1.6;
      rctx.beginPath();
      rctx.moveTo(bx - 4, by - 34);
      rctx.lineTo(bx + 4, by - 34);
      rctx.lineTo(bx + 4, by - 25);
      rctx.lineTo(bx + 9.5, by - 17);
      rctx.lineTo(bx + 9.5, by - 2);
      rctx.quadraticCurveTo(bx, by + 1.5, bx - 9.5, by - 2);
      rctx.lineTo(bx - 9.5, by - 17);
      rctx.lineTo(bx - 4, by - 25);
      rctx.closePath();
      rctx.fill();
      rctx.stroke();
      // Lacre rojo en el cuello y corcho
      rctx.fillStyle = "#b81d24";
      rctx.fillRect(bx - 4.5, by - 34, 9, 4.5);
      rctx.fillStyle = "#c98e4b";
      rctx.fillRect(bx - 3.5, by - 39, 7, 5);
      rctx.strokeRect(bx - 3.5, by - 39, 7, 5);
      // Etiqueta crema con "R"
      rctx.fillStyle = "#f5e7c4";
      rctx.fillRect(bx - 7.5, by - 14.5, 15, 9.5);
      rctx.strokeStyle = "#5c401b";
      rctx.lineWidth = 1;
      rctx.strokeRect(bx - 7.5, by - 14.5, 15, 9.5);
      rctx.fillStyle = "#b81d24";
      rctx.font = "bold 7.5px serif";
      rctx.textAlign = "center";
      rctx.fillText("R", bx, by - 7.3);
      // Brillo especular animado sobre el cristal
      const sh = 0.55 + Math.sin(t * 2.5) * 0.2;
      rctx.fillStyle = `rgba(180, 255, 200, ${sh.toFixed(2)})`;
      rctx.fillRect(bx - 6.5, by - 17, 2.2, 11);
      rctx.fillRect(bx - 2.6, by - 30, 1.4, 6);
    }
    rctx.restore();
  }

  // Actualizar y dibujar personajes dentro de la cámara de LeChuck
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

  // Resaltado sutil al pasar el ratón o con pistas
  if (lechuckRoomHoverId || state.showHints) {
    LECHUCK_ROOM_HOTSPOTS.forEach((hs) => {
      if (state.showHints || hs.id === lechuckRoomHoverId) {
        rctx.strokeStyle = hs.id === lechuckRoomHoverId ? "#ffe066" : "rgba(125,226,255,0.65)";
        rctx.lineWidth = hs.id === lechuckRoomHoverId ? 3 : 2;
        rctx.setLineDash([6, 4]);
        rctx.strokeRect(hs.x, hs.y, hs.w, hs.h);
        rctx.setLineDash([]);
      }
    });
  }
}

let lechuckRoomActors = [];
let lechuckRoomLastTs = 0;

function clampLechuckFloor(x, y) {
  return {
    x: Math.max(108, Math.min(826, x)),
    y: Math.max(418, Math.min(516, y))
  };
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
  return [activeId, otherId];
}

function initLechuckRoomActors() {
  const roster = getLechuckRoomRoster();
  lechuckRoomActors = roster.map((id, idx) => {
    const startX = 215 - idx * 64;
    const startY = 472 - (idx % 2) * 8;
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
      a.x = a.tx;
      a.y = a.ty;
      a.moving = false;
      if (a.onArrive) {
        const cb = a.onArrive;
        a.onArrive = null;
        cb();
      }
    } else {
      a.x += (dx / dist) * speed * dt;
      a.y += (dy / dist) * speed * dt;
      a.stride += speed * dt;
    }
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
      const walkImg = a.id === "male" ? images.maleWalk : images.femaleWalk;
      const idleImg = a.id === "male" ? images.maleIdle : images.femaleIdle;
      if (a.moving && walkImg && walkImg.complete && walkImg.naturalWidth > 0) {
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
      img = images.pacoIdle;
      dw = HAMMOCK_NPC.idleW;
      dh = HAMMOCK_NPC.idleH;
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

    if (isMaleFallen && images.maleFallen && images.maleFallen.complete && images.maleFallen.naturalWidth > 0) {
      const fw = SPRITE_META.male.fallenW * sc;
      const fh = SPRITE_META.male.fallenH * sc;
      rctx.save();
      rctx.fillStyle = "rgba(18, 8, 3, 0.44)";
      rctx.beginPath();
      rctx.ellipse(a.x, a.y - 2, 48 * sc, 11 * sc, 0, 0, Math.PI * 2);
      rctx.fill();
      rctx.translate(Math.round(a.x), Math.round(a.y));
      rctx.drawImage(images.maleFallen, -fw * SPRITE_META.male.fallenAnchorX, -fh + 6 * sc, fw, fh);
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
    rctx.translate(Math.round(a.x + sway), Math.round(a.y + bob + rumBob));
    if (tilt || rumTilt) rctx.rotate(tilt + rumTilt);
    rctx.scale((a.facing === -1 ? -1 : 1) * sxScale, syScale);
    rctx.imageSmoothingEnabled = true;
    rctx.imageSmoothingQuality = "high";
    if (useSlice) {
      rctx.drawImage(img, sx, sy, sw, sh, -w * anchorX, -h, w, h);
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

  addOption("Ahora vuelvo...", () => {
    showLechuckRoomSpeech(
      state.swordMasterJoined ? "¡Cuando quieras practicamos un duelo o jugamos una partida!" : "¡Aquí te espero, grumete!"
    );
  });

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Hablar</span> con Maestra de la Espada`;
}

function handleLechuckRoomClick(hs) {
  if (!hs) return;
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
    SFX.click();
    showLechuckRoomSpeech(
      "¡La puerta de LeChuck está abierta para vosotros! ¡Toda la tripulación está lista para el motín!",
      4600
    );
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
      sword_master: smMoved ? { x: 626, y: 454 } : { x: 696, y: 472 },
      puerta_lechuck: { x: 778, y: 458 }
    };
    const dest = walkTargets[hit.id] || { x: hit.x + hit.w * 0.5, y: 456 };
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


