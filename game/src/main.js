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
const status = document.querySelector('#status');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 1);
const shot = params.get('shot') || '';
const random = createRandom(seed);
const world = createWorld(random);
const input = createInput(window);
const renderer = createRenderer(canvas);

let screen = SCREEN_TITLE;
let last = performance.now();
let accumulator = 0;

function announce(text) {
  if (status) status.textContent = text;
}

function frame(now) {
  const elapsed = Math.min(0.25, (now - last) / 1000);
  last = now;
  if (screen === SCREEN_PLAY) {
    accumulator += elapsed;
    while (accumulator >= STEP) {
      const events = world.step(world, input, STEP);
      accumulator -= STEP;
      if (events & EVENT_HIT) announce('Emberfall: hit!');
      if (events & EVENT_OVER) {
        screen = SCREEN_OVER;
        announce('Emberfall: game over');
        break;
      }
    }
  }
  if (input.take(ACTION_CONFIRM)) {
    if (screen === SCREEN_TITLE) {
      screen = SCREEN_PLAY;
      announce('Emberfall: survive the falling blocks');
    } else if (screen === SCREEN_OVER) {
      reset();
    }
  }
  if (input.take(ACTION_PAUSE) && screen === SCREEN_PLAY) {
    screen = SCREEN_PAUSED;
    announce('Emberfall: paused');
  } else if (input.take(ACTION_PAUSE) && screen === SCREEN_PAUSED) {
    screen = SCREEN_PLAY;
    announce('Emberfall: resumed');
  }
  renderer.draw(world, screen);
  requestAnimationFrame(frame);
}

function reset() {
  world.player.health = 100;
  world.player.hunger = 100;
  world.lives = LIVES;
  world.score = 0;
  world.blocks.length = 0;
  world.coins.length = 0;
  world.over = false;
  screen = SCREEN_PLAY;
  announce('Emberfall: a new run');
}

if (shot) {
  stageShot(world, input, renderer, shot, random);
  window.__shotReady = true;
} else {
  requestAnimationFrame(frame);
}
