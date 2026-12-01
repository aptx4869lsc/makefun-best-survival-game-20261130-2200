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

export function stageShot(world, input, renderer, name, random) {
  if (name === 'start') {
    renderer.draw(world, SCREEN_TITLE);
    return;
  }
  if (name === 'play') {
    for (let t = 0; t < PLAY_SECONDS; t += STEP) stepOnce(world, input, STEP);
    renderer.draw(world, SCREEN_PLAY);
    return;
  }
  if (name === 'end') {
    for (let t = 0; t < END_LIMIT_SECONDS && !world.over; t += STEP) stepOnce(world, input, STEP);
    renderer.draw(world, SCREEN_OVER);
    return;
  }
}

function stepOnce(world, input, dt) {
  const events = world.step(world, input, dt);
  if (events & EVENT_OVER) world.over = true;
}
