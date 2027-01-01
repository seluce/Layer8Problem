import { INK, grid, put } from './sprites.js';
import { INKS, PICS } from './pics.js';

// What Müller holds while he uses an item of the backpack (sim/items.js), in
// the states the using leaves it in: the stress ball squeezed flat, the
// doughnut and the roll bitten, the chocolate broken off, the can crushed,
// the doll without its pin and with an arm twisted. The whole ones are
// art/figures.js's (`prop`), drawn the same way: the hand at hx, hy.

const FOOD = { O: INK, P: '#f49ac8', D: '#c08a52', T: '#d9a25f', L: '#5fb85a', B: '#c08a52', C: '#6b3f24', F: '#b8c2ca' };
const CAKE = { O: INK, W: '#f4f4ef', G: '#8fcf7a', c: '#f4efe1', C: '#8a5a3a', R: '#e0453a' };
const SLICE = ['....OOOOO..', '..OOGGGGRO.', '.OGGGGGGGO.', '.OccccccCO.', '.OCCCCCCCO.', '.OccccccCO.', 'OWWWWWWWWWO', '.OOOOOOOOO.'];
const SLICE_LEFT = ['...........', '......OOOO.', '.....OGGRO.', '....OcccCO.', '....OCCCCO.', '...OccccCO.', 'OWWWWWWWWWO', '.OOOOOOOOO.'];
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
  // the coach's, lit, and a courier's lot of the fifteen
  incense(hx, hy) { put(hx, hy - 10, 3, 12, INK); put(hx + 1, hy - 8, 1, 9, '#d9a25f'); put(hx + 1, hy - 9, 1, 1, '#ff7a3a'); put(hx + 1, hy - 13, 1, 2, '#c9cfd6'); put(hx + 2, hy - 16, 1, 2, '#c9cfd6'); },
  pizzaboxes(hx, hy) { for (let i = 0; i < 4; i++) { put(hx - 3, hy + 1 - i * 4, 17, 4, INK); put(hx - 2, hy + 2 - i * 4, 15, 2, '#e9dcc0'); put(hx + 4, hy + 2 - i * 4, 4, 1, '#c0392b'); } },
  // trodden flat in the fist: squat, its green in a zigzag
  canflat(hx, hy) { put(hx + 1, hy - 1, 5, 3, INK); put(hx + 2, hy, 1, 1, '#5fd35f'); put(hx + 4, hy, 1, 1, '#5fd35f'); put(hx + 3, hy - 1, 1, 1, '#c9cfd6'); },
  // the server room's scenes (staging/acts-racks.js): the mob's torch and its
  // tacker, a disk out of the array, and the boss's own fan under his arm
  firetorch(hx, hy) { put(hx, hy - 6, 4, 13, INK); put(hx + 1, hy - 5, 2, 11, '#8a5a2c'); put(hx - 1, hy - 9, 6, 4, INK); put(hx, hy - 8, 4, 2, '#5c4030'); put(hx - 1, hy - 14, 6, 5, '#e0452a'); put(hx, hy - 17, 4, 8, '#f2802b'); put(hx + 1, hy - 15, 2, 5, '#ffd75a'); put(hx + 1, hy - 19, 1, 2, '#e0452a'); },
  tacker(hx, hy) { put(hx - 1, hy - 5, 9, 4, INK); put(hx, hy - 4, 7, 2, '#d94141'); put(hx, hy - 4, 5, 1, '#f08a7a'); put(hx - 1, hy - 1, 3, 2, INK); put(hx - 1, hy, 9, 3, INK); put(hx, hy + 1, 7, 1, '#9aa3ad'); },
  dysonfan(hx, hy) { put(hx - 2, hy - 15, 10, 15, INK); put(hx - 1, hy - 14, 8, 13, '#5aa9ff'); put(hx + 1, hy - 12, 4, 9, '#1c2733'); put(hx - 2, hy - 2, 10, 6, INK); put(hx - 1, hy - 1, 8, 4, '#aab3bc'); put(hx, hy - 1, 2, 4, '#dde3e8'); },
  // what is left of a backup once it has been torn out: brown tape in loops
  tapeknot(hx, hy) { put(hx - 1, hy - 6, 11, 9, INK); put(hx, hy - 5, 4, 3, '#6b4a34'); put(hx + 5, hy - 5, 4, 2, '#6b4a34'); put(hx + 3, hy - 2, 5, 3, '#6b4a34'); put(hx + 1, hy, 2, 2, '#8a6248'); put(hx + 6, hy - 4, 1, 1, INK); put(hx + 1, hy + 3, 1, 5, INK); put(hx + 4, hy + 3, 1, 3, '#6b4a34'); put(hx + 7, hy + 3, 1, 7, INK); put(hx + 8, hy + 9, 2, 1, INK); },
  // the doll before the pin goes in, with the pin in its head after, and
  // with its arm wrung upwards
  dollbare(hx, hy) { put(hx, hy - 7, 5, 10, INK); put(hx + 1, hy - 6, 3, 3, '#c9a27a'); put(hx + 1, hy - 3, 3, 5, '#8a5a3a'); },
  dollpin(hx, hy) { IN_HAND.dollbare(hx, hy); pin(hx + 2, hy - 11); },
  // the one in pinstripe out of the accounts' computer (opencase, art/racks.js)
  dollsuit(hx, hy) { put(hx, hy - 9, 7, 13, INK); put(hx + 1, hy - 8, 5, 1, '#b8c2ca'); put(hx + 1, hy - 7, 5, 3, '#f0c39c'); put(hx + 2, hy - 6, 1, 1, INK); put(hx + 4, hy - 6, 1, 1, INK); put(hx + 1, hy - 4, 5, 7, '#2c3a5c'); put(hx + 2, hy - 4, 1, 7, '#8fa0c8'); put(hx + 4, hy - 4, 1, 4, '#d94141'); },
  dolltwist(hx, hy) { IN_HAND.dollbare(hx, hy); put(hx - 2, hy - 8, 3, 5, INK); put(hx - 1, hy - 7, 1, 3, '#8a5a3a'); },

  // the pastrami sandwich, and what became of it; the box without a label
  // from the bottom shelf, steamed up; and the jacket the yoghurt burst in
  pastrami(hx, hy) { put(hx, hy - 5, 10, 8, INK); put(hx + 1, hy - 4, 8, 1, '#d9a25f'); put(hx + 1, hy - 3, 8, 1, '#5fb85a'); put(hx + 1, hy - 2, 8, 2, '#e0453a'); put(hx + 3, hy - 2, 1, 2, '#a8322a'); put(hx + 6, hy - 2, 1, 2, '#a8322a'); put(hx + 1, hy, 8, 2, '#c08a52'); },
  greybread(hx, hy) { put(hx, hy - 5, 10, 8, INK); put(hx + 1, hy - 4, 8, 2, '#8a929c'); put(hx + 3, hy - 4, 2, 1, '#c9cfd6'); put(hx + 1, hy - 2, 8, 1, '#2f7a45'); put(hx + 4, hy - 2, 2, 1, '#5fb85a'); put(hx + 1, hy - 1, 8, 1, '#4a5160'); put(hx + 1, hy, 8, 2, '#8a929c'); put(hx + 6, hy, 2, 1, '#c9cfd6'); },
  relic(hx, hy) { put(hx - 1, hy - 7, 13, 10, INK); put(hx, hy - 6, 11, 2, '#8a929c'); put(hx, hy - 4, 11, 6, '#c9d8d2'); put(hx + 2, hy - 2, 7, 4, '#7d8f6a'); put(hx + 3, hy - 3, 4, 1, '#7d8f6a'); put(hx + 1, hy - 4, 2, 4, '#eef4f1'); put(hx + 8, hy - 1, 1, 2, '#4a5a3a'); },
  yogcoat(hx, hy) { put(hx - 1, hy - 3, 12, 14, INK); put(hx, hy - 2, 10, 12, '#4d5a52'); put(hx + 4, hy - 2, 2, 12, '#38423c'); put(hx, hy - 2, 10, 1, '#6a7a70'); put(hx + 6, hy + 3, 3, 4, '#f2b8c6'); put(hx + 7, hy + 7, 1, 3, '#f2b8c6'); },
  // the label of a tea bag he never bought, on its thread
  tealabel(hx, hy) { put(hx + 1, hy - 7, 1, 5, '#f4f4ef'); put(hx - 1, hy - 3, 7, 7, INK); put(hx, hy - 2, 5, 5, '#e0453a'); put(hx + 1, hy - 1, 3, 2, '#f4f4ef'); put(hx + 1, hy + 2, 3, 1, '#f2c230'); },
  tin(hx, hy) { put(hx - 1, hy - 6, 10, 9, INK); put(hx, hy - 5, 8, 7, '#b9c0c7'); put(hx, hy - 3, 8, 3, '#f4f4ef'); put(hx + 1, hy - 2, 2, 1, INK); put(hx + 4, hy - 2, 3, 1, INK); put(hx + 2, hy - 5, 4, 1, '#6d7680'); },

  // ---------- what the favours are told with (staging/acts-favours.js) ----------
  // the quarrel on a slip of paper, and the paper on fire
  burning(hx, hy) { put(hx, hy - 6, 6, 8, INK); put(hx + 1, hy - 4, 4, 5, '#e9e4d6'); put(hx + 1, hy - 7, 4, 4, '#f2802b'); put(hx + 2, hy - 10, 2, 5, '#ffd75a'); put(hx + 1, hy - 9, 1, 2, '#e0452a'); put(hx + 4, hy - 8, 1, 2, '#e0452a'); },
  // a garden, and nothing in it
  // the cover of the IT weekly: the boss, beaming
  magazine(hx, hy) { put(hx, hy - 8, 10, 13, INK); put(hx + 1, hy - 7, 8, 11, '#f4f4ef'); put(hx + 1, hy - 7, 8, 2, '#e0453a'); put(hx + 2, hy - 4, 6, 2, '#c9cfd6'); put(hx + 2, hy - 2, 6, 5, '#f0c39c'); put(hx + 3, hy - 1, 1, 1, INK); put(hx + 6, hy - 1, 1, 1, INK); put(hx + 3, hy + 1, 4, 1, '#ffffff'); },
  // a slice of cake on its plate, whole and half eaten; three text markers; a
  // sheet of bubble wrap
  cakeslice(hx, hy) { grid(SLICE, CAKE, hx - 2, hy - 7); },
  cakebite(hx, hy) { grid(SLICE_LEFT, CAKE, hx - 2, hy - 7); },
  markers(hx, hy) { ['#f2c230', '#f08fb8', '#5fd35f'].forEach((col, i) => { put(hx - 1 + i * 3, hy - 8 + i % 2, 4, 9, INK); put(hx + i * 3, hy - 7 + i % 2, 2, 2, '#23262d'); put(hx + i * 3, hy - 5 + i % 2, 2, 5, col); }); },
  // the stories told on the phone (staging/acts-chats.js): one box and not four, a
  // bulb, and Müller's head in clay, which holds a quarter of a litre
  pizzabox(hx, hy) { put(hx - 3, hy, 17, 5, INK); put(hx - 2, hy + 1, 15, 3, '#e9dcc0'); put(hx + 3, hy + 1, 5, 2, '#c0392b'); },
  bulb(hx, hy) { put(hx, hy - 8, 7, 8, INK); put(hx + 1, hy - 7, 5, 6, '#f2e27a'); put(hx + 2, hy - 6, 1, 2, '#ffffff'); put(hx + 1, hy, 5, 3, INK); put(hx + 2, hy, 3, 2, '#aab3bc'); },
  clayhead(hx, hy) { put(hx, hy - 7, 8, 10, INK); put(hx + 1, hy - 6, 6, 8, '#8a929c'); put(hx + 1, hy - 6, 6, 1, '#4a5160'); put(hx + 2, hy - 4, 1, 1, INK); put(hx + 5, hy - 4, 1, 1, INK); put(hx + 3, hy - 1, 3, 1, INK); put(hx + 8, hy - 5, 3, 1, INK); put(hx + 10, hy - 4, 1, 3, INK); put(hx + 8, hy - 1, 3, 1, INK); },
  // the stories of 8.2 (staging/acts-stories.js): a carrier pigeon, carried like a
  // folder, and what the boss's mother has knitted (both as art/pics.js has them)
  pigeon(hx, hy) { grid(PICS.pigeon, INKS, hx - 1, hy - 6); },
  knit(hx, hy) { grid(PICS.knit, INKS, hx - 3, hy - 3); },
  // the time capsule, carried up to the boss; and the mug with Müller's face
  // on it, in his own hand
  biscuittin(hx, hy) { grid(PICS.biscuittin, INKS, hx - 2, hy - 4); },
  pinkmug(hx, hy) { put(hx + 1, hy - 3, 5, 5, INK); put(hx + 2, hy - 2, 3, 3, '#f49ac8'); put(hx + 3, hy - 1, 1, 1, '#f0c39c'); put(hx, hy - 2, 1, 2, INK); },
  // the one Kevin has leant against the desk (art/pics.js), carried upright and clear of the face
  longladder(hx, hy) { for (const x of [hx + 2, hx + 9]) { put(x, hy - 37, 3, 48, INK); put(x + 1, hy - 36, 1, 46, '#c08a52'); } for (let i = 0; i < 8; i++) { put(hx + 4, hy - 35 + i * 6, 6, 1, '#c08a52'); put(hx + 4, hy - 34 + i * 6, 6, 1, '#9a6a3a'); } },
  // the theme weeks: the folding rule half open, knitting on two needles, the
  // case and the chain to the wrist, Arnold's shaker, a tally of strokes, the
  // alarm clock, the fish on his board, a carton with the number 17
  signaldisc(hx, hy) { put(hx, hy - 4, 2, 9, INK); put(hx - 2, hy - 13, 7, 9, INK); put(hx - 3, hy - 12, 9, 7, INK); put(hx - 1, hy - 12, 5, 7, '#f4f4ef'); put(hx - 2, hy - 11, 7, 5, '#f4f4ef'); put(hx - 1, hy - 11, 5, 5, '#d9302a'); put(hx, hy - 10, 3, 3, '#f4f4ef'); },
  foldingrule(hx, hy) { for (const [dx, dy] of [[0, 0], [2, -3], [4, -6], [6, -3], [8, 0], [10, -3], [12, -6]]) { put(hx + dx - 1, hy + dy - 1, 3, 5, INK); put(hx + dx, hy + dy, 1, 3, '#f2c230'); } },
  notebook(hx, hy) { put(hx, hy - 6, 7, 8, INK); put(hx + 1, hy - 5, 5, 6, '#f4f4ef'); put(hx + 1, hy - 5, 1, 6, '#c0392b'); for (const d of [4, 2]) put(hx + 3, hy - d, 3, 1, '#8a8f99'); },
  knitting(hx, hy) { put(hx - 1, hy - 5, 1, 7, '#c9cfd6'); put(hx + 6, hy - 5, 1, 7, '#c9cfd6'); put(hx, hy - 2, 6, 3, INK); for (let i = 0; i < 4; i++) { put(hx, hy + 1 + i * 2, 5, 2, i % 2 ? '#2f5fa8' : '#5aa9ff'); } },
  cuffcase(hx, hy) { put(hx, hy - 1, 3, 1, '#c9cfd6'); put(hx + 2, hy, 1, 2, '#8a929c'); put(hx - 3, hy + 2, 13, 10, INK); put(hx - 2, hy + 3, 11, 8, '#3a414c'); put(hx - 2, hy + 6, 11, 1, '#23262d'); put(hx, hy + 5, 2, 2, '#f2c230'); put(hx + 6, hy + 5, 2, 2, '#f2c230'); },
  trolley(hx, hy) { put(hx + 1, hy, 1, 5, '#8a929c'); put(hx + 5, hy, 1, 5, '#8a929c'); put(hx, hy - 1, 7, 2, INK); put(hx - 1, hy + 5, 9, 11, INK); put(hx, hy + 6, 7, 9, '#a8322a'); put(hx + 1, hy + 6, 1, 9, '#e0453a'); put(hx + 5, hy + 6, 1, 9, '#e0453a'); },
  alarmclock(hx, hy) { grid(['.y..y.', 'OOOOOO', 'ORRRRO', 'ORWkRO', 'ORWWRO', 'OOOOOO'], INKS, hx, hy - 5); },
  singfish(hx, hy) { put(hx - 4, hy - 7, 17, 9, INK); put(hx - 3, hy - 6, 15, 7, '#8a5a36'); put(hx, hy - 5, 9, 4, '#4f8a6a'); put(hx, hy - 2, 9, 1, '#c9d6b0'); put(hx + 9, hy - 6, 2, 2, '#4f8a6a'); put(hx + 9, hy - 2, 2, 2, '#4f8a6a'); put(hx + 1, hy - 4, 1, 1, '#ffffff'); },
  movebox(hx, hy) { put(hx - 5, hy - 10, 17, 13, INK); put(hx - 4, hy - 9, 15, 11, '#c08a52'); put(hx - 4, hy - 9, 15, 1, '#d9a25f'); put(hx + 2, hy - 9, 3, 4, '#e9dcc0'); put(hx, hy - 4, 7, 4, '#f4f4ef'); put(hx + 1, hy - 3, 5, 1, '#8a272e'); },
  hen(hx, hy) { grid(['......RR..', '.....OWWO.', 'O...OWkWYY', 'OOOOOWWWR.', 'OWWwWWWWO.', 'OWwwwWWWO.', '.OWWWWWO..', '..OOOOO...'], INKS, hx - 2, hy - 6); },
  // the coal tongs, at arm's length; the shovel, a brick, and carton 1, as big as a matchbox
  tongs(hx, hy) { for (let i = 0; i < 9; i++) { put(hx + i, hy - 1 - (i > 5 ? 9 - i : i >> 1), 1, 2, INK); put(hx + i, hy + 1 + (i > 5 ? 9 - i : i >> 1), 1, 2, INK); } put(hx + 8, hy - 2, 7, 6, INK); put(hx + 9, hy - 1, 5, 4, '#8f6236'); },
  shovel(hx, hy) { for (let i = 0; i < 14; i++) put(hx - 2 + (i >> 1), hy - 6 + i, 1, 1, i % 7 ? '#a5774a' : '#c9995f'); put(hx + 3, hy + 7, 7, 7, INK); put(hx + 4, hy + 8, 5, 5, '#8a929c'); put(hx + 4, hy + 8, 5, 1, '#c9cfd6'); },
  brick(hx, hy) { put(hx - 1, hy - 3, 11, 6, INK); put(hx, hy - 2, 9, 4, '#a8553a'); put(hx, hy - 2, 9, 1, '#c97a5a'); },
  matchbox(hx, hy) { put(hx, hy - 3, 6, 4, INK); put(hx + 1, hy - 2, 4, 2, '#c08a52'); put(hx + 2, hy - 2, 1, 1, '#e9dcc0'); },
  // the week of the savings: a chair of the boss's, a plant, a calculator
  bosschair(hx, hy) { put(hx - 1, hy - 16, 11, 15, INK); put(hx, hy - 15, 9, 13, '#3a2a22'); put(hx + 1, hy - 14, 7, 1, '#5e4636'); put(hx + 4, hy - 11, 1, 1, '#5e4636'); put(hx + 4, hy - 7, 1, 1, '#5e4636'); put(hx - 2, hy - 2, 15, 5, INK); put(hx - 1, hy - 1, 13, 3, '#4a3428'); put(hx + 4, hy + 3, 3, 4, INK); put(hx, hy + 7, 11, 2, INK); },
  potplant(hx, hy) { grid(['..GG.GG..', '.GnGGnGG.', 'GGnGGGnG.', '.GGnnGG..', '...GG....', '..OOOOO..', '..OTTTO..', '...OOO...'], { ...INKS, T: '#b5572e' }, hx - 2, hy - 7); },
  calculator(hx, hy) { put(hx, hy - 6, 8, 11, INK); put(hx + 1, hy - 5, 6, 9, '#5c6474'); put(hx + 2, hy - 4, 4, 2, '#b9d6a0'); for (let i = 0; i < 6; i++) put(hx + 2 + i % 3 * 2 - (i % 3 ? 0 : 0), hy - 1 + Math.floor(i / 3) * 2, 1, 1, '#f4f4ef'); },
  gnome(hx, hy) { grid(['..OO..', '.ORRO.', 'ORRRRO', '.SkSk.', 'OSSSSO', 'OddddO', 'OYYYYO', 'ObbbbO', '.OOOO.'], INKS, hx, hy - 7); },
  halfroll(hx, hy) { put(hx, hy - 5, 7, 7, INK); put(hx + 1, hy - 4, 5, 5, '#f4f4ef'); put(hx + 2, hy - 3, 2, 3, '#8a6a4a'); for (const d of [5, 8]) { put(hx + d, hy + 2, 2, 7, d === 5 ? '#f4f4ef' : '#dfe3e8'); } },
  bubbles(hx, hy) { put(hx - 3, hy - 8, 15, 13, INK); put(hx - 2, hy - 7, 13, 11, '#bfe0f2'); for (let i = 0; i < 20; i++) put(hx - 1 + i % 5 * 2 + (Math.floor(i / 5) % 2), hy - 6 + Math.floor(i / 5) * 3, 1, 1, '#ffffff'); },
  photo(hx, hy) { put(hx, hy - 6, 9, 8, INK); put(hx + 1, hy - 5, 7, 6, '#fbfbf6'); put(hx + 2, hy - 4, 5, 2, '#8fc7ee'); put(hx + 2, hy - 2, 5, 2, '#5fb85a'); },
  // the caterer's platter carried off (sq_falle_kuchen)
  platter(hx, hy) { put(hx - 8, hy, 20, 3, INK); put(hx - 7, hy + 1, 18, 1, '#f4f4ef'); put(hx - 6, hy - 6, 16, 6, INK); for (let i = 0; i < 5; i++) { put(hx - 5 + i * 3, hy - 5, 2, 2, ['#f49ac8', '#f2c230', '#6b3f24'][i % 3]); put(hx - 5 + i * 3, hy - 3, 2, 3, '#c08a52'); } },
  // Frau Özdemir's yellow note, off the monitor (sq_zettel_monitor)
  yellownote(hx, hy) { put(hx - 1, hy - 6, 8, 8, INK); put(hx, hy - 5, 6, 6, '#f2e27a'); put(hx + 1, hy - 4, 4, 1, '#8a7a2c'); put(hx + 1, hy - 2, 3, 1, '#8a7a2c'); },
  // the tray of amber resin with its copper spiral, on edge (sq_orgone_parcel)
  amber(hx, hy) { put(hx - 1, hy - 5, 13, 7, INK); put(hx, hy - 4, 11, 5, '#d9902a'); put(hx + 2, hy - 3, 6, 3, '#b8642a'); put(hx + 3, hy - 2, 4, 1, '#ffe7b0'); put(hx + 9, hy - 4, 2, 2, '#bfe3ff'); },
  // the camera of a film crew, its lens to the front and its lamp red, and
  // the same with a doughnut on the lens
  camera(hx, hy) { put(hx - 6, hy - 9, 7, 2, INK); put(hx - 7, hy - 7, 11, 8, INK); put(hx - 6, hy - 6, 9, 6, '#4a5160'); put(hx - 5, hy - 5, 3, 3, '#23262d'); put(hx + 1, hy - 5, 1, 1, '#ff5a4a'); put(hx + 4, hy - 6, 4, 6, INK); put(hx + 6, hy - 5, 1, 4, '#8fe0ee'); },
  cameradonut(hx, hy) { IN_HAND.camera(hx, hy); put(hx + 6, hy - 8, 5, 10, INK); put(hx + 7, hy - 7, 3, 8, '#f49ac8'); put(hx + 8, hy - 4, 1, 2, '#c08a52'); put(hx + 7, hy - 6, 1, 1, '#5aa9ff'); put(hx + 9, hy - 1, 1, 1, '#f2c230'); },
  // a coil of coloured bulbs, and a beer mat
  fairylights(hx, hy) { put(hx - 1, hy - 5, 9, 9, INK); put(hx, hy - 4, 7, 7, '#2f6b3a'); put(hx + 2, hy - 2, 3, 3, INK); for (const [dx, dy, c] of [[0, -4, '#ff5a4a'], [4, -4, '#f2c230'], [6, -1, '#5aa9ff'], [0, 1, '#5dff8a'], [4, 2, '#ff5a4a']]) put(hx + dx, hy + dy, 2, 2, c); put(hx + 2, hy + 4, 1, 5, '#2f6b3a'); put(hx + 1, hy + 8, 2, 2, '#f2c230'); },
  beermat(hx, hy) { put(hx, hy - 2, 7, 4, INK); put(hx + 1, hy - 1, 5, 2, '#e8d4a8'); put(hx + 2, hy - 1, 3, 1, '#c0392b'); },
  // a takeaway's paper bag, held by its handles
  paperbag(hx, hy) { put(hx, hy - 1, 6, 3, INK); put(hx + 1, hy, 4, 1, '#f0c39c'); put(hx - 2, hy + 1, 10, 12, INK); put(hx - 1, hy + 2, 8, 10, '#c08a52'); put(hx - 1, hy + 2, 8, 1, '#8a5a36'); put(hx + 5, hy + 3, 2, 9, '#a9743f'); put(hx, hy + 6, 4, 3, '#f4f4ef'); put(hx + 1, hy + 7, 2, 1, '#e0453a'); },
  scissors(hx, hy) { put(hx + 1, hy - 8, 1, 6, '#9aa3ad'); put(hx + 4, hy - 8, 1, 6, '#9aa3ad'); put(hx + 2, hy - 4, 2, 2, INK); put(hx, hy - 2, 3, 3, '#e0453a'); put(hx + 4, hy - 2, 3, 3, '#e0453a'); put(hx + 1, hy - 1, 1, 1, INK); put(hx + 5, hy - 1, 1, 1, INK); },
  // Müller's own, off his shoulders, by its collar
  suitjacket(hx, hy) { put(hx - 3, hy - 3, 13, 5, INK); put(hx - 1, hy, 9, 13, INK); put(hx - 2, hy - 2, 11, 3, '#4d5a52'); put(hx, hy, 7, 12, '#4d5a52'); put(hx - 2, hy + 1, 2, 7, INK); put(hx + 7, hy + 1, 2, 7, INK); put(hx + 3, hy - 1, 1, 12, '#39443d'); put(hx + 2, hy - 2, 3, 2, '#6b7a70'); put(hx + 5, hy + 5, 1, 1, '#f2c230'); },
  boxcutter(hx, hy) { put(hx - 1, hy - 1, 9, 4, INK); put(hx, hy, 5, 2, '#f2c230'); put(hx + 5, hy, 3, 1, '#d9dde2'); },
  // a bare hard disk: the lid with its label, the board's green edge
  harddisk(hx, hy) { put(hx - 1, hy - 8, 11, 10, INK); put(hx, hy - 7, 9, 7, '#c3ccd4'); put(hx + 1, hy - 6, 5, 4, '#eef1f4'); put(hx + 1, hy - 5, 3, 1, '#d94141'); put(hx + 7, hy - 5, 1, 1, '#5c6474'); put(hx, hy, 9, 1, '#2f9e5b'); },
  // a parcel as wide as whoever carries it
  bigparcel(hx, hy) { put(hx - 6, hy - 15, 22, 19, INK); put(hx - 5, hy - 14, 20, 17, '#c08a52'); put(hx - 5, hy - 14, 20, 1, '#d9a25f'); put(hx + 3, hy - 14, 4, 17, '#e9dcc0'); put(hx - 3, hy - 3, 5, 4, '#f4f4ef'); put(hx + 9, hy - 10, 4, 1, '#9a6a3a'); },
  smartplug(hx, hy) { put(hx, hy - 6, 8, 8, INK); put(hx + 1, hy - 5, 6, 6, '#f4f4ef'); put(hx + 2, hy - 4, 2, 2, '#5aa9ff'); put(hx + 4, hy - 1, 3, 2, '#6b3f24'); put(hx + 2, hy + 2, 1, 2, '#6b3f24'); put(hx + 5, hy + 2, 1, 3, INK); },
  // the switch's screws in what was a jam jar (srv_egon_foehn)
  screwjar(hx, hy) { put(hx, hy - 7, 7, 9, INK); put(hx + 1, hy - 6, 5, 1, '#d94141'); put(hx + 1, hy - 4, 5, 5, '#cfe6ef'); for (const [dx, dy] of [[1, -2], [3, -3], [4, -1], [2, 0], [5, -2]]) put(hx + dx, hy + dy, 1, 1, '#5c6474'); },
  // Blaschke's trap on its way up to the grille (vent `trap`, art/racks.js)
  cagetrap(hx, hy) { put(hx - 1, hy - 9, 17, 11, INK); put(hx, hy - 8, 15, 9, '#2c313b'); for (let i = 0; i < 5; i++) put(hx + 1 + i * 3, hy - 8, 1, 9, '#c9cfd6'); put(hx, hy - 4, 15, 1, '#c9cfd6'); put(hx + 15, hy - 13, 1, 5, '#c9cfd6'); },
  teddy(hx, hy) { const B = '#a9743f'; put(hx, hy - 7, 8, 11, INK); put(hx + 1, hy - 6, 2, 1, B); put(hx + 5, hy - 6, 2, 1, B); put(hx + 1, hy - 5, 6, 4, B); put(hx + 2, hy - 4, 1, 1, INK); put(hx + 5, hy - 4, 1, 1, INK); put(hx + 3, hy - 3, 2, 1, '#e9dcc0'); put(hx + 1, hy, 6, 3, B); put(hx + 3, hy, 2, 2, '#d9b27a'); put(hx + 3, hy - 1, 2, 1, '#e0453a'); },
  redcable(hx, hy) { plug(hx, hy, '#e0453a'); },
  greycable(hx, hy) { plug(hx, hy, '#9aa3ad'); },
  // the boss's bag over his shoulder: behind his back, its clubs beside the
  // back of his head, and the strap down to the hand (golfbag stands before him)
  clubs(hx, hy) {
    for (const [dx, up] of [[-17, 17], [-14, 19], [-11, 16]]) { put(hx + dx, hy - up, 3, 3, INK); put(hx + dx + 1, hy - up + 1, 1, 1, '#c9cfd6'); put(hx + dx + 1, hy - up + 3, 1, up - 13, INK); }
    put(hx - 17, hy - 11, 8, 18, INK); put(hx - 16, hy - 10, 6, 16, '#2f6b45'); put(hx - 16, hy - 10, 1, 16, '#4a9063'); put(hx - 16, hy - 6, 6, 2, '#f4f4ef'); put(hx - 16, hy + 1, 6, 2, '#1f4a30');
    for (let i = 0; i < 8; i++) put(hx - 9 + i, hy - 9 + i, 2, 1, '#23262d');
  },
  // Kevin's first beer: a finger of it, and over the edge the froth
  foambeer(hx, hy) { put(hx, hy - 7, 8, 10, INK); put(hx + 1, hy - 6, 6, 8, '#f4f4ef'); put(hx + 1, hy, 6, 2, '#f2b21c'); put(hx - 1, hy - 10, 10, 4, INK); put(hx, hy - 9, 8, 3, '#ffffff'); put(hx + 2, hy - 11, 4, 2, INK); put(hx + 3, hy - 10, 2, 1, '#ffffff'); put(hx - 1, hy - 6, 1, 5, '#ffffff'); put(hx + 8, hy - 6, 1, 8, '#ffffff'); },
  golfball(hx, hy) { put(hx + 2, hy - 4, 2, 4, INK); put(hx + 1, hy - 3, 4, 2, INK); put(hx + 2, hy - 3, 2, 2, '#ffffff'); },
  // the one Egon inherited: the brown of the lead it is in the port (patchpanel `egon`)
  oldcable(hx, hy) { plug(hx, hy, '#c08a52'); },
  // Bernd's Swingline, red as the text has it (`stapler` is the golden one)
  redstapler(hx, hy) { put(hx - 1, hy - 4, 9, 6, INK); put(hx, hy - 3, 7, 2, '#e0453a'); put(hx, hy - 1, 7, 2, '#c9cfd6'); put(hx, hy - 3, 2, 1, '#ffb3a8'); },
  // the canteen's, boiled: a striker offside until somebody ate it (sq_betting_pool)
  egg(hx, hy) { put(hx, hy - 5, 6, 7, INK); put(hx + 1, hy - 6, 4, 9, INK); put(hx + 1, hy - 4, 4, 5, '#f7efe0'); put(hx + 2, hy - 5, 2, 7, '#f7efe0'); put(hx + 1, hy - 3, 1, 2, '#ffffff'); },
  // the boss's golf trophy, years under his sofa (sq_phone_ceo_smarthome)
  golfcup(hx, hy) { put(hx, hy - 9, 8, 6, INK); put(hx - 2, hy - 8, 12, 3, INK); put(hx + 1, hy - 8, 6, 4, '#f2c230'); put(hx + 2, hy - 7, 1, 2, '#fff2c0'); put(hx + 3, hy - 3, 2, 3, INK); put(hx + 1, hy, 6, 2, INK); put(hx + 2, hy, 4, 1, '#c99a1c'); },
  // the chair Kai brings along (sq_crypto_kai)
  stool(hx, hy) { put(hx - 1, hy - 14, 3, 20, INK); put(hx, hy - 13, 1, 18, '#8a94a2'); put(hx - 1, hy - 4, 13, 4, INK); put(hx, hy - 3, 11, 2, '#3b6ea8'); put(hx + 9, hy, 3, 6, INK); put(hx + 10, hy, 1, 5, '#8a94a2'); },
  // what one hands in at a party's door (sq_kevin_origin_2)
  jacket(hx, hy) { put(hx - 1, hy - 3, 11, 13, INK); put(hx, hy - 2, 9, 11, '#5f7f6a'); put(hx + 4, hy - 2, 1, 11, '#3f5a4a'); put(hx + 1, hy - 2, 2, 2, '#7a9a84'); },
  // Frau Elster's own, folded
  spectacles(hx, hy) { put(hx + 1, hy - 4, 4, 4, INK); put(hx + 2, hy - 3, 2, 2, '#cfe9f7'); put(hx + 6, hy - 4, 4, 4, INK); put(hx + 7, hy - 3, 2, 2, '#cfe9f7'); put(hx + 5, hy - 3, 1, 1, INK); },
  cactus(hx, hy) { put(hx + 1, hy - 1, 6, 4, INK); put(hx + 2, hy, 4, 2, '#b5633a'); put(hx + 2, hy - 9, 4, 8, INK); put(hx + 3, hy - 8, 2, 7, '#5fb85a'); put(hx, hy - 6, 3, 3, INK); put(hx + 1, hy - 5, 2, 1, '#5fb85a'); put(hx + 3, hy - 9, 1, 1, '#f49ac8'); }
};
/** A cable's end, held into a camera. */
function plug(hx, hy, c) { put(hx, hy - 6, 6, 6, INK); put(hx + 1, hy - 5, 4, 4, c); put(hx + 2, hy - 4, 2, 2, '#fbfbf6'); put(hx + 2, hy, 2, 7, INK); put(hx + 2, hy, 1, 7, c); put(hx - 1, hy + 6, 3, 2, c); }

/** The pin of the voodoo doll, its head at x, y: a red bead on a steel shaft. */
export function pin(x, y) { put(x, y, 2, 2, '#e0453a'); put(x + 1, y + 2, 1, 5, '#c9cfd6'); }
