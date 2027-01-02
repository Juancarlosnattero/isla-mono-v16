/* =========================================================
   MOTOR DE RENDERIZADO CANVAS 2D Y GAME LOOP
   ========================================================= */

function drawOpenBarrelAndCrest() {
  if (!state.barrelOpen) return;

  // Boca oscura del barril abierto (x=613, y=279 en mundo 1520x540)
  ctx.save();
  ctx.fillStyle = "#160b05";
  ctx.beginPath();
  ctx.ellipse(613, 279, 36, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#8a562d";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Tapa de madera apoyada a un lado del barril (a la izquierda en el suelo)
  ctx.save();
  ctx.translate(556, 365);
  ctx.rotate(-0.42);
  ctx.fillStyle = "#8d582e";
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#3c210e";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#5c361a";
  ctx.fillRect(-16, -2, 32, 2);
  ctx.restore();

  // Animación del Escudo del Atlético de Madrid saliendo resplandeciente del barril
  if (state.crestPopupTimer > 0) {
    const prog = 1 - state.crestPopupTimer / 2.2;
    const lift = Math.min(1, prog * 2.2) * 58;
    const alpha = state.crestPopupTimer < 0.45 ? state.crestPopupTimer / 0.45 : 1;
    const cx = 613;
    const cy = 272 - lift;

    ctx.save();
    ctx.globalAlpha = alpha;
    // Halo dorado rojiblanco
    ctx.fillStyle = "rgba(255, 224, 102, 0.36)";
    ctx.beginPath();
    ctx.arc(cx, cy, 30 + Math.sin(tick * 0.25) * 4, 0, Math.PI * 2);
    ctx.fill();

    // Escudo del Atlético de Madrid en pixel-art limpio
    ctx.save();
    ctx.translate(cx - 18, cy - 21);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(36, 0);
    ctx.lineTo(36, 22);
    ctx.quadraticCurveTo(36, 36, 18, 42);
    ctx.quadraticCurveTo(0, 36, 0, 22);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    // Franjas rojiblancas
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 36, 42);
    ctx.fillStyle = "#d62828";
    ctx.fillRect(0, 0, 6, 42);
    ctx.fillRect(12, 0, 6, 42);
    ctx.fillRect(24, 0, 6, 42);
    ctx.fillRect(34, 0, 4, 42);
    // Cantón azul con estrellas + Oso y Madroño
    ctx.fillStyle = "#1b356b";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(25, 0);
    ctx.lineTo(0, 23);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    [[4,3],[9,3],[14,3],[19,3],[4,8],[4,13],[9,8]].forEach(([sx,sy]) => ctx.fillRect(sx, sy, 2, 2));
    ctx.fillStyle = "#4caf50";
    ctx.fillRect(10, 10, 5, 5);
    ctx.fillStyle = "#795548";
    ctx.fillRect(7, 13, 4, 5);
    ctx.restore();
    ctx.strokeStyle = "#f5c84c";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  ctx.restore();
}

function drawRemovedItemsPatches() {
  if (state.taken.cuerda) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(646, 400, 66, 25, 0.03, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#b26a43";
    ctx.fillRect(576, 372, 142, 58);
    [
      { y: 374, c: "#c0774e" }, { y: 386, c: "#a35d38" },
      { y: 398, c: "#bc724a" }, { y: 410, c: "#9a5532" }, { y: 422, c: "#b56c44" }
    ].forEach((b) => {
      ctx.fillStyle = b.c;
      ctx.fillRect(576, b.y, 142, 10);
      ctx.fillStyle = "#7a3e21";
      ctx.fillRect(576, b.y + 10, 142, 2);
    });
    ctx.restore();
  }

  if (state.taken.catalejo) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(1410, 424);
    ctx.lineTo(1504, 412);
    ctx.lineTo(1506, 441);
    ctx.lineTo(1414, 447);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "#aa6d3f";
    ctx.fillRect(1406, 410, 104, 42);
    ctx.fillStyle = "#b97b4a";
    ctx.fillRect(1410, 418, 96, 8);
    ctx.fillStyle = "#794825";
    ctx.fillRect(1410, 427, 96, 3);
    ctx.fillStyle = "#9c6236";
    ctx.fillRect(1410, 431, 96, 10);
    ctx.restore();
  }
}

function drawLanternGlow() {
  // Resplandor cálido parpadeante en los dos faroles de la izquierda (cubierta + escaleras al camarote)
  const pulse = 0.22 + 0.08 * Math.sin(tick * 0.09);
  const g1 = ctx.createRadialGradient(85, 214, 6, 85, 214, 68);
  g1.addColorStop(0, `rgba(255, 210, 100, ${pulse.toFixed(2)})`);
  g1.addColorStop(1, "rgba(255, 180, 60, 0)");
  ctx.fillStyle = g1;
  ctx.fillRect(16, 145, 140, 140);

  const g2 = ctx.createRadialGradient(168, 444, 4, 168, 444, 52);
  g2.addColorStop(0, `rgba(255, 195, 85, ${(pulse * 0.9).toFixed(2)})`);
  g2.addColorStop(1, "rgba(255, 160, 40, 0)");
  ctx.fillStyle = g2;
  ctx.fillRect(114, 392, 110, 105);
}

function drawDeckRadioCassette() {
  // Radiocassette retro ochentero apoyado sobre la tarima junto al timón (x=1304..1368, y=274..316)
  const rx = 1304;
  const ry = 274;
  const rw = 64;
  const rh = 40;
  const isPlaying = musicEnabled && ((customMusicLoaded && !customMusic.paused && !customMusic.ended) || !customMusicLoaded);
  const beat = isPlaying ? Math.abs(Math.sin(tick * 0.24)) : 0;

  ctx.save();

  // 1. Sombra de contacto sobre las tablas junto al timón
  ctx.fillStyle = "rgba(18, 9, 4, 0.50)";
  ctx.beginPath();
  ctx.ellipse(rx + rw * 0.5, ry + rh + 2, rw * 0.56, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // 2. Antena telescópica metálica inclinada hacia arriba-izquierda
  ctx.strokeStyle = "#3a4552";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(rx + 10, ry + 2);
  ctx.lineTo(rx - 4, ry - 20);
  ctx.stroke();

  ctx.strokeStyle = "#d9e4ee";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(rx + 10, ry + 1);
  ctx.lineTo(rx - 4, ry - 20);
  ctx.stroke();

  // Punta redonda metálica de la antena
  ctx.fillStyle = "#f2f7fc";
  ctx.fillRect(rx - 6, ry - 22, 4, 4);

  // 3. Asa de transporte superior metálica
  ctx.fillStyle = "#262d36";
  ctx.fillRect(rx + 13, ry - 8, 4, 9);
  ctx.fillRect(rx + rw - 17, ry - 8, 4, 9);
  ctx.fillRect(rx + 13, ry - 9, rw - 26, 4);
  ctx.fillStyle = "#b8c7d6";
  ctx.fillRect(rx + 15, ry - 8, rw - 30, 2);

  // 4. Botonera superior (Play / Stop / Rew / FF)
  const btnColors = ["#b85b3a", "#9aa8b6", "#9aa8b6", "#9aa8b6", "#d8b44c"];
  btnColors.forEach((col, i) => {
    const bx = rx + 20 + i * 5;
    const pressed = isPlaying && i === 4 ? 1 : 0;
    ctx.fillStyle = "#1c222b";
    ctx.fillRect(bx - 1, ry - 3 + pressed, 5, 4 - pressed);
    ctx.fillStyle = col;
    ctx.fillRect(bx, ry - 2 + pressed, 3, 2);
  });

  // 5. Carcasa principal vintage (acero oscuro + ribete plateado + base de latón envejecido)
  ctx.fillStyle = "#171c24";
  ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
  ctx.fillStyle = "#3a4350";
  ctx.fillRect(rx, ry, rw, rh);

  // Borde superior plateado y panel frontal cepillado
  ctx.fillStyle = "#8a98a8";
  ctx.fillRect(rx + 1, ry + 1, rw - 2, 4);
  ctx.fillStyle = "#272e38";
  ctx.fillRect(rx + 2, ry + 6, rw - 4, rh - 9);
  ctx.fillStyle = "#5f6e80";
  ctx.fillRect(rx + 1, ry + rh - 3, rw - 2, 2);

  // Patitas de goma
  ctx.fillStyle = "#12151a";
  ctx.fillRect(rx + 4, ry + rh, 6, 2);
  ctx.fillRect(rx + rw - 10, ry + rh, 6, 2);

  // 6. Altavoces izquierdo y derecho con vibración rítmica si suena la música
  const speakers = [rx + 12, rx + rw - 12];
  const spkY = ry + 24;
  speakers.forEach((sx) => {
    const rad = 9 + beat * 0.7;
    ctx.fillStyle = "#11161d";
    ctx.beginPath();
    ctx.arc(sx, spkY, rad + 1.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#8d9cab";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(sx, spkY, rad, 0, Math.PI * 2);
    ctx.stroke();

    // Rejilla interior pixelada
    ctx.fillStyle = "#1e2530";
    ctx.beginPath();
    ctx.arc(sx, spkY, rad - 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#536070";
    for (let gy = -4; gy <= 4; gy += 3) {
      for (let gx = -4; gx <= 4; gx += 3) {
        if (gx * gx + gy * gy <= 22) {
          ctx.fillRect(Math.round(sx + gx), Math.round(spkY + gy), 1.5, 1.5);
        }
      }
    }

    // Cono central brillante
    ctx.fillStyle = isPlaying ? "#d6e2ee" : "#7e8d9c";
    ctx.beginPath();
    ctx.arc(sx, spkY, 2.2 + beat * 0.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // 7. Dial de radio AM/FM superior (resplandor cálido ámbar al sonar)
  ctx.fillStyle = "#10161e";
  ctx.fillRect(rx + 23, ry + 8, 18, 6);
  ctx.fillStyle = isPlaying ? "#f6c94c" : "#5a6b78";
  ctx.fillRect(rx + 24, ry + 9, 16, 4);
  // Aguja roja del dial
  ctx.fillStyle = "#e03a2f";
  ctx.fillRect(rx + 31, ry + 9, 2, 4);

  // LED rojo indicador de encendido / PLAY
  ctx.fillStyle = isPlaying
    ? (Math.sin(tick * 0.18) > -0.2 ? "#ff463a" : "#9c1f1a")
    : "#4d2323";
  ctx.fillRect(rx + 42, ry + 9, 2, 2);

  // 8. Pletina de cassette central con ventana y dos carretes giratorios
  ctx.fillStyle = "#151a22";
  ctx.fillRect(rx + 23, ry + 16, 18, 16);
  ctx.strokeStyle = "#7b8a9b";
  ctx.lineWidth = 1;
  ctx.strokeRect(rx + 23.5, ry + 16.5, 17, 15);

  // Cinta marrón/crema dentro de la ventana
  ctx.fillStyle = "#2b221e";
  ctx.fillRect(rx + 25, ry + 19, 14, 9);
  ctx.fillStyle = "#d9c28a";
  ctx.fillRect(rx + 25, ry + 18, 14, 2);

  // Dos carretes de cassette (giran suavemente si la música está activa)
  const reelAngle = isPlaying ? tick * 0.14 : 0;
  [rx + 28.5, rx + 35.5].forEach((cx) => {
    const cy = ry + 23.5;
    ctx.fillStyle = "#f2e8cc";
    ctx.beginPath();
    ctx.arc(cx, cy, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1b1410";
    ctx.fillRect(Math.round(cx + Math.cos(reelAngle) * 1.1) - 0.5, Math.round(cy + Math.sin(reelAngle) * 1.1) - 0.5, 1.5, 1.5);
  });

  // 9. Notas musicales doradas flotando cuando está sonando la música
  if (isPlaying) {
    const notes = ["♪", "♫", "♪"];
    notes.forEach((sym, i) => {
      const phase = ((tick * 0.018 + i * 0.34) % 1);
      const nx = rx + 18 + i * 16 + Math.sin(phase * Math.PI * 2 + i) * 7;
      const ny = ry - 8 - phase * 28;
      const alpha = Math.sin(phase * Math.PI) * 0.92;
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = "bold 13px Georgia, serif";
      ctx.fillStyle = "#ffe574";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.78)";
      ctx.lineWidth = 2.5;
      ctx.strokeText(sym, nx, ny);
      ctx.fillText(sym, nx, ny);
      ctx.restore();
    });
  }

  ctx.restore();
}

function drawRonAlmiranteBottle(targetCtx, sc) {
  targetCtx.save();
  targetCtx.lineJoin = "round";
  targetCtx.lineCap = "round";
  targetCtx.strokeStyle = "#081c0f";
  targetCtx.lineWidth = Math.max(1.1, 1.5 * sc);

  // Silueta curva de botella de cristal verde esmeralda (cuello fino + hombros + cuerpo)
  const glassGrad = targetCtx.createLinearGradient(-8 * sc, -28 * sc, 8 * sc, 12 * sc);
  glassGrad.addColorStop(0, "#155429");
  glassGrad.addColorStop(0.28, "#2a964d");
  glassGrad.addColorStop(0.62, "#196634");
  glassGrad.addColorStop(1, "#0d381c");
  targetCtx.fillStyle = glassGrad;
  targetCtx.beginPath();
  targetCtx.moveTo(-3.4 * sc, -24 * sc);
  targetCtx.lineTo(3.4 * sc, -24 * sc);
  targetCtx.lineTo(3.9 * sc, -15 * sc);
  targetCtx.bezierCurveTo(7.8 * sc, -12 * sc, 8.2 * sc, -8 * sc, 8.0 * sc, 8.5 * sc);
  targetCtx.quadraticCurveTo(8.0 * sc, 12 * sc, 4.8 * sc, 12 * sc);
  targetCtx.lineTo(-4.8 * sc, 12 * sc);
  targetCtx.quadraticCurveTo(-8.0 * sc, 12 * sc, -8.0 * sc, 8.5 * sc);
  targetCtx.bezierCurveTo(-8.2 * sc, -8 * sc, -7.8 * sc, -12 * sc, -3.9 * sc, -15 * sc);
  targetCtx.closePath();
  targetCtx.fill();
  targetCtx.stroke();

  // Ron ámbar oscuro visible en el interior (clip dentro del cuerpo)
  targetCtx.save();
  targetCtx.clip();
  const rumGrad = targetCtx.createLinearGradient(-7 * sc, -4 * sc, 7 * sc, 12 * sc);
  rumGrad.addColorStop(0, "rgba(182, 92, 18, 0.58)");
  rumGrad.addColorStop(0.5, "rgba(116, 48, 8, 0.72)");
  rumGrad.addColorStop(1, "rgba(56, 20, 4, 0.85)");
  targetCtx.fillStyle = rumGrad;
  targetCtx.fillRect(-9 * sc, -5 * sc, 18 * sc, 18 * sc);
  // Menisco brillante del líquido
  targetCtx.fillStyle = "rgba(255, 208, 120, 0.36)";
  targetCtx.beginPath();
  targetCtx.ellipse(0, -5 * sc, 7.6 * sc, 1.5 * sc, 0, 0, Math.PI * 2);
  targetCtx.fill();
  targetCtx.restore();

  // Labio de cristal y corcho con lacre rojo escurriendo
  targetCtx.fillStyle = "#c99556";
  targetCtx.beginPath();
  targetCtx.roundRect(-3.1 * sc, -28.5 * sc, 6.2 * sc, 4.6 * sc, 1.2 * sc);
  targetCtx.fill();
  targetCtx.stroke();

  targetCtx.fillStyle = "#b91c22";
  targetCtx.beginPath();
  targetCtx.moveTo(-3.9 * sc, -24.5 * sc);
  targetCtx.lineTo(3.9 * sc, -24.5 * sc);
  targetCtx.lineTo(4.2 * sc, -21.2 * sc);
  targetCtx.quadraticCurveTo(2.4 * sc, -19.2 * sc, 1.4 * sc, -21.5 * sc);
  targetCtx.quadraticCurveTo(-0.5 * sc, -18.5 * sc, -2.1 * sc, -21.6 * sc);
  targetCtx.quadraticCurveTo(-3.3 * sc, -20.2 * sc, -4.1 * sc, -21.8 * sc);
  targetCtx.closePath();
  targetCtx.fill();
  targetCtx.stroke();

  // Etiqueta de pergamino con borde dorado y franja carmesí
  const lblGrad = targetCtx.createLinearGradient(-6.2 * sc, -4 * sc, 6.2 * sc, 6 * sc);
  lblGrad.addColorStop(0, "#fdf2d6");
  lblGrad.addColorStop(1, "#e1c48b");
  targetCtx.fillStyle = lblGrad;
  targetCtx.strokeStyle = "#8a5a18";
  targetCtx.lineWidth = Math.max(0.8, 1.0 * sc);
  targetCtx.beginPath();
  targetCtx.roundRect(-6.0 * sc, -3.8 * sc, 12.0 * sc, 9.6 * sc, 1.4 * sc);
  targetCtx.fill();
  targetCtx.stroke();

  // Franja roja + minicalavera blanca estilizada
  targetCtx.fillStyle = "#9e1920";
  targetCtx.fillRect(-5.0 * sc, 1.8 * sc, 10.0 * sc, 2.4 * sc);
  targetCtx.fillStyle = "#2b1910";
  targetCtx.beginPath();
  targetCtx.arc(0, -0.7 * sc, 1.9 * sc, 0, Math.PI * 2);
  targetCtx.fill();
  targetCtx.fillStyle = "#fff5dc";
  targetCtx.fillRect(-0.9 * sc, -1.1 * sc, 0.7 * sc, 0.7 * sc);
  targetCtx.fillRect(0.2 * sc, -1.1 * sc, 0.7 * sc, 0.7 * sc);

  // Reflejos especulares nítidos en el cristal (izquierda y hombro derecho)
  targetCtx.strokeStyle = "rgba(218, 255, 232, 0.78)";
  targetCtx.lineWidth = Math.max(1.0, 1.5 * sc);
  targetCtx.beginPath();
  targetCtx.moveTo(-5.4 * sc, -10.5 * sc);
  targetCtx.quadraticCurveTo(-6.2 * sc, -2 * sc, -5.6 * sc, 8.8 * sc);
  targetCtx.stroke();
  targetCtx.strokeStyle = "rgba(255, 255, 255, 0.58)";
  targetCtx.lineWidth = Math.max(0.7, 0.9 * sc);
  targetCtx.beginPath();
  targetCtx.moveTo(4.8 * sc, -10.2 * sc);
  targetCtx.quadraticCurveTo(5.8 * sc, -6.5 * sc, 5.6 * sc, -3.5 * sc);
  targetCtx.stroke();

  targetCtx.restore();
}

function drawMaleIdleRum(targetCtx, idleImg, w, h, anchorX, sc, tSec, el, dur) {
  // 4 fases suaves: sacar botella (0..0.85s), beber tragos lentos (0.85..dur-0.9s), guardar (dur-0.9..dur)
  const pullRaw = el < 0.85 ? el / 0.85 : (el > dur - 0.9 ? Math.max(0, (dur - el) / 0.9) : 1);
  const pull = pullRaw * pullRaw * (3 - 2 * pullRaw);
  const actionT = Math.max(0, el - 0.8);
  const swigPhase = Math.sin(actionT * 2.55);
  const isSwigging = pull > 0.82 && swigPhase > 0.08;
  const swigDepth = isSwigging ? Math.min(1, (swigPhase - 0.08) / 0.75) : 0;
  const gulpBob = swigDepth > 0.35 ? Math.sin(actionT * 14) * 1.4 * sc * swigDepth : 0;

  targetCtx.save();
  targetCtx.translate(0, Math.sin(tSec * 2.1) * 0.85 * sc + gulpBob);
  targetCtx.rotate((-0.025 - swigDepth * 0.085) * pull + Math.sin(tSec * 1.4) * 0.008);
  targetCtx.imageSmoothingEnabled = true;
  targetCtx.imageSmoothingQuality = "high";
  targetCtx.drawImage(idleImg, -w * anchorX, -h, w, h);

  targetCtx.lineJoin = "round";
  targetCtx.lineCap = "round";

  // Bolsillo de la casaca de donde saca la botella
  const pockX = 14 * sc;
  const pockY = -102 * sc;
  const mouthX = 11 * sc;
  const mouthY = -h * 0.77;
  const holdX = 24 * sc;
  const holdY = -h * 0.67;

  const bx = pockX + (holdX + (mouthX - holdX) * swigDepth - pockX) * pull;
  const by = pockY + (holdY + (mouthY - holdY) * swigDepth - pockY) * pull + Math.sin(pull * Math.PI) * -6 * sc;

  // Manga derecha articulada y sombreada (casaca/camisa del capitán)
  const shX = 16 * sc, shY = -h * 0.69;
  const wrX = bx + 4 * sc - swigDepth * 3 * sc;
  const wrY = by + 10 * sc - swigDepth * 14 * sc;
  const elbX = 28 * sc + 8 * sc * pull;
  const elbY = -h * 0.54 - 16 * sc * pull + swigDepth * 4 * sc;

  const slvGrad = targetCtx.createLinearGradient(shX, shY, elbX + 6 * sc, wrY);
  slvGrad.addColorStop(0, "#cfc5b6");
  slvGrad.addColorStop(0.5, "#f5efe6");
  slvGrad.addColorStop(1, "#ddd2c2");
  targetCtx.strokeStyle = "#21120c";
  targetCtx.lineWidth = Math.max(1.1, 1.4 * sc);
  targetCtx.fillStyle = slvGrad;
  targetCtx.beginPath();
  targetCtx.moveTo(shX - 4 * sc, shY - 4 * sc);
  targetCtx.quadraticCurveTo(elbX + 9 * sc, elbY - 4 * sc, wrX + 4.5 * sc, wrY + 2 * sc);
  targetCtx.lineTo(wrX - 4.5 * sc, wrY + 2 * sc);
  targetCtx.quadraticCurveTo(elbX - 6 * sc, elbY + 10 * sc, shX - 4 * sc, shY + 8 * sc);
  targetCtx.closePath();
  targetCtx.fill();
  targetCtx.stroke();

  // Puño doblado en la muñeca
  targetCtx.fillStyle = "#fff8ee";
  targetCtx.beginPath();
  targetCtx.roundRect(wrX - 5.2 * sc, wrY - 2.6 * sc, 10.4 * sc, 4.6 * sc, 2 * sc);
  targetCtx.fill();
  targetCtx.stroke();

  if (pull > 0.04) {
    targetCtx.save();
    targetCtx.translate(bx, by);
    // Girar botella hacia la boca cuando da un trago
    const rot = (0.35 * (1 - pull)) + (-0.25 * pull) + (-1.42 * swigDepth);
    targetCtx.rotate(rot);
    const bScale = (0.68 + 0.34 * pull) * 1.08;
    targetCtx.scale(bScale, bScale);
    drawRonAlmiranteBottle(targetCtx, sc);

    // Mano del capitán agarrando el cuerpo/cuello de la botella
    targetCtx.fillStyle = "#ebae8a";
    targetCtx.strokeStyle = "#2b160d";
    targetCtx.lineWidth = Math.max(1.0, 1.2 * sc);
    targetCtx.beginPath();
    targetCtx.roundRect(-2 * sc, -13 * sc, 10.5 * sc, 8.8 * sc, 3.2 * sc);
    targetCtx.fill();
    targetCtx.stroke();
    targetCtx.strokeStyle = "#9c5e3f";
    targetCtx.lineWidth = Math.max(0.7, 0.9 * sc);
    for (let fi = 0; fi < 3; fi++) {
      targetCtx.beginPath();
      targetCtx.moveTo(-1 * sc, (-10.8 + fi * 2.2) * sc);
      targetCtx.lineTo(7.4 * sc, (-10.8 + fi * 2.2) * sc);
      targetCtx.stroke();
    }
    targetCtx.restore();

    // Burbujas y vapor esmeralda/dorado al beber
    if (swigDepth > 0.25) {
      for (let i = 0; i < 3; i++) {
        const p = (tSec * 1.45 + i * 0.33) % 1;
        targetCtx.fillStyle = i % 2 === 0
          ? `rgba(176, 255, 198, ${(0.9 * (1 - p)).toFixed(2)})`
          : `rgba(255, 232, 148, ${(0.85 * (1 - p)).toFixed(2)})`;
        targetCtx.beginPath();
        targetCtx.arc(
          mouthX + (4 + Math.sin(tSec * 7 + i * 2) * 5) * sc,
          mouthY - (6 + p * 22) * sc,
          (1.8 + (1 - p) * 1.9) * sc,
          0, Math.PI * 2
        );
        targetCtx.fill();
      }
      // Pequeño "glup!" estilizado al tragar
      if (swigDepth > 0.65 && Math.sin(actionT * 8) > 0.2) {
        targetCtx.font = `bold ${Math.round(9.5 * sc)}px 'Courier New', monospace`;
        targetCtx.textAlign = "left";
        targetCtx.strokeStyle = "#1b0d06";
        targetCtx.lineWidth = 2.6;
        targetCtx.fillStyle = "#ffe896";
        const gy = mouthY - 14 * sc - Math.sin(actionT * 6) * 3 * sc;
        targetCtx.strokeText("glup!", mouthX + 12 * sc, gy);
        targetCtx.fillText("glup!", mouthX + 12 * sc, gy);
      }
    }
  }
  targetCtx.restore();
}

function drawFemaleIdleMirror(targetCtx, idleImg, w, h, anchorX, sc, tSec, el, dur) {
  const smooth = (x) => {
    const c = Math.max(0, Math.min(1, x));
    return c * c * (3 - 2 * c);
  };

  // === VERSIÓN HD PIXEL-ART: saca lentamente el espejo, se mira y se peina con fluidez ===
  const holdImg = images.femaleMirrorHold;
  const combImg = images.femaleMirrorComb;
  const hdReady = holdImg && holdImg.complete && holdImg.naturalWidth > 0 &&
                  combImg && combImg.complete && combImg.naturalWidth > 0;
  if (hdReady) {
    // 0.0..1.2s: saca el espejo lentamente | 1.2..2.1s: se mira | 2.1..5.7s: se peina (3 pasadas) | 5.7..dur: guarda el espejo
    const fadeIn = smooth(el / 1.2);
    const fadeOut = el > dur - 1.15 ? smooth((dur - el) / 1.15) : 1;
    const mirrorAlpha = Math.min(fadeIn, fadeOut);

    let combMix = 0;
    if (el > 2.0 && el < dur - 1.65) {
      const combEnv = Math.min(smooth((el - 2.0) / 0.55), smooth((dur - 1.65 - el) / 0.55));
      const strokeWave = 0.5 + 0.5 * Math.sin((el - 2.0) * 3.1 - Math.PI * 0.5);
      combMix = combEnv * strokeWave;
    }

    const breathY = Math.sin(tSec * 2.1) * 1.1 * sc;
    const sway = (Math.sin(tSec * 1.45) * 0.014 + combMix * 0.016) * mirrorAlpha;
    const squash = 1 + Math.sin(tSec * 2.1) * 0.007;

    const drawCentered = (im, alpha) => {
      if (alpha <= 0.01) return;
      const dw = h * (im.naturalWidth / im.naturalHeight);
      targetCtx.save();
      targetCtx.globalAlpha = alpha;
      targetCtx.drawImage(im, -dw * 0.5, -h, dw, h);
      targetCtx.restore();
    };

    targetCtx.save();
    targetCtx.translate(0, breathY);
    targetCtx.rotate(sway);
    targetCtx.scale(1 / squash, squash);
    targetCtx.imageSmoothingEnabled = true;
    targetCtx.imageSmoothingQuality = "high";

    // Transición suave entre reposo -> espejo -> cepillándose el pelo -> espejo -> reposo
    drawCentered(idleImg, 1 - mirrorAlpha);
    drawCentered(holdImg, mirrorAlpha * (1 - combMix));
    drawCentered(combImg, mirrorAlpha * combMix);

    // Destellos dorados sutiles en el espejo y la melena recién peinada
    if (mirrorAlpha > 0.55) {
      const spA = (0.45 + 0.55 * Math.sin(tSec * 5.2)) * mirrorAlpha;
      targetCtx.fillStyle = `rgba(255, 242, 168, ${spA.toFixed(2)})`;
      const spX = combMix > 0.35 ? 36 * sc : -34 * sc;
      const spY = -h * 0.72 + Math.sin(tSec * 3.4) * 5 * sc;
      const r = (2.8 + 1.4 * Math.sin(tSec * 6.0)) * sc;
      targetCtx.beginPath();
      targetCtx.moveTo(spX, spY - r * 1.7);
      targetCtx.lineTo(spX + r * 0.45, spY - r * 0.45);
      targetCtx.lineTo(spX + r * 1.7, spY);
      targetCtx.lineTo(spX + r * 0.45, spY + r * 0.45);
      targetCtx.lineTo(spX, spY + r * 1.7);
      targetCtx.lineTo(spX - r * 0.45, spY + r * 0.45);
      targetCtx.lineTo(spX - r * 1.7, spY);
      targetCtx.lineTo(spX - r * 0.45, spY - r * 0.45);
      targetCtx.closePath();
      targetCtx.fill();
    }

    targetCtx.restore();
    return;
  }

  // Fases naturales y fluidas (dur ~ 7.4s):
  // 1) 0.00..1.05s: saca el espejo del bolsillo derecho en arco suave
  // 2) 1.05..5.65s: se mira en el espejo y se peina la melena con 3 pasadas largas del peine
  // 3) 5.65..6.35s: baja el peine y se mira un instante satisfecha (con destello)
  // 4) 6.35..dur:   guarda el espejo de vuelta en el bolsillo con naturalidad
  const mirrorOutEnd = 1.05;
  const mirrorInStart = dur - 1.05;
  const pull = el < mirrorOutEnd
    ? smooth(el / mirrorOutEnd)
    : (el > mirrorInStart ? smooth((dur - el) / 1.05) : 1);
  const isTucking = el > mirrorInStart;

  const combInStart = 0.52;
  const combInEnd = 1.25;
  const combOutStart = dur - 1.75;
  const combOutEnd = dur - 1.02;
  const combPull = el < combInEnd
    ? smooth((el - combInStart) / (combInEnd - combInStart))
    : (el > combOutStart ? smooth((combOutEnd - el) / (combOutEnd - combOutStart)) : 1);

  const actionT = Math.max(0, el - 1.15);
  const admirePhase = el > dur - 1.75 && el < dur - 0.95;

  // Balanceo orgánico del torso y respiración natural
  const breathY = Math.sin(tSec * 2.2) * 0.95 * sc;
  const bodySway = (Math.sin(actionT * 1.45) * 0.016 + (admirePhase ? 0.022 : 0)) * pull;
  const bodySquash = 1 + Math.sin(tSec * 2.2) * 0.008;

  targetCtx.save();
  targetCtx.translate(0, breathY);
  targetCtx.rotate(bodySway);
  targetCtx.scale(1 / bodySquash, bodySquash);
  targetCtx.imageSmoothingEnabled = true;
  targetCtx.imageSmoothingQuality = "high";
  targetCtx.drawImage(idleImg, -w * anchorX, -h, w, h);

  targetCtx.lineJoin = "round";
  targetCtx.lineCap = "round";

  // Helper: manga blanca abullonada con pliegue de sombra + puño de encaje
  const drawPirateSleeve = (sx, sy, ex, ey, wx, wy, flipShade) => {
    const g = targetCtx.createLinearGradient(sx, sy, ex + (flipShade ? -6 : 6) * sc, wy);
    g.addColorStop(0, "#cabfb0");
    g.addColorStop(0.38, "#f9f4ec");
    g.addColorStop(0.72, "#f0e8db");
    g.addColorStop(1, "#d1c6b6");

    // Sombra sutil proyectada por la manga sobre el torso
    targetCtx.save();
    targetCtx.strokeStyle = "rgba(32, 16, 12, 0.22)";
    targetCtx.lineWidth = Math.max(3, 5.2 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(sx, sy + 4 * sc);
    targetCtx.quadraticCurveTo(ex, ey + 6 * sc, wx, wy + 4 * sc);
    targetCtx.stroke();
    targetCtx.restore();

    // Contorno principal de la manga abullonada
    targetCtx.strokeStyle = "#241412";
    targetCtx.lineWidth = Math.max(1.1, 1.38 * sc);
    targetCtx.fillStyle = g;
    targetCtx.beginPath();
    targetCtx.moveTo(sx - 3.6 * sc, sy - 4.2 * sc);
    targetCtx.bezierCurveTo(
      sx + (ex - sx) * 0.45, sy - 6.5 * sc,
      ex + (flipShade ? -9 : 9) * sc, ey - 7 * sc,
      wx + 4.4 * sc, wy + 0.5 * sc
    );
    targetCtx.lineTo(wx - 4.6 * sc, wy + 0.8 * sc);
    targetCtx.bezierCurveTo(
      ex + (flipShade ? 7 : -7) * sc, ey + 9.2 * sc,
      sx + (ex - sx) * 0.35, sy + 9.2 * sc,
      sx - 4.6 * sc, sy + 6.4 * sc
    );
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.stroke();

    // Pliegue suave interior cerca del codo para dar volumen de tela
    targetCtx.strokeStyle = "rgba(128, 108, 92, 0.55)";
    targetCtx.lineWidth = Math.max(0.8, 1.0 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(ex - 2.5 * sc, ey - 1.5 * sc);
    targetCtx.quadraticCurveTo(ex + 2 * sc, ey + 2.5 * sc, ex - 0.5 * sc, ey + 5.8 * sc);
    targetCtx.stroke();

    // Puño de encaje blanco con borde ondulado
    const cuffAng = Math.atan2(wy - ey, wx - ex) - Math.PI * 0.5;
    targetCtx.save();
    targetCtx.translate(wx, wy);
    targetCtx.rotate(cuffAng);
    targetCtx.fillStyle = "#fffaf2";
    targetCtx.strokeStyle = "#241412";
    targetCtx.lineWidth = Math.max(0.95, 1.2 * sc);
    targetCtx.beginPath();
    targetCtx.roundRect(-5.8 * sc, -2.5 * sc, 11.6 * sc, 4.8 * sc, 2.2 * sc);
    targetCtx.fill();
    targetCtx.stroke();
    targetCtx.strokeStyle = "#d9cfc2";
    targetCtx.lineWidth = Math.max(0.7, 0.85 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-4.2 * sc, 0.8 * sc);
    targetCtx.lineTo(4.2 * sc, 0.8 * sc);
    targetCtx.stroke();
    targetCtx.restore();
  };

  // Bolsillo de cuero/tela en la cadera derecha de donde sale y vuelve el espejo
  const pockX = 11.5 * sc;
  const pockY = -h * 0.485;
  if (pull < 0.96) {
    targetCtx.save();
    const openAmt = 1 - Math.abs(pull - 0.35) / 0.65;
    targetCtx.fillStyle = `rgba(34, 18, 14, ${(0.55 + Math.max(0, openAmt) * 0.25).toFixed(2)})`;
    targetCtx.beginPath();
    targetCtx.ellipse(pockX + 2 * sc, pockY + 3 * sc, 8.2 * sc, (2.6 + Math.max(0, openAmt) * 1.4) * sc, 0.14, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.strokeStyle = "rgba(182, 134, 72, 0.55)";
    targetCtx.lineWidth = Math.max(0.8, 1.0 * sc);
    targetCtx.stroke();
    targetCtx.restore();
  }

  // 1. BRAZO DERECHO: saca el espejo dorado ornamentado y lo orienta hacia su rostro
  const arcOut = Math.sin(pull * Math.PI) * 11 * sc;
  const mirBob = Math.sin(actionT * 2.1) * 1.8 * sc;
  const mirTiltExtra = admirePhase ? -0.09 : Math.sin(actionT * 1.65) * 0.045;
  const mirHoldX = 36 * sc + Math.sin(actionT * 1.65) * 1.4 * sc + (admirePhase ? -1.5 * sc : 0);
  const mirHoldY = -h * 0.805 + mirBob;
  const mx = pockX + (mirHoldX - pockX) * pull + arcOut;
  const my = pockY + (mirHoldY - pockY) * pull;

  const rShX = 12.5 * sc, rShY = -h * 0.675;
  const rWrX = mx - 1.2 * sc, rWrY = my + 18.5 * sc;
  const rElbX = 25 * sc + 6.5 * sc * pull + arcOut * 0.35;
  const rElbY = -h * 0.545 - 16.5 * sc * pull;

  drawPirateSleeve(rShX, rShY, rElbX, rElbY, rWrX, rWrY, false);

  if (pull > 0.04) {
    targetCtx.save();
    targetCtx.translate(mx, my);
    const mirRot = (-0.88 * (1 - pull)) + (isTucking ? 0.16 * (1 - pull) : 0) + mirTiltExtra * pull;
    targetCtx.rotate(mirRot);
    const mirScale = 0.56 + 0.46 * pull;
    targetCtx.scale(mirScale, mirScale);

    // Clip sutil al bolsillo mientras entra o sale
    if (pull < 0.32) {
      targetCtx.globalAlpha = Math.min(1, pull / 0.24);
    }

    // Mango esculpido dorado con relieve acanalado y pomo con anilla
    const handleGrad = targetCtx.createLinearGradient(-3.4 * sc, 10 * sc, 3.4 * sc, 27 * sc);
    handleGrad.addColorStop(0, "#fff0a8");
    handleGrad.addColorStop(0.45, "#dda02a");
    handleGrad.addColorStop(1, "#7d4f0a");
    targetCtx.strokeStyle = "#2b160a";
    targetCtx.lineWidth = Math.max(1.0, 1.3 * sc);
    targetCtx.fillStyle = handleGrad;
    targetCtx.beginPath();
    targetCtx.roundRect(-3.0 * sc, 11 * sc, 6.0 * sc, 16.2 * sc, 2.8 * sc);
    targetCtx.fill();
    targetCtx.stroke();

    // Pomo ornamental inferior
    targetCtx.fillStyle = "#ffe073";
    targetCtx.beginPath();
    targetCtx.arc(0, 27.6 * sc, 3.6 * sc, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();

    // Filigrana lateral y cresta superior barroca del marco dorado
    const frameGrad = targetCtx.createLinearGradient(-13 * sc, -17 * sc, 13 * sc, 16 * sc);
    frameGrad.addColorStop(0, "#fff7c4");
    frameGrad.addColorStop(0.35, "#f0bf42");
    frameGrad.addColorStop(0.7, "#c98b1e");
    frameGrad.addColorStop(1, "#7a4e0c");
    targetCtx.fillStyle = frameGrad;
    // Scroll superior
    targetCtx.beginPath();
    targetCtx.arc(0, -16.0 * sc, 3.6 * sc, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();
    // Scrolles laterales
    targetCtx.beginPath();
    targetCtx.arc(-11.2 * sc, -1.2 * sc, 2.3 * sc, 0, Math.PI * 2);
    targetCtx.arc(11.2 * sc, -1.2 * sc, 2.3 * sc, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();
    // Marco ovalado principal biselado
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, 12.8 * sc, 15.8 * sc, -0.09, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();

    // Rubí facetado en la cresta + perlas doradas alrededor
    targetCtx.fillStyle = "#cf2043";
    targetCtx.beginPath();
    targetCtx.arc(0, -16.0 * sc, 1.7 * sc, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.fillStyle = "rgba(255, 220, 225, 0.85)";
    targetCtx.beginPath();
    targetCtx.arc(-0.5 * sc, -16.6 * sc, 0.6 * sc, 0, Math.PI * 2);
    targetCtx.fill();

    // Bisel interior oscuro para dar profundidad real al cristal
    targetCtx.fillStyle = "#5c3b09";
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, 9.7 * sc, 12.6 * sc, -0.09, 0, Math.PI * 2);
    targetCtx.fill();

    // Cristal reflectante con reflejo detallado de la capitana (melena pelirroja, rostro, ojos, sonrisa)
    const glassGrad = targetCtx.createLinearGradient(-9 * sc, -12 * sc, 9 * sc, 12 * sc);
    glassGrad.addColorStop(0, "#ebfcff");
    glassGrad.addColorStop(0.45, "#94dff7");
    glassGrad.addColorStop(1, "#4e97bf");
    targetCtx.fillStyle = glassGrad;
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, 9.0 * sc, 11.9 * sc, -0.09, 0, Math.PI * 2);
    targetCtx.fill();

    targetCtx.save();
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, 8.9 * sc, 11.7 * sc, -0.09, 0, Math.PI * 2);
    targetCtx.clip();

    // Silueta reflejada del cabello pelirrojo ondulado
    targetCtx.fillStyle = "rgba(176, 58, 22, 0.72)";
    targetCtx.beginPath();
    targetCtx.ellipse(-0.6 * sc, 0.6 * sc, 6.4 * sc, 8.2 * sc, -0.08, 0, Math.PI * 2);
    targetCtx.fill();

    // Reflejo del rostro
    targetCtx.fillStyle = "rgba(250, 204, 174, 0.82)";
    targetCtx.beginPath();
    targetCtx.ellipse(-0.8 * sc, 1.3 * sc, 4.1 * sc, 5.1 * sc, -0.08, 0, Math.PI * 2);
    targetCtx.fill();

    // Pañuelo/bandana roja pirata reflejado
    targetCtx.fillStyle = "rgba(186, 30, 42, 0.78)";
    targetCtx.beginPath();
    targetCtx.ellipse(-0.7 * sc, -2.5 * sc, 4.7 * sc, 1.9 * sc, -0.1, Math.PI, Math.PI * 2);
    targetCtx.fill();

    // Ojos y sonrisa sutil en el reflejo
    targetCtx.fillStyle = "rgba(42, 22, 16, 0.78)";
    targetCtx.fillRect(Math.round(-2.6 * sc), Math.round(0.2 * sc), Math.round(1.2 * sc), Math.round(1.2 * sc));
    targetCtx.fillRect(Math.round(0.3 * sc), Math.round(0.2 * sc), Math.round(1.2 * sc), Math.round(1.2 * sc));
    targetCtx.strokeStyle = "rgba(168, 52, 48, 0.75)";
    targetCtx.lineWidth = Math.max(0.7, 0.9 * sc);
    targetCtx.beginPath();
    targetCtx.arc(-0.5 * sc, 2.5 * sc, 1.6 * sc, 0.2, Math.PI - 0.2);
    targetCtx.stroke();

    // Reflejo diagonal brillante deslizándose suavemente por el cristal
    const glintShift = ((tSec * 0.95) % 1) * 28 * sc - 14 * sc;
    targetCtx.strokeStyle = "rgba(255, 255, 255, 0.86)";
    targetCtx.lineWidth = Math.max(1.5, 2.3 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-12 * sc, -3 * sc + glintShift);
    targetCtx.lineTo(12 * sc, -13 * sc + glintShift);
    targetCtx.stroke();
    targetCtx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    targetCtx.lineWidth = Math.max(0.8, 1.1 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-12 * sc, 1.5 * sc + glintShift);
    targetCtx.lineTo(12 * sc, -8.5 * sc + glintShift);
    targetCtx.stroke();
    targetCtx.restore();

    // Mano derecha sujetando el mango con pulgar y dedos curvados
    targetCtx.fillStyle = "#f4c2a4";
    targetCtx.strokeStyle = "#2b1610";
    targetCtx.lineWidth = Math.max(1.0, 1.2 * sc);
    targetCtx.beginPath();
    targetCtx.roundRect(-5.3 * sc, 14.8 * sc, 10.6 * sc, 8.6 * sc, 3.2 * sc);
    targetCtx.fill();
    targetCtx.stroke();
    // Sombra de dedos
    targetCtx.strokeStyle = "#9c6244";
    targetCtx.lineWidth = Math.max(0.75, 0.9 * sc);
    for (let fi = 0; fi < 3; fi++) {
      targetCtx.beginPath();
      targetCtx.moveTo(-4.4 * sc, (17.0 + fi * 2.1) * sc);
      targetCtx.lineTo(4.4 * sc, (17.0 + fi * 2.1) * sc);
      targetCtx.stroke();
    }
    targetCtx.restore();
  }

  // 2. BRAZO IZQUIERDO: se peina la melena pelirroja con 3 pasadas largas y suaves usando un peine de carey
  const strokeCycle = (actionT * 0.66) % 1;
  const strokeDown = strokeCycle < 0.68
    ? (strokeCycle / 0.68)
    : (1 - (strokeCycle - 0.68) / 0.32);
  const strokeEase = smooth(strokeDown);
  const hairSweep = Math.sin(strokeEase * Math.PI);

  const restCX = -15.5 * sc, restCY = -h * 0.49;
  const activeCX = -10.0 * sc - hairSweep * 7.8 * sc;
  const activeCY = -h * 0.875 + strokeEase * (h * 0.175);
  const combX = restCX + (activeCX - restCX) * combPull;
  const combY = restCY + (activeCY - restCY) * combPull;

  // Mechones de cabello pelirrojo ondulado levantándose y brillando al paso del peine
  if (combPull > 0.42) {
    targetCtx.save();
    targetCtx.strokeStyle = "rgba(178, 58, 20, 0.92)";
    targetCtx.lineWidth = Math.max(2.0, 2.8 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-7.2 * sc, -h * 0.855);
    targetCtx.bezierCurveTo(
      combX - 3.5 * sc, combY - 1 * sc,
      combX - 6.5 * sc - hairSweep * 4 * sc, combY + 16 * sc,
      -13.5 * sc - hairSweep * 7 * sc, -h * 0.615
    );
    targetCtx.stroke();

    // Segundo mechón más fino
    targetCtx.strokeStyle = "rgba(218, 92, 34, 0.86)";
    targetCtx.lineWidth = Math.max(1.3, 1.8 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-5.8 * sc, -h * 0.84);
    targetCtx.bezierCurveTo(
      combX - 1 * sc, combY + 2 * sc,
      combX - 4 * sc - hairSweep * 3 * sc, combY + 13 * sc,
      -10.2 * sc - hairSweep * 5 * sc, -h * 0.635
    );
    targetCtx.stroke();

    // Reflejo cobrizo dorado en el pelo recién peinado
    targetCtx.strokeStyle = "rgba(255, 198, 118, 0.85)";
    targetCtx.lineWidth = Math.max(0.85, 1.2 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-6.2 * sc, -h * 0.835);
    targetCtx.quadraticCurveTo(combX - 0.5 * sc, combY + 4 * sc, -11 * sc - hairSweep * 4 * sc, -h * 0.65);
    targetCtx.stroke();
    targetCtx.restore();
  }

  // Manga izquierda articulada y sombreada
  const lShX = -12 * sc, lShY = -h * 0.675;
  const lElbX = -28 * sc - hairSweep * 4.5 * sc;
  const lElbY = -h * 0.595 - 16.5 * sc * combPull + strokeEase * 9.5 * sc * combPull;
  drawPirateSleeve(lShX, lShY, lElbX, lElbY, combX - 1 * sc, combY + 5 * sc, true);

  // Peine de carey y oro con púas finas + mano izquierda sujetándolo
  if (combPull > 0.05) {
    targetCtx.save();
    targetCtx.translate(combX, combY);
    targetCtx.rotate(-0.56 + strokeEase * 0.44);
    targetCtx.globalAlpha = Math.min(1, combPull / 0.25);

    // Lomo curvado de carey con ribete dorado
    const combGrad = targetCtx.createLinearGradient(-10 * sc, -4.5 * sc, 10 * sc, 2 * sc);
    combGrad.addColorStop(0, "#f2b254");
    combGrad.addColorStop(0.42, "#9c4e14");
    combGrad.addColorStop(1, "#542708");
    targetCtx.strokeStyle = "#241206";
    targetCtx.lineWidth = Math.max(0.95, 1.2 * sc);
    targetCtx.fillStyle = combGrad;
    targetCtx.beginPath();
    targetCtx.roundRect(-10 * sc, -3.8 * sc, 20 * sc, 4.8 * sc, 2.2 * sc);
    targetCtx.fill();
    targetCtx.stroke();

    // Ribete dorado brillante en el lomo
    targetCtx.strokeStyle = "rgba(255, 224, 128, 0.85)";
    targetCtx.lineWidth = Math.max(0.75, 0.95 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-7.8 * sc, -2.1 * sc);
    targetCtx.lineTo(7.8 * sc, -2.1 * sc);
    targetCtx.stroke();

    // 8 púas afiladas de carey claro
    targetCtx.fillStyle = "#f4cb84";
    targetCtx.strokeStyle = "#3b1d07";
    targetCtx.lineWidth = Math.max(0.55, 0.65 * sc);
    for (let ti = 0; ti < 8; ti++) {
      const tx = (-8.2 + ti * 2.25) * sc;
      targetCtx.beginPath();
      targetCtx.roundRect(tx, 1.0 * sc, 1.35 * sc, 5.4 * sc, 0.6 * sc);
      targetCtx.fill();
      targetCtx.stroke();
    }

    // Mano izquierda con dedos cerrados sosteniendo el extremo del peine
    targetCtx.fillStyle = "#f4c2a4";
    targetCtx.strokeStyle = "#2b1610";
    targetCtx.lineWidth = Math.max(0.95, 1.15 * sc);
    targetCtx.beginPath();
    targetCtx.roundRect(-11.2 * sc, -5.0 * sc, 8.8 * sc, 7.6 * sc, 3.0 * sc);
    targetCtx.fill();
    targetCtx.stroke();
    targetCtx.strokeStyle = "#9c6244";
    targetCtx.lineWidth = Math.max(0.7, 0.85 * sc);
    targetCtx.beginPath();
    targetCtx.moveTo(-8.5 * sc, -1.8 * sc);
    targetCtx.lineTo(-3.2 * sc, -1.8 * sc);
    targetCtx.moveTo(-8.5 * sc, 0.4 * sc);
    targetCtx.lineTo(-3.2 * sc, 0.4 * sc);
    targetCtx.stroke();
    targetCtx.restore();
  }

  // Destellos dorados nítidos en el espejo y en el pelo recién peinado
  if (pull > 0.78 && Math.sin(tSec * 4.6) > 0.12) {
    targetCtx.fillStyle = "#fff9c4";
    const sx = mx + 9.5 * sc, sy = my - 13.5 * sc;
    targetCtx.fillRect(Math.round(sx - 3.6 * sc), Math.round(sy - 0.8 * sc), Math.round(7.2 * sc), Math.round(1.6 * sc));
    targetCtx.fillRect(Math.round(sx - 0.8 * sc), Math.round(sy - 3.6 * sc), Math.round(1.6 * sc), Math.round(7.2 * sc));
  }
  if (combPull > 0.65 && Math.sin(tSec * 5.6 + 1.2) > 0.25) {
    targetCtx.fillStyle = "rgba(255, 232, 162, 0.92)";
    const hx = combX + 7.5 * sc, hy = combY + 4.5 * sc;
    targetCtx.fillRect(Math.round(hx - 2.6 * sc), Math.round(hy - 0.7 * sc), Math.round(5.2 * sc), Math.round(1.4 * sc));
    targetCtx.fillRect(Math.round(hx - 0.7 * sc), Math.round(hy - 2.6 * sc), Math.round(1.4 * sc), Math.round(5.2 * sc));
  }
  targetCtx.restore();
}

// Animación fluida compartida para los trajes de Batman y Robin (ciclo real de 4 frames al caminar + respiración en reposo)
function drawHeroBatSuit(targetCtx, id, img, sh, isWalking, stride, tSec) {
  const key = id === "female" ? "female" : "male";
  const walkSheet = key === "male" ? images.maleBatmanWalk : images.femaleRobinWalk;
  const breath = Math.sin(tSec * 2.3 + (key === "female" ? 1.5 : 0));

  targetCtx.imageSmoothingEnabled = true;
  targetCtx.imageSmoothingQuality = "high";

  if (isWalking && walkSheet && walkSheet.complete && walkSheet.naturalWidth > 0) {
    const frame = Math.floor(stride / 32) % 4;
    const cellW = walkSheet.naturalWidth / 4;
    const cellH = walkSheet.naturalHeight;
    const dw = sh * (cellW / cellH);
    // Leve vaivén vertical y respiración para dar aún más fluidez al ciclo de 4 frames
    const bob = -Math.abs(Math.sin(stride * 0.095)) * (sh * 0.012);
    targetCtx.save();
    targetCtx.translate(0, bob);
    targetCtx.drawImage(
      walkSheet,
      Math.floor(frame * cellW), 0, Math.floor(cellW), cellH,
      -dw * 0.5, -sh, dw, sh
    );
    targetCtx.restore();
    return;
  }

  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sw = sh * (img.naturalWidth / img.naturalHeight);
  const idleSy = 1 + breath * 0.011;
  const idleSx = 1 - breath * 0.005;
  targetCtx.save();
  targetCtx.translate(0, breath * (sh * 0.004));
  targetCtx.scale(idleSx, idleSy);
  targetCtx.drawImage(img, -sw * 0.5, -sh, sw, sh);
  targetCtx.restore();
}

function drawPirateSprite(c) {
  const meta = SPRITE_META[c.id];
  const sc = scaleForY(c.y);
  const isFallen = c.id === "male" && c.fallenTimer > 0;
  const isRecovering = c.id === "male" && c.recoverTimer > 0;
  const isWalking = !isFallen && !isRecovering && c.moving && c.followDelay <= 0 && c.speedCur > 14;
  const isKicking = c.id === "female" && c.kickTimer > 0;

  // Sombra en cubierta
  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.4)";
  ctx.beginPath();
  ctx.ellipse(c.x, c.y - 2, (isFallen ? 54 : meta.shadowRx) * sc, (isFallen ? 13 : 9) * sc, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const isDrinkingRum = c.id === "male" && (c.rumDrinkTimer || 0) > 0;
  const sobJitterX = (c.sobTimer > 0 || (isFallen && !c.rumFaintActive)) ? Math.sin(tick * 1.45) * 2.2 : 0;
  const hopY = c.hitHop > 0 ? -Math.sin((c.hitHop / 0.35) * Math.PI) * 20 : 0;
  const hearHop = c.hearBounce > 0 ? -Math.sin((c.hearBounce / 0.24) * Math.PI) * 3.5 : 0;
  const idleBreath = (!isWalking && !isKicking && !isFallen && !isDrinkingRum) ? Math.sin(tick * 0.055 + (c.id === "male" ? 1.5 : 0)) * 0.9 : 0;
  const rumBob = isDrinkingRum ? -Math.abs(Math.sin(tick * 0.25)) * 3.2 * sc : 0;

  ctx.save();
  ctx.translate(Math.round(c.x + sobJitterX), Math.round(c.y + hopY + hearHop + idleBreath + rumBob));

  const fallenImg = (state.wearingBatSuits && images.maleBatmanFallen && images.maleBatmanFallen.complete && images.maleBatmanFallen.naturalWidth > 0)
    ? images.maleBatmanFallen
    : images.maleFallen;
  if (isFallen && fallenImg && fallenImg.complete && fallenImg.naturalWidth > 0) {
    const h = meta.fallenH * sc;
    const w = fallenImg === images.maleBatmanFallen ? h * (fallenImg.naturalWidth / fallenImg.naturalHeight) : meta.fallenW * sc;
    ctx.drawImage(fallenImg, -w * meta.fallenAnchorX, -h + 6 * sc, w, h);
    if (c.rumFaintActive) {
      // Estrellas de mareo girando sobre la cabeza al desmayarse por el ron
      for (let i = 0; i < 3; i++) {
        const a = tick * 0.14 + i * ((Math.PI * 2) / 3);
        const sx = Math.cos(a) * 28 * sc;
        const sy = -h * 0.62 + Math.sin(a) * 8 * sc;
        ctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#a8ff7a";
        ctx.beginPath();
        ctx.arc(sx, sy, 4.2 * sc, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = `bold ${Math.round(14 * sc)}px 'Courier New', monospace`;
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffe680";
      ctx.strokeStyle = "#1a0e06";
      ctx.lineWidth = 3;
      const hy = -h * 0.78 - Math.abs(Math.sin(tick * 0.08)) * 8 * sc;
      ctx.strokeText("Hic!", 10 * sc, hy);
      ctx.fillText("Hic!", 10 * sc, hy);
    }
    ctx.restore();
    return;
  }

  if (c.facing === -1) ctx.scale(-1, 1);
  if (isDrinkingRum) {
    ctx.rotate(-0.14 + Math.sin(tick * 0.25) * 0.04);
  }

  // Pequeño efecto de estiramiento/reincorporación al levantarse del suelo
  if (isRecovering) {
    const p = 1 - c.recoverTimer / 0.55; // 0 -> 1
    const scaleY = 0.72 + p * 0.28;
    const scaleX = 1.12 - p * 0.12;
    ctx.scale(scaleX, scaleY);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const heroSuitImg = state.wearingBatSuits
    ? (c.id === "male" ? images.maleBatman : images.femaleRobin)
    : null;
  if (!isKicking && heroSuitImg && heroSuitImg.complete && heroSuitImg.naturalWidth > 0) {
    drawHeroBatSuit(ctx, c.id, heroSuitImg, meta.idleH * sc, isWalking, c.strideDist || 0, tick * 0.0166);
  } else if (isKicking && images.femaleKick.complete && images.femaleKick.naturalWidth > 0) {
    const w = meta.kickW * sc;
    const h = meta.kickH * sc;
    ctx.drawImage(images.femaleKick, -w * meta.kickAnchorX, -h, w, h);
  } else if (isWalking) {
    const strip = c.id === "male" ? images.maleWalk : images.femaleWalk;
    if (strip.complete && strip.naturalWidth > 0) {
      const frame = Math.floor(c.strideDist / 34) % 4;
      const srcCellW = strip.naturalWidth / 4;
      const srcCellH = strip.naturalHeight;
      const sx = frame * srcCellW;
      const w = meta.walkCellW * sc;
      const h = meta.walkCellH * sc;
      ctx.drawImage(strip, sx, 0, srcCellW, srcCellH, -w * meta.walkAnchorX, -h, w, h);
    }
  } else {
    const idleImg = c.id === "male" ? images.maleIdle : images.femaleIdle;
    if (idleImg.complete && idleImg.naturalWidth > 0) {
      const w = meta.idleW * sc;
      const h = meta.idleH * sc;
      const tSec = tick * 0.0166;

      if (c.id === "male" && maleIdleMode === "guitar") {
        // === CAPITÁN TOCANDO EL POLLO DE GOMA COMO UNA GUITARRA (SPRITES HD) ===
        const gUp = images.maleGuitarUp;
        const gDn = images.maleGuitarDown;
        if (gUp && gUp.complete && gUp.naturalWidth > 0 && gDn && gDn.complete && gDn.naturalWidth > 0) {
          const strumPhase = Math.sin(tSec * 9.5);
          const mix = 0.5 + 0.5 * Math.tanh(strumPhase * 2.2); // cambio suave y enérgico arriba/abajo
          const rockBob = Math.abs(Math.sin(tSec * 6.8)) * 3.4 * sc;
          const rockTilt = Math.sin(tSec * 3.4) * 0.032;

          ctx.save();
          ctx.translate(0, rockBob);
          ctx.rotate(rockTilt);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";

          const wUp = h * (gUp.naturalWidth / gUp.naturalHeight);
          const wDn = h * (gDn.naturalWidth / gDn.naturalHeight);

          // Sutil cruce de fotogramas entre rasgueo arriba y solo de rock abajo
          ctx.save();
          ctx.globalAlpha = 1 - mix;
          ctx.drawImage(gUp, -wUp * 0.5, -h, wUp, h);
          ctx.restore();
          ctx.save();
          ctx.globalAlpha = mix;
          ctx.drawImage(gDn, -wDn * 0.5, -h, wDn, h);
          ctx.restore();

          // Arcos dorados de rasgueo rockero sobre la panza del pollo
          if (Math.abs(strumPhase) > 0.62) {
            ctx.strokeStyle = `rgba(255, 236, 128, ${(0.45 + 0.4 * Math.abs(strumPhase)).toFixed(2)})`;
            ctx.lineWidth = Math.max(1.3, 1.8 * sc);
            ctx.beginPath();
            ctx.arc(8 * sc, -h * 0.46 + strumPhase * 6 * sc, 18 * sc, -0.55, 0.55);
            ctx.stroke();
          }
          ctx.restore();
        } else {
        const rockBob = Math.abs(Math.sin(tSec * 7.8)) * 3.0 * sc;
        const rockTilt = Math.sin(tSec * 3.9) * 0.036;
        ctx.save();
        ctx.translate(0, rockBob);
        ctx.rotate(rockTilt);

        // 1. Cuerpo del Capitán sin el pollo colgando (recorte proporcional de maleIdle HD)
        const srcW = idleImg.naturalWidth;
        const srcH = idleImg.naturalHeight;
        const splitRatio = 0.65;
        const bodySrcW = Math.round(srcW * splitRatio);
        const bodyW = w * splitRatio;
        ctx.drawImage(idleImg, 0, 0, bodySrcW, srcH, -w * meta.idleAnchorX, -h, bodyW, h);

        // 2. El pollo de goma real girado en diagonal sobre el pecho como guitarra rockera
        const strum = Math.sin(tSec * 19.0);
        const neckBounce = Math.sin(tSec * 7.8);
        ctx.save();
        ctx.translate(10 * sc, -112 * sc + neckBounce * 1.8 * sc);
        ctx.rotate(-1.18 + neckBounce * 0.085);
        const chW = 34 * sc;
        const chH = 112 * sc;
        ctx.drawImage(
          idleImg,
          bodySrcW, Math.round(srcH * 0.30),
          srcW - bodySrcW, Math.round(srcH * 0.48),
          -chW * 0.5, -chH * 0.5, chW, chH
        );
        ctx.restore();

        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = "#24120a";
        ctx.lineWidth = Math.max(1.1, 1.3 * sc);

        // 3. Manga izquierda sombreada + puño dorado + dedos agarrando el cuello del pollo (mástil)
        const fretSlide = Math.sin(tSec * 5.4) * 3.2 * sc;
        const lHandX = 35 * sc + fretSlide;
        const lHandY = -128 * sc - fretSlide * 0.35;
        const lSleeveGrad = ctx.createLinearGradient(14 * sc, -135 * sc, lHandX, lHandY);
        lSleeveGrad.addColorStop(0, "#8e1414");
        lSleeveGrad.addColorStop(0.6, "#c82424");
        lSleeveGrad.addColorStop(1, "#e23a30");
        ctx.fillStyle = lSleeveGrad;
        ctx.beginPath();
        ctx.moveTo(15 * sc, -134 * sc);
        ctx.quadraticCurveTo(25 * sc, -135 * sc, lHandX - 4 * sc, lHandY - 2 * sc);
        ctx.lineTo(lHandX - 2 * sc, lHandY + 7 * sc);
        ctx.quadraticCurveTo(24 * sc, -121 * sc, 14 * sc, -124 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Puño dorado
        ctx.fillStyle = "#f2c94c";
        ctx.fillRect(Math.round(lHandX - 5 * sc), Math.round(lHandY - 2.5 * sc), Math.round(4.2 * sc), Math.round(9.5 * sc));
        ctx.strokeRect(Math.round(lHandX - 5 * sc), Math.round(lHandY - 2.5 * sc), Math.round(4.2 * sc), Math.round(9.5 * sc));
        // Mano con dedos rodeando el mástil
        ctx.fillStyle = "#ebb48c";
        ctx.beginPath();
        ctx.roundRect(lHandX - 1 * sc, lHandY - 3 * sc, 10.5 * sc, 10 * sc, 3.2 * sc);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = "#9c6848";
        ctx.lineWidth = Math.max(0.8, 0.9 * sc);
        for (let fi = 0; fi < 3; fi++) {
          ctx.beginPath();
          ctx.moveTo(lHandX + (2 + fi * 2.5) * sc, lHandY - 2.5 * sc);
          ctx.lineTo(lHandX + (2 + fi * 2.5) * sc, lHandY + 6.5 * sc);
          ctx.stroke();
        }

        // 4. Brazo derecho articulado (hombro -> codo -> muñeca) rasgueando al ritmo
        ctx.strokeStyle = "#24120a";
        ctx.lineWidth = Math.max(1.1, 1.3 * sc);
        const strumY = strum * 8.2 * sc;
        const rShX = -19 * sc, rShY = -132 * sc;
        const rElbX = -22 * sc, rElbY = -114 * sc + strumY * 0.25;
        const rWrX = 2 * sc, rWrY = -114 * sc + strumY;
        const rSleeveGrad = ctx.createLinearGradient(rShX, rShY, rWrX, rWrY);
        rSleeveGrad.addColorStop(0, "#7c1010");
        rSleeveGrad.addColorStop(0.55, "#b81d1d");
        rSleeveGrad.addColorStop(1, "#d92f26");
        ctx.fillStyle = rSleeveGrad;
        ctx.beginPath();
        ctx.moveTo(rShX - 4 * sc, rShY);
        ctx.quadraticCurveTo(rElbX - 6 * sc, rElbY + 5 * sc, rWrX - 4 * sc, rWrY + 5 * sc);
        ctx.lineTo(rWrX - 2 * sc, rWrY - 4 * sc);
        ctx.quadraticCurveTo(rElbX + 5 * sc, rElbY - 3 * sc, rShX + 6 * sc, rShY - 2 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Puño dorado derecho
        ctx.fillStyle = "#f2c94c";
        ctx.fillRect(Math.round(rWrX - 4.5 * sc), Math.round(rWrY - 4.5 * sc), Math.round(4.5 * sc), Math.round(9.5 * sc));
        ctx.strokeRect(Math.round(rWrX - 4.5 * sc), Math.round(rWrY - 4.5 * sc), Math.round(4.5 * sc), Math.round(9.5 * sc));
        // Mano derecha rasgueando
        ctx.fillStyle = "#ebb48c";
        ctx.beginPath();
        ctx.roundRect(rWrX, rWrY - 4.2 * sc, 10.5 * sc, 9.2 * sc, 3.2 * sc);
        ctx.fill();
        ctx.stroke();

        // Arcos dorados de rasgueo rockero
        if (Math.abs(strum) > 0.65) {
          ctx.strokeStyle = "rgba(255, 236, 128, 0.9)";
          ctx.lineWidth = Math.max(1.3, 1.5 * sc);
          ctx.beginPath();
          ctx.arc(14 * sc, -113 * sc + strumY * 0.5, 11 * sc, -0.55, 0.55);
          ctx.stroke();
        }
        ctx.restore();
        }
      } else if (c.id === "male" && !isDrinkingRum && maleIdleMode === "rum" && state.taken.botella_ron) {
        drawMaleIdleRum(ctx, idleImg, w, h, meta.idleAnchorX, sc, tSec, maleIdleElapsed, MALE_IDLE_DUR);
      } else if (c.id === "female" && femaleIdleMode === "mirror") {
        drawFemaleIdleMirror(ctx, idleImg, w, h, meta.idleAnchorX, sc, tSec, femaleIdleElapsed, FEMALE_IDLE_DUR);
      } else if (c.id === "female" && femaleIdleMode === "nails") {
        // === PIRATA SACA UNA LIMA DE UÑAS DEL BOLSILLO Y SE LIMA LAS UÑAS (MEJORA GRÁFICA v15) ===
        const dur = FEMALE_IDLE_DUR;
        const el = femaleIdleElapsed;
        const pullRaw = el < 0.82 ? el / 0.82 : (el > dur - 0.82 ? Math.max(0, (dur - el) / 0.82) : 1);
        const pull = pullRaw * pullRaw * (3 - 2 * pullRaw);
        const actionT = Math.max(0, el - 0.65);

        ctx.save();
        ctx.translate(0, Math.sin(tSec * 2.2) * 0.9 * sc);
        ctx.rotate(Math.sin(tSec * 1.8) * 0.014 * pull);
        ctx.drawImage(idleImg, -w * meta.idleAnchorX, -h, w, h);

        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.strokeStyle = "#261614";
        ctx.lineWidth = Math.max(1.1, 1.3 * sc);

        // 1. Mano izquierda levantada con elegancia frente al torso
        const hx = 10 * sc + 9 * sc * pull;
        const hy = -104 * sc + (-27 * sc) * pull + Math.sin(actionT * 2.4) * 1.3 * sc;
        const lArmGrad = ctx.createLinearGradient(-8 * sc, -134 * sc, hx, hy + 8 * sc);
        lArmGrad.addColorStop(0, "#d2c8ba");
        lArmGrad.addColorStop(0.55, "#f5f0e8");
        lArmGrad.addColorStop(1, "#dfd6c9");
        ctx.fillStyle = lArmGrad;
        ctx.beginPath();
        ctx.moveTo(-7 * sc, -135 * sc);
        ctx.quadraticCurveTo(2 * sc, -124 * sc, hx + 2 * sc, hy + 1 * sc);
        ctx.lineTo(hx, hy + 8.5 * sc);
        ctx.quadraticCurveTo(-2 * sc, -118 * sc, -10 * sc, -125 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Palma y dedos extendidos con uñas cuidadas
        ctx.fillStyle = "#f2bfa0";
        ctx.beginPath();
        ctx.roundRect(hx, hy, 13.5 * sc, 8.8 * sc, 3.0 * sc);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#ffbfd0";
        for (let fi = 0; fi < 4; fi++) {
          ctx.beginPath();
          ctx.roundRect(hx + (1.4 + fi * 2.85) * sc, hy - 2.4 * sc, 2.3 * sc, 3.3 * sc, 1 * sc);
          ctx.fill();
        }

        // 2. Mano derecha saca la lima de uñas del bolsillo y la frota suavemente
        const admirePause = (actionT % 3.0) > 2.32;
        const fileStroke = admirePause ? 0 : Math.sin(actionT * 14.5) * 6.8 * sc;
        const fileBaseX = 14 * sc + (hx + 8 * sc - 14 * sc) * pull;
        const fileBaseY = -98 * sc + (hy - 3.5 * sc - (-98 * sc)) * pull;
        const fx = fileBaseX + fileStroke * pull;
        const fy = fileBaseY + (admirePause ? -7.5 * sc : Math.abs(Math.cos(actionT * 14.5)) * 1.2 * sc);

        // Manga derecha llegando hasta la mano que sostiene la lima
        const rSleeveGrad = ctx.createLinearGradient(14 * sc, -138 * sc, fx + 8 * sc, fy);
        rSleeveGrad.addColorStop(0, "#d2c8ba");
        rSleeveGrad.addColorStop(0.55, "#f5f0e8");
        rSleeveGrad.addColorStop(1, "#dfd6c9");
        ctx.fillStyle = rSleeveGrad;
        ctx.beginPath();
        ctx.moveTo(13 * sc, -139 * sc);
        ctx.quadraticCurveTo(28 * sc, -120 * sc, fx + 9 * sc, fy - 1 * sc);
        ctx.lineTo(fx + 6 * sc, fy + 6 * sc);
        ctx.quadraticCurveTo(20 * sc, -114 * sc, 10 * sc, -130 * sc);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        if (pull > 0.05) {
          ctx.save();
          ctx.translate(fx, fy);
          ctx.rotate(-0.18 + (admirePause ? -0.34 : Math.sin(actionT * 14.5) * 0.08));
          // Cuerpo de la lima (emery board rosa coral con banda abrasiva)
          ctx.fillStyle = "#e85d92";
          ctx.beginPath();
          ctx.roundRect(-12.5 * sc, -2.7 * sc, 25 * sc, 5.4 * sc, 2.5 * sc);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#d0d6e0";
          ctx.fillRect(Math.round(-9.5 * sc), Math.round(-1.2 * sc), Math.round(19 * sc), Math.round(2.4 * sc));
          // Mano derecha sujetando la lima
          ctx.fillStyle = "#f2bfa0";
          ctx.beginPath();
          ctx.roundRect(4 * sc, -4.3 * sc, 9.0 * sc, 7.8 * sc, 2.8 * sc);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        if (pull > 0.78) {
          if (!admirePause && Math.sin(tSec * 16) > 0.25) {
            ctx.fillStyle = "rgba(255, 240, 248, 0.92)";
            ctx.fillRect(Math.round(hx + 4 * sc + fileStroke * 0.3), Math.round(hy - 5 * sc), Math.round(2 * sc), Math.round(2 * sc));
            ctx.fillRect(Math.round(hx + 9 * sc - fileStroke * 0.2), Math.round(hy - 7 * sc), Math.round(1.6 * sc), Math.round(1.6 * sc));
          } else if (admirePause) {
            ctx.fillStyle = "#fff6b8";
            ctx.fillRect(Math.round(hx + 4 * sc), Math.round(hy - 7 * sc), Math.round(5.5 * sc), Math.round(1.6 * sc));
            ctx.fillRect(Math.round(hx + 5.9 * sc), Math.round(hy - 8.9 * sc), Math.round(1.6 * sc), Math.round(5.5 * sc));
          }
        }
        ctx.restore();
      } else {
        ctx.drawImage(idleImg, -w * meta.idleAnchorX, -h, w, h);
      }
    }
  }

  if (isDrinkingRum) {
    ctx.save();
    ctx.translate(12 * sc, -meta.idleH * sc * 0.77);
    ctx.rotate(-0.95 - Math.abs(Math.sin(tick * 0.25)) * 0.25);
    ctx.scale(1.06, 1.06);
    drawRonAlmiranteBottle(ctx, sc);
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      const p = (tick * 0.08 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(170, 255, 195, ${(1 - p).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc((10 + Math.sin(tick * 0.2 + i) * 7) * sc, (-meta.idleH * sc * 0.84 - p * 22 * sc), (2.2 + (1 - p) * 1.6) * sc, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawActivePourataCrewSprite(c) {
  const img = images.pourata;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(c.y);
  const w = POURATA_NPC.w * sc;
  const h = POURATA_NPC.h * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const bob = isWalking ? -Math.abs(Math.sin(c.strideDist * 0.14)) * 5.5 * sc : Math.sin(tick * 0.05 + 0.8) * 0.9;
  const tilt = isWalking ? Math.sin(c.strideDist * 0.14) * 0.05 : 0;

  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.42)";
  ctx.beginPath();
  ctx.ellipse(c.x, c.y - 2, 26 * sc, 8 * sc, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(Math.round(c.x), Math.round(c.y + bob));
  if (tilt) ctx.rotate(tilt);
  if (c.facing === -1) ctx.scale(-1, 1);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, -w * POURATA_NPC.anchorX, -h, w, h);
  ctx.restore();
}

function computeCrewMotion(c, isWalking, sc, seed = 0) {
  if (isWalking) {
    const phase = (c.strideDist || 0) * 0.135;
    const s = Math.sin(phase);
    const arc = Math.abs(s);
    return {
      dx: Math.cos(phase) * 1.4 * sc,
      dy: -arc * 6.8 * sc,
      rot: s * 0.062,
      sx: 1 + (0.5 - arc) * 0.055,
      sy: 1 - (0.5 - arc) * 0.055,
      shadowScale: 1 - arc * 0.14
    };
  }
  const breath = Math.sin(tick * 0.055 + seed);
  return {
    dx: 0,
    dy: breath * 0.6 * sc,
    rot: Math.sin(tick * 0.025 + seed) * 0.012,
    sx: 1 - breath * 0.008,
    sy: 1 + breath * 0.012,
    shadowScale: 1
  };
}

function drawActivePirartiCrewSprite(c) {
  const img = (images.pirartiIdle && images.pirartiIdle.complete && images.pirartiIdle.naturalWidth > 0)
    ? images.pirartiIdle
    : images.bodegaLechuga;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(c.y);
  const w = BODEGA_NPCS.lechuga.idleW * sc;
  const h = BODEGA_NPCS.lechuga.idleH * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const isEating = (c.eatTimer || 0) > 0;
  const chompPhase = isEating ? Math.sin(tick * 0.36) : 0;
  const mot = computeCrewMotion(c, isWalking, sc, 1.1);
  const dx = isEating ? 0 : mot.dx;
  const dy = isEating ? Math.abs(chompPhase) * 3.4 * sc : mot.dy;
  const tilt = isEating ? 0.09 + chompPhase * 0.05 : mot.rot;
  const sx = isEating ? 1 : mot.sx;
  const sy = isEating ? 1 : mot.sy;

  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.44)";
  ctx.beginPath();
  ctx.ellipse(c.x + dx * 0.3, c.y - 2, 27 * sc * mot.shadowScale, 8 * sc * mot.shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(Math.round(c.x + dx), Math.round(c.y + dy));
  if (tilt) ctx.rotate(tilt);
  ctx.scale((c.facing === -1 ? -1 : 1) * sx, sy);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, -w * 0.5, -h, w, h);

  // Cuando usa "Comer", acerca la lechuga a la boca, pega un bocado y saltan hojas crujientes
  if (isEating) {
    ctx.save();
    const liftY = -h * 0.72 - Math.max(0, chompPhase) * 6 * sc;
    ctx.translate(4 * sc, liftY);
    ctx.rotate(Math.sin(tick * 0.36) * 0.18);
    // Lechuga en la mano alzada
    ctx.fillStyle = "#4fa83c";
    ctx.strokeStyle = "#1c4a12";
    ctx.lineWidth = Math.max(1.1, 1.5 * sc);
    ctx.beginPath();
    ctx.ellipse(0, 0, 12 * sc, 10 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#8ce85f";
    ctx.beginPath();
    ctx.ellipse(-2 * sc, -2 * sc, 8 * sc, 6.5 * sc, -0.3, 0, Math.PI * 2);
    ctx.fill();
    // Marca de mordisco blanca/crema en la parte superior
    if (chompPhase > 0) {
      ctx.fillStyle = "#eaffcc";
      ctx.beginPath();
      ctx.arc(0, -8 * sc, 4.5 * sc, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    for (let i = 0; i < 5; i++) {
      const a = tick * 0.24 + i * 1.25;
      const lx = Math.cos(a) * (14 + (i % 2) * 8) * sc;
      const ly = -h * 0.75 - Math.abs(Math.sin(a * 1.4)) * 18 * sc;
      ctx.fillStyle = i % 2 === 0 ? "#6de64c" : "#a8ff7a";
      ctx.beginPath();
      ctx.ellipse(lx, ly, 4.2 * sc, 2.5 * sc, a, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawActiveCesarCrewSprite(c) {
  const img = (images.cesarIdle && images.cesarIdle.complete && images.cesarIdle.naturalWidth > 0)
    ? images.cesarIdle
    : images.bodegaCerveza;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(c.y);
  const w = BODEGA_NPCS.cerveza.idleW * sc;
  const h = BODEGA_NPCS.cerveza.idleH * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const isDrinking = (c.drinkTimer || 0) > 0;
  const gulpPhase = isDrinking ? Math.sin(tick * 0.28) : 0;
  const mot = computeCrewMotion(c, isWalking, sc, 0.5);
  const dx = isDrinking ? 0 : mot.dx;
  const dy = isDrinking ? -Math.abs(gulpPhase) * 3.5 * sc : mot.dy;
  const tilt = isDrinking ? -0.11 + gulpPhase * 0.05 : mot.rot;
  const sx = isDrinking ? 1 : mot.sx;
  const sy = isDrinking ? 1 : mot.sy;

  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.44)";
  ctx.beginPath();
  ctx.ellipse(c.x + dx * 0.3, c.y - 2, 27 * sc * mot.shadowScale, 8 * sc * mot.shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(Math.round(c.x + dx), Math.round(c.y + dy));
  if (tilt) ctx.rotate(tilt);
  ctx.scale((c.facing === -1 ? -1 : 1) * sx, sy);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, -w * 0.5, -h, w, h);

  // Cuando usa "Beber", alza una jarra inclinada hacia la boca con espuma y burbujas
  if (isDrinking) {
    ctx.save();
    const liftY = -h * 0.72 - Math.abs(gulpPhase) * 5 * sc;
    ctx.translate(6 * sc, liftY);
    ctx.rotate(-0.62 - Math.max(0, gulpPhase) * 0.22);
    // Jarra de madera
    ctx.fillStyle = "#b56e2c";
    ctx.strokeStyle = "#3b1f09";
    ctx.lineWidth = Math.max(1.2, 1.8 * sc);
    ctx.beginPath();
    ctx.roundRect(-8 * sc, -11 * sc, 16 * sc, 21 * sc, 3 * sc);
    ctx.fill();
    ctx.stroke();
    // Aros metálicos
    ctx.fillStyle = "#8a94a3";
    ctx.fillRect(-8 * sc, -7 * sc, 16 * sc, 2.8 * sc);
    ctx.fillRect(-8 * sc, 5 * sc, 16 * sc, 2.8 * sc);
    // Asa
    ctx.strokeStyle = "#5c3416";
    ctx.lineWidth = Math.max(1.6, 2.6 * sc);
    ctx.beginPath();
    ctx.arc(9 * sc, -1 * sc, 5 * sc, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();
    // Espuma desbordando
    ctx.fillStyle = "#fff8dc";
    ctx.beginPath();
    ctx.ellipse(0, -11 * sc, 9 * sc, 4.5 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    for (let i = 0; i < 4; i++) {
      const p = (tick * 0.09 + i * 0.25) % 1;
      const bx = (8 + Math.sin(tick * 0.2 + i) * 9) * sc;
      const by = (-h * 0.76 - p * 26) * sc;
      ctx.fillStyle = `rgba(255, 248, 210, ${(1 - p).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(bx, by, (2.6 + (1 - p) * 2) * sc, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawVolleyballGraphic(ctx, x, y, r, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  const vImg = images.pelotaVoley;
  if (vImg && vImg.complete && vImg.naturalWidth > 0) {
    // Haló sutil para que destaque con claridad sobre cualquier fondo
    ctx.save();
    ctx.fillStyle = "rgba(255, 252, 225, 0.24)";
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(vImg, -r, -r, r * 2, r * 2);
    ctx.restore();
    return;
  }
  // Fallback procedural mientras carga el sprite HD
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.32, r * 0.12, 0, 0, r);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.68, "#eef1f5");
  grad.addColorStop(1, "#bfc8d4");
  ctx.fillStyle = grad;
  ctx.strokeStyle = "#182430";
  ctx.lineWidth = Math.max(1.4, r * 0.12);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawActiveSwordMasterCrewSprite(c) {
  const img = images.swordMaster;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(c.y);
  const w = SWORD_MASTER_NPC.idleW * sc;
  const h = SWORD_MASTER_NPC.idleH * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const isPlaying = (c.boardGameTimer || 0) > 0;
  const isVolley = (c.volleyTimer || 0) > 0;
  const mot = computeCrewMotion(c, isWalking, sc, 0.6);

  let dx = (isPlaying || isVolley) ? 0 : mot.dx;
  let dy = mot.dy;
  let tilt = mot.rot;
  let sx = mot.sx;
  let sy = mot.sy;
  let shadowScale = mot.shadowScale;

  // Movimiento natural y fluido al sacar, mirar y guardar la baraja española
  const cardProg = isPlaying ? Math.max(0, Math.min(1, 1 - (c.boardGameTimer / 3.6))) : 0;
  const wonBoard = c.lastBoardWon !== false;
  if (isPlaying) {
    const reach = cardProg < 0.22 ? Math.sin((cardProg / 0.22) * Math.PI) : 0;
    const tuck = cardProg > 0.78 ? Math.sin(((cardProg - 0.78) / 0.22) * Math.PI) : 0;
    if (cardProg >= 0.30 && cardProg <= 0.78) {
      if (wonBoard) {
        // Pequeño saltito alegre al ganar
        const cheer = Math.sin(((cardProg - 0.30) / 0.48) * Math.PI * 2);
        dy = -Math.abs(cheer) * 7.5 * sc;
        tilt = cheer * 0.045;
      } else {
        // Suspiro / caída suave al perder
        const droop = Math.sin(((cardProg - 0.30) / 0.48) * Math.PI);
        dy = droop * 4.5 * sc;
        tilt = droop * -0.055;
      }
    } else {
      dy = -(reach + tuck) * 2.5 * sc;
      tilt = (reach - tuck) * -0.065;
    }
    sx = 1 + (reach + tuck) * 0.03;
    sy = 1 - (reach + tuck) * 0.03;
  }

  // Movimiento natural y fluido de vóley (coger -> lanzamiento -> salto y remate -> aterrizaje -> disculpa avergonzada)
  const volleyProg = isVolley ? Math.max(0, Math.min(1, 1 - (c.volleyTimer / 3.6))) : 0;
  if (isVolley) {
    if (volleyProg < 0.18) {
      // Anticipación sosteniendo el balón
      const holdT = volleyProg / 0.18;
      const prep = Math.sin(holdT * Math.PI * 0.85);
      dy = prep * 6.5 * sc;
      sx = 1 + prep * 0.04;
      sy = 1 - prep * 0.045;
      tilt = -0.04 * prep;
    } else if (volleyProg < 0.44) {
      // Agacharse y lanzar hacia arriba con impulso fluido
      const tossT = (volleyProg - 0.18) / 0.26;
      const dip = Math.sin(tossT * Math.PI);
      dy = (1 - dip) * 4 * sc - Math.pow(tossT, 1.4) * 5 * sc;
      tilt = -0.055 + tossT * 0.09;
      sx = 1 - dip * 0.025;
      sy = 1 + dip * 0.03;
    } else if (volleyProg < 0.58) {
      // Salto atlético y remate contundente
      const jumpT = (volleyProg - 0.44) / 0.14;
      const arc = Math.sin(jumpT * Math.PI);
      dy = -arc * 28 * sc;
      tilt = Math.sin(jumpT * Math.PI) * 0.14;
      sx = 0.95 + (1 - arc) * 0.05;
      sy = 1.06 - (1 - arc) * 0.06;
      shadowScale = 1 - arc * 0.28;
    } else if (volleyProg < 0.72) {
      // Aterrizaje elástico siguiendo la mirada hacia el balón
      const landT = (volleyProg - 0.58) / 0.14;
      const settle = Math.sin(landT * Math.PI) * (1 - landT * 0.5);
      dy = settle * 5.5 * sc;
      sx = 1 + settle * 0.05;
      sy = 1 - settle * 0.05;
      tilt = 0.06 * (1 - landT);
    } else {
      // Disculpa avergonzada (se encoge ligeramente e inclina la cabeza pidiendo perdón)
      const apolT = (volleyProg - 0.72) / 0.28;
      const bow = Math.sin(Math.min(1, apolT * 1.4) * Math.PI);
      dy = bow * 4 * sc;
      tilt = bow * -0.085 + Math.sin(tick * 0.26) * 0.015 * bow;
      sx = 1 + bow * 0.03;
      sy = 1 - bow * 0.04;
    }
  }

  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.44)";
  ctx.beginPath();
  ctx.ellipse(c.x + dx * 0.3, c.y - 2, 30 * sc * shadowScale, 8.5 * sc * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(Math.round(c.x + dx), Math.round(c.y + dy));
  if (tilt) ctx.rotate(tilt);
  ctx.scale((c.facing === -1 ? -1 : 1) * sx, sy);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, -w * 0.5, -h, w, h);

  // === "Jugar juegos de mesa": saca la baraja española HD, la muestra y la guarda ===
  if (isPlaying) {
    const pullEase = cardProg < 0.24
      ? 1 - Math.pow(1 - cardProg / 0.24, 3)
      : (cardProg > 0.78 ? Math.max(0, 1 - Math.pow((cardProg - 0.78) / 0.22, 2)) : 1);
    const scalePop = cardProg < 0.26
      ? 0.25 + 0.75 * (1 - Math.pow(1 - cardProg / 0.26, 2.5))
      : (cardProg > 0.78 ? 0.25 + 0.75 * Math.max(0, (1 - cardProg) / 0.22) : 1);
    const anchorX = (14 + pullEase * 34) * sc;
    const anchorY = (-h * 0.36 - pullEase * h * 0.26);
    const sway = Math.sin(tick * 0.14) * 0.055;

    ctx.save();
    ctx.translate(anchorX, anchorY);
    ctx.rotate(sway + (wonBoard ? -0.04 : 0.06));
    ctx.scale(scalePop, scalePop);
    ctx.globalAlpha = Math.min(1, pullEase * 1.25);

    const deckImg = images.barajaEspanola;
    if (deckImg && deckImg.complete && deckImg.naturalWidth > 0) {
      const dw = 128 * sc;
      const dh = dw * (deckImg.naturalHeight / deckImg.naturalWidth);
      // Sombra suave bajo la baraja española
      ctx.save();
      ctx.fillStyle = "rgba(18, 10, 4, 0.28)";
      ctx.beginPath();
      ctx.ellipse(0, dh * 0.42, dw * 0.44, 10 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(deckImg, -dw * 0.5, -dh * 0.55, dw, dh);
    }

    // Reacción visual acorde al resultado mientras sostiene las cartas
    if (cardProg >= 0.28 && cardProg <= 0.78) {
      if (wonBoard) {
        // Destellos dorados triunfales ("¡He ganado!")
        for (let k = 0; k < 4; k++) {
          const sp = tick * 0.18 + k * 1.57;
          const sx2 = Math.cos(sp) * 58 * sc;
          const sy2 = -12 * sc + Math.sin(sp * 1.3) * 28 * sc;
          const rSp = (2.6 + Math.sin(tick * 0.32 + k) * 1.0) * sc;
          ctx.fillStyle = "#ffe66d";
          ctx.beginPath();
          ctx.moveTo(sx2, sy2 - rSp * 1.8);
          ctx.lineTo(sx2 + rSp * 0.45, sy2 - rSp * 0.45);
          ctx.lineTo(sx2 + rSp * 1.8, sy2);
          ctx.lineTo(sx2 + rSp * 0.45, sy2 + rSp * 0.45);
          ctx.lineTo(sx2, sy2 + rSp * 1.8);
          ctx.lineTo(sx2 - rSp * 0.45, sy2 + rSp * 0.45);
          ctx.lineTo(sx2 - rSp * 1.8, sy2);
          ctx.lineTo(sx2 - rSp * 0.45, sy2 - rSp * 0.45);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        // Gota / nubecilla de decepción al perder ("He perdido...")
        const sighT = Math.sin(tick * 0.22);
        ctx.fillStyle = "rgba(110, 185, 255, 0.88)";
        ctx.strokeStyle = "#164266";
        ctx.lineWidth = Math.max(1, 1.3 * sc);
        ctx.beginPath();
        ctx.arc(-48 * sc, -36 * sc + sighT * 2.5 * sc, 5.5 * sc, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // === "Jugar a voley": pelota HD nítida, lanzamiento claro, remate con impacto, cristales rotos y disculpa ===
  if (isVolley) {
    const ballR = 20 * sc;
    let bx = 0, by = 0, brot = 0, bAlpha = 1;
    const hitX = 36 * sc;
    const hitY = -h * 0.84;

    if (volleyProg < 0.18) {
      // Sostiene la pelota de vóley claramente delante de ella
      const holdT = volleyProg / 0.18;
      bx = 32 * sc;
      by = -h * 0.46 + Math.sin(holdT * Math.PI * 0.85) * 6 * sc;
      brot = -0.15 + holdT * 0.25;
    } else if (volleyProg < 0.44) {
      // Lanzamiento vertical suave y bien visible sobre su cabeza
      const tossT = (volleyProg - 0.18) / 0.26;
      bx = (32 + tossT * 4) * sc;
      by = -h * 0.46 - Math.sin(tossT * Math.PI * 0.82) * h * 0.46;
      brot = 0.1 + tossT * 5.2;
    } else if (volleyProg < 0.74) {
      // Remate potente en parábola hacia lejos con líneas de velocidad
      const flyT = (volleyProg - 0.44) / 0.30;
      bx = hitX + flyT * 430 * sc;
      by = hitY - Math.sin(flyT * Math.PI * 0.68) * 52 * sc + flyT * flyT * 34 * sc;
      brot = 5.3 + flyT * 20;
      bAlpha = flyT > 0.78 ? Math.max(0, 1 - (flyT - 0.78) / 0.22) : 1;

      // Estela aerodinámica nítida detrás del balón
      ctx.save();
      ctx.globalAlpha = bAlpha * 0.85;
      ctx.strokeStyle = "#fff8d4";
      ctx.lineWidth = Math.max(2, 3.6 * sc);
      ctx.lineCap = "round";
      for (let ln = -1; ln <= 1; ln++) {
        ctx.beginPath();
        ctx.moveTo(bx - ballR * 1.15, by + ln * 8.5 * sc);
        ctx.lineTo(bx - (58 + Math.abs(ln) * 18) * sc, by + ln * 9.5 * sc + 11 * sc);
        ctx.stroke();
      }
      ctx.restore();

      // Onda de choque + destello de estrella justo en el impacto del remate
      if (flyT < 0.22) {
        const ringT = flyT / 0.22;
        ctx.save();
        ctx.strokeStyle = `rgba(255, 240, 150, ${(1 - ringT).toFixed(2)})`;
        ctx.lineWidth = Math.max(2, 4.2 * (1 - ringT) * sc);
        ctx.beginPath();
        ctx.arc(hitX, hitY, (14 + ringT * 42) * sc, 0, Math.PI * 2);
        ctx.stroke();
        // Destello estrella cómico
        ctx.fillStyle = `rgba(255, 250, 210, ${(1 - ringT).toFixed(2)})`;
        ctx.beginPath();
        const spikes = 8;
        for (let s = 0; s < spikes * 2; s++) {
          const ang = (s / (spikes * 2)) * Math.PI * 2;
          const rad = (s % 2 === 0 ? 28 + ringT * 12 : 9) * sc;
          const px = hitX + Math.cos(ang) * rad;
          const py = hitY + Math.sin(ang) * rad;
          if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else {
      bAlpha = 0;
    }

    if (bAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = bAlpha;
      drawVolleyballGraphic(ctx, bx, by, ballR, brot);
      ctx.restore();
    }

    // Estallido visual de cristales rotos + gota de sudor avergonzada pidiendo perdón
    if (volleyProg >= 0.72) {
      const shT = (volleyProg - 0.72) / 0.28;
      // Fragmentos brillantes de cristal volando en el borde donde rompió
      if (shT < 0.75) {
        const st = shT / 0.75;
        const burstX = 240 * sc;
        const burstY = -h * 0.82;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - st * 1.15);
        for (let i = 0; i < 10; i++) {
          const ang = (i / 10) * Math.PI * 1.6 - 0.6;
          const dist = (18 + st * (90 + (i % 3) * 35)) * sc;
          const sxp = burstX + Math.cos(ang) * dist;
          const syp = burstY + Math.sin(ang) * dist + st * st * 68 * sc;
          const sz = (5 + (i % 3) * 3.2) * sc;
          ctx.save();
          ctx.translate(sxp, syp);
          ctx.rotate(st * (4 + i * 0.7));
          ctx.fillStyle = i % 2 === 0 ? "#d6f6ff" : "#ffffff";
          ctx.strokeStyle = "#3c8eb5";
          ctx.lineWidth = Math.max(0.9, 1.2 * sc);
          ctx.beginPath();
          ctx.moveTo(0, -sz);
          ctx.lineTo(sz * 0.65, sz * 0.3);
          ctx.lineTo(-sz * 0.55, sz * 0.8);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // Gota de sudor azul animada sobre la sien (pidiendo perdón)
      const swDrop = Math.min(1, shT * 2.2);
      ctx.save();
      ctx.globalAlpha = shT > 0.85 ? Math.max(0, (1 - shT) / 0.15) : 1;
      const sxD = -18 * sc;
      const syD = -h * 0.88 + swDrop * 11 * sc;
      ctx.fillStyle = "#5cc9ff";
      ctx.strokeStyle = "#0e4d75";
      ctx.lineWidth = Math.max(1.2, 1.6 * sc);
      ctx.beginPath();
      ctx.moveTo(sxD, syD - 8 * sc);
      ctx.quadraticCurveTo(sxD + 6.5 * sc, syD + 1 * sc, sxD, syD + 6 * sc);
      ctx.quadraticCurveTo(sxD - 6.5 * sc, syD + 1 * sc, sxD, syD - 8 * sc);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath();
      ctx.arc(sxD - 1.8 * sc, syD + 0.5 * sc, 1.4 * sc, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

function drawPourataSprite() {
  if (state.activeCrewId === "pourata" && state.pourataJoined) return;
  const img = images.pourata;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(POURATA_NPC.y);
  const w = POURATA_NPC.w * sc;
  const h = POURATA_NPC.h * sc;
  const breath = Math.sin(tick * 0.05 + 0.8) * 0.9;

  // Sombra bajo las botas de Pourata
  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.4)";
  ctx.beginPath();
  ctx.ellipse(POURATA_NPC.x, POURATA_NPC.y - 2, 26 * sc, 8 * sc, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(Math.round(POURATA_NPC.x), Math.round(POURATA_NPC.y + breath));
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, -w * POURATA_NPC.anchorX, -h, w, h);

  // Destello ocasional en el garfio metálico plateado
  if (Math.sin(tick * 0.08) > 0.88) {
    const gx = w * (0.64 - POURATA_NPC.anchorX);
    const gy = -h * 0.62;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(gx - 3, gy, 7, 2);
    ctx.fillRect(gx, gy - 3, 2, 7);
  }
  ctx.restore();
}

function drawLoosePlankNearMast() {
  // Tablón de madera ligeramente levantado/salido cerca del mástil (x=1022..1122, y=392..414)
  ctx.save();
  // Sombra oscura debajo del hueco del tablón salido
  ctx.fillStyle = "rgba(18, 8, 4, 0.85)";
  ctx.beginPath();
  ctx.moveTo(1024, 412);
  ctx.lineTo(1118, 405);
  ctx.lineTo(1122, 418);
  ctx.lineTo(1028, 421);
  ctx.closePath();
  ctx.fill();

  // Brillo metálico sutil de la llave asomando por debajo si aún no la hemos cogido
  if (!state.taken.llave) {
    const pulse = 0.5 + 0.5 * Math.sin(tick * 0.14);
    ctx.fillStyle = "#d9a432";
    ctx.fillRect(1086, 411, 14, 4);
    ctx.fillStyle = `rgba(255, 240, 140, ${(0.45 + pulse * 0.55).toFixed(2)})`;
    ctx.fillRect(1090, 412, 6, 2);
    if (pulse > 0.82) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(1092, 408, 2, 8);
      ctx.fillRect(1089, 411, 8, 2);
    }
  }

  // Tablón de madera ligeramente levantado hacia arriba-derecha
  ctx.fillStyle = "#c97c4b";
  ctx.beginPath();
  ctx.moveTo(1022, 404);
  ctx.lineTo(1116, 391);
  ctx.lineTo(1120, 403);
  ctx.lineTo(1026, 413);
  ctx.closePath();
  ctx.fill();
  // Canto inferior del tablón levantado
  ctx.fillStyle = "#7a4424";
  ctx.beginPath();
  ctx.moveTo(1026, 413);
  ctx.lineTo(1120, 403);
  ctx.lineTo(1120, 408);
  ctx.lineTo(1026, 417);
  ctx.closePath();
  ctx.fill();
  // Contorno pixelado + clavos salidos
  ctx.strokeStyle = "#361c0d";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1022, 404);
  ctx.lineTo(1116, 391);
  ctx.lineTo(1120, 403);
  ctx.lineTo(1026, 413);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = "#2b1912";
  ctx.fillRect(1032, 405, 3, 3);
  ctx.fillRect(1108, 395, 3, 3);
  ctx.restore();
}

function drawOpenChestAndCoin() {
  if (!state.chestOpened) return;
  // Cofre en (x=660..772, y=304..388): sprite HD pixel-art de cofre pirata abierto
  // alineado con la misma perspectiva 3/4 del cofre cerrado en deck.jpg
  ctx.save();
  const chestImg = images.cofreAbierto;
  if (chestImg && chestImg.complete && chestImg.naturalWidth > 0) {
    // Sombra de contacto suave bajo la base del cofre abierto
    ctx.fillStyle = "rgba(18, 9, 4, 0.42)";
    ctx.beginPath();
    ctx.ellipse(721, 381, 56, 11, -0.06, 0, Math.PI * 2);
    ctx.fill();

    // Sprite HD del cofre abierto cubriendo el cofre cerrado y abriendo la tapa hacia arriba
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(chestImg, 656, 260, 126, 128);

    // Destello dorado residual sutil en el interior del cofre
    const glint = 0.22 + 0.16 * Math.sin(tick * 0.14);
    const gGrad = ctx.createRadialGradient(724, 344, 2, 724, 344, 26);
    gGrad.addColorStop(0, `rgba(255, 224, 110, ${glint.toFixed(2)})`);
    gGrad.addColorStop(1, "rgba(255, 200, 70, 0)");
    ctx.fillStyle = gGrad;
    ctx.beginPath();
    ctx.ellipse(724, 344, 26, 10, -0.18, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Fallback mínimo mientras carga el sprite
    ctx.fillStyle = "#170b05";
    ctx.fillRect(664, 330, 104, 22);
    ctx.fillStyle = "#5c3317";
    ctx.fillRect(664, 346, 104, 16);
  }

  // Animación de la única moneda de oro saliendo del cofre al abrirlo
  if (state.coinPopupTimer > 0) {
    const prog = 1 - state.coinPopupTimer / 1.9;
    const lift = Math.min(1, prog * 2.4) * 52;
    const alpha = state.coinPopupTimer < 0.4 ? state.coinPopupTimer / 0.4 : 1;
    const cx = 716;
    const cy = 324 - lift;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "rgba(255, 224, 96, 0.4)";
    ctx.beginPath();
    ctx.arc(cx, cy, 22 + Math.sin(tick * 0.28) * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d99b1e";
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffe055";
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff8c4";
    ctx.fillRect(cx - 3, cy - 5, 4, 4);
    ctx.restore();
  }
  ctx.restore();
}

function drawActiveGarrapataCrewSprite(c) {
  const img = images.garrapataIdle;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(c.y);
  const w = GARRAPATA_NPC.idleW * sc;
  const h = GARRAPATA_NPC.idleH * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const bob = isWalking ? -Math.abs(Math.sin(c.strideDist * 0.14)) * 5.5 * sc : Math.sin(tick * 0.06 + 1.2) * 0.9;
  const tilt = isWalking ? Math.sin(c.strideDist * 0.14) * 0.055 : 0;

  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.42)";
  ctx.beginPath();
  ctx.ellipse(c.x, c.y - 2, 26 * sc, 8 * sc, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(Math.round(c.x), Math.round(c.y + bob));
  if (tilt) ctx.rotate(tilt);
  if (c.facing === -1) ctx.scale(-1, 1);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, -w * 0.5, -h, w, h);
  ctx.restore();
}

function drawGarrapataSprite() {
  if (state.activeCrewId === "garrapata" && state.garrapataJoined) return;
  if (!state.garrapataBribed) {
    const img = images.garrapataScrub;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const sc = scaleForY(GARRAPATA_NPC.scrubY) * 0.98;
    const srcCellW = img.naturalWidth / 4;
    const srcCellH = img.naturalHeight;
    const w = GARRAPATA_NPC.scrubW * sc;
    const h = GARRAPATA_NPC.scrubH * sc;
    // 4 frames animados reales de fregado agachado sobre las rodillas
    const frame = Math.floor(tick / 11) % 4;
    const scrubDx = Math.sin(tick * 0.16) * 1.6;

    // Charco de agua jabonosa pixelado delante de la escotilla
    ctx.save();
    ctx.fillStyle = "rgba(185, 232, 255, 0.36)";
    ctx.beginPath();
    ctx.ellipse(GARRAPATA_NPC.scrubX - 10, GARRAPATA_NPC.scrubY - 5, 64, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(Math.round(GARRAPATA_NPC.scrubX + scrubDx), Math.round(GARRAPATA_NPC.scrubY));
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, frame * srcCellW, 0, srcCellW, srcCellH, -w * 0.5, -h, w, h);

    // Burbujitas de espuma vivas alrededor del cepillo
    const bPulse = Math.sin(tick * 0.24);
    ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
    ctx.fillRect(-34 + bPulse * 6, -11, 4, 4);
    ctx.fillRect(-8 - bPulse * 5, -14, 5, 4);
    ctx.fillRect(12 + bPulse * 4, -8, 3, 3);
    ctx.restore();
  } else {
    const img = images.garrapataIdle;
    if (!img || !img.complete || img.naturalWidth === 0) return;
    const sc = scaleForY(GARRAPATA_NPC.idleY);
    const w = GARRAPATA_NPC.idleW * sc;
    const h = GARRAPATA_NPC.idleH * sc;
    const breath = Math.sin(tick * 0.06 + 1.2) * 0.9;

    ctx.save();
    ctx.fillStyle = "rgba(25, 12, 5, 0.4)";
    ctx.beginPath();
    ctx.ellipse(GARRAPATA_NPC.idleX, GARRAPATA_NPC.idleY - 2, 24 * sc, 7 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(Math.round(GARRAPATA_NPC.idleX), Math.round(GARRAPATA_NPC.idleY + breath));
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, -w * 0.5, -h, w, h);

    // Destello feliz en la moneda de oro que sostiene
    if (Math.sin(tick * 0.12) > 0.72) {
      const mx = w * 0.38;
      const my = -h * 0.74;
      ctx.fillStyle = "#fff8b8";
      ctx.fillRect(mx - 3, my, 7, 2);
      ctx.fillRect(mx, my - 3, 2, 7);
    }
    ctx.restore();
  }
}

function drawActivePacoCrewSprite(c) {
  let img = images.pacoIdle || images.hammockAwake;
  const sc = scaleForY(c.y);
  const baseH = HAMMOCK_NPC.idleH * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const t = tick * 0.08;

  let dx = 0, dy = 0, rot = 0, sx = 1, sy = 1, shScale = 1, drawH = baseH;
  let flipOverride = null;
  let useWalkSheet = false;

  if (c.scareTimer > 0) {
    // 3 sustos cómicos distintos con sprites HD propios
    const style = c.scareStyle || "jump";
    if (style === "shiver" && images.pacoScareShiver && images.pacoScareShiver.complete && images.pacoScareShiver.naturalWidth > 0) {
      img = images.pacoScareShiver;
      dx = Math.sin(tick * 2.8) * 4.2 * sc;
      dy = -Math.abs(Math.sin(tick * 1.4)) * 2.5 * sc;
      rot = Math.sin(tick * 2.6) * 0.04;
      sx = 0.96 + Math.sin(tick * 2.5) * 0.03;
      sy = 1.03 - Math.sin(tick * 2.5) * 0.02;
      flipOverride = 1;
    } else if (style === "scream" && images.pacoScareScream && images.pacoScareScream.complete && images.pacoScareScream.naturalWidth > 0) {
      img = images.pacoScareScream;
      const bounce = Math.abs(Math.sin(c.scareTimer * 7.5));
      dx = Math.sin(tick * 1.9) * 3.8 * sc;
      dy = -bounce * 10 * sc;
      rot = Math.sin(tick * 1.7) * 0.055;
      sx = 1 + (1 - bounce) * 0.05;
      sy = 1 + bounce * 0.05;
      flipOverride = 1;
    } else if (images.pacoScareJump && images.pacoScareJump.complete && images.pacoScareJump.naturalWidth > 0) {
      img = images.pacoScareJump;
      const leap = Math.abs(Math.sin(c.scareTimer * 5.2));
      drawH = baseH * 1.06;
      dx = Math.sin(tick * 1.8) * 5.2 * sc;
      dy = -leap * 34 * sc;
      rot = Math.sin(tick * 1.4) * 0.09;
      shScale = 1 - leap * 0.35;
      flipOverride = 1;
    } else {
      dx = Math.sin(tick * 2.1) * 5.5 * sc;
      dy = -Math.abs(Math.sin(c.scareTimer * 10)) * 22 * sc;
      rot = Math.sin(tick * 1.9) * 0.09;
      sx = 0.94;
      sy = 1.07;
    }
  } else if (c.danceTimer > 0) {
    // 5 bailes divertidos y fluidos con sprites HD propios
    const hasDisco = images.pacoDanceDisco && images.pacoDanceDisco.complete && images.pacoDanceDisco.naturalWidth > 0;
    const hasRobot = images.pacoDanceRobot && images.pacoDanceRobot.complete && images.pacoDanceRobot.naturalWidth > 0;
    const hasSalsa = images.pacoDanceSalsa && images.pacoDanceSalsa.complete && images.pacoDanceSalsa.naturalWidth > 0;
    const hasMoon  = images.pacoDanceMoonwalk && images.pacoDanceMoonwalk.complete && images.pacoDanceMoonwalk.naturalWidth > 0;

    if (c.danceStyle === "moonwalk") {
      if (hasMoon) img = images.pacoDanceMoonwalk;
      const glide = Math.sin(t * 1.85);
      dx = glide * 34 * sc;
      dy = -Math.abs(Math.sin(t * 3.7)) * 4.5 * sc;
      rot = glide * 0.055;
      flipOverride = glide >= 0 ? -1 : 1; // se desliza "hacia atrás" con estilo
    } else if (c.danceStyle === "salsa") {
      if (hasSalsa) img = images.pacoDanceSalsa;
      const beat = Math.sin(t * 2.9);
      dx = beat * 16 * sc;
      dy = -Math.abs(Math.sin(t * 5.8)) * 11 * sc;
      rot = beat * 0.13;
      sx = 1 + Math.sin(t * 5.8) * 0.05;
      sy = 1 - Math.sin(t * 5.8) * 0.04;
      flipOverride = beat >= 0 ? 1 : -1;
    } else if (c.danceStyle === "robot") {
      if (hasRobot) img = images.pacoDanceRobot;
      const step = Math.floor(tick / 9) % 4;
      dx = [-7, 0, 7, 0][step] * sc;
      dy = (step % 2 === 1 ? -4 : 0) * sc;
      rot = [-0.09, 0, 0.09, 0][step];
      sy = step % 2 === 0 ? 0.96 : 1.04;
      flipOverride = step < 2 ? 1 : -1;
    } else if (c.danceStyle === "disco") {
      if (hasDisco) {
        img = images.pacoDanceDisco;
        drawH = baseH * 1.08; // espacio extra arriba para el brazo señalando al cielo
      }
      const beat = Math.sin(t * 2.7);
      dx = beat * 11 * sc;
      dy = -Math.abs(Math.cos(t * 5.4)) * 12 * sc;
      rot = beat * 0.11;
      sx = 1 + Math.cos(t * 5.4) * 0.04;
      sy = 1 - Math.cos(t * 5.4) * 0.03;
      flipOverride = Math.cos(t * 1.35) >= 0 ? 1 : -1;
    } else {
      // pirata_salto: alterna los poses HD en cada salto con mucha energía
      const phase = Math.floor(t * 1.6) % 3;
      if (phase === 0 && hasSalsa) img = images.pacoDanceSalsa;
      else if (phase === 1 && hasDisco) { img = images.pacoDanceDisco; drawH = baseH * 1.08; }
      else if (hasMoon) img = images.pacoDanceMoonwalk;
      const jump = Math.abs(Math.sin(t * 4.4));
      dx = Math.sin(t * 2.2) * 18 * sc;
      dy = -jump * 28 * sc;
      rot = Math.sin(t * 4.4) * 0.14;
      sx = 1 + (1 - jump) * 0.07;
      sy = 1 - (1 - jump) * 0.06;
      shScale = 1 - jump * 0.28;
      flipOverride = Math.sin(t * 2.2) >= 0 ? 1 : -1;
    }
  } else if (isWalking && images.pacoWalk && images.pacoWalk.complete && images.pacoWalk.naturalWidth > 0) {
    // Ciclo de caminata fluido de 4 fotogramas reales
    useWalkSheet = true;
    img = images.pacoWalk;
    const stride = c.strideDist || 0;
    dy = -Math.abs(Math.sin(stride * 0.115)) * 2.4 * sc;
    shScale = 1 - Math.abs(Math.sin(stride * 0.115)) * 0.08;
  } else {
    const mot = computeCrewMotion(c, isWalking, sc, 0.4);
    dx = mot.dx;
    dy = mot.dy;
    rot = mot.rot;
    sx = mot.sx;
    sy = mot.sy;
    shScale = mot.shadowScale;
  }

  if (!img || !img.complete || img.naturalWidth === 0) return;
  const drawW = useWalkSheet
    ? drawH * ((img.naturalWidth / 4) / img.naturalHeight)
    : drawH * (img.naturalWidth / img.naturalHeight);
  const faceSign = flipOverride !== null ? flipOverride : (c.facing === -1 ? -1 : 1);

  ctx.save();
  // Foco disco / aura luminosa en el suelo acorde a cada baile
  if (c.danceTimer > 0) {
    const spotX = c.x + dx;
    const spot = ctx.createRadialGradient(spotX, c.y - 4, 6, spotX, c.y - 4, 62 * sc);
    let col = "rgba(255,226,95,0.44)";
    if (c.danceStyle === "disco") {
      col = (Math.floor(tick / 10) % 2 === 0) ? "rgba(255,95,215,0.46)" : "rgba(95,215,255,0.44)";
    } else if (c.danceStyle === "robot") {
      col = "rgba(85,235,255,0.42)";
    } else if (c.danceStyle === "salsa") {
      col = "rgba(255,155,65,0.44)";
    } else if (c.danceStyle === "moonwalk") {
      col = "rgba(180,225,255,0.42)";
    }
    spot.addColorStop(0, col);
    spot.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.ellipse(spotX, c.y - 4, 62 * sc, 18 * sc, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sombra dinámica
  ctx.fillStyle = "rgba(25, 12, 5, 0.44)";
  ctx.beginPath();
  ctx.ellipse(c.x + dx * 0.65, c.y - 2, 29 * sc * shScale, 8.5 * sc * shScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(c.x + dx, c.y + dy);
  if (rot) ctx.rotate(rot);
  ctx.scale(faceSign * sx, sy);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  if (useWalkSheet) {
    const fw = img.naturalWidth / 4;
    const fh = img.naturalHeight;
    const fIdx = Math.floor((c.strideDist || 0) / 30) % 4;
    ctx.drawImage(img, fIdx * fw, 0, fw, fh, -drawW * 0.5, -drawH, drawW, drawH);
  } else {
    ctx.drawImage(img, -drawW * 0.5, -drawH, drawW, drawH);
  }
  ctx.restore();

  // Efectos cómicos flotantes encima y alrededor de Paco al bailar o asustarse
  if (c.scareTimer > 0) {
    ctx.save();
    ctx.font = `bold ${Math.round(26 * sc)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = "#ff4d4d";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 4;
    ctx.strokeText("😱 ¡!", c.x, c.y - baseH - 18 * sc + Math.sin(tick * 1.4) * 4);
    ctx.fillText("😱 ¡!", c.x, c.y - baseH - 18 * sc + Math.sin(tick * 1.4) * 4);
    ctx.restore();
  } else if (c.danceTimer > 0) {
    const fx = c.x + dx;
    const topY = c.y - drawH + dy;

    ctx.save();
    // Chispas / confeti acorde al estilo de baile
    const colors = c.danceStyle === "disco"
      ? ["#ff6ee7", "#6be2ff", "#ffe66d", "#ffffff"]
      : c.danceStyle === "robot"
        ? ["#6be2ff", "#b8ffff", "#ffe66d"]
        : ["#ffe66d", "#ff7f50", "#7cff8b", "#ffffff"];
    for (let i = 0; i < 4; i++) {
      const sp = tick * 0.14 + i * 1.57;
      const px = fx + Math.cos(sp) * (46 + (i % 2) * 14) * sc;
      const py = topY + drawH * 0.32 + Math.sin(sp * 1.5) * 30 * sc;
      const r = (2.6 + Math.sin(tick * 0.32 + i) * 1.1) * sc;
      ctx.fillStyle = colors[i % colors.length];
      ctx.beginPath();
      ctx.moveTo(px, py - r * 1.6);
      ctx.lineTo(px + r * 0.45, py - r * 0.45);
      ctx.lineTo(px + r * 1.6, py);
      ctx.lineTo(px + r * 0.45, py + r * 0.45);
      ctx.lineTo(px, py + r * 1.6);
      ctx.lineTo(px - r * 0.45, py + r * 0.45);
      ctx.lineTo(px - r * 1.6, py);
      ctx.lineTo(px - r * 0.45, py - r * 0.45);
      ctx.closePath();
      ctx.fill();
    }

    // Notas musicales saltando con el ritmo
    ctx.font = `bold ${Math.round(23 * sc)}px sans-serif`;
    ctx.textAlign = "center";
    const noteY = topY - 12 * sc - Math.abs(Math.sin(t * 3.5)) * 14 * sc;
    ctx.fillStyle = c.danceStyle === "robot" ? "#7ceeff" : "#ffe26a";
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 3;
    const notesTxt = c.danceStyle === "robot" ? "⚡ ♪ ♫" : "♪ ♫";
    ctx.strokeText(notesTxt, fx + Math.sin(t * 2.5) * 14 * sc, noteY);
    ctx.fillText(notesTxt, fx + Math.sin(t * 2.5) * 14 * sc, noteY);
    ctx.restore();
  }
}

let hammockExtraSwing = 0;
let hammockTickleTimer = 0;
const sneezePuffs = [];

function drawHammockPirate() {
  if (state.activeCrewId === "paco" && state.pacoJoined) return;
  const img = state.hammockAwake ? (images.hammockAwake || images.hammockPirate) : images.hammockPirate;
  if (!img || !img.complete || img.naturalWidth === 0) return;

  if (hammockExtraSwing > 0.001) hammockExtraSwing *= 0.96;
  else hammockExtraSwing = 0;
  if (hammockTickleTimer > 0) hammockTickleTimer--;

  const swing = Math.sin(tick * 0.032) * (state.hammockAwake ? 0.013 : 0.022) + Math.sin(tick * 0.22) * hammockExtraSwing;
  const anchorX = HAMMOCK_NPC.x; // 274 -> cubre exactamente los dos postes de Popa
  const anchorY = 178;

  ctx.save();
  // Balanceo natural de la hamaca atada entre los dos postes de Popa
  ctx.translate(anchorX, anchorY);
  ctx.rotate(swing);
  ctx.drawImage(img, -HAMMOCK_NPC.w * 0.5, -18, HAMMOCK_NPC.w, HAMMOCK_NPC.h);
  ctx.restore();

  // Animación de pluma haciéndole cosquillas en la nariz antes del estornudo
  if (hammockTickleTimer > 0) {
    const wiggle = Math.sin(tick * 0.55) * 6;
    const fx = 218 + wiggle;
    const fy = 212 + Math.cos(tick * 0.45) * 3;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(-0.55 + Math.sin(tick * 0.55) * 0.2);
    ctx.fillStyle = "#5c4528";
    ctx.fillRect(-14, 0, 22, 3);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(-6, -1, 13, 6, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#dce9ff";
    ctx.fillRect(-14, -1, 16, 2);
    ctx.restore();
  }

  // Nubes/gotitas de estornudo
  for (let i = sneezePuffs.length - 1; i >= 0; i--) {
    const p = sneezePuffs[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.life--;
    const a = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.fillStyle = `rgba(230, 248, 255, ${(a * 0.9).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (p.life <= 0) sneezePuffs.splice(i, 1);
  }

  // Letras flotantes "Zzz" solo mientras está dormido
  if (!state.hammockAwake) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const zCount = 3;
    for (let i = 0; i < zCount; i++) {
      const phase = ((tick * 0.011 + i / zCount) % 1);
      const zx = 218 + Math.sin(phase * Math.PI * 2 + i) * 7 + phase * 18;
      const zy = 186 - phase * 48;
      const alpha = Math.sin(phase * Math.PI) * 0.92;
      const size = Math.round(11 + phase * 6);
      ctx.font = `bold ${size}px 'Courier New', monospace`;
      ctx.fillStyle = `rgba(10, 18, 34, ${(alpha * 0.85).toFixed(2)})`;
      ctx.fillText(i % 2 === 0 ? "Z" : "z", zx + 1.5, zy + 1.5);
      ctx.fillStyle = `rgba(210, 242, 255, ${alpha.toFixed(2)})`;
      ctx.fillText(i % 2 === 0 ? "Z" : "z", zx, zy);
    }
    ctx.restore();
  }
}

function drawPopaProps() {
  // Halo cálido en el farol de Popa
  ctx.save();
  const glow = 0.24 + 0.08 * Math.sin(tick * 0.1);
  const grad = ctx.createRadialGradient(202, 86, 4, 202, 86, 62);
  grad.addColorStop(0, `rgba(255, 226, 130, ${glow.toFixed(2)})`);
  grad.addColorStop(1, "rgba(255, 190, 60, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(202, 86, 62, 0, Math.PI * 2);
  ctx.fill();

  // Destellos del mar Caribe a la derecha de Popa
  for (let i = 0; i < 7; i++) {
    const a = 0.25 + 0.5 * Math.max(0, Math.sin(tick * 0.06 + i * 1.1));
    if (a > 0.45) {
      ctx.fillStyle = `rgba(220, 250, 255, ${a.toFixed(2)})`;
      ctx.fillRect(545 + (i * 58) % 360, 150 + (i % 4) * 26, 10, 3);
    }
  }

  // Espada de madera muy visible junto a la hamaca de Pirata Paco (x=382..466, y=176..308)
  // Inicialmente clavada en un bloque de hielo macizo hasta derretirlo con Ron Almirante
  if (!state.taken.espada_madera) {
    const isFrozen = !state.espadaIceMelted;

    // Halo frío cian (congelada) o dorado (liberada)
    const halo = 0.24 + 0.14 * Math.sin(tick * 0.08);
    const swordGlow = ctx.createRadialGradient(424, 246, 8, 424, 246, isFrozen ? 68 : 56);
    if (isFrozen) {
      swordGlow.addColorStop(0, `rgba(128, 232, 255, ${(halo + 0.12).toFixed(2)})`);
      swordGlow.addColorStop(0.55, `rgba(60, 170, 230, ${(halo * 0.5).toFixed(2)})`);
      swordGlow.addColorStop(1, "rgba(60, 170, 230, 0)");
    } else {
      swordGlow.addColorStop(0, `rgba(255, 224, 110, ${halo.toFixed(2)})`);
      swordGlow.addColorStop(1, "rgba(255, 210, 80, 0)");
    }
    ctx.fillStyle = swordGlow;
    ctx.beginPath();
    ctx.arc(424, 246, isFrozen ? 68 : 56, 0, Math.PI * 2);
    ctx.fill();

    // Charco de agua brillante si el hielo ya se ha derretido
    if (!isFrozen) {
      ctx.save();
      const puddleGrad = ctx.createRadialGradient(420, 298, 6, 420, 298, 48);
      puddleGrad.addColorStop(0, "rgba(110, 200, 235, 0.56)");
      puddleGrad.addColorStop(0.65, "rgba(60, 145, 185, 0.36)");
      puddleGrad.addColorStop(1, "rgba(40, 100, 140, 0)");
      ctx.fillStyle = puddleGrad;
      ctx.beginPath();
      ctx.ellipse(420, 298, 48, 12, -0.04, 0, Math.PI * 2);
      ctx.fill();
      // Pequeño reflejo en el charco
      ctx.strokeStyle = "rgba(220, 248, 255, 0.48)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(416, 296, 22, 4.2, -0.05, 0, Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    // Sombra de contacto marcada sobre las tablas de popa
    ctx.fillStyle = isFrozen ? "rgba(12, 26, 40, 0.55)" : "rgba(14, 7, 3, 0.56)";
    ctx.beginPath();
    ctx.ellipse(418, 299, isFrozen ? 42 : 26, isFrozen ? 11 : 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fondo escarchado/facetado del bloque de hielo (detrás de la hoja de la espada)
    if (isFrozen) {
      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      const backIce = ctx.createLinearGradient(384, 212, 462, 304);
      backIce.addColorStop(0, "#1c6f9c");
      backIce.addColorStop(0.45, "#2d9dc7");
      backIce.addColorStop(1, "#0f4364");
      ctx.fillStyle = backIce;
      ctx.strokeStyle = "#08283d";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(392, 298);
      ctx.lineTo(382, 252);
      ctx.lineTo(394, 218);
      ctx.lineTo(418, 206);
      ctx.lineTo(448, 216);
      ctx.lineTo(464, 254);
      ctx.lineTo(454, 299);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // === ESPADA DE MADERA ===
    ctx.save();
    ctx.translate(425, isFrozen ? 236 : 242);
    ctx.rotate(isFrozen ? 0.14 : 0.26);

    // Contorno oscuro grueso de la espada de madera
    ctx.fillStyle = "#1c0e05";
    ctx.fillRect(-8, -22, 16, 76);
    ctx.beginPath();
    ctx.moveTo(-8, 54);
    ctx.lineTo(0, 68);
    ctx.lineTo(8, 54);
    ctx.closePath();
    ctx.fill();

    // Hoja ancha de madera clara de roble
    ctx.fillStyle = "#dfa358";
    ctx.fillRect(-5.5, -20, 11, 73);
    ctx.beginPath();
    ctx.moveTo(-5.5, 53);
    ctx.lineTo(0, 63);
    ctx.lineTo(5.5, 53);
    ctx.closePath();
    ctx.fill();

    // Bisel iluminado en el filo izquierdo
    ctx.fillStyle = "#ffe0a6";
    ctx.fillRect(-5, -19, 4.5, 71);
    ctx.beginPath();
    ctx.moveTo(-5, 52);
    ctx.lineTo(0, 61);
    ctx.lineTo(0, 52);
    ctx.closePath();
    ctx.fill();

    // Veta central y muescas de madera tallada
    ctx.fillStyle = "#8c5321";
    ctx.fillRect(0.5, -12, 2, 22);
    ctx.fillRect(1.5, 18, 2, 26);
    ctx.fillRect(3, 6, 3, 2.5);
    ctx.fillRect(-5.5, 30, 3, 2.5);

    // Guarda cruzada robusta de madera oscura con remache dorado
    ctx.fillStyle = "#1c0e05";
    ctx.fillRect(-23, -30, 46, 12);
    ctx.fillStyle = "#6e3814";
    ctx.fillRect(-20.5, -27.5, 41, 7);
    ctx.fillStyle = "#b86f34";
    ctx.fillRect(-20, -27, 40, 3);
    ctx.fillStyle = "#ffe066";
    ctx.fillRect(-2.5, -26, 5, 4);

    // Empuñadura envuelta en tela roja pirata
    ctx.fillStyle = "#1c0e05";
    ctx.fillRect(-6.5, -52, 13, 23);
    ctx.fillStyle = "#b82424";
    ctx.fillRect(-4.5, -50, 9, 20);
    ctx.fillStyle = "#e84a3c";
    for (let gy = -49; gy <= -33; gy += 4.5) {
      ctx.fillRect(-4.5, gy, 9, 2);
    }

    // Pomo dorado brillante en la punta superior
    ctx.fillStyle = "#1c0e05";
    ctx.beginPath();
    ctx.arc(0, -56, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e2a936";
    ctx.beginPath();
    ctx.arc(0, -56, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff3b0";
    ctx.fillRect(-2.5, -58.5, 3, 3);

    ctx.restore();

    // === CARAS FRONTALES TRANSLÚCIDAS DEL BLOQUE DE HIELO ===
    if (isFrozen) {
      ctx.save();
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      // Cuerpo translúcido facetado del bloque cubriendo la hoja de la espada
      const frontGrad = ctx.createLinearGradient(384, 214, 460, 302);
      frontGrad.addColorStop(0, "rgba(218, 250, 255, 0.52)");
      frontGrad.addColorStop(0.28, "rgba(126, 224, 252, 0.42)");
      frontGrad.addColorStop(0.65, "rgba(56, 168, 218, 0.50)");
      frontGrad.addColorStop(1, "rgba(22, 92, 140, 0.62)");
      ctx.fillStyle = frontGrad;
      ctx.strokeStyle = "rgba(225, 250, 255, 0.9)";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(392, 298);
      ctx.lineTo(382, 252);
      ctx.lineTo(394, 218);
      ctx.lineTo(418, 206);
      ctx.lineTo(448, 216);
      ctx.lineTo(464, 254);
      ctx.lineTo(454, 299);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Faceta superior iluminada (da volumen 3D de cristal)
      ctx.fillStyle = "rgba(235, 253, 255, 0.42)";
      ctx.beginPath();
      ctx.moveTo(394, 218);
      ctx.lineTo(418, 206);
      ctx.lineTo(448, 216);
      ctx.lineTo(432, 232);
      ctx.lineTo(404, 230);
      ctx.closePath();
      ctx.fill();

      // Faceta izquierda brillante y faceta derecha sombreada
      ctx.fillStyle = "rgba(205, 248, 255, 0.28)";
      ctx.beginPath();
      ctx.moveTo(382, 252);
      ctx.lineTo(394, 218);
      ctx.lineTo(404, 230);
      ctx.lineTo(401, 297);
      ctx.lineTo(392, 298);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(18, 80, 125, 0.28)";
      ctx.beginPath();
      ctx.moveTo(448, 216);
      ctx.lineTo(464, 254);
      ctx.lineTo(454, 299);
      ctx.lineTo(438, 297);
      ctx.lineTo(442, 236);
      ctx.closePath();
      ctx.fill();

      // Grietas internas cristalinas
      ctx.strokeStyle = "rgba(230, 252, 255, 0.72)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(404, 230);
      ctx.lineTo(418, 256);
      ctx.lineTo(406, 286);
      ctx.moveTo(418, 256);
      ctx.lineTo(444, 266);
      ctx.moveTo(432, 232);
      ctx.lineTo(426, 248);
      ctx.stroke();

      // Bandas diagonales de reflejo especular tipo vidrio
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(392, 298);
      ctx.lineTo(382, 252);
      ctx.lineTo(394, 218);
      ctx.lineTo(418, 206);
      ctx.lineTo(448, 216);
      ctx.lineTo(464, 254);
      ctx.lineTo(454, 299);
      ctx.closePath();
      ctx.clip();
      ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
      ctx.beginPath();
      ctx.moveTo(388, 260);
      ctx.lineTo(428, 204);
      ctx.lineTo(440, 204);
      ctx.lineTo(398, 274);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.beginPath();
      ctx.moveTo(418, 304);
      ctx.lineTo(458, 240);
      ctx.lineTo(465, 244);
      ctx.lineTo(428, 304);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Burbujas de aire atrapadas en el hielo
      ctx.fillStyle = "rgba(235, 253, 255, 0.72)";
      [[400, 252, 2.2], [446, 246, 1.8], [412, 282, 2.5], [442, 286, 1.6], [398, 274, 1.4]].forEach(([bx, by, br]) => {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      });

      // Anillo de escarcha dentado en la base sobre las tablas
      ctx.fillStyle = "rgba(220, 248, 255, 0.85)";
      ctx.strokeStyle = "#1d6e96";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(384, 299);
      ctx.lineTo(395, 290);
      ctx.lineTo(408, 296);
      ctx.lineTo(422, 288);
      ctx.lineTo(436, 296);
      ctx.lineTo(450, 289);
      ctx.lineTo(463, 299);
      ctx.lineTo(446, 306);
      ctx.lineTo(400, 306);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Borde exterior oscuro nítido para máximo contraste
      ctx.strokeStyle = "#092a3f";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(392, 298);
      ctx.lineTo(382, 252);
      ctx.lineTo(394, 218);
      ctx.lineTo(418, 206);
      ctx.lineTo(448, 216);
      ctx.lineTo(464, 254);
      ctx.lineTo(454, 299);
      ctx.closePath();
      ctx.stroke();

      // Partículas de escarcha/vaho helado flotando alrededor
      for (let i = 0; i < 4; i++) {
        const p = (tick * 0.02 + i * 0.25) % 1;
        const fx = 392 + (i * 21) + Math.sin(tick * 0.06 + i * 2) * 5;
        const fy = 224 + (i % 2) * 26 - p * 18;
        ctx.fillStyle = `rgba(210, 248, 255, ${(0.82 * (1 - p)).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 1.5 + (1 - p) * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Destello estelar animado (cian hielo si congelada, dorado si libre)
    const glint = 0.45 + 0.55 * Math.max(0, Math.sin(tick * 0.11));
    ctx.fillStyle = isFrozen
      ? `rgba(215, 252, 255, ${glint.toFixed(2)})`
      : `rgba(255, 250, 205, ${glint.toFixed(2)})`;
    const gx = isFrozen ? 404 : 419;
    const gy = isFrozen ? 216 : 224;
    ctx.fillRect(gx, gy, 4, 4);
    ctx.fillRect(gx + 1.5, gy - 6, 1.5, 16);
    ctx.fillRect(gx - 6, gy + 1.5, 16, 1.5);
  }
  ctx.restore();
}

const grogSteam = [];
let cupMeltAnimTimer = 0;

function drawBodegaProps() {
  // Halo cálido de los 3 faroles colgantes de la Bodega
  ctx.save();
  const lanterns = [
    { x: 374, y: 98, r: 78, p: 0.2 },
    { x: 602, y: 162, r: 54, p: 1.5 },
    { x: 730, y: 112, r: 78, p: 2.8 }
  ];
  lanterns.forEach((l) => {
    const a = 0.22 + 0.07 * Math.sin(tick * 0.09 + l.p);
    const grad = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r);
    grad.addColorStop(0, `rgba(255, 212, 110, ${a.toFixed(2)})`);
    grad.addColorStop(1, "rgba(255, 165, 50, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // === BARRIL DE GROG CON GRIFO DE LATÓN DETALLADO (x=366, y=330) ===
  const tapX = 366;
  const tapY = 330;
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Sombra de contacto del conjunto sobre la madera del barril
  ctx.fillStyle = "rgba(18, 9, 4, 0.52)";
  ctx.beginPath();
  ctx.ellipse(tapX + 1, tapY + 2, 13, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Placa circular de bronce remachada al frente del barril
  const plateGrad = ctx.createRadialGradient(tapX - 3, tapY - 3, 2, tapX, tapY, 12);
  plateGrad.addColorStop(0, "#ffe184");
  plateGrad.addColorStop(0.45, "#c98e2c");
  plateGrad.addColorStop(0.85, "#6b4312");
  plateGrad.addColorStop(1, "#382008");
  ctx.fillStyle = plateGrad;
  ctx.strokeStyle = "#1d0f05";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(tapX, tapY, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 4 remaches de latón en la brida
  ctx.fillStyle = "#ffe596";
  [
    [tapX - 6.5, tapY - 6.5],
    [tapX + 6.5, tapY - 6.5],
    [tapX - 6.5, tapY + 6.5],
    [tapX + 6.5, tapY + 6.5]
  ].forEach(([rx, ry]) => {
    ctx.beginPath();
    ctx.arc(rx, ry, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Cuello y caño curvo de latón bruñido
  const pipeGrad = ctx.createLinearGradient(tapX + 2, tapY - 6, tapX + 2, tapY + 12);
  pipeGrad.addColorStop(0, "#ffe48f");
  pipeGrad.addColorStop(0.35, "#d89c36");
  pipeGrad.addColorStop(0.75, "#8a5a18");
  pipeGrad.addColorStop(1, "#4a2c0a");
  ctx.fillStyle = pipeGrad;
  ctx.strokeStyle = "#1d0f05";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(tapX + 2, tapY - 5);
  ctx.lineTo(tapX + 18, tapY - 5);
  ctx.quadraticCurveTo(tapX + 26, tapY - 5, tapX + 26, tapY + 4);
  ctx.lineTo(tapX + 26, tapY + 11);
  ctx.lineTo(tapX + 18, tapY + 11);
  ctx.lineTo(tapX + 18, tapY + 5);
  ctx.quadraticCurveTo(tapX + 18, tapY + 3, tapX + 15, tapY + 3);
  ctx.lineTo(tapX + 2, tapY + 3);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Reflejo metálico superior en el caño
  ctx.strokeStyle = "rgba(255, 248, 210, 0.72)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(tapX + 5, tapY - 2.6);
  ctx.lineTo(tapX + 17, tapY - 2.6);
  ctx.quadraticCurveTo(tapX + 21.5, tapY - 2.6, tapX + 22, tapY + 1.5);
  ctx.stroke();

  // Reborde acampanado de la boquilla
  ctx.fillStyle = "#b87f24";
  ctx.strokeStyle = "#1d0f05";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(tapX + 16.5, tapY + 9.5, 11, 4, 1.5);
  ctx.fill();
  ctx.stroke();

  // Eje y válvula superior de latón (cerrada: vertical / abierta: girada horizontal)
  const valveX = tapX + 13;
  const valveY = tapY - 5;
  ctx.fillStyle = "#9c6b1c";
  ctx.fillRect(valveX - 2.5, valveY - 4, 5, 5);
  ctx.strokeRect(valveX - 2.5, valveY - 4, 5, 5);

  const handleGrad = ctx.createLinearGradient(valveX - 8, valveY - 14, valveX + 8, valveY - 4);
  handleGrad.addColorStop(0, "#fff0a6");
  handleGrad.addColorStop(0.5, "#dfb040");
  handleGrad.addColorStop(1, "#7d5114");
  ctx.fillStyle = handleGrad;
  ctx.strokeStyle = "#1d0f05";
  ctx.lineWidth = 1.6;
  if (state.grogTapOpen) {
    ctx.beginPath();
    ctx.roundRect(valveX - 10, valveY - 10, 20, 5.5, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff6cf";
    ctx.beginPath();
    ctx.arc(valveX, valveY - 7.2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(valveX - 3.2, valveY - 16, 6.4, 12.5, 2.5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(valveX - 7.5, valveY - 18, 15, 4.5, 2);
    ctx.fill();
    ctx.stroke();
    // Gota brillante de grog asomando por la boquilla cuando está cerrado
    const dripPhase = (tick * 0.045) % 1;
    const dripSize = 1.6 + Math.sin(dripPhase * Math.PI) * 1.1;
    ctx.fillStyle = "#7dff57";
    ctx.beginPath();
    ctx.arc(tapX + 22, tapY + 14.5 + dripPhase * 1.4, dripSize, 0, Math.PI * 2);
    ctx.fill();
    // Destello dorado sutil en la maneta para invitar a interactuar
    const glint = 0.55 + Math.sin(tick * 0.12) * 0.45;
    if (glint > 0.7) {
      ctx.fillStyle = `rgba(255, 255, 235, ${((glint - 0.7) / 0.3).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(valveX - 3, valveY - 16, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Si el grifo está abierto: chorro corrosivo de grog verde neón fundiendo la madera del suelo
  if (state.grogTapOpen) {
    const nozzleX = tapX + 22;
    const nozzleY = tapY + 13;
    const floorY = 408;

    // Halo verde radiactivo alrededor del charco corrosivo
    const gPulse = 0.25 + 0.08 * Math.sin(tick * 0.16);
    const glowG = ctx.createRadialGradient(nozzleX, floorY - 4, 4, nozzleX, floorY - 4, 48);
    glowG.addColorStop(0, `rgba(92, 255, 72, ${(gPulse * 1.4).toFixed(2)})`);
    glowG.addColorStop(1, "rgba(40, 220, 40, 0)");
    ctx.fillStyle = glowG;
    ctx.beginPath();
    ctx.arc(nozzleX, floorY - 4, 48, 0, Math.PI * 2);
    ctx.fill();

    // Agujero/charco humeante que funde los tablones donde cae el grog
    ctx.fillStyle = "#0e1c0a";
    ctx.beginPath();
    ctx.ellipse(nozzleX, floorY + 2, 24, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2fd43b";
    ctx.beginPath();
    ctx.ellipse(nozzleX, floorY + 1, 19, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#9eff73";
    ctx.beginPath();
    ctx.ellipse(nozzleX - 3 + Math.sin(tick * 0.2) * 3, floorY, 9, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chorro continuo ondulante de grog verde brillante con reflejo interno
    const wobble = Math.sin(tick * 0.45) * 1.4;
    const stGrad = ctx.createLinearGradient(nozzleX - 4, nozzleY, nozzleX + 4, nozzleY);
    stGrad.addColorStop(0, "#1ca82b");
    stGrad.addColorStop(0.45, "#6dff4d");
    stGrad.addColorStop(0.65, "#d8ffaa");
    stGrad.addColorStop(1, "#1e9e2e");
    ctx.fillStyle = stGrad;
    ctx.beginPath();
    ctx.moveTo(nozzleX - 3.6, nozzleY);
    ctx.quadraticCurveTo(nozzleX - 4.2 + wobble, (nozzleY + floorY) * 0.5, nozzleX - 3, floorY);
    ctx.lineTo(nozzleX + 3, floorY);
    ctx.quadraticCurveTo(nozzleX + 4.2 + wobble, (nozzleY + floorY) * 0.5, nozzleX + 3.6, nozzleY);
    ctx.closePath();
    ctx.fill();

    // Corona de salpicaduras al impactar en el charco
    ctx.fillStyle = "#b8ff85";
    for (let s = 0; s < 4; s++) {
      const sp = (tick * 0.22 + s * 1.57) % (Math.PI * 2);
      const sx = nozzleX + Math.cos(sp) * (7 + (s % 2) * 4);
      const sy = floorY - Math.abs(Math.sin(sp)) * 7;
      ctx.beginPath();
      ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Si el vaso de las Fiestas de Gràcia se está desintegrando ahora mismo
    if (cupMeltAnimTimer > 0) {
      cupMeltAnimTimer--;
      const prog = 1 - cupMeltAnimTimer / 70; // 0 -> 1
      const cupH = Math.max(2, Math.round(22 * (1 - prog)));
      const cy = nozzleY + 18 + Math.round(prog * 18);
      ctx.fillStyle = "#d82b7e";
      ctx.fillRect(nozzleX - 8, cy, 16, cupH);
      ctx.fillStyle = "#ffd43b";
      ctx.fillRect(nozzleX - 8, cy, 16, Math.min(4, cupH));
      // Chispas corrosivas desintegrando el plástico
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = k % 2 === 0 ? "#b4ff5c" : "#ff5ca8";
        ctx.fillRect(
          nozzleX + Math.round((Math.random() - 0.5) * 24),
          cy + Math.round((Math.random() - 0.5) * 16),
          3, 3
        );
      }
    }

    // Generar vapor ácido verde y burbujas
    if (tick % 4 === 0) {
      grogSteam.push({
        x: nozzleX + (Math.random() - 0.5) * 26,
        y: floorY - 2,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.55 - Math.random() * 0.65,
        r: 2.5 + Math.random() * 3.5,
        life: 32 + Math.floor(Math.random() * 18),
        maxLife: 50
      });
    }
  }

  // Dibujar vapor corrosivo de grog
  for (let i = grogSteam.length - 1; i >= 0; i--) {
    const s = grogSteam[i];
    s.x += s.vx;
    s.y += s.vy;
    s.r += 0.04;
    s.life--;
    const a = Math.max(0, s.life / s.maxLife);
    ctx.fillStyle = `rgba(138, 255, 112, ${(a * 0.68).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.life <= 0) grogSteam.splice(i, 1);
  }
  ctx.restore();

  // Grumetillo 1 (Grumete Cesar, cervecero) sentado a la izquierda de la mesa
  if (!(state.activeCrewId === "cesar" && state.cesarJoined)) {
    const imgC = images.bodegaCerveza;
    if (imgC && imgC.complete && imgC.naturalWidth > 0) {
      const sipBob = Math.sin(tick * 0.055) > 0.72 ? -2 : 0;
      ctx.drawImage(imgC, BODEGA_NPCS.cerveza.x, BODEGA_NPCS.cerveza.y + sipBob, BODEGA_NPCS.cerveza.w, BODEGA_NPCS.cerveza.h);
    }
  }

  // Grumetillo 2 (PirArti, comiendo lechuga) sentado a la derecha de la mesa
  if (!(state.activeCrewId === "pirarti" && state.pirartiJoined)) {
    const imgL = images.bodegaLechuga;
    if (imgL && imgL.complete && imgL.naturalWidth > 0) {
      const chewBob = Math.sin(tick * 0.09 + 1.1) > 0.68 ? -1.5 : 0;
      ctx.drawImage(imgL, BODEGA_NPCS.lechuga.x, BODEGA_NPCS.lechuga.y + chewBob, BODEGA_NPCS.lechuga.w, BODEGA_NPCS.lechuga.h);
    }
  }
}

function drawCalaveraProps() {
  ctx.save();
  // 1. Halo cálido de los faroles colgantes del pasillo de la Puerta de la Calavera
  const lanterns = [
    { x: 372, y: 102, r: 78, p: 0.4 },
    { x: 606, y: 160, r: 58, p: 1.7 },
    { x: 732, y: 118, r: 76, p: 3.1 }
  ];
  lanterns.forEach((l) => {
    const a = 0.22 + 0.07 * Math.sin(tick * 0.085 + l.p);
    const grad = ctx.createRadialGradient(l.x, l.y, 4, l.x, l.y, l.r);
    grad.addColorStop(0, `rgba(255, 212, 110, ${a.toFixed(2)})`);
    grad.addColorStop(1, "rgba(255, 160, 48, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(l.x, l.y, l.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // 1b. Mesita rústica pegada a la pared del fondo con la jarra vacía «El Pony Pisador» (Easter egg)
  const ponyTableImg = images.mesitaPony;
  if (ponyTableImg && ponyTableImg.complete && ponyTableImg.naturalWidth > 0) {
    const tx = 548, ty = 256, tw = 112;
    const th = Math.round(tw * (ponyTableImg.naturalHeight / ponyTableImg.naturalWidth));
    ctx.save();
    ctx.fillStyle = "rgba(10, 5, 2, 0.48)";
    ctx.beginPath();
    ctx.ellipse(tx + tw * 0.5, ty + th - 6, tw * 0.48, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(ponyTableImg, tx, ty, tw, th);
    ctx.restore();

    if (!(state.taken && state.taken.jarra_pony)) {
      const mugImg = images.jarraPony;
      if (mugImg && mugImg.complete && mugImg.naturalWidth > 0) {
        const mw = 42;
        const mh = Math.round(mw * (mugImg.naturalHeight / mugImg.naturalWidth));
        const mx = tx + 16;
        const my = ty - 22;
        ctx.save();
        // Sombra suave bajo la jarra en la superficie de la mesa
        ctx.fillStyle = "rgba(14, 7, 3, 0.46)";
        ctx.beginPath();
        ctx.ellipse(mx + mw * 0.44, my + mh - 3, mw * 0.40, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(mugImg, mx, my, mw, mh);
        // Sutil destello dorado en el emblema de la jarra
        const mg = 0.22 + 0.18 * Math.sin(tick * 0.11);
        ctx.fillStyle = `rgba(255, 232, 130, ${mg.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(mx + mw * 0.40, my + mh * 0.58, 3.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    if (!(state.taken && state.taken.laud_pony)) {
      const luteImg = images.laudPony;
      if (luteImg && luteImg.complete && luteImg.naturalWidth > 0) {
        const lw = 54;
        const lh = Math.round(lw * (luteImg.naturalHeight / luteImg.naturalWidth));
        const lx = tx + 58;
        const ly = ty - 46;
        ctx.save();
        // Sombra suave bajo el laúd apoyado sobre la mesa
        ctx.fillStyle = "rgba(14, 7, 3, 0.48)";
        ctx.beginPath();
        ctx.ellipse(lx + lw * 0.46, ly + lh - 4, lw * 0.36, 5.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(luteImg, lx, ly, lw, lh);
        // Sutil destello dorado en el logo del poni del laúd
        const lg = 0.22 + 0.18 * Math.sin(tick * 0.11 + 1.4);
        ctx.fillStyle = `rgba(255, 232, 130, ${lg.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(lx + lw * 0.56, ly + lh * 0.72, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // 2. Si la Puerta de la Calavera está abierta: el fondo calavera_open.jpg muestra el interior real y aquí añadimos motas cálidas de luz
  if (state.skullDoorOpen) {
    const spillGrad = ctx.createRadialGradient(824, 286, 8, 824, 300, 86);
    spillGrad.addColorStop(0, "rgba(255, 224, 140, 0.14)");
    spillGrad.addColorStop(1, "rgba(255, 190, 90, 0)");
    ctx.fillStyle = spillGrad;
    ctx.beginPath();
    ctx.arc(824, 294, 86, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      const sx = 796 + ((i * 19 + tick * 0.45) % 62);
      const sy = 338 - ((i * 25 + tick * 0.65) % 108);
      const sa = 0.25 + 0.3 * Math.sin(tick * 0.08 + i * 1.6);
      ctx.fillStyle = `rgba(255, 242, 185, ${sa.toFixed(2)})`;
      ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
    }
  } else if (state.guardMopping && hasItem("llave_calavera")) {
    // Sutil brillo dorado en la cerradura de la calavera cuando el paso está libre y tenemos la llave de Paco
    const gl = 0.35 + 0.45 * Math.sin(tick * 0.12);
    ctx.fillStyle = `rgba(255, 232, 105, ${gl.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(803, 270, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Si el pirata está limpiando el charco, dibujar el charco brillante con ondas de fregona
  if (state.guardMopping) {
    const px = state.guardPuddleX;
    const py = state.guardPuddleY;
    const pulse = Math.sin(tick * 0.14) * 3;
    ctx.fillStyle = "rgba(62, 202, 255, 0.56)";
    ctx.beginPath();
    ctx.ellipse(px, py, 48 + pulse * 0.4, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(195, 246, 255, 0.72)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(px + pulse, py, 30, 6.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(235, 252, 255, 0.78)";
    ctx.fillRect(Math.round(px - 18 + pulse), Math.round(py - 3), 18, 2);
  }
  ctx.restore();
}

function drawActivePiratuxCrewSprite(c) {
  const img = images.piratuxCamera && images.piratuxCamera.complete && images.piratuxCamera.naturalWidth > 0
    ? images.piratuxCamera
    : images.guardMopIdle;
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const sc = scaleForY(c.y);
  const w = (GUARD_NPC.idleW || 112) * sc;
  const h = (GUARD_NPC.idleH || 222) * sc;
  const isWalking = c.moving && c.speedCur > 14;
  const isLifting = (c.weightsTimer || 0) > 0;
  const isPhoto = (c.photoTimer || 0) > 0;
  const mot = computeCrewMotion(c, isWalking, sc, 0.58);

  let dx = isLifting ? 0 : mot.dx;
  let dy = mot.dy;
  let tilt = mot.rot;
  let sx = mot.sx;
  let sy = mot.sy;
  let shadowScale = mot.shadowScale;
  const wDown = images.piratuxWeightsDown;
  const wUp = images.piratuxWeightsUp;
  const hasLiftSprites = isLifting && wDown && wDown.complete && wDown.naturalWidth > 0 && wUp && wUp.complete && wUp.naturalWidth > 0;
  let showUp = false;
  let blendAmt = 0; // 0 = down, 1 = up
  let repProg = 0;
  let totalLiftProg = 0;

  if (isLifting) {
    totalLiftProg = Math.max(0, Math.min(1, 1 - (c.weightsTimer / 3.4)));
    // 3 repeticiones fluidas (bajar -> impulso -> bloqueo arriba con temblor -> bajar controlado)
    repProg = (totalLiftProg * 3) % 1;
    if (repProg < 0.22) {
      // Sentadilla cargando impulso
      const dip = Math.sin((repProg / 0.22) * Math.PI);
      dy = dip * 5.5 * sc;
      sx = 1 + dip * 0.04;
      sy = 1 - dip * 0.045;
      shadowScale = 1 + dip * 0.08;
      blendAmt = 0;
    } else if (repProg < 0.48) {
      // Subida explosiva y fluida de la barra
      const p = (repProg - 0.22) / 0.26;
      const ease = 1 - Math.pow(1 - p, 2.5);
      dy = -ease * 5 * sc;
      sx = 1 - Math.sin(p * Math.PI) * 0.03;
      sy = 1 + Math.sin(p * Math.PI) * 0.04;
      shadowScale = 1 - ease * 0.06;
      blendAmt = ease;
      showUp = ease >= 0.5;
    } else if (repProg < 0.74) {
      // Bloqueo orgulloso arriba con ligero temblor por el peso
      const hT = (repProg - 0.48) / 0.26;
      const shake = Math.sin(tick * 1.15) * 1.4 * sc;
      dx = shake;
      dy = -5 * sc + Math.sin(hT * Math.PI) * -2 * sc;
      tilt = Math.sin(tick * 0.7) * 0.012;
      sx = 0.99;
      sy = 1.02;
      shadowScale = 0.94;
      blendAmt = 1;
      showUp = true;
    } else {
      // Bajada controlada a la posición inicial
      const p = (repProg - 0.74) / 0.26;
      const ease = 1 - Math.pow(1 - p, 2);
      dy = -(1 - ease) * 5 * sc + Math.sin(p * Math.PI) * 3.5 * sc;
      sx = 1 + Math.sin(p * Math.PI) * 0.03;
      sy = 1 - Math.sin(p * Math.PI) * 0.035;
      shadowScale = 0.94 + ease * 0.06;
      blendAmt = 1 - ease;
      showUp = blendAmt >= 0.5;
    }
  } else if (isPhoto) {
    dy = -2 * sc;
    tilt = 0.02;
  }

  ctx.save();
  ctx.fillStyle = "rgba(25, 12, 5, 0.46)";
  ctx.beginPath();
  ctx.ellipse(c.x + dx * 0.3, c.y - 2, (hasLiftSprites ? 42 : 34) * sc * shadowScale, 9.5 * sc * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(Math.round(c.x + dx), Math.round(c.y + dy));
  if (tilt) ctx.rotate(tilt);
  ctx.scale((c.facing === -1 ? -1 : 1) * sx, sy);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  if (hasLiftSprites) {
    // Misma altura de cuerpo que el sprite normal; el lienzo extra arriba da sitio a la barra elevada
    const liftH = h * 1.18;
    const liftW = liftH * (wUp.naturalWidth / wUp.naturalHeight);
    if (blendAmt <= 0.08) {
      ctx.drawImage(wDown, -liftW * 0.5, -liftH, liftW, liftH);
    } else if (blendAmt >= 0.92) {
      ctx.drawImage(wUp, -liftW * 0.5, -liftH, liftW, liftH);
    } else {
      // Transición cruzada suave entre ambos frames para un movimiento fluido
      ctx.save();
      ctx.globalAlpha = 1 - blendAmt;
      ctx.drawImage(wDown, -liftW * 0.5, -liftH, liftW, liftH);
      ctx.globalAlpha = blendAmt;
      ctx.drawImage(wUp, -liftW * 0.5, -liftH, liftW, liftH);
      ctx.restore();
    }

    // Líneas de esfuerzo y destellos dorados al bloquear la barra arriba
    if (showUp && repProg >= 0.46 && repProg <= 0.78) {
      ctx.save();
      // Pequeñas chispas de "músculo / poder" junto a la barra
      for (let k = 0; k < 2; k++) {
        const spX = (k === 0 ? -1 : 1) * (liftW * 0.34);
        const spY = -liftH * 0.90 + Math.sin(tick * 0.3 + k * 2) * 4 * sc;
        const rSp = (3.4 + Math.sin(tick * 0.4 + k) * 1.2) * sc;
        ctx.fillStyle = "#ffe875";
        ctx.beginPath();
        ctx.moveTo(spX, spY - rSp * 1.8);
        ctx.lineTo(spX + rSp * 0.42, spY - rSp * 0.42);
        ctx.lineTo(spX + rSp * 1.8, spY);
        ctx.lineTo(spX + rSp * 0.42, spY + rSp * 0.42);
        ctx.lineTo(spX, spY + rSp * 1.8);
        ctx.lineTo(spX - rSp * 0.42, spY + rSp * 0.42);
        ctx.lineTo(spX - rSp * 1.8, spY);
        ctx.lineTo(spX - rSp * 0.42, spY - rSp * 0.42);
        ctx.closePath();
        ctx.fill();
      }
      // Gotas de sudor volando en arco por el esfuerzo
      const dropT = ((repProg - 0.46) / 0.32);
      ctx.fillStyle = "#8fe4ff";
      ctx.strokeStyle = "#175e85";
      ctx.lineWidth = Math.max(0.8, 1.1 * sc);
      for (const sd of [-1, 1]) {
        const dpx = sd * (liftW * 0.14 + dropT * 18 * sc);
        const dpy = -liftH * 0.72 - Math.sin(dropT * Math.PI) * 14 * sc + dropT * dropT * 18 * sc;
        ctx.beginPath();
        ctx.arc(dpx, dpy, Math.max(1.8, 3.0 * sc * (1 - dropT * 0.45)), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  } else if (isPhoto && images.piratuxPhotoAim && images.piratuxPhotoAim.complete && images.piratuxPhotoAim.naturalWidth > 0) {
    const pImg = images.piratuxPhotoAim;
    const ph = h;
    const pw = ph * (pImg.naturalWidth / pImg.naturalHeight);
    ctx.drawImage(pImg, -pw * 0.5, -ph, pw, ph);
  } else {
    ctx.drawImage(img, -w * 0.5, -h, w, h);
  }

  // Animación "Fotografiar": primero enfoca con marcas de visor [ ] y luego lanza un flash nítido
  if (isPhoto) {
    const pProg = Math.max(0, Math.min(1, 1 - (c.photoTimer / 1.8)));
    const fx = -w * 0.24;
    const fy = -h * 0.80;
    if (pProg < 0.58) {
      // Marcas de enfoque / autoenfoque parpadeando mientras encuadra
      const focusT = pProg / 0.58;
      const bSize = (18 - focusT * 6) * sc;
      const locked = focusT > 0.72;
      ctx.save();
      ctx.strokeStyle = locked ? "#4dff88" : "rgba(255, 240, 120, 0.92)";
      ctx.lineWidth = Math.max(1.5, 2.2 * sc);
      const bx = fx - 24 * sc;
      const by = fy;
      const arm = 5.5 * sc;
      // 4 esquinas [ ]
      ctx.beginPath();
      ctx.moveTo(bx - bSize, by - bSize + arm); ctx.lineTo(bx - bSize, by - bSize); ctx.lineTo(bx - bSize + arm, by - bSize);
      ctx.moveTo(bx + bSize - arm, by - bSize); ctx.lineTo(bx + bSize, by - bSize); ctx.lineTo(bx + bSize, by - bSize + arm);
      ctx.moveTo(bx - bSize, by + bSize - arm); ctx.lineTo(bx - bSize, by + bSize); ctx.lineTo(bx - bSize + arm, by + bSize);
      ctx.moveTo(bx + bSize - arm, by + bSize); ctx.lineTo(bx + bSize, by + bSize); ctx.lineTo(bx + bSize, by + bSize - arm);
      ctx.stroke();
      // Punto de enfoque central
      ctx.fillStyle = locked ? "#4dff88" : "#ff5252";
      ctx.beginPath();
      ctx.arc(bx, by, Math.max(1.8, 2.4 * sc), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (pProg < 0.82) {
      // Destello de flash brillante saliendo del objetivo de la cámara
      const fT = (pProg - 0.58) / 0.24;
      const fAmt = Math.sin(fT * Math.PI);
      ctx.save();
      ctx.globalAlpha = Math.min(1, fAmt * 1.15);
      const grad = ctx.createRadialGradient(fx, fy, 1, fx, fy, 46 * sc);
      grad.addColorStop(0, "rgba(255,255,250,1)");
      grad.addColorStop(0.32, "rgba(255,245,175,0.9)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fx, fy, 46 * sc, 0, Math.PI * 2);
      ctx.fill();
      // Rayos en estrella
      ctx.strokeStyle = "#fff8cf";
      ctx.lineWidth = Math.max(1.6, 2.8 * sc);
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI / 4) * i + fT * 0.4;
        ctx.beginPath();
        ctx.moveTo(fx + Math.cos(a) * 6 * sc, fy + Math.sin(a) * 6 * sc);
        ctx.lineTo(fx + Math.cos(a) * (20 + fAmt * 24) * sc, fy + Math.sin(a) * (20 + fAmt * 24) * sc);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  ctx.restore();
}

function drawGuardSprite() {
  if (state.activeCrewId === "piratux" && state.piratuxJoined) return;
  const isMopping = state.guardMopping;
  const atPuddle = isMopping && Math.hypot(state.guardTargetX - state.guardX, state.guardTargetY - state.guardY) < 6;
  const img = atPuddle ? images.guardMopClean : images.guardMopIdle;
  if (!img || !img.complete || img.naturalWidth <= 0) return;

  const w = atPuddle ? GUARD_NPC.cleanW : GUARD_NPC.w;
  const h = atPuddle ? GUARD_NPC.cleanH : GUARD_NPC.h;
  const scrubShift = atPuddle ? Math.sin(tick * 0.16) * 7 : 0;
  const walkBob = (isMopping && !atPuddle) ? Math.abs(Math.sin(tick * 0.28)) * 5 : 0;
  const breath = (!isMopping) ? Math.sin(tick * 0.065) * 1.4 : 0;

  // Salpicaduras suaves de agua mientras friega el charco
  if (atPuddle && tick % 26 === 0) {
    splashes.push({
      x: state.guardPuddleX + (Math.random() - 0.5) * 30,
      y: state.guardPuddleY - 2,
      vx: (Math.random() - 0.5) * 2.2,
      vy: -1.4 - Math.random() * 1.0,
      life: 14
    });
  }

  ctx.save();
  // Sombra realista en el suelo de madera
  ctx.fillStyle = "rgba(8, 10, 14, 0.44)";
  ctx.beginPath();
  ctx.ellipse(state.guardX + scrubShift * 0.5, state.guardY - 2, atPuddle ? 64 : 52, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawX = Math.round(state.guardX - w * 0.5 + scrubShift);
  const drawY = Math.round(state.guardY - h - walkBob + breath);
  ctx.drawImage(img, drawX, drawY, w, h);
  ctx.restore();
}

function drawCabinProps() {
  // 1. Puerta de hierro remachado: «Acceso secreto a la batcueva» (a la izquierda de las escaleras)
  const batImg = images.puertaBatcueva;
  if (batImg && batImg.complete && batImg.naturalWidth > 0) {
    const dx = 2, dy = 122, dw = 144, dh = 212;
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(batImg, dx, dy, dw, dh);

    if (state.batcuevaUnlocked) {
      // Interior abierto: escaleras secretas descendiendo con neblina azul misteriosa de la Batcueva
      const ix = dx + 39, iy = dy + 74, iw = 65, ih = 124;
      const cavGrad = ctx.createLinearGradient(ix, iy, ix, iy + ih);
      cavGrad.addColorStop(0, "#050912");
      cavGrad.addColorStop(0.55, "#0d223d");
      cavGrad.addColorStop(1, "#1a4a7a");
      ctx.fillStyle = cavGrad;
      ctx.fillRect(ix, iy, iw, ih);

      // Escalones de piedra descendiendo hacia la oscuridad
      for (let st = 0; st < 6; st++) {
        const sy = iy + 46 + st * 12;
        const inset = st * 1.5;
        ctx.fillStyle = st % 2 === 0 ? "rgba(38, 66, 98, 0.85)" : "rgba(22, 42, 68, 0.88)";
        ctx.fillRect(ix + inset, sy, iw - inset * 2, 8);
        ctx.fillStyle = "rgba(120, 200, 255, 0.25)";
        ctx.fillRect(ix + inset, sy, iw - inset * 2, 1.5);
      }

      // Neblina azul brillante en la base del acceso
      const fogA = 0.24 + 0.1 * Math.sin(tick * 0.08);
      const fg = ctx.createRadialGradient(ix + iw * 0.5, iy + ih - 12, 4, ix + iw * 0.5, iy + ih - 12, 46);
      fg.addColorStop(0, `rgba(90, 195, 255, ${fogA.toFixed(2)})`);
      fg.addColorStop(1, "rgba(20, 90, 180, 0)");
      ctx.fillStyle = fg;
      ctx.fillRect(ix, iy, iw, ih);

      // Ojos brillantes de un pequeño murciélago parpadeando en lo alto de la cueva
      if (Math.sin(tick * 0.045) > -0.78) {
        ctx.fillStyle = "#ffe570";
        ctx.fillRect(ix + 28, iy + 18, 2.5, 2);
        ctx.fillRect(ix + 34, iy + 18, 2.5, 2);
      }

      // Hoja de la puerta entreabierta hacia la izquierda
      ctx.fillStyle = "#2b2f36";
      ctx.strokeStyle = "#101216";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ix, iy);
      ctx.lineTo(ix - 15, iy + 8);
      ctx.lineTo(ix - 15, iy + ih + 7);
      ctx.lineTo(ix, iy + ih);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // LED verde/ámbar sutil parpadeando en el teclado numérico para indicar que pide código
      const led = 0.45 + 0.5 * Math.sin(tick * 0.14);
      ctx.fillStyle = `rgba(255, 210, 75, ${led.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(dx + 116, dy + 124, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 2. Destellos del mar Caribe a través de los ventanales de popa
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const a = 0.25 + 0.5 * Math.max(0, Math.sin(tick * 0.06 + i * 1.3));
    if (a > 0.48) {
      ctx.fillStyle = `rgba(218, 248, 255, ${a.toFixed(2)})`;
      ctx.fillRect(488 + (i * 42) % 245, 192 + (i % 3) * 16, 10, 3);
    }
  }
  ctx.restore();

  // 3. Guacamayo pirata pixel-art detallado (3 frames) dentro de la jaula dorada
  ctx.save();
  const pImg = images.parrotSheet;
  if (pImg && pImg.complete && pImg.naturalWidth > 0) {
    const cycle = tick % 210;
    let pFrame = 0;
    if (cycle > 155 && cycle < 178) pFrame = 1; // inclina cabeza / abre pico
    else if (cycle >= 186 && cycle < 200) pFrame = 2; // aleteo suave
    const pFw = pImg.naturalWidth / 3;
    const pFh = pImg.naturalHeight;
    const bob = Math.sin(tick * 0.07) * 1.2;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(pImg, pFrame * pFw, 0, pFw, pFh, 678, Math.round(158 + bob), 72, 88);
  }

  // Barrotes frontales de latón de la jaula (por delante del loro!)
  ctx.fillStyle = "#d9a83e";
  for (let bx = 678; bx <= 752; bx += 15) {
    ctx.fillRect(bx, 154, 3, 90);
  }
  ctx.fillStyle = "#f2cc63";
  ctx.fillRect(664, 153, 102, 5);
  ctx.fillRect(664, 201, 102, 5);
  ctx.restore();

  // 3b. Escritorio de roble del capitán mejorado en alta definición (con tapete verde, mapa y tiradores de latón)
  ctx.save();
  // Sombra en el suelo bajo las patas
  ctx.fillStyle = "rgba(18, 9, 4, 0.42)";
  ctx.beginPath();
  ctx.ellipse(843, 405, 118, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Travesaño trasero y patas torneadas de roble oscuro
  ctx.fillStyle = "#3a1f10";
  ctx.fillRect(752, 376, 182, 8);
  const legXs = [748, 922];
  for (const lx of legXs) {
    const legGrad = ctx.createLinearGradient(lx, 310, lx + 18, 310);
    legGrad.addColorStop(0, "#2f190c");
    legGrad.addColorStop(0.35, "#6b3c1e");
    legGrad.addColorStop(0.7, "#4d2a13");
    legGrad.addColorStop(1, "#241208");
    ctx.fillStyle = legGrad;
    ctx.strokeStyle = "#160a04";
    ctx.lineWidth = 1.6;
    ctx.fillRect(lx, 308, 18, 94);
    ctx.strokeRect(lx, 308, 18, 94);
    // Anillo y contera de latón
    ctx.fillStyle = "#c9963a";
    ctx.fillRect(lx - 1, 326, 20, 4);
    ctx.fillRect(lx + 1, 396, 16, 6);
  }

  // Faldón delantero de caoba con molduras
  const apronGrad = ctx.createLinearGradient(738, 290, 738, 350);
  apronGrad.addColorStop(0, "#5e3318");
  apronGrad.addColorStop(0.5, "#4a2712");
  apronGrad.addColorStop(1, "#31180a");
  ctx.fillStyle = apronGrad;
  ctx.strokeStyle = "#160a04";
  ctx.lineWidth = 2;
  ctx.fillRect(738, 292, 210, 56);
  ctx.strokeRect(738, 292, 210, 56);

  // Dos cajones tallados con tiradores de aro de latón y bocallave
  for (const dx of [754, 850]) {
    ctx.fillStyle = "#683b1e";
    ctx.strokeStyle = "#261308";
    ctx.lineWidth = 1.5;
    ctx.fillRect(dx, 302, 82, 34);
    ctx.strokeRect(dx, 302, 82, 34);
    ctx.strokeStyle = "#8f5830";
    ctx.lineWidth = 1;
    ctx.strokeRect(dx + 3, 305, 76, 28);
    // Placa y aro de latón
    const mx = dx + 41;
    const my = 319;
    ctx.fillStyle = "#d9a94b";
    ctx.strokeStyle = "#4d310a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(mx, my, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#f2cb6d";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(mx, my + 3, 4.5, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Bocallave oscura
    ctx.fillStyle = "#180d06";
    ctx.beginPath();
    ctx.arc(mx, my - 1, 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tablero biselado de roble con veta cálida
  const topGrad = ctx.createLinearGradient(730, 256, 730, 294);
  topGrad.addColorStop(0, "#9b6438");
  topGrad.addColorStop(0.55, "#7d4b26");
  topGrad.addColorStop(1, "#542f14");
  ctx.fillStyle = topGrad;
  ctx.strokeStyle = "#1a0c05";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(736, 260);
  ctx.lineTo(950, 260);
  ctx.lineTo(958, 286);
  ctx.lineTo(728, 286);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Canto frontal iluminado
  ctx.fillStyle = "#4d2a12";
  ctx.fillRect(728, 286, 230, 9);
  ctx.strokeRect(728, 286, 230, 9);
  // Vetas sutiles de madera
  ctx.strokeStyle = "rgba(42, 20, 8, 0.34)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(742, 266); ctx.lineTo(944, 266);
  ctx.moveTo(738, 274); ctx.lineTo(950, 274);
  ctx.moveTo(734, 281); ctx.lineTo(952, 281);
  ctx.stroke();

  // Tapete de cuero verde esmeralda con esquinas doradas
  ctx.fillStyle = "#1f4f38";
  ctx.strokeStyle = "#c99c42";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(784, 263);
  ctx.lineTo(896, 263);
  ctx.lineTo(902, 282);
  ctx.lineTo(778, 282);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Mapa / pergamino desenrollado con rosa de los vientos y cruz roja
  ctx.fillStyle = "#f2e2b6";
  ctx.strokeStyle = "#7a5828";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(792, 266);
  ctx.lineTo(852, 265);
  ctx.lineTo(856, 279);
  ctx.lineTo(789, 280);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Pequeña ruta punteada y X roja
  ctx.strokeStyle = "#8a6232";
  ctx.setLineDash([2, 2]);
  ctx.beginPath();
  ctx.moveTo(798, 275);
  ctx.quadraticCurveTo(818, 268, 840, 274);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = "#b82020";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(838, 271); ctx.lineTo(844, 276);
  ctx.moveTo(844, 271); ctx.lineTo(838, 276);
  ctx.stroke();
  // Sello de lacre rojo y compás de latón
  ctx.fillStyle = "#b02121";
  ctx.beginPath();
  ctx.arc(853, 277, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Halo cálido de la vela sobre la esquina derecha del escritorio
  const deskGlow = ctx.createRadialGradient(920, 262, 4, 920, 268, 56);
  deskGlow.addColorStop(0, "rgba(255, 214, 118, 0.34)");
  deskGlow.addColorStop(1, "rgba(255, 190, 80, 0)");
  ctx.fillStyle = deskGlow;
  ctx.fillRect(860, 214, 110, 80);
  ctx.restore();

  // 4. Pluma de ave estilizada y detallada sobre el escritorio (si no la hemos cogido)
  if (!state.taken.pluma) {
    ctx.save();
    const qx = 838;
    const qy = 266;
    // Sombra suave sobre el tapete
    ctx.fillStyle = "rgba(15, 8, 4, 0.42)";
    ctx.beginPath();
    ctx.ellipse(qx + 4, qy + 3, 20, 4.5, -0.18, 0, Math.PI * 2);
    ctx.fill();

    // Plumón / barbas curvas de marfil con sombreado
    ctx.save();
    ctx.translate(qx, qy);
    ctx.rotate(0.58);
    const vaneGrad = ctx.createLinearGradient(-10, -48, 12, -8);
    vaneGrad.addColorStop(0, "#ffffff");
    vaneGrad.addColorStop(0.5, "#eef4fc");
    vaneGrad.addColorStop(1, "#c8d4e6");
    ctx.fillStyle = vaneGrad;
    ctx.strokeStyle = "#261a14";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.bezierCurveTo(-14, -18, -15, -40, 0, -54);
    ctx.bezierCurveTo(13, -40, 12, -18, 0, -6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Muescas sutiles de las barbas
    ctx.strokeStyle = "rgba(110, 125, 148, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-2, -16); ctx.lineTo(-9, -20);
    ctx.moveTo(1, -24); ctx.lineTo(8, -28);
    ctx.moveTo(-1, -32); ctx.lineTo(-9, -37);
    ctx.moveTo(1, -38); ctx.lineTo(7, -43);
    ctx.stroke();

    // Raquis dorado/marfil y plumín metálico con gota de tinta
    ctx.strokeStyle = "#b98d4b";
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(0, 6);
    ctx.quadraticCurveTo(-1, -22, 0, -52);
    ctx.stroke();
    ctx.fillStyle = "#242c3d";
    ctx.beginPath();
    ctx.moveTo(-2.5, 1);
    ctx.lineTo(2.5, 1);
    ctx.lineTo(0, 9);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#4d78d4";
    ctx.beginPath();
    ctx.arc(0, 8.5, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  // 5. Tintero facetado de cristal azul noche con collarín de latón y corcho (si no lo hemos cogido)
  if (!state.taken.tintero) {
    ctx.save();
    const ix = 874;
    const iy = 250;
    // Sombra suave en el escritorio
    ctx.fillStyle = "rgba(12, 6, 3, 0.5)";
    ctx.beginPath();
    ctx.ellipse(ix + 13, iy + 27, 17, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo octogonal de cristal cortado
    const inkGrad = ctx.createLinearGradient(ix, iy + 6, ix + 26, iy + 26);
    inkGrad.addColorStop(0, "#101a38");
    inkGrad.addColorStop(0.32, "#2d4c9c");
    inkGrad.addColorStop(0.68, "#162652");
    inkGrad.addColorStop(1, "#090f24");
    ctx.fillStyle = inkGrad;
    ctx.strokeStyle = "#080c1a";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(ix + 5, iy + 8);
    ctx.lineTo(ix + 21, iy + 8);
    ctx.lineTo(ix + 26, iy + 14);
    ctx.lineTo(ix + 26, iy + 23);
    ctx.lineTo(ix + 21, iy + 27);
    ctx.lineTo(ix + 5, iy + 27);
    ctx.lineTo(ix, iy + 23);
    ctx.lineTo(ix, iy + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Facetas y brillos especulares del cristal
    ctx.strokeStyle = "rgba(142, 194, 255, 0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ix + 7, iy + 10);
    ctx.lineTo(ix + 7, iy + 25);
    ctx.moveTo(ix + 19, iy + 10);
    ctx.lineTo(ix + 19, iy + 25);
    ctx.stroke();
    ctx.fillStyle = "rgba(182, 224, 255, 0.85)";
    ctx.beginPath();
    ctx.ellipse(ix + 6, iy + 15, 2.2, 5.2, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Collarín de latón bruñido
    const brassGrad = ctx.createLinearGradient(ix + 6, iy + 2, ix + 20, iy + 2);
    brassGrad.addColorStop(0, "#7a5317");
    brassGrad.addColorStop(0.5, "#f0c965");
    brassGrad.addColorStop(1, "#6b4712");
    ctx.fillStyle = brassGrad;
    ctx.strokeStyle = "#2b1b06";
    ctx.lineWidth = 1.5;
    ctx.fillRect(ix + 6, iy + 2, 14, 7);
    ctx.strokeRect(ix + 6, iy + 2, 14, 7);

    // Tapón de corcho cónico con relieve
    ctx.fillStyle = "#c99652";
    ctx.strokeStyle = "#3d260c";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ix + 8, iy + 2);
    ctx.lineTo(ix + 9.5, iy - 5);
    ctx.lineTo(ix + 16.5, iy - 5);
    ctx.lineTo(ix + 18, iy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e6ba78";
    ctx.fillRect(ix + 10, iy - 4, 3, 4);
    ctx.restore();
  }

  // 5b. Vaso de plástico de las Fiestas de Gràcia sobre la mesa del capitán (si no lo hemos cogido)
  if (!state.taken.vaso) {
    ctx.save();
    const vx = 758;
    const vy = 236;
    // Sombra en la mesa
    ctx.fillStyle = "rgba(20, 10, 6, 0.45)";
    ctx.fillRect(vx - 1, vy + 31, 24, 5);
    // Cuerpo cónico fucsia/magenta típico de vaso reutilizable de fiestas
    ctx.fillStyle = "#d82b7e";
    ctx.beginPath();
    ctx.moveTo(vx, vy + 3);
    ctx.lineTo(vx + 22, vy + 3);
    ctx.lineTo(vx + 19, vy + 32);
    ctx.lineTo(vx + 3, vy + 32);
    ctx.closePath();
    ctx.fill();
    // Franjas festivas amarilla y celeste (banderines Fiestas de Gràcia)
    ctx.fillStyle = "#ffd43b";
    ctx.fillRect(vx + 2, vy + 10, 18, 5);
    ctx.fillStyle = "#4ce0ff";
    ctx.fillRect(vx + 3, vy + 18, 16, 4);
    // Borde superior y brillo plástico
    ctx.fillStyle = "#fff199";
    ctx.fillRect(vx - 1, vy, 24, 4);
    ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
    ctx.fillRect(vx + 4, vy + 5, 3, 23);
    // Contorno pixelado
    ctx.strokeStyle = "#2b0c1d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(vx, vy + 3);
    ctx.lineTo(vx + 22, vy + 3);
    ctx.lineTo(vx + 19, vy + 32);
    ctx.lineTo(vx + 3, vy + 32);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  // 5c. Marionetas de la chica y del chico sentadas sobre la cama del capitán junto a los peluches
  if (!state.taken.marioneta_chica && images.marionetaChica && images.marionetaChica.complete && images.marionetaChica.naturalWidth > 0) {
    ctx.save();
    ctx.fillStyle = "rgba(35, 14, 8, 0.36)";
    ctx.beginPath();
    ctx.ellipse(1180, 374, 24, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const mh = 114;
    const mw = mh * (images.marionetaChica.naturalWidth / images.marionetaChica.naturalHeight);
    ctx.drawImage(images.marionetaChica, 1180 - mw * 0.5, 374 - mh, mw, mh);
    ctx.restore();
  }
  if (!state.taken.marioneta_chico && images.marionetaChico && images.marionetaChico.complete && images.marionetaChico.naturalWidth > 0) {
    ctx.save();
    ctx.fillStyle = "rgba(35, 14, 8, 0.36)";
    ctx.beginPath();
    ctx.ellipse(1258, 370, 27, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    const mh = 120;
    const mw = mh * (images.marionetaChico.naturalWidth / images.marionetaChico.naturalHeight);
    ctx.drawImage(images.marionetaChico, 1258 - mw * 0.5, 370 - mh, mw, mh);
    ctx.restore();
  }

  // 6. Resplandor vivo de los faroles, vela y haces de luz cálidos de las ventanas
  const flick = 0.23 + 0.08 * Math.sin(tick * 0.14);
  const drawWarmGlow = (gx, gy, r) => {
    const grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, r);
    grad.addColorStop(0, `rgba(255, 224, 120, ${flick.toFixed(2)})`);
    grad.addColorStop(1, "rgba(255, 160, 40, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(gx, gy, r, 0, Math.PI * 2);
    ctx.fill();
  };
  drawWarmGlow(432, 88, 76);
  drawWarmGlow(920, 218, 66);
  drawWarmGlow(1278, 138, 86);

  // Chispas y humillo cuando el capitán se quema con la vela
  for (let i = burnSparks.length - 1; i >= 0; i--) {
    const sp = burnSparks[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.08;
    sp.life--;
    const a = Math.max(0, sp.life / sp.maxLife);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = sp.col;
    ctx.fillRect(Math.round(sp.x), Math.round(sp.y), sp.sz, sp.sz);
    ctx.restore();
    if (sp.life <= 0) burnSparks.splice(i, 1);
  }

  // Motas doradas flotantes y rayos de luz suave desde los ventanales
  ctx.save();
  const sunGrad = ctx.createLinearGradient(520, 75, 620, 410);
  sunGrad.addColorStop(0, "rgba(255, 246, 198, 0.11)");
  sunGrad.addColorStop(1, "rgba(255, 224, 140, 0)");
  ctx.fillStyle = sunGrad;
  ctx.beginPath();
  ctx.moveTo(475, 84);
  ctx.lineTo(758, 84);
  ctx.lineTo(845, 420);
  ctx.lineTo(415, 420);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 14; i++) {
    const mx = 160 + ((i * 107 + Math.sin(tick * 0.012 + i) * 24) % 1260);
    const my = 95 + ((i * 47 + tick * 0.16) % 315);
    const ma = 0.18 + 0.22 * Math.sin(tick * 0.05 + i * 1.7);
    ctx.fillStyle = `rgba(255, 242, 186, ${ma.toFixed(2)})`;
    ctx.fillRect(Math.round(mx), Math.round(my), 2, 2);
  }
  ctx.restore();
}

function drawHintsOverlay() {
  if (!state.showHints) return;
  const other = getFollowerChar();
  const otherRect = getCharRect(other);
  const boxes = [
    { name: other.name, x: otherRect.x, y: otherRect.y, w: otherRect.w, h: otherRect.h }
  ];

  if (state.scene === "cabin") {
    CABIN_HOTSPOTS.forEach((hs) => {
      if (hs.id === "vaso_gracia" && state.taken.vaso) return;
      if (hs.id === "pluma" && state.taken.pluma) return;
      if (hs.id === "tintero" && state.taken.tintero) return;
      if (hs.id === "marioneta_chica" && state.taken.marioneta_chica) return;
      if (hs.id === "marioneta_chico" && state.taken.marioneta_chico) return;
      boxes.push(hs);
    });
  } else if (state.scene === "popa") {
    const hRect = getHammockRect();
    boxes.push({ name: HAMMOCK_NPC.name, x: hRect.x, y: hRect.y, w: hRect.w, h: hRect.h });
    POPA_HOTSPOTS.forEach((hs) => {
      if (hs.id === "espada_madera" && state.taken.espada_madera) return;
      boxes.push(hs);
    });
  } else if (state.scene === "bodega") {
    [BODEGA_NPCS.cerveza, BODEGA_NPCS.lechuga].forEach((n) => {
      boxes.push({ name: n.name, x: n.x, y: n.y, w: n.w, h: n.h });
    });
    BODEGA_HOTSPOTS.forEach((hs) => boxes.push(hs));
  } else if (state.scene === "calavera") {
    const gr = getGuardRect();
    boxes.push({ name: GUARD_NPC.name, x: gr.x, y: gr.y, w: gr.w, h: gr.h });
    CALAVERA_HOTSPOTS.forEach((hs) => boxes.push(hs));
  } else {
    const pRect = getPourataRect();
    const gRect = getGarrapataRect();
    boxes.push({ name: "Pourata", x: pRect.x, y: pRect.y, w: pRect.w, h: pRect.h });
    boxes.push({ name: "Pirata Garrapata", x: gRect.x, y: gRect.y, w: gRect.w, h: gRect.h });
    STATIC_HOTSPOTS.forEach((hs) => {
      if (hs.id === "catalejo" && state.taken.catalejo) return;
      if (hs.id === "cuerda" && state.taken.cuerda) return;
      boxes.push(hs);
    });
  }

  ctx.save();
  ctx.font = "bold 13px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  boxes.forEach((b) => {
    if (b.x + b.w < state.cameraX - 20 || b.x > state.cameraX + VIEW_W + 20) return;
    ctx.strokeStyle = "rgba(255, 224, 102, 0.9)";
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.fillStyle = "rgba(255, 224, 102, 0.13)";
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.strokeRect(b.x, b.y, b.w, b.h);
    ctx.setLineDash([]);

    const labelW = ctx.measureText(b.name).width + 14;
    const lx = Math.max(state.cameraX + labelW / 2 + 4, Math.min(state.cameraX + VIEW_W - labelW / 2 - 4, b.x + b.w / 2));
    const ly = Math.max(16, b.y + b.h / 2);
    ctx.fillStyle = "rgba(7, 16, 28, 0.9)";
    ctx.fillRect(lx - labelW / 2, ly - 11, labelW, 22);
    ctx.strokeStyle = "#f5c84c";
    ctx.lineWidth = 1;
    ctx.strokeRect(lx - labelW / 2, ly - 11, labelW, 22);
    ctx.fillStyle = "#ffe478";
    ctx.fillText(b.name, lx, ly + 1);
  });
  ctx.restore();
}

let tick = 0;
let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  tick++;

  updateCharactersAndCamera(dt);

  ctx.save();
  if (state.screenShake > 0) {
    const mag = (state.screenShake / 0.26) * 5.5;
    ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
  }

  ctx.clearRect(-12, -12, VIEW_W + 24, H + 24);
  ctx.imageSmoothingEnabled = false;

  // Traslación de cámara panorámica
  ctx.translate(-Math.round(state.cameraX), 0);

  if (state.scene === "cabin") {
    // === ESCENARIO: HABITACIÓN DEL CAPITÁN PANORÁMICA 1520x540 ===
    if (images.cabin && images.cabin.complete && images.cabin.naturalWidth > 0) {
      ctx.drawImage(images.cabin, 0, 0, WORLD_W, H);
    }
    drawCabinProps();
  } else if (state.scene === "popa") {
    // === ESCENARIO: POPA (HAMACA Y ESCALERAS A LA BODEGA) ===
    if (images.popa && images.popa.complete && images.popa.naturalWidth > 0) {
      ctx.drawImage(images.popa, 0, 0, VIEW_W, H);
    }
    drawPopaProps();
  } else if (state.scene === "bodega") {
    // === ESCENARIO: BODEGA (BARRILES DE GROG Y GRUMETILLOS) ===
    if (images.bodega && images.bodega.complete && images.bodega.naturalWidth > 0) {
      ctx.drawImage(images.bodega, 0, 0, VIEW_W, H);
    }
    drawBodegaProps();
  } else if (state.scene === "calavera") {
    // === ESCENARIO: PASILLO DE LA PUERTA DE LA CALAVERA ===
    const useOpenSkull = state.skullDoorOpen && images.calaveraOpen && images.calaveraOpen.complete && images.calaveraOpen.naturalWidth > 0;
    const calBg = useOpenSkull ? images.calaveraOpen : images.calavera;
    if (calBg && calBg.complete && calBg.naturalWidth > 0) {
      ctx.drawImage(calBg, 0, 0, VIEW_W, H);
    }
    drawCalaveraProps();
  } else {
    // === ESCENARIO: CUBIERTA PANORÁMICA 1520x540 ===
    if (images.deck.complete && images.deck.naturalWidth > 0) {
      ctx.drawImage(images.deck, 0, 0, WORLD_W, H);
    }

    // Parches de objetos ya cogidos + tablón salido + barril abierto + cofre abierto + faroles + radiocassette
    drawRemovedItemsPatches();
    drawLoosePlankNearMast();
    drawOpenBarrelAndCrest();
    drawOpenChestAndCoin();
    drawLanternGlow();
    drawDeckRadioCassette();

    // Destellos mar Caribe
    waterGlints.forEach((g) => {
      const alpha = 0.22 + 0.52 * Math.max(0, Math.sin(tick * 0.055 + g.p));
      if (alpha > 0.45) {
        ctx.fillStyle = `rgba(215, 248, 255, ${alpha.toFixed(2)})`;
        ctx.fillRect(g.x, g.y, 8, 3);
      }
    });

    // Gaviotas
    seagulls.forEach((b) => {
      b.x += b.vx;
      if (b.vx > 0 && b.x > WORLD_W + 30) b.x = -30;
      if (b.vx < 0 && b.x < -30) b.x = WORLD_W + 30;
      const flap = Math.sin(tick * 0.1 + b.phase) > 0 ? -3 : 2;
      const s = Math.round(b.scale * 2);
      const bx = Math.round(b.x);
      const by = Math.round(b.y + Math.sin(tick * 0.04 + b.phase) * 3);
      ctx.fillStyle = "#f2fbff";
      ctx.fillRect(bx - s * 2, by + flap, s * 2, s);
      ctx.fillRect(bx, by, s, s);
      ctx.fillRect(bx + s, by + flap, s * 2, s);
    });
  }

  // 5. Ondas de clic y aros de selección
  for (let i = clickRipples.length - 1; i >= 0; i--) {
    const r = clickRipples[i];
    r.life--;
    const prog = 1 - r.life / r.maxLife;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 226, 106, ${(1 - prog).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(r.x, r.y, 8 + prog * 24, 3 + prog * 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    if (r.life <= 0) clickRipples.splice(i, 1);
  }

  for (let i = selectRings.length - 1; i >= 0; i--) {
    const r = selectRings[i];
    r.life--;
    const prog = 1 - r.life / r.maxLife;
    ctx.save();
    ctx.strokeStyle = `rgba(125, 226, 255, ${(1 - prog).toFixed(2)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(r.x, r.y - 2, 24 + prog * 34, 8 + prog * 12, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    if (r.life <= 0) selectRings.splice(i, 1);
  }

  // 6. Charquitos de lágrimas (persistentes cuando llora o recibe patada)
  for (let i = puddles.length - 1; i >= 0; i--) {
    const pd = puddles[i];
    if (!pd.persist) {
      pd.level -= 0.00045;
      if (pd.level <= 0.02) { puddles.splice(i, 1); continue; }
    }
    const rx = 24 + pd.level * 40;
    const ry = 5 + pd.level * 8.5;
    const shimmer = Math.sin(tick * 0.08 + pd.x * 0.05) * 2.5;
    ctx.save();
    ctx.fillStyle = `rgba(38, 174, 240, ${(0.36 + pd.level * 0.34).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(pd.x, pd.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(176, 242, 255, ${(0.32 + pd.level * 0.3).toFixed(2)})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(pd.x, pd.y, rx * 0.88, ry * 0.78, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = `rgba(225, 250, 255, ${(0.52 * pd.level).toFixed(2)})`;
    ctx.fillRect(Math.round(pd.x - 14 + shimmer), Math.round(pd.y - 2.5), 18, 2);
    ctx.restore();
  }

  // 7. Entidades ordenadas por profundidad (Y-sorting)
  const drawEntities = [
    { y: state.chars.female.y, draw: () => drawPirateSprite(state.chars.female) },
    { y: state.chars.male.y,   draw: () => drawPirateSprite(state.chars.male) }
  ];
  if (state.activeCrewId === "garrapata" && state.garrapataJoined && state.garrapataChar) {
    drawEntities.push({
      y: state.garrapataChar.y,
      draw: () => drawActiveGarrapataCrewSprite(state.garrapataChar)
    });
  } else if (state.activeCrewId === "paco" && state.pacoJoined && state.pacoChar) {
    drawEntities.push({
      y: state.pacoChar.y,
      draw: () => drawActivePacoCrewSprite(state.pacoChar)
    });
  } else if (state.activeCrewId === "pourata" && state.pourataJoined && state.pourataChar) {
    drawEntities.push({
      y: state.pourataChar.y,
      draw: () => drawActivePourataCrewSprite(state.pourataChar)
    });
  } else if (state.activeCrewId === "pirarti" && state.pirartiJoined && state.pirartiChar) {
    drawEntities.push({
      y: state.pirartiChar.y,
      draw: () => drawActivePirartiCrewSprite(state.pirartiChar)
    });
  } else if (state.activeCrewId === "cesar" && state.cesarJoined && state.cesarChar) {
    drawEntities.push({
      y: state.cesarChar.y,
      draw: () => drawActiveCesarCrewSprite(state.cesarChar)
    });
  } else if (state.activeCrewId === "swordmaster" && state.swordMasterJoined && state.swordMasterChar) {
    drawEntities.push({
      y: state.swordMasterChar.y,
      draw: () => drawActiveSwordMasterCrewSprite(state.swordMasterChar)
    });
  } else if (state.activeCrewId === "piratux" && state.piratuxJoined && state.piratuxChar) {
    drawEntities.push({
      y: state.piratuxChar.y,
      draw: () => drawActivePiratuxCrewSprite(state.piratuxChar)
    });
  }
  if (state.scene === "popa") {
    drawEntities.push({ y: 290, draw: drawHammockPirate });
  } else if (state.scene === "calavera") {
    drawEntities.push({ y: state.guardY, draw: drawGuardSprite });
  } else if (state.scene === "deck") {
    drawEntities.push({ y: POURATA_NPC.y, draw: drawPourataSprite });
    drawEntities.push({
      y: state.garrapataBribed ? GARRAPATA_NPC.idleY : GARRAPATA_NPC.scrubY,
      draw: drawGarrapataSprite
    });
  }
  drawEntities.sort((a, b) => a.y - b.y);
  drawEntities.forEach((e) => e.draw());

  // 7b. Notas musicales flotantes del Capitán tocando el pollo-guitarra
  for (let i = idleNotes.length - 1; i >= 0; i--) {
    const n = idleNotes[i];
    n.x += n.vx + Math.sin(n.life * 0.16) * 0.25;
    n.y += n.vy;
    n.life--;
    const alpha = Math.max(0, n.life / n.maxLife);
    ctx.save();
    ctx.font = "bold 17px 'Courier New', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = `rgba(10, 14, 24, ${(alpha * 0.9).toFixed(2)})`;
    ctx.fillText(n.glyph, Math.round(n.x) + 1.5, Math.round(n.y) + 1.5);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = n.color;
    ctx.fillText(n.glyph, Math.round(n.x), Math.round(n.y));
    ctx.restore();
    if (n.life <= 0) idleNotes.splice(i, 1);
  }

  // 8. Lágrimas y salpicaduras
  for (let i = tears.length - 1; i >= 0; i--) {
    const t = tears[i];
    t.x += t.vx;
    t.y += t.vy;
    t.vy += 0.24;
    ctx.fillStyle = "#5ee7ff";
    ctx.fillRect(Math.round(t.x), Math.round(t.y), t.size, t.size + 3);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(Math.round(t.x + 1), Math.round(t.y + 1), 2, 2);
    if (t.y >= t.floorY) {
      for (let k = 0; k < 3; k++) {
        splashes.push({ x: t.x, y: t.floorY, vx: (Math.random() - 0.5) * 2.5, vy: -1.3 - Math.random() * 1.3, life: 15 });
      }
      tears.splice(i, 1);
    }
  }

  for (let i = splashes.length - 1; i >= 0; i--) {
    const sp = splashes[i];
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vy += 0.18;
    sp.life--;
    ctx.fillStyle = `rgba(130, 238, 255, ${(sp.life / 15).toFixed(2)})`;
    ctx.fillRect(Math.round(sp.x), Math.round(sp.y), 3, 3);
    if (sp.life <= 0) splashes.splice(i, 1);
  }

  // 9. Destellos y textos cómic
  for (let i = sparkles.length - 1; i >= 0; i--) {
    const p = sparkles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.life--;
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x), Math.round(p.y), 5, 5);
    ctx.globalAlpha = 1;
    if (p.life <= 0) sparkles.splice(i, 1);
  }

  for (let i = kickBursts.length - 1; i >= 0; i--) {
    const kb = kickBursts[i];
    kb.life--;
    kb.y -= 0.7;
    ctx.save();
    ctx.globalAlpha = Math.min(1, kb.life / 12);
    ctx.font = "bold 23px 'Courier New', monospace";
    ctx.textAlign = "center";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#000000";
    ctx.strokeText(kb.word, kb.x, kb.y);
    ctx.fillStyle = "#ffe066";
    ctx.fillText(kb.word, kb.x, kb.y);
    ctx.restore();
    if (kb.life <= 0) kickBursts.splice(i, 1);
  }

  // 10. Pistas
  drawHintsOverlay();

  ctx.restore();

  // 10b. Mejora visual atmosférica sutil (iluminación ambiental + viñeta cinematográfica LucasArts)
  ctx.save();
  if (state.scene === "deck" || state.scene === "popa") {
    // Brillo solar cálido en el horizonte superior
    const skyGlow = ctx.createLinearGradient(0, 0, 0, H * 0.45);
    skyGlow.addColorStop(0, "rgba(255, 232, 168, 0.08)");
    skyGlow.addColorStop(1, "rgba(255, 210, 140, 0)");
    ctx.fillStyle = skyGlow;
    ctx.fillRect(0, 0, VIEW_W, H * 0.45);
  } else if (state.scene === "cabin" || state.scene === "bodega" || state.scene === "calavera") {
    // Calidez ambiental acogedora de faroles interiores
    const warmAmb = ctx.createRadialGradient(VIEW_W * 0.5, H * 0.42, 60, VIEW_W * 0.5, H * 0.5, VIEW_W * 0.65);
    warmAmb.addColorStop(0, "rgba(255, 216, 130, 0.06)");
    warmAmb.addColorStop(1, "rgba(8, 4, 2, 0.24)");
    ctx.fillStyle = warmAmb;
    ctx.fillRect(0, 0, VIEW_W, H);
  }
  const vig = ctx.createRadialGradient(VIEW_W * 0.5, H * 0.5, VIEW_W * 0.34, VIEW_W * 0.5, H * 0.5, VIEW_W * 0.66);
  vig.addColorStop(0, "rgba(0, 0, 0, 0)");
  vig.addColorStop(1, "rgba(4, 10, 18, 0.28)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, VIEW_W, H);
  ctx.restore();

  // 11. Overlays animados en vivo (Pourata hablando + Catalejo natural)
  const dlgActive = Boolean(
    pourataOverlay.classList.contains("visible") ||
    (typeof pourataTalking !== "undefined" && pourataTalking) ||
    state.dialogueOpen
  );
  if (typeof scummBar !== "undefined" && scummBar) {
    scummBar.classList.toggle("dialogue-active", dlgActive);
  }
  if (pourataOverlay.classList.contains("visible")) {
    renderPourataCloseup(dt, now);
  }
  if (spyglassActive) {
    renderSpyglassView(dt, now);
  }

  requestAnimationFrame(gameLoop);
}


function setHammockExtraSwing(val) {
  hammockExtraSwing = val;
}

function setHammockTickleTimer(val) {
  hammockTickleTimer = val;
}

function setCupMeltAnimTimer(val) {
  cupMeltAnimTimer = val;
}
