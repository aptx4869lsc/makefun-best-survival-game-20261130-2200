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
    random,
    time: 0,
    day: 1,
    score: 0,
    health: PLAYER.maxHealth,
    hunger: PLAYER.maxHunger,
    player: { x: FIELD.width / 2 - PLAYER.width / 2, y: FIELD.groundY - PLAYER.height, width: PLAYER.width, height: PLAYER.height, vy: 0 },
    objects: [],
    events: 0,
    step(dt, dir) {
      const p = this.player;
      p.x += dir * PLAYER.speed * dt;
      p.x = Math.max(0, Math.min(FIELD.width - p.width, p.x));
      this.time += dt;
      this.day = 1 + Math.floor(this.time / 96);
      this.hunger = Math.max(0, this.hunger - PLAYER.hungerRate * dt);
      if (this.hunger <= 0) this.health = Math.max(0, this.health - 2 * dt);
      else if (this.health < PLAYER.maxHealth) this.health = Math.min(PLAYER.maxHealth, this.health + PLAYER.regen * dt);
      while (this.objects.length < POOL_SIZE && Math.random() < 0.06) {
        this.objects.push({ kind: Math.random() < 0.3 ? KIND_COIN : KIND_BLOCK, x: Math.random() * FIELD.width, y: -20, size: 18, vy: 60 + Math.random() * 80 });
      }
      for (const o of this.objects) {
        o.y += o.vy * dt;
        if (o.y > FIELD.groundY) o.y = -20, o.x = Math.random() * FIELD.width;
        if (o.kind === KIND_COIN && o.y + o.size > p.y && o.y < p.y + p.height && o.x + o.size > p.x && o.x < p.x + p.width) {
          this.score += 1; this.hunger = Math.min(PLAYER.maxHunger, this.hunger + 8); this.events |= EVENT_COIN;
        }
        if (o.kind === KIND_BLOCK && o.y + o.size > p.y && o.y < p.y + p.height && o.x + o.size > p.x && o.x < p.x + p.width) {
          this.health -= 12; this.events |= EVENT_HIT;
        }
      }
      if (this.health <= 0) this.events |= EVENT_OVER;
      return this.events;
    },
  };
}
