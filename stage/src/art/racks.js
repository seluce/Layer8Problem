import { fx } from '../core/util.js';
import { worldY } from '../sim/places.js';
import { spawn } from '../sim/particles.js';
import { INK } from './sprites.js';
import { lrect } from './furniture.js';
import { AC_PIPE } from './rack-left.js';

// What the server room's scripts (src/staging/acts-racks*.js) find, open, break
// and mend: painters like those of art/effects.js, which takes them in. A rack
// is 26 wide, its front from y 62 to 116, and `x` is where the thing begins;
// what stands on the floor has its lowest row on `y`, what hangs or is built in
// its highest.

const box = (x, y, w, h, col) => { lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, col); };
const blink = (t, hz = 1) => Math.sin(t * Math.PI * 2 * hz) > 0;
const share = (age, secs) => (secs ? Math.max(0, Math.min(1, age / secs)) : 1);
const smoke = (th, x, y, o = {}) => spawn({ x, y: worldY(th.floor, y), kind: 'smoke', vx: 2 + fx() * 6, vy: -12, life: 1.2, ...o });
/** A server of two units, with its handles and two lamps. */
const unit = (x, y, w, t, c = '#5dff8a') => { box(x, y, w, 9, '#2c313b'); lrect(x + 2, y + 3, w - 10, 1, '#4a5263'); lrect(x + 2, y + 5, w - 10, 1, '#4a5263'); lrect(x + w - 6, y + 3, 1, 2, blink(t, 1.3) ? c : '#14161b'); lrect(x + w - 4, y + 3, 1, 2, '#f2a23a'); };
/** A patch lead that sags from one place to another. */
const lead = (x0, y0, x1, y1, sag, col) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) { const k = i / n; lrect(Math.round(x0 + (x1 - x0) * k), Math.round(y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag), 1, 2, i % 9 === 8 ? INK : col); } };
const LEADS = ['#f2c230', '#3f7fd0', '#d94141', '#5fb85a', '#9aa3ad', '#f2802b'];
/** Two wings and a hub, a quarter turn at a time. */
const fan = (x, y, r, t, hz, col = '#9aa3ad') => { box(x - r, y - r, 2 * r + 1, 2 * r + 1, '#14161b'); const a = Math.floor(t * hz) % 2; for (let i = 1 - r; i < r; i++) { lrect(x + (a ? i : 0), y + (a ? 0 : i), 1, 1, col); if (Math.abs(i) < r - 1) lrect(x + i, y + (a ? i : -i), 1, 1, '#5c6474'); } lrect(x, y, 1, 1, '#f4f4ef'); };

// a pigeon standing on `y`, facing `dir`, its head going down to peck now
// and then (`ph` puts each at its own moment)
function pigeon(x, y, t, ph, dir) {
  const peck = Math.sin(t * 1.3 + ph) > 0.72 ? 3 : 0, F = (dx, dy, w, h, c) => lrect(dir > 0 ? x + dx : x - dx - w + 1, y + dy, w, h, c);
  F(-5, -7, 10, 6, INK); F(-4, -6, 8, 4, '#8a929c'); F(-4, -3, 8, 1, '#6d7680'); F(-7, -6, 3, 3, INK); F(-6, -5, 2, 1, '#5c6474');
  F(2, -10 + peck, 5, 5, INK); F(3, -9 + peck, 3, 3, '#8a929c'); F(3, -7 + peck, 2, 1, '#5f9a7a'); F(5, -9 + peck, 1, 1, '#f2a23a'); F(7, -8 + peck, 1, 1, '#c9a06a');
  F(-1, -1, 1, 1, '#c0553a'); F(2, -1, 1, 1, '#c0553a');
}

export const RACK_THINGS = {
  // ---------- the floor, the walls, the ceiling ----------
  // a plate of the raised floor taken up; with `lid` it lies there again, not
  // quite true, and something under it has lamps
  openfloor(th, x, t) {
    const { y, lid } = th;
    if (lid) { lrect(x - 1, y - 7, 30, 9, INK); lrect(x, y - 6, 27, 7, '#a7b0b9'); lrect(x, y - 6, 27, 1, '#c9cfd6'); if (blink(t, 0.8)) { lrect(x + 27, y - 5, 1, 6, '#5dff8a'); lrect(x + 2, y + 1, 24, 1, '#5dff8a'); } return; }
    box(x, y - 7, 28, 9, '#0e1014'); lead(x + 2, y - 3, x + 25, y - 4, 3, '#3f7fd0'); lead(x + 3, y - 5, x + 26, y - 2, 2, '#f2c230');
    lrect(x + 29, y - 16, 5, 17, INK); lrect(x + 30, y - 15, 3, 15, '#a7b0b9'); lrect(x + 30, y - 15, 1, 15, '#c9cfd6');
  },
  // the room behind the shelves that stands on no plan
  secret(th, x, t) {
    const { y, off } = th, top = y - 62;
    box(x, top, 42, 62, off ? '#0e1014' : '#101b2a'); lrect(x, top, 3, 62, '#3a414c');
    for (const [dx, dy, w] of [[7, 8, 13], [24, 8, 13], [7, 26, 30]]) { box(x + dx, top + dy, w, 12, off ? '#14161b' : '#16304a'); if (!off) for (let i = 0; i < 3; i++) lrect(x + dx + 2, top + dy + 3 + i * 3, 3 + (i * 5 + Math.floor(t * 2 + dx)) % (w - 6), 1, i % 2 ? '#8fc7ee' : '#5dff8a'); }
    for (let i = 0; i < 3; i++) { box(x + 8 + i * 10, top + 44, 9, 17, '#2c313b'); if (!off) for (let k = 0; k < 4; k++) lrect(x + 10 + i * 10 + k % 2 * 3, top + 47 + k * 3, 1, 1, blink(t + i + k, 1.7) ? '#5dff8a' : '#f2a23a'); }
  },
  // a knock in sheet metal, and what it is mended with
  dent(th, x) {
    const { y, taped, sticker } = th;
    for (const [dx, dy, w] of [[2, 0, 9], [1, 1, 12], [0, 2, 14], [0, 3, 14], [0, 4, 14], [1, 5, 12], [1, 6, 11], [3, 7, 7]]) lrect(x + dx, y + dy, w, 1, dy < 3 ? '#14161b' : '#3a414c');
    lrect(x + 4, y + 7, 6, 1, '#8a96a8'); lrect(x + 12, y + 3, 1, 3, '#8a96a8');
    if (taped) for (const r of [0, 4]) { lrect(x - 3, y + r - 1, 21, 4, '#c9cfd6'); lrect(x - 3, y + r + 2, 21, 1, '#8a96a8'); }
    // the blue one off a computer, a ring round two words
    if (sticker) { box(x - 3, y - 3, 20, 15, '#f4f4ef'); lrect(x - 1, y - 1, 16, 11, '#2f5fa8'); lrect(x + 2, y, 10, 1, '#cfe3f7'); lrect(x + 2, y + 8, 8, 1, '#cfe3f7'); lrect(x, y + 2, 1, 5, '#cfe3f7'); lrect(x + 1, y + 1, 1, 1, '#cfe3f7'); lrect(x + 1, y + 7, 1, 1, '#cfe3f7'); lrect(x + 13, y + 1, 1, 4, '#cfe3f7'); lrect(x + 3, y + 3, 7, 1, '#f4f4ef'); lrect(x + 4, y + 5, 8, 1, '#f4f4ef'); }
  },
  // the mouth of the air shaft: shut, its grille off, dented, a carton wedged in, or shut
  // on Blaschke's trap (srv_marder_4: 'Falle in die Lüftung, Zwieback rein,
  // Gitter zu'), the cage and its rusk seen between the slats, nobody in it yet
  // (`trap: 'in'`: the cage alone, the grille still off)
  vent(th, x, t) {
    const { y, open, dented, card, trap } = th;
    box(x, y, 30, 16, open || trap ? '#0e1014' : '#8a96a8');
    if (!open && !trap) for (let i = 0; i < 4; i++) lrect(x + 3, y + 3 + i * 3, 24, 1, INK);
    if (dented) { lrect(x + 9, y + 4, 12, 8, '#4a5160'); lrect(x + 11, y + 6, 8, 5, '#23262d'); lrect(x + 20, y + 5, 1, 6, '#c9cfd6'); }
    if (card) { box(x + 2, y + 2, 29, 15, '#c08a52'); lrect(x + 3, y + 3, 27, 1, '#d9a76a'); lrect(x + 15, y + 3, 1, 13, '#9a6a3a'); lrect(x + 5, y + 12, 7, 2, '#9a6a3a'); for (const dx of [1, 26]) lrect(x + dx, y, 5, 4, '#dde3e8'); }
    // no animal in there, only its tracks in the dust, into the dark
    if (open) { lrect(x + 2, y + 11, 26, 3, '#4a453c'); for (let i = 0; i < 5; i++) { lrect(x + 5 + i * 4, y + (i % 2 ? 11 : 13), 2, 1, '#a89f8c'); lrect(x + 5 + i * 4, y + (i % 2 ? 10 : 12), 1, 1, '#a89f8c'); } lrect(x + 8, y + 4, 14, 1, '#23262d'); lrect(x + 11, y + 6, 8, 1, '#23262d'); }
    if (trap) {
      // the cage: a frame of galvanised wire, its door up at the far end
      lrect(x + 4, y + 4, 19, 1, '#9aa3ad'); lrect(x + 4, y + 13, 19, 1, '#9aa3ad');
      for (let i = 0; i < 7; i++) lrect(x + 4 + i * 3, y + 5, 1, 8, '#6e7786');
      lrect(x + 23, y + 2, 2, 12, '#c9cfd6'); lrect(x + 23, y + 2, 2, 1, '#f4f4ef');
      if (trap === 'in') return;
      // half a rusk at the back
      lrect(x + 13, y + 10, 5, 3, '#d9a75a'); lrect(x + 13, y + 10, 5, 1, '#f0c97a'); lrect(x + 17, y + 11, 1, 2, '#b98a3a');
      // and the grille shut in front of it
      for (let i = 0; i < 5; i++) lrect(x + 2, y + 2 + i * 3, 26, 1, i % 2 ? '#8a96a8' : '#9aa6b8');
    }
  },
  // what is heard up there: short strokes that come and go
  claws(th, x, t) { const { y, w = 24 } = th, k = Math.floor(t * 5) % 9; for (let i = 0; i < 3; i++) if ((k + i) % 4 < 2) for (let r = 0; r < 4; r++) lrect(x + (k * 7 + i * 9) % w + r, y - 2 - i * 3 + r, 1, 1, 'rgba(244,244,239,0.8)'); },
  straw(th, x, t) { const { y, to } = th; for (let i = 0; i < 5; i++) { const k = (t * 0.35 + i / 5) % 1; lrect(x + i * 5 + Math.round(Math.sin(t * 2 + i) * 2), Math.round(y + (to + 60 - y) * k), 3, 1, i % 2 ? '#d9b45a' : '#b98a1c'); } },
  // what has come down out of the grille, neatly on top of the rack (the trace
  // `nestPile` has it there afterwards); `clip` with somebody's paper clip in it
  nestpile(th, x) { const { y, big, clip } = th, rows = big ? [4, 7, 8, 9, 10, 10, 11, 11] : [3, 5, 6, 7, 7]; rows.forEach((w, i) => { const yy = y - rows.length + i; lrect(x - w - 1, yy, 2 * w + 2, 1, INK); lrect(x - w, yy, 2 * w, 1, i ? '#d9c9a0' : INK); }); for (const [dx, dy, c] of [[-4, 2, '#e8b8c0'], [2, 3, '#c9a85a'], [-1, 1, '#a08a62'], [4, 1, '#b98a1c'], ...(big ? [[-7, 3, '#c9a85a'], [6, 4, '#e8b8c0'], [-2, 5, '#a08a62']] : [])]) lrect(x + dx, y - dy, 3, 1, c); if (clip) { lrect(x + 2, y - 10, 6, 4, INK); lrect(x + 3, y - 9, 4, 2, '#e6eaee'); lrect(x + 4, y - 9, 2, 1, '#5c6474'); } },
  // a nest of straw, pens and zip ties, behind the fan of the cooling unit
  nest(th, x, t) {
    const { y, spins } = th; box(x, y, 24, 24, '#23262d');
    if (spins) { fan(x + 11, y + 11, 9, t, 16, '#c9cfd6'); return; }
    fan(x + 11, y + 9, 7, 0, 0); for (let i = 0; i < 26; i++) lrect(x + 2 + i * 7 % 18, y + 11 + i * 5 % 11, 4, 1, ['#d9b45a', '#b98a1c', '#8a6a3a', '#e9dcc0'][i % 4]); lrect(x + 4, y + 13, 9, 1, '#3f7fd0'); lrect(x + 12, y + 19, 7, 1, '#f4f4ef'); lrect(x + 15, y + 15, 5, 1, '#d94141');
  },
  // the fourth plate of the ceiling, which has always hung askew
  tile(th, x) { const { y, open } = th; if (open) { box(x, y - 2, 28, 8, '#0e1014'); return; } for (let i = 0; i < 28; i++) lrect(x + i, y - 1 + Math.round(i / 7), 1, 5, i % 27 ? '#dde1e5' : INK); lrect(x, y - 2, 28, 1, '#0e1014'); for (let i = 1; i < 6; i++) lrect(x + i * 4, y + 1 + Math.round(i * 4 / 7), 1, 1, '#9aa3ad'); },
  grate(th, x) { const { y } = th; box(x, y, 34, 16, '#0e1014'); for (let i = 0; i < 5; i++) lrect(x + 2, y + 19 + i * 2, 30 - i, 1, i % 2 ? '#8a96a8' : INK); },
  // the red button of 1999, under its dust
  bigbutton(th, x, t) { const { y } = th; box(x, y, 16, 16, '#f2c230'); lrect(x + 3, y + 3, 10, 10, INK); lrect(x + 4, y + 4, 8, 8, '#c0392b'); lrect(x + 4, y + 4, 8, 2, '#ff8a7a'); for (let i = 0; i < 5; i++) lrect(x + 2 + i * 5 % 12, y + 1 + i * 3 % 12, 2, 1, 'rgba(210,205,190,0.7)'); if (blink(t, 0.4)) lrect(x + 13, y + 1, 1, 1, '#ffffff'); },
  // a power strip on the floor, where water is going to be
  powerstrip(th, x, t) { const { y } = th; box(x, y - 6, 26, 6, '#f4f4ef'); for (let i = 0; i < 4; i++) { lrect(x + 3 + i * 5, y - 4, 3, 2, INK); if (i < 3) lrect(x + 3 + i * 5, y - 8, 3, 4, INK); } lrect(x + 23, y - 4, 1, 2, blink(t, 1) ? '#ff5a4a' : '#7a1c16'); lead(x + 26, y - 3, x + 38, y - 1, 1, '#22262e'); },

  // the main server's socket: its plug lies pulled beside it, and a telephone
  // hangs on the charger in its place. `back`: the plug is in again
  takensocket(th, x) {
    const { y, back } = th;
    box(x, y - 8, 14, 8, '#f4f4ef'); lrect(x + 4, y - 6, 6, 4, INK);
    if (back) { box(x - 6, y - 7, 9, 6, '#3a404a'); lead(x - 6, y - 4, x - 20, y - 18, 3, INK); lead(x + 16, y + 1, x + 30, y - 1, 1, '#ffffff'); box(x + 14, y - 1, 5, 4, '#ffffff'); return; }
    box(x + 2, y - 7, 7, 6, '#ffffff'); lead(x + 3, y - 7, x - 9, y - 27, 5, '#ffffff');
    lead(x - 20, y - 18, x - 14, y + 3, 4, INK); box(x - 15, y + 1, 7, 5, '#3a404a'); lrect(x - 8, y + 2, 3, 1, '#c9cfd6'); lrect(x - 8, y + 4, 3, 1, '#c9cfd6');
  },

  // ---------- on the floor between the racks ----------
  // three graphics cards in a frame of wood, under the racks
  rig(th, x, t) {
    const { y, off } = th, col = off ? '#4a5160' : ['#5dff8a', '#5aa9ff', '#c04aff', '#ff5a8a'][Math.floor(t * 2) % 4];
    lrect(x, y - 26, 38, 3, INK); lrect(x + 1, y - 25, 36, 1, '#c08a52'); lrect(x, y - 3, 38, 3, INK); lrect(x + 1, y - 2, 36, 1, '#c08a52'); for (const p of [0, 35]) { lrect(x + p, y - 26, 3, 26, INK); lrect(x + p + 1, y - 25, 1, 24, '#9a6a3a'); }
    for (let i = 0; i < 3; i++) { box(x + 4 + i * 10, y - 22, 9, 18, '#2c313b'); lrect(x + 5 + i * 10, y - 21, 7, 1, col); fan(x + 8 + i * 10, y - 15, 3, off ? 0 : t + i * 0.1, 14); fan(x + 8 + i * 10, y - 8, 3, off ? 0 : t + i * 0.2, 14); }
  },
  // a table that has stood on a manual since 1996. `lean` is how far its right
  // side hangs, `book` or `wedge` what it is propped up with; `taped` holds the
  // switch down on it, `checked` is the consultant's sticker on the book
  oldtable(th, x, t, age) {
    const { y, lean = 0, wobbles, book, wedge, taped, checked, slides } = th, hang = lean + (wobbles ? Math.round(Math.sin(t * 5) * 2) : 0), dip = i => Math.round(hang * i / 46), out = slides ? Math.round(share(age, 9) * 9) : 0;
    // each leg from under the top down to the floor; the short one ends on what it stands on
    for (const [dx, up] of [[2, 0], [40, book || wedge ? 4 : 0]]) { const top = y - 26 + dip(dx), h = y - up - top; lrect(x + dx, top, 4, h, INK); lrect(x + dx + 1, top + 1, 2, h - 2, '#8a6a4a'); }
    for (let i = 0; i < 46; i++) { lrect(x + i, y - 30 + dip(i), 1, 5, INK); lrect(x + i, y - 29 + dip(i), 1, 3, i % 11 ? '#a97a4c' : '#8a6238'); }
    const sx = x + 9 + out, sy = y - 30 + dip(20 + out); box(sx, sy - 18, 27, 18, '#2c313b'); for (let r = 0; r < 3; r++) { lrect(sx + 3, sy - 15 + r * 5, 14, 2, '#4a5263'); lrect(sx + 21, sy - 15 + r * 5, 2, 2, blink(t + r, 1.6) ? '#5dff8a' : '#14161b'); }
    if (book) { box(x + 36, y - 5, 13, 5, '#2f5fa8'); lrect(x + 38, y - 4, 6, 1, '#f2c230'); lrect(x + 37, y - 2, 11, 1, '#f4f4ef'); if (checked) { box(x + 40, y - 6, 7, 6, '#4fbf6a'); lrect(x + 41, y - 4, 1, 1, '#ffffff'); lrect(x + 42, y - 3, 1, 1, '#ffffff'); lrect(x + 43, y - 4, 1, 1, '#ffffff'); lrect(x + 44, y - 5, 1, 1, '#ffffff'); } }
    if (wedge) { box(x + 36, y - 5, 13, 5, '#c08a52'); lrect(x + 37, y - 3, 11, 1, '#e9dcc0'); }
    if (taped) for (const dx of [3, 18]) { lrect(sx + dx, sy - 19, 5, 24, '#a9b1bb'); lrect(sx + dx, sy - 19, 1, 24, '#d3d9df'); for (let r = 0; r < 24; r += 6) lrect(sx + dx + 1, sy - 15 + r + dx % 2, 4, 1, '#8a93a0'); }
  },
  // what an extinguisher leaves over `w`: the floor white in drifts and the
  // racks dusted; `clears` [x, secs, r] is where somebody wipes it up from
  powder(th, x, t, age) {
    const { y, w = 60, clears } = th, clean = clears ? share(age, clears[1]) * clears[2] : 0, gone = (px, py) => clean && Math.hypot(px - clears[0], (py - y + 8) * 2) < clean;
    const lies = (i, k) => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
    for (let i = 0; i < w * 1.3; i++) { const pw = 5 + Math.floor(lies(i, 1) * 12), px = x + Math.floor(lies(i, 2) * (w - pw)), py = y - 20 + Math.floor(lies(i, 3) * 21); if (!gone(px + pw / 2, py)) { lrect(px, py, pw, 2, lies(i, 4) < 0.25 ? '#dfe4e8' : '#f4f4ef'); lrect(px + 2, py - 1, pw - 4, 1, '#fdfdfb'); } }
    for (let i = 0; i < w * 0.8; i++) { const px = x + Math.floor(lies(i, 5) * w), py = 119 - Math.floor(lies(i, 6) * lies(i, 7) * 52); if (!gone(px, py + 14)) lrect(px, py, 1 + i % 3, 1, 'rgba(244,244,239,0.8)'); }
  },
  // a server pulled out on its rails, its lid as good as a shelf
  sledge(th, x, t) { const { y } = th; lrect(x, y - 4, 28, 10, INK); lrect(x + 1, y - 3, 26, 3, '#8a96a8'); lrect(x + 1, y - 3, 26, 1, '#b8c2ca'); lrect(x + 1, y + 1, 26, 4, '#3a414c'); lrect(x + 4, y + 2, 12, 1, '#5c6474'); lrect(x + 20, y + 2, 2, 2, blink(t, 1.3) ? '#5dff8a' : '#1f5a32'); lrect(x + 24, y + 2, 1, 2, '#f2a23a'); },
  // one behind the other, and up the front of the rack if `up`
  ants(th, x, t) { const { y, w = 24, up } = th; for (let i = 0; i < 14; i++) { const k = (t * 0.1 + i / 14) % 1, px = up ? x + Math.round(w * 0.4 + Math.sin(k * 9) * 3) : x + Math.round(k * w), py = up ? y - Math.round(k * up) : y - (i * 5 % 3); lrect(px, py, 2, 1, INK); lrect(px + (i % 2 ? 0 : 1), py + 1, 1, 1, '#5a2e1a'); } },
  // three pigeons in through the window, one after the other, and down on the
  // floor before racks three and four (boss_heat; things.js pigeonsIn)
  pigeons(th, x, t, age) {
    const { y } = th;
    for (const [i, dx, dy, dir] of [[0, 2, 0, 1], [1, 24, -1, -1], [2, 46, 2, -1]]) {
      const k = share(age - i * 0.3, 1.1), px = Math.round(x + dx + (1 - k) * (100 - dx)), py = Math.round(y + dy - (1 - k * k) * 74);
      if (age < i * 0.3) continue;
      pigeon(px, py, k < 1 ? 0 : t, i * 1.6, k < 1 ? -1 : dir);
      if (k < 1) { const up = Math.floor(t * 9 + i) % 2; lrect(px - 3, py - (up ? 13 : 5), 7, 7, INK); lrect(px - 2, py - (up ? 12 : 4), 5, 5, '#b9c0c7'); }
    }
  },
  // a bladeless fan of eight hundred euros
  dyson(th, x, t) { const { y, off } = th; box(x, y - 14, 10, 14, '#aab3bc'); lrect(x + 2, y - 12, 2, 11, '#dde3e8'); lrect(x - 1, y - 40, 12, 27, INK); lrect(x, y - 39, 10, 25, '#5aa9ff'); lrect(x + 2, y - 37, 6, 21, '#1c2733'); lrect(x, y - 39, 1, 25, '#8fc7ee'); if (!off) for (let i = 0; i < 4; i++) lrect(x + 12 + Math.round((t * 30 + i * 9) % 16), y - 35 + i * 5, 4, 1, 'rgba(214,236,250,0.7)'); },
  // the fan of 1987: as large as a small car, and on one of three
  bigfan(th, x, t) { const { y, slow } = th, j = slow ? 0 : Math.round(Math.sin(t * 34)); lrect(x + 4, y - 4, 36, 4, INK); lrect(x + 18, y - 12, 8, 9, INK); lrect(x + 20, y - 12, 3, 8, '#6f9a72'); const cy = y - 32 + j; for (let a = 0; a < 40; a++) { const s = a / 40 * Math.PI * 2; lrect(Math.round(x + 22 + Math.cos(s) * 21), Math.round(cy + Math.sin(s) * 21), 3, 3, INK); lrect(Math.round(x + 22 + Math.cos(s) * 21), Math.round(cy + Math.sin(s) * 21), 2, 2, '#4f7a52'); } for (let b = 0; b < 3; b++) { const s = t * (slow ? 3.5 : 11) + b * Math.PI * 2 / 3; for (let r = 3; r < 18; r++) lrect(Math.round(x + 22 + Math.cos(s) * r), Math.round(cy + Math.sin(s) * r), 3, 3, r % 5 ? '#b8c2ca' : '#8a96a8'); } lrect(x + 20, cy - 2, 6, 6, INK); lrect(x + 21, cy - 1, 4, 4, '#d9a520'); box(x + 34, y - 12, 8, 8, '#3a2a20'); lrect(x + 37, y - 10, 2, 3, '#e9dcc3'); },
  // tape out of a cassette, by the metre
  tapesalad(th, x, t) { const { y, w = 40 } = th; for (let i = 0; i < w; i++) for (let k = 0; k < 3; k++) { const h = Math.abs(Math.round(Math.sin(i * 0.55 + k * 2.1) * (6 - k) + Math.sin(i * 0.23 + k) * 4)); lrect(x + i, y - 1 - h, 1, 1, (i + k) % 7 ? '#4a2a1c' : '#8a5a3a'); } if (blink(t, 0.5)) lrect(x + w / 2, y - 8, 2, 1, '#c08a52'); },
  // a channel of tape and cardboard that leads the water to the pot plant
  tapegutter(th, x, t) {
    const { y, w = 46 } = th, top = y - 12 - Math.round(w / 9);
    for (const k of [0.4, 0.8]) { const px = x + Math.round(w * k); lrect(px, top + 4, 3, y - top - 4, INK); lrect(px + 1, top + 5, 1, y - top - 6, '#8a96a8'); }
    for (let i = 0; i < w; i++) { const d = Math.round((w - i) / 9); lrect(x + i, top + d, 1, 5, INK); lrect(x + i, top + 1 + d, 1, 3, i % 12 < 2 ? '#8a96a8' : '#c9cfd6'); if ((i + Math.floor(t * 20)) % 8 < 4) lrect(x + i, top + 1 + d, 1, 1, '#8fc7ee'); }
  },
  // the disks to be destroyed: in their box, in splinters, or lying about for everybody
  drives(th, x) {
    const { y, n = 6, boxed, bare, smashed } = th, one = (px, py) => { box(px, py - 5, 11, 5, '#b8c2ca'); lrect(px + 2, py - 4, 5, 2, '#f4f4ef'); lrect(px + 8, py - 3, 1, 1, INK); };
    if (boxed) { if (!bare) for (let i = 0; i < 4; i++) one(x + 1 + i * 6, y - 10 - i % 2 * 2); box(x - 1, y - 12, 34, 12, '#c08a52'); lrect(x, y - 9, 32, 1, '#9a6a3a'); lrect(x + 10, y - 7, 12, 4, '#f4f4ef'); return; }
    if (smashed) {
      // a heap, higher in the middle, with ink round every piece
      const bits = Array.from({ length: 26 }, (_, i) => { const u = (i * 13 % 46 - 22) / 24; return [x - 5 + i * 13 % 46, y - 1 - Math.round((i * 5 % 8) * (1 - u * u)), 2 + i % 3, 1 + i % 2, ['#b8c2ca', '#e3e6ea', '#5c6474', '#7f8a96', '#8fd18a'][i % 5]]; });
      for (const [px, py, w, h] of bits) lrect(px - 1, py - 1, w + 2, h + 2, INK);
      for (const b of bits) lrect(...b);
      one(x + 5, y - 2); one(x + 22, y - 1); lrect(x + 15, y - 9, 5, 4, INK); lrect(x + 16, y - 8, 3, 2, '#dfe6ec'); return;
    }
    for (let i = 0; i < n; i++) one(x + i * 13 - i % 2 * 4, y - i * 5 % 6);
  },
  // two hundred screws, as they fall and as they lie
  screws(th, x, t, age) { const { y, w = 40, falls } = th; for (let i = 0; i < w * 0.8; i++) { const k = falls ? share(age - i * 0.012, 0.5) : 1, hop = falls && k === 1 && age < 1.3 ? Math.round(Math.abs(Math.sin(age * 9 + i)) * 3) : 0, py = Math.round(y - 4 + i * 7 % 8 - (1 - k * k) * 26) - hop; lrect(x + i * 19 % w, py, 2, 1, i % 4 ? '#c9cfd6' : '#8a929c'); if (i % 3 === 0) lrect(x + i * 19 % w, py + 1, 1, 1, '#5c6474'); } },
  // a tower that has not been dusted since the founder, or that has; a CD in
  // the slots it cools itself with (`cd`), its drive's tray for a cup (`tray`)
  phoenix(th, x, t) {
    const { y, clean, shakes, cd, tray } = th, j = shakes ? Math.round(Math.sin(t * 38)) : 0, px = x + j;
    box(px, y - 34, 20, 34, clean ? '#e9e0c4' : '#8f8672'); lrect(px + 2, y - 31, 16, 5, INK); lrect(px + 3, y - 30, 14, 3, '#cfc4a2'); lrect(px + 2, y - 23, 16, 3, INK); lrect(px + 8, y - 22, 6, 1, '#cfc4a2'); for (let i = 0; i < 4; i++) lrect(px + 3, y - 12 + i * 3, 14, 1, '#a89c7a');
    lrect(px + 4, y - 17, 2, 2, blink(t, shakes ? 4 : 0.6) ? '#5dff8a' : '#1f5a32'); lrect(px + 8, y - 17, 2, 2, '#f2a23a');
    if (cd) { lrect(px + 6, y - 10, 10, 7, INK); lrect(px + 7, y - 9, 8, 5, '#dfe6ee'); lrect(px + 8, y - 9, 2, 3, '#8fd0ff'); lrect(px + 12, y - 8, 2, 2, '#f49ac8'); }
    if (tray) { const d = tray === 'broken' ? 3 : 0; lrect(px + 1, y - 27, 18, 5, INK); lrect(px + 2, y - 26, 16, 3, '#d9d0b4'); lrect(px + 7, y - 26, 6, 2, INK); if (d) { lrect(px + 11, y - 27, 8, 5, clean ? '#e9e0c4' : '#8f8672'); lrect(px + 11, y - 27 + d, 8, 5, INK); lrect(px + 12, y - 26 + d, 6, 3, '#d9d0b4'); } if (tray === 'taped') { lrect(px - 1, y - 28, 22, 7, '#8a8f98'); lrect(px - 1, y - 28, 22, 1, '#b5bbc4'); lrect(px + 6, y - 28, 1, 7, '#757a83'); } }
    if (!clean) for (let i = 0; i < 22; i++) lrect(x + 1 + i * 7 % 18, y - 34 + i * 11 % 33, 2, 1, i % 2 ? '#b5ab92' : '#6f6755'); else if (shakes && fx() < 0.2) smoke(th, x + 10, y - 35, { life: 0.6 });
  },
  // the machine that polishes floors, and the racks beside them
  polisher(th, x, t) { const { y } = th, j = Math.round(Math.sin(t * 30)); lrect(x + 2, y - 3, 26, 3, INK); lrect(x + 4 + (Math.floor(t * 14) % 3) * 7, y - 3, 6, 2, '#e9dcc0'); box(x + 3 + j, y - 14, 24, 11, '#f2802b'); lrect(x + 5 + j, y - 12, 8, 3, '#ffd0a8'); for (let i = 0; i < 24; i++) { lrect(x + 15 - Math.round(i / 2) + j, y - 14 - i, 4, 1, INK); lrect(x + 16 - Math.round(i / 2) + j, y - 14 - i, 2, 1, '#9aa3ad'); } lrect(x + j, y - 41, 13, 4, INK); lrect(x + 1 + j, y - 40, 11, 2, '#c9cfd6'); },
  // the part for fifty euros, for 4,800
  titan(th, x, t) { const { y, on } = th, c = on ? ['#ff3b5c', '#f2c230', '#5dff8a', '#5aa9ff', '#c04aff'][Math.floor(t * 4) % 5] : '#4a5160'; box(x, y - 26, 32, 26, '#23262d'); lrect(x + 2, y - 24, 28, 2, c); lrect(x + 2, y - 4, 28, 2, c); fan(x + 9, y - 13, 6, on ? t : 0, 12, c); fan(x + 23, y - 13, 6, on ? t + 0.1 : 0, 12, c); lrect(x + 15, y - 22, 2, 18, on ? '#ffffff' : '#8a929c'); },
  // the tool cabinet with its own form
  toolcabinet(th, x) { const { y, open, shoe, took } = th; box(x, y - 60, 30, 60, '#a8322a'); lrect(x + 1, y - 59, 2, 58, '#d9614f'); if (!open) { lrect(x + 15, y - 59, 1, 58, INK); lrect(x + 12, y - 32, 2, 5, '#f2c230'); lrect(x + 17, y - 32, 2, 5, '#f2c230'); return; } box(x + 3, y - 40, 25, 38, '#23262d'); for (const r of [0, 1, 2]) lrect(x + 4, y - 29 + r * 12, 23, 1, '#8a929c'); if (took !== 'hammer') { lrect(x + 6, y - 37, 2, 8, '#c08a52'); lrect(x + 5, y - 38, 5, 2, '#c9cfd6'); } if (took !== 'driver') lrect(x + 13, y - 36, 2, 7, '#e0453a'); lrect(x + 20, y - 34, 4, 5, '#f2c230'); lrect(x + 8, y - 20, 12, 3, '#5aa9ff'); if (shoe) { lrect(x + 8, y - 9, 12, 5, INK); lrect(x + 9, y - 8, 10, 3, '#8a5a2c'); lrect(x + 9, y - 11, 4, 3, '#8a5a2c'); } },
  // a little table with a pile of forms and the pen on its chain
  formstand(th, x) { const { y } = th; lrect(x, y - 18, 24, 4, INK); lrect(x + 1, y - 17, 22, 2, '#b98a5c'); for (const p of [2, 19]) { lrect(x + p, y - 14, 3, 14, INK); lrect(x + p + 1, y - 14, 1, 13, '#8a929c'); } for (let i = 0; i < 4; i++) { lrect(x + 3 + i % 2, y - 21 - i * 2, 13, 3, INK); lrect(x + 4 + i % 2, y - 20 - i * 2, 11, 1, '#f4f4ef'); } lrect(x + 4, y - 27, 12, 1, '#f4f4ef'); for (let i = 0; i < 4; i++) lrect(x + 20 + i % 2, y - 14 + i * 2, 1, 1, '#d7dee4'); lrect(x + 19, y - 6, 3, 6, INK); lrect(x + 20, y - 6, 1, 5, '#3f7fd0'); },
  // a trap: with peanut butter, `bare` with the bait gone, or the cage of a man who knows martens
  trap(th, x) { const { y, cage, bare } = th; if (cage) { lrect(x, y - 14, 34, 14, INK); lrect(x + 1, y - 13, 32, 12, '#2c313b'); for (let i = 0; i < 9; i++) lrect(x + 2 + i * 4, y - 13, 1, 12, '#c9cfd6'); lrect(x + 1, y - 7, 32, 1, '#c9cfd6'); lrect(x + 30, y - 22, 2, 9, '#c9cfd6'); return; } box(x, y - 4, 17, 4, '#c08a52'); if (!bare) lrect(x + 3, y - 6, 4, 3, '#8a5a2c'); lrect(x + 8, y - 8, 1, 5, '#c9cfd6'); lrect(x + 8, y - 8, 7, 1, '#c9cfd6'); },
  // a ladder somebody has fetched, leant at the wall: `high` from its foot at `y`
  rungs(th, x) { const { y, high = 56 } = th; for (const dx of [0, 10]) { lrect(x + dx - 1, y - high, 4, high, INK); lrect(x + dx, y - high + 1, 2, high - 2, '#c9a14a'); } for (let r = 5; r < high - 2; r += 6) { lrect(x + 2, y - r, 8, 2, '#c9a14a'); lrect(x + 2, y - r + 2, 8, 1, INK); } },
  // where the koi spent the night: a rain barrel, 22 wide, so it stands in
  // the meeting room between the last chair and the pillar
  barrel(th, x, t) { const { y, empty } = th, H = 28; box(x, y - H, 22, H, '#2f5fa8'); lrect(x + 2, y - H + 2, 2, H - 4, '#5f8fd0'); for (const r of [8, 19]) lrect(x, y - H + r, 22, 2, INK); if (empty) { lrect(x + 2, y - H + 1, 18, 3, '#14161b'); return; } lrect(x + 2, y - H + 1, 18, 4, '#5aa9ff'); for (let i = 0; i < 2; i++) { const k = Math.sin(t * 0.9 + i * 2.4), px = x + 6 + Math.round(k * 3) + i * 4; lrect(px, y - H + 2 + i, 5, 2, i ? '#f4f4ef' : '#f2802b'); lrect(px + (Math.cos(t * 0.9 + i * 2.4) > 0 ? 5 : -1), y - H + 1 + i, 1, 3, i ? '#f2802b' : '#f4f4ef'); } },
  // the colleagues' computer, its side off, and who sits in it in pinstripe
  opencase(th, x, t) { const { y, empty } = th; box(x, y - 32, 24, 32, '#c9c1a6'); box(x + 2, y - 30, 20, 27, '#23262d'); lrect(x + 4, y - 28, 9, 5, '#3f7a52'); fan(x + 17, y - 25, 3, t, 10); for (let i = 0; i < 3; i++) lrect(x + 4, y - 20 + i * 2, 12, 1, LEADS[i]); lrect(x + 4, y - 7, 15, 3, '#5c6474'); if (empty) return; lrect(x + 8, y - 17, 8, 12, INK); lrect(x + 9, y - 16, 6, 4, '#f0c39c'); lrect(x + 9, y - 17, 6, 1, '#b8c2ca'); lrect(x + 10, y - 14, 1, 1, INK); lrect(x + 13, y - 14, 1, 1, INK); lrect(x + 9, y - 12, 6, 6, '#2c3a5c'); lrect(x + 11, y - 12, 1, 6, '#8fa0c8'); lrect(x + 13, y - 12, 1, 4, '#d94141'); },
  // the desk for spares, in front of the racks
  sparedesk(th, x, t) { const { y } = th; lrect(x, y - 26, 38, 4, INK); lrect(x + 1, y - 25, 36, 2, '#b98a5c'); for (const p of [2, 33]) { lrect(x + p, y - 22, 3, 22, INK); lrect(x + p + 1, y - 22, 1, 21, '#8a929c'); } box(x + 4, y - 43, 19, 14, '#14161b'); lrect(x + 6, y - 41, 15, 10, '#16304a'); for (let i = 0; i < 3; i++) lrect(x + 7, y - 39 + i * 3, 5 + (i * 4 + Math.floor(t)) % 8, 1, '#5dff8a'); lrect(x + 11, y - 29, 4, 3, INK); box(x + 22, y - 28, 14, 3, '#e3e6ea'); },

  // ---------- in a rack, or on the front of one ----------
  // `n` units wrapped from the top down, in tape or in foil
  mummy(th, x, t, age) { const { y, grows = 3, foil } = th, n = Math.ceil(share(age, grows) * 10); for (let i = 0; i < n; i++) { lrect(x - 1, y + i * 6, 30, 6, foil ? (i % 2 ? '#dfe6ec' : '#b8c2ca') : i % 2 ? '#c9cfd6' : '#b5bec7'); lrect(x - 1, y + 5 + i * 6, 30, 1, '#8a96a8'); lrect(x + i * 11 % 24, y + i * 6 + 1, 4, 4, foil ? '#ffffff' : '#a7b0b9'); } if (foil && blink(t, 0.7)) lrect(x + 8, y + 9, 3, 1, '#ffffff'); },
  // a finger in thirty years of dust
  dustart(th, x) { const { y, more } = th; lrect(x - 2, y - 4, 22, 24, '#a89f8c'); for (let i = 0; i < 18; i++) lrect(x - 2 + i * 7 % 21, y - 4 + i * 5 % 23, 2, 1, i % 2 ? '#bdb4a0' : '#948b78'); const c = '#2c313b'; for (const dx of [5, 11]) lrect(x + dx, y + 3, 2, 3, c); for (const [dx, dy] of [[3, 9], [4, 10], [5, 11], [13, 10], [14, 9], [12, 11]]) lrect(x + dx, y + dy, 2, 1, c); lrect(x + 6, y + 12, 7, 1, c); if (more) for (let r = 0; r < 3; r++) for (let i = 0; i < 20; i++) { lrect(x - 1 + i, y - 3 + r * 2 + Math.round(Math.sin(i * 0.8 + r)), 1, 1, c); lrect(x - 1 + i, y + 15 + r * 2 + Math.round(Math.sin(i * 0.8 - r)), 1, 1, c); } },
  icerack(th, x, t) { const { y, melts, h: tall = 60 } = th; lrect(x, y, 28, tall, 'rgba(200,232,250,0.42)'); for (let i = 0; i < 9; i++) { const h = melts ? 3 + i * 3 % 5 : 5 + i * 5 % 9; lrect(x + 1 + i * 3, y + 12 + i * 17 % (tall - 26), 2, h, '#e6f4fc'); lrect(x + 1 + i * 3, y + 12 + i * 17 % (tall - 26) + h, 1, 2, '#b5dcf2'); } for (let i = 0; i < 5; i++) if (blink(t * 0.6 + i / 5, 1)) lrect(x + 3 + i * 5, y + 6 + i * 11 % (tall - 16), 1, 1, '#ffffff'); },
  // light in every colour there is, one running into the next and out at the edges
  rainbow(th, x, t) {
    const { y, w = 40, h = 40 } = th, cols = [[255, 60, 90], [242, 194, 48], [93, 255, 138], [90, 169, 255], [192, 74, 255]];
    for (let i = 0; i < w; i += 2) {
      const f = (i / w * 5 + t * 1.2) % 5, k = Math.floor(f), next = cols[(k + 1) % 5], c = cols[k].map((v, n) => Math.round(v + (next[n] - v) * (f - k))), a = Math.sin(Math.PI * (i + 1) / w);
      for (const d of [0, 0.12, 0.26]) lrect(x + i, y + Math.round(h * d), 2, h - 2 * Math.round(h * d), `rgba(${c},${(a * 0.13).toFixed(3)})`);
    }
  },
  // the drive that keeps its cassette
  tapedrive(th, x, t) { const { y, torn, empty } = th; box(x, y, 20, 11, '#c9c1a6'); lrect(x + 2, y + 3, 12, 3, INK); if (!empty && !torn) { lrect(x + 3, y + 3, 10, 3, '#4a5160'); lrect(x + 4, y + 4, 8, 1, '#f4f4ef'); } lrect(x + 16, y + 3, 2, 2, torn ? (blink(t, 3) ? '#ff5a4a' : '#7a1c16') : empty ? '#5dff8a' : blink(t, 0.8) ? '#f2a23a' : '#6b4a1a'); lrect(x + 2, y + 8, 7, 1, '#8a8068'); if (torn) for (let k = 0; k < 4; k++) for (let i = 0; i < 12 + k * 3; i++) lrect(x + 4 + k * 2 + Math.round(Math.sin(i * 0.6 + k) * 3), y + 5 + i, 1, 1, k % 2 ? '#8a5a3a' : '#4a2a1c'); },
  // the server with its own fan, and the fibre that hangs before it
  fanrack(th, x, t) { const { y, open, hot } = th; box(x, y, 24, 22, '#2c313b'); if (open) { lrect(x + 2, y + 2, 20, 18, '#14161b'); fan(x + 11, y + 11, 8, t, 18, '#c9cfd6'); lrect(x + 25, y + 2, 2, 20, '#8a96a8'); return; } fan(x + 8, y + 11, 6, t, hot ? 2 : 14); for (let i = 0; i < 4; i++) lrect(x + 17, y + 4 + i * 4, 4, 1, '#4a5263'); lrect(x + 18, y + 18, 2, 1, hot ? (blink(t, 4) ? '#ff5a4a' : '#7a1c16') : '#5dff8a'); },
  fibres(th, x, t) { const { y, taped, neat, flaps } = th, sway = flaps ? Math.round(Math.sin(t * 12) * 2) : 0; for (let k = 0; k < 4; k++) neat ? lead(x + k, y, x + k, y + 38, 0, k % 2 ? '#ffe08a' : '#d9a520') : lead(x + k * 2, y, x + 12 + k + sway, y + 34, 7 + k * 2, k % 2 ? '#ffe08a' : '#d9a520'); if (neat) for (const r of [6, 18, 30]) lrect(x - 1, y + r, 6, 2, INK); if (taped) for (const r of [10, 20]) { lrect(x + 1, y + r, 16, 5, '#c9cfd6'); lrect(x + 1, y + r + 4, 16, 1, '#8a96a8'); } },
  // everything in the wrong port, in every colour there is
  spaghetti(th, x, t) {
    const { y, tied, pulled, neat } = th;
    for (let k = 0; k < 14; k++) {
      const c = LEADS[k % 6], x0 = x + k * 4, x1 = x + (k * 23 + 9) % 54;
      if (neat) { lead(x + k * 4, y, x + k * 4, y + 44, 0, c); continue; }
      lead(x0, y + k * 5 % 12, tied ? x + 22 + k % 5 : x1, tied ? y + 24 : y + 26 + k * 7 % 18, tied ? 2 : 8 + k * 3 % 9, c); if (tied) lead(x + 22 + k % 5, y + 24, x1, y + 44, 3, c);
    }
    if (tied) lrect(x + 20, y + 22, 10, 3, INK); if (neat) for (const r of [10, 30]) lrect(x - 1, y + r, 56, 2, INK);
    if (pulled) { lead(x + 40, y + 12, x + 46, y + 58, 0, '#d94141'); lrect(x + 44, y + 58, 5, 4, INK); lrect(x + 45, y + 59, 3, 2, '#f4f4ef'); if (blink(t, 2)) lrect(x + 39, y + 10, 4, 3, '#ff5a4a'); }
  },
  // the founder's flap between two racks, and his safe behind it
  hatch(th, x, t) { const { y, open, safe } = th; box(x, y, 26, 28, open ? '#14161b' : '#5c6474'); if (!open) { lrect(x + 2, y + 2, 22, 1, '#8a929c'); for (const [dx, dy] of [[2, 3], [22, 3], [2, 24], [22, 24]]) lrect(x + dx, y + dy, 2, 2, '#23262d'); lrect(x + 10, y + 13, 6, 2, INK); for (let i = 0; i < 6; i++) lrect(x + 4 + i * 3, y + 26 - i % 2, 2, 1, '#a8643a'); return; } lrect(x + 27, y + 1, 3, 27, INK); lrect(x + 28, y + 2, 1, 25, '#8a929c'); if (!safe) return; box(x + 4, y + 7, 19, 18, safe === 'open' ? '#0e1014' : '#4a5160'); if (safe === 'open') { lrect(x + 7, y + 16, 11, 6, '#8a5a2c'); lrect(x + 8, y + 17, 9, 1, '#f2c230'); lrect(x + 9, y + 12, 8, 4, '#f4f4ef'); } else { lrect(x + 10, y + 12, 7, 7, INK); lrect(x + 11, y + 13, 5, 5, '#c9cfd6'); lrect(x + 13 + (blink(t, 0.5) ? 1 : 0), y + 13, 1, 3, INK); } },
  // the seam of the cooling pipe, and the water that hangs from it like an udder
  udder(th, x, t) { const { y, taped, small } = th, w = small ? 9 : 17 + Math.round(Math.sin(t * 2)), h = small ? 8 : 15 + Math.round(Math.sin(t * 2 + 1)); RACK_THINGS.acpipe({ y: y - 5 }, x - 4); const px = x + 6 - Math.round(w / 2); for (let r = 0; r < h; r++) { const k = Math.sin((r + 2) / (h + 2) * Math.PI) * 0.35 + 0.65, ww = Math.max(3, Math.round(w * k * (r > h - 4 ? 0.6 : 1))); lrect(px + Math.round((w - ww) / 2) - 1, y + 1 + r, ww + 2, 1, INK); lrect(px + Math.round((w - ww) / 2), y + 1 + r, ww, 1, r < 4 ? '#b5dcf2' : '#8fc7ee'); } lrect(px + 4, y + 4, 2, 4, '#e6f4fc'); if (!small) for (const k of [0.3, 0.5, 0.7]) { const tx = px + Math.round(w * k) - 1, ty = y + h - (k === 0.5 ? 0 : 1); lrect(tx - 1, ty, 4, 4, INK); lrect(tx, ty, 2, 3, '#8fc7ee'); } if (taped) for (let i = 0; i < 3; i++) { const dy = 2 + i * 5; lrect(px - 1, y + dy, w + 2, 3, '#c9cfd6'); lrect(px - 1, y + dy + 2, w + 2, 1, '#8a96a8'); } if (taped) for (const dx of [1, 12]) { lrect(x + dx, y - 6, 4, 9, '#c9cfd6'); lrect(x + dx + 3, y - 6, 1, 9, '#8a96a8'); } },
  // the condensate pipe from the cooling unit out over rack 6: whole, wound
  // with tape (srv_leak_1), or its end broken off and hanging (`broken`)
  acpipe(th, x) {
    const { y, wound, broken } = th, end = AC_PIPE.to, a = broken ? x + 12 : x;
    lrect(a, y, end - a, 6, INK); lrect(end - 6, y, 6, 14, INK); lrect(a + 1, y + 1, end - a - 2, 4, '#aab3bc'); lrect(a + 1, y + 1, end - a - 2, 1, '#dde3e8'); lrect(end - 5, y + 2, 4, 12, '#aab3bc'); lrect(end - 5, y + 2, 1, 12, '#dde3e8');
    if (broken) { for (let i = 0; i < 11; i++) { lrect(x + 1 + i, y + 11 - Math.round(i * 0.7), 1, 6, INK); lrect(x + 1 + i, y + 12 - Math.round(i * 0.7), 1, 4, i ? '#aab3bc' : INK); } }
    if (wound) for (let i = 0; i < 3; i++) { lrect(x + 2 + i * 4, y - 1, 3, 8, '#c9cfd6'); lrect(x + 4 + i * 4, y - 1, 1, 8, '#8a96a8'); }
  },
  // a rail that has come loose, or been tied
  rail(th, x, t) { const { y, rattles, tied } = th, d = tied ? 0 : 4 + (rattles ? Math.round(Math.sin(t * 32) * 2) : 0); for (let i = 0; i < 24; i++) { const s = Math.round(d * i / 24); lrect(x + i, y + s, 1, 11, INK); lrect(x + i, y + 1 + s, 1, 9, i < 2 ? '#8a929c' : '#3a414c'); } lrect(x + 4, y + 4 + Math.round(d / 4), 11, 1, '#5c6474'); lrect(x + 19, y + 4 + Math.round(d * 0.8), 2, 2, blink(t, 1.2) ? '#5dff8a' : '#14161b'); if (tied) for (const p of [1, 21]) { lrect(x + p, y - 2, 2, 15, '#f4f4ef'); lrect(x + p + 2, y - 3, 2, 3, '#f4f4ef'); } },
  // ports, leads, and one port everybody knows by number. Only what is
  // asked for: live, its lead from the neighbour, the fax, broken off, a grave
  patchpanel(th, x, t) {
    const { y, live, swapped, named, fax, broken, grave, egon } = th; box(x, y, 24, 18, '#3a414c');
    for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { lrect(x + 2 + i * 4, y + 3 + r * 8, 3, 3, '#0e1014'); if ((i + r) % 5 !== 2) lrect(x + 2 + i * 4, y + 1 + r * 8, 1, 1, blink(t * 1.3 + i + r, 1) ? '#5dff8a' : '#1f5a32'); }
    const px = x + 10, py = y + 3;
    lrect(px, y + 1, 1, 1, live || fax ? '#5dff8a' : '#ff5a4a');
    if (live && !grave) lead(px + 1, py + 1, px - 6, y + 30, 3, egon ? '#c08a52' : '#3f7fd0');
    if (swapped) lead(px + 5, py + 1, px - 6, y + 30, 5, '#d9a520'); if (fax) { lead(px + 5, py + 1, px + 12, y + 30, 4, '#e9e0c4'); lead(px + 1, py + 1, px - 6, y + 30, 5, '#d9a520'); }
    if (broken) lrect(px + 1, py, 2, 2, '#e9e0c4'); if (grave) { lead(px + 9, py + 1, px - 2, y + 24, 4, '#3f7fd0'); for (const [d, c] of [[1, INK], [0, '#f4f4ef']]) for (let i = 0; i < 8; i++) for (const k of [i, 7 - i]) lrect(px - 3 + k - d, y + i - d, 2 + 2 * d, 2 + 2 * d, c); }
    if (named) { lrect(px - 4, y + 8, 12, 3, '#f4f4ef'); lrect(px - 3, y + 9, 8, 1, INK); } if (egon) { lrect(px - 9, y + 21, 9, 5, '#f2e27a'); lrect(px - 8, y + 23, 6, 1, INK); }
  },
  pipes(th, x) { const { y, n = 4 } = th; for (let i = 0; i < n; i++) { lrect(x + i * 5, y - 32, 4, 34, INK); lrect(x + 1 + i * 5, y - 32, 2, 34, '#c9cfd6'); lrect(x + 1 + i * 5, y - 32, 1, 34, '#f4f4ef'); } for (const r of [8, 24]) lrect(x - 1, y - 32 + r, n * 5 + 1, 2, '#5c6474'); },
  // a LAN cable wound round a rack and knotted to the heating pipe beside it,
  // taut, its plug hanging loose: all that keeps it upright (srv_rack_slip_2a)
  lashing(th, x) {
    const { y } = th; for (const up of [32, 0, -32]) RACK_THINGS.pipes({ y: y + up, n: 1 }, x + 27);
    for (const [a, d] of [[0, 3], [5, -1]]) for (let i = 0; i < 31; i++) { const yy = y + a + Math.round(d * i / 30); lrect(x - 2 + i, yy - 1, 1, 4, INK); lrect(x - 2 + i, yy, 1, 2, i % 6 ? '#c9cfd6' : '#8a929c'); }
    box(x + 25, y, 9, 8, '#c9cfd6'); lrect(x + 27, y + 2, 5, 1, '#8a929c'); lrect(x + 27, y + 5, 5, 1, '#8a929c'); lead(x + 32, y + 7, x + 35, y + 15, 0, '#c9cfd6'); box(x + 33, y + 16, 5, 6, '#8fe0ee');
  },
  // a fibre spliced by hand: the sleeve over the joint, taped at both ends, `x` its middle
  splice(th, x) { const { y } = th; box(x - 8, y - 3, 16, 7, '#f4f6f8'); lrect(x - 7, y + 1, 14, 2, '#cfd5db'); for (const dx of [-5, 3]) lrect(x + dx, y - 2, 2, 5, '#8f99a4'); },
  // it beeps every thirty seconds, and has done for three days
  ups(th, x, t) {
    const { y, open, stuffed, empty, quiet } = th, beep = !empty && !stuffed && !quiet && t % 2.4 < 0.5; box(x, y - 22, 24, 22, '#23262d'); lrect(x + 2, y - 20, 12, 6, empty ? '#14161b' : '#16304a'); if (!empty) for (let i = 0; i < 4; i++) lrect(x + 3 + i * 3, y - 18, 2, 3, quiet ? '#5dff8a' : i < 1 ? '#ff5a4a' : '#24405c'); lrect(x + 17, y - 19, 3, 2, beep ? '#f2c230' : '#6b5a1a');
    if (open) { lrect(x + 3, y - 12, 18, 9, '#0e1014'); lrect(x + 5, y - 10, 13, 7, '#4a5160'); lrect(x + 7, y - 11, 2, 2, '#d94141'); lrect(x + 14, y - 11, 2, 2, '#3f7fd0'); } else for (let i = 0; i < 4; i++) lrect(x + 4 + i * 4, y - 10, 2, 6, INK);
    if (stuffed) for (let i = 0; i < 9; i++) lrect(x + 4 + i * 5 % 15, y - 11 + i * 3 % 8, 4, 3, i % 2 ? '#f4f4ef' : '#e3e6ea');
    if (beep) for (let i = 0; i < 3; i++) lrect(x + 23 + i * 3, y - 22 - i, 1, 5 + i * 2, '#f2c230');
  },
  // 32 degrees in rack 3's corner, and falling once somebody has cooled it
  // (`down`: from which second)
  thermometer(th, x, t, age) { const { y, down } = th, k = down === undefined ? 0 : Math.max(0, Math.min(9, Math.round((age - down) * 4))); box(x, y - 30, 11, 30, '#f4f4ef'); lrect(x + 4, y - 27, 3, 20, INK); lrect(x + 5, y - 26, 1, 18, '#e3e6ea'); lrect(x + 5, y - 25 + k, 1, 17 - k, '#e0453a'); lrect(x + 3, y - 8, 5, 5, INK); lrect(x + 4, y - 7, 3, 3, '#e0453a'); for (let i = 0; i < 5; i++) lrect(x + 8, y - 25 + i * 4, 2, 1, i < 2 ? '#e0453a' : '#8a929c'); },
  // do not use port 42, says the largest label in the room
  warnlabel(th, x) { const { y, crooked } = th; for (let i = 0; i < 24; i++) { const s = crooked ? Math.round(i / 6) : 0; lrect(x + i, y + s, 1, 17, i % 23 ? '#f2c230' : INK); lrect(x + i, y + s, 1, 1, INK); lrect(x + i, y + 16 + s, 1, 1, INK); if ((i + 1) % 6 < 3) lrect(x + i, y + 1 + s, 1, 2, INK); if (i > 3 && i < 20 && i % 5) { lrect(x + i, y + 10 + s, 1, 1, INK); lrect(x + i, y + 13 + s, 1, 1, INK); } } const k = crooked ? 2 : 0; lrect(x + 11, y + 4 + k, 2, 3, '#c0392b'); lrect(x + 11, y + 8 + k, 2, 1, '#c0392b'); },
  // where the fire was: the front black up to the ceiling
  // (and with `bay` the place that has been taken out of it, a clean rectangle)
  sootmark(th, x) { const { y, bay } = th; for (let i = 0; i < 28; i++) { const h = 22 + Math.round(Math.abs(Math.sin(i * 0.9)) * 18 + i * 7 % 6); lrect(x - 1 + i, y - h, 1, h, 'rgba(18,18,22,0.6)'); lrect(x - 1 + i, y - Math.round(h * 0.6), 1, Math.round(h * 0.6), 'rgba(14,14,18,0.7)'); } for (let i = 0; i < 4; i++) lrect(x + 3 + i * 6, y - 8 - i % 2 * 7, 3, 1, '#4a5160'); if (bay) { box(x + 1, y - 45, 24, 19, '#4a5160'); lrect(x + 5, y - 41, 16, 11, '#0e1014'); for (const s of [2, 23]) for (let i = 0; i < 4; i++) lrect(x + s, y - 43 + i * 4, 1, 2, '#9aa3ad'); } },
  // somebody's stick in server three
  stick(th, x, t) { const { y } = th; unit(x, y, 22, t); lrect(x + 3, y + 2, 8, 5, INK); lrect(x + 4, y + 3, 6, 3, '#23262d'); lrect(x + 5, y + 4, 4, 1, '#f4f4ef'); if (blink(t, 3)) lrect(x + 10, y + 3, 1, 1, '#5aa9ff'); },
  // 743 days, and nobody knows whose
  oddbox(th, x, t) { const { y, off } = th; box(x, y, 24, 13, '#6f6755'); lrect(x + 2, y + 2, 20, 1, '#8f8672'); lrect(x + 3, y + 5, 10, 5, '#23262d'); if (off) { lead(x + 20, y + 10, x + 24, y + 34, 0, '#22262e'); lrect(x + 22, y + 34, 5, 4, INK); return; } for (let i = 0; i < 4; i++) lrect(x + 4 + i * 2, y + 7, 1, 1, blink(t + i * 0.3, 2) ? '#c04aff' : '#3a2a4a'); lrect(x + 18, y + 6, 2, 2, '#5aa9ff'); },
  // a world of blocks, very large and very well kept
  craft(th, x, t) { const { y } = th; box(x, y, 36, 28, '#8fc7ee'); for (let i = 0; i < 8; i++) { const h = [3, 5, 4, 8, 9, 6, 4, 3][i]; for (let r = 0; r < h; r += 2) lrect(x + 2 + i * 4, y + 26 - r - 2, 4, 2, r + 2 >= h ? '#5fb85a' : (i + r) % 3 ? '#8a5a2c' : '#6b3f24'); } lrect(x + 15, y + 9, 6, 7, '#c08a52'); lrect(x + 15, y + 7, 6, 2, '#d94141'); lrect(x + 17, y + 12, 2, 4, INK); lrect(x + 28, y + 3, 4, 4, '#ffe08a'); for (let i = 0; i < 2; i++) { const px = x + 6 + Math.round((Math.sin(t * 0.8 + i * 2) + 1) * 9); lrect(px, y + 15 - i * 2, 2, 2, '#f0c39c'); lrect(px, y + 17 - i * 2, 2, 3, i ? '#3f9fb8' : '#9b6ad0'); } },
  // 'completely harmless': it glows in five colours
  gamingpc(th, x, t) { const { y } = th, c = ['#ff3b5c', '#f2c230', '#5dff8a', '#5aa9ff', '#c04aff'], k = Math.floor(t * 3); box(x, y, 24, 34, '#14161b'); lrect(x + 2, y + 2, 20, 30, '#23262d'); fan(x + 8, y + 9, 5, t, 14, c[k % 5]); fan(x + 8, y + 23, 5, t, 14, c[(k + 2) % 5]); lrect(x + 16, y + 3, 2, 27, c[(k + 1) % 5]); lrect(x + 19, y + 3, 1, 27, c[(k + 3) % 5]); lrect(x - 3, y - 1, 30, 1, 'rgba(255,255,255,0.35)'); },
  // twelve switches a man has serviced: some lids the wrong way round
  switches(th, x, t) { const { y, fresh, open, off, n = 4 } = th; for (let r = 0; r < n; r++) { const yy = y + r * 8; if (open && r % 2) { box(x, yy, 24, 7, '#14161b'); lrect(x + 2, yy + 2, 9, 3, '#3f7a52'); lrect(x + 13, yy + 2, 4, 2, '#f2c230'); lrect(x + 19, yy + 1, 2, 4, '#c9cfd6'); continue; } box(x, yy, 24, 7, fresh ? '#aab3bc' : r % 2 ? '#8f8672' : '#5c6474'); for (let i = 0; i < 6; i++) { lrect(x + 2 + i * 3, yy + (r % 2 && !fresh ? 4 : 2), 2, 2, INK); if (!off && blink(t * 1.4 + i + r, 1)) lrect(x + 2 + i * 3, yy + (r % 2 && !fresh ? 2 : 4), 1, 1, fresh || i % 3 ? '#5dff8a' : '#f2a23a'); } } },
  // a network rail lying on the floor, two of its ports out until it is `ok`,
  // and the battery's acid on it (srv_acid_2b)
  netrail(th, x, t) {
    const { y, ok } = th; lead(x + 34, y - 5, x + 46, y - 1, 2, '#3f7fd0'); lead(x + 34, y - 3, x + 43, y, 1, '#d9a520'); box(x, y - 8, 35, 8, '#5c6474'); lrect(x + 1, y - 7, 33, 1, '#aab3bc');
    for (let i = 0; i < 6; i++) { lrect(x + 3 + i * 5, y - 5, 3, 2, INK); lrect(x + 4 + i * 5, y - 2, 1, 1, !ok && (i === 1 || i === 2) ? (blink(t, 2) ? '#ff5a4a' : '#7a1c16') : '#5dff8a'); }
    lrect(x + 5, y - 9, 8, 2, '#a8e03a'); lrect(x + 7 + Math.floor(t * 3) % 4, y - 10, 1, 1, '#e2ff8a'); lrect(x + 6, y - 7, 2, 4, '#a8e03a'); lrect(x + 10, y - 7, 1, 2, '#a8e03a');
  },
  // three hundred cassettes, each with a label in pencil
  cassettes(th, x) { const { y } = th; for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { if ((i * 5 + r * 3) % 11 === 0) continue; lrect(x + i * 6, y + r * 10, 5, 9, INK); lrect(x + 1 + i * 6, y + 1 + r * 10, 3, 7, ['#5c6474', '#4a5160', '#8f8672'][(i + r) % 3]); lrect(x + 1 + i * 6, y + 2 + r * 10, 3, 2, '#f4f4ef'); } },
  // a processor and its cooler, with the lid off: grey paste, none, or red
  cooler(th, x, t) {
    const { y, hot, slow, red, crust, bleeds, cool, fast, off } = th; box(x, y, 28, 26, '#2f5a3c'); lrect(x + 2, y + 2, 5, 8, '#23262d'); lrect(x + 21, y + 3, 4, 14, '#f2c230'); for (let i = 0; i < 3; i++) lrect(x + 2, y + 13 + i * 3, 4, 1, '#c9cfd6');
    box(x + 8, y + 5, 12, 13, '#8a96a8'); fan(x + 13, y + 11, 4, off ? 0 : t, fast ? 30 : hot ? 1.2 : slow ? 4 : 12);
    const c = red || bleeds ? '#d94141' : crust ? '#7a2c1a' : cool ? '#dfe6ec' : null; if (c) { lrect(x + 7, y + 17, 14, 3, c); lrect(x + 9, y + 20, 2, crust ? 2 : 4, c); lrect(x + 16, y + 20, 2, 2, c); }
    if (bleeds) { const k = Math.floor(t * 7) % 9; lrect(x + 9, y + 24, 2, 6 + k, '#d94141'); lrect(x + 16, y + 22, 2, 9 + k % 5, '#c0392b'); lrect(x + 5, y + 40, 18, 2, '#d94141'); } if (hot && fx() < 0.16) smoke(th, x + 14, y + 4, { life: 0.9 });
    lrect(x + 23, y + 20, 2, 2, off ? '#14161b' : hot ? (blink(t, 3) ? '#ff5a4a' : '#7a1c16') : '#5dff8a');
  },

  // ---------- on a monitor: 18 by 13, or the front of a rack ----------
  // a bar that says how far it is, and means something else
  loadbar(th, x, t, age) { const { y, secs = 6, from = 0, to = 1, hangs, loops } = th, k = from + (to - from) * share(loops ? age % secs : age, secs); box(x - 1, y - 2, 20, 12, '#101b2a'); lrect(x + 1, y + 3, 16, 4, '#24405c'); lrect(x + 1, y + 3, Math.round(16 * k), 4, hangs && k >= to ? (blink(t, 1) ? '#f2a23a' : '#8a5a1a') : '#5dff8a'); lrect(x + 1, y, 5 + Math.floor(t * 2) % 3 * 2, 1, '#8fc7ee'); },
  // the pointer as it crosses the screen in a minute
  slowmouse(th, x, t) { const { y } = th, px = x + 2 + Math.floor(t * 0.8) % 12; lrect(x, y, 18, 13, '#16304a'); lrect(x + 11, y + 8, 6, 3, '#5aa9ff'); for (let i = 0; i < 5; i++) lrect(px, y + 3 + i, i < 4 ? i + 1 : 2, 1, '#ffffff'); },
  // the film in portrait: hearts going up, the comments, or the rack in it
  reel(th, x, t) { const { y, list, rack } = th; lrect(x, y, 18, 13, '#14161b'); if (list) { for (let i = 0; i < 4; i++) { const r = (i * 4 - Math.floor(t * 3) % 4 + 4) % 16; if (r < 11) { lrect(x + 1, y + 1 + r, 2, 2, LEADS[(i + Math.floor(t)) % 6]); lrect(x + 4, y + 1 + r, 6 + (i * 5 + Math.floor(t)) % 7, 1, '#c9cfd6'); } } return; } lrect(x + (rack ? 2 : 5), y, rack ? 11 : 8, 13, rack ? '#4a5160' : '#f49ac8'); if (rack) { const k = Math.floor(t * 4) % 2; for (let i = 0; i < 4; i++) { lrect(x + 3, y + 2 + i * 3, 2, 1, '#8a929c'); lrect(x + 11, y + 2 + i * 3, 1, 1, blink(t + i, 2) ? '#5dff8a' : '#f2a23a'); } for (const dx of [5, 9]) { lrect(x + dx, y + 1, 1, 1, '#ffffff'); lrect(x + dx, y + 2, 1, 4, '#f0c39c'); } lrect(x + 6, y + 3, 3, 3, '#f0c39c'); lrect(x + 6, y + 2, 3, 1, '#6b3f24'); lrect(x + 5, y + 6, 5, 3, '#e8703a'); lrect(x + 5 + k, y + 9, 1, 3, '#23262d'); lrect(x + 8 + k, y + 9, 1, 3, '#23262d'); } else { lrect(x + 7, y + 3, 4, 3, '#f0c39c'); lrect(x + 7, y + 2, 4, 1, '#f2c230'); lrect(x + 6, y + 6, 6, 5, '#ffffff'); } for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; lrect(x + 14 + i % 2, y + 11 - Math.round(k * 10), 2, 2, '#ff5a8a'); } },
  // half a server room, out of focus, and a thumb
  thumbshot(th, x) { const { y } = th; lrect(x, y, 18, 13, '#5c6474'); for (let i = 0; i < 4; i++) { lrect(x + 1 + i * 3, y + 1 + i, 2, 11 - i, '#3a414c'); lrect(x + 1 + i * 3, y + 4 + i, 1, 1, '#5dff8a'); } lrect(x + 11, y + 3, 7, 10, '#f0c39c'); lrect(x + 10, y + 5, 1, 8, '#f0c39c'); lrect(x + 13, y + 3, 4, 3, '#f7dcc4'); },
  // a clock: how far `ahead` it is, or how it is set `back`
  wallhand(th, x, t, age) { const { y, ahead = 0, back = 0 } = th, a = (back ? back * (1 - share(age, 2)) : ahead) / 12 * Math.PI * 2 * 0.5; lrect(x, y, 18, 13, '#16304a'); for (let r = 0; r < 11; r++) { const w = [3, 7, 9, 9, 11, 11, 11, 9, 9, 7, 3][r]; lrect(x + 9 - Math.floor(w / 2), y + 1 + r, w, 1, '#f4f4ef'); } for (let i = 0; i < 5; i++) lrect(Math.round(x + 9 + Math.sin(a) * i), Math.round(y + 6 - Math.cos(a) * i), 1, 1, '#c0392b'); for (let i = 0; i < 4; i++) lrect(x + 9 + (i > 1 ? 1 : 0), y + 6 + i, 1, 1, INK); if (!back && blink(t, 1)) lrect(x + 16, y + 1, 1, 1, '#ff5a4a'); },
  // the seconds that a licence has left, on the front of the rack
  countdown(th, x, t, age) { const { y, from = 9, again } = th, left = Math.max(0, from - Math.floor(age)), n = again ? 9 - Math.floor(age) % 9 : left, seg = ['1110111', '0010010', '1011101', '1011011', '0111010', '1101011', '1101111', '1010010', '1111111', '1111011']; box(x, y, 22, 17, '#2a0d10'); const col = n < 4 && blink(t, 2) ? '#ffd75a' : '#ff5a4a', digit = (d, px) => [...seg[d]].forEach((on, i) => { if (+on) lrect(...[[px + 1, y + 3, 4, 1], [px, y + 4, 1, 4], [px + 5, y + 4, 1, 4], [px + 1, y + 8, 4, 1], [px, y + 9, 1, 4], [px + 5, y + 9, 1, 4], [px + 1, y + 13, 4, 1]][i], col); }); digit(0, x + 3); digit(n, x + 13); }
};
