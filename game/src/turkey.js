// Woodblock storybook turkey hero with 7-plume banded tail, tasselled scarf, and expressive features.
import { GROUND_Y, PALETTE } from './config.js';
import { drawChiselStrokes } from './printcraft.js';

export function drawTurkey(ctx, state) {
  const tk = state.turkey;
  ctx.save();
  if (tk.invulnTimer > 0 && Math.floor(tk.invulnTimer * 16) % 2 === 1) {
    ctx.globalAlpha = 0.55;
  }

  const cx = tk.x + tk.width * 0.5;
  const footY = tk.y + tk.height;

  // Ground ink shadow scaled by altitude
  const heightOffGround = Math.max(0, GROUND_Y - footY);
  const shadowScale = Math.max(0.4, 1 - heightOffGround / 280);
  ctx.fillStyle = 'rgba(26, 15, 10, 0.42)';
  ctx.beginPath();
  ctx.ellipse(cx, GROUND_Y + 3, 29 * shadowScale, 8 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flowing 6-node tasselled autumn scarf
  ctx.save();
  for (let i = 0; i < tk.scarf.length - 1; i += 1) {
    const a = tk.scarf[i];
    const b = tk.scarf[i + 1];
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 13.5 - i * 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    ctx.strokeStyle = i % 2 === 0 ? PALETTE.scarfCrimson : PALETTE.goldAmber;
    ctx.lineWidth = 8.5 - i * 0.75;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  const tip = tk.scarf[tk.scarf.length - 1];
  const prev = tk.scarf[tk.scarf.length - 2];
  const ang = Math.atan2(tip.y - prev.y, tip.x - prev.x);
  ctx.strokeStyle = PALETTE.goldAmber;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.lineTo(tip.x + Math.cos(ang - 0.35) * 9, tip.y + Math.sin(ang - 0.35) * 9);
  ctx.moveTo(tip.x, tip.y);
  ctx.lineTo(tip.x + Math.cos(ang + 0.35) * 9, tip.y + Math.sin(ang + 0.35) * 9);
  ctx.stroke();
  ctx.restore();

  // Character body anchored at feet with squash-and-stretch
  const titleZoom = state.screen === 'title' ? 1.18 : 1.07;
  ctx.translate(cx, footY);
  ctx.scale(tk.squashX * titleZoom, tk.squashY * titleZoom);

  const duckFactor = tk.ducking ? 0.62 : 1;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;

  // Scaled legs & three-toed running claws
  const legA = tk.grounded ? Math.sin(tk.stridePhase) * 11 : -8;
  const legB = tk.grounded ? Math.sin(tk.stridePhase + Math.PI) * 11 : 8;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -18 * duckFactor);
  ctx.lineTo(-8 + legA, -2);
  ctx.lineTo(4 + legA, -1);
  ctx.moveTo(8, -18 * duckFactor);
  ctx.lineTo(8 + legB, -2);
  ctx.lineTo(19 + legB, -1);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.ochre;
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // 7-plume fanned woodcut tail with dark sub-terminal bars & cream scalloped tips
  const fanExtra = tk.flapTimer > 0 || !tk.grounded ? 0.16 : 0;
  const plumeColors = [
    PALETTE.cranberry,
    PALETTE.deepRust,
    PALETTE.burntOrange,
    PALETTE.goldAmber,
    PALETTE.pumpkin,
    PALETTE.deepRust,
    PALETTE.cranberry,
  ];
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.4;
  for (let p = 0; p < 7; p += 1) {
    const angle = -2.42 + p * (0.24 + fanExtra * 0.18);
    ctx.save();
    ctx.translate(-14, -36 * duckFactor);
    ctx.rotate(angle);
    ctx.fillStyle = plumeColors[p];
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(22, -10, 38, -2);
    ctx.lineTo(40, 0);
    ctx.lineTo(38, 2);
    ctx.quadraticCurveTo(22, 10, 0, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Dark ink sub-terminal bar & cream scalloped tip
    ctx.fillStyle = PALETTE.espresso;
    ctx.fillRect(28, -5, 4, 10);
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.arc(35, 0, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sculpted plump body with underside shadow & scalloped breast feather chisels
  ctx.fillStyle = PALETTE.cedar;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, -34 * duckFactor, 26, 22 * duckFactor, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.cinnamon;
  ctx.beginPath();
  ctx.ellipse(9, -32 * duckFactor, 16, 16 * duckFactor, 0.15, 0, Math.PI * 2);
  ctx.fill();

  drawChiselStrokes(
    ctx,
    [
      [4, -39 * duckFactor, 12, -36 * duckFactor, 18, -40 * duckFactor],
      [2, -30 * duckFactor, 11, -27 * duckFactor, 19, -31 * duckFactor],
      [6, -21 * duckFactor, 13, -18 * duckFactor, 20, -22 * duckFactor],
    ],
    PALETTE.wheat,
    2,
  );

  // Articulated flight-feather wing beating on double-flap
  const wingAngle = tk.flapTimer > 0 ? Math.sin(state.time * 36) * 0.78 - 0.56 : Math.sin(tk.stridePhase) * 0.16;
  ctx.save();
  ctx.translate(-2, -36 * duckFactor);
  ctx.rotate(wingAngle);
  ctx.fillStyle = PALETTE.burntOrange;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(10, -2);
  ctx.quadraticCurveTo(0, -11, -18, -2);
  ctx.lineTo(-22, 4);
  ctx.lineTo(-14, 7);
  ctx.lineTo(-16, 12);
  ctx.quadraticCurveTo(-2, 13, 10, 4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  drawChiselStrokes(ctx, [[4, 1, -4, 1, -13, 3]], PALETTE.goldAmber, 1.8);
  ctx.restore();

  // Ruffled neck & angular woodcut head
  const headX = tk.ducking ? 20 : 14;
  const headY = tk.ducking ? -34 : -58;
  ctx.fillStyle = PALETTE.cedar;
  ctx.beginPath();
  ctx.arc(headX, headY, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Feathered crest tufts at back of head
  ctx.fillStyle = PALETTE.deepRust;
  ctx.beginPath();
  ctx.moveTo(headX - 8, headY - 12);
  ctx.lineTo(headX - 18, headY - 21);
  ctx.lineTo(headX - 4, headY - 15);
  ctx.lineTo(headX - 12, headY - 25);
  ctx.lineTo(headX + 2, headY - 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Crimson wattle & draped snood
  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX + 8, headY + 12, 5.2, 7.2, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bold hooked golden beak
  const panic = state.chaser.gap < 115 || tk.stumbleTimer > 0;
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.beginPath();
  ctx.moveTo(headX + 12, headY - 4);
  ctx.lineTo(headX + 27, headY + 2);
  ctx.lineTo(headX + 12, headY + (panic || !tk.grounded ? 9 : 7));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX + 16, headY - 2, 4.5, 7, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive woodcut eye & determined brow
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.arc(headX + 6, headY - 4, panic ? 6.6 : 5.6, 0, Math.PI * 2);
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

  // Crisp scarf collar wrap
  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX - 3, headY + 12, 12.5, 5.5, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}
