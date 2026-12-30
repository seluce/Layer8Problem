// Müller runs from a scene with an excuse (src/sim/acts.js fleeAct). Where
// nobody stood in front of him somebody may overhear it: they come into the
// picture while he says it, take it their way, he goes the other way and is
// then at what he said he had to do. Only the game.
// node tools/bench/flee.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

let a = 57 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, env } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { ACT } = await import('../../src/sim/acts.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const GAME = new URL('../../../src/', import.meta.url);
const { listenerOf, inEarshot, HOWS } = await import(new URL('engine/excuses.js', GAME));
const { PEOPLE } = await import(new URL('engine/favours.js', GAME));

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); if (each(i / 20) === true) return i / 20; } return null; };
mountStage(el()); playStage(true); frame(now = 50);

const TELLS = { likes: p => p.emote === 'heart' || p.pose === 'thumbs' || p.pose === 'nod', buys: p => p.pose === 'nod' || p.pose === 'shrug', doubts: p => p.pose === 'cross', again: p => p.emote === 'anger' || p.pose === 'point' };
/** He runs from `ev`, `who` overhears it and takes it `how`. */
function flee(ev, pool, who, how, ear = true) {
  gameStage.startDay({ dayIndex: 1 + PEOPLE.indexOf(who) % 5 }); jumpStage(150); run(0.5);
  gameStage.event('open', ev.id, { pool }); run(3);
  if (SCENE.id !== ev.id) return null;
  const seen = { came: null, near: Infinity, took: false, off: 0, through: 0, at: null };
  gameStage.flee('excuse_shoe', { who: ear ? who : null, how: ear ? how : null, call: pool === 'calls', ear });
  const from = ACT.players.find(a => a.id === 'mueller')?.p.x;
  seen.at = run(12, t => {
    if (SCENE.id !== ev.id) return true;
    const me = ACT.players.find(a => a.id === 'mueller')?.p, them = ACT.players.find(a => a.id === who || a.id === `${who}In`)?.p;
    if (them?.visible) { seen.came ??= t; if (me?.visible) { const d = Math.abs(them.x - me.x); seen.near = Math.min(seen.near, d); if (d < 10 && Math.abs(them.y - me.y) < 4) seen.through++; } seen.took ||= TELLS[how](them); }
    seen.off = me?.visible ? Math.max(seen.off, Math.abs(me.x - from)) : 999;
  });
  seen.then = SCENE.id;
  return seen;
}
const scenes = [];
for (const [pool, file] of [['coffee', 'coffee'], ['server', 'server'], ['sidequest', 'sidequests'], ['calls', 'calls']]) {
  const all = (await import(new URL(`data/de/data_${file}.js`, GAME)))[file].filter(e => !listenerOf(e) && STAGE_ACTS[e.id] && e.kind !== 'phone');
  for (let i = 0; i < 14; i++) { const ev = all[Math.floor(i * all.length / 14)]; const near = inEarshot(ev); scenes.push([ev, pool, PEOPLE[near[(i * 3 + scenes.length) % near.length]], HOWS[i % 4]]); }
}
const runs = scenes.map(([ev, pool, who, how]) => ({ name: `${ev.id} ${who} ${how}`, pool, r: flee(ev, pool, who, how) }));
const bad = f => runs.filter(x => !x.r || f(x.r, x)).map(x => `${x.name} ${JSON.stringify(x.r)}`);
if (process.argv.includes('--list')) for (const x of runs) console.log(x.name, JSON.stringify(x.r));
check(`whoever overhears it comes into the picture (${runs.length} scenes)`, () => assert.deepEqual(bad(r => r.came === null || r.came > 1.5), []));
check('and as near as somebody who can hear it', () => assert.deepEqual(bad(r => r.near > 110), []));
check('and takes it their way', () => assert.deepEqual(bad(r => !r.took), []));
check('he is off meanwhile, and nobody walks through anybody', () => { assert.deepEqual(bad(r => r.off < 40), []); assert.deepEqual(bad(r => r.through), []); });
check('and then he is at what he said he had to do', () => assert.deepEqual(bad(r => r.then !== 'excuse_shoe' || r.at > 8), []));
{
  const [ev, pool, who] = scenes[0], r = flee(ev, pool, who, 'buys', false);
  check('nobody comes where nobody overheard it', () => { assert.equal(r.came, null); assert.equal(r.then, 'excuse_shoe'); });
}
console.log(failures ? `\n${failures} failed` : '\nall fine');
process.exit(failures ? 1 : 0);
