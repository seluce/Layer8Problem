// The signs that the house is lived in (src/art/lived.js) and the street
// behind the car park (src/render/street.js): in the game only, off the clock
// and never off a die, and the street cut away exactly where the painter put
// the wall, the pillars, the lamp and the sign in front of it.
// node tools/bench/lived.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that draws nothing but counts what is filled and clipped
const noop = () => {};
const grad = { addColorStop: noop };
const drawn = { fills: 0, clips: 0, rects: [] };
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : k === 'fillRect' ? (x, y, w, h) => { drawn.fills++; } : k === 'clip' ? () => { drawn.clips++; } : k === 'rect' ? (...r) => drawn.rects.push(r) : k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : /Gradient|Pattern/.test(String(k)) ? () => grad : k === 'measureText' ? () => ({ width: 10 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { PLACES } = await import('../../src/sim/places.js');
const { drawInto } = await import('../../src/art/sprites.js');
const L = await import('../../src/art/lived.js');
const S = await import('../../src/render/street.js');
const { houseLights } = await import('../../src/render/house.js');
const { ITEM_DRAW } = await import('../../src/art/furniture.js');
const { drawDesk, lightRect, toOut } = await import('../../src/render/live.js');
const { worldY } = await import('../../src/sim/places.js');
const { CH, DESKS } = await import('../../src/sim/state.js');
const { mountStage } = await import('../../src/embed.js');
const floorsSrc = readFileSync(new URL('../../src/art/floors.js', import.meta.url), 'utf-8');
const furnSrc = readFileSync(new URL('../../src/art/furniture.js', import.meta.url), 'utf-8');
const roomsSrc = readFileSync(new URL('../../src/art/rooms.js', import.meta.url), 'utf-8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 8).join(' | ')); } };
/** Everybody who goes by between t0 and t1, once each, at minute m. */
const goneBy = (t0, t1, m) => { const seen = new Map(); for (let t = t0; t < t1; t += 0.25) for (const i of [0, 1]) { const p = S.passerIn(i, t, m); if (p) seen.set(p.key, p); } return [...seen.values()]; };
const noDice = f => { const real = Math.random; Math.random = () => { throw new Error('a die was drawn'); }; try { return f(); } finally { Math.random = real; } };

check('the recorded pages have none of it', () => {
  assert.equal(L.LIVED.on, false);
  assert.deepEqual(S.passers(100), []);
  assert.deepEqual(S.streetItems('eg', 100), []);
  assert.equal(L.tubeDark('ug', L.TUBE.x, 0), false);
});
mountStage(el());
check('the game has', () => assert.equal(L.LIVED.on, true));

check('the street stands where the painter left the car park open', () => {
  // the wall over the street and the car park's span (art/floors.js eg)
  assert.match(floorsSrc, new RegExp(`\\['parking', ${S.STREET.x0}, WW, 'open'\\]`), 'the car park moved: STREET.x0');
  assert.match(floorsSrc, new RegExp(`R\\(${S.STREET.x0}, ${S.STREET.wall}, ${S.STREET.x1 - S.STREET.x0}, 8,`), 'the wall over the street moved');
  const pillars = floorsSrc.match(/for \(const x of \[([\d, ]+)\]\) pillar\(x\); streetLamp\((\d+)\)/);
  assert.ok(pillars, 'the pillars and the lamp are painted some other way now');
  const [p1, p2] = pillars[1].split(',').map(Number), lamp = Number(pillars[2]);
  // pillar(x) is 12 wide from the ceiling, the lamp's head 10 at x - 6, its pole 2 at x
  assert.match(furnSrc, /export function pillar\(x\) \{ R\(x, 44, 12, 77,/);
  assert.match(furnSrc, /export function streetLamp\(x\) \{ R\(x, 54, 2, 67, '#4b5260'\); R\(x - 6, 52, 10, 3,/);
  assert.match(floorsSrc, /box\(P\.parkingCeo\.x - 18, 92, 26, 10, '#f4f4ef'\)/, 'the reserved sign moved');
  const want = [[p1, 44, 12, 77], [p2, 44, 12, 77], [lamp - 6, 52, 10, 3], [lamp, 55, 2, 66], [PLACES.parkingCeo.x - 18, 92, 26, 10]];
  assert.deepEqual(S.IN_FRONT, want, 'what stands in front of the street is not where it is painted');
});
check('the cut-out leaves the wall and all four in front', () => {
  let p = null; for (let t = 0; t < 600 && !p; t += 0.5) if (S.passers(t).length) p = t;
  assert.notEqual(p, null, 'nobody went by in ten minutes');
  drawInto(ctx); drawn.rects = []; drawn.clips = 0;
  S.streetItems('eg', p)[0][1]();
  drawInto(null);
  assert.equal(drawn.clips, 1);
  const [outer, ...holes] = drawn.rects;
  assert.deepEqual(outer, [S.STREET.x0, S.STREET.top, S.STREET.x1 - S.STREET.x0, S.STREET.wall - S.STREET.top], 'the street reaches over the wall or past the car park');
  assert.equal(holes.length, S.IN_FRONT.length);
  for (const [x, y, w, h] of holes) assert.ok(y + h <= S.STREET.wall && x >= S.STREET.x0 && x + w <= S.STREET.x1, `a hole outside the street: ${[x, y, w, h]}`);
});
check('one lane holds one passer at a time, and each one leaves the car park within its slot', () => {
  for (const i of [0, 1]) {
    let last = null;
    for (let t = 0; t < 3600; t += 0.1) {
      const p = S.passerIn(i, t, 500);
      if (!p) continue;
      assert.ok(p.x >= S.STREET.x0 - p.long - 1e-6 && p.x <= S.STREET.x1 + 1e-6, `${p.key} stands outside the street at ${p.x}`);
      if (last && last.key !== p.key) assert.ok(Number(p.key.split(':')[1]) > Number(last.key.split(':')[1]), 'two passers overlap in one lane');
      last = p;
    }
  }
});
check('busy on the way in and home, quieter by day, few at night, and all five kinds come by', () => {
  const n = m => goneBy(0, 7200, m).length;
  const rush = n(500), day = n(700), night = n(1400);
  assert.ok(rush > day * 1.4 && day > night * 2, `rush ${rush}, day ${day}, night ${night}`);
  const kinds = new Set(goneBy(0, 7200, 500).map(p => p.kind));
  assert.deepEqual([...kinds].sort(), ['bike', 'bus', 'car', 'police', 'taxi']);
  const share = k => goneBy(0, 36000, 700).filter(p => p.kind === k).length / goneBy(0, 36000, 700).length;
  assert.ok(share('police') < 0.06 && share('car') > 0.45, `police ${share('police').toFixed(3)}, car ${share('car').toFixed(3)}`);
});
check('every kind draws, by day and at night, without a die', () => {
  // searched at the quietest of the two hours: a slot full then is full at the busier one
  const firstOf = {}; env.time = 1200;
  for (let t = 0; t < 20000 && Object.keys(firstOf).length < 5; t += 0.5) for (const p of S.passers(t)) if (!(p.kind in firstOf) && p.x > 560 && p.x < 760) firstOf[p.kind] = t;
  assert.equal(Object.keys(firstOf).length, 5, `only ${Object.keys(firstOf)}`);
  for (const time of [600, 1200]) {
    env.time = time;
    for (const [kind, t] of Object.entries(firstOf)) {
      drawInto(ctx); drawn.fills = 0;
      noDice(() => S.streetItems('eg', t).forEach(([, f]) => f()));
      drawInto(null);
      assert.ok(drawn.fills > 12, `${kind} at ${time} drew ${drawn.fills} rects`);
    }
  }
});
check('the head lamps light the dark, and only cars and the bus have them', () => {
  let t = 0; while (!S.passers(t).some(p => p.kind !== 'bike') && t < 20000) t += 0.5;
  env.time = 600;
  assert.deepEqual(S.streetLights(t), []);
  env.time = 1200;
  const lit = S.streetLights(t);
  assert.equal(lit.length, S.passers(t).filter(p => p.kind !== 'bike').length);
  const v = { x0: -64, y0: -2000, vw: 2000, vh: 4000 };
  assert.ok(houseLights(v, t).some(l => l.c === '255,236,170'), 'the light pass leaves them out');
  env.time = 600;
});
check('a head lamp lights the street and not the reception behind the wall', () => {
  // a car turning off to the west: its glow stood on the reception's wall
  env.time = 1200;
  let t = 0; while (!S.passers(t).some(p => p.dir < 0 && p.kind !== 'bike' && p.x < S.STREET.x0 + 4) && t < 40000) t += 0.25;
  const { x0, x1, top, wall } = S.STREET, v = { x0: 300, y0: worldY('eg', 0), vw: 700, vh: 200, s: 2 };
  const lamps = houseLights({ ...v, y0: -2000, vh: 4000 }, t).filter(l => l.c === '255,236,170');
  assert.ok(lamps.length && lamps.some(l => l.x - l.r < x0), 'no lamp near the wall to try');
  for (const l of lamps) {
    assert.deepEqual(l.box, [x0, worldY('eg', top), x1, worldY('eg', wall)]);
    for (const k of [1, 0.5]) {
      const [X, Y] = toOut(l.x, l.y, v), r = lightRect(l, X * k, Y * k, l.r * v.s * k, v, k);
      const [bx0, by0] = toOut(x0, worldY('eg', top), v), [bx1, by1] = toOut(x1, worldY('eg', wall), v);
      assert.ok(!r || (r[0] >= bx0 * k - 1e-9 && r[1] >= by0 * k - 1e-9 && r[0] + r[2] <= bx1 * k + 1e-9 && r[1] + r[3] <= by1 * k + 1e-9), `a glow at ${l.x} reaches past the open back`);
    }
  }
  // and a lamp of the house is painted whole, as it always was
  assert.deepEqual(lightRect({ x: 0, y: 0 }, 10.3, 20.7, 5.1, v), [10.3 - 5.1, 20.7 - 5.1, 2 * 5.1, 2 * 5.1]);
  env.time = 600;
});

check('the tube in the basement corridor stutters now and then, and goes out with its light', () => {
  assert.match(floorsSrc, new RegExp(`\\[${L.TUBE.x}, 'corridor'\\]`), 'the basement corridor\'s lamp moved');
  let out = 0, fits = 0; const N = 36000;
  for (let i = 0; i < N; i++) { const t = i / 10; if (L.tubeOut(t)) out++; }
  for (let s = 0; s < 3600; s += 4) if (Array.from({ length: 40 }, (_, i) => L.tubeOut(s + i / 10)).some(Boolean)) fits++;
  assert.ok(out / N > 0.02 && out / N < 0.15, `out ${(100 * out / N).toFixed(1)} % of the time`);
  assert.ok(fits > 60 && fits < 300, `${fits} fits an hour`);
  assert.equal(L.tubeDark('ug', 92, 0) || L.tubeDark('eg', L.TUBE.x, 0), false, 'another lamp flickers');
  let t = 0; while (!L.tubeOut(t)) t += 0.05;
  env.time = 600;
  const v = { x0: -64, y0: -2000, vw: 2000, vh: 4000 }, lamp = l => l.x === L.TUBE.x && l.c === '255,244,214';
  const ug = houseLights(v, t).filter(lamp).length, on = houseLights(v, t + 0.04 + [...Array(400)].findIndex((_, i) => !L.tubeOut(t + 0.04 + i * 0.05)) * 0.05).filter(lamp).length;
  assert.ok(on > ug, 'its light stays on while the tube is out');
});
check('a cup steams one half hour in two, the dishes at lunch only', () => {
  let n = 0; for (let m = 480; m < 990; m++) if (L.freshCoffee('mueller', m)) n++;
  assert.ok(n > 510 * 0.3 && n < 510 * 0.7, `${n} minutes of 510`);
  assert.ok(!L.lunchHot(689) && L.lunchHot(690) && L.lunchHot(824) && !L.lunchHot(825));
  assert.match(furnSrc, /export function counterBack\(x0, x1\) \{\n  box\(x0, 66, x1 - x0, 20, '#cfd6dc'\); for \(let x = x0 \+ 10; x < x1 - 6; x \+= 22\)/, 'the dishes behind the counter moved');
  assert.match(floorsSrc, /counterBack\(40, 136\)/, 'the counter moved: CANTEEN_DISHES');
  for (const c of L.CUPS) assert.ok(floorsSrc.includes(`'${c}']`) || floorsSrc.includes(`'${c}'],`), `no cup on a table is ${c}`);
});
check('a cup steams under somebody sitting at it over a fresh coffee, and only then', () => {
  const minute = (key, fresh) => { for (let m = 480; m < 990; m++) if (L.freshCoffee(key, m) === fresh && !L.lunchHot(m)) return m; };
  const fills = f => { drawInto(ctx); drawn.fills = 0; try { noDice(f); } finally { drawInto(null); } return drawn.fills; };
  // a desk with a mug (art/furniture.js): steam is three wisps
  const desk = { x: 100, y: 130, mug: '#f4f4ef', screen: '#24324a' }, sits = [{ sit: true, x: 101, y: 130 }], stands = [{ sit: false, x: 101, y: 130 }];
  env.time = minute(100, true);
  const hot = fills(() => ITEM_DRAW.desk(desk, sits)), away = fills(() => ITEM_DRAW.desk(desk, stands)), far = fills(() => ITEM_DRAW.desk(desk, [{ sit: true, x: 140, y: 130 }]));
  env.time = minute(100, false);
  const cold = fills(() => ITEM_DRAW.desk(desk, sits));
  assert.deepEqual([hot - cold, away, far], [3, cold, cold], 'the desk\'s mug');
  // a table: the cups steam (one of two here is no cup), at lunch or over a fresh coffee
  const table = { x: 200, y: 140, w: 50, on: [[10, '#f4f4ef'], [30, '#c0392b']] }, at = [{ sit: true, x: 220, y: 140 }];
  env.time = 700; const lunch = fills(() => ITEM_DRAW.table(table, at)), nobody = fills(() => ITEM_DRAW.table(table, []));
  env.time = minute('table200', false); const after = fills(() => ITEM_DRAW.table(table, at));
  env.time = minute('table200', true); const fresh = fills(() => ITEM_DRAW.table(table, at));
  assert.deepEqual([lunch - after, fresh - after, nobody], [3, 3, after], 'the table\'s cups');
  // Müller's own desk (render/live.js), at the same moment with him in his chair and out of it
  const d = DESKS.find(q => q.owner === 'mueller'), m = CH.mueller, was = { x: m.x, sit: m.sit, visible: m.visible };
  try {
    const at = (fresh, sit) => { env.time = minute('mueller', fresh); Object.assign(m, { x: d.x, sit, visible: true }); return fills(() => drawDesk(d, 5)); };
    assert.deepEqual([at(true, true) - at(true, false), at(false, true) - at(false, false)], [3, 0], 'Müller\'s mug');
  } finally { Object.assign(m, was); env.time = 600; }
});
check('the water cooler gulps inside its bottle', () => {
  assert.match(roomsSrc, /box\(438, 82, 11, 17, '#9fd3ef'\)/, 'the bottle moved');
  const { x, w, top, bottom } = L.COOLER;
  assert.ok(x >= 439 && x + w <= 448 && top >= 83 && bottom <= 98);
  drawInto(ctx); drawn.fills = 0; noDice(() => L.coolerGulp(0.5)); const rising = drawn.fills; drawn.fills = 0; L.coolerGulp(L.COOLER.rise + 1); drawInto(null);
  assert.ok(rising > 0 && drawn.fills === 0);
});

if (failures) { console.log(`\n${failures} failed`); process.exit(1); }
console.log('\nall passed');
process.exit(0);
