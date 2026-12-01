// Keyboard and pointer input. Held keys give a steering direction; one-shot presses (start or
// restart, pause) are queued as bit flags and taken once by the loop, so a press between two
// frames is never lost and never counted twice.

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

export const LEFT = new Set(['ArrowLeft', 'KeyA']);
export const RIGHT = new Set(['ArrowRight', 'KeyD']);
export const JUMP = new Set(['ArrowUp', 'KeyW', 'Space']);
export const CONFIRM = new Set(['Space', 'Enter']);
export const PAUSE = new Set(['KeyP', 'Escape']);
export const GATHER = new Set(['KeyE']);
export const CRAFT = new Set(['KeyC']);

const held = new Set();
const queued = 0;
let confirm = 0;
let pause = 0;
let gather = 0;
let craft = 0;

export function createInput(target) {
  const onKeyDown = (event) => {
    if (event.repeat) return;
    held.add(event.code);
    if (CONFIRM.has(event.code)) confirm |= ACTION_CONFIRM;
    if (PAUSE.has(event.code)) pause |= ACTION_PAUSE;
    if (GATHER.has(event.code)) gather |= 1;
    if (CRAFT.has(event.code)) craft |= 1;
    if (LEFT.has(event.code) || RIGHT.has(event.code) || JUMP.has(event.code)) event.preventDefault();
  };
  const onKeyUp = (event) => { held.delete(event.code); };
  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  return {
    heldLeft() { return held.has('ArrowLeft') || held.has('KeyA'); },
    heldRight() { return held.has('ArrowRight') || held.has('KeyD'); },
    heldJump() { return held.has('ArrowUp') || held.has('KeyW') || held.has('Space'); },
    takeConfirm() { const v = confirm; confirm = 0; return v; },
    takePause() { const v = pause; pause = 0; return v; },
    takeGather() { const v = gather; gather = 0; return v; },
    takeCraft() { const v = craft; craft = 0; return v; },
    end() { target.removeEventListener('keydown', onKeyDown); target.removeEventListener('keyup', onKeyUp); },
  };
}
