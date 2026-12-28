import { tx } from '../core/text.js';
import { PLACES, slotOf } from '../sim/places.js';
import { WEATHER } from '../sim/weather.js';
import { snowLies } from '../sim/snow.js';
import { metEvent } from '../sim/unlock.js';
import { DAY } from '../week/calendar.js';
import { catIn, momentNow } from '../sim/moments.js';
import { INK } from '../art/sprites.js';
import { signWidth } from '../art/rooms.js';
import { lrect } from '../art/furniture.js';

// The pictures of the floors' rare moments (sim/moments.js says which one
// plays, and how far into it). Each draws in its floor's own numbers, among
// the furniture and people there: `MOMENT_Y` sorts it (on the wall: before
// all of them), `momentDepth` instead where that changes on the way.

export const momentLerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
export const momentEase = k => 1 - (1 - Math.max(0, Math.min(1, k))) ** 2;
/** A jump from one point to another, so high at its top. */
export const momentHop = (x0, y0, x1, y1, top, k) => [momentLerp(x0, x1, k), momentLerp(y0, y1, k) - top * 4 * Math.max(0, Math.min(1, k)) * (1 - Math.max(0, Math.min(1, k)))];
/** Rectangles of a small creature drawn facing right, mirrored when it faces left. */
export const facingRect = (atX, atY, dir) => (x, y, w, h, col) => lrect(dir > 0 ? atX + x : atX - x - w + 1, atY + y, w, h, col);

/** A pigeon standing (or flying, wing 1 up / 2 down) with its feet at px, py. */
export function drawPigeon(px, py, dir, wing, peck) {
  const r = facingRect(px, py, dir);
  if (!wing) { r(-1, -1, 1, 1, '#d9776a'); r(1, -1, 1, 1, '#d9776a'); }
  r(-5, -4, 2, 1, '#4a5160'); r(-3, -4, 6, 3, '#8a929c'); r(-3, -4, 4, 1, '#6b7380'); r(-1, -2, 4, 1, '#b9c0c7');
  if (peck) { r(3, -3, 2, 1, '#5f8f7a'); r(4, -4, 3, 2, '#7d848f'); r(5, -4, 1, 1, INK); r(7, -3, 1, 1, '#3b4250'); }
  else { r(2, -5, 2, 2, '#5f8f7a'); r(2, -7, 3, 2, '#7d848f'); r(3, -7, 1, 1, INK); r(5, -6, 1, 1, '#3b4250'); }
  if (wing === 1) r(-2, -8, 4, 4, '#6b7380');
  if (wing === 2) r(-2, -3, 4, 3, '#6b7380');
}
/** A bird in the sky, `wing` 0 up, 1 level, 2 down, flying towards `dir`. */
export function drawBird(bx, by, dir, wing) {
  const r = facingRect(bx, by, dir), ink = '#3b4250';
  r(-1, 0, 4, 1, ink); r(3, -1, 1, 1, ink); r(-2, 1, 1, 1, ink);
  if (wing === 0) { r(-3, -2, 1, 1, ink); r(-2, -1, 1, 1, ink); r(1, -1, 1, 1, ink); r(2, -2, 1, 1, ink); r(-4, -3, 1, 1, ink); r(3, -3, 1, 1, ink); }
  else if (wing === 1) { r(-4, -1, 3, 1, ink); r(2, -1, 3, 1, ink); }
  else { r(-3, 1, 2, 1, ink); r(-4, 2, 1, 1, ink); r(2, 1, 2, 1, ink); r(4, 2, 1, 1, ink); }
}
/** A pigeon looking straight out of the picture; `cross` its eyes meet,
 *  `shut` they are closed, `tilt` its head leans a pixel. */
export function drawPigeonFront(px, py, cross, shut, tilt) {
  lrect(px - 2, py - 1, 1, 1, '#d9776a'); lrect(px + 2, py - 1, 1, 1, '#d9776a');
  lrect(px - 3, py - 6, 7, 5, '#8a929c'); lrect(px - 2, py - 4, 5, 2, '#b9c0c7'); lrect(px - 4, py - 6, 1, 4, '#6b7380'); lrect(px + 4, py - 6, 1, 4, '#6b7380');
  lrect(px - 2, py - 8, 5, 2, '#5f8f7a');
  const hx = px + tilt;
  lrect(hx - 3, py - 12, 7, 4, '#7d848f'); lrect(hx - 2, py - 13, 5, 1, '#7d848f');
  if (shut) { lrect(hx - 3, py - 11, 2, 1, '#5c6474'); lrect(hx + 2, py - 11, 2, 1, '#5c6474'); }
  else {
    lrect(hx - 3, py - 11, 2, 1, '#f4f4ef'); lrect(hx + 2, py - 11, 2, 1, '#f4f4ef');
    lrect(cross ? hx - 2 : hx - 3, py - 11, 1, 1, INK); lrect(cross ? hx + 2 : hx + 3, py - 11, 1, 1, INK);
  }
  lrect(hx, py - 10, 1, 2, '#3b4250'); lrect(hx, py - 11, 1, 1, '#e9ecef');
}
/** The house cat, ginger, with its feet at cx, cy: walking, or sitting with its tail going. */
export function drawCat(cx, cy, dir, step, sits, flick) {
  const r = facingRect(cx, cy, dir), fur = '#e0702a', dark = '#a8501a';
  if (sits) {
    r(-3, -6, 5, 6, fur); r(-3, -1, 6, 1, dark); r(-1, -10, 4, 4, fur); r(-1, -11, 1, 1, dark); r(2, -11, 1, 1, dark); r(1, -9, 1, 1, INK);
    r(-6, -1 - flick, 3, 1, dark); r(-6, -2 - flick, 1, 1, dark);
    return;
  }
  r(-4, -5, 8, 3, fur); r(-3, -5, 2, 1, dark); r(3, -7, 3, 3, fur); r(3, -8, 1, 1, dark); r(5, -8, 1, 1, dark); r(5, -6, 1, 1, INK);
  r(-3 + step, -2, 1, 2, dark); r(2 - step, -2, 1, 2, dark); r(-6, -7, 1, 3, dark); r(-5, -5, 1, 1, dark);
}
/** The house cat low to the ground: under a car out of the rain, or crouched
 *  to pounce, its tail along the ground (`flick` lifts the tip), `step`
 *  creeping. Low enough to go under the boss's car (five pixels there). */
export function drawCatLow(cx, cy, dir, step, flick) {
  const r = facingRect(cx, cy, dir), fur = '#e0702a', dark = '#a8501a';
  r(-4, -3, 8, 3, fur); r(-3, -3, 2, 1, dark); r(-4, -1, 8, 1, dark);
  r(4, -4, 3, 3, fur); r(4, -5, 1, 1, dark); r(6, -5, 1, 1, dark); r(6, -3, 1, 1, INK);
  r(-8, -1 - flick, 4, 1, dark);
  if (step) { r(-3, 0, 1, 1, dark); r(2, 0, 1, 1, dark); }
}
/** Where the cat goes today: under the boss's car while it rains or snow lies on it; on a day
 *  of two after the mouse call (call_maus_hof) crouched by the yard; else
 *  onto the car's roof. Read off the weather and the clock, never rolled. */
export function catWay() {
  if (WEATHER.now === 'rain' || snowLies()) return 'under';
  return metEvent('call_maus_hof') && slotOf(`cat-lurk:${DAY}`, 2) === 0 ? 'lurk' : 'roof';
}
/** The boss's car (furniture.js car, at parkingCeo): its x, its feet, and the
 *  gap under it between the wheels. */
const CAR = () => ({ x: PLACES.parkingCeo.x - 35, y: PLACES.parkingCeo.y });
export function drawFish(sx, sy, dir) { lrect(sx, sy, 4, 2, '#e0702a'); lrect(dir > 0 ? sx + 4 : sx - 1, sy, 1, 2, '#f4f4ef'); }
export function drawDrops(x, y, k) { if (k < 0 || k > 1) return; for (const [dx, up] of [[-3, 3], [0, 5], [3, 3]]) lrect(x + dx * (1 + k), y - Math.round(up * 4 * k * (1 - k)), 1, 1, '#9fd3e6'); }

/** Each moment's picture, `a` seconds into it. */
export const MOMENT_DRAW = {
  pigeons(a) {
    // hvac(186): its top is at y 84; two come in, one walks along, both leave together
    for (const [i, land, from] of [[0, 198, [262, 30]], [1, 212, [280, 40]]]) {
      const k = (a - i * 0.25) / 1.2, wing = Math.floor(a * 10 + i) % 2 + 1;
      if (k < 0) continue;
      if (k < 1) { const [x, y] = momentHop(from[0], from[1], land, 84, -10, k); drawPigeon(Math.round(x), Math.round(y), -1, wing, false); continue; }
      if (a > 9) { const [x, y] = momentHop(land, 84, land - 90, 20, 8, (a - 9 - i * 0.2) / 1.4); drawPigeon(Math.round(x), Math.round(y), -1, wing, false); continue; }
      const walk = i === 1 && a > 4 && a < 6 ? Math.round((a - 4) * 3) : i === 1 && a >= 6 ? 6 : 0;
      drawPigeon(land + walk, 84, i === 1 && a > 6.5 ? 1 : -1, 0, Math.floor(a * 3 + i * 2) % 4 === 0);
    }
  },
  bird(a) {
    // across the sky from the right, flapping and gliding, a little up and down
    const x = momentLerp(940, -40, a / 9), glide = Math.floor(a / 1.5) % 2 === 1 && a % 1.5 > 0.3;
    const wing = glide ? 1 : [0, 1, 2, 1][Math.floor(a * 8) % 4];
    drawBird(Math.round(x), Math.round(46 + Math.sin(a * 1.7) * 5 + (glide ? (a % 1.5) * 2 : 0)), -1, wing);
  },
  gaper(a) {
    // one lands on the gravel, pecks, looks about, and then looks at us
    const at = 818, ground = 127;
    if (a < 1.4) { const [x, y] = momentHop(900, 40, at, ground, -12, a / 1.4); return drawPigeon(Math.round(x), Math.round(y), -1, Math.floor(a * 10) % 2 + 1, false); }
    if (a < 3.4) return drawPigeon(at, ground, -1, 0, a % 0.9 < 0.25);
    if (a < 4.6) return drawPigeon(at, ground, a < 4 ? 1 : -1, 0, false);
    if (a < 9.4) return drawPigeonFront(at, ground, a > 5.6 && a < 8.8, a > 6.9 && a < 7.15, a > 7.6 && a < 8.6 ? 1 : 0);
    if (a < 10.2) return drawPigeon(at + Math.round((a - 9.4) * 4), ground, 1, 0, false);
    const [x, y] = momentHop(at + 3, ground, at - 120, 20, 10, (a - 10.2) / 2.8); drawPigeon(Math.round(x), Math.round(y), -1, Math.floor(a * 10) % 2 + 1, false);
  },
  golf(a) {
    // from in front of the desk to the hole beside the flag (floors.js, ceoGolf); it waits on the lip
    const hole = PLACES.ceoGolf.x + 7, lip = hole - 3;
    if (a > 6) return;
    let x = a < 2.6 ? momentLerp(PLACES.ceoSeat.x + 32, lip, momentEase(a / 2.6)) : a < 5.4 ? lip + (a > 4.2 && a < 4.5 ? 1 : 0) : momentLerp(lip, hole, (a - 5.4) / 0.4);
    x = Math.round(x);
    if (a > 5.8) { lrect(x, 135, 2, 1, '#f4f4ef'); return; }
    lrect(x, 134, 2, 2, '#f4f4ef'); lrect(x + 1, 135, 1, 1, '#c9cfd6');
  },
  fish(a) {
    const x0 = PLACES.ceoAquarium.x - 20;
    // the orange fish leaves its painted place for the jump
    lrect(x0 + 12, 91, 5, 2, '#3d6f8f');
    if (a < 0.6) drawFish(Math.round(momentLerp(x0 + 12, x0 + 22, a / 0.6)), Math.round(momentLerp(91, 86, a / 0.6)), 1);
    else if (a < 1.6) { const [x, y] = momentHop(x0 + 22, 85, x0 + 32, 85, 6, a - 0.6); drawFish(Math.round(x), Math.round(y), 1); }
    else drawFish(Math.round(momentLerp(x0 + 32, x0 + 12, (a - 1.6) / 2.4)), Math.round(momentLerp(88, 91, (a - 1.6) / 2.4)), -1);
    drawDrops(x0 + 23, 82, (a - 0.55) / 0.45); drawDrops(x0 + 33, 82, (a - 1.55) / 0.45);
  },
  portrait(a) {
    // the employee of the month has no face (floors.js, og4): for a moment he has eyes
    if (a < 0.2 || a > 5.2 || (a > 4.5 && a < 4.65)) return;
    const gaze = a < 1.8 ? -1 : a < 3.3 ? 1 : 0;
    lrect(382 + gaze, 69, 1, 1, INK); lrect(386 + gaze, 69, 1, 1, INK);
  },
  curtain(a) {
    // the renovation nobody works on: somebody steps up to the sheeting from
    // behind, lays a hand flat on it, and steps back
    const seen = a < 1.4 ? a / 1.4 : a > 5.6 ? Math.max(0, (7 - a) / 1.4) : 1;
    if (seen <= 0) return;
    const sh = `rgba(40,46,58,${(0.34 * seen).toFixed(3)})`, x = 788;
    lrect(x + 1, 71, 6, 1, sh); lrect(x, 72, 8, 8, sh); lrect(x + 1, 80, 6, 1, sh); lrect(x + 2, 81, 4, 2, sh);
    lrect(x - 4, 83, 16, 19, sh); lrect(x - 3, 102, 6, 19, sh); lrect(x + 5, 102, 6, 19, sh);
    lrect(x - 7, 84, 3, 16, sh);
    const raised = a > 2 && a < 4.8;
    if (!raised) { lrect(x + 12, 84, 3, 16, sh); return; }
    // the hand against the plastic reads sharper than the rest
    lrect(x + 12, 72, 3, 12, sh);
    lrect(x + 11, 66, 5, 6, `rgba(40,46,58,${(0.55 * seen).toFixed(3)})`);
    for (let i = 0; i < 4; i++) lrect(x + 11 + i + (i > 1 ? 1 : 0), 64, 1, 2, `rgba(40,46,58,${(0.5 * seen).toFixed(3)})`);
  },
  copier(a) {
    // the old copier coughs: its lamp, three puffs out of its lid, and a sheet it spits out
    const x = PLACES.oldCopier.x - 16, y = PLACES.oldCopier.y;
    lrect(x + 24, y - 21, 3, 2, Math.floor(a * 6) % 2 ? '#ff4d4d' : '#5a1a1a');
    // the smoke comes in a run of small clouds that close up into a plume
    for (const t0 of [0.5, 0.9, 1.3, 1.7, 2.1, 2.5]) {
      const k = (a - t0) / 2.2;
      if (k < 0 || k > 1) continue;
      const s = 3 + Math.round(k * 5), px = x + 18 + Math.round(Math.sin(k * 4 + t0) * 2), py = y - 29 - Math.round(k * 15);
      const col = k < 0.4 ? '#4a5160bb' : k < 0.75 ? '#6b738099' : '#8a929c55';
      lrect(px - (s >> 1), py - s + 1, s, s - 2, col); lrect(px - (s >> 1) + 1, py - s, s - 2, s, col);
    }
    // half a sheet out of the side, a moment's hesitation, and it is pulled back in
    const sheet = a < 3.4 ? 0 : a < 4 ? (a - 3.4) / 0.6 * 9 : a < 5.1 ? 9 : 9 * (1 - (a - 5.1) / 0.3);
    if (sheet >= 1) { const w = Math.round(sheet); lrect(x - w, y - 15, w, 1, '#f4f4ef'); lrect(x - w, y - 14, w, 1, '#c9cfd6'); lrect(x - w, y - 15, 1, 2, '#e9ecef'); }
  },
  mindset(a) {
    // neon(96, 58, sign): the letters from the fifth on go out, the first four stay
    const s = tx('sign.mindset'), keep = 4;
    if (s.length <= keep + 1) return;
    const off = (from, to) => lrect(99 + signWidth(s.slice(0, from)), 61, signWidth(s.slice(from, to)), 5, '#2a1f33');
    const fl = Math.floor(a * 14) % 3 === 0;
    if (a < 0.8) { if (fl) off(s.length - 1, s.length); }
    else if (a < 1.6) { if (fl) off(keep, s.length); else off(s.length - 1, s.length); }
    else if (a < 5.6) off(keep, s.length);
    else if (a < 6.4 && !fl) off(keep, s.length);
  },
  cat_in(a) {
    // in out of the rain, the wet off, a wash, and out again (sim/moments.js
    // catIn has where she is; the prints of her paws are sim/tracks.js')
    const { x, y, dir, does } = catIn(a), step = Math.floor(a * 6) % 2, flick = Math.floor(a * 2) % 3 === 0 ? 1 : 0;
    if (does === 'walk') return drawCat(Math.round(x), y, dir, step, false, 0);
    if (does === 'sit') return drawCat(x, y, dir, 0, true, flick);
    const b = a - 5;
    drawCat(x + (Math.floor(a * 18) % 2 ? 1 : 0), y, dir, Math.floor(a * 18) % 2, false, 0);
    // the drops fly off to both sides and fall
    for (let i = 0; i < 10; i++) {
      const k = (b * 1.9 + i * 0.137) % 1, side = i % 2 ? 1 : -1, far = 5 + (i * 5) % 9, h = 4 + (i * 3) % 6;
      lrect(Math.round(x + side * (3 + far * k)), Math.round(y - 5 - h * 4 * k * (1 - k) + 5 * k * k), 1, 1, i % 3 ? '#9fc0de' : '#dcebf7');
    }
  },
  cat(a) {
    const way = catWay(), step = Math.floor(a * 6) % 2, flick = Math.floor(a * 2) % 3 === 0 ? 1 : 0;
    if (way === 'under') {
      // in by the car's tail, under it between the wheels, and out again
      const { x, y } = CAR(), under = x + 39, tail = x + 73;
      if (a < 5) return drawCat(Math.round(momentLerp(910, tail, a / 5)), 152, -1, step, false, 0);
      if (a < 6.4) return drawCatLow(Math.round(momentLerp(tail, under, (a - 5) / 1.4)), y, -1, step, 0);
      if (a < 11.6) return drawCatLow(under, y, a < 9 ? -1 : 1, 0, flick);
      if (a < 12.8) return drawCatLow(Math.round(momentLerp(under, tail, (a - 11.6) / 1.2)), y, 1, step, 0);
      return drawCat(Math.round(momentLerp(tail, 910, (a - 12.8) / 3.2)), 152, 1, step, false, 0);
    }
    if (way === 'lurk') {
      // by the car's nose, eyes on the yard where the mice were; a wiggle, a pounce at nothing
      const at = CAR().x - 3, to = at - 16;
      if (a < 4.5) return drawCat(Math.round(momentLerp(910, at, a / 4.5)), 152, -1, step, false, 0);
      if (a < 10.4) return drawCatLow(at + (a > 9.4 && Math.floor(a * 10) % 2 ? 1 : 0), 152, -1, 0, a < 9.4 ? flick : 0);
      if (a < 11) { const [hx, hy] = momentHop(at, 152, to, 152, 5, (a - 10.4) / 0.6); return drawCat(Math.round(hx), Math.round(hy), -1, 0, false, 0); }
      if (a < 12.4) return drawCat(to, 152, a < 11.8 ? -1 : 1, 0, true, flick);
      return drawCat(Math.round(momentLerp(to, 910, (a - 12.4) / 3.6)), 152, 1, step, false, 0);
    }
    // the boss's red car: its roof is at y 125 (furniture.js car)
    const roof = PLACES.parkingCeo.x - 35 + 45;
    if (a < 5) return drawCat(Math.round(momentLerp(910, 724, a / 5)), 152, -1, step, false, 0);
    if (a < 5.6) { const [x, y] = momentHop(724, 152, roof, 125, 12, (a - 5) / 0.6); return drawCat(Math.round(x), Math.round(y), -1, 0, false, 0); }
    if (a < 11) return drawCat(roof, 125, -1, 0, true, Math.floor(a * 2) % 3 === 0 ? 1 : 0);
    if (a < 11.6) { const [x, y] = momentHop(roof, 125, 726, 152, 8, (a - 11) / 0.6); return drawCat(Math.round(x), Math.round(y), 1, 0, false, 0); }
    drawCat(Math.round(momentLerp(726, 910, (a - 11.6) / 4.4)), 152, 1, step, false, 0);
  },
  sparks(a) {
    // fuseBox(PLACES.fuseBox.x - 11): the red fuse flashes, sparks spray and
    // fall, and a thread of smoke stays behind
    const boxX = PLACES.fuseBox.x - 11, fuseX = boxX + 16, fuseY = 78;
    for (const t0 of [0.5, 1.2, 1.45]) {
      const k = (a - t0) / 0.55;
      if (k < 0 || k > 1) continue;
      // a star at the fuse, then sparks with a short trail, falling as they fly
      if (k < 0.25) { lrect(fuseX - 3, fuseY, 7, 1, '#fffbe0'); lrect(fuseX, fuseY - 3, 1, 7, '#fffbe0'); lrect(fuseX - 1, fuseY - 1, 3, 3, '#fff6a0'); }
      for (const [vx, vy] of [[-10, -8], [-6, -12], [-1, -13], [4, -12], [8, -9], [12, -5], [-13, -3], [14, 0], [9, -14]]) {
        const sparkAt = q => [fuseX + Math.round(vx * q * 1.4), fuseY + Math.round(vy * q * 1.4 + 34 * q * q)];
        const [px, py] = sparkAt(k), [tx0, ty0] = sparkAt(Math.max(0, k - 0.1));
        lrect(tx0, ty0, 1, 1, '#f2c23099');
        lrect(px, py, k < 0.5 ? 2 : 1, 1, k < 0.4 ? '#fffbe0' : k < 0.75 ? '#f2c230' : '#c0602a');
      }
    }
    if (a > 1.8) for (let i = 0; i < 4; i++) {
      const k = ((a - 1.8 + i * 0.35) % 1.4) / 1.4;
      lrect(fuseX + Math.round(Math.sin((k + i) * 6) * 2), fuseY - 2 - Math.round(k * 16), 2, 2, `rgba(92,100,116,${(0.65 * (1 - k)).toFixed(2)})`);
    }
  }
};
export const MOMENT_Y = { bird: 100, gaper: 128, pigeons: 100, golf: 136, fish: 100, portrait: 100, curtain: 100, copier: 124.1, mindset: 100, cat: 152, cat_in: 150, sparks: 100 };
// the cat is drawn after the car while on its roof, before it while under
// it, in front of it on the ground
export const momentDepth = { cat: a => { const way = catWay(); return way === 'roof' && a >= 5 && a < 11.6 ? 150.5 : way === 'under' && a >= 5 && a < 12.8 ? 149.5 : 152; }, cat_in: a => catIn(a).y };

/** What of a moment is to be drawn on this floor now: [depth, draw]. */
export function momentsOn(floor) {
  const now = momentNow();
  if (!now || now[0].floor !== floor) return [];
  const [m, a] = now;
  return [[momentDepth[m.id] ? momentDepth[m.id](a) : MOMENT_Y[m.id], () => MOMENT_DRAW[m.id](a)]];
}
