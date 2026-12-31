import { hooks } from '../core/hooks.js';
import { rng } from '../core/util.js';
import { CH, HELD } from './state.js';
import { isSet, roomAt } from './places.js';
import { WW } from './world.js';
import { blocksOn, inBlock } from './ways.js';
import { guestsAside } from './guests.js';
import { HOUSE, onStream, stepHousePerson } from './offstage.js';
import { WALKERS, WALKONS } from './walkons.js';
import { GALA } from './gala.js';
import { SCENE, STAND_AT, clampX, holdInScene, makeRoom } from './scene.js';
import { face, floorOfFigure, gesture, whereIs } from './reactions.js';
import { STAGE_ACTS } from '../staging/acts.js';
import { DISPLAYS } from '../staging/displays.js';
import { COMES, HOW, comers } from '../staging/comes.js';
import { AT_DESK_ONLY, OFF_THE_EAR, PHONE_WAYS, waysOf } from '../staging/phone.js';
import { FLEES, FLIGHT, TOOK } from '../staging/acts-excuses.js';
import { ALONG, HANDED, HELPS, LAID, PEACE, STAGE_FAVOURS } from '../staging/acts-favours.js';

// A scene that is played and not only set (the play test of 15.12.2026:
// "what the text describes should really happen").
//
// Opening an event puts Müller and the cast at its place (sim/scene.js).
// From there on this module has them act, in the seconds the player reads:
//
//   a line of STAGE_ACTS  what this event's text says happens: who walks
//                 where, what drives in, what shakes (src/staging/acts.js)
//   everybody else        who stands together talks in turns, with their
//                 hands; on the telephone one speaks and the other listens;
//                 whoever is alone looks about, paces, leans back
//
// Only the game plays: ACTS.on is src/embed.js's. Its dice are its own, the
// scene's people are held by the scene already, so neither the day's record
// nor the house's plans ever see any of it.

export const ACTS = { on: false };
export const ACT = { id: null, t: 0, row: null, players: [], talk: null, things: [], extras: [], seats: [], dressed: [], shots: [], shot: null, shake: 0, after: 0, shows: {}, shown: 0, waits: null, flight: null, cross: null, dark: null, darkAt: 0, outAt: 0 };
let dice = rng(0xac75);
const actSpell = (a, b) => a + dice() * (b - a);
const actPick = a => a[Math.floor(dice() * a.length)];

// ---------- who plays ----------
/** Somebody in the scene: their figure, where the scene put them, and, for
 *  the simulation's and the house's people, the entry that holds them there. */
function player(id, p, e, floor) {
  const s = e?.spot ?? p;
  return { id, p, e, floor, home: { x: s.x, y: s.y, dir: p.dir, sit: !!p.sit, pose: p.pose, prop: p.prop ?? null, speed: p.speed }, talkT: 0, wait: 0, walking: false, steps: null, i: 0, next: actSpell(1.5, 5),
    // on the line, or seen in the corner of the picture: not in the room
    away: false };
}
function gather() {
  const all = [];
  for (const e of SCENE.people) all.push(player(e.id, e.where === 'it' ? CH[e.id] : HOUSE[e.id], e, e.floor));
  for (const w of Object.values(WALKERS)) if (w.on) all.push(player(w.walkOn, w, null, w.floor));
  const me = all.find(a => a.id === 'mueller');
  for (const a of all) { a.away = !me || a.floor !== me.floor || Math.abs(a.home.x - me.home.x) > 130; a.calls = !!a.e?.spot.talk || (a.away && (a.home.pose === 'call' || a.home.pose === 'phone')); a.p.talk = 0; }
  return all;
}
/** An extra a line brings in for itself: the men with the drills. */
const extra = ([id, x]) => ({ id: x.look || id, name: id, floor: x.floor, x: x.x, y: x.y, dir: x.dir ?? 1, pose: x.pose || 'idle', prop: x.prop ?? null, path: [], plan: [], walkT: 0, blink: 0, blinkAt: 2, red: 0, bob: 0, lift: 0, sit: !!(x.sit || x.ground), ground: x.ground || false, visible: !x.hidden, shades: x.look === 'dj' || x.look === 'hotelguest',
  emote: null, emoteT: 0, emoteAge: 1, emoteReal: false, talk: 0, wait: 0, speed: x.speed ?? 26, state: 'scene', inCab: false, claims: x.rings || x.owns || x.sit ? { x: x.x, y: x.y } : null });

// ---------- the steps of a line ----------
// Every step is a word and its numbers, so that a line can be read:
//   ['go', dx, dy]       walk, measured from where the scene put them
//   ['to', x, y]         walk to a spot of their floor
//   ['put', dx, dy]      be there at once (before the cut has shown them)
//   ['glide', dx]        to there without turning or lifting a foot
//   ['lift', n]          up on something, `n` pixels over the floor they stand at
//   ['roll', dx]         the same sitting, on the castors of their chair (a `seat` that is `under` them)
//   ['home']             back to it, and as they stood or sat there
//   ['face', 1 | -1 | id]   ['sit']   ['ground']  on the floor   ['stand']   ['hide']   ['show']
//   ['pose', pose, prop] what the hands do from now on
//   ['gest', pose, s]    the same for a moment, over the pose
//   ['speed', n]         how fast they walk from now on (26 is a stroll)
//   ['say', s]           ['emote', kind, s]   ['wait', s]
//   ['wear', kind]       headphones, soot, ... (render/marks.js WEARS), until the scene goes
//   ['again']            from the first step on, or from ['loop'] if the line has
//                        one: whoever walks in, sits down and stays sits down once
const find = id => ACT.players.find(a => a.id === id);
function actWalk(a, x, y) {
  const p = a.p;
  // out of the picture is meant: the drive past the car park goes on to its edge
  if (!(a.floor === 'eg' && x > WW)) x = clampX(x, a.floor);
  if (Math.abs(p.x - x) < 1 && Math.abs(p.y - y) < 1) return;
  if (a.e) { a.e.spot.sit = false; a.e.walks = true; }
  Object.assign(p, { sit: false, ground: false, path: [{ x, y }] });
  if (p.pose === 'type' || p.pose === 'lean') p.pose = 'idle';
  a.walking = true;
}
function settle(a) {
  a.walking = false;
  if (a.e) { a.e.walks = false; a.e.spot.x = a.p.x; a.e.spot.y = a.p.y; }
}
const sitDown = (a, sit, ground = false) => { a.p.sit = sit; a.p.ground = ground; if (a.e) a.e.spot.sit = sit; };
const turn = (a, v) => { const to = typeof v === 'string' ? find(v)?.p.x : null; a.p.dir = to === null || to === undefined ? (typeof v === 'number' ? v : a.p.dir) : to >= a.p.x ? 1 : -1; const p = a.p; if (p.sit && a.home.sit && p.pose === 'type' && p.dir !== a.home.dir) p.pose = 'idle'; };
function speak(a, s) { a.talkT = s; a.p.talk = s; if (OFF_THE_EAR.includes(a.p.gest)) a.p.gestT = Math.min(a.p.gestT, 0.01); }
/** Whoever hangs up or takes something else in hand is done with the telephone's manners. */
const offPhone = p => { if (p.gestT > 0 && p.gest?.startsWith('call')) Object.assign(p, { gest: null, gestT: 0, gestProp: null }); };
function play(a, [k, u, v, w]) {
  const p = a.p;
  switch (k) {
    case 'go': actWalk(a, a.home.x + u, a.home.y + (v || 0)); break;
    case 'to': actWalk(a, u, v); break;
    // on all fours or bent double, a glide is getting along like that
    case 'glide': a.glide = clampX(a.home.x + u, a.floor); if (p.ground !== 'crawl' && p.ground !== 'bent') sitDown(a, false); break;
    case 'lift': p.lift = p.liftT = u; a.up = true; break;
    case 'roll': a.glide = clampX(a.home.x + u, a.floor); break;
    case 'put': p.x = clampX(a.home.x + u, a.floor); p.y = a.home.y + (v || 0); settle(a); break;
    case 'home': if (Math.abs(p.x - a.home.x) > 1 || Math.abs(p.y - a.home.y) > 1) { a.i--; actWalk(a, a.home.x, a.home.y); break; } p.dir = a.home.dir; p.pose = a.home.pose; p.prop = a.home.prop; p.shows = null; sitDown(a, a.home.sit); break;
    case 'face': turn(a, u); break;
    case 'sit': case 'ground': sitDown(a, true, k === 'ground'); break;
    // down on the floor in the way the text has it (art/figures.js LOWS)
    case 'huddle': case 'crouch': case 'kneel': case 'knees': case 'crawl': case 'bent': case 'lie': case 'feetup': sitDown(a, true, k); break;
    case 'stand': sitDown(a, false); if (p.pose === 'type' || p.pose === 'lean') p.pose = 'idle'; break;
    case 'hide': case 'show': p.visible = k === 'show'; if (a.e) a.e.hidden = k === 'hide'; break;
    // whoever types at their desk has turned back to it
    case 'pose': offPhone(p); if (u === 'type' && p.sit && a.home.sit) p.dir = a.home.dir; p.pose = u; if (v !== undefined) p.prop = v; p.shows = v ?? null; break;
    case 'gest': gesture(p, u, v ?? 2, w ?? null); p.gestScripted = true; break;
    case 'speed': p.speed = u; break;
    case 'wear': p.donned = u || null; if (a.extra) p.gait = u === 'bent' ? u : null; break;
    case 'say': speak(a, u); a.wait = u; break;
    case 'emote': face(p, u, v ?? 2.2); break;
    case 'wait': a.wait = u * actSpell(0.9, 1.1); break;
    // where it began is not where it goes on from
    case 'again': { const from = a.steps.findIndex(s => s[0] === 'loop'); a.i = from >= 0 ? from + 1 : a.steps[0][0] === 'put' ? 1 : 0; break; }
    default: break;
  }
}
/** A foot over the ground that does not walk: the moonwalk. */
function slide(a, dt) {
  const d = a.glide - a.p.x, by = Math.min(Math.abs(d), a.p.speed * dt) * Math.sign(d);
  a.p.x += by; if (a.e) a.e.spot.x = a.p.x;
  if (Math.abs(d) < 0.5) a.glide = null;
}
/** The next steps of a line, until one takes time. */
function playOn(a) {
  for (let n = 0; n < 12 && a.steps && !a.walking && a.wait <= 0 && a.glide == null; n++) {
    const st = a.steps[a.i++];
    if (!st) { a.steps = null; a.next = actSpell(1.5, 4); return; }
    play(a, st);
  }
}

// ---------- without a line: what people do who stand together, or alone ----------
/** Whose hands are free: nobody on a telephone waves with it, and who is
 *  said to be sad, asleep or at something keeps to that. */
const mayFidget = a => !a.steps && !a.walking && a.p.visible && !a.p.mood && a.p.pose !== 'sleep';
const handsFree = a => mayFidget(a) && ['idle', 'type', 'look', 'cross'].includes(a.p.pose) && !(a.p.gestT > 0);
/** Standing ground beside them, in the same room and out of everybody's way. */
function roomFor(a, x) {
  if (x !== clampX(x, a.floor) || roomAt(a.floor, x) !== roomAt(a.floor, a.home.x)) return false;
  for (let q = Math.min(x, a.p.x); q <= Math.max(x, a.p.x); q += 4) if (blocksOn(a.floor).some(b => inBlock(b, q, a.home.y))) return false;
  return !ACT.players.some(o => o !== a && o.floor === a.floor && Math.abs(o.p.x - x) < 15) && !ACT.things.some(th => th.floor === a.floor && (th.keep ? Math.abs(th.x - x) < th.keep : onTheFloor(th) && x > th.x - 9 && x < th.x + (th.w ?? 14) + 9));
}
/** A thing whose foot stands where people do, and is no puddle or light. */
const onTheFloor = th => (th.depth ?? th.y) >= 121 && (th.depth ?? th.y) < 170 && th.y >= 118;
const NARROW = new Set(Object.keys(STAND_AT));

/** Talking: one at a time, the others listen. */
function converse(dt) {
  const t = ACT.talk;
  if (!t) return;
  t.left -= dt;
  if (t.left > 0) return;
  if (t.who) { t.who = null; t.left = actSpell(0.4, 1.4); return; }
  const here = t.among.map(find).filter(a => a && a.p.visible && !a.steps && a.p.pose !== 'sleep');
  // a voice nobody sees on the other end: he says his piece, and listens
  if (t.unseen && here.length) { if (t.last) { t.last = null; t.left = actSpell(2, 5); } else { t.who = t.last = 'mueller'; t.left = actSpell(1, 2.6); speak(here[0], t.left); } return; }
  if (here.length < 2) { t.left = 1; return; }
  // whoever is on the stage beside him has more to say than Müller
  const order = here.filter(a => a.id !== t.last), a = order.length > 1 ? actPick([...order, ...order.filter(o => o.id !== 'mueller')]) : order[0];
  t.who = t.last = a.id;
  t.left = a.id === 'mueller' ? actSpell(0.9, 2.4) : actSpell(1.8, 4.5);
  speak(a, t.left);
  if (handsFree(a) && !a.p.sit && dice() < 0.5) gesture(a.p, actPick(['point', 'shrug', 'show', 'cross']), Math.min(t.left, actSpell(1, 2)));
  for (const o of here) if (o !== a && !o.p.sit && !o.walking && o.floor === a.floor && !o.away === !a.away) turn(o, a.id);
}
/** Through a call: the cord, the pad, the brow (staging/phone.js), never the
 *  same twice running, and nothing in between now and then. */
function onThePhone(a) {
  const p = a.p, ways = (a.id === 'mueller' ? waysOf(ACT.id) : PHONE_WAYS.any).filter(w => w !== a.way && (hooks.atDesk?.(p) || !AT_DESK_ONLY.includes(w)));
  const secs = actSpell(3, 6);
  a.next = secs + actSpell(1.5, 5);
  if (!ways.length || ACT.talk?.who === a.id) { a.next = 1.2; return; }
  gesture(p, a.way = actPick(ways), secs);
}
/** In between: somebody shifts their feet, looks away, leans back. */
function fidget(a) {
  if (a.p.pose === 'call' && mayFidget(a) && !(a.p.gestT > 0)) { onThePhone(a); return; }
  const p = a.p, alone = !ACT.talk?.among.includes(a.id);
  a.next = actSpell(2.5, 7);
  if (!handsFree(a) || ACT.talk?.who === a.id) return;
  if (p.sit) {
    if (p.pose === 'type') a.steps = actPick([[['pose', 'idle'], ['wait', actSpell(1, 2.4)], ['pose', 'type']], [['pose', 'lean'], ['wait', actSpell(2, 4)], ['pose', 'type']], [['pose', 'idle'], ['wait', 0.6], ['pose', 'type']]]);
    else if (p.pose === 'idle') a.steps = [['pose', 'cross'], ['wait', actSpell(2, 4)], ['pose', 'idle']];
    a.i = 0;
    return;
  }
  const still = NARROW.has(SCENE.at) && !a.away;
  if (alone && !still && dice() < 0.6) {
    // a few steps to one side, a look, and back
    const d = actPick([-1, 1]) * Math.round(actSpell(12, 30)), dx = roomFor(a, a.home.x + d) ? d : roomFor(a, a.home.x - d) ? -d : 0;
    if (dx) { a.steps = [['go', dx], ['wait', actSpell(0.8, 2.4)], ['face', -Math.sign(dx)], ['wait', actSpell(0.4, 1.2)], ['home']]; a.i = 0; return; }
  }
  const look = p.dir;
  a.steps = alone || dice() < 0.4 ? [['face', -look], ['wait', actSpell(0.8, 2)], ['face', look]]
    : !still && roomFor(a, a.home.x - look * 5) ? [['go', -look * 5], ['face', look], ['wait', actSpell(1, 3)], ['home']] : [['pose', 'cross'], ['wait', actSpell(2, 4)], ['pose', 'idle']];
  a.i = 0;
}

// ---------- the act ----------
export function clearActs() {
  for (const a of ACT.players) { offPhone(a.p); Object.assign(a.p, { talk: 0, prop: a.home.prop, shows: null, speed: a.home.speed, ground: false, donned: null }); if (a.up) a.p.lift = a.p.liftT = 0; if (a.e) { if (a.e.hidden) a.p.visible = true; a.e.walks = a.e.hidden = false; } }
  for (const w of Object.values(WALKERS)) if (w.talk === 0 && WALKONS[w.walkOn]?.talk) w.talk = WALKONS[w.walkOn].talk;
  Object.assign(ACT, { id: null, t: 0, row: null, players: [], talk: null, things: [], extras: [], seats: [], dressed: [], shots: [], shot: null, shake: 0, after: 0, shows: {}, shown: 0, waits: null, flight: null, cross: null, dark: null, darkAt: 0, outAt: 0 });
}
/** Somebody who is in the scene already stays where they are, unless they are
 *  only on the line and the part has them somewhere else: the janitor rings
 *  from the yard, not from his bench. True if they are in the scene. (Up to
 *  the IT floor the house has to bring them: an extra with their look goes.) */
function moved(a, at) {
  if (!a) return false;
  if (a.away && a.e?.where === 'house' && !isSet(a.e.floor) && at.floor !== 'og2' && (a.floor !== at.floor || Math.abs(a.p.x - at.x) > 4)) {
    const s = { sit: false, pose: 'idle', dir: 1, ...at, id: a.id };
    Object.assign(a.e, { floor: at.floor, spot: s, walks: false });
    Object.assign(a.p, { floor: at.floor, x: s.x, y: s.y, dir: s.dir, sit: s.sit, ground: false, pose: s.pose, path: [] });
    Object.assign(a, { floor: at.floor, walking: false, glide: null, home: { ...a.home, x: s.x, y: s.y, dir: s.dir, sit: s.sit, pose: s.pose } });
    if (at.prop) a.p.prop = a.p.shows = at.prop;
  }
  // Müller is in every scene: a spot a line gives him is where he stands in it
  else if (a.id === 'mueller' && a.e && a.floor === at.floor) {
    const s = { sit: false, pose: 'idle', dir: 1, ...at };
    Object.assign(a.e.spot, { x: s.x, y: s.y, dir: s.dir, sit: s.sit }); a.e.walks = false;
    Object.assign(a.p, { x: s.x, y: s.y, dir: s.dir, sit: s.sit, ground: false, pose: s.pose, path: [] });
    Object.assign(a, { walking: false, glide: null, home: { ...a.home, x: s.x, y: s.y, dir: s.dir, sit: s.sit, pose: s.pose } });
    if (at.prop) a.p.prop = a.p.shows = at.prop;
  }
  return true;
}
/** A guest whose place somebody of this part stands at, or goes to, steps aside
 *  as they do for the scene's own cast: the student sat on at the old copier
 *  while the text had the man from the photocopier company kneel there. */
function clearFor(part) {
  const by = {}, at = (floor, x, y) => { if (floor && !isSet(floor)) (by[floor] ??= []).push({ x, y }); };
  // (a chair is claimed instead: who sat there is not seen meanwhile, render/house.js;
  // put aside, Gräte stood in front of the desk she is rung from)
  for (const [id, x] of [...Object.entries(part.extras || {}), ...Object.entries(part.people || {})]) { const a = find(id); if (a && !(x.sit && !x.ground) && !(a.p.claims && a.home.sit)) at(a.floor, a.home.x, a.home.y); }
  for (const [id, steps] of Object.entries(part.play || {})) { const a = find(id); if (a) for (const [k, x, y] of steps) if (k === 'to') at(a.floor, x, y ?? a.home.y); }
  for (const floor of Object.keys(by)) guestsAside(by[floor], floor);
}
/** What a line, or the part of it an answer begins, brings along. */
function bring(part) {
  if (part.things) ACT.things = part.things.map(th => ({ ...th, born: ACT.t }));
  if (part.extras) for (const x of Object.entries(part.extras)) { const p = extra(x); ACT.extras.push(p); const me = find('mueller'); ACT.players.push(Object.assign(player(x[0], p, null, p.floor), { away: p.floor !== me?.floor || Math.abs(p.x - me.home.x) > 130, calls: !!x[1].rings, extra: !x[1].talks })); }
  // somebody of the house who comes into it: held like the scene's own cast
  for (const [id, at] of Object.entries(part.people || {})) {
    if (moved(find(id), at) || !(CH[id] || HOUSE[id])) continue;
    holdInScene({ sit: false, pose: 'idle', dir: 1, ...at, id }, at.floor);
    const e = SCENE.people.at(-1), me = find('mueller');
    if (e?.id === id) ACT.players.push(Object.assign(player(id, e.where === 'it' ? CH[id] : HOUSE[id], e, at.floor), { away: at.floor !== me?.floor || Math.abs(at.x - me.home.x) > 130 }));
    const a = find(id);
    if (a && at.prop) a.p.prop = a.p.shows = at.prop;
    if (a && at.sit && !at.ground) ACT.seats.push({ who: a.p, floor: at.floor, claims: { x: at.x, y: at.y } });
  }
  // at the gala somebody of the house may be standing there already
  if (GALA.on && part.extras) makeRoom([...ACT.players.filter(a => a.floor === 'eg' && a.p.visible).map(a => ({ id: a.id, x: a.p.x, y: a.p.y }))], 'eg');
  if ('dark' in part) { if (GALA.on) GALA.dark = part.dark; else Object.assign(ACT, { dark: part.dark || null, darkAt: ACT.t }); }
  if (part.dress) SCENE.dress = { ...SCENE.dress, ...part.dress };
  ACT.dressed = (part.dressed || []).map(([secs, dress]) => [ACT.t + secs, dress]);
  // the IT floor without power, until the scene goes or an answer has it back
  // ({ at }: that many seconds on)
  if ('blackout' in part) { const at = part.blackout?.at; HELD.power = at ? false : part.blackout; ACT.outAt = at ? ACT.t + at : 0; }
  if ('shake' in part) ACT.shake = part.shake;
  for (const [id, steps] of Object.entries(part.play || {})) {
    const a = find(id);
    if (a) Object.assign(a, { steps, i: 0, wait: 0 });
  }
  if (part.view) hooks.sceneView?.(SCENE.floor ?? find('mueller').floor, part.view.x, part.view.z ?? 1.7, part.view.y);
  if (part.shots) ACT.shots = part.shots.map(s => ({ ...s, at: ACT.t + (s.at || 0) }));
  if ('line' in part) SCENE.line = part.line ? { people: 0, span: 0, y: 132, ...part.line } : null;
  clearFor(part);
}
// ---------- who comes in ----------
// staging/comes.js names them; from where they come and where they stand is
// worked out here, from where the others are. Everybody comes from the side
// the corridor is on, from outside the picture.
export const COME_FROM = 150, COME_NEAR = [28, 50, 72, 94], COME_FAR = [76, 92, 60], COME_APART = 18;
const COME_MIDDLE = 410;
/** Ground to stand on beside `me`: `side` first, then the other one. */
function comeSpot(me, side, tries) {
  const own = SCENE.at === 'elevIn' ? 126 : me.p.sit ? me.p.y + 3 : me.p.y + 2;
  const free = (x, y) => x === clampX(x, me.floor) && !blocksOn(me.floor).some(b => inBlock(b, x, y)) && !ACT.players.some(a => a.floor === me.floor && a.p.visible && Math.abs((a.goes ?? a.p.x) - x) < COME_APART)
    && !ACT.things.some(th => th.floor === me.floor && th.keep && Math.abs(th.x - x) < th.keep) && !hooks.chairTaken?.(me.floor, x);
  // where he sits, the desk is on his right
  for (const y of [own, own + 7, own + 14]) for (const s of me.p.sit ? [-1] : [side, -side]) for (const d of tries) if (free(me.p.x + s * d, y)) return [me.p.x + s * d, y];
  return [clampX(me.p.x + side * tries.at(-1), me.floor), own + 14];
}
/** The line `line` of COMES happens: on foot, or, as the scene opens, they
 *  are there already. */
function comeIn(line, there, frames = true) {
  if (line) enter(comers(line).map(({ id, look, how, prop }) => { const { steps, ...rest } = HOW[how]; return { id, look, steps: steps(prop), flees: how === 'flees', ...rest }; }), there, frames);
}
/** Whoever `list` names ({ id, steps, ... }) comes to where Müller is, or to
 *  `spot`, and turns to him, or to whom `faces` names. A step ['off'] sends
 *  them out again on the side they came from. `pace` is how fast they come,
 *  `first` how long the first of them waits before it. */
function enter(list, there, frames = true, { me = find('mueller'), pace = 46, first = 0.5 } = {}) {
  if (!me || !me.p.visible) return [];
  const side = me.p.x > COME_MIDDLE || isSet(me.floor) ? -1 : 1, talks = [], xs = [];
  list.forEach(({ id, look, steps, far, off, mute, flees, spot, faces = me.id }, i) => {
    const [x, y] = spot ?? comeSpot(me, side, far ? COME_FAR : COME_NEAR), from = clampX(me.p.x + side * (COME_FROM + i * 16), me.floor), dir = x < me.p.x ? 1 : -1;
    const passing = off && there, at = { floor: me.floor, x: there && !passing ? x : from, y, dir };
    const way = [...(there && !passing ? [] : [['wait', first + i * 0.9], ['speed', pace], ['to', x, y]]), ['face', faces], ['speed', 26]];
    const play = { [id]: [...way, ...steps.flatMap(st => (st[0] === 'off' ? [['to', from, y], ['hide']] : [st])), ...(off ? [['speed', flees ? 84 : 40], ['to', from, y], ['hide']] : [])] };
    bring(look ? { extras: { [id]: { look, talks: true, ...at } }, play } : { people: { [id]: at }, play });
    const a = find(id);
    if (!a) return;
    // what they do is done where they are going, not where they came in
    Object.assign(a, { goes: x, away: false }); Object.assign(a.home, { x, y, dir });
    xs.push(x);
    if (!mute) talks.push(id);
  });
  if (talks.length) {
    if (ACT.talk) ACT.talk.among = [...new Set([...ACT.talk.among, ...talks])]; else if (!ACT.row?.silent) ACT.talk = { among: ['mueller', ...talks], who: null, last: null, left: there ? 1 : 5 };
    if (ACT.talk) ACT.talk.unseen = false;
  }
  // he looks round at who is coming
  if (!there && !me.p.sit && !me.steps && xs.length) Object.assign(me, { steps: [['wait', 1.6], ['face', xs[0] < me.p.x ? -1 : 1], ['wait', 1]], i: 0, wait: 0 });
  // and the picture holds them all
  const all = [...ACT.players.filter(a => a.floor === me.floor && !a.away && a.p.visible && !xs.includes(a.goes)).map(a => a.p.x), ...xs], lo = Math.min(...all), hi = Math.max(...all);
  if (frames && xs.length && !isSet(me.floor)) hooks.sceneView?.(me.floor, (lo + hi) / 2, Math.min(2.1, 320 / (hi - lo + 104)), 110);
  return xs;
}
/** `list` comes to where he is, whatever the scene has shown of them: whoever
 *  it had on another floor (on the line, in the corner) has left that for
 *  this. The names they have in the scene now, and in `came` where they stop. */
function comeUp(me, list, how, came = []) {
  for (const one of list) { const a = find(one.id); if (a && a.floor !== me.floor) { a.p.visible = false; if (a.e) a.e.hidden = true; if (SCENE.line?.floor === a.floor) SCENE.line = null; Object.assign(one, { id: `${one.id}In`, look: one.id }); } }
  came.push(...enter(list, false, true, { me, ...how }));
  return came.length ? list.map(one => one.id) : [];
}
/** A colleague who owes Müller a favour comes into the scene that is open
 *  (the game's engine_favours.js): Egon with what a locked answer asks for,
 *  Frau Elster to cancel what an answer did. `prop` is what Egon hands over,
 *  `hook` that the favour has its catch, `pal` who comes along. The answer
 *  Egon opens waits until Müller has it in his hand (handing). `tell` is
 *  which of its two ways the prose tells it. */
export function helpAct(who, { prop = 'box', hook = false, pal = null, tell = 0 } = {}) {
  if (!ACT.id || !HELPS[who]) return false;
  // where he is: on another floor by now, if the answer took him there
  const me = [find('mueller'), ...ACT.players.filter(a => a.extra && a.p.id === 'mueller')].find(a => a?.p.visible);
  if (!me) return false;
  const hands = who === 'egon', list = [{ id: who, steps: HELPS[who][tell]({ prop, hook }) }, ...(pal && ALONG[pal] ? [{ id: pal, steps: ALONG[pal][tell]() }] : [])];
  const came = [];
  comeUp(me, list, { pace: hands ? 78 : 60, first: 0.1 }, came);
  if (!came.length) return false;
  const brought = LAID[who]?.[tell], by = find(list[0].id);
  if (brought) ACT.things.push({ ...brought, floor: me.floor, x: came[0] + (me.p.x < came[0] ? -brought.dx - 14 : brought.dx), y: by.home.y, depth: by.home.y + 1, born: ACT.t, late: Math.abs(by.p.x - came[0]) / 60 + 0.1 });
  if (hands) {
    const walk = Math.abs(clampX(me.p.x - Math.sign(me.p.x - came[0]) * COME_FROM, me.floor) - came[0]) / 78 + 0.1, turn = me.p.sit ? [] : [['face', came[0] < me.p.x ? -1 : 1]];
    Object.assign(me, { steps: [['wait', walk], ...turn, ['wait', HANDED[tell] - HANDED[0]], ['pose', 'reach'], ['wait', 1.1], ['pose', 'show', prop], ['wait', 0.8], ['pose', 'idle', null]], i: 0, wait: 0, glide: null });
    ACT.waits = { at: ACT.t + walk + HANDED[tell], then: null };
  }
  return true;
}
/** While Egon is handing him what it takes, what the answer does waits
 *  (src/embed.js event); whatever ends the scene sooner does it at once. */
export function handing(then) {
  if (ACT.waits && ACT.t < ACT.waits.at) { ACT.waits.then = then; return true; }
  ACT.waits = null;
  return false;
}
export function finishHanding() { const w = ACT.waits; ACT.waits = null; w?.then?.(); }
/** He has an excuse: he says it, `who` takes it their way (`how`), and he is
 *  off. The scene stays for a moment, then `then` shows what he has to do now
 *  (src/embed.js flee); whatever ends the scene sooner drops it, since the
 *  player has gone on. With `ear`, `who` was not in it and only overhears it. */
export function fleeAct(who, how, call, then, ear = false) {
  const me = [find('mueller'), ...ACT.players.filter(a => a.extra && a.p.id === 'mueller')].find(a => a?.p.visible);
  if (!ACT.id || !me) return false;
  if (ACT.shot) endShot();
  if (ear) return overheard(me, who, how, call, then);
  Object.assign(ACT, { shots: [], talk: null, after: FLIGHT, flight: { at: ACT.t + FLIGHT, then } });
  const them = who && find(who), side = them && !them.away ? Math.sign(them.p.x - me.p.x) || 1 : me.p.dir;
  // away from whoever stands there, or to the corridor where there is more room
  const off = me.p.x - side * 130, to = off === clampX(off, me.floor) ? off : me.p.x + side * 130;
  Object.assign(me, { steps: [['face', side], ...FLEES[call ? 'call' : 'room'], ['stand'], ['speed', 74], ['to', clampX(to, me.floor), me.home.y], ['hide']], i: 0, wait: 0, glide: null });
  if (them) Object.assign(them, { steps: [['wait', 0.7], ...TOOK[how]], i: 0, wait: 0 });
  return true;
}
/** Nobody stood in front of him, but `who` comes along just then: he says it
 *  with them in the picture, and they stay where they are while he goes. */
function overheard(me, who, how, call, then) {
  const id = comeUp(me, [{ id: who, steps: [] }], { pace: 78, first: 0.1 })[0], them = id && find(id);
  if (!them) return false;
  const walk = Math.abs(them.p.x - them.goes) / 78 + 0.1, side = Math.sign(them.goes - me.p.x) || 1, lasts = walk + FLIGHT;
  Object.assign(ACT, { shots: [], talk: null, after: lasts, flight: { at: ACT.t + lasts, then } });
  Object.assign(them, { steps: [...them.steps, ...TOOK[how]], i: 0, wait: 0 });
  // he goes the other way, and where a wall is, past them in front
  const off = me.p.x - side * 130, free = off === clampX(off, me.floor), to = free ? off : me.p.x + side * 130;
  Object.assign(me, { steps: [['wait', walk * 0.6], ['face', side], ...FLEES[call ? 'call' : 'room'], ['stand'], ['speed', 74], ...(free ? [] : [['to', me.p.x + side * 8, them.home.y + 7]]), ['to', clampX(to, me.floor), free ? me.home.y : them.home.y + 7], ['hide']], i: 0, wait: 0, glide: null });
  return true;
}
/** Whoever takes it badly that somebody else helped him: once the scene has
 *  been seen the corner of the picture shows them for a moment, wherever in
 *  the house they are, with the face it leaves. */
const CROSS = { from: 2.8, lasts: 5 };
export function crossAct(id) {
  if (ACT.id) ACT.cross = { id, from: Math.max(ACT.t + CROSS.from, ...ACT.shots.map(s => s.at + (s.secs ?? 2.5) + 0.8)), line: null };
}
function stepCross() {
  const x = ACT.cross, p = x && ACT.t >= x.from ? whereIs(x.id) : null;
  if (!x || ACT.t < x.from) return;
  if (!x.line) {
    // in the lift just now, or the corner is taken: it waits a little for them
    if (!p || SCENE.line) { if (ACT.t > x.from + 4) ACT.cross = null; return; }
    x.from = ACT.t;
    x.line = SCENE.line = { floor: floorOfFigure(p), x: p.x, y: p.y, span: 0, people: 0 };
    x.look = x.from + 0.9;
  }
  if (x.look && ACT.t >= x.look && p) { x.look = null; face(p, 'anger', 3); gesture(p, 'cross', 3); }
  if (p && p.x !== x.line.x) Object.assign(x.line, { floor: floorOfFigure(p), x: p.x, y: p.y });
  if (ACT.t < x.from + CROSS.lasts) return;
  if (SCENE.line === x.line) SCENE.line = null;
  ACT.cross = null;
}

/** A scene has opened (src/stage.js event): everybody is in their place. */
export function openAct(id) {
  clearActs();
  if (!ACTS.on || !SCENE.id) return;
  ACT.id = id; ACT.row = STAGE_ACTS[id] || null;
  ACT.shows = { ...DISPLAYS[id] };
  ACT.players = gather();
  if (ACT.row) bring(ACT.row);
  const opens = COMES[id]?.open;
  const room = ACT.players.filter(a => !a.away && !a.extra), line = ACT.players.filter(a => a.calls);
  const unseen = !line.length && ['call', 'phone'].includes(find('mueller')?.home.pose);
  const among = unseen ? ['mueller'] : line.length ? ['mueller', ...line.map(a => a.id)] : room.length > 1 ? room.map(a => a.id) : null;
  if (among && find('mueller') && !ACT.row?.silent) ACT.talk = { among, unseen, who: null, last: null, left: actSpell(0.6, 1.4) };
  if (opens) comeIn(opens, true, !ACT.row?.view);
}
/** The answer stands on the screen: what it says happens now. */
export function answerAct(key) {
  if (!ACT.id) return;
  const part = ACT.row?.after?.[key];
  // a favour with nothing to add to it goes on as it began
  if (!part && STAGE_FAVOURS[ACT.id]) return;
  if (ACT.shot) endShot();
  ACT.shots = [];
  Object.assign(ACT.shows, DISPLAYS[ACT.id]?.after?.[key]);
  ACT.shown = ACT.t;
  // the faces an answer puts on are seen first (sim/reactions.js)
  ACT.after = 1.6;
  if (part?.silent) ACT.talk = null;
  // the guard an answer brings on (sim/scene.js showOut) has steps of his own
  for (const w of Object.values(WALKERS)) if (w.on && !ACT.players.some(a => a.p === w)) ACT.players.push(player(w.walkOn, w, null, w.floor));
  if (part) bring(part);
  // what somebody has to do here goes before the gesture the answer's numbers
  // gave them, and before what the part until now had them hold up; the item
  // the answer takes is seen first
  for (const id of Object.keys(part?.play ?? {})) { const p = find(id)?.p; if (p?.gestT > 0 && (!p.gestProp || p.gestScripted)) Object.assign(p, { gestT: 0, gest: null }); }
  if (part?.enters) enter([{ id: part.enters, spot: part.stands, faces: ACT.id.split('_')[1], steps: PEACE[part.peace]() }], false, !part.view, { pace: 56 });
  comeIn(COMES[ACT.id]?.[key], false, !part?.view);
}
/** A chain has gone on to its next step: what that one tells happens, and
 *  whatever it says nothing about stays as it was. */
export function nodeAct(key) {
  const part = ACT.id && ACT.row?.nodes?.[key];
  if (!part) return;
  if (ACT.shot && part.shots) endShot();
  bring(part);
}
function endShot() { ACT.shot = null; hooks.sceneAgain?.(); }
/** The last shot of a part goes on past its time while nobody of the scene is
 *  back where it stands: the camera would come home to an empty room. */
function nobodyHome() {
  const home = !ACT.shots.length && hooks.sceneHome?.();
  return !!home && !ACT.players.some(({ floor, p }) => floor === home.floor && p.visible && Math.abs(p.x - home.x) < 180 / home.z);
}
function film() {
  if (ACT.shot && ACT.t >= ACT.shot.until && !nobodyHome()) endShot();
  if (ACT.shot || !ACT.shots.length || ACT.t < ACT.shots[0].at) return;
  const s = ACT.shots.shift();
  ACT.shot = { ...s, until: s.secs ? ACT.t + s.secs : Infinity };
  hooks.sceneShot?.(s.floor, s.x, s.z ?? 1.2, s.y);
}
/** Where a thing is: `x`, or the way through `way`, [[second, x], ...],
 *  counted from when it came. */
export function thingX(th) {
  const t = ACT.t - th.born, w = th.way;
  // a chair rolled about goes where whoever sits on it goes
  if (th.under) return find(th.under)?.p.x ?? th.x;
  if (!w) return th.x;
  if (t <= w[0][0]) return w[0][1];
  for (let i = 1; i < w.length; i++) if (t < w[i][0]) { const f = (t - w[i - 1][0]) / (w[i][0] - w[i - 1][0]), e = f < 0.5 ? 2 * f * f : 1 - 2 * (1 - f) * (1 - f); return w[i - 1][1] + (w[i][1] - w[i - 1][1]) * e; }
  return w.at(-1)[1];
}
/** Whether it is on its way just now: wheels turn, dust flies. */
export const thingMoves = th => !!th.way && ACT.t - th.born < th.way.at(-1)[0] && ACT.t - th.born > th.way[0][0];

/** Each step of the simulation, before the scene pins its people. */
export function stepActs(dt) {
  if (!ACT.id) return;
  if (SCENE.id !== ACT.id) { clearActs(); return; }
  ACT.t += dt;
  ACT.after = Math.max(0, ACT.after - dt);
  if (ACT.waits && ACT.t >= ACT.waits.at) finishHanding();
  if (ACT.flight && ACT.t >= ACT.flight.at) { const { then } = ACT.flight; ACT.flight = null; then(); return; }
  while (ACT.dressed.length && ACT.t >= ACT.dressed[0][0]) SCENE.dress = { ...SCENE.dress, ...ACT.dressed.shift()[1] };
  if (ACT.outAt && ACT.t >= ACT.outAt) { ACT.outAt = 0; HELD.power = true; }
  if (ACT.cross) stepCross();
  film();
  for (const a of ACT.players) {
    if (a.talkT > 0) { a.talkT -= dt; if (a.talkT <= 0) a.p.talk = 0; else a.p.talk = a.talkT; }
    // nobody else walks a walk-on or an extra
    if (!a.e) onStream(dice, () => stepHousePerson(a.p, dt));
    if (a.glide != null) { slide(a, dt); if (a.glide != null) continue; }
    if (a.walking) { if (a.p.path.length) continue; settle(a); }
    if (a.wait > 0) { a.wait -= dt; if (a.wait > 0) continue; }
    if (a.steps) { playOn(a); continue; }
    if (a.extra) continue;
    a.next -= dt;
    if (a.next <= 0 && ACT.after <= 0) fidget(a);
  }
  if (ACT.after <= 0) converse(dt);
}
/** How dark a scene has a floor just now, from 0 to 1 (render/live.js): `dark`
 *  is a number for the floor it plays on, or { floor: [at, secs, how] }, the
 *  lamps there out from the second `at` on for `secs`. */
export function actDark(floor) {
  const d = ACT.dark;
  if (!d || !ACT.id) return 0;
  if (typeof d === 'number') return floor === SCENE.floor ? Math.min(1, (ACT.t - ACT.darkAt) / 0.6) * d : 0;
  const w = d[floor], age = ACT.t - ACT.darkAt;
  return w && age >= w[0] && age < w[0] + w[1] ? w[2] ?? LAMPS_OUT : 0;
}
const LAMPS_OUT = 0.6;
/** What an event has on somebody's monitor: [first, seconds, then] is one that
 *  changes while it is told, counted from the answer. */
const inTime = v => (Array.isArray(v) ? v[ACT.t - ACT.shown < v[1] ? 0 : 2] : v);
export const deskShows = who => inTime(ACT.shows.desks?.[who]);
/** The same on Müller's. */
export const monitorShows = () => inTime(ACT.shows.screen);
/** The same of the coffee machine, which may change more than once:
 *  [first, seconds, then, seconds, last], each of them counted from the answer. */
export const coffeeTold = () => {
  const v = ACT.shows.coffee;
  if (!Array.isArray(v)) return v;
  const next = v.findIndex((s, i) => i % 2 && ACT.t - ACT.shown < s);
  return v[next < 0 ? v.length - 1 : next - 1];
};
/** And what it has on the racks' lamps, mended on the way like a monitor. */
export const racksShow = () => inTime(ACT.shows.racks);
export const actCast = () => ACT.extras;
/** Whether a script has somebody do something just now (sim/reactions.js). */
export const actScripted = p => ACT.players.some(a => a.p === p && a.steps);
/** The chairs a script has sat somebody of the house on. */
export const actSeats = floor => ACT.seats.filter(s => s.floor === floor);
export const actExtras = floor => ACT.extras.filter(p => p.visible && p.floor === floor);
/** Whether a script has somebody with this look of its own: the gala's
 *  barkeeper and DJ are drawn with the evening otherwise. Whoever it has
 *  brought (`self`) is nobody's double. A shot that is `empty` has its floor
 *  to itself: the text goes into a room everybody has left. */
export const actPlays = (look, floor = null, self = null) => !ACT.extras.includes(self) && (ACT.extras.some(p => p.id === look && (!floor || p.floor === floor)) || (!!ACT.shot?.empty && floor === ACT.shot.floor));
/** The furniture a thing stands for, which the floor leaves out meanwhile
 *  (render/marks.js replacedPieces), or the flag whose line it plays. The line
 *  has its own thing, or what it has somebody wear, back after `gives` seconds:
 *  the flood stood on the floor before the fire had started. */
export const actReplaces = () => ACT.things.filter(th => th.replaces && !(ACT.t - th.born >= th.gives)).map(th => th.replaces);
/** The things of a floor that are there just now: a thing may come `late`
 *  and be gone again after `lasts` seconds. */
export const actThings = floor => ACT.things.filter(th => { const age = ACT.t - th.born - (th.late || 0); return th.floor === floor && age >= 0 && !(age > th.lasts); });
