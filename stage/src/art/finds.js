import { INK, SHEETS, lx, sheetOf, stamp } from './sprites.js';
import { lrect } from './furniture.js';

// Three small things to come across while looking round the house, as they
// are drawn: Hubert the ficus over the week (sim/hubert.js), Kevin's paper
// plane (sim/paperplane.js) and the rubber duck (sim/duck.js). Where and when
// is render/finds.js's.

/** A sheet of pixels put down whole, or pixel by pixel for a bench that reads them. */
function put(g, pal, x, y, flip = false) {
  if (SHEETS.kept) { lx.drawImage(sheetOf(g, pal, flip), x, y); return; }
  g.forEach((row, r) => [...row].forEach((ch, i) => { if (pal[ch]) lrect(x + (flip ? row.length - 1 - i : i), y + r, 1, 1, pal[ch]); }));
}

// ---------- Hubert ----------
/** His crown's leaves from the foot of the pot, and the ones that care brings,
 *  in the order they come. */
const CROWN = [[-1, -33], [-6, -31], [4, -31], [-10, -27], [8, -27], [-4, -27], [2, -28], [-12, -22], [10, -22], [-7, -23], [5, -23], [0, -24], [-10, -18], [8, -18], [-4, -19], [3, -19]];
const NEW = [[-3, -38], [3, -37], [-8, -35], [8, -34], [0, -42], [-14, -28], [13, -27], [-5, -44], [5, -42], [-13, -34], [12, -34], [1, -47]];
export const GROWN = NEW.length;
/** By how dry he is: standing, hanging a little, hanging, withered. */
const GREEN = [['#3f9a4a', '#5cc264'], ['#5b9444', '#7fb556'], ['#7f8f3c', '#a2a14c'], ['#94823a', '#b39a48']];
export const WITHERED = GREEN.length - 1;
const FALLEN = [[-11, 1], [8, 2], [-8, 3], [12, 0], [4, 3]];
/** The room he needs round the foot of his pot: left, right, up, down. */
export const HUBERT_ROOM = { left: 26, right: 28, up: 60, down: 5 };
function paintHubert(R, { dry, grow, turn, shake, tag, note, wet }) {
  const up = Math.min(8, Math.round(grow * 0.7)), [G1, G2] = GREEN[dry];
  R(-7, -9, 14, 9, INK); R(-6, -8, 12, 7, '#b5653a'); R(-6, -8, 12, 1, wet ? '#5a3420' : '#8a4a2a');
  // his name on the pot
  if (tag) { R(-5, -6, 10, 4, '#f4f4ef'); for (const [x, y, w, h] of [[-4, -5, 1, 2], [-2, -5, 1, 2], [0, -5, 2, 1], [3, -5, 1, 2]]) R(x, y, w, h, '#3b4250'); }
  R(0, -30 - up, 2, 22 + up, '#6b4a2f');
  if (dry < 2) { R(-5, -20, 5, 1, '#6b4a2f'); R(2, -23, 5, 1, '#6b4a2f'); }
  const leaf = ink => ([dx, dy], i) => {
    const side = dx < 0 ? -1 : 1, fall = [0, 2, 5, 8][dry] + (dry ? i % 2 : 0), far = dry >= 2 ? -Math.sign(dx) : 0, c = i % 3 ? G1 : G2;
    const x = dx + far + turn * (dy < -24 ? 4 : 2) + (shake ? (i % 2 ? 1 : -1) : 0), y = dy - up + fall;
    if (dry >= 2) { if (ink) R(x - 1, y - 1, 4, 7, INK); else { R(x, y, 2, 5, c); R(x, y + 4, 1, 1, G1); } }
    else if (dry === 1) { if (ink) R(x - 1, y - 1, 6, 6, INK); else { R(x, y, 4, 4, c); R(x + (side > 0 ? 3 : 0), y, 1, 1, G1); R(x + 1, y + 1, 1, 2, G2); } }
    else if (ink) { R(x - 1, y, 8, 3, INK); R(x, y - 1, 6, 5, INK); } else { R(x, y, 6, 2, c); R(x + 1, y + 2, 4, 1, G1); R(x + (side > 0 ? 3 : 1), y, 2, 1, i % 3 ? G2 : '#8ad98a'); }
  };
  // the outline of all of them first, so that the crown is one thing
  const all = [...CROWN.slice(0, dry === WITHERED ? 11 : 16), ...NEW.slice(0, grow)];
  all.forEach(leaf(true)); all.forEach(leaf(false));
  R(0, -16, 2, 8, '#6b4a2f');
  // 'Wasser-Beauftragter gesucht' (sq_plant_1), on the trunk until he has one
  if (note) { R(-1, -16, 6, 6, INK); R(0, -15, 4, 4, '#f6e27a'); R(1, -14, 2, 1, '#a08f4c'); }
  FALLEN.slice(0, [0, 0, 2, 5][dry]).forEach(([x, y]) => R(x, y, 2, 1, '#a8963c'));
}
/** Hubert at the foot of his pot: `dry` 0 to WITHERED, `grow` up to GROWN new
 *  leaves, `turn` -2 to 2 which way his crown leans. */
export function drawHubert(x, y, how) {
  if (!SHEETS.kept) { paintHubert((a, b, w, h, c) => lrect(x + a, y + b, w, h, c), how); return; }
  const { left, right, up, down } = HUBERT_ROOM, key = `hubert${how.dry}|${how.grow}|${how.turn}|${+!!how.shake}${+!!how.tag}${+!!how.note}${+!!how.wet}`;
  lx.drawImage(stamp(key, left + right, up + down, p => paintHubert((a, b, w, h, c) => p(a + left, b + up, w, h, c), how)), x - left, y - up);
}
/** Water on its way from a can's spout at (x, y) down to `to`. */
export function drawWater(x, y, to, t) {
  for (let i = 0; i < 5; i++) { const k = (t * 2.2 + i / 5) % 1; lrect(x + (i % 3) - 1 + Math.round(k * 2), Math.round(y + (to - y) * k * k), 1, 2, i % 2 ? '#8fd0f0' : '#c4e8fa'); }
}
/** The can by itself, tipped, for when nobody has a hand free. */
const CAN = ['.OOO........', 'O...O.......', 'O.OOOOO.....', 'OOggGGGO....', '.OGGGGGGO.OO', '.OGGGGGGOOGO', '..OGGGGGGGO.', '..OGGGOOOO..', '...OOO......'], CAN_PAL = { O: INK, G: '#4f9a6a', g: '#7fc69a' };
export const drawCan = (x, y) => put(CAN, CAN_PAL, x, y);
/** What ran over: a puddle at the foot of the pot, 0 to 1. */
export function drawPuddle(x, y, k) {
  const w = Math.round(6 + 14 * k);
  lrect(x - Math.floor(w / 2), y + 1, w, 1, 'rgba(120,190,225,0.55)'); lrect(x - Math.floor(w / 2) + 2, y + 2, w - 5, 1, 'rgba(120,190,225,0.4)'); lrect(x - 2, y + 1, 3, 1, 'rgba(230,246,255,0.8)');
}

// ---------- the plane ----------
/** Nose up in the lamp with its tail hanging out; flat on an edge; in the air;
 *  and far off. */
const PLANE = {
  stuck: ['.oo........', '.oWoo......', '..oWWoo....', '..osWWWoo..', '...osWWWWo.', '...oosWWWWo', '....o.osWWo', '........ooo'],
  flat: ['........oo.', '.....ooWWo.', '.oooWWWWWo.', 'oWWWWWWWWWo', '.oossssssso', '...ooooooo.'],
  air: ['oo.........', 'oWWooo.....', '.osWWWWooo.', '..osWWWWWWo', '...oossssoo', '.....oooo..'],
  far: ['oWo..', '.oWWo', '..oo.']
};
const PAPER = { W: '#f7f7f2', s: '#b9c1cb', o: '#5c6474' };
export const PLANE_SIZE = { w: 11, h: 8 };
export const drawPlane = (how, x, y, flip = false) => put(PLANE[how], PAPER, x, y, flip);

// ---------- the duck ----------
const DUCK = ['..OOO...', '.OYkYO..', '.OYYTT..', 'OOYYO.O.', 'OYYYYYYO', 'OYYyyYYO', '.OOOOOO.'], SQUASHED = ['..OOO...', '.OYkYTT.', 'OOYYYOOO', 'OYYyyYYO', '.OOOOOO.'];
const SMALL = ['.OOO.', 'OYkYT', 'OYYO.', 'OYYYO', '.OOO.'], RUBBER = { O: INK, Y: '#f6cf3c', y: '#d9a92a', k: INK, T: '#e8772e' };
export const DUCK_SIZE = { w: 8, h: 7 };
/** The duck standing on `y`; `afloat` she shows no more than sticks out of the water. */
export function drawDuck(x, y, { squashed = false, afloat = false } = {}) {
  const g = squashed ? SQUASHED : afloat ? AFLOAT : DUCK;
  put(g, RUBBER, x - 4, y - g.length);
}
const AFLOAT = DUCK.slice(0, 5);
export const DUCKLING = { w: 5, h: 5 };
export const drawDuckling = (x, y) => put(SMALL, RUBBER, x - 2, y - SMALL.length);
