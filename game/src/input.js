// Keyboard and pointer input. Held keys give a steering direction; one-shot presses (start or
// restart, pause) are queued as bit flags and taken once by the loop, so a press between two
// frames is never lost and never counted twice.

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

const LEFT = new Set(['ArrowLeft', 'KeyA']);
const RIGHT = new Set(['ArrowRight', 'KeyD']);
const CONFIRM = new Set(['Space', 'Enter']);
const PAUSE = new Set(['KeyP', 'Escape']);

const held = new Set();
const queue = [];

function onKeyDown(event) {
  if (LEFT.has(event.code) || RIGHT.has(event.code)) held.add(event.code);
  if (CONFIRM.has(event.code)) queue.push(ACTION_CONFIRM);
  if (PAUSE.has(event.code)) queue.push(ACTION_PAUSE);
  if (event.code === 'Space' || event.code.startsWith('Arrow')) event.preventDefault();
}

function onKeyUp(event) {
  held.delete(event.code);
}

function clear() {
  held.clear();
  queue.length = 0;
}

export function createInput(target) {
  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  return {
    direction() {
      if (held.has('ArrowLeft') || held.has('KeyA')) return -1;
      if (held.has('ArrowRight') || held.has('KeyD')) return 1;
      return 0;
    },
    takeAction() {
      return queue.shift() || 0;
    },
    dispose() {
      target.removeEventListener('keydown', onKeyDown);
      target.removeEventListener('keyup', onKeyUp);
      clear();
    },
  };
}
