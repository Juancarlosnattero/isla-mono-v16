/* =========================================================
   INTERFAZ SCUMM, CAMBIO DE PERSONAJE E INVENTARIO
   ========================================================= */

import { SPECIAL_ICONS } from "../config/assets.js";
import { ITEM_ICONS } from "../config/items.js";
import { SFX } from "../core/audio.js";
import {
  btnCharFemale,
  btnCharMale,
  btnSpecialVerb,
  btnTalkVerb,
  invCounterEl,
  inventoryEl,
  specialVerbIcon,
  specialVerbLabel,
  statusLine,
  talkVerbIcon,
  talkVerbLabel,
  verbBtns,
  verbsOwnerEl,
} from "../core/dom.js";
import { cancelSequence, showToast } from "../core/speech.js";
import { getActiveChar, state } from "../core/state.js";
import { spawnPickupSparkles } from "../engine/particles.js";
import { closeDialogue } from "./dialogues.js";
import { handleInventoryClick } from "./interactions.js";

export const selectRings = [];

export function syncCharacterUI() {
  const isFemale = state.activeId === "female";
  btnCharMale.classList.toggle("active", !isFemale);
  btnCharFemale.classList.toggle("active", isFemale);
  verbsOwnerEl.textContent = `Acciones · ${state.chars[state.activeId].name}`;

  const talkVerb = isFemale ? "Insultar" : "Hablar";
  btnTalkVerb.dataset.verb = talkVerb;
  talkVerbLabel.textContent = talkVerb;
  talkVerbIcon.innerHTML = SPECIAL_ICONS[talkVerb];

  const specialVerb = isFemale ? "Patear" : "Llorar";
  btnSpecialVerb.dataset.verb = specialVerb;
  specialVerbLabel.textContent = specialVerb;
  specialVerbIcon.innerHTML = SPECIAL_ICONS[specialVerb];
}

export function switchActiveCharacter(newId) {
  if (state.activeId === newId) return;
  // Si el chico está caído llorando en el suelo, deja terminar la escena o levántalo limpio
  if (state.chars.male.fallenTimer > 0) {
    state.chars.male.fallenTimer = 0;
    state.chars.male.recoverTimer = 0;
  }
  cancelSequence();
  closeDialogue();

  Object.values(state.chars).forEach((c) => {
    c.moving = false;
    c.speedCur = 0;
    c.onArrive = null;
    c.followDelay = 0;
  });
  state.leaderTrail = [];
  state.activeId = newId;

  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(newId === "female");

  const active = getActiveChar();
  selectRings.push({ x: active.x, y: active.y, life: 28, maxLife: 28 });
  showToast(newId === "female"
    ? `★ Ahora controlas a ${state.chars.female.name} (acciones: Insultar y Patear) ★`
    : `★ Ahora controlas a ${state.chars.male.name} (acciones: Hablar y Llorar) ★`
  );
}


export function formatActionSentence(verb, targetName = "") {
  if (verb === "Dar" && state.selectedItem) {
    if (!targetName) return `<span class="verb-word">Dar</span> ${state.selectedItem.name} a...`;
    return `<span class="verb-word">Dar</span> ${state.selectedItem.name} a ${targetName}`;
  }
  if (verb === "Usar" && state.selectedItem) {
    if (!targetName) return `<span class="verb-word">Usar</span> ${state.selectedItem.name} con...`;
    return `<span class="verb-word">Usar</span> ${state.selectedItem.name} con ${targetName}`;
  }
  if (!targetName) {
    if (verb === "Moverse") return `<span class="verb-word">Moverse</span> a...`;
    if (verb === "Dar") return `<span class="verb-word">Dar</span> (elige un objeto del inventario)...`;
    return `<span class="verb-word">${verb}</span>`;
  }
  if (verb === "Moverse") return `<span class="verb-word">Moverse</span> hacia ${targetName}`;
  if (verb === "Hablar") return `<span class="verb-word">Hablar</span> con ${targetName}`;
  if (verb === "Insultar") return `<span class="verb-word">Insultar</span> a ${targetName}`;
  if (verb === "Llorar") return `<span class="verb-word">Llorar</span> ante ${targetName}`;
  if (verb === "Patear") return `<span class="verb-word">Patear</span> a ${targetName}`;
  return `<span class="verb-word">${verb}</span> ${targetName}`;
}

export function updateStatus(targetName = "") {
  if (state.dialogueOpen) {
    return;
  }
  statusLine.innerHTML = formatActionSentence(state.currentVerb, targetName);
}

export function highlightVerbButton(verb) {
  state.currentVerb = verb;
  verbBtns.forEach((b) => b.classList.toggle("active", b.dataset.verb === verb));
}

export function clearSelectedItem() {
  if (state.selectedItem) {
    state.selectedItem = null;
    renderInventory();
  }
}

export function setVerb(verb, locked = true) {
  state.verbLocked = locked;
  state.selectedItem = null;
  highlightVerbButton(verb);
  closeDialogue();
  renderInventory();
  updateStatus("");
}

// Modo contextual automático cuando el usuario no ha bloqueado otro verbo manual
export function applySmartHoverVerb(hit) {
  if (state.verbLocked) return;
  if (hit && (hit.kind === "person" || hit.id === "loro")) {
    highlightVerbButton(state.activeId === "female" ? "Insultar" : "Hablar");
  } else if (hit && (hit.id === "barril" || hit.id === "grifo_grog" || hit.id === "puerta_bodega" || hit.id === "volver_bodega" || hit.id === "puerta_calavera")) {
    highlightVerbButton("Abrir");
  } else if (hit && hit.id === "cofre" && !state.chestOpened && hasItem("llave")) {
    highlightVerbButton("Abrir");
  } else if (hit && hit.id === "radiocassette") {
    highlightVerbButton("Usar");
  } else if (hit && (hit.id === "tablon" || hit.id === "estanteria" || hit.id === "cama_capitan" || hit.id === "ojo_buey" || hit.id === "vela")) {
    highlightVerbButton("Mirar");
  } else if (hit && (hit.id === "pluma" || hit.id === "tintero" || hit.id === "vaso_gracia" || hit.id === "marioneta_chica" || hit.id === "marioneta_chico")) {
    highlightVerbButton("Coger");
  } else {
    highlightVerbButton("Moverse");
  }
}

export function hasItem(id) { return state.inventory.some((item) => item.id === id); }

export function addItem(id, name, sparkleXY = null, isAtleti = false) {
  if (hasItem(id)) return false;
  state.inventory.push({ id, name });
  renderInventory(id);
  if (isAtleti) SFX.treasureFanfare();
  else SFX.pickup();
  showToast(`★ ¡Has conseguido: ${name}! ★`);
  if (sparkleXY) spawnPickupSparkles(sparkleXY[0], sparkleXY[1], isAtleti);
  return true;
}

export function removeItem(id) {
  const idx = state.inventory.findIndex((item) => item.id === id);
  if (idx !== -1) {
    state.inventory.splice(idx, 1);
    if (state.selectedItem && state.selectedItem.id === id) {
      state.selectedItem = null;
    }
    renderInventory();
    return true;
  }
  return false;
}

export function renderInventory(justAddedId = null) {
  inventoryEl.innerHTML = "";
  const totalSlots = 16;
  for (let i = 0; i < totalSlots; i++) {
    const item = state.inventory[i];
    if (item) {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSel = state.selectedItem && state.selectedItem.id === item.id;
      btn.className = "inv-slot" + (item.id === justAddedId ? " just-added" : "") + (isSel ? " selected" : "");
      btn.dataset.itemId = item.id;
      btn.innerHTML = `${ITEM_ICONS[item.id] || ""}<span>${item.name}</span>`;
      btn.addEventListener("mouseenter", () => {
        if (!state.verbLocked && (item.id === "catalejo" || item.id === "llave" || item.id === "llave_calavera" || item.id === "pluma" || item.id === "vaso" || item.id === "garfio")) {
          highlightVerbButton("Usar");
        } else if (!state.verbLocked && (item.id === "moneda" || item.id === "garfio_grog")) {
          highlightVerbButton("Dar");
        } else if (!state.verbLocked && (item.id === "libro" || item.id === "marioneta_chico" || item.id === "marioneta_chica" || item.id === "radiocassete")) {
          highlightVerbButton("Mirar");
        }
        if ((state.currentVerb === "Dar" || state.currentVerb === "Usar") && !state.selectedItem) {
          statusLine.innerHTML = `<span class="verb-word">${state.currentVerb}</span> ${item.name}`;
        } else {
          updateStatus(item.name);
        }
      });
      btn.addEventListener("mouseleave", () => {
        if (!state.verbLocked) highlightVerbButton("Moverse");
        updateStatus("");
      });
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        handleInventoryClick(item);
      });
      inventoryEl.appendChild(btn);
    } else {
      const empty = document.createElement("div");
      empty.className = "inv-slot empty";
      empty.textContent = "—";
      inventoryEl.appendChild(empty);
    }
  }
  invCounterEl.textContent = `${state.inventory.length} / ${totalSlots} objetos`;
}

export function checkWetHandkerchiefUnlock() {
  if (!state.flags.gotPanuelo && state.flags.cryCountTotal >= 4) {
    state.flags.gotPanuelo = true;
    setTimeout(() => {
      const m = state.chars.male;
      addItem("panuelo", "Pañuelo empapado", [m.x, m.y - 120]);
    }, 750);
  }
}

