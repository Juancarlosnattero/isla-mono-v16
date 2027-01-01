/* =========================================================
   SISTEMA DE GUARDADO Y CARGA DE PARTIDA (GRATUITAMENTE EN LOCAL)
   - Guardado manual y autoguardado en localStorage
   - Exportar / Importar archivo .json para pasar la partida entre PC y móvil
   ========================================================= */

const SAVE_MANUAL_KEY = "isla_mono_save_v1";
const SAVE_AUTO_KEY = "isla_mono_autosave_v1";
const SAVE_FORMAT = "isla-mono-save";
const SAVE_VERSION = 1;
const AUTOSAVE_INTERVAL_MS = 25000;

let _autosaveTimer = null;

const SAVE_SCENE_LABELS = {
  deck: "Cubierta · Escaleras al Camarote",
  cabin: "Habitación del Capitán",
  popa: "Popa · Hamaca y Escaleras a la Bodega",
  bodega: "La Bodega · Barriles de Grog",
  calavera: "Pasillo · Puerta de la Calavera"
};

function isPlainObject(v) {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function deepCloneSafe(val) {
  if (Array.isArray(val)) return val.map(deepCloneSafe);
  if (isPlainObject(val)) {
    const out = {};
    for (const key of Object.keys(val)) {
      if (key === "onArrive") continue;
      const v = val[key];
      if (typeof v === "function" || typeof v === "undefined") continue;
      out[key] = deepCloneSafe(v);
    }
    return out;
  }
  if (typeof val === "function" || typeof val === "undefined") return null;
  return val;
}

function deepMergeState(base, saved) {
  if (!isPlainObject(base)) return deepCloneSafe(saved);
  const out = deepCloneSafe(base);
  if (!isPlainObject(saved)) return out;

  for (const key of Object.keys(saved)) {
    if (key === "onArrive") continue;
    const sv = saved[key];
    if (typeof sv === "function" || typeof sv === "undefined") continue;

    if (Array.isArray(sv)) {
      out[key] = deepCloneSafe(sv);
    } else if (isPlainObject(sv) && isPlainObject(out[key])) {
      out[key] = deepMergeState(out[key], sv);
    } else {
      out[key] = deepCloneSafe(sv);
    }
  }
  return out;
}

function getCurrentSceneLabel() {
  if (typeof tronoLechuckOpen !== "undefined" && tronoLechuckOpen) return "Camarote · Capitán LeChuck";
  if (typeof lechuckRoomOpen !== "undefined" && lechuckRoomOpen) return "Cámara · Puerta de LeChuck";
  if (typeof cofaMastilOpen !== "undefined" && cofaMastilOpen) return "Cofa del mástil";
  if (typeof batcuevaOpen !== "undefined" && batcuevaOpen) return "Batcueva secreta";
  return SAVE_SCENE_LABELS[state.scene] || "Cubierta · Escaleras al Camarote";
}

function buildSavePayload() {
  const cleanState = deepCloneSafe(state);
  cleanState.isBusy = false;
  cleanState.dialogueOpen = false;
  cleanState.selectedItem = null;
  cleanState.verbLocked = false;
  cleanState.currentVerb = "Moverse";
  cleanState.screenShake = 0;

  if (isPlainObject(cleanState.chars)) {
    for (const cid of Object.keys(cleanState.chars)) {
      if (isPlainObject(cleanState.chars[cid])) {
        cleanState.chars[cid].onArrive = null;
        cleanState.chars[cid].moving = false;
        cleanState.chars[cid].speedCur = 0;
        cleanState.chars[cid].tx = cleanState.chars[cid].x;
        cleanState.chars[cid].ty = cleanState.chars[cid].y;
      }
    }
  }

  const unlockedVideos =
    typeof getUnlockedVideoIds === "function"
      ? getUnlockedVideoIds().slice()
      : Array.isArray(state.unlockedVideos)
        ? state.unlockedVideos.slice()
        : [];

  const eggsFound = Array.isArray(state.easterEggsFound) ? state.easterEggsFound.length : 0;
  const invCount = Array.isArray(state.inventory) ? state.inventory.length : 0;

  return {
    format: SAVE_FORMAT,
    version: SAVE_VERSION,
    savedAt: new Date().toISOString(),
    meta: {
      sceneLabel: getCurrentSceneLabel(),
      inventoryCount: invCount,
      easterEggCount: eggsFound,
      maleName: savedPlayerNames.male || "Juancalimocho",
      femaleName: savedPlayerNames.female || "Cris"
    },
    playerNames: {
      male: savedPlayerNames.male || "Juancalimocho",
      female: savedPlayerNames.female || "Cris"
    },
    unlockedVideos,
    state: cleanState
  };
}

function isValidSavePayload(data) {
  return (
    isPlainObject(data) &&
    data.format === SAVE_FORMAT &&
    isPlainObject(data.state) &&
    typeof data.state.scene === "string"
  );
}

function readSaveSlot(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return isValidSavePayload(parsed) ? parsed : null;
  } catch (_) {
    return null;
  }
}

function writeSaveSlot(storageKey, payload) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(payload));
    return true;
  } catch (_) {
    return false;
  }
}

function canAutosaveNow() {
  if (typeof introOverlay !== "undefined" && introOverlay && !introOverlay.classList.contains("hidden")) {
    return false;
  }
  const cinematic = document.getElementById("cinematic-overlay");
  if (cinematic && !cinematic.classList.contains("hidden")) return false;
  const duelOverlay = document.getElementById("duel-overlay");
  if (duelOverlay && duelOverlay.classList.contains("visible")) return false;
  if (state.isBusy || state.dialogueOpen) return false;
  if (typeof tronoDuelPhase !== "undefined" && tronoDuelPhase !== "none") return false;
  return true;
}

function closeAllOverlaysForLoad() {
  if (typeof closeCinematicVideo === "function") closeCinematicVideo(true);
  if (typeof closeSwordDuel === "function") {
    try { closeSwordDuel(); } catch (_) {}
  }
  if (typeof closeBatcuevaScene === "function" && typeof batcuevaOpen !== "undefined" && batcuevaOpen) {
    closeBatcuevaScene();
  }
  if (typeof exitTronoLechuck === "function" && typeof tronoLechuckOpen !== "undefined" && tronoLechuckOpen) {
    exitTronoLechuck();
  }
  if (typeof exitLechuckRoom === "function" && typeof lechuckRoomOpen !== "undefined" && lechuckRoomOpen) {
    exitLechuckRoom();
  }
  if (typeof exitCofaMastil === "function" && typeof cofaMastilOpen !== "undefined" && cofaMastilOpen) {
    exitCofaMastil();
  }
  if (typeof closeCuadroOverlay === "function") closeCuadroOverlay();
  if (typeof closeSpyglassOverlay === "function") closeSpyglassOverlay();
  if (typeof closePourataOverlay === "function") closePourataOverlay();
  if (typeof closeDialogue === "function") closeDialogue(false);
}

function applySavePayload(payload) {
  if (!isValidSavePayload(payload)) return false;

  closeAllOverlaysForLoad();

  if (isPlainObject(payload.playerNames)) {
    if (typeof payload.playerNames.male === "string" && payload.playerNames.male.trim()) {
      savedPlayerNames.male = payload.playerNames.male.trim();
    }
    if (typeof payload.playerNames.female === "string" && payload.playerNames.female.trim()) {
      savedPlayerNames.female = payload.playerNames.female.trim();
    }
  }

  const base = createInitialState();
  const merged = deepMergeState(base, payload.state);

  merged.isBusy = false;
  merged.dialogueOpen = false;
  merged.selectedItem = null;
  merged.verbLocked = false;
  merged.currentVerb = "Moverse";
  merged.screenShake = 0;

  if (!SAVE_SCENE_LABELS[merged.scene]) {
    merged.scene = "deck";
  }

  if (isPlainObject(merged.chars)) {
    if (isPlainObject(merged.chars.male)) {
      merged.chars.male.name = savedPlayerNames.male;
      merged.chars.male.onArrive = null;
      merged.chars.male.moving = false;
      merged.chars.male.speedCur = 0;
    }
    if (isPlainObject(merged.chars.female)) {
      merged.chars.female.name = savedPlayerNames.female;
      merged.chars.female.onArrive = null;
      merged.chars.female.moving = false;
      merged.chars.female.speedCur = 0;
    }
  }

  state = merged;

  if (Array.isArray(payload.unlockedVideos)) {
    state.unlockedVideos = payload.unlockedVideos.filter((id) => typeof id === "string");
    if (typeof UNLOCKED_VIDEOS_KEY !== "undefined") {
      try {
        localStorage.setItem(UNLOCKED_VIDEOS_KEY, JSON.stringify(state.unlockedVideos));
      } catch (_) {}
    }
    if (typeof renderVideosMenu === "function") renderVideosMenu();
  }

  // Ocultar intro si estaba visible al cargar desde menú o arranque
  if (typeof introOverlay !== "undefined" && introOverlay) {
    introOverlay.classList.add("hidden");
  }

  // Sincronizar contador de Easter eggs
  const eggCountEl = document.getElementById("easter-egg-count");
  if (eggCountEl) {
    const eggs = Array.isArray(state.easterEggsFound) ? state.easterEggsFound.length : 0;
    eggCountEl.textContent = String(eggs);
  }

  // Sincronizar etiqueta de escena
  if (typeof chapterTagEl !== "undefined" && chapterTagEl) {
    chapterTagEl.textContent = SAVE_SCENE_LABELS[state.scene] || "Cubierta · Escaleras al Camarote";
  }

  // Sincronizar botones de personaje, inventario, verbos y estado
  if (typeof syncCharacterUI === "function") syncCharacterUI();
  if (typeof renderInventory === "function") renderInventory();
  if (typeof updateStatus === "function") updateStatus("");
  if (typeof resetIdleAnims === "function") resetIdleAnims();

  const btnHints = document.getElementById("btn-hints");
  if (btnHints) btnHints.classList.toggle("active", Boolean(state.hintsLocked));

  if (typeof scummBar !== "undefined" && scummBar) {
    scummBar.classList.remove("dialogue-active", "dialogue-speaking");
  }

  return true;
}

function saveManualGame() {
  const payload = buildSavePayload();
  const ok = writeSaveSlot(SAVE_MANUAL_KEY, payload);
  if (ok) {
    if (typeof showToast === "function") showToast("💾 Partida guardada en este navegador");
  } else {
    if (typeof showToast === "function") showToast("⚠️ No se pudo guardar (almacenamiento lleno o bloqueado)");
  }
  renderSaveModal();
  return ok;
}

function saveAutosaveGame() {
  if (!canAutosaveNow()) return false;
  const payload = buildSavePayload();
  return writeSaveSlot(SAVE_AUTO_KEY, payload);
}

function loadManualGame() {
  const payload = readSaveSlot(SAVE_MANUAL_KEY);
  if (!payload) {
    if (typeof showToast === "function") showToast("No hay ninguna partida guardada");
    return false;
  }
  const ok = applySavePayload(payload);
  if (ok) {
    closeSaveModal();
    if (typeof showToast === "function") showToast("📂 Partida cargada");
  }
  return ok;
}

function loadAutosaveGame() {
  const payload = readSaveSlot(SAVE_AUTO_KEY);
  if (!payload) {
    if (typeof showToast === "function") showToast("No hay autoguardado disponible");
    return false;
  }
  const ok = applySavePayload(payload);
  if (ok) {
    closeSaveModal();
    if (typeof showToast === "function") showToast("⏱ Autoguardado restaurado");
  }
  return ok;
}

function deleteManualSave() {
  try {
    localStorage.removeItem(SAVE_MANUAL_KEY);
  } catch (_) {}
  if (typeof showToast === "function") showToast("🗑 Guardado manual eliminado");
  renderSaveModal();
}

function exportSaveFile() {
  const payload = buildSavePayload();
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 16).replace("T", "_").replace(":", "-");
  const a = document.createElement("a");
  a.href = url;
  a.download = `isla-mono-partida_${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (typeof showToast === "function") showToast("⬇ Partida exportada (.json)");
}

function importSaveFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!isValidSavePayload(parsed)) {
        if (typeof showToast === "function") showToast("⚠️ El archivo no es una partida válida de Isla Mono");
        return;
      }
      if (applySavePayload(parsed)) {
        writeSaveSlot(SAVE_MANUAL_KEY, parsed);
        closeSaveModal();
        if (typeof showToast === "function") showToast("⬆ Partida importada y cargada");
      }
    } catch (_) {
      if (typeof showToast === "function") showToast("⚠️ Error al leer el archivo de partida");
    }
  };
  reader.readAsText(file);
}

function formatSaveDate(iso) {
  if (!iso) return "Fecha desconocida";
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (_) {
    return iso;
  }
}

function formatSaveSummary(payload) {
  if (!payload || !payload.meta) return "Vacío";
  const m = payload.meta;
  const totalEggs = typeof TOTAL_EASTER_EGGS === "number" ? TOTAL_EASTER_EGGS : 7;
  return `${m.sceneLabel || "Cubierta"} · ${m.inventoryCount || 0} objetos · 🥚 ${m.easterEggCount || 0}/${totalEggs}`;
}

function injectSaveModalStyles() {
  if (document.getElementById("save-modal-styles")) return;
  const style = document.createElement("style");
  style.id = "save-modal-styles";
  style.textContent = `
    #save-modal-overlay {
      position: fixed;
      inset: 0;
      z-index: 9500;
      background: rgba(6, 12, 22, 0.78);
      backdrop-filter: blur(4px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    #save-modal-overlay.open {
      display: flex;
    }
    .save-modal-card {
      width: min(460px, 100%);
      max-height: 90vh;
      overflow-y: auto;
      background: linear-gradient(180deg, #1b283b 0%, #0f1a29 100%);
      border: 2px solid #d4a644;
      border-radius: 14px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 226, 145, 0.25);
      color: #f4ebd0;
      padding: 18px 20px;
      font-family: inherit;
    }
    .save-modal-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
      border-bottom: 1px solid rgba(212, 166, 68, 0.35);
      padding-bottom: 10px;
    }
    .save-modal-head h2 {
      margin: 0;
      font-size: 1.15rem;
      color: #f5c84c;
      letter-spacing: 0.02em;
    }
    .save-close-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(212, 166, 68, 0.45);
      color: #f4ebd0;
      border-radius: 8px;
      padding: 4px 10px;
      cursor: pointer;
      font-size: 0.9rem;
    }
    .save-close-btn:hover {
      background: rgba(245, 200, 76, 0.2);
    }
    .save-slot {
      background: rgba(8, 15, 26, 0.6);
      border: 1px solid rgba(212, 166, 68, 0.3);
      border-radius: 10px;
      padding: 12px;
      margin-bottom: 12px;
    }
    .save-slot-title {
      font-weight: 700;
      font-size: 0.95rem;
      color: #f5c84c;
      margin-bottom: 4px;
    }
    .save-slot-meta {
      font-size: 0.82rem;
      color: #d7cfb8;
      line-height: 1.35;
      margin-bottom: 10px;
    }
    .save-btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .save-action-btn {
      flex: 1 1 auto;
      min-width: 110px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid rgba(212, 166, 68, 0.55);
      background: #22344d;
      color: #f4ebd0;
      font-weight: 600;
      font-size: 0.86rem;
      cursor: pointer;
      transition: transform 0.08s ease, background 0.15s ease;
    }
    .save-action-btn:hover:not(:disabled) {
      background: #2d4566;
      border-color: #f5c84c;
    }
    .save-action-btn:active:not(:disabled) {
      transform: scale(0.98);
    }
    .save-action-btn.primary {
      background: linear-gradient(180deg, #e0b03f 0%, #b5821f 100%);
      color: #161006;
      border-color: #ffe28a;
    }
    .save-action-btn.primary:hover:not(:disabled) {
      filter: brightness(1.08);
    }
    .save-action-btn.danger {
      background: rgba(135, 36, 36, 0.65);
      border-color: rgba(235, 110, 110, 0.55);
      flex: 0 0 auto;
      min-width: 44px;
    }
    .save-action-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .save-note {
      margin: 4px 0 0;
      font-size: 0.76rem;
      color: #9eb0c7;
      line-height: 1.35;
    }
  `;
  document.head.appendChild(style);
}

function ensureSaveModal() {
  injectSaveModalStyles();
  let overlay = document.getElementById("save-modal-overlay");
  if (overlay) return overlay;

  overlay = document.createElement("div");
  overlay.id = "save-modal-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Guardar o cargar partida");
  overlay.innerHTML = `
    <div class="save-modal-card">
      <div class="save-modal-head">
        <h2>💾 Guardar / Cargar partida</h2>
        <button id="save-modal-close" class="save-close-btn" type="button" title="Cerrar">✕</button>
      </div>

      <div class="save-slot">
        <div class="save-slot-title">Guardado manual</div>
        <div id="save-manual-meta" class="save-slot-meta">Sin partida guardada todavía.</div>
        <div class="save-btn-row">
          <button id="btn-save-manual" class="save-action-btn primary" type="button">💾 Guardar ahora</button>
          <button id="btn-load-manual" class="save-action-btn" type="button">📂 Cargar</button>
          <button id="btn-del-manual" class="save-action-btn danger" type="button" title="Borrar guardado manual">🗑</button>
        </div>
      </div>

      <div class="save-slot">
        <div class="save-slot-title">Autoguardado (cada 25 s)</div>
        <div id="save-auto-meta" class="save-slot-meta">Aún no se ha generado ningún autoguardado.</div>
        <div class="save-btn-row">
          <button id="btn-load-auto" class="save-action-btn" type="button">⏱ Restaurar autoguardado</button>
        </div>
      </div>

      <div class="save-slot">
        <div class="save-slot-title">Archivo (.json) — PC ↔ Móvil</div>
        <div class="save-slot-meta">Descarga tu partida para llevarla a otro dispositivo o hacer copia de seguridad.</div>
        <div class="save-btn-row">
          <button id="btn-export-save" class="save-action-btn" type="button">⬇ Exportar .json</button>
          <button id="btn-import-save" class="save-action-btn" type="button">⬆ Importar .json</button>
          <input id="input-import-save" type="file" accept="application/json,.json" hidden />
        </div>
      </div>

      <p class="save-note">Las partidas se guardan gratis en tu navegador (localStorage). Si borras los datos del navegador, se perderán salvo que exportes un archivo .json.</p>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeSaveModal();
  });
  overlay.querySelector("#save-modal-close").addEventListener("click", closeSaveModal);
  overlay.querySelector("#btn-save-manual").addEventListener("click", saveManualGame);
  overlay.querySelector("#btn-load-manual").addEventListener("click", loadManualGame);
  overlay.querySelector("#btn-del-manual").addEventListener("click", deleteManualSave);
  overlay.querySelector("#btn-load-auto").addEventListener("click", loadAutosaveGame);
  overlay.querySelector("#btn-export-save").addEventListener("click", exportSaveFile);

  const fileInput = overlay.querySelector("#input-import-save");
  overlay.querySelector("#btn-import-save").addEventListener("click", () => {
    fileInput.value = "";
    fileInput.click();
  });
  fileInput.addEventListener("change", () => {
    if (fileInput.files && fileInput.files[0]) {
      importSaveFile(fileInput.files[0]);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) {
      e.preventDefault();
      closeSaveModal();
    }
  });

  return overlay;
}

function renderSaveModal() {
  const overlay = ensureSaveModal();
  const manual = readSaveSlot(SAVE_MANUAL_KEY);
  const auto = readSaveSlot(SAVE_AUTO_KEY);

  const manualMeta = overlay.querySelector("#save-manual-meta");
  const autoMeta = overlay.querySelector("#save-auto-meta");
  const btnLoadManual = overlay.querySelector("#btn-load-manual");
  const btnDelManual = overlay.querySelector("#btn-del-manual");
  const btnLoadAuto = overlay.querySelector("#btn-load-auto");

  if (manual) {
    manualMeta.innerHTML = `<strong>${formatSaveDate(manual.savedAt)}</strong><br>${formatSaveSummary(manual)}`;
    btnLoadManual.disabled = false;
    btnDelManual.disabled = false;
  } else {
    manualMeta.textContent = "Sin partida guardada todavía.";
    btnLoadManual.disabled = true;
    btnDelManual.disabled = true;
  }

  if (auto) {
    autoMeta.innerHTML = `<strong>${formatSaveDate(auto.savedAt)}</strong><br>${formatSaveSummary(auto)}`;
    btnLoadAuto.disabled = false;
  } else {
    autoMeta.textContent = "Aún no se ha generado ningún autoguardado.";
    btnLoadAuto.disabled = true;
  }
}

function openSaveModal() {
  renderSaveModal();
  const overlay = ensureSaveModal();
  overlay.classList.add("open");
}

function closeSaveModal() {
  const overlay = document.getElementById("save-modal-overlay");
  if (overlay) overlay.classList.remove("open");
}

function initSaveSystem() {
  const btn = document.getElementById("btn-save-menu");
  if (btn) {
    btn.addEventListener("click", openSaveModal);
  }
  if (_autosaveTimer) clearInterval(_autosaveTimer);
  _autosaveTimer = setInterval(saveAutosaveGame, AUTOSAVE_INTERVAL_MS);
}

initSaveSystem();
