// What Müller does with an item of the backpack (src/sim/items.js): every
// item the game lets him use has ways of being used, each way runs to its end
// and gives him back as he was, never the same way twice running, every sound
// it gives is one the game plays, every pose and prop is drawn, the camera
// comes to him and goes home, the doll cuts up to the boss and back, a scene
// ends a use and what waits plays after it, the player looking around keeps
// the camera, and the emergency tie is worn with the boss. Only the game.
// node tools/bench/items.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let a = 31 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const grad = { addColorStop: noop };
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : /Gradient|Pattern/.test(String(k)) ? () => grad : k === 'measureText' ? () => ({ width: 10 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { floorOfY } = await import('../../src/sim/places.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { REP_NAMES } = await import('../../src/sim/reactions.js');
const I = await import('../../src/sim/items.js');
const { IN_HAND } = await import('../../src/art/inhand.js');
const { WEARS } = await import('../../src/render/marks.js');
const { cam, camT } = await import('../../src/render/live.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage, watchStage, onStageSound, STAGE_HOME } = await import('../../src/embed.js');
const { ITEM_SOUNDS, STAGE_SOUNDS, VENDING_SOUNDS } = await import('../../../src/engine/engine_audio.js');
const { ITEM_ACTS, ITEMS, useItem, muellerFree } = I;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); if (each(i / 20) === true) return true; } return false; };
const until = (secs, f) => run(secs, () => !!f());
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const GAME = new URL('../../../src/', import.meta.url);
const tree = async lang => (await import(new URL(`data/${lang}/data_items.js`, GAME))).items;
const heard = [];
onStageSound(name => heard.push(name));

const m = CH.mueller;
/** A morning at half past ten, Müller with nothing to do and the camera at home. */
const morning = () => { gameStage.startDay({ dayIndex: 3 }); jumpStage(180); run(1); until(60, () => muellerFree(m)); };
const look = () => ({ pose: m.pose, prop: m.prop, dir: m.dir, sit: m.sit, x: Math.round(m.x), gest: m.gest ?? null, act: m.act?.label ?? null });
/** Play one way to its end; what the frames saw on the way. */
function play(id, way, secs = 20) {
  const seen = { near: false, gest: new Set(), floors: new Set(), boss: new Set(), len: 0, before: null, after: null, up: [], walked: false };
  useItem(id, way);
  run(secs, t => {
    // as the use takes him: what it put aside is what he was doing
    if (ITEMS.now && !seen.before) { const n = ITEMS.now; seen.before = { pose: n.home.pose, prop: n.home.prop, dir: n.home.dir, sit: m.sit, x: Math.round(m.x), gest: null, act: n.away.act?.label ?? null }; }
    if (ITEMS.now) seen.len = t;
    // as the use leaves him, before the house gives him the next thing to do
    else if (seen.len && !seen.after) seen.after = look();
    if (cam.z > 1.6) seen.near = true;
    if (m.gestT > 0 && m.gest) seen.gest.add(m.gest);
    seen.floors.add(floorOfY(cam.y));
    const w = HOUSE.wichtig;
    if (w?.gestT > 0 && w.gest) seen.boss.add(w.gest);
    if (floorOfY(cam.y) === 'og5') { seen.up.push(w.dir); if (w.path?.length) seen.walked = true; }
    return !ITEMS.now && !ITEMS.queue.length && t > 1 && Math.abs(cam.z - STAGE_HOME.z) < 0.01;
  });
  return seen;
}

mountStage(el());
playStage(true);

console.log('\nWhat may be used');
const de = await tree('de'), en = await tree('en');
check('every item with a `use` in both trees has its ways, and nothing else has any', () => {
  for (const items of [de, en]) assert.deepEqual(Object.keys(items).filter(id => items[id].use).sort(), [...I.ITEM_IDS].sort());
  for (const [id, ways] of Object.entries(ITEM_ACTS)) assert.ok(Object.keys(ways).length >= 2, `${id} has one way: it would look the same every time`);
});
check('the emergency tie is the passive against the boss in both trees', () => {
  for (const items of [de, en]) assert.equal(REP_NAMES[items.tie?.passive?.onChar], I.TIE_FOR);
});
const steps = Object.values(ITEM_ACTS).flatMap(ways => Object.values(ways).flatMap(w => w.steps));
check('every pose a way asks for is drawn', () => {
  const figures = src('art/figures.js');
  const poses = new Set(steps.filter(s => s[0] === 'g').map(s => s[1]).concat(['typefast', 'jolt', 'clutch']));
  assert.deepEqual([...poses].filter(p => !figures.includes(`case '${p}':`)), []);
});
check('every prop a way puts in his hand is drawn', () => {
  const figures = src('art/figures.js');
  const props = new Set(steps.filter(s => s[0] === 'g').flatMap(s => [s[3], ...s.slice(4).map(b => b.prop)]).filter(Boolean));
  assert.deepEqual([...props].filter(p => !figures.includes(`case '${p}':`) && !IN_HAND[p]), []);
  assert.ok(WEARS.tie && WEARS.choc, 'the tie or the chocolate cannot be worn');
});
check('it draws no die of the page and touches nothing of the recorded world', () => {
  const s = src('sim/items.js');
  assert.doesNotMatch(s, /Math\.random|\bfx\(|\bW\b|import[^;]*\bW\b/);
});
check('only the game ticks it, starts it with the day and ends it with a scene, a leap and the evening', () => {
  const e = src('embed.js');
  assert.match(e, /tickItems\(dt, stageItemFree\(\)\)/);
  assert.match(e, /resetItems\(itemSeed\(seed\)\)/);
  assert.match(e, /if \(step === 'open'\) \{[^\n]*endItems\(\)/);
  assert.match(e, /endDay: landed\([^\n]*resetItems\(\)/);
  assert.match(e, /stageLeap\.close \?\?= close; return; \}\n[^\n]*\n  endItems\(\)/);
  assert.doesNotMatch(src('main.js'), /items\.js/);
  assert.doesNotMatch(src('stage.js'), /items\.js/);
});

console.log('\nEvery way');
morning();
for (const [id, ways] of Object.entries(ITEM_ACTS)) {
  for (const way of Object.keys(ways)) {
    check(`${id} ${way}: runs to its end and gives him back as he was`, () => {
      if (!muellerFree(m)) until(60, () => muellerFree(m));
      // the ways for his desk, and the ones that type, are played where he sits
      const atDesk = !!ways[way].ok || ways[way].steps.some(st => st[0] === 'type');
      if (atDesk) until(240, () => muellerFree(m) && m.sit && !m.act && (way !== 'annoy' || I.neighbour(m)));
      assert.ok(!ways[way].ok || ways[way].ok(m), 'he never sat down for it');
      const seen = play(id, way);
      const before = seen.before;
      assert.equal(ITEMS.now, null, 'still under way after 20 seconds');
      assert.ok(seen.len > 2.5 && seen.len < 9, `it took ${seen.len.toFixed(1)} s`);
      assert.ok(seen.gest.size > 0, 'his hands did nothing');
      assert.ok(seen.near, 'the camera did not come to him');
      assert.deepEqual(seen.after, before);
      if (way === 'whole') assert.equal(m.itemWear, 'choc', 'the whole bar left nothing round his mouth');
      assert.deepEqual([camT.x, camT.y, camT.z], [STAGE_HOME.x, STAGE_HOME.y, STAGE_HOME.z], 'the camera did not go home');
      run(I.ITEM_PACE.come);
    });
  }
}
check('every sound a way gives is one the game plays, and every item sound is given', () => {
  const plays = new Set([...ITEM_SOUNDS, ...STAGE_SOUNDS, ...VENDING_SOUNDS]);
  assert.deepEqual([...new Set(heard)].filter(s => !plays.has(s)), []);
  assert.deepEqual(ITEM_SOUNDS.filter(s => !heard.includes(s)), []);
});

check('stopped on his way, he stands while he uses it and goes on afterwards', () => {
  assert.ok(until(600, () => muellerFree(m) && m.path.length > 1 && m.act?.label === 'everyday'), 'he never went anywhere');
  const act = m.act, path = m.path, to = path.at(-1);
  useItem('sandwich', 'bites');
  run(0.1);
  const x = m.x;
  assert.ok(ITEMS.now, 'the sandwich waited for the walk');
  until(12, () => !ITEMS.now);
  assert.ok(Math.abs(m.x - x) < 1, `he walked on while eating (${(m.x - x).toFixed(1)} px)`);
  assert.equal(m.act, act, 'what he was doing was lost');
  assert.ok(until(60, () => Math.abs(m.x - to.x) < 2 || m.act !== act), 'he never got where he was going');
});

console.log('\nWhich way');
check('never the same way twice running', () => {
  ITEMS.played.length = 0;
  for (let i = 0; i < 8; i++) { until(60, () => muellerFree(m)); play('stressball', null); }
  const ways = ITEMS.played.map(p => p.split(':')[1]);
  assert.equal(ways.length, 8);
  assert.ok(ways.every((w, i) => i === 0 || w !== ways[i - 1]), ways.join(' '));
  assert.ok(new Set(ways).size >= 3, `only ${[...new Set(ways)].join(', ')}`);
});

console.log('\nThe doll');
check('the pin cuts up to the boss in his office, he jerks and holds the spot, and the picture comes back', () => {
  const w = HOUSE.wichtig;
  assert.ok(w?.visible && w.floor === 'og5', `the boss is not in his office (${w?.floor}, ${w?.state})`);
  until(60, () => muellerFree(m));
  const seen = play('voodoo_doll', 'pin');
  assert.ok(seen.floors.has('og5'), 'the picture never went up to him');
  assert.ok(seen.boss.has('jolt') && seen.boss.has('clutch'), [...seen.boss].join());
  // he looks round, and is left facing the way he faced
  assert.ok(seen.up.some(d => d !== seen.up[0]), 'he never looked round');
  if (!seen.walked) assert.equal(seen.up.at(-1), seen.up[0], 'he was left looking the other way');
  assert.equal(floorOfY(cam.y), 'og2');
});
check('without him in the house there is no cut', () => {
  const w = HOUSE.wichtig, was = w.visible;
  w.visible = false;
  try { const seen = play('voodoo_doll', 'twist'); assert.ok(!seen.floors.has('og5')); assert.equal(seen.boss.size, 0); } finally { w.visible = was; }
});

console.log('\nWhat has the picture');
check('a scene opening ends a use where it is, and a use meanwhile plays after the scene', () => {
  useItem('donut', 'bites');
  until(5, () => m.gestT > 0);
  assert.ok(ITEMS.now);
  gameStage.event('open', 'cof_note', { pool: 'coffee' });
  assert.equal(ITEMS.now, null);
  assert.equal(m.act?.label === 'item', false, 'he is still busy with the doughnut');
  useItem('chocolate', 'row');
  run(4);
  assert.equal(ITEMS.now, null, 'the chocolate was eaten in the middle of the scene');
  assert.equal(ITEMS.queue.length, 1);
  leapStage(0, SCENE.id);
  assert.ok(until(30, () => ITEMS.now?.id === 'chocolate'), 'the chocolate never came');
  until(20, () => !ITEMS.now);
});
check('while the player looks around, he uses it and the camera stays theirs', () => {
  until(30, () => Math.abs(cam.z - STAGE_HOME.z) < 0.01 && muellerFree(m));
  watchStage({ floor: 'og3' });
  run(3);
  // the house runs ahead meanwhile, and gives him errands
  until(90, () => muellerFree(m));
  const seen = play('energy', 'sip', 30);
  assert.ok(!seen.near, 'the camera went to him');
  assert.ok(seen.gest.size > 0, 'he did nothing');
  assert.equal(floorOfY(cam.y), 'og3');
  watchStage(null);
  run(3);
});

console.log('\nThe tie');
check('worn in a scene with the boss while it is in the backpack, and only then', () => {
  until(30, () => Math.abs(cam.z - STAGE_HOME.z) < 0.01);
  gameStage.values({ items: ['tie'] });
  gameStage.event('open', 'cof_note', { pool: 'coffee', char: 'Dr. Wichtig' });
  run(1);
  assert.equal(m.itemWear, 'tie');
  leapStage(0, SCENE.id);
  run(2);
  assert.equal(m.itemWear ?? null, null, 'he kept it on after the scene');
  gameStage.event('open', 'cof_note', { pool: 'coffee', char: 'Kevin' });
  run(1);
  assert.equal(m.itemWear ?? null, null, 'he wore it for Kevin');
  leapStage(0, SCENE.id);
  gameStage.values({ items: [] });
  gameStage.event('open', 'cof_note', { pool: 'coffee', char: 'Dr. Wichtig' });
  run(1);
  assert.equal(m.itemWear ?? null, null, 'he wore a tie he does not have');
  leapStage(0, SCENE.id);
  run(2);
});
check('the evening ends a use and drops what waits', () => {
  useItem('bubble_wrap', 'pops');
  useItem('donut');
  until(5, () => ITEMS.now);
  gameStage.endDay();
  assert.deepEqual([ITEMS.now, ITEMS.queue.length, m.gest ?? null], [null, 0, null]);
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
