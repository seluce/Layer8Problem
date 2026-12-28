import { rng } from '../core/util.js';
import { hooks } from '../core/hooks.js';
import { CH, HELD, S, env } from './state.js';
import { emote, run } from './life.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { WEATHER } from './weather.js';
import { PLACES } from './places.js';
import { DAYTIME, HOUSE, STAIR_PEOPLE, goUp, homePlace, nextCall } from './offstage.js';
import { EVERY, WALKERS_MOST, atLeisure, begin, heldNow, onScene, seen, spotFree, stepsFor, walkersOnFloor } from './everyday.js';
import { GOINGS, goingWants, golfRound, greenFree, guestPutt } from './goings.js';
import { ROUNDS, TODAY, allGuests, deedSteps, guestFigure, homeSteps, leaveSteps, vanish } from './guests.js';
import { GOLF_CAR, resetGolfCar, setOff, tickGolfCar } from './golfclub.js';
import { momentNow } from './moments.js';
import { bucketDown, bucketUp, caught, mopUp, mopped, mudOn, steppedOver } from './tracks.js';
import { STORM, clockLost } from './storm.js';
import { MAN, SNOW, buildMan, manBegins, manToday, snowFalls, toShovel } from './snow.js';
import { beginLine, lineDue, linePieces, teaDue, teaServed } from './cold.js';
import { flyFloor, flyOn, flyTo, startle } from './fly.js';
import { burst, heapLies, lastLeaf, leafIn, leapBegins, leapDay, sweptTo, takeOff, toSweep, toSweepAgain } from './leaves.js';
import { FANS, bossFanOn, fansTurn, itFanOn, turnFan } from './fans.js';
import { binStrike, emptyBasket, missedNow, sweepMissed, toEmpty } from './desk.js';
import { treeLook } from './season.js';
import { dryNow, hubertIs } from './hubert.js';
import { freePlane, ladderInIT, planeDown, planeUp, throwPlane } from './paperplane.js';
import { DAY, GIVEN, elevBroken, given } from '../week/calendar.js';
import { blocks, isOut } from './broken.js';
import { kindOf, open } from './unlock.js';
import { LIVES } from '../lives/index.js';
import { LAMP_MORNING, LAMP_WEEK } from '../lives/egon.js';
import { GUEST_LIVES } from '../lives/guests.js';

// Everybody's own day (stage/EIGENLEBEN.md in the working copy).
//
// The everyday (sim/everyday.js) knows what people are like - how much they
// phone, talk, walk - and draws from one menu for all of them. This is what
// one of them does and nobody else does: the times they keep (rituals), what
// they do when they have nothing to do (habits), what they come up to the IT
// floor for (visits), when they come and go (daytime). A person's life is a
// file in src/lives/, data and steps only; this runs it.
//
// It runs in the game alone, like the goings and the noticing: the everyday
// asks it through hooks the game sets (hooks.lifeDeed, hooks.lifeVisits,
// hooks.daytime, hooks.skipsLunch, hooks.lifeHolds, hooks.lifeKeeps, hooks.lifeRefuses,
// hooks.appointment, hooks.cupOf in src/embed.js), so the recorded days and
// the director page never meet it.
// It draws its own dice, seeded from the everyday's; it starts nothing in a
// leap or a jump, where nobody sees it; and what it starts is one of the
// everyday's errands (begin()), out of which a scene takes its people as out
// of any other.
//
// What comes with time is the `open` of a ritual, a habit or a visit, a
// condition sim/unlock.js answers.
//
// A LIFE FILE (src/lives/<id>.js) holds:
//   cup        what they drink from at the desk, instead of a mug
//   refuses    the everyday's desk deeds they never do ('phone')
//   share      how often a habit is drawn rather than the everyday's menu
//   holdVisits a condition under which they do not come up at all
//   daytime    [{ arrive, leave, open }]: the first that holds replaces
//              the house's DAYTIME (only in the game: the recorded days keep it)
//   noLunch    [{ open }]: while one holds, the canteen is left out (a ritual
//              has them eat at their place; hooks.skipsLunch)
//   rituals    once a day in a window of the game's minutes, `at: [from, to]`
//   habits     drawn by weight when they have nothing to do
//   visits     what brings them up to the IT floor, in place of VISITS
//   trips      for the IT floor's own: what takes them off it for a while,
//              `floor` where it goes, `steps` what the house's figure does
//              there, `back` what they do on coming up again (tickTrip)
//   counter    what they do at the canteen's counter before they take their
//              dish, `food` the dish then (hooks.atCounter, sim/offstage.js
//              mealAt): no ritual, since it is the lunch the house plans
//   routineWeek for the IT floor's own: [{ at, name, days }], a line of the
//              floor's routine (sim/life.js ROUTINE) at minute `at` played
//              in its place on the weekdays `days` has a list for, in the
//              floor's own step words; an empty list leaves the line out
// and every one of the rituals, habits, visits, trips and counter is
//   { name, at, days, open, place, floor, w, again, where, keeps, awaits, steps }
// (`keeps` true, or t => whether the meeting is on: see keepsNow; `gathers`:
// several meet at the place, each at a spot of their own, so nobody waits for
// it to be free - Chantal's circle at the meeting table)
// `at` the game's minutes it may begin in, `days` the weekdays (0 Monday);
// `place` has to be free, `floor` is where they have to be for a habit;
// `again` how many game minutes a habit or a visit waits before it is likely
// again (AGAIN unless it says; 600 is once a day);
// `keeps` a ritual that meets somebody coming at a fixed hour (Blaschke on
// Tuesdays), and every one that is what a single weekday is about: while its
// window is open and it has not been, no new habit or visit is begun, or one
// begun just before it outlasts the window (Markus on the phone upstairs
// missed his second printer duel);
// `when` a ritual that begins only once what it is for is there, asked of the
// tools below each time it is tried (the courier in the house); a habit with
// one is never drawn: it goes before the others as soon as it holds (the mud
// in the reception), and `again` keeps two of them apart;
// `where: 'og2'` is a ritual of somebody from
// another floor that is played on the IT floor; `steps` is the everyday's
// steps (sim/everyday.js stepsFor), or a function of the tools below.

export const LIFE = { on: false, clock: 0, done: {}, next: {}, log: [], jumping: false, observed: new Set(), cues: {} };
let lifeDice = rng(1), dayKey = -1, dayTimes = {};
export const lifeSeed = everySeed => (everySeed ^ 0x2545f491) >>> 0;
const spell = (a, b) => a + lifeDice() * (b - a);
const oneOf = list => list[Math.floor(lifeDice() * list.length)];

/** What a life's steps may use when they are written out. */
export const lifeTools = {
  spell: (a, b) => spell(a, b),
  oneOf: list => oneOf(list),
  chance: p => lifeDice() < p,
  get rain() { return WEATHER.now === 'rain'; },
  /** Whether it is coming down out there at all, wet or white. */
  get wet() { return WEATHER.now === 'rain' || snowFalls(); },
  get time() { return env.time; },
  /** Whether a guest is in the house on that floor just now (a guest's `when`). */
  guestOn: (id, floor) => { const o = guestFigure(id); return !!o && o.visible && (o.round || o.on) && o.floor === floor; },
  /** Whether a guest has come to the place and stands there (within `near`
   *  pixels): for an ['until'] that waits for them to meet them. */
  guestNear: (id, place, near = 40) => {
    const o = guestFigure(id), q = PLACES[place];
    return !!o && !!q && o.visible && (o.round || o.on) && o.floor === q.floor && !o.path.length && Math.abs(o.x - q.x) < near;
  },
  /** Whether somebody of the house is at a place just now with nothing on
   *  hand, free to answer (Gabi back behind her counter, off the phone): for
   *  an ['until'] before a ['react']. */
  there: (id, place, near = 30) => {
    const p = HOUSE[id], q = PLACES[place];
    return !!p && !!q && p.visible !== false && p.floor === q.floor && !p.path.length && Math.abs(p.x - q.x) < near && !!atLeisure(id);
  },
  /** Whether somebody of the house stands at a place just now, busy or not
   *  (Chantal at the counter with her photos, while Gabi waits for her in a
   *  ritual of her own): `there` without the leisure. */
  near: (id, place, near = 30) => {
    const p = HOUSE[id], q = PLACES[place];
    return !!p && !!q && p.visible !== false && p.floor === q.floor && !p.path.length && Math.abs(p.x - q.x) < near;
  },
  /** Steps: wait until `cond`, but no more than `minutes` of the game's clock
   *  from when the wait begins. An ['until']'s own limit is stage seconds,
   *  which are a game minute each on the auto clock and a sixth of one while
   *  the player watches (WATCH_PACE, src/embed.js). */
  waitFor: (cond, minutes, limit = 900) => { let by = Infinity; return [['do', () => { by = env.time + minutes; }], ['until', () => cond() || env.time > by, limit]]; },
  /** Where a guest is just now: floor, x and whether walking; null if unseen,
   *  or not in the house (whoever is outside counts as visible). */
  // in the house, the lift and the stairs included, where nobody sees them
  guestIn: id => { const o = guestFigure(id); return !!o && !!(o.round || o.on); },
  guestWhere: id => { const o = guestFigure(id); return o?.visible && (o.round || o.on) ? { floor: o.floor, x: o.x, walking: !!o.path.length } : null; },
  /** Whether somebody of the house is in the middle of their life's deed `name`. */
  doing: (id, name) => doingOf(id) === lifeKey(id, name),
  /** Whether a guest's hands are in `pose` just now (Blaschke's ear to the
   *  wall after his two knocks): for an ['until'] that waits for their part. */
  guestPose: (id, pose) => guestFigure(id)?.pose === pose,
  /** The answer the game gave to an event this week, by its place, or null
   *  (week/calendar.js GIVEN): for a deed that goes a little otherwise after
   *  it, where a condition of its own would be a second deed at the same hour. */
  given: id => given(id),
  /** Whether Müller sits at his desk just now: nobody tells an empty chair
   *  about their weekend. */
  get muellerIn() { const m = CH.mueller, q = PLACES.muellerSeat; return !!m && m.visible && !m.off && m.sit && !m.path.length && Math.abs(m.x - q.x) < 12; },
  /** Asks Müller, who has no life of his own to keep a date with, to stay and
   *  listen: true once he sits there with nothing in hand and does `steps`. */
  muellerHears: steps => { const w = LIFE.on && !LIFE.jumping && lifeTools.muellerIn && atLeisure('mueller'); return !!w && begin('mueller', 'meet', [...steps, ['home']], w); },
  /** The IT office's waste paper (sim/desk.js): whether Egon's round is on,
   *  whether he leaves the basket standing, what lies beside it, and the steps
   *  that pick that up and empty it. */
  get toEmpty() { return toEmpty(); },
  get binStrike() { return binStrike(); },
  get missed() { return missedNow().length; },
  sweptUp: ['do', () => sweepMissed()],
  emptied: ['do', () => emptyBasket()],
  /** The boss's green (sim/goings.js): a round of his as steps, a guest's
   *  putt on it, and whether nothing rolls there just now. */
  golf: (how, before) => golfRound(how, before),
  guestPutt: () => guestPutt(),
  get greenFree() { return greenFree(); },
  /** Whether somebody's regard for Müller stands at 'friendly', 'close',
   *  'cool' or 'hostile' (sim/unlock.js REGARD). */
  regard: (who, step) => open({ regard: step }, who),
  /** The boss gets into his car and drives off (sim/golfclub.js): a step. */
  driveOff: ['do', p => { setOff(); Object.assign(p, { visible: false, state: 'gone', plan: [], path: [], wait: 0, doing: null }); }],
  /** What the house does by itself just now, by its id (sim/moments.js), or null. */
  get moment() { return momentNow()?.[0].id ?? null; },
  /** Whether the parcel van is turning in just now (sim/goings.js). */
  get vanComing() { return GOINGS.post?.van.step === 'in'; },
  /** Whether a thing a decision left is drawn just now (render/marks.js). */
  shows: name => !!hooks.thingShown?.(name),
  /** Whether something the house uses is out of order (sim/broken.js
   *  OUT_OF_ORDER, by its id): a life that knows a way round asks. */
  out: id => isOut(id),
  /** A step that notes the game's minute under `name` in LIFE.cues, for a
   *  picture that answers it (render/animals.js: the cat's saucer). Kept for
   *  the day; a cue nobody reads is a deed that shows nothing more. */
  cue: name => ['do', () => { LIFE.cues[name] = env.time; }],
  uncue: name => ['do', () => { delete LIFE.cues[name]; }],
  /** Whether a cue is set just now: for an ['until'] that waits for another's
   *  part (the cake on box K1, src/lives/k1.js). */
  cued: name => LIFE.cues[name] != null,
  /** Steps played only if `cond` holds when they come up, or stepped over to
   *  their end: nobody cuts a cake that never came. The same for the house,
   *  the IT floor's own (whose steps are the act's) and the guests, since
   *  every list keeps a 'do' as it is. */
  onlyIf: (cond, steps) => {
    const end = ['do', () => {}];
    return [['do', p => { if (cond()) return; const q = p.act?.steps ?? p.plan, i = q.indexOf(end); if (i >= 0) q.splice(0, i + 1); }], ...steps, end];
  },
  /** The snow (sim/snow.js): whether there is a path to shovel; whether there
   *  is enough of it for a snowman today that nobody has begun or finished,
   *  that two are on their way to build him, how far he is and one more step
   *  of him. */
  get toShovel() { return toShovel(); },
  get manDay() { return manToday() && SNOW.man.built < MAN.steps; },
  manBegins: ['do', () => manBegins()],
  manAt: n => SNOW.man.built >= n,
  build: n => ['do', () => buildMan(n)],
  /** The leaves (sim/leaves.js): whether they are to be swept together, for
   *  the first time or again, one more stroke, and the last one that comes
   *  down; whether Lena is to jump in, and the steps of it. */
  get toSweep() { return toSweep(); },
  get toSweepAgain() { return toSweepAgain(); },
  /** The cold (sim/cold.js): whether Frau Elster has a line to stick on the
   *  floor today, that she begins with it and how much of it is down; whether
   *  Gabi has tea to make, and that it stands there. */
  get lineDue() { return lineDue(); },
  lineBegins: ['do', () => beginLine()],
  lineAt: n => linePieces() >= n,
  get teaDue() { return teaDue(); },
  teaServed: ['do', () => teaServed()],
  /** The fly (sim/fly.js): which floor she is on, whether she sits on that
   *  head or thing, a step that sends her there, and one that has her off. */
  flyOn: id => flyOn(id),
  flyTo: id => ['do', () => flyTo(id)],
  flyAt: floor => flyFloor() === floor,
  flyOff: ['do', () => startle()],
  swept: (side, x) => ['do', () => sweptTo(side, x)],
  lastLeaf: ['do', () => lastLeaf()],
  get leapDay() { return leapDay(); },
  get leafHeap() { return heapLies(); },
  leapBegins: ['do', () => leapBegins()],
  takeOff: ['do', p => takeOff(p)],
  burst: by => ['do', () => burst(by)],
  leafIn: (id, minutes) => ['do', () => leafIn(id, minutes)],
  /** Hubert in the corridor lets his leaves hang (sim/hubert.js). */
  get hubertDry() { return hubertIs() === 'own' && dryNow() > 0; },
  /** Kevin's paper plane (sim/paperplane.js): thrown on Monday, whether it is
   *  in the lamp over the office, got out on Friday, whether it has come down;
   *  and Egon's ladder under that lamp. */
  throwPlane: ['do', () => throwPlane()],
  freePlane: ['do', () => freePlane()],
  get planeUp() { return planeUp(); },
  get planeDown() { return planeDown(); },
  ladderInIT: on => ['do', () => ladderInIT(on)],
  /** What the trees wear (sim/season.js), or null without a season. */
  get trees() { return treeLook(); },
  /** The fans of the summer (sim/fans.js): whether they turn, the one
   *  between Kevin and Müller, the boss's, and whom the first of these blows
   *  at from now on (-1 Kevin, 1 Müller, 0 it swings again). */
  get fansTurn() { return fansTurn(); },
  get itFan() { return itFanOn(); },
  get bossFan() { return bossFanOn(); },
  fanAt: way => FANS.it === way,
  turnFan: way => ['do', () => turnFan(way)],
  /** The lights went out when the mast was hit, not long ago, and nobody has
   *  seen to the fuse yet (sim/storm.js); and the step that has. */
  get outage() { return clockLost(); },
  mended: ['do', () => { STORM.mended = true; }],
  /** The mud on a floor in fresh prints, a round with the mop over all of it,
   *  and whoever walks across it afterwards (sim/tracks.js). The bucket goes
   *  with the deed `name`, whatever ends it. */
  mud: floor => mudOn(floor),
  mopUp: (floor, most) => mopUp(floor, most),
  mopped,
  steppedOver: floor => steppedOver(floor),
  caught: floor => ['do', () => caught(floor)],
  bucketDown: (id, name, floor, x, y) => ['do', () => bucketDown(floor, x, y, () => doingOf(id) === lifeKey(id, name))],
  bucketUp: ['do', () => bucketUp()],
  // down by the floor in one of the low ways (LOWS in art/figures.js:
  // 'kneel', 'crouch' ...) and up again; for the house's figures, whose
  // steps have no word for it
  /** Straight there, on the same floor and with nothing in between: a walk
   *  of the house goes out to the lane first and round what stands. */
  straight: (x, y) => ['do', p => { p.path = [{ x, y, way: true }]; p.sit = false; p.pose = 'idle'; }],
  low: kind => ['do', p => { p.sit = true; p.ground = kind; }],
  rise: ['do', p => { p.sit = false; p.ground = false; p.pose = 'idle'; }],
  /** A step: the first of `who` (the IT floor's own, the dog among them) who
   *  is there shows `kind` - a call across the floor, a head turned. Nobody
   *  there, nothing shown. */
  bubble: (who, kind) => ['do', () => { const c = [who].flat().map(id => CH[id]).find(c => c?.visible && !c.off && !c.inElev && !c.upstairs); if (c) emote(c, kind, 1.8); }],
};

/** The lines of the IT floor's routine a life has a week of: Egon's lamp
 *  (lives/egon.js LAMP_WEEK) and a life's own `routineWeek`. */
export const routineWeeks = id => [LAMP_WEEK[id], ...(LIVES[id]?.routineWeek ?? [])].filter(Boolean);
/** The line of the IT floor's routine (sim/life.js ROUTINE) a life plays in
 *  its place today. Asked by sim/loop.js schedule through hooks.routineFor,
 *  which only src/embed.js sets; null keeps the recorded line. An empty list
 *  plays nothing: Markus has gone home by four on a Friday. */
export function lifeRoutine(c, at) {
  const w = LIFE.on && routineWeeks(c.id).find(w => w.at === at);
  if (!w) return null;
  const steps = w.days[DAY]?.(lifeTools);
  return steps ? cc => run(cc, steps, w.name) : null;
}
/** At the canteen's counter, before the dish is taken (hooks.atCounter,
 *  sim/offstage.js mealAt): a life's `counter` deed of the day, in the
 *  house's step words, and the dish it ends with. Asked as the lunch is
 *  planned; the deed's line and the camera's look come when it is played. */
export function lifeAtCounter(p) {
  const id = p.id, d = LIFE.on && !LIFE.jumping && (LIVES[id]?.counter ?? []).find(x => LIFE.done[`${id}:${x.name}`] === undefined && openNow(id, x));
  if (!d) return null;
  LIFE.done[`${id}:${d.name}`] = env.time;
  const begun = ['do', q => { LIFE.log.push([LIFE.clock, id, d.name, env.time]); lookHere(id, { ...d, place: 'counter' }, { floor: q.floor, p: q }); }];
  return { steps: [begun, ...stepsOf(id, d)], food: d.food ?? null };
}
/** What a week's line has standing on the IT floor at the day's start
 *  (lives/egon.js LAMP_MORNING): only if the day begins before the line's
 *  hour has gone by, or the ladder would wait for a man who is not coming. */
export function lifeMorning() {
  for (const [id, days] of Object.entries(LAMP_MORNING)) {
    const w = LAMP_WEEK[id];
    if (env.time < w.at + LATE_ROUTINE) for (const name of days[DAY] ?? []) LIFE.cues[name] = env.time;
  }
}
/** How late a routine's line may still begin (sim/loop.js schedule). */
export const LATE_ROUTINE = 90;

/** Where the dog wants to be for one of the lives (hooks.petWants, set by
 *  src/embed.js and asked by week/week.js petLife, so the recorded days never
 *  see it): in front of the IT floor's microwave while Bernd from sales warms
 *  his fish there, and until he goes (stage/EIGENLEBEN.md Part D). The
 *  secret dog still hides from the boss first. */
export const DOG_FISH = { x: 194, y: 129, near: 16 };
export function petWants() {
  if (!LIFE.on) return null;
  const b = guestFigure('bernd'), m = PLACES.micro;
  if (!b?.visible || !b.round || b.on || b.floor !== 'og2' || b.path.length || Math.abs(b.x - m.x) > DOG_FISH.near) return null;
  return [DOG_FISH.x, DOG_FISH.y, 'sit'];
}

// ---------- off the IT floor for a while ----------
// A trip of one of the IT floor's own (stage/EIGENLEBEN.md, Kevin 19 and 20):
// down the stairs as they would go home, the house's figure walks it on its
// floor (hooks.tripOf, asked by sim/offstage.js think as they leave), goes
// up again (goUp), and the IT floor's figure comes out of the stairwell and
// does `back`. It is asked where a habit is (lifeDeed, whenever they have
// nothing to do) and goes ahead on `chance`: one an hour at most (`gap` game
// minutes), never with the routine due within `clear`, and the routine
// waits while one is under way (hooks.routineHeld, sim/loop.js schedule) -
// or a line of it would walk the figure the house has not given back.
// Whatever brings them back first (a scene, a jump) ends the trip; `most`
// seconds of the stage's own end it in any case.
export const TRIP = { gap: 60, clear: 15, chance: 0.2, most: 240 };
function startTrip(id, life, w) {
  if (LIFE.trip || SCENE.id || HELD.power || GALA.on || env.time - LIFE.lastTrip < TRIP.gap || nextCall(id) - env.time <= TRIP.clear) return false;
  // `often`: on what share of the days a trip happens at all, rolled once a day
  const d = pick(id, life.trips.filter(d => openNow(id, d) && (LIFE.today[`${id}:${d.name}`] ??= lifeDice() < (d.often ?? 1)) && (!d.place || spotFree(d.place, id))));
  if (!d || lifeDice() > TRIP.chance) return false;
  if (!leave(id, w)) return false;
  LIFE.trip = { id, d, state: 'leaving', since: LIFE.clock };
  LIFE.done[`${id}:${d.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, d.name, env.time]);
  return true;
}
function leave(id, w) {
  const way = STAIR_PEOPLE.has(id) ? 'stairs' : 'elev';
  if (!run(w.p, [['stand'], ['prop', null], ['go', way], [`${way}In`]], 'everyday')) return false;
  LIFE.lastTrip = env.time;
  return true;
}
/** A trip a day's line asks for (sim/noticing.js: Kevin on the treadmills
 *  after rep_ceo_story_2c). A `go` of the IT floor's own knows the IT floor
 *  alone, so whatever takes one of them to another floor goes this way. The
 *  deed's own clock decides, so no dice and no gap; and it is no habit of
 *  theirs: no look of the camera, nothing for the notebook to have watched.
 *  `d` is { floor, place, steps } with the steps drawn already. */
export function sendOff(id, d, w) {
  if (!LIFE.on || LIFE.trip || SCENE.id || HELD.power || GALA.on || nextCall(id) - env.time <= TRIP.clear || (d.place && (!spotFree(d.place, id) || blocks(d.place)))) return false;
  if (!leave(id, w)) return false;
  LIFE.trip = { id, d: { ...d, asked: true }, state: 'leaving', since: LIFE.clock };
  return true;
}
/** Where the house's figure goes instead of home (hooks.tripOf): the trip's
 *  floor and its plan from where the stairs leave it. */
export function tripOf(p) {
  const tr = LIFE.trip;
  if (!LIFE.on || tr?.id !== p.id || tr.state !== 'leaving') return null;
  tr.state = 'away';
  const d = tr.d;
  if (d.asked) return { floor: d.floor, plan: there => [...stepsFor(p.id, false, d.floor, d.steps), ...goUp(there)] };
  const look = ['do', () => lookHere(p.id, { ...d, ritual: true }, { floor: d.floor, p })];
  return { floor: d.floor, plan: there => [...stepsFor(p.id, false, d.floor, [look, ...stepsOf(p.id, d)]), ...goUp(there)] };
}
/** The routine waits for a trip under way (hooks.routineHeld). */
export const routineHeld = c => LIFE.on && LIFE.trip?.id === c.id;
function tickTrip() {
  const tr = LIFE.trip;
  if (!tr) return;
  const c = CH[tr.id], p = HOUSE[tr.id], back = () => LIFE.trip = null;
  // the evening, or a mode that is not the day: nothing to come back to
  if (!c || !p || GALA.on || S.mode !== 'life') return back();
  const off = c.off || !c.visible;
  // the walk to the stairs taken from him (a scene, the end of the day)
  if (tr.state === 'leaving') { if (!off && !c.act) back(); return; }
  // brought back by something else: a scene, a jump's arrival
  if (!off) return back();
  if (p.state === 'scene') { tr.taken = true; return; }
  if (p.state === 'gone' || p.state === 'out') return back();
  if (p.state === 'up' && !c.act && !SCENE.returns.some(r => r.id === tr.id)) {
    const steps = tr.taken ? [['home']] : typeof tr.d.back === 'function' ? tr.d.back(lifeTools) : tr.d.back ?? [['home']];
    const way = STAIR_PEOPLE.has(tr.id) ? 'stairs' : 'elev';
    if (run(c, [[`${way}Out`], ...stepsFor(tr.id, true, 'og2', steps)], 'everyday')) back();
    return;
  }
  // a scene that let him go walks him out of the house, and a deed that
  // outlasts its time is cut short: up to the IT floor now
  const up = p.plan.some(st => st[0] === 'hide' && st[1] === 'up');
  if (p.state === 'free' && !up && (tr.taken || LIFE.clock - tr.since > TRIP.most)) { tr.taken = true; p.plan = goUp(p); }
  if (LIFE.clock - tr.since > 2 * TRIP.most) {
    // whatever holds the house's figure: he is back at his desk, and the house lets go of its copy
    if (run(c, [[`${STAIR_PEOPLE.has(tr.id) ? 'stairs' : 'elev'}Out`], ...stepsFor(tr.id, true, 'og2', [['home']])], 'everyday')) back();
  }
}

/** A new day in the game. `observed` is what the player has already
 *  watched them do (the archive's list): the tour looks at the rest first. */
export function resetLives(seed, observed = []) {
  lifeDice = rng(seed);
  Object.assign(LIFE, { on: true, clock: 0, done: {}, next: {}, log: [], jumping: false, observed: new Set(observed), cues: {}, trip: null, lastTrip: -1e9, today: {} });
  dayKey = -1;
  resetGolfCar();
  planGuests();
}
export function endLives() { LIFE.on = false; resetGolfCar(); }

// ---------- the line under the picture ----------
export const lifeKey = (id, name) => `life.${id}.${name}`;
/** The steps of a deed, between two marks: the first says what they are
 *  doing, the last that it is over. A scene that takes them puts another
 *  plan in its place, and the mark no longer belongs to the plan they follow. */
function marked(key, steps) {
  // the way back to the desk is no longer the deed
  const home = steps.at(-1)?.[0] === 'home' ? steps.length - 1 : steps.length;
  return [['do', p => { p.doing = key; p.doingOf = p.act ?? p.plan; }], ...steps.slice(0, home), ['do', p => { if (p.doing === key) p.doing = null; }], ...steps.slice(home)];
}
/** What somebody is doing of their own right now, by key, or null. */
export function doingOf(id) {
  const w = seen(id);
  if (!w || heldNow(w.p)) return null;
  const p = w.p;
  if (!p.doing || (p.act ?? p.plan) !== p.doingOf) return null;
  return p.act || p.plan?.length || p.path.length || p.wait > 0 ? p.doing : null;
}
// ['react', who, steps] as in a guest's deed: somebody near answers, or nobody
const stepsOf = (id, d) => marked(lifeKey(id, d.name), (typeof d.steps === 'function' ? d.steps(lifeTools) : d.steps).map(st => (st[0] === 'react' ? ['do', p => react(p, st[1], st[2])] : st)));
const inWindow = (at, t = env.time) => !at || (t >= at[0] && t < at[1]);
const openNow = (id, d) => inWindow(d.at) && (!d.days || d.days.includes(DAY)) && open(d.open, id);
/** A ritual that `keeps` its person is due, or will be within KEEP_LEAD
 *  minutes, and has not been: a habit or a visit begun just before the window
 *  runs into it (Egon's mop on the first floor, begun at 8:02, took him past
 *  Blaschke's whole window; ten game minutes is a minute of the stage's while
 *  the player watches). */
export const KEEP_LEAD = 12;
/** `keeps` is true, or asks the lives' tools whether the meeting is on at
 *  all: Markus keeps to his desk for the printer-leasing man only while the
 *  man is in the house, not for a whole hour of a Tuesday he never comes. */
const keepsNow = r => r.keeps === true || (typeof r.keeps === 'function' && r.keeps(lifeTools));
const kept = id => (LIVES[id]?.rituals ?? []).some(r => r.keeps && LIFE.done[`${id}:${r.name}`] === undefined
  && openNow(id, { ...r, at: r.at && [r.at[0] - KEEP_LEAD, r.at[1]] }) && keepsNow(r));
/** A deed on a floor of the house is not begun while its person is up on the
 *  IT floor as one of its own: their `home` there is the lift, which hands
 *  them back to the house and drops the rest of the deed (Gabi's duck, begun
 *  at the coffee machine upstairs, came down as nothing). */
/** The everyday takes nobody away from their place while such a ritual is
 *  close (hooks.lifeKeeps, sim/everyday.js decide): Egon's errand to the far
 *  end of the basement took 8:04 to 8:13 and Blaschke's window with it. */
export const lifeKeeps = id => LIFE.on && !LIFE.jumping && kept(id);
/** Whether such a ritual is due or close at that minute of today (hooks.keptAt):
 *  nobody calls them away for it, and they do not set out for the call. */
export const keptAt = (id, minute) => LIFE.on && (LIVES[id]?.rituals ?? []).some(r => r.keeps && r.at && LIFE.done[`${id}:${r.name}`] === undefined
  && inWindow([r.at[0] - KEEP_LEAD, r.at[1]], minute) && openNow(id, { ...r, at: null }) && keepsNow(r));
/** The ritual that keeps them, begun the moment they are free and what it
 *  waits for is there - not on the next of tickLives' tries, two to five
 *  seconds on: the vendor sits on the bench for twenty, and a desk deed of
 *  the everyday took the moment once a parcel round had let Gabi go. */
function keptNow(id, w) {
  const r = (LIVES[id]?.rituals ?? []).find(r => r.keeps && r.where !== 'og2' && LIFE.done[`${id}:${r.name}`] === undefined && openNow(id, r)
    && (!r.when || r.when(lifeTools)) && !upstairs(r, w) && (!r.place || r.gathers || spotFree(r.place, id, false)));
  return !!r && start(id, { ...r, ritual: true }, w);
}
const upstairs = (d, w) => w.own && !!d.place && PLACES[d.place]?.floor !== w.floor;

/** The tour comes to look: at a ritual, and at whatever the player has never
 *  watched them do. Only while it is the director's choice (render/camera.js
 *  glance is refused while the camera rests on the IT floor). */
function lookHere(id, d, w) {
  const fresh = !LIFE.observed.has(lifeKey(id, d.name));
  if (!fresh && !d.ritual) return;
  const q = d.place && PLACES[d.place];
  hooks.glance?.({ floor: q?.floor ?? w.floor, x: q?.x ?? w.p.x, rare: fresh, lookHold: 9 });
}

function start(id, d, w) {
  if (!begin(id, `life:${d.name}`, stepsOf(id, d), w)) return false;
  LIFE.done[`${id}:${d.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, d.name, env.time]); if (LIFE.log.length > 400) LIFE.log.shift();
  lookHere(id, d, w);
  return true;
}

// ---------- what the everyday asks ----------
/** Somebody has nothing to do (hooks.lifeDeed, sim/everyday.js decide): one
 *  of their habits, or false and the everyday's menu decides. */
export function lifeDeed(id, w) {
  const life = LIVES[id];
  if (!LIFE.on || LIFE.jumping) return false;
  // a ritual that keeps them goes before a going that is due (the goings
  // wait for it, sim/goings.js atDesk)
  // and while one is close, any other ritual that is due goes before a desk
  // deed: the everyday fills every pause with one then (decide), and
  // tickLives found Elster free for her airing only at its window's end, as
  // Holger stood at her desk for the toner
  if (kept(id)) return keptNow(id, w) || (life?.rituals ?? []).some(r => ritualNow(id, r));
  if (goingWants(id)) return false;
  if (w.own && life?.trips && startTrip(id, life, w)) return true;
  if (!life?.habits) return false;
  if (seesTo(id, w)) return true;
  if (lifeDice() > (life.share ?? 0.55)) return false;
  const pool = life.habits.filter(h => !h.when && openNow(id, h) && !upstairs(h, w) && (!h.place || spotFree(h.place, id)) && (!h.floor || h.floor === w.floor));
  const h = pick(id, pool);
  return !!h && start(id, h, w);
}
/** By weight; what was done lately counts little, what the player has never
 *  watched a little more. */
/** In game minutes, the pause before a habit or a visit is likely again: the
 *  stage's own seconds run unevenly while it leaps and catches up. */
export const AGAIN = 60;
const lately = (id, d) => env.time - (LIFE.done[`${id}:${d.name}`] ?? -1e9) < (d.again ?? AGAIN);
// kept strictly: when everything open was done lately, the everyday's own
// menu decides (typing, the phone, a word with a neighbour). Only making it
// unlikely had Frau Elster at her adding machine three times in five minutes,
// the only habit left in the pool.
const damp = (id, d) => (lately(id, d) ? 0 : 1);
function pick(id, pool) {
  const weights = pool.map(h => {
    return (h.w ?? 1) * damp(id, h) * (LIFE.observed.has(lifeKey(id, h.name)) ? 1 : 1.5);
  });
  const sum = weights.reduce((s, x) => s + x, 0);
  if (!sum) return null;
  let r = lifeDice() * sum;
  for (let i = 0; i < pool.length; i++) if ((r -= weights[i]) <= 0) return pool[i];
  return null;
}

/** What brings somebody up to the IT floor (hooks.lifeVisits, sim/everyday.js
 *  bringSomebody), in the everyday's shape [name, weight, spot, steps]; null
 *  leaves it to the everyday's VISITS. A life's visits take the place of the
 *  everyday's, or with `addsVisits` come on top of them: the extras share
 *  the kitchen's three (KITCHEN) and keep them. */
export function lifeVisits(id, base = []) {
  const life = LIVES[id];
  if (!LIFE.on || LIFE.jumping || !life?.visits) return null;
  // what keeps them downstairs for now (Egon's visits wait out a high aggro)
  if (life.holdVisits && open(life.holdVisits, id)) return [];
  // and nothing upstairs while a ritual that keeps them is due
  if (kept(id)) return [];
  const own = life.visits.filter(v => openNow(id, v)).map(v => [v.name, () => (v.w ?? 1) * damp(id, v), v.place, () => { noteVisit(id, v); return stepsOf(id, v); }]);
  return life.addsVisits ? [...base, ...own] : own;
}
function noteVisit(id, v) {
  LIFE.done[`${id}:${v.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, v.name, env.time]); if (LIFE.log.length > 400) LIFE.log.shift();
}

/** When somebody comes and goes (hooks.daytime, sim/offstage.js daytimeOf).
 *  Asked every step, so it is worked out once a game minute. */
export function lifeDaytime(id) {
  if (!LIFE.on) return undefined;
  const t = Math.floor(env.time);
  if (t !== dayKey) {
    dayKey = t; dayTimes = {};
    for (const [who, life] of Object.entries(LIVES)) {
      const hit = life.daytime?.find(x => open(x.open, who));
      if (hit) dayTimes[who] = [hit.arrive ?? DAYTIME[who][0], hit.leave ?? DAYTIME[who][1]];
    }
  }
  return dayTimes[id];
}
/** Whether somebody leaves the canteen out today (hooks.skipsLunch, sim/offstage.js):
 *  a life's `noLunch`, the conditions under which a ritual of its own has them
 *  eat at their place. */
export const lifeSkipsLunch = id => LIFE.on && !!LIVES[id]?.noLunch?.some(x => open(x.open, id));
/** Whether somebody is in the middle of a ritual that keeps them
 *  (hooks.lifeHolds): the IT floor's own day does not call them away from it. */
export const lifeHolds = id => LIFE.on && !!LIVES[id]?.rituals?.some(r => r.keeps && doingOf(id) === lifeKey(id, r.name));
/** The appointment somebody is keeping, by its name, or null: a ritual that
 *  keeps them, or a line of their own week on the IT floor. Nobody passing by
 *  starts a word with them then (hooks.appointment, sim/everyday.js smallTalk)
 *  except whoever keeps the same one: a colleague's chat turned Chantal round
 *  at her microphone, and Kevin talked to her back. */
export function lifeAppointment(p) {
  if (!LIFE.on || !p.id) return null;
  const line = p.act && routineWeeks(p.id).find(w => w.name === p.act.label);
  return line?.name ?? LIVES[p.id]?.rituals?.find(r => r.keeps && doingOf(p.id) === lifeKey(p.id, r.name))?.name ?? null;
}
/** The everyday's desk deeds somebody never does (hooks.lifeRefuses). */
export const lifeRefuses = (id, deed) => !!LIVES[id]?.refuses?.includes(deed);
/** What somebody drinks from at the desk (hooks.cupOf). */
export const cupOf = id => LIVES[id]?.cup;

// ---------- the times they keep ----------
/** The frame the player sees (src/embed.js stageFrame), never in a leap. */
export function tickLives(dt) {
  if (!LIFE.on) return;
  LIFE.clock += dt;
  tickTrip();
  tickGolfCar();
  sonStays();
  // no lighting phase here: a ritual's window is its own, and people arrive
  // before the day's light and leave after it (Elster at 7:38, Gabi at 17:00)
  if (GALA.on || S.mode !== 'life' || env.clock !== 'game' || SCENE.id || HELD.power) return;
  for (const [id, life] of Object.entries(LIVES)) {
    for (const r of life.rituals ?? []) {
      const k = `${id}:${r.name}`;
      if (LIFE.done[k] !== undefined || LIFE.clock < (LIFE.next[k] ?? 0) || !openNow(id, r)) continue;
      // no die for one that is not on: the snowman and the heap of leaves,
      // asked on a day without either, moved everybody else's
      if (r.when && !r.when(lifeTools)) { LIFE.next[k] = LIFE.clock + 2; continue; }
      LIFE.next[k] = LIFE.clock + spell(2, 5);
      ritualNow(id, r);
    }
    // asked at every pause alone (lifeDeed) Egon had the mud in the reception
    // before him twice in five mornings
    if (life.habits?.some(h => h.when) && LIFE.clock >= (LIFE.next[id] ?? 0)) {
      LIFE.next[id] = LIFE.clock + 3;
      const w = !kept(id) && !goingWants(id) && atLeisure(id);
      if (w) seesTo(id, w);
    }
  }
  tickGuests();
}
/** One of their rituals begun, if it is due and they are free for it. */
/** What somebody sees to as soon as it is there and they are free (a habit
 *  with `when`): round whoever stands there, but not into a scene. */
function seesTo(id, w) {
  const h = LIVES[id]?.habits?.find(h => h.when && openNow(id, h) && !lately(id, h) && !upstairs(h, w) && !(h.place && onScene(PLACES[h.place])) && h.when(lifeTools));
  return !!h && start(id, { ...h, ritual: true }, w);
}
function ritualNow(id, r) {
  if (LIFE.done[`${id}:${r.name}`] !== undefined || !openNow(id, r)) return false;
  // `when`: begun only once what it waits for is there (the courier in the house)
  if (r.when && !r.when(lifeTools)) return false;
  const d = { ...r, ritual: true };
  if (r.where === 'og2') return upToIt(id, d);
  const w = atLeisure(id);
  return !!w && !upstairs(r, w) && (!r.place || r.gathers || spotFree(r.place, id, false)) && start(id, d, w);
}

// ---------- the guests' own ----------
// The guests (sim/guests.js) have no everyday menu: their day is a table of
// rounds. What they do of their own (src/lives/guests.js) is asked here, in
// the frame, while one of the house's guests stands at their own place with
// nothing before them; a visitor's signs join a round as it begins
// (guestRound, hooks.guestRound), and rounds of their own join the day once
// it has begun (planGuests). Each is { name, at, days, open, place, w, again,
// steps } like a life's, with the steps in the words of sim/guests.js
// deedSteps and one more: ['react', who, steps], somebody nearby answers.

/** How often a guest at their place does something of their own rather than nothing. */
export const GUEST_SHARE = 0.35;
/** Between two looks at a guest who could do something, in the stage's seconds. */
const GUEST_ASK = [6, 14];
/** How near somebody has to be to answer a guest (['react']) or to be met. */
export const NEAR = 90;
/** Not this close to going home, or to the next round. */
const GUEST_MARGIN = 10;

/** Whether a guest of the house stands at their own place with nothing
 *  before them: not kept elsewhere by a line, not stepped aside for a scene. */
export function guestAtHome(g, d = TODAY[g?.walkOn]) {
  return !!g && !!d?.home && g.round && !g.on && g.visible && g.state === 'free' && !g.plan.length && !g.path.length && !(g.wait > 0) && !g.waits && !g.aside && g.homeIs === d.home;
}
/** Whether nobody stands at the place, of the house or of the guests. */
function guestRoom(place, g) {
  if (!place) return true;
  const q = PLACES[place];
  if (!q || !spotFree(place)) return false;
  if (q.floor === 'og2' && walkersOnFloor() + EVERY.visits.length >= WALKERS_MOST) return false;
  return !allGuests().some(o => o !== g && o.visible && (o.round || o.on) && o.floor === q.floor && Math.abs((o.path.at(-1)?.x ?? o.x) - q.x) < 15 && Math.abs((o.path.at(-1)?.y ?? o.y) - q.y) < 10);
}
/** Their own place's pose again, without a step: a deed that never left it. */
const homePose = (g, [, pose, inHand, o = {}]) => ['pose', pose, inHand || ROUNDS[g.walkOn].carries || null, o.dir || 0, !!o.sit, false];
/** The end of such a deed. A scene may have put them aside meanwhile
 *  (sim/guests.js guestsAside), and the pose would sit them where they were
 *  pushed to, in the air (the hipster beside the beanbag, sq_workout_1):
 *  still aside, the scene's end takes them home (guestsBack); moved, they
 *  walk back to their place. */
function homeAgain(g, home) {
  const x = g.x, y = g.y;
  return ['do', o => {
    if (o.aside) return;
    o.plan.unshift(...(Math.abs(o.x - x) < 1 && Math.abs(o.y - y) < 1 ? [homePose(o, home)] : homeSteps(o, o.floor, home)));
  }];
}
const writtenOut = d => (typeof d.steps === 'function' ? d.steps(lifeTools) : d.steps).map(st => (st[0] === 'react' ? ['do', g => react(g, st[1], st[2])] : st));
const noteGuest = (id, d) => { LIFE.done[`${id}:${d.name}`] = env.time; LIFE.log.push([LIFE.clock, id, d.name, env.time]); if (LIFE.log.length > 400) LIFE.log.shift(); };

/** A guest's deed, from their place: back to it after, or out of the house
 *  (`leaves`, the deed that ends their day). */
function startGuest(id, g, d, deed) {
  const list = writtenOut(deed), moves = list.some(st => st[0] === 'go' || st[0] === 'at');
  const [steps, floor] = deedSteps(g, g.floor, list);
  if (deed.leaves) { d.out = Math.min(d.out ?? Infinity, env.time); g.plan = [...steps, ...leaveSteps(g, floor)]; }
  else g.plan = [...steps, ...(moves ? homeSteps(g, floor, d.home) : [homeAgain(g, d.home)])];
  noteGuest(id, deed);
}

/** Who of the house counts on this guest to answer them (`awaits`, a list of
 *  guests beside `keeps`), from KEEP_LEAD minutes before the ritual's window
 *  until it is over: they begin nothing of their own and answer nobody else.
 *  A guest has no `keeps`; the new man in controlling was asking Frau Elster
 *  something when Chantal held up the one apple he reaches for. */
export function awaitedBy(id) {
  for (const [who, l] of Object.entries(LIVES)) for (const r of l.rituals ?? []) {
    if (!r.awaits?.includes(id)) continue;
    if (doingOf(who) === lifeKey(who, r.name) || (LIFE.done[`${who}:${r.name}`] === undefined && openNow(who, { ...r, at: [r.at[0] - KEEP_LEAD, r.at[1]] }))) return who;
  }
  return null;
}

/** Somebody near the guest answers: one of the house at leisure (begin, the
 *  everyday's own errand), or a guest at their place. Nobody near, nothing. */
export function react(g, who, steps) {
  if (!LIFE.on || LIFE.jumping) return false;
  const face = x => ['face', g.x < x ? -1 : 1];
  if (ROUNDS[who]) {
    const o = guestFigure(who), d = TODAY[who];
    if (!guestAtHome(o, d) || o.floor !== g.floor || Math.abs(o.x - g.x) > NEAR) return false;
    if ((awaitedBy(who) ?? g.id) !== g.id) return false;
    o.plan = [...deedSteps(o, o.floor, [face(o.x), ...steps])[0], homeAgain(o, d.home)];
    return true;
  }
  const w = atLeisure(who);
  if (!w || w.floor !== g.floor || Math.abs(w.p.x - g.x) > NEAR) return false;
  return begin(who, 'meet', [face(w.p.x), ...steps, ['hands', w.p.pose, w.p.prop ?? null]], w);
}

function tickGuests() {
  const t = env.time;
  for (const [id, life] of Object.entries(GUEST_LIVES)) {
    const g = guestFigure(id), d = TODAY[id];
    if (!guestAtHome(g, d) || (d.out !== null && t > d.out - GUEST_MARGIN) || d.tasks[d.i]?.at - t < GUEST_MARGIN) continue;
    // somebody of the house passes by: met at once, not at the next look
    // (or something happens that they answer: `when`)
    const met = (life.meets ?? []).find(m => {
      if (lately(id, m) || !openNow(id, m)) return false;
      if (m.when) return m.when(lifeTools);
      const w = seen(m.who);
      return !!w && w.floor === g.floor && w.p.path.length > 0 && Math.abs(w.p.x - g.x) < (m.near ?? NEAR / 2);
    });
    if (met && !awaitedBy(id)) { startGuest(id, g, d, met); continue; }
    const k = `guest:${id}`;
    if (LIFE.clock < (LIFE.next[k] ?? 0)) continue;
    LIFE.next[k] = LIFE.clock + spell(...GUEST_ASK);
    // nothing at a place that is out of order (sim/broken.js): a guest's deed
    // has no way of finding it so, it is simply not done
    const r = (life.rituals ?? []).find(x => LIFE.done[`${id}:${x.name}`] === undefined && openNow(id, x) && guestRoom(x.place, g) && !blocks(x.place) && (!x.when || x.when(lifeTools)));
    if (r) { startGuest(id, g, d, r); continue; }
    if (!life.habits || lifeDice() > (life.share ?? GUEST_SHARE) || awaitedBy(id)) continue;
    const h = pick(id, life.habits.filter(x => openNow(id, x) && guestRoom(x.place, g) && !blocks(x.place) && (!x.when || x.when(lifeTools))));
    if (h) startGuest(id, g, d, h);
  }
}

/** A round begins (hooks.guestRound, sim/guests.js roundSteps): one of the
 *  guest's signs that belongs to it may join, after the stop it names. */
export function guestRound(g, task) {
  const id = g.walkOn, signs = GUEST_LIVES[id]?.signs;
  if (!LIFE.on || LIFE.jumping || !signs) return null;
  const k = task.own ?? ROUNDS[id].rounds.findIndex(r => r.stops === task.stops);
  const s = pick(id, signs.filter(x => (x.round === undefined || x.round === k) && openNow(id, x) && lifeDice() < (x.p ?? 1)));
  if (!s) return null;
  noteGuest(id, s);
  return { after: s.after ?? task.stops.length - 1, steps: writtenOut(s) };
}

/** Rounds a guest's life adds to the day, once its answers are known (the
 *  day's start, src/embed.js): after whatever of the day has gone by. */
export function planGuests() {
  // whoever comes to their place only once the player has met them there
  for (const [id, r] of Object.entries(ROUNDS)) if (r.told && (!r.days || r.days.includes(DAY)) && open(r.told, id)) TODAY[id] = { in: r.in + Math.round((lifeDice() - 0.5) * 8), out: r.out, home: r.home, tasks: [], i: 0 };
  for (const [id, life] of Object.entries(GUEST_LIVES)) {
    // on the days they come at all, unless the round names its own
    const more = (life.rounds ?? []).filter(r => (r.days ?? ROUNDS[id].days ?? [DAY]).includes(DAY) && open(r.open, id)).map(r => ({ at: r.at + Math.round((lifeDice() - 0.5) * 8), stops: r.stops, own: r.name }));
    // only for visitors: whoever has a place in the house has their errands from it
    if (!more.length || ROUNDS[id].home) continue;
    const d = TODAY[id] ??= { in: null, out: null, home: null, tasks: [], i: 0 };
    const ahead = [...d.tasks.slice(d.i), ...more.filter(r => r.at > env.time)].sort((a, b) => a.at - b.at);
    d.tasks = [...d.tasks.slice(0, d.i), ...ahead];
  }
}
/** The day the player meets the boss's son (sq_wc_fall_3): he is on the
 *  bench when the scene has closed, whatever weekday it is, and waits until
 *  five; asked down to the server room (answer 1) he has gone with Müller. And
 *  he does not wait for somebody who is off to the golf club; whom Müller has
 *  fetched (answer 2) is back by now. */
function sonStays() {
  if (LIFE.cues.sonMet != null || SCENE.id || GALA.on || GIVEN.get('sq_wc_fall_3')?.ago !== 0) return;
  LIFE.cues.sonMet = env.time;
  const g = guestFigure('junior'), { home, out } = ROUNDS.junior, [place, pose, inHand, o] = home, q = PLACES[place];
  const golfs = GOLF_CAR.since !== null || doingOf('wichtig') === lifeKey('wichtig', 'golf_club');
  vanish(g);
  if (given('sq_wc_fall_3') === 1 || golfs || env.time > out - 20) { delete TODAY.junior; return; }
  TODAY.junior = { in: env.time, out, home, tasks: [], i: 0 };
  Object.assign(g, { round: true, floor: q.floor, x: q.x + (o.dx || 0), y: q.y + (o.dy || 0), dir: o.dir || 1, state: 'free', visible: true, sit: true, pose, prop: inHand, homeIs: home, path: [], plan: [] });
  LIFE.cues.sonCan = env.time;
}
/** A ritual of somebody from another floor that is played on the IT floor:
 *  up by the lift or the stairs, and the IT floor's figure plays it
 *  (sim/everyday.js stepVisits). */
function upToIt(id, d) {
  const c = CH[id], p = HOUSE[id];
  if (!c || !p || !atLeisure(id) || p.floor === 'og2' || !(c.off && !c.act && nextCall(id) - env.time > 12)) return false;
  if (elevBroken() && !STAIR_PEOPLE.has(id)) return false;
  // a full floor holds up a visit, not an appointment: Frau Elster stood at her
  // desk through the birthday round's ten minutes, because Chantal had come to
  // gossip and somebody went to the water cooler
  if (!d.keeps && walkersOnFloor() + EVERY.visits.length >= WALKERS_MOST) return false;
  if (d.place && !d.gathers && !spotFree(d.place, id, !d.ritual)) return false;
  p.plan = [['hands', 'idle', null], ...goUp(p)];
  EVERY.visits.push({ id, a: [d.name, () => 1, d.place, () => stepsOf(id, d)], since: EVERY.clock });
  LIFE.done[`${id}:${d.name}`] = env.time;
  LIFE.log.push([LIFE.clock, id, d.name, env.time]);
  lookHere(id, d, { floor: p.floor, p });
  return true;
}

/** Kevin or Müller does `steps` from the own chair (sim/desk.js), if he sits
 *  there with nothing before him, nothing of a life's or the house's due. */
export function fromTheChair(id, name, steps) {
  const c = CH[id], q = PLACES[`${id}Seat`], w = LIFE.on && !LIFE.jumping && !kept(id) && !goingWants(id) && atLeisure(id);
  return !!w && w.own && c.sit && Math.abs(c.x - q.x) < 6 && begin(id, name, [...steps, ['home']], w);
}
/** The same for whoever has their place elsewhere in the house, sitting or
 *  standing at it (sim/fly.js). */
export function whereTheyAre(id, name, steps) {
  if (PLACES[`${id}Seat`]?.floor === 'og2' && CH[id]) return fromTheChair(id, name, steps);
  const w = LIFE.on && !LIFE.jumping && !kept(id) && !goingWants(id) && atLeisure(id), q = homePlace({ id });
  return !!w && !w.own && w.floor === q.floor && Math.abs(w.p.x - q.x) < 6 && begin(id, name, [...steps, ['home']], w);
}

// ---------- what the player has watched ----------
/** Watched now: the game keeps it (engine_stage.stageObserved). */
export function observe(key) {
  if (LIFE.observed.has(key)) return false;
  LIFE.observed.add(key);
  return true;
}
/** Everything one person's life holds, for the game's notebook: the key and
 *  what kind of thing brings it (sim/unlock.js kindOf). */
export function bookOfLife(id) {
  const life = LIVES[id];
  if (!life) return [];
  return [...(life.rituals ?? []), ...(life.habits ?? []), ...(life.visits ?? []), ...(life.trips ?? [])]
    .filter(d => !d.quiet)
    .map(d => ({ key: lifeKey(id, d.name), kind: kindOf(d.open) }));
}
