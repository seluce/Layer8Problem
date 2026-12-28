import { hooks } from '../core/hooks.js';
import { phase } from '../sim/world.js';
import { FLOOR_Y, X_LEFT, X_RIGHT } from '../sim/places.js';
import { clock, env } from '../sim/state.js';
import { GALA } from '../sim/gala.js';
import { WEATHER } from '../sim/weather.js';
import { DOORSTEP } from '../sim/tracks.js';
import { GOINGS, VAN } from '../sim/goings.js';
import { golfCarAt, golfCarOut } from '../sim/golfclub.js';
import { treeLook } from '../sim/season.js';
import { CAT_STAYS, GUST, HEAP, LEAVES, MOST_LEAVES, leafBlocks, leafOn, litter } from '../sim/leaves.js';
import { FANS, FAN_AT, fanThere, fansTurn, headAt } from '../sim/fans.js';
import { PLACES } from '../sim/places.js';
import { SHEETS, lx, mix, stamp } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { RACK_THINGS } from '../art/racks.js';
import { h1 } from '../art/snow.js';
import { TREES, TREE_AIR } from '../art/trees.js';
import { FALLEN, WET, fanFoot, fanHead, fanStand, leaf, leafHeap, ribbon, ribbonHangs } from '../art/leaves.js';
import { drawCat, drawCatLow } from './moments.js';
import { pokedNow } from './pokes.js';
import { givesWayAt } from './snow.js';
import { clippedToStreet } from './street.js';

// The time of the year in the picture (sim/season.js, sim/leaves.js,
// sim/fans.js; the trees themselves are painted with the house, art/trees.js):
// what lies on the car park, on a sheet put down with one call; Egon's heap
// and what comes of it; what is on its way down; and the fans.
//
// In the game only, through hooks src/embed.js sets. Everything is read off
// the stage's clock and what sim/leaves.js knows, never off a die.

const heapGone = givesWayAt(HEAP.x);
/** Whether the heap, or what is left of it, is to be seen now. */
export const heapShown = () => !!litter() && !hooks.placeTwoTaken?.() && !heapGone();
export const leafStands = floor => (heapShown() ? leafBlocks(floor) : []);

// ---------- what lies ----------
/** The sheet's stretch of the ground floor, from the foot of the wall down. */
const BAND = [100, 192], PILLARS = [[594, 609], [754, 769]];
const WALL_FOOT = 112, NEAR_WALL = 0.42;
/** Where each lies, worked out once for a day: nearly half of it blown
 *  against the wall and the pillars, the rest in patches. */
let spots = null, spotsOf = '';
export function spotsToday() {
  const key = `${WEATHER.run}`;
  if (spotsOf === key) return spots;
  const s = [...key].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
  spots = []; spotsOf = key;
  for (let i = 0; spots.length < MOST_LEAVES; i++) {
    const near = h1(i, s) < NEAR_WALL, x = Math.round(DOORSTEP + 3 + h1(i, s + 1) * (X_RIGHT - DOORSTEP - 8)), k = Math.floor(h1(i, s + 5) * 3), c = h1(i, s + 4);
    let y = near ? WALL_FOOT + h1(i, s + 2) ** 2.2 * 9 : WALL_FOOT + 3 + h1(i, s + 2) * 68;
    if (near && h1(i, s + 6) > 0.62) {
      // at the foot of a pillar, a little pile of them
      const [a, b] = PILLARS[i % 2], side = h1(i, s + 7), u = h1(i, s + 8);
      spots.push({ x: Math.round(side < 0.5 ? a - 2 - u * 12 : b + u * 12), y: Math.round(122 - h1(i, s + 9) * 5 * (1 - u)), k, c });
      continue;
    }
    if (y < 123 && PILLARS.some(([a, b]) => x >= a && x < b)) continue;
    // patches: more of them here, fewer there
    if (!near && h1(Math.floor(x / 26) + Math.floor(y / 14) * 57, s + 9) < 0.4) continue;
    spots.push({ x, y: Math.round(y), k, c });
  }
  return spots;
}
const [LANE_TOP, LANE_FOOT] = [HEAP.lane - 13, HEAP.lane + 9];
/** Whether the broom has been over the place since that leaf fell. */
export function sweptAt(x, y, i) {
  const L = LEAVES;
  if (i >= L.n || y < LANE_TOP || y > LANE_FOOT || x < HEAP.west[0] || x > HEAP.east[0]) return false;
  return L.round > 0 || (L.west !== null && x <= L.west) || (L.east !== null && x >= L.east);
}
/** Where the heap's leaves lie once it is scattered, by who did it. */
export const SCATTER = 96;
export function scatterAt(i, by) {
  const a = h1(i, 201) * Math.PI * 2, r = 4 + h1(i, 202) ** 0.7 * (by === 'cat' ? 26 : by === 'lena' ? 38 : 44);
  let x = HEAP.x + Math.cos(a) * r, y = HEAP.y + 1 + Math.sin(a) * r * 0.36;
  if (by === 'wind') { x -= 14 + h1(i, 203) * 74; y += h1(i, 204) * 8 - 3; }
  // after the car, in two streaks
  if (by === 'golf') { x += h1(i, 203) * 60; y = HEAP.y + (i % 2 ? 9 : 1) + h1(i, 204) * 4; }
  return { x: Math.round(Math.max(DOORSTEP + 4, x)), y: Math.round(Math.max(118, Math.min(184, y))), k: i % 3, c: h1(i, 205) };
}
/** Seconds they are in the air first. */
const FLIES = 0.95;
const inAir = () => (LEAVES.burst ? clock - LEAVES.burst.clock < FLIES : false);
/** The second time the broom goes over what lies scattered. */
const swept2 = x => (LEAVES.west !== null && x <= LEAVES.west) || (LEAVES.east !== null && x >= LEAVES.east);

const DUSK = { evening: ['#4a4268', 0.42], night: ['#182042', 0.62] };
let sheet = null;
function litterSheet(now, ph) {
  const L = LEAVES, wet = WEATHER.now === 'rain', loose = L.burst && !inAir() && heapShown() ? L.burst.by : '';
  const key = [now.kind, now.n, ph, wet, WEATHER.run, L.round, L.n, L.west, L.east, loose].join('|');
  if (!sheet) { const canvas = document.createElement('canvas'); canvas.width = X_RIGHT - X_LEFT; canvas.height = BAND[1] - BAND[0]; sheet = { canvas, ctx: canvas.getContext('2d'), key: null }; }
  if (sheet.key === key) return sheet;
  sheet.key = key;
  const { ctx, canvas } = sheet, P = (wet ? WET : FALLEN)[now.kind], dusk = DUSK[ph];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const put = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x - X_LEFT, y - BAND[0], w, h); };
  // beside the house the light pass does not reach (render/live.js)
  const hue = (c, x) => { const own = P[Math.floor(c * P.length)]; return dusk && x > 905 ? mix(own, ...dusk) : own; };
  const all = spotsToday();
  for (let i = 0; i < now.n; i++) { const q = all[i]; if (!sweptAt(q.x, q.y, i)) leaf(put, q.x, q.y, hue(q.c, q.x), q.k); }
  // and a few that have come in with somebody
  if (now.kind === 'leaves') for (let i = 0; i < Math.floor(now.n / 110); i++) leaf(put, DOORSTEP - 3 - Math.floor(h1(i, 31) ** 2 * 34), 116 + Math.floor(h1(i, 32) * 34), hue(h1(i, 33), 0), i % 3);
  if (loose) for (let i = 0; i < SCATTER; i++) { const q = scatterAt(i, loose); if (!swept2(q.x)) leaf(put, q.x, q.y, hue(q.c, q.x), q.k); }
  return sheet;
}
/** Over the painted house and under everything that lives (render/house.js
 *  drawWorld), in world numbers. */
export function leafGround(shown) {
  const now = shown.includes('eg') && SHEETS.kept ? litter() : null;
  if (now) lx.drawImage(litterSheet(now, phase(env.time)).canvas, X_LEFT, FLOOR_Y.eg + BAND[0]);
}

// ---------- on the way down ----------
/** How many are in the air at a time. */
export const IN_AIR = { blossom: 18, turning: 6, gold: 24, last: 18 };
/** How long one takes, and what share falls behind the wall. */
const FALL = [6, 11], BEHIND = 0.35;
const REACH = { west: 18, old: 50, east: 18 };
/** Leaf `j` at time `t`: { x, y, land, behind, k, c, turn }. */
export function falling(j, t) {
  const secs = FALL[0] + h1(j, 301) * (FALL[1] - FALL[0]), u = t / secs + h1(j, 302), n = Math.floor(u), a = u - n, r = s => h1(n * 41 + j, s);
  const tree = TREES[r(303) < 0.62 ? 1 : r(303) < 0.81 ? 0 : 2], gust = LEAVES.gust ? Math.sin(Math.min(1, LEAVES.gust.t / GUST.over) * Math.PI) : 0;
  const behind = r(304) < BEHIND, land = Math.round(behind ? 110 : 120 + r(305) ** 1.4 * 58), y0 = tree.cy - 16 + r(306) * 26;
  const x = tree.x + (r(307) - 0.5) * 2 * REACH[tree.id] - a * (18 + r(308) * 46) - gust * 34 * a + Math.sin(a * (7 + r(309) * 5) + j) * 5 * (1 - a * 0.5);
  return { x: Math.round(x), y: Math.round(y0 + (land - y0) * a ** 1.12), land, behind, k: j % 3, c: r(310), turn: Math.floor(t * 5 + j) % 4 === 0 };
}
function fallingItems(look, t) {
  const kind = look === 'blossom' ? 'petals' : 'leaves', P = FALLEN[kind], n = Math.round((IN_AIR[look] ?? 0) * (WEATHER.now === 'rain' ? 0.5 : 1)) + (LEAVES.gust && kind === 'leaves' ? 26 : 0);
  const far = [], items = [];
  for (let j = 0; j < n; j++) {
    const q = falling(j, t), draw = () => leaf(lrect, q.x, q.y, P[Math.floor(q.c * P.length)], q.k, q.turn);
    // until it is over the wall it is behind what stands before the street
    if (q.behind || q.y < TREE_AIR.foot - 6) far.push(draw); else items.push([q.land, draw]);
  }
  if (far.length) items.push([-0.5, () => clippedToStreet(() => { for (const draw of far) draw(); })]);
  return items;
}
/** What shoes and wheels take up behind them. */
function kickedUp(people, t, now) {
  const items = [], P = FALLEN[now.kind];
  if (now.n < 300 || WEATHER.now === 'rain') return items;
  const whirl = (x, y, dir, n, far, high, s) => { for (let i = 0; i < n; i++) { const a = (t * 1.7 + i / n + h1(i, s)) % 1; leaf(lrect, Math.round(x - dir * (3 + a * far)), Math.round(y - Math.sin(a * Math.PI) * high * (0.5 + h1(i, s + 1) * 0.5)), P[(i + s) % P.length], i % 3, Math.floor(a * 6) % 2 > 0); } };
  for (const p of people) if (p.visible && p.path?.length && !p.sit && p.x > DOORSTEP + 6 && p.x < X_RIGHT) items.push([p.y + 0.3, () => whirl(p.x, p.y, p.dir, 3, 9, 5, 3)]);
  const van = GOINGS.post?.van;
  if (van && van.step !== 'stands' && van.x > VAN.stop + 2) items.push([VAN.y + 0.3, () => whirl(van.step === 'in' ? van.x + 74 : van.x, VAN.y, van.step === 'in' ? -1 : 1, 7, 30, 11, 5)]);
  if (golfCarOut()) { const at = golfCarAt(), y = PLACES.parkingCeo.y + at.dy; if (at.dx > 3) items.push([y + 0.3, () => whirl(PLACES.parkingCeo.x - 35 + at.dx, y, 1, 7, 30, 11, 7)]); }
  return items;
}

// ---------- the heap ----------
function drawHeap(much, shift = 0) {
  const m = Math.max(0.1, Math.round(much * 10) / 10), W = HEAP.w + 12, H = HEAP.h + 5;
  lx.drawImage(stamp(`heap${m}`, W * 2, H + 2, put => leafHeap((x, y, w, h, c) => put(x + W, y + H, w, h, c), HEAP.w, HEAP.h, m)), HEAP.x - W + shift, HEAP.y - H);
}
/** They fly up and come down where they will lie. */
function flyingApart(b) {
  const a = Math.min(1, (clock - b.clock) / FLIES), P = FALLEN.leaves;
  for (let i = 0; i < SCATTER; i++) {
    const q = scatterAt(i, b.by), y0 = HEAP.y - h1(i, 206) * HEAP.h, high = 10 + h1(i, 207) * (b.by === 'lena' ? 30 : 20);
    leaf(lrect, Math.round(HEAP.x + (q.x - HEAP.x) * a + (h1(i, 208) - 0.5) * 16 * (1 - a)), Math.round(y0 + (q.y - y0) * a - Math.sin(a * Math.PI) * high), P[Math.floor(q.c * P.length)], q.k, Math.floor(a * 9 + i) % 3 === 0);
  }
}
/** The cat's half minute: along the wall of cars, low, in, and out again. */
function catInHeap() {
  const { t } = LEAVES.cat, y = HEAP.y + 2, step = Math.floor(t * 6) % 2, flick = Math.floor(t * 2) % 3 === 0 ? 1 : 0, lerp = (a, b, k) => Math.round(a + (b - a) * Math.max(0, Math.min(1, k)));
  const items = [], cat = draw => items.push([y, draw]);
  if (t < 4) cat(() => drawCat(lerp(908, 776, t / 4), y, -1, step, false, 0));
  else if (t < 5.5) cat(() => drawCatLow(776 + (t > 4.8 && Math.floor(t * 12) % 2 ? 1 : 0), y, -1, 0, flick));
  else if (t < CAT_STAYS.in) { const k = (t - 5.5) / (CAT_STAYS.in - 5.5); cat(() => drawCat(lerp(776, HEAP.x + 4, k), y - 2 - Math.round(Math.sin(k * Math.PI) * 11), -1, 0, false, 0)); }
  else if (t < CAT_STAYS.out) {
    // two ears and two eyes, looking now this way, now that; and a tail
    const a = t - CAT_STAYS.in, look = a % 5;
    if (a > 1.4 && look > 1 && look < 4.4) items.push([HEAP.y + 0.3, () => {
      const x = HEAP.x - 3, top = HEAP.y - HEAP.h + 1, way = look < 2.7 ? 0 : 1;
      // she is as orange as the leaves: a hollow round her head sets her off
      lrect(x - 1, top - 2, 8, 6, '#5a2c1a'); lrect(x + 1, top - 2, 4, 1, '#7a3d1f');
      lrect(x, top - 2, 2, 2, '#e0702a'); lrect(x + 4, top - 2, 2, 2, '#e0702a'); lrect(x, top, 6, 3, '#e0702a'); lrect(x + 2, top + 2, 2, 1, '#f7d9b8');
      if (Math.floor(t * 3) % 9) { lrect(x + 1 + way, top, 1, 2, '#e8f6a0'); lrect(x + 3 + way, top, 1, 2, '#e8f6a0'); }
    }]);
    if (a > 9 && a < 11.6) items.push([HEAP.y + 0.3, () => { const w = Math.round(Math.sin(t * 9)); lrect(HEAP.x + 12, HEAP.y - 9, 2, 5, '#a8501a'); lrect(HEAP.x + 12 + w, HEAP.y - 12, 2, 3, '#e0702a'); }]);
  } else if (t < CAT_STAYS.out + 0.6) { const k = (t - CAT_STAYS.out) / 0.6; cat(() => drawCat(lerp(HEAP.x, 706, k), y - Math.round(Math.sin(k * Math.PI) * 15), -1, 0, false, 0)); }
  else if (t < CAT_STAYS.out + 2.6) cat(() => { drawCat(706, y, -1, 0, true, flick); leaf(lrect, 703, y - 12, '#e6a03a', 2); });
  else cat(() => drawCat(lerp(706, 640, (t - CAT_STAYS.out - 2.6) / 4), y, -1, step, false, 0));
  return items;
}
/** How far the heap is shaken to the side: poked, or the cat turns round. */
function heapMoves() {
  const p = pokedNow('leafHeap'), a = p ? clock - p.at : 9, c = LEAVES.cat ? (LEAVES.cat.t - CAT_STAYS.in) % 3.1 : 9;
  if (a < 0.6) return Math.round(Math.sin(a * 26) * 1.6 * (1 - a / 0.6));
  return LEAVES.cat && LEAVES.cat.t > CAT_STAYS.in && c < 0.4 ? Math.round(Math.sin(c * 30)) : 0;
}
const LAST = { secs: 3.4, from: 62 };
function heapItems() {
  const L = LEAVES, items = [];
  if (!heapShown()) return items;
  if (L.heap > 0.02) items.push([HEAP.y, () => drawHeap(L.heap, heapMoves())]);
  if (L.burst && inAir()) items.push([HEAP.y + 9, () => flyingApart(L.burst)]);
  if (L.last !== null) {
    // the last one takes its time, and stays on top
    const a = Math.min(1, (clock - L.last) / LAST.secs), top = HEAP.y - HEAP.h - 1;
    items.push([HEAP.y + 0.4, () => leaf(lrect, Math.round(HEAP.x + Math.sin(a * 11) * 9 * (1 - a)), Math.round(LAST.from + (top - LAST.from) * a), '#f0c552', 2, a < 1 && Math.floor(a * 14) % 4 === 0)]);
  }
  if (L.cat) items.push(...catInHeap());
  return items;
}

/** What the season adds to the ground floor, as [depth, draw]. */
export function leafItems(floor, people, t) {
  const look = floor === 'eg' && !GALA.on ? treeLook() : null;
  if (!look) return [];
  const items = IN_AIR[look] ? fallingItems(look, t) : [], now = litter();
  if (now) items.push(...kickedUp(people, t, now), ...heapItems());
  return items;
}
/** One in somebody's hair (render/marks.js deco): the head's left and top. */
export function leafHair(c, hl, ht) { if (leafOn(c.id)) leaf(lrect, hl + 3, ht - 1, treeLook() === 'blossom' ? '#f9d3de' : '#e6a03a', 2); }

// ---------- the fans ----------
const HUM = 17;                       // blades past a point, a second
const turnOf = t => Math.floor(t * HUM) % 3 / 3;
const hard = id => clock < (FANS.hard[id] ?? -1);
/** Which way a head at -1 to 1 is drawn. */
const facing = h => (h < -0.38 ? -1 : h > 0.38 ? 1 : 0);
function itFan(t) {
  const { x, y } = FAN_AT.it, on = fansTurn() || hard('it'), face = on ? facing(headAt(t)) : FANS.it, k = on ? turnOf(t * (hard('it') ? 1.6 : 1)) : 0, X = x + face * 2;
  lx.drawImage(stamp('stand', 15, 31, put => fanStand((a, b, w, h, c) => put(a + 7, b + 29, w, h, c))), x - 7, y - 29);
  lx.drawImage(stamp(`it${face}${k}`, 19, 19, put => fanHead((a, b, w, h, c) => put(a + 9, b + 9, w, h, c), 8, face, k)), X - 9, y - 43);
  if (!on) { ribbonHangs(lrect, X + face * 5, y - 32, '#c0392b', 5); return; }
  if (face) { ribbon(lrect, X + face * 7, y - 36, face, '#c0392b', 7, t); ribbon(lrect, X + face * 7, y - 32, face, '#f0c552', 6, t + 0.4); } else { ribbonHangs(lrect, X - 2 + Math.floor(t * 9) % 2, y - 32, '#c0392b', 3); }
}
function deskFan(t) {
  const { x, y } = FAN_AT.marketing, on = fansTurn() || hard('marketing');
  fanFoot((a, b, w, h, c) => lrect(x + a, y + b, w, h, c));
  lx.drawImage(stamp(`desk${on ? turnOf(t) : 0}`, 11, 11, put => fanHead((a, b, w, h, c) => put(a + 5, b + 5, w, h, c), 4, -1, on ? turnOf(t) : 0, '#ffffff', '#f08fb8')), x - 5, y - 13);
  if (on) ribbon(lrect, x - 5, y - 9, -1, '#f08fb8', 6, t);
}
export const FAN_DRAW = { it: itFan, marketing: deskFan, boss: t => RACK_THINGS.dyson({ y: FAN_AT.boss.y, off: !(fansTurn() || hard('boss')) }, FAN_AT.boss.x, t) };
/** Those of floor `f`, as [depth, draw]. */
export function fanItems(f, t) {
  return Object.entries(FAN_AT).filter(([id, at]) => at.floor === f && fanThere(id)).map(([id, at]) => [at.depth ?? at.y, () => FAN_DRAW[id](t)]);
}
