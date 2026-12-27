// What a picture costs (22.12.2026): the drawing calls the game makes for one,
// counted, not timed - a busy machine changes nothing about them. Before the
// sheets were kept (src/art/sprites.js SHEETS) a quiet office took 13,500 and
// the car park 17,300, half of them for an IT floor nobody was looking at.
// node tools/bench/cost.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

let seed = 23; Math.random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const noop = () => {};
let rects = 0, onIt = 0, itCtx = null;
const el = () => {
  const e = { width: 1920, height: 1080, clientWidth: 1920, style: {}, getBoundingClientRect: () => ({ width: 1920, height: 1080 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop };
  const ctx = fakeContext({ fillRect: () => { rects++; if (ctx === itCtx) onIt++; } });
  ctx.canvas = e; e.getContext = () => ctx;
  return e;
};
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const E = await import('../../src/embed.js');
itCtx = (await import('../../src/art/sprites.js')).loCtx;
const { SCENE } = await import('../../src/sim/scene.js');
const { peopleOn } = await import('../../src/render/ears.js');
const { cam, camT, cut, pip, render } = await import('../../src/render/live.js');
const { ACT } = await import('../../src/sim/acts.js');
const { CH } = await import('../../src/sim/state.js');
let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const run = (frames, ms = 1000 / 60) => { rects = onIt = 0; for (let i = 0; i < frames; i++) { now += ms; frame(now); } return [Math.round(rects / frames), Math.round(onIt / frames)]; };

const canvas = el(); E.mountStage(canvas); E.playStage(true);
E.gameStage.startDay({ dayIndex: 2, career: { days: 10, weeks: 2, badges: [], seen: [] }, answers: [], storyFlags: {} });
E.jumpStage(120); run(120);

console.log('\nWhat a picture costs');
check('the office at rest', () => { const [n, it] = run(120); assert.ok(n > 500 && n < 5000, `${n} calls`); assert.ok(it > 300, `the IT floor is in the picture and took ${it}`); });
for (const [floor, room, most] of [['roof', null, 4500], ['eg', 'parking', 4500], ['ug', null, 4500]]) check(`looking around on ${floor}: the IT floor is out of the picture and is not painted`, () => {
  E.watchStage({ floor, ...(room && { room }) }); run(200);
  const [n, it] = run(60);
  // (at rest every second frame has no picture)
  assert.equal(it, 0); assert.ok(n > 100 && n < most, `${n} calls`);
});
check('unless the corner of a telephone call shows it', () => {
  const line = SCENE.line;
  SCENE.line = { floor: 'og2', x: 640, y: 150, span: 40, people: true };
  run(30); const [, it] = run(30);
  assert.ok(pip.a > 0, 'no corner'); SCENE.line = line;
  assert.ok(it > 300, `the corner shows a floor nobody painted (${it})`);
  run(60);
});
check('back on the IT floor it is painted again, once a picture', () => {
  E.watchStage(null); run(200);
  const [, it] = run(60);
  assert.ok(it > 300); onIt = 0; render(1); const once = onIt;
  assert.ok(once > 300 && once < it * 1.5, `${once} against ${it}`);
});
check('a fast monitor gets no more pictures than anybody sees', () => {
  const pictures = hz => { let n = 0; for (let i = 0; i < hz; i++) { rects = 0; now += 1000 / hz; frame(now); if (rects) n++; } return n; };
  const got = Object.fromEntries([60, 75, 120, 144, 165, 240].map(hz => [hz, pictures(hz)]));
  // somebody is always on their way in the office at large
  for (const hz of [60, 75]) assert.ok(got[hz] >= hz * 0.9, JSON.stringify(got));
  for (const hz of [120, 144, 165, 240]) assert.ok(got[hz] >= 50 && got[hz] <= 75, JSON.stringify(got));
});
console.log('\nWhile nothing travels');
// pictures in a second at 60 Hz
let nobody = null;
const drawn = secs => { let n = 0; for (let i = 0; i < secs * 60; i++) { if (nobody) for (const p of peopleOn(nobody)) p.visible = false; rects = 0; now += 1000 / 60; frame(now); if (rects) n++; } return n / secs; };
check('somebody read about who stands and talks gets every second picture', () => {
  E.gameStage.event('open', 'cof_meeting_1', { pool: 'coffee' }); drawn(4);
  // somebody may be passing: wait until they have
  let n = 60; for (let k = 0; k < 40 && n > 36; k++) n = drawn(1);
  assert.ok(n >= 28 && n <= 36, `${n} pictures a second`);
});
check('a camera on its way, a cut and the ground shaking get them all too', () => {
  const frames = (n, each) => { let got = 0; for (let i = 0; i < n; i++) { each(i); rects = 0; now += 1000 / 60; frame(now); if (rects) got++; } return got; };
  for (const [what, each, after] of [
    ['shake', () => { ACT.shake = 1; }, () => { ACT.shake = 0; }],
    ['cut', i => { if (!i) cut(noop, { out: 0.3, in: 0.4 }); }, noop],
    ['camera', () => { cam.x += 0.5; if (camT) camT.x = cam.x; }, noop]
  ]) {
    // somebody may be passing: wait until they have
    let rest = 60; for (let k = 0; k < 15 && rest > 40; k++) rest = frames(60, noop);
    assert.ok(rest <= 40, `${what}: not at rest before it (${rest} of 60)`);
    const n = frames(32, each); after(); assert.ok(n >= 30, `${what}: ${n} of 32`); drawn(2);
  }
});
check('whoever walks through it gets them all, from the first step on', () => {
  E.leapStage(5, 'cof_meeting_1'); drawn(2);
  E.gameStage.event('open', 'sq_plant_1', { pool: 'sidequests' }); drawn(3);
  E.gameStage.event('answer', 'sq_plant_1', { index: 2 });
  const me = CH.mueller; let wait = 0, from = me.x;
  while (Math.abs(me.x - from) < 1 && wait++ < 600) { now += 1000 / 60; frame(now); }
  assert.ok(wait < 600, 'he never went'); from = me.x;
  let n = 0; for (let i = 0; i < 60; i++) { rects = 0; now += 1000 / 60; frame(now); if (rects) n++; }
  assert.ok(Math.abs(me.x - from) > 15, `he went ${me.x - from}`); assert.ok(n >= 59, `${n} of 60`);
  E.leapStage(5, 'sq_plant_1'); drawn(2);
});
check('the car park and the roof are never at rest: the street, the birds, the sky', () => {
  for (const [floor, room] of [['eg', 'parking'], ['roof', null]]) { E.watchStage({ floor, ...(room && { room }) }); drawn(4); nobody = floor; assert.ok(drawn(4) >= 58, floor); nobody = null; }
  E.watchStage(null); drawn(3);
});
console.log('\nWhat the player may turn down');
const { GLOSS } = await import('../../src/render/gloss.js');
const wideAt = (level, dpr) => { window.devicePixelRatio = dpr; E.stageDetail(level); return canvas.width; };
check('full stops at 2560 across, light at 1280, and neither draws more than the window has', () => {
  assert.deepEqual([wideAt('full', 1), wideAt('full', 1.25), wideAt('full', 2)], [1920, 2400, 2560]);
  assert.deepEqual([wideAt('light', 1), wideAt('light', 2)], [1280, 1280]);
  assert.equal(canvas.height, 720, 'the picture lost its shape');
  assert.equal(wideAt('nonsense', 1), 1920, 'an unknown level is full');
});
check('light: every second picture while they walk, no gloss, and full is the same as before', () => {
  E.watchStage({ floor: 'eg', room: 'parking' }); drawn(4);
  const at = level => { E.stageDetail(level); drawn(1); const n = drawn(4), [calls] = run(120); return { n, calls, gloss: GLOSS.on }; };
  const full = at('full'), light = at('light'), again = at('full');
  assert.ok(full.n >= 58 && again.n >= 58, `full got ${full.n} and ${again.n} of 60`);
  assert.ok(light.n >= 28 && light.n <= 36, `light got ${light.n} of 60`);
  assert.deepEqual([full.gloss, light.gloss, again.gloss], [true, false, true]);
  E.watchStage(null);
});
console.log(failures ? `\n${failures} FAILED` : '\nall within what they may cost'); process.exit(failures ? 1 : 0);
