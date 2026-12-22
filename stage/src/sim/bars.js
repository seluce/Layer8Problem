import { CH, env, vals } from './state.js';
import { SP } from './places.js';
import { SCENE } from './scene.js';

// What the three bars leave in the house, in the game alone (src/embed.js).
//
// Laziness leaves mugs on Müller's desk, one at a time and gone the next
// morning (art/trophies.js MUGS). Aggro has the colleagues walk round his
// place in an arc while he sits at it: whoever passes from one side of the
// IT room to the other goes along the front (life.js go asks `berth`). The
// boss radar needed nothing new: the more of it, the more often Dr. Wichtig
// is on the IT floor already (life.js, loop.js, everyday.js).
//
// Nothing here draws a number or touches W: the recorded days have no game
// clock, so neither ever begins in them.

export const BARS = { on: false, cups: 0, cupAt: -1e9 };
// a mug from 50 laziness, another every 15 up to three, at most one every 20 minutes
export const CUPS = { from: 50, step: 15, every: 20 };
export const cupsFor = l => l < CUPS.from ? 0 : Math.min(3, 1 + Math.floor((l - CUPS.from) / CUPS.step));
/** A new morning (src/embed.js startDay, after the clock is set): a clean desk. */
export function resetBars() { Object.assign(BARS, { on: true, cups: 0, cupAt: env.time }); }
/** The day is over: nothing more piles up, and what stands stays till morning. */
export function endBars() { BARS.on = false; }
/** The frame the player sees (src/embed.js stageFrame). */
export function pileCups() {
  if (!BARS.on || env.clock !== 'game') return;
  if (BARS.cups < cupsFor(vals.l) && env.time - BARS.cupAt >= CUPS.every) { BARS.cups++; BARS.cupAt = env.time; }
}

// the arc: from this much aggro, round his place between left and right,
// along the front of the room, 13 in front of his chair: near enough that
// they feel his mood on the way (sim/noticing.js NOSE)
export const BERTH = { aggro: 75, left: 652, right: 728, y: 145 };
const atHisDesk = () => { const m = CH.mueller; return m.visible && !m.off && !m.inElev && m.sit && Math.abs(m.x - SP.muellerSeat[0]) < 6; };
/** A walk just planned (life.js go): if it passes him, round him. Says whether it did. */
export function berth(c) {
  if (!BARS.on || env.clock !== 'game' || SCENE.id || c === CH.mueller || vals.a < BERTH.aggro || !c.path?.length || !atHisDesk()) return false;
  const { left, right, y } = BERTH, to = c.path.at(-1);
  const ltr = c.x < left && to.x > right, rtl = c.x > right && to.x < left;
  if (!ltr && !rtl) return false;
  const i = c.path.findIndex(p => ltr ? p.x > left : p.x < right);
  c.path.splice(i, 0, ...(ltr ? [left, right] : [right, left]).map(x => ({ x, y })));
  return true;
}
