import { INK } from './sprites.js';
import { lrect } from './furniture.js';

// What a rainy day leaves on the ground floor (sim/weather.js): puddles on
// the car park with the rain ringing in them, a stand beside the way in that
// fills with umbrellas as the house arrives and empties as it leaves, and wet
// footprints across the reception while people are coming in. Drawn only,
// like the weather itself: no figure and no plan reads it, and nothing here
// draws a die. weather.test.mjs holds the places clear of what a decision can
// leave on the floor.

// [x, y, w] on the car park's asphalt, clear of the two parked cars
export const PUDDLES = [[554, 152, 16], [630, 143, 14], [734, 151, 18], [790, 154, 20], [846, 157, 16]];
export function puddle([x, y, w], t) {
  const third = Math.floor(w / 3);
  lrect(x + 3, y - 1, w - 7, 1, '#3a475c'); lrect(x + 1, y, w - 2, 1, '#3a475c'); lrect(x, y + 1, w, 1, '#334055'); lrect(x + 2, y + 2, w - 5, 1, '#334055');
  // the grey sky in it
  lrect(x + 3, y, third, 1, '#8fa3b8'); lrect(x + 4 + third, y, 2, 1, '#6f8196'); lrect(x + w - 6, y + 1, 3, 1, '#4f5f75');
  // a drop lands and its ring widens, at a beat of its own in each puddle
  const n = t * 1.3 + x * 0.071, beat = n % 1, at = x + 4 + ((x * 7 + Math.floor(n) * 5) % (w - 8));
  if (beat < 0.5) { const r = Math.floor(beat * 6); lrect(at - r, y + 1, 1, 1, '#c9d6e3'); lrect(at + r, y + 1, 1, 1, '#c9d6e3'); }
}

// the stand against the wall between the plant and the open front, and how
// many umbrellas are in it by the clock: none before 7:40, one more every
// quarter of an hour up to four, and from 16:30 one fewer every ten minutes
export const STAND = { x: 513, y: 121, most: 4 };
const BROLLIES = ['#c0392b', '#2f5f9e', '#2f9e5b', '#e0a91a'];
export const brolliesAt = time => time < 460 ? 0 : Math.max(0, Math.min(STAND.most, 1 + Math.floor((time - 460) / 15)) - Math.max(0, Math.ceil((time - 990) / 10)));
export function umbrellaStand(time) {
  const { x, y } = STAND, n = brolliesAt(time);
  for (let i = 0; i < n; i++) {
    const hx = x + 1 + i, top = y - 13 - (i % 2) * 2;
    lrect(hx, top, 1, 6, BROLLIES[i]);
    lrect(hx, top - 1, 1, 1, INK); lrect(hx + (i % 2 ? -1 : 1), top - 1, 1, 1, INK);
  }
  lrect(x, y - 8, 6, 8, INK); lrect(x + 1, y - 7, 4, 7, '#8a939c'); lrect(x + 1, y - 7, 4, 1, '#b5bcc4'); lrect(x + 1, y - 4, 4, 1, '#6d7680');
}

// the footprints in from the open front, wet while the house comes in and
// dry by half past ten
export const STEPS = { from: 518, to: 460, y: 139 };
export const wetAt = time => time < 470 ? 0 : time < 560 ? 1 : time < 630 ? (630 - time) / 70 : 0;
export function footprints(time) {
  const a = wetAt(time);
  if (a <= 0) return;
  const col = `rgba(58,66,80,${(0.55 * a).toFixed(3)})`;
  // a sole and a heel behind it, walking left, the feet two apart
  for (let x = STEPS.from - 4, i = 0; x > STEPS.to; x -= 7, i++) { const y = STEPS.y + (i % 2) * 2; lrect(x, y, 2, 1, col); lrect(x + 3, y, 1, 1, col); }
}

/** The ground floor's items on a rainy day, for the house to sort in. */
export function wetItems(time, t) {
  return [
    ...PUDDLES.map(p => [0.5, () => puddle(p, t)]),
    [0.5, () => footprints(time)],
    [STAND.y, () => umbrellaStand(time)],
  ];
}

// ---------- the floor the cleaner has just mopped (sim/mopping.js) ----------
// What it shows is handed in (mopView), so that this stays a drawing: the
// shine of the wet patch, fading as it dries; the prints Müller left across
// it, until the mop has been over them again; the bucket while the mop is in
// use.
/** The bucket standing on the floor, its feet at x, y. */
export function mopBucket(x, y) {
  lrect(x - 3, y - 10, 1, 3, INK); lrect(x + 3, y - 10, 1, 3, INK); lrect(x - 2, y - 11, 5, 1, INK);
  lrect(x - 4, y - 7, 9, 7, INK); lrect(x - 3, y - 6, 7, 5, '#8a96a8'); lrect(x - 3, y - 6, 7, 1, '#5aa9ff'); lrect(x - 3, y - 3, 7, 1, '#6f7a8c');
}
function mopShine(mop) {
  const a = mop.wet;
  const { from, to, y, h } = mop.patch, wet = `rgba(70,92,124,${(0.2 * a).toFixed(3)})`, glint = `rgba(255,255,255,${(0.55 * a).toFixed(3)})`;
  // the tiles a shade darker where they are wet, the edge ragged row by row
  for (let row = y - h, k = 0; row <= y + h; row++, k++) { const l = from + ((k * 5) % 4); lrect(l, row, to - ((k * 3) % 5) - l, 1, wet); }
  // and the ceiling's light lying in a few long streaks on it
  for (const [dx, dy, w] of MOP_GLINTS) if (from + dx < to) lrect(from + dx, y + dy, Math.min(w, to - from - dx), 1, glint);
}
// where the light lies on the wet patch: [from its left edge, from its middle, length]
const MOP_GLINTS = [[6, -7, 9], [24, -6, 5], [3, -2, 4], [15, -1, 11], [33, 1, 7], [8, 4, 6], [22, 6, 10], [12, 8, 4]];
function mopPrints(mop) {
  const a = mop.wet, col = `rgba(70,62,54,${(0.75 * a).toFixed(3)})`;
  // a sole and a heel behind it, the way he walked
  for (const p of mop.prints) if (p.x < mop.wipedTo) { const heel = p.dir < 0 ? 3 : -2; lrect(p.x, p.y, 2, 1, col); lrect(p.x + heel, p.y, 1, 1, col); }
}
/** The ground floor's items while the patch is wet, for the house to sort in. */
export function mopItems(mop) {
  const items = [];
  if (!mop) return items;
  if (mop.wet > 0) items.push([0.4, () => mopShine(mop)], [0.45, () => mopPrints(mop)]);
  if (mop.bucket) items.push([mop.bucket[1], () => mopBucket(...mop.bucket)]);
  return items;
}
