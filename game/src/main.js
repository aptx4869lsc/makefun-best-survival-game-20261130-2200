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

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const renderer = createRenderer(canvas);
const input = createInput(window);

let world = null;
let screen = SCREEN_TITLE;
let best = Number(localStorage.getItem(BEST_KEY) || 0);
let acc = 0;
let last = performance.now();

function freshWorld(seed) {
  return createWorld(createRandom(seed >>> 0));
}

function start() {
  const seed = Number(new URLSearchParams(location.search).get('seed') || 1);
  world = freshWorld(seed);
  screen = SCREEN_PLAY;
  acc = 0;
}

function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const action = input.takeAction();
  if (screen === SCREEN_TITLE && action & ACTION_CONFIRM) start();
  if (screen === SCREEN_OVER && action & ACTION_CONFIRM) { screen = SCREEN_TITLE; best = Math.max(best, world.score); }
  if (screen === SCREEN_PLAY && action & ACTION_PAUSE) screen = SCREEN_PAUSED;
  else if (screen === SCREEN_PAUSED && action & ACTION_PAUSE) screen = SCREEN_PLAY;

  if (screen === SCREEN_PLAY) {
    acc += dt;
    while (acc >= STEP) {
      const dir = input.direction();
      const events = world.step(STEP, dir);
      if (events & EVENT_HIT) { /* a hit landed: the renderer flashes the player */ }
      if (events & EVENT_OVER) { screen = SCREEN_OVER; best = Math.max(best, world.score); }
      acc -= STEP;
    }
  }

  renderer.draw(screen, world, best);
  status.textContent = screen === SCREEN_PLAY ? `Emberfall — day ${world.day}, score ${world.score}` : 'Emberfall';
  requestAnimationFrame(frame);
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot && stageShot(shot, freshWorld, renderer)) {
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
