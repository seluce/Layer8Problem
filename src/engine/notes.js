/**
 * The two yellow notes for whoever is new: one at the excuse, one at looking
 * around. The tutorial knows neither, and its lines are recorded word for word,
 * so what came later is told by a note and not by H.A.L.G.E.R.D., who would be
 * silent there and nowhere else.
 *
 * One at a time, a few scenes each, and gone for good once its button has been
 * used. Never in the lesson, whose scenes cannot be left. The way of one is
 * engine_notes.js, what it looks like FirstNote.svelte.
 */

/** So many scenes, or pauses between two, a note hangs at most. */
export const NOTE_SHOWS = 3;

/** What is stored made safe, or null when nothing has been written yet. */
export function readNotes(raw) {
    let n = null;
    try { n = JSON.parse(raw); } catch { /* unreadable, so nothing written */ }
    if (!n || typeof n !== 'object') return null;
    const count = (v) => Math.min(NOTE_SHOWS, Math.max(0, Math.floor(Number(v)) || 0));
    return { excuse: count(n.excuse), watch: count(n.watch) };
}

/** How often each has hung. Whoever played before there were notes knows the
 *  excuse by now, and the house if they ever poked something in it. */
export function notesOf(state) {
    if (state.notes) return state.notes;
    const a = state.archive ?? {};
    return {
        excuse: (a.stats?.daysStarted ?? 0) > 1 ? NOTE_SHOWS : 0,
        watch: a.pokedFloors?.length ? NOTE_SHOWS : 0
    };
}

/** Whether this one hangs now. The second waits until the first is gone, and
 *  there is nothing to look around in but the pixel look. */
export function noteHangs(state, which) {
    const n = notesOf(state);
    if (state.isPartyMode || n[which] >= NOTE_SHOWS) return false;
    return which === 'excuse' || (!!state.stageLive && n.excuse >= NOTE_SHOWS);
}
