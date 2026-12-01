// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, groundY: 664 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const PLAYER = {
  width: 26,
  height: 46,
  speed: 268,
  jumpSpeed: 396,
  gravity: 1180,
  maxHealth: 100,
  maxHunger: 100,
  hungerRate: 1.05,
  hungerDamage: 9,
};

export const DAY = { length: 96, nightStart: 0.66, nightEnd: 0.9 };

export const PALETTE = {
  daySky: ['#7fc4e8', '#dff1f2'],
  nightSky: ['#141a33', '#2b2350'],
  ground: '#4a3b2a',
  grass: '#6f9c3c',
  wood: '#8a5a2b',
  stone: '#8d8d94',
  ember: '#ff8b3d',
  emberHot: '#ffd166',
  player: '#f2e3c4',
  playerDark: '#3b2b52',
  hud: '#101018',
  hudLine: '#e8ddc8',
};

export const FONT = '16px "Trebuchet MS", sans-serif';

export const LIVES = 3;

export const BEST_KEY = 'emberfall.best';

export const KIND_LOG = 0;
export const KIND_BERRY = 1;
export const KIND_STONE = 2;
export const KIND_WOOD = 3;
export const KIND_EMBER = 4;

export const ITEM = {
  log: { id: 'log', name: 'Log', color: PALETTE.wood },
  stone: { id: 'stone', name: 'Stone', color: PALETTE.stone },
  wood: { id: 'wood', name: 'Wood', color: PALETTE.wood },
  ember: { id: 'ember', name: 'Ember', color: PALETTE.ember },
  berry: { id: 'berry', name: 'Berry', color: '#c33a55' },
};

export const RECIPES = [
  { id: 'axe', name: 'Axe', cost: { log: 2, stone: 1 }, tool: true },
  { id: 'torch', name: 'Torch', cost: { wood: 1, ember: 1 }, light: true },
  { id: 'campfire', name: 'Campfire', cost: { log: 3, stone: 2 }, build: true },
  { id: 'wall', name: 'Wall', cost: { log: 4 }, build: true },
];

export const POOL_SIZE = 96;

export const BLOCK = { size: 22, fall: 148 };

export const LEVEL = { start: 1, perMinute: 1 };

export const EVENT_HIT = 1;
export const EVENT_COIN = 2;
export const EVENT_OVER = 4;
