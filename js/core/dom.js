/* =========================================================
   REFERENCIAS AL DOM Y CONTEXTOS DE CANVAS
   ========================================================= */

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");
const statusLine = document.getElementById("status-line");
const chapterTagEl = document.querySelector(".chapter-tag");
const verbsOwnerEl = document.getElementById("verbs-owner");
const verbBtns = document.querySelectorAll(".verb-btn");
const btnTalkVerb = document.getElementById("btn-talk-verb");
const talkVerbIcon = document.getElementById("talk-verb-icon");
const talkVerbLabel = document.getElementById("talk-verb-label");
const btnSpecialVerb = document.getElementById("btn-special-verb");
const specialVerbIcon = document.getElementById("special-verb-icon");
const specialVerbLabel = document.getElementById("special-verb-label");
const btnCharMale = document.getElementById("btn-char-male");
const btnCharFemale = document.getElementById("btn-char-female");
const panLeftBtn = document.getElementById("pan-left-btn");
const panRightBtn = document.getElementById("pan-right-btn");
const inventoryEl = document.getElementById("inventory");
const invCounterEl = document.getElementById("inv-counter");
const dialogueMenu = document.getElementById("dialogue-menu");
const speechMale = document.getElementById("speech-male");
const speechFemale = document.getElementById("speech-female");
const pourataOverlay = document.getElementById("pourata-overlay");
const pourataNameplate = document.getElementById("pourata-nameplate");
const sceneFade = document.getElementById("scene-fade");
const pourataCanvas = document.getElementById("pourata-canvas");
const pourataCtx = pourataCanvas.getContext("2d");
const pourataSpeech = document.getElementById("pourata-speech");
const pourataPlayerSpeech = document.getElementById("pourata-player-speech");
const spyglassOverlay = document.getElementById("spyglass-overlay");
const spyglassCanvas = document.getElementById("spyglass-canvas");
const spyglassCtx = spyglassCanvas.getContext("2d");
const spyglassBadge = document.getElementById("spyglass-badge");
const spyglassCaption = document.getElementById("spyglass-caption");
const toastBanner = document.getElementById("toast-banner");
const skipHint = document.getElementById("skip-hint");
const btnSfx = document.getElementById("btn-sfx");
const btnMusic = document.getElementById("btn-music");
const btnLoadMp3 = document.getElementById("btn-load-mp3");
const mp3Input = document.getElementById("mp3-input");
const customMusic = document.getElementById("custom-music");
const musicVol = document.getElementById("music-vol");
const cabinetEl = document.getElementById("game-cabinet");
const btnHints = document.getElementById("btn-hints");
const btnReset = document.getElementById("btn-reset");


const introOverlay = document.getElementById("intro-overlay");
const introFinalImg = document.getElementById("intro-final-img");
const introVideo = document.getElementById("intro-video");
const introVideoHud = document.getElementById("intro-video-hud");
const btnSkipIntro = document.getElementById("btn-skip-intro");
const btnUnmuteIntro = document.getElementById("btn-unmute-intro");
const titleMenuWrap = document.getElementById("title-menu-wrap");
const btnReplayIntro = document.getElementById("btn-replay-intro");
const btnMenuPlay = document.getElementById("btn-menu-play");
const btnMenuVideoclip = document.getElementById("btn-menu-videoclip");
const btnMenuMusic = document.getElementById("btn-menu-music");
const musicJukebox = document.getElementById("music-jukebox");
const jukeboxPlaylist = document.getElementById("jukebox-playlist");
const jukeboxNowName = document.getElementById("jukebox-now-name");
const jukeboxNowSub = document.getElementById("jukebox-now-sub");
const btnJukeboxToggle = document.getElementById("btn-jukebox-toggle");
const jukeboxSeek = document.getElementById("jukebox-seek");
const jukeboxTimeCur = document.getElementById("jukebox-time-cur");
const jukeboxTimeTot = document.getElementById("jukebox-time-tot");
const jukeboxVol = document.getElementById("jukebox-vol");
const btnJukeboxBack = document.getElementById("btn-jukebox-back");
const btnHomeMenu = document.getElementById("btn-home-menu");
const namingScreen = document.getElementById("naming-screen");
const namingPhoto = document.getElementById("naming-photo");
const namingForm = document.getElementById("naming-form");
const inputNameMale = document.getElementById("input-name-male");
const inputNameFemale = document.getElementById("input-name-female");


const btnExportMp3 = document.getElementById("btn-export-mp3");
