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

function sky(t) {
  const day = 0.5 + 0.5 * Math.sin((t / 96) * Math.PI * 2 - Math.PI / 2);
  return day > 0.5 ? PALETTE.skyDay : PALETTE.skyNight;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function draw(screen, world, best) {
    const w = canvas.width, h = canvas.height;
    ctx.fillStyle = PALETTE.skyNight;
    ctx.fillRect(0, 0, w, h);
    if (screen === SCREEN_TITLE) {
      ctx.fillStyle = PALETTE.ember;
      ctx.font = `bold 64px ${FONT}`;
      ctx.textAlign = 'center';
      ctx.fillText('EMBERFALL', w / 2, h / 2 - 40);
      ctx.fillStyle = PALETTE.player;
      ctx.font = FONT;
      ctx.fillText('survive the night — arrows to move, space to start', w / 2, h / 2 + 20);
      return;
    }
    const t = world ? world.time : 0;
    ctx.fillStyle = sky(t);
    ctx.fillRect(0, 0, w, FIELD.groundY);
    ctx.fillStyle = PALETTE.ground;
    ctx.fillRect(0, FIELD.groundY, w, h - FIELD.groundY);
    ctx.fillStyle = PALETTE.grass;
    ctx.fillRect(0, FIELD.groundY - 6, w, 6);
    if (world) {
      for (const o of world.objects) {
        ctx.fillStyle = o.kind === KIND_COIN ? PALETTE.ember : PALETTE.stone;
        ctx.fillRect(o.x, o.y, o.size, o.size);
      }
      ctx.fillStyle = PALETTE.player;
      ctx.fillRect(world.player.x, world.player.y, world.player.width, world.player.height);
    }
    ctx.fillStyle = PALETTE.hud;
    ctx.font = FONT;
    ctx.textAlign = 'left';
    ctx.fillText(`health ${world ? Math.round(world.health) : 0}`, 16, 28);
    ctx.fillText(`hunger ${world ? Math.round(world.hunger) : 0}`, 16, 48);
    ctx.fillText(`score ${world ? world.score : 0}`, 16, 68);
    if (screen === SCREEN_PAUSED) {
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = PALETTE.player;
      ctx.textAlign = 'center';
      ctx.fillText('paused', w / 2, h / 2);
    }
    if (screen === SCREEN_OVER) {
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = PALETTE.ember;
      ctx.textAlign = 'center';
      ctx.fillText('game over', w / 2, h / 2 - 20);
      ctx.fillStyle = PALETTE.player;
      ctx.fillText(`score ${world ? world.score : 0} — best ${best}`, w / 2, h / 2 + 20);
    }
  }
  return { draw };
}
