import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { WALK_START, countStride, strideSoFar } from '../core/stride.js';
import { emote } from './life.js';
import { chars, env } from './state.js';
import { HOUSE } from './offstage.js';
import { WALKERS } from './walkons.js';
import { POSTMAN, VISITOR } from './goings.js';
import { GALA } from './gala.js';
import { MOP } from './mopping.js';
import { SCENE } from './scene.js';
import { WEATHER } from './weather.js';
import { snowLies } from './snow.js';
import { printInSnow } from './snowprints.js';
import { catIn, momentNow } from './moments.js';

// The tracks people carry into the house, in the game only (src/embed.js
// steps it with the everyday). Whoever has been on the car park in the rain
// leaves a print where a foot really comes down, in the sole of their own
// shoes: mud by the door, further in only water, and a last few damp ones out
// of the lift upstairs. Water dries; mud stays until somebody mops it, and
// that is any mop in anybody's hands, for what the picture shows a mop doing
// is done: the prints under it go, the tiles are damp for a while, and
// whoever crosses them has wet soles again.
//
// Beside the figures and never on them, like the stride (core/stride.js): no
// plan reads any of it but Egon's round with the mop (lives/egon.js), it
// draws no die and writes nothing of the world, so the recorded days never
// meet it. render/tracks.js draws it.

export const TRACK_PACE = {
  water: 26,      // game minutes a wet print takes to dry
  mud: 60,        // and mud to dry pale, down to `pale` of itself; then it stays
  pale: 0.55,
  damp: 22,       // a mopped tile
  asphalt: 40,    // the car park, after the rain has stopped
  soles: 18       // shoes that have come in and stand still
};
/** What is left on a sole after each print, and how much a print needs to be seen. */
export const MUD_LEFT = 0.87, WET_LEFT = 0.955, FAINT = 0.07;
/** What of the mud comes along to another floor. */
const BETWEEN = 0.12;
/** The car park begins where the reception's tiles end. */
export const DOORSTEP = 519;
/** Out of the snow it is water they bring in, and hardly any mud. */
const SLUSH = 0.22;
/** Soles off a mopped floor. */
const DAMP_SOLE = 0.6;
/** Farther than this in one step nobody walked: a cut put them there. */
const JUMP = 24;
/** The most prints a floor keeps, and how many lie in one spot (CELL): the
 *  fiftieth foot on the same tile leaves nothing the others have not. */
export const MOST_PRINTS = 420, IN_CELL = 2, CELL = [7, 3];

/** The sole somebody walks on (render/tracks.js SOLES); everybody else's is plain. */
export const SHOE = {
  mueller: 'sneaker', kevin: 'sneaker', lena: 'sneaker', hipster: 'sneaker', student: 'sneaker', intern: 'sneaker', junior: 'sneaker',
  egon: 'boot', carpenter: 'boot', postman: 'boot', courier: 'boot', logistics: 'boot', technician: 'boot', firefighter: 'boot', security: 'boot', nightshift: 'boot', blaschke: 'boot',
  wichtig: 'smooth', markus: 'smooth', torben: 'smooth', vicechef: 'smooth', auditor: 'smooth', consultant: 'smooth', vendor: 'smooth', kaiuwe: 'smooth', bernd: 'smooth', juergen: 'smooth', holger: 'smooth',
  chantal: 'heel', elster: 'heel', gabi: 'heel', sarah: 'heel', graete: 'heel',
  dog: 'paw', cat: 'paw'
};
/** How much of the car park comes in with them: Frau Elster wipes her shoes,
 *  the boss parks by the door, and Kevin found the puddle. */
export const CARE = { elster: 0.3, chantal: 0.55, gabi: 0.6, wichtig: 0.6, sonntag: 0.6, markus: 0.7, torben: 0.7, koch: 0.7, kevin: 1, carpenter: 1, postman: 1, logistics: 1, cat: 0.6 };
const MUDDY = 0.85;

export const TRACKS = { floors: {}, soles: new Map(), n: 0, minute: -1, rained: -Infinity, wetOut: false, bucket: null, mopped: 0 };
export function resetTracks() { Object.assign(TRACKS, { floors: {}, n: 0, minute: -1, rained: -Infinity, wetOut: false, bucket: null, mopped: 0 }); TRACKS.soles.clear(); }
onFresh(resetTracks);

/** A floor's: its prints oldest first, its mopped spots, and `redo`, which
 *  goes up whenever something already painted has changed or gone. */
const floorOf = f => (TRACKS.floors[f] ??= { prints: [], damp: [], redo: 0 });

export const waterOf = (q, time = env.time) => q.wet * Math.max(0, 1 - (time - q.at) / TRACK_PACE.water);
export const mudOf = (q, time = env.time) => q.mud * (TRACK_PACE.pale + (1 - TRACK_PACE.pale) * Math.max(0, 1 - (time - q.at) / TRACK_PACE.mud));
export const dampness = (d, time = env.time) => Math.max(0, 1 - (time - d.at) / TRACK_PACE.damp);

// ---------- the soles ----------
/** Which step of the walk they are on. It changes with the frame a foot comes
 *  down in (art/figures.js walkFrame): the near one in the even steps. */
const STEP = 8, PAWS = 5;
const stepOf = (p, shoe) => Math.floor((strideSoFar(p) + WALK_START) / (shoe === 'paw' ? PAWS : STEP));
/** How far in front of the figure's middle that foot is then, and the far one farther back. */
export const AHEAD = 3, FAR = 2;

const outdoors = (floor, x) => floor === 'roof' || (floor === 'eg' && x > DOORSTEP);
const wetGround = (floor, x) => outdoors(floor, x) && (TRACKS.wetOut || snowLies());
/** Where the foot of step `step` comes down. */
const footAt = (p, x, y, step, shoe) => ({ x: Math.round(x) + (shoe === 'paw' ? 0 : p.dir * AHEAD), y: Math.round(y) - (step % 2 === 0 ? 0 : FAR), dir: p.dir, shoe });
const mops = p => p.prop === 'mop' && (p.pose === 'mop' || p.path.length > 0);

function tread(p, key, floor) {
  if (mops(p)) { TRACKS.soles.delete(key); mopAt(p, floor); return; }
  // where the picture has them: a little aside, when somebody stands there (sim/aside.js)
  const x = p.x + (p.ax || 0), y = p.y + (p.ay || 0), shoe = SHOE[key] ?? 'plain', damp = dampAt(floor, x, y);
  let s = TRACKS.soles.get(key);
  if (wetGround(floor, x)) {
    if (!s) TRACKS.soles.set(key, s = {});
    const step = stepOf(p, shoe), white = snowLies();
    // a print of its own in the snow (sim/snowprints.js); not behind the wall, on the street
    if (white && s.floor === floor && step > s.step && Math.abs(x - s.x) <= JUMP && !p.behindWall) printInSnow(floor, footAt(p, x, y, step, shoe));
    // the roof's deck is wet and clean
    Object.assign(s, { floor, x, y, step, mud: floor === 'eg' ? (CARE[key] ?? MUDDY) * (white ? SLUSH : 1) : 0, wet: 1, at: env.time });
    return;
  }
  if (!s) {
    if (!damp) return;
    TRACKS.soles.set(key, s = { floor, x, y, step: stepOf(p, shoe), mud: 0, wet: 0, at: env.time });
  }
  if (Math.abs(x - s.x) > JUMP || (floor === s.floor && Math.abs(y - s.y) > JUMP) || env.time - s.at > TRACK_PACE.soles) { TRACKS.soles.delete(key); return; }
  // the stairs and the mat of the lift take the mud, and the worst of the water
  if (floor !== s.floor) { s.mud *= BETWEEN; s.wet *= 0.8; }
  if (damp) { s.wet = Math.max(s.wet, DAMP_SOLE); s.at = env.time; }
  const step = stepOf(p, shoe), down = step > s.step;
  Object.assign(s, { floor, x, y, step });
  // standing, or a walk begun anew, which counts from its start again
  if (!down) return;
  const q = { ...footAt(p, x, y, step, shoe), mud: s.mud, wet: s.wet, at: env.time, by: key, over: damp, n: ++TRACKS.n };
  s.mud *= MUD_LEFT; s.wet *= WET_LEFT;
  if (s.mud < FAINT && s.wet < FAINT) TRACKS.soles.delete(key);
  if (floor === 'eg' && q.x > DOORSTEP - 3) return;
  // across the patch the cleaner has just mopped his are the morning's own (sim/mopping.js)
  if (key === 'mueller' && onMopPatch(q)) return;
  lay(floorOf(floor), q);
}
const onMopPatch = ({ x, y }) => MOP.on && MOP.phase !== 'done' && x >= MOP.patch.from - MOP.beyond && x <= MOP.patch.to + 3 && Math.abs(y - MOP.patch.y) <= MOP.patch.h + 2;

const cellOf = q => Math.floor(q.x / CELL[0]) * 1000 + Math.floor(q.y / CELL[1]);
const weight = q => 2 * mudOf(q) + waterOf(q);
function lay(f, q) {
  const cell = cellOf(q), there = f.prints.filter(o => cellOf(o) === cell);
  const drop = there.length >= IN_CELL ? there.reduce((a, b) => (weight(b) < weight(a) ? b : a)) : f.prints.length >= MOST_PRINTS ? f.prints[0] : null;
  if (drop) { f.prints.splice(f.prints.indexOf(drop), 1); f.redo++; }
  f.prints.push(q);
}

// ---------- the mop ----------
/** Where a mop's head lies, in front of whoever holds it, and what it takes with it. */
export const MOP_HEAD = { ahead: 12, rx: 12, ry: 8 };
const under = (q, x, y, much = 1) => ((q.x - x) / (MOP_HEAD.rx * much)) ** 2 + ((q.y - y) / (MOP_HEAD.ry * much)) ** 2 <= 1;
function mopAt(p, floor) {
  const x = Math.round(p.x) + p.dir * MOP_HEAD.ahead, y = Math.round(p.y), f = floorOf(floor);
  if (f.prints.some(q => under(q, x, y))) { f.prints = f.prints.filter(q => !under(q, x, y)); f.redo++; }
  // the cleaner's patch by the door has a shine of its own (sim/mopping.js)
  if (p === WALKERS.cleaner && MOP.on && MOP.phase !== 'done') return;
  wetSpot(f, x, y);
}
function wetSpot(f, x, y) {
  const d = f.damp.find(o => Math.abs(o.x - x) < 6 && Math.abs(o.y - y) < 3);
  if (d) { d.at = env.time; return; }
  f.damp.push({ x, y, at: env.time }); f.redo++;
}
/** Whether the tiles there are still damp from a mop. */
export function dampAt(floor, x, y) {
  const f = TRACKS.floors[floor];
  return !!f?.damp.length && f.damp.some(d => under({ x, y }, d.x, d.y) && dampness(d) > 0.25);
}

// ---------- Egon's round with the mop (lives/egon.js) ----------
/** Behind the counter it is Gabi's floor, and he does not go there. */
const BEHIND = { eg: [380, 460, 138] };
const his = floor => { const [x0, x1, y1] = BEHIND[floor] ?? [0, 0, 0]; return (TRACKS.floors[floor]?.prints ?? []).filter(q => !(q.x > x0 && q.x < x1 && q.y < y1)); };
/** How much mud lies on a floor, in whole fresh prints. */
export const mudOn = floor => his(floor).reduce((s, q) => s + mudOf(q), 0);
/** Where to put the mop down, one stroke after the other, from the door
 *  inwards: every print that is to be seen lies under one of them. */
export function strokes(floor, most = 11) {
  let left = his(floor).filter(q => mudOf(q) > FAINT || (q.over && waterOf(q) > FAINT)).sort((a, b) => b.x - a.x);
  const out = [];
  while (left.length && out.length < most) {
    const { x, y } = left[0], at = [Math.round(x - MOP_HEAD.rx * 0.6), y];
    out.push(at);
    left = left.filter(q => !under(q, ...at, 0.95));
  }
  return out;
}
/** The steps of it, written out when he is there: others have come in since. */
export const mopUp = (floor, most) => ['do', p => { p.plan.unshift(...strokes(floor, most).flatMap(([x, y]) => [['walk', x + MOP_HEAD.ahead, y], ['face', -1], ['hands', 'mop', 'mop'], ['wait', 0.6]])); }];
/** From now on he looks who walks across it. */
export const mopped = ['do', () => { TRACKS.mopped = TRACKS.n; }];
const trodden = floor => (TRACKS.floors[floor]?.prints ?? []).filter(q => q.over && q.n > TRACKS.mopped);
export const steppedOver = floor => trodden(floor).length > 1;
/** Whoever it was notices that he is looking. */
export function caught(floor) {
  const by = trodden(floor).at(-1)?.by, p = [HOUSE[by], WALKERS[by], by === 'postman' ? POSTMAN : null].find(o => o?.visible && o.floor === floor);
  if (p && p.state === 'free') emote(p, 'sweat', 1.8);
}
/** The bucket stands there for as long as `still()` says so: a scene that takes him takes it too. */
export const bucketDown = (floor, x, y, still) => { TRACKS.bucket = { floor, x, y, still }; };
export const bucketUp = () => { TRACKS.bucket = null; };

// ---------- the house cat, in out of the rain (sim/moments.js) ----------
const CAT = { x: 0, y: 0, dir: -1, pose: 'idle', prop: null, path: [] };
function catTreads() {
  const now = momentNow();
  if (now?.[0].id !== 'cat_in') return;
  const c = catIn(now[1]), x = CAT.x, y = CAT.y;
  Object.assign(CAT, { x: c.x, y: c.y, dir: c.dir });
  if (Math.abs(c.x - x) < JUMP) countStride(CAT, x, y);
  tread(CAT, 'cat', 'eg');
  // what it shakes out of its fur
  if (c.does === 'shake') wetSpot(floorOf('eg'), c.x, c.y);
}

// ---------- a step of the simulation ----------
export function stepTracks() {
  if (GALA.on) { if (TRACKS.n) resetTracks(); return; }
  if (WEATHER.now === 'rain') TRACKS.rained = env.time;
  TRACKS.wetOut = env.time - TRACKS.rained < TRACK_PACE.asphalt;
  // the house's own, but the IT floor's have a figure of their own up there
  for (const id in HOUSE) { const p = HOUSE[id]; if (p.visible && !p.inCab && !p.onlooks && (p.extra || p.floor !== 'og2')) tread(p, id, p.floor); }
  for (const c of chars) if (c.visible && !c.inElev && !c.upstairs && !c.off && !c.onlooks) tread(c, c.id, 'og2');
  for (const id in WALKERS) { const w = WALKERS[id]; if ((w.on || w.round) && w.visible && !w.inCab && w.floor && !w.onlooks) tread(w, id, w.floor); }
  for (const p of [POSTMAN, VISITOR]) if (p.visible && p.state === 'free' && !p.inCab) tread(p, p.id, p.floor);
  // whom a script brings on (sim/acts.js): the delivery at the door
  if (SCENE.id) for (const p of hooks.actExtras?.('eg') ?? []) tread(p, `act:${p.name ?? p.id}`, 'eg');
  catTreads();
  if (TRACKS.bucket && !TRACKS.bucket.still()) bucketUp();
  const minute = Math.floor(env.time);
  if (minute === TRACKS.minute) return;
  // everything has dried a minute more
  TRACKS.minute = minute;
  for (const f of Object.values(TRACKS.floors)) {
    if (!f.prints.length && !f.damp.length) continue;
    f.prints = f.prints.filter(q => mudOf(q) > FAINT || waterOf(q) > FAINT);
    f.damp = f.damp.filter(d => dampness(d) > 0);
    f.redo++;
  }
}
