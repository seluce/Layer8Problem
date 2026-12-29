// The walk-ons' own days (src/sim/guests.js), in a fresh process: the table
// against the house and the art, every weekday played through, and what a
// scene does to somebody who is on a round.
// node tools/bench/guests.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let seed = 23 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, W, chars, CH } = await import('../../src/sim/state.js');
const { update } = await import('../../src/sim/loop.js');
const { log } = await import('../../src/sim/life.js');
const { rng } = await import('../../src/core/util.js');
const { hooks } = await import('../../src/core/hooks.js');
const { CANTEEN_SEATS, PLACES, FLOORS, STAIRWELL, placeNamed, roomAt, isSet } = await import('../../src/sim/places.js');
const { WW } = await import('../../src/sim/world.js');
const O = await import('../../src/sim/offstage.js');
const G = await import('../../src/sim/guests.js');
const WK = await import('../../src/sim/walkons.js');
const GA = await import('../../src/sim/gala.js');
const SC = await import('../../src/sim/scene.js');
const { STAGING } = await import('../../src/staging/index.js');
const { elevBroken } = await import('../../src/week/calendar.js');
const stage = await import('../../src/stage.js');
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 6).join(' | ')); } };
const until = t => { let n = 0; while (env.time < t && n++ < 60000) update(0.05); };
const forSecs = s => { for (let i = 0; i < Math.round(s / 0.05); i++) update(0.05); };
/** A weekday from its morning, on the stage's own wiring, the clock running. */
const day = d => { stage.startDay({ dayIndex: d + 1, storyFlags: {} }); stage.endDay(); };
const stopsOf = r => [...(r.home ? [[r.home[0], 1, r.home[1], r.home[2], r.home[3]]] : []), ...r.rounds.flatMap(v => v.stops)];
const everyStop = Object.entries(G.ROUNDS).flatMap(([id, r]) => stopsOf(r).map(s => ({ id, place: s[0], minutes: s[1], pose: s[2] || 'idle', prop: s[3] || null, o: s[4] || {} })));

// ---------- the table ----------
const FIG = src('art/figures.js');
const POSES = new Set(['idle', ...[...FIG.slice(FIG.indexOf('export function armsFor'), FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1])]);
const PROPS = new Set([...FIG.slice(FIG.indexOf('export function prop('), FIG.indexOf('export function drawChar')).matchAll(/case '(\w+)'/g)].map(m => m[1]));
const ICONS = new Set([...FIG.slice(FIG.indexOf('export const ICONS'), FIG.indexOf('export const ICOL')).matchAll(/^\s+'?([^':\s]+)'?: \[/gm)].map(m => m[1]));
check('the art was read: poses, props and faces', () => assert.ok(POSES.size > 20 && PROPS.size > 30 && ICONS.size >= 9, `${POSES.size} ${PROPS.size} ${ICONS.size}`));
check('every guest is a walk-on without a place of their own, and every such walk-on has a day or is named here', () => {
  const free = Object.keys(WK.WALKONS).filter(WK.inScene);
  assert.deepEqual(G.GUEST_IDS.filter(id => !free.includes(id)), []);
  // the fire brigade's commander comes for a fire and for nothing else,
  // Kai-Uwe in his beige suit for Markus's scene (the consultant has the round),
  // and Möller, the external man in Miller's shirt, for the story he shadows him in
  assert.deepEqual(free.filter(id => !G.ROUNDS[id]), ['kaiuwe', 'firefighter', 'moeller']);
  assert.equal(free.length, 31);
});
check('every stop is at a place of the house, never in a set', () => {
  const bad = everyStop.filter(s => { const p = placeNamed(s.place); return !p || isSet(p.floor) || !FLOORS.includes(p.floor); }).map(s => `${s.id} ${s.place}`);
  assert.deepEqual(bad, []);
});
check('every stop stays inside the house once it is moved', () => {
  const bad = everyStop.filter(s => { const p = placeNamed(s.place), x = p.x + (s.o.dx || 0), y = p.y + (s.o.dy || 0); return x < 14 || x > WW - 14 || y < 116 || y > 152; }).map(s => `${s.id} ${s.place}`);
  assert.deepEqual(bad, []);
});
check('every pose, everything held and every face is drawn', () => {
  const bad = [...everyStop.filter(s => !POSES.has(s.pose)).map(s => `${s.id} pose ${s.pose}`), ...everyStop.filter(s => s.prop && !PROPS.has(s.prop)).map(s => `${s.id} prop ${s.prop}`),
    ...everyStop.filter(s => s.o.emote && !ICONS.has(s.o.emote)).map(s => `${s.id} face ${s.o.emote}`),
    ...Object.entries(G.ROUNDS).filter(([, r]) => r.carries && !PROPS.has(r.carries)).map(([id, r]) => `${id} carries ${r.carries}`)];
  assert.deepEqual(bad, []);
});
check('every time is a time of the working day, every weekday a weekday', () => {
  const bad = [];
  for (const [id, r] of Object.entries(G.ROUNDS)) {
    for (const d of [...(r.days || []), ...r.rounds.flatMap(v => v.days || [])]) if (!(d >= 0 && d <= 4)) bad.push(`${id} day ${d}`);
    for (const v of r.rounds) { if (!(v.at >= 450 && v.at <= 1040)) bad.push(`${id} at ${v.at}`); for (const s of v.stops) if (!(s[1] >= 3 && s[1] <= 25)) bad.push(`${id} ${s[0]} for ${s[1]}`); }
    if (r.home && !(r.in >= 430 && r.in < (r.out ?? 1150) && (r.out === null || r.out <= 1040))) bad.push(`${id} in ${r.in} out ${r.out}`);
    if (!r.home && (r.in != null || r.out != null)) bad.push(`${id} has hours without a place`);
    if (!r.home && !r.rounds.length) bad.push(`${id} has nothing to do`);
  }
  assert.deepEqual(bad, []);
});
check('nobody of the house and no other guest has a guest\'s place', () => {
  const homes = Object.entries(G.ROUNDS).filter(([, r]) => r.home).map(([id, r]) => { const p = placeNamed(r.home[0]), o = r.home[3] || {}; return { id, floor: p.floor, x: p.x + (o.dx || 0), y: p.y + (o.dy || 0) }; });
  const own = Object.entries(O.HOME).map(([id, name]) => ({ id, ...PLACES[name] }));
  const bad = homes.flatMap(h => [...homes, ...own].filter(q => q.id !== h.id && q.floor === h.floor && Math.abs(q.x - h.x) < 12 && Math.abs(q.y - h.y) < 8).map(q => `${h.id} on ${q.id}`));
  assert.deepEqual(bad, []);
});
check('no round is planned onto somebody\'s own place: the step aside is for chance, not for the table', () => {
  const homes = [...Object.entries(G.ROUNDS).filter(([, r]) => r.home).map(([id, r]) => { const p = placeNamed(r.home[0]), o = r.home[3] || {}; return { id, floor: p.floor, x: p.x + (o.dx || 0), y: p.y + (o.dy || 0) }; }),
    ...Object.entries(O.HOME).map(([id, name]) => ({ id, ...PLACES[name] }))];
  const bad = everyStop.filter(s => G.ROUNDS[s.id].rounds.some(v => v.stops.some(st => st[0] === s.place))).flatMap(s => {
    const p = placeNamed(s.place), x = p.x + (s.o.dx || 0), y = p.y + (s.o.dy || 0);
    return homes.filter(h => h.id !== s.id && h.floor === p.floor && Math.abs(h.x - x) < 12 && Math.abs(h.y - y) < 8).map(h => `${s.id} at ${s.place} on ${h.id}'s place`);
  });
  assert.deepEqual(bad, []);
});
// A place is where a guest spends hours: a pose that is one motion - the cup at
// the lips, the arm up into the shelf - held that long stood in Frau Elster's
// room like a statue (the operator, 18.12.2026).
const ONE_MOTION = ['reach', 'drink', 'wave', 'cheer', 'point', 'show', 'clap', 'yell'];
check('nobody spends the day at their place in the middle of one motion', () => {
  assert.deepEqual(Object.entries(G.ROUNDS).filter(([, r]) => r.home && ONE_MOTION.includes(r.home[1])).map(([id, r]) => `${id} ${r.home[1]}`), []);
});
check('Frau Elster\'s two work the day round her, never half a day on one spot', () => {
  for (const id of ['sonntag', 'holger']) {
    const r = G.ROUNDS[id];
    const times = [r.in, ...r.rounds.map(v => v.at), r.out].sort((x, y) => x - y);
    assert.ok(r.rounds.length >= 4, `${id}: ${r.rounds.length} errands a day`);
    assert.ok(times.every(Number.isFinite), `${id}: a round without its time`);
    const longest = Math.max(...times.slice(1).map((t, i) => t - times[i]));
    assert.ok(longest <= 150, `${id}: ${longest} minutes at one spot`);
    assert.ok(r.rounds.some(v => v.stops.some(st => st[0] === 'elsterSeat')), `${id} never goes to her desk`);
  }
});
check('who waits for the lift with full hands is a guest', () => assert.deepEqual([...G.GUEST_LIFT].filter(id => !G.ROUNDS[id]), []));
check('the seeded pages of the identity check run without them, the game with them', () => {
  assert.ok(src('main.js').includes("if (!SEEDED) { hooks.guests = stepGuests;"));
  assert.ok(src('main.js').includes("export const SEEDED = new URLSearchParams(location.hash.slice(1)).has('seed');"));
  assert.ok(src('stage.js').includes('hooks.guests = stepGuests;'));
  assert.ok(readFileSync(new URL('../identity/make_pages.py', import.meta.url), 'utf8').includes('.get("seed")'));
});

// ---------- every weekday, played through ----------
function playDay(d, flags = {}) {
  stage.startDay({ dayIndex: d + 1, storyFlags: flags }); stage.endDay();
  const rec = { crowded: [], arrivals: 0, stepped: 0, waitedBefore: new Map(), walked: new Set(), rodeLift: new Set(),  today: Object.keys(G.TODAY), reached: new Set(), worst: 0, where: [], inHouse: [], liftSince: new Map(), longestLift: 0, doorsOpened: { lift: 0, stairs: 0 }, onIt: new Set(), moved: new Set() };
  const plan = Object.fromEntries(rec.today.map(id => [id, structuredClone(G.TODAY[id])]));
  let n = 0;
  while (env.time < 1150 && n++ < 60000) {
    update(0.05);
    if (O.CAB.guest && O.cabOpenAt('og2') > 0) rec.doorsOpened.lift++;
    if (G.GUEST_DOORS.stairs > 0) rec.doorsOpened.stairs++;
    for (const g of G.allGuests()) {
      if (!g.round) { rec.liftSince.delete(g); continue; }
      if (isSet(g.floor) || !FLOORS.includes(g.floor) || g.x < -2 || g.x > WW + 30) rec.where.push(`${g.walkOn} at ${g.floor} ${Math.round(g.x)}`);
      if (g.floor === 'og2' && g.visible) rec.onIt.add(g.walkOn);
      // the moment a stop begins: nobody may stand in them
      // (a mug is drunk from in sips: one stop, many waits)
      if (g.path.length) rec.walked.add(g);
      if (g.wait > 0 && !rec.waitedBefore.get(g) && rec.walked.delete(g) && !g.sit && !g.aside) { rec.arrivals++; if (G.standingNear(g, g.x)) rec.crowded.push(`${g.walkOn} on ${g.floor} at ${Math.round(g.x)}, ${env.time.toFixed(0)}`); }
      rec.waitedBefore.set(g, g.wait > 0);
      if (g.state === 'lift') rec.rodeLift.add(g.walkOn);
      if (g.state === 'lift') { if (!rec.liftSince.has(g)) rec.liftSince.set(g, env.time); rec.longestLift = Math.max(rec.longestLift, env.time - rec.liftSince.get(g)); } else rec.liftSince.delete(g);
      if (g.path.length) rec.moved.add(g.walkOn);
      if (g.wait > 0 || (!g.path.length && !g.plan.length && g.state === 'free')) rec.reached.add(`${g.walkOn}@${g.floor}:${Math.round(g.x / 6)}:${g.pose}`);
    }
    if (n % 400 === 0 && env.time > 540 && env.time < 960) rec.inHouse.push(G.allGuests().filter(g => g.round).length);
  }
  rec.left = G.allGuests().filter(g => g.round).map(g => g.walkOn);
  rec.stuck = G.allGuests().filter(g => g.round && (g.state === 'lift' || g.state === 'stairs')).map(g => g.walkOn);
  rec.cab = [...O.CAB.queue, ...O.CAB.riders].filter(q => q.p.walkOn).length;
  rec.plan = plan;
  return rec;
}
const WEEK = [0, 1, 2, 3, 4].map(d => playDay(d));
// on their feet a stop is reached within a step aside or three (stepBeside); a seat is where it is
const REACH = Math.max(...G.ELBOW_STEPS) + 6;
const hit = (rec, id, stop) => { const p = placeNamed(stop[0]), x = p.x + ((stop[4] || {}).dx || 0), pose = stop[2] || 'idle'; return [...rec.reached].some(k => { const [who, rest] = k.split('@'), [floor, gx, gp] = rest.split(':'); return who === id && floor === p.floor && gp === pose && Math.abs(+gx * 6 - x) <= ((stop[4] || {}).sit ? 9 : REACH); }); };
// a seat in the canteen is any chair that was free, and whoever a stop is told to may not be there
const stopped = (rec, id, s) => { const o = s[4] || {}, at = (dx, pose) => hit(rec, id, [s[0], 0, pose, null, { ...o, dx, sit: false }]);
  return s[0].startsWith('canteenTable') && o.sit ? CANTEEN_SEATS.some(c => hit(rec, id, [s[0], 0, 'drink', null, { ...o, dx: c[0] - PLACES[s[0]].x }])) || hit(rec, id, ['menuBoard', 0, 'drink'])
    : hit(rec, id, s) || (!!o.talk && !!G.STOP_FOR[s[0]] && at(o.dx, 'shrug')); };
check('who has a day today is whom the table gives that weekday', () => {
  for (let d = 0; d < 5; d++) {
    const want = Object.entries(G.ROUNDS).filter(([, r]) => !r.told && (!r.days || r.days.includes(d)) && (r.home || r.rounds.some(v => !v.days || v.days.includes(d)))).map(([id]) => id);
    assert.deepEqual(WEEK[d].today.slice().sort(), want.sort(), `day ${d}`);
  }
});
check('every round of every day reaches every one of its stops, with the hands the table gives', () => {
  const missed = [];
  for (let d = 0; d < 5; d++) for (const [id, p] of Object.entries(WEEK[d].plan)) {
    if (p.home && !hit(WEEK[d], id, [p.home[0], 0, p.home[1], p.home[2], p.home[3]])) missed.push(`day ${d}: ${id} never at home`);
    for (const t of p.tasks) for (const s of t.stops) if (!stopped(WEEK[d], id, s)) missed.push(`day ${d}: ${id} never at ${s[0]}`);
  }
  assert.deepEqual(missed, []);
});
check('at the end of the day only the night shift is still in the house, and nobody is in the lift', () => {
  for (let d = 0; d < 5; d++) assert.deepEqual([WEEK[d].left, WEEK[d].stuck, WEEK[d].cab], [['nightshift'], [], 0], `day ${d}`);
});
check('nobody stands where there is no house', () => assert.deepEqual(WEEK.flatMap(r => r.where).slice(0, 5), []));
check('nobody waits three quarters of an hour for the lift', () => assert.ok(Math.max(...WEEK.map(r => r.longestLift)) < 45, `${WEEK.map(r => r.longestLift.toFixed(0))}`));
check('between nine and four the house is never empty of them', () => assert.ok(Math.min(...WEEK.flatMap(r => r.inHouse)) >= 8, `${WEEK.map(r => Math.min(...r.inHouse))}`));
check('no two weekdays are the same day', () => {
  const sig = WEEK.map(r => [...r.reached].sort().join());
  assert.equal(new Set(sig).size, 5);
  // and each of them has somebody the day before did not
  for (let d = 1; d < 5; d++) assert.ok(WEEK[d].today.some(id => !WEEK[d - 1].today.includes(id)) || WEEK[d - 1].today.some(id => !WEEK[d].today.includes(id)), `day ${d}`);
});
check('guests come to the IT floor, and its doors open for them: the lift and the stairs', () => {
  for (let d = 0; d < 5; d++) assert.ok(WEEK[d].onIt.size >= 6 && WEEK[d].doorsOpened.lift > 0 && WEEK[d].doorsOpened.stairs > 0, `day ${d}: ${WEEK[d].onIt.size} ${JSON.stringify(WEEK[d].doorsOpened)}`);
});
check('nobody arrives at a stop into somebody who stands there', () => {
  assert.ok(WEEK.every(r => r.arrivals > 20), `${WEEK.map(r => r.arrivals)} arrivals`);
  assert.deepEqual(WEEK.flatMap((r, d) => r.crowded.map(c => `day ${d}: ${c}`)), []);
});
check('who has full hands rides, and so does who has four floors to go', () => {
  // the courier goes up on Tuesday and Thursday only: the other days he stops at reception
  for (let d = 0; d < 5; d++) assert.ok(WEEK[d].rodeLift.has('courier') === (d === 1 || d === 3) && WEEK[d].rodeLift.has('cleaner') && WEEK[d].rodeLift.size >= 4, `day ${d}: ${[...WEEK[d].rodeLift]}`);
});

// ---------- a chair, somebody to tell it to, a mug in sips ----------
check('two do not sit in one chair of the canteen, whoever comes second', () => {
  const g = WK.WALKERS.student, h = WK.WALKERS.carpenter, taken = [];
  O.BOOKED.clear();
  for (let i = 0; i < CANTEEN_SEATS.length; i++) taken.push(O.takeChair(i % 2 ? { id: `x${i}` } : { id: `y${i}` }, 160, 10));
  assert.deepEqual(taken.slice().sort(), CANTEEN_SEATS.map((_, i) => i), 'each chair once');
  assert.equal(O.takeChair(g, 160, 10), null, 'and none is left');
  O.freeChair({ id: 'y0' }, taken[0]); assert.equal(O.takeChair(h, 278, 10), taken[0]);
  O.BOOKED.clear();
});
check('a stop with something to tell is told to somebody, or to nobody at all', () => {
  const stops = Object.entries(G.ROUNDS).flatMap(([id, r]) => r.rounds.flatMap(v => v.stops.filter(s => s[4]?.talk && !s[4].with).map(s => `${id}@${s[0]}`)));
  const known = new Set([...Object.keys(G.STOP_FOR), 'coffee', 'cooler', 'hrCabinet', 'reception', 'waiting']);
  assert.deepEqual(stops.filter(s => !known.has(s.split('@')[1])), [], 'whose is it?');
  for (const [place, who] of Object.entries(G.STOP_FOR)) assert.ok(PLACES[place] && (O.HOUSE[who] || WK.WALKERS[who]), `${place} ${who}`);
});
check('nobody holds a mug to their lips for the whole of a stop', () => {
  const still = Object.entries(G.ROUNDS).flatMap(([id, r]) => r.rounds.flatMap(v => v.stops.filter(s => s[2] === 'drink').map(s => [id, G.stopSteps(WK.WALKERS[id], placeNamed(s[0]).floor, s)])));
  assert.ok(still.length >= 6);
  for (const [id, steps] of still) { let drinks = false; for (const st of steps) { if (st[0] === 'pose') drinks = st[1] === 'drink'; if (st[0] === 'wait' && drinks) assert.ok(st[1] <= G.PUFF.drag, `${id} for ${st[1]} s`); } }
});
// ---------- a smoke break ----------
check('a smoke break is drags between waits, and lasts as long as the stop says', () => {
  for (const minutes of [3, 8, 9, 12]) {
    const steps = G.puffs(minutes, 'idle', 'cigarette', 1);
    assert.equal(Math.round(steps.filter(s => s[0] === 'wait').reduce((t, s) => t + s[1], 0) * 1000), minutes * 1000, `${minutes} minutes`);
    const drags = steps.filter(s => s[0] === 'pose' && s[1] === 'drink');
    assert.ok(drags.length >= Math.floor(minutes / 3), `${drags.length} drags in ${minutes} minutes`);
    assert.ok(steps.filter(s => s[0] === 'pose').every(s => s[2] === 'cigarette' && s[3] === 1 && s[4] === false), 'a drag puts the cigarette down or steps aside');
  }
  const stop = G.stopSteps(WK.WALKERS.bernd, 'roof', ['smokers', 9, 'idle', 'cigarette', { dx: -8, dir: 1, smokes: true }], false);
  assert.ok(stop.some(s => s[0] === 'pose' && s[1] === 'drink' && s[2] === 'cigarette'), 'the stop does not smoke');
  assert.ok(!G.stopSteps(WK.WALKERS.bernd, 'roof', ['smokers', 9, 'idle', 'cigarette', { dx: -8, dir: 1 }], false).some(s => s[1] === 'drink'), 'without smokes it does');
});
{
  day(1); until(600);
  const b = WK.WALKERS.bernd, poses = new Set();
  let n = 0; while (env.time < 680 && n++ < 60000) { update(0.05); if (b.floor === 'roof' && b.visible && !b.path.length && b.prop === 'cigarette') poses.add(`${b.pose}:${b.prop}`); }
  check('Bernd smokes on the roof in the morning, the cigarette in his hand, now and then at his mouth', () => assert.deepEqual([...poses].sort(), ['drink:cigarette', 'idle:cigarette'], [...poses].join()));
}

// ---------- the lift out of order ----------
{
  // the technician's day: the sign hangs on the IT floor's lift (week/calendar.js)
  const rec = playDay(2, { path_elevator_tech: 2 });
  check('the sign hangs on the lift that day', () => assert.ok(elevBroken()));
  check('then every guest takes the stairs, the courier with his parcel too, and no door opens behind the sign', () => {
    assert.deepEqual([[...rec.rodeLift], rec.doorsOpened.lift], [[], 0]);
    assert.ok(rec.doorsOpened.stairs > 0 && rec.onIt.size >= 6);
  });
  check('and makes every stop all the same', () => {
    const missed = Object.entries(rec.plan).flatMap(([id, p]) => p.tasks.flatMap(t => t.stops.filter(st => !stopped(rec, id, st)).map(st => `${id} never at ${st[0]}`)));
    assert.deepEqual([missed, rec.left, rec.stuck], [[], ['nightshift'], []]);
  });
}

// ---------- the simulation and the house's dice ----------
const fnv = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; };
const record = withGuests => {
  seed = 5;
  stage.startDay({ dayIndex: 3, storyFlags: {} }); stage.endDay();
  if (!withGuests) hooks.guests = null;
  const snaps = [];
  let n = 0;
  while (env.time < 1150 && n++ < 60000) { update(0.05); if (n % 200 === 0) snaps.push(fnv(JSON.stringify([env.time.toFixed(3), W, chars.map(c => [c.id, +c.x.toFixed(3), +c.y.toFixed(3), c.visible, c.pose, c.sit, c.prop])]))); }
  return JSON.stringify([snaps, log.map(e => [+e.time.toFixed(3), e.key, e.x, e.weight, e.who])]);
};
check('the simulation is the same day with the guests as without them', () => {
  const a = record(true), b = record(false);
  assert.ok(a.length > 2000 && JSON.parse(a)[0].length > 60 && JSON.parse(a)[1].length > 20, `only ${a.length} characters recorded`);
  assert.equal(fnv(a), fnv(b));
});
check('a guest\'s steps do not move the house\'s dice', () => {
  // where a new day leaves the house's stream, once its people are made
  O.resetHouse();
  const fresh = O.houseRng();
  O.resetHouse(); G.resetGuests();
  // the guests alone, for a morning: the stream must still stand there
  env.time = 450;
  for (let i = 0; i < 6000; i++) { env.time += 0.03; G.stepGuests(0.05); }
  assert.ok(G.allGuests().filter(g => g.round).length >= 6, `${G.allGuests().filter(g => g.round).length} in the house`);
  assert.equal(O.houseRng(), fresh);
});
check('lending the stream gives it back, also after a throw', () => {
  const other = rng(99), own = O.houseRng;
  assert.equal(O.onStream(other, () => O.houseRng), other);
  assert.throws(() => O.onStream(other, () => { throw new Error('x'); }));
  assert.equal(O.houseRng, own);
});

// ---------- elbow room ----------
{
  day(1); until(600);
  const g = WK.WALKERS.vendor, me = CH.mueller;
  const put = (x, y) => Object.assign(g, { round: true, visible: true, state: 'free', floor: 'og2', x, y, path: [], plan: [], wait: 0 });
  check('Müller sits at his desk at ten', () => assert.ok(me.visible && !me.path.length, `${me.x}`));
  put(me.x + 3, me.y);
  check('a guest who would stand in him is seen to', () => assert.ok(G.standingNear(g, g.x)));
  G.stepBeside(g, 1);
  check('and takes a step to the side, away from what the stop looks at, into the clear', () => {
    assert.equal(g.path.length, 1);
    assert.ok(g.path[0].x < g.x && !G.standingNear(g, g.path[0].x) && roomAt('og2', g.path[0].x) === 'it', `${g.x} to ${g.path[0].x}`);
    assert.ok(G.ELBOW_STEPS.includes(Math.round(g.x - g.path[0].x)));
  });
  put(me.x + 3, me.y); G.stepBeside(g, -1);
  check('to the other side when the stop looks the other way', () => assert.ok(g.path[0].x > g.x));
  put(PLACES.ctrB.x, 150); G.stepBeside(g, 1);
  check('and stays where nobody is', () => assert.deepEqual([G.standingNear(g, g.x), g.path.length], [false, 0]));
  check('another guest counts, one floor up does not', () => {
    const o = WK.WALKERS.auditor;
    Object.assign(o, { round: true, visible: true, floor: 'og2', x: g.x + 4, y: g.y });
    assert.ok(G.standingNear(g, g.x));
    o.floor = 'og3'; assert.ok(!G.standingNear(g, g.x));
    // and neither does who only walks past
    Object.assign(o, { floor: 'og2', path: [{ x: 0, y: 0 }] }); assert.ok(!G.standingNear(g, g.x));
    Object.assign(o, { round: false, visible: false, state: 'out', path: [] });
  });
  Object.assign(g, { round: false, visible: false, state: 'out' });
  check('a seat and a place of one\'s own are where they are: only a stop on foot may be moved', () => {
    const steps = (stop, stay) => G.stopSteps(WK.WALKERS.sarah, 'og4', stop, stay).filter(st => st[0] === 'pose' && st.length > 3);
    assert.deepEqual([steps(['coffee', 5, 'drink'], false)[0][5], steps(['councilTable', 5, 'write', null, { sit: true }], false)[0][5], steps(['hrCabinet', 0, 'inspect'], true)[0][5]], [true, false, false]);
  });
}

// ---------- a scene and somebody on a round ----------
const open = (pool, id, info = {}) => stage.event('open', id, { pool, ...info });
const close = id => stage.event('close', id);
const courier = WK.WALKERS.courier, joerg = WK.WALKERS.joerg, juergen = WK.WALKERS.juergen, sarah = WK.WALKERS.sarah;
const drawnAnywhere = id => [...FLOORS, 'washroom'].flatMap(f => WK.walkersOn(f)).filter(w => w.walkOn === id).length;
const atStop = (g, place) => { const p = placeNamed(place); return g.round && g.floor === p.floor && !g.path.length && g.wait > 0; };
const runUntil = (f, max = 240) => { let n = 0; while (!f() && n++ < max * 20) update(0.05); return f(); };

{
  // the whole way: somebody stands at the coffee machine when Jürgen comes for his
  day(1);
  const blocker = WK.WALKERS.auditor, stop = G.ROUNDS.juergen.rounds[0].stops[0];
  Object.assign(blocker, { on: true, visible: true, floor: 'og2', x: PLACES.coffee.x + stop[4].dx, y: PLACES.coffee.y + stop[4].dy, path: [] });
  check('Jürgen finds somebody at the coffee machine and stands beside them, mug up, facing it as planned', () => {
    assert.ok(runUntil(() => juergen.round && juergen.floor === 'og2' && juergen.wait > 0 && !juergen.path.length, 400), `${juergen.floor} ${Math.round(juergen.x)} ${env.time.toFixed(0)}`);
    assert.ok(Math.abs(juergen.x - blocker.x) >= G.ELBOW_X && Math.abs(juergen.x - blocker.x) <= 50, `Jürgen at ${juergen.x}, the other at ${blocker.x}`);
    assert.ok(runUntil(() => juergen.pose === stop[2], 8), 'he never drinks');
    assert.deepEqual([juergen.prop, juergen.dir, roomAt('og2', juergen.x), juergen.talk > 0], [stop[3], stop[4].dir, 'kitchen', true]);
  });
  Object.assign(blocker, { on: false, visible: false });
}

day(1);   // Tuesday
check('on Tuesday at ten the courier stands at reception with a parcel', () => {
  assert.ok(runUntil(() => atStop(courier, 'receptionDesk'), 400), `courier ${courier.state} ${courier.floor} ${Math.round(courier.x)} at ${env.time.toFixed(0)}`);
  assert.deepEqual([courier.floor, courier.prop, courier.pose, env.time > 590 && env.time < 625], ['eg', 'box', 'show', true], `at ${env.time.toFixed(0)}`);
});
open('server', 'srv_sleep_2c');
check('a scene that wants him takes him from there: one courier, in the server room', () => {
  assert.deepEqual([courier.on, courier.floor, courier.state, drawnAnywhere('courier'), courier.plan.length, courier.wait], [true, 'ug', 'scene', 1, 0, 0]);
  assert.equal(roomAt('ug', courier.x), 'server');
});
forSecs(8);
check('and while the scene stands his round does not go on', () => assert.deepEqual([courier.on, courier.floor, courier.path.length], [true, 'ug', 0]));
check('the guests\' tick does not touch whom a scene has: not a step, not a blink', () => {
  const look = () => JSON.stringify([courier.x, courier.y, courier.path, courier.plan, courier.state, courier.wait, courier.pose, courier.prop, courier.blinkAt, courier.blink, courier.emote, courier.emoteT, courier.talk]);
  const before = look();
  for (let i = 0; i < 20; i++) G.stepGuests(0.25);
  assert.equal(look(), before);
});
close('srv_sleep_2c');
check('when it closes he leaves the house from where it left him', () => {
  assert.deepEqual([courier.on, courier.round, courier.state, courier.plan.at(-1)], [false, true, 'free', ['hide', 'out']]);
  assert.ok(runUntil(() => !courier.round, 200));
  assert.equal(drawnAnywhere('courier'), 0);
});
check('Jörg sits at his desk on the third floor', () => {
  assert.ok(runUntil(() => joerg.round && joerg.sit && joerg.floor === 'og3', 400));
  assert.deepEqual([joerg.pose, Math.abs(joerg.x - PLACES.eastSeat2.x) < 4], ['type', true]);
});
open('server', 'srv_raccoon_2a');
check('a scene takes him down to the racks', () => assert.deepEqual([joerg.on, joerg.floor, joerg.sit, drawnAnywhere('joerg')], [true, 'ug', false, 1]));
close('srv_raccoon_2a');
check('and afterwards he goes back up and sits down again, without leaving the house on the way', () => {
  assert.deepEqual([joerg.on, joerg.round, joerg.state, joerg.plan.some(st => st[0] === 'hide')], [false, true, 'free', false]);
  let left = false;
  assert.ok(runUntil(() => { if (!joerg.round || joerg.state === 'out' || joerg.floor === 'eg') left = true; return joerg.sit && joerg.floor === 'og3' && !joerg.path.length; }, 400), `${joerg.floor} ${joerg.state}`);
  assert.equal(left, false);
  assert.equal(joerg.pose, 'type');
});
check('who a scene brings on and who has no day today is gone with the scene, as before', () => {
  const auditor = WK.WALKERS.auditor;
  assert.ok(!G.TODAY.auditor && !auditor.round);
  open('server', 'srv_cable_2a');
  assert.deepEqual([auditor.on, drawnAnywhere('auditor')], [true, 1]);
  close('srv_cable_2a');
  assert.deepEqual([auditor.on, auditor.round, drawnAnywhere('auditor')], [false, false, 0]);
});

day(1);
check('somebody taken out of the lift is off its books', () => {
  assert.ok(runUntil(() => sarah.round && sarah.state === 'lift', 400), 'Sarah never rode the lift');
  open('coffee', 'cof_flirt_1');
  assert.deepEqual([sarah.on, sarah.visible, sarah.floor, [...O.CAB.queue, ...O.CAB.riders].some(q => q.p === sarah), sarah.inCab], [true, true, 'og2', false, false]);
  close('cof_flirt_1');
  forSecs(30);
  assert.ok(sarah.round && sarah.state !== 'scene');
});
check('Jürgen blocks the coffee machine', () => {
  assert.ok(runUntil(() => juergen.round && juergen.floor === 'og2' && juergen.wait > 0 && Math.abs(juergen.x - PLACES.coffee.x) < 10, 400), `${juergen.floor} ${Math.round(juergen.x)} ${env.time.toFixed(0)}`);
  assert.ok(juergen.prop === 'mug');
  // nobody is there: he talks to nobody
  let said = 0; runUntil(() => { said += juergen.talk > 0; return !G.company(juergen) && juergen.pose === 'drink'; }, 4);
  assert.equal(said, 0, 'he talks to himself');
});
open('coffee', 'cof_newbie_1');
const spots = SC.SCENE.people.map(e => e.spot);
forSecs(3);
check('a scene at the machine makes him step aside, inside the kitchen, and he stays in the picture', () => {
  assert.ok(spots.length >= 1);
  assert.ok(spots.every(s => Math.abs(s.x - juergen.x) >= G.ASIDE_X), `${Math.round(juergen.x)} against ${spots.map(s => Math.round(s.x))}`);
  assert.deepEqual([juergen.round, juergen.on, juergen.floor, roomAt('og2', juergen.x), juergen.visible], [true, false, 'og2', 'kitchen', true]);
});
close('cof_newbie_1');
check('and his round goes on after it', () => assert.ok(runUntil(() => juergen.floor === 'og1' && !juergen.path.length && juergen.pose === G.ROUNDS.juergen.home[1], 400), `${juergen.floor} ${juergen.state}`));

{
  day(1);
  assert.ok(runUntil(() => joerg.round && joerg.sit && joerg.floor === 'og3' && !joerg.path.length, 400));
  const home = { x: joerg.x, y: joerg.y };
  G.guestsAside([{ x: home.x + 2, y: home.y }], 'og3');
  check('a scene at a guest\'s own place gets them up and a step aside, inside their room', () => {
    assert.deepEqual([joerg.aside, joerg.sit, joerg.path.length, joerg.wait > 0], [true, false, 1, true]);
    assert.ok(Math.abs(joerg.path[0].x - home.x) >= G.ASIDE_X && roomAt('og3', joerg.path[0].x) === roomAt('og3', home.x), `${home.x} to ${joerg.path[0].x}`);
  });
  check('a scene on another floor leaves them where they are', () => {
    const before = [sarah.x, sarah.aside];
    G.guestsAside([{ x: sarah.x, y: sarah.y }], sarah.floor === 'og1' ? 'og5' : 'og1');
    assert.deepEqual([sarah.x, sarah.aside], before);
  });
  // the scene that sent them aside ends through the stage, as every scene does
  open('server', 'srv_sleep_2c'); forSecs(5); close('srv_sleep_2c');
  check('and when the scene closes they go back to it and sit down again', () => {
    assert.ok(runUntil(() => joerg.sit && !joerg.path.length && !joerg.plan.length, 60), `${joerg.x} ${joerg.sit}`);
    assert.deepEqual([joerg.aside, joerg.pose, Math.abs(joerg.x - home.x) < 4], [false, 'type', true]);
  });
}

{
  // on the way to the canteen's chair, and a scene wants the floor there: he
  // waved in the air beside it (the full run, 23.12.2026)
  day(2);
  const holger = WK.WALKERS.holger, bound = () => holger.round && holger.floor === 'eg' && holger.path.length > 0 && holger.plan[1]?.[0] === 'pose' && holger.plan[1][4] === true;
  check('whoever steps aside on the way to a chair does not sit down beside it', () => {
    assert.ok(runUntil(bound, 600), `${holger.floor} ${Math.round(holger.x)} ${env.time.toFixed(0)}`);
    G.guestsAside([{ x: holger.x + 2, y: holger.y }], 'eg');
    let sat = 0, waved = 0;
    runUntil(() => { sat += holger.sit; waved += holger.pose === 'wave'; return holger.floor !== 'eg'; }, 90);
    assert.deepEqual([sat, waved > 0, holger.floor !== 'eg'], [0, true, true], 'seated where no chair is, or his round ended there');
  });
}

day(4);   // Friday
until(700);
const before = G.allGuests().filter(g => g.round).length;
GA.enterGala();
forSecs(2);
check('the evening of the gala is the house\'s own: every guest is gone, and none comes in', () => {
  assert.ok(before >= 8, `${before} before`);
  assert.deepEqual([G.allGuests().filter(g => g.round).length, [...O.CAB.queue, ...O.CAB.riders].filter(q => q.p.walkOn).length], [0, 0]);
  forSecs(120);
  assert.equal(G.allGuests().filter(g => g.round).length, 0);
});
day(0);
check('a new day starts with everybody outside and Monday\'s table', () => {
  assert.equal(G.allGuests().filter(g => g.round || g.plan.length || g.path.length).length, 0);
  assert.ok(G.TODAY.consultant && !G.TODAY.auditor && G.TODAY.kowalski?.tasks.length === 1);
});
check('every scene that brings a guest on finds exactly one of them, whatever the hour', () => {
  const lines = Object.entries(STAGING).flatMap(([pool, t]) => Object.entries(t).filter(([, l]) => (l.walkOn || []).some(w => G.ROUNDS[w])).map(([id, l]) => [pool, id, l]));
  assert.ok(lines.length > 50, `${lines.length} lines`);
  const bad = [];
  for (const hour of [600, 780, 960]) {
    day(2); until(hour);
    for (const [pool, id, l] of lines) {
      open(pool, id);
      for (const w of l.walkOn.filter(w => G.ROUNDS[w])) if (drawnAnywhere(w) !== 1 || !WK.WALKERS[w].on) bad.push(`${id} at ${hour}: ${w} drawn ${drawnAnywhere(w)}`);
      close(id);
    }
  }
  assert.deepEqual(bad.slice(0, 5), []);
});


// ---------- shown out of the house ----------
// srv_bernd_1, the third answer: Bernd reported, the security guard walks him
// out, and he is not seen again that week (the game sends nothing of his)
{
  const WY = await import('../../src/sim/ways.js');
  const bernd = WK.WALKERS.bernd, guard = WK.WALKERS.security;
  const neverSeen = (id, t) => { let seen = 0, n = 0; while (env.time < t && n++ < 60000) { update(0.05); if (n % 20 === 0) seen += drawnAnywhere(id); } return seen; };
  day(2); until(600);   // Wednesday: the guard has a round of his own today
  check('on Wednesday morning Bernd is in the house', () => assert.ok(G.TODAY.bernd && runUntil(() => bernd.round && bernd.visible, 200)));
  open('server', 'srv_bernd_1');
  stage.event('answer', 'srv_bernd_1', { pool: 'server', index: 2 });
  check('reported, the guard stands behind him at the racks, facing the way he does, clear of the racks', () => {
    assert.deepEqual([guard.on, guard.floor, guard.dir, drawnAnywhere('security'), drawnAnywhere('bernd'), SC.SCENE.out], [true, bernd.floor, bernd.dir, 1, 1, ['bernd', 'security']]);
    assert.deepEqual([Math.sign(guard.x - bernd.x), Math.abs(guard.x - bernd.x)], [-bernd.dir, SC.OUT_BEHIND]);
    assert.deepEqual(WY.blocksOn(guard.floor).filter(b => WY.inBlock(b, guard.x, guard.y)), []);
  });
  close('srv_bernd_1');
  check('when the scene closes the two walk out together, a step apart all the way', () => {
    assert.deepEqual([bernd.on, guard.on, bernd.round, guard.round, bernd.plan.at(-1), guard.plan.at(-1), 'bernd' in G.TODAY, O.AWAY.has('bernd')],
      [false, false, true, true, ['hide', 'out'], ['hide', 'out'], false, true]);
    // on the same floor and both in sight, they never walk into each other;
    // only at the stairwell's door does the one come out where the other was
    // (8: closer than that and one stands inside the other; at a corner the
    // one behind cuts it and comes to within ten of the one ahead)
    let close = 0;
    const atDoor = w => Math.abs(w.x - STAIRWELL) < 14;
    assert.ok(runUntil(() => {
      if (bernd.visible && guard.visible && bernd.round && guard.round && bernd.floor === guard.floor && !atDoor(bernd) && !atDoor(guard) && Math.hypot(bernd.x - guard.x, bernd.y - guard.y) < 8) close++;
      return bernd.state === 'out' && !bernd.round && guard.state === 'out';
    }, 300), `${bernd.state} ${bernd.floor} / ${guard.state} ${guard.floor}`);
    assert.equal(close, 0, 'the two walked into each other');
  });
  check('and Bernd is not seen again that day, while the guard keeps his round', () => {
    assert.equal(neverSeen('bernd', 1000), 0);
    assert.ok(G.TODAY.security, 'the guard lost his own day');
  });
  stage.startDay({ dayIndex: 4, storyFlags: { path_bernd_snitch: 3 } }); stage.endDay();
  check('the next morning he does not come in at all', () => {
    assert.equal(neverSeen('bernd', 1000), 0);
    assert.ok(!('bernd' in G.TODAY));
  });
  day(3);
  check('without the flag he does', () => assert.ok(runUntil(() => bernd.round && bernd.visible, 400)));
  day(2); until(600);
  open('server', 'srv_bernd_1');
  stage.event('answer', 'srv_bernd_1', { pool: 'server', index: 0 });
  check('another answer brings no guard and lets him go on with his day', () => {
    assert.deepEqual([guard.on, SC.SCENE.out], [false, null]);
    close('srv_bernd_1');
    assert.deepEqual([bernd.round, 'bernd' in G.TODAY, bernd.plan.at(-1)?.[1] === 'out'], [true, true, false]);
  });
}

// ---------- kept somewhere by a line ----------
// cof_juergen_1, the second answer: Jürgen lurks at the water dispenser with
// his heat pump until he has told it (src/traces/lines/coffee.js `waits`),
// and makes his rounds from there instead of from his own place
{
  const { MARK_LINES } = await import('../../src/traces/lines/index.js');
  const j = WK.WALKERS.juergen, [place, , , o] = MARK_LINES.path_juergen_listen.waits;
  const lurk = { floor: placeNamed(place).floor, x: placeNamed(place).x + o.dx };
  const own = { floor: placeNamed(G.ROUNDS.juergen.home[0]).floor, x: placeNamed(G.ROUNDS.juergen.home[0]).x + (G.ROUNDS.juergen.home[3].dx || 0) };
  const at = q => j.round && !j.on && j.floor === q.floor && Math.abs(j.x - q.x) < 3 && !j.path.length && !j.plan.length && j.state === 'free';
  day(1); until(600);
  check('on a morning without the line Jürgen is at his own place', () => assert.ok(runUntil(() => at(own), 200)));
  open('coffee', 'cof_juergen_1');
  stage.event('answer', 'cof_juergen_1', { pool: 'coffee', index: 1 });
  close('cof_juergen_1');
  check('listened to, he goes to the water dispenser from the scene and waits there', () => assert.ok(runUntil(() => at(lurk), 300), `${j.floor} ${Math.round(j.x)} ${j.state}`));
  until(830);
  check('his round at the counter starts from there and ends there again', () => {
    assert.ok(runUntil(() => j.floor === placeNamed('counter').floor && j.wait > 0, 200), 'never at the counter');
    assert.ok(runUntil(() => at(lurk), 300), `${j.floor} ${Math.round(j.x)}`);
  });
  open('coffee', 'cof_juergen_2b');
  close('cof_juergen_2b');
  check('once he has told it, he goes back to his own place', () => assert.ok(runUntil(() => at(own), 300), `${j.floor} ${Math.round(j.x)}`));
  stage.startDay({ dayIndex: 3, storyFlags: { path_juergen_listen: 2 }, seen: [] }); stage.endDay();
  check('the next morning, the story not told yet, he comes in to the water dispenser', () => assert.ok(runUntil(() => at(lurk), 400)));
  stage.startDay({ dayIndex: 3, storyFlags: { path_juergen_listen: 2 }, seen: ['cof_juergen_2b'] }); stage.endDay();
  check('told on an earlier day, to his own place', () => assert.ok(runUntil(() => at(own), 400)));
  // late in the morning, when no round of his falls into the half minute
  day(1); until(680);
  open('coffee', 'cof_juergen_1');
  stage.event('answer', 'cof_juergen_1', { pool: 'coffee', index: 0 });
  close('cof_juergen_1');
  check('another answer leaves him his own place', () => { assert.ok(runUntil(() => at(own), 300)); forSecs(30); assert.ok(at(own)); });
}

// ---------- kept waiting on the IT floor ----------
// cof_gabi_sad_1, the first answer: Gabi comes up at her hours and waits
// beside the fridge until she has asked about the pot; after "only hot
// water" Frau Elster stands at the machine with her clipboard
// (src/traces/lines/coffee.js `lurks`, src/week/week.js LURK)
{
  const { MARK_LINES } = await import('../../src/traces/lines/index.js');
  const WEEK = await import('../../src/week/week.js');
  const { ROUTINE } = await import('../../src/sim/life.js');
  const spotOf = f => { const l = MARK_LINES[f]?.lurks; if (!l) return { x: NaN, y: NaN }; const [place, pose, inHand, o] = l, p = placeNamed(place); return { x: p.x + (o.dx || 0), y: p.y + (o.dy || 0), dir: o.dir, pose, inHand }; };
  const gabi = CH.gabi, elster = CH.elster, gs = spotOf('path_gabi_listen'), es = spotOf('path_elster_audit_lie');
  const at = (c, q) => c.visible && !c.off && !c.path.length && Math.abs(c.x - q.x) < 2 && Math.abs(c.y - q.y) < 2;
  // runs the game's clock up to t and says when c first stood at q on the
  // way (from the lift to the fridge takes her a quarter of an hour)
  const firstAt = (c, q, t) => { let n = 0, when = null; while (env.time < t && n++ < 60000) { update(0.05); if (when === null && at(c, q)) when = env.time; } return when; };
  const seen = (c, q, t) => firstAt(c, q, t) !== null;
  // and whether c came up for a lurk at all on the way (one that turns back
  // at once never stands still at the spot)
  const lurked = (c, t) => { let n = 0, was = false; while (env.time < t && n++ < 60000) { update(0.05); if (c.act?.label === 'lurk') was = true; } return was; };
  const answer = (id, index, t) => { until(t); open('coffee', id); stage.event('answer', id, { pool: 'coffee', index }); close(id); };
  check('their hours keep clear of their routine, their lunch and their day in the house', () => {
    const bad = [];
    for (const [who, { at: hours, way }] of Object.entries(WEEK.LURK)) {
      // up the way their own routine comes: Frau Elster takes the stairs
      const comes = ROUTINE[who].every(([, f]) => String(f).includes("['stairsOut']")) ? 'stairs' : ROUTINE[who].every(([, f]) => String(f).includes("['elevOut']")) ? 'elev' : null;
      if (way !== comes) bad.push(`${who}: way ${way}, the routine's ${comes}`);
      for (const t of hours) {
        const end = t + WEEK.LURK_MIN;
        for (const [r] of ROUTINE[who] || []) if (r > t - 15 && r < end + 15) bad.push(`${who} ${t}: routine at ${r}`);
        if (O.LUNCH[who] > t - 15 && O.LUNCH[who] < end + 15) bad.push(`${who} ${t}: lunch`);
        const [inAt, outAt] = O.DAYTIME[who];
        if (t < inAt + 30 || end + 15 > outAt) bad.push(`${who} ${t}: outside the day`);
      }
    }
    assert.deepEqual(bad, []);
    assert.deepEqual(WEEK.LURKS.map(l => l.flag), ['path_gabi_listen', 'path_elster_audit_lie']);
  });
  const [h1, h2, h3] = WEEK.LURK.gabi.at;
  day(1);
  check('without the line nobody comes up to wait', () => assert.equal(lurked(gabi, h3 + 30), false));
  day(1); answer('cof_gabi_sad_1', 0, h1 - 60);
  let came = null;
  check('listened to, she comes up at her hour and waits there, turned to the kitchen', () => {
    came = firstAt(gabi, gs, h1 + 25);
    assert.ok(came !== null, `${Math.round(gabi.x)} ${gabi.off}`);
    assert.deepEqual([gabi.dir, gabi.pose, gabi.prop], [1, 'idle', null]);
  });
  check('she stands there a while, and goes back down', () => {
    until(came + WEEK.LURK_MIN - 3); assert.ok(at(gabi, gs), 'gone too soon');
    until(came + WEEK.LURK_MIN + 10); assert.ok(!at(gabi, gs), 'still there');
  });
  check('at her next hour she is there again', () => assert.ok(seen(gabi, gs, h2 + 25)));
  open('coffee', 'cof_gabi_sad_2c');
  check('the follow-up takes her from there', () => assert.ok(gabi.act?.hold));
  close('cof_gabi_sad_2c');
  check('once she has asked, she does not come again that day', () => assert.equal(lurked(gabi, h3 + 30), false));
  stage.startDay({ dayIndex: 3, storyFlags: { path_gabi_listen: 2 }, seen: [] }); stage.endDay();
  check('the next morning, not asked yet, she waits at her first hour', () => assert.ok(seen(gabi, gs, h1 + 25)));
  stage.startDay({ dayIndex: 3, storyFlags: { path_gabi_listen: 2 }, seen: ['cof_gabi_sad_2c'] }); stage.endDay();
  check('asked on an earlier day, she does not', () => assert.equal(lurked(gabi, h3 + 30), false));
  day(1); answer('cof_gabi_sad_1', 0, h2 - 20);
  check('an answer just before her hour lets that hour go: she has only just gone down', () => assert.equal(lurked(gabi, h2 + 30), false));
  check('the next one she keeps', () => assert.ok(seen(gabi, gs, h3 + 25)));
  stage.startDay({ dayIndex: 3, storyFlags: { path_gabi_listen: 2 }, seen: [] }); stage.endDay();
  until(h1 - 5); open('reputation', 'x', { char: 'Gabi' });
  check('an hour she misses by more than LURK_LATE she lets go', () => {
    until(h1 + WEEK.LURK_LATE + 5); close('x');
    assert.equal(lurked(gabi, h2 - 10), false);
  });
  day(1); answer('cof_gabi_sad_1', 1, h1 - 60);
  check('another answer keeps her downstairs', () => assert.equal(lurked(gabi, h3 + 30), false));
  const [e1] = WEEK.LURK.elster.at;
  day(1); answer('cof_elster_audit_1', 1, e1 - 60);
  check('only hot water, he said: Frau Elster waits at the machine with her clipboard', () => {
    assert.ok(seen(elster, es, e1 + 25), `${Math.round(elster.x)} ${elster.off}`);
    assert.deepEqual([elster.dir, elster.pose, elster.prop], [1, 'idle', 'clipboard']);
  });
  day(1); answer('cof_elster_audit_1', 0, e1 - 60);
  check('a euro in the box, and she does not', () => assert.equal(lurked(elster, WEEK.LURK.elster.at[1] + 30), false));
}

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
