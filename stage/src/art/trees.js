import { mix } from './sprites.js';
import { h1 } from './snow.js';

// The trees behind the car park's wall, painted: the old one in the middle
// with a crown as wide as four parking places, and a young one on each side.
// Every function takes its painter `put(x, y, w, h, colour)` and paints the
// same pixels for the same numbers. What they wear says sim/season.js; what
// stands in front of them - the wall, the pillars, the lamp, the sign - is
// painted after them (art/floors.js).
//
// A crown is worked out once, as runs of one colour along a line, and kept:
// the house is painted anew at every change of the light.

const h2 = (x, y, s) => h1(x + y * 7919, s), smooth = t => t * t * (3 - 2 * t);
const n2 = (x, y, s, w) => { const i = Math.floor(x / w), j = Math.floor(y / w), f = smooth(x / w - i), g = smooth(y / w - j); return (h2(i, j, s) * (1 - f) + h2(i + 1, j, s) * f) * (1 - g) + (h2(i, j + 1, s) * (1 - f) + h2(i + 1, j + 1, s) * f) * g; };

/** Each: its foot, the middle of its crown, how thick the trunk is, and the
 *  round parts of the crown as [dx, dy, r]. */
const YOUNG = [[0, -8, 15], [-10, 3, 11], [10, 2, 12], [0, 6, 12]];
const OLD = [[0, -14, 30], [-28, -4, 22], [28, -6, 24], [-10, 8, 20], [16, 8, 20], [44, 4, 14], [-44, 4, 13]];
export const TREES = [
  { id: 'west', x: 560, cy: 74, trunk: 3, seed: 11, blobs: YOUNG },
  { id: 'old', x: 712, cy: 76, trunk: 7, seed: 53, blobs: OLD, nest: [31, -9] },
  { id: 'east', x: 846, cy: 74, trunk: 3, seed: 41, blobs: YOUNG }
];
/** The open back of the car park they stand in: under the ceiling, down to
 *  behind the wall. */
export const TREE_AIR = { x0: 520, x1: 900, top: 44, foot: 104 };

/** A crown's colours, from the shade to the spark. `thin` is how much of it
 *  one sees through, `other` what of it has turned already and into what. */
export const CROWN = {
  buds: { thin: 0.68, c: ['#6f7d46', '#8a9c50', '#a6bb5f', '#c3d67d', '#e3efae'] },
  blossom: { thin: 0.2, c: ['#a8607c', '#d98aa8', '#f0b3c6', '#f9d3de', '#fff1f5'] },
  fresh: { thin: 0.13, c: ['#3f7338', '#5b9440', '#7db651', '#a1cf6b', '#d2eb9c'] },
  green: { thin: 0.08, c: ['#234f33', '#2f6b41', '#3f8a4c', '#5aa85b', '#86c46f'] },
  turning: { thin: 0.13, c: ['#2f5a33', '#4a7a3d', '#6a9647', '#8fb255', '#bccf74'], other: { much: 0.44, c: ['#8f6a22', '#b98a2b', '#d9ab38', '#ecc651', '#f8e184'] } },
  gold: { thin: 0.3, c: ['#7a3d1f', '#a9521f', '#d07a2c', '#e6a03a', '#f4cf62'] },
  last: { thin: 0.76, c: ['#6a3a22', '#8f4c22', '#b0662a', '#cb8a37', '#e2b256'] }
};
const BARK = ['#3b2c25', '#5a4334', '#75593f'], NEST = ['#6b5138', '#8a6b48'];
const WHITE = '#f3f7fb';

const kept = new Map();
/** A tree in a look: { runs: [[x, y, w, colour]], snow: the same for what
 *  lies on its boughs }. */
export function treeRuns(tree, look) {
  const key = `${tree.id}:${look}`;
  if (kept.has(key)) return kept.get(key);
  const { x: x0, cy, trunk, seed, blobs, nest } = tree, px = new Map(), white = new Map(), { x0: a, x1: b, top, foot } = TREE_AIR;
  const dot = (to, x, y, c) => { if (x >= a && x < b && y >= top && y < foot) to.set(y * 2000 + x, c); };
  const along = (dx, dy, r, u) => [Math.round(x0 + dx * u * 1.1 + Math.sin(u * 5 + seed + dx) * 1.2), Math.round(cy + 10 + (dy - 10 - r * 0.45) * u)];
  for (let y = foot - 1; y > cy; y--) for (let i = 0; i < trunk; i++) dot(px, x0 - (trunk >> 1) + i, y, BARK[i === 0 ? 2 : i >= trunk - 1 ? 0 : 1]);
  for (const [dx, dy, r] of blobs) {
    for (let i = 0; i <= 40; i++) {
      const u = i / 40, [X, Y] = along(dx, dy, r, u);
      dot(px, X, Y, BARK[1]); if (u < 0.5) dot(px, X + 1, Y, BARK[0]);
      // twigs, now to one side, now to the other
      if (i % 7 === 5) { const d = i % 2 ? 1 : -1, l = 3 + Math.floor(h1(i + dx, seed) * 5); for (let k = 1; k <= l; k++) dot(px, X + d * k, Y - Math.floor(k * 0.8), BARK[0]); }
    }
    for (let i = 0; i < r * 1.6; i++) { const [X, Y] = along(dx, dy, r, i / (r * 1.6)); if (h1(i, seed + 5) > 0.3) dot(white, X, Y - 1, WHITE); }
  }
  // last year's nest, to be seen once the leaves are off
  if (nest) for (let i = 0; i < 7; i++) { dot(px, x0 + nest[0] + i, cy + nest[1], NEST[i & 1]); if (i > 0 && i < 6) dot(px, x0 + nest[0] + i, cy + nest[1] + 1, NEST[(i + 1) & 1]); if (i % 2) dot(white, x0 + nest[0] + i, cy + nest[1] - 1, WHITE); }
  const crown = CROWN[look];
  if (crown) {
    const reach = Math.max(...blobs.map(([dx, , r]) => Math.abs(dx) + r)) + 6;
    for (let y = top; y < foot; y++) for (let x = x0 - reach; x < x0 + reach; x++) {
      let m = -9;
      for (const [dx, dy, r] of blobs) m = Math.max(m, 1 - Math.hypot(x - x0 - dx, (y - cy - dy) * 1.12) / r);
      m += (n2(x, y, seed, 5) - 0.5) * 0.36 + (n2(x, y, seed + 1, 2) - 0.5) * 0.16;
      if (m < 0 || n2(x, y, seed + 7, 4) * 0.6 + h2(x, y, seed + 8) * 0.4 < crown.thin) continue;
      const lit = n2(x, y, seed + 3, 7) * 0.5 + n2(x, y, seed + 4, 3) * 0.3 + (1 - (y - cy + 26) / 60) * 0.42 + (x0 - x) / 300;
      const C = crown.other && n2(x, y, seed + 13, 9) * 0.75 + n2(x, y, seed + 14, 3) * 0.25 < crown.other.much ? crown.other.c : crown.c;
      let c = lit > 0.78 ? C[3] : lit > 0.52 ? C[2] : C[1];
      if (m < 0.07) c = lit > 0.62 ? C[1] : C[0];
      if (h2(x, y, seed + 6) > 0.95 && m > 0.1) c = lit > 0.55 ? C[4] : C[2];
      dot(px, x, y, c);
    }
  }
  const runs = map => {
    const out = [];
    for (const [at, c] of [...map].sort((p, q) => p[0] - q[0])) {
      const last = out.at(-1), y = Math.floor(at / 2000), x = at % 2000;
      if (last && last[1] === y && last[0] + last[2] === x && last[3] === c) last[2]++; else out.push([x, y, 1, c]);
    }
    return out;
  };
  const made = { runs: runs(px), snow: runs(white) };
  kept.set(key, made);
  return made;
}

/** The hour's and the weather's colour over them, and how much of it: they
 *  stand behind the house, in the light of the sky there (art/rooms.js SKY). */
const HOUR = { evening: ['#4a3d66', 0.42], night: ['#0f1630', 0.74] };
const AIR = { cloudy: ['#8593a2', 0.12], rain: ['#5f6a78', 0.26], snow: ['#b3c1d0', 0.18] };
/** All of them in `look`, at the hour `ph` under `sky`; `dark` 0 to 1 is how
 *  far a storm has come, `snow` 0 to 2 how much lies (sim/snow.js snowLevel). */
export function paintTrees(put, look, ph, { sky = 'clear', dark = 0, snow = 0 } = {}) {
  if (!look) return;
  const tinted = new Map();
  const tint = c => {
    let t = tinted.get(c);
    if (t) return t;
    t = c;
    if (AIR[sky]) t = mix(t, ...AIR[sky]);
    if (dark) t = mix(t, '#2b3340', 0.5 * dark);
    if (HOUR[ph]) t = mix(t, ...HOUR[ph]);
    tinted.set(c, t);
    return t;
  };
  for (const tree of TREES) {
    const { runs, snow: white } = treeRuns(tree, look);
    for (const [x, y, w, c] of runs) put(x, y, w, 1, tint(c));
    // on the leaves none lies: they are off by the time it falls
    if (snow && !CROWN[look]) for (const [x, y, w, c] of white) { put(x, y, w, 1, tint(c)); if (snow > 1 && (x + y) % 3) put(x, y - 1, w, 1, tint(c)); }
  }
}

/** The small ones along the street in the windows (art/town.js): the crown
 *  and the light on it. */
export const STREET_TREE = {
  bare: null, buds: ['#8a9c50', '#a6bb5f'], blossom: ['#e39ab4', '#f7cbd8'], fresh: ['#6fa84a', '#9acb66'], green: ['#3a7f48', '#5aa85b'],
  turning: ['#8f9a3e', '#d9ab38'], gold: ['#c06f2a', '#e6a03a'], last: ['#8f5a2c', '#b0762f']
};
