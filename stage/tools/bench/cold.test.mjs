// The cold that goes round the house in some winter weeks (src/sim/cold.js),
// through the game's own entry: which weeks, who has it and from whom, how
// seldom they sneeze, what a click on them does, Frau Elster's line and Gabi's
// tea, and that all of it stands clear of what a decision leaves.
// node tools/bench/cold.test.mjs   (exit code 1 on a failure)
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

const C = await import('../../src/sim/cold.js');
const A = await import('../../src/art/cold.js');
const R = await import('../../src/render/cold.js');
const { FONT } = await import('../../src/art/rooms.js');
const { tx, setLang } = await import('../../src/core/text.js');
const { drawDuck } = await import('../../src/art/finds.js');
const DS = await import('../../src/sim/desk.js');
const { COLD } = C;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });
const start = (day = 1, o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: day, answers: [], storyFlags: {}, seen: [], mood: 'mood_normal_1', run: 1, month: 1, ...o }); };
const see = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; const f = frame; frame = null; f?.(now); each(); } };
const go = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); tickLives(0.05); stage.keepValues(); each(); } };
const px = f => { painted.length = 0; f(); return pixels(); };
const FLOORS = ['roof', 'og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];
const items = f => px(() => { for (const [, g] of R.coldItems(f, 1)) g(); });
/** The first run whose week has it, and the first that has not. */
const runWith = has => { for (let run = 1; run < 60; run++) { start(1, { run }); if (C.coldWeek() === has) return run; } throw new Error('no such week'); };

if (!process.argv.some(x => x.startsWith('--part='))) {
  E.mountStage(el()); E.playStage(true); Object.assign(hooks, TRACE_DRAWING); SHEETS.kept = false;
  const COLD_RUN = runWith(true), WELL = runWith(false), day = (d, o) => start(d, { run: COLD_RUN, ...o });

  console.log('\nThe week');
  check('one winter week in three, all five days of it alike', () => {
    let n = 0; for (let run = 1; run <= 150; run++) { const w = [1, 2, 3, 4, 5].map(d => { start(d, { run }); return C.coldWeek(); }); assert.equal(new Set(w).size, 1, `${run}: ${w}`); if (w[0]) n++; }
    assert.ok(n > 35 && n < 65, `${n} of 150`);
  });
  check('only in December, January and February, and never without a month', () => {
    const on = []; for (let month = 1; month <= 12; month++) for (let run = 1; run <= 12; run++) { start(1, { run, month }); if (C.coldWeek() && !on.includes(month)) on.push(month); } assert.deepEqual(on, [1, 2, 12]);
    for (let run = 1; run <= 12; run++) { start(1, { run, month: undefined }); assert.ok(!C.coldWeek(), `${run}`); }
  });
  check('a text that has it warm goes first, and nobody sniffs at the gala', () => { day(5); assert.equal(C.sickNow().length, 4); WEATHER.warm = true; try { assert.deepEqual(C.sickNow(), []); } finally { WEATHER.warm = false; } GALA.on = true; try { assert.deepEqual(C.sickNow(), []); assert.equal(R.coldItems('og5', 1).length, 0); } finally { GALA.on = false; } });
  check('Kevin on Monday, the boss on Friday, never more than half a dozen, and Müller never', () => {
    assert.deepEqual([1, 2, 3, 4, 5].map(d => { day(d); return C.sickNow().join(' '); }), ['kevin', 'kevin chantal', 'kevin chantal lena', 'chantal lena markus', 'chantal lena markus wichtig']);
    for (const l of C.HAS_IT) for (const id of ['mueller', 'elster', 'gabi']) assert.ok(!l.includes(id));
  });
  check('whoever has it had it from somebody who sneezed at them the day before', () => { C.PASSES.forEach((p, d) => { if (!p) return; assert.ok(C.HAS_IT[d].includes(p[0]), `${d}`); assert.ok(!C.HAS_IT[d].includes(p[1]) && C.HAS_IT[d + 1].includes(p[1]), `${d}: ${p}`); }); });

  console.log('\nSneezing');
  const body = (id, x, o = {}) => ({ id, x, y: 132, dir: 1, sit: true, path: [], visible: true, floor: 'og1', ...o });
  const tick = (people, secs, o = {}) => { const at = []; const n0 = new Map(); for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); C.tickCold(0.05, { scene: false, on: f => people.filter(p => p.floor === f), ...o }); for (const p of people) { const s = COLD.sneezes.get(p.id); if (s && n0.get(p.id) !== s.n) { n0.set(p.id, s.n); at.push([p.id, s.at]); } if (p.emote) p.emote = null; } } return at; };
  check('seldom, one at a time, and nobody in one place without a pause', () => {
    day(5); const seen = tick([body('chantal', 150), body('lena', 52), body('markus', 806), body('wichtig', 748, { floor: 'og5' })], 600);
    assert.ok(seen.length >= 8 && seen.length <= 20, `${seen.length} in ten minutes`); for (let i = 1; i < seen.length; i++) assert.ok(seen[i][1] - seen[i - 1][1] >= C.SNEEZES.apart - 0.1, `${seen[i]} after ${seen[i - 1]}`);
    for (const id of ['chantal', 'lena', 'markus', 'wichtig']) { const t = seen.filter(s => s[0] === id).map(s => s[1]); for (let i = 1; i < t.length; i++) assert.ok(t[i] - t[i - 1] >= C.SNEEZES.every, id); }
  });
  check('nobody well sneezes, and nobody into a scene, on the way or with a bubble up', () => {
    day(1); assert.deepEqual(tick([body('chantal', 150), body('elster', 664)], 90), []); day(1); assert.deepEqual(tick([body('kevin', 600, { floor: 'og2' })], 90, { scene: true }), []);
    day(1); assert.deepEqual(tick([body('kevin', 600, { floor: 'og2', path: [[0, 0]] })], 90), []); start(1, { run: WELL }); assert.deepEqual(tick([body('kevin', 600, { floor: 'og2' })], 90), []);
  });
  check('who catches it that day is sneezed at as soon as they stand there, once, and waves it away', () => {
    day(1); const k = body('kevin', 600, { floor: 'og2', sit: false, dir: -1 }), c = body('chantal', 630, { floor: 'og2' }); stepFrame(0.05); C.tickCold(0.05, { scene: false, on: f => [k, c].filter(p => p.floor === f) });
    assert.equal(COLD.sneezes.get('kevin')?.n, 1); assert.equal(k.dir, 1, 'not at her'); assert.ok(c.emote, 'she did not mind'); assert.ok(COLD.passed); c.emote = null; k.emote = null; assert.ok(tick([k, c], 40).length <= 1);
  });
  check('Frau Elster is cross about it, and whoever stands behind has nothing of it', () => {
    for (const [x, id, minds] of [[830, 'elster', true], [780, 'elster', false], [900, 'elster', false]]) { day(4); const m = body('markus', 806), o = body(id, x); COLD.next.set('markus', 0); stepFrame(0.05); C.tickCold(0.05, { scene: false, on: f => [m, o].filter(p => p.floor === f) }); assert.equal(COLD.sneezes.get('markus')?.n, 1); assert.equal(!!o.emote, minds, `${x}`); }
  });

  console.log('\nBless you');
  const people = (...l) => f => l.filter(p => p.floor === f);
  check('a click on whoever has it: a sneeze, the words a moment later, and a heart', () => {
    day(1); const k = body('kevin', 600, { floor: 'og2' }), m = body('mueller', 690, { floor: 'og2' }), on = people(k, m); assert.equal(C.blessCold('kevin', on), true); assert.equal(C.blessingNow(), null); assert.equal(COLD.sneezes.get('kevin').n, 1);
    const words = []; for (let i = 0; i < 100; i++) { stepFrame(0.05); C.tickCold(0.05, { scene: false, on }); words.push(!!C.blessingNow()); if (k.emote) break; } assert.ok(k.emote, 'no heart'); assert.ok(words.includes(true) && !words[0]);
    for (let i = 0; i < 60; i++) stepFrame(0.05); assert.equal(C.blessingNow(), null, 'it stands there for good');
  });
  check('nobody well is blessed, nobody twice in one breath, nobody in a scene', () => { day(1); const k = body('kevin', 600, { floor: 'og2' }), c = body('chantal', 150), on = people(k, c); assert.equal(C.blessCold('chantal', on), false); assert.equal(C.blessCold('mueller', on), false); assert.equal(C.blessCold('kevin', on), true); assert.equal(C.blessCold('kevin', on), false); day(1); SCENE.id = 'x'; try { assert.equal(C.blessCold('kevin', on), false); } finally { SCENE.id = null; } });
  check('its words are short, and every letter of them can be drawn, in both languages', () => { for (const l of ['de', 'en']) { setLang(l); const w = tx('cold.bless'); assert.ok(w.length <= 12 && w !== 'cold.bless', w); for (const ch of w) assert.ok(ch === ' ' || FONT[ch], `${l}: ${ch}`); } setLang('de'); });

  console.log('\nThe line, and the tea');
  check('Frau Elster\'s line lies there from Wednesday on, whether anybody saw her at it or not', () => {
    const at = (d, m) => { day(d); env.time = m; return C.linePieces(); }; assert.deepEqual([at(1, 900), at(2, 900), at(3, 520), at(3, 570), at(4, 480), at(5, 480)], [0, 0, 0, 8, 8, 8]); start(4, { run: WELL }); assert.equal(C.linePieces(), 0);
    day(3); env.time = 535; assert.ok(C.lineDue()); C.beginLine(); assert.ok(!C.lineDue()); const n = []; for (let i = 0; i < 100; i++) { stepFrame(0.05); n.push(C.linePieces()); } assert.deepEqual([...new Set(n)], [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });
  check('Gabi\'s tea stands there on Thursday and Friday morning, hot at first', () => { const at = (d, m) => { day(d); env.time = m; return C.teaOut(); }; assert.deepEqual([at(3, 600), at(4, 500), at(4, 580), at(5, 640), at(5, C.TEA.until)], [false, false, true, true, false]); day(4); env.time = 520; assert.ok(C.teaDue()); C.teaServed(); assert.ok(C.teaOut() && !C.teaDue()); });
  check('a box on each desk, and the first handkerchief beside it before the second', () => { for (const [id, d] of Object.entries(C.SICK_DESKS)) { const n = C.HAS_IT.findIndex(l => l.includes(id)) + 1; const of = m => { day(n); env.time = m; return items(d.floor).size; }; const [a, b, c] = [of(500), of(C.HANKIES[0]), of(C.HANKIES[1])]; assert.ok(a > 30 && b > a && c > b, `${id}: ${a} ${b} ${c}`); } });

  console.log('\nClear of everything else');
  const FORMS = await formsOn(FLOORS, { covers: true });
  const MINE = [...Object.entries(C.SICK_DESKS).flatMap(([id, d]) => [[id, d.floor, px(() => A.drawTissues(...d.box))], ...d.lies.map((q, i) => [`${id}${i}`, d.floor, px(() => A.drawHanky(...q))])]),
    ['line', C.LINE.floor, px(() => A.drawLine(C.LINE.x, C.LINE.y, C.LINE.pieces))], ['tea', C.TEA.floor, px(() => C.TEA.cups.forEach(([x, y]) => A.drawTea(x, y, 0, false)))]];
  const met = MINE.map(([n, f, p]) => [n, [...new Set(FORMS.filter(o => o.floor === f && meet(p, o.px)).map(o => o.thing ?? o.name))].filter(k => k !== 'officePowder')]);
  check('nothing of it meets what a decision leaves but what it makes way for, and no fixture, duck or basket', () => {
    assert.ok(FORMS.length > 200); assert.deepEqual(met.flatMap(([n, l]) => l.filter(k => !(R.COLD_YIELDS[n] ?? []).includes(k)).map(k => `${n}: ${k}`)), []);
    for (const [n, f, p] of MINE) { assert.deepEqual((FIXTURES[f] ?? []).filter(x => meet(p, px(() => x.draw(x.x, 1)))).map(x => x.id), [], n); assert.deepEqual(D.DUCK_PLACES.filter(q => q.floor === f && meet(p, px(() => drawDuck(q.x, q.y)))).map(q => q.id), [], n); assert.deepEqual(Object.entries(DS.BASKETS).filter(([, b]) => b.floor === f && [...p].some(k => { const [x, y] = k.split(':').map(Number); return Math.abs(x - b.x) < 8 && y > b.y - 12 && y <= b.y; })).map(q => q[0]), [], n); }
  });
  check('and it makes way for each of them, and for nothing that is not in its place', () => {
    const was = hooks.thingShown; try { for (const [n, names] of Object.entries(R.COLD_YIELDS)) for (const k of names) { assert.ok(THINGS[k], k); assert.ok(met.find(m => m[0] === n)[1].includes(k), `${n}: ${k}`); const f = MINE.find(m => m[0] === n)[1]; day(f === 'og2' ? 1 : 4); env.time = 580; hooks.thingShown = () => false; const all = items(f).size; hooks.thingShown = q => q === k; assert.ok(items(f).size < all, `${n} stands in ${k}`); } } finally { hooks.thingShown = was; }
  });
  check('a scene that has something of its own on that desk has the room', () => { day(1); env.time = 900; const all = items('og2').size, was = hooks.actThings; hooks.actThings = f => (f === 'og2' ? [{ k: 'pic', x: 628, y: 112 }] : []); try { assert.ok(items('og2').size < all); } finally { hooks.actThings = was; } });
  check('all of it hangs on hooks only the game sets, and draws no die', () => {
    assert.match(src('embed.js'), /\.\.\.coldItems\(f, t\)/); assert.match(src('embed.js'), /\bcoldFace, /); assert.match(src('render/marks.js'), /hooks\.coldFace\?\./); assert.doesNotMatch(src('main.js'), /cold/);
    day(5); const d0 = draws; for (const m of [500, 720, 990]) { env.time = m; C.tickCold(0.05, { scene: false, on: people(body('markus', 806)) }); C.blessCold('markus', people(body('markus', 806))); for (const f of FLOORS) items(f); } assert.equal(draws, d0); for (const f of ['sim/cold.js', 'render/cold.js', 'art/cold.js']) assert.doesNotMatch(src(f), /Math\.random|houseRng/, f);
  });
}
if (process.argv.includes('--tables')) { console.log(failures ? `\n${failures} FAILED` : '\nthe tables passed'); process.exit(failures ? 1 : 0); }
const morning = (day, o) => { start(day, o); E.arriveStage(); E.gameStage.values({ tickets: 2, l: 20, a: 20, b: 20, items: [], rep: {} }); see(22); E.stageClockIn(480, 'mood_normal_1'); see(60); assert.ok(!E.stageArriving()); };
const later = (day, m) => { morning(day, { run: COLD_RUN }); while (E.stageMinute() < m) { E.leapStage(Math.min(30, m - E.stageMinute())); see(4); } };
const COLD_RUN = 1;
/** The clock as it goes while the player looks round: a minute in six seconds. */
const follow = (by, each, floor = 'og2') => { while (env.time < by) { E.watchStage(null); E.watchStage({ floor }); for (let i = 0; i < 40 && env.time < by; i++) see(1, each); } E.watchStage(null); };

for (const [d, name] of [[1, 'Monday'], [4, 'Thursday']]) await part(`a ${name} morning`, () => {
  later(d, 640); const seen = {}; let n = 0; follow(690, () => { for (const [id, s] of COLD.sneezes) if (seen[id] !== s.n) { seen[id] = s.n; n++; } });
  check(`${name}: whoever has it sneezes now and then, and nobody else`, () => { assert.ok(C.coldWeek()); assert.ok(n >= 1 && n <= 8, `${n}`); for (const id of Object.keys(seen)) assert.ok(C.sickNow().includes(id), id); });
});
await part('Frau Elster\'s line', () => {
  later(3, 518); let by = 0, saw = 0, last = 0; follow(575, () => { const n = C.linePieces(); if (n > last && n < 8) { saw++; if (HOUSE.elster.floor === 'og1' && Math.abs(HOUSE.elster.x - C.LINE.x) < 16 && HOUSE.elster.prop === 'tape') by++; } last = n; }, 'og1');
  check('she sticks it down herself on Wednesday, piece by piece', () => { assert.equal(C.linePieces(), 8); assert.notEqual(COLD.line, null, 'she never came'); assert.ok(saw >= 6 && by === saw, `${by} of ${saw}`); });
});
for (const [d, name] of [[4, 'Thursday'], [5, 'Friday']]) await part(`tea on ${name}`, () => {
  later(d, 504); let by = null; follow(568, () => { if (COLD.tea !== null && !by) by = [HOUSE.gabi.floor, HOUSE.gabi.prop, Math.round(HOUSE.gabi.x)]; }, 'eg');
  check(`${name}: Gabi makes it, behind her counter`, () => { assert.deepEqual(by?.slice(0, 2), ['eg', 'thermos'], `${COLD.tea} ${by}`); assert.ok(Math.abs(by[2] - PLACES.gabiSeat.x) < 12, `${by}`); assert.ok(C.teaOut()); });
});
await part('over and gone', () => {
  morning(1, { run: COLD_RUN }); COLD.next.set('kevin', 0); E.leapStage(200); see(5); const n = COLD.sneezes.get('kevin')?.n ?? 0; for (const q of ['og2']) items(q);
  check('a leap over the morning is not a fit of sneezing', () => assert.ok(n <= 1, `${n}`));
  C.sneeze('kevin'); C.blessCold('kevin', () => []); C.coldStill(); check('and the film shows none of it', () => { assert.equal(COLD.sneezes.size, 0); assert.equal(C.blessingNow(), null); });
});
failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed'); process.exit(failures ? 1 : 0);
