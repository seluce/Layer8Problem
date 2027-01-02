// Scarf and cap for whoever goes out in winter (src/render/winter.js): the
// whole cast in them, pixel by pixel, when they go on and come off, and that
// what a scene puts on somebody goes first. The game's only.
// node tools/bench/winter.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let draws = 0, a = 3 >>> 0;
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
// a canvas that holds pixels, the last colour on top
function canvas() {
  const px = new Map(), c = { width: 640, height: 360, px, style: {}, addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop, getBoundingClientRect: () => ({ width: 640, height: 360 }) };
  const ctx = fakeContext({ fillRect(x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (/^#[0-9a-f]{6}$/i.test(ctx.fillStyle)) px.set(`${x + i},${y + j}`, ctx.fillStyle.toLowerCase()); } });
  ctx.canvas = c; c.getContext = () => ctx;
  return c;
}
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: canvas, getElementById: canvas };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { hooks } = await import('../../src/core/hooks.js');
const S = await import('../../src/art/sprites.js');
const { drawChar } = await import('../../src/art/figures.js');
const ST = await import('../../src/sim/state.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { GALA } = await import('../../src/sim/gala.js');
const { COLD } = await import('../../src/sim/cold.js').then(m => ({ COLD: m }));
const E = await import('../../src/embed.js');
const W = await import('../../src/render/winter.js');
const { RIDERS, dressRiders, rideOn } = await import('../../src/render/street.js');
dressRiders();

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const CAST = Object.keys(S.PAL).filter(id => id !== 'dog');
const somebody = (id, o = {}) => ({ ...(ST.CH[id] ?? ST.CH.kevin), id, x: 700, y: 140, floor: 'eg', dir: 1, pose: 'idle', path: [], walkT: 0, bob: 0, lift: 0, sit: false, talk: 0, blink: 0, red: 0, off: false, visible: true, emote: null, act: null, donned: null, wear: null, itemWear: null, ...o });
const paint = (c, t = 1) => { const k = canvas(); S.drawInto(k.getContext('2d')); drawChar(c, t); S.drawInto(null); return { px: k.px, top: c.head[1] }; };
const same = (p, q) => p.size === q.size && [...p].every(([k, v]) => q.get(k) === v);

check('the recorded pages have nobody in a cap', () => { for (const k of ['winterWear', 'hairUnder', 'coatOf']) assert.equal(hooks[k], undefined, k); });
const before = new Map(CAST.map(id => [id, paint(somebody(id)).px]));
E.mountStage(canvas()); S.SHEETS.kept = false;
const inWinter = f => { WEATHER.winter = true; WEATHER.warm = false; try { return f(); } finally { WEATHER.winter = false; WEATHER.warm = false; } };
const plain = new Map(CAST.map(id => [id, paint(somebody(id)).px]));
check('in summer everybody is as they were', () => { for (const id of CAST) assert.ok(same(before.get(id), plain.get(id)), id); });
check('outdoors in winter every one of the cast has something on, and most a cap', () => inWinter(() => {
  let caps = 0;
  for (const id of CAST) { const { px } = paint(somebody(id)); assert.ok(!same(px, plain.get(id)), id); const scarf = W.woolOf(id)[3]; assert.ok([...px.values()].includes(scarf), `${id} without a scarf`); if (!W.ownHat(id)) { caps++; assert.ok([...px.values()].includes(W.woolOf(id)[1]), `${id} without a cap`); } }
  assert.ok(caps > 50, `${caps}`);
}));
check('no bald head shows and no hair sticks out of a cap, whichever way they look', () => inWinter(() => {
  const bad = [];
  for (const id of CAST) for (const dir of [1, -1]) {
    if (W.ownHat(id) || W.woolOf(id)[0] === 'muffs') continue;
    const { px, top } = paint(somebody(id, { dir })), pal = S.PAL[id], skin = [pal.S, pal.s], hair = [pal.H, pal.h], worn = W.woolOf(id).slice(1), wide = W.woolOf(id)[0] === 'fur' ? 8 : 7;
    for (const [k, v] of px) {
      const [x, y] = k.split(',').map(Number), side = dir > 0 ? x - 700 : 699 - x; if (y > top + W.BRIM) continue;
      // the outline of the hair too: nothing is wider than what is worn
      if (side < -wide || side >= wide) bad.push(`${id} ${dir}: wider than the cap at ${k}`);
      if (worn.includes(v)) continue; if (skin.includes(v)) bad.push(`${id} ${dir}: bald at ${k}`); else if (hair.includes(v)) bad.push(`${id} ${dir}: hair at ${k}`);
    }
  }
  assert.deepEqual(bad.slice(0, 6), []);
}));
check('a cap leaves the face free', () => inWinter(() => {
  // the eyes of the plain figure are still there
  const bad = []; for (const id of CAST) { const { px, top } = paint(somebody(id)); for (const x of [701, 704]) for (const y of [top + 6, top + 7]) if (plain.get(id).get(`${x},${y}`) !== px.get(`${x},${y}`)) bad.push(`${id} ${x},${y - top}`); } assert.deepEqual(bad, []);
}));
check('who has a hat of their own keeps it, and the hair under it', () => inWinter(() => { for (const id of Object.keys(S.HAIR).filter(W.ownHat)) { const c = somebody(id); assert.ok(S.HAIR[id], id); assert.equal(W.hairUnder(c), S.HAIR[id]); } for (const id of ['kevin', 'officer', 'security', 'firefighter', 'hazmat', 'koch', 'rider3']) assert.ok(W.ownHat(id), id); for (const id of ['mueller', 'egon', 'gabi', 'rider1']) assert.ok(!W.ownHat(id), id); assert.equal(W.hairUnder(somebody('chantal')), S.HAIR.chantal); assert.equal(W.hairUnder(somebody('gabi')), W.hairUnder(somebody('gabi'))); }));
check('Chantal has a coat, and no bare legs', () => inWinter(() => { const c = somebody('chantal'), { px } = paint(c); assert.ok(W.coatOf(c)); assert.ok(![...px.values()].includes(S.PAL.chantal.D)); assert.equal(W.coatOf(c), W.coatOf(c)); const feet = [...px].filter(([k]) => +k.split(',')[1] > 133).map(([, v]) => v); assert.ok(!feet.includes(S.PAL.chantal.S)); }));
check('not in summer, not where a text has it warm, not at the gala, and nobody upstairs', () => {
  assert.equal(W.wrapped(somebody('mueller')), false);
  inWinter(() => {
    assert.equal(W.wrapped(somebody('mueller')), true); assert.equal(W.wrapped(somebody('mueller', { floor: 'roof', x: 300 })), true);
    for (const o of [{ floor: 'og2' }, { floor: 'og5' }, { floor: 'eg', x: 400 }, { floor: undefined }]) assert.equal(W.wrapped(somebody('mueller', o)), false, JSON.stringify(o));
    WEATHER.warm = true; assert.equal(W.wrapped(somebody('mueller')), false); WEATHER.warm = false; GALA.on = true; try { assert.equal(W.wrapped(somebody('mueller')), false); } finally { GALA.on = false; }
    assert.equal(W.wrapped({ ...somebody('mueller'), id: 'dog' }), false);
  });
});
check('on before the door, and off again with the floor, on a chair, or a moment after they have arrived', () => inWinter(() => {
  const c = somebody('lena', { x: 360, path: [{ x: 700, y: 140 }] }); assert.equal(W.wrapped(c), true, 'on the way out');
  c.x = 800; c.path = [{ x: 340, y: 130 }]; assert.equal(W.wrapped(c), true); c.x = 450; for (let n = 0; n < 60; n++) { ST.tickClock(0.1); assert.equal(W.wrapped(c), true, 'on the way in'); }
  c.path = []; assert.equal(W.wrapped(c), true); ST.tickClock(1); assert.equal(W.wrapped(c), true, 'at once'); ST.tickClock(3); assert.equal(W.wrapped(c), false, 'still in it'); ST.tickClock(5); assert.equal(W.wrapped(c), false);
  c.x = 700; assert.equal(W.wrapped(c), true); c.floor = 'og1'; assert.equal(W.wrapped(c), false); c.floor = 'eg'; c.x = 400; assert.equal(W.wrapped(c), false);
  c.x = 700; W.wrapped(c); c.x = 390; c.sit = true; assert.equal(W.wrapped(c), false, 'at the desk');
  c.sit = false; c.x = 300; c.path = [{ x: 200, y: 140 }]; assert.equal(W.wrapped(c), false, 'on the way to lunch');
}));
check('a figure drawn as a copy has on what its own has', () => inWinter(() => { const c = somebody('tobias', { x: 600 }); W.wrapped(c); c.x = 450; c.path = [{ x: 340, y: 130 }]; assert.equal(W.wrapped({ ...c, self: c, path: [] }), true); }));
check('whoever rides past in the street has one on too, and nobody behind a pane indoors', () => inWinter(() => {
  assert.equal(W.wrapped({ ...somebody('mueller', { floor: 'og1' }), self: 'mueller behind glass' }), false);
  for (const id of [...RIDERS, 'mueller']) { const k = canvas(); S.drawInto(k.getContext('2d')); try { rideOn(id, 700, 140, 1); } finally { S.drawInto(null); } const on = [...k.px.values()], [hat, col, , scarf] = W.woolOf(id); assert.ok(on.includes(scarf), `${id} without a scarf`); assert.equal(W.ownHat(id) || on.includes(col), true, `${id} without a cap (${hat})`); }
}));
check('what a scene, an item or the day puts on somebody goes first', () => inWinter(() => {
  for (const k of ['donned', 'wear', 'itemWear']) { const c = somebody('mueller', { [k]: 'knitcap' }); WEATHER.winter = false; const { px } = paint(somebody('mueller', { [k]: 'knitcap' })); WEATHER.winter = true; assert.ok(same(paint(c).px, px), k); assert.equal(W.hairUnder(c), S.HAIR.mueller); }
}));
check('who has the cold has one scarf on and not two', () => inWinter(() => {
  const src = readFileSync(new URL('../../src/render/winter.js', import.meta.url), 'utf8'); assert.match(src, /if \(!isSick\(c\.id\)\) scarfIn\(/); assert.ok(COLD.isSick);
}));
check('no die, and no colour made anew', () => { const d = draws; inWinter(() => { for (const id of CAST) W.winterWear(somebody(id), 690, 100, 700, 130); }); assert.equal(draws, d); assert.doesNotMatch(readFileSync(new URL('../../src/render/winter.js', import.meta.url), 'utf8'), /Math\.random|houseRng|mix\(/); });

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
