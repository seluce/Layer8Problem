/**
 * What gets a voice, how it is spelled out loud, and under which name it is
 * filed. The manifest tool and the generation run both read from here, because
 * two copies of this walk would drift and the drift would be inaudible: the
 * generator would buy audio for a text the manifest never recorded.
 *
 * What gets a voice: the terminal, the morning screen included, and what came
 * of an answered mail (7.1). The letter itself, the phone, the intranet, the
 * board, the vending machine, the log and the books stay for reading - they
 * are read at the player's own pace, or they change from run to run.
 *
 * What does NOT get one: option labels. 3470 files for 114 minutes, and a
 * read-out list of buttons sounds like a railway announcement. Someone who
 * needs them read has a screen reader, supported since 6.4.
 */
import { createHash } from 'node:crypto';
import { DB, ensure, loadCore, setLanguage, currentLanguage, POOL_NAMES } from '../src/data.js';
import { de } from '../src/i18n/de.js';
import { chapterNarration } from '../src/engine/spoken.js';
import { en } from '../src/i18n/en.js';

/**
 * Pools that play in the terminal. A new one is added here and nowhere else.
 *
 * `moods` is the morning screen - DER MORGEN DANACH, before the first action
 * of a day. It stands in the terminal like a scene and is read like one; only
 * its `text` is spoken, never the title, and never the line under it that
 * says what the morning cost, which carries a number.
 */
export const TERMINAL = ['coffee', 'server', 'calls', 'sidequests', 'bossfights',
                         'lunch', 'meetings', 'reputation', 'party', 'special', 'tutorial',
                         'moods'];

/**
 * The mail pool, of which ONE field is spoken: an option's `r`, the outcome
 * the window shows once the mail is answered (7.1). It is the narrator's prose
 * - "Deine Antwort geht an dreihundert Empfänger" - and reads like a result in
 * the terminal. Everything else in a mail is a character writing, emoji and
 * all: the sender, the subject and the body stay for reading, which is why
 * this pool is not walked like the terminal ones but picked by hand.
 *
 * 416 outcomes and 289 different texts a language: the delete line stands
 * 128 times and is one recording (see oneCallPerText).
 */
export const MAIL_POOL = 'emails';

/** Fields that hold spoken prose. `t` (the button) is deliberately absent. */
const SPOKEN = new Set(['text', 'r', 'txt']);

/**
 * The interface strings that are spoken, named one by one.
 *
 * The dictionary is labels, and a read-out list of labels is a railway
 * announcement - so this is a LIST, not a rule. What earns a place here is
 * prose the player reads on a screen, in the same way a scene is read:
 *
 *   - H.A.L.G.E.R.D.'s two notices, the ones that arrive uninvited the first
 *     time a mail and an emergency ever happen;
 *   - the tutorial, which is the one stretch of the game where he does ALL
 *     the talking. A player who switched the narrator on for the reading
 *     would otherwise meet a silent tutorial and a game that reads itself.
 *   - the two samples the settings play, so the narrator's sliders have a
 *     preview like the other two - one says how loud, the other how fast;
 *   - the closing line of the end screen (7.1): the five endings and the
 *     gala's two (engine_ui.showEnd). In a week a fail line arrives wrapped in
 *     `week.endsOn`, which names the day; the line inside is what is spoken.
 *
 * Read in his own voice, not a machine's. Alexander already reads every one
 * of the game's three hundred characters; making H.A.L.G.E.R.D. the single
 * exception would be the inconsistency, not the rule.
 *
 * TITLES AND BUTTONS ARE NOT HERE, on purpose - `tutorial.gotIt`,
 * `tutorial.ask.yes`, every `.title`. Neither is the log, the ticker or the
 * idle screen: none of them is voiced for the game either.
 */
export const SPOKEN_KEYS = [
    'set.narration.sample',
    'set.narration.rateSample',

    'hint.mail.text',
    'hint.boss.text',
    'favour.hint.text',

    'tutorial.ask.text',
    'tutorial.step.call.desc',
    'tutorial.step.tickets.desc',
    'tutorial.step.clock.desc',
    'tutorial.step.coffee.desc',
    'tutorial.step.errand.desc',
    'tutorial.step.server.desc',
    'tutorial.step.stats.desc',
    'tutorial.step.inv.desc',
    'tutorial.step.inv.descDonut',
    'tutorial.step.team.desc',
    'tutorial.done.text',

    'end.dayLead',
    'end.weekLead',
    'end.firedLead',
    'end.ticketsLead',
    'end.rageQuit',
    'party.end.leadDay',
    'party.end.leadWeek',
];

/**
 * Lists of bare strings that are spoken, named by their path.
 *
 * The walk below collects a string only as the value of a `text`, `r` or
 * `txt` field, which is what a scene is made of. These are not scenes but
 * lists - one line is drawn when a valve or the excuse window opens - so the
 * walk steps over them, and that is right for every other list in the trees.
 * Named here instead, like the interface keys: a list that lands here is bought.
 *
 * The rage valve and the written warning. What is SPOKEN is the drawn line on
 * its own (engine_core.openRageValve / issueChefWarning): the window frames it
 * with "(Aggro set to 50%)" and on hard with an extra sentence, and neither of
 * those has a recording - the first carries a number, the second would double
 * every piece for one flourish.
 *
 * The excuses (7.1), forty a language. The player takes one of three cards
 * (8.2, engine_excuses.takeExcuse) and it is read as he says it. What comes of
 * it (data_alibis.js) stands on the screen alone.
 */
export const SPOKEN_LISTS = [
    ['special', 'valveTexts', 'rage'],
    ['special', 'valveTexts', 'chef'],
    ['excuses'],
];

/**
 * The chronicle's five printed chapters (7.1), one piece each - the book's
 * button beside a chapter reads all of it (engine_voice.readChapter). Not a
 * list of strings: a chapter is two paragraphs, put together by
 * chapterNarration(), which the engine calls as well, so the checksum the
 * book asks for is the one recorded here. The handwritten lines at the back
 * stay silent - they carry numbers.
 */
export const CHRONICLE = ['lore', 'chapters'];

/**
 * Favours and open accounts (8.1). No events: their lines lie by colleague and
 * version (data_favours.js), and only some are read (engine_favours.js).
 *
 * The favour and its ending - the catch, or that there is none - are two
 * pieces, read one after the other. With a friend along the same favour has no
 * ending, so one piece for both would have been the favour bought twice.
 *
 * NOT HERE: titles, the answers' captions, what the hints and the file say
 * (`can`, `catch`, `bad`, `vex`), and everything of Egon's own favour. He opens
 * an answer in the middle of a scene, his lines go to the log, and the scene
 * goes on at once - and they name the item he hands over.
 */
export const FAVOUR_POOL = 'favours';
const FAVOUR_LINES = { use: ['text', 'duo', 'hook', 'free', 'r'], bill: ['text', 'r', 'r0'] };
const LOG_ONLY = new Set(['egon/use']);
export function favourLines(favours) {
    const out = [];
    for (const [who, told] of Object.entries(favours)) {
        if (!told.use) continue;            // the cork board beside them
        for (const [kind, keys] of Object.entries(FAVOUR_LINES)) {
            if (LOG_ONLY.has(`${who}/${kind}`)) continue;
            told[kind].forEach((version, i) => keys.forEach(key => {
                const line = version[key];
                for (const [pal, text] of typeof line === 'object' ? Object.entries(line) : line ? [[null, line]] : []) {
                    out.push([[FAVOUR_POOL, who, kind, i, key, pal].filter(k => k !== null).join('/'), text]);
                }
            }));
        }
        told.peace.forEach((text, i) => out.push([[FAVOUR_POOL, who, 'peace', i].join('/'), text]));
    }
    return out;
}

/**
 * The development talk (8.3): what Dr. Wichtig says in it, sheet by sheet, the
 * way talkLines() in engine/spoken.js puts it on the desk, and what the
 * terminal says after it.
 *
 * NOT HERE: what he notes down about an answer (`own`, `house`, `other`), a hand
 * on paper; the skills, the titles and the targets, which are labels; and how a
 * target went, whose sentences carry numbers.
 */
export const TALK_POOL = 'talk';
export function talkPieces(talk) {
    const out = [], put = (path, text) => out.push([[TALK_POOL, ...path].join('/'), text]);
    const list = (path, lines) => lines.forEach((text, i) => put([...path, i], text));
    for (const name of ['open', 'aims', 'pay', 'after']) list([name], talk[name]);
    put(['first'], talk.first);
    for (const name of ['back', 'praise', 'verdicts']) for (const [key, lines] of Object.entries(talk[name])) list([name, key], lines);
    for (const [id, one] of Object.entries(talk.cases)) put(['cases', id, 'ask'], one.ask);
    return out;
}

const DICTS = { de, en };

/**
 * A door is not a sentence.
 *
 * `CMD:OPEN_BOARD` and its two siblings stand in an option's `r` where prose
 * would stand, and resolveTerminal swaps them for a dictionary line before
 * anything reaches the screen - see CLAUDE.md. Collected as prose they were
 * three files that say "C M D colon OPEN underscore BOARD" out loud, bought
 * and rendered in both languages, and the only way to hear one would have been
 * for the swap to fail.
 *
 * The runtime consequence is the one worth keeping in mind: what the player
 * reads after such a click is an INTERFACE string, and the interface is not
 * voiced. So the moment a door opens a window over the terminal, there is
 * nothing to speak - which is the behaviour wanted anyway.
 */
const INSTRUCTION = /^CMD:/;

/**
 * Said, not spelled - and not the same in both languages.
 *
 * Two different faults live here. H.A.L.G.E.R.D. is written with dots, and a
 * voice reading those out turns the company system into a hardware list; that
 * is wrong in either language. "Rack" is an English word standing in German
 * prose, where a German voice gives it a German a - and in the English tree
 * the same word is read correctly and must not be touched. So a rule has a
 * language, and `all` is for the ones that have none.
 *
 * Respelling is the lever because the written line may not change: the screen
 * keeps "Rack 4", the hash is taken over what is SHOWN, and the substitute
 * never reaches the player's eyes.
 *
 * ONLY WHAT SOMEBODY HAS HEARD GOES IN. A rule costs a re-render of every
 * piece it touches, bought a second time - 108 German pieces for this one -
 * so a guess at how a voice says a word is a guess paid for in credits. The
 * German tree is full of English computing words (Server, Ticket, Switch,
 * Update, Cache, Queue), and a German saying them out loud is how the prose
 * is meant to sound anyway. Rack was the one that came back wrong.
 */
const SPOKEN_AS = {
    all: [
        [/H\.A\.L\.G\.E\.R\.D\./g, 'Halgerd'],
    ],
    // The capital letter and the two boundaries together: "Track", "Cracker"
    // and "Barack" never start a match, and "Racker" keeps its ending. The
    // hyphenated compounds the tree holds - Server-Rack, 19-Zoll-Rack,
    // Wackel-Rack - are reached, because a hyphen is a word boundary.
    de: [
        [/\bRacks\b/g, 'Räcks'],
        [/\bRack\b/g, 'Räck'],
        // "Booten" came back with the long German o of a boat (7.0, the
        // morning screen). The verb forms and the hyphenated compounds the
        // tree holds - Boot-Stick, Boot-Reihenfolge - and nothing that could
        // BE a boat: "im selben Boot", "Boote" and the U-Boot keep their o.
        // A new word form is not guessed at here; voice.test.mjs lists every
        // boot word the rule leaves alone, and a new one has to be named there.
        [/(?<!U-)\b([Bb])oot(?=(?:en|et|est)\b|-)/g, '$1uht'],
        // "IT" came back as two German letters, "Ih-Teh" (7.0, Sarah's
        // "IT-Held"). Capital and both boundaries, so MITTAG, BITTE and FIT
        // are never touched. "Ti" rather than "Tie": a voice that knows
        // English reads "Tie" as the necktie.
        //
        // The front of a compound goes AS WRITTEN (18.12.2026): sent as
        // "Ei-Ti-Sicherheits-Audit" it came out as one German word, "Eiti",
        // and so did "Ei-Ti " and "EiTi-", while "IT-Sicherheits-Audit" and
        // "IT-Abteilung" came out right. Schatten-IT is no front and keeps
        // the rule. "IT-Held" came out wrong in every form - "Ih-Teh" as
        // written, "Äiti" as Ei-Ti-Held - so Sarah now greets the "Held der
        // IT", and voice.test.mjs keeps the word out of the tree.
        [/\bIT(?=ler\b)/g, 'Ei-Ti'],
        [/\bIT\b(?!-\p{L})/gu, 'Ei-Ti'],
    ],
    en: [],
};

/**
 * Markup that is dropped rather than spoken.
 *
 * `<br>` is all the data tree carries - lint:voice fails on any other tag, so
 * that is enforced rather than assumed. The emphasis tags are here for the
 * INTERFACE strings above, where `<b>` marks the number in a tutorial step.
 *
 * A break is a space, emphasis is nothing: `<strong>"Selbstzweck"</strong>.`
 * in the chronicle went out as `"Selbstzweck" .` while every tag was a space
 * (7.1). Of the pieces rendered before, one German tutorial step changed by
 * it - `<b>10 Tickets</b>,` - which the `spk` checksum names for a re-render.
 * The checker refuses an unknown tag either way.
 */
const KNOWN_TAGS = /<\/?(?:br|b|i|em|strong)\s*\/?>/gi;
const BREAK_TAG = /<br\s*\/?>/gi;

/**
 * A voice set's own respellings (VOICE_SETS), by language. GlobalCorp FM is
 * read by two other voices than the narrator, and a respelling is tuned to the
 * voice it was heard in: "Ei-Ti" fixed the narrator's IT and came out of the
 * station's host as something like "Ih-Ti-Ih" (the operator, 16.12.2026).
 *
 * A rule here takes the place of the language's rule with the SAME pattern,
 * which is also how a set says "leave it as written": `[/\bIT\b/g, 'IT']`.
 * The same holds for the trial's candidates (make-audio --spell), which go
 * ahead of these. Only what somebody has heard goes in - see SPOKEN_AS.
 */
const SPOKEN_AS_SET = {
    fm: {
        // Heard in the trial (the operator, 17.12.2026): sent as written, both
        // presenters say IT the English way; "Ai-Ti" and "I.T." were the other
        // candidates. The station's tree has no "ITler", so its rule stays.
        // Its patterns are the narrator's IT rules, which they take the place
        // of: a set's rule replaces the language's only where the two are
        // the same pattern, or the station's IT would be "Ei-Ti" again.
        de: [[/\bIT\b(?!-\p{L})/gu, 'IT']],
        en: [],
    },
};

export function spokenForm(s, lang, set = 'narrator', trial = []) {
    const own = SPOKEN_AS[lang];
    // Thrown rather than defaulted: a caller that forgets the language would
    // otherwise get the shared rules alone and silently buy German prose read
    // as German, which is the fault this argument exists for.
    if (!own) throw new Error(`spokenForm: no spoken-form rules for language "${lang}".`);
    if (set !== 'narrator' && !SPOKEN_AS_SET[set]) throw new Error(`spokenForm: unknown voice set "${set}".`);
    const first = [...trial.map(([from, to]) => [from, to, true]), ...(SPOKEN_AS_SET[set]?.[lang] ?? [])];
    const taken = new Set(first.map(([from]) => from.source));
    let out = s.replace(BREAK_TAG, ' ').replace(KNOWN_TAGS, '');
    // A candidate is what the voice is sent, so no rule after it may rewrite
    // what it wrote: 'IT-:IT-' (the front sent as written) came back as
    // "Ei-Ti-" from the word's own rule. Its words are shelved until the
    // rules are through.
    const shelf = [];
    for (const [from, to, trialled] of [...first.filter(([from], i) => first.findIndex(([f]) => f.source === from.source) === i),
                                        ...[...SPOKEN_AS.all, ...own].filter(([from]) => !taken.has(from.source))]) {
        out = trialled ? out.replace(from, () => `\uE000${shelf.push(to) - 1}\uE001`) : out.replace(from, to);
    }
    return out.replace(/\uE000(\d+)\uE001/g, (_, i) => shelf[i]).replace(/\s+/g, ' ').trim();
}

/**
 * The candidates of a trial, `--spell=IT:Ai-Ti` or several with commas: a
 * whole word, and what the voice is sent instead. A candidate equal to the
 * word sends it as written.
 */
export function trialSpelling(arg) {
    if (!arg) return [];
    // Only the front is trimmed: a candidate may END on a space ("IT-:Ei-Ti "
    // sends "Ei-Ti Sicherheits-Audit"), and a quoted argument keeps it.
    return arg.split(',').map(p => p.replace(/^\s+/, '')).filter(p => p.trim()).map(p => {
        const at = p.indexOf(':');
        if (at < 1 || at === p.length - 1) throw new Error(`--spell wants <word>:<spoken>, not "${p}".`);
        const word = p.slice(0, at);
        // A word with a hyphen after it is the FRONT of a compound (IT- in
        // IT-Abteilung): its own pattern, so the word's rule still takes the
        // word standing alone. The narrator read "Ei-Ti-Sicherheits-Audit"
        // wrong while "Ei-Ti" alone came out right (the operator, 18.12.2026).
        const front = word.endsWith('-');
        if (!/^[\p{L}\d]+$/u.test(front ? word.slice(0, -1) : word)) throw new Error(`--spell takes a whole word or the front of a compound, not "${word}".`);
        return [front ? new RegExp(`\\b${word}(?=\\p{L})`, 'gu') : new RegExp(`\\b${word}\\b`, 'g'), p.slice(at + 1)];
    });
}

export const sha = (s) => createHash('sha1').update(s, 'utf8').digest('hex').slice(0, 12);

/**
 * TWO CHECKSUMS, ANSWERING DIFFERENT QUESTIONS.
 *
 * `sha` is taken over the text as WRITTEN, and it is the file name: the browser
 * hashes the sentence it is about to show and asks for that file (see fileFor
 * below). `spk` is taken over the text as SENT, after spokenForm() - and it is
 * the only thing that can notice a change to the rules themselves. Add a
 * respelling and the written line is untouched, so `sha` is untouched, so the
 * ledger calls the piece finished and the provider is never asked again: the
 * file on disk goes on saying the old thing at 0 errors and 0 warnings.
 *
 * This was a single TRANSFORM number in the manifest before, bumped by hand
 * whenever the rules changed. It could only ever say "all of it is stale", and
 * - the half that mattered - make-audio.mjs never read it at all, so bumping it
 * marked 4,663 pieces changed in one report and re-rendered none of them. A
 * checksum per piece is exact in both directions: the Rack rule touches 109
 * German pieces and leaves the other 4,554 alone.
 */

/**
 * The audio file a piece is filed under: the checksum of the text it says.
 *
 * Content-addressed on purpose, and the reason is a runtime one. The player's
 * browser has the sentence on screen and has to find the file that speaks it.
 * Naming the file after its KEY means shipping a key-to-file index of 4651
 * entries, or threading the key down from every place that fills the terminal
 * - and a threading mistake there does not fall silent, it plays the
 * NEIGHBOURING option's result. Naming it after the text means the browser
 * hashes what it is about to show and asks for that.
 *
 * Which also closes drift at the one place it can still bite. `lint:voice`
 * holds the manifest against the trees and is a gate, so edited prose with
 * stale audio cannot ship - but if it ever did, a content-addressed name finds
 * nothing and the narrator says nothing, instead of confidently reading the
 * sentence that used to be there.
 *
 * Which key a file belongs to is a question the manifest answers; it is the
 * map, and it is in the repository.
 */
export const fileFor = (entry) => entry.sha;

/**
 * The pieces still to do that say word for word what the German tree says.
 * Both trees carry the same ids and, until a block is translated, the same
 * German prose (rebuilding and translating are separate, CLAUDE.md) - so a
 * run of the other language in between buys German audio for its folder, at
 * 0 errors and 0 warnings. The radio's hundred spots stood like that in the
 * English tree while 7.2 waited for its translation - 5,000 credits of German.
 * `german` is the German MANIFEST's entries; a piece of a key on `allowed`
 * (as --key takes it) names a line meant to read the same in both trees, like
 * the recruiter who speaks English in the German tree as well.
 */
export function untranslatedPieces(todo, german, allowed = []) {
    const sha = new Map(german.map(e => [e.key, e.sha]));
    return todo.filter(e => sha.get(e.key) === e.sha && !allowed.some(k => e.key.includes(k)));
}

/**
 * ONE TEXT, ONE FILE, ONE CALL.
 *
 * The file is named after the text, so identical prose under several keys is
 * one recording - but the generation run worked through KEYS, and sent the
 * same sentence once for each of them. The mail pool made that expensive: its
 * delete line stands 128 times a language, which was 127 calls for a file that
 * already existed. This splits pieces still to do into the calls worth making
 * and the twins that only need booking once their first has been rendered.
 *
 * Same text means the same written AND sent form: `sha` names the file, `spk`
 * says what went to the provider, and a twin must agree on both.
 */
export function oneCallPerText(pieces) {
    const first = new Map();
    const calls = [];
    const twins = [];
    for (const e of pieces) {
        const id = `${e.sha}|${e.spk}`;
        const lead = first.get(id);
        if (lead) { twins.push([e, lead]); continue; }
        first.set(id, e);
        calls.push(e);
    }
    return { calls, twins };
}

/**
 * Every spoken piece of one language tree, with its key, its source string and
 * the form that goes to the provider.
 *
 * The key is the path from the pool, with the nearest enclosing id standing in
 * for wherever that object sits in its array. An event that moves within its
 * file keeps its files; only a rewrite of the prose invalidates them, which is
 * what the checksum is for. Pools shaped as objects (`special`) fall back to
 * their property names, so no pool needs a case of its own.
 *
 * Throws rather than returns on a broken tree: both callers would exit anyway,
 * and a half-collected tree silently buys the wrong audio.
 */
export async function collectEntries(lang) {
    if (lang !== 'de' && lang !== 'en') throw new Error(`Unknown language "${lang}".`);
    // setLanguage() BEFORE loadCore(), because the deferred pools are cached
    // on DB by NAME and not by language - ensure() returns early on
    // `if (DB[name])`. So a second call for the other language in one process
    // reloaded the core tier, left all eleven terminal pools in the first
    // language, and passed the guard below, because currentLanguage() had
    // moved by then. A loop over both languages then reported 4,625 of 4,663
    // English pieces as drifted: it was holding them against German prose.
    // setLanguage() is the path that drops the cache, and it returns early when
    // the language is already the wanted one - which is why loadCore() still
    // has to follow it for a fresh process.
    await setLanguage(lang);
    await loadCore(lang);
    await ensure(...POOL_NAMES);
    if (currentLanguage() !== lang) {
        throw new Error(`Language "${lang}" could not be loaded - reading "${currentLanguage()}".`);
    }

    const entries = [];
    const unknownTags = new Map();

    function collect(node, pool, prefix, key) {
        if (Array.isArray(node)) { node.forEach((v, i) => collect(v, pool, [...prefix, key], String(i))); return; }
        if (!node || typeof node !== 'object') return;
        if (node.kind === 'phone') return;
        const base = typeof node.id === 'string' ? [pool, node.id] : [...prefix, key];
        for (const [k, v] of Object.entries(node)) {
            if (typeof v === 'string') {
                if (!SPOKEN.has(k) || !v.trim()) continue;
                if (INSTRUCTION.test(v.trim())) continue;
                for (const m of v.match(/<[^>]+>/g) ?? []) {
                    // The data tree is held to <br> alone: the emphasis tags
                    // KNOWN_TAGS also drops are there for the interface
                    // strings, and prose that starts carrying markup is a
                    // thing to notice, not to swallow.
                    if (!/^<br\s*\/?>$/i.test(m)) unknownTags.set(m, (unknownTags.get(m) ?? 0) + 1);
                }
                entries.push({ key: [...base, k].join('/'), src: v });
            } else {
                collect(v, pool, base, k);
            }
        }
    }

    for (const pool of TERMINAL) {
        const v = DB[pool];
        if (!v) throw new Error(`Pool "${pool}" is not loaded.`);
        collect(v, pool, [pool], '');
    }

    const mails = DB[MAIL_POOL];
    if (!Array.isArray(mails) || !mails.length) throw new Error(`Pool "${MAIL_POOL}" is not loaded.`);
    for (const mail of mails) {
        (mail.opts ?? []).forEach((opt, i) => {
            const v = opt?.r;
            if (typeof v !== 'string' || !v.trim() || INSTRUCTION.test(v.trim())) return;
            // Shown as it stands, so a hole in it would be heard as braces.
            if (v.includes('{')) throw new Error(`Mail outcome ${mail.id}/opts/${i}/r carries a placeholder: ${v}`);
            for (const m of v.match(/<[^>]+>/g) ?? []) unknownTags.set(m, (unknownTags.get(m) ?? 0) + 1);
            entries.push({ key: `${MAIL_POOL}/${mail.id}/opts/${i}/r`, src: v });
        });
    }

    for (const path of SPOKEN_LISTS) {
        const list = path.reduce((node, k) => node?.[k], DB);
        if (!Array.isArray(list) || !list.length) {
            throw new Error(`Spoken list ${path.join('.')} is missing or empty in ${lang}.`);
        }
        list.forEach((v, i) => {
            if (typeof v !== 'string' || !v.trim()) {
                throw new Error(`Spoken list ${path.join('.')} holds a non-sentence at ${i}.`);
            }
            if (v.includes('{')) throw new Error(`Spoken list ${path.join('.')}/${i} carries a placeholder: ${v}`);
            entries.push({ key: [...path, String(i)].join('/'), src: v });
        });
    }

    const chapters = CHRONICLE.reduce((node, k) => node?.[k], DB);
    if (!Array.isArray(chapters) || !chapters.length) {
        throw new Error(`The chronicle's chapters are missing or empty in ${lang}.`);
    }
    chapters.forEach((chapter, i) => {
        const v = chapterNarration(chapter);
        if (!v || !v.trim()) throw new Error(`Chronicle chapter ${i} has nothing to read.`);
        if (v.includes('{')) throw new Error(`Chronicle chapter ${i} carries a placeholder.`);
        // The book is emphasis through and through; anything past what
        // spokenForm() drops would be read out as a tag.
        for (const m of v.match(/<[^>]+>/g) ?? []) {
            if (!new RegExp(`^${KNOWN_TAGS.source}$`, 'i').test(m)) unknownTags.set(m, (unknownTags.get(m) ?? 0) + 1);
        }
        entries.push({ key: [...CHRONICLE, String(i)].join('/'), src: v });
    });

    const favours = favourLines(DB[FAVOUR_POOL] ?? {});
    if (!favours.length) throw new Error(`Pool "${FAVOUR_POOL}" is not loaded.`);
    for (const [key, v] of favours) {
        if (!v.trim() || /[{<]/.test(v)) throw new Error(`${key} cannot be read: ${v}`);
        entries.push({ key, src: v });
    }

    if (!DB[TALK_POOL]) throw new Error(`Pool "${TALK_POOL}" is not loaded.`);
    for (const [key, v] of talkPieces(DB[TALK_POOL])) {
        if (!v?.trim() || /[{<]/.test(v)) throw new Error(`${key} cannot be read: ${v}`);
        entries.push({ key, src: v });
    }

    // The named interface strings, under a prefix of their own so they can
    // never collide with a pool.
    const dict = DICTS[lang];
    for (const key of SPOKEN_KEYS) {
        const v = dict[key];
        if (typeof v !== 'string' || !v.trim()) {
            throw new Error(`Spoken interface key "${key}" is missing from ${lang}.js.`);
        }
        // A PLACEHOLDER CANNOT BE SPOKEN. tf() fills {name} at the moment of
        // display; a recording is made months earlier and would say the braces
        // out loud, in every game, for ever. There is no half-measure here -
        // either the sentence is fixed or it does not get a voice.
        if (v.includes('{')) {
            throw new Error(`Spoken interface key "${key}" carries a placeholder: ${v}`);
        }
        for (const m of v.match(/<[^>]+>/g) ?? []) {
            if (!KNOWN_TAGS.test(m)) unknownTags.set(m, (unknownTags.get(m) ?? 0) + 1);
            KNOWN_TAGS.lastIndex = 0;      // /g keeps state between tests
        }
        entries.push({ key: `i18n/${key}`, src: v });
    }

    seal(entries, lang);
    return { entries, unknownTags };
}

/**
 * Gives every piece its spoken form, both checksums and its length, and
 * refuses a duplicate key or a checksum shared by two different texts. One
 * function for both sets, so a spot and a scene are filed by the same rule.
 */
function seal(entries, lang, set = 'narrator') {
    const seen = new Set();
    const byHash = new Map();
    for (const e of entries) {
        if (seen.has(e.key)) throw new Error(`Duplicate key: ${e.key}`);
        seen.add(e.key);
        e.spoken = spokenForm(e.src, lang, set);
        e.sha = sha(e.src);
        e.spk = sha(e.spoken);
        e.chars = e.spoken.length;
        // Two pieces of identical text share one file, which is right - they
        // say the same thing. Two DIFFERENT texts under one checksum would
        // not: the file name is how the browser finds the line (see fileFor),
        // so one of them would be spoken in the other's words. 48 bits over
        // 4651 pieces makes that a 1-in-26-million accident; it is checked
        // because the failure is silent and the check costs a Map.
        const clash = byHash.get(e.sha);
        if (clash !== undefined && clash !== e.src) {
            throw new Error(`Checksum collision on ${e.sha}: "${clash}" and "${e.src}"`);
        }
        byHash.set(e.sha, e.src);
    }
}

/**
 * GlobalCorp FM (7.2): the radio's spots, as pieces of their own set.
 *
 * Not part of collectEntries(), and the separation is the point. The spots
 * have a voice of their own, so they go to the provider under another voice
 * id, into another folder (audio/fm/<lang>/), with a manifest and a ledger
 * of their own - see VOICE_SETS. Collected with the narrator's pieces they
 * would be bought in the narrator's voice; filed in his folder, a spot that
 * shared a sentence with a scene would play the scene's recording.
 *
 * The same spelling rules apply (SPOKEN_AS): the presenter says Räck and
 * Halgerd the way the narrator does - unless the set has a rule of its own
 * for the word (SPOKEN_AS_SET).
 */
export const FM_POOL = 'radio';

export async function collectRadio(lang) {
    if (lang !== 'de' && lang !== 'en') throw new Error(`Unknown language "${lang}".`);
    await setLanguage(lang);
    await loadCore(lang);
    await ensure(FM_POOL);
    if (currentLanguage() !== lang) {
        throw new Error(`Language "${lang}" could not be loaded - reading "${currentLanguage()}".`);
    }
    const spots = DB[FM_POOL];
    if (!Array.isArray(spots) || !spots.length) throw new Error(`Pool "${FM_POOL}" is not loaded.`);

    const entries = [];
    const unknownTags = new Map();
    for (const spot of spots) {
        const v = spot?.text;
        if (typeof spot?.id !== 'string' || typeof v !== 'string' || !v.trim()) {
            throw new Error(`Spot ${spot?.id ?? '?'} has no id or nothing to say.`);
        }
        if (v.includes('{')) throw new Error(`Spot ${spot.id} carries a placeholder: ${v}`);
        for (const m of v.match(/<[^>]+>/g) ?? []) unknownTags.set(m, (unknownTags.get(m) ?? 0) + 1);
        // The kind travels along: it decides which of the station's voices
        // reads the spot (speakerFor). The manifest does not record it.
        entries.push({ key: `${FM_POOL}/${spot.id}/text`, src: v, kind: spot.kind });
    }
    seal(entries, lang, 'fm');
    return { entries, unknownTags };
}

/**
 * Who reads a piece: a run file names one voice at its top, and the radio's
 * may add more under `byKind`, each with the kinds of spot it reads -
 *
 *   "voiceId": "<host>", "voiceName": "...", "voiceSettings": {...},
 *   "byKind": [ { "kinds": ["ad", "notice"], "voiceId": "<ads>",
 *                 "voiceName": "...", "voiceSettings": null } ]
 *
 * Returns the block itself, not a copy, so make-audio can pin a voice's
 * settings where they belong. A piece without a kind (every narrator piece)
 * gets the voice at the top.
 *
 * One recording per TEXT (fileFor): two spots that said the same words in
 * two voices would share one file, so lint-data refuses a repeated spot text.
 */
export function speakerFor(cfg, kind) {
    if (kind === undefined) return cfg;
    return (cfg.byKind ?? []).find(b => Array.isArray(b.kinds) && b.kinds.includes(kind)) ?? cfg;
}

/**
 * The two sets of recordings, and where each one lives. make-voice and
 * make-audio take `--set=<name>` and read everything from here, so the
 * folder the browser asks (engine_voice, engine_radio) and the folder the
 * render writes cannot drift apart without this table changing.
 *
 *   manifest  the contract lint:voice holds against the tree
 *   config    voice, model and pinned settings for the render
 *   out       the opus files - staged in public/, built into docs/
 *   master    the provider's MP3s and the ledger
 */
export const VOICE_SETS = {
    narrator: {
        label: 'Voice manifest',
        collect: collectEntries,
        manifest: (lang) => `voice/manifest.${lang}.json`,
        config:   (lang) => `voice/run.${lang}.json`,
        out:      (lang) => `public/audio/${lang}`,
        master:   (lang) => `voice/master/${lang}`,
    },
    fm: {
        label: 'GlobalCorp FM manifest',
        collect: collectRadio,
        manifest: (lang) => `voice/manifest.fm.${lang}.json`,
        config:   (lang) => `voice/run.fm.${lang}.json`,
        out:      (lang) => `public/audio/fm/${lang}`,
        master:   (lang) => `voice/master/fm/${lang}`,
    },
};

/** The set a tool was asked for with --set=, or a stop that names the choices. */
export function voiceSet(name = 'narrator') {
    const set = VOICE_SETS[name];
    if (!set) throw new Error(`Unknown set "${name}". Known: ${Object.keys(VOICE_SETS).join(', ')}.`);
    return set;
}
