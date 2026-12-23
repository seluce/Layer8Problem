import { CH } from './state.js';
import { marksOn } from '../traces/marks.js';
import { HOUSE } from './offstage.js';
import { WALKERS } from './walkons.js';

// What people wear and carry while a trace line stands (src/traces/marks.js):
// written onto every figure of theirs, on the IT floor, in the house and
// among the walk-ons, so whichever is drawn shows it (art/figures.js reads
// `carry` where nothing else is in the hand, render/marks.js draws `wear`).
// A few things worn are in the legs: `gait` is how the figure steps
// (art/figures.js), `pace` how fast it goes between scenes (sim/loop.js,
// sim/offstage.js); a scene's script keeps its own timing. What somebody has
// on every day of theirs stands with the walk-on (`wears`, sim/walkons.js).
export const GAIT_PACE = { stiff: 0.55, limp: 0.7, bent: 0.6 };
// a gait that steps like another: the limp has the stiff legs, only slower
const GAIT_OF = { limp: 'stiff' };
export function stepMarks() {
  const wear = {}, carry = {};
  for (const m of marksOn()) if (m.who) { if (m.wears) wear[m.who] = m.wears; if (m.carries) carry[m.who] = m.carries; }
  for (const group of [CH, HOUSE, WALKERS]) for (const [id, c] of Object.entries(group)) {
    c.wear = wear[id] || c.wears || null; c.carry = carry[id] || null;
    c.gait = GAIT_PACE[c.wear] ? GAIT_OF[c.wear] ?? c.wear : null; c.pace = GAIT_PACE[c.wear] ?? null;
  }
}
