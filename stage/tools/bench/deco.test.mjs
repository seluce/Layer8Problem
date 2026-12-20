// What hangs on the walls for the room's sake (src/art/deco.js): on bare
// wall, clear of everything a decision leaves behind and of the floors'
// moments and live lights, above the furniture, and never on the IT floor.
// node tools/bench/deco.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import fs from 'node:fs';

// the art needs a canvas to load: one that records what is painted on it and
// where it lands, since a window is painted moved (art/furniture.js windowAt)
const noop = () => {};
const painted = [];
let at = [0, 0];
const saved = [];
const own = {
  fillRect(x, y, w, h) { painted.push({ x: x + at[0], y: y + at[1], w, h, col: ctx.fillStyle }); },
  save() { saved.push([...at]); },
  restore() { at = saved.pop() || [0, 0]; },
  translate(x, y) { at = [at[0] + x, at[1] + y]; },
  getTransform() { return { e: at[0], f: at[1] }; },
  scale() { throw new Error('a scaled painting is not recorded where it lands'); }
};
const ctx = new Proxy(own, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let seed = 7 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { STOREYS } = await import('../../src/art/floors.js');
const { DECO, paintDeco } = await import('../../src/art/deco.js');
const { lampHousing } = await import('../../src/art/furniture.js');
const { G } = await import('../../src/art/rooms.js');
const { drawFloorLive } = await import('../../src/render/house.js');
const { MOMENTS } = await import('../../src/sim/moments.js');
const { MOMENT_DRAW } = await import('../../src/render/moments.js');
const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const { anchorOf } = await import('../../src/traces/marks.js');
const { THINGS } = await import('../../src/art/things.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, process.env.LONG ? 30 : 6).join('\n        ')); } };
const pixels = rects => { const px = new Set(); for (const r of rects) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`${x}:${y}`); return px; };
const record = draw => { painted.length = 0; at = [0, 0]; draw(); return painted.splice(0); };
const PHASES = ['day', 'evening', 'night'];

// every piece, with what it paints
const PIECES = Object.entries(DECO).flatMap(([floor, list]) => list.map(([name, draw]) => ({ floor, name, rects: record(draw) })));
for (const p of PIECES) p.px = pixels(p.rects);

check('the pieces are on floors the house has, and none on the IT floor', () => {
  assert.ok(PIECES.length >= 4, `${PIECES.length} pieces`);
  assert.deepEqual(Object.keys(DECO).filter(f => !STOREYS[f]), []);
  assert.equal(DECO.og2, undefined, 'the IT floor is the prototype\'s');
  assert.deepEqual(PIECES.filter(p => !p.rects.length).map(p => p.name), [], 'a piece that paints nothing');
});
check('each has a name of its own', () => assert.equal(new Set(PIECES.map(p => p.name)).size, PIECES.length));
check('the house paints them, after the floor and its lamps', () => {
  const src = fs.readFileSync(new URL('../../src/art/building.js', import.meta.url), 'utf8');
  assert.match(src, /STOREYS\[f\]\.paint\(ph\);[^\n]*lampHousing\(x - 32\); paintDeco\(f\);/);
  for (const f of Object.keys(DECO)) assert.equal(record(() => paintDeco(f)).length, PIECES.filter(p => p.floor === f).reduce((n, p) => n + p.rects.length, 0), f);
});
// a piece that reached below 100 would stand on the floor for the walks
// (tools/make-blocks.mjs LOW), and under the lamps' strip it is ceiling
check('a piece hangs between the lamps and the furniture', () => {
  const bad = PIECES.filter(p => p.rects.some(r => r.y < 50 || r.y + r.h > 100)).map(p => p.name);
  assert.deepEqual(bad, []);
});
// under every pixel of a piece the floor shows its bare wall, at every time
// of day: no window, poster, shelf or lamp housing beneath it
check('a piece hangs on bare wall', () => {
  const bad = [];
  for (const f of Object.keys(DECO)) for (const ph of PHASES) {
    const under = record(() => { STOREYS[f].paint(ph); for (const [x] of STOREYS[f].lamps) lampHousing(x - 32); });
    const isWall = r => r.y === G.ceil && r.h === G.base - G.ceil && r.w >= 60;
    for (const p of PIECES.filter(q => q.floor === f)) {
      let n = 0;
      for (const k of p.px) {
        const [x, y] = k.split(':').map(Number);
        const top = under.findLast(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
        if (!top || !isWall(top)) n++;
      }
      if (n) bad.push(`${p.name} (${ph}): ${n} pixels not on bare wall`);
    }
  }
  assert.deepEqual([...new Set(bad)], []);
});
// what the live layer draws on a floor: its lamps, the racks' lights,
// H.A.L.G.E.R.D.'s lens, the marten
check('nor under what the live layer draws there', () => {
  const bad = [];
  for (const f of Object.keys(DECO)) {
    const live = new Set();
    for (let t = 0; t < 600; t += 0.7) for (const k of pixels(record(() => drawFloorLive(f, t)))) live.add(k);
    assert.ok(live.size > 100, `${f}: the live layer is seen`);
    for (const p of PIECES.filter(q => q.floor === f)) { const n = [...p.px].filter(k => live.has(k)).length; if (n) bad.push(`${p.name}: ${n} pixels`); }
  }
  assert.deepEqual(bad, []);
});
// every form a decision leaves on a floor, and what an opening shows: at
// three moments of its motion and in every state its thing draws
const STATES = [{ live: true, age: 0, followed: false }, { live: false, age: 1, followed: false }, { live: false, age: 2, followed: false }, { live: false, age: 2, followed: true }];
const FORMS = [
  ...Object.entries(MARK_LINES).flatMap(([f, l]) => [l.thing ? l : null, l.later?.thing ? l.later : null, l.also].filter(Boolean).map(form => ({ f, form }))),
  ...Object.entries(MARK_SCENES).map(([f, form]) => ({ f, form })),
  ...Object.entries(MARK_DAYS).flatMap(([f, l]) => [l.thing ? l : null, l.also].filter(Boolean).map(form => ({ f, form })))
];
check('nor on anything a decision leaves behind', () => {
  const bad = [];
  let seen = 0;
  for (const { f, form } of FORMS) {
    const a = anchorOf(form), here = PIECES.filter(p => p.floor === a.floor);
    if (!here.length) continue;
    seen++;
    const px = new Set();
    for (const t of [0, 0.37, 0.71]) for (const st of STATES) for (const k of pixels(record(() => THINGS[form.thing].draw(a.x, a.y, t, st)))) px.add(k);
    for (const p of here) { const n = [...p.px].filter(k => px.has(k)).length; if (n) bad.push(`${p.name} under ${f} (${form.thing}): ${n} pixels`); }
  }
  assert.ok(seen > 20, `${seen} forms on the floors with pieces`);
  assert.deepEqual(bad, []);
});
check('nor where a moment plays', () => {
  const bad = [];
  for (const m of MOMENTS) {
    const here = PIECES.filter(p => p.floor === m.floor);
    if (!here.length) continue;
    const px = new Set();
    for (let a = 0; a <= m.dur; a += 0.05) for (const k of pixels(record(() => MOMENT_DRAW[m.id](a)))) px.add(k);
    for (const p of here) { const n = [...p.px].filter(k => px.has(k)).length; if (n) bad.push(`${p.name} in ${m.id}: ${n} pixels`); }
  }
  assert.deepEqual(bad, []);
});

// ---------- the lettering ----------
const { FONT, WIDE, signWidth } = await import('../../src/art/rooms.js');
check('an M, a W and an H are three letters', () => {
  // three columns left one pixel between them: "=WARM" read "=HARM"
  for (const ch of ['M', 'W']) assert.equal(WIDE[ch]?.length, 25, `${ch} is back in three columns`);
  assert.ok([...WIDE.M].filter((c, i) => c !== WIDE.W[i]).length >= 6);
  assert.equal(signWidth('WARM H'), 6 + 4 + 4 + 6 + 3 + 4);
});
check('every poster is as wide as its words, in both languages', () => {
  const art = fs.readFileSync(new URL('../../src/art/floors.js', import.meta.url), 'utf8');
  const words = ['de', 'en'].map(l => fs.readFileSync(new URL(`../../src/text/${l}.js`, import.meta.url), 'utf8'));
  const found = [...art.matchAll(/poster\([^,]+, \d+, (\d+), \d+, '[^']+', \[tx\('([\w.]+)'\)\]/g)];
  assert.ok(found.length >= 5, `${found.length} posters`);
  for (const [, w, key] of found) for (const t of words) {
    const s = t.match(new RegExp(`'${key.replace('.', '\\.')}': "([^"]*)"`))[1];
    assert.ok(signWidth(s) - 1 <= w - 2, `${key}: "${s}" takes ${signWidth(s) - 1} of ${w - 2}`);
  }
});

// ---------- the rain on the glass ----------
// It runs down the outside, so whatever stands inside in front of a window
// stands in front of the rain too: the cactus on the kitchen's sill, the
// anteroom's cabinet before its window, the gold frame over the board's.
const ROOMS = await import('../../src/art/rooms.js');
const { GLASS } = await import('../../src/art/building.js');
const { RAIN_ON_GLASS, rainOnGlass, streakOnGlass } = await import('../../src/render/house.js');
const { FIXTURE_DEPTH } = await import('../../src/render/fixtures.js');
const { DEPTH } = await import('../../src/render/marks.js');
const panesOf = f => {
  record(() => { ROOMS.PANES.length = 0; STOREYS[f].paint('day'); for (const [x] of STOREYS[f].lamps) lampHousing(x - 32); paintDeco(f); });
  return ROOMS.takePanes();
};
const IN_FRONT = [['og5', 236, 84, 'the anteroom\'s cabinet'], ['og5', 655, 70, 'the gold frame'], ['og2', 251, 84, 'the cactus on the kitchen\'s sill']];
check('what stands inside before a window is known to its pane', () => {
  record(() => ROOMS.drawBackground(600));
  const glass = { og2: ROOMS.IT_GLASS, og5: panesOf('og5') };
  const missed = IN_FRONT.filter(([f, x, y]) => { const q = glass[f].find(p => !p.open && x >= p.x0 && x < p.x1 && y >= p.top && y < p.bottom); return !q || !ROOMS.behindPane(q, x, y); });
  assert.deepEqual(missed.map(m => m[3]), []);
  assert.equal(ROOMS.PANES.length, 0, 'the collecting ends with the floor');
});
check('the rain runs down the glass and behind them, on every floor', () => {
  const bad = [];
  let wet = 0;
  for (const f of Object.keys(STOREYS)) {
    GLASS[f] = panesOf(f);
    for (const t of [0, 0.37, 1.1, 2.9, 5.3]) for (const r of record(() => rainOnGlass(f, t))) {
      const q = GLASS[f].find(p => !p.open && r.x >= p.x0 && r.x < p.x1 && r.y >= p.top && r.y < p.bottom);
      if (!q) continue;
      wet++;
      for (let y = r.y; y < r.y + r.h; y++) if (ROOMS.behindPane(q, r.x, y)) bad.push(`${f} ${r.x},${y}`);
    }
  }
  assert.ok(wet > 100, `${wet} drops on the glass`);
  assert.deepEqual([...new Set(bad)].slice(0, 8), []);
});
check('the IT floor\'s rain goes the same way, and on a floor the glass is drawn first', () => {
  const live = fs.readFileSync(new URL('../../src/render/live.js', import.meta.url), 'utf8');
  assert.match(live, /for \(const q of IT_GLASS\)[^\n]*streakOnGlass\(/);
  assert.ok(RAIN_ON_GLASS < FIXTURE_DEPTH && RAIN_ON_GLASS < DEPTH.cover && RAIN_ON_GLASS < DEPTH.wall, `${RAIN_ON_GLASS}`);
  // a streak over the cactus leaves it out
  const q = ROOMS.IT_GLASS[0], out = record(() => streakOnGlass(q, 251, 80, 3));
  assert.deepEqual(out, []);
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
