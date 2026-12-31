import { drawChar } from '../art/figures.js';
import { asScript } from '../art/leftovers.js';
import { themePeopleOn, themeShown, themeThings } from '../sim/theme-left.js';
import { themeLook } from './pokes-theme.js';

// What a theme week has standing about in the house (sim/theme-left.js), as
// items of a floor (render/house.js, and the IT floor in render/live.js). The
// game's only: the hook is set by embed.js.

/** Where the robot is on its beat: along `drives` at twenty pixels a second,
 *  and a moment of thought at either wall. */
export function drivesAt([a, b], t, pace = 20, thinks = 1.2) {
  const way = (b - a) / pace, s = t % (2 * (way + thinks));
  return Math.round(s < way ? a + s * pace : s < way + thinks ? b : s < 2 * way + thinks ? b - (s - way - thinks) * pace : a);
}
/** The fish keeps quiet, mostly: four seconds of every forty. */
const SINGS = { every: 40, lasts: 4 };
function draw(q, t) {
  const o = { ...q, ...(q.sings && { quiet: t % SINGS.every > SINGS.lasts }), ...themeLook(q) };
  asScript(q.k, o, q.drives ? drivesAt(q.drives, t) : q.x, t);
}
export const themeItems = (f, t) => [
  ...themeThings().filter(q => q.floor === f && themeShown(q)).map(q => [q.depth ?? q.y, () => draw(q, t)]),
  ...themePeopleOn(f).map(p => [p.y, () => drawChar(p, t)])
];
