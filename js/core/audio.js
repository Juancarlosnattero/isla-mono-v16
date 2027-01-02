/* =========================================================
   SINTETIZADOR RETRO WEB AUDIO Y REPRODUCTOR DE MÚSICA
   ========================================================= */

let audioCtx = null;
let sfxEnabled = true;
let musicEnabled = false;
let musicInterval = null;
let musicStep = 0;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration, type = "square", volume = 0.055, slideTo = null) {
  if (!sfxEnabled) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
  }
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.01);
}

const SFX = {
  click() { playTone(540, 0.045, "square", 0.04, 760); },
  switchChar(toFemale) {
    const base = toFemale ? 440 : 330;
    playTone(base, 0.06, "triangle", 0.055, base * 1.25);
    setTimeout(() => playTone(base * 1.5, 0.09, "triangle", 0.055), 55);
  },
  step() { playTone(112 + Math.random() * 24, 0.03, "triangle", 0.028, 66); },
  speakMale() { playTone(215 + Math.random() * 40, 0.065, "triangle", 0.055, 195); },
  speakFemale() { playTone(420 + Math.random() * 55, 0.07, "square", 0.036, 510); },
  speakPourata() { playTone(150 + Math.random() * 30, 0.09, "sawtooth", 0.045, 125); },
  speakGarrapata() { playTone(175 + Math.random() * 25, 0.085, "sawtooth", 0.042, 145); },
  speakPaco() { playTone(205 + Math.random() * 32, 0.08, "triangle", 0.052, 232); },
  speakGuard() { playTone(112 + Math.random() * 18, 0.11, "sawtooth", 0.055, 92); },
  censorBeep() {
    // Pitido clásico de censura de televisión (1000 Hz sostenido)
    if (!sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(1000, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
    gain.gain.setValueAtTime(0.11, now + 0.52);
    gain.gain.linearRampToValueAtTime(0.0001, now + 0.58);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.60);
  },
  mopSwish() {
    playTone(220, 0.08, "triangle", 0.035, 360);
    setTimeout(() => playTone(310, 0.09, "triangle", 0.03, 180), 90);
  },
  skullUnlock() {
    playTone(260, 0.08, "square", 0.055, 390);
    setTimeout(() => playTone(180, 0.16, "sawtooth", 0.06, 95), 95);
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.16, "triangle", 0.065), 240 + i * 95);
    });
  },
  burnOuch() {
    playTone(1350, 0.14, "sawtooth", 0.055, 420);
    setTimeout(() => playTone(520, 0.09, "square", 0.065, 860), 75);
    setTimeout(() => playTone(820, 0.16, "triangle", 0.06, 260), 165);
  },
  portholeOpen() {
    playTone(280, 0.10, "sine", 0.045, 440);
    setTimeout(() => playTone(440, 0.18, "triangle", 0.042, 620), 95);
  },
  metalRiff() {
    [146.8, 174.6, 196.0, 220.0, 146.8].forEach((f, i) => {
      setTimeout(() => {
        playTone(f, 0.12, "sawtooth", 0.065, f * 0.99);
        playTone(f * 1.5, 0.12, "square", 0.035, f * 1.49);
      }, i * 115);
    });
  },
  snore() {
    playTone(92, 0.22, "sawtooth", 0.032, 74);
    setTimeout(() => playTone(108, 0.16, "triangle", 0.025, 86), 240);
  },
  sneeze() {
    playTone(320, 0.09, "triangle", 0.045, 580);
    setTimeout(() => playTone(560, 0.08, "triangle", 0.05, 760), 140);
    setTimeout(() => {
      playTone(185, 0.24, "sawtooth", 0.09, 68);
      playTone(940, 0.14, "square", 0.045, 190);
    }, 280);
  },
  speakCerveza() { playTone(185 + Math.random() * 28, 0.08, "triangle", 0.05, 160); },
  speakLechuga() { playTone(260 + Math.random() * 35, 0.075, "triangle", 0.048, 290); },
  coinClink() {
    playTone(1318, 0.07, "sine", 0.05, 1568);
    setTimeout(() => playTone(1760, 0.14, "sine", 0.055, 2093), 65);
  },
  unlockChest() {
    playTone(320, 0.07, "square", 0.045, 480);
    setTimeout(() => playTone(210, 0.14, "sawtooth", 0.05, 115), 80);
    setTimeout(() => {
      playTone(660, 0.1, "triangle", 0.055, 990);
    }, 190);
  },
  parrotSquawk() {
    playTone(980, 0.09, "sawtooth", 0.045, 1420);
    setTimeout(() => playTone(1320, 0.12, "sawtooth", 0.04, 720), 95);
  },
  stairsStep() {
    [150, 128, 112].forEach((f, i) => setTimeout(() => playTone(f, 0.065, "triangle", 0.05, 70), i * 85));
  },
  spyglassOpen() {
    playTone(280, 0.08, "triangle", 0.045, 520);
    setTimeout(() => playTone(520, 0.11, "sine", 0.04, 740), 75);
  },
  spyglassClose() {
    playTone(620, 0.09, "triangle", 0.045, 290);
  },
  pickup() {
    [440, 554, 659, 880].forEach((n, i) => setTimeout(() => playTone(n, 0.12, "square", 0.05), i * 75));
  },
  treasureFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 90, 180, 270, 390, 480];
    notes.forEach((n, i) => setTimeout(() => playTone(n, 0.16, "square", 0.055), times[i]));
  },
  openBarrel() {
    playTone(170, 0.12, "sawtooth", 0.055, 95);
    setTimeout(() => playTone(320, 0.09, "triangle", 0.05, 520), 95);
  },
  glassBreak() {
    // Crujido de cerámica/cristal al romperse la jarra con el grog
    playTone(1850, 0.06, "sawtooth", 0.065, 520);
    setTimeout(() => playTone(2480, 0.07, "square", 0.048, 860), 30);
    setTimeout(() => playTone(1320, 0.08, "triangle", 0.055, 340), 70);
    setTimeout(() => playTone(2150, 0.06, "sine", 0.042, 680), 115);
    setTimeout(() => playTone(980, 0.10, "sawtooth", 0.040, 260), 165);
    setTimeout(() => playTone(1640, 0.05, "square", 0.028, 720), 215);
  },
  luteChords() {
    // Un par de acordes de laúd medieval (el segundo algo desafinado, acorde al chiste)
    const strum = (notes, startMs, stepMs = 34, dur = 0.42, vol = 0.048) => {
      notes.forEach((f, i) => {
        setTimeout(() => playTone(f, dur, "triangle", vol, f * 0.992), startMs + i * stepMs);
      });
    };
    strum([220.0, 261.63, 329.63, 440.0], 0, 32, 0.44, 0.05);       // Am
    strum([293.66, 349.23, 440.0, 554.37], 520, 38, 0.48, 0.048);   // Dm con nota desafinada cómica
  },
  cry() {
    playTone(460, 0.24, "sawtooth", 0.042, 220);
    setTimeout(() => playTone(380, 0.24, "sawtooth", 0.042, 180), 270);
    setTimeout(() => playTone(320, 0.30, "sawtooth", 0.038, 140), 540);
    [0, 220, 460, 720].forEach((ms) => {
      setTimeout(() => playTone(780 + Math.random() * 240, 0.05, "sine", 0.032, 1180), ms + 120);
    });
  },
  kick(hit = true) {
    playTone(420, 0.08, "triangle", 0.05, 140);
    if (hit) {
      setTimeout(() => {
        playTone(155, 0.14, "sawtooth", 0.08, 48);
        playTone(300, 0.08, "square", 0.05, 90);
      }, 70);
    }
  },
  groinSqueak() {
    // Grito agudo cómico + golpe seco al caer al suelo
    playTone(540, 0.22, "sawtooth", 0.055, 980);
    setTimeout(() => playTone(120, 0.16, "triangle", 0.075, 45), 240);
  },
  chicken() {
    playTone(620, 0.09, "sawtooth", 0.048, 980);
    setTimeout(() => playTone(940, 0.14, "sawtooth", 0.048, 480), 95);
  },
  grogMelt() {
    // Siseo ácido + burbujeo corrosivo del grog derritiéndolo todo
    [0, 85, 170, 270, 380, 500].forEach((ms, i) => {
      setTimeout(() => {
        playTone(980 - i * 95 + Math.random() * 180, 0.11, "sawtooth", 0.045, 220 + Math.random() * 140);
        playTone(210 + i * 28, 0.08, "triangle", 0.036, 95);
      }, ms);
    });
  },
  grogFill() {
    // Tintineo metálico del garfio + llenado burbujeante
    playTone(1120, 0.09, "triangle", 0.055, 760);
    [90, 180, 270, 360].forEach((ms, i) => {
      setTimeout(() => playTone(260 + i * 95, 0.09, "sine", 0.05, 420 + i * 115), ms);
    });
  },
  grogDrink() {
    // ¡Glup, glup, glup... Aaaah!
    [0, 180, 360].forEach((ms) => {
      setTimeout(() => playTone(220, 0.12, "sine", 0.06, 480), ms);
    });
    setTimeout(() => playTone(560, 0.24, "triangle", 0.05, 310), 560);
    setTimeout(() => this.treasureFanfare(), 820);
  },
  nope() { playTone(190, 0.11, "square", 0.038, 130); },
  swordClash() {
    if (!sfxEnabled) return;
    playTone(1180, 0.055, "sawtooth", 0.085, 620);
    setTimeout(() => playTone(1640, 0.075, "triangle", 0.07, 940), 28);
    setTimeout(() => playTone(920, 0.08, "square", 0.045, 420), 65);
  },
  duelWin() {
    if (!sfxEnabled) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.14, "triangle", 0.08), i * 85);
    });
  },
  glassBreak() {
    if (!sfxEnabled) return;
    try {
      ensureAudio();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      // Estallido inicial de ruido agudo (impacto del cristal)
      const bufSize = Math.floor(audioCtx.sampleRate * 0.28);
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.24));
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(1900, now);
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      noise.connect(hp);
      hp.connect(g);
      g.connect(audioCtx.destination);
      noise.start(now);
      // Cascada de cristales cayendo y tintineando
      const shards = [2450, 3120, 4050, 2890, 5120, 3680, 4620, 2180, 5780, 3340];
      shards.forEach((freq, i) => {
        const delay = 0.025 + i * 0.032 + Math.random() * 0.02;
        const osc = audioCtx.createOscillator();
        const sg = audioCtx.createGain();
        osc.type = i % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 280, now + delay);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.72, now + delay + 0.14);
        sg.gain.setValueAtTime(0.055, now + delay);
        sg.gain.exponentialRampToValueAtTime(0.0008, now + delay + 0.16);
        osc.connect(sg);
        sg.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + 0.17);
      });
    } catch (_) {}
  }
};

const MELODY = [
  523.25, 0, 659.25, 783.99, 659.25, 0, 587.33, 523.25,
  440.00, 0, 523.25, 659.25, 587.33, 0, 392.00, 0,
  523.25, 0, 659.25, 783.99, 880.00, 0, 783.99, 659.25,
  587.33, 659.25, 523.25, 440.00, 392.00, 0, 523.25, 0
];
const BASS = [
  130.81, 0, 196.00, 0, 130.81, 0, 196.00, 0,
  110.00, 0, 164.81, 0, 146.83, 0, 196.00, 0,
  130.81, 0, 196.00, 0, 174.61, 0, 130.81, 0,
  146.83, 0, 196.00, 0, 130.81, 0, 130.81, 0
];

let customMusicUrl = null;
let customMusicLoaded = false;
let loadedAudioFile = null;

function stopChiptune() {
  clearInterval(musicInterval);
  musicInterval = null;
}

function loadCustomAudioFile(file) {
  if (!file) return;
  loadedAudioFile = file;
  if (customMusicUrl) URL.revokeObjectURL(customMusicUrl);
  customMusicUrl = URL.createObjectURL(file);
  customMusic.src = customMusicUrl;
  customMusic.volume = parseFloat(musicVol.value) || 0.5;
  customMusicLoaded = true;
  stopChiptune();
  musicEnabled = true;
  btnMusic.classList.add("active");
  btnLoadMp3.classList.add("active");
  btnLoadMp3.title = `Canción cargada: ${file.name} (clic para cambiar)`;
  const exportBtn = document.getElementById("btn-export-mp3");
  if (exportBtn) exportBtn.style.display = "inline-flex";
  customMusic.play().catch(() => {});
  const shortName = file.name.length > 28 ? file.name.slice(0, 26) + "…" : file.name;
  showToast(`🎵 Sonando: ${shortName} (pulsa 💾 para guardarlo por defecto)`);
}

function exportHtmlWithEmbeddedMp3() {
  if (!loadedAudioFile) return;
  showToast("⏳ Incrustando MP3 en el HTML definitivo...");
  const reader = new FileReader();
  reader.onload = () => {
    const dataUri = reader.result;
    const clone = document.documentElement.cloneNode(true);
    // Limpiar estado dinámico de la sesión antes de serializar
    const cInv = clone.querySelector("#inventory");
    if (cInv) cInv.innerHTML = "";
    ["#speech-male", "#speech-female", "#dialogue-menu", "#skip-hint"].forEach((sel) => {
      const el = clone.querySelector(sel);
      if (el) { el.style.display = "none"; el.textContent = ""; }
    });
    const cToast = clone.querySelector("#toast-banner");
    if (cToast) { cToast.classList.remove("visible"); cToast.textContent = ""; }
    const cAudio = clone.querySelector("#custom-music");
    if (cAudio) cAudio.removeAttribute("src");
    const cExp = clone.querySelector("#btn-export-mp3");
    if (cExp) cExp.style.display = "none";
    const cLoad = clone.querySelector("#btn-load-mp3");
    if (cLoad) cLoad.style.display = "none";

    let outHtml = "<!DOCTYPE html>\n" + clone.outerHTML;
    outHtml = outHtml.replace(
      /const DEFAULT_MUSIC_URI = "[^"]*";/,
      () => `const DEFAULT_MUSIC_URI = ${JSON.stringify(dataUri)};`
    );

    const blob = new Blob([outHtml], { type: "text/html;charset=utf-8" });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = dlUrl;
    a.download = "el_secreto_de_la_cubierta_con_musica.html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(dlUrl), 3000);
    showToast("★ ¡Descargado! Abre ese archivo y tu MP3 sonará por defecto ★");
  };
  reader.readAsDataURL(loadedAudioFile);
}

function toggleMusic() {
  musicEnabled = !musicEnabled;
  btnMusic.classList.toggle("active", musicEnabled);

  if (customMusicLoaded) {
    stopChiptune();
    if (musicEnabled) {
      customMusic.volume = parseFloat(musicVol.value) || 0.5;
      customMusic.play().catch(() => {});
    } else {
      customMusic.pause();
    }
    return;
  }

  if (musicEnabled) {
    const ctx = ensureAudio();
    if (!ctx) return;
    musicStep = 0;
    stopChiptune();
    musicInterval = setInterval(() => {
      if (!musicEnabled || !audioCtx) return;
      const vol = parseFloat(musicVol.value) || 0.5;
      const m = MELODY[musicStep % MELODY.length];
      const b = BASS[musicStep % BASS.length];
      const now = audioCtx.currentTime;
      if (m > 0) {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(m, now);
        g.gain.setValueAtTime(0.06 * vol, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      }
      if (b > 0) {
        const osc2 = audioCtx.createOscillator();
        const g2 = audioCtx.createGain();
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(b, now);
        g2.gain.setValueAtTime(0.075 * vol, now);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
        osc2.connect(g2);
        g2.connect(audioCtx.destination);
        osc2.start(now);
        osc2.stop(now + 0.19);
      }
      musicStep++;
    }, 190);
  } else {
    stopChiptune();
  }
}


let currentTrackId = MUSIC_TRACKS[0].id;
let playlistMode = false;

function getAvailableMusicTracks() {
  return MUSIC_TRACKS.filter((t) => {
    if (!t.unlockable) return true;
    if (typeof state === "undefined") return false;
    if (t.unlockGroup === "temazos") return Boolean(state.temazosUnlocked);
    return Boolean(state.gigatronTrackUnlocked);
  });
}

function isPlaylistActive() {
  return playlistMode;
}

function getCurrentTrack() {
  return MUSIC_TRACKS.find((t) => t.id === currentTrackId) || MUSIC_TRACKS[0];
}

function selectMusicTrack(trackId, { autoplay = true, restart = false, keepPlaylist = false } = {}) {
  if (!keepPlaylist) {
    playlistMode = false;
    if (customMusic) customMusic.loop = true;
  }
  const track = MUSIC_TRACKS.find((t) => t.id === trackId) || MUSIC_TRACKS[0];
  const isSameTrack = customMusic.dataset.trackId === track.id && customMusicLoaded;

  currentTrackId = track.id;
  if (!isSameTrack) {
    customMusic.src = track.src;
    customMusic.dataset.trackId = track.id;
    customMusic.currentTime = 0;
    customMusicLoaded = true;
  } else if (restart) {
    customMusic.currentTime = 0;
  }

  if (btnMusic) {
    btnMusic.title = playlistMode
      ? `Playlist activa · Sonando «${track.title}»`
      : `Activar o pausar «${track.title}»`;
  }

  if (autoplay) {
    stopChiptune();
    musicEnabled = true;
    if (btnMusic) btnMusic.classList.add("active");
    customMusic.volume = parseFloat(musicVol.value) || 0.5;
    customMusic.play().catch(() => {});
  }
  return track;
}

function startPlaylistMode() {
  const tracks = getAvailableMusicTracks();
  if (!tracks.length) return null;
  playlistMode = true;
  if (customMusic) customMusic.loop = false;
  const first = tracks[0];
  selectMusicTrack(first.id, { autoplay: true, restart: true, keepPlaylist: true });
  return first;
}

if (typeof customMusic !== "undefined" && customMusic && !customMusic.dataset.playlistBound) {
  customMusic.dataset.playlistBound = "1";
  customMusic.addEventListener("ended", () => {
    if (!playlistMode || !musicEnabled) return;
    const tracks = getAvailableMusicTracks();
    if (!tracks.length) return;
    const curIdx = tracks.findIndex((t) => t.id === currentTrackId);
    const nextTrack = tracks[(curIdx + 1) % tracks.length];
    selectMusicTrack(nextTrack.id, { autoplay: true, restart: true, keepPlaylist: true });
    if (typeof syncJukeboxUI === "function") syncJukeboxUI();
    if (typeof showToast === "function") {
      showToast(`📻 Playlist: «${nextTrack.title}» ♪`);
    }
  });
}

function toggleSfx() {
  sfxEnabled = !sfxEnabled;
  return sfxEnabled;
}

function setMusicEnabled(val) {
  musicEnabled = Boolean(val);
}

function setCustomMusicLoaded(val) {
  customMusicLoaded = Boolean(val);
}
