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

export function createInput(target) {
  function onKeyDown(event) {
    if (event.repeat) return;
    if (CONFIRM.has(event.code)) queued |= ACTION_CONFIRM;
    if (PAUSE.has(event.code)) queued |= ACTION_PAUSE;
    if (LEFT.has(event.code) || RIGHT.has(event.code)) held.add(event.code);
  }
  function onKeyUp(event) {
    held.delete(event.code);
  }
  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  return {
    direction() {
      let dir = 0;
      if (held.has('ArrowLeft') || held.has('KeyA')) dir -= 1;
      if (held.has('ArrowRight') || held.has('KeyD')) dir += 1;
      return dir;
    },
    take() {
      const value = queued;
      queued = 0;
      return value;
    },
  };
}
