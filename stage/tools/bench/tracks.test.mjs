// The tracks people carry in (src/sim/tracks.js, src/render/tracks.js),
// through the game's own entry: who leaves what and where, how it dries, how
// it gets upstairs, what a mop does to it, Egon's round, the cat, and what
// all of it costs a picture.
// node tools/bench/tracks.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = +(process.env.DICE ?? 9) >>> 0, draws = 0;   // DICE=<n> plays it with other dice
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const made = [];
const el = () => {
  const e = { width: 640, height: 360, clientWidth: 640, style: {}, calls: { rect: 0, clear: 0 }, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, appendChild: noop };
  const ctx = fakeContext({ fillRect: () => { e.calls.rect++; }, clearRect: () => { e.calls.clear++; } });
  ctx.canvas = e; e.getContext = () => ctx; made.push(e);
  return e;
};
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, env } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { WALKERS } = await import('../../src/sim/walkons.js');
const { POSTMAN, VISITOR } = await import('../../src/sim/goings.js');
const { ROUNDS } = await import('../../src/sim/guests.js');
const { GALA } = await import('../../src/sim/gala.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { doingOf, tickLives } = await import('../../src/sim/lives.js');
const M = await import('../../src/sim/moments.js');
const T = await import('../../src/sim/tracks.js');
const R = await import('../../src/render/tracks.js');
const { BUCKET_AT } = await import('../../src/lives/egon.js');
const { putStride } = await import('../../src/core/stride.js');
const E = await import('../../src/embed.js');
const { advance } = await import('../../src/stage.js');
const { TRACKS, SHOE, CARE, DOORSTEP, FAINT, mudOf, waterOf } = T;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const onFloor = f => TRACKS.floors[f]?.prints ?? [], dampOn = f => TRACKS.floors[f]?.damp ?? [];

const day = (sky, dayIndex = 2) => {
  E.gameStage.startDay({ dayIndex, answers: [], storyFlags: {}, seen: [], mood: null, run: 't1', month: 3 });
  WEATHER.now = sky;
};
/** The morning as the game plays it: he comes, and the house with him. */
const seenEver = [];
const go = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); tickLives(0.05); each(); } };
const watchPrints = () => { let n = 0; return () => { for (const f in TRACKS.floors) for (const q of TRACKS.floors[f].prints) if (q.n > n) seenEver.push({ ...q, floor: f }); n = TRACKS.n; }; };
const morning = (sky, each = watchPrints()) => {
  seenEver.length = 0;
  day(sky); E.arriveStage(); go(22, each); E.stageClockIn(480, null); WEATHER.now = sky; go(14, each);
};
E.mountStage(el()); E.playStage(true);

// ---------- what is worn ----------
console.log('\nThe shoes');
check('every sole is drawn, and everybody with one is somebody', () => {
  const people = new Set([...Object.keys(HOUSE), ...Object.keys(CH), ...Object.keys(ROUNDS), ...Object.keys(WALKERS), POSTMAN.id, VISITOR.id, 'cat']);
  assert.deepEqual([...new Set([...Object.values(SHOE), 'plain'])].filter(s => !R.SOLES[s]), []);
  assert.deepEqual(Object.keys(R.SOLES).filter(s => s !== 'plain' && !Object.values(SHOE).includes(s)), []);
  assert.deepEqual([...Object.keys(SHOE), ...Object.keys(CARE)].filter(id => !people.has(id)), []);
});
check('no two soles leave the same print', () => {
  const shapes = Object.entries(R.SOLES).map(([k, s]) => { const px = []; for (const [x, y, n] of s) for (let i = 0; i < n; i++) px.push(`${x + i}:${y}`); return [k, px.sort().join(' ')]; });
  assert.equal(new Set(shapes.map(s => s[1])).size, shapes.length, JSON.stringify(shapes));
});

// ---------- a wet morning ----------
console.log('\nA morning');
morning('clear');
check('on a dry morning nobody leaves anything', () => assert.deepEqual([TRACKS.n, seenEver.length, TRACKS.soles.size], [0, 0, 0]));
morning('rain');
const wet = [...seenEver];
check('out of the rain they leave their prints in the reception, many of them, each in their own shoes', () => {
  const eg = wet.filter(q => q.floor === 'eg'), who = new Set(eg.map(q => q.by));
  assert.ok(eg.length > 100 && who.size > 6, `${eg.length} prints of ${[...who]}`);
  assert.deepEqual(wet.filter(q => q.shoe !== (SHOE[q.by] ?? 'plain')).map(q => q.by), []);
  assert.ok(new Set(eg.map(q => q.shoe)).size >= 4, 'everybody in the same shoes');
});
check('mud by the door, less with every step, and only water by the lift', () => {
  const mean = (from, to) => { const l = wet.filter(q => q.floor === 'eg' && q.x >= from && q.x < to); assert.ok(l.length > 5, `${l.length} prints from ${from}`); return l.reduce((s, q) => s + q.mud, 0) / l.length; };
  const door = mean(490, 520), counter = mean(400, 440), lift = mean(320, 350);
  assert.ok(door > 0.4 && counter < door * 0.6 && lift < 0.12, `${door.toFixed(2)} ${counter.toFixed(2)} ${lift.toFixed(2)}`);
});
check('nothing on the car park: the asphalt shows no prints', () => assert.deepEqual(wet.filter(q => q.floor === 'eg' && q.x > DOORSTEP), []));
check('wet soles get to the other floors, the mud does not', () => {
  const up = wet.filter(q => q.floor !== 'eg');
  assert.ok(up.length > 40 && new Set(up.map(q => q.floor)).size >= 3, `${up.length} on ${[...new Set(up.map(q => q.floor))]}`);
  assert.ok(up.every(q => q.mud < 0.13), `mud ${Math.max(...up.map(q => q.mud)).toFixed(2)} upstairs`);
});
check('a print lies under a foot of whoever left it, one foot after the other', () => {
  morning('rain', noop);
  let n = TRACKS.n; const bad = [], feet = new Map();
  go(30, () => {
    for (const f in TRACKS.floors) for (const q of TRACKS.floors[f].prints) if (q.n > n) {
      const p = f === 'og2' ? CH[q.by] : HOUSE[q.by] ?? WALKERS[q.by] ?? (q.by === 'postman' ? POSTMAN : VISITOR);
      if (!p || q.by === 'cat') continue;
      if (Math.abs(q.x - p.x - (p.ax || 0)) > 6 || q.y > p.y + 1.5 || q.y < p.y - 4) bad.push(`${q.by} ${q.x},${q.y} at ${p.x.toFixed(1)},${p.y.toFixed(1)}`);
      (feet.get(q.by) ?? feet.set(q.by, []).get(q.by)).push(q.x);
    }
    n = TRACKS.n;
  });
  assert.deepEqual(bad, []);
  assert.ok(feet.size > 2, `only ${feet.size} walked`);
});

// ---------- one pair of shoes, by hand ----------
console.log('\nA sole');
/** Somebody of the house led by hand, everybody else out of the way. */
const alone = (sky = 'rain') => {
  day(sky); for (const id in HOUSE) HOUSE[id].visible = false; for (const c of Object.values(CH)) c.visible = false; for (const id in WALKERS) WALKERS[id].on = false;
  POSTMAN.visible = VISITOR.visible = false; T.resetTracks();
  M.momentState.now = null; env.time = 600;
  return Object.assign(HOUSE.kevin, { visible: true, inCab: null, floor: 'eg', x: 560, y: 140, dir: -1, pose: 'idle', prop: null, path: [], ax: 0, ay: 0, extra: true, state: 'free' });
};
let stride = 0;
const walk = (p, to) => { const d = Math.sign(to - p.x); p.dir = d; p.path = [[to, p.y]]; while (Math.abs(to - p.x) > 0.5) { p.x += d; putStride(p, ++stride); T.stepTracks(); } p.path = []; };
check('the prints get fainter, the mud before the water', () => {
  const p = alone(); walk(p, 300);
  const l = onFloor('eg').filter(q => q.by === 'kevin');
  assert.ok(l.length > 15, `${l.length} prints`);
  for (let i = 1; i < l.length; i++) assert.ok(l[i].mud < l[i - 1].mud && l[i].wet < l[i - 1].wet);
  assert.ok(l[0].mud > 0.8 && l.at(-1).mud < 0.1 && l.at(-1).wet > 0.25, JSON.stringify([l[0], l.at(-1)]));
});
check('water dries in half an hour, mud goes pale and stays till somebody mops', () => {
  const n = onFloor('eg').length;
  env.time += T.TRACK_PACE.water + 1; T.stepTracks();
  const l = onFloor('eg');
  assert.ok(l.length > 3 && l.length < n, `${l.length} of ${n}`);
  assert.ok(l.every(q => waterOf(q) === 0 && mudOf(q) > FAINT));
  env.time += 240; T.stepTracks();
  assert.ok(onFloor('eg').length > 3 && onFloor('eg').every(q => Math.abs(mudOf(q) - q.mud * T.TRACK_PACE.pale) < 1e-9));
});
check('shoes that have stood in the dry leave nothing, nor does somebody a cut has moved', () => {
  let p = alone(); walk(p, 480); let n = TRACKS.n; env.time += T.TRACK_PACE.soles + 1; walk(p, 420); assert.equal(TRACKS.n, n, 'after a stand');
  p = alone(); walk(p, 480); n = TRACKS.n; p.x = 200; walk(p, 160); assert.equal(TRACKS.n, n, 'after a cut');
});
check('the car park stays wet a while after the rain, and dries', () => {
  const p = alone(); T.stepTracks(); WEATHER.now = 'cloudy';
  env.time += T.TRACK_PACE.asphalt - 5; walk(p, 480); const n = TRACKS.n; assert.ok(n > 2, 'dry at once');
  p.x = 560; env.time += 10; TRACKS.soles.clear(); T.stepTracks(); walk(p, 480); assert.equal(TRACKS.n, n, 'wet for ever');
});
check('the roof is wet and clean', () => {
  const p = alone(); Object.assign(p, { floor: 'roof', x: 470 }); T.stepTracks(); Object.assign(p, { floor: 'og5' }); walk(p, 400);
  const l = onFloor('og5'); assert.ok(l.length > 3 && l.every(q => q.mud === 0 && q.wet > 0.4), JSON.stringify(l[0]));
});
check('the same way fifty times is no puddle, and a floor keeps no more than it may', () => {
  const p = alone();
  for (let i = 0; i < 50; i++) { p.x = 530; p.y = 126 + (i % 20); TRACKS.soles.clear(); T.stepTracks(); walk(p, 300); }
  const cells = new Map(); for (const q of onFloor('eg')) { const k = `${Math.floor(q.x / T.CELL[0])}:${Math.floor(q.y / T.CELL[1])}`; cells.set(k, (cells.get(k) ?? 0) + 1); }
  assert.ok(TRACKS.n > 700, `only ${TRACKS.n} left`);
  assert.ok(Math.max(...cells.values()) <= T.IN_CELL && onFloor('eg').length <= T.MOST_PRINTS, `${Math.max(...cells.values())} in a spot, ${onFloor('eg').length} in all`);
});
check('whoever crosses mopped tiles has wet soles, on a dry day too', () => {
  const p = alone('clear'); Object.assign(p, { x: 480, dir: -1, pose: 'mop', prop: 'mop' }); T.stepTracks();
  assert.equal(dampOn('eg').length, 1);
  Object.assign(p, { pose: 'idle', prop: null, x: 500 }); walk(p, 430);
  const l = onFloor('eg'); assert.ok(l.length >= 3 && l.some(q => q.over) && l.every(q => q.mud === 0), `${l.length} prints`);
  // and out of the door with them: the asphalt shows nothing
  Object.assign(p, { x: 480, dir: 1 }); TRACKS.soles.clear(); T.stepTracks(); const n = TRACKS.n; walk(p, 600);
  assert.ok(TRACKS.n > n + 4, 'dry soles'); assert.deepEqual(onFloor('eg').filter(q => q.x > DOORSTEP), []);
  env.time += T.TRACK_PACE.damp + 1; T.stepTracks(); assert.equal(dampOn('eg').length, 0);
});
check('the gala and a new day begin on a clean floor', () => {
  walk(alone(), 400); assert.ok(TRACKS.n); GALA.on = true; T.stepTracks(); GALA.on = false; assert.deepEqual([TRACKS.n, Object.keys(TRACKS.floors)], [0, []]);
  walk(alone(), 400); day('clear'); assert.deepEqual([TRACKS.n, TRACKS.soles.size, TRACKS.rained], [0, 0, -Infinity]);
});
check('none of it rolls a die, writes the world or a figure', () => {
  const p = alone(), keys = Object.keys(p).join(), was = draws; walk(p, 320); T.strokes('eg');
  assert.deepEqual([draws, Object.keys(p).join()], [was, keys]);
  assert.doesNotMatch(src('sim/tracks.js') + src('render/tracks.js'), /Math\.random|houseRng|housePick|\bW\./);
});

// ---------- Egon ----------
console.log('\nThe mop');
// a new day makes new figures
const egon = () => HOUSE.egon;
check('what he puts down covers all the mud there is, from the door inwards', () => {
  morning('rain'); const at = T.strokes('eg', 99);
  assert.ok(at.length >= 3 && at.every((s, i) => !i || s[0] <= at[i - 1][0] + 1e-9), JSON.stringify(at));
  const { rx, ry } = T.MOP_HEAD;
  const left = onFloor('eg').filter(q => mudOf(q) > FAINT && !(q.x > 380 && q.x < 460 && q.y < 138) && !at.some(([x, y]) => ((q.x - x) / rx) ** 2 + ((q.y - y) / ry) ** 2 <= 1));
  assert.deepEqual(left, []);
});
morning('rain'); advance(20); go(6);
const round = { before: T.mudOn('eg'), came: null, bucket: false, damp: 0, mopped: null, watched: false, angry: false, two: 0, over: null };
for (let i = 0; i < 400 * 20 && round.over === null; i++) {
  if (i % 60 === 0 && round.came === null) advance(1);
  go(0.05);
  const doing = doingOf('egon') === 'life.egon.mud';
  if (doing) round.came ??= env.time;
  if (TRACKS.bucket) { round.bucket = true; round.at = [TRACKS.bucket.x, TRACKS.bucket.y]; }
  if (TRACKS.bucket && egon().prop === 'mopbucket') round.two++;
  round.damp = Math.max(round.damp, dampOn('eg').length);
  if (TRACKS.mopped && round.mopped === null) { round.mopped = T.mudOn('eg'); }
  if (round.mopped !== null && !egon().path.length && egon().pose === 'idle' && egon().prop === 'mop' && egon().dir === 1) round.watched = true;
  if (round.mopped !== null && egon().emote === 'anger') round.angry = true;
  if (round.mopped !== null && egon().floor === 'ug') round.over = env.time;
}
check('Egon comes up with the bucket, mops the mud away and looks who is the first to cross', () => {
  assert.ok(round.before > 9 && round.came !== null && round.bucket && round.watched, JSON.stringify(round));
  assert.ok(round.mopped < round.before * 0.15, `${round.before.toFixed(1)} before, ${round.mopped.toFixed(1)} after`);
  assert.deepEqual(round.at, BUCKET_AT); assert.ok(round.damp > 10, `${round.damp} damp spots`);
});
check('he takes the bucket home, and does not come again for nothing', () => {
  assert.ok(round.over !== null && !TRACKS.bucket && round.two < 4, JSON.stringify(round));
  assert.ok(T.mudOn('eg') < 9, `${T.mudOn('eg')} left`);
});
check('whoever crosses it makes him angry, and he does it again', () => {
  // with somebody sent across as soon as he leans on it
  let angry = 0, again = 0, sent = false;
  morning('rain'); advance(20); go(6);
  for (let i = 0; i < 400 * 20; i++) {
    if (i % 60 === 0 && doingOf('egon') !== 'life.egon.mud' && !sent) advance(1);
    go(0.05);
    if (TRACKS.mopped && !sent) { sent = true; const k = Object.values(HOUSE).find(p => p.id !== 'egon' && p.visible && p.state === 'free') ?? HOUSE.gabi; Object.assign(k, { floor: 'eg', visible: true, x: 505, y: 142, plan: [['walk', 440, 142], ['walk', 340, 134]], path: [], wait: 0, sit: false, inCab: null }); }
    if (sent && egon().emote === 'anger') angry++;
    if (angry && egon().pose === 'mop') again++;
    if (sent && egon().floor === 'ug') break;
  }
  assert.ok(angry > 5 && again > 5, `angry ${angry}, mopped again ${again}`);
});
check('a scene that takes him takes the bucket along', () => {
  const s = src('sim/tracks.js'); assert.match(s, /if \(TRACKS\.bucket && !TRACKS\.bucket\.still\(\)\) bucketUp\(\);/);
  T.bucketDown('eg', 386, 152, () => false); T.stepTracks(); assert.equal(TRACKS.bucket, null);
});
check('on a dry day he stays where he is', () => {
  morning('clear'); advance(20); let came = false; for (let i = 0; i < 60; i++) { advance(2); go(3, () => { came ||= doingOf('egon') === 'life.egon.mud'; }); } assert.equal(came, false);
});

// ---------- the cat ----------
console.log('\nThe cat');
check('she comes in out of the rain, shakes herself, and leaves her paws on the tiles', () => {
  alone(); HOUSE.kevin.visible = false;
  const m = M.MOMENTS.find(x => x.id === 'cat_in'); assert.ok(m.ok(), 'not in the rain'); WEATHER.now = 'clear'; assert.ok(!m.ok(), 'out of a dry sky'); WEATHER.now = 'rain';
  M.momentState.now = m;
  for (let t = 0; t <= m.dur; t += 0.05) { M.momentState.start = M.momentState.clock - t; assert.equal(M.momentNow()?.[0], m); T.stepTracks(); }
  M.momentState.now = null;
  const l = onFloor('eg'); assert.ok(l.length > 12 && l.every(q => q.by === 'cat' && q.shoe === 'paw' && q.x <= DOORSTEP), `${l.length} prints`);
  assert.ok(l.some(q => q.dir < 0) && l.some(q => q.dir > 0), 'one way only'); assert.equal(dampOn('eg').length, 1);
  const c = M.catIn(0), d = M.catIn(m.dur); assert.ok(c.x > DOORSTEP + 60 && d.x > DOORSTEP + 60, 'she comes out of nothing');
});

// ---------- the picture ----------
console.log('\nThe picture');
check('a floor is one sheet: a new print is painted on, and only what has changed begins it again', () => {
  morning('rain'); const items = f => R.trackItems(f), draw = f => items(f).forEach(i => i[1]());
  made.length = 0; draw('eg'); const s = made[0]; assert.equal(made.length, 1, 'no sheet of its own');
  assert.ok(s.calls.rect > 200 && s.calls.clear === 1, JSON.stringify(s.calls));
  const n = s.calls.rect; draw('eg'); draw('eg'); assert.deepEqual([s.calls.rect, s.calls.clear], [n, 1], 'painted again for nothing');
  const f = TRACKS.floors.eg; f.prints.push({ x: 500, y: 140, dir: 1, shoe: 'boot', mud: 1, wet: 1, at: env.time, by: 'egon', n: ++TRACKS.n }); draw('eg');
  assert.ok(s.calls.clear === 1 && s.calls.rect > n && s.calls.rect < n + 16, JSON.stringify(s.calls));
  f.redo++; draw('eg'); assert.equal(s.calls.clear, 2);
  assert.equal(made.length, 1);
});
check('it lies under everybody, on every floor of the house, and is the game\'s alone', () => {
  for (const f of ['render/house.js', 'render/live.js']) assert.match(src(f), /hooks\.trackItems\?\.\(/, f);
  assert.ok(R.trackItems('eg')[0][0] < 1); assert.deepEqual(R.trackItems('roof'), []);
  assert.match(src('embed.js'), /stepSnow\(\);.* stepTracks\(\); stepPrints\(\);[^}]*\};/); assert.match(src('embed.js'), /resetTracks\(\);/);
});
check('no print and no shine is painted off its floor', () => {
  const px = []; const put = (x, y, w, h) => { px.push([x, y, w, h]); assert.ok(w > 0 && h > 0, `${w} by ${h}`); };
  for (const f of ['eg', 'og1', 'og2']) for (const q of onFloor(f)) R.paintPrint(q, env.time, put);
  R.paintDamp([{ x: 512, y: 118, at: env.time }, { x: 500, y: 160, at: env.time }], env.time, put, 520);
  assert.ok(px.length > 200); const bad = px.filter(([, y, , h]) => y < 106 || y + h > 176);
  assert.deepEqual(bad, []);
  assert.ok(px.slice(-30).every(([x, , w]) => x + w <= 520), 'the shine runs out onto the car park');
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
