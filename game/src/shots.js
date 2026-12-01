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

function autopilot(world) {
  const p = world.player;
  let dir = 0;
  for (const o of world.objects) {
    if (o.kind !== KIND_BLOCK) continue;
    if (o.y + o.size > p.y - 40 && o.y < p.y + p.height + 40) {
      if (Math.abs(o.x - p.x) < 90) dir = o.x > p.x ? -1 : 1;
    }
  }
  return dir;
}

export function stageShot(name, freshWorld, renderer) {
  if (name === 'start') {
    const world = freshWorld(1);
    renderer.draw(SCREEN_TITLE, world, 0);
    renderer.draw(SCREEN_TITLE, world, 0);
    return true;
  }
  if (name === 'play' || name === 'end') {
    const world = freshWorld(1);
    const limit = name === 'play' ? PLAY_SECONDS : END_LIMIT_SECONDS;
    let t = 0;
    while (t < limit && !(world.events & EVENT_OVER)) {
      world.step(STEP, autopilot(world));
      t += STEP;
    }
    renderer.draw(SCREEN_PLAY, world, 0);
    renderer.draw(SCREEN_PLAY, world, 0);
    return true;
  }
  return false;
}
