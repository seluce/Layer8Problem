import { hooks } from '../core/hooks.js';
import { rng } from '../core/util.js';
import { PLACES } from './places.js';
import { CH, HELD, S, clock, env, vals } from './state.js';
import { MICRO, resetMicro } from './canteen.js';
import { LOOKS_IN, busy, looksIn, run } from './life.js';
import { elevBroken } from '../week/calendar.js';
import { AWAY, HOUSE, STAIR_PEOPLE, STANDS, goHome, goUp, homeDir, leaving, nextCall, planTo } from './offstage.js';
import { SCENE } from './scene.js';
import { walkersOn } from './walkons.js';
import { GALA } from './gala.js';
import { dayOn } from '../traces/marks.js';
import { outOfOrder } from './broken.js';

// The working day between two appointments, in the game.
//
// The floor's own script (sim/life.js ROUTINE) says who comes in when and who
// wants what; it belongs to the recorded days and is the same every Tuesday.
// In the game its minutes pass in the dark of a cut, and what the player looks
// at is the time in between, when the clock stands: there everybody sat and
// typed. This is that time. Nobody has a timetable here. Whoever has nothing
// to do decides what to do next - lean back, look at the phone, get a coffee,
// go to the toilet, walk over to a colleague and talk - by what they are like
// (PEOPLE_LIKE), what is free, and everyDice of their own.
//
// Only the game switches it on (src/embed.js), so the recorded days and the
// director page never see it. It asks before it takes anybody: a scene, a
// routine, a lift ride or lunch always has the person first, and a scene may
// take them out of the middle of anything (sim/scene.js holdInScene).
//
// Steps are written once for both kinds of people: the IT floor's own (CH, who
// follow sim/life.js run) and the house's (HOUSE, who follow a plan in
// sim/offstage.js). `stepsFor` words them for whoever does them:
//   ['go', place] ['at', x, y]   walk there, to another floor if need be
//   ['hands', pose, prop]        what the hands do; a prop left out stays
//   ['face', dir] ['wait', s] ['emote', kind] ['do', f] ['until', f, s]
//   ['reads', on]                the eyes on the phone while walking
//   ['wc']                       through the toilet door and out again
//   ['home']                     back to their own chair, or off the floor

export const EVERY = { clock: 0, next: {}, talks: [], visits: [], nextVisit: 8, nextMeet: 2, wc: null, done: {}, log: [] };
let everyDice = rng(1);
export const resetEveryday = (seed = Math.floor(Math.random() * 2 ** 31)) => {
  everyDice = rng(seed); resetMicro();
  Object.assign(EVERY, { clock: 0, next: {}, talks: [], visits: [], nextVisit: 6 + everyDice() * 10, nextMeet: 2, wc: null, done: {}, log: [] });
  return seed;
};
const spell = (a, b) => a + everyDice() * (b - a);
const oneOf = list => list[Math.floor(everyDice() * list.length)];

// ---------- what they are like ----------
// How often, against each other: `phone` the smartphone in the hand, `talk`
// over to somebody, `coffee`, `walk` something to do away from the desk,
// `rest` leaning back, yawning, looking into the air. 1 where nothing stands.
export const PEOPLE_LIKE = {
  mueller: { phone: 0.6, talk: 0.7, coffee: 1.6, rest: 1.4 },
  kevin: { phone: 5, talk: 1.2, coffee: 0.5, rest: 1.6 },
  chantal: { phone: 7, talk: 2, coffee: 1, walk: 1.2, rest: 0.6 },
  elster: { phone: 0.1, talk: 0.6, coffee: 0.6, walk: 2.2, rest: 0.2 },
  markus: { phone: 4, talk: 1.6, coffee: 1.4, walk: 1.6, rest: 0.5 },
  gabi: { phone: 1.2, talk: 3.2, coffee: 1.2, walk: 1.2 },
  egon: { phone: 0.1, talk: 0.8, coffee: 1, walk: 2.6, rest: 1.6 },
  wichtig: { phone: 3, talk: 0.8, coffee: 0.3, walk: 2, rest: 1.2 },
  lena: { phone: 3.5, talk: 1.8, rest: 0.8 },
  tobias: { phone: 2.2, talk: 1.2, coffee: 1.6, rest: 1.6 },
  torben: { phone: 0.8, talk: 2.6, walk: 2 },
  koch: { phone: 0.8, walk: 1.6 },
  clerk2: { phone: 2 },
};
const likes = (id, what) => PEOPLE_LIKE[id]?.[what] ?? 1;

// ---------- who is where, and free ----------
/** The figure that shows somebody right now, or null while a lift, the
 *  street, a toilet or the picture upstairs has them. */
export function seen(id) {
  const c = CH[id], p = HOUSE[id];
  if (c && !c.off && c.visible) return c.inElev || c.atElev || c.wc ? null : { p: c, floor: 'og2', own: true };
  return p?.visible && !p.inCab && !p.wc ? { p, floor: p.floor, own: false } : null;
}
export const heldNow = p => !!p.act?.hold || p.state === 'scene' || p.state === 'gala' || p.state === 'galaBack';
/** Nothing has them: no scene, no routine, no walk, no plan. */
export function atLeisure(id) {
  const w = seen(id);
  if (!w || heldNow(w.p)) return null;
  if (w.own) return busy(w.p) || w.p.actWait > 0 || w.p.untilF ? null : w;
  return w.p.state === 'free' && !w.p.plan.length && !w.p.path.length && !(w.p.wait > 0) && !leaving(w.p) ? w : null;
}
/** The boss's line at this minute comes to nothing at this radar: he does not
 *  set out for it (sim/offstage.js nextCall). The recorded days have him ride
 *  up all the same, and at 15:25 that took the golf club's hour. */
export const noCall = (id, at) => id === 'wichtig' && at in LOOKS_IN && !looksIn(at);
/** Up to the IT floor for a line of the routine that came to nothing after
 *  all: it has gone by, none follows soon, and nobody up there has begun
 *  anything. Whoever it is goes home again at once (sim/offstage.js think),
 *  and not after the 25 minutes of the recorded days. */
export function upForNothing(p) {
  const c = CH[p.id];
  return !!c?.off && !c.act && nextCall(p.id) > env.time + 25 && !EVERY.visits.some(v => v.id === p.id) && !SCENE.returns.some(r => r.id === p.id);
}
const everybody = () => Object.keys(HOUSE).filter(id => id !== 'dog');
export const onFloor = floor => everybody().map(id => [id, seen(id)]).filter(([, w]) => w?.floor === floor).map(([id, w]) => ({ id, ...w }));
/** Nobody stands there, and no scene plays there. `guests` false for a ritual:
 *  it may well be the guest it is for (the vendor at Gabi's counter). */
export function spotFree(name, who = null, guests = true) {
  const q = PLACES[name];
  if (!q || onScene(q)) return false;
  // the guests too, or two of them stand in each other at the old copier; not
  // who sits at a place of their own all day: a deed there stands beside them
  const there = p => Math.abs((p.path.at(-1)?.x ?? p.x) - q.x) < 15 && Math.abs((p.path.at(-1)?.y ?? p.y) - q.y) < 10;
  return !onFloor(q.floor).some(({ id, p }) => id !== who && there(p)) && !(guests && walkersOn(q.floor).some(p => p.walkOn !== who && !(p.sit && p.homeIs) && there(p)));
}
export const SCENE_AIR = 48;
export const onScene = q => !!SCENE.id && SCENE.floor === q.floor && SCENE.people.some(e => e.floor === q.floor && Math.abs(e.spot.x - q.x) < SCENE_AIR);

// ---------- wording the steps ----------
const OWN_SEAT = { mueller: 'muellerSeat', kevin: 'kevinSeat' };
export function stepsFor(id, own, floor, steps) {
  const out = [];
  let here = floor;
  for (const st of steps) {
    const [k, a, b, c] = st;
    if (k === 'wc') { const v = visitWc(id); out.push(...stepsFor(id, own, here, [['go', 'wcDoor'], ['until', () => !EVERY.wc, 40], ['do', p => v.enter(p)], ['until', () => v.over, 90]])); here = 'og2'; continue; }
    if (k === 'reads') { out.push(['do', p => { p.reads = a; if (!a && p.prop === 'phone') p.prop = null; }]); continue; }
    if (own) {
      if (k === 'hands') out.push(b === undefined ? ['pose', a] : ['pose', a, b]);
      else if (k === 'at') out.push(['go', [a, b]]);
      else if (k === 'home') {
        const way = STAIR_PEOPLE.has(id) ? 'stairs' : 'elev';
        if (OWN_SEAT[id]) out.push(['go', OWN_SEAT[id]], ['prop', null], ['sit', 1, 'type']);
        else out.push(['go', way], ['prop', null], [`${way}In`], ['do', p => { p.reads = false; }]);
      } else out.push(st);
      continue;
    }
    if (k === 'go') {
      // beside the place, by `b` and `c` pixels: two who meet at one stand opposite each other
      const q = PLACES[a], way = planTo({ id, floor: here }, a), last = way.at(-1);
      if (b || c) way[way.length - 1] = ['walk', last[1] + (b || 0), last[2] + (c || 0)];
      out.push(...way); here = q.floor;
    }
    else if (k === 'at') out.push(['walk', a, b]);
    else if (k === 'home') { out.push(['hands', 'idle', null], ...goHome({ id, floor: here })); }
    else if (k === 'prop') out.push(['do', p => { p.prop = a; }]);
    else if (k === 'stand') out.push(['do', p => { p.sit = false; p.pose = 'idle'; }]);
    else out.push(st);
  }
  return out;
}
/** The coffee machine with its plug pulled (src/traces/lines/days.js
 *  noCoffee): whoever goes for a coffee gets as far as the machine, looks,
 *  and goes back without one. */
export function withoutCoffee(steps) {
  const i = steps.findIndex(st => st[0] === 'go' && st[1] === 'coffee');
  if (i < 0 || dayOn('noCoffee') == null) return steps;
  return [...steps.slice(0, i + 1), ['reads', false], ['face', -1], ['hands', 'look', null], ['wait', 1.6], ['emote', 'anger'], ['wait', 1.4], ['home']];
}
/** Nothing that prints: the place where the printer was, or a machine that
 *  asks for money (render/marks.js, `paper`): nobody reads a sheet there. */
export function withoutPaper(steps) {
  if (!steps.some(st => st[0] === 'go' && (st[1] === 'printer' || st[1] === 'printer2')) || !hooks.gonePieces?.().has('paper')) return steps;
  return steps.map(st => st[0] === 'hands' && st[2] === 'paper' ? ['hands', st[1]] : st);
}
/** Off they go. `name` is what the benches count and the log says. */
export function begin(id, name, steps, w = seen(id)) {
  if (!w) return false;
  const list = stepsFor(id, w.own, w.floor, outOfOrder(id, withoutPaper(withoutCoffee(steps)), w.floor));
  if (w.own) { if (!run(w.p, list, 'everyday')) return false; } else w.p.plan = list;
  EVERY.done[`${id}:${name}`] = EVERY.clock;
  EVERY.log.push([EVERY.clock, id, name]); if (EVERY.log.length > 400) EVERY.log.shift();
  return true;
}

// ---------- the toilet ----------
export const WC_DOOR = 0.35;
/** One visit: `enter` when they stand before the door, `over` once they are out. */
export function visitWc(id) {
  const v = { id, over: false, enter(p) { if (EVERY.wc) { v.over = true; return; } p.dir = -1; EVERY.wc = { v, p, t: 0, step: 'open', stay: spell(9, 24) }; } };
  return v;
}
/** How far its door stands open (0 to 1), for render/live.js. */
export function wcDoorOpen() {
  const d = EVERY.wc;
  if (!d) return 0;
  const f = Math.min(1, d.t / WC_DOOR);
  return d.step === 'open' || d.step === 'out' ? f : d.step === 'shut' || d.step === 'end' ? 1 - f : 0;
}
export const wcBusy = () => EVERY.wc?.step === 'in' || EVERY.wc?.step === 'shut';
function stepWc(dt) {
  const d = EVERY.wc;
  if (!d) return;
  d.t += dt;
  const on = step => { d.step = step; d.t = 0; };
  // a scene took them out of there: the door falls shut behind nobody
  if (d.step === 'in' && !d.p.wc) { d.v.over = true; on('end'); return; }
  if (d.step === 'open' && d.t >= WC_DOOR) { if (heldNow(d.p)) { d.v.over = true; on('end'); } else { d.p.wc = true; d.p.emote = null; on('shut'); } }
  else if (d.step === 'shut' && d.t >= WC_DOOR) on('in');
  else if (d.step === 'in' && d.t >= d.stay) on('out');
  else if (d.step === 'out' && d.t >= WC_DOOR) { d.p.wc = false; d.p.dir = 1; d.v.over = true; on('end'); }
  else if (d.step === 'end' && d.t >= WC_DOOR) EVERY.wc = null;
}

// ---------- talking ----------
// Who talks, the other listens, then the other way round. A bubble now and
// then, the hands now and then; what they say is nobody's business.
export const TALK_HANDS = ['shrug', 'point', 'cross', 'show', 'shrug', 'thumbs'];
export const TALK_FACES = ['...', '...', '!', '?', 'note', 'idea', 'heart', 'sweat'];
export function chatTogether(a, b, secs, { look = true } = {}) {
  const t = { a, b, end: EVERY.clock + secs, turn: everyDice() < 0.5 ? 1 : 0, next: EVERY.clock + 0.3, over: false, look };
  EVERY.talks.push(t);
  return t;
}
export const talking = p => EVERY.talks.some(t => t.a === p || t.b === p);
const floorOfP = p => (p.floor ?? 'og2');
const reachable = p => p.visible && !p.off && !p.inElev && !p.inCab && !p.wc && !heldNow(p);
const speakUp = (p, s) => { p.talk = s; p.talkTo = EVERY.clock + s; };
const bubble = (p, kind, s = 2) => { p.emote = kind; p.emoteT = s; p.emoteAge = 0; p.emoteReal = false; };
// a hand that holds something keeps it: most gestures are drawn empty-handed,
// and a mug or a cake would vanish for as long as one lasts
const gesturing = (p, pose, s) => { if (p.path.length || p.prop || p.act?.label === 'item') return; p.gest = pose; p.gestT = s; p.gestProp = null; };
function stepTalks() {
  for (const t of EVERY.talks) {
    const { a, b } = t;
    if (EVERY.clock > t.end || !reachable(a) || !reachable(b) || floorOfP(a) !== floorOfP(b) || Math.abs(a.x - b.x) > 110 || (t.look && (a.path.length || b.path.length))) {
      t.over = true;
      for (const p of [a, b]) if (!heldNow(p)) p.talk = 0;
      continue;
    }
    if (t.look) { a.dir = b.x >= a.x ? 1 : -1; b.dir = -a.dir; }
    if (EVERY.clock < t.next) continue;
    t.turn = 1 - t.turn;
    const who = t.turn ? b : a, other = t.turn ? a : b, s = spell(0.9, 2.8);
    speakUp(who, s);
    if (everyDice() < 0.3) gesturing(who, oneOf(TALK_HANDS), Math.min(s, 1.8));
    if (everyDice() < 0.26) bubble(who, oneOf(TALK_FACES));
    else if (everyDice() < 0.16) bubble(other, oneOf(TALK_FACES));
    t.next = EVERY.clock + s + spell(0.15, 0.7);
  }
  EVERY.talks = EVERY.talks.filter(t => !t.over);
  // the house's people have nobody who closes their mouths again
  for (const p of Object.values(HOUSE)) if (p.talkTo && EVERY.clock >= p.talkTo) { p.talkTo = 0; if (!heldNow(p)) p.talk = 0; }
}
/** Over to a colleague's desk: they turn round, the two talk, back to work. */
export function dropBy(id, other) {
  const w = seen(id), o = atLeisure(other);
  if (!w || !o || !o.p.sit && !STANDS.has(other)) return false;
  let t = null;
  const meet = p => {
    const q = atLeisure(other);
    if (!q) { bubble(p, '?', 1.6); return; }
    t = chatTogether(p, q.p, spell(8, 20));
    begin(other, 'listen', [['hands', 'idle'], ['until', () => t.over, 40], ['face', homeDir(other)], ['hands', STANDS.has(other) ? 'idle' : 'type']], q);
  };
  return begin(id, 'dropBy', [['at', o.p.x - 24, o.p.y + 3], ['face', 1], ['do', meet], ['until', () => !t || t.over, 40], ['home']], w);
}
/** Two in the same room with time on their hands find something to say. */
function smallTalk() {
  if (EVERY.clock < EVERY.nextMeet) return;
  EVERY.nextMeet = EVERY.clock + spell(1.5, 4);
  for (const floor of ['og2', 'og1', 'og3', 'eg', 'og4']) {
    const here = onFloor(floor).filter(({ p }) => !p.sit && !p.path.length && reachable(p) && !talking(p) && p.pose !== 'call' && p.pose !== 'phone');
    for (let i = 0; i < here.length; i++) for (let j = i + 1; j < here.length; j++) {
      const a = here[i].p, b = here[j].p;
      if (Math.abs(a.x - b.x) > 46 || Math.abs(a.y - b.y) > 16) continue;
      // nobody talks into somebody's appointment (sim/lives.js, the game's only)
      if (hooks.appointment && hooks.appointment(a) !== hooks.appointment(b)) continue;
      if (everyDice() > 0.45) continue;
      chatTogether(a, b, spell(4, 9)); return;
    }
  }
}

// ---------- at the desk ----------
// [name, how often, steps]; everybody ends up typing again
const toWork = [['face', 1], ['hands', 'type', null]];
export const AT_DESK = [
  ['pause', () => 2, () => [['hands', 'idle'], ['wait', spell(2, 5)], ...toWork]],
  ['phone', id => 1.6 * likes(id, 'phone'), id => [['hands', 'chat'], ['wait', spell(5, 9 + 3 * likes(id, 'phone'))], ['emote', oneOf(['heart', '...', 'note', '!', '?', 'idea'])], ['wait', spell(2, 6)], ...toWork]],
  ['lean', id => 1.2 * likes(id, 'rest'), () => [['hands', 'lean'], ['wait', spell(3, 8)], ...toWork]],
  ['stretch', id => 0.6 * likes(id, 'rest'), () => [['hands', 'cheer'], ['wait', 1.2], ['hands', 'idle'], ['wait', 1], ...toWork]],
  ['sip', id => 1.4 * likes(id, 'coffee'), id => [['hands', 'drink', hooks.cupOf?.(id) ?? 'mug'], ['wait', 1.8], ['hands', 'idle'], ['wait', 1.5], ['hands', 'drink'], ['wait', 1.4], ...toWork]],
  ['sigh', id => 0.7 * likes(id, 'rest'), () => [['hands', 'cross'], ['emote', oneOf(['...', 'sweat', '...'])], ['wait', spell(2, 4)], ...toWork]],
  ['call', id => (id === 'mueller' || id === 'elster' || id === 'gabi' || id === 'hrclerk' ? 1 : 0.5), () => [['hands', 'call', null], ['do', p => speakUp(p, 1.6)], ['wait', spell(2.5, 4)], ['do', p => speakUp(p, 2.2)], ['wait', spell(2.5, 4)], ['do', p => { if (everyDice() < 0.5) bubble(p, oneOf(['...', '!', '?', 'anger'])); speakUp(p, 1); }], ['wait', 2], ...toWork]],
  ['nap', id => ((id === 'mueller' && vals.l > 60) || (id === 'kevin' && vals.l > 40) ? 0.6 : 0), () => [['hands', 'sleep'], ['emote', 'zzz'], ['wait', spell(6, 12)], ['emote', '!'], ...toWork]],
];

// ---------- away from it ----------
const pourMug = () => [['face', -1], ['hands', 'look'], ['wait', spell(2.5, 4)], ['hands', 'idle', 'mug']];
/** A coffee: with whoever is in the kitchen, at the table, or back to work with it. */
const coffeeBreak = () => [['go', 'coffee'], ...pourMug(), ...(everyDice() < 0.6 ? [['go', everyDice() < 0.5 ? 'ktable' : 'kwin'], ['face', -1], ['hands', 'drink'], ['wait', 1.6], ['hands', 'idle'], ['wait', spell(3, 8)], ['hands', 'drink'], ['wait', 1.4]] : []), ['home']];
// [name, how often, the spot that has to be free, steps]
export const ON_THE_FLOOR = {
  mueller: [
    ['coffee', id => 1.1 * likes(id, 'coffee'), 'coffee', coffeeBreak],
    ['wc', () => 1, 'wcDoor', () => [['wc'], ['home']]],
    ['window', () => 0.7, 'iwin', () => [['go', 'iwin'], ['face', 1], ['hands', 'cross'], ['wait', spell(4, 9)], ['emote', '...'], ['wait', 2], ['home']]],
    ['racks', () => 0.7, 'rack', () => [['go', 'rack'], ['face', -1], ['hands', 'inspect', null], ['wait', spell(4, 8)], ['hands', 'type'], ['wait', 2], ['home']]],
    ['water', () => 0.6, 'cooler', () => [['go', 'cooler'], ['face', 1], ['hands', 'reach'], ['wait', 2.4], ['hands', 'drink', 'mug'], ['wait', spell(2, 5)], ['home']]],
    ['printer', () => 0.7, 'printer2', () => [['go', 'printer2'], ['face', -1], ['hands', 'look'], ['wait', spell(2, 5)], ['hands', 'look', 'paper'], ['wait', 1.5], ['home']]],
    ['board', () => 0.4, 'board', () => [['go', 'board'], ['face', -1], ['hands', 'cross'], ['wait', spell(4, 8)], ['emote', oneOf(['...', '?'])], ['home']]],
    ['fridge', () => 0.4, 'fridge', () => [['go', 'fridge'], ['face', -1], ['hands', 'inspect'], ['wait', spell(3, 5)], ['emote', '?'], ['wait', 1.5], ['home']]],
    ['whiteboard', () => 0.4, 'white', () => [['go', 'white'], ['face', 1], ['hands', 'write'], ['wait', spell(3, 6)], ['hands', 'cross'], ['wait', 2.5], ['home']]],
  ],
  kevin: [
    ['can', () => 1, 'fridge', () => [['reads', true], ['go', 'fridge'], ['reads', false], ['face', -1], ['hands', 'inspect', null], ['wait', 2.5], ['hands', 'drink', 'can'], ['wait', spell(2, 4)], ['home']]],
    ['wc', () => 1, 'wcDoor', () => [['reads', true], ['go', 'wcQueue'], ['wc'], ['reads', true], ['home'], ['reads', false]]],
    ['stroll', () => 1.6, 'iwin', () => [['reads', true], ['go', 'iwin'], ['face', -1], ['hands', 'chat'], ['wait', spell(6, 14)], ['emote', oneOf(['heart', 'note', 'idea', '...'])], ['wait', 2], ['home'], ['reads', false]]],
    ['bench', () => 1.1, 'kwin', () => [['reads', true], ['go', 'kwin'], ['face', -1], ['hands', 'chat'], ['wait', spell(8, 16)], ['home'], ['reads', false]]],
    ['coffee', () => 0.4, 'coffee', coffeeBreak],
    ['racks', () => 0.5, 'rack', () => [['go', 'rack'], ['face', -1], ['hands', 'tinker'], ['wait', spell(4, 8)], ['emote', oneOf(['idea', '!', 'sweat'])], ['home']]],
    ['whiteboard', () => 0.4, 'white', () => [['go', 'white'], ['face', 1], ['hands', 'write'], ['wait', spell(3, 6)], ['home']]],
  ],
};
/** Who comes up to the IT floor, and what for: [name, how often, the spot, steps]. */
export const VISITS = {
  chantal: [
    ['phone', () => 2, 'cooler', () => [['reads', true], ['go', 'cooler'], ['face', 1], ['hands', 'chat'], ['wait', spell(7, 14)], ['emote', 'heart'], ['wait', 3], ['home']]],
    ['selfie', () => 1.2, 'ficusPhoto', () => [['go', 'ficusPhoto'], ['face', 1], ['hands', 'selfie'], ['wait', spell(3, 5)], ['emote', 'heart'], ['hands', 'chat'], ['wait', spell(3, 6)], ['home']]],
    ['coffee', () => 1, 'coffee', () => [['reads', true], ['go', 'coffee'], ['reads', false], ...pourMug(), ['go', 'kwin'], ['face', -1], ['hands', 'chat'], ['wait', spell(6, 12)], ['home']]],
    ['wc', () => 0.8, 'wcDoor', () => [['reads', true], ['go', 'wcQueue'], ['wc'], ['home']]],
  ],
  markus: [
    ['pacing', () => 2.4, 'hallMid', () => [['go', 'hallMid'], ...[0, 1, 2].flatMap(i => [['hands', 'phone', 'phone'], ['do', p => speakUp(p, 2.6)], ['wait', spell(2, 4)], ['go', i % 2 ? 'hallMid' : 'ficusPhoto']]), ['hands', 'yell'], ['do', p => speakUp(p, 2)], ['wait', 2], ['emote', oneOf(['money', 'anger', '!'])], ['home']]],
    ['printer', () => 1, 'printer', () => [['go', 'printer'], ['face', 1], ['hands', 'cross'], ['wait', spell(3, 6)], ['emote', 'anger'], ['hands', 'look', 'paper'], ['wait', 2], ['home']]],
    ['coffee', () => 1, 'coffee', () => [['go', 'coffee'], ...pourMug(), ['hands', 'drink'], ['wait', 2], ['home']]],
  ],
  elster: [
    ['fridge', () => 1.6, 'fridge', () => [['go', 'fridge'], ['face', -1], ['hands', 'inspect', 'clipboard'], ['wait', spell(3, 6)], ['hands', 'write', 'clipboard'], ['wait', 2.5], ['emote', 'anger'], ['home']]],
    ['board', () => 1, 'board', () => [['go', 'board'], ['face', -1], ['hands', 'write', 'clipboard'], ['wait', spell(4, 7)], ['home']]],
    ['desks', () => 1, 'itDoorIn', () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', spell(3, 6)], ['hands', 'write'], ['wait', 2.5], ['emote', '...'], ['home']]],
    ['sink', () => 0.8, 'sink', () => [['go', 'sink'], ['face', -1], ['hands', 'wash', null], ['wait', spell(4, 7)], ['home']]],
  ],
  // the IT floor's coffee is not hers ('Dann trink weiter das da oben.',
  // cof_empfang_1): a cup of water, and a look at the machine
  gabi: [
    ['cooler', () => 2, 'cooler', () => [['go', 'cooler'], ['face', -1], ['hands', 'idle', 'mug'], ['wait', spell(9, 18)], ['home']]],
    ['machine', () => 1.2, 'kwin', () => [['go', 'cooler'], ['face', 1], ['hands', 'reach'], ['wait', 2], ['hands', 'idle', 'mug'], ['go', 'kwin'], ['face', -1], ['hands', 'cross'], ['wait', 1.4], ['emote', '...'], ['hands', 'idle', 'mug'], ['wait', spell(6, 12)], ['home']]],
    ['wc', () => 0.6, 'wcDoor', () => [['go', 'wcQueue'], ['wc'], ['home']]],
  ],
  egon: [
    ['pipes', () => 1.2, 'cooler', () => [['hands', 'idle', 'bucket'], ['go', 'cooler'], ['face', 1], ['hands', 'tinker'], ['wait', spell(6, 10)], ['emote', '...'], ['home']]],
    ['bin', () => 1, 'bin', () => [['go', 'bin'], ['face', -1], ['hands', 'carry', 'box'], ['wait', 2], ['home']]],
    ['racks', () => 0.7, 'pipe', () => [['go', 'pipe'], ['face', 1], ['hands', 'inspect', null], ['wait', spell(5, 8)], ['home']]],
  ],
  wichtig: [
    ['round', () => 1, 'behind', () => [['hands', 'phoneup', 'phone'], ['go', 'itDoorIn'], ['hands', 'look', 'folder'], ['wait', spell(3, 6)], ['go', 'behind'], ['face', 1], ['hands', 'cross'], ['wait', spell(3, 6)], ['emote', oneOf(['?', '...', 'money'])], ['home']]],
  ],
};
// the house's own people come up for the coffee machine and what goes with it
const KITCHEN = [
  ['coffee', () => 2, 'coffee', () => [['go', 'coffee'], ['face', -1], ['hands', 'look'], ['wait', spell(2.5, 4)], ['hands', 'idle', 'mug'], ['go', everyDice() < 0.5 ? 'ktable' : 'kwin'], ['face', -1], ['wait', spell(7, 16)], ['hands', 'drink'], ['wait', 1.5], ['home']]],
  ['wc', () => 1, 'wcDoor', () => [['go', 'wcQueue'], ['wc'], ['home']]],
  ['micro', () => (env.time > 690 && env.time < 820 ? 2 : 0.2), 'micro', () => [['go', 'micro'], ['face', 1], ['hands', 'look'], ['wait', spell(6, 10)], ['hands', 'idle', 'bag'], ['home']]],
];
for (const id of ['lena', 'tobias', 'clerk1', 'clerk2', 'hrclerk', 'torben', 'koch']) VISITS[id] = KITCHEN;

// ---------- the canteen's cook ----------
// What the menu board calls fresh comes out of the freezer and goes round in
// the microwave while he waits with his arms crossed (the operator,
// 18.12.2026). He walks behind the counter, on its own line (`way` set): a
// walk of the house would take him round the front of it.
const BEHIND = 118, FREEZER = 30, OVEN = 112, SERVE = 74;
const behind = x => ['do', p => { p.path = [{ x, y: BEHIND, way: true }]; }];
function cookDeed(p) {
  const r = everyDice(), lunch = env.time > 640 && env.time < 780;
  // his own line runs behind the counter: from in front of it (a table, a
  // scene) the house's ways take him round its end first
  const round = p.floor !== 'eg' || p.y > BEHIND + 4 ? [['home']] : [];
  return [...round, ...deedBehind(r, lunch)];
}
function deedBehind(r, lunch) {
  if (r < (lunch ? 0.6 : 0.4)) {
    const secs = spell(7, 11);
    return [behind(FREEZER), ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'carry', 'frozen'], behind(OVEN), ['face', 1], ['hands', 'push', null], ['wait', 0.6],
      ['do', () => { MICRO.until = clock + secs; }], ['hands', 'cross', null], ['wait', secs * 0.5], ['emote', oneOf(['...', 'zzz'])], ['wait', secs * 0.5 + 0.4],
      ['hands', 'reach', null], ['wait', 0.6], ['hands', 'carry', 'tray'], behind(SERVE), ['face', 1], ['hands', 'show', 'tray'], ['emote', 'heart'], ['wait', 2.2], ['hands', 'idle', null]];
  }
  // the freezer's cartons onto the shelves, or the worktop wiped
  if (r < 0.75) return [behind(FREEZER + 6), ['face', -1], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'carry', 'box'], behind(oneOf([52, 96])), ['face', 1], ['hands', 'tinker', null], ['wait', spell(3, 6)], behind(SERVE), ['face', 1], ['hands', 'idle', null]];
  return [['hands', oneOf(['wash', 'tinker']), null], ['wait', spell(3, 7)], ['hands', 'idle', null]];
}

// what there is to do elsewhere on their own floors: the pose at each place
export const AT_PLACE = {
  waiting: ['idle'], menuBoard: ['look'], workbench: ['tinker'], fuseBox: ['inspect'], archiveShelves: ['reach'], racks: ['inspect'],
  files: ['reach', 'folder'], meetingScreen: ['point'], markusPrinter: ['cross'], meetingTable: ['chat'], beanbag: ['selfie'], lenaSeat: ['show', 'phone'], chantalSeat: ['show', 'phone'],
  ceoWindow: ['cross'], ceoGolf: ['cheer'], ceoShelf: ['inspect'], og5Portrait: ['cross'], counter: ['carry', 'box'], canteenTable1: ['wash'],
  torbenBoard: ['write'], torbenBeanbag: ['cheer'], trainingScreen: ['point'], councilTable: ['look', 'folder'], oldCopier: ['look', 'paper'], eastSeat2: ['idle'], openSeat3: ['idle'],
  hrCabinet: ['reach', 'folder'], og4Plant: ['inspect', 'bucket'],
};
const HOUSE_ERRANDS = {
  gabi: ['waiting', 'waiting', 'menuBoard'], egon: ['workbench', 'workbench', 'fuseBox', 'archiveShelves', 'racks'], elster: ['files', 'files', 'meetingScreen'],
  markus: ['markusPrinter', 'meetingTable'], chantal: ['beanbag', 'beanbag'], wichtig: ['ceoWindow', 'ceoGolf', 'ceoShelf', 'og5Portrait'],
  lena: ['beanbag', 'files'], koch: ['canteenTable1'], torben: ['torbenBoard', 'torbenBoard', 'torbenBeanbag', 'trainingScreen', 'councilTable'],
  tobias: ['oldCopier', 'eastSeat2'], clerk1: ['oldCopier', 'openSeat3'], clerk2: ['oldCopier', 'eastSeat2'], hrclerk: ['hrCabinet', 'hrCabinet', 'councilTable', 'og4Plant'],
};

// ---------- deciding ----------
/** One of [name, weight, ...], by weight; what was done lately counts little. */
export function pickDeed(id, list, open = () => true) {
  const pool = list.map(a => [a, a[1](id) * (EVERY.clock - (EVERY.done[`${id}:${a[0]}`] ?? -999) < 70 ? 0.12 : 1)]).filter(([a, w]) => w > 0 && open(a));
  let r = everyDice() * pool.reduce((s, [, w]) => s + w, 0);
  for (const [a, w] of pool) if ((r -= w) <= 0) return a;
  return null;
}
/** Colleagues at their desks near enough to walk over to. */
export const DROP_BY = 190;
export const neighbours = (id, w) => onFloor(w.floor).filter(o => o.id !== id && (o.p.sit || STANDS.has(o.id)) && Math.abs(o.p.x - w.p.x) < DROP_BY && atLeisure(o.id) && !onScene({ floor: w.floor, x: o.p.x }));

function decide(id) {
  const w = atLeisure(id);
  if (!w) return;
  // up and about with nothing to do: back to the desk
  const seated = w.p.sit || STANDS.has(id);
  if (!seated) { if (w.own && !OWN_SEAT[id]) return; begin(id, 'home', [['home']], w); return; }
  // what this one does and nobody else (sim/lives.js, only in the game)
  if (hooks.lifeDeed?.(id, w)) return;
  const away = w.own ? 0.34 * ((likes(id, 'walk') + likes(id, 'coffee')) / 2) : 0.22 * likes(id, 'walk');
  const r = everyDice();
  // a meeting at a fixed hour is close (hooks.lifeKeeps, the game's only):
  // nothing that takes them away from their place, only what they do there
  if (hooks.lifeKeeps?.(id)) { const a = pickDeed(id, AT_DESK, x => !hooks.lifeRefuses?.(id, x[0])); if (a && !STANDS.has(id)) begin(id, a[0], a[2](id), w); return; }
  if (r < 0.13 * likes(id, 'talk')) {
    const near = neighbours(id, w);
    if (near.length) { dropBy(id, oneOf(near).id); return; }
  }
  if (r < 0.13 + away) {
    if (w.own) {
      const a = pickDeed(id, ON_THE_FLOOR[id] ?? [], x => spotFree(x[2], id) && (x[0] !== 'wc' || !EVERY.wc));
      if (a && walkersOnFloor() < WALKERS_MOST) { begin(id, a[0], a[3](), w); return; }
    } else if (HOUSE_ERRANDS[id]) {
      const place = oneOf(HOUSE_ERRANDS[id]), [pose, prop = null] = AT_PLACE[place] ?? ['look'];
      if (spotFree(place, id)) {
        begin(id, place, [['go', place], ['face', PLACES[place].x < w.p.x ? -1 : 1], ['hands', pose, prop], ['wait', spell(4, 11)], ...(everyDice() < 0.5 ? [['emote', oneOf(['...', '?', 'idea', 'note'])], ['wait', 1.5]] : []), ['home']], w);
        return;
      }
    }
  }
  if (id === 'koch') { begin(id, 'cook', cookDeed(w.p), w); return; }
  if (STANDS.has(id)) { const pose = oneOf(['write', 'point', 'cross']); begin(id, pose, [['hands', pose, pose === 'carry' ? 'box' : null], ['wait', spell(3, 7)], ['hands', 'idle', null]], w); return; }
  const a = pickDeed(id, AT_DESK, x => !hooks.lifeRefuses?.(id, x[0]));
  if (a) begin(id, a[0], a[2](id), w);
}
// no more on their feet on the IT floor at once than make a busy office
export const WALKERS_MOST = 4;
export const walkersOnFloor = () => onFloor('og2').filter(o => !o.p.sit).length;

/** Somebody comes up from below or down from above. */
function bringSomebody() {
  if (EVERY.clock < EVERY.nextVisit) return;
  EVERY.nextVisit = EVERY.clock + spell(9, 24);
  if (env.time < 478 || env.time > 1000 || walkersOnFloor() + EVERY.visits.length >= WALKERS_MOST || HELD.power) return;
  const who = Object.keys(VISITS).filter(id => {
    if (AWAY.has(id) || !atLeisure(id)) return false;
    const c = CH[id];
    return HOUSE[id].floor !== 'og2' && (!c || (c.off && !c.act && nextCall(id) - env.time > 12)) && (id !== 'wichtig' || everyDice() < 0.15 + vals.b / 160);
  });
  if (!who.length) return;
  const id = oneOf(who), c = CH[id], a = pickDeed(id, hooks.lifeVisits?.(id, VISITS[id]) ?? VISITS[id], x => spotFree(x[2], id) && (x[0] !== 'wc' || !EVERY.wc));
  if (!a) return;
  if (!c) { begin(id, `up:${a[0]}`, a[3]()); return; }
  if (elevBroken() && !STAIR_PEOPLE.has(id)) return;
  HOUSE[id].plan = [['hands', 'idle', null], ...goUp(HOUSE[id])];
  EVERY.visits.push({ id, a, since: EVERY.clock });
  EVERY.done[`${id}:${a[0]}`] = EVERY.clock;
}
/** The house has brought them to the lift or the stairs: out they come. */
/** Whether somebody of the IT floor's own, downstairs just now, has the time
 *  to come up, and the way there works (hooks.mayComeUp, sim/life.js GAGS). */
export function mayComeUp(id) {
  const c = CH[id], w = atLeisure(id);
  return !!w && !w.own && w.floor !== 'og2' && c.off && !c.act && nextCall(id) - env.time > 25 && !hooks.lifeKeeps?.(id) && !EVERY.visits.some(v => v.id === id) && (STAIR_PEOPLE.has(id) || !elevBroken());
}
/** Up by the lift or the stairs, and there the steps of the routine's own
 *  moment, whose first is the way out of it (hooks.callUp). */
export function callUp(id, steps, label) {
  const w = atLeisure(id);
  if (!mayComeUp(id)) return false;
  w.p.plan = [['hands', 'idle', null], ...goUp(w.p)];
  EVERY.visits.push({ id, a: [label, () => 1, null, () => steps.slice(1)], since: EVERY.clock });
  return true;
}
function stepVisits() {
  for (let i = EVERY.visits.length - 1; i >= 0; i--) {
    const v = EVERY.visits[i], p = HOUSE[v.id], c = CH[v.id];
    if (EVERY.clock - v.since > 60 || heldNow(p) || !c.off || c.act) { EVERY.visits.splice(i, 1); continue; }
    if (p.state !== 'up') continue;
    EVERY.visits.splice(i, 1);
    const way = STAIR_PEOPLE.has(v.id) ? 'stairs' : 'elev';
    run(c, [[`${way}Out`], ...stepsFor(v.id, true, 'og2', outOfOrder(v.id, withoutPaper(withoutCoffee(v.a[3]())), 'og2'))], 'everyday');
    EVERY.log.push([EVERY.clock, v.id, `visit:${v.a[0]}`]);
  }
}

// The routine sends the two home once. Whoever was out of the house with a
// scene at that minute missed it, came back and sat there all night.
const GOES_AT = { mueller: 1050, kevin: 1010 };
function sendHome() {
  for (const id of Object.keys(GOES_AT)) {
    if (env.time < GOES_AT[id] + 3) continue;
    const w = atLeisure(id), way = STAIR_PEOPLE.has(id) ? 'stairs' : 'elev';
    if (w?.own) run(w.p, [['stand'], ['prop', null], ['go', way], [`${way}In`]], 'leave');
  }
}

/** The tick, in the steps of the simulation (hooks.everyday). */
export function stepEveryday(dt) {
  EVERY.clock += dt;
  stepWc(dt);
  if (GALA.on || S.mode !== 'life') return;
  if (env.clock === 'auto') sendHome();
  if (env.clock !== 'game') return;
  stepTalks();
  smallTalk();
  stepVisits();
  bringSomebody();
  for (const id of everybody()) {
    const at = EVERY.next[id] ??= EVERY.clock + spell(1, 12);
    if (!atLeisure(id)) { if (EVERY.clock + 2 > at) EVERY.next[id] = EVERY.clock + spell(3, 13); continue; }
    if (EVERY.clock < at) continue;
    EVERY.next[id] = EVERY.clock + spell(4, 14);
    decide(id);
  }
}
