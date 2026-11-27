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

    // Comic "GOBBLE!" callout badge
    if (!dc.baited) {
      ctx.rotate(-sway);
      ctx.fillStyle = PALETTE.cream;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 2.4;
      ctx.fillRect(-38, -78, 76, 22);
      ctx.strokeRect(-38, -78, 76, 22);
      ctx.fillStyle = PALETTE.cranberry;
      ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('GOBBLE!', 0, -63);
    }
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

export function drawChaser(ctx, state) {
  const ch = state.chaser;
  const fx = state.turkey.x - ch.gap - 44;
  if (fx < -160) return;

  const isKitchen = state.zoneId === 4;
  const isSearching = ch.mode === 'searching';
  const isSpotted = ch.mode === 'spotted';
  const isBaited = ch.mode === 'baited';
  const isCornering = ch.mode === 'cornering';
  const isLunging = ch.mode === 'lunging';
  const bob = isSearching || isBaited ? 0 : Math.abs(Math.sin(ch.stridePhase)) * 7;
  const lean = isLunging || isCornering ? 0.24 : isSearching ? -0.04 : isBaited ? -0.1 : 0.14;

  ctx.save();
  ctx.translate(fx, GROUND_Y);
  ctx.scale(1.22, 1.22);

  // Dark woodcut ground shadow
  ctx.fillStyle = 'rgba(26, 15, 10, 0.44)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -bob);
  ctx.rotate(lean);

  // Buckled farm boots
  const stepA = isSearching || isBaited ? -5 : Math.sin(ch.stridePhase) * 16;
  const stepB = isSearching || isBaited ? 9 : Math.sin(ch.stridePhase + Math.PI) * 16;
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(stepA - 8, -16, 18, 16);
  ctx.fillRect(stepB - 8, -16, 18, 16);
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(stepA + 2, -13, 5, 4);
  ctx.fillRect(stepB + 2, -13, 5, 4);

  // Cuffed indigo work trousers
  ctx.fillStyle = '#334054';
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-18, -68);
  ctx.lineTo(18, -68);
  ctx.lineTo(20, -15);
  ctx.lineTo(-18, -15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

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

  // Crooked wide-brimmed hat with rim highlight & crimson ribbon
  ctx.beginPath();
  ctx.ellipse(1, -133, 32, 7.5, -0.08, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ochre;
  ctx.fill();
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-13, -134);
  ctx.lineTo(-10, -152);
  ctx.lineTo(14, -150);
  ctx.lineTo(16, -134);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.cranberry;
  ctx.fillRect(-11, -139, 26, 4.5);

  // Raised arm holding wide lantern searchlight cone or forged roasting fork
  const armAngle = isSearching ? -0.78 + Math.sin(state.time * 5) * 0.14 : Math.sin(ch.stridePhase) * 0.4 - 0.3;
  ctx.save();
  ctx.translate(14, -92);
  ctx.rotate(armAngle);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(28, -14);
  ctx.stroke();

  if (isKitchen) {
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 6.2;
    ctx.beginPath();
    ctx.moveTo(24, -12);
    ctx.lineTo(54, -24);
    ctx.moveTo(54, -24);
    ctx.lineTo(70, -33);
    ctx.moveTo(54, -24);
    ctx.lineTo(70, -19);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 4.2;
    ctx.stroke();
    ctx.strokeStyle = PALETTE.steelGleam;
    ctx.lineWidth = 2.4;
    ctx.stroke();
  } else {
    const beamAlpha = isSearching || isCornering ? 0.46 : 0.34;
    const beam = ctx.createLinearGradient(34, 4, 240, 26);
    beam.addColorStop(0, `rgba(255, 224, 128, ${beamAlpha})`);
    beam.addColorStop(0.65, `rgba(255, 206, 86, ${(beamAlpha * 0.45).toFixed(2)})`);
    beam.addColorStop(1, 'rgba(255, 195, 70, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(34, -2);
    ctx.lineTo(240, -48);
    ctx.lineTo(240, 74);
    ctx.lineTo(34, 14);
    ctx.closePath();
    ctx.fill();

    const lGlow = ctx.createRadialGradient(34, 4, 2, 34, 4, 62);
    lGlow.addColorStop(0, 'rgba(255, 236, 148, 0.88)');
    lGlow.addColorStop(1, 'rgba(255, 168, 48, 0)');
    ctx.fillStyle = lGlow;
    ctx.fillRect(34 - 62, 4 - 62, 124, 124);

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
