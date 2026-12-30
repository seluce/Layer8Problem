/**
 * Where the house stands in what it has to tell (8.2).
 *
 * The posts, the headlines, the survey and the notes without a reason all come
 * out of one order each. Until now every run shuffled its own, and a day after
 * a day - or a second week - said again what the one before it had just said.
 * So the order belongs to the career, and a run takes its stretch of it: the
 * next one goes on behind it, and nothing comes round before the rest has.
 *
 *   seed    makes the order this career's own; the moment its first run began
 *   day     days handed out: the posts, the survey, the lists, the headlines
 *   note    general notes of the board handed out
 *   story   parts of the stories told, five to a story
 *
 * `archive.turn` is where the next run begins. `state.turn` is where this one
 * does; it is a field of the day and lies in its save, so a page loaded again
 * finds the same wall. Nothing here draws a die.
 *
 * Only a day that has begun is counted: a week takes its first one at the start
 * (takeTurn) and another every night (nextDay). Up to then it took all five on
 * Monday, and whoever lost it on Tuesday never saw three days of posts and met
 * the old ones again two weeks sooner.
 */
/** A number out of a text, the same one every time (FNV-1a). */
function hashOf(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    // the low bits of FNV repeat themselves, and a modulo reads just those
    h ^= h >>> 15; h = Math.imul(h, 2246822519); h ^= h >>> 13;
    return h >>> 0;
}
/** 0 to n - 1 in the run's own order. */
export function shuffled(n, seed) {
    return [...Array(n).keys()].map(i => [hashOf(`${seed}/${i}`), i]).sort((a, b) => a[0] - b[0]).map(e => e[1]);
}
export const pickOf = (n, seed) => (n ? hashOf(String(seed)) % n : 0);

/** How many parts a story has, one a day. */
export const STORY_PARTS = 5;
/** So many general notes hang when nothing has happened, and so many of them are new on a morning in the week. */
export const NOTES_UP = 7, NOTES_NEW = 3;

const FIELDS = ['seed', 'day', 'note', 'story'];
export const freshTurn = () => ({ seed: 0, day: 0, note: 0, story: 0 });
/** A stored one made safe. */
export const mergeTurn = (saved) => Object.fromEntries(FIELDS.map(k =>
    [k, Number.isInteger(saved?.[k]) && saved[k] >= 0 ? saved[k] : 0]));

/** How many days into its run `day` is: 0 in the day mode and on Monday. */
const into = (day) => Math.max(0, day - 1);

/**
 * What a run gets, and where the one after it begins: [mine, next]. A week
 * begins its stories at the first part, whatever single days came before it,
 * and keeps all five: one that was told halfway does not go on in another run.
 */
export function takeTurn(at, week) {
    const story = week ? Math.ceil(at.story / STORY_PARTS) * STORY_PARTS : at.story;
    return [{ ...at, story },
            { seed: at.seed, day: at.day + 1, note: at.note + NOTES_UP, story: story + (week ? STORY_PARTS : 1) }];
}
/**
 * The next morning of a week, `day` its weekday: [mine, next] once more. It
 * takes the first day nobody has had, so a single day played while the week lay
 * in its save is not told again in it; with none in between, `mine` stays.
 */
export function nextDay(mine, at, day) {
    const note = at.note + NOTES_NEW;
    return [{ ...mine, day: Math.max(0, at.day - into(day)), note: Math.max(0, note - NOTES_UP - into(day) * NOTES_NEW) },
            { ...at, day: at.day + 1, note }];
}

/** The career's day, counted from 0. */
export const dayOf = (turn, day) => turn.day + into(day);
/** The first of the general notes that hang on this day, as a place in the order. */
export const noteOf = (turn, day) => turn.note + into(day) * NOTES_NEW;
/** Which story is told, and which part of it is today's: { nth, part }. */
export const storyOf = (turn, day) => {
    const at = turn.story + into(day);
    return { nth: Math.floor(at / STORY_PARTS), part: at % STORY_PARTS };
};
/** `many` places out of `n`, from `from` on, in the career's own order for `what`. */
export function inOrder(turn, what, n, from, many = 1) {
    const order = n ? shuffled(n, `${turn.seed}/${what}`) : [];
    return Array.from({ length: Math.min(many, n) }, (_, i) => order[(from + i) % n]);
}
