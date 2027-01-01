import { ACT } from '../sim/acts.js';
import { INK } from './sprites.js';
import { lrect } from './furniture.js';
import { INKS, PICS } from './pics.js';

// What the theme weeks bring into the house (src/staging/acts-visit.js,
// acts-audit.js, acts-move.js, acts-cuts.js): painters like those of
// art/effects.js, which takes them in. Some of it stands about for days as
// well (art/fixtures.js, traces/lines/days.js), so whatever moves goes by the
// clock it is handed and never by a die.
const since = th => ACT.t - (th.born ?? 0) - (th.late || 0);
/** A drawing of art/pics.js with its left edge on `x`, standing on `y`. */
const sheet = (rows, x, y, flip = false) => rows.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== '.') lrect(x + (flip ? row.length - 1 - c : c), y - rows.length + r, 1, 1, INKS[ch]); }));

const HEN = ['......RR..', '.....OWWO.', 'O...OWkWYY', 'OOOOOWWWR.', 'OWWwWWWWO.', 'OWwwwWWWO.', '.OWWWWWO..', '..OOOOO...'];
const HEN_DOWN = ['..........', '..........', 'O.........', 'OOOOOOO...', 'OWWwWWWOO.', 'OWwwwWWWWO', '.OWWWWOkWR', '..OOOOOOYY'];
const COCK = ['n.....RRR.', 'nn...OTTO.', 'NnO.OTkTYY', 'OnNOOTTTRR', 'ONNmTTTTO.', 'OmmmTTTTO.', '.OmmmmmO..', '..OOOOO...'];
/** One hen, standing or picking, on her two yellow legs. */
export function hen(x, y, { down = false, flip = false, cock = false, sits = false } = {}) {
  sheet(cock ? COCK : down ? HEN_DOWN : HEN, x, y - (sits ? 0 : 3), flip);
  if (!sits) for (const d of [3, 6]) { lrect(x + d, y - 3, 1, 3, '#e0a91a'); lrect(x + d - (flip ? 1 : 0), y - 1, 2, 1, '#e0a91a'); }
}
/** Where the `i`th hen of a flock (`n` of them over `w`) has got to: she goes to and fro. */
export const henAt = ({ y, n = 4, w = 60, sits }, x, t, i) => [x + (sits ? 0 : Math.round(i * w / n + Math.sin(t * 0.5 + i * 2) * 4)), y + i % 3 * 3];
const GNOME = ['...O....', '..ORO...', '..ORO...', '.ORRRO..', '.ORRRO.O', 'ORRRRROg', '.wSSSw.g', '.SkSkS.O', '.SSpSS.M', '.OWWWO.M', 'OddWddOM', 'OdddddSM', 'OYYYYYO.', 'ObbObbO.', 'ONNONNO.'];
/** The boss forty centimetres high, with a shovel. */
export const gnome = (x, y) => sheet(GNOME, x, y);
/** A packed carton: tape over the lid, a white label, a number or a word on it. */
export function carton(x, y, { w = 24, h = 18, open = false, label = null, wet = false } = {}) {
  lrect(x, y - h, w, h, INK); lrect(x + 1, y - h + 1, w - 2, h - 2, wet ? '#8f6236' : '#c08a52'); lrect(x + 1, y - h + 1, w - 2, 1, wet ? '#a8763f' : '#d9a25f');
  if (wet) for (let i = 1; i < w - 2; i += 3) lrect(x + i, y - 5 - i % 4, 3, 4 + i % 4, '#6f4a28');
  if (open) { lrect(x - 4, y - h - 1, 5, 3, INK); lrect(x - 3, y - h, 4, 1, '#d9a25f'); lrect(x + w - 1, y - h - 1, 5, 3, INK); lrect(x + w - 1, y - h, 4, 1, '#d9a25f'); lrect(x + 1, y - h, w - 2, 2, '#4a3420'); } else { lrect(x + (w >> 1) - 1, y - h + 1, 3, 6, '#e9dcc0'); }
  if (label) { const n = label.length * 4 + 3; lrect(x + ((w - n) >> 1), y - 9, n, 7, '#f4f4ef'); digits(label, x + ((w - n) >> 1) + 2, y - 8); }
}
const FONT = { 0: ['###', '#.#', '#.#', '#.#', '###'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['###', '..#', '.##', '..#', '###'], 4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '###', '#.#', '###'], 7: ['###', '..#', '.#.', '.#.', '.#.'], 8: ['###', '#.#', '###', '#.#', '###'], 9: ['###', '#.#', '###', '..#', '##.'], '?': ['##.', '..#', '.#.', '...', '.#.'], I: ['###', '.#.', '.#.', '.#.', '###'], T: ['###', '.#.', '.#.', '.#.', '.#.'] };
const digits = (s, x, y) => [...s].forEach((ch, i) => FONT[ch]?.forEach((row, r) => [...row].forEach((p, c) => { if (p === '#') lrect(x + i * 4 + c, y + r, 1, 1, '#8a272e'); })));

/** Gabi's pinball machine, its glass to the player; `t` runs its lamps. */
export function pinball(x, y, t, { off = false } = {}) {
  const lamp = i => (off ? '#5c6474' : (Math.floor(t * 3) + i) % 3 ? '#7a2a5a' : ['#f2c230', '#5dff8a', '#ff6a8a', '#8fe0ee'][i % 4]);
  lrect(x + 2, y - 44, 22, 18, INK); lrect(x + 3, y - 43, 20, 16, '#5a2f8a'); lrect(x + 5, y - 41, 16, 6, '#23262d');
  for (let i = 0; i < 4; i++) lrect(x + 6 + i * 4, y - 40, 3, 4, off ? '#3a3f48' : '#ff8a3a'); for (let i = 0; i < 6; i++) lrect(x + 4 + i * 3, y - 33 + i % 2 * 2, 2, 2, lamp(i));
  lrect(x, y - 26, 26, 11, INK); lrect(x + 1, y - 25, 24, 8, '#1f3f7a'); lrect(x + 1, y - 17, 24, 1, '#c9cfd6');
  for (let i = 0; i < 5; i++) lrect(x + 3 + i * 5, y - 23 + i * 3 % 4, 2, 2, lamp(i + 2)); if (!off) lrect(x + 3 + Math.round((Math.sin(t * 3.1) * 0.5 + 0.5) * 18), y - 24 + Math.round((Math.sin(t * 4.3) * 0.5 + 0.5) * 5), 2, 2, '#ffffff');
  lrect(x - 2, y - 21, 3, 3, '#e0453a'); lrect(x + 25, y - 21, 3, 3, '#e0453a'); for (const d of [2, 22]) lrect(x + d, y - 15, 2, 15, INK);
}
/** The palm: a trunk of rings in a pot, and as many leaves as it has room for. */
export function palm(x, y, tall = 34, t = 0) {
  lrect(x - 6, y - 8, 13, 8, INK); lrect(x - 5, y - 7, 11, 6, '#c2621a'); lrect(x - 5, y - 7, 11, 1, '#e08a45');
  for (let i = 0; i < tall - 8; i += 3) { const b = Math.round(Math.sin(i / 9) * 1.4); lrect(x - 1 + b, y - 11 - i, 4, 3, INK); lrect(x + b, y - 11 - i, 2, 2, i % 2 ? '#8a5a36' : '#a9743f'); }
  const top = y - tall - 1, sway = Math.round(Math.sin(t * 0.9));
  for (const [s, len, drop] of [[-1, 15, 0.5], [1, 15, 0.5], [-1, 12, 0.05], [1, 12, 0.05], [-1, 8, 1.15], [1, 8, 1.15]]) for (let i = 0; i < len; i++) { const yy = top - 4 + Math.round(i * i / len * (0.35 + drop) - i * 0.55) + (i > 7 ? sway : 0); lrect(x + 1 + s * i, yy, 2, 3, INK); lrect(x + 1 + s * i, yy, 2, 2, i % 3 ? '#3f9a63' : '#276749'); }
}

export const THEME_THINGS = {
  // ---------- the visit ----------
  // what she knits, hanging from her needles to the floor and on across it; it grows
  longknit(th, x, t) {
    const { y, len = 40, from = 14 } = th, n = Math.min(len, from + since(th) * 2.4);
    for (let i = 0; i < n; i++) { const down = Math.min(i, 11), along = Math.max(0, i - 11); lrect(x + along * (th.dir ?? 1), y - 11 + down, along ? 1 : 5, along ? 4 : 1, i % 6 < 3 ? '#2f5fa8' : '#5aa9ff'); if (along) lrect(x + along * (th.dir ?? 1), y + 4 - 1, 1, 1, INK); }
  },
  // the folding rule opened out, `len` wide, its joints dark
  foldrule(th, x) { const { y, len = 40, up } = th; for (let i = 0; i < len; i++) { const a = up ? 0 : i, b = up ? i : 0; lrect(x + a - (up ? 1 : 0), y - b - (up ? 0 : 1), up ? 3 : 1, up ? 1 : 3, INK); lrect(x + a, y - b, 1, 1, i % 8 === 0 ? '#8a3a1c' : '#f2c230'); } },

  // ---------- the audit ----------
  // Egon's hens, `n` of them over `w`; `cock`: one of the seven is none
  hens(th, x, t) {
    const { n = 4, cock, sits, hop } = th;
    for (let i = 0; i < n; i++) { const up = hop?.i === i ? hop.up : 0, [hx, hy] = henAt(th, x, t, i); hen(hx, hy - up, { down: !sits && !up && Math.floor(t * 1.7 + i * 1.3) % 3 === 0, flip: (i * 7 + Math.floor(t * 0.23 + i)) % 2 === 1, cock: cock && i === n - 1, sits }); }
  },
  // sand, as much of it as `w` holds, and a deckchair's worth more in the middle
  sandheap(th, x) { const { y, w = 40, h = 5 } = th; for (let i = 0; i < w; i++) { const up = Math.max(1, Math.round(h * Math.sin(Math.PI * (i + 0.5) / w) + (i * 7 % 3) * 0.6)); lrect(x + i, y - up, 1, up, i * 5 % 7 ? '#e3c98a' : '#c9ab66'); if (up > 2) lrect(x + i, y - up, 1, 1, '#f2dfae'); } },
  pinball(th, x, t) {
    const { y, tarp } = th; pinball(x, y, t, th);
    if (tarp) { lrect(x - 3, y - 47, 32, 22, INK); lrect(x - 2, y - 46, 30, 20, '#4f7a52'); for (let i = 0; i < 4; i++) lrect(x + 2 + i * 7, y - 45, 1, 18, '#3f6342'); if (Math.floor(t * 3) % 3) lrect(x, y - 26, 26, 1, '#f2c230'); }
  },
  // Kevin's pool, four people wide, warm from rack 5; `empty`, `whale`
  whirlpool(th, x, t) {
    const { y, empty, whale } = th;
    lrect(x + 2, y - 15, 46, 15, INK); lrect(x, y - 13, 50, 11, INK); lrect(x + 1, y - 12, 48, 9, '#3f7fd0'); for (let i = 0; i < 6; i++) lrect(x + 3 + i * 8, y - 12, 1, 9, '#2f5fa8'); lrect(x + 1, y - 12, 48, 2, '#8fc7ee');
    lrect(x + 4, y - 17, 42, 4, INK); lrect(x + 5, y - 16, 40, 3, empty ? '#2c4a7a' : '#8fe0ee');
    if (!empty) for (let i = 0; i < 9; i++) { const k = (t * 1.3 + i * 0.37) % 1; lrect(x + 7 + i * 13 % 36, y - 16 - Math.round(k * 3), 2, 2, `rgba(255,255,255,${(0.9 * (1 - k)).toFixed(2)})`); }
    if (whale && !empty) { const b = Math.round(Math.sin(t * 2)); sheet(['..OO...O.O', '.ObbO..ObO', 'ObkbbOObbO', 'ObbbbbbbO.', '.OOOOOOO..'], x + 24, y - 15 + b); }
  },
  // sixty of the boss, `n` to a row and `rows` deep
  gnomes(th, x) { const { y, n = 6, rows = 1, step = 10, hop } = th; for (let r = rows - 1; r >= 0; r--) for (let i = 0; i < n; i++) gnome(x + i * step + r % 2 * 4, y - r * 6 - (hop?.i === r * n + i ? hop.up : 0)); },

  // ---------- the move ----------
  // a carton of the move: `label` its number, `opens` so many seconds in;
  // `hops`: something in it does
  movebox(th, x, t) {
    const { y, opens = Infinity, hops, inside } = th, open = since(th) >= opens, up = hops && t * 0.8 % 1 < 0.3 ? Math.round(Math.abs(Math.sin(t * 24)) * 2) : 0;
    carton(x, y - up, { ...th, open });
    if (open && inside && PICS[inside]) sheet(PICS[inside], x + Math.round(((th.w ?? 24) - PICS[inside][0].length) / 2), y - (th.h ?? 18) + 1 - up);
    // a parking ticket; a note, and nobody admits to it
    if (th.fined) { lrect(x + 13, y - 19 - up, 8, 9, INK); lrect(x + 14, y - 18 - up, 6, 7, '#ffffff'); lrect(x + 14, y - 18 - up, 6, 2, '#c0392b'); lrect(x + 15, y - 14 - up, 4, 1, '#8a929c'); }
    if (th.noted) { lrect(x + 2, y - 16 - up, 8, 7, '#ffe14a'); lrect(x + 3, y - 14 - up, 5, 1, '#8a6d12'); lrect(x + 3, y - 12 - up, 3, 1, '#8a6d12'); }
  },
  // a piece of the red carpet, hardly a step long
  shortcarpet(th, x) {
    const { y } = th; lrect(x + 1, y, 26, 8, '#6e141c'); lrect(x, y + 1, 28, 6, '#6e141c'); lrect(x + 1, y + 1, 26, 6, '#b3202c'); lrect(x + 1, y + 1, 26, 1, '#cf3a44');
    for (const e of [x + 3, x + 24]) lrect(e, y + 1, 1, 6, '#e0b040');
  },
  // folders lying on each other in `piles` of so many, no two edges in line
  folderpile(th, x0) {
    const { y, piles } = th;
    for (const [j, n] of piles.entries()) for (let i = 0; i < n; i++) { const x = x0 + j * 12, k = i * 3 + x, dx = [0, 1, 0, 2, 1, 0, 1][k % 7], yy = y - (i + 1) * 4; lrect(x + dx, yy, 10, 5, INK); lrect(x + dx + 1, yy + 1, 8, 3, ['#3f6fb0', '#c0392b', '#4f8a5a', '#d9a23a', '#6b5a8a'][k % 5]); lrect(x + dx + 2, yy + 1, 2, 3, '#f4f4ef'); }
  },
  // straw, a bulb, 37.5 degrees; `hatched`: something in it says so
  warmbox(th, x, t) {
    const { y, hatched = Infinity } = th; carton(x, y, { open: true });
    for (let i = 0; i < 20; i++) lrect(x + 2 + i, y - 19 - (i * 5 % 4), 1, 3 + i % 2, i % 3 ? '#e0c36a' : '#b98a1c'); lrect(x + 11, y - 31, 1, 6, INK); lrect(x + 9, y - 26, 5, 5, '#ffe9a8'); lrect(x + 10, y - 25, 3, 3, '#ffffff');
    lrect(x + 2, y - 28, 20, 9, `rgba(255,214,120,${(0.16 + Math.sin(t * 1.3) * 0.05).toFixed(2)})`);
    if (since(th) >= hatched) { const b = Math.floor(t * 5) % 2; sheet(['.YYY.', 'YkYYY', 'YYYTT', '.YYY.'], x + 15, y - 19 - b); }
  },
  // alarm clocks, `n` of them, each set to another time; `rings`: one after the other
  clocks(th, x, t) {
    const { y, n = 5, step = 9, rings } = th;
    for (let i = 0; i < n; i++) {
      const on = rings && Math.floor(t * 0.7) % n === i, j = on && Math.sin(t * 50) > 0 ? 1 : 0, px = x + i * step + j;
      lrect(px + 1, y - 10, 2, 2, '#b98a1c'); lrect(px + 5, y - 10, 2, 2, '#b98a1c'); lrect(px, y - 8, 8, 8, INK); lrect(px + 1, y - 7, 6, 6, ['#e0453a', '#5fb85a', '#5aa9ff', '#f2c230', '#f49ac8', '#9b6ad0', '#8a929c'][i % 7]); lrect(px + 2, y - 6, 4, 4, '#fbfbf6');
      lrect(px + 3 + i % 2, y - 5 - i % 2, 1, 2, INK); lrect(px + 3, y - 4, 2, 1, INK); if (on) for (const s of [-2, 9]) lrect(px + s, y - 9, 1, 4, '#f2c230');
    }
  },
  // the fish on his board: tail and mouth in time while he sings
  singfish(th, x, t) {
    const { y, quiet } = th, open = !quiet && Math.floor(t * 4) % 2, tail = quiet ? 0 : Math.round(Math.sin(t * 8) * 2);
    lrect(x, y - 13, 30, 13, INK); lrect(x + 1, y - 12, 28, 11, '#8a5a36'); lrect(x + 1, y - 12, 28, 1, '#a9743f');
    lrect(x + 7, y - 10, 15, 7, INK); lrect(x + 8, y - 9, 13, 5, '#4f8a6a'); lrect(x + 8, y - 6, 13, 2, '#c9d6b0'); lrect(x + 21, y - 8 - tail, 4, 3, INK); lrect(x + 21, y - 5 - tail, 4, 3, '#4f8a6a'); lrect(x + 10, y - 8, 1, 1, '#ffffff');
    lrect(x + 4, y - 9, 4, 2, INK); lrect(x + 4, y - 5 + (open ? 1 : 0), 4, 2, INK); if (open) lrect(x + 5, y - 7, 3, 3, '#c0577a');
  },
  // the mirror with its lamps, on a table or a wall
  bulbmirror(th, x, t) {
    const { y } = th; lrect(x, y - 22, 18, 20, INK); lrect(x + 1, y - 21, 16, 18, '#e9ecef'); lrect(x + 3, y - 19, 12, 14, '#8fb3c8'); lrect(x + 5, y - 17, 3, 9, '#cfe3f0'); lrect(x + 5, y - 2, 8, 2, INK);
    for (let i = 0; i < 4; i++) for (const d of [1, 15]) { const on = (i + d + Math.floor(t * 0.8)) % 7; lrect(x + d, y - 20 + i * 5, 2, 2, on ? '#fff2b0' : '#c9a227'); }
  },
  // the cartons out of the carton, each half a hand smaller, `one` after the other
  nestedboxes(th, x) { const n = Math.min(8, 1 + Math.floor(since(th) * (th.pace ?? 1.6))); let px = x; for (let i = 0; i < n; i++) { const w = 24 - i * 3, h = 18 - i * 2; carton(px, th.y, { w, h, open: i < 7, label: null }); px += w + 3; } },
  // carton 17 under its labels: one more every `every` seconds, and as much bigger
  relabelled(th, x) { const n = Math.min(4, Math.floor(since(th) / (th.every ?? 1.6))), w = 24 + n * 3, h = 18 + n * 2; carton(x, th.y, { w, h, label: n < 4 ? null : 'IT' }); for (let i = 0; i < Math.min(n + 1, 4) && n < 4; i++) { lrect(x + 3 + i * 4, th.y - h + 5 + i * 2, 12, 6, INK); lrect(x + 4 + i * 4, th.y - h + 6 + i * 2, 10, 4, ['#f4f4ef', '#f6e27a', '#cfe3f2', '#f7c6df'][i]); lrect(x + 5 + i * 4, th.y - h + 8 + i * 2, 7, 1, '#5c6474'); } },
  // bricks going up before it, a row at a time
  brickwall(th, x) { const { y, w = 40, rows = 8, pace = 1 } = th, n = Math.min(rows, 1 + Math.floor(since(th) * pace)); for (let r = 0; r < n; r++) for (let i = 0; i * 10 < w; i++) { const px = x + i * 10 - (r % 2 ? 4 : 0); lrect(Math.max(x, px), y - 5 - r * 5, 9, 4, (i + r) % 3 ? '#a8553a' : '#b8674a'); } if (n) lrect(x - 1, y - n * 5 - 1, w + 3, 1, '#c9cfd6'); },

  // ---------- the savings ----------
  palm(th, x, t) { palm(x, th.y, th.tall ?? 34, t); if (th.sign) { lrect(x - 9, th.y - 6, 9, 6, INK); lrect(x - 8, th.y - 5, 7, 4, '#f4f4ef'); lrect(x - 7, th.y - 4, 5, 1, '#8a272e'); } },
  // the machine he hung beside the lift, a slot and a red light; coins go in
  coinbox(th, x, t) { const { y } = th; lrect(x, y - 16, 11, 16, INK); lrect(x + 1, y - 15, 9, 14, '#c9a227'); lrect(x + 3, y - 12, 5, 1, INK); lrect(x + 2, y - 8, 7, 5, '#23262d'); lrect(x + 3, y - 7, 5, 1, Math.floor(t * 2) % 2 ? '#5dff8a' : '#2f7a45'); },
  // strokes on the list by the water, more and more of them
  strokelist(th, x) { const { y } = th, n = Math.min(24, Math.floor(6 + since(th) * 3)); lrect(x, y - 20, 16, 20, INK); lrect(x + 1, y - 19, 14, 18, '#fbfbf6'); for (let r = 0; r < 4; r++) lrect(x + 2, y - 14 + r * 4, 3, 1, '#8a929c'); for (let i = 0; i < n; i++) { const r = i % 3 ? 1 : i % 4; lrect(x + 6 + (i * 5 % 8), y - 16 + r * 4, 1, 3, '#8a272e'); } },
  // the robot that goes against every door; whoever it meets, it turns round
  norbert(th, x0, t) {
    const { y, path } = th; let x = x0;
    // along `path`, twenty pixels a second, and half a second of thought at every wall
    if (path) { let s = since(th); for (let i = 1; i < path.length; i++) { const d = path[i] - path[i - 1], n = Math.abs(d) / 20; x = path[i]; if (s < n) { x = Math.round(path[i - 1] + d * s / n); break; } s -= n; if (s < 0.5) { x += Math.sin(s * 40) > 0 ? 1 : 0; break; } s -= 0.5; } }
    lrect(x, y - 5, 16, 5, INK); lrect(x + 1, y - 4, 14, 3, '#3a414c'); lrect(x + 2, y - 5, 12, 1, '#8a929c'); lrect(x + 7, y - 7, 3, 2, INK); lrect(x + 8, y - 7, 1, 1, Math.floor(t * 3) % 2 ? '#5dff8a' : '#2f7a45');
  },
};
