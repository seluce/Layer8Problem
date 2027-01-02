import { hooks } from '../core/hooks.js';
import { clock } from '../sim/state.js';
import { LIVED } from './lived.js';
import { INK, lx } from './sprites.js';
import { R, box } from './rooms.js';

// Something of their own on everybody's desk (01.01.2027): the desks of the
// house were all alike and told nobody whose they were. One small thing each,
// where a mug would stand or on top of the monitor, and for five of them
// something on the wall behind (src/art/deco.js). Frau Elster has her tray
// there already and the anteroom the vision of the week (src/art/fixtures.js).
// What the texts give to somebody stays theirs: the bonsai is Gabi's, the
// orchid Frau Elster's, and the hamster's picture comes with the story
// (src/lives/tobias.js).
//
// In the game only (art/lived.js LIVED), read off the clock, never off a die.
// A thing makes way for whatever a decision leaves in its place (`gives`) and
// for a played scene that puts something there.

/** A little picture out of letters, its left top at x, y. */
function pic(rows, pal, x, y) {
  rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const c = pal[row[i]]; if (!c) continue; let n = 1; while (row[i + n] === row[i]) n++; lx.fillStyle = c; lx.fillRect(x + i, y + j, n, 1); i += n - 1; } });
}
const dot = (x, y, w, h, c) => { lx.fillStyle = c; lx.fillRect(x, y, w, h); };

const METRONOME = ['..OOO..', '..OwO..', '.OwwwO.', '.OwlwO.', '.OwlwO.', 'OwwlwwO', 'OwwlwwO', 'OwwwwwO', 'OdddddO', 'OOOOOOO'];
const DINO = ['......OOOO.', '.....OggggO', '.....OgOggO', 'O....OggGO.', 'OgO.OggO...', 'OggOgggGO..', '.OgggggGO..', '..OgOOgO...'];
const BOWL = ['..OOOOO..', '.OLLLLLO.', 'OwwwwwwwO', 'OwwwwwwwO', 'OwwwwwwwO', 'OsssssssO', '.OOOOOOO.'];
const CACTI = ['.......p..', '......OgO.', '......OGO.', '.OOO..OgOO', 'OgGgO.OGgO', 'OGgGO.OgOO', 'OOOOO.OOOO', 'OtttO.OttO', '.OOO...OO.'];
const TRAIN = ['.OO...OOOO', '.OkO..OrrO', 'OOkOOOObrO', 'OkkKkkOrrO', 'OkkkkkrrrO', '.OyOOyOyO.'];
const TISSUES = ['..ww......', '.wwWw.....', 'OOOOOO.n..', 'OccccOOnO.', 'OcWWcOaAaO', 'OccccOaaaO', 'OOOOOOOOO.'];
const LEAVES = ['...G..g...', '.gg.gg.Gg.', '..gGgggg..', '.Gg.gG.gg.', '...OOOOO..', '...OoooO..', '...OoooO..', '....OOO...'];
const CUP = ['.OOOOOOO.', 'OyYyyyyyO', 'OyOYyyOyO', '.OOYyyOO.', '...OyO...', '..OdddO..', '..OOOOO..'];
const WOOD = { O: INK, w: '#a8683a', l: '#f1e4c8', d: '#7a4a2a' }, GREEN = { O: INK, g: '#4f9a5a', G: '#7cc07a' };
const BULBS = ['#ffc233', '#ff4f9e', '#3fc4ff'], UNLIT = '#7a4460';

/** By the desk's program (art/screens.js): what stands there, `box` from the
 *  seat and the desk's top as [x0, y0, x1, y1]. */
export const OWN = {
  // Sabine: tissues for the talks, and a Granny Smith for afterwards (cof_chewing_1)
  hrclerk: { id: 'tissues', floor: 'og4', box: [33, -7, 43, 0], draw(x, T) { pic(TISSUES, { O: INK, w: '#ffffff', W: '#d6dde4', c: '#8fb7e0', a: '#8cc63f', A: '#c8e88a', n: '#6b4a2e' }, x + 33, T - 7); } },
  // Herr Petzold: on the phone he conducts (cof_tasse_2), and this gives him the time
  clerk1: {
    id: 'metronome', floor: 'og3', box: [34, -10, 41, 0], draw(x, T, here) {
      pic(METRONOME, WOOD, x + 34, T - 10);
      const a = here ? Math.sin(clock * 3.6) : 0, lean = Math.round(a * 2);
      dot(x + 37, T - 5, 1, 2, INK); dot(x + 37 + Math.round(a), T - 7, 1, 2, INK); dot(x + 37 + lean, T - 9, 1, 2, INK); dot(x + 37 + Math.round(a * 1.4), T - 8, 1, 1, '#e7c04a');
    }
  },
  // Tobias, the intern
  clerk2: { id: 'dinosaur', floor: 'og3', box: [17, -27, 28, -19], draw(x, T) { pic(DINO, GREEN, x + 17, T - 27); } },
  // Frau Gräte: a goldfish, which goes round and looks the other way
  open3: {
    id: 'goldfish', floor: 'og3', gives: ['firedDesk'], box: [33, -7, 42, 0], draw(x, T) {
      pic(BOWL, { O: INK, L: '#d8f1fb', w: '#8fd0e8', s: '#d8b48a' }, x + 33, T - 7);
      const a = clock * 0.5, k = Math.sin(a), left = Math.cos(a) < 0, fx = x + 35 + Math.round((k + 1) * 1.5), fy = T - 4 + (Math.sin(clock * 0.9) > 0.3 ? -1 : 0);
      dot(fx, fy, 2, 1, '#f0822e'); dot(left ? fx + 2 : fx - 1, fy, 1, 1, '#ffc078');
    }
  },
  east1: { id: 'cacti', floor: 'og3', gives: ['toasterPowder'], box: [33, -9, 43, 0], draw(x, T) { pic(CACTI, { ...GREEN, p: '#f08fb8', t: '#b5673f' }, x + 33, T - 9); } },
  // Jörg, who runs IT and likes things on rails
  east2: { id: 'train', floor: 'og3', gives: ['riserHigh', 'riserCeiling', 'riserHalf', 'riserGoing'], box: [33, -6, 43, 0], draw(x, T) { pic(TRAIN, { O: INK, k: '#2f7a45', K: '#5fb85a', r: '#c0392b', b: '#cfe6f2', y: '#c9a227' }, x + 33, T - 6); } },
  lena: { id: 'potPlant', floor: 'og1', box: [33, -8, 43, 0], draw(x, T) { pic(LEAVES, { O: INK, g: '#2f8a4e', G: '#5fb85a', o: '#e07b39' }, x + 33, T - 8); } },
  // Chantal: fairy lights round the screen, one in three out at a time
  chantal: {
    id: 'fairyLights', floor: 'og1', box: [12, -20, 34, -4], draw(x, T) {
      const lit = i => (Math.floor(clock * 1.2 + i) % 3 ? BULBS[i % 3] : UNLIT);
      for (let i = 0; i < 7; i++) dot(x + 13 + i * 3, T - 20 + (i % 2), 1, 1, lit(i));
      for (let i = 0; i < 5; i++) { dot(x + 12, T - 17 + i * 3, 1, 1, lit(i + 1)); dot(x + 33, T - 17 + i * 3, 1, 1, lit(i + 2)); }
    }
  },
  // Markus: salesman of some month
  markus: { id: 'salesCup', floor: 'og1', box: [18, -26, 27, -19], draw(x, T) { pic(CUP, { O: INK, y: '#e7c04a', Y: '#fff2b0', d: '#6b3f22' }, x + 18, T - 26); } }
};
/** Whether somebody's own thing stands there now. */
export function ownStands(o, x, T) {
  if (o.gives?.some(k => hooks.thingShown?.(k))) return false;
  const [x0, y0, x1] = o.box;
  return !(hooks.actThings?.(o.floor) ?? []).some(th => th.x > x + x0 - 12 && th.x < x + x1 + 8 && th.y > T + y0 - 4 && th.y < T + 18);
}
/** On the desk `it`, its top at `T` (art/furniture.js). */
export function drawOwn(it, T, people) {
  const o = LIVED.on && OWN[it.prog]; if (!o) return;
  const x = Math.round(it.x), y = Math.round(T);
  if (ownStands(o, x, y)) o.draw(x, y, !!people?.some(q => q.sit && Math.abs(q.x - it.x) < 6));
}

// ---------- on the wall behind ----------
/** Where Tobias would rather be, twice. */
export function postcards(x, y) {
  box(x, y + 2, 11, 9, '#f4f4ef'); R(x + 2, y + 4, 7, 2, '#7fc4e8'); R(x + 2, y + 6, 7, 1, '#3f8ab8'); R(x + 2, y + 7, 7, 2, '#f0d08a'); R(x + 7, y + 4, 1, 1, '#ffe27a');
  box(x + 13, y, 11, 9, '#f4f4ef'); R(x + 15, y + 2, 7, 5, '#f0b25a'); R(x + 15, y + 5, 7, 2, '#3f7a4a'); R(x + 17, y + 3, 3, 2, '#6b7f9a'); R(x + 18, y + 2, 1, 1, '#ffffff');
}
/** Frau Gräte's cat, which looks down at the goldfish. */
export function catPicture(x, y) {
  box(x, y, 13, 12, '#8a6a46'); R(x + 2, y + 2, 9, 8, '#e9dcc0');
  R(x + 4, y + 3, 1, 2, '#5c5148'); R(x + 8, y + 3, 1, 2, '#5c5148'); R(x + 4, y + 4, 5, 4, '#6e6258'); R(x + 5, y + 5, 1, 1, '#d9e36a'); R(x + 8, y + 5, 1, 1, '#d9e36a'); R(x + 3, y + 8, 7, 2, '#6e6258');
}
/** The vice chief's favourite picture: the man himself, in gold. */
export function bossPicture(x, y) {
  box(x, y, 13, 15, '#c9a227'); R(x + 2, y + 2, 9, 11, INK); R(x + 3, y + 3, 7, 9, '#7aa0b8');
  R(x + 5, y + 4, 4, 2, '#d9dbe0'); R(x + 4, y + 5, 1, 2, '#d9dbe0'); R(x + 5, y + 6, 4, 2, '#efc4a0'); R(x + 5, y + 8, 3, 1, '#efc4a0'); R(x + 3, y + 9, 7, 3, '#2c313b'); R(x + 6, y + 9, 2, 2, '#f4f4ef');
}
/** HR's heart. */
export function heartPicture(x, y) {
  box(x, y, 11, 10, '#f6e9ee'); R(x + 3, y + 3, 2, 1, '#e0506a'); R(x + 6, y + 3, 2, 1, '#e0506a'); R(x + 2, y + 4, 7, 1, '#e0506a'); R(x + 3, y + 5, 5, 1, '#e0506a'); R(x + 4, y + 6, 3, 1, '#e0506a'); R(x + 5, y + 7, 1, 1, '#e0506a'); R(x + 3, y + 4, 1, 1, '#ffb0c0');
}
/** Lena's pictures of everybody, on a string with pegs. */
export function photoString(x, y) {
  const hang = i => y + Math.round(Math.sin(i / 42 * Math.PI) * 3);
  for (let i = 0; i <= 42; i++) R(x + i, hang(i), 1, 1, '#8a8f99');
  [['#f2c230', '#7a4a2a'], ['#7fc4e8', '#3a2f28'], ['#f08fb8', '#e9c46a'], ['#9fd39a', '#a8683a']].forEach(([back, hair], i) => {
    const a = 3 + i * 10, h = hang(a + 3) + 1; R(x + a, h, 7, 9, '#aab0ba'); R(x + a, h, 7, 8, '#eef0f2'); R(x + a + 1, h + 1, 5, 5, back); R(x + a + 2, h + 2, 3, 1, hair); R(x + a + 2, h + 3, 3, 2, '#efc4a0'); R(x + a + 3, h - 1, 1, 2, '#b8863b');
  });
}
