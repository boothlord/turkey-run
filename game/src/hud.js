// Diegetic carved-wood HUD, story title banner, and end screens.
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

function drawWoodPlank(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = 'rgba(46, 26, 17, 0.45)';
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 5, w, h, 10);
  ctx.fill();

  const wood = ctx.createLinearGradient(0, y, 0, y + h);
  wood.addColorStop(0, '#593321');
  wood.addColorStop(1, '#3A2115');
  ctx.fillStyle = wood;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();

  // Subtle top bevel & brass corner pins
  ctx.strokeStyle = 'rgba(242, 184, 75, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 3, w - 6, h - 6, 8);
  ctx.stroke();

  ctx.fillStyle = PALETTE.goldAmber;
  const pins = [
    [x + 11, y + 11],
    [x + w - 11, y + 11],
    [x + 11, y + h - 11],
    [x + w - 11, y + h - 11],
  ];
  for (let i = 0; i < pins.length; i += 1) {
    ctx.beginPath();
    ctx.arc(pins[i][0], pins[i][1], 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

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
  ctx.rotate(-0.25);
  ctx.fillStyle = alive ? PALETTE.burntOrange : 'rgba(250, 240, 215, 0.14)';
  ctx.strokeStyle = alive ? PALETTE.espresso : 'rgba(250, 240, 215, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (alive) {
    ctx.fillStyle = PALETTE.goldAmber;
    ctx.beginPath();
    ctx.arc(0, -10, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawHud(ctx, state) {
  if (state.screen === SCREEN_TITLE) return;

  // Top-left carved oak Score & Harvest plank
  drawWoodPlank(ctx, 22, 18, 286, 82);
  ctx.save();
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCORE', 42, 41);

  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 30px "Trebuchet MS", sans-serif';
  ctx.fillText(String(state.score).padStart(4, '0'), 42, 74);

  drawMiniCorn(ctx, 166, 62);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.fillText(String(state.cornCount), 180, 68);

  drawMiniPumpkin(ctx, 234, 62);
  ctx.fillText(String(state.pumpkinCount), 252, 68);
  ctx.restore();

  // Top-center Distance & Zone Trail Signpost
  drawWoodPlank(ctx, 356, 18, 568, 82);
  ctx.save();
  const yards = Math.floor(state.distanceYards);
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.zoneName.toUpperCase(), 378, 43);

  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${yards} / ${ROUTE_YARDS} yd`, 902, 43);

  // Trail progress bar with zone ticks, farmer chaser dot, and turkey dot
  const barX = 378;
  const barY = 62;
  const barW = 524;
  ctx.fillStyle = PALETTE.espresso;
  ctx.beginPath();
  ctx.roundRect(barX, barY, barW, 14, 7);
  ctx.fill();

  const progress = Math.max(0, Math.min(1, state.distanceYards / ROUTE_YARDS));
  const fillW = Math.max(14, barW * progress);
  ctx.fillStyle = state.zoneId === 2 ? PALETTE.hearthEmber : PALETTE.goldAmber;
  ctx.beginPath();
  ctx.roundRect(barX, barY, fillW, 14, 7);
  ctx.fill();

  // Zone boundary notches (500 yd and 1000 yd)
  ctx.fillStyle = PALETTE.cream;
  ctx.fillRect(barX + barW / 3 - 1, barY - 2, 2, 18);
  ctx.fillRect(barX + (barW * 2) / 3 - 1, barY - 2, 2, 18);

  // Farmer and Turkey markers on trail bar
  const turkeyMarkX = barX + progress * barW;
  const gapNorm = Math.min(0.12, state.chaser.gap / 2200);
  const farmerMarkX = Math.max(barX + 6, turkeyMarkX - gapNorm * barW);
  ctx.fillStyle = PALETTE.barnRed;
  ctx.beginPath();
  ctx.arc(farmerMarkX, barY + 7, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.beginPath();
  ctx.arc(turkeyMarkX, barY + 7, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  // Top-right Tail Feather Lives plank (HTML Pause & Sound buttons sit cleanly beside it)
  drawWoodPlank(ctx, 944, 18, 178, 82);
  ctx.save();
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LIVES', 1033, 41);
  for (let i = 0; i < 3; i += 1) {
    drawTailFeatherLife(ctx, 987 + i * 46, 68, i < state.lives);
  }
  ctx.restore();

  // Zone announcement / Hiding / Danger ribbon
  if (state.screen === SCREEN_PLAY) {
    if (state.turkey.hiding) {
      drawWoodPlank(ctx, 490, 114, 300, 38);
      ctx.fillStyle = '#D5EEAF';
      ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HIDDEN: FARMER SEARCHING', 640, 139);
    } else if (state.zoneBannerTimer > 0) {
      drawWoodPlank(ctx, 450, 114, 380, 42);
      ctx.fillStyle = PALETTE.wheat;
      ctx.font = 'bold 20px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`ZONE ${state.zoneId + 1}: ${state.zoneName.toUpperCase()}`, 640, 142);
    } else if (state.feedbackTimer > 0 && state.feedbackText) {
      drawWoodPlank(ctx, 450, 114, 380, 38);
      ctx.fillStyle = PALETTE.cream;
      ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.feedbackText, 640, 138);
    }
  }
}

export function drawTitleOverlay(ctx) {
  // Subtle warm top vignette so sky stays luminous while woodblock title pops at thumbnail size
  const scrim = ctx.createLinearGradient(0, 0, 0, 310);
  scrim.addColorStop(0, 'rgba(46, 26, 17, 0.56)');
  scrim.addColorStop(1, 'rgba(46, 26, 17, 0)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 310);

  // Hand-lettered woodblock title
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 94px Georgia, "Palatino Linotype", serif';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 14;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.strokeText('TURKEY RUN', CANVAS_WIDTH * 0.5, 128);

  const titleGrad = ctx.createLinearGradient(0, 56, 0, 134);
  titleGrad.addColorStop(0, PALETTE.cream);
  titleGrad.addColorStop(0.55, PALETTE.goldAmber);
  titleGrad.addColorStop(1, PALETTE.burntOrange);
  ctx.fillStyle = titleGrad;
  ctx.fillText('TURKEY RUN', CANVAS_WIDTH * 0.5, 128);

  // Compact Parchment Story Card leaving turkey & farmer clearly visible below/right
  const cardX = 330;
  const cardY = 160;
  const cardW = 620;
  const cardH = 144;

  ctx.fillStyle = 'rgba(46, 26, 17, 0.42)';
  ctx.beginPath();
  ctx.roundRect(cardX + 5, cardY + 6, cardW, cardH, 14);
  ctx.fill();

  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 14);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX + 7, cardY + 7, cardW - 14, cardH - 14, 10);
  ctx.stroke();

  ctx.fillStyle = PALETTE.cranberry;
  ctx.font = 'italic bold 26px Georgia, serif';
  ctx.fillText('"Dinner is at six. He\'s not on the menu."', CANVAS_WIDTH * 0.5, cardY + 48);

  ctx.fillStyle = PALETTE.espresso;
  ctx.font = 'bold 17px "Trebuchet MS", sans-serif';
  ctx.fillText('Dash from The Long Field past Pumpkin Row and out of The Kitchen.', CANVAS_WIDTH * 0.5, cardY + 86);

  ctx.fillStyle = PALETTE.bark;
  ctx.font = '15px "Trebuchet MS", sans-serif';
  ctx.fillText('Space / Up: Jump & Double-Flap   |   Down / S: Duck & Hide', CANVAS_WIDTH * 0.5, cardY + 118);

  ctx.restore();
}

export function drawEndOverlay(ctx, state) {
  if (state.screen === SCREEN_PAUSED) {
    ctx.save();
    ctx.fillStyle = 'rgba(46, 26, 17, 0.55)';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    drawWoodPlank(ctx, 430, 210, 420, 220);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', 640, 278);
    ctx.fillStyle = PALETTE.wheat;
    ctx.font = '17px "Trebuchet MS", sans-serif';
    ctx.fillText('Press Escape or P to keep running.', 640, 316);
    ctx.restore();
    return;
  }

  if (state.screen !== SCREEN_OVER) return;

  ctx.save();
  ctx.fillStyle = 'rgba(46, 26, 17, 0.42)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const cardX = 330;
  const cardY = 122;
  const cardW = 620;
  const cardH = 338;

  ctx.fillStyle = 'rgba(46, 26, 17, 0.55)';
  ctx.beginPath();
  ctx.roundRect(cardX + 6, cardY + 8, cardW, cardH, 16);
  ctx.fill();

  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 16);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX + 8, cardY + 8, cardW - 16, cardH - 16, 11);
  ctx.stroke();

  const escaped = state.outcome === 'escaped';
  ctx.textAlign = 'center';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillStyle = escaped ? PALETTE.moss : PALETTE.barnRed;
  ctx.fillText(escaped ? 'ESCAPED!' : 'CAUGHT!', 640, cardY + 78);

  ctx.fillStyle = PALETTE.espresso;
  ctx.font = 'bold 18px "Trebuchet MS", sans-serif';
  ctx.fillText(
    escaped
      ? 'Out past the kitchen oven and safe in the autumn woods.'
      : 'Cornered by the farmer before reaching the woods.',
    640,
    cardY + 118,
  );

  // Clean 4-column stat ledger with real run metrics
  const stats = [
    { label: 'DISTANCE', value: `${Math.floor(state.distanceYards)} yd` },
    { label: 'SCORE', value: String(state.score) },
    { label: 'HARVEST', value: `${state.cornCount + state.pumpkinCount}` },
    { label: 'BEST', value: String(state.bestScore) },
  ];
  const cellW = 132;
  const startX = cardX + 26;
  const boxY = cardY + 148;
  for (let i = 0; i < stats.length; i += 1) {
    const bx = startX + i * (cellW + 14);
    ctx.fillStyle = PALETTE.linen;
    ctx.strokeStyle = PALETTE.cedar;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(bx, boxY, cellW, 92, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.bark;
    ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
    ctx.fillText(stats[i].label, bx + cellW * 0.5, boxY + 28);

    ctx.fillStyle = PALETTE.espresso;
    ctx.font = 'bold 25px "Trebuchet MS", sans-serif';
    ctx.fillText(stats[i].value, bx + cellW * 0.5, boxY + 68);
  }

  ctx.restore();
}
