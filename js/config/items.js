/* =========================================================
   ICONOS DE INVENTARIO, FRASES Y ENLACES EXTERNOS
   ========================================================= */

const ITEM_ICONS = {
  pollo: `<svg viewBox="0 0 16 16" fill="none"><rect x="7" y="1" width="2" height="2" fill="#e53935"/><rect x="6" y="3" width="4" height="3" fill="#ffca28"/><rect x="8" y="4" width="1" height="1" fill="#111"/><rect x="10" y="4" width="2" height="1" fill="#ff7043"/><rect x="7" y="6" width="2" height="2" fill="#ffca28"/><rect x="6" y="7" width="4" height="1" fill="#d84315"/><rect x="5" y="8" width="6" height="5" fill="#ffb300"/><rect x="6" y="13" width="1" height="2" fill="#d84315"/><rect x="9" y="13" width="1" height="2" fill="#d84315"/></svg>`,
  mapa: `<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" fill="#e6cfa3"/><rect x="3" y="4" width="10" height="8" fill="#f5e3be"/><rect x="5" y="4" width="1" height="8" fill="#caa973"/><rect x="10" y="4" width="1" height="8" fill="#caa973"/><rect x="10" y="6" width="1" height="1" fill="#c62828"/><rect x="12" y="6" width="1" height="1" fill="#c62828"/><rect x="11" y="7" width="1" height="1" fill="#c62828"/><rect x="10" y="8" width="1" height="1" fill="#c62828"/><rect x="12" y="8" width="1" height="1" fill="#c62828"/><rect x="4" y="9" width="2" height="1" fill="#6d4c41"/><rect x="7" y="8" width="2" height="1" fill="#6d4c41"/></svg>`,
  atleti: `<svg viewBox="0 0 16 16" fill="none">
    <!-- Borde dorado/azul marino del escudo -->
    <path d="M2 2 H14 V9 C14 12.5 8 15 8 15 C8 15 2 12.5 2 9 Z" fill="#1b3266" stroke="#f5c84c" stroke-width="1"/>
    <!-- Franjas rojiblancas inferiores/derechas -->
    <clipPath id="atm-clip"><path d="M3 3 H13 V9 C13 11.8 8 14 8 14 C8 14 3 11.8 3 9 Z"/></clipPath>
    <g clip-path="url(#atm-clip)">
      <rect x="3" y="3" width="10" height="11" fill="#ffffff"/>
      <rect x="3" y="3" width="2" height="11" fill="#d62828"/>
      <rect x="7" y="3" width="2" height="11" fill="#d62828"/>
      <rect x="11" y="3" width="2" height="11" fill="#d62828"/>
      <!-- Cantón azul superior izquierdo con estrellas y silueta Oso y Madroño -->
      <polygon points="3,3 11,3 3,10" fill="#1d356b"/>
      <rect x="4" y="4" width="1" height="1" fill="#ffffff"/>
      <rect x="6" y="4" width="1" height="1" fill="#ffffff"/>
      <rect x="8" y="4" width="1" height="1" fill="#ffffff"/>
      <rect x="4" y="6" width="1" height="1" fill="#ffffff"/>
      <rect x="5" y="6" width="2" height="2" fill="#4caf50"/>
      <rect x="4" y="7" width="1.5" height="1.5" fill="#795548"/>
    </g>
  </svg>`,
  catalejo: `<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="9" width="4" height="3" fill="#b8862d"/><rect x="6" y="8" width="4" height="4" fill="#d9a441"/><rect x="10" y="7" width="4" height="5" fill="#f2c45a"/><rect x="13" y="8" width="1" height="3" fill="#7de2ff"/><rect x="6" y="8" width="1" height="4" fill="#784f18"/><rect x="10" y="7" width="1" height="5" fill="#784f18"/></svg>`,
  cuerda: `<svg viewBox="0 0 16 16" fill="none"><rect x="4" y="4" width="8" height="8" fill="#c49454"/><rect x="5" y="5" width="6" height="6" fill="#8f6430"/><rect x="6" y="6" width="4" height="4" fill="#d9ad6c"/><rect x="7" y="7" width="2" height="2" fill="#102033"/><rect x="10" y="11" width="4" height="2" fill="#c49454"/></svg>`,
  llave: `<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="5" width="5" height="6" fill="#d49c36"/><rect x="3" y="6" width="3" height="4" fill="#ffe175"/><rect x="4" y="7" width="1" height="2" fill="#102033"/><rect x="7" y="7" width="7" height="2" fill="#e6b042"/><rect x="10" y="9" width="1" height="2" fill="#c48a24"/><rect x="12" y="9" width="2" height="3" fill="#e6b042"/></svg>`,
  moneda: `<svg viewBox="0 0 16 16" fill="none"><rect x="5" y="2" width="6" height="12" fill="#d99b1e"/><rect x="3" y="4" width="10" height="8" fill="#d99b1e"/><rect x="5" y="3" width="6" height="10" fill="#ffe055"/><rect x="4" y="4" width="8" height="8" fill="#ffe055"/><rect x="6" y="5" width="4" height="6" fill="#f5b82e"/><rect x="7" y="6" width="2" height="4" fill="#fff7b8"/></svg>`,
  libro: `<svg viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="10" height="12" fill="#1c2f6e"/><rect x="4" y="3" width="8" height="10" fill="#284299"/><rect x="3" y="2" width="2" height="12" fill="#111d47"/><rect x="6" y="5" width="5" height="3" fill="#ffd83d"/><rect x="7" y="6" width="3" height="1" fill="#111"/><rect x="6" y="10" width="5" height="1" fill="#ffe888"/><rect x="12" y="3" width="1" height="10" fill="#f2e6c8"/></svg>`,
  pluma: `<svg viewBox="0 0 16 16" fill="none"><rect x="11" y="2" width="3" height="3" fill="#ffffff"/><rect x="9" y="4" width="4" height="3" fill="#f2f6ff"/><rect x="7" y="6" width="4" height="3" fill="#dce6f5"/><rect x="5" y="8" width="4" height="3" fill="#c8d6eb"/><rect x="4" y="11" width="2" height="2" fill="#8f7856"/><rect x="2" y="13" width="2" height="2" fill="#3a2c1e"/></svg>`,
  tintero: `<svg viewBox="0 0 16 16" fill="none"><rect x="6" y="3" width="4" height="2" fill="#c89e5a"/><rect x="5" y="5" width="6" height="2" fill="#2c3e66"/><rect x="3" y="7" width="10" height="7" fill="#172445"/><rect x="4" y="8" width="8" height="5" fill="#22366b"/><rect x="5" y="8" width="2" height="3" fill="#6393e6"/><rect x="4" y="13" width="8" height="1" fill="#0d152b"/></svg>`,
  vaso: `<svg viewBox="0 0 16 16" fill="none"><rect x="3" y="2" width="10" height="2" fill="#ffeb75"/><polygon points="4,4 12,4 11,14 5,14" fill="#d82b7e"/><rect x="4" y="6" width="8" height="2" fill="#ffd43b"/><rect x="5" y="9" width="6" height="2" fill="#4ce0ff"/><rect x="6" y="5" width="1" height="7" fill="#ff9fd0"/><rect x="5" y="13" width="6" height="1" fill="#8c1650"/></svg>`,
  garfio: `<svg viewBox="0 0 16 16" fill="none"><rect x="4" y="10" width="8" height="4" fill="#6b3e1e"/><rect x="5" y="11" width="6" height="2" fill="#9a5c2e"/><rect x="7" y="7" width="2" height="4" fill="#b8c6d4"/><path d="M8 7 C8 3 12 2 13 5 C13 7 11 8 10 7" stroke="#e4eef7" stroke-width="2" fill="none"/><rect x="10" y="5" width="2" height="2" fill="#ffffff"/></svg>`,
  garfio_grog: `<svg viewBox="0 0 16 16" fill="none"><rect x="4" y="10" width="8" height="4" fill="#6b3e1e"/><rect x="5" y="11" width="6" height="2" fill="#9a5c2e"/><rect x="7" y="7" width="2" height="4" fill="#b8c6d4"/><path d="M5 7 C5 3 11 2 12 6 C12 9 7 9 6 7" stroke="#dce8f5" stroke-width="2" fill="#46ff46"/><rect x="6" y="5" width="5" height="3" fill="#6bff57"/><rect x="7" y="3" width="2" height="2" fill="#d8ffb0"/><rect x="11" y="8" width="2" height="2" fill="#46ff46"/></svg>`,
  radiocassete: `<svg viewBox="0 0 16 16" fill="none"><rect x="4" y="2" width="8" height="2" fill="#8c99a8"/><rect x="4" y="3" width="1" height="2" fill="#8c99a8"/><rect x="11" y="3" width="1" height="2" fill="#8c99a8"/><rect x="1" y="5" width="14" height="9" fill="#2c3340"/><rect x="2" y="6" width="12" height="7" fill="#3f4859"/><rect x="2" y="7" width="4" height="5" fill="#181c24"/><rect x="3" y="8" width="2" height="3" fill="#6c7a91"/><rect x="10" y="7" width="4" height="5" fill="#181c24"/><rect x="11" y="8" width="2" height="3" fill="#6c7a91"/><rect x="6" y="7" width="4" height="4" fill="#11151c"/><rect x="7" y="8" width="2" height="2" fill="#ff3b3b"/><rect x="6" y="5" width="4" height="1" fill="#ffe055"/></svg>`,
  llave_calavera: `<svg viewBox="0 0 16 16" fill="none"><rect x="2" y="4" width="6" height="5" fill="#f2ead8"/><rect x="3" y="3" width="4" height="7" fill="#f2ead8"/><rect x="3" y="5" width="1" height="2" fill="#111"/><rect x="6" y="5" width="1" height="2" fill="#111"/><rect x="4" y="8" width="1" height="1" fill="#706250"/><rect x="5" y="8" width="1" height="1" fill="#706250"/><rect x="8" y="6" width="6" height="2" fill="#e6b042"/><rect x="10" y="8" width="1" height="2" fill="#c48a24"/><rect x="12" y="8" width="2" height="3" fill="#ffe175"/></svg>`,
  marioneta_chico: `<svg viewBox="0 0 16 16" fill="none"><rect x="4" y="1" width="8" height="3" fill="#2b5e36"/><rect x="7" y="1" width="2" height="2" fill="#e6b84c"/><rect x="5" y="4" width="6" height="4" fill="#e8b896"/><rect x="6" y="6" width="4" height="2" fill="#3a2314"/><rect x="3" y="8" width="10" height="6" fill="#a81e1e"/><rect x="5" y="8" width="6" height="6" fill="#234d2c"/><rect x="6" y="10" width="4" height="3" fill="#d49b52"/><rect x="10" y="9" width="3" height="1" fill="#8f5c28"/></svg>`,
  marioneta_chica: `<svg viewBox="0 0 16 16" fill="none"><rect x="4" y="1" width="8" height="7" fill="#c4451d"/><rect x="5" y="3" width="6" height="4" fill="#f0c2a0"/><rect x="6" y="4" width="1" height="1" fill="#1e6b3a"/><rect x="9" y="4" width="1" height="1" fill="#1e6b3a"/><rect x="4" y="8" width="8" height="6" fill="#365c36"/><rect x="6" y="9" width="4" height="5" fill="#ebd6b3"/><rect x="7" y="9" width="2" height="3" fill="#a86832"/><rect x="7" y="8" width="2" height="1" fill="#ffffff"/></svg>`,
  doblon: `<svg viewBox="0 0 16 16" fill="none"><rect x="5" y="3" width="6" height="10" fill="#e0a82e"/><rect x="3" y="5" width="10" height="6" fill="#e0a82e"/><rect x="5" y="4" width="6" height="8" fill="#ffd95c"/><rect x="4" y="5" width="8" height="6" fill="#ffd95c"/><rect x="7" y="6" width="2" height="4" fill="#b87e14"/><rect x="6" y="7" width="4" height="2" fill="#b87e14"/></svg>`,
  panuelo: `<svg viewBox="0 0 16 16" fill="none"><rect x="3" y="4" width="10" height="8" fill="#d8f0ff"/><rect x="4" y="5" width="8" height="6" fill="#ffffff"/><rect x="5" y="7" width="3" height="3" fill="#63d1ff"/><rect x="9" y="6" width="2" height="3" fill="#4cc2f7"/><rect x="7" y="12" width="2" height="2" fill="#4cc2f7"/></svg>`,
  espada_madera: `<svg viewBox="0 0 16 16" fill="none"><polygon points="13,2 14,3 7,10 6,9" fill="#d9a15b"/><polygon points="12,2 13,2 6,9 5,8" fill="#f0c482"/><rect x="3" y="8" width="6" height="2" transform="rotate(45 6 9)" fill="#6e3f1d"/><rect x="3" y="11" width="3" height="2" transform="rotate(-45 4.5 12)" fill="#8c5429"/><rect x="2" y="12" width="2" height="2" fill="#c48a3a"/></svg>`
};

const DEAF_REPLIES = [
  "¿Qué?",
  "¡¿Qué?!",
  "¿Eh?... ¿Qué?",
  "¿Qué dices? ¡¿Qué?!",
  "¿Qué? ¡Habla más alto, que el mar hace ruido!"
];

const FEMALE_INSULTS = [
  "¡Eh, tú, mierdaseca!",
  "¡Oye, cara de bacalao podrido!",
  "¡Escúchame, gusano de sentina!",
  "¡Eh, tú, percebe con patas!",
  "¡Atiende, saco de pulgas marinas!"
];
let femaleInsultIdx = 0;
function nextFemaleInsult() {
  const line = FEMALE_INSULTS[femaleInsultIdx % FEMALE_INSULTS.length];
  femaleInsultIdx++;
  return line;
}

const BATMAL_LINK_URL = "https://www.youtube.com/watch?v=BGMDrLdTBnU";
const MARIONETA_LINK_URL = "https://youtu.be/4nnXZStUoew?si=REiFfpEkMvG1rtqo";
