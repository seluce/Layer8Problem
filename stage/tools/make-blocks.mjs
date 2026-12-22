// Writes src/sim/blocks.js: what stands on each floor, read off the art, so
// the walks go round it (src/sim/ways.js). A block is [left, right, back,
// front] in the floor's own numbers: x across, y the line the feet stand on.
//
// Two kinds of thing stand there.
// - What the floor's picture paints against the wall: everything that
//   reaches from the wall down onto the floor (below its foot at y 112),
//   joined to whatever of it touches, so a bench is one block with its legs.
//   It runs from the wall to its lowest pixel: nobody passes behind a
//   printer.
// - The furniture drawn among the people (a floor's items, the IT floor's
//   desks, its kitchen's standing table and corner bench): as wide as it is painted, and from the line its feet are drawn
//   on back by its depth (ITEM_DEPTH beside the drawings).
// - What a decision leaves standing in the room (src/art/things.js, a
//   thing that `stands`), at each place a trace line (a flag's, an
//   opening's, a day's, and their `later` and `also`) puts it, once as it
//   first stands and once after its follow-up: of its drawing, each group of
//   touching rects that stands up from the floor (STAND_H, down to
//   STAND_FLOOR at least) is a block, back by THING_DEPTH, or back to the
//   wall for a thing drawn on it. Scattered bits lying round it are not.
// Two floors change their furniture: 'og2.deco' is the IT floor in
// December (the tree by the kitchen door), 'eg.gala' the ground floor
// dressed for the gala.
//   node tools/make-blocks.mjs          write the file
//   node tools/make-blocks.mjs --check  only compare, exit 1 on a difference
import fs from 'fs';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
let painted = [];
export const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push([x, y, w, h]); }, putImageData: noop }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window ??= { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document ??= { createElement: el, getElementById: el };

const OUT = new URL('../src/sim/blocks.js', import.meta.url);
// the wall meets the floor here; what reaches below it stands on the floor
const FOOT = 112;
// a floor's paint above this line is the wall and what hangs on it
const LOW = 100;

// the rects of the lower wall that belong to things: not the skirting and
// the long strips along a whole wall, not the floor itself
const thingRect = ([x, y, w, h]) => y + h > LOW && !(w > 60 && y + h <= FOOT + 0.5) && !(y >= FOOT && h > 40) && w < 300;
// rects that overlap or touch, joined
function joined(rects) {
  const up = rects.map((_, i) => i), top = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  const touch = (a, b) => a[0] <= b[0] + b[2] && b[0] <= a[0] + a[2] && a[1] <= b[1] + b[3] && b[1] <= a[1] + a[3];
  for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) if (touch(rects[i], rects[j])) up[top(i)] = top(j);
  const groups = new Map();
  rects.forEach((r, i) => { const k = top(i); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r); });
  return [...groups.values()];
}
// what of a floor's picture stands on its floor: [left, right, 0, front]
export function wallBlocks(rects) {
  return joined(rects.filter(thingRect))
    .filter(g => g.some(([, y, , h]) => y < FOOT + 6 && y + h > FOOT + 0.5))
    .map(g => [Math.min(...g.map(r => r[0])), Math.max(...g.map(r => r[0] + r[2])), 0, Math.max(...g.map(r => r[1] + r[3]))])
    .sort((a, b) => a[0] - b[0]);
}
// a trace thing's group stands when it reaches this far down, this tall
export const STAND_FLOOR = 123, STAND_H = 8, THING_DEPTH = 6;
// the groups of a drawing that stand up from the floor, [left, right, top, bottom]
export function standing(rects) {
  return joined(rects).map(g => [Math.min(...g.map(r => r[0])), Math.max(...g.map(r => r[0] + r[2])), Math.min(...g.map(r => r[1])), Math.max(...g.map(r => r[1] + r[3]))])
    .filter(([, , top, bottom]) => bottom >= STAND_FLOOR && bottom - top >= STAND_H);
}
// what a thing draws at a line's place, over a few seconds of its motion
export function thingRects(th, m) {
  painted = [];
  for (let t = 0; t < 6; t += 0.37) th.draw(m.a.x, m.a.y, t, m);
  return painted;
}
// every place a trace line puts a thing, in both its states: [key, blocks]
export async function computeThingBlocks() {
  (await import('../src/art/rooms.js')).paintInto(ctx);
  const { THINGS } = await import('../src/art/things.js');
  const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../src/traces/lines/index.js');
  const { anchorOf } = await import('../src/traces/marks.js');
  const { standKey } = await import('../src/render/marks.js');
  const out = {};
  for (const [flag, l] of [...Object.entries(MARK_LINES), ...Object.entries(MARK_SCENES), ...Object.entries(MARK_DAYS)]) for (const form of [l, l.later, l.also]) {
    const th = THINGS[form?.thing];
    if (!th?.stands) continue;
    for (const followed of [false, true]) {
      const m = { ...form, flag, followed, a: anchorOf(form) };
      out[standKey(m)] = standing(thingRects(th, m)).map(([L, R, , B]) => th.layer === 'wall' ? [L, R, 0, B] : [L, R, B - THING_DEPTH, B + 0.5]);
    }
  }
  for (const k of Object.keys(out)) out[k] = out[k].map(b => b.map(v => Math.round(v * 2) / 2)).sort((a, b) => a[0] - b[0] || a[2] - b[2]);
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a < b ? -1 : 1));
}
// an item among the people: [left, right, feet - depth, feet + 0.5]
export function itemBlock(it, draw, depth) {
  painted = []; draw(it, []);
  if (!painted.length) return null;
  return [Math.min(...painted.map(r => r[0])), Math.max(...painted.map(r => r[0] + r[2])), it.y - depth, it.y + 0.5];
}

export async function computeBlocks() {
  const R = await import('../src/art/rooms.js');
  const { STOREYS } = await import('../src/art/floors.js');
  const { ITEM_DRAW, ITEM_DEPTH } = await import('../src/art/furniture.js');
  const { galaItems, drawGalaUnder } = await import('../src/art/gala.js');
  const { FIXTURE_LIST } = await import('../src/art/fixtures.js');
  const { env, DESKS, KTABLE, KBENCH } = await import('../src/sim/state.js');
  const { GALA } = await import('../src/sim/gala.js');
  const items = list => list.map(it => {
    if (!(it.k in ITEM_DEPTH)) throw new Error(`${it.k}: no depth in ITEM_DEPTH`);
    return ITEM_DEPTH[it.k] ? itemBlock(it, ITEM_DRAW[it.k], ITEM_DEPTH[it.k]) : null;
  }).filter(Boolean);
  const out = {};
  R.paintInto(ctx);
  const desks = [...DESKS.flatMap(d => [{ k: 'chair', x: d.x, y: d.y }, { k: 'desk', x: d.x, y: d.y }]), KTABLE, ...KBENCH];
  for (const deco of [false, true]) {
    const was = env.deco; env.deco = deco;
    painted = []; R.drawBackground(600); const wall = wallBlocks(painted);
    env.deco = was;
    out[deco ? 'og2.deco' : 'og2'] = [...wall, ...items(desks)];
  }
  for (const f of Object.keys(STOREYS)) {
    painted = []; STOREYS[f].paint('day');
    out[f] = [...wallBlocks(painted), ...items(STOREYS[f].items || [])];
  }
  // what always stands there (art/fixtures.js): against the wall, so nobody
  // passes behind it
  for (const x of FIXTURE_LIST.filter(q => q.stands)) {
    painted = []; x.draw(x.x, 0);
    const b = [Math.min(...painted.map(r => r[0])), Math.max(...painted.map(r => r[0] + r[2])), 0, Math.max(...painted.map(r => r[1] + r[3]))];
    for (const k of x.floor === 'og2' ? ['og2', 'og2.deco'] : [x.floor]) out[k].push(b);
  }
  // the gala: the hall's own paint under the people, and its furniture
  const on = GALA.on; GALA.on = true;
  painted = []; STOREYS.eg.paint('evening'); drawGalaUnder(0);
  out['eg.gala'] = [...wallBlocks(painted), ...items(galaItems())];
  GALA.on = on;
  for (const k of Object.keys(out)) out[k] = out[k].map(b => b.map(v => Math.round(v * 2) / 2)).sort((a, b) => a[0] - b[0] || a[2] - b[2]);
  return out;
}

export function blocksSource(blocks, things) {
  const rows = list => Object.entries(list).map(([f, l]) => `  '${f}': [${l.map(b => `[${b.join(', ')}]`).join(', ')}],`);
  return `// Made by tools/make-blocks.mjs from the art; do not edit by hand.
// What stands on each floor: [left, right, back, front], x across the floor
// and y the line the feet stand on. What stands against the wall runs back
// to it (0).
export const BLOCKS = {
${rows(blocks).join('\n')}
};
// What a trace thing that stands puts in the way, by thing and place, with a
// + after its follow-up (render/marks.js standKey).
export const THING_BLOCKS = {
${rows(things).join('\n')}
};
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const blocks = await computeBlocks(), things = await computeThingBlocks(), src = blocksSource(blocks, things), n = Object.keys(blocks).length;
  if (process.argv.includes('--check')) {
    const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (now !== src) { console.log('src/sim/blocks.js is not what the art says: run node tools/make-blocks.mjs'); process.exit(1); }
    console.log(`blocks up to date (${n} floors, ${Object.keys(things).length} places of trace things)`);
  } else {
    fs.writeFileSync(OUT, src);
    console.log(`wrote src/sim/blocks.js (${n} floors, ${Object.keys(things).length} places of trace things)`);
  }
}
