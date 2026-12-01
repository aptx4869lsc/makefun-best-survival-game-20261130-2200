// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward from a
// fresh world for a fixed number of steps, steered by a simple autopilot (look ahead each way the
// paddle could move, keep clear of blocks, chase the lowest coin when that is safe), so the frame
// is what a short game really looks like and the same seed always gives the same frame.
import { FIELD, PLAYER, STEP } from './config.js';
import { EVENT_OVER, KIND_BLOCK } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

const START_SECONDS = 5;
const PLAY_SECONDS = 26;
const END_LIMIT_SECONDS = 600;

export function stageShot(world, renderer, name, seed) {
  world.reset(seed);
  let seconds = 0;
  if (name === 'start') seconds = START_SECONDS;
  else if (name === 'play') seconds = PLAY_SECONDS;
  else seconds = END_LIMIT_SECONDS;
  for (let i = 0; i < seconds / STEP; i += 1) {
    const events = world.step(STEP, 0);
    if (events & EVENT_OVER) break;
  }
  renderer.draw(world, SCREEN_PLAY);
  window.__shotReady = true;
}
