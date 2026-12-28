// What is out of order stays out of order (src/sim/broken.js): the table
// names what is there, every deed of the house asks it on its way out, and
// in the game's day nobody fetches a coffee from a dead machine, rides the
// lift with the sign on its doors, walks into a sealed server room or out
// through a door tied shut. Each of the four is held against the same day
// with the table switched off, so the measure is known to see something.
// node tools/bench/broken.test.mjs [--static] [--part=<name>]   (exit code 1 on a failure)
// The days do not need each other: each is a process of its own (parts.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { partsOf } from './parts.mjs';

let a = 5 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { hooks } = await import('../../src/core/hooks.js');
const { CH, PEOPLE, env } = await import('../../src/sim/state.js');
const { PLACES, ROOMS, placeNamed, roomAt } = await import('../../src/sim/places.js');
const { CAB, housePeople } = await import('../../src/sim/offstage.js');
const { allGuests, ROUNDS } = await import('../../src/sim/guests.js');
const { LIVES } = await import('../../src/lives/index.js');
const { GUEST_LIVES } = await import('../../src/lives/guests.js');
const { lifeTools, LIFE } = await import('../../src/sim/lives.js');
const { THINGS } = await import('../../src/art/things.js');
const { MARK_LINES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const B = await import('../../src/sim/broken.js');
const { gameStage, mountStage, playStage, jumpStage, watchStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 16).join(' | ')); } };
const src = f => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
const BROKEN = src('sim/broken.js');

console.log('\nWhat the table names');
check('every piece, room and spot before a door is one of the house', () => {
  for (const o of B.OUT_OF_ORDER) {
    assert.ok(typeof o.on === 'function' && o.id, `${o.id}: no state`);
    assert.ok(o.piece || o.room || o.lift || o.floor, `${o.id}: takes nothing away`);
    if (o.floor) { const p = placeNamed(o.before[0]); assert.ok(ROOMS[o.floor] && p && p.floor !== o.floor, `${o.id}: the spot before it is out there`); }
    if (o.piece) assert.ok(PLACES[o.piece], `${o.id}: no place ${o.piece}`);
    if (o.instead) assert.ok(PLACES[o.instead], `${o.id}: no place ${o.instead} to go instead`);
    if (o.room) {
      assert.ok(ROOMS[o.room[0]]?.some(r => Array.isArray(r) && r[0] === o.room[1]), `${o.id}: no room ${o.room}`);
      const p = placeNamed(o.before[0]);
      assert.ok(p && p.floor === o.room[0] && roomAt(o.room[0], o.before[1]) !== o.room[1], `${o.id}: the spot before the door is in the room`);
    }
  }
  assert.deepEqual(B.OUT_OF_ORDER.map(o => o.id).filter((id, i, l) => l.indexOf(id) !== i), [], 'an id twice');
});
check('every thing the table asks for is drawn by a line, so its state can come', () => {
  const asked = [...BROKEN.matchAll(/shows\('(\w+)'\)/g)].map(m => m[1]);
  assert.ok(asked.length >= 5, `only ${asked.length} things read`);
  const drawn = new Set([...Object.values(MARK_LINES), ...Object.values(MARK_DAYS)].flat().flatMap(l => [l.thing, l.also?.thing]).filter(Boolean));
  for (const t of asked) { assert.ok(THINGS[t], `${t}: no such thing`); assert.ok(drawn.has(t), `${t}: no line draws it`); }
  // the dead machine is every thing that unplugs it, through the one hook the display asks
  assert.match(BROKEN, /hooks\.coffeeUnplugged\?\.\(\)/);
  assert.ok(Object.values(THINGS).filter(t => t.unplugs).length >= 5);
});

// the rooms a shut room takes out of reach, written down here by hand and
// not worked out the way the table does: the server room and the archive
// behind it, which has no other way in
const SHUT = { server: ['server', 'archive'] };
// (and the roof, which goes as a whole floor)
const shut = (o, floor, x) => (o.floor ? floor === o.floor : !!o.room) && (!!o.floor || floor === o.room[0] && SHUT[o.id].includes(roomAt(floor, x)));
// the same deeds as the game writes them out, with the dice fixed
const tools = { ...lifeTools, spell: lo => lo, oneOf: list => list[0], chance: () => true, rain: false, time: 600, out: () => false };
const written = d => (typeof d.steps === 'function' ? d.steps(tools) : d.steps);
const KINDS = ['rituals', 'habits', 'visits', 'trips'];
const deeds = Object.values(LIVES).flatMap(l => KINDS.flatMap(kind => (l[kind] ?? []).map(d => ({ id: l.id, at: `${l.id}.${kind}.${d.name}`, floor: kind === 'visits' ? 'og2' : (l.floor ?? null), steps: written(d) }))));
const only = id => { hooks.outOfOrder = true; for (const o of B.OUT_OF_ORDER) { o.was ??= o.on; o.on = () => o.id === id; } };
const restore = () => { delete hooks.outOfOrder; for (const o of B.OUT_OF_ORDER) if (o.was) { o.on = o.was; delete o.was; } };
/** Every place a written-out deed comes to, in order, with its floor. */
function visits(steps, floor) {
  const out = [];
  let here = floor;
  for (const [k, x, y] of steps) {
    if (k === 'go' && placeNamed(x)) { here = placeNamed(x).floor; out.push({ floor: here, x: placeNamed(x).x, place: x }); }
    if (k === 'at' && here) out.push({ floor: here, x });
  }
  return out;
}

console.log('\nEvery deed asks');
check('outside the game nothing is out, whatever stands', () => {
  delete hooks.outOfOrder;
  for (const o of B.OUT_OF_ORDER) { o.was = o.on; o.on = () => true; }
  try {
    assert.deepEqual(B.outNow(), []);
    const steps = [['go', 'coffee'], ['hands', 'idle', 'mug'], ['home']];
    assert.equal(B.outOfOrder('markus', steps, 'og1'), steps);
    assert.equal(B.liftOut(), false);
  } finally { restore(); }
});
check('no deed of a life uses what is out: it gets as far as it, finds it so and goes home', () => {
  let cut = 0;
  for (const o of B.OUT_OF_ORDER.filter(x => !x.lift)) {
    only(o.id);
    try {
      for (const d of deeds) {
        const out = B.outOfOrder(d.id, d.steps, d.floor);
        const hit = visits(d.steps, d.floor).some(v => (o.piece && v.place === o.piece) || shut(o, v.floor, v.x));
        if (!hit) { assert.deepEqual(out, d.steps, `${d.at}: changed although it does not come to ${o.id}`); continue; }
        cut++;
        assert.equal(out.at(-1)[0], 'home', `${d.at}: not home after ${o.id}`);
        const inside = visits(out, d.floor).filter(v => shut(o, v.floor, v.x));
        assert.deepEqual(inside, [], `${d.at}: still in the ${o.id} room`);
        if (o.piece) {
          const i = out.findIndex(st => st[0] === 'go' && st[1] === o.piece);
          const after = out.slice(i + 1);
          assert.ok(!after.some(st => st[0] === 'go' && st[1] === o.piece), `${d.at}: back to the ${o.id} again`);
          assert.ok(!after.some(st => st[2] === 'mug' || st[2] === 'cigarette' || st[1] === 'pour'), `${d.at}: uses the ${o.id} all the same`);
          assert.ok(after.some(st => st[0] === 'emote'), `${d.at}: does not show it`);
        }
      }
    } finally { restore(); }
  }
  assert.ok(cut >= 6, `only ${cut} deeds come to anything the table has`);
});
check('a stop of a guest at what is out is a look there, or before the door', () => {
  let seen = 0;
  for (const o of B.OUT_OF_ORDER.filter(x => !x.lift)) {
    only(o.id);
    try {
      for (const r of Object.values(ROUNDS)) for (const task of r.rounds ?? []) for (const stop of task.stops) {
        const at = B.outOfOrderStop(stop), p = placeNamed(stop[0]);
        const hit = (o.piece && stop[0] === o.piece) || (!!p && shut(o, p.floor, p.x));
        if (!hit) { assert.equal(at, stop); continue; }
        seen++;
        assert.ok(at[2] !== 'drink' && at[3] === null && at[4].emote, `${stop[0]}: ${at[2]} with ${at[3]}`);
        if (o.before) assert.ok(!shut(o, placeNamed(at[0]).floor, placeNamed(at[0]).x + (at[4].dx ?? 0)), `${stop[0]}: still behind the door`);
      }
    } finally { restore(); }
  }
  assert.ok(seen >= 5, `only ${seen} stops of the guests met`);
});
check('the IT floor\'s routine keeps its way home and its lights, and leaves the coffee', () => {
  only('coffee');
  try {
    const arrival = [['elevOut'], ['go', 'coffee', 4], ['face', -1], ['pose', 'idle'], ['wait', 2.5], ['prop', 'mug'], ['go', 'itdoor'], ['do', noop], ['go', 'muellerSeat'], ['sit', 1, 'type']];
    const out = B.outOfOrderRun({ id: 'mueller' }, arrival);
    assert.deepEqual(out.slice(0, 3), arrival.slice(0, 3));
    assert.deepEqual(out.slice(-4), arrival.slice(-4));
    assert.ok(!out.some(st => st[0] === 'prop' && st[1] === 'mug') && out.some(st => st[0] === 'emote') && !out.some(st => st[0] === 'hands'));
  } finally { restore(); }
});
check('every way out of the house\'s deeds goes through the table', () => {
  assert.match(src('sim/everyday.js'), /stepsFor\(id, w\.own, w\.floor, outOfOrder\(id, /);
  assert.match(src('sim/everyday.js'), /stepsFor\(v\.id, true, 'og2', outOfOrder\(v\.id, /);
  assert.match(src('sim/life.js'), /if \(label !== 'trace' && label !== 'scene' && label !== 'everyday'\) steps = outOfOrderRun\(c, steps\);/);
  assert.match(src('sim/guests.js'), /const at = outOfOrderStop\(stop\);/);
  assert.match(src('sim/guests.js'), /!sign\.steps\.some\(st => st\[0\] === 'go' && blocks\(st\[1\]\)\)/);
  assert.equal((src('sim/lives.js').match(/guestRoom\(x\.place, g\) && !blocks\(x\.place\)/g) ?? []).length, 2, 'a guest\'s ritual and habit');
  assert.match(src('sim/lives.js'), /\(!spotFree\(d\.place, id\) \|\| blocks\(d\.place\)\)/);
  assert.match(src('sim/offstage.js'), /\|\| liftOut\(\);/);
  assert.match(src('sim/offstage.js'), /const byStairs = liftOut\(\) \|\| /);
  assert.match(src('embed.js'), /tripOf, outOfOrder: true \}\)/);
});

if (process.argv.includes('--static')) { console.log(failures ? `\n${failures} FAILED` : '\nall passed'); process.exit(failures ? 1 : 0); }

// ---------- the day, as the player watches it ----------
console.log('\nIn the game\'s day');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { mountStage(el()); playStage(true); } });
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(); } };
const CAREER = { days: 40, weeks: 6, badges: [], seen: [] };
const everybody = () => [...PEOPLE, ...housePeople(), ...allGuests().filter(Boolean)];
/** One day watched over `stretches`, `each` called every frame; `off` runs
 *  the same day with the table switched off. */
function watch({ start, stretches, each, off = false }) {
  gameStage.startDay({ dayIndex: 2, career: CAREER, ...start });
  gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
  if (off) delete hooks.outOfOrder;
  for (const [from, until] of stretches) {
    jumpStage(Math.max(0, from - env.time));
    while (env.time < until) { watchStage(null); watchStage({ who: 'mueller' }); run(240, each); }
  }
  watchStage(null);
  hooks.outOfOrder = true;
}
const near = (p, place, r = 9) => { const q = PLACES[place]; return p.visible && p.floor === q.floor && Math.abs(p.x - q.x) < r && Math.abs(p.y - q.y) < 8; };

// the machine dead of its scale (cof_entkalken_2b answer 0) the whole day
const kalk = { answers: [{ id: 'cof_entkalken_2b', k: 0, ago: 0 }] };
function coffees(off) {
  const was = new Map(), got = { cups: 0, came: new Set() };
  watch({ start: kalk, off, stretches: [[490, 640], [880, 940]], each: () => {
    for (const p of everybody()) {
      const at = near(p, 'coffee', 14);
      if (at) got.came.add(p.id);
      if (at && p.prop === 'mug' && was.get(p) !== 'mug') got.cups++;
      was.set(p, p.prop);
    }
  } });
  return got;
}
await part('the coffee machine', () => check('the machine dead of its scale: people come to it and nobody leaves with a coffee', () => {
  gameStage.startDay({ dayIndex: 2, career: CAREER, ...kalk });
  assert.ok(hooks.coffeeUnplugged?.(), 'the machine is not dead that day');
  const on = coffees(false), off = coffees(true);
  assert.ok(off.cups >= 2, `with the table off only ${off.cups} coffees: the measure sees nothing`);
  assert.equal(on.cups, 0, `${on.cups} coffees from a dead machine`);
  assert.ok(on.came.size >= 3, `only ${[...on.came]} came to it`);
}));

// the lift with its sign: path_elevator_tech set on Monday, Tuesday the second day
const sign = { storyFlags: { path_elevator_tech: 1 } };
function rides(off) {
  const got = { cab: 0, climbs: new Set() };
  watch({ start: sign, off, stretches: [[470, 560], [700, 790]], each: () => {
    got.cab += CAB.riders.length + CAB.queue.length;
    for (const p of housePeople()) if (p.state === 'stairs') got.climbs.add(p.id);
  } });
  return got;
}
await part('the lift', () => check('the lift with its sign: nobody rides it, the house climbs', () => {
  const on = rides(false), off = rides(true);
  assert.ok(off.cab > 0, 'with the table off nobody rides: the measure sees nothing');
  assert.equal(on.cab, 0, `${on.cab} frames of somebody in or waiting for the cabin`);
  assert.ok(on.climbs.size >= 4, `only ${[...on.climbs]} climbed`);
}));

// the server room sealed after the raccoon (srv_raccoon_2c answer 2)
const sealed = { answers: [{ id: 'srv_raccoon_2c', k: 2, ago: 0 }] }, SERVER = B.OUT_OF_ORDER.find(o => o.id === 'server');
function inside(off, stretch) {
  const got = new Set();
  watch({ start: sealed, off, stretches: [stretch], each: () => {
    for (const p of everybody()) if (p.visible && shut(SERVER, p.floor, p.x) && !p.act?.hold && p.state !== 'scene') got.add(p.id);
  } });
  return got;
}
for (const [half, stretch] of [['before lunch', [500, 720]], ['after it', [780, 960]]]) await part(`the server room, ${half}`, () => check(`the server room sealed: nobody goes in, nor to the archive behind it, ${half}`, () => {
  const on = inside(false, stretch), off = inside(true, stretch);
  assert.ok(off.size > 0, 'with the table off nobody goes in: the measure sees nothing');
  assert.deepEqual([...on], [], 'in the sealed room or behind it');
}));

// the courtyard door tied shut (path_door_zip, set on Monday)
const tied = { storyFlags: { path_door_zip: 1 } };
function smokes(off) {
  const got = { door: 0, front: 0, bowl: false };
  watch({ start: tied, off, stretches: [[620, 665], [850, 875]], each: () => {
    const e = housePeople().find(p => p.id === 'egon');
    if (e && e.prop === 'cigarette') { if (near(e, 'patioDoor', 12)) got.door++; if (near(e, 'entrance', 12)) got.front++; }
    if (LIFE.cues.patioOpen) got.bowl = true;
  } });
  return got;
}
await part('the courtyard door', () => check('the courtyard door tied shut: Egon smokes at the front door, and the saucer stays in', () => {
  gameStage.startDay({ dayIndex: 2, career: CAREER, ...tied });
  assert.ok(hooks.thingShown?.('patioTied'), 'the door is not tied that day');
  const on = smokes(false), off = smokes(true);
  assert.ok(off.door > 0, 'with the table off he does not smoke at the courtyard door: the measure sees nothing');
  assert.equal(on.door, 0, `${on.door} frames smoking in a door tied shut`);
  assert.ok(on.front > 0, 'he does not smoke at the front door');
  assert.equal(on.bowl, false, 'the cook opened the door for the cat');
}));

failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
