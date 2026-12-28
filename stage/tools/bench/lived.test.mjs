// The signs that the house is lived in (src/art/lived.js) and the street
// behind the car park (src/render/street.js): in the game only, off the clock
// and never off a die, and the street cut away exactly where the painter put
// the wall, the pillars, the lamp and the sign in front of it.
// node tools/bench/lived.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that draws nothing but counts what is filled and clipped
const noop = () => {};
const drawn = { fills: 0, clips: 0, rects: [] };
const ctx = fakeContext({ fillRect: (x, y, w, h) => { drawn.fills++; }, clip: () => { drawn.clips++; }, rect: (...r) => drawn.rects.push(r) });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { PLACES, X_RIGHT } = await import('../../src/sim/places.js');
const { drawInto } = await import('../../src/art/sprites.js');
const L = await import('../../src/art/lived.js');
const S = await import('../../src/render/street.js');
const { houseLampOn, houseLights } = await import('../../src/render/house.js');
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

const A = await import('../../src/render/animals.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { MOMENTS, momentState } = await import('../../src/sim/moments.js');
const { ROUNDS } = await import('../../src/sim/guests.js');
const MO = await import('../../src/sim/moments.js');
const LV = { ...(await import('../../src/sim/lives.js')), ...(await import('../../src/lives/index.js')) };
const FU = await import('../../src/art/furniture.js');
const ST = await import('../../src/sim/state.js');
const atDesk = [{ sit: true, x: PLACES.ceoSeat.x, y: PLACES.ceoSeat.y }];
check('the recorded pages have none of it', () => {
  assert.equal(L.LIVED.on, false);
  assert.deepEqual(S.passers(100), []);
  assert.deepEqual(S.streetItems('eg', 100), []);
  assert.equal(L.tubeDark('ug', L.TUBE.x, 0), false);
  assert.deepEqual([A.animalItems('og5', atDesk, 1), A.animalItems('roof', [], 1)], [[], []]);
});
mountStage(el());
check('the game has', () => assert.equal(L.LIVED.on, true));

check('the street stands where the painter left the car park open', () => {
  // the wall over the street and the car park's span (art/floors.js eg)
  assert.match(floorsSrc, new RegExp(`\\['parking', ${S.STREET.x0}, WW, 'open'\\]`), 'the car park moved: STREET.x0');
  assert.match(floorsSrc, new RegExp(`R\\(${S.STREET.x0}, ${S.STREET.wall}, ${900 - S.STREET.x0}, 8,`), 'the wall over the street moved');
  // and on past the last pillar to the edge of the picture (art/building.js drive)
  assert.equal(S.STREET.x1, X_RIGHT);
  const house = readFileSync(new URL('../../src/art/building.js', import.meta.url), 'utf-8');
  assert.match(house, new RegExp(`H\\(WW, at\\(${S.STREET.wall}\\), w, 8,`), 'the wall ends with the car park');
  assert.match(house, /for \(const x of \[-6, WW\]\) \{ const tall = f === 'eg' && x === WW \? G\.foot - 18 : ST; H\(x, worldY\(f, 18\), 6, tall,/, 'the corner of the house is painted some other way');
  const pillars = floorsSrc.match(/for \(const x of \[([\d, ]+)\]\) pillar\(x\); streetLamp\((\d+)\)/);
  assert.ok(pillars, 'the pillars and the lamp are painted some other way now');
  const [p1, p2] = pillars[1].split(',').map(Number), lamp = Number(pillars[2]);
  // pillar(x) is 12 wide from the ceiling, the lamp's head 10 at x - 6, its pole 2 at x
  assert.match(furnSrc, /export function pillar\(x\) \{ R\(x, 44, 12, 77,/);
  assert.match(furnSrc, /export function streetLamp\(x\) \{ R\(x, 54, 2, 67, '#4b5260'\); R\(x - 6, 52, 10, 3,/);
  assert.match(floorsSrc, /box\(P\.parkingCeo\.x - 18, 92, 26, 10, '#f4f4ef'\)/, 'the reserved sign moved');
  const want = [[p1, 44, 12, 77], [p2, 44, 12, 77], [900, 44, 6, 77], [lamp - 6, 52, 10, 3], [lamp, 55, 2, 66], [PLACES.parkingCeo.x - 18, 92, 26, 10]];
  assert.deepEqual(S.IN_FRONT, want, 'what stands in front of the street is not where it is painted');
});
check('the cut-out leaves the wall and all of them in front', () => {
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
const { BOSS_RED } = await import('../../src/render/golfclub.js');
check('no car on the street wears the red of the boss\'s own', () => assert.ok(S.PAINT.length > 5 && !S.PAINT.includes(BOSS_RED), S.PAINT.join(' ')));
check('every kind draws, by day and at night, without a die', () => {
  const firstOf = {}; env.time = 700;
  for (let t = 0; t < 20000 && Object.keys(firstOf).length < 5; t += 0.5) for (const p of S.passers(t)) if (!(p.kind in firstOf) && p.x > 560 && p.x < 760) firstOf[p.kind] = t;
  assert.equal(Object.keys(firstOf).length, 5, `only ${Object.keys(firstOf)}`);
  // of a bike behind the wall the dark leaves nothing to see, so none comes then
  env.time = 1200; assert.ok(!Array.from({ length: 4000 }, (_, i) => S.passers(i * 5)).flat().some(p => p.kind === 'bike'), 'a bike at night');
  for (const time of [600, 1200]) {
    env.time = time;
    for (const [kind, t] of Object.entries(firstOf)) {
      if (kind === 'bike' && time === 1200) continue;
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
    // the notes on it are painted once and put down whole from then on
    fills(() => drawDesk(d, 5));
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

// what the animals draw: every rectangle, with where it is
const filled = f => { const got = []; ctx.fillRect = (x, y, w, h) => got.push([x, y, w, h]); drawInto(ctx); try { noDice(f); } finally { drawInto(null); delete ctx.fillRect; } return got; };
const drawAll = items => filled(() => items.forEach(i => i[1]()));
check('the light in sales burns all night (fm_countdown_lights), in the game alone', () => {
  const was = env.time; env.time = 1290;
  try {
    assert.deepEqual([houseLampOn('og1', 'sales'), houseLampOn('og1', 'marketing')], [true, false]);
    L.LIVED.on = false; assert.equal(houseLampOn('og1', 'sales'), false, 'on a recorded page');
  } finally { env.time = was; L.LIVED.on = true; }
});
check('the koi come to the glass while somebody sits at the boss\'s desk, and drift back', () => {
  env.time = 600;
  const x0 = PLACES.ceoAquarium.x - 20;
  // a first look finds them where they would be; from then on they swim
  assert.equal(A.koiItems([], 100).length, 0, 'nobody sits, and they are drawn');
  const k = [];
  for (let t = 100.1; t < 104; t += 0.1) { A.koiItems(atDesk, t); k.push(A.koi.k); }
  assert.ok(k[9] > 0.2 && k[9] < 0.5 && k.at(-1) === 1, `a second in ${k[9]}, at the end ${k.at(-1)}`);
  const rects = drawAll(A.koiItems(atDesk, 104.1));
  assert.ok(rects.length >= 6, `${rects.length} rectangles`);
  for (const [x, y, w, h] of rects) assert.ok(x > x0 && x + w <= x0 + 39 && y >= 86 && y + h <= 100, `${[x, y, w, h]} outside the water`);
  // somebody standing by the desk is not sitting at it
  for (let t = 104.2; t < 108; t += 0.1) A.koiItems([{ sit: false, x: PLACES.ceoSeat.x, y: PLACES.ceoSeat.y }], t);
  assert.equal(A.koi.k, 0);
  assert.equal(A.koiItems([], 108.1).length, 0);
  // and after a while nobody looked, the boss already at his desk: there at once
  assert.equal(A.koiItems(atDesk, 200).length, 1); assert.equal(A.koi.k, 1);
  // a koi jumping out of the tank is one of the two (sim/moments.js fish)
  Object.assign(momentState, { now: MOMENTS.find(m => m.id === 'fish'), start: momentState.clock });
  try { assert.equal(A.koiItems(atDesk, 200.1).length, 0, 'while one is out jumping'); } finally { momentState.now = null; }
});
check('the pigeons on the railing fly up when somebody comes out to smoke, and come back', () => {
  const was = WEATHER.now;
  try {
    WEATHER.now = 'clear'; env.time = 600;
    // they sit on the railing (art/floors.js roof: railing(500, 596), its top at 96)
    assert.match(floorsSrc, /railing\(500, 596\)/, 'the railing moved: PERCH');
    let items = A.perchItems([], 300);
    assert.equal(A.perch.st, 'sit');
    for (const [x, y, w, h] of drawAll(items)) assert.ok(x >= 500 && x + w <= 596 && y + h <= A.PERCH.y + 1, `${[x, y, w, h]} off the railing`);
    // Bernd and Jürgen at their cigarette are near enough (sim/guests.js)
    for (const who of ['bernd', 'juergen']) for (const r of ROUNDS[who].rounds.filter(r => r.stops[0][0] === 'smokers')) {
      const x = PLACES.smokers.x + (r.stops[0][4].dx ?? 0);
      assert.ok(Math.abs(x - (A.PERCH.xs[0] + A.PERCH.xs.at(-1)) / 2) < A.PERCH.near, `${who} smokes at ${x}, too far off`);
    }
    const smoker = [{ x: PLACES.smokers.x - 8, y: 128 }];
    let t = 300.1;
    A.perchItems(smoker, t);
    assert.equal(A.perch.st, 'off');
    for (; t < 300.1 + A.PERCH.fly + 1; t += 0.1) items = A.perchItems(smoker, t);
    assert.deepEqual([A.perch.st, items.length], ['away', 0]);
    // while somebody smokes there they stay away, and come back a while after
    for (let m = 0; m < 20; m++, t += 0.1) { env.time = 600 + m; A.perchItems(smoker, t); }
    assert.equal(A.perch.st, 'away');
    const left = env.time;
    for (; env.time < left + A.PERCH.back - 1; env.time += 1, t += 0.1) A.perchItems([], t);
    assert.equal(A.perch.st, 'away', 'back too soon');
    for (; env.time <= left + A.PERCH.back + 1; env.time += 1, t += 0.1) A.perchItems([], t);
    assert.equal(A.perch.st, 'in');
    for (const s = t; t < s + A.PERCH.fly + 1; t += 0.1) A.perchItems([], t);
    assert.equal(A.perch.st, 'sit');
    // not in the rain and not in the dark
    WEATHER.now = 'rain'; assert.equal(A.perchItems([], t += 0.1).length, 0, 'in the rain');
    WEATHER.now = 'clear'; env.time = 1260; assert.equal(A.perchItems([], t += 0.1).length, 0, 'at night');
  } finally { WEATHER.now = was; env.time = 600; }
});

check('the house cat waits at the patio door for Herr Löffel\'s saucer, eats and goes', () => {
  const { LIVES } = LV, { CAT_AT_DOOR } = MO, { PATIO } = FU;
  const was = WEATHER.now;
  try {
    WEATHER.now = 'clear';
    const at = (m, cues = {}) => A.catAtDoor(m, cues).cat;
    assert.deepEqual([at(CAT_AT_DOOR.from - 1), at(CAT_AT_DOOR.from), at(CAT_AT_DOOR.until - 1), at(CAT_AT_DOOR.until)], [null, 'wait', 'wait', null], 'nobody comes');
    const put = CAT_AT_DOOR.from + 12, cues = { patioOpen: put - 0.3, catBowl: put };
    assert.deepEqual(A.catAtDoor(put + 1, cues), { cat: 'eat', bowl: true, open: true, put });
    assert.equal(A.catAtDoor(put + 1, { ...cues, patioShut: put + 0.5 }).open, false, 'the door stays open');
    const { eat, wash, off } = A.CAT_DOOR;
    assert.deepEqual([at(put + eat + 0.1, cues), at(put + eat + wash + 0.1, cues), at(put + eat + wash + off + 0.1, cues)], ['wash', 'off', null]);
    assert.ok(put + eat + wash + off < CAT_AT_DOOR.done, 'she is still about when the car park\'s cat may come');
    assert.equal(A.catAtDoor(put + 40, cues).bowl, true, 'the saucer stays out');
    WEATHER.now = 'rain'; assert.deepEqual(A.catAtDoor(put + 1, cues), { cat: null, bowl: false, open: false }, 'in the rain');
    WEATHER.now = 'clear';
    // where she sits is the terrace behind the door
    const rects = filled(() => A.animalItems('eg', [], 5).forEach(i => i[1]()));
    assert.equal(rects.length, 0, 'drawn with nothing to show');
    env.time = CAT_AT_DOOR.from + 2;
    const sat = filled(() => A.animalItems('eg', [], 5).forEach(i => i[1]()));
    assert.ok(sat.length > 8, `${sat.length} rectangles`);
    for (const [x, y, w, h] of sat) assert.ok(x >= PATIO.x && x + w <= PATIO.x + PATIO.w && y >= PATIO.top && y + h <= PATIO.bottom, `${[x, y, w, h]} outside the door`);
    // the saucer: his ritual keeps inside her waiting, and puts it out between opening and shutting the door
    const r = LIVES.koch.rituals.find(x => x.name === 'cat_bowl');
    assert.ok(r.at[0] >= CAT_AT_DOOR.from && r.at[1] <= CAT_AT_DOOR.until - 4, `his ${r.at} against her ${CAT_AT_DOOR.from}-${CAT_AT_DOOR.until}`);
    const order = rain => {
      WEATHER.now = rain ? 'rain' : 'clear';
      LV.LIFE.cues = {}; let m = 0; const seen = [];
      for (const st of r.steps(LV.lifeTools)) if (st[0] === 'do') { env.time = 900 + ++m; st[1]({}); seen.push(...Object.keys(LV.LIFE.cues).filter(k => !seen.includes(k))); }
      return seen;
    };
    assert.deepEqual(order(false), ['patioOpen', 'catBowl', 'patioShut']);
    assert.deepEqual(order(true), []);
    // and the car park's cat keeps out of these minutes (sim/moments.js)
    const moment = MO.MOMENTS.find(x => x.id === 'cat');
    env.time = CAT_AT_DOOR.from - 10; const before = moment.ok();
    env.time = CAT_AT_DOOR.from + 10; const during = moment.ok();
    env.time = CAT_AT_DOOR.done; const after = moment.ok();
    assert.deepEqual([before, during, after], [true, false, true]);
  } finally { WEATHER.now = was; LV.LIFE.cues = {}; env.time = 600; }
});

check('the secret dog looks out from under Müller\'s desk now and then while Müller sits at it', () => {
  const { CH, DESKS } = ST, { LIVED } = L, d = CH.dog, m = CH.mueller, desk = DESKS.find(q => q.owner === 'mueller');
  const keepD = { ...d, path: [...d.path] }, keepM = { ...m };
  try {
    Object.assign(d, { visible: true, off: false, under: true, pose: 'sleep', path: [], x: 716, y: 133, dir: 1 });
    Object.assign(m, { visible: true, sit: true, x: desk.x });
    const share = () => { let n = 0; for (let t = 0; t < 640; t += 0.25) n += A.dogPeeks(t) ? 1 : 0; return n / 2560; };
    const s = share();
    assert.ok(s > 0.04 && s < 0.2, `looks out ${(s * 100).toFixed(1)} % of the time`);
    // a peek is one lift of the head, a few seconds long
    let longest = 0, run = 0;
    for (let t = 0; t < 640; t += 0.25) { run = A.dogPeeks(t) ? run + 0.25 : 0; longest = Math.max(longest, run); }
    assert.ok(longest >= 2 && longest <= A.PEEK.to - A.PEEK.from + 0.25, `${longest} s`);
    const t = [...Array(2560).keys()].map(i => i / 4).find(x => A.dogPeeks(x));
    const rects = filled(() => A.dogPeekItems(t).forEach(i => i[1]()));
    assert.ok(rects.length >= 6, `${rects.length} rectangles`);
    for (const [x, y, w, h] of rects) assert.ok(x >= desk.x + 10 && x + w <= desk.x + 38 && y >= desk.y - 11 && y + h <= d.y, `${[x, y, w, h]} not under the top, between the legs`);
    m.sit = false; assert.equal(share(), 0, 'Müller up'); m.sit = true;
    m.x = desk.x + 30; assert.equal(share(), 0, 'Müller at another desk'); m.x = desk.x;
    d.under = false; assert.equal(share(), 0, 'not under the desk'); d.under = true;
    d.path = [{ x: 0, y: 0 }]; assert.equal(share(), 0, 'on his way'); d.path = [];
    LIVED.on = false; assert.equal(share(), 0, 'on a recorded page'); LIVED.on = true;
  } finally { Object.assign(d, keepD); Object.assign(m, keepM); }
});

if (failures) { console.log(`\n${failures} failed`); process.exit(1); }
console.log('\nall passed');
process.exit(0);
