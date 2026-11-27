// Deterministic 5-zone route generator from farmyard dawn to hearth escape.
import { PX_PER_YARD, ROUTE_YARDS } from './config.js';

export const ZONES = [
  { id: 0, name: 'The Long Field', subtitle: 'Cornfield Dawn', startYard: 0, endYard: 400, speed: 370 },
  { id: 1, name: 'Pumpkin Row', subtitle: 'Golden Harvest', startYard: 400, endYard: 800, speed: 410 },
  { id: 2, name: 'Barn Alley', subtitle: 'Timber & Pulley', startYard: 800, endYard: 1200, speed: 445 },
  { id: 3, name: 'The Pantry', subtitle: 'Cellar & Spice', startYard: 1200, endYard: 1600, speed: 480 },
  { id: 4, name: 'The Kitchen', subtitle: 'Hearth & Blade', startYard: 1600, endYard: 2000, speed: 515 },
];

export function createRng(seed) {
  let state = (seed >>> 0) || 1;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function getZoneForYard(yard) {
  if (yard < 400) return ZONES[0];
  if (yard < 800) return ZONES[1];
  if (yard < 1200) return ZONES[2];
  if (yard < 1600) return ZONES[3];
  return ZONES[4];
}

function addCollectibleArc(items, baseX, peakOffset, count, stepX, kind, idCounter) {
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    items.push({
      id: idCounter.value++,
      x: baseX + i * stepX,
      yOffset: 24 + Math.sin(t * Math.PI) * peakOffset,
      width: kind === 'pumpkin' ? 30 : 26,
      height: kind === 'pumpkin' ? 28 : 30,
      kind,
      collected: false,
      points: kind === 'pumpkin' ? 50 : 25,
    });
  }
}

function addLowTrail(items, startX, count, stepX, kind, idCounter) {
  for (let i = 0; i < count; i += 1) {
    items.push({
      id: idCounter.value++,
      x: startX + i * stepX,
      yOffset: 24,
      width: kind === 'pumpkin' ? 30 : 26,
      height: kind === 'pumpkin' ? 28 : 30,
      kind,
      collected: false,
      points: kind === 'pumpkin' ? 50 : 25,
    });
  }
}

function addHazard(hazards, idCounter, kind, zoneId, x, width, height, yBottomOffset = 0, speedX = 0, phase = 0) {
  hazards.push({
    id: idCounter.value++,
    kind,
    zoneId,
    x,
    width,
    height,
    yBottomOffset,
    speedX,
    phase,
    cleared: false,
    hit: false,
  });
}

function addCover(covers, idCounter, kind, zoneId, x, width = 98, height = 82) {
  covers.push({ id: idCounter.value++, kind, zoneId, x, width, height });
}

export function buildRoute(seed) {
  const rng = createRng(seed);
  const hazards = [];
  const covers = [];
  const items = [];
  const idCounter = { value: 1 };

  const routeEndPx = ROUTE_YARDS * PX_PER_YARD;
  let cursorX = 880;
  let beatIndex = 0;

  while (cursorX < routeEndPx - 460) {
    const yard = cursorX / PX_PER_YARD;
    const zone = getZoneForYard(yard);
    const progress = Math.max(0, Math.min(1, (yard - zone.startYard) / 400));
    const pat = beatIndex % 5;

    if (zone.id === 0) {
      if (pat === 0) {
        addHazard(hazards, idCounter, 'hay_bale', 0, cursorX, 78, 58, 0, 0, rng() * 6.28);
        addCollectibleArc(items, cursorX - 35, 118, 3, 55, 'corn', idCounter);
        if (beatIndex === 0) addCover(covers, idCounter, 'hay_cover', 0, cursorX + 210);
        cursorX += 460;
      } else if (pat === 1) {
        addHazard(hazards, idCounter, 'fence_bar', 0, cursorX, 108, 44, 54, 0, rng() * 6.28);
        addLowTrail(items, cursorX - 20, 3, 52, 'corn', idCounter);
        cursorX += 430;
      } else if (pat === 2) {
        addHazard(hazards, idCounter, 'barrel', 0, cursorX, 58, 56, 0, -65, rng() * 6.28);
        addCover(covers, idCounter, 'hay_cover', 0, cursorX + 200);
        addCollectibleArc(items, cursorX - 42, 118, 3, 48, 'corn', idCounter);
        cursorX += 470;
      } else if (pat === 3) {
        addHazard(hazards, idCounter, 'hay_stack_tall', 0, cursorX, 86, 92, 0, 0, rng() * 6.28);
        addCollectibleArc(items, cursorX - 45, 162, 4, 48, 'pumpkin', idCounter);
        cursorX += 460;
      } else {
        addHazard(hazards, idCounter, 'hay_bale', 0, cursorX, 76, 58);
        addHazard(hazards, idCounter, 'fence_bar', 0, cursorX + 365, 106, 44, 54);
        addCollectibleArc(items, cursorX - 25, 112, 3, 45, 'corn', idCounter);
        addLowTrail(items, cursorX + 350, 2, 50, 'corn', idCounter);
        cursorX += 640;
      }
    } else if (zone.id === 1) {
      if (pat === 0) {
        addHazard(hazards, idCounter, 'giant_pumpkin', 1, cursorX, 86, 76, 0, 0, rng() * 6.28);
        addCollectibleArc(items, cursorX - 42, 145, 4, 48, 'pumpkin', idCounter);
        cursorX += 450;
      } else if (pat === 1) {
        addHazard(hazards, idCounter, 'scarecrow_arm', 1, cursorX, 112, 46, 54, 0, rng() * 6.28);
        addCover(covers, idCounter, 'vine_cover', 1, cursorX + 195, 104, 82);
        addLowTrail(items, cursorX - 15, 3, 52, 'corn', idCounter);
        cursorX += 560;
      } else if (pat === 2) {
        addHazard(hazards, idCounter, 'rolling_pumpkin', 1, cursorX, 66, 64, 0, -72 - progress * 24, rng() * 6.28);
        addCollectibleArc(items, cursorX - 45, 132, 3, 52, 'pumpkin', idCounter);
        cursorX += 440;
      } else if (pat === 3) {
        addHazard(hazards, idCounter, 'cart', 1, cursorX, 102, 68);
        addHazard(hazards, idCounter, 'scarecrow_arm', 1, cursorX + 345, 112, 46, 54, 0, 1);
        addCollectibleArc(items, cursorX - 30, 145, 3, 50, 'pumpkin', idCounter);
        addLowTrail(items, cursorX + 330, 2, 54, 'corn', idCounter);
        cursorX += 625;
      } else {
        addHazard(hazards, idCounter, 'giant_pumpkin', 1, cursorX, 88, 84);
        addCover(covers, idCounter, 'vine_cover', 1, cursorX + 215, 104, 82);
        addCollectibleArc(items, cursorX - 40, 155, 3, 52, 'corn', idCounter);
        cursorX += 480;
      }
    } else if (zone.id === 2) {
      if (pat === 0) {
        addHazard(hazards, idCounter, 'pitchfork_hurdle', 2, cursorX, 70, 68, 0, 0, rng() * 6.28);
        addCollectibleArc(items, cursorX - 35, 134, 3, 52, 'corn', idCounter);
        cursorX += 460;
      } else if (pat === 1) {
        addHazard(hazards, idCounter, 'timber_beam', 2, cursorX, 118, 46, 54);
        addCover(covers, idCounter, 'hay_cover', 2, cursorX + 210);
        addLowTrail(items, cursorX - 18, 3, 50, 'corn', idCounter);
        cursorX += 560;
      } else if (pat === 2) {
        addHazard(hazards, idCounter, 'grain_sack', 2, cursorX, 74, 58, 54, 0, rng() * 6.28);
        addLowTrail(items, cursorX - 15, 2, 54, 'pumpkin', idCounter);
        cursorX += 460;
      } else if (pat === 3) {
        addHazard(hazards, idCounter, 'hay_stack_tall', 2, cursorX, 88, 92);
        addHazard(hazards, idCounter, 'timber_beam', 2, cursorX + 390, 118, 46, 54);
        addCollectibleArc(items, cursorX - 30, 165, 3, 52, 'pumpkin', idCounter);
        cursorX += 680;
      } else {
        addHazard(hazards, idCounter, 'pitchfork_hurdle', 2, cursorX, 72, 68);
        addCover(covers, idCounter, 'hay_cover', 2, cursorX + 220);
        addCollectibleArc(items, cursorX - 30, 138, 3, 52, 'corn', idCounter);
        cursorX += 510;
      }
    } else if (zone.id === 3) {
      if (pat === 0) {
        addHazard(hazards, idCounter, 'cauldron', 3, cursorX, 84, 68);
        addCollectibleArc(items, cursorX - 35, 140, 3, 52, 'pumpkin', idCounter);
        cursorX += 470;
      } else if (pat === 1) {
        addHazard(hazards, idCounter, 'spice_rack', 3, cursorX, 116, 46, 54);
        addCover(covers, idCounter, 'barrel_cover', 3, cursorX + 205, 96, 84);
        addLowTrail(items, cursorX - 20, 3, 50, 'corn', idCounter);
        cursorX += 560;
      } else if (pat === 2) {
        addHazard(hazards, idCounter, 'cider_keg', 3, cursorX, 64, 62, 0, -78 - progress * 22, rng() * 6.28);
        addCollectibleArc(items, cursorX - 40, 134, 3, 52, 'corn', idCounter);
        cursorX += 450;
      } else if (pat === 3) {
        addHazard(hazards, idCounter, 'cauldron', 3, cursorX, 84, 68);
        addHazard(hazards, idCounter, 'spice_rack', 3, cursorX + 385, 116, 46, 54);
        addCollectibleArc(items, cursorX - 28, 142, 3, 50, 'pumpkin', idCounter);
        addLowTrail(items, cursorX + 370, 2, 52, 'corn', idCounter);
        cursorX += 680;
      } else {
        addHazard(hazards, idCounter, 'roast_pan', 3, cursorX, 86, 54);
        addCover(covers, idCounter, 'barrel_cover', 3, cursorX + 210, 96, 84);
        addCollectibleArc(items, cursorX - 30, 122, 3, 50, 'corn', idCounter);
        cursorX += 510;
      }
    } else {
      // Zone 4: The Kitchen — roaring brick ovens, carving blocks, and gleaming carving knives
      if (pat === 0) {
        addHazard(hazards, idCounter, 'oven', 4, cursorX, 112, 96, 0, 0, rng() * 6.28);
        addHazard(hazards, idCounter, 'knife_fly', 4, cursorX + 610, 86, 30, 68, -88 - progress * 14, rng() * 6.28);
        addCollectibleArc(items, cursorX - 28, 174, 3, 58, 'pumpkin', idCounter);
        addLowTrail(items, cursorX + 380, 2, 52, 'corn', idCounter);
        cursorX += 840;
      } else if (pat === 1) {
        addHazard(hazards, idCounter, 'knife_swing', 4, cursorX, 88, 64, 54, 0, rng() * 6.28);
        addCover(covers, idCounter, 'barrel_cover', 4, cursorX + 205, 96, 84);
        addLowTrail(items, cursorX - 20, 3, 50, 'corn', idCounter);
        cursorX += 480;
      } else if (pat === 2) {
        addHazard(hazards, idCounter, 'carving_block', 4, cursorX, 90, 74);
        addHazard(hazards, idCounter, 'oven', 4, cursorX + 465, 112, 96, 0, 0, rng() * 6.28);
        addCollectibleArc(items, cursorX - 25, 146, 3, 50, 'corn', idCounter);
        addCollectibleArc(items, cursorX + 435, 174, 3, 54, 'pumpkin', idCounter);
        cursorX += 960;
      } else if (pat === 3) {
        addHazard(hazards, idCounter, 'knife_fly', 4, cursorX + 60, 86, 30, 68, -90 - progress * 16, rng() * 6.28);
        addHazard(hazards, idCounter, 'roast_pan', 4, cursorX + 390, 86, 54);
        addLowTrail(items, cursorX + 20, 2, 52, 'corn', idCounter);
        addCollectibleArc(items, cursorX + 360, 126, 3, 48, 'corn', idCounter);
        cursorX += 720;
      } else {
        addHazard(hazards, idCounter, 'oven', 4, cursorX, 112, 96, 0, 0, 0.4);
        addHazard(hazards, idCounter, 'knife_swing', 4, cursorX + 470, 88, 64, 54, 0, 1.2);
        addCover(covers, idCounter, 'barrel_cover', 4, cursorX + 650, 96, 84);
        addCollectibleArc(items, cursorX - 25, 174, 3, 55, 'pumpkin', idCounter);
        cursorX += 840;
      }
    }

    beatIndex += 1;
  }

  return { hazards, covers, items, routeEndPx };
}
