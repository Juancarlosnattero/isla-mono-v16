/* =========================================================
   ESTADO CENTRAL DEL JUEGO Y PROTAGONISTAS
   ========================================================= */

import { GUARD_NPC, MAX_CAM_X } from "../config/world.js";

export function createChar(id, name, x, y, facing) {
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

export const savedPlayerNames = {
  male: "Juancalimocho",
  female: "Cris"
};

export function createInitialState() {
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
      marioneta_chica: false
    },
    flags: {
      questionsAsked: 0,
      cryCountTotal: 0,
      cryCountAtFemale: 0,
      kickChestCount: 0,
      kickMaleCount: 0,
      gotDoblon: false,
      gotPanuelo: false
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

export let state = createInitialState();

export function getActiveChar() { return state.chars[state.activeId]; }
export function getFollowerChar() { return state.chars[state.activeId === "male" ? "female" : "male"]; }


export function resetGameState() {
  state = createInitialState();
  return state;
}
