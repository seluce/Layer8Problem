// Language selection (6.0): the ladder in src/i18n/i18n.svelte.js.
//
// Worth its own suite because every rung is a decision that is invisible when
// it is wrong. A returning player silently flipped to English, or a German
// Steam client on an English system getting the wrong tree, produces no error
// anywhere - it just looks like the game forgot who it was talking to.
//
// Run: node --conditions browser --import ./tools/register.mjs tools/i18n.test.mjs
import assert from 'node:assert/strict';

// --- browser shims -----------------------------------------------------------
let store = new Map();
globalThis.localStorage = {
    get length() { return store.size; },
    key: (i) => [...store.keys()][i] ?? null,
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
};
globalThis.window = globalThis;
// Node 22 exposes navigator as a getter-only global, so it is replaced rather
// than assigned to.
Object.defineProperty(globalThis, 'navigator', {
    value: { languages: [], language: '' },
    writable: true, configurable: true
});
// querySelectorAll, because switchLanguage() refills the static shell on its
// way through. A page with no marks in it is the honest answer out here.
globalThis.document = { documentElement: { lang: '' }, querySelectorAll: () => [] };
globalThis.location = { reload() { reloaded = true; } };
// engine_state.svelte.js asks it once, at module load, for the touch default.
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
let reloaded = false;

const { platform } = await import('../src/platform.js');
const { KEYS } = await import('../src/engine/keys.js');
const i18n = await import('../src/i18n/i18n.svelte.js');

let passed = 0;
const ok = async (name, fn) => {
    try {
        await fn();
        console.log('  \u2713 ' + name);
        passed++;
    } catch (err) {
        console.log('  \u2717 ' + name);
        throw err;
    }
};

/** Back to a browser that has never seen the game. */
const reset = (languages = []) => {
    store = new Map();
    globalThis.navigator.languages = languages;
    globalThis.navigator.language = languages[0] ?? '';
    platform.isDesktop = false;
    platform.language = async () => null;
    reloaded = false;
};

console.log('Language selection:');

await ok('With nothing at all: English', async () => {
    reset();
    assert.equal(await i18n.detectLanguage(), 'en');
});

await ok('The stored choice beats everything else', async () => {
    reset(['de-DE']);
    localStorage.setItem(KEYS.language, 'en');
    platform.isDesktop = true;
    platform.language = async () => 'german';
    assert.equal(await i18n.detectLanguage(), 'en');
});

await ok('An unknown stored language is discarded', async () => {
    reset(['fr-FR']);
    localStorage.setItem(KEYS.language, 'kl');   // Klingon, one hopes
    assert.equal(await i18n.detectLanguage(), 'en');
});

await ok('Anyone who has played before stays on German', async () => {
    reset(['en-US']);
    localStorage.setItem('layer8_archive', '{}');
    assert.equal(await i18n.detectLanguage(), 'de');
});

await ok('Nobody becomes German by playing: the language found is kept from the first start', async () => {
    // Up to 8.0 only the DE/EN button stored it, and whoever had never pressed
    // it had a history without a language by the second start.
    for (const [tags, steam, want] of [[['en-US'], null, 'en'], [['fr-FR'], null, 'en'], [['de-DE'], 'english', 'en'], [['en-US'], 'german', 'de']]) {
        reset(tags);
        platform.isDesktop = !!steam;
        platform.language = async () => steam;
        assert.equal(await i18n.initLanguage(), want);
        assert.equal(localStorage.getItem(KEYS.language), want, 'found, and forgotten again');
        localStorage.setItem('layer8_archive', '{"seenEvents":["cof_note"]}');
        assert.equal(await i18n.initLanguage(), want, 'the second start speaks another language');
    }
    // Whoever it has happened to already is asked again: their archive is one
    // of a version that knew two languages.
    reset(['en-US']);
    localStorage.setItem('layer8_archive', '{"items":[],"seenOptions":{}}');
    assert.equal(await i18n.initLanguage(), 'en');
    // A broken choice is replaced, a chosen one is not touched.
    reset(['de-DE']); localStorage.setItem(KEYS.language, 'kl');
    await i18n.initLanguage();
    assert.equal(localStorage.getItem(KEYS.language), 'de');
    reset(['de-DE']); localStorage.setItem(KEYS.language, 'en');
    assert.equal(await i18n.initLanguage(), 'en');
    assert.equal(localStorage.getItem(KEYS.language), 'en');
});

await ok('The tutorial key counts as history too', async () => {
    // Not prefixed layer8_ - the one key that would slip through a naive check.
    reset(['en-US']);
    localStorage.setItem('sysadmin_tutorial_done', 'true');
    assert.equal(await i18n.detectLanguage(), 'de');
});

await ok('A settings key alone counts as well', async () => {
    // Someone who turned the music down but never finished a day still played.
    reset(['en-US']);
    localStorage.setItem(KEYS.musicVolume, '0.3');
    assert.equal(await i18n.detectLanguage(), 'de');
});

await ok('Foreign keys in storage do not count', async () => {
    reset(['en-US']);
    localStorage.setItem('some_other_site', 'x');
    assert.equal(await i18n.detectLanguage(), 'en');
});

await ok('Steam beats the browser', async () => {
    reset(['en-US']);
    platform.isDesktop = true;
    platform.language = async () => 'german';
    assert.equal(await i18n.detectLanguage(), 'de');
});

await ok('Steam is only asked on the desktop', async () => {
    // A witness rather than a throw: detectLanguage catches everything Steam
    // does and falls through, so an exception here would prove nothing.
    reset(['en-US']);
    let asked = false;
    platform.isDesktop = false;
    platform.language = async () => { asked = true; return 'german'; };
    assert.equal(await i18n.detectLanguage(), 'en');
    assert.equal(asked, false, 'Steam was asked in the browser');
});

await ok('A Steam language with no version falls back on the browser', async () => {
    reset(['de-AT']);
    platform.isDesktop = true;
    platform.language = async () => 'french';
    assert.equal(await i18n.detectLanguage(), 'de');
});

await ok('The browser preference is read by prefix', async () => {
    for (const tag of ['de-DE', 'de-AT', 'de-CH', 'DE', 'de']) {
        reset([tag]);
        assert.equal(await i18n.detectLanguage(), 'de', tag);
    }
});

await ok("The order of the browser's wishes is kept", async () => {
    reset(['fr-FR', 'en-GB', 'de-DE']);
    assert.equal(await i18n.detectLanguage(), 'en', 'not the first match');
});

await ok('navigator.language is enough when there is no list', async () => {
    reset();
    globalThis.navigator.languages = undefined;
    globalThis.navigator.language = 'de-DE';
    assert.equal(await i18n.detectLanguage(), 'de');
});

console.log('Switching over:');

await ok('The switch remembers the choice and does NOT reload', async () => {
    reset(['de-DE']);
    await i18n.useLanguage('de');
    await i18n.switchLanguage('en');
    assert.equal(localStorage.getItem(KEYS.language), 'en');
    assert.equal(reloaded, false, 'it reloaded anyway');
    // The three things that hang on the switch, one at a time:
    assert.equal(i18n.language(), 'en', 'the running language is still the old one');
    assert.equal(i18n.t('language.label'), 'Language', 't() still answers with the old language');
    assert.equal(document.documentElement.lang, 'en', '<html lang> is still the old one');
});

await ok('The switch reports to the listeners - exactly once', async () => {
    reset(['de-DE']);
    await i18n.useLanguage('de');
    const heard = [];
    const off = i18n.onLanguageChange((lang) => heard.push(lang));
    await i18n.switchLanguage('en');
    off();
    assert.deepEqual(heard, ['en']);
    // After unsubscribing there is quiet - otherwise every test's session would
    // hang over into the next one.
    await i18n.switchLanguage('de');
    assert.deepEqual(heard, ['en']);
});

await ok('The rune moves only once the data tree is in place', async () => {
    // The order is the real work switchLanguage does. If the rune moves first,
    // every t() draws against pools still carrying the old language - and
    // setLanguage() empties DB synchronously, so for a moment there would be
    // none at all.
    //
    // The difference only shows WHILE loading, so this deliberately does not
    // await: with the right order useLanguage stops at its await straight away,
    // with the wrong one it has already moved the rune.
    reset(['de-DE']);
    await i18n.useLanguage('de');
    const { currentLanguage } = await import('../src/data.js');

    const running = i18n.switchLanguage('en');
    assert.equal(i18n.language(), 'de', 'the rune moved ahead of the tree');
    assert.equal(currentLanguage(), 'de');

    await running;
    assert.equal(i18n.language(), 'en');
    assert.equal(currentLanguage(), 'en');
});

await ok('Two quick presses: the last one wins, over a loaded tree', async () => {
    const { DB } = await import('../src/data.js');
    for (const [from, presses, to] of [['de', ['en', 'en'], 'en'], ['en', ['de', 'en'], 'en'], ['de', ['en', 'de'], 'de'], ['de', ['en', 'de', 'en'], 'en']]) {
        reset(['de-DE']);
        await i18n.useLanguage(from);
        const heard = [];
        const off = i18n.onLanguageChange((lang) => heard.push(lang));
        const running = presses.map(lang => i18n.switchLanguage(lang));
        const what = `${from}, pressed ${presses.join(' and ')}`;
        // whichever press is waited for, the page it finds is complete
        await running.at(-1);
        assert.ok(DB.chars, `${what}: the page moved over an emptied tree`);
        await Promise.all(running);
        off();
        assert.equal(i18n.language(), to, `${what}: the wrong language is on screen`);
        assert.equal(localStorage.getItem(KEYS.language), to, `${what}: the wrong language is remembered`);
        assert.deepEqual(heard, [to], `${what}: the listeners heard something else`);
        assert.equal(reloaded, false);
    }
});

await ok('The running language triggers nothing', async () => {
    reset(['de-DE']);
    await i18n.useLanguage('de');
    let heard = 0;
    const off = i18n.onLanguageChange(() => heard++);
    await i18n.switchLanguage(i18n.language());
    off();
    assert.equal(reloaded, false, 'a needless reload');
    assert.equal(heard, 0, 'a needless rebuild');
});

await ok('An unknown language is refused', async () => {
    reset(['de-DE']);
    await i18n.useLanguage('de');
    await i18n.switchLanguage('kl');
    assert.equal(localStorage.getItem(KEYS.language), null);
    assert.equal(i18n.language(), 'de');
    assert.equal(reloaded, false);
});

console.log('Interface strings:');

await ok('initLanguage sets the lang attribute', async () => {
    reset(['de-DE']);
    await i18n.initLanguage();
    assert.equal(document.documentElement.lang, 'de');
    assert.equal(i18n.language(), 'de');
});

await ok('t() answers in the language that is running', async () => {
    await i18n.useLanguage('de');
    assert.equal(i18n.t('language.label'), 'Sprache');
    await i18n.useLanguage('en');
    assert.equal(i18n.t('language.label'), 'Language');
});

await ok('A missing entry falls back on English and then on the key', async () => {
    // Played in German: the fallback visibly bites, and the key stays the last
    // step. Before 6.0 this probe only showed that last step, because German was
    // the fallback itself - it would not have noticed a fallback turned the wrong
    // way round.
    await i18n.useLanguage('de');
    assert.equal(i18n.t('language.label'), 'Sprache');
    assert.equal(i18n.t('does.not.exist'), 'does.not.exist');

    // A key that only en.js carries does not exist in the stock - rule 4 of the
    // linter sees to that. So one is put in and taken out again: with no fallback
    // the key itself would stand here.
    const { de } = await import('../src/i18n/de.js');
    const { en } = await import('../src/i18n/en.js');
    const key = 'language.label';
    const kept = de[key];
    delete de[key];
    assert.equal(i18n.t(key), en[key], 'does not fall back on English');
    de[key] = kept;
});

await ok('Both dictionaries carry the same set of keys', async () => {
    const { de } = await import('../src/i18n/de.js');
    const { en } = await import('../src/i18n/en.js');
    const missing = Object.keys(de).filter(k => !(k in en));
    const extra   = Object.keys(en).filter(k => !(k in de));
    assert.deepEqual(missing, [], 'missing from the English side');
    assert.deepEqual(extra,   [], 'missing from the German side');
});

console.log('Static markup:');

/**
 * Enough of a DOM for applyStaticStrings.
 *
 * No jsdom in the project, and pulling one in for three attributes would be a
 * dependency for a stub. What matters is the distinction the function makes -
 * text against markup against attribute - and that survives a fake element.
 */
function fakeRoot(specs) {
    const nodes = specs.map(([mark, key]) => ({
        mark, dataset: { [mark]: key },
        textContent: '', innerHTML: '', attrs: {},
        setAttribute(name, value) { this.attrs[name] = value; }
    }));
    const SELECTOR = {
        '[data-i18n]': 'i18n',
        '[data-i18n-html]': 'i18nHtml',
        '[data-i18n-attr]': 'i18nAttr'
    };
    return {
        nodes,
        querySelectorAll: (sel) => nodes.filter(n => n.mark === SELECTOR[sel])
    };
}

await ok('data-i18n writes text, not markup', async () => {
    await i18n.useLanguage('de');
    const root = fakeRoot([['i18n', 'intro.archive']]);
    i18n.applyStaticStrings(root);
    assert.equal(root.nodes[0].textContent, 'Archiv');
    assert.equal(root.nodes[0].innerHTML, '', 'inserted as markup');
});

await ok('data-i18n-html writes markup', async () => {
    await i18n.useLanguage('de');
    const root = fakeRoot([['i18nHtml', 'intro.pitch']]);
    i18n.applyStaticStrings(root);
    assert.ok(root.nodes[0].innerHTML.includes('<strong'), 'the markup is missing');
    assert.equal(root.nodes[0].textContent, '', 'inserted as text');
});

await ok('data-i18n-attr sets every attribute it names', async () => {
    await i18n.useLanguage('en');
    const root = fakeRoot([['i18nAttr', 'alt=intro.logoAlt;title=intro.archive']]);
    i18n.applyStaticStrings(root);
    assert.equal(root.nodes[0].attrs.alt, 'Layer8Problem logo');
    assert.equal(root.nodes[0].attrs.title, 'Archive');
});

await ok('A missing key stays on screen as a readable marker', async () => {
    await i18n.useLanguage('de');
    const root = fakeRoot([['i18n', 'does.not.exist']]);
    i18n.applyStaticStrings(root);
    assert.equal(root.nodes[0].textContent, 'does.not.exist');
});

await ok('The language decides what is filled in', async () => {
    const root = fakeRoot([['i18n', 'intro.mode.day.name']]);
    await i18n.useLanguage('de');
    i18n.applyStaticStrings(root);
    assert.equal(root.nodes[0].textContent, 'Arbeitstag');
    await i18n.useLanguage('en');
    i18n.applyStaticStrings(root);
    assert.equal(root.nodes[0].textContent, 'Workday');
});

console.log('Steam presence:');

await ok('Every activity has a text, every text an activity', async () => {
    // The arc spans three places that know nothing of one another: engine_core
    // sends the id, the dictionary holds the sentence, and make-steam-presence
    // writes the .vdf from it. With a sentence missing, the friends list shows a
    // bare "#Status_lunch" - visible to other people, invisible to every checker
    // in here.
    const { PRESENCE_ALL } = await import('../src/engine/presence.js');
    const { de } = await import('../src/i18n/de.js');
    const { en } = await import('../src/i18n/en.js');

    for (const [name, dict] of [['de', de], ['en', en]]) {
        const present = Object.keys(dict).filter(k => k.startsWith('presence.'))
                                           .map(k => k.slice('presence.'.length));
        assert.deepEqual([...present].sort(), [...PRESENCE_ALL].sort(),
                         `${name}: presence.* and PRESENCE_ALL have drifted apart`);
    }
});

await ok('Every activity the engine sends is a known one', async () => {
    // The other half of the check above. That one holds PRESENCE_ALL against
    // the dictionaries - the list against its sentences. This one holds the
    // list against REALITY: the activity strings the engine actually sends.
    //
    // updatePresence() maps anything it does not recognise onto 'fallback',
    // and at runtime that is not an error - it is a wrong sentence in OTHER
    // PEOPLE'S friends lists. It has happened: in 6.1.1 the weekly meeting was
    // a new type nobody had added to PRESENCE_TYPES, so for the fifty minutes
    // a meeting takes, friends read "despairing at the IT helpdesk". Nothing
    // in here noticed, because the dictionaries and the list agreed with each
    // other - they just did not agree with the engine.
    //
    // Three routes reach updatePresence, and all three carry a literal:
    //   updatePresence('x')       directly
    //   renderTerminal(ev, 'x')   it hands its type straight on
    //   trigger('x')              its type travels into renderTerminal
    // Read as TEXT, the way lint-data reads unlockAchievement and
    // dev-script.test reads the console helper - the alternative is booting
    // the whole engine to find four string literals.
    const { readFileSync, readdirSync } = await import('node:fs');
    const { PRESENCE_TYPES } = await import('../src/engine/presence.js');

    const files = ['src/engine.js',
                   ...readdirSync('src/engine').filter(f => f.endsWith('.js')).map(f => 'src/engine/' + f)];
    const sent = new Map();                       // type -> where it was seen
    for (const file of files) {
        const src = readFileSync(file, 'utf8');
        const note = (m, how) => { if (!sent.has(m)) sent.set(m, `${file} (${how})`); };
        for (const m of src.matchAll(/updatePresence\(\s*'([a-z_]+)'/g))            note(m[1], 'updatePresence');
        // [^;]* rather than [^)]*: the first argument may itself contain
        // brackets - DB.party.find(...) does - but never a semicolon.
        for (const m of src.matchAll(/renderTerminal\([^;]*?,\s*'([a-z_]+)'\s*\)/g)) note(m[1], 'renderTerminal');
        for (const m of src.matchAll(/\btrigger\(\s*'([a-z_]+)'/g))                 note(m[1], 'trigger');
    }

    assert.ok(sent.size > 0, 'no activity found at all - the patterns have gone stale');

    for (const [type, where] of sent) {
        assert.ok(PRESENCE_TYPES.includes(type),
                  `"${type}" is sent in ${where} but is not in PRESENCE_TYPES - `
                  + `the friends list would show the fallback sentence instead`);
    }
    for (const type of PRESENCE_TYPES) {
        assert.ok(sent.has(type),
                  `PRESENCE_TYPES carries "${type}", but nothing in the engine sends it - `
                  + `either the route was renamed or the entry is dead`);
    }
});

await ok('The tracked Steam files match what the trees would generate', async () => {
    // The generators are run BY HAND and their output is committed. Nothing
    // used to compare the two, so a changed hint shipped a stale .vdf: the
    // Steam overlay kept promising the per-tier gala the 6.2 rework abolished.
    // Same drift class as the simulator constants - so the same cure: hold the
    // committed file against the source of truth, per line.
    const { readFileSync } = await import('node:fs');
    const esc = (text) => text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

    const { achievements: dea } = await import('../src/data/de/data_achievements.js');
    const { achievements: ena } = await import('../src/data/en/data_achievements.js');
    const { de } = await import('../src/i18n/de.js');
    const { en } = await import('../src/i18n/en.js');

    for (const [file, tree, dict] of [
        ['german', dea, de],
        ['english', ena, en],
    ]) {
        const ach = readFileSync(new URL(`../build/steam/achievements/4487580_loc_${file}.vdf`, import.meta.url), 'utf-8');
        for (const a of tree) {
            assert.ok(ach.includes(`"${esc(a.title)}"`),
                      `${file} achievements .vdf: title of ${a.id} is stale - run tools/make-steam-achievements.mjs and re-upload`);
            assert.ok(ach.includes(`"${esc(a.hint)}"`),
                      `${file} achievements .vdf: hint of ${a.id} is stale - run tools/make-steam-achievements.mjs and re-upload`);
        }

        const pres = readFileSync(new URL(`../build/steam/presence/4487580_loc_${file}.vdf`, import.meta.url), 'utf-8');
        for (const [key, sentence] of Object.entries(dict).filter(([k]) => k.startsWith('presence.'))) {
            assert.ok(pres.includes(`"${esc(sentence)}"`),
                      `${file} presence .vdf: ${key} is stale - run tools/make-steam-presence.mjs and re-upload`);
        }
    }
});

await ok('Every achievement is in the Steam order, with title and hint', async () => {
    // Steamworks names achievements by their POSITION
    // (NEW_ACHIEVEMENT_1_7_NAME), and that position is NOT the one in the data
    // file - the three week achievements sit at the top there and at the bottom
    // in Steam. A new achievement that is not appended shifts every one after it:
    // each achievement in the shop would then carry its neighbour's name, in a
    // language nobody here reads.
    const { readFileSync } = await import('node:fs');
    const { achievements: dea } = await import('../src/data/de/data_achievements.js');
    const { achievements: ena } = await import('../src/data/en/data_achievements.js');

    const toolSource = readFileSync(new URL('./make-steam-achievements.mjs', import.meta.url), 'utf-8');
    const block = toolSource.slice(toolSource.indexOf('const STEAM_ORDER'), toolSource.indexOf('];', toolSource.indexOf('const STEAM_ORDER')));
    const order = [...block.matchAll(/'([a-z_]+)'/g)].map(m => m[1]);

    assert.equal(order.length, dea.length, 'STEAM_ORDER and the tree are of different lengths');
    assert.equal(new Set(order).size, order.length, 'an id stands twice in STEAM_ORDER');
    for (const pair of [['de', dea], ['en', ena]]) {
        const [name, tree] = pair;
        assert.deepEqual([...order].sort(), tree.map(a => a.id).sort(),
                         `${name}: STEAM_ORDER and the tree hold different achievements`);
        for (const a of tree) {
            assert.ok(a.title, `${name}: ${a.id} has no title`);
            assert.ok(a.hint,  `${name}: ${a.id} has no hint - desc would be a spoiler`);
        }
    }
});

console.log('Wiring:');

await ok('The start screen offers every language', async () => {
    // The switch in index.html is static markup, so nothing in the module graph
    // would notice if a language were added to LANGUAGES and forgotten there.
    // This is the only check that would. Since 6.1 the button carries a
    // data-action mark instead of an inline handler - src/actions.js.
    const { readFileSync } = await import('node:fs');
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    for (const lang of i18n.LANGUAGES) {
        assert.ok(html.includes(`data-lang="${lang}"`), `no button for ${lang}`);
        assert.ok(html.includes(`data-action="switchLanguage" data-arg="${lang}"`),
                  `not wired up: ${lang}`);
        assert.ok(html.includes(`html[lang="${lang}"] .lang-opt[data-lang="${lang}"]`),
                  `no highlight for ${lang}`);
    }
});

console.log('Recorded prose (recipes):');

/*
 * Since 6.0 a log line, a chat bubble, the ticker and the excuse record an
 * IDENTITY rather than a sentence, so they follow a language switch. The suite
 * lives here because the promise is a language promise, and it is the promise
 * that would break silently: a recipe that stops resolving does not throw, it
 * quietly shows the wrong language or nothing at all.
 */
const { renderRecipe, recipeKey, itemNameValue } = await import('../src/engine/recipe.js');
const { loadCore, ensure } = await import('../src/data.js');

const inBoth = async (recipe) => {
    const out = {};
    for (const lang of ['de', 'en']) {
        await i18n.useLanguage(lang);
        await loadCore(lang);
        await ensure('items', 'special', 'coffee', 'excuses', 'newsTicker');
        out[lang] = renderRecipe(recipe);
    }
    return out;
};

await ok('A reference into the data tree follows the language', async () => {
    const r = await inBoth({ ref: { p: 'items', i: 'donut', path: ['use', 'log'] } });
    assert.ok(r.de && r.en, 'one side delivered nothing');
    assert.notEqual(r.de, r.en, 'the reference delivers the same in both trees');
});

await ok('A random draw comes back as the same draw', async () => {
    // The index is recorded, not the result - both trees carry the same list
    // lengths, which lint-parity enforces.
    const r = await inBoth({ ref: { p: 'special', path: ['leet', 1] } });
    assert.ok(r.de.startsWith('13:37') && r.en.startsWith('13:37'), 'not the same line');
    assert.notEqual(r.de, r.en);
});

await ok('A value inside the sentence is resolved with it', async () => {
    const r = await inBoth({ k: 'log.item.found', v: { item: itemNameValue('donut') } });
    assert.ok(r.de.includes('Donut'), r.de);
    assert.ok(r.en.includes('doughnut'), r.en);
});

await ok('A recipe inside a recipe resolves through both levels', async () => {
    const r = await inBoth({ k: 'log.item.cooldown',
                             v: { line: { k: 'item.cooldown.fallback', v: { item: itemNameValue('donut') } },
                                  wait: 5 } });
    assert.ok(r.de.includes('Donut') && r.en.includes('doughnut'), JSON.stringify(r));
    assert.notEqual(r.de, r.en);
});

await ok('A line from 5.x stays put and does not switch', async () => {
    const r = await inBoth({ msg: 'A line from an old save' });
    assert.equal(r.de, r.en, 'a literal must not switch');
    assert.equal(r.de, 'A line from an old save');
});

await ok('A recipe into nothing is dropped rather than guessed at', async () => {
    // Content moves between versions. Better one line fewer than a sentence in
    // the language the player has just switched away from.
    for (const broken of [{ ref: { i: 'gibt_es_nicht', path: ['x'] } },
                          { k: 'does.not.exist' },
                          { k: 'log.item.found', v: { item: { ref: { i: 'gone', path: ['t'] } } } }]) {
        assert.equal(renderRecipe(broken), null, JSON.stringify(broken));
    }
    // And a recipe that also carried a sentence does NOT take it. Without this
    // line the probe would not notice the old fallback coming back: the three
    // above carry none at all, so there would be nothing to reach for.
    assert.equal(renderRecipe({ ref: { i: 'gone', path: ['x'] }, msg: 'an old sentence' }), null,
                 'a recipe falls back on a stored sentence again');
    assert.equal(renderRecipe({ k: 'does.not.exist', msg: 'an old sentence' }), null,
                 'a key falls back on a stored sentence again');
});

await ok('The duplicate guard compares identities, not sentences', async () => {
    const a = { k: 'log.item.found', v: { item: 'Donut' } };
    const b = { k: 'log.item.found', v: { item: 'Donut' } };
    const c = { k: 'log.item.found', v: { item: 'Hammer' } };
    assert.equal(recipeKey(a), recipeKey(b), 'the same event counts as different');
    assert.notEqual(recipeKey(a), recipeKey(c), 'two events are folded into one');
});

await ok('A switch in mid-load keeps the pool, and keeps it in the new tree', async () => {
    // The race the diary was found through. setLanguage() empties DB, clears
    // `pending` and reloads what it saw - and it used to look only at what had
    // already ARRIVED. A pool still in flight was then either dropped, or filed
    // under the OLD tree by the `forLanguage === language` guard in ensure().
    // Fourteen pools recover at their call site. The diary has none, so it
    // stayed empty for the whole session: "No entry. The day was long enough."
    const { ensure, setLanguage, DB, currentLanguage } = await import('../src/data.js');
    if (currentLanguage() !== 'de') await setLanguage('de');
    await i18n.useLanguage('de');
    await ensure('board');
    const germanBefore = JSON.stringify(DB.board).slice(0, 300);

    delete DB.board;
    const inFlight = ensure('board');        // deliberately NOT awaited
    await setLanguage('en');                  // switched right into it
    await inFlight.catch(() => {});
    await new Promise(r => setTimeout(r, 30));

    assert.ok(DB.board, 'the pool was dropped by the switch and never asked for again');
    assert.notEqual(JSON.stringify(DB.board).slice(0, 300), germanBefore,
                    'the pool survived the switch but stayed in the old tree');

    await setLanguage('de');
    await i18n.useLanguage('de');
});
await ok('setLanguage counts what is in flight, not only what has arrived', async () => {
    // The check above depends on timing; this one does not.
    const { readFileSync } = await import('node:fs');
    const src = readFileSync(new URL('../src/data.js', import.meta.url), 'utf-8');
    const fn = src.slice(src.indexOf('export async function setLanguage'));
    assert.ok(/POOL_NAMES\.filter\(name => DB\[name\] \|\| pending\[name\]\)/.test(fn),
              'setLanguage looks only at the finished pools again');
});

await ok('The end screen follows a language switch', async () => {
    // The three forms in which an end or night screen holds its lines. Each has
    // to say something different in the two trees - if it did not, the screen
    // would be frozen and nobody would notice.
    const endTitle = await inBoth({ k: 'end.weekTitle' });
    assert.ok(endTitle.de && endTitle.en, 'one side delivered nothing');
    assert.notEqual(endTitle.de, endTitle.en, 'the title does not switch along');

    // A sentence in a sentence in a sentence: the week note wraps the lead, and
    // the weekday sits inside it as a recipe of its own.
    const weekLead = await inBoth({ k: 'week.endsOn',
                                    v: { base: { k: 'end.rageQuit' }, day: { k: 'week.day.wed' } } });
    assert.notEqual(weekLead.de, weekLead.en, 'the lead does not switch along');
    assert.ok(weekLead.de.includes('Mittwoch'), weekLead.de);
    assert.ok(weekLead.en.includes('Wednesday'), weekLead.en);

    // And the capitals belong to the screen, not to the dictionary entry: the
    // night headline used to shout its date through .toUpperCase(), which a
    // finished sentence could still do and a recipe does through `up`.
    const nightTitle = await inBoth({ k: 'week.night.title', v: { day: { k: 'week.day.tue', up: true } } });
    assert.ok(nightTitle.de.includes('DIENSTAG'), nightTitle.de);
    assert.ok(nightTitle.en.includes('TUESDAY'), nightTitle.en);
});

await ok('The company pages follow a language switch', async () => {
    // buildIntranet() decides ONCE what the pages are about and writes down
    // indices and keys. The words are looked up while the page is drawn - so
    // the switch below rebuilds nothing at all, and the pages come out in the
    // other language anyway. That is the whole point of the split.
    const { portal } = await import('../src/engine/engine_portal.js');
    const { state } = await import('../src/engine/engine_state.svelte.js');
    const { intranetPages } = await import('../src/engine/intranet_pages.js');
    const shell = {
        state, ...portal,
        careerStats: () => ({ streak: 0, streakBest: 0, survived: 0, rage: 0, warningsChef: 0, ventSaves: 0 }),
        difficultyKey: () => 'normal',
    };

    await i18n.useLanguage('de');
    await loadCore('de');
    await ensure('intranet', 'portal');
    // a day with something to write about, one thing booked and one vote cast
    Object.assign(state, { time: 15 * 60, answers: { boss_fire: [0, 1, 600] } });
    Object.assign(state.portal, { votes: { 0: [0, 1] }, room: { id: 'arche', until: 900 }, ticket: 'slow', asked: ['holiday'] });
    shell.buildIntranet();
    const decided = JSON.stringify(state.intranetData);
    const de = JSON.parse(JSON.stringify(intranetPages()));

    await i18n.useLanguage('en');
    await loadCore('en');
    await ensure('intranet', 'portal');
    const en = JSON.parse(JSON.stringify(intranetPages()));   // NOT rebuilt

    assert.equal(JSON.stringify(state.intranetData), decided,
                 'the decisions changed - only the words were supposed to');
    for (const page of ['dashboard', 'hr', 'canteen', 'impressum']) {
        assert.notEqual(JSON.stringify(de[page].page), JSON.stringify(en[page].page),
                        `the ${page} page did not switch along`);
    }
    assert.notEqual(JSON.stringify(de.kpi), JSON.stringify(en.kpi), 'the key figure did not switch along');
    assert.equal(de.feed.length, en.feed.length, 'the feed changed size');
    assert.equal(de.news.length, 1, 'the house wrote nothing');
    for (const part of ['news', 'feed', 'survey', 'people', 'room', 'ticket', 'breaking', 'header', 'traces'])
        assert.notEqual(JSON.stringify(de[part]), JSON.stringify(en[part]), `the portal's ${part} did not switch along`);
    assert.equal(de.hr.notes.length, en.hr.notes.length, 'the personnel file changed size');
});

await ok('No recorded field holds a finished sentence any more', async () => {
    // The rule all of this rests on: the state holds the identity, the display
    // renders. A field that stores prose again breaks it quietly.
    const { freshDay, state } = await import('../src/engine/engine_state.svelte.js');
    const day = freshDay();
    for (const key of ['activeNews']) {
        assert.ok(!(typeof day[key] === 'string' && day[key].length),
                  `${key} holds text again instead of an identity`);
    }
    // The box of excuses holds places in the list, and what he has said is ids.
    assert.deepEqual([day.excuseOffer, day.excuseFor, day.excuseEar, day.lies, day.fled], [null, null, null, [], {}]);
    assert.deepEqual(day.board, { own: {}, lists: {}, slips: {}, seen: [] }, 'the board holds notes instead of ids');
    assert.equal(state.boardVisit, null);

    // And the end screen, the last one to hold prose until 6.1: the two blocks
    // that used to arrive as HTML are snapshot fields now. A state that does not
    // carry them is a state in which showEnd() could put text back.
    for (const key of ['balance', 'party']) {
        assert.ok(key in state.modal, `state.modal no longer carries ${key}`);
    }
});

await ok('No type size is written in pixels', async () => {
    // The text-size setting works on the ROOT font size, because Tailwind
    // sizes type in rem (see the note in app.css). A size written in px is
    // therefore the one thing that setting cannot reach - and up to 6.3 the
    // 155 of them were exactly the small print that needed it most: the log,
    // the handbook, the setting descriptions, the badges.
    const { readFileSync, readdirSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    // Resolved against this file, not the working directory: run from
    // anywhere but the repository root, walk('src') found nothing and the
    // check passed on an empty list.
    const root = fileURLToPath(new URL('..', import.meta.url));
    const files = ['index.html'];
    const walk = (dir) => {
        for (const entry of readdirSync(root + dir, { withFileTypes: true })) {
            const p = dir + '/' + entry.name;
            if (entry.isDirectory()) walk(p);
            else if (/\.(svelte|js|html|css)$/.test(entry.name)) files.push(p);
        }
    };
    walk('src');

    const offenders = [];
    for (const file of files) {
        let src = readFileSync(root + file, 'utf8');
        // A stylesheet is read without its comments: the note in app.css
        // RECOUNTS the 155 px sizes 6.4 converted, down to "text-[8px] to
        // text-[17px]", and a check that reads its own history as a finding
        // forces the history to be deleted. Only .css, where every comment
        // has this one shape - doing it to .svelte would let a /* inside a
        // string swallow real markup.
        if (file.endsWith('.css')) src = src.replace(/\/\*[\s\S]*?\*\//g, '');
        // leading-[] as well as text-[]: a line-height in px beside type in
        // rem does not just fail to scale, it DRIFTS - the diary's lines are
        // ruled by a background gradient and the text sits on them, so the
        // two have to be in the same unit or large text walks off the paper.
        for (const hit of src.matchAll(/(?:text|leading)-\[\d+px\]/g)) {
            offenders.push(`${file}: ${hit[0]}`);
        }
        // The stylesheet too, which the Tailwind form above cannot see. It
        // held seven of them - the key caps, the achievement toast, the
        // inventory glyph - all of them small print, which is the text the
        // setting exists for. The setting's OWN root sizes are the one
        // legitimate px here: they are what everything else is relative to.
        for (const line of src.split('\n')) {
            if (/html\.text-size-/.test(line)) continue;
            for (const hit of line.matchAll(/font-size:\s*[\d.]+px/g)) {
                offenders.push(`${file}: ${hit[0]}`);
            }
        }
    }
    assert.deepEqual(offenders, [], 'type sizes in px do not follow the text-size setting');
});

await ok('Small print stays readable on the dark panels', async () => {
    // Measured on nine screens with a contrast scanner: slate-500 on the dark
    // panels came out at 3.0 to 3.8 against the 4.5 small text needs, and it
    // was the colour of nearly every hint, counter and caption - 84 findings
    // in the archive alone. Under it sat text at 8 and 9 px, the inventory's
    // captions among it. Both were lifted to slate-400 and 10 px, and both
    // come back one convenient class at a time unless something says no.
    //
    // No exceptions. The noticeboard had one until its papers turned out to
    // run to pink and grey, and slate-500 failed on one of them; the intranet
    // had one on the belief that it is a white web page - it is dark like
    // everything else, and its grey measured 3.0 on every page. Both are
    // checked like every other file now.
    // slate-600 is not checked here - on the dark panels it is left only on
    // separators, disabled controls and the vending machine's gutter, and
    // telling those from text is a judgement, not a pattern.
    const { readFileSync, readdirSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const root = fileURLToPath(new URL('..', import.meta.url));
    const files = ['index.html'];
    const walk = (dir) => {
        for (const entry of readdirSync(root + dir, { withFileTypes: true })) {
            const p = dir + '/' + entry.name;
            if (entry.isDirectory()) walk(p);
            else if (/\.(svelte|js|html|css)$/.test(entry.name)) files.push(p);
        }
    };
    walk('src');
    const SMALLEST = 0.625;   // rem, 10 px at the default text size

    const offenders = [];
    for (const file of files) {
        let src = readFileSync(root + file, 'utf8');
        // Stylesheet comments out, for the reason given in the px check above -
        // their line breaks kept, or every finding below one names the wrong line.
        if (file.endsWith('.css')) src = src.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ''));
        src.split('\n').forEach((line, i) => {
            const at = `${file}:${i + 1}`;
            for (const hit of line.matchAll(/\btext-slate-500\b/g)) offenders.push(`${at} ${hit[0]}`);
            for (const hit of line.matchAll(/\btext-\[([\d.]+)rem\]/g)) {
                if (Number(hit[1]) < SMALLEST) offenders.push(`${at} ${hit[0]}`);
            }
            for (const hit of line.matchAll(/font-size:\s*([\d.]+)rem/g)) {
                if (Number(hit[1]) < SMALLEST) offenders.push(`${at} ${hit[0]}`);
            }
        });
    }
    assert.deepEqual(offenders, [],
        'small print: slate-400 or lighter on the panels, darker ink on paper, nothing under 10 px');
});

await ok('Every element a component mounts into is empty in the markup', async () => {
    // mount() APPENDS to its target, it does not replace what stands there.
    // The global statistics carried a "Connecting to Steam servers..." line
    // inside theirs, and from the day it was mounted that line stood above
    // the figures once they had arrived - 6.4 shipped it. The component
    // brings its own loading state; the markup must bring nothing.
    const { readFileSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const root = fileURLToPath(new URL('..', import.meta.url));
    // Comments may stay inside a target - they explain, and render nothing.
    const html = readFileSync(root + 'index.html', 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const main = readFileSync(root + 'src/main.js', 'utf8');
    const ids = [...main.matchAll(/^mount\([^\n]*getElementById\('([a-z0-9-]+)'\)/gm)].map(m => m[1]);
    assert.ok(ids.length >= 20, `only ${ids.length} mount targets found - has main.js changed shape?`);

    const offenders = [];
    for (const id of ids) {
        const open = html.match(new RegExp(`<([a-z0-9]+)\\b[^>]*\\bid="${id}"[^>]*>`));
        if (!open) { offenders.push(`#${id}: not in index.html`); continue; }
        const rest = html.slice(open.index + open[0].length);
        if (!new RegExp(`^\\s*</${open[1]}>`).test(rest)) {
            offenders.push(`#${id}: ${rest.trim().slice(0, 60).replace(/\s+/g, ' ')}`);
        }
    }
    assert.deepEqual(offenders, [], 'a mount target carries markup the component will never replace');
});

await ok('A status line stands empty in the markup, and no text waits behind opacity-0', async () => {
    // Text hidden by opacity alone is still there: a long press selects it, a
    // screen reader reads it, find-in-page lands on it. The export dialog
    // carried "Code copied!" under its button that way from the start, and on
    // a phone a long press below the button selected the invisible line -
    // Copy then put that line on the clipboard instead of the code. A line
    // that appears later is written when it appears (engine_ui.sayCodeLine).
    const { readFileSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const root = fileURLToPath(new URL('..', import.meta.url));
    const html = readFileSync(root + 'index.html', 'utf8').replace(/<!--[\s\S]*?-->/g, '');

    const offenders = [];
    const empty = (open, label) => {
        const rest = html.slice(open.index + open[0].length);
        if (!new RegExp(`^\\s*</${open[1]}>`).test(rest)) {
            offenders.push(`${label}: ${rest.trim().slice(0, 50).replace(/\s+/g, ' ')}`);
        }
    };
    let statusLines = 0;
    for (const open of html.matchAll(/<([a-z0-9]+)\b[^>]*>/g)) {
        const cls = (open[0].match(/\bclass="([^"]*)"/) || [, ''])[1].split(/\s+/);
        const id = (open[0].match(/\bid="([^"]*)"/) || [, '?'])[1];
        if (/\brole="status"/.test(open[0])) { statusLines++; empty(open, `#${id} (role=status)`); }
        else if (cls.includes('opacity-0')) empty(open, `#${id} (opacity-0)`);
    }
    for (const id of ['export-msg', 'import-msg']) {
        assert.match(html, new RegExp(`<div id="${id}" role="status"`), `#${id} is no longer a status line`);
    }
    assert.ok(statusLines >= 2, `only ${statusLines} status lines found`);
    assert.deepEqual(offenders, [], 'text stands in the markup where the player cannot see it');
});

await ok('A flex item that wraps long words can shrink, and a clipped one in a capped column cannot', async () => {
    // A flex item keeps min-width:auto, so it refuses to shrink below its
    // longest UNBREAKABLE word - and overflow-wrap:break-word does not lower
    // that minimum, it only breaks once the box is already narrow enough.
    // Put wrapping prose inside a flex-1 child and one long token blows the
    // box out of its parent in silence: the coffee machine's 84-character
    // 'ERROR 418.666.KICK_DETECTED...' pushed the event text to 887px inside
    // a 275px parent on a phone, and body carries overflow-hidden, so the
    // sentence was not scrollable, it was cut off. The mail and the phone
    // had it too, in their reply rows. Three places, 0 errors, 0 warnings.
    //
    // The remedy is min-w-0 on the flex child. A child that carries an
    // overflow of its own needs nothing: a non-visible overflow in either
    // axis removes the automatic minimum by itself, which is why the
    // handbook's scrolling page measured sound and the reply rows did not.
    //
    // EVERY flex item on the way up, not just the flex-1 ones: flex-shrink
    // is 1 by default, so they all want to shrink and min-width:auto stops
    // them all. Reading only flex-1 found the mail's reply ROW and left the
    // span inside it standing at 322px in a 283px parent - the fix moved the
    // overflow one level down and changed nothing on screen.
    const { readFileSync, readdirSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const root = fileURLToPath(new URL('..', import.meta.url));

    const files = ['index.html'];
    const walk = (dir) => {
        for (const entry of readdirSync(root + dir, { withFileTypes: true })) {
            const p = dir + '/' + entry.name;
            if (entry.isDirectory()) walk(p);
            else if (/\.svelte$/.test(entry.name)) files.push(p);
        }
    };
    walk('src');

    // Nothing here is self-closing in HTML terms, so they never open a scope.
    const VOID = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'source',
                          'path', 'circle', 'rect', 'line', 'use', 'area']);
    // A tag ends at the first > that is outside both an attribute string and
    // a {} expression. onclick={(e) => ...} and class="{a ? 'x' : 'y'}" each
    // carry a character a plainer scan would stop at, and stopping early
    // hands back half a class list - which reads as "no flex-1 here".
    function* tags(src) {
        let i = 0;
        while (i < src.length) {
            const lt = src.indexOf('<', i);
            if (lt < 0) return;
            if (!/[A-Za-z/]/.test(src[lt + 1] || '')) { i = lt + 1; continue; }
            let j = lt + 1, depth = 0, quote = null;
            for (; j < src.length; j++) {
                const c = src[j];
                if (quote) { if (c === quote) quote = null; continue; }
                if (c === '"' || c === "'") { if (depth === 0) quote = c; continue; }
                if (c === '{') depth++;
                else if (c === '}') depth--;
                else if (c === '>' && depth === 0) break;
            }
            const raw = src.slice(lt, j + 1);
            yield {
                raw,
                name: (raw.match(/^<\/?\s*([A-Za-z][\w:-]*)/) || [, ''])[1],
                close: raw[1] === '/',
                self: /\/>$/.test(raw),
                line: src.slice(0, lt).split('\n').length,
            };
            i = j + 1;
        }
    }
    const classOf = (raw) => {
        const at = raw.indexOf('class=');
        if (at < 0) return '';
        const q = raw[at + 6];
        if (q !== '"' && q !== "'") return '';
        let depth = 0;
        for (let k = at + 7; k < raw.length; k++) {
            const c = raw[k];
            if (c === '{') depth++;
            else if (c === '}') depth--;
            else if (c === q && depth === 0) return raw.slice(at + 7, k);
        }
        return '';
    };

    // A class name stands alone between spaces, quotes or braces - the
    // quotes because a Tailwind list often lives inside a {} expression.
    const has = (cls, names) =>
        new RegExp(`(?:^|[\\s'"\`{}])(?:${names})(?:[\\s'"\`{}]|$)`).test(cls);
    const WRAP     = 'break-words|wrap-break-word|truncate';
    const OVERFLOW = 'overflow(?:-[xy])?-(?:hidden|auto|scroll|clip)|truncate';
    const CROSS    = 'items-(?:start|end|center)';
    // Horizontal at least at one breakpoint: on a column main axis the
    // automatic minimum is min-height, and width cannot overflow.
    const rowFlex = (cls) =>
        has(cls, 'flex|inline-flex') &&
        (!has(cls, 'flex-col') || /(?:^|[\s'"`{}])[a-z0-9]+:flex-row(?:[\s'"`{}]|$)/.test(cls));

    const offenders = [];
    const squeezed = [];
    for (const file of files) {
        const src = readFileSync(root + file, 'utf8');
        const stack = [];
        for (const tag of tags(src)) {
            if (tag.close) {
                for (let i = stack.length - 1; i >= 0; i--) {
                    if (stack[i].name === tag.name) { stack.length = i; break; }
                }
                continue;
            }
            const cls = classOf(tag.raw);
            // The other axis, the other way round. In a column with a capped
            // height the scrolling child is the one meant to give way - but a
            // sibling with a clipped overflow has lost its automatic
            // min-height as well, so it gives way too. The chronicle's
            // header, clipped for its wood grain, was squeezed to 59 of its
            // 108px: the title cut, the motto gone. shrink-0 holds such a
            // child; flex-1 or min-h-0 says it is the one meant to give.
            const holder = stack[stack.length - 1];
            if (holder && has(holder.cls, 'flex') && has(holder.cls, 'flex-col')
                && /(?:^|[\s'"`{}])(?:[a-z0-9]+:)?(?:max-h|h)-/.test(holder.cls)
                && has(cls, 'overflow(?:-[xy])?-(?:hidden|clip)')
                && !has(cls, 'shrink-0|flex-none|flex-1|grow|flex-auto|min-h-0')) {
                squeezed.push(`${file}:${tag.line} <${tag.name}> clips its overflow in a column `
                            + `with a capped height and has no shrink-0`);
            }
            if (has(cls, WRAP)) {
                // The other way a flex box refuses to shrink: on the CROSS
                // axis an item is only as wide as its container while the
                // alignment is stretch. items-end makes it content-sized
                // instead, and then max-width is the only thing holding it.
                // The phone's outgoing bubble hung 129px off the left edge
                // of the device that way, while min-w-0 on everything above
                // it measured sound - the parent had shrunk, the bubble had
                // not. max-w-full is the remedy there.
                const outerParent = stack[stack.length - 1];
                if (outerParent && has(outerParent.cls, 'flex|inline-flex')
                    && has(outerParent.cls, 'flex-col') && has(outerParent.cls, CROSS)
                    && !has(cls, 'max-w-full') && !has(cls, OVERFLOW)) {
                    offenders.push(`${file}:${tag.line} <${tag.name}> wraps prose under a `
                                 + `cross-axis alignment without max-w-full`);
                }
                // The wrapping element itself can be the flex item.
                const chain = [...stack, { name: tag.name, cls, line: tag.line }];
                chain.forEach((el, i) => {
                    const parent = i === 0 ? null : chain[i - 1];
                    if (!parent || !rowFlex(parent.cls)) return;
                    if (!has(el.cls, 'min-w-0') && !has(el.cls, OVERFLOW)) {
                        offenders.push(`${file}:${el.line} <${el.name}> is a flex item without `
                                     + `min-w-0 and holds wrapping prose (line ${tag.line})`);
                    }
                });
            }
            if (!tag.self && !VOID.has(tag.name)) stack.push({ name: tag.name, cls, line: tag.line });
        }
    }
    assert.deepEqual([...new Set(offenders)], [],
        'a flex child that holds wrapping prose cannot shrink without min-w-0');
    assert.deepEqual(squeezed, [],
        'a clipped child of a capped column is squeezed along with the scroller');
});

await ok("The notebook's page markers fit a phone in both languages, and give no height to a scrollbar", async () => {
    // The strip is 40px high, cannot scroll vertically and aligns its markers
    // to the bottom. A classic scrollbar - a desktop browser or the Steam
    // window made narrow - takes its 15px out of those 40, so the markers
    // were pushed up and the open one lost the top of its label. It showed
    // at 360px, where the four were 17px wider than the strip; at 375 by 2.
    // Overlay scrollbars on a phone take no room, which is why nobody saw it.
    const { readFileSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const root = fileURLToPath(new URL('..', import.meta.url));
    const view = readFileSync(root + 'src/components/KnowledgeView.svelte', 'utf8');
    const html = readFileSync(root + 'index.html', 'utf8');

    // A strip that clips vertically and scrolls sideways has a scrollbar
    // with nowhere to go but into its own content. Any of them, not just
    // this one - it is the only one today.
    const strips = [];
    for (const file of ['index.html', 'src/components/KnowledgeView.svelte']) {
        const src = file === 'index.html' ? html : view;
        for (const m of src.matchAll(/class="([^"]*\boverflow-x-(?:auto|scroll)\b[^"]*)"/g)) {
            if (/\boverflow-y-(?:hidden|clip)\b/.test(m[1]) && !/\[scrollbar-width:none\]/.test(m[1])) {
                strips.push(`${file}: ${m[1].slice(0, 70)}`);
            }
        }
    }
    assert.deepEqual(strips, [], 'a strip that cannot scroll vertically shows a scrollbar that eats its height');

    // Spacing on the Tailwind scale, 0.25rem = 4px. The unprefixed value is
    // the phone's; an sm: one belongs to a screen with room to spare.
    const step = (cls, name) => {
        const m = cls.match(new RegExp(`(?:^|\\s)${name}-([\\d.]+)(?:\\s|$)`));
        assert.ok(m, `no ${name}-* in "${cls.slice(0, 60)}..."`);
        return Number(m[1]) * 4;
    };
    const row = view.match(/class="([^"]*\boverflow-x-auto\b[^"]*)"/)[1];
    const tab = view.match(/onclick=\{\(\) => switchCat\(c\.id\)\}[\s\S]*?class="([^"]*)"/)[1];
    const overlay = html.match(/id="knowledge-modal"[^>]*class="([^"]*)"/)[1];
    const cover = html.match(/class="(notebook-cover[^"]*)"/)[1];
    const close = html.match(/data-action="closeKnowledge"[^>]*class="([^"]*)"/)[1];

    const size = Number(tab.match(/text-\[([\d.]+)rem\]/)[1]) * 16;
    const track = /(?:^|\s)tracking-normal(?:\s|$)/.test(tab) ? 0
        : Number((tab.match(/(?:^|\s)tracking-\[([\d.]+)em\]/) || assert.fail('no phone tracking on the markers'))[1]);
    // JetBrains Mono: every glyph is 600 units of 1000 wide.
    const ADVANCE = 0.6;
    const PHONE = 320;   // the narrowest still in use, iPhone SE (1st)
    const strip = PHONE - 2 * step(overlay, 'p') - 2 * step(cover, 'px');

    // The close button sits over the strip's right end; the end padding has
    // to keep the last marker out from under it.
    const intrusion = step(close, 'right') + step(close, 'w') - step(cover, 'px');
    assert.ok(step(row, 'pr') >= intrusion,
        `the strip ends ${step(row, 'pr')}px short of its edge, the close button reaches ${intrusion}px in`);

    for (const lang of ['de', 'en']) {
        const dict = readFileSync(root + `src/i18n/${lang}.js`, 'utf8');
        const labels = ['team', 'person', 'place', 'matter'].map(id =>
            dict.match(new RegExp(`'knowledge\\.cat\\.${id}':\\s*'([^']+)'`))[1]);
        const widths = labels.map(l => [...l].length * size * (ADVANCE + track) + 2 * step(tab, 'px'));
        const need = step(row, 'pl') + widths.reduce((a, b) => a + b, 0)
                   + (labels.length - 1) * step(row, 'gap') + step(row, 'pr');
        assert.ok(need <= strip,
            `${lang}: the markers ${labels.join(' ')} need ${need.toFixed(1)}px, a ${PHONE}px phone gives the strip ${strip}`);
    }
});

await ok("The end screen's markers fit its page, all five of them, in both languages", async () => {
    // After a gala in a theme week there are five, and a flex item with
    // min-width 0 is cut off without a word: 'Wochenmappe' and 'Tagesverlauf'
    // lost their last letters in every window up to 1400px. Measured in the
    // pixel font, 27 letters are what the narrowest column takes.
    const { readFileSync } = await import('node:fs');
    const { fileURLToPath } = await import('node:url');
    const root = fileURLToPath(new URL('..', import.meta.url));
    const end = readFileSync(root + 'src/components/EndScreen.svelte', 'utf8');
    const LETTERS = 27, CARD = 41.25 * 16, PAGE = 26 * 16;
    for (const lang of ['de', 'en']) {
        const dict = readFileSync(root + `src/i18n/${lang}.js`, 'utf8');
        const labels = ['party', 'theme', 'diary', 'chart', 'log'].map(id => dict.match(new RegExp(`'end\\.toggle\\.${id}':\\s*'([^']+)'`))[1]);
        assert.ok(labels.join('').length <= LETTERS, `${lang}: the markers ${labels.join(' ')} have more than ${LETTERS} letters between them`);
    }
    // the card cannot give way, so below this width the page goes under it
    const stacked = Number(end.match(/@media \(max-width: (\d+)px\) \{\s*\.end, \.alone/)[1]), low = Number(end.match(/@media \(min-width: (\d+)px\) and \(max-height/)[1]);
    assert.ok(stacked + 1 >= CARD + 20 + PAGE + 48, `side by side from ${stacked + 1}px on, and the page is narrower than ${PAGE}px there`);
    assert.equal(low, stacked + 1, 'the rules of a low window and those of a narrow one meet nowhere');
    assert.match(end, /\.leaves \{[^}]*container-type: inline-size/);
    assert.match(end, /@container \(max-width: \d+rem\) \{ \.end \.flags/);
    // the curve keeps its whole name where there is room: over it, and on the shared card
    for (const file of ['src/components/DayChart.svelte', 'src/engine/engine_ui.js']) {
        const src = readFileSync(root + file, 'utf8');
        assert.ok(src.includes("t('end.curve')") && !src.includes("t('end.toggle.chart')"), `${file} has the marker's short name for a heading`);
    }
});

console.log(`\n${passed} checks passed.`);
