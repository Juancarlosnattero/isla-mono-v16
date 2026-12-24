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
    idleW: 108, idleH: 230, idleAnchorX: 0.38,
    walkCellW: 117, walkCellH: 234, walkAnchorX: 0.453,
    fallenW: 178, fallenH: 178, fallenAnchorX: 0.44,
    shadowRx: 30, headH: 230
  },
  female: {
    idleW: 85, idleH: 205, idleAnchorX: 0.50,
    walkCellW: 99, walkCellH: 209, walkAnchorX: 0.455,
    kickW: 169, kickH: 205, kickAnchorX: 0.370,
    shadowRx: 27, headH: 205
  }
};

const SPECIAL_ICONS = {
  Llorar: `<svg class="verb-icon" viewBox="0 0 16 16" fill="none"><rect x="7" y="2" width="2" height="2" fill="#7de2ff"/><rect x="6" y="4" width="4" height="3" fill="#4cc8ff"/><rect x="5" y="7" width="6" height="4" fill="#26a9f5"/><rect x="6" y="11" width="4" height="2" fill="#26a9f5"/><rect x="7" y="13" width="2" height="1" fill="#177dc4"/><rect x="7" y="6" width="1" height="3" fill="#d4f6ff"/></svg>`,
  Patear: `<svg class="verb-icon" viewBox="0 0 16 16" fill="none"><rect x="2" y="6" width="5" height="3" fill="#444"/><rect x="6" y="5" width="5" height="4" fill="#222"/><rect x="9" y="3" width="3" height="6" fill="#181818"/><rect x="12" y="4" width="2" height="2" fill="#ff9f43"/><rect x="13" y="7" width="2" height="2" fill="#ffe066"/><rect x="11" y="10" width="2" height="2" fill="#ff6b6b"/></svg>`,
  Hablar: `<svg class="verb-icon" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="9" fill="#ffe066"/><rect x="3" y="3" width="10" height="7" fill="#10253b"/><rect x="4" y="11" width="3" height="2" fill="#ffe066"/><rect x="3" y="13" width="2" height="1" fill="#ffe066"/><rect x="5" y="5" width="6" height="1" fill="#7de2ff"/><rect x="5" y="7" width="4" height="1" fill="#7de2ff"/></svg>`,
  Insultar: `<svg class="verb-icon" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="9" fill="#ff5e5e"/><rect x="3" y="3" width="10" height="7" fill="#2b0d14"/><rect x="4" y="11" width="3" height="2" fill="#ff5e5e"/><rect x="3" y="13" width="2" height="1" fill="#ff5e5e"/><rect x="4" y="5" width="2" height="3" fill="#ffe066"/><rect x="7" y="4" width="2" height="5" fill="#ff9f43"/><rect x="10" y="5" width="2" height="2" fill="#ffe066"/><rect x="10" y="8" width="2" height="1" fill="#ffe066"/></svg>`
};


