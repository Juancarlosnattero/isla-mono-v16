/* =========================================================
   REFERENCIAS AL DOM Y CONTEXTOS DE CANVAS
   ========================================================= */

export const canvas = document.getElementById("game-canvas");
export const ctx = canvas.getContext("2d");
export const statusLine = document.getElementById("status-line");
export const chapterTagEl = document.querySelector(".chapter-tag");
export const verbsOwnerEl = document.getElementById("verbs-owner");
export const verbBtns = document.querySelectorAll(".verb-btn");
export const btnTalkVerb = document.getElementById("btn-talk-verb");
export const talkVerbIcon = document.getElementById("talk-verb-icon");
export const talkVerbLabel = document.getElementById("talk-verb-label");
export const btnSpecialVerb = document.getElementById("btn-special-verb");
export const specialVerbIcon = document.getElementById("special-verb-icon");
export const specialVerbLabel = document.getElementById("special-verb-label");
export const btnCharMale = document.getElementById("btn-char-male");
export const btnCharFemale = document.getElementById("btn-char-female");
export const panLeftBtn = document.getElementById("pan-left-btn");
export const panRightBtn = document.getElementById("pan-right-btn");
export const inventoryEl = document.getElementById("inventory");
export const invCounterEl = document.getElementById("inv-counter");
export const dialogueMenu = document.getElementById("dialogue-menu");
export const speechMale = document.getElementById("speech-male");
export const speechFemale = document.getElementById("speech-female");
export const pourataOverlay = document.getElementById("pourata-overlay");
export const pourataNameplate = document.getElementById("pourata-nameplate");
export const sceneFade = document.getElementById("scene-fade");
export const pourataCanvas = document.getElementById("pourata-canvas");
export const pourataCtx = pourataCanvas.getContext("2d");
export const pourataSpeech = document.getElementById("pourata-speech");
export const pourataPlayerSpeech = document.getElementById("pourata-player-speech");
export const spyglassOverlay = document.getElementById("spyglass-overlay");
export const spyglassCanvas = document.getElementById("spyglass-canvas");
export const spyglassCtx = spyglassCanvas.getContext("2d");
export const spyglassBadge = document.getElementById("spyglass-badge");
export const spyglassCaption = document.getElementById("spyglass-caption");
export const toastBanner = document.getElementById("toast-banner");
export const skipHint = document.getElementById("skip-hint");
export const btnSfx = document.getElementById("btn-sfx");
export const btnMusic = document.getElementById("btn-music");
export const btnLoadMp3 = document.getElementById("btn-load-mp3");
export const mp3Input = document.getElementById("mp3-input");
export const customMusic = document.getElementById("custom-music");
export const musicVol = document.getElementById("music-vol");
export const cabinetEl = document.getElementById("game-cabinet");
export const btnHints = document.getElementById("btn-hints");
export const btnReset = document.getElementById("btn-reset");


export const introOverlay = document.getElementById("intro-overlay");
export const introFinalImg = document.getElementById("intro-final-img");
export const introVideo = document.getElementById("intro-video");
export const introVideoHud = document.getElementById("intro-video-hud");
export const btnSkipIntro = document.getElementById("btn-skip-intro");
export const btnUnmuteIntro = document.getElementById("btn-unmute-intro");
export const titleMenuWrap = document.getElementById("title-menu-wrap");
export const btnReplayIntro = document.getElementById("btn-replay-intro");
export const btnMenuPlay = document.getElementById("btn-menu-play");
export const btnMenuVideoclip = document.getElementById("btn-menu-videoclip");
export const btnMenuMusic = document.getElementById("btn-menu-music");
export const musicJukebox = document.getElementById("music-jukebox");
export const jukeboxPlaylist = document.getElementById("jukebox-playlist");
export const jukeboxNowName = document.getElementById("jukebox-now-name");
export const jukeboxNowSub = document.getElementById("jukebox-now-sub");
export const btnJukeboxToggle = document.getElementById("btn-jukebox-toggle");
export const jukeboxSeek = document.getElementById("jukebox-seek");
export const jukeboxTimeCur = document.getElementById("jukebox-time-cur");
export const jukeboxTimeTot = document.getElementById("jukebox-time-tot");
export const jukeboxVol = document.getElementById("jukebox-vol");
export const btnJukeboxBack = document.getElementById("btn-jukebox-back");
export const btnHomeMenu = document.getElementById("btn-home-menu");
export const namingScreen = document.getElementById("naming-screen");
export const namingPhoto = document.getElementById("naming-photo");
export const namingForm = document.getElementById("naming-form");
export const inputNameMale = document.getElementById("input-name-male");
export const inputNameFemale = document.getElementById("input-name-female");


export const btnExportMp3 = document.getElementById("btn-export-mp3");
