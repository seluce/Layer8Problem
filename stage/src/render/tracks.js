import { WW } from '../sim/world.js';
import { env } from '../sim/state.js';
import { DOORSTEP, MOP_HEAD, TRACKS, dampness, mudOf, waterOf } from '../sim/tracks.js';
import { SHEETS, lx } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { mopBucket } from '../art/wet.js';

// The pictures of the tracks (sim/tracks.js): mud and water in the shape of
// the sole that left them, and the shine of the tiles behind a mop. The game
// hands them to the painters of the house and of the IT floor as
// hooks.trackItems (src/embed.js), the first thing on the floor under
// everybody's feet.
//
// A wet morning leaves a few hundred of them, and a picture is paid for in
// calls: a floor's are painted onto a sheet of their own and put down with
// one. A new print is painted on top; only when something has gone or dried
// is the sheet begun again, once a game minute at the most while nobody mops.

/** A sole on the floor, seen from the side of the house, walking to the
 *  right: [from the heel, down, length]. */
export const SOLES = {
  plain: [[0, 0, 1], [2, 0, 3], [2, 1, 2]],
  boot: [[0, 0, 2], [0, 1, 2], [3, 0, 1], [5, 0, 1], [3, 1, 3]],
  sneaker: [[0, 0, 1], [0, 1, 1], [2, 0, 1], [4, 0, 1], [3, 1, 1]],
  heel: [[0, 0, 1], [3, 0, 2], [3, 1, 1]],
  smooth: [[0, 0, 2], [3, 0, 3]],
  paw: [[0, 0, 2], [2, -1, 1], [2, 1, 1]]
};
/** How long the longest is: a print lies with its middle under the foot. */
const LONG = 5;
const MUD = '98,70,40', CLOD = '126,94,58', WATER = '46,54,72', LIGHT = '255,255,255';
const tint = (rgb, a) => `rgba(${rgb},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

/** One print at the minute `time`, painted with `put`. */
export function paintPrint(q, time, put = lrect) {
  const mud = mudOf(q, time), water = waterOf(q, time), left = q.x - (q.shoe === 'paw' ? 1 : LONG >> 1), w = LONG;
  const sole = col => { for (const [dx, dy, n] of SOLES[q.shoe]) put(q.dir > 0 ? left + dx : left + w - dx - n, q.y + dy, n, 1, col); };
  // the water under the mud, and alone where the mud has come off on the way
  if (water * (1 - mud) > 0.04) sole(tint(WATER, 0.5 * water * (1 - mud)));
  if (mud > 0.04) sole(tint(MUD, Math.min(0.82, mud)));
  // fresh from outside: a clod beside the sole now and then, by its number
  if (mud > 0.5 && q.n % 3 === 0) put(q.x + (q.n % 5) - 2, q.y + 2, 1 + (q.n % 2), 1, tint(CLOD, mud));
  // and the ceiling's light in the wet
  if (water > 0.62 && q.n % 2) put(q.dir > 0 ? left + 2 : left + w - 3, q.y, 1, 1, tint(LIGHT, 0.4 * water));
}

/** Where the wall meets the floor, and where the tiles end: out on the car
 *  park nobody sees a mop has been. */
const WALL = 112, endOf = floor => (floor === 'eg' ? DOORSTEP + 1 : WW);
/** The mopped tiles: one shape out of all the strokes, darker where it is
 *  wet, and the light of the lamps lying on it in streaks. */
export function paintDamp(spots, time, put = lrect, end = WW) {
  const rows = new Map();
  for (const d of spots) {
    const a = dampness(d, time);
    if (a <= 0) continue;
    for (let dy = -MOP_HEAD.ry; dy <= MOP_HEAD.ry; dy++) {
      const y = d.y + dy, half = Math.round(MOP_HEAD.rx * Math.sqrt(1 - (dy / MOP_HEAD.ry) ** 2)) - (y & 1);
      if (half < 1 || y < WALL || d.x - half >= end) continue;
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y).push([d.x - half, Math.min(end, d.x + half), a]);
    }
  }
  for (const [y, spans] of rows) {
    spans.sort((p, q) => p[0] - q[0]);
    let [x0, x1, a] = spans[0];
    const lay = () => {
      put(x0, y, x1 - x0, 1, tint('70,92,124', 0.16 * a));
      for (let x = x0 + 3 + (y * 7) % 11; x < x1 - 7; x += 27 + (y * 5) % 9) if (y % 4 === 0) put(x, y, Math.min(x1 - x, 4 + (y * 3 + x) % 6), 1, tint(LIGHT, 0.38 * a));
    };
    for (const [b0, b1, b] of spans.slice(1)) {
      if (b0 <= x1) { x1 = Math.max(x1, b1); a = Math.max(a, b); } else { lay(); [x0, x1, a] = [b0, b1, b]; }
    }
    lay();
  }
}

// ---------- a floor's sheet ----------
/** The band of a floor people walk in. */
const TOP = 106, HIGH = 70;
const sheets = new Map();
function sheetOf(floor, f) {
  let s = sheets.get(floor);
  if (!s) {
    const canvas = document.createElement('canvas');
    canvas.width = WW; canvas.height = HIGH;
    sheets.set(floor, s = { canvas, ctx: canvas.getContext('2d'), of: null, redo: -1, n: 0 });
  }
  const put = (x, y, w, h, col) => { s.ctx.fillStyle = col; s.ctx.fillRect(x, y - TOP, w, h); };
  if (s.of !== f || s.redo !== f.redo) {
    s.ctx.clearRect(0, 0, WW, HIGH);
    paintDamp(f.damp, env.time, put, endOf(floor));
    s.n = 0;
  }
  // the prints it has not got yet, in the order they were left
  for (const q of f.prints) if (q.n > s.n) paintPrint(q, env.time, put);
  Object.assign(s, { of: f, redo: f.redo, n: Math.max(s.n, f.prints.at(-1)?.n ?? 0) });
  return s.canvas;
}
function drawTracks(floor, f) {
  // the benches that read pixels off the figures' own canvas paint them there
  if (!SHEETS.kept) { paintDamp(f.damp, env.time, lrect, endOf(floor)); for (const q of f.prints) paintPrint(q, env.time); return; }
  lx.drawImage(sheetOf(floor, f), 0, TOP);
}

/** What of it lies on a floor: [depth, draw], under everything that stands there. */
export function trackItems(floor) {
  const f = TRACKS.floors[floor], b = TRACKS.bucket, items = [];
  if (f && (f.prints.length || f.damp.length)) items.push([0.48, () => drawTracks(floor, f)]);
  if (b?.floor === floor) items.push([b.y, () => mopBucket(b.x, b.y)]);
  return items;
}
