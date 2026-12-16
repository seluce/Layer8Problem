import { fx } from '../core/util.js';
import { worldY } from '../sim/places.js';
import { spawn } from '../sim/particles.js';
import { thingMoves, thingX } from '../sim/acts.js';
import { INK, lx } from './sprites.js';
import { lrect } from './furniture.js';
import { text3 } from './rooms.js';

// What the sidequests' scripts (src/staging/acts-errands*.js) bring: Bello in
// every pose, the canteen's smiling gate, the boss's SUV, the shredder that
// keeps what it eats. Painters like those of art/effects.js, which takes them
// in; `x` is the left edge, and what stands on the floor has its lowest row on
// `y`, what hangs or is built in its highest.

const box = (x, y, w, h, col) => { lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, col); };
const share = (age, secs) => (secs ? Math.max(0, Math.min(1, age / secs)) : 1);
/** Draws as written for `dir` 1 and mirrored over a width of `w` for -1, as art/site.js does. */
const facing = (x, w, dir) => (dx, dy, ww, hh, col) => lrect(dir < 0 ? x + w - dx - ww : x + dx, dy, ww, hh, col);
const wheel = (F, d, y, turn) => { F(d, y - 7, 10, 7, INK); F(d + 1, y - 6, 8, 5, '#2a2d33'); F(d + 4, y - 4, 2, 2, Math.floor(turn) % 2 ? '#c9cfd6' : '#8a929c'); };
const heart = (x, y, col) => { lrect(x, y, 2, 2, col); lrect(x + 3, y, 2, 2, col); lrect(x, y + 1, 5, 2, col); lrect(x + 1, y + 3, 3, 1, col); lrect(x + 2, y + 4, 1, 1, col); };
const TAPE = '#c9cfd6', TAPE_SHINE = '#eef1f4';
// Bello's coat, as art/effects.js `dog` has it
const COAT = '#b98a58', BELLY = '#e9d9bd', EAR = '#7a5632';

export const ERRAND_THINGS = {
  // ---------- Bello ----------
  // the office dog: `does` sit, lie, run, pee or stand; `wags`, `growls`, and
  // in the mouth a `shoe` or a `tie`. He looks left unless `dir` is 1.
  bello(th, x, t) {
    const { y: y0, does = 'stand', wags, growls, shoe, tie, dir = -1 } = th;
    const run = does === 'run', bob = run ? -(Math.floor(t * 10) % 2) : 0, y = y0 + bob;
    const shiver = growls ? Math.round(Math.sin(t * 40) * 0.6) : 0, F = facing(x + shiver, 24, -dir);
    const wag = Math.floor(t * (wags ? 12 : 3)) % 2;
    const head = (hy, shut) => {
      F(0, hy, 10, 9, INK); F(1, hy + 1, 8, 7, COAT); F(-3, hy + 4, 5, 4, INK); F(-2, hy + 5, 4, 2, BELLY); F(-3, hy + 4, 1, 1, '#111111');
      F(3, hy + 3, shut ? 2 : 1, shut ? 1 : 2, INK);
      if (growls) { F(5, hy + 1, 5, 2, EAR); F(-2, hy + 7, 3, 1, '#ffffff'); } else F(6, hy - 1, 3, 6, EAR);
      if (shoe) { F(-7, hy + 5, 7, 4, INK); F(-6, hy + 6, 5, 2, '#8a5a2c'); F(-6, hy + 8, 5, 1, '#e9dcc0'); }
      if (tie) { F(-2, hy + 7, 3, 10, INK); F(-1, hy + 8, 1, 8, '#2b3f6b'); for (let i = 0; i < 3; i++) F(-1, hy + 9 + i * 3, 1, 1, '#8fa6cf'); }
    };
    if (does === 'sit') {
      F(9, y - 9, 12, 9, INK); F(10, y - 8, 10, 8, COAT);
      F(5, y - 16, 9, 12, INK); F(6, y - 15, 7, 10, COAT); F(6, y - 10, 3, 5, BELLY);
      F(6, y - 5, 2, 5, INK); F(9, y - 5, 2, 5, INK); F(17, y - 2, 5, 2, INK);
      F(20, y - 3 - wag * 2, 6, 2, INK);
      head(y - 24);
      return;
    }
    if (does === 'lie') {
      F(6, y - 6, 18, 6, INK); F(7, y - 5, 16, 4, COAT); F(7, y - 2, 16, 1, BELLY);
      F(0, y - 2, 8, 2, INK); F(22 + wag, y - 3, 5, 2, INK);
      head(y - 10, !wags && !growls);
      return;
    }
    // standing, running or lifting a leg
    F(6, y - 11, 16, 7, INK); F(7, y - 10, 14, 5, COAT); F(7, y - 6, 14, 1, BELLY);
    const k = run ? Math.floor(t * 10) % 2 : 0;
    for (const [i, d] of [7, 10, 16, 19].entries()) {
      if (does === 'pee' && i === 3) { F(20, y - 9, 6, 2, INK); continue; }
      const step = run ? (i % 2 === k ? -2 : 2) : 0;
      F(d + step, y - 5, 3, 5, INK); F(d + 1 + step, y - 5, 1, 4, COAT);
    }
    F(21, y - 15 + wag, 2, 5, INK); F(22 + wag, y - 17 + wag, 2, 3, INK);
    head(y - 17);
  },
  // ---------- the canteen ----------
  // the new gate that wants a smile: a post with a camera and a screen, a
  // glass flap; `open`, `err` (the screen red), `loud` (it talks), `taped`
  // (somebody put tape over its eye)
  smilegate(th, x, t) {
    const { y, open, err, loud, taped } = th;
    box(x, y - 32, 11, 32, '#c9cfd6'); lrect(x + 1, y - 31, 9, 2, '#eef1f4');
    box(x + 1, y - 38, 9, 7, '#2a2d33'); lrect(x + 4, y - 36, 3, 3, Math.floor(t * 2) % 2 ? '#d94141' : '#5aa9ff');
    if (taped) { lrect(x, y - 37, 11, 2, TAPE); lrect(x + 2, y - 34, 8, 1, TAPE_SHINE); }
    box(x + 1, y - 27, 9, 9, err ? '#5a2226' : '#14161b');
    if (err) { for (let i = 0; i < 5; i++) { lrect(x + 3 + i, y - 25 + i, 1, 1, '#ff4a4a'); lrect(x + 7 - i, y - 25 + i, 1, 1, '#ff4a4a'); } }
    else { lrect(x + 3, y - 25, 5, 5, '#f6e25a'); lrect(x + 4, y - 24, 1, 1, INK); lrect(x + 6, y - 24, 1, 1, INK); lrect(x + 4, y - 22, 3, 1, INK); }
    if (loud) for (let i = 0; i < 3; i++) if (Math.floor(t * 4 + i) % 3) lrect(x - 3 - i * 2, y - 24 - i, 1, 3 + i * 2, '#9fc6e0');
    if (open) { box(x + 11, y - 22, 3, 16, '#bfe3ef'); return; }
    box(x + 11, y - 18, 24, 8, '#bfe3ef'); lrect(x + 13, y - 16, 6, 1, '#eef8fb'); lrect(x + 11, y - 12, 24, 1, '#d94141');
  },
  // ---------- paper ----------
  // the Smart-Shredder 4000: a bin with a head and a display; `open` (the lid
  // up, the bin full), `shakes`, `off`
  smartshredder(th, x, t) {
    const { y, open, shakes, off } = th, j = shakes ? Math.round(Math.sin(t * 34)) : 0, X = x + j;
    box(X, y - 26, 22, 26, '#3a3f48'); lrect(X + 2, y - 22, 1, 20, '#4a5160');
    if (open) { box(X - 2, y - 40, 26, 6, '#2a2d33'); for (let i = 0; i < 9; i++) lrect(X + 2 + i * 2, y - 28 - (i * 7 % 4), 1, 4, i % 3 ? '#f4f4ef' : '#dfe3e8'); }
    else { box(X - 1, y - 32, 24, 7, '#2a2d33'); lrect(X + 3, y - 29, 16, 1, INK); }
    box(X + 4, y - 20, 14, 6, '#14161b');
    if (!off) { lrect(X + 6, y - 18, 1, 2, '#5dff8a'); lrect(X + 8, y - 18, 1, 2, '#5dff8a'); lrect(X + 10, y - 18, 1, 2, '#5dff8a'); lrect(X + 12, y - 18, 1, 2, '#5dff8a'); lrect(X + 15, y - 18, 1, 2, Math.floor(t * 3) % 2 ? '#5dff8a' : '#14161b'); }
    lrect(X + 1, y - 2, 20, 1, '#2a2d33');
  },
  // the old printer is gone: its outline in the dust, and the cable
  noprinter(th, x) { const { y } = th; lrect(x, y - 1, 20, 1, '#b8c0c8'); lrect(x, y - 11, 1, 10, '#b8c0c8'); lrect(x + 19, y - 11, 1, 10, '#b8c0c8'); for (let i = 0; i < 6; i++) lrect(x + 20 + i, y - 4 + Math.round(Math.sin(i) * 1.5), 1, 1, INK); },
  // the PrintHub 360 AI: white, no buttons, one big screen; `paid`, and it prints
  printhub(th, x, t) {
    const { y, paid } = th;
    box(x - 2, y - 16, 26, 16, '#f4f6f8'); lrect(x - 1, y - 15, 24, 2, '#ffffff'); lrect(x - 1, y - 3, 24, 1, '#dfe3e8');
    box(x + 4, y - 14, 14, 9, paid ? '#1f4a33' : '#20304a');
    if (paid) { lrect(x + 8, y - 10, 2, 2, '#5dff8a'); lrect(x + 10, y - 9, 1, 1, '#5dff8a'); lrect(x + 11, y - 11, 1, 2, '#5dff8a'); lrect(x + 12, y - 12, 1, 1, '#5dff8a'); const k = Math.floor(t * 3) % 6; lrect(x + 3, y - 2, 16, 1 + k, '#f4f4ef'); }
    else { lrect(x + 6, y - 12, 10, 1, '#f2c230'); lrect(x + 6, y - 10, 7, 1, '#9fc6e0'); lrect(x + 6, y - 8, 9, 1, '#9fc6e0'); if (Math.floor(t * 2) % 2) lrect(x + 15, y - 8, 1, 1, '#f2c230'); }
    lrect(x + 22, y - 12, 1, 1, Math.floor(t * 1.5) % 2 ? '#5aa9ff' : '#20304a');
  },
  // the handbook fused with the panel of the standing desk; `taped`
  meltedbook(th, x) {
    const { y, taped } = th;
    box(x, y, 16, 6, '#3a3f48'); lrect(x + 2, y + 2, 3, 2, '#14161b');
    lrect(x + 6, y - 6, 9, 8, INK); lrect(x + 7, y - 5, 7, 6, '#3b6ec4'); lrect(x + 8, y - 4, 4, 2, '#f1efe4');
    lrect(x + 7, y + 2, 3, 4, '#3b6ec4'); lrect(x + 10, y + 3, 2, 5, '#3b6ec4'); lrect(x + 7, y + 6, 1, 2, '#2f5fa8');
    if (taped) { lrect(x - 1, y - 2, 18, 2, TAPE); lrect(x - 1, y + 3, 18, 2, TAPE); lrect(x + 1, y - 2, 4, 1, TAPE_SHINE); }
  },
  // balls of paper on the floor, `w` wide; with `throws` one more flies from
  // there every two seconds
  paperballs(th, x, t, age) {
    const { y, w = 50, throws } = th;
    for (let i = 0; i < Math.floor(w / 6); i++) { const bx = x + (i * 37 % w), by = y - 3 - (i % 2); lrect(bx, by, 4, 3, INK); lrect(bx + 1, by + 1, 2, 1, '#f4f4ef'); }
    if (throws) {
      const k = (age % 2) / 0.8; if (k > 1) return;
      const [fx0, fy0] = throws, tx = x + w / 2, bx = Math.round(fx0 + (tx - fx0) * k), by = Math.round(fy0 + (y - 4 - fy0) * k - Math.sin(k * Math.PI) * 18);
      lrect(bx, by, 4, 4, INK); lrect(bx + 1, by + 1, 2, 2, '#f4f4ef');
    }
  },
  // the box somebody mummified in parcel tape; `burst`, it is open
  tapedbox(th, x) {
    const { y, burst } = th;
    if (burst) { box(x, y - 10, 20, 10, '#c08a52'); lrect(x - 3, y - 15, 6, 6, INK); lrect(x - 2, y - 14, 4, 4, '#b57f48'); lrect(x + 17, y - 15, 6, 6, INK); lrect(x + 18, y - 14, 4, 4, '#b57f48'); lrect(x + 2, y - 11, 16, 2, '#2a2d33'); for (const d of [1, 7, 14]) lrect(x + d, y - 13 - d % 3, 3, 1, '#a8743c'); return; }
    box(x, y - 13, 20, 13, '#a8743c');
    for (let i = 0; i < 4; i++) { lrect(x + 1, y - 11 + i * 3, 18, 1, '#8f6234'); lrect(x + 2 + i * 5, y - 12, 1, 11, '#c08a52'); }
    lrect(x + 3, y - 12, 5, 1, '#d8b483');
  },
  // ---------- the boss ----------
  // his new massage chair; `on`, it hums and shakes
  massage(th, x, t) {
    const { y, on } = th, j = on ? Math.round(Math.sin(t * 30)) : 0, X = x + j;
    box(X + 2, y - 34, 16, 22, '#2a2d33'); for (let i = 0; i < 4; i++) lrect(X + 4, y - 31 + i * 5, 12, 1, '#3a3f48');
    box(X, y - 16, 22, 9, '#2a2d33'); box(X + 19, y - 12, 9, 8, '#2a2d33');
    lrect(X + 6, y - 7, 2, 7, INK); lrect(X + 14, y - 7, 2, 7, INK); lrect(X + 3, y - 1, 18, 1, INK);
    box(X - 1, y - 21, 4, 8, '#3a3f48'); lrect(X, y - 19, 2, 1, on ? '#5dff8a' : '#5a2226');
    if (on) for (let i = 0; i < 3; i++) if (Math.floor(t * 6 + i) % 2) lrect(X + 22 + i * 2, y - 30 + i * 3, 2, 1, '#9fc6e0');
  },
  // B-OSS 1, black, 84 long, higher than anything else on the car park; with `taped` a strip on its scratch
  suv(th, x, t) {
    const { y, dir = 1, taped } = th, F = facing(x, 84, dir), turn = thingMoves(th) ? thingX(th) / 4 * dir : 0;
    F(10, y - 38, 56, 18, INK); F(11, y - 37, 54, 17, '#1d2028'); F(14, y - 35, 22, 12, '#5f7484'); F(39, y - 35, 22, 12, '#5f7484'); F(15, y - 35, 6, 2, '#8fa6b8');
    F(0, y - 22, 84, 16, INK); F(1, y - 21, 82, 14, '#1d2028'); F(1, y - 15, 82, 1, '#3a3f48'); F(80, y - 19, 3, 4, '#f6e27a'); F(1, y - 19, 3, 4, '#d94141');
    F(12, y - 40, 50, 2, INK); F(66, y - 18, 1, 6, '#3a3f48');
    if (taped) { F(30, y - 14, 18, 2, TAPE); F(32, y - 14, 5, 1, TAPE_SHINE); }
    const px = dir < 0 ? x + 52 : x + 2; lrect(px, y - 14, 30, 8, INK); lrect(px + 1, y - 13, 28, 6, '#f4f4ef'); lrect(px + 1, y - 13, 2, 6, '#2f5fa8'); text3(lx, 'B-OSS 1', px + 4, y - 13, INK);
    for (const d of [10, 62]) wheel(F, d, y, turn);
  },
  // golf balls on the carpet, `w` wide
  golfballs(th, x) { const { y, w = 80 } = th; for (let i = 0; i < Math.floor(w / 9); i++) { const bx = x + (i * 53 % w), by = y - 2 - (i * 7 % 3); lrect(bx, by, 3, 3, INK); lrect(bx + 1, by + 1, 1, 1, '#ffffff'); } },
  // ---------- inflatable ----------
  // a pink flamingo from Crazy Harry's: `small`, or `grows` from small to big
  flamingo(th, x, t, age) {
    const { y } = th, big = th.grows ? age > 1.2 : !th.small, s = big ? 2 : 1, bob = Math.round(Math.sin(t * 2) * (big ? 1 : 0));
    const P = (dx, dy, w, h, col) => lrect(x + dx * s, y - dy * s + bob, w * s, h * s, col);
    P(0, 7, 12, 7, INK); P(1, 6, 10, 5, '#f49ac8'); P(2, 6, 4, 1, '#ffc6e2');
    P(9, 14, 3, 8, INK); P(10, 13, 1, 7, '#f49ac8');
    P(8, 16, 5, 3, INK); P(9, 15, 3, 1, '#f49ac8'); P(6, 15, 3, 2, INK); P(6, 15, 2, 1, '#f2c230');
    if (th.grows && age < 1.2 && Math.floor(t * 8) % 2) lrect(x + 22, y - 6, 2, 1, '#dfe3e8');
  },
  // ---------- insects ----------
  // one wasp; `circles` round where it is
  wasp(th, x, t) {
    const { y, circles } = th, X = circles ? x + Math.round(Math.cos(t * 7) * 8) : x, Y = y + (circles ? Math.round(Math.sin(t * 7) * 5) : Math.round(Math.sin(t * 13) * 2));
    lrect(X, Y, 5, 3, INK); lrect(X + 1, Y + 1, 1, 1, '#f2c230'); lrect(X + 3, Y + 1, 1, 1, '#f2c230');
    if (Math.floor(t * 30) % 2) { lrect(X + 1, Y - 2, 2, 2, '#dfe8ee'); lrect(X + 3, Y - 2, 1, 1, '#dfe8ee'); }
  },
  // `n` flies in a box `w` by `h`
  flies(th, x, t) { const { y, w = 30, h = 20, n = 10 } = th; for (let i = 0; i < n; i++) lrect(x + Math.round((Math.sin(t * (2 + i % 3) + i * 1.7) * 0.5 + 0.5) * w), y + Math.round((Math.cos(t * (3 + i % 2) + i) * 0.5 + 0.5) * h), 1, 1, INK); },
  // little hearts rising and fading
  hearts(th, x, t, age) { const { y } = th; for (let i = 0; i < 4; i++) { const k = (age * 0.6 + i * 0.25) % 1; if (k < 0.85) heart(x - 10 + i * 7, Math.round(y - k * 18 + (i % 2) * 3), k < 0.6 ? '#f2557a' : '#f49ac8'); } },
  // ---------- the building ----------
  // the fire door to the stairs: `open`, and with `tie` held to the rail by a
  // dark blue striped tie
  firedoor(th, x) {
    const { y, open, tie } = th;
    box(x, y - 46, 26, 46, '#6a737e');
    lrect(x + 28, y - 26, 2, 26, INK); lrect(x + 28, y - 26, 12, 2, INK); lrect(x + 38, y - 26, 2, 26, INK);
    if (open) {
      lrect(x + 2, y - 44, 22, 44, '#2a2d33'); for (let i = 0; i < 4; i++) lrect(x + 4 + i * 4, y - 6 - i * 9, 18 - i * 4, 2, '#4a5160');
      box(x - 6, y - 45, 8, 45, '#c0392b'); lrect(x - 4, y - 24, 2, 3, '#f2c230');
      if (tie) { lrect(x - 2, y - 24, 3, 2, '#2b3f6b'); for (let i = 0; i < 30; i++) lrect(x - 2 + i, y - 24 - Math.round(Math.sin(i / 29 * Math.PI) * -3), 1, 2, i % 4 < 2 ? '#2b3f6b' : '#8fa6cf'); }
      return;
    }
    box(x + 2, y - 44, 22, 44, '#c0392b'); lrect(x + 4, y - 40, 18, 1, '#d9574a'); box(x + 17, y - 26, 6, 3, '#c9cfd6');
    lrect(x + 6, y - 36, 10, 6, '#f4f4ef'); lrect(x + 7, y - 34, 8, 2, '#2f9e5b');
    if (tie) { lrect(x + 22, y - 25, 6, 2, '#2b3f6b'); for (let i = 0; i < 4; i++) lrect(x + 28, y - 23 + i * 2, 1, 1, '#8fa6cf'); }
  },
  // the archive shelf, held to the heating pipe with cable ties
  tiedshelf(th, x) {
    const { y } = th;
    lrect(x + 32, y - 50, 4, 50, INK); lrect(x + 33, y - 50, 2, 50, '#d6dadd');
    box(x, y - 46, 32, 46, '#8a96a8');
    for (let i = 0; i < 3; i++) { lrect(x + 1, y - 32 + i * 15, 30, 2, INK); for (let j = 0; j < 7; j++) lrect(x + 3 + j * 4, y - 44 + i * 15, 3, 11, ['#3b6ec4', '#d94141', '#f2c230', '#5fb85a'][(i + j) % 4]); }
    for (const d of [8, 22, 36]) { lrect(x + 28, y - 46 + d, 10, 1, '#f4f4ef'); lrect(x + 37, y - 47 + d, 2, 2, '#f4f4ef'); }
  },
  // the hole drilled into the fire wall, cracks and dust
  borehole(th, x) { const { y } = th; lrect(x, y, 5, 5, '#14161b'); lrect(x + 1, y + 1, 3, 3, '#000000'); lrect(x + 5, y - 2, 3, 1, '#4a5160'); lrect(x - 3, y + 6, 3, 1, '#4a5160'); lrect(x - 1, y + 42, 9, 1, '#c9cfd6'); lrect(x + 1, y + 41, 4, 1, '#dfe3e8'); },
  // the white shelf from the furniture store, built at night
  billy(th, x) { const { y } = th; box(x, y - 52, 22, 52, '#f4f4ef'); for (let i = 0; i < 4; i++) lrect(x + 1, y - 40 + i * 12, 20, 1, '#c9cfd6'); lrect(x + 3, y - 50, 3, 9, '#3b6ec4'); lrect(x + 7, y - 50, 3, 9, '#d94141'); lrect(x + 3, y - 38, 6, 9, '#c08a52'); },
  // the construction heater in the corridor, red and loud; `off`
  siteheater(th, x, t) {
    const { y, off } = th, a = off ? 0 : 0.55 + 0.25 * Math.sin(t * 9);
    box(x, y - 20, 32, 16, '#c8281e'); lrect(x + 1, y - 19, 30, 2, '#e04a3a');
    box(x + 22, y - 18, 8, 12, '#2a2d33'); for (let i = 0; i < 3; i++) lrect(x + 23, y - 16 + i * 3, 6, 1, off ? '#3a3f48' : `rgba(255,140,60,${a.toFixed(2)})`);
    if (!off) lrect(x + 30, y - 18, 8, 12, `rgba(255,140,60,${(a * 0.3).toFixed(2)})`);
    lrect(x + 4, y - 15, 12, 6, '#f4f4ef'); lrect(x + 5, y - 13, 10, 1, '#c8281e');
    lrect(x + 4, y - 4, 4, 4, INK); lrect(x + 24, y - 4, 4, 4, INK); lrect(x + 2, y - 26, 2, 6, INK); lrect(x + 2, y - 26, 10, 2, INK);
  },
  // the guide rail of the sliding door, bent up where it was pushed
  bentrail(th, x) { const { y } = th; for (let i = 0; i < 40; i++) { const up = i > 14 && i < 28 ? Math.round(Math.sin((i - 14) / 13 * Math.PI) * 6) : 0; lrect(x + i, y - 2 - up, 1, 2, '#9aa3ad'); lrect(x + i, y - 3 - up, 1, 1, INK); } },
  // ---------- machines ----------
  // a waffle iron; `open`, the waffle steams
  waffleiron(th, x, t) {
    const { y, open } = th;
    box(x, y - 5, 16, 5, '#2a2d33'); lrect(x + 14, y - 3, 1, 1, '#d94141');
    if (!open) { box(x, y - 9, 16, 5, '#3a3f48'); lrect(x + 6, y - 11, 4, 2, INK); return; }
    box(x - 2, y - 17, 5, 13, '#3a3f48'); lrect(x + 2, y - 6, 12, 2, '#d9a54a'); for (let i = 0; i < 4; i++) lrect(x + 3 + i * 3, y - 6, 1, 2, '#b07a2a');
    if (Math.floor(t * 3) % 2) { lrect(x + 6, y - 10, 1, 2, '#dfe3e8'); lrect(x + 10, y - 12, 1, 2, '#dfe3e8'); }
  },
  // a forklift, 36 long
  forklift(th, x, t) {
    const { y, dir = 1 } = th, F = facing(x, 36, dir), turn = thingMoves(th) ? thingX(th) / 3 * dir : 0;
    F(0, y - 18, 24, 12, INK); F(1, y - 17, 22, 10, '#f2b21c'); F(2, y - 32, 2, 15, INK); F(16, y - 32, 2, 15, INK); F(2, y - 33, 16, 2, INK);
    F(26, y - 30, 2, 26, INK); F(28, y - 4, 9, 2, INK); F(28, y - 8, 9, 1, '#8a929c');
    F(6, y - 24, 6, 6, '#3a3f48');
    wheel(F, 2, y, turn); wheel(F, 14, y, turn);
    if (thingMoves(th) && fx() < 0.1) spawn({ kind: 'smoke', x: dir < 0 ? x + 34 : x + 2, y: worldY(th.floor, y - 10), vx: -6 * dir, vy: -8, life: 0.8 });
  },
  // a wheelbarrow, its handles to the back
  barrow(th, x, t) {
    const { y, dir = -1 } = th, F = facing(x, 30, -dir), turn = thingMoves(th) ? thingX(th) / 3 : 0;
    F(4, y - 14, 18, 8, INK); F(5, y - 13, 16, 6, '#2f9e5b'); F(5, y - 13, 16, 1, '#5fc07a');
    F(20, y - 12, 10, 2, INK); F(28, y - 13, 3, 2, '#8a5a2c');
    F(6, y - 6, 2, 6, INK); F(-2, y - 7, 7, 7, INK); F(-1, y - 6, 5, 5, '#2a2d33'); F(1, y - 4, 1, 1, Math.floor(turn) % 2 ? '#c9cfd6' : '#8a929c');
  },
  // ---------- the roof and the sky ----------
  // a helicopter over the roof
  heli(th, x, t) {
    const { y } = th, k = Math.floor(t * 20) % 2;
    lrect(x + 2, y - 4 + k, 52, 1, '#4a5160'); lrect(x + 26, y - 3, 2, 4, INK);
    box(x + 12, y, 28, 14, '#2a2d33'); lrect(x + 28, y + 2, 10, 6, '#8fa6b8'); box(x - 10, y + 4, 24, 4, '#2a2d33');
    lrect(x - 12, y + 1 + k, 2, 8, '#4a5160'); lrect(x + 14, y + 14, 2, 3, INK); lrect(x + 34, y + 14, 2, 3, INK); lrect(x + 10, y + 17, 30, 1, INK);
    if (Math.floor(t * 2) % 2) lrect(x + 39, y + 9, 2, 2, '#ff4a4a');
  },
  // a searchlight's circle passing over the wall
  sweeplight(th, x, t) { const { y } = th, cx = x + Math.round(Math.sin(t * 0.9) * 90); lrect(cx - 16, y + 30, 32, 26, 'rgba(255,248,200,0.18)'); lrect(cx - 11, y + 26, 22, 34, 'rgba(255,248,200,0.16)'); lrect(cx - 6, y + 34, 12, 18, 'rgba(255,255,230,0.22)'); },
  // a mirror ball and its specks of light, `w` wide
  disco(th, x, t) {
    const { y, w = 60 } = th, cx = x + Math.floor(w / 2);
    lrect(cx, y - 8, 1, 8, INK); lrect(cx - 4, y, 9, 9, INK); lrect(cx - 3, y + 1, 7, 7, '#c9cfd6'); lrect(cx - 2 + Math.floor(t * 4) % 4, y + 2, 2, 2, '#ffffff');
    const cols = ['#f49ac8', '#5aa9ff', '#5dff8a', '#f2c230'];
    for (let i = 0; i < 12; i++) lrect(x + Math.round(((i * 0.37 + t * 0.12) % 1) * w), y + 14 + (i * 13 % 50), 2, 2, cols[i % 4]);
  }
};
