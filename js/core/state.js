/* =========================================================
   ESTADO CENTRAL DEL JUEGO Y PROTAGONISTAS
   ========================================================= */

function createChar(id, name, x, y, facing) {
  return {
    id, name,
    x, y,
    tx: x, ty: y,
    speedCur: 0,
    facing,
    moving: false,
    strideDist: 0,
    lastFootFrame: -1,
    followDelay: 0,
    sobTimer: 0,
    kickTimer: 0,
    fallenTimer: 0,
    recoverTimer: 0,
    hitHop: 0,
    hearBounce: 0,
    onArrive: null
  };
}

const savedPlayerNames = {
  male: "Juancalimocho",
  female: "Cris"
};

function createInitialState() {
  return {
    scene: "deck", // "deck" | "cabin" | "popa" | "bodega" | "calavera"
    activeId: "male",
    currentVerb: "Moverse",
    verbLocked: false, // false = modo inteligente automático al pasar el ratón
    selectedItem: null, // { id, name } para acciones "Dar <obj> a..." o "Usar <obj> con..."
    cameraX: MAX_CAM_X, // empieza enfocando la cubierta principal (560..1520); al caminar a la izq. revela las escaleras
    dialogueOpen: false,
    isBusy: false,
    showHints: false,
    hintsLocked: false,
    screenShake: 0,
    leaderTrail: [],
    barrelOpen: false,
    crestPopupTimer: 0,
    chestOpened: false,
    coinPopupTimer: 0,
    garrapataBribed: false,
    hammockAwake: false,
    grogTapOpen: false,
    grogTapUsed: false,
    cupMelted: false,
    hammockGivenGrog: false,
    hookReturnedToPourata: false,
    guardMopping: false,
    guardX: GUARD_NPC.guardX,
    guardY: GUARD_NPC.guardY,
    guardTargetX: GUARD_NPC.guardX,
    guardTargetY: GUARD_NPC.guardY,
    guardPuddleX: 0,
    guardPuddleY: 0,
    skullDoorOpen: false,
    gigatronTrackUnlocked: false,
    taken: {
      catalejo: false,
      cuerda: false,
      llave: false,
      moneda: false,
      libro: false,
      pluma: false,
      tintero: false,
      vaso: false,
      garfio: false,
      marioneta_chico: false,
      marioneta_chica: false,
      espada_madera: false,
      bandera_pollo: false,
      jarra_pony: false,
      laud_pony: false
    },
    calaveraChestOpened: false,
    cofaChickenFlag: false,
    flags: {
      questionsAsked: 0,
      cryCountTotal: 0,
      cryCountAtFemale: 0,
      kickChestCount: 0,
      kickMaleCount: 0,
      gotDoblon: false,
      gotPanuelo: false
    },
    duel: {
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
      winsSwordMaster: 0
    },
    inventory: [
      { id: "pollo", name: "Pollo de goma" },
      { id: "mapa", name: "Mapa borroso" }
    ],
    chars: {
      male:   createChar("male",   savedPlayerNames.male,   1100, 454, -1),
      female: createChar("female", savedPlayerNames.female,  935, 444,  1)
    }
  };
}

let state = createInitialState();

function ensureGarrapataChar() {
  if (!state.garrapataChar) {
    state.garrapataChar = createChar("garrapata", "Pirata Garrapata", GARRAPATA_NPC.idleX, GARRAPATA_NPC.idleY, 1);
  }
  return state.garrapataChar;
}

function ensurePacoChar() {
  if (!state.pacoChar) {
    state.pacoChar = createChar("paco", "Pirata Paco", HAMMOCK_NPC.x, HAMMOCK_NPC.walkTo.y, 1);
    state.pacoChar.danceTimer = 0;
    state.pacoChar.danceStyle = "moonwalk";
    state.pacoChar.scareTimer = 0;
  }
  return state.pacoChar;
}

function ensurePourataChar() {
  if (!state.pourataChar) {
    state.pourataChar = createChar("pourata", "Pourata", POURATA_NPC.x, POURATA_NPC.y, 1);
  }
  return state.pourataChar;
}

function ensurePirartiChar() {
  if (!state.pirartiChar) {
    state.pirartiChar = createChar("pirarti", "PirArti", BODEGA_NPCS.lechuga.walkTo.x, BODEGA_NPCS.lechuga.walkTo.y, 1);
    state.pirartiChar.eatTimer = 0;
  }
  return state.pirartiChar;
}

function ensureCesarChar() {
  if (!state.cesarChar) {
    state.cesarChar = createChar("cesar", "Grumete Cesar", BODEGA_NPCS.cerveza.walkTo.x, BODEGA_NPCS.cerveza.walkTo.y, 1);
    state.cesarChar.drinkTimer = 0;
  }
  return state.cesarChar;
}

function ensureSwordMasterChar() {
  if (!state.swordMasterChar) {
    state.swordMasterChar = createChar("swordmaster", "Maestra de la Espada", SWORD_MASTER_NPC.x, SWORD_MASTER_NPC.y, -1);
    state.swordMasterChar.boardGameTimer = 0;
    state.swordMasterChar.volleyTimer = 0;
    state.swordMasterChar.volleyCount = 0;
  }
  return state.swordMasterChar;
}

function ensurePiratuxChar() {
  if (!state.piratuxChar) {
    state.piratuxChar = createChar("piratux", "PiraTux", GUARD_NPC.guardX, GUARD_NPC.guardY, -1);
    state.piratuxChar.weightsTimer = 0;
    state.piratuxChar.photoTimer = 0;
    state.piratuxChar.photoCount = 0;
  }
  return state.piratuxChar;
}

function allCrewRecruited() {
  return Boolean(
    state.garrapataJoined &&
    state.pacoJoined &&
    state.pourataJoined &&
    state.pirartiJoined &&
    state.cesarJoined
  );
}

function getActiveChar() {
  if (state.activeCrewId === "garrapata" && state.garrapataJoined) {
    return ensureGarrapataChar();
  }
  if (state.activeCrewId === "paco" && state.pacoJoined) {
    return ensurePacoChar();
  }
  if (state.activeCrewId === "pourata" && state.pourataJoined) {
    return ensurePourataChar();
  }
  if (state.activeCrewId === "pirarti" && state.pirartiJoined) {
    return ensurePirartiChar();
  }
  if (state.activeCrewId === "cesar" && state.cesarJoined) {
    return ensureCesarChar();
  }
  if (state.activeCrewId === "swordmaster" && state.swordMasterJoined) {
    return ensureSwordMasterChar();
  }
  if (state.activeCrewId === "piratux" && state.piratuxJoined) {
    return ensurePiratuxChar();
  }
  return state.chars[state.activeId];
}
function getFollowerChar() { return state.chars[state.activeId === "male" ? "female" : "male"]; }


function resetGameState() {
  state = createInitialState();
  return state;
}
