import { hooks } from '../core/hooks.js';
import { keepFresh } from '../core/fresh.js';
import { WW } from './world.js';
import { CANTEEN_SEATS, MEETING_SEATS, OUTSIDE, PLACES, SETS, drawnRooms, inCanteen, isSet, placeOf, roomAt, slotOf } from './places.js';
import { CH, HELD, clock, env } from './state.js';
import { inFront } from './ways.js';
import { weatherSays } from './weather.js';
import { run, takenHold } from './life.js';
import { AWAY, CAB, DAYTIME, HOME, HOUSE, STANDS, goHome, goUp, homeDir, homePlace, nextCall, planTo, seatTaken } from './offstage.js';
import { WALKERS, WALKONS, inScene } from './walkons.js';
import { GALA, galaAct, galaSpot, markGala, standAtGala } from './gala.js';
import { guestsAside, guestsBack, leaveHouse, releaseGuest, takeGuest, walkOutTogether } from './guests.js';

// Putting an event where it happens (PLAN.md, step 3).
//
// When an event opens, Müller and the cast already stand at its place and
// the camera cuts there. When the player goes on, everybody goes back to
// where they were: on the IT floor by walking, from another floor by lift or
// stairs. The IT floor's people belong to the simulation, everybody
// elsewhere to the house; a person held in a scene is left alone by both
// (a busy `act` makes the routine wait, the house's state 'scene' makes it
// look away) until the scene lets go.
//
// Only the game opens scenes. The recorded days never do, so the golden
// record and the one-process proof are untouched by anything here.

export const SCENE = { id: null, at: null, floor: null, people: [], returns: [], aside: [], walkOn: [], dress: null, medium: null, line: null, out: null, moods: [], empty: [] };
// What Müller holds or reads while the scene stands (a staging line's
// `medium`, or its pool's: staging/index.js POOL_MEDIUM). The key is what a
// line may say, the value the pose it gives him, if it gives one; what his
// screen shows for the rest is render/live.js's.
//   call      the desk telephone's handset at his ear
//   mobile    his own telephone at his ear (the provider calls back on it)
//   chat      his own telephone before his face, a thumb typing
//   missed    the desk telephone's lamp: a call nobody took
//   mail tickets alert calendar   on his screen
export const MEDIA = { call: 'call', mobile: 'phone', chat: 'chat', missed: null, mail: null, tickets: null, alert: null, calendar: null };
// who telephones with their own telephone even at their own desk
export const OWN_PHONE = new Set(['wichtig', 'markus']);
// where a visitor stands beside whoever is on the line (a line's 'beside')
export const BESIDE = [-22, 2];
// how far apart two people elsewhere may stand and still be one picture
export const LINE_SPAN = 80;
// everybody's own place: a person whose place is near the scene goes there
// (sits, or stands if they work standing) instead of standing around Müller
export const SEAT_OF = { mueller: 'muellerSeat', kevin: 'kevinSeat', ...HOME };
export const SEAT_NEAR = 60, SCENE_GAP = 18, SEATED_GAP = 30;
// a seat that faces left (the board's chair), and where a visitor stands at
// somebody's seat: beside it on the side without the desk, or in front of a
// desk that stands before the chair
export const VISITOR_AT = { ceoSeat: [-48, 6] };
// a place with furniture to sit on: whoever a line seats takes these in
// turn, Müller first ([x, y, facing]; the lounge's wing chair and sofa,
// the kitchen's corner bench on its arm, her back to the arm's back and
// facing into the room (sim/state.js KBENCH), the first floor's meeting
// table and the canteen's tables, their near chairs first (sim/places.js);
// a chair somebody of the house sits on already is left to them)
export const SEATS_AT = {
  galaLounge: [[470, 134, 1], [500, 132, -1]], kbench: [[255, 129, -1]], meetingTable: MEETING_SEATS,
  canteenTable1: [1, 0, 3, 2].map(i => CANTEEN_SEATS[i]), canteenTable2: [5, 4, 7, 6].map(i => CANTEEN_SEATS[i])
};
// a place whose room decides where people stand: whoever is in the scene
// and does not sit takes these spots in turn, Müller first. The cabin of the
// IT floor's lift, too small to stand around in (its doors open for the
// scene: render/live.js); and the kitchen's standing table (KTABLE): Müller
// at its right end, the next at its left end, two behind it with the top at
// their hips, then one further out on each side, nobody in front of it
export const STAND_AT = {
  elevIn: [[327, 109, 1], [339, 109, -1], [333, 111, 1]],
  ktable: [[168, 136, -1], [130, 136, 1], [145, 127, 1], [156, 128, 1], [117, 139, 1], [182, 139, -1]],
  // the canteen's counter: everybody on the guests' side of it
  counter: [[74, 137, -1], [52, 138, 1], [98, 138, -1], [120, 140, -1], [32, 140, 1]],
  // beside Gabi's counter and not before her: he stood in front of her face
  receptionDesk: [[380, 142, 1], [358, 144, 1], [466, 144, -1], [340, 146, 1]],
  // the patio door from its side: before it the canteen's chair stands
  patioDoor: [[298, 126, -1]],
  // before the parked cars, whose roofs hid whoever stood among them
  parking: [[792, 154, 1], [820, 154, -1], [764, 155, 1], [848, 155, -1]],
};

// at the gala the crowd stands everywhere: whoever stands or sits where the
// scene puts somebody steps aside to the nearest free spot in the same room
// (their own side first; in front of a chair or a table there), turns to
// the scene, and goes back after it
export const ROOM_X = 12, ROOM_Y = 8, ASIDE = 20, CLEAR = 16;
export function makeRoom(spots, floor) {
  for (const p of Object.values(HOUSE)) {
    if (p.state !== 'gala' || p.floor !== floor || spots.some(q => q.id === p.id)) continue;
    const s = spots.find(q => Math.abs(q.x - p.x) < ROOM_X && Math.abs(q.y - p.y) < ROOM_Y);
    if (!s) continue;
    const side = p.x >= s.x ? 1 : -1, room = roomAt(floor, p.x);
    const free = x => x === clampX(x) && roomAt(floor, x) === room && !spots.some(q => Math.abs(q.x - x) < CLEAR);
    const x = [1, -1, 2, -2, 3, -3, 4, -4].map(k => s.x + k * side * ASIDE).find(free) ?? clampX(s.x + side * ASIDE);
    SCENE.aside.push(p.id);
    Object.assign(p, { sit: false, pose: 'idle', faceTo: s.x, path: [{ x, y: inFront(floor, x, p.y + 4) }] });
  }
}

export const holdAct = () => ({ steps: [], label: 'scene', i: 0, hold: true });
// inside the floor, or inside the set, which is narrower
export const clampX = (x, floor) => Math.max(14, Math.min((SETS[floor]?.w ?? WW) - 14, x));

/** Where everybody stands. Whoever has their own place within reach of the
 *  scene takes it; Müller stands at the scene's place (beside it, away from
 *  the desk, when it is somebody's seat); the rest stand around him. */
export function sceneSpots(placeName, cast, sits = [], toward = [], id = null) {
  const p = placeOf(placeName, id), spots = [];
  const ownPlace = id => { const q = PLACES[SEAT_OF[id]]; return q && q.floor === p.floor && Math.abs(q.x - p.x) <= SEAT_NEAR ? q : null; };
  const seated = ['mueller', ...cast].filter(ownPlace);
  for (const id of seated) { const q = ownPlace(id); spots.push({ id, x: q.x, y: q.y, sit: !STANDS.has(id), dir: homeDir(id) }); }
  const someonesSeat = Object.values(SEAT_OF).includes(placeName);
  let meX = p.x, meY = p.y;
  if (!seated.includes('mueller')) {
    if (someonesSeat) { const [dx, dy] = VISITOR_AT[placeName] || [-22, 2]; meX = p.x + dx; meY = p.y + dy; }
    spots.push({ id: 'mueller', x: clampX(meX, p.floor), y: meY, sit: false, dir: 1 });
  } else { const q = ownPlace('mueller'); meX = q.x; meY = q.y; }
  const meSits = seated.includes('mueller');
  cast.filter(id => !seated.includes(id)).forEach((id, i) => {
    // beside a sitting Müller everybody stands on his left, where there is no desk
    const side = meSits ? -1 : i % 2 ? 1 : -1, k = meSits ? i + 1 : Math.floor(i / 2) + 1;
    const x = clampX(meX + side * SCENE_GAP * k - (meSits ? 6 : 0), p.floor);
    spots.push({ id, x, y: meY + (i % 2 ? 1 : -1), sit: false, dir: x < meX ? 1 : -1 });
  });
  // who the line seats takes the place's chairs, or sits where they stand
  // (by day a chair somebody of the house sits on at lunch is left to them,
  // unless they are of the cast; the gala's crowd makes room, makeRoom)
  const here = new Set(spots.map(q => q.id)), me = spots.find(q => q.id === 'mueller');
  const chairs = (SEATS_AT[placeName] || []).filter(s => GALA.on || !seatTaken(s, q => here.has(q.id)));
  for (const q of [me, ...spots.filter(u => u !== me)]) if (sits.includes(q.id)) { q.sit = true; const s = chairs.shift(); if (s) [q.x, q.y, q.dir] = s; }
  const stands = (STAND_AT[placeName] || []).slice();
  if (stands.length) for (const q of [me, ...spots.filter(u => u !== me)]) { if (q.sit) continue; const s = stands.shift(); if (s) Object.assign(q, { x: s[0], y: s[1], dir: s[2] }); }
  // two who sit side by side without chairs need the room of two
  if (me.sit && !SEATS_AT[placeName]) for (const q of spots) if (q !== me && q.sit && Math.abs(q.x - me.x) < SEATED_GAP) q.x = clampX(me.x + (q.x < me.x ? -1 : 1) * SEATED_GAP, p.floor);
  // a standing Müller turns to the nearest other person, or to whoever the
  // scene brings on (`toward`: their x)
  const xs = [...spots.filter(q => q.id !== 'mueller').map(q => q.x), ...toward].sort((u, v) => Math.abs(u - me.x) - Math.abs(v - me.x));
  if (!me.sit && xs.length) me.dir = xs[0] > me.x ? 1 : -1;
  return spots;
}

/** Where somebody away from Müller stands: at their own place (sitting, or
 *  standing if they work standing), at the place the line names, or beside
 *  the caller. Who calls holds the desk's handset at their own desk and
 *  their own telephone anywhere else, and talks. */
export function spotElsewhere(o, calls, id = null, caller = null) {
  const seat = SEAT_OF[o.id], name = o.at || seat;
  if (name === 'beside') return caller ? { id: o.id, floor: caller.floor, x: clampX(caller.x + BESIDE[0], caller.floor), y: caller.y + BESIDE[1], sit: false, dir: o.dir || 1, pose: o.pose || 'idle', talk: false } : null;
  const p = name && placeOf(name, id);
  if (!p) return null;
  // 'sit' seats them where the line puts them (Frau Elster in Müller's chair)
  const own = name === seat, sitsThere = o.pose === 'sit', sit = sitsThere || (own && !STANDS.has(o.id));
  return { id: o.id, floor: p.floor, x: p.x, y: p.y, sit, dir: o.dir || (own ? homeDir(o.id) : 1),
    pose: sitsThere ? 'idle' : o.pose || (calls ? (own && !OWN_PHONE.has(o.id) ? 'call' : 'phone') : sit ? 'type' : 'idle'), talk: calls };
}
/** What the corner of the picture shows of them (render/live.js): the middle
 *  of whoever stands with the first of them, on that one's floor. */
export function lineOf(there) {
  const a = there[0], near = there.filter(s => s.floor === a.floor && Math.abs(s.x - a.x) <= LINE_SPAN), xs = near.map(s => s.x);
  return { floor: a.floor, x: (Math.min(...xs) + Math.max(...xs)) / 2, y: a.y, span: Math.max(...xs) - Math.min(...xs), people: near.length };
}

/** What a scene before this one took them from, while they are still on the
 *  way back to it: up through the house (`SCENE.returns`), or coming out of
 *  the lift. The next scene brings them back to that. Taken for somebody who
 *  is not on the IT floor, Müller went out into the street after the second
 *  of two events, or down to the canteen for a coffee. Out of a set the cut
 *  puts them back on their way through the house (backFromSet), and it goes
 *  on from there; but not on one whose doors were opening already. */
function stillOnTheWay(id, floor) {
  const i = isSet(floor) ? -1 : SCENE.returns.findIndex(r => r.id === id);
  if (i >= 0) return SCENE.returns.splice(i, 1)[0].pre;
  const a = CH[id]?.act;
  return a?.label === 'scene' && a.pre && ARRIVES.has(a.cur?.[0]) ? a.pre : null;
}
const ARRIVES = new Set(['elevOut', 'stairsOut']);

export function holdInScene(s, floor) {
  const c = CH[s.id], p = HOUSE[s.id];
  // sent home earlier today (sendAway), and a text has them here again: they are back
  AWAY.delete(s.id);
  const pre = stillOnTheWay(s.id, floor) ?? (c ? { x: c.x, y: c.y, dir: c.dir, sit: c.sit, pose: c.pose, prop: c.prop, onFloor: !c.off && c.visible && !c.inElev, rest: restOf(c) } : null);
  if (c) takenHold(c);
  if (p) for (const list of [CAB.queue, CAB.riders]) for (let i = list.length - 1; i >= 0; i--) if (list[i].p === p) list.splice(i, 1);
  if (floor === 'og2' && c) {
    Object.assign(c, { x: s.x, y: s.y, dir: s.dir, sit: s.sit, pose: s.pose || (s.sit ? 'type' : 'idle'), visible: true, off: false, inElev: false, atElev: false,
      path: [], arrive: null, untilF: null, actWait: 0, actCont: null, lift: 0, liftT: 0, gossip: null, wc: false, reads: false });
    c.act = holdAct();
    if (s.talk) c.talk = TALKS;
    SCENE.people.push({ id: s.id, where: 'it', floor, pre, spot: s });
    return;
  }
  if (!p) return;
  // nobody walks out of a set, so the cut has to know where to put them back
  // the walk as well as the plan: a plan taken mid-walk goes on with the step
  // AFTER it, and without the way there Egon sat down in the basement corridor
  const was = isSet(floor) ? { floor: p.floor, x: p.x, y: p.y, dir: p.dir, sit: p.sit, pose: p.pose, visible: p.visible, state: p.state, plan: p.plan.slice(), path: p.path.map(q => ({ ...q })) } : null;
  Object.assign(p, { floor, x: s.x, y: s.y, dir: s.dir, sit: s.sit, pose: s.pose || (s.sit && !inCanteen(floor, s.x) ? 'type' : 'idle'), visible: true, state: 'scene', plan: [], path: [], wait: 0, inCab: false, wc: false, reads: false });
  if (c) Object.assign(c, { visible: false, off: true, path: [], arrive: null, untilF: null, actWait: 0, actCont: null, act: holdAct() });
  if (s.talk) p.talk = TALKS;
  SCENE.people.push({ id: s.id, where: 'house', floor, pre, was, spot: s });
}
// whoever is on the line talks for as long as the scene stands
export const TALKS = 3600;

/** What Müller's hands do while he stands alone at a place. Neutral on
 *  purpose: nothing here may say more than "he is at the rack". */
export const PLACE_POSES = { racks: ['idle', 'inspect', 'cross', 'look'], rackFront: ['type', 'type', 'inspect'], cooling: ['inspect', 'idle', 'cross'] };

/** Open the scene of an event: `at` a place, `cast` stage ids. */
export function openScene({ id = null, at: placeName, cast = [], sits = [], dim = false, blackout = false, marks = null, walkOn = [], dress = null, away = [], medium = null, caller = null, far = [], inset = null, weather = null, mood = null, empty = null }) {
  const place = placeOf(placeName, id);
  if (!place) return false;
  if (SCENE.id) closeScene();
  // the scene's text says what it is like outside: from now on it is (sim/weather.js)
  weatherSays(weather);
  // who it brings on and how its room is dressed (a set's `dress`) last as
  // long as the scene; a gala scene may dim the hall for itself (the slow
  // song), and closeScene() lights it again. Its marks stay the evening.
  Object.assign(SCENE, { id, at: placeName, floor: place.floor, walkOn: [...walkOn], dress, medium, line: null, empty: emptied(empty, place) });
  // who is on a round of their own through the house comes off it (sim/guests.js)
  // and who has a place of their own is back at it, wherever a scene before left them
  for (const w of walkOn) if (WALKERS[w]) { takeGuest(WALKERS[w]); WALKERS[w].on = true; if (!inScene(w)) Object.assign(WALKERS[w], { x: WALKONS[w].x, y: WALKONS[w].y, dir: WALKONS[w].dir, visible: true }); }
  GALA.dim = dim;
  // the IT floor without power (cof_machine_broke_2c): it comes back a
  // second after the scene goes
  HELD.power = blackout;
  markGala(marks);
  for (const who of away) sendAway(who);
  // who comes on without a place of his own stands in the scene like its cast
  const brought = walkOn.filter(inScene);
  const spots = sceneSpots(placeName, [...cast.filter(c => c !== 'mueller' && (CH[c] || HOUSE[c])), ...brought], sits, walkOn.map(w => WALKONS[w]?.x).filter(x => x != null), id);
  // alone at a place with something to do, Müller does it: which of the
  // neutral things, the event's id decides, and which way he stands
  const solo = spots.length === 1 && spots[0].id === 'mueller' && !spots[0].sit ? PLACE_POSES[placeName] : null;
  if (solo && id) Object.assign(spots[0], { pose: solo[slotOf(id, solo.length)], dir: slotOf(id + '/dir', 2) ? 1 : -1 });
  for (const s of spots) if (brought.includes(s.id)) Object.assign(WALKERS[s.id], { floor: place.floor, x: s.x, y: s.y, dir: s.dir, sit: s.sit, emote: null, emoteReal: false });
  // what he holds for the scene goes over what his hands would do
  if (MEDIA[medium]) spots.find(s => s.id === 'mueller').pose = MEDIA[medium];
  makeRoom(spots, place.floor);
  guestsAside(spots, place.floor);
  for (const s of spots) holdInScene(s, place.floor);
  // the other end of the line, and whoever else the text shows away from
  // Müller: put where they are and held there while the scene stands. Who
  // is in the room already is left out, and who went home for the day, unless
  // the line says where in the house they are now.
  const there = [];
  let onLine = null;
  for (const [o, calls] of [...(caller ? [[caller, true]] : []), ...far.map(o => [o, false])]) {
    if (spots.some(s => s.id === o.id) || there.some(s => s.id === o.id) || away.includes(o.id) || (AWAY.has(o.id) && !o.at)) continue;
    const walker = WALKERS[o.id];
    if (!walker && !CH[o.id] && !HOUSE[o.id]) continue;
    const s = spotElsewhere(o, calls, id, onLine);
    if (!s) continue;
    // who stands with the caller looks at the caller
    if (!calls && onLine && !o.dir && s.floor === onLine.floor && s.x !== onLine.x) s.dir = onLine.x > s.x ? 1 : -1;
    if (calls) onLine = s;
    there.push(s);
    if (walker) { takeGuest(walker); Object.assign(walker, { on: true, floor: s.floor, x: s.x, y: s.y, dir: s.dir, sit: false, pose: s.pose, emote: null, emoteReal: false }); }
    else holdInScene(s, s.floor);
  }
  for (const f of new Set(there.map(s => s.floor))) guestsAside(there.filter(s => s.floor === f), f);
  // how the text says somebody looks while it is read: a face with no
  // bubble, worn until the scene goes (art/figures.js faceOf reads it last)
  for (const [who, f] of Object.entries(mood || {})) {
    const e = SCENE.people.find(e => e.id === who), p = WALKERS[who]?.on ? WALKERS[who] : e ? (e.where === 'it' ? CH[who] : HOUSE[who]) : null;
    if (p) { p.mood = f; SCENE.moods.push(p); }
  }
  const shown = inset ? placeOf(inset, id) : null;
  SCENE.line = there.length ? lineOf(there) : shown ? { floor: shown.floor, x: shown.x, y: shown.y, span: 0, people: 0 } : null;
  hooks.sceneCut?.(place, SCENE.line, spots);
  return true;
}

export function backSteps(pre) {
  return [['go', [pre.x, pre.y]], ['face', pre.dir], pre.sit ? ['sit', pre.dir, pre.pose] : ['pose', pre.pose], ['prop', pre.prop]];
}
// ---------- nobody there ----------
// 'The room is empty', the text says, and somebody sat at the next desk. A
// staging line's `empty` has the scene's room to itself while it stands (or the
// rooms it names): whoever is not in the scene is not drawn in there. They are
// where their day has them and go on with it - only the picture does without
// them. Whoever steps into the room meanwhile is gone within a moment: faded by
// the way they have come, somebody who stopped in the doorway stood there as a
// ghost for as long as the text was read.
// Two more are left out like them, where scripts are played (sim/acts.js):
// whoever a script has somebody play - the real Elster walked past her own
// double at the fridge -, and whoever crosses right in front of the people the
// text is about. The last one stays half there: they do walk by. Whoever stops
// there waits beside the scene (sim/aside.js), and where there is no room for
// them they are not seen: Egon stood between Müller and Kevin as a ghost for as
// long as the text was read (the operator, 22.12.2026).
const GONE_IN = 0.3, PASSING = 0.3, seenOf = new WeakMap();
/** Whether `p` is drawn right in front of `e` of the scene: where the picture
 *  has both, for a script moves one and sim/aside.js the other. Asked by where
 *  their day had them, whoever stepped aside to pass in front was all there.
 *  Whoever stands does not pass anybody: they are asked by where the scene put
 *  its people, or the cook at the dispenser blinked out of the picture as
 *  Müller walked along behind him. */
function passesBefore(p, e) {
  const stands = !p.path?.length;
  if (stands && (e.walks || e.figure?.path?.length)) return false;
  const at = e.figure ?? (stands ? null : (e.where === 'it' ? CH : HOUSE)[e.id]) ?? e.spot, y = p.y + (p.ay || 0);
  return Math.abs(at.x - p.x - (p.ax || 0)) < 15 && y > at.y + 1 && y < at.y + 28;
}
/** Whether the scene is about `p`. */
export const ofScene = p => p.id === 'mueller' || SCENE.people.some(e => e.id === p.id) || SCENE.walkOn.includes(p.walkOn);
/** The guests the scene brings on and whoever its script does (sim/acts.js). */
const broughtOn = floor => [...SCENE.walkOn.map(w => WALKERS[w]).filter(w => w?.on && w.floor === floor), ...(hooks.actExtras?.(floor) ?? [])].map(figure => ({ figure }));
/** Where the people of the scene stand on `floor`, those it brings on included. */
export const scenePlaces = floor => [...SCENE.people.filter(e => e.floor === floor).map(e => e.spot), ...broughtOn(floor).map(e => e.figure)];
const emptied = (empty, place) => (!empty || isSet(place.floor) ? [] : drawnRooms(place.floor).filter(([room]) => (empty === true ? room === roomAt(place.floor, place.x) : empty.includes(room))).map(([, a, b]) => [a, b]));
/** How much of `p` the scene leaves to be seen on `floor`, from 0 to 1. */
export function shownInScene(p, floor) {
  if (ofScene(p)) return 1;
  const twice = hooks.actPlays?.(p.id, floor, p), here = floor === SCENE.floor, corner = !here && SCENE.line?.floor === floor;
  // a floor a script has gone to as well (he walks over to whoever rang)
  const passing = (here || corner || !!SCENE.id && hooks.actExtras?.(floor)?.length > 0) && hooks.actPlays && !p.onlooks && p.id !== 'dog' && [...SCENE.people.filter(e => (e.floor ?? floor) === floor), ...broughtOn(floor)].some(e => passesBefore(p, e));
  const bare = corner && !!SCENE.line.empty;
  if (!twice && !passing && !bare && (!here || !SCENE.empty.length) && !seenOf.has(p)) return 1;
  const want = twice || bare || (here && SCENE.empty.some(([a, b]) => p.x >= a && p.x < b)) ? 0 : passing ? (p.path?.length ? PASSING : 0) : 1, was = seenOf.get(p);
  // the scene's first look at them is in the dark of the cut: no fading there
  if (!was || was.of !== SCENE.empty || clock < was.at) { seenOf.set(p, { of: SCENE.empty, at: clock, much: want }); return want; }
  const step = (clock - was.at) / GONE_IN;
  was.at = clock; was.much = want > was.much ? Math.min(want, was.much + step) : Math.max(want, was.much - step);
  return was.much;
}

/** What somebody of the IT floor was in the middle of when a scene took
 *  them: the step under way and those after it, to finish afterwards. A
 *  visit cut short used to end where it was cut, and they stood there until
 *  their next hour: Gabi beside the fridge for half a day after she had
 *  asked about the pot. Their arrival they have had already. */
export function restOf(c) {
  if (!c.act || c.act.hold) return null;
  return [c.act.cur, ...c.act.steps].filter(st => st && st[0] !== 'elevOut' && st[0] !== 'stairsOut');
}
/** Back to where the scene took them from, and on with what they were doing. */
export const resumeSteps = pre => [...backSteps(pre), ...(pre.rest || [])];
export function releaseFromScene(e) {
  const c = CH[e.id], p = HOUSE[e.id];
  if (e.spot.talk) { if (c) c.talk = 0; if (p) p.talk = 0; }
  if (e.where === 'it') {
    c.act = null;
    // back to the desk, or off the floor again the way they would have left
    if (e.pre.onFloor) run(c, resumeSteps(e.pre), 'scene');
    else run(c, [['go', 'elev'], ['elevIn']], 'scene');
    return;
  }
  Object.assign(p, { sit: false, pose: 'idle', plan: [], path: [], wait: 0 });
  const back = galaSpot(e.id);
  if (back) {
    // the evening goes on: back to their spot at the party, not to their day
    // (from a scene on another floor straight back, which no party event has)
    if (p.floor === 'eg') Object.assign(p, { state: 'galaBack', path: [{ x: back[0], y: back[1] }] });
    else standAtGala(e.id);
    if (c) c.act = galaAct();
    return;
  }
  if (e.was) return backFromSet(e, c, p);
  if (c && e.pre.onFloor) {
    // up to the IT floor; out of the lift there once the house has brought them
    p.state = 'free'; p.plan = goUp(p);
    SCENE.returns.push({ id: e.id, pre: e.pre });
  } else if (c && DAYTIME[e.id]?.[0] === null) {
    // Müller and Kevin have no place downstairs: before their day starts, or
    // after it, they go back out, and the house brings them in as it would
    // (in the game straight up, if they are about to be called: out to the
    // street and back in again was a walk for nothing)
    const due = nextCall(e.id) - env.time;
    p.state = 'free'; p.plan = hooks.everyday && due > 0 && due < 30 ? goUp(p) : walkOut(p); c.act = null;
  } else {
    p.state = 'free';
    if (c) c.act = null;
    // one of the house's own brought to another floor (the agile coach at
    // the coffee machine) walks back to it
    else if (p.extra && p.floor !== homePlace(p).floor) p.plan = goHome(p);
  }
}
/** Out of a set the cut puts everybody back where they were: on the IT
 *  floor at their desk, in the house where the scene took them from, on
 *  their way again (a ride or a climb they were taken out of is over). */
export function backFromSet(e, c, p) {
  if (c && e.pre.onFloor) {
    Object.assign(c, { x: e.pre.x, y: e.pre.y, dir: e.pre.dir, sit: e.pre.sit, pose: e.pre.pose, prop: e.pre.prop, visible: true, off: false, act: null });
    Object.assign(p, { floor: 'og2', visible: false, state: 'og2' });
    if (e.pre.rest?.length) run(c, e.pre.rest, 'scene');
    return;
  }
  const w = e.was, moving = w.state === 'lift' || w.state === 'stairs';
  Object.assign(p, { floor: w.floor, x: w.x, y: w.y, dir: w.dir, sit: w.sit, pose: w.pose, visible: moving || w.visible, state: moving ? 'free' : w.state, plan: moving ? [] : w.plan, path: moving ? [] : w.path });
  // called up to the IT floor and waiting for the cabin: they call it again,
  // or they stand before the lift downstairs for good
  if (moving && SCENE.returns.some(r => r.id === e.id)) p.plan = goUp(p);
  if (c) c.act = null;
}
/** Gone before the scene begins, for the rest of the day: Gabi texting from
 *  the lake after she went home sick. Out of the house and off the IT floor's
 *  script, the way the gala holds people; the morning lets them in again. */
export const goneAct = () => ({ steps: [], label: 'gone', i: 0, hold: true });
export function sendAway(id) {
  const p = HOUSE[id], c = CH[id];
  AWAY.add(id);
  if (p) {
    for (const list of [CAB.queue, CAB.riders]) for (let i = list.length - 1; i >= 0; i--) if (list[i].p === p) list.splice(i, 1);
    Object.assign(p, { visible: false, state: 'gone', plan: [], path: [], wait: 0, inCab: false, faceTo: null });
  }
  if (c) Object.assign(c, { visible: false, off: true, inElev: false, atElev: false, path: [], arrive: null, untilF: null, actWait: 0, actCont: null, act: goneAct() });
}
export const walkOut = p => planTo(p, 'entrance').concat([['walk', OUTSIDE.to, 132], ['hide', 'out']]);

/** An answer that sees somebody out of the house (srv_bernd_1: reported,
 *  and two minutes later the security guard has him by the arm): the guard
 *  comes on behind him, facing the way he does, and when the scene closes
 *  the two walk out together, a step apart. Who is shown out stays out for the day
 *  (sim/guests.js leaveHouse), and from the next morning on his round knows
 *  the flag (ROUNDS goneAfter). */
export const OUT_BEHIND = 13;
export function showOut([who, by]) {
  const g = WALKERS[who], s = WALKERS[by];
  if (!g?.on || !s) return;
  if (!s.on) {
    takeGuest(s);
    const side = -(g.dir || 1);
    Object.assign(s, { on: true, floor: g.floor, x: g.x + side * OUT_BEHIND, y: g.y + 1, dir: -side, sit: false, pose: 'idle', prop: null, emote: null, emoteReal: false });
    SCENE.walkOn.push(by);
  }
  SCENE.out = [who, by];
}

/** The player goes on: everybody goes back. */
/** The opening has been answered: from here the answer's faces speak. */
export function dropMoods() {
  for (const p of SCENE.moods) p.mood = null;
  SCENE.moods.length = 0;
}
export function closeScene() {
  GALA.dim = false;
  HELD.power = false;
  dropMoods();
  const pair = SCENE.out;
  Object.assign(SCENE, { walkOn: [], dress: null, medium: null, line: null, out: null, empty: [] });
  if (pair) AWAY.add(pair[0]);
  // a walk-on who telephoned in this scene comes on with empty hands in the next
  // and who was on a round goes on with their day from where the scene leaves them;
  // who an answer showed out leaves, the guard a step behind
  for (const w of Object.values(WALKERS)) if (w.on) {
    w.on = false; w.pose = 'idle';
    if (pair?.includes(w.walkOn)) leaveHouse(w, w.walkOn === pair[0]); else releaseGuest(w);
  }
  if (pair && WALKERS[pair[0]].round && WALKERS[pair[1]].round) walkOutTogether(WALKERS[pair[0]], WALKERS[pair[1]]);
  guestsBack();
  if (!SCENE.id && !SCENE.people.length && !SCENE.aside.length) return;
  for (const e of SCENE.people) releaseFromScene(e);
  for (const id of SCENE.aside) { const p = HOUSE[id], back = galaSpot(id); if (back && p.state === 'gala') Object.assign(p, { state: 'galaBack', faceTo: null, path: [{ x: back[0], y: back[1] }] }); }
  SCENE.aside.length = 0;
  Object.assign(SCENE, { id: null, at: null, floor: null });
  SCENE.people.length = 0;
  hooks.sceneEnd?.();
}

/** Keep a held person where the scene put them. A lift ride they were taken
 *  out of still runs on its timers and would set them down at the lift. Who
 *  walks within the scene (sim/acts.js) is let go of until they are there. */
export function pin(e) {
  const s = e.spot, c = CH[e.id], p = HOUSE[e.id];
  if (e.walks || e.hidden) {
    if (e.where === 'it') Object.assign(c, { visible: !e.hidden, off: false, inElev: false, atElev: false, arrive: null });
    else Object.assign(p, { floor: e.floor, visible: !e.hidden, state: 'scene', plan: [] });
    return;
  }
  if (e.where === 'it') Object.assign(c, { x: s.x, y: s.y, visible: true, off: false, inElev: false, atElev: false, path: [], arrive: null, sit: s.sit });
  else {
    Object.assign(p, { floor: e.floor, x: s.x, y: s.y, visible: true, state: 'scene', path: [], plan: [] });
    if (c) Object.assign(c, { visible: false, off: true, path: [], arrive: null });
  }
}

hooks.sceneHides = id => SCENE.people.some(e => e.id === id && e.hidden && e.where === 'it');
/** Each step: the held stay put, and whoever the house has brought up comes
 *  out on the IT floor. */
export function stepScene() {
  for (const e of SCENE.people) pin(e);
  for (let i = SCENE.returns.length - 1; i >= 0; i--) {
    const r = SCENE.returns[i], p = HOUSE[r.id], c = CH[r.id];
    if (p.state !== 'up') continue;
    SCENE.returns.splice(i, 1);
    c.act = null;
    run(c, [['elevOut'], ...resumeSteps(r.pre)], 'scene');
    if (c.act) c.act.pre = r.pre;
  }
}
keepFresh(SCENE);
