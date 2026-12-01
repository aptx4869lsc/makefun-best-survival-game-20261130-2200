// The game's rules and state, with no drawing and no browser in it: the player, the world's
// resources, the creatures, the day-night clock and the inventory. step() advances one fixed
// step and returns what happened as bit flags, so the caller can react without the world
// knowing about screens or sound.
import { BLOCK, COIN, FIELD, LEVEL, LIVES, PLAYER, POOL_SIZE } from './config.js';

export const KIND_BLOCK = 0;
export const KIND_COIN = 1;

export const EVENT_HIT = 1;
export const EVENT_COIN = 2;
export const EVENT_OVER = 4;

export function createWorld(seed) {
  const random = createRandom(seed);
  const player = { x: FIELD.width / 2, y: FIELD.groundY - PLAYER.height, vy: 0, health: PLAYER.maxHealth, hunger: PLAYER.maxHunger };
  const blocks = [];
  const coins = [];
  let score = 0;
  let day = 0;
  let over = false;

  function spawn() {
    if (blocks.length < 12) blocks.push({ x: random() * FIELD.width, y: -20, kind: KIND_BLOCK });
    if (coins.length < 6) coins.push({ x: random() * FIELD.width, y: -20, kind: KIND_COIN });
  }

  return {
    player, blocks, coins, get score() { return score; }, get day() { return day; },
    step(dt, dir) {
      let events = 0;
      if (!over) {
        player.x = Math.max(0, Math.min(FIELD.width - PLAYER.width, player.x + dir * PLAYER.speed * dt));
        player.vy += PLAYER.gravity * dt;
        player.y += player.vy * dt;
        if (player.y > FIELD.groundY - PLAYER.height) { player.y = FIELD.groundY - PLAYER.height; player.vy = 0; }
        player.hunger = Math.max(0, player.hunger - PLAYER.hungerRate * dt);
        if (player.hunger <= 0) player.health = Math.max(0, player.health - PLAYER.starveRate * dt);
        day += dt / 96;
        spawn();
        for (const block of blocks) {
          block.y += BLOCK.fallSpeed * dt;
          if (block.y > FIELD.height) block.y = -20;
        }
        for (const coin of coins) {
          coin.y += BLOCK.fallSpeed * dt;
          if (coin.y > FIELD.height) coin.y = -20;
        }
        for (const block of blocks) {
          if (block.y + BLOCK.size > player.y && block.y < player.y + PLAYER.height &&
              block.x + BLOCK.size > player.x && block.x < player.x + PLAYER.width) {
            player.health -= 12;
            events |= EVENT_HIT;
            block.y = -20;
          }
        }
        score += dt * 10 | 0;
        if (player.health <= 0) over = true;
        if (over) events |= EVENT_OVER;
      }
      return events;
    },
  };
}
