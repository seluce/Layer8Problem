import { rng } from '../core/util.js';
import { hooks } from '../core/hooks.js';
import { phase } from './world.js';
import { BENCH, OUTSIDE, PLACES } from './places.js';
import { S, env } from './state.js';
import { AWAY, CAB, HOME, HOUSE, STANDS, goHome, homeDir, nextCall, onStream, planTo, stepHousePerson } from './offstage.js';
import { EVERY, atLeisure, begin, chatTogether, heldNow, stepsFor } from './everyday.js';
import { SCENE } from './scene.js';
import { GALA } from './gala.js';
import { momentNow } from './moments.js';
import { TODAY } from './guests.js';
import { WEATHER } from './weather.js';
import { snowLies } from './snow.js';
import { DAY } from '../week/calendar.js';

// What happens in the house while nobody needs it: the parcel van at the
// door, Gabi signing for it and stacking the parcels in her corner, Egon
// taking them round the floors, the boss putting on the green in his office,
// somebody's visitor at the desk.
//
// Like the everyday (sim/everyday.js) only the game switches it on, from the
// same hook (src/embed.js), so the recorded days and the director page never
// see it. It rolls dice of its own and starts nothing while a scene stands:
// the player sees it between two events and while looking around. What it
// has begun goes on through a scene on another floor; a scene on its floor
// winds it up in the cut that opens the scene (endGoingsOn), and a scene
// that takes one of the house's people takes them out of it, as it takes
// them out of everything (sim/scene.js holdInScene).
//
// Two clocks: its people, the van and the ball move in the steps of the
// simulation (stepGoings), so a leap of an answer's minutes carries them on
// in the dark; what begins and when is decided on the frames the player
// sees (tickGoings), so the van does not come and go inside a leap.
//
// Its own people - the parcel man, the visitors - walk on the house's legs
// (stepHousePerson) and ride its lift, on goDice, so the house's dice stay
// the house's. render/goings.js draws them, through hooks.goingItems.

export const GOINGS = { on: false, clock: 0, post: null, round: null, golf: null, visit: null, feed: null, pile: 0, corner: 0, dropped: [], next: {}, count: {}, log: [] };
let goDice = rng(1);
const spell = (a, b) => a + goDice() * (b - a);
const oneOf = list => list[Math.floor(goDice() * list.length)];

/** A figure of its own, shaped as the house's people are. */
export function goingFigure(look) {
  return { id: look, x: OUTSIDE.from, y: 132, floor: 'eg', dir: -1, pose: 'idle', path: [], walkT: 0, blinkAt: 2, blink: 0, talk: 0, talkTo: 0, red: 0, prop: null, visible: false,
    bob: 0, speed: 26, sit: false, lift: 0, emote: null, emoteT: 0, emoteAge: 1, emoteReal: false, plan: [], wait: 0, state: 'out', inCab: false, stairs: true };
}
export const POSTMAN = goingFigure('postman');
export const VISITOR = goingFigure('visitor');
const OWN = [POSTMAN, VISITOR];
/** Who of its own stands on a floor now, for the painter. */
export const goingPeople = () => OWN.filter(p => p.visible && p.state === 'free' && !p.inCab);

// ---------- the day ----------
/** How often in a day, between which minutes, and how many real seconds
 *  before the first and between two. */
export const GOING_DAY = {
  post: { most: 1, from: 545, to: 830, first: [25, 120], gap: [999, 999] },
  round: { most: 3, from: 480, to: 975, first: [20, 70], gap: [20, 70] },
  golf: { most: 2, from: 600, to: 990, first: [40, 200], gap: [180, 420] },
  visit: { most: 2, from: 570, to: 950, first: [60, 260], gap: [200, 480] },
  feed: { most: 1, from: 712, to: 800, first: [10, 90], gap: [999, 999] }
};
/** The longest any of them may take, in seconds, before it is wound up. */
export const GOING_MOST = 300;

// the game's day draws one seed for its own dice (sim/everyday.js), and the
// goings take theirs from it: a draw of their own from the page's dice would
// move every draw after it, and with them the day of every bench
export const goingSeed = everySeed => (everySeed ^ 0x2545f491) >>> 0;
export function resetGoings(seed = Math.floor(Math.random() * 2 ** 31)) {
  goDice = rng(seed);
  for (const p of OWN) offStage(p);
  Object.assign(GOINGS, { on: true, clock: 0, post: null, round: null, golf: null, visit: null, feed: null, pile: 0, corner: 0, dropped: [], next: {}, count: {}, log: [] });
  for (const [k, d] of Object.entries(GOING_DAY)) GOINGS.next[k] = spell(...d.first);
}
function offStage(p) {
  for (const list of [CAB.queue, CAB.riders]) for (let i = list.length - 1; i >= 0; i--) if (list[i].p === p) list.splice(i, 1);
  Object.assign(p, { visible: false, state: 'out', plan: [], path: [], wait: 0, inCab: false, talk: 0, talkTo: 0, emote: null, sit: false, pose: 'idle', prop: null });
}
const logGoing = what => { GOINGS.log.push([GOINGS.clock, what]); if (GOINGS.log.length > 200) GOINGS.log.shift(); };
const due = k => GOINGS.clock >= GOINGS.next[k] && (GOINGS.count[k] ?? 0) < GOING_DAY[k].most && env.time >= GOING_DAY[k].from && env.time <= GOING_DAY[k].to;
const done = k => { GOINGS.count[k] = (GOINGS.count[k] ?? 0) + 1; GOINGS.next[k] = GOINGS.clock + spell(...GOING_DAY[k].gap); logGoing(k); };
const later = (k, s) => { GOINGS.next[k] = GOINGS.clock + s; };
/** Whom a going waits for while it is due (sim/lives.js): a habit of theirs
 *  does not take them from their desk then. The house's days are rare and
 *  carry a story, a habit comes back within the hour. */
const WANTS = { post: 'gabi', visit: 'gabi', round: 'egon', feed: 'egon', golf: 'wichtig' };
export const goingWants = id => GOINGS.on && Object.entries(WANTS).some(([k, who]) => who === id && !GOINGS[k] && due(k) && (k !== 'round' || GOINGS.corner > 0));
/** At their own desk with nothing to do, and no call coming for them. */
// (and not while a ritual of their life that keeps them is close, the
// game's only: Egon's round of the floors, begun at 10:20, took him through
// the old admin's window at the workbench, sim/lives.js lifeKeeps)
export const atDesk = id => { const w = atLeisure(id); return w && !w.own && (w.p.sit || STANDS.has(id)) && !AWAY.has(id) && nextCall(id) - env.time > 40 && !hooks.lifeKeeps?.(id) ? w : null; };
const say = (p, s) => { p.talk = s; p.talkTo = EVERY.clock + s; };
/** Steps that only run while `ok` still holds; otherwise the plan ends there. */
const whileOk = ok => ['do', p => { if (!ok()) p.plan.length = 0; }];

// ---------- the parcel van ----------
// It backs up to the door, its rear to the entrance, and drives off forward.
export const VAN = { stop: 572, get from() { return OUTSIDE.van; }, y: 166, in: 5.5, out: 4.5 };
export const vanAt = v => {
  if (v.step === 'in') { const k = Math.min(1, v.t / VAN.in); return VAN.from + (VAN.stop - VAN.from) * (1 - (1 - k) ** 2); }
  if (v.step === 'out') { const k = Math.min(1, v.t / VAN.out); return VAN.stop + (VAN.from - VAN.stop) * k * k; }
  return VAN.stop;
};
/** Where he puts the parcels down, in front of the counter, and Gabi's corner
 *  beside the toilet door. */
export const PILE = { x: 440, y: 147 }, CORNER = { x: 316, y: 121 };
function beginPost(gabi) {
  const post = GOINGS.post = { since: GOINGS.clock, n: 2 + Math.floor(goDice() * 3), van: { step: 'in', t: 0, x: VAN.from }, atDesk: false, signed: false, left: false };
  // Gabi expects him: she stays at her desk until he holds out the clipboard
  begin('gabi', 'sign', [['until', () => post.atDesk || GOINGS.post !== post, 45], whileOk(() => GOINGS.post === post), ['face', 1], ['hands', 'reach', null], ['wait', 0.9],
    ['hands', 'write', 'pen'], ['wait', 2.2], ['do', () => { post.signed = true; }], ['hands', 'idle', null], ['wait', 1.4], ['hands', 'type', null]], gabi);
  logGoing('post:in');
}
/** The parcel man's way from the rear doors to the desk and back. */
function postSteps(post) {
  return [['walk', 540, 134], ['walk', PILE.x + 12, PILE.y - 1], ['face', -1], ['hands', 'reach', 'parcel'], ['wait', 0.7],
    ['do', p => { GOINGS.pile += post.n; p.prop = null; }], ['hands', 'show', 'clipboard'], ['do', () => { post.atDesk = true; }],
    ['until', () => post.signed || !HOUSE.gabi.plan.length, 24], ['hands', 'idle', null], ['emote', 'note'], ['hands', 'wave', null], ['do', p => say(p, 1.2)], ['wait', 1.2], ['hands', 'idle', null],
    ['walk', 540, 134], ['walk', VAN.stop - 6, 160], ['do', () => { post.left = true; }], ['hide', 'out']];
}
function stepPost(dt) {
  const post = GOINGS.post;
  if (!post) return;
  const v = post.van;
  v.t += dt;
  if (v.step === 'in' && v.t >= VAN.in) {
    Object.assign(v, { step: 'stand', t: 0 });
    Object.assign(POSTMAN, { floor: 'eg', x: VAN.stop - 6, y: 160, dir: -1, visible: true, state: 'free', prop: 'parcel', pose: 'idle', plan: postSteps(post), path: [], wait: 0.6 });
    hooks.glance?.({ floor: 'eg', x: 500, lookY: 112, lookZ: 1.7, lookHold: 14 });
  }
  if (v.step === 'stand' && post.left) Object.assign(v, { step: 'wait', t: 0 });
  if (v.step === 'wait' && v.t >= 1.2) Object.assign(v, { step: 'out', t: 0 });
  v.x = vanAt(v);
  if (v.step === 'out' && v.t >= VAN.out) { GOINGS.post = null; logGoing('post:out'); later('stack', spell(2, 6)); }
}
/** Gabi takes what lies before the desk to her corner. */
function stack() {
  const w = atDesk('gabi');
  if (!w || GOINGS.pile <= 0) return false;
  const n = GOINGS.pile;
  return begin('gabi', 'stack', [['stand'], ['at', PILE.x + 12, PILE.y + 1], ['face', -1], ['hands', 'reach', null], ['wait', 0.8], ['do', p => { GOINGS.pile = 0; p.prop = 'parcel'; }],
    ['at', CORNER.x + 14, CORNER.y + 4], ['face', -1], ['hands', 'reach', 'parcel'], ['wait', 0.8], ['do', p => { GOINGS.corner += n; p.prop = null; }], ['hands', 'idle', null], ['wait', 0.6], ['home']], w);
}

// ---------- Egon takes them round ----------
/** Where a parcel is put down beside a desk, and whose it is. */
export const DROPS = [
  { who: 'lena', floor: 'og1', x: 70, y: 137 }, { who: 'chantal', floor: 'og1', x: 168, y: 137 }, { who: 'markus', floor: 'og1', x: 824, y: 137 },
  { who: 'tobias', floor: 'og3', x: 130, y: 137 }, { who: 'clerk2', floor: 'og3', x: 574, y: 137 },
  { who: 'hrclerk', floor: 'og4', x: 108, y: 137 }, { who: 'wichtig', floor: 'og5', x: 168, y: 137 }
];
const FLOOR_UP = ['ug', 'eg', 'og1', 'og2', 'og3', 'og4', 'og5', 'roof'];
// a place on each floor to make for first (the everyday's `go` takes names of
// sim/places.js PLACES only), from where he walks to the desk
const ON_FLOOR = { og1: 'beanbag', og3: 'besideFreeDesk', og4: 'og4Plant', og5: 'og5Portrait' };
function beginRound() {
  const w = atLeisure('egon');
  if (!w || w.own || GOINGS.corner <= 0 || hooks.lifeKeeps?.('egon')) return false;
  const free = DROPS.filter(d => !GOINGS.dropped.some(o => o.who === d.who));
  if (!free.length) { GOINGS.corner = 0; return false; }
  const take = [];
  while (take.length < Math.min(GOINGS.corner, free.length)) take.push(oneOf(free.filter(x => !take.includes(x))));
  // floor by floor upwards, and home again
  take.sort((a, b) => FLOOR_UP.indexOf(a.floor) - FLOOR_UP.indexOf(b.floor) || a.x - b.x);
  const round = GOINGS.round = { since: GOINGS.clock, carry: 0, take };
  const steps = [['go', 'receptionDesk'], ['at', CORNER.x + 14, CORNER.y + 4], ['face', -1], ['hands', 'reach', null], ['wait', 0.8],
    ['do', p => { round.carry = take.length; GOINGS.corner -= take.length; p.prop = 'parcel'; }]];
  let here = 'eg';
  for (const d of take) {
    if (d.floor !== here) { steps.push(['go', ON_FLOOR[d.floor]]); here = d.floor; }
    steps.push(['at', d.x + 12, d.y + 1], ['face', -1], ['hands', 'reach', 'parcel'], ['wait', 0.7],
      ['do', p => { GOINGS.dropped.push(d); if (!--round.carry) p.prop = null; thanks(d.who); }], ['hands', 'idle'], ['wait', 0.4]);
  }
  steps.push(['do', () => { GOINGS.round = null; }], ['home']);
  return begin('egon', 'parcels', steps, w);
}
/** Whoever gets one and is at the desk looks up. */
function thanks(id) {
  const w = atDesk(id);
  if (w) begin(id, 'parcel', [['hands', 'idle', null], ['emote', oneOf(['heart', '!', '?', 'idea'])], ['wait', 1.6], ['hands', STANDS.has(id) ? 'idle' : 'type', null]], w);
}

// ---------- the boss on the green ----------
// From the mat's left end along its fifty pixels to the hole beside the flag
// (art/floors.js og5). A putt that misses stops short or rolls past and lies
// there until he picks it up on his way back to the desk.
export const GREEN = { tee: 812, ball: 824, end: 874, y: 135 };
export const golfHole = () => PLACES.ceoGolf.x + 7;
export const BALL_DRAG = 30;
/** His handicap, by weekday: how likely a putt goes in, and the third one.
 *  Monday hardly any, Friday nearly all of them. */
export const HANDICAP = [[0.12, 0.35], [0.24, 0.5], [0.34, 0.6], [0.48, 0.75], [0.9, 1]];
/** `how` for the rounds of his week (lives/wichtig.js): `film`, where no ball
 *  goes in and the third lies just short of the hole; `sure`, where the first
 *  one does; `win`, `miss` and `last`, the steps after a ball that went in,
 *  one that did not, and the third that did not. */
function newGolf(how = {}) {
  const golf = { since: GOINGS.clock, ball: null, lying: [], putts: 0, holed: false, ...how };
  golf.putt = () => [['hands', 'idle', 'putter'], ['wait', spell(0.8, 1.6)], ['hands', 'push', 'putter'], ['do', () => strike(golf)], ['wait', 0.35], ['hands', 'idle', 'putter'],
    ['until', () => !golf.ball || golf.ball.still, 7], ['do', p => afterPutt(golf, p)]];
  return golf;
}
/** Whether nothing rolls or lies on the green just now. */
export const greenFree = () => !GOINGS.golf && momentNow()?.[0].floor !== 'og5';
/** A round as steps for a deed of his: the green is his, `before` (a guest's
 *  putt waited for), and then his own. */
export function golfRound(how, before = []) {
  const golf = newGolf(how);
  return [['do', () => { golf.since = GOINGS.clock; GOINGS.golf = golf; }], ...before, ['at', GREEN.tee, 139], ['face', 1], ...golf.putt()];
}
/** A guest's putt on his round (Markus, Fridays): just short, every time. */
export const guestPutt = () => [['at', GREEN.tee, 139], ['face', 1], ['hands', 'idle', 'putter'], ['wait', spell(0.8, 1.6)], ['hands', 'push', 'putter'], ['do', () => strike(GOINGS.golf, true)], ['wait', 0.35],
  ['hands', 'idle', 'putter'], ['until', () => !GOINGS.golf?.ball || GOINGS.golf.ball.still, 7], ['do', () => { if (GOINGS.golf) GOINGS.golf.ball = null; }]];
function beginGolf() {
  const w = atDesk('wichtig');
  if (!w || w.p.floor !== 'og5' || !greenFree()) return false;
  const golf = newGolf();
  if (!begin('wichtig', 'minigolf', [['stand'], ['at', GREEN.tee, 139], ['face', 1], ...golf.putt()], w)) return false;
  GOINGS.golf = golf;
  return true;
}
function strike(golf, guest = false) {
  if (!golf || GOINGS.golf !== golf) return;
  if (!guest) golf.putts++;
  const [usual, third] = HANDICAP[DAY] ?? HANDICAP[2];
  const gap = golfHole() - GREEN.ball, short = guest || (golf.film && golf.putts === 3), r = short ? 0.1 : goDice(), sink = guest || golf.film ? 0 : golf.sure ? 1 : golf.putts === 3 ? third : usual;
  // how far it would roll on its own: into the hole, short of it, or past it
  const roll = r < sink ? gap + 3 : r < sink + 0.33 ? gap - spell(5, 12) : gap + spell(9, 16);
  golf.ball = { x: GREEN.ball, v: Math.sqrt(2 * BALL_DRAG * roll), still: false, into: r < sink };
}
function stepGolf(dt) {
  const golf = GOINGS.golf, b = golf?.ball;
  if (!b || b.still) return;
  b.x += b.v * dt; b.v -= BALL_DRAG * dt;
  if (b.into && b.x >= golfHole() - 0.5) { b.still = true; b.sunk = true; golf.holed = true; return; }
  if (b.x >= GREEN.end) { b.x = GREEN.end; b.v = 0; }
  if (b.v <= 0) { b.v = 0; b.still = true; golf.lying.push(b.x); }
}
function afterPutt(golf, p) {
  golf.ball = null;
  if (GOINGS.golf !== golf) return;
  const face = golf.holed ? ['cheer', 'heart'] : oneOf([['cross', 'anger'], ['scratch', '...'], ['cross', 'sweat']]);
  const again = !golf.holed && golf.putts < 3, own = golf.holed ? golf.win : again ? golf.miss : golf.last;
  const steps = own ? [...own] : [['hands', face[0], 'putter'], ['emote', face[1]], ['wait', golf.holed ? 1.8 : 1.2]];
  if (again) steps.push(...golf.putt());
  else {
    // the balls that missed are picked up on the way back
    for (const x of [...golf.lying].sort((a, b) => a - b)) steps.push(['at', Math.round(x) - 6, 139], ['face', 1], ['hands', 'reach', 'putter'], ['wait', 0.5], ['do', () => { golf.lying = golf.lying.filter(v => v !== x); }]);
    steps.push(['do', () => { if (GOINGS.golf === golf) GOINGS.golf = null; }], ['home']);
  }
  p.plan.unshift(...stepsFor('wichtig', false, 'og5', steps));
}

// ---------- a visitor ----------
// For somebody of the house at their desk on a floor of their own: Gabi
// rings upstairs, the visitor waits on the bench, the host comes down to
// fetch them, and they talk at the host's desk. The boss is visited by his
// son; everybody else by somebody nobody else knows.
export const HOSTS = ['lena', 'chantal', 'markus', 'elster', 'tobias', 'clerk2', 'hrclerk', 'torben', 'wichtig'];
/** The middle of the bench in the reception the visitor waits on (art/floors.js). */
export const VISIT_BENCH = 493;
export const VISITOR_LOOKS = [['visitor', 'flowers'], ['oma', 'cake'], ['visitor', 'bag'], ['friend', 'flowers'], ['friend', null]];
/** Who can be visited just now. The boss's visitor is his son, who may be
 *  up there today as it is (sim/guests.js junior). */
export const visitHosts = () => HOSTS.filter(id => !(id === 'wichtig' && TODAY.junior) && atDesk(id) && HOME[id] && PLACES[HOME[id]].floor !== 'og2');
function beginVisit(gabi) {
  const hosts = visitHosts();
  if (!hosts.length) return false;
  const host = oneOf(hosts), [look, gift] = host === 'wichtig' ? ['junior', null] : oneOf(VISITOR_LOOKS), seat = PLACES[HOME[host]];
  // beside the desk, or for the boss on the carpet before his, which he sits behind
  const stand = host === 'wichtig' ? { x: PLACES.ceoCarpet.x - 18, y: PLACES.ceoCarpet.y } : { x: seat.x - 24, y: seat.y + 4 };
  const v = GOINGS.visit = { since: GOINGS.clock, host, look, gift, step: 'desk', talk: null, stand, end: false };
  Object.assign(VISITOR, { id: look, floor: 'eg', x: OUTSIDE.from, y: 132, dir: -1, visible: true, state: 'free', prop: gift, pose: 'idle', sit: false, path: [], wait: 0,
    plan: [['walk', 540, 134], ['walk', 466, 138], ['face', -1], ['do', () => { v.step = 'ask'; }], ['until', () => v.step !== 'ask' && v.step !== 'asking', 30]] });
  // Gabi has a word with them, and rings upstairs
  begin('gabi', 'visitor', [['until', () => v.step !== 'desk' || v.end, 40], whileOk(() => !v.end), ['face', 1], ['until', () => v.talk?.over || v.end, 10],
    ['hands', 'call', null], ['do', p => say(p, 2.4)], ['wait', 2.6], ['hands', 'type', null], ['do', () => { if (v.step === 'asking') v.step = 'bench'; }]], gabi);
  // the host, until then at work, comes down for them
  begin(host, 'visitor', [['until', () => v.step === 'fetch' || v.end, 120], whileOk(() => !v.end), ['stand'], ['go', 'receptionDesk'], ['at', 474, 132], ['face', 1],
    ['do', p => { VISITOR.sit = false; VISITOR.pose = 'idle'; v.talk = chatTogether(p, VISITOR, spell(4, 7)); v.step = 'greet'; }],
    ['until', () => v.talk?.over || v.end, 12], ['home'], ['until', () => v.step === 'there' || v.end, 90], whileOk(() => !v.end), ['face', -1],
    ['do', p => { v.talk = chatTogether(p, VISITOR, spell(12, 22)); }], ['until', () => v.talk?.over || v.end, 30],
    ...(gift ? [['hands', 'show', gift], ['emote', 'heart'], ['wait', 1.8]] : []), ['hands', 'wave', null], ['do', p => say(p, 1)], ['wait', 1.2], ['do', () => { v.step = 'bye'; }],
    ['hands', STANDS.has(host) ? 'idle' : 'type', null], ['face', homeDir(host)]], atDesk(host));
  logGoing(`visit:${host}`);
  return true;
}
function stepVisit() {
  const v = GOINGS.visit;
  if (!v) return;
  if (v.step === 'ask') {
    v.step = 'asking';
    const g = HOUSE.gabi;
    v.talk = g.visible && g.floor === 'eg' && !heldNow(g) ? chatTogether(VISITOR, g, spell(3, 5), { look: false }) : null;
    if (!v.talk) v.step = 'bench';
    return;
  }
  if (v.step === 'bench') {
    v.step = 'waits';
    VISITOR.plan = [['walk', VISIT_BENCH, BENCH.sit], ['pose', 'idle', v.gift, 1, true], ['do', () => { if (v.step === 'waits') v.step = 'fetch'; }]];
    return;
  }
  if (v.step === 'greet' && v.talk?.over) {
    v.step = 'up';
    VISITOR.sit = false;
    VISITOR.plan = [...planTo(VISITOR, HOME[v.host]).slice(0, -1), ['walk', v.stand.x, v.stand.y], ['face', 1], ['do', () => { v.step = 'there'; }]];
    return;
  }
  if (v.step === 'bye' || v.end) leave(v);
}
function leave(v) {
  if (v.step === 'gone') return;
  v.step = 'gone'; v.end = true;
  VISITOR.sit = false; VISITOR.prop = null; VISITOR.talk = 0;
  VISITOR.plan = [['wait', 0.6], ...(VISITOR.floor === 'eg' ? [] : planTo(VISITOR, 'entrance').slice(0, -1)), ['walk', 540, 134], ['walk', OUTSIDE.to, 132], ['do', () => { GOINGS.visit = null; }], ['hide', 'out']];
}

// ---------- Egon and the pigeons ----------
// Egon has no table in the canteen (sim/offstage.js LUNCH has no line for
// him): at noon he takes his sandwich up to the roof, sits down on the
// smokers' bench, and the crusts go to the pigeons. They come in from the
// sky with the first handful, walk from crumb to crumb and peck, and once
// he has gone and nothing is left they fly off again. Not in the rain: the
// one thing of the goings that reads the sky (sim/weather.js), and it reads
// it only to stay indoors.
/** Where he sits, how many birds come, the share of days he stays in anyway,
 *  how long he eats first, how many handfuls and the seconds between them,
 *  and the stretch of deck in front of the bench the crumbs land on. */
export const FEED = { bench: { x: 409, y: BENCH.sit }, birds: [3, 5], skips: 0.2, eat: [5, 8], throws: [3, 5], gap: [4, 8], area: [366, 402, 134, 146] };
/** A pigeon's ways: walking pace, a peck, a look round; how high and how far
 *  off it flies in from and away to - out of the picture, which looks up to
 *  the sign on the roof (src/embed.js ROOF_SKY) - and the seconds without a
 *  crumb before it gives up. */
export const BIRD = { walk: 9, peck: [0.7, 1.4], look: [0.8, 2.4], high: 160, fly: [1.8, 2.6], away: [100, 160], idle: 12 };
const FEEDS = 'feeds';
function beginFeed() {
  const w = atLeisure('egon');
  if (!w || w.own || hooks.lifeKeeps?.('egon')) return false;
  // not in the rain, and not on a bench under the snow
  if (WEATHER.now === 'rain' || snowLies() || goDice() < FEED.skips) return 'skip';
  const feed = GOINGS.feed = { since: GOINGS.clock, crumbs: [], birds: [], n: FEED.birds[0] + Math.floor(goDice() * (FEED.birds[1] - FEED.birds[0] + 1)), thrown: 0, seated: false, landed: false, leaving: false, left: false, lastCrumb: 0 };
  const throws = FEED.throws[0] + Math.floor(goDice() * (FEED.throws[1] - FEED.throws[0] + 1));
  // the mark stays in his plan until he gets up again (feeding below)
  const mine = ['do', () => {}, FEEDS];
  const steps = [['go', 'smokers'], ['at', FEED.bench.x, FEED.bench.y], ['pose', 'idle', 'bread', -1, true], ['do', () => { feed.seated = true; }],
    ['hands', 'drink', 'bread'], ['wait', spell(...FEED.eat)]];
  for (let i = 0; i < throws; i++) steps.push(['hands', 'reach', 'bread'], ['do', () => throwCrumbs(feed)], ['wait', 0.7], ['hands', i ? 'drink' : 'idle', 'bread'], ['wait', spell(...FEED.gap)]);
  steps.push(['hands', 'idle', null], ['emote', 'heart'], ['wait', 1.4], mine, ['do', () => leaveBench(feed)], ['home']);
  if (!begin('egon', 'pigeons', steps, w)) { GOINGS.feed = null; return false; }
  return true;
}
/** Whether Egon is still on his way to the bench or on it: the mark is the
 *  step before he gets up, so it is in his plan until then. */
const feeding = p => p.plan.some(st => st[2] === FEEDS);
function throwCrumbs(feed) {
  if (GOINGS.feed !== feed) return;
  const [x0, x1, y0, y1] = FEED.area;
  for (let i = 2 + Math.floor(goDice() * 2); i > 0; i--) feed.crumbs.push({ x: Math.round(spell(x0, x1)), y: Math.round(spell(y0, y1)) });
  feed.thrown++; feed.lastCrumb = GOINGS.clock;
  // the first handful brings them; a late one comes with the third
  if (feed.thrown === 1) { let at = 0.4; for (let i = 0; i < feed.n; i++) { flyIn(feed, at); at += spell(0.5, 2.5); } }
  if (feed.thrown === 3) flyIn(feed, spell(0.5, 2));
}
function flyIn(feed, after) {
  const [x0, x1, y0, y1] = FEED.area, side = goDice() < 0.5 ? -1 : 1, x = spell(x0, x1), y = spell(y0, y1);
  feed.birds.push({ st: 'in', t: -after, dur: spell(...BIRD.fly), fx: x + side * spell(...BIRD.away), tx: x, x, y, up: BIRD.high, dir: -side, aim: null, wait: 0 });
}
/** He gets up: whoever pecks right at his feet hops off a little. */
function leaveBench(feed) {
  if (GOINGS.feed !== feed || feed.leaving) return;
  feed.leaving = true;
  for (const b of feed.birds) if (b.st !== 'in' && b.st !== 'off' && Math.abs(b.x - FEED.bench.x) < 22) Object.assign(b, { st: 'hop', t: 0, fx: b.x, tx: b.x - 12, dir: -1 });
}
const nearest = (b, crumbs) => crumbs.reduce((m, c) => (!m || Math.hypot(c.x - b.x, c.y - b.y) < Math.hypot(m.x - b.x, m.y - b.y) ? c : m), null);
function stepFeed(dt) {
  const feed = GOINGS.feed;
  if (!feed) return;
  for (const b of feed.birds) {
    b.t += dt;
    if (b.t < 0) continue;
    if (b.st === 'in') {
      const k = Math.min(1, b.t / b.dur);
      b.x = b.fx + (b.tx - b.fx) * k; b.up = BIRD.high * (1 - k) ** 1.6;
      if (k >= 1) {
        Object.assign(b, { st: 'walk', t: 0, up: 0 });
        if (!feed.landed) { feed.landed = true; hooks.glance?.({ floor: 'roof', x: FEED.bench.x - 18, lookY: 104, lookZ: 1.7, lookHold: 12 }); }
      }
    } else if (b.st === 'hop') {
      const k = Math.min(1, b.t / 0.5);
      b.x = b.fx + (b.tx - b.fx) * k; b.up = 6 * 4 * k * (1 - k);
      if (k >= 1) Object.assign(b, { st: 'look', t: 0, up: 0, wait: spell(...BIRD.look) });
    } else if (b.st === 'walk') {
      // to the nearest crumb, from the side it comes from: its beak reaches five pixels ahead
      if (!b.aim || !feed.crumbs.includes(b.aim)) { b.aim = nearest(b, feed.crumbs); if (b.aim) b.side = b.aim.x >= b.x ? 1 : -1; }
      if (!b.aim) { Object.assign(b, { st: 'look', t: 0, wait: spell(...BIRD.look) }); continue; }
      const dx = b.aim.x - b.side * 5 - b.x, dy = b.aim.y - b.y, d = Math.hypot(dx, dy), s = BIRD.walk * dt;
      if (Math.abs(dx) > 0.5) b.dir = dx > 0 ? 1 : -1;
      if (d <= s) Object.assign(b, { x: b.aim.x - b.side * 5, y: b.aim.y, dir: b.side, st: 'peck', t: 0, wait: spell(...BIRD.peck) });
      else { b.x += dx / d * s; b.y += dy / d * s; }
    } else if (b.st === 'peck') {
      if ((b.wait -= dt) > 0) continue;
      feed.crumbs = feed.crumbs.filter(c => c !== b.aim);
      Object.assign(b, { st: 'walk', t: 0, aim: null });
    } else if (b.st === 'look') {
      if ((b.wait -= dt) > 0) continue;
      if (feed.crumbs.length) { b.st = 'walk'; continue; }
      // nothing left: once he has gone, or nobody has thrown anything for a while, off they go
      if (feed.leaving || GOINGS.clock - feed.lastCrumb > BIRD.idle) { const side = goDice() < 0.5 ? -1 : 1; Object.assign(b, { st: 'off', t: 0, fx: b.x, tx: b.x + side * spell(...BIRD.away), dir: side, dur: spell(...BIRD.fly) }); continue; }
      Object.assign(b, { dir: goDice() < 0.5 ? -1 : 1, wait: spell(...BIRD.look) });
    } else if (b.st === 'off') {
      const k = Math.min(1, b.t / b.dur);
      b.x = b.fx + (b.tx - b.fx) * k; b.up = BIRD.high * k ** 1.3;
      if (k >= 1) b.gone = true;
    }
  }
  feed.birds = feed.birds.filter(b => !b.gone);
  const egon = HOUSE.egon;
  if (feed.leaving && (egon.floor !== 'roof' || !egon.visible || heldNow(egon))) feed.left = true;
  if (feed.left && !feed.birds.length) { GOINGS.feed = null; logGoing('feed:end'); }
}
/** Egon, by a scene on the roof: home at once if he is up there, and back
 *  down to his seat if he is still on the stairs or on his way to them. */
function egonOff() {
  const p = HOUSE.egon, seat = PLACES[HOME.egon];
  if (heldNow(p)) return;
  if (p.floor === 'roof' && p.visible) { Object.assign(p, { floor: seat.floor, x: seat.x, y: seat.y, sit: !STANDS.has('egon'), dir: 1, pose: STANDS.has('egon') ? 'idle' : 'type', prop: null, plan: [], path: [], wait: 0 }); return; }
  if (!feeding(p)) return;
  if (p.state === 'stairs' && p.stairTo === 'roof') { p.stairTo = seat.floor; p.plan = goHome({ id: 'egon', floor: seat.floor }); }
  else { p.path = []; p.prop = null; p.plan = goHome(p); }
}

// ---------- the scene has the last word ----------
/** A scene opens on this floor: what of this stands there is wound up in
 *  the cut. Whoever of the house the scene did not take sits back down. */
export function endGoingsOn(floor) {
  if (floor === 'eg' && GOINGS.post) { offStage(POSTMAN); GOINGS.post = null; }
  const v = GOINGS.visit;
  if (v && VISITOR.state !== 'out' && VISITOR.floor === floor) { v.end = true; v.step = 'gone'; offStage(VISITOR); GOINGS.visit = null; }
  if (floor === 'roof' && GOINGS.feed) { GOINGS.feed = null; egonOff(); }
  if (floor === 'og5' && GOINGS.golf) {
    GOINGS.golf = null;
    const p = HOUSE.wichtig, seat = PLACES.ceoSeat;
    if (!heldNow(p) && p.visible && p.floor === 'og5') Object.assign(p, { x: seat.x, y: seat.y, sit: true, dir: homeDir(p.id), pose: 'type', prop: null, plan: [], path: [], wait: 0 });
  }
}
/** The day is over, or the gala begins: nobody of its own stays. */
export function endGoings() {
  for (const p of OWN) offStage(p);
  if (GOINGS.visit) GOINGS.visit.end = true;
  Object.assign(GOINGS, { on: false, post: null, round: null, golf: null, visit: null, feed: null });
}
/** Whoever it relied on was taken by a scene, or it has run too long. */
function windUp() {
  const v = GOINGS.visit;
  if (v && !v.end && (GOINGS.clock - v.since > GOING_MOST || (['fetch', 'greet', 'up', 'there'].includes(v.step) && !HOUSE[v.host].plan.length))) leave(v);
  if (GOINGS.golf && !HOUSE.wichtig.plan.length) GOINGS.golf = null;
  if (GOINGS.round && (GOINGS.clock - GOINGS.round.since > GOING_MOST || !HOUSE.egon.plan.length)) GOINGS.round = null;
  if (GOINGS.post && GOINGS.clock - GOINGS.post.since > GOING_MOST) { offStage(POSTMAN); GOINGS.post = null; }
  const feed = GOINGS.feed;
  if (feed && !feed.leaving && (GOINGS.clock - feed.since > GOING_MOST || heldNow(HOUSE.egon) || !feeding(HOUSE.egon))) leaveBench(feed);
}

/** The step, from the everyday's hook (src/embed.js). */
export function stepGoings(dt) {
  if (GALA.on) { if (GOINGS.post || GOINGS.visit || GOINGS.feed || OWN.some(p => p.state !== 'out')) endGoings(); return; }
  for (const p of OWN) if (p.state !== 'out') {
    onStream(goDice, () => stepHousePerson(p, dt));
    if (p.talkTo && EVERY.clock >= p.talkTo) { p.talk = 0; p.talkTo = 0; }
  }
  stepPost(dt); stepGolf(dt); stepVisit(); stepFeed(dt); windUp();
}
/** The frame the player sees (src/embed.js stageFrame): the clock that
 *  decides, and what begins. */
export function tickGoings(dt) {
  if (!GOINGS.on) return;
  GOINGS.clock += dt;
  if (GALA.on || S.mode !== 'life' || env.clock !== 'game' || SCENE.id || phase(env.time) !== 'day') return;
  // one thing begins at a time, and only while no scene stands
  if (GOINGS.pile > 0 && !GOINGS.post && GOINGS.next.stack === undefined) later('stack', spell(3, 8));
  if (GOINGS.pile > 0 && !GOINGS.post && GOINGS.clock >= GOINGS.next.stack) { if (stack()) delete GOINGS.next.stack; else later('stack', spell(4, 10)); return; }
  if (due('post') && !GOINGS.post) { const g = atDesk('gabi'); if (g) { beginPost(g); done('post'); } else later('post', spell(15, 40)); return; }
  if (due('round') && !GOINGS.round && GOINGS.corner > 0) { if (beginRound()) done('round'); else later('round', spell(10, 25)); return; }
  if (due('feed') && !GOINGS.feed) { if (beginFeed()) done('feed'); else later('feed', spell(10, 25)); return; }
  if (due('golf') && !GOINGS.golf) { if (beginGolf()) done('golf'); else later('golf', spell(20, 60)); return; }
  if (due('visit') && !GOINGS.visit && VISITOR.state === 'out') { const g = atDesk('gabi'); if (g && beginVisit(g)) done('visit'); else later('visit', spell(30, 90)); }
}
