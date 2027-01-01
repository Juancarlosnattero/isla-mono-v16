/* =========================================================
   INTRO DE VÍDEO, MENÚ PRINCIPAL, JUKEBOX Y PANTALLA DE NOMBRES
   ========================================================= */

let introPhase = "video"; // "video" | "menu" | "music" | "naming" | "game"
let hasStartedGameOnce = false;

function fmtTimeSec(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const s = Math.floor(sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function getAvailableMusicTracks() {
  return MUSIC_TRACKS.filter((t) => {
    if (!t.unlockable) return true;
    if (typeof state === "undefined") return false;
    if (t.unlockGroup === "temazos") return Boolean(state.temazosUnlocked);
    return Boolean(state.gigatronTrackUnlocked);
  });
}

function renderJukeboxPlaylist() {
  if (!jukeboxPlaylist) return;
  jukeboxPlaylist.style.maxHeight = "190px";
  jukeboxPlaylist.style.overflowY = "auto";
  const tracks = getAvailableMusicTracks();
  const activeTrack = getCurrentTrack();
  const playing = customMusicLoaded && !customMusic.paused && !customMusic.ended;

  if (jukeboxPlaylist.children.length !== tracks.length) {
    jukeboxPlaylist.innerHTML = "";
    tracks.forEach((track, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "jukebox-track-item";
      btn.dataset.trackId = track.id;
      btn.setAttribute("role", "option");
      btn.innerHTML = `
        <span class="jukebox-item-info">
          <span class="jukebox-item-title">${idx + 1}. ${track.title}</span>
          <span class="jukebox-item-sub">${track.subtitle}</span>
        </span>
        <span class="jukebox-item-badge">▶ Poner</span>
      `;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        SFX.click();
        const alreadyActive = getCurrentTrack().id === track.id;
        if (alreadyActive && customMusicLoaded && !customMusic.paused) {
          setMusicEnabled(false);
          btnMusic.classList.remove("active");
          customMusic.pause();
        } else {
          musicVol.value = jukeboxVol.value;
          selectMusicTrack(track.id, { autoplay: true, restart: !alreadyActive });
        }
        syncJukeboxUI();
      });

      jukeboxPlaylist.appendChild(btn);
    });
  }

  Array.from(jukeboxPlaylist.children).forEach((btn) => {
    const isActive = btn.dataset.trackId === activeTrack.id;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    const badge = btn.querySelector(".jukebox-item-badge");
    if (badge) {
      badge.textContent = isActive
        ? (playing ? "♫ Sonando" : "♪ Elegida")
        : "▶ Poner";
    }
  });
}

function syncJukeboxUI() {
  const tracks = getAvailableMusicTracks();
  const activeTrack = getCurrentTrack();
  const activeIdx = Math.max(0, tracks.findIndex((t) => t.id === activeTrack.id));
  const playing = customMusicLoaded && !customMusic.paused && !customMusic.ended;

  if (jukeboxNowName) {
    jukeboxNowName.textContent = `${activeIdx + 1}. ${activeTrack.title}`;
  }
  if (jukeboxNowSub) {
    jukeboxNowSub.textContent = activeTrack.subtitle;
  }

  btnJukeboxToggle.textContent = playing ? "⏸ Pausar" : "▶ Escuchar";
  if (customMusicLoaded && Number.isFinite(customMusic.duration) && customMusic.duration > 0) {
    jukeboxTimeTot.textContent = fmtTimeSec(customMusic.duration);
    jukeboxTimeCur.textContent = fmtTimeSec(customMusic.currentTime);
    jukeboxSeek.value = String((customMusic.currentTime / customMusic.duration) * 100);
  } else {
    jukeboxTimeCur.textContent = "00:00";
    jukeboxTimeTot.textContent = "00:00";
    jukeboxSeek.value = "0";
  }
  renderJukeboxPlaylist();
}

let introVideoWatchdog = null;

function clearIntroVideoWatchdog() {
  if (introVideoWatchdog) {
    clearTimeout(introVideoWatchdog);
    introVideoWatchdog = null;
  }
}

const VIDEOCLIP_URL = "https://youtu.be/VEVATgvj33E?si=iJ_IDgqsUbo1skg_";
const UNLOCKED_VIDEOS_KEY = "isla_mono_unlocked_videos_v1";
const VIDEO_CATALOG = [
  { id: "intro",        title: "Introducción",                            src: "./assets/media/intro.mp4",               tag: "Cinemática" },
  { id: "espada",       title: "La espada de madera",                     src: "./assets/media/espada_madera.mp4",       tag: "Cinemática" },
  { id: "garrapata",    title: "Pirata Garrapata se une a la tripulación",src: "./assets/media/garrapata_boina.mp4",     tag: "Tripulación" },
  { id: "paco",         title: "Pirata Paco se une a la tripulación",     src: "./assets/media/paco_join.mp4",           tag: "Tripulación" },
  { id: "pourata",      title: "Pourata se une a la tripulación",         src: "./assets/media/pourata_join.mp4",        tag: "Tripulación" },
  { id: "cesar",        title: "Grumete Cesar se une a la tripulación",   src: "./assets/media/cesar_join.mp4",          tag: "Tripulación" },
  { id: "pirarti",      title: "PirArti se une a la tripulación",         src: "./assets/media/pirarti_join.mp4",        tag: "Tripulación" },
  { id: "sword_master", title: "Aparición de la Maestra de la Espada",    src: "./assets/media/sword_master_intro.mp4",  tag: "Cinemática" },
  { id: "piratux",      title: "PiraTux se une a la tripulación",         src: "./assets/media/piratux_join.mp4",        tag: "Tripulación" },
  { id: "cofa_catalejo",title: "Catalejo de la cofa",                     src: "./assets/media/cofa_catalejo.mp4",       tag: "Easter egg" },
  { id: "lechuck_entrada",    title: "Entrada al camarote de LeChuck",      src: "./assets/media/lechuck_entrada.mp4",     tag: "Cinemática" },
  { id: "lechuck_confession", title: "La confesión de LeChuck",             src: "./assets/media/lechuck_confession.mp4?v=16.78",  tag: "Final" },
  { id: "lechuck_defeat",     title: "El destino de LeChuck",               src: "./assets/media/lechuck_defeat.mp4",      tag: "Final" },
  { id: "final_juancalimocho", title: "Final Real · Juancalimocho",         src: "./assets/media/final_juancalimocho.mp4", tag: "Final Real" },
  { id: "final_sword_master",  title: "Final Real · Sword Master",          src: "./assets/media/final_sword_master.mp4",  tag: "Final Real" },
  { id: "final_garrapata",     title: "Final Real · Pirata Garrapata",      src: "./assets/media/final_garrapata.mp4",     tag: "Final Real" },
  { id: "final_pou",           title: "Final Real · Pourata",               src: "./assets/media/final_pou.mp4",           tag: "Final Real" },
  { id: "final_cesar",         title: "Final Real · Grumete César",         src: "./assets/media/final_cesar.mp4",         tag: "Final Real" },
  { id: "final_arti",          title: "Final Real · PirArti",               src: "./assets/media/final_arti.mp4",          tag: "Final Real" },
  { id: "final_paco",          title: "Final Real · Pirata Paco",           src: "./assets/media/final_paco.mp4",          tag: "Final Real" },
  { id: "final_tux",           title: "Final Real · PiraTux",               src: "./assets/media/final_tux.mp4",           tag: "Final Real" }
];

function getUnlockedVideoIds() {
  if (!Array.isArray(state.unlockedVideos)) {
    let saved = [];
    try {
      const raw = localStorage.getItem(UNLOCKED_VIDEOS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) saved = parsed.filter((id) => typeof id === "string");
      }
    } catch (_) {}
    state.unlockedVideos = saved;
  }
  return state.unlockedVideos;
}

function unlockVideoBySrc(src) {
  if (!src) return;
  const entry = VIDEO_CATALOG.find((v) => v.src === src || src.endsWith(v.src.replace("./", "")));
  if (!entry) return;
  const list = getUnlockedVideoIds();
  if (!list.includes(entry.id)) {
    list.push(entry.id);
    try {
      localStorage.setItem(UNLOCKED_VIDEOS_KEY, JSON.stringify(list));
    } catch (_) {}
  }
  renderVideosMenu();
}

function renderVideosMenu() {
  const listEl = document.getElementById("videos-playlist");
  const countEl = document.getElementById("videos-count-label");
  if (!listEl) return;
  listEl.innerHTML = "";

  // 1. Videoclip (enlace original actual) siempre primero
  const vcLink = document.createElement("a");
  vcLink.className = "video-item-btn";
  vcLink.href = VIDEOCLIP_URL;
  vcLink.target = "_blank";
  vcLink.rel = "noopener noreferrer";
  vcLink.innerHTML = `<span>1. 🎬 Videoclip</span><span class="video-item-tag">YouTube ↗</span>`;
  vcLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
  });
  listEl.appendChild(vcLink);

  // 2. Cinemáticas desbloqueadas al verlas en el juego
  const unlockedIds = getUnlockedVideoIds();
  const unlockedEntries = VIDEO_CATALOG.filter((v) => unlockedIds.includes(v.id));
  unlockedEntries.forEach((entry, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "video-item-btn";
    const displayTitle = entry.id === "final_juancalimocho"
      ? `Final Real · ${(state.chars && state.chars.male && state.chars.male.name) || savedPlayerNames.male || "Juancalimocho"}`
      : entry.title;
    btn.innerHTML = `<span>${idx + 2}. ▶ ${displayTitle}</span><span class="video-item-tag">${entry.tag}</span>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      playCinematicVideo(entry.src, null);
    });
    listEl.appendChild(btn);
  });

  if (countEl) {
    const total = unlockedEntries.length + 1;
    countEl.textContent = `${total} disponible${total === 1 ? "" : "s"}`;
  }
}

function showTitleMenuOverFinalFrame() {
  clearIntroVideoWatchdog();
  try {
    introVideo.pause();
  } catch (_) {}
  introPhase = "menu";
  introVideo.classList.add("ended");
  introVideoHud.classList.add("hidden");
  btnUnmuteIntro.style.display = "none";
  musicJukebox.classList.remove("visible");
  const vm = document.getElementById("videos-menu");
  if (vm) vm.classList.remove("visible");
  if (namingScreen) namingScreen.classList.remove("visible");
  titleMenuWrap.classList.add("visible");
  introOverlay.classList.remove("hidden");
}

function playIntroVideo(forceUnmuted = false) {
  clearIntroVideoWatchdog();
  // Pausar la música de fondo durante el vídeo de introducción para que no se solapen
  if (customMusicLoaded && !customMusic.paused) {
    customMusic.pause();
    setMusicEnabled(false);
    btnMusic.classList.remove("active");
    syncJukeboxUI();
  }

  if (!INTRO_VIDEO_SRC) {
    showTitleMenuOverFinalFrame();
    return;
  }

  unlockVideoBySrc(INTRO_VIDEO_SRC);
  introPhase = "video";
  introOverlay.classList.remove("hidden");
  titleMenuWrap.classList.remove("visible");
  musicJukebox.classList.remove("visible");
  const vm = document.getElementById("videos-menu");
  if (vm) vm.classList.remove("visible");
  if (namingScreen) namingScreen.classList.remove("visible");
  introVideo.classList.remove("ended");
  introVideoHud.classList.remove("hidden");
  btnUnmuteIntro.style.display = "none";

  if (introVideo.getAttribute("src") !== INTRO_VIDEO_SRC) {
    introVideo.src = INTRO_VIDEO_SRC;
  }
  try { introVideo.currentTime = 0; } catch (_) {}

  // En el arranque automático, si el vídeo no empieza a avanzar en 2.5s (p. ej. panel embebido o autoplay bloqueado),
  // mostrar directamente el menú principal sobre el fotograma de portada para evitar pantalla negra.
  if (!forceUnmuted) {
    introVideoWatchdog = setTimeout(() => {
      introVideoWatchdog = null;
      if (introPhase === "video" && (introVideo.paused || introVideo.readyState < 2 || introVideo.currentTime < 0.05)) {
        showTitleMenuOverFinalFrame();
      }
    }, 2500);
  }

  introVideo.muted = false;
  const p = introVideo.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      if (forceUnmuted) {
        showTitleMenuOverFinalFrame();
        return;
      }
      // Si el navegador bloquea autoplay con sonido, reproducir silenciado y ofrecer botón de sonido
      introVideo.muted = true;
      btnUnmuteIntro.style.display = "inline-block";
      introVideo.play().catch(() => {
        showTitleMenuOverFinalFrame();
      });
    });
  }
}

function openNamingScreen() {
  introPhase = "naming";
  try { introVideo.pause(); } catch (_) {}
  titleMenuWrap.classList.remove("visible");
  musicJukebox.classList.remove("visible");
  if (inputNameMale) inputNameMale.value = savedPlayerNames.male || "Juancalimocho";
  if (inputNameFemale) inputNameFemale.value = savedPlayerNames.female || "Cris";
  if (namingScreen) namingScreen.classList.add("visible");
  introOverlay.classList.remove("hidden");
  setTimeout(() => {
    if (inputNameMale) {
      inputNameMale.focus();
      inputNameMale.select();
    }
  }, 60);
}

function confirmNamesAndStart() {
  SFX.click();
  const rawMale = inputNameMale ? inputNameMale.value.trim().slice(0, 20) : "";
  const rawFemale = inputNameFemale ? inputNameFemale.value.trim().slice(0, 20) : "";
  const maleName = rawMale || "Juancalimocho";
  const femaleName = rawFemale || "Cris";

  savedPlayerNames.male = maleName;
  savedPlayerNames.female = femaleName;
  state.chars.male.name = maleName;
  state.chars.female.name = femaleName;
  syncCharacterUI();

  introPhase = "game";
  if (namingScreen) namingScreen.classList.remove("visible");
  musicJukebox.classList.remove("visible");
  const vm = document.getElementById("videos-menu");
  if (vm) vm.classList.remove("visible");
  introOverlay.classList.add("hidden");

  // Arrancar "La isla del mono" suavemente si no estaba ya sonando desde el menú Música
  if (customMusicLoaded && customMusic.paused) {
    setMusicEnabled(true);
    btnMusic.classList.add("active");
    customMusic.volume = parseFloat(musicVol.value) || 0.5;
    customMusic.play().catch(() => {});
    syncJukeboxUI();
  }

  hasStartedGameOnce = true;
  state.chars.male.facing = -1;
  state.chars.female.facing = 1;
  setTimeout(() => {
    runSequence([
      {
        who: "male",
        text: `Soy ${maleName} y voy a ser un gran pirata`,
        duration: 3100
      },
      {
        who: "female",
        text: `Soy ${femaleName} y me vais a comer el PIIIIII`,
        duration: 3300,
        onStart: () => {
          setTimeout(() => SFX.censorBeep(), 760);
        }
      }
    ]);
  }, 360);
}

function enterGameFromMenu() {
  SFX.click();
  if (!hasStartedGameOnce && namingScreen) {
    openNamingScreen();
    return;
  }

  introPhase = "game";
  try { introVideo.pause(); } catch (_) {}
  musicJukebox.classList.remove("visible");
  if (namingScreen) namingScreen.classList.remove("visible");
  introOverlay.classList.add("hidden");

  // Arrancar "La isla del mono" suavemente si no estaba ya sonando desde el menú Música
  if (customMusicLoaded && customMusic.paused) {
    setMusicEnabled(true);
    btnMusic.classList.add("active");
    customMusic.volume = parseFloat(musicVol.value) || 0.5;
    customMusic.play().catch(() => {});
    syncJukeboxUI();
  }
}


function setIntroPhase(phase) {
  introPhase = phase;
}

function initIntroEvents() {
  if (namingForm) {
    namingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();
      confirmNamesAndStart();
    });
  }

  introVideo.addEventListener("ended", () => {
    if (introPhase === "video") showTitleMenuOverFinalFrame();
  });

  introVideo.addEventListener("error", () => {
    if (introPhase === "video") showTitleMenuOverFinalFrame();
  });

  btnSkipIntro.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    showTitleMenuOverFinalFrame();
  });

  btnUnmuteIntro.addEventListener("click", (e) => {
    e.stopPropagation();
    introVideo.muted = false;
    btnUnmuteIntro.style.display = "none";
    introVideo.play().catch(() => {});
  });

  btnReplayIntro.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    playIntroVideo(true);
  });

  btnMenuPlay.addEventListener("click", (e) => {
    e.stopPropagation();
    enterGameFromMenu();
  });

  btnMenuVideoclip.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    introPhase = "videos";
    const vm = document.getElementById("videos-menu");
    if (vm) vm.classList.add("visible");
    renderVideosMenu();
  });

  const btnVideosBack = document.getElementById("btn-videos-back");
  if (btnVideosBack) {
    btnVideosBack.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      introPhase = "menu";
      const vm = document.getElementById("videos-menu");
      if (vm) vm.classList.remove("visible");
    });
  }

  btnMenuMusic.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    introPhase = "music";
    musicJukebox.classList.add("visible");
    syncJukeboxUI();
  });

  btnJukeboxBack.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    introPhase = "menu";
    musicJukebox.classList.remove("visible");
  });

  btnJukeboxToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    if (!customMusicLoaded) return;
    if (customMusic.paused) {
      setMusicEnabled(true);
      btnMusic.classList.add("active");
      customMusic.volume = parseFloat(jukeboxVol.value) || 0.5;
      musicVol.value = jukeboxVol.value;
      customMusic.play().catch(() => {});
    } else {
      setMusicEnabled(false);
      btnMusic.classList.remove("active");
      customMusic.pause();
    }
    syncJukeboxUI();
  });

  jukeboxSeek.addEventListener("input", () => {
    if (customMusicLoaded && Number.isFinite(customMusic.duration) && customMusic.duration > 0) {
      customMusic.currentTime = (parseFloat(jukeboxSeek.value) / 100) * customMusic.duration;
      jukeboxTimeCur.textContent = fmtTimeSec(customMusic.currentTime);
    }
  });

  jukeboxVol.addEventListener("input", () => {
    const v = parseFloat(jukeboxVol.value) || 0.5;
    musicVol.value = jukeboxVol.value;
    customMusic.volume = v;
  });

  musicVol.addEventListener("input", () => {
    jukeboxVol.value = musicVol.value;
  });

  customMusic.addEventListener("timeupdate", syncJukeboxUI);
  customMusic.addEventListener("loadedmetadata", syncJukeboxUI);
  customMusic.addEventListener("play", syncJukeboxUI);
  customMusic.addEventListener("pause", syncJukeboxUI);

  if (btnHomeMenu) {
    btnHomeMenu.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      closeCinematicVideo(true);
      if (typeof closeSwordDuel === "function") closeSwordDuel();
      cancelSequence();
      closeSpyglassOverlay();
      closeDialogue();
      showTitleMenuOverFinalFrame();
    });
  }

  if (cinematicVideo) {
    cinematicVideo.addEventListener("ended", () => {
      if (cinematicActive) closeCinematicVideo();
    });
    cinematicVideo.addEventListener("error", () => {
      if (cinematicActive) closeCinematicVideo();
    });
  }

  if (btnSkipCinematic) {
    btnSkipCinematic.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      closeCinematicVideo();
    });
  }

  if (btnUnmuteCinematic) {
    btnUnmuteCinematic.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!cinematicVideo) return;
      cinematicVideo.muted = false;
      btnUnmuteCinematic.style.display = "none";
      cinematicVideo.play().catch(() => {});
    });
  }
}

let cinematicActive = false;
let cinematicOnComplete = null;
let cinematicResumeMusic = false;

function playCinematicVideo(videoSrc, onComplete = null) {
  if (!cinematicOverlay || !cinematicVideo || !videoSrc) {
    if (typeof onComplete === "function") onComplete();
    return;
  }

  unlockVideoBySrc(videoSrc);
  cancelSequence();
  closeDialogue();
  closeSpyglassOverlay();

  // Pausar temporalmente la música de fondo para escuchar la cinemática limpia
  cinematicResumeMusic = customMusicLoaded && !customMusic.paused && !customMusic.ended;
  if (cinematicResumeMusic) {
    customMusic.pause();
  }

  cinematicActive = true;
  cinematicOnComplete = onComplete;
  state.isBusy = true;

  if (btnUnmuteCinematic) btnUnmuteCinematic.style.display = "none";
  cinematicOverlay.classList.remove("hidden");

  if (cinematicVideo.getAttribute("src") !== videoSrc) {
    cinematicVideo.src = videoSrc;
  }
  try { cinematicVideo.currentTime = 0; } catch (_) {}
  cinematicVideo.muted = false;
  cinematicVideo.onerror = () => {
    closeCinematicVideo();
  };

  const p = cinematicVideo.play();
  if (p && typeof p.catch === "function") {
    p.catch(() => {
      // Fallback silenciado con botón de activar sonido si el navegador bloquea autoplay con audio
      cinematicVideo.muted = true;
      if (btnUnmuteCinematic) btnUnmuteCinematic.style.display = "inline-block";
      cinematicVideo.play().catch(() => {
        closeCinematicVideo();
      });
    });
  }
}

function closeCinematicVideo(silent = false) {
  if (!cinematicActive) return;
  cinematicActive = false;

  try {
    cinematicVideo.pause();
    cinematicVideo.currentTime = 0;
  } catch (_) {}

  if (cinematicOverlay) cinematicOverlay.classList.add("hidden");
  if (btnUnmuteCinematic) btnUnmuteCinematic.style.display = "none";
  state.isBusy = false;

  const shouldResume = cinematicResumeMusic && !silent;
  cinematicResumeMusic = false;
  if (shouldResume && customMusicLoaded) {
    setMusicEnabled(true);
    if (btnMusic) btnMusic.classList.add("active");
    customMusic.volume = parseFloat(musicVol.value) || 0.5;
    customMusic.play().catch(() => {});
    syncJukeboxUI();
  }

  const cb = cinematicOnComplete;
  cinematicOnComplete = null;
  if (!silent && typeof cb === "function") {
    cb();
  }
}
