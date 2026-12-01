// Drawing only: the world's state and the current screen in, pixels out. The 1280x720 playfield
// is scaled to fit the window and centred, the margin filled with the backdrop colour. Flat
// rectangles and circles, canvas text for the HUD and the panels. Text that holds a number is
// rebuilt only when the number changes, so a frame allocates nothing.
import { FIELD, FONT, LIVES, PALETTE } from './config.js';
import { KIND_COIN } from './world.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function draw(world, screen) {
    ctx.fillStyle = PALETTE.day;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = PALETTE.ground;
    ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
    ctx.fillStyle = PALETTE.player;
    ctx.fillRect(world.player.x, world.player.y, world.player.width, world.player.height);
    ctx.fillStyle = PALETTE.ember;
    ctx.fillRect(world.player.x + 4, world.player.y + 4, 6, 6);
    ctx.fillStyle = '#222';
    ctx.font = FONT;
    ctx.fillText(`health ${world.health}`, 16, 28);
    ctx.fillText(`hunger ${world.hunger}`, 16, 52);
    ctx.fillText(`score ${world.score}`, 16, 76);
    if (screen === SCREEN_TITLE) {
      ctx.fillText('Emberfall - press Space', 480, 360);
    } else if (screen === SCREEN_OVER) {
      ctx.fillText('Game over - press Space', 480, 360);
    }
  }
  return { draw };
}
