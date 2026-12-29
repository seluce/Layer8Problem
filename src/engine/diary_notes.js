/**
 * What gets written into Müller's diary after he has closed it (8.2).
 *
 * He leaves it lying about, and the house reads. annotate() runs once an
 * evening, when a new page goes into the book, and writes on OLDER pages only:
 * where a story went on, Müller himself notes the page it went on to; he answers
 * what somebody wrote; and now and then somebody writes. The words are in
 * data_margins.js, kept is who wrote what beside which paragraph.
 *
 * A page holds them in `n`, a list of
 *
 *   w   who: 'egon', 'gabi', ..., 'bello' for a paw, 'me' for Müller
 *   at  when, the `at` of the page he wrote that evening
 *   p   the paragraph it stands under; without one it stands at the foot
 *   i   a note about the page and not about a scene: 'fragment:line'
 *   g   a step of Gunter's story, counted from 1
 *   to  Müller's own: the day, in this run, the story went on; `l` is the line
 *   r   when Müller wrote his answer under it
 *
 * and beside that `rd`, when the player last had the page open, and `g`, how far
 * Gunter's story had come that evening: the pages it stands on fall out of the
 * book one day.
 *
 * Nothing here touches the state, so the tests can use it as it is.
 */
import { pageOf } from './diary_book.js';

// Somebody writes the longer it has been quiet: by evenings since the last note.
// It comes to one on every third evening, and one in the first week.
const QUIET = [0, 0.12, 0.3, 0.55, 1];
// How many pages back they leaf, how many notes a page takes, and how many
// paragraphs and notes together: a paper glued in counts for two.
const BACK = 15, FULL = 2, CROWDED = 9;
const SCENES = 0.75, ANSWERS = 0.6, GUNTER = 0.55, GUNTER_REST = 2;

const roll = (share) => Math.random() < share;
function draw(list) {
    let left = Math.random() * list.reduce((sum, one) => sum + one.w, 0);
    return list.find(one => (left -= one.w) < 0) ?? list.at(-1);
}

/** A page as the conditions in data_margins.js see it. */
export const viewOf = (page) => ({
    end: page.e, day: page.d, week: !!page.wk, lines: page.p.length,
    sheet: page.k?.[0] ?? null, drawing: page.z ?? null, stain: !!page.r, also: !!page.x, eared: page.ear > 0
});

/** The words of a note, `{ text, back }`, or undefined when there are none any more. */
export function wordsOf(margins, page, note) {
    if (note.g) return margins.gunter[note.g - 1];
    if (note.i) {
        const [id, i] = note.i.split(':');
        return margins.pages.find(one => one.id === id)?.lines[i];
    }
    const [id, key] = page.p[note.p] ?? [];
    return margins.scenes[id]?.find(one => one.who === note.w && one.on.includes(key));
}

const isNew = (note, page) => (note.w !== 'me' && note.at > (page.rd ?? 0)) || (note.r ?? 0) > (page.rd ?? 0);
/** Whether somebody has written on a page since it was last open. What Müller adds himself does not count. */
export const hasNews = (page) => !!page.n?.some(note => isNew(note, page));
/** The number of the newest page with something unread on it, or 0. */
export const newsAt = (pages) => pages?.findLast(hasNews)?.no ?? 0;

/**
 * The book after an evening; the page just written is the one with the latest `at`.
 *
 * @param {object}   by
 * @param {object}   by.margins  the texts (DB.margins)
 * @param {object[]} by.origins  where scenes of tonight's page began: { d, id, key }
 * @param {boolean}  by.lived    whether Müller has told Kevin of the goblin
 * @param {boolean}  by.again    the evening was in the book already: nobody else gets a second go
 */
export function annotate(pages, { margins, origins = [], lived = false, again = false }) {
    const tonight = pages.reduce((a, b) => (b.at > a.at ? b : a), pages[0]), at = tonight?.at;
    if (!margins || pages.length < 2) return pages;
    const write = (page, note) => { pages = pages.map(one => (one.no === page.no ? { ...one, n: [...(one.n ?? []), { at, ...note }] } : one)); };
    // each place once, each hand, and never so many that the page has to be scrolled
    const room = (page, p, who) => (page.n?.length ?? 0) < FULL && page.p.length + (page.k ? 2 : 0) + (page.n?.length ?? 0) < CROWDED && !page.n?.some(note => note.p === p || note.w === who);

    // Where a story went on.
    for (const { d, id, key } of origins) {
        const page = pageOf(pages, tonight.run, d), p = page?.p.findIndex(line => line[0] === id && line[1] === key) ?? -1;
        if (p < 0 || page === tonight || !room(page, p, 'me')) continue;
        write(page, { w: 'me', p, to: tonight.d, l: Math.floor(Math.random() * margins.later.length) });
        break;
    }
    if (again) return pages;

    const old = pages.slice(0, -1), notes = old.flatMap(page => (page.n ?? []).filter(note => note.w !== 'me').map(note => ({ page, note })));
    const steps = Math.max(0, ...pages.map(page => page.g ?? 0));

    // His answer to one of the notes. Gunter's story waits for his.
    const open = notes.filter(({ page, note }) => !note.r && wordsOf(margins, page, note)?.back);
    const asked = open.find(({ note }) => note.g) ?? open.at(-1);
    if (asked && roll(ANSWERS)) pages = pages.map(one => (one.no === asked.page.no ? { ...one, n: one.n.map(note => (note === asked.note ? { ...note, r: at } : note)) } : one));

    const last = notes.reduce((a, b) => (a && a.note.at > b.note.at ? a : b), null)?.note;
    const quiet = old.filter(page => page.at >= (last?.at ?? 0)).length;
    const count = (step) => { pages = pages.map(one => (one.no === tonight.no ? { ...one, g: step } : one)); };
    if (steps) count(steps);

    // Gunter's next, at the foot of last night's page.
    const next = margins.gunter[steps], rested = !steps || old.filter(page => page.g === steps).length >= GUNTER_REST;
    if (lived && next && rested && !open.some(({ note }) => note.g) && next.who !== last?.w && room(old.at(-1), undefined, next.who) && roll(GUNTER)) {
        write(old.at(-1), { w: next.who, g: steps + 1 });
        count(steps + 1);
        return pages;
    }
    if (!roll(QUIET[Math.min(quiet, QUIET.length - 1)])) return pages;

    // Anybody else, about something they were in or about the page itself.
    const used = new Set(notes.map(({ page, note }) => note.i ?? `${note.w}|${page.p[note.p]?.slice(0, 2)}`));
    const scenes = [], others = [];
    for (const [age, page] of pages.slice(-1 - BACK, -1).reverse().entries()) {
        const w = 1 / (1 + age / 3), view = viewOf(page);
        page.p.forEach((line, p) => {
            if (!Array.isArray(line)) return;
            for (const one of margins.scenes[line[0]] ?? []) {
                if (one.who === last?.w || !one.on.includes(line[1]) || !room(page, p, one.who) || (one.who === 'gunter' && !lived) || used.has(`${one.who}|${line.slice(0, 2)}`)) continue;
                scenes.push({ w, page, note: { w: one.who, p } });
            }
        });
        for (const one of margins.pages) {
            const p = one.place === 'sheet' ? page.k?.[1] : undefined;
            if (one.who === last?.w || !room(page, p, one.who) || !one.when(view)) continue;
            one.lines.forEach((_, i) => {
                if (!used.has(`${one.id}:${i}`)) others.push({ w: w * (one.rank ? 3 : 1) / one.lines.length, page, note: { w: one.who, i: `${one.id}:${i}`, ...(p === undefined ? {} : { p }) } });
            });
        }
    }
    const from = scenes.length && (roll(SCENES) || !others.length) ? scenes : others;
    if (from.length) { const { page, note } = draw(from); write(page, note); }
    return pages;
}
