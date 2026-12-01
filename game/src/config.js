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
  gravity: 1500,
  maxHealth: 100,
  maxHunger: 100,
  hungerRate: 0.55,
  regen: 1.6,
};

export const DAY_LENGTH = 96;

export const PALETTE = {
  skyDay: '#8fd3e8',
  skyDusk: '#e8a25f',
  skyNight: '#1c2340',
  ground: '#4a3526',
  grass: '#5d8f3c',
  wood: '#7a5230',
  stone: '#8b8f96',
  ember: '#ff8c3b',
  player: '#f2e8d5',
  hud: '#101820',
};

export const FONT = '16px monospace';

export const LIVES = 3;

export const BEST_KEY = 'emberfall.best';
