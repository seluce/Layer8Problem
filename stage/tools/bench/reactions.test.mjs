// The faces an answer puts on the stage, in a fresh process: a Monday at 10:00.
// node tools/bench/reactions.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

let seed = 7 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, CH } = await import('../../src/sim/state.js');
const await_life = await import('../../src/sim/life.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const stage = await import('../../src/stage.js');

const FRAME = 1 / 60;
const run = secs => { for (let i = 0; i < Math.round(secs / FRAME); i++) stepFrame(FRAME); };
let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); } };

// ---------- reactions: the faces an answer puts on the stage ----------
const R = await import('../../src/sim/reactions.js');
const { update } = await import('../../src/sim/loop.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const fs = await import('node:fs');

check('every face a reaction can ask for is one the figures can draw, and back', () => {
  const src = fs.readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
  const body = src.slice(src.indexOf('export const ICONS = {'), src.indexOf('};', src.indexOf('export const ICONS = {')));
  const drawn = [...body.matchAll(/^\s*'([^']+)':|^\s*([a-z]+):/gm)].map(m => m[1] || m[2]);
  // and the faces that come without a bubble
  const quiet = [...(src.match(/export const QUIET_FACES = \[([^\]]*)\]/)?.[1] || '').matchAll(/'([^']+)'/g)].map(m => m[1]);
  assert.ok(quiet.length, 'no quiet face read');
  assert.deepEqual([...R.REACT_KINDS].sort(), [...drawn, ...quiet].sort());
});

// The game's own data (the repository's src/): every name an option's
// `rep` moves must reach a person here, or that colleague never reacts.
const GAME = new URL('../../../src/data/', import.meta.url);
if (fs.existsSync(GAME)) {
  const repNames = new Set(), cast = new Set();
  const walk = x => { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(walk); if (x.rep && typeof x.rep === 'object') Object.keys(x.rep).forEach(k => repNames.add(k)); Object.values(x).forEach(walk); };
  for (const lang of ['de', 'en']) for (const f of fs.readdirSync(new URL(`${lang}/`, GAME))) if (f.endsWith('.js')) walk(Object.values(await import(new URL(`${lang}/${f}`, GAME))));
  for (const c of (await import(new URL('de/data_chars.js', GAME))).chars) if (c.ach) cast.add(c.name);
  check('every name the game\'s `rep` moves reaches a person on the stage', () => assert.deepEqual([...repNames].filter(n => !R.REP_NAMES[n]), []));
  check('every colleague of the game\'s cast list is mapped, and nobody else', () => assert.deepEqual(Object.keys(R.REP_NAMES).sort(), [...cast].sort()));
  check('every mapped person exists on the stage', () => assert.deepEqual(Object.values(R.REP_NAMES).filter(id => !CH[id]), []));
  const items = Object.keys((await import(new URL('de/data_items.js', GAME))).items);
  check('every item of the game has something for the hand, and nothing else does', () => assert.deepEqual(Object.keys(R.ITEM_PROP).sort(), items.sort()));
} else { console.log('  FAIL the game\'s src/ is not where the stage expects it: its names were not checked'); failures++; }

// a Monday, with everybody in
stage.startDay({ dayIndex: 1, storyFlags: {} });
stage.advance(150);
run(5);
const me = CH.mueller, w = CH.wichtig;
const settle = () => { R.stepReactions(5); for (const c of Object.values(CH)) { c.emote = null; c.emoteReal = false; } for (const p of Object.values(HOUSE)) { p.emote = null; p.emoteReal = false; } };
check('at 10:00 Müller is on the floor to react', () => assert.ok(R.onItFloor(me), `visible ${me.visible} off ${me.off} time ${env.time} clock ${env.clock} target ${env.target}`));

check('aggro up: Müller is angry', () => { settle(); stage.event('answer', 'probe', { a: 12 }); assert.equal(me.emote, 'anger'); });
check('aggro down: a heart; laziness up: zzz; laziness down: sweat', () => {
  for (const [n, k] of [[{ a: -15 }, 'heart'], [{ l: 15 }, 'zzz'], [{ l: -15 }, 'sweat'], [{ b: -10 }, 'note'], [{ b: 8 }, 'sweat'], [{ b: 30 }, '!']]) { settle(); stage.event('answer', 'probe', n); assert.equal(me.emote, k, JSON.stringify(n)); }
});
check('the strongest number wins: the boss outweighs laziness of the same size', () => { settle(); stage.event('answer', 'probe', { l: 12, b: 12 }); assert.equal(me.emote, 'sweat'); });
check('a small answer leaves the faces alone, loot excepted', () => {
  settle(); stage.event('answer', 'probe', { a: 3, l: -2 }); assert.equal(me.emote, null);
  settle(); stage.event('answer', 'probe', { a: 3, loot: true }); assert.equal(me.emote, 'idea');
});
check('a staging line\'s face replaces Müller\'s own', () => { settle(); stage.event('answer', 'probe', { a: 30, react: 'heart' }); assert.equal(me.emote, 'heart'); });
check('a kind nobody can draw is not put on anybody', () => { settle(); stage.event('answer', 'probe', { react: 'confetti' }); assert.equal(me.emote, null); });

check('a face survives the catch-up: it ages in real seconds, not in minutes', () => {
  settle(); stage.event('answer', 'probe', { a: 20 });
  for (let i = 0; i < 40; i++) update(0.5);
  assert.equal(me.emote, 'anger');
  R.stepReactions(3); assert.equal(me.emote, null);
});
check('a face the day sets afterwards takes over and ages with the day', () => {
  settle(); stage.event('answer', 'probe', { a: 20 });
  const { emote } = await_life; emote(me, 'note', 1); update(1.2); assert.equal(me.emote, null);
});

check('the colleague whose standing moved reacts, wherever in the house she is', () => {
  settle();
  const inHouse = Object.entries(R.REP_NAMES).find(([, id]) => R.whereIs(id) && R.whereIs(id) !== CH[id]);
  assert.ok(inHouse, 'somebody is on another floor at 10:00');
  stage.event('answer', 'probe', { rep: { [inHouse[0]]: 15 } }); R.stepReactions(1.5);
  assert.equal(R.whereIs(inHouse[1]).emote, 'heart', inHouse[0]);
});
check('one who is in the lift gets the face when she steps out', () => {
  settle();
  const [name, id] = Object.entries(R.REP_NAMES).find(([, i]) => R.whereIs(i) && R.whereIs(i) !== CH[i]);
  const p = R.whereIs(id); p.visible = false;
  stage.event('answer', 'probe', { rep: { [name]: -12 } }); R.stepReactions(3);
  assert.equal(p.emote, null, 'not while she is out of sight');
  p.visible = true; R.stepReactions(1.6);
  assert.equal(p.emote, 'anger');
});
check('and one who stays out of sight past the waiting gets none', () => {
  settle();
  const [name, id] = Object.entries(R.REP_NAMES).find(([, i]) => R.whereIs(i) && R.whereIs(i) !== CH[i]);
  const p = R.whereIs(id); p.visible = false;
  stage.event('answer', 'probe', { rep: { [name]: 20 } }); for (let i = 0; i < 20; i++) R.stepReactions(1);
  p.visible = true; R.stepReactions(2);
  assert.equal(p.emote, null); assert.equal(R.reactQueue.length, 0);
});
check('an unknown name in `rep` changes nothing and throws nothing', () => { settle(); stage.event('answer', 'probe', { rep: { 'Herr Lohmann': 20 } }); R.stepReactions(2); assert.equal(me.emote, null); });

check('the boss radar: Wichtig on the floor turns and is angry', () => {
  settle(); Object.assign(w, { visible: true, off: false, upstairs: false, inElev: false, sit: false, path: [], x: me.x + 80, dir: 1 });
  stage.event('answer', 'probe', { b: 30 }); R.stepReactions(1);
  assert.equal(w.emote, 'anger'); assert.equal(w.dir, -1);
});
check('an outburst turns the people next to Müller', () => {
  settle(); const k = CH.kevin; Object.assign(k, { visible: true, off: false, upstairs: false, inElev: false, sit: false, path: [], x: me.x - 40, dir: -1 });
  stage.event('answer', 'probe', { a: 25 }); R.stepReactions(1);
  assert.equal(k.emote, '!'); assert.equal(k.dir, 1);
});
check('the event\'s person looks up when it opens, if near', () => {
  settle(); const k = CH.kevin; stage.event('open', 'probe', { char: 'Kevin' }); assert.equal(k.emote, '!');
  settle(); stage.event('open', 'probe', { char: 'Herr Lohmann (Synerqon)' }); assert.equal(k.emote, null);
});
// ---------- the body under the face ----------
check('the numbers have a body: a kick, a fist, crossed arms, hands behind the head, a shrug', () => {
  const was = me.pose; Object.assign(CH.kevin, { x: me.x - 120 });
  for (const [n, g] of [[{ a: 25 }, 'kick'], [{ a: 16 }, 'yell'], [{ a: 8 }, 'cross'], [{ a: -20 }, 'cheer'], [{ l: 20 }, 'lean'], [{ b: 16 }, 'shrug']]) { settle(); stage.event('answer', 'probe', n); assert.equal(me.gest, g, JSON.stringify(n)); }
  assert.equal(me.pose, was, 'the pose underneath is not touched');
  for (const n of [{ a: 3 }, { l: 8 }, { l: -20 }, { b: -20 }, { b: 6 }]) { settle(); stage.event('answer', 'probe', n); assert.ok(!me.gest, JSON.stringify(n)); }
});
check('nobody is kicked: with somebody within reach the outburst is a fist', () => {
  const k = CH.kevin, put = dx => Object.assign(k, { visible: true, off: false, upstairs: false, inElev: false, sit: false, path: [], x: me.x + dx });
  settle(); put(-(R.KICK_ROOM - 4)); stage.event('answer', 'probe', { a: 25 }); assert.equal(me.gest, 'yell');
  settle(); put(R.KICK_ROOM - 4); stage.event('answer', 'probe', { a: 25 }); assert.equal(me.gest, 'yell');
  settle(); put(-(R.KICK_ROOM + 30)); stage.event('answer', 'probe', { a: 25 }); assert.equal(me.gest, 'kick');
});
check('a gesture lasts as long as it says and then is gone', () => {
  settle(); stage.event('answer', 'probe', { a: 25 });
  R.stepReactions(2); assert.equal(me.gest, 'kick'); R.stepReactions(0.5); assert.equal(me.gest, null); assert.equal(me.gestProp, null);
});
check('an item is held up first, then the numbers follow', () => {
  settle(); stage.event('answer', 'probe', { a: 25, item: 'hammer' });
  assert.equal(me.gest, 'show'); assert.equal(me.gestProp, 'hammer');
  R.stepReactions(R.SHOW_ITEM + 0.05); assert.equal(me.gest, 'kick'); assert.equal(me.gestProp, null);
  settle(); stage.event('answer', 'probe', { item: 'energy' }); assert.equal(me.gestProp, 'can');
  settle(); stage.event('answer', 'probe', { item: 'no_such_item' }); assert.ok(!me.gest);
});
check('a moved standing has a body, and nobody points at a man who is not in the room', () => {
  const k = CH.kevin, near = () => Object.assign(k, { visible: true, off: false, upstairs: false, inElev: false, sit: false, path: [], x: me.x - 40, dir: -1 });
  for (const [d, g] of [[12, 'thumbs'], [-3, 'cross'], [-12, 'point']]) { settle(); near(); stage.event('answer', 'probe', { rep: { Kevin: d } }); R.stepReactions(1); assert.equal(k.gest, g, String(d)); }
  settle(); near(); stage.event('answer', 'probe', { rep: { Kevin: 4 } }); R.stepReactions(1); assert.ok(!k.gest);
  // somebody who is on another floor just now: the face, and no finger
  settle(); const [name, id] = Object.entries(R.REP_NAMES).find(([, i]) => { const p = R.whereIs(i); return p && !R.sameFloor(p, me); }) || [];
  assert.ok(name, 'somebody is on another floor');
  stage.event('answer', 'probe', { rep: { [name]: -12 } }); R.stepReactions(1);
  assert.equal(R.whereIs(id).emote, 'anger'); assert.ok(!R.whereIs(id).gest, name);
  settle(); stage.event('answer', 'probe', { rep: { [name]: -4 } }); R.stepReactions(1); assert.equal(R.whereIs(id).gest, 'cross', name);
});
check('a face a staging line asks for has its body too', () => {
  const k = CH.kevin; settle(); Object.assign(k, { visible: true, off: false, upstairs: false, inElev: false, sit: false, path: [], x: me.x - 40 });
  stage.event('answer', 'probe', { a: 30, react: { mueller: 'heart', kevin: '?' } }); R.stepReactions(1);
  assert.equal(me.gest, 'thumbs'); assert.equal(k.gest, 'shrug');
  settle(); stage.event('answer', 'probe', { react: { kevin: '...' } }); R.stepReactions(1); assert.ok(!k.gest);
});
check('every gesture is one the figures can draw', () => {
  const src = fs.readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
  for (const g of [...R.GESTURES, ...Object.values(R.FACE_BODY)]) assert.ok(src.includes(`case '${g}': return`), g);
  for (const kind of new Set(Object.values(R.ITEM_PROP))) assert.ok(src.includes(`case '${kind}': put(`), kind);
});

check('reactions draw no random number', () => {
  const keep = Math.random; Math.random = () => { throw new Error('Math.random called'); };
  try { settle(); stage.event('answer', 'probe', { a: 30, l: 25, b: 30, loot: true, item: 'donut', rep: { 'Kevin': 20, 'Gabi': -20 }, react: { koch: 'note' } }); R.stepReactions(3); }
  finally { Math.random = keep; }
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
