import { hooks } from '../core/hooks.js';
import { CH, PEOPLE } from './state.js';
import { puff } from './particles.js';
import { HOUSE, housePeople } from './offstage.js';
import { WALKERS } from './walkons.js';

// How the people on stage answer an answer.
//
// The game hands over what it booked for the option the player chose: the
// four numbers (m l a b), the reputation it moved, whether it gave loot. The
// stage turns them into faces: Müller first, then whoever stands near him,
// then the boss if the radar moved, then the colleagues whose standing
// changed, wherever in the house they are. A staging line may name its own
// faces (`react`); those replace the automatic ones for the people they name.
//
// A face set here ages in real time, not in the day's minutes. It is shown
// while the result stands, and the catch-up that follows the answer runs the
// day ten or twenty times faster; on the day's clock a face would be gone in
// a fifth of a second.
//
// Nothing here draws a random number: the same answer gets the same faces,
// and the simulation's stream is never touched.

// the bubbles (art/figures.js ICONS), and the faces that come without one
// (QUIET_FACES): a staging line asks for those by name, the numbers never do
export const REACT_KINDS = ['!', '?', '...', 'heart', 'anger', 'zzz', 'note', 'sweat', 'idea', 'money', 'cough', 'stink', 'sad'];
// `rep` and `char` carry the names as data_chars writes them. Both trees
// carry the same names (lint:parity holds them), so they compare like ids.
// and where each of them stands with Müller, -100 to 100, as the game last
// said (src/stage.js values): who greets him in passing (sim/noticing.js)
export const STANDING = {};
export const REP_NAMES = { 'Kevin': 'kevin', 'Chantal': 'chantal', 'Egon': 'egon', 'Dr. Wichtig': 'wichtig', 'Frau Elster': 'elster', 'Markus': 'markus', 'Gabi': 'gabi' };
export const REACT_TRIES = 8, REACT_MILD = 6, REACT_STRONG = 15, REACT_LOUD = 20, REACT_NEAR = 120, BOSS_HEARS = 260;

export const reactQueue = [];
export const reactState = { clock: 0 };
export function reactLater(s, f) { reactQueue.push({ at: reactState.clock + s, f }); }

export const onItFloor = c => !!c && c.visible && !c.off && !c.upstairs && !c.inElev;
/** The person with this stage id: on the IT floor, or wherever in the house. */
export function whereIs(id) {
  const c = CH[id];
  if (onItFloor(c)) return c;
  const p = HOUSE[id];
  if (p && p.visible) return p;
  // somebody a scene brought on for itself
  const w = WALKERS[id];
  return w?.on ? w : null;
}
export function face(c, kind, s = 2.4) {
  if (!c || !REACT_KINDS.includes(kind)) return;
  c.emote = kind; c.emoteAge = 0; c.emoteT = s; c.emoteReal = true;
}
// a person who sits stays turned to the desk; one who walks keeps walking
// the floor a figure stands on: the IT floor's people are drawn on og2
export const floorOfFigure = p => (p && CH[p.id] === p ? 'og2' : p?.floor);
export const sameFloor = (p, q) => !!p && !!q && floorOfFigure(p) === floorOfFigure(q);
/** The people who would see something happen beside this figure. */
export function bystanders(me) {
  if (CH[me.id] === me) return PEOPLE.filter(c => c !== me && onItFloor(c));
  return housePeople().filter(p => p !== me && p.visible && p.floor === me.floor);
}
export function turnTo(c, x) {
  if (c.sit || c.path?.length || c.plan?.length) return;
  if (Math.abs(x - c.x) > 2) c.dir = x > c.x ? 1 : -1;
}

/** Anybody at all within reach of him on his floor: the colleagues, the
 *  people of the house, and whoever a scene brought on for itself. */
export function someoneNear(me, r) {
  const f = floorOfFigure(me);
  return [...PEOPLE.filter(onItFloor), ...housePeople().filter(p => p.visible), ...Object.values(WALKERS).filter(w => w.on)]
    .some(c => c !== me && c.id !== me.id && c.id !== 'dog' && floorOfFigure(c) === f && Math.abs(c.x - me.x) < r);
}

/** Which of the four numbers Müller feels most, and how strongly. The boss
 *  counts a little more: it is the one that ends the day. */
export function dominant({ l = 0, a = 0, b = 0 }) {
  return [['aggroUp', a], ['aggroDown', -a * 0.8], ['lazyUp', l * 0.9], ['lazyDown', -l * 0.7], ['bossUp', b * 1.3], ['bossDown', -b]]
    .reduce((best, x) => (x[1] > best[1] ? x : best), ['none', 0]);
}
export const MUELLER_FACE = {
  aggroUp: () => 'anger',
  aggroDown: () => 'heart',
  lazyUp: () => 'zzz',
  lazyDown: () => 'sweat',
  bossUp: s => (s >= REACT_LOUD * 1.3 ? '!' : 'sweat'),
  bossDown: () => 'note'          // whistles, innocently
};
export const repFace = d => (d >= 10 ? 'heart' : d > 0 ? 'note' : d <= -10 ? 'anger' : '...');

/** The body that goes with a face. A gesture goes over the pose for as long
 *  as it lasts (art/figures.js `poseOf`) and leaves the pose itself alone, so
 *  a routine that changes the pose meanwhile finds it as it left it. Like the
 *  faces it comes out of the answer's numbers, never out of its text. */
export const GESTURES = ['kick', 'yell', 'cross', 'cheer', 'lean', 'shrug', 'thumbs', 'point', 'show',
  // on the telephone (staging/phone.js)
  'callcord', 'calldoodle', 'calldrum', 'callbrow', 'callchest', 'callclamp', 'callaway'];
/** The gesture an answer's numbers give, unless a script has them do something
 *  by now: crossed arms hid the mop, the hammer and the cake for the first
 *  seconds (what they give at once an answer's script ends, sim/acts.js). */
const feels = (c, pose, s) => { if (!hooks.actScripted?.(c)) gesture(c, pose, s); };
export function gesture(c, pose, s = 2.2, holding = null) {
  if (!c || !GESTURES.includes(pose)) return;
  c.gest = pose; c.gestT = s; c.gestProp = holding;
  if (c.gestScripted) c.gestScripted = false;
}
export const MUELLER_BODY = {
  aggroUp: s => (s >= REACT_LOUD ? 'kick' : s >= REACT_STRONG ? 'yell' : 'cross'),
  aggroDown: s => (s >= REACT_STRONG ? 'cheer' : null),
  lazyUp: s => (s >= REACT_STRONG ? 'lean' : null),          // hands behind the head
  lazyDown: () => null,
  bossUp: s => (s >= REACT_STRONG ? 'shrug' : null),         // who, me?
  bossDown: () => null
};
// the body under a face a staging line asked for, or under a moved standing
export const FACE_BODY = { heart: 'thumbs', anger: 'cross', '?': 'shrug', money: 'cheer', idea: 'point' };
export const repBody = d => (d >= 10 ? 'thumbs' : d <= -10 ? 'point' : d < 0 ? 'cross' : null);
/** What the hand holds up when an answer needs, takes or gives an item: every
 *  item of the game, by its id (bench: none is missing, each is drawn). */
export const ITEM_PROP = {
  wifi_note: 'paper', donut: 'donut', energy: 'can', secret_list: 'paper', arg_list_1: 'paper', arg_list_2: 'paper', bubble_wrap: 'wrap',
  sandwich: 'bag', chocolate: 'chocolate', admin_pw: 'paper', cable: 'cable', tape: 'tape', screw: 'screwdriver', stressball: 'ball',
  manual: 'manual', usb_stick: 'usb', fire_ext: 'extinguisher', hammer: 'hammer', zip_ties: 'ties', headphones: 'headphones',
  voodoo_doll: 'doll', orgone_accumulator: 'orgone', tie: 'tie', black_card: 'card', kevin_ram: 'ram', golden_stapler: 'stapler',
  mixtape: 'cassette', cat_pic: 'frame', master_key: 'key', scotch_bottle: 'bottle', contract: 'paper', corp_chronicles: 'folder',
  prince_letter: 'mail'
};
export const SHOW_ITEM = 1.6, KICK_ROOM = 40;

export function ownFaces(react) {
  if (!react) return {};
  return typeof react === 'string' ? { mueller: react } : react;
}

/** An event opens: the person it belongs to looks up, if she stands near. */
export function reactToOpen({ char = null } = {}) {
  const me = CH.mueller, id = REP_NAMES[char];
  if (!id || !onItFloor(me)) return;
  const c = CH[id];
  if (!onItFloor(c) || Math.abs(c.x - me.x) > REACT_NEAR) return;
  turnTo(c, me.x); face(c, '!', 1.6);
}

/** An answer is booked (or an emergency ran out). */
export function reactToAnswer({ l = 0, a = 0, b = 0, rep = null, loot = false, item = null, react = null } = {}) {
  // Müller where he is: at his desk, or in an event's scene on another floor
  const me = whereIs('mueller'), own = ownFaces(react), here = !!me;
  // Müller
  const [what, size] = dominant({ l, a, b });
  const mine = own.mueller || (size >= REACT_MILD ? MUELLER_FACE[what](size) : loot ? 'idea' : null);
  // the item first, held up; then what the numbers do to him
  const held = here ? ITEM_PROP[item] : null;
  if (held) gesture(me, 'show', SHOW_ITEM, held);
  // a kick is for furniture: with somebody within reach it is the fist
  const crowded = here && someoneNear(me, KICK_ROOM);
  const felt = own.mueller ? FACE_BODY[own.mueller] : size >= REACT_MILD ? MUELLER_BODY[what](size) : null;
  const body = felt === 'kick' && crowded ? 'yell' : felt;
  if (here && body) { if (held) reactLater(SHOW_ITEM, () => feels(me, body, 2.4)); else feels(me, body, 2.4); }
  if (here && mine) {
    face(me, mine, 2.6);
    if (!own.mueller && what === 'aggroUp' && size >= REACT_STRONG) { if (me === CH.mueller) puff(me); me.red = Math.min(1, (me.red || 0) + 0.5); }
    if (mine === 'heart' || mine === 'note' || mine === 'idea') me.jump = 0.25;
    if (size >= REACT_LOUD) hooks.offer?.(me.x, 2, null, 'mueller');
  }
  // whoever stands near him hears an outburst, or sees him put his feet up
  if (here && (a >= REACT_LOUD || l >= REACT_LOUD)) {
    const near = bystanders(me).filter(c => c.id !== 'wichtig' && c.id !== 'dog' && !own[c.id] && Math.abs(c.x - me.x) < REACT_NEAR)
      .sort((p, q) => Math.abs(p.x - me.x) - Math.abs(q.x - me.x)).slice(0, 3);
    near.forEach((c, i) => reactLater(0.35 + i * 0.15, () => { turnTo(c, me.x); face(c, a >= REACT_LOUD ? '!' : '...', 2); }));
    const dog = CH.dog;
    if (a >= REACT_LOUD && me === CH.mueller && onItFloor(dog) && !own.dog && Math.abs(dog.x - me.x) < REACT_NEAR) reactLater(0.5, () => { face(dog, '?', 1.8); dog.jump = 0.3; });
  }
  // the boss radar is a radar: he hears it on the floor, and feels it upstairs
  if (b >= 10 && !own.wichtig) reactLater(0.55, () => {
    const w = whereIs('wichtig');
    if (!w) return;
    if (sameFloor(w, me) && Math.abs(w.x - me.x) < BOSS_HEARS) { turnTo(w, me.x); face(w, b >= 25 ? 'anger' : '!', 2.4); }
    else if (b >= REACT_LOUD) face(w, '!', 2.4);
  });
  // the colleagues whose standing moved, wherever they are
  let k = 0;
  for (const [name, d] of Object.entries(rep || {})) {
    const id = REP_NAMES[name];
    if (!id || !d || own[id]) continue;
    const tries = { n: 0 };
    reactLater(0.75 + 0.25 * k++, function find() {
      const p = whereIs(id);
      // in the lift or on the stairs (a stair walk takes up to seven seconds
      // while the clock stands): the face waits until she is out
      if (!p) { if (++tries.n < REACT_TRIES) reactLater(1.5, find); return; }
      if (sameFloor(p, me)) turnTo(p, me.x);
      face(p, repFace(d), 2.6);
      // nobody points at a man who is not in the room
      const does = repBody(d);
      if (does && (does !== 'point' || sameFloor(p, me))) feels(p, does, 2.4);
      if (d >= 10) p.jump = 0.3;
    });
  }
  // the faces a staging line asked for
  let j = 0;
  for (const [id, kind] of Object.entries(own)) {
    if (id === 'mueller') continue;
    reactLater(0.4 + 0.2 * j++, () => { const p = whereIs(id); if (p) { if (sameFloor(p, me)) turnTo(p, me.x); face(p, kind, 2.6); feels(p, FACE_BODY[kind], 2.4); } });
  }
}

/** Real seconds pass: the queue plays, and the faces set here age. */
export function stepReactions(dt) {
  reactState.clock += dt;
  for (let i = reactQueue.length - 1; i >= 0; i--) if (reactQueue[i].at <= reactState.clock) reactQueue.splice(i, 1)[0].f();
  for (const c of [...PEOPLE, CH.dog, ...housePeople(), ...Object.values(WALKERS), ...(hooks.actCast?.() ?? [])]) {
    if (!c) continue;
    // on the IT floor anger leaves the skin by itself (sim/loop.js)
    if (c.red > 0 && !c.holdRed && !PEOPLE.includes(c)) c.red = Math.max(0, c.red - dt * 0.3);
    if (c.gestT > 0 && (c.gestT -= dt) <= 0) { c.gest = null; c.gestProp = null; }
    if (!c.emoteReal) continue;
    c.emoteT -= dt; c.emoteAge += dt;
    if (c.emoteT <= 0) { c.emote = null; c.emoteReal = false; }
  }
}
export function resetReactions() { reactQueue.length = 0; }
