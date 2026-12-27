import { hooks } from '../core/hooks.js';
import { rng } from '../core/util.js';
import { countStride, endStride } from '../core/stride.js';
import { CANTEEN_SEATS, FLOORS, LIFT_A, OUTSIDE, STAIRWELL, placeNamed } from './places.js';
import { CH, env } from './state.js';
import { blocksOn, inFront, onWay } from './ways.js';
import { elevBroken } from '../week/calendar.js';
import { liftOut } from './broken.js';
import { SCHED } from './loop.js';
import { WALKERS } from './walkons.js';

// Life beyond the IT floor. While the simulation has somebody "off" (gone
// through the lift or the stairs), the house shows where they went: Gabi at
// reception, Egon in his workshop, Dr. Wichtig behind his desk. Seven more
// people work on the other floors and never come up to the IT floor.
//
// None of this touches the simulation: the people here are copies, drawn
// from their own random stream (hr), and they only READ the simulation's
// state - who is off, when the schedule calls somebody next. The golden
// record runs with the house switched on and proves it.

export let houseRng = rng(0x40053);
export const housePick = a => a[Math.floor(houseRng() * a.length)];
/** Run `f` on another stream: the guests (sim/guests.js) walk on the house's
 *  legs and ride its lift, and must not move its dice while they do. */
export function onStream(stream, f) { const own = houseRng; houseRng = stream; try { return f(); } finally { houseRng = own; } }

// [arrives, leaves] in minutes of the day; null: the simulation brings them
export const DAYTIME = {
  gabi: [452, 1020], egon: [440, 995], elster: [458, 1005], markus: [492, 1035], chantal: [526, 965], wichtig: [566, 1085],
  mueller: [null, null], kevin: [null, null],
  lena: [520, 1000], koch: [436, 905], torben: [562, 1012], tobias: [505, 990], clerk1: [470, 1000], clerk2: [488, 1010], hrclerk: [476, 990]
};
/** When somebody comes and goes today: the table, or what the game's lives
 *  say instead (hooks.daytime, sim/lives.js). The recorded days have no such
 *  hook and keep the table. */
export const daytimeOf = id => hooks.daytime?.(id) ?? DAYTIME[id];
export const HOME = {
  gabi: 'gabiSeat', egon: 'egonSeat', elster: 'elsterSeat', markus: 'markusSeat', chantal: 'chantalSeat', wichtig: 'ceoSeat',
  lena: 'lenaSeat', koch: 'cookSpot', torben: 'torbenDesk', tobias: 'openSeat2', clerk1: 'openSeat1', clerk2: 'eastSeat1', hrclerk: 'hrSeat'
};
// who stands at their place rather than sits
export const STANDS = new Set(['koch', 'torben']);
// Which way somebody looks at their own place: whoever sits, to the right, where
// the desk is; the boss's stands left of his chair. The cook has the counter's
// shelves to the left, Torben his desk to the right.
const SEAT_DIR = { ceoSeat: -1 }, STAND_DIR = { koch: -1, torben: 1 };
export const homeDir = id => SEAT_DIR[HOME[id]] ?? STAND_DIR[id] ?? 1;
// little walks from the place and back, on the home floor or one they visit
export const ERRANDS = {
  gabi: ['waiting', 'entrance', 'menuBoard'], egon: ['workbench', 'fuseBox', 'archiveShelves', 'racks'], elster: ['files', 'files', 'meetingScreen'],
  markus: ['markusPrinter', 'meetingTable', 'markusPrinter'], chantal: ['beanbag', 'lenaSeat', 'og1.corridor'], wichtig: ['ceoWindow', 'ceoGolf', 'ceoShelf', 'og5Portrait'],
  lena: ['chantalSeat', 'beanbag', 'files'], koch: ['counter', 'canteenTable1'], torben: ['torbenBoard', 'torbenBeanbag', 'trainingScreen', 'councilTable'],
  tobias: ['oldCopier', 'eastSeat2', 'openSeat3'], clerk1: ['oldCopier', 'openSeat3'], clerk2: ['oldCopier', 'eastSeat2'], hrclerk: ['hrCabinet', 'councilTable', 'og4Plant']
};
// who eats in the canteen, and from when
export const LUNCH = { elster: 712, markus: 724, chantal: 735, lena: 736, torben: 742, tobias: 718, clerk1: 718, clerk2: 726, hrclerk: 730, gabi: 756 };
// who takes the stairs when the lift would do
export const STAIR_PEOPLE = new Set(['egon', 'elster', 'kevin', 'tobias']);
// a guest says so of himself (sim/guests.js): his figure may be a borrowed one
export const climbs = p => STAIR_PEOPLE.has(p.id) || !!p.stairs;
/** Stairs or lift, for so many floors: three at most on foot, and a guest
 *  every one of them while the sign hangs on the IT floor's lift, or its
 *  doors would open for him behind „AUSSER BETRIEB“. In the game everybody
 *  climbs then (sim/broken.js): the cabin is the one with the sign. */
export const onFoot = (p, floorCount) => (climbs(p) && floorCount <= 3) || (!!p.walkOn && elevBroken()) || liftOut();
export const EXTRA_IDS = ['lena', 'koch', 'torben', 'tobias', 'clerk1', 'clerk2', 'hrclerk'];

// a person of the house: the fields drawChar reads, nothing from mk()
export function housePerson(id) {
  return { id, x: OUTSIDE.home, y: 132, floor: 'eg', dir: -1, pose: 'idle', path: [], walkT: 0, blinkAt: 1 + houseRng() * 3, blink: 0, talk: 0, red: 0, prop: null,
    visible: false, bob: 0, speed: 26, sit: false, lift: 0, emote: null, emoteT: 0, emoteAge: 0, plan: [], wait: 0, state: 'out', lunchDone: false, extra: EXTRA_IDS.includes(id) };
}
export const HOUSE = Object.fromEntries([...Object.keys(CH).filter(id => DAYTIME[id]), ...EXTRA_IDS].map(id => [id, housePerson(id)]));
export const housePeople = () => Object.values(HOUSE);

// ---------- lift A, as the house sees it ----------
// pos is a floor index (0 the roof, 7 the basement); doors open on `at`
// `guest`: the stop it stands at is for a guest (a walk-on on a round). The
// IT floor draws its own lift from the simulation's state, which a guest
// never touches, so its doors open for a guest by this (render/live.js).
export const CAB = { pos: FLOORS.indexOf('eg'), to: null, open: 0, want: 0, queue: [], riders: [], dwell: 0, guest: false, own: false };
export const STAIR_DOORS = Object.fromEntries(FLOORS.map(f => [f, 0]));
export const HOIST_CAGE = { pos: FLOORS.indexOf('eg'), to: null, riders: [], stuck: false };
export const FI = f => FLOORS.indexOf(f);
/** How far the cab's doors stand open on this floor. */
export const cabOpenAt = f => (Math.round(CAB.pos) === FI(f) ? CAB.open : 0);

export function callCab(p, from, to) { CAB.queue.push({ p, from, to }); }
/** Out of the queue for the cabin: whoever is taken away before it came. */
export function outOfQueue(p) {
  for (let i = CAB.queue.length - 1; i >= 0; i--) if (CAB.queue[i].p === p) CAB.queue.splice(i, 1);
}
/** Out of the lift's books: whoever a scene or the evening takes away while
 *  they wait for the cabin or ride in it. */
export function offTheLift(p) {
  outOfQueue(p);
  for (let i = CAB.riders.length - 1; i >= 0; i--) if (CAB.riders[i].p === p) CAB.riders.splice(i, 1);
  p.inCab = false;
}
export function stepCab(dt) {
  if (CAB.to === null && CAB.open <= 0 && CAB.queue.length) CAB.to = FI(CAB.queue[0].from);
  if (CAB.to !== null && CAB.open <= 0) {
    const d = CAB.to - CAB.pos, s = dt / 0.9;
    if (Math.abs(d) <= s) {
      CAB.pos = CAB.to; CAB.to = null; CAB.want = 1; CAB.dwell = 1.4;
      const met = [...CAB.queue.map(q => [q.from, q.p]), ...CAB.riders.map(r => [r.to, r.p])].filter(([f]) => FI(f) === CAB.pos).map(([, p]) => p);
      CAB.guest = met.some(p => !!p.walkOn);
      // and one of the house on an errand; whoever goes up to be the simulation's comes in its own lift
      CAB.own = met.some(p => !p.walkOn && !p.plan.some(st => st[0] === 'hide' && st[1] === 'up'));
    }
    else CAB.pos += Math.sign(d) * s;
  }
  if (CAB.want) { CAB.open = Math.min(1, CAB.open + dt / 0.35); if (CAB.open >= 1) { CAB.dwell -= dt; if (CAB.dwell <= 0) cabAtDoors(); } }
  else if (CAB.open > 0) CAB.open = Math.max(0, CAB.open - dt / 0.35);
}
// the doors stand open: who gets out, who gets in, then on to the next stop
export function cabAtDoors() {
  const here = FLOORS[Math.round(CAB.pos)];
  // whoever goes up to be the simulation's is taken over by it up there
  // (goUp); everybody else walks out, a guest or one of the house on an
  // errand of their own: an extra on the way to the coffee lost the rest of
  // its plan here and stood invisible by the lift until lunch
  for (const r of CAB.riders.filter(r => r.to === here && here === 'og2' && !r.p.walkOn && r.p.plan.some(st => st[0] === 'hide' && st[1] === 'up'))) { CAB.riders.splice(CAB.riders.indexOf(r), 1); r.p.inCab = false; r.p.floor = 'og2'; r.p.state = 'free'; r.p.plan = r.p.plan.filter(st => st[0] === 'hide'); }
  // (side by side, or two of them were one figure with four arms)
  let out = 0;
  for (const r of CAB.riders.filter(r => r.to === here)) { const p = r.p, side = [0, -13, 11][out++ % 3]; CAB.riders.splice(CAB.riders.indexOf(r), 1); Object.assign(p, { floor: here, x: LIFT_A + side * 0.7, y: 106, visible: true, inCab: false, state: 'free', wait: 0, sit: false }); p.path = [{ x: LIFT_A + 4 + side, y: 120 }]; }
  // nobody gets in who is about on a floor again: the boss, let go by a
  // scene while he stood in the queue, walked to his desk, sat down, and was
  // taken into the cabin from his chair when the doors opened on his floor
  for (let i = CAB.queue.length - 1; i >= 0; i--) if (CAB.queue[i].p.state === 'free') CAB.queue.splice(i, 1);
  for (const q of CAB.queue.filter(q => q.from === here)) { CAB.queue.splice(CAB.queue.indexOf(q), 1); CAB.riders.push(q); q.p.inCab = true; q.p.visible = false; q.p.path = []; }
  CAB.want = 0;
  if (CAB.riders.length) CAB.to = FI(CAB.riders[0].to);
}

// ---------- planning: a plan is a list of steps, as on the IT floor ----------
// ['walk', x, y] on the current floor · ['ride', floor] by lift or stairs ·
// ['sit', dir] · ['stand'] · ['wait', minutes] · ['hide'] · ['emote', kind] ·
// ['pose', pose, what they hold, dir, sit] what the hands do at a stop (the guests' rounds)
// The IT floor has two doors in its walls, and its own people go through
// them (sim/life.js routeTo); whoever of the house walks there does too.
export const IT_DOORS = [[300, 118], [520, 120]];
export function walkTo(p, x, y) {
  const lane = 124 + (houseRng() - 0.5) * 6;
  const doors = p.floor === 'og2' ? IT_DOORS.filter(([dx]) => dx > Math.min(p.x, x) && dx < Math.max(p.x, x)) : [];
  if (p.x > x) doors.reverse();
  // a place wholly behind what stands at the lane (Gabi's chair behind the
  // reception counter), from behind it too: straight along there, the ways
  // going round whatever is in between. The lane point, moved out in front,
  // took her round the counter's end and back before nearly every deed. A
  // chair at a desk is not behind it but in its margin, and keeps the lane
  const b = doors.length ? null : blocksOn(p.floor).find(o => x > o[0] && x < o[1] && lane < o[3]);
  if (b && y < b[2] && p.y < b[2]) p.path = Math.abs(p.x - x) < 12 && Math.abs(p.y - y) < 6 ? [{ x, y, way: true }] : [{ x, y }];
  else p.path = [...(doors.length ? doors.map(([dx, dy]) => ({ x: dx, y: dy })) : [{ x, y: inFront(p.floor, x, lane) }]), { x, y }];
  p.sit = false; p.pose = 'idle';
}
export function ride(p, to) {
  if (p.floor === to) return;
  // nobody rides or climbs sitting: whoever sat at a desk until the simulation took them
  p.sit = false; p.pose = 'idle';
  const stairs = onFoot(p, Math.abs(FI(to) - FI(p.floor)));
  if (stairs) { p.state = 'stairs'; p.stairTo = to; p.stairT = 2.2 * Math.abs(FI(to) - FI(p.floor)); STAIR_DOORS[p.floor] = 1.2; p.visible = false; return; }
  p.state = 'lift'; callCab(p, p.floor, to);
}
// a plan to stand on `place`, from wherever the person is
export function planTo(p, place) {
  const t = placeNamed(place); if (!t) return [];
  const steps = [];
  if (t.floor !== p.floor) {
    const stairs = onFoot(p, Math.abs(FI(t.floor) - FI(p.floor)));
    steps.push(['walk', stairs ? STAIRWELL : LIFT_A + 5, stairs ? 114 : 122], ['ride', t.floor]);
  }
  steps.push(['walk', t.x, t.y]);
  return steps;
}
export function sitAt(p, place) { const steps = planTo(p, place); steps.push(STANDS.has(p.id) ? ['stand'] : ['sit', SEAT_DIR[place] ?? 1]); return steps; }

// what the simulation is about to ask of a person: the next scheduled minute
export function nextCall(id) {
  const s = SCHED.find(s => s.c.id === id);
  // (and in the game what the week's lines are about to ask, week/week.js
  // nextSummons: the recorded days have those people vanish from their chairs)
  return Math.min(s?.list.find(([at], i) => i >= s.i && !hooks.noCall?.(id, at))?.[0] ?? Infinity, hooks.nextSummons?.(id) ?? Infinity);
}

// ---------- one person, one tick ----------
// states: out (not in the building), free (somewhere in the house, following
// a plan), lift / stairs (on the way between floors), up (gone up to the IT
// floor, waiting for the simulation to bring them on), og2 (the simulation
// has them), gone (left for the day)
export const homePlace = p => placeNamed(HOME[p.id] || 'canteenTable1');
export const leaving = p => { const l = daytimeOf(p.id)?.[1]; return env.time >= (l ?? 1040); };
export const goUp = p => planTo(p, STAIR_PEOPLE.has(p.id) ? 'og2.stairs' : 'og2.liftA').concat([['hide', 'up']]);
// Müller and Kevin have no place downstairs: with time on their hands there
// they have a coffee in the canteen, on a chair, and go up again
export const goHome = p => HOME[p.id] ? sitAt(p, HOME[p.id]) : mealAt(p, 10 + houseRng() * 10, false).concat(goUp(p));

// ---------- the canteen ----------
// what comes over the counter is whatever the microwave has thawed (the
// cook's day, sim/everyday.js); three bring their own
export const DISHES = ['slice', 'burger', 'hotdog', 'bowl', 'bread'];
export const OWN_FOOD = { elster: 'tupper', torben: 'bowl', chantal: 'yoghurt' };
// the far chairs first, then the near ones the guests' rounds sit on (sim/guests.js)
const SEAT_ORDER = [2, 3, 6, 7, 4, 0, 1, 5];
/** Which chair is whose meal, until when: booked as the plan is made, so
 *  two who set off at once do not walk to one chair. */
export const BOOKED = new Map();
const near = (x, y, [sx, sy], dx = 4) => Math.abs(x - sx) < dx && Math.abs(y - sy) < 3.5;
/** Somebody sits on the chair at `s` ([x, y]), or is on the way to it;
 *  `but` is a person who does not count, or a test for those who do not. */
export function seatTaken(s, but = null) {
  const mine = typeof but === 'function' ? but : q => q === but;
  for (const q of [...Object.values(HOUSE), ...Object.values(WALKERS)]) {
    if (mine(q) || q.floor !== 'eg' || !q.visible) continue;
    if (q.sit && near(q.x, q.y, s)) return true;
    const end = q.path?.[q.path.length - 1];
    if (end && near(end.x, end.y, s, 5)) return true;
  }
  return false;
}
/** A free chair for a guest, the nearest to the x their round names, booked
 *  for so many minutes; null with every chair taken (sim/guests.js). */
export function takeChair(g, x, minutes) {
  const i = CANTEEN_SEATS.map((s, k) => k).filter(k => { const b = BOOKED.get(k); return (!b || b.id === g.id || env.time >= b.till) && !seatTaken(CANTEEN_SEATS[k], g); })
    .sort((a, b) => Math.abs(CANTEEN_SEATS[a][0] - x) - Math.abs(CANTEEN_SEATS[b][0] - x))[0];
  if (i === undefined) return null;
  BOOKED.set(i, { id: g.id, till: env.time + minutes + 10 });
  return i;
}
export const freeChair = (g, i) => { if (BOOKED.get(i)?.id === g.id) BOOKED.delete(i); };
const seatFree = (i, id) => { const b = BOOKED.get(i); return (!b || b.id === id || env.time >= b.till) && !seatTaken(CANTEEN_SEATS[i], HOUSE[id]); };
/** A meal (or, `eats` false, a coffee) of so many minutes on a free chair of
 *  the canteen, the dish from the counter first. With every chair taken the
 *  tray goes to the desk; whoever has none stands at the menu board. */
export function mealAt(p, minutes, eats = true) {
  const own = eats && OWN_FOOD[p.id], picked = !eats ? 'mug' : own || housePick(DISHES);
  // what a life does at the counter first (hooks.atCounter, sim/lives.js, the
  // game's only): no draw of houseRng, so the recorded days see nothing
  const first = eats && !own ? hooks.atCounter?.(p) : null, food = first?.food ?? picked;
  const steps = [];
  if (eats && !own) {
    steps.push(...planTo(p, 'counter'));
    steps[steps.length - 1][1] = 40 + houseRng() * 70;
    steps.push(['pose', 'idle', null, -1], ...(first?.steps ?? []), ['wait', 1 + houseRng() * 1.5], ['hands', 'idle', food]);
  }
  const free = SEAT_ORDER.filter(i => seatFree(i, p.id)), i = free.length ? free[Math.floor(houseRng() * Math.min(3, free.length))] : null;
  const from = steps.length ? { id: p.id, floor: 'eg' } : p;
  if (i === null) {
    if (!HOME[p.id]) return [...planTo(from, 'menuBoard'), ['hands', 'drink', food], ['wait', 1], ['hands', 'idle', food], ['wait', minutes / 2], ['hands', 'drink', food], ['wait', 1], ['hands', 'idle', null]];
    const stands = STANDS.has(p.id);
    return [...steps, ...planTo(from, HOME[p.id]), ['pose', 'idle', food, homeDir(p.id), !stands], ...bites(food, minutes), ...(stands ? [['stand']] : [['sit', homeDir(p.id)]])];
  }
  const [x, y, dir] = CANTEEN_SEATS[i];
  BOOKED.set(i, { id: p.id, till: env.time + minutes + 30 });
  steps.push(...(steps.length ? [['walk', x, y]] : planTo(p, 'counter').slice(0, -1).concat([['walk', x, y]])));
  steps.push(['do', q => { q.x = x; q.y = y; }], ['pose', 'idle', food, dir, true], ...bites(food, minutes));
  if (eats) steps.push(['hands', 'idle', 'mug'], ...bites('mug', 4 + houseRng() * 4));
  steps.push(['hands', 'idle', null], ['do', q => { if (BOOKED.get(i)?.id === q.id) BOOKED.delete(i); }]);
  return steps;
}
/** Eating or drinking, a bite or a sip and the time between, for so many minutes. */
function bites(food, minutes) {
  const out = [];
  for (let t = 0; t < minutes;) { const a = 0.5 + houseRng() * 0.6, b = 1.2 + houseRng() * 2.4; out.push(['hands', 'drink', food], ['wait', a], ['hands', 'idle', food], ['wait', b]); t += a + b; }
  return out;
}
export const goOut = p => planTo(p, 'entrance').concat([['walk', OUTSIDE.to, 132], ['hide', 'gone']]);

export function think(p, dt) {
  const c = CH[p.id], [arrive] = daytimeOf(p.id) || [null], t = env.time;
  // the IT floor has them: the house waits. And forgets a ride it had
  // waited for: Markus, taken up while he stood in the queue on his own
  // floor, was fetched there by the cabin when the IT floor gave him back,
  // let out upstairs and sat down at his desk's x, on the wrong floor.
  // Whoever already rides stays in the cabin: Müller's arrival hands him to
  // the IT floor as he gets in, and the camera rides up with him (inCab)
  // (and so it has whoever a scene there hides: Müller, whom an answer plays
  // on another floor, came out of the lift downstairs a second time)
  if (c && ((!c.off && c.visible) || hooks.sceneHides?.(p.id))) { outOfQueue(p); Object.assign(p, { visible: false, state: 'og2', plan: [], path: [], wait: 0 }); return; }
  if (p.state === 'gone' || p.state === 'lift' || p.state === 'stairs' || p.state === 'scene' || p.state === 'gala' || p.state === 'galaBack') return;
  if (p.state === 'og2' || (p.state === 'up' && (t - p.upSince > 25 || hooks.upForNothing?.(p)))) {
    // off the IT floor again, or never called after all (which the game knows
    // as soon as the call has passed, sim/everyday.js): out of its lift or its
    // stairwell. A trip of the game's lives (sim/lives.js tripOf) takes them
    // where it goes instead of home
    const trip = p.state === 'og2' && !leaving(p) ? hooks.tripOf?.(p) ?? null : null;
    // in the game nobody is handed to a lift with the sign on it (sim/broken.js)
    const byStairs = liftOut() || (c ? Math.abs(c.x - STAIRWELL) < 30 : STAIR_PEOPLE.has(p.id)), dest = leaving(p) ? 'eg' : trip ? trip.floor : homePlace(p).floor;
    Object.assign(p, { floor: 'og2', x: byStairs ? STAIRWELL : LIFT_A, y: 106, visible: false, path: [], wait: 0, sit: false, pose: 'idle' });
    if (byStairs) { p.state = 'stairs'; p.stairTo = dest; p.stairT = 2.2 * Math.abs(FI(dest) - FI('og2')); STAIR_DOORS.og2 = 1.2; }
    else { p.state = 'lift'; callCab(p, 'og2', dest); }
    const there = { id: p.id, floor: dest };
    p.plan = leaving(p) ? goOut(there) : trip ? trip.plan(there) : goHome(there);
    return;
  }
  if (p.state === 'up') return;
  if (p.state === 'out') {
    const soon = c && nextCall(p.id) > t && nextCall(p.id) - t < 30;
    if (arrive !== null ? t >= arrive && !leaving(p) : c && c.off && t >= 440 && t < 900 && soon) {
      Object.assign(p, { floor: 'eg', x: OUTSIDE.from, y: 132, visible: true, state: 'free', dir: -1 });
      p.plan = soon ? goUp(p) : goHome(p);
    }
    return;
  }
  if (p.plan.length || p.path.length || p.wait > 0) return;
  if (leaving(p)) { p.plan = goOut(p); return; }
  // the schedule wants them on the IT floor soon: up they go
  const call = c ? nextCall(p.id) : Infinity;
  if (call > t && call - t < 10 + 1.2 * Math.abs(FI('og2') - FI(p.floor))) { p.plan = goUp(p); return; }
  // lunch in the canteen, unless a life of the game's has them eat at their
  // place today (hooks.skipsLunch, sim/lives.js: Gabi on Thursday and Friday)
  if (LUNCH[p.id] && !p.lunchDone && t >= LUNCH[p.id] && t < LUNCH[p.id] + 40 && !hooks.skipsLunch?.(p.id)) {
    p.lunchDone = true;
    p.plan = mealAt(p, 16 + houseRng() * 12).concat(goHome({ id: p.id, floor: 'eg' }));
    return;
  }
  // at the place: now and then an errand
  // (in the game sim/everyday.js finds them more to do than this)
  if (!hooks.everyday && ERRANDS[p.id] && houseRng() < dt * 0.012) {
    const e = housePick(ERRANDS[p.id]);
    p.plan = planTo(p, e).concat([['emote', housePick(['...', '?', 'idea', 'note'])], ['wait', 3 + houseRng() * 6]], goHome({ id: p.id, floor: placeNamed(e).floor }));
  }
}

export function nextHouseStep(p) {
  const st = p.plan.shift(); if (!st) return;
  const [k, a, b] = st;
  if (k === 'walk') walkTo(p, a + (houseRng() - 0.5) * 4, b);
  else if (k === 'ride') ride(p, a);
  else if (k === 'sit') { p.sit = true; p.dir = a || 1; p.pose = 'type'; }
  else if (k === 'stand') { p.sit = false; p.pose = 'idle'; p.dir = homeDir(p.id); }
  else if (k === 'wait') p.wait = a;
  else if (k === 'emote') { p.emote = a; p.emoteT = 2; p.emoteAge = 0; if (p.emoteReal) p.emoteReal = false; }
  else if (k === 'hide') { p.visible = false; p.state = a; p.upSince = env.time; }
  // four more for the game's everyday (sim/everyday.js): which way to look,
  // what the hands do without getting up, something to call, something to wait for
  else if (k === 'face') p.dir = a;
  else if (k === 'hands') { p.pose = a; if (b !== undefined) p.prop = b; }
  else if (k === 'do') a(p);
  else if (k === 'until') { if (!a() && b > 0) { p.plan.unshift(['until', a, b - 0.25]); p.wait = 0.25; } }
  else if (k === 'pose') { const [, , inHand, dir, sit] = st; p.pose = a; p.prop = inHand ?? null; if (dir) p.dir = dir; p.sit = !!sit; }
}

function bubbleRuns(p, dt) { if (p.emoteT > 0 && !p.emoteReal) { p.emoteT -= dt; p.emoteAge += dt; if (p.emoteT <= 0) p.emote = null; } }
export function stepHousePerson(p, dt) {
  if (p.state === 'stairs') {
    p.stairT -= dt;
    if (p.stairT <= 0) { STAIR_DOORS[p.stairTo] = 1.2; Object.assign(p, { floor: p.stairTo, x: STAIRWELL, y: 116, visible: true, state: 'free' }); p.path = [{ x: STAIRWELL - 6, y: 122 }]; if (p.stairTo === 'og2' && p.plan[0]?.[0] === 'hide') p.plan = [['hide', p.plan[0][1]]]; }
    return;
  }
  // waiting for the cabin nothing new begins, but a blink and a bubble end
  if (p.state === 'lift') { if (p.blink > 0) p.blink -= dt; bubbleRuns(p, dt); return; }
  if (p.path.length) {
    if (!p.path[0].way) onWay(p, p.floor);
    const q = p.path[0], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy), s = p.speed * dt * (p.pace && !p.act ? p.pace : 1);
    if (Math.abs(dx) > 0.5) p.dir = dx > 0 ? 1 : -1;
    const fromX = p.x, fromY = p.y;
    if (d <= s) { p.x = q.x; p.y = q.y; p.path.shift(); } else { p.x += dx / d * s; p.y += dy / d * s; }
    countStride(p, fromX, fromY);
    p.walkT += dt;
  } else { p.walkT = 0; endStride(p); }
  if (p.wait > 0) p.wait -= dt;
  p.blinkAt -= dt; if (p.blinkAt <= 0) { p.blink = 0.12; p.blinkAt = 2.5 + houseRng() * 3.5; } if (p.blink > 0) p.blink -= dt;
  bubbleRuns(p, dt);
  if (p.state === 'free' && !p.path.length && p.wait <= 0 && p.plan.length) nextHouseStep(p);
}

// the house's tick, wired by the page and by the game (hooks.house)
export function stepHouse(dt) {
  stepCab(dt);
  for (const f of FLOORS) if (STAIR_DOORS[f] > 0) STAIR_DOORS[f] = Math.max(0, STAIR_DOORS[f] - dt);
  for (const p of housePeople()) { think(p, dt); stepHousePerson(p, dt); }
}

// a new day: everybody outside, the lift on the ground floor
// who a scene sent home for the day (a staging line's `away`): the morning
// builds the house anew and lets them in again
export const AWAY = new Set();

export function resetHouse() {
  houseRng = rng(0x40053);
  AWAY.clear(); BOOKED.clear();
  Object.assign(HOIST_CAGE, { pos: FI('eg'), to: null, riders: [], stuck: false });
  for (const id of Object.keys(HOUSE)) HOUSE[id] = housePerson(id);
  Object.assign(CAB, { pos: FI('eg'), to: null, open: 0, want: 0, queue: [], riders: [], dwell: 0, guest: false, own: false });
  for (const f of FLOORS) STAIR_DOORS[f] = 0;
}
