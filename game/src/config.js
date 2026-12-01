// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, groundY: 664 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const PLAYER = {
  width: 26,
  height: 46,
  speed: 268,
  jump: 620,
  gravity: 1900,
  maxHealth: 100,
  maxHunger: 100,
  hungerRate: 0.55,
  starveDamage: 3.2,
};

export const DAY_LENGTH = 96;

export const PALETTE = {
  day: '#8fd3e8',
  dusk: '#e8a15c',
  night: '#1a1f3a',
  ground: '#4a3b2a',
  grass: '#5d7a34',
  player: '#f2e2c4',
  ember: '#ff7a3c',
};

export const FONT = '16px monospace';

export const LIVES = 3;

export const BEST_KEY = 'emberfall-best';
