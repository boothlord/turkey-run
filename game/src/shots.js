// Deterministic screenshot staging behind ?shot=title|farm|kitchen|escaped&seed=1.
import { GROUND_Y, PX_PER_YARD, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, STEP } from './config.js';
import { getZoneForYard } from './zones.js';

function isOverheadHazard(kind) {
  return kind === 'fence_bar' || kind === 'scarecrow_arm' || kind === 'knife_swing' || kind === 'knife_fly';
}

function autopilotControls(state) {
  const tk = state.turkey;
  const zone = getZoneForYard(state.distanceYards);
  const baseSpeed = zone.speed;
  const tkLeft = tk.x + 8;
  const tkRight = tk.x + tk.width - 8;

  // Find the nearest active hazard overlapping or ahead of the turkey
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

  if (nearest) {
    const sx = nearestSx;
    const relSpeed = baseSpeed - (nearest.speedX || 0);
    if (isOverheadHazard(nearest.kind)) {
      const lead = tk.grounded ? 0.25 : 0.42;
      if (sx <= tkRight + relSpeed * lead) {
        duckHeld = true;
      }
    } else {
      const distToFront = sx - tkRight;
      const triggerDist = nearest.kind === 'oven' ? 118 : 102;
      if (distToFront <= triggerDist && distToFront >= -12 && tk.grounded) {
        jumpPressed = true;
      } else if (!tk.grounded && tk.jumpsUsed < 2) {
        const horizOverlap = sx < tkRight + 26 && sx + nearest.width > tkLeft - 4;
        const hzTop = GROUND_Y - nearest.yBottomOffset - nearest.height + (nearest.kind === 'oven' ? 20 : 12);
        if (horizOverlap && tk.vy > -10 && tk.y + tk.height > hzTop - 16) {
          jumpPressed = true;
        }
      }
    }
  }

  return {
    jumpPressed,
    jumpHeld: jumpPressed,
    duckHeld: jumpPressed ? false : duckHeld,
    hidePressed: false,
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
    const maxSteps = Math.floor(28 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      world.step(STEP, autopilotControls(world.state));
      const st = world.state;
      if (st.distanceYards >= 110 && !st.turkey.grounded && st.turkey.y < GROUND_Y - st.turkey.height - 58) {
        const leapingHay = st.hazards.some((hz) => {
          if (hz.kind !== 'hay_bale' && hz.kind !== 'hay_stack_tall') return false;
          const sx = hz.x - st.distancePx;
          return sx > st.turkey.x - 15 && sx < st.turkey.x + 115;
        });
        if (leapingHay && st.score >= 120) break;
      }
    }
    return;
  }

  if (shotName === 'kitchen') {
    const maxSteps = Math.floor(120 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      world.step(STEP, autopilotControls(world.state));
      const st = world.state;
      if (st.screen === SCREEN_OVER) break;
      if (st.zoneId === 2 && st.distanceYards >= 1045) {
        let ovenNear = false;
        let knifeNear = false;
        for (let j = 0; j < st.hazards.length; j += 1) {
          const hz = st.hazards[j];
          const sx = hz.x - st.distancePx;
          if (hz.kind === 'oven' && sx >= 340 && sx <= 500) ovenNear = true;
          if ((hz.kind === 'knife_fly' || hz.kind === 'knife_swing') && sx >= 220 && sx <= 820) knifeNear = true;
        }
        if (ovenNear && knifeNear && !st.turkey.grounded && st.turkey.y < GROUND_Y - st.turkey.height - 65) {
          break;
        }
      }
    }
    return;
  }

  if (shotName === 'escaped') {
    const maxSteps = Math.floor(150 / STEP);
    for (let i = 0; i < maxSteps; i += 1) {
      world.step(STEP, autopilotControls(world.state));
      if (world.state.screen === SCREEN_OVER) break;
    }
    for (let i = 0; i < 12; i += 1) {
      world.step(STEP, {});
    }
    if (world.state.distancePx < 1500 * PX_PER_YARD && world.state.screen !== SCREEN_OVER) {
      world.state.screen = SCREEN_OVER;
      world.state.outcome = 'escaped';
    }
  }
}
