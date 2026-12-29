// How a hand gets from one thing to the next (src/art/hands.js): it travels and
// never jumps, what it holds comes from somewhere and goes back there, a thing
// handed over is always in one of the two hands, and only the game does it.
// node tools/bench/hands.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

const noop = () => {};
const painted = [];
const ctx = fakeContext({ fillRect: (x, y, w, h) => painted.push([x, y, w, h, ctx.fillStyle]) });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const H = await import('../../src/art/hands.js');
const { drawChar, DESK_EDGE, DESK_TOP } = await import('../../src/art/figures.js');
const { IN_HAND } = await import('../../src/art/inhand.js');
const { SHEETS, drawInto } = await import('../../src/art/sprites.js');
const { PLACES } = await import('../../src/sim/places.js');
const { CH } = await import('../../src/sim/state.js');
const { mountStage } = await import('../../src/embed.js');
const FIG = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const POSES = ['idle', ...new Set([...FIG.slice(FIG.indexOf('function armsOf'), FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1]))];
const somebody = (id, set = {}) => ({ ...CH[id] ?? CH.kevin, id, x: 100, y: 150, floor: 'og2', dir: 1, pose: 'idle', prop: null, shows: null, path: [], walkT: 0, bob: 0, lift: 0, sit: false, ground: false, talk: 0, blink: 0, red: 0, emote: null, gestT: 0, visible: true, ...set });
const show = (c, t) => { painted.length = 0; drawInto(ctx); drawChar(c, t); drawInto(null); return JSON.stringify(painted); };
const take = (c, pose, prop = null) => Object.assign(c, { pose, prop, shows: prop });
const state = c => H.handsNow().get(c);
const hand = c => c.nearArm && [c.nearArm.at(-1)[0] - c.nearArm[0][0], c.nearArm.at(-1)[1] - c.nearArm[0][1]];
const DT = 1 / 60;
/** `c` from now on for `secs`, picture by picture: [t, hand, thing in it]. */
const film = (cast, t, secs, each) => { for (let i = 1; i <= Math.round(secs / DT); i++) { for (const c of cast) show(c, t + i * DT); each?.(t + i * DT); } return t + Math.round(secs / DT) * DT; };

console.log('\nOnly the game');
const before = POSES.map(pose => show(somebody('kevin', { pose }), 7.3));
check('the recorded pages have a hand where the pose has it, at once', () => {
  assert.equal(H.HANDS.on, false); assert.equal(H.handsNow().size, 0);
  assert.doesNotMatch(readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8'), /HANDS|hands\.js/);
});
mountStage(el()); SHEETS.kept = false;
const { MOODS } = await import('../../src/art/moods.js');
check('the game has them travel, and whoever is seen for the first time is there already', () => {
  assert.equal(H.HANDS.on, true); MOODS.on = false;
  assert.deepEqual(POSES.filter((pose, i) => { H.resetHands(); return show(somebody('kevin', { pose }), 7.3) !== before[i]; }), []);
});

console.log('\nOn the way');
check('no hand jumps, whatever pose follows on whatever other, and it arrives within half a second', () => {
  const bad = new Set();
  for (const a of POSES) for (const b of POSES) {
    if (a === b) continue;
    H.resetHands(); const c = somebody('mueller', { pose: a }); let t = film([c], 20, 0.1), last = state(c).near.hand;
    take(c, b);
    t = film([c], t, 0.75, () => { const h = state(c).near.hand; if (last && h && Math.hypot(h[0] - last[0], h[1] - last[1]) > H.PACE * DT + 0.01) bad.add(`${a} > ${b} jumps`); last = h; });
    if (state(c).fetch) bad.add(`${a} > ${b} still fetching`);
  }
  assert.deepEqual([...bad].slice(0, 8), []);
});
check('once there it is the pose itself, to the pixel', () => {
  const still = POSES.filter(pose => { const a = somebody('kevin', { pose }); H.resetHands(); const was = show(a, 33); H.resetHands(); const b = somebody('kevin'); let t = film([b], 31, 0.1); take(b, pose); film([b], t, 33 - t - DT); H.handsNow().get(b).t = 33 - DT; const is = show(b, 33); return state(b).still && is !== was; });
  assert.deepEqual(still, []);
});
check('a cut shows people as they are: after half a second away, far off, or on another floor', () => {
  for (const [name, move] of [['away', c => 30.7], ['far', c => { c.x += 80; return 30.12; }], ['floor', c => { c.floor = 'og3'; return 30.12; }]]) {
    H.resetHands(); const c = somebody('mueller'); film([c], 30, 0.1); take(c, 'show', 'phone'); const t = move(c); show(c, t);
    assert.equal(state(c).prop, 'phone', name); assert.equal(state(c).fetch, null, name);
  }
});

console.log('\nWhere things come from');
check('every place is one there is, and every thing on the lists can be drawn', () => {
  const known = new Set([...FIG.slice(FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1]).concat(Object.keys(IN_HAND)));
  assert.deepEqual([...new Set(Object.values(H.COMES_FROM))].filter(k => !H.FROM[k]), []);
  assert.deepEqual(Object.keys(H.COMES_FROM).filter(k => !known.has(k)), []);
});
check('a phone out of the pocket, paper out of the jacket, a box off the floor - the hand is there when it appears', () => {
  for (const [kind, place] of [['phone', 'pocket'], ['paper', 'jacket'], ['box', 'floor'], ['folder', 'behind'], ['mug', 'ahead']]) {
    assert.equal(H.sourceOf(kind), place);
    H.resetHands(); const c = somebody('egon'); let t = film([c], 40, 0.1), at = null, sank = 0;
    take(c, 'show', kind);
    t = film([c], t, 0.8, () => { const h = state(c); sank = Math.max(sank, h.sink); if (!at && h.prop === kind) at = [...h.near.hand]; });
    assert.ok(at && Math.hypot(at[0] - H.FROM[place].front[0], at[1] - H.FROM[place].front[1]) < 1.5, `${kind} appears at ${at}`);
    assert.equal(Math.round(sank), H.FROM[place].sink ?? 0, `${kind}: bends ${sank}`);
    // and back the same way
    let gone = null; take(c, 'idle'); film([c], t, 0.8, () => { const h = state(c); if (!gone && h.prop !== kind) gone = [...h.near.hand]; });
    assert.ok(gone && Math.hypot(gone[0] - H.FROM[place].front[0], gone[1] - H.FROM[place].front[1]) < 1.5, `${kind} goes at ${gone}`);
  }
});
check('the bitten doughnut is not fetched, nor what goes from one hand into the other', () => {
  H.resetHands(); const c = somebody('kevin', { pose: 'show', prop: 'donut', shows: 'donut' }); let t = film([c], 50, 0.1);
  take(c, 'show', 'donut1'); t = film([c], t, DT); assert.equal(state(c).prop, 'donut1'); assert.equal(state(c).fetch, null);
  Object.assign(c, { gest: 'point', gestT: 1, gestProp: null }); film([c], t, DT); assert.equal(state(c).fetch, null);
});
check('what is handed over is seen in one of the two hands all the time, and passes between them', () => {
  for (const late of [0, 0.35]) {
    H.resetHands(); const a = somebody('chantal', { x: 100, pose: 'show', prop: 'paper', shows: 'paper' }), b = somebody('mueller', { x: 128, dir: -1 });
    let t = film([a, b], 60, 0.2), none = 0, met = false; const look = () => { const has = [a, b].filter(c => state(c).prop === 'paper').length; if (!has) none++; if (state(a).fetch?.stops[0]?.at === 'other' || state(b).fetch?.stops[0]?.at === 'other') met = true; };
    take(a, 'idle'); if (late) t = film([a, b], t, late); take(b, 'look', 'paper'); t = film([a, b], t, 1.2, look);
    assert.ok(met, `${late}: nobody reaches for the other`); if (!late) assert.equal(none, 0, `${none} pictures without it`);
    assert.deepEqual([state(a).prop, state(b).prop], [null, 'paper']);
  }
  // two with a cup each hand nothing over, and nobody takes it from behind their back
  H.resetHands(); const a = somebody('chantal', { x: 100, pose: 'show', prop: 'mug', shows: 'mug' }), b = somebody('mueller', { x: 128, dir: 1 });
  const t = film([a, b], 70, 0.2); take(b, 'drink', 'mug'); film([a, b], t, DT); assert.equal(state(b).fetch.stops[0].at, 'ahead');
});
check('whoever walks has a hand for a pocket, and does not stoop on the way', () => {
  H.resetHands(); const c = somebody('egon', { path: [{ x: 300, y: 150 }] }); let t = film([c], 80, 0.1);
  Object.assign(c, { prop: 'phone' }); t = film([c], t, DT); assert.equal(state(c).fetch?.stops[0].at, 'pocket'); t = film([c], t, 0.6);
  Object.assign(c, { prop: 'box' }); film([c], t, DT); assert.equal(state(c).fetch, null); assert.equal(state(c).prop, 'box');
});
check('at a desk no hand goes through the wood on its way, and none through the floor from somebody down there', () => {
  const bad = new Set(), P = PLACES.muellerSeat;
  for (const [a, b] of [['type', 'call'], ['call', 'type'], ['idle', 'type'], ['type', 'show'], ['cross', 'write'], ['lean', 'type'], ['drink', 'tinker']]) for (const prop of [null, 'phone', 'box', 'paper', 'mug']) {
    H.resetHands(); const c = somebody('mueller', { x: P.x, y: P.y, floor: P.floor, sit: true, pose: a }); const t = film([c], 90, 0.1); take(c, b, prop);
    film([c], t, 0.8, () => { const [x, y] = hand(c); if (x >= DESK_EDGE + 1 && y > DESK_TOP + 1) bad.add(`${a} > ${b} ${prop} ${x},${y}`); });
  }
  for (const low of ['crouch', 'kneel', 'huddle', 'knees', true]) for (const prop of ['box', 'phone', 'mug']) {
    H.resetHands(); const c = somebody('mueller', { sit: true, ground: low }); const t = film([c], 95, 0.1); take(c, 'show', prop);
    let lowest = 0; film([c], t, 0.8, () => { lowest = Math.max(lowest, c.nearArm.at(-1)[1]); }); if (lowest > c.y) bad.add(`${low} ${prop} hand at ${lowest - c.y} under the floor`);
    if (state(c).prop !== prop) bad.add(`${low} never gets the ${prop}`);
  }
  assert.deepEqual([...bad].slice(0, 8), []);
});
check('a mirror and a second picture of the same moment show the hand and do not hurry it', () => {
  H.resetHands(); const c = somebody('mueller'); let t = film([c], 110, 0.1); take(c, 'cheer'); t = film([c], t, 0.05);
  const was = [...state(c).near.hand]; show({ ...c, self: c, mirrored: true }, t); show(c, t); assert.deepEqual(state(c).near.hand, was);
});
check('nobody is remembered for good', () => {
  H.resetHands(); for (let i = 0; i < 400; i++) show(somebody('kevin'), 200 + i); assert.ok(H.handsNow().size < 100, `${H.handsNow().size}`);
});
console.log(failures ? `\n${failures} failed\n` : '\nAll hands in order\n');
process.exit(failures ? 1 : 0);
