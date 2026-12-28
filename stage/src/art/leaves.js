import { INK, mix } from './sprites.js';
import { h1 } from './snow.js';

// Leaves and petals, painted: one of them, the heap, and the fans of the
// summer. Every function takes its painter `put(x, y, w, h, colour)` and
// paints the same pixels for the same numbers. Where they lie says
// render/season.js.

export const FALLEN = { leaves: ['#d07a2c', '#e6a03a', '#b5532a', '#8a4a24', '#f0c552'], petals: ['#f9d3de', '#f0b3c6', '#fff1f5'] };
/** Wet ones are darker, and stick. */
export const WET = Object.fromEntries(Object.entries(FALLEN).map(([k, l]) => [k, l.map(c => mix(c, '#3a2f2c', 0.3))]));

/** One of them in one of three shapes, `turn` it over and it shows its edge. */
export function leaf(put, x, y, c, k, turn = false) {
  if (turn) { put(x, y, 1, 1, c); if (k) put(x, y + 1, 1, 1, c); return; }
  put(x, y, k === 1 ? 1 : 2, 1, c);
  if (k) put(x + (k === 2 ? 1 : 0), y + 1, 1, 1, c);
}

/** The heap at its foot (0, 0), `much` of it there, 0 to 1. */
export function leafHeap(put, w, h, much) {
  const W = Math.max(3, Math.round(w * (0.45 + 0.55 * much))), H = Math.max(2, Math.round(h * much)), P = FALLEN.leaves;
  for (let i = -W; i <= W; i++) {
    const top = Math.round(H * (1 - (i / W) ** 2) + (h1(i, 77) - 0.5) * 2);
    if (top < 1) continue;
    for (let j = 0; j <= top; j++) {
      const l = h1((i >> 1) + 300 + (j >> 1) * 61, 3) * 0.6 + h1(i + 50 + j * 97, 5) * 0.4, low = j < 2;
      put(i, -j, 1, 1, j >= top ? '#7a3d1f' : l > 0.72 ? P[4] : l > 0.55 ? P[1] : l > 0.36 ? P[0] : l > 0.2 || !low ? P[2] : P[3]);
    }
  }
  // a few beside it that have not quite made it
  for (let i = 0; i < 9; i++) { const d = h1(i, 5) > 0.5 ? 1 : -1; leaf(put, d * (W + 1 + Math.floor(h1(i, 6) * 6)), -Math.floor(h1(i, 7) * 3), P[Math.floor(h1(i, 8) * 5)], i % 3); }
}

// ---------- the fans ----------
/** The cage and the blades, the middle at (0, 0): `face` -1, 0 or 1 which way
 *  it looks, `turn` 0 to 1 how far round the three blades are. */
export function fanHead(put, r, face, turn, hub = '#c0392b', col = '#8fb6d8') {
  const slim = face ? 0.72 : 1;
  for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
    const e = Math.hypot(i / slim, j);
    if (e > r + 0.4) continue;
    const a = (Math.atan2(j, i / slim) / Math.PI / 2 + turn / 3 + 2) * 3 % 1;
    const c = e > r - 0.7 ? INK : e < 1.6 ? hub : e > r - 1.7 ? '#dbe3ea' : a < 0.46 ? col : '#eef3f7';
    put(i, j, 1, 1, c);
  }
}
/** Standing on the floor at (0, 0), without its head. */
export function fanStand(put) { put(-6, -1, 13, 2, INK); put(-5, -2, 11, 1, '#7d848f'); put(0, -28, 1, 27, '#9aa0a8'); put(1, -28, 1, 27, INK); put(-1, -21, 3, 2, INK); }
/** On a table, foot and neck. */
export function fanFoot(put) { put(-3, -1, 7, 1, INK); put(-2, -2, 5, 1, '#e9ecef'); put(0, -4, 1, 2, INK); }
/** The ribbon somebody has tied to it, out on the wind. */
export function ribbon(put, x, y, dir, c, n, t) { for (let i = 0; i < n; i++) put(x + dir * i, y + Math.round(Math.sin(i * 1.1 - t * 11) * Math.min(1.3, i * 0.4)), 1, 1, c); }
/** And hanging down, once the fan is off. */
export function ribbonHangs(put, x, y, c, n) { put(x, y, 1, n, c); }
