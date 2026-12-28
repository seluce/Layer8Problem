import { INK } from './sprites.js';

// Snow, painted: what lies on an edge, on the ground, in a drift, on a car,
// and the three snowmen. Every function takes its painter `put(x, y, w, h,
// colour)` and draws the same pixels for the same numbers: where it lies thick
// or thin is noise read off the place, never a die. How deep and when, says
// sim/snow.js; where on the house, render/snow.js.

const S = '#f3f7fb', S1 = '#dfe8f1', S2 = '#c3d1e0';
export const SNOW_WHITE = S;
// on the ground a step darker than on an edge: the lamps and the glow over the
// finished picture (render/gloss.js) take it up to white by day
const RGB = { grain: [243, 247, 251], S: [225, 233, 243], wave: [208, 219, 232], hollow: [191, 205, 222], rim: [168, 186, 207], shade: [40, 52, 74] };

// ---------- noise ----------
export const h1 = (n, s = 0) => { let h = Math.imul((n | 0) + 374761393, 668265263) ^ Math.imul(s + 97, 2246822519); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const h2 = (x, y, s) => h1(x + y * 7919, s);
const smooth = t => t * t * (3 - 2 * t);
/** Along a line: `w` pixels from one height to the next. */
export const n1 = (x, s, w) => { const i = Math.floor(x / w), f = smooth(x / w - i); return h1(i, s) * (1 - f) + h1(i + 1, s) * f; };
const n2 = (x, y, s, w, h) => { const i = Math.floor(x / w), j = Math.floor(y / h), f = smooth(x / w - i), g = smooth(y / h - j); return (h2(i, j, s) * (1 - f) + h2(i + 1, j, s) * f) * (1 - g) + (h2(i, j + 1, s) * (1 - f) + h2(i + 1, j + 1, s) * f) * g; };

/** What a depth (sim/snow.js) looks like: how high it stands on an edge, how
 *  much of the ground it covers, whether it is still only grains, how high it
 *  has blown against a wall, and whether icicles hang. */
export const lookOf = d => ({
  d, grains: d < 1.4, more: (d - 1) * 0.22,
  cap: d < 0.3 ? 0 : d < 1.4 ? 1 : d < 2.25 ? 2 : d < 2.6 ? 3 : d < 2.9 ? 4 : 5,
  cover: 0.93 + (d - 2) * (d < 2 ? 0.5 : 0.27),
  drift: d < 1.4 ? 0 : d < 2.25 ? 2 : d < 2.9 ? 4 : 7,
  ice: d >= 2.4
});

// ---------- on an edge ----------
/** Snow lying on an edge at `y`, `w` wide from `x`, `high` pixels at its best;
 *  `s` is which edge it is, so a thing that moves keeps its own snow. With an
 *  `edge` colour it has a line round it, for a car. */
export function capOn(put, x, w, y, high, s = 1, edge = null) {
  let last = 0;
  for (let i = 0; i < w; i++) {
    const end = Math.min(i, w - 1 - i), round = high > 2 ? Math.min(1, (end + 1.4) / Math.min(4, high)) : 1;
    const h = high < 2 ? (high > 0 && n1(i, s, 5) > 0.28 ? 1 : 0) : Math.round((high + (n1(i, s, 7) - 0.5) * high * 0.7) * round);
    if (h < 1) { last = 0; continue; }
    put(x + i, y - h, 1, h, S);
    if (edge) { put(x + i, y - h - 1, 1, 1, edge); if (last && last < h) put(x + i - 1, y - h, 1, h - last, edge); if (last > h) put(x + i, y - last, 1, last - h, edge); last = h; }
    if (h > 1) put(x + i, y - 1, 1, 1, S1);
    if (h > 3) put(x + i, y - 2, 1, 1, S1);
    // it hangs over the edge here and there
    if (high > 1 && n1(i, s + 9, 5) > 0.62) put(x + i, y, 1, high > 4 ? 2 : 1, S1);
  }
}
export const cap = (put, x0, x1, y, high, s, edge) => capOn(put, x0, x1 - x0, y, high, s, edge);
/** Icicles under an edge. */
export function icicles(put, x0, x1, y, s) {
  for (let x = x0 + 2; x < x1 - 1; x += 2 + Math.floor(h1(x, s) * 6)) { const n = 1 + Math.floor(h1(x, s + 3) ** 2 * 7); put(x, y, 1, n, '#dcebf7'); if (n > 3) put(x + 1, y, 1, n >> 1, '#a9c4da'); }
}
/** Blown against a wall whose foot is at `y`. */
export function drift(put, x0, x1, y, high, s) {
  if (!high) return;
  for (let x = x0; x < x1; x++) {
    const n = Math.round(high * (0.25 + n1(x, s, 26) * 0.9 + (n1(x, s + 1, 6) - 0.5) * 0.3));
    if (n < 1) continue;
    put(x, y - n, 1, n + 1, S); put(x, y, 1, 1, S1); if (n > 3) put(x, y - 1, 1, 1, S1);
  }
}

// ---------- on the ground ----------
const BAY = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]].map(r => r.map(v => v / 16));
const fields = new Map();
/** The noise of one stretch of ground, worked out once: where it is thin,
 *  where it lies in waves, where grains gather, and what glints. */
function fieldOf(x0, x1, y0, y1, s) {
  const key = `${x0}:${x1}:${y0}:${y1}:${s}`;
  let f = fields.get(key);
  if (f) return f;
  const w = x1 - x0, h = y1 - y0, thin = new Float32Array(w * h), tone = new Float32Array(w * h), grain = new Float32Array(w * h), glint = new Uint8Array(w * h);
  for (let y = y0, i = 0; y < y1; y++) for (let x = x0; x < x1; x++, i++) {
    thin[i] = n2(x, y, s, 15, 4) * 0.65 + n2(x, y, s + 1, 5, 2) * 0.35;
    tone[i] = (n2(x + y * 1.5, y, s + 2, 46, 9) * 0.6 + n2(x, y, s + 3, 17, 4) * 0.4) * 3.1 - 1.05 + (BAY[y & 3][x & 3] - 0.5) * 0.3;
    grain[i] = 0.5 * n2(x, y, s, 38, 8) + 0.3 * n2(x, y, s + 1, 11, 3) + Math.max(0, 0.42 - (y - y0) * 0.05);
    glint[i] = h2(x, y, s + 5) > 0.9955 ? 1 : 0;
  }
  fields.set(key, f = { w, h, thin, tone, grain, glint });
  return f;
}
/** Snow on the ground from (x0, y0) to (x1, y1), as pixels: `data` is RGBA of
 *  just that size. `worn(x, y)` from 0 to 1 is how trodden it is there; over 1
 *  it is cleared. */
export function groundPixels(data, x0, x1, y0, y1, look, s, worn = () => 0) {
  const { w, h, thin, tone, grain, glint } = fieldOf(x0, x1, y0, y1, s);
  const set = (i, [r, g, b], a) => { data[i * 4] = r; data[i * 4 + 1] = g; data[i * 4 + 2] = b; data[i * 4 + 3] = a; };
  if (look.grains) {
    // a dusting: denser along the wall and in the hollows
    for (let i = 0; i < w * h; i++) {
      const x = i % w, y = (i / w) | 0, k = grain[i] + look.more - worn(x0 + x, y0 + y) * 0.35;
      if (k <= 0.24) { data[i * 4 + 3] = 0; continue; }
      const under = Math.min(0.62, (k - 0.24) * 1.9), top = k > 0.3 + BAY[(y0 + y) & 3][(x0 + x) & 3] * 0.5 ? 0.7 : 0;
      set(i, RGB.grain, Math.round(255 * (1 - (1 - under) * (1 - top))));
    }
    return;
  }
  const dig = look.cover > 1 ? 0.75 : 0.62;
  let above = new Float32Array(w).fill(-1), row = new Float32Array(w);
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const k = worn(x0 + x, y0 + y), lies = look.cover - k * (k > 1 ? 1.2 : dig) - thin[i];
      row[x] = lies;
      // where it ends, the edge of it throws a line of shade
      if (lies < 0) { if (above[x] >= 0) set(i, RGB.shade, 89); else data[i * 4 + 3] = 0; continue; }
      set(i, lies < 0.05 ? RGB.rim : tone[i] > 1 ? RGB.hollow : tone[i] > 0.45 ? RGB.wave : RGB.S, 255);
      if (glint[i] && lies > 0.2 && tone[i] > 0.45) set(i, [255, 255, 255], 255);
    }
    [above, row] = [row, above];
  }
}

// ---------- on what drives ----------
const LINE = '#8fa3ba';
/** On a car as art/furniture.js draws it (70 long, its feet at `y`): on the
 *  roof, the bonnet and the boot, and in the corners of the panes. `scraped`:
 *  its windscreen is iced over but for the one hole somebody drives by. */
export function carSnow(put, x, y, look, s, scraped = false, dir = 1) {
  if (!look.cap) return;
  if (look.cap < 2) { capOn(put, x + 15, 38, y - 24, 1, s); capOn(put, x + 1, 12, y - 15, 1, s + 1); capOn(put, x + 55, 14, y - 15, 1, s + 2); put(x + 18, y - 17, 6, 1, S1); put(x + 35, y - 17, 5, 1, S1); }
  else {
    put(x + 15, y - 24, 38, 1, S); capOn(put, x + 14, 40, y - 24, look.cap + 1, s, LINE); put(x + 1, y - 15, 13, 1, S1); put(x + 54, y - 15, 15, 1, S1);
    capOn(put, x, 14, y - 15, look.cap, s + 1, LINE); capOn(put, x + 54, 16, y - 15, look.cap, s + 2, LINE);
    put(x + 18, y - 17, 15, 1, S1); put(x + 35, y - 17, 15, 1, S1);
    if (look.cap > 3) { for (let i = 0; i < 7; i++) { put(x + 18, y - 23 + i, 8 - i, 1, i ? S1 : S); put(x + 43 + i, y - 23 + i, 7 - i, 1, i ? S1 : S); } put(x + 1, y - 14, 10, 1, S1); put(x + 58, y - 14, 9, 1, S1); }
    else { put(x + 18, y - 23, 4, 1, S1); put(x + 46, y - 23, 4, 1, S1); }
  }
  if (!scraped) return;
  // the pane he looks through, white with frost, and the hole in it
  const g = dir > 0 ? x + 35 : x + 18;
  put(g, y - 23, 15, 7, '#d3e0ec'); for (let i = 0; i < 15; i += 2) put(g + i, y - 23 + (i * 5) % 7, 1, 1, S);
  const e = dir > 0 ? g + 7 : g + 4;
  put(e, y - 21, 4, 3, '#9fc6e0'); put(e + 1, y - 22, 2, 5, '#9fc6e0');
}
/** And on somebody who drives by in the street: [how far along, how wide, how
 *  far up] of every edge it lies on, driving to the right, `long` in all. */
const EDGES = {
  car: [[13, 37, 29], [1, 11, 18], [51, 14, 18]],
  bus: [[1, 110, 41]],
  van: [[1, 56, 36], [58, 17, 26]],
  small: [[7, 23, 23], [1, 5, 12], [32, 5, 12]]
};
export function rideSnow(put, kind, x, y, long, dir, look, s) {
  for (const [i, [at, w, up]] of (EDGES[kind] ?? EDGES.car).entries()) capOn(put, dir < 0 ? x + long - at - w : x + at, w, y - up, Math.min(3, look.cap), s + i);
}

/** Egon's snow shovel, leaning, its blade on the ground at (x, y). */
export function shovelLeans(put, x, y) {
  for (let i = 0; i < 20; i++) put(x + (i >> 2), y - 8 - i, 1, 1, i > 17 ? INK : '#c9a14a');
  put(x - 4, y - 9, 9, 9, INK); put(x - 3, y - 8, 7, 7, '#d94141'); put(x - 3, y - 2, 7, 1, S1); put(x, y - 8, 1, 6, '#a83232');
}

// ---------- the snowmen ----------
export function ball(put, cx, y, rx, ry) {
  for (let r = -ry - 1; r <= ry + 1; r++) { const q = Math.round((rx + 1) * Math.sqrt(Math.max(0, 1 - (r / (ry + 1.3)) ** 2))); if (q > 0) put(cx - q, y + r, q * 2 + 1, 1, INK); }
  for (let r = -ry; r <= ry; r++) { const q = Math.round(rx * Math.sqrt(Math.max(0, 1 - (r / (ry + 0.4)) ** 2))), third = Math.ceil(rx / 3); put(cx - q, y + r, q * 2 + 1, 1, S); put(cx + Math.max(0, q - third), y + r, Math.min(q, third) + 1, 1, S1); if (r >= ry - 1) put(cx - q, y + r, q * 2 + 1, 1, S2); }
}
const WATER = '#3a475c', DEEP = '#334055';
/** The box a snowman is drawn in, round his feet: left, up, right, down. */
export const MAN_BOX = [20, 42, 21, 4];
/** What is left of him: a puddle, and what he had on. */
function puddle(put, x, y, kind) {
  put(x - 11, y - 1, 23, 1, WATER); put(x - 14, y, 28, 2, WATER); put(x - 10, y + 2, 21, 1, DEEP); put(x - 8, y, 7, 1, '#8fa3b8'); put(x + 5, y + 1, 4, 1, '#6f8196');
  put(x - 4, y - 1, 6, 2, S); put(x - 3, y - 2, 3, 1, S);
  put(x + 1, y, 4, 1, '#e8842c'); put(x + 5, y, 1, 1, '#c96a1c');
  if (kind === 'classic') { put(x - 13, y - 4, 9, 1, INK); put(x - 11, y - 8, 5, 4, INK); put(x - 11, y - 5, 5, 1, '#c0392b'); }
  if (kind === 'boss') { put(x - 11, y, 2, 1, '#c0392b'); put(x - 10, y + 1, 7, 1, '#c0392b'); put(x + 9, y - 1, 7, 1, '#9aa3ad'); put(x + 15, y - 1, 2, 2, INK); }
  if (kind === 'admin') { put(x - 12, y + 1, 8, 1, '#f2c230'); put(x - 13, y, 2, 1, '#f2c230'); put(x + 8, y - 4, 5, 5, INK); put(x + 9, y - 3, 3, 3, '#c0392b'); put(x - 6, y + 2, 9, 1, '#3b4250'); }
}
/** One of the three, his feet at (x, y): `built` how many of the five steps
 *  are done (three balls, the face, what he wears), `m` from 1 as built down
 *  to 0, the puddle. */
export function snowman(put, x, y, kind, built = 5, m = 1) {
  if (m <= 0.05) { puddle(put, x, y, kind); return; }
  const size = v => Math.max(1, Math.round(v * (0.45 + 0.55 * m))), soft = m < 0.7, wide = soft ? 1 : 0, lean = soft ? 1 : 0;
  const r1 = size(8), r2 = size(6), r3 = size(4), y1 = y - r1 + 1, y2 = y1 - r1 - r2 + 3, y3 = y2 - r2 - r3 + 2, f = x + lean, done = built >= 5;
  put(x - r1 - 1, y, r1 * 2 + 4, 1, '#b7c6d8');
  if (soft) { put(x - r1 - 5, y + 1, r1 * 2 + 11, 1, WATER); put(x - r1 - 2, y + 2, r1 * 2 + 4, 1, DEEP); put(x - 4, y + 1, 5, 1, '#8fa3b8'); }
  // the arms go behind him, and hang as he does
  const arm = kind === 'admin' ? '#6b7280' : '#5a3f28', sag = soft ? 3 : 0;
  if (done) {
    for (let i = 0; i < 7; i++) { put(x - r2 - i, y2 - 1 - Math.floor(i * 0.7) + (sag && i > 3 ? sag : 0) + (sag ? Math.floor(i * 0.9) : 0), 1, 1, arm); put(x + r2 + i, y2 - 1 - Math.floor(i * 0.7) + (sag ? Math.floor(i * 1.2) : 0), 1, 1, arm); }
    if (!sag && kind !== 'boss') { put(x - r2 - 7, y2 - 7, 1, 3, arm); put(x + r2 + 7, y2 - 7, 1, 3, arm); }
  }
  ball(put, x, y1, r1 + wide, r1 - 1);
  if (built >= 2) { ball(put, x, y2, r2 + wide, r2 - 1); put(x - r2 + 2, y1 - r1 + 1, r2 * 2 - 3, 1, S1); }
  if (built >= 3) { ball(put, f, y3, r3, r3); put(f - r3 + 2, y2 - r2 + 1, r3 * 2 - 3, 1, S1); }
  if (built < 4) return;
  // the face: coal, a carrot
  put(f - 2, y3 - 1, 1, 1, INK); put(f + 1, y3 - 1, 1, 1, INK); put(f, y3, 4, 1, '#e8842c'); put(f + 4, y3 + (soft ? 1 : 0), 1, 1, '#c96a1c');
  if (kind === 'boss') { put(f - 3, y3 - 2, 2, 1, INK); put(f + 1, y3 - 2, 2, 1, INK); put(f - 3, y3 - 3, 1, 1, INK); put(f + 3, y3 - 3, 1, 1, INK); put(f - 1, y3 + 2, 3, 1, INK); put(f - 2, y3 + 3, 1, 1, INK); put(f + 2, y3 + 3, 1, 1, INK); }
  else { put(f - 2, y3 + 1, 1, 1, INK); put(f - 1, y3 + 2, 2, 1, INK); put(f + 1, y3 + 2, 1, 1, INK); }
  if (!done) return;
  if (kind === 'classic') {
    // a top hat, a scarf, coal for buttons
    put(f - 6, y3 - r3, 12, 1, INK); put(f - 4, y3 - r3 - 6, 8, 6, INK); put(f - 3, y3 - r3 - 2, 6, 1, '#c0392b');
    put(f - 4, y3 + r3 - 1, 9, 2, '#2f9e5b'); put(f + 2, y3 + r3 + 1, 2, 5, '#2f9e5b'); put(f + 2, y3 + r3 + 5, 2, 1, '#247a46');
    for (const d of [0, 3]) put(x, y2 + d, 1, 1, INK);
  } else if (kind === 'admin') {
    // one for the IT: a headset, a network cable for a scarf, a badge, a mug on the arm
    put(f - 3, y3 - r3 - 1, 7, 1, INK); put(f - 5, y3 - 3, 2, 4, INK); put(f + 4, y3 - 3, 2, 3, INK); put(f - 4, y3 - r3, 1, 2, INK); put(f + 4, y3 - r3, 1, 2, INK);
    put(f - 4, y3 + r3 - 1, 9, 1, '#f2c230'); put(f - 5, y3 + r3, 10, 1, '#d9a818'); put(f - 4, y3 + r3 + 1, 1, 6, '#f2c230'); put(f - 5, y3 + r3 + 7, 3, 2, S1); put(f - 4, y3 + r3 + 7, 1, 1, '#c9a227');
    put(x + 1, y2 - 1, 5, 6, INK); put(x + 2, y2, 3, 4, '#f4f4ef'); put(x + 2, y2 + 1, 2, 1, '#2f5f9e');
    const mx = x + r2 + (sag ? 5 : 6), my = y2 - (sag ? -2 : 10); put(mx, my, 5, 5, INK); put(mx + 1, my + 1, 3, 3, '#c0392b'); put(mx + 5, my + 1, 1, 2, INK);
  } else {
    // and one everybody recognises: a tie, grey sides, a golf club
    for (const hx of [f - r3 - 2, f + r3 + 1]) { put(hx, y3 - 1, 2, 4, INK); put(hx + (hx < f ? 1 : 0), y3 - 1, 1, 3, '#9aa3ad'); }
    put(f - 3, y3 - r3 + 1, 2, 1, '#9aa3ad'); put(f + 2, y3 - r3 + 1, 2, 1, '#9aa3ad');
    put(x - 2, y3 + r3, 5, 2, '#c0392b'); put(x - 1, y3 + r3 + 2, 3, 7, '#c0392b'); put(x + 1, y3 + r3 + 2, 1, 7, '#922b21'); put(x, y3 + r3 + 9, 1, 1, '#c0392b');
    const cx = x + r2 + 6, cy = y2 - 5 + sag * 2;
    for (let i = 0; i < y - cy; i++) put(cx + (i >> 3), cy + i, 1, 1, '#9aa3ad');
    put(cx + ((y - cy) >> 3), y - 1, 5, 2, INK); put(cx, cy, 1, 4, INK);
  }
}

// ---------- in the air ----------
/** One tile of falling flakes, `size` on a side, `n` of them: what is drawn
 *  again and again over an open stretch (render/snow.js). `s` is the layer. */
export function flakeTile(put, size, n, s, big) {
  for (let i = 0; i < n; i++) {
    const x = Math.floor(h1(i, s + 11) * size), y = Math.floor(h1(i, s + 12) * size);
    put(x, y, 1, 1, big ? '#ffffff' : 'rgba(255,255,255,0.72)');
    if (big && h1(i, s + 15) > 0.5) put((x + 1) % size, y, 1, 1, 'rgba(255,255,255,0.8)');
  }
}
