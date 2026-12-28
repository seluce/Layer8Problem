// Three things to come across while looking round the house: Hubert the ficus
// (src/sim/hubert.js), Kevin's paper plane (src/sim/paperplane.js) and the
// rubber duck (src/sim/duck.js), through the game's own entry: what the week
// makes of them, that they stand clear of what a decision leaves, and that
// what the player did for them is told to the game once a day.
// node tools/bench/finds.test.mjs   (exit code 1 on a failure)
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
const H = await import('../../src/sim/hubert.js');
const P = await import('../../src/sim/paperplane.js');
const D = await import('../../src/sim/duck.js');
const R = await import('../../src/render/finds.js');
const A = await import('../../src/art/finds.js');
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
const { HUBERT } = H, { PLANE } = P, { DUCK } = D;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });

const kept = [], sounds = [];
const start = (day = 1, career = null, o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: day, answers: [], storyFlags: {}, seen: [], mood: 'mood_normal_1', run: 1, month: 6, ...(career ? { career: { days: 3, weeks: 1, badges: [], seen: [], observed: [], day: 100 + day, watered: [], ducks: [], ...career } } : {}), ...o }); };
/** Pictures as the player sees them, through the page's own clock. */
const see = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; const f = frame; frame = null; f?.(now); each(); } };
const go = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); tickLives(0.05); stage.keepValues(); each(); } };
const morning = (day, career, o) => { start(day, career, o); E.arriveStage(); E.gameStage.values({ tickets: 2, l: 20, a: 20, b: 20, items: [], rep: {} }); go(22); E.stageClockIn(480, 'mood_normal_1'); go(14); };
const px = f => { painted.length = 0; f(); return pixels(); };
const FLOORS = ['roof', 'og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];
const items = f => px(() => { for (const [, g] of R.findItems(f, 1)) g(); });
E.onStageKept(what => kept.push(what)); E.onStageSound(name => sounds.push(name));

const tables = !process.argv.some(x => x.startsWith('--part='));
if (tables) {
  // every drawing is painted anew here, or only its first one would be seen
  E.mountStage(el()); E.playStage(true); Object.assign(hooks, TRACE_DRAWING); SHEETS.kept = false;
  const week = (watered, more) => [1, 2, 3, 4, 5].map(d => { start(d, { watered: watered.map(w => 100 + w) }, more); return [H.dryNow(), H.grownNow()].join('/'); });

  console.log('\nHubert');
  check('nobody comes: green on Monday, hanging by Wednesday, withered from Thursday on', () => assert.deepEqual(week([]), ['0/0', '1/0', '2/0', '3/0', '3/0']));
  check('watered every day he stays green, and has new leaves every morning after', () => assert.deepEqual(week([1, 2, 3, 4]), ['0/0', '0/3', '0/6', '0/9', '0/12']));
  check('once is not enough for a week, and it is counted from that day', () => { assert.deepEqual(week([1]), ['0/0', '0/3', '1/3', '2/3', '3/3']); assert.deepEqual(week([3]), ['0/0', '1/0', '0/0', '0/3', '1/3']); });
  check('the weeks go on from each other: a tree on Friday is one on Monday, and loses its leaves when nobody comes any more', () => {
    const on = day => { start(3, { day, watered: [90, 91, 92, 93, 94, 95] }); return H.grownNow(); }; assert.deepEqual([96, 98, 99, 100, 101, 103, 110].map(on), [12, 12, 12, 9, 6, 0, 0]);
    start(1, { day: 96, watered: [91, 92, 93, 94, 95] }); assert.equal(H.dryNow(), 0);
  });
  check('without the career, as on the start screen, nobody counts and he is green', () => { start(5); assert.deepEqual([H.dryNow(), H.grownNow(), H.isCaredFor()], [0, 0, false]); });
  check('watered already today, before the page was loaded: his soil is wet and he drinks no more', () => { start(4, { watered: [104] }); assert.deepEqual([H.dryNow(), H.soilWet(), H.pouring(), H.grownNow()], [0, true, false, 0]); let n = 0; assert.equal(H.askHubert(1, () => n++), 'rustle'); assert.equal(n, 0); });
  const FATES = [['own', {}, []], ['own', { path_plant_donut: 1 }, [0, 2]], ['tree', { path_plant_coffee: 1 }, [1, 2]], ['bare', { path_plant_ignore: 2 }, [2, 1]], ['gone', { path_plant_ignore: 1 }, [2, 2]]];
  check('what the player decided in his own event goes first', () => {
    for (const [is, storyFlags, [k, ago]] of FATES) {
      start(3, {}, { storyFlags, answers: k === undefined ? [] : [{ id: 'sq_plant_1', k, ago }] }); assert.equal(H.hubertIs(), is, JSON.stringify(storyFlags)); painted.length = 0; assert.equal(R.hubert(), is === 'own', is);
      const th = K.pokeables('og2').find(t => t.id === 'hubert'); assert.equal(!!th, is !== 'gone', is); if (!th) continue; kept.length = 0; K.resetPokes(); assert.equal(K.pokeThing('hubert'), 'rustle'); assert.deepEqual(kept, is === 'own' ? ['watered'] : [], is);
    }
    start(5, {}, { storyFlags: { path_plant_ignore: 1 }, answers: [{ id: 'sq_plant_1', k: 2, ago: 4 }] }); assert.equal(H.hubertIs(), 'plastic');
  });
  check('in his own event he hangs as its text has it, whatever he had before, and until he is watered after it', () => {
    start(1, { watered: [99, 100] }); HUBERT.at = state.clock - 60; SCENE.id = 'sq_plant_1'; try { H.stepHubert(); assert.equal(H.dryNow(), 2); assert.equal(HUBERT.at, null); } finally { SCENE.id = null; }
    for (const k of [0, 1]) { start(1, {}, { answers: [{ id: 'sq_plant_1', k, ago: 0 }] }); assert.equal(H.dryNow(), 2); HUBERT.at = state.clock - 60; assert.equal(H.dryNow(), 0); }
    for (const answers of [[{ id: 'sq_plant_1', k: 2, ago: 0 }], [{ id: 'cof_chantal_tiktok_2a', k: 0, ago: 1 }]]) { start(1, {}, { answers }); HUBERT.at = state.clock - 60; assert.equal(H.dryNow(), 2, 'water helped where the text has him given up'); }
  });
  for (const lang of ['de', 'en']) {
    const pool = f => import(new URL(`../../../src/data/${lang}/data_${f}.js`, import.meta.url)).then(m => Object.values(m).flat(3).filter(e => e?.id)); const ev = (await pool('sidequests')).find(e => e.id === 'sq_plant_1'), tik = (await pool('coffee')).find(e => e.id === 'cof_chantal_tiktok_2a');
    check(`the event still says so, with its three answers in this order (${lang})`, () => { assert.match(ev.text, /staubtrocken|bone.?dry|dust.?dry/i); assert.deepEqual([0, 1, 2].map(k => JSON.stringify(ev.opts[k]).match(/path_plant_(\w+)/)?.[1]), ['donut', 'coffee', 'ignore']); assert.match(JSON.stringify(tik.opts[0]), /ficus|Matcha/i); });
  }
  check('dry and wet, small and big he is another picture, and stays in his corner of the corridor', () => {
    const seen = new Set(); for (const dry of [0, 1, 2, 3]) for (const grow of [0, 6, 12]) for (const turn of [-2, 0, 2]) { const p = px(() => A.drawHubert(503, 126, { dry, grow, turn })); seen.add([...p].sort().join()); for (const k of p) { const [x, y] = k.split(':').map(Number); assert.ok(x > 478 && x < 533 && y > 66 && y < 131, `${dry} ${grow} ${turn}: ${k}`); } }
    assert.equal(seen.size, 36);
  });
  check('kept as a sheet he is put down where he is painted, with nothing cut off', () => { const { left, right, up, down } = A.HUBERT_ROOM; for (const dry of [0, 1, 2, 3]) for (const turn of [-2, 2]) for (const k of px(() => A.drawHubert(0, 0, { dry, grow: 12, turn, shake: true, wet: true, tag: true }))) { const [x, y] = k.split(':').map(Number); assert.ok(x >= -left && x < right && y >= -up && y < down, `${dry} ${turn} ${k}`); } });
  check('the first click of the day is his water and told once, the fourth on wet soil runs over', () => {
    start(3, {}); K.resetPokes(); kept.length = 0; assert.equal(K.pokeThing('hubert'), 'rustle'); assert.deepEqual(kept, ['watered']); HUBERT.at = state.clock - 60;
    const said = [1, 2, 3].map(() => K.pokeThing('hubert')); assert.deepEqual(said, ['rustle', 'rustle', 'glug']); assert.deepEqual(kept, ['watered']); assert.ok(H.ranOver());
  });
  check('he turns away from two who talk beside him, and back when they have gone', () => {
    start(1); const tick = (people, s = 2) => { for (let i = 0; i < s * 20; i++) H.tickHubert(0.05, { people, fetch: () => false, say: noop }); }, at = (x, talk = 0, path = []) => ({ x, talk, path });
    tick([at(470, 2), at(450)]); assert.equal(HUBERT.turn, 1); HUBERT.until = -1; tick([]); assert.equal(HUBERT.turn, 0); tick([at(540, 2), at(530)]); assert.equal(HUBERT.turn, -1); HUBERT.until = -1; tick([]);
    for (const people of [[at(470, 2)], [at(470), at(450)], [at(470, 2, [{ x: 1 }]), at(450)], [at(430, 2), at(420)]]) { tick(people); assert.equal(HUBERT.turn, 0, JSON.stringify(people)); }
  });

  console.log('\nThe paper plane');
  check('thrown on Monday, in the lamp until Friday, then on the boss\'s car, whether anybody saw it or not', () => {
    const at = (day, m) => { start(day); env.time = m; P.stepPlane(); return PLANE.at; }, { up, down } = P.PLANE_DUE;
    assert.deepEqual([at(1, 480), at(1, up - 1), at(1, up), at(2, 480), at(3, 990), at(4, 480), at(5, 480), at(5, down - 1), at(5, down)], [null, null, 'lamp', 'lamp', 'lamp', 'lamp', 'lamp', 'lamp', 'car']);
  });
  check('without his car it lies on the asphalt', () => { start(5); const was = hooks.gonePieces; hooks.gonePieces = () => new Set(['bossCar']); try { env.time = P.PLANE_DUE.down; P.stepPlane(); assert.equal(PLANE.at, 'ground'); } finally { hooks.gonePieces = was; } });
  check('it flies without a jump, from Kevin\'s hand into the lamp, and from there to where it then lies', () => {
    const fly = (way, end) => { start(1); PLANE.at = way === 'out' ? 'lamp' : null; (way === 'out' ? P.freePlane : P.throwPlane)(); let last = null; const seen = []; for (let i = 0; i < 400 && PLANE.fly; i++) { const q = P.planeInAir(); if (q && last && q.floor === last.floor) assert.ok(Math.hypot(q.x - last.x, q.y - last.y) < 8, `${JSON.stringify(last)} ${JSON.stringify(q)}`); if (q) seen.push(q); last = q; P.tickPlane(0.05, false); } assert.equal(PLANE.at, end); return seen; };
    const up = fly('up', 'lamp'), kevin = PLACES.kevinSeat, { lamp } = P.PLANE_LIES; assert.ok(Math.abs(up[0].x - kevin.x) < 14 && up[0].y > 80 && up[0].y < 100); assert.ok(Math.hypot(up.at(-1).x - lamp.x, up.at(-1).y - lamp.y) < 4); assert.ok(up.every(q => q.floor === 'og2' && q.y > 40));
    const down = fly('out', 'car'), first = down.findIndex(q => q.floor === 'eg'), car = PLACES.parkingCeo; assert.ok(first > 10 && down.slice(first).every(q => q.floor === 'eg')); const roof = { x: car.x - 35 + P.PLANE_LIES.car.dx, y: car.y + P.PLANE_LIES.car.dy }; assert.ok(Math.hypot(down.at(-1).x - roof.x, down.at(-1).y - roof.y) < 5, `${JSON.stringify(down.at(-1))} ${JSON.stringify(roof)}`);
  });
  check('a scene that opens with it in the air, and the film, have it where it was going', () => { for (const end of [() => P.tickPlane(0.05, true), P.planeStill]) { start(1); P.throwPlane(); P.tickPlane(1, false); assert.ok(PLANE.fly); end(); assert.deepEqual([PLANE.fly, PLANE.at], [null, 'lamp']); start(5); P.freePlane(); P.tickPlane(1, false); end(); assert.deepEqual([PLANE.fly, PLANE.at], [null, 'car']); } });
  check('and nobody finds it there on the evening of the gala', () => { start(5); GALA.on = true; try { for (const at of ['car', 'ground']) { PLANE.at = at; assert.ok(!K.pokeables('eg').some(t => t.id === 'paperplane'), at); } } finally { GALA.on = false; } });
  check('it is drawn with the boss\'s car and no other, and not at the gala', () => { start(5); PLANE.at = 'car'; assert.ok(px(() => R.planeOnCar(0, 0, '#c0392b')).size > 20); assert.equal(px(() => R.planeOnCar(0, 0, '#3f6fb5')).size, 0); assert.ok(K.pokeables('eg').some(t => t.id === 'paperplane')); GALA.on = true; try { assert.ok(!K.pokeables('eg').some(t => t.id === 'paperplane')); } finally { GALA.on = false; } });
  check('Egon\'s ladder stands in the way only while he is at it', () => { start(3); P.ladderInIT(true); assert.deepEqual(R.findBlocks('og2'), []); Object.assign(CH.egon, { visible: true, off: false, x: P.LADDER_IT.x, y: 119 }); assert.equal(R.findBlocks('og2').length, 1); assert.ok(WAYS.things('og2').some(b => b[0] === P.LADDER_IT.x - 6)); assert.deepEqual(R.findBlocks('eg'), []); CH.egon.x += 30; assert.deepEqual(R.findBlocks('og2'), []); });

  console.log('\nThe duck');
  const runs = Array.from({ length: 200 }, (_, i) => `week${i}`);
  check('somewhere else every day of a week, and in the end everywhere', () => { const all = new Set(); for (const run of runs) { const w = [1, 2, 3, 4, 5].map(d => { start(d, null, { run }); return D.duckToday().id; }); assert.equal(new Set(w).size, 5, w.join()); w.forEach(x => all.add(x)); } assert.equal(all.size, D.DUCK_PLACES.length); assert.equal(D.DUCK_PLACES.length % 2, 1); });
  check('the same place all day, and after the page is loaded again', () => { start(2, null, { run: 'week7' }); const q = D.duckToday().id; env.time = 900; assert.equal(D.duckToday().id, q); start(2, null, { run: 'week7' }); assert.equal(D.duckToday().id, q); });
  const onDay = id => { for (const run of runs) { start(2, {}, { run }); if (D.duckToday().id === id) return; } throw new Error(`never at ${id}`); };
  check('each place can be seen and clicked, and she squeaks', () => { for (const q of D.DUCK_PLACES) { onDay(q.id); const p = items(q.floor), th = K.pokeables(q.floor).find(t => t.id === 'duck'); assert.ok(th, q.id); assert.ok(p.size > 25, q.id); assert.equal(K.thingAt(q.floor, q.x, q.y - 3)?.id, 'duck', q.id); K.resetPokes(); assert.equal(K.pokeThing('duck'), 'quack'); for (const f of FLOORS) if (f !== q.floor) assert.ok(!K.pokeables(f).some(t => t.id === 'duck')); } });
  check('the first squeak of a day is a find and told once', () => { onDay('cupboard'); kept.length = 0; K.resetPokes(); for (let i = 0; i < 3; i++) K.pokeThing('duck'); assert.deepEqual(kept, ['duck']); start(2, { ducks: [102] }); kept.length = 0; K.pokeThing('duck'); assert.deepEqual(kept, []); });
  check('five days, and from the morning after there are three on the sill', () => {
    const on = (...ducks) => { start(3, { ducks }); return D.haveDucklings(); }; assert.deepEqual([on(), on(1, 2, 3, 4), on(1, 2, 3, 4, 103), on(1, 2, 3, 4, 5), on(1, 2, 3, 4, 5, 103)], [false, false, false, true, true]);
    onDay('cupboard'); const none = items('og2').size; assert.ok(!K.pokeables('og2').some(t => t.id === 'ducklings')); DUCK.before = 5; assert.ok(items('og2').size > none + 40); K.resetPokes(); assert.equal(K.pokeThing('ducklings'), 'cheep');
  });
  check('at the gala she is in the bowl that is only for management', () => { start(5); GALA.on = true; try { assert.equal(D.duckNow().id, 'bowl'); assert.ok(items('eg').size > 15); assert.equal(K.thingAt('eg', D.DUCK_AT_GALA.x, D.DUCK_AT_GALA.y - 3)?.id, 'duck'); } finally { GALA.on = false; } });
  check('a scene that has something of its own there has the room', () => { for (const q of D.DUCK_PLACES) { onDay(q.id); const was = hooks.actThings; hooks.actThings = f => (f === q.floor ? [{ k: 'pic', x: q.x + 4, y: q.y - 4 }] : []); try { assert.equal(D.duckNow(), null, q.id); assert.ok(!K.pokeables(q.floor).some(t => t.id === 'duck')); } finally { hooks.actThings = was; } } });

  console.log('\nClear of everything else');
  const FORMS = await formsOn(FLOORS, { covers: true });
  const MINE = [...D.DUCK_PLACES.map(q => [`duck ${q.id}`, q.floor, () => A.drawDuck(q.x, q.y)]), ['ducklings', 'og2', () => D.DUCKLINGS.x.forEach(x => A.drawDuckling(x, D.DUCKLINGS.y))],
    ['plane', 'og2', () => A.drawPlane('stuck', P.PLANE_LIES.lamp.x, P.PLANE_LIES.lamp.y)], ['plane down', 'eg', () => A.drawPlane('flat', P.PLANE_LIES.ground.x, P.PLANE_LIES.ground.y)],
    ['Hubert', 'og2', () => A.drawHubert(503, 126, { dry: 0, grow: 0, turn: 0 })], ['Hubert big', 'og2', () => A.drawHubert(503, 126, { dry: 0, grow: 12, turn: 0 })]].map(([n, f, g]) => [n, f, px(g)]);
  const met = MINE.map(([n, f, p]) => [n, [...new Set(FORMS.filter(o => o.floor === f && meet(p, o.px)).map(o => o.thing ?? o.name))], (FIXTURES[f] ?? []).filter(x => meet(p, px(() => x.draw(x.x, 1)))).map(x => x.id)]);
  // what covers the whole room lies over it all; planes on the asphalt lie among
  // others; the door's post and what hangs on the wall is behind the plant
  const OVER = ['officePowder'], BESIDE = { 'plane down': ['paperPlanes'], Hubert: ['splitPost', 'traces/sq_plant_1'], 'Hubert big': ['splitPost', 'traces/sq_plant_1'] };
  const givesOf = n => D.DUCK_PLACES.find(q => `duck ${q.id}` === n)?.gives ?? [];
  check('nothing of it meets what a decision leaves but what it makes way for, and no fixture', () => {
    assert.ok(FORMS.length > 200, `${FORMS.length}`);
    assert.deepEqual(met.flatMap(([n, names, fixed]) => [...names.filter(k => ![...OVER, ...givesOf(n), ...(BESIDE[n] ?? [])].includes(k)), ...(n === 'Hubert big' ? [] : fixed)].map(k => `${n}: ${k}`)), []);
  });
  check('she makes way for each of them, to another place, and for nothing that is not in hers', () => {
    const was = hooks.thingShown; try { for (const q of D.DUCK_PLACES) for (const k of q.gives ?? []) { assert.ok(THINGS[k], k); assert.ok(met.find(m => m[0] === `duck ${q.id}`)[1].includes(k) || THINGS[k].gone?.includes('rack2'), `${q.id}: ${k}`); hooks.thingShown = () => false; onDay(q.id); hooks.thingShown = n => n === k; const p = D.duckToday(); assert.ok(p.id !== q.id && !p.gives?.includes(k)); } } finally { hooks.thingShown = was; }
  });
  check('all of it hangs on hooks only the game sets, and draws no die', () => {
    const asked = new Set(['render/house.js', 'render/live.js', 'render/marks.js', 'render/traces/sq_plant_1.js', 'art/furniture.js'].flatMap(f => [...src(f).matchAll(/hooks\.(find\w+|hubert|planeOnCar)/g)].map(m => m[1]))); assert.deepEqual([...asked].sort(), ['findBlocks', 'findItems', 'hubert', 'planeOnCar']); for (const n of asked) assert.match(src('embed.js'), new RegExp(`\\b${n}, `));
    assert.doesNotMatch(src('main.js'), /hubert|paperplane|sim\/duck|render\/finds/); start(1, { ducks: [1, 2, 3, 4, 5] }); const d0 = draws; for (const m of [500, 720, 990]) { env.time = m; H.stepHubert(); P.stepPlane(); H.tickHubert(0.05, { people: [], fetch: () => false, say: noop }); P.tickPlane(0.05, false); for (const f of FLOORS) { items(f); K.pokeables(f); } } assert.equal(draws, d0);
    for (const f of ['sim/hubert.js', 'sim/paperplane.js', 'sim/duck.js', 'render/finds.js', 'art/finds.js']) assert.doesNotMatch(src(f), /Math\.random|houseRng/, f);
  });
}
if (process.argv.includes('--tables')) { console.log(failures ? `\n${failures} FAILED` : '\nthe tables passed'); process.exit(failures ? 1 : 0); }
// through the leap, as the game goes on: with some dice Müller is still on his
// way to work by now, and a jump past him leaves the camera with him
const at = (day, career, minute) => { morning(day, career); E.leapStage(Math.max(0, minute - E.stageMinute())); see(4); assert.ok(!E.stageArriving()); };
const seated = () => { for (let i = 0; i < 400; i++) { if (lifeTools.muellerIn && CH.mueller.sit && !CH.mueller.act) return true; see(0.5); } return false; };
/** The house's minutes and the player's pictures together, the clock at its own pace. */
const follow = (until, by, each) => { for (let i = 0; i < 4000 && env.time < by && !until(); i++) { if (i % 2 === 0) stage.advance(0.1); see(0.1, each); } return until(); };

await part('Hubert gets water', () => {
  at(4, {}, 640); assert.ok(seated()); kept.length = sounds.length = 0; K.pokeThing('hubert');
  let can = 0, wet = 0, bent = null; see(22, () => { const m = CH.mueller; if (m.prop === 'wateringcan') can++; if (H.pouring()) { wet++; bent ??= [m.x, m.pose]; } });
  check('Müller fetches the can, pours, and the leaves rise', () => { assert.deepEqual(kept, ['watered']); assert.equal(HUBERT.hand, 'mueller'); assert.ok(can > 100 && wet > 30, `${can} ${wet}`); assert.ok(Math.abs(bent[0] - 482) < 3 && bent[1] === 'inspect', `${bent}`); assert.equal(H.dryNow(), 0); assert.ok(H.soilWet() && H.isCaredFor()); assert.deepEqual(sounds.filter(s => s === 'trickle'), ['trickle']); });
  see(10); check('and he sits at his desk again with nothing in his hand', () => { assert.ok(seated()); assert.notEqual(CH.mueller.prop, 'wateringcan'); });
});
await part('Müller has no hand free', () => {
  at(4, {}, 640); const steps = lifeTools.muellerHears; lifeTools.muellerHears = () => false; K.pokeThing('hubert'); let hung = 0; see(7.5, () => { if (HUBERT.at === null) hung++; }); see(8); lifeTools.muellerHears = steps;
  check('the can waits a little for him and then tips by itself', () => { assert.ok(hung > 140, `${hung}`); assert.equal(HUBERT.hand, 'none'); assert.equal(H.dryNow(), 0); assert.ok(sounds.includes('trickle')); });
});
await part('a leap over it', () => {
  at(4, {}, 640); K.pokeThing('hubert'); E.jumpStage(30); go(1);
  check('water asked for has come, whoever brought it', () => { assert.notEqual(HUBERT.at, null); assert.equal(H.dryNow(), 0); });
});
await part('a leap over the plane', () => {
  at(1, {}, 640); assert.equal(PLANE.at, null); E.leapStage(P.PLANE_DUE.up + 5 - E.stageMinute()); see(4);
  check('nobody saw him throw it, and it is in the lamp', () => assert.equal(PLANE.at, 'lamp'));
  at(5, {}, 640); assert.equal(PLANE.at, 'lamp'); E.leapStage(P.PLANE_DUE.down + 5 - E.stageMinute()); see(4);
  check('nor how it came down, and it is on the boss\'s car', () => assert.equal(PLANE.at, 'car'));
});
await part('Egon with the can', () => {
  at(4, {}, 640); const log = []; const V = LIVES.egon.visits.find(v => v.name === 'plastic'), e = CH.egon; Object.assign(e, { off: false, visible: true, x: 470, y: 127, path: [] }); assert.ok(begin('egon', 'plastic', V.steps(lifeTools), { p: e, floor: 'og2', own: true }));
  let looks = 0, pours = 0; see(40, () => { if (e.prop !== 'wateringcan') return; if (e.pose === 'look' && Math.abs(e.x - PLACES.ficusPot.x) < 4) looks++; if (e.pose === 'inspect' && Math.abs(e.x - PLACES.plasticPlant.x) < 4) pours++; });
  check('he looks at Hubert, who is dry, and waters the plastic one', () => { assert.ok(looks > 40 && pours > 40, `${looks} ${pours}`); assert.equal(H.dryNow(), 3); });
});
await part('Kevin\'s plane on Monday', () => {
  at(1, {}, 640); let paper = 0, shows = 0, air = 0, from = null; const up = follow(() => PLANE.at === 'lamp', 770, () => { const k = CH.kevin; if (k.prop === 'paper') paper++; if (k.prop === 'plane') shows++; if (PLANE.fly) { air++; from ??= env.time; } });
  check('folded, thrown and stuck, all of it to be seen', () => { assert.ok(up); assert.ok(paper > 60 && shows > 15 && air > 50, `${paper} ${shows} ${air}`); assert.ok(from >= 700 && from < P.PLANE_DUE.up, `${from}`); });
  see(8); check('and he is at his desk again', () => assert.ok(CH.kevin.sit));
});
await part('Egon under the lamp on Wednesday', () => {
  at(3, {}, 604); let stood = 0, top = 0, reached = 0, off = 0; const leans = follow(() => LIFE.cues.ladderLeans != null, 680, () => { const e = CH.egon; if (P.ladderStands()) { stood++; if (R.findBlocks('og2').length !== 1) off++; } top = Math.max(top, e.visible && !e.off ? e.lift ?? 0 : 0); if (e.pose === 'reach' && e.lift > 20) reached++; });
  check('he climbs, reaches and does not reach it; then the ladder leans in the corridor as before', () => { assert.ok(leans); assert.ok(stood > 100 && reached > 50 && !off, `${stood} ${reached} ${off}`); assert.equal(Math.round(top), P.LADDER_IT.up); assert.equal(PLANE.at, 'lamp'); assert.ok(!P.ladderStands()); });
});
await part('Kevin\'s plane on Friday', () => {
  at(5, {}, 640); let out = 0, down = 0, last = null; const lies = follow(() => P.planeDown(), 770, () => { const w = PLANE.fly?.way; if (w === 'out') out++; if (w === 'down') down++; if (w) last = env.time; });
  let looks = false, bubble = 0; see(12, () => { const k = CH.kevin; if (Math.abs(k.x - PLACES.iwin.x) < 6) { looks = true; if (k.emote === 'sweat') bubble++; } });
  check('out of the lamp, through the window and onto the boss\'s car', () => { assert.ok(lies); assert.equal(PLANE.at, 'car'); assert.ok(out > 45 && down > 45, `${out} ${down}`); assert.ok(last < P.PLANE_DUE.down, `${last}`); });
  check('Kevin sees where it has come down', () => { assert.ok(looks); assert.ok(bubble > 5, `${bubble}`); });
  const boss = HOUSE.wichtig; Object.assign(boss, { visible: true, floor: 'eg', x: PLACES.parkingCeo.x + 10 }); P.tickPlane(0.05, false); const first = boss.emote; boss.emote = null; P.tickPlane(0.05, false);
  check('and the boss wonders about it, once', () => { assert.equal(first, '?'); assert.equal(boss.emote, null); });
});
failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
