// Animated Farmer chaser with active chasing, searching (?), spotted (!), and lunging states.
import { GROUND_Y, PALETTE } from './config.js';

export function drawChaser(ctx, state) {
  const ch = state.chaser;
  const fx = state.turkey.x - ch.gap - 44;
  if (fx < -130) return;

  const isKitchen = state.zoneId === 2;
  const isSearching = ch.mode === 'searching';
  const isSpotted = ch.mode === 'spotted';
  const isLunging = ch.mode === 'lunging';
  const bob = isSearching ? 0 : Math.abs(Math.sin(ch.stridePhase)) * 7;
  const lean = isLunging ? 0.24 : isSearching ? -0.05 : 0.13;

  ctx.save();
  ctx.translate(fx, GROUND_Y);

  // Ground shadow
  ctx.fillStyle = 'rgba(46, 26, 17, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 3, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -bob);
  ctx.rotate(lean);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;

  // Boots & stride legs
  const stepA = isSearching ? -4 : Math.sin(ch.stridePhase) * 16;
  const stepB = isSearching ? 8 : Math.sin(ch.stridePhase + Math.PI) * 16;
  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.roundRect(stepA - 8, -16, 18, 16, 4);
  ctx.roundRect(stepB - 8, -16, 18, 16, 4);
  ctx.fill();

  // Overalls trousers
  ctx.fillStyle = '#3B4B64';
  ctx.beginPath();
  ctx.roundRect(-18, -68, 36, 54, 8);
  ctx.fill();
  ctx.stroke();

  // Warm plaid flannel torso
  ctx.fillStyle = PALETTE.barnRed;
  ctx.beginPath();
  ctx.roundRect(-22, -104, 44, 44, 10);
  ctx.fill();
  ctx.stroke();

  // Kitchen apron when chasing inside The Kitchen
  if (isKitchen) {
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.roundRect(-15, -96, 32, 62, 6);
    ctx.fill();
    ctx.stroke();
  }

  // Head & bushy beard
  ctx.fillStyle = '#E8B88C';
  ctx.beginPath();
  ctx.arc(4, -120, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.cinnamon;
  ctx.beginPath();
  ctx.arc(6, -112, 14, 0, Math.PI);
  ctx.fill();
  ctx.stroke();

  // Eyes & determined furrowed brow
  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.arc(11, -123, 2.7, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(6, -128);
  ctx.lineTo(17, -125);
  ctx.stroke();

  // Floppy straw hat with crimson band
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.beginPath();
  ctx.ellipse(2, -133, 28, 7, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(-12, -148, 28, 17, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.barnRed;
  ctx.fillRect(-11, -138, 26, 4);

  // Raised arm holding brass lantern + net or roasting fork
  const armAngle = isSearching ? -0.8 : Math.sin(ch.stridePhase) * 0.45 - 0.3;
  ctx.save();
  ctx.translate(14, -92);
  ctx.rotate(armAngle);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(28, -14);
  ctx.stroke();

  if (isKitchen) {
    // Long two-pronged roasting fork
    ctx.strokeStyle = PALETTE.steelMid;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(24, -12);
    ctx.lineTo(54, -24);
    ctx.moveTo(54, -24);
    ctx.lineTo(66, -32);
    ctx.moveTo(54, -24);
    ctx.lineTo(66, -21);
    ctx.stroke();
  } else {
    // Detailed brass barn lantern with warm flame halo
    const lGlow = ctx.createRadialGradient(34, 4, 2, 34, 4, 52);
    lGlow.addColorStop(0, 'rgba(255, 224, 120, 0.72)');
    lGlow.addColorStop(1, 'rgba(255, 170, 50, 0)');
    ctx.fillStyle = lGlow;
    ctx.fillRect(34 - 52, 4 - 52, 104, 104);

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

  // Storybook speech bubble for Searching (?) or Spotted (!)
  if (isSearching || isSpotted) {
    ctx.rotate(-lean);
    const bx = 22;
    const by = -176;
    ctx.fillStyle = isSpotted ? PALETTE.barnRed : PALETTE.cream;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(bx, by, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isSpotted ? PALETTE.cream : PALETTE.espresso;
    ctx.font = 'bold 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isSpotted ? '!' : '?', bx, by + 1);
  }

  ctx.restore();
}
