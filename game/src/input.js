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
const queued = 0;

function onKeyDown(event) {
  if (LEFT.has(event.code) || RIGHT.has(event.code)) held.add(event.code);
  if (CONFIRM.has(event.code)) queue |= ACTION_CONFIRM;
  if (PAUSE.has(event.code)) queue |= ACTION_PAUSE;
}

function onKeyUp(event) {
  held.delete(event.code);
}

export function createInput(target) {
  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  return {
    direction() {
      let dir = 0;
      if (held.has('ArrowLeft') || held.has('KeyA')) dir -= 1;
      if (held.has('ArrowRight') || held.has('KeyD')) dir += 1;
      return dir;
    },
    takeAction() {
      const value = queue;
      queue = 0;
      return value;
    },
    dispose() {
      target.removeEventListener('keydown', onKeyDown);
      target.removeEventListener('keyup', onKeyUp);
    },
  };
}
