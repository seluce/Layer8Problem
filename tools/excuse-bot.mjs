/**
 * The excuse as both simulators play it (8.2). The rules are the game's own
 * (src/engine/excuses.js); what stands here is how a player uses them, and the
 * hand copy of engine_excuses.takeExcuse().
 *
 * Whoever thinks takes the card that does the least harm to this listener,
 * and most others the one with the best sentence on it.
 */
import { PEOPLE, NAME_OF, outOfHouse } from '../src/engine/favours.js';
import { EXCUSES, TAKES, RETURNS, EARSHOT, inEarshot, layOut, listenerOf, takenBy, owedScene } from '../src/engine/excuses.js';

const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** What a day starts with; a week hands the two through its nights. */
export const freshLies = () => ({ lies: [], fled: {} });

/** The scene of this pool he ran from and that comes back now, or null. */
export const fledScene = (pool, s) => owedScene(s.fled, pool, s.time, s.dayIndex ?? 0);
/** It is on the table again (engine_excuses.fledSeen). */
export const fledSeen = (s, id) => { if (s.fled[id]) s.fled[id].owed = false; };

/** He runs from `ev`: the answer that is booked instead of one of its own. */
export function flee(s, ev, thinks) {
    const near = !listenerOf(ev) && Math.random() < EARSHOT ? inEarshot(ev, outOfHouse(s.f, s.time)) : [];
    const w = listenerOf(ev) ?? (near.length ? PEOPLE[rnd(near)] : null), cards = layOut(rnd).map(x => {
        const how = takenBy(w, EXCUSES[x].kind, s.lies), { rep = 0, a = 0, b = 0 } = TAKES[how] ?? {};
        return { x, how, o: { m: EXCUSES[x].m, l: EXCUSES[x].l, a, b, ...(rep ? { rep: { [NAME_OF[w]]: rep } } : {}) }, harm: a + 2 * b + EXCUSES[x].l * 0.6 };
    });
    const card = thinks ? cards.reduce((p, c) => (c.harm < p.harm ? c : p)) : rnd(cards);
    s.excusesLeft--;
    s.used.delete(ev.id);
    s.lies.push({ x: card.x, w });
    s.fled[ev.id] = { at: s.time, d: s.dayIndex ?? 0, owed: Math.random() < RETURNS.share };
    return card.o;
}
