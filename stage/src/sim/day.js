import { hooks } from '../core/hooks.js';
import { freshen } from '../core/fresh.js';
import { W } from './state.js';
import { DAY_IDS, setDay, setFlags } from '../week/calendar.js';
import { note } from './life.js';
import { applyTraces } from '../week/week.js';
import { applyPhase } from './loop.js';

// The start of a stage day, the same for a demo page and for the game.

export const MORNING = DAY_IDS.map(d => `morning.${d}`);

/** `day` 0-4 (Monday = 0); `flags` name -> dayIndex set (Monday = 1), as the game keeps them. */
/** A day as a freshly loaded page has it: the world put back, the clock at
 *  7:30, the light of the hour, then the day itself. */
export function beginDay({ day = 0, flags = {} } = {}) {
  freshen();
  setDay(day); applyPhase();
  setUpDay({ day, flags });
}
export function setUpDay({ day = 0, flags = {} } = {}) {
  setDay(day);
  hooks.newDay?.();
  if (day >= 1) {
    Object.assign(W, { fridgeNotes: Math.min(5, day + 1), dishes: [2, 5, 7, 8, 8][day], cans: [1, 4, 6, 7, 9][day] });
    setFlags(flags); applyTraces(); hooks.remember?.();
  } else setFlags(flags);
  note(MORNING[day], day >= 1 ? 120 : 860, 1);
  applyTraces();
}
