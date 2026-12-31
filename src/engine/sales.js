/**
 * The sales wall that goes on (8.3): its rules, without a word of its texts.
 *
 * Every day of the career Markus has sold something that does not exist, and
 * wants a word from the IT that it will work. The next day it is a pilot, and
 * from the day after the wall says what became of it - by the answer Müller
 * gave. None is an answer too: sales takes silence for enthusiasm, and the
 * deal goes the way of a yes.
 *
 * Which deal a day has follows from the career's turn (turn.js), so twenty of
 * them are four weeks in which nothing comes twice, and nothing here draws a
 * die. The words are `sales.pool` in data_intranet.js, by their place; a new
 * deal goes on the end. engine_portal.portalClear() books, and the simulators
 * play it through tools/portal-bot.mjs.
 */
import { inOrder } from './turn.js';

/** What he can say to a deal: he promises it, asks back, or refuses. */
export const CLEARANCES = ['yes', 'ask', 'no'];
/** What each brings, once a day. `rep` is Markus'. */
export const CLEAR_GIVES = {
    yes: { tickets: 1, b: -3, rep: 2 },
    ask: { l: 3 },
    no:  { a: -3, b: 4, rep: -2 }
};
/** So many deals of the days before still hang there, and so many cards the wall has with the printed ones. */
export const RUNNING = 4, CARDS = 6;
/** So many answers the career keeps: more than still hang, for the personnel file. */
const KEPT = 8;

/** A stored list made safe: [[day of the career, answer], ...], the oldest first. */
export const mergeDeals = (saved) => (Array.isArray(saved) ? saved : [])
    .filter(one => Array.isArray(one) && Number.isInteger(one[0]) && one[0] >= 0 && CLEARANCES.includes(one[1]))
    .map(([day, answer]) => [day, answer]).slice(-KEPT);
/** What he said on that day of the career, or null. */
export const saidOn = (deals, day) => mergeDeals(deals).find(one => one[0] === day)?.[1] ?? null;
/** Said: what the career knows from now on. */
export const cleared = (deals, day, answer) => [...mergeDeals(deals).filter(one => one[0] !== day), [day, answer]].slice(-KEPT);

/** Which deal that day of the career has, as a place in the pool. */
export const dealOn = (count, turn, day) => inOrder(turn, 'deals', count, day)[0];

/**
 * The wall on a day of the career: `today` { i, said } waits for a word, `running`
 * are the deals before it, the newest first, [{ i, said, over }] - a pilot on its
 * second day, `over` from its third - and `printed` the places of the old
 * successes that fill it up.
 */
export function wallOn(count, printed, { turn, day, deals }) {
    const running = [];
    for (let d = day - 1; d >= 0 && day - d <= RUNNING; d--) running.push({ i: dealOn(count, turn, d), said: saidOn(deals, d), over: day - d > 1 });
    return { today: { i: dealOn(count, turn, day), said: saidOn(deals, day) }, running, printed: inOrder(turn, 'references', printed, day, CARDS - 1 - running.length) };
}
/** The answers he has given, the newest first: [{ i, said }]. For the personnel file. */
export const clearedDeals = (count, turn, deals) => mergeDeals(deals).reverse().map(([day, said]) => ({ i: dealOn(count, turn, day), said }));
