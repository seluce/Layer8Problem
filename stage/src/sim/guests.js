import { hooks } from '../core/hooks.js';
import { onFresh } from '../core/fresh.js';
import { rng } from '../core/util.js';
import { WW } from './world.js';
import { BENCH, CANTEEN_SEATS, LIFT_A, OUTSIDE, PLACES, placeNamed, roomAt } from './places.js';
import { CH, PEOPLE, env } from './state.js';
import { inFront } from './ways.js';
import { DAY, has } from '../week/calendar.js';
import { marksOn } from '../traces/marks.js';
import { HOUSE, freeChair, housePeople, offTheLift, onStream, planTo, stepHousePerson, takeChair } from './offstage.js';
import { WALKERS, inScene } from './walkons.js';
import { GALA } from './gala.js';
import { blocks, outOfOrderStop } from './broken.js';

// The walk-ons' own days. A text brings the courier, the cleaning man or
// Jörg in his sandals on for one scene (sim/walkons.js); here they have the
// rest of their day, so that the house is not empty of them until a text
// needs one: the courier at reception at ten, Bernd at the microwave at
// noon, Herr Blaschke at the fuse box on Tuesdays and Thursdays.
//
// Where each of them is comes from the texts: who they are, which
// department, where Müller meets them. It is one figure per person: a scene
// that wants somebody takes them from wherever their round has them, and
// lets them go again when it closes (takeGuest, releaseGuest).
//
// Like the house (sim/offstage.js) none of this touches the simulation. The
// guests walk on the house's legs and ride its lift, but on a stream of
// their own, so the house's people do the same with them as without them;
// tools/bench/guests.test.mjs holds both.

// ---------- the table ----------
// A stop is [place, minutes, pose, prop, { dx, dy, dir, sit, emote, talk, smokes }]:
// stand `minutes` at `place` (moved by dx, dy), with the hands in `pose`;
// `smokes` takes the hand to the mouth every few seconds (PUFF).
// A round is { at, days, stops }: from the minute `at` on, the stops in turn.
// A guest with a `home` is of the house: in at `in`, at home between the
// rounds, out at `out` (null: stays the evening). A guest without one comes
// in from the car park for every round and leaves after it.
// `days` are weekdays from 0, Monday; `carries` is in the hand all day.
// `told`: comes only once a condition of sim/unlock.js holds, in the game
// alone (sim/lives.js planGuests); the table's days know nothing of them.
export const MON = 0, TUE = 1, WED = 2, THU = 3, FRI = 4;
export const roundAt = (minute, ...stops) => ({ at: minute, stops });
export const onDays = (weekdays, r) => ({ ...r, days: weekdays });

/** From the anteroom's place by the bench onto its seat (sim/places.js BENCH). */
const ON_ANTE_BENCH = BENCH.sit - placeNamed('anteBench').y;
export const ROUNDS = {
  // ----- from outside: one thing, and out again -----
  courier: { rounds: [
    roundAt(585, ['receptionDesk', 6, 'show', 'box', { dx: 50, dy: -6, dir: -1, emote: 'note' }]),
    onDays([TUE, THU], roundAt(842, ['receptionDesk', 3, 'show', 'box', { dx: 50, dy: -6, dir: -1 }], ['itDoorIn', 6, 'show', 'box', { dx: 6, emote: '?' }]))] },
  technician: { carries: 'driver', rounds: [
    onDays([WED], roundAt(548, ['cooler', 14, 'tinker', null, { dx: -13, dir: 1 }])),
    onDays([FRI], roundAt(505, ['oldCopier', 12, 'tinker', null, { dx: 22, dy: 3, dir: -1, emote: '?' }]))] },
  auditor: { carries: 'clipboard', days: [THU], rounds: [
    roundAt(628, ['meetingTable', 18, 'write', 'clipboard', { dx: 36, dy: -4, dir: -1 }], ['serverDoor', 8, 'inspect', 'clipboard', { dx: -8, emote: 'note' }])] },
  consultant: { carries: 'laptop', rounds: [
    onDays([MON], roundAt(563, ['waiting', 5, 'look', 'laptop'], ['anteBench', 8, 'look', 'laptop', { sit: true, dy: ON_ANTE_BENCH }], ['ceoCarpet', 14, 'point', null, { dx: -20, talk: true }])),
    onDays([WED], roundAt(843, ['anteBench', 6, 'look', 'laptop', { sit: true, dy: ON_ANTE_BENCH }], ['ceoCarpet', 12, 'show', 'laptop', { dx: -20, talk: true }]))] },
  vendor: { carries: 'folder', days: [TUE], rounds: [
    roundAt(818, ['waiting', 20, 'look', 'folder', { emote: '...' }], ['receptionDesk', 4, 'show', 'folder', { dx: -46, dy: -6, dir: 1, talk: true }])] },
  kowalski: { rounds: [
    onDays([MON], roundAt(490, ['coffee', 9, 'show', 'card', { dx: 22, dir: -1, talk: true }])),
    onDays([FRI], roundAt(932, ['coffee', 6, 'inspect', null, { dx: 22, dir: -1, emote: 'note' }]))] },
  security: { days: [WED], rounds: [
    roundAt(903, ['barrier', 6, 'inspect', null, { dx: -96, dir: 1 }], ['serverDoor', 7, 'selfie', null, { dx: -10 }])] },
  oldadmin: { days: [FRI], rounds: [
    roundAt(636, ['racks', 12, 'look', null, { dx: -22, dy: 6, emote: 'heart' }], ['workbench', 8, 'idle', null, { dx: 40, dy: 6, talk: true }])] },
  blaschke: { carries: 'clipboard', rounds: [
    onDays([TUE, THU], roundAt(495, ['fuseBox', 9, 'inspect', 'clipboard', { dy: 4, emote: 'note' }], ['roofHvac', 9, 'inspect', 'clipboard', { dy: 2 }])),
    onDays([MON], roundAt(888, ['barrier', 6, 'inspect', 'clipboard', { dx: -96, dir: 1 }]))] },
  cleaner: { carries: 'bucket', rounds: [
    roundAt(1000, ['canteenTable2', 5, 'wash', null, { dx: -30 }], ['bin', 5, 'wash', null, { dx: -8 }], ['ctrB', 4, 'wash'], ['itDoorIn', 4, 'wash', null, { dx: 14 }])] },

  // ----- of the house: a place, and errands from it -----
  // the third floor is being renovated, Monday to Thursday
  carpenter: { days: [MON, TUE, WED, THU], in: 486, out: 925, home: ['renovation', 'tinker', null, { dx: 16, dir: 1 }], rounds: [
    roundAt(738, ['canteenTable2', 16, 'idle', 'mug', { dx: 24, dy: -1, sit: true, dir: -1 }]),
    // Egon is at his bench for it then (lives/egon.js real_wood): at ten he
    // is up at the IT floor's lamp
    onDays([TUE], roundAt(828, ['workbench', 9, 'show', 'hammer', { dx: 36, dy: 6, talk: true }]))] },
  // the night shift comes when the others go
  nightshift: { in: 1088, out: null, home: ['rackFront', 'type', null, { dx: 10, dir: -1 }], rounds: [] },
  sarah: { in: 468, out: 1002, home: ['hrCabinet', 'inspect', 'folder', { dx: 18, dy: 4, dir: -1 }], rounds: [
    roundAt(584, ['coffee', 7, 'drink', 'mug', { dx: -24, dy: 3, dir: 1 }]),
    roundAt(812, ['councilTable', 8, 'show', 'folder', { dx: 28, dy: -2, dir: -1, talk: true }])] },
  dpo: { carries: 'clipboard', in: 500, out: 985, home: ['councilTable', 'write', 'clipboard', { dx: -20, dy: 0, sit: true, dir: 1 }], rounds: [
    onDays([MON, WED, FRI], roundAt(842, ['serverDoor', 6, 'write', 'clipboard', { dx: -8, emote: 'sweat' }])),
    onDays([TUE], roundAt(655, ['board', 5, 'inspect', 'clipboard', { dx: 2, dy: 27, emote: '!' }]))] },
  // HR's 'Cleaner' sits outside its door on Thursdays and walks the IT floor once
  fixer: { days: [THU], in: 610, out: 1010, home: ['og4Plant', 'cross', null, { dx: -16, sit: true, dir: 1 }], rounds: [
    roundAt(952, ['ctrA', 3, 'look', null, { dy: 13 }], ['ctrB', 4, 'look', null, { emote: '...' }])] },
  vicechef: { in: 505, out: 1030, home: ['anteDesk', 'type', null, { sit: true, dir: 1 }], rounds: [
    roundAt(604, ['coffee', 5, 'drink', 'mug', { dx: 27, dy: 4, dir: -1, emote: 'sweat' }]),
    onDays([WED], roundAt(926, ['archiveShelves', 7, 'reach', null, { dy: 4, emote: 'sweat' }]))] },
  graete: { in: 474, out: 978, home: ['openSeat3', 'type', null, { sit: true, dir: 1 }], rounds: [
    roundAt(636, ['cooler', 7, 'drink', null, { dx: 14, dir: -1, talk: true }]),
    roundAt(872, ['hrCabinet', 6, 'idle', null, { dx: 40, dy: 6, dir: -1, talk: true }])] },
  joerg: { in: 512, out: 1004, home: ['eastSeat2', 'type', null, { sit: true, dir: 1 }], rounds: [
    roundAt(578, ['coffee', 5, 'drink', 'mug', { dx: -36, dy: 6, dir: 1 }], ['itDoorIn', 4, 'look', 'mug', { dx: -4, dir: 1, emote: '?' }]),
    onDays([MON, WED, FRI], roundAt(904, ['racks', 6, 'inspect', null, { dx: 30, dy: 6 }]))] },
  student: { in: 548, out: 880, home: ['oldCopier', 'inspect', 'paper', { dy: 5 }], rounds: [
    roundAt(742, ['canteenTable1', 14, 'idle', 'mug', { dx: -22, dy: -1, sit: true, dir: 1 }])] },
  hipster: { carries: 'can', in: 562, out: 1012, home: ['beanbag', 'idle', 'can', { dy: 0, sit: true, dir: -1 }], rounds: [
    roundAt(676, ['fridge', 4, 'reach', null, { dx: 10 }]),
    roundAt(900, ['chantalSeat', 6, 'show', 'can', { dx: 58, dy: 2, dir: -1, talk: true }])] },
  // the new intern fetches the coffee: she draws two by mistake
  intern: { in: 520, out: 968, home: ['chantalSeat', 'write', 'paper', { dx: -38, dy: -2, dir: -1 }], rounds: [
    roundAt(545, ['coffee', 5, 'inspect', null, { dx: 34, dy: 7, dir: -1 }]),
    roundAt(805, ['coffee', 5, 'inspect', null, { dx: 34, dy: 7, dir: -1, emote: 'idea' }])] },
  // the new man in controlling has no desk yet
  newbie: { in: 494, out: 1008, home: ['meetingTable', 'write', 'paper', { dx: -30, dy: -1, sit: true, dir: 1 }], rounds: [
    roundAt(530, ['coffee', 6, 'look', null, { dx: -30, dy: 8, dir: 1, emote: '?' }]),
    roundAt(770, ['files', 6, 'look', null, { dx: -18, dy: 8, emote: '?' }])] },
  // Frau Elster's two in accounts. Up to the operator's look (18.12.2026)
  // one reached into the shelf and the other drank from his mug for eight
  // hours, with one errand each: now they work the day round her.
  sonntag: { in: 462, out: 972, home: ['files', 'inspect', 'folder', { dx: 4, dy: 4 }], rounds: [
    roundAt(540, ['elsterSeat', 6, 'show', 'folder', { dx: 24, dy: 6, dir: -1, talk: true }]),
    roundAt(622, ['coffee', 6, 'inspect', null, { dx: 24, dy: 2, dir: -1, emote: '?' }]),
    roundAt(770, ['markusPrinter', 5, 'inspect', 'paper', { dx: -24, dy: 4, dir: 1 }]),
    roundAt(860, ['meetingScreen', 7, 'look', 'folder', { dx: 26, dy: 10, dir: -1 }])] },
  holger: { in: 476, out: 990, home: ['files', 'idle', 'mug', { dx: -38, dy: 10, dir: -1 }], rounds: [
    roundAt(560, ['markusPrinter', 4, 'inspect', null, { dx: -24, dy: 4, dir: 1 }]),
    roundAt(645, ['coffee', 6, 'drink', 'mug', { dx: -28, dy: 6, dir: 1 }]),
    // first in the canteen, on the stroke
    roundAt(688, ['canteenTable1', 22, 'idle', null, { dx: 24, dy: -1, sit: true, dir: -1, eats: 'hotdog', hails: true }]),
    roundAt(800, ['markusSeat', 7, 'show', 'paper', { dx: -26, dy: 6, dir: 1, talk: true }]),
    // before her filing (lives/elster.js)
    roundAt(864, ['elsterSeat', 6, 'show', 'paper', { dx: 24, dy: 6, dir: -1, talk: true }])] },
  // reported to HR (srv_bernd_1), he is walked out and does not come back
  bernd: { goneAfter: 'path_bernd_snitch', in: 498, out: 1000, home: ['markusPrinter', 'look', 'paper', { dx: -8, dy: 8, dir: 1 }], rounds: [
    // smokes on the roof with Jürgen, mid-morning and mid-afternoon
    roundAt(612, ['smokers', 9, 'idle', 'cigarette', { dx: -8, dir: 1, smokes: true, with: 'juergen' }]),
    // the one who warms fish in the microwave
    roundAt(716, ['micro', 9, 'inspect', null, { dx: 8, emote: 'heart' }]),
    roundAt(905, ['smokers', 9, 'idle', 'cigarette', { dx: -8, dir: 1, smokes: true, with: 'juergen' }])] },
  juergen: { carries: 'mug', in: 520, out: 1015, home: ['og1.corridor', 'idle', 'mug', { dx: -12, dir: 1 }], rounds: [
    roundAt(552, ['coffee', 10, 'drink', 'mug', { dx: -4, dy: 2, dir: 1, talk: true }]),
    roundAt(616, ['smokers', 9, 'idle', 'cigarette', { dx: 10, dir: -1, smokes: true, with: 'bernd', talk: true }]),
    roundAt(828, ['counter', 7, 'drink', 'mug', { dx: 30, dy: 6, dir: -1, talk: true }]),
    roundAt(909, ['smokers', 9, 'idle', 'cigarette', { dx: 10, dir: -1, smokes: true, with: 'bernd', talk: true }])] },
  logistics: { carries: 'clipboard', in: 440, out: 1000, home: ['parking', 'write', 'clipboard', { dx: 43, dy: -2, dir: 1 }], rounds: [
    // never to the barrier itself: it stands at the picture's edge, and
    // whoever turns round there seems to have forgotten why they came
    roundAt(475, ['parkingCeo', 7, 'point', null, { dx: 52, dy: -2, dir: -1 }]),
    roundAt(790, ['receptionDesk', 6, 'show', 'clipboard', { dx: 50, dy: -4, dir: -1, emote: 'sweat' }])] },
  // the boss's son waits on the bench outside the office until Papa is done,
  // since the player has met him there (sq_wc_fall_3). Not on Wednesday,
  // which is the golf club's (lives/wichtig.js), nor on the gala's Friday
  junior: { told: { seen: ['sq_wc_fall_3'] }, days: [MON, TUE, THU], in: 868, out: 1020, home: ['anteBench', 'look', 'phone', { dx: 14, dy: ON_ANTE_BENCH, sit: true, dir: 1 }], rounds: [] }
};
export const GUEST_IDS = Object.keys(ROUNDS);
/** Who waits for the lift even for a floor or two: those with their hands
 *  full. Everybody else takes the stairs where the house's own would (three
 *  floors at most), or the one cab would be theirs all day and the people of
 *  the house would stand before it. */
export const GUEST_LIFT = new Set(['courier', 'cleaner']);
// a round that could not start within this many minutes is left out
export const TOO_LATE = 50;

// ---------- the day ----------
export let guestRng = rng(0x6E57);
/** What each guest has before them today: { in, out, home, tasks, i }. */
export const TODAY = {};
// the IT floor's stairs door stands open for a guest for this long (render/live.js)
export const GUEST_DOORS = { stairs: 0 };

export const guestFigure = id => WALKERS[id];
export const allGuests = () => GUEST_IDS.map(guestFigure);
export const someMinutes = span => Math.round((guestRng() - 0.5) * span);

export function resetGuests() {
  guestRng = rng(0x6E57 + DAY * 7919);
  GUEST_DOORS.stairs = 0;
  for (const id of Object.keys(TODAY)) delete TODAY[id];
  for (const id of GUEST_IDS) {
    const r = ROUNDS[id], g = guestFigure(id);
    Object.assign(g, { round: false, state: 'out', plan: [], path: [], wait: 0, visible: true, inCab: false, sit: false, pose: 'idle', prop: null, talk: 0, emote: null,
      aside: false, stairs: !GUEST_LIFT.has(id), homeIs: null, behind: null });
    // no die either: the day is the same without them
    if (r.told) continue;
    const late = someMinutes(8);
    if (r.days && !r.days.includes(DAY)) continue;
    const tasks = r.rounds.filter(v => !v.days || v.days.includes(DAY)).map(v => ({ at: v.at + someMinutes(8), stops: v.stops })).sort((a, b) => a.at - b.at);
    if (!r.home && !tasks.length) continue;
    TODAY[id] = { in: r.home ? r.in + late : null, out: r.home ? r.out : null, home: r.home || null, tasks, i: 0 };
  }
}

// ---------- plans, in the house's own steps ----------
/** The steps to one stop, from `floor`: there, the hands, the wait. */
export function stopSteps(g, floor, [place, minutes, pose = 'idle', inHand = null, o = {}], stay = false) {
  const carries = ROUNDS[g.walkOn].carries || null;
  const steps = wayTo(g, floor, place);
  if (o.sit && !stay && CANTEEN.has(place)) { steps.pop(); return [...steps, ['do', q => q.plan.unshift(...tableSteps(q, place, minutes, inHand, o))]]; }
  const last = steps[steps.length - 1];
  steps[steps.length - 1] = ['walk', last[1] + (o.dx || 0), last[2] + (o.dy || 0)];
  // in the hand on the way already: the courier's parcel
  steps.unshift(['pose', 'idle', inHand || carries]);
  const held = inHand || carries, dir = o.dir || 0, drinks = pose === 'drink';
  // the sixth: at a stop on their feet they may still take a step aside (stepBeside)
  const arrive = ['pose', drinks ? 'idle' : pose, held, dir, !!o.sit, !stay && !o.sit];
  if (stay) { steps.push(arrive); if (o.emote) steps.push(['emote', o.emote]); return steps; }
  // a mug is drunk from in sips, as a cigarette is smoked
  const spent = o.smokes || drinks ? puffs(minutes, drinks ? 'idle' : pose, held, dir) : [['wait', minutes]];
  // at the machine or the cooler they talk to whoever stands there, if anybody does
  const says = !o.talk ? [] : ANYBODY.has(place) ? onlyIf(q => company(q), [['say', minutes]]) : [['say', minutes]];
  const there = [...(o.emote ? [['emote', o.emote]] : []), ...says, ...spent];
  if (o.with) steps.push(['pose', 'idle', held, dir, false, true], ...together(o.with, held, dir), 
    // one talks, then the other, and nobody to himself
    ...onlyIf(() => besides(o.with, place), [o.talk ? ['say', minutes * 0.55] : ['do', q => { q.later = minutes * 0.55; }]]), ...puffs(minutes * 0.6, pose, held, dir),
    ...onlyIf(q => q.later > 0 && besides(o.with, place), [['do', q => { q.later = 0; }], ['say', minutes * 0.35]]), ...puffs(minutes * 0.4, pose, held, dir));
  // something shown and told to somebody: to them, and not to their chair
  else if (o.talk && STOP_FOR[place]) steps.push(['pose', 'idle', held, dir, false, true], ['do', q => { q.missed = !besides(STOP_FOR[place], place); }],
    ...onlyIf(q => !q.missed, [['pose', drinks ? 'idle' : pose, held, dir, false], ...there]),
    ...onlyIf(q => q.missed, [['hands', 'look'], ['wait', 1.6], ['emote', '?'], ['wait', 0.8], ['hands', 'shrug'], ['wait', 1.2]]));
  else steps.push(arrive, ...there);
  steps.push(['pose', 'idle', carries]);
  return steps;
}
/** Whose desk or counter a stop is, for the stops with something to tell. */
export const STOP_FOR = { markusSeat: 'markus', elsterSeat: 'elster', chantalSeat: 'chantal', councilTable: 'dpo', workbench: 'egon', receptionDesk: 'gabi', ceoCarpet: 'wichtig', counter: 'koch' };
const ANYBODY = new Set(['coffee', 'cooler', 'hrCabinet']);
/** Whether anybody stands or sits near this guest just now. */
export const company = g => [...(g.floor === 'og2' ? PEOPLE.filter(c => c.visible && !c.inElev && c.kind !== 'pet') : housePeople().filter(p => p.visible && p.floor === g.floor)),
  ...Object.values(WALKERS).filter(o => o !== g && o.visible && (o.round || o.on) && o.floor === g.floor)].some(o => !o.path.length && Math.abs(o.x - g.x) < NEAR_THEM);
/** Whether somebody - of the house, or another guest - is at a place just now
 *  and not walking. */
export const NEAR_THEM = 62;
export function besides(id, place) {
  const at = PLACES[place], up = CH[id]?.visible && !CH[id].off && !CH[id].inElev ? CH[id] : null, o = WALKERS[id];
  if (at.floor === 'og2' && up) return !up.path.length && Math.abs(up.x - at.x) < NEAR_THEM;
  const p = HOUSE[id] ?? (o && (o.round || o.on) ? o : null);
  return !!p && p.visible !== false && p.floor === at.floor && !p.path.length && Math.abs(p.x - at.x) < NEAR_THEM;
}
/** Steps played only if `cond` holds when they come up, or stepped over. */
const onlyIf = (cond, steps) => {
  const end = ['do', () => {}];
  return [['do', q => { if (!cond(q)) { const i = q.plan.indexOf(end); if (i >= 0) q.plan.splice(0, i + 1); } }], ...steps, end];
};
/** Two who mean to stand together: the first smokes until the other has come
 *  or WAITS_FOR minutes of the game's clock have passed. A stay is counted in
 *  stage seconds, a game minute is six of them while the player watches, and
 *  the four minutes between Bernd and Jürgen were longer than either's. */
export const WAITS_FOR = 18;
function together(other, held, dir) {
  let by = null;
  const on = q => {
    by ??= env.time + WAITS_FOR;
    const comes = TODAY[other] && (WALKERS[other].round || env.time < (TODAY[other].in ?? 0));
    if (comes && env.time < by && !besides(other, 'smokers')) q.plan.unshift(...puffs(2.4, 'idle', held, dir), ['do', on]);
  };
  return [['do', on]];
}
/** The canteen's tables a round sits down at: there the nearest free chair,
 *  chosen as they come in (sim/offstage.js takeChair), and with none free the
 *  mug on their feet at the menu board. */
const CANTEEN = new Set(['canteenTable1', 'canteenTable2']);
function tableSteps(g, place, minutes, inHand, o) {
  const i = takeChair(g, PLACES[place].x + (o.dx || 0), minutes), eats = o.eats || inHand || 'mug';
  if (i === null) { const b = PLACES.menuBoard; return [['walk', b.x, b.y], ['pose', 'idle', eats, 1, false, true], ...puffs(minutes / 2, 'idle', eats, 1), ['pose', 'idle', ROUNDS[g.walkOn].carries || null]]; }
  const [x, y, dir] = CANTEEN_SEATS[i];
  const hail = o.hails ? [['hands', 'wave'], ['say', 1.2], ['wait', 1.6], ['hands', 'idle']] : [];
  // exactly onto the chair, unless a scene has put them aside on the way (guestsAside)
  const onto = q => { if (Math.abs(q.x - x) < 4 && Math.abs(q.y - y) < 4) Object.assign(q, { x, y }); };
  return [['walk', x, y], ['do', onto], ['pose', 'idle', eats, dir, true], ...hail, ...puffs(minutes, 'idle', eats, dir, true),
    ['do', q => freeChair(q, i)], ['pose', 'idle', ROUNDS[g.walkOn].carries || null]];
}
/** A drag on the cigarette or a sip, and how long between two, in seconds: the
 *  stop's minutes are spent between them, not added. */
export const PUFF = { drag: 0.7, between: [1.6, 2.1, 2.6] };
export function puffs(minutes, pose, inHand, dir, sit = false) {
  const out = [];
  for (let left = minutes, i = 0; left > 0; i++) {
    const a = Math.min(left, PUFF.between[i % PUFF.between.length]);
    out.push(['wait', a]); left -= a;
    if (left <= 0) break;
    const d = Math.min(left, PUFF.drag);
    out.push(['pose', 'drink', inHand, dir, sit], ['wait', d], ['pose', pose, inHand, dir, sit]); left -= d;
  }
  return out;
}
/** The way to a place, in the house's steps; before the lift each guest
 *  waits on a spot of their own, so that six of them are not one. */
export function wayTo(g, floor, place) {
  const k = GUEST_IDS.indexOf(g.walkOn);
  return planTo({ id: g.id, floor, stairs: g.stairs }, place).map(st => (st[0] === 'walk' && st[1] === LIFT_A + 5 ? ['walk', st[1] + (k % 5 - 2) * 6, st[2] + (k % 3) * 3] : st));
}
export const leaveSteps = (g, floor) => wayTo(g, floor, 'entrance').concat([['walk', OUTSIDE.to, 132], ['hide', 'out']]);
/** A round from where the guest is: its stops, then home again or out. In
 *  the game a guest's own life may add something after one of the stops
 *  (hooks.guestRound, sim/lives.js): `{ after, steps }`, `after` the stop's
 *  index or -1 for before the first, `steps` in the words of deedSteps. */
export function roundSteps(g, task, home) {
  const steps = [], sign = hooks.guestRound?.(g, task) ?? null;
  // a sign that goes where something is out of order is left out (sim/broken.js)
  const own = sign && !sign.steps.some(st => st[0] === 'go' && blocks(st[1])) ? sign : null;
  let floor = g.floor;
  g.missed = false;
  const add = () => { const [more, to] = deedSteps(g, floor, own.steps); steps.push(...more, ['pose', 'idle', ROUNDS[g.walkOn].carries || null]); floor = to; };
  if (own?.after < 0) add();
  task.stops.forEach((stop, k) => {
    const at = outOfOrderStop(stop);
    steps.push(...stopSteps(g, floor, at)); floor = placeNamed(at[0]).floor;
    if (own && own.after === k) { const from = steps.length; add(); if (at[4]?.talk && STOP_FOR[at[0]]) { const more = steps.splice(from); steps.push(...onlyIf(q => !q.missed, more)); } }
  });
  steps.push(...(home ? homeSteps(g, floor, home) : leaveSteps(g, floor)));
  return steps;
}

/** A guest's own deed (src/lives/guests.js) in the house's steps, from
 *  `floor`; and the floor it ends on. The words are those of a life:
 *    ['go', place, dx, dy]  there, by the guest's own way (wayTo)
 *    ['at', x, y]           a step on the floor they are on
 *    ['hands', pose, prop]  the hands, and what is in them (undefined: kept)
 *    ['sit', pose, prop, dir] / ['stand']
 *    ['smoke', minutes, dir]
 *    ['say', s]             talking, and standing still while they do
 *    ['face', dir], ['wait', s], ['emote', e], ['do', f]
 *  What they carry all day is in the hand on the way. */
export function deedSteps(g, floor, list) {
  const carries = ROUNDS[g.walkOn].carries || null, out = [];
  let prop = carries;
  for (const st of list) {
    const [k, a, b, c] = st;
    if (k === 'go') {
      const way = wayTo(g, floor, a), last = way[way.length - 1];
      way[way.length - 1] = ['walk', last[1] + (b || 0), last[2] + (c || 0)];
      out.push(['pose', 'idle', prop, 0, false], ...way);
      floor = placeNamed(a).floor;
    } else if (k === 'at') out.push(['walk', a, b]);
    else if (k === 'hands') { if (b !== undefined) prop = b; out.push(['hands', a, b]); }
    else if (k === 'sit') { if (b !== undefined) prop = b; out.push(['pose', a, prop, c || 0, true]); }
    else if (k === 'stand') out.push(['pose', 'idle', prop, 0, false]);
    else if (k === 'smoke') { prop = 'cigarette'; out.push(['hands', 'idle', prop], ...puffs(a, 'idle', prop, b || 0)); }
    // the talk runs beside the steps (stepGuests): they stand while they talk
    else if (k === 'say') out.push(st, ['wait', a]);
    else out.push(st);
  }
  return [out, floor];
}
export const homeStop = ([place, pose, inHand, o]) => [place, 0, pose, inHand, o];
/** Where a guest of the house is at home right now: the stop a trace line
 *  keeps them at (src/traces/marks.js `waits`, read by stepGuests every
 *  step), or their own place. */
export const homeOf = (g, d) => (d?.home && g.waits) || d?.home || null;
/** The steps home, and which home they lead to. */
export function homeSteps(g, floor, home) { g.homeIs = home; return stopSteps(g, floor, homeStop(home), true); }

export function comeIn(g) {
  Object.assign(g, { floor: 'eg', x: OUTSIDE.from, y: 132, dir: -1, visible: true, state: 'free', round: true, sit: false, pose: 'idle', prop: ROUNDS[g.walkOn].carries || null,
    path: [], plan: [], wait: 0, inCab: false, emote: null, talk: 0, behind: null });
}
export function vanish(g) { offTheLift(g); Object.assign(g, { round: false, state: 'out', plan: [], path: [], wait: 0, visible: true, talk: 0, emote: null, sit: false, pose: 'idle', prop: null, aside: false, behind: null }); }

/** Shown out of the house by an answer (sim/scene.js showOut): to the door
 *  from where the scene leaves them, both at once, so the step between them
 *  stays and whoever stands nearer the door leads. The one shown out is gone
 *  for the rest of the day; the guard has his own day after. */
export function leaveHouse(g, gone) {
  offTheLift(g);
  if (gone) delete TODAY[g.walkOn];
  Object.assign(g, { round: true, state: 'free', sit: false, talk: 0, emote: null, emoteReal: false, prop: null, path: [], wait: 0, aside: false, behind: null });
  g.plan = leaveSteps(g, g.floor);
}
/** How near the one behind comes before he waits a moment. */
export const OUT_STEP = 12;
/** The two of leaveHouse: the one further from where both go first walks
 *  behind the other and keeps the step. Each on a lane of his own, the one
 *  behind cut a corner into the other whenever the dice fell that way - at
 *  the turn to the door the one ahead goes down eight pixels and nothing on. */
export function walkOutTogether(a, b) {
  const first = a.plan[0], far = w => (first?.[0] === 'walk' ? Math.hypot(w.x - first[1], w.y - first[2]) : 0);
  const [ahead, after] = far(a) <= far(b) ? [a, b] : [b, a];
  after.behind = ahead;
}
/** Whether the one behind is too near the one ahead to take a step now. */
export function keepsStep(g) {
  const o = g.behind;
  return !!o && o.round && o.visible && g.visible && o.state === 'free' && g.state === 'free' && o.floor === g.floor && Math.hypot(o.x - g.x, o.y - g.y) < OUT_STEP;
}

// ---------- one guest, one tick ----------
export function thinkGuest(g) {
  const d = TODAY[g.walkOn], t = env.time;
  // shown out on an earlier day of the week: the day has no place for him
  const gone = ROUNDS[g.walkOn].goneAfter;
  if (d && gone && has(gone)) { delete TODAY[g.walkOn]; return; }
  if (!d || g.on || g.state === 'lift' || g.state === 'stairs' || g.plan.length || g.path.length || g.wait > 0) return;
  // a round whose time has gone by is left out (a day that was skipped through)
  while (d.i < d.tasks.length && t - d.tasks[d.i].at > TOO_LATE) d.i++;
  const task = d.i < d.tasks.length && t >= d.tasks[d.i].at ? d.tasks[d.i] : null;
  if (g.state === 'out') {
    if (d.home) {
      if (t < d.in || (d.out !== null && t >= d.out)) return;
      comeIn(g);
      g.plan = homeSteps(g, 'eg', homeOf(g, d));
    } else if (task) { d.i++; comeIn(g); g.plan = roundSteps(g, task, null); }
    return;
  }
  // in the house, and nothing to do at this moment
  if (!d.home) { g.plan = leaveSteps(g, g.floor); return; }
  if (d.out !== null && t >= d.out) { Object.assign(g, { sit: false, pose: 'idle' }); g.plan = leaveSteps(g, g.floor); return; }
  if (task) { d.i++; g.plan = roundSteps(g, task, homeOf(g, d)); return; }
  // a line keeps them somewhere else, or lets them go back to their own place
  const home = homeOf(g, d);
  if (g.homeIs !== home) { Object.assign(g, { sit: false, pose: 'idle' }); g.plan = homeSteps(g, g.floor, home); }
}

/** The guests' tick, wired like the house's (hooks.guests). */
export function stepGuests(dt) {
  if (GUEST_DOORS.stairs > 0) GUEST_DOORS.stairs = Math.max(0, GUEST_DOORS.stairs - dt);
  const waits = {};
  for (const m of marksOn()) if (m.waits) waits[m.who] = m.waits;
  for (const g of allGuests()) g.waits = waits[g.walkOn] || null;
  for (const g of allGuests()) {
    if (g.on) continue;                                   // a scene has them
    // the evening of the gala is the house's own: nobody mops through it
    if (GALA.on) { if (g.round) vanish(g); continue; }
    if (g.state === 'out' && g.round) g.round = false;    // gone through the door
    thinkGuest(g);
    if (!g.round) continue;
    // a step of their own before the house's: who talks at a stop
    if (g.state === 'free' && !g.path.length && g.wait <= 0 && g.plan[0]?.[0] === 'say') g.talk = g.plan.shift()[1];
    if (g.talk > 0) g.talk = Math.max(0, g.talk - dt);
    const was = g.state, from = g.floor, waited = g.wait > 0, onTheWay = g.path.length > 0, upNext = g.plan[0];
    // walked out together: the one behind waits while he is a step from the other
    if (!keepsStep(g)) onStream(guestRng, () => stepHousePerson(g, dt));
    // arrived at a stop where somebody stands already (the house took the stop's
    // pose in the same step): a step to the side first, then the pose again
    if (onTheWay && !g.path.length && upNext?.[0] === 'pose' && upNext[5] && g.plan[0] !== upNext) {
      upNext[5] = false; stepBeside(g, upNext[3]);
      if (g.path.length) { g.pose = 'idle'; g.plan.unshift(upNext); }
    }
    // a stop begins: worth a look, if nothing else is (render/camera.js)
    if (!waited && g.wait > 0 && !g.missed) { if (g.floor === 'og2') hooks.offer?.(g.x, 1, '', null); else hooks.glance?.(g); }
    if (was !== g.state && (was === 'stairs' ? g.floor : g.state === 'stairs' ? from : null) === 'og2') GUEST_DOORS.stairs = 1.2;
  }
}

// ---------- elbow room ----------
/** How near is in somebody, and how far to the side to try instead. */
export const ELBOW_X = 13, ELBOW_Y = 7, ELBOW_STEPS = [16, 30, -16, -30, 44, -44];
/** Whether somebody stands at this x on the guest's floor: the simulation's
 *  people (read here, never written), the house's and the other guests. Who
 *  only walks past is not in the way. */
export const standingNear = (g, x) => [...(g.floor === 'og2' ? PEOPLE.filter(c => c.visible && !c.inElev) : []), ...housePeople().filter(p => p.visible && p.floor === g.floor),
  ...allGuests().filter(o => o !== g && o.visible && (o.round || o.on) && o.floor === g.floor)].some(o => !o.path.length && Math.abs(o.x - x) < ELBOW_X && Math.abs(o.y - g.y) < ELBOW_Y);
/** Arrived where somebody stands already: a step to the side instead of into
 *  them, away from what the stop looks at, and inside the room. */
export function stepBeside(g, facing) {
  if (!standingNear(g, g.x)) return;
  const away = -(facing || 1), room = roomAt(g.floor, g.x);
  const x = ELBOW_STEPS.map(k => g.x + k * away).find(v => v > 14 && v < WW - 14 && roomAt(g.floor, v) === room && !standingNear(g, v));
  if (x != null) g.path = [{ x, y: g.y }];
}

// ---------- the scene has the last word ----------
/** A scene wants this walk-on: out of the lift, off their round, theirs. */
export function takeGuest(g) {
  if (!g || !inScene(g.walkOn)) return;
  offTheLift(g);
  Object.assign(g, { state: 'scene', plan: [], path: [], wait: 0, visible: true, talk: 0, prop: null, aside: false });
}
/** The scene is over: who was on a round goes home from where it left them,
 *  or out of the house; who it brought on from nowhere is gone with it. */
export function releaseGuest(g) {
  if (!g || !inScene(g.walkOn)) return;
  const d = TODAY[g.walkOn];
  Object.assign(g, { sit: false, talk: 0, emote: null, emoteReal: false, plan: [], path: [], wait: 0 });
  if (!g.round || !d || GALA.on) { g.round = false; g.state = 'out'; return; }
  g.state = 'free';
  g.prop = ROUNDS[g.walkOn].carries || null;
  g.plan = d.home && (d.out === null || env.time < d.out) ? homeSteps(g, g.floor, homeOf(g, d)) : leaveSteps(g, g.floor);
}
/** Whoever on a round stands where the scene needs the floor steps aside,
 *  inside the room and in front of the furniture there, and looks on. */
export const ASIDE_X = 14, ASIDE_Y = 9, ASIDE_STEP = 20, ASIDE_CLEAR = 16;
export function guestsAside(spots, floor) {
  for (const g of allGuests()) {
    if (!g.round || g.on || !g.visible || g.floor !== floor) continue;
    const s = spots.find(q => Math.abs(q.x - g.x) < ASIDE_X && Math.abs(q.y - g.y) < ASIDE_Y);
    if (!s) continue;
    const side = g.x >= s.x ? 1 : -1, room = roomAt(floor, g.x);
    const free = x => x > 14 && x < WW - 14 && roomAt(floor, x) === room && !spots.some(q => Math.abs(q.x - x) < ASIDE_CLEAR);
    const x = [1, -1, 2, -2, 3, -3, 4, -4].map(k => s.x + k * side * ASIDE_STEP).find(free) ?? s.x + side * ASIDE_STEP;
    Object.assign(g, { sit: false, pose: 'idle', path: [{ x, y: inFront(floor, x, g.y + 3) }], wait: Math.max(g.wait, 4), aside: true });
    // the chair they were on the way to is not where they stand now: what the
    // plan has seated is done on their feet until it leads somewhere again
    const on = g.plan.findIndex(s => s[0] === 'walk' || s[0] === 'ride');
    g.plan = g.plan.map((s, i) => (s[0] === 'pose' && s[4] && (on < 0 || i < on) ? [...s.slice(0, 4), false, ...s.slice(5)] : s));
  }
}
/** After the scene: who stepped aside at their own place goes back to it. */
export function guestsBack() {
  for (const g of allGuests()) {
    if (!g.aside) continue;
    g.aside = false;
    const d = TODAY[g.walkOn];
    if (d?.home && g.round && !g.on && g.state === 'free' && !g.plan.length) g.plan = homeSteps(g, g.floor, homeOf(g, d));
  }
}

/** Who is at a stop of a round away from the IT floor, for the camera's
 *  look into the house: not who sits at their own place all day. */
export const guestsAtStops = () => allGuests().filter(g => g.round && !g.on && g.visible && g.floor !== 'og2' && g.wait > 0 && !g.path.length);
/** Who of them is in this room: the camera and the lamps ask. */
export const guestsIn = (floor, room) => allGuests().filter(g => g.round && !g.on && g.visible && g.floor === floor && roomAt(floor, g.x) === room);
onFresh(() => { for (const id of Object.keys(TODAY)) delete TODAY[id]; GUEST_DOORS.stairs = 0; });
