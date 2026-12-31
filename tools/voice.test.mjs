// The narration (6.4): how a sentence on screen finds the file that speaks it.
//
// Worth its own suite because every link in that chain fails silently. A
// checksum computed one way in Node and another way in the browser does not
// throw - the narrator simply never says anything, in the shipped game only.
// A window that forgets to hush reads a result out over the noticeboard. And a
// `CMD:` instruction collected as prose is a file that was paid for and says
// "C M D colon OPEN underscore BOARD" out loud.
//
// Run: node --conditions browser --import ./tools/register.mjs tools/voice.test.mjs [--lang=en]
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const flag = (n, d) => { const h = args.find(a => a.startsWith(`--${n}=`)); return h ? h.slice(n.length + 3) : d; };
const LANG = flag('lang', 'de');

const { sha1Hex, voiceHash } = await import('../src/engine/sha1.js');
const { collectEntries, collectRadio, TERMINAL, MAIL_POOL, FAVOUR_POOL, TALK_POOL, SPOKEN_KEYS, SPOKEN_LISTS, CHRONICLE, fileFor, spokenForm, trialSpelling, oneCallPerText } = await import('./voice-text.mjs');

let passed = 0;
const ok = async (name, fn) => {
    try {
        await fn();
        console.log('  ✓ ' + name);
        passed++;
    } catch (err) {
        console.log('  ✗ ' + name);
        throw err;
    }
};

console.log(`\nNarration (${LANG})`);

const { entries } = await collectEntries(LANG);
const src = (f) => readFileSync(`${ROOT}src/${f}`, 'utf8');

// The same file with its comments taken out. Needed for one question only -
// whether a key is really PASSED somewhere - and the probe is what found it:
// every voiced key also stands in an `i18n-uses:` line a few rows above its
// call site, so searching the raw source answers yes for a key whose call has
// been deleted. A declaration that a key is used is not a use of it.
const code = (f) => src(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

// The same for a component, which has HTML comments on top of the other two.
// Needed for the same reason and found the same way: the header's own comment
// says it deliberately does NOT ask `narrationEnabled`, and a search of the
// raw file reads that as asking it.
const markup = (f) => readFileSync(`${ROOT}src/${f}`, 'utf8')
    .replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

// --- 1. The two implementations of the file name ----------------------------
//
// The whole scheme rests on this: Node names the file, the browser asks for it.
// Checked over every piece rather than over a handful of vectors, because the
// inputs are what they are - umlauts, quotation marks, 1,800-character scenes,
// and the block boundary that only a particular length walks into.
await ok(`sha1 agrees with node:crypto over all ${entries.length} pieces`, () => {
    const wrong = [];
    for (const e of entries) {
        const theirs = createHash('sha1').update(e.src, 'utf8').digest('hex');
        if (sha1Hex(e.src) !== theirs) wrong.push(e.key);
    }
    assert.deepEqual(wrong.slice(0, 5), [], 'the browser digest differs from the platform one');
});

await ok('the manifest files a piece under the hash the browser computes', () => {
    const manifest = JSON.parse(readFileSync(`${ROOT}voice/manifest.${LANG}.json`, 'utf8'));
    const by = new Map(manifest.entries.map(e => [e.key, e.sha]));
    const wrong = [];
    for (const e of entries) {
        if (by.get(e.key) !== voiceHash(e.src)) wrong.push(e.key);
        if (fileFor(e) !== voiceHash(e.src)) wrong.push(`${e.key} (fileFor)`);
    }
    assert.equal(by.size, entries.length, 'the manifest and the tree hold different pieces');
    assert.deepEqual(wrong.slice(0, 5), [], 'a file name the browser could not ask for');
});

// --- 2. A door is not a sentence --------------------------------------------
//
// Self-adjusting on purpose: it reads the doors out of the engine the way
// lint-data does, so a fourth one is covered the day it is handled.
await ok('no CMD: instruction is collected as prose', () => {
    const handled = [...src('engine/engine_events.js').matchAll(/res === "(CMD:[A-Z_]+)"/g)].map(m => m[1]);
    assert.ok(handled.length >= 3, `expected the handled doors, found ${handled.length}`);
    const spoken = entries.filter(e => /^CMD:/.test(e.src.trim()));
    assert.deepEqual(spoken.map(e => e.key), [], 'an instruction would be read out loud');
});

// --- 3. The windows that have to hush the voice -----------------------------
//
// Held against the SAME list windowOverTerminal() filters on, in both
// directions: narrate() refuses to start behind a window, and a window opening
// has to stop one already running. The id-driven ones go through showOverlay,
// which is one call for all of them. The three that open on a state flag are
// invisible to that call and are named here by hand - the same corner CLAUDE.md
// marks for the Escape list.
await ok('a window over the terminal silences the narrator', () => {
    const ui = src('engine/engine_ui.js');

    // The one call that covers every id on the list.
    assert.match(ui, /if \(!wasOpen && WINDOWS_OVER_TERMINAL\.includes\(el\.id\)\) this\.hushNarration\(\);/,
        'showOverlay does not hush the narrator');

    // The state-flag windows, each beside the line that opens it.
    const flags = ui.match(/if \(s\.(\w+) \|\| s\.(\w+) \|\| s\.(\w+)\) return true;/);
    assert.ok(flags, 'windowOverTerminal() no longer reads three state flags - update this test');
    const all = src('engine/engine_ui.js') + src('engine/engine_vending.js') + src('engine/engine_portal.js');
    for (const f of flags.slice(1)) {
        assert.match(all, new RegExp(`hushNarration\\(\\);\\s*\\n\\s*this\\.state\\.${f} = true;`),
            `${f} opens a window without hushing the narrator`);
    }

    // And narrate() refuses to start behind one.
    assert.match(src('engine/engine_voice.js'), /if \(this\.windowOverTerminal\(\)/,
        'narrate() does not ask whether a window stands over the terminal');
});

// --- 4. What the terminal hands the narrator --------------------------------
await ok('every terminal screen decides what it speaks', () => {
    const ui = src('engine/engine_ui.js');
    assert.match(ui, /this\.narrate\(extra\?\.speak \?\? null, extra\?\.kind \?\? \(extra\?\.mode === 'morning' \? 'morning' : 'events'\)\);/,
        '_setTerminal no longer drives the narrator, or no longer says which kind of text it hands over');
    // An emergency is its own kind: its clock waits while it is read
    // (engine_events.triggerBossFight), and a player can switch it off.
    assert.match(ui, /kind: type === 'boss' \? 'emergencies' : 'events'/, 'an emergency is read as an ordinary scene again');
    // An event speaks its own text; a result is handed the sentence separately,
    // because what it stores is a recipe.
    assert.match(ui, /mode: 'event',[\s\S]{0,400}?speak: text/, 'an event does not hand over its text');
    assert.match(ui, /mode: 'result',[\s\S]{0,400}?speak, \.\.\.\(excuse \? \{ kind: 'excuses' \} : talk \? \{ kind: 'talk' \} : \{\}\)\n/, 'a result does not hand over its sentence, or an excuse or the talk is read as an ordinary scene');
    // The morning mood is collected (TERMINAL holds `moods`), so it has to be
    // handed over too - or 118 recordings a language are bought and never
    // played, at 0 errors and 0 warnings.
    assert.ok(TERMINAL.includes('moods'), 'the morning moods are no longer collected');
    assert.match(ui, /mode: 'morning',[\s\S]{0,120}?speak: text/, 'the morning does not hand over its text');
});

// --- 5. Nothing is voiced that the terminal never shows ---------------------
//
// The letters, the phone, the intranet, the board and the books are read at
// the player's own pace and are deliberately not recorded. A pool wandering
// into the voiced list would be 15 hours of speech growing by however much it
// holds, bought before anyone noticed. The one exception is named: what came
// of an answered mail (7.1), its outcome and nothing else of it.
await ok('only the terminal pools, the mail outcomes and the named keys are collected', () => {
    const dupes = TERMINAL.filter((p, i) => TERMINAL.indexOf(p) !== i);
    assert.deepEqual(dupes, [], 'a pool is listed twice and would be collected twice');
    assert.ok(!TERMINAL.includes(MAIL_POOL), 'the mail pool is walked like a terminal pool - its letters would be bought');
    // `i18n` is the one prefix that is not a pool: the named interface strings
    // of section 6, each one listed by hand. A named list may live in a pool
    // the terminal never shows - the excuses (7.1) - and then that list is
    // all that is taken from it.
    const listed = [...SPOKEN_LISTS, CHRONICLE].map(path => path.join('/'));
    const allowed = [...TERMINAL, MAIL_POOL, FAVOUR_POOL, TALK_POOL, 'i18n'];
    const stray = [...new Set(entries
        .filter(e => !listed.some(l => e.key.startsWith(`${l}/`)))
        .map(e => e.key.split('/')[0]))].filter(p => !allowed.includes(p));
    assert.deepEqual(stray, [], 'a piece was collected from a pool the terminal never shows');

    // Of a mail, the outcome alone: the sender, the subject and the body are
    // a character writing, emoji and all.
    const mails = entries.filter(e => e.key.startsWith(`${MAIL_POOL}/`));
    const odd = mails.filter(e => !/^emails\/[^/]+\/opts\/\d+\/r$/.test(e.key)).map(e => e.key);
    assert.deepEqual(odd, [], 'something other than an outcome was collected from a mail');
    assert.ok(mails.length > 0, 'no mail outcome is collected - the window would read nothing');

    // Of a favour what its card says, and nothing of Egon's own: his lines go
    // to the log and name the item. What is read is held against the engine
    // in the week suite, line by line.
    const fav = entries.filter(e => e.key.startsWith(`${FAVOUR_POOL}/`));
    const wrong = fav.filter(e => e.key.startsWith('favours/egon/use') || !/^favours\/[a-z]+\/(use\/\d+\/(text|hook|free|r|duo\/[a-z]+)|bill\/\d+\/r?0?(text)?|peace\/\d+)$/.test(e.key)).map(e => e.key);
    assert.deepEqual(wrong, [], 'something nobody reads out was collected from the favours');
    assert.ok(fav.length > 90, `expected both versions of all seven, found ${fav.length} pieces`);

    // Of the development talk what Dr. Wichtig says and the line after it:
    // never his notes, a title or a target. The talk suite holds what is read
    // against these pieces, sheet by sheet.
    const talk = entries.filter(e => e.key.startsWith(`${TALK_POOL}/`));
    const noted = talk.filter(e => !/^talk\/(first|(open|aims|pay|after)\/\d+|(back|praise|verdicts)\/\w+\/\d+|cases\/\w+\/ask)$/.test(e.key)).map(e => e.key);
    assert.deepEqual(noted, [], 'something nobody reads out was collected from the talk');
    assert.ok(talk.length > 150, `expected all he says, found ${talk.length} pieces`);
});

// --- 5b. One text, one call ---------------------------------------------------
//
// The file is named after the text, but the run worked through keys and sent
// the mail pool's delete line 128 times a language for one file.
await ok('the generation run pays once for a text that stands under several keys', () => {
    const mails = entries.filter(e => e.key.startsWith(`${MAIL_POOL}/`));
    const { calls, twins } = oneCallPerText(mails);
    assert.equal(calls.length, new Set(mails.map(e => e.sha)).size, 'a text is still sent more than once');
    assert.equal(calls.length + twins.length, mails.length, 'a piece was dropped instead of booked');
    for (const [twin, lead] of twins) assert.equal(twin.src, lead.src, 'a twin was booked under a different text');
    // Twins agree on what is SENT too: a respelling that reaches one key and
    // not another is two recordings, not one.
    const a = { key: 'a', sha: 'x', spk: 'p' }, b = { key: 'b', sha: 'x', spk: 'q' };
    assert.equal(oneCallPerText([a, b]).calls.length, 2, 'two spoken forms were booked as one recording');

    const run = readFileSync(`${ROOT}tools/make-audio.mjs`, 'utf8');
    assert.match(run, /const \{ calls, twins \} = oneCallPerText\(todo\);/, 'the generation run sends every key again');
    assert.match(run, /catch \(err\) \{\s*bookTwins\(\);\s*saveLedger\(\);/,
        'an aborted run forgets the twins of what it finished');
    assert.match(run, /const booked = bookTwins\(\);\s*saveLedger\(\);/, 'a finished run never books its twins');
});

// --- 6. The named interface strings -----------------------------------------
//
// The dictionary is NOT collected wholesale - see voice-text.mjs. Sixteen keys
// are named by hand, which buys a list that can go out of step in both
// directions: a key renamed in the dictionary, or a key recorded and then never
// spoken by anything. Both are silent faults - a recording nobody plays, or a
// window that was meant to talk and does not.
await ok(`the ${SPOKEN_KEYS.length} named interface keys are recorded and reachable`, () => {
    const dupes = SPOKEN_KEYS.filter((k, i) => SPOKEN_KEYS.indexOf(k) !== i);
    assert.deepEqual(dupes, [], 'a key is listed twice');

    // Collected, every one of them. A key missing from the dictionary already
    // throws in collectEntries; this is the other half - that what it
    // collected is what the list asks for.
    const got = entries.filter(e => e.key.startsWith('i18n/')).map(e => e.key.slice(5));
    assert.deepEqual(got.sort(), [...SPOKEN_KEYS].sort(), 'the collected keys are not the listed ones');

    // And each one still stands in the source. This is the weaker half and
    // worth saying so: it proves the key has not been RENAMED out from under
    // the list, not that anything speaks it - the probe was clear about that,
    // because `tutorial.ask.text` is also the mark dressAskModal() writes and
    // the step keys are what the bubble DISPLAYS. The wiring is the check
    // below. Comments do not count: every voiced key also stands in an
    // `i18n-uses:` line, so the raw source answers yes for a dead call.
    const live = code('engine/engine_voice.js') + code('engine/engine_events.js')
               + code('tutorial.js') + code('engine/engine_ui.js') + code('engine/engine_core.js') + code('engine/engine_favours.js');
    const orphans = SPOKEN_KEYS.filter(k => !live.includes(`'${k}'`));
    assert.deepEqual(orphans, [], 'recorded under a name the code no longer uses');

    // The other direction: a window that speaks a fixed key the list does not
    // name speaks a sentence nobody recorded. Rewriting the manifest does not
    // notice - it collects what the list says - so the window is silent at
    // 0 errors and 0 warnings. Literal keys only; the tutorial's computed
    // ones are held by the wiring check below.
    const unrecorded = [...live.matchAll(/narrateWindow\(t\('([^']+)'\)/g)].map(m => m[1])
        .filter(k => !SPOKEN_KEYS.includes(k));
    assert.deepEqual(unrecorded, [], 'a window speaks a key that is never recorded');
});

// The wiring, one assertion per voice. Five call sites carry the first sixteen
// keys (the end screen's seven are held in 8e),
// and each of them is a place where deleting one line costs a recording its
// only way to be heard - at 0 errors and 0 warnings, because a window that
// stays quiet looks exactly like a window with nothing recorded.
await ok('H.A.L.G.E.R.D. and the lesson have a voice', () => {
    assert.match(code('engine/engine_voice.js'),
        /previewNarration: function[\s\S]{0,200}?narrateWindow\(t\('set\.narration\.sample'\), 'sample'\)/,
        'the settings sample is not spoken');
    assert.match(code('engine/engine_voice.js'),
        /previewNarrationRate: function[\s\S]{0,200}?narrateWindow\(t\('set\.narration\.rateSample'\), 'sample'\)/,
        'the speed sample is not spoken');
    // And each slider plays its own: the speed slider used to play the level's
    // sentence, which says how LOUD.
    assert.match(markup('components/SettingsView.svelte'), /setNarrationRate\(e\.currentTarget\.value\)\}\s*onchange=\{\(\) => engine\.previewNarrationRate\(\)\}/,
        'the speed slider does not play the speed sample');
    assert.match(code('engine/engine_events.js'),
        /firstTimeHint: function[\s\S]{0,900}?this\.narrateWindow\(t\(textKey\)\)/,
        'the two first-time warnings are not spoken');

    const tut = code('tutorial.js');
    assert.match(tut, /narrateWindow\(t\('tutorial\.ask\.text'\)\)/, 'the opening question is not spoken');
    assert.match(tut, /narrateWindow\(t\('tutorial\.done\.text'\)\)/, 'the closing screen is not spoken');
    // The nine bubbles, and only on a change of step: applyStepLogic() runs
    // again whenever one of the tutorial's own windows closes.
    assert.match(tut, /isNewStep[\s\S]{0,600}?if \(isNewStep\) engine\.narrateWindow\(t\(descKey\)\)/,
        'a step bubble either never speaks or speaks again on every window close');
});

// The guard that keeps the list honest in the other direction: a sentence with
// a hole in it cannot be recorded, because the hole is filled at runtime and
// the hash would never match. A placeholder has to be refused rather than
// bought.
await ok('a placeholder cannot be recorded', () => {
    const holes = entries.filter(e => e.key.startsWith('i18n/') && e.src.includes('{'));
    assert.deepEqual(holes.map(e => e.key), [], 'a sentence with a runtime value was collected');
});

// --- 7. Said, not spelled ---------------------------------------------------
//
// Three pieces per language go through the shared rules, all three of them
// H.A.L.G.E.R.D. A provider reading those dots gets a hardware list, and the
// mistake is only audible - the file is there, the hash matches, the checker is
// green.
//
// The station's spots go through the same rules (collectRadio seals them like
// the narrator's pieces), so the word surveys below read both. Up to 7.2.2
// they read the narrator alone: a spot with a new boot form would have gone to
// the provider undecided, and nothing would have said so.
const { entries: radioSpots } = await collectRadio(LANG);
const voiced = [...entries, ...radioSpots];

await ok('the dotted name is sent as a word', () => {
    const dotted = voiced.filter(e => /H\.A\.L\.G\.E\.R\.D\./.test(e.src));
    assert.ok(dotted.length >= 3, `expected the three H.A.L.G.E.R.D. pieces, found ${dotted.length}`);
    for (const e of dotted) {
        assert.ok(!/H\.A\.L/.test(spokenForm(e.src, LANG)), `${e.key} would be spelled out`);
        assert.match(spokenForm(e.src, LANG), /Halgerd/, `${e.key} lost the name altogether`);
    }
    // The screen keeps the dots: the rule belongs to what is SENT, and the
    // hash is taken over what is SHOWN.
    for (const e of dotted) assert.match(e.src, /H\.A\.L\.G\.E\.R\.D\./);
});

// A respelling with a language on it, held in both directions - because both
// directions are silent. Moved to the shared list it would respell the English
// tree, where the word is already read correctly; dropped from the German one
// the pronunciation simply comes back, and only an ear would know.
await ok(`a respelling reaches the ${LANG} tree and only where it belongs`, () => {
    // Case-insensitive on purpose, and only here. The RULE is capital-only,
    // because German capitalises its nouns and the word-form survey found no
    // lowercase one in that tree - a machine line quoting "rack not found"
    // would be the exception, and this is where it would turn up: in German
    // nothing may survive the rules in ANY spelling, so a lowercase arrival
    // fails here and names itself instead of going quietly to the provider.
    const written = voiced.filter(e => /\bracks?\b/i.test(e.src));
    // Over a hundred pieces in each tree carry it. The floor is low enough that
    // ordinary editing does not move it and high enough to catch a set that has
    // collapsed to nothing, which is what a broken rule looks like from here.
    assert.ok(written.length > 20, `expected the Rack pieces, found ${written.length}`);
    for (const e of written) {
        if (LANG === 'de') {
            assert.ok(!/\bracks?\b/i.test(e.spoken), `${e.key} is still sent as a German word`);
            assert.match(e.spoken, /\bRäcks?\b/, `${e.key} lost the word altogether`);
        } else {
            assert.match(e.spoken, /\bracks?\b/i, `${e.key} was respelled in a language that reads it`);
            assert.ok(!/Räck/.test(e.spoken), `${e.key} carries a German respelling`);
        }
        // The screen is untouched either way.
        assert.ok(!/Räck/.test(e.src), `${e.key} has the respelling in its PROSE`);
    }
});

// The two words heard wrong in 7.0. Each held from the tree AND from a few
// written sentences, because the tree alone cannot show the half that matters
// most here: the German words that must NOT be touched. "Boot" is a boat
// before it is a verb, and an office satire will one day put everybody in the
// same one.
await ok(`"booten" is sent as the English verb in German and left alone elsewhere`, () => {
    // Every boot word the German rule leaves alone, by name. A new form - a
    // "gebootet", a "Reboot" in a scene - is not respelled by guesswork: it
    // fails here and somebody decides which kind of word it is. The bare
    // "Boot" is the one the board takes for its strategy retreat
    // (fm_board_offsite), a boat twice over.
    const GERMAN_BOOT = ['U-Boot', 'Boot'];
    const words = (text) => text.match(/[\p{L}-]*boot[\p{L}-]*/giu) ?? [];
    const written = voiced.filter(e => /boot/i.test(e.src));
    if (LANG === 'de') {
        assert.ok(written.length >= 8, `expected the boot pieces, found ${written.length}`);
        for (const e of written) {
            const left = words(e.spoken).filter(w => !GERMAN_BOOT.includes(w.replace(/[^\p{L}]+$/u, '')));
            assert.deepEqual(left, [], `${e.key} still sends a boot word the rule has not been told about`);
        }
        assert.equal(spokenForm('Der Rechner bootet, du bootest ihn, nach dem Booten der Boot-Stick.', 'de'),
            'Der Rechner buhtet, du buhtest ihn, nach dem Buhten der Buht-Stick.');
        for (const boat of ['Wir sitzen alle im selben Boot.', 'Die Boote liegen im Hafen.', 'Ein altes U-Boot.', 'Des Bootes Rumpf.']) {
            assert.equal(spokenForm(boat, 'de'), boat, `a boat was respelled: ${boat}`);
        }
    } else {
        for (const e of written) assert.ok(!/buht/i.test(e.spoken), `${e.key} carries the German respelling`);
        assert.equal(spokenForm('The machine boots. Booting takes ages.', 'en'), 'The machine boots. Booting takes ages.');
    }
});

await ok(`"IT" is sent as the English letters in German and left alone elsewhere`, () => {
    const written = entries.filter(e => /\bIT/.test(e.src));
    const station = radioSpots.filter(e => /\bIT/.test(e.src));
    if (LANG === 'de') {
        // Close to two hundred pieces: the floor catches a rule that has
        // collapsed, not ordinary editing.
        assert.ok(written.length > 150, `expected the IT pieces, found ${written.length}`);
        for (const e of written) {
            // the front of a compound goes as written (18.12.2026)
            assert.ok(!/\bIT(?:ler)?\b(?!-\p{L})/u.test(e.spoken), `${e.key} still sends "IT" as two German letters`);
            // and "IT-Held" came out wrong in every spelling heard (7.0 and
            // 18.12.2026): the line says "Held der IT" instead
            assert.ok(!/\bIT-Held/u.test(e.src), `${e.key} says "IT-Held", which no spelling reads right`);
        }
        // The station's presenters say it right as written and wrong as
        // "Ei-Ti" (heard 17.12.2026), so the station keeps the word.
        assert.ok(station.length > 20, `expected the station's IT spots, found ${station.length}`);
        for (const e of station) {
            assert.ok(/\bIT\b/.test(e.spoken) && !/Ei-Ti/.test(e.spoken), `${e.key} sends the narrator's "Ei-Ti" to the station`);
        }
        assert.equal(spokenForm("Na, Held der IT? Die Schatten-IT der ITler, die IT-Abteilung, IT-Sicherheits-Audit und die IT.", 'de'),
            "Na, Held der Ei-Ti? Die Schatten-Ei-Ti der Ei-Tiler, die IT-Abteilung, IT-Sicherheits-Audit und die Ei-Ti.");
        assert.ok(written.some(e => /\bIT-\p{L}/u.test(e.spoken)), 'no compound sent as written - the front rule has collapsed');
        // Capitals inside a word are not the abbreviation.
        for (const caps of ['MITTAG', 'BITTE', 'FIT', 'KRITISCH', 'ROOTKIT', 'ITEMS']) {
            assert.equal(spokenForm(caps, 'de'), caps, `${caps} was respelled`);
        }
    } else {
        for (const e of [...written, ...station]) assert.ok(!/Ei-Ti/.test(e.spoken), `${e.key} carries the German respelling`);
        assert.equal(spokenForm('Ask IT. The IT department.', 'en'), 'Ask IT. The IT department.');
    }
    for (const e of [...written, ...station]) assert.ok(!/Ei-Ti/.test(e.src), `${e.key} has the respelling in its PROSE`);
});

await ok('a voice set\'s own spelling takes the place of the language\'s, for that set alone', () => {
    // GlobalCorp FM's presenters read "Ei-Ti" wrongly (16.12.2026): a set may
    // spell a word its own way, and a trial tries candidates before one is set.
    const line = LANG === 'de' ? 'Die IT-Abteilung, die IT, MITTAG und das Rack.' : 'The IT department and the rack.';
    const narrator = spokenForm(line, LANG);
    assert.match(spokenForm(line, LANG, 'narrator', trialSpelling('IT:IT')), /\bIT\b/, 'a candidate as written was respelled all the same');
    assert.equal(spokenForm(line, LANG, 'fm', trialSpelling('IT:Ai-Ti')), narrator.replace(/Ei-Ti/g, 'Ai-Ti').replace(/\bIT\b/g, 'Ai-Ti'));
    assert.match(spokenForm(line, LANG, 'fm', trialSpelling('IT:Ai-Ti')), /MITTAG|rack/, 'the candidate reached into a word');
    if (LANG === 'de') assert.match(spokenForm(line, LANG, 'fm', trialSpelling('IT:IT')), /Räck/, 'the other rules went with it');
    assert.throws(() => spokenForm(line, LANG, 'tv'), /unknown voice set/);
    for (const bad of ['IT', 'IT:', ':x', 'I T:x', 'IT--:x', '-:x']) assert.throws(() => trialSpelling(bad), /--spell/, bad);
    // The front of a compound is a candidate of its own, ending on a space if
    // it likes; the word standing alone keeps the language's rule.
    if (LANG === 'de') {
        assert.equal(spokenForm('Das IT-Audit, die IT, Schatten-IT.', 'de', 'narrator', trialSpelling('IT-:Ei-Ti ')), 'Das Ei-Ti Audit, die Ei-Ti, Schatten-Ei-Ti.');
        assert.equal(spokenForm('Das IT-Audit.', 'de', 'narrator', trialSpelling('IT-:EiTi-')), 'Das EiTi-Audit.');
        // and a candidate as written stays as written: the word's rule comes
        // after it and must not take "IT-" back (18.12.2026)
        assert.equal(spokenForm('Das IT-Audit, die IT, Schatten-IT.', 'de', 'narrator', trialSpelling('IT-:IT-')), 'Das IT-Audit, die Ei-Ti, Schatten-Ei-Ti.');
    }
});

await ok('a candidate spelling is for a trial only, and each one hears itself', async () => {
    const { spawnSync } = await import('node:child_process');
    const env = { ...process.env }; delete env.ELEVENLABS_API_KEY;
    const run = (...a) => spawnSync(process.execPath, ['tools/make-audio.mjs', '--set=fm', `--lang=${LANG}`, '--dry-run', ...a], { cwd: ROOT, env, encoding: 'utf8' });
    const real = run('--spell=IT:IT');
    assert.notEqual(real.status, 0, 'the real run took a candidate');
    assert.match(real.stderr, /--spell is for a trial/);
    const outOf = r => r.stdout.match(/out\s+(\S+)/)?.[1];
    const a = run('--trial=probe', '--key=fm_alert_boss_asks', '--spell=IT:IT'), b = run('--trial=probe', '--key=fm_alert_boss_asks', '--spell=IT:Ai-Ti');
    assert.equal(a.status, 0, a.stderr); assert.equal(b.status, 0, b.stderr);
    assert.notEqual(outOf(a), outOf(b), 'two candidates write into one folder');
    assert.ok(outOf(a).startsWith('voice/trial/probe/'), outOf(a));
});

await ok('a break is sent as a space and emphasis as nothing', () => {
    // Every tag was a space until the chronicle (7.1), and the chronicle sets
    // its quoted names in <strong> right before the full stop - so the voice
    // was sent `"Selbstzweck" .` with a pause in front of the stop.
    assert.equal(spokenForm('Bis <b>16:30</b>, dann<br>Feierabend.', LANG), 'Bis 16:30, dann Feierabend.');
    const marked = entries.filter(e => /<(?:b|i|em|strong)>/i.test(e.src));
    assert.ok(marked.length >= 5, `expected the chapters and the tutorial steps, found ${marked.length}`);
    for (const e of marked) assert.ok(!/\s[,.;:!?]/.test(e.spoken), `${e.key} sends a space in front of a stop`);
});

// --- 7b. The checksum over what is SENT -------------------------------------
//
// The file name is the hash of the text as WRITTEN, which is right for the
// browser and blind to exactly one thing: a change to the rules above. Nothing
// in the prose moves, so nothing in the file name moves, so the ledger calls
// every affected piece finished and the provider is never asked again. A
// checksum over the spoken form is the only record that can tell - see the note
// in voice-text.mjs, and the TRANSFORM number that preceded it and was read by
// nothing.
await ok('the manifest records what is sent, not only what is shown', () => {
    const manifest = JSON.parse(readFileSync(`${ROOT}voice/manifest.${LANG}.json`, 'utf8'));
    const by = new Map(manifest.entries.map(e => [e.key, e]));
    const wrong = [];
    for (const e of entries) {
        if (by.get(e.key)?.spk !== createHash('sha1').update(spokenForm(e.src, LANG), 'utf8')
                                        .digest('hex').slice(0, 12)) wrong.push(e.key);
    }
    assert.deepEqual(wrong.slice(0, 5), [], 'the manifest cannot see a change to the spoken form');

    // And the two tools that have to act on it. The generation run compares the
    // ledger against this value and writes it back; without either half a
    // respelling is committed, gated green and never spoken.
    const audio = readFileSync(`${ROOT}tools/make-audio.mjs`, 'utf8');
    assert.match(audio, /r\.spk === undefined \|\| r\.spk === e\.spk/, 'the run does not compare the spoken form');
    assert.match(audio, /ledger\[e\.key\] = \{[^}]*spk: e\.spk/, 'the run does not record the spoken form');
});

// --- 8. The mail interrupts, and hands the line back ------------------------
//
// The one window that does not end the line it covers. Both halves have to be
// there or the behaviour is worse than not having it: a pause with no resume is
// a scene that stops dead, and a resume with no pause is nothing at all.
await ok('a mail pauses the narrator and gives the line back', () => {
    const ui = src('engine/engine_ui.js');
    assert.match(ui, /const INTERRUPTS_TERMINAL = \[[^\]]*'email-modal'[^\]]*\]/,
        'the mail is not on the interrupting list');
    assert.match(ui, /if \(this\.interruptsTerminal\(el\)\) \{\s*if \(!wasOpen\) \{\s*\(this\._interruptions \?\?= new Set\(\)\)\.add\(el\.id\);\s*this\.pauseNarration\(\);/,
        'showOverlay does not pause for an interrupting window, or does not book it');
    assert.match(ui, /if \(this\._interruptions\?\.delete\(el\.id\)\) this\.resumeNarration\(\);/,
        'hideOverlay never gives the line back');

    // The notices on modal-overlay interrupt too, the end of the day and the
    // night do not - decided at OPENING, because dismissModal() empties
    // state.modal before the box disappears and a question asked at closing
    // would be about a box that is gone.
    assert.match(ui, /interruptsTerminal: function\(el\) \{[\s\S]{0,260}?return !!m\?\.open && !m\.isEnd && !m\.isNight;/,
        'a notice is not told apart from the end of the day');
    assert.match(ui, /\} else if \(el\.id === 'modal-overlay'\) \{[\s\S]{0,200}?this\._interruptions\?\.delete\(el\.id\);\s*this\.hushNarration\(\);/,
        'the end of the day or the night does not end the line');

    const voice = src('engine/engine_voice.js');
    // currentTime is what separates the two: hushNarration rewinds, pause does
    // not. A pause that rewound would restart the scene from its first word.
    assert.match(voice, /pauseNarration: function[\s\S]{0,300}?el\.pause\(\);/, 'pauseNarration does not pause');
    assert.ok(!/pauseNarration: function[\s\S]{0,300}?currentTime/.test(voice),
        'pauseNarration rewinds, so resuming would start the line over');
    // And a hush has to clear the flag, or the next mail would resume a line
    // that was already thrown away.
    assert.match(voice, /hushNarration: function[\s\S]{0,300}?this\.interrupted = false;/,
        'a hushed line could still be resumed');
    // The resume asks the same questions narrate() does, so a window opened
    // on top of the mail keeps the silence.
    assert.match(voice, /resumeNarration: function[\s\S]{0,600}?windowOverTerminal\(\)/,
        'resumeNarration speaks behind a window');

    // A screen that arrives behind an uninvited window is held, not spoken -
    // the notices open inside the same click, before the result is set.
    assert.match(code('engine/engine_voice.js'),
        /if \(this\._interruptions\?\.size \|\| this\.state\.isEmailOpen\) \{\s*this\.heldLine = text \|\| null;/,
        'a result is read out behind the written warning again');
});

// --- 8a. An answered mail reads what came of it ---------------------------
//
// The window's own text, read over the scene the mail paused rather than
// instead of it - narrateWindow() hushes first, and the scene would be gone.
await ok('an answered mail reads its outcome and gives the scene back', () => {
    const ev = code('engine/engine_events.js');
    const body = (fn) => {
        const start = ev.indexOf(`${fn}: function`);
        assert.ok(start >= 0, `${fn} is gone`);
        return ev.slice(start, ev.indexOf('\n    },', start));
    };
    assert.match(body('resolveEmail'), /this\.narrateOverPause\(opt\.r, 'mails'\)/,
        'the answered mail does not read its outcome, or not as a mail');
    assert.ok(!/narrateWindow\(/.test(body('resolveEmail')), 'the outcome hushes the scene the mail paused');
    assert.match(body('closeEmail'), /this\.giveBackLine\(\);\s*this\.hideOverlay\('email-modal'\);/,
        'closing the mail does not give the scene back before the resume');
    assert.match(body('relocaliseMail'), /this\.narrateOverPause\(r, 'mails'\)/,
        'a language switch leaves the answered mail silent');

    // A hush owes nothing, the line put aside included.
    const voice = src('engine/engine_voice.js');
    assert.match(voice, /hushNarration: function[\s\S]{0,500}?this\.stashedLine = null;/,
        'a hushed narrator would still give back a line it put aside');
});

// --- 8a2. The outcomes are fetched while the scene is still being read ------
//
// Over the net a line asked for only when its text appears comes 0.3 to 0.7 s
// behind it. A gate that lets too much through is a download nobody wanted, one
// that lets nothing through is the old delay - and neither shows anywhere else.
await ok('every outcome on screen is fetched ahead, once, and only where it would be read', async () => {
    globalThis.localStorage ??= { getItem: () => null, setItem: () => {} };
    globalThis.window ??= { matchMedia: () => ({ matches: false }) };
    const { voice } = await import('../src/engine/engine_voice.js');
    const { language } = await import('../src/i18n/i18n.svelte.js');
    const { DB } = await import('../src/data.js');
    const asked = [], had = { fetch: globalThis.fetch, location: globalThis.location };
    const on = (over = {}) => ({ ...voice, _ahead: new Set(), state: { narrationEnabled: true, narrationVolume: 0.5, narrationKinds: {} }, kindAllowed: () => true, ...over });
    const at = protocol => Object.defineProperty(globalThis, 'location', { value: { protocol }, configurable: true, writable: true });
    globalThis.fetch = async (url) => { asked.push(url); return { arrayBuffer: async () => {} }; };
    const run = (e, texts, kind) => { asked.length = 0; e.loadAhead(texts, kind); return [...asked]; };
    try {
        at('https:');
        const lines = DB.coffee.find(e => e.opts?.filter(o => o.r).length > 2).opts.map(o => o.r), e = on();
        assert.deepEqual(run(e, [...lines, 'CMD:OPEN_BOARD', undefined, '']), lines.map(r => `audio/${language()}/${voiceHash(r)}.opus`));
        assert.deepEqual(run(e, lines), [], 'asked for twice');
        assert.deepEqual(run(on({ state: { narrationEnabled: false, narrationVolume: 0.5 } }), lines), [], 'with the narrator off');
        assert.deepEqual(run(on({ state: { narrationEnabled: true, narrationVolume: 0 } }), lines), [], 'at volume zero');
        assert.deepEqual(run(on({ kindAllowed: k => k !== 'mails' }), lines, 'mails'), [], 'of a kind that is switched off');
        at('file:');
        assert.deepEqual(run(on(), lines), [], 'in the desktop build');
    } finally {
        globalThis.fetch = had.fetch;
        Object.defineProperty(globalThis, 'location', { value: had.location, configurable: true, writable: true });
    }
    // the very address the line is played from, or it is fetched for nothing
    assert.match(code('engine/engine_voice.js'), /el\.src = this\._fileOf\(text\);/, 'played from another address');
    // and every place that puts answers on the screen asks
    const ev = code('engine/engine_events.js'), body = fn => { const i = ev.indexOf(`${fn}: `); assert.ok(i >= 0, `${fn} is gone`); return ev.slice(i, ev.indexOf('\n    },', i)); };
    assert.match(body('renderEventHTML'), /this\.loadAhead\?\.\(\[\.\.\.\(ev\.opts \?\? \[\]\)\.map\(o => o\.r\), ev\.fail\?\.r\]\)/, 'a scene');
    assert.match(body('renderChainNode'), /this\.loadAhead\?\.\(.*results\?\.\[o\.next\]\?\.txt \?\? ev\.nodes\?\.\[o\.next\]\?\.text/, 'a conversation');
    for (const fn of ['triggerEmail', 'relocaliseMail']) assert.match(body(fn), /this\.loadAhead\?\.\([^;]*, 'mails'\)/, fn);
});

// --- 8a3. The output stays awake while somebody is being read to -----------
//
// With the music off Chromium lets its output go after half a minute of
// silence, and the next line starts into a device that is waking up. Nothing in
// a test can hear that, so what is held is the tone: on with a line, still
// there after it, gone with the switch, the volume, the tab and the time.
await ok('a tone holds the sound output awake between lines, and lets go again', async () => {
    const { voice } = await import('../src/engine/engine_voice.js');
    const had = { document: globalThis.document, setTimeout: globalThis.setTimeout, AudioContext: window.AudioContext };
    let live = 0, timer = null, level = null;
    window.AudioContext = class {
        createOscillator() { return { frequency: {}, connect() {}, start() { live++; }, stop() { live--; } }; }
        createGain() { const g = { gain: { set value(v) { level = v; } }, connect() {}, disconnect() {} }; return g; }
    };
    globalThis.setTimeout = (fn, ms) => { timer = { fn, ms }; return 0; };
    globalThis.document = { hidden: false };
    const on = (over = {}) => ({ ...voice, audioCtx: null, duckMusic() {}, windowOverTerminal: () => false, _interruptions: new Set(),
        state: { narrationEnabled: true, narrationVolume: 0.5, narrationKinds: {}, ...over } });
    try {
        let e = on();
        e._setSpeaking(true);
        assert.equal(live, 1, 'no tone with a line');
        assert.ok(level > 0 && level < 0.0001, `at ${level} it is silence, or somebody hears it`);
        e._setSpeaking(false); e._setSpeaking(true); e._setSpeaking(false);
        assert.equal(live, 1, 'the tone ended with the line, or every line adds one');
        assert.equal(timer.ms, voice.KEEP_AWAKE_MS);
        globalThis.document.hidden = true; e.syncNarrationToVisibility();
        assert.equal(live, 0, 'it runs on in a tab nobody looks at');
        globalThis.document.hidden = false; e.syncNarrationToVisibility();
        assert.equal(live, 1, 'the tab came back to a sleeping output');
        timer.fn();
        assert.equal(live, 0, 'it never lets go');
        for (const stop of [x => x.toggleNarration(false), x => x.setNarrationVolume(0)]) {
            e = on(); e._setSpeaking(true); assert.equal(live, 1); stop(e); assert.equal(live, 0, 'switched off, and still running');
        }
        on({ narrationEnabled: false })._setSpeaking(true);
        assert.equal(live, 0, 'the read-aloud button alone starts it with the narrator off');
    } finally {
        globalThis.setTimeout = had.setTimeout; window.AudioContext = had.AudioContext;
        if (had.document) globalThis.document = had.document; else delete globalThis.document;
    }
});

// --- 8b. The two valves have a voice ----------------------------------------
//
// Ten lines each, drawn at random, framed on screen by a sentence with a
// number in it. What is collected and what is spoken has to be the same
// string, the drawn line on its own, or the file is bought and never found.
await ok('the rage valve and the written warning read their line', () => {
    for (const kind of ['rage', 'chef']) {
        const got = entries.filter(e => e.key.startsWith(`special/valveTexts/${kind}/`));
        assert.equal(got.length, 10, `expected the ten ${kind} lines, found ${got.length}`);
    }
    // Each function on its own. A pattern over the whole file let the probe
    // through: with the rage valve's call deleted, the search ran on into
    // issueChefWarning, which follows it, and found the call there.
    const core = code('engine/engine_core.js');
    const body = (fn) => {
        const start = core.indexOf(`${fn}: function`);
        assert.ok(start >= 0, `${fn} is gone`);
        return core.slice(start, core.indexOf('\n    },', start));
    };
    for (const fn of ['openRageValve', 'issueChefWarning']) {
        const b = body(fn);
        assert.match(b, /const line = texts\[/,
            `${fn} no longer keeps the drawn line apart from the sentence around it`);
        // With its kind named: as a window's text it would otherwise count as
        // H.A.L.G.E.R.D.'s, and the valves' switch in the settings would not
        // reach it - while his would silence it.
        assert.match(b, /this\.showModal\([\s\S]*?this\.narrateWindow\(line, 'valves'\)/,
            `${fn} does not speak its line as a valve, or speaks it before its window is up`);
    }
});

// --- 8c. The excuse is read when he says it (7.1, the choice 8.2) -----------
//
// Forty lines a language. Collected from the list as it stands, spoken from
// the recipe the result card shows: the same string, or the file is bought and
// never found. The window with the three cards reads nothing: whoever has not
// chosen has said nothing yet.
await ok('an excuse is read when he says it, and the box of cards is silent', async () => {
    const { DB } = await import('../src/data.js');
    const got = entries.filter(e => e.key.startsWith('excuses/'));
    assert.ok(DB.excuses?.length, 'the excuse pool is not loaded');
    assert.deepEqual(got.map(e => e.src), DB.excuses,
        `the collected excuses are not the ${DB.excuses.length} lines as written`);
    assert.deepEqual(entries.filter(e => e.key.startsWith('alibis')), [], 'what comes of an excuse was collected - it is only read on the screen');

    const own = code('engine/engine_excuses.js');
    assert.ok(!/narrate/.test(own), 'the box of cards speaks for itself');
    // The sentence is the result's text, and its recipe the way into the list.
    assert.match(own, /r: DB\.excuses\[x\][\s\S]*?'excuse', \{ ref: \{ p: 'excuses', path: \[x\] \} \}\)/,
        'the recorded sentence is not what the result is about');
});

// --- 8d. The chronicle reads a chapter on its button (7.1) -------------------
//
// Two paragraphs a chapter, put together by one function on both sides - the
// book asks for the checksum of what chapterNarration() returns, and the
// collector records exactly that.
await ok('the chronicle reads a chapter on its button and stops with the book', async () => {
    const { DB } = await import('../src/data.js');
    const { chapterNarration } = await import('../src/engine/spoken.js');
    const got = entries.filter(e => e.key.startsWith(`${CHRONICLE.join('/')}/`));
    assert.ok(DB.lore?.chapters?.length, 'the chronicle is not loaded');
    assert.deepEqual(got.map(e => e.src), DB.lore.chapters.map(chapterNarration),
        'the recorded chapters are not the chapters the book reads');

    const voice = code('engine/engine_voice.js');
    assert.match(voice, /readChapter: function\(index\)[\s\S]*?chapterNarration\(DB\.lore\?\.chapters\?\.\[index\]\)[\s\S]*?this\._speak\(text, true, 'window', 'chronicle'\)/,
        'a chapter is not read from the chronicle, or not on demand, or not as the window\'s own line');
    assert.match(markup('components/LoreView.svelte'), /onclick=\{\(\) => engine\.readChapter\(ci\)\}/,
        'the book has no button that reads its chapter');
    const ui = code('engine/engine_ui.js');
    assert.match(ui, /closeLoreModal: function\(\) \{\s*if \(this\.lineKind === 'chronicle'\) this\.hushNarration\(\);/,
        'closing the book leaves the chapter being read');
});

// --- 8e. The end screen reads its closing line (7.1) -------------------------
//
// Seven keys: the five endings and the gala's two. Every lead the end screen
// can show has to be among them, or that ending stays silent at 0 errors.
await ok('the end screen reads its closing line', () => {
    const leads = [...(code('engine/engine_core.js') + code('engine/engine_events.js'))
        .matchAll(/lead: (?:this\.weekFailLead\()?(?:isWeek \? )?\{ k: '([^']+)' \}(?: : \{ k: '([^']+)' \})?/g)]
        .flatMap(m => [m[1], m[2]]).filter(Boolean);
    assert.ok(leads.length >= 7, `expected the seven leads in the source, found ${leads.length}`);
    const silent = leads.filter(k => !SPOKEN_KEYS.includes(k));
    assert.deepEqual(silent, [], 'an ending shows a closing line nobody recorded');

    const ui = code('engine/engine_ui.js');
    const start = ui.indexOf('showEnd: function');
    const body = ui.slice(start, ui.indexOf('\n    },', start));
    assert.match(body, /this\.showOverlay\(overlay\);[\s\S]*?this\.narrateWindow\(t\(line\.k\), 'endings'\)/,
        'the closing line is not spoken as an ending, or before its window is up');
    // In a week the line arrives inside week.endsOn - the voice reads the line.
    assert.match(body, /end\.lead\?\.k === 'week\.endsOn' \? end\.lead\.v\?\.base : end\.lead/,
        'a week\'s fail line is not unwrapped, and its frame has no recording');
});

// --- 9. A language switch on a result screen --------------------------------
//
// The text follows and the voice cannot, because a result does not repaint -
// so without this a switch left the screen in English and the speaker silent
// until the next click.
await ok('a result screen speaks again in the new language', () => {
    const ev = src('engine/engine_events.js');
    assert.match(ev, /term\.mode === 'result'[\s\S]{0,400}?this\.narrate\(more\.length \? \[text, \.\.\.more\]\.map\(renderRecipe\) : renderRecipe\(text\)/,
        'relocaliseScene does not restart a result');
    // Narrated from the recipe, never from a stored sentence: the recipe is
    // what the screen itself reads, so the hash is exact by construction.
    assert.match(ev, /import \{[^}]*renderRecipe[^}]*\} from '\.\/recipe\.js'/,
        'renderRecipe is not imported');
    // A reference and nothing else. A dictionary line is not recorded, and a
    // frozen sentence keeps its old language - asking for either would be a
    // request that can only 404.
    assert.match(ev, /if \(text\?\.ref\) this\.narrate\(/,
        'a line that cannot follow the language would be looked up anyway');

    // And the lesson's own bubble, which is the same question one window up.
    // isActive rather than the bubble's visible flag: skip() leaves that flag
    // standing, so a switch afterwards read step one out over a workday.
    assert.match(code('tutorial.js'),
        /onLanguageChange\(\(\) => \{[\s\S]{0,600}?if \(!tutorial\.isActive\) return;/,
        'a language switch can speak a tutorial bubble that is no longer on screen');
});

// --- 9b. The button that reads a scene again --------------------------------
//
// Three separate things have to hold, and every one of them fails quietly.
//
// The door has to go PAST the narrator's switch, because the player it is for
// is the one who turned the voice off: a button that refuses for them is a
// button that does nothing in the only case it was built for, and nothing on
// screen would say why. The volume is the other way round - zero IS a request
// for silence, so the button is not offered at all.
//
// What it offers has to be the TERMINAL's line and not the last thing spoken.
// narrateWindow() carries H.A.L.G.E.R.D. and the tutorial bubbles, and if
// those landed in `narratable` the button would sit over a working day
// offering to repeat step four of the lesson.
//
// And the flag it draws itself from has to reach the view. The modules are
// spread into `engine` (src/engine.js), so an accessor on the voice object
// would be flattened to its value at startup and the glyph would stick on
// whatever it showed first.
await ok('the read-aloud button reads the terminal, past the switch', () => {
    const voice = code('engine/engine_voice.js');

    assert.match(voice, /narrate: function[\s\S]{0,800}?this\.state\.narratable = text \|\| null;/,
        'the terminal line is never offered to the button');
    assert.ok(!/narrateWindow: function[\s\S]{0,400}?narratable/.test(voice),
        'window text would be offered as the terminal line');

    // The switch is skipped for this caller and the volume is not. One gate,
    // _mayRead(), asked by _speak and by the answered mail's door alike.
    assert.match(voice, /_speak: function\(text, onDemand = false, owner = 'terminal', kind = 'events'\)/, 'there is no on-demand door');
    assert.match(voice, /_speak: function[\s\S]{0,200}?if \(!this\._mayRead\(kind, onDemand\)\) return;/,
        'a line is spoken without asking the gate');
    const gate = voice.slice(voice.indexOf('_mayRead: function'), voice.indexOf('\n    },', voice.indexOf('_mayRead: function')));
    // The button is past the kinds as well as past the switch.
    assert.match(gate, /if \(!onDemand && kind !== 'sample' && !this\.kindAllowed\(kind\)\) return false;/,
        'the kinds stop the button too, or stop the settings sample');
    assert.match(gate, /if \(!onDemand && !this\.state\.narrationEnabled\) return false;/,
        'the button is refused by the narrator switch');
    assert.match(gate, /return this\.state\.narrationVolume > 0;/,
        'a volume of zero would still speak');
    assert.match(voice, /replayNarration: function[\s\S]{0,400}?this\._speak\(this\.state\.narratable, true,/,
        'the button does not read the terminal line on demand');
    // One button, so a press while it speaks has to stop it.
    assert.match(voice, /replayNarration: function[\s\S]{0,200}?if \(this\.speaking\) \{ this\.hushNarration\(\); return; \}/,
        'pressing it while it speaks does not stop it');

    // The flag reaches the rune state, through one writer.
    assert.match(voice, /_setSpeaking: function\(on\) \{\s*this\.speaking = on;\s*this\.state\.narrating = on;/,
        'the speaking flag is not mirrored for the view');
    const raw = src('engine/engine_voice.js');
    const direct = [...raw.matchAll(/this\.speaking = /g)].length;
    assert.equal(direct, 1, `the flag is set in ${direct} places; it has one writer, _setSpeaking()`);

    // When it is offered: once, in the engine, and not on the switch.
    assert.match(voice, /canReplayNarration: function\(\) \{\s*return !!this\.state\.narratable && this\.state\.narrationVolume > 0;/,
        'the button is offered on the wrong condition');

    // The button itself.
    const button = markup('components/ReadButton.svelte');
    assert.match(button, /onclick=\{\(\) => engine\.replayNarration\(\)\}/, 'the button is wired to nothing');
    assert.match(button, /\{#if state\.narrating\}[\s\S]{0,200}?<rect/, 'the icon does not follow the voice');

    // Both screens that carry it ask the engine, and neither asks the switch -
    // which would hide it from exactly the player it is for.
    for (const f of ['components/EventView.svelte', 'components/ResultView.svelte', 'components/MorningView.svelte']) {
        const view = markup(f);
        assert.match(view, /\$derived\(engine\.canReplayNarration\(\)\)/, `${f} decides on its own when to show it`);
        assert.match(view, /\{#if canRead\}[\s\S]{0,40}?<ReadButton \/>/, `${f} never shows the button`);
        assert.ok(!/narrationEnabled/.test(view), `${f} asks the narrator switch`);
    }
    // On an event it shares the excuse's row, and the row has to stand for the
    // button alone: a boss fight has no excuse and can still be read out.
    assert.match(markup('components/EventView.svelte'), /\{#if showExcuse \|\| canRead\}/,
        'the row vanishes wherever there is no excuse, and takes the button with it');

    // And its key. The same door and the same refusals as the button: not
    // through a window, not under a mail, nothing when there is nothing.
    const keys = src('engine.js');
    const read = keys.slice(keys.indexOf('// 3b. READ ALOUD'), keys.indexOf('// 4. ACTION SHORTCUTS'));
    assert.match(read, /key === engine\.state\.keyBinds\.readAloud\.toLowerCase\(\)/, 'the read-aloud key is not handled');
    assert.match(read, /engine\.windowOverTerminal\(\) \|\| engine\.state\.isEmailOpen/,
        'the read-aloud key reaches through a window or under a mail');
    assert.match(read, /if \(!engine\.canReplayNarration\(\)\) return;\s*event\.preventDefault\(\);\s*engine\.replayNarration\(\);/,
        'the read-aloud key does not use the button\'s door');
    assert.match(markup('components/KeybindView.svelte'), /\{ action: 'readAloud', label: 'keybind\.readAloud'[^}]*\}/,
        'the read-aloud key cannot be rebound');
});

// --- 10. One process, both trees --------------------------------------------
//
// Last on purpose: it loads the other tree over this one, and nothing after it
// could trust DB.
//
// The deferred pools are cached on DB by name and not by language, so a second
// collectEntries() in one process used to give back the core tier in the new
// language and all eleven terminal pools in the old one - with
// currentLanguage() already reporting the new one, so the guard inside it saw
// nothing wrong at all. The measurement that walked into it called 4,625 of
// 4,663 English pieces drifted, which reads like a broken tree rather than a
// mixed one, and the cost of believing that would have been a second English
// run.
await ok('a second language in the same process really arrives', async () => {
    const other = LANG === 'de' ? 'en' : 'de';
    const { entries: theirs } = await collectEntries(other);
    const mine = new Map(entries.map(e => [e.key, e.sha]));
    const stuck = [];
    for (const pool of TERMINAL) {
        const shared = theirs.filter(e => e.key.startsWith(`${pool}/`) && mine.has(e.key));
        assert.ok(shared.length, `no shared pieces in "${pool}" - the two trees no longer line up`);
        // Not "some differ" but "all are the same": one identical line is
        // ordinary, a whole pool of them is the old tree still sitting there.
        if (shared.every(e => mine.get(e.key) === e.sha)) stuck.push(pool);
    }
    assert.deepEqual(stuck, [], 'a pool came back in the first language');
});

// --- GlobalCorp FM (7.2) ------------------------------------------------------
//
// The radio's spots are a second set of recordings in a second voice. Every
// link that keeps the two sets apart fails without a sound: a spot collected
// with the narrator's pieces is bought in his voice, a spot filed in his
// folder plays whatever scene happens to share its words, and a manifest the
// gate does not read is a manifest nobody holds against the tree.
await ok('GlobalCorp FM is a set of its own, in a folder of its own', async () => {
    const { collectRadio, VOICE_SETS, voiceSet, FM_POOL } = await import('./voice-text.mjs');
    const { entries: spots } = await collectRadio(LANG);
    const { DB } = await import('../src/data.js');
    assert.equal(spots.length, DB[FM_POOL].length, 'a spot was not collected');
    assert.deepEqual(spots.filter(e => !/^radio\/fm_[a-z0-9_]+\/text$/.test(e.key)).map(e => e.key), [],
        'a spot is filed under a key of another shape');
    assert.deepEqual(entries.filter(e => e.key.startsWith(`${FM_POOL}/`)).map(e => e.key), [],
        'the narrator collects the radio\'s spots - they would be bought in his voice');
    for (const e of spots) {
        assert.equal(e.spoken, spokenForm(e.src, LANG, 'fm'), `${e.key} is not sent through the station's spelling rules`);
        assert.equal(fileFor(e), voiceHash(e.src), `${e.key} is filed under a name the browser cannot ask for`);
    }

    // Every path of the two sets differs, and the browser asks the folder the
    // render writes - with public/ taken off, which is what the build does.
    const n = VOICE_SETS.narrator, f = VOICE_SETS.fm;
    for (const part of ['manifest', 'config', 'out', 'master']) {
        assert.notEqual(n[part](LANG), f[part](LANG), `the two sets share their ${part}`);
    }
    assert.ok(!f.out(LANG).startsWith(`${n.out(LANG)}/`), 'the radio\'s files sit inside the narrator\'s folder');
    // The spot's path; a station ID may play ahead of it (radioNext).
    const asked = src('engine/engine_radio.js').match(/this\.radioSpotSrc = `audio\/fm\/\$\{language\(\)\}\//);
    assert.ok(asked, 'engine_radio no longer asks audio/fm/<lang>/ - update this test with it');
    assert.equal(f.out(LANG), `public/audio/fm/${LANG}`, 'the render writes somewhere the browser does not ask');
    assert.equal(n.out(LANG), `public/audio/${LANG}`);
    assert.throws(() => voiceSet('radio'), /Unknown set/, 'a misspelt set was taken for the narrator');
});

await ok('the FM manifest files a spot under the hash the browser computes, and the gate reads it', async () => {
    const { collectRadio } = await import('./voice-text.mjs');
    const { entries: spots } = await collectRadio(LANG);
    const manifest = JSON.parse(readFileSync(`${ROOT}voice/manifest.fm.${LANG}.json`, 'utf8'));
    const by = new Map(manifest.entries.map(e => [e.key, e]));
    assert.equal(by.size, spots.length, 'the FM manifest and the pool hold different spots');
    const wrong = spots.filter(e => by.get(e.key)?.sha !== voiceHash(e.src) || by.get(e.key)?.spk !== e.spk);
    assert.deepEqual(wrong.map(e => e.key), [], 'a spot the manifest records differently');
    // lint:voice is the gate. Both languages, both sets.
    const lint = JSON.parse(readFileSync(`${ROOT}package.json`, 'utf8')).scripts['lint:voice'];
    for (const need of ['--check &&', '--check --lang=en', '--check --set=fm', '--check --set=fm --lang=en']) {
        assert.ok(lint.includes(need), `lint:voice no longer runs "${need}"`);
    }
});

await ok('the copy-back before a build reaches the radio\'s nested folders', async () => {
    const { stock } = await import('./check-audio.mjs');
    const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const base = mkdtempSync(`${tmpdir()}/l8-stock-`);
    try {
        for (const [dir, file] of [['de', 'a.opus'], ['fm/de', 'b.opus'], ['fm/en', 'c.opus'], ['music', 'd.opus']]) {
            mkdirSync(`${base}/${dir}`, { recursive: true });
            writeFileSync(`${base}/${dir}/${file}`, 'x');
        }
        writeFileSync(`${base}/stray.opus`, 'x');      // not in a folder: not a set
        assert.deepEqual(stock(base), { de: ['a.opus'], 'fm/de': ['b.opus'], 'fm/en': ['c.opus'], music: ['d.opus'] });
    } finally {
        rmSync(base, { recursive: true, force: true });
    }
});

// Two presenters (7.2): the host, and a voice for ads and announcements. The
// kind of a spot picks the voice, and every step of that is silent when it
// breaks - a misspelt kind leaves a voice with nothing to read, two run files
// that disagree give the station another presenter in English, and a call
// that takes one voice for the whole run reads the ads in the host's voice.
await ok('the station reads with two voices, chosen by the kind of spot', async () => {
    const { collectRadio, speakerFor } = await import('./voice-text.mjs');
    const ads = { kinds: ['ad'], voiceId: 'L' };
    const cfg = { voiceId: 'D', byKind: [ads] };
    assert.equal(speakerFor(cfg, 'ad'), ads, 'an ad was not read by the voice named for ads');
    assert.equal(speakerFor(cfg, 'traffic'), cfg, 'a kind nobody named did not go to the voice at the top');
    assert.equal(speakerFor(cfg, undefined), cfg, 'a piece without a kind left the voice at the top');
    const single = { voiceId: 'D' };
    assert.equal(speakerFor(single, 'ad'), single, 'a run file without byKind lost its one voice');

    const run = (l) => JSON.parse(readFileSync(`${ROOT}voice/run.fm.${l}.json`, 'utf8'));
    const cast = (c) => [c.voiceId, ...(c.byKind ?? []).map(b => `${b.voiceId}:${[...b.kinds].sort()}`)];
    assert.deepEqual(cast(run('de')), cast(run('en')), 'the two languages hear different presenters');
    const cfgL = run(LANG);
    const given = (cfgL.byKind ?? []).flatMap(b => b.kinds);
    assert.equal(new Set(given).size, given.length, 'a kind is given to two voices - the first wins in silence');
    const { entries: spots } = await collectRadio(LANG);
    const used = new Set(spots.map(e => e.kind));
    for (const b of cfgL.byKind ?? []) {
        for (const k of b.kinds) assert.ok(used.has(k), `"${k}" is given to ${b.voiceName}, but no spot is of that kind`);
    }

    // make-audio routes by it. A dry run sends nothing and needs no key; a
    // trial name nothing has used keeps every spot on the list.
    const { execFileSync } = await import('node:child_process');
    const env = { ...process.env };
    delete env.ELEVENLABS_API_KEY;
    const out = execFileSync('node', ['--conditions', 'browser', '--import', './tools/register.mjs',
        'tools/make-audio.mjs', '--set=fm', `--lang=${LANG}`, '--dry-run', '--trial=__voice_test__'],
        { cwd: ROOT, env, encoding: 'utf8' });
    const esc = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const b of [cfgL, ...(cfgL.byKind ?? [])]) {
        const n = spots.filter(e => speakerFor(cfgL, e.kind) === b).length;
        assert.ok(n > 0, `${b.voiceName} has no spot to read`);
        assert.match(out, new RegExp(`${esc(b.voiceName)}[^\\n]*: ${n} to do`),
            `make-audio does not give ${b.voiceName} its ${n} spots`);
    }
    // A piece is finished only in the voice it is read in. Wrong one way, the
    // run buys the ads again on every pass; wrong the other, it takes the
    // host's reading of an ad for done. A ledger and stand-in files in a
    // trial folder of its own, removed afterwards.
    const { mkdirSync, writeFileSync, rmSync } = await import('node:fs');
    const trial = `__voice_test_${process.pid}__`;
    const dir = `${ROOT}voice/trial/${trial}`;
    const dry = () => execFileSync('node', ['--conditions', 'browser', '--import', './tools/register.mjs',
        'tools/make-audio.mjs', '--set=fm', `--lang=${LANG}`, '--dry-run', `--trial=${trial}`],
        { cwd: ROOT, env, encoding: 'utf8' });
    mkdirSync(`${dir}/master`, { recursive: true });
    try {
        const ledger = {};
        for (const e of spots) {
            writeFileSync(`${dir}/${fileFor(e)}.opus`, 'x');
            ledger[e.key] = { sha: e.sha, spk: e.spk, model: cfgL.modelId, voice: speakerFor(cfgL, e.kind).voiceId, chars: e.chars };
        }
        writeFileSync(`${dir}/master/ledger.json`, JSON.stringify(ledger));
        assert.match(dry(), /to do\s+0 of/, 'a spot finished in its own voice was put on the list again');
        const others = spots.filter(e => speakerFor(cfgL, e.kind) !== cfgL);
        for (const e of others) ledger[e.key].voice = cfgL.voiceId;
        writeFileSync(`${dir}/master/ledger.json`, JSON.stringify(ledger));
        assert.match(dry(), new RegExp(`to do\\s+${others.length} of`), 'a spot booked in the wrong voice counts as finished');
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }

    // And each piece goes out, and is booked, in its own voice.
    const ma = readFileSync(`${ROOT}tools/make-audio.mjs`, 'utf8');
    const speak = ma.slice(ma.indexOf('async function speak(e)'), ma.indexOf('const started'));
    assert.match(speak, /const voice = voiceOf\(e\);/, 'speak() no longer asks the piece for its voice');
    assert.match(speak, /\/text-to-speech\/\$\{voice\}/, 'the call goes out in one voice for the whole run');
    assert.match(speak, /voice, chars: e\.chars/, 'the ledger books a voice the piece was not read in');
});

// An untranslated block. Both trees carry the same ids and, until a block is
// translated, the same German prose - the radio's spots stood in the English
// tree like that while 7.2 waited for its translation, and an English run
// then would have bought German audio for audio/fm/en at 0 errors and 0
// warnings.
await ok('a run of another language refuses what still reads as the German tree', async () => {
    const { untranslatedPieces } = await import('./voice-text.mjs');
    const de = [{ key: 'a/text', sha: '111' }, { key: 'b/text', sha: '222' }, { key: 'c/text', sha: '333' }];
    const en = [{ key: 'a/text', sha: '111' }, { key: 'b/text', sha: 'xxx' }, { key: 'd/text', sha: '333' }];
    assert.deepEqual(untranslatedPieces(en, de).map(e => e.key), ['a/text'],
        'a piece counts as untranslated only where its own key says the German text');
    assert.deepEqual(untranslatedPieces(en, de, ['a/']), [], 'a line named as meant to read the same was refused');

    // make-audio asks in every language but German. Counted against the
    // manifests as they stand, so the check holds before a translation and
    // after it; a trial name nothing has used keeps every spot on the list.
    const { execFileSync, spawnSync } = await import('node:child_process');
    const { rmSync } = await import('node:fs');
    const env = { ...process.env };
    delete env.ELEVENLABS_API_KEY;
    const trial = `__voice_test_german_${process.pid}__`;
    const argv = ['--conditions', 'browser', '--import', './tools/register.mjs',
        'tools/make-audio.mjs', '--set=fm', `--lang=${LANG}`, `--trial=${trial}`];
    const man = (l) => JSON.parse(readFileSync(`${ROOT}voice/manifest.fm.${l}.json`, 'utf8')).entries;
    const expected = LANG === 'de' ? 0 : untranslatedPieces(man(LANG), man('de')).length;
    try {
        const out = execFileSync('node', [...argv, '--dry-run'], { cwd: ROOT, env, encoding: 'utf8' });
        if (expected) {
            assert.match(out, new RegExp(`german\\s+${expected} of these say word for word`),
                `the dry run does not name the ${expected} spots still in German`);
            // And a real run stops before it asks the provider anything: no
            // key is set, so getting past the check would die on the key.
            const real = spawnSync('node', argv, { cwd: ROOT, env, encoding: 'utf8' });
            assert.notEqual(real.status, 0, 'a real run with German text in the English tree went ahead');
            assert.match(real.stderr, /say word for word what the German tree says/,
                'a real run with German text in the English tree did not stop at the check');
        } else {
            assert.doesNotMatch(out, /german\s+\d+ of these/, `a ${LANG} run reported German it should not hold against`);
        }
    } finally {
        rmSync(`${ROOT}voice/trial/${trial}`, { recursive: true, force: true });
    }
    // Once a block is translated there is nothing left for the real run to
    // refuse, so the stop is read in the source as well.
    const ma = readFileSync(`${ROOT}tools/make-audio.mjs`, 'utf8');
    const block = ma.slice(ma.indexOf('if (untranslated.length)'), ma.indexOf('if (!todo.length)'));
    assert.match(block, /if \(DRY\)[^\n]*\n\s*else die\(/, 'a real run only warns about German text instead of stopping');
    // While both trees still read alike, holding the run against its OWN
    // manifest gives the same count - and refuses every piece once they differ.
    assert.match(ma, /const DE_MANIFEST = `\$\{ROOT\}\$\{SET\.manifest\('de'\)\}`;/,
        'the check holds a run against something other than the German manifest');
});

console.log(`\n${passed} checks passed.`);
