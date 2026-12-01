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
const queued = { confirm: false, pause: false };

function onKeyDown(event) {
  if (event.repeat) return;
  if (CONFIRM.has(event.code)) queued.confirm = true;
  if (PAUSE.has(event.code)) queued.pause = true;
  held.add(event.code);
}

function onKeyUp(event) {
  held.delete(event.code);
}

function clear() {
  held.clear();
  queued.confirm = false;
  queued.pause = false;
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
    take(action) {
      if (action === ACTION_CONFIRM) {
        const value = queued.confirm;
        queued.confirm = false;
        return value;
      }
      if (action === ACTION_PAUSE) {
        const value = queued.pause;
        queued.pause = false;
        return value;
      }
      return false;
    },
    dispose() {
      target.removeEventListener('keydown', onKeyDown);
      target.removeEventListener('keyup', onKeyUp);
      clear();
    },
  };
}
