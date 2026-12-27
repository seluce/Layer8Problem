import { W, env } from './state.js';
import { BLOCKS } from './blocks.js';

// ---------- the ways round what stands ----------
// A walk was a straight line from one point of its path to the next, through
// the printer, the water cooler and the desks in between: on a day one step
// in twenty stood in something (14.12.2026). Now each stretch is looked at
// as it begins: if it runs into something that stands on the floor
// (src/sim/blocks.js, read off the art), the figure goes round it by the
// shortest way past its corners: in front of whatever stands against the
// wall, and in front of a desk or a table too unless behind it is much
// shorter (BEHIND).
//
// Both steppers ask before a stretch (sim/loop.js stepChar for the IT floor,
// sim/offstage.js stepHousePerson for the house, its guests and scenes),
// so whoever sets a path needs to know nothing of this.

// how far a figure keeps from what stands: half its width to either side,
// and enough in front that its feet are seen on the floor before the thing
export const RX = 5, RY = 2.5;
// no corner of a way lies in the wall or out at the front of the floor
export const WALL = 112.5, FRONT = 172;
// the gala dresses the ground floor anew (sim/gala.js says when); what a
// decision leaves standing comes and goes with it (render/marks.js puts in
// `things`, a floor's blocks of the trace things shown right now)
export const WAYS = { gala: false, things: null, wc: false, front: false };
// the ladder in front of the printer while it stands (render/live.js draws it)
export const LADDER = [403, 413, 125.5, 130];

export const grown = ([a, b, back, front]) => [a - RX, b + RX, back - RY, front + RY];
export const cache = {};
export function blocksOn(floor) {
  // in the game the little tree stands by the lift, out of the toilet door (art/rooms.js WC),
  // and in the other eleven months neither it nor the plant whose place the door has
  if (floor === 'og2' && WAYS.wc) {
    cache['og2.wc'] ||= BLOCKS['og2.deco'].map(b => grown(b[0] === 274 ? [304, 317, 0, 121] : b));
    cache['og2.wc.plain'] ||= BLOCKS.og2.filter(b => b[0] !== 264).map(grown);
  }
  const key = floor === 'og2' && WAYS.wc ? (env.deco ? 'og2.wc' : 'og2.wc.plain') : floor === 'og2' && env.deco ? 'og2.deco' : floor === 'eg' && WAYS.gala ? 'eg.gala' : floor;
  const list = cache[key] ||= (BLOCKS[key] || []).map(grown);
  const more = WAYS.things?.(floor) || [];
  if (floor === 'og2' && W.ladder) more.push(LADDER);
  return more.length ? [...list, ...more.map(grown)] : list;
}
export const inBlock = (b, x, y) => x > b[0] && x < b[1] && y > b[2] && y < b[3];
// does the straight walk from (fromX, fromY) to (toX, toY) pass through b? Running
// along an edge or touching a corner is not passing through.
export function crosses(b, fromX, fromY, toX, toY) {
  const dx = toX - fromX, dy = toY - fromY;
  let t0 = 0, t1 = 1;
  for (const [p, q] of [[-dx, fromX - b[0]], [dx, b[1] - fromX], [-dy, fromY - b[2]], [dy, b[3] - fromY]]) {
    if (p === 0) { if (q <= 0) return false; continue; }
    const r = q / p;
    if (p < 0) { if (r > t0) t0 = r; } else if (r < t1) t1 = r;
    if (t0 >= t1) return false;
  }
  return t1 - t0 > 1e-9;
}

// how far outside a block its corners lie
export const E = 0.05;
// what a corner behind something that stands away from the wall costs on top
// of its distance: behind a desk the legs vanish, and it reads as walking
// through it, so the way goes along the front where it can
export const BEHIND = 60;
// And not only the corners: a way just behind a thing that runs from the front
// corner of another one past it cost nothing. Everybody who crossed the
// reception went through the three pixels between Gabi and her counter, and
// everybody who came or left along the roofs of the parked cars. Not for
// whoever comes from behind that thing or goes there (WAYS.front, the game's
// house alone; a scene's people walk as their script has it)
// Only behind a long one: past a table of the canteen it is two steps, and
// going round its front instead was the longer way for nothing
const HIDES = 12, LONG = 50;
const isBehind = (b, x, y) => x > b[0] && x < b[1] && y <= b[2] + E && y > b[2] - HIDES;
function runsBehind(b, x0, y0, x1, y1) {
  const lo = Math.max(Math.min(x0, x1), b[0] + RX), hi = Math.min(Math.max(x0, x1), b[1] - RX);
  if (hi - lo < 4) return false;
  return isBehind(b, (lo + hi) / 2, y0 + (y1 - y0) * ((lo + hi) / 2 - x0) / (x1 - x0));
}

// where a figure at (x, y) stands clear of these: the nearest free point
// straight forward or back (never in the wall), past everything that
// overlaps there. Out from behind the boss's desk the way he came, forward
// from the chair at a desk.
export function stepOut(list, x, y) {
  const here = list.filter(b => b[0] < x && b[1] > x);
  if (!here.some(b => inBlock(b, x, y))) return y;
  let best = null;
  for (const b of here) for (const to of [b[2] - E, b[3] + E]) {
    if (to <= WALL || to >= FRONT || here.some(o => inBlock(o, x, to))) continue;
    if (best === null || Math.abs(to - y) < Math.abs(best - y)) best = to;
  }
  return best ?? y;
}

// the points to pass between (fromX, fromY) and (toX, toY) on a floor, in
// order; none when the way is clear. Out of what the figure stands in it
// steps first (the desk it sat at), into what it walks to it steps last (the
// counter it queues at), each by the nearer side; what holds both ends is
// no obstacle at all.
export function wayAround(floor, fromX, fromY, toX, toY, front = false) {
  // the floor above seen through the ceiling, a lift's cab: not walked on
  if (fromY < 104 || toY < 104) return [];
  const xMin = Math.min(fromX, toX) - 40, xMax = Math.max(fromX, toX) + 40;
  const near = blocksOn(floor).filter(b => b[1] > xMin && b[0] < xMax && !(inBlock(b, fromX, fromY) && inBlock(b, toX, toY)));
  const outY = stepOut(near, fromX, fromY), inY = stepOut(near, toX, toY);
  const head = outY !== fromY ? [[fromX, outY]] : [], tail = inY !== toY ? [[toX, inY]] : [];
  const hiding = front ? near.filter(b => b[2] > 115 && b[1] - b[0] >= LONG && !isBehind(b, fromX, outY) && !isBehind(b, toX, inY)) : [];
  const passing = between(near, fromX, outY, toX, inY, hiding);
  // a step out and straight back in again is no way at all
  if (!passing.length && head.length && tail.length && fromX === toX) return [];
  const way = [...head, ...passing, ...tail];
  // the plain line, if it was clear and nothing had to be stepped out of
  return !head.length && !tail.length && !passing.length ? [] : way;
}

// the shortest way from corner to corner between two free points; past the
// back of one of `hiding` it costs what its back corners do
export function between(near, fromX, fromY, toX, toY, hiding = []) {
  const clear = (x0, y0, x1, y1) => !near.some(b => crosses(b, x0, y0, x1, y1));
  const hidden = (x0, y0, x1, y1, p, q) => hiding.reduce((s, b) => s + (b !== p && b !== q && runsBehind(b, x0, y0, x1, y1) ? BEHIND : 0), 0);
  if (clear(fromX, fromY, toX, toY) && !hidden(fromX, fromY, toX, toY)) return [];
  // the corners of what is near, a hair outside it, where they are free
  const nodes = [[fromX, fromY, 0], [toX, toY, 0]];
  for (const b of near) for (const x of [b[0] - E, b[1] + E]) for (const y of [b[2] - E, b[3] + E]) {
    if (y > WALL && y < FRONT && !near.some(o => inBlock(o, x, y))) nodes.push([x, y, y < b[2] ? BEHIND : 0, y < b[2] ? b : null]);
  }
  // Dijkstra over a few dozen corners
  const n = nodes.length, dist = new Array(n).fill(Infinity), from = new Array(n).fill(-1), done = new Array(n).fill(false);
  dist[0] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < n; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
    // nothing goes round: straight on, as before
    if (u < 0) return [];
    if (u === 1) break;
    done[u] = true;
    const [ux, uy] = nodes[u];
    for (let v = 0; v < n; v++) {
      if (done[v]) continue;
      const d = dist[u] + Math.hypot(nodes[v][0] - ux, nodes[v][1] - uy) + nodes[v][2] + (hiding.length ? hidden(ux, uy, nodes[v][0], nodes[v][1], nodes[u][3], nodes[v][3]) : 0);
      if (d < dist[v] && clear(ux, uy, nodes[v][0], nodes[v][1])) { dist[v] = d; from[v] = u; }
    }
  }
  const way = [];
  for (let v = from[1]; v > 0; v = from[v]) way.unshift(nodes[v].slice(0, 2));
  return way;
}

// whether the walk under way ends in a seat: a sitting pose comes before the
// next walk or wait in the plan
const STOPS = new Set(['walk', 'go', 'at', 'wait', 'hide']);
export function sitsAtEnd(c) {
  for (const st of c.plan ?? []) {
    if (st[0] === 'sit' || (st[0] === 'pose' && st[4])) return true;
    if (STOPS.has(st[0])) return false;
  }
  return false;
}
// a stepper's question before the stretch to c.path[0]: the way round goes in
// ahead of it, and every point of it is marked as asked. A walk to a seat is
// not moved in front of a thing: the seat is never in what is drawn, only in
// the margin for walking past, and moved there the sitter sat in the air (the
// new man in controlling, beside the meeting table's chair behind the bio
// cordon).
export function onWay(c, floor) {
  const q = c.path[0];
  q.way = true;
  if (q === c.path.at(-1) && !sitsAtEnd(c)) q.y = clearOf(floor, q.x, q.y);
  const way = wayAround(floor, c.x, c.y, q.x, q.y, WAYS.front && floor !== 'og2' && c.state !== 'scene');
  if (way.length) c.path.unshift(...way.map(([x, y]) => ({ x, y, way: true })));
}

// where a walk ends, out in front of what a decision has left standing
// there: the courier who comes in at the IT door stops before the flamingo,
// not in it. Furniture is left alone, its places are seats and counters.
export function clearOf(floor, x, y) {
  const things = (WAYS.things?.(floor) || []).map(grown);
  for (let k = 0; k < 4; k++) {
    const b = things.find(o => inBlock(o, x, y));
    if (!b) break;
    y = b[3] + E;
  }
  return y;
}

// a point of a walk that only says how to go (the house's lane, a spot to
// stand aside), moved out in front of whatever stands there - in it or behind
// it: the lane runs along the back, and behind a row of desks it brought
// everybody to their chair from behind
export function inFront(floor, x, y) {
  for (let k = 0; k < 4; k++) {
    const b = blocksOn(floor).find(o => x > o[0] && x < o[1] && y < o[3]);
    if (!b) break;
    y = b[3];
  }
  return y;
}
