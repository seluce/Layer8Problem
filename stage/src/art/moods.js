// How people show what they feel, each in their own way.
//
// A script says that somebody cheers, curses or folds their arms, and up to
// 22.12.2026 that was one picture for everybody: two people in a scene who
// were angry at the same time shook the same fist in step (the operator's
// play test; both fold their arms in 170 scenes, both cheer in 103). Every
// such pose has several moves here now. Who is on takes the ones that suit
// them first (STYLE), the next time another one, and never the one somebody
// beside them is just doing.
//
// Drawn only, and in the game only (MOODS.on, src/embed.js): the simulation
// still says 'cheer', the recorded days never hear of it, and nothing here
// draws a die - which move it is follows from who it is, how often they have
// done it and who stands beside them.

export const MOODS = { on: false };

// A move is asked for with `s`, the seconds since it began, and `h`, whether
// something is in the near hand. It answers with where the hands go, as
// art/figures.js armsFor does (measured from the shoulder), and may add
//   hop     how many pixels the feet are off the ground
//   head    [dx, dy], where the head goes from its place
//   legs    'tap', the toe up; 'lift', the knee up (LEGS, art/sprites.js)
//   turn    true while they face the other way
//   sink    how many pixels the upper body gives way
// `up` marks a move that needs legs to stand on, `free` one that needs both
// hands: somebody who sits, or holds something, gets the others.
const osc = (s, hz) => Math.sin(s * Math.PI * 2 * hz);
const beat = (s, hz) => (s * hz) % 1;
const px = Math.round;
/** Off the ground and back, `hz` times a second. */
const hops = (s, hz, high) => px(high * Math.max(0, Math.sin(beat(s, hz) * Math.PI * 1.35)));
const DOWN = [1, 10], FAR = [0, 10], HIP = [1, 7], ELBOW_BACK = [-7, 3];

const cheers = {
  // both arms up, the one everybody had, and now they shake a little
  up: { at: s => { const d = px(osc(s, 2.2)); return { front: [10, -12 - d], elbow: [7, -3], back: [-10, -12 + d] }; } },
  // off the ground for joy
  jump: { up: true, at: s => { const hop = hops(s, 1.9, 6); return hop > 2 ? { front: [9, -14], elbow: [7, -5], back: [-9, -13], hop } : { front: [9, -4], elbow: [5, 2], back: [-7, -1], hop, sink: hop ? 0 : 1 }; } },
  // a fist, up and down again
  fist: { at: s => { const q = beat(s, 1.7); return { front: q < 0.45 ? [9, -15] : [9, -4], elbow: q < 0.45 ? [8, -6] : [6, 2], back: [5, 5], head: [0, q < 0.45 ? -1 : 0] }; } },
  // the saw: the elbow pulled in, yes, and once more
  saw: { at: s => { const q = beat(s, 1.5), k = q < 0.3 ? 1 : q < 0.55 ? 0 : 0.5; return { front: [px(8 - 5 * k), px(-6 + 8 * k)], elbow: [px(5 - 9 * k), px(1 + 3 * k)], back: FAR, head: [k === 1 ? 1 : 0, k === 1 ? 1 : 0], sink: k === 1 ? 1 : 0 }; } },
  // the arms over the head from side to side, as at a concert
  sway: { at: s => { const d = px(osc(s, 0.9) * 4); return { front: [6 + d, -18], elbow: [9, -8], back: [d - 3, -19], head: [px(d / 3), 0] }; } },
  // both hands clasped and shaken over the head: won
  clasp: { free: true, at: s => { const d = px(osc(s, 3) * 2); return { front: [2 + d, -18], elbow: [9, -9], back: [d, -18] }; } },
  // round and round on the spot
  spin: { up: true, at: s => ({ front: [11, -4], elbow: [6, -1], back: [-11, -4], turn: beat(s, 1.3) > 0.5, hop: hops(s, 2.6, 2) }) },
};
const curses = {
  // the fist, shaken: the one everybody had
  fist: { at: s => ({ front: [9, -9 + px(osc(s, 2.9) * 2)], elbow: [7, 0], back: [5, 5] }) },
  // both arms thrown up, and down again
  arms: { free: true, at: s => (beat(s, 1.25) < 0.45 ? { front: [11, -10], elbow: [7, -2], back: [-11, -10] } : { front: [10, 3], elbow: [5, 5], back: [-8, 4], head: [1, 1] }) },
  // the finger, stabbed at whoever is meant
  stab: { at: s => { const q = beat(s, 2.4); return { front: q < 0.45 ? [11, -4] : [8, -3], elbow: q < 0.45 ? null : [5, 2], back: [5, 5], head: [q < 0.45 ? 1 : 0, 0] }; } },
  // a foot stamped, both fists down
  stamp: { up: true, at: s => { const q = beat(s, 1.6); return { front: [5, 8], elbow: [0, 5], back: [-6, 7], legs: q < 0.4 ? 'lift' : null, sink: q >= 0.4 && q < 0.6 ? 1 : 0, head: [1, q >= 0.4 && q < 0.6 ? 1 : 0] }; } },
  // tearing one's hair
  hair: { free: true, at: s => { const d = px(osc(s, 4.5) * 0.7); return { front: [6 + d, -14], elbow: [10, -6], back: [-9 + d, -13], head: [d, 0] }; } },
  // the hand comes down on what is not there
  chop: { at: s => { const q = beat(s, 1.8); return { front: q < 0.5 ? [9, -11] : [11, 3], elbow: q < 0.5 ? [7, -2] : [5, 2], back: [6, 3], head: [0, q < 0.5 ? 0 : 1] }; } },
};
// folded over the chest, the near elbow back: the hand held out in front of
// them that the recorded pages have looks like an offer
const FOLDED = { front: [5, 2], elbow: [-3, 3], back: [7, 3] };
const crossed = {
  still: { at: () => ({ ...FOLDED }) },
  // and a foot that taps
  tap: { up: true, at: s => ({ ...FOLDED, legs: beat(s, 2.3) < 0.45 ? 'tap' : null }) },
  // no, no
  shake: { at: s => ({ ...FOLDED, head: [beat(s, 3) < 1 ? px(osc(s, 1.1) * 1.2) : 0, 0] }) },
  // the hands on the hips
  hips: { at: s => ({ front: HIP, elbow: ELBOW_BACK, back: null, head: [0, beat(s, 0.4) < 0.2 ? -1 : 0] }) },
  // the chin up: not with me
  huff: { at: s => ({ ...FOLDED, head: [-1, -1], sink: beat(s, 0.45) < 0.4 ? -1 : 0 }) },
};
const thumbs = {
  one: { prop: 'thumb', at: () => ({ front: [6, -1], back: FAR }) },
  // held out at arm's length, and shaken: a lot of thumb
  out: { prop: 'thumb', at: s => ({ front: [10, -5 + (s < 0.9 ? px(osc(s, 3)) : 0)], back: FAR }) },
  // with a nod
  nod: { prop: 'thumb', at: s => ({ front: [7, -3], back: HIP, head: [0, s < 1.6 && beat(s, 1.8) < 0.5 ? 1 : 0] }) },
  // up beside the ear, with a wink of the whole body
  high: { prop: 'thumb', at: s => ({ front: [8, -10], elbow: [7, -1], back: FAR, hop: s < 0.25 ? 1 : 0 }) },
};
const nods = {
  hand: { at: s => ({ front: [6, 1], back: FAR, head: [0, osc(s, 1.05) > 0 ? 1 : 0] }) },
  behind: { free: true, at: s => ({ front: [-5, 7], back: [-4, 7], head: [0, osc(s, 0.9) > 0 ? 1 : 0] }) },
  chin: { free: true, at: s => ({ front: [7, -3], elbow: [5, 3], back: [5, 3], head: [0, osc(s, 0.75) > 0.3 ? 1 : 0] }) },
  // from the back down, twice: yes, yes, of course
  deep: { at: s => { const k = beat(s, 0.9) < 0.45 ? 1 : 0; return { front: [5, 3], back: HIP, head: [k, 2 * k], sink: k }; } },
  // what is in the hand lifted a little with every nod: to that
  lift: { at: s => { const k = beat(s, 1.1) < 0.4 ? 1 : 0; return { front: [7, -1 - 2 * k], elbow: [6, 2 - k], back: HIP, head: [0, k] }; } },
  // the head to the one side and the other: if you say so
  tilt: { at: s => { const k = osc(s, 0.7) > 0 ? 1 : -1; return { front: [5, 4], back: [-3, 6], head: [k, k > 0 ? 1 : 0] }; } },
  // the head alone, and slowly: I have heard it
  slow: { at: s => ({ front: [4, 6], back: [5, 7], head: [osc(s, 0.6) > 0 ? 1 : 0, osc(s, 0.6) > 0 ? 1 : 0] }) },
};
const points = {
  out: { at: () => ({ front: [11, -2], back: FAR }) },
  jab: { at: s => ({ front: s < 1.4 && beat(s, 2.2) > 0.5 ? [9, -2] : [12, -3], back: FAR }) },
  hip: { at: () => ({ front: [11, -4], elbow: [6, 0], back: HIP }) },
};
const shrugs = {
  both: { at: s => ({ front: [8, -3], elbow: [4, 3], back: [-8, -3], head: [0, s < 0.5 ? 1 : 0] }) },
  high: { at: s => { const k = s < 1.1 ? 1 : 0; return { front: [10, -2 - 4 * k], elbow: [5, 2], back: [-10, -2 - 4 * k], head: [1, k], sink: -k }; } },
  one: { at: s => ({ front: [9, s < 0.9 ? -4 : -1], elbow: [4, 4], back: FAR, head: [-1, 0] }) },
};
const claps = {
  chest: { at: s => { const b = osc(s, 2.1) > 0 ? 0 : 3; return { front: [8, -4 - b], elbow: [5, 1], back: [8, -3 + b] }; } },
  high: { at: s => { const b = osc(s, 1.7) > 0 ? 0 : 3; return { front: [4 + b, -17], elbow: [9, -8], back: [1 - b, -18] }; } },
  // slowly. Very slowly
  slow: { at: s => { const b = beat(s, 0.8) < 0.35 ? 0 : 4; return { front: [8, -1 - b], elbow: [5, 3], back: [8, b] }; } },
};
const shivers = {
  arms: { at: s => { const b = px(osc(s, 3.8)); return { front: [6 + b, 2], back: [5 - b, 4] }; } },
  // small, with the elbows in
  small: { at: s => { const b = osc(s, 5) > 0 ? 1 : 0; return { front: [5, 5 - b], elbow: [0, 5], back: [5, 4 + b], head: [0, 1], sink: 1 }; } },
  // from one side to the other
  rock: { at: s => { const b = px(osc(s, 0.8) * 1.3); return { front: [6, 4], back: [4, 3], head: [b, 0], sink: b > 0 ? 1 : 0 }; } },
  // the nails, bitten
  nails: { free: true, at: s => { const b = osc(s, 4) > 0 ? 1 : 0; return { front: [7, -4 + b], elbow: [5, 3], back: [7, -3 - b], head: [b, 0] }; } },
  knees: { up: true, at: s => { const b = px(osc(s, 4.2)); return { front: [6, 2], back: [5, 4], legs: b > 0 ? 'tap' : null, head: [b, 0], sink: 1 }; } },
};
const scratches = {
  head: { at: s => ({ front: [3 + px(osc(s, 1.4)), -14], elbow: [7, -6], back: FAR }) },
  chin: { at: s => ({ front: [7, -4 + px(osc(s, 1.3) * 0.7)], elbow: [5, 3], back: [5, 4] }) },
  neck: { at: s => ({ front: [-7, -6 + px(osc(s, 1.6) * 0.8)], elbow: [-7, 1], back: FAR, head: [1, 1] }) },
};
// what the hands do while the face is a sad one and nothing else is asked of them
const sads = {
  hang: { at: s => ({ front: [3, 10], back: [2, 10], head: [1, 2], sink: beat(s, 0.35) < 0.3 ? 0 : 1 }) },
  face: { free: true, at: s => ({ front: [7, -6], elbow: [6, 1], back: [4, 5], head: [1, beat(s, 0.5) < 0.4 ? 2 : 1] }) },
  hold: { free: true, at: s => ({ front: [5, 2], back: [4, 1], head: [1, 1], sink: beat(s, 0.3) < 0.25 ? 0 : 1 }) },
  neck: { free: true, at: s => ({ front: [-7, -6], elbow: [-7, 1], back: FAR, head: [1, 2 - (beat(s, 0.5) < 0.2 ? 1 : 0)] }) },
};
// ---------- under a bubble, for whoever only stands or sits there ----------
const angers = {
  hips: { at: s => ({ front: HIP, elbow: ELBOW_BACK, back: null, head: [1, 0], legs: beat(s, 2) < 0.4 ? 'tap' : null }) },
  fists: { at: s => { const b = px(osc(s, 3.2) * 0.8); return { front: [5, 8 + b], elbow: [0, 5], back: [-6, 7 - b], head: [1, 0] }; } },
  palm: { free: true, at: s => ({ front: [8, -8], elbow: [7, 0], back: HIP, head: [s < 0.4 ? 1 : 0, 1] }) },
  arms: { free: true, at: s => (s < 0.7 ? { front: [11, -8], elbow: [7, -1], back: [-11, -8] } : FOLDED) },
};
const joys = {
  toes: { up: true, at: s => ({ front: [5, 1], back: [5, 2], hop: s < 1.8 ? hops(s, 2.4, 2) : 0 }) },
  hands: { free: true, at: s => ({ front: [7, -3], elbow: [5, 3], back: [7, -3], head: [0, s < 1.2 && beat(s, 2) < 0.5 ? -1 : 0] }) },
  heart: { free: true, at: () => ({ front: [4, -1], elbow: [3, 4], back: FAR, head: [-1, 0] }) },
  fist: { at: s => ({ front: s < 0.9 && beat(s, 2.6) < 0.5 ? [6, -6] : [6, -3], elbow: [5, 2], back: FAR }) },
};
const starts = {
  hands: { free: true, at: s => (s < 0.9 ? { front: [10, -7], elbow: [6, 1], back: [-9, -7], hop: s < 0.16 ? 2 : 0, head: [-1, 0] } : { front: [5, 4], back: FAR }) },
  mouth: { free: true, at: s => ({ front: s < 1.3 ? [7, -4] : [5, 4], elbow: s < 1.3 ? [5, 3] : null, back: FAR, head: [s < 0.2 ? -1 : 0, s < 0.2 ? -1 : 0] }) },
  back: { up: true, at: s => ({ front: DOWN, back: s < 0.8 ? [-4, 8] : FAR, hop: s < 0.2 ? 2 : 0, head: [s < 0.8 ? -1 : 0, 0] }) },
};
const doubts = {
  chin: scratches.chin, head: scratches.head,
  tilt: { at: s => ({ front: HIP, elbow: ELBOW_BACK, back: FAR, head: [beat(s, 0.5) < 0.5 ? 1 : 0, beat(s, 0.5) < 0.5 ? 0 : -1] }) },
};
const fedUp = {
  roll: { at: s => ({ front: DOWN, back: FAR, head: s < 0.5 ? [-1, -1] : s < 1 ? [0, -1] : [1, 1], sink: s > 1 ? 1 : 0 }) },
  palm: angers.palm,
  hips: crossed.hips,
};
const sweats = {
  brow: { at: s => ({ front: [5 + px(osc(s, 1.2) * 2), -12], elbow: [8, -4], back: FAR }) },
  collar: { free: true, at: s => ({ front: [5, -1 + (beat(s, 2.4) < 0.5 ? 1 : 0)], elbow: [4, 4], back: FAR, head: [0, -1] }) },
  hands: { free: true, at: s => { const b = osc(s, 2.2) > 0 ? 1 : 0; return { front: [7, 2 + b], back: [6, 3 - b] }; } },
};

const coughs = {
  fist: { free: true, at: s => ({ front: [7, -4], elbow: [5, 3], back: FAR, head: beat(s, 1.6) < 0.3 ? [1, 1] : [0, 0] }) },
  elbow: { free: true, at: s => ({ front: [2, -5], elbow: [8, -3], back: [4, 5], head: beat(s, 1.6) < 0.3 ? [2, 1] : [1, 0] }) },
  chest: { free: true, at: s => ({ front: [4, 0], elbow: [3, 4], back: [6, 6], head: beat(s, 1.6) < 0.3 ? [1, 2] : [0, 0], sink: beat(s, 1.6) < 0.3 ? 1 : 0 }) },
};
const stinks = {
  nose: { free: true, at: () => ({ front: [7, -6], elbow: [6, 1], back: FAR, head: [-1, 0] }) },
  fan: { free: true, at: s => ({ front: [9, -5 + px(osc(s, 3.2) * 3)], elbow: [6, 0], back: HIP, head: [-1, 0] }) },
  away: { free: true, at: s => ({ front: [10, -4 + px(osc(s, 2) * 1)], elbow: [5, 1], back: [-6, 2], head: [-2, 0] }) },
};

/** The moves of a pose, by what the simulation calls it. */
export const POSE_MOVES = { cheer: cheers, yell: curses, cross: crossed, thumbs, nod: nods, point: points, shrug: shrugs, clap: claps, shiver: shivers, scratch: scratches };
/** And of a bubble or a mood, over somebody whose hands have nothing to do. */
export const MOOD_MOVES = { anger: angers, heart: joys, money: joys, idea: joys, '!': starts, '?': doubts, '...': fedUp, sweat: sweats, sad: sads, cough: coughs, stink: stinks };
/** The poses that are nothing in particular: only over these does a mood move the hands. */
export const AT_EASE = new Set(['idle', 'look']);

/** What suits whom, the first of it first; what is not named comes after, in
 *  the table's order. The house's people by id, the guests by a turn of it. */
export const STYLE = {
  mueller: { cheer: ['saw', 'fist', 'up'], yell: ['hair', 'arms', 'fist'], cross: ['hips', 'still', 'shake'], thumbs: ['one', 'nod'], sad: ['face', 'hang'], anger: ['palm', 'arms'], heart: ['fist'], '...': ['roll', 'palm'], sweat: ['brow'] },
  kevin: { cheer: ['jump', 'spin', 'clasp'], yell: ['arms', 'stamp'], cross: ['tap', 'huff'], thumbs: ['out', 'high'], shrug: ['high'], sad: ['hang', 'neck'], anger: ['fists'], heart: ['toes'], '!': ['back', 'hands'], '?': ['head'], scratch: ['head'] },
  chantal: { cheer: ['sway', 'spin', 'jump'], yell: ['stab', 'stamp'], cross: ['huff', 'hips', 'tap'], thumbs: ['high'], clap: ['high'], sad: ['hold', 'face'], anger: ['hips'], heart: ['hands', 'heart'], '!': ['mouth'], '?': ['tilt'], '...': ['hips'] },
  elster: { cheer: ['clasp', 'fist'], yell: ['stab', 'chop'], cross: ['still', 'tap', 'shake'], thumbs: ['nod'], nod: ['hand', 'chin'], clap: ['slow'], sad: ['hold'], anger: ['hips'], heart: ['heart'], '!': ['mouth'], '?': ['chin'], point: ['jab'] },
  markus: { cheer: ['fist', 'saw', 'up'], yell: ['chop', 'arms'], cross: ['shake', 'hips'], thumbs: ['out', 'one'], shrug: ['both', 'one'], sad: ['neck'], anger: ['arms'], heart: ['fist'], sweat: ['collar'], point: ['hip'] },
  wichtig: { cheer: ['up', 'saw', 'clasp'], yell: ['chop', 'stab', 'stamp'], cross: ['huff', 'still'], thumbs: ['high', 'out'], nod: ['behind'], clap: ['chest'], sad: ['hang'], anger: ['fists', 'hips'], heart: ['heart', 'hands'], '?': ['chin'], point: ['hip', 'out'] },
  egon: { cheer: ['fist', 'up'], yell: ['fist', 'chop'], cross: ['still', 'shake', 'hips'], thumbs: ['one'], nod: ['behind', 'hand'], shrug: ['one'], sad: ['neck', 'hang'], anger: ['fists'], heart: ['fist'], '?': ['head'], '...': ['roll'], sweat: ['brow'] },
  gabi: { cheer: ['jump', 'sway', 'clasp'], yell: ['stamp', 'arms'], cross: ['hips', 'tap'], thumbs: ['nod', 'one'], clap: ['high', 'chest'], sad: ['face', 'hold'], anger: ['hips', 'palm'], heart: ['hands', 'toes'], '!': ['hands', 'mouth'], '?': ['tilt'], sweat: ['hands'] },
};
export const ORDER = new Map();
/** The moves of `kind` in the order `id` takes them. */
export function orderOf(id, kind, table) {
  const key = `${id}:${kind}`;
  let list = ORDER.get(key);
  if (!list) {
    const all = Object.keys(table), own = STYLE[id]?.[kind] ?? [];
    let turn = 0;
    if (!own.length) { for (const ch of key) turn = (turn * 31 + ch.charCodeAt(0)) >>> 0; turn %= all.length; }
    const rest = [...all.slice(turn), ...all.slice(0, turn)].filter(n => !own.includes(n));
    ORDER.set(key, list = [...own, ...rest]);
  }
  return list;
}

// ---------- who is doing what ----------
// By figure: which move and since when. `seen` is when they were last drawn:
// whoever has not been for half a second has been away, and begins anew.
let doing = new Map();
/** How often who has done what, by look: the next time it is the next move,
 *  the next morning too. */
export const DONE = new Map();
export const NEAR = 170;
const GONE = 0.5;
// the IT floor's own figures carry no floor (sim/life.js)
const floorOf = c => c.floor ?? 'og2';
// told that a move is under way already: how far into it they begin
const LATE = 0.45;
export function resetMoves() { doing = new Map(); }
/** Everybody making a move and which: `[figure, { kind, name, move, since, seen, x, floor }]`. */
export const movesNow = () => [...doing].filter(([, d]) => d.move);
/** Which move `c` makes at draw time `t`: `{ kind, name, s, move }`, or null.
 *  `pose` is what the hands are asked to do (art/figures.js poseOf), `mood`
 *  the bubble or the scene's mood, `held` what is in the hand. A copy made
 *  or made up for the drawing (in the cabin, behind a pane) says in `self`
 *  whose it is, or it would be somebody new in every frame; one in a mirror
 *  says `mirrored` as well. */
export function moveOf(c, t, { pose, mood, held, sits }) {
  if (!MOODS.on || !c.id) return null;
  const who = c.self ?? c, table = POSE_MOVES[pose], under = !table && AT_EASE.has(pose) ? MOOD_MOVES[mood] : null, kinds = table || under, kind = table ? pose : mood;
  let d = doing.get(who);
  // a mirror shows what somebody does and has no say in it: it leaves out the
  // bubble, and asked for itself it ended the move in every picture
  if (c.mirrored) return d?.move && Math.abs(t - d.seen) < GONE ? { kind: d.kind, name: d.name, s: t - d.since, move: d.move } : null;
  if (!kinds) { if (d) d.kind = d.move = null; return null; }
  // a new bubble of the same kind is a new move; `emoteAge` starts over with it
  const again = under && d && c.emote === mood && (c.emoteAge ?? 0) + 0.2 < d.age;
  if (!d) doing.set(who, d = {});
  // on another floor other people stand beside them (a cut in the middle of it)
  if (d.kind !== kind || t - d.seen > GONE || t < d.since || again || d.floor !== floorOf(c)) {
    const fits = n => !(sits && kinds[n].up) && !(held && kinds[n].free);
    const list = orderOf(c.id, kind, kinds).filter(fits), key = `${c.id}:${kind}`, n = DONE.get(key) ?? 0;
    DONE.set(key, n + 1);
    // how far off the nearest one is who does it already
    const off = new Map(), many = new Map();
    for (const [q, o] of doing) if (q !== who && o.move && Math.abs(t - o.seen) < GONE && o.floor === floorOf(c) && Math.abs(o.x - c.x) < NEAR) { off.set(o.move, Math.min(off.get(o.move) ?? NEAR, Math.abs(o.x - c.x))); many.set(o.move, (many.get(o.move) ?? 0) + 1); }
    // round from their own turn, past what somebody beside them is doing. In a
    // crowd with more people than moves it is the one done farthest off, and
    // not in step with it
    const turns = list.map((_, i) => list[(n + i) % list.length]), far = q => off.get(kinds[q]) ?? Infinity;
    const name = turns.reduce((best, q) => (far(q) > far(best) ? q : best));
    Object.assign(d, { kind, name, move: kinds[name], since: t - LATE * (many.get(kinds[name]) ?? 0) });
  }
  Object.assign(d, { seen: t, age: c.emoteAge ?? 0, x: c.x, floor: floorOf(c) });
  return { kind, name: d.name, s: t - d.since, move: d.move };
}
