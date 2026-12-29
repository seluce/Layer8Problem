// What he does through a call (src/staging/phone.js, sim/acts.js onThePhone):
// every call on the lists is one, every manner is drawn with the receiver in
// sight, moves, keeps off the desk's wood, and is over when he hangs up.
// node tools/bench/phone.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 7 >>> 0;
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

const { AT_DESK_ONLY, CALL_KIND, OFF_THE_EAR, PHONE_WAYS, waysOf } = await import('../../src/staging/phone.js');
const { DESK_EDGE, DESK_TOP, armsFor, poseOf } = await import('../../src/art/figures.js');
const { GESTURES } = await import('../../src/sim/reactions.js');
const { CH } = await import('../../src/sim/state.js');
const { PLACES } = await import('../../src/sim/places.js');
const { gameStage, mountStage, playStage, jumpStage } = await import('../../src/embed.js');
const { calls } = await import(new URL('../../../src/data/de/data_calls.js', import.meta.url));
const { calls: english } = await import(new URL('../../../src/data/en/data_calls.js', import.meta.url));
const byId = new Map(calls.map(e => [e.id, e])), WAYS = [...new Set(Object.values(PHONE_WAYS).flat())];

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 20).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(); } };
const me = CH.mueller, seat = PLACES.muellerSeat;

console.log('\nThe lists');
check('every call on them is one of the game, once, in both languages', () => {
  assert.deepEqual(Object.keys(CALL_KIND).filter(id => !byId.has(id) || !english.some(e => e.id === id)), []);
  const text = readFileSync(new URL('../../src/staging/phone.js', import.meta.url), 'utf8'), names = [...text.slice(text.indexOf('const CALLS'), text.indexOf('/** Event id')).matchAll(/[a-z]\w*(?=[ `'\n])/g)].map(m => m[0]).filter(n => byId.has(`call_${n}`));
  assert.equal(names.length, Object.keys(CALL_KIND).length, 'a call stands on two lists');
});
check('whoever shouts in the text is held away from the ear', () => {
  // a text that says so: somebody roars, or half a dozen words in capitals
  const loud = calls.filter(e => { const t = String(e.text ?? e.nodes?.root?.text ?? ''); return /(brüllt|schreit) ?(ins Telefon|, als|gegen)/.test(t) || (t.match(/(?<![A-ZÄÖÜ])[A-ZÄÖÜ]{3,}(?![A-ZÄÖÜa-zäöü])/g) ?? []).length >= 6; }).map(e => e.id);
  assert.ok(loud.length > 6, `${loud.length} found`);
  // his screen shouts, not he
  assert.deepEqual(loud.filter(id => CALL_KIND[id] !== 'shouted' && id !== 'call_any_key_1'), []);
});
check('every manner is used, a gesture a script may ask for, and has the receiver in it', () => {
  assert.deepEqual(WAYS.filter(w => !GESTURES.includes(w)), []);
  assert.deepEqual([...AT_DESK_ONLY, ...OFF_THE_EAR].filter(w => !WAYS.includes(w)), []);
  assert.deepEqual(GESTURES.filter(g => g.startsWith('call') && !WAYS.includes(g)), []);
  const at = { id: 'mueller', x: seat.x, y: seat.y, floor: 'og2', dir: 1, sit: true, pose: 'call', gestT: 1 };
  assert.deepEqual(WAYS.filter(gest => armsFor({ ...at, gest }, 3, false).prop !== 'handset'), []);
});
check('at the desk every one moves or is a hand at rest, and none goes through the wood', () => {
  const at = { id: 'mueller', x: seat.x, y: seat.y, floor: 'og2', dir: 1, sit: true, pose: 'call', gestT: 1 }, still = [], under = [];
  for (const gest of WAYS) {
    const seen = new Set();
    for (let t = 0; t < 4; t += 0.05) { const r = armsFor({ ...at, gest }, t, false); seen.add(JSON.stringify([r.front, r.back])); for (const h of [r.front, r.back]) if (h && h[0] >= DESK_EDGE + 1 && h[1] > DESK_TOP) under.push(`${gest} ${h}`); }
    if (seen.size < 2) still.push(gest);
  }
  assert.deepEqual(still, ['callchest']); assert.deepEqual([...new Set(under)], []);
});

console.log('\nIn the game');
mountStage(el()); playStage(true); gameStage.startDay({ dayIndex: 3 }); jumpStage(150);
const open = id => gameStage.event('open', id, { pool: 'calls', char: byId.get(id).char ?? null });
check('through a long read he does what the call is, one thing and then another, with pauses', () => {
  for (const id of ['call_kamera_schwarz', 'call_petzold_handbuch', 'call_lizenz_admin']) {
    open(id); const seen = new Set(); let rests = 0, twice = 0, was = null, last = null;
    run(60, () => { const g = me.gestT > 0 && me.gest?.startsWith('call') ? me.gest : null; if (g && g !== was) { if (g === last && waysOf(id).filter(w => w !== g).length) twice++; last = g; seen.add(g); } if (!g) rests++; was = g; });
    assert.ok(seen.size >= 2, `${id}: ${[...seen]}`); assert.deepEqual([...seen].filter(w => !waysOf(id).includes(w)), [], id);
    assert.ok(rests > 200, `${id} rests ${rests}`); assert.equal(twice, 0, `${id} the same twice running`);
    gameStage.event('close', id); run(1);
  }
});
check('hung up is hung up: no manner of the telephone outlives the call', () => {
  for (const [id, key] of [['call_kalt_1', 0], ['call_schmidt', 0], ['call_tonie_kid', 2], ['call_falle_umfrage', 1], ['call_domain_2a', 0]]) {
    open(id); run(4); gameStage.event('answer', id, { index: key }); let down = false; const bad = [];
    run(12, () => { if (me.pose !== 'call') down = true; if (down && me.pose !== 'call' && poseOf(me).startsWith('call')) bad.push(me.pose); });
    assert.ok(down, `${id} never hangs up`); assert.deepEqual(bad, [], id); gameStage.event('close', id); run(1);
  }
});
check('nor does any outlive its scene', () => { open('call_petzold_handbuch'); let n = 0; while (!(me.gestT > 1 && me.gest?.startsWith('call')) && n++ < 40) run(0.5); assert.ok(me.gest?.startsWith('call')); gameStage.event('close', 'call_petzold_handbuch'); run(0.1); assert.ok(!me.gest?.startsWith('call'), me.gest); run(1); });
check('he speaks with the receiver where his mouth is', () => {
  open('call_deaf'); let bad = 0; run(40, () => { if (me.talk > 0.1 && me.gestT > 0.1 && OFF_THE_EAR.includes(me.gest)) bad++; }); assert.ok(bad < 3, `${bad} pictures`); gameStage.event('close', 'call_deaf');
});
console.log(failures ? `\n${failures} failed\n` : '\nThe telephone is in order\n');
process.exit(failures ? 1 : 0);
