// How Müller gets to work (src/sim/coming.js, src/render/coming.js): five
// ways, one for each morning of a week, in the mood of the morning's text.
// Through the game's own entry.
// node tools/bench/coming.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
// what is filled is told to whoever listens, by its colour
let hear = null;
const ctx = fakeContext({ fillRect: (x, y, w, h) => hear?.(ctx.fillStyle, x, y, w, h) });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { SCENE } = await import('../../src/sim/scene.js');
const { CH } = await import('../../src/sim/state.js');
const { PLACES } = await import('../../src/sim/places.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { WEATHER, WEATHER_MOODS } = await import('../../src/sim/weather.js');
const { ARRIVAL } = await import('../../src/sim/arrival.js');
const { SHEETS } = await import('../../src/art/sprites.js');
const { cam } = await import('../../src/render/live.js');
const { gonePieces, replacedPieces } = await import('../../src/render/marks.js');
const { comingItems } = await import('../../src/render/coming.js');
const { STREET, passers } = await import('../../src/render/street.js');
const C = await import('../../src/sim/coming.js');
const { gameStage, mountStage, playStage, arriveStage, seatStage, stageClockIn } = await import('../../src/embed.js');
const { DB, loadCore, setLanguage, ensure } = await import('../../../src/data.js');

const S = await import('../../src/sim/state.js'), stageClock = () => S.clock;
let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
mountStage(el()); playStage(true); SHEETS.kept = false;

/** A morning of the game's on which he comes `way`, in this mood and weather. */
function morning(way, { mood = 'mood_normal_9', rain = false, dayIndex = 2, run = 'week1', ...rest } = {}) {
  const was = [C.WAY_OF[mood], WEATHER_MOODS[mood]];
  if (way) C.WAY_OF[mood] = way;
  WEATHER_MOODS[mood] = rain ? 'rain' : 'clear';
  gameStage.startDay({ dayIndex, mood, run, ...rest });
  arriveStage();
  if (was[0]) C.WAY_OF[mood] = was[0]; else delete C.WAY_OF[mood];
  if (was[1]) WEATHER_MOODS[mood] = was[1]; else delete WEATHER_MOODS[mood];
}
const seated = () => CH.mueller.visible && CH.mueller.sit && Math.abs(CH.mueller.x - PLACES.muellerSeat.x) < 2;
const cars = () => comingItems('eg', 0).length;
/** Steps until he sits, telling `each` the second; what went wrong on the way. */
function walkIn(each = noop, clockInAt = 9) {
  const h = HOUSE.mueller, bad = [];
  let x = null, y = null, t = 0;
  for (; t < 120 && ARRIVAL.on; t += 0.05) {
    if (t > clockInAt) stageClockIn(480);
    stepFrame(0.05);
    if (h.visible) { if (x !== null && Math.hypot(h.x - x, h.y - y) > 8) bad.push(`${t.toFixed(1)} s: from ${Math.round(x)},${Math.round(y)} to ${Math.round(h.x)},${Math.round(h.y)}`); x = h.x; y = h.y; } else x = null;
    if (h.visible && h.floor === 'eg' && h.x > 520 && h.x < 900 && h.y < 119 && !h.behindWall) bad.push(`${t.toFixed(1)} s: in the wall at ${Math.round(h.x)},${Math.round(h.y)}`);
    if (h.behindWall && h.x < C.BUS_STOP.door - 2) bad.push(`${t.toFixed(1)} s: behind the wall at ${Math.round(h.x)}`);
    each(t);
  }
  return { t, bad };
}

console.log('\nFive ways to work');
check('each week has every way once, and so have five days of the day mode', () => {
  const sorted = [...C.WAYS_IN].sort();
  for (let w = 1; w <= 60; w++) assert.deepEqual([1, 2, 3, 4, 5].map(d => C.wayOfDay(`week${w}`, d)).sort(), sorted, `week ${w}`);
  for (let b = 0; b < 40; b++) assert.deepEqual([0, 1, 2, 3, 4].map(d => C.wayOfDay(`day${b * 5 + d}`, 3)).sort(), sorted, `day ${b * 5}`);
  const weeks = new Set(Array.from({ length: 60 }, (_, w) => [1, 2, 3, 4, 5].map(d => C.wayOfDay(`week${w}`, d)).join()));
  assert.ok(weeks.size > 30, `only ${weeks.size} different weeks of sixty`);
});
for (const lang of ['de', 'en']) {
  await setLanguage(lang); await loadCore(); await ensure('moods');
  check(`every mood that is named here is in the ${lang} tree, and every kind of mood has its manner`, () => {
    const ids = new Set(DB.moods.map(m => m.id));
    for (const table of ['WAY_OF', 'TOLD', 'HAS', 'AT_GABI']) assert.deepEqual(Object.keys(C[table]).filter(id => !ids.has(id)), [], table);
    // the ordinary mornings have the choice, everybody else a manner of their own
    const plain = DB.moods.find(m => m.id === 'mood_normal_1').effect;
    assert.deepEqual(DB.moods.filter(m => C.ORDINARY.includes(C.mannerOf(m.id)) !== (m.effect === plain)).map(m => m.id), []);
    assert.ok(Object.values(C.WAY_OF).every(w => C.WAYS_IN.includes(w)));
    assert.ok(Object.values(C.AT_GABI).every(k => C.GREETINGS[k]));
  });
}

const KINDS = ['mood_normal_9', 'mood_aggro_2', 'mood_aggro_7', 'mood_aggro_10', 'mood_radar_1', 'mood_lazy_1', 'mood_lazy_7', 'mood_snack_1', 'mood_snack_4', 'mood_tickets_1', 'mood_noexcuse_1', 'mood_bonus_5'];
const slow = [], wrong = [], left = [];
let played = 0;
for (const way of C.WAYS_IN) for (const mood of KINDS) for (const rain of [false, true]) {
  morning(way, { mood, rain, dayIndex: 1 + played % 5 }); played++;
  const { t, bad } = walkIn(), name = `${way} ${mood}${rain ? ' in the rain' : ''}`;
  if (!seated()) wrong.push(`${name}: not at his desk`);
  if (t > 88) slow.push(`${name}: ${t.toFixed(0)} s`);
  wrong.push(...bad.slice(0, 1).map(b => `${name}: ${b}`));
  if (C.COMING.on || C.COMING.car || C.COMING.bus || C.COMING.brolly || C.COMING.eye || C.COMING.boxes || HOUSE.mueller.behindWall) left.push(name);
}
check(`by every way, in every mood and weather, he gets to his desk without a jump (${played} mornings)`, () => assert.deepEqual(wrong, []));
check('and in under a minute and a half', () => assert.deepEqual(slow, []));
check('nothing of it is left once he sits', () => assert.deepEqual(left, []));

const late = [];
for (const way of C.WAYS_IN) for (const after of [0, 1, 3, 5, 6, 7, 8, 10, 14, 20]) {
  morning(way, { rain: after % 2 === 0 && way !== 'bike' });
  for (let i = 0; i < after * 20 && ARRIVAL.on; i++) stepFrame(0.05);
  gameStage.startDay({ dayIndex: 2, mood: 'mood_normal_9', run: 'week1' }); seatStage();
  if (!seated() || C.COMING.on || HOUSE.mueller.behindWall || HOUSE.mueller.visible) late.push(`${way} after ${after} s`);
}
check('a new day begun at any point of the way finds him at his desk', () => assert.deepEqual(late, []));

console.log('\nWhat he came with');
check('without the car its place is empty all day, the bicycle on it if he rode', () => {
  for (const [way, gone] of [['parked', false], ['drive', false], ['foot', true], ['bus', true], ['bike', true]]) {
    morning(way); walkIn();
    assert.equal(gonePieces().has('muellerCar'), gone, way); assert.equal(replacedPieces().has('muellerCar'), gone, way);
    assert.equal(cars(), way === 'bike' ? 1 : 0, `${way}: ${cars()} things of it at his place`);
  }
});
check('while the car backs in, the one that stands there is not drawn as well', () => {
  morning('drive');
  const seen = [];
  walkIn(() => { if (C.COMING.car) seen.push(gonePieces().has('muellerCar')); });
  assert.ok(seen.length > 80 && seen.every(Boolean), `${seen.length} steps`);
  assert.ok(!gonePieces().has('muellerCar'), 'and it is gone afterwards');
});
check('a scene at his place has the car there, whatever he came with', () => {
  morning('bus'); walkIn();
  gameStage.event('open', 'lunch_sleep_car', { pool: 'lunch' });
  assert.equal(SCENE.at, 'parking');
  const during = gonePieces().has('muellerCar');
  gameStage.event('close', 'lunch_sleep_car');
  assert.ok(gonePieces().has('muellerCar'), 'and it stays when the scene is over');
  assert.equal(during, false);
});
check('where another car stands in his place he comes on foot, or by bus', () => {
  const ways = new Set();
  for (let w = 1; w < 9; w++) for (const dayIndex of [1, 2, 3, 4, 5]) { gameStage.startDay({ dayIndex, run: `week${w}`, answers: [{ id: 'call_diskret_3', k: 1, ago: 1 }] }); ways.add(C.COMING.way); }
  assert.deepEqual([...ways].sort(), ['bus', 'foot']);
});
check('nobody rides a bicycle in the rain', () => {
  morning('bike', { rain: true });
  assert.equal(WEATHER.now, 'rain'); assert.equal(C.COMING.way, 'drive');
});
check('the bus has the near lane to itself, from before it stops until it is gone', () => {
  let met = 0, stood = 0;
  for (const dayIndex of [1, 2, 3, 4]) { morning('bus', { dayIndex }); walkIn(() => { if (C.COMING.bus) { stood++; met += passers(stageClock()).filter(p => p.y === STREET.lanes[1].y).length; } }); }
  assert.ok(stood > 400, `${stood} steps`); assert.equal(met, 0);
});
check('in the rain he has an umbrella up until he is under the roof, but for the one morning without', () => {
  const under = [];
  morning('foot', { rain: true });
  walkIn(() => { if (C.COMING.brolly) under.push(HOUSE.mueller.x); });
  assert.ok(under.length > 10 && Math.min(...under) > 860 && Math.max(...under) > 900, `from ${Math.max(...under)} to ${Math.min(...under)}`);
  morning('bus', { rain: true, mood: 'mood_lazy_7' });
  let up = 0; walkIn(() => { up += C.COMING.brolly; }); assert.equal(up, 0);
});
check('Egon\'s three boxes go into the skip one by one', () => {
  morning('parked', { mood: 'mood_aggro_7' });
  const counts = [C.COMING.boxes]; let hands = 0;
  walkIn(() => { if (HOUSE.mueller.x > 600 && C.COMING.boxes !== counts.at(-1)) { counts.push(C.COMING.boxes); hands += HOUSE.mueller.prop === null || HOUSE.mueller.prop === 'parcel'; } });
  assert.deepEqual([counts, hands], [[3, 2, 1, 0], 3]);
});
check('whoever is not at the counter is looked for, not talked to', () => {
  const seen = new Set();
  for (const mood of ['mood_noexcuse_5', 'mood_bonus_5']) { morning('foot', { mood }); const g = HOUSE.gabi; walkIn(() => { g.visible = false; if (HOUSE.mueller.talk > 0 && Math.abs(HOUSE.mueller.x - 470) < 25) seen.add('talks'); if (HOUSE.mueller.pose === 'look') seen.add('looks'); }); g.visible = true; }
  assert.deepEqual([...seen], ['looks']);
});

check('and he stops talking once he has said it', () => {
  let on = 0, most = 0;
  for (const mood of ['mood_noexcuse_1', 'mood_noexcuse_5', 'mood_bonus_5']) { morning('foot', { mood }); on = 0; walkIn(() => { on = HOUSE.mueller.talk > 0 ? on + 0.05 : 0; most = Math.max(most, HOUSE.mueller.x > 400 ? on : 0); }); }
  assert.ok(most > 0.5 && most < 3, `${most.toFixed(1)} s in one go`);
});

console.log('\nIn the picture');
const frames = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(i / 20); } };
check('the camera is with him from the third second on, in the car, on the bus and on the bicycle too', () => {
  const lost = [];
  for (const way of C.WAYS_IN) {
    morning(way);
    frames(16, t => { if (t < 3.5) return; const h = HOUSE.mueller, at = h.visible ? h.x : C.COMING.eye?.x; if (at === undefined || Math.abs(cam.x - at) > 125) lost.push(`${way} ${t.toFixed(1)} s: ${Math.round(at)} seen from ${Math.round(cam.x)}`); });
  }
  assert.deepEqual(lost.slice(0, 5), []);
});
check('what he comes with is drawn: the bus, the bicycle\'s frame, the umbrella, the boxes, the coffee', () => {
  const colours = { bus: ['bus', {}, '#f2c94c'], bike: ['bike', {}, '#f08a2c'], umbrella: ['foot', { rain: true }, '#5a7fb0'], coffee: ['foot', { mood: 'mood_aggro_10' }, '#6b4022'], car: ['drive', {}, '#4f81bd'] };
  for (const [name, [way, o, colour]] of Object.entries(colours)) {
    let n = 0; morning(way, o); hear = c => { if (c === colour) n++; }; frames(17); hear = null;
    assert.ok(n > 20, `${name}: ${n} fills`);
  }
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
