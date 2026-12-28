import { onFresh } from '../core/fresh.js';
import { DAY } from '../week/calendar.js';
import { CH, clock, env } from './state.js';
import { FLOORS, PLACES } from './places.js';
import { emote } from './life.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { WEATHER, isWinter, weatherHash } from './weather.js';
import { monthOfDay } from './season.js';

// The cold that goes round the house: in one winter week of three Kevin has it
// on Monday, whoever he sneezes at has it on Tuesday, and on Friday the boss.
// Frau Elster has stuck a line on the floor by then, Gabi makes tea, and
// nobody says bless you - but for Müller, if the player clicks on whoever
// sneezes. In the game only (src/embed.js), drawn by render/cold.js.
//
// Read off the weekday and the run, as the weather is, so a day taken up in
// the middle has the same people sniffing in it. The text goes first: with 28
// degrees in it nobody has a cold (WEATHER.warm).

/** Of so many winter weeks one has it. */
export const COLD_WEEKS = 3;
/** Who has it, Monday first. Müller never does, nor does Frau Elster: she has
 *  the line. */
export const HAS_IT = [['kevin'], ['kevin', 'chantal'], ['kevin', 'chantal', 'lena'], ['chantal', 'lena', 'markus'], ['chantal', 'lena', 'markus', 'wichtig']];
/** Who gives it to whom that day: they sneeze as soon as the other is near. */
export const PASSES = [['kevin', 'chantal'], ['chantal', 'lena'], ['lena', 'markus'], ['markus', 'wichtig'], null];
/** Seconds of the player's own between two sneezes of one person, and how much
 *  later it may be; and how long after somebody else's. */
export const SNEEZES = { every: 140, spread: 90, apart: 20 };
/** How long a sneeze is to be seen, and how far it goes. */
export const SNEEZE = { secs: 1.3, sprays: [0.35, 0.95], reach: 52 };
/** After a click: when Müller says it, how long it stands there, when the
 *  heart comes, and how long nobody has to say it again. */
export const BLESS = { says: 0.9, until: 3.4, heart: 1.7, again: 4 };
/** Handkerchiefs on the floor beside a desk: from when the first and the
 *  second lie there, clear of the baskets. */
export const HANKIES = [640, 805];

/** `sneezes` id -> { at, n } the last one of each; `next` id -> when; `last`
 *  anybody's; `passed` whether it has been handed on today; `blessed` { id,
 *  at }; `line` when Frau Elster began with her tape, `tea` when Gabi put the
 *  cups out, in the game's minutes. */
export const COLD = { sneezes: new Map(), next: new Map() };
export function resetCold() { COLD.sneezes.clear(); COLD.next.clear(); Object.assign(COLD, { last: -Infinity, passed: false, blessed: null, line: null, tea: null }); }
resetCold(); onFresh(resetCold);

/** Whether it goes round this week. */
export const coldWeek = () => isWinter(monthOfDay()) && !WEATHER.fixed && !WEATHER.warm && !GALA.on && weatherHash(`cold:${WEATHER.run}`) % COLD_WEEKS === 0;
export const sickNow = () => (coldWeek() ? HAS_IT[DAY] ?? [] : []);
export const isSick = id => sickNow().includes(id);
/** The desk each of them has the box on: where it stands, and the floor beside it. */
export const SICK_DESKS = {
  kevin: { floor: 'og2', box: [622, 114], depth: 131.5, lies: [[588, 138], [634, 142]] },
  chantal: { floor: 'og1', box: [172, 114], depth: PLACES.chantalSeat.y + 0.8, lies: [[137, 139], [203, 142]] },
  lena: { floor: 'og1', box: [74, 114], depth: PLACES.lenaSeat.y + 0.8, lies: [[39, 139], [106, 142]] },
  markus: { floor: 'og1', box: [828, 114], depth: PLACES.markusSeat.y + 0.8, lies: [[793, 139], [858, 142]] },
  wichtig: { floor: 'og5', box: [743, 120], depth: 136, lies: [[700, 139], [776, 141]] }
};
export const hankiesNow = () => HANKIES.filter(m => env.time >= m).length;

// ---------- the line, and the tea ----------
/** Frau Elster's line across the way into her office, from Wednesday on: by
 *  when it is there whoever saw her at it (lives/elster.js distance), and its
 *  pieces. */
export const LINE = { floor: 'og1', x: 713, y: 124, pieces: 8, day: 2, due: 566, secs: 0.45 };
export const lineDue = () => coldWeek() && DAY === LINE.day && COLD.line === null && env.time < LINE.due;
/** How many of its pieces are down. */
export function linePieces() {
  if (!coldWeek() || DAY < LINE.day) return 0;
  if (DAY > LINE.day || (COLD.line === null && env.time >= LINE.due)) return LINE.pieces;
  return COLD.line === null ? 0 : Math.min(LINE.pieces, Math.floor((clock - COLD.line) / LINE.secs));
}
export const beginLine = () => { COLD.line = clock; };
/** Gabi's tea on the counter, on Thursday and Friday (lives/gabi.js cold_tea):
 *  from when it stands there in any case, and until when it steams and is
 *  cleared away. */
export const TEA = { floor: 'eg', cups: [[416, 120], [427, 120], [438, 120]], from: 3, due: 564, hot: 610, until: 700 };
export const teaDue = () => coldWeek() && DAY >= TEA.from && COLD.tea === null && env.time < TEA.due;
export const teaOut = () => coldWeek() && DAY >= TEA.from && env.time < TEA.until && (COLD.tea !== null || env.time >= TEA.due);
export const teaServed = () => { COLD.tea = env.time; };

// ---------- sneezing ----------
export function sneeze(id) {
  const n = (COLD.sneezes.get(id)?.n ?? 0) + 1;
  COLD.sneezes.set(id, { at: clock, n }); COLD.last = clock;
  COLD.next.set(id, clock + SNEEZES.every + weatherHash(`sneeze:${id}:${n}:${DAY}`) % SNEEZES.spread);
}
/** How long ago somebody's last one was. */
export const sneezedAgo = id => clock - (COLD.sneezes.get(id)?.at ?? -Infinity);
/** Whoever stands or sits in the way of it. */
const inTheWay = (p, people) => people.find(o => o !== p && o.id !== p.id && Math.abs(o.x - p.x) < SNEEZE.reach && Math.sign(o.x - p.x) === (p.dir || 1) && Math.abs(o.y - p.y) < 24);
/** What they make of it: Frau Elster is cross, everybody else waves it away. */
const wavesOff = o => { if (!o.emote && !o.path.length) emote(o, o.id === 'elster' ? 'anger' : 'stink', 1.8); };

/** The frame the player sees. `on(floor)` who is seen on a floor; `scene`
 *  while one is open, and then nobody sneezes into it. */
export function tickCold(dt, { scene, on }) {
  const C = COLD, sick = sickNow();
  if (!sick.length || scene || SCENE.id) return;
  const b = C.blessed;
  if (b && !b.heart && clock - b.at > BLESS.heart) { b.heart = true; const p = figureOf(b.id, on); if (p) emote(p, 'heart', 1.8); }
  if (clock - C.last < SNEEZES.apart) return;
  for (const f of FLOORS) for (const p of on(f)) {
    if (!sick.includes(p.id) || p.path.length || p.emote) continue;
    if (!C.next.has(p.id)) C.next.set(p.id, clock + 6 + weatherHash(`first:${p.id}:${DAY}`) % 45);
    // the one who catches it today is near: now, and at them
    const pass = PASSES[DAY], to = !C.passed && pass?.[0] === p.id ? on(f).find(o => o.id === pass[1] && Math.abs(o.x - p.x) < SNEEZE.reach && !o.path.length) : null;
    if (!to && clock < C.next.get(p.id)) continue;
    if (to) { C.passed = true; if (!p.sit) p.dir = Math.sign(to.x - p.x) || 1; }
    sneeze(p.id); if (CH[p.id] === p) p.jump = 0.3;
    const near = to ?? inTheWay(p, on(f)); if (near) wavesOff(near);
    return;
  }
}
const figureOf = (id, on) => FLOORS.flatMap(on).find(p => p.id === id) ?? null;

/** Somebody with a cold is clicked on: a sneeze, and Müller says it, from
 *  wherever he is. False for everybody else, and while it has just been said. */
export function blessCold(id, on) {
  const p = isSick(id) && !SCENE.id ? figureOf(id, on) : null;
  if (!p || (COLD.blessed && clock - COLD.blessed.at < BLESS.again)) return false;
  sneeze(id); if (CH[id] === p) p.jump = 0.3;
  const m = figureOf('mueller', on), here = !!m && (m.floor ?? 'og2') === (p.floor ?? 'og2');
  // seen by nobody he does not turn round: he says it over his shoulder
  COLD.blessed = { id, at: clock, here, heart: false };
  if (here) m.talk = BLESS.says + 0.9;
  return true;
}
/** Who says it, and to whom, while it is to be read: null otherwise. */
export function blessingNow() {
  const b = COLD.blessed, a = b ? clock - b.at : Infinity;
  return a >= BLESS.says && a < BLESS.until ? b : null;
}
/** The film shows the day as it was: nobody sneezes in it. */
export function coldStill() { COLD.sneezes.clear(); COLD.blessed = null; }
