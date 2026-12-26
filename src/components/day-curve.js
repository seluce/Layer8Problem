/**
 * What the time line on the day's curve stops at, and what it says (8.1).
 * Apart from DayChart.svelte so the week suite can hold it.
 */
import { renderRecipe } from '../engine/recipe.js';

/**
 * The day's points, with its end as the last. A decision writes its point as it
 * is taken, and after a mail or a call the clock still runs: the day then ended
 * later than its last point, and often with a ticket more.
 */
export function dayPoints(history, day) {
    const last = history?.at(-1);
    if (!last) return [];
    const end = { m: day.time, l: Math.round(day.fl), a: Math.round(day.al), b: Math.round(day.cr),
                  ...(last.tk === undefined ? {} : { tk: day.tickets }) };
    if (end.m < (last.m ?? 0)) return history;   // time does not run backwards
    return Object.keys(end).some(k => end[k] !== (last[k] ?? 0)) ? [...history, end] : history;
}

/**
 * The point nearest to a minute, as an index. Never a place between two: what
 * the figures were halfway from one decision to the next was never written
 * down. Several can stand in one minute - a result and the written warning it
 * brought, a mail, an item - and there the side decides: coming from the left
 * it is the first of them, past the line it is the last. Both ends of a jump
 * can be reached that way.
 */
export function pointNear(points, minute) {
    let best = 0;
    const at = (i) => points[i].m ?? 0, off = (i) => Math.abs(at(i) - minute);
    for (let i = 1; i < points.length; i++)
        if (off(i) < off(best) || (at(i) === at(best) && minute >= at(i))) best = i;
    return best;
}

/** The log's line for a point (engine_ui log(), `tells`), or null. */
export function logLineOf(entries, index) {
    for (const entry of entries) if (entry.point === index) {
        const text = renderRecipe(entry);
        if (text !== null) return text;
    }
    return null;
}
