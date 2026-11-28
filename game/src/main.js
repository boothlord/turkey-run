// Main game loop, canvas rendering pipeline, screenshot staging hook, and accessible UI synchronization.
import { createAudio } from './audio.js';
import { drawChaser, drawDecoysAndProjectiles } from './chaser.js';
import { CANVAS_HEIGHT, CANVAS_WIDTH, MODES, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, STEP } from './config.js';
import { drawEndOverlay, drawHud, drawTitleOverlay } from './hud.js';
import { createInput } from './input.js';
import { drawCovers, drawForegroundSilhouettes, drawSceneBackground } from './backdrops.js';
import { drawHazards, drawItems } from './hazards.js';
import { drawParticlesAndLeaves } from './particles.js';
import { drawWoodcutFrame } from './printcraft.js';
import { stageShot } from './shots.js';
import { drawTurkey } from './turkey.js';
import { createWorld } from './world.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const titleActionsEl = document.getElementById('title-actions');
const endActionsEl = document.getElementById('end-actions');
const btnRun = document.getElementById('btn-run');
const btnRestart = document.getElementById('btn-restart');
const btnModeTitle = document.getElementById('btn-mode-title');
const btnModeOver = document.getElementById('btn-mode-over');
const btnPause = document.getElementById('btn-pause');
const btnSound = document.getElementById('btn-sound');
const btnResume = document.getElementById('btn-resume');
const btnPauseRestart = document.getElementById('btn-pause-restart');
const hudControlsEl = document.getElementById('hud-controls');
const pauseActionsEl = document.getElementById('pause-actions');

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const seedParam = Number(params.get('seed'));
const initialSeed = Number.isInteger(seedParam) && seedParam > 0 ? seedParam : 1;

const world = createWorld(initialSeed);
const audio = createAudio();
let lastAnnounced = '';

function announce(text) {
  if (!statusEl || !text || text === lastAnnounced) return;
  lastAnnounced = text;
  statusEl.textContent = text;
}

function syncUiButtons() {
  const screen = world.state.screen;
  titleActionsEl.hidden = screen !== SCREEN_TITLE;
  endActionsEl.hidden = screen !== SCREEN_OVER;
  btnRun.hidden = screen !== SCREEN_TITLE;
  btnRestart.hidden = screen !== SCREEN_OVER;
  hudControlsEl.hidden = screen !== SCREEN_PLAY && screen !== SCREEN_PAUSED;
  pauseActionsEl.hidden = screen !== SCREEN_PAUSED;

  const roast = world.state.mode === 'roast';
  const modeText = `Mode: ${MODES[world.state.mode].label}`;
  btnModeTitle.textContent = modeText;
  btnModeOver.textContent = modeText;
  btnModeTitle.setAttribute('aria-pressed', roast ? 'true' : 'false');
  btnModeOver.setAttribute('aria-pressed', roast ? 'true' : 'false');

  const paused = screen === SCREEN_PAUSED;
  btnPause.setAttribute('aria-pressed', paused ? 'true' : 'false');
  btnPause.textContent = paused ? 'Resume' : 'Pause';

  const muted = audio.isMuted();
  btnSound.setAttribute('aria-pressed', muted ? 'true' : 'false');
  btnSound.textContent = muted ? 'Sound: Off' : 'Sound: On';
}

function startOrRestartGame() {
  audio.unlock();
  world.startRun(initialSeed);
  syncUiButtons();
  announce('Run started in The Long Field. Jump, hide, dash, and drop decoys to escape.');
}

function toggleGameMode() {
  audio.unlock();
  const mode = world.toggleMode();
  syncUiButtons();
  announce(`Switched to ${MODES[mode].label}.`);
}

function togglePauseGame() {
  if (world.state.screen !== SCREEN_PLAY && world.state.screen !== SCREEN_PAUSED) return;
  audio.unlock();
  world.togglePause();
  syncUiButtons();
  announce(world.state.screen === SCREEN_PAUSED ? 'Game paused.' : 'Game resumed.');
}

function toggleSoundState() {
  audio.unlock();
  const muted = audio.toggleMute();
  syncUiButtons();
  announce(muted ? 'Sound muted.' : 'Sound enabled.');
}

btnRun.addEventListener('click', startOrRestartGame);
btnRestart.addEventListener('click', startOrRestartGame);
btnModeTitle.addEventListener('click', toggleGameMode);
btnModeOver.addEventListener('click', toggleGameMode);
btnPause.addEventListener('click', togglePauseGame);
btnResume.addEventListener('click', togglePauseGame);
btnPauseRestart.addEventListener('click', startOrRestartGame);
btnSound.addEventListener('click', toggleSoundState);

const input = createInput(canvas, {
  onInteract: () => audio.unlock(),
  onPause: togglePauseGame,
  onMute: toggleSoundState,
  onStartOrRestart: () => {
    if (world.state.screen === SCREEN_TITLE || world.state.screen === SCREEN_OVER) {
      startOrRestartGame();
    }
  },
});

function renderFrame() {
  ctx.save();
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  if (world.state.shakeTimer > 0) {
    const sx = Math.sin(world.state.time * 55) * world.state.shakeMag;
    const sy = Math.cos(world.state.time * 47) * world.state.shakeMag * 0.6;
    ctx.translate(sx, sy);
  }

  drawSceneBackground(ctx, world.state);
  drawCovers(ctx, world.state);
  drawItems(ctx, world.state);
  drawHazards(ctx, world.state);
  drawDecoysAndProjectiles(ctx, world.state);
  drawChaser(ctx, world.state);
  drawTurkey(ctx, world.state);
  drawParticlesAndLeaves(ctx, world.state);
  drawForegroundSilhouettes(ctx, world.state);
  ctx.restore();

  drawHud(ctx, world.state);
  if (world.state.screen === SCREEN_TITLE) {
    drawTitleOverlay(ctx, world.state);
  } else if (world.state.screen === SCREEN_PAUSED || world.state.screen === SCREEN_OVER) {
    drawEndOverlay(ctx, world.state);
  }
  drawWoodcutFrame(ctx, CANVAS_WIDTH, CANVAS_HEIGHT);
}

if (shotName) {
  stageShot(shotName, world);
  syncUiButtons();
  renderFrame();
  window.__turkeyShotReady = true;
} else {
  syncUiButtons();
  renderFrame();
  let lastTs = performance.now();
  let accumulator = 0;

  function frame(now) {
    const rawDt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;
    accumulator += rawDt;

    while (accumulator >= STEP) {
      const controls = input.consumeControls();
      const events = world.step(STEP, controls);
      audio.handleEvents(events);
      audio.tickMusic(STEP, world.state.screen, world.state.zoneId);
      if (events.includes('zone_1')) announce('Entered Pumpkin Row.');
      if (events.includes('zone_2')) announce('Entered Barn Alley. Watch for thrown nets.');
      if (events.includes('zone_3')) announce('Entered The Pantry.');
      if (events.includes('zone_4')) announce('Entered The Kitchen. Watch out for the oven and carving knives.');
      if (events.includes('escaped')) announce('Escaped! Safe in the autumn woods.');
      if (events.includes('caught')) announce('Caught by the farmer.');
      accumulator -= STEP;
    }

    syncUiButtons();
    renderFrame();
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
