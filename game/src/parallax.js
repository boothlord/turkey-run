// Hand-illustrated multi-layer storybook backgrounds, props, hazards, and collectibles.
import { CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_Y, PALETTE, PX_PER_YARD, ROUTE_YARDS } from './config.js';

let grainPattern = null;

function getGrainPattern(ctx) {
  if (grainPattern) return grainPattern;
  const tile = document.createElement('canvas');
  tile.width = 128;
  tile.height = 128;
  const tctx = tile.getContext('2d');
  let s = 424242;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 900; i += 1) {
    const x = rand() * 128;
    const y = rand() * 128;
    const warm = rand() > 0.5;
    tctx.fillStyle = warm ? 'rgba(250, 240, 215, 0.045)' : 'rgba(46, 26, 17, 0.045)';
    tctx.fillRect(x, y, 2, 2);
  }
  grainPattern = ctx.createPattern(tile, 'repeat');
  return grainPattern;
}

function drawCloud(ctx, x, y, scale, tint) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = tint;
  ctx.beginPath();
  ctx.arc(0, 12, 28, 0, Math.PI * 2);
  ctx.arc(32, 4, 34, 0, Math.PI * 2);
  ctx.arc(68, 12, 26, 0, Math.PI * 2);
  ctx.arc(34, 22, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(250, 240, 215, 0.72)';
  ctx.beginPath();
  ctx.arc(4, 6, 22, 0, Math.PI * 2);
  ctx.arc(32, -2, 28, 0, Math.PI * 2);
  ctx.arc(64, 8, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawAutumnTree(ctx, x, groundY, scale, colorA, colorB) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);
  ctx.fillStyle = PALETTE.bark;
  ctx.beginPath();
  ctx.moveTo(-10, 0);
  ctx.lineTo(-6, -92);
  ctx.lineTo(8, -92);
  ctx.lineTo(12, 0);
  ctx.closePath();
  ctx.fill();
  // Branches
  ctx.strokeStyle = PALETTE.bark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, -68);
  ctx.lineTo(-26, -98);
  ctx.moveTo(2, -74);
  ctx.lineTo(28, -104);
  ctx.stroke();

  const puff = (cx, cy, r, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  };

  puff(0, -118, 46, colorB);
  puff(-34, -102, 34, colorB);
  puff(36, -104, 36, colorB);

  puff(-6, -128, 36, colorA);
  puff(-28, -108, 26, colorA);
  puff(28, -112, 28, colorA);
  ctx.restore();
}

function drawBarn(ctx, x, baseY, time) {
  ctx.save();
  ctx.translate(x, baseY);
  // Silo beside barn
  ctx.fillStyle = '#B8956A';
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.fillRect(156, -178, 46, 178);
  ctx.strokeRect(156, -178, 46, 178);
  ctx.fillStyle = PALETTE.barnRed;
  ctx.beginPath();
  ctx.arc(179, -178, 24, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Main gambrel barn body
  ctx.fillStyle = PALETTE.barnRed;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -112);
  ctx.lineTo(28, -162);
  ctx.lineTo(84, -184);
  ctx.lineTo(140, -162);
  ctx.lineTo(168, -112);
  ctx.lineTo(168, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Roof trim
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(-6, -108);
  ctx.lineTo(28, -162);
  ctx.lineTo(84, -184);
  ctx.lineTo(140, -162);
  ctx.lineTo(174, -108);
  ctx.stroke();

  // Barn doors with X-brace
  ctx.fillStyle = PALETTE.cranberry;
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 3;
  ctx.fillRect(48, -76, 72, 76);
  ctx.strokeRect(48, -76, 72, 76);
  ctx.beginPath();
  ctx.moveTo(84, -76);
  ctx.lineTo(84, 0);
  ctx.moveTo(48, -76);
  ctx.lineTo(84, 0);
  ctx.moveTo(84, -76);
  ctx.lineTo(48, 0);
  ctx.moveTo(84, -76);
  ctx.lineTo(120, 0);
  ctx.moveTo(120, -76);
  ctx.lineTo(84, 0);
  ctx.stroke();

  // Hayloft window
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(68, -138, 32, 30);
  ctx.strokeRect(68, -138, 32, 30);

  // Turning windmill behind left corner
  ctx.save();
  ctx.translate(-38, -144);
  ctx.strokeStyle = PALETTE.bark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-14, 144);
  ctx.lineTo(-3, 0);
  ctx.lineTo(3, 0);
  ctx.lineTo(14, 144);
  ctx.stroke();
  ctx.rotate(time * 0.75);
  for (let b = 0; b < 6; b += 1) {
    ctx.rotate(Math.PI / 3);
    ctx.fillStyle = PALETTE.linen;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-8, -42);
    ctx.lineTo(8, -38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  ctx.restore();
}

function drawOutdoorBackdrop(ctx, state, isPumpkinZone) {
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  if (isPumpkinZone) {
    sky.addColorStop(0, '#D97B35');
    sky.addColorStop(0.45, '#F2AE52');
    sky.addColorStop(1, '#F9DE97');
  } else {
    sky.addColorStop(0, '#CC6C2F');
    sky.addColorStop(0.48, '#EEA94E');
    sky.addColorStop(1, '#FBE4A8');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_WIDTH, GROUND_Y);

  // Low golden-hour sun & soft halo
  const sunX = isPumpkinZone ? 910 : 980;
  const sunY = isPumpkinZone ? 165 : 190;
  const glow = ctx.createRadialGradient(sunX, sunY, 22, sunX, sunY, 270);
  glow.addColorStop(0, 'rgba(255, 244, 198, 0.95)');
  glow.addColorStop(0.35, 'rgba(248, 210, 118, 0.5)');
  glow.addColorStop(1, 'rgba(232, 131, 58, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 270, sunY - 270, 540, 540);

  // Sunbeams
  ctx.save();
  ctx.fillStyle = 'rgba(255, 236, 175, 0.11)';
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    const a1 = 2.0 + i * 0.25;
    const a2 = a1 + 0.12;
    ctx.lineTo(sunX + Math.cos(a1) * 900, sunY + Math.sin(a1) * 700);
    ctx.lineTo(sunX + Math.cos(a2) * 900, sunY + Math.sin(a2) * 700);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.fillStyle = '#FFF5D2';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 56, 0, Math.PI * 2);
  ctx.fill();

  // Layered warm clouds
  const cloudDrift = state.distancePx * 0.04 + state.time * 10;
  for (let i = 0; i < 6; i += 1) {
    const cx = ((i * 270 - cloudDrift) % 1560 + 1560) % 1560 - 140;
    const cy = 78 + (i % 3) * 44;
    drawCloud(ctx, cx, cy, 0.85 + (i % 2) * 0.28, '#EFA867');
  }

  // Migrating autumn geese V-flock
  const birdShift = (state.time * 28 + state.distancePx * 0.06) % 1400;
  const flockX = 1320 - birdShift;
  ctx.strokeStyle = PALETTE.bark;
  ctx.lineWidth = 2.2;
  for (let b = 0; b < 5; b += 1) {
    const bx = flockX + b * 24;
    const by = 115 + Math.abs(b - 2) * 14 + Math.sin(state.time * 6 + b) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 8, by - 3);
    ctx.quadraticCurveTo(bx - 3, by - 8, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 8, bx + 8, by - 3);
    ctx.stroke();
  }

  // Far rolling autumn hills (0.14x parallax)
  const farShift = state.distancePx * 0.14;
  ctx.fillStyle = isPumpkinZone ? '#BA632A' : '#C67437';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= CANVAS_WIDTH + 40; x += 40) {
    const wx = x + farShift;
    const hy = 408 + Math.sin(wx * 0.0042) * 42 + Math.cos(wx * 0.0019) * 24;
    ctx.lineTo(x, hy);
  }
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Mid-far hills (0.28x parallax)
  const midShift = state.distancePx * 0.28;
  ctx.fillStyle = isPumpkinZone ? '#8D4920' : '#9F5826';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= CANVAS_WIDTH + 40; x += 40) {
    const wx = x + midShift;
    const hy = 468 + Math.sin(wx * 0.0058 + 1.2) * 28 + Math.cos(wx * 0.0028) * 18;
    ctx.lineTo(x, hy);
  }
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Mid-far barns, windmills & autumn trees (0.36x parallax)
  const propShift = state.distancePx * 0.36;
  const span = 920;
  const startCell = Math.floor(propShift / span) - 1;
  for (let cell = startCell; cell <= startCell + 3; cell += 1) {
    const bx = cell * span - propShift;
    drawAutumnTree(ctx, bx + 90, 492, 0.92, PALETTE.burntOrange, PALETTE.deepRust);
    drawBarn(ctx, bx + 250, 494, state.time);
    drawAutumnTree(ctx, bx + 530, 496, 1.04, PALETTE.goldAmber, PALETTE.burntOrange);
    drawAutumnTree(ctx, bx + 680, 492, 0.85, PALETTE.scarfCrimson, PALETTE.barnRed);
    drawAutumnTree(ctx, bx + 810, 498, 0.95, PALETTE.pumpkin, PALETTE.deepRust);
  }

  // Dense cornstalk row or pumpkin patch ridge (0.58x parallax)
  const ridgeShift = state.distancePx * 0.58;
  ctx.fillStyle = isPumpkinZone ? '#6D371B' : '#7A431D';
  ctx.fillRect(0, 508, CANVAS_WIDTH, GROUND_Y - 508);

  const itemStep = 92;
  const firstIdx = Math.floor(ridgeShift / itemStep) - 1;
  for (let i = firstIdx; i <= firstIdx + 16; i += 1) {
    const rx = i * itemStep - ridgeShift;
    if (isPumpkinZone) {
      // Pumpkin patch leaves & pumpkins along fence ridge
      ctx.fillStyle = PALETTE.sage;
      ctx.beginPath();
      ctx.ellipse(rx + 28, 536, 36, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = i % 2 === 0 ? PALETTE.pumpkin : PALETTE.burntOrange;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(rx + 28, 526, 20, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      // Tall golden cornstalks swaying subtly
      const sway = Math.sin(state.time * 2.5 + i) * 4;
      ctx.strokeStyle = '#C78A22';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(rx + 20, 538);
      ctx.quadraticCurveTo(rx + 20 + sway, 492, rx + 24 + sway * 1.4, 456);
      ctx.stroke();
      ctx.fillStyle = '#DAA038';
      ctx.beginPath();
      ctx.ellipse(rx + 10 + sway * 0.6, 496, 15, 5, -0.45, 0, Math.PI * 2);
      ctx.ellipse(rx + 32 + sway * 0.8, 486, 15, 5, 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Split-rail wooden fence (0.72x parallax)
  const fenceShift = state.distancePx * 0.72;
  const postStep = 140;
  const pStart = Math.floor(fenceShift / postStep) - 1;
  ctx.fillStyle = PALETTE.cedar;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.5;
  ctx.fillRect(0, 536, CANVAS_WIDTH, 9);
  ctx.fillRect(0, 560, CANVAS_WIDTH, 9);
  for (let i = pStart; i <= pStart + 11; i += 1) {
    const px = i * postStep - fenceShift;
    ctx.fillStyle = PALETTE.bark;
    ctx.fillRect(px, 520, 16, 72);
    ctx.strokeRect(px, 520, 16, 72);
  }
}

function drawKitchenBackdrop(ctx, state) {
  // Warm timber walls & golden hearth glow
  const wall = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  wall.addColorStop(0, '#4E2A1A');
  wall.addColorStop(0.55, '#6C3C24');
  wall.addColorStop(1, '#8A4F2D');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_WIDTH, GROUND_Y);

  // Tiled warm cream/terracotta backsplash band
  const wallShift = state.distancePx * 0.45;
  const tileSize = 48;
  const startTileX = Math.floor(wallShift / tileSize) - 1;
  for (let tx = startTileX; tx <= startTileX + 29; tx += 1) {
    for (let ty = 0; ty < 4; ty += 1) {
      const px = tx * tileSize - wallShift;
      const py = 290 + ty * tileSize;
      ctx.fillStyle = (tx + ty) % 2 === 0 ? '#D2AE7D' : '#9C552F';
      ctx.fillRect(px, py, tileSize - 2, tileSize - 2);
    }
  }

  // Wainscoting below tiles
  ctx.fillStyle = '#4A2818';
  ctx.fillRect(0, 480, CANVAS_WIDTH, GROUND_Y - 480);
  ctx.fillStyle = '#73472D';
  ctx.fillRect(0, 474, CANVAS_WIDTH, 10);

  // Repeating kitchen bays: dusk window + pantry shelves + brick hearth arch + hanging copper pots
  const baySpan = 640;
  const bayStart = Math.floor(wallShift / baySpan) - 1;
  for (let b = bayStart; b <= bayStart + 3; b += 1) {
    const bx = b * baySpan - wallShift;

    // Dusk window looking out to barn & autumn twilight
    ctx.save();
    ctx.fillStyle = '#2E1A11';
    ctx.fillRect(bx + 54, 96, 174, 168);
    const winSky = ctx.createLinearGradient(0, 104, 0, 256);
    winSky.addColorStop(0, '#9E4124');
    winSky.addColorStop(0.6, '#E88B3E');
    winSky.addColorStop(1, '#F8D482');
    ctx.fillStyle = winSky;
    ctx.fillRect(bx + 64, 106, 154, 148);
    // Distant barn silhouette outside window
    ctx.fillStyle = '#4A2416';
    ctx.beginPath();
    ctx.moveTo(bx + 64, 254);
    ctx.lineTo(bx + 64, 212);
    ctx.lineTo(bx + 128, 200);
    ctx.lineTo(bx + 162, 168);
    ctx.lineTo(bx + 196, 200);
    ctx.lineTo(bx + 218, 208);
    ctx.lineTo(bx + 218, 254);
    ctx.closePath();
    ctx.fill();
    // Window mullions
    ctx.strokeStyle = PALETTE.cream;
    ctx.lineWidth = 6;
    ctx.strokeRect(bx + 64, 106, 154, 148);
    ctx.beginPath();
    ctx.moveTo(bx + 141, 106);
    ctx.lineTo(bx + 141, 254);
    ctx.moveTo(bx + 64, 180);
    ctx.lineTo(bx + 218, 180);
    ctx.stroke();
    ctx.restore();

    // Warm shelf with spice jars & crockery
    ctx.fillStyle = PALETTE.bark;
    ctx.fillRect(bx + 264, 198, 210, 14);
    const jarColors = ['#E8833A', '#F2B84B', '#A82D24', '#5C6F42', '#FAF0D7'];
    for (let j = 0; j < 5; j += 1) {
      const jx = bx + 278 + j * 38;
      ctx.fillStyle = jarColors[j];
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 2;
      ctx.fillRect(jx, 156 + (j % 2) * 8, 24, 42 - (j % 2) * 8);
      ctx.strokeRect(jx, 156 + (j % 2) * 8, 24, 42 - (j % 2) * 8);
      ctx.fillStyle = PALETTE.cedar;
      ctx.fillRect(jx + 2, 150 + (j % 2) * 8, 20, 7);
    }

    // Hanging copper skillets & ladles on ceiling rack
    ctx.fillStyle = PALETTE.espresso;
    ctx.fillRect(bx + 258, 72, 224, 9);
    for (let p = 0; p < 3; p += 1) {
      const px = bx + 292 + p * 68;
      const sway = Math.sin(state.time * 2.1 + p + b) * 0.06;
      ctx.save();
      ctx.translate(px, 80);
      ctx.rotate(sway);
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 42);
      ctx.stroke();
      ctx.fillStyle = p === 1 ? '#D97B42' : '#B95E2C';
      ctx.beginPath();
      ctx.arc(0, 62, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(250, 240, 215, 0.35)';
      ctx.beginPath();
      ctx.arc(-6, 56, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Brick hearth chimney hood & hanging lantern
    ctx.fillStyle = '#8F3822';
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.fillRect(bx + 508, 0, 108, 290);
    ctx.strokeRect(bx + 508, 0, 108, 290);

    // Warm pendant lantern glow
    const lx = bx + 562;
    const lanternGlow = ctx.createRadialGradient(lx, 128, 6, lx, 128, 120);
    lanternGlow.addColorStop(0, 'rgba(255, 226, 130, 0.65)');
    lanternGlow.addColorStop(1, 'rgba(255, 160, 60, 0)');
    ctx.fillStyle = lanternGlow;
    ctx.fillRect(lx - 120, 8, 240, 240);
    ctx.fillStyle = PALETTE.goldAmber;
    ctx.fillRect(lx - 12, 114, 24, 28);
    ctx.strokeRect(lx - 12, 114, 24, 28);
  }

  // Timber ceiling beams
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 26);
}

function drawGround(ctx, state) {
  const isKitchen = state.zoneId === 2;
  const shift = state.distancePx;

  if (isKitchen) {
    const floorGrad = ctx.createLinearGradient(0, GROUND_Y, 0, CANVAS_HEIGHT);
    floorGrad.addColorStop(0, '#9E6236');
    floorGrad.addColorStop(0.25, '#7A4725');
    floorGrad.addColorStop(1, '#4A2815');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
    ctx.stroke();

    const plankStep = 160;
    const pStart = Math.floor(shift / plankStep) - 1;
    ctx.strokeStyle = 'rgba(46, 26, 17, 0.45)';
    ctx.lineWidth = 2;
    for (let i = pStart; i <= pStart + 10; i += 1) {
      const px = i * plankStep - shift;
      ctx.beginPath();
      ctx.moveTo(px, GROUND_Y);
      ctx.lineTo(px - 36, CANVAS_HEIGHT);
      ctx.stroke();
    }
    return;
  }

  // Warm farm earth & grass verge
  const groundGrad = ctx.createLinearGradient(0, GROUND_Y, 0, CANVAS_HEIGHT);
  groundGrad.addColorStop(0, '#B9783E');
  groundGrad.addColorStop(0.22, '#8F5628');
  groundGrad.addColorStop(1, '#4E2C17');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);

  // Grass lip along the path edge
  ctx.fillStyle = state.zoneId === 1 ? '#7D682B' : '#6A7538';
  ctx.fillRect(0, GROUND_Y - 5, CANVAS_WIDTH, 12);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y - 5);
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y - 5);
  ctx.stroke();

  const tuftStep = 95;
  const startTuft = Math.floor(shift / tuftStep) - 1;
  for (let i = startTuft; i <= startTuft + 16; i += 1) {
    const tx = i * tuftStep - shift;
    ctx.fillStyle = '#C98C4B';
    ctx.beginPath();
    ctx.ellipse(tx + 38, GROUND_Y + 28 + (i % 3) * 14, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Fallen autumn leaf on ground
    ctx.fillStyle = i % 2 === 0 ? PALETTE.burntOrange : PALETTE.goldAmber;
    ctx.beginPath();
    ctx.ellipse(tx + 72, GROUND_Y + 18 + (i % 2) * 10, 7, 3.5, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawCovers(ctx, state) {
  const tk = state.turkey;
  for (let i = 0; i < state.covers.length; i += 1) {
    const cv = state.covers[i];
    const sx = cv.x - state.distancePx;
    if (sx > CANVAS_WIDTH + 120 || sx + cv.width < -140) continue;
    const sy = GROUND_Y - cv.height;

    ctx.save();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;

    if (cv.kind === 'hay_cover') {
      ctx.fillStyle = PALETTE.goldAmber;
      ctx.beginPath();
      ctx.moveTo(sx, GROUND_Y);
      ctx.quadraticCurveTo(sx + 6, sy, sx + cv.width * 0.5, sy);
      ctx.quadraticCurveTo(sx + cv.width - 6, sy, sx + cv.width, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 2.5;
      for (let w = 0; w < 4; w += 1) {
        ctx.beginPath();
        ctx.moveTo(sx + 16 + w * 18, sy + 16);
        ctx.lineTo(sx + 10 + w * 18, GROUND_Y - 12);
        ctx.stroke();
      }
    } else if (cv.kind === 'vine_cover') {
      ctx.fillStyle = PALETTE.moss;
      ctx.beginPath();
      ctx.arc(sx + 28, GROUND_Y - 28, 30, Math.PI * 0.85, Math.PI * 2.1);
      ctx.arc(sx + 54, GROUND_Y - 46, 32, Math.PI * 0.9, Math.PI * 2.1);
      ctx.arc(sx + 78, GROUND_Y - 26, 28, Math.PI * 0.9, Math.PI * 2.15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.sage;
      ctx.beginPath();
      ctx.arc(sx + 52, GROUND_Y - 40, 22, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Flour barrel + pantry crate stack
      ctx.fillStyle = PALETTE.cedar;
      ctx.fillRect(sx + 6, sy + 12, cv.width - 12, cv.height - 12);
      ctx.strokeRect(sx + 6, sy + 12, cv.width - 12, cv.height - 12);
      ctx.fillStyle = PALETTE.steelDark;
      ctx.fillRect(sx + 6, sy + 26, cv.width - 12, 7);
      ctx.fillRect(sx + 6, sy + 56, cv.width - 12, 7);
      ctx.fillStyle = PALETTE.cream;
      ctx.beginPath();
      ctx.ellipse(sx + cv.width * 0.5, sy + 12, cv.width * 0.4, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Subtle wooden prompt tag when turkey approaches cover
    if (tk.nearCover === cv && !tk.hiding && state.screen === 'play') {
      ctx.fillStyle = PALETTE.espresso;
      ctx.fillRect(sx + cv.width * 0.5 - 32, sy - 30, 64, 22);
      ctx.fillStyle = PALETTE.cream;
      ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('S: HIDE', sx + cv.width * 0.5, sy - 15);
    }
    ctx.restore();
  }
}

function drawCarvingKnife(ctx, x, y, width, height, angle, time) {
  ctx.save();
  ctx.translate(x + width * 0.5, y + height * 0.5);
  ctx.rotate(angle);
  ctx.scale(1.32, 1.32);

  // Wooden riveted handle (right side when flying left)
  ctx.fillStyle = PALETTE.cedar;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(12, -8, 30, 16, 5);
  ctx.fill();
  ctx.stroke();

  // Brass bolster & rivets
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(9, -9, 5, 18);
  ctx.beginPath();
  ctx.arc(21, 0, 2.5, 0, Math.PI * 2);
  ctx.arc(33, 0, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Gleaming wide-bellied carving steel blade pointing left
  ctx.fillStyle = PALETTE.steelLight;
  ctx.beginPath();
  ctx.moveTo(12, -10);
  ctx.lineTo(-46, -5);
  ctx.quadraticCurveTo(-56, 3, -34, 13);
  ctx.lineTo(12, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Keen cutting edge bevel
  ctx.fillStyle = PALETTE.steelMid;
  ctx.beginPath();
  ctx.moveTo(11, 3);
  ctx.lineTo(-37, 7);
  ctx.lineTo(-34, 11);
  ctx.lineTo(11, 9);
  ctx.closePath();
  ctx.fill();

  // Bright blade glint & tip sparkle
  const glintAlpha = 0.65 + 0.35 * Math.sin(time * 10);
  ctx.fillStyle = `rgba(255, 252, 238, ${glintAlpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.moveTo(-28, -6);
  ctx.lineTo(-10, -8);
  ctx.lineTo(-18, 3);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function drawHazards(ctx, state) {
  for (let i = 0; i < state.hazards.length; i += 1) {
    const hz = state.hazards[i];
    const sx = hz.x - state.distancePx;
    if (sx > CANVAS_WIDTH + 160 || sx + hz.width < -180) continue;

    let sy = GROUND_Y - hz.yBottomOffset - hz.height;
    if (hz.kind === 'knife_swing') {
      sy += Math.sin(state.time * 4.2 + hz.phase) * 18 * 0.35;
    }

    ctx.save();
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;

    if (hz.kind === 'hay_bale' || hz.kind === 'hay_stack_tall') {
      ctx.fillStyle = PALETTE.goldAmber;
      ctx.beginPath();
      ctx.roundRect(sx, sy, hz.width, hz.height, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(sx + 8, sy + hz.height * 0.35, hz.width - 16, 6);
      ctx.fillStyle = PALETTE.barnRed;
      ctx.fillRect(sx + 16, sy, 6, hz.height);
      ctx.fillRect(sx + hz.width - 22, sy, 6, hz.height);
    } else if (hz.kind === 'fence_bar' || hz.kind === 'scarecrow_arm') {
      // Elevated wooden beam / scarecrow rail to duck under
      ctx.fillStyle = PALETTE.bark;
      ctx.fillRect(sx + hz.width - 14, sy, 12, hz.height + hz.yBottomOffset);
      ctx.strokeRect(sx + hz.width - 14, sy, 12, hz.height + hz.yBottomOffset);
      ctx.fillStyle = PALETTE.cedar;
      ctx.beginPath();
      ctx.roundRect(sx, sy + 8, hz.width, 22, 5);
      ctx.fill();
      ctx.stroke();
      if (hz.kind === 'scarecrow_arm') {
        ctx.fillStyle = PALETTE.scarfCrimson;
        ctx.beginPath();
        ctx.moveTo(sx + 18, sy + 30);
        ctx.lineTo(sx + 10, sy + 52);
        ctx.lineTo(sx + 28, sy + 46);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (hz.kind === 'barrel') {
      const cx = sx + hz.width * 0.5;
      const cy = sy + hz.height * 0.5;
      ctx.translate(cx, cy);
      ctx.rotate(-state.time * 4.5);
      ctx.fillStyle = PALETTE.cedar;
      ctx.beginPath();
      ctx.arc(0, 0, hz.width * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = PALETTE.steelDark;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, hz.width * 0.34, 0, Math.PI * 2);
      ctx.stroke();
    } else if (hz.kind === 'giant_pumpkin' || hz.kind === 'rolling_pumpkin') {
      const cx = sx + hz.width * 0.5;
      const cy = sy + hz.height * 0.54;
      ctx.translate(cx, cy);
      if (hz.kind === 'rolling_pumpkin') ctx.rotate(-state.time * 5.2);
      ctx.fillStyle = PALETTE.burntOrange;
      ctx.beginPath();
      ctx.ellipse(0, 0, hz.width * 0.5, hz.height * 0.44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.pumpkin;
      ctx.beginPath();
      ctx.ellipse(0, 0, hz.width * 0.28, hz.height * 0.43, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.sage;
      ctx.fillRect(-5, -hz.height * 0.52, 10, 12);
    } else if (hz.kind === 'cart') {
      ctx.fillStyle = PALETTE.cedar;
      ctx.fillRect(sx + 6, sy + 8, hz.width - 14, hz.height - 22);
      ctx.strokeRect(sx + 6, sy + 8, hz.width - 14, hz.height - 22);
      ctx.fillStyle = PALETTE.pumpkin;
      ctx.beginPath();
      ctx.arc(sx + 34, sy + 10, 16, Math.PI, 0);
      ctx.arc(sx + 64, sy + 10, 18, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.bark;
      ctx.beginPath();
      ctx.arc(sx + 26, GROUND_Y - 14, 15, 0, Math.PI * 2);
      ctx.arc(sx + hz.width - 26, GROUND_Y - 14, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (hz.kind === 'oven') {
      // Roaring Thanksgiving Kitchen Oven
      const glow = ctx.createRadialGradient(sx + hz.width * 0.5, sy + 64, 12, sx + hz.width * 0.5, sy + 64, 125);
      glow.addColorStop(0, 'rgba(255, 118, 36, 0.52)');
      glow.addColorStop(1, 'rgba(255, 107, 36, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(sx - 50, sy - 40, hz.width + 100, hz.height + 70);

      // Brick oven frame & chimney stack
      ctx.fillStyle = '#8F3822';
      ctx.beginPath();
      ctx.roundRect(sx, sy, hz.width, hz.height, [14, 14, 4, 4]);
      ctx.fill();
      ctx.stroke();

      // Cast-iron rim & stove top
      ctx.fillStyle = '#382B27';
      ctx.fillRect(sx - 4, sy - 8, hz.width + 8, 16);
      ctx.strokeRect(sx - 4, sy - 8, hz.width + 8, 16);

      // Open firebox glowing interior
      ctx.fillStyle = '#2A120A';
      ctx.beginPath();
      ctx.roundRect(sx + 14, sy + 24, hz.width - 28, 62, [28, 28, 6, 6]);
      ctx.fill();
      ctx.stroke();

      // Animated roaring oven flames
      const flicker = Math.sin(state.time * 18 + hz.phase) * 5;
      ctx.fillStyle = PALETTE.hearthEmber;
      ctx.beginPath();
      ctx.moveTo(sx + 20, sy + 84);
      ctx.quadraticCurveTo(sx + 34, sy + 32 + flicker, sx + 48, sy + 72);
      ctx.quadraticCurveTo(sx + 58, sy + 22 - flicker, sx + 72, sy + 72);
      ctx.quadraticCurveTo(sx + 84, sy + 36 + flicker, sx + hz.width - 20, sy + 84);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = PALETTE.goldAmber;
      ctx.beginPath();
      ctx.moveTo(sx + 28, sy + 84);
      ctx.quadraticCurveTo(sx + 44, sy + 46 - flicker * 0.6, sx + 56, sy + 76);
      ctx.quadraticCurveTo(sx + 68, sy + 42 + flicker * 0.6, sx + hz.width - 28, sy + 84);
      ctx.closePath();
      ctx.fill();

      // Cast-iron open oven door lip
      ctx.fillStyle = '#4B3C36';
      ctx.fillRect(sx + 10, sy + 86, hz.width - 20, 12);
      ctx.strokeRect(sx + 10, sy + 86, hz.width - 20, 12);
    } else if (hz.kind === 'knife_swing') {
      // Overhead timber bracket + swinging carving knife
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(sx + hz.width * 0.5, 0);
      ctx.lineTo(sx + hz.width * 0.5, sy + 18);
      ctx.stroke();
      ctx.fillStyle = PALETTE.bark;
      ctx.fillRect(sx + hz.width * 0.5 - 12, sy - 6, 24, 14);
      ctx.strokeRect(sx + hz.width * 0.5 - 12, sy - 6, 24, 14);
      const tilt = Math.sin(state.time * 4.2 + hz.phase) * 0.24;
      drawCarvingKnife(ctx, sx, sy + 12, hz.width, hz.height - 16, tilt, state.time);
    } else if (hz.kind === 'knife_fly') {
      // Speed streaks behind flying carving knife
      ctx.strokeStyle = 'rgba(250, 240, 215, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx + hz.width + 6, sy + 8);
      ctx.lineTo(sx + hz.width + 44, sy + 8);
      ctx.moveTo(sx + hz.width + 12, sy + 18);
      ctx.lineTo(sx + hz.width + 58, sy + 18);
      ctx.stroke();
      drawCarvingKnife(ctx, sx, sy, hz.width, hz.height, 0, state.time);
    } else if (hz.kind === 'roast_pan') {
      ctx.fillStyle = '#C96832';
      ctx.beginPath();
      ctx.roundRect(sx + 4, sy + 14, hz.width - 8, hz.height - 14, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.goldAmber;
      ctx.fillRect(sx - 4, sy + 18, 12, 8);
      ctx.fillRect(sx + hz.width - 8, sy + 18, 12, 8);
      // Steam wisps
      ctx.strokeStyle = 'rgba(250, 240, 215, 0.7)';
      ctx.lineWidth = 2.5;
      for (let s = 0; s < 3; s += 1) {
        const ox = sx + 20 + s * 22;
        const wave = Math.sin(state.time * 5 + s) * 5;
        ctx.beginPath();
        ctx.moveTo(ox, sy + 8);
        ctx.quadraticCurveTo(ox + wave, sy - 8, ox - wave * 0.5, sy - 22);
        ctx.stroke();
      }
    }

    ctx.restore();
  }
}

export function drawItems(ctx, state) {
  for (let i = 0; i < state.items.length; i += 1) {
    const it = state.items[i];
    if (it.collected) continue;
    const sx = it.x - state.distancePx;
    if (sx > CANVAS_WIDTH + 60 || sx < -60) continue;
    const bob = Math.sin(state.time * 5 + it.id * 0.7) * 4;
    const sy = GROUND_Y - it.yOffset - it.height + bob;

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
      // Golden corn cob with sage husk leaves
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
  const gateX = ROUTE_YARDS * PX_PER_YARD - state.distancePx + 455;
  if (gateX > CANVAS_WIDTH + 220 || gateX < -240) return;

  ctx.save();
  // Warm outdoor sunlight beam spilling onto kitchen floor
  const spill = ctx.createLinearGradient(gateX, GROUND_Y, gateX - 180, GROUND_Y + 90);
  spill.addColorStop(0, 'rgba(248, 216, 137, 0.42)');
  spill.addColorStop(1, 'rgba(248, 216, 137, 0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.moveTo(gateX + 12, GROUND_Y);
  ctx.lineTo(gateX + 134, GROUND_Y);
  ctx.lineTo(gateX - 16, CANVAS_HEIGHT);
  ctx.lineTo(gateX - 185, CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Open back doorway into golden pine woods
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(gateX, GROUND_Y - 230, 146, 230);
  const woods = ctx.createLinearGradient(0, GROUND_Y - 220, 0, GROUND_Y);
  woods.addColorStop(0, '#F8D889');
  woods.addColorStop(1, '#5C6F42');
  ctx.fillStyle = woods;
  ctx.fillRect(gateX + 12, GROUND_Y - 216, 122, 216);

  // Distant pine silhouettes inside open doorway
  ctx.fillStyle = PALETTE.moss;
  ctx.beginPath();
  ctx.moveTo(gateX + 26, GROUND_Y);
  ctx.lineTo(gateX + 50, GROUND_Y - 96);
  ctx.lineTo(gateX + 74, GROUND_Y);
  ctx.moveTo(gateX + 72, GROUND_Y);
  ctx.lineTo(gateX + 100, GROUND_Y - 118);
  ctx.lineTo(gateX + 128, GROUND_Y);
  ctx.fill();

  // Wooden "WOODS EXIT" signboard over doorway
  ctx.fillStyle = PALETTE.barnRed;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.fillRect(gateX + 16, GROUND_Y - 260, 114, 34);
  ctx.strokeRect(gateX + 16, GROUND_Y - 260, 114, 34);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WOODS EXIT', gateX + 73, GROUND_Y - 237);
  ctx.restore();
}

export function drawForegroundSilhouettes(ctx, state) {
  const fgShift = state.distancePx * 1.35;
  const step = 460;
  const start = Math.floor(fgShift / step) - 1;
  ctx.save();
  for (let i = start; i <= start + 5; i += 1) {
    const fx = i * step - fgShift;
    if (state.zoneId === 2) {
      // Foreground rustic timber rafters along top corners and counter pots along bottom edge
      ctx.fillStyle = 'rgba(40, 22, 14, 0.86)';
      ctx.fillRect(fx + 30, 0, 28, 38);
      ctx.beginPath();
      ctx.moveTo(fx + 58, 0);
      ctx.lineTo(fx + 96, 0);
      ctx.lineTo(fx + 58, 34);
      ctx.closePath();
      ctx.fill();

      // Foreground kettle rim silhouette along bottom edge
      ctx.fillStyle = 'rgba(40, 22, 14, 0.9)';
      ctx.beginPath();
      ctx.roundRect(fx + 190, CANVAS_HEIGHT - 36, 118, 44, 12);
      ctx.fill();
    } else {
      // Foreground wooden fence post & grass blades passing close along bottom edge
      ctx.fillStyle = 'rgba(46, 26, 17, 0.88)';
      ctx.fillRect(fx + 28, CANVAS_HEIGHT - 68, 20, 68);
      ctx.fillRect(fx + 18, CANVAS_HEIGHT - 68, 40, 8);

      // Grass blade clusters at bottom foreground
      for (let g = 0; g < 5; g += 1) {
        const gx = fx + 150 + g * 14;
        ctx.beginPath();
        ctx.moveTo(gx, CANVAS_HEIGHT);
        ctx.quadraticCurveTo(gx - 8, CANVAS_HEIGHT - 40 - (g % 2) * 14, gx + 4, CANVAS_HEIGHT - 54 - (g % 3) * 10);
        ctx.quadraticCurveTo(gx + 10, CANVAS_HEIGHT - 22, gx + 12, CANVAS_HEIGHT);
        ctx.fill();
      }

      // Close-up silhouette pumpkin with curled stem at bottom edge
      ctx.beginPath();
      ctx.ellipse(fx + 320, CANVAS_HEIGHT - 8, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(fx + 316, CANVAS_HEIGHT - 38, 8, 12);
    }
  }
  ctx.restore();
}

export function drawParticlesAndLeaves(ctx, state) {
  ctx.save();
  const isKitchen = state.zoneId === 2;
  const leafPalette = [PALETTE.burntOrange, PALETTE.goldAmber, PALETTE.scarfCrimson];
  for (let i = 0; i < state.ambientLeaves.length; i += 1) {
    const leaf = state.ambientLeaves[i];
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    if (isKitchen) {
      // Warm drifting hearth embers & golden flour motes inside The Kitchen
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 138, 56, 0.72)' : 'rgba(250, 240, 215, 0.48)';
      ctx.beginPath();
      ctx.arc(0, 0, i % 2 === 0 ? 3.5 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(leaf.rot);
      ctx.fillStyle = leafPalette[leaf.tone % leafPalette.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, leaf.size, leaf.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = 0; i < state.particles.length; i += 1) {
    const p = state.particles[i];
    const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    if (p.kind === 'feather') {
      ctx.fillStyle = p.tone === 0 ? PALETTE.burntOrange : p.tone === 1 ? PALETTE.goldAmber : PALETTE.cedar;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'ember') {
      ctx.fillStyle = p.tone === 0 ? PALETTE.hearthEmber : PALETTE.goldAmber;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = PALETTE.wheat;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
    } else {
      ctx.fillStyle = 'rgba(240, 223, 184, 0.72)';
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = 0; i < state.popups.length; i += 1) {
    const pop = state.popups[i];
    const alpha = Math.max(0, Math.min(1, pop.life / pop.maxLife));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = 'bold 20px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.tone === 'alert' ? '#FF9466' : pop.tone === 'sage' ? '#C2E094' : PALETTE.wheat;
    ctx.fillText(pop.text, pop.x, pop.y);
    ctx.restore();
  }
  ctx.restore();
}

export function drawSceneBackground(ctx, state) {
  if (state.zoneId === 2) {
    drawKitchenBackdrop(ctx, state);
  } else {
    drawOutdoorBackdrop(ctx, state, state.zoneId === 1);
  }
  drawGround(ctx, state);
  drawEscapeGate(ctx, state);

  // Subtle storybook paper grain overlay
  const grain = getGrainPattern(ctx);
  if (grain) {
    ctx.save();
    ctx.fillStyle = grain;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.restore();
  }
}
