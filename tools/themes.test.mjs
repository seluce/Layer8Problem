// The theme weeks (8.3): which one comes, what it hands out, what it shows.
// A suite of its own, because none of it needs the big bench of week-flow.
// Run: node --conditions browser --import ./tools/register.mjs tools/themes.test.mjs [--lang=en]
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const store = new Map();
globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: k => store.delete(k) };
globalThis.window = globalThis;
globalThis.window.matchMedia = () => ({ matches: false });
const el = () => ({ textContent: '', innerHTML: '', id: '', classList: { add() {}, remove() {}, toggle() {}, contains: () => false } });
globalThis.document = { getElementById: el, querySelectorAll: () => [], hidden: false, addEventListener() {}, documentElement: { lang: '' } };

const LANG = (process.argv.find(a => a.startsWith('--lang=')) ?? '').split('=')[1] || 'de';
const { DB, ensure, loadCore, POOL_NAMES } = await import('../src/data.js');
await loadCore(LANG);
await ensure(...POOL_NAMES);
const T = await import('../src/engine/themes.js');
const F = await import('../src/engine/theme_folder.js');
const { state, freshDay } = await import('../src/engine/engine_state.svelte.js');
const { core } = await import('../src/engine/engine_core.js');
const { events } = await import('../src/engine/engine_events.js');
const { week } = await import('../src/engine/engine_week.js');
const { hooks } = await import('../src/engine/engine_hooks.js');
const { inventory } = await import('../src/engine/engine_inventory.js');
const { scores } = await import('../src/engine/engine_scores.js');
const { stage } = await import('../src/engine/engine_stage.js');
const { themeLine } = await import('../src/engine/portal.js');
const { themedNote, wallOf } = await import('../src/engine/board.js');
const { themeWeeks } = await import('../src/engine/engine_themes.js');
const { ui } = await import('../src/engine/engine_ui.js');
const { renderRecipe } = await import('../src/engine/recipe.js');
const { useLanguage } = await import('../src/i18n/i18n.svelte.js');
await useLanguage(LANG);
const srcOf = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');

let passed = 0;
const ok = async (name, fn) => { await fn(); passed++; console.log('  ✓ ' + name); };

const open = new Set(), idOf = t => (typeof t === 'string' ? t : t?.id ?? 'el');
const engine = {
    state, ...core, ...events, ...week, ...scores, ...inventory, ...hooks, ...stage, ...themeWeeks,   // the stage's bridge keeps the answers
    showOverlay: t => open.add(idOf(t)), hideOverlay: t => open.delete(idOf(t)), isOverlayOpen: t => open.has(idOf(t)),
    showModal: ui.showModal, dismissModal: ui.dismissModal, windowOverTerminal: ui.windowOverTerminal, closeDayWindows() {},
    showEnd: ui.showEnd, inTheHouse: pool => pool, playBootSequence: cb => cb(), generateDiaryEntry: () => null,
    phoneLayout: () => false,               // asked on a timer of the chat, which a busy machine lets run out
};
for (const name of ['renderHeader', 'updateUI', 'disableButtons', 'setTerminalIdle', 'setTerminalMorning', 'showFloatingText', 'reportImpact', 'animateItemToBackpack',
    'playMusic', 'stopMusic', 'duckMusic', 'playAudio', 'updatePresence', 'closeSettings', 'updatePhoneVisibility', 'checkForNews', 'renderTerminal', 'setTerminalEvent', 'setTerminalResult',
    'log', 'unlockAchievement', 'hushNarration', 'narrate', 'narrateWindow', 'loadAhead', 'pauseNarration', 'resumeNarration', 'followPhone', 'syncRun', 'submitWeekScore', 'submitDayScore'])
    engine[name] = () => {};

/** A career with `nth` weeks behind it begins a week that has the theme `id`. */
const weekOf = (id, over = {}) => {
    Object.assign(state, freshDay(1.0));
    open.clear(); state.modal = { open: false }; state.isPartyMode = false;
    state.archive.themes = T.freshThemes(1); state.fastChat = true;
    engine.startWeek('normal');
    state.week.theme = { id, nth: 0, from: 0, career: 11, seed: 5, opened: 0, told: 0, ...over };
};
/** Today's chat, answered with the n-th button. */
const errand = async (n = 0) => {
    state.activeEvent = false; state.isEmailOpen = false;
    await engine.handleSideQuest();
    const ev = state.currentPhoneEvent;
    if (!ev || ev.kind !== 'phone') return null;
    engine.openPhone();
    for (let i = 0; i < 60 && !state.phone.outcome; i++) { engine.hurryPhone(); const o = state.phone.options[n]; if (o) engine.handlePhoneChoice(o.t, o.next, o.rem, o.at ?? n); }
    const out = state.phone.outcome;
    engine.leaveChat();
    return [ev.id, out];
};

console.log(`The theme weeks (${LANG}):`);

await ok('Every second week has one, the visit first, all four before one comes again, and no case twice in two rounds', () => {
    for (const seed of [1, 77, 1798651777753]) {
        let at = T.freshThemes(1), order = [];
        const seen = [];
        for (let w = 0; w < 17; w++) {
            let theme; [theme, at] = T.takeTheme(at, seed, w * 13);
            order.push(theme?.id ?? null);
            if (!theme) continue;
            seen.push(...T.castOf(theme).map(name => T.caseChat(theme.id, name)));
            for (let day = 2; day <= 5; day++) at = T.nextCase(at, theme, day);
        }
        assert.ok(order.every((id, i) => (i % 2 ? id : id === null)), `not every second week: ${order}`);
        const ids = order.filter(Boolean);
        assert.equal(ids[0], 'visit');
        assert.deepEqual([...new Set(ids.slice(0, 4))].sort(), [...T.THEME_IDS].sort());
        assert.deepEqual(ids.slice(0, 4), ids.slice(4, 8), 'the round is not the same again');
        assert.equal(new Set(seen).size, 32, 'a case came twice before the others had come');
    }
    const orders = new Set([...Array(40).keys()].map(s => [1, 2, 3].map(n => T.themeAt(s, n)).join()));
    assert.ok(orders.size >= 4, 'every career has the themes in the same order');
});

await ok('A week lost early leaves its cases for the next time, and the week after it has a theme as well', () => {
    let [theme, at] = T.takeTheme(T.freshThemes(0), 9, 1);
    at = T.nextCase(at, theme, 2);                           // lost on Tuesday
    assert.deepEqual([at.visit, at.rest, at.nth], [2, 0, 1]);
    const first = T.castOf(theme).slice(0, 2);
    let again = null;
    for (let i = 0; i < 8 && !(again?.id === 'visit'); i++) { [again, at] = T.takeTheme(at, 9, 2); if (again?.id !== 'visit' && again) at = T.nextCase(at, again, 2); }
    assert.ok(first.every(name => !T.castOf(again).includes(name)), 'the two of Monday and Tuesday are back at once');
    assert.equal(T.nextCase(T.freshThemes(0), theme, 3).rest, 1, 'a theme that has been had brings no ordinary week');
    assert.equal(T.nextCase({ ...T.freshThemes(0), visit: 4 }, theme, 5).visit, 4, 'Friday hands out a fifth case');
});

await ok('A career from before 8.3 begins with a theme, a new one does not, and nothing broken comes out of a save', () => {
    assert.equal(T.mergeThemes(null, true).rest, 0);
    assert.equal(T.mergeThemes(null, false).rest, 1);
    assert.deepEqual(T.mergeThemes({ rest: 'x', nth: -3, visit: 2.5, audit: 4 }), { rest: 1, nth: 0, visit: 0, audit: 4, move: 0, cuts: 0, done: [] });
    assert.deepEqual(T.mergeThemes({ rest: 0, done: ['cuts', 'x', 'visit', 'cuts'] }).done, ['visit', 'cuts']);
    assert.equal(T.mergeWeekTheme({ id: 'toString' }), null);
    assert.equal(T.mergeWeekTheme(null), null);
    const saved = { id: 'move', nth: 5, from: 4, career: 3, seed: 8, opened: 4, told: 2 };
    assert.deepEqual(T.mergeWeekTheme(JSON.parse(JSON.stringify(saved))), saved);
    const a = { ...T.freshThemes(), nth: 3 }, b = { ...T.freshThemes(), nth: 2 };
    assert.equal(T.furtherThemes(a, b), a); assert.equal(T.furtherThemes(b, a), a);
    assert.equal(T.furtherThemes(null, null), null); assert.equal(T.furtherThemes(null, b), b);
    // the further one goes on, and what either has seen through stays seen through
    const done = T.furtherThemes({ ...a, done: ['move'] }, { ...b, done: ['visit', 'move'] });
    assert.deepEqual([done.nth, done.done], [3, ['visit', 'move']]);
});

await ok('Three hints name one of the eight, and no two mornings give the same one', () => {
    const traits = Object.values(T.THEMES.visit.cases).map(c => c.join());
    assert.equal(new Set(traits).size, 8);
    const guests = new Set();
    for (let seed = 0; seed < 60; seed++) {
        const theme = { id: 'visit', nth: 0, from: 0, career: 4, seed }, hints = [2, 3, 4].map(d => T.hintOf(theme, d));
        const fits = Object.entries(T.THEMES.visit.cases).filter(([, c]) => hints.every(h => c.includes(h))).map(([n]) => n);
        assert.deepEqual(fits, [T.guestOf(theme)]);
        guests.add(T.castOf(theme).indexOf(T.guestOf(theme)));
    }
    assert.equal(guests.size, 4, 'the visitor always comes on the same day');
});

await ok('The auditors look at every place, at one of them twice, and find what nobody has hidden', () => {
    const theme = { id: 'audit', nth: 0, from: 0, career: 4, seed: 0 };
    for (let seed = 0; seed < 40; seed++) assert.equal(new Set([1, 2, 3, 4].map(d => T.searchedOn({ ...theme, seed }, d))).size, 3);
    const name = T.castOf(theme)[0], chat = T.caseChat('audit', name), where = T.searchedOn(theme, 1);
    assert.ok(T.foundOn(theme, 1, {}));
    assert.ok(T.foundOn(theme, 1, { [chat]: [1, where, 480] }));
    assert.ok(!T.foundOn(theme, 1, { [chat]: [1, T.PLACES.find(p => p !== where), 480] }));
});

await ok('Each week has its one rule, it never turns a sign, and an ordinary week has none', () => {
    const at = (id, type, time, o) => T.themed(id && { id }, type, time, o);
    assert.deepEqual(at(null, 'calls', 600, { a: 9, b: 9 }), { a: 9, b: 9 });
    assert.ok(at('visit', 'calls', 600, { a: 9, b: 20 }).b > 20 && at('visit', 'calls', 600, { a: 9, b: -20 }).b < -20);
    assert.ok(at('audit', 'calls', 600, { a: 9, b: 20 }).b < 20 && at('audit', 'calls', 800, { a: 9, b: 20 }).b > 20);
    assert.ok(at('move', 'calls', 600, { a: 20, b: 20 }).a > 20 && at('move', 'calls', 600, { a: 20, b: 20 }).b < 20);
    assert.ok(at('cuts', 'coffee', 600, { a: -20, b: 0 }).a > -20 && at('cuts', 'server', 600, { a: -20, b: 0 }).a === -20);
    for (const id of T.THEME_IDS) for (const type of ['coffee', 'calls']) for (const time of [500, 900]) for (let v = -30; v <= 30; v++) {
        const { a, b } = at(id, type, time, { a: v, b: v });
        assert.ok(Math.sign(a) === Math.sign(v) && Math.sign(b) === Math.sign(v), `${id}: ${v} became ${a} and ${b}`);
    }
    // it stands at the one place where an answer is worked out, the mail included
    weekOf('visit'); state.time = 600; state.fl = 0;
    const themedB = engine.impactOf({ b: 20 }).b;
    state.week.theme = null;
    assert.ok(themedB > engine.impactOf({ b: 20 }).b, 'impactOf() does not know the week');
    assert.match(srcOf('src/engine/engine_events.js'), /impactOf\([^)]*, 'mail'\)/);
});

await ok('A week that begins takes its theme, and every night hands out the next case', () => {
    Object.assign(state, freshDay(1.0));
    state.archive.themes = null; state.archive.stats.weeksStarted = 3;
    engine.startWeek('normal');
    assert.equal(state.week.theme.id, 'visit');
    assert.deepEqual([state.archive.themes.visit, state.archive.themes.nth], [1, 1]);
    engine.advanceWeekNight();
    assert.deepEqual([state.week.dayIndex, state.archive.themes.visit, state.archive.themes.rest], [2, 2, 0]);
    engine.advanceWeekNight();
    assert.equal(state.archive.themes.rest, 1);
    engine.startWeek('normal');
    assert.equal(state.week.theme, null, 'two themes in a row');
});

await ok('The first errand of a day is what the week is about, the second is not, and no draw ever finds such a chat', async () => {
    weekOf('visit');
    const chat = T.chatOfDay(state.week.theme, 1);
    assert.equal(T.waitingChat(state), chat);
    assert.deepEqual(await errand(1), [chat, 'blue']);
    assert.equal(state.answers[chat][1], 'blue');
    assert.equal(T.waitingChat(state), null);
    await errand(0);
    assert.notEqual(state.currentPhoneEvent?.id ?? '', chat);
    const themed = DB.sidequests.filter(ev => ev.theme);
    assert.equal(themed.length, 40, 'eight cases and two Fridays for each of the four');
    assert.ok(themed.every(ev => !engine.storyGateOpen(ev)), 'a case is drawn like any errand');
    state.isPartyMode = true; state.answers = {};
    assert.equal(T.waitingChat(state), null, 'it waits at the gala');
    state.isPartyMode = false; state.week.active = false;
    assert.equal(T.waitingChat(state), null, 'it waits in the day mode');
});

await ok('Friday asks after the four who came, whoever is right gets the right end, and the folder opens on it', async () => {
    for (const telling of [0, 1]) for (const right of [true, false]) {
        // four theme weeks on it is the same one in its other telling
        weekOf('visit', { nth: telling * T.THEME_IDS.length });
        const theme = state.week.theme, cast = T.castOf(theme), guest = T.guestOf(theme), pick = right ? guest : cast.find(n => n !== guest);
        state.week.dayIndex = 5;
        const why = F.closingOf(theme, 5, {}).why.ref.path.reduce((o, k) => o?.[k], DB.weeks);
        assert.match(why ?? '', telling ? /NAME EINSETZEN|INSERT NAME/ : /Blumen|flowers/, 'whom nobody told stood there with the other Friday in his hands');
        await engine.handleSideQuest(); engine.openPhone(); engine.hurryPhone();
        assert.equal(state.currentPhoneEvent.id, `sq_visit_end_${telling + 1}`);
        assert.deepEqual(state.phone.options.map(o => o.next).sort(), cast.map(n => `${n}_right`).sort());
        const o = state.phone.options.find(x => x.next === `${pick}_right`);
        // `at` is the answer's place in the tree: the diary and the stage read it
        assert.equal(state.currentPhoneEvent.nodes.root.opts[o.at].next, o.next);
        engine.handlePhoneChoice(o.t, o.next, o.rem, o.at); engine.hurryPhone();
        assert.equal(state.phone.outcome, `${pick}_${pick === guest ? 'right' : 'wrong'}`);
        assert.ok(!open.has('folder-modal'));
        assert.deepEqual(state.archive.themes.done, [], 'settled before the chat is over');
        engine.leaveChat(); await new Promise(r => setTimeout(r, 5));
        assert.deepEqual(state.archive.themes.done, ['visit'], 'right or wrong, the week has been seen through');
        assert.ok(open.has('folder-modal') && state.folderOpen, 'the last sheet lies in a folder nobody opened');
        engine.closeFolder();
        assert.ok(!open.has('folder-modal') && !state.folderOpen);
    }
});

await ok('All four themes as far as Friday are an achievement, in any order and over any time', () => {
    const got = [], unlock = engine.unlockAchievement;
    engine.unlockAchievement = id => got.push(id);
    try {
        const at = T.freshThemes(1);
        for (const [n, id] of ['cuts', 'visit', 'cuts', 'move', 'audit'].entries()) {
            const before = state.archive.themes; weekOf(id); state.archive.themes = n ? before : at;
            engine.themeSettled();
            assert.deepEqual(got, n === 4 ? ['ach_themes'] : [], `after ${n + 1} weeks`);
        }
        // the next week that begins hands the list on
        const [, next] = T.takeTheme(state.archive.themes, 9, 1); assert.equal(next.done.length, 4);
    } finally { engine.unlockAchievement = unlock; }
});

await ok('A sheet a morning, and it tells what became of the day before', () => {
    const say = r => renderRecipe(r);
    for (const id of T.THEME_IDS) {
        const theme = { id, nth: 0, from: 0, career: 11, seed: 5 }, name = T.castOf(theme)[0], chat = T.caseChat(id, name);
        const names = Object.keys(DB.sidequests.find(ev => ev.id === chat).results);
        const tuesdays = new Set([...names, null].map(n => say(F.sheetOf(theme, 2, n ? { [chat]: [1, n, 480] } : {}).after)));
        assert.ok(tuesdays.size >= (id === 'audit' ? 2 : 4), `${id}: Tuesday says the same whatever was answered`);
        const heads = [0, 4].flatMap(nth => [1, 2, 3, 4, 5].map(day => say(F.sheetOf({ ...theme, nth }, day, {}).text)));
        assert.equal(new Set(heads).size, 10, `${id}: a sheet comes twice in two rounds`);
        assert.ok(F.sheetOf(theme, 1, {}).task && F.sheetOf(theme, 1, {}).rule && !F.sheetOf(theme, 2, {}).rule);
    }
});

await ok('Every new sheet marks the folder, and looking in takes the mark off until the next one', async () => {
    weekOf('audit');
    const news = () => state.week.theme.opened !== F.topSheet(state.week.theme, state.week.dayIndex, state.answers);
    for (let day = 1; day <= 5; day++) {
        state.week.dayIndex = day;
        assert.ok(news(), `day ${day}: a new sheet and no mark`);
        await engine.openFolder(); engine.closeFolder();
        assert.ok(!news(), `day ${day}: read, and the mark still stands`);
    }
    // Friday's answer writes one more, the last
    state.answers = { ...state.answers, [T.chatOfDay(state.week.theme, 5)]: [5, 0, 600] };
    assert.equal(F.topSheet(state.week.theme, 5, state.answers), F.LAST_SHEET);
    assert.ok(news(), 'the closing sheet comes without a mark');
    assert.match(srcOf('src/components/PanelDoors.svelte'), /folder\.opened !== topSheet\(folder, state\.week\.dayIndex, state\.answers\)/);
});

await ok('A morning has one line about its sheet, in both looks, and nothing to scroll past', () => {
    for (const f of ['MorningView', 'stage/StageMorning']) {
        const src = srcOf(`src/components/${f}.svelte`);
        assert.match(src, /\{#if theme\}[^\n]*<SheetSlip \{theme\} day=\{state\.week\.dayIndex\} \/>/, `${f} says nothing of the sheet`);
        assert.ok(!/<(WeekSheet|FolderView)/.test(src), `${f} has the whole sheet on it again`);
    }
    const slip = srcOf('src/components/theme/SheetSlip.svelte');
    // Space on it is its own, and the next one begins the day again
    assert.match(slip, /data-folder[\s\S]*onclick=\{read\}/);
    assert.match(slip, /currentTarget\.blur\(\); engine\.openFolder\(\)/);
    assert.match(srcOf('src/engine.js'), /closest\?\.\('[^']*\[data-folder\]'\)/);
    // what it is headed says something on every day of every theme
    for (const id of T.THEME_IDS) for (let day = 1; day <= 5; day++) {
        weekOf(id);
        assert.ok(renderRecipe(F.sheetOf(state.week.theme, day, {}).head)?.length > 3, `${id}, day ${day}`);
    }
});

await ok('The folder knows no more than the day does', () => {
    const theme = { id: 'visit', nth: 0, from: 0, career: 11, seed: 5 }, cast = T.castOf(theme);
    assert.deepEqual(F.casesOf(theme, 1, {}).map(r => !!r.come), [false, false, false, false]);
    assert.deepEqual(F.casesOf(theme, 1, { [T.caseChat('visit', cast[0])]: [1, 'gold', 480] }).map(r => !!r.come), [true, false, false, false]);
    assert.deepEqual(F.casesOf(theme, 3, {}).map(r => !!r.come), [true, true, false, false]);
    assert.deepEqual([1, 2, 3, 4, 5].map(d => F.knownOf(theme, d).length), [0, 1, 2, 3, 3]);
    // hidden today: whether it was found is known tomorrow
    const audit = { ...theme, id: 'audit' }, hidden = { [T.caseChat('audit', T.castOf(audit)[0])]: [1, 'roof', 480] };
    assert.equal(F.casesOf(audit, 1, hidden)[0].stamp, undefined);
    assert.ok(F.casesOf(audit, 2, hidden)[0].stamp);
    // the box that went to the right one says so, in green
    const move = { ...theme, id: 'move' }, box = T.castOf(move)[0], right = T.THEMES.move.cases[box][0];
    const row = g => F.casesOf(move, 2, { [T.caseChat('move', box)]: [1, g, 480] })[0];
    assert.ok(row(right).good && !row('nobody').good);
    assert.deepEqual([row(right).stamp, row('nobody').stamp].map(renderRecipe), [DB.weeks.move.found, DB.weeks.move.kept]);
});

await ok('The news line, the portal and the board speak of the week, once a day, and never twice in eight weeks', () => {
    const said = [], told = () => { state.activeNews = null; ui.checkForNews.call(engine); const n = state.activeNews; state.activeNews = null; return n && renderRecipe(n); };
    const dice = Math.random; Math.random = () => 0.99;     // no headline of the ordinary draw
    try {
        for (const id of T.THEME_IDS) for (const nth of [0, 4]) for (let day = 1; day <= 5; day++) {
            weekOf(id, { nth }); state.week.dayIndex = day; state.weeksThere = true;
            state.time = T.NEWS_FROM - 1; assert.equal(told(), null, 'the news come before anybody is awake');
            state.time = 600; const line = told(); assert.ok(line?.length > 20, `${id} ${day}: ${line}`); assert.equal(told(), null, 'the same news twice a day');
            const head = themeLine(DB.portal.themes, state.week, 600); assert.ok(head?.length > 10); assert.equal(themeLine(DB.portal.themes, state.week, 660), null, 'the headline of the morning stays all day');
            const up = wallOf(DB.board, state).map(n => n.id), note = themedNote(state.week); assert.ok(up.includes(note), `${id} ${day}: ${note} does not hang`);
            assert.equal(up.filter(n => n.startsWith('theme_')).length, 1); assert.equal(new Set(up).size, up.length);
            said.push(line, head); if (day % 2) said.push(note);
        }
        assert.equal(new Set(said).size, said.length, 'something is said twice');
        assert.equal(said.length, 8 * (5 + 5 + 3));
        weekOf('visit'); state.week.theme = null; state.weeksThere = true; state.time = 600;
        assert.deepEqual([told(), themeLine(DB.portal.themes, state.week, 600), themedNote(state.week)], [null, null, null]);
        weekOf('visit'); state.time = 600; state.isPartyMode = true; assert.equal(engine.themeNews(), null); state.isPartyMode = false;
    } finally { Math.random = dice; }
});

await ok('The end of the week carries its theme to the time card, lost on a Wednesday or won', () => {
    for (const [day, win] of [[3, false], [5, true]]) {
        weekOf('cuts'); state.week.dayIndex = day; state.time = 990;
        engine.finishWeek({ isWin: win, isWeekEnd: true });
        const ended = state.modal;              // what the window shows, not what it was handed
        assert.deepEqual([ended.theme?.id, ended.weekDay], ['cuts', day]);
        assert.equal(state.week.theme, null, 'the ended week leaves its theme lying in the state');
        const last = F.closingOf(ended.theme, day, {});
        assert.ok([last.head, last.why, ...last.lines].every(l => renderRecipe(l)?.length > 3), JSON.stringify(last));
    }
    // the time card lists every case of the days there were, each with how it ended; the folder has them beside the letter
    for (const id of ['audit', 'move', 'cuts']) for (let day = 1; day <= 5; day++) for (const given of [true, false]) {
        weekOf(id); const { theme } = state.week;
        const answers = given ? Object.fromEntries(T.castOf(theme).slice(0, day).map((name, i) => [T.caseChat(id, name), [i + 1, Object.keys(T.THEMES.cuts.cases[name] ?? { roof: 0 })[0], 480]])) : {};
        const rows = F.casesOf(theme, day, answers, true).filter(r => r.come);
        assert.equal(rows.length, Math.min(day, T.CASES), `${id}, day ${day}`);
        assert.ok(rows.every(r => r.pic && renderRecipe(r.name)?.length > 2 && (r.stamp ? renderRecipe(r.stamp) : r.amount != null || renderRecipe(r.answer))), `${id}, day ${day}: a case without its end`);
    }
    assert.match(srcOf('src/components/EndScreen.svelte'), /<ClosingSheet [^>]*\bcases \/>/, 'the last sheet stands on the time card with nothing under it');
    assert.doesNotMatch(srcOf('src/components/theme/FolderView.svelte'), /<ClosingSheet [^>]*\bcases\b/, 'the folder lists its cases twice');
    for (const f of ['FolderView', 'ClosingSheet']) assert.match(srcOf(`src/components/theme/${f}.svelte`), /<CaseLine \{row\} \/>/, `${f} draws a case of its own`);
    assert.match(srcOf('src/engine/engine_events.js'), /theme = this\.state\.week\.theme;[\s\S]{0,400}?this\.endWeek\(\)/, 'the gala reads the theme behind endWeek(), which has emptied it');
});

await ok('The house is told which telling it is, so that it shows what this week\'s sheets say', () => {
    for (const id of T.THEME_IDS) {
        const told = [...Array(16).keys()].map(nth => [T.stagedTheme({ active: true, theme: { id, nth, from: 0, career: 11, seed: 5 } }).telling, T.tellingOf({ id, nth })]);
        assert.ok(told.every(([a, b]) => a === b) && new Set(told.map(t => t[0])).size === 2, `${id}: ${told.map(t => t.join('/'))}`);
    }
    assert.equal(T.stagedTheme({ active: false, theme: { id: 'move', nth: 0 } }), null);
    weekOf('move', { nth: 4 }); assert.equal(engine.stageDayOf().theme.telling, 1);
});

await ok('The theme lies in the week\'s save, and the folder in the windows that stop a mail', () => {
    weekOf('audit', { nth: 6, opened: 3 });
    engine.saveWeek();
    const theme = { ...state.week.theme };
    state.week = { active: false, level: null, dayIndex: 1, weekLog: [], repAtWeekStart: {}, theme: null };
    engine.resumeWeek();
    assert.deepEqual({ ...state.week.theme }, theme);
    assert.match(srcOf('src/engine/engine_ui.js'), /const WINDOWS_OVER_TERMINAL = \[[^\]]*'folder-modal'/, 'a mail drops onto the folder');
    assert.match(srcOf('src/engine.js'), /isVisible\('folder-modal'\)\) \{ engine\.closeFolder\(\)/);
});

await ok('Nothing on the four actions says which of them is the week\'s', () => {
    // a yellow mark hung on the errand in a theme week: the operator has the
    // choice left to the player (01.01.2027). The folder may say it, the bar not.
    for (const f of ['ActionBar', 'stage/StageSigns', 'Terminal', 'LockScreen']) assert.doesNotMatch(srcOf(`src/components/${f}.svelte`), /waitingChat|engine\/themes|week\.theme/, `${f} knows of the theme`);
    const actions = srcOf('src/components/stage/StageSigns.svelte').match(/id: 'btn-[\s\S]*?\},?\n/g);
    assert.equal(actions.length, 4);
    assert.deepEqual(actions.filter(a => /\bnews:/.test(a)), [], 'an action carries a mark');
});

console.log(`\n${passed} checks passed.`);
process.exit(0);
