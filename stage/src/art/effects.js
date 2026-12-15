import { fx } from '../core/util.js';
import { worldY } from '../sim/places.js';
import { spawn } from '../sim/particles.js';
import { ACT } from '../sim/acts.js';
import { INK } from './sprites.js';
import { deskPhone, deskScreen, lrect, sitStandDesk } from './furniture.js';

// Fire, water, smoke and broken glass: what a played scene (src/staging/acts.js)
// has happen in a room, as painters like those of the building site
// (art/site.js). `th` is the line of the table, `x` and th.y where it is, `t`
// the clock and `age` the seconds since it began.
//
// Nothing large flashes: a glow swells and fades slowly (GLOW_BEAT), so that
// no emergency is a strobe for somebody who cannot have one.

export const GLOW_BEAT = 2.4;
const ageOf = th => ACT.t - th.born - (th.late || 0);
const drop = (th, x, y, o) => spawn({ x, y: worldY(th.floor, y), ...o });
const spread = (th, age) => (th.grows ? Math.min(1, age / th.grows) : 1);

/** Drops flying off where water hits: back to `dir`, in small arcs. */
function splash(x, y, t, dir) { for (let i = 0; i < 9; i++) { const k = (t * 2.1 + i / 9) % 1, out = (i * 5 % 7 - 2) * 3.2; lrect(Math.round(x + dir * out * k), Math.round(y - Math.sin(k * 3.1) * (5 + i * 3 % 8)), i % 3 ? 1 : 2, 2, i % 2 ? '#d6ecfa' : '#8fc7ee'); } }

export const EFFECTS = {
  // flames on top of something, `w` wide and `h` high
  fire(th, x, t) {
    const { y, w = 24, h = 16 } = th;
    for (let i = 0; i < w; i += 2) {
      const k = Math.abs(Math.sin(t * 7 + i * 1.7) + Math.sin(t * 11.3 + i * 0.9)) / 2, u = 1 - Math.abs(i - w / 2) / w, p = Math.round(h * (0.35 + 0.65 * k) * u);
      lrect(x + i, y - p, 2, p, '#e0452a'); lrect(x + i, y - Math.round(p * 0.7), 2, Math.round(p * 0.7), '#f2802b'); lrect(x + i, y - Math.round(p * 0.35), 2, Math.round(p * 0.35), '#ffd75a');
    }
    if (fx() < 0.35) drop(th, x + fx() * w, y - h, { kind: 'smoke', vx: (fx() - 0.5) * 8, vy: -16, life: 1.6 });
    if (fx() < 0.1) drop(th, x + fx() * w, y - h / 2, { kind: 'spark', vx: (fx() - 0.5) * 30, vy: -30, life: 0.6 });
  },
  // light over a part of a room: `col` as three numbers, `a` at its strongest
  glow(th, x, t) { const { y, w, h, col, a = 0.2, steady } = th; lrect(x, y, w, h, `rgba(${col},${(a * (steady ? 1 : 0.55 + 0.45 * Math.sin(t * GLOW_BEAT))).toFixed(3)})`); },
  // a jet out of a pipe, from (x, y) to `to`, falling `fall` on the way
  jet(th, x, t) {
    const { y, to, fall = 10, col = '#8fc7ee', light = '#d6ecfa' } = th, n = Math.abs(to - x), s = Math.sign(to - x);
    for (let i = 0; i < n; i += 2) { const yy = Math.round(y + (i / n) ** 2 * fall + Math.sin(t * 20 + i / 3) * 0.6); lrect(x + i * s, yy, 2, 3, (i + Math.floor(t * 30) * 2) % 10 < 4 ? light : col); }
    splash(to, y + fall, t, -s);
  },
  // hot steam out of a seam, up and to `dir`
  steam(th, x, t) {
    const { y, dir = 1, much = 0.5 } = th, n = Math.max(3, Math.round(much * 14));
    for (let i = 0; i < n; i++) { const k = (t * 0.9 + i / n + (i * 7 % 5) / 11) % 1, r = Math.round(2 + k * 6); lrect(Math.round(x + dir * k * (12 + i * 5 % 17) - r / 2), Math.round(y - k * (16 + i * 11 % 15) - r / 2), r, r, `rgba(236,241,246,${(0.5 * (1 - k)).toFixed(2)})`); }
  },
  // a pool that spreads on the floor
  puddle(th, x, t, age) {
    const { y, w = 60, col = '110,170,215' } = th, u = Math.max(4, Math.round(w * spread(th, age)));
    for (const [k, dy, hh, a] of [[1, 0, 3, 0.42], [0.86, -2, 2, 0.36], [0.8, 3, 2, 0.36], [0.5, 5, 1, 0.3]]) lrect(Math.round(x - u * k / 2), y + dy, Math.round(u * k), hh, `rgba(${col},${a})`);
    lrect(Math.round(x - u / 4 + Math.sin(t) * 3), y, Math.round(u / 5), 1, 'rgba(255,255,255,0.45)');
  },
  // a drop from the ceiling every `every` seconds, and its ring below
  drip(th, x, t, age) {
    const { y, top = 48, every = 1.1, col = '#8fc7ee' } = th, k = age % every, fall = 0.55;
    if (k < fall) lrect(x, Math.round(top + (y - top) * (k / fall) ** 2), 1, 3, col);
    else if (k < fall + 0.3) { const r = Math.round((k - fall) * 22); lrect(x - r, y, 2, 1, col); lrect(x + r, y, 2, 1, col); lrect(x - 1, y - 2, 1, 1, col); }
    lrect(x - 1, top - 1, 3, 2, col);
  },
  // the sprinklers: `w` of the room under water from the ceiling
  sprinkler(th, x, t) { const { y, w } = th; for (let i = 0; i < w / 4; i++) { const k = (t * 1.9 + (i * 37 % 29) / 29) % 1; lrect(x + i * 4 + (i * 7 % 3), Math.round(50 + (y - 50) * k), 1, 5, i % 3 ? 'rgba(150,200,235,0.7)' : 'rgba(225,240,250,0.8)'); } for (let i = 20; i < w; i += 60) { lrect(x + i, 46, 5, 3, INK); lrect(x + i + 1, 48, 3, 2, '#c9cfd6'); } },
  // sheets out of a printer, flying, and the pile they make
  sheets(th, x, t, age) {
    const { y, dir = 1, black = false, floorY = 130 } = th, page = black ? '#23262d' : '#f4f4ef', edge = black ? '#5c6474' : '#8a8f99';
    if (!th.stopped) for (let i = 0; i < 4; i++) { const k = (t * 0.9 + i / 4) % 1, px = x + dir * k * (26 + i * 5), py = y - Math.sin(k * 2.6) * 18 + k * k * (floorY - y + 10); lrect(Math.round(px), Math.round(py), 7, 5, edge); lrect(Math.round(px) + 1, Math.round(py) + 1, 5, 3, page); }
    const n = Math.min(14, 3 + Math.floor(age * 0.8));
    for (let i = 0; i < n; i++) { const px = x + dir * (14 + (i * 13 % 26)) - (i % 2) * 5, py = floorY + (i * 5 % 9) - Math.floor(i / 5); lrect(px, py, 8, 3, edge); lrect(px + 1, py, 6, 2, page); }
  },
  // glass that bursts out of (x, y) and lies there
  shards(th, x, t, age) { for (let i = 0; i < 16; i++) { const vx = (i * 29 % 17 - 8) * 5, vy = -20 - (i * 13 % 11) * 5, land = (th.floorY ?? 130) + i % 5, py = Math.min(land, th.y - (i * 7 % 20) + vy * age + 130 * age * age), fell = py >= land, k = fell ? Math.min(age, 0.9) : age; lrect(Math.round(x + vx * k), Math.round(py), i % 3 ? 2 : 3, i % 2 ? 2 : 1, i % 2 ? '#cfe6f5' : '#9fc6e0'); } },
  // something that sparks, now and then
  zap(th, x, t) {
    const on = Math.sin(t * 5 + x) + Math.sin(t * 8.3) > 0.9;
    if (!on) return;
    for (let i = 0, px = x, py = th.y; i < 4; i++) { const nx = px + Math.round((fx() - 0.5) * 8), ny = py + 3; lrect(Math.min(px, nx), py, Math.abs(nx - px) + 1, 1, '#dff3ff'); lrect(nx, py, 1, 3, '#7fd6ff'); px = nx; py = ny; }
    if (fx() < 0.5) drop(th, x, th.y, { kind: 'spark', vx: (fx() - 0.5) * 70, vy: -20 - fx() * 40, life: 0.3 + fx() * 0.4 });
  },
  // cartons, `n` of them in stacks of `high`
  boxes(th, x) { const { y, n = 9, high = 3 } = th; for (let i = 0; i < n; i++) { const c = Math.floor(i / high), r = i % high, bx = x + c * 23 + (i * 5 % 3), by = y - r * 17; lrect(bx, by - 17, 22, 17, INK); lrect(bx + 1, by - 16, 20, 15, i % 2 ? '#c08a52' : '#b57f48'); lrect(bx + 1, by - 11, 20, 1, '#9a6a3a'); lrect(bx + 9, by - 16, 3, 15, '#d8b483'); lrect(bx + 14, by - 7, 5, 4, '#f4f4ef'); } },
  bucket(th, x, t) { const { y, full } = th; lrect(x, y - 13, 15, 13, INK); lrect(x + 1, y - 12, 13, 11, '#8a96a8'); lrect(x + 2, y - 12, 2, 11, '#b8c2ca'); lrect(x, y - 13, 15, 2, INK); if (full) { lrect(x + 1, y - 13, 13, 2, '#8fc7ee'); lrect(x + 3 + Math.round(Math.sin(t * 3) * 2), y - 13, 4, 1, '#d6ecfa'); } },
  // cables hanging from the ceiling like creepers
  lianas(th, x, t) { const { w = 90 } = th, cols = ['#f2c230', '#3f7fd0', '#8a8f98', '#d94141', '#5c6474']; for (let i = 0; i < w / 6; i++) { const long = 22 + (i * 17 % 31), px = x + i * 6; for (let k = 0; k < long; k++) lrect(Math.round(px + Math.sin(k / 7 + i + Math.sin(t * 0.8 + i) * 0.3) * 3), 47 + k, 1, 1, cols[i % 5]); lrect(Math.round(px + Math.sin(long / 7 + i) * 3) - 1, 47 + long, 3, 3, INK); } },
  // all the lights of a rack (or of `n` side by side) in the same beat
  beat(th, x, t) { const { y = 73, n = 1, step = 30, w = 14, h = 42, col = '#5dff8a' } = th, on = Math.sin(t * Math.PI * 2 * (th.hz ?? 1)) > 0; for (let r = 0; r < n; r++) for (let yy = 0; yy < h; yy += 6) { lrect(x + r * step, y + yy, w, 2, '#14161b'); if (on) for (let d = 0; d < w; d += 3) lrect(x + r * step + d, y + yy, 2, 1, (yy / 6 + d) % 4 ? col : '#f2a23a'); } },
  // racks without a light
  dead(th, x) { const { n = 1, step = 30 } = th; for (let r = 0; r < n; r++) for (let yy = 73; yy < 116; yy += 6) lrect(x + r * step + 17, yy, 6, 1, '#14161b'); },
  // a screen pulled out of a rack: a skull and its countdown, or a bar that runs
  screen(th, x, t) {
    const { y, show = 'skull' } = th;
    lrect(x, y, 26, 20, INK); lrect(x + 1, y + 1, 24, 18, show === 'skull' ? '#2a0d10' : '#0d1a12');
    if (show === 'skull') { const c = Math.sin(t * GLOW_BEAT * 2) > -0.5 ? '#ff5a4a' : '#a8322a'; lrect(x + 8, y + 3, 10, 7, c); lrect(x + 10, y + 10, 6, 3, c); lrect(x + 10, y + 5, 2, 3, '#2a0d10'); lrect(x + 14, y + 5, 2, 3, '#2a0d10'); lrect(x + 12, y + 11, 1, 2, '#2a0d10'); lrect(x + 14, y + 11, 1, 2, '#2a0d10'); lrect(x + 3, y + 15, Math.max(0, 20 - Math.floor(t * 1.5) % 21), 2, '#ffd75a'); }
    else { const k = Math.min(1, 0.11 + (ACT.t - th.born) / 60); lrect(x + 3, y + 7, 20, 5, '#1f5a32'); lrect(x + 4, y + 8, Math.round(18 * k), 3, '#ff5a4a'); for (let i = 0; i < 3; i++) lrect(x + 3, y + 2 + i * 2 - (i > 1 ? 1 : 0), 6 + (i * 5 + Math.floor(t * 3)) % 12, 1, '#5dff8a'); }
  },
  // the battery that has blown up like a balloon, breathing
  battery(th, x, t) { const { y } = th, k = Math.round(1 + Math.sin(t * 3)); lrect(x - k, y - 20 - k, 26 + 2 * k, 20 + k, INK); lrect(x + 1 - k, y - 19 - k, 24 + 2 * k, 18 + k, '#4a5160'); lrect(x + 4 - k, y - 15 - k, 18 + 2 * k, 9 + k, '#5c6474'); lrect(x + 4, y - 23 - k, 4, 4, '#d94141'); lrect(x + 18, y - 23 - k, 4, 4, '#3f7fd0'); lrect(x + 8, y - 12, 10, 5, '#f2c230'); lrect(x + 12, y - 12, 2, 3, INK); if (th.taped) for (const d of [3, 11, 19]) lrect(x + d - k, y - 19 - k, 4, 18 + k, '#8a96a8'); else if (fx() < 0.3) drop(th, x + 24, y - 14, { kind: 'smoke', vx: 12 + fx() * 10, vy: -10, life: 1 }); },
  // rime on everything, and its glitter
  frost(th, x, t) { const { y, w = 200 } = th; for (let i = 0; i < w; i += 4) { const r = i * 37 % 23, up = r < 6 ? 5 + r : r % 4; lrect(x + i, 121 - up, 4, up + 1, `rgba(235,246,255,${r < 6 ? 0.55 : 0.8})`); if (r % 3 === 0) lrect(x + i + r % 4, y + (i * 11 % 19) - 5, 3 + r % 5, 1, 'rgba(225,240,250,0.55)'); if (Math.sin(t * 2 + i) > 0.96) lrect(x + i, 70 + (i * 13 % 44), 2, 2, '#ffffff'); } },
  // the emergency generator, running: it shakes, and smokes
  generator(th, x, t) { const { y } = th, j = th.off ? 0 : Math.round(Math.sin(t * 40)); lrect(x, y - 30 + j, 52, 27, INK); lrect(x + 1, y - 29 + j, 50, 25, '#4f7a52'); lrect(x + 3, y - 26 + j, 20, 18, '#3c5f40'); for (let i = 0; i < 5; i++) lrect(x + 5, y - 24 + i * 3 + j, 16, 1, INK); lrect(x + 28, y - 26 + j, 19, 11, '#23262d'); lrect(x + 30, y - 24 + j, 6, 6, '#e9e4d6'); lrect(x + 33, y - 23 + j, 1, 3, '#d94141'); lrect(x + 40, y - 23 + j, 4, 2, th.off ? '#7a1c16' : '#5dff8a'); lrect(x + 4, y - 3, 8, 3, INK); lrect(x + 40, y - 3, 8, 3, INK); lrect(x + 6, y - 42 + j, 4, 13, INK); lrect(x + 7, y - 41 + j, 2, 12, '#8a8f98'); if (!th.off && fx() < 0.35) drop(th, x + 8, y - 43, { kind: 'smoke', vx: 4 + fx() * 8, vy: -18, life: 1.5 }); },
  // the board's carp, on the carpet or in a bucket
  koi(th, x, t) { const { n = 3, y } = th; for (let i = 0; i < n; i++) { const hop = Math.max(0, Math.sin(t * 6 + i * 2)) * 5, px = x + i * 15, py = Math.round(y - 3 - hop), c = ['#f2802b', '#f4f4ef', '#e0453a'][i % 3]; lrect(px, py, 9, 4, INK); lrect(px + 1, py + 1, 6, 2, c); lrect(px + 8, py - 1 + Math.round(Math.sin(t * 14 + i)), 2, 5, c); lrect(px + 2, py + 1, 1, 1, INK); } },
  // a raccoon on the switch, chewing
  raccoon(th, x, t) { const { walks } = th, b = Math.floor(t * 4) % 2, y = th.y - (walks ? Math.floor(t * 8) % 2 : 8); if (!walks) { lrect(x - 8, th.y - 8, 36, 8, INK); lrect(x - 7, th.y - 7, 34, 6, '#2c313b'); for (let i = 0; i < 7; i++) lrect(x - 4 + i * 4, th.y - 5, 2, 2, (i + Math.floor(t * 3)) % 3 ? '#5dff8a' : '#f2a23a'); } lrect(x + 12, y - 8, 10, 5, INK); for (let i = 0; i < 4; i++) lrect(x + 13 + i * 2, y - 7, 2, 3, i % 2 ? '#5c6068' : '#9aa0a8'); lrect(x, y - 11, 14, 11, INK); lrect(x + 1, y - 10, 12, 9, '#8a8f98'); lrect(x - 4, y - 14 + b, 10, 9, INK); lrect(x - 3, y - 13 + b, 8, 7, '#b5bac2'); lrect(x - 3, y - 11 + b, 8, 2, '#2a2d33'); lrect(x - 2, y - 11 + b, 1, 1, '#ffe9a8'); lrect(x + 2, y - 11 + b, 1, 1, '#ffe9a8'); lrect(x - 4, y - 15 + b, 3, 2, INK); lrect(x + 3, y - 15 + b, 3, 2, INK); if (!walks) for (let i = 0; i < 7; i++) lrect(x - 8 + i, y - 5 + (i % 2), 1, 1, '#f2c230'); },
  // the stray under the desk: it wags, and looks up
  dog(th, x, t) { const { y } = th, w = Math.floor(t * 9) % 2; lrect(x, y - 9, 15, 7, INK); lrect(x + 1, y - 8, 13, 5, '#b98a58'); lrect(x + 1, y - 4, 13, 1, '#e9d9bd'); for (const d of [1, 5, 9, 12]) { lrect(x + d, y - 3, 3, 3, INK); lrect(x + d + 1, y - 3, 1, 2, '#b98a58'); } lrect(x - 6, y - 14, 10, 9, INK); lrect(x - 5, y - 13, 8, 7, '#b98a58'); lrect(x - 8, y - 10, 4, 4, INK); lrect(x - 7, y - 9, 3, 2, '#e9d9bd'); lrect(x - 8, y - 10, 1, 1, '#111'); lrect(x - 3, y - 11, 1, 2, INK); lrect(x + 1, y - 14, 3, 6, '#7a5632'); lrect(x + 14, y - 12 - w, 2, 5, INK); lrect(x + 15 + w, y - 14 - w, 2, 3, INK); },
  // a rack that leans: `to` pixels at its top, in `secs`
  tilt(th, x, t, age) { const { y, from = 0, to = 6, secs = 10 } = th, lean = from + (to - from) * Math.min(1, age / secs); for (let r = 0; r < 55; r++) { const px = Math.round(x - lean * r / 55), yy = y - r, row = (r - 5) % 6; lrect(px, yy, 26, 1, INK); if (r > 1 && r < 54) lrect(px + 1, yy, 24, 1, '#22262e'); if (r > 4 && r < 50 && row < 4) { lrect(px + 3, yy, 20, 1, '#2c313b'); if (row === 2) { lrect(px + 4, yy, 10, 1, '#4a5263'); lrect(px + 18, yy, 1, 1, Math.sin(t * 6 + r) > 0 ? '#5dff8a' : '#14161b'); lrect(px + 21, yy, 1, 1, '#f2a23a'); } } } },
  // a cup where none belongs, and its steam
  mugs(th, x, t) { const { y } = th; lrect(x - 4, y, 18, 2, '#8a8f98'); lrect(x, y - 8, 9, 8, INK); lrect(x + 1, y - 7, 7, 6, '#f4f4ef'); lrect(x + 1, y - 7, 7, 1, '#6b4a2f'); lrect(x + 9, y - 6, 2, 4, INK); for (let i = 0; i < 3; i++) lrect(x + 2 + i * 2 + Math.round(Math.sin(t * 2 + i)), y - 12 - (t * 5 + i * 3) % 6, 1, 2, 'rgba(240,244,248,0.6)'); },
  // a fire extinguisher left standing, and the toaster it was for: forbidden, and past it
  bottle(th, x) { const { y } = th; lrect(x, y - 17, 8, 17, INK); lrect(x + 1, y - 16, 6, 15, '#c0392b'); lrect(x + 1, y - 16, 2, 15, '#e0584a'); lrect(x + 1, y - 10, 6, 4, '#f4f4ef'); lrect(x + 2, y - 20, 4, 4, INK); lrect(x + 5, y - 21, 4, 2, INK); lrect(x - 2, y - 16, 2, 9, INK); lrect(x - 1, y - 18, 3, 2, INK); },
  toaster(th, x, t) { const { y } = th; lrect(x, y - 7, 13, 7, INK); lrect(x + 1, y - 6, 11, 5, '#4a4d55'); lrect(x + 2, y - 6, 4, 2, '#1c1f2b'); lrect(x + 7, y - 4, 4, 2, '#1c1f2b'); lrect(x + 2, y - 10, 10, 3, INK); lrect(x + 3, y - 9, 8, 1, '#6b6f78'); lrect(x + 4, y - 2, 5, 1, '#e8b53a'); if (Math.sin(t * 5) > 0.2) lrect(x + 4, y - 4, 1, 1, '#ff7a3a'); },
  // a box of doughnuts, its lid up, `n` of them left of six
  donuts(th, x) { const { y, n = 3 } = th; lrect(x, y - 13, 18, 8, INK); lrect(x + 1, y - 12, 16, 6, '#f7d3e2'); lrect(x + 4, y - 10, 10, 1, '#d0618f'); lrect(x, y - 6, 18, 6, INK); lrect(x + 1, y - 5, 16, 4, '#e8e2d4'); for (let i = 0; i < n; i++) { const c = ['#f49ac8', '#8a5a3a', '#f4e3b0'][i % 3]; lrect(x + 2 + i * 5, y - 7, 4, 4, INK); lrect(x + 2 + i * 5, y - 7, 4, 3, c); lrect(x + 3 + i * 5, y - 6, 1, 1, '#5a3a24'); } },
  // a ring of light on its stand
  ringlight(th, x) { const { y } = th; lrect(x + 5, y - 34, 2, 30, INK); lrect(x, y - 3, 12, 2, INK); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; lrect(Math.round(x + 5 + Math.cos(a) * 8), Math.round(y - 42 + Math.sin(a) * 8), 3, 3, INK); } for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; lrect(Math.round(x + 5 + Math.cos(a) * 8), Math.round(y - 42 + Math.sin(a) * 8), 2, 2, '#fff6dc'); } for (const [d, e] of [[0, 8], [3, 4], [8, 0]]) lrect(x - 8 + d, y - 56 + e, 28 - 2 * d, 28 - 2 * e, 'rgba(255,246,214,0.07)'); },
  // a rat, quick along the floor
  rat(th, x, t) { const { y, dir = 1 } = th, r = Math.floor(t * 12) % 2; lrect(x, y - 5, 10, 5, INK); lrect(x + 1, y - 4, 8, 3, '#7a6a5c'); lrect(dir > 0 ? x + 8 : x - 2, y - 6, 4, 4, INK); lrect(dir > 0 ? x + 9 : x - 1, y - 5, 2, 2, '#8f7f70'); for (let i = 0; i < 6; i++) lrect(dir > 0 ? x - i : x + 10 + i, y - 2 + (i + r) % 2, 1, 1, '#c98d8d'); },
  // a desk of its own will, on its way to the ceiling
  risingdesk(th, x, t, age) { const { y, upTo = 22, secs = 14 } = th, lift = Math.round(upTo * Math.min(1, age / secs)) + (age < secs || secs > 1 ? Math.floor(t * 10) % 2 : 0), top = sitStandDesk(x, y, lift); deskPhone(x, y - lift); deskScreen(x, top); lrect(x + 33, top - 2, 10, 2, INK); lrect(x + 34, top - 2, 8, 1, '#9aa3ad'); },
  // banknotes, coming down over `w` and lying where they fall
  banknotes(th, x, t, age) {
    const { y, w = 160, n = 26 } = th, note = (px, py, k) => { lrect(px, py, 7, 4, '#1f5a32'); lrect(px + 1, py + 1, 5, 2, k % 2 ? '#8fd6a0' : '#5fb877'); lrect(px + 3, py + 1, 1, 2, '#e9f6ec'); };
    const lies = Math.min(n, Math.floor(age * 4)); for (let i = 0; i < lies; i++) note(Math.round(x + (i * 61 % w)), y + (i * 7 % 13), i);
    for (let i = 0; i < n; i++) { const k = (age * 0.34 + (i * 37 % 29) / 29) % 1; if (age * 0.34 + (i * 37 % 29) / 29 < 1) continue; note(Math.round(x + (i * 43 % w) + Math.sin(t * 3 + i) * 5), Math.round(50 + (y - 50) * k), i); }
  },
  // what a shredder leaves: strips lying over `w`, and more on their way out
  snippets(th, x, t, age) { const { y, w = 40, n = 24 } = th, c = ['#f4f4ef', '#e1e8ee', '#f2e27a', '#ffffff']; for (let i = 0; i < n; i++) lrect(Math.round(x + i * 37 % w), y - (i * 5 % 7), 2 + i % 2, 1, c[i % 4]); for (let i = 0; i < 6; i++) { const k = (age * 0.7 + i / 6) % 1; lrect(Math.round(x + w * 0.5 + Math.sin(i * 2.4) * k * w * 0.5), Math.round(y - 22 + k * 22 - Math.sin(k * Math.PI) * 10), 2, 1, c[i % 4]); } },
  // wind through the room: streaks, and paper in it
  wind(th, x, t) { const { y, w = 120, dir = -1, snow } = th; for (let i = 0; i < 9; i++) { const k = (t * 0.8 + i / 9) % 1, px = Math.round(dir < 0 ? x + w - k * w : x + k * w), py = y - 70 + (i * 23 % 62); lrect(px, py, 9, 1, 'rgba(235,245,255,0.55)'); if (snow && i % 2) lrect(px + 4, py + 3, 1, 1, '#ffffff'); } for (let i = 0; i < (th.paper ?? 2); i++) { const k = (t * 0.55 + i / 2) % 1; lrect(Math.round(dir < 0 ? x + w - k * w : x + k * w), Math.round(y - 30 - Math.sin(k * 9) * 12), 7, 5, '#8a8f99'); lrect(Math.round(dir < 0 ? x + w - k * w : x + k * w) + 1, Math.round(y - 30 - Math.sin(k * 9) * 12) + 1, 5, 3, '#f4f4ef'); } },
  // ---------- at the other end of the line (src/staging/acts-calls.js) ----------
  // a hole where the socket was, the socket hanging out of it by its wires;
  // `cat` has last year's calendar over it, crooked
  wallhole(th, x) {
    const { y, cat } = th;
    if (cat) { lrect(x - 2, y - 2, 22, 27, INK); lrect(x - 1, y - 1, 20, 25, '#f4f4ef'); lrect(x, y, 18, 13, '#8fc7ee'); lrect(x + 5, y + 4, 8, 8, '#e08a3a'); lrect(x + 5, y + 2, 2, 3, '#e08a3a'); lrect(x + 11, y + 2, 2, 3, '#e08a3a'); lrect(x + 7, y + 6, 1, 1, INK); lrect(x + 10, y + 6, 1, 1, INK); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) lrect(x + c * 3, y + 15 + r * 3, 2, 2, (r + c) % 5 ? '#b8bec6' : '#d94141'); return; }
    for (let r = 0; r < 18; r++) { const w = 15 + (r * 7 % 5) - Math.abs(r - 9); lrect(x + 9 - Math.round(w / 2), y + r, w, 1, '#3a2e26'); lrect(x + 9 - Math.round(w / 2), y + r, 1, 1, '#b5572e'); lrect(x + 9 + Math.round(w / 2) - 1, y + r, 1, 1, '#b5572e'); }
    lrect(x + 8, y + 9, 1, 11, '#f2802b'); lrect(x + 10, y + 9, 1, 12, '#3f7fd0'); lrect(x + 5, y + 19, 10, 9, INK); lrect(x + 6, y + 20, 8, 7, '#f4f4ef'); lrect(x + 8, y + 22, 4, 3, INK);
    for (let i = 0; i < 6; i++) lrect(x - 4 + i * 5 + (i * 3 % 4), th.floorY ?? y + 48, 3, 2, i % 2 ? '#b5572e' : '#d6d0c2');
  },
  // tinfoil, crumpled round something `w` by `h`: it glitters
  foil(th, x, t) { const { y, w = 16, h = 8 } = th; lrect(x, y - h, w, h, INK); for (let r = 1; r < h - 1; r++) for (let c = 1; c < w - 1; c++) lrect(x + c, y - h + r, 1, 1, ['#e9eef2', '#b8c2ca', '#cfd6dd', '#98a3ad'][(r * 5 + c * 3 + (r * c % 3)) % 4]); const g = Math.floor(t * 1.5) % (w - 4); lrect(x + 2 + g, y - h + 2, 2, 1, '#ffffff'); lrect(x + 3, y - h - 2, 4, 2, '#b8c2ca'); },
  // flat boxes out of the oven, `n` of them, and what rises from them
  pizzas(th, x, t) { const { y, n = 6 } = th; for (let i = 0; i < n; i++) { const b = y - i * 4, d = i * 5 % 3; lrect(x + d, b - 4, 24, 4, INK); lrect(x + d + 1, b - 3, 22, 2, '#e9dcc0'); lrect(x + d + 9, b - 3, 5, 1, '#c0392b'); } for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; lrect(Math.round(x + 6 + i * 6 + Math.sin(t * 2 + i) * 1.5), Math.round(y - n * 4 - 3 - k * 10), 1, 2, `rgba(255,255,255,${(0.5 * (1 - k)).toFixed(2)})`); } },
  // a sheet on a wall or a door: `col` the paper, `big` a notice
  note(th, x) { const { y, col = '#f4f4ef', big } = th, w = big ? 15 : 8, h = big ? 18 : 8; lrect(x, y, w, h, 'rgba(20,22,27,0.35)'); lrect(x - 1, y - 1, w, h, col); if (big) lrect(x + 1, y + 1, w - 5, 2, '#c0392b'); for (let r = big ? 5 : 2; r < h - 2; r += 3) lrect(x + 1, y + r, w - 4 - (r * 5 % 4), 1, '#5c6474'); },
  // a fan heater under a desk, its wire red hot
  heater(th, x, t) { const { y } = th, a = 0.6 + 0.4 * Math.sin(t * GLOW_BEAT + x); lrect(x, y - 12, 12, 12, INK); lrect(x + 1, y - 11, 10, 10, '#d6dadd'); lrect(x + 2, y - 10, 8, 7, '#2a2d33'); for (let r = 0; r < 3; r++) lrect(x + 3, y - 9 + r * 2, 6, 1, `rgba(255,110,60,${a.toFixed(2)})`); lrect(x + 8, y - 2, 2, 1, '#d94141'); },
  // a small printer on a desk or a counter: `led` its lamp, `feeds` a page,
  // `shakes` for one in its death throes
  printer(th, x, t) { const { y, led = '#5dff8a', feeds, shakes } = th, j = shakes ? Math.round(Math.sin(t * 38)) : 0; lrect(x + j, y - 11, 20, 11, INK); lrect(x + 1 + j, y - 10, 18, 9, '#c9cfd6'); lrect(x + 1 + j, y - 10, 18, 2, '#e9ecef'); lrect(x + 4 + j, y - 4, 12, 2, '#3a3f48'); lrect(x + 5 + j, y - 15, 10, 5, '#f4f4ef'); if (led && (!th.blinks || Math.floor(t * 2) % 2)) lrect(x + 15 + j, y - 7, 2, 1, led); if (feeds) { const k = Math.floor(t * 5) % 7; lrect(x + 5 + j, y - 3, 10, 1 + k, '#f4f4ef'); } },
  // a screen on a jointed arm that sinks, and starts again: `holds` it up
  arm(th, x, t, age) { const { y, holds } = th, low = holds ? 0 : Math.min(17, (age % 11) * 1.9), b = Math.round(y - 44 + low); lrect(x + 12, y - 22, 3, 22, INK); lrect(x + 6, y - 1, 15, 2, INK); lrect(x + 12, b + 8, 3, Math.max(2, y - 20 - b), '#8a8f98'); lrect(x, b, 27, 18, INK); lrect(x + 1, b + 1, 25, 16, '#e1e8ee'); lrect(x + 3, b + 3, 12, 2, '#2f6fb0'); for (let i = 0; i < 4; i++) lrect(x + 4 + i * 5, b + 14 - i * 2, 3, 2 + i * 2, '#2f9e5b'); },
  // the milling machine from the last century, its green screen asking for
  // disk two; `runs` mills, `wreck` has gone through its own table
  mill(th, x, t) {
    const { y, runs, wreck } = th, j = runs ? Math.round(Math.sin(t * 34)) : 0, down = wreck ? 9 : runs ? 4 + Math.round(Math.sin(t * 2) * 2) : 0;
    lrect(x, y - 12, 56, 12, INK); lrect(x + 1, y - 11, 54, 10, '#5d7a6a'); lrect(x + 1, y - 11, 54, 2, '#7f9a8a');
    lrect(x + 34, y - 50, 13, 39, INK); lrect(x + 35, y - 49, 11, 37, '#6b8a78'); lrect(x + 12, y - 50, 24, 13, INK); lrect(x + 13, y - 49, 23, 11, '#7f9a8a');
    lrect(x + 16, y - 37 + j, 9, 8 + down, INK); lrect(x + 17, y - 37 + j, 7, 7 + down, '#b8c2ca'); lrect(x + 20, y - 29 + down + j, 2, 6, '#e9eef2');
    lrect(x + 6, y - 17, 27, 5, INK); lrect(x + 7, y - 16, 25, 3, '#9aa3ad'); if (wreck) { lrect(x + 17, y - 17, 8, 5, '#14161b'); lrect(x + 14, y - 18, 3, 2, '#9aa3ad'); lrect(x + 26, y - 19, 4, 2, '#9aa3ad'); }
    lrect(x + 49, y - 40, 18, 16, INK); lrect(x + 50, y - 39, 16, 12, '#04140c'); lrect(x + 56, y - 24, 3, 13, INK);
    if (wreck) { lrect(x + 52, y - 36, 12, 1, '#ff5a4a'); lrect(x + 52, y - 33, 8, 1, '#ff5a4a'); }
    else if (runs) for (let r = 0; r < 4; r++) lrect(x + 52, y - 37 + r * 3, 4 + ((r * 5 + Math.floor(t * 4)) % 9), 1, '#5dff8a');
    else { lrect(x + 52, y - 37, 9, 1, '#5dff8a'); if (Math.floor(t * 1.6) % 2) { lrect(x + 52, y - 33, 5, 3, '#5dff8a'); lrect(x + 59, y - 33, 2, 1, '#5dff8a'); lrect(x + 60, y - 32, 1, 1, '#5dff8a'); lrect(x + 59, y - 31, 2, 1, '#5dff8a'); } }
    if ((runs || wreck) && fx() < (wreck ? 0.5 : 0.25)) drop(th, x + 21, y - 18, { kind: 'spark', vx: (fx() - 0.5) * 50, vy: -20 - fx() * 24, life: 0.5 });
  }
};
export const effectAge = ageOf;
