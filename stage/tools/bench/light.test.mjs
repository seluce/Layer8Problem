// The sun through the windows (src/render/sun.js), the reflection that fades
// (src/render/gloss.js) and the shadow under what stands on the floor
// (src/art/shade.js): all three the game's only.
// node tools/bench/light.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

const noop = () => {};
// every canvas writes down what is done to it, in order
let log = null;
const say = (c, ...what) => { if (log) log.push([c, ...what]); };
function canvas() {
  const c = { width: 640, height: 360, style: {}, addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop, getBoundingClientRect: () => ({ width: 640, height: 360 }) };
  const own = { globalAlpha: 1, globalCompositeOperation: 'source-over', fillStyle: '#000000', depth: 0 };
  const x = fakeContext(Object.assign(own, {
    save() { x.depth++; say(c, 'save'); }, restore() { x.depth--; x.globalCompositeOperation = 'source-over'; say(c, 'restore'); },
    scale(a, b) { say(c, 'scale', a, b); }, translate(a, b) { say(c, 'translate', a, b); }, rect(...r) { say(c, 'rect', ...r); },
    moveTo(a, b) { say(c, 'move', a, b); }, lineTo(a, b) { say(c, 'line', a, b); }, arc(a, b, r) { say(c, 'arc', a, b, r); },
    fill() { say(c, 'fill', x.fillStyle); }, fillRect(...r) { say(c, 'fillRect', ...r, x.fillStyle, x.globalCompositeOperation); },
    drawImage(o, ...r) { say(c, 'drawImage', o, ...r, x.globalAlpha); },
    createLinearGradient(...r) { const g = { r, stops: [], addColorStop(k, col) { g.stops.push([k, col]); } }; return g; },
  }));
  c.getContext = () => x; x.canvas = c;
  return c;
}
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: canvas, getElementById: canvas };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const src = f => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
const { hooks } = await import('../../src/core/hooks.js');
const { DETAIL, DETAILS } = await import('../../src/core/frame.js');
const { lx, loCtx } = await import('../../src/art/sprites.js');
const { LIVED } = await import('../../src/art/lived.js');
const { FLOORS, drawnRooms, worldY } = await import('../../src/sim/places.js');
const { CH, motes } = await import('../../src/sim/state.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { sunHours } = await import('../../src/sim/world.js');
const { GALA } = await import('../../src/sim/gala.js');
const { GLASS, drawHouse } = await import('../../src/art/building.js');
const { IT_GLASS, drawBackground } = await import('../../src/art/rooms.js');
const { ITEM_DEPTH, drawItem } = await import('../../src/art/furniture.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { FEET } = await import('../../src/art/shade.js');
const S = await import('../../src/render/sun.js');
const G = await import('../../src/render/gloss.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
const logged = f => { log = []; try { f(); return log; } finally { log = null; } };

check('the recorded pages have none of the three', () => {
  assert.equal(hooks.sunLight, undefined); assert.equal(LIVED.on, false);
  assert.doesNotMatch(src('main.js'), /render\/sun|sunLight|art\/shade/);
  const ink = logged(() => drawItem({ k: 'copier', x: 100, y: 150 })).filter(l => l[1] === 'fillRect' && /rgba/.test(l[6]));
  assert.equal(ink.length, 0);
});
const { mountStage } = await import('../../src/embed.js');
mountStage(canvas());
check('the game has them', () => { assert.equal(hooks.sunLight, S.drawSun); assert.equal(LIVED.on, true); });

// ---------- the sun ----------
// (every window is known once the house has been painted)
drawBackground(600); drawHouse(600);
const panes = [...IT_GLASS.map(q => ['og2', q]), ...Object.entries(GLASS).flatMap(([f, l]) => l.map(q => [f, q]))].filter(([, q]) => !q.open);
const noon = 720, clear = f => { const was = WEATHER.now; WEATHER.now = 'clear'; try { return f(); } finally { WEATHER.now = was; } };
const under = (sky, f) => { const was = WEATHER.now; WEATHER.now = sky; try { return f(); } finally { WEATHER.now = was; } };
check('every window of the house lets its own beam in, out of its own sill', () => clear(() => {
  const all = S.sunbeams(FLOORS, noon); assert.ok(panes.length >= 11, `${panes.length} panes`); assert.equal(all.length, panes.length);
  for (const [f, q] of panes) assert.equal(all.filter(b => b.floor === f && b.air[0][0] === q.x0 && b.air[1][0] === q.x1 && b.air[0][1] >= q.bottom && b.air[0][1] <= q.bottom + 8).length, 1, `${f} ${q.x0}`);
}));
check('where it lies is the foot of where it falls, on the floor and not on the wall', () => clear(() => {
  for (const m of [640, 720, 900, 1000]) for (const b of S.sunbeams(FLOORS, m)) {
    const [[ax, ay], [bx], [cx, cy], [dx]] = b.air, [[px, py], [qx], , [sx, sy]] = b.patch, at = (py - ay) / (cy - ay);
    assert.ok(py >= 110 && sy <= cy && sy > py, `${b.floor} ${m}`);
    assert.ok(Math.abs(px - (ax + (dx - ax) * at)) < 0.01 && Math.abs(qx - (bx + (cx - bx) * at)) < 0.01, `${b.floor} ${m} beside its beam`); assert.equal(sx, dx);
  }
}));
check('no wall lets it through: each is cut off at its own room', () => clear(() => {
  const g = canvas().getContext('2d'), v = { x0: -2000, vw: 9000, s: 2 };
  const l = logged(() => S.drawSun(g, v, (x, y) => [x, y], FLOORS, noon, 1)).filter(e => e[1] === 'rect'); assert.equal(l.length, panes.length);
  const rooms = panes.map(([f, q]) => { const r = drawnRooms(f).find(d => q.x0 >= d[1] && q.x0 < d[2]); return `${r[1]} ${worldY(f, 44)} ${r[2] - r[1]}`; }).sort();
  assert.deepEqual(l.map(e => `${e[2]} ${e[3]} ${e[4]}`).sort(), rooms); assert.equal(g.depth, 0);
}));
check('none in the rain, a third under cloud, none before it is up or after dark', () => {
  const a = m => S.sunAt(m).a; assert.equal(under('rain', () => S.sunbeams(FLOORS, noon)).length, 0);
  const full = clear(() => a(noon)), grey = under('cloudy', () => a(noon)); assert.ok(grey > 0 && grey < full / 2, `${grey} of ${full}`);
  clear(() => { assert.equal(a(540), 0); assert.ok(a(630) > 0.1); assert.equal(a(sunHours().night), 0); });
});
check('it goes over the floor through the day and never jumps', () => clear(() => {
  let was = S.sunAt(480), most = { across: 0, low: 0, a: 0 };
  for (let m = 481; m < 1260; m++) { const s = S.sunAt(m); assert.ok(s.across >= was.across && s.low >= was.low, `back at ${m}`); for (const k in most) most[k] = Math.max(most[k], Math.abs(s[k] - was[k])); was = s; }
  assert.ok(most.across < 0.5 && most.low < 0.05 && most.a < 0.02, JSON.stringify(most));
  const at = m => S.sunbeams(['og5'], m)[0].air[3][0]; assert.ok(at(1000) < at(640) - 10, 'it stands still');
}));
check('on the evening of the gala the hall is left to its own lights', () => clear(() => { const was = GALA.on; GALA.on = true; try { assert.equal(S.sunbeams(['eg'], noon).length, 0); assert.ok(S.sunbeams(['og5'], noon).length); } finally { GALA.on = was; } }));
check('the dust is left out where the picture is to cost less', () => clear(() => {
  const g = canvas().getContext('2d'), v = { x0: -2000, vw: 9000, s: 2 }, arcs = () => logged(() => S.drawSun(g, v, (x, y) => [x, y], FLOORS, noon, 1)).filter(e => e[1] === 'arc').length;
  const had = DETAIL.dust; if (!motes.length) for (let i = 0; i < 8; i++) motes.push({ win: i % 2, u: i / 8, w: 0.5, du: 0, dw: 0, ph: i });
  try { DETAIL.dust = DETAILS.full.dust; assert.ok(motes.length, 'no dust at all'); assert.ok(arcs() > 0, 'none in the beams'); DETAIL.dust = DETAILS.light.dust; assert.equal(arcs(), 0); } finally { DETAIL.dust = had; }
}));

// ---------- the reflection ----------
const [, kitchen] = drawnRooms('og2').find(r => r[0] === 'kitchen');
const man = (id, x, y = 130) => ({ ...CH[id], id, x, y, visible: true, sit: false, path: [] });
const two = [man('mueller', kitchen + 60), man('kevin', kitchen + 110, 141)];
check('the soles are given back, the hair hardly', () => {
  const left = h => { const k = h / G.CELL.h, i = G.FADES.findIndex(([q]) => q >= k); if (i < 1) return i ? 0 : 1; const [[a, A], [b, B]] = [G.FADES[i - 1], G.FADES[i]]; return A + (B - A) * (k - a) / (b - a); };
  assert.ok(left(2) > 0.85 && left(20) < 0.25 && left(28) === 0, `${left(2)} ${left(20)}`);
  for (let h = 1; h <= 28; h++) assert.ok(left(h) <= left(h - 1), `stronger at ${h}`);
});
check('everybody is turned over once, all are faded in one go, and each lies under its owner', () => {
  const l = logged(() => G.glossFloor('og2', two, 500)), strip = l.find(e => e[1] === 'scale' && e[3] === -1)[0];
  assert.notEqual(strip, loCtx.canvas); assert.equal(l.filter(e => e[1] === 'scale' && e[3] === -1).length, 2);
  const fades = l.map((e, i) => [e, i]).filter(([e]) => e[0] === strip && e[1] === 'fillRect' && e[7] === 'destination-out'); assert.equal(fades.length, 1);
  const [[fade, when]] = fades; assert.deepEqual(fade.slice(2, 6), [0, 0, G.CELL.w * 2, G.CELL.h]); assert.ok(fade[6].stops.length === G.FADES.length);
  assert.ok(l.findLastIndex(e => e[1] === 'scale' && e[3] === -1) < when);
  const laid = l.map((e, i) => [e, i]).filter(([e]) => e[1] === 'drawImage' && e[2] === strip); assert.equal(laid.length, 2);
  for (const [k, [e, i]] of laid.entries()) { assert.ok(i > when); assert.equal(e[3], k * G.CELL.w); assert.equal(e[7], Math.round(two[k].x) - G.CELL.w / 2); assert.equal(e[8], two[k].y + 1); assert.ok(e[11] > 0 && e[11] < 0.5); }
});
check('a figure that cannot be drawn leaves the picture where it was', () => {
  const bad = { ...two[0], get pose() { throw new Error('no such pose'); } }; try { G.glossFloor('og2', [bad], 600); } catch { /* as the house itself would */ }
  assert.equal(lx, loCtx);
});

// ---------- the shadows ----------
const placed = [...Object.values(STOREYS).flatMap(f => f.items ?? []), { k: 'kitchentable', x: 139, y: 138 }, { k: 'cornerbench', x: 225, y: 121 }, { k: 'cornerbencharm', x: 249, y: 128 }];
check('whatever stands on a floor has one, as wide as its feet', () => {
  assert.ok(placed.length > 30); const bad = [];
  for (const it of placed) {
    if (!ITEM_DEPTH[it.k]) continue;
    if (!FEET[it.k]) { bad.push(`${it.k}: none`); continue; }
    const l = logged(() => drawItem(it, [])).filter(e => e[0] === loCtx.canvas && e[1] === 'fillRect'), shade = l.filter(e => /rgba\(16,20,36/.test(e[6])), own = l.filter(e => !shade.includes(e));
    const low = Math.max(...own.map(e => e[3] + e[5])), feet = own.filter(e => e[3] + e[5] === low), a = Math.min(...feet.map(e => e[2])), b = Math.max(...feet.map(e => e[2] + e[4]));
    const dark = shade.find(e => /0\.25/.test(e[6])); assert.equal(shade.length, 3, it.k); assert.ok(l.indexOf(dark) < l.indexOf(own[0]), `${it.k} over its own feet`);
    // no narrower than the feet, and no more than four beside them (a chair's star is narrower than the chair, a car's wheels than the car)
    const [l0, r0] = [a - dark[2], dark[2] + dark[4] - b];
    if (Math.abs(dark[3] - low) >= 1 || l0 < 0 || r0 < 0 || Math.max(l0, r0) > (it.k === 'car' ? 9 : 4)) bad.push(`${it.k} feet ${a}..${b} at ${low}, shade ${dark[2]}..${dark[2] + dark[4]} at ${dark[3]}`);
  }
  assert.deepEqual([...new Set(bad)], []);
});
check('the IT floor\'s two desks and their chairs have theirs, painted where they are', () => { const s = src('render/live.js'); assert.equal((s.match(/if \(LIVED\.on\) itemShade\(/g) ?? []).length, 2); });

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
