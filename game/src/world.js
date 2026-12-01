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

export function createWorld(random) {
  return {
    player: { x: FIELD.width / 2, y: FIELD.groundY, vy: 0, onGround: true, health: PLAYER.maxHealth, hunger: PLAYER.maxHunger, facing: 1 },
    blocks: [],
    coins: [],
    inventory: { log: 0, stone: 0, wood: 0, ember: 0, berry: 0 },
    score: 0,
    lives: LIVES,
    level: LEVEL.start,
    time: 0,
    day: 0,
    over: false,
  };
}

export function step(world, input, dt) {
  if (world.over) return 0;
  let events = 0;
  const player = world.player;
  player.x += input.direction() * PLAYER.speed * dt;
  player.x = Math.max(PLAYER.width / 2, Math.min(FIELD.width - PLAYER.width / 2, player.x));
  player.vy += PLAYER.gravity * dt;
  player.y += player.vy * dt;
  if (player.y >= FIELD.groundY) {
    player.y = FIELD.groundY;
    player.vy = 0;
    player.onGround = true;
  } else {
    player.onGround = false;
  }
  world.time += dt;
  world.day = Math.floor(world.time / 96);
  for (let i = 0; i < world.blocks.length; i++) {
    const block = world.blocks[i];
    block.y += BLOCK.fall * dt;
    if (block.y > FIELD.height + 40) world.blocks.splice(i--, 1);
  }
  for (let i = 0; i < world.coins.length; i++) {
    const coin = world.coins[i];
    coin.y += BLOCK.fall * 0.8 * dt;
    if (coin.y > FIELD.height + 40) world.coins.splice(i--, 1);
  }
  if (world.time > 0 && Math.random() < 0.02) spawn(world);
  if (player.y + PLAYER.height / 2 > FIELD.groundY - 4 && player.onGround) {
    for (let i = 0; i < world.blocks.length; i++) {
      const block = world.blocks[i];
      if (Math.abs(block.x - player.x) < PLAYER.width / 2 + BLOCK.size / 2 && Math.abs(block.y - player.y) < PLAYER.height / 2 + BLOCK.size / 2) {
        world.lives -= 1;
        events |= EVENT_HIT;
        world.blocks.splice(i, 1);
        if (world.lives <= 0) world.over = true;
        break;
      }
    }
  }
  for (let i = 0; i < world.coins.length; i++) {
    const coin = world.coins[i];
    if (Math.abs(coin.x - player.x) < PLAYER.width / 2 + 12 && Math.abs(coin.y - player.y) < PLAYER.height / 2 + 12) {
      world.score += 10;
      events |= EVENT_COIN;
      world.coins.splice(i--, 1);
    }
  }
  return events;
}

function spawn(world) {
  if (world.blocks.length < POOL_SIZE) {
    world.blocks.push({ x: Math.random() * FIELD.width, y: -30, kind: KIND_BLOCK });
  }
  if (world.coins.length < POOL_SIZE / 3) {
    world.coins.push({ x: Math.random() * FIELD.width, y: -30, kind: KIND_COIN });
  }
}
