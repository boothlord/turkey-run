// Procedural woodblock / linocut textures, carved signposts, and deckle-edged broadsheet plates.
import { PALETTE } from './config.js';

let paperPattern = null;
const hatchPatterns = {};

export function getPaperPattern(ctx) {
  if (paperPattern) return paperPattern;
  const tile = document.createElement('canvas');
  tile.width = 128;
  tile.height = 128;
  const t = tile.getContext('2d');

  // Laid cotton-rag horizontal fiber lines
  t.strokeStyle = 'rgba(51, 28, 19, 0.036)';
  t.lineWidth = 1;
  for (let y = 2; y < 128; y += 6) {
    t.beginPath();
    t.moveTo(0, y);
    t.lineTo(128, y);
    t.stroke();
  }

  let s = 81397;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 420; i += 1) {
    const x = rand() * 128;
    const y = rand() * 128;
    t.fillStyle = rand() > 0.45 ? 'rgba(244, 230, 196, 0.042)' : 'rgba(26, 15, 10, 0.04)';
    t.fillRect(x, y, rand() > 0.7 ? 3 : 2, 1.5);
  }
  paperPattern = ctx.createPattern(tile, 'repeat');
  return paperPattern;
}

export function getHatchPattern(ctx, variant = 'dark') {
  if (hatchPatterns[variant]) return hatchPatterns[variant];
  const tile = document.createElement('canvas');
  tile.width = variant === 'wood' ? 64 : 48;
  tile.height = variant === 'wood' ? 32 : 48;
  const t = tile.getContext('2d');
  t.lineCap = 'round';

  if (variant === 'light') {
    t.strokeStyle = 'rgba(244, 230, 196, 0.22)';
    t.lineWidth = 1.6;
    for (let i = -48; i < 96; i += 12) {
      t.beginPath();
      t.moveTo(i, 48);
      t.lineTo(i + 44, 4);
      t.stroke();
    }
  } else if (variant === 'wood') {
    t.strokeStyle = 'rgba(26, 15, 10, 0.28)';
    t.lineWidth = 1.4;
    for (let y = 4; y < 32; y += 7) {
      t.beginPath();
      t.moveTo(0, y);
      t.bezierCurveTo(22, y - 2.5, 42, y + 2.5, 64, y);
      t.stroke();
    }
    t.strokeStyle = 'rgba(244, 188, 74, 0.08)';
    t.beginPath();
    t.moveTo(0, 14);
    t.quadraticCurveTo(32, 11, 64, 14);
    t.stroke();
  } else {
    t.strokeStyle = 'rgba(26, 15, 10, 0.22)';
    t.lineWidth = 1.5;
    for (let i = -48; i < 96; i += 10) {
      t.beginPath();
      t.moveTo(i, 0);
      t.lineTo(i + 48, 48);
      t.stroke();
    }
    t.strokeStyle = 'rgba(26, 15, 10, 0.09)';
    for (let i = -48; i < 96; i += 20) {
      t.beginPath();
      t.moveTo(i + 48, 0);
      t.lineTo(i, 48);
      t.stroke();
    }
  }

  hatchPatterns[variant] = ctx.createPattern(tile, 'repeat');
  return hatchPatterns[variant];
}

function traceSignpostPath(ctx, x, y, w, h, cut = 7) {
  ctx.beginPath();
  ctx.moveTo(x + cut, y);
  ctx.lineTo(x + w - cut, y);
  ctx.lineTo(x + w, y + cut);
  ctx.lineTo(x + w - 2, y + h * 0.45);
  ctx.lineTo(x + w, y + h - cut);
  ctx.lineTo(x + w - cut, y + h);
  ctx.lineTo(x + cut, y + h);
  ctx.lineTo(x, y + h - cut);
  ctx.lineTo(x + 2, y + h * 0.55);
  ctx.lineTo(x, y + cut);
  ctx.closePath();
}

export function drawCarvedSignpost(ctx, x, y, w, h, opts = {}) {
  const cut = opts.cut ?? 7;
  ctx.save();
  ctx.fillStyle = PALETTE.espresso;
  traceSignpostPath(ctx, x + 4, y + 4, w, h, cut);
  ctx.fill();

  const wood = ctx.createLinearGradient(0, y, 0, y + h);
  wood.addColorStop(0, '#49291B');
  wood.addColorStop(1, '#2B1710');
  ctx.fillStyle = wood;
  traceSignpostPath(ctx, x, y, w, h, cut);
  ctx.fill();

  const grain = getHatchPattern(ctx, 'wood');
  if (grain) {
    ctx.fillStyle = grain;
    traceSignpostPath(ctx, x, y, w, h, cut);
    ctx.fill();
  }

  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3;
  traceSignpostPath(ctx, x, y, w, h, cut);
  ctx.stroke();

  // Inner carved gold-cream woodcut rule & notched brass diamond studs
  ctx.strokeStyle = 'rgba(244, 188, 74, 0.36)';
  ctx.lineWidth = 1.5;
  traceSignpostPath(ctx, x + 5, y + 5, w - 10, h - 10, Math.max(3, cut - 3));
  ctx.stroke();

  if (h >= 54) {
    ctx.fillStyle = PALETTE.goldAmber;
    const studs = [
      [x + 12, y + 12],
      [x + w - 12, y + 12],
      [x + 12, y + h - 12],
      [x + w - 12, y + h - 12],
    ];
    for (let i = 0; i < studs.length; i += 1) {
      const [sx, sy] = studs[i];
      ctx.beginPath();
      ctx.moveTo(sx, sy - 3);
      ctx.lineTo(sx + 3, sy);
      ctx.lineTo(sx, sy + 3);
      ctx.lineTo(sx - 3, sy);
      ctx.closePath();
      ctx.fill();
    }
  }
  ctx.restore();
}

function traceDecklePath(ctx, x, y, w, h) {
  const seg = 28;
  ctx.beginPath();
  ctx.moveTo(x + 4, y);
  for (let px = x + seg; px < x + w - 8; px += seg) {
    const jitter = Math.sin(px * 0.23) * 1.4;
    ctx.lineTo(px, y + jitter);
  }
  ctx.lineTo(x + w - 3, y + 3);
  for (let py = y + seg; py < y + h - 8; py += seg) {
    const jitter = Math.cos(py * 0.27) * 1.4;
    ctx.lineTo(x + w + jitter, py);
  }
  ctx.lineTo(x + w - 4, y + h - 2);
  for (let px = x + w - seg; px > x + 8; px -= seg) {
    const jitter = Math.sin(px * 0.29 + 1) * 1.4;
    ctx.lineTo(px, y + h + jitter);
  }
  ctx.lineTo(x + 2, y + h - 4);
  for (let py = y + h - seg; py > y + 8; py -= seg) {
    const jitter = Math.cos(py * 0.21 + 2) * 1.4;
    ctx.lineTo(x + jitter, py);
  }
  ctx.closePath();
}

export function drawDeckleBroadsheet(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = PALETTE.espresso;
  traceDecklePath(ctx, x + 6, y + 7, w, h);
  ctx.fill();

  const sheetGrad = ctx.createLinearGradient(0, y, 0, y + h);
  sheetGrad.addColorStop(0, '#F7EAD0');
  sheetGrad.addColorStop(1, '#EBD8AC');
  ctx.fillStyle = sheetGrad;
  traceDecklePath(ctx, x, y, w, h);
  ctx.fill();

  const paper = getPaperPattern(ctx);
  if (paper) {
    ctx.fillStyle = paper;
    traceDecklePath(ctx, x, y, w, h);
    ctx.fill();
  }

  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 3.5;
  traceDecklePath(ctx, x, y, w, h);
  ctx.stroke();

  // Inner woodcut double border + carved corner diamond flourishes
  ctx.strokeStyle = PALETTE.bark;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);
  ctx.strokeStyle = PALETTE.cranberry;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(x + 14, y + 14, w - 28, h - 28);

  ctx.fillStyle = PALETTE.cranberry;
  const corners = [
    [x + 14, y + 14],
    [x + w - 14, y + 14],
    [x + 14, y + h - 14],
    [x + w - 14, y + h - 14],
  ];
  for (let i = 0; i < corners.length; i += 1) {
    const [cx, cy] = corners[i];
    ctx.beginPath();
    ctx.moveTo(cx, cy - 5);
    ctx.lineTo(cx + 5, cy);
    ctx.lineTo(cx, cy + 5);
    ctx.lineTo(cx - 5, cy);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function makeGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (let i = 0; i < stops.length; i += 2) g.addColorStop(stops[i], stops[i + 1]);
  return g;
}

export function drawSegs(ctx, segs) {
  ctx.beginPath();
  for (let i = 0; i < segs.length; i += 4) {
    ctx.moveTo(segs[i], segs[i + 1]);
    ctx.lineTo(segs[i + 2], segs[i + 3]);
  }
  ctx.stroke();
}

export function drawRect(ctx, x, y, w, h) {
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
}

export function drawCircle(ctx, x, y, r, stroke = true) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  if (stroke) ctx.stroke();
}

export function drawPoly(ctx, pts, stroke = true) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  ctx.fill();
  if (stroke) ctx.stroke();
}

export function drawChiselStrokes(ctx, strokes, color, width = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  for (let i = 0; i < strokes.length; i += 1) {
    const [x1, y1, cx, cy, x2, y2] = strokes[i];
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWoodcutFrame(ctx, w, h) {
  ctx.save();
  // Subtle warm corner vignette + crisp woodcut print-plate outer ink margin
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.34, w * 0.5, h * 0.5, w * 0.68);
  vig.addColorStop(0, 'rgba(26, 15, 10, 0)');
  vig.addColorStop(1, 'rgba(26, 15, 10, 0.24)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = PALETTE.espresso;
  ctx.lineWidth = 10;
  ctx.strokeRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(244, 230, 196, 0.36)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(7, 7, w - 14, h - 14);
  ctx.restore();
}
