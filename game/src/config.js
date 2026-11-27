// Core dimensions, tuning constants, and coherent autumn storybook palette.
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;
export const GROUND_Y = 592;
export const STEP = 1 / 60;
export const PX_PER_YARD = 24;
export const ROUTE_YARDS = 1500;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

export const TURKEY_CFG = {
  x: 345,
  width: 64,
  standHeight: 74,
  duckHeight: 42,
  gravity: 2200,
  jumpVelocity: -815,
  flapVelocity: -705,
  maxJumps: 2,
  coyoteTime: 0.11,
  jumpBuffer: 0.12,
  maxHideTime: 1.45,
  invulnDuration: 1.15,
  maxLives: 3,
  scarfSegments: 6,
};

export const CHASER_CFG = {
  startGap: 215,
  minGap: 24,
  maxGap: 270,
  hitPenaltyGap: 88,
  closeCallBonusGap: 14,
  hideCooldownGain: 78,
  searchDuration: 1.35,
  spottedDuration: 0.95,
  lungeDuration: 0.65,
};

// Warm golden-hour autumn storybook palette.
// Purposeful accent: hearthEmber is reserved strictly for kitchen oven flames and hazard alerts.
export const PALETTE = {
  espresso: '#2E1A11',
  bark: '#4E2E1E',
  cedar: '#73472D',
  cinnamon: '#9A6340',
  burntOrange: '#D96528',
  pumpkin: '#E8833A',
  deepRust: '#B54819',
  goldAmber: '#F2B84B',
  wheat: '#F8D889',
  ochre: '#C78A22',
  barnRed: '#A82D24',
  scarfCrimson: '#C83E31',
  cranberry: '#8D1F18',
  cream: '#FAF0D7',
  linen: '#F0DFB8',
  parchmentEdge: '#D8BA88',
  sage: '#5C6F42',
  moss: '#3F4F2B',
  hearthEmber: '#FF6B24',
  steelLight: '#E7E1D6',
  steelMid: '#ABA296',
  steelDark: '#6A625B',
};
