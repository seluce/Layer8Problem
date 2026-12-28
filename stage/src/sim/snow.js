import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { DAY } from '../week/calendar.js';
import { env } from './state.js';
import { GALA } from './gala.js';
import { WEATHER, snowsOn, weatherHash, weatherOfDay } from './weather.js';
import { WAYS } from './ways.js';

// The snow that lies: how deep, how thick it falls, the path Egon shovels and
// the snowman of the lunch break. In the game and in winter only
// (sim/weather.js WEATHER.winter), stepped with the everyday (src/embed.js),
// drawn by render/snow.js.
//
// THE MORNING'S WORD GOES FIRST, then the scenes', then the month: a morning
// in the rain has whatever lay melting away, a scene in the rain takes it off
// for the rest of the day, and a text with 28 degrees in it takes it off at
// once.
//
// A day's course is read off the clock, with no die and nothing kept: a day
// taken up again at two has the snow it had at two. What happened to it - the
// rain of a scene, the shovel, the balls the two of them have rolled - is
// added on top, and where nobody saw it happen (the clock leaps over most of a
// day) it has happened by a certain minute.

/** How deep it lies by the clock, on each kind of day: 1 is icing sugar, 2 a
 *  blanket, 3 snowed in. `first` the day it begins to fall, `again` one more
 *  day of it, `lies` the day after, `rest` what is left the day after that,
 *  `thaw` under a rainy morning. The deep ones follow on `again`. */
export const COURSE = {
  first: [[420, 0.8], [480, 0.9], [690, 2], [800, 2], [1020, 1.2]],
  again: [[420, 3], [790, 3], [1020, 2.2]],
  lies: [[420, 1.9], [780, 1.6], [1020, 1]],
  liesDeep: [[420, 2.6], [600, 2.5], [900, 1.9], [1020, 1.6]],
  rest: [[420, 0.9], [600, 0.8], [840, 0]],
  restDeep: [[420, 1.4], [1020, 0.6]],
  thaw: [[420, 1.1], [510, 0.8], [630, 0]],
  thawDeep: [[420, 1.8], [510, 1.5], [720, 0]]
};
/** How thick it falls: 1 is a proper snowfall. */
export const FALLS = {
  first: [[420, 0.4], [510, 0.6], [570, 1], [750, 1], [810, 0]],
  again: [[420, 1.5], [720, 1.25], [870, 0.5], [930, 0]]
};
/** The value of a course at minute `m`, straight from point to point. */
export function onCourse(points, m) {
  if (!points) return 0;
  if (m <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [a, u] = points[i - 1], [b, v] = points[i];
    if (m <= b) return u + (v - u) * (m - a) / (b - a);
  }
  return points.at(-1)[1];
}

export const DEEPEST = 3;
export const SNOW_PACE = {
  melts: 45,      // game minutes of a scene's rain that take off one of depth
  comes: 60,      // and of a scene's snow that put one on
  scene: 120      // how long a scene's snow goes on falling
};
/** Less than this is not to be seen, and nobody leaves a print in it. */
export const BARELY = 0.3;

/** `kind` the day's course; `melt` and `more` what scenes took and gave;
 *  `depth`, `falls` as they are now; `fell` what has come down today, in
 *  minutes of a proper snowfall (a print is snowed over by it); `path` how
 *  much of the way from the door is cleared, 0 to 1, and `cleared` when it
 *  last got on; `shovel` whether one stands by the door today; `man` how far the snowman has got, and when. */
export const SNOW = { kind: null, melt: 0, more: 0, depth: 0, falls: 0, fell: 0, minute: null, since: null, path: 0, cleared: null, shovel: false, man: { built: 0, at: null } };
function resetSnow() { Object.assign(SNOW, { kind: null, melt: 0, more: 0, depth: 0, falls: 0, fell: 0, minute: null, since: null, path: 0, cleared: null, shovel: false, man: { built: 0, at: null } }); }
onFresh(resetSnow);

export const snowLies = (at = SNOW.depth) => at >= BARELY;
export const snowFalls = () => WEATHER.now === 'snow' && SNOW.falls > 0.05;
/** In quarters, for whoever paints it: a sheet is painted anew that often. */
export const snowStep = () => Math.round(SNOW.depth * 4) / 4;
/** And in three, for the pictures that are painted with the whole house: the
 *  town in the windows (0 none, 1 thin, 2 thick). */
export const snowLevel = () => (SNOW.depth < 0.5 ? 0 : SNOW.depth < 1.5 ? 1 : 2);

/** Which course day `day` takes under a sky that `begins` it. */
export function snowDay(day = DAY, begins = WEATHER.now) {
  const today = snowsOn(day), before = snowsOn(day - 1), two = snowsOn(day - 2);
  if (begins === 'snow') return before ? 'again' : 'first';
  if (begins === 'rain') return before ? (two ? 'thawDeep' : 'thaw') : null;
  // the morning says another sky: then it fell in the night
  if (today) return before ? 'liesDeep' : 'lies';
  if (before) return two ? 'liesDeep' : 'lies';
  return two && weatherOfDay(day - 1) !== 'rain' ? (snowsOn(day - 3) ? 'restDeep' : 'rest') : null;
}

/** The day begins, and its sky is known. Said again once the morning screen
 *  has its mood (src/embed.js stageClockIn). */
export function beginSnow() {
  resetSnow();
  if (WEATHER.winter) SNOW.kind = snowDay();
  stepSnow();
}

/** Whether nobody has gone on with it for a while: a scene took them off it. */
const PATIENCE = 20;
const over = (at, m) => at === null || m - at > PATIENCE;
/** A step of the simulation, or a cut to another minute. */
export function stepSnow() {
  const m = env.time, past = SNOW.minute === null ? 0 : Math.max(0, m - SNOW.minute), falling = WEATHER.now === 'snow';
  SNOW.minute = m;
  if (GALA.on || WEATHER.warm) { Object.assign(SNOW, { kind: null, more: 0, depth: 0, falls: 0 }); return; }
  if (WEATHER.now === 'rain') SNOW.melt += past / SNOW_PACE.melts;
  const own = falling ? onCourse(FALLS[SNOW.kind], m) : 0;
  // a scene that has it snow out of another sky
  if (!falling || own > 0) SNOW.since = null; else if (past || SNOW.since === null) SNOW.since ??= m;
  const called = falling && SNOW.since !== null && !FALLS[SNOW.kind] && m - SNOW.since < SNOW_PACE.scene;
  SNOW.falls = called ? 1 : own;
  if (called && SNOW.depth < 2) SNOW.more += past / SNOW_PACE.comes;
  SNOW.fell += past * SNOW.falls;
  // it stopped before its time: nothing comes on top any more
  const would = onCourse(COURSE[SNOW.kind], m) + SNOW.more - SNOW.melt;
  if (!falling && past && FALLS[SNOW.kind] && would > SNOW.depth) SNOW.melt += would - SNOW.depth;
  SNOW.depth = Math.max(0, Math.min(DEEPEST, onCourse(COURSE[SNOW.kind], m) + SNOW.more - SNOW.melt));
  // where nobody saw it happen, it has happened
  // (asked of the morning: by the afternoon there may be less of it)
  if (onCourse(COURSE[SNOW.kind], Math.min(m, PATH.done)) - SNOW.melt >= PATH.deep) SNOW.shovel = true;
  if (SNOW.shovel && SNOW.path < 1 && m >= PATH.done && over(SNOW.cleared, m) && !pathTaken()) SNOW.path = 1;
  if (manToday() && SNOW.man.built < MAN.steps && m >= MAN.done && over(SNOW.man.at, m)) Object.assign(SNOW.man, { built: MAN.steps, at: m });
}

// ---------- the path from the door (lives/egon.js) ----------
/** From the door to the front of the first car, where everybody walks round
 *  it; by `done` it is clear, whoever saw it or not. */
export const PATH = { from: [522, 132], to: [650, 152], half: 6, deep: 2.4, done: 600 };
/** The middle of the path at `x`. */
export const pathY = x => { const [x0, y0] = PATH.from, [x1, y1] = PATH.to, k = Math.max(0, Math.min(1, (x - x0 - 14) / (x1 - x0 - 14))); return y0 + (y1 - y0) * k; };
/** Whether something stands where it would go: the ground dug up there. */
export const pathTaken = () => (WAYS.things?.('eg') ?? []).some(([x0, x1, y0, y1]) => {
  for (let x = Math.max(x0, PATH.from[0]); x <= Math.min(x1, PATH.to[0]); x += 4) if (Math.max(y0 - pathY(x), pathY(x) - y1) < PATH.half / 2) return true;
  return false;
});
/** Whether there is enough of it for the shovel, and room for a path. */
export const toShovel = () => SNOW.depth >= PATH.deep && SNOW.path < 1 && !pathTaken();
/** The end of what is cleared. */
export const pathEnd = () => PATH.from[0] + (PATH.to[0] - PATH.from[0]) * SNOW.path;
/** Somebody pushes the shovel along it, the blade at `x`. */
export function shovelled(x) {
  const part = Math.min(1, (x - PATH.from[0]) / (PATH.to[0] - PATH.from[0]));
  if (part > SNOW.path) Object.assign(SNOW, { path: part, cleared: env.time });
}

// ---------- the snowman (lives/lena.js, lives/torben.js) ----------
/** He stands in the middle of the free parking place, in front of whatever a
 *  decision may have parked there. Built in five steps - three balls, the
 *  face, what he wears - after the lunch of the two; finished by `done`, from
 *  `melts` on he goes, and at `gone` he is a puddle. */
export const MAN = { x: 745, y: 162, steps: 5, needs: 1.7, asks: 783, done: 832, melts: 850, gone: 985, stays: 0.45 };
export const MEN = ['classic', 'admin', 'boss'];
/** Another one every day: the days count on through the runs. */
export function manKind(day = DAY, run = WEATHER.run) {
  const n = Number(String(run).match(/\d+/)?.[0] ?? weatherHash(`man:${run}`) % 3);
  return MEN[(((n + day) % 3) + 3) % 3];
}
/** Whether there is enough snow for one at noon, and room: some decisions
 *  put a car on the place he stands on (render/marks.js). */
export const manToday = () => !!SNOW.kind && !hooks.placeTwoTaken?.() && onCourse(COURSE[SNOW.kind], MAN.asks) + SNOW.more - SNOW.melt >= MAN.needs;
/** The two of them are on their way out to it. */
export const manBegins = () => { SNOW.man.at ??= env.time; };
/** One more step of him, `n` of MAN.steps. */
export const buildMan = n => { if (SNOW.man.built < n) Object.assign(SNOW.man, { built: n, at: env.time }); };
/** What stands there just now: { kind, built, m } with m 1 as built and 0 the
 *  puddle, or null. On a day of deep snow a good half of him stays. */
export function snowmanNow(m = env.time) {
  if (!SNOW.man.built || GALA.on || WEATHER.warm) return null;
  const gone = Math.max(0, Math.min(1, (m - MAN.melts) / (MAN.gone - MAN.melts))), least = SNOW.kind === 'again' ? MAN.stays : 0;
  const left = SNOW.man.built < MAN.steps ? 1 : Math.max(0, Math.min(1, 1 - gone * (1 - least)) - SNOW.melt * 0.7);
  return { kind: manKind(), built: SNOW.man.built, m: Math.round(left * 10) / 10 };
}
/** What of him is in the way of a walk (render/marks.js thingBlocks). */
export function snowBlocks(floor) {
  const man = floor === 'eg' && SNOW.man.built ? snowmanNow() : null;
  return man && man.m > 0.1 ? [[MAN.x - 9, MAN.x + 9, MAN.y - 5, MAN.y + 1]] : [];
}
