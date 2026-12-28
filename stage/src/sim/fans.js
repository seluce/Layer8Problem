import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { given } from '../week/calendar.js';
import { clock, env } from './state.js';
import { PLACES } from './places.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';
import { WEATHER } from './weather.js';
import { monthOfDay } from './season.js';

// The fans of June, July and August (sim/season.js): one on a stand between
// Kevin and Müller, which swings from the one to the other, a small one on
// Chantal's desk, and the boss's own, eight hundred euros and without blades
// (srv_overheat_warning_1 knows it). In the game only; drawn by
// render/season.js.
//
// The text goes first here too. Whoever reads that it is fourteen degrees in
// the office sees no fan turning for the rest of that day, nor under a morning
// that has the air conditioning blow down the back of the neck, nor in the
// rain. And the boss's stands wherever an answer has put it.

const SUMMER = [6, 7, 8];
/** By the clock: once it has got warm, until the first ones leave. */
export const FAN_HOURS = [575, 1010];
/** The morning with the cold draught, and the scenes that have it cold in
 *  the house. season.test.mjs reads the texts for more of them. */
export const COLD_MOODS = ['mood_normal_45', 'mood_normal_29', 'mood_snack_5'];
export const COLD_SCENES = ['rep_egon_story_2b', 'rep_egon_story_2c', 'rep_egon_nemesis_1', 'sq_elster_blockade_1', 'sq_westfluegel_heizung', 'sq_drafty_door_2b', 'sq_drafty_door_2c', 'sq_temp_2a', 'sq_window_1', 'lunch_gruppenfoto'];

/** Where they stand, each in its floor's own numbers. */
export const FAN_AT = {
  it: { floor: 'og2', x: 668, y: 128 },
  // on the desk's top, so in front of the desk
  marketing: { floor: 'og1', x: PLACES.chantalSeat.x + 37, y: 113, depth: PLACES.chantalSeat.y + 0.7 },
  boss: { floor: 'og5', x: PLACES.ceoSeat.x - 34, y: 126 }
};
/** `cold` once a scene had it cold today; `it` whom the one in the IT office
 *  blows at, -1 Kevin, 1 Müller, 0 both in turn; `at` since when; `hard` the
 *  fans poked, until when each runs at full tilt. */
export const FANS = { cold: false, it: 0, at: 0, hard: {} };
const reset = () => Object.assign(FANS, { cold: false, it: 0, at: 0, hard: {} });
reset(); onFresh(reset);

/** Whether it is their time of the year, and that they turn just now. */
export const fansStand = () => SUMMER.includes(monthOfDay()) && !GALA.on;
export function fansTurn() {
  return fansStand() && !FANS.cold && !COLD_MOODS.includes(WEATHER.mood) && WEATHER.now !== 'rain' && env.time >= FAN_HOURS[0] && env.time < FAN_HOURS[1];
}
/** How long one of the two has it to himself, if nobody turns it back. */
const KEEPS = 90;
/** Every step of the day: a scene that has it cold turns them off. */
export function stepFans() {
  if (SCENE.id && COLD_SCENES.includes(SCENE.id)) FANS.cold = true;
  if (FANS.it && clock - FANS.at > KEEPS) turnFan(0);
}

// what a decision left between the two desks, and the scene in which Müller
// has a small one of his own there (staging/acts-reputation.js)
export const IN_ITS_PLACE = ['extinguisher', 'officePowder', 'wasteBags', 'notCafe', 'charredHeap'], ITS_SCENES = ['rep_egon_filler_bad_1'];
/** The boss's is in the server room: Müller took it (answer 1), until the
 *  follow-up brought it back; or it runs there with all the others. */
const bossless = () => (given('srv_overheat_warning_1') === 1 && ![1, 2].includes(given('srv_overheat_warning_2b'))) || !!hooks.thingShown?.('massageChair');
/** Whether the fan `id` stands in its place now. */
export function fanThere(id) {
  if (!fansStand() || hooks.thingShown?.('fanLane')) return false;
  if (id === 'boss') return !bossless();
  if (id !== 'it') return true;
  const { x } = FAN_AT.it;
  return !ITS_SCENES.includes(SCENE.id) && !IN_ITS_PLACE.some(k => hooks.thingShown?.(k)) && !(hooks.actThings?.('og2') ?? []).some(th => Math.abs(th.x - x) < 24);
}
export const itFanOn = () => fansTurn() && fanThere('it');
export const bossFanOn = () => fansTurn() && fanThere('boss');
export function turnFan(way) { FANS.it = way; FANS.at = clock; }
/** Where the head of the one on the stand looks, -1 to 1. */
export function headAt(t = clock) {
  if (!FANS.it) return Math.sin(t * 0.55);
  // turned by hand: there at once, near enough
  return FANS.it * Math.min(1, 0.3 + (t - FANS.at) * 2);
}
