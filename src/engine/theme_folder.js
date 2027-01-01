/**
 * What the sheets of a theme week and its folder show (8.3), worked out from
 * the theme, the day and the answers. No words: every line is a recipe into
 * data_weeks.js (recipe.js), so it follows a language switch. Nothing of it is
 * stored, and a page loaded again shows the same folder.
 */
import { motifOf } from './motifs.js';
import { CASES, CUTS_COST, THEMES, answerTo, caseChat, castOf, chatOfDay, foundOn, guestOf, hintOf, searchedOn, standOf, tellingOf, verdictOf } from './themes.js';

const at = (path, v) => ({ ref: { p: 'weeks', path }, ...(v && { v }) });
/** An amount as it stands in a ledger: a real minus, not a hyphen. */
export const euros = (n) => String(n).replace('-', '\u2212');

/** What became of the answer of the day before. */
function afterOf(theme, day, answers) {
    if (day < 2) return null;
    const name = castOf(theme)[day - 2], given = answerTo(theme, name, answers);
    if (theme.id === 'cuts' && !given) return at(['cuts', 'none']);
    const key = theme.id === 'audit' ? (foundOn(theme, day - 1, answers) ? 'found' : 'kept') : given ?? 'none';
    return at([theme.id, 'cases', name, 'next', key]);
}

/** The hint of a morning: about the visitor, or where the auditors look today. */
function hintLine(theme, day) {
    const telling = tellingOf(theme);
    if (theme.id === 'visit') return day > 1 && day <= CASES ? at(['visit', 'hints', hintOf(theme, day), telling]) : null;
    if (theme.id !== 'audit' || day > CASES) return null;
    // the one place they look at twice is not told in the same words twice
    const place = searchedOn(theme, day);
    let before = 0;
    for (let d = 1; d < day; d++) if (searchedOn(theme, d) === place) before++;
    return at(['audit', 'hints', place, telling * 2 + before]);
}

/** The company's sheet of a morning. */
export function sheetOf(theme, day, answers) {
    const { id } = theme, telling = tellingOf(theme), line = (key) => at([id, 'days', telling, day - 1, key]);
    return {
        from: at([id, 'from']), head: line('head'), text: line('text'),
        after: afterOf(theme, day, answers),
        hint: hintLine(theme, day),
        box: id === 'move' ? at(['move', 'seventeen', telling, day - 1]) : null,
        task: day === 1 ? at([id, 'task'], { cost: CUTS_COST }) : null,
        rule: day === 1 ? at([id, 'rule']) : null,
    };
}

/**
 * The four cases as the folder lists them. `day` is today, `over` whether the
 * week is: what became of a case is known the morning after it.
 */
export function casesOf(theme, day, answers, over = false) {
    const { id } = theme;
    return castOf(theme).map((name, i) => {
        const on = i + 1, given = answerTo(theme, name, answers), come = on < day || !!given || over && on <= day, past = on < day || over;
        if (!come) return { on, today: on === day };
        const row = { on, come, pic: motifOf(caseChat(id, name)), name: at([id, 'cases', name, 'name']), given };
        if (id === 'cuts') return { ...row, amount: given ? THEMES.cuts.cases[name][given] ?? 0 : null, answer: given ? null : at(['cuts', 'unsigned']) };
        row.answer = given || past ? at([id, 'answers', given ?? 'none']) : null;
        if (id === 'visit') return { ...row, traits: THEMES.visit.cases[name].map(trait => at(['visit', 'traits', trait])) };
        const good = id === 'audit' ? !foundOn(theme, on, answers) : given === THEMES.move.cases[name][0];
        return past ? { ...row, good, stamp: at([id, good === (id === 'move') ? 'found' : 'kept']) } : row;
    });
}
/** What headquarters has let slip about its visitor so far. */
export const knownOf = (theme, day) => (theme.id !== 'visit' ? [] : Array.from({ length: Math.max(0, Math.min(day, CASES) - 1) },
    (_, i) => at(['visit', 'traits', hintOf(theme, i + 2)])));
/** The savings so far, against what the week itself has cost. */
export const ledgerOf = (theme, day, answers) => (theme.id !== 'cuts' ? null : { sum: standOf(theme, day, answers), cost: CUTS_COST });

/** Whether Friday's question has been answered. */
export const settled = (theme, answers) => !!answers?.[chatOfDay(theme, 5)];

/** The sheet on top: today's, and on Friday the last one, once it is written.
 *  `theme.opened` keeps which one it was when he last looked in. */
export const LAST_SHEET = 6;
export const topSheet = (theme, day, answers) => (day === 5 && settled(theme, answers) ? LAST_SHEET : day);

/**
 * The last sheet: what the week came to. `day` is the one it ended on; before
 * Friday nobody has asked, and on Friday they may have asked in vain.
 */
export function closingOf(theme, day, answers) {
    const { id } = theme, early = day < 5, end = (key, v) => at([id, 'end', key], v);
    const why = early ? end('early') : settled(theme, answers) ? null : id === 'visit' ? at([id, 'end', 'unasked', tellingOf(theme)]) : end('unasked');
    if (id === 'visit') {
        const guest = guestOf(theme), cast = castOf(theme), booked = cast.indexOf(guest) + 1;
        const others = cast.filter((name, i) => name !== guest && i < day)
            .map(name => ({ pic: motifOf(caseChat(id, name)), name: at([id, 'cases', name, 'name']), text: at([id, 'cases', name, 'really']) }));
        // somebody who had not come yet stays unknown, and may still come another time
        if (booked > day) return { head: end('head'), why, lines: [end('booked', { day: { k: DAYS[booked - 1] } })], others, also: end('others') };
        return { head: end('head'), why, pic: motifOf(caseChat(id, guest)), lead: end('was', { who: at([id, 'cases', guest, 'name']) }),
                 lines: [at([id, 'cases', guest, 'word', verdictOf(theme, answers)])], others, also: end('others') };
    }
    const n = standOf(theme, early ? day : CASES, answers), v = { n: euros(n), cost: CUTS_COST };
    if (early) return { head: end('head'), why, lines: [end('stand', v)], others: [] };
    return { head: end('head'), why, lines: [at([id, 'end', 'word', verdictOf(theme, answers)], v)], others: [] };
}
// i18n-uses: week.day.mon, week.day.tue, week.day.wed, week.day.thu
const DAYS = ['week.day.mon', 'week.day.tue', 'week.day.wed', 'week.day.thu'];
