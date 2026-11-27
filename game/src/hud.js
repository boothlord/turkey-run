// Woodblock carved signposts HUD, broadsheet title masthead, and editorial ledger end screens.
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  PALETTE,
  ROUTE_YARDS,
  SCREEN_OVER,
  SCREEN_PAUSED,
  SCREEN_PLAY,
  SCREEN_TITLE,
} from './config.js';
import { drawCarvedSignpost, drawDeckleBroadsheet } from './printcraft.js';

function drawMiniCorn(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.25);
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 5.5, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.sage;
  ctx.beginPath();
  ctx.ellipse(-4, 5, 3, 6, -0.4, 0, Math.PI * 2);
  ctx.ellipse(4, 5, 3, 6, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMiniPumpkin(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = PALETTE.pumpkin;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 1, 9.5, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.sage;
  ctx.fillRect(-2, -9, 4, 5);
  ctx.restore();
}

function drawTailFeatherLife(ctx, x, y, alive) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.24);
  ctx.fillStyle = alive ? PALETTE.burntOrange : 'rgba(244, 230, 196, 0.12)';
  ctx.strokeStyle = alive ? PALETTE.espresso : 'rgba(244, 230, 196, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 17);
  ctx.quadraticCurveTo(-9, 2, -6, -12);
  ctx.lineTo(0, -18);
  ctx.lineTo(6, -12);
  ctx.quadraticCurveTo(9, 2, 0, 17);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (alive) {
    ctx.fillStyle = PALETTE.espresso;
    ctx.fillRect(-5, -9, 10, 3);
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.arc(0, -12, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawOrnamentalRule(ctx, cx, y, halfW) {
  ctx.save();
  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx - halfW, y);
  ctx.lineTo(cx - 12, y);
  ctx.moveTo(cx + 12, y);
  ctx.lineTo(cx + halfW, y);
  ctx.stroke();

  ctx.fillStyle = PALETTE.cranberry;
  ctx.beginPath();
  ctx.moveTo(cx, y - 5);
  ctx.lineTo(cx + 6, y);
  ctx.lineTo(cx, y + 5);
  ctx.lineTo(cx - 6, y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawHud(ctx, state) {
  if (state.screen === SCREEN_TITLE) return;

  // Top-left Carved Score & Harvest Signpost
  drawCarvedSignpost(ctx, 22, 18, 286, 80);
  ctx.save();
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCORE', 42, 40);

  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 30px "Trebuchet MS", sans-serif';
  ctx.fillText(String(state.score).padStart(4, '0'), 42, 74);

  drawMiniCorn(ctx, 166, 61);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.fillText(String(state.cornCount), 180, 67);

  drawMiniPumpkin(ctx, 234, 61);
  ctx.fillText(String(state.pumpkinCount), 252, 67);
  ctx.restore();

  // Top-center Trail Map Signpost
  drawCarvedSignpost(ctx, 356, 18, 568, 80);
  ctx.save();
  const yards = Math.floor(state.distanceYards);
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.zoneName.toUpperCase(), 378, 42);

  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${yards} / ${ROUTE_YARDS} yd`, 902, 42);

  // Carved trail track groove + farmer & turkey woodcut markers
  const barX = 378;
  const barY = 61;
  const barW = 512;
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(barX, barY, barW, 12);
  ctx.strokeStyle = 'rgba(244, 188, 74, 0.25)';
  ctx.lineWidth = 1;
  ctx.strokeRect(barX, barY, barW, 12);

  const progress = Math.max(0, Math.min(1, state.distanceYards / ROUTE_YARDS));
  const fillW = Math.max(10, barW * progress);
  ctx.fillStyle = state.zoneId === 2 ? PALETTE.hearthEmber : PALETTE.goldAmber;
  ctx.fillRect(barX + 1, barY + 2, fillW - 2, 8);

  // Diamond zone boundary milestones
  ctx.fillStyle = PALETTE.cream;
  for (let m = 1; m <= 2; m += 1) {
    const mx = barX + (barW * m) / 3;
    ctx.beginPath();
    ctx.moveTo(mx, barY - 3);
    ctx.lineTo(mx + 4, barY + 6);
    ctx.lineTo(mx, barY + 15);
    ctx.lineTo(mx - 4, barY + 6);
    ctx.closePath();
    ctx.fill();
  }

  // Tiny pine exit glyph at end of trail
  ctx.fillStyle = PALETTE.sage;
  ctx.beginPath();
  ctx.moveTo(barX + barW + 10, barY + 13);
  ctx.lineTo(barX + barW + 16, barY - 2);
  ctx.lineTo(barX + barW + 22, barY + 13);
  ctx.closePath();
  ctx.fill();

  const turkeyMarkX = barX + progress * barW;
  const gapNorm = Math.min(0.12, state.chaser.gap / 2200);
  const farmerMarkX = Math.max(barX + 6, turkeyMarkX - gapNorm * barW);
  ctx.fillStyle = PALETTE.barnRed;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(farmerMarkX, barY + 6, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.arc(turkeyMarkX, barY + 6, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Top-right Plumage Lives Plaque
  drawCarvedSignpost(ctx, 944, 18, 178, 80);
  ctx.save();
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LIVES', 1033, 40);
  for (let i = 0; i < 3; i += 1) {
    drawTailFeatherLife(ctx, 987 + i * 46, 66, i < state.lives);
  }
  ctx.restore();

  // Dynamic carved woodcut status banner
  if (state.screen === SCREEN_PLAY) {
    if (state.turkey.hiding) {
      drawCarvedSignpost(ctx, 486, 114, 308, 38, { cut: 5 });
      ctx.fillStyle = '#DDF0BA';
      ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HIDDEN: FARMER SEARCHING', 640, 138);
    } else if (state.zoneBannerTimer > 0) {
      drawCarvedSignpost(ctx, 446, 114, 388, 42, { cut: 6 });
      ctx.fillStyle = PALETTE.wheat;
      ctx.font = 'bold 19px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`ZONE ${state.zoneId + 1}: ${state.zoneName.toUpperCase()}`, 640, 141);
    } else if (state.feedbackTimer > 0 && state.feedbackText) {
      drawCarvedSignpost(ctx, 446, 114, 388, 38, { cut: 5 });
      ctx.fillStyle = PALETTE.cream;
      ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.feedbackText, 640, 138);
    }
  }
}

export function drawTitleOverlay(ctx) {
  // Subtle dark twilight scrim behind woodblock masthead
  const scrim = ctx.createLinearGradient(0, 0, 0, 300);
  scrim.addColorStop(0, 'rgba(26, 15, 10, 0.52)');
  scrim.addColorStop(1, 'rgba(26, 15, 10, 0)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 300);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 92px Georgia, "Palatino Linotype", serif';
  ctx.lineJoin = 'round';

  // Extruded woodblock drop shadow + heavy espresso ink outline
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillText('TURKEY RUN', CANVAS_WIDTH * 0.5 + 5, 132);
  ctx.lineWidth = 12;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.strokeText('TURKEY RUN', CANVAS_WIDTH * 0.5, 126);

  const titleGrad = ctx.createLinearGradient(0, 54, 0, 132);
  titleGrad.addColorStop(0, PALETTE.cream);
  titleGrad.addColorStop(0.55, PALETTE.goldAmber);
  titleGrad.addColorStop(1, PALETTE.burntOrange);
  ctx.fillStyle = titleGrad;
  ctx.fillText('TURKEY RUN', CANVAS_WIDTH * 0.5, 126);

  // Flanking woodcut diamond ornaments beside masthead
  ctx.fillStyle = PALETTE.wheat;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.5;
  for (const side of [-1, 1]) {
    const ox = CANVAS_WIDTH * 0.5 + side * 344;
    ctx.beginPath();
    ctx.moveTo(ox, 86);
    ctx.lineTo(ox + 12, 98);
    ctx.lineTo(ox, 110);
    ctx.lineTo(ox - 12, 98);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Deckle-edged storybook broadsheet card (leaving lower farmyard hero & farmer wide open)
  const cardX = 325;
  const cardY = 158;
  const cardW = 630;
  const cardH = 146;
  drawDeckleBroadsheet(ctx, cardX, cardY, cardW, cardH);

  ctx.fillStyle = PALETTE.cranberry;
  ctx.font = 'italic bold 25px Georgia, serif';
  ctx.fillText('"Dinner is at six. He\'s not on the menu."', CANVAS_WIDTH * 0.5, cardY + 48);

  drawOrnamentalRule(ctx, CANVAS_WIDTH * 0.5, cardY + 66, 170);

  ctx.fillStyle = PALETTE.espresso;
  ctx.font = 'bold 16.5px "Trebuchet MS", sans-serif';
  ctx.fillText('Dash from The Long Field past Pumpkin Row and out of The Kitchen.', CANVAS_WIDTH * 0.5, cardY + 95);

  ctx.fillStyle = PALETTE.bark;
  ctx.font = '14.5px "Trebuchet MS", sans-serif';
  ctx.fillText('Space / Up: Jump & Double-Flap   |   Down / S: Duck & Hide', CANVAS_WIDTH * 0.5, cardY + 124);
  ctx.restore();
}

export function drawEndOverlay(ctx, state) {
  if (state.screen === SCREEN_PAUSED) {
    ctx.save();
    ctx.fillStyle = 'rgba(26, 15, 10, 0.6)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawCarvedSignpost(ctx, 424, 208, 432, 224);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', 640, 276);
    ctx.fillStyle = PALETTE.wheat;
    ctx.font = '17px "Trebuchet MS", sans-serif';
    ctx.fillText('Press Escape or P to keep running.', 640, 314);
    ctx.restore();
    return;
  }

  if (state.screen !== SCREEN_OVER) return;

  ctx.save();
  ctx.fillStyle = 'rgba(26, 15, 10, 0.44)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const cardX = 320;
  const cardY = 108;
  const cardW = 640;
  const cardH = 332;
  drawDeckleBroadsheet(ctx, cardX, cardY, cardW, cardH);

  const escaped = state.outcome === 'escaped';
  ctx.textAlign = 'center';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillStyle = escaped ? '#2B4024' : PALETTE.cranberry;
  ctx.fillText(escaped ? 'ESCAPED!' : 'CAUGHT!', 640, cardY + 72);

  ctx.fillStyle = PALETTE.espresso;
  ctx.font = 'bold 17.5px "Trebuchet MS", sans-serif';
  ctx.fillText(
    escaped
      ? 'Out past the kitchen oven and safe in the autumn woods.'
      : 'Cornered by the farmer before reaching the woods.',
    640,
    cardY + 108,
  );

  drawOrnamentalRule(ctx, 640, cardY + 130, 220);

  // Unified editorial 4-column typographic ledger (separated by clean hairline rules, zero KPI cards)
  const stats = [
    { label: 'DISTANCE', value: `${Math.floor(state.distanceYards)} yd` },
    { label: 'SCORE', value: String(state.score) },
    { label: 'HARVEST', value: `${state.cornCount + state.pumpkinCount}` },
    { label: 'BEST', value: String(state.bestScore) },
  ];
  const colW = (cardW - 64) / 4;
  const startX = cardX + 32;
  const ledgerTop = cardY + 148;
  for (let i = 0; i < stats.length; i += 1) {
    const cx = startX + colW * (i + 0.5);
    if (i > 0) {
      const divX = startX + colW * i;
      ctx.strokeStyle = PALETTE.parchmentEdge;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(divX, ledgerTop + 4);
      ctx.lineTo(divX, ledgerTop + 72);
      ctx.stroke();
    }

    ctx.fillStyle = PALETTE.bark;
    ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
    ctx.fillText(stats[i].label, cx, ledgerTop + 20);

    ctx.fillStyle = PALETTE.espresso;
    ctx.font = 'bold 28px "Trebuchet MS", sans-serif';
    ctx.fillText(stats[i].value, cx, ledgerTop + 58);
  }

  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 56, cardY + 238);
  ctx.lineTo(cardX + cardW - 56, cardY + 238);
  ctx.stroke();

  ctx.restore();
}
