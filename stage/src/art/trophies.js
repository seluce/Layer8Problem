import { hooks } from '../core/hooks.js';
import { INK } from './sprites.js';
import { lrect } from './furniture.js';

// What Müller has found stands where he works: the game's quest items, by
// their ids, which stay in the backpack once found (src/engine/engine_stage.js
// hands the stage what it holds, src/stage.js values). Each has a place of its own
// at his desk, the wall behind it and the window sill beside it, every one
// clear of everything a decision can leave there (tools/bench/desk.test.mjs).
// `wall` is drawn with the room, before anybody; the rest with the desk.
// x and y are the desk's (sim/state.js DESKS), so the bench can lay them out.
export const TROPHIES = {
  // Kevin's lucky RAM, on top of the monitor, where it makes the PC faster;
  // it goes with the monitor when that is taken away (render/marks.js PIECES)
  kevin_ram: {
    draw(x, y) {
      if (hooks.gonePieces?.().has('monitor')) return;
      lrect(x + 13, y - 38, 9, 4, INK); lrect(x + 14, y - 37, 7, 1, '#2f8a4a'); lrect(x + 14, y - 36, 7, 1, '#e0b84a');
      lrect(x + 15, y - 37, 2, 1, '#1d2a22'); lrect(x + 18, y - 37, 2, 1, '#1d2a22');
    },
  },
  // the golden stapler, on the radio, where the telephone leaves it room
  golden_stapler: {
    draw(x, y) { lrect(x + 35, y - 24, 6, 2, INK); lrect(x + 36, y - 24, 4, 1, '#f2c230'); },
  },
  // the death metal tape, in the radio's slot
  mixtape: {
    draw(x, y) { lrect(x + 39, y - 20, 2, 2, '#f2a23a'); },
  },
  // Rüdiger, framed
  cat_pic: {
    wall: true,
    draw(x, y) {
      lrect(x + 39, y - 49, 11, 10, INK); lrect(x + 40, y - 48, 9, 8, '#f4f4ef');
      lrect(x + 42, y - 45, 5, 3, '#e08a3a'); lrect(x + 42, y - 46, 1, 1, '#e08a3a'); lrect(x + 46, y - 46, 1, 1, '#e08a3a');
    },
  },
  // the new contract, in a gold frame above the monitor: black on white, sealed
  contract: {
    wall: true,
    draw(x, y) {
      lrect(x + 11, y - 51, 10, 12, INK); lrect(x + 12, y - 50, 8, 10, '#c9a14a'); lrect(x + 13, y - 49, 6, 8, '#f4f4ef');
      lrect(x + 14, y - 48, 4, 1, '#8a8f99'); lrect(x + 14, y - 46, 4, 1, '#8a8f99'); lrect(x + 14, y - 44, 2, 1, '#8a8f99');
      lrect(x + 16, y - 44, 2, 2, '#d94141');
    },
  },
  // Egon's master key, on a nail
  master_key: {
    wall: true,
    draw(x, y) {
      lrect(x + 25, y - 50, 1, 1, '#4a4f5a');
      lrect(x + 23, y - 49, 5, 5, INK); lrect(x + 24, y - 48, 3, 3, '#e0b84a'); lrect(x + 25, y - 47, 1, 1, INK);
      lrect(x + 24, y - 44, 3, 7, INK); lrect(x + 25, y - 44, 1, 6, '#e0b84a');
      lrect(x + 27, y - 42, 1, 1, INK); lrect(x + 27, y - 40, 2, 2, INK); lrect(x + 26, y - 39, 2, 1, '#e0b84a');
    },
  },
  // the prince's letter, pinned up, the seal unbroken on the outside
  prince_letter: {
    wall: true,
    draw(x, y) {
      lrect(x + 29, y - 47, 8, 6, INK); lrect(x + 30, y - 46, 6, 4, '#f6e7d0');
      lrect(x + 30, y - 46, 1, 1, '#cdb48e'); lrect(x + 31, y - 45, 1, 1, '#cdb48e'); lrect(x + 34, y - 45, 1, 1, '#cdb48e'); lrect(x + 35, y - 46, 1, 1, '#cdb48e');
      lrect(x + 32, y - 44, 2, 2, '#c0392b'); lrect(x + 32, y - 48, 2, 1, '#d94141');
    },
  },
  // the thirty-year-old scotch, on the window sill, where everybody sees it
  scotch_bottle: {
    wall: true,
    draw(x, y) {
      lrect(x + 74, y - 50, 4, 8, INK); lrect(x + 75, y - 49, 2, 6, '#c8792a'); lrect(x + 75, y - 47, 2, 2, '#f4f4ef');
      lrect(x + 75, y - 53, 2, 3, INK); lrect(x + 75, y - 54, 2, 1, '#7a4a2a');
    },
  },
  // the company chronicle, lying on the sill beside it, spine out
  corp_chronicles: {
    wall: true,
    draw(x, y) { lrect(x + 80, y - 46, 10, 4, INK); lrect(x + 81, y - 45, 8, 2, '#6a2a1e'); lrect(x + 83, y - 45, 4, 1, '#d4a63a'); },
  },
};

/** The ones he has, on the wall (`wall`) or on the desk. */
export function drawTrophies(d, held, wall) {
  for (const [id, tr] of Object.entries(TROPHIES)) if (held[id] && !!tr.wall === wall) tr.draw(d.x, d.y);
}

// The mugs his laziness leaves on the desk (sim/bars.js), behind the
// keyboard and in front of the monitor, the handle out to the right and each
// in front of the last one's; the telephone begins at 26. Each gives way to what a decision has put where
// it stands (`yields`: the spots of art/things.js).
export const MUGS = [
  { dx: 9, body: '#f1f1ea', yields: ['keyboard'] },
  { dx: 14, body: '#3b82c4', yields: ['keyboard'] },
  { dx: 19, body: '#f2c230', yields: ['keyboard', 'monitor'] },
];
export function drawMug(x, y, m) {
  const L = x + m.dx, B = y - 17;
  lrect(L, B - 4, 5, 5, INK); lrect(L + 1, B - 3, 3, 3, m.body); lrect(L + 1, B - 3, 3, 1, '#6b4a32'); lrect(L + 5, B - 3, 1, 2, INK);
}
