/* =========================================================
   INTERFAZ SCUMM, CAMBIO DE PERSONAJE E INVENTARIO
   ========================================================= */

const selectRings = [];

function isGarrapataActive() {
  return Boolean(state.activeCrewId === "garrapata" && state.garrapataJoined);
}

function isPacoActive() {
  return Boolean(state.activeCrewId === "paco" && state.pacoJoined);
}

function isPourataActive() {
  return Boolean(state.activeCrewId === "pourata" && state.pourataJoined);
}

function isPirartiActive() {
  return Boolean(state.activeCrewId === "pirarti" && state.pirartiJoined);
}

function isCesarActive() {
  return Boolean(state.activeCrewId === "cesar" && state.cesarJoined);
}

function isSwordMasterActive() {
  return Boolean(state.activeCrewId === "swordmaster" && state.swordMasterJoined);
}

function isPiratuxActive() {
  return Boolean(state.activeCrewId === "piratux" && state.piratuxJoined);
}

let garrapataComplainIdx = 0;
let garrapataInsultIdx = 0;
let pacoDanceIdx = 0;
let pourataPirateIdx = 0;
let pourataGeekIdx = 0;
let pirartiEatIdx = 0;
let pirartiRememberIdx = 0;
let cesarDrinkIdx = 0;
let cesarGeoIdx = 0;
let smBoardIdx = 0;
let piratuxWeightsIdx = 0;
let crewGarrapataBtnBound = false;
let crewPacoBtnBound = false;
let crewPourataBtnBound = false;
let crewPirartiBtnBound = false;
let crewCesarBtnBound = false;
let crewSwordMasterBtnBound = false;
let crewPiratuxBtnBound = false;
let garrapataVerbBound = false;
let crewTalkVerbBound = false;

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

function findNearestThingForPaco() {
  const p = ensurePacoChar();
  const candidates = [];
  if (state.scene === "deck") {
    candidates.push(
      { name: "Pourata", x: POURATA_NPC.x, y: POURATA_NPC.y },
      { name: "Pirata Garrapata", x: state.garrapataBribed ? GARRAPATA_NPC.idleX : GARRAPATA_NPC.scrubX, y: state.garrapataBribed ? GARRAPATA_NPC.idleY : GARRAPATA_NPC.scrubY }
    );
    STATIC_HOTSPOTS.forEach((h) => candidates.push({ name: h.name, x: h.x + h.w * 0.5, y: h.y + h.h * 0.5 }));
  } else if (state.scene === "popa") {
    POPA_HOTSPOTS.forEach((h) => candidates.push({ name: h.name, x: h.x + h.w * 0.5, y: h.y + h.h * 0.5 }));
  } else if (state.scene === "cabin") {
    CABIN_HOTSPOTS.forEach((h) => candidates.push({ name: h.name, x: h.x + h.w * 0.5, y: h.y + h.h * 0.5 }));
  } else if (state.scene === "bodega") {
    candidates.push(
      { name: BODEGA_NPCS.cerveza.name, x: BODEGA_NPCS.cerveza.x + 80, y: BODEGA_NPCS.cerveza.y + 110 },
      { name: BODEGA_NPCS.lechuga.name, x: BODEGA_NPCS.lechuga.x + 80, y: BODEGA_NPCS.lechuga.y + 110 }
    );
    BODEGA_HOTSPOTS.forEach((h) => candidates.push({ name: h.name, x: h.x + h.w * 0.5, y: h.y + h.h * 0.5 }));
  } else if (state.scene === "calavera") {
    candidates.push({ name: GUARD_NPC.name, x: state.guardX, y: state.guardY });
    CALAVERA_HOTSPOTS.forEach((h) => candidates.push({ name: h.name, x: h.x + h.w * 0.5, y: h.y + h.h * 0.5 }));
  }
  candidates.push(
    { name: state.chars.male.name, x: state.chars.male.x, y: state.chars.male.y },
    { name: state.chars.female.name, x: state.chars.female.x, y: state.chars.female.y }
  );
  let best = candidates[0] || { name: "el mar", x: p.x, y: p.y };
  let bestD = Infinity;
  candidates.forEach((c) => {
    const d = Math.hypot(c.x - p.x, c.y - p.y);
    if (d < bestD) { bestD = d; best = c; }
  });
  return best;
}

function performPacoDance() {
  if (!isPacoActive()) return;
  const p = ensurePacoChar();
  const move = PACO_DANCE_MOVES[pacoDanceIdx % PACO_DANCE_MOVES.length];
  pacoDanceIdx++;
  state.verbLocked = false;
  clearSelectedItem();
  p.scareTimer = 0;
  p.danceStyle = move.id;
  p.danceTimer = 3.2;
  SFX.pickup();
  runSequence([{ who: "paco", text: move.label, duration: 2600 }]);
}

function performPacoScare(targetObj = null) {
  if (!isPacoActive()) return;
  const p = ensurePacoChar();
  const near = targetObj || findNearestThingForPaco();
  state.verbLocked = false;
  clearSelectedItem();
  p.danceTimer = 0;
  p.scareTimer = 2.6;
  SFX.chicken();
  runSequence([{ who: "paco", text: `¡AAAAHH! ¡Qué susto me ha dado ${near.name}! ¡Vuelvo a mi hamaca!`, duration: 3000 }]);
}

function performPourataPirate() {
  if (!isPourataActive()) return;
  state.verbLocked = false;
  clearSelectedItem();
  SFX.speakPourata();
  const line = POURATA_PIRATE_LINES[pourataPirateIdx % POURATA_PIRATE_LINES.length];
  pourataPirateIdx++;
  runSequence([{ who: "pourata", text: line, duration: 2900 }]);
}

function performPourataGeek() {
  if (!isPourataActive()) return;
  state.verbLocked = false;
  clearSelectedItem();
  SFX.speakPourata();
  const line = POURATA_GEEK_LINES[pourataGeekIdx % POURATA_GEEK_LINES.length];
  pourataGeekIdx++;
  runSequence([{ who: "pourata", text: line, duration: 2600 }], () => {
    if (isPourataActive()) {
      switchActiveCharacter(state.activeId);
    }
  });
}

function performPirartiEat() {
  if (!isPirartiActive()) return;
  const pa = ensurePirartiChar();
  state.verbLocked = false;
  clearSelectedItem();
  pa.eatTimer = 2.6;
  SFX.pickup();
  const line = PIRARTI_EAT_LINES[pirartiEatIdx % PIRARTI_EAT_LINES.length];
  pirartiEatIdx++;
  runSequence([{ who: "pirarti", text: line, duration: 2700 }]);
}

function performPirartiRemember() {
  if (!isPirartiActive()) return;
  const pa = ensurePirartiChar();
  state.verbLocked = false;
  clearSelectedItem();
  SFX.speakLechuga();
  const line = PIRARTI_REMEMBER_LINES[pirartiRememberIdx % PIRARTI_REMEMBER_LINES.length];
  pirartiRememberIdx++;
  const runSide = pa.x > WORLD_W / 2 ? -1 : 1;
  pa.facing = runSide;
  pa.moving = true;
  pa.tx = Math.max(40, Math.min(WORLD_W - 40, pa.x + runSide * 260));
  pa.ty = pa.y;
  runSequence([{ who: "pirarti", text: line, duration: 2400 }], () => {
    if (isPirartiActive()) {
      switchActiveCharacter(state.activeId);
    }
  });
}

function performCesarDrink() {
  if (!isCesarActive()) return;
  const ce = ensureCesarChar();
  state.verbLocked = false;
  clearSelectedItem();
  ce.drinkTimer = 2.6;
  SFX.pickup();
  const line = CESAR_DRINK_LINES[cesarDrinkIdx % CESAR_DRINK_LINES.length];
  cesarDrinkIdx++;
  runSequence([{ who: "cesar", text: line, duration: 2700 }]);
}

function performCesarGeopolitics() {
  if (!isCesarActive()) return;
  state.verbLocked = false;
  clearSelectedItem();
  const rant = CESAR_GEOPOLITICS_LINES[cesarGeoIdx % CESAR_GEOPOLITICS_LINES.length];
  cesarGeoIdx++;
  runSequence([
    { who: "cesar", text: rant[0], duration: 3000 },
    { who: "cesar", text: rant[1], duration: 2800 },
    { who: "female", text: "¡A callar!", duration: 2200 }
  ]);
}

function performSwordMasterBoardGame() {
  if (!isSwordMasterActive()) return;
  const sm = ensureSwordMasterChar();
  state.verbLocked = false;
  clearSelectedItem();
  const won = Math.random() < 0.55;
  sm.lastBoardWon = won;
  sm.boardGameTimer = 3.6;
  sm.volleyTimer = 0;
  SFX.pickup();

  // Tras sacar y mirar la baraja española (~1050ms), anuncia si ha ganado o perdido antes de guardarla
  setTimeout(() => {
    if (!isSwordMasterActive()) return;
    if (won) {
      if (typeof SFX.pickup === "function") SFX.pickup();
      runSequence([{ who: "swordmaster", text: "¡He ganado!", duration: 2200 }]);
    } else {
      runSequence([{ who: "swordmaster", text: "He perdido...", duration: 2200 }]);
    }
  }, 1050);
}

const SWORD_MASTER_VOLLEY_LINES = [
  "*¡CRAAAASH!* ¡Perdón, perdón! ¡Se me ha ido un poco la mano con el remate!",
  "*¡CRASSSHH!* ¡Ay, lo siento muchísimo! ¡Prometo pagar el cristal del botín!",
  "*¡CRAAAASH!* ¡Mil disculpas! ¡Creía que el ojo de buey estaba más lejos!",
  "*¡CRASSSHH!* ¡Perdón, capitán! ¡El viento del Caribe desvió el saque!"
];

function performSwordMasterVolley() {
  if (!isSwordMasterActive()) return;
  const sm = ensureSwordMasterChar();
  state.verbLocked = false;
  clearSelectedItem();
  sm.boardGameTimer = 0;
  sm.volleyTimer = 3.6;
  const line = SWORD_MASTER_VOLLEY_LINES[(sm.volleyCount || 0) % SWORD_MASTER_VOLLEY_LINES.length];
  sm.volleyCount = (sm.volleyCount || 0) + 1;

  // Impacto del remate justo cuando salta (volleyProg ~0.44 => ~1580ms)
  setTimeout(() => {
    if (!isSwordMasterActive()) return;
    SFX.kick();
  }, 1580);

  // Ruido de cristales rotos + fragmentos visuales + disculpa de la Sword Master (volleyProg ~0.72 => ~2590ms)
  setTimeout(() => {
    if (!isSwordMasterActive()) return;
    if (typeof SFX.glassBreak === "function") SFX.glassBreak();
    runSequence([{ who: "swordmaster", text: line, duration: 3200 }]);
  }, 2590);
}

const PIRATUX_WEIGHTS_LINES = [
  "¡Ciento veinte kilos de ancla en cada lado! ¡Así se mantiene el camarote brillante!",
  "¡Uno... dos... ¡Uf! ¡Que LeChuck venga si se atreve con este bíceps!",
  "¡No hay dolor! ¡Solo proteína de bacalao y grog sin azúcar!",
  "¡Día de brazo en alta mar! ¡La fregona era solo el calentamiento!"
];

const PIRATUX_POLAROIDS = [
  {
    caption: "«El Kraken haciendo yoga al atardecer»",
    svg: `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff7b54"/><stop offset="100%" stop-color="#ffd56b"/></linearGradient></defs>
      <rect width="320" height="175" fill="url(#sky1)"/>
      <circle cx="160" cy="128" r="38" fill="#fff3b0"/>
      <rect y="165" width="320" height="95" fill="#1e6091"/>
      <path d="M0 175 Q40 160 80 175 T160 175 T240 175 T320 175 V260 H0Z" fill="#168aad" opacity="0.65"/>
      <ellipse cx="160" cy="152" rx="44" ry="38" fill="#c1121f" stroke="#4a0404" stroke-width="4"/>
      <circle cx="145" cy="145" r="7" fill="#fff"/><circle cx="145" cy="145" r="3" fill="#000"/>
      <circle cx="175" cy="145" r="7" fill="#fff"/><circle cx="175" cy="145" r="3" fill="#000"/>
      <path d="M126 172 C85 170 68 128 82 95 C90 112 108 134 132 152" fill="none" stroke="#c1121f" stroke-width="14" stroke-linecap="round"/>
      <path d="M194 172 C235 170 252 128 238 95 C230 112 212 134 188 152" fill="none" stroke="#c1121f" stroke-width="14" stroke-linecap="round"/>
      <path d="M140 120 L160 92 L180 120 Z" fill="#0d1b2a"/><circle cx="160" cy="108" r="6" fill="#fff"/>
      <text x="160" y="34" text-anchor="middle" fill="#5c1600" font-size="18" font-weight="bold" font-family="serif">OHMMM... ¡ARRR!</text>
    </svg>`
  },
  {
    caption: "«Gaviota robándose el loro y un chorizo»",
    svg: `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="260" fill="#8ecae6"/>
      <circle cx="52" cy="48" r="24" fill="#ffb703"/>
      <ellipse cx="240" cy="60" rx="45" ry="18" fill="#fff"/>
      <ellipse cx="105" cy="195" rx="38" ry="16" fill="#fff" opacity="0.9"/>
      <path d="M60 115 Q125 65 180 118 Q230 70 278 112" fill="none" stroke="#023047" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="170" cy="126" rx="46" ry="24" fill="#fff" stroke="#023047" stroke-width="4"/>
      <polygon points="212,120 244,128 212,138" fill="#fb8500" stroke="#023047" stroke-width="2.5"/>
      <circle cx="195" cy="118" r="5" fill="#023047"/>
      <path d="M150 148 L150 182" stroke="#fb8500" stroke-width="5"/>
      <rect x="115" y="176" width="76" height="20" rx="10" fill="#9b2226" stroke="#3d0808" stroke-width="3"/>
      <circle cx="136" cy="186" r="3" fill="#ffd166"/><circle cx="155" cy="184" r="3.5" fill="#ffd166"/><circle cx="172" cy="187" r="3" fill="#ffd166"/>
      <path d="M225 148 C252 150 264 176 248 192" fill="none" stroke="#2a9d8f" stroke-width="10" stroke-linecap="round"/>
      <circle cx="238" cy="150" r="14" fill="#e63946" stroke="#4a0404" stroke-width="2.5"/>
      <text x="160" y="238" text-anchor="middle" fill="#023047" font-size="16" font-weight="bold" font-family="sans-serif">¡DEVUÉLVEME LA MERIENDA!</text>
    </svg>`
  },
  {
    caption: "«LeChuck tomando el sol con flotador de pato»",
    svg: `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="145" fill="#48cae4"/>
      <rect y="145" width="320" height="115" fill="#0077b6"/>
      <ellipse cx="160" cy="176" rx="82" ry="30" fill="#ffd60a" stroke="#7f5539" stroke-width="4"/>
      <circle cx="222" cy="146" r="22" fill="#ffd60a" stroke="#7f5539" stroke-width="4"/>
      <polygon points="242,144 268,150 242,158" fill="#ff6700" stroke="#7f5539" stroke-width="2.5"/>
      <circle cx="228" cy="140" r="4" fill="#000"/>
      <rect x="130" y="96" width="58" height="72" rx="18" fill="#2d6a4f" stroke="#081c15" stroke-width="4"/>
      <circle cx="159" cy="86" r="28" fill="#40916c" stroke="#081c15" stroke-width="4"/>
      <rect x="136" y="76" width="20" height="12" rx="3" fill="#000"/><rect x="162" y="76" width="20" height="12" rx="3" fill="#000"/>
      <line x1="156" y1="81" x2="162" y2="81" stroke="#000" stroke-width="3"/>
      <path d="M140 100 Q160 120 180 100" fill="#1b4332"/>
      <rect x="116" y="132" width="16" height="24" rx="4" fill="#ff595e" stroke="#5c0c12" stroke-width="2"/>
      <line x1="124" y1="132" x2="112" y2="116" stroke="#fff" stroke-width="3"/>
      <text x="160" y="34" text-anchor="middle" fill="#03045e" font-size="16" font-weight="bold" font-family="serif">VACACIONES FANTASMA 1691</text>
    </svg>`
  },
  {
    caption: "«Selfie accidental del pollo de goma»",
    svg: `<svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="260" fill="#3a0ca3"/>
      <circle cx="160" cy="130" r="145" fill="#7209b7" opacity="0.5"/>
      <circle cx="160" cy="130" r="95" fill="#f72585" opacity="0.3"/>
      <ellipse cx="160" cy="175" rx="88" ry="110" fill="#ffe033" stroke="#7a5200" stroke-width="6"/>
      <circle cx="118" cy="118" r="24" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="122" cy="122" r="12" fill="#000"/>
      <circle cx="202" cy="118" r="24" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="198" cy="122" r="12" fill="#000"/>
      <polygon points="122,162 198,162 160,218" fill="#ff7b00" stroke="#7a3200" stroke-width="5"/>
      <path d="M138 70 Q160 32 182 70 Z" fill="#e63946" stroke="#4a0404" stroke-width="3"/>
      <text x="160" y="246" text-anchor="middle" fill="#fff" font-size="22" font-weight="bold" font-family="sans-serif">¡PÍO! ¡PÍO! ¡PÍO!</text>
    </svg>`
  }
];

function showPiratuxPolaroid() {
  const pt = ensurePiratuxChar();
  const item = PIRATUX_POLAROIDS[(pt.photoCount || 0) % PIRATUX_POLAROIDS.length];
  pt.photoCount = (pt.photoCount || 0) + 1;

  const existing = document.getElementById("piratux-polaroid-overlay");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "piratux-polaroid-overlay";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(6,12,20,0.78);display:flex;align-items:center;justify-content:center;z-index:9998;cursor:pointer;backdrop-filter:blur(3px);";
  overlay.innerHTML = `
    <div style="background:#f9f7f2;padding:18px 18px 54px;border-radius:4px;box-shadow:0 24px 60px rgba(0,0,0,0.65);transform:rotate(-2.5deg);max-width:min(420px,88vw);width:100%;text-align:center;position:relative;border:1px solid #e0dcd2;">
      <div style="width:100%;aspect-ratio:320/260;background:#1a1a1a;overflow:hidden;border:2px solid #2b2b2b;border-radius:2px;">
        ${item.svg}
      </div>
      <div style="margin-top:16px;font-family:'Georgia',serif;font-style:italic;font-size:clamp(15px,2.2vw,19px);color:#2c241b;font-weight:bold;">
        ${item.caption}
      </div>
      <div style="margin-top:8px;font-size:12px;color:#7a6d5d;font-family:sans-serif;letter-spacing:0.4px;">
        Foto de PiraTux · Haz clic en cualquier sitio para cerrar
      </div>
    </div>
  `;
  overlay.addEventListener("click", () => {
    SFX.click();
    overlay.remove();
  });
  document.body.appendChild(overlay);
}

function performPiratuxWeights() {
  if (!isPiratuxActive()) return;
  const pt = ensurePiratuxChar();
  state.verbLocked = false;
  clearSelectedItem();
  pt.weightsTimer = 2.8;
  SFX.kick();
  const line = PIRATUX_WEIGHTS_LINES[piratuxWeightsIdx % PIRATUX_WEIGHTS_LINES.length];
  piratuxWeightsIdx++;
  runSequence([{ who: "piratux", text: line, duration: 2800 }]);
}

function performPiratuxPhoto() {
  if (!isPiratuxActive()) return;
  const pt = ensurePiratuxChar();
  state.verbLocked = false;
  clearSelectedItem();
  pt.photoTimer = 0.85;
  SFX.pickup();
  const flash = document.createElement("div");
  flash.style.cssText = "position:fixed;inset:0;background:#fff;opacity:0.92;pointer-events:none;z-index:9999;transition:opacity 0.28s ease-out;";
  document.body.appendChild(flash);
  requestAnimationFrame(() => { flash.style.opacity = "0"; });
  setTimeout(() => { if (flash.parentNode) flash.parentNode.removeChild(flash); }, 320);
  setTimeout(() => {
    if (typeof showPiratuxPolaroid === "function") showPiratuxPolaroid();
  }, 420);
}

function ensureCrewSwitcherButton() {
  const switcher = document.getElementById("char-switcher");
  if (!switcher) return null;
  let gBtn = document.getElementById("btn-char-garrapata");
  if (!gBtn && state.garrapataJoined) {
    gBtn = document.createElement("button");
    gBtn.id = "btn-char-garrapata";
    gBtn.className = "char-card";
    gBtn.type = "button";
    gBtn.title = "Controlar a Pirata Garrapata (Insultar y Quejarse)";
    gBtn.innerHTML = `<img src="${GARRAPATA_NPC.portraitSrc}" alt="Cara de Pirata Garrapata" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">Garrapata</span>`;
    switcher.appendChild(gBtn);
  }
  if (gBtn && !crewGarrapataBtnBound) {
    crewGarrapataBtnBound = true;
    gBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToGarrapata();
    });
  }

  let pBtn = document.getElementById("btn-char-paco");
  if (!pBtn && state.pacoJoined) {
    pBtn = document.createElement("button");
    pBtn.id = "btn-char-paco";
    pBtn.className = "char-card";
    pBtn.type = "button";
    pBtn.title = "Controlar a Pirata Paco (Bailar y Asustarse)";
    pBtn.innerHTML = `<img src="${HAMMOCK_NPC.portraitSrc}" alt="Cara de Pirata Paco" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">Paco</span>`;
    switcher.appendChild(pBtn);
  }
  if (pBtn && !crewPacoBtnBound) {
    crewPacoBtnBound = true;
    pBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToPaco();
    });
  }

  let poBtn = document.getElementById("btn-char-pourata");
  if (!poBtn && state.pourataJoined) {
    poBtn = document.createElement("button");
    poBtn.id = "btn-char-pourata";
    poBtn.className = "char-card";
    poBtn.type = "button";
    poBtn.title = "Controlar a Pourata (Piratear y Frikear)";
    poBtn.innerHTML = `<img src="${POURATA_NPC.portraitSrc}" alt="Cara de Pourata" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">Pourata</span>`;
    switcher.appendChild(poBtn);
  }
  if (poBtn && !crewPourataBtnBound) {
    crewPourataBtnBound = true;
    poBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToPourata();
    });
  }

  let paBtn = document.getElementById("btn-char-pirarti");
  if (!paBtn && state.pirartiJoined) {
    paBtn = document.createElement("button");
    paBtn.id = "btn-char-pirarti";
    paBtn.className = "char-card";
    paBtn.type = "button";
    paBtn.title = "Controlar a PirArti (Comer y Recordar)";
    paBtn.innerHTML = `<img src="${BODEGA_NPCS.lechuga.portraitSrc}" alt="Cara de PirArti" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">PirArti</span>`;
    switcher.appendChild(paBtn);
  }
  if (paBtn && !crewPirartiBtnBound) {
    crewPirartiBtnBound = true;
    paBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToPirarti();
    });
  }

  let ceBtn = document.getElementById("btn-char-cesar");
  if (!ceBtn && state.cesarJoined) {
    ceBtn = document.createElement("button");
    ceBtn.id = "btn-char-cesar";
    ceBtn.className = "char-card";
    ceBtn.type = "button";
    ceBtn.title = "Controlar a Grumete Cesar (Beber y Dar la brasa)";
    ceBtn.innerHTML = `<img src="${BODEGA_NPCS.cerveza.portraitSrc}" alt="Cara de Grumete Cesar" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">Cesar</span>`;
    switcher.appendChild(ceBtn);
  }
  if (ceBtn && !crewCesarBtnBound) {
    crewCesarBtnBound = true;
    ceBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToCesar();
    });
  }

  let smBtn = document.getElementById("btn-char-swordmaster");
  if (!smBtn && state.swordMasterJoined) {
    smBtn = document.createElement("button");
    smBtn.id = "btn-char-swordmaster";
    smBtn.className = "char-card";
    smBtn.type = "button";
    smBtn.title = "Controlar a la Maestra de la Espada (Jugar juegos de mesa y Jugar a voley)";
    smBtn.innerHTML = `<img src="${SWORD_MASTER_NPC.portraitSrc}" alt="Cara de Maestra de la Espada" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">Sword M.</span>`;
    switcher.appendChild(smBtn);
  }
  if (smBtn && !crewSwordMasterBtnBound) {
    crewSwordMasterBtnBound = true;
    smBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToSwordMaster();
    });
  }

  let ptBtn = document.getElementById("btn-char-piratux");
  if (!ptBtn && state.piratuxJoined) {
    ptBtn = document.createElement("button");
    ptBtn.id = "btn-char-piratux";
    ptBtn.className = "char-card";
    ptBtn.type = "button";
    ptBtn.title = "Controlar a PiraTux (Hacer pesas y Fotografiar)";
    ptBtn.innerHTML = `<img src="${GUARD_NPC.portraitSrc}" alt="Cara de PiraTux" /><span class="char-star" aria-hidden="true">★</span><span class="char-tag">PiraTux</span>`;
    switcher.appendChild(ptBtn);
  }
  if (ptBtn && !crewPiratuxBtnBound) {
    crewPiratuxBtnBound = true;
    ptBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      switchToPiratux();
    });
  }

  if (!crewTalkVerbBound && btnTalkVerb) {
    crewTalkVerbBound = true;
    btnTalkVerb.addEventListener("click", (e) => {
      if (isPacoActive()) {
        e.stopPropagation();
        SFX.click();
        performPacoDance();
      } else if (isPourataActive()) {
        e.stopPropagation();
        SFX.click();
        performPourataPirate();
      } else if (isPirartiActive()) {
        e.stopPropagation();
        SFX.click();
        performPirartiEat();
      } else if (isCesarActive()) {
        e.stopPropagation();
        SFX.click();
        performCesarDrink();
      } else if (isSwordMasterActive()) {
        e.stopPropagation();
        SFX.click();
        performSwordMasterBoardGame();
      } else if (isPiratuxActive()) {
        e.stopPropagation();
        SFX.click();
        performPiratuxWeights();
      }
    }, true);
  }
  if (!garrapataVerbBound && btnSpecialVerb) {
    garrapataVerbBound = true;
    btnSpecialVerb.addEventListener("click", (e) => {
      if (isGarrapataActive()) {
        e.stopPropagation();
        SFX.click();
        performGarrapataComplain();
      } else if (isPacoActive()) {
        e.stopPropagation();
        SFX.click();
        performPacoScare();
      } else if (isPourataActive()) {
        e.stopPropagation();
        SFX.click();
        performPourataGeek();
      } else if (isPirartiActive()) {
        e.stopPropagation();
        SFX.click();
        performPirartiRemember();
      } else if (isCesarActive()) {
        e.stopPropagation();
        SFX.click();
        performCesarGeopolitics();
      } else if (isSwordMasterActive()) {
        e.stopPropagation();
        SFX.click();
        performSwordMasterVolley();
      } else if (isPiratuxActive()) {
        e.stopPropagation();
        SFX.click();
        performPiratuxPhoto();
      }
    }, true);
  }
  return gBtn;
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

function switchToPaco() {
  if (!state.pacoJoined) return;
  if (state.activeCrewId === "paco") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  // Posicionar a Pirata Paco de pie justo al lado del Capitán
  const p = ensurePacoChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 86, m.y + 4);
  p.x = spawn.x;
  p.y = spawn.y;
  p.tx = spawn.x;
  p.ty = spawn.y;
  p.facing = m.facing;
  p.moving = false;
  p.speedCur = 0;
  p.onArrive = null;
  p.danceTimer = 0;
  p.scareTimer = 0;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "paco";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(false);
  selectRings.push({ x: p.x, y: p.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a Pirata Paco (acciones: Bailar y Asustarse · sin inventario) ★");
}

function switchToPourata() {
  if (!state.pourataJoined) return;
  if (state.activeCrewId === "pourata") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  // Posicionar a Pourata de pie justo al lado del Capitán
  const po = ensurePourataChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 86, m.y + 4);
  po.x = spawn.x;
  po.y = spawn.y;
  po.tx = spawn.x;
  po.ty = spawn.y;
  po.facing = m.facing;
  po.moving = false;
  po.speedCur = 0;
  po.onArrive = null;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "pourata";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(false);
  selectRings.push({ x: po.x, y: po.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a Pourata (acciones: Piratear y Frikear · sin inventario) ★");
}

function switchToPirarti() {
  if (!state.pirartiJoined) return;
  if (state.activeCrewId === "pirarti") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  // Posicionar a PirArti junto al Capitán
  const pa = ensurePirartiChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 86, m.y + 4);
  pa.x = spawn.x;
  pa.y = spawn.y;
  pa.tx = spawn.x;
  pa.ty = spawn.y;
  pa.facing = m.facing;
  pa.moving = false;
  pa.speedCur = 0;
  pa.onArrive = null;
  pa.eatTimer = 0;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "pirarti";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(false);
  selectRings.push({ x: pa.x, y: pa.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a PirArti (acciones: Comer y Recordar · sin inventario) ★");
}

function switchToCesar() {
  if (!state.cesarJoined) return;
  if (state.activeCrewId === "cesar") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  // Posicionar a Grumete Cesar junto al Capitán
  const ce = ensureCesarChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 86, m.y + 4);
  ce.x = spawn.x;
  ce.y = spawn.y;
  ce.tx = spawn.x;
  ce.ty = spawn.y;
  ce.facing = m.facing;
  ce.moving = false;
  ce.speedCur = 0;
  ce.onArrive = null;
  ce.drinkTimer = 0;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "cesar";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(false);
  selectRings.push({ x: ce.x, y: ce.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a Grumete Cesar (acciones: Beber y Dar la brasa · sin inventario) ★");
}

function switchToSwordMaster() {
  if (!state.swordMasterJoined) return;
  if (state.activeCrewId === "swordmaster") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  // Posicionar a la Maestra de la Espada junto al Capitán
  const sm = ensureSwordMasterChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 86, m.y + 4);
  sm.x = spawn.x;
  sm.y = spawn.y;
  sm.tx = spawn.x;
  sm.ty = spawn.y;
  sm.facing = m.facing;
  sm.moving = false;
  sm.speedCur = 0;
  sm.onArrive = null;
  sm.boardGameTimer = 0;
  sm.volleyTimer = 0;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "swordmaster";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(true);
  selectRings.push({ x: sm.x, y: sm.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a Maestra de la Espada (acciones: Jugar juegos de mesa y Jugar a voley · sin inventario) ★");
}

function switchToPiratux() {
  if (!state.piratuxJoined) return;
  if (state.activeCrewId === "piratux") return;
  cancelSequence();
  if (typeof closeSwordDuel === "function" && duelActive) closeSwordDuel();
  closeDialogue();
  clearSelectedItem();

  const pt = ensurePiratuxChar();
  const m = state.chars.male;
  const f = state.chars.female;
  const side = m.x > WORLD_W - 220 ? -1 : 1;
  const spawn = clampToDeck(m.x + side * 88, m.y + 4);
  pt.x = spawn.x;
  pt.y = spawn.y;
  pt.tx = spawn.x;
  pt.ty = spawn.y;
  pt.facing = m.facing;
  pt.moving = false;
  pt.speedCur = 0;
  pt.onArrive = null;
  pt.weightsTimer = 0;
  pt.photoTimer = 0;
  m.moving = false; m.speedCur = 0; m.followDelay = 0;
  f.moving = false; f.speedCur = 0; f.followDelay = 0;
  state.leaderTrail = [];

  state.activeCrewId = "piratux";
  syncCharacterUI();
  setVerb("Moverse", false);
  SFX.switchChar(true);
  selectRings.push({ x: pt.x, y: pt.y, life: 28, maxLife: 28 });
  showToast("★ Ahora controlas a PiraTux (acciones: Hacer pesas y Fotografiar · sin inventario) ★");
}

function syncCharacterUI() {
  const gBtn = ensureCrewSwitcherButton();
  const pBtn = document.getElementById("btn-char-paco");
  const poBtn = document.getElementById("btn-char-pourata");
  const paBtn = document.getElementById("btn-char-pirarti");
  const ceBtn = document.getElementById("btn-char-cesar");
  const smBtn = document.getElementById("btn-char-swordmaster");
  const ptBtn = document.getElementById("btn-char-piratux");
  const gActive = isGarrapataActive();
  const pActive = isPacoActive();
  const poActive = isPourataActive();
  const paActive = isPirartiActive();
  const ceActive = isCesarActive();
  const smActive = isSwordMasterActive();
  const ptActive = isPiratuxActive();
  const isFemale = state.activeId === "female";
  btnCharMale.classList.toggle("active", !gActive && !pActive && !poActive && !paActive && !ceActive && !smActive && !ptActive && !isFemale);
  btnCharFemale.classList.toggle("active", !gActive && !pActive && !poActive && !paActive && !ceActive && !smActive && !ptActive && isFemale);
  if (gBtn) {
    gBtn.style.display = state.garrapataJoined ? "" : "none";
    gBtn.classList.toggle("active", gActive);
  }
  if (pBtn) {
    pBtn.style.display = state.pacoJoined ? "" : "none";
    pBtn.classList.toggle("active", pActive);
  }
  if (poBtn) {
    poBtn.style.display = state.pourataJoined ? "" : "none";
    poBtn.classList.toggle("active", poActive);
  }
  if (paBtn) {
    paBtn.style.display = state.pirartiJoined ? "" : "none";
    paBtn.classList.toggle("active", paActive);
  }
  if (ceBtn) {
    ceBtn.style.display = state.cesarJoined ? "" : "none";
    ceBtn.classList.toggle("active", ceActive);
  }
  if (smBtn) {
    smBtn.style.display = state.swordMasterJoined ? "" : "none";
    smBtn.classList.toggle("active", smActive);
  }
  if (ptBtn) {
    ptBtn.style.display = state.piratuxJoined ? "" : "none";
    ptBtn.classList.toggle("active", ptActive);
  }

  const invPanel = document.getElementById("inventory-panel");
  if (invPanel) {
    invPanel.style.display = (gActive || pActive || poActive || paActive || ceActive || smActive || ptActive) ? "none" : "";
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

  if (pActive) {
    verbsOwnerEl.textContent = "Acciones · Pirata Paco";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Bailar";
    talkVerbLabel.textContent = "Bailar";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.Bailar;

    btnSpecialVerb.dataset.verb = "Asustarse";
    specialVerbLabel.textContent = "Asustarse";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.Asustarse;
    return;
  }

  if (poActive) {
    verbsOwnerEl.textContent = "Acciones · Pourata";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Piratear";
    talkVerbLabel.textContent = "Piratear";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.Piratear;

    btnSpecialVerb.dataset.verb = "Frikear";
    specialVerbLabel.textContent = "Frikear";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.Frikear;
    return;
  }

  if (paActive) {
    verbsOwnerEl.textContent = "Acciones · PirArti";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Comer";
    talkVerbLabel.textContent = "Comer";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.Comer;

    btnSpecialVerb.dataset.verb = "Recordar";
    specialVerbLabel.textContent = "Recordar";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.Recordar;
    return;
  }

  if (ceActive) {
    verbsOwnerEl.textContent = "Acciones · Grumete Cesar";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Beber";
    talkVerbLabel.textContent = "Beber";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.Beber;

    btnSpecialVerb.dataset.verb = "Dar la brasa";
    specialVerbLabel.textContent = "Dar la brasa";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.DarLaBrasa;
    return;
  }

  if (smActive) {
    verbsOwnerEl.textContent = "Acciones · Maestra de la Espada";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Jugar juegos de mesa";
    talkVerbLabel.textContent = "Jugar juegos de mesa";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.JuegosDeMesa;

    btnSpecialVerb.dataset.verb = "Jugar a voley";
    specialVerbLabel.textContent = "Jugar a voley";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.JugarVoley;
    return;
  }

  if (ptActive) {
    verbsOwnerEl.textContent = "Acciones · PiraTux";
    verbBtns.forEach((b) => {
      const keep = b === btnTalkVerb || b === btnSpecialVerb;
      b.style.display = keep ? "" : "none";
    });
    btnTalkVerb.dataset.verb = "Hacer pesas";
    talkVerbLabel.textContent = "Hacer pesas";
    talkVerbIcon.innerHTML = SPECIAL_ICONS.HacerPesas;

    btnSpecialVerb.dataset.verb = "Fotografiar";
    specialVerbLabel.textContent = "Fotografiar";
    specialVerbIcon.innerHTML = SPECIAL_ICONS.Fotografiar;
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
  const wasPaco = isPacoActive();
  const wasPourata = isPourataActive();
  const wasPirarti = isPirartiActive();
  const wasCesar = isCesarActive();
  const wasSwordMaster = isSwordMasterActive();
  const wasPiratux = isPiratuxActive();
  if (state.activeId === newId && !wasGarrapata && !wasPaco && !wasPourata && !wasPirarti && !wasCesar && !wasSwordMaster && !wasPiratux) return;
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
  if (wasPaco) {
    state.activeCrewId = null;
    const p = ensurePacoChar();
    p.moving = false;
    p.speedCur = 0;
    p.onArrive = null;
    p.danceTimer = 0;
    p.scareTimer = 0;
    p.x = HAMMOCK_NPC.x;
    p.y = HAMMOCK_NPC.walkTo.y;
    p.tx = p.x;
    p.ty = p.y;
    if (state.scene === "popa") {
      showToast("★ Pirata Paco vuelve a su hamaca en popa ★");
    }
  }
  if (wasPourata) {
    state.activeCrewId = null;
    const po = ensurePourataChar();
    po.moving = false;
    po.speedCur = 0;
    po.onArrive = null;
    po.x = POURATA_NPC.x;
    po.y = POURATA_NPC.y;
    po.tx = po.x;
    po.ty = po.y;
    if (state.scene === "deck") {
      showToast("★ Pourata vuelve a su puesto en cubierta ★");
    }
  }
  if (wasPirarti) {
    state.activeCrewId = null;
    const pa = ensurePirartiChar();
    pa.moving = false;
    pa.speedCur = 0;
    pa.onArrive = null;
    pa.eatTimer = 0;
    pa.x = BODEGA_NPCS.lechuga.walkTo.x;
    pa.y = BODEGA_NPCS.lechuga.walkTo.y;
    pa.tx = pa.x;
    pa.ty = pa.y;
    if (state.scene === "bodega") {
      showToast("★ PirArti vuelve a su plato de lechuga en la bodega ★");
    }
  }
  if (wasCesar) {
    state.activeCrewId = null;
    const ce = ensureCesarChar();
    ce.moving = false;
    ce.speedCur = 0;
    ce.onArrive = null;
    ce.drinkTimer = 0;
    ce.x = BODEGA_NPCS.cerveza.walkTo.x;
    ce.y = BODEGA_NPCS.cerveza.walkTo.y;
    ce.tx = ce.x;
    ce.ty = ce.y;
    if (state.scene === "bodega") {
      showToast("★ Grumete Cesar vuelve a su jarra de cerveza en la bodega ★");
    }
  }
  if (wasSwordMaster) {
    state.activeCrewId = null;
    const sm = ensureSwordMasterChar();
    sm.moving = false;
    sm.speedCur = 0;
    sm.onArrive = null;
    sm.boardGameTimer = 0;
    sm.volleyTimer = 0;
    sm.x = SWORD_MASTER_NPC.x;
    sm.y = SWORD_MASTER_NPC.y;
    sm.tx = sm.x;
    sm.ty = sm.y;
    showToast("★ Maestra de la Espada vuelve junto a la puerta de LeChuck ★");
  }
  if (wasPiratux) {
    state.activeCrewId = null;
    const pt = ensurePiratuxChar();
    pt.moving = false;
    pt.speedCur = 0;
    pt.onArrive = null;
    pt.weightsTimer = 0;
    pt.photoTimer = 0;
    pt.x = GUARD_NPC.guardX;
    pt.y = GUARD_NPC.guardY;
    pt.tx = pt.x;
    pt.ty = pt.y;
    if (state.scene === "calavera") {
      showToast("★ PiraTux vuelve a su puesto junto a la Puerta de la Calavera ★");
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
  if (isPacoActive() || isPourataActive() || isPirartiActive() || isCesarActive() || isSwordMasterActive()) {
    highlightVerbButton("Moverse");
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
        if (!state.verbLocked && (item.id === "catalejo" || item.id === "llave" || item.id === "llave_calavera" || item.id === "pluma" || item.id === "vaso" || item.id === "garfio" || item.id === "jarra_pony")) {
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

