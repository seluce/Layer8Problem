// The rare moments of the other floors (src/sim/moments.js and their
// pictures in src/render/moments.js), in a fresh process: the table against
// the house, the clock they are read off, how rare they are, the camera's
// look, and that the simulation never notices them.
// node tools/bench/moments.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let seed = 31 >>> 0, draws = 0;
Math.random = () => { draws++; seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, W, chars } = await import('../../src/sim/state.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { log } = await import('../../src/sim/life.js');
const { hooks } = await import('../../src/core/hooks.js');
const { FLOORS, ST, X_LEFT, X_RIGHT, roomAt } = await import('../../src/sim/places.js');
const { setDay } = await import('../../src/week/calendar.js');
const O = await import('../../src/sim/offstage.js');
const GA = await import('../../src/sim/gala.js');
const M = await import('../../src/sim/moments.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const stage = await import('../../src/stage.js');
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 6).join(' | ')); } };
const fnv = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; };
/** A weekday on the stage's own wiring, its clock running on its own. */
const day = d => { stage.startDay({ dayIndex: d + 1, storyFlags: {} }); stage.endDay(); };
/** Real seconds, as the page's frames hand them over. */
const frames = (secs, dt = 0.1) => { for (let i = 0; i < Math.round(secs / dt); i++) stepFrame(dt); };
/** Every moment that begins in a day, with the camera answering `looks`. */
const playDay = (d, looks = () => true, sky = null) => {
  day(d); if (sky) WEATHER.now = sky;
  const begun = [], offered = [];
  hooks.glance = g => { offered.push(g); return looks(g); };
  let last = null, n = 0;
  while (env.time < 1150 && n++ < 40000) {
    stepFrame(0.1);
    if (M.momentState.now !== last) { last = M.momentState.now; if (last) begun.push({ id: last.id, time: env.time, at: M.momentState.clock }); }
  }
  hooks.glance = null;
  return { begun, offered, secs: M.momentState.clock };
};

/** Steps the moments' clock until one plays; fails rather than waits for ever. */
const nextMoment = () => { for (let i = 0; i < 20000 && !M.momentState.now; i++) M.stepMoments(0.1); assert.ok(M.momentState.now, 'no moment in 2000 seconds'); return M.momentState.now; };

// ---------- the table ----------
const RENDER = src('render/moments.js');
const keysOf = name => { const i = RENDER.indexOf(`export const ${name} = {`); assert.ok(i >= 0, `${name} is gone`); const body = RENDER.slice(i, RENDER.indexOf('\n};', i)); return [...body.matchAll(/^ {2}(\w+)\(a\) \{/gm)].map(m => m[1]); };
check('eleven moments, each on a floor of its own kind, never the IT floor\'s', () => {
  const ids = M.MOMENTS.map(m => m.id);
  assert.equal(new Set(ids).size, ids.length, 'an id twice');
  assert.ok(ids.length >= 11, `${ids.length} moments`);
  for (const m of M.MOMENTS) {
    assert.ok(FLOORS.includes(m.floor) && m.floor !== 'og2', `${m.id} on ${m.floor}`);
    assert.ok(m.dur > 2 && m.dur < M.MOMENT_SLOT, `${m.id} lasts ${m.dur} s in windows of ${M.MOMENT_SLOT}`);
    assert.ok(m.look.x > X_LEFT && m.look.x < X_RIGHT && m.look.y > 20 && m.look.y < ST && m.look.z >= 1.2 && m.look.z <= 3, `${m.id} looked at from ${JSON.stringify(m.look)}`);
    assert.equal(typeof m.ok, 'function', `${m.id} has no condition`);
  }
  // every floor but the IT floor has one, so no floor stays dead
  assert.deepEqual(FLOORS.filter(f => f !== 'og2' && !M.MOMENTS.some(m => m.floor === f)), []);
});
check('every moment has its picture and its place among the furniture, under its id', () => {
  assert.deepEqual(keysOf('MOMENT_DRAW').sort(), M.MOMENTS.map(m => m.id).sort());
  const ys = RENDER.slice(RENDER.indexOf('export const MOMENT_Y = {'), RENDER.indexOf('};', RENDER.indexOf('export const MOMENT_Y = {')));
  assert.deepEqual([...ys.matchAll(/(\w+): [\d.]+/g)].map(m => m[1]).sort(), M.MOMENTS.map(m => m.id).sort());
});
check('the look of a moment is the room it plays in', () => {
  // the rooms the pictures are drawn in, by what they draw on
  const ROOM = { pigeons: 'roof_west', bird: 'smokers', gaper: 'roof_east', golf: 'ceo', fish: 'ceo', portrait: 'corridor', curtain: 'renovation', copier: 'open_plan_east', mindset: 'marketing', cat: 'parking', cat_in: 'reception', sparks: 'corridor' };
  for (const m of M.MOMENTS) assert.equal(roomAt(m.floor, m.look.x), ROOM[m.id] ?? roomAt(m.floor, m.look.x), `${m.id} looked at in ${roomAt(m.floor, m.look.x)}`);
  assert.deepEqual(Object.keys(ROOM).sort(), M.MOMENTS.map(m => m.id).sort());
});

// ---------- the clock ----------
check('which windows hold one, and which one they take, is read off the clock: the same day the same, another day not', () => {
  const ids = M.MOMENTS.map(m => m.id);
  const order = d => { setDay(d); return Array.from({ length: 300 }, (_, n) => M.momentWindow(n) ? M.momentPick(n, ids) : '-').join(','); };
  const mon = order(0);
  assert.equal(order(0), mon);
  assert.notEqual(order(1), mon);
  // the windows themselves, not only the picks, differ from day to day
  const windows = d => { setDay(d); return Array.from({ length: 300 }, (_, n) => +M.momentWindow(n)).join(''); };
  assert.notEqual(windows(1), windows(0));
  for (const d of [0, 1, 2, 3, 4]) {
    const got = order(d).split(',').filter(x => x !== '-');
    // about one window in six: a number of its own here, not the constant read back
    assert.ok(got.length > 300 / 6 * 0.6 && got.length < 300 / 6 * 1.5, `day ${d}: ${got.length} of 300 windows hold one`);
    // each of them comes, and none much oftener: over windows enough to tell
    const n = Object.fromEntries(ids.map(id => [id, 0])); let all = 0;
    for (let w = 0; w < 6000; w++) if (M.momentWindow(w)) { n[M.momentPick(w, ids)]++; all++; }
    for (const id of ids) assert.ok(n[id] > all / ids.length * 0.6 && n[id] < all / ids.length * 1.5, `day ${d}: ${id} ${n[id]} of ${all}`);
  }
  assert.equal(M.momentPick(7, []), null);
});
check('the moments roll no dice: not the page\'s, not the house\'s', () => {
  day(1);
  // where a new day leaves the house's stream: the moments must leave it there
  O.resetHouse();
  const fresh = O.houseRng();
  O.resetHouse();
  const before = draws;
  hooks.glance = () => true;
  for (let i = 0; i < 20000; i++) M.stepMoments(0.1);
  hooks.glance = null;
  assert.equal(draws, before, `${draws - before} draws of Math.random`);
  assert.equal(O.houseRng(), fresh);
  assert.ok(M.momentState.played.size > 0, 'not one moment in 2000 seconds');
});
check('a paused page holds the moments\' clock', () => {
  day(1);
  frames(5);
  const at = M.momentState.clock;
  env.paused = true; frames(30); env.paused = false;
  assert.equal(M.momentState.clock, at);
  frames(1);
  assert.ok(Math.abs(M.momentState.clock - at - 1) < 1e-6);
});

// ---------- how rare ----------
const week = [0, 1, 2, 3, 4].map(d => playDay(d));
const wet = [0, 1, 2].map(d => playDay(d, () => true, 'rain'));
check('a day brings a handful, each once, about two minutes apart', () => {
  for (const [d, { begun, secs }] of week.entries()) {
    const ids = begun.map(b => b.id);
    assert.equal(new Set(ids).size, ids.length, `day ${d}: ${ids.join(',')}`);
    assert.ok(ids.length >= 2 && ids.length <= M.MOMENTS.length, `day ${d}: ${ids.length} moments in ${secs.toFixed(0)} s`);
    for (let i = 1; i < begun.length; i++) assert.ok(begun[i].at - begun[i - 1].at >= M.MOMENT_SLOT - 1e-6, `day ${d}: two moments ${(begun[i].at - begun[i - 1].at).toFixed(1)} s apart`);
  }
});
check('two minutes or so between two moments, on the average of a week', () => {
  const gaps = week.flatMap(({ begun }) => begun.slice(1).map((b, i) => b.at - begun[i].at));
  const mean = gaps.reduce((a, b) => a + b, 0) / gaps.length;
  assert.ok(gaps.length >= 10 && mean > 75 && mean < 200, `${gaps.length} gaps, ${mean.toFixed(0)} s on average`);
});
check('a week shows every moment at least once, and the rain the one that needs it', () => {
  assert.ok(!week.some(w => w.begun.some(b => b.id === 'cat_in')), 'the cat came in out of a dry sky');
  const seen = new Set([...week, ...wet].flatMap(w => w.begun.map(b => b.id)));
  assert.deepEqual(M.MOMENTS.map(m => m.id).filter(id => !seen.has(id)), []);
});
check('each comes only where it can: the pigeons and the copier by day, the golf ball with the boss at his desk', () => {
  for (const { begun } of week) for (const b of begun) {
    if (b.id === 'pigeons') assert.ok(b.time >= 500 && b.time < 950, `pigeons at ${b.time}`);
    if (b.id === 'copier') assert.ok(b.time >= 470 && b.time < 1010, `the copier at ${b.time}`);
    if (b.id === 'golf') assert.ok(b.time >= 566 && b.time < 1085, `the golf ball at ${b.time}`);
  }
});
check('a moment the camera could not go and see may come again', () => {
  const { begun } = playDay(2, () => false);
  const ids = begun.map(b => b.id);
  assert.ok(ids.length > new Set(ids).size, `nothing came twice: ${ids.join(',')}`);
  assert.equal(M.momentState.played.size, 0);
});
check('the camera is offered each one as it begins: where, how near, for how long, and past the guests\' pause', () => {
  // the guests at their stops are offered looks the same way; these are the moments'
  const { begun, offered: all } = week[3], offered = all.filter(g => 'lookY' in g);
  assert.ok(all.length > offered.length, 'no guest was offered a look');
  assert.equal(offered.length, begun.length);
  for (const [i, g] of offered.entries()) {
    const m = M.MOMENTS.find(x => x.id === begun[i].id);
    const { lookHold, ...rest } = g;
    assert.deepEqual(rest, { floor: m.floor, x: m.look.x, lookY: m.look.y, lookZ: m.look.z, rare: true });
    assert.ok(lookHold <= Math.min(12, m.dur + 1) && lookHold > Math.min(12, m.dur + 1) - 0.11, `${m.id} held ${lookHold}`);
  }
  // what the camera reads must not be a guest's own field
  for (const k of ['lookY', 'lookZ', 'lookHold', 'rare']) assert.ok(!new RegExp(`\\.${k}\\b`).test(src('sim/guests.js')), `a guest has ${k}`);
});
check('a moment asks again while the camera is held, for the first part of it only, and shorter', () => {
  day(1);
  let answer = false; const asked = [];
  hooks.glance = g => { asked.push([M.momentState.clock - M.momentState.start, g.lookHold]); return answer; };
  const m = nextMoment();
  for (let i = 0; i < 10; i++) M.stepMoments(0.1);
  assert.ok(asked.length >= 10 && !M.momentState.played.has(m.id), `${asked.length} asks`);
  answer = true; M.stepMoments(0.1);
  const [a, hold] = asked.at(-1);
  assert.ok(M.momentState.played.has(m.id) && M.momentState.seen && Math.abs(hold - Math.min(12, m.dur - a + 1)) < 1e-9, `${m.id} seen at ${a} for ${hold}`);
  const n = asked.length; M.stepMoments(0.1);
  assert.equal(asked.length, n, 'asked again once seen');
  // and one the camera never comes to stops asking once it is too far on
  day(2); answer = false; asked.length = 0;
  const late = nextMoment();
  for (let i = 0; i < Math.ceil(late.dur * 10) + 5; i++) M.stepMoments(0.1);
  assert.ok(asked.length > 0 && asked.every(([x]) => x <= late.dur * M.MOMENT_LATE + 1e-9), `asked at ${asked.map(([x]) => x.toFixed(1)).join(',')}`);
  hooks.glance = null;
});
check('a moment ends on its own, and the next window decides afresh', () => {
  day(1);
  hooks.glance = () => true;
  const m = nextMoment();
  assert.ok(M.momentNow()?.[0] === m);
  M.stepMoments(m.dur + 0.05);
  assert.equal(M.momentNow(), null, `${m.id} still plays after ${m.dur} s`);
  hooks.glance = null;
});

// ---------- what the moments leave alone ----------
check('the gala has none', () => {
  day(4);
  hooks.glance = () => true;
  nextMoment();
  GA.GALA.on = true;
  assert.equal(M.momentNow(), null, 'the gala shows a moment that began before it');
  const before = M.momentState.played.size;
  // not one window of the evening may take a moment, seen or not
  let during = 0;
  for (let i = 0; i < 3000; i++) { M.stepMoments(0.1); if (M.momentState.now && M.momentState.clock - M.momentState.start < 0.15) during++; }
  assert.equal(during, 0, `${during} moments began during the gala`);
  assert.equal(M.momentState.played.size, before);
  GA.GALA.on = false;
  hooks.glance = null;
});
check('a new day starts their clock again, with every moment to come', () => {
  day(1); frames(300);
  assert.ok(M.momentState.clock > 0);
  day(2);
  assert.deepEqual({ ...M.momentState, played: [...M.momentState.played] }, { clock: 0, last: -1, now: null, start: 0, seen: false, played: [] });
});
const record = withMoments => {
  seed = 5;
  day(2);
  if (!withMoments) hooks.moments = null;
  hooks.glance = () => true;
  const snaps = [];
  let n = 0;
  while (env.time < 1150 && n++ < 60000) { stepFrame(0.05); if (n % 200 === 0) snaps.push(fnv(JSON.stringify([env.time.toFixed(3), W, chars.map(c => [c.id, +c.x.toFixed(3), +c.y.toFixed(3), c.visible, c.pose, c.sit, c.prop]), O.housePeople().map(p => [p.id, +p.x.toFixed(3), p.floor, p.visible])]))); }
  hooks.glance = null;
  return JSON.stringify([snaps, log.map(e => [+e.time.toFixed(3), e.key, e.x, e.weight, e.who])]);
};
check('the simulation is the same day with the moments as without them', () => {
  // the first day a process plays differs from the next with or without them,
  // so both are held against a day that is not the first
  record(false);
  const a = record(true), b = record(false);
  assert.ok(JSON.parse(a)[0].length > 60 && JSON.parse(a)[1].length > 20, `only ${a.length} characters recorded`);
  assert.equal(fnv(a), fnv(b));
});
check('the seeded pages of the identity check run without them, the game with them', () => {
  assert.ok(src('main.js').includes('if (!SEEDED) { hooks.guests = stepGuests; hooks.moments = stepMoments; }'));
  assert.ok(src('main.js').includes('resetMoments();'));
  assert.ok(src('stage.js').includes('hooks.moments = stepMoments;') && src('stage.js').includes('resetMoments();'));
  assert.ok(src('sim/loop.js').includes('hooks.moments?.(env.paused ? 0 : dt);'));
});

console.log(`  ${week.map((w, d) => `${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][d]} ${w.begun.map(b => b.id).join(' ')}`).join(' | ')}`);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
