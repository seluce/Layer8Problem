import { keepFresh, onFresh } from '../core/fresh.js';
import { FRAME } from '../core/frame.js';
import { env } from '../sim/state.js';
import { PLACES, PLACE_ROWS, roomAt } from '../sim/places.js';
import { GIVEN, WRITTEN, age } from '../week/calendar.js';
import { MARK_DAYS, MARK_GALA, MARK_LINES, MARK_SCENES } from './lines/index.js';
import { CHAIN } from './chain.js';

// ---------- what a decision leaves behind, from a line per story flag ----------
// A line in src/traces/lines/<pool>.js names the flag an answer sets and what
// stays of it: a thing at a place (art/things.js) or something about a person.
// It is there from the moment of the answer, and it stays until the scene of
// the event that follows from it has closed, because that scene shows it one
// last time; a line that `keeps` stays after that. On a later day it is there
// from the morning while the follow-up has not been played, and for at most
// `days` mornings (DAYS when the line does not say). Which answer sets a flag
// and which events follow from it is src/traces/chain.js, made from the game's
// data by tools/make-chain.mjs.
//
// Three ways a line can say otherwise, each because a text needs it:
// `after` starts it with the follow-up's scene, where the text first shows it
// (Egon's fan from 1987: the answer only sends him off to fetch it); `from`
// starts it on the n-th morning (the marten's nest trickles down overnight);
// `until` names the follow-ups that end it, when several come on later days
// (the ketchup crust on rack 3 lasts through two scenes and a call). A thing
// is told whether its follow-up has been played (`followed`): Kevin's sign
// on the cardboard fort. `after: 'scene'` stands only while the follow-up's
// scene is open, for what its answers do away with: Kevin's toilet rolls,
// torn down in one answer and left in the other.
//
// Which answer the follow-up gets decides more than that it came: one tears
// the note off and the other laughs at it. A line's `fate` says so, by the
// follow-up and its answers (an option's place, or a result's name):
//   'gone'     the thing is away the moment the answer is given; the script
//              plays the tearing (staging/acts-*.js)
//   'ends'     with the scene, for a line that would otherwise stay
//   'evening'  it stays, and somebody clears it overnight
//   'stays'    it stays, up to the line's `days` mornings
// and an answer without a word leaves the line to the rules above. A drawing
// is told the answer as `how`: the loose panel under two strips of tape.
// The game keeps the week's answers for this (week/calendar.js GIVEN), and
// `markNewDay` goes through today's again: a day restored from the save, or a
// stage switched on at noon, finds what the morning left.
//
// What a person wears or carries is theirs for the day of the answer only:
// nobody drags an extinguisher round for a week. A line that leaves something
// for the mornings after says what with `later`: a thing at a place (the
// extinguisher by his desk), or what the person wears then instead (red and
// drenched after the run, stiff the morning after it). A line whose text
// leaves two things in two rooms names the second with `also` (the koi in
// the meeting room, their empty tank in the boss's office); it stands and
// goes with the first.
// A guest of the house (sim/guests.js) can also be kept somewhere: `waits`
// is the stop that is their place instead of their own while the line
// stands, and they make their rounds from there (Jürgen lurking at the water
// dispenser, the new controller beside Müller's desk). A person of the IT
// floor's own script has no such place to change: `lurks` brings them up at
// their hours to stand at a spot a while (week/week.js LURK), Gabi beside
// the fridge, Frau Elster at the machine.
//
// An opening can show what its text puts in the room before there is any
// answer (lines/scenes.js): the desk going up, the SUV on Müller's place.
// It stands while that scene is open and is drawn after everything else, so
// the thing an answer's line puts on the same spot takes over from it.
//
// What an answer leaves without a flag (lines/days.js) stands from the answer
// until the evening: a thing, something a person wears, or something a person
// does about it (sim/noticing.js asks `doing`). The next day has forgotten it,
// unless the line gives it `days`: what the text has standing about for weeks
// is there on that many mornings after, found by the week's answers (GIVEN).
// One the scene itself plays (staging/acts-*.js) is `closed`: it takes over
// when the scene has closed, or two cartons of Christmas things stood there.
// A state of a piece the player's actions use (the coffee machine apart,
// unplugged, taped over) is `untilScene`: the next scene in its room has it
// put right, because that scene's text has the machine running, and the
// newest text wins (the operator, 19.12.2026). Measured over 300 simulated
// weeks: the next coffee scene comes after a median of one event.
//
// A room stays a room: a person wears one thing and carries one, a spot holds
// one thing, and of what comes and goes a room shows at most ROOM_MARKS
// (render/marks.js, which knows wall from floor). What the player has just
// done comes first, the last answer before the one before it, then what stays
// for good, then the newer: the fourth thing in a room has the oldest of the
// others cleared away. Not counted are what `keeps`, a piece of the house in
// another state (`swaps`: the place where the printer was), and the messes of
// the gala (MARK_GALA), which all stay until the lights go out. Measured over
// 4,312 simulated days with the 182 candidates of all pools (14.12.2026): the
// coffee machine reached 7 at once and the racks 6, the house 6 on a usual
// day and 20 at most.

export const DAYS = 4;
export const ROOM_MARKS = 3;
// the day's state: answered (or for `after`, followed) today, ended today,
// opened today, what the game reports as played on earlier days (its ids),
// whether the morning's look was had, and the scene open right now
// and the day lines answered today, each with the minute of its answer; and
// of every line that started today which one it was (`nth`), the last highest
export const MARKS = { live: {}, ended: {}, opened: [], seen: [], looked: false, scene: null, today: {}, nth: {} };
keepFresh(MARKS);

// Every step round a thing that stands, every lamp and every desk asks which
// lines stand, dozens of times a frame and with the same answer: worked out
// afresh each time it was half of what a bench spent. Inside a frame
// (core/frame.js) marksOn keeps its answer while the clock stands and nothing
// it reads is written: through the functions of this module (`touched`), the
// calendar's (WRITTEN) or a fresh start. Outside a frame it is worked out
// every time, which is what a bench writing MARKS by hand relies on. The
// clock matters only where a day's line waits for its minutes or stands for
// so many (`wait`, `minutes`), so the answer holds from the last of those
// moments before it was worked out to the first after: a frame's many steps
// of the clock ask once.
const KEPT = { rev: 0, frame: -1, from: 0, until: 0, written: -1, revOf: -1, on: null };
const touched = () => { KEPT.rev++; KEPT.on = null; };
onFresh(touched);

/** How long a line stands on the mornings after: a person's part only on
 *  the day itself unless it leaves something `later`. */
export const daysOf = spec => spec.days ?? (spec.who && !spec.later ? 0 : DAYS);

export const followUps = flag => CHAIN[flag]?.then || [];
export const played = id => MARKS.seen.includes(id) || MARKS.opened.includes(id);
/** Whether a follow-up of `flag` has been played, on an earlier day or today. */
export const followed = flag => followUps(flag).some(played);

/** The follow-ups that decide about the line of `flag`. */
export const enders = flag => MARK_LINES[flag].until || followUps(flag);
/** What the answer `id` got makes of the line of `flag` (its `fate`), or null. */
export function fateOf(flag, id) {
  const said = MARK_LINES[flag].fate?.[id], g = GIVEN.get(id);
  return (said && g && said[g.k]) || null;
}
/** The answer the last of its follow-ups got, for the drawing, or null. */
export const howOf = flag => enders(flag).map(id => GIVEN.get(id)?.k ?? null).filter(k => k !== null).at(-1) ?? null;

/** Whether the line of `flag` stands right now, before the room's limits. */
export function markOn(flag) {
  const spec = MARK_LINES[flag];
  if (!spec || MARKS.ended[flag]) return false;
  const a = age(flag);
  if (spec.from && a < spec.from) return false;
  if (MARKS.live[flag]) return true;
  if (!a || a > daysOf(spec)) return false;
  const before = followUps(flag).some(id => MARKS.seen.includes(id));
  // one that starts with its follow-up has not begun before that was played
  if (spec.after && !before) return false;
  // what an earlier day's answer said of it
  if (spec.keeps) return !enders(flag).some(id => GIVEN.get(id)?.ago > 0 && fateOf(flag, id));
  return !enders(flag).some(id => MARKS.seen.includes(id) && fateOf(flag, id) !== 'stays');
}

/** A new day: nothing answered or ended yet, and `ids` (the game's
 *  `usedIDs`) is everything played so far. Done here as well as by
 *  freshen(), which only acts once a day has run a step. What has been
 *  answered today already (week/calendar.js GIVEN) is gone through again in
 *  its order, so a day taken up in the middle has its traces; what somebody
 *  does about an answer is not, or all of it would come at once. */
export function markNewDay(ids = [], placeOf = () => null) {
  touched();
  const today = [...GIVEN].filter(([, g]) => g.ago === 0);
  for (const k of Object.keys(MARKS.live)) delete MARKS.live[k];
  for (const k of Object.keys(MARKS.ended)) delete MARKS.ended[k];
  for (const k of Object.keys(MARKS.today)) delete MARKS.today[k];
  for (const k of Object.keys(MARKS.nth)) delete MARKS.nth[k];
  MARKS.opened = [];
  MARKS.seen = ids.filter(id => !today.some(([t]) => t === id));
  MARKS.looked = false;
  MARKS.scene = null;
  for (const [id, { k }] of today) {
    markOpen(id, placeOf(id)); if (k !== 'fail') markAnswer(id, { result: k }); markClose(id);
    for (const [name, d] of Object.entries(MARK_DAYS)) if (d.does && d.by.some(([e]) => e === id)) delete MARKS.today[name];
  }
  // a restored day does not know when an answer was given: what waits has
  // come, and what stands for so many minutes is over
  for (const [name, d] of Object.entries(MARK_DAYS)) if (d.wait && MARKS.today[name] != null) MARKS.today[name] -= d.wait;
  for (const [name, d] of Object.entries(MARK_DAYS)) if (d.minutes && MARKS.today[name] != null) MARKS.today[name] -= d.minutes;
}

/** An answer: `index` for an event, `result` for a call or a meeting. */
export function markAnswer(eventId, info = {}) {
  touched();
  const answerKey = info.result ?? info.index;
  if (answerKey != null) GIVEN.set(eventId, { k: answerKey, ago: 0 });
  for (const flag of Object.keys(MARK_LINES)) if (enders(flag).includes(eventId) && fateOf(flag, eventId) === 'gone') end(flag);
  for (const [flag, c] of Object.entries(CHAIN)) if (!MARK_LINES[flag]?.after && c.by.some(([id, k]) => id === eventId && k === answerKey)) { MARKS.live[flag] = true; started(flag); }
  for (const [name, d] of Object.entries(MARK_DAYS)) if (MARKS.today[name] == null && !d.from && answeredBy(d, eventId, answerKey)) { MARKS.today[name] = env.time; started(name); }
}
const answeredBy = (d, eventId, answerKey) => d.by.some(([id, k]) => id === eventId && (k === '*' || k === answerKey));
const started = name => { MARKS.nth[name] = 1 + Math.max(0, ...Object.values(MARKS.nth)); };
/** How many days ago the answer of a day line was given, 0 for today, or
 *  null if the line does not stand: after its day only with `days`. */
export function dayAge(name) {
  if (MARKS.today[name] != null) return 0;
  const d = MARK_DAYS[name], ages = [...GIVEN].filter(([id, g]) => g.ago > 0 && g.ago <= (d.days ?? 0) && answeredBy(d, id, g.k)).map(([, g]) => g.ago);
  return ages.length ? Math.min(...ages) : null;
}
/** Whether a day line stands (lines/days.js), and since which minute. */
export const dayOn = name => MARKS.today[name] ?? null;
/** The minute since which `who` has `does` to do today, or null. */
export function doing(who, does) {
  for (const name of DOES.get(`${who}:${does}`) ?? []) if (MARKS.today[name] != null) return MARKS.today[name];
  return null;
}
// the day lines by who and what they do, in their order: noticing asks every
// frame for every deed it knows
const DOES = new Map();
for (const [name, d] of Object.entries(MARK_DAYS)) if (d.does) DOES.set(`${d.who}:${d.does}`, [...(DOES.get(`${d.who}:${d.does}`) ?? []), name]);

/** A scene opens at the place `at`: a line that waits for this follow-up
 *  starts, and a state of the house in its room is put right. */
export function markOpen(eventId, at = null) {
  if (!eventId) return;
  touched();
  MARKS.opened.push(eventId);
  MARKS.scene = eventId;
  for (const [flag, c] of Object.entries(CHAIN)) if (MARK_LINES[flag]?.after && c.then.includes(eventId)) { MARKS.live[flag] = true; started(flag); }
  putRight(eventId, at);
}
/** Today's `untilScene` lines in the room of the place `at`, but for the
 *  scene's own, end: the next scene there has the piece working again. */
function putRight(eventId, at) {
  const p = PLACES[at];
  if (!p) return;
  const room = roomAt(p.floor, p.x);
  for (const [name, d] of Object.entries(MARK_DAYS)) {
    if (!d.untilScene || MARKS.today[name] == null || d.by.some(([id]) => id === eventId)) continue;
    const a = anchorOf(d);
    if (a.floor === p.floor && roomAt(a.floor, a.x) === room) delete MARKS.today[name];
  }
}

/** A scene closes: what it followed from has been shown for the last time
 *  (a line that `keeps` stays, one that started `after` it has only begun,
 *  unless it was for the scene alone), or whatever the answer said of it. */
export function markClose(eventId) {
  if (!eventId) return;
  touched();
  if (MARKS.scene === eventId) MARKS.scene = null;
  for (const [flag, spec] of Object.entries(MARK_LINES)) {
    if (!enders(flag).includes(eventId)) continue;
    const fate = fateOf(flag, eventId);
    if (fate ? fate === 'ends' : !spec.keeps && spec.after !== true) end(flag);
  }
}
function end(flag) { MARKS.ended[flag] = true; delete MARKS.live[flag]; }

/** Where a thing stands: its floor, the x of its left edge at a rack (the
 *  basement's row counted from the door; the row's places are the racks'
 *  middles) or its place's x, moved by `dx`, and the depth. */
export function anchorOf(m) {
  const p = PLACES[m.at];
  return { floor: p.floor, x: (m.rack ? PLACE_ROWS.racks[m.rack - 1] - 13 : p.x) + (m.dx || 0), y: p.y };
}

/** Every line that stands right now, first come first in the order above,
 *  as { flag, live, age, keeps, ...what }: a person's line on a later
 *  morning in its `later` form, and one thing per person and hand. */
export function marksOn() {
  if (!FRAME.depth) return linesOn();
  const t = env.time;
  if (KEPT.on && KEPT.frame === FRAME.n && t >= KEPT.from && t < KEPT.until && KEPT.written === WRITTEN.n && KEPT.revOf === KEPT.rev) return KEPT.on;
  let from = -Infinity, until = Infinity;
  for (const [name, at] of Object.entries(MARKS.today)) {
    const d = MARK_DAYS[name];
    for (const turn of [d?.wait ? at + d.wait : null, d?.minutes ? at + (d.wait ?? 0) + d.minutes : null]) {
      if (turn === null) continue;
      if (turn <= t) from = Math.max(from, turn); else until = Math.min(until, turn);
    }
  }
  const on = Object.freeze(linesOn());
  Object.assign(KEPT, { frame: FRAME.n, from, until, written: WRITTEN.n, revOf: KEPT.rev, on });
  return on;
}
function linesOn() {
  const all = [];
  for (const flag of Object.keys(MARK_LINES)) {
    if (!markOn(flag)) continue;
    const spec = MARK_LINES[flag], live = !!MARKS.live[flag];
    if (spec.closed && CHAIN[flag]?.by.some(([id]) => id === MARKS.scene)) continue;
    const form = !live && spec.who && spec.later ? laterForm(spec) : spec;
    const m = { flag, live, age: live ? 0 : age(flag), keeps: !!spec.keeps, followed: followed(flag), how: howOf(flag), ...form };
    all.push(m);
    if (spec.also) all.push({ ...m, ...placeOnly(spec.also), part: 1 });
  }
  // what answers without a flag left, today's as fresh as any other
  for (const [name, d] of Object.entries(MARK_DAYS)) {
    const ago = d.does ? null : dayAge(name);
    if (ago === null || (d.closed && d.by.some(([id]) => id === MARKS.scene))) continue;
    if (d.wait && !ago && env.time < MARKS.today[name] + d.wait) continue;
    if (d.minutes && !ago && env.time >= MARKS.today[name] + (d.wait ?? 0) + d.minutes) continue;
    const { by, days, closed, untilScene, ...form } = d, m = { flag: name, live: !ago, age: ago, keeps: false, followed: false, day: true, gala: name in MARK_GALA, ...form };
    all.push(m);
    if (d.also) all.push({ ...m, ...placeOnly(d.also), part: 1 });
  }
  // a stable sort: among equals the order of the lines decides
  const nth = m => (m.live ? MARKS.nth[m.flag] ?? 0 : 0);
  all.sort((a, b) => (b.live - a.live) || (nth(b) - nth(a)) || (b.keeps - a.keeps) || (a.age - b.age));
  const worn = new Set();
  const on = all.filter(m => {
    if (m.thing) return true;
    const spot = `${m.who}:${m.wears ? 'wears' : m.carries ? 'carries' : 'waits'}`;
    if (worn.has(spot)) return false;
    worn.add(spot); return true;
  });
  // what the open scene's opening shows, last: an answer's thing on its spot
  // goes before it, and like what keeps, the room's limit does not count it
  const s = MARK_SCENES[MARKS.scene];
  if (s) on.push({ flag: MARKS.scene, live: true, age: 0, keeps: true, followed: false, scene: true, ...s });
  return on;
}

/** A line's second thing, at its own place: nothing of the first's (its
 *  rack, its `dx`) carries over, and it has no second of its own. */
const placeOnly = also => ({ rack: undefined, dx: undefined, ...also, also: undefined });
/** A person's line on the mornings after: the thing it leaves at a place,
 *  or the same person in what `later` has them wear or carry instead. */
export const laterForm = spec => (spec.later.thing ? spec.later : { who: spec.who, ...spec.later });

/** The camera has had its look this morning (render/camera.js). */
export function markLooked() { MARKS.looked = true; touched(); }
