import { hooks } from '../core/hooks.js';
import { LIFT_A, ROOMS, STAIRWELL, placeNamed } from './places.js';
import { env } from './state.js';
import { elevBroken } from '../week/calendar.js';
import { stormOverhead } from './storm.js';

// ---------- what is out of order, and what the house does about it ----------
// A decision can leave something of the house broken, shut or sealed. Then
// nobody uses it: whoever sets out for it gets as far as it, finds it so,
// shows it in their own way, and goes back - or, for the lift, takes the
// stairs. One table says what is out and when; every deed of the house asks
// it on its way out:
//   the everyday's begin() and the IT floor's visits (sim/everyday.js), which
//     carry the lives, the goings and what is noticed,
//   the IT floor's own routines (sim/life.js run(), not a trace or a scene:
//     those play their text),
//   the guests' rounds (sim/guests.js roundSteps),
//   a trip a day's line asks for (sim/lives.js sendOff),
//   and the lift (sim/offstage.js onFoot).
// A scene is never asked: what it plays is what its text says.
//
// Only the game switches it on (hooks.outOfOrder, embed.js startDay): the
// recorded days never see it. The coffee machine's plug (noCoffee) has its
// own word in the everyday since before (withoutCoffee), which stays.

const shows = name => !!hooks.thingShown?.(name);

export const OUT_OF_ORDER = [
  // the IT kitchen's machine taped over, apart, in service, dead of its
  // scale, jammed or with its plug pulled (every thing that `unplugs`,
  // render/marks.js), or unplugged beside its DEFEKT sign into the follow-up
  // (path_grinder_ticket)
  { id: 'coffee', piece: 'coffee', on: () => !!hooks.coffeeUnplugged?.() || shows('defektSign'), instead: 'cooler' },
  // the canteen's door to the courtyard tied shut, or its sensor taped over
  // (sq_drafty_door): nobody gets out through it
  { id: 'patio', piece: 'patioDoor', on: () => shows('patioTied') || shows('sensorTaped') },
  // the server room sealed after the raccoon (srv_raccoon_2c 'Raum
  // versiegeln') or flooded with the extinguishing gas (call_kevin_button_1):
  // nobody goes in, they get as far as the corridor before its door - and
  // the archive behind it is out of reach with it (cutOff)
  { id: 'server', room: ['ug', 'server'], before: ['fuseBox', 506, 126], face: 1, on: () => shows('sealedRoom') || shows('gasSign') },
  // the roof under a thunderstorm (sim/storm.js): as far as the fifth floor,
  // where it is heard, and back
  { id: 'roof', floor: 'roof', before: ['og5Portrait', 498, 128], face: -1, on: () => stormOverhead() },
  // the IT floor's lift with its sign on the doors (week/calendar.js): every
  // floor climbs, not only the guests and the IT floor
  { id: 'lift', lift: true, on: elevBroken },
];

/** The entries that stand right now; none outside the game. */
export const outNow = () => (hooks.outOfOrder ? OUT_OF_ORDER.filter(o => o.on()) : []);
/** Is the entry `id` out right now (and the game asking)? */
export const isOut = id => !!hooks.outOfOrder && !!OUT_OF_ORDER.find(o => o.id === id)?.on();
export const liftOut = () => isOut('lift');

/** Whether x on `floor` is in the room an entry shuts, or behind it: a floor
 *  is entered by the stairwell and the lift, so a room with both on one side
 *  cuts off the rest of the floor on its other side (the server room, the
 *  archive beyond it). */
export function cutOff(o, floor, x) {
  if (o.floor) return o.floor === floor;
  if (!o.room || o.room[0] !== floor) return false;
  const [, from, to] = ROOMS[floor].find(r => Array.isArray(r) && r[0] === o.room[1]);
  if ([STAIRWELL, LIFT_A].every(d => d < from)) return x >= from;
  if ([STAIRWELL, LIFT_A].every(d => d >= to)) return x < to;
  return x >= from && x < to;
}
/** What keeps a deed from the place `name`, among `out`. */
export function blocks(name, out = outNow()) {
  const p = placeNamed(name);
  if (!p) return null;
  return out.find(o => o.piece === name || cutOff(o, p.floor, p.x)) ?? null;
}

// how each of the house shows that it does not work; somebody without a line
// of their own looks and lets one of FACES out
const FINDS = {
  markus: [['hands', 'phoneup', 'phone'], ['wait', 2.4], ['emote', '!'], ['wait', 1.2]],
  elster: [['hands', 'write', 'clipboard'], ['wait', 2.6], ['emote', 'note'], ['wait', 1]],
  chantal: [['hands', 'selfie', 'phone'], ['wait', 2], ['emote', '?'], ['wait', 1]],
  egon: [['hands', 'tinker', null], ['wait', 3], ['emote', '...'], ['wait', 1]],
  kevin: [['hands', 'push', null], ['wait', 1.2], ['emote', '?'], ['wait', 1.4]],
  wichtig: [['hands', 'point', null], ['wait', 1.6], ['emote', 'anger'], ['wait', 1.2]],
  gabi: [['hands', 'cross', null], ['wait', 1.8], ['emote', 'sweat'], ['wait', 1]],
};
export const FACES = ['anger', '?', '...', 'sweat'];
// a door is tried before it is given up
const TRY_DOOR = [['hands', 'push', null], ['wait', 1.1], ['hands', 'idle', null], ['wait', 0.4]];
/** No dice: the minute and the name decide, so the recorded days' dice and
 *  the game's own are left alone. */
const pick = (id, list) => list[(Math.floor(env.time) + id.length) % list.length];
export function finds(id, o) {
  const own = FINDS[id] ?? [['hands', 'look', null], ['wait', 1.8], ['emote', pick(id, FACES)], ['wait', 1.4]];
  return [...(o.piece === 'patioDoor' ? TRY_DOOR : []), ...own, ['hands', 'idle', null]];
}

/** A deed in the everyday's words (go, at, hands, home ...), from `floor`:
 *  cut where it would use what is out, and home from there. A coffee given up
 *  is a glass of water at the cooler now and then. */
export function outOfOrder(id, steps, floor) {
  const out = outNow();
  if (!out.length) return steps;
  let here = floor;
  for (let i = 0; i < steps.length; i++) {
    const [k, a, b] = steps[i];
    let o = null;
    if (k === 'go') { o = blocks(a, out); if (!o) here = placeNamed(a)?.floor ?? here; }
    else if (k === 'at') o = out.find(x => cutOff(x, here, a)) ?? null;
    if (!o) continue;
    const head = steps.slice(0, i);
    const there = o.before ? [['go', o.before[0]], ['at', o.before[1], o.before[2]], ['face', o.face ?? 1]] : [k === 'go' ? steps[i] : ['at', a, b], ...faceAfter(steps, i)];
    const water = o.instead && !out.some(x => blocks(o.instead, [x])) && pick(id, [false, true])
      ? [['go', o.instead], ['face', 1], ['hands', 'drink', 'glass'], ['wait', 1.6], ['hands', 'idle', 'glass'], ['wait', 1.2]] : [];
    return [...head, ...there, ['reads', false], ...finds(id, o), ...water, ['home']];
  }
  return steps;
}
const faceAfter = (steps, i) => (steps[i + 1]?.[0] === 'face' ? [steps[i + 1]] : []);

/** The IT floor's own routine (sim/life.js run(), its words: pose, prop):
 *  what it does at a piece that is out is taken out up to its next `go`,
 *  and the finding put in; the rest of the routine stays, since it switches
 *  lights on and sits people down. */
export function outOfOrderRun(c, steps) {
  const out = outNow().filter(o => o.piece);
  if (!out.length) return steps;
  const i = steps.findIndex(st => st[0] === 'go' && typeof st[1] === 'string' && out.some(o => o.piece === st[1]));
  if (i < 0) return steps;
  const o = out.find(x => x.piece === steps[i][1]);
  let j = i + 1;
  const face = steps[j]?.[0] === 'face' ? [steps[j++]] : [];
  while (j < steps.length && steps[j][0] !== 'go') j++;
  const said = finds(c.id, o).map(st => (st[0] === 'hands' ? ['pose', st[1], st[2]] : st));
  return [...steps.slice(0, i + 1), ...face, ...said, ['prop', null], ...steps.slice(j)];
}

/** A guest's stop (sim/guests.js, [place, seconds, pose, inHand, o]) at
 *  what is out: a look there, or before the room's door, and on. */
export function outOfOrderStop(stop) {
  const o = blocks(stop[0]);
  if (!o) return stop;
  const [place, , , , opts = {}] = stop;
  if (o.before) { const p = placeNamed(o.before[0]); return [o.before[0], 2.4, 'look', null, { dx: o.before[1] - p.x, dy: o.before[2] - p.y, dir: o.face ?? 1, emote: '?' }]; }
  return [place, 2.4, o.piece === 'patioDoor' ? 'push' : 'look', null, { dx: opts.dx, dy: opts.dy, dir: opts.dir, emote: '?' }];
}
