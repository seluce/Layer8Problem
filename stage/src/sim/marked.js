import { CH } from './state.js';
import { marksOn } from '../traces/marks.js';
import { HOUSE } from './offstage.js';
import { WALKERS } from './walkons.js';

// What people wear and carry while a trace line stands (src/traces/marks.js):
// written onto every figure of theirs, on the IT floor, in the house and
// among the walk-ons, so whichever is drawn shows it (art/figures.js reads
// `carry` where nothing else is in the hand, render/marks.js draws `wear`).
export function stepMarks() {
  const wear = {}, carry = {};
  for (const m of marksOn()) if (m.who) { if (m.wears) wear[m.who] = m.wears; if (m.carries) carry[m.who] = m.carries; }
  for (const group of [CH, HOUSE, WALKERS]) for (const [id, c] of Object.entries(group)) {
    c.wear = wear[id] || null; c.carry = carry[id] || null;
  }
}
