/**
 * What the phone's lock screen says while nobody writes (8.3): how long until
 * closing time, how far he has walked, the last chat of the day, and one notice
 * of an app.
 *
 * Nothing in it asks for anything: no open tickets, no missed calls. Which of
 * the four actions comes next is the player's whim, and the first version of
 * this read like a list to be worked off.
 *
 * No weather: a scene can change it in the middle of the day, and only the
 * pixel house knows that rule (stage/src/sim/weather.js).
 *
 * Nothing here draws a die or touches the state.
 */
import { shuffled, pickOf, dayOf } from './turn.js';

const CLOSING = 16 * 60 + 30;

/** Until closing time as { h, m }, or null once it is over. */
export const untilHome = (time) => (time >= CLOSING ? null : { h: Math.floor((CLOSING - time) / 60), m: (CLOSING - time) % 60 });

/** Steps by where an answer was given, read off the id: the kitchen, the server
 *  room and an errand mean walking, a call does not. The first ones are the way
 *  in from the car park. */
const STEPS = { cof: 86, srv: 324, sq: 238, lunch: 412 }, WAY_IN = 517;
export const stepsOf = (answers, today) => Object.entries(answers ?? {}).reduce((sum, [id, [day]]) =>
    sum + (day === today ? (STEPS[id.split('_')[0]] ?? 0) + (STEPS[id.split('_')[0]] ? id.length : 0) : 0), WAY_IN);

/** An app says something three times a day, from these hours on, and up to
 *  fifty minutes later than that. */
const HOURS = [8 * 60 + 4, 11 * 60 + 2, 14 * 60 + 5];
/** The notice that stands there now: { entry, at }, or null before the first. */
export function noticeOf(turn, day, time, size) {
    if (!size) return null;
    const today = dayOf(turn, day);
    const at = HOURS.map((from, i) => from + pickOf(50, `${turn.seed}/app/${today}/${i}`));
    const nth = at.filter(m => m <= time).length - 1;
    if (nth < 0) return null;
    const place = today * HOURS.length + nth;
    return { entry: shuffled(size, `${turn.seed}/apps`)[place % size], at: at[nth] };
}
