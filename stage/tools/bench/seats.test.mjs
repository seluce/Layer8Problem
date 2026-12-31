// Whoever sits has something under them: a chair, a bench, a beanbag, or a
// thing of the scene that carries a person (the
// operator, 18.12.2026: Müller sat in the air at the canteen's right table,
// which had one chair). Every staged event is opened and answered, three game
// days are run through, and every figure seen sitting is held against what
// stands under it. Whoever sits down on the floor (`ground` and the five other
// ways, art/figures.js LOWS) needs nothing, and is not looked at.
// node tools/bench/seats.test.mjs ['lunch_|cof_']   (beginnings of ids; --survey
// prints every finding with what stands near it)
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { fakeContext } from './canvas.mjs';
import { excuseEvents } from './excuses.mjs';
import { favourEvents } from './favours.mjs';

const SHARE = process.argv.find(x => x.startsWith('--share='))?.slice(8).split('/').map(Number);
const SURVEY = process.argv.includes('--survey');
if (SHARE) console.log = () => {};

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, DESKS, KBENCH, env } = await import('../../src/sim/state.js');
const { HOUSE, AWAY } = await import('../../src/sim/offstage.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { WALKERS } = await import('../../src/sim/walkons.js');
const { GALA } = await import('../../src/sim/gala.js');
const { PLACES, BENCH, cabinX } = await import('../../src/sim/places.js');
const { ACT, actThings, thingX } = await import('../../src/sim/acts.js');
const { STAGING } = await import('../../src/staging/index.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { galaItems } = await import('../../src/art/gala.js');
const { PICS, picSize } = await import('../../src/art/pics.js');
const { lowOf } = await import('../../src/art/figures.js');
const { G } = await import('../../src/art/rooms.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 40).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(i); } };

const GAME = new URL('../../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const events = new Map();
for (const pool of POOL_NAMES) for (const e of [(await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]].flat()) if (e?.id) events.set(e.id, { pool, e });
// the development talk, in no pool either (src/engine/engine_talk.js)
for (const e of (await import(new URL('data/de/data_talk.js', GAME))).talk.evening) events.set(e.id, { pool: 'talk', e: { char: 'Dr. Wichtig', ...e } });
for (const [id, row] of [...await favourEvents('de'), ...await excuseEvents('de')]) events.set(id, row);

// ---------- what carries a person ----------
// A chair is drawn at its x with the seat from 7 before it to 4 after (mirrored
// when it faces left, art/figures.js chair); whoever sits in it stands within
// a few pixels of that x, on its line.
const SEAT_X = 6, SEAT_Y = 3;
/** The furniture of floor `f` that carries somebody: [x0, x1, y, dy, what]. */
export function seatsOn(f) {
  const out = [], items = f === 'eg' && GALA.on ? galaItems() : STOREYS[f]?.items ?? [];
  for (const it of items) {
    if (it.k === 'chair' || it.k === 'wingchair') out.push([it.x - SEAT_X, it.x + SEAT_X, it.y, SEAT_Y, it.k]);
    if (it.k === 'beanbag') out.push([it.x - 2, it.x + 22, it.y, 4, 'beanbag']);
  }
  if (f === 'og2') {
    for (const d of DESKS) out.push([d.x - SEAT_X, d.x + SEAT_X, d.y, SEAT_Y, 'desk chair']);
    out.push([KBENCH[0].x - 2, KBENCH[1].x + 8, KBENCH[0].y + 4, 6, 'corner bench']);
    // up on Müller's desk beside the monitor, and on the kitchen's worktop
    // (art/rooms.js): the thighs on the top
    out.push([722, 732, 117 + THIGHS, 2, 'desk top']);
    out.push([36, 212, G.top + THIGHS, 2, 'worktop']);
  }
  // the benches the floors paint (art/floors.js, furniture.js bench: x and width)
  for (const [g, x, w] of [['roof', 394, 30], ['og5', 40, 44], ['og4', 404, 26], ...(GALA.on ? [] : [['eg', 486, 22]])]) if (g === f) out.push([x - 1, x + w + 1, BENCH.sit, 1, 'bench']);
  if (f === 'washroom') for (let i = 0; i < 3; i++) out.push([cabinX(i) - 10, cabinX(i) + 10, 106, 8, 'cabin']);
  return out;
}
// what a scene brings that a person may sit on, by its picture or effect
export const SIT_ON = new Set(['box', 'boxes', 'carton', 'cartons', 'couch', 'stool', 'seat', 'crate', 'risingdesk', 'bucketup', 'serverpile', 'pallet', 'sofa', 'massage', 'woodchair', 'leatherchair', 'foldchair', 'beachchair']);
// a sitting figure's thighs begin this far above its feet (sim/places.js BENCH)
const THIGHS = 11;
/** Where a pile of `boxes` (art/effects.js) has its top: 17 a box, `high` at most. */
const boxTop = th => th.y - 17 * Math.min(th.n ?? 9, th.high ?? 3);
/** What carries somebody sitting at (x, y) on floor `f`, or null. */
export function under(f, x, y) {
  const s = seatsOn(f).find(([x0, x1, sy, dy]) => x >= x0 && x <= x1 && Math.abs(y - sy) <= dy);
  if (s) return s[4];
  for (const th of actThings(f)) {
    const name = th.k === 'pic' ? th.p : th.k;
    if (!SIT_ON.has(name)) continue;
    const tx = thingX(th), w = th.k === 'pic' ? picSize(th.p)[0] * (th.big ? 2 : 1) : th.k === 'boxes' ? 22 * Math.ceil((th.n ?? 9) / (th.high ?? 3)) : th.w ?? 20;
    // on a pile of boxes the thighs are on its top; before it, the floor is under the feet
    const on = th.k === 'risingdesk' ? y < th.y : th.k === 'boxes' ? Math.abs(y - THIGHS - boxTop(th)) <= 4 : Math.abs(y - (th.y ?? 0)) <= 6;
    if (x >= tx - 2 && x <= tx + w + 2 && on) return name;
  }
  return null;
}
/** Everybody to be seen, with their floor. */
const everybody = () => {
  const out = [], seen = new Set();
  const add = (p, f) => { if (!p || seen.has(p)) return; seen.add(p); out.push([p, f]); };
  for (const p of Object.values(CH)) add(p, 'og2');
  for (const p of Object.values(HOUSE)) add(p, p.floor);
  for (const p of Object.values(WALKERS)) add(p, p.floor);
  for (const q of ACT.players) add(q.p, q.floor);
  return out.filter(([p]) => p.visible && !p.off && !p.inCab && !p.inElev);
};
/** Who sits in the air, and who is carried along sitting. */
function look(what, into) {
  for (const [p, f] of everybody()) {
    if (!p.sit || lowOf(p)) continue;
    if (p.path?.length) { into.push(`${what}\t${p.id}\t${f}\t${Math.round(p.x)}\t${Math.round(p.y)}\tglides`); continue; }
    if (!under(f, p.x, p.y)) into.push(`${what}\t${p.id}\t${f}\t${Math.round(p.x)}\t${Math.round(p.y)}\t${p.pose}${SURVEY ? '\t' + actThings(f).map(th => `${th.k === 'pic' ? th.p : th.k}@${Math.round(thingX(th))},${th.y}`).join(' ') : ''}`);
  }
}

// ---------- the scenes ----------
const ids = [...events.keys()].filter(id => Object.values(STAGING).some(t => t[id]) || STAGE_ACTS[id]);
const only = process.argv[2]?.startsWith('--') ? '' : process.argv[2] ?? '';
function playShare([nr, of]) {
  const found = [];
  mountStage(el()); playStage(true);
  const mine = ids.filter(n => new RegExp(`^(${only})`).test(n)).filter((x, i) => i % of === nr);
  for (const [i, id] of mine.entries()) {
    const { pool, e } = events.get(id), row = STAGE_ACTS[id];
    // a gala's evening stays on until the next morning: a scene of the day
    // after it would be held against the hall's furniture
    if (i % 12 === 0 || AWAY.size || (GALA.on && !e.loc)) { gameStage.startDay({ dayIndex: 3 }); jumpStage(150); }
    const keys = row && Object.keys(row.after || {}).length ? Object.keys(row.after) : [null];
    for (const k of keys) {
      try {
        gameStage.event('open', id, { pool, char: e.char, loc: e.loc }); run(4.4, n => n % 10 === 9 && look(id, found));
        if (k !== null) { gameStage.event(k === 'fail' ? 'fail' : 'answer', id, Number.isNaN(+k) ? { result: k } : { index: +k }); run(9, n => n % 10 === 9 && look(`${id}/${k}`, found)); }
        leapStage(5, id); run(1.7);
      } catch (err) { found.push(`${id}/${k}\terror\t${err.message}`); }
    }
  }
  return found;
}
/** Three game days, the clock moved on two minutes at a time: lunch, and going home. */
function playDays() {
  const found = [];
  mountStage(el()); playStage(true);
  for (const day of [1, 2, 3]) {
    gameStage.startDay({ dayIndex: day }); jumpStage(30);
    while (env.time < 1062) { jumpStage(2); run(2, n => n % 20 === 19 && look(`day ${day} ${Math.floor(env.time / 60)}:${String(Math.floor(env.time % 60)).padStart(2, '0')}`, found)); }
  }
  return found;
}
if (SHARE) {
  const out = SHARE[0] === SHARE[1] ? playDays() : playShare(SHARE);
  process.stdout.write(JSON.stringify(out), () => process.exit(0));
  await new Promise(() => {});
}
const PARTS = +(process.env.PARTS ?? 8);
const shares = await Promise.all(Array.from({ length: PARTS + 1 }, (_, nr) => new Promise(done => execFile(process.execPath, [fileURLToPath(import.meta.url), only || '--all', `--share=${nr}/${PARTS}`, ...(SURVEY ? ['--survey'] : [])], { maxBuffer: 1 << 28 }, (err, out) => {
  try { done(JSON.parse(out)); } catch { done([`share ${nr}\terror\t${err?.message ?? 'says nothing'}`]); }
}))));
const scenes = shares.slice(0, PARTS).flat(), days = shares[PARTS];
const sum = list => [...list.reduce((m, l) => { const [what, ...rest] = l.split('\t'), k = rest.slice(0, 2).join(' ') + ' ' + rest.slice(2, 4).map(v => Math.round(+v / 4) * 4).join(','); const b = m.get(k) ?? new Set(); b.add(what); return m.set(k, b); }, new Map())].map(([k, w]) => `${k} (${[...w].slice(0, 3).join(' ')}${w.size > 3 ? ` +${w.size - 3}` : ''})`);
if (SURVEY) { for (const l of [...scenes, ...days]) console.log(l); process.exit(0); }

console.log('\nIn the scenes');
check(`every staged event runs (${ids.length})`, () => assert.deepEqual(scenes.filter(l => l.includes('\terror\t')).slice(0, 6), []));
check('whoever sits in a scene sits on something', () => assert.deepEqual(sum(scenes.filter(l => !l.includes('\terror\t') && !l.endsWith('\tglides'))).slice(0, 30), []));
check('and nobody is carried along sitting', () => assert.deepEqual(sum(scenes.filter(l => l.endsWith('\tglides'))).slice(0, 20), []));
console.log('\nOn three days of the house');
check('whoever sits down in the house sits on something: at lunch, at home, at the desk', () => assert.deepEqual(sum(days.filter(l => !l.endsWith('\tglides'))).slice(0, 30), []));
check('and nobody is carried along sitting', () => assert.deepEqual(sum(days.filter(l => l.endsWith('\tglides'))).slice(0, 20), []));

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
