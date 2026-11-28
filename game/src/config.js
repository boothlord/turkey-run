// Core dimensions, ability/mode constants, and high-contrast woodblock storybook palette.
export const CANVAS_WIDTH = 1280;
export const CANVAS_HEIGHT = 720;
export const GROUND_Y = 592;
export const STEP = 1 / 60;
export const PX_PER_YARD = 24;
export const ROUTE_YARDS = 2000;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

export const TURKEY_CFG = {
  x: 350,
  width: 68,
  standHeight: 78,
  duckHeight: 44,
  gravity: 2200,
  jumpVelocity: -820,
  flapVelocity: -710,
  maxJumps: 2,
  coyoteTime: 0.11,
  jumpBuffer: 0.12,
  maxHideTime: 1.45,
  invulnDuration: 1.15,
  maxLives: 3,
  scarfSegments: 6,
  dashDuration: 0.24,
  dashCooldown: 2.6,
  dashSpeedMult: 1.55,
  decoyCooldown: 5.5,
  decoyDuration: 2.8,
};

export const CHASER_CFG = {
  startGap: 180,
  minGap: 0,
  maxGap: 215,
  hitPenaltyGap: 68,
  closeCallBonusGap: 14,
  hideCooldownGain: 72,
  cleanRecoverRate: 6.5,
  searchDuration: 1.35,
  spottedDuration: 0.95,
  lungeDuration: 0.65,
  cornerGap: 100,
  netCooldown: 4.2,
  baitedDuration: 1.85,
};

export const MODES = {
  standard: { id: 'standard', label: 'Standard', speedMult: 1.0, gapMult: 1.0, scoreMult: 1.0 },
  roast: { id: 'roast', label: 'Roast Mode', speedMult: 1.14, gapMult: 0.85, scoreMult: 1.5 },
};

// High-contrast woodblock / linocut autumn storybook palette.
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
  plasterWarm: '#D9C096',
  sage: '#586E43',
  moss: '#2D4126',
  hearthEmber: '#FF641E',
  steelGleam: '#F8F4E6',
  steelLight: '#E5DEC9',
  steelMid: '#9B9388',
  steelDark: '#47403B',
};
