import { rng } from '../core/util.js';
import { WW, phase } from '../sim/world.js';
import { WEATHER } from '../sim/weather.js';
import { W, clock, env } from '../sim/state.js';
import { INK, PLANT, PLANT_PAL, lx } from './sprites.js';
import { HANDSET, chair, onCall } from './figures.js';
import { BAYER, FONT, G, R, ROOF_SNOW, WIDE, box, bx, cityOf, clouds, drawWindow, grid0, signWidth, skyOf, text3 } from './rooms.js';
import { EYE_LINE, town } from './town.js';
import { drawOwn } from './own.js';
import { itemShade } from './shade.js';
import { CUPS, LIVED, freshCoffee, lunchHot, steamOff } from './lived.js';
import { snowLevel } from '../sim/snow.js';
import { treeLook } from '../sim/season.js';
import { hooks } from '../core/hooks.js';

// Painters for the floors beyond the IT floor, in its style and its numbers:
// the slab spanAt 18, the ceiling void to 40, panels to 44, the wall to 112 (G),
// the floor to 190, and things against the wall standing spanAt 121 (G.foot).
//
// Two kinds. What only hangs or stands against the wall is painted once into
// the floor's background (R and box, which draw into bx). What somebody can
// stand behind (a desk, a counter, a car) is an item: drawn every goldFrame into
// lx and sorted by depth with the people, as the desks on the IT floor are.

// ---------- the shell: slab, ceiling, walls, the floor itself ----------
export function slab(x0, x1) {
  R(x0, 18, x1 - x0, 8, '#7d828c');
  for (let x = x0 - 8; x < x1; x += 5) for (let i = 0; i < 6; i++) if (x + i >= x0 && x + i < x1) R(x + i, 19 + i, 1, 1, '#6e737d');
  R(x0, 18, x1 - x0, 1, '#5d626c'); R(x0, 25, x1 - x0, 1, '#5d626c');
}
// the void above the ceiling and the panels under it; a basement shows its pipes instead
export function ceiling(x0, x1, kind = 'office') {
  R(x0, 26, x1 - x0, 14, '#1c2131');
  if (kind === 'basement') {
    R(x0, 29, x1 - x0, 4, '#6d7480'); R(x0, 29, x1 - x0, 1, '#8a919c'); R(x0, 35, x1 - x0, 3, '#7a5a3a'); R(x0, 35, x1 - x0, 1, '#9a7a52');
    for (let x = x0 + 24; x < x1; x += 60) { R(x, 28, 3, 6, '#4b5260'); R(x + 20, 34, 3, 5, '#4b5260'); }
    R(x0, 40, x1 - x0, 4, '#8d939b'); R(x0, 43, x1 - x0, 1, '#6f757d');
    return;
  }
  R(x0, 28, x1 - x0, 7, '#59616f'); R(x0, 28, x1 - x0, 1, '#6f7886'); R(x0, 34, x1 - x0, 1, '#454c59');
  for (let x = x0 + 18; x < x1; x += 40) R(x, 28, 1, 7, '#3e4552');
  R(x0, 38, x1 - x0, 1, '#a33a3a'); for (let x = x0 + 30; x < x1; x += 60) R(x, 38, 1, 3, '#a33a3a');
  if (kind === 'concrete') { R(x0, 40, x1 - x0, 4, '#9aa0a8'); R(x0, 43, x1 - x0, 1, '#7d838b'); return; }
  R(x0, 40, x1 - x0, 4, '#d9dde0'); for (let x = x0; x < x1; x += 20) R(x, 40, 1, 4, '#b8bec4'); R(x0, 43, x1 - x0, 1, '#aab1b8');
}
export function wall(x0, x1, col, shade = '#00000022') {
  R(x0, G.ceil, x1 - x0, G.base - G.ceil, col);
  R(x0, G.ceil, x1 - x0, 2, shade); R(x0, G.base - 2, x1 - x0, 2, shade);
  R(x0, G.base - 6, x1 - x0, 1, shade);
}
// a wooden panel on the lower half of a wall
export function wainscot(x0, x1, col = '#9a7350') {
  R(x0, 86, x1 - x0, G.base - 86, col); R(x0, 86, x1 - x0, 1, '#00000033');
  for (let x = x0 + 12; x < x1; x += 24) R(x, 88, 1, G.base - 90, '#00000022');
}
// the wall cut where two rooms meet, as on the IT floor
export function cutWall(px) {
  R(px, G.ceil, 8, G.base - G.ceil, '#a3abb5'); R(px, G.ceil, 1, G.base - G.ceil, INK); R(px + 7, G.ceil, 1, G.base - G.ceil, INK);
  R(px + 1, G.base - 3, 6, 3, '#8a929c');
}
export function outerWall(x, side) {
  R(x, G.ceil, 7, G.base - G.ceil, '#b3beae'); R(side < 0 ? x + 7 : x - 1, G.ceil, 1, G.base - G.ceil, '#a1ac9c');
}
export function lampHousing(x) { R(x, 44, 64, 2, '#5c6474'); R(x + 4, 46, 56, 1, '#9aa3ad'); }

// The floor in perspective, as drawFloor does it for the IT floor, one style
// per room: { x0, x1, kind, A, B } with A and B as [r, g, b]. Kinds: tile,
// carpet, wood, concrete, raised (the server room's plates), asphalt, gravel.
export function floorStrip(spans, seed = 3) {
  const fh = 190 - G.base, img = bx.createImageData(WW, fh), d = img.data, hr = rng(seed);
  const spanAt = x => spans.find(s => x < s.x1) || spans[spans.length - 1];
  for (let yy = 0; yy < fh; yy++) {
    const dz = G.base + yy - 20, v = 1900 / dz, row = Math.floor(v), rowNext = Math.floor(1900 / (dz + 1));
    for (let x = 0; x < WW; x++) {
      const { x0, x1, kind, A, B } = spanAt(x), midX = (x0 + x1) / 2, u = (x - midX) / dz;
      let c = A, speck = 0.03, k = 1 - Math.max(0, 1 - yy / 7) * 0.22;
      if (kind === 'tile') c = ((Math.floor(u * 8) + row) & 1) ? A : B;
      else if (kind === 'carpet') { c = (Math.floor(v * 0.7) & 1) ? A : B; speck = 0.16; }
      else if (kind === 'wood') { const plank = Math.floor(v * 1.5); c = (Math.floor(u * 3 + (plank & 1) * 0.5) & 1) ? A : B; if (plank !== Math.floor(1900 / (dz + 1) * 1.5)) k *= 0.88; }
      else if (kind === 'concrete') { speck = 0.22; if (Math.floor(v * 0.35) !== Math.floor(rowNext * 0.35)) k *= 0.92; }
      else if (kind === 'raised') { const cu = Math.floor(u * 10); c = ((cu + Math.floor(v * 1.6)) & 1) ? A : B; if (cu !== Math.floor((x + 1 - midX) / dz * 10)) k *= 0.8; }
      else if (kind === 'asphalt') speck = 0.3;
      else if (kind === 'gravel') { speck = 0.5; c = hr() < 0.5 ? A : B; }
      if (hr() < speck) k *= 0.92;
      for (const s of spans) if (s.x0 > 0 && x >= s.x0 - 4 && x < s.x0 + 4) k *= 0.88;
      const o = (yy * WW + x) * 4;
      d[o] = c[0] * k; d[o + 1] = c[1] * k; d[o + 2] = c[2] * k; d[o + 3] = 255;
    }
  }
  bx.putImageData(img, 0, G.base);
}

// ---------- the doors every floor has ----------
export function liftFrame(label = '') {
  box(315, 61, 36, 51, '#9aa4ae'); R(318, 64, 30, 48, '#1d2230');
  box(323, 53, 20, 7, '#1a1e26');
  box(353, 84, 5, 9, '#c9cfd6'); R(354, 86, 3, 2, '#9aa3ad'); R(354, 89, 3, 2, '#9aa3ad');
  if (label) text3(bx, label, 309, 54, '#5c6474');
}
export function stairDoor() {
  box(458, 64, 30, 48, '#9aa4ae'); box(461, 67, 24, 45, '#7f9a8c'); R(463, 69, 20, 41, '#8fab9c'); R(480, 89, 3, 2, '#c9cfd6'); box(468, 72, 10, 9, '#c9e8f7');
  box(463, 55, 19, 7, '#2f9e5b'); text3(bx, 'EXIT', 465, 56, '#eafff1');
}
// lift B's door in the east wall, onto the hoist outside
export function hoistDoor() {
  R(886, 62, 14, 50, '#6d747e'); box(887, 64, 12, 48, '#c9a227'); for (let y = 66; y < 110; y += 6) R(888, y, 10, 3, '#2a2f38');
  R(886, 58, 14, 3, '#d9a520'); for (let x = 886; x < 900; x += 4) R(x, 58, 2, 3, '#1c1f2b');
}

// ---------- things against the wall ----------
// the back-wall window of the IT floor, put where it is wanted
// the boss's five hundred litres of koi (boss_flood), on a stand by the window
export function aquarium(x) {
  box(x, 82, 40, 22, '#3d6f8f'); R(x + 1, 83, 38, 3, '#9fd3e6'); R(x + 1, 100, 38, 3, '#c9b27a');
  R(x + 5, 92, 1, 8, '#2f9e5b'); R(x + 6, 95, 1, 5, '#3f9a63'); R(x + 33, 90, 1, 10, '#2f9e5b'); R(x + 34, 93, 1, 7, '#3f9a63');
  R(x + 12, 91, 4, 2, '#e0702a'); R(x + 16, 91, 1, 2, '#f4f4ef'); R(x + 24, 95, 4, 2, '#f4f4ef'); R(x + 23, 95, 1, 2, '#e0702a');
  box(x + 2, 104, 36, 17, '#4a2a16'); R(x + 4, 107, 32, 1, '#5c3a22'); R(x + 18, 111, 4, 1, '#c9a227');
}
// the ground floor's toilet, next to the lift: the gala's station behind the wall
export function wcDoor(x) {
  box(x, 66, 18, 46, '#9aa4ae'); box(x + 2, 68, 14, 44, '#c9cfd6'); R(x + 4, 70, 10, 40, '#d6dadd'); R(x + 12, 90, 2, 2, '#5c6474');
  box(x + 2, 57, 14, 7, '#28365a'); text3(bx, 'WC', x + 4, 58, '#f4f4ef');
}
export function windowAt(x, ph, floor, cactus = false) { bx.save(); bx.translate(x - 213, 0); drawWindow(ph, cactus, x - 213, floor); bx.restore(); }
// where the plants of the floor being painted stand: building.js empties it
// before each floor and keeps a copy (PLANTS), so a click can find them
export const POTS = [];
export function plantAt(x, y = 104) { grid0(PLANT, PLANT_PAL, x, y); POTS.push({ x, y }); }
export function cabinet(x, tall = false) {
  const top = tall ? 80 : 92, h = 121 - top;
  box(x, top, 15, h, '#a7b0b8');
  for (let y = top + 8; y < 119; y += 9) { R(x + 1, y, 13, 1, '#8a939c'); R(x + 6, y - 5, 3, 1, '#6d7680'); }
}
// Aktenordner: a shelf of lever-arch files, spines out, each with its label
// and its finger hole. Colours repeat the way an office buys them.
export const FILES = ['#2f5f9e', '#2f5f9e', '#c0392b', '#2f9e5b', '#2f5f9e', '#e0a91a', '#2f5f9e', '#7f8c8d', '#2f9e5b', '#c0392b'];
export function folderShelf(x, w, top, seed = 1) {
  const r = rng(seed), rows = Math.floor((121 - top - 2) / 17);
  box(x, top, w, 121 - top, '#8a6a46');
  for (let i = 0; i < rows; i++) {
    const y = top + 2 + i * 17;
    R(x + 1, y + 15, w - 2, 2, '#6b5038');
    let fx0 = x + 2;
    while (fx0 < x + w - 4) {
      if (r() < 0.12) { fx0 += 3; continue; }
      const fw = 3 + (r() < 0.3 ? 1 : 0), col = FILES[Math.floor(r() * FILES.length)];
      const lean = fx0 + fw > x + w - 2;
      if (lean) break;
      R(fx0, y + 1, fw, 14, col); R(fx0, y + 1, 1, 14, '#00000033');
      R(fx0, y + 3, fw, 4, '#f4f4ef'); R(fx0 + 1, y + 10, fw - 2, 2, '#1c1f2b');
      fx0 += fw;
    }
  }
}
export function bookshelf(x, w, top, seed = 2) {
  const r = rng(seed);
  box(x, top, w, 121 - top, '#6b4a2f');
  for (let y = top + 2; y < 118; y += 12) {
    R(x + 1, y + 10, w - 2, 2, '#4a311d');
    for (let bx0 = x + 2; bx0 < x + w - 3;) { const bw = 2 + Math.floor(r() * 2), bh = 7 + Math.floor(r() * 3); R(bx0, y + 10 - bh, bw, bh, ['#7a2f2f', '#2f4f7a', '#3f6b3a', '#a08040', '#5a3a6b'][Math.floor(r() * 5)]); bx0 += bw + (r() < 0.15 ? 2 : 0); }
  }
}
export function poster(x, y, w, h, fill, lines, ink = INK) {
  box(x, y, w, h, fill);
  lines.forEach((s, i) => text3(bx, s, x + Math.max(2, Math.floor((w - signWidth(s) + 1) / 2)), y + 3 + i * 7, ink));
}
export function goldFrame(x, y, w, h, inside) { box(x, y, w, h, '#c9a227'); R(x + 2, y + 2, w - 4, h - 4, inside); }
export function portrait(x, y) {
  goldFrame(x, y, 16, 20, '#2c3e50');
  R(x + 5, y + 5, 6, 6, '#efc4a0'); R(x + 5, y + 4, 6, 2, '#c9cbcf'); R(x + 4, y + 11, 8, 7, '#4a5160'); R(x + 7, y + 11, 2, 4, '#9b2c2c');
}
/** The cards on a kanban board painted at (x, y): [x, y, colour, column]
 *  (render/pokes-rooms.js pushes one of them on). */
export function kanbanCards(x, y, seed = 4) {
  const r = rng(seed);
  return Array.from({ length: 14 }, () => { const col = Math.floor(r() * 3), row = Math.floor(r() * 5), cx = x + 3 + col * 17 + Math.floor(r() * 6); return [cx, y + 3 + row * 5, ['#f6e27a', '#f08fb8', '#9fd3ef', '#a8e6a1'][Math.floor(r() * 4)], col]; });
}
export function kanban(x, y, seed = 4) {
  box(x, y, 52, 30, '#f4f6f7');
  for (const cx of [x + 17, x + 34]) R(cx, y + 2, 1, 26, '#c9d2da');
  for (const [cx, cy, c] of kanbanCards(x, y, seed)) R(cx, cy, 4, 4, c);
}
export function flipchart(x) {
  R(x + 2, 76, 1, 45, '#5c6474'); R(x + 15, 76, 1, 45, '#5c6474'); R(x + 8, 76, 1, 45, '#5c6474');
  box(x, 70, 18, 24, '#f4f4ef'); R(x + 3, 75, 10, 1, '#3b6ea8'); R(x + 3, 79, 7, 1, '#3b6ea8'); R(x + 3, 83, 11, 1, '#d94141'); R(x + 9, 86, 5, 4, '#2f9e5b');
}
export function screenTV(x, y, w = 40, h = 22) { box(x, y, w, h, '#1a1e26'); R(x + 2, y + 2, w - 4, h - 4, '#24324a'); R(x + w / 2 - 1, y + h, 2, 3, '#3b4250'); }
/** Where a pinboard's five notes hang, and their colours: [x, y, colour]
 *  (render/pokes.js lets one of them go). */
export function pinboardNotes(x, y, seed = 5) {
  const r = rng(seed);
  return Array.from({ length: 5 }, (_, i) => [x + 3 + Math.floor(r() * 21), y + 3 + Math.floor(r() * 12), ['#f6e27a', '#f4f4ef', '#f08fb8', '#bfe3ff'][i % 4]]);
}
export function pinboard(x, y, seed = 5) {
  box(x, y, 31, 22, '#b88b5a');
  for (const [px, py, col] of pinboardNotes(x, y, seed)) { box(px, py, 7, 7, col); R(px + 3, py, 1, 1, '#d94141'); }
}
// ---------- for whoever looks closely ----------
/** The small letters and marks a handwritten note needs, beside the sign
 *  font (rooms.js FONT), which has neither: no sign uses them, and a glyph
 *  added there would change a sign that has the character today. */
export const NOTE_GLYPHS = {
  '.': '000000000000100', '=': '000111000111000',
  u: '000101101101011', s: '000011100001110', c: '000011100100011', h: '100110101101101', e: '000011111100011', l: '110010010010111'
};
/** Text in the sign font with the note's glyphs, through any rectangle painter (R, lrect). */
export function noteText(paint, s, x, y, col) {
  let cx = x;
  for (const ch of s) {
    if (ch === ' ') { cx += 3; continue; }
    const g = NOTE_GLYPHS[ch] || WIDE[ch] || FONT[ch], w = WIDE[ch] ? 5 : 3;
    if (g) for (let i = 0; i < g.length; i++) if (g[i] === '1') paint(cx + (i % w), y + Math.floor(i / w), 1, 1, col);
    cx += ch === '.' ? 2 : w + 1;
  }
  return cx;
}
export const noteWidth = s => [...s].reduce((w, ch) => w + (ch === ' ' ? 3 : ch === '.' ? 2 : WIDE[ch] ? 6 : 4), 0) - 1;
/** The plate beside the stairwell door: the floor counted by the layers of the OSI model. */
export function layerPlate(x, layer, paint = R) {
  paint(x, 64, 9, 7, INK); paint(x + 1, 65, 7, 5, '#3b4250');
  noteText(paint, 'L' + layer, x + 1, 65, '#f4f4ef');
}
/** A note stuck to something: one line or several, in ink. */
export function stickyNote(x, y, lines, paper = '#f6e27a') {
  const w = Math.max(...lines.map(noteWidth)) + 4, h = lines.length * 6 + 3;
  R(x + 1, y + 1, w, h, '#00000026'); R(x, y, w, h, paper); R(x, y, w, 1, '#ffffff55');
  lines.forEach((l, i) => noteText(R, l, x + 2, y + 2 + i * 6, INK));
}
/** A room's door off the corridor, its number on a plate, a glass strip in the leaf. */
export function roomDoor(x, label) {
  box(x, 64, 26, 48, '#9aa4ae'); box(x + 3, 67, 20, 45, '#b8a07a'); R(x + 5, 69, 16, 41, '#c6ae86');
  box(x + 6, 72, 5, 20, '#3b4250'); R(x + 18, 89, 3, 2, '#5c6474');
  const w = noteWidth(label) + 4; box(x + 13 - (w >> 1), 55, w, 9, '#f4f4ef'); noteText(R, label, x + 15 - (w >> 1), 57, INK);
}
/** The alarm panel by the door: a small display and its keys. */
export function alarmPad(x, y) {
  box(x, y, 10, 13, '#d9dde2'); R(x + 2, y + 2, 6, 2, '#2f6f4a');
  for (let i = 0; i < 9; i++) R(x + 2 + (i % 3) * 2, y + 5 + Math.floor(i / 3) * 2, 1, 1, '#5c6474');
  R(x + 8, y + 5, 1, 1, '#d94141');
}
/** Two dials on the cooling unit, blue and red, what somebody wrote above
 *  them, once the player has read it (sim/known.js), and the second note under
 *  the red one, once Egon and Müller have put it there. */
export function coolingDials(x, lines, read = true, second = null) {
  if (read) stickyNote(x + 3, 80, lines, '#f4f4ef');
  if (second) stickyNote(x + 4, 103, second, '#f4f4ef');
  for (const [dx, col] of [[6, '#3b82c4'], [17, '#d94141']]) { box(x + dx, 96, 5, 5, '#5c6474'); R(x + dx + 1, 97, 3, 3, col); }
}
// the square clocks, by the floor they hang on: the face is painted, the
// hands go live (render/house.js drawWallClock)
export const WALL_CLOCKS = { og1: { x: 542, y: 63 }, og3: { x: 646, y: 60 } };
export function wallClock(f) { const { x, y } = WALL_CLOCKS[f]; box(x - 4, y - 4, 9, 9, '#f4f4ef'); }
// the time clock by the lift: a dial, the slot under it and its little lamp,
// and the rack with everybody's card below. Its hands and its lamp are drawn
// live (render/house.js drawTimeClock).
export function timeClock(x, y) {
  box(x, y, 13, 18, '#8a6a46'); R(x + 1, y + 1, 11, 1, '#a8825a');
  R(x + 3, y + 2, 7, 9, INK); R(x + 2, y + 3, 9, 7, INK); R(x + 3, y + 3, 7, 7, '#f4f4ef');
  R(x + 3, y + 13, 7, 2, INK); R(x + 4, y + 13, 5, 1, '#c9cfd6');
  box(x, y + 20, 13, 11, '#5c6474'); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R(x + 2 + j * 3, y + 22 + i * 3, 2, 2, (i + j) % 4 === 2 ? '#3b4250' : '#e9e4d6');
}
/** What the cellar's window shows, at the height of the car park's tyres: the
 *  sky of all the other windows, and a strip of the verge under it. */
export function cellarSky(x, y) {
  const ph = phase(env.time), grey = WEATHER.now !== 'clear';
  lrect(x + 2, y + 2, 20, 6, ph === 'night' ? '#1d2740' : ph === 'evening' ? (grey ? '#a88a80' : '#e0a878') : grey ? '#aab6c0' : '#b9dcf2');
  lrect(x + 2, y + 8, 20, 2, ph === 'day' ? (grey ? '#6c7a62' : '#7f9a6a') : '#2a3a34');
  if (snowLevel()) { lrect(x + 2, y + 8 - (snowLevel() > 1 ? 1 : 0), 20, 1, ROOF_SNOW[ph][0]); if (snowLevel() > 1) lrect(x + 2, y + 8, 20, 2, ROOF_SNOW[ph][0]); }
  if (ph === 'day' && !grey) lrect(x + 4, y + 3, 5, 1, '#e6f4fc');
}
export function bench(x, w = 30) { R(x, 108, w, 3, INK); R(x + 1, 109, w - 2, 1, '#8a6a46'); R(x + 2, 111, 2, 10, INK); R(x + w - 4, 111, 2, 10, INK); R(x, 100, w, 2, '#6b5038'); R(x + 2, 102, 2, 6, INK); R(x + w - 4, 102, 2, 6, INK); }
export function bin(x) { box(x, 108, 9, 13, '#5c6474'); R(x + 1, 109, 7, 1, '#7d848f'); }
export function fireExtinguisher(x) { box(x, 98, 6, 14, '#c0392b'); R(x + 1, 95, 4, 3, INK); R(x + 1, 101, 4, 3, '#f4f4ef'); }
export function hazard(x0, x1, y) { for (let x = x0; x < x1; x += 6) { R(x, y, 3, 3, '#e0a91a'); R(x + 3, y, 3, 3, INK); } }
export function rackStatic(x) {
  box(x, 66, 26, 55, '#22262e'); R(x + 2, 68, 22, 1, '#3a404c');
  for (let y = 72; y < 116; y += 6) { R(x + 3, y, 20, 4, '#2c313b'); R(x + 4, y + 1, 10, 1, '#4a5263'); }
  R(x, 119, 26, 2, '#111317');
}
export function coolingUnit(x) {
  box(x, 74, 28, 47, '#d9dde2'); for (let y = 80; y < 112; y += 3) R(x + 3, y, 22, 1, '#9aa3ad');
  box(x + 8, 112, 12, 6, '#5c6474'); R(x + 10, 114, 8, 1, '#5dff8a');
}
export function fuseBox(x) {
  box(x, 70, 22, 26, '#9aa3ad'); R(x + 2, 72, 18, 22, '#7d848f');
  for (let i = 0; i < 6; i++) R(x + 4 + i * 3, 76, 1, 5, i === 4 ? '#d94141' : INK);
  R(x + 6, 86, 10, 6, '#e0a91a'); R(x + 10, 87, 2, 4, INK);
}
/** The tools on Egon's pegboard: [from its left edge, length, colour]. */
export const PEG_TOOLS = [[6, 12, '#9aa3ad'], [14, 9, '#c0392b'], [22, 14, '#5c6474'], [31, 8, '#e0a91a'], [40, 11, '#9aa3ad'], [50, 7, '#2f5f9e']];
export function pegboard(x, w) {
  box(x, 64, w, 26, '#c9a46a');
  for (let px = x + 3; px < x + w - 2; px += 4) for (let py = 67; py < 88; py += 4) R(px, py, 1, 1, '#8a6a46');
  for (const [dx, h, col] of PEG_TOOLS) if (dx < w - 4) { R(x + dx, 68, 2, h, col); R(x + dx - 1, 68, 4, 2, col); }
}
/** The accounts' adding machine on the cabinet at `x`, a roll of paper at
 *  its back (render/pokes.js lets the strip grow). */
export const ADDER = { x: 650, top: 84, body: '#8a8f80' };
export function addingMachine() {
  const { x, top, body } = ADDER;
  box(x, top, 13, 8, body); R(x + 1, top + 1, 11, 2, '#a3a897');
  for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) R(x + 2 + c * 2, top + 4 + r * 2, 1, 1, '#2a3039');
  R(x + 10, top + 4, 1, 3, '#c0392b');
  box(x + 3, top - 3, 7, 4, '#f4f4ef'); R(x + 5, top - 2, 3, 1, '#d6dadd');
}
export function sheeting(x0, x1) {
  for (let x = x0; x < x1; x++) { const f = Math.sin(x * 0.7) * 0.5 + 0.5; R(x, 44, 1, 77, f > 0.7 ? '#e9ecefcc' : f > 0.3 ? '#d6dadfb3' : '#c3c8ce99'); }
  hazard(x0, x1, 60);
}
export function ladderStatic(x) { for (const lx0 of [x, x + 10]) { R(lx0, 76, 2, 45, INK); R(lx0, 77, 1, 43, '#c9a14a'); } for (let y = 80; y < 120; y += 6) R(x + 1, y, 10, 1, '#c9a14a'); }
export function buckets(x) { for (const [dx, col] of [[0, '#f4f4ef'], [11, '#e0a91a'], [5, '#3b82c4']]) { box(x + dx, dx === 5 ? 104 : 110, 10, 11, col); R(x + dx + 1, dx === 5 ? 105 : 111, 8, 1, '#00000033'); } }
/** The old snack machine at the back of the third floor, as the window of
 *  src/components/VendingView.svelte lists it: twelve coils in three rows,
 *  next to nothing on them. Where the coils stand, for render/pokes.js. */
export const SNACK = { top: 76, w: 24, h: 45, glass: '#3e4960', coil: (r, c) => [4 + c * 3, 15 + r * 8] };
// Unplugged since the renovation, its plug on the floor beside it, and the
// club's rules taped to the inside of the pane (sq_kevin_geheim_2). Its red and
// its back are the window's (VendingView.svelte), held by the week suite.
export function snackMachine(x) {
  const t = SNACK.top, at = (r, c) => { const [dx, dy] = SNACK.coil(r, c); return [x + dx, t + dy]; };
  box(x, t, SNACK.w, SNACK.h, '#c9433b');
  // the head, where its name lit up once
  R(x + 1, t + 1, 22, 5, '#d9584e'); R(x + 4, t + 3, 12, 1, '#f3a498'); R(x + 18, t + 3, 3, 1, '#f3a498');
  box(x + 2, t + 7, 15, 27, SNACK.glass);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const [cx, cy] = at(r, c); R(cx - 1, cy + 1, 3, 1, '#647390'); R(cx, cy, 2, 1, '#aab4c6'); }
  // what is left on them: three of the same pack (A1, A2, B1), a chewing gum
  // lying across (A4), the printout (B3), and something at the back of C4
  for (const [r, c] of [[0, 0], [0, 1], [1, 0]]) { const [cx, cy] = at(r, c); R(cx, cy - 4, 2, 4, '#2f5f9e'); R(cx, cy - 4, 2, 1, '#6aa6e0'); }
  { const [cx, cy] = at(0, 3); R(cx - 1, cy - 1, 3, 1, '#f49ac8'); }
  { const [cx, cy] = at(1, 2); R(cx, cy - 4, 2, 4, '#e9ecef'); R(cx, cy - 2, 2, 1, '#9aa1ab'); }
  { const [cx, cy] = at(2, 3); R(cx, cy - 2, 2, 2, '#1f2430'); }
  // the rules, inside the glass with tape, over the empty C1
  { const [cx, cy] = at(2, 0); R(cx - 1, cy - 6, 5, 6, '#efe7cc'); R(cx, cy - 7, 3, 1, '#d6dde2'); R(cx, cy - 4, 3, 1, '#9a8f76'); R(cx, cy - 2, 2, 1, '#9a8f76'); }
  // the pane's sheen
  for (let i = 0; i < 6; i++) R(x + 13 - i, t + 9 + i * 2, 1, 2, '#55617c');
  // the panel: the display dark, the keys, the coin slot, the return
  R(x + 18, t + 8, 4, 3, '#141a20');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) R(x + 18 + c * 2, t + 13 + r * 2, 1, 1, '#c9cfd6');
  R(x + 19, t + 21, 2, 3, '#141a20'); R(x + 18, t + 27, 4, 1, '#8f2a26');
  // the flap
  box(x + 2, t + 36, 15, 6, '#6e2320'); R(x + 3, t + 37, 13, 1, '#8f2a26');
  // the cable out of its side, and the plug lying beside it
  R(x + 24, t + 39, 1, 1, INK); R(x + 25, t + 40, 1, 3, INK); R(x + 26, t + 43, 3, 1, INK); R(x + 29, t + 42, 3, 2, '#c9cfd6'); R(x + 32, t + 42, 1, 1, '#9aa3ad');
}
/** Behind the canteen's counter: the upright freezer at its left end, frost
 *  on its door, and the steel worktop the microwave stands on. */
export function kitchenBehind() {
  box(16, 61, 20, 55, '#dfe9f0'); R(17, 62, 18, 3, '#c3d3de'); R(17, 87, 18, 1, '#b9c7d2');
  R(32, 69, 1, 12, '#7d848f'); R(32, 91, 1, 12, '#7d848f'); R(19, 67, 4, 2, '#12321f'); R(20, 67, 2, 1, '#5aa8f0');
  for (const [x, y] of [[19, 75], [24, 81], [21, 94], [27, 99]]) R(x, y, 3, 1, '#ffffff');
  box(92, 99, 44, 17, '#b9c0c7'); R(93, 100, 42, 1, '#dfe3e7');
}
export function counterBack(x0, x1) {
  box(x0, 66, x1 - x0, 20, '#cfd6dc'); for (let x = x0 + 10; x < x1 - 6; x += 22) { box(x, 70, 14, 10, '#f4f4ef'); R(x + 2, 72, 10, 3, ['#c0884a', '#3f9a63', '#d94141'][(x / 22 | 0) % 3]); }
}
export function neon(x, y, s, col = '#ff6bd5') { const w = signWidth(s) + 5; box(x, y, w, 11, '#2a1f33'); text3(bx, s, x + 3, y + 3, col); }
export function logoWall(x, y) {
  box(x, y, 64, 15, '#28365a'); R(x + 4, y + 4, 7, 7, '#c0504d'); R(x + 6, y + 6, 3, 3, '#f6d98a');
  text3(bx, 'GLOBALCORP', x + 14, y + 5, '#f6d98a');
}
export function railing(x0, x1) { R(x0, 96, x1 - x0, 2, '#4b5260'); for (let x = x0; x < x1; x += 8) R(x, 96, 1, 25, '#4b5260'); R(x0, 108, x1 - x0, 1, '#4b5260'); }
export function ashtray(x) { R(x + 3, 98, 3, 23, INK); R(x + 4, 99, 1, 21, '#9aa3ad'); box(x, 94, 9, 5, '#9aa3ad'); R(x + 2, 93, 1, 1, '#f4f4ef'); R(x + 5, 92, 1, 2, '#f4f4ef'); }
export function hvac(x) { box(x, 84, 40, 37, '#9aa3ad'); for (let y = 88; y < 116; y += 3) R(x + 3, y, 16, 1, '#7d848f'); R(x + 22, 88, 15, 15, INK); R(x + 23, 89, 13, 13, '#5c6474'); R(x + 29, 89, 1, 13, INK); R(x + 23, 95, 13, 1, INK); }
export function antenna(x) { R(x, 50, 1, 71, '#5c6474'); R(x - 6, 58, 13, 1, '#5c6474'); R(x - 4, 66, 9, 1, '#5c6474'); R(x, 49, 1, 1, '#d94141'); }
export function pillar(x) { R(x, 44, 12, 77, '#8d939b'); R(x, 44, 1, 77, '#6f757d'); R(x + 11, 44, 1, 77, '#6f757d'); R(x, 112, 12, 9, '#7d838b'); }
export function streetLamp(x) { R(x, 54, 2, 67, '#4b5260'); R(x - 6, 52, 10, 3, '#4b5260'); R(x - 5, 55, 8, 1, '#f6e27a'); }

// ---------- items: drawn every goldFrame, sorted with the people ----------
// draw into lx, so they land on the IT floor's canvas or the world's
export function lrect(x, y, w, h, col) { lx.fillStyle = col; lx.fillRect(x, y, w, h); }
/** The telephone on a desk, under the corner of its screen: a beige set, the
 *  handset across it, a lamp. `lifted`: its owner has the handset at the ear
 *  (the figure draws it: art/figures.js, the pose 'call'); `lamp`: it rings,
 *  or holds a call nobody took. */
export const PHONE_AT = [26, -16];
/** Whether somebody sitting at the desk at x has its handset at the ear. */
export const handsetLifted = (x, people) => !!people?.some(p => p.sit && onCall(p) && Math.abs(p.x - x) < 4);
export function deskPhone(x, y, lifted = false, lamp = false) {
  const px = x + PHONE_AT[0], py = y + PHONE_AT[1];
  lrect(px, py - 1, 7, 2, INK); lrect(px + 1, py, 5, 1, '#c4ba9a'); lrect(px + 3, py, lamp ? 3 : 1, 1, lamp ? '#ff4a3d' : '#7d7660');
  if (!lifted) { lrect(px, py - 3, 7, 2, INK); lrect(px + 1, py - 2, 5, 1, HANDSET); }
}
// The standing table in the IT floor's kitchen (sim/state.js KTABLE): a
// square top at the height of a hip, four legs, the two behind a step in from
// the two in front so all four show, and a bar to rest a foot on. `legs` is
// how tall they are: the traces of cof_table_1 draw it sawn down. Beech on
// black legs, chosen from three (PLAN.md, „Der Stehtisch“).
export const TABLE_LOOK = { top: '#d9b98a', edge: '#a8865a', leg: '#2e3238', hi: '#4a5058' };
export const TABLE_W = 22, TABLE_LEGS = 19;
export function standTable(x, y, legs = TABLE_LEGS) {
  const L = TABLE_LOOK, w = TABLE_W, top = y - legs - 4;
  for (const dx of [4, w - 7]) { lrect(x + dx, top + 4, 3, legs - 2, INK); lrect(x + dx + 1, top + 4, 1, legs - 3, L.leg); }
  if (legs > 12) { lrect(x + 3, y - 7, w - 6, 2, INK); lrect(x + 4, y - 7, w - 8, 1, L.hi); }
  for (const dx of [2, w - 5]) { lrect(x + dx, top + 4, 3, legs, INK); lrect(x + dx + 1, top + 4, 1, legs - 1, L.hi); }
  lrect(x, top, w, 4, INK); lrect(x + 1, top + 1, w - 2, 2, L.top); lrect(x + 1, top + 3, w - 2, 1, L.edge);
}
/** The standing table kicked in (cof_table_1); `fenced` behind barrier tape
 *  with Chantal's sign before it. Drawn by the trace and by cof_table_2c. */
// Kevin's toilet rolls taped end to end, a tube out of the rack's left side
// (its trace) and off it again once it is torn down (cof_kevin_learn_2a)
export function rollTube(L, Y) {
  for (const dx of [0, 6, 12]) {
    lrect(L + dx + 1, Y, 5, 9, INK); lrect(L + dx, Y + 1, 7, 7, INK);
    lrect(L + dx + 1, Y + 1, 5, 7, '#f4f4ef'); lrect(L + dx + 1, Y + 1, 5, 1, '#ffffff'); lrect(L + dx + 1, Y + 6, 5, 1, '#d6d8d2');
    lrect(L + dx + 2, Y + 3, 3, 1, '#e3e5de');
  }
  for (const dx of [6, 12]) lrect(L + dx, Y - 1, 1, 11, '#9aa3ad');
  lrect(L - 1, Y + 2, 2, 5, INK); lrect(L, Y + 3, 1, 3, '#a5774a');
}
export function wreckedTable(x, fenced) {
  const Y = 138, L = TABLE_LOOK;
  lrect(x + 4, Y - 19, 3, 15, INK); lrect(x + 5, Y - 19, 1, 14, L.leg);
  lrect(x + 2, Y - 19, 3, 19, INK); lrect(x + 3, Y - 19, 1, 18, L.hi);
  for (let i = 0; i < 9; i++) lrect(x + 4 + i, Y - 7 + Math.round(i * 0.6), 2, 2, INK);
  lrect(x + 15, Y - 5, 3, 5, INK); lrect(x + 16, Y - 4, 1, 4, L.hi); lrect(x + 15, Y - 6, 1, 1, INK); lrect(x + 17, Y - 7, 1, 2, INK);
  for (let i = 0; i < 24; i++) { const yy = Y - 23 + Math.round(i * 0.78); lrect(x + i, yy, 1, 4, INK); if (i > 0 && i < 23) { lrect(x + i, yy + 1, 1, 2, L.top); lrect(x + i, yy + 3, 1, 1, L.edge); } }
  lrect(x + 24, Y - 1, 15, 2, INK); lrect(x + 25, Y - 1, 13, 1, L.hi); lrect(x + 38, Y - 2, 1, 1, INK);
  for (const [dx, dy] of [[20, 1], [27, 2], [12, 1], [31, 3]]) lrect(x + dx, Y + dy, 1, 1, '#9aa3ad');
  if (!fenced) return;
  for (const px of [x - 2, x + 33]) { lrect(px, Y - 15, 3, 16, INK); lrect(px + 1, Y - 14, 1, 14, '#e9ecef'); lrect(px - 1, Y, 5, 2, INK); }
  for (let i = 0; i < 36; i += 4) lrect(x + i, Y - 13, 4, 2, i % 8 ? '#f4f4ef' : '#d93030');
  lrect(x + 6, Y - 8, 13, 9, INK); lrect(x + 7, Y - 7, 11, 7, '#f4f4ef');
  lrect(x + 8, Y - 6, 9, 1, '#3a3f46'); lrect(x + 8, Y - 4, 7, 1, '#3a3f46'); lrect(x + 8, Y - 2, 8, 1, '#3a3f46');
  lrect(x + 8, Y + 1, 2, 3, INK); lrect(x + 15, Y + 1, 2, 3, INK);
}
// The corner bench under the kitchen window (sim/state.js KBENCH), where
// cof_gabi_sad_1 sits Gabi down: a bench along the wall with two cushions,
// and its arm coming forward at the right end with a back on the outside,
// where she sits. Two pieces, so that the corner inside the L stays floor to
// stand on; the arm's top runs from the bench's seat towards the viewer.
// Beech with blue-grey cushions, chosen from three (PLAN.md, „Die Eckbank“).
export const BENCH_LOOK = { wood: '#c9a06a', dark: '#8a6a46', cushion: '#5b7290', seam: '#465a74', hi: '#7f95b0' };
export const BENCH_W = 34, ARM_W = 10;
// a cushion with its corners left out, lit along the top
export function benchPad(x, y, w, h, L) {
  lrect(x + 1, y, w - 2, h, INK); lrect(x, y + 1, w, h - 2, INK);
  lrect(x + 1, y + 1, w - 2, h - 2, L.cushion); lrect(x + 2, y + 1, w - 4, 1, L.hi); lrect(x + 2, y + h - 2, w - 4, 1, L.seam);
}
export function cornerBench(x, y) {
  const L = BENCH_LOOK, w = BENCH_W;
  lrect(x, y - 21, w + 3, 11, INK); lrect(x + 1, y - 20, w + 1, 9, L.wood); lrect(x + 1, y - 20, w + 1, 1, L.dark);
  benchPad(x + 1, y - 19, 16, 9, L); benchPad(x + 17, y - 19, 16, 9, L);
  for (const dx of [1, 16, w - 3]) lrect(x + dx, y - 6, 2, 6, INK);
  lrect(x, y - 7, w, 2, INK); lrect(x + 1, y - 7, w - 2, 1, L.dark);
  benchPad(x, y - 11, w, 5, L);
}
export function benchArm(x, y) {
  const L = BENCH_LOOK, w = ARM_W;
  for (const dx of [1, w - 3]) lrect(x + dx, y - 6, 2, 6, INK);
  lrect(x, y - 7, w + 3, 2, INK); lrect(x + 1, y - 7, w + 1, 1, L.dark);
  lrect(x, y - 17, w, 11, INK); lrect(x + 1, y - 17, w - 2, 10, L.cushion); lrect(x + 1, y - 9, w - 2, 1, L.seam);
  lrect(x + w - 1, y - 28, 4, 22, INK); lrect(x + w, y - 27, 2, 20, L.wood); lrect(x + w, y - 27, 2, 1, L.dark);
  benchPad(x + w - 5, y - 26, 5, 18, L);
  lrect(x + w, y - 6, 2, 6, INK);
}
// Gabi's cake on the kitchen table (life.js, the gag `cake`): W.cake is the
// minute she put it down, and a quarter goes every CAKE_SLICE minutes until
// the plate holds crumbs, which stay until the evening. `top` is the y of
// the table's top, wherever it stands that day.
export const CAKE_SLICE = 25;
export function tableCake(x, top) {
  const left = Math.max(0, 4 - Math.floor((env.time - W.cake) / CAKE_SLICE));
  lrect(x + 4, top - 1, 14, 1, INK); lrect(x + 5, top - 2, 12, 1, '#e9ecef');
  if (!left) { for (const dx of [7, 10, 13]) lrect(x + dx, top - 3, 1, 1, '#c9a06a'); return; }
  const w = 2 + left * 2;
  lrect(x + 6, top - 8, w + 2, 6, INK); lrect(x + 7, top - 7, w, 5, '#f4efe1'); lrect(x + 7, top - 7, w, 1, '#f08fb8');
  if (left === 4) { lrect(x + 11, top - 10, 1, 2, '#f2c230'); lrect(x + 11, top - 11, 1, 1, '#ff8a3a'); }
}
export const ITEM_DRAW = {
  // the IT floor's desk, without its live screen; `screen` names a colour
  desk(it, people) {
    const { x, y } = it, top = it.top || '#b08a5e';
    if (it.riser) {
      const T = sitStandDesk(x, Math.floor(y), 0);
      deskScreen(x, T, it.screen); if (it.prog) paintScreen?.(it, x + 14, T - 18, people); lrect(x + 8, T - 1, 9, 1, '#d6dadd'); deskPhone(x, Math.floor(y), handsetLifted(x, people)); drawOwn(it, T, people);
      return;
    }
    lrect(x + 5, y - 15, 38, 4, INK); lrect(x + 6, y - 14, 36, 2, top); lrect(x + 6, y - 12, 36, 1, '#8a6a46');
    lrect(x + 7, y - 11, 3, 11, INK); lrect(x + 8, y - 11, 1, 10, '#6b5038'); lrect(x + 38, y - 11, 3, 11, INK); lrect(x + 39, y - 11, 1, 10, '#6b5038');
    if (it.screen !== false) { lrect(x + 21, y - 19, 4, 4, '#3b4250'); lrect(x + 17, y - 16, 12, 1, '#3b4250'); lrect(x + 13, y - 34, 20, 16, INK); lrect(x + 14, y - 33, 18, 14, it.screen || '#24324a'); if (it.prog) paintScreen?.(it, x + 14, Math.floor(y - 33), people); }
    lrect(x + 8, y - 16, 9, 1, '#d6dadd');
    deskPhone(x, y, handsetLifted(x, people));
    if (it.mug) { lrect(x + 34, y - 21, 6, 6, INK); lrect(x + 35, y - 20, 4, 4, it.mug); }
    // and steams while whoever sits here has a fresh coffee in it (art/lived.js)
    if (it.mug && LIVED.on && people?.some(q => q.sit && Math.abs(q.x - x) < 6) && freshCoffee(it.prog ?? x)) steamOff(x + 36, y - 21, clock + x);
    drawOwn(it, Math.floor(y) - 15, people);
  },
  chair(it) { chair(it.x, it.y, it.dir || 1); },
  bossdesk(it) {
    const { x, y } = it;
    lrect(x - 4, y - 17, 64, 5, INK); lrect(x - 3, y - 16, 62, 3, '#6b3f22'); lrect(x - 3, y - 13, 62, 1, '#4a2a16');
    lrect(x - 2, y - 12, 60, 12, INK); lrect(x - 1, y - 11, 58, 10, '#7a4a2a'); for (let i = 0; i < 3; i++) lrect(x + 4 + i * 18, y - 8, 12, 1, '#c9a227');
    lrect(x + 36, y - 22, 3, 5, '#c9a227'); lrect(x + 34, y - 24, 7, 2, '#c9a227'); lrect(x + 8, y - 19, 12, 2, '#f4f4ef');
  },
  table(it, people) {
    const { x, y, w = 50 } = it;
    lrect(x, y - 14, w, 4, INK); lrect(x + 1, y - 13, w - 2, 2, it.top || '#d6cfc0'); lrect(x + 3, y - 10, 3, 10, INK); lrect(x + w - 6, y - 10, 3, 10, INK);
    for (const [dx, col] of it.on || []) { lrect(x + dx, y - 17, 5, 3, INK); lrect(x + dx + 1, y - 16, 3, 1, col); }
    // a cup steams while somebody sits at the table: at lunch, or over a fresh coffee
    if (LIVED.on && people?.some(q => q.sit && q.x > x - 12 && q.x < x + w + 12 && Math.abs(q.y - y) < 16) && (lunchHot() || freshCoffee(`table${x}`)))
      for (const [dx, col] of it.on || []) if (CUPS.has(col)) steamOff(x + dx + 2, y - 17, clock + x + dx);
  },
  counter(it) {
    const { x, y, w } = it;
    lrect(x, y - 20, w, 4, INK); lrect(x + 1, y - 19, w - 2, 2, '#e9ecef'); lrect(x, y - 16, w, 16, INK); lrect(x + 1, y - 15, w - 2, 14, it.front || '#b9c0c7');
    for (let dx = 6; dx < w - 6; dx += 14) lrect(x + dx, y - 12, 8, 8, '#00000018');
  },
  reception(it) {
    const { x, y } = it;
    lrect(x, y - 22, 70, 5, INK); lrect(x + 1, y - 21, 68, 3, '#e9ecef'); lrect(x, y - 17, 70, 17, INK); lrect(x + 1, y - 16, 68, 15, '#28365a');
    lrect(x + 26, y - 12, 18, 6, '#c0504d'); lrect(x + 29, y - 10, 12, 2, '#f6d98a');
    lrect(x + 52, y - 27, 10, 5, INK); lrect(x + 53, y - 26, 8, 3, '#3b4250');
  },
  car(it) {
    const { x, y } = it, body = it.body || '#4f81bd', dir = it.dir || 1;
    lrect(x, y - 16, 70, 10, INK); lrect(x + 1, y - 15, 68, 8, body);
    lrect(x + 14, y - 25, 40, 10, INK); lrect(x + 15, y - 24, 38, 9, body); lrect(x + 18, y - 23, 15, 7, '#9fc6e0'); lrect(x + 35, y - 23, 15, 7, '#9fc6e0');
    for (const wx of [12, 52]) { lrect(x + wx, y - 8, 10, 8, INK); lrect(x + wx + 3, y - 5, 4, 2, '#7d848f'); }
    lrect(dir > 0 ? x + 66 : x + 1, y - 13, 3, 3, '#f6e27a'); lrect(dir > 0 ? x + 1 : x + 66, y - 13, 3, 3, '#d94141');
    // whatever has snowed on it goes where it goes (render/snow.js)
    hooks.snowCar?.(x, y, body, dir);
    // and so does the paper plane that came down on the boss's (render/finds.js)
    hooks.planeOnCar?.(x, y, body);
  },
  beanbag(it) { const { x, y } = it; lrect(x, y - 9, 20, 9, INK); lrect(x + 1, y - 8, 18, 8, it.col || '#e0567a'); lrect(x + 4, y - 11, 12, 3, INK); lrect(x + 5, y - 10, 10, 2, it.col || '#e0567a'); },
  copier(it) {
    const { x, y } = it;
    lrect(x, y - 30, 32, 30, INK); lrect(x + 1, y - 29, 30, 28, '#cfc7b0'); lrect(x + 1, y - 29, 30, 5, '#b8ae92'); lrect(x + 3, y - 22, 10, 4, '#2a3039');
    lrect(x + 1, y - 14, 30, 1, '#a39a80'); lrect(x + 1, y - 7, 30, 1, '#a39a80'); lrect(x + 24, y - 21, 3, 2, '#d94141');
  },
  standdesk(it, people = []) {
    const { x, y } = it, on = LIVED.on && people.some(p => !p.path?.length && Math.abs(p.x - it.seat) < 6);
    lrect(x, y - 30, 34, 3, INK); lrect(x + 1, y - 29, 32, 1, '#e9ecef'); lrect(x + 15, y - 27, 3, 27, INK); lrect(x + 8, y - 2, 18, 2, INK); lrect(x + 8, y - 44, 18, 13, INK); lrect(x + 9, y - 43, 16, 11, on ? '#eef2f6' : '#24324a');
    // his board, in three columns, while he stands at it (lives/torben.js)
    if (on) for (const [dx, dy, col] of [[1, 1, '#f2c230'], [1, 5, '#f49ac8'], [6, 1, '#5aa9ff'], [6, 5, '#f2c230'], [11, 1, '#5fb85a']]) lrect(x + 9 + dx, y - 43 + dy, 4, 3, col);
  },
  sawhorse(it) { const { x, y } = it; lrect(x, y - 12, 26, 3, INK); lrect(x + 1, y - 11, 24, 1, '#c9a14a'); for (const dx of [2, 20]) { lrect(x + dx, y - 9, 2, 9, INK); lrect(x + dx + 3, y - 9, 2, 9, INK); } },
  barrier(it) { const { x, y } = it; lrect(x, y - 16, 8, 16, INK); lrect(x + 1, y - 15, 6, 15, '#e0a91a'); for (let i = 0; i < 6; i++) lrect(x - 40 + i * 7, y - 14, 7, 3, i % 2 ? '#d94141' : '#f4f4ef'); lrect(x - 41, y - 15, 49, 1, INK); hooks.snowCap?.(x - 40, 47, y - 15, 5); },
  rackLive(it) { /* LEDs: painted by the floor's live layer, nothing stands in front */ },
  catbed(it) { const { x, y } = it; lrect(x, y - 5, 16, 5, INK); lrect(x + 1, y - 4, 14, 4, '#9b5a8a'); lrect(x + 3, y - 4, 10, 2, '#c98ab8'); },
  // the standing table in the IT floor's kitchen (cof_table_1 wobbles it)
  cornerbench(it) { cornerBench(it.x, it.y); },
  cornerbencharm(it) { benchArm(it.x, it.y); },
  kitchentable(it) { standTable(it.x, it.y); },
  gong(it) { const { x, y } = it; lrect(x, y - 34, 2, 34, INK); lrect(x + 18, y - 34, 2, 34, INK); lrect(x, y - 34, 20, 2, INK); lrect(x + 4, y - 30, 12, 12, INK); lrect(x + 5, y - 29, 10, 10, '#c9a227'); lrect(x + 8, y - 26, 4, 4, '#e0c060'); }
};
// How deep each item stands on the floor, back from the line its feet are
// drawn on: the side view shows its width and never its depth, and the walks
// go round it by both (tools/make-blocks.mjs reads it into src/sim/blocks.js).
// About twelve to a metre. 0: nothing stands in the way.
export const ITEM_DEPTH = {
  desk: 8, chair: 5, bossdesk: 10, table: 8, counter: 9, reception: 10, car: 18, beanbag: 8, copier: 8,
  kitchentable: 7, cornerbench: 9, cornerbencharm: 7, standdesk: 7, sawhorse: 4, barrier: 2, rackLive: 0, catbed: 4, gong: 3
};
/** Another module's furniture joins the drawings here (the gala's), and a
 *  name already taken is an error at load: Object.assign replaced the first
 *  drawing without a sound, and the gala's standing table stood in the
 *  IT floor's kitchen instead of the kitchen's own. */
export function addItems(draw, depth) {
  for (const k of Object.keys(draw)) if (k in ITEM_DRAW) throw new Error(`item ${k} is drawn twice`);
  Object.assign(ITEM_DRAW, draw); Object.assign(ITEM_DEPTH, depth);
}
/** `people`: who is on the item's floor, for the desk whose handset somebody has lifted. */
// every desk of the other floors names whose programs run on it (`prog`,
// art/screens.js, which is told here because it stands above this module)
let paintScreen = null;
export const tellScreens = f => { paintScreen = f; };
export function drawItem(it, people) { if (LIVED.on) itemShade(it); ITEM_DRAW[it.k]?.(it, people); }
// ---------- the canteen's door to the courtyard (sq_drafty_door) ----------
// A sliding glass door in the canteen's back wall, right of the window: an
// aluminium frame down to the floor, two panes meeting in the middle, the
// motion sensor over it. Through it the sky and the town as the window has
// them, and the courtyard: a low wall, the paving, the smokers' ash stand.
// The floor paints it shut (art/floors.js); a trace paints it open, tied or
// taped over that (art/things.js).
export const PATIO = { x: 263, w: 28, top: 64, ground: 104, bottom: 112 };
/** What is seen through the door between x a and b, with `paint` (R for the
 *  floor's picture, lrect for a trace): the same pixels either way, since
 *  the sky, its clouds and the town are laid out over the whole door. */
export function patioView(paint, ph, a = PATIO.x, b = PATIO.x + PATIO.w) {
  const { x, w, top, ground, bottom } = PATIO, sky = skyOf(ph), h = ground - top;
  const clip = (px, py, pw, ph2, c) => { const l = Math.max(px, a), r = Math.min(px + pw, b); if (r > l) paint(l, py, r - l, ph2, c); };
  for (let y = 0; y < h; y++) {
    const f = y / h * (sky.length - 1), i = Math.floor(f), fr = f - i;
    for (let px = x; px < x + w; px++) clip(px, top + y, 1, 1, sky[(fr * 4 > BAYER[y & 1][px & 1] + 0.5) ? Math.min(i + 1, sky.length - 1) : i]);
  }
  clouds(clip, x, x + w, top + 1, top + 14, ph, 13);
  // the same houses as in the window beside it, down to the courtyard's wall
  town(clip, { x, y: top, w, h, line: 66 + EYE_LINE, foot: ground - 3 }, { floor: 'eg', x: x + w / 2 }, { ph, city: cityOf(ph), sky, snow: snowLevel() && ROOF_SNOW[ph], trees: treeLook() });
  clip(x, ground - 3, w, 3, '#8a8478'); clip(x, ground, w, bottom - ground, '#a49d90');
  for (let px = x + 3; px < x + w; px += 7) clip(px, ground + 2, 1, bottom - ground - 2, '#8f897d');
  clip(x + 4, ground - 12, 1, 12, '#5c6474'); clip(x + 2, ground - 13, 5, 2, '#5c6474');
  // snow on the courtyard's wall, on the ash stand and on the paving
  if (snowLevel()) {
    const [white, shade] = ROOF_SNOW[ph], high = snowLevel();
    clip(x, ground - 2 - high, w, high, white); clip(x + 2, ground - 13 - high, 5, high, white);
    if (high > 1) { clip(x, ground, w, bottom - ground, white); for (let px = x; px < x + w; px += 5) clip(px + (px * 7) % 3, ground + 2 + (px * 5) % 4, 3, 1, shade); }
    else for (let px = x; px < x + w; px += 2) clip(px, ground + (px * 5) % 7, 1, 1, white);
  }
}
/** One pane, its left edge at x: the frame and two streaks of sheen. */
export function patioPane(paint, x) {
  const { top, bottom } = PATIO;
  paint(x, top, 14, 2, '#9aa3ad'); paint(x, bottom - 3, 14, 3, '#9aa3ad'); paint(x, top, 2, bottom - top, '#9aa3ad'); paint(x + 12, top, 2, bottom - top, '#9aa3ad');
  for (let k = 0; k < 6; k++) { paint(x + 4 + k, top + 10 + k * 2, 1, 2, '#ffffff40'); paint(x + 7 + k, top + 22 + k * 2, 1, 2, '#ffffff30'); }
}
/** The frame round the door and the motion sensor over it. */
export function patioFrame(paint) {
  const { x, w, top, bottom } = PATIO;
  paint(x - 2, top - 2, w + 4, 2, '#7d848f'); paint(x - 2, top, 2, bottom - top, '#7d848f'); paint(x + w, top, 2, bottom - top, '#7d848f');
  paint(x + 9, top - 7, 10, 5, INK); paint(x + 10, top - 6, 8, 3, '#3b4250'); paint(x + 16, top - 5, 1, 1, '#d94141');
}

// The third floor's network cabinet in the corridor, hung between the lift
// and the bins, and the mindfulness corner that grows round it
// (sq_lichterkette, traces: lines/sidequests.js). The floor paints it shut;
// a trace opens it, lights the switch or not, and puts the armchair beside
// it. `cab` is its left edge, `chair` the armchair's.
export const MIND = { cab: 361, top: 72, w: 16, h: 28, chair: 378 };
const CAB_BODY = '#5a6270', GLASS = '#34404e';
/** The cabinet's inside: patch panel, the floor switch with its lights
 *  (`lit`: running, otherwise dark), the socket strip at the foot. */
export function cabinetInside(paint, lit, t = 0) {
  const { cab: x, top } = MIND;
  paint(x + 2, top + 2, 12, 24, '#232832');
  paint(x + 3, top + 4, 10, 3, '#c9cfd6'); for (let i = 0; i < 5; i++) paint(x + 4 + i * 2, top + 5, 1, 1, '#3b4250');
  paint(x + 3, top + 10, 10, 4, '#1d2230');
  for (let i = 0; i < 5; i++) paint(x + 4 + i * 2, top + 11, 1, 1, lit ? (Math.floor(t * 6 + i * 3) % 4 ? '#3ad46a' : '#1f6e3a') : '#3a3f48');
  paint(x + 4, top + 13, 8, 1, '#3b4250');
  paint(x + 3, top + 20, 10, 3, '#e8e8e0'); paint(x + 5, top + 21, 1, 1, '#4a4f5a'); paint(x + 9, top + 21, 1, 1, '#4a4f5a');
}
/** Shut: the tinted glass door, the switch's lights faint behind it. */
export function netCabinet(paint) {
  const { cab: x, top, w, h } = MIND;
  paint(x, top, w, h, INK); paint(x + 1, top + 1, w - 2, h - 2, CAB_BODY);
  cabinetInside(paint, true);
  paint(x + 2, top + 2, 12, 24, GLASS + 'b0'); paint(x + 3, top + 3, 1, 8, '#ffffff30'); paint(x + 5, top + 3, 1, 4, '#ffffff20');
  paint(x + w - 3, top + 12, 1, 4, '#c9cfd6');
}
/** Open: the glass door swung out to the right, the inside bare. */
export function netCabinetOpen(paint, lit, t) {
  const { cab: x, top, w, h } = MIND;
  cabinetInside(paint, lit, t);
  paint(x + w, top, 3, h, INK); paint(x + w + 1, top + 1, 1, h - 2, GLASS);
}
// the armchair, Chantal's pink velvet; its lights, a sagging string round
// the back, the arms and the front
const VELVET = ['#c25c86', '#a84a72', '#d97aa0'];
const BULBS = [[2, 101], [5, 99], [8, 100], [11, 99], [14, 100], [17, 101], [0, 109], [1, 114], [19, 109], [18, 114], [4, 118], [8, 119], [12, 118], [16, 119]];
export function armchair(paint) {
  const x = MIND.chair, [m, d, l] = VELVET;
  paint(x + 3, 99, 14, 14, INK); paint(x + 4, 100, 12, 12, m); paint(x + 5, 101, 10, 1, l);
  paint(x, 107, 5, 14, INK); paint(x + 1, 108, 3, 12, d); paint(x + 15, 107, 5, 14, INK); paint(x + 16, 108, 3, 12, d);
  paint(x + 4, 111, 12, 6, INK); paint(x + 5, 112, 10, 4, l);
  paint(x + 1, 116, 18, 5, INK); paint(x + 2, 117, 16, 3, m);
  paint(x + 2, 121, 1, 2, INK); paint(x + 17, 121, 1, 2, INK);
}
/** The string of lights on the armchair; `lit` false is the dead string. */
export function armchairLights(paint, lit, t) {
  const x = MIND.chair;
  for (let i = 1; i < BULBS.length; i++) {
    const [a, ay] = BULBS[i - 1], [b, by] = BULBS[i];
    if (Math.abs(b - a) < 6 && Math.abs(by - ay) < 6) paint(x + Math.min(a, b) + 1, Math.max(ay, by), Math.max(1, Math.abs(b - a) - 1), 1, '#2f3a2f');
  }
  BULBS.forEach(([dx, y], i) => {
    if (!lit) { paint(x + dx, y, 1, 1, '#8a8a7a'); return; }
    const on = Math.floor(t * 3 + i * 1.7) % 5 !== 0;
    if (on) paint(x + dx - 1, y - 1, 3, 3, '#ffd36b40');
    paint(x + dx, y, 1, 1, on ? '#ffe9a8' : '#c9a24a');
  });
}
/** The sign over it, hand-drawn: a heart and two lines of round letters. */
export function mindSign(paint) {
  const x = MIND.chair + 3;
  paint(x + 6, 82, 1, 2, INK);
  paint(x, 84, 14, 9, INK); paint(x + 1, 85, 12, 7, '#fbe3ee');
  paint(x + 2, 86, 1, 1, '#e0457a'); paint(x + 4, 86, 1, 1, '#e0457a'); paint(x + 2, 87, 3, 1, '#e0457a'); paint(x + 3, 88, 1, 1, '#e0457a');
  paint(x + 6, 87, 6, 1, '#9a4a6a'); paint(x + 3, 90, 9, 1, '#9a4a6a');
}
/** The scented candle in its glass on the floor before the cabinet. */
export function mindCandle(paint, t) {
  const x = MIND.cab + 7;
  paint(x, 116, 5, 6, INK); paint(x + 1, 117, 3, 4, '#efe2c8'); paint(x + 1, 117, 3, 1, '#f8f0dc');
  paint(x + 2, 114 - (Math.floor(t * 7) % 3 === 0 ? 1 : 0), 1, 2, '#ffb347'); paint(x + 2, 115, 1, 1, '#fff1b0');
}

// The sick colleague's 2000-euro sit-stand desk at the third floor's second
// east place (art/floors.js): its top `lift` pixels above a desk's height on
// telescoping legs, the control panel under the front edge; the y of the top
// is handed back for what stands on it. The floor draws it down, a trace
// going up and stuck (art/things.js)
export function sitStandDesk(x, y, lift) {
  const T = y - 15 - lift;
  lrect(x + 4, T, 40, 3, INK); lrect(x + 5, T + 1, 38, 1, '#eef0f2');
  for (const L of [x + 8, x + 37]) {
    lrect(L, T + 3, 4, 6, INK); lrect(L + 1, T + 3, 2, 6, '#7d848f');
    lrect(L + 1, T + 9, 2, y - 2 - T - 9, '#3b4250');
    lrect(L - 3, y - 2, 10, 2, INK);
  }
  lrect(x + 4, T + 3, 6, 3, INK); lrect(x + 5, T + 4, 1, 1, '#5dff8a'); lrect(x + 7, T + 4, 2, 1, '#9aa3ad');
  return T;
}
// a desk's monitor on a top at y T (switched off while he is ill)
export function deskScreen(x, T, col = '#3b4250') {
  lrect(x + 21, T - 4, 4, 4, '#3b4250'); lrect(x + 17, T - 1, 12, 1, '#3b4250');
  lrect(x + 13, T - 19, 20, 16, INK); lrect(x + 14, T - 18, 18, 14, col);
}
/** The fridge standing open: its door swung out to the left, and what lives in
 *  there (render/pokes.js, and the scenes that turn on it: `fridgeopen`). */
export function openFridge(lit = true, bare = false) {
  const shelf = lit ? '#d8cfa8' : '#2c3036';
  // the door swung out to the left, its inside to the room
  lrect(9, 92, 8, 29, INK); lrect(10, 93, 6, 27, '#d6dce0');
  for (const y of [100, 109]) lrect(10, y, 6, 1, '#b9c2c8');
  lrect(11, 104, 2, 5, '#5aa36a'); lrect(11, 103, 2, 1, '#2f6b3e'); lrect(13, 113, 2, 3, '#e9c46a');
  // and what lives in there
  lrect(17, 93, 19, 27, lit ? '#f8f0cf' : '#3a3f46');
  for (const y of [101, 110]) lrect(17, y, 19, 1, shelf);
  if (lit) { lrect(10, 121, 28, 2, 'rgba(255,240,180,0.22)'); lrect(6, 123, 36, 2, 'rgba(255,240,180,0.1)'); }
  if (bare) return;
  lrect(19, 94, 3, 7, '#f4f4ef'); lrect(19, 94, 3, 2, '#3b82c4');
  lrect(25, 97, 4, 4, '#c94a3a'); lrect(25, 96, 4, 1, '#e9c46a');
  lrect(19, 105, 8, 5, '#3b82c4'); lrect(19, 105, 8, 1, '#6aa6e0');
  lrect(29, 107, 3, 3, '#f4f4ef');
  // at the back of the bottom shelf, a box nobody has opened for a while
  lrect(22, 114, 9, 6, '#e9ecef'); lrect(23, 115, 7, 3, '#7f9a6a'); lrect(25, 116, 2, 1, '#5f7a4a');
}
