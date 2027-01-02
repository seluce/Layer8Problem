// Something of everybody's own on their desk (src/art/own.js): on the desks
// the house has, clear of all that a decision leaves or a day puts there, and
// the game's only. What hangs on the wall behind is held by deco.test.mjs.
// node tools/bench/own.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { formsOn, meet, painted, pixels } from './forms.mjs';

let draws = 0, a = 5 >>> 0;
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext({ fillRect(x, y, w, h) { painted.push({ x, y, w, h }); if (painted.length > 4e5) painted.length = 0; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { hooks } = await import('../../src/core/hooks.js');
const { LIVED } = await import('../../src/art/lived.js');
const { SHEETS } = await import('../../src/art/sprites.js');
const ST = await import('../../src/sim/state.js');
const { FIXTURES } = await import('../../src/art/fixtures.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { THINGS } = await import('../../src/art/things.js');
const { drawItem, sitStandDesk } = await import('../../src/art/furniture.js');
const { drawDuck } = await import('../../src/art/finds.js');
const { drawTissues } = await import('../../src/art/cold.js');
const { SICK_DESKS } = await import('../../src/sim/cold.js');
const { DUCK_PLACES } = await import('../../src/sim/duck.js');
const { MOMENTS } = await import('../../src/sim/moments.js');
const { MOMENT_DRAW } = await import('../../src/render/moments.js');
const { pokeables } = await import('../../src/render/pokes.js');
const O = await import('../../src/art/own.js');
const { mountStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const px = f => { painted.length = 0; f(); return pixels(); };

const desks = Object.entries(STOREYS).flatMap(([f, s]) => (s.items ?? []).filter(it => it.k === 'desk').map(it => ({ ...it, floor: f })));
const top = it => Math.floor(it.y) - 15;
check('the recorded pages have bare desks', () => { assert.equal(LIVED.on, false); for (const it of desks) assert.equal(px(() => O.drawOwn(it, top(it), [])).size, 0, it.prog); });
mountStage(el()); SHEETS.kept = false;

const MINE = desks.filter(it => O.OWN[it.prog]).map(it => {
  const o = O.OWN[it.prog], all = new Set();
  // at many moments, with somebody there and with nobody
  for (let n = 0; n < 60; n++) { ST.tickClock(0.37); for (const here of [false, true]) for (const k of px(() => o.draw(Math.round(it.x), top(it), here))) all.add(k); }
  return { it, o, px: all };
});
check('each belongs to a desk of the house, on its own floor, by a name of its own', () => {
  assert.ok(MINE.length >= 9, `${MINE.length}`); assert.deepEqual(Object.keys(O.OWN).filter(p => !desks.some(it => it.prog === p)), []);
  assert.deepEqual(MINE.filter(m => m.o.floor !== m.it.floor).map(m => m.o.id), []); assert.equal(new Set(MINE.map(m => m.o.id)).size, MINE.length);
});
check('each stands on the desk or the monitor, inside its box', () => {
  for (const { it, o, px: p } of MINE) {
    const [x0, y0, x1, y1] = o.box, X = Math.round(it.x), T = top(it), ys = [], xs = []; for (const k of p) { const [x, y] = k.split(':').map(Number); xs.push(x - X); ys.push(y - T); }
    assert.ok(Math.min(...xs) >= x0 && Math.max(...xs) < x1 && Math.min(...ys) >= y0 && Math.max(...ys) < y1, `${o.id}: ${Math.min(...xs)}..${Math.max(...xs)}, ${Math.min(...ys)}..${Math.max(...ys)}`);
    if (o.id !== 'fairyLights') assert.ok([-1, -20].includes(Math.max(...ys)), `${o.id} hangs at ${Math.max(...ys)}`);
  }
});
// (the fairy lights hang on the monitor's own frame)
check('and over nothing that stands there anyway', () => {
  LIVED.on = false; try { for (const { it, o, px: p } of MINE) { if (o.id === 'fairyLights') continue; const bare = px(() => drawItem({ ...it, riser: false }, [])), screen = px(() => { ctx.fillRect(Math.round(it.x) + 14, top(it) - 18, 18, 14); }); assert.ok(!meet(p, bare) && !meet(p, screen), o.id); } } finally { LIVED.on = true; }
});

const FORMS = await formsOn(Object.keys(STOREYS));
const met = MINE.map(m => [m, [...new Set(FORMS.filter(q => q.floor === m.it.floor && meet(m.px, q.px)).map(q => q.thing ?? q.name))]]);
check('nothing a decision leaves lies under it but what it makes way for', () => {
  assert.ok(FORMS.length > 120, `${FORMS.length} forms`); assert.deepEqual(met.flatMap(([m, names]) => names.filter(k => !(m.o.gives ?? []).includes(k)).map(k => `${m.o.id}: ${k}`)), []);
  for (const [m, names] of met) for (const k of m.o.gives ?? []) { assert.ok(THINGS[k], k); assert.ok(names.includes(k), `${m.o.id} makes way for ${k}, which is nowhere near`); }
});
check('it is gone while one of them stands, and while a scene has put something there', () => {
  const was = [hooks.thingShown, hooks.actThings]; hooks.thingShown = () => false; hooks.actThings = () => [];
  try {
    for (const { it, o } of MINE) {
      const there = () => px(() => O.drawOwn(it, top(it), [])).size; assert.ok(there(), o.id);
      for (const k of o.gives ?? []) { hooks.thingShown = n => n === k; assert.equal(there(), 0, `${o.id}: ${k}`); } hooks.thingShown = () => false;
      hooks.actThings = f => (f === it.floor ? [{ x: it.x + (o.box[0] + o.box[2]) / 2, y: top(it) + 2 }] : []); assert.equal(there(), 0, `${o.id} in a scene`);
      hooks.actThings = f => (f === it.floor ? [{ x: it.x + 90, y: top(it) + 2 }] : []); assert.ok(there(), `${o.id} gone for a thing elsewhere`); hooks.actThings = () => [];
    }
  } finally { [hooks.thingShown, hooks.actThings] = was; }
});
check('clear of what a day puts on a desk: fixtures, the duck, the cold\'s tissues, a rare moment', () => {
  const bad = [];
  for (const { it, o, px: p } of MINE) {
    for (const x of FIXTURES[it.floor] ?? []) if (meet(p, px(() => x.draw(x.x, 1)))) bad.push(`${o.id}: ${x.id}`);
    for (const q of DUCK_PLACES) if (q.floor === it.floor && meet(p, px(() => drawDuck(q.x, q.y)))) bad.push(`${o.id}: duck ${q.id}`);
    for (const [who, d] of Object.entries(SICK_DESKS)) if (d.floor === it.floor && meet(p, px(() => drawTissues(...d.box)))) bad.push(`${o.id}: tissues of ${who}`);
    for (const m of MOMENTS) if (m.floor === it.floor) for (let k = 0; k <= m.dur; k += 0.1) if (meet(p, px(() => MOMENT_DRAW[m.id](k)))) { bad.push(`${o.id}: ${m.id}`); break; }
  }
  assert.deepEqual(bad, []);
});
check('the metronome beats while Herr Petzold sits there, and stands still when he is gone', () => {
  const { it } = MINE.find(m => m.o.id === 'metronome'), shapes = people => { const s = new Set(); for (let n = 0; n < 40; n++) { ST.tickClock(0.21); painted.length = 0; O.drawOwn(it, top(it), people); s.add(JSON.stringify(painted.splice(0))); } return s.size; };
  assert.equal(shapes([]), 1); assert.ok(shapes([{ x: it.x, sit: true }]) > 2); assert.equal(shapes([{ x: it.x, sit: false }]), 1);
});
check('the goldfish stays in its bowl', () => {
  const { it, o } = MINE.find(m => m.o.id === 'goldfish'), X = Math.round(it.x), at = new Set();
  for (let n = 0; n < 80; n++) { ST.tickClock(0.37); painted.length = 0; o.draw(X, top(it)); for (const r of painted.splice(-2)) for (let i = 0; i < r.w; i++) at.add(r.x + i - X); }
  assert.ok(Math.min(...at) >= 34 && Math.max(...at) <= 40 && at.size >= 6, [...at].sort().join());
});
check('no die, and nothing but the game draws it', () => { const d = draws; for (const { it } of MINE) O.drawOwn(it, top(it), []); assert.equal(draws, d); assert.doesNotMatch(readFileSync(new URL('../../src/art/own.js', import.meta.url), 'utf8'), /Math\.random|houseRng/); assert.ok(pokeables('og3').length); assert.ok(sitStandDesk); });

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
