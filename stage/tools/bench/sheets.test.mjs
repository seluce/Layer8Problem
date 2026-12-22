// A sheet of a figure (a head, its hair, a torso) is painted once and put
// down whole from then on (src/art/sprites.js SHEETS). What it must never do
// is look different: every figure in every pose is painted both ways here and
// compared pixel by pixel, on a canvas that really holds pixels.
// node tools/bench/sheets.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

const noop = () => {};
let made = 0, crooked = 0;
// a colour covers what was there, a see-through one is written down on top of it
function canvas() {
  made++;
  const px = new Map(), c = { width: 0, height: 0, px, style: {}, addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop, getBoundingClientRect: () => ({ width: 640, height: 360 }) };
  const lay = (x, y, col) => { const k = `${x},${y}`; px.set(k, /^#[0-9a-f]{6}$/i.test(col) ? col.toLowerCase() : `${px.get(k) ?? ''}|${col}`); };
  const ctx = fakeContext({
    fillRect(x, y, w, h) { if (![x, y, w, h].every(Number.isInteger)) crooked++; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) lay(x + i, y + j, String(ctx.fillStyle)); },
    drawImage(o, x, y) { if (!o.px) return; if (![x, y].every(Number.isInteger)) crooked++; for (const [k, col] of o.px) { const [i, j] = k.split(',').map(Number); lay(x + i, y + j, col); } },
  });
  ctx.canvas = c; c.getContext = () => ctx;
  return c;
}
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: canvas, getElementById: canvas };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { LOWS, drawChar } = await import('../../src/art/figures.js');
const { DONE, resetMoves } = await import('../../src/art/moods.js');
const { PAL, SHEETS, drawInto, mix } = await import('../../src/art/sprites.js');
const { CH } = await import('../../src/sim/state.js');
const { mountStage } = await import('../../src/embed.js');
const read = f => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
const FIG = read('art/figures.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const POSES = ['idle', ...new Set([...FIG.slice(FIG.indexOf('export function armsFor'), FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1])), 'ground', ...LOWS];
const PEOPLE = Object.keys(PAL).filter(id => id !== 'dog');
const somebody = (id, set = {}) => ({ ...CH[id] ?? CH.kevin, id, x: 100.4, y: 150, floor: 'og2', dir: 1, pose: 'idle', path: [], walkT: 0, bob: 0, lift: 0, sit: false, talk: 0, blink: 0, red: 0, emote: null, emoteAge: 0, gest: null, gestT: 0, prop: null, shows: null, visible: true, wc: false, ...set });
function painted(kept, set, id, t) {
  SHEETS.kept = kept;
  // their first move both times (art/moods.js), or the two show different ones
  resetMoves(); DONE.clear();
  const c = canvas(); drawInto(c.getContext('2d')); drawChar(somebody(id, set), t); drawInto(null);
  return c.px;
}
const differ = (a, b) => { const out = []; for (const k of new Set([...a.keys(), ...b.keys()])) if (a.get(k) !== b.get(k)) out.push(k); return out; };

check('the recorded pages paint pixel by pixel, as they always did', () => {
  assert.equal(SHEETS.kept, false);
  assert.doesNotMatch(read('main.js'), /SHEETS/);
});
mountStage(canvas());
check('the game keeps its sheets', () => assert.equal(SHEETS.kept, true));

check('every figure in every pose is the same picture, whichever way it is painted', () => {
  const bad = []; let n = 0;
  PEOPLE.forEach((id, i) => POSES.forEach((pose, j) => {
    const dir = (i + j) % 2 ? 1 : -1, sit = (i + j) % 3 === 0, set = { pose, dir, sit, x: 100 + (i * 7 + j * 3) % 10 / 10, prop: j % 4 ? null : 'mug', shows: j % 4 ? null : 'mug', red: j % 7 === 3 ? 0.6 : 0 };
    const a = painted(false, set, id, 3.1 + j), b = painted(true, set, id, 3.1 + j); n++;
    assert.ok(a.size > 200, `${id} ${pose}: hardly anything painted`);
    const d = differ(a, b); if (d.length) bad.push(`${id} ${pose} ${dir} ${sit}: ${d.length}`);
  }));
  assert.ok(PEOPLE.length > 30 && POSES.length > 40 && n > 1500, `${PEOPLE.length} people, ${POSES.length} poses`);
  assert.deepEqual(bad.slice(0, 10), []);
});
check('walking too, in every frame of the step and both ways', () => {
  const bad = [];
  for (const id of PEOPLE) for (const dir of [1, -1]) for (let f = 0; f < 16; f++) {
    const set = { dir, path: [[100 + 60 * dir, 150]], walkT: f / 16 * 1.4 };
    if (differ(painted(false, set, id, f / 11), painted(true, set, id, f / 11)).length) bad.push(`${id} ${dir} ${f}`);
  }
  assert.deepEqual(bad.slice(0, 10), []);
});
check('everything stands on whole pixels: a sheet between two would come out blurred', () => assert.equal(crooked, 0));
check('a mixed colour is remembered with how much of each went into it', () => {
  const [a, b] = ['#000000', '#c86432'];
  assert.deepEqual([mix(a, b, 0.5), mix(a, b, 1), mix(a, b, 0), mix(b, a, 0.5), mix(a, b, 0.5)], ['#643219', b, a, '#643219', '#643219']);
  assert.notEqual(mix(a, b, 0.2), mix(b, a, 0.2));
});
check('and a sheet is painted once, not in every picture', () => {
  const once = () => { for (const id of PEOPLE) for (const dir of [1, -1]) painted(true, { dir }, id, 1); };
  once(); const before = made; once();
  assert.equal(made - before, PEOPLE.length * 2, 'more than the pictures themselves');
});
console.log(failures ? `\n${failures} FAILED` : '\nall sheets hold'); process.exit(failures ? 1 : 0);
