/* =========================================================
   MUNDO PANORÁMICO 1520x540, NPCs, CÁMARA Y HOTSPOTS
   ========================================================= */

const POURATA_NPC = {
  id: "pourata",
  name: "Pourata",
  x: 825,
  y: 396,
  w: 94,
  h: 206,
  anchorX: 0.50,
  walkTo: { x: 862, y: 428 },
  joinVideoSrc: "./assets/media/pourata_join.mp4",
  portraitSrc: "./assets/images/ui/portrait_pourata.jpg"
};

const POURATA_PIRATE_LINES = [
  "¡Arrr! ¡Al abordaje y que tiemble el horizonte!",
  "¡Un buen garfio bien afilado abre más puertas que una llave de oro!",
  "¡Por las barbas de Barbanegra, hoy nos llevamos el botín entero!",
  "¡Izad la vela negra y servid otra ronda de grog!",
  "¡Los tiburones me piden autógrafos cuando paso con este garfio!",
  "¡Quien no arriesga no encuentra el tesoro de Isla Mono!"
];

const POURATA_GEEK_LINES = [
  "¡Me voy a jugar al Blood Bowl!",
  "¡Me voy a ver Cinemassacre!",
  "¡Luego sigo con el motín, ahora toca pintar miniaturas!",
  "¡Me piro a hacer un maratón retro de la NES!",
  "¡Os dejo solos un rato, tengo partida de rol pendiente!"
];

const GARRAPATA_NPC = {
  id: "garrapata",
  name: "Pirata Garrapata",
  scrubX: 425,
  scrubY: 472,
  scrubW: 178,
  scrubH: 144,
  scrubWalkTo: { x: 525, y: 466 },
  idleX: 505,
  idleY: 392,
  idleW: 94,
  idleH: 198,
  idleWalkTo: { x: 545, y: 422 },
  joinVideoSrc: "./assets/media/garrapata_boina.mp4",
  portraitSrc: "./assets/images/ui/portrait_garrapata.jpg"
};

const GARRAPATA_COMPLAINTS = [
  "¡Ay, mi espalda! Fregar esta cubierta me va a dejar hecho un ocho.",
  "¡Qué calor hace, qué humedad, qué todo! ¡Ni un mal aire acondicionado!",
  "¡Otra vez pescado salado para comer! ¡Un día me voy a quejar al sindicato pirata!",
  "¡Siempre me toca hacer el trabajo sucio mientras los demás se pasean con pollos de goma!",
  "¡Esta boina me da calor, pero quitármela me da frío! ¡No hay quien se aclare!",
  "¡Los tablones crujen, las gaviotas gritan y nadie barre los confetis del motín!"
];

const GARRAPATA_INSULTS = [
  "¡Tienes menos estilo que un percebe con calcetines!",
  "¡Tu aliento podría tumbar un mástil en calma chicha!",
  "¡Hasta mi cubo de fregona tiene más personalidad que tú!",
  "¡Me recuerdas a un bacalao seco mirando al horizonte!",
  "¡Eres más lento que un caracol marinero con resaca!",
  "¡Con esa cara podrías espantar hasta al Kraken!"
];

const HAMMOCK_NPC = {
  id: "hamaca",
  name: "Pirata Paco",
  x: 274,
  y: 222,
  w: 256,
  h: 144,
  idleW: 92,
  idleH: 232,
  walkTo: { x: 274, y: 360 },
  joinVideoSrc: "./assets/media/paco_join.mp4",
  portraitSrc: "./assets/images/ui/portrait_paco.jpg"
};

const PACO_DANCE_MOVES = [
  { id: "moonwalk",     label: "¡Moonwalk caribeño! 🕺" },
  { id: "salsa",        label: "¡Salsa pirata con camisa hawaiana! 💃" },
  { id: "robot",        label: "¡El baile del robot oxidado! 🤖" },
  { id: "disco",        label: "¡Fiebre de cubierta disco! ✨" },
  { id: "pirata_salto", label: "¡Zapateado saltarín de popa! 🎶" }
];

const BODEGA_NPCS = {
  cerveza: {
    id: "grumetillo_cerveza",
    name: "Grumete Cesar",
    x: 446,
    y: 222,
    w: 172,
    h: 224,
    idleW: 93,
    idleH: 234,
    walkTo: { x: 422, y: 454 },
    portraitSrc: "./assets/images/ui/portrait_cesar.jpg",
    joinVideoSrc: "./assets/media/cesar_join.mp4"
  },
  lechuga: {
    id: "grumetillo_lechuga",
    name: "PirArti",
    x: 674,
    y: 232,
    w: 172,
    h: 224,
    idleW: 97,
    idleH: 232,
    walkTo: { x: 642, y: 468 },
    portraitSrc: "./assets/images/ui/portrait_pirarti.jpg",
    joinVideoSrc: "./assets/media/pirarti_join.mp4"
  }
};

const PIRARTI_EAT_LINES = [
  "¡Ñam, ñam! ¡Qué crujiente está esta lechuga recién sazonada!",
  "¡Mmm! Un toque de sazonador y esta lechuga sabe a gloria pirata.",
  "¡Crunch, crunch! Fibra de la buena para aguantar el motín.",
  "¡No hay botín mejor que un buen plato de lechuga fresca!"
];

const PIRARTI_REMEMBER_LINES = [
  "¡Me he dejado las lentejas en el fuego!",
  "¡Me he olvidado a los niños!"
];

const CESAR_DRINK_LINES = [
  "¡Glug, glug, glug! ¡A la salud de la tripulación y de la buena malta!",
  "¡Mmm! Esta jarra espumosa entra mejor que el grog de la bodega.",
  "¡Chas! Una birra bien fría para seguir con el motín.",
  "¡Quien inventó la cerveza merece un mapa del tesoro propio!"
];

const CESAR_GEOPOLITICS_LINES = [
  [
    "¿Sabíais que el control del estrecho de Malaca redefine el equilibrio comercial del Indo-Pacífico?",
    "Y si además analizamos los aranceles sobre las especias del Caribe y la ruta de la seda..."
  ],
  [
    "A ver, para entender la crisis del grog hay que remontarse al Tratado de Tordesillas y los acuerdos multilaterales...",
    "La hegemonía marítima depende claramente de la transición logística y las reservas de ron..."
  ],
  [
    "Según la última cumbre de almirantes, la bipolaridad naval genera tensiones en las cadenas de suministro...",
    "Si miramos el índice de fletes bálticos en comparación con el tipo de cambio del doblón..."
  ]
];

const SWORD_MASTER_NPC = {
  id: "swordmaster",
  name: "Maestra de la Espada",
  x: 718,
  y: 448,
  idleW: 136,
  idleH: 226,
  portraitSrc: "./assets/images/ui/portrait_swordmaster.jpg"
};

const SWORD_MASTER_BOARDGAME_LINES = [
  "¡Tira los dados! ¿Un seis doble? ¡Esto es mejor que el saqueo de un galeón!",
  "¡Ja! Te cambio dos maderas y una oveja por tres doblones y un barril de grog.",
  "¡Un buen eurogame de gestión de recursos calma hasta el motín más feroz!",
  "¡Mira ese tablero desplegado! ¡Prepárate para perder también a juegos de mesa!"
];

const GUARD_NPC = {
  id: "guardia_fregona",
  name: "PiraTux",
  guardX: 746,
  guardY: 424,
  w: 184,
  h: 248,
  cleanW: 204,
  cleanH: 248,
  idleW: 112,
  idleH: 222,
  walkTo: { x: 604, y: 444 },
  joinVideoSrc: "./assets/media/piratux_join.mp4",
  portraitSrc: "./assets/images/ui/portrait_piratux.jpg"
};


const VIEW_W = 960;
const H = 540;
const WORLD_W = 1520;
const MAX_CAM_X = WORLD_W - VIEW_W; // 560

function scaleForY(y) {
  const t = Math.max(0, Math.min(1, (y - 340) / (520 - 340)));
  return 0.78 + t * 0.28;
}

// Hotspots en cubierta (coordenadas DEL MUNDO 0..1520)
const STATIC_HOTSPOTS = [
  { id: "ir_popa",   name: "Popa (ir a la izquierda)", x: 0,    y: 230, w: 96,  h: 295, walkTo: { x: 132, y: 512 } },
  { id: "escaleras", name: "Escaleras al camarote",    x: 96,   y: 300, w: 352, h: 196, walkTo: { x: 472, y: 452 } },
  { id: "farol",     name: "Farol del barco",          x: 52,   y: 164, w: 66,  h: 70,  walkTo: { x: 472, y: 452 } },
  { id: "barril",    name: "Barril de grog",           x: 564,  y: 266, w: 98,  h: 122, walkTo: { x: 618, y: 432 } },
  { id: "cofre",     name: "Cofre",                    x: 660,  y: 304, w: 112, h: 84,  walkTo: { x: 756, y: 432 } },
  { id: "cuerda",    name: "Cuerda",                   x: 584,  y: 374, w: 132, h: 52,  walkTo: { x: 728, y: 438 } },
  { id: "tablon",    name: "Tablón salido",            x: 1018, y: 380, w: 112, h: 46,  walkTo: { x: 1074, y: 434 } },
  { id: "mastil",        name: "Mástil (subir a la cofa)", x: 1064, y: 0,   w: 62,  h: 354, walkTo: { x: 1094, y: 368 } },
  { id: "radiocassette", name: "Radiocassette antiguo",    x: 1296, y: 254, w: 78,  h: 68,  walkTo: { x: 1246, y: 368 } },
  { id: "timon",         name: "Timón",                    x: 1378, y: 188, w: 98,  h: 134, walkTo: { x: 1385, y: 356 } },
  { id: "catalejo",      name: "Catalejo",                 x: 1408, y: 412, w: 98,  h: 40,  walkTo: { x: 1320, y: 424 } },
  { id: "mar",       name: "Mar Caribe",               x: 775,  y: 268, w: 280, h: 66,  walkTo: { x: 910, y: 364 } }
];

// Hotspots en la Habitación del Capitán panorámica (0..1520: escritorio/loro/vela a la izq., ojo de buey y cama con peluches/marionetas a la der.)
const CABIN_HOTSPOTS = [
  { id: "vaso_gracia",     name: "Vaso Fiestas de Gràcia",  x: 744,  y: 214, w: 48,  h: 60,  walkTo: { x: 734,  y: 424 } },
  { id: "pluma",           name: "Pluma",                   x: 814,  y: 210, w: 50,  h: 64,  walkTo: { x: 760,  y: 424 } },
  { id: "tintero",         name: "Tintero",                 x: 862,  y: 234, w: 46,  h: 50,  walkTo: { x: 775,  y: 424 } },
  { id: "vela",            name: "Vela encendida",          x: 902,  y: 196, w: 38,  h: 78,  walkTo: { x: 868,  y: 424 } },
  { id: "loro",                name: "Loro verde en la jaula",  x: 658,  y: 114, w: 116, h: 164, walkTo: { x: 678,  y: 406 } },
  { id: "cuadro_perros_poker", name: "Cuadro",                  x: 812,  y: 96,  w: 114, h: 92,  walkTo: { x: 868,  y: 424 } },
  { id: "puerta_batcueva",     name: "Acceso secreto a la batcueva", x: 2,    y: 122, w: 144, h: 212, walkTo: { x: 86,   y: 424 } },
  { id: "escaleras_subir",     name: "Escaleras a cubierta",         x: 148,  y: 18,  w: 130, h: 387, walkTo: { x: 224,  y: 428 } },
  { id: "estanteria",          name: "Estantería de libros",         x: 279,  y: 65,  w: 140, h: 275, walkTo: { x: 348,  y: 400 } },
  { id: "mesa_capitan",    name: "Mesa del capitán",        x: 734,  y: 264, w: 220, h: 144, walkTo: { x: 750,  y: 424 } },
  { id: "ojo_buey",        name: "Ojo de buey",             x: 1052, y: 92,  w: 108, h: 112, walkTo: { x: 1106, y: 432 } },
  { id: "marioneta_chica", name: "Marioneta de tavernera",  x: 1144, y: 272, w: 74,  h: 108, walkTo: { x: 1162, y: 458 } },
  { id: "marioneta_chico", name: "Marioneta de bardo",      x: 1216, y: 260, w: 86,  h: 116, walkTo: { x: 1244, y: 458 } },
  { id: "cama_capitan",    name: "Cama con peluches",       x: 1054, y: 222, w: 396, h: 214, walkTo: { x: 1180, y: 462 } }
];

// Hotspots en la Popa (nueva sección al extremo izquierdo del barco, 0..960)
const POPA_HOTSPOTS = [
  { id: "espada_madera",    name: "Espada de madera",       x: 382, y: 176, w: 84,  h: 132, walkTo: { x: 436, y: 348 } },
  { id: "escaleras_bodega", name: "Escaleras a la bodega",  x: 505, y: 262, w: 322, h: 158, walkTo: { x: 486, y: 432 } },
  { id: "volver_cubierta",  name: "Cubierta principal ▸",   x: 860, y: 195, w: 100, h: 330, walkTo: { x: 865, y: 454 } },
  { id: "farol_popa",       name: "Farol de popa",          x: 175, y: 36,  w: 58,  h: 92,  walkTo: { x: 220, y: 356 } }
];

// Hotspots en la Bodega (llena de barriles de grog + puerta al pasillo de la calavera, 0..960)
const BODEGA_HOTSPOTS = [
  { id: "escaleras_popa",   name: "Escaleras a Popa",       x: 52,  y: 96,  w: 256, h: 330, walkTo: { x: 235, y: 438 } },
  { id: "grifo_grog",       name: "Barril de grog con grifo", x: 304, y: 268, w: 112, h: 118, walkTo: { x: 358, y: 430 } },
  { id: "barriles_grog",    name: "Barriles de grog",       x: 282, y: 215, w: 210, h: 168, walkTo: { x: 375, y: 432 } },
  { id: "puerta_bodega",    name: "Puerta del pasillo",     x: 786, y: 192, w: 112, h: 168, walkTo: { x: 826, y: 422 } }
];

// Hotspots en la nueva cámara custodiada: Pasillo de la Puerta de la Calavera (0..960)
const CALAVERA_HOTSPOTS = [
  { id: "volver_bodega",    name: "Volver a la Bodega",       x: 82,  y: 142, w: 138, h: 268, walkTo: { x: 184, y: 432 } },
  { id: "jarra_pony",       name: "Jarra «El Pony Pisador»",  x: 560, y: 220, w: 54,  h: 66,  walkTo: { x: 584, y: 386 } },
  { id: "laud_pony",        name: "Laúd «El Pony Pisador»",   x: 616, y: 204, w: 58,  h: 82,  walkTo: { x: 626, y: 386 } },
  { id: "puerta_calavera",  name: "Puerta de la Calavera",    x: 730, y: 172, w: 146, h: 196, walkTo: { x: 742, y: 424 } }
];

// Hotspots en la Cámara interior tras la Puerta de la Calavera (0..960)
const CUADRO_CINTURON_URL = "https://youtu.be/ti6iwMrIV78?si=xbW9-v_qiSw61OEo";
const LECHUCK_ROOM_HOTSPOTS = [
  { id: "salir_camara_lechuck", name: "Salir al pasillo",              x: 38,  y: 120, w: 126, h: 375 },
  { id: "armario_lechuck",      name: "Armario grande",                x: 242, y: 118, w: 210, h: 298 },
  { id: "botella_ron",          name: "Botella de ron Almirante",      x: 454, y: 312, w: 58,  h: 102 },
  { id: "cuadro_cinturon",      name: "Cuadro «Cinturón de Castidad»", x: 492, y: 138, w: 158, h: 120 },
  { id: "cofre_calavera",       name: "Cofre pirata",                  x: 684, y: 342, w: 108, h: 112 },
  { id: "sword_master",         name: "Maestra de la Espada",          x: 752, y: 294, w: 118, h: 202 },
  { id: "puerta_lechuck",       name: "Puerta de LeChuck",             x: 800, y: 100, w: 135, h: 420 }
];

// Obstáculos de mobiliario en la cámara tras la Puerta de la Calavera (para no caminar por encima)
const LECHUCK_ROOM_OBSTACLES = [
  // Barril y cofre al fondo derecha
  { x: 642, y: 342, w: 158, h: 114 }
];

// Objetos visibles dentro del armario abierto (se recogen uno a uno)
const LECHUCK_WARDROBE_ITEMS = [
  { id: "boina",              name: "Boina",                       x: 274, y: 196, w: 46, h: 42 },
  { id: "cinta_temazos",      name: "Cinta Temazos piratas",       x: 325, y: 196, w: 46, h: 42 },
  { id: "camara_fotos",       name: "Cámara de fotos de juguete",  x: 375, y: 196, w: 44, h: 42 },
  { id: "abrelatas_garfios",  name: "Abrelatas para garfios",      x: 274, y: 252, w: 46, h: 42 },
  { id: "sazonador_lechugas", name: "Sazonador para lechugas",     x: 325, y: 252, w: 46, h: 42 },
  { id: "birrete_estudiante", name: "Birrete de estudiante",       x: 374, y: 252, w: 46, h: 42 }
];

// Hotspots y obstáculos de muebles en el Camarote del Capitán LeChuck (0..960)
const LECHUCK_THRONE_HOTSPOTS = [
  { id: "salir_trono_lechuck", name: "Volver a la cámara",           x: 92,  y: 118, w: 142, h: 278 },
  { id: "pelota_futbol",       name: "Pelota de fútbol",             x: 422, y: 424, w: 62,  h: 62 },
  { id: "lechuck_boss",        name: "Capitán LeChuck",              x: 492, y: 222, w: 196, h: 258 },
  { id: "chimenea_lechuck",    name: "Chimenea encendida",           x: 790, y: 215, w: 162, h: 225 },
  { id: "cofres_lechuck",      name: "Cofres y barril de grog",      x: 312, y: 250, w: 166, h: 118 }
];

const LECHUCK_THRONE_OBSTACLES = [
  // Cofres y barril de la pared izquierda-fondo
  { x: 280, y: 310, w: 206, h: 82 },
  // Sillón rojo + Capitán LeChuck (para que nadie camine por encima)
  { x: 472, y: 348, w: 244, h: 146 },
  // Chimenea de ladrillo a la derecha
  { x: 774, y: 300, w: 190, h: 205 },
  // Cofre grande y velas en primer plano izquierda
  { x: 0,   y: 432, w: 332, h: 110 },
  // Barriles en primer plano derecha
  { x: 688, y: 452, w: 275, h: 90 }
];

// Hotspots en la Cofa del Mástil (0..960)
const COFA_HOTSPOTS = [
  { id: "bandera_pirata", name: "Bandera pirata",        x: 516, y: 12,  w: 170, h: 112 },
  { id: "catalejo_cofa",  name: "Catalejo de bronce",    x: 244, y: 205, w: 118, h: 90 },
  { id: "farol_cofa",     name: "Farol de la cofa",      x: 522, y: 178, w: 60,  h: 86 },
  { id: "bajar_mastil",   name: "Bajar a la cubierta",   x: 558, y: 374, w: 108, h: 112 }
];
const COFA_CATALEJO_VIDEO_SRC = "./assets/media/cofa_catalejo.mp4";
const COFA_CATALEJO_URL = "https://youtu.be/XN7qX2ywSx0?si=QAwhRGqdPFDYxzik";
const SWORD_MASTER_NARUTO_URL = "https://youtu.be/JMDJWDBKCzg?is=z1yGQRq8ZnpBsBXX";
const PELOTA_FUTBOL_URL = "https://youtu.be/fr0UgeIuB0E?is=idBXCAQ8AAz9CgXF";
const TOTAL_EASTER_EGGS = 7;


