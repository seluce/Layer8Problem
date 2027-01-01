import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { env } from './state.js';
import { WW } from './world.js';
import { PLACES, X_RIGHT } from './places.js';
import { weatherHash } from './weather.js';
import { DAY } from '../week/calendar.js';
import { COMING } from './coming.js';
import { GOINGS, VAN } from './goings.js';
import { golfCarAt, golfCarOut } from './golfclub.js';
import { PATH, SNOW, pathEnd, pathY, shovelled, snowLies } from './snow.js';
import { HOUSE } from './offstage.js';

// What feet and wheels leave in the snow, on the car park and on the roof:
// every print in the sole of whoever left it (sim/tracks.js hands them on
// where a foot comes down), and under them how trodden the snow is, until
// where everybody walks the asphalt shows. What falls covers it again.
// render/snow.js draws both.

/** The ground it lies on, [x0, x1] of each floor, and from the foot of the
 *  wall to the front of the floor. */
export const GROUND = { eg: [521, X_RIGHT], roof: [0, WW] };
export const GROUND_Y = [113, 186];
/** Minutes of a proper snowfall that cover a print; how many a floor keeps;
 *  what a foot takes off the snow, and the most that feet alone do. */
export const PRINT_PACE = { covers: 24, most: 460, foot: 0.17, feet: 0.8, wheel: 0.95 };
const CELL = 2;

export const PRINTS = { floors: {}, n: 0, path: 0 };
/** A floor's: its prints, how trodden each cell is, what had fallen when that
 *  was last covered, and `redo` and `worn`, which go up when prints have gone
 *  or the ground has changed. */
export const printsOf = floor => (PRINTS.floors[floor] ??= { list: [], trod: new Float32Array(Math.ceil((GROUND[floor][1] - GROUND[floor][0]) / CELL) * (GROUND_Y[1] - GROUND_Y[0])), fell: SNOW.fell, redo: 0, worn: 0 });
export function resetPrints() { Object.assign(PRINTS, { floors: {}, n: 0, path: 0 }); rolls.clear(); }
onFresh(resetPrints);

const wide = floor => Math.ceil((GROUND[floor][1] - GROUND[floor][0]) / CELL);
/** How trodden it is at (x, y): 0 not at all, 1 down to the asphalt. */
export function trodAt(floor, x, y) {
  const f = PRINTS.floors[floor];
  return f ? f.trod[(y - GROUND_Y[0]) * wide(floor) + ((x - GROUND[floor][0]) / CELL | 0)] ?? 0 : 0;
}
/** Something heavy at (x, y): `much` more trodden, `most` at the most. */
function press(floor, x, y, rx, ry, much, most) {
  const f = printsOf(floor), w = wide(floor), [x0] = GROUND[floor], [y0, y1] = GROUND_Y;
  for (let j = Math.max(y0, Math.round(y - ry)); j <= Math.min(y1 - 1, Math.round(y + ry)); j++) for (let i = Math.max(0, Math.floor((x - rx - x0) / CELL)); i <= Math.min(w - 1, Math.floor((x + rx - x0) / CELL)); i++) {
    const k = (j - y0) * w + i;
    if (f.trod[k] < most) f.trod[k] = Math.min(most, f.trod[k] + much);
  }
  f.worn++;
}
/** Whether that is on what Egon has cleared. */
export const onPath = (x, y) => SNOW.path > 0 && x < pathEnd() && Math.abs(y - pathY(x)) <= PATH.half;
const cellOf = q => Math.floor(q.x / 7) * 1000 + Math.floor(q.y / 3);
/** A foot has come down: `q` { x, y, dir, shoe }. */
export function printInSnow(floor, q) {
  if (!snowLies() || !GROUND[floor] || q.x < GROUND[floor][0] + 3 || q.x > GROUND[floor][1] - 3 || (floor === 'eg' && onPath(q.x, q.y))) return;
  const f = printsOf(floor), cell = cellOf(q), there = f.list.filter(o => cellOf(o) === cell);
  // the third in one spot takes the place of the oldest
  const drop = there.length > 1 ? there[0] : f.list.length >= PRINT_PACE.most ? f.list[0] : null;
  if (drop) { f.list.splice(f.list.indexOf(drop), 1); f.redo++; }
  f.list.push({ x: Math.round(q.x), y: Math.round(q.y), dir: q.dir, shoe: q.shoe, fell: SNOW.fell, n: ++PRINTS.n });
  if (q.shoe !== 'paw' && q.shoe !== 'claw') press(floor, q.x, q.y, 3, 1, PRINT_PACE.foot, PRINT_PACE.feet);
}
/** Wheels from x to x on the car park, the near ones at `y`. */
export function wheelsInSnow(x0, x1, y) {
  if (!snowLies()) return;
  const [a, b] = GROUND.eg, lo = Math.max(a, Math.min(x0, x1)), hi = Math.min(b, Math.max(x0, x1));
  if (hi <= lo) return;
  for (const [dy, r] of [[-1, 1], [-8, 0]]) press('eg', (lo + hi) / 2, y + dy, (hi - lo) / 2, r, 1, PRINT_PACE.wheel);
}
// what drives there: Müller's car on its way into its place (sim/coming.js),
// the parcel van (sim/goings.js) and the boss's car on its way to the golf
// club (sim/golfclub.js), and where each was a step ago
const rolls = new Map();
/** Where a car's left edge is, for its two wheels on the near side. */
function rolling(id, x, y, wheels) {
  const was = rolls.get(id);
  if (x === null) { if (was !== undefined) rolls.delete(id); return; }
  rolls.set(id, x);
  if (was === undefined || was === x || Math.abs(x - was) > 60) return;
  for (const dx of wheels) wheelsInSnow(was + dx, x + dx, y);
}
const LEFT = p => p.x - 35;
function stepWheels() {
  const { parking: his, parkingCeo: boss } = PLACES, golf = golfCarOut() ? golfCarAt() : null;
  rolling('mueller', COMING.car ? LEFT(his) + COMING.car.dx : null, his.y, [17, 57]);
  rolling('van', GOINGS.post ? GOINGS.post.van.x : null, VAN.y, [13, 61]);
  rolling('golf', golf ? LEFT(boss) + golf.dx : null, golf ? Math.round(boss.y + golf.dy) : 0, [17, 57]);
}
/** How much of a print is still to be seen, 1 to 0. */
export const printLeft = q => Math.max(0, 1 - (SNOW.fell - q.fell) / PRINT_PACE.covers);

/** Before the day begins: the house cat's round across the car park, whoever
 *  opened up, the boss's car and Müller's if he sits in it already, and the
 *  birds up on the roof. Read off the day, never a die. */
export function layEarly() {
  resetPrints();
  if (!snowLies()) return;
  const { parking: his, parkingCeo: boss } = PLACES;
  // out of his place in a bend, and along the front
  if (!hooks.boxParks?.()) for (let x = LEFT(boss) + 57; x < X_RIGHT; x += 3) { const k = Math.max(0, Math.min(1, (x - boss.x - 40) / 42)); wheelsInSnow(x, x + 3, Math.round(boss.y + (VAN.y - boss.y) * k * k * (3 - 2 * k))); }
  if (COMING.way === 'parked') wheelsInSnow(LEFT(his) + 57, X_RIGHT, his.y);
  const h = k => weatherHash(`early:${DAY}:${k}`), walk = (floor, x0, x1, at, step, shoe) => { const dir = Math.sign(x1 - x0); for (let x = x0, i = 0; (x1 - x) * dir > 0; x += step * dir, i++) printInSnow(floor, { x, y: at(x) - (i & 1 ? 2 : 0), dir, shoe }); };
  walk('eg', 930, 540, x => 148 + Math.round(Math.sin(x / 70 + h('egon') % 6) * 2), 8, 'boot');
  walk('eg', 930, 540, x => 152 + Math.round(Math.sin(x / 55 + h('koch') % 6) * 2), 8, 'plain');
  // round the front of the cars, a look at the wall, and off again
  const turn = 600 + h('cat') % 60;
  walk('eg', 900, turn, x => 163 + Math.round(Math.sin(x / 31) * 5), 5, 'paw');
  walk('eg', turn, turn + 90, x => 160 - Math.round((x - turn) / 3), 5, 'paw');
  for (let i = 0; i < 5; i++) { const x = 90 + h(`bird${i}`) % 700, y = 126 + h(`bird${i}y`) % 34; for (let k = 0; k < 7; k++) printInSnow('roof', { x: x + k * 5, y: y + (k * 3 + i) % 4, dir: 1, shoe: 'claw' }); }
}

/** Egon behind the shovel (lives/egon.js): what the blade has passed is clear. */
const BLADE = 13;
/** Whether he has it in his hands just now. */
export const shovelTaken = () => HOUSE.egon.prop === 'snowshovel' || HOUSE.egon.prop === 'snowload';
function stepShovel() {
  const e = HOUSE.egon;
  if (shovelTaken() && e.visible && e.floor === 'eg' && e.dir > 0 && Math.abs(e.y - pathY(e.x)) < 6) shovelled(Math.round(e.x) + BLADE);
}
/** A step of the simulation, after stepSnow. */
export function stepPrints() {
  if (!snowLies()) { if (PRINTS.n) resetPrints(); return; }
  stepWheels();
  stepShovel();
  // what Egon has cleared takes the prints on it along
  if (SNOW.path !== PRINTS.path) { PRINTS.path = SNOW.path; const f = printsOf('eg'); f.list = f.list.filter(q => !onPath(q.x, q.y)); f.redo++; f.worn++; }
  for (const f of Object.values(PRINTS.floors)) {
    const more = SNOW.fell - f.fell;
    if (more < 2) continue;
    f.fell = SNOW.fell;
    for (let i = 0; i < f.trod.length; i++) if (f.trod[i] > 0) f.trod[i] = Math.max(0, f.trod[i] - more / PRINT_PACE.covers);
    f.list = f.list.filter(q => printLeft(q) > 0.08);
    f.redo++; f.worn++;
  }
}
/** The minute, for whoever paints the ground no more often than that. */
export const paintedMinute = () => Math.floor(env.time / 3);
