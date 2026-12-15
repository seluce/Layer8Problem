import { keepFresh } from '../core/fresh.js';
import { tx } from '../core/text.js';

// ---------- traces: what earlier events leave behind, and for how long ----------
// the weekdays as ids; what they are called comes from the text tree
export const DAY_IDS = ['mon', 'tue', 'wed', 'thu', 'fri'];
export const dayName = d => tx(`day.${DAY_IDS[d]}`);
export let DAY = 0;
export function setDay(d) { DAY = d; }
export const BOX = { x: 360, w: 26, y: 141, h: 30 };

// story flags as the game keeps them: name -> the dayIndex it was set on
// (Monday = 1), or true outside a week. A trace is seen from the next morning.
export const FLAGS = {};
export const AGE = new Map();
export function age(f) { return AGE.get(f) || 0; }
export function has(f) { return AGE.has(f); }
export function setFlags(flags) { for (const k of Object.keys(FLAGS)) delete FLAGS[k]; Object.assign(FLAGS, flags); recount(); }
export function recount() { AGE.clear(); for (const [f, set] of Object.entries(FLAGS)) if (typeof set === 'number' && set - 1 < DAY) AGE.set(f, DAY + 1 - set); }
// ---------- world state that follows the flags and their age ----------
export const TR = { leak: 0, puddle: 0, udder: 2, dysonGone: false, ficusGone: false, frame: null, sneeze: 25, heartAt: 0, kitchenHeart: 0, splash: 0, pile: 0, seen: {} };
export function elevBroken() { const a = age('path_elevator_tech'); return a > 0 && (a <= 2 || (a === 3 && !TR.elevFixed)); }
export function useStairs(c) { const m = age('path_elevator_markus'); return elevBroken() || (c.id === 'mueller' && m >= 1 && m <= 2); }
export function gossipAtBox() { return has('path_karton_kult'); }
export function propFor(c, p) { const a = age('path_spill_clean'); return p === 'mug' && c.id === 'mueller' && a >= 1 && a <= 2 ? 'sippy' : p; }
export function wichtigAway() { return age('path_fire_rain') === 2; }
export function taped() { const ta = age('path_leak_tape'), ba = age('path_leak_bucket'); return ta > 0 || ba >= 4 || (ba === 3 && !!TR.bucketTaped); }
export function bucketOn() { const ba = age('path_leak_bucket'); return ba > 0 && (ba <= 2 || (ba === 3 && !TR.bucketTaped)); }
export function stickers() { const a = age('path_elster_audit'); return a >= 2 || (a === 1 && !!TR.audited); }
export function cheapFan() { const a = age('path_overheat_dyson'); return a >= 3 || (a === 2 && !!TR.cheapFan); }
keepFresh(FLAGS, AGE, TR);
