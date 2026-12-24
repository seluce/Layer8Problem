import { emote, later } from './life.js';
import { clock, env, CH } from './state.js';
import { LIFT_A, STAIRWELL } from './places.js';
import { useStairs } from '../week/calendar.js';
import { SCHED } from './loop.js';
import { CAB, FI, HOUSE, housePerson } from './offstage.js';
import { beginMopping, resetMopping, stepMopping } from './mopping.js';
import { COMING, beginComing, comingSteps, endComing, stepComing } from './coming.js';

// Müller comes to work. Only in the game, where the boot lines and the morning
// screen stand in front of it: across the car park - by one of five ways and
// in the mood of the morning (sim/coming.js) - through the entrance, past
// Gabi, his card into the time clock, up, a coffee, his desk. The stage's
// clock waits at CLOCK_IN until he has stamped.
//
// He is two figures, as everybody is who works on the IT floor: the house's
// own as far as the lift (sim/offstage.js), the simulation's from its doors
// on. Up there his ordinary morning takes over, the first line of his ROUTINE
// - begun here, so it is struck from the day's list.
//
// Whoever goes on before he is there does not wait for him: settleArrival()
// plays the rest at once, in the dark of the cut.

export const CLOCK_IN = 480;          // 8:00, the game's first minute
export const COMES_AT = 478;          // where the stage's clock waits for him
/** Where the time clock hangs on the ground floor, and where he stands at it. */
export const TIME_CLOCK = { x: 302, y: 74, stand: [321, 119] };
const BY_THE_CAR = [744, 146], SAYS_HELLO = 470;

/** `minute` is the game's when the morning screen has come, and what the time
 *  clock then shows; `stamped` the stage's second at which it did, `refused`
 *  the one at which it would not have the card. */
export const ARRIVAL = { on: false, minute: null, stamped: null, refused: null, upstairs: false, stairs: false };
export function resetArrival() { Object.assign(ARRIVAL, { on: false, minute: null, stamped: null, refused: null, upstairs: false, stairs: false }); resetMopping(); endComing(); }

export function beginArrival() {
  const me = HOUSE.mueller;
  resetArrival();
  ARRIVAL.on = true;
  ARRIVAL.stairs = useStairs(CH.mueller);
  for (const list of [CAB.queue, CAB.riders]) for (let i = list.length - 1; i >= 0; i--) if (list[i].p === me) list.splice(i, 1);
  Object.assign(me, housePerson('mueller'), { x: BY_THE_CAR[0], y: BY_THE_CAR[1], visible: true, inCab: false, state: 'free', speed: 34, stairs: ARRIVAL.stairs });
  // without a day of the game's there is no way in to tell (sim/coming.js)
  const comes = COMING.way ? comingSteps([SAYS_HELLO, 133]) : [['walk', SAYS_HELLO, 133], ['do', sayHello]];
  if (COMING.way) beginComing(me);
  me.plan = [
    ...comes, ['walk', ...TIME_CLOCK.stand], ['face', -1],
    ['until', () => ARRIVAL.minute !== null, 120], ...(COMING.way ? CARD[COMING.card] : []), ['hands', 'reach'], ['wait', 0.5], ['do', stamp], ['wait', 0.9], ['hands', 'idle'],
    ['walk', ARRIVAL.stairs ? STAIRWELL : LIFT_A + 5, ARRIVAL.stairs ? 114 : 122], ['ride', 'og2'], ['hide', 'up']
  ];
  // and on three mornings of the week the cleaner is not quite done at the door
  beginMopping();
}
/** What comes before his card goes in. */
const CARD = {
  fine: [],
  // the wrong way round
  turned: [['hands', 'reach'], ['wait', 0.5], ['do', () => { ARRIVAL.refused = clock; }], ['wait', 0.5], ['hands', 'idle'], ['emote', '?'], ['wait', 0.9]],
  // not in this pocket, nor in that one
  pockets: [['hands', 'look'], ['wait', 0.6], ['hands', 'scratch'], ['emote', '?'], ['wait', 1], ['emote', '!'], ['hands', 'idle'], ['wait', 0.5]]
};
/** The morning screen has come, at this minute of the game's day. */
export function clockIn(minute = CLOCK_IN) { if (ARRIVAL.on) ARRIVAL.minute ??= minute; }

function sayHello(me) {
  const g = HOUSE.gabi;
  emote(me, '...', 1.6);
  if (!g.visible || g.floor !== 'eg' || Math.abs(g.x - me.x) > 110) return;
  g.dir = me.x < g.x ? -1 : 1;
  later(0.5, () => emote(g, 'note', 1.8));
}
function stamp() {
  ARRIVAL.stamped = clock;
  // the clock tells him how late it has got
  if (ARRIVAL.minute > CLOCK_IN + 10) emote(HOUSE.mueller, 'sweat', 1.8);
  if (!CAB.riders.length && CAB.open <= 0) CAB.to = FI('eg');
  env.target = Math.max(env.target, CLOCK_IN); env.ff = 1;
}

/** Every step of the simulation while he is on his way (hooks.everyday). */
export function stepArrival() {
  if (!ARRIVAL.on) return;
  const me = HOUSE.mueller, c = CH.mueller;
  stepMopping(me); stepComing();
  // the whole house comes in at this hour and one lift takes them one by one:
  // the player is watching this one, so he goes first
  const turn = CAB.queue.findIndex(q => q.p === me);
  if (turn > 0) CAB.queue.unshift(...CAB.queue.splice(turn, 1));
  if (!ARRIVAL.upstairs) {
    // the doors up there open as the cabin gets to them
    if (!(me.inCab || (me.state === 'stairs' && me.stairT < 0.3))) return;
    ARRIVAL.upstairs = true;
    const day = SCHED.find(s => s.c === c);
    day.i = Math.max(day.i, 1);
    day.list[0][1](c);
    return;
  }
  if (c.visible && !c.off && c.sit && !c.act) { me.stairs = false; ARRIVAL.on = false; endComing(); }
}
/** How far up the house he is, as a floor's index with the way between two:
 *  what the camera rides along with. */
export function arrivalFloor() {
  const me = HOUSE.mueller, from = FI('eg'), to = FI('og2');
  if (!ARRIVAL.upstairs && me.state !== 'stairs') return from;
  if (ARRIVAL.stairs) return me.state === 'stairs' ? from + (to - from) * Math.min(1, 1 - me.stairT / (2.2 * (from - to))) : to;
  return me.inCab ? Math.max(to, Math.min(from, CAB.pos)) : to;
}
/** The rest of the way at once: `step(seconds)` plays the stage on. The house
 *  goes on in steps of its own within it (sim/loop.js); in longer ones it takes
 *  half the time, which the cuts of the week's film are waiting for. */
export function settleArrival(step, secs = 0.05) {
  if (!ARRIVAL.on) return;
  clockIn();
  for (let t = 0; t < 300 && ARRIVAL.on; t += secs) step(secs);
}
