import { hooks } from '../core/hooks.js';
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
  // what a script plays itself (`replaces`) is not on them yet, or no longer
  const wear = {}, carry = {}, played = hooks.actReplaces?.() ?? [];
  for (const m of marksOn()) if (m.who && !played.includes(m.flag)) { if (m.wears) wear[m.who] = m.wears; if (m.carries) carry[m.who] = m.carries; }
  // (and where an answer takes him, he is somebody its script brings: sim/acts.js)
  const taken = (hooks.actCast?.() ?? []).filter(c => CH[c.id] || HOUSE[c.id]).map(c => [c.id, c]);
  for (const [id, c] of [...[CH, HOUSE, WALKERS].flatMap(group => Object.entries(group)), ...taken]) {
    c.wear = wear[id] || c.wears || null; c.carry = carry[id] || null;
    // what a script puts on somebody (`+bent`) is in their legs as well
    const legs = GAIT_PACE[c.donned] ? c.donned : c.wear;
    c.gait = GAIT_PACE[legs] ? GAIT_OF[legs] ?? legs : null; c.pace = GAIT_PACE[legs] ?? null;
  }
}
