import { DAY, GIVEN, given, has } from '../week/calendar.js';
import { WEATHER } from './weather.js';
import { STANDING } from './reactions.js';
import { vals } from './state.js';

// What the people of the house may show by now (sim/lives.js), and the one
// place that answers it.
//
// Two memories. The CAREER stays across every run: how many days the player
// has been in the house, which events he has ever seen, which stories he has
// finished. What somebody IS, and what the player KNOWS about them, belongs
// there - Egon's nap in the training room was always his, the player knows
// it since the scene that found him there. The WEEK is what this run decided
// (the answers, the flags), the weekday, the weather, the three bars: what
// follows from a decision belongs there, and next week the house is fresh.
//
// The game hands the career over with the day (src/engine/engine_stage.js
// stageCareer); the director page and the benches start with none.

/** The career's steps: known from the third day on, familiar from the
 *  tenth, a regular from the twenty-fifth or the fourth week begun. */
export const TIERS = { known: 3, familiar: 10, regular: 25, regularWeeks: 4 };
export const TIER_NAMES = Object.keys(TIERS).filter(k => k !== 'regularWeeks');

export const CAREER = { days: 0, weeks: 0, badges: [], seen: [] };
/** The events this run has opened: the day's start hands them over, and
 *  every scene that opens adds its own (src/embed.js). */
export const MET = new Set();
/** The spots GlobalCorp FM has played today, by id (stage.js radio). */
export const HEARD = new Set();
export function setCareer(c = {}, run = []) {
  Object.assign(CAREER, { days: c.days ?? 0, weeks: c.weeks ?? 0, badges: [...(c.badges ?? [])], seen: [...(c.seen ?? [])] });
  MET.clear(); for (const id of run) MET.add(id);
  HEARD.clear();
}
export const hear = spot => { if (spot) HEARD.add(spot); };
export const tierReached = tier => CAREER.days >= TIERS[tier] || (tier === 'regular' && CAREER.weeks >= TIERS.regularWeeks);

// The four steps of how somebody stands with him (STANDING, -100 to 100).
export const REGARD = { friendly: 25, close: 60, cool: -25, hostile: -60 };
const regardOf = (who, step) => { const v = STANDING[who] ?? 0, n = REGARD[step]; return n > 0 ? v >= n : v <= n; };

/** An event the player has met: in an earlier run (the career), or in this
 *  one - opened today or answered this week. */
export const metEvent = id => CAREER.seen.includes(id) || MET.has(id) || given(id) != null;

const cmp = (v, [op, n]) => v != null && (op === '>=' ? v >= n : op === '<=' ? v <= n : op === '>' ? v > n : v < n);

/**
 * Whether `o` holds for `who`. Every key given must hold:
 *   tier      'known' | 'familiar' | 'regular' (the career's days)
 *   seen      [event ids]: one of them met, ever
 *   given     [event id, answer index]: answered so this week
 *   ago       with `given`: [from, to] days since that answer, 0 is today
 *   answered  event id: answered at all this week
 *   flag      a story flag of this week
 *   badge     an achievement id the career holds
 *   regard    'friendly' | 'close' | 'cool' | 'hostile', of `who`
 *   days      weekday indices, 0 Monday
 *   weather   'clear' | 'cloudy' | 'rain'
 *   heard     a spot id GlobalCorp FM has played today
 *   vals      { l | a | b: ['>=', n] }, the game's three bars
 *   any       [conditions]: one of them
 *   not       a condition that must NOT hold
 * Left out or null: always. A list is one of them (`any`).
 */
export function open(o, who) {
  if (!o) return true;
  if (Array.isArray(o)) return o.some(x => open(x, who));
  if (o.tier && !tierReached(o.tier)) return false;
  if (o.seen && !o.seen.some(metEvent)) return false;
  if (o.given && given(o.given[0]) !== o.given[1]) return false;
  if (o.ago && !(o.given && cmp(GIVEN.get(o.given[0])?.ago, ['>=', o.ago[0]]) && cmp(GIVEN.get(o.given[0])?.ago, ['<=', o.ago[1]]))) return false;
  if (o.answered && given(o.answered) == null) return false;
  if (o.flag && !has(o.flag)) return false;
  if (o.badge && !CAREER.badges.includes(o.badge)) return false;
  if (o.regard && !regardOf(o.of ?? who, o.regard)) return false;
  if (o.days && !o.days.includes(DAY)) return false;
  if (o.weather && !o.weather.includes(WEATHER.now)) return false;
  if (o.heard && !HEARD.has(o.heard)) return false;
  if (o.vals && !Object.entries(o.vals).every(([k, r]) => cmp(vals[k], r))) return false;
  if (o.any && !o.any.some(x => open(x, who))) return false;
  if (o.not && open(o.not, who)) return false;
  return true;
}

/** Every key a condition may carry (\`of\` names whose regard is meant). */
export const CONDITION_KEYS = ['tier', 'seen', 'given', 'ago', 'answered', 'flag', 'badge', 'regard', 'of', 'days', 'weather', 'heard', 'vals', 'any', 'not'];

/** What kind of thing brings it, for the notebook's hint: the strongest
 *  condition it carries. */
export function kindOf(o) {
  if (!o) return 'always';
  if (Array.isArray(o)) return kindOf(o[0]);
  if (o.badge) return 'badge';
  if (o.seen) return 'told';
  if (o.given || o.answered || o.flag || o.heard) return 'decided';
  if (o.regard) return 'regard';
  if (o.tier) return 'time';
  if (o.any) return kindOf(o.any[0]);
  return 'always';
}

/** Every event id, badge and flag a condition asks for, for the benches and
 *  for LIFE_ASKS (what the game has to hand over). */
export function asks(o, out = { seen: new Set(), given: new Set(), badges: new Set(), flags: new Set(), heard: new Set() }) {
  if (!o) return out;
  if (Array.isArray(o)) { o.forEach(x => asks(x, out)); return out; }
  for (const id of o.seen ?? []) out.seen.add(id);
  if (o.given) out.given.add(o.given[0]);
  if (o.answered) out.given.add(o.answered);
  if (o.badge) out.badges.add(o.badge);
  if (o.flag) out.flags.add(o.flag);
  if (o.heard) out.heard.add(o.heard);
  asks(o.any, out); asks(o.not, out);
  return out;
}
