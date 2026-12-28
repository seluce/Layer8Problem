import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { DAY, GIVEN } from '../week/calendar.js';
import { clock, env, vals, W } from './state.js';
import { PLACES } from './places.js';
import { REGARD } from './unlock.js';
import { STANDING } from './reactions.js';
import { SCENE } from './scene.js';
import { WEATHER, weatherHash } from './weather.js';
import { onCourse } from './snow.js';

// What a day leaves on a desk: a note on Müller's monitor for every open
// ticket, the rings of his coffees on the pad, and waste paper in everybody's
// basket. In the game only (src/embed.js), drawn by render/desk.js.
//
// It hangs together. A ticket solved is a note peeled off, crumpled and thrown
// over the shoulder at the basket he shares with Kevin, who throws as well,
// and the whiteboard counts who hits. Egon empties the basket in the
// afternoon, unless he has fallen out with Müller ("Dein Eimer stand 2cm zu
// weit links", rep_egon_simple_bad_2a).
//
// Read off the clock, as the snow is: how full a basket is, and when Kevin
// throws. The coffees are the answers of the day. What nobody saw is done once
// it is due, without a picture, and the whole of it stays small: six notes,
// three rings, two misses on the floor.

/** The most of each there can be. */
export const MOST = { notes: 6, rings: 3, missed: 2, strokes: 5 };
/** With the tickets hidden from the player the notes do not count them either. */
const BLIND = 3;

// ---------- the baskets ----------
/** Who has one: `x` its middle, `y` its foot, `fill` what lies in it
 *  (art/desk.js SCRAPS), `pace` how much of it a day brings. The IT office's
 *  stands between the two desks, everybody else's under the own one; Frau
 *  Elster sorts. */
const under = (seat, fill, pace, dx = 27, rim = null) => ({ floor: PLACES[seat].floor, x: PLACES[seat].x + dx, y: PLACES[seat].y - 1, depth: PLACES[seat].y - 0.3, fill, pace, rim });
export const BASKETS = {
  it: { floor: 'og2', x: 652, y: 123, depth: 123, fill: ['note', 'paper', 'can', 'paper', 'brown'], pace: 1, wide: true },
  lena: under('lenaSeat', ['paper', 'pink', 'blue'], 0.8),
  chantal: under('chantalSeat', ['pink', 'paper', 'pink'], 1),
  elsterPaper: under('elsterSeat', ['paper'], 1, 32),
  elsterRest: under('elsterSeat', ['blue', 'can'], 0.5, 20, 'green'),
  markus: under('markusSeat', ['paper', 'blue', 'paper'], 0.9),
  open1: under('openSeat1', ['paper', 'brown'], 0.8),
  open2: under('openSeat2', ['paper', 'note'], 1.1),
  open3: under('openSeat3', ['blue', 'paper'], 0.7, 18),
  east1: under('eastSeat1', ['paper', 'brown', 'note'], 1),
  hr: under('hrSeat', ['paper', 'blue'], 0.8),
  ante: under('anteDesk', ['paper'], 0.6)
};
/** How full by the clock, 0 to 1. */
const FILLS = [[480, 0.04], [600, 0.22], [720, 0.42], [840, 0.62], [960, 0.8]];
/** Egon's round for the IT office's: from when he goes, and by when it has
 *  been emptied whoever saw it. */
export const EMPTIED = { from: 938, to: 966, by: 978 };
/** He leaves it standing while he and Müller are at odds. */
export const binStrike = () => (STANDING.egon ?? 0) <= REGARD.cool;
/** How full the basket `id` is now. */
export function basketLevel(id) {
  const b = BASKETS[id], at = m => onCourse(FILLS, m) * b.pace;
  if (id !== 'it') return Math.min(1, at(env.time));
  const since = DESK.shots.slice(DESK.binned).filter(s => s.hit).length * 0.03;
  return Math.max(0, Math.min(1, at(env.time) - (DESK.emptied === null ? 0 : at(DESK.emptied)) + since + (binStrike() ? 0.3 : 0)));
}
/** What a decision left where a basket stands, by the thing's name: it makes
 *  way (tools/bench/clutter.test.mjs holds the two against each other). */
export const BASKET_YIELDS = { it: ['wasteBags', 'charredHeap', 'cutCable'], open1: ['screenTurned', 'heaterStrips'], open2: ['heaterStrips'], open3: ['heaterStrips'], east1: ['toasterPowder'] };
/** Whether it stands there now: a scene that has something of its own at the
 *  spot has the room, the bins of its script among it. */
export function basketThere(id) {
  const b = BASKETS[id];
  if ((BASKET_YIELDS[id] ?? []).some(k => hooks.thingShown?.(k))) return false;
  return !(hooks.actThings?.(b.floor) ?? []).some(th => Math.abs(th.x - b.x) < 14 && Math.abs(th.y - b.y) < 24);
}

// ---------- the throws ----------
/** Kevin's of the day, each somewhere in its stretch of minutes, clear of his
 *  lunch, his nap and his cans (sim/life.js ROUTINE). */
const KEVIN_THROWS = [[568, 628], [676, 734], [886, 930]];
const dice = (what, n) => weatherHash(`${what}:${WEATHER.run}:${DAY}`) % n;
export const kevinThrows = () => KEVIN_THROWS.map(([a, b], i) => a + dice(`can${i}`, b - a));
/** Of fifteen throws: Kevin hits nine, Müller, who does not look, seven. */
const AIM = { of: 15, kevin: 9, mueller: 7 };
/** Where a miss comes to lie: Müller's flies on to Kevin's desk, Kevin's to
 *  Müller's, and the next one takes the other place. */
export const MISSED = { mueller: { x: 644, y: 132 }, kevin: { x: 663, y: 134 } };
/** How long a ball is in the air, and rolls after it has missed. */
export const FLIES = 0.75, ROLLS = 0.45;
/** Minutes after which a throw nobody saw has happened. */
const LATE = 14;
/** Seconds a note waits for him to have a hand free. */
const PATIENCE = { solved: 24, stuck: 9 };

/** `notes` how many hang there (null before the first look); `since` when the
 *  tickets last said otherwise; `cans` how many of Kevin's have been thrown;
 *  `shots` { who, hit, at } in their order, `swept` and `binned` how many of
 *  them had been picked up and emptied out; `fly` { who, hit, at, t }
 *  the ball in the air; `emptied` the minute Egon was there. */
export const DESK = {};
export function resetDesk() { Object.assign(DESK, { notes: null, since: null, cans: 0, shots: [], swept: 0, binned: 0, fly: null, emptied: null }); }
resetDesk(); onFresh(resetDesk);

/** Whose misses lie on the floor. */
export const missedNow = () => DESK.shots.slice(DESK.swept).filter(s => !s.hit);
/** How often each has hit today, for the whiteboard. */
export const hitsOf = who => Math.min(MOST.strokes, DESK.shots.filter(s => s.who === who && s.hit).length);
/** One throw: with two on the floor already, whoever throws takes care. */
export function aimed(who) {
  const n = DESK.shots.filter(s => s.who === who).length, lies = missedNow().map(s => s.at);
  const hit = lies.length >= MOST.missed || dice(`${who}${n}`, AIM.of) < AIM[who];
  const other = who === 'mueller' ? 'kevin' : 'mueller';
  return { who, hit, at: hit ? null : lies.includes(who) ? other : who };
}
const land = shot => DESK.shots.push(shot);
/** The step in which it leaves the hand. */
const lets = who => ['do', () => { DESK.fly = { ...aimed(who), t: 0 }; }];

// ---------- the notes ----------
/** As many as tickets are open. */
export function notesDue() {
  if (W.hideTickets) return DESK.notes ?? BLIND;
  return Math.max(0, Math.min(MOST.notes, Math.round(vals.tickets)));
}

/** Seconds: the way down to the desk of a note somebody has poked, and when it
 *  hangs again. */
export const FALLS = { down: 0.9, back: 2.4 };

// ---------- the rings ----------
/** The coffees Müller has fetched today: what the pool of that action has been
 *  answered (data_coffee.js, whose ids all begin like this). */
export function coffeesToday() { let n = 0; for (const [id, g] of GIVEN) if (g.ago === 0 && id.startsWith('cof_')) n++; return n; }
export const ringsNow = () => Math.min(MOST.rings, coffeesToday());

// ---------- the day ----------
/** Every step of the day, in a leap as well: what is due and was not seen. */
export function stepDesk() {
  const due = kevinThrows();
  while (DESK.cans < due.length && env.time > due[DESK.cans] + LATE) { DESK.cans++; land(aimed('kevin')); }
  if (DESK.emptied === null && env.time >= EMPTIED.by && !binStrike()) emptyBasket(EMPTIED.by);
}
/** The film shows the day as it was: what the tickets say hangs there. */
export function deskStill() { DESK.notes = notesDue(); DESK.fly = null; DESK.since = null; }

/** The frame the player sees. `act(id, name, steps)` has somebody of the IT
 *  office do something from the chair, if they sit there with nothing before
 *  them (sim/lives.js fromTheChair); `scene` while one is open. */
export function tickDesk(dt, { scene, act }) {
  const D = DESK, to = notesDue();
  if (D.notes === null) D.notes = to;
  if (D.fly) {
    D.fly.t += dt;
    if (scene || D.fly.t >= FLIES + (D.fly.hit ? 0 : ROLLS)) {
      const { t, ...shot } = D.fly;
      D.fly = null; land(shot);
      // one good throw is worth a nod from the other desk
      if (!scene && shot.hit && shot.who === 'mueller') act('kevin', 'goodThrow', [['hands', 'thumbs', null], ['wait', 1.1]]);
    }
    return;
  }
  if (scene) return;
  if (D.cans < KEVIN_THROWS.length && env.time >= kevinThrows()[D.cans] && act('kevin', 'throw', [['hands', 'idle', 'snowball'], ['wait', 0.9], ['hands', 'reach', 'snowball'], ['wait', 0.35], ['hands', 'reach', null], lets('kevin'), ['wait', FLIES + 0.4]])) { D.cans++; return; }
  if (D.notes === to) { D.since = null; return; }
  D.since ??= clock;
  const solved = D.notes > to, hang = ['do', () => { D.notes = notesDue(); }];
  const done = solved
    ? [['hands', 'reach', null], ['wait', 0.7], hang, ['hands', 'look', 'paper'], ['wait', 0.8], ['hands', 'clap', null], ['wait', 0.6], ['hands', 'reach', 'snowball'], ['wait', 0.3], ['hands', 'reach', null], lets('mueller'), ['wait', FLIES + 0.2]]
    : [['hands', 'write', 'paper'], ['wait', 0.9], ['hands', 'reach', 'paper'], ['wait', 0.5], hang, ['hands', 'reach', null], ['wait', 0.5]];
  if (act('mueller', solved ? 'solved' : 'stuck', done)) { D.since = null; return; }
  if (clock - D.since > PATIENCE[solved ? 'solved' : 'stuck']) { D.notes = to; D.since = null; if (solved) land(aimed('mueller')); }
}
/** Egon picks up what lies beside it, and has it all in his bag. */
export function sweepMissed() { DESK.swept = DESK.shots.length; }
export function emptyBasket(minute = env.time) { sweepMissed(); DESK.binned = DESK.shots.length; DESK.emptied = minute; }
/** Whether his round is on: something is in it, and nobody plays at the desk. */
export const toEmpty = () => DESK.emptied === null && !SCENE.id && basketThere('it');
