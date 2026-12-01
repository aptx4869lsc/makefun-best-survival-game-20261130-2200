// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, groundY: 664 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const PLAYER = {
  width: 26,
  height: 46,
  speed: 268,
  jumpSpeed: 402,
  gravity: 1150,
  maxHealth: 100,
  maxHunger: 100,
  hungerRate: 0.55,
  starveRate: 3.2,
};

export const DAY = { length: 96, duskAt: 0.72 };

export const PALETTE = {
  day: '#79b7e8',
  dusk: '#e08a4b',
  night: '#141a33',
  ground: '#4a3320',
  grass: '#5d8a3c',
  wood: '#8a5a2b',
  stone: '#8d8d94',
  ember: '#ff7a2f',
  hud: '#f4ead8',
};

export const FONT = '16px monospace';

export const LIVES = 3;
export const BEST_KEY = 'emberfall.best';
export const POOL_SIZE = 96;

export const BLOCK = { size: 22, fallSpeed: 150 };
export const COIN = { radius: 9, value: 10 };
export const LEVEL = { start: 1, max: 12 };
