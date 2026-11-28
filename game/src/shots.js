// Deterministic screenshot staging (?shot=title|farm|kitchen|escaped&seed=1) across 5 zones.
import { GROUND_Y, PX_PER_YARD, ROUTE_YARDS, SCREEN_OVER, SCREEN_TITLE, STEP } from './config.js';
import { getZoneForYard } from './zones.js';

const OVERHEAD = new Set([
  'fence_bar',
  'scarecrow_arm',
  'timber_beam',
  'grain_sack',
  'spice_rack',
  'knife_swing',
  'knife_fly',
]);

function autopilotControls(state, shotName) {
  const tk = state.turkey;
  const zone = getZoneForYard(state.distanceYards);
  const baseSpeed = zone.speed;
  const tkLeft = tk.x + 8;
  const tkRight = tk.x + tk.width - 8;

  let nearest = null;
  let nearestSx = Infinity;
  for (let i = 0; i < state.hazards.length; i += 1) {
    const hz = state.hazards[i];
    if (hz.hit) continue;
    const sx = hz.x - state.distancePx;
    if (sx + hz.width < tkLeft - 4) continue;
    if (sx < nearestSx) {
      nearestSx = sx;
      nearest = hz;
    }
  }

  let jumpPressed = false;
  let duckHeld = false;
  let hidePressed = false;
  let dashPressed = false;
  let decoyPressed = false;

  // Slip past searches briefly inside safe covers when no immediate hazard threatens
  const safeDistance = nearest ? nearestSx - tkRight : Infinity;
  const allowHide = shotName === 'escaped' || (shotName === 'kitchen' && state.distanceYards < 1300);
  if (tk.hiding) {
    if (tk.hideTimer < 0.56 && safeDistance > 130) {
      duckHeld = true;
    }
  } else if (allowHide && tk.nearCover && tk.grounded && safeDistance > 175 && state.stealthSlips < 3 && state.distanceYards > 95) {
    hidePressed = true;
    duckHeld = true;
  }

  // Dodge thrown Farmer nets or trigger Feather Dash opportunistically
  for (let i = 0; i < state.projectiles.length; i += 1) {
    const pr = state.projectiles[i];
    const px = pr.x - state.distancePx;
    if (px >= tkLeft - 12 && px <= tkRight + 90 && state.dashCooldown <= 0 && shotName !== 'farm') {
      dashPressed = true;
      break;
    }
  }

  if (shotName === 'farm' && state.decoyCooldown <= 0 && state.distanceYards >= 74 && state.distanceYards <= 78) {
    decoyPressed = true;
  } else if (shotName === 'escaped' && state.decoyCooldown <= 0 && state.chaser.gap < 175 && state.distanceYards > 120) {
    decoyPressed = true;
  }

  const intentionalGraze =
    shotName === 'kitchen' &&
    state.distanceYards >= 1530 &&
    state.distanceYards < 1595 &&
    state.lives === 3 &&
    nearest &&
    !OVERHEAD.has(nearest.kind);

  if (nearest && !duckHeld && !intentionalGraze) {
    const sx = nearestSx;
    const relSpeed = baseSpeed - (nearest.speedX || 0);
    if (OVERHEAD.has(nearest.kind)) {
      const lead = tk.grounded ? 0.25 : 0.44;
      if (sx <= tkRight + relSpeed * lead) {
        duckHeld = true;
      }
    } else {
      const distToFront = sx - tkRight;
      const triggerDist = nearest.kind === 'oven' ? 124 : 104;
      if (distToFront <= triggerDist && distToFront >= -14 && tk.grounded) {
        jumpPressed = true;
      } else if (!tk.grounded && tk.jumpsUsed < 2) {
        const horizOverlap = sx < tkRight + 28 && sx + nearest.width > tkLeft - 6;
        const hzTop = GROUND_Y - nearest.yBottomOffset - nearest.height + (nearest.kind === 'oven' ? 20 : 12);
        if (horizOverlap && tk.vy > -10 && tk.y + tk.height > hzTop - 18) {
          jumpPressed = true;
        }
      }
    }
  }

  return {
    jumpPressed,
    jumpHeld: jumpPressed,
    duckHeld: jumpPressed ? false : duckHeld,
    hidePressed,
    dashPressed,
    decoyPressed,
  };
}

export function stageShot(shotName, world) {
  const seed = world.state.seed || 1;

  if (shotName === 'title') {
    world.reset(seed, SCREEN_TITLE);
    for (let i = 0; i < Math.floor(3.4 / STEP); i += 1) {
      world.step(STEP, {});
    }
    return;
  }

  world.startRun(seed);

  if (shotName === 'farm') {
    const maxSteps = Math.floor(24 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      world.step(STEP, autopilotControls(world.state, 'farm'));
      const st = world.state;
      if (st.distanceYards >= 78 && !st.turkey.grounded && st.turkey.y < GROUND_Y - st.turkey.height - 52) {
        const leapingHay = st.hazards.some((hz) => {
          if (hz.kind !== 'hay_bale' && hz.kind !== 'hay_stack_tall') return false;
          const sx = hz.x - st.distancePx;
          return sx > st.turkey.x - 18 && sx < st.turkey.x + 125;
        });
        if (leapingHay && st.score >= 120 && st.chaser.mode === 'chasing') break;
      }
    }
    return;
  }

  if (shotName === 'caught') {
    const maxSteps = Math.floor(30 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      world.step(STEP, {});
      if (world.state.screen === SCREEN_OVER) break;
    }
    for (let i = 0; i < 10; i += 1) {
      world.step(STEP, {});
    }
    return;
  }

  if (shotName === 'kitchen') {
    const maxSteps = Math.floor(150 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      const ctrl = autopilotControls(world.state, 'kitchen');
      const st = world.state;
      let ovenNear = false;
      let knifeNear = false;
      if (st.zoneId === 4 && st.distanceYards >= 1630) {
        for (let j = 0; j < st.hazards.length; j += 1) {
          const hz = st.hazards[j];
          const sx = hz.x - st.distancePx;
          if (hz.kind === 'oven' && sx >= 330 && sx <= 490) ovenNear = true;
          if ((hz.kind === 'knife_fly' || hz.kind === 'knife_swing') && sx >= 220 && sx <= 860) knifeNear = true;
        }
        if (ovenNear && knifeNear && !st.turkey.grounded && st.turkey.y < GROUND_Y - st.turkey.height - 62) {
          if (st.dashCooldown <= 0) ctrl.dashPressed = true;
          world.step(STEP, ctrl);
          break;
        }
      }
      world.step(STEP, ctrl);
      if (st.screen === SCREEN_OVER) break;
    }
    return;
  }

  if (shotName === 'escaped') {
    const maxSteps = Math.floor(185 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      world.step(STEP, autopilotControls(world.state, 'escaped'));
      if (world.state.screen === SCREEN_OVER) break;
    }
    for (let i = 0; i < 12; i += 1) {
      world.step(STEP, {});
    }
    if (world.state.distancePx < ROUTE_YARDS * PX_PER_YARD && world.state.screen !== SCREEN_OVER) {
      world.state.screen = SCREEN_OVER;
      world.state.outcome = 'escaped';
    }
  }
}
