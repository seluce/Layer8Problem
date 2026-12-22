import { hooks } from '../core/hooks.js';
import { rng } from '../core/util.js';
import { MOVE } from '../core/moves.js';
import { CH, PEOPLE, clock } from './state.js';
import { emote, say } from './life.js';
import { HOUSE } from './offstage.js';
import { REP_NAMES, onItFloor, sameFloor, turnTo, whereIs } from './reactions.js';
import { SCENE } from './scene.js';

// What Müller does with an item of the backpack, in the game only (the
// player presses "use"): the stress ball squeezed, the doughnut bitten, the
// voodoo doll's pin - and five floors up the boss jerks. The bars have moved
// already when the game tells the stage (src/engine/engine_stage.js
// stageItem); the picture shows it and decides nothing.
//
// Every item has several ways of being used, drawn with dice of their own,
// never the same one twice running. A way is a list of steps, read in turn:
//   ['g', pose, secs, prop, ...beats]   a gesture (art/figures.js) held so long,
//                                       `prop` in the hand; a beat is
//                                       { at | every, s: sound, bits, prop }
//   ['w', secs]                         nothing for so long
//   ['s', sound]  ['e', face, secs]  ['say', secs]  ['jump']
//   ['bits', kind, n]                   crumbs, flecks, foam, a leaf, sparks
//   ['type', secs]                      typing at twice the speed, if he sits
//   ['pose', pose]                      his own pose (null: back to work)
//   ['fly', from, to, secs, up]         the stress ball through the air
//   ['smear', secs]                     chocolate round the mouth for so long
//   ['boss', how]                       the doll's other end (see boss())
//   ['annoy']                           a colleague near him looks up
// `ok` says when a way may be drawn at all (the dunk wants his desk).
//
// Nothing of it runs on the recorded days: only the game calls useItem(),
// and the dice are seeded from the everyday's seed (itemSeed), not the page's.

const B = MOVE;
const bite = (prop, after, s = 'munch', bits = 'crumbs') => ['g', 'bite', 0.75, prop, { at: B.bite * 0.8, s, bits, prop: after }];
const sits = m => !!m.sit;
export const ITEM_ACTS = {
  stressball: {
    squeeze: { w: 3, steps: [['e', 'anger', 1.2], ['g', 'squeeze', B.squeeze * 6, null, { every: B.squeeze, s: 'squish' }], ['g', 'hold', 0.7, 'ball'], ['e', '...', 1.6], ['w', 0.6]] },
    toss: { w: 3, steps: [['g', 'toss', B.toss * 4, null, { every: B.toss, from: B.toss * 0.95, s: 'pat' }], ['e', 'note', 1.6], ['g', 'hold', 0.9, 'ball']] },
    bounce: { w: 2, ok: sits, steps: [['g', 'bounce', B.bounce * 4, null, { every: B.bounce, from: B.bounce / 2, s: 'boing' }], ['g', 'hold', 0.6, 'ball'], ['e', 'note', 1.4], ['w', 0.6]] },
    // squeezed too hard: off it goes, and down onto his own head
    shoot: { w: 1, steps: [['e', 'anger', 1], ['g', 'squeeze', B.squeeze * 3, null, { every: B.squeeze, s: 'squish' }], ['s', 'pat'], ['fly', 'hand', 'head', 0.8, 26], ['s', 'bonk'], ['e', '!', 1.2], ['jump'], ['fly', 'head', 'hand', 0.45, 8], ['g', 'hold', 0.6, 'ball'], ['e', 'sweat', 1.8], ['w', 0.8]] }
  },
  voodoo_doll: {
    pin: { w: 2, steps: [['g', 'hold', 1.0, 'dollbare'], ['e', '...', 1.2], ['g', 'stab', B.stab + 0.4, 'dollbare', { at: B.stab, s: 'stab' }], ['boss', 'stab'], ['e', 'note', 1.6], ['g', 'hold', 0.8, 'dollpin']] },
    twist: { w: 1, steps: [['g', 'hold', 0.8, 'dollbare'], ['g', 'twist', B.twist * 4, null, { every: B.twist * 2, from: B.twist, s: 'creak' }], ['boss', 'twist'], ['e', 'note', 1.6], ['w', 0.6]] },
    whisper: { w: 1, steps: [['say', 1.6], ['g', 'whisper', 1.7, 'dollbare', { at: 0.05, s: 'mutter' }], ['g', 'stab', B.stab + 0.4, 'dollbare', { at: B.stab, s: 'stab' }], ['boss', 'stab'], ['e', 'heart', 1.4], ['g', 'hold', 0.7, 'dollpin']] }
  },
  orgone_accumulator: {
    // held up and charged, and then the laziness it is for
    aura: { w: 2, steps: [['s', 'hum'], ['g', 'raise', 2.2, 'orgone', { every: 0.22, bits: 'spark' }], ['e', 'zzz', 2.6], ['pose', 'sleep', 'orgone'], ['w', 2.4], ['pose', null], ['jump'], ['e', '?', 1.2], ['w', 0.6]] },
    brow: { w: 2, steps: [['s', 'hum'], ['g', 'brow', 2.4, 'orgone', { every: 0.3, bits: 'spark' }], ['e', 'idea', 1.6], ['g', 'hold', 0.9, 'orgone']] },
    shake: { w: 1, steps: [['g', 'jiggle', 1.2, 'orgone', { at: 0, s: 'rattle' }], ['s', 'zap'], ['bits', 'zap', 1], ['e', '!', 1.2], ['jump'], ['g', 'hold', 1.0, 'orgone'], ['e', '...', 1.4], ['w', 0.4]] }
  },
  donut: {
    bites: { w: 2, steps: [['g', 'hold', 0.5, 'donut'], bite('donut', 'donut1'), ['w', 0.3], bite('donut1', 'donut2'), ['w', 0.3], bite('donut2', null), ['e', 'heart', 1.6], ['w', 0.6]] },
    // it is old: it knocks on the desk like wood, and is eaten anyway
    knock: { w: 2, ok: sits, steps: [['g', 'hold', 0.4, 'donut'], ['g', 'knock', B.knock * 3, 'donut', { every: B.knock, from: B.knock * 0.72, s: 'klonk' }], ['e', '?', 1.2], ['g', 'hold', 0.5, 'donut'], bite('donut', 'donut1', 'crunch'), ['e', 'sweat', 1.4], bite('donut1', null, 'crunch'), ['w', 0.5]] },
    dunk: { w: 1, ok: sits, steps: [['g', 'hold', 0.4, 'donut'], ['g', 'dunk', 1.0, 'donut', { at: 0.3, s: 'plop' }], bite('donut', 'donut2'), ['e', 'heart', 1.4], bite('donut2', null), ['w', 0.5]] }
  },
  energy: {
    chug: { w: 2, steps: [['g', 'hold', 0.5, 'can', { at: 0.15, s: 'fizz' }], ['g', 'chug', 1.8, 'can', { at: 0.2, s: 'glug' }], ['g', 'hold', 0.6, 'canflat', { at: 0, s: 'crush' }], ['e', '!', 1.2], ['type', 1.8]] },
    foam: { w: 1, steps: [['g', 'hold', 0.5, 'can', { at: 0.15, s: 'fizz' }], ['bits', 'foam', 9], ['e', '!', 1.2], ['g', 'hold', 0.6, 'can'], ['g', 'chug', 1.2, 'can', { at: 0.15, s: 'glug' }], ['e', 'sweat', 1.4], ['type', 1.5]] },
    sip: { w: 1, steps: [['g', 'hold', 0.5, 'can', { at: 0.15, s: 'fizz' }], ['g', 'chug', 0.8, 'can'], ['jump'], ['e', '!', 1.0], ['type', 2.0], ['e', 'idea', 1.4]] }
  },
  bubble_wrap: {
    pops: { w: 2, steps: [['g', 'pop', 3.0, 'wrap', { every: 0.34, from: 0.1, s: 'pop', bits: 'fleck' }], ['e', 'heart', 1.6], ['g', 'hold', 0.6, 'wrap']] },
    wring: { w: 2, steps: [['g', 'hold', 0.5, 'wrap'], ['g', 'wring', 1.3, 'wrap'], ['s', 'popburst'], ['bits', 'fleck', 9], ['e', 'note', 1.6], ['g', 'hold', 0.8, 'wrap']] },
    // somebody sits near enough to hear it
    annoy: { w: 1, ok: m => !!neighbour(m), steps: [['g', 'pop', 1.8, 'wrap', { every: 0.3, from: 0.1, s: 'pop', bits: 'fleck' }], ['annoy'], ['g', 'hold', 1.2, 'wrap'], ['e', 'sweat', 1.2], ['g', 'pop', 0.5, 'wrap', { at: 0.2, s: 'pop', bits: 'fleck' }], ['e', 'note', 1.2], ['w', 0.4]] }
  },
  sandwich: {
    bites: { w: 2, steps: [['g', 'hold', 0.5, 'bread'], bite('bread', 'bread1'), ['w', 0.3], bite('bread1', 'bread2'), ['w', 0.3], bite('bread2', null), ['e', 'heart', 1.4], ['w', 0.5]] },
    // the lettuce goes its own way
    leaf: { w: 1, steps: [['g', 'hold', 0.4, 'bread'], bite('bread', 'bread1'), ['bits', 'leaf', 1], ['e', '?', 1.4], ['g', 'hold', 1.2, 'bread1'], ['e', 'sad', 1.2], bite('bread1', null), ['w', 0.6]] }
  },
  chocolate: {
    row: { w: 2, steps: [['g', 'hold', 0.6, 'chocolate'], ['g', 'hold', 0.4, 'choc1', { at: 0, s: 'snap' }], bite('choc1', 'choc1'), ['e', 'heart', 1.6], ['g', 'hold', 0.8, 'choc1']] },
    whole: { w: 1, steps: [['g', 'hold', 0.4, 'chocolate'], bite('chocolate', 'choc1'), bite('choc1', 'choc2'), bite('choc2', null), ['smear', 9], ['e', 'heart', 1.6], ['w', 0.6]] }
  }
};
/** The items whose using the picture shows: what has a `use` in data_items. */
export const ITEM_IDS = Object.keys(ITEM_ACTS);

/** How long the camera takes to come to him, and how many uses wait at most.
 *  A use waits while he finishes what he is doing (an errand to the coffee
 *  machine takes half a minute, the toilet up to 130 seconds with its queue,
 *  sim/everyday.js 'wc'); one whose Müller does not come free at all is given
 *  up after `giveUp` seconds the stage could have played it. */
export const ITEM_PACE = { come: 1, queue: 3, giveUp: 150 };
/** How near somebody on his floor has to sit to hear the bubble wrap, and how
 *  near the boss has to stand to be seen in the same picture. */
export const ITEM_NEAR = { annoy: 130, boss: 150 };
/** The boss's end of the doll: the cut up to him takes `cut`, he jerks at
 *  `jerk`, holds the spot at `clutch`, looks round at `look` and back at
 *  `back`, and the cut down comes at `end`. Without a cut he is in the
 *  picture already and needs no `cut`. */
export const BOSS_BEATS = { cut: 0.35, jerk: 0.4, clutch: 1.1, look: 1.7, back: 2.3, end: 2.9 };

export const ITEMS = { carry: new Set(), queue: [], now: null, bits: [], last: {}, tieScene: null, smear: 0, waited: 0, played: [] };
let dice = rng(1);
export const itemSeed = seed => (seed ^ 0x3e7a91) >>> 0;
export function resetItems(seed = 1) {
  endItems();
  ITEMS.queue.length = 0; ITEMS.last = {}; ITEMS.tieScene = null; ITEMS.waited = 0; ITEMS.played.length = 0;
  unsmear();
  dice = rng(seed);
}

/** The game: the player has used `id`. False for an item the picture does
 *  not play. A bench may name the `way` (tools/bench/items.test.mjs). */
export function useItem(id, way = null) {
  if (!ITEM_ACTS[id]) return false;
  if (ITEMS.queue.length < ITEM_PACE.queue) ITEMS.queue.push({ id, way: ITEM_ACTS[id][way] ? way : null });
  return true;
}

/** Somebody of his floor near enough to hear him, the dog and the boss aside. */
export function neighbour(m) {
  return PEOPLE.find(p => p !== m && p.id !== 'wichtig' && onItFloor(p) && !p.wc && Math.abs(p.x - m.x) < ITEM_NEAR.annoy) ?? null;
}
/** Müller where a use can be played: on his floor and in sight. What he is
 *  doing waits for it (stopped mid-walk, he goes on afterwards), unless he is
 *  on his way off the floor, a scene holds him, or he is up a ladder. */
const OFF_FLOOR = new Set(['elevIn', 'stairsIn', 'hide']);
const leaving = a => !!a && (OFF_FLOOR.has(a.cur?.[0]) || a.steps.some(st => OFF_FLOOR.has(st[0])));
export const muellerFree = m => onItFloor(m) && !m.wc && !m.ground && !m.atElev && !m.act?.hold && m.act?.label !== 'item' && !(m.lift > 0) && !leaving(m.act);

function pick(id, m) {
  const may = Object.entries(ITEM_ACTS[id]).filter(([, v]) => !v.ok || v.ok(m));
  const fresh = may.filter(([name]) => name !== ITEMS.last[id]);
  const pool = fresh.length ? fresh : may;
  let r = dice() * pool.reduce((s, [, v]) => s + (v.w ?? 1), 0);
  for (const [name, v] of pool) if ((r -= v.w ?? 1) < 0) return name;
  return pool[0][0];
}

/** Every frame. `free` is the stage's word that nothing else has the picture:
 *  no scene, no leap, no cut, the camera at home. A use under way plays on;
 *  only a scene opening ends it (endItems). */
export function tickItems(dt, free) {
  stepBits(dt);
  dressTie();
  if (ITEMS.smear > 0 && (ITEMS.smear -= dt) <= 0) unsmear();
  const n = ITEMS.now;
  if (n) { playOn(n, dt); return; }
  if (!ITEMS.queue.length || !free) { ITEMS.waited = 0; return; }
  const m = CH.mueller;
  if (!muellerFree(m)) {
    if ((ITEMS.waited += dt) > ITEM_PACE.giveUp) { ITEMS.queue.shift(); ITEMS.waited = 0; }
    return;
  }
  ITEMS.waited = 0;
  begin(ITEMS.queue.shift(), m);
}

function begin({ id, way }, m) {
  const name = way ?? pick(id, m);
  ITEMS.last[id] = name;
  ITEMS.played.push(`${id}:${name}`);
  ITEMS.now = { id, name, steps: ITEM_ACTS[id][name].steps.slice(), wait: ITEM_PACE.come, gT: 0, beats: [], boss: null,
    home: { pose: m.pose, prop: m.prop, dir: m.dir },
    // what he was doing, put aside to the step and the metre
    away: { act: m.act, path: m.path, actWait: m.actWait, actCont: m.actCont, untilF: m.untilF, untilT: m.untilT } };
  Object.assign(m, { act: { steps: [], label: 'item' }, path: [], actWait: 0, actCont: null, untilF: null });
  if (m.pose === 'sleep') m.pose = m.sit ? 'type' : 'idle';
  m.prop = null;
  hooks.itemCam?.('in', m);
}

function playOn(n, dt) {
  const m = CH.mueller;
  n.gT += dt;
  for (const b of n.beats) if (!b.done && n.gT >= b.at) { b.done = true; beat(b, m); }
  if (n.boss) stepBoss(n, dt);
  if ((n.wait -= dt) > 0) return;
  for (;;) {
    const st = n.steps.shift();
    if (!st) { finish(n, m); return; }
    if (step(st, n, m)) return;
  }
}

/** One step; true if it takes time. */
function step(st, n, m) {
  const [k, a, b, c] = st;
  switch (k) {
    case 'g': gest(m, a, b, c); n.gT = 0; n.beats = beatsOf(st.slice(4), b); n.wait = b; return true;
    case 'w': n.wait = a; return true;
    case 's': sound(a); return false;
    case 'e': emote(m, a, b); return false;
    case 'say': say(m, a); return false;
    case 'jump': m.jump = 0.3; return false;
    case 'bits': spawnBits(a, b, m); return false;
    case 'type':
      if (m.sit) n.steps.unshift(['g', 'typefast', a, null, { every: 1, s: 'clatter' }]);
      else n.steps.unshift(['jump'], ['g', 'hold', a / 2, null]);
      return false;
    case 'fly': gest(m, 'hold', c, null); flyBall(m, a, b, c, st[4]); n.wait = c; return true;
    // standing, he dozes off with the box hanging from his hand; at a desk
    // he sleeps on it as everybody does (art/figures.js, 'sleep')
    case 'pose': m.pose = a ?? (m.sit ? 'type' : 'idle'); m.doze = a === 'sleep' && !m.sit ? b ?? null : null; return false;
    case 'smear': if (!m.itemWear) { m.itemWear = 'choc'; ITEMS.smear = a; } return false;
    case 'boss': n.wait = boss(n, m, a); return n.wait > 0;
    case 'annoy': { const p = neighbour(m); if (p) { turnTo(p, m.x); emote(p, 'anger', 2.2); } return false; }
    default: return false;
  }
}

function gest(c, pose, secs, prop) { Object.assign(c, { gest: pose, gestT: secs + 0.3, gestProp: prop, gestAt: clock }); }
/** A gesture's beats, laid out over its `secs`: once `at`, or `every` from `from`. */
function beatsOf(list, secs) {
  const out = [];
  for (const b of list) {
    if (b.every) for (let t = b.from ?? 0; t < secs - 0.05; t += b.every) out.push({ ...b, at: t });
    else out.push({ ...b });
  }
  return out;
}
function beat(b, m) {
  if (b.s) sound(b.s);
  if (b.bits) spawnBits(b.bits, b.bits === 'spark' ? 1 : 3, m);
  if ('prop' in b) m.gestProp = b.prop;
}
const sound = name => hooks.itemSound?.(name);

// ---------- the doll's other end ----------
// The boss, wherever he is in the house: the picture cuts up to him (or he
// stands in it already), he jerks and holds the spot, looks round, and the
// picture cuts back down. Out of the house he feels nothing anybody sees.
function boss(n, m, how) {
  const w = whereIs('wichtig');
  if (!w || w.inCab || w.wc || w.state === 'stairs') return 0;
  const near = sameFloor(w, m) && Math.abs(w.x - m.x) < ITEM_NEAR.boss;
  const cut = !near && !!hooks.itemCam?.('boss', w);
  n.boss = { w, t: 0, near, cut, how, dir: w.dir, done: new Set() };
  // in the same picture he would see the doll: it goes away, and the rest with it
  if (near) n.steps = [['w', 0.6]];
  return cut ? BOSS_BEATS.end + BOSS_BEATS.cut : BOSS_BEATS.end - BOSS_BEATS.cut;
}
function stepBoss(n, dt) {
  const o = n.boss, w = o.w, m = CH.mueller, early = o.cut ? 0 : BOSS_BEATS.cut;
  o.t += dt;
  // without the cut there is no dark to wait for
  const at = (name, f) => { if (!o.done.has(name) && o.t >= BOSS_BEATS[name] - early) { o.done.add(name); f(); } };
  at('jerk', () => { w.jump = 0.35; if (o.how === 'stab') gest(w, 'jolt', 0.7, null); sound('yelp'); emote(w, '!', 1.2); });
  at('clutch', () => { gest(w, 'clutch', 1.8, null); emote(w, o.how === 'stab' ? '?' : 'anger', 1.6); if (o.near) { turnTo(w, m.x); m.gestProp = null; emote(m, 'sweat', 1.6); } });
  at('look', () => { if (!o.near) w.dir = -w.dir; });
  at('back', () => { if (!o.near) w.dir = o.dir; });
  at('end', () => { if (o.cut) hooks.itemCam?.('back', m); n.boss = null; });
}
function bossBack(n) {
  const o = n?.boss;
  if (!o) return;
  Object.assign(o.w, { gest: null, gestT: 0, gestProp: null, dir: o.dir });
  n.boss = null;
}

function finish(n, m) {
  restore(n, m);
  ITEMS.now = null;
  hooks.itemCam?.('home', m);
}
function restore(n, m) {
  bossBack(n);
  Object.assign(m, { gest: null, gestT: 0, gestProp: null, gestAt: null, doze: null, prop: n.home.prop, dir: n.home.dir });
  m.pose = n.home.pose === 'sleep' ? (m.sit ? 'type' : 'idle') : n.home.pose;
  if (m.act?.label === 'item') Object.assign(m, n.away);
}

/** A scene opens, the day ends: the use stops where it is, and Müller is
 *  given back as he was. What waits is played after the scene. */
export function endItems() {
  const n = ITEMS.now;
  if (n) { restore(n, CH.mueller); ITEMS.now = null; }
  ITEMS.bits.length = 0;
  unsmear();
}

// ---------- the tie ----------
// The emergency tie (data_items `tie`, passive against Dr. Wichtig) is worn
// while a scene with him stands, if it is in the backpack: the game names the
// scene's `char` when it opens (src/embed.js), the scene's id decides how long.
export const TIE_FOR = 'wichtig';
export function tieFor(id, char) { ITEMS.tieScene = ITEMS.carry.has('tie') && REP_NAMES[char] === TIE_FOR ? id : null; }
function dressTie() {
  const on = !!ITEMS.tieScene && SCENE.id === ITEMS.tieScene;
  if (!on && ITEMS.tieScene && !SCENE.id) ITEMS.tieScene = null;
  for (const c of [CH.mueller, HOUSE.mueller]) {
    if (!c) continue;
    if (on) c.itemWear = 'tie';
    else if (c.itemWear === 'tie') c.itemWear = null;
  }
}
function unsmear() {
  ITEMS.smear = 0;
  for (const c of [CH.mueller, HOUSE.mueller]) if (c?.itemWear === 'choc') c.itemWear = null;
}

// ---------- what flies ----------
// In the IT floor's coordinates, drawn by render/items.js among its things.
const hand = m => m.mug ? [m.mug[0], m.mug[1] + 2] : [m.x + m.dir * 10, m.y - (m.sit ? 22 : 26)];
const head = m => m.head ? [m.head[0] + m.dir, m.head[1] - 1] : [m.x, m.y - 36];
function spawnBits(kind, n, m) {
  const [x, y] = hand(m);
  for (let i = 0; i < n; i++) {
    const r = () => dice() - 0.5;
    if (kind === 'crumbs') ITEMS.bits.push({ kind, x: x + r() * 4, y: y - 2, vx: r() * 14, vy: -6 + r() * 8, g: 120, floor: m.y + 1, life: 1.2, age: 0, col: dice() < 0.3 ? '#f49ac8' : '#c08a52' });
    else if (kind === 'fleck') ITEMS.bits.push({ kind, x: x + r() * 6, y: y - 3, vx: r() * 50, vy: -20 - dice() * 30, g: 140, floor: m.y + 1, life: 0.7, age: 0, col: '#e9f4f8' });
    else if (kind === 'foam') ITEMS.bits.push({ kind, x: x + 2 + r() * 2, y: y - 8, vx: r() * 10, vy: -10 - dice() * 14, g: 90, floor: m.y + 1, life: 1.6, age: 0, col: dice() < 0.5 ? '#f4f4ef' : '#d8f0a8' });
    else if (kind === 'leaf') ITEMS.bits.push({ kind, x, y: y - 2, vx: m.dir * 6, vy: 2, g: 6, floor: m.y + 1, life: 3.2, age: 0, col: '#5fb85a', sway: 1 });
    else if (kind === 'spark') ITEMS.bits.push({ kind, x: x + 2 + r() * 14, y: y - 6 + r() * 12, vx: r() * 6, vy: -8 - dice() * 8, g: 0, floor: 999, life: 0.8, age: 0, col: dice() < 0.5 ? '#b98ae8' : '#8fd0f2' });
    else if (kind === 'zap') ITEMS.bits.push({ kind, x: x + 3, y: y - 10, vx: 0, vy: 0, g: 0, floor: 999, life: 0.25, age: 0, col: '#fff27a' });
  }
}
function flyBall(m, from, to, secs, up) {
  const where = w => (w === 'head' ? head(m) : hand(m));
  ITEMS.bits.push({ kind: 'ball', from: where(from), to: where(to), up, life: secs, age: 0, x: 0, y: 0 });
}
function stepBits(dt) {
  const bits = ITEMS.bits;
  for (const b of bits) {
    b.age += dt;
    if (b.kind === 'ball') {
      const q = Math.min(1, b.age / b.life);
      b.x = b.from[0] + (b.to[0] - b.from[0]) * q;
      b.y = b.from[1] + (b.to[1] - b.from[1]) * q - 4 * b.up * q * (1 - q);
      continue;
    }
    b.vy += b.g * dt; b.x += b.vx * dt + (b.sway ? Math.sin(b.age * 5) * 10 * dt : 0); b.y += b.vy * dt;
    if (b.y >= b.floor) { b.y = b.floor; b.vx = 0; b.vy = 0; }
  }
  for (let i = bits.length; i--;) if (bits[i].age >= bits[i].life) bits.splice(i, 1);
}
