import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { DAY } from '../week/calendar.js';
import { clock, env } from './state.js';
import { PLACES } from './places.js';
import { GALA } from './gala.js';
import { HOUSE } from './offstage.js';
import { golfCarAt, golfCarOut } from './golfclub.js';
import { momentNow } from './moments.js';
import { WEATHER, weatherHash } from './weather.js';
import { onCourse, snowLies } from './snow.js';
import { monthOfDay } from './season.js';

// What the trees let fall (sim/season.js says what they wear): how much of it
// lies on the car park, the heap Egon sweeps together in October and November,
// and what becomes of the heap. In the game only, stepped with the everyday
// (src/embed.js), drawn by render/season.js.
//
// How much lies is read off the clock, as the snow's depth is: no die, nothing
// kept, and a day taken up again at two has what it had at two. What was done
// to it is added on top, and what nobody saw done has been done by a certain
// minute, since the clock leaps over most of a day.
//
// THE HEAP NEVER LASTS. Which of the three it is today is read off the day:
// Lena jumps in after lunch (lives/leaves.js), the house cat hides in it, or a
// gust takes it. Egon sweeps it up again in the afternoon, and on a Wednesday
// the boss then drives through it on his way to the golf club.

/** What lies there by the clock, in the months in which something does. */
export const LITTER = {
  4: ['petals', [[420, 110], [1020, 230]]],
  9: ['leaves', [[420, 60], [1020, 130]]],
  10: ['leaves', [[420, 430], [1020, 820]]],
  11: ['leaves', [[420, 640], [1020, 880]]]
};
/** The most there can be, and how finely the picture follows (a sheet is
 *  painted anew that often). */
export const MOST_LEAVES = 880, LEAF_STEP = 20;

/** The heap: where it lies and how large, between which lines he sweeps from
 *  either side; from `asks` on he begins, by `done` it lies there whoever saw
 *  it. What happens to it happens from `from` on and has by `over`; `again` he
 *  sweeps it up a second time, and by `twice` he has. */
export const HEAP = { x: 742, y: 155, w: 20, h: 11, lane: 161, west: [560, 712], east: [868, 774], asks: 500, done: 700, from: 712, over: 832, again: 850, twice: 938 };
/** Where he begins on either side the second time: it has not gone far. */
export const HEAP_NEAR = { west: [676, 712], east: [812, 774] };
const HEAP_MONTHS = [10, 11];
export const FATES = ['lena', 'cat', 'wind'];
/** Seconds: the cat's stay and the gust, and when in each the heap goes. */
export const CAT_STAYS = { in: 6, out: 18.2, gone: 25 }, GUST = { takes: 1.1, over: 4.2 };

/** `heap` 0 to 1 how much of it lies together; `round` how often he has got
 *  it together; `at` the minute somebody last did something about it; `west`,
 *  `east` how far each side is swept in the round under way, and `n` how many
 *  leaves had come down by the first one: so many are gone from the lane; `burst` { by, clock, minute } once it has been scattered; `cat`,
 *  `gust` { t } while they last; `last` when the last leaf sailed down on it;
 *  `up` when Lena took off; `hair` who has a leaf in their hair, until when. */
export const LEAVES = {};
export function resetLeaves() { Object.assign(LEAVES, { heap: 0, round: 0, at: null, west: null, east: null, n: 0, burst: null, cat: null, gust: null, last: null, up: null, hair: {} }); }
resetLeaves(); onFresh(resetLeaves);

const roll = what => weatherHash(`leaves:${what}:${WEATHER.run}:${DAY}`);
/** What lies there now: { kind, n }, or null. */
export function litter(m = env.time) {
  const [kind, course] = LITTER[monthOfDay()] ?? [];
  if (!kind || GALA.on || snowLies() || (WEATHER.warm && kind === 'leaves')) return null;
  return { kind, n: Math.min(MOST_LEAVES, Math.round(onCourse(course, m) / LEAF_STEP) * LEAF_STEP) };
}
/** Whether there is a heap to be made today: enough on the ground, dry, and
 *  nobody's car where it goes. */
export const heapDay = () => HEAP_MONTHS.includes(monthOfDay()) && WEATHER.now !== 'rain' && !!litter() && !hooks.placeTwoTaken?.();
/** What becomes of the first one, and from when on. */
export const fateOf = () => { const n = roll('fate') % 10; return FATES[n < 4 ? 0 : n < 7 ? 1 : 2]; };
export const fateFrom = () => HEAP.from + roll('when') % 70;

/** The day begins, and its sky is known; said again with the mood. */
export function beginLeaves() {
  resetLeaves();
  // one landed on the boss on his way in, and nobody tells him until lunch
  if (HEAP_MONTHS.includes(monthOfDay()) && roll('boss') % 3 === 0) LEAVES.hair.wichtig = 745;
}

// ---------- Egon's broom (lives/leaves.js) ----------
const lies = () => LEAVES.heap >= 1 && !LEAVES.burst;
export const toSweep = () => LEAVES.round === 0 && !LEAVES.burst && heapDay();
export const toSweepAgain = () => LEAVES.round === 1 && !!LEAVES.burst && heapDay();
const lanes = () => (LEAVES.round ? HEAP_NEAR : HEAP);
const part = ([from, to], x) => (x === null ? 0 : Math.max(0, Math.min(1, (x - from) / (to - from))));
/** The broom has come as far as `x` from one side ('west', 'east'). */
export function sweptTo(side, x) {
  const L = LEAVES, now = litter();
  if (!now || L.round > 1 || (L.round === 1) !== !!L.burst) return;
  L[side] = x; L.at = env.time;
  if (!L.round) L.n = Math.max(L.n, now.n);
  L.heap = (part(lanes().west, L.west) + part(lanes().east, L.east)) / 2;
  if (L.heap >= 1) together();
}
/** It lies together, since the minute `at`. */
function together(at = env.time) { Object.assign(LEAVES, { heap: 1, round: LEAVES.round + 1, burst: null, at, west: null, east: null, n: LEAVES.n || (litter()?.n ?? 0) }); }
/** The last leaf comes down on it, as soon as he has done. */
export const lastLeaf = () => { LEAVES.last = clock; };

// ---------- what becomes of it ----------
/** Scattered, by `by`; `unseen` the minute it has been, where the clock
 *  leapt over it. */
export function burst(by, unseen = null) {
  if (!lies()) return;
  Object.assign(LEAVES, { heap: 0, west: null, east: null, last: null, at: unseen ?? env.time, burst: { by, clock: unseen === null ? clock : -1e3, minute: unseen ?? env.time } });
}
/** Somebody is on their way to it: nobody else does it for them. */
export const leapBegins = () => { LEAVES.at = env.time; };
export const heapLies = lies;
export const leapDay = () => lies() && LEAVES.round === 1 && fateOf() === 'lena' && heapDay();
/** Up she goes: `p` is in the air until stepLeaves has her down again. */
export const takeOff = p => { LEAVES.up = { p, at: clock }; };
export const LEAP = { secs: 0.62, high: 13 };
export const leafIn = (id, minutes) => { LEAVES.hair[id] = env.time + minutes; };
/** Whether somebody carries one about just now (render/marks.js deco). */
export const leafOn = id => !!LEAVES.hair[id] && env.time < LEAVES.hair[id] && !GALA.on;

const PATIENCE = 20;
const over = m => LEAVES.at === null || m - LEAVES.at > PATIENCE;
/** The boss's car on its way out, over the place where the heap is. */
function golfThrough() {
  if (!golfCarOut()) return false;
  const at = golfCarAt(), left = PLACES.parkingCeo.x - 35 + at.dx;
  return left + 62 > HEAP.x - HEAP.w && left < HEAP.x + HEAP.w && Math.abs(PLACES.parkingCeo.y + at.dy - HEAP.y) < 14;
}
/** A step of the simulation, or a cut to another minute. */
export function stepLeaves() {
  const m = env.time, L = LEAVES;
  if (L.up) {
    const k = (clock - L.up.at) / LEAP.secs, there = k < 1 && HOUSE.lena === L.up.p && L.up.p.visible;
    L.up.p.lift = there ? Math.round(4 * k * (1 - k) * LEAP.high) : 0;
    if (!there) L.up = null;
  }
  if (!heapDay()) return;
  // what nobody saw was done when it was due: a day taken up at two has what
  // it had at two
  if (L.round === 0 && m >= HEAP.done && over(m)) together(Math.max(HEAP.done, L.at ?? 0));
  if (lies() && L.round === 1 && m >= HEAP.over && !L.cat && !L.gust && over(m)) burst(fateOf(), Math.max(HEAP.over, L.at));
  if (L.round === 1 && L.burst && m >= HEAP.twice && m - L.burst.minute > PATIENCE && over(m)) together(Math.max(HEAP.twice, L.at));
  if (lies() && golfThrough()) burst('golf');
}
const catElsewhere = () => String(momentNow()?.[0].id ?? '').startsWith('cat');
/** The cat of the car park is in the heap, or on her way (sim/moments.js). */
export const catInLeaves = () => !!LEAVES.cat;
/** A picture of the game, never in a leap: what has to be seen to be told.
 *  `scene`: one is open, and has the car park to itself. */
export function tickLeaves(dt, scene) {
  const L = LEAVES;
  if (L.cat) {
    if (scene) { burst('cat'); L.cat = null; return; }
    L.cat.t += dt;
    if (L.cat.t >= CAT_STAYS.out) burst('cat');
    if (L.cat.t >= CAT_STAYS.gone) L.cat = null;
    return;
  }
  if (L.gust) { L.gust.t += dt; if (L.gust.t >= GUST.takes) burst('wind'); if (L.gust.t >= GUST.over) L.gust = null; return; }
  if (scene || !lies() || L.round !== 1 || env.time < fateFrom() || env.time >= HEAP.over || !heapDay()) return;
  const fate = fateOf();
  if (fate === 'cat' && !catElsewhere()) L.cat = { t: 0 };
  if (fate === 'wind') L.gust = { t: 0 };
}
/** What of it is in the way of a walk (render/marks.js thingBlocks). */
export const leafBlocks = floor => (floor === 'eg' && LEAVES.heap > 0.4 && !hooks.placeTwoTaken?.() ? [[HEAP.x - 18, HEAP.x + 18, HEAP.y - 5, HEAP.y + 1]] : []);
