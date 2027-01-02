import { INK } from './sprites.js';
import { R, box } from './rooms.js';
import { wallClock } from './furniture.js';
import { LIVED } from './lived.js';
import { bossPicture, catPicture, heartPicture, photoString, postcards } from './own.js';

// What hangs on a wall for the room's sake and nothing else: the meeting
// room's clock, the bell the sales team rings for a deal, Torben's hoop,
// Egon's dartboard, the boss's golf club under glass (his portrait already
// hangs in the corridor). Painted into the floor's picture after it
// (art/building.js), by floor and in the floor's own numbers.
//
// A piece hangs on bare wall, clear of what a decision leaves behind and of
// the floors' moments, and it ends above the furniture: nothing stands on
// the floor, so no walk goes round it (tools/bench/deco.test.mjs holds all
// of that). None on the IT floor, which is the prototype's, and none that
// carries a word, which would have to be translated.

// a brass bell on a wooden bracket, its rope hanging free
export function dealBell(x, y) {
  box(x - 1, y, 10, 3, '#8a6a46'); R(x + 3, y + 3, 2, 2, INK);
  R(x + 1, y + 5, 6, 1, INK); R(x + 2, y + 5, 4, 1, '#c9a227');
  R(x, y + 6, 8, 5, INK); R(x + 1, y + 6, 6, 4, '#c9a227'); R(x + 1, y + 6, 2, 4, '#f0d77a'); R(x + 5, y + 7, 2, 3, '#a8862e');
  R(x - 1, y + 10, 10, 2, INK); R(x, y + 10, 8, 1, '#a8862e');
  R(x + 4, y + 12, 1, 5, '#d8c9a0'); R(x + 3, y + 16, 3, 2, '#d8c9a0');
}
// a backboard with its square, the rim and the net under it
export function hoop(x, y) {
  box(x, y, 14, 10, '#f4f4ef'); R(x + 4, y + 3, 6, 4, '#d94141'); R(x + 5, y + 4, 4, 2, '#f4f4ef');
  R(x + 2, y + 9, 10, 1, '#e07020');
  for (const [dx, dy] of [[2, 10], [5, 10], [8, 10], [11, 10], [3, 11], [6, 11], [7, 11], [10, 11], [4, 12], [9, 12], [5, 13], [6, 13], [7, 13], [8, 13]]) R(x + dx, y + dy, 1, 1, '#7d848f');
}
// the board, its rings, and two darts in it
export function dartboard(x, y) {
  R(x + 3, y, 7, 13, INK); R(x + 1, y + 1, 11, 11, INK); R(x, y + 3, 13, 7, INK);
  R(x + 3, y + 1, 7, 11, '#262626'); R(x + 1, y + 3, 11, 7, '#262626'); R(x + 2, y + 2, 9, 9, '#262626');
  R(x + 3, y + 3, 7, 7, '#e8d9b0'); R(x + 4, y + 2, 5, 9, '#e8d9b0'); R(x + 2, y + 4, 9, 5, '#e8d9b0');
  R(x + 4, y + 4, 5, 5, '#c0392b'); R(x + 5, y + 5, 3, 3, '#2f9e5b'); R(x + 6, y + 6, 1, 1, '#c0392b');
  R(x + 8, y + 4, 3, 1, '#7d848f'); R(x + 11, y + 3, 2, 1, '#d94141');
  R(x + 3, y + 8, 3, 1, '#7d848f'); R(x + 1, y + 9, 2, 1, '#3b82c4');
}

// a golf club and its ball in a case of their own, on green felt under
// glass, a brass plate beneath
export function golfCase(x, y) {
  box(x, y, 30, 17, '#4a2a16'); R(x + 2, y + 2, 26, 13, '#2f6b45'); R(x + 2, y + 2, 26, 1, '#3f8a5a');
  for (let i = 0; i < 19; i++) R(x + 6 + i, y + 12 - Math.round(i * 8 / 18), 1, 1, '#c9d2da');
  R(x + 23, y + 3, 4, 2, INK); R(x + 3, y + 12, 4, 2, '#9aa3ad'); R(x + 3, y + 12, 4, 1, '#c9d2da');
  R(x + 18, y + 11, 3, 3, '#f4f4ef'); R(x + 20, y + 13, 1, 1, '#c9cbcf'); R(x + 3, y + 3, 1, 4, '#ffffff55');
  R(x + 11, y + 18, 8, 2, '#c9a227');
}

/** By floor: [name, draw], and `true` for what hangs in the game alone: the
 *  recorded pages keep the walls they were recorded with. */
export const DECO = {
  og1: [['meetingClock', () => wallClock('og1')], ['dealBell', () => dealBell(842, 60)], ['photoString', () => photoString(54, 70), true]],
  og3: [['postcards', () => postcards(114, 72), true], ['catPicture', () => catPicture(199, 74), true]],
  og4: [['hoop', () => hoop(866, 54)], ['heartPicture', () => heartPicture(92, 79), true]],
  og5: [['golfCase', () => golfCase(736, 62)], ['bossPicture', () => bossPicture(160, 60), true]],
  ug: [['dartboard', () => dartboard(166, 60)]]
};
export function paintDeco(f) { for (const [, draw, game] of DECO[f] || []) if (!game || LIVED.on) draw(); }
