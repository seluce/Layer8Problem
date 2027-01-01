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
const { talkPieces } = await import('./voice-text.mjs');
const { useLanguage } = await import('../src/i18n/i18n.svelte.js');
const { [LANG]: STRINGS } = await import(`../src/i18n/${LANG}.js`);
await useLanguage(LANG);
const srcOf = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');

let passed = 0;
const ok = async (name, fn) => { await fn(); passed++; console.log('  ✓ ' + name); };

const open = new Set(), read = [], aloud = [], ahead = [], late = [];
const engine = {
    state, ...core, ...events, ...week, ...scores, ...inventory, ...hooks, ...stage, ...themeWeeks, ...talks,
    showOverlay: t => open.add(t), hideOverlay: t => open.delete(t), isOverlayOpen: t => open.has(t),
    showModal: ui.showModal, dismissModal: ui.dismissModal, windowOverTerminal: ui.windowOverTerminal, closeDayWindows() {},
    showEnd: ui.showEnd, setTerminalResult: ui.setTerminalResult, _setTerminal(view, over) { Object.assign(state.terminal, { view, ...over }); if (over?.speak) read.push(over.speak); }, inTheHouse: pool => pool, playBootSequence: cb => cb(), generateDiaryEntry: () => null,
    narrate: line => read.push(line),
    narrateWindow: (lines, kind) => { if (aloud.length) late.push(...lines.filter(line => !ahead.includes(line))); aloud.push([kind, ...lines]); }, loadAhead: lines => ahead.push(...lines),
};
for (const name of ['renderHeader', 'updateUI', 'disableButtons', 'setTerminalIdle', 'setTerminalMorning', 'showFloatingText', 'reportImpact', 'animateItemToBackpack',
    'playMusic', 'stopMusic', 'duckMusic', 'playAudio', 'updatePresence', 'closeSettings', 'updatePhoneVisibility', 'checkForNews', 'renderTerminal', 'setTerminalEvent',
    'log', 'unlockAchievement', 'hushNarration', 'pauseNarration', 'resumeNarration', 'followPhone', 'syncRun', 'submitWeekScore', 'submitDayScore'])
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
    open.clear(); read.length = aloud.length = ahead.length = late.length = 0; state.modal = { open: false }; state.isPartyMode = false; state.pendingEnd = null; state.talk = null;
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
    // the targets: one of each row, all twelve before one comes back, never soon, and never in the same company
    for (let n = 4; n < 30; n += 4) assert.equal(new Set(offers.slice(n - 4, n).flat()).size, Object.keys(T.GOALS).length, 'not every target in four talks');
    offers.forEach((three, n) => {
        assert.deepEqual(T.AIMS.map(row => three.filter(id => row.includes(id)).length), [1, 1, 1], `talk ${n}: ${three} are of a kind`);
        for (const id of three) assert.ok(!offers.slice(Math.max(0, n - 2), n).flat().includes(id), `talk ${n}: ${id} again already`);
    });
    assert.equal(new Set(offers.map(three => [...three].sort().join())).size, 30, 'the same three targets twice');
    assert.ok(new Set(offers.map(three => T.AIMS.findIndex(row => row.includes(three[0])))).size === 3, 'the same kind always lies on top');
});

await ok('Whoever always answers alike, and is liked best by the same man, hears nothing twice in five talks', async () => {
    for (const stance of T.STANCES) {
        career(4); nextArticle = 0; const verdicts = [], words = [];
        for (let n = 0; n < 5; n++) {
            state.reputation = { [NAME_OF.egon]: 40 };
            if (stance === 'other' && n) state.archive.talks = { ...state.archive.talks, named: ['egon'] };
            const { closing, word } = await hold([stance, stance, stance]);
            assert.equal(closing.key, `${stance}3`); verdicts.push(closing.verdict);
            if (n) { assert.equal(word.who, 'egon'); words.push(`${word.list}/${word.i}`); }
            state.archive.diary = [...state.archive.diary, ...evenings(8)].slice(-120);
            state.pendingEnd = null; state.modal = { open: false }; Object.assign(state, { al: 0, cr: 0, time: 850, isEmailOpen: false });
        }
        assert.deepEqual([new Set(verdicts).size, new Set(words).size], [5, 4], stance);
    }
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
    // the form stays in his file, with what was on it
    const [form, ...more] = state.archive.talks.log;
    assert.deepEqual([more.length, form.length, form[3], form[4], form[6]], [0, 7, ...state.archive.talks.title, state.archive.talks.goal?.id ?? form[6]]);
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
    // the terminal reads its own line, as part of the talk
    assert.deepEqual(read, [DB.talk.after[held.closing.after]]); assert.equal(state.terminal.kind, 'talk'); assert.ok(state.terminal.result.talk && state.terminal.result.title);
    const named = renderRecipe(state.terminal.result.after[0]); assert.ok(named.includes(DB.talk.titles[held.closing.lean][held.closing.title]), named);
});

await ok('What he says is read sheet by sheet, fetched one sheet ahead, and all of it is recorded text', async () => {
    const pieces = new Map(talkPieces(DB.talk).map(([key, text]) => [text, key])), heard = new Set();
    const answers = [['own', 'house', 'other'], ['own', 'own', 'own'], ['house', 'house', 'house'], ['other', 'other', 'other'], ['own', 'own', 'house'], ['house', 'house', 'own'], ['other', 'other', 'own']];
    career(5);
    for (let n = 0; n < 60; n++) {
        read.length = aloud.length = ahead.length = late.length = 0; state.time = 14 * 60 + 10; state.activeEvent = false; state.pendingEnd = null; state.modal = { open: false };
        // the word on him comes from whom he named, or from whoever likes him best
        state.reputation = { [NAME_OF[Object.keys(NAME_OF)[n % 7]]]: 40 };
        if (n % 2) state.archive.talks = { ...state.archive.talks, named: [] };
        const held = await hold(answers[n % answers.length], n % 3), w = DB.talk;
        assert.equal(aloud.length, 6, 'a sheet is not read, or read twice'); assert.ok(aloud.every(([kind]) => kind === 'talk'));
        const [, opening, word] = aloud[0]; assert.equal(opening, w.open[held.open]); assert.equal(pieces.get(word)?.split('/')[1], held.word.list);
        assert.deepEqual(aloud.slice(1, 4).map(a => a.slice(1)), held.cases.map(c => [w.cases[c.id].ask]));
        assert.deepEqual(aloud[4].slice(1), [w.aims[held.aims]]);
        assert.deepEqual(aloud[5].slice(1), [w.verdicts[held.closing.key][held.closing.verdict], w.pay[held.closing.pay]]);
        const said = [...aloud.flatMap(a => a.slice(1)), ...read];
        assert.deepEqual(said.filter(line => !pieces.has(line)), [], 'a line is read that nobody records');
        assert.deepEqual([late, read.filter(line => !ahead.includes(line))], [[], []], 'a line was not fetched ahead of its turn');
        said.forEach(line => heard.add(pieces.get(line)));
        state.archive.diary.push(...evenings(8));
    }
    // and nothing is recorded that nobody can hear
    const kinds = [...new Set([...pieces.values()].map(key => key.split('/').slice(1, key.includes('/verdicts/') ? 3 : 2).join('/')))];
    assert.deepEqual(kinds.filter(kind => ![...heard].some(key => key.startsWith(`talk/${kind}`))), [], 'recorded and never read');
    assert.ok([...pieces.keys()].every(text => !/[{<]/.test(text)), 'a piece with a hole in it');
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
    // the bars of the evening: two by their average, his temper by how many evenings were quiet
    assert.deepEqual([45, 46].map(lazy => at('lazy', 4, day({ lazy })).met), [true, false]);
    assert.deepEqual([35, 36].map(radar => at('radar', 4, day({ radar })).met), [true, false]);
    assert.deepEqual([50, 51].map(aggro => at('calm', 4, day({ aggro })).met), [true, false]);
    const half = at('calm', 2, day({ aggro: 90 })); state.archive.diary.push(...evenings(2, day({ aggro: 20 }))); assert.deepEqual([half.met, engine.talkGoal().met, engine.talkGoal().n], [false, true, 2]);
    assert.deepEqual(Object.keys(T.GOALS).filter(id => !(`talk.desk.${at(id, 3, day({})).of}` in STRINGS)), [], 'the portal has no sentence for it');
    assert.deepEqual(['lazy', 'radar', 'tickets', 'calm'].map(id => at(id, 3, day({})).of), ['bar', 'bar', 'mean', 'sum']);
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
    Object.assign(state, { fl: 44.6, cr: 12.2, al: 71 });
    const { page: written } = buildDiary(state, 'WIN');
    assert.deepEqual(written.s, articlesOn(state.answers, 0)); assert.ok(written.s.some(([, id]) => id === ev));
    assert.deepEqual(['lazy', 'radar', 'aggro'].map(name => written.f[T.FIGURES.indexOf(name)]), [45, 12, 71], 'the bars as they stand in the evening');
    // a written page counts by place, so what is new goes on the end
    assert.equal(T.FIGURES.join(), 'coffee,server,calls,quests,excusesUsed,tickets,mailsIgnored,found,lazy,radar,aggro');
    assert.equal(written.f.length, T.FIGURES.length); assert.ok(written.f.every(Number.isFinite), written.f.join());
    assert.equal(articlesOn(state.answers, 2).length, 0, 'the articles of another day');
    const told = momentsOf(state).find(m => m.id === 'talk_day'); assert.ok(told, 'the talk is not in the book');
    assert.ok(written.p.some(line => line[0] === 'talk_day'), 'the talk is not on the page of its own evening');
});

await ok('However it ends, the stage has an ending for it, and the book an evening', async () => {
    const { ACTS_TALK } = await import('../stage/src/staging/acts-talk.js');
    const ends = Object.entries(DB.talk.verdicts).flatMap(([key, lines]) => lines.map((_, i) => `${key}_${i}`)).sort();
    assert.deepEqual(Object.keys(ACTS_TALK.talk_day.after).sort(), ends); assert.deepEqual(Object.keys(DB.talk.evening[0].results).sort(), ends);
});

await ok('Nothing broken comes out of a save, and of two careers the one with more talks stays', () => {
    assert.deepEqual(T.mergeTalks(null), T.freshTalks()); assert.deepEqual(T.mergeTalks('x'), T.freshTalks());
    assert.deepEqual(T.mergeTalks({ n: -1, at: 'x', seen: ['fire', 'nope', 7], named: ['kevin', 'toString'], goal: 'constructor', title: ['nobody', 2], said: { open: -4, pay: 3 } }),
        { ...T.freshTalks(), seen: ['fire'], named: ['kevin'], said: { open: 0, pay: 3 } });
    const saved = { n: 4, at: 99, seen: ['fire'], named: ['elster'], goal: 'finds', title: ['own', 5], said: { open: 3 }, log: [[8, 'mixed', 1, 'own', 5, 2, 'finds']] };
    assert.deepEqual(T.mergeTalks(JSON.parse(JSON.stringify(saved))), saved);
    const a = { n: 3 }, b = { n: 2 }; assert.equal(T.furtherTalks(a, b), a); assert.equal(T.furtherTalks(b, a), a); assert.equal(T.furtherTalks(null, null), null); assert.equal(T.furtherTalks(null, b), b);
});

await ok('The window holds the terminal, the mail and the keys, and Escape does not end a talk', () => {
    const uiSrc = srcOf('src/engine/engine_ui.js'), keys = srcOf('src/engine.js'), view = srcOf('src/components/talk/TalkView.svelte');
    assert.match(uiSrc, /const WINDOWS_OVER_TERMINAL = \[[^\]]*'talk-modal'/, 'a mail drops onto the desk');
    assert.match(uiSrc, /isOverlayOpen\('talk-modal'\)\) this\.closeTalk/, 'the talk stands open into the evening');
    assert.match(keys, /if \(isVisible\('talk-modal'\)\) return;/);
    assert.match(srcOf('src/engine/engine_events.js'), /talk \? 'talk' : 'events'\);/, 'a change of language reads the talk as an ordinary scene');
    for (const mark of ['data-talk-go', 'data-talk-option']) assert.ok(keys.includes(`button[${mark}]`) && view.includes(mark), `${mark}: the keys and the window disagree`);
    assert.match(srcOf('src/components/MorningView.svelte'), /engine\.talkToday\(\)/);
    for (const f of ['MorningView', 'stage/StageMorning']) assert.match(srcOf(`src/components/${f}.svelte`), /talk\}[\s\S]{0,220}?talk\.invite/, `${f} does not say that he is asked in`);
});

console.log(`\n${passed} checks passed.`);
process.exit(0);
