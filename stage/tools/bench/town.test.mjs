// The town behind the windows (src/art/town.js): one town, and every window
// its own stretch of it, seen from its own height.
// node tools/bench/town.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';
const el = () => { const e = { width: 1920, height: 1080, style: {}, addEventListener() {} }; const ctx = fakeContext({}); ctx.canvas = e; e.getContext = () => ctx; return e; };
globalThis.window = { addEventListener() {}, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };

const { town, UP } = await import('../../src/art/town.js');
const { CITY, SKY } = await import('../../src/art/rooms.js');
const { PATIO, patioView } = await import('../../src/art/furniture.js');
const { readFileSync } = await import('node:fs');
let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 3).join(' ')); } };

const PANE = { x: 0, y: 0, w: 40, h: 22 };
/** A pane as pixels: null where the town leaves the sky. */
function seen(floor, x, ph = 'day', pane = PANE) {
  const px = Array.from({ length: pane.h }, () => Array(pane.w).fill(null));
  town((a, b, w, h, col) => {
    assert.ok(w > 0 && h > 0 && a >= pane.x && b >= pane.y && a + w <= pane.x + pane.w && b + h <= pane.y + pane.h, `${floor} x ${x}: paints outside the pane at ${a},${b} ${w}x${h}`);
    assert.ok([a, b, w, h].every(Number.isInteger), `${floor} x ${x}: half a pixel at ${a},${b} ${w}x${h}`);
    assert.match(col, /^#[0-9a-f]{6}$/);
    for (let yy = b; yy < b + h; yy++) for (let xx = a; xx < a + w; xx++) px[yy - pane.y][xx - pane.x] = col;
  }, pane, { floor, x }, { ph, city: CITY[ph], sky: SKY[ph] });
  return px;
}
const sky = px => px.flat().filter(c => !c).length;
// the windows as the floors lay them out: the IT floor's two in rooms.js, the
// others where floors.js calls windowAt
const src = readFileSync(new URL('../../src/art/floors.js', import.meta.url), 'utf8');
const WINDOWS = [...src.matchAll(/windowAt\((\d+), ph, '(\w+)'\)/g)].map(m => [m[2], +m[1] + 26]).concat([['og2', 239], ['og2', 783]]);

console.log('\nThe town behind the windows');
check('every window names its floor, and the floor is one the town knows', () => {
  assert.equal([...src.matchAll(/windowAt\(/g)].length, WINDOWS.length - 2, 'a window without a floor');
  assert.ok(WINDOWS.length >= 11, `${WINDOWS.length} windows`);
  for (const [f] of WINDOWS) assert.ok(f in UP, f);
});
check('no two windows show the same houses, at any hour', () => {
  for (const ph of ['day', 'evening', 'night']) {
    const all = WINDOWS.map(([f, x]) => JSON.stringify(seen(f, x, ph)));
    assert.equal(new Set(all).size, all.length, ph);
  }
});
check('the higher the floor, the more sky over the same houses', () => {
  const order = ['og1', 'og2', 'og3', 'og4', 'og5'];
  for (const x of [239, 638, 826]) { const got = order.map(f => sky(seen(f, x))); for (let i = 1; i < got.length; i++) assert.ok(got[i] >= got[i - 1], `x ${x}: ${got}`); assert.ok(got.at(-1) > got[0] + 40, `x ${x}: ${got}`); }
});
check('a window looks the same way every time it is painted', () => {
  for (const [f, x] of WINDOWS) assert.deepEqual(seen(f, x), seen(f, x));
});
check('the houses turn their other side at the other end of the house', () => {
  // one sees the side that is turned to the middle: the shaded strip follows
  // its house's front, as high as it, at the right edge or at the left one
  const sides = x => { const got = { left: 0, right: 0 }; let last = null; town((a, b, w, h) => { if (last && b === last.b && h === last.h && w <= 2 && w < last.w) { if (a === last.a) got.left++; else if (a + w === last.a + last.w) got.right++; } last = { a, b, w, h }; }, PANE, { floor: 'og3', x }, { ph: 'day', city: CITY.day, sky: SKY.day }); return got; };
  const west = sides(86), east = sides(826), middle = sides(450);
  assert.ok(west.right >= 2 && west.right > west.left, `west: ${JSON.stringify(west)}`); assert.ok(east.left >= 2 && east.left > east.right, `east: ${JSON.stringify(east)}`);
  assert.ok(middle.left + middle.right < 2, `middle: ${JSON.stringify(middle)}`);
});
check('the courtyard door shows the houses down to the wall, whole or in part', () => {
  const paint = (a, b) => { const px = {}; patioView((x, y, w, h, c) => { for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) px[`${xx},${yy}`] = c; }, 'day', a, b); return px; };
  const whole = paint(PATIO.x, PATIO.x + PATIO.w), part = paint(PATIO.x, PATIO.x + 15);
  for (const [k, c] of Object.entries(part)) assert.equal(c, whole[k], k);
  for (let x = PATIO.x; x < PATIO.x + PATIO.w; x++) for (let y = PATIO.top; y < PATIO.bottom; y++) assert.ok(whole[`${x},${y}`], `a hole at ${x},${y}`);
  const wall = [...Array(PATIO.w).keys()].filter(i => whole[`${PATIO.x + i},${PATIO.ground - 2}`] === '#8a8478').length; assert.ok(wall > PATIO.w - 4, `the courtyard's wall: ${wall}`);
});
console.log(failures ? `\n${failures} FAILED` : '\nevery window has a view of its own'); process.exit(failures ? 1 : 0);
