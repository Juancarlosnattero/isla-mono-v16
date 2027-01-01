/* =========================================================
   DIÁLOGOS DE PROTAGONISTAS, PRIMEROS PLANOS HD Y MENÚS
   ========================================================= */

function nextDeafReply() {
  const idx = state.flags.questionsAsked % DEAF_REPLIES.length;
  state.flags.questionsAsked++;
  return DEAF_REPLIES[idx];
}

function buildDialogueOptions() {
  if (state.activeId === "male") {
    return [
      {
        label: "¿Es verdad que el Capitán LeChuck usa peluquín?",
        action() {
          runPourataExchange("¿Es verdad que el Capitán LeChuck usa peluquín?", nextDeafReply(), false);
        }
      },
      {
        label: "¿Por qué tienes un pulpo invisible en el hombro?",
        action() {
          runPourataExchange("¿Por qué tienes un pulpo invisible en el hombro?", nextDeafReply(), false);
        }
      },
      {
        label: "¿Me prestas un doblón para el parquímetro del galeón?",
        action() {
          runPourataExchange("¿Me prestas un doblón para el parquímetro del galeón?", nextDeafReply(), false);
        }
      },
      {
        label: "¡QUE SI ME OYES BIEN! (Gritar más fuerte)",
        action() {
          runPourataExchange("¡QUE SI ME OYES BIEN! ¡HOLA!", "¿Qué?", false);
        }
      },
      {
        label: "A cascarla",
        action() {
          runPourataExchange("A cascarla", "¿Qué? ¡Pues a cascarla tú también!", true);
        }
      }
    ];
  }

  return [
    {
      label: "¿De verdad no sueltas ese pollo de goma ni para dormir?",
      action() {
        runPourataExchange(
          "¿De verdad no sueltas ese pollo de goma ni para dormir?",
          "¡Jamás! Es un pollo de goma táctico de alta precisión.",
          false,
          null,
          () => SFX.chicken()
        );
      }
    },
    {
      label: "¿Por qué lloras cada cinco minutos en mi cubierta?",
      action() {
        runPourataExchange(
          "¿Por qué lloras cada cinco minutos en mi cubierta?",
          "¡No lloro! Es la brisa salada del Caribe... y mi alma sensible.",
          false
        );
      }
    },
    {
      label: "¿Sabes qué hay bajando por las escaleras de la izquierda?",
      action() {
        runPourataExchange(
          "¿Sabes qué hay bajando por las escaleras de la izquierda?",
          "El camarote del capitán... ¡y dicen que algo muy valioso se esconde en el barril!",
          false
        );
      }
    },
    {
      label: "¿Puedes dejar de susurrar? ¡Con el viento no se te oye!",
      action() {
        runPourataExchange(
          "¿Puedes dejar de susurrar? ¡Con el viento no se te oye!",
          "¡Si te grito a pleno pulmón! ¿Ahora sí me oyes?",
          false
        );
      }
    },
    {
      label: "A cascarla",
      action() {
        runPourataExchange("A cascarla", "¡A la orden, capitana! ¡Pollo en ristre!", true);
      }
    }
  ];
}

function openDialogue() {
  if (state.isBusy) return;
  cancelSequence();
  const active = getActiveChar();
  const other = getFollowerChar();
  active.facing = other.x >= active.x ? 1 : -1;
  other.facing = active.x >= other.x ? 1 : -1;
  other.moving = false;
  other.speedCur = 0;

  // Primer plano HD real (con zoom) del protagonista con el que hablamos
  activeCloseupNpc = other.id; // "female" | "male"
  pourataNameplate.textContent = CLOSEUP_PROFILES[state.wearingBatSuits ? (activeCloseupNpc === "female" ? "female_robin" : (activeCloseupNpc === "male" ? "male_batman" : activeCloseupNpc)) : activeCloseupNpc].nameplate;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());

  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";
  buildDialogueOptions().forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      opt.action();
    });
    dialogueMenu.appendChild(btn);
  });
  dialogueMenu.style.display = "flex";
  const talkHdr = state.activeId === "female" ? `<span class="verb-word">Insultar</span> a` : `<span class="verb-word">Hablar</span> con`;
  statusLine.innerHTML = `${talkHdr} ${other.name}`;
}

function closeDialogue(keepPourataOverlay = false) {
  // No cambiar ni cerrar la pantalla de diálogo mientras el personaje está hablando
  if (pourataTalking && !keepPourataOverlay) return;
  state.dialogueOpen = false;
  dialogueMenu.style.display = "none";
  if (!keepPourataOverlay) {
    closePourataOverlay();
  }
  updateStatus("");
}

/* =========================================================
   14b. DIÁLOGOS EN PRIMER PLANO HD ANIMADO (POURATA Y PIRATA GARRAPATA)
   ========================================================= */
let pourataTalking = false;
let pourataSkipResolve = null;
let pourataTimer = null;
let activeCloseupNpc = "pourata"; // "pourata" | "garrapata"

const CLOSEUP_PROFILES = {
  pourata: {
    imageKey: "pourataCloseup",
    nameplate: "☠ Pourata",
    alignY: 0.22,
    hasGlasses: true,
    openSmile: true,
    mouthX: 0.522,
    mouthY: 0.334,
    mouthClipTop: 0.314,
    mouthRx: 0.036,
    jawCenterY: 0.368,
    jawRx: 0.052,
    jawRy: 0.038,
    jawPatchX: 0.468,
    jawPatchY: 0.332,
    jawPatchW: 0.112,
    jawPatchH: 0.072,
    eyes: [
      { x: 0.491, y: 0.237, rx: 0.0155, ry: 0.0085 },
      { x: 0.554, y: 0.240, rx: 0.0155, ry: 0.0085 }
    ],
    lidColor: "rgba(196, 144, 118, 0.96)",
    lidHighlight: "rgba(228, 182, 152, 0.48)",
    lanterns: [
      { x: 0.095, y: 0.215, p: 0.3 },
      { x: 0.920, y: 0.215, p: 2.1 }
    ]
  },
  garrapata: {
    imageKey: "garrapataCloseup",
    nameplate: "☠ Pirata Garrapata",
    alignY: 0.18,
    mouthX: 0.640,
    mouthY: 0.376,
    mouthClipTop: 0.366,
    mouthRx: 0.029,
    jawCenterY: 0.412,
    jawRx: 0.048,
    jawRy: 0.042,
    jawPatchX: 0.592,
    jawPatchY: 0.376,
    jawPatchW: 0.096,
    jawPatchH: 0.088,
    eyes: [
      { x: 0.614, y: 0.253, rx: 0.018, ry: 0.013 },
      { x: 0.680, y: 0.267, rx: 0.018, ry: 0.013 }
    ],
    lidColor: "rgba(182, 126, 98, 0.92)",
    lanterns: [
      { x: 0.360, y: 0.329, p: 0.6 },
      { x: 0.728, y: 0.338, p: 2.4 }
    ]
  },
  garrapataStanding: {
    imageKey: "garrapataStandingCloseup",
    nameplate: "☠ Pirata Garrapata",
    alignY: 0.20,
    mouthX: 0.500,
    mouthY: 0.415,
    mouthClipTop: 0.402,
    mouthRx: 0.028,
    jawCenterY: 0.450,
    jawRx: 0.048,
    jawRy: 0.044,
    jawPatchX: 0.452,
    jawPatchY: 0.413,
    jawPatchW: 0.096,
    jawPatchH: 0.086,
    eyes: [
      { x: 0.466, y: 0.295, rx: 0.017, ry: 0.012 },
      { x: 0.534, y: 0.295, rx: 0.017, ry: 0.012 }
    ],
    lidColor: "rgba(182, 126, 98, 0.92)",
    lanterns: [
      { x: 0.361, y: 0.326, p: 0.5 },
      { x: 0.729, y: 0.336, p: 2.2 }
    ]
  },
  female: {
    imageKey: "femaleCloseup",
    nameplate: "☠ Pirata",
    alignY: 0.25,
    softLid: true,
    openSmile: true,
    mouthX: 0.506,
    mouthY: 0.524,
    mouthClipTop: 0.502,
    mouthRx: 0.036,
    jawCenterY: 0.562,
    jawRx: 0.058,
    jawRy: 0.048,
    jawPatchX: 0.446,
    jawPatchY: 0.522,
    jawPatchW: 0.120,
    jawPatchH: 0.088,
    eyes: [
      { x: 0.469, y: 0.377, rx: 0.0175, ry: 0.0105 }
    ],
    lidColor: "rgba(212, 156, 128, 0.96)",
    lidHighlight: "rgba(238, 192, 166, 0.48)",
    lanterns: []
  },
  female_robin: {
    imageKey: "femaleRobinCloseup",
    nameplate: "★ Pirata (Robin)",
    alignY: 0.22,
    softLid: true,
    openSmile: true,
    mouthX: 0.496,
    mouthY: 0.522,
    mouthClipTop: 0.488,
    mouthRx: 0.042,
    jawCenterY: 0.570,
    jawRx: 0.064,
    jawRy: 0.054,
    jawPatchX: 0.430,
    jawPatchY: 0.520,
    jawPatchW: 0.132,
    jawPatchH: 0.095,
    eyes: [
      { x: 0.448, y: 0.309, rx: 0.024, ry: 0.015 },
      { x: 0.562, y: 0.320, rx: 0.023, ry: 0.015 }
    ],
    lidColor: "rgba(212, 156, 128, 0.96)",
    lidHighlight: "rgba(238, 192, 166, 0.48)",
    lanterns: []
  },
  male: {
    imageKey: "maleCloseup",
    nameplate: "☠ Capitán",
    alignY: 0.25,
    softLid: true,
    mouthX: 0.502,
    mouthY: 0.434,
    mouthClipTop: 0.422,
    mouthRx: 0.034,
    jawCenterY: 0.468,
    jawRx: 0.058,
    jawRy: 0.048,
    jawPatchX: 0.444,
    jawPatchY: 0.434,
    jawPatchW: 0.118,
    jawPatchH: 0.100,
    eyes: [
      { x: 0.475, y: 0.343, rx: 0.016, ry: 0.0105 },
      { x: 0.530, y: 0.341, rx: 0.016, ry: 0.0105 }
    ],
    lidColor: "rgba(196, 144, 118, 0.96)",
    lidHighlight: "rgba(228, 184, 156, 0.48)",
    lanterns: []
  },
  male_batman: {
    imageKey: "maleBatmanCloseup",
    nameplate: "★ Capitán (Batman)",
    alignY: 0.14,
    softLid: true,
    mouthX: 0.496,
    mouthY: 0.340,
    mouthClipTop: 0.320,
    mouthRx: 0.026,
    jawCenterY: 0.376,
    jawRx: 0.045,
    jawRy: 0.040,
    jawPatchX: 0.451,
    jawPatchY: 0.336,
    jawPatchW: 0.090,
    jawPatchH: 0.078,
    eyes: [
      { x: 0.468, y: 0.236, rx: 0.015, ry: 0.010 },
      { x: 0.525, y: 0.236, rx: 0.015, ry: 0.010 }
    ],
    lidColor: "rgba(196, 142, 116, 0.94)",
    lidHighlight: "rgba(226, 178, 152, 0.42)",
    lanterns: []
  },
  cerveza: {
    imageKey: "cervezaCloseup",
    nameplate: "⚓ Grumetillo cervecero",
    alignY: 0.20,
    softLid: true,
    mouthX: 0.502,
    mouthY: 0.515,
    mouthClipTop: 0.496,
    mouthRx: 0.044,
    jawCenterY: 0.568,
    jawRx: 0.075,
    jawRy: 0.064,
    jawPatchX: 0.424,
    jawPatchY: 0.515,
    jawPatchW: 0.156,
    jawPatchH: 0.134,
    eyes: [
      { x: 0.452, y: 0.368, rx: 0.023, ry: 0.0125 },
      { x: 0.538, y: 0.356, rx: 0.023, ry: 0.0125 }
    ],
    lidColor: "rgba(190, 134, 102, 0.96)",
    lidHighlight: "rgba(222, 174, 142, 0.48)",
    lanterns: [
      { x: 0.242, y: 0.310, p: 0.4 },
      { x: 0.840, y: 0.245, p: 2.1 }
    ]
  },
  lechuga: {
    imageKey: "lechugaCloseup",
    nameplate: "⚓ Grumetillo de la lechuga",
    alignY: 0.18,
    softLid: true,
    mouthX: 0.509,
    mouthY: 0.399,
    mouthClipTop: 0.382,
    mouthRx: 0.039,
    jawCenterY: 0.440,
    jawRx: 0.064,
    jawRy: 0.054,
    jawPatchX: 0.443,
    jawPatchY: 0.399,
    jawPatchW: 0.132,
    jawPatchH: 0.112,
    eyes: [
      { x: 0.480, y: 0.288, rx: 0.0195, ry: 0.0108 },
      { x: 0.542, y: 0.295, rx: 0.0195, ry: 0.0108 }
    ],
    lidColor: "rgba(202, 148, 118, 0.96)",
    lidHighlight: "rgba(232, 184, 154, 0.48)",
    lanterns: [
      { x: 0.236, y: 0.205, p: 0.8 },
      { x: 0.810, y: 0.238, p: 2.4 }
    ]
  },
  paco: {
    imageKey: "pacoCloseup",
    nameplate: "☠ Pirata Paco",
    alignY: 0.16,
    mouthX: 0.510,
    mouthY: 0.378,
    mouthClipTop: 0.354,
    mouthRx: 0.036,
    jawCenterY: 0.422,
    jawRx: 0.056,
    jawRy: 0.048,
    jawPatchX: 0.454,
    jawPatchY: 0.382,
    jawPatchW: 0.112,
    jawPatchH: 0.095,
    eyes: [
      { x: 0.484, y: 0.264, rx: 0.017, ry: 0.011 },
      { x: 0.542, y: 0.270, rx: 0.017, ry: 0.011 }
    ],
    lidColor: "rgba(206, 152, 122, 0.92)",
    lanterns: []
  },
  piratux: {
    imageKey: "piratuxCloseup",
    nameplate: "☠ PiraTux",
    alignY: 0.14,
    mouthX: 0.506,
    mouthY: 0.252,
    mouthClipTop: 0.232,
    mouthRx: 0.032,
    jawCenterY: 0.292,
    jawRx: 0.052,
    jawRy: 0.044,
    jawPatchX: 0.454,
    jawPatchY: 0.256,
    jawPatchW: 0.104,
    jawPatchH: 0.088,
    eyes: [
      { x: 0.491, y: 0.186, rx: 0.013, ry: 0.008 },
      { x: 0.533, y: 0.181, rx: 0.013, ry: 0.008 }
    ],
    lidColor: "rgba(202, 150, 122, 0.92)",
    lanterns: [
      { x: 0.175, y: 0.305, p: 0.6 },
      { x: 0.678, y: 0.345, p: 2.1 }
    ]
  }
};

let pourataSpeaking = false;
let pourataSpeechText = "";
let pourataSpeakStart = 0;
let pourataMouthOpen = 0;
let pourataMouthVel = 0;
let pourataMouthWide = 0;
let pourataMouthRound = 0;
let pourataBrowLift = 0;
let pourataNodSmooth = 0;
let pourataBlinkTimer = 2.1;
let pourataBlinkPhase = -1; // -1 = ojos abiertos; 0..1 = curva asimétrica humana de parpadeo
let pourataBlinkDur = 0.175;
let pourataDoubleBlinkQueued = false;

// Curva prosódica realista por visemas españoles (apertura + anchura/sonrisa + redondeo + pausa respiratoria)
function computeVisemeFromText(text, elapsedSec) {
  if (!text) return { open: 0, wide: 0, round: 0, brow: 0 };
  const rate = 9.4; // sílabas/letras por segundo conversacionales
  const pos = elapsedSec * rate;
  const idx = Math.floor(pos);
  if (idx >= text.length + 1) return { open: 0, wide: 0, round: 0, brow: 0 };
  const ch = (text[Math.min(idx, text.length - 1)] || " ").toLowerCase();
  const nextCh = (text[Math.min(idx + 1, text.length - 1)] || " ").toLowerCase();
  const frac = pos - idx;

  const charViseme = (c) => {
    if ("aáàä".includes(c)) return { open: 0.84, wide: 0.36, round: 0.12, brow: 0.55 };
    if ("eéèë".includes(c)) return { open: 0.58, wide: 0.86, round: 0.0, brow: 0.48 };
    if ("iíìï".includes(c)) return { open: 0.36, wide: 0.92, round: 0.0, brow: 0.42 };
    if ("oóòö".includes(c)) return { open: 0.66, wide: 0.0, round: 0.88, brow: 0.50 };
    if ("uúùü".includes(c)) return { open: 0.40, wide: 0.0, round: 0.96, brow: 0.34 };
    if ("mbp".includes(c)) return { open: 0.02, wide: 0.05, round: 0.18, brow: 0.18 };
    if ("fv".includes(c)) return { open: 0.14, wide: 0.38, round: 0.05, brow: 0.22 };
    if (".,;:¡!¿?…-".includes(c)) return { open: 0.02, wide: 0.04, round: 0.04, brow: 0.10 };
    if (c === " ") return { open: 0.10, wide: 0.12, round: 0.08, brow: 0.20 };
    return { open: 0.28, wide: 0.34, round: 0.14, brow: 0.28 };
  };

  const v0 = charViseme(ch);
  const v1 = charViseme(nextCh);
  const smoothT = 0.5 - 0.5 * Math.cos(frac * Math.PI);
  // Modulación silábica orgánica (dos armónicos desfasados para evitar repetición mecánica)
  const syll = 0.78 + 0.16 * Math.sin(elapsedSec * 14.5) + 0.06 * Math.cos(elapsedSec * 6.3);
  const exclamBoost = (text.includes("!") || text.includes("?")) ? 1.12 : 1.0;

  return {
    open: Math.max(0, Math.min(0.92, (v0.open * (1 - smoothT) + v1.open * smoothT) * syll)),
    wide: Math.max(0, Math.min(1, v0.wide * (1 - smoothT) + v1.wide * smoothT)),
    round: Math.max(0, Math.min(1, v0.round * (1 - smoothT) + v1.round * smoothT)),
    brow: Math.max(0, Math.min(1, (v0.brow * (1 - smoothT) + v1.brow * smoothT) * exclamBoost))
  };
}

function renderPourataCloseup(dt, now) {
  const profKey = state.wearingBatSuits
    ? (activeCloseupNpc === "female" ? "female_robin" : (activeCloseupNpc === "male" ? "male_batman" : activeCloseupNpc))
    : activeCloseupNpc;
  const prof = CLOSEUP_PROFILES[profKey] || CLOSEUP_PROFILES.pourata;
  const img = images[prof.imageKey];
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const cw = pourataCanvas.width;
  const ch = pourataCanvas.height;
  const t = now * 0.001;

  // 0a. Parpadeo humano asimétrico (cierre rápido ~30%, breve pausa, apertura suave ~60%, doble parpadeo ocasional)
  if (pourataBlinkPhase < 0) {
    pourataBlinkTimer -= dt;
    if (pourataBlinkTimer <= 0) {
      pourataBlinkPhase = 0;
      pourataBlinkDur = 0.155 + Math.random() * 0.045;
      if (pourataDoubleBlinkQueued) {
        pourataDoubleBlinkQueued = false;
        pourataBlinkTimer = 2.6 + Math.random() * 2.8;
      } else if (Math.random() < 0.18) {
        pourataDoubleBlinkQueued = true;
        pourataBlinkTimer = 0.19 + Math.random() * 0.09;
      } else {
        pourataBlinkTimer = 2.4 + Math.random() * 3.1;
      }
    }
  } else {
    pourataBlinkPhase += dt / pourataBlinkDur;
    if (pourataBlinkPhase >= 1) {
      pourataBlinkPhase = -1;
    }
  }

  let blinkAmt = 0;
  if (pourataBlinkPhase >= 0) {
    const p = pourataBlinkPhase;
    if (p < 0.30) {
      // Descenso rápido natural del párpado superior (cuadrático)
      const u = p / 0.30;
      blinkAmt = 1 - (1 - u) * (1 - u);
    } else if (p < 0.42) {
      // Brevísimo contacto de pestañas
      blinkAmt = 1.0;
    } else {
      // Apertura suave y orgánica (cúbica ease-out)
      const u = (p - 0.42) / 0.58;
      blinkAmt = Math.pow(1 - u, 1.85);
    }
  }

  // 0b. Dinámica elástica de visemas (apertura, sonrisa/anchura, redondeo y micro-elevación de cejas)
  const vis = pourataSpeaking
    ? computeVisemeFromText(pourataSpeechText, (now - pourataSpeakStart) / 1000)
    : { open: 0, wide: 0, round: 0, brow: 0 };

  const springForce = (vis.open - pourataMouthOpen) * 145;
  pourataMouthVel = (pourataMouthVel + springForce * dt) * Math.exp(-14.5 * dt);
  pourataMouthOpen = Math.max(0, Math.min(1, pourataMouthOpen + pourataMouthVel * dt));

  const smoothK = 1 - Math.exp(-15 * dt);
  pourataMouthWide += (vis.wide - pourataMouthWide) * smoothK;
  pourataMouthRound += (vis.round - pourataMouthRound) * smoothK;
  pourataBrowLift += (vis.brow - pourataBrowLift) * (1 - Math.exp(-8.5 * dt));
  const targetNod = pourataSpeaking ? (pourataMouthOpen * 1.65 + Math.sin(t * 2.9) * 0.65) : 0;
  pourataNodSmooth += (targetNod - pourataNodSmooth) * (1 - Math.exp(-7.2 * dt));

  // Encuadre cover + respiración humana orgánica y micro-asentimientos al hablar
  const sc = Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * 1.024;
  const drawW = img.naturalWidth * sc;
  const drawH = img.naturalHeight * sc;
  const baseX = (cw - drawW) * 0.5;
  const baseY = (ch - drawH) * prof.alignY;

  const breathY = Math.sin(t * 1.48) * 1.25 + Math.sin(t * 0.62) * 0.4 + pourataNodSmooth * 1.4;
  const swayX = Math.sin(t * 0.68) * 0.85 + (pourataSpeaking ? Math.sin(t * 1.95) * 0.72 : 0);
  const headTilt = Math.sin(t * 0.58) * 0.0020 + (pourataSpeaking ? Math.sin(t * 1.75) * 0.0038 + pourataMouthWide * 0.0018 : 0);

  const px = (nx) => baseX + nx * drawW;
  const py = (ny) => baseY + ny * drawH;

  pourataCtx.save();
  pourataCtx.clearRect(0, 0, cw, ch);
  pourataCtx.imageSmoothingEnabled = true;
  pourataCtx.imageSmoothingQuality = "high";

  pourataCtx.translate(cw * 0.5 + swayX, ch * 0.56 + breathY);
  pourataCtx.rotate(headTilt);
  pourataCtx.translate(-cw * 0.5, -ch * 0.56);

  // 1. Retrato HD base sin pixelar
  pourataCtx.drawImage(img, baseX, baseY, drawW, drawH);

  // 2. Micro-elevación expresiva de cejas y frente al enfatizar sílabas (no desplaza montura si lleva gafas)
  if (pourataBrowLift > 0.06 && !prof.hasGlasses) {
    const browShift = pourataBrowLift * drawH * 0.0042;
    prof.eyes.forEach((eye) => {
      const bx = px(eye.x);
      const by = py(eye.y) - drawH * eye.ry * 2.15;
      const brx = drawW * eye.rx * 1.32;
      const bry = drawH * eye.ry * 0.95;
      pourataCtx.save();
      pourataCtx.beginPath();
      pourataCtx.ellipse(bx, by - browShift, brx, bry, 0, 0, Math.PI * 2);
      pourataCtx.clip();
      pourataCtx.globalAlpha = Math.min(0.82, pourataBrowLift * 0.95);
      pourataCtx.drawImage(
        img,
        img.naturalWidth * eye.x - brx / sc,
        img.naturalHeight * eye.y - (drawH * eye.ry * 2.15 + bry) / sc,
        (brx * 2) / sc,
        (bry * 2) / sc,
        bx - brx,
        by - bry - browShift,
        brx * 2,
        bry * 2
      );
      pourataCtx.restore();
    });
  }

  // 3. Movimiento natural de labios, mejillas y mentón por visemas
  if (prof.openSmile && pourataMouthOpen > 0.01) {
    // Retrato con sonrisa real abierta (Pourata): conservar los dientes reales intactos y
    // articular suavemente SOLO el labio inferior y el mentón (sin agujero negro ni efecto marioneta).
    const mx = px(prof.mouthX);
    const my = py(prof.mouthY);
    const mRx = drawW * prof.mouthRx;
    const jawAmt = Math.min(1, pourataMouthOpen * 0.85);
    // Desplazamiento vertical sutil y humano (mucho más suave que la antigua marioneta)
    const maxJawDrop = jawAmt * drawH * 0.0046;
    const cornerScaleX = 1 + pourataMouthWide * 0.035 - pourataMouthRound * 0.045;

    // 3a. Sombra interior anatómica muy suave bajo los dientes reales superiores
    const gapH = Math.max(0.8, maxJawDrop * 1.15);
    const gapGrad = pourataCtx.createRadialGradient(mx, my - 0.5, 0.5, mx, my + gapH * 0.4, mRx * 0.92);
    gapGrad.addColorStop(0, `rgba(28, 10, 10, ${(0.58 * jawAmt).toFixed(2)})`);
    gapGrad.addColorStop(0.65, `rgba(52, 20, 18, ${(0.34 * jawAmt).toFixed(2)})`);
    gapGrad.addColorStop(1, "rgba(52, 20, 18, 0)");
    pourataCtx.save();
    pourataCtx.fillStyle = gapGrad;
    pourataCtx.beginPath();
    pourataCtx.ellipse(mx, my + gapH * 0.25, mRx * 0.86 * cornerScaleX, gapH + 1.2, 0, 0, Math.PI * 2);
    pourataCtx.fill();
    pourataCtx.restore();

    // 3b. 24 tiras ultrafinas solapadas del labio inferior al mentón (fundido suave sin cortes ni costuras)
    const strips = 24;
    const srcY0 = img.naturalHeight * prof.jawPatchY;
    const srcH = img.naturalHeight * prof.jawPatchH;
    const dstY0 = py(prof.jawPatchY);
    const dstH = drawH * prof.jawPatchH;
    for (let i = strips - 1; i >= 0; i--) {
      const f0 = i / strips;
      const fm = (i + 0.5) / strips;
      // Máximo en el labio inferior, cae suavemente a 0 antes del cuello/camisa
      const env = Math.pow(Math.cos(fm * Math.PI * 0.5), 1.45);
      const shiftY = maxJawDrop * env;
      const localScaleX = 1 + (cornerScaleX - 1) * env;
      const baseHalfW = drawW * prof.jawPatchW * 0.5 * (0.48 + 0.52 * Math.sin((1 - fm * 0.85) * Math.PI * 0.5));
      const dstHalfW = baseHalfW * localScaleX;
      const srcX = img.naturalWidth * prof.mouthX - (baseHalfW / sc);
      const srcW = (baseHalfW * 2) / sc;
      const stripH = (dstH / strips) * 1.8 + 1.2;

      pourataCtx.save();
      pourataCtx.globalAlpha = 0.88 * Math.pow(1 - fm * 0.65, 0.8) + 0.12;
      pourataCtx.beginPath();
      pourataCtx.ellipse(mx, dstY0 + fm * dstH + shiftY, dstHalfW, stripH * 0.65, 0, 0, Math.PI * 2);
      pourataCtx.clip();
      pourataCtx.drawImage(
        img,
        srcX, srcY0 + f0 * srcH, srcW, (srcH / strips) * 1.8,
        mx - dstHalfW, dstY0 + f0 * dstH + shiftY, dstHalfW * 2, stripH
      );
      pourataCtx.restore();
    }

    // 3c. En consonantes cerradas / vocales redondeadas, sutil acercamiento labial cálido
    const closeAmt = Math.max(0, 1 - pourataMouthOpen * 1.35) * (0.35 + pourataMouthRound * 0.55);
    if (closeAmt > 0.08 && pourataSpeaking) {
      pourataCtx.save();
      const shGrad = pourataCtx.createRadialGradient(mx, my - 1.5, 1, mx, my - 1.5, mRx * 0.9);
      shGrad.addColorStop(0, `rgba(148, 86, 72, ${(0.28 * closeAmt).toFixed(2)})`);
      shGrad.addColorStop(1, "rgba(148, 86, 72, 0)");
      pourataCtx.fillStyle = shGrad;
      pourataCtx.beginPath();
      pourataCtx.ellipse(mx, my - 1.5, mRx * 0.82, drawH * 0.0085, 0, 0, Math.PI * 2);
      pourataCtx.fill();
      pourataCtx.restore();
    }
  } else if (pourataMouthOpen > 0.015 || pourataMouthWide > 0.08 || pourataMouthRound > 0.08) {
    const mx = px(prof.mouthX);
    const my = py(prof.mouthY);
    const mRx = drawW * prof.mouthRx;

    // Apertura anatómica realista modulada por visema (evita efecto marioneta rígida)
    const openPx = pourataMouthOpen * drawH * (0.0108 + pourataMouthRound * 0.0022);
    const maxJawDrop = pourataMouthOpen * drawH * 0.0104;
    // Compresión/expansión horizontal de comisuras según visema ("i/e" ensanchan, "o/u" redondean)
    const cornerScaleX = 1 + pourataMouthWide * 0.075 - pourataMouthRound * 0.095;

    // 3a. 16 tiras horizontales solapadas desde el labio inferior hasta la barbilla/cuello
    const strips = 16;
    const srcY0 = img.naturalHeight * prof.jawPatchY;
    const srcH = img.naturalHeight * prof.jawPatchH;
    const dstY0 = py(prof.jawPatchY);
    const dstH = drawH * prof.jawPatchH;

    for (let i = strips - 1; i >= 0; i--) {
      const f0 = i / strips;
      const f1 = (i + 1) / strips;
      const fm = (f0 + f1) * 0.5;
      // Caída suave coseno elevada: máxima bajo el labio, funde a cero absoluto antes del cuello
      const falloff = Math.pow(Math.cos(fm * Math.PI * 0.5), 1.15);
      const shiftY = maxJawDrop * falloff;
      const localScaleX = 1 + (cornerScaleX - 1) * Math.pow(Math.cos(fm * Math.PI * 0.5), 1.4);
      const baseHalfW = drawW * prof.jawPatchW * 0.5 * (0.58 + 0.42 * Math.sin((1 - fm * 0.78) * Math.PI * 0.5));
      const dstHalfW = baseHalfW * localScaleX;
      const srcX = img.naturalWidth * prof.mouthX - (baseHalfW / sc);
      const srcW = (baseHalfW * 2) / sc;

      pourataCtx.save();
      pourataCtx.beginPath();
      pourataCtx.ellipse(
        mx,
        dstY0 + fm * dstH + shiftY,
        dstHalfW,
        (dstH / strips) * 1.45 + 1.4,
        0, 0, Math.PI * 2
      );
      pourataCtx.clip();
      pourataCtx.drawImage(
        img,
        srcX, srcY0 + f0 * srcH, srcW, (srcH / strips) * 1.45,
        mx - dstHalfW, dstY0 + f0 * dstH + shiftY, dstHalfW * 2, (dstH / strips) * 1.45 + 1.2
      );
      pourataCtx.restore();
    }

    // 3b. Elevación sutil del labio superior y comisuras en vocales abiertas/anchas
    const upperLift = pourataMouthOpen * drawH * (0.0018 + pourataMouthWide * 0.0012);
    if (upperLift > 0.25) {
      const upHalfW = mRx * 1.22 * cornerScaleX;
      const upSrcHalfW = mRx * 1.22;
      const upH = drawH * 0.015;
      pourataCtx.save();
      pourataCtx.beginPath();
      pourataCtx.ellipse(mx, py(prof.mouthClipTop) - upperLift, upHalfW, upH * 0.68, 0, 0, Math.PI * 2);
      pourataCtx.clip();
      pourataCtx.drawImage(
        img,
        img.naturalWidth * prof.mouthX - upSrcHalfW / sc,
        img.naturalHeight * prof.mouthClipTop - (upH * 0.6) / sc,
        (upSrcHalfW * 2) / sc,
        (upH * 1.25) / sc,
        mx - upHalfW,
        py(prof.mouthClipTop) - upH * 0.6 - upperLift,
        upHalfW * 2,
        upH * 1.25
      );
      pourataCtx.restore();
    }

    // 3c. Cavidad bucal anatómica con arco de Cupido, lengua suave y destello sutil de dientes superiores
    if (pourataMouthOpen > 0.03) {
      pourataCtx.save();
      const lipW = mRx * (0.72 + pourataMouthWide * 0.18 - pourataMouthRound * 0.24 + pourataMouthOpen * 0.08);
      const lipH = Math.max(1.1, openPx * (0.78 + pourataMouthRound * 0.26));
      const cornerY = my + 0.5 - pourataMouthWide * 1.1;

      pourataCtx.beginPath();
      pourataCtx.moveTo(mx - lipW, cornerY);
      // Arco superior suave
      pourataCtx.bezierCurveTo(
        mx - lipW * 0.42, my - lipH * 0.44,
        mx + lipW * 0.42, my - lipH * 0.44,
        mx + lipW, cornerY
      );
      // Curva inferior orgánica
      pourataCtx.bezierCurveTo(
        mx + lipW * 0.52, my + lipH * 1.22,
        mx - lipW * 0.52, my + lipH * 1.22,
        mx - lipW, cornerY
      );
      pourataCtx.closePath();

      const cavGrad = pourataCtx.createRadialGradient(
        mx, my + lipH * 0.18, 0.8,
        mx, my + lipH * 0.35, Math.max(lipW, lipH * 1.45)
      );
      cavGrad.addColorStop(0, "rgba(24, 9, 9, 0.90)");
      cavGrad.addColorStop(0.65, "rgba(54, 21, 19, 0.80)");
      cavGrad.addColorStop(1, "rgba(78, 36, 30, 0.24)");
      pourataCtx.fillStyle = cavGrad;
      pourataCtx.fill();

      // Clip interior para dientes superiores y tono de lengua (sutil y realista, nada caricaturesco)
      pourataCtx.save();
      pourataCtx.clip();
      if (pourataMouthOpen > 0.26 && lipH > 2.4) {
        const teethAlpha = Math.min(0.46, (pourataMouthOpen - 0.22) * (0.45 + pourataMouthWide * 0.45));
        const teethGrad = pourataCtx.createLinearGradient(mx, my - lipH * 0.45, mx, my + lipH * 0.22);
        teethGrad.addColorStop(0, `rgba(242, 232, 218, ${(teethAlpha * 0.95).toFixed(2)})`);
        teethGrad.addColorStop(0.7, `rgba(220, 206, 192, ${(teethAlpha * 0.72).toFixed(2)})`);
        teethGrad.addColorStop(1, "rgba(180, 150, 140, 0)");
        pourataCtx.fillStyle = teethGrad;
        pourataCtx.beginPath();
        pourataCtx.ellipse(mx, my - lipH * 0.12, lipW * 0.64, lipH * 0.34, 0, 0, Math.PI * 2);
        pourataCtx.fill();

        // Tono cálido muy suave de lengua en la parte inferior de la cavidad
        const tongueGrad = pourataCtx.createRadialGradient(mx, my + lipH * 0.9, 0.5, mx, my + lipH * 0.85, lipW * 0.65);
        tongueGrad.addColorStop(0, `rgba(128, 56, 52, ${(0.34 * pourataMouthOpen).toFixed(2)})`);
        tongueGrad.addColorStop(1, "rgba(80, 28, 26, 0)");
        pourataCtx.fillStyle = tongueGrad;
        pourataCtx.fillRect(mx - lipW, my, lipW * 2, lipH * 1.4);
      }
      pourataCtx.restore();

      // Sombra suave del borde interno del labio para integración fotográfica
      pourataCtx.strokeStyle = `rgba(42, 18, 16, ${(0.36 * pourataMouthOpen).toFixed(2)})`;
      pourataCtx.lineWidth = 1.1;
      pourataCtx.stroke();
      pourataCtx.restore();
    }
  }

  // 4. Parpadeo fotográfico realista (párpado muestreado de la piel real del retrato + ligera subida del párpado inferior)
  if (blinkAmt > 0.02) {
    prof.eyes.forEach((eye) => {
      const ex = px(eye.x);
      const ey = py(eye.y);
      const erx = drawW * eye.rx * 1.12;
      const ery = drawH * eye.ry * 1.14;

      // Contorno almendrado anatómico del ojo
      pourataCtx.save();
      pourataCtx.beginPath();
      pourataCtx.moveTo(ex - erx, ey + ery * 0.06);
      pourataCtx.bezierCurveTo(
        ex - erx * 0.48, ey - ery * 1.18,
        ex + erx * 0.48, ey - ery * 1.18,
        ex + erx, ey + ery * 0.06
      );
      pourataCtx.bezierCurveTo(
        ex + erx * 0.48, ey + ery * 1.12,
        ex - erx * 0.48, ey + ery * 1.12,
        ex - erx, ey + ery * 0.06
      );
      pourataCtx.closePath();
      pourataCtx.clip();

      // El párpado superior desciende ~84% del ojo y el inferior sube ~16% al encontrarse
      const meetY = ey + ery * 0.34;
      const upperEdgeY = (ey - ery * 1.15) + (meetY - (ey - ery * 1.15)) * blinkAmt;
      const lowerEdgeY = (ey + ery * 1.12) - ((ey + ery * 1.12) - meetY) * (blinkAmt * 0.32);

      // 4a. Párpado superior: si lleva gafas, usar tono suave de piel para no arrastrar la montura negra sobre los ojos
      const upperSpanH = Math.max(1, upperEdgeY - (ey - ery * 1.35));
      pourataCtx.save();
      pourataCtx.beginPath();
      pourataCtx.rect(ex - erx - 3, ey - ery * 1.35, erx * 2 + 6, upperSpanH + 1.5);
      pourataCtx.clip();

      const skinSrcX = img.naturalWidth * eye.x - (erx * 1.08) / sc;
      const skinSrcY = img.naturalHeight * eye.y - (ery * 2.15) / sc;
      const skinSrcW = (erx * 2.16) / sc;
      const skinSrcH = (ery * 1.15) / sc;
      if (prof.hasGlasses || prof.softLid) {
        const skinGrad = pourataCtx.createRadialGradient(
          ex, ey - ery * 0.15, erx * 0.1,
          ex, ey - ery * 0.25, erx * 1.15
        );
        skinGrad.addColorStop(0, prof.lidHighlight || "rgba(228, 182, 152, 0.52)");
        skinGrad.addColorStop(0.55, prof.lidColor || "rgba(196, 144, 118, 0.96)");
        skinGrad.addColorStop(1, "rgba(128, 86, 66, 0.96)");
        pourataCtx.fillStyle = skinGrad;
        pourataCtx.fillRect(ex - erx - 3, ey - ery * 1.35, erx * 2 + 6, upperSpanH + 2.5);
      } else {
        pourataCtx.drawImage(
          img,
          skinSrcX, skinSrcY, skinSrcW, skinSrcH,
          ex - erx * 1.08, ey - ery * 1.35, erx * 2.16, upperSpanH + 2.5
        );
      }

      // Sombreado esférico muy suave del globo ocular bajo el párpado + pliegue palpebral
      const lidShade = pourataCtx.createLinearGradient(ex, ey - ery * 1.25, ex, upperEdgeY);
      lidShade.addColorStop(0, "rgba(32, 16, 10, 0.24)");
      lidShade.addColorStop(0.45, "rgba(255, 226, 200, 0.08)");
      lidShade.addColorStop(0.85, "rgba(28, 14, 10, 0.12)");
      lidShade.addColorStop(1, "rgba(22, 10, 8, 0.34)");
      pourataCtx.fillStyle = lidShade;
      pourataCtx.fillRect(ex - erx - 3, ey - ery * 1.35, erx * 2 + 6, upperSpanH + 2.5);
      pourataCtx.restore();

      // 4b. Ligera elevación del párpado inferior (piel suave si lleva gafas o cejas marcadas)
      const lowerSpanH = Math.max(0, (ey + ery * 1.25) - lowerEdgeY);
      if (lowerSpanH > 0.5) {
        pourataCtx.save();
        pourataCtx.beginPath();
        pourataCtx.rect(ex - erx - 3, lowerEdgeY, erx * 2 + 6, lowerSpanH + 2);
        pourataCtx.clip();
        if (prof.hasGlasses || prof.softLid) {
          pourataCtx.fillStyle = prof.lidColor || "rgba(196, 144, 118, 0.94)";
          pourataCtx.fillRect(ex - erx - 3, lowerEdgeY - 1, erx * 2 + 6, lowerSpanH + 3);
        } else {
          pourataCtx.drawImage(
            img,
            skinSrcX, img.naturalHeight * eye.y + (ery * 1.02) / sc, skinSrcW, (ery * 0.95) / sc,
            ex - erx * 1.08, lowerEdgeY - 1, erx * 2.16, lowerSpanH + 3
          );
        }
        pourataCtx.restore();
      }

      // 4c. Línea curvada natural de pestañas superiores siguiendo la curvatura del ojo
      const lashCurveBulge = (0.28 + blinkAmt * 0.35) * ery;
      pourataCtx.strokeStyle = `rgba(28, 16, 12, ${(0.55 + blinkAmt * 0.32).toFixed(2)})`;
      pourataCtx.lineWidth = 1.45 + blinkAmt * 0.45;
      pourataCtx.lineCap = "round";
      pourataCtx.beginPath();
      pourataCtx.moveTo(ex - erx * 0.96, upperEdgeY - lashCurveBulge * 0.25);
      pourataCtx.quadraticCurveTo(ex, upperEdgeY + lashCurveBulge * 0.55, ex + erx * 0.96, upperEdgeY - lashCurveBulge * 0.25);
      pourataCtx.stroke();

      // Sombra proyectada sutil de las pestañas sobre el ojo mientras baja el párpado
      if (blinkAmt < 0.92) {
        pourataCtx.strokeStyle = `rgba(18, 10, 8, ${(0.22 * blinkAmt).toFixed(2)})`;
        pourataCtx.lineWidth = 2.6;
        pourataCtx.beginPath();
        pourataCtx.moveTo(ex - erx * 0.92, upperEdgeY + 1.4);
        pourataCtx.quadraticCurveTo(ex, upperEdgeY + lashCurveBulge * 0.55 + 2.0, ex + erx * 0.92, upperEdgeY + 1.4);
        pourataCtx.stroke();
      }

      pourataCtx.restore();
    });
  }

  // 5. Resplandor vivo de los faroles del fondo
  prof.lanterns.forEach((lt) => {
    const lx = px(lt.x);
    const ly = py(lt.y);
    const flick = 0.11 + 0.055 * Math.sin(t * 6.4 + lt.p) + 0.025 * Math.sin(t * 14.2 + lt.p * 2);
    const r = drawW * 0.11;
    const g = pourataCtx.createRadialGradient(lx, ly, 4, lx, ly, r);
    g.addColorStop(0, `rgba(255, 224, 136, ${(flick * 1.45).toFixed(3)})`);
    g.addColorStop(0.45, `rgba(255, 168, 62, ${(flick * 0.65).toFixed(3)})`);
    g.addColorStop(1, "rgba(255, 140, 40, 0)");
    pourataCtx.save();
    pourataCtx.globalCompositeOperation = "screen";
    pourataCtx.fillStyle = g;
    pourataCtx.beginPath();
    pourataCtx.arc(lx, ly, r, 0, Math.PI * 2);
    pourataCtx.fill();
    pourataCtx.restore();
  });

  pourataCtx.restore();
}

function closePourataOverlay() {
  clearTimeout(pourataTimer);
  pourataTimer = null;
  pourataSkipResolve = null;
  pourataTalking = false;
  pourataSpeaking = false;
  pourataSpeechText = "";
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  pourataMouthWide = 0;
  pourataMouthRound = 0;
  pourataBrowLift = 0;
  pourataNodSmooth = 0;
  pourataBlinkPhase = -1;
  pourataSpeech.style.display = "none";
  pourataPlayerSpeech.style.display = "none";
  pourataOverlay.classList.remove("visible");
  state.dialogueOpen = false;
  dialogueMenu.style.display = "none";
  dialogueMenu.classList.remove("dialogue-speaking");
  if (typeof scummBar !== "undefined" && scummBar) {
    scummBar.classList.remove("dialogue-active");
  }
  skipHint.style.display = "none";
  state.isBusy = false;
}

function advanceOverlayStepNow() {
  if (pourataSkipResolve) {
    clearTimeout(pourataTimer);
    pourataTimer = null;
    const fn = pourataSkipResolve;
    pourataSkipResolve = null;
    fn();
  }
}

function waitOverlayMs(ms) {
  return new Promise((resolve) => {
    pourataSkipResolve = resolve;
    pourataTimer = setTimeout(() => {
      pourataSkipResolve = null;
      resolve();
    }, ms);
  });
}

async function runPourataExchange(playerText, npcReply, exitAfter = false, onExitComplete = null, onReplyStart = null) {
  // Mantener activa la pantalla de diálogo (sin mostrar verbos ni inventario hasta terminar la conversación)
  dialogueMenu.style.display = "flex";
  dialogueMenu.classList.add("dialogue-speaking");
  if (typeof scummBar !== "undefined" && scummBar) {
    scummBar.classList.add("dialogue-active");
  }
  state.dialogueOpen = true;
  state.isBusy = true;
  pourataTalking = true;
  pourataSpeaking = false;
  skipHint.style.display = "block";

  // 1. Frase del jugador
  pourataSpeech.style.display = "none";
  pourataPlayerSpeech.textContent = playerText;
  pourataPlayerSpeech.style.display = "block";
  if (state.activeId === "female") SFX.speakFemale();
  else SFX.speakMale();
  await waitOverlayMs(calcSpeechDuration(playerText, 1350));

  // 2. Respuesta del personaje en primer plano (visemas suaves + parpadeo involuntario natural)
  pourataPlayerSpeech.style.display = "none";
  pourataSpeech.textContent = npcReply;
  pourataSpeech.style.display = "block";
  pourataSpeaking = true;
  pourataSpeechText = npcReply;
  pourataSpeakStart = performance.now();
  if (pourataBlinkPhase < 0 && Math.random() < 0.45) {
    pourataBlinkPhase = 0;
    pourataBlinkDur = 0.165;
  }
  if (onReplyStart) onReplyStart();
  if (activeCloseupNpc === "garrapata" || activeCloseupNpc === "garrapataStanding") SFX.speakGarrapata();
  else if (activeCloseupNpc === "piratux") SFX.speakGarrapata();
  else if (activeCloseupNpc === "cerveza") SFX.speakCerveza();
  else if (activeCloseupNpc === "lechuga") SFX.speakLechuga();
  else if (activeCloseupNpc === "paco") SFX.speakPaco();
  else if (activeCloseupNpc === "female") SFX.speakFemale();
  else if (activeCloseupNpc === "male") SFX.speakMale();
  else SFX.speakPourata();
  await waitOverlayMs(calcSpeechDuration(npcReply, 1550));

  pourataSpeaking = false;
  pourataSpeechText = "";
  pourataSpeech.style.display = "none";
  skipHint.style.display = "none";
  pourataTalking = false;
  dialogueMenu.classList.remove("dialogue-speaking");
  state.isBusy = false;

  if (exitAfter) {
    closeDialogue(false);
    if (onExitComplete) onExitComplete();
  } else if (activeCloseupNpc === "garrapata" || activeCloseupNpc === "garrapataStanding") {
    openGarrapataDialogue();
  } else if (activeCloseupNpc === "piratux") {
    openPiraTuxDialogue();
  } else if (activeCloseupNpc === "cerveza" || activeCloseupNpc === "lechuga") {
    openBodegaSailorDialogue(activeCloseupNpc);
  } else if (activeCloseupNpc === "paco") {
    openPacoDialogue();
  } else if (activeCloseupNpc === "female" || activeCloseupNpc === "male") {
    openDialogue();
  } else {
    openPourataDialogue();
  }
}

function startPourataConversation() {
  if (state.isBusy) return;
  const activeId = state.activeId;
  const active = getActiveChar();
  active.facing = POURATA_NPC.x >= active.x ? 1 : -1;

  // Mientras llevamos el garfio lleno de grog y aún NO se lo hemos dado a Paco, evitamos hablar con Pourata
  if (hasItem("garfio_grog") && !state.hammockGivenGrog) {
    SFX.nope();
    runSequence([
      { who: activeId, text: "Prefiero no hablar con él, me puede pedir el garfio de vuelta", duration: 3000 }
    ]);
    return;
  }

  // Tras dárselo a Paco (que nos lo devuelve con grog), al volver a hablar con Pourata le devolvemos el garfio
  if (hasItem("garfio_grog") && state.hammockGivenGrog && !state.hookReturnedToPourata) {
    cancelSequence();
    activeCloseupNpc = "pourata";
    pourataNameplate.textContent = CLOSEUP_PROFILES.pourata.nameplate;
    pourataSpeaking = false;
    pourataMouthOpen = 0;
    pourataMouthVel = 0;
    pourataOverlay.classList.add("visible");
    renderPourataCloseup(0.016, performance.now());
    const prefix = activeId === "female" ? nextFemaleInsult() + " " : "";
    runPourataExchange(
      prefix + "Toma, Pourata, aquí tienes tu garfio de vuelta...",
      "¡Qué habéis hecho con mi garfio, malandrines! Huele peor que vuestro aliento",
      false,
      null,
      () => {
        removeItem("garfio_grog");
        state.hookReturnedToPourata = true;
        showToast("★ Le has devuelto el garfio (apestando a grog) a Pourata ★");
      }
    );
    return;
  }

  openWithOptionalInsult(() => openPourataDialogue());
}

function openPourataDialogue() {
  if (state.isBusy) return;
  cancelSequence();
  activeCloseupNpc = "pourata";
  pourataNameplate.textContent = CLOSEUP_PROFILES.pourata.nameplate;
  const active = getActiveChar();
  active.facing = POURATA_NPC.x >= active.x ? 1 : -1;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());
  state.dialogueOpen = true;

  const pourataOptions = [
    { label: "Hola miserable", reply: "Hola escoria", exit: false },
    { label: "¿Cómo perdiste la mano?", reply: "Me la arrancó un loro salvaje", exit: false },
    { label: "¿Me puedes ayudar a bajar al camarote?", reply: "No", exit: false }
  ];

  if (state.taken.espada_madera || hasItem("espada_madera")) {
    pourataOptions.push({
      label: "Te desafío a un duelo de espadas",
      reply: "¡Ja, ja, ja! ¡Con mucho gusto! ¡Prepárate para probar mi acero y mis insultos!",
      exit: true,
      onExit: () => {
        startSwordDuel("pourata");
      }
    });
  }

  if (state.grogTapUsed && !state.taken.garfio) {
    pourataOptions.push({
      label: "¿Me dejas tu garfio? En seguida te lo devuelvo",
      reply: "¡Claro! Quién no se fiaría de un pirata",
      exit: true,
      onReplyStart: () => {
        state.taken.garfio = true;
        addItem("garfio", "Garfio de Pourata", [POURATA_NPC.x, POURATA_NPC.y - 120]);
      },
      onExit: () => {
        showToast("★ ¡Pourata te ha dejado su garfio metálico! ★");
      }
    });
  }

  pourataOptions.push({ label: "Ale, a pastar", reply: "Adiós", exit: true });

  dialogueMenu.innerHTML = "";
  pourataOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      runPourataExchange(opt.label, opt.reply, opt.exit, opt.onExit || null, opt.onReplyStart || null);
    });
    dialogueMenu.appendChild(btn);
  });
  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = state.activeId === "female"
    ? `<span class="verb-word">Insultar</span> a Pourata`
    : `<span class="verb-word">Hablar</span> con Pourata`;
}

// Diálogo en primer plano HD con Pirata Paco (una vez despierto en la hamaca)
function openPacoDialogue() {
  if (state.isBusy) return;
  cancelSequence();
  activeCloseupNpc = "paco";
  pourataNameplate.textContent = CLOSEUP_PROFILES.paco.nameplate;
  const active = getActiveChar();
  active.facing = -1;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());
  state.dialogueOpen = true;

  const pacoOptions = [
    {
      label: "¿Qué haces durmiendo a estas horas, gandul?",
      reply: "Si son las CUATRO, hora de la siesta",
      exit: false
    },
    {
      label: "Estoy atascado, ¿me podrías ayudar a seguir mi aventura?",
      reply: "Claro, me encantaría ayudarte, pero tengo la garganta seca...",
      exit: false
    },
    {
      label: "¿Has pagado las nóminas este mes?",
      reply: "¡Ostias! ¡Las nóminas!!",
      exit: false
    },
    {
      label: "Nos vemos en los bares",
      reply: "No si te veo yo antes",
      exit: true
    }
  ];

  if (state.hammockAwake && (state.taken.espada_madera || hasItem("espada_madera"))) {
    pacoOptions.splice(pacoOptions.length - 1, 0, {
      label: "Te desafío a un duelo de espadas",
      reply: "¡Me has pillado despierto! ¡Con mi camisa hawaiana y mi espada no me gana nadie!",
      exit: true,
      onExit: () => {
        startSwordDuel("paco");
      }
    });
  }

  dialogueMenu.innerHTML = "";
  pacoOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      runPourataExchange(opt.label, opt.reply, opt.exit, opt.onExit || null);
    });
    dialogueMenu.appendChild(btn);
  });
  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = state.activeId === "female"
    ? `<span class="verb-word">Insultar</span> a Pirata Paco`
    : `<span class="verb-word">Hablar</span> con Pirata Paco`;
}

function startPacoConversation() {
  if (state.isBusy) return;
  const activeId = state.activeId;
  getActiveChar().facing = -1;
  const greeting = activeId === "female"
    ? `${nextFemaleInsult()} ¡Hola Paco!`
    : "¡Hola Paco!";
  runSequence([
    { who: activeId, text: greeting, duration: 1500 }
  ], () => {
    openPacoDialogue();
  });
}

function openGarrapataDialogue() {
  if (state.isBusy) return;
  cancelSequence();
  const isStanding = state.garrapataBribed;
  activeCloseupNpc = isStanding ? "garrapataStanding" : "garrapata";
  pourataNameplate.textContent = CLOSEUP_PROFILES[state.wearingBatSuits ? (activeCloseupNpc === "female" ? "female_robin" : (activeCloseupNpc === "male" ? "male_batman" : activeCloseupNpc)) : activeCloseupNpc].nameplate;
  const active = getActiveChar();
  const askerId = state.activeId;
  const gx = isStanding ? GARRAPATA_NPC.idleX : GARRAPATA_NPC.scrubX;
  active.facing = gx >= active.x ? 1 : -1;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());
  state.dialogueOpen = true;

  const garrapataOptions = isStanding
    ? [
        {
          label: "¿Puedes devolverme mi moneda?",
          reply: "¿Qué moneda?",
          exit: true,
          onExit: () => {
            // El protagonista que preguntó se gira mirando a la cámara y rompe la cuarta pared
            const asker = state.chars[askerId];
            asker.facing = 1;
            asker.hearBounce = 0.28;
            selectRings.push({ x: asker.x, y: asker.y, life: 26, maxLife: 26 });
            runSequence([
              {
                who: askerId,
                text: "Sospecho que nunca más veré mi moneda.",
                duration: 3000
              }
            ]);
          }
        }
      ]
    : [
        { label: "Hola grumete", reply: "Cállate y vete", exit: false },
        { label: "¿Podemos pasar?", reply: "¡No! Estoy fregando", exit: false },
        { label: "Me piro", reply: "No me pises lo fregao", exit: true }
      ];

  if (state.taken.espada_madera || hasItem("espada_madera")) {
    garrapataOptions.unshift({
      label: "Te desafío a un duelo de espadas",
      reply: "¡Acepto! ¡Saca esa espada de madera y veamos de qué pasta estás hecho!",
      exit: true,
      onExit: () => {
        startSwordDuel("garrapata");
      }
    });
  }

  if (state.swordMasterRevealed) {
    garrapataOptions.unshift({
      label: "¿Sabes el código para entrar en la batcueva?",
      reply: "Es el año que nació el creador de esta aberración. ¡Es un fósil! Así que debe ser 1981...",
      exit: false
    });
  }

  dialogueMenu.innerHTML = "";
  garrapataOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      runPourataExchange(opt.label, opt.reply, opt.exit, opt.onExit || null);
    });
    dialogueMenu.appendChild(btn);
  });
  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = state.activeId === "female"
    ? `<span class="verb-word">Insultar</span> a Pirata Garrapata`
    : `<span class="verb-word">Hablar</span> con Pirata Garrapata`;
}

// Diálogo en primer plano HD con los dos grumetillos de la Bodega (cerveza y lechuga)
function openBodegaSailorDialogue(which) {
  if (state.isBusy) return;
  cancelSequence();
  const isBeer = which === "cerveza";
  activeCloseupNpc = isBeer ? "cerveza" : "lechuga";
  pourataNameplate.textContent = CLOSEUP_PROFILES[state.wearingBatSuits ? (activeCloseupNpc === "female" ? "female_robin" : (activeCloseupNpc === "male" ? "male_batman" : activeCloseupNpc)) : activeCloseupNpc].nameplate;
  const active = getActiveChar();
  const npc = BODEGA_NPCS[activeCloseupNpc];
  active.facing = npc.x + npc.w * 0.5 >= active.x ? 1 : -1;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());
  state.dialogueOpen = true;

  const sailorOptions = isBeer
    ? [
        {
          label: "¿Qué haces bebiendo cerveza con la bodega llena de grog?",
          reply: "El grog disuelve las jarras de peltre en cuatro minutos. ¡Con una buena cerveza bien fría al menos conservo la dentadura!",
          exit: false
        },
        {
          label: "¿Lleváis mucho tiempo de guardia aquí abajo?",
          reply: "Desde el martes pasado... aunque igual es jueves de 1684. Aquí en la bodega el tiempo se mide en rondas de cañas.",
          exit: false
        },
        {
          label: "¿Por qué tu compañero está comiendo un plato de lechuga?",
          reply: "Dice que está en «operación bikini pirata». Le eché espuma de cerveza por encima como aliño y ni se ha enterado.",
          exit: false
        },
        {
          label: "A cascarla",
          reply: "¡Salud, pirata! Si ves al de la hamaca dile que ya toca ronda.",
          exit: true
        }
      ]
    : [
        {
          label: "¿En serio estás comiendo un plato de lechuga en un barco pirata?",
          reply: "¡Por supuesto! Un marinero moderno vigila el colesterol. ¡El escorbuto se combate con lechuga iceberg bien crujiente!",
          exit: false
        },
        {
          label: "¿Qué os ordenó vigilar el capitán en la bodega?",
          reply: "Que los barriles de grog no se escapen nadando. De momento ninguno ha aprendido estilo mariposa.",
          exit: false
        },
        {
          label: "¿No te molesta que tu compañero solo beba cerveza?",
          reply: "Un poco sí, porque me roba los picatostes de la ensalada para mojarlos en su jarra. ¡Qué barbaridad!",
          exit: false
        },
        {
          label: "A cascarla",
          reply: "¡Buen viaje! Y recuerda comer cinco hojas de lechuga al día.",
          exit: true
        }
      ];

  if (isBeer && (state.taken.espada_madera || hasItem("espada_madera"))) {
    sailorOptions.splice(sailorOptions.length - 1, 0, {
      label: "Te desafío a un duelo de espadas",
      reply: "¡Perfecto! Ni siquiera voy a soltar mi jarra de cerveza. ¡En guardia!",
      exit: true,
      onExit: () => {
        startSwordDuel("cesar");
      }
    });
  } else if (!isBeer && (state.taken.espada_madera || hasItem("espada_madera"))) {
    sailorOptions.splice(sailorOptions.length - 1, 0, {
      label: "Te desafío a un duelo de espadas",
      reply: "¡Por fin un duelo saludable! ¡Deja que suelte el tenedor y en guardia!",
      exit: true,
      onExit: () => {
        startSwordDuel("pirarti");
      }
    });
  }

  dialogueMenu.innerHTML = "";
  sailorOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      runPourataExchange(opt.label, opt.reply, opt.exit, opt.onExit || null);
    });
    dialogueMenu.appendChild(btn);
  });
  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = state.activeId === "female"
    ? `<span class="verb-word">Insultar</span> a ${npc.name}`
    : `<span class="verb-word">Hablar</span> con ${npc.name}`;
}

function startPiraTuxConversation(opener = "") {
  if (state.isBusy) return;
  activeCloseupNpc = "piratux";
  pourataNameplate.textContent = CLOSEUP_PROFILES.piratux.nameplate;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  if (pourataOverlay) pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());
  const introLine = state.guardMopping
    ? opener + "¿Qué tal va esa limpieza del charco?"
    : opener + "Hola, grandullón... ¿nos dejas pasar por esa puerta?";
  const introReply = state.guardMopping
    ? "¡Ahora no me hables! ¡Tengo que limpiar este maldito charco de agua!"
    : "Tengo el suelo seco, que siga así";
  runPourataExchange(introLine, introReply, false);
}

function openPiraTuxDialogue() {
  if (state.isBusy) return;
  activeCloseupNpc = "piratux";
  pourataNameplate.textContent = CLOSEUP_PROFILES.piratux.nameplate;
  pourataSpeaking = false;
  pourataMouthOpen = 0;
  pourataMouthVel = 0;
  if (pourataOverlay) pourataOverlay.classList.add("visible");
  renderPourataCloseup(0.016, performance.now());
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const opts = [];
  if (!state.guardMopping) {
    opts.push({
      label: "¿Nos dejas pasar por esa puerta?",
      reply: "Tengo el suelo seco, que siga así",
      exit: false
    });
    opts.push({
      label: "¿Por qué vigilas con una fregona en vez de una espada?",
      reply: "¡Con esta fregona he derrotado a manchas peores que tú!",
      exit: false
    });
  } else {
    opts.push({
      label: "¿Qué tal va esa limpieza del charco?",
      reply: "¡Ahora no me hables! ¡Tengo que limpiar este maldito charco de agua!",
      exit: false
    });
  }

  opts.push({
    label: "¿Me das la fregona?",
    reply: "No me pises lo fregao",
    exit: false
  });

  if (state.taken.espada_madera || hasItem("espada_madera")) {
    opts.push({
      label: "Desafiar a un duelo",
      action: () => {
        closeDialogue();
        closePourataOverlay();
        SFX.nope();
        runSequence([{ who: state.activeId, text: "No pienso desafiar a este armario", duration: 2800 }]);
      }
    });
  }

  opts.push({
    label: "A cascarla",
    reply: "¿A que te casco yo?",
    exit: true
  });

  opts.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      if (typeof opt.action === "function") {
        opt.action();
        return;
      }
      const line = state.activeId === "female" ? `${nextFemaleInsult()} ${opt.label}` : opt.label;
      runPourataExchange(line, opt.reply, opt.exit);
    });
    dialogueMenu.appendChild(btn);
  });

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = state.activeId === "female"
    ? `<span class="verb-word">Insultar</span> a PiraTux`
    : `<span class="verb-word">Hablar</span> con PiraTux`;
}

// Menú al observar la estantería de la Habitación del Capitán (permite coger el libro)
function openBookshelfMenu() {
  if (state.isBusy) return;
  const activeId = state.activeId;
  if (state.taken.libro) {
    runSequence([
      { who: activeId, text: "Solo quedan viejos tratados de navegación. ¡Ya me llevé «Las aventuras de Batmal y Bobin»!" }
    ]);
    return;
  }

  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";
  const opts = [
    {
      label: "Coger el libro que sobresale de la estantería",
      action: () => {
        closeDialogue();
        state.taken.libro = true;
        addItem("libro", "Batmal y Bobin", [315, 165]);
        runSequence([
          { who: activeId, text: "A ver qué dice el título... «Las aventuras de Batmal y Bobin».", duration: 3000 }
        ]);
      }
    },
    {
      label: "Dejar los libros en su sitio",
      action: () => {
        closeDialogue();
        runSequence([{ who: activeId, text: "Mejor lo dejo ahí de momento." }]);
      }
    }
  ];
  opts.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(idx + 1);
    btn.innerHTML = `<span class="dlg-num">${idx + 1}.</span>${opt.label}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      opt.action();
    });
    dialogueMenu.appendChild(btn);
  });
  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Mirar</span> Estantería de libros`;
}

// Menú al mirar el libro "Las aventuras de Batmal y Bobin" con enlace a YouTube

function openBatmalBookMenu() {
  if (state.isBusy) return;
  if (typeof registerEasterEgg === "function") registerEasterEgg("batmal", "Batmal y Bobin");
  const activeId = state.activeId;
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const promptHdr = document.createElement("div");
  promptHdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.45vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  promptHdr.textContent = "«Las aventuras de Batmal y Bobin» — Hay un enlace, ¿clicarlo?";
  dialogueMenu.appendChild(promptHdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = BATMAL_LINK_URL;
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, clicar el enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showToast("★ Abriendo el enlace de Batmal y Bobin en el navegador... ★");
    runSequence([{ who: activeId, text: "¡Abriendo el enlace secreto de «Las aventuras de Batmal y Bobin»!" }]);
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    runSequence([{ who: activeId, text: "Mejor guardo el libro de «Las aventuras de Batmal y Bobin» para luego." }]);
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Mirar</span> Batmal y Bobin — Hay un enlace, ¿clicarlo?`;
}

// Menú al mirar cualquiera de las dos marionetas en el inventario (enlace a YouTube)

function openMarionetaLinkMenu(item) {
  if (state.isBusy) return;
  if (typeof registerEasterEgg === "function") registerEasterEgg("marioneta", item.name);
  const activeId = state.activeId;
  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";

  const promptHdr = document.createElement("div");
  promptHdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.45vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  promptHdr.textContent = `«${item.name}» — Hay un enlace, ¿quieres acceder?`;
  dialogueMenu.appendChild(promptHdr);

  const yesLink = document.createElement("a");
  yesLink.className = "dlg-option";
  yesLink.href = MARIONETA_LINK_URL;
  yesLink.target = "_blank";
  yesLink.rel = "noopener noreferrer";
  yesLink.dataset.num = "1";
  yesLink.style.textDecoration = "none";
  yesLink.style.display = "block";
  yesLink.innerHTML = `<span class="dlg-num">1.</span>Sí, acceder al enlace`;
  yesLink.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    showToast("★ Abriendo el enlace de la marioneta en el navegador... ★");
    runSequence([{ who: activeId, text: "¡Allá vamos! Abriendo el enlace secreto de la marioneta..." }]);
  });
  dialogueMenu.appendChild(yesLink);

  const noBtn = document.createElement("button");
  noBtn.type = "button";
  noBtn.className = "dlg-option";
  noBtn.dataset.num = "2";
  noBtn.innerHTML = `<span class="dlg-num">2.</span>No`;
  noBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
    runSequence([{ who: activeId, text: "Mejor guardo la marioneta en el bolsillo por ahora." }]);
  });
  dialogueMenu.appendChild(noBtn);

  dialogueMenu.style.display = "flex";
  statusLine.innerHTML = `<span class="verb-word">Mirar</span> ${item.name} — Hay un enlace, ¿quieres acceder?`;
}

// Menú interactivo del radiocassette antiguo junto al timón (permite cambiar la banda sonora en cualquier momento)
function openRadioCassetteMenu(verbLabel = "Usar") {
  if (state.isBusy) return;
  cancelSequence();
  const activeId = state.activeId;
  const activeTrack = getCurrentTrack();
  const isPlaying = customMusicLoaded && !customMusic.paused && !customMusic.ended;

  state.dialogueOpen = true;
  dialogueMenu.innerHTML = "";
  const playlistOn = typeof isPlaylistActive === "function" && isPlaylistActive();

  const promptHdr = document.createElement("div");
  promptHdr.style.cssText = "color:#ffe26a;font-weight:bold;font-size:clamp(12px,1.45vw,15px);padding:2px 8px 4px;border-bottom:1px solid #23466c;margin-bottom:2px;";
  promptHdr.textContent = isPlaying
    ? (playlistOn
        ? `📻 Radiocassette — Playlist activa · Sonando: «${activeTrack.title}»`
        : `📻 Radiocassette antiguo — Sonando: «${activeTrack.title}» · Elige cinta:`)
    : `📻 Radiocassette antiguo — En pausa (cinta cargada: «${activeTrack.title}») · Elige canción:`;
  dialogueMenu.appendChild(promptHdr);

  const tracks = getAvailableMusicTracks();
  const trackLines = {
    isla_del_mono: "¡Nada como «La isla del mono» a todo volumen para surcar el Caribe!",
    pepino_de_mar: "¡Cinta metida! ¡Que suene «El Pepino de Mar» por toda la cubierta!",
    monkey_island: "¡Un clásico inmortal! ¡Que suene «Monkey Island» mientras buscamos tesoros!",
    gigatron: "¡PLAY! 🤘 ¡A todo volumen suena «Gigatron» en alta mar! ¡El barco entero tiembla de puro heavy metal!",
    temazo_1: "¡Temazo pirata puesto! ¡Que baile hasta el mascarón de proa!",
    temazo_2: "¡Sube ese volumen! ¡Esta cinta de Temazos piratas es oro puro!",
    temazo_3: "¡Otro temazo pirata sonando por toda la cubierta!",
    temazo_4: "¡Fin de fiesta con el temazo pirata definitivo! ¡Arrr!"
  };

  const playlistBtn = document.createElement("button");
  playlistBtn.type = "button";
  playlistBtn.className = "dlg-option";
  playlistBtn.dataset.num = "1";
  const plBadge = playlistOn && isPlaying ? ' <span style="color:#ffe26a;">★ Activa</span>' : "";
  playlistBtn.innerHTML = `<span class="dlg-num">1.</span>▶ Reproducir playlist (${tracks.length} canciones en orden)${plBadge}`;
  playlistBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    const first = typeof startPlaylistMode === "function"
      ? startPlaylistMode()
      : selectMusicTrack(tracks[0].id, { autoplay: true, restart: true });
    if (typeof syncJukeboxUI === "function") syncJukeboxUI();
    closeDialogue();
    if (first) {
      showToast(`📻 Playlist iniciada (${tracks.length} pistas): «${first.title}» ♪`);
      runSequence([
        { who: activeId, text: `¡PLAY! Reproduciendo en orden las ${tracks.length} canciones disponibles. ¡Empieza «${first.title}»!`, duration: 2800 }
      ]);
    }
  });
  dialogueMenu.appendChild(playlistBtn);

  tracks.forEach((track, idx) => {
    const isCurrentPlaying = isPlaying && activeTrack.id === track.id;
    const isSelected = activeTrack.id === track.id;
    const num = idx + 2;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dlg-option";
    btn.dataset.num = String(num);
    const badge = isCurrentPlaying
      ? ' <span style="color:#ffe26a;">★ Sonando</span>'
      : isSelected
        ? ' <span style="color:#8cb8d6;">(pausada)</span>'
        : "";
    btn.innerHTML = `<span class="dlg-num">${num}.</span>♫ ${track.title}${badge}`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      SFX.click();
      selectMusicTrack(track.id, { autoplay: true, restart: !isCurrentPlaying });
      if (typeof syncJukeboxUI === "function") syncJukeboxUI();
      closeDialogue();
      showToast(`📻 Banda sonora: «${track.title}» ♪`);
      runSequence([
        { who: activeId, text: trackLines[track.id] || `¡Ahora suena «${track.title}»!`, duration: 2400 }
      ]);
    });
    dialogueMenu.appendChild(btn);
  });

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.className = "dlg-option";
  const toggleNum = tracks.length + 2;
  toggleBtn.dataset.num = String(toggleNum);
  toggleBtn.innerHTML = isPlaying
    ? `<span class="dlg-num">${toggleNum}.</span>⏹ Pausar el radiocassette`
    : `<span class="dlg-num">${toggleNum}.</span>▶ Reanudar «${activeTrack.title}»`;
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    if (isPlaying) {
      setMusicEnabled(false);
      if (btnMusic) btnMusic.classList.remove("active");
      customMusic.pause();
      closeDialogue();
      showToast("📻 Radiocassette en pausa");
      runSequence([{ who: activeId, text: "Un poco de silencio marino tampoco viene mal.", duration: 2000 }]);
    } else {
      selectMusicTrack(activeTrack.id, { autoplay: true, restart: false, keepPlaylist: playlistOn });
      closeDialogue();
      showToast(`📻 Sonando: «${activeTrack.title}» ♪`);
      runSequence([{ who: activeId, text: `¡Otra vez en marcha con «${activeTrack.title}»!`, duration: 2100 }]);
    }
  });
  dialogueMenu.appendChild(toggleBtn);

  const leaveBtn = document.createElement("button");
  leaveBtn.type = "button";
  leaveBtn.className = "dlg-option";
  const leaveNum = tracks.length + 3;
  leaveBtn.dataset.num = String(leaveNum);
  leaveBtn.innerHTML = `<span class="dlg-num">${leaveNum}.</span>Dejar el radiocassette como está`;
  leaveBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    SFX.click();
    closeDialogue();
  });
  dialogueMenu.appendChild(leaveBtn);

  dialogueMenu.style.display = "flex";
  dialogueMenu.style.maxHeight = "240px";
  dialogueMenu.style.overflowY = "auto";
  statusLine.innerHTML = `<span class="verb-word">${verbLabel}</span> Radiocassette antiguo`;
}

// Cuando la Pirata inicia conversación con "Insultar", suelta primero un insulto pirata antes del diálogo normal
function openWithOptionalInsult(openFn) {
  if (state.activeId === "female") {
    const insult = nextFemaleInsult();
    runSequence([
      { who: "female", text: insult, duration: 1550 }
    ], () => {
      openFn();
    });
  } else {
    openFn();
  }
}

// Transición con fundido suave entre Cubierta, Habitación del Capitán, Popa y Bodega

function clearOverlayTimers() {
  if (pourataTimer) clearTimeout(pourataTimer);
  pourataTimer = null;
  pourataSkipResolve = null;
}
