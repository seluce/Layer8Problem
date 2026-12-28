import { onFresh } from '../core/fresh.js';
import { DAY } from '../week/calendar.js';
import { env } from './state.js';
import { WEATHER, weatherHash } from './weather.js';

// The thunderstorm of a rainy afternoon: when it comes, how near it stands,
// and each flash of it. Drawn by render/storm.js; what the house does about
// it is sim/shelter.js. In the game only, which alone names the month.
//
// It comes on some of the days that begin with rain, mostly in summer, and
// never against the morning's word: STORM_MOODS names the rainy ones that
// speak of a drizzle or of November. A scene that has another sky ends it,
// since it stands only while it rains.
//
// Where the storm is, is read off the clock, like the snow: it draws up, stands
// over the town, and goes. A flash is a matter of the player's own seconds:
// the clock leaps over most of a day, and nobody would see one. So the frames
// count them (tickStorm), with a hash for a die: the page's dice, the house's
// and the everyday's never notice.
//
// THREE KINDS of flash: 'sheet', the clouds lit from far off; 'bolt', one over
// the town, its light falling in through the windows; and 'strike', once in a
// storm at most and not in every one: the mast on the roof is hit and the
// house goes dark for some seconds. The dark is over by itself, and a scene
// that opens ends it: nothing of it lasts.
//
// NOBODY IS FLASHED AT. A flash brightens the picture twice and no more, and
// the next is seconds away; whoever has asked their system for less motion
// (STORM.calm) gets the dark sky, the thunder and the people, and no flash.

/** Of a hundred days that begin with rain, so many bring one, by month. */
export const STORM_SHARE = [8, 8, 15, 30, 55, 70, 70, 60, 35, 15, 8, 8];
/** Rainy mornings whose text leaves no room for one (data_moods.js): the
 *  drizzle on the way in, the pouring rain of mid-November. */
export const STORM_MOODS = { mood_aggro_1: false, mood_normal_46: false };
/** When it may begin, how long it takes (over well before the evening), how fast it gets dark; of a hundred
 *  storms, so many strike the mast. */
export const STORM_TIMES = { from: 770, spread: 95, long: 75, more: 40, draws: 18, strikes: 60 };
/** Seconds of the player's between two flashes, far off and near; and how
 *  much longer it takes while a scene is read. */
export const FLASH_GAP = { sheet: [13, 21], bolt: [9, 17], scene: 2 };
/** How near it stands from which on the bolts are seen. */
export const NEAR = 0.45;
/** How much darker the house is under it, on top of the rain's (WEATHER_DIM). */
export const STORM_DIM = 0.19;
/** The steps the sky is painted darker in (art/rooms.js skyOf). */
export const STORM_STEPS = 3;
/** The dark after a strike, in seconds: it falls at `falls`, the basement has
 *  light again at `back` and every floor above it a little later, its rooms
 *  one after the other. */
export const OUTAGE = { falls: 0.18, back: 2.2, floor: 0.45, room: 0.14, clock: 25 };

/** `from` and `until` its minutes today, null without one; `strikes` whether
 *  it will hit the mast. `level` how dark the sky is, `step` the same as it is
 *  painted, `near` how close it stands, all 0 to 1. `flash` the one that is
 *  seen, `n` how many there were; `out` the second the lights went out, `struck`
 *  the minute of it, `mended` once Egon has seen to the fuse. */
const fresh = () => ({ from: null, until: null, strikes: false, level: 0, step: 0, near: 0, clock: 0, next: 4, n: 0, flash: null, thunder: [], out: null, struck: null, mended: false, calm: false, rest: 0 });
export const STORM = fresh();
export const resetStorm = () => { Object.assign(STORM, fresh()); };
onFresh(resetStorm);

const hash = (what, n) => weatherHash(`${what}:${WEATHER.run}:${DAY}`) % n;
/** The storm of the day, or null: `[from, until, strikes]`. */
export function stormOfDay(month = WEATHER.month) {
  if (WEATHER.fixed || !month || WEATHER.now !== 'rain' || STORM_MOODS[WEATHER.mood] === false) return null;
  if (hash('storm', 100) >= STORM_SHARE[month - 1]) return null;
  const from = STORM_TIMES.from + hash('storm from', STORM_TIMES.spread);
  return [from, from + STORM_TIMES.long + hash('storm long', STORM_TIMES.more), hash('storm strikes', 100) < STORM_TIMES.strikes];
}
/** The day begins and its sky is known; said again with the morning's mood. */
export function beginStorm() {
  resetStorm();
  const own = stormOfDay();
  if (own) [STORM.from, STORM.until, STORM.strikes] = own;
  stepStorm();
}

/** How far it has drawn up at minute `m`, and how near it stands. */
export function courseOf(m, from = STORM.from, until = STORM.until) {
  if (from === null || m <= from || m >= until) return { level: 0, near: 0 };
  const k = (m - from) / (until - from), up = Math.min(m - from, until - m) / STORM_TIMES.draws;
  return { level: Math.min(1, up), near: Math.max(0, Math.min(1, k / 0.35, (1 - k) / 0.3)) };
}
/** A step of the simulation, or a cut to another minute. */
export function stepStorm() {
  const on = STORM.from !== null && WEATHER.now === 'rain';
  const { level, near } = on ? courseOf(env.time) : { level: 0, near: 0 };
  Object.assign(STORM, { level, near, step: Math.ceil(level * STORM_STEPS) });
}

export const stormOn = () => STORM.level > 0;
/** Near enough that nobody goes out on the roof (sim/broken.js). */
export const stormOverhead = () => STORM.near >= NEAR;
/** How much harder it rains under it: a factor. */
export const rainHard = () => 1 + 0.7 * STORM.level;
/** Whether something of it moves in the picture just now (src/embed.js). */
export const stormMoves = () => (!!STORM.flash && STORM.clock - STORM.flash.at < 1.5) || outage() !== null;

// ---------- a flash ----------
/** How bright each kind is, by its age: [seconds, light], straight from point
 *  to point. Two rises each, and never a third. */
export const GLEAM = {
  sheet: [[0, 0], [0.12, 0.4], [0.3, 0.16], [0.46, 0.34], [1.1, 0]],
  bolt: [[0, 0], [0.05, 0.9], [0.18, 0.3], [0.27, 0.75], [0.95, 0]],
  strike: [[0, 0], [0.04, 1], [0.22, 0.4], [0.34, 0.95], [1.3, 0]]
};
export function gleam(kind, age) {
  const c = GLEAM[kind];
  if (!c || age < 0 || age >= c.at(-1)[0]) return 0;
  const i = c.findIndex(([s]) => s > age), [a, u] = c[i - 1], [b, v] = c[i];
  return u + (v - u) * (age - a) / (b - a);
}
/** The light of the flash that is seen now, 0 to 1. */
export const flashLight = () => (STORM.flash && !STORM.calm ? gleam(STORM.flash.kind, STORM.clock - STORM.flash.at) : 0);
/** And of its bolt, which is gone sooner than the light in the clouds. */
export const boltLight = () => (STORM.flash && STORM.flash.kind !== 'sheet' ? Math.min(1, flashLight() * 1.4) * (STORM.clock - STORM.flash.at < 0.55 ? 1 : 0) : 0);

const die = (what, a, b) => a + (weatherHash(`${what}:${WEATHER.run}:${DAY}:${STORM.n}`) % 1000) / 1000 * (b - a);
/** The thunder of a kind, and how long after the flash it is heard: the nearer
 *  the storm, the sooner. */
export const THUNDER = { sheet: 'thunder_far', bolt: 'thunder', strike: 'thunder_strike' };
const behind = kind => (kind === 'strike' ? 0.05 : kind === 'sheet' ? die('behind', 3.4, 5.6) : 3 - 2.3 * STORM.near + die('behind', 0, 0.5));

/** One flash now. `kind` left out, the storm decides. */
export function flashNow(kind = stormOverhead() ? 'bolt' : 'sheet') {
  STORM.n++;
  STORM.flash = { kind, at: STORM.clock, n: STORM.n };
  STORM.thunder.push([STORM.clock + behind(kind), THUNDER[kind]]);
  if (kind === 'strike') Object.assign(STORM, { out: STORM.clock, struck: env.time, mended: false, strikes: false });
  return STORM.flash;
}
/** How long the picture has to have stood still before the mast is hit, how
 *  near the storm stands by then, and how long the flash before it is over.
 *  It does not wait for its turn among the others: between two events nobody
 *  sits still for as long as that. Nor is it ever the first of the day. */
export const STRIKE_REST = 2.5;
export const STRIKE_NEAR = 0.8;
export const STRIKE_CLEAR = 4;
const strikeDue = () => STORM.strikes && STORM.n >= 2 && STORM.near >= STRIKE_NEAR && STORM.rest >= STRIKE_REST && (!STORM.flash || STORM.clock - STORM.flash.at >= STRIKE_CLEAR);
/**
 * A frame of it, `dt` seconds of the player's. `free`: the picture stands and
 * no scene does, so the house may go dark; `scene`: a text is being read.
 * Hands back the flash that has just begun, or null; `say` plays a sound.
 */
export function tickStorm(dt, { free = false, scene = false, calm = false, say = null } = {}) {
  STORM.calm = calm;
  STORM.clock += dt;
  STORM.rest = free ? STORM.rest + dt : 0;
  while (STORM.thunder.length && STORM.thunder[0][0] <= STORM.clock) say?.(STORM.thunder.shift()[1]);
  if (!stormOn()) return null;
  STORM.next -= dt;
  const strike = strikeDue();
  if (STORM.next > 0 && !strike) return null;
  const f = flashNow(strike ? 'strike' : undefined);
  const [a, b] = FLASH_GAP[f.kind === 'sheet' ? 'sheet' : 'bolt'];
  STORM.next = die('gap', a, b) * (scene ? FLASH_GAP.scene : 1);
  return f;
}
/** A scene opens, or the minutes of an answer pass: whatever the strike left
 *  is over. */
export function endFlash() { Object.assign(STORM, { flash: null, out: null, thunder: [], rest: 0 }); }

// ---------- the dark after a strike ----------
const LAST = OUTAGE.back + OUTAGE.floor * 7 + OUTAGE.room * 5 + 0.5;
/** Seconds since the mast was hit while the house is still coming back, or null. */
export const outage = () => (STORM.out !== null && STORM.clock - STORM.out < LAST ? STORM.clock - STORM.out : null);
/** When a room has light again: from the basement, where the fuse box is, up. */
export const backAt = (up, room) => OUTAGE.back + up * OUTAGE.floor + room * OUTAGE.room;
/** How dark room `room` of the floor `up` above the basement is, 0 to 1: it
 *  falls at once, and once the lamps are on again it only gets lighter. No
 *  flicker, however much like old tubes: with a whole floor of them one after
 *  the other that would be the flashing nobody is to have. */
export function darkIn(up, room, age = outage()) {
  if (age === null || age < OUTAGE.falls) return 0;
  const soft = STORM.calm ? 0.6 : 0.25;
  return Math.max(0, Math.min(1, STORM.calm ? (age - OUTAGE.falls) / soft : 1, 1 - (age - backAt(up, room)) / soft));
}
/** Whether the kitchen's clock has lost its time and blinks at midnight, until
 *  Egon has seen to the fuse, and for `clock` minutes at most. */
export const clockLost = () => STORM.struck !== null && !STORM.mended && env.time - STORM.struck < OUTAGE.clock && outage() === null;
