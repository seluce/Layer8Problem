/**
 * The diary as a book: the pages of a whole career (8.2).
 *
 * archive.diary is a list of pages in the order they were written; what one
 * holds is described in diary_page.js. In the book a page has these as well:
 *
 *   at    when it was written, and what every tilt and smudge on it is drawn from
 *   no    its number, printed at its foot
 *   run   state.runId, and `d` the day: together the page's identity
 *   wk    which week of the career, 0 for a single workday
 *   ear   dog-eared since (a time), or no longer (that time, negative)
 *   n rd g   what others have written on it since, and when it was last read
 *            (diary_notes.js)
 *
 * Nothing here touches the state or the page's words, so the save merge and the
 * tests can use it as it is.
 */

// Twenty-four weeks. A page is some 300 bytes, so a full book is as large as the
// record of the scenes seen. What the player folded a corner of outlasts that.
export const PAGES = 120, EARS = 40;

const sameDay = (a, b) => a.run === b.run && a.d === b.d;

/** Numbers that only rise, whatever two machines have written side by side. */
function numbered(pages) {
    let last = 0;
    return pages.map(page => {
        const no = Math.max(last + 1, page.no ?? 0);
        last = no;
        return no === page.no ? page : { ...page, no };
    });
}

function trimmed(pages) {
    const old = pages.slice(0, -PAGES), kept = old.filter(page => page.ear > 0).slice(-EARS);
    return old.length > kept.length ? [...kept, ...pages.slice(-PAGES)] : pages;
}

/**
 * The book with this page in it: in the place of the same day's, or at the end.
 * A day that went another way takes with it what was written on its page, and
 * the notes that led there.
 */
export function putPage(pages, page) {
    const at = pages.findIndex(one => sameDay(one, page));
    if (at >= 0) return pages.map((one, i) => {
        if (i === at) return { ...page, no: one.no, ...(one.ear ? { ear: one.ear } : {}), ...(one.g ? { g: one.g } : {}) };
        return one.run === page.run && one.n?.some(note => note.to === page.d) ? { ...one, n: one.n.filter(note => note.to !== page.d) } : one;
    });
    return trimmed([...pages, { ...page, no: (pages.at(-1)?.no ?? 0) + 1 }]);
}

/** The page this run already has for this day. */
export const pageOf = (pages, run, d) => pages.find(one => sameDay(one, { run, d })) ?? null;

/** Two machines' notes on the same page as one list; an answer either has is kept. */
function mergeNotes(mine = [], theirs = []) {
    const same = (a, b) => ['w', 'p', 'i', 'g', 'to'].every(key => a[key] === b[key]), out = [...mine];
    for (const note of theirs) {
        const at = out.findIndex(one => same(one, note));
        if (at < 0) out.push(note);
        else if (note.r && !out[at].r) out[at] = { ...out[at], r: note.r };
    }
    return out.sort((a, b) => a.at - b.at);
}

/**
 * Two machines' books as one. A page both have is the one written later, its
 * corner the one folded last; the notes on it are both machines' if it is the
 * same page and not the same day played twice.
 */
export function mergeBooks(mine, theirs) {
    const pages = [...(Array.isArray(mine) ? mine : [])];
    for (const page of Array.isArray(theirs) ? theirs : []) {
        if (typeof page?.at !== 'number') continue;
        const at = pages.findIndex(one => sameDay(one, page));
        if (at < 0) { pages.push(page); continue; }
        const [older, newer] = page.at > pages[at].at ? [pages[at], page] : [page, pages[at]];
        const ear = Math.abs(older.ear ?? 0) > Math.abs(newer.ear ?? 0) ? older.ear : newer.ear;
        const rd = Math.max(older.rd ?? 0, newer.rd ?? 0), g = Math.max(older.g ?? 0, newer.g ?? 0);
        const n = older.at === newer.at ? mergeNotes(older.n, newer.n) : newer.n ?? [];
        pages[at] = { ...newer, ...(ear ? { ear } : {}), ...(n.length ? { n } : {}), ...(rd ? { rd } : {}), ...(g ? { g } : {}) };
    }
    return trimmed(numbered(pages.sort((a, b) => a.at - b.at)));
}

/**
 * The chapters of the contents, the newest first: every week for itself, and
 * the single workdays together.
 *
 * @param {number|null} running the run a week is being played in right now
 * @returns {{key: string, wk: number, how: string, day: number, pages: object[]}[]}
 */
export function chaptersOf(pages, running = null) {
    const by = new Map();
    for (const page of pages) {
        const key = page.wk ? `w${page.run}` : 'days';
        if (!by.has(key)) by.set(key, { key, wk: page.wk ?? 0, pages: [] });
        by.get(key).pages.push(page);
    }
    return [...by.values()].map(chapter => {
        const last = chapter.pages.at(-1);
        const how = !chapter.wk ? 'days' : last.run === running ? 'running' : last.e === 'PARTY' ? 'gala' : last.d === 4 && last.e === 'WIN' ? 'whole' : 'until';
        return { ...chapter, how, day: last.d, at: last.at, pages: chapter.wk ? chapter.pages : [...chapter.pages].reverse() };
    }).sort((a, b) => b.at - a.at);
}
