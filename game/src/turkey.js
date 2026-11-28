// Woodblock storybook turkey hero with warm rim-light halo, Feather Dash trails, and stealth aura.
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
  ctx.fillStyle = 'rgba(26, 15, 10, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, GROUND_Y + 3, 34 * shadowScale, 9 * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Feather Dash speed-lines and warm golden silhouette afterimage
  if (state.dashTimer > 0) {
    ctx.save();
    ctx.globalAlpha = 0.36;
    ctx.fillStyle = PALETTE.goldAmber;
    ctx.beginPath();
    ctx.ellipse(cx - 32, footY - 38, 28, 22, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 18, footY - 62, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    for (let s = 0; s < 3; s += 1) {
      const ly = tk.y + 14 + s * 19;
      ctx.beginPath();
      ctx.moveTo(tk.x - 16 - s * 10, ly);
      ctx.lineTo(tk.x - 86 - s * 14, ly);
      ctx.stroke();
    }
  }

  // Olive woodcut stealth ring when concealed in cover
  if (tk.hiding) {
    ctx.save();
    ctx.strokeStyle = 'rgba(221, 240, 186, 0.85)';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.ellipse(cx, footY - 22, 46, 26, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Flowing 6-node tasselled autumn scarf
  ctx.save();
  for (let i = 0; i < tk.scarf.length - 1; i += 1) {
    const a = tk.scarf[i];
    const b = tk.scarf[i + 1];
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 14.5 - i * 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();

    ctx.strokeStyle = i % 2 === 0 ? PALETTE.scarfCrimson : PALETTE.goldAmber;
    ctx.lineWidth = 9 - i * 0.75;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  const tip = tk.scarf[tk.scarf.length - 1];
  const prev = tk.scarf[tk.scarf.length - 2];
  const ang = Math.atan2(tip.y - prev.y, tip.x - prev.x);
  ctx.strokeStyle = PALETTE.goldAmber;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.lineTo(tip.x + Math.cos(ang - 0.35) * 10, tip.y + Math.sin(ang - 0.35) * 10);
  ctx.moveTo(tip.x, tip.y);
  ctx.lineTo(tip.x + Math.cos(ang + 0.35) * 10, tip.y + Math.sin(ang + 0.35) * 10);
  ctx.stroke();
  ctx.restore();

  // Scaled body anchored at feet: grounded proportions on title, readable action scale during runs
  const bodyScale = state.screen === 'title' ? 1.16 : 1.24;
  ctx.translate(cx, footY);
  ctx.scale(tk.squashX * bodyScale, tk.squashY * bodyScale);

  const duckFactor = tk.ducking ? 0.62 : 1;

  // Legs & three-toed running claws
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
  ctx.strokeStyle = PALETTE.goldAmber;
  ctx.lineWidth = 3.4;
  ctx.stroke();

  // 7-plume fanned woodcut tail with cream rim-light tips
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
  for (let p = 0; p < 7; p += 1) {
    const angle = -2.42 + p * (0.24 + fanExtra * 0.18);
    ctx.save();
    ctx.translate(-14, -36 * duckFactor);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(22, -10, 38, -2);
    ctx.lineTo(40, 0);
    ctx.lineTo(38, 2);
    ctx.quadraticCurveTo(22, 10, 0, 4);
    ctx.closePath();
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = plumeColors[p];
    ctx.fill();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.fillStyle = PALETTE.espresso;
    ctx.fillRect(28, -5, 4, 10);
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.arc(35, 0, 3.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Sculpted plump body with warm cream woodblock rim-light halo
  ctx.beginPath();
  ctx.ellipse(0, -34 * duckFactor, 26, 22 * duckFactor, -0.08, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 6.2;
  ctx.stroke();
  ctx.fillStyle = PALETTE.cinnamon;
  ctx.fill();
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = PALETTE.pumpkin;
  ctx.beginPath();
  ctx.ellipse(9, -32 * duckFactor, 15, 15 * duckFactor, 0.15, 0, Math.PI * 2);
  ctx.fill();

  drawChiselStrokes(
    ctx,
    [
      [4, -39 * duckFactor, 12, -36 * duckFactor, 18, -40 * duckFactor],
      [2, -30 * duckFactor, 11, -27 * duckFactor, 19, -31 * duckFactor],
      [6, -21 * duckFactor, 13, -18 * duckFactor, 20, -22 * duckFactor],
    ],
    PALETTE.wheat,
    2.2,
  );

  // Articulated wing beating on double-flap or Feather Dash
  const wingAngle = tk.flapTimer > 0 || state.dashTimer > 0 ? Math.sin(state.time * 36) * 0.78 - 0.56 : Math.sin(tk.stridePhase) * 0.16;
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
  drawChiselStrokes(ctx, [[4, 1, -4, 1, -13, 3]], PALETTE.wheat, 2);
  ctx.restore();

  // Ruffled neck & head with rim-light halo
  const headX = tk.ducking ? 20 : 14;
  const headY = tk.ducking ? -34 : -58;
  ctx.beginPath();
  ctx.arc(headX, headY, 15, 0, Math.PI * 2);
  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = PALETTE.cinnamon;
  ctx.fill();
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Crest tufts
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

  // Crimson wattle & bold hooked golden beak
  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX + 8, headY + 12, 5.2, 7.2, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  const panic = state.screen === 'title' || state.chaser.gap < 115 || tk.stumbleTimer > 0;
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.beginPath();
  ctx.moveTo(headX + 12, headY - 4);
  ctx.lineTo(headX + 28, headY + 2);
  ctx.lineTo(headX + 12, headY + (panic || !tk.grounded ? 9 : 7));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.scarfCrimson;
  ctx.beginPath();
  ctx.ellipse(headX + 16, headY - 2, 4.5, 7, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Expressive woodcut eye & brow
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.arc(headX + 6, headY - 4, panic ? 6.8 : 5.8, 0, Math.PI * 2);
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
