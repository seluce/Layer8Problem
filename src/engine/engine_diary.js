/**
 * Builds the diary entry at the end of a day.
 *
 * SINCE 8.2 A PAGE TELLS WHAT HAPPENED. Every answer in the tree carries its
 * own lines for it, in the field `d`: a headline and an entry, written from the
 * scene and from what that answer led to. momentsOf() reads the day's answers
 * back, takes the two to four that weighed most, and the page tells those in
 * the order they came. Up to 8.1 it was drawn from counters alone - cups,
 * tickets, who moved - always in the same six steps, and after twenty days
 * every second line had been read before.
 *
 * Around the scenes stands a frame out of data/data_diary.js: how the page
 * opens and closes, one figure of the day, who moved, a warning. No page has
 * all of it, most have one or two of them, and a page may begin in the middle
 * of its first scene. A day with nothing answered has only the frame.
 *
 * The split is deliberate: this file knows HOW a diary is assembled, and the
 * data knows WHAT can be written and when it fits. A new sentence is a data
 * change and never touches this file.
 *
 * The facts object handed to every condition of the frame:
 *
 *   end          "WIN" | "RAGE" | "TICKETS" | "FIRED" | "PARTY"
 *   survived     true for WIN and PARTY
 *   difficulty   "easy" | "normal" | "hard"
 *   server / calls / quests
 *                events drawn from each area today
 *   events       how many events the day held in total
 *   boss         boss fights fought
 *   lunch        the break was taken
 *   leet         the 13:37 moment was seen
 *   vending      the machine on the third floor was opened (6.3)
 *   board / intranet / lore
 *                the noticeboard, the intranet, the company chronicle was
 *                opened today (6.3)
 *   hrOwn / hrOther / hrStone / hrBoss
 *                Mueller's own personnel file, Schnösel's, Stefan the stone's
 *                or Dr. Wichtig's was read behind the HR login (6.3, 8.3)
 *   coffee       cups drunk
 *   mailsIgnored mails deleted or run out on
 *   tickets      still open at the end
 *   excusesUsed  excuses spent
 *   items        things carried home
 *   found        and how many of them turned up today
 *   endHour      clock hour the day ended on
 *   peakHour     hour the highest bar was reached
 *   peakValue    that bar, 0-100
 *   calm         no bar ever passed 40
 *   upName / upBy, downName / downBy
 *                the colleague who moved most today, in each direction
 *   streak       days survived in a row, today included
 *   week         a week run is in progress (v5.0)
 *   weekDay      1 (Montag) to 5 (Freitag) inside a week, else 0
 *   weekRest     week days left AFTER today (4 on Monday, 0 on Friday)
 *   rageWarned / chefWarned / blind
 *   noted        who wrote in the book last night (diary_notes.js), or null
 *   notedFirst   and nobody had before
 *   ach(id) / item(id)
 *
 * A condition that throws is treated as "does not fit" rather than taking the
 * end screen down with it; tools/lint-data.mjs runs every condition against
 * synthetic days, so a broken one surfaces long before a player sees it.
 */
import { DB } from '../data.js';
import { KEYS } from './keys.js';
import { dayNameValue } from './engine_week.js';
import { resolveRef, renderRecipe } from './recipe.js';
import { unfold, pathOf, sheetOf, renderNote, renderSheet, DOODLE_OF } from './diary_page.js';
import { pageOf } from './diary_book.js';
import { EXCUSES } from './excuses.js';
import { articlesOn } from './portal.js';
import { FIGURES } from './talk.js';
import { tree, t, tf } from '../i18n/i18n.svelte.js';

/**
 * How much of what was written to remember: lines of the frame as `id:line`,
 * scenes as `s:id`. A page takes about six, so this holds some eighty of them -
 * a scene that comes up again in the next run is told only when the day has
 * nothing new.
 */
const MEMORY = 500;

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Replaces {name} placeholders. Unknown ones stay put and become visible. */
const fill = (text, tokens) => text.replace(/\{(\w+)\}/g, (whole, key) => tokens[key] ?? whole);

const fits = (fragment, day) => {
    try {
        return !!fragment.when(day);
    } catch (err) {
        console.error(`Diary: the condition of "${fragment.id}" stumbled`, err);
        return false;
    }
};

/**
 * The lines used over the last two days, so the same sentence does not come
 * back tomorrow. Kept in localStorage rather than in memory: it belongs to the
 * save, and closing the tab must not make the diary forget.
 */
function loadMemory() {
    try {
        const raw = JSON.parse(localStorage.getItem(KEYS.diaryRecent) ?? '[]');
        return Array.isArray(raw) ? raw.filter(x => typeof x === 'string') : [];
    } catch {
        return [];
    }
}

function saveMemory(recent) {
    try {
        localStorage.setItem(KEYS.diaryRecent, JSON.stringify(recent.slice(-MEMORY)));
    } catch { /* full or blocked storage must not cost the player the entry */ }
}

/**
 * Picks a line and remembers it, and answers with its identity, not with the
 * sentence (6.1): `${fragment.id}:${i}`, which is what the anti-repetition
 * memory has always stored and what the page keeps (diary_page.js). Both trees
 * carry the same list lengths and the same ids (lint-parity), so it lands on
 * the counterpart of the same sentence in another language.
 *
 * Lines used recently are skipped - unless that would leave nothing, in which
 * case a repeat beats an empty paragraph.
 */
const takeLine = (fragment, recent) => {
    const keys = fragment.lines.map((_, i) => `${fragment.id}:${i}`);
    const fresh = keys.filter(k => !recent.includes(k));
    const chosen = pick(fresh.length ? fresh : keys);
    recent.push(chosen);
    return chosen;
};

/**
 * Choice slot: of everything that fits, the most specific wins - that is what
 * `rank` says. Among equals it is a draw, and that is where the variety comes
 * from: three fragments that all fit a Monday give three different openings
 * instead of always the first one in the file.
 */
const choose = (slot, day, recent) => {
    const fitting = (DB.diary?.[slot] ?? []).filter(fragment => fits(fragment, day));
    if (!fitting.length) return null;
    const top = Math.max(...fitting.map(fragment => fragment.rank ?? 0));
    return takeLine(pick(fitting.filter(fragment => (fragment.rank ?? 0) === top)), recent);
};

/** How specific the best fitting fragment of a slot is, -1 when none fits. */
const rankOf = (slot, day) => Math.max(-1, ...(DB.diary?.[slot] ?? []).filter(f => fits(f, day)).map(f => f.rank ?? 0));

// Which end of the house a scene comes from: the front of its id. The lesson
// and the rare ones that belong to no pool are not in the diary.
const KINDS = new Set(['srv', 'call', 'cof', 'sq', 'rep', 'boss', 'lunch', 'meet', 'party', 'mail', 'talk']);
const kindOf = (id) => id.slice(0, id.indexOf('_'));

/** The answer a key names: an option's index, a chain's result, or 'fail'. */
const answerOf = (ev, key) => {
    const path = pathOf(key);
    return { path, answer: path.reduce((node, step) => node?.[step], ev) };
};

/**
 * The scenes of these ids, found in one walk over the pools. Looked up one by
 * one through findEventById(), a full week's Friday cost a quarter of a second.
 */
function scenesOf(ids) {
    const found = new Map();
    for (const pool of [...Object.values(DB), DB.talk?.evening]) if (Array.isArray(pool)) for (const ev of pool) if (ids.has(ev?.id) && !found.has(ev.id)) found.set(ev.id, ev);
    return found;
}

/** The answer that raised the flag a scene goes on with, or null. */
function originOf(ev, state, scenes) {
    if (!ev?.reqStory) return null;
    for (const [id, [day, key, minute]] of Object.entries(state.answers ?? {})) {
        if (id !== ev.id && answerOf(scenes.get(id), key).answer?.next === ev.reqStory) return { id, day, key, minute };
    }
    return null;
}

/**
 * When the story a scene goes on with began, for {since}: "gestern", "am
 * Dienstag" (diary_page.sinceValue). The flag knows its day, the answer that
 * raised it its minute.
 */
function sinceOf(origin, today) {
    if (!origin) return 'lately';
    const { day, minute } = origin;
    if (day === today) return minute < 660 ? 'morning' : minute < 840 ? 'noon' : 'today';
    return today - day === 1 ? 'yesterday' : day - 1;
}

/** Where the scenes of a page went on from, on earlier days of this run: the days (0-based) and answers a note can lead from. */
export function originsOf(state, page) {
    if (!state.week?.active) return [];
    const scenes = scenesOf(new Set(Object.keys(state.answers ?? {})));
    return page.p.map(line => (Array.isArray(line) ? originOf(scenes.get(line[0]), state, scenes) : null))
        .filter(origin => origin && origin.day < state.week.dayIndex).map(({ id, day, key }) => ({ d: day - 1, id, key }));
}

/**
 * What the day holds for its page: every answer of today that has lines of its
 * own, with what it weighed.
 *
 * A door (`CMD:`) has none, the frame tells it; nor has a mail thrown away
 * unread, which is a figure of the day.
 */
export function momentsOf(state) {
    const today = state.week?.active ? state.week.dayIndex : 0;
    const taken = [
        ...Object.entries(state.answers ?? {}).filter(([, [day]]) => day === today).map(([id, [, key, minute]]) => [id, key, minute]),
        ...Object.entries(state.mailAnswers ?? {}).map(([id, [key, minute]]) => [id, key, minute])
    ];
    const moments = [], scenes = scenesOf(new Set([...Object.keys(state.answers ?? {}), ...Object.keys(state.mailAnswers ?? {})]));
    for (const [id, key, minute] of taken) {
        if (!KINDS.has(kindOf(id))) continue;
        const ev = scenes.get(id), { path, answer } = answerOf(ev, key);
        if (!Array.isArray(answer?.d)) continue;
        const origin = originOf(ev, state, scenes);
        // a story whose beginning is in the book already is told to its end
        const begun = origin && origin.day < today && pageOf(state.archive?.diary ?? [], state.runId || 0, origin.day - 1)?.p.some(line => line[0] === origin.id && line[1] === origin.key);
        const rep = Object.values(answer.rep ?? {}).reduce((sum, by) => sum + Math.abs(by), 0);
        moments.push({
            id, key, minute: minute ?? 480, kind: kindOf(id), path, sheet: sheetOf(id, key), who: ev.char ?? ev.senderId ?? null,
            since: ev.reqStory ? sinceOf(origin, today) : null,
            // what it moved, that it goes on with a story, that it was an emergency
            weight: Math.min(40, Math.abs(answer.a ?? 0) + Math.abs(answer.b ?? 0) + Math.abs(answer.l ?? 0) / 2) + Math.min(15, rep)
                + (ev.reqStory ? 14 : 0) + (begun ? 24 : 0) + (kindOf(id) === 'boss' ? 18 : 0) + (kindOf(id) === 'talk' ? 60 : 0) + (key === 'fail' ? 25 : 0) - (kindOf(id) === 'mail' ? 6 : 0)
        });
    }
    return moments;
}

// How far luck reaches into which scenes are told: a scene that weighed less
// has its evening, too. And what one told lately costs.
const LUCK = 24, TOLD = 80;

// On how many evenings he has something to glue in or a letter to write, and
// what it adds to a scene that has one (data_scraps.js). The other pages stay
// his handwriting and nothing else.
const GLUES = 0.72, GLUED = { letter: 34, tel: 10, log: 10, napkin: 8 };

/**
 * The scenes of the page, in the order they came. A day that ended early ends
 * with the answer it ended on; an evening at the gala tells the evening, and
 * at most one thing from the day before it.
 */
function pickMoments(moments, end, recent, glues) {
    const all = moments.map(m => ({ ...m, w: m.weight + Math.random() * LUCK + (glues ? GLUED[m.sheet] ?? 0 : 0) - (recent.includes(`s:${m.id}`) ? TOLD : 0) }));
    const lost = end !== 'WIN' && end !== 'PARTY';
    const wanted = lost ? pick([1, 2, 2, 3]) : pick([2, 3, 3, 3, 4]);
    const last = lost ? all.reduce((a, b) => (a && a.minute > b.minute ? a : b), null) : null;
    const rest = all.filter(m => m !== last).sort((a, b) => b.w - a.w);
    const chosen = last ? [last] : [];
    // twice the same colleague or a third time the same corner of the house
    // only when there is nothing else
    const fresh = (m) => !(m.who && chosen.some(c => c.who === m.who)) && chosen.filter(c => c.kind === m.kind).length < 2;
    const evening = (m) => end !== 'PARTY' || m.kind === 'party' || !chosen.some(c => c.kind !== 'party');
    if (end === 'PARTY') rest.sort((a, b) => (b.kind === 'party') - (a.kind === 'party'));
    for (const rule of [(m) => fresh(m) && evening(m), evening]) {
        for (const m of rest) if (chosen.length < wanted && !chosen.includes(m) && rule(m)) chosen.push(m);
    }
    // the development talk is another one every time, under one id (talk.js)
    for (const m of chosen) if (m.kind !== 'talk') recent.push(`s:${m.id}`);
    return chosen.sort((a, b) => a.minute - b.minute);
}

// On how many evenings one of the day's excuses is owned up to, when he had any.
const OWNS_UP = 0.7;
/**
 * One of today's excuses among the scenes he tells (engine_excuses.js), or null:
 * what he really did, and how it was taken. Not on a page that is full already,
 * and an evening at the gala tells one thing from the day before it, no more.
 */
function lieOf(state, chosen, end) {
    const today = state.week?.active ? state.week.dayIndex : 0, told = (state.lies ?? []).filter(lie => lie.d === today && EXCUSES[lie.x]);
    if (!told.length || !DB.alibis || chosen.length > 3 || (end === 'PARTY' && chosen.some(m => m.kind !== 'party')) || Math.random() >= OWNS_UP) return null;
    const { x, w, how, v, at } = pick(told);
    return { id: null, weight: -1, minute: at, line: ['lie', EXCUSES[x].id, ...(w ? [w, how, v % 2] : [])] };
}

/** The gala's finale as a scene, from the reference its prose came in with; null when it has no lines of its own. */
function finaleOf(partyValue) {
    const { i, path } = partyValue?.ref ?? {}, key = (path ?? []).slice(0, 2);
    return i && resolveRef({ i, path: [...key, 'd', 1] }) ? [i, key] : null;
}

/**
 * What lies on the page beside the writing: at most one larger sheet, and small
 * things around it (data_scraps.js, components/diary/).
 * What takes much room - a letter, a telephone note, the yellow note beside a
 * paper - only comes to a page with few paragraphs: a full one has to be scrolled in a low window.
 *
 * @returns what goes into the page: `k` the sheet, `x` the scenes on the yellow
 *          note, `z` the drawing, `r` the ring of a cup
 */
function dress(day, chosen, moments, glues, before, first, lines) {
    const out = {}, lost = !day.survived, share = (of) => Math.random() < of;
    // a day that ended early brings its own paper, an evening its token
    const slips = DB.scraps?.slips?.[day.end], end = slips?.length && share(lost ? 0.7 : 0.6) ? pick(slips).id : null;
    const sheets = glues ? chosen.map((m, i) => [m, i]).filter(([m]) => m.sheet && !(m.sheet === before && share(0.7)) && lines <= ({ letter: 4, tel: 6 }[m.sheet] ?? 7)) : [];
    if (end) out.k = [day.end, end];
    else if (sheets.length) {
        const [m, i] = sheets.find(([m]) => m.sheet === 'letter') ?? pick(sheets);
        out.k = [m.sheet, first + i, m.minute];
    }
    const rest = moments.filter(m => !chosen.some(one => one.id === m.id)).sort((a, b) => b.weight - a.weight).slice(0, 6);
    if (rest.length >= 3 && lines + (out.k ? 2 : 0) < 6 && out.k?.[0] !== 'letter' && share(0.45)) out.x = rest.sort(() => Math.random() - 0.5).slice(0, pick([2, 3])).sort((a, b) => a.minute - b.minute).map(m => [m.id, m.key]);
    const drawn = chosen.map(m => DOODLE_OF(m.id)).filter(Boolean);
    if (drawn.length && share(out.x ? 0.35 : 0.65)) out.z = pick(drawn);
    if (day.coffee >= 4 && share(0.5)) out.r = 1;
    return out;
}

export function factsOf(state, endReason) {
    // Today's scenes. A week carries the list through its nights, and it keeps
    // the order they came in, through the save as well.
    const used = Array.from(state.usedIDs ?? []).slice(state.dawnScenes ?? 0);
    const count = (prefix) => used.filter(id => id.startsWith(prefix)).length;
    const week = !!state.week?.active;
    const mult = state.difficultyMult ?? 1.0;
    // In a week, difficultyMult stays at its day-mode identity (1.0), so the
    // difficulty must come from the chosen week level - it drives the excuse
    // maths below and every difficulty-flavoured fragment.
    const difficulty = week ? (state.week.level ?? 'normal')
                     : mult > 1.0 ? 'hard' : mult < 1.0 ? 'easy' : 'normal';

    // The curve of the day. statHistory holds one point per decision, so the
    // highest bar and the hour it was reached describe the shape of a day far
    // better than the value it happened to end on.
    const history = Array.isArray(state.statHistory) ? state.statHistory : [];
    let peak = { t: 8 * 60, v: 0 };
    for (const point of history) {
        const v = Math.max(point.a ?? 0, point.b ?? 0);
        if (v > peak.v) peak = { t: point.m ?? peak.t, v };
    }

    // Who moved today. Reputation on its own says nothing about the day - the
    // difference to this morning does.
    const before = state.repAtStart ?? {};
    const now = state.reputation ?? {};
    let up = { name: '', by: 0 }, down = { name: '', by: 0 };
    for (const [name, value] of Object.entries(now)) {
        const delta = value - (before[name] ?? value);
        if (delta > up.by) up = { name, by: delta };
        if (delta < down.by) down = { name, by: delta };
    }

    // What was written into the book when the last page went in.
    const book = state.archive?.diary ?? [], theirs = book.flatMap(page => page.n ?? []).filter(note => note.w !== 'me');
    const noted = theirs.find(note => note.at === book.at(-1)?.at)?.w ?? null;

    return {
        end: endReason,
        survived: endReason === 'WIN' || endReason === 'PARTY',
        difficulty,
        server: count('srv_'),
        calls: count('call_'),
        quests: count('sq_'),
        boss: count('boss_'),
        events: used.length,
        lunch: !!state.lunchDone,
        leet: !!state.leetSeen,
        vending: !!state.vendingVisited,
        // Only what a scene opened: the lines tell the scene, and a window
        // opened from the side panel would put them in nearly every evening.
        board: !!state.boardVisited,
        intranet: !!state.intranetVisited,
        hrOwn: (state.hrRecordsRead ?? []).includes('mueller'),
        hrOther: (state.hrRecordsRead ?? []).includes('schnoesel'),
        hrStone: (state.hrRecordsRead ?? []).includes('stefan'),
        hrBoss: (state.hrRecordsRead ?? []).includes('wichtig'),
        lore: !!state.loreRead,
        coffee: state.coffeeConsumed ?? 0,
        mailsIgnored: state.emailsIgnored ?? 0,
        tickets: state.tickets ?? 0,
        // Counted at the spend site since 6.1.1. The old derivation (mode start
        // value minus what is left) reported zero as soon as excusesLeft had
        // grown past its start - nightly +1, morning mood - although a lie
        // had actually been told that day.
        excusesUsed: state.excusesUsed ?? 0,
        lazy: Math.round(state.fl ?? 0), radar: Math.round(state.cr ?? 0), aggro: Math.round(state.al ?? 0),
        items: (state.inventory ?? []).length,
        found: (state.inventory ?? []).filter(i => !(state.dawnItems ?? []).includes(i.id)).length,
        endHour: Math.floor((state.time ?? 8 * 60) / 60),
        peakHour: Math.floor(peak.t / 60),
        peakValue: peak.v,
        calm: peak.v < 40,
        upName: up.name, upBy: up.by,
        downName: down.name, downBy: Math.abs(down.by),
        streak: state.archive?.stats?.streak ?? 0,
        week,
        weekDay: week ? (state.week.dayIndex ?? 1) : 0,
        weekRest: week ? 5 - (state.week.dayIndex ?? 1) : 0,
        // today: in a week both stay with it to the end
        rageWarned: !!state.rageWarningReceived && !state.dawnWarned?.[0],
        chefWarned: !!state.chefWarningReceived && !state.dawnWarned?.[1],
        blind: !!state.blindRun,
        noted, notedFirst: !!noted && theirs.length === 1,
        // Found or earned today, not on an evening before.
        ach: (id) => (state.achievements ?? []).includes(id) && !(state.dawnTold ?? []).includes(id),
        item: (id) => (state.inventory ?? []).some(i => i.id === id) && !(state.dawnItems ?? []).includes(id)
    };
}

/**
 * Which calendar day a difficulty stands for, as an index into WEEK_DAY_KEYS:
 * Friday, Wednesday, Monday.
 *
 * Held as an index and resolved through dayName(), not as a word. Up to here
 * this was `{ easy: 'Freitag', … }`, and the word went straight into {weekday}
 * of the diary prose - so the English day mode wrote "A Montag straight out of
 * the textbook". It is the same failure WEEK_DAY_KEYS was built for, one file
 * further on, and it survived because nothing compares against this value: it
 * is only ever printed.
 */
const WEEKDAY_INDEX = { easy: 4, normal: 2, hard: 0 };

/**
 * Which calendar day a page is headed with: in a week the real weekday, in day
 * mode the one the chosen difficulty stands for. Both the {weekday} token and
 * the header of the page read it here, so the two cannot disagree.
 */
function dayIndexOf(state) {
    if (state.week?.active) return (state.week.dayIndex ?? 1) - 1;
    const mult = state.difficultyMult ?? 1.0;
    return WEEKDAY_INDEX[mult > 1.0 ? 'hard' : mult < 1.0 ? 'easy' : 'normal'];
}

/**
 * @returns {{paragraphs: {parts: object[], tone: string}[], head: object|null, dayIndex: number}}
 *          The paragraphs in reading order; tones body, warn, note, final -
 *          components/diary/DiaryEntry.svelte turns them into the look of the page.
 *
 *          `head` is the headline of the scene that weighed most, or null.
 *
 *          `dayIndex` is the calendar day the page is headed with, 0-based for
 *          dayName(). It travels rather than being worked out again in the
 *          component: the page header used to derive its weekday from
 *          difficultyMult on its own, which is the day mode's question, so a
 *          Friday in a week was headed "Mittwoch" - the same failure the day
 *          report had one file over. One source, and the {weekday} inside the
 *          prose is filled from it too.
 */
export function buildDiary(state, endReason, partyValue = '') {
    if (!DB.diary) {
        // prefetchAll() warms this pool while the intro modal is up, so it is
        // there hours of game time before anyone clocks off. If it is not, the
        // day still deserves a closing line.
        console.error('Diary: the text pool is not loaded');
        return { paragraphs: [{ text: t('diary.empty'), tone: 'final' }], dayIndex: dayIndexOf(state) };
    }

    const day = factsOf(state, endReason);
    const recent = loadMemory();
    const tokens = {
        up: day.upName, down: day.downName,
        upBy: String(day.upBy), downBy: String(day.downBy),
        tickets: String(day.tickets), coffee: String(day.coffee),
        mails: String(day.mailsIgnored), excuses: String(day.excusesUsed),
        items: String(day.items), events: String(day.events),
        streak: String(day.streak), restdays: String(day.weekRest),
        // Two of the marks are not figures and not names, so both travel as
        // recipes and are resolved when the page is drawn: the weekday is a
        // dictionary entry, and the gala's ending is prose from the data tree.
        // In a week {weekday} is the real calendar day - the difficulty
        // mapping would claim Mittwoch five times in a row.
        weekday: dayNameValue(dayIndexOf(state)),
        party: partyValue
    };

    const moments = momentsOf(state), glues = Math.random() < GLUES;
    const chosen = pickMoments(moments, endReason, recent, glues);
    const lie = lieOf(state, chosen, endReason);
    if (lie) chosen.splice(chosen.filter(m => m.minute <= lie.minute).length, 0, lie);
    const scenes = chosen.map(m => m.line ?? [m.id, m.key, ...(m.since === null ? [] : [m.since])]);

    // The frame. What is special about a day - its rank says so - is written
    // down, the rest of it only now and then: a page that always opens, counts,
    // greets and closes is a form somebody fills in. Without scenes the frame
    // is all there is.
    const thin = scenes.length < 2, chance = (share) => thin || Math.random() < share;
    const slot = (name, when) => {
        const line = when ? choose(name, day, recent) : null;
        return line ? [line] : [];
    };
    const lost = !day.survived, opens = rankOf('opening', day), closes = rankOf('closing', day), figure = rankOf('detail', day);
    const opening = slot('opening', chance(opens >= 2 ? 0.6 : 0.2));
    // one figure of the day or one colleague, never both
    // - and neither beside an excuse he tells of
    const counted = slot('detail', !lie && (figure >= 3 || chance(0.3)));
    const aside = counted.length ? counted : slot('people', !lie && chance(0.3));
    const warning = slot('warnings', chance(0.6));
    const note = slot('postscript', rankOf('postscript', day) >= 2 || chance(0.3));
    // An evening at the gala closes with its finale, which has lines of its own.
    const finale = finaleOf(partyValue);
    const closing = finale ? [finale] : slot('closing', lost || day.end === 'PARTY' || chance(closes >= 2 ? 0.6 : 0.35));

    saveMemory(recent);

    // The figure stands somewhere between the scenes, never ahead of the first.
    const at = scenes.length ? 1 + Math.floor(Math.random() * scenes.length) : 0;
    const top = chosen.filter(m => m.id).reduce((a, b) => (a && a.weight >= b.weight ? a : b), null);
    const lines = [...opening, ...scenes.slice(0, at), ...aside, ...scenes.slice(at), ...warning, ...note, ...closing];
    const things = dress(day, chosen, moments, glues, state.archive?.diary?.at(-1)?.k?.[0], opening.length, lines.length);
    // the figure slipped in ahead of the scene the sheet belongs to
    if (typeof things.k?.[1] === 'number' && things.k[1] >= opening.length + at) things.k[1] += aside.length;

    // Kept as ids, never as sentences: this is what the book stores
    // (diary_page.js), and what is shown tonight is read out of the same.
    return unfold({
        d: dayIndexOf(state), e: day.end,
        h: finale ?? (top ? [top.id, top.key] : null),
        t: usedMarks(lines, tokens), p: lines, ...things,
        s: articlesOn(state.answers, state.week?.active ? state.week.dayIndex : 0), f: FIGURES.map(name => day[name])
    });
}

/** The headlines of many pages at once, by their number: the contents of the book. One walk, as for the scenes of a day. */
export function headlinesOf(pages) {
    tree();   // a reader of the language rune
    const scenes = scenesOf(new Set(pages.filter(page => page.h).map(page => page.h[0])));
    return new Map(pages.map(page => [page.no, page.h ? answerOf(scenes.get(page.h[0]), page.h[1]).answer?.d?.[0] ?? null : null]));
}

/** The marks these lines really carry: a page is kept for years, and most of the figures are in none of them. */
function usedMarks(lines, tokens) {
    const used = {}, frame = Object.values(DB.diary).flat();
    for (const line of lines) {
        if (typeof line !== 'string') continue;
        const [id, i] = line.split(':');
        for (const [, name] of frame.find(f => f.id === id).lines[i].matchAll(/\{(\w+)\}/g)) if (name in tokens) used[name] = tokens[name];
    }
    return used;
}

/**
 * The recorded page as it should read right now.
 *
 * This is the counterpart to buildDiary() and the reason the diary can follow a
 * language switch at all: the entry holds paths and marks, and every sentence in
 * it is put together here, against whatever tree and dictionary are loaded.
 *
 * Reads through tree() and t(), NEVER through DB - it runs inside a $derived in
 * components/diary/DiaryEntry.svelte, and a read straight off DB would leave the page
 * in yesterday's language while the frame around it changed. The trap CLAUDE.md
 * documents for `DB`.
 *
 * A part that cannot be resolved drops its paragraph rather than being guessed
 * at, which is the answer src/engine/recipe.js gives for a line whose content
 * has moved between versions. So does a mark that stays unfilled: a paragraph
 * with a hole in it is not the paragraph.
 *
 * @param {object} diary the object buildDiary() returned
 * @returns {{dayIndex: number, head: string|null, paragraphs: {text: string, tone: string}[]}}
 */
export function renderDiary(diary) {
    // Unconditional, so that even a page made entirely of literals makes its
    // reader a reader of the language rune. Same reasoning as in recipe.js.
    tree();
    if (!diary) return { dayIndex: 0, head: null, paragraphs: [], slip: null, also: [], foot: [] };

    // Pages from before 8.2 wrap clauses into an intro ("..., dass {list}.").
    // The joint between clauses is a dictionary pattern, so it is tied here and
    // not when the clauses were collected: German and English happen to agree on
    // "head, conjunction, last", but a language that puts the joint somewhere
    // else has to be able to say so.
    const list = (parts) => {
        const rendered = parts.map(one => resolveRef(one?.ref));
        if (rendered.some(one => one === null)) return null;
        if (rendered.length <= 1) return rendered[0] ?? '';
        return tf('diary.listJoin', {
            head: rendered.slice(0, -1).join(t('diary.listSeparator')),
            last: rendered[rendered.length - 1]
        });
    };

    const marks = {};
    for (const [name, value] of Object.entries(diary.tokens ?? {})) {
        // A mark is a figure, a colleague's name - both the same in either tree -
        // or a recipe. Only the last kind has to be told again.
        const filled = value && typeof value === 'object' ? renderRecipe(value) : value;
        if (filled !== null && filled !== undefined) marks[name] = filled;
    }

    const part = (one) => {
        if (!one) return null;
        if (one.intro) {
            const intro = resolveRef(one.intro.ref);
            const clauses = list(one.list ?? []);
            return intro === null || clauses === null ? null : intro.replace('{list}', clauses);
        }
        return renderRecipe(one);
    };

    const paragraphs = [];
    for (const p of diary.paragraphs ?? []) {
        // An entry from before 6.1 - or the fallback line below - carries its
        // text and nothing else. It renders as it stands.
        if (typeof p.text === 'string') { paragraphs.push({ text: p.text, tone: p.tone }); continue; }

        const pieces = (p.parts ?? []).map(part);
        if (!pieces.length || pieces.some(piece => piece === null)) continue;

        const text = fill(pieces.join(' '), marks);
        if (!text || /\{\w+\}/.test(text)) continue;
        // What cannot be glued in any more stays in his handwriting.
        const sheet = p.sheet ? renderSheet(p.sheet, text) : null;
        const notes = (p.notes ?? []).flatMap(note => renderNote(note, diary));
        paragraphs.push({ text, tone: p.tone, ...(sheet ? { sheet } : {}), ...(notes.length ? { notes } : {}) });
    }

    const head = diary.head ? renderRecipe(diary.head) : null;
    // Two scenes of a day may be headed alike; the note says each only once.
    const also = (diary.also ?? []).map(one => ({ text: renderRecipe(one), open: one.open }))
        .filter((one, i, all) => one.text && one.text !== head && all.findIndex(other => other.text === one.text) === i);
    return { dayIndex: diary.dayIndex ?? 0, head, paragraphs, slip: diary.slip ? renderSheet(diary.slip) : null, also, foot: (diary.foot ?? []).flatMap(note => renderNote(note, diary)) };
}
