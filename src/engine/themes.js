/**
 * The theme weeks (8.3): a week that is about something.
 *
 *   visit   somebody from headquarters is in the house, and nobody knows who
 *   audit   two auditors, and four things they must not find
 *   move    everybody moves, and four boxes nobody has labelled properly
 *   cuts    the company saves, and Müller signs for it
 *
 * Every theme has eight cases and takes four a week, one a day from Monday to
 * Thursday; Friday settles the account. A case is a chat of the errands
 * (`theme` in data_sidequests.js), drawn first on the day's first errand. The
 * sheets around them, one every morning, are `weeks` in data_weeks.js.
 *
 * Nothing here draws a die, and no words: which theme comes, whose turn it is
 * and where the auditors look follows from the career (turn.js) and the run.
 * The game, both simulators, the linter and the stage read this one file.
 */
import { inOrder, pickOf, shuffled } from './turn.js';

/**
 * The cases, and what of each the rules have to know. A case's chat is
 * `sq_<theme>_<case>`, its answers are the names of the chat's results.
 */
export const THEMES = {
    visit: {
        ends: ['sq_visit_end_1', 'sq_visit_end_2'], answers: ['gold', 'blue', 'yellow'],
        // What Gabi sees at reception, and what headquarters lets slip:
        // [tea or coffee, wheels or none, writes along or not]. Eight people,
        // eight combinations, so three hints always name one of the four.
        cases: {
            thermos:     ['tea', 'free', 'writes'],
            hotel:       ['coffee', 'wheels', 'quiet'],
            clipboard:   ['coffee', 'free', 'writes'],
            knitting:    ['tea', 'free', 'quiet'],
            ladder:      ['coffee', 'free', 'quiet'],
            interpreter: ['coffee', 'wheels', 'writes'],
            rule:        ['tea', 'wheels', 'quiet'],
            cuff:        ['tea', 'wheels', 'writes'],
        },
    },
    audit: {
        ends: ['sq_audit_end_1', 'sq_audit_end_2'], answers: ['cellar', 'roof', 'books'],
        cases: { hens: [], beach: [], powder: [], cents: [], niemann: [], pinball: [], pool: [], gnomes: [] },
    },
    move: {
        ends: ['sq_move_end_1', 'sq_move_end_2'], answers: null,
        // whose box it is: one of the three names its chat offers
        cases: { rattle: ['elster'], warm: ['egon'], heavy: ['kevin'], ticking: ['gabi'], singing: ['boss'], mirror: ['chantal'], damp: ['markus'], mine: ['me'] },
    },
    cuts: {
        ends: ['sq_cuts_end_1', 'sq_cuts_end_2'], answers: null,
        // what each answer saves, in euros; a minus is what it cost
        cases: {
            paper:    { single: 1070, split: 310, keep: 0 },
            chairs:   { all: 1900, half: 900, his: 650 },
            plants:   { sponsors: 780, sold: 90, plastic: -240 },
            lift:     { off: 1480, down: 740, coins: 612 },
            water:    { spring: 660, rain: 400, ration: 330 },
            biscuits: { cut: 920, half: 460, more: -300 },
            clean:    { ourselves: 1310, visible: 700, robot: -350 },
            vowels:   { all: 1240, only_e: 620, his: 180 },
        },
    },
};
export const THEME_IDS = Object.keys(THEMES);

/** How many cases a week has: Monday to Thursday. */
export const CASES = 4;
export const caseChat = (id, name) => `sq_${id}_${name}`;

// --- when one comes ---

const COUNTS = ['nth', ...THEME_IDS];
/**
 * What the career knows of the theme weeks: `nth`, how many have begun, and
 * for each theme how many of its cases have been handed out - only days that
 * have begun count, so a week lost on Tuesday leaves its other two for the
 * next time. `rest` is 1 while the next week is an ordinary one, and `done`
 * lists the themes settled on a Friday (ach_themes).
 */
export const freshThemes = (rest = 1) => ({ rest, nth: 0, visit: 0, audit: 0, move: 0, cuts: 0, done: [] });
/** A stored one made safe. A career from before 8.3 has none: its next week has a theme. */
export function mergeThemes(saved, played = false) {
    if (!saved || typeof saved !== 'object') return freshThemes(played ? 0 : 1);
    const out = freshThemes(saved.rest === 0 ? 0 : 1);
    for (const k of COUNTS) out[k] = Number.isInteger(saved[k]) && saved[k] >= 0 ? saved[k] : 0;
    out.done = THEME_IDS.filter(id => Array.isArray(saved.done) && saved.done.includes(id));
    return out;
}
/** A Friday's chat answered: the theme has been seen through. */
export const settledTheme = (at, id) => mergeThemes({ ...at, done: [...(at?.done ?? []), id] });
/** Two careers made one: the further of the two, whole, and every theme either has seen through. */
export const furtherThemes = (a, b) => {
    const sum = (t) => COUNTS.reduce((n, k) => n + (t?.[k] ?? 0), 0);
    const further = !a || sum(b) > sum(a) ? b ?? null : a, done = [...(a?.done ?? []), ...(b?.done ?? [])];
    return further && done.length ? { ...further, done: THEME_IDS.filter(id => done.includes(id)) } : further;
};

/** The order the themes come in: the visit first, the rest in the career's own. */
export const themeAt = (seed, nth) => {
    const rest = THEME_IDS.slice(1), order = shuffled(rest.length, `${seed}/themes`).map(i => rest[i]);
    return ['visit', ...order][nth % THEME_IDS.length];
};

/**
 * A week begins: [its theme or null, what the career knows from now on].
 * `seed` is the career's (archive.turn.seed), `run` the run's own number.
 */
export function takeTheme(at, seed, run) {
    if (at.rest) return [null, { ...at, rest: 0 }];
    const id = themeAt(seed, at.nth);
    return [{ id, nth: at.nth, from: at[id], career: seed, seed: run, opened: 0, told: 0 }, { ...at, nth: at.nth + 1, [id]: at[id] + 1 }];
}
/**
 * The next morning of a week with a theme: its case is handed out, and from
 * the third day on the theme has been had, and the week after it is without.
 */
export const nextCase = (at, theme, day) => ({ ...at, ...(day <= CASES && { [theme.id]: at[theme.id] + 1 }), ...(day >= 3 && { rest: 1 }) });

/** A theme out of a save, or null: one no longer known would point nowhere. */
export function mergeWeekTheme(saved) {
    if (!saved || !Object.hasOwn(THEMES, saved.id)) return null;
    const whole = (v) => (Number.isFinite(v) && v >= 0 ? v : 0);
    return { id: saved.id, nth: whole(saved.nth), from: whole(saved.from), career: whole(saved.career), seed: whole(saved.seed), opened: whole(saved.opened), told: whole(saved.told) };
}

// --- what it holds ---

/** The week's four cases, in the order of their days. */
export const castOf = (theme) => {
    const names = Object.keys(THEMES[theme.id].cases);
    return inOrder({ seed: theme.career }, theme.id, names.length, theme.from, CASES).map(i => names[i]);
};
/** Which of two tellings of the frame it is: a theme comes round after four. */
export const tellingOf = (theme) => Math.floor(theme.nth / THEME_IDS.length) % 2;
/** The chat a day has for the first errand. Friday's settles the week. */
export function chatOfDay(theme, day) {
    if (day <= CASES) return caseChat(theme.id, castOf(theme)[day - 1]);
    const ends = THEMES[theme.id].ends;
    return ends[tellingOf(theme) % ends.length];
}
/** The chat the first errand of today is about, while it has not been answered: its id, or null. */
export function waitingChat({ week, answers, isPartyMode }) {
    if (!week?.active || !week.theme || isPartyMode) return null;
    const id = chatOfDay(week.theme, week.dayIndex);
    return answers?.[id] ? null : id;
}
/** The answer given to a case, or null: [day, answer, minute] out of state.answers. */
export const answerTo = (theme, name, answers) => {
    const given = answers?.[caseChat(theme.id, name)];
    return typeof given?.[1] === 'string' ? given[1] : null;
};

// What the rest of the house says of it, a line for every day in either
// telling: over the terminal once a day (`told` is the day it was), on the
// portal in the morning. The notes on the board are THEMED in board.js.
export const NEWS_FROM = 8 * 60 + 40;
export const newsOfDay = (theme, day) => ({ ref: { p: 'weeks', path: [theme.id, 'news', tellingOf(theme), day - 1] } });

// visit: which of the four it is, and in which order the three hints come
export const guestOf = (theme) => castOf(theme)[pickOf(CASES, `${theme.seed}/guest`)];
export const hintOf = (theme, day) => {
    const traits = THEMES.visit.cases[guestOf(theme)];
    return traits[shuffled(traits.length, `${theme.seed}/hints`)[day - 2]] ?? null;
};

// audit: where they look on which day. Every place has its turn, one has two.
export const PLACES = THEMES.audit.answers;
export const searchedOn = (theme, day) => {
    const twice = pickOf(PLACES.length, `${theme.seed}/twice`);
    const route = [...PLACES, PLACES[twice]];
    return route[shuffled(route.length, `${theme.seed}/route`)[day - 1]] ?? null;
};
/** Whether they have found what the day's case hid; nothing done is found, too. */
export const foundOn = (theme, day, answers) => {
    const where = answerTo(theme, castOf(theme)[day - 1], answers);
    return where === null || where === searchedOn(theme, day);
};

/** How the week stands on the evening of `day`: finds, boxes delivered right, or euros saved. */
export function standOf(theme, day, answers) {
    const cast = castOf(theme), done = Math.min(day, CASES);
    let sum = 0;
    for (let d = 1; d <= done; d++) {
        const given = answerTo(theme, cast[d - 1], answers), about = THEMES[theme.id].cases[cast[d - 1]];
        if (theme.id === 'audit') sum += foundOn(theme, d, answers) ? 1 : 0;
        else if (theme.id === 'move') sum += given === about[0] ? 1 : 0;
        else if (theme.id === 'cuts') sum += given ? about[given] ?? 0 : 0;
    }
    return sum;
}
/** What the savings week itself has cost by Friday: posters, a consultant, a cake. */
export const CUTS_COST = 3180;
/** Which of the closing words the week has earned. */
export function verdictOf(theme, answers) {
    if (theme.id === 'visit') return answerTo(theme, guestOf(theme), answers) ?? 'none';
    const stand = standOf(theme, CASES, answers);
    if (theme.id === 'cuts') return stand >= CUTS_COST ? 'more' : stand > 0 ? 'less' : 'minus';
    return stand;
}
/** The result Friday's answer leads to: whoever gets the flowers is the visitor or is not. */
export const outcomeOf = (theme, ev, next) => (theme?.id === 'visit' && THEMES.visit.ends.includes(ev.id)
    ? next.replace(/_right$/, next === `${guestOf(theme)}_right` ? '_right' : '_wrong') : next);
/** Whether an answer of a chat is offered this week: Friday asks after the four who came. */
export const offeredIn = (theme, ev, opt) => !(THEMES.visit.ends.includes(ev.id) && theme?.id === 'visit')
    || castOf(theme).includes(opt.next.replace(/_right$/, ''));

// --- what is different in such a week ---

/**
 * One small rule each, for and against, on what an answer costs. Measured
 * against an ordinary week (npm run sim:week), so that no theme is a gift and
 * none a punishment: a run counts on the boards whichever week it was.
 */
export const RULES = {
    visit: { up: 1.2, down: 1.4 },                 // everybody is nervous: the radar goes both ways faster
    audit: { before: 0.75, after: 1.25, noon: 720 }, // in the morning the boss sits with the auditors, in the afternoon he looks for the guilty
    move:  { a: 1.12, up: 0.8 },                    // nothing is where it was, and nobody finds the IT
    cuts:  { coffee: 0.6, up: 0.9 },              // thin coffee, every other lamp out
};
export function themed(theme, type, time, { a, b }) {
    const rule = theme && RULES[theme.id];
    if (!rule) return { a, b };
    const by = (v, f) => (v ? Math.sign(v) * Math.max(1, Math.round(Math.abs(v) * f)) : v);
    if (theme.id === 'visit') return { a, b: by(b, b > 0 ? rule.up : rule.down) };
    if (theme.id === 'audit') return { a, b: b > 0 ? by(b, time < rule.noon ? rule.before : rule.after) : b };
    if (theme.id === 'move')  return { a: a > 0 ? by(a, rule.a) : a, b: b > 0 ? by(b, rule.up) : b };
    return { a: a < 0 && type === 'coffee' ? by(a, rule.coffee) : a, b: b > 0 ? by(b, rule.up) : b };
}

/** What the house has to know of a week's theme (stage/src/week/theme.js):
 *  who comes on which day, who headquarters is, where the auditors look. */
export const stagedTheme = (week) => {
    const theme = week?.active ? week.theme : null;
    if (!theme) return null;
    const visit = theme.id === 'visit', audit = theme.id === 'audit';
    return { id: theme.id, telling: tellingOf(theme), cast: castOf(theme), guest: visit ? guestOf(theme) : null, audit: audit ? [1, 2, 3, 4].map((day) => searchedOn(theme, day)) : [] };
};
