// Gothic-folk woodblock Farmer chaser with billowing coat, shadowed brim, volumetric lantern cone, and kitchen apron.
import { GROUND_Y, PALETTE } from './config.js';
import { getHatchPattern } from './printcraft.js';

export function drawChaser(ctx, state) {
  const ch = state.chaser;
  const fx = state.turkey.x - ch.gap - 44;
  if (fx < -140) return;

  const isKitchen = state.zoneId === 2;
  const isSearching = ch.mode === 'searching';
  const isSpotted = ch.mode === 'spotted';
  const isLunging = ch.mode === 'lunging';
  const bob = isSearching ? 0 : Math.abs(Math.sin(ch.stridePhase)) * 7;
  const lean = isLunging ? 0.25 : isSearching ? -0.04 : 0.14;

  ctx.save();
  ctx.translate(fx, GROUND_Y);

  // Dark woodcut ground shadow
  ctx.fillStyle = 'rgba(26, 15, 10, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 32, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -bob);
  ctx.rotate(lean);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;

  // Dynamic striding buckled farm boots
  const stepA = isSearching ? -5 : Math.sin(ch.stridePhase) * 16;
  const stepB = isSearching ? 9 : Math.sin(ch.stridePhase + Math.PI) * 16;
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(stepA - 8, -16, 18, 16);
  ctx.fillRect(stepB - 8, -16, 18, 16);
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(stepA + 2, -13, 5, 4);
  ctx.fillRect(stepB + 2, -13, 5, 4);

  // Cuffed indigo-slate work trousers with knee shadow
  ctx.fillStyle = '#334054';
  ctx.beginPath();
  ctx.moveTo(-18, -68);
  ctx.lineTo(18, -68);
  ctx.lineTo(20, -15);
  ctx.lineTo(-18, -15);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Heavy flaring woodsman wool coat / barn-red flannel with coat-tails
  ctx.fillStyle = PALETTE.barnRed;
  ctx.beginPath();
  ctx.moveTo(-22, -106);
  ctx.lineTo(22, -104);
  ctx.lineTo(24, -56);
  ctx.lineTo(-28, -48);
  ctx.lineTo(-22, -88);
  ctx.closePath();
  ctx.fill();
  const coatHatch = getHatchPattern(ctx, 'dark');
  if (coatHatch) {
    ctx.fillStyle = coatHatch;
    ctx.fill();
  }
  ctx.stroke();

  // Leather waist belt & brass buckle
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(-22, -70, 45, 7);
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(8, -71, 8, 9);

  // Heavy tied cream linen kitchen apron inside The Kitchen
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

  // Head with protruding nose profile, deep hat shadow veil & jagged woodcut beard
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.fillStyle = '#E5B486';
  ctx.beginPath();
  ctx.arc(4, -121, 16.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Sharp hooked nose jutting right
  ctx.beginPath();
  ctx.moveTo(16, -124);
  ctx.lineTo(24, -118);
  ctx.lineTo(15, -114);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Deep hat shadow veil across upper brow (Over-the-Garden-Wall woodsman look)
  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.arc(4, -123, 16, Math.PI * 1.02, Math.PI * 1.92);
  ctx.closePath();
  ctx.fill();

  // Jagged bushy autumn beard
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

  // Crisp glowing sclera & dark ink pupil catching lantern light
  ctx.fillStyle = PALETTE.wheat;
  ctx.beginPath();
  ctx.ellipse(11, -120, 4.2, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.arc(12.2, -120, 1.7, 0, Math.PI * 2);
  ctx.fill();

  // Crooked wide-brimmed harvest felt/straw hat with crimson ribbon
  ctx.fillStyle = PALETTE.ochre;
  ctx.beginPath();
  ctx.ellipse(1, -133, 32, 7.5, -0.08, 0, Math.PI * 2);
  ctx.fill();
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

  // Raised arm holding storm lantern (volumetric light cone) or forged roasting fork
  const armAngle = isSearching ? -0.82 : Math.sin(ch.stridePhase) * 0.44 - 0.3;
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
    // Forged iron two-pronged roasting fork
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(24, -12);
    ctx.lineTo(54, -24);
    ctx.stroke();
    ctx.strokeStyle = PALETTE.steelLight;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(24, -12);
    ctx.lineTo(54, -24);
    ctx.moveTo(54, -24);
    ctx.lineTo(68, -32);
    ctx.moveTo(54, -24);
    ctx.lineTo(68, -20);
    ctx.stroke();
  } else {
    // Volumetric lantern beam cone + warm radial halo
    const beam = ctx.createLinearGradient(34, 4, 185, 22);
    beam.addColorStop(0, 'rgba(255, 228, 130, 0.34)');
    beam.addColorStop(1, 'rgba(255, 200, 80, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(34, 0);
    ctx.lineTo(185, -34);
    ctx.lineTo(185, 58);
    ctx.lineTo(34, 12);
    ctx.closePath();
    ctx.fill();

    const lGlow = ctx.createRadialGradient(34, 4, 2, 34, 4, 54);
    lGlow.addColorStop(0, 'rgba(255, 232, 135, 0.78)');
    lGlow.addColorStop(1, 'rgba(255, 168, 48, 0)');
    ctx.fillStyle = lGlow;
    ctx.fillRect(34 - 54, 4 - 54, 108, 108);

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

  // Sharp angular woodcut callout tag for Searching (?) or Spotted (!)
  if (isSearching || isSpotted) {
    ctx.rotate(-lean);
    const bx = 24;
    const by = -178;
    ctx.fillStyle = isSpotted ? PALETTE.cranberry : PALETTE.cream;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx - 18, by - 16);
    ctx.lineTo(bx + 18, by - 16);
    ctx.lineTo(bx + 22, by);
    ctx.lineTo(bx + 18, by + 16);
    ctx.lineTo(bx - 4, by + 16);
    ctx.lineTo(bx - 10, by + 25);
    ctx.lineTo(bx - 14, by + 16);
    ctx.lineTo(bx - 18, by + 16);
    ctx.lineTo(bx - 22, by);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isSpotted ? PALETTE.cream : PALETTE.espresso;
    ctx.font = 'bold 23px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isSpotted ? '!' : '?', bx, by + 1);
  }

  ctx.restore();
}
