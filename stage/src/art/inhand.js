import { INK, grid, put } from './sprites.js';

// What Müller holds while he uses an item of the backpack (sim/items.js), in
// the states the using leaves it in: the stress ball squeezed flat, the
// doughnut and the roll bitten, the chocolate broken off, the can crushed,
// the doll without its pin and with an arm twisted. The whole ones are
// art/figures.js's (`prop`), drawn the same way: the hand at hx, hy.

const FOOD = { O: INK, P: '#f49ac8', D: '#c08a52', T: '#d9a25f', L: '#5fb85a', B: '#c08a52', C: '#6b3f24', F: '#b8c2ca' };
const DONUT_1 = [
  'OOOO..',
  'OPPPOO',
  'OPDDPO',
  'OPDDPO',
  'OPPPPO',
  'OOOOOO'
];
const DONUT_2 = [
  'OOO...',
  'OPPO..',
  'OPDPOO',
  'OPPPPO',
  'OOOOOO'
];
const BREAD_1 = [
  'OOOOOO..',
  'OTTTTTO.',
  'OLLLLLLO',
  'OBBBBBBO',
  'OBBBBBBO',
  'OOOOOOOO'
];
const BREAD_2 = [
  'OOOO.',
  'OTTTO',
  'OLLLO',
  'OBBBO',
  'OOOOO'
];
// the bar as art/figures.js draws it, foil on the left, a row shorter each time
const CHOC_1 = [
  'OOOOOO',
  'OFFCCO',
  'OFFCCO',
  'OFFCCO',
  'OOOOOO'
];
const CHOC_2 = [
  'OOOOO',
  'OFFCO',
  'OFFCO',
  'OFFCO',
  'OOOOO'
];

export const IN_HAND = {
  // squeezed: wider and flat, the shine gone to one side
  ballflat(hx, hy) { put(hx, hy - 2, 6, 4, INK); put(hx + 1, hy - 1, 4, 2, '#e0453a'); put(hx + 2, hy - 1, 1, 1, '#f5a195'); },
  donut1(hx, hy) { grid(DONUT_1, FOOD, hx, hy - 4); },
  donut2(hx, hy) { grid(DONUT_2, FOOD, hx, hy - 3); },
  bread1(hx, hy) { grid(BREAD_1, FOOD, hx, hy - 4); },
  bread2(hx, hy) { grid(BREAD_2, FOOD, hx, hy - 3); },
  choc1(hx, hy) { grid(CHOC_1, FOOD, hx, hy - 4); },
  choc2(hx, hy) { grid(CHOC_2, FOOD, hx, hy - 3); },
  // trodden flat in the fist: squat, its green in a zigzag
  canflat(hx, hy) { put(hx + 1, hy - 1, 5, 3, INK); put(hx + 2, hy, 1, 1, '#5fd35f'); put(hx + 4, hy, 1, 1, '#5fd35f'); put(hx + 3, hy - 1, 1, 1, '#c9cfd6'); },
  // the doll before the pin goes in, with the pin in its head after, and
  // with its arm wrung upwards
  dollbare(hx, hy) { put(hx, hy - 7, 5, 10, INK); put(hx + 1, hy - 6, 3, 3, '#c9a27a'); put(hx + 1, hy - 3, 3, 5, '#8a5a3a'); },
  dollpin(hx, hy) { IN_HAND.dollbare(hx, hy); pin(hx + 2, hy - 11); },
  dolltwist(hx, hy) { IN_HAND.dollbare(hx, hy); put(hx - 2, hy - 8, 3, 5, INK); put(hx - 1, hy - 7, 1, 3, '#8a5a3a'); },

  // ---------- what the favours are told with (staging/acts-favours.js) ----------
  // the quarrel on a slip of paper, and the paper on fire
  burning(hx, hy) { put(hx, hy - 6, 6, 8, INK); put(hx + 1, hy - 4, 4, 5, '#e9e4d6'); put(hx + 1, hy - 7, 4, 4, '#f2802b'); put(hx + 2, hy - 10, 2, 5, '#ffd75a'); put(hx + 1, hy - 9, 1, 2, '#e0452a'); put(hx + 4, hy - 8, 1, 2, '#e0452a'); },
  // a garden, and nothing in it
  photo(hx, hy) { put(hx, hy - 6, 9, 8, INK); put(hx + 1, hy - 5, 7, 6, '#fbfbf6'); put(hx + 2, hy - 4, 5, 2, '#8fc7ee'); put(hx + 2, hy - 2, 5, 2, '#5fb85a'); },
  teddy(hx, hy) { const B = '#a9743f'; put(hx, hy - 7, 8, 11, INK); put(hx + 1, hy - 6, 2, 1, B); put(hx + 5, hy - 6, 2, 1, B); put(hx + 1, hy - 5, 6, 4, B); put(hx + 2, hy - 4, 1, 1, INK); put(hx + 5, hy - 4, 1, 1, INK); put(hx + 3, hy - 3, 2, 1, '#e9dcc0'); put(hx + 1, hy, 6, 3, B); put(hx + 3, hy, 2, 2, '#d9b27a'); put(hx + 3, hy - 1, 2, 1, '#e0453a'); },
  redcable(hx, hy) { plug(hx, hy, '#e0453a'); },
  greycable(hx, hy) { plug(hx, hy, '#9aa3ad'); },
  // Frau Elster's own, folded
  spectacles(hx, hy) { put(hx + 1, hy - 4, 4, 4, INK); put(hx + 2, hy - 3, 2, 2, '#cfe9f7'); put(hx + 6, hy - 4, 4, 4, INK); put(hx + 7, hy - 3, 2, 2, '#cfe9f7'); put(hx + 5, hy - 3, 1, 1, INK); },
  cactus(hx, hy) { put(hx + 1, hy - 1, 6, 4, INK); put(hx + 2, hy, 4, 2, '#b5633a'); put(hx + 2, hy - 9, 4, 8, INK); put(hx + 3, hy - 8, 2, 7, '#5fb85a'); put(hx, hy - 6, 3, 3, INK); put(hx + 1, hy - 5, 2, 1, '#5fb85a'); put(hx + 3, hy - 9, 1, 1, '#f49ac8'); }
};
/** A cable's end, held into a camera. */
function plug(hx, hy, c) { put(hx, hy - 6, 6, 6, INK); put(hx + 1, hy - 5, 4, 4, c); put(hx + 2, hy - 4, 2, 2, '#fbfbf6'); put(hx + 2, hy, 2, 7, INK); put(hx + 2, hy, 1, 7, c); put(hx - 1, hy + 6, 3, 2, c); }

/** The pin of the voodoo doll, its head at x, y: a red bead on a steel shaft. */
export function pin(x, y) { put(x, y, 2, 2, '#e0453a'); put(x + 1, y + 2, 1, 5, '#c9cfd6'); }
