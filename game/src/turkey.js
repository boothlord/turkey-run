// Expressive hand-illustrated turkey hero with fanned tail, flowing scarf, squash-and-stretch, and face states.
import { GROUND_Y, PALETTE } from './config.js';

export function drawTurkey(ctx, state) {
  const tk = state.turkey;
  if (tk.invulnTimer > 0 && Math.floor(tk.invulnTimer * 16) % 2 === 1) {
    // Brief subtle transparency blink during recovery frames
    ctx.save();
    ctx.globalAlpha = 0.55;
  } else {
    ctx.save();
  }

  const cx = tk.x + tk.width * 0.5;
  const footY = tk.y + tk.height;

  // Ground shadow scaled by altitude
  const heightOffGround = Math.max(0, GROUND_Y - footY);
  const shadowScale = Math.max(0.4, 1 - heightOffGround / 280);
  ctx.fillStyle = 'rgba(46, 26, 17, 0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, GROUND_Y + 3, 28 * shadowScale, 8 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flowing 6-node striped scarf behind the body
  ctx.save();
  for (let i = 0; i < tk.scarf.length - 1; i += 1) {
    const a = tk.scarf[i];
    const b = tk.scarf[i + 1];
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 13 - i * 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    ctx.strokeStyle = i % 2 === 0 ? PALETTE.scarfCrimson : PALETTE.goldAmber;
    ctx.lineWidth = 8.5 - i * 0.8;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  ctx.restore();

  // Character body anchored at feet with squash-and-stretch
  const titleZoom = state.screen === 'title' ? 1.18 : 1.06;
  ctx.translate(cx, footY);
  ctx.scale(tk.squashX * titleZoom, tk.squashY * titleZoom);

  const duckFactor = tk.ducking ? 0.62 : 1;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;

  // Legs with running cycle
  const legA = tk.grounded ? Math.sin(tk.stridePhase) * 10 : -8;
  const legB = tk.grounded ? Math.sin(tk.stridePhase + Math.PI) * 10 : 8;
  ctx.strokeStyle = PALETTE.ochre;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-8, -18 * duckFactor);
  ctx.lineTo(-8 + legA, -2);
  ctx.lineTo(2 + legA, -1);
  ctx.moveTo(8, -18 * duckFactor);
  ctx.lineTo(8 + legB, -2);
  ctx.lineTo(18 + legB, -1);
  ctx.stroke();

  // Fanned tail feathers (spread wider during flap/jump!)
  const fanExtra = tk.flapTimer > 0 || !tk.grounded ? 0.18 : 0;
  const plumeColors = [PALETTE.barnRed, PALETTE.burntOrange, PALETTE.goldAmber, PALETTE.pumpkin, PALETTE.deepRust];
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  for (let p = 0; p < 5; p += 1) {
    const angle = -2.35 + p * (0.34 + fanExtra * 0.25);
    ctx.save();
    ctx.translate(-14, -36 * duckFactor);
    ctx.rotate(angle);
    ctx.fillStyle = plumeColors[p];
    ctx.beginPath();
    ctx.ellipse(16, 0, 22, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.arc(31, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Plump feathered body
  ctx.fillStyle = PALETTE.cedar;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, -34 * duckFactor, 26, 22 * duckFactor, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Warm scalloped breast patch
  ctx.fillStyle = PALETTE.cinnamon;
  ctx.beginPath();
  ctx.ellipse(9, -32 * duckFactor, 15, 16 * duckFactor, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Animated wing (beats on double-jump flap!)
  const wingAngle = tk.flapTimer > 0 ? Math.sin(state.time * 36) * 0.75 - 0.55 : Math.sin(tk.stridePhase) * 0.18;
  ctx.save();
  ctx.translate(-2, -36 * duckFactor);
  ctx.rotate(wingAngle);
  ctx.fillStyle = PALETTE.burntOrange;
  ctx.beginPath();
  ctx.ellipse(-4, 4, 15, 9, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Neck & expressive head
  const headX = tk.ducking ? 20 : 14;
  const headY = tk.ducking ? -34 : -58;
  ctx.fillStyle = PALETTE.cedar;
  ctx.beginPath();
  ctx.arc(headX, headY, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Crimson wattle & dangling snood
  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX + 8, headY + 12, 5, 7, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Curved golden beak
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.beginPath();
  ctx.moveTo(headX + 12, headY - 3);
  ctx.lineTo(headX + 26, headY + 3);
  ctx.lineTo(headX + 12, headY + 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Snood draped over top of beak
  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX + 16, headY - 2, 4.5, 7, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive eye reacting to danger / stealth / victory
  const panic = state.chaser.gap < 115 || tk.stumbleTimer > 0;
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.arc(headX + 6, headY - 4, panic ? 6.5 : 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.arc(headX + 7.5, headY - 4, panic ? 2.6 : 3.0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(headX + 8.4, headY - 5.1, 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Expressive brow (squinted sneaky peek when hiding, fierce determined slant otherwise)
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (tk.hiding) {
    ctx.moveTo(headX + 1, headY - 8);
    ctx.lineTo(headX + 12, headY - 8);
  } else if (panic) {
    ctx.moveTo(headX, headY - 12);
    ctx.lineTo(headX + 10, headY - 15);
  } else {
    ctx.moveTo(headX + 1, headY - 12);
    ctx.lineTo(headX + 12, headY - 9);
  }
  ctx.stroke();

  // Scarf collar wrap
  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX - 3, headY + 12, 12, 5.5, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}
