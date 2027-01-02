/* =========================================================
   HIT-TESTING EN COORDENADAS DEL MUNDO
   ========================================================= */

function getCharRect(c) {
  if (c.id === "garrapata") {
    const sc = scaleForY(c.y);
    const drawW = GARRAPATA_NPC.idleW * sc;
    const drawH = GARRAPATA_NPC.idleH * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  if (c.id === "paco") {
    const sc = scaleForY(c.y);
    const drawW = HAMMOCK_NPC.idleW * sc;
    const drawH = HAMMOCK_NPC.idleH * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  if (c.id === "pourata") {
    const sc = scaleForY(c.y);
    const drawW = POURATA_NPC.w * sc;
    const drawH = POURATA_NPC.h * sc;
    return { x: c.x - drawW * POURATA_NPC.anchorX, y: c.y - drawH, w: drawW, h: drawH };
  }
  if (c.id === "pirarti") {
    const sc = scaleForY(c.y);
    const drawW = BODEGA_NPCS.lechuga.idleW * sc;
    const drawH = BODEGA_NPCS.lechuga.idleH * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  if (c.id === "cesar") {
    const sc = scaleForY(c.y);
    const drawW = BODEGA_NPCS.cerveza.idleW * sc;
    const drawH = BODEGA_NPCS.cerveza.idleH * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  if (c.id === "swordmaster") {
    const sc = scaleForY(c.y);
    const drawW = SWORD_MASTER_NPC.idleW * sc;
    const drawH = SWORD_MASTER_NPC.idleH * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  if (c.id === "piratux") {
    const sc = scaleForY(c.y);
    const drawW = (GUARD_NPC.idleW || 112) * sc;
    const drawH = (GUARD_NPC.idleH || 222) * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  const meta = SPRITE_META[c.id];
  const sc = scaleForY(c.y);
  if (c.id === "male" && c.fallenTimer > 0) {
    const drawW = meta.fallenW * sc;
    const drawH = meta.fallenH * sc;
    return { x: c.x - drawW * 0.5, y: c.y - drawH, w: drawW, h: drawH };
  }
  const drawW = meta.idleW * sc;
  const drawH = meta.idleH * sc;
  const left = c.facing === 1
    ? c.x - drawW * meta.idleAnchorX
    : c.x - drawW * (1 - meta.idleAnchorX);
  return { x: left, y: c.y - drawH, w: drawW, h: drawH };
}

function getPourataRect() {
  const sc = scaleForY(POURATA_NPC.y);
  const drawW = POURATA_NPC.w * sc;
  const drawH = POURATA_NPC.h * sc;
  return {
    x: POURATA_NPC.x - drawW * POURATA_NPC.anchorX,
    y: POURATA_NPC.y - drawH,
    w: drawW,
    h: drawH
  };
}

function getGarrapataRect() {
  if (!state.garrapataBribed) {
    const sc = scaleForY(GARRAPATA_NPC.scrubY) * 0.96;
    const drawW = GARRAPATA_NPC.scrubW * sc;
    const drawH = GARRAPATA_NPC.scrubH * sc;
    return {
      x: GARRAPATA_NPC.scrubX - drawW * 0.5,
      y: GARRAPATA_NPC.scrubY - drawH,
      w: drawW,
      h: drawH
    };
  }
  const sc = scaleForY(GARRAPATA_NPC.idleY);
  const drawW = GARRAPATA_NPC.idleW * sc;
  const drawH = GARRAPATA_NPC.idleH * sc;
  return {
    x: GARRAPATA_NPC.idleX - drawW * 0.5,
    y: GARRAPATA_NPC.idleY - drawH,
    w: drawW,
    h: drawH
  };
}

function getHammockRect() {
  return {
    x: HAMMOCK_NPC.x - HAMMOCK_NPC.w * 0.5,
    y: HAMMOCK_NPC.y - HAMMOCK_NPC.h * 0.5,
    w: HAMMOCK_NPC.w,
    h: HAMMOCK_NPC.h
  };
}

function getGuardRect() {
  const w = state.guardMopping ? GUARD_NPC.cleanW : GUARD_NPC.w;
  const h = state.guardMopping ? GUARD_NPC.cleanH : GUARD_NPC.h;
  return {
    x: state.guardX - w * 0.5,
    y: state.guardY - h,
    w,
    h
  };
}

function hitTestWorld(wx, wy) {
  const active = getActiveChar();
  const other = getFollowerChar();

  // 1. Otro pirata (persona) -> prioridad máxima
  const isCrewLeader = (state.activeCrewId === "garrapata" && state.garrapataJoined) || (state.activeCrewId === "paco" && state.pacoJoined) || (state.activeCrewId === "pourata" && state.pourataJoined) || (state.activeCrewId === "pirarti" && state.pirartiJoined) || (state.activeCrewId === "cesar" && state.cesarJoined) || (state.activeCrewId === "swordmaster" && state.swordMasterJoined) || (state.activeCrewId === "piratux" && state.piratuxJoined);
  if (isCrewLeader) {
    for (const ch of [state.chars.female, state.chars.male]) {
      const r = getCharRect(ch);
      if (wx >= r.x && wx <= r.x + r.w && wy >= r.y && wy <= r.y + r.h) {
        return { id: ch.id, name: ch.name, kind: "person", rect: r };
      }
    }
  } else {
    const otherRect = getCharRect(other);
    if (wx >= otherRect.x && wx <= otherRect.x + otherRect.w && wy >= otherRect.y && wy <= otherRect.y + otherRect.h) {
      return { id: other.id, name: other.name, kind: "person", rect: otherRect };
    }
  }

  // 2. ESCENA HABITACIÓN DEL CAPITÁN
  if (state.scene === "cabin") {
    if (state.verbLocked && state.currentVerb !== "Moverse") {
      const aRect = getCharRect(active);
      if (wx >= aRect.x && wx <= aRect.x + aRect.w && wy >= aRect.y && wy <= aRect.y + aRect.h) {
        return { id: "self", name: "mí mismo", kind: "self", rect: aRect };
      }
    }
    for (const hs of CABIN_HOTSPOTS) {
      if (hs.id === "vaso_gracia" && state.taken.vaso) continue;
      if (hs.id === "pluma" && state.taken.pluma) continue;
      if (hs.id === "tintero" && state.taken.tintero) continue;
      if (hs.id === "marioneta_chica" && state.taken.marioneta_chica) continue;
      if (hs.id === "marioneta_chico" && state.taken.marioneta_chico) continue;
      if (wx >= hs.x && wx <= hs.x + hs.w && wy >= hs.y && wy <= hs.y + hs.h) {
        return { ...hs, kind: "object" };
      }
    }
    return null;
  }

  // 2b. ESCENA POPA (extremo izquierdo del barco: pirata en la hamaca + escaleras a la bodega)
  if (state.scene === "popa") {
    const hRect = getHammockRect();
    if (wx >= hRect.x && wx <= hRect.x + hRect.w && wy >= hRect.y && wy <= hRect.y + hRect.h) {
      return {
        id: "hamaca",
        name: HAMMOCK_NPC.name,
        kind: "person",
        walkTo: HAMMOCK_NPC.walkTo,
        rect: hRect
      };
    }
    if (state.verbLocked && state.currentVerb !== "Moverse") {
      const aRect = getCharRect(active);
      if (wx >= aRect.x && wx <= aRect.x + aRect.w && wy >= aRect.y && wy <= aRect.y + aRect.h) {
        return { id: "self", name: "mí mismo", kind: "self", rect: aRect };
      }
    }
    for (const hs of POPA_HOTSPOTS) {
      if (hs.id === "espada_madera" && state.taken.espada_madera) continue;
      if (wx >= hs.x && wx <= hs.x + hs.w && wy >= hs.y && wy <= hs.y + hs.h) {
        return { ...hs, kind: "object" };
      }
    }
    return null;
  }

  // 2c. ESCENA BODEGA (barriles de grog + grumetillo cervecero + grumetillo de la lechuga)
  if (state.scene === "bodega") {
    for (const npc of [BODEGA_NPCS.cerveza, BODEGA_NPCS.lechuga]) {
      if (npc.id === "grumetillo_cerveza" && state.activeCrewId === "cesar" && state.cesarJoined) continue;
      if (npc.id === "grumetillo_lechuga" && state.activeCrewId === "pirarti" && state.pirartiJoined) continue;
      if (wx >= npc.x && wx <= npc.x + npc.w && wy >= npc.y && wy <= npc.y + npc.h) {
        return {
          id: npc.id,
          name: npc.name,
          kind: "person",
          walkTo: npc.walkTo,
          rect: { x: npc.x, y: npc.y, w: npc.w, h: npc.h }
        };
      }
    }
    if (state.verbLocked && state.currentVerb !== "Moverse") {
      const aRect = getCharRect(active);
      if (wx >= aRect.x && wx <= aRect.x + aRect.w && wy >= aRect.y && wy <= aRect.y + aRect.h) {
        return { id: "self", name: "mí mismo", kind: "self", rect: aRect };
      }
    }
    for (const hs of BODEGA_HOTSPOTS) {
      if (wx >= hs.x && wx <= hs.x + hs.w && wy >= hs.y && wy <= hs.y + hs.h) {
        return { ...hs, kind: "object" };
      }
    }
    return null;
  }

  // 2d. ESCENA PASILLO DE LA PUERTA DE LA CALAVERA (Pirata de la fregona + Puerta Calavera)
  if (state.scene === "calavera") {
    if (!(state.activeCrewId === "piratux" && state.piratuxJoined)) {
      const mRect = getGuardRect();
      if (wx >= mRect.x && wx <= mRect.x + mRect.w && wy >= mRect.y && wy <= mRect.y + mRect.h) {
        return {
          id: GUARD_NPC.id,
          name: GUARD_NPC.name,
          kind: "person",
          walkTo: state.guardMopping
            ? { x: Math.max(180, state.guardX - 110), y: Math.min(495, state.guardY + 12) }
            : GUARD_NPC.walkTo,
          rect: mRect
        };
      }
    }
    if (state.verbLocked && state.currentVerb !== "Moverse") {
      const aRect = getCharRect(active);
      if (wx >= aRect.x && wx <= aRect.x + aRect.w && wy >= aRect.y && wy <= aRect.y + aRect.h) {
        return { id: "self", name: "mí mismo", kind: "self", rect: aRect };
      }
    }
    for (const hs of CALAVERA_HOTSPOTS) {
      if (hs.id === "jarra_pony" && state.taken && state.taken.jarra_pony) continue;
      if (hs.id === "laud_pony" && state.taken && state.taken.laud_pony) continue;
      if (wx >= hs.x && wx <= hs.x + hs.w && wy >= hs.y && wy <= hs.y + hs.h) {
        return { ...hs, kind: "object" };
      }
    }
    return null;
  }

  // 3. ESCENA CUBIERTA: NPCs (Pirata Garrapata y Pourata)
  if (!(state.activeCrewId === "garrapata" && state.garrapataJoined)) {
    const gRect = getGarrapataRect();
    if (wx >= gRect.x && wx <= gRect.x + gRect.w && wy >= gRect.y && wy <= gRect.y + gRect.h) {
      return {
        id: "garrapata",
        name: "Pirata Garrapata",
        kind: "person",
        walkTo: state.garrapataBribed ? GARRAPATA_NPC.idleWalkTo : GARRAPATA_NPC.scrubWalkTo,
        rect: gRect
      };
    }
  }

  if (!(state.activeCrewId === "pourata" && state.pourataJoined)) {
    const pRect = getPourataRect();
    if (wx >= pRect.x && wx <= pRect.x + pRect.w && wy >= pRect.y && wy <= pRect.y + pRect.h) {
      return { id: "pourata", name: "Pourata", kind: "person", walkTo: POURATA_NPC.walkTo, rect: pRect };
    }
  }

  // 4. Personaje activo (si se bloqueó un verbo manual como Coger/Llorar/Hablar)
  if (state.verbLocked && state.currentVerb !== "Moverse") {
    const aRect = getCharRect(active);
    if (wx >= aRect.x && wx <= aRect.x + aRect.w && wy >= aRect.y && wy <= aRect.y + aRect.h) {
      if (active.id === "male") {
        const chickenLeft = active.facing === 1 ? aRect.x + aRect.w * 0.62 : aRect.x;
        if (wx >= chickenLeft && wx <= chickenLeft + aRect.w * 0.38 && wy >= aRect.y + aRect.h * 0.25 && wy <= aRect.y + aRect.h * 0.78) {
          return { id: "pollo", name: "Pollo de goma", kind: "object", rect: aRect };
        }
      }
      return { id: "self", name: "mí mismo", kind: "self", rect: aRect };
    }
  }

  // 5. Hotspots fijos en la cubierta del barco
  for (const hs of STATIC_HOTSPOTS) {
    if (hs.id === "catalejo" && state.taken.catalejo) continue;
    if (hs.id === "cuerda" && state.taken.cuerda) continue;
    if (wx >= hs.x && wx <= hs.x + hs.w && wy >= hs.y && wy <= hs.y + hs.h) {
      return { ...hs, kind: hs.id === "barril" ? "barrel" : "object" };
    }
  }

  return null;
}


function eventToWorldCoords(e) {
  const rect = canvas.getBoundingClientRect();
  const sx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
  const sy = ((e.clientY - rect.top) / rect.height) * H;
  return { sx, sy, wx: sx + state.cameraX, wy: sy };
}

