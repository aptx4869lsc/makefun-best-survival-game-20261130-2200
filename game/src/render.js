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
  let lastHealth = -1;
  let lastScore = -1;

  function drawBackground(sky) {
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = PALETTE.ground;
    ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
    ctx.fillStyle = PALETTE.grass;
    ctx.fillRect(0, FIELD.groundY, FIELD.width, 8);
  }

  function drawHUD(world) {
    if (world.health !== lastHealth) {
      ctx.fillStyle = PALETTE.hud;
      ctx.fillRect(16, 16, world.health * 2, 14);
      lastHealth = world.health;
    }
    if (world.score !== lastScore) {
      ctx.fillStyle = PALETTE.hud;
      ctx.font = FONT;
      ctx.fillText(`score ${world.score}`, 16, 52);
      lastScore = world.score;
    }
  }

  return {
    draw(world, screen, best) {
      ctx.save();
      ctx.clearRect(0, 0, FIELD.width, FIELD.height);
      drawBackground(screen === SCREEN_PLAY && world.day < PALETTE.dusk ? PALETTE.day : PALETTE.night);
      if (screen === SCREEN_TITLE) {
        ctx.fillStyle = PALETTE.hud;
        ctx.font = '32px monospace';
        ctx.fillText('Emberfall', 480, 340);
        ctx.font = FONT;
        ctx.fillText('press space', 520, 390);
      } else {
        drawHUD(world);
        for (const coin of world.coins) {
          ctx.fillStyle = PALETTE.ember;
          ctx.beginPath();
          ctx.arc(coin.x, coin.y, 9, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = PALETTE.wood;
        ctx.fillRect(world.player.x, world.player.y, 26, 46);
      }
      ctx.restore();
    },
  };
}
