// The favours and the open accounts in the house (src/staging/acts-favours.js,
// src/sim/favours.js): each of them has its scene, what comes of it is
// played, Egon hands over what a locked answer asks for before that answer
// happens, Frau Elster comes into the scene that is open, whoever takes it
// badly is seen in the corner, and what lasts longer stands in the house for
// as long as the game says: the boss out on the golf course with his car, his
// chair beside Müller's desk with him in it, Egon's stickers on Müller's
// things. The playing of every script is acts.test.mjs's. Only the game.
// node tools/bench/favours.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';
import { favourEvents } from './favours.mjs';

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
const { GIVEN } = await import('../../src/week/calendar.js');
const { ACT } = await import('../../src/sim/acts.js');
const { looksIn } = await import('../../src/sim/life.js');
const { ITEM_PROP, whereIs } = await import('../../src/sim/reactions.js');
const { LASTING, HIS_CHAIR, hisChair, stickersOn, bossOut } = await import('../../src/sim/favours.js');
const { golfCarOut } = await import('../../src/sim/golfclub.js');
const { hooks } = await import('../../src/core/hooks.js');
const { gonePieces } = await import('../../src/render/marks.js');
const { ALONG, HELPS, PEACE, STAGE_FAVOURS } = await import('../../src/staging/acts-favours.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');
const GAME = new URL('../../../src/', import.meta.url);
const { FRIENDS, NAME_OF, RIVAL } = await import(new URL('engine/favours.js', GAME));
const { POOL_NAMES } = await import(new URL('data.js', GAME));

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); if (each(i / 20) === true) return true; } return false; };
/** A day at ten in the morning, with what the game says lasts, in minutes from then. */
const at10 = (lasts = {}) => { gameStage.startDay({ dayIndex: 3 }); jumpStage(150); run(1); lasting(lasts); };
const lasting = (lasts = {}) => gameStage.values({ l: 0, a: 0, b: 90, tickets: 3, time: env.time, favours: { golf: 0, chair: 0, dots: 0, ...Object.fromEntries(Object.entries(lasts).map(([k, m]) => [k, env.time + m])) } });
const later = minutes => { leapStage(minutes); run(2.2); };
const events = new Map(await favourEvents('de'));
const c = CH.wichtig;
// a new day makes the house's people anew, so he is asked for each time
const boss = () => HOUSE.wichtig;

mountStage(el()); playStage(true); frame(now = 50);

console.log('The scenes');
check('every favour and every account of the prose has its place and its script, and none is left over', () => {
  assert.deepEqual(Object.keys(STAGE_FAVOURS).sort(), [...events.keys()].sort());
  assert.deepEqual([...events.keys()].filter(id => !STAGE_ACTS[id]), []);
});
check('an account can be paid, and settled by everybody else', () => {
  const bad = [...events].filter(([id]) => id.startsWith('bill_')).flatMap(([id, { e }]) => Object.keys(e.results).filter(k => !STAGE_ACTS[id].after?.[k]).map(k => `${id}/${k}`));
  assert.deepEqual(bad, []);
  assert.deepEqual(Object.keys(PEACE).sort(), Object.keys(NAME_OF).flatMap(id => [id, `${id}_2`]).sort());
});
check('Egon and Frau Elster come into a scene, and each has the friend along the rules name', () => {
  assert.deepEqual(Object.keys(HELPS).sort(), ['egon', 'elster']);
  assert.deepEqual(Object.keys(ALONG).sort(), [...new Set(Object.keys(HELPS).flatMap(id => [FRIENDS[id]].flat()))].sort());
});
const wanted = new Set();
for (const pool of POOL_NAMES.filter(p => p !== 'party')) for (const e of [(await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]].flat()) for (const o of [...(e?.opts ?? []), ...Object.values(e?.nodes ?? {}).flatMap(n => n.opts ?? [])]) for (const k of ['req', 'rem']) if (o?.[k]) wanted.add(o[k]);
check(`whatever a locked answer asks for can be held in a hand (${wanted.size} items)`, () => assert.deepEqual([...wanted].filter(id => !ITEM_PROP[id]), []));

console.log('\nInto an open scene');
const EV = 'boss_ups_battery';
at10();
gameStage.event('open', EV, { pool: 'bossfights' }); run(2);
check('Egon comes, and the answer waits until Müller has it', () => {
  assert.ok(gameStage.help('egon', { item: 'tape' }));
  gameStage.event('answer', EV, { index: 1 });
  assert.equal(GIVEN.get(EV), undefined, 'the answer happened before he was there');
  let had = null, held = false;
  run(6, () => { const me = ACT.players.find(p => p.id === 'mueller'); had = GIVEN.get(EV) ?? null; held ||= !had && me?.p.prop === ITEM_PROP.tape; return !!had; });
  assert.ok(held, 'he never held it'); assert.equal(had?.k, 1);
});
leapStage(5, EV); run(2.5);
gameStage.event('open', 'boss_heat', { pool: 'bossfights' }); run(2);
gameStage.help('egon', { item: 'hammer', pal: 'elster' }); gameStage.event('answer', 'boss_heat', { index: 0 });
const both = ACT.players.map(p => p.id);
leapStage(5, 'boss_heat'); run(2.5);
check('whoever goes on before that has given the answer all the same', () => { assert.ok(both.includes('egon') && both.includes('elster')); assert.equal(GIVEN.get('boss_heat')?.k, 0); assert.equal(ACT.waits, null); });
gameStage.event('open', 'boss_vga_fail', { pool: 'bossfights' }); run(2); gameStage.event('answer', 'boss_vga_fail', { index: 0 }); run(2);
check('Frau Elster comes to a result and stamps it', () => {
  gameStage.help('elster', { hook: true });
  const seen = new Set(); run(9, () => { const e = ACT.players.find(p => p.id === 'elster'); if (e) seen.add(e.p.prop); });
  assert.ok(seen.has('paper') && seen.has('stamp') && seen.has('redpen'), [...seen].join());
});
leapStage(5, 'boss_vga_fail'); run(2.5);
// each of them is told two ways, and the second is played another way
gameStage.event('open', EV, { pool: 'bossfights' }); run(2);
check('the second way Egon turns his pockets out first, and the answer waits for that as well', () => {
  const props = []; let before = null, held = false, early = false;
  gameStage.help('egon', { item: 'tape', tell: 1 }); GIVEN.delete(EV); gameStage.event('answer', EV, { index: 1 });
  run(8, () => { const e = ACT.players.find(p => p.id === 'egon'), me = ACT.players.find(p => p.id === 'mueller'); if (e && props.at(-1) !== e.p.prop) props.push(e.p.prop); if (me?.p.prop === ITEM_PROP.tape) { held = true; early ||= !props.includes(ITEM_PROP.tape); } if (GIVEN.get(EV)) before ??= [...props]; return !!before; });
  assert.deepEqual(before?.filter(Boolean), ['ruler', 'bread1', ITEM_PROP.tape]); assert.ok(held, 'he never held it'); assert.ok(!early, 'he had it before Egon found it');
});
leapStage(5, EV); run(2.5);
gameStage.event('open', 'boss_vga_fail', { pool: 'bossfights' }); run(2); gameStage.event('answer', 'boss_vga_fail', { index: 0 }); run(2);
check('and Frau Elster takes off her glasses beside a shredder, while Egon chews the original', () => {
  gameStage.help('elster', { pal: 'egon', tell: 1 });
  const seen = new Set(); run(9, () => { for (const id of ['elster', 'egon']) { const p = ACT.players.find(q => q.id === id)?.p; if (p) seen.add(`${id} ${p.pose} ${p.prop}`); } });
  const at = ACT.things.find(q => q.p === 'shredder'), her = ACT.players.find(p => p.id === 'elster').p;
  assert.ok(seen.has('elster show spectacles') && seen.has('elster push paper') && seen.has('egon bite paper'), [...seen].join());
  assert.ok(at && Math.abs(at.x - her.x) < 30, `${at?.x} beside ${her.x}`);
});
leapStage(5, 'boss_vga_fail'); run(2.5);
check('nobody comes where no scene is open', () => assert.equal(gameStage.help('egon', { item: 'tape' }), false));

console.log('\nWhoever takes it badly');
{
  at10();
  const seen = new Set(); let from = null, to = null;
  gameStage.event('open', 'favour_kevin', { pool: 'favour' }); gameStage.cross(RIVAL.kevin);
  run(12, t => { const l = SCENE.line; if (l && from === null) from = t; if (!l && from !== null && to === null) to = t; if (l && whereIs(RIVAL.kevin)?.emote === 'anger') seen.add(l.floor); });
  check('the corner shows them, angry, for a moment', () => { assert.ok(from > 1 && from < 6, `from ${from}`); assert.ok(to - from > 3 && to - from < 7, `for ${to - from}`); assert.ok(seen.size); });
  leapStage(0, 'favour_kevin'); run(2.5);
}

console.log('\nWhat stays');
at10();
gameStage.event('open', 'favour_wichtig', { pool: 'favour' }); run(1); lasting({ golf: 60 }); run(8);
const during = { state: boss().state, x: SCENE.id };
leapStage(0, 'favour_wichtig'); run(3);
check('the boss is on the golf course: he is gone, and so is his car', () => { assert.equal(during.x, 'favour_wichtig'); assert.equal(boss().state, 'gone'); assert.ok(!c.visible || c.off); assert.ok(golfCarOut() && gonePieces().has('bossCar')); });
check('and he looks in nowhere, whatever the radar says', () => { assert.ok(bossOut()); assert.ok(!looksIn(760) && !looksIn(925)); });
later(30); run(20);
check('half an hour later he is still away', () => assert.equal(boss().state, 'gone'));
later(35);
check('an hour later he comes in at the door again, and the car is back', () => { assert.ok(!bossOut()); assert.notEqual(boss().state, 'gone'); assert.ok(!golfCarOut() && !gonePieces().has('bossCar')); assert.ok(looksIn(760)); });

at10();
gameStage.event('open', 'bill_wichtig', { pool: 'bill' }); run(1); lasting({ chair: 120 }); gameStage.event('answer', 'bill_wichtig', { result: 'r' }); run(3);
check('while the scene is open the chair is the scene\'s', () => assert.equal(hisChair(), null));
leapStage(0, 'bill_wichtig'); run(3);
const sits = () => c.visible && !c.off && c.sit && Math.abs(c.x - HIS_CHAIR.x) < 2;
check('then it stands beside Müller\'s desk with the boss in it', () => { assert.ok(sits(), `${c.x} ${c.sit} ${c.off}`); assert.deepEqual(hisChair(), HIS_CHAIR); assert.notEqual(boss().state, 'free'); });
const did = new Set(); run(60, () => { did.add(c.pose); });
check('he looks on, and not only that', () => assert.ok(did.has('look') && did.size > 1, [...did].join()));
gameStage.event('open', EV, { pool: 'bossfights' }); run(3); gameStage.event('answer', EV, { index: 0 }); run(2); leapStage(10, EV); run(3);
check('a scene in between takes nothing away', () => assert.ok(sits() && hisChair()));
{
  // the time runs out in front of the player: he rolls it out before him
  LASTING.chair = env.time; let rolled = 0, last = null, stood = null;
  run(40, () => { const at = hisChair(); if (at && at !== HIS_CHAIR) { rolled++; last = at.x; } if (c.off && stood === null) stood = !!hisChair(); return c.off; });
  check('when he has seen enough he goes, and the chair with him', () => { assert.ok(c.off, 'he is still there'); assert.ok(rolled > 40 && last < 420, `${rolled} ${last}`); assert.equal(hisChair(), null); });
  run(30);
  check('and the house has him back', () => assert.ok(['free', 'lift', 'stairs', 'up'].includes(boss().state), boss().state));
}

for (const [what, id, stands] of [['chair', 'bill_wichtig_2', hisChair], ['dots', 'bill_egon_2', stickersOn]]) {
  at10(); gameStage.event('open', id, { pool: 'bill' }); lasting({ [what]: 100 }); run(2);
  const open = stands(); leapStage(0, id); run(2.5);
  check(`told the second way it is the scene's as well until that closes: ${what}`, () => { assert.ok(!open); assert.ok(stands()); });
}
at10();
gameStage.event('open', 'bill_egon', { pool: 'bill' }); lasting({ dots: 100 }); run(2);
const early = stickersOn();
leapStage(0, 'bill_egon'); run(2.5);
check('Egon\'s stickers stick from the end of his scene until he has counted', () => { assert.equal(early, false); assert.ok(stickersOn()); later(101); assert.ok(!stickersOn()); });
at10({ golf: 60, chair: 0, dots: 60 }); run(20);
check('a day taken up in the middle has it all at once', () => { assert.equal(boss().state, 'gone'); assert.ok(golfCarOut() && stickersOn()); });
{
  // 'eine Stunde lang siehst du keinen von beiden': Markus was at his desk again before the car had left
  at10(); gameStage.event('open', 'favour_wichtig_markus', { pool: 'favour' }); run(1); lasting({ golf: 60 }); gameStage.values({ favours: { golf: env.time + 60, along: 'markus' } }); run(9);
  leapStage(0, 'favour_wichtig_markus'); run(3);
  const seen = [], m = () => HOUSE.markus, look = () => { if ((m().visible && m().state !== 'gone') || (CH.markus.visible && !CH.markus.off)) seen.push(Math.round(env.time)); };
  run(20, look); later(30); run(10, look);
  check('whoever went along is gone for the same hour, and his line of the routine waits', () => { assert.deepEqual(seen.slice(0, 5), []); assert.ok(hooks.routineHeld(CH.markus) && !hooks.routineHeld(CH.elster)); });
  later(35); run(4);
  check('and is back with the boss', () => { assert.notEqual(m().state, 'gone'); assert.notEqual(boss().state, 'gone'); assert.ok(!hooks.routineHeld(CH.markus)); });
}
gameStage.startDay({ dayIndex: 4 });
check('and a new day has none of it', () => assert.deepEqual([LASTING.golf, LASTING.chair, LASTING.dots, LASTING.along, LASTING.gone, golfCarOut()], [0, 0, 0, null, null, false]));

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
