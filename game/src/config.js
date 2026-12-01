// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical area;
// the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720, groundY: 664 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

export const PLAYER = {
  width: 26,
  height: 46,
  speed: 268,
  jumpSpeed: 620,
  gravity: 1900,
  maxHealth: 100,
  maxHunger: 100,
  hungerRate: 0.55,
  starveRate: 4,
};

export const WORLD = {
  width: 2400,
  dayLength: 96,
  nightStart: 0.62,
  dayStart: 0.12,
};

export const RESOURCE = {
  wood: { stack: 12 },
  stone: { stack: 12 },
  fiber: { stack: 12 },
  ember: { stack: 6 },
};

export const CRAFT = {
  campfire: { wood: 3, stone: 2, fiber: 1 },
  torch: { wood: 1, fiber: 2 },
  shelter: { wood: 6, stone: 4, fiber: 2 },
  spear: { wood: 2, stone: 3, fiber: 1 },
};

export const LIVES = 3;
export const BEST_KEY = 'emberfall.best';

export const PALETTE = {
  day: '#8fc4e8',
  dusk: '#e8a25c',
  night: '#141a33',
  ground: '#3f5a3a',
  groundDark: '#2c4229',
  wood: '#7a5230',
  stone: '#8d8d94',
  fiber: '#b9c26b',
  ember: '#ff8c3b',
  player: '#f2e6d8',
  playerDark: '#5b4632',
  hud: '#101418',
  hudText: '#f4efe6',
  danger: '#d94f4f',
};

export const FONT = '16px "Segoe UI", system-ui, sans-serif';
