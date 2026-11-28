// Woodcut farmyard and kitchen hazards, cast-iron 375F roasting oven, carving knives, collectibles, and exit door.
import { CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_Y, PALETTE, PX_PER_YARD, ROUTE_YARDS } from './config.js';
import { drawCircle, drawPoly, drawRect, drawSegs, makeGrad } from './printcraft.js';

function drawCarvingKnife(ctx, x, y, width, height, angle, time) {
  ctx.save();
  ctx.translate(x + width * 0.5, y + height * 0.5);
  ctx.rotate(angle);
  ctx.scale(1.56, 1.44);

  ctx.fillStyle = PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.4;
  drawRect(ctx, 18, -4.5, 32, 9);
  ctx.fillStyle = PALETTE.goldAmber;
  for (const rx of [25, 34, 43]) drawCircle(ctx, rx, 0, 1.5, false);
  drawRect(ctx, 14, -5.5, 5, 11);

  ctx.beginPath();
  ctx.moveTo(14, -5.5);
  ctx.lineTo(-42, -5);
  ctx.lineTo(-70, -1.5);
  ctx.quadraticCurveTo(-52, 6, -24, 6.5);
  ctx.lineTo(14, 5.5);
  ctx.closePath();
  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 4.6;
  ctx.stroke();
  ctx.fillStyle = PALETTE.steelGleam;
  ctx.fill();
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = PALETTE.steelMid;
  ctx.beginPath();
  ctx.moveTo(12, 1.5);
  ctx.lineTo(-48, 2);
  ctx.quadraticCurveTo(-24, 5.5, 12, 4.6);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = `rgba(255, 255, 248, ${(0.78 + 0.22 * Math.sin(time * 10)).toFixed(2)})`;
  ctx.fillRect(-40, -3.6, 38, 2.4);
  ctx.restore();
}

function drawRoastingOven(ctx, sx, sy, width, height, phase, time) {
  const flicker = Math.sin(time * 18 + phase) * 5;
  ctx.fillStyle = makeGrad(ctx, 0, sy + 72, 0, sy + height + 96, [
    0, `rgba(255, 166, 54, ${(0.62 + flicker * 0.015).toFixed(2)})`,
    0.55, 'rgba(255, 118, 36, 0.28)',
    1, 'rgba(255, 96, 24, 0)',
  ]);
  drawPoly(ctx, [sx + 8, sy + height - 4, sx + width - 8, sy + height - 4, sx + width + 70, sy + height + 94, sx - 70, sy + height + 94], false);

  const glow = ctx.createRadialGradient(sx + width * 0.5, sy + 50, 16, sx + width * 0.5, sy + 50, 165);
  glow.addColorStop(0, 'rgba(255, 148, 52, 0.76)');
  glow.addColorStop(1, 'rgba(255, 100, 30, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sx - 72, sy - 58, width + 144, height + 100);

  // Stovepipe flue & heat-wave curls
  ctx.fillStyle = '#2B2422';
  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 4;
  ctx.strokeRect(sx + 14, sy - 42, 22, 42);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.8;
  drawRect(ctx, sx + 14, sy - 42, 22, 42);
  ctx.fillStyle = '#C9652B';
  drawRect(ctx, sx + 11, sy - 20, 28, 7);

  ctx.strokeStyle = 'rgba(252, 229, 172, 0.65)';
  ctx.lineWidth = 2.2;
  for (let w = 0; w < 3; w += 1) {
    const wx = sx + 54 + w * 20;
    const wy = sy - 16 - ((time * 34 + w * 11) % 24);
    ctx.beginPath();
    ctx.moveTo(wx, wy + 12);
    ctx.quadraticCurveTo(wx - 6, wy + 6, wx, wy);
    ctx.stroke();
  }

  ctx.strokeStyle = PALETTE.wheat;
  ctx.lineWidth = 5;
  ctx.strokeRect(sx, sy, width, height);
  ctx.fillStyle = '#2B2321';
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  drawRect(ctx, sx, sy, width, height);
  ctx.fillStyle = '#4A3C37';
  drawRect(ctx, sx - 6, sy - 9, width + 12, 16);
  ctx.fillStyle = '#C9652B';
  drawRect(ctx, sx + 4, sy + 10, width - 8, 9);

  // Brass 375F thermometer dial
  const dialCx = sx + width * 0.5 + 14;
  const dialCy = sy - 2;
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  drawCircle(ctx, dialCx, dialCy, 19);
  ctx.fillStyle = PALETTE.cream;
  drawCircle(ctx, dialCx, dialCy, 14);
  ctx.fillStyle = PALETTE.cranberry;
  ctx.font = 'bold 10.5px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('375°', dialCx, dialCy + 2);
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#1E0C07';
  ctx.strokeStyle = '#C9652B';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx + 13, sy + 82);
  ctx.lineTo(sx + 13, sy + 45);
  ctx.arc(sx + width * 0.5, sy + 45, width * 0.5 - 13, Math.PI, 0);
  ctx.lineTo(sx + width - 13, sy + 82);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.hearthEmber;
  ctx.beginPath();
  ctx.moveTo(sx + 17, sy + 80);
  ctx.quadraticCurveTo(sx + 32, sy + 20 + flicker, sx + 47, sy + 62);
  ctx.quadraticCurveTo(sx + 58, sy + 12 - flicker, sx + 73, sy + 62);
  ctx.quadraticCurveTo(sx + 86, sy + 24 + flicker, sx + width - 17, sy + 80);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = PALETTE.goldAmber;
  ctx.beginPath();
  ctx.moveTo(sx + 25, sy + 80);
  ctx.quadraticCurveTo(sx + 44, sy + 36 - flicker * 0.7, sx + 56, sy + 66);
  ctx.quadraticCurveTo(sx + 68, sy + 32 + flicker * 0.7, sx + width - 25, sy + 80);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#FFF5D4';
  ctx.beginPath();
  ctx.ellipse(sx + width * 0.5, sy + 72, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3.2;
  drawSegs(ctx, [sx + 34, sy + 28, sx + 34, sy + 82, sx + 56, sy + 28, sx + 56, sy + 82, sx + 78, sy + 28, sx + 78, sy + 82]);
  ctx.fillStyle = '#4E413C';
  drawRect(ctx, sx + 8, sy + 80, width - 16, 12);
}

function drawRollingRound(ctx, sx, sy, w, h, rot, outerCol, innerCol, stem = false) {
  ctx.save();
  ctx.translate(sx + w * 0.5, sy + h * 0.52);
  ctx.rotate(rot);
  ctx.fillStyle = outerCol;
  ctx.beginPath();
  ctx.ellipse(0, 0, w * 0.5, h * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = innerCol;
  ctx.beginPath();
  ctx.ellipse(0, 0, w * 0.28, h * 0.44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (stem) {
    ctx.fillStyle = PALETTE.sage;
    drawRect(ctx, -4, -h * 0.54, 8, 12);
  }
  ctx.restore();
}

export function drawHazards(ctx, state) {
  let incomingFlyY = null;

  for (let i = 0; i < state.hazards.length; i += 1) {
    const hz = state.hazards[i];
    const sx = hz.x - state.distancePx;
    if (hz.kind === 'knife_fly' && sx >= CANVAS_WIDTH - 40 && sx <= CANVAS_WIDTH + 440) {
      incomingFlyY = GROUND_Y - hz.yBottomOffset - hz.height * 0.5;
    }
    if (sx > CANVAS_WIDTH + 160 || sx + hz.width < -180) continue;

    let sy = GROUND_Y - hz.yBottomOffset - hz.height;
    if (hz.kind === 'knife_swing' || hz.kind === 'grain_sack') {
      sy += Math.sin(state.time * 4.2 + hz.phase) * 6.3;
    }

    ctx.save();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;

    if (hz.kind === 'hay_bale' || hz.kind === 'hay_stack_tall') {
      ctx.fillStyle = PALETTE.goldAmber;
      drawRect(ctx, sx, sy, hz.width, hz.height);
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(sx + 6, sy + hz.height * 0.36, hz.width - 12, 7);
      ctx.fillStyle = PALETTE.cranberry;
      ctx.fillRect(sx + 16, sy, 6, hz.height);
      ctx.fillRect(sx + hz.width - 22, sy, 6, hz.height);
    } else if (hz.kind === 'fence_bar' || hz.kind === 'scarecrow_arm' || hz.kind === 'timber_beam' || hz.kind === 'spice_rack') {
      ctx.fillStyle = PALETTE.bark;
      drawRect(ctx, sx + hz.width - 14, sy, 12, hz.height + hz.yBottomOffset);
      ctx.fillStyle = hz.kind === 'timber_beam' ? PALETTE.cedar : PALETTE.cinnamon;
      drawRect(ctx, sx, sy + 8, hz.width, 22);
      if (hz.kind === 'scarecrow_arm') {
        ctx.fillStyle = PALETTE.scarfCrimson;
        drawRect(ctx, sx + 12, sy + 30, 18, 22);
      } else if (hz.kind === 'spice_rack') {
        ctx.fillStyle = PALETTE.sage;
        ctx.fillRect(sx + 14, sy + 30, 14, 16);
        ctx.fillStyle = PALETTE.goldAmber;
        ctx.fillRect(sx + 46, sy + 30, 14, 16);
      }
    } else if (hz.kind === 'barrel' || hz.kind === 'cider_keg') {
      drawRollingRound(ctx, sx, sy, hz.width, hz.height, -state.time * 4.5, hz.kind === 'cider_keg' ? PALETTE.ochre : PALETTE.cedar, PALETTE.steelDark);
    } else if (hz.kind === 'giant_pumpkin' || hz.kind === 'rolling_pumpkin') {
      drawRollingRound(ctx, sx, sy, hz.width, hz.height, hz.kind === 'rolling_pumpkin' ? -state.time * 5.2 : 0, PALETTE.burntOrange, PALETTE.pumpkin, true);
    } else if (hz.kind === 'cart') {
      ctx.fillStyle = PALETTE.cedar;
      drawRect(ctx, sx + 6, sy + 8, hz.width - 14, hz.height - 22);
      ctx.fillStyle = PALETTE.pumpkin;
      ctx.beginPath();
      ctx.arc(sx + 34, sy + 10, 16, Math.PI, 0);
      ctx.arc(sx + 64, sy + 10, 18, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.bark;
      drawCircle(ctx, sx + 26, GROUND_Y - 14, 15);
      drawCircle(ctx, sx + hz.width - 26, GROUND_Y - 14, 15);
    } else if (hz.kind === 'pitchfork_hurdle') {
      ctx.fillStyle = PALETTE.cedar;
      drawRect(ctx, sx + 8, sy + 24, hz.width - 16, hz.height - 24);
      ctx.strokeStyle = PALETTE.steelGleam;
      ctx.lineWidth = 4;
      drawSegs(ctx, [sx + 20, sy + 24, sx + 20, sy, sx + 35, sy + 24, sx + 35, sy, sx + 50, sy + 24, sx + 50, sy]);
    } else if (hz.kind === 'grain_sack') {
      const cx = sx + hz.width * 0.5;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 3.5;
      drawSegs(ctx, [cx, 0, cx, sy + 8]);
      ctx.fillStyle = PALETTE.linen;
      ctx.beginPath();
      ctx.ellipse(cx, sy + hz.height * 0.56, 30, 26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.cranberry;
      drawRect(ctx, cx - 12, sy + 4, 24, 9);
    } else if (hz.kind === 'cauldron') {
      ctx.fillStyle = PALETTE.steelDark;
      ctx.beginPath();
      ctx.ellipse(sx + hz.width * 0.5, sy + 40, 38, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.goldAmber;
      drawRect(ctx, sx + 10, sy + 10, hz.width - 20, 10);
    } else if (hz.kind === 'carving_block') {
      ctx.fillStyle = PALETTE.wheat;
      drawRect(ctx, sx + 4, sy, hz.width - 8, 26);
      ctx.fillStyle = PALETTE.cedar;
      drawRect(ctx, sx + 10, sy + 26, 16, hz.height - 26);
      drawRect(ctx, sx + hz.width - 26, sy + 26, 16, hz.height - 26);
    } else if (hz.kind === 'oven') {
      drawRoastingOven(ctx, sx, sy, hz.width, hz.height, hz.phase, state.time);
    } else if (hz.kind === 'knife_swing') {
      const cx = sx + hz.width * 0.5;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 4;
      for (let ly = 4; ly < sy + 12; ly += 14) {
        ctx.beginPath();
        ctx.ellipse(cx, ly + 6, 3.5, 6.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = PALETTE.bark;
      drawRect(ctx, cx - 12, sy - 6, 24, 14);
      ctx.strokeStyle = PALETTE.wheat;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, sy + 18, 48, 0.4, 1.3);
      ctx.stroke();
      drawCarvingKnife(ctx, sx, sy + 12, hz.width, hz.height - 16, Math.sin(state.time * 4.2 + hz.phase) * 0.24, state.time);
    } else if (hz.kind === 'knife_fly') {
      ctx.lineCap = 'round';
      ctx.strokeStyle = PALETTE.wheat;
      ctx.lineWidth = 3.6;
      drawSegs(ctx, [sx + hz.width + 6, sy + 8, sx + hz.width + 92, sy + 8, sx + hz.width + 14, sy + 21, sx + hz.width + 106, sy + 21]);
      ctx.strokeStyle = PALETTE.scarfCrimson;
      ctx.lineWidth = 3.2;
      drawSegs(ctx, [sx + hz.width + 10, sy + 14.5, sx + hz.width + 78, sy + 14.5]);
      drawCarvingKnife(ctx, sx, sy, hz.width, hz.height, -0.06, state.time);
    } else if (hz.kind === 'roast_pan') {
      ctx.fillStyle = '#C45B27';
      drawRect(ctx, sx + 4, sy + 14, hz.width - 8, hz.height - 14);
      ctx.fillStyle = PALETTE.goldAmber;
      ctx.fillRect(sx - 4, sy + 18, 12, 8);
      ctx.fillRect(sx + hz.width - 8, sy + 18, 12, 8);
    }
    ctx.restore();
  }

  if (incomingFlyY !== null && state.screen === 'play') {
    ctx.save();
    const wx = CANVAS_WIDTH - 46;
    const wy = incomingFlyY;
    ctx.fillStyle = PALETTE.cranberry;
    ctx.strokeStyle = PALETTE.wheat;
    ctx.lineWidth = 4;
    drawPoly(ctx, [wx - 22, wy, wx + 12, wy - 20, wx + 12, wy + 20]);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('!', wx + 2, wy + 1);
    ctx.restore();
  }
}

export function drawItems(ctx, state) {
  for (let i = 0; i < state.items.length; i += 1) {
    const it = state.items[i];
    if (it.collected) continue;
    const sx = it.x - state.distancePx;
    if (sx > CANVAS_WIDTH + 60 || sx < -60) continue;
    const sy = GROUND_Y - it.yOffset - it.height + Math.sin(state.time * 5 + it.id * 0.7) * 4;
    ctx.save();
    ctx.translate(sx + it.width * 0.5, sy + it.height * 0.5);
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.4;
    if (it.kind === 'pumpkin') {
      ctx.fillStyle = PALETTE.pumpkin;
      ctx.beginPath();
      ctx.ellipse(0, 2, 13, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.sage;
      ctx.fillRect(-3, -12, 6, 7);
    } else {
      ctx.rotate(-0.3);
      ctx.fillStyle = PALETTE.goldAmber;
      ctx.beginPath();
      ctx.ellipse(0, -1, 7.5, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.sage;
      ctx.beginPath();
      ctx.ellipse(-6, 6, 4, 8, -0.4, 0, Math.PI * 2);
      ctx.ellipse(6, 6, 4, 8, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function drawEscapeGate(ctx, state) {
  const gateX = ROUTE_YARDS * PX_PER_YARD - state.distancePx + 960;
  if (gateX > CANVAS_WIDTH + 220 || gateX < -240) return;

  ctx.save();
  ctx.fillStyle = makeGrad(ctx, gateX + 40, GROUND_Y - 40, gateX - 280, CANVAS_HEIGHT, [
    0, 'rgba(255, 229, 152, 0.65)',
    0.5, 'rgba(244, 188, 74, 0.28)',
    1, 'rgba(252, 229, 172, 0)',
  ]);
  drawPoly(ctx, [gateX + 14, GROUND_Y, gateX + 150, GROUND_Y, gateX - 80, CANVAS_HEIGHT, gateX - 310, CANVAS_HEIGHT], false);

  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(gateX, GROUND_Y - 242, 162, 242);
  ctx.fillStyle = makeGrad(ctx, 0, GROUND_Y - 228, 0, GROUND_Y, [0, '#FFF2C4', 0.45, PALETTE.goldAmber, 1, PALETTE.sage]);
  ctx.fillRect(gateX + 13, GROUND_Y - 226, 136, 226);

  ctx.fillStyle = PALETTE.burntOrange;
  drawPoly(ctx, [gateX + 13, GROUND_Y, gateX + 54, GROUND_Y - 58, gateX + 114, GROUND_Y - 44, gateX + 149, GROUND_Y], false);
  ctx.fillStyle = PALETTE.moss;
  drawPoly(ctx, [gateX + 26, GROUND_Y, gateX + 52, GROUND_Y - 124, gateX + 78, GROUND_Y], false);
  drawPoly(ctx, [gateX + 76, GROUND_Y, gateX + 106, GROUND_Y - 146, gateX + 136, GROUND_Y], false);

  ctx.fillStyle = PALETTE.cedar;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  drawPoly(ctx, [gateX, GROUND_Y - 234, gateX - 38, GROUND_Y - 218, gateX - 38, GROUND_Y + 8, gateX, GROUND_Y]);

  ctx.fillStyle = PALETTE.cranberry;
  drawRect(ctx, gateX + 10, GROUND_Y - 278, 142, 36);
  ctx.strokeStyle = PALETTE.goldAmber;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(gateX + 15, GROUND_Y - 273, 132, 26);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WOODS EXIT', gateX + 81, GROUND_Y - 254);
  ctx.restore();
}
