/* =========================================================
   ICONOS DE INVENTARIO, FRASES Y ENLACES EXTERNOS
   ========================================================= */

const ITEM_ICONS = {
  pollo: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M13 3c1-1.5 3.5-1.5 4.2 0 .8-.8 2.2-.3 2.1 1 .9.4 1.1 1.7.2 2.4h-6.8c-.8-1-.5-2.6.3-3.4z" fill="#e53935" stroke="#590c0c" stroke-width="1.2"/>
    <ellipse cx="16" cy="9.5" rx="4.6" ry="4.2" fill="#ffcf33" stroke="#6b4204" stroke-width="1.4"/>
    <circle cx="17.8" cy="8.5" r="1.9" fill="#ffffff" stroke="#222" stroke-width="0.9"/>
    <circle cx="18.3" cy="8.5" r="0.9" fill="#111"/>
    <path d="M20.2 9.2l4.5 1.3-4.2 1.8z" fill="#ff6d2e" stroke="#6b2205" stroke-width="1" stroke-linejoin="round"/>
    <rect x="13.5" y="13" width="5" height="3.2" fill="#ffca28" stroke="#6b4204" stroke-width="1.2"/>
    <rect x="12.2" y="15.2" width="7.6" height="2.4" rx="1" fill="#d92b2b" stroke="#5c0d0d" stroke-width="1"/>
    <path d="M10.5 21.5c0-3.2 2.4-4.8 5.5-4.8s5.5 1.6 5.5 4.8c0 3.2-2.2 5.2-5.5 5.2s-5.5-2-5.5-5.2z" fill="#ffb81c" stroke="#6b4204" stroke-width="1.4"/>
    <path d="M12.5 20.5c0-1.6 1.4-2.5 3-2.5" stroke="#fff099" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M13.5 26.5v3.2M12 29.5h3M18.5 26.5v3.2M17 29.5h3" stroke="#e65100" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  mapa: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M4 8l7-2.5 10 2.5 7-2.5v19l-7 2.5-10-2.5L4 27V8z" fill="#f2deb2" stroke="#5c3b18" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M11 5.5v19M21 8v19" stroke="#bfa06b" stroke-width="1.4"/>
    <path d="M11 5.5l10 2.5v19l-10-2.5v-19z" fill="#e6cd99"/>
    <path d="M7.5 19.5c2.2-1.8 4.6-2 6.8-.5 2 1.3 4.2.8 6-1.2" stroke="#6e4726" stroke-width="1.5" stroke-dasharray="2.2 2.2" stroke-linecap="round"/>
    <path d="M21.5 12l4.5 4.5M26 12l-4.5 4.5" stroke="#cc1f1f" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="8" cy="12" r="2.2" stroke="#7d562c" stroke-width="1.1"/>
    <path d="M8 9.2v5.6M5.2 12h5.6" stroke="#7d562c" stroke-width="1"/>
  </svg>`,
  atleti: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M5 4h22v13.5c0 6.8-11 11-11 11S5 24.3 5 17.5V4z" fill="#1b3266" stroke="#f5c84c" stroke-width="2" stroke-linejoin="round"/>
    <clipPath id="atm-clip-hd"><path d="M6.5 5.5h19V17c0 5.6-9.5 9.6-9.5 9.6S6.5 22.6 6.5 17V5.5z"/></clipPath>
    <g clip-path="url(#atm-clip-hd)">
      <rect x="6" y="5" width="20" height="23" fill="#ffffff"/>
      <rect x="6.5" y="5" width="3.6" height="23" fill="#d62828"/>
      <rect x="14.2" y="5" width="3.6" height="23" fill="#d62828"/>
      <rect x="21.9" y="5" width="3.6" height="23" fill="#d62828"/>
      <polygon points="6,5 22,5 6,20" fill="#18326e"/>
      <circle cx="9.2" cy="7.8" r="1" fill="#fff"/><circle cx="12.5" cy="7.2" r="1" fill="#fff"/><circle cx="15.8" cy="7.2" r="1" fill="#fff"/>
      <circle cx="8.6" cy="11.2" r="1" fill="#fff"/><circle cx="8.6" cy="14.6" r="1" fill="#fff"/>
      <circle cx="13.5" cy="11.5" r="2.6" fill="#43a047"/>
      <rect x="13" y="13.5" width="1.2" height="3" fill="#6d4c41"/>
      <ellipse cx="11.5" cy="14.2" rx="1.6" ry="2.2" fill="#5d4037"/>
    </g>
  </svg>`,
  catalejo: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M4 21.5l6.5-3.2 2.2 4.4-6.5 3.2-2.2-4.4z" fill="#8f5b22" stroke="#361f08" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M10.2 17.5l7.5-3.8 2.8 5.6-7.5 3.8-2.8-5.6z" fill="#d49b35" stroke="#472b09" stroke-width="1.4" stroke-linejoin="round"/>
    <path d="M17.2 13l8.5-4.3 3.6 7.1-8.5 4.3-3.6-7.1z" fill="#f5c956" stroke="#472b09" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M19 13.8l6.5-3.2" stroke="#fff3b0" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="27.3" cy="12.3" rx="2.1" ry="3.8" transform="rotate(-26 27.3 12.3)" fill="#6be2ff" stroke="#184d6b" stroke-width="1.3"/>
    <circle cx="26.8" cy="11" r="1" fill="#ffffff"/>
  </svg>`,
  cuerda: `<svg viewBox="0 0 32 32" fill="none">
    <ellipse cx="15.5" cy="15.5" rx="10" ry="9.5" fill="#c99552" stroke="#4a2e10" stroke-width="1.6"/>
    <ellipse cx="15.5" cy="15.5" rx="6.8" ry="6.4" fill="#a87436" stroke="#5e3b15" stroke-width="1.4"/>
    <ellipse cx="15.5" cy="15.5" rx="3.5" ry="3.3" fill="#0d1b2c" stroke="#4a2e10" stroke-width="1.4"/>
    <path d="M8.5 11l3 2.5M14 6.5l1 3M21 9l-2 2.8M23.5 16l-3-.5M18 23.5l-1-3M10 21l2.5-2" stroke="#6b441a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M21 22.5c3 1.5 5.5 2 7.5 1.2" stroke="#d9a662" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M21 22.5c3 1.5 5.5 2 7.5 1.2" stroke="#4a2e10" stroke-width="1" stroke-dasharray="2 2"/>
  </svg>`,
  llave: `<svg viewBox="0 0 32 32" fill="none">
    <circle cx="9.5" cy="16" r="6.2" fill="#e8af38" stroke="#543308" stroke-width="1.6"/>
    <circle cx="9.5" cy="16" r="2.7" fill="#0e1c2e" stroke="#543308" stroke-width="1.3"/>
    <path d="M15.4 14h12.6a1.5 1.5 0 0 1 0 3h-2.5v4.5h-3V17h-2v3.5h-2.8V17h-2.3v-3z" fill="#f7cc54" stroke="#543308" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16.5 15.2h10.5" stroke="#fff4b8" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,
  moneda: `<svg viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="11.5" fill="#d99616" stroke="#593305" stroke-width="1.8"/>
    <circle cx="16" cy="16" r="8.6" fill="#ffd94a" stroke="#b8760b" stroke-width="1.3"/>
    <path d="M16 10l1.6 3.5 3.9.5-2.8 2.6.7 3.9-3.4-1.9-3.4 1.9.7-3.9-2.8-2.6 3.9-.5L16 10z" fill="#e69e17" stroke="#8c5407" stroke-width="1"/>
    <path d="M10.5 10.5c1.5-1.5 3.3-2.3 5.5-2.3" stroke="#fff7c2" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  libro: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="6" y="4" width="20" height="24" rx="2" fill="#1d3575" stroke="#0b1536" stroke-width="1.8"/>
    <rect x="6" y="4" width="4.5" height="24" rx="1" fill="#101f4d" stroke="#0b1536" stroke-width="1.4"/>
    <rect x="24" y="6" width="2.2" height="20" fill="#f2e4c4"/>
    <path d="M12.5 12c2.2 0 3.2 1.8 4.8 1.8s2.6-1.8 4.8-1.8c-1.2 2.4-1.6 4.4-4.8 5.8-3.2-1.4-3.6-3.4-4.8-5.8z" fill="#ffd83d" stroke="#5c4204" stroke-width="1"/>
    <path d="M13 21.5h9M14.5 24h6" stroke="#ffe785" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,
  pluma: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M26.5 4.5C19 5.5 12.5 10.5 9.5 19l4.5 2.5c6.8-3.2 11.5-9.5 12.5-17z" fill="#f7faff" stroke="#3c4f6b" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M24 7.5L9 23.5" stroke="#b3c4de" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M21 11l-4-1.5M17.5 15l-4-1.2M14.5 18.5l-3.2-.8" stroke="#c8d8ed" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M9.5 19L5 27.5l5.5-3.5 2.5-3.5-3.5-1.5z" fill="#2b211a" stroke="#120d09" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="6.2" cy="26.2" r="1.1" fill="#4672c9"/>
  </svg>`,
  tintero: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="12" y="5" width="8" height="3.5" rx="1" fill="#c99a52" stroke="#4f330d" stroke-width="1.4"/>
    <rect x="10.5" y="8.5" width="11" height="3.5" rx="1" fill="#2c4478" stroke="#0d1730" stroke-width="1.4"/>
    <path d="M9 12h14l3 5.5v8a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 6 25.5v-8L9 12z" fill="#182b59" stroke="#091229" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M8.5 18h15v7.5h-15V18z" fill="#25438a"/>
    <path d="M10.5 15.5v7.5" stroke="#78abff" stroke-width="2" stroke-linecap="round"/>
    <circle cx="19.5" cy="21" r="1.5" fill="#4c7ee0"/>
  </svg>`,
  vaso: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M7 6h18l-2.6 21H9.6L7 6z" fill="#de2a7e" stroke="#590d31" stroke-width="1.6" stroke-linejoin="round"/>
    <rect x="6" y="4.5" width="20" height="3.2" rx="1.2" fill="#ffe86e" stroke="#6b4b08" stroke-width="1.3"/>
    <path d="M8 12.5h16l-.5 4H8.5l-.5-4z" fill="#ffd43b"/>
    <path d="M8.8 18.8h14.4l-.5 3.6H9.3l-.5-3.6z" fill="#45deff"/>
    <path d="M11 9.5l1.2 14.5" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
  </svg>`,
  garfio: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M16 18V12.5c0-5 3.5-7.5 6.8-7.5 2.6 0 4.2 1.8 4.2 4.2 0 2.6-2 4.3-4.6 4.1l1.2-2.4c.9-.1 1.4-.7 1.4-1.6 0-1-.7-1.7-1.9-1.7-2 0-3.7 1.5-3.7 4.9V18H16z" fill="#dce8f5" stroke="#2c3c4f" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17.5 10.5c.8-2 2.4-3.3 4.5-3.4" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/>
    <rect x="8.5" y="18" width="15" height="9.5" rx="2.5" fill="#7d4821" stroke="#361c09" stroke-width="1.6"/>
    <rect x="10.5" y="20" width="11" height="5.5" rx="1" fill="#a86330"/>
    <circle cx="12.5" cy="22.8" r="1" fill="#ffd95c"/><circle cx="19.5" cy="22.8" r="1" fill="#ffd95c"/>
  </svg>`,
  garfio_grog: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M16 18V12.5c0-5 3.5-7.5 6.8-7.5 2.6 0 4.2 1.8 4.2 4.2 0 2.6-2 4.3-4.6 4.1l1.2-2.4c.9-.1 1.4-.7 1.4-1.6 0-1-.7-1.7-1.9-1.7-2 0-3.7 1.5-3.7 4.9V18H16z" fill="#dce8f5" stroke="#2c3c4f" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M10.5 14.5c0-3 3-5.2 6.8-5.2 3.8 0 6.7 2.2 6.7 5.2 0 2.5-2.6 4-6.7 4-4.1 0-6.8-1.5-6.8-4z" fill="#46ff46" stroke="#116611" stroke-width="1.4"/>
    <circle cx="14.5" cy="12" r="2" fill="#c9ffb3"/><circle cx="20" cy="13.5" r="1.4" fill="#b0ff99"/>
    <circle cx="25" cy="18" r="1.8" fill="#52ff52" stroke="#126612" stroke-width="0.9"/>
    <rect x="8.5" y="18.5" width="15" height="9" rx="2.5" fill="#7d4821" stroke="#361c09" stroke-width="1.6"/>
    <rect x="10.5" y="20.5" width="11" height="5" rx="1" fill="#a86330"/>
  </svg>`,
  radiocassete: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M9 10V6.5A1.5 1.5 0 0 1 10.5 5h11A1.5 1.5 0 0 1 23 6.5V10" stroke="#9aa7b8" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="3" y="10" width="26" height="16.5" rx="2" fill="#2c3442" stroke="#0d1117" stroke-width="1.6"/>
    <rect x="4.5" y="11.5" width="23" height="3" fill="#465266"/>
    <rect x="11" y="12" width="10" height="2" rx="0.5" fill="#ffe055"/>
    <circle cx="8.5" cy="20" r="4.2" fill="#151921" stroke="#6f7e94" stroke-width="1.4"/>
    <circle cx="8.5" cy="20" r="1.6" fill="#465266"/>
    <circle cx="23.5" cy="20" r="4.2" fill="#151921" stroke="#6f7e94" stroke-width="1.4"/>
    <circle cx="23.5" cy="20" r="1.6" fill="#465266"/>
    <rect x="13.5" y="16.5" width="5" height="7" rx="1" fill="#12161f" stroke="#5b6980" stroke-width="1"/>
    <rect x="14.5" y="18.5" width="3" height="2.6" fill="#ff4242"/>
  </svg>`,
  llave_calavera: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M4.5 14c0-4 2.7-6.5 6.2-6.5s6.2 2.5 6.2 6.5c0 2.3-1.2 4-2.5 4.8v2.2H7v-2.2C5.7 18 4.5 16.3 4.5 14z" fill="#f5ede0" stroke="#3d3326" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="8.6" cy="14" r="1.6" fill="#141414"/><circle cx="12.8" cy="14" r="1.6" fill="#141414"/>
    <path d="M10.7 16l-.8 1.5h1.6L10.7 16zM8.8 19v2M10.7 19v2M12.6 19v2" stroke="#3d3326" stroke-width="1.1"/>
    <path d="M16.5 14h11.5a1.5 1.5 0 0 1 0 3h-2v4.5h-2.8V17h-2v3.5h-2.5V17h-2.2v-3z" fill="#f5c956" stroke="#543308" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  marioneta_chico: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M9 4h14M16 2v4" stroke="#a66c32" stroke-width="2" stroke-linecap="round"/>
    <path d="M11 4v6M21 4v6" stroke="#c8d6e5" stroke-width="0.9" stroke-dasharray="1.5 1.5"/>
    <path d="M9.5 10.5h13l-1.5-3h-10l-1.5 3z" fill="#2e6b3a" stroke="#133319" stroke-width="1.3"/>
    <circle cx="16" cy="13.5" r="3.8" fill="#f2c19b" stroke="#573118" stroke-width="1.3"/>
    <path d="M13.5 15.2c1.2 1.2 3.8 1.2 5 0" stroke="#3b2111" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M10 18h12l2 8H8l2-8z" fill="#b82323" stroke="#4d0d0d" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="13.5" y="18" width="5" height="8" fill="#255430"/>
    <rect x="12" y="21.5" width="8" height="2" fill="#ffd859"/>
  </svg>`,
  marioneta_chica: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M9 4h14M16 2v4" stroke="#a66c32" stroke-width="2" stroke-linecap="round"/>
    <path d="M11 4v6M21 4v6" stroke="#c8d6e5" stroke-width="0.9" stroke-dasharray="1.5 1.5"/>
    <path d="M10.5 14c0-3.5 2.4-6 5.5-6s5.5 2.5 5.5 6v4h-11v-4z" fill="#b83c18" stroke="#4d1607" stroke-width="1.3"/>
    <circle cx="16" cy="13.5" r="3.6" fill="#f5c6a3" stroke="#573118" stroke-width="1.2"/>
    <circle cx="14.7" cy="13.2" r="0.8" fill="#1e6b3a"/><circle cx="17.3" cy="13.2" r="0.8" fill="#1e6b3a"/>
    <path d="M11 18h10l2.2 9H8.8L11 18z" fill="#325c36" stroke="#152b17" stroke-width="1.4" stroke-linejoin="round"/>
    <rect x="13.5" y="19" width="5" height="8" fill="#f0dcb8"/>
    <path d="M14 19.5h4l-.6 4h-2.8l-.6-4z" fill="#9c5c26"/>
  </svg>`,
  bandera_pollo: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="4" y="4" width="3" height="24" rx="1.2" fill="#8f5a2b" stroke="#2c1708" stroke-width="1.2"/>
    <circle cx="5.5" cy="4" r="2.2" fill="#f5cb4c" stroke="#573706" stroke-width="1"/>
    <path d="M7 6h22l-3.2 5L29 16l-3.2 5L29 24H7V6z" fill="#232328" stroke="#0d0d10" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M12.5 11.5l10 7.5M22.5 11.5l-10 7.5" stroke="#ece4c8" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="17.5" cy="16.5" rx="3.4" ry="3.2" fill="#ffd42a" stroke="#1c1208" stroke-width="1"/>
    <rect x="16.4" y="10.2" width="2.2" height="4.2" rx="1" fill="#ffd42a" stroke="#1c1208" stroke-width="0.9"/>
    <circle cx="17.5" cy="9.6" r="2.1" fill="#ffd42a" stroke="#1c1208" stroke-width="0.9"/>
    <circle cx="17.5" cy="7.2" r="1.2" fill="#e22e24"/>
    <polygon points="19.2,9.2 22.4,9.8 19.4,10.8" fill="#f47e18"/>
    <circle cx="18.1" cy="9.2" r="0.8" fill="#ffffff"/>
    <circle cx="18.3" cy="9.2" r="0.4" fill="#111111"/>
    <rect x="15.8" y="13.2" width="3.4" height="1.2" rx="0.4" fill="#e22e24"/>
  </svg>`,
  doblon: `<svg viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="16" r="11.5" fill="#d99a1e" stroke="#593506" stroke-width="1.8"/>
    <circle cx="16" cy="16" r="8.5" fill="#ffe161" stroke="#b5770d" stroke-width="1.4"/>
    <path d="M16 10.5v11M11 16h10" stroke="#9e6208" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="12" cy="12" r="1.2" fill="#b5770d"/><circle cx="20" cy="12" r="1.2" fill="#b5770d"/>
    <circle cx="12" cy="20" r="1.2" fill="#b5770d"/><circle cx="20" cy="20" r="1.2" fill="#b5770d"/>
  </svg>`,
  panuelo: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M5 10c4-2.5 8-2 11 0 3-2 7-2.5 11 0l-2 13c-3.5-2-6.5-1.5-9 1-2.5-2.5-5.5-3-9-1L5 10z" fill="#eef9ff" stroke="#3c7399" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M16 10v14" stroke="#b8e3fa" stroke-width="1.4"/>
    <path d="M11.5 14.5c0 0-2 2.4-2 3.8a2 2 0 0 0 4 0c0-1.4-2-3.8-2-3.8z" fill="#4cc8ff"/>
    <path d="M21 13.5c0 0-1.7 2-1.7 3.2a1.7 1.7 0 0 0 3.4 0c0-1.2-1.7-3.2-1.7-3.2z" fill="#2aaef2"/>
    <path d="M16.5 23.5c0 0-1.8 2.2-1.8 3.5a1.8 1.8 0 0 0 3.6 0c0-1.3-1.8-3.5-1.8-3.5z" fill="#4cc8ff"/>
  </svg>`,
  espada_madera: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M26.5 4.5l1 5-13.5 13.5-4-4L23.5 5.5l3-1z" fill="#d99a4e" stroke="#47270a" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M25.5 6.5l-12.5 12.5" stroke="#f7d397" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M11 16.5l4.5 4.5" stroke="#8f5522" stroke-width="1.2"/>
    <path d="M8.5 15.5l8 8-2.2 2.2-8-8 2.2-2.2z" fill="#7d441b" stroke="#331906" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M9.5 22.5l-4.2 4.2" stroke="#c92e2e" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M9.5 22.5l-4.2 4.2" stroke="#520e0e" stroke-width="1.2" stroke-dasharray="1.6 1.6"/>
    <circle cx="5" cy="27" r="2.3" fill="#f5c84c" stroke="#543308" stroke-width="1.3"/>
  </svg>`,
  boina: `<svg viewBox="0 0 32 32" fill="none">
    <ellipse cx="16" cy="18.5" rx="12" ry="6.8" fill="#1e2430" stroke="#0c0f14" stroke-width="1.8"/>
    <path d="M5.5 17.5C6.5 12.2 11 9.5 16.8 9.5c5.8 0 10.2 2.8 10.2 7.5 0 3-4.6 5.2-11 5.2S5 20.5 5.5 17.5z" fill="#2d3648" stroke="#0c0f14" stroke-width="1.4"/>
    <path d="M9.5 14c2.2-2.2 6.8-3 10.5-1.8" stroke="#5c6c8a" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M16 9.5l.6-3.2" stroke="#0c0f14" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="16.8" cy="5.8" r="1.5" fill="#1e2430" stroke="#0c0f14" stroke-width="1"/>
  </svg>`,
  cinta_temazos: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="3" y="7" width="26" height="18" rx="2.5" fill="#242936" stroke="#0c0e14" stroke-width="1.8"/>
    <rect x="5" y="9" width="22" height="9.5" rx="1.2" fill="#f5c84c" stroke="#6b4b08" stroke-width="1.2"/>
    <rect x="7.5" y="11.2" width="17" height="5.2" rx="1" fill="#1e2430"/>
    <circle cx="11.2" cy="13.8" r="1.8" fill="#f0f4f8"/>
    <circle cx="20.8" cy="13.8" r="1.8" fill="#f0f4f8"/>
    <path d="M13 13.8h6" stroke="#8aa0b8" stroke-width="1.2"/>
    <path d="M8 25l1.5-3.5h13L24 25H8z" fill="#3a4358" stroke="#0c0e14" stroke-width="1.2"/>
    <circle cx="11" cy="23.2" r="0.9" fill="#ffe87a"/>
    <circle cx="21" cy="23.2" r="0.9" fill="#ffe87a"/>
  </svg>`,
  abrelatas_garfios: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M7 24l11-11" stroke="#b8c6d4" stroke-width="4" stroke-linecap="round"/>
    <path d="M7 24l11-11" stroke="#3c4959" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M16 12l6.5-6.5c1.5-1.5 4.2-.8 4.8 1.2l-3.5 1.2 1.2 3.5c-1.8 1-4 .8-5.5-.5L16 12z" fill="#dce8f5" stroke="#2c3a4a" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="20.5" cy="12.5" r="2.2" fill="#f5c84c" stroke="#543308" stroke-width="1.2"/>
    <path d="M5 26l4-4" stroke="#d43528" stroke-width="5.2" stroke-linecap="round"/>
    <path d="M5 26l4-4" stroke="#ff7a66" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="4.8" cy="26.2" r="1.2" fill="#590c0c"/>
  </svg>`,
  sazonador_lechugas: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="11" y="4" width="10" height="4.5" rx="1.5" fill="#d9a536" stroke="#4f3308" stroke-width="1.4"/>
    <path d="M12.5 5.6h7" stroke="#fff0a6" stroke-width="1.2" stroke-linecap="round"/>
    <rect x="8.5" y="8.5" width="15" height="19.5" rx="3.2" fill="#46a846" stroke="#184718" stroke-width="1.6"/>
    <rect x="10.2" y="13.5" width="11.6" height="9.2" rx="1.2" fill="#f7f2dc" stroke="#366626" stroke-width="1.1"/>
    <circle cx="16" cy="18.1" r="2.7" fill="#6cd44a" stroke="#245c17" stroke-width="1"/>
    <path d="M13 10.5v1.5M16 10.5v1.5M19 10.5v1.5" stroke="#c8ff9e" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,
  birrete_estudiante: `<svg viewBox="0 0 32 32" fill="none">
    <path d="M16 6L3 13l13 7 13-7L16 6z" fill="#1e2433" stroke="#0a0d14" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M8.5 16v5.5c0 2.5 3.4 4.5 7.5 4.5s7.5-2 7.5-4.5V16l-7.5 4-7.5-4z" fill="#2c354c" stroke="#0a0d14" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M24 15.2V23" stroke="#ffd84a" stroke-width="2" stroke-linecap="round"/>
    <circle cx="24" cy="24" r="1.9" fill="#ffd84a" stroke="#6b4b08" stroke-width="1"/>
    <path d="M10.5 12.2l5.5-3" stroke="#4a5878" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,
  llave_armario: `<svg viewBox="0 0 32 32" fill="none">
    <circle cx="10" cy="16" r="6.5" fill="#c98e2b" stroke="#4a2e06" stroke-width="1.7"/>
    <circle cx="10" cy="16" r="2.8" fill="#0d1b2c" stroke="#4a2e06" stroke-width="1.3"/>
    <path d="M16.2 14h12a1.5 1.5 0 0 1 0 3h-2.2v4.8h-2.8V17h-2.2v3.6h-2.6V17h-2.2v-3z" fill="#f7cc54" stroke="#4a2e06" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M17.5 15.2h9.5" stroke="#fff4b8" stroke-width="1.2" stroke-linecap="round"/>
  </svg>`,
  botella_ron: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="13" y="3" width="6" height="4" rx="1" fill="#c98e4b" stroke="#4a2b0d" stroke-width="1.2"/>
    <path d="M13 7h6v5l4.5 5.5v9.5a2.5 2.5 0 0 1-2.5 2.5H11a2.5 2.5 0 0 1-2.5-2.5v-9.5L13 12V7z" fill="#1e5e32" stroke="#0c2614" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M10.5 19h11v6.5h-11V19z" fill="#f5e7c4" stroke="#5c401b" stroke-width="1"/>
    <path d="M12.5 21.5h7M13.5 23.8h5" stroke="#b81d24" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M11 16.5l2.5-3.2V9" stroke="#85e0a3" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
    <rect x="12.5" y="7" width="7" height="2" fill="#b81d24"/>
  </svg>`,
  pelota_futbol: `<svg viewBox="0 0 32 32" fill="none">
    <defs>
      <radialGradient id="ballGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="68%" stop-color="#e4e8ef"/>
        <stop offset="100%" stop-color="#9ca6b8"/>
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="12.5" fill="url(#ballGrad)" stroke="#1b2230" stroke-width="1.6"/>
    <polygon points="16,10.8 20.8,14.3 19,19.9 13,19.9 11.2,14.3" fill="#1d2430"/>
    <path d="M16 10.8V4.2M20.8 14.3l5.7-2.4M19 19.9l3.6 4.9M13 19.9l-3.6 4.9M11.2 14.3l-5.7-2.4" stroke="#1d2430" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M12.5 5.2L16 3.5l3.5 1.7-1.2 2.4h-4.6z" fill="#1d2430"/>
    <path d="M25.2 9.4l2.2 3.3-1.6 3.2-2.2-1.8z" fill="#1d2430"/>
    <path d="M6.8 9.4L4.6 12.7l1.6 3.2 2.2-1.8z" fill="#1d2430"/>
    <path d="M21 26.8l3.2-2-1.4-2.5-2.6 1.5z" fill="#1d2430"/>
    <path d="M11 26.8l-3.2-2 1.4-2.5 2.6 1.5z" fill="#1d2430"/>
    <ellipse cx="12.2" cy="10.2" rx="3.1" ry="1.8" transform="rotate(-28 12.2 10.2)" fill="#ffffff" opacity="0.72"/>
  </svg>`,
  camara_fotos: `<svg viewBox="0 0 32 32" fill="none">
    <rect x="6" y="7" width="5" height="3.2" rx="1" fill="#ffe047" stroke="#261408" stroke-width="1.2"/>
    <rect x="12" y="6" width="8" height="4" rx="1.2" fill="#3fa9f5" stroke="#122b44" stroke-width="1.2"/>
    <rect x="14" y="7.1" width="4" height="1.9" rx="0.6" fill="#fff6b8"/>
    <rect x="3.5" y="10" width="25" height="16" rx="3.5" fill="#e63946" stroke="#2b1014" stroke-width="1.6"/>
    <rect x="3.5" y="14.5" width="25" height="7" fill="#3fa9f5"/>
    <rect x="3.5" y="14.5" width="25" height="1" fill="#ffffff" opacity="0.45"/>
    <circle cx="16" cy="18" r="6" fill="#ffe047" stroke="#2b1014" stroke-width="1.4"/>
    <circle cx="16" cy="18" r="4" fill="#1b3a5c" stroke="#101f30" stroke-width="1.2"/>
    <circle cx="14.6" cy="16.6" r="1.4" fill="#a8e8ff" opacity="0.9"/>
    <circle cx="24" cy="12.5" r="1.5" fill="#fff4b8" stroke="#2b1014" stroke-width="0.9"/>
    <circle cx="7.5" cy="12.5" r="1.1" fill="#2b1014"/>
  </svg>`,
  jarra_pony: `<img src="./assets/images/sprites/jarra_pony.png" alt="Jarra El Pony Pisador" style="width:28px;height:28px;object-fit:contain;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,0.45));">`,
  laud_pony: `<img src="./assets/images/sprites/laud_pony.png" alt="Laúd El Pony Pisador" style="width:28px;height:28px;object-fit:contain;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,0.45));">`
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
const JARRA_PONY_URL = "https://www.youtube.com/watch?v=2O4Y108MUcg";
