/**
 * The development talk (8.3): when Dr. Wichtig asks Müller in, which three of
 * the portal's articles he puts in front of him, what each way of answering
 * brings, and what comes of the target they agree on. No word of it is in
 * here (data_talk.js), and nothing draws a die: a page loaded again in the
 * middle of a talk finds the same one.
 *
 * What it is made of are the pages of the diary. engine_diary.buildDiary()
 * writes two things onto a page for this file alone:
 *
 *   s   the portal's articles that day brought: [article, scene, answer]
 *   f   the day in figures, in the order of FIGURES
 *
 * `archive.talks` is what the career knows of it, see freshTalks().
 */
import { NEWS } from './portal.js';
import { inOrder, shuffled } from './turn.js';

// whom he can name, article by article
const CAN_NAME = {
    kevin: 'ransom purge doors printer police update strong grinder milk odour rig gate labels button lunchfire offer',
    chantal: 'ransomAll ddos pipe warm cert descale xmas fruit deskbook seats poster ideas vibes survey',
    egon: 'fire battery tuev rust digger generator lastcup gasket sugar raccoons rat rackart capsule choir vest rail pallet dial',
    wichtig: 'stream speech koi tab parcel chair mother',
    elster: 'heat privacy dismissed books recall fourteen mett list shadow fans toner foil rattle payroll',
    gabi: 'influencer steam iso locked beans caller fund decaf grounds carton grey soot',
    markus: 'solitaire loop frost cartons sensor cloud psu hub bay smart arm trucks sweep'
};
// end of the names

/** article -> the colleague he can name for it, by id. */
export const NAMED = Object.fromEntries(Object.entries(CAN_NAME).flatMap(([who, ids]) => ids.split(' ').map(id => [id, who])));

// --- the answers ---

/** He stands by what happened, confirms the company's version, or names somebody. */
export const STANCES = ['own', 'house', 'other'];
/** What each brings, once per article. Named, somebody takes it badly enough to open an account (favours.js SORE_FROM). */
export const GIVES = { own: { a: -4, b: 7 }, house: { a: 7, b: -4 }, other: { a: 2, b: -1, rep: -6 } };
/** Unless the one he names sits across the desk. */
export const NAMES_BOSS = { a: -6, b: 10, rep: -4 };
export const givesFor = (stance, who) => (stance === 'other' && who === 'wichtig' ? NAMES_BOSS : GIVES[stance]);

/** How long it takes, and between when and when he is asked in: it must not be what ends the day. */
export const TALK_MINUTES = 25, TALK_FROM = 14 * 60, TALK_UNTIL = 16 * 60;

// --- when there is one ---

/** So many pages of the diary lie between two talks, and so many before the first. */
const PAUSE = 8, BEFORE_FIRST = 4;
/** In a week without a theme, from Tuesday on; Friday has its meeting. */
const WEEK_DAYS = [2, 3, 4];
export const CASES_A_TALK = 3;

const whole = (v) => (Number.isFinite(v) && v >= 0 ? v : 0);
/**
 * What the career keeps: `n` talks held, `at` when the last one was (the time
 * on the diary's last page), `seen` the articles talked about, `named` whom he
 * named last time, `goal` the target agreed on, `title` what he has been since
 * as [lean, place], `said` how often each list of the prose has been drawn from,
 * `log` the signed forms for his personnel file, the oldest first: [day of the
 * career, verdict's list, its place, title's list, its place, pay, target].
 */
export const freshTalks = () => ({ n: 0, at: 0, seen: [], named: [], goal: null, title: null, said: {}, log: [] });
/** So many forms the file holds. */
const FORMS_KEPT = 12;
/** A stored one made safe. */
export function mergeTalks(saved) {
    const out = freshTalks();
    if (!saved || typeof saved !== 'object') return out;
    const ids = (list, among) => (Array.isArray(list) ? list.filter(id => Object.hasOwn(among, id)) : []);
    out.n = whole(saved.n); out.at = whole(saved.at);
    out.seen = ids(saved.seen, NEWS);
    out.named = ids(saved.named, CAN_NAME);
    if (Object.hasOwn(GOALS, saved.goal ?? '')) out.goal = saved.goal;
    if (Array.isArray(saved.title) && LEANS.includes(saved.title[0])) out.title = [saved.title[0], whole(saved.title[1])];
    for (const [k, v] of Object.entries(saved.said ?? {})) out.said[k] = whole(v);
    out.log = (Array.isArray(saved.log) ? saved.log : []).filter(f => Array.isArray(f) && f.length === 7 && LEANS.includes(f[3]) && Object.hasOwn(GOALS, f[6] ?? '')).slice(-FORMS_KEPT);
    return out;
}
/** Two careers made one: whoever has sat there more often. */
export const furtherTalks = (a, b) => (!a || (b?.n ?? 0) > (a.n ?? 0) ? b ?? null : a);

/** The pages written since the last talk. */
export const pagesSince = (pages, talks) => (pages ?? []).filter(page => (page.at ?? 0) > talks.at);

/** The articles these pages brought, none twice. */
function articlesIn(pages) {
    const all = new Map();
    for (const page of pages) for (const [id, ev, key] of page.s ?? []) {
        if (!NAMED[id]) continue;
        const line = page.p?.find(one => Array.isArray(one) && one[0] === ev && one[1] === key);
        all.set(id, { id, ev, key, no: page.no, who: NAMED[id], told: !!line, since: line?.[2] ?? 'lately' });
    }
    return [...all.values()];
}

/**
 * The three of this talk, with three different people to name: those never
 * talked about first, then whichever that was longest ago for; of those what
 * stands in the diary, and the rest in the career's own order.
 */
function casesOf(pages, talks, seed) {
    const rows = articlesIn(pages), order = shuffled(rows.length, `${seed}/talk/${talks.n}`);
    const lined = order.map(i => rows[i]).sort((a, b) => talks.seen.indexOf(a.id) - talks.seen.indexOf(b.id) || b.told - a.told), out = [];
    for (const row of lined) if (out.length < CASES_A_TALK && !out.some(one => one.who === row.who)) out.push(row);
    // in the order they happened
    return out.sort((a, b) => a.no - b.no);
}

/** Is he asked in today? `state` is the running game's. */
export function talkDue({ archive, week, isPartyMode, turn }) {
    if (isPartyMode || (week?.active && (week.theme || !WEEK_DAYS.includes(week.dayIndex)))) return false;
    const talks = mergeTalks(archive.talks), pages = pagesSince(archive.diary, talks);
    return pages.length >= (talks.n ? PAUSE : BEFORE_FIRST) && casesOf(pages, talks, archive.turn?.seed ?? turn?.seed ?? 0).length === CASES_A_TALK;
}

// --- the target ---

/** What a page's `f` holds, in this order: today's figures out of factsOf(). */
export const FIGURES = ['coffee', 'server', 'calls', 'quests', 'excusesUsed', 'tickets', 'mailsIgnored', 'found', 'lazy', 'radar', 'aggro'];
const sumOf = (what) => (pages) => pages.reduce((sum, page) => sum + (page.f[FIGURES.indexOf(what)] ?? 0), 0);
const ONE_PLACE = (v) => Math.round(v * 10) / 10;
/**
 * Per target: `count` what is counted over the days, `most` or `least` how much of it a day may have
 * (a day has some seven coffees, five visits to the servers, twelve calls and five errands); `mean` puts the average into the boss's sentence, `whole` the sum into the portal's,
 * and `bar` says that it is the average of one of his bars, as they stand in the evening. */
export const GOALS = {
    coffee:  { count: sumOf('coffee'), most: 6 },
    server:  { count: sumOf('server'), least: 6 },
    calls:   { count: sumOf('calls'), least: 12 },
    walks:   { count: sumOf('quests'), most: 4 },
    excuses: { count: sumOf('excusesUsed'), most: 1 },
    tickets: { count: sumOf('tickets'), most: 5, mean: true },
    stays:   { count: (pages) => pages.filter(page => page.e === 'WIN' || page.e === 'PARTY').length, least: 0.8, whole: true },
    mails:   { count: sumOf('mailsIgnored'), most: 1 / 3, whole: true },
    finds:   { count: sumOf('found'), least: 1 },
    // One for each of his bars. Over every difficulty, and whether he thinks or
    // not, about half the careers meet each: measured in the day mode and in the week.
    lazy:    { count: sumOf('lazy'), most: 45, mean: true, bar: true },
    radar:   { count: sumOf('radar'), most: 35, mean: true, bar: true },
    calm:    { count: (pages) => pages.filter(page => (page.f[FIGURES.indexOf('aggro')] ?? 0) <= 50).length, least: 0.5, whole: true },
};
/**
 * The targets in three rows: what he does, what he takes or leaves, and how he
 * is. One of each lies on the desk, or a talk would offer three of a kind.
 */
export const AIMS = [['server', 'calls', 'walks', 'tickets'], ['coffee', 'excuses', 'mails', 'finds'], ['stays', 'lazy', 'radar', 'calm']];
/**
 * The targets after `n` talks. All twelve have been on the desk before one
 * comes back, never within two talks of its last time, and then in other
 * company: every round the second row moves on by one, and the third every
 * other round. So no three come together twice in 32 talks.
 */
export function offersOf(n, seed) {
    const size = AIMS[0].length, round = Math.floor(n / size), ahead = [0, round, Math.floor(round / 2)];
    const three = AIMS.map((row, i) => row[shuffled(size, `${seed}/talk/aims/${i}`)[(n + ahead[i]) % size]]);
    return shuffled(three.length, `${seed}/talk/desk/${n}`).map(i => three[i]);
}
/** Fewer days than this say nothing about anybody. */
const DAYS_TO_JUDGE = 3;
/** Met, the boss is pleased with himself; missed, he has seen it coming. */
export const MET = { b: -5 }, MISSED = { b: 8 };

/**
 * How the target of the last talk stands, or null while there is none: `n`
 * over `d` days, `a` a day, `of` what the portal shows of it (the sum, the mean or
 * the mean of a bar), and whether that is enough to judge anybody by.
 */
export function goalStand({ archive }) {
    const talks = mergeTalks(archive.talks), goal = GOALS[talks.goal];
    const pages = goal ? pagesSince(archive.diary, talks).filter(page => Array.isArray(page.f)) : [];
    if (!goal) return null;
    const n = goal.count(pages), d = pages.length, a = d ? n / d : 0;
    return { id: talks.goal, d, a, of: goal.bar ? 'bar' : goal.whole ? 'sum' : 'mean', n: goal.mean ? ONE_PLACE(a) : n, met: goal.most !== undefined ? a <= goal.most : a >= goal.least, judged: d >= DAYS_TO_JUDGE };
}

// --- one talk ---

/** The place in a list of `count` that is next, in the career's own order: none comes back before the others have been. */
const nextOf = (talks, seed, list, count) => inOrder({ seed }, `talk/${list}`, count, talks.said[list] ?? 0)[0];

/** Who has something to say about him: whom he named last time, or whoever likes him best. */
function wordOf(talks, reputation, nameOf, seed) {
    if (!talks.n) return { list: 'first' };
    if (talks.named.length) { const who = talks.named[shuffled(talks.named.length, `${seed}/back/${talks.n}`)[0]]; return { list: 'back', who }; }
    const best = Object.keys(CAN_NAME).map(id => [id, reputation?.[nameOf[id]] ?? 0]).sort((a, b) => b[1] - a[1])[0];
    return { list: 'praise', who: best[1] > 0 ? best[0] : 'wichtig' };
}

/**
 * The talk about to be held: what is on the desk, by ids and places in the
 * prose's lists. `counts` says how long those lists are, `nameOf` how the
 * reputation calls somebody.
 */
export function talkOf(state, counts, nameOf) {
    const { archive } = state, talks = mergeTalks(archive.talks), seed = archive.turn?.seed ?? 0;
    const word = wordOf(talks, state.reputation, nameOf, seed), stand = goalStand(state);
    return {
        nth: talks.n + 1, step: 0, answers: [], goal: null,
        // the very first one says so, the others take turns
        open: talks.n ? 1 + nextOf(talks, seed, 'open', counts.open - 1) : 0,
        aims: nextOf(talks, seed, 'aims', counts.aims),
        word: word.who ? { ...word, i: nextOf(talks, seed, `${word.list}/${word.who}`, counts.words) } : word,
        stand: stand?.judged ? stand : null,
        cases: casesOf(pagesSince(archive.diary, talks), talks, seed),
        offers: offersOf(talks.n, seed),
    };
}

export const LEANS = ['own', 'house', 'other', 'mixed'];
/** How he answered on the whole: 'own3', 'house2', 'mixed' ... and the lean of it. */
export function verdictOf(answers) {
    const [stance, times] = STANCES.map(s => [s, answers.filter(a => a === s).length]).sort((a, b) => b[1] - a[1])[0];
    return times > 1 ? { key: `${stance}${times}`, lean: stance } : { key: 'mixed', lean: 'mixed' };
}

/** What all of it comes to: { a, b, rep: { id: d } }. */
export function sumUp(talk) {
    const out = { a: 0, b: 0, rep: {} };
    talk.answers.forEach((stance, i) => {
        const { who } = talk.cases[i], { a, b, rep } = givesFor(stance, who);
        out.a += a; out.b += b;
        if (rep) out.rep[who] = (out.rep[who] ?? 0) + rep;
    });
    if (talk.stand) out.b += (talk.stand.met ? MET : MISSED).b;
    return out;
}

/** How it ends: the verdict, the new title, what there is instead of money, by their places in the prose. */
export function closingOf(talk, saved, seed, counts) {
    const talks = mergeTalks(saved), { key, lean } = verdictOf(talk.answers);
    return {
        key, lean,
        verdict: nextOf(talks, seed, key, counts.verdicts),
        title: nextOf(talks, seed, `title/${lean}`, counts.titles),
        pay: nextOf(talks, seed, 'pay', counts.pay),
        after: nextOf(talks, seed, 'after', counts.after),
    };
}

/** Signed: what the career knows from now on. `at` is the time on the diary's last page, `day` the career's. */
export function signed(saved, talk, closing, at, day = 0) {
    const talks = mergeTalks(saved), { word } = talk, said = { ...talks.said };
    const drawn = (list, by = 1) => { said[list] = (said[list] ?? 0) + by; };
    if (talks.n) drawn('open');
    if (word.who) drawn(`${word.list}/${word.who}`);
    for (const list of ['aims', closing.key, `title/${closing.lean}`, 'pay', 'after']) drawn(list);
    const now = talk.cases.map(one => one.id);
    return {
        n: talks.n + 1, at, said, goal: talk.goal, title: [closing.lean, closing.title],
        // one talked about again goes to the end: the oldest come back first
        seen: [...talks.seen.filter(id => !now.includes(id)), ...now],
        named: [...new Set(talk.cases.filter((_, i) => talk.answers[i] === 'other').map(one => one.who))],
        log: [...talks.log, [day, closing.key, closing.verdict, closing.lean, closing.title, closing.pay, talk.goal]].slice(-FORMS_KEPT),
    };
}
