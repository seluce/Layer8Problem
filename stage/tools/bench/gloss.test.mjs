// The shining floors and the glow (src/render/gloss.js): which rooms, who is
// given back, and that the recorded pages have neither.
// node tools/bench/gloss.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that draws nothing, and frames that come when they are asked for
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { drawnRooms, FLOORS } = await import('../../src/sim/places.js');
const { lx } = await import('../../src/art/sprites.js');
const { GLOSS, SHINY, bloom, glossFloor, onFeet } = await import('../../src/render/gloss.js');
const { CH } = await import('../../src/sim/state.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { ACT } = await import('../../src/sim/acts.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
const run = secs => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); } };
/** How many figures stand on their heads while `f` runs. */
const turned = f => { const real = lx.scale; let n = 0; lx.scale = (x, y) => { if (y === -1) n++; real?.call(lx, x, y); }; try { f(); } finally { lx.scale = real; } return n; };

check('every shining room is one of its floor', () => { for (const [f, rooms] of Object.entries(SHINY)) { assert.ok(FLOORS.includes(f), f); for (const r of rooms) assert.ok(drawnRooms(f).some(d => d[0] === r), `${f} ${r}`); } });
const [, left] = drawnRooms('og2').find(r => r[0] === 'kitchen'), [, carpet] = drawnRooms('og2').find(r => r[0] === 'it');
const man = x => ({ ...CH.mueller, x, y: 130, visible: true, sit: false, path: [] });
check('the pages of the house have none of it', () => { assert.equal(GLOSS.on, false); assert.equal(turned(() => glossFloor('og2', [man(left + 80)], 0)), 0); });
mountStage(el()); playStage(true);
check('the game has', () => { assert.equal(GLOSS.on, true); assert.equal(turned(() => glossFloor('og2', [man(left + 80)], 0)), 1); });
check('a carpet gives nobody back', () => assert.equal(turned(() => glossFloor('og2', [man(carpet + 80)], 0)), 0));
check('who sits, rides or is behind a door is not given back', () => { for (const k of ['sit', 'inElev', 'upstairs', 'wc']) assert.ok(!onFeet({ ...man(80), [k]: true }), k); assert.ok(!onFeet({ ...man(80), visible: false })); assert.ok(onFeet(man(80))); });
check('the wall is copied off some ten times a second, and at once after a while away', () => {
  const real = document.createElement; let copies = 0;
  document.createElement = k => { const c = real(k), x = Object.create(c.getContext('2d')); x.drawImage = () => { copies++; }; c.getContext = () => x; return c; };
  const at = t => { const before = copies; glossFloor('og5', [], t); return copies - before; };
  try {
    assert.equal(at(100), 1, 'not at the first look');
    let n = 0; for (let i = 1; i <= 60; i++) n += at(100 + i / 60);
    assert.ok(n >= 5 && n <= 12, `${n} in a second`);
    assert.equal(at(140), 1, 'after a while away'); assert.equal(at(3), 1, 'after the clock was set back');
  } finally { document.createElement = real; }
});
check('the glow leaves the canvas as it found it', () => {
  const ctx = { imageSmoothingEnabled: false, globalAlpha: 1, globalCompositeOperation: 'source-over', drawImage() {} };
  bloom(ctx, 640, 360, {}, [0, 0, 320, 180]);
  assert.deepEqual([ctx.imageSmoothingEnabled, ctx.globalAlpha, ctx.globalCompositeOperation], [false, 1, 'source-over']);
});
check('whoever was brought in for a scene alone is given back too', () => {
  gameStage.startDay({ dayIndex: 3 }); jumpStage(150); run(1);
  gameStage.event('open', 'cof_freischalt_schlange', { pool: 'coffee' }); run(1.5);
  const extras = ACT.extras.filter(onFeet).length, all = turned(() => run(0.05));
  assert.ok(extras >= 2, `${extras}`);
  const kept = ACT.extras; ACT.extras = []; const without = turned(() => run(0.05)); ACT.extras = kept;
  assert.equal(all - without, extras);
  leapStage(5, 'cof_freischalt_schlange'); run(1.2); assert.equal(SCENE.id, null);
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
