// Deterministic route generator across three rising autumn zones:
// 1. The Long Field (farmyard dawn)
// 2. Pumpkin Row (golden harvest)
// 3. The Kitchen (hearth ovens & carving knives)
import { PX_PER_YARD, ROUTE_YARDS } from './config.js';

export const ZONES = [
  {
    id: 0,
    name: 'The Long Field',
    subtitle: 'Cornfield Dawn',
    startYard: 0,
    endYard: 500,
    speed: 375,
  },
  {
    id: 1,
    name: 'Pumpkin Row',
    subtitle: 'Golden Harvest',
    startYard: 500,
    endYard: 1000,
    speed: 425,
  },
  {
    id: 2,
    name: 'The Kitchen',
    subtitle: 'Hearth & Blade',
    startYard: 1000,
    endYard: 1500,
    speed: 470,
  },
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
  if (yard < 500) return ZONES[0];
  if (yard < 1000) return ZONES[1];
  return ZONES[2];
}

function addCollectibleArc(items, baseX, peakOffset, count, stepX, kind, idCounter) {
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const arc = Math.sin(t * Math.PI) * peakOffset;
    items.push({
      id: idCounter.value++,
      x: baseX + i * stepX,
      yOffset: 24 + arc,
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

export function buildRoute(seed) {
  const rng = createRng(seed);
  const hazards = [];
  const covers = [];
  const items = [];
  const idCounter = { value: 1 };

  const routeEndPx = ROUTE_YARDS * PX_PER_YARD;
  let cursorX = 880;
  let beatIndex = 0;

  while (cursorX < routeEndPx - 440) {
    const yard = cursorX / PX_PER_YARD;
    const zone = getZoneForYard(yard);
    const progress = (yard - zone.startYard) / 500;

    if (zone.id === 0) {
      const pattern = beatIndex % 5;
      if (pattern === 0) {
        hazards.push({
          id: idCounter.value++,
          kind: 'hay_bale',
          zoneId: 0,
          x: cursorX,
          width: 78,
          height: 58,
          yBottomOffset: 0,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 35, 118, 3, 55, 'corn', idCounter);
        if (beatIndex === 0) {
          covers.push({
            id: idCounter.value++,
            kind: 'hay_cover',
            zoneId: 0,
            x: cursorX + 210,
            width: 96,
            height: 82,
          });
        }
        cursorX += 460;
      } else if (pattern === 1) {
        hazards.push({
          id: idCounter.value++,
          kind: 'fence_bar',
          zoneId: 0,
          x: cursorX,
          width: 108,
          height: 44,
          yBottomOffset: 54,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addLowTrail(items, cursorX - 20, 3, 52, 'corn', idCounter);
        cursorX += 420;
      } else if (pattern === 2) {
        hazards.push({
          id: idCounter.value++,
          kind: 'barrel',
          zoneId: 0,
          x: cursorX,
          width: 58,
          height: 56,
          yBottomOffset: 0,
          speedX: -68,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        covers.push({
          id: idCounter.value++,
          kind: 'hay_cover',
          zoneId: 0,
          x: cursorX + 195,
          width: 96,
          height: 82,
        });
        addCollectibleArc(items, cursorX - 45, 115, 3, 48, 'corn', idCounter);
        cursorX += 470;
      } else if (pattern === 3) {
        hazards.push({
          id: idCounter.value++,
          kind: 'hay_stack_tall',
          zoneId: 0,
          x: cursorX,
          width: 86,
          height: 92,
          yBottomOffset: 0,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 45, 162, 4, 48, 'pumpkin', idCounter);
        cursorX += 450;
      } else {
        hazards.push({
          id: idCounter.value++,
          kind: 'hay_bale',
          zoneId: 0,
          x: cursorX,
          width: 76,
          height: 58,
          yBottomOffset: 0,
          speedX: 0,
          phase: 0,
          cleared: false,
          hit: false,
        });
        hazards.push({
          id: idCounter.value++,
          kind: 'fence_bar',
          zoneId: 0,
          x: cursorX + 360,
          width: 106,
          height: 44,
          yBottomOffset: 54,
          speedX: 0,
          phase: 0,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 25, 110, 3, 45, 'corn', idCounter);
        addLowTrail(items, cursorX + 345, 2, 50, 'corn', idCounter);
        cursorX += 640;
      }
    } else if (zone.id === 1) {
      const pattern = beatIndex % 5;
      if (pattern === 0) {
        hazards.push({
          id: idCounter.value++,
          kind: 'giant_pumpkin',
          zoneId: 1,
          x: cursorX,
          width: 86,
          height: 76,
          yBottomOffset: 0,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 42, 145, 4, 48, 'pumpkin', idCounter);
        cursorX += 440;
      } else if (pattern === 1) {
        hazards.push({
          id: idCounter.value++,
          kind: 'scarecrow_arm',
          zoneId: 1,
          x: cursorX,
          width: 112,
          height: 48,
          yBottomOffset: 54,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        covers.push({
          id: idCounter.value++,
          kind: 'vine_cover',
          zoneId: 1,
          x: cursorX + 185,
          width: 104,
          height: 82,
        });
        addLowTrail(items, cursorX - 15, 3, 52, 'corn', idCounter);
        cursorX += 560;
      } else if (pattern === 2) {
        hazards.push({
          id: idCounter.value++,
          kind: 'rolling_pumpkin',
          zoneId: 1,
          x: cursorX,
          width: 66,
          height: 64,
          yBottomOffset: 0,
          speedX: -72 - progress * 25,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 45, 130, 3, 52, 'pumpkin', idCounter);
        cursorX += 420;
      } else if (pattern === 3) {
        hazards.push({
          id: idCounter.value++,
          kind: 'cart',
          zoneId: 1,
          x: cursorX,
          width: 102,
          height: 68,
          yBottomOffset: 0,
          speedX: 0,
          phase: 0,
          cleared: false,
          hit: false,
        });
        hazards.push({
          id: idCounter.value++,
          kind: 'scarecrow_arm',
          zoneId: 1,
          x: cursorX + 330,
          width: 112,
          height: 48,
          yBottomOffset: 54,
          speedX: 0,
          phase: 1,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 30, 145, 3, 50, 'pumpkin', idCounter);
        addLowTrail(items, cursorX + 315, 2, 54, 'corn', idCounter);
        cursorX += 615;
      } else {
        hazards.push({
          id: idCounter.value++,
          kind: 'giant_pumpkin',
          zoneId: 1,
          x: cursorX,
          width: 88,
          height: 86,
          yBottomOffset: 0,
          speedX: 0,
          phase: 0,
          cleared: false,
          hit: false,
        });
        covers.push({
          id: idCounter.value++,
          kind: 'vine_cover',
          zoneId: 1,
          x: cursorX + 215,
          width: 104,
          height: 82,
        });
        addCollectibleArc(items, cursorX - 40, 155, 3, 52, 'corn', idCounter);
        cursorX += 470;
      }
    } else {
      // Zone 3: The Kitchen — roaring hearth ovens & gleaming carving knives
      const pattern = beatIndex % 5;
      if (pattern === 0) {
        hazards.push({
          id: idCounter.value++,
          kind: 'oven',
          zoneId: 2,
          x: cursorX,
          width: 112,
          height: 108,
          yBottomOffset: 0,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        hazards.push({
          id: idCounter.value++,
          kind: 'knife_fly',
          zoneId: 2,
          x: cursorX + 575,
          width: 82,
          height: 28,
          yBottomOffset: 68,
          speedX: -85,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 30, 178, 3, 58, 'pumpkin', idCounter);
        addLowTrail(items, cursorX + 360, 2, 52, 'corn', idCounter);
        cursorX += 800;
      } else if (pattern === 1) {
        hazards.push({
          id: idCounter.value++,
          kind: 'knife_swing',
          zoneId: 2,
          x: cursorX,
          width: 86,
          height: 64,
          yBottomOffset: 54,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        covers.push({
          id: idCounter.value++,
          kind: 'barrel_cover',
          zoneId: 2,
          x: cursorX + 185,
          width: 96,
          height: 84,
        });
        addLowTrail(items, cursorX - 20, 3, 50, 'corn', idCounter);
        cursorX += 440;
      } else if (pattern === 2) {
        hazards.push({
          id: idCounter.value++,
          kind: 'roast_pan',
          zoneId: 2,
          x: cursorX,
          width: 84,
          height: 54,
          yBottomOffset: 0,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        hazards.push({
          id: idCounter.value++,
          kind: 'oven',
          zoneId: 2,
          x: cursorX + 440,
          width: 112,
          height: 108,
          yBottomOffset: 0,
          speedX: 0,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        addCollectibleArc(items, cursorX - 25, 118, 2, 54, 'corn', idCounter);
        addCollectibleArc(items, cursorX + 410, 176, 3, 54, 'pumpkin', idCounter);
        cursorX += 940;
      } else if (pattern === 3) {
        hazards.push({
          id: idCounter.value++,
          kind: 'knife_fly',
          zoneId: 2,
          x: cursorX + 60,
          width: 84,
          height: 28,
          yBottomOffset: 68,
          speedX: -85 - progress * 15,
          phase: rng() * Math.PI * 2,
          cleared: false,
          hit: false,
        });
        hazards.push({
          id: idCounter.value++,
          kind: 'roast_pan',
          zoneId: 2,
          x: cursorX + 360,
          width: 84,
          height: 54,
          yBottomOffset: 0,
          speedX: 0,
          phase: 0,
          cleared: false,
          hit: false,
        });
        addLowTrail(items, cursorX + 20, 2, 52, 'corn', idCounter);
        addCollectibleArc(items, cursorX + 330, 122, 3, 48, 'corn', idCounter);
        cursorX += 680;
      } else {
        hazards.push({
          id: idCounter.value++,
          kind: 'oven',
          zoneId: 2,
          x: cursorX,
          width: 112,
          height: 108,
          yBottomOffset: 0,
          speedX: 0,
          phase: 0.4,
          cleared: false,
          hit: false,
        });
        hazards.push({
          id: idCounter.value++,
          kind: 'knife_swing',
          zoneId: 2,
          x: cursorX + 435,
          width: 86,
          height: 62,
          yBottomOffset: 54,
          speedX: 0,
          phase: 1.2,
          cleared: false,
          hit: false,
        });
        covers.push({
          id: idCounter.value++,
          kind: 'barrel_cover',
          zoneId: 2,
          x: cursorX + 610,
          width: 96,
          height: 84,
        });
        addCollectibleArc(items, cursorX - 25, 176, 3, 55, 'pumpkin', idCounter);
        cursorX += 780;
      }
    }

    beatIndex += 1;
  }

  return { hazards, covers, items, routeEndPx };
}
