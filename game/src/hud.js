// Woodblock carved signposts HUD, ability plaque, 5-zone trail map, broadsheet title, and wax-seal end screen.
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  MODES,
  PALETTE,
  ROUTE_YARDS,
  SCREEN_OVER,
  SCREEN_PAUSED,
  SCREEN_PLAY,
  SCREEN_TITLE,
  TURKEY_CFG,
} from './config.js';
import { drawCarvedSignpost, drawDeckleBroadsheet } from './printcraft.js';

function drawMiniCorn(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.26, 1.26);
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
  ctx.scale(1.24, 1.24);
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

function drawAbilityBar(ctx, x, y, text, cooldown, maxCooldown) {
  const ready = cooldown <= 0;
  const pct = ready ? 1 : Math.max(0, Math.min(1, 1 - cooldown / maxCooldown));

  ctx.fillStyle = ready ? PALETTE.wheat : 'rgba(244, 230, 196, 0.78)';
  ctx.font = 'bold 17px "Trebuchet MS", "Segoe UI", "Segoe UI Symbol", sans-serif';
  ctx.textAlign = 'left';
  if (text === 'DASH ⇧') {
    ctx.fillText('DASH', x, y);
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 2;
    ctx.beginPath();
    const ax = x + 58;
    ctx.moveTo(ax, y - 13);
    ctx.lineTo(ax - 6, y - 6);
    ctx.lineTo(ax - 2.5, y - 6);
    ctx.lineTo(ax - 2.5, y);
    ctx.lineTo(ax + 2.5, y);
    ctx.lineTo(ax + 2.5, y - 6);
    ctx.lineTo(ax + 6, y - 6);
    ctx.closePath();
    ctx.stroke();
  } else {
    ctx.fillText(text, x, y);
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = ready ? PALETTE.goldAmber : PALETTE.cream;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.fillText(ready ? 'READY' : `${cooldown.toFixed(1)}s`, x + 196, y);

  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(x, y + 6, 196, 9);
  ctx.fillStyle = ready ? PALETTE.goldAmber : PALETTE.cinnamon;
  ctx.fillRect(x + 1, y + 7, Math.max(6, 194 * pct), 7);
}

function drawWaxSealGrade(ctx, cx, cy, gradeInfo, escaped) {
  ctx.save();
  ctx.translate(cx, cy);

  // Ribbon tails beneath seal
  ctx.fillStyle = escaped ? PALETTE.goldAmber : PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-14, 18);
  ctx.lineTo(-22, 52);
  ctx.lineTo(-10, 44);
  ctx.lineTo(0, 54);
  ctx.lineTo(10, 44);
  ctx.lineTo(22, 52);
  ctx.lineTo(14, 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Scalloped crimson wax circle
  ctx.fillStyle = escaped ? PALETTE.cranberry : PALETTE.bark;
  ctx.beginPath();
  for (let i = 0; i < 16; i += 1) {
    const a = (i * Math.PI * 2) / 16;
    const r = i % 2 === 0 ? 34 : 30;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = PALETTE.goldAmber;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 31px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(gradeInfo.grade, 0, 1);
  ctx.restore();
}

export function drawHud(ctx, state) {
  if (state.screen === SCREEN_TITLE) return;

  // Top-left Score, Harvest & Combo Signpost
  drawCarvedSignpost(ctx, 22, 18, 316, 80);
  ctx.save();
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SCORE', 40, 39);

  if (state.combo >= 2) {
    ctx.fillStyle = PALETTE.cranberry;
    ctx.fillRect(102, 26, 42, 18);
    ctx.strokeStyle = PALETTE.goldAmber;
    ctx.lineWidth = 1.4;
    ctx.strokeRect(102, 26, 42, 18);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`x${state.combo}`, 123, 39);
  } else if (state.mode === 'roast') {
    ctx.fillStyle = PALETTE.cranberry;
    ctx.fillRect(98, 26, 54, 18);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 10.5px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ROAST', 125, 39);
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 30px "Trebuchet MS", sans-serif';
  ctx.fillText(String(state.score).padStart(4, '0'), 40, 74);

  drawMiniCorn(ctx, 166, 60);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 22px "Trebuchet MS", sans-serif';
  ctx.fillText(String(state.cornCount), 184, 69);

  drawMiniPumpkin(ctx, 254, 60);
  ctx.fillText(String(state.pumpkinCount), 274, 69);
  ctx.restore();

  // Top-center 5-Zone Trail Map Signpost
  drawCarvedSignpost(ctx, 352, 18, 576, 80);
  ctx.save();
  const yards = Math.floor(state.distanceYards);
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 14.5px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(`ZONE ${state.zoneId + 1}: ${state.zoneName.toUpperCase()}`, 372, 42);

  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${yards} / ${ROUTE_YARDS} yd`, 910, 42);

  // Farmer proximity chip: green -> amber -> red as visual gap narrows
  const farmerYd = Math.max(1, Math.round(state.chaser.gap / 20));
  const chipSafe = farmerYd >= 10;
  const chipWarn = farmerYd >= 7 && farmerYd < 10;
  const chipBg = chipSafe ? '#2E6627' : chipWarn ? '#E39B24' : '#B81E17';
  const chipBorder = chipSafe ? '#BCE89B' : chipWarn ? PALETTE.espresso : PALETTE.wheat;
  const chipFg = chipWarn ? PALETTE.espresso : PALETTE.cream;
  const chipLabel = farmerYd < 7 ? `DANGER ${farmerYd} yd!` : `FARMER ${farmerYd} yd`;
  ctx.fillStyle = chipBg;
  ctx.strokeStyle = chipBorder;
  ctx.lineWidth = 1.8;
  ctx.fillRect(606, 22, 164, 26);
  ctx.strokeRect(606, 22, 164, 26);
  ctx.fillStyle = chipFg;
  ctx.font = 'bold 15.5px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(chipLabel, 688, 35);
  ctx.textBaseline = 'alphabetic';

  const barX = 372;
  const barY = 61;
  const barW = 516;
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(barX, barY, barW, 12);
  ctx.strokeStyle = 'rgba(244, 188, 74, 0.25)';
  ctx.lineWidth = 1;
  ctx.strokeRect(barX, barY, barW, 12);

  const progress = Math.max(0, Math.min(1, state.distanceYards / ROUTE_YARDS));
  const fillW = Math.max(10, barW * progress);
  ctx.fillStyle = state.zoneId === 4 ? PALETTE.hearthEmber : PALETTE.goldAmber;
  ctx.fillRect(barX + 1, barY + 2, fillW - 2, 8);

  // 4 diamond zone boundary milestones (dividing 5 zones)
  ctx.fillStyle = PALETTE.cream;
  for (let m = 1; m <= 4; m += 1) {
    const mx = barX + (barW * m) / 5;
    ctx.beginPath();
    ctx.moveTo(mx, barY - 3);
    ctx.lineTo(mx + 4, barY + 6);
    ctx.lineTo(mx, barY + 15);
    ctx.lineTo(mx - 4, barY + 6);
    ctx.closePath();
    ctx.fill();
  }

  // Pine exit glyph
  ctx.fillStyle = PALETTE.sage;
  ctx.beginPath();
  ctx.moveTo(barX + barW + 10, barY + 13);
  ctx.lineTo(barX + barW + 16, barY - 2);
  ctx.lineTo(barX + barW + 22, barY + 13);
  ctx.closePath();
  ctx.fill();

  const turkeyMarkX = barX + progress * barW;
  const gapNorm = Math.min(0.11, state.chaser.gap / 2400);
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
  drawCarvedSignpost(ctx, 942, 18, 178, 80);
  ctx.save();
  ctx.fillStyle = PALETTE.wheat;
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('LIVES', 1031, 40);
  for (let i = 0; i < 3; i += 1) {
    drawTailFeatherLife(ctx, 985 + i * 46, 66, i < state.lives);
  }
  ctx.restore();

  // Compact upper-left Abilities Plaque for crisp 512px thumbnail legibility
  if (state.screen === SCREEN_PLAY || state.screen === SCREEN_PAUSED) {
    drawCarvedSignpost(ctx, 22, 108, 232, 82, { cut: 5 });
    ctx.save();
    drawAbilityBar(ctx, 40, 129, 'DASH ⇧', state.dashCooldown, TURKEY_CFG.dashCooldown);
    drawAbilityBar(ctx, 40, 165, 'DECOY E', state.decoyCooldown, TURKEY_CFG.decoyCooldown);
    ctx.restore();
  }

  // Dynamic Center Woodcut Status Banner
  if (state.screen === SCREEN_PLAY) {
    if (state.turkey.hiding) {
      drawCarvedSignpost(ctx, 486, 110, 308, 38, { cut: 5 });
      ctx.fillStyle = '#DDF0BA';
      ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HIDDEN: FARMER SEARCHING', 640, 134);
    } else if (state.zoneBannerTimer > 0) {
      drawCarvedSignpost(ctx, 446, 110, 388, 42, { cut: 6 });
      ctx.fillStyle = PALETTE.wheat;
      ctx.font = 'bold 19px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(`ZONE ${state.zoneId + 1}: ${state.zoneName.toUpperCase()}`, 640, 137);
    } else if (state.feedbackTimer > 0 && state.feedbackText) {
      drawCarvedSignpost(ctx, 446, 110, 388, 38, { cut: 5 });
      ctx.fillStyle = PALETTE.cream;
      ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.feedbackText, 640, 134);
    }
  }
}

export function drawTitleOverlay(ctx, state) {
  const scrim = ctx.createLinearGradient(0, 0, 0, 260);
  scrim.addColorStop(0, 'rgba(26, 15, 10, 0.52)');
  scrim.addColorStop(1, 'rgba(26, 15, 10, 0)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 260);

  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 84px Georgia, "Palatino Linotype", serif';
  ctx.lineJoin = 'round';

  ctx.fillStyle = PALETTE.espresso;
  ctx.fillText('TURKEY RUN', CANVAS_WIDTH * 0.5 + 5, 110);
  ctx.lineWidth = 12;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.strokeText('TURKEY RUN', CANVAS_WIDTH * 0.5, 104);

  const titleGrad = ctx.createLinearGradient(0, 38, 0, 110);
  titleGrad.addColorStop(0, PALETTE.cream);
  titleGrad.addColorStop(0.55, PALETTE.goldAmber);
  titleGrad.addColorStop(1, PALETTE.burntOrange);
  ctx.fillStyle = titleGrad;
  ctx.fillText('TURKEY RUN', CANVAS_WIDTH * 0.5, 104);

  ctx.fillStyle = PALETTE.wheat;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.5;
  for (const side of [-1, 1]) {
    const ox = CANVAS_WIDTH * 0.5 + side * 320;
    ctx.beginPath();
    ctx.moveTo(ox, 66);
    ctx.lineTo(ox + 12, 78);
    ctx.lineTo(ox, 90);
    ctx.lineTo(ox - 12, 78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const cardX = 335;
  const cardY = 126;
  const cardW = 610;
  const cardH = 124;
  drawDeckleBroadsheet(ctx, cardX, cardY, cardW, cardH);

  ctx.fillStyle = PALETTE.cranberry;
  ctx.font = 'italic bold 22px Georgia, serif';
  ctx.fillText('"Dinner is at six. He\'s not on the menu."', CANVAS_WIDTH * 0.5, cardY + 34);

  drawOrnamentalRule(ctx, CANVAS_WIDTH * 0.5, cardY + 51, 175);

  ctx.fillStyle = PALETTE.espresso;
  ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
  ctx.fillText('Outrun 5 zones · Dodge ovens & knives · Dash & decoy free.', CANVAS_WIDTH * 0.5, cardY + 76);

  ctx.fillStyle = PALETTE.bark;
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.fillText('Space: Jump/Flap  ·  Down: Duck/Hide  ·  Shift: Dash  ·  E: Decoy', CANVAS_WIDTH * 0.5, cardY + 102);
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

  const cardX = 304;
  const cardY = 56;
  const cardW = 636;
  const cardH = 334;
  drawDeckleBroadsheet(ctx, cardX, cardY, cardW, cardH);

  const escaped = state.outcome === 'escaped';
  const titleCx = escaped ? cardX + cardW * 0.5 - 24 : cardX + cardW * 0.5;
  ctx.textAlign = 'center';
  ctx.font = 'bold 50px Georgia, serif';
  ctx.fillStyle = escaped ? '#2B4024' : PALETTE.cranberry;
  ctx.fillText(escaped ? 'ESCAPED!' : 'CAUGHT!', titleCx, cardY + 54);

  const gradeTag = state.gradeInfo ? ` · ${state.gradeInfo.title}` : '';
  ctx.fillStyle = PALETTE.espresso;
  ctx.font = 'bold 16px "Trebuchet MS", sans-serif';
  ctx.fillText(
    escaped
      ? `Out into the autumn woods${gradeTag}.`
      : 'Dinner is served · The pot wins this time',
    titleCx,
    cardY + 84,
  );

  if (escaped && state.gradeInfo) {
    drawWaxSealGrade(ctx, cardX + cardW - 64, cardY + 56, state.gradeInfo, escaped);
  }

  drawOrnamentalRule(ctx, titleCx, cardY + 102, 200);

  // Unified editorial 4-column typographic ledger sized for 512px readability
  const timeLabel = escaped
    ? (state.bestTime !== null ? `${state.bestTime.toFixed(1)}s` : `${state.runTime.toFixed(1)}s`)
    : `${state.runTime.toFixed(1)}s`;
  const stats = [
    { label: 'DISTANCE', value: `${Math.floor(state.distanceYards)} yd` },
    { label: 'SCORE', value: String(state.score) },
    { label: 'HARVEST', value: `${state.cornCount + state.pumpkinCount}` },
    { label: escaped ? 'BEST TIME' : 'TIME', value: timeLabel },
  ];
  const colW = (cardW - 72) / 4;
  const startX = cardX + 36;
  const ledgerTop = cardY + 112;
  for (let i = 0; i < stats.length; i += 1) {
    const cx = startX + colW * (i + 0.5);
    if (i > 0) {
      const divX = startX + colW * i;
      ctx.strokeStyle = PALETTE.parchmentEdge;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(divX, ledgerTop + 4);
      ctx.lineTo(divX, ledgerTop + 64);
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.bark;
    ctx.font = 'bold 13.5px "Trebuchet MS", sans-serif';
    ctx.fillText(stats[i].label, cx, ledgerTop + 17);

    ctx.fillStyle = PALETTE.espresso;
    ctx.font = 'bold 30px "Trebuchet MS", sans-serif';
    ctx.fillText(stats[i].value, cx, ledgerTop + 51);
  }

  // 4 Woodcut Challenge Medal Stamps
  const medals = state.medals || [];
  const badgeW = 142;
  const gap = 10;
  const rowX = cardX + (cardW - (medals.length * badgeW + (medals.length - 1) * gap)) * 0.5;
  const rowY = cardY + 190;
  for (let i = 0; i < medals.length; i += 1) {
    const m = medals[i];
    const bx = rowX + i * (badgeW + gap);
    ctx.fillStyle = m.earned ? PALETTE.wheat : 'rgba(199, 169, 116, 0.22)';
    ctx.strokeStyle = m.earned ? PALETTE.cranberry : PALETTE.parchmentEdge;
    ctx.lineWidth = m.earned ? 2.2 : 1.4;
    ctx.fillRect(bx, rowY, badgeW, 52);
    ctx.strokeRect(bx, rowY, badgeW, 52);

    ctx.fillStyle = m.earned ? PALETTE.cranberry : PALETTE.bark;
    ctx.font = 'bold 12.5px Georgia, serif';
    ctx.fillText(m.earned ? `★ ${m.label}` : m.label, bx + badgeW * 0.5, rowY + 20);

    ctx.fillStyle = PALETTE.bark;
    ctx.font = '11px "Trebuchet MS", sans-serif';
    ctx.fillText(m.desc, bx + badgeW * 0.5, rowY + 39);
  }

  ctx.strokeStyle = PALETTE.parchmentEdge;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 52, cardY + 258);
  ctx.lineTo(cardX + cardW - 52, cardY + 258);
  ctx.stroke();

  ctx.restore();
}
