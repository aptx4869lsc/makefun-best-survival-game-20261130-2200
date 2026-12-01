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
const world = createWorld(1);
let screen = SCREEN_TITLE;
let best = Number(localStorage.getItem(BEST_KEY) || 0);

function frame(now) {
  const action = input.take();
  if (action & ACTION_PAUSE && screen === SCREEN_PLAY) screen = SCREEN_PAUSED;
  else if (action & ACTION_PAUSE && screen === SCREEN_PAUSED) screen = SCREEN_PLAY;
  if (action & ACTION_CONFIRM) {
    if (screen === SCREEN_TITLE || screen === SCREEN_OVER) {
      world.reset(1);
      screen = SCREEN_PLAY;
    }
  }
  if (screen === SCREEN_PLAY) {
    const events = world.step(STEP, input.direction());
    if (events & EVENT_OVER) {
      best = Math.max(best, world.score);
      localStorage.setItem(BEST_KEY, String(best));
      screen = SCREEN_OVER;
    }
  }
  renderer.draw(world, screen);
  requestAnimationFrame(frame);
}

const params = new URLSearchParams(location.search);
if (params.get('shot')) {
  stageShot(world, renderer, params.get('shot'), Number(params.get('seed') || 1));
} else {
  requestAnimationFrame(frame);
}
