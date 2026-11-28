// Scaled gothic-folk woodblock Farmer chaser, lantern searchlight cone, Gobble Decoy, and thrown net projectiles.
import { GROUND_Y, PALETTE } from './config.js';
import { getHatchPattern } from './printcraft.js';

export function drawDecoysAndProjectiles(ctx, state) {
  // Straw turkey decoys dropped via E
  for (let i = 0; i < state.decoys.length; i += 1) {
    const dc = state.decoys[i];
    const sx = dc.x - state.distancePx;
    if (sx < -90 || sx > 1360) continue;

    ctx.save();
    ctx.translate(sx, GROUND_Y);
    const sway = Math.sin(state.time * 12 + dc.id) * 0.08;
    ctx.rotate(sway);

    // Subtle rim halo so straw decoy pops clearly in thumbnails
    ctx.fillStyle = PALETTE.goldAmber;
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, -24, 22, 18, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.8;
    ctx.fill();
    ctx.stroke();

    // Straw tail sticks + crimson decoy collar + stuffed head
    ctx.fillStyle = PALETTE.burntOrange;
    ctx.beginPath();
    ctx.moveTo(-16, -24);
    ctx.lineTo(-34, -40);
    ctx.lineTo(-28, -24);
    ctx.lineTo(-36, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.goldAmber;
    ctx.beginPath();
    ctx.arc(14, -40, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.scarfCrimson;
    ctx.fillRect(4, -33, 18, 6);
    ctx.strokeRect(4, -33, 18, 6);

    // Button X eyes for comedic stuffed decoy look
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(14, -43);
    ctx.lineTo(19, -38);
    ctx.moveTo(19, -43);
    ctx.lineTo(14, -38);
    ctx.stroke();
    ctx.restore();
  }

  // Farmer cornering thrown rope nets
  for (let i = 0; i < state.projectiles.length; i += 1) {
    const pr = state.projectiles[i];
    const sx = pr.x - state.distancePx;
    if (sx < -60 || sx > 1340) continue;
    ctx.save();
    ctx.translate(sx, pr.y);
    ctx.rotate(pr.rot);

    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 5.5;
    ctx.strokeRect(-18, -18, 36, 36);

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.fillStyle = 'rgba(229, 222, 201, 0.32)';
    ctx.fillRect(-18, -18, 36, 36);
    ctx.strokeRect(-18, -18, 36, 36);

    ctx.beginPath();
    ctx.moveTo(-18, -6);
    ctx.lineTo(18, -6);
    ctx.moveTo(-18, 6);
    ctx.lineTo(18, 6);
    ctx.moveTo(-6, -18);
    ctx.lineTo(-6, 18);
    ctx.moveTo(6, -18);
    ctx.lineTo(6, 18);
    ctx.stroke();

    // Iron corner weights
    ctx.fillStyle = PALETTE.steelDark;
    for (const wx of [-18, 18]) {
      for (const wy of [-18, 18]) {
        ctx.beginPath();
        ctx.arc(wx, wy, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }
}

function drawFarmerLeg(ctx, thighA, kneeBend, trouserCol) {
  const hipX = -1;
  const hipY = -62;
  const thighLen = 25;
  const shinLen = 24;
  const kx = hipX + Math.sin(thighA) * thighLen;
  const ky = hipY + Math.cos(thighA) * thighLen;
  const shinA = thighA - kneeBend;
  const ax = kx + Math.sin(shinA) * shinLen;
  const ay = ky + Math.cos(shinA) * shinLen;

  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(hipX, hipY);
  ctx.lineTo(kx, ky);
  ctx.lineTo(ax, ay);
  ctx.stroke();

  ctx.strokeStyle = trouserCol;
  ctx.lineWidth = 11.5;
  ctx.stroke();

  // Turn-up cuff & buckled work boot
  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(-shinA * 0.45);
  ctx.fillStyle = PALETTE.espresso;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-8, -3, 21, 13, 3);
  ctx.fill();
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(3, 1, 6, 4.5);
  ctx.restore();
}

export function drawChaser(ctx, state) {
  const ch = state.chaser;
  const isTitle = state.screen === 'title';
  const fx = isTitle ? 255 : state.turkey.x - ch.gap - 44;
  if (fx < -160) return;

  const isKitchen = state.zoneId === 4;
  const isSearching = ch.mode === 'searching';
  const isSpotted = ch.mode === 'spotted';
  const isBaited = ch.mode === 'baited';
  const isCornering = ch.mode === 'cornering';
  const isLunging = ch.mode === 'lunging';
  const isRunning = !isSearching && !isBaited;
  const bob = isRunning ? Math.abs(Math.sin(ch.stridePhase)) * (isTitle ? 6.5 : 8.5) : 0;
  const lean = isLunging || isCornering ? 0.28 : isSearching ? -0.02 : isBaited ? -0.1 : isTitle ? 0.24 : 0.22;

  ctx.save();
  ctx.translate(fx, GROUND_Y);
  const chScale = isTitle ? 1.2 : 1.24;
  ctx.scale(chScale, chScale);

  // Dark woodcut ground shadow
  ctx.fillStyle = 'rgba(26, 15, 10, 0.44)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Crisp woodcut speed streaks behind chaser during active chase
  if (isRunning && state.screen !== 'title') {
    const streaks = [
      [-36, -108, -64],
      [-32, -84, -70],
      [-34, -58, -62],
      [-38, -30, -66],
    ];
    ctx.lineCap = 'round';
    for (let i = 0; i < streaks.length; i += 1) {
      const [sx1, sy, sx2] = streaks[i];
      const pulse = Math.sin(state.time * 16 + i * 1.4) * 6;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(sx1, sy);
      ctx.lineTo(sx2 - pulse, sy);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.wheat;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
  }

  ctx.translate(0, -bob);
  ctx.rotate(lean);

  // Swinging back arm opposite lead arm
  const backArmA = isRunning ? -Math.sin(ch.stridePhase) * 0.52 - 0.32 : 0.22;
  ctx.save();
  ctx.translate(-8, -92);
  ctx.rotate(backArmA);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(-14, 18);
  ctx.lineTo(-4, 30);
  ctx.stroke();
  ctx.strokeStyle = '#8F261A';
  ctx.lineWidth = 5.5;
  ctx.stroke();
  ctx.fillStyle = '#D9A172';
  ctx.beginPath();
  ctx.arc(-4, 31, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Articulated mid-stride running legs
  if (isRunning) {
    const thighA = Math.sin(ch.stridePhase) * 0.72 + 0.12;
    const bendA = 0.28 + Math.max(0, -Math.cos(ch.stridePhase)) * 0.82;
    const thighB = Math.sin(ch.stridePhase + Math.PI) * 0.72 + 0.12;
    const bendB = 0.28 + Math.max(0, -Math.cos(ch.stridePhase + Math.PI)) * 0.82;
    drawFarmerLeg(ctx, thighB, bendB, '#263142');
    drawFarmerLeg(ctx, thighA, bendA, '#374861');
  } else {
    drawFarmerLeg(ctx, -0.18, 0.08, '#263142');
    drawFarmerLeg(ctx, 0.22, 0.14, '#374861');
  }

  // Flaring barn-red wool coat with subtle cream rim-light
  ctx.beginPath();
  ctx.moveTo(-22, -106);
  ctx.lineTo(22, -104);
  ctx.lineTo(24, -56);
  ctx.lineTo(-28, -48);
  ctx.lineTo(-22, -88);
  ctx.closePath();
  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.barnRed;
  ctx.fill();
  const coatHatch = getHatchPattern(ctx, 'dark');
  if (coatHatch) {
    ctx.fillStyle = coatHatch;
    ctx.fill();
  }
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Leather belt & brass buckle
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(-22, -70, 45, 7);
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(8, -71, 8, 9);

  // Crisp tied cream apron in The Kitchen
  if (isKitchen) {
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.moveTo(-14, -98);
    ctx.lineTo(18, -98);
    ctx.lineTo(22, -32);
    ctx.lineTo(-16, -32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(51, 28, 19, 0.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -68);
    ctx.lineTo(-2, -34);
    ctx.moveTo(10, -68);
    ctx.lineTo(12, -34);
    ctx.stroke();
  }

  // Head, hooked nose profile, dark brow veil & glowing eye
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.fillStyle = '#E5B486';
  ctx.beginPath();
  ctx.arc(4, -121, 16.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(16, -124);
  ctx.lineTo(24, -118);
  ctx.lineTo(15, -114);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.arc(4, -123, 16, Math.PI * 1.02, Math.PI * 1.92);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = PALETTE.deepRust;
  ctx.beginPath();
  ctx.moveTo(-10, -115);
  ctx.lineTo(-5, -97);
  ctx.lineTo(3, -102);
  ctx.lineTo(10, -95);
  ctx.lineTo(19, -107);
  ctx.lineTo(17, -117);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.wheat;
  ctx.beginPath();
  ctx.ellipse(11, -120, 4.4, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.arc(12.2, -120, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Hat bouncing with stride: pleated Chef Toque in Kitchen, farm hat outdoors
  const hatBounce = isRunning ? Math.sin(ch.stridePhase * 2) * 3.5 : 0;
  const hatTilt = isRunning ? Math.cos(ch.stridePhase) * 0.06 - 0.08 : -0.08;
  ctx.save();
  ctx.translate(1, -133 + hatBounce);
  ctx.rotate(hatTilt);
  if (isKitchen) {
    ctx.beginPath();
    ctx.moveTo(-16, -2);
    ctx.lineTo(-19, -20);
    ctx.bezierCurveTo(-24, -36, -6, -42, 2, -37);
    ctx.bezierCurveTo(14, -44, 26, -34, 21, -20);
    ctx.lineTo(17, -2);
    ctx.closePath();
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 4.6;
    ctx.stroke();
    ctx.fillStyle = PALETTE.cream;
    ctx.fill();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.fillStyle = PALETTE.cranberry;
    ctx.fillRect(-16, -6, 33, 5);
    ctx.strokeRect(-16, -6, 33, 5);
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 0, 32, 7.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = PALETTE.ochre;
    ctx.fill();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-14, -1);
    ctx.lineTo(-11, -19);
    ctx.lineTo(13, -17);
    ctx.lineTo(15, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.cranberry;
    ctx.fillRect(-12, -6, 26, 4.5);
  }
  ctx.restore();

  // Raised arm holding soft glowing lantern or elevated Chef carving implement
  const armAngle = isKitchen
    ? Math.sin(ch.stridePhase) * 0.24 - 0.68
    : isTitle
      ? -0.78 + Math.sin(state.time * 4.5) * 0.16
      : isSearching
        ? -0.78 + Math.sin(state.time * 5) * 0.14
        : Math.sin(ch.stridePhase) * 0.44 - 0.34;
  ctx.save();
  ctx.translate(14, -92);
  ctx.rotate(armAngle);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(28, -14);
  ctx.stroke();
  ctx.strokeStyle = isKitchen ? PALETTE.cream : PALETTE.barnRed;
  ctx.lineWidth = 5.5;
  ctx.stroke();

  if (isKitchen) {
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 7.6;
    ctx.beginPath();
    ctx.moveTo(22, -11);
    ctx.lineTo(66, -32);
    ctx.moveTo(66, -32);
    ctx.lineTo(86, -42);
    ctx.moveTo(66, -32);
    ctx.lineTo(86, -24);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 5.4;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.steelGleam;
    ctx.lineWidth = 3;
    ctx.stroke();
  } else {
    // Sweeping lantern searchlight beam & soft multi-stop radial falloff
    const beam = ctx.createLinearGradient(34, 4, 240, 26);
    beam.addColorStop(0, isSearching || isCornering || isTitle ? 'rgba(255, 232, 136, 0.34)' : 'rgba(255, 224, 128, 0.26)');
    beam.addColorStop(0.65, 'rgba(255, 200, 82, 0.10)');
    beam.addColorStop(1, 'rgba(255, 190, 68, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(36, -2);
    ctx.lineTo(246, -42);
    ctx.arc(246, 22, 64, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.lineTo(36, 12);
    ctx.closePath();
    ctx.fill();

    const lGlow = ctx.createRadialGradient(34, 4, 2, 34, 4, 72);
    lGlow.addColorStop(0, 'rgba(255, 236, 148, 0.88)');
    lGlow.addColorStop(0.5, 'rgba(255, 198, 82, 0.30)');
    lGlow.addColorStop(1, 'rgba(255, 168, 48, 0)');
    ctx.fillStyle = lGlow;
    ctx.fillRect(34 - 72, 4 - 72, 144, 144);

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(34, -10, 6, Math.PI, 0);
    ctx.stroke();

    ctx.fillStyle = PALETTE.bark;
    ctx.fillRect(25, -8, 18, 5);
    ctx.strokeRect(25, -8, 18, 5);
    ctx.fillStyle = PALETTE.wheat;
    ctx.fillRect(27, -3, 14, 16);
    ctx.strokeRect(27, -3, 14, 16);
    ctx.fillStyle = PALETTE.hearthEmber;
    ctx.beginPath();
    ctx.ellipse(34, 6, 3.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.bark;
    ctx.fillRect(25, 13, 18, 5);
    ctx.strokeRect(25, 13, 18, 5);
  }
  ctx.restore();

  // Sharp high-contrast woodcut alert/search/bait tag
  if (isSearching || isSpotted || isCornering || isBaited) {
    ctx.rotate(-lean);
    const bx = 26;
    const by = -182;
    const isUrgent = isSpotted || isCornering;
    ctx.fillStyle = isUrgent ? PALETTE.cranberry : PALETTE.cream;
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx - 21, by - 18);
    ctx.lineTo(bx + 21, by - 18);
    ctx.lineTo(bx + 25, by);
    ctx.lineTo(bx + 21, by + 18);
    ctx.lineTo(bx - 4, by + 18);
    ctx.lineTo(bx - 12, by + 27);
    ctx.lineTo(bx - 16, by + 18);
    ctx.lineTo(bx - 21, by + 18);
    ctx.lineTo(bx - 25, by);
    ctx.closePath();
    ctx.stroke();
    ctx.fill();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = isUrgent ? PALETTE.cream : PALETTE.espresso;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label = isSpotted ? '!' : isCornering ? '!!' : isBaited ? '?!' : '?';
    ctx.fillText(label, bx, by + 1);
  }

  ctx.restore();
}
