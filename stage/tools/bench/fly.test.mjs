// The fly that goes through the house on some summer days (src/sim/fly.js),
// through the game's own entry: which days, where she is when, that she is
// faster than everybody, who goes for her, that the boss does not notice and
// Gabi does not say, and how she gets out again.
// node tools/bench/fly.test.mjs   (exit code 1 on a failure)
// The followed days are parts, each a process of its own (parts.mjs); --tables
// leaves them out.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { formsOn, meet, painted, pixels } from './forms.mjs';
import { partsOf } from './parts.mjs';

let a = +(process.env.DICE ?? 9) >>> 0, draws = 0;   // DICE=<n> plays it with other dice
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext({ fillRect(x, y, w, h) { painted.push({ x, y, w, h }); if (painted.length > 4e5) painted.length = 0; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, env } = await import('../../src/sim/state.js');
const state = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { GALA } = await import('../../src/sim/gala.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { PLACES } = await import('../../src/sim/places.js');
const D = await import('../../src/sim/duck.js');
const K = await import('../../src/render/pokes.js');
const { FIXTURES } = await import('../../src/art/fixtures.js');
const { THINGS } = await import('../../src/art/things.js');
const { hooks } = await import('../../src/core/hooks.js');
const { freshState } = await import('../../src/core/fresh.js');
const { SHEETS } = await import('../../src/art/sprites.js');
const { TRACE_DRAWING } = await import('../../src/render/traces.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { LIFE, lifeTools, tickLives } = await import('../../src/sim/lives.js');
const { LIVES } = await import('../../src/lives/index.js');
const { begin } = await import('../../src/sim/everyday.js');
const { WAYS } = await import('../../src/sim/ways.js');
const E = await import('../../src/embed.js');
const stage = await import('../../src/stage.js');

const F = await import('../../src/sim/fly.js');
const R = await import('../../src/render/fly.js');
const { FLY } = F;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });
const start = (day = 1, o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: day, answers: [], storyFlags: {}, seen: [], mood: 'mood_normal_1', run: 1, month: 7, ...o }); };
const see = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; const f = frame; frame = null; f?.(now); each(); } };
const px = f => { painted.length = 0; f(); return pixels(); };
const FLOORS = ['roof', 'og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];
/** The first run whose weekday `day` has her, or has not. */
const runOn = (day, has = true) => { for (let run = 1; run < 60; run++) { start(day, { run }); if (F.flyDay() === has) return run; } throw new Error('no such day'); };
const fly = (secs, each = noop, o = {}) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); F.tickFly(0.05, { scene: false, act: () => false, ...o }); each(); } };

if (!process.argv.some(x => x.startsWith('--part='))) {
  E.mountStage(el()); E.playStage(true); Object.assign(hooks, TRACE_DRAWING); SHEETS.kept = false;
  const day = (d, m) => { start(d, { run: runOn(d) }); env.time = env.target = m; };

  console.log('\nHer day');
  check('one summer day in three or so, by the day and not by the week', () => { let n = 0, mixed = 0; for (let run = 1; run <= 80; run++) { const w = [1, 2, 3, 4, 5].map(d => { start(d, { run }); return F.flyDay(); }); n += w.filter(Boolean).length; if (new Set(w).size > 1) mixed++; } assert.ok(n > 70 && n < 160, `${n} of 400`); assert.ok(mixed > 40); });
  check('only in June, July and August, never in the rain and not at the gala', () => {
    const on = new Set(); for (let month = 1; month <= 12; month++) for (let run = 1; run <= 15; run++) { start(2, { run, month }); if (F.flyDay()) on.add(month); } assert.deepEqual([...on].sort((x, y) => x - y), [6, 7, 8]); for (let run = 1; run <= 15; run++) { start(2, { run, month: undefined }); assert.ok(!F.flyDay()); }
    day(2, 600); assert.ok(F.flyDay()); const was = WEATHER.now; WEATHER.now = 'rain'; assert.ok(!F.flyDay()); WEATHER.now = was; GALA.on = true; try { assert.ok(!F.flyDay()); } finally { GALA.on = false; }
  });
  check('she goes through the house by the clock, and it ends in the IT office', () => { day(2, 480); const at = m => { env.time = m; return F.flyFloor(); }; assert.deepEqual([480, 500, 650, 720, 790, 840, 890, 970, 990].map(at), [null, 'og2', 'og1', 'eg', 'eg', 'og5', 'og2', 'og2', null]); start(2, { run: runOn(2, false) }); for (const m of [500, 720, 900]) assert.equal(at(m), null); });
  check('a day taken up in the middle has her where she had got to', () => { day(2, 850); fly(3); assert.equal(FLY.floor, 'og5'); assert.ok(F.flySeen('og5') && !F.flySeen('og2')); });

  console.log('\nHow she flies');
  check('never in a jump, never through the floor, and she sits down now and then', () => {
    for (const m of [560, 660, 730, 840]) { day(2, m); let last = null, sat = 0, air = 0; const seats = new Set(); fly(90, () => { const q = [FLY.x, FLY.y]; if (last) assert.ok(Math.hypot(q[0] - last[0], q[1] - last[1]) < 8, `${m}: ${last} ${q}`); last = q; assert.ok(q[1] >= F.AIR.top - 8 && q[1] < 122 && q[0] > 20 && q[0] < 880, `${m}: ${q}`); if (FLY.mode === 'sits') { sat++; seats.add(FLY.seat.id); } else air++; }); assert.ok(sat > 200 && air > 200, `${m}: sits ${sat}, flies ${air}`); assert.ok(seats.size >= 2, `${m}: ${[...seats]}`); }
  });
  check('off before the click has landed, with a buzz', () => { day(2, 560); let sat = false; fly(40, () => { sat ||= FLY.mode === 'sits'; }); fly(30, () => {}); for (let i = 0; i < 1200 && FLY.mode !== 'sits'; i++) fly(0.05); assert.equal(FLY.mode, 'sits'); const from = [FLY.x, FLY.y], id = FLY.seat.id, th = K.pokeables('og2').find(t => t.id === 'fly'); assert.ok(th); assert.equal(K.thingAt('og2', FLY.x, FLY.y)?.id, 'fly'); K.resetPokes(); assert.equal(K.pokeThing('fly'), 'buzz'); assert.equal(FLY.mode, 'air'); fly(0.5); assert.ok(Math.hypot(FLY.x - from[0], FLY.y - from[1]) > 20); assert.equal(FLY.last?.id, id); });
  check('there is nothing of her on the other floors, and nothing at all on a day without her', () => { day(2, 560); fly(4); for (const f of FLOORS) { const n = px(() => { for (const [, g] of R.flyItems(f, 1)) g(); }).size; if (f === 'og2') assert.ok(n >= 6, `${n}`); else assert.equal(n, 0, f); } start(2, { run: runOn(2, false) }); env.time = 560; fly(2); assert.equal(FLY.mode, null); assert.ok(!K.pokeables('og2').some(t => t.id === 'fly')); });
  check('a scene knows of no fly, and after it she is where she was', () => { day(2, 560); fly(5); const q = [FLY.x, FLY.y]; fly(3, noop, { scene: true }); assert.ok(!F.flySeen('og2')); assert.deepEqual(R.flyItems('og2', 1), []); assert.deepEqual([FLY.x, FLY.y], q); fly(0.1); assert.ok(F.flySeen('og2')); F.flyStill(); assert.ok(!F.flySeen('og2'), 'she is in the film'); });
  check('at the end of the afternoon the window stands open, and she finds it', () => { day(2, 973); fly(3); assert.ok(!F.flyLeaves()); env.time = env.target = 975; let open = 0; fly(30, () => { if (F.flyLeaves()) { open++; assert.ok(px(() => { for (const [, g] of R.flyItems('og2', 1)) g(); }).size > 100, 'no window'); } }); assert.ok(open > 20); assert.ok(FLY.out); assert.equal(F.flyFloor(), null); assert.equal(R.flyItems('og2', 1).length, 0); });

  console.log('\nWho minds');
  check('each goes for her once a day, and she is off within what they do', () => {
    for (const [f, l] of Object.entries(F.SEATS)) for (const s of l.filter(q => q.who)) { assert.ok(s.does.some(q => q[0] === 'do'), s.id); assert.ok(LIVES[s.who] || s.who === 'mueller', s.who); assert.ok(HOUSE[s.who] || CH[s.who], `${f} ${s.who}`); }
    day(2, 560); let n = {}; const act = (id, name, steps) => { n[steps] = (n[steps] ?? 0) + 1; F.startle(); return true; }; CH.mueller.visible = CH.kevin.visible = true; CH.mueller.sit = CH.kevin.sit = true; CH.mueller.path = []; CH.kevin.path = []; Object.assign(CH.mueller, { off: false, x: PLACES.muellerSeat.x, y: PLACES.muellerSeat.y }); Object.assign(CH.kevin, { off: false, x: PLACES.kevinSeat.x, y: PLACES.kevinSeat.y });
    for (let i = 0; i < 20 * 200; i++) { F.tickFly(0.05, { scene: false, act }); } assert.deepEqual(Object.values(n), Object.values(n).map(() => 1)); assert.ok(Object.keys(n).length >= 2);
  });
  check('whoever will not be called keeps their peace, and she sits on', () => { day(2, 560); let asked = 0; Object.assign(CH.kevin, { visible: true, off: false, sit: true, path: [], x: PLACES.kevinSeat.x, y: PLACES.kevinSeat.y }); for (let i = 0; i < 20 * 120; i++) F.tickFly(0.05, { scene: false, act: () => { asked++; return false; } }); assert.ok(asked > 0); assert.equal(FLY.had.size, 0); });
  check('all of it hangs on hooks only the game sets, and draws no die', () => {
    assert.match(src('embed.js'), /\.\.\.flyItems\(f, t\)/); assert.match(src('embed.js'), /FLY\.mode === 'air'/); assert.doesNotMatch(src('main.js'), /sim\/fly|render\/fly/); day(2, 560); const d0 = draws; for (let i = 0; i < 1200; i++) F.tickFly(0.05, { scene: false, act: () => false }); for (const f of FLOORS) { R.flyItems(f, 1); K.pokeables(f); } assert.equal(draws, d0); for (const f of ['sim/fly.js', 'render/fly.js']) assert.doesNotMatch(src(f), /Math\.random|houseRng/, f);
  });
}
if (process.argv.includes('--tables')) { console.log(failures ? `\n${failures} FAILED` : '\nthe tables passed'); process.exit(failures ? 1 : 0); }
const morning = day => { start(day, { run: runOn(day) }); E.arriveStage(); E.gameStage.values({ tickets: 2, l: 20, a: 20, b: 20, items: [], rep: {} }); see(22); E.stageClockIn(480, 'mood_normal_1'); see(60); assert.ok(!E.stageArriving()); };
/** The clock as it goes while the player looks round: a minute in six seconds. */
const follow = (by, each, floor = 'og2') => { while (env.time < by) { E.watchStage(null); E.watchStage({ floor }); for (let i = 0; i < 40 && env.time < by; i++) see(1, each); } E.watchStage(null); };
const later = (day, m) => { morning(day); while (E.stageMinute() < m) { E.leapStage(Math.min(30, m - E.stageMinute())); see(4); } };

await part('a morning on the IT floor', () => {
  later(2, 590); follow(630, noop);
  check('somebody up here goes for her before eleven, and nobody has her', () => { assert.ok([...FLY.had].some(id => ['screen', 'mueller', 'kevin'].includes(id)), [...FLY.had].join()); assert.ok(FLY.mode); });
});
await part('Frau Elster and the folder', () => {
  later(1, 650); let push = 0, off = false; follow(696, () => { const p = HOUSE.elster; if (p.doing === 'life.elster.fly' && p.pose === 'push' && p.prop === 'folder') { push++; off ||= FLY.mode === 'air'; } }, 'og1');
  check('she strikes at her files, and the fly is off them', () => { assert.ok(push > 3, `${push}`); assert.ok(off); });
});
for (const [d, name] of [[2, 'Tuesday'], [5, 'Friday']]) await part(`the boss on ${name}`, () => {
  later(d, 838); let both = 0, says = 0, told = 0; follow(878, () => { const g = HOUSE.gabi, b = HOUSE.wichtig; if (!both && g.doing !== 'life.gabi.fly') { F.flyTo('tank'); } if (g.doing === 'life.gabi.fly' && g.floor === 'og5' && F.flyOn('wichtig')) { both++; if (g.pose === 'point') says++; if (b.emote) told++; } }, 'og5');
  check(`${name}: she sits on his head while Gabi stands before him and points, and he has no idea`, () => { assert.ok(both > 40, `${both}`); assert.ok(says > 5, `${says}`); assert.equal(told, 0); });
});
await part('at the counter', () => {
  later(3, 716); let ladle = 0; follow(756, () => { if (HOUSE.koch.prop === 'ladle' && FLY.had.has('counter')) ladle++; }, 'eg');
  check('the cook goes for her with the ladle', () => { assert.ok(FLY.had.has('counter'), [...FLY.had].join()); assert.ok(ladle > 10, `${ladle}`); });
});
failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
