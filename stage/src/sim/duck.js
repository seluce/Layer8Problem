import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { DAY } from '../week/calendar.js';
import { GALA } from './gala.js';
import { WEATHER, weatherHash } from './weather.js';

// A rubber duck, every programmer's patient listener, sits somewhere else in
// the house every day, and squeaks when she is clicked. Whoever finds her on
// five days has three ducklings on the sill behind Müller's desk from the
// morning after. Nobody says so anywhere.
//
// In the game only (src/embed.js). The days she was found on are the career's
// (hooks.kept, src/engine/engine_stage.js). She draws no die: the place comes
// out of the week and the day.

/** Where she can sit: her feet on something's top edge, `depth` as the thing
 *  has it (render/house.js), none for what stands against the wall. `gives`
 *  names the things of a decision (art/things.js) that need the room: then she
 *  is at the next place (tools/bench/finds.test.mjs). None higher than the
 *  racks: on the accounts' shelf she sat behind the bars at the top of the
 *  screen. An odd number, or the hash would leave some out. */
export const DUCK_PLACES = [
  { id: 'microwave', floor: 'og2', x: 178, y: 94, gives: ['chocolate', 'chocShared', 'serviceSign'] },
  { id: 'cupboard', floor: 'og1', x: 873, y: 92 },
  { id: 'reception', floor: 'eg', x: 406, y: 120, depth: 142.2, gives: ['pastramiBag'] },
  { id: 'cabinet', floor: 'og3', x: 675, y: 92, gives: ['riserCeiling'] },
  { id: 'rack', floor: 'ug', x: 579, y: 66, gives: ['racksSeized', 'powder', 'lasso', 'gasSign'] },
  { id: 'aircon', floor: 'roof', x: 120, y: 84 },
  { id: 'counter', floor: 'eg', x: 60, y: 114, depth: 134.2, gives: ['pinkGlass'] },
  { id: 'desk', floor: 'og5', x: 771, y: 121, depth: 138.2 },
  { id: 'personnel', floor: 'og4', x: 25, y: 92 },
  { id: 'workbench', floor: 'ug', x: 60, y: 96 },
  { id: 'aquarium', floor: 'og5', x: 690, y: 82 }
];
/** On the evening of the gala: in the bowl that is only for management. */
export const DUCK_AT_GALA = { id: 'bowl', floor: 'eg', x: 290, y: 115, depth: 132.6, afloat: true };
/** From one day of a week to the next: no place twice in five days. */
const STEP = 4;
export const DUCKLINGS = { days: 5, floor: 'og2', y: 90, x: [778, 785, 792] };

/** `before` on how many earlier days she was found, `found` whether today. */
export const DUCK = {};
export function resetDuck() { Object.assign(DUCK, { before: 0, found: false }); }
resetDuck(); onFresh(resetDuck);
export function beginDuck(career) {
  const day = career?.day ?? null, days = career?.ducks ?? [];
  Object.assign(DUCK, { before: new Set(days.filter(d => d < day)).size, found: days.includes(day) });
}
export function duckToday() {
  if (GALA.on) return DUCK_AT_GALA;
  const n = DUCK_PLACES.length, from = weatherHash(`duck:${WEATHER.run}`) + DAY * STEP;
  for (let i = 0; i < n; i++) { const q = DUCK_PLACES[(from + i) % n]; if (!q.gives?.some(k => hooks.thingShown?.(k))) return q; }
  return DUCK_PLACES[from % n];
}
/** Where she is to be seen now, or null: a scene that has something of its own
 *  there has the room. */
export function duckNow() {
  const q = duckToday();
  return (hooks.actThings?.(q.floor) ?? []).some(th => Math.abs(th.x - q.x) < 14 && Math.abs(th.y - q.y) < 30) ? null : q;
}
/** The player has clicked her: whether that is today's find. */
export function findDuck(keep) {
  if (DUCK.found) return false;
  DUCK.found = true; keep?.();
  return true;
}
export const haveDucklings = () => DUCK.before >= DUCKLINGS.days;
