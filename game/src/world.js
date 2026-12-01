// The game's rules and state, with no drawing and no browser in it: the player, the world's
// resources, the creatures, the day-night clock and the inventory. step() advances one fixed
// step and returns what happened as bit flags, so the caller can react without the world
// knowing about screens or sound.
import { CRAFT, FIELD, PLAYER, RESOURCE, STEP, WORLD } from './config.js';

export const KIND_TREE = 0;
export const KIND_BUSH = 1;
export const KIND_ROCK = 2;
export const KIND_CAMPFIRE = 3;
export const KIND_SHELTER = 4;
export const KIND_SPEAR = 5;

export const EVENT_HIT = 1;
export const EVENT_COIN = 2;
export const EVENT_OVER = 4;
export const EVENT_GATHER = 8;
export const EVENT_CRAFT = 16;

export function createWorld(random, seed) {
  const resources = [];
  for (let i = 0; i < 26; i++) {
    const kind = i % 3;
    resources.push({
      kind,
      x: 120 + random() * (WORLD.width - 240),
      y: FIELD.groundY - (kind === KIND_TREE ? 96 : kind === KIND_ROCK ? 28 : 18),
      amount: kind === KIND_TREE ? 4 : kind === KIND_ROCK ? 3 : 2,
      alive: true,
    });
  }
  return {
    random,
    seed,
    player: { x: 200, y: FIELD.groundY - PLAYER.height, vx: 0, vy: 0, onGround: true, health: PLAYER.maxHealth, hunger: PLAYER.maxHunger, facing: 1 },
    resources,
    builds: [],
    creatures: [],
    inventory: { wood: 0, stone: 0, fiber: 0, ember: 0 },
    clock: 0,
    night: 0,
    best: 0,
    over: false,
    hitCooldown: 0,
  };
}

export function step(world, input, dt) {
  if (world.over) return 0;
  const events = 0;
  world.clock += dt;
  const phase = (world.clock % WORLD.dayLength) / WORLD.dayLength;
  world.night = phase < WORLD.nightStart ? 0 : phase > WORLD.dayStart + 0.2 ? 1 : (phase - WORLD.nightStart) / 0.2;
  const p = world.player;
  p.hunger = Math.max(0, p.hunger - PLAYER.hungerRate * dt);
  if (p.hunger <= 0) p.health = Math.max(0, p.health - PLAYER.starveRate * dt);
  if (p.health <= 0) { world.over = true; return events | EVENT_OVER; }
  if (world.hitCooldown > 0) world.hitCooldown -= dt;
  return events;
}
