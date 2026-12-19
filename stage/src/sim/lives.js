import { rng } from '../core/util.js';
import { hooks } from '../core/hooks.js';
import { CH, HELD, S, env } from './state.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { WEATHER } from './weather.js';
import { PLACES } from './places.js';
import { DAYTIME, HOUSE, STAIR_PEOPLE, goUp, nextCall } from './offstage.js';
import { EVERY, WALKERS_MOST, atLeisure, begin, heldNow, seen, spotFree, walkersOnFloor } from './everyday.js';
import { goingWants } from './goings.js';
import { DAY, elevBroken } from '../week/calendar.js';
import { kindOf, open } from './unlock.js';
import { LIVES } from '../lives/index.js';

// Everybody's own day (stage/EIGENLEBEN.md in the working copy).
//
// The everyday (sim/everyday.js) knows what people are like - how much they
// phone, talk, walk - and draws from one menu for all of them. This is what
// one of them does and nobody else does: the times they keep (rituals), what
// they do when they have nothing to do (habits), what they come up to the IT
// floor for (visits), when they come and go (daytime). A person's life is a
// file in src/lives/, data and steps only; this runs it.
//
// It runs in the game alone, like the goings and the noticing: the everyday
// asks it through hooks the game sets (hooks.lifeDeed, hooks.lifeVisits,
// hooks.daytime, hooks.lifeRefuses, hooks.cupOf in src/embed.js), so the
// recorded days and the director page never meet it. It draws its own dice,
// seeded from the everyday's; it starts nothing in a leap or a jump, where
// nobody sees it; and what it starts is one of the everyday's errands
// (begin()), out of which a scene takes its people as out of any other.
//
// What comes with time is the `open` of a ritual, a habit or a visit, a
// condition sim/unlock.js answers.
//
// A LIFE FILE (src/lives/<id>.js) holds:
//   cup        what they drink from at the desk, instead of a mug
//   refuses    the everyday's desk deeds they never do ('phone')
//   share      how often a habit is drawn rather than the everyday's menu
//   holdVisits a condition under which they do not come up at all
//   daytime    [{ arrive, leave, open }]: the first that holds replaces
//              the house's DAYTIME (only in the game: the recorded days keep it)
//   rituals    once a day in a window of the game's minutes, `at: [from, to]`
//   habits     drawn by weight when they have nothing to do
//   visits     what brings them up to the IT floor, in place of VISITS
// and every one of the last three is
//   { name, at, days, open, place, floor, w, again, where, steps }
// `at` the game's minutes it may begin in, `days` the weekdays (0 Monday);
// `place` has to be free, `floor` is where they have to be for a habit;
// `again` how many game minutes a habit or a visit waits before it is likely
// again (AGAIN unless it says; 600 is once a day);
// `where: 'og2'` is a ritual of somebody from
// another floor that is played on the IT floor; `steps` is the everyday's
// steps (sim/everyday.js stepsFor), or a function of the tools below.

export const LIFE = { on: false, clock: 0, done: {}, next: {}, log: [], jumping: false, observed: new Set() };
let lifeDice = rng(1), dayKey = -1, dayTimes = {};
export const lifeSeed = everySeed => (everySeed ^ 0x2545f491) >>> 0;
const spell = (a, b) => a + lifeDice() * (b - a);
const oneOf = list => list[Math.floor(lifeDice() * list.length)];

/** What a life's steps may use when they are written out. */
export const lifeTools = {
  spell: (a, b) => spell(a, b),
  oneOf: list => oneOf(list),
  chance: p => lifeDice() < p,
  get rain() { return WEATHER.now === 'rain'; },
  get time() { return env.time; },
};

/** A new day in the game. `observed` is what the player has already
 *  watched them do (the archive's list): the tour looks at the rest first. */
export function resetLives(seed, observed = []) {
  lifeDice = rng(seed);
  Object.assign(LIFE, { on: true, clock: 0, done: {}, next: {}, log: [], jumping: false, observed: new Set(observed) });
  dayKey = -1;
}
export function endLives() { LIFE.on = false; }

// ---------- the line under the picture ----------
export const lifeKey = (id, name) => `life.${id}.${name}`;
/** The steps of a deed, between two marks: the first says what they are
 *  doing, the last that it is over. A scene that takes them puts another
 *  plan in its place, and the mark no longer belongs to the plan they follow. */
function marked(key, steps) {
  // the way back to the desk is no longer the deed
  const home = steps.at(-1)?.[0] === 'home' ? steps.length - 1 : steps.length;
  return [['do', p => { p.doing = key; p.doingOf = p.act ?? p.plan; }], ...steps.slice(0, home), ['do', p => { if (p.doing === key) p.doing = null; }], ...steps.slice(home)];
}
/** What somebody is doing of their own right now, by key, or null. */
export function doingOf(id) {
  const w = seen(id);
  if (!w || heldNow(w.p)) return null;
  const p = w.p;
  if (!p.doing || (p.act ?? p.plan) !== p.doingOf) return null;
  return p.act || p.plan?.length || p.path.length || p.wait > 0 ? p.doing : null;
}
const stepsOf = (id, d) => marked(lifeKey(id, d.name), typeof d.steps === 'function' ? d.steps(lifeTools) : d.steps);
const inWindow = (at, t = env.time) => !at || (t >= at[0] && t < at[1]);
const openNow = (id, d) => inWindow(d.at) && (!d.days || d.days.includes(DAY)) && open(d.open, id);

/** The tour comes to look: at a ritual, and at whatever the player has never
 *  watched them do. Only while it is the director's choice (render/camera.js
 *  glance is refused while the camera rests on the IT floor). */
function lookHere(id, d, w) {
  const fresh = !LIFE.observed.has(lifeKey(id, d.name));
  if (!fresh && !d.ritual) return;
  const q = d.place && PLACES[d.place];
  hooks.glance?.({ floor: q?.floor ?? w.floor, x: q?.x ?? w.p.x, rare: fresh, lookHold: 9 });
}

function start(id, d, w) {
  if (!begin(id, `life:${d.name}`, stepsOf(id, d), w)) return false;
  LIFE.done[`${id}:${d.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, d.name, env.time]); if (LIFE.log.length > 400) LIFE.log.shift();
  lookHere(id, d, w);
  return true;
}

// ---------- what the everyday asks ----------
/** Somebody has nothing to do (hooks.lifeDeed, sim/everyday.js decide): one
 *  of their habits, or false and the everyday's menu decides. */
export function lifeDeed(id, w) {
  const life = LIVES[id];
  if (!LIFE.on || LIFE.jumping || !life?.habits || goingWants(id) || lifeDice() > (life.share ?? 0.55)) return false;
  const pool = life.habits.filter(h => openNow(id, h) && (!h.place || spotFree(h.place, id)) && (!h.floor || h.floor === w.floor));
  const h = pick(id, pool);
  return !!h && start(id, h, w);
}
/** By weight; what was done lately counts little, what the player has never
 *  watched a little more. */
/** In game minutes, the pause before a habit or a visit is likely again: the
 *  stage's own seconds run unevenly while it leaps and catches up. */
export const AGAIN = 60;
const lately = (id, d) => env.time - (LIFE.done[`${id}:${d.name}`] ?? -1e9) < (d.again ?? AGAIN);
// kept strictly: when everything open was done lately, the everyday's own
// menu decides (typing, the phone, a word with a neighbour). Only making it
// unlikely had Frau Elster at her adding machine three times in five minutes,
// the only habit left in the pool.
const damp = (id, d) => (lately(id, d) ? 0 : 1);
function pick(id, pool) {
  const weights = pool.map(h => {
    return (h.w ?? 1) * damp(id, h) * (LIFE.observed.has(lifeKey(id, h.name)) ? 1 : 1.5);
  });
  const sum = weights.reduce((s, x) => s + x, 0);
  if (!sum) return null;
  let r = lifeDice() * sum;
  for (let i = 0; i < pool.length; i++) if ((r -= weights[i]) <= 0) return pool[i];
  return null;
}

/** What brings somebody up to the IT floor (hooks.lifeVisits, sim/everyday.js
 *  bringSomebody), in the everyday's shape [name, weight, spot, steps]; null
 *  leaves it to the everyday's VISITS. A life's visits take the place of the
 *  everyday's, or with `addsVisits` come on top of them: the extras share
 *  the kitchen's three (KITCHEN) and keep them. */
export function lifeVisits(id, base = []) {
  const life = LIVES[id];
  if (!LIFE.on || LIFE.jumping || !life?.visits) return null;
  // what keeps them downstairs for now (Egon's visits wait out a high aggro)
  if (life.holdVisits && open(life.holdVisits, id)) return [];
  const own = life.visits.filter(v => openNow(id, v)).map(v => [v.name, () => (v.w ?? 1) * damp(id, v), v.place, () => { noteVisit(id, v); return stepsOf(id, v); }]);
  return life.addsVisits ? [...base, ...own] : own;
}
function noteVisit(id, v) {
  LIFE.done[`${id}:${v.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, v.name, env.time]); if (LIFE.log.length > 400) LIFE.log.shift();
}

/** When somebody comes and goes (hooks.daytime, sim/offstage.js daytimeOf).
 *  Asked every step, so it is worked out once a game minute. */
export function lifeDaytime(id) {
  if (!LIFE.on) return undefined;
  const t = Math.floor(env.time);
  if (t !== dayKey) {
    dayKey = t; dayTimes = {};
    for (const [who, life] of Object.entries(LIVES)) {
      const hit = life.daytime?.find(x => open(x.open, who));
      if (hit) dayTimes[who] = [hit.arrive ?? DAYTIME[who][0], hit.leave ?? DAYTIME[who][1]];
    }
  }
  return dayTimes[id];
}
/** The everyday's desk deeds somebody never does (hooks.lifeRefuses). */
export const lifeRefuses = (id, deed) => !!LIVES[id]?.refuses?.includes(deed);
/** What somebody drinks from at the desk (hooks.cupOf). */
export const cupOf = id => LIVES[id]?.cup;

// ---------- the times they keep ----------
/** The frame the player sees (src/embed.js stageFrame), never in a leap. */
export function tickLives(dt) {
  if (!LIFE.on) return;
  LIFE.clock += dt;
  // no lighting phase here: a ritual's window is its own, and people arrive
  // before the day's light and leave after it (Elster at 7:38, Gabi at 17:00)
  if (GALA.on || S.mode !== 'life' || env.clock !== 'game' || SCENE.id || HELD.power) return;
  for (const [id, life] of Object.entries(LIVES)) {
    for (const r of life.rituals ?? []) {
      const k = `${id}:${r.name}`;
      if (LIFE.done[k] !== undefined || LIFE.clock < (LIFE.next[k] ?? 0) || !openNow(id, r)) continue;
      LIFE.next[k] = LIFE.clock + spell(2, 5);
      const d = { ...r, ritual: true };
      if (r.where === 'og2') upToIt(id, d);
      else {
        const w = atLeisure(id);
        if (w && (!r.place || spotFree(r.place, id))) start(id, d, w);
      }
    }
  }
}
/** A ritual of somebody from another floor that is played on the IT floor:
 *  up by the lift or the stairs, and the IT floor's figure plays it
 *  (sim/everyday.js stepVisits). */
function upToIt(id, d) {
  const c = CH[id], p = HOUSE[id];
  if (!c || !p || !atLeisure(id) || p.floor === 'og2' || !(c.off && !c.act && nextCall(id) - env.time > 12)) return false;
  if (walkersOnFloor() + EVERY.visits.length >= WALKERS_MOST || (elevBroken() && !STAIR_PEOPLE.has(id))) return false;
  if (d.place && !spotFree(d.place, id)) return false;
  p.plan = [['hands', 'idle', null], ...goUp(p)];
  EVERY.visits.push({ id, a: [d.name, () => 1, d.place, () => stepsOf(id, d)], since: EVERY.clock });
  LIFE.done[`${id}:${d.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, d.name, env.time]);
  lookHere(id, d, { floor: p.floor, p });
  return true;
}

// ---------- what the player has watched ----------
/** Watched now: the game keeps it (engine_stage.stageObserved). */
export function observe(key) {
  if (LIFE.observed.has(key)) return false;
  LIFE.observed.add(key);
  return true;
}
/** Everything one person's life holds, for the game's notebook: the key and
 *  what kind of thing brings it (sim/unlock.js kindOf). */
export function bookOfLife(id) {
  const life = LIVES[id];
  if (!life) return [];
  return [...(life.rituals ?? []), ...(life.habits ?? []), ...(life.visits ?? [])]
    .filter(d => !d.quiet)
    .map(d => ({ key: lifeKey(id, d.name), kind: kindOf(d.open) }));
}
