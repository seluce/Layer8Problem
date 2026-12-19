import { slotOf } from '../sim/places.js';
import { env } from '../sim/state.js';
import { lx } from './sprites.js';

// Small signs that the house is lived in, over its painted floors: steam off
// a cup while somebody sits at it and off the canteen's dishes at lunch, the
// tube in the basement corridor that will not stay on, the water cooler's
// bottle gulping now and then. The street behind the car park is one more
// (render/street.js).
//
// Read off the clock alone, never off a die (as render/roof.js does), and in
// the game only: the recorded pages and the director's keep the house as it
// was, so LIVED.on is set where the game mounts the stage (src/embed.js).

export const LIVED = { on: false };
const px = (x, y, w, h, c) => { lx.fillStyle = c; lx.fillRect(x, y, w, h); };

/** Whether a cup at `key` holds a fresh coffee at minute `m`: one half hour
 *  in two, each cup on half hours of its own. */
export const freshCoffee = (key, m = env.time) => slotOf(`brew ${key} ${Math.floor((m + slotOf(key, 30)) / 30)}`, 2) === 0;
/** Whether something hot is on the table at minute `m`: lunch, from half
 *  past eleven to a quarter to two. */
export const lunchHot = (m = env.time) => m >= 690 && m < 825;
/** The colours a cup is drawn in on a table (art/furniture.js `on`): the
 *  white one and the coffee. A plate or a salad does not steam. */
export const CUPS = new Set(['#f4f4ef', '#7a3b2a']);

/** Steam off something hot, its rim at x, y: three wisps rising and
 *  thinning, `s` pixels wide (a cup's are one, a dish's two). */
export function steamOff(x, y, t, s = 1, n = 3) {
  for (let i = 0; i < n; i++) {
    const k = (t * 0.45 + i / n) % 1, sway = Math.round(Math.sin(t * 1.7 + i * 2.1 + k * 4) * 1.2);
    px(x + (i % 2) * s + sway, Math.round(y - 1 - k * (8 + 3 * s)), s, s + 1, `rgba(244,247,250,${(0.8 * (1 - k)).toFixed(2)})`);
  }
}

/** The tube that will not stay on: which floor and which of its lamps. */
export const TUBE = { floor: 'ug', x: 412 };
/** Whether it is out at draw time `t`: mostly on, now and then a fit of a
 *  few seconds in which it stutters. */
export function tubeOut(t) {
  if (slotOf(`tubefit${Math.floor(t / 4)}`, 5) !== 0) return false;
  return slotOf(`tubetick${Math.floor(t * 12)}`, 3) === 0;
}
export const tubeDark = (f, x, t) => LIVED.on && f === TUBE.floor && x === TUBE.x && tubeOut(t);

/** A pigeon outside the IT room's window (art/rooms.js, the window at 544
 *  on), staring in while laziness is high: the excuse that one looks in
 *  through the window, judging. By day, and in the game only; read off the
 *  bar and the clock, so it blinks and tilts its head without a die. */
export const SILL_PIGEON = { x: 772, y: 88, from: 70, glass: 0.82 };
export const pigeonStares = (l, ph) => LIVED.on && l >= SILL_PIGEON.from && ph === 'day';
/** How it looks at time t: [eyes shut, head tilt -1/0/1]. */
export function pigeonLook(t) {
  const n = Math.floor(t / 3.1);
  return [t % 3.1 < 0.15, n % 4 === 1 ? 1 : n % 4 === 3 ? -1 : 0];
}

/** The water cooler on the IT floor (art/rooms.js): its bottle, and how
 *  often a bubble goes up it and how long that takes. */
export const COOLER = { x: 439, w: 9, top: 84, bottom: 97, every: 17, rise: 1.4 };
export function coolerGulp(t) {
  if (!LIVED.on) return;
  const k = (t % COOLER.every) / COOLER.rise;
  if (k >= 1) return;
  for (const [d, s, lag] of [[3, 2, 0], [6, 1, 0.25]]) {
    const u = k - lag;
    if (u > 0) px(COOLER.x + d, Math.round(COOLER.bottom - u * (COOLER.bottom - COOLER.top)), s, s, '#e4f4fb');
  }
}
