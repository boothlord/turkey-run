// Deterministic fixed-timestep game simulation with 5 zones, Feather Dash, Gobble Decoy, and Farmer net AI.
import {
  CHASER_CFG,
  GROUND_Y,
  MODES,
  PX_PER_YARD,
  ROUTE_YARDS,
  SCREEN_OVER,
  SCREEN_PAUSED,
  SCREEN_PLAY,
  SCREEN_TITLE,
  TURKEY_CFG,
} from './config.js';
import { computeRunMedals, evaluateRunGrade, loadRunRecords, saveRunRecords } from './medals.js';
import { buildRoute, createRng, getZoneForYard } from './zones.js';

function makeScarfNodes(anchorX, anchorY) {
  const nodes = [];
  for (let i = 0; i < TURKEY_CFG.scarfSegments; i += 1) {
    nodes.push({ x: anchorX - i * 10, y: anchorY + i * 2 });
  }
  return nodes;
}

export function createWorld(initialSeed = 1) {
  let rng = createRng(initialSeed);
  let route = buildRoute(initialSeed);
  let records = loadRunRecords();

  const state = {
    seed: initialSeed,
    mode: 'standard',
    screen: SCREEN_TITLE,
    outcome: null,
    time: 0,
    runTime: 0,
    distancePx: 0,
    distanceYards: 0,
    zoneId: 0,
    zoneName: 'The Long Field',
    zoneBannerTimer: 0,
    score: 0,
    bestScore: records.bestScore,
    bestTime: records.bestTime,
    bestGrade: records.bestGrade,
    combo: 0,
    comboTimer: 0,
    cornCount: 0,
    pumpkinCount: 0,
    closeCalls: 0,
    stealthSlips: 0,
    decoyBaits: 0,
    dashTimer: 0,
    dashCooldown: 0,
    decoyCooldown: 0,
    lives: TURKEY_CFG.maxLives,
    shakeTimer: 0,
    shakeMag: 0,
    feedbackText: '',
    feedbackTimer: 0,
    gradeInfo: null,
    medals: [],
    newlyUnlockedMedals: [],
    turkey: null,
    chaser: null,
    hazards: route.hazards,
    covers: route.covers,
    items: route.items,
    decoys: [],
    projectiles: [],
    routeEndPx: route.routeEndPx,
    particles: [],
    popups: [],
    ambientLeaves: [],
    events: [],
  };

  function seedAmbientLeaves() {
    state.ambientLeaves = [];
    for (let i = 0; i < 16; i += 1) {
      state.ambientLeaves.push({
        x: rng() * 1340,
        y: 40 + rng() * 520,
        vx: -48 - rng() * 42,
        vy: 18 + rng() * 26,
        size: 6 + rng() * 7,
        rot: rng() * Math.PI * 2,
        vrot: (rng() - 0.5) * 3.5,
        tone: Math.floor(rng() * 3),
      });
    }
  }

  function emitParticles(kind, x, y, count, spreadX, spreadY) {
    for (let i = 0; i < count; i += 1) {
      if (state.particles.length >= 160) state.particles.shift();
      state.particles.push({
        kind,
        x,
        y,
        vx: (rng() - 0.5) * spreadX,
        vy: -Math.abs(rng() * spreadY) - 20,
        life: 0.45 + rng() * 0.45,
        maxLife: 0.9,
        size: 4 + rng() * 6,
        rot: rng() * Math.PI * 2,
        vrot: (rng() - 0.5) * 9,
        tone: Math.floor(rng() * 3),
      });
    }
  }

  function addPopup(text, x, y, tone = 'gold') {
    let adjustedY = y - 22;
    for (let i = 0; i < state.popups.length; i += 1) {
      const other = state.popups[i];
      if (Math.abs(other.x - x) < 156 && Math.abs(other.y - adjustedY) < 28) {
        adjustedY = other.y - 28;
      }
    }
    state.popups.push({
      text,
      x,
      y: adjustedY,
      vy: -54,
      life: 0.95,
      maxLife: 0.95,
      tone,
    });
  }

  function bumpCombo() {
    state.combo = Math.min(3, state.combo + 1);
    state.comboTimer = 4.2;
  }

  function comboMult() {
    return state.combo >= 3 ? 2.0 : state.combo === 2 ? 1.5 : 1.0;
  }

  function reset(nextSeed = state.seed, targetScreen = SCREEN_TITLE, nextMode = state.mode) {
    state.seed = nextSeed;
    state.mode = MODES[nextMode] ? nextMode : 'standard';
    const modeCfg = MODES[state.mode];
    rng = createRng(nextSeed);
    route = buildRoute(nextSeed);
    records = loadRunRecords();
    state.screen = targetScreen;
    state.outcome = null;
    state.time = 0;
    state.runTime = 0;
    state.distancePx = 0;
    state.distanceYards = 0;
    state.zoneId = 0;
    state.zoneName = 'The Long Field';
    state.zoneBannerTimer = targetScreen === SCREEN_PLAY ? 2.2 : 0;
    state.score = 0;
    state.bestScore = records.bestScore;
    state.bestTime = records.bestTime;
    state.bestGrade = records.bestGrade;
    state.combo = 0;
    state.comboTimer = 0;
    state.cornCount = 0;
    state.pumpkinCount = 0;
    state.closeCalls = 0;
    state.stealthSlips = 0;
    state.decoyBaits = 0;
    state.dashTimer = 0;
    state.dashCooldown = 0;
    state.decoyCooldown = 0;
    state.lives = TURKEY_CFG.maxLives;
    state.shakeTimer = 0;
    state.shakeMag = 0;
    state.feedbackText = '';
    state.feedbackTimer = 0;
    state.gradeInfo = null;
    state.medals = [];
    state.newlyUnlockedMedals = [];
    state.hazards = route.hazards;
    state.covers = route.covers;
    state.items = route.items;
    state.decoys = [];
    state.projectiles = [];
    state.routeEndPx = route.routeEndPx;
    state.particles = [];
    state.popups = [];
    state.events = [];

    const startY = GROUND_Y - TURKEY_CFG.standHeight;
    state.turkey = {
      x: TURKEY_CFG.x,
      y: startY,
      vy: 0,
      width: TURKEY_CFG.width,
      height: TURKEY_CFG.standHeight,
      grounded: true,
      jumpsUsed: 0,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      ducking: false,
      hiding: false,
      hideTimer: 0,
      nearCover: null,
      invulnTimer: 0,
      stumbleTimer: 0,
      squashX: 1,
      squashY: 1,
      stridePhase: 0,
      flapTimer: 0,
      scarf: makeScarfNodes(TURKEY_CFG.x + 36, startY + 28),
    };

    state.chaser = {
      gap: Math.round(CHASER_CFG.startGap * modeCfg.gapMult),
      mode: 'chasing',
      modeTimer: 0,
      netCooldown: 2.0,
      stridePhase: 0,
    };

    seedAmbientLeaves();
  }

  function startRun(nextSeed = state.seed) {
    reset(nextSeed, SCREEN_PLAY, state.mode);
    state.events.push('start');
  }

  function toggleMode() {
    if (state.screen === SCREEN_PLAY || state.screen === SCREEN_PAUSED) return state.mode;
    state.mode = state.mode === 'standard' ? 'roast' : 'standard';
    return state.mode;
  }

  function togglePause() {
    if (state.screen === SCREEN_PLAY) {
      state.screen = SCREEN_PAUSED;
      state.events.push('pause');
    } else if (state.screen === SCREEN_PAUSED) {
      state.screen = SCREEN_PLAY;
      state.events.push('resume');
    }
  }

  function updateScarf(dt, forwardSpeed) {
    const tk = state.turkey;
    const anchorX = tk.x + (tk.ducking ? 40 : 35);
    const anchorY = tk.y + (tk.ducking ? 18 : 30);
    const nodes = tk.scarf;
    nodes[0].x = anchorX;
    nodes[0].y = anchorY;
    for (let i = 1; i < nodes.length; i += 1) {
      const prev = nodes[i - 1];
      const cur = nodes[i];
      const wave = Math.sin(state.time * 13 - i * 0.9) * (tk.hiding ? 1.5 : state.dashTimer > 0 ? 6.2 : 4.2);
      const targetX = prev.x - 10.5 - (forwardSpeed > 0 ? 1.6 : 0);
      const targetY = prev.y + wave * 0.45 - tk.vy * 0.004;
      const lerp = Math.min(1, dt * 22);
      cur.x += (targetX - cur.x) * lerp;
      cur.y += (targetY - cur.y) * lerp;
    }
  }

  function updateAmbient(dt, speed) {
    for (let i = 0; i < state.ambientLeaves.length; i += 1) {
      const leaf = state.ambientLeaves[i];
      leaf.x += (leaf.vx - speed * 0.25) * dt;
      leaf.y += (leaf.vy + Math.sin(state.time * 3 + i) * 14) * dt;
      leaf.rot += leaf.vrot * dt;
      if (leaf.x < -40 || leaf.y > GROUND_Y + 30) {
        leaf.x = 1310 + (i % 5) * 28;
        leaf.y = 30 + ((i * 67) % 340);
      }
    }

    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += (p.vx - speed * 0.4) * dt;
      p.y += p.vy * dt;
      p.vy += 420 * dt;
      p.rot += p.vrot * dt;
    }

    for (let i = state.popups.length - 1; i >= 0; i -= 1) {
      const pop = state.popups[i];
      pop.life -= dt;
      if (pop.life <= 0) {
        state.popups.splice(i, 1);
        continue;
      }
      pop.y += pop.vy * dt;
    }
  }

  function finishRun(outcome) {
    const modeCfg = MODES[state.mode];
    state.screen = SCREEN_OVER;
    state.outcome = outcome;
    if (outcome === 'escaped') {
      state.score += Math.round((600 + state.lives * 150) * modeCfg.scoreMult);
      state.feedbackText = 'SAFE IN THE AUTUMN WOODS!';
      state.feedbackTimer = 3;
      emitParticles('feather', state.turkey.x + 30, state.turkey.y + 30, 24, 260, 320);
      state.events.push('escaped');
    } else {
      state.feedbackText = 'FARMER CORNERED THE TURKEY!';
      state.feedbackTimer = 3;
      emitParticles('feather', state.turkey.x + 28, state.turkey.y + 36, 16, 220, 260);
      state.events.push('caught');
    }
    state.gradeInfo = evaluateRunGrade(state);
    state.medals = computeRunMedals(state);
    const saved = saveRunRecords(state, state.gradeInfo, state.medals);
    state.bestScore = saved.records.bestScore;
    state.bestTime = saved.records.bestTime;
    state.bestGrade = saved.records.bestGrade;
    state.newlyUnlockedMedals = saved.newlyUnlocked;
  }

  function applyDamage(reasonText, eventTag) {
    const tk = state.turkey;
    const ch = state.chaser;
    if (tk.invulnTimer > 0) return false;
    state.lives -= 1;
    state.combo = 0;
    state.comboTimer = 0;
    tk.invulnTimer = TURKEY_CFG.invulnDuration;
    tk.stumbleTimer = 0.45;
    tk.squashX = 1.28;
    tk.squashY = 0.72;
    ch.gap = Math.max(CHASER_CFG.minGap, ch.gap - CHASER_CFG.hitPenaltyGap);
    ch.mode = 'lunging';
    ch.modeTimer = CHASER_CFG.lungeDuration;
    state.shakeTimer = 0.28;
    state.shakeMag = 7;
    state.feedbackText = reasonText;
    state.feedbackTimer = 1.25;
    addPopup('OUCH!', tk.x + 20, tk.y - 16, 'alert');
    emitParticles('feather', tk.x + 28, tk.y + 24, 12, 220, 250);
    state.events.push(eventTag);
    if (state.lives <= 0 || ch.gap <= CHASER_CFG.minGap) {
      finishRun('caught');
      return true;
    }
    return false;
  }

  function step(dt, controls = {}) {
    state.events = [];
    state.time += dt;

    if (state.screen === SCREEN_TITLE) {
      state.turkey.stridePhase += dt * 7;
      state.turkey.y = GROUND_Y - TURKEY_CFG.standHeight + Math.sin(state.time * 4.5) * 2.5;
      state.chaser.stridePhase += dt * 4.2;
      updateScarf(dt, 140);
      updateAmbient(dt, 90);
      return state.events;
    }

    if (state.screen === SCREEN_PAUSED) return state.events;

    if (state.screen === SCREEN_OVER) {
      updateScarf(dt, state.outcome === 'escaped' ? 180 : 0);
      updateAmbient(dt, state.outcome === 'escaped' ? 85 : 0);
      if (state.feedbackTimer > 0) state.feedbackTimer = Math.max(0, state.feedbackTimer - dt);
      if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
      return state.events;
    }

    const modeCfg = MODES[state.mode];
    state.runTime += dt;
    const tk = state.turkey;
    const ch = state.chaser;

    const currentZone = getZoneForYard(state.distanceYards);
    if (currentZone.id !== state.zoneId) {
      state.zoneId = currentZone.id;
      state.zoneName = currentZone.name;
      state.zoneBannerTimer = 2.4;
      state.events.push('zone_' + currentZone.id);
    }

    if (state.zoneBannerTimer > 0) state.zoneBannerTimer = Math.max(0, state.zoneBannerTimer - dt);
    if (state.feedbackTimer > 0) state.feedbackTimer = Math.max(0, state.feedbackTimer - dt);
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
    if (state.dashTimer > 0) state.dashTimer = Math.max(0, state.dashTimer - dt);
    if (state.dashCooldown > 0) state.dashCooldown = Math.max(0, state.dashCooldown - dt);
    if (state.decoyCooldown > 0) state.decoyCooldown = Math.max(0, state.decoyCooldown - dt);
    if (state.comboTimer > 0) {
      state.comboTimer = Math.max(0, state.comboTimer - dt);
      if (state.comboTimer === 0) state.combo = 0;
    }

    if (tk.invulnTimer > 0) tk.invulnTimer = Math.max(0, tk.invulnTimer - dt);
    if (tk.stumbleTimer > 0) tk.stumbleTimer = Math.max(0, tk.stumbleTimer - dt);
    if (tk.flapTimer > 0) tk.flapTimer = Math.max(0, tk.flapTimer - dt);

    // Feather Dash ability
    if (controls.dashPressed && state.dashCooldown <= 0 && !tk.hiding) {
      state.dashTimer = TURKEY_CFG.dashDuration;
      state.dashCooldown = TURKEY_CFG.dashCooldown;
      ch.gap = Math.min(CHASER_CFG.maxGap, ch.gap + 42);
      tk.squashX = 1.32;
      tk.squashY = 0.76;
      bumpCombo();
      emitParticles('feather', tk.x + 8, tk.y + 34, 9, 170, 130);
      addPopup('FEATHER DASH!', tk.x + 16, tk.y - 24, 'gold');
      state.events.push('dash');
    }

    // Gobble Decoy ability
    if (controls.decoyPressed && state.decoyCooldown <= 0) {
      state.decoyCooldown = TURKEY_CFG.decoyCooldown;
      state.decoys.push({
        id: Math.floor(state.time * 1000) + state.decoys.length,
        x: state.distancePx + tk.x - 16,
        y: GROUND_Y,
        life: TURKEY_CFG.decoyDuration,
        maxLife: TURKEY_CFG.decoyDuration,
        baited: false,
      });
      emitParticles('feather', tk.x, GROUND_Y - 24, 6, 120, 140);
      addPopup('GOBBLE DECOY!', tk.x + 10, tk.y - 26, 'gold');
      state.events.push('decoy');
    }

    // Check nearby hiding cover in world coordinates
    const turkeyWorldX = state.distancePx + tk.x;
    let activeCover = null;
    for (let i = 0; i < state.covers.length; i += 1) {
      const cv = state.covers[i];
      if (turkeyWorldX + tk.width * 0.5 >= cv.x && turkeyWorldX + tk.width * 0.5 <= cv.x + cv.width) {
        activeCover = cv;
        break;
      }
    }
    tk.nearCover = activeCover;

    const wantsDuck = Boolean(controls.duckHeld);
    const wantsHide = Boolean(controls.hidePressed) || (wantsDuck && activeCover !== null && tk.grounded);

    if (tk.hiding) {
      tk.hideTimer += dt;
      if (!activeCover || controls.jumpPressed || tk.hideTimer >= TURKEY_CFG.maxHideTime) {
        tk.hiding = false;
        if (tk.hideTimer >= TURKEY_CFG.maxHideTime) {
          ch.mode = 'spotted';
          ch.modeTimer = CHASER_CFG.spottedDuration;
          state.feedbackText = 'SPOTTED! KEEP RUNNING!';
          state.feedbackTimer = 1.1;
          addPopup('SPOTTED!', tk.x + 20, tk.y - 18, 'alert');
          state.events.push('spotted');
        } else if (tk.hideTimer >= 0.42) {
          state.stealthSlips += 1;
          const bonus = Math.round(150 * modeCfg.scoreMult * comboMult());
          state.score += bonus;
          bumpCombo();
          state.feedbackText = 'SLIPPED PAST FARMER!';
          state.feedbackTimer = 1.1;
          addPopup(`SLIPPED PAST! +${bonus}`, tk.x + 14, tk.y - 22, 'sage');
          state.events.push('stealth');
        }
      }
    } else if (wantsHide && activeCover && tk.grounded && state.dashTimer <= 0) {
      tk.hiding = true;
      tk.hideTimer = 0;
      ch.mode = 'searching';
      ch.modeTimer = CHASER_CFG.searchDuration;
      state.feedbackText = 'HIDDEN IN COVER!';
      state.feedbackTimer = 1.0;
      addPopup('HIDDEN!', tk.x + 12, tk.y - 18, 'sage');
      emitParticles('dust', tk.x + 28, GROUND_Y - 12, 8, 120, 120);
      state.events.push('hide');
    }

    // Ducking & height transitions
    tk.ducking = tk.hiding || wantsDuck;
    const desiredHeight = tk.ducking ? TURKEY_CFG.duckHeight : TURKEY_CFG.standHeight;
    if (tk.height !== desiredHeight) {
      const bottom = tk.y + tk.height;
      tk.height = desiredHeight;
      if (tk.grounded) tk.y = GROUND_Y - tk.height;
      else tk.y = bottom - tk.height;
    }

    // Jump buffering & coyote time
    if (controls.jumpPressed) {
      tk.jumpBufferTimer = TURKEY_CFG.jumpBuffer;
      tk.hiding = false;
    } else if (tk.jumpBufferTimer > 0) {
      tk.jumpBufferTimer = Math.max(0, tk.jumpBufferTimer - dt);
    }

    if (tk.grounded) tk.coyoteTimer = TURKEY_CFG.coyoteTime;
    else if (tk.coyoteTimer > 0) tk.coyoteTimer = Math.max(0, tk.coyoteTimer - dt);

    if (tk.jumpBufferTimer > 0) {
      if (tk.coyoteTimer > 0 || tk.grounded) {
        tk.vy = TURKEY_CFG.jumpVelocity;
        tk.grounded = false;
        tk.coyoteTimer = 0;
        tk.jumpBufferTimer = 0;
        tk.jumpsUsed = 1;
        tk.squashX = 0.82;
        tk.squashY = 1.24;
        emitParticles('dust', tk.x + 24, GROUND_Y - 4, 7, 130, 90);
        state.events.push('jump');
      } else if (tk.jumpsUsed < TURKEY_CFG.maxJumps) {
        tk.vy = TURKEY_CFG.flapVelocity;
        tk.jumpsUsed = 2;
        tk.jumpBufferTimer = 0;
        tk.flapTimer = 0.28;
        tk.squashX = 1.2;
        tk.squashY = 0.84;
        emitParticles('feather', tk.x + 18, tk.y + 34, 6, 150, 140);
        state.events.push('flap');
      }
    }

    // Speed scales by Zone, Dash, Stumble, Hiding, and Roast Mode
    const speedMult = tk.hiding
      ? 0.56
      : state.dashTimer > 0
        ? TURKEY_CFG.dashSpeedMult
        : tk.stumbleTimer > 0
          ? 0.72
          : 1.0;
    const forwardSpeed = currentZone.speed * modeCfg.speedMult * speedMult;

    if (!tk.grounded) {
      const fallBoost = wantsDuck ? 1.85 : 1.0;
      tk.vy += TURKEY_CFG.gravity * fallBoost * dt;
      tk.y += tk.vy * dt;
      if (tk.y + tk.height >= GROUND_Y) {
        tk.y = GROUND_Y - tk.height;
        tk.vy = 0;
        tk.grounded = true;
        tk.jumpsUsed = 0;
        tk.squashX = 1.22;
        tk.squashY = 0.8;
        emitParticles('dust', tk.x + 26, GROUND_Y - 3, 5, 110, 70);
      }
    } else {
      tk.stridePhase += dt * (forwardSpeed * 0.036);
      if (state.dashTimer > 0 && Math.floor(state.time * 28) !== Math.floor((state.time - dt) * 28)) {
        emitParticles('feather', tk.x + 6, tk.y + 34, 1, 80, 70);
      } else if (Math.floor((tk.stridePhase - dt * forwardSpeed * 0.036) / Math.PI) !== Math.floor(tk.stridePhase / Math.PI)) {
        emitParticles('dust', tk.x + 12, GROUND_Y - 2, 2, 70, 50);
      }
    }

    tk.squashX += (1 - tk.squashX) * Math.min(1, dt * 13);
    tk.squashY += (1 - tk.squashY) * Math.min(1, dt * 13);

    const deltaX = forwardSpeed * dt;
    state.distancePx += deltaX;
    state.distanceYards = Math.min(ROUTE_YARDS, state.distancePx / PX_PER_YARD);
    state.score += Math.floor(deltaX * 0.08 * modeCfg.scoreMult);

    // Update Decoys & Farmer bait interaction
    const farmerScreenX = tk.x - ch.gap - 44;
    for (let i = state.decoys.length - 1; i >= 0; i -= 1) {
      const dc = state.decoys[i];
      dc.life -= dt;
      const dSx = dc.x - state.distancePx;
      if (!dc.baited && farmerScreenX + 26 >= dSx - 16 && farmerScreenX <= dSx + 54) {
        dc.baited = true;
        dc.life = Math.min(dc.life, 0.8);
        ch.mode = 'baited';
        ch.modeTimer = CHASER_CFG.baitedDuration;
        ch.gap = Math.min(CHASER_CFG.maxGap, ch.gap + 75);
        state.decoyBaits += 1;
        const bonus = Math.round(175 * modeCfg.scoreMult * comboMult());
        state.score += bonus;
        bumpCombo();
        state.feedbackText = 'FARMER BAITED BY DECOY!';
        state.feedbackTimer = 1.1;
        addPopup(`BAITED! +${bonus}`, dSx + 12, GROUND_Y - 82, 'gold');
        emitParticles('feather', dSx, GROUND_Y - 24, 9, 140, 150);
        state.events.push('baited');
      }
      if (dc.life <= 0) state.decoys.splice(i, 1);
    }

    // Farmer Chaser AI (chasing / searching / baited / spotted / cornering / lunging + net throw)
    if (ch.netCooldown > 0) ch.netCooldown = Math.max(0, ch.netCooldown - dt);
    if (ch.modeTimer > 0) {
      ch.modeTimer = Math.max(0, ch.modeTimer - dt);
      if (ch.modeTimer === 0 && !tk.hiding) ch.mode = 'chasing';
    }

    if (tk.hiding) {
      ch.mode = 'searching';
      ch.gap = Math.min(CHASER_CFG.maxGap, ch.gap + CHASER_CFG.hideCooldownGain * dt);
    } else if (ch.mode === 'baited') {
      ch.gap = Math.min(CHASER_CFG.maxGap, ch.gap + 28 * dt);
      ch.stridePhase += dt * 3;
    } else if (ch.mode === 'spotted') {
      ch.gap = Math.max(CHASER_CFG.minGap, ch.gap - 42 * dt);
      ch.stridePhase += dt * 16;
    } else if (ch.mode === 'lunging') {
      ch.stridePhase += dt * 18;
    } else {
      const pressure = (currentZone.id >= 3 ? -2.2 : currentZone.id >= 1 ? -0.9 : 1.0) * modeCfg.speedMult;
      ch.gap = Math.min(CHASER_CFG.maxGap, Math.max(CHASER_CFG.minGap, ch.gap + pressure * dt));
      ch.stridePhase += dt * (11.5 + currentZone.id * 1.1);
      if (ch.gap <= CHASER_CFG.cornerGap) {
        ch.mode = 'cornering';
        if (currentZone.id >= 2 && ch.netCooldown <= 0 && state.distanceYards < ROUTE_YARDS - 40) {
          ch.netCooldown = CHASER_CFG.netCooldown;
          state.projectiles.push({
            id: Math.floor(state.time * 1000) + state.projectiles.length,
            kind: 'thrown_net',
            x: state.distancePx + farmerScreenX + 26,
            y: GROUND_Y - 76,
            vx: forwardSpeed + 265,
            vy: -135,
            radius: 20,
            rot: 0,
            hit: false,
            cleared: false,
          });
          emitParticles('dust', farmerScreenX + 24, GROUND_Y - 76, 5, 90, 90);
          state.events.push('net_throw');
        }
      } else if (ch.mode === 'cornering') {
        ch.mode = 'chasing';
      }
    }

    const tx1 = tk.x + 10;
    const ty1 = tk.y + 8;
    const tx2 = tk.x + tk.width - 10;
    const ty2 = tk.y + tk.height - 4;

    // Update Farmer thrown nets
    for (let i = state.projectiles.length - 1; i >= 0; i -= 1) {
      const pr = state.projectiles[i];
      pr.x += pr.vx * dt;
      pr.vy += 420 * dt;
      pr.y += pr.vy * dt;
      pr.rot += dt * 7;
      const sx = pr.x - state.distancePx;
      if (pr.y > GROUND_Y + 20 || sx > CANVAS_LIMIT_X) {
        state.projectiles.splice(i, 1);
        continue;
      }
      if (!pr.hit && !tk.hiding && state.dashTimer <= 0) {
        if (tx2 > sx - pr.radius && tx1 < sx + pr.radius && ty2 > pr.y - pr.radius && ty1 < pr.y + pr.radius) {
          pr.hit = true;
          state.projectiles.splice(i, 1);
          if (applyDamage('SNAGGED BY FARMER NET!', 'hit_net')) return state.events;
          continue;
        }
      } else if (!pr.cleared && sx > tx2 + 12) {
        pr.cleared = true;
        state.closeCalls += 1;
        const pts = Math.round(50 * modeCfg.scoreMult * comboMult());
        state.score += pts;
        bumpCombo();
        addPopup(`DODGED NET! +${pts}`, tk.x + 16, tk.y - 24, 'gold');
        state.events.push('close_call');
      }
    }

    // Hazards & close calls
    for (let i = 0; i < state.hazards.length; i += 1) {
      const hz = state.hazards[i];
      if (hz.speedX !== 0) {
        const approxScreenX = hz.x - state.distancePx;
        if (approxScreenX < 1220 && approxScreenX > -280) {
          hz.x += hz.speedX * dt;
        }
      }

      const sx = hz.x - state.distancePx;
      if (sx > 1420 || sx + hz.width < -220) continue;

      let sy = GROUND_Y - hz.yBottomOffset - hz.height;
      if (hz.kind === 'knife_swing' || hz.kind === 'grain_sack') {
        sy += Math.sin(state.time * 4.2 + hz.phase) * 18 * 0.35;
      }

      const hx1 = sx + 12;
      const hy1 = sy + (hz.kind === 'oven' ? 20 : 12);
      const hx2 = sx + hz.width - 12;
      const hy2 = sy + hz.height - 6;

      if (!hz.hit && !tk.hiding && tx2 > hx1 && tx1 < hx2 && ty2 > hy1 && ty1 < hy2) {
        hz.hit = true;
        const msg = hz.kind === 'oven'
          ? 'SCORCHED BY THE OVEN!'
          : hz.kind.startsWith('knife')
            ? 'CLIPPED BY A CARVING KNIFE!'
            : 'STUMBLED! FARMER CLOSES IN!';
        if (applyDamage(msg, 'hit_' + hz.kind)) return state.events;
      } else if (!hz.cleared && !hz.hit && sx + hz.width < tk.x) {
        hz.cleared = true;
        const verticalMargin = Math.min(Math.abs(ty2 - hy1), Math.abs(hy2 - ty1));
        if (verticalMargin < 42 || hz.kind === 'oven' || hz.kind.startsWith('knife')) {
          state.closeCalls += 1;
          bumpCombo();
          const pts = Math.round(45 * modeCfg.scoreMult * comboMult());
          state.score += pts;
          ch.gap = Math.min(CHASER_CFG.maxGap, ch.gap + CHASER_CFG.closeCallBonusGap);
          addPopup(`CLOSE CALL! +${pts}`, tk.x + 18, tk.y - 22, 'gold');
          state.events.push('close_call');
        }
      }
    }

    // Collectibles with combo multiplier
    for (let i = 0; i < state.items.length; i += 1) {
      const it = state.items[i];
      if (it.collected) continue;
      const sx = it.x - state.distancePx;
      if (sx > 1360 || sx + it.width < -120) continue;
      const sy = GROUND_Y - it.yOffset - it.height;
      if (tx2 + 6 > sx && tx1 - 6 < sx + it.width && ty2 + 6 > sy && ty1 - 6 < sy + it.height) {
        it.collected = true;
        bumpCombo();
        const pts = Math.round(it.points * modeCfg.scoreMult * comboMult());
        state.score += pts;
        if (it.kind === 'pumpkin') {
          state.pumpkinCount += 1;
          addPopup(`+${pts}`, sx + 12, sy - 26, 'orange');
          emitParticles('spark', sx + 14, sy + 14, 7, 130, 120);
          state.events.push('pumpkin');
        } else {
          state.cornCount += 1;
          addPopup(`+${pts}`, sx + 12, sy - 26, 'gold');
          emitParticles('spark', sx + 12, sy + 14, 5, 100, 100);
          state.events.push('corn');
        }
      }
    }

    // Kitchen oven ambient embers
    if (currentZone.id === 4 && Math.floor(state.time * 18) !== Math.floor((state.time - dt) * 18)) {
      for (let i = 0; i < state.hazards.length; i += 1) {
        const hz = state.hazards[i];
        if (hz.kind !== 'oven') continue;
        const sx = hz.x - state.distancePx;
        if (sx > -40 && sx < 1300) {
          emitParticles('ember', sx + 56, GROUND_Y - 44, 1, 55, 160);
        }
      }
    }

    updateScarf(dt, forwardSpeed);
    updateAmbient(dt, forwardSpeed);

    if (state.distanceYards >= ROUTE_YARDS) {
      finishRun('escaped');
    }

    return state.events;
  }

  const CANVAS_LIMIT_X = 1360;
  reset(initialSeed, SCREEN_TITLE, 'standard');

  return {
    state,
    reset,
    startRun,
    toggleMode,
    togglePause,
    step,
  };
}
