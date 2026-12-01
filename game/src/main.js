// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s steps
// (several in a slow frame, none in a fast one), and the renderer paints what is there. The game
// moves between four screens: title, play, paused and game over.
//
// ?seed=N fixes the falling pattern. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the loop, paints it twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, LIVES, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_HIT, EVENT_OVER } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const canvas = document.querySelector('#game');
const renderer = createRenderer(canvas);
const input = createInput(window);

let world = null;
let screen = SCREEN_TITLE;
let best = Number(localStorage.getItem(BEST_KEY) || 0);
let acc = 0;
let last = performance.now();

function reset() {
  const seed = Number(new URLSearchParams(location.search).get('seed') || 1) | 0;
  world = createWorld(seed);
  screen = SCREEN_PLAY;
  acc = 0;
}

function frame(now) {
  const dt = Math.min(0.25, (now - last) / 1000);
  last = now;
  const action = input.takeAction();
  if (screen === SCREEN_TITLE && action & ACTION_CONFIRM) reset();
  if (screen === SCREEN_OVER && action & ACTION_CONFIRM) screen = SCREEN_TITLE;
  if (screen === SCREEN_PLAY && action & ACTION_PAUSE) screen = SCREEN_PAUSED;
  else if (screen === SCREEN_PAUSED && action & ACTION_PAUSE) screen = SCREEN_PLAY;

  if (screen === SCREEN_PLAY) {
    acc += dt;
    let events = 0;
    while (acc >= STEP) {
      events |= world.step(STEP, input.direction());
      acc -= STEP;
    }
    if (events & EVENT_OVER) {
      screen = SCREEN_OVER;
      best = Math.max(best, world.score);
      localStorage.setItem(BEST_KEY, String(best));
    }
  }
  renderer.draw(world, screen, best);
  requestAnimationFrame(frame);
}

if (new URLSearchParams(location.search).has('shot')) {
  window.__shotReady = stageShot(renderer, world, screen);
} else {
  reset();
  requestAnimationFrame(frame);
}
