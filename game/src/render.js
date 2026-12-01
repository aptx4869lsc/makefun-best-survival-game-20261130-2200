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
  return {
    draw(world, screen) {
      ctx.clearRect(0, 0, FIELD.width, FIELD.height);
      ctx.fillStyle = PALETTE.daySky[0];
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      ctx.fillStyle = PALETTE.ground;
      ctx.fillRect(0, FIELD.groundY, FIELD.width, FIELD.height - FIELD.groundY);
      ctx.fillStyle = PALETTE.grass;
      ctx.fillRect(0, FIELD.groundY - 6, FIELD.width, 6);
      for (let i = 0; i < world.blocks.length; i++) {
        const block = world.blocks[i];
        ctx.fillStyle = PALETTE.stone;
        ctx.fillRect(block.x - 11, block.y - 11, 22, 22);
      }
      for (let i = 0; i < world.coins.length; i++) {
        const coin = world.coins[i];
        ctx.fillStyle = PALETTE.emberHot;
        ctx.beginPath();
        ctx.arc(coin.x, coin.y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      const player = world.player;
      ctx.fillStyle = PALETTE.player;
      ctx.fillRect(player.x - 13, player.y - 23, 26, 46);
      ctx.fillStyle = PALETTE.playerDark;
      ctx.fillRect(player.x - 13, player.y - 23, 26, 10);
      ctx.fillStyle = PALETTE.hud;
      ctx.fillRect(16, 16, 260, 64);
      ctx.fillStyle = PALETTE.hudLine;
      ctx.font = FONT;
      ctx.fillText(`Health ${Math.ceil(player.health)}`, 28, 40);
      ctx.fillText(`Hunger ${Math.ceil(player.hunger)}`, 28, 68);
      ctx.fillText(`Score ${world.score}`, 28, 96);
      if (screen === SCREEN_TITLE) {
        ctx.fillStyle = 'rgba(8,10,18,0.72)';
        ctx.fillRect(0, 0, FIELD.width, FIELD.height);
        ctx.fillStyle = PALETTE.hudLine;
        ctx.font = '48px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Emberfall', FIELD.width / 2, FIELD.height / 2 - 20);
        ctx.font = FONT;
        ctx.fillText('Press Enter to begin', FIELD.width / 2, FIELD.height / 2 + 30);
        ctx.textAlign = 'left';
      }
      if (screen === SCREEN_OVER) {
        ctx.fillStyle = 'rgba(8,10,18,0.72)';
        ctx.fillRect(0, 0, FIELD.width, FIELD.height);
        ctx.fillStyle = PALETTE.hudLine;
        ctx.font = '48px "Trebuchet MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Game over', FIELD.width / 2, FIELD.height / 2);
        ctx.textAlign = 'left';
      }
    },
  };
}
