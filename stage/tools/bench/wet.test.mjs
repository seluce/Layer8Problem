// What a rainy day leaves on the ground floor (src/art/wet.js): the puddles,
// the umbrella stand and the footprints are drawn on a rainy day alone and
// not at the gala, follow the clock, draw no die, and stand clear of the
// floor's furniture and of everything a decision can leave there.
// node tools/bench/wet.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import fs from 'node:fs';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
const painted = [];
const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push({ x, y, w, h }); } }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)), width: w, height: h }) : k === 'measureText' ? () => ({ width: 0 }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : noop), set: () => true });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let seed = 7 >>> 0, draws = 0;
Math.random = () => { draws++; seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env } = await import('../../src/sim/state.js');
const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const MK = await import('../../src/traces/marks.js');
const { THINGS } = await import('../../src/art/things.js');
const WET = await import('../../src/art/wet.js');
const { PUDDLES, STAND, STEPS, brolliesAt, wetAt, puddle, umbrellaStand, footprints } = WET;
const { STOREYS } = await import('../../src/art/floors.js');
const { ITEM_DRAW, plantAt, bench } = await import('../../src/art/furniture.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { GALA } = await import('../../src/sim/gala.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, process.env.LONG ? 30 : 8).join('\n        ')); } };
const src = name => fs.readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const pixels = () => { const px = new Set(); for (const r of painted.splice(0)) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`${x}:${y}`); return px; };
const meet = (a, b) => [...a].some(k => b.has(k));
const across = time => { env.time = time; };

// what each of them paints, over a whole day and a few beats of the rain
painted.length = 0;
const PUDDLE_PX = PUDDLES.map(p => { for (const t of [0, 0.13, 0.29, 0.41, 0.77, 1.9]) puddle(p, t); return pixels(); });
for (let m = 440; m <= 1100; m += 5) { across(m); umbrellaStand(m); }
const STAND_PX = pixels();
for (let m = 440; m <= 700; m += 5) footprints(m);
const STEPS_PX = pixels();
const OURS = [...PUDDLE_PX.map((px, i) => [`puddle ${i}`, px]), ['the stand', STAND_PX], ['the footprints', STEPS_PX]];

// what a decision can leave on the ground floor: every form of every line in
// every state of its thing. A thing that `cover`s lies over the whole room.
const STATES = [{ live: true, age: 0, followed: false }, { live: false, age: 1, followed: false }, { live: false, age: 2, followed: false }, { live: false, age: 2, followed: true }];
const FORMS = [];
const formsOf = (name, list) => {
  for (const form of list.filter(Boolean)) {
    const a = MK.anchorOf(form);
    if (a.floor !== 'eg' || THINGS[form.thing].cover) continue;
    for (const t of [0, 0.37, 0.71]) for (const st of STATES) THINGS[form.thing].draw(a.x, a.y, t, st);
    FORMS.push({ name, px: pixels(), stands: !!THINGS[form.thing].stands });
  }
};
for (const [f, l] of Object.entries(MARK_LINES)) formsOf(f, [l.thing ? l : null, l.later?.thing ? l.later : null, l.also]);
for (const [f, l] of Object.entries(MARK_SCENES)) formsOf(f, [l]);
for (const [f, l] of Object.entries(MARK_DAYS)) formsOf(f, [l.thing ? l : null, l.also]);
// and what stands there every day: the floor's furniture, the plant and the bench by the way in
for (const it of STOREYS.eg.items) ITEM_DRAW[it.k]?.(it);
plantAt(500); bench(486, 22);
const FURNITURE = pixels();

console.log('\nThe rain on the ground floor');
check('the forms of the ground floor are read: the bench sees what it holds them against', () => {
  assert.ok(FORMS.length > 10, `${FORMS.length} forms`);
  assert.ok(FORMS.some(f => f.name === 'path_hdd_trash') && FURNITURE.size > 500, 'a kind of form is missing');
});
check('each paints something of its own, on the ground floor between the reception and the barrier', () => {
  for (const [name, px] of OURS) {
    assert.ok(px.size, `${name} paints nothing`);
    for (const k of px) { const [x, y] = k.split(':').map(Number); assert.ok(x >= 430 && x <= 880 && y >= 100 && y <= 162, `${name} paints at ${k}`); }
  }
  for (let i = 0; i < OURS.length; i++) for (let j = i + 1; j < OURS.length; j++) assert.ok(!meet(OURS[i][1], OURS[j][1]), `${OURS[i][0]} and ${OURS[j][0]} overlap`);
});
check('none meets the furniture: the cars, the reception, the plant, the bench', () => {
  for (const [name, px] of OURS) assert.ok(!meet(px, FURNITURE), `${name} meets the furniture`);
});
check('none stands where a decision can leave something, but a pallet may be put down on wet footprints', () => {
  const bad = [];
  for (const [name, px] of OURS) for (const f of FORMS) if (meet(px, f.px) && !(name === 'the footprints' && f.stands)) bad.push(`${name} / ${f.name}`);
  // they lie on the floor, under whatever stands there
  assert.match(src('art/wet.js'), /\[0\.5, \(\) => footprints\(time\)\]/);
  assert.deepEqual(bad, []);
});
check('the stand fills as the house comes in and empties as it goes, and is empty at night', () => {
  assert.deepEqual([440, 459, 460, 475, 490, 505, 600, 989].map(brolliesAt), [0, 0, 1, 2, 3, 4, 4, 4]);
  assert.deepEqual([991, 1000, 1010, 1020, 1030, 1100].map(brolliesAt), [3, 3, 2, 1, 0, 0]);
});
check('the footprints are wet while people come in and dry by half past ten', () => {
  assert.deepEqual([469, 470, 559].map(wetAt), [0, 1, 1]);
  assert.ok(wetAt(600) > 0 && wetAt(600) < 1);
  assert.equal(wetAt(630), 0); assert.equal(wetAt(900), 0);
});
check('they draw no die', () => {
  const was = draws;
  for (const p of PUDDLES) for (const t of [0, 1, 2]) puddle(p, t);
  for (let m = 440; m < 1100; m += 30) { umbrellaStand(m); footprints(m); }
  painted.length = 0;
  assert.equal(draws, was);
});
check('the house draws them on the ground floor on a rainy day alone, and not at the gala', () => {
  const house = src('render/house.js');
  assert.match(house, /if \(f === 'eg' && WEATHER\.now === 'rain' && !GALA\.on\) items\.push\(\.\.\.wetItems\(env\.time, t\)\);/);
  assert.match(house, /import \{ mopItems, wetItems \} from '\.\.\/art\/wet\.js';/);
});
check('nothing outside the art reads them: no figure and no plan', () => {
  for (const dir of ['sim', 'staging', 'traces', 'scene']) for (const f of fs.readdirSync(new URL(`../../src/${dir}/`, import.meta.url), { recursive: true }).filter(f => String(f).endsWith('.js')))
    assert.doesNotMatch(src(`${dir}/${f}`), /art\/wet\.js/, `${dir}/${f}`);
});

// ---------- the floor the cleaner has just mopped ----------
console.log('\nThe mopped floor');
const { MOP, mopView } = await import('../../src/sim/mopping.js');
const { mopItems, mopBucket } = WET;
const PRINTS = [496, 490, 484, 478, 472, 466, 460, 454].map((x, i) => ({ x, y: 128 + (i % 2), dir: -1 }));
const view = (o = {}) => ({ patch: MOP.patch, prints: PRINTS, wipedTo: Infinity, wet: 1, bucket: [MOP.at[0] + 11, MOP.at[1] + 2], ...o });
const drawn = v => { painted.length = 0; for (const [, f] of mopItems(v)) f(); return pixels(); };
const FLOOR_PX = drawn(view({ bucket: null })), BUCKET_PX = (() => { painted.length = 0; mopBucket(MOP.at[0] + 11, MOP.at[1] + 2); return pixels(); })();
check('the wet patch and the prints lie on the reception\'s tiles, the bucket stands clear of its furniture', () => {
  const { from, to, y, h } = MOP.patch;
  // a print's heel may stand three pixels past the patch's edge
  for (const k of FLOOR_PX) { const [x, yy] = k.split(':').map(Number); assert.ok(x >= from - MOP.beyond && x <= to + 3 && yy >= y - h && yy <= y + h, `the floor at ${k}`); }
  for (const k of BUCKET_PX) { const [x] = k.split(':').map(Number); assert.ok(x > 300 && x < 520, `the bucket at ${k}`); }
  assert.ok(!meet(BUCKET_PX, FURNITURE), 'the bucket meets the furniture');
  assert.ok(!meet(BUCKET_PX, STAND_PX), 'the bucket meets the umbrella stand');
});
check('a print the mop has been over again is gone, the others stay', () => {
  const shine = drawn(view({ bucket: null, prints: [] })), own = px => new Set([...px].filter(k => !shine.has(k)));
  const all = own(drawn(view({ bucket: null }))), half = own(drawn(view({ bucket: null, wipedTo: 475 })));
  assert.ok(all.size > half.size && half.size > 0, `${all.size} then ${half.size}`);
  assert.ok([...half].every(k => +k.split(':')[0] < 478), 'a wiped print still shows');
});
check('dry, only the bucket is left; with nothing to show, nothing', () => {
  assert.deepEqual(mopItems(view({ wet: 0 })).length, 1);
  assert.deepEqual(mopItems(null), []);
  MOP.on = false; assert.equal(mopView(500), null);
});
check('it draws no die either', () => {
  const was = draws;
  for (const wet of [1, 0.5, 0.1]) drawn(view({ wet }));
  painted.length = 0;
  assert.equal(draws, was);
});
check('the house draws it on the ground floor, and not at the gala', () => {
  assert.match(src('render/house.js'), /if \(f === 'eg' && !GALA\.on\) items\.push\(\.\.\.mopItems\(mopView\(env\.time\)\)\);/);
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
