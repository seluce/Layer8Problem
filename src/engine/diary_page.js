/**
 * One page of the diary, as it is kept and as it is read (8.2).
 *
 * A page stands in the book for the rest of the career, so what is stored is as
 * small as it can be: ids, never a sentence. engine_diary.buildDiary() writes
 * it, engine_book.keepPage() puts it into archive.diary, and unfold() turns it
 * into what renderDiary() reads - for the evening it was written on and for
 * every time somebody leafs back to it, so the two cannot differ.
 *
 *   d   the calendar day, 0-based for dayName()
 *   e   how the day ended: WIN, RAGE, TICKETS, FIRED, PARTY
 *   h   the headline: a scene as [id, answer]
 *   p   the paragraphs: a line of the frame as 'fragment:line', a scene as
 *       [id, answer] or [id, answer, since] (sinceValue), an excuse as
 *       ['lie', id, who, how, line] - without the last three when nobody
 *       in particular heard it (engine_excuses.js, data_alibis.js)
 *   t   the marks these lines carry, {tickets} and the like
 *   k   what is glued in: [kind, paragraph, minute], or [ending, id of a slip]
 *   x   the yellow note: other scenes of the day
 *   z   the drawing (components/diary/doodles.js)
 *   r   1 for the ring of a cup
 *   s   the portal's articles this day brought, and f its figures: neither is
 *       shown, the development talk is made of them (talk.js)
 *
 * and, once it is in the book, `at` `no` `run` `wk` `ear` (diary_book.js) and
 * what has been written on it since, `n` `rd` `g` (diary_notes.js).
 *
 * An answer is an option's index, a chain's result, 'fail', or the first two
 * steps of the path to a gala's finale. A line of the frame is named by the id
 * of its fragment and never by its place in the pool: a fragment written ahead
 * of it in a later version would move every old page to another sentence.
 */
import { DB } from '../data.js';
import { MOTIFS } from './motifs.js';
import { LOGS, NO_NAPKIN, sentencesOf } from './diary_sheets.js';
import { dayName, dayNameValue } from './engine_week.js';
import { pageOf } from './diary_book.js';
import { wordsOf } from './diary_notes.js';
import { formatClock } from './engine_state.svelte.js';
import { tree, tf } from '../i18n/i18n.svelte.js';

/** Where an answer stands in its event. */
export const pathOf = (key) => (Array.isArray(key) ? key : key === 'fail' ? ['fail'] : typeof key === 'number' ? ['opts', key] : ['results', key]);

const headline = ([id, key]) => ({ ref: { i: id, path: [...pathOf(key), 'd', 0] } });

/** {since} as a recipe: a part of today, yesterday, a day of the week, or a while ago. */
export const sinceValue = (code) => (typeof code === 'number' ? { k: 'diary.since.day', v: { day: dayNameValue(code) } } : { k: `diary.since.${code}` });
// i18n-uses: diary.since.morning, diary.since.noon, diary.since.today, diary.since.yesterday, diary.since.lately

const TONES = { opening: 'body', detail: 'body', people: 'body', warnings: 'warn', postscript: 'note', closing: 'final' };

/** A line of the frame, found by its fragment. */
function frameLine(line) {
    const [id, i] = line.split(':'), slots = tree()?.diary ?? {};
    for (const [slot, tone] of Object.entries(TONES)) {
        const at = slots[slot]?.findIndex(fragment => fragment.id === id) ?? -1;
        if (at >= 0) return { parts: [{ ref: { p: 'diary', path: [slot, at, 'lines', Number(i)] } }], tone };
    }
    return null;
}

/** An excuse he owns up to: what he really did, and how somebody took it. */
const lieLine = ([, id, who, how, v]) => ({
    parts: [{ ref: { p: 'alibis', i: 'tales', path: [id, 'd'] } },
            ...(who ? [{ ref: { p: 'alibis', i: 'tells', path: [how, v] }, v: { who: { k: `favour.name.${who}` } } }] : [])],
    tone: 'body'
});

/** The sheets that stand for the paragraph they belong to, or under it. */
const SHEETS = ['tel', 'log', 'napkin', 'letter'];

/**
 * A stored page as renderDiary() reads it.
 *
 * What a later version no longer has drops out here or there, line by line; a
 * page never fails as a whole.
 *
 * @param {object[]} [pages] the book it stands in: a note may lead to another page
 */
export function unfold(page, pages = []) {
    const paragraphs = (page.p ?? []).map((line, i) => {
        const written = typeof line === 'string' ? frameLine(line) : line[0] === 'lie' ? lieLine(line) : {
            parts: [{ ref: { i: line[0], path: [...pathOf(line[1]), 'd', 1] }, ...(line[2] === undefined ? {} : { v: { since: sinceValue(line[2]) } }) }],
            tone: Array.isArray(line[1]) ? 'final' : 'body'
        };
        const notes = page.n?.filter(note => note.p === i);
        if (written && notes?.length) written.notes = notes;
        if (written && SHEETS.includes(page.k?.[0]) && page.k[1] === i) written.sheet = { kind: page.k[0], id: line[0], key: line[1], minute: page.k[2] };
        return written;
    }).filter(Boolean);
    return {
        dayIndex: page.d ?? 0, end: page.e, tokens: page.t ?? {}, paragraphs,
        head: page.h ? headline(page.h) : null,
        slip: page.k && !SHEETS.includes(page.k[0]) ? { kind: page.k[0], id: page.k[1] } : null,
        also: (page.x ?? []).map(one => ({ ...headline(one), open: one[1] === 'fail' })),
        doodle: page.z ?? null, ring: !!page.r, page, pages, foot: (page.n ?? []).filter(note => note.p === undefined)
    };
}

const holds = (entry, key) => (entry?.on ?? []).includes(key);

/** What there is to glue in for an answer: 'letter', 'tel', 'log', 'napkin' or null (data_scraps.js, diary_sheets.js). */
export function sheetOf(id, key) {
    const scraps = DB.scraps;
    if (holds(scraps?.letters[id], key)) return 'letter';
    if (holds(scraps?.phone[id], key)) return 'tel';
    if (LOGS[id]?.[key]) return 'log';
    return id.startsWith('lunch_') && !NO_NAPKIN.includes(`${id}/${key}`) ? 'napkin' : null;
}

/**
 * A note in the language of the moment, as one line or two: what somebody wrote,
 * and what Müller wrote under it. `fresh` is what was not there when the page was
 * last open, `no` the page one of his own leads to.
 */
export function renderNote(note, { page, pages }) {
    const margins = tree()?.margins, seen = page.rd ?? 0;
    if (!margins) return [];
    if (note.w === 'me') {
        const no = pageOf(pages, page.run, note.to)?.no, text = margins.later[note.l];
        return no && text ? [{ who: 'me', no, text: tf('diary.later', { day: dayName(note.to), text: text.replace('{no}', no) }) }] : [];
    }
    const words = wordsOf(margins, page, note);
    if (!words) return [];
    return [{ who: note.w, text: words.text ?? '', fresh: note.at > seen }, ...(note.r && words.back ? [{ who: 'me', text: words.back, fresh: note.r > seen }] : [])];
}

/**
 * A sheet in the language of the moment, or null: then its paragraph stands in
 * his handwriting like the others.
 */
export function renderSheet({ kind, id, key, minute }, text) {
    if (kind === 'napkin') return { kind };
    if (kind === 'log') {
        const at = LOGS[id]?.[key], lines = sentencesOf(text);
        return at?.length === lines.length ? { kind, lines: lines.map((line, i) => ({ time: formatClock(minute + at[i]), text: line })) } : null;
    }
    const scraps = tree()?.scraps;
    if (!scraps) return null;
    if (kind === 'letter') { const it = scraps.letters[id]; return it ? { kind, to: it.to, text: it.text, bye: it.bye } : null; }
    if (kind === 'tel') { const it = scraps.phone[id]; return it ? { kind, who: it.who, time: formatClock(minute), tick: it.tick } : null; }
    const slip = scraps.slips[kind]?.find(one => one.id === id);
    return slip ? { kind: kind === 'PARTY' ? 'token' : 'slip', end: kind, title: slip.title, rows: slip.rows, foot: slip.foot } : null;
}

// Which drawing goes with what a scene is about (motifs.js): what he scribbles
// at the foot of the page while he is thinking.
const DRAWN = {
    cup: 'machine beans mug milk sugar', cake: 'cake cookie', donut: 'donut chocolate', plate: 'burger tray sushi pizza doener mettigel microwave',
    sandwich: 'sandwich', fridge: 'fridge tupper mould', can: 'can glass', parcel: 'parcel', hammer: 'tools screws', clock: 'clock calendar',
    screen: 'screen desk webcam update stage', printer: 'printer toner sheet', disguise: 'mask', coins: 'money piggy coin wallet safe',
    sign: 'warning notice', phone: 'phone headset', notes: 'music headphones party/dance', cloud: 'cloud globe wifi', key: 'key lock password door badge',
    eye: 'eye camera cctv', bubble: 'gossip question shout', rat: 'rat mouse', dog: 'dog paw', raccoon: 'raccoon', flame: 'fire smoke heat',
    flake: 'cold', plant: 'plant fruit', robot: 'robot', trophy: 'trophy', bucket: 'drip puddle spill', fan: 'fan wind', skull: 'skull bug police',
    plug: 'usb port smartplug tangle battery ram drive', moon: 'moon sleep', car: 'car parking', digger: 'digger', fish: 'fish aquarium', shoe: 'shoe walk',
    chair: 'chair sofa', extinguisher: 'extinguisher', book: 'book binder folder', floppy: 'floppy disc tape', heart: 'heart', bulb: 'bulb lights', glasses: 'party/bar party/lounge',
    dumbbell: 'dumbbell'
};
const BY_MOTIF = Object.fromEntries(Object.entries(DRAWN).flatMap(([name, motifs]) => motifs.split(' ').map(motif => [motif, name])));
export const DOODLE_NAMES = Object.keys(DRAWN);
export const DOODLE_MOTIFS = Object.keys(BY_MOTIF);
export const DOODLE_OF = (id) => BY_MOTIF[MOTIFS[id]] ?? null;
