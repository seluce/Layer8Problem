import { hooks } from '../core/hooks.js';
import { onFresh } from '../core/fresh.js';
import { phase } from './world.js';
import { slotOf } from './places.js';
import { env } from './state.js';
import { DAY } from '../week/calendar.js';
import { HOUSE } from './offstage.js';
import { GALA } from './gala.js';
import { WEATHER } from './weather.js';
import { stormOn } from './storm.js';

// Rare moments on the floors that are not the IT floor's. The IT floor's
// eight (GAGS in sim/life.js) belong to the simulation: they roll its dice
// and write its log, and a new one there would change every recorded day.
// These are only drawn (render/moments.js), like the marten between the
// racks: which one comes is read off a clock of real seconds, never rolled,
// and nothing of it is kept beyond the one that plays. Each one ends by
// itself (the cat walks off, the ball drops, the sign comes back on): a
// picture never has to take back what it showed.
//
// The clock runs only where the page or the game wires it (hooks.moments);
// the seeded pages of the identity check leave it standing, as they leave
// the walk-ons outside.

/** One window of so many seconds holds a moment or none, one in so many
 *  holding one. A day of the game runs twenty minutes and more of real time,
 *  so that is a moment every two minutes or so, and each comes once a day at
 *  most: a window takes one of those still to come. */
export const MOMENT_SLOT = 18, MOMENT_ODDS = 6;
/** How far into a moment the camera may still be asked to come and see it. */
export const MOMENT_LATE = 0.3;
export const momentState = { clock: 0, last: -1, now: null, start: 0, seen: false, played: new Set() };

export const ceoAtDesk = () => HOUSE.wichtig?.visible && HOUSE.wichtig.floor === 'og5' && HOUSE.wichtig.sit;

/** The table: which floor, how many seconds, where the camera goes to see it
 *  ({ x, y, z }, see director.glance), and `ok`, read once, when its window
 *  begins. The pictures are in render/moments.js, under the same ids. A
 *  `scarce` one goes first in a window that finds it possible: the boss sits
 *  at his desk a third of the day at best, and a week of the house went by
 *  without his golf ball once the canteen changed his lunch. */
/** When the house cat waits at the canteen's patio door for Herr Löffel's
 *  saucer (render/animals.js), from, the minute she gives up, and the minute
 *  she has eaten and gone at the latest: the cat of the car park is she. */
export const CAT_AT_DOOR = { from: 846, until: 874, done: 884 };
const catAtDoor = () => env.time >= CAT_AT_DOOR.from - 5 && env.time < CAT_AT_DOOR.done;
/** The house cat in out of the rain or the snow: from the car park to just inside the
 *  door, where she shakes herself, washes, and thinks better of it. Where she
 *  is `a` seconds in, for the picture (render/moments.js) and for the prints
 *  of her paws (sim/tracks.js). */
export function catIn(a) {
  const y = 150, from = 640, at = 484, way = (x0, x1, k) => x0 + (x1 - x0) * Math.max(0, Math.min(1, k));
  if (a < 5) return { x: way(from, at, a / 5), y, dir: -1, does: 'walk' };
  if (a < 6.4) return { x: at, y, dir: -1, does: 'shake' };
  if (a < 11) return { x: at, y, dir: a < 9 ? -1 : 1, does: 'sit' };
  return { x: way(at, from, (a - 11) / 5), y: y + 3, dir: 1, does: 'walk' };
}
export const MOMENTS = [
  { id: 'pigeons', floor: 'roof', dur: 10.5, look: { x: 206, y: 96, z: 2 }, ok: () => phase(env.time) === 'day' && !stormOn() },
  { id: 'bird', floor: 'roof', dur: 9, look: { x: 450, y: 70, z: 1.3 }, ok: () => phase(env.time) !== 'night' && !stormOn() },
  { id: 'gaper', floor: 'roof', dur: 13, look: { x: 812, y: 104, z: 2.4 }, ok: () => phase(env.time) === 'day' && !stormOn() },
  { id: 'golf', floor: 'og5', dur: 6.5, look: { x: 806, y: 112, z: 2 }, ok: ceoAtDesk, scarce: true },
  // with somebody at the desk the two are at the glass (render/animals.js)
  { id: 'fish', floor: 'og5', dur: 4.2, look: { x: 684, y: 100, z: 2.4 }, ok: () => !ceoAtDesk() && !hooks.tankEmpty?.() },
  { id: 'portrait', floor: 'og4', dur: 5.4, look: { x: 386, y: 92, z: 2.4 }, ok: () => true },
  { id: 'curtain', floor: 'og3', dur: 7, look: { x: 800, y: 100, z: 1.8 }, ok: () => true },
  { id: 'copier', floor: 'og3', dur: 6, look: { x: 716, y: 108, z: 2 }, ok: () => phase(env.time) !== 'night' },
  { id: 'mindset', floor: 'og1', dur: 6.6, look: { x: 116, y: 90, z: 2 }, ok: () => true },
  { id: 'cat', floor: 'eg', dur: 16, look: { x: 730, y: 124, z: 2 }, ok: () => !catAtDoor() && !hooks.golfCarOut?.() && !hooks.boxParks?.() && !hooks.catInLeaves?.() },
  { id: 'cat_in', floor: 'eg', dur: 16, look: { x: 500, y: 124, z: 2 }, ok: () => (WEATHER.now === 'rain' || WEATHER.now === 'snow') && phase(env.time) === 'day' && !catAtDoor() && !hooks.catInLeaves?.() },
  { id: 'sparks', floor: 'ug', dur: 4, look: { x: 400, y: 96, z: 2 }, ok: () => true }
];

/** Whether window n of this day holds a moment: read off the clock, never rolled. */
export function momentWindow(n) { return slotOf(`moment:${DAY}:${n}`, MOMENT_ODDS) === 0; }
/** Which of `from` window n takes, the same way: out of an odd number of
 *  slots, for the hash's last bit goes with the window's, and an even list
 *  only ever gave the half of it. */
export function momentPick(n, from) { return from.length ? from[slotOf(`moment-pick:${DAY}:${n}`, 1009) % from.length] : null; }
/** The moments' clock, in real seconds (hooks.moments in sim/loop.js), so
 *  it runs on while the game's clock stands and the player reads. A window
 *  that begins with its moment possible starts it, and offers the camera a
 *  look (render/camera.js). */
export function stepMoments(dt) {
  momentState.clock += dt;
  const n = Math.floor(momentState.clock / MOMENT_SLOT);
  if (n !== momentState.last) {
    momentState.last = n;
    momentState.start = n * MOMENT_SLOT;
    const can = momentWindow(n) && !GALA.on ? MOMENTS.filter(x => !momentState.played.has(x.id) && x.ok()) : [], scarce = can.filter(x => x.scarce);
    momentState.now = momentPick(n, scarce.length ? scarce : can);
    momentState.seen = false;
  }
  // the camera is asked until it comes, while there is still something to
  // see; one it never came to may come again later in the day
  const m = momentState.now, a = momentState.clock - momentState.start;
  if (!m || momentState.seen || a > m.dur * MOMENT_LATE || GALA.on) return;
  const looked = hooks.glance?.({ floor: m.floor, x: m.look.x, lookY: m.look.y, lookZ: m.look.z, lookHold: Math.min(12, m.dur - a + 1), rare: true });
  if (looked === false) return;
  momentState.seen = true;
  momentState.played.add(m.id);
}
export function resetMoments() { Object.assign(momentState, { clock: 0, last: -1, now: null, start: 0, seen: false, played: new Set() }); }
onFresh(resetMoments);
/** The moment that plays now and how far into it, or null. */
export function momentNow() {
  const m = momentState.now, a = momentState.clock - momentState.start;
  return m && a <= m.dur && !GALA.on ? [m, a] : null;
}
