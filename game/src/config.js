// Core dimensions, tuning constants, and woodblock / linocut storybook autumn palette.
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

// High-contrast woodblock / linocut autumn storybook palette.
// Dusk plum anchors distant shadows so warm vermilion, ochre, and ember tones glow cleanly.
export const PALETTE = {
  espresso: '#1A0F0A',
  bark: '#331C13',
  duskPlum: '#3B2B36',
  cedar: '#6E3B21',
  cinnamon: '#9A542F',
  burntOrange: '#D45B22',
  pumpkin: '#E67A2E',
  deepRust: '#A43B18',
  goldAmber: '#F4BC4A',
  wheat: '#FCE5AC',
  ochre: '#C9821E',
  barnRed: '#B83322',
  scarfCrimson: '#CE3B28',
  cranberry: '#7E1D17',
  cream: '#F4E6C4',
  linen: '#E6D2A4',
  parchmentEdge: '#C7A974',
  sage: '#586E43',
  moss: '#2D4126',
  hearthEmber: '#FF641E',
  steelLight: '#E5DEC9',
  steelMid: '#9B9388',
  steelDark: '#47403B',
};
