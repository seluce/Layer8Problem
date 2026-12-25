import { ACT } from '../sim/acts.js';
import { INK } from './sprites.js';
import { lrect } from './furniture.js';

// What the favours and the open accounts bring along (src/staging/acts-favours.js),
// written from the game's data_favours.js: painters like those of
// art/effects.js, which takes them in. The chair and the stickers are drawn
// by the house too, for as long as they stand there (render/favours.js).
const since = th => ACT.t - th.born - (th.late || 0);
const RED = '#e0453a', WOOD = '#9a6a3a', PALE = '#c08a52';

/** A red sticker, three by three, a light point on it. */
export const sticker = (x, y) => { lrect(x, y, 3, 3, RED); lrect(x, y, 1, 1, '#ff9a8a'); };

/** The boss's chair: black leather, a high back, arm rests, on chrome; `x`
 *  is where whoever sits in it sits, facing right. */
export function leatherChair(x, y) {
  const L = '#2b2622', H = '#4a4038';
  lrect(x - 12, y - 34, 7, 25, INK); lrect(x - 11, y - 33, 5, 23, L); lrect(x - 11, y - 33, 5, 1, H); lrect(x - 11, y - 33, 1, 22, H);
  for (const dy of [29, 24, 19]) lrect(x - 9, y - dy, 1, 1, '#0e0c0b');
  lrect(x - 10, y - 12, 17, 4, INK); lrect(x - 9, y - 11, 15, 2, L); lrect(x - 9, y - 11, 15, 1, H);
  lrect(x - 7, y - 18, 11, 3, INK); lrect(x - 6, y - 17, 9, 1, PALE); lrect(x + 2, y - 15, 2, 3, INK);
  lrect(x - 2, y - 8, 2, 5, '#c9cfd6'); lrect(x - 9, y - 3, 16, 1, '#c9cfd6'); for (const dx of [-9, -2, 5]) lrect(x + dx, y - 2, 2, 2, INK);
}
/** The stickers on Müller's desk while Egon is taking stock, `x` and `y` the
 *  desk's: the monitor, the cup, the telephone, the desk itself. */
export const STICKERS = [[14, -33], [36, -20], [22, -14], [38, -9]];

export const FAVOUR_THINGS = {
  // the cupboard with the customers' presents: `opens` seconds in, both
  // doors swing out, and on every thing in it is what is left of somebody
  // else's logo
  giftcupboard(th, x) {
    const { y, opens = 0 } = th, open = since(th) >= opens, T = y - 60;
    lrect(x, T, 40, 60, INK); lrect(x + 1, T + 1, 38, 58, '#6b4a30');
    if (!open) {
      for (const dx of [1, 20]) { lrect(x + dx, T + 1, 19, 56, WOOD); lrect(x + dx + 2, T + 4, 15, 50, PALE); lrect(x + dx + 3, T + 5, 13, 48, WOOD); }
      lrect(x + 20, T + 1, 1, 56, INK); lrect(x + 17, T + 30, 2, 5, '#f2c230'); lrect(x + 22, T + 30, 2, 5, '#f2c230');
      return;
    }
    lrect(x + 1, T + 1, 38, 57, '#3a281c');
    for (const s of [15, 29, 43]) lrect(x + 1, T + s, 38, 2, PALE);
    // mugs, a bottle, a ball, an umbrella, a pen set, a box, a bear
    const mug = (dx, dy, c) => { lrect(x + dx, T + dy - 6, 6, 6, c); lrect(x + dx + 6, T + dy - 4, 1, 3, c); lrect(x + dx + 1, T + dy - 4, 3, 2, '#e9dcc0'); };
    mug(3, 15, '#3b82c4'); mug(11, 15, '#2f9e5b'); mug(19, 15, RED);
    lrect(x + 29, T + 5, 4, 10, '#6a2a1e'); lrect(x + 30, T + 3, 2, 2, '#c9a14a'); lrect(x + 29, T + 9, 4, 3, '#e9dcc0'); lrect(x + 35, T + 7, 3, 8, '#8fc7ee');
    lrect(x + 3, T + 21, 12, 8, '#f2c230'); lrect(x + 8, T + 21, 2, 8, RED); lrect(x + 4, T + 25, 3, 2, '#e9dcc0');
    lrect(x + 19, T + 23, 6, 6, '#f4f4ef'); lrect(x + 20, T + 24, 1, 1, '#8a929c'); lrect(x + 23, T + 26, 1, 1, '#8a929c'); lrect(x + 28, T + 20, 9, 9, '#2f5fa8'); lrect(x + 30, T + 23, 5, 2, '#e9dcc0');
    lrect(x + 4, T + 36, 7, 7, '#9a6a3a'); lrect(x + 4, T + 34, 2, 2, '#9a6a3a'); lrect(x + 9, T + 34, 2, 2, '#9a6a3a'); lrect(x + 6, T + 38, 1, 1, INK); lrect(x + 8, T + 38, 1, 1, INK);
    lrect(x + 15, T + 40, 20, 3, '#23262d'); lrect(x + 15, T + 39, 5, 1, '#c9a14a');
    for (let i = 0; i < 4; i++) { lrect(x + 3 + i * 9, T + 49, 7, 9, ['#c0577a', '#4a5160', '#2f9e5b', '#f2802b'][i]); lrect(x + 4 + i * 9, T + 52, 4, 2, '#e9dcc0'); }
    // the doors, seen on their edge
    for (const dx of [-6, 39]) { lrect(x + dx, T + 1, 7, 58, INK); lrect(x + dx + 1, T + 2, 5, 56, WOOD); lrect(x + dx + 2, T + 5, 3, 50, PALE); }
  },
  // Müller's backpack: standing, or `open` and leaning; with a sticker on it
  // `dot` seconds in
  backpack(th, x) {
    const { y, open, dot } = th, B = '#3f7fd0', D = '#2f5f9e';
    lrect(x + 3, y - 18, 6, 3, INK); lrect(x + 4, y - 17, 4, 1, D);
    lrect(x, y - 16, 13, 16, INK); lrect(x + 1, y - 15, 11, 14, B); lrect(x + 2, y - 7, 9, 5, D); lrect(x + 2, y - 7, 9, 1, '#6aa3ea');
    if (open) { lrect(x + 1, y - 17, 11, 5, INK); lrect(x + 2, y - 16, 9, 3, '#16243a'); lrect(x - 3, y - 17, 4, 7, INK); lrect(x - 2, y - 16, 2, 5, B); } else lrect(x + 1, y - 15, 11, 3, D);
    if (dot != null && since(th) >= dot) sticker(x + 8, y - 11);
  },
  // stickers put on one after the other: `at` lists [dx, dy, seconds]
  stickers(th, x) { for (const [dx, dy, s = 0] of th.at) if (since(th) >= s) sticker(x + dx, th.y + dy); },
  leatherchair(th, x) { leatherChair(x, th.y); },
  // the clubs on the passenger seat, belted in, over the car they ride in
  // (art/site.js car, 66 long, its nose to the right)
  beltedclubs(th, x) {
    const { y } = th;
    for (const [dx, up] of [[37, 33], [40, 35], [43, 32]]) { lrect(x + dx, y - up, 3, 3, INK); lrect(x + dx + 1, y - up + 1, 1, 1, '#c9cfd6'); }
    lrect(x + 37, y - 29, 8, 12, INK); lrect(x + 38, y - 28, 6, 11, '#2f6b45'); lrect(x + 38, y - 28, 1, 11, '#4a9063');
    for (let i = 0; i < 9; i++) lrect(x + 36 + i, y - 27 + i, 2, 1, '#e9ecef');
  },
  // what is told about Müller and a pot plant, over whoever tells it: each
  // time it is told it is bigger, and in the end it is a palm
  palmtalk(th, x) {
    const { y, every = 1.5 } = th, n = Math.min(3, Math.floor(since(th) / every)), h = 14 + n * 5, w = 18 + n * 3, l = x - Math.round(w / 2), T = y - h;
    lrect(l + 1, T, w - 2, h, INK); lrect(l, T + 1, w, h - 2, INK); lrect(l + 1, T + 1, w - 2, h - 2, '#fbfbf6'); lrect(x - 2, y, 4, 2, INK); lrect(x - 1, y - 1, 2, 2, '#fbfbf6');
    lrect(x - 3, y - 5, 6, 3, '#b5633a'); lrect(x - 3, y - 5, 6, 1, '#d68a5a');
    if (n < 3) { lrect(x - 1, y - 7 - n * 3, 1, 3 + n * 3, '#2f7a45'); lrect(x - 3 - n, y - 8 - n * 3, 3 + n, 2, '#5fb85a'); lrect(x, y - 9 - n * 3, 3 + n, 2, '#5fb85a'); return; }
    for (let i = 0; i < 9; i++) lrect(x - 1 + Math.round(Math.sin(i / 4)), y - 6 - i, 2, 1, i % 2 ? '#9a6a3a' : '#6b3f24');
    for (const [dx, dy, len] of [[-9, -17, 9], [1, -17, 9], [-7, -20, 7], [1, -20, 7], [-10, -14, 5], [6, -14, 5]]) lrect(x + dx, y + dy, len, 2, '#2f7a45');
    lrect(x - 1, y - 21, 3, 5, '#5fb85a'); lrect(x - 1, y - 14, 2, 2, '#6b3f24');
  },
};
