// Out past the car park (src/sim/places.js OUTSIDE): whoever comes from
// outside or goes home, on foot or in the van, does it past the edge of the
// picture and behind the steel of lift B. Up to 22.12.2026 they all ended in
// the middle of that frame, where the operator saw them vanish.
// node tools/bench/gate.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 23 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const cols = [];
const ctx = fakeContext({ fillRect: () => { cols.push(ctx.fillStyle); } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { WW } = await import('../../src/sim/world.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { OUTSIDE, X_RIGHT, worldY } = await import('../../src/sim/places.js');
const G = await import('../../src/sim/goings.js');
const GU = await import('../../src/sim/guests.js');
const { HOIST } = await import('../../src/art/building.js');
const { PAL } = await import('../../src/art/sprites.js');
const { drawWorld } = await import('../../src/render/house.js');
const { update } = await import('../../src/sim/loop.js');
const { gameStage, mountStage, jumpStage } = await import('../../src/embed.js');
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };

check('the recorded days keep the old end of the way', () => assert.deepEqual(OUTSIDE, { home: WW + 20, from: WW + 16, to: WW + 24, van: WW + 40 }));
mountStage(el());
check('only the game goes on to the edge, and nobody has a way out of their own', () => {
  assert.ok(OUTSIDE.to >= X_RIGHT + 9 && OUTSIDE.from >= X_RIGHT + 9 && OUTSIDE.home >= X_RIGHT + 9, JSON.stringify(OUTSIDE));
  for (const f of ['main.js', 'stage.js']) assert.doesNotMatch(src(f), /throughTheGate/, f);
  for (const f of ['sim/goings.js', 'sim/scene.js', 'sim/offstage.js', 'sim/guests.js']) assert.doesNotMatch(src(f), /WW \+ \d/, f);
});

/** A morning and an evening of one day, who came and went, and where. */
const inSight = [], through = { in: new Set(), out: new Set() };
for (const day of [1, 3, 5]) {
  gameStage.startDay({ dayIndex: day });
  let last = new Map();
  const watch = till => {
    last = new Map(); env.target = till;
    for (let n = 0; env.time < till && n < 9000; n++) {
      update(0.05);
      for (const p of [...Object.values(HOUSE), ...GU.allGuests(), G.POSTMAN, G.VISITOR]) {
        const now = p.visible && p.floor === 'eg' ? p.x : null, was = last.get(p), name = p.walkOn ?? p.id, at = now ?? was;
        if (last.has(p) && (now === null) !== (was === null) && at > 880) { through[now === null ? 'out' : 'in'].add(name); if (at < X_RIGHT + 9) inSight.push(`day ${day} ${Math.round(env.time)} ${name} ${now === null ? 'goes' : 'comes'} at ${Math.round(at)}`); }
        last.set(p, now);
      }
    }
  };
  watch(660); jumpStage(Math.max(0, 900 - env.time)); watch(1150);
  gameStage.endDay();
}
check('nobody comes or goes in the picture', () => {
  assert.deepEqual(inSight.slice(0, 10), []);
  assert.ok(through.in.size >= 8 && through.out.size >= 12, `in ${[...through.in]}, out ${[...through.out]}`);
});
check('nor does the van', () => assert.ok(G.VAN.from >= X_RIGHT, `it stands in the picture at ${G.VAN.from}`));
check('they go by behind the steel, not in front of it', () => {
  gameStage.startDay({ dayIndex: 3 }); jumpStage(120);
  const p = G.POSTMAN, was = { ...p };
  Object.assign(p, { floor: 'eg', x: (HOIST.x0 + HOIST.x1) / 2, y: 132, visible: true, state: 'free', path: [], plan: [], pose: 'idle' });
  cols.length = 0; drawWorld(3, { x0: 700, y0: worldY('eg', 0), vw: 264, vh: 180 });
  Object.assign(p, was);
  const shirt = PAL[p.id].H ?? PAL[p.id].T;
  assert.ok(cols.includes(shirt), 'the parcel man is not drawn');
  assert.ok(cols.lastIndexOf('#b8860b') > cols.lastIndexOf(shirt), 'the frame stands behind them');
});

console.log(failures ? `\n${failures} failed` : '\nall gate checks ok');
process.exit(failures ? 1 : 0);
