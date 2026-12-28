/* =========================================================
   INTERFAZ SCUMM, CAMBIO DE PERSONAJE E INVENTARIO
   ========================================================= */

const selectRings = [];

function isGarrapataActive() {
  return Boolean(state.activeCrewId === "garrapata" && state.garrapataJoined);
}

let garrapataComplainIdx = 0;
let garrapataInsultIdx = 0;
let crewGarrapataBtnBound = false;
let garrapataVerbBound = false;

function nextGarrapataComplaint() {
  const line = GARRAPATA_COMPLAINTS[garrapataComplainIdx % GARRAPATA_COMPLAINTS.length];
  garrapataComplainIdx++;
  return line;
}

function nextGarrapataInsult() {
  const line = GARRAPATA_INSULTS[garrapataInsultIdx % GARRAPATA_INSULTS.length];
  garrapataInsultIdx++;
  return line;
}

function ensureCrewSwitcherButton() {
  const switcher = document.getElementById("char-switcher");
  if (!switcher) return null;
  let btn = document.getElementById("btn-char-garrapata");
  if (!btn && state.garrapataJoined) {
    btn = document.createElement("button");
    btn.id = "btn-char-garrapata";
    btn.className = "char-card";
    btn.type = "button";
    btn.title = "Controlar a Pirata Garrapata (Insultar y Quejarse)";
    btn.innerHTML = `<img src="${GARRAPATA_NPC.portraitSrc}" alt="Cara de Pirata Garrapata" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">Garrapata</span>`;
    switcher.appendChild(btn);
  }
  if (btn && !crewGarrapataBtnBound) {
    crewGarrapataBtnBound = true;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToGarrapata();
    });
  }
  if (!garrapataVerbBound && btnSpecialVerb) {
    garrapataVerbBound = true;
    btnSpecialVerb.addEventListener("click", (e) => {
      if (isGarrapataActive()) {
        e.stopPropagation();
        SFX.click();
        performGarrapataComplain();
      }
    }, true);
  }
  return btn;
}

function performGarrapataComplain() {
  if (!isGarrapataActive()) return;
  state.verbLocked = false;
  clearSelectedItem();
  SFX.speakGarrapata();
  const line = nextGarrapataComplaint();
  runSequence([{ who: "garrapata", text: line, duration: 2900 }]);
}

function switchToGarrapata() {
  if (!state.garrapataJoined) return;
  if (state.activeCrewId === "garrapata") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  // Posicionar al Pirata Garrapata de pie justo al lado del Capitán
  const g = ensureGarrapataChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 86, m.y + 4);
  g.x = spawn.x;
  g.y = spawn.y;
  g.tx = spawn.x;
  g.ty = spawn.y;
  g.facing = m.facing;
  g.moving = false;
  g.speedCur = 0;
  g.onArrive = null;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "garrapata";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(false);
  selectRings.push({ x: g.x, y: g.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a Pirata Garrapata (acciones: Insultar y Quejarse · sin inventario) ★");
}

function syncCharacterUI() {
  const gBtn = ensureCrewSwitcherButton();
  const gActive = isGarrapataActive();
  const isFemale = state.activeId === "female";
  btnCharMale.classList.toggle("active", !gActive && !isFemale);
  btnCharFemale.classList.toggle("active", !gActive && isFemale);
  if (gBtn) {
    gBtn.style.display = state.garrapataJoined ? "" : "none";
    gBtn.classList.toggle("active", gActive);
  }

  const invPanel = document.getElementById("inventory-panel");
  if (invPanel) {
    invPanel.style.display = gActive ? "none" : "";
  }

  if (gActive) {
    verbsOwnerEl.textContent = "Acciones · Pirata Garrapata";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Insultar";
    talkVerbLabel.textContent = "Insultar";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.Insultar;

    btnSpecialVerb.dataset.verb = "Quejarse";
    specialVerbLabel.textContent = "Quejarse";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.Llorar;
    return;
  }

  verbBtns.forEach((b) => {
    b.style.display = "";
  });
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

function switchActiveCharacter(newId) {
  const wasGarrapata = isGarrapataActive();
  if (state.activeId === newId && !wasGarrapata) return;
  if (wasGarrapata) {
    state.activeCrewId = null;
    const g = ensureGarrapataChar();
    g.moving = false;
    g.speedCur = 0;
    g.onArrive = null;
    g.x = GARRAPATA_NPC.idleX;
    g.y = GARRAPATA_NPC.idleY;
    g.tx = g.x;
    g.ty = g.y;
    if (state.scene === "deck") {
      showToast("★ Pirata Garrapata vuelve a su puesto en cubierta ★");
    }
  }
  // Si el chico está caído llorando en el suelo, deja terminar la escena o levántalo limpio
  if (state.chars.male.fallenTimer > 0) {
    state.chars.male.fallenTimer = 0;
    state.chars.male.recoverTimer = 0;
  }
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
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


function formatActionSentence(verb, targetName = "") {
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
  if (verb === "Quejarse") return `<span class="verb-word">Quejarse</span> ante ${targetName}`;
  if (verb === "Llorar") return `<span class="verb-word">Llorar</span> ante ${targetName}`;
  if (verb === "Patear") return `<span class="verb-word">Patear</span> a ${targetName}`;
  return `<span class="verb-word">${verb}</span> ${targetName}`;
}

function updateStatus(targetName = "") {
  if (state.dialogueOpen) {
    return;
  }
  statusLine.innerHTML = formatActionSentence(state.currentVerb, targetName);
}

function highlightVerbButton(verb) {
  state.currentVerb = verb;
  verbBtns.forEach((b) => b.classList.toggle("active", b.dataset.verb === verb));
}

function clearSelectedItem() {
  if (state.selectedItem) {
    state.selectedItem = null;
    renderInventory();
  }
}

function setVerb(verb, locked = true) {
  state.verbLocked = locked;
  state.selectedItem = null;
  highlightVerbButton(verb);
  closeDialogue();
  renderInventory();
  updateStatus("");
}

// Modo contextual automático cuando el usuario no ha bloqueado otro verbo manual
function applySmartHoverVerb(hit) {
  if (state.verbLocked) return;
  if (isGarrapataActive()) {
    highlightVerbButton(hit && (hit.kind === "person" || hit.id === "loro") ? "Insultar" : "Moverse");
    return;
  }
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
  } else if (hit && (hit.id === "pluma" || hit.id === "tintero" || hit.id === "vaso_gracia" || hit.id === "marioneta_chica" || hit.id === "marioneta_chico" || hit.id === "espada_madera")) {
    highlightVerbButton("Coger");
  } else {
    highlightVerbButton("Moverse");
  }
}

function hasItem(id) { return state.inventory.some((item) => item.id === id); }

function addItem(id, name, sparkleXY = null, isAtleti = false) {
  if (hasItem(id)) return false;
  state.inventory.push({ id, name });
  renderInventory(id);
  if (isAtleti) SFX.treasureFanfare();
  else SFX.pickup();
  showToast(`★ ¡Has conseguido: ${name}! ★`);
  if (sparkleXY) spawnPickupSparkles(sparkleXY[0], sparkleXY[1], isAtleti);
  return true;
}

function removeItem(id) {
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

function renderInventory(justAddedId = null) {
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

function checkWetHandkerchiefUnlock() {
  if (!state.flags.gotPanuelo && state.flags.cryCountTotal >= 4) {
    state.flags.gotPanuelo = true;
    setTimeout(() => {
      const m = state.chars.male;
      addItem("panuelo", "Pañuelo empapado", [m.x, m.y - 120]);
    }, 750);
  }
}

