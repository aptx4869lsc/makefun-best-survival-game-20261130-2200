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
  const player = { x: FIELD.width / 2, y: FIELD.groundY - PLAYER.height, width: PLAYER.width, height: PLAYER.height };
  return {
    player,
    health: PLAYER.maxHealth,
    hunger: PLAYER.maxHunger,
    score: 0,
    day: 1,
    reset(seed) {
      this.player.x = FIELD.width / 2;
      this.health = PLAYER.maxHealth;
      this.hunger = PLAYER.maxHunger;
      this.score = 0;
      this.day = 1;
    },
    step(dt, dir) {
      this.player.x += dir * PLAYER.speed * dt;
      this.hunger -= PLAYER.hungerRate * dt;
      if (this.hunger <= 0) this.health -= PLAYER.starveDamage * dt;
      if (this.health <= 0) return EVENT_OVER;
      return 0;
    },
  };
}
