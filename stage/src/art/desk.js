import { INK, SHEETS, lx, sheetOf } from './sprites.js';
import { lrect } from './furniture.js';
import { text3 } from './rooms.js';

// What a day leaves on a desk, as it is drawn (sim/desk.js says how much of
// it, render/desk.js where): small and pale, so that it is found and not
// looked past to see the people. Notes and paper carry no contour, like
// everything that lies or hangs flat.

/** A small sheet put down whole. */
function put(g, pal, x, y) {
  if (SHEETS.kept) { lx.drawImage(sheetOf(g, pal, false), x, y); return; }
  g.forEach((row, r) => [...row].forEach((ch, i) => { if (pal[ch]) lrect(x + i, y + r, 1, 1, pal[ch]); }));
}

// ---------- the notes ----------
/** Paper, its writing, and the corner that has come off. */
const note = (c, s, i) => ({ y: c, s, i });
export const NOTE_COLOURS = { yellow: note('#efdc86', '#cdb65c', '#a08f4c'), pink: note('#e6a9b8', '#c3808f', '#965b6c'), blue: note('#abcbdf', '#83a7bf', '#587a92'), old: note('#d9cda0', '#b9ab7c', '#a3976f') };
const NOTE = [['yyyy', 'yiiy', 'yyyy', 'yyss'], ['yyyy', 'yiiy', 'yiyy', 'ssyy'], ['yyyy', 'yyiy', 'yiiy', 'yyys']];
/** Where they hang, off Müller's desk (sim/state.js DESKS), in the order they
 *  are stuck on: close round the monitor's frame, and below Egon's key
 *  (art/trophies.js), which hangs on the wall behind it. */
export const NOTE_SPOTS = [
  { dx: 32, dy: -34, c: 'yellow', g: 0 }, { dx: 10, dy: -33, c: 'yellow', g: 1 }, { dx: 24, dy: -37, c: 'yellow', g: 2 },
  { dx: 32, dy: -28, c: 'pink', g: 1 }, { dx: 10, dy: -27, c: 'blue', g: 0 }, { dx: 29, dy: -37, c: 'yellow', g: 1 }
];
/** The one that has hung there since 2022, under the screen (mood_normal_11). */
export const OLD_NOTE = { dx: 14, dy: -20, c: 'old', g: 2 };
export function drawNote({ c, g }, x, y) { put(NOTE[g], NOTE_COLOURS[c], x, y); }

// ---------- the pad and its rings ----------
/** The sheet on the edge of his desk, and where a cup has stood on it. */
export const PAD = { dx: 14, dy: -14, w: 19, h: 8 };
const RING = [['.rrr.', 'r...r', 'r...r', 'r...r', '.rrr.'], ['.rrr.', 'r...r', 'r....', 'r...r', '.rrr.'], ['.rr..', 'r...r', 'r...r', '....r', '.rrr.']];
const RINGS = [{ dx: 5, dy: 1, g: 0, pal: { r: '#c8a583' } }, { dx: 13, dy: 2, g: 2, pal: { r: '#d0b08e' } }, { dx: 9, dy: 1, g: 1, pal: { r: '#dcc6ae' } }];
export function drawPad(x, y, rings) {
  const { dx, dy, w, h } = PAD, L = x + dx, T = y + dy;
  lrect(L, T, w, h, '#e6e6de'); lrect(L, T + h - 1, w, 1, '#bfc3c0'); lrect(L + w - 1, T + 1, 1, h - 1, '#cfd2cd');
  for (let i = 0; i < 3; i++) lrect(L + 1, T + 1 + i * 2, 3, 1, '#bcc4c8');
  for (const r of RINGS.slice(0, rings).reverse()) put(RING[r.g], r.pal, L + r.dx, T + r.dy);
}
/** A ring alone, on a paper that once lay under his cup. */
export const RING_PALE = { r: 'rgba(168,115,63,0.5)' };
export function drawRing(x, y, g = 1) { put(RING[g], RING_PALE, x, y); }

// ---------- the baskets ----------
/** What lies in them, light and shade. */
export const SCRAPS = { paper: ['#dfe2e0', '#aeb5ba'], note: ['#e2d189', '#b8a35c'], pink: ['#d9a3b2', '#ad7586'], blue: ['#a5bfd1', '#7591a6'], can: ['#79ad7c', '#4b7d54'], brown: ['#ab8d69', '#7d6344'] };
export const RIMS = { grey: '#a9b1ba', green: '#7f9f8a' };
/** The size of one, and how finely the picture follows what is in it. */
export const BASKET = { small: { w: 9, h: 8 }, wide: { w: 11, h: 10 } }, LEVELS = 7;
const PALS = Object.fromEntries(Object.entries(RIMS).map(([k, rim]) => [k, Object.fromEntries([['O', INK], ['m', rim], ['z', '#39404f'], ['l', '#4c5463'], ...Object.entries(SCRAPS).flatMap(([n, [a, b]], i) => [[String(i), a], ['abcdef'[i], b]])])]));
const KINDS = Object.keys(SCRAPS), light = k => String(KINDS.indexOf(k)), shade = k => 'abcdef'[KINDS.indexOf(k)];
const drawn = new Map();
/** Its rows at a level of 0 to LEVELS: two more on top, for what stands over the rim. */
function rows(fill, level, { w, h }) {
  const key = `${fill}|${level}|${w}`, had = drawn.get(key);
  if (had) return had;
  const inner = h - 2, full = Math.round(inner * Math.min(1, level / (LEVELS - 1))), g = [];
  const at = (i, j) => fill[(Math.floor(i / 3) + Math.floor(j / 3) * 2) % fill.length];
  // over the rim: one scrap from the last level but one, two at the last
  const top = [[...'.'.repeat(w)], [...'.'.repeat(w)]], over = [[2, 0], [w - 5, 1]].slice(0, Math.max(0, level - LEVELS + 2));
  for (const [x, n] of over) { const k = fill[n % fill.length]; for (let i = 0; i < 3; i++) top[1][x + i] = i === 2 ? shade(k) : light(k); top[0][x + (n ? 1 : 0)] = light(k); top[0][x + 1] = light(k); }
  g.push(top[0].join(''), top[1].join(''), 'm'.repeat(w));
  for (let r = 0; r < inner; r++) {
    const j = inner - 1 - r;   // from the bottom up
    let row = 'O';
    for (let i = 0; i < w - 2; i++) {
      const wire = i % 3 === 1;
      row += j >= full ? (wire ? 'l' : 'z') : wire || j % 3 === 0 ? shade(at(i, j)) : light(at(i, j));
    }
    g.push(`${row}O`);
  }
  g.push(`.${'O'.repeat(w - 2)}.`);
  drawn.set(key, g);
  return g;
}
/** One standing with its middle at x and its foot at y. */
export function drawBasket(x, y, fill, level, { wide = false, rim = 'grey' } = {}) {
  const size = wide ? BASKET.wide : BASKET.small;
  put(rows(fill, level, size), PALS[rim], x - (size.w - 1) / 2, y - size.h - 2);
}
const BALL = [['ppp', 'pps', '.ss'], ['.pp', 'pps', 'pss']];
const BALL_PAL = Object.fromEntries(Object.entries(SCRAPS).map(([k, [p, s]]) => [k, { p, s }]));
/** A crumpled one, its middle at x, its foot at y; `lies` with its shadow. */
export function drawBall(x, y, kind, lies = false, turn = 0) {
  if (lies) lrect(x - 1, y, 3, 1, 'rgba(20,24,36,0.3)');
  put(BALL[turn % 2], BALL_PAL[kind], x - 1, y - 3);
}

// ---------- the count ----------
/** Kevin against Müller on the whiteboard, in its free line. The letters are
 *  the same in both languages. */
export const TALLY = { x: 539, y: 74, ink: { kevin: '#5b8cbf', mueller: '#cf7a74' } };
export function drawTally(kevin, mueller) {
  let x = TALLY.x;
  for (const [ch, n, col] of [['K', kevin, TALLY.ink.kevin], ['M', mueller, TALLY.ink.mueller]]) {
    if (!kevin && !mueller) return;
    x = text3(lx, ch, x, TALLY.y, col) + 1;
    for (let i = 0; i < Math.min(4, n); i++) lrect(x + i * 2, TALLY.y, 1, 5, col);
    if (n > 4) for (let i = 0; i < 9; i++) lrect(x - 1 + i, TALLY.y + 3 - Math.floor(i / 3), 1, 1, col);
    x = TALLY.x + 22;
  }
}
