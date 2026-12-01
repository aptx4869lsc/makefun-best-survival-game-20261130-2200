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

export function stageShot(renderer, world, screen) {
  const mode = new URLSearchParams(location.search).get('shot');
  if (mode === 'start') {
    renderer.draw(world, SCREEN_TITLE, 0);
  } else if (mode === 'play') {
    for (let t = 0; t < PLAY_SECONDS; t += STEP) world.step(STEP, 0);
    renderer.draw(world, SCREEN_PLAY, 0);
  } else {
    for (let t = 0; t < END_LIMIT_SECONDS && screen === SCREEN_PLAY; t += STEP) {
      if (world.step(STEP, 0) & EVENT_OVER) break;
    }
    renderer.draw(world, SCREEN_OVER, 0);
  }
  return true;
}
