/* =========================================================
   RECURSOS MULTIMEDIA, RUTAS DE IMÁGENES Y METADATOS DE SPRITES
   ========================================================= */

const INTRO_VIDEO_SRC = "./assets/media/intro.mp4";
const INTRO_FINAL_FRAME_SRC = "./assets/media/intro_last_frame.jpg";
const SWORD_VIDEO_SRC = "./assets/media/espada_madera.mp4";
const SWORD_MASTER_VIDEO_SRC = "./assets/media/sword_master_intro.mp4";
const PIRATUX_VIDEO_SRC = "./assets/media/piratux_join.mp4";
const LECHUCK_FORGIVE_VIDEO_SRC = "./assets/media/lechuck_confession.mp4?v=16.78";
const LECHUCK_FINISH_VIDEO_SRC = "./assets/media/lechuck_defeat.mp4";
const LECHUCK_ENTRADA_VIDEO_SRC = "./assets/media/lechuck_entrada.mp4";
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
  femaleRobinCloseup: "./assets/images/closeups/female_robin_closeup.jpg?v=16.70",
  maleCloseup: "./assets/images/closeups/male_closeup.jpg",
  maleBatmanCloseup: "./assets/images/closeups/male_batman_closeup.jpg?v=16.71",
  parrotSheet: "./assets/images/sprites/parrot_sheet.png?v=16.84",
  cabin: "./assets/images/scenes/cabin.jpg?v=16.69",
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
  marionetaChica: "./assets/images/sprites/marioneta_chica.png?v=16.84",
  marionetaChico: "./assets/images/sprites/marioneta_chico.png?v=16.84",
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
  duelMalePaco: "./assets/images/duels/duel_male_paco.jpg",
  duelFemalePaco: "./assets/images/duels/duel_female_paco.jpg",
  duelMalePirarti: "./assets/images/duels/duel_male_pirarti.jpg",
  duelFemalePirarti: "./assets/images/duels/duel_female_pirarti.jpg",
  duelMaleCesar: "./assets/images/duels/duel_male_cesar.jpg",
  duelFemaleCesar: "./assets/images/duels/duel_female_cesar.jpg",
  cuadroCinturon: "./assets/images/closeups/cuadro_cinturon.jpg",
  camaraLechuck: "./assets/images/scenes/camara_lechuck.jpg?v=16.37",
  camaraLechuckOpen: "./assets/images/scenes/camara_lechuck_open.jpg?v=16.38",
  calaveraOpen: "./assets/images/scenes/calavera_open.jpg?v=16.41",
  pacoIdle: "./assets/images/sprites/paco_idle.png",
  cesarIdle: "./assets/images/sprites/cesar_idle.png",
  pirartiIdle: "./assets/images/sprites/pirarti_idle.png",
  swordMaster: "./assets/images/sprites/sword_master.png",
  duelMaleSwordMaster: "./assets/images/duels/duel_male_swordmaster.jpg?v=16.31",
  duelFemaleSwordMaster: "./assets/images/duels/duel_female_swordmaster.jpg?v=16.31",
  camaraTronoLechuck: "./assets/images/scenes/camara_trono_lechuck.jpg",
  cofaMastil: "./assets/images/scenes/cofa_mastil.jpg",
  cofaMastilPollo: "./assets/images/scenes/cofa_mastil_pollo.jpg?v=16.74",
  banderaPollo: "./assets/images/sprites/bandera_pollo.png?v=16.74",
  piratuxCloseup: "./assets/images/closeups/piratux_closeup.jpg",
  piratuxCamera: "./assets/images/sprites/piratux_camera.png",
  camaraTronoLechuckEmpty: "./assets/images/scenes/camara_trono_lechuck_empty.jpg",
  lechuckSeated: "./assets/images/sprites/lechuck_seated.png",
  lechuckStanding: "./assets/images/sprites/lechuck_standing.png",
  mesillaRon: "./assets/images/sprites/mesilla_ron.png",
  botellaRon: "./assets/images/sprites/botella_ron.png",
  lechuckFallen: "./assets/images/sprites/lechuck_fallen.png",
  maleWoodenSword: "./assets/images/sprites/male_wooden_sword.png",
  swordMasterNarutoRun: "./assets/images/sprites/swordmaster_naruto_run.png",
  cofreAbierto: "./assets/images/sprites/cofre_abierto.png",
  pelotaVoley: "./assets/images/sprites/pelota_voley.png",
  barajaEspanola: "./assets/images/sprites/baraja_espanola.png",
  mesitaPony: "./assets/images/sprites/mesita_pony.png",
  jarraPony: "./assets/images/sprites/jarra_pony.png",
  laudPony: "./assets/images/sprites/laud_pony.png",
  piratuxWeightsDown: "./assets/images/sprites/piratux_weights_down.png",
  piratuxWeightsUp: "./assets/images/sprites/piratux_weights_up.png",
  piratuxPhotoAim: "./assets/images/sprites/piratux_photo_aim.png",
  pacoDanceDisco: "./assets/images/sprites/paco_dance_disco.png",
  pacoDanceRobot: "./assets/images/sprites/paco_dance_robot.png",
  pacoDanceSalsa: "./assets/images/sprites/paco_dance_salsa.png",
  pacoDanceMoonwalk: "./assets/images/sprites/paco_dance_moonwalk.png",
  puertaBatcueva: "./assets/images/sprites/puerta_batcueva.png",
  batcuevaBg: "./assets/images/scenes/batcueva.jpg?v=16.76",
  batcuevaPiratasBg: "./assets/images/scenes/batcueva_piratas.jpg?v=16.76",
  maleBatman: "./assets/images/sprites/male_batman.png",
  femaleRobin: "./assets/images/sprites/female_robin.png",
  maleBatmanWalk: "./assets/images/sprites/male_batman_walk.png",
  maleBatmanFallen: "./assets/images/sprites/male_batman_fallen.png?v=16.85",
  femaleRobinWalk: "./assets/images/sprites/female_robin_walk.png",
  femaleMirrorHold: "./assets/images/sprites/female_mirror_hold.png?v=16.83",
  femaleMirrorComb: "./assets/images/sprites/female_mirror_comb.png?v=16.83",
  maleGuitarUp: "./assets/images/sprites/male_guitar_up.png?v=16.83",
  maleGuitarDown: "./assets/images/sprites/male_guitar_down.png?v=16.83",
  pacoWalk: "./assets/images/sprites/paco_walk.png?v=16.87",
  pacoScareJump: "./assets/images/sprites/paco_scare_jump.png?v=16.87",
  pacoScareShiver: "./assets/images/sprites/paco_scare_shiver.png?v=16.87",
  pacoScareScream: "./assets/images/sprites/paco_scare_scream.png?v=16.87",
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
  Insultar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M4 7l5 1.5L13 4l4 3.5L23 5l1 4.5L29 11l-2.5 5 2 5-5.5 1-3 5-4-4-6 3 1-5.5-6.5-2L7 13 4 7z" fill="#b81d24" stroke="#ffe066" stroke-width="1.6" stroke-linejoin="round"/><path d="M12.5 10l-1.5 6h3l-1 5.5 5-7h-3l1.5-4.5h-4z" fill="#ffe866"/><circle cx="21" cy="14" r="1.5" fill="#fff"/></svg>`,
  Bailar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M12 22V8l13-3v14" stroke="#ffe066" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="22.5" r="4" fill="#ff7ad9" stroke="#590c42" stroke-width="1.6"/><circle cx="22" cy="19.5" r="4" fill="#6be2ff" stroke="#0c3c59" stroke-width="1.6"/><path d="M12 11.5l13-3" stroke="#ffe066" stroke-width="2.2"/></svg>`,
  Asustarse: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M16 4l13 24H3L16 4z" fill="#ffe066" stroke="#5c2804" stroke-width="2" stroke-linejoin="round"/><path d="M16 11v8.5" stroke="#b81d24" stroke-width="3.2" stroke-linecap="round"/><circle cx="16" cy="23.5" r="2" fill="#b81d24"/></svg>`,
  Piratear: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M6 12c0-4.5 4.2-7.5 10-7.5s10 3 10 7.5v3c0 2.6-1.4 4.5-3.4 5.5v3H9.4v-3C7.4 19.5 6 17.6 6 15v-3z" fill="#f2ead8" stroke="#2c241b" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="14" r="2.2" fill="#18120c"/><circle cx="20" cy="14" r="2.2" fill="#18120c"/><path d="M16 16.5l-1.3 2.2h2.6L16 16.5zM13 20.5v2.8M16 20.5v2.8M19 20.5v2.8" stroke="#2c241b" stroke-width="1.3"/><path d="M4 26l24-3" stroke="#ffe066" stroke-width="2" stroke-linecap="round"/></svg>`,
  Frikear: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><rect x="4" y="10" width="24" height="14" rx="6" fill="#2c3e5e" stroke="#ffe066" stroke-width="1.8"/><path d="M10.5 14v6M7.5 17h6" stroke="#80e8ff" stroke-width="2.2" stroke-linecap="round"/><circle cx="21" cy="15.5" r="1.7" fill="#ff5e5e"/><circle cx="24" cy="18.5" r="1.7" fill="#ffe066"/></svg>`,
  Comer: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M6 21c0-7 4.5-13 10-13s10 6 10 13c0 3.2-4.5 5.5-10 5.5S6 24.2 6 21z" fill="#5cd647" stroke="#184d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.5 14c1.5 2.5 1.8 6 1.5 9.5M16 11v12.5M21.5 14c-1.5 2.5-1.8 6-1.5 9.5" stroke="#c8ff9e" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 11.5c1.5-2.5 4.2-4 7.5-4s6 1.5 7.5 4" stroke="#98f06e" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  Recordar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="17" r="10.5" fill="#fff099" stroke="#5c2804" stroke-width="1.8"/><path d="M16 10.5V17l4.5 3" stroke="#b81d24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 7l-3.5-2.5M24 7l3.5-2.5" stroke="#ffe066" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  Beber: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><rect x="7" y="10" width="14" height="17" rx="2.5" fill="#d99326" stroke="#4a2804" stroke-width="1.8"/><path d="M21 13h3.5a2.5 2.5 0 0 1 2.5 2.5v5a2.5 2.5 0 0 1-2.5 2.5H21" stroke="#4a2804" stroke-width="2.4" stroke-linecap="round"/><path d="M6.5 10.5c0-2.5 2-4 4.2-3.5 1-2 4.2-2.2 5.6-.4 2.2-.8 5.2.6 5 3.9H6.5z" fill="#fff8dc" stroke="#6b4b08" stroke-width="1.2"/><path d="M10.5 15v8M15 15v8" stroke="#ffd859" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  DarLaBrasa: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" fill="#2c75b8" stroke="#0d2a47" stroke-width="1.8"/><path d="M5.5 16h21M16 5c3 3 4.5 6.8 4.5 11s-1.5 8-4.5 11c-3-3-4.5-6.8-4.5-11s1.5-8 4.5-11z" stroke="#9ee8ff" stroke-width="1.4"/><path d="M8 10.5h16M8 21.5h16" stroke="#9ee8ff" stroke-width="1.2"/></svg>`,
  JuegosDeMesa: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><g transform="rotate(-14 14 18)"><rect x="6" y="7" width="12" height="17" rx="2" fill="#fffdf7" stroke="#2c1d10" stroke-width="1.6"/><path d="M12 12l2.2 3-2.2 3-2.2-3z" fill="#c1121f"/></g><g transform="rotate(10 18 16)"><rect x="13" y="6" width="12" height="17" rx="2" fill="#fffdf7" stroke="#2c1d10" stroke-width="1.6"/><circle cx="19" cy="13" r="2.2" fill="#1d3557"/><path d="M17.5 17h3l-1.5-2.6z" fill="#1d3557"/></g></svg>`,
  Duelo: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><path d="M5 25l19-19 3 1-1 3L7 29l-2-4z" fill="#dce8f5" stroke="#233040" stroke-width="1.4" stroke-linejoin="round"/><path d="M27 25L8 6 5 7l1 3 19 19 2-4z" fill="#dce8f5" stroke="#233040" stroke-width="1.4" stroke-linejoin="round"/><path d="M4 21l7 7M28 21l-7 7" stroke="#c98e2b" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  JugarVoley: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="11" fill="#fffdf5" stroke="#1e2a38" stroke-width="1.8"/><path d="M6.5 11.5C11 10 16.5 12 20.5 16.5C22.5 18.8 24 21.8 24.5 23" stroke="#1d6fd6" stroke-width="3.2" stroke-linecap="round"/><path d="M9.5 24C11.5 19 14.5 14 20 10C22 8.5 24 7.5 25.5 7.5" stroke="#f2c12e" stroke-width="3.2" stroke-linecap="round"/><path d="M5.5 17C10.5 16 15.5 17 20 20.5C22.5 22.5 24.5 24 25.5 24.5" stroke="#1e2a38" stroke-width="1.2" fill="none"/><circle cx="16" cy="16" r="11" stroke="#1e2a38" stroke-width="1.8" fill="none"/></svg>`,
  HacerPesas: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><line x1="5" y1="16" x2="27" y2="16" stroke="#b8c4d0" stroke-width="3.2" stroke-linecap="round"/><rect x="3" y="9.5" width="4.5" height="13" rx="1.4" fill="#2c333c" stroke="#0f1216" stroke-width="1.4"/><rect x="7.5" y="11.5" width="3" height="9" rx="1" fill="#46515e" stroke="#0f1216" stroke-width="1.2"/><rect x="24.5" y="9.5" width="4.5" height="13" rx="1.4" fill="#2c333c" stroke="#0f1216" stroke-width="1.4"/><rect x="21.5" y="11.5" width="3" height="9" rx="1" fill="#46515e" stroke="#0f1216" stroke-width="1.2"/></svg>`,
  Fotografiar: `<svg class="verb-icon" viewBox="0 0 32 32" fill="none"><rect x="4" y="10" width="24" height="16" rx="3" fill="#ffd23f" stroke="#5c3600" stroke-width="1.8"/><rect x="6" y="12.5" width="20" height="11" rx="1.5" fill="#2994e3"/><path d="M11 10l2-3h6l2 3" fill="#ffd23f" stroke="#5c3600" stroke-width="1.5" stroke-linejoin="round"/><circle cx="16" cy="18" r="5" fill="#e63946" stroke="#5c0c12" stroke-width="1.4"/><circle cx="16" cy="18" r="2.6" fill="#1d3557"/><circle cx="15" cy="17" r="0.9" fill="#a8dadc"/><rect x="22" y="7.8" width="3.8" height="2.2" rx="0.8" fill="#e63946"/></svg>`
};


