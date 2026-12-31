import { momentNow } from '../sim/moments.js';
import { housePeople } from '../sim/offstage.js';
import { emote } from '../sim/life.js';
import { CH, W, chars } from '../sim/state.js';
import { lx } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { signWidth, text3 } from '../art/rooms.js';

// What the kinds of things that answer a poke share (render/pokes.js,
// render/pokes-rooms.js): who looks round, what a display says, a letter
// taken off a sign.

// what has been poked today: id -> { at, n, streak, sound, lights }
export const POKED = new Map();
export const pokedNow = id => POKED.get(id) ?? null;
export const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
export const blink = (a, hz) => Math.floor(a * hz * 2) % 2 === 0;
export const powerOut = () => W.power > 0;
/** Whether the rare moment `id` of render/moments.js is playing now. */
export const playing = id => momentNow()?.[0].id === id;
/** Everybody to be seen on floor `f`. */
const peopleOn = f => (f === 'og2' ? chars.filter(c => c.visible && !c.off && !c.inElev && !c.upstairs && c !== CH.dog) : housePeople().filter(q => q.visible && q.floor === f && !q.inCab));
/** Whoever stands nearest on the floor looks round (a bubble, as a poke of a person gives). */
export function lookRound(f, x, kind) {
  const near = peopleOn(f).map(q => [q, Math.abs(q.x - x)]).filter(([, d]) => d < 140).sort((a, b) => a[1] - b[1])[0];
  if (near) emote(near[0], kind, 1.8);
}
/** And everybody on it at once: the floor's network is down. */
export function lookAll(f, kind) { for (const q of peopleOn(f)) emote(q, kind, 1.8); }
/** A word on a machine's display, scrolled through when it is wider than the glass. */
export function displaySays(s, X, Y, w, col, a, bg = '#0b0f12') {
  const sw = signWidth(s) - 1;
  lrect(X - 1, Y - 1, w + 2, 9, bg);
  lx.save(); lx.beginPath(); lx.rect(X, Y, w, 7); lx.clip();
  text3(lx, s, sw <= w ? X + Math.floor((w - sw) / 2) : X + w - Math.floor(a * 20) % (sw + w + 6), Y + 1, col);
  lx.restore();
}
/** The same on a display only five pixels high, its letters as tall as the glass. */
export function lineSays(s, X, Y, w, col, a, bg = '#1a1e26') {
  const sw = signWidth(s) - 1;
  lrect(X, Y, w, 5, bg);
  lx.save(); lx.beginPath(); lx.rect(X, Y, w, 5); lx.clip();
  text3(lx, s, sw <= w ? X + Math.floor((w - sw) / 2) : X + w - Math.floor(a * 20) % (sw + w + 6), Y, col);
  lx.restore();
}
/** The letter of a sign that comes off with the `n`th poke: [x, letter, width],
 *  the sign `s` painted centred over `w` from `x0` (art/furniture.js poster). */
export function letterAt(s, x0, w, n) {
  const out = [];
  let cx = x0 + Math.max(2, Math.floor((w - signWidth(s) + 1) / 2));
  for (const ch of s) { const step = signWidth(ch); if (ch !== ' ') out.push([cx, ch, step - 1]); cx += step; }
  return out.length ? out[((n - 1) * 7) % out.length] : null;
}
