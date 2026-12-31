// The development talk (8.3): when it comes, what lies on the desk, what it brings.
// Run: node --conditions browser --import ./tools/register.mjs tools/talk.test.mjs [--lang=en]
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
const T = await import('../src/engine/talk.js');
const { NEWS, articlesOn } = await import('../src/engine/portal.js');
const { NAME_OF, SORE_FROM } = await import('../src/engine/favours.js');
const { state, freshDay } = await import('../src/engine/engine_state.svelte.js');
const { core } = await import('../src/engine/engine_core.js');
const { events } = await import('../src/engine/engine_events.js');
const { week } = await import('../src/engine/engine_week.js');
const { hooks } = await import('../src/engine/engine_hooks.js');
const { inventory } = await import('../src/engine/engine_inventory.js');
const { scores } = await import('../src/engine/engine_scores.js');
const { stage } = await import('../src/engine/engine_stage.js');
const { themeWeeks } = await import('../src/engine/engine_themes.js');
const { talks } = await import('../src/engine/engine_talk.js');
const { buildDiary, momentsOf } = await import('../src/engine/engine_diary.js');
const { ui } = await import('../src/engine/engine_ui.js');
const { renderRecipe } = await import('../src/engine/recipe.js');
const { useLanguage } = await import('../src/i18n/i18n.svelte.js');
await useLanguage(LANG);
const srcOf = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');

let passed = 0;
const ok = async (name, fn) => { await fn(); passed++; console.log('  ✓ ' + name); };

const open = new Set(), read = [];
const engine = {
    state, ...core, ...events, ...week, ...scores, ...inventory, ...hooks, ...stage, ...themeWeeks, ...talks,
    showOverlay: t => open.add(t), hideOverlay: t => open.delete(t), isOverlayOpen: t => open.has(t),
    showModal: ui.showModal, dismissModal: ui.dismissModal, windowOverTerminal: ui.windowOverTerminal, closeDayWindows() {},
    showEnd: ui.showEnd, setTerminalResult: ui.setTerminalResult, _setTerminal(view, over) { Object.assign(state.terminal, { view, ...over }); if (over?.speak) read.push(over.speak); }, inTheHouse: pool => pool, playBootSequence: cb => cb(), generateDiaryEntry: () => null,
    narrate: line => read.push(line),
};
for (const name of ['renderHeader', 'updateUI', 'disableButtons', 'setTerminalIdle', 'setTerminalMorning', 'showFloatingText', 'reportImpact', 'animateItemToBackpack',
    'playMusic', 'stopMusic', 'duckMusic', 'playAudio', 'updatePresence', 'closeSettings', 'updatePhoneVisibility', 'checkForNews', 'renderTerminal', 'setTerminalEvent',
    'log', 'unlockAchievement', 'hushNarration', 'narrateWindow', 'loadAhead', 'pauseNarration', 'resumeNarration', 'followPhone', 'syncRun', 'submitWeekScore', 'submitDayScore'])
    engine[name] = () => {};

// every article there is, in one long row
const SCENES = Object.keys(NEWS);
let clock = 0;
/** One evening of the book: the articles it brought, and its figures. */
const page = (articles, f = [7, 5, 12, 5, 1, 5, 0, 1], e = 'WIN') => ({
    d: 0, e, h: null, t: {}, p: articles.map(id => [`scene_${id}`, 0, 'noon']), at: ++clock, no: clock, run: clock, wk: 0,
    s: articles.map(id => [id, `scene_${id}`, 0]), f
});
/** A career with so many evenings, two articles each, always the next ones. */
let nextArticle = 0;
const evenings = (n, f, e) => [...Array(n)].map(() => page([0, 1].map(() => SCENES[nextArticle++ % SCENES.length]), f, e));
const career = (n = 0, talked = null) => {
    Object.assign(state, freshDay(1.0));
    open.clear(); read.length = 0; state.modal = { open: false }; state.isPartyMode = false; state.pendingEnd = null; state.talk = null;
    state.week = { active: false, level: null, dayIndex: 1, weekLog: [], repAtWeekStart: {}, theme: null };
    state.reputation = {};
    state.archive.turn = { ...(state.archive.turn ?? {}), seed: 11 };
    state.archive.diary = evenings(n); state.archive.talks = talked;
    state.time = 14 * 60 + 10; state.activeEvent = false;
};
/** Held from the first sheet to the signature. */
const hold = async (answers, aim = 0) => {
    await engine.triggerTalk();
    const { talk } = state;
    assert.ok(talk, 'he is not asked in');
    engine.talkOn(); talk.step ||= 1;
    for (const stance of answers) { engine.talkAnswer(stance); engine.talkOn(); }
    engine.talkAim(state.talk.offers[aim]);
    const held = JSON.parse(JSON.stringify(state.talk));
    engine.talkSign();
    return held;
};

console.log(`The development talk (${LANG}):`);

await ok('He is asked in after four evenings, then every eight, from Tuesday to Thursday and never beside a theme, a gala or a lesson', () => {
    career(3); assert.ok(!engine.talkToday());
    career(4); assert.ok(engine.talkToday());
    const talked = { ...T.freshTalks(), n: 1, at: state.archive.diary.at(-1).at };
    state.archive.talks = talked; assert.ok(!engine.talkToday(), 'the same evenings count twice');
    state.archive.diary.push(...evenings(7)); assert.ok(!engine.talkToday());
    state.archive.diary.push(...evenings(1)); assert.ok(engine.talkToday());
    state.week.active = true;
    assert.deepEqual([1, 2, 3, 4, 5].map(d => { state.week.dayIndex = d; return engine.talkToday(); }), [false, true, true, true, false]);
    state.week.dayIndex = 3; state.week.theme = { id: 'audit' }; assert.ok(!engine.talkToday()); state.week.theme = null;
    state.isPartyMode = true; assert.ok(!engine.talkToday()); state.isPartyMode = false;
    const { lesson } = engine; engine.lesson = { isActive: true }; assert.ok(!engine.talkToday()); engine.lesson = lesson;
    assert.deepEqual([839, 840, 960, 961].map(m => { state.time = m; return engine.talkCalls(); }), [false, true, true, false]);
    // a diary from before 8.3 says nothing of its articles
    career(9); state.archive.diary.forEach(p => { delete p.s; delete p.f; }); assert.ok(!engine.talkToday());
});

await ok('Thirty talks: no article, no opening, no verdict and no target comes back before the others have been', async () => {
    career(4); nextArticle = 0;
    const cases = [], lists = {}, offers = [];
    const put = (list, i) => (lists[list] ??= []).push(i);
    const answers = [['own', 'house', 'other'], ['own', 'own', 'own'], ['house', 'house', 'other'], ['other', 'other', 'other'], ['house', 'house', 'house']];
    for (let n = 0; n < 30; n++) {
        state.reputation = {};
        const talk = await hold(answers[n % answers.length], n % 3), { closing } = talk;
        assert.equal(new Set(talk.cases.map(c => c.who)).size, 3, 'two articles with the same colleague to name');
        cases.push(talk.cases.map(c => c.id)); offers.push(talk.offers);
        if (n) put('open', talk.open);
        put('aims', talk.aims); put(closing.key, closing.verdict); put(`title/${closing.lean}`, closing.title); put('pay', closing.pay); put('after', closing.after);
        if (talk.word.who) put(`${talk.word.list}/${talk.word.who}`, talk.word.i);
        state.archive.diary = [...state.archive.diary, ...evenings(8)].slice(-120);
        state.pendingEnd = null; state.modal = { open: false }; Object.assign(state, { al: 0, cr: 0, time: 850, isEmailOpen: false });
    }
    const at = new Map();
    cases.forEach((ids, n) => ids.forEach(id => { assert.ok(!at.has(id) || n - at.get(id) > 3, `${id} after ${n - at.get(id)} talks`); at.set(id, n); }));
    for (const [list, drawn] of Object.entries(lists)) for (let i = 1; i < drawn.length; i++) assert.notEqual(drawn[i], drawn[i - 1], `${list}: the same twice running`);
    assert.equal(new Set(lists.open.slice(0, DB.talk.open.length - 1)).size, DB.talk.open.length - 1);
    for (let n = 2; n < 30; n += 3) assert.equal(new Set(offers.slice(n - 2, n + 1).flat()).size, 9, 'nine targets, three talks');
});

await ok('Where the portal has little to say, what was talked about longest ago comes back first', async () => {
    // three colleagues with three articles each, and nothing else ever happens
    const few = ['kevin', 'egon', 'gabi'].flatMap(who => SCENES.filter(id => T.NAMED[id] === who).slice(0, 3)), last = [];
    career(0); state.archive.diary = [...Array(9)].map((_, i) => page([few[i]]));
    for (let n = 0; n < 12; n++) {
        const now = (await hold(['own', 'house', 'own'])).cases.map(c => c.id);
        assert.ok(!last.slice(-2).flat().some(id => now.includes(id)), `talk ${n}: ${now} again, after ${last.slice(-2)}`);
        last.push(now); state.archive.diary = [...state.archive.diary, ...few.map(id => page([id]))].slice(-120);
        state.pendingEnd = null; Object.assign(state, { al: 0, cr: 0, time: 850 });
    }
});

await ok('The same talk lies on the desk after the page was loaded again, and it is held once', async () => {
    career(5); state.archive.talks = null;
    await engine.triggerTalk(); const first = JSON.stringify(state.talk);
    assert.ok(open.has('talk-modal'));
    engine.closeTalk(); await engine.triggerTalk(); assert.equal(JSON.stringify(state.talk), first);
    engine.closeTalk(); await hold(['own', 'own', 'house']);
    assert.equal(state.archive.talks.n, 1); assert.ok(!engine.talkToday() && !open.has('talk-modal') && !state.talk);
    engine.talkSign(); assert.equal(state.archive.talks.n, 1, 'signed without a sheet');
});

await ok('No step is skipped: an article wants its answer, a target its offer, the signature both', async () => {
    career(5); await engine.triggerTalk(); const { talk } = state;
    engine.talkOn(); assert.equal(talk.step, 1);
    engine.talkOn(); assert.equal(state.talk.step, 1, 'past an article without an answer');
    engine.talkAnswer('nonsense'); assert.equal(state.talk.answers.length, 0);
    engine.talkAnswer('own'); engine.talkAnswer('house'); assert.deepEqual([...state.talk.answers], ['own'], 'an answer given twice');
    engine.talkAim(state.talk.offers[0]); assert.equal(state.talk.goal, null);
    engine.talkOn(); engine.talkAnswer('own'); engine.talkOn(); engine.talkAnswer('own'); engine.talkOn();
    engine.talkSign(); assert.ok(state.talk, 'signed without a target');
    engine.talkAim(Object.keys(T.GOALS).find(id => !state.talk.offers.includes(id))); assert.equal(state.talk.goal, null);
    engine.talkAim(state.talk.offers[1]); assert.ok(state.talk.closing);
    engine.closeTalk();
});

await ok('It costs its minutes and no ticket, moves the bars once, and whoever was named opens an account', async () => {
    career(5); Object.assign(state, { al: 40, cr: 40, fl: 0, tickets: 3, time: 14 * 60 + 25 });
    const held = await hold(['own', 'other', 'other']);
    const sum = T.sumUp(held), { a, b } = (state.al = 40, engine.impactOf({ a: sum.a, b: sum.b }));
    assert.deepEqual([state.time, state.tickets], [14 * 60 + 50, 3]);
    assert.equal(state.cr, 40 + b); assert.ok(Number.isFinite(a));
    for (const [id, by] of Object.entries(sum.rep)) { assert.equal(state.reputation[NAME_OF[id]], by); if (id !== 'wichtig') assert.ok(-by >= SORE_FROM); }
    assert.deepEqual(state.answers.talk_day.slice(0, 2), [0, `${held.closing.key}_${held.closing.verdict}`]);
    assert.deepEqual(state.archive.talks.named, [...new Set(held.cases.slice(1).map(c => c.who))]);
    // read on the screen alone: nobody recorded it
    assert.deepEqual(read, []); assert.ok(state.terminal.result.talk && state.terminal.result.title);
    const named = renderRecipe(state.terminal.result.after[0]); assert.ok(named.includes(DB.talk.titles[held.closing.lean][held.closing.title]), named);
});

await ok('What the button says is what it does', async () => {
    career(5); await engine.triggerTalk(); engine.talkOn();
    const { who } = state.talk.cases[0];
    for (const stance of T.STANCES) assert.deepEqual(engine.talkGives(stance), engine.impactOf(T.givesFor(stance, who)));
    assert.deepEqual(T.givesFor('other', 'wichtig'), T.NAMES_BOSS); assert.deepEqual(T.givesFor('other', 'kevin'), T.GIVES.other);
    // no answer is the best one on every bar
    const all = T.STANCES.map(s => T.GIVES[s]);
    for (const x of all) assert.ok(!all.some(y => y !== x && y.a <= x.a && y.b <= x.b && (y.rep ?? 0) >= (x.rep ?? 0)));
    engine.closeTalk();
});

await ok('The way up is the first way on past two, behind the lunch break, and nothing brings it early', () => {
    const button = () => state.terminal.result.buttonKey;
    career(5); state.lunchDone = true; state.time = 13 * 60 + 50;
    engine.resolveTerminal({ r: 'x', m: 5 }, 'server'); assert.equal(button(), 'terminal.btn.continue');
    engine.resolveTerminal({ r: 'x', m: 10 }, 'server'); assert.equal(button(), 'terminal.btn.talk');
    career(5); state.lunchDone = false; state.time = 13 * 60 + 50;
    engine.resolveTerminal({ r: 'x', m: 5 }, 'server'); assert.equal(button(), 'terminal.btn.lunch');
    engine.resolveTerminal({ r: 'x', m: 40 }, 'lunch'); assert.equal(button(), 'terminal.btn.talk', 'out of the canteen, and straight up');
    career(3); state.lunchDone = true;
    engine.resolveTerminal({ r: 'x', m: 5 }, 'server'); assert.equal(button(), 'terminal.btn.continue');
});

await ok('A target is judged by the evenings since, after three of them, and met or missed by what was agreed', () => {
    const at = (goal, days, f, e) => { career(0); state.archive.talks = { ...T.freshTalks(), n: 1, at: clock, goal }; state.archive.diary = evenings(days, f, e); return engine.talkGoal(); };
    const f = Object.fromEntries(T.FIGURES.map((name, i) => [name, i]));
    const day = over => { const out = [7, 5, 12, 5, 1, 5, 0, 1]; for (const [k, v] of Object.entries(over)) out[f[k]] = v; return out; };
    assert.equal(at('coffee', 2, day({})).judged, false); assert.equal(at('coffee', 3, day({})).judged, true);
    assert.equal(at(null, 5), null);
    for (const [goal, good, bad] of [['coffee', { coffee: 6 }, { coffee: 7 }], ['server', { server: 6 }, { server: 5 }], ['calls', { calls: 12 }, { calls: 11 }], ['walks', { quests: 4 }, { quests: 5 }],
        ['excuses', { excusesUsed: 1 }, { excusesUsed: 2 }], ['tickets', { tickets: 5 }, { tickets: 6 }], ['mails', { mailsIgnored: 0 }, { mailsIgnored: 1 }], ['finds', { found: 1 }, { found: 0 }]]) {
        assert.deepEqual([at(goal, 4, day(good)).met, at(goal, 4, day(bad)).met], [true, false], goal);
    }
    assert.deepEqual([at('stays', 4, day({})).met, at('stays', 4, day({}), 'RAGE').met], [true, false]);
    const row = at('tickets', 3, day({ tickets: 4 })); assert.deepEqual([row.n, row.d], [4, 3]);
    const sum = at('coffee', 3, day({ coffee: 2 })); assert.deepEqual([sum.n, sum.d, sum.a], [6, 3, 2]);
    const talk = { answers: [], cases: [] };
    assert.deepEqual([T.sumUp({ ...talk, stand: { met: true } }).b, T.sumUp({ ...talk, stand: { met: false } }).b, T.sumUp({ ...talk, stand: null }).b], [T.MET.b, T.MISSED.b, 0]);
    assert.ok(T.MET.b < 0 && T.MISSED.b > 0);
});

await ok('An evening writes down its articles and its figures, and the talk itself is on its page', async () => {
    career(5); await hold(['house', 'house', 'house']);
    const [ev, key] = ['boss_fire', 0]; state.answers[ev] = [0, key, 600];
    const { page: written } = buildDiary(state, 'WIN');
    assert.deepEqual(written.s, articlesOn(state.answers, 0)); assert.ok(written.s.some(([, id]) => id === ev));
    assert.equal(written.f.length, T.FIGURES.length); assert.ok(written.f.every(Number.isFinite), written.f.join());
    assert.equal(articlesOn(state.answers, 2).length, 0, 'the articles of another day');
    const told = momentsOf(state).find(m => m.id === 'talk_day'); assert.ok(told, 'the talk is not in the book');
    assert.ok(written.p.some(line => line[0] === 'talk_day'), 'the talk is not on the page of its own evening');
});

await ok('Nothing broken comes out of a save, and of two careers the one with more talks stays', () => {
    assert.deepEqual(T.mergeTalks(null), T.freshTalks()); assert.deepEqual(T.mergeTalks('x'), T.freshTalks());
    assert.deepEqual(T.mergeTalks({ n: -1, at: 'x', seen: ['fire', 'nope', 7], named: ['kevin', 'toString'], goal: 'constructor', title: ['nobody', 2], said: { open: -4, pay: 3 } }),
        { ...T.freshTalks(), seen: ['fire'], named: ['kevin'], said: { open: 0, pay: 3 } });
    const saved = { n: 4, at: 99, seen: ['fire'], named: ['elster'], goal: 'finds', title: ['own', 5], said: { open: 3 } };
    assert.deepEqual(T.mergeTalks(JSON.parse(JSON.stringify(saved))), saved);
    const a = { n: 3 }, b = { n: 2 }; assert.equal(T.furtherTalks(a, b), a); assert.equal(T.furtherTalks(b, a), a); assert.equal(T.furtherTalks(null, null), null); assert.equal(T.furtherTalks(null, b), b);
});

await ok('The window holds the terminal, the mail and the keys, and Escape does not end a talk', () => {
    const uiSrc = srcOf('src/engine/engine_ui.js'), keys = srcOf('src/engine.js'), view = srcOf('src/components/talk/TalkView.svelte');
    assert.match(uiSrc, /const WINDOWS_OVER_TERMINAL = \[[^\]]*'talk-modal'/, 'a mail drops onto the desk');
    assert.match(uiSrc, /isOverlayOpen\('talk-modal'\)\) this\.closeTalk/, 'the talk stands open into the evening');
    assert.match(keys, /if \(isVisible\('talk-modal'\)\) return;/);
    assert.match(srcOf('src/engine/engine_events.js'), /if \(text\?\.ref && !talk\) this\.narrate/, 'a change of language asks for a recording nobody made');
    for (const mark of ['data-talk-go', 'data-talk-option']) assert.ok(keys.includes(`button[${mark}]`) && view.includes(mark), `${mark}: the keys and the window disagree`);
    assert.match(srcOf('src/components/MorningView.svelte'), /engine\.talkToday\(\)/);
    for (const f of ['MorningView', 'stage/StageMorning']) assert.match(srcOf(`src/components/${f}.svelte`), /talk\}[\s\S]{0,220}?talk\.invite/, `${f} does not say that he is asked in`);
});

console.log(`\n${passed} checks passed.`);
process.exit(0);
