import { onFresh } from '../core/fresh.js';
import { DAY } from '../week/calendar.js';
import { CH, env } from './state.js';
import { HOUSE } from './offstage.js';
import { GALA } from './gala.js';
import { WEATHER, weatherHash } from './weather.js';
import { monthOfDay } from './season.js';

// The fly: on one summer day of three she has got in, and goes through the
// whole house in the course of it. She sits on Müller's screen and on his
// head, and is faster than he is; Frau Elster goes for her with a folder
// (lives/elster.js) and the cook with the ladle; the boss does not notice what
// sits on him, and Gabi does not say (lives/gabi.js). At the end of the afternoon she finds the open window by
// herself. In the game only (src/embed.js), drawn by render/fly.js.
//
// Which floor she is on is read off the clock, so a day taken up in the middle
// has her where she had got to. How she flies is the seconds the player sees.

/** Of so many summer days one has her. */
export const FLY_DAYS = 3;
const SUMMER = [6, 7, 8];
/** Her day: until which minute she is where. */
export const HER_DAY = [
  { until: 645, floor: 'og2' }, { until: 712, floor: 'og1' }, { until: 800, floor: 'eg' },
  { until: 880, floor: 'og5' }, { until: 984, floor: 'og2', leaves: 974 }
];
/** Where she comes in on a floor and goes out of it, and how much of it is hers. */
export const DOORS = { og2: { x: 470, y: 74, room: [540, 800] }, og1: { x: 470, y: 74, room: [640, 760] }, eg: { x: 330, y: 74, room: [40, 290] }, og5: { x: 540, y: 74, room: [640, 850] } };
/** Out through the IT office's window. */
export const WINDOW = { x: 801, y: 80 };
/** How high she flies (`least` and no lower), how fast (pixels a second), how long she sits. */
export const AIR = { top: 58, low: 104, least: 118, speed: 62, flees: 130, sits: [5, 11] };

/** Somebody at their place with nothing on the way: her seat is their head. */
const headOf = (group, id, floor) => () => { const p = group[id]; return p?.visible && !p.off && !p.path.length && (floor === 'og2' ? p === CH[id] : p.floor === floor && !p.inCab) && !p.wc ? [Math.round(p.x) + 1, Math.round(p.y) - (p.sit ? 32 : 36)] : null; };
const at = (x, y) => () => [x, y];
/** What she sits on, by floor. `who` and `does`: whoever minds, and what they
 *  do about it, once a day; `scare` in it is when she is off. */
const scare = ['do', () => startle()];
export const SEATS = {
  og2: [
    { id: 'screen', where: at(712, 95), who: 'mueller', does: [['hands', 'look', null], ['wait', 1.3], ['hands', 'push', null], ['wait', 0.2], scare, ['wait', 0.5], ['hands', 'look', null], ['wait', 0.9], ['emote', '...'], ['wait', 1.2]] },
    { id: 'mueller', where: headOf(CH, 'mueller', 'og2'), who: 'mueller', does: [['hands', 'idle', null], ['wait', 1.2], ['hands', 'scratch', null], ['wait', 0.2], scare, ['wait', 0.8], ['hands', 'idle', null], ['emote', 'anger'], ['wait', 1.3]] },
    { id: 'tickets', where: at(622, 56) },
    { id: 'kevin', where: headOf(CH, 'kevin', 'og2'), who: 'kevin', does: [['hands', 'idle', null], ['wait', 1.6], ['emote', '?'], ['wait', 1], ['hands', 'clap', null], ['wait', 0.25], scare, ['wait', 0.5], ['hands', 'idle', null], ['wait', 1]] },
    { id: 'cabinet', where: at(746, 86) }
  ],
  og1: [
    { id: 'binders', where: at(735, 82) },
    { id: 'desk', where: at(694, 114) },
    { id: 'elster', where: headOf(HOUSE, 'elster', 'og1') }
  ],
  eg: [
    { id: 'hood', where: at(66, 78) },
    { id: 'counter', where: at(96, 106), who: 'koch', does: [['hands', 'look', null], ['wait', 1], ['hands', 'point', 'ladle'], ['wait', 0.5], ['hands', 'cheer', 'ladle'], ['wait', 0.3], ['hands', 'push', 'ladle'], scare, ['wait', 0.6], ['emote', 'anger'], ['wait', 1.4], ['hands', 'idle', null]] },
    { id: 'table', where: at(214, 116) },
    { id: 'menu', where: at(240, 72) }
  ],
  og5: [
    { id: 'wichtig', where: headOf(HOUSE, 'wichtig', 'og5'), long: true },
    { id: 'tank', where: at(690, 84) },
    { id: 'flag', where: at(842, 108) }
  ]
};

/** `mode` null (not there), 'air' or 'sits'; `to` where she is on her way,
 *  `seat` what she makes for or sits on, `left` how long yet, `legs` how many
 *  turns through the air before the next seat; `n` counts what she has done,
 *  for the hash; `had` who has gone for her today; `out` she has gone. */
export const FLY = {};
export function resetFly() { Object.assign(FLY, { mode: null, floor: null, x: 0, y: 0, to: null, seat: null, left: 0, legs: 0, n: 0, t: 0, fast: 0, had: new Set(), out: false, hidden: false }); }
resetFly(); onFresh(resetFly);

export const flyDay = () => SUMMER.includes(monthOfDay()) && !WEATHER.fixed && !GALA.on && WEATHER.now !== 'rain' && weatherHash(`fly:${WEATHER.run}:${DAY}`) % FLY_DAYS === 0;
/** Which floor she is on by now; null before her day and after it. */
export function flyFloor() {
  if (FLY.out || !flyDay() || env.time < 484) return null;
  return HER_DAY.find(d => env.time < d.until)?.floor ?? null;
}
const leavesNow = () => { const d = HER_DAY.find(q => env.time < q.until); return !!d?.leaves && env.time >= d.leaves; };
/** Whether they sit (the cook stands) at their place to mind her. */
const minds = id => !!(id === 'koch' ? headOf(HOUSE, id, 'eg')() : CH[id].sit && headOf(CH, id, 'og2')());
const dice = n => weatherHash(`${FLY.n++}:wing:${DAY}:${WEATHER.run}`) % n;

function through(floor) {
  const { room: [a, b] } = DOORS[floor];
  FLY.to = [a + dice(b - a), AIR.top + dice(AIR.low - AIR.top)]; FLY.seat = null; FLY.mode = 'air';
}
function next() {
  const F = FLY;
  if (F.legs-- > 0) { through(F.floor); return; }
  // rather to somebody who has not had her yet than to an empty desk
  const free = SEATS[F.floor].filter(s => s !== F.last && s.where()), fresh = free.filter(s => s.who && !F.had.has(s.id) && minds(s.who));
  const from = fresh.length && dice(3) ? fresh : free, s = from[dice(Math.max(1, from.length))];
  if (!s) { F.legs = 1; through(F.floor); return; }
  Object.assign(F, { mode: 'air', seat: s, to: s.where() });
}
/** She is off, before the hand has come down. */
export function startle() {
  const F = FLY;
  if (!F.mode) return;
  F.last = F.seat; F.fast = 1.1; F.legs = 2; F.act = null;
  through(F.floor);
}
/** For whoever comes to see it: she makes for that head and stays there. */
export function flyTo(id) { const s = SEATS[FLY.floor]?.find(q => q.id === id); if (s?.where() && FLY.mode) Object.assign(FLY, { mode: 'air', seat: s, to: s.where(), legs: 0 }); }
export const flyOn = id => FLY.mode === 'sits' && FLY.seat?.id === id;

/** The frame the player sees. `act(id, name, steps)` has somebody do something
 *  at their place if they have nothing before them; `scene` while one is open:
 *  its text knows of no fly. */
export function tickFly(dt, { scene, act }) {
  const F = FLY, floor = flyFloor();
  F.hidden = !!scene;
  if (!floor) { F.mode = null; return; }
  if (scene) return;
  if (F.floor !== floor || !F.mode) { const d = DOORS[floor]; Object.assign(F, { floor, x: d.x, y: d.y, legs: 2, last: null }); through(floor); }
  F.t += dt; F.fast = Math.max(0, F.fast - dt);
  if (leavesNow() && F.to !== WINDOW.at) Object.assign(F, { mode: 'air', seat: null, to: WINDOW.at });
  if (F.mode === 'sits') {
    const s = F.seat, p = s.where();
    if (!p) { startle(); return; }
    [F.x, F.y] = p; F.left -= dt;
    if (F.left <= 0) { F.last = s; F.legs = 1 + dice(3); next(); return; }
    if (s.who && !F.had.has(s.id) && F.sat - F.left > 1.5 && act(s.who, 'fly', s.does)) { F.had.add(s.id); F.left = 12; }
    return;
  }
  // a seat may get up and go
  if (F.seat) { const p = F.seat.where(); if (!p) { F.seat = null; F.legs = 1; next(); } else F.to = p; }
  const dx = F.to[0] - F.x, dy = F.to[1] - F.y, d = Math.hypot(dx, dy), step = (F.fast > 0 ? AIR.flees : AIR.speed) * dt;
  if (d <= Math.max(2.5, step)) {
    if (F.to === WINDOW.at) { Object.assign(F, { mode: null, out: true }); return; }
    if (!F.seat) { next(); return; }
    [F.x, F.y] = F.to; Object.assign(F, { mode: 'sits', left: AIR.sits[0] + dice(AIR.sits[1] - AIR.sits[0] + 1) + (F.seat.long ? 14 : 0) }); F.sat = F.left;
    return;
  }
  // never straight: her line swings about where she is going, and comes to
  // rest on it only at the end
  const sway = Math.min(1, d / 26), a = Math.atan2(dy, dx) + (Math.sin(F.t * 6.1) * 1.1 + Math.sin(F.t * 10.7 + 1) * 0.7) * sway;
  F.x += Math.cos(a) * step; F.y = Math.max(AIR.top - 6, Math.min(AIR.least, F.y + Math.sin(a) * step));
}
WINDOW.at = [WINDOW.x, WINDOW.y];
/** Whether there is anything of her to see on a floor just now. */
export const flySeen = f => !!FLY.mode && !FLY.hidden && FLY.floor === f;
/** On her way out, with the window open for her. */
export const flyLeaves = () => flySeen('og2') && FLY.to === WINDOW.at;
/** Clicked on: off she goes. */
export function pokeFly() { if (!FLY.mode) return false; startle(); return true; }
/** The film shows the day as it was: without her. */
export function flyStill() { FLY.hidden = true; }
