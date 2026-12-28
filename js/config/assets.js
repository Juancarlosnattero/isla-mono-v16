/* =========================================================
   RECURSOS MULTIMEDIA, RUTAS DE IMÁGENES Y METADATOS DE SPRITES
   ========================================================= */

const INTRO_VIDEO_SRC = "./assets/media/intro.mp4";
const INTRO_FINAL_FRAME_SRC = "./assets/media/intro_last_frame.jpg";
const SWORD_VIDEO_SRC = "./assets/media/espada_madera.mp4";
const MUSIC_TRACKS = [
  {
    id: "isla_del_mono",
    title: "La isla del mono",
    subtitle: "Tema principal · Canción completa",
    src: "./assets/media/la_isla_del_mono.mp3",
  },
  {
    id: "pepino_de_mar",
    title: "El Pepino de Mar",
    subtitle: "Canción pirata · Pista extra",
    src: "./assets/media/el_pepino_de_mar.mp3",
  },
  {
    id: "monkey_island",
    title: "Monkey Island",
    subtitle: "Clásico del Caribe · Banda sonora",
    src: "./assets/media/monkey_island.mp3",
  },
  {
    id: "gigatron",
    title: "Gigatron",
    subtitle: "Heavy metal pirata · Cinta de Paco 🤘",
    src: "./assets/media/gigatron.mp3",
    unlockable: true,
    unlockGroup: "gigatron",
  },
  {
    id: "temazo_1",
    title: "Canción del Pirata",
    subtitle: "Temazos piratas · Pista 1",
    src: "./assets/media/temazo_1.m4a",
    driveUrl: "https://drive.google.com/file/d/1BiSE2RUTw9UyIPkdbFGNZm_UXueawA5g/view?usp=sharing",
    unlockable: true,
    unlockGroup: "temazos",
  },
  {
    id: "temazo_2",
    title: "Alestorm — P.A.R.T.Y.",
    subtitle: "Temazos piratas · Pista 2",
    src: "./assets/media/temazo_2.m4a",
    driveUrl: "https://drive.google.com/file/d/17rd3e0dWcY2OQiDrnqfIXBQzo-RGvGNe/view?usp=sharing",
    unlockable: true,
    unlockGroup: "temazos",
  },
  {
    id: "temazo_3",
    title: "Nanowar Of Steel — Sober",
    subtitle: "Temazos piratas · Pista 3",
    src: "./assets/media/temazo_3.m4a",
    driveUrl: "https://drive.google.com/file/d/11EFcG6p8f9AuVdG_-2EFdwqKMC3JIATa/view?usp=sharing",
    unlockable: true,
    unlockGroup: "temazos",
  },
  {
    id: "temazo_4",
    title: "Una de Piratas",
    subtitle: "Temazos piratas · Pista 4",
    src: "./assets/media/temazo_4.mp3",
    driveUrl: "https://drive.google.com/file/d/13NKOJ_iUuq4XeeI2MTkqsIjSWwbYHL4M/view?usp=sharing",
    unlockable: true,
    unlockGroup: "temazos",
  },
];
const DEFAULT_MUSIC_URI = MUSIC_TRACKS[0].src;

const ASSETS = {
  deck: "./assets/images/scenes/deck.jpg",
  maleIdle: "./assets/images/sprites/male_idle.png",
  maleWalk: "./assets/images/sprites/male_walk.png",
  maleFallen: "./assets/images/sprites/male_fallen.png",
  femaleIdle: "./assets/images/sprites/female_idle.png",
  femaleWalk: "./assets/images/sprites/female_walk.png",
  femaleKick: "./assets/images/sprites/female_kick.png",
};

const EXTRA_ASSETS = {
  pourata: "./assets/images/sprites/pourata.png",
  pourataCloseup: "./assets/images/closeups/pourata_closeup.jpg",
  garrapataScrub: "./assets/images/sprites/garrapata_scrub.png",
  garrapataIdle: "./assets/images/sprites/garrapata_idle.png",
  garrapataCloseup: "./assets/images/closeups/garrapata_closeup.jpg",
  garrapataStandingCloseup: "./assets/images/closeups/garrapata_standing_closeup.jpg",
  hammockPirate: "./assets/images/sprites/hammock_pirate.png",
  femaleCloseup: "./assets/images/closeups/female_closeup.jpg",
  maleCloseup: "./assets/images/closeups/male_closeup.jpg",
  parrotSheet: "./assets/images/sprites/parrot_sheet.png",
  cabin: "./assets/images/scenes/cabin.jpg",
  spyFemaleBg: "./assets/images/closeups/spy_female_bg.jpg",
  spyFemaleHand: "./assets/images/sprites/spy_female_hand.png",
  spyMale: "./assets/images/closeups/spy_male.jpg",
  hammockAwake: "./assets/images/sprites/hammock_awake.png",
  popa: "./assets/images/scenes/popa.jpg",
  bodega: "./assets/images/scenes/bodega.jpg",
  bodegaCerveza: "./assets/images/sprites/bodega_cerveza.png",
  bodegaLechuga: "./assets/images/sprites/bodega_lechuga.png",
  cervezaCloseup: "./assets/images/closeups/cerveza_closeup.jpg",
  lechugaCloseup: "./assets/images/closeups/lechuga_closeup.jpg",
  marionetaChica: "./assets/images/sprites/marioneta_chica.png",
  marionetaChico: "./assets/images/sprites/marioneta_chico.png",
  pacoCloseup: "./assets/images/closeups/paco_closeup.jpg",
  portholeIsland: "./assets/images/scenes/porthole_island.jpg",
  calavera: "./assets/images/scenes/calavera.jpg",
  guardMopIdle: "./assets/images/sprites/guard_mop_idle.png",
  guardMopClean: "./assets/images/sprites/guard_mop_clean.png",
  namingPhoto: "./assets/images/ui/naming_photo.jpg",
  duelMalePourata: "./assets/images/duels/duel_male_pourata.jpg",
  duelFemalePourata: "./assets/images/duels/duel_female_pourata.jpg",
  duelMaleGarrapata: "./assets/images/duels/duel_male_garrapata.jpg",
  duelFemaleGarrapata: "./assets/images/duels/duel_female_garrapata.jpg",
  cuadroCinturon: "./assets/images/closeups/cuadro_cinturon.jpg",
};

const images = {};
Object.keys(ASSETS).forEach((k) => {
  const im = new Image();
  im.src = ASSETS[k];
  images[k] = im;
});
Object.keys(EXTRA_ASSETS).forEach((k) => {
  const im = new Image();
  im.src = EXTRA_ASSETS[k];
  images[k] = im;
});

const SPRITE_META = {
  male: {
    idleW: 100, idleH: 230, idleAnchorX: 0.40,
    walkCellW: 118, walkCellH: 234, walkAnchorX: 0.44,
    fallenW: 178, fallenH: 178, fallenAnchorX: 0.44,
    shadowRx: 30, headH: 230
  },
  female: {
    idleW: 72, idleH: 208, idleAnchorX: 0.50,
    walkCellW: 98, walkCellH: 210, walkAnchorX: 0.50,
    kickW: 169, kickH: 205, kickAnchorX: 0.370,
    shadowRx: 27, headH: 208
  }
};

const SPECIAL_ICONS = {
  Llorar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M16 4C16 4 7 14 7 20.5a9 9 0 0 0 18 0C25 14 16 4 16 4z" fill="#2cb5ff" stroke="#0b3a63" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 7.5c-2.5 3.6-6 9.1-6 13a6 6 0 0 0 6 6c-2-1.2-3.2-3.3-3.2-6 0-3.3 1.7-7.8 3.2-13z" fill="#9ee8ff"/><circle cx="13.5" cy="18.5" r="2" fill="#e6fbff"/></svg>`,
  Patear: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M3 16l9-4 3 4 5-1.5c1.8-.5 3.4.5 3.8 2.2.3 1.5-.4 3-1.8 3.6l-11 4.2-4-1.5L3 16z" fill="#2d333b" stroke="#0d1014" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 13l4-2 2.2 3.2-4 2z" fill="#596370"/><path d="M23 5l1.5 4.2 4.5-1.2-2.6 3.8 3.6 2.8-4.6.4-.8 4.5-2.6-3.8-3.8 1.2 2.4-3.7-2.6-3.2 4.2.5L23 5z" fill="#ff9f2e" stroke="#8c1d0d" stroke-width="1.2" stroke-linejoin="round"/><circle cx="23.5" cy="12" r="2" fill="#fff394"/></svg>`,
  Hablar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M5 6h22a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14l-6 5v-5H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" fill="#163252" stroke="#ffd859" stroke-width="2" stroke-linejoin="round"/><path d="M8 11.5h16M8 16h11" stroke="#80e8ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="23.5" cy="16" r="1.4" fill="#ffe680"/></svg>`,
  Insultar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M4 7l5 1.5L13 4l4 3.5L23 5l1 4.5L29 11l-2.5 5 2 5-5.5 1-3 5-4-4-6 3 1-5.5-6.5-2L7 13 4 7z" fill="#b81d24" stroke="#ffe066" stroke-width="1.6" stroke-linejoin="round"/><path d="M12.5 10l-1.5 6h3l-1 5.5 5-7h-3l1.5-4.5h-4z" fill="#ffe866"/><circle cx="21" cy="14" r="1.5" fill="#fff"/></svg>`
};


