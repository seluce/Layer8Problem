import { keepFresh } from '../core/fresh.js';
import { env } from '../sim/state.js';
import { PLACES, PLACE_ROWS } from '../sim/places.js';
import { age } from '../week/calendar.js';
import { MARK_DAYS, MARK_LINES, MARK_SCENES } from './lines/index.js';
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
// What an answer leaves for the rest of its day only (lines/days.js) has no
// flag: it stands from the answer until the evening, a thing, something a
// person wears, or something a person does about it (sim/noticing.js asks
// `doing`). The next day has forgotten it, because the game tells the stage
// which flags were set on which day but not which events were played when.
//
// A room stays a room: a person wears one thing and carries one, a spot holds
// one thing, and of what comes and goes a room shows at most ROOM_MARKS
// (render/marks.js, which knows wall from floor; what `keeps` is always
// there, and so is what a day's line leaves: it counts towards the room's
// share and pushes the older out, but is never left out itself, or the
// gala's hall would show three of the evening's six messes). What the player
// has just done comes first, then what stays for good, then the newer. Measured over 4,312 simulated days
// with the 182 candidates of all pools (14.12.2026): the coffee machine
// reached 7 at once and the racks 6, the house 6 on a usual day and 20 at most.

export const DAYS = 4;
export const ROOM_MARKS = 3;
// the day's state: answered (or for `after`, followed) today, ended today,
// opened today, what the game reports as played on earlier days (its ids),
// whether the morning's look was had, and the scene open right now
// and the day lines answered today, each with the minute of its answer
export const MARKS = { live: {}, ended: {}, opened: [], seen: [], looked: false, scene: null, today: {} };
keepFresh(MARKS);

/** How long a line stands on the mornings after: a person's part only on
 *  the day itself unless it leaves something `later`. */
export const daysOf = spec => spec.days ?? (spec.who && !spec.later ? 0 : DAYS);

export const followUps = flag => CHAIN[flag]?.then || [];
export const played = id => MARKS.seen.includes(id) || MARKS.opened.includes(id);
/** Whether a follow-up of `flag` has been played, on an earlier day or today. */
export const followed = flag => followUps(flag).some(played);

/** Whether the line of `flag` stands right now, before the room's limits. */
export function markOn(flag) {
  const spec = MARK_LINES[flag];
  if (!spec || MARKS.ended[flag]) return false;
  const a = age(flag);
  // from its follow-up on: the day it opens, and with `keeps` the days after
  if (spec.after) return !!MARKS.live[flag] || (!!spec.keeps && !!a && a <= daysOf(spec) && followUps(flag).some(id => MARKS.seen.includes(id)));
  if (spec.from && a < spec.from) return false;
  if (MARKS.live[flag]) return true;
  if (!a || a > daysOf(spec)) return false;
  return !!spec.keeps || !(spec.until || followUps(flag)).some(id => MARKS.seen.includes(id));
}

/** A new day: nothing answered or ended yet, and `ids` (the game's
 *  `usedIDs`) is everything played before it. Done here as well as by
 *  freshen(), which only acts once a day has run a step. */
export function markNewDay(ids = []) {
  for (const k of Object.keys(MARKS.live)) delete MARKS.live[k];
  for (const k of Object.keys(MARKS.ended)) delete MARKS.ended[k];
  for (const k of Object.keys(MARKS.today)) delete MARKS.today[k];
  MARKS.opened = [];
  MARKS.seen = [...ids];
  MARKS.looked = false;
  MARKS.scene = null;
}

/** An answer: `index` for an event, `result` for a call or a meeting. */
export function markAnswer(eventId, info = {}) {
  const answerKey = info.result ?? info.index;
  for (const [flag, c] of Object.entries(CHAIN)) if (!MARK_LINES[flag]?.after && c.by.some(([id, k]) => id === eventId && k === answerKey)) MARKS.live[flag] = true;
  for (const [name, d] of Object.entries(MARK_DAYS)) if (MARKS.today[name] == null && d.by.some(([id, k]) => id === eventId && (k === '*' || k === answerKey))) MARKS.today[name] = env.time;
}
/** Whether a day line stands (lines/days.js), and since which minute. */
export const dayOn = name => MARKS.today[name] ?? null;
/** The minute since which `who` has `does` to do today, or null. */
export function doing(who, does) {
  for (const [name, d] of Object.entries(MARK_DAYS)) if (d.who === who && d.does === does && MARKS.today[name] != null) return MARKS.today[name];
  return null;
}

/** A scene opens: a line that waits for this follow-up starts. */
export function markOpen(eventId) {
  if (!eventId) return;
  MARKS.opened.push(eventId);
  MARKS.scene = eventId;
  for (const [flag, c] of Object.entries(CHAIN)) if (MARK_LINES[flag]?.after && c.then.includes(eventId)) MARKS.live[flag] = true;
}

/** A scene closes: what it followed from has been shown for the last time
 *  (a line that `keeps` stays, one that started `after` it has only begun,
 *  unless it was for the scene alone). */
export function markClose(eventId) {
  if (!eventId) return;
  if (MARKS.scene === eventId) MARKS.scene = null;
  for (const [flag, c] of Object.entries(CHAIN)) {
    const spec = MARK_LINES[flag];
    if (!spec || spec.keeps || spec.after === true || !(spec.until || c.then).includes(eventId)) continue;
    MARKS.ended[flag] = true; delete MARKS.live[flag];
  }
}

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
  const all = [];
  for (const flag of Object.keys(MARK_LINES)) {
    if (!markOn(flag)) continue;
    const spec = MARK_LINES[flag], live = !!MARKS.live[flag];
    const form = !live && spec.who && spec.later ? laterForm(spec) : spec;
    const m = { flag, live, age: live ? 0 : age(flag), keeps: !!spec.keeps, followed: followed(flag), ...form };
    all.push(m);
    if (spec.also) all.push({ ...m, ...placeOnly(spec.also), part: 1 });
  }
  // what the day's answers left, as fresh as anything answered today
  for (const [name, d] of Object.entries(MARK_DAYS)) {
    if (MARKS.today[name] == null || d.does) continue;
    const { by, ...form } = d, m = { flag: name, live: true, age: 0, keeps: false, followed: false, day: true, ...form };
    all.push(m);
    if (d.also) all.push({ ...m, ...placeOnly(d.also), part: 1 });
  }
  // a stable sort: among equals the order of the lines decides
  all.sort((a, b) => (b.live - a.live) || (b.keeps - a.keeps) || (a.age - b.age));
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
export function markLooked() { MARKS.looked = true; }
