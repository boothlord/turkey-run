// Woodblock / linocut storybook multi-layer backgrounds, architecture, hazards, props, and escape gate.
import { CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_Y, PALETTE, PX_PER_YARD, ROUTE_YARDS } from './config.js';
import { drawChiselStrokes, getHatchPattern, getPaperPattern } from './printcraft.js';

function drawRibbonCloud(ctx, x, y, scale, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * flip, scale);

  // Folk-art scrolled cloud base shadow
  ctx.fillStyle = 'rgba(164, 59, 24, 0.28)';
  ctx.beginPath();
  ctx.moveTo(-64, 14);
  ctx.quadraticCurveTo(-50, -6, -24, -4);
  ctx.bezierCurveTo(-10, -24, 24, -26, 36, -6);
  ctx.quadraticCurveTo(60, -10, 74, 14);
  ctx.closePath();
  ctx.fill();

  // Warm cream woodcut cloud body with flat horizontal base & ink contour
  ctx.fillStyle = PALETTE.cream;
  ctx.strokeStyle = PALETTE.bark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-62, 10);
  ctx.bezierCurveTo(-72, 2, -58, -12, -40, -6);
  ctx.bezierCurveTo(-28, -28, 12, -32, 26, -10);
  ctx.bezierCurveTo(44, -20, 68, -8, 66, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Engraved horizontal linocut cloud striations
  ctx.strokeStyle = 'rgba(199, 169, 116, 0.65)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-42, 4);
  ctx.lineTo(48, 4);
  ctx.moveTo(-24, -4);
  ctx.lineTo(32, -4);
  ctx.stroke();
  ctx.restore();
}

function drawGnarledTree(ctx, x, groundY, scale, shadeCol, mainCol, highlightCol) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  // Twisting woodblock trunk & forked limbs
  ctx.fillStyle = PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(-9, -38, -10, -88);
  ctx.lineTo(-34, -122);
  ctx.lineTo(-24, -128);
  ctx.lineTo(-2, -98);
  ctx.lineTo(6, -128);
  ctx.lineTo(15, -124);
  ctx.lineTo(12, -92);
  ctx.lineTo(36, -118);
  ctx.lineTo(42, -110);
  ctx.lineTo(13, -76);
  ctx.quadraticCurveTo(10, -34, 18, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Organic multi-lobed scalloped foliage silhouette (deep back layer + lit upper crown)
  const traceCanopy = (ox, oy, rx, ry) => {
    ctx.beginPath();
    ctx.moveTo(ox - rx, oy);
    ctx.bezierCurveTo(ox - rx * 1.15, oy - ry * 0.65, ox - rx * 0.55, oy - ry * 1.12, ox - rx * 0.15, oy - ry * 0.96);
    ctx.bezierCurveTo(ox + rx * 0.05, oy - ry * 1.24, ox + rx * 0.58, oy - ry * 1.12, ox + rx * 0.72, oy - ry * 0.78);
    ctx.bezierCurveTo(ox + rx * 1.15, oy - ry * 0.68, ox + rx * 1.12, oy - ry * 0.06, ox + rx * 0.76, oy + ry * 0.14);
    ctx.bezierCurveTo(ox + rx * 0.42, oy + ry * 0.34, ox - rx * 0.46, oy + ry * 0.34, ox - rx * 0.78, oy + ry * 0.14);
    ctx.closePath();
  };

  ctx.fillStyle = shadeCol;
  traceCanopy(-2, -128, 60, 56);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = mainCol;
  traceCanopy(4, -135, 48, 45);
  ctx.fill();

  // Linocut chisel highlight ribs carved into canopy
  drawChiselStrokes(
    ctx,
    [
      [-18, -162, 2, -172, 20, -162],
      [-32, -142, -14, -152, 4, -144],
      [10, -146, 26, -152, 36, -138],
      [-16, -124, 4, -130, 24, -124],
    ],
    highlightCol,
    2.4,
  );
  ctx.restore();
}

function drawBarnComplex(ctx, x, baseY, time) {
  ctx.save();
  ctx.translate(x, baseY);
  const woodGrain = getHatchPattern(ctx, 'wood');

  // Cylindrical stone silo with mortar courses & domed roof
  ctx.fillStyle = '#B89E72';
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.8;
  ctx.fillRect(158, -178, 46, 178);
  ctx.strokeRect(158, -178, 46, 178);
  ctx.strokeStyle = 'rgba(51, 28, 19, 0.35)';
  ctx.lineWidth = 1.6;
  for (let sy = -152; sy < -10; sy += 26) {
    ctx.beginPath();
    ctx.moveTo(158, sy);
    ctx.lineTo(204, sy);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.barnRed;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.arc(181, -178, 24, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Timber gambrel barn with plank striations & roof overhang
  ctx.fillStyle = PALETTE.barnRed;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -112);
  ctx.lineTo(28, -162);
  ctx.lineTo(84, -188);
  ctx.lineTo(140, -162);
  ctx.lineTo(168, -112);
  ctx.lineTo(168, 0);
  ctx.closePath();
  ctx.fill();
  if (woodGrain) {
    ctx.fillStyle = woodGrain;
    ctx.fill();
  }
  ctx.stroke();

  // Vertical wood siding lines
  ctx.strokeStyle = 'rgba(26, 15, 10, 0.32)';
  ctx.lineWidth = 1.4;
  for (let bx = 18; bx < 160; bx += 22) {
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx, bx > 30 && bx < 138 ? -160 : -112);
    ctx.stroke();
  }

  // Cupola & shingled gambrel roof ridge
  ctx.fillStyle = PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.fillRect(72, -214, 24, 26);
  ctx.strokeRect(72, -214, 24, 26);
  ctx.beginPath();
  ctx.moveTo(68, -214);
  ctx.lineTo(84, -228);
  ctx.lineTo(100, -214);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-6, -108);
  ctx.lineTo(28, -162);
  ctx.lineTo(84, -188);
  ctx.lineTo(140, -162);
  ctx.lineTo(174, -108);
  ctx.stroke();

  // Double cross-braced sliding barn doors + golden hayloft window
  ctx.fillStyle = PALETTE.cranberry;
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 2.6;
  ctx.fillRect(48, -78, 72, 78);
  ctx.strokeRect(48, -78, 72, 78);
  ctx.beginPath();
  ctx.moveTo(84, -78);
  ctx.lineTo(84, 0);
  ctx.moveTo(48, -78);
  ctx.lineTo(84, 0);
  ctx.moveTo(84, -78);
  ctx.lineTo(48, 0);
  ctx.moveTo(84, -78);
  ctx.lineTo(120, 0);
  ctx.moveTo(120, -78);
  ctx.lineTo(84, 0);
  ctx.stroke();

  ctx.fillStyle = PALETTE.goldAmber;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.fillRect(68, -142, 32, 30);
  ctx.strokeRect(68, -142, 32, 30);
  ctx.strokeStyle = PALETTE.cream;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, -142);
  ctx.lineTo(84, -112);
  ctx.moveTo(68, -127);
  ctx.lineTo(100, -127);
  ctx.stroke();

  // Cross-braced lattice timber windmill
  ctx.save();
  ctx.translate(-38, -150);
  ctx.strokeStyle = PALETTE.bark;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-16, 150);
  ctx.lineTo(-3, 0);
  ctx.lineTo(3, 0);
  ctx.lineTo(16, 150);
  ctx.moveTo(-11, 95);
  ctx.lineTo(9, 60);
  ctx.moveTo(11, 95);
  ctx.lineTo(-9, 60);
  ctx.stroke();

  ctx.rotate(time * 0.72);
  for (let b = 0; b < 6; b += 1) {
    ctx.rotate(Math.PI / 3);
    ctx.fillStyle = PALETTE.linen;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-9, -46);
    ctx.lineTo(8, -40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function drawColonialFarmhouse(ctx, x, baseY, time) {
  ctx.save();
  ctx.translate(x, baseY);

  // Brick chimney + curling woodcut smoke rings
  ctx.fillStyle = PALETTE.cranberry;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.fillRect(98, -170, 22, 72);
  ctx.strokeRect(98, -170, 22, 72);

  ctx.strokeStyle = 'rgba(244, 230, 196, 0.55)';
  ctx.lineWidth = 2.4;
  for (let s = 0; s < 3; s += 1) {
    const sy = -182 - s * 22;
    const sx = 108 + Math.sin(time * 2 + s) * 7 + s * 6;
    ctx.beginPath();
    ctx.arc(sx, sy, 6 + s * 3, 0.2, Math.PI * 1.6);
    ctx.stroke();
  }

  // Timber-and-plaster clapboard cottage body
  ctx.fillStyle = PALETTE.linen;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.8;
  ctx.fillRect(0, -104, 144, 104);
  ctx.strokeRect(0, -104, 144, 104);

  // Clapboard woodcut lines
  ctx.strokeStyle = 'rgba(51, 28, 19, 0.26)';
  ctx.lineWidth = 1.3;
  for (let py = -88; py < 0; py += 16) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(144, py);
    ctx.stroke();
  }

  // Steep pitched cedar-shingle gable roof
  ctx.fillStyle = PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-14, -98);
  ctx.lineTo(72, -164);
  ctx.lineTo(158, -98);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm glowing cottage windows + timber door
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(20, -78, 34, 34);
  ctx.strokeRect(20, -78, 34, 34);
  ctx.fillRect(90, -78, 34, 34);
  ctx.strokeRect(90, -78, 34, 34);
  ctx.fillStyle = PALETTE.cedar;
  ctx.fillRect(58, -56, 28, 56);
  ctx.strokeRect(58, -56, 28, 56);

  // Conical harvest hayrick beside house
  ctx.fillStyle = PALETTE.ochre;
  ctx.beginPath();
  ctx.moveTo(166, 0);
  ctx.quadraticCurveTo(176, -86, 206, -98);
  ctx.quadraticCurveTo(236, -86, 246, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  drawChiselStrokes(ctx, [[184, -18, 192, -56, 204, -84], [218, -16, 214, -52, 208, -82]], PALETTE.goldAmber, 2);
  ctx.restore();
}

function drawWellAndWoodpile(ctx, x, baseY) {
  ctx.save();
  ctx.translate(x, baseY);
  // Roofed fieldstone well
  ctx.fillStyle = '#9D8E7A';
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.fillRect(10, -44, 62, 44);
  ctx.strokeRect(10, -44, 62, 44);
  ctx.fillStyle = PALETTE.bark;
  ctx.fillRect(14, -104, 7, 60);
  ctx.fillRect(61, -104, 7, 60);
  ctx.fillStyle = PALETTE.cranberry;
  ctx.beginPath();
  ctx.moveTo(-2, -98);
  ctx.lineTo(41, -130);
  ctx.lineTo(84, -98);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Stacked split cordwood pile
  for (let row = 0; row < 3; row += 1) {
    const count = 4 - row;
    for (let col = 0; col < count; col += 1) {
      const lx = 104 + col * 18 + row * 9;
      const ly = -10 - row * 16;
      ctx.fillStyle = PALETTE.cedar;
      ctx.beginPath();
      ctx.arc(lx, ly, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.linen;
      ctx.beginPath();
      ctx.arc(lx, ly, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawOutdoorBackdrop(ctx, state, isPumpkinZone) {
  // Twilight-plum-to-burnt-ochre-to-gold gradient sky (distinct from flat orange)
  const sky = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  if (isPumpkinZone) {
    sky.addColorStop(0, '#593334');
    sky.addColorStop(0.32, '#C8642B');
    sky.addColorStop(0.72, '#EEA74E');
    sky.addColorStop(1, '#FCE3A4');
  } else {
    sky.addColorStop(0, '#4E2E36');
    sky.addColorStop(0.3, '#BF5F2A');
    sky.addColorStop(0.7, '#EC9E46');
    sky.addColorStop(1, '#FCE5AC');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_WIDTH, GROUND_Y);

  // Carved woodblock sunburst + concentric halo rings
  const sunX = isPumpkinZone ? 915 : 980;
  const sunY = isPumpkinZone ? 168 : 192;
  const glow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 280);
  glow.addColorStop(0, 'rgba(255, 245, 204, 0.96)');
  glow.addColorStop(0.38, 'rgba(244, 188, 74, 0.42)');
  glow.addColorStop(1, 'rgba(212, 91, 34, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 280, sunY - 280, 560, 560);

  // Crisp woodcut radial sunburst wedges
  ctx.save();
  ctx.fillStyle = 'rgba(252, 229, 172, 0.14)';
  for (let i = 0; i < 16; i += 1) {
    const a1 = (i * Math.PI * 2) / 16 + state.time * 0.015;
    const a2 = a1 + Math.PI / 32;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(a1) * 950, sunY + Math.sin(a1) * 950);
    ctx.lineTo(sunX + Math.cos(a2) * 950, sunY + Math.sin(a2) * 950);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(252, 229, 172, 0.48)';
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.arc(sunX, sunY, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  ctx.fillStyle = '#FFF5D4';
  ctx.strokeStyle = PALETTE.ochre;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Folk-art scrolled ribbon clouds
  const cloudDrift = state.distancePx * 0.04 + state.time * 9;
  for (let i = 0; i < 5; i += 1) {
    const cx = ((i * 310 - cloudDrift) % 1620 + 1620) % 1620 - 160;
    const cy = 94 + (i % 3) * 42;
    drawRibbonCloud(ctx, cx, cy, 0.78 + (i % 2) * 0.24, i % 2 === 0 ? 1 : -1);
  }

  // Migrating geese silhouette V-flock
  const birdShift = (state.time * 28 + state.distancePx * 0.06) % 1400;
  const flockX = 1320 - birdShift;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.4;
  for (let b = 0; b < 5; b += 1) {
    const bx = flockX + b * 24;
    const by = 122 + Math.abs(b - 2) * 13 + Math.sin(state.time * 6 + b) * 3;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by - 3);
    ctx.quadraticCurveTo(bx - 3, by - 8, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 8, bx + 9, by - 3);
    ctx.stroke();
  }

  // Far dusk-plum mountain & treeline ridge (0.12x parallax)
  const farShift = state.distancePx * 0.12;
  ctx.fillStyle = PALETTE.duskPlum;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= CANVAS_WIDTH + 24; x += 24) {
    const wx = x + farShift;
    const spire = Math.abs(Math.sin(wx * 0.031)) * 16;
    const hy = 398 + Math.sin(wx * 0.004) * 38 + Math.cos(wx * 0.002) * 20 - spire;
    ctx.lineTo(x, hy);
  }
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Mid-far rolling hills with diagonal carved linocut furrows (0.26x parallax)
  const midShift = state.distancePx * 0.26;
  ctx.fillStyle = isPumpkinZone ? '#87411D' : '#9B5022';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= CANVAS_WIDTH + 32; x += 32) {
    const wx = x + midShift;
    const hy = 462 + Math.sin(wx * 0.0056 + 1.1) * 28 + Math.cos(wx * 0.0026) * 16;
    ctx.lineTo(x, hy);
  }
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  const hatch = getHatchPattern(ctx, 'dark');
  if (hatch) {
    ctx.fillStyle = hatch;
    ctx.fill();
  }
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Mid-far varied storybook buildings & gnarled woodblock oaks (0.36x parallax)
  const propShift = state.distancePx * 0.36;
  const span = 880;
  const startCell = Math.floor(propShift / span) - 1;
  for (let cell = startCell; cell <= startCell + 3; cell += 1) {
    const bx = cell * span - propShift;
    const variant = ((cell % 3) + 3) % 3;
    drawGnarledTree(ctx, bx + 78, 494, 0.94, PALETTE.deepRust, PALETTE.burntOrange, PALETTE.goldAmber);
    if (variant === 0) {
      drawBarnComplex(ctx, bx + 225, 496, state.time);
    } else if (variant === 1) {
      drawColonialFarmhouse(ctx, bx + 215, 496, state.time);
    } else {
      drawGnarledTree(ctx, bx + 265, 498, 1.14, PALETTE.cranberry, PALETTE.deepRust, PALETTE.pumpkin);
      drawWellAndWoodpile(ctx, bx + 360, 498);
    }
    drawGnarledTree(ctx, bx + 538, 498, 1.04, PALETTE.deepRust, PALETTE.goldAmber, PALETTE.wheat);
    drawGnarledTree(ctx, bx + 704, 494, 0.88, PALETTE.cranberry, PALETTE.scarfCrimson, PALETTE.pumpkin);
  }

  // Dense cornfield or pumpkin vine ridge (0.56x parallax)
  const ridgeShift = state.distancePx * 0.56;
  ctx.fillStyle = isPumpkinZone ? '#5B2E17' : '#6A3818';
  ctx.fillRect(0, 508, CANVAS_WIDTH, GROUND_Y - 508);

  const itemStep = 86;
  const firstIdx = Math.floor(ridgeShift / itemStep) - 1;
  for (let i = firstIdx; i <= firstIdx + 17; i += 1) {
    const rx = i * itemStep - ridgeShift;
    if (isPumpkinZone) {
      ctx.fillStyle = PALETTE.moss;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(rx + 28, 534, 34, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = i % 2 === 0 ? PALETTE.pumpkin : PALETTE.burntOrange;
      ctx.beginPath();
      ctx.ellipse(rx + 28, 524, 19, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(rx + 28, 524, 9, 15, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const lean = ((i % 3) - 1) * 6 + Math.sin(state.time * 2.4 + i) * 3.5;
      const topH = 446 + (i % 3) * 8;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(rx + 22, 536);
      ctx.quadraticCurveTo(rx + 22 + lean, 490, rx + 26 + lean * 1.3, topH);
      ctx.stroke();
      ctx.strokeStyle = PALETTE.ochre;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Paired arching ribbon corn leaves & top feather tassel
      ctx.fillStyle = i % 2 === 0 ? '#D99B2B' : '#C28222';
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(rx + 22 + lean * 0.4, 496);
      ctx.quadraticCurveTo(rx - 3, 480, rx - 9, 504);
      ctx.quadraticCurveTo(rx + 9, 494, rx + 22 + lean * 0.4, 502);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(rx + 24 + lean * 0.7, 482);
      ctx.quadraticCurveTo(rx + 46, 466, rx + 52, 490);
      ctx.quadraticCurveTo(rx + 36, 482, rx + 24 + lean * 0.7, 488);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Tassel forks
      ctx.strokeStyle = PALETTE.wheat;
      ctx.lineWidth = 1.5;
      const tx = rx + 26 + lean * 1.3;
      ctx.beginPath();
      ctx.moveTo(tx, topH);
      ctx.lineTo(tx - 6, topH - 10);
      ctx.moveTo(tx, topH);
      ctx.lineTo(tx + 5, topH - 12);
      ctx.stroke();
    }
  }

  // Hand-split cedar fence with notched posts (0.72x parallax)
  const fenceShift = state.distancePx * 0.72;
  const postStep = 148;
  const pStart = Math.floor(fenceShift / postStep) - 1;
  ctx.fillStyle = PALETTE.cedar;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.fillRect(0, 536, CANVAS_WIDTH, 9);
  ctx.strokeRect(0, 536, CANVAS_WIDTH, 9);
  ctx.fillRect(0, 560, CANVAS_WIDTH, 9);
  ctx.strokeRect(0, 560, CANVAS_WIDTH, 9);
  for (let i = pStart; i <= pStart + 11; i += 1) {
    const px = i * postStep - fenceShift;
    const tilt = ((i % 3) - 1) * 0.03;
    ctx.save();
    ctx.translate(px + 8, 592);
    ctx.rotate(tilt);
    ctx.fillStyle = PALETTE.bark;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(-9, -70);
    ctx.lineTo(0, -76);
    ctx.lineTo(9, -70);
    ctx.lineTo(8, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawKitchenBackdrop(ctx, state) {
  // Smoked pine upper plaster & colonial half-timber beams
  const wall = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  wall.addColorStop(0, '#3D2218');
  wall.addColorStop(0.42, '#6A3A23');
  wall.addColorStop(1, '#8C4E2C');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_WIDTH, GROUND_Y);

  const wallShift = state.distancePx * 0.45;
  const baySpan = 640;
  const bayStart = Math.floor(wallShift / baySpan) - 1;

  // Running-bond terracotta & soot-umber masonry dado (replaces generic checkerboard)
  const brickH = 26;
  const brickW = 68;
  const brickTop = 326;
  for (let row = 0; row < 6; row += 1) {
    const py = brickTop + row * brickH;
    const rowOff = (row % 2) * (brickW * 0.5);
    const startCol = Math.floor((wallShift - rowOff) / brickW) - 1;
    for (let col = startCol; col <= startCol + 22; col += 1) {
      const px = col * brickW + rowOff - wallShift;
      const tone = Math.abs(col * 7 + row * 13) % 3;
      ctx.fillStyle = tone === 0 ? '#7E3520' : tone === 1 ? '#6A2B1B' : '#904528';
      ctx.fillRect(px + 2, py + 2, brickW - 4, brickH - 4);
    }
  }
  const brickHatch = getHatchPattern(ctx, 'dark');
  if (brickHatch) {
    ctx.fillStyle = brickHatch;
    ctx.fillRect(0, brickTop, CANVAS_WIDTH, GROUND_Y - brickTop);
  }

  // Carved timber dado rail & dark wainscot panel strip
  ctx.fillStyle = PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.fillRect(0, 314, CANVAS_WIDTH, 14);
  ctx.strokeRect(0, 314, CANVAS_WIDTH, 14);
  ctx.fillStyle = '#3A1F14';
  ctx.fillRect(0, 480, CANVAS_WIDTH, GROUND_Y - 480);

  for (let b = bayStart; b <= bayStart + 3; b += 1) {
    const bx = b * baySpan - wallShift;

    // Tudor timber framing post & diagonal braces
    ctx.fillStyle = PALETTE.espresso;
    ctx.fillRect(bx + 12, 24, 22, 290);
    ctx.fillRect(bx + 492, 24, 22, 290);
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(bx + 24, 72);
    ctx.lineTo(bx + 68, 28);
    ctx.moveTo(bx + 502, 72);
    ctx.lineTo(bx + 458, 28);
    ctx.stroke();

    // Warm aged lime-plaster upper bay inset behind window & shelves
    ctx.fillStyle = '#B88D5B';
    ctx.fillRect(bx + 48, 44, 434, 266);
    const paper = getPaperPattern(ctx);
    if (paper) {
      ctx.fillStyle = paper;
      ctx.fillRect(bx + 48, 44, 434, 266);
    }
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.strokeRect(bx + 48, 44, 434, 266);

    // Arched dusk window with barn silhouette & parted cloth curtains
    ctx.save();
    ctx.fillStyle = PALETTE.espresso;
    ctx.beginPath();
    ctx.moveTo(bx + 76, 268);
    ctx.lineTo(bx + 76, 146);
    ctx.arc(bx + 148, 146, 72, Math.PI, 0);
    ctx.lineTo(bx + 220, 268);
    ctx.closePath();
    ctx.fill();

    const winSky = ctx.createLinearGradient(0, 82, 0, 258);
    winSky.addColorStop(0, '#5A2C2E');
    winSky.addColorStop(0.55, '#DF7633');
    winSky.addColorStop(1, '#FCE3A4');
    ctx.fillStyle = winSky;
    ctx.beginPath();
    ctx.moveTo(bx + 86, 258);
    ctx.lineTo(bx + 86, 148);
    ctx.arc(bx + 148, 148, 62, Math.PI, 0);
    ctx.lineTo(bx + 210, 258);
    ctx.closePath();
    ctx.fill();

    // Outside barn silhouette & dusk light beam
    ctx.fillStyle = '#331A14';
    ctx.beginPath();
    ctx.moveTo(bx + 86, 258);
    ctx.lineTo(bx + 86, 214);
    ctx.lineTo(bx + 142, 186);
    ctx.lineTo(bx + 184, 206);
    ctx.lineTo(bx + 210, 214);
    ctx.lineTo(bx + 210, 258);
    ctx.closePath();
    ctx.fill();

    // Wood mullions & draped crimson curtain folds
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx + 148, 86);
    ctx.lineTo(bx + 148, 258);
    ctx.moveTo(bx + 86, 174);
    ctx.lineTo(bx + 210, 174);
    ctx.stroke();

    ctx.fillStyle = PALETTE.cranberry;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(bx + 84, 142);
    ctx.quadraticCurveTo(bx + 114, 176, bx + 92, 258);
    ctx.lineTo(bx + 84, 258);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Varied wrought-iron kitchen rack (pot, long-handled skillet, ladle, dried herbs)
    ctx.fillStyle = PALETTE.espresso;
    ctx.fillRect(bx + 258, 72, 206, 8);
    // Hammered copper kettle pot with domed lid & side brass ears
    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(bx + 292, 80);
    ctx.lineTo(bx + 292, 114);
    ctx.stroke();
    ctx.fillStyle = '#C9652B';
    ctx.beginPath();
    ctx.moveTo(bx + 273, 120);
    ctx.lineTo(bx + 311, 120);
    ctx.quadraticCurveTo(bx + 314, 152, bx + 292, 154);
    ctx.quadraticCurveTo(bx + 270, 152, bx + 273, 120);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.goldAmber;
    ctx.beginPath();
    ctx.arc(bx + 292, 120, 18, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Swinging iron skillet
    const sway = Math.sin(state.time * 2 + b) * 0.05;
    ctx.save();
    ctx.translate(bx + 360, 80);
    ctx.rotate(sway);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 48);
    ctx.stroke();
    ctx.fillStyle = PALETTE.steelDark;
    ctx.beginPath();
    ctx.arc(0, 68, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(244, 230, 196, 0.28)';
    ctx.beginPath();
    ctx.arc(-5, 62, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // Tied dried herb & rosemary sprig bundle
    ctx.fillStyle = PALETTE.sage;
    ctx.beginPath();
    ctx.moveTo(bx + 422, 82);
    ctx.quadraticCurveTo(bx + 404, 114, bx + 410, 138);
    ctx.lineTo(bx + 422, 130);
    ctx.lineTo(bx + 434, 140);
    ctx.quadraticCurveTo(bx + 440, 114, bx + 422, 82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = PALETTE.cream;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(bx + 416, 94);
    ctx.lineTo(bx + 428, 94);
    ctx.stroke();

    // Oak spice shelf with stoneware crocks & tallow candle
    ctx.fillStyle = PALETTE.bark;
    ctx.fillRect(bx + 254, 214, 212, 14);
    ctx.strokeRect(bx + 254, 214, 212, 14);
    const crockCols = [PALETTE.cream, PALETTE.burntOrange, PALETTE.moss];
    for (let c = 0; c < 3; c += 1) {
      const jx = bx + 274 + c * 52;
      ctx.fillStyle = crockCols[c];
      ctx.fillRect(jx, 174 + (c % 2) * 8, 26, 40 - (c % 2) * 8);
      ctx.strokeRect(jx, 174 + (c % 2) * 8, 26, 40 - (c % 2) * 8);
    }

    // Chimney masonry hood with glowing tallow sconce lantern
    ctx.fillStyle = '#732F1C';
    ctx.fillRect(bx + 514, 24, 114, 290);
    ctx.strokeRect(bx + 514, 24, 114, 290);
    const lx = bx + 571;
    const lGlow = ctx.createRadialGradient(lx, 134, 6, lx, 134, 116);
    lGlow.addColorStop(0, 'rgba(255, 224, 128, 0.65)');
    lGlow.addColorStop(1, 'rgba(255, 140, 40, 0)');
    ctx.fillStyle = lGlow;
    ctx.fillRect(lx - 116, 18, 232, 232);
    ctx.fillStyle = PALETTE.goldAmber;
    ctx.fillRect(lx - 11, 120, 22, 28);
    ctx.strokeRect(lx - 11, 120, 22, 28);
  }

  // Heavy charred ceiling timber beam
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 28);
}

function drawGround(ctx, state) {
  const isKitchen = state.zoneId === 2;
  const shift = state.distancePx;

  if (isKitchen) {
    const floorGrad = ctx.createLinearGradient(0, GROUND_Y, 0, CANVAS_HEIGHT);
    floorGrad.addColorStop(0, '#8E532B');
    floorGrad.addColorStop(0.3, '#693B1D');
    floorGrad.addColorStop(1, '#3D2011');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);

    ctx.strokeStyle = PALETTE.espresso;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, GROUND_Y);
    ctx.lineTo(CANVAS_WIDTH, GROUND_Y);
    ctx.stroke();

    const plankStep = 152;
    const pStart = Math.floor(shift / plankStep) - 1;
    ctx.strokeStyle = 'rgba(26, 15, 10, 0.55)';
    ctx.lineWidth = 2.4;
    for (let i = pStart; i <= pStart + 11; i += 1) {
      const px = i * plankStep - shift;
      ctx.beginPath();
      ctx.moveTo(px, GROUND_Y);
      ctx.lineTo(px - 40, CANVAS_HEIGHT);
      ctx.stroke();
      ctx.fillStyle = PALETTE.espresso;
      ctx.fillRect(px + 12, GROUND_Y + 12, 4, 4);
      ctx.fillRect(px - 8, GROUND_Y + 48, 4, 4);
    }
    return;
  }

  // Hand-carved farm earth & grass verge with pebbles and fallen leaves
  const groundGrad = ctx.createLinearGradient(0, GROUND_Y, 0, CANVAS_HEIGHT);
  groundGrad.addColorStop(0, '#AE6C35');
  groundGrad.addColorStop(0.28, '#834B22');
  groundGrad.addColorStop(1, '#432413');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);

  const soilGrain = getHatchPattern(ctx, 'wood');
  if (soilGrain) {
    ctx.fillStyle = soilGrain;
    ctx.fillRect(0, GROUND_Y, CANVAS_WIDTH, CANVAS_HEIGHT - GROUND_Y);
  }

  ctx.fillStyle = state.zoneId === 1 ? '#705D24' : '#5E6C34';
  ctx.fillRect(0, GROUND_Y - 5, CANVAS_WIDTH, 12);
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y - 5);
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y - 5);
  ctx.stroke();

  const tuftStep = 98;
  const startTuft = Math.floor(shift / tuftStep) - 1;
  for (let i = startTuft; i <= startTuft + 15; i += 1) {
    const tx = i * tuftStep - shift;
    ctx.fillStyle = '#C68746';
    ctx.beginPath();
    ctx.ellipse(tx + 36, GROUND_Y + 30 + (i % 3) * 14, 13, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = i % 2 === 0 ? PALETTE.burntOrange : PALETTE.goldAmber;
    ctx.beginPath();
    ctx.moveTo(tx + 66, GROUND_Y + 18 + (i % 2) * 10);
    ctx.lineTo(tx + 74, GROUND_Y + 13 + (i % 2) * 10);
    ctx.lineTo(tx + 82, GROUND_Y + 19 + (i % 2) * 10);
    ctx.lineTo(tx + 74, GROUND_Y + 23 + (i % 2) * 10);
    ctx.closePath();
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
      ctx.moveTo(sx - 4, GROUND_Y);
      ctx.quadraticCurveTo(sx + 6, sy, sx + cv.width * 0.5, sy - 4);
      ctx.quadraticCurveTo(sx + cv.width - 4, sy, sx + cv.width + 4, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawChiselStrokes(
        ctx,
        [
          [sx + 16, GROUND_Y - 12, sx + 22, sy + 32, sx + 30, sy + 14],
          [sx + 44, GROUND_Y - 10, sx + 48, sy + 28, sx + 54, sy + 10],
          [sx + 70, GROUND_Y - 12, sx + 66, sy + 30, sx + 62, sy + 16],
        ],
        PALETTE.deepRust,
        2.2,
      );
    } else if (cv.kind === 'vine_cover') {
      ctx.fillStyle = PALETTE.moss;
      ctx.beginPath();
      ctx.moveTo(sx, GROUND_Y);
      ctx.quadraticCurveTo(sx + 10, sy + 18, sx + 36, sy + 10);
      ctx.quadraticCurveTo(sx + 54, sy - 8, sx + 74, sy + 12);
      ctx.quadraticCurveTo(sx + cv.width - 4, sy + 20, sx + cv.width, GROUND_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      drawChiselStrokes(
        ctx,
        [[sx + 24, sy + 34, sx + 48, sy + 14, sx + 72, sy + 32]],
        PALETTE.sage,
        3,
      );
    } else {
      // Coopered flour barrel & pantry sack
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

    if (tk.nearCover === cv && !tk.hiding && state.screen === 'play') {
      ctx.fillStyle = PALETTE.espresso;
      ctx.fillRect(sx + cv.width * 0.5 - 34, sy - 32, 68, 23);
      ctx.strokeStyle = PALETTE.goldAmber;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(sx + cv.width * 0.5 - 32, sy - 30, 64, 19);
      ctx.fillStyle = PALETTE.cream;
      ctx.font = 'bold 12px "Trebuchet MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('S: HIDE', sx + cv.width * 0.5, sy - 16);
    }
    ctx.restore();
  }
}

function drawCarvingKnife(ctx, x, y, width, height, angle, time) {
  ctx.save();
  ctx.translate(x + width * 0.5, y + height * 0.5);
  ctx.rotate(angle);
  ctx.scale(1.34, 1.34);

  // Walnut handle with brass rivets
  ctx.fillStyle = PALETTE.bark;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 2.6;
  ctx.fillRect(12, -8, 30, 16);
  ctx.strokeRect(12, -8, 30, 16);

  // Brass bolster & 3 rivets
  ctx.fillStyle = PALETTE.goldAmber;
  ctx.fillRect(9, -9, 5, 18);
  ctx.beginPath();
  ctx.arc(19, 0, 2.2, 0, Math.PI * 2);
  ctx.arc(28, 0, 2.2, 0, Math.PI * 2);
  ctx.arc(37, 0, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Hand-forged sweeping carving blade pointing left
  ctx.fillStyle = PALETTE.steelLight;
  ctx.beginPath();
  ctx.moveTo(12, -10);
  ctx.lineTo(-48, -5);
  ctx.quadraticCurveTo(-58, 3, -34, 13);
  ctx.lineTo(12, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Etched spine shadow & bright razor bevel
  ctx.fillStyle = PALETTE.steelMid;
  ctx.beginPath();
  ctx.moveTo(11, 4);
  ctx.lineTo(-37, 7);
  ctx.lineTo(-34, 11);
  ctx.lineTo(11, 9);
  ctx.closePath();
  ctx.fill();

  // Forged steel chisel grain + glint
  const glintAlpha = 0.68 + 0.32 * Math.sin(time * 10);
  ctx.fillStyle = `rgba(255, 250, 232, ${glintAlpha.toFixed(2)})`;
  ctx.beginPath();
  ctx.moveTo(-29, -6);
  ctx.lineTo(-10, -8);
  ctx.lineTo(-19, 3);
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
      ctx.fillRect(sx, sy, hz.width, hz.height);
      ctx.strokeRect(sx, sy, hz.width, hz.height);
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(sx + 6, sy + hz.height * 0.36, hz.width - 12, 7);
      ctx.fillStyle = PALETTE.cranberry;
      ctx.fillRect(sx + 16, sy, 6, hz.height);
      ctx.fillRect(sx + hz.width - 22, sy, 6, hz.height);
      // Protruding straw tufts
      ctx.strokeStyle = PALETTE.wheat;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 5, sy + 14);
      ctx.lineTo(sx + 4, sy + 18);
      ctx.moveTo(sx + hz.width + 5, sy + 20);
      ctx.lineTo(sx + hz.width - 4, sy + 24);
      ctx.stroke();
    } else if (hz.kind === 'fence_bar' || hz.kind === 'scarecrow_arm') {
      ctx.fillStyle = PALETTE.bark;
      ctx.fillRect(sx + hz.width - 14, sy, 12, hz.height + hz.yBottomOffset);
      ctx.strokeRect(sx + hz.width - 14, sy, 12, hz.height + hz.yBottomOffset);
      ctx.fillStyle = PALETTE.cedar;
      ctx.fillRect(sx, sy + 8, hz.width, 22);
      ctx.strokeRect(sx, sy + 8, hz.width, 22);
      if (hz.kind === 'scarecrow_arm') {
        ctx.fillStyle = PALETTE.scarfCrimson;
        ctx.beginPath();
        ctx.moveTo(sx + 18, sy + 30);
        ctx.lineTo(sx + 8, sy + 54);
        ctx.lineTo(sx + 30, sy + 46);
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
      ctx.lineWidth = 4.5;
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
      ctx.beginPath();
      ctx.moveTo(-4, -hz.height * 0.4);
      ctx.quadraticCurveTo(-2, -hz.height * 0.58, 7, -hz.height * 0.56);
      ctx.lineTo(4, -hz.height * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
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
      // Roaring Arched Masonry Brick Hearth Oven
      const glow = ctx.createRadialGradient(sx + hz.width * 0.5, sy + 64, 12, sx + hz.width * 0.5, sy + 64, 132);
      glow.addColorStop(0, 'rgba(255, 118, 36, 0.56)');
      glow.addColorStop(1, 'rgba(255, 100, 30, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(sx - 56, sy - 44, hz.width + 112, hz.height + 76);

      // Brick oven masonry frame & stovepipe collar
      ctx.fillStyle = '#85341F';
      ctx.fillRect(sx, sy, hz.width, hz.height);
      ctx.strokeRect(sx, sy, hz.width, hz.height);

      // Cast-iron rim & stove top lip
      ctx.fillStyle = '#332521';
      ctx.fillRect(sx - 4, sy - 8, hz.width + 8, 16);
      ctx.strokeRect(sx - 4, sy - 8, hz.width + 8, 16);

      // Arched brick firebox opening
      ctx.fillStyle = '#220E08';
      ctx.beginPath();
      ctx.moveTo(sx + 14, sy + 86);
      ctx.lineTo(sx + 14, sy + 44);
      ctx.arc(sx + hz.width * 0.5, sy + 44, hz.width * 0.5 - 14, Math.PI, 0);
      ctx.lineTo(sx + hz.width - 14, sy + 86);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Sculpted roaring woodcut flames
      const flicker = Math.sin(state.time * 18 + hz.phase) * 5;
      ctx.fillStyle = PALETTE.hearthEmber;
      ctx.beginPath();
      ctx.moveTo(sx + 20, sy + 84);
      ctx.quadraticCurveTo(sx + 34, sy + 30 + flicker, sx + 48, sy + 70);
      ctx.quadraticCurveTo(sx + 58, sy + 20 - flicker, sx + 72, sy + 70);
      ctx.quadraticCurveTo(sx + 84, sy + 34 + flicker, sx + hz.width - 20, sy + 84);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = PALETTE.goldAmber;
      ctx.beginPath();
      ctx.moveTo(sx + 28, sy + 84);
      ctx.quadraticCurveTo(sx + 44, sy + 46 - flicker * 0.6, sx + 56, sy + 74);
      ctx.quadraticCurveTo(sx + 68, sy + 42 + flicker * 0.6, sx + hz.width - 28, sy + 84);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = PALETTE.cream;
      ctx.beginPath();
      ctx.ellipse(sx + hz.width * 0.5, sy + 78, 12, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Iron grate ledge
      ctx.fillStyle = '#473832';
      ctx.fillRect(sx + 10, sy + 86, hz.width - 20, 12);
      ctx.strokeRect(sx + 10, sy + 86, hz.width - 20, 12);
    } else if (hz.kind === 'knife_swing') {
      // Forged iron chain links & wood bracket
      const cx = sx + hz.width * 0.5;
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 4;
      for (let ly = 4; ly < sy + 12; ly += 14) {
        ctx.beginPath();
        ctx.ellipse(cx, ly + 6, 3.5, 6.5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = PALETTE.bark;
      ctx.fillRect(cx - 12, sy - 6, 24, 14);
      ctx.strokeRect(cx - 12, sy - 6, 24, 14);
      const tilt = Math.sin(state.time * 4.2 + hz.phase) * 0.24;
      drawCarvingKnife(ctx, sx, sy + 12, hz.width, hz.height - 16, tilt, state.time);
    } else if (hz.kind === 'knife_fly') {
      ctx.strokeStyle = 'rgba(244, 230, 196, 0.78)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(sx + hz.width + 6, sy + 8);
      ctx.lineTo(sx + hz.width + 46, sy + 8);
      ctx.moveTo(sx + hz.width + 12, sy + 18);
      ctx.lineTo(sx + hz.width + 60, sy + 18);
      ctx.stroke();
      drawCarvingKnife(ctx, sx, sy, hz.width, hz.height, 0, state.time);
    } else if (hz.kind === 'roast_pan') {
      ctx.fillStyle = '#C45B27';
      ctx.fillRect(sx + 4, sy + 14, hz.width - 8, hz.height - 14);
      ctx.strokeRect(sx + 4, sy + 14, hz.width - 8, hz.height - 14);
      ctx.fillStyle = PALETTE.goldAmber;
      ctx.fillRect(sx - 4, sy + 18, 12, 8);
      ctx.fillRect(sx + hz.width - 8, sy + 18, 12, 8);
      ctx.strokeStyle = 'rgba(244, 230, 196, 0.72)';
      ctx.lineWidth = 2.4;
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
      ctx.beginPath();
      ctx.ellipse(0, 2, 6, 11, 0, 0, Math.PI * 2);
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
  const gateX = ROUTE_YARDS * PX_PER_YARD - state.distancePx + 455;
  if (gateX > CANVAS_WIDTH + 220 || gateX < -240) return;

  ctx.save();
  // Golden sunlight beam spilling across the dark kitchen floor
  const spill = ctx.createLinearGradient(gateX, GROUND_Y, gateX - 180, GROUND_Y + 90);
  spill.addColorStop(0, 'rgba(252, 229, 172, 0.46)');
  spill.addColorStop(1, 'rgba(252, 229, 172, 0)');
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.moveTo(gateX + 12, GROUND_Y);
  ctx.lineTo(gateX + 134, GROUND_Y);
  ctx.lineTo(gateX - 16, CANVAS_HEIGHT);
  ctx.lineTo(gateX - 190, CANVAS_HEIGHT);
  ctx.closePath();
  ctx.fill();

  // Open timber doorway into golden autumn woods
  ctx.fillStyle = PALETTE.espresso;
  ctx.fillRect(gateX, GROUND_Y - 230, 146, 230);
  const woods = ctx.createLinearGradient(0, GROUND_Y - 220, 0, GROUND_Y);
  woods.addColorStop(0, PALETTE.wheat);
  woods.addColorStop(1, PALETTE.sage);
  ctx.fillStyle = woods;
  ctx.fillRect(gateX + 12, GROUND_Y - 216, 122, 216);

  ctx.fillStyle = PALETTE.moss;
  ctx.beginPath();
  ctx.moveTo(gateX + 26, GROUND_Y);
  ctx.lineTo(gateX + 50, GROUND_Y - 96);
  ctx.lineTo(gateX + 74, GROUND_Y);
  ctx.moveTo(gateX + 72, GROUND_Y);
  ctx.lineTo(gateX + 100, GROUND_Y - 118);
  ctx.lineTo(gateX + 128, GROUND_Y);
  ctx.fill();

  // Carved woodcut "WOODS EXIT" signboard over lintel
  ctx.fillStyle = PALETTE.cranberry;
  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  ctx.fillRect(gateX + 14, GROUND_Y - 260, 118, 34);
  ctx.strokeRect(gateX + 14, GROUND_Y - 260, 118, 34);
  ctx.strokeStyle = PALETTE.goldAmber;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(gateX + 18, GROUND_Y - 256, 110, 26);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 17px Georgia, serif';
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
      // Foreground cast-iron kettle & stoneware jug silhouettes along bottom edge
      ctx.fillStyle = PALETTE.espresso;
      ctx.fillRect(fx + 190, CANVAS_HEIGHT - 34, 108, 36);
      ctx.strokeStyle = 'rgba(244, 188, 74, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(fx + 194, CANVAS_HEIGHT - 30);
      ctx.lineTo(fx + 294, CANVAS_HEIGHT - 30);
      ctx.stroke();

      ctx.fillStyle = PALETTE.espresso;
      ctx.beginPath();
      ctx.arc(fx + 390, CANVAS_HEIGHT - 12, 22, Math.PI, 0);
      ctx.lineTo(fx + 412, CANVAS_HEIGHT);
      ctx.lineTo(fx + 368, CANVAS_HEIGHT);
      ctx.closePath();
      ctx.fill();
    } else {
      // Woodblock bottom-edge fence post, wild wheat grass blades, and ribbed silhouette pumpkin
      ctx.fillStyle = PALETTE.espresso;
      ctx.fillRect(fx + 28, CANVAS_HEIGHT - 66, 20, 66);
      ctx.fillRect(fx + 18, CANVAS_HEIGHT - 66, 40, 8);
      drawChiselStrokes(ctx, [[fx + 34, CANVAS_HEIGHT - 54, fx + 34, CANVAS_HEIGHT - 32, fx + 34, CANVAS_HEIGHT - 10]], 'rgba(244, 188, 74, 0.22)', 1.8);

      ctx.fillStyle = PALETTE.espresso;
      for (let g = 0; g < 5; g += 1) {
        const gx = fx + 148 + g * 14;
        ctx.beginPath();
        ctx.moveTo(gx, CANVAS_HEIGHT);
        ctx.quadraticCurveTo(gx - 8, CANVAS_HEIGHT - 40 - (g % 2) * 14, gx + 4, CANVAS_HEIGHT - 56 - (g % 3) * 10);
        ctx.quadraticCurveTo(gx + 10, CANVAS_HEIGHT - 22, gx + 12, CANVAS_HEIGHT);
        ctx.fill();
      }

      ctx.fillStyle = PALETTE.espresso;
      ctx.beginPath();
      ctx.ellipse(fx + 320, CANVAS_HEIGHT - 8, 34, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(fx + 316, CANVAS_HEIGHT - 38, 8, 12);
      drawChiselStrokes(ctx, [[fx + 306, CANVAS_HEIGHT - 24, fx + 320, CANVAS_HEIGHT - 28, fx + 334, CANVAS_HEIGHT - 22]], 'rgba(244, 188, 74, 0.24)', 1.8);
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
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 118, 42, 0.78)' : 'rgba(252, 229, 172, 0.5)';
      ctx.beginPath();
      ctx.arc(0, 0, i % 2 === 0 ? 3.5 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.rotate(leaf.rot);
      const s = leaf.size;
      ctx.fillStyle = leafPalette[leaf.tone % leafPalette.length];
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-s * 1.1, 0);
      ctx.lineTo(-s * 0.2, -s * 0.55);
      ctx.lineTo(s * 1.1, 0);
      ctx.lineTo(-s * 0.2, s * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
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
      ctx.strokeStyle = PALETTE.espresso;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (p.kind === 'ember') {
      ctx.fillStyle = p.tone === 0 ? PALETTE.hearthEmber : PALETTE.goldAmber;
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = PALETTE.wheat;
      ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size);
    } else {
      ctx.fillStyle = 'rgba(244, 230, 196, 0.72)';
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
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = PALETTE.espresso;
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.tone === 'alert' ? '#FF8F59' : pop.tone === 'sage' ? '#CBE49E' : PALETTE.wheat;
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

  const paper = getPaperPattern(ctx);
  if (paper) {
    ctx.save();
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    ctx.restore();
  }
}
