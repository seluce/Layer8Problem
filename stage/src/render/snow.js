import { hooks } from '../core/hooks.js';
import { WW, phase } from '../sim/world.js';
import { FLOOR_Y, STREET_Y, X_LEFT, X_RIGHT, Y_TOP, worldY } from '../sim/places.js';
import { clock, env } from '../sim/state.js';
import { GALA } from '../sim/gala.js';
import { WEATHER } from '../sim/weather.js';
import { SCENE } from '../sim/scene.js';
import { carAway } from '../sim/coming.js';
import { DOORSTEP } from '../sim/tracks.js';
import { MAN, PATH, SNOW, pathEnd, pathY, snowFalls, snowLies, snowStep, snowmanNow } from '../sim/snow.js';
import { LIFE } from '../sim/lives.js';
import { MAKERS } from '../lives/snowman.js';
import { HOUSE } from '../sim/offstage.js';
import { pokedNow } from './pokes.js';
import { GROUND, GROUND_Y, onPath, paintedMinute, printLeft, printsOf, shovelTaken, trodAt } from '../sim/snowprints.js';
import { SHEETS, lx } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { IT_GLASS, behindPane } from '../art/rooms.js';
import { ROOF } from '../art/floors.js';
import { GLASS, HOIST, SIGN } from '../art/building.js';
import { PLACES } from '../sim/places.js';
import { ball, cap, capOn, carSnow, drift, flakeTile, groundPixels, h1, icicles, lookOf, n1, rideSnow, shovelLeans, snowman } from '../art/snow.js';
import { STREET, clippedToStreet } from './street.js';
import { SOLES } from './tracks.js';

// The snow in the picture (sim/snow.js says how much): what lies on the roof
// and on the car park, on two sheets put down over the painted house, the
// prints in it, the caps on what drives and stands there, the snowman, and
// the flakes. The town in the windows and behind the house gets its white
// where it is painted (art/town.js, art/building.js, art/floors.js).
//
// In the game only: the house asks for all of it through hooks, which
// src/embed.js sets. A picture is paid for in calls, so what lies is painted
// once for each quarter of a step in depth and put down with one call, and
// the flakes are tiles: a few layers, each drawn with one call however many
// flakes fall.

const lookNow = () => lookOf(snowStep());

// ---------- what lies: a sheet for the roof and one for the car park ----------
/** Each in its floor's own numbers, over the whole width of the picture: the
 *  roof's from above the sign to the top of lift B. */
export const BANDS = { roof: [-24, 216], eg: [40, 192] };
const sheets = new Map();
function sheetOf(floor) {
  let s = sheets.get(floor);
  if (s) return s;
  const [y0, y1] = BANDS[floor], made = () => { const c = document.createElement('canvas'); c.width = X_RIGHT - X_LEFT; c.height = y1 - y0; return c; };
  const canvas = made(), prints = made();
  sheets.set(floor, s = { canvas, ctx: canvas.getContext('2d'), prints, over: prints.getContext('2d'), key: null, of: null, redo: -1, n: 0 });
  return s;
}
const onSheet = (ctx, y0) => (x, y, w, h, col) => { ctx.fillStyle = col; ctx.fillRect(x - X_LEFT, y - y0, w, h); };

/** Where the two cars stand it is dry: the boss's all day, unless a carton has
 *  his place (sim/theme-left.js), Müller's when he came before the snow. */
const dry = (x, y, left, foot, s) => x > left + 2 + n1(y, s, 2) * 3 && x < left + 68 - n1(y, s + 2, 2) * 3 && y > foot - 10 && y < foot + 0.5;
export function wornAt(x, y, boxed) {
  if (onPath(x, Math.round(y - (n1(x, 3, 9) - 0.5) * 3))) return 1.6;
  const { parking: his, parkingCeo: boss } = PLACES;
  if ((!boxed && dry(x, y, boss.x - 35, boss.y, 4)) || (SNOW.kind === 'first' && !carAway() && dry(x, y, his.x - 35, his.y, 8))) return 1.3;
  return trodAt('eg', x, y);
}
function paintGround(s, floor, look, seed, worn) {
  const [x0, x1] = GROUND[floor], [y0, y1] = GROUND_Y, img = s.ctx.createImageData(x1 - x0, y1 - y0);
  groundPixels(img.data, x0, x1, y0, y1, look, seed, worn);
  s.ctx.putImageData(img, x0 - X_LEFT, y0 - BANDS[floor][0]);
}
const PAINT = {
  roof(s, put, look) {
    const most = n => Math.min(n, look.cap), thick = look.cap > 1 ? 1 : 0;
    paintGround(s, 'roof', look, 21, (x, y) => trodAt('roof', x, y));
    // the parapet at the back, blown up against it
    for (const [a, b, k] of [[0, 306, 31], [360, 450, 32], [496, WW, 33]]) { cap(put, a, b, 108, look.cap, k); drift(put, a, b, 113, look.drift, k + 3); }
    cap(put, 304, 362, 50, look.cap + thick, 41); cap(put, 449, 498, 46, look.cap + thick, 42);
    for (const x of ROOF.hvac) cap(put, x, x + 40, 84, look.cap, x);
    cap(put, 372, 452, 96, most(2), 51); cap(put, 500, 596, 96, most(2), 52);
    cap(put, 394, 424, 108, look.cap, 53); cap(put, 394, 424, 100, most(2), 54);
    for (let x = 628; x < 690; x += 12) cap(put, x, x + 10, 100, most(3), x);
    cap(put, SIGN.x, SIGN.x + SIGN.w, SIGN.y, look.cap + thick, 61);
    for (const [y, half] of [[58, 6], [66, 4]]) put(ROOF.mast - half, y - 1, half * 2 + 1, 1, '#f3f7fb');
    if (look.ice) { icicles(put, SIGN.x, SIGN.x + SIGN.w, SIGN.y + SIGN.h, 7); icicles(put, 306, 360, 54, 8); icicles(put, 450, 496, 50, 9); }
    // the house's own edge either side, and the top of lift B
    const edge = most(3), top = worldY('og5', 18) - 6 - FLOOR_Y.roof;
    put(-6, top - edge, 6, edge, '#f3f7fb'); put(WW, top - edge, 6, edge, '#f3f7fb');
    cap(put, HOIST.x0 - 4, HOIST.x1 + 4, HOIST.top - 6 - FLOOR_Y.roof, look.cap, 71);
  },
  eg(s, put, look) {
    // asked once and not for every pixel: it goes through all that decisions have left
    const boxed = !!hooks.boxParks?.();
    paintGround(s, 'eg', look, 22, (x, y) => wornAt(x, y, boxed));
    // open at the back and at the side, and blown in: on the wall between the
    // pillars and at its foot
    for (const [a, b, k] of [[520, 596, 81], [608, 756, 82], [768, 866, 83], [868, X_RIGHT, 84]]) cap(put, a, b, 104, look.cap, k);
    for (const [a, b, k] of [[521, 596, 85], [608, 756, 86], [768, 900, 87], [906, X_RIGHT, 88]]) drift(put, a, b, 113, look.drift, k);
    cap(put, 672, 698, 92, look.cap, 89); cap(put, 860, 870, 52, look.cap, 90);
    if (look.ice) icicles(put, 521, 900, 44, 12);
    // the banks of what Egon has shovelled
    if (SNOW.path > 0) for (let x = PATH.from[0] + 4; x < pathEnd() - 2; x++) { const n = Math.round(1 + look.cap * 0.5 * n1(x, 7, 5)), y = Math.round(pathY(x) + (n1(x, 3, 9) - 0.5) * 3) - PATH.half - 1; if (y > 114) put(x, y - n, 1, n, x % 5 ? '#f3f7fb' : '#dfe8f1'); }
    // the pavement on the other side of the house
    cap(put, X_LEFT, -6, STREET_Y - 4 - FLOOR_Y.eg, Math.min(3, look.cap), 91);
  }
};
/** At dusk and at night the light pass darkens the house and not what lies
 *  beside it (render/live.js): the white there is given the hour's colour. */
const DUSK = { evening: 'rgba(74,66,104,0.42)', night: 'rgba(24,32,66,0.62)' };
function tintOutside(s, floor, ph) {
  if (!DUSK[ph]) return;
  const { ctx, canvas } = s, x = WW + 6 - X_LEFT;
  ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = DUSK[ph];
  ctx.fillRect(0, 0, -6 - X_LEFT, canvas.height); ctx.fillRect(x, 0, canvas.width - x, canvas.height);
  if (floor === 'roof') ctx.fillRect(-6 - X_LEFT, 0, WW + 12, 112 - BANDS.roof[0]);
  ctx.globalCompositeOperation = 'source-over';
}
function layBase(s, floor, look) {
  const f = printsOf(floor), ph = phase(env.time), key = `${look.d}|${ph}|${floor === 'eg' ? `${SNOW.path}|${carAway()}|${!!hooks.boxParks?.()}` : ''}|${f.worn ? paintedMinute() : ''}`;
  if (s.key === key) return;
  s.key = key;
  s.ctx.clearRect(0, 0, s.canvas.width, s.canvas.height);
  PAINT[floor](s, onSheet(s.ctx, BANDS[floor][0]), look);
  tintOutside(s, floor, ph);
}
/** A print's colour: the grey under a dusting, blue in the shade of the snow. */
const DENT = [[1.4, '104,114,132'], [2.6, '138,158,186'], [9, '128,150,180']];
const FOOT = { ...SOLES, claw: [[0, 0, 1], [1, -1, 1], [1, 1, 1], [2, 0, 1]] };
function layPrints(s, floor, look) {
  const f = printsOf(floor), y0 = BANDS[floor][0], put = onSheet(s.over, y0), rgb = DENT.find(([to]) => look.d < to)[1];
  if (s.of !== f || s.redo !== f.redo || s.rgb !== rgb) { s.over.clearRect(0, 0, s.prints.width, s.prints.height); s.n = 0; }
  for (const q of f.list) {
    if (q.n <= s.n) continue;
    const a = (0.9 * printLeft(q)).toFixed(2), col = `rgba(${rgb},${a})`;
    for (const [dx, dy, n] of FOOT[q.shoe]) put(q.dir > 0 ? q.x - 2 + dx : q.x + 3 - dx - n, q.y + dy, n, 1, col);
  }
  Object.assign(s, { of: f, redo: f.redo, rgb, n: Math.max(s.n, f.list.at(-1)?.n ?? 0) });
}
/** What lies on the floors in the picture, over the painted house and under
 *  everything that lives (render/house.js drawWorld), in world numbers. */
export function snowGround(shown) {
  if (!snowLies() || GALA.on || !SHEETS.kept) return;
  const look = lookNow();
  for (const floor of Object.keys(BANDS)) {
    if (!shown.includes(floor) && !(floor === 'roof' && shown.includes('og5'))) continue;
    const s = sheetOf(floor);
    layBase(s, floor, look);
    layPrints(s, floor, look);
    const y = FLOOR_Y[floor] + BANDS[floor][0];
    lx.drawImage(s.canvas, X_LEFT, y); if (s.n) lx.drawImage(s.prints, X_LEFT, y);
  }
}

// ---------- the flakes ----------
/** The layers, from the far one to the near: how fast they fall and drift,
 *  how many to a tile, and from how thick a snowfall on they are there. */
export const LAYERS = [
  { size: 96, n: 30, fall: 13, wind: 4, from: 0.05, big: false },
  { size: 112, n: 24, fall: 20, wind: 7, from: 0.35, big: false },
  { size: 128, n: 17, fall: 31, wind: 11, from: 0.65, big: true },
  { size: 104, n: 30, fall: 25, wind: 9, from: 1.15, big: true }
];
const tiles = [];
function patternOf(i) {
  if (tiles[i]) return tiles[i];
  const { size, n, big } = LAYERS[i], c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = c.height = size;
  flakeTile((a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); }, size, n, i * 20, big);
  return (tiles[i] = lx.createPattern(c, 'repeat'));
}
/** Snow falling through open air, x0 to x1 and top to bottom; `dy` is where
 *  the painter's numbers begin in the world's, so that a flake goes on where
 *  the next stretch of air takes over. */
export function snowFalling(x0, x1, top, bottom, t, dy = 0) {
  if (x1 <= x0 || bottom <= top) return;
  LAYERS.forEach((l, i) => {
    const a = Math.min(1, (SNOW.falls - l.from) / 0.2);
    if (a <= 0) return;
    const ox = Math.round(t * l.wind + Math.sin(t * 0.4 + i * 2) * 5) % l.size, oy = Math.round(t * l.fall) % l.size - dy;
    lx.save(); lx.globalAlpha = a; lx.translate(ox, oy); lx.fillStyle = patternOf(i); lx.fillRect(x0 - ox, top - oy, x1 - x0, bottom - top); lx.restore();
  });
}
/** Flakes past a window, behind whatever stands inside before the glass. */
export function snowPast(q, t, put = lrect) {
  const w = q.x1 - q.x0, h = q.bottom - q.top, n = Math.max(3, Math.round(w * h / 60 * Math.min(1.4, SNOW.falls)));
  for (let i = 0; i < n; i++) {
    const fall = 5 + (i % 4) * 2.4, x = q.x0 + Math.floor((h1(i, q.x0) * w + t * (1 + i % 3) + Math.sin(t * 0.7 + i) * 1.5 + w * 4) % w), y = q.top + Math.floor((h1(i, q.x0 + 5) * h + t * fall) % h);
    if (!behindPane(q, x, y)) put(x, y, 1, 1, i % 3 ? '#ffffff' : '#dbe5ef');
  }
}
/** The two windows of the IT floor, which paints itself (render/live.js). */
export function snowAtIT(t, put) { if (snowFalls() && !GALA.on) for (const q of IT_GLASS) snowPast(q, t, put); }
/** Over the roof, above the house and beside it, where nothing stands in
 *  front (render/house.js drawWorld), in world numbers and no farther than
 *  the picture shows. */
export function snowOpen(v, t) {
  if (!snowFalls() || GALA.on) return;
  const foot = worldY('roof', 121), left = Math.max(X_LEFT, Math.floor(v.x0) - 1), right = Math.min(X_RIGHT, Math.ceil(v.x0 + v.vw) + 1), top = Math.max(Y_TOP, Math.floor(v.y0) - 1), bottom = Math.min(STREET_Y, Math.ceil(v.y0 + v.vh) + 1);
  snowFalling(left, right, top, Math.min(foot, bottom), t);
  snowFalling(left, Math.min(right, -6), Math.max(foot, top), bottom, t); snowFalling(Math.max(left, WW + 6), right, Math.max(foot, top), bottom, t);
}

// ---------- on what stands and drives there ----------
const seedOf = s => [...String(s)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7);
const lying = () => snowLies() && !GALA.on;
/** On a car of the car park (art/furniture.js). Müller's windscreen has the
 *  one hole he drove here by. */
export function snowCar(x, y, body, dir) { if (lying()) carSnow(lrect, x, y, lookNow(), seedOf(body) % 50, body === '#4f81bd', dir); }
/** On somebody who drives by (render/street.js, art/site.js). */
export function snowRide(kind, x, y, long, dir) { if (lying()) rideSnow(lrect, kind, Math.round(x), Math.round(y), long, dir, lookNow(), long); }
/** On anything else out there with an edge to lie on: `w` wide from `x`. */
export function snowCap(x, w, y, seed, most = 3) { if (lying()) capOn(lrect, x, w, y, Math.min(most, lookNow().cap), seed); }

// ---------- the snowman ----------
/** Whether what stands at `x` on the car park is nobody's to see, because a
 *  scene plays there: a question to be kept and asked again. */
export function givesWayAt(x) {
  const aside = { scene: null, away: false };
  return () => {
    if (aside.scene !== SCENE.id) Object.assign(aside, { scene: SCENE.id, away: false });
    if (!SCENE.id || aside.away) return aside.away;
    // once out of the way it stays so until the scene is over
    const at = PLACES[SCENE.at];
    return (aside.away = (at?.floor === 'eg' && Math.abs(at.x - x) < 62) || (hooks.actThings?.('eg') ?? []).some(th => th.y > 140 && th.x > x - 90 && th.x < x + 24));
  };
}
const manGivesWay = givesWayAt(MAN.x);
/** What is drawn of him just now, or null. */
export const manShown = () => { const man = snowmanNow(); return man && !manGivesWay() && !hooks.placeTwoTaken?.() ? man : null; };

// ---------- the items of a floor ----------
/** Now and then the breath of somebody out there. */
function breath(p, t) {
  const a = (t + seedOf(p.id) % 32 / 10) % 3.2;
  if (a > 1.1) return;
  const x = Math.round(p.x + (p.ax || 0)) + p.dir * (7 + Math.round(a * 5)), y = Math.round(p.y + (p.ay || 0)) - 19 - Math.round(a * 4), c = `rgba(240,246,252,${(0.6 * (1 - a / 1.1)).toFixed(2)})`;
  lrect(x, y, 2, 1, c); if (a > 0.3) lrect(x + p.dir, y - 1, 2, 2, c);
}
/** The ball one of the two is rolling, growing on its way (lives/snowman.js). */
function rolling() {
  const items = [];
  for (const [id, r, n] of [['lena', 7, 1], ['torben', 5, 2]]) {
    const p = HOUSE[id], m = MAKERS[id];
    if (LIFE.cues[`roll_${id}`] == null || SNOW.man.built >= n || !p.visible || p.floor !== 'eg') continue;
    const k = Math.max(0, Math.min(1, (p.x - m.from) / (m.x - m.from))), R = Math.round(2 + (r - 2) * k);
    items.push([p.y + 0.6, () => ball(lrect, Math.round(p.x) + p.dir * (9 + R), Math.round(p.y) - R + 1, R + (R > 3 ? 1 : 0), R)]);
  }
  return items;
}
/** Poked, he wobbles (render/pokes.js). */
function wobble() {
  const p = pokedNow('snowman'), a = p ? clock - p.at : 9;
  return a < 0.7 ? Math.round(Math.sin(a * 24) * 1.7 * (1 - a / 0.7)) : 0;
}
/** The sun on it: a point here and there, for a moment. */
function glitter(floor, t) {
  const [x0, x1] = GROUND[floor], boxed = !!hooks.boxParks?.();
  for (let i = 0; i < 16; i++) {
    const n = Math.floor(t * 0.7 + i * 0.37), a = (t * 0.7 + i * 0.37) % 1, x = x0 + 4 + Math.floor(h1(n, i + 60) * (x1 - x0 - 8)), y = GROUND_Y[0] + 3 + Math.floor(h1(n, i + 90) * 56);
    if (a > 0.45 || (floor === 'eg' && wornAt(x, y, boxed) > 0.3)) continue;
    lrect(x, y, 1, 1, '#ffffff');
    if (a > 0.12 && a < 0.32) { lrect(x - 1, y, 3, 1, 'rgba(255,255,255,0.75)'); lrect(x, y - 1, 1, 3, 'rgba(255,255,255,0.75)'); }
  }
}
/** What the snow adds to floor `f`, as [depth, draw]; `people` are on it. */
export function snowItems(f, people, t) {
  if (GALA.on) return [];
  const items = [];
  if (snowFalls()) {
    // past the windows, behind everything that stands in the room
    if (GLASS[f]?.some(q => !q.open)) items.push([-10, () => { for (const q of GLASS[f]) if (!q.open) snowPast(q, t); }]);
    if (f === STREET.floor) items.push([0.05, () => clippedToStreet(() => snowFalling(STREET.x0, STREET.x1, STREET.top, STREET.wall, t, FLOOR_Y.eg))]);
  }
  if (!GROUND[f] || !snowLies()) return items;
  if (WEATHER.now === 'clear' && phase(env.time) === 'day' && SNOW.depth >= 1.4) items.push([0.3, () => glitter(f, t)]);
  for (const p of people) if (p.visible && !p.sit && !p.behindWall && (f === 'roof' || p.x > DOORSTEP)) items.push([p.y + 0.3, () => breath(p, t)]);
  if (f !== 'eg') return items;
  if (SNOW.shovel && !shovelTaken()) items.push([123, () => shovelLeans(lrect, 532, 123)]);
  items.push(...rolling());
  const man = manShown();
  if (man) items.push([MAN.y, () => snowman(lrect, MAN.x + wobble(), MAN.y, man.kind, man.built, man.m)]);
  return items;
}
