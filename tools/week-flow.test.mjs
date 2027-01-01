// Package-2 flow tests: the wired week loop on the REAL core/events/week
// modules, with the UI and audio layers stubbed out.
// Run: node --conditions browser --import ./test/register.mjs test/week-flow.test.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

// --- browser shims -----------------------------------------------------------
const store = new Map();
globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
};
globalThis.window = globalThis;
globalThis.window.matchMedia = () => ({ matches: false });
const fakeEl = () => ({ textContent: '', innerText: '', innerHTML: '', classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, id: '' });
/** Which overlays the bench has on screen; see isOverlayOpen below. */
const openOverlays = new Set();
const overlayId = (t) => (typeof t === 'string' ? t : (t?.id ?? 'el'));
globalThis.location = { reload() { calls.reloaded = true; } };
globalThis.document = {
    getElementById: (id) => { const el = fakeEl(); el.id = id; return el; },
    querySelectorAll: () => [],
    // The music follows the tab since 6.4; the bench drives
    // syncMusicToVisibility() by hand and only needs the flag to exist.
    hidden: false,
    addEventListener() {},
    // useLanguage() sets <html lang> on its way past - the automatic
    // hyphenation of long words follows that attribute.
    documentElement: { lang: '' },
};

const { DB, ensure, loadCore, currentLanguage } = await import('../src/data.js');

// 6.0: the core tier is loaded, not statically imported. German is the source,
// and it stays the default here - but the suite runs in EITHER language now:
//
//     node ... tools/week-flow.test.mjs --lang=en
//
// That is the point of holding expectations against the dictionary instead of
// against German words. Both trees carry the same ids, story flags and numbers
// (CLAUDE.md), so everything these tests actually check is the same in both;
// only the words differ, and no comparison runs over words any more. A suite
// that only ever sees one language cannot say a word about the other - and this
// one stayed green while the English weekly balance was demonstrably wrong.
const LANG = (process.argv.find(a => a.startsWith('--lang=')) ?? '').split('=')[1] || 'de';
await loadCore(LANG);
await ensure('lore');
const { buildDiary, renderDiary } = await import('../src/engine/engine_diary.js');
const { core } = await import('../src/engine/engine_core.js');
const { events } = await import('../src/engine/engine_events.js');
const { week } = await import('../src/engine/engine_week.js');
const { scores } = await import('../src/engine/engine_scores.js');
const { stage, stageRun, STAGE_FLOORS } = await import('../src/engine/engine_stage.js');
const { book } = await import('../src/engine/engine_book.js');
const { excuses } = await import('../src/engine/engine_excuses.js');
const { firstNotes } = await import('../src/engine/engine_notes.js');
const { NOTE_SHOWS, readNotes, notesOf, noteHangs } = await import('../src/engine/notes.js');
const { PROGRESS_KEYS } = await import('../src/engine/keys.js');
const { DOORS, DOOR_CHANCE } = await import('../src/engine/doors.js');
const { unfold } = await import('../src/engine/diary_page.js');
const { film, filmCredits, filmPicks, weekPicks, FILM_MUSIC, FILM_AWAY_MS } = await import('../src/engine/engine_film.js');
const { MUSIC_DIR, MUSIC_FILES } = await import('../src/engine/music_files.js');
// The hooks travel with the engine in src/engine.js, so the bench composes the
// same way: without them emit() is missing and the inventory throws.
const { hooks } = await import('../src/engine/engine_hooks.js');
const { tickerRun, NEWS_MAX_MS } = await import('../src/engine/ticker.js');
const { inventory } = await import('../src/engine/engine_inventory.js');
const { vendingMachine, crankDelays } = await import('../src/engine/engine_vending.js');
const { voice } = await import('../src/engine/engine_voice.js');
// Hoisted for the bench below. The music tests further down import it again
// inside their own scope, which is what they did before and is left alone.
const { audio } = await import('../src/engine/engine_audio.js');
const { voiceHash } = await import('../src/engine/sha1.js');
const { renderRecipe, resolveRef } = await import('../src/engine/recipe.js');
const { useLanguage, language, t, tf } = await import('../src/i18n/i18n.svelte.js');
// dayName() and the balance keys: the bench names what it expects through the
// SAME dictionary the engine reads, never through the German words themselves.
// A test that spells out display text passes in one language and says nothing
// about the other - and it stayed green while the English weekly balance was
// demonstrably wrong (GLOSSAR 7b, case twenty-nine).
const { dayName, dayNameValue } = await import('../src/engine/engine_week.js');
// engine_ui is NOT spread into the harness engine (its functions need the DOM);
// the boot lines are pure computation, so they are called on it directly.
const { ui } = await import('../src/engine/engine_ui.js');
const { portal, lexiconWord } = await import('../src/engine/engine_portal.js');
const portalRules = await import('../src/engine/portal.js');
const { noticeboard } = await import('../src/engine/engine_board.js');
const boardRules = await import('../src/engine/board.js');
const { intranetPages, findIn } = await import('../src/engine/intranet_pages.js');
const { state, freshDay, freshArchive, snapshotDay } = await import('../src/engine/engine_state.svelte.js');
const { KEYS } = await import('../src/engine/keys.js');

// The rune decides what t() answers; loadCore() above has already put the
// matching tree in place, so this only moves the pointer.
await useLanguage(LANG);

// --- engine composition with UI stubs (later spread wins) --------------------
const calls = { overlays: [], end: null, boots: 0, resumeInfo: '' };
const engine = {
    state,
    ...core, ...events, ...week, ...scores, ...inventory, ...hooks, ...vendingMachine,
    // The pixel stage's bridge, real: with no stage loaded (stageRun.mod)
    // every call in it does nothing, and its own section below loads a
    // recording one.
    ...stage,
    // The day's film over it, real as well: it runs only where the recording
    // stage has a playFilm, which its own test gives it.
    ...film,
    // The diary as a book, real: the stub below writes no page, so nothing is
    // kept but where a test writes one.
    ...book,
    // The excuses, real: the end of the day closes their box.
    ...excuses,
    ...firstNotes,
    // The company portal and the noticeboard, real: they touch the state and
    // the two trees.
    ...portal, ...noticeboard,
    // The real narrator, not a stub. It builds no Audio element until it is
    // given something to say, and finishGame() calls it to stop the voice
    // reading the day's last result over the night screen - a stub there would
    // make that test pass whatever the engine does.
    //
    // ...audio with it, because the narrator leans on three things that live
    // there - canSetVolume, duckMusic and audioCtx - and the engine always
    // carries both. While the voice only ever stopped in this bench none of
    // them was reached; the first line it actually SPEAKS here walks into all
    // three (6.4: the hint in front of the first mail). Both are harmless
    // with no tracks loaded: duckMusic bails on a missing track, and
    // playMusic/stopMusic below still win as stubs - later spread wins.
    ...audio, ...voice,
    showOverlay(t) { const id = overlayId(t); calls.overlays.push(id); openOverlays.add(id); },
    hideOverlay(t) { openOverlays.delete(overlayId(t)); },
    // Answered off that set rather than off the fake document. Every element
    // the stub hands out reports no classes at all, so the real
    // isOverlayOpen() said YES to every id it was ever asked about - which
    // pinned windowOverTerminal() at true and, with it, the boss clock's own
    // guard: state.bossTimer could not tick down anywhere in this suite, and
    // the 6.4 pause had to be held by reading the source instead.
    isOverlayOpen: (t) => openOverlays.has(overlayId(t)),
    // The real one, over the same set: the radio asks it whether the day has
    // begun, and without it the start screens were never open here.
    STARTUP_OVERLAYS: ui.STARTUP_OVERLAYS, isStartupOverlayOpen: ui.isStartupOverlayOpen,
    lockScroll() {}, releaseScroll() {},
    renderHeader() {}, updateUI() {}, disableButtons() {},
    setTerminalIdle() {}, setTerminalMorning() {},
    // The real three, not stubs: since 6.4 a notice can carry a continuation
    // (the hint in front of the first mail and the first emergency), and a
    // stub that forgets it would make the bench prove the opposite of the
    // game. They touch nothing but the state and the stubbed overlay.
    showModal: ui.showModal, closeModal: ui.closeModal, dismissModal: ui.dismissModal,
    showEnd(end) { calls.end = end; state.modal = { open: true, ...end, isEnd: true }; },
    showFloatingText() {}, reportImpact() {}, animateItemToBackpack() {},
    playMusic() {}, stopMusic() {}, playAudio() {}, updatePresence() {},
    playBootSequence(cb) { calls.boots++; cb(); },
    closeSettings() {}, updatePhoneVisibility() {}, checkForNews() {},
    renderTerminal(ev, type) { calls.terminal = [ev, type]; },
    setTerminalEvent(type, title, text, opts, isChain, charName, nodes, followUp) { calls.termEvent = { type, title, charName, followUp }; },
    setTerminalResult(text, m, l, a, b, action, buttonKey, buttonColor, tickets, speak, extra) { calls.termResult = { m, l, a, b, action, buttonKey, tickets, door: extra?.door }; },
    // Since 6.0 log() is handed a RECIPE, not a sentence. The stub keeps it as
    // it arrives: a test that asserts on the rendered German would be asserting
    // on the display, and the whole point of the recipe is that the display is
    // no longer where the identity lives.
    log(spec) { (calls.logs ??= []).push(spec); },
    unlockAchievement(id) { calls.achs.push(id); calls.achStufen.push(engine.difficultyTier()); },
    generateDiaryEntry: () => 'diary stub',
    // finishGame() closes the day's windows through engine_ui. These six touch
    // nothing but state, the stubbed overlay and the fake document, so the real
    // ones run here: a stub would make the day-end test pass whatever they do.
    closeDayWindows: ui.closeDayWindows,
    closeLoreModal: ui.closeLoreModal,
    closeTeam: ui.closeTeam,
    // The boss clock asks this before every tick (6.4), so the bench carries
    // the real one rather than a stub that would answer whatever suits. It
    // only answers honestly because isOverlayOpen above does.
    windowOverTerminal: ui.windowOverTerminal,
    // Whether the window is a phone's: the pixel look asks it.
    PHONE_LAYOUT: ui.PHONE_LAYOUT, phoneLayout: ui.phoneLayout,
    // How drunk Müller is, the classic look's blur and the shake setting the
    // stage is told: the real three, touching the state, the fake document
    // and the storage alone.
    drunkLevel: ui.drunkLevel, drunkBlur: ui.drunkBlur, toggleShake: ui.toggleShake,
    // The way from a scene to the noticeboard and the intranet, real as well.
    openFromScene: ui.openFromScene, findDoor: ui.findDoor, backfillDoors: ui.backfillDoors,
};

const resetState = () => {
    Object.assign(state, freshDay(1.0));
    openOverlays.clear();         // a window left open by one test is a window the next one asks about
    state.difficultyMult = 1.0;   // freshDay does not carry it - otherwise a value leaks from the last test
    state.week = { active: false, level: null, dayIndex: 1, weekLog: [], repAtWeekStart: {} };
    state.archive.stats = { daysStarted: 0, daysSurvived: 0, daysRageQuit: 0, daysFired: 0 };
    // Reset the achievements too: the gala test unlocks them, and a later
    // Friday would otherwise end in the party instead of the balance sheet.
    state.archive.achievements = [];
    state.archive.achievementDiffs = {};
    // The evening is once per career, so a run that had one would refuse to
    // record the next test's.
    state.archive.gala = null;
    // Which doors a career has opened (6.5). Nothing else reads it, so
    // clearing it here cannot reach another test.
    state.archive.seenOptions = {};
    state.archive.doors = [];
    // What the portal keeps for the career (8.3).
    Object.assign(state.archive, { deals: [], files: [], talks: null });
    state.achievements = [];
    state.pendingEnd = null;
    state.modal = { open: false };
    calls.overlays = []; calls.end = null; calls.boots = 0; calls.terminal = null; calls.achs = []; calls.achStufen = []; calls.reloaded = false; calls.termResult = null;
    engine._resumeKind = null;
    store.clear();
    // The bench plays an ordinary day, not the first minute of a career: the
    // two hints that stand in front of the first mail and the first emergency
    // have been read. Their own test clears these again (6.4).
    store.set(KEYS.seenFirstMail, 'true');
    store.set(KEYS.seenFirstBoss, 'true');
};

let passed = 0;
// Awaits every test body: async tests (ensure!) must not interleave.
const ok = async (name, fn) => { await fn(); passed++; console.log('  ✓ ' + name); };

// ---------------------------------------------------------------- mode entry
console.log('Entering the mode:');
await ok('startWeekSelect with no saves shows the week modal', () => {
    resetState();
    engine.startWeekSelect();
    assert.ok(calls.overlays.includes('week-modal'));
});
await ok('setWeekDifficulty starts Monday and counts weeksStarted', () => {
    resetState();
    engine.setWeekDifficulty('normal');
    assert.equal(state.week.active, true);
    assert.equal(state.week.level, 'normal');
    assert.equal(state.tickets, 1);
    assert.equal(state.archive.stats.weeksStarted, 1);
});

// -------------------------------------------------------------------- night
console.log('Clocking off Mon-Thu -> night:');
await ok('16:30 on day 2 queues the night, not clocking off, and suppresses the gala', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 2;
    state.time = 16 * 60 + 30;
    state.tickets = 8; state.al = 60; state.cr = 20;
    state.ticketWarning = true;     // in a real game you were fired long ago, on passing 7
    // Even a valid gala invitation must not fire mid-week:
    const realParty = engine.partyInvitation;
    engine.partyInvitation = () => ({ isParty: true });
    engine.checkEndConditions();
    engine.partyInvitation = realParty;

    assert.equal(state.pendingEnd.isNight, true);
    // Identities, not words: both stand on a screen that is held open, so both
    // are recipes and the display resolves them (6.1).
    assert.deepEqual(state.pendingEnd.title, { k: 'week.night.title', v: { day: dayNameValue(1, true) } });
    assert.deepEqual(state.pendingEnd.nextDay, dayNameValue(2));
    assert.equal(renderRecipe(state.pendingEnd.title), tf('week.night.title', { day: dayName(1).toUpperCase() }));
    assert.equal(state.pendingEnd.night.ticketsAfter, 2);       // ceil(8*0.25)
    assert.equal(state.archive.stats.survived_week_normal ?? 0, 0, 'counted while the player can still come back to it');
});
await ok('finishGame shows the night screen (no end screen, no reload path)', () => {
    engine.finishGame();
    assert.equal(state.modal.open, true);
    assert.equal(state.modal.isNight, true);
    assert.equal(state.modal.isEnd, false);
    assert.equal(calls.end, null);                              // showEnd NOT called
    assert.equal(state.pendingEnd, null);
});
await ok('Closed on the night screen, the week comes back to it, and the day counts once', () => {
    // The last event is over, but nobody has gone on from it to the terminal.
    store.delete(KEYS.weekState);
    Object.assign(state, { activeEvent: true, morningMoodShown: true, pendingEnd: { isNight: true } });
    const synced = [];
    engine.finishGame.call({ ...engine, showNightScreen() {}, syncRun: now => synced.push([now, store.has(KEYS.weekState)]), state });
    assert.deepEqual(synced.at(-1), [true, true], 'the cloud file does not hear of the night');
    const slot = store.get(KEYS.weekState), { stats } = state.archive;
    resetState();
    state.archive.stats = stats;
    store.set(KEYS.weekState, slot ?? '');
    assert.equal(engine.offerResume('week'), true, 'the night screen saves nothing');
    // the real one runs the end's checks, the bench's does nothing
    const { updateUI } = engine;
    engine.updateUI = engine.checkEndConditions;
    try { engine.resumeDay(); } finally { engine.updateUI = updateUI; }
    assert.deepEqual([state.time, state.week.dayIndex, state.modal.isNight], [16 * 60 + 30, 2, true], 'the week went on from somewhere else');
    assert.deepEqual([state.modal.night?.ticketsAfter, state.pendingEnd], [2, null]);
    assert.equal(stats.survived_week_normal ?? 0, 0, 'counted by coming back');
});
await ok('continueWeekNight: night carried out, checkpoint saved, morning booted', () => {
    engine.continueWeekNight();
    assert.equal(state.week.dayIndex, 3);                       // Wednesday
    assert.equal(state.archive.stats.daysSurvived ?? 0, 0);     // the day counters stay clean
    assert.equal(state.archive.stats.survived_week_normal, 1);  // counted in the week namespace
    assert.ok(state.tickets >= 2);                              // carry-over 2 + possibly the morning mood
    assert.equal(calls.boots, 1);
    assert.equal(state.morningMoodShown, true);                 // reset() ran on into the morning
    assert.ok(engine.loadWeek());                               // the slot exists
    assert.equal(engine.loadWeek().week.dayIndex, 3);
});

// ------------------------------------------------------------------ week end
console.log('End of the week (won and lost):');
await ok('Friday 16:30 -> week survived, with balance sheet, statistics and a cleared slot', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5;
    state.week.weekLog = [
        { dayIndex: 1, endTickets: 4, endL: 20, endA: 31, endB: 24, coffee: 3, mailsIgnored: 1 },
        { dayIndex: 2, endTickets: 2, endL: 27, endA: 35, endB: 28, coffee: 2, mailsIgnored: 0 },
        { dayIndex: 3, endTickets: 5, endL: 34, endA: 43, endB: 33, coffee: 4, mailsIgnored: 2 },
        { dayIndex: 4, endTickets: 3, endL: 41, endA: 47, endB: 37, coffee: 1, mailsIgnored: 0 },
    ];
    state.time = 16 * 60 + 30; state.tickets = 6; state.coffeeConsumed = 2;
    state.fl = 52; state.al = 44; state.cr = 39;
    state.meetingDone = true;              // Friday ends only after the meeting
    engine.checkEndConditions();
    assert.deepEqual(state.pendingEnd.title, { k: 'end.weekTitle' });
    engine.finishGame();

    assert.ok(calls.end);
    // The balance sheet travels as a snapshot, not as HTML (6.1): the level as
    // an id, the days as indices, the values as numbers. What becomes of it on
    // screen is decided by components/WeekBalance.svelte - and therefore by
    // whatever language is running.
    const weekBalance = calls.end.balance;
    assert.equal(calls.end.text ?? '', '', 'the balance sheet must no longer travel as text');
    assert.equal(weekBalance.mode, 'easy');
    assert.equal(weekBalance.rows.length, 5, 'four logged days and the Friday');
    // closing values instead of peaks, rounded
    assert.deepEqual(weekBalance.rows[0], { day: 0, win: true, tickets: 4, l: 20, a: 31, b: 24 }, 'Montagszeile');
    assert.deepEqual(weekBalance.rows[4], { day: 4, win: true, tickets: 6, l: 52, a: 44, b: 39 }, 'Freitagszeile');
    assert.equal(weekBalance.coffee, 12);                            // 3+2+4+1+2
    assert.equal(weekBalance.mails, 3);
    assert.equal(state.archive.stats.weeksSurvived, 1);
    assert.equal(state.archive.stats.weeksSurvived_easy, 1);    // a completed week, its own key
    assert.equal(state.archive.stats.survived_week_easy, 1);    // the Friday as a week DAY
    assert.equal(state.archive.stats.weekBestDay, 5);
    assert.equal(state.week.active, false);
    assert.equal(engine.loadWeek(), null);                      // slot cleared
});
await ok('Rage quit on Wednesday: the day is named, weeksRageQuit, the valve counts once', () => {
    resetState();
    engine.startWeek('hard');
    state.week.dayIndex = 3;
    state.al = 100;
    state.rageWarningReceived = true;                           // the week valve is spent
    engine.checkEndConditions();
    // cause, not the title: the title is a dictionary entry and reads
    // differently in the other language.
    assert.equal(state.pendingEnd.cause, 'rage');
    // A sentence inside a sentence: the week note wraps the lead, both as a
    // recipe, the day as an id.
    assert.deepEqual(state.pendingEnd.lead,
                     { k: 'week.endsOn', v: { base: { k: 'end.rageQuit' }, day: dayNameValue(2) } });
    assert.ok(renderRecipe(state.pendingEnd.lead).includes(dayName(2)));
    engine.finishGame();

    // The failed day names its cause instead of its figures - and the cause is
    // the screen's own title, so a recipe as well.
    assert.deepEqual(calls.end.balance.rows.at(-1),
                     { day: 2, win: false, title: { k: 'end.rageTitle' } });
    assert.equal(state.archive.stats.weeksRageQuit, 1);
    assert.equal(state.archive.stats.weekBestDay, 2);           // two days got through
    assert.equal(state.archive.stats.weekVentSaves, 1);         // once per week, in the week's own key
    assert.equal(state.archive.stats.ventSaves ?? 0, 0);        // the day key stays day mode only
    assert.equal(state.week.active, false);
});
await ok('The end screen records identities, not sentences', () => {
    // The rule from src/engine/recipe.js, applied to the last screen that still
    // broke it: the state holds the identity, the display renders. An end screen
    // stands for as long as the player reads it, which makes it the most
    // sensitive place in the game for a finished sentence.
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 4;
    state.week.weekLog = [
        { dayIndex: 1, endTickets: 2, endL: 10, endA: 20, endB: 10, coffee: 1, mailsIgnored: 0 },
        { dayIndex: 2, endTickets: 3, endL: 20, endA: 30, endB: 20, coffee: 1, mailsIgnored: 1 },
        { dayIndex: 3, endTickets: 4, endL: 30, endA: 40, endB: 30, coffee: 1, mailsIgnored: 0 },
    ];
    state.tickets = 10;
    engine.checkEndConditions();
    engine.finishGame();

    const end = calls.end;
    // No field holds prose: title and lead are recipes, the balance sheet is
    // numbers, and `text` is empty - only the warning boxes still need it.
    assert.equal(typeof end.title, 'object', 'the title is a sentence again');
    assert.equal(typeof end.lead, 'object', 'the lead is a sentence again');
    assert.deepEqual(end.title, { k: 'end.firedTitle' });
    assert.equal(end.lead.k, 'week.endsOn');
    assert.equal(end.lead.v.base.k, 'end.ticketsLead');
    assert.deepEqual(end.lead.v.day, dayNameValue(3));
    assert.equal(end.text ?? '', '', 'the end screen carries finished HTML again');
    for (const row of end.balance.rows) {
        for (const statField of ['tickets', 'l', 'a', 'b']) {
            if (row[statField] !== undefined) assert.equal(typeof row[statField], 'number', `${statField} is not a number`);
        }
    }
    // And both recipes resolve in the running language instead of standing
    // there as keys.
    assert.equal(renderRecipe(end.title), t('end.firedTitle'));
    assert.ok(renderRecipe(end.lead).includes(dayName(3)));
});
await ok('The party report names every achievement exactly once', () => {
    // achievedIds gets an entry per unlock, so an achievement upgraded on the
    // same evening stands in it twice. The old string version then showed the
    // trophy twice; a keyed list cannot be drawn from that at all - in the played
    // game it threw each_key_duplicate and took the whole end screen with it.
    resetState();
    state.achievedIds = ['ach_party', 'ach_ninja', 'ach_party'];
    state.isPartyMode = true; state.partyProgress = 12;
    engine.finishParty('SYNERGY!', 'Testabend.');
    const ids = calls.end.party.achievements;
    assert.equal(new Set(ids).size, ids.length, 'an achievement is listed twice in the report');
    assert.ok(ids.includes('ach_party') && ids.includes('ach_ninja'), JSON.stringify(ids));
});
await ok('The diary records the draw, not the page', async () => {
    // The last place that still held prose. What is written down now is WHICH
    // lines were drawn - paths into the tree - and which marks go into them;
    // renderDiary() puts the sentences together from that. So the page follows a
    // language switch too, and the modal's language stamp could be dropped.
    resetState();
    await ensure('diary');
    engine.startWeek('normal');
    state.week.dayIndex = 3; state.tickets = 3;
    const entry = buildDiary(state, 'WIN');

    assert.ok(entry.paragraphs.length >= 3, 'too few paragraphs for the probe');
    for (const p of entry.paragraphs) {
        assert.equal(p.text, undefined, 'a paragraph holds a finished sentence again');
        assert.ok(Array.isArray(p.parts) && p.parts.length, 'a paragraph has no parts');
        for (const diaryPart of p.parts) {
            const partRef = diaryPart.ref ?? diaryPart.intro?.ref;
            assert.ok(partRef, 'a part is not a reference: ' + JSON.stringify(diaryPart));
            assert.equal(partRef.p, 'diary');
            assert.equal(partRef.path[0] in DB.diary, true, `there is no slot ${partRef.path[0]}`);
            assert.ok(DB.diary[partRef.path[0]][partRef.path[1]], 'the path leads nowhere');
        }
    }
    // The marks are figures and names - except the weekday, which is a recipe.
    // Only the ones its lines carry: the page is kept in the book for years.
    const carried = entry.paragraphs.flatMap(p => p.parts).filter(one => one.ref.p === 'diary')
        .flatMap(one => [...resolveRef(one.ref).matchAll(/\{(\w+)\}/g)].map(m => m[1]));
    assert.deepEqual(Object.keys(entry.tokens).sort(), [...new Set(carried)].sort());
    if (entry.tokens.weekday) assert.deepEqual(entry.tokens.weekday, dayNameValue(2));

    // And rendered, it comes out as a page with no open marks.
    const diaryPage = renderDiary(entry);
    assert.equal(diaryPage.dayIndex, 2);
    assert.equal(diaryPage.paragraphs.length, entry.paragraphs.length);
    for (const p of diaryPage.paragraphs) {
        assert.ok(p.text.length, 'a paragraph comes out empty');
        assert.ok(!/\{\w+\}/.test(p.text), p.text);
    }
});
await ok('A page from 5.x stays put, a reference into nothing is dropped', () => {
    // Two edges, both from the same rule: what has no identity is shown as it
    // stands; what has one that will not resolve is dropped rather than guessed
    // at. The same answer recipe.js gives.
    const fromOldSave = renderDiary({ dayIndex: 1, paragraphs: [{ text: 'From an old save.', tone: 'body' }] });
    assert.equal(fromOldSave.paragraphs[0].text, 'From an old save.');

    const droppedLine = renderDiary({ dayIndex: 0, tokens: {}, paragraphs: [
        { tone: 'body', parts: [{ ref: { p: 'diary', path: ['gibtesnicht', 0, 'lines', 0] } }] },
    ] });
    assert.equal(droppedLine.paragraphs.length, 0, 'a reference into nothing was guessed at');

    // And a paragraph with a hole in it is not the paragraph.
    const gap = renderDiary({ dayIndex: 0, tokens: {}, paragraphs: [
        { tone: 'body', parts: [{ ref: { p: 'diary', path: ['people', 0, 'lines', 0] } }] },
    ] });
    assert.equal(gap.paragraphs.length, 0, 'a line with a hole in it is shown');
});
await ok('The display renders what the screen wrote down', () => {
    // Svelte components do not run here, so the source is read - as it is for
    // the tutorial's speech bubble and closing screen. What is checked is
    // precisely what the state no longer does.
    const modalSrc = readFileSync(new URL('../src/components/EndScreen.svelte', import.meta.url), 'utf-8');
    assert.ok(/renderRecipe/.test(modalSrc), 'EndScreen does not resolve recipes');
    // a page that is not there has no marker, and a marker pressed on another
    // evening falls back to the first one there is
    assert.match(modalSrc, /\{ key: 'diary', there: !!modal\.diary \}/);
    assert.match(modalSrc, /\.filter\(x => x\.there\)/);
    assert.match(modalSrc, /tabs\.find\(x => x\.key === picked\) \?\? tabs\[0\]/);

    const entrySrc = readFileSync(new URL('../src/components/diary/DiaryEntry.svelte', import.meta.url), 'utf-8');
    assert.ok(/renderDiary\(diary\)/.test(entrySrc), 'the diary page is taken over rather than rendered');

    // And the rule this very renderer would break quietly: it runs inside a
    // $derived, so it reads through tree(). Read straight off DB the page would
    // stay in one language while the frame around it changed - in Node that does
    // not show, because there the two are the same object.
    const diarySrc = readFileSync(new URL('../src/engine/engine_diary.js', import.meta.url), 'utf-8');
    const renderer = diarySrc.slice(diarySrc.indexOf('export function renderDiary'));
    assert.ok(/tree\(\)/.test(renderer), 'renderDiary does not read through tree()');
    assert.ok(!/\bDB\./.test(renderer), 'renderDiary reaches straight for DB again');

    const balanceSrc = readFileSync(new URL('../src/components/WeekBalance.svelte', import.meta.url), 'utf-8');
    // The columns have headings since 8.1 (F, A and C with a legend before that);
    // what is left of the sentences is one line of totals, in two numbers.
    for (const key of ['stat.tickets', 'stat.lazy', 'stat.aggro', 'stat.boss.short',
                       'week.summary.totalsOne', 'week.summary.totals']) {
        assert.ok(balanceSrc.includes(`'${key}'`), `WeekBalance does not know ${key}`);
    }
    assert.ok(/dayName\(/.test(balanceSrc), 'the balance sheet does not name the day through dayName()');

    const partySrc = readFileSync(new URL('../src/components/PartyReport.svelte', import.meta.url), 'utf-8');
    assert.ok(/tree\(\)/.test(partySrc), 'the party report does not read the achievements through tree()');
});
await ok('The time card: the day that broke, the week so far, and the day before a gala', () => {
    const src = (f) => readFileSync(new URL(`../src/components/${f}.svelte`, import.meta.url), 'utf-8');
    // One button leads on, and it is the one Space and the ring go to: the
    // markers, the share button and the film are buttons as well.
    const end = src('EndScreen');
    assert.equal([...end.matchAll(/<button[^>]*data-modal-continue/g)].length, 1);
    assert.equal([...src('EndModal').matchAll(/<button data-modal-continue/g)].length, 1);
    // An end reloads, a night goes on - and a notice does neither.
    assert.match(end, /isNight \? engine\.continueWeekNight\(\) : location\.reload\(\)/);
    assert.match(src('EndModal'), /\{#if modal\.open && \(modal\.isEnd \|\| modal\.isNight\)\}\s*<EndScreen \/>/);
    // Three causes point at a figure, on the day's card and in the week's row.
    const culprit = (f) => src(f).match(/CULPRIT = \{ ([^}]*) \}/)[1];
    assert.equal(culprit('DayReport'), "rage: 'al', chef: 'cr', tickets: 'tickets'");
    assert.equal(culprit('WeekBalance'), "rage: 'a', chef: 'b', tickets: 'tickets'");
    // startParty() wipes the day the gala follows; the card shows the day.
    assert.match(src('DayReport'), /game\.closingFigures \?\? game/);

    // The night puts today under the ledger, which only gets it in the morning.
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 2;
    state.week.weekLog = [{ dayIndex: 1, endTickets: 4, endL: 20, endA: 31, endB: 24 }];
    Object.assign(state, { tickets: 6, fl: 52, al: 44, cr: 39 });
    engine.queueNightEnd();
    const night = state.pendingEnd.night;
    assert.deepEqual([night.ticketsBefore, night.fl, night.alBefore, night.crBefore], [6, 52, 44, 39], 'the night no longer says how the day ended');
    assert.equal(state.week.weekLog.length, 1, 'the day is in the ledger already and would stand there twice');
    for (const read of ['d.dayIndex - 1', 'd.endTickets ?? 0', 'd.endL ?? 0', 'd.endA ?? 0', 'd.endB ?? 0', 'modal.night.ticketsBefore', 'modal.night.fl', 'modal.night.alBefore', 'modal.night.crBefore']) assert.ok(end.includes(read), `the card does not read ${read}`);
});
await ok('recordDayResult does NOT count the valve flags daily in week mode', () => {
    resetState();
    engine.startWeek('easy');
    state.rageWarningReceived = true;
    engine.recordDayResult('survived');
    engine.recordDayResult('survived');
    assert.equal(state.archive.stats.ventSaves ?? 0, 0);        // only recordWeekResult counts
    assert.equal(state.archive.stats.weekVentSaves ?? 0, 0);    // and only into the week key
});

// -------------------------------------------------------------- morning death
console.log('Morning end check:');
await ok("9 tickets carried + the morning mood's tickets (in need of leave, +3) = out at once", () => {
    resetState();
    engine.startWeek('hard');
    state.week.dayIndex = 4;
    state.tickets = 9;
    engine.triggerMorningMood('tickets');                       // the engine's own test path

    assert.equal(state.tickets, 12);
    assert.ok(calls.end, 'the week end screen must have appeared');
    assert.equal(calls.end.cause, 'tickets');
    assert.deepEqual(calls.end.lead,
                     { k: 'week.endsOn', v: { base: { k: 'end.ticketsLead' }, day: dayNameValue(3) } });
    assert.equal(state.archive.stats.weeksFired, 1);
    assert.equal(state.week.active, false);
});

// ----------------------------------------------------------- resume & restart
console.log('Resume & restart:');

// A save slot is not only written by saveDay/saveWeek. adoptCloudRun writes
// whatever the cloud hands over into an empty slot, unvalidated, so the
// loaders are the last gate before the payload becomes the running game.
await ok('A day payload that is not a day is refused', () => {
    resetState();
    for (const junk of ['[]', '5', '"x"', 'null', '{}', '{"time":"noon"}']) {
        store.set('layer8_day', junk);
        assert.equal(engine.loadDay(), null, `loadDay swallowed ${junk}`);
    }
    // And the honest one still gets through.
    resetState();
    state.time = 11 * 60; state.dayActive = true;
    engine.saveDay();
    assert.ok(engine.loadDay(), 'a real day is no longer offered');
});

await ok('A week payload without its day is refused', () => {
    resetState();
    // Everything loadWeek used to check is correct here - only the day is
    // missing, and resumeWeek would hand that to Object.entries().
    store.set('layer8_week',
              '{"week":{"active":true,"level":"easy","dayIndex":3,"weekLog":[]},"savedAt":9}');
    assert.equal(engine.loadWeek(), null);
    store.set('layer8_week',
              '{"week":{"active":true,"level":"easy","dayIndex":3,"weekLog":[]},"day":"x","savedAt":9}');
    assert.equal(engine.loadWeek(), null);
});

await ok('A curve point missing a key does not poison the week ledger', () => {
    resetState();
    engine.startWeek('normal');
    state.time = 16 * 60 + 30;
    // What an unmigrated or foreign save can hold: a point without `b`, and
    // a null element. Every other reader answers both with `?? 0`.
    state.statHistory = [{ m: 600, l: 10, a: 40 }, null, { m: 700, l: 20, a: 55, b: 30 }];
    engine.advanceWeekNight();
    const row = state.week.weekLog[0];
    assert.equal(row.peakA, 55);
    assert.equal(row.peakB, 30);
    assert.ok(Number.isFinite(row.peakA) && Number.isFinite(row.peakB),
              'a peak arrived as NaN and would be stored as null');
});

await ok('offerResume(week) finds the week slot and routes resumeDay to resumeWeek', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 2;
    state.tickets = 4; state.morningMoodShown = true; state.time = 11 * 60;
    engine.saveWeek();

    // Fresh boot: state cleared, only the save slot survives
    const slot = store.get('layer8_week');
    resetState();
    store.set('layer8_week', slot);

    assert.equal(engine.offerResume('week'), true);
    assert.equal(engine._resumeKind, 'week');
    assert.ok(calls.overlays.includes('resume-modal'));

    engine.resumeDay();                                         // the dialog button
    assert.equal(state.week.active, true);
    assert.equal(state.week.dayIndex, 2);
    assert.equal(state.tickets, 4);
    assert.equal(state.time, 11 * 60);
});
await ok('A 5.0 save brings its day curve along (migration)', () => {
    resetState();
    // Exactly the shape 5.0 wrote: t for the clock, f/a/c for the three bars.
    // Every reader accesses them with `?? 0` - without a migration the curve
    // would quietly drop to zero instead of throwing.
    const oldPoints = {
        time: 11 * 60, difficultyMult: 1.0,
        statHistory: [{ t: 480, f: 0, a: 0, c: 0 }, { t: 620, f: 25, a: 40, c: 35 }]
    };
    engine.applyRestoredDay(oldPoints);

    assert.deepEqual(state.statHistory, [
        { m: 480, l: 0,  a: 0,  b: 0 },
        { m: 620, l: 25, a: 40, b: 35 }
    ], 'the old curve point was not converted');

    // Applied twice it must break nothing - a new point carries no t and falls
    // through the condition.
    const again = engine.migrateStatPoints(state.statHistory);
    assert.deepEqual(again, state.statHistory, 'the migration is not idempotent');

    // `tk` is deliberately NOT invented for an old point: that day had
    // tickets, nobody wrote them down, and a zero would draw a flat line
    // along the bottom saying "not one ticket all day".
    for (const p of state.statHistory) {
        assert.equal('tk' in p, false, 'the migration invents a ticket count the old save never had');
    }
});

await ok('The day card draws what the end screen shows', async () => {
    // The game is free and lives on being shown to somebody, and all a player
    // could hand over was the address. Drawn on a canvas rather than carried
    // over from the SVG: a foreign font taints a canvas and the picture cannot
    // be read back at all. Checked through a stub context, so the bench needs
    // no browser - what matters is WHAT it draws, in what order.
    const { CARD, drawDayCard } = await import('../src/engine/share_card.js');
    assert.deepEqual(CARD, { w: 1200, h: 630 }, 'the card is no longer the size a chat shows unscaled');

    const calls = [];
    const ctx = new Proxy({}, {
        get: (_, prop) => {
            if (prop === 'measureText') return (s) => ({ width: String(s).length * 10 });
            if (prop === 'getImageData') return () => ({ data: [] });
            return (...args) => { calls.push(prop + '(' + args.join(',') + ')'); };
        },
        set: (_, prop, value) => { calls.push(prop + '=' + value); return true; },
    });

    const points = [
        { m: 480, l: 0,  a: 0,  b: 0,  tk: 0 },
        { m: 700, l: 20, a: 90, b: 40, tk: 5 },
        { m: 990, l: 50, a: 60, b: 95, tk: 9 },
    ];
    drawDayCard(ctx, {
        title: 'Feierabend', lead: 'Ein Satz dazu.', mode: 'MITTWOCH', isWin: true,
        curveLabel: 'Tagesverlauf',
        url: 'https://example.invalid/game', points,
        stats: [{ label: 'Faulheit', value: '50%', colour: '#34d399' }],
    });

    const text = calls.join(' | ');
    assert.match(text, /fillText\(Feierabend/, 'the verdict is missing from the card');
    assert.match(text, /fillText\(FAULHEIT/, 'the stat labels are missing');
    assert.match(text, /fillText\(https:\/\/example\.invalid\/game/, 'nobody could find the game from this card');
    assert.match(text, /strokeStyle=#34d399/, 'the laziness line was not drawn');
    assert.match(text, /strokeStyle=#c084fc/, 'the ticket line was not drawn');
    // Solid: this card differs from the end screen on purpose, because four
    // dashed lines crossing each other at this size read as a scribble. The
    // guide lines ARE dashed, so what has to hold is that none of their dashes
    // is still active when a curve is stroked.
    //
    // Walked rather than matched. /setLineDash\(\)[\s\S]*strokeStyle=/ was the
    // first attempt and could not fail: the guide loop's last pass is the 100%
    // line, which is solid, so an empty setLineDash() stands between the
    // guides and the curves whether or not anything reset it. This holds the
    // outcome instead, and so it also catches the real risk - reordering those
    // three guide values, which leaves the loop ending on a dashed line.
    const CURVES = ['#34d399', '#fb923c', '#ef4444', '#c084fc'];
    let dash = '';
    let pen = '';
    for (const call of calls) {
        if (call.startsWith('setLineDash(')) dash = call.slice('setLineDash('.length, -1);
        else if (call.startsWith('strokeStyle=')) pen = call.slice('strokeStyle='.length);
        else if (call === 'stroke()' && CURVES.includes(pen)) {
            assert.equal(dash, '', 'the curve inherits the guide line\'s dashes again');
        }
    }
    // And a key, or the picture is four coloured lines and no answer.
    assert.match(text, /fillText\(FAULHEIT,92/, 'the card carries no key for its curve');

    // Scales, or the lines float over an empty box: a stranger cannot tell
    // which way is bad, over how long, or that ten tickets is the end.
    assert.match(text, /fillText\(100,/, 'the percent scale is gone');
    assert.match(text, /fillText\(08,/, 'the hours are gone, so the shape has no duration');
    // Told apart from the '10' on the hour axis by the colour set right
    // before it - the two are the same two characters, and matching the text
    // alone passed with the whole ticket scale commented out.
    const ticketScale = calls.some((c, i) => c === 'fillStyle=#c084fc'
        && calls.slice(i + 1, i + 4).some(next => next.startsWith('fillText(10,')));
    assert.ok(ticketScale, 'the ticket scale is gone');
    // And a name for what the panel shows: statHistory is ONE DAY, so in a
    // week the heading says the week while the panel shows one of its five.
    assert.match(text, /fillText\(TAGESVERLAUF,/, 'the curve does not say what it is');
    // Won and lost days must not look the same at a glance.
    assert.match(text, /fillStyle=#34d399[\s\S]*fillRect\(0,0,1200,6\)/, 'a won day carries no accent of its own');

    // An older day recorded no tickets at all, and the card must not invent a
    // flat zero along the bottom for it - same rule as the end screen.
    const older = calls.length;
    calls.length = 0;
    drawDayCard(ctx, { title: 'x', lead: 'x', mode: 'x', isWin: false, url: 'x', stats: [], curveLabel: 'x',
                       points: points.map(({ tk, ...rest }) => rest) });
    assert.ok(older > 0);
    assert.equal(calls.join(' | ').includes('strokeStyle=#c084fc'), false,
                 'the card drew a ticket line for a day that never recorded one');
});

await ok('A curve point carries the ticket pile', () => {
    // The pile is the most common way to lose a day, and the chart on the one
    // screen a player holds still and reads left it out until 6.4. A save
    // format, so it comes with a migration and this test (CLAUDE.md).
    resetState();
    state.statHistory = [];
    state.time = 9 * 60;
    state.tickets = 4;
    state.fl = 10; state.al = 20; state.cr = 30;
    events.recordStatPoint.call(engine);
    assert.deepEqual(state.statHistory.at(-1), { m: 540, l: 10, a: 20, b: 30, tk: 4 },
                     'the point no longer carries what it is read for');

    // And the chart draws the line only where there is one to draw.
    const chart = readFileSync(new URL('../src/components/DayChart.svelte', import.meta.url), 'utf-8');
    assert.match(chart, /points\.some\(p => p\.tk !== undefined\)/,
                 'the chart no longer asks whether the tickets were recorded');

    // A lane for each, with its name beside it (8.1): four lines in one frame
    // were told apart by colour and dashes, and on a busy day by neither.
    const stats = chart.slice(chart.indexOf('const STATS = ['), chart.indexOf('];', chart.indexOf('const STATS = [')));
    assert.deepEqual([...stats.matchAll(/key: '(\w+)'/g)].map(m => m[1]), ['l', 'a', 'b', 'tk']);
    assert.match(stats, /key: 'tk'[^\n]*max: TICKET_MAX[^\n]*steps: true/, 'the pile is drawn on the scale of a hundred, or as a slope');
    assert.match(chart, /lanes = \$derived\(hasTickets \? STATS : STATS\.filter\(s => s\.key !== 'tk'\)\)/, 'a day without recorded tickets shows an empty lane');
    assert.match(chart, /class="who"[^\n]*\{t\(s\.label\)\}/, 'a lane no longer says what it is');
});

await ok('Point at an hour of the day curve: the figures of that moment, and what happened', async () => {
    const { dayPoints, pointNear, logLineOf } = await import('../src/components/day-curve.js');
    // Several points stand in one minute - a result and the warning it brought.
    // From the left it is the first of them, past the line the last.
    const day = [{ m: 480 }, { m: 510 }, { m: 640, a: 100 }, { m: 640, a: 50 }, { m: 700 }];
    assert.deepEqual([0, 494, 496, 600, 639, 640, 660, 999].map(m => pointNear(day, m)), [0, 0, 1, 2, 2, 3, 3, 4], 'it stops between two decisions, or one end of a jump is out of reach');

    // The day ends where the card says it does, also after a last call.
    const at1620 = [{ m: 980, l: 1, a: 2, b: 3, tk: 4 }], closing = { fl: 1, al: 2.4, cr: 3 };
    assert.equal(dayPoints(at1620, { time: 980, tickets: 4, ...closing }), at1620, 'a day that ended on its last decision gets a second end');
    assert.deepEqual(dayPoints(at1620, { time: 995, tickets: 5, ...closing }).at(-1), { m: 995, l: 1, a: 2, b: 3, tk: 5 });
    assert.equal('tk' in dayPoints([{ m: 980, l: 1 }], { time: 995, tickets: 5, ...closing }).at(-1), false, 'an old day gets one ticket figure at its end');
    assert.equal(dayPoints(at1620, { time: 700, tickets: 5, ...closing }), at1620, 'the curve runs backwards');
    assert.deepEqual(dayPoints(undefined, state), []);

    // Which line belongs to a point is written down, not guessed from the
    // minute: a mail's line comes after its minutes have passed, and an item,
    // a favour and a warning stand in the minute of the answer before them.
    resetState();
    await ensure('items');
    const real = { log: engine.log, timeout: globalThis.setTimeout }, later = [];
    const told = () => state.statHistory.map((_, i) => logLineOf(state.logEntries, i));
    const act = (what, does) => {
        const before = state.statHistory.length;
        does();
        assert.equal(state.statHistory.length, before + 1, `${what} left no point`);
        while (later.length) later.shift()();
        return told().at(-1);
    };
    try {
        engine.log = ui.log; state.narrationEnabled = false;
        globalThis.setTimeout = (fn, ms) => { if (ms === 500) later.push(fn); return 0; };
        state.logEntries = []; state.lastLogMsg = null;
        assert.equal(act('the morning', () => engine.triggerMorningMood('aggro')), DB.moods.find(m => m.id === state.lastMoodId).text);
        assert.equal(act('an answer', () => engine.resolveTerminal({ r: 'x', m: 10, a: 5, rep: { kevin: -5 } }, 'coffee')), 'x', 'a badge or a remark speaks over the result');
        state.isEmailOpen = true; state.emailOutcome = null; state.email = { id: 'probe', opts: [] };
        assert.match(act('a mail', () => engine.resolveEmail({ t: 'y', r: 'the reply', m: 7, a: 4 }, false)), /the reply/, 'a mail that took its time is not found any more');
        state.isEmailOpen = true; state.emailOutcome = null; state.email = { id: 'probe2', opts: [] };
        assert.match(act('a letter that ran out', () => engine.resolveEmail(null, true)), /10|Radar|radar/);
        const item = Object.keys(DB.items).find(id => DB.items[id].use?.a && !DB.items[id].use.cooldown);
        engine.grantItem(item); state.pendingItem = item;
        assert.equal(act('an item', () => engine.confirmUseItem()), DB.items[item].use.log);
        for (const [kind, does] of [['rage', () => engine.openRageValve()], ['chef', () => engine.issueChefWarning()]])
            assert.ok(DB.special.valveTexts[kind].includes(act(kind, does)), `the ${kind} valve moves a bar by half and the log is silent`);
        // and none of them took another one's place
        const all = told();
        assert.equal(all[0], null, 'the start of the day has somebody else\'s line');
        assert.equal(new Set(all.slice(1)).size, all.length - 1, 'two points tell the same');
    } finally { engine.log = real.log; globalThis.setTimeout = real.timeout; engine.clearDayTimers(); }
    // The chat and the favours write theirs the same way.
    const src = (file) => readFileSync(new URL(`../src/engine/${file}`, import.meta.url), 'utf-8');
    assert.match(src('engine_events.js'), /path: \['results', id, 'txt'\] \} \} \} \}, '', true\);/, 'the outcome of a chat is not tied to its point');
    assert.match(src('engine_favours.js'), /this\.recordStatPoint\(\);\n\s*this\.log\(text, 'text-yellow-300', true\);/);
    assert.match(src('engine_favours.js'), /this\.recordStatPoint\(\);\n\s*said\.forEach\([^\n]*, !i\)\);/);

    // The four figures come from one point, whatever the day looks like, and
    // the line is reached without a mouse.
    const chart = readFileSync(new URL('../src/components/DayChart.svelte', import.meta.url), 'utf-8');
    assert.match(chart, /here = \$derived\(points\[cursor \?\? last\]\)/);
    assert.match(chart, /<b>\{figure\(here, s\)\}<\/b>/, 'the column no longer shows the moment pointed at');
    assert.match(chart, /role="slider" tabindex="0"[\s\S]{0,260}aria-valuetext=\{spoken\}/);
    assert.match(chart, /ArrowLeft: from - 1, ArrowRight: from \+ 1, Home: 0, End: last/);
    assert.match(chart, /touch-action: pan-y/, 'a finger on the curve no longer scrolls the page');
});

await ok('The boot line of an old save names the running version', () => {
    resetState();
    // A save written under 5.0. init() writes the version line as the session's
    // first log entry, and because setDifficulty does not reset the day it
    // travels into the save with it. Restored unchanged, the log claims a
    // different version from the header beside it.
    const oldPoints = {
        time: 11 * 60, difficultyMult: 1.0,
        logEntries: [
            { id: 1, time: '08:00', msg: 'System v5.0.0 loaded. Waiting for user...', color: '' },
            { id: 2, time: '08:00', msg: 'Modus: MITTWOCH. Business as usual.',     color: '' },
            { id: 3, time: '09:15', msg: 'Kaffee geholt.',                          color: '' }
        ]
    };
    engine.applyRestoredDay(oldPoints);

    // On restoring, the boot line is turned into a recipe - the one place where a
    // 5.x line gets its identity back. So it is checked rendered rather than by
    // looking at a field.
    const start = renderRecipe(state.logEntries[0]);
    assert.ok(start.includes(engine.VERSION),
              `the boot line does not name ${engine.VERSION}: ${start}`);
    assert.ok(!start.includes('v5.0.0'), 'the old version is still there');
    assert.equal(state.logEntries[0].msg, undefined, 'the old sentence is still in the entry');
    // The rest of the log is memory and stays untouched.
    assert.equal(state.logEntries[1].msg, 'Modus: MITTWOCH. Business as usual.');
    assert.equal(state.logEntries[2].msg, 'Kaffee geholt.');
    assert.equal(state.logEntries.length, 3, 'an entry was added or lost');
});
await ok('With no boot line nothing is rewritten', () => {
    resetState();
    // A later day of a week: the counter runs on, id 1 does not occur. And a long
    // day pushes the boot line out of the buffer anyway.
    const oldPoints = {
        time: 11 * 60, difficultyMult: 1.0,
        logEntries: [
            { id: 47, time: '08:00', msg: 'Modus: MITTWOCH. Business as usual.', color: '' },
            { id: 48, time: '09:15', msg: 'Kaffee geholt.',                      color: '' }
        ]
    };
    engine.applyRestoredDay(oldPoints);
    assert.deepEqual(state.logEntries.map(e => e.msg),
                     ['Modus: MITTWOCH. Business as usual.', 'Kaffee geholt.']);
});
await ok('A 5.0 week row comes along (migration)', () => {
    resetState();
    const oldRows = [
        { dayIndex: 1, endTickets: 4, endFl: 20, endAl: 31, endCr: 24, peakA: 50, peakC: 30, coffee: 3, mailsIgnored: 1 },
        { dayIndex: 2, endTickets: 2, endL: 27, endA: 35, endB: 28, peakA: 40, peakB: 40, coffee: 2, mailsIgnored: 0 }
    ];
    const migrated = engine.migrateWeekLog(oldRows);

    assert.deepEqual(migrated[0], { dayIndex: 1, endTickets: 4, coffee: 3, mailsIgnored: 1,
                               endL: 20, endA: 31, endB: 24, peakA: 50, peakB: 30 },
                     'the old week row was not converted');
    assert.deepEqual(migrated[1], oldRows[1], 'neue Wochenzeile angefasst');
    assert.equal(migrated[0].endFl, undefined, 'an old key survives');
    assert.equal(migrated[0].peakC, undefined, 'an old key survives');
});
await ok('A night checkpoint (morning unplayed) routes the resume through the morning', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 3;
    state.morningMoodShown = false;                             // the signature of a night save
    engine.saveWeek();
    const slot = store.get('layer8_week');
    resetState();
    store.set('layer8_week', slot);

    engine.offerResume('week');
    engine.resumeDay();
    assert.equal(state.morningMoodShown, true);                 // the morning ran (end check included)
});
await ok('discardDay in a week context clears only the week slot', () => {
    resetState();
    engine.startWeek('easy');
    engine.saveWeek();
    resetState();
    store.set('layer8_week', '{"week":{"active":true,"level":"easy","dayIndex":1,"weekLog":[]},"day":{"time":480}}');
    engine.offerResume('week');
    engine.discardDay();
    assert.equal(engine.loadWeek(), null);
});
await ok('softReset during a week restarts the week on Monday', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 4;
    state.tickets = 7; state.al = 80; state.morningMoodShown = true;
    state.week.weekLog = [{ dayIndex: 1 }, { dayIndex: 2 }, { dayIndex: 3 }];
    engine.saveWeek();

    engine.softReset();
    assert.equal(state.week.active, true, 'the week has to be running');
    assert.equal(state.week.dayIndex, 1, 'back to Monday');
    assert.equal(state.week.level, 'normal', 'the condition stays as chosen');
    assert.equal(state.week.weekLog.length, 0, 'the old log was not discarded');
    // No fixed values here: the restart plays Monday morning right away and
    // its mood is random. What matters is that the baggage is gone.
    assert.ok(state.tickets < 7, `tickets not reset: ${state.tickets}`);
    assert.ok(state.al < 80, `aggro not reset: ${state.al}`);
    assert.equal(state.archive.stats.weeksStarted, 2, 'a restart is a new attempt');
    assert.ok(calls.boots >= 1);
});
await ok('Every overlay answers to Escape, or is a named exception', () => {
    // The knowledge modal did not: Escape fell straight through its branch and
    // opened the SETTINGS on top of it. The week's condition picker had the same
    // hole. One forgotten line in a chain of fifteen is invisible by reading -
    // so the chain is held against the markup instead.
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    const esc = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const ui  = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');

    const escChain = esc.slice(esc.indexOf("key === 'escape'"), esc.indexOf('HOTKEY BLOCKING'));
    const start = (ui.match(/STARTUP_OVERLAYS:\s*\[([^\]]*)\]/) ?? [, ''])[1];

    // Named exceptions, each for a reason that stands in engine.js:
    //   settings-modal  IS the target of the last branch
    //   modal-overlay   branch D - a warning closes, an ending does not
    //   email-modal     branch A - an open mail is a decision, not a window
    //   tut-ask-modal   branch A - a question, not a window
    const allowedOverlays = new Set(['settings-modal', 'modal-overlay', 'email-modal', 'tut-ask-modal']);

    const overlays = [...new Set([...html.matchAll(/id="([a-z-]+-modal)"/g)].map(m => m[1]))];
    assert.ok(overlays.length >= 15, `only ${overlays.length} overlays found - has the markup changed?`);

    const silent = overlays.filter(id =>
        !allowedOverlays.has(id) && !escChain.includes(`'${id}'`) && !start.includes(`'${id}'`));
    assert.deepEqual(silent, [], `Escape does not reach: ${silent.join(', ')}`);

    // The start screen itself stays, what was opened from it closes: up to 8.0
    // the archive and the menu ignored Escape there. Asked of the window on
    // top, so every door of the start screen has to stand above it.
    assert.match(escChain, /STARTUP_OVERLAYS\.includes\(engine\.topmostDialog\(\)\?\.id\)/);
    const z = (id) => Number(html.match(new RegExp(`id="${id}"[^>]*?z-\\[?(\\d+)`))[1]);
    const floor = Math.max(...[...start.matchAll(/[a-z-]+-modal/g)].map(m => z(m[0])));
    for (const id of ['archive-modal', 'settings-modal', 'global-stats-modal', 'leaderboard-modal', 'save-export-modal', 'save-import-modal', 'report-modal'])
        assert.ok(z(id) > floor, `${id} lies under the start screen, Escape stops at it`);
});
await ok('A window shown at page load does not take the keyboard', () => {
    // showOverlay() hands the keyboard to the window it opens - right for a
    // window somebody asked for, wrong for one that is simply THERE at load.
    // intro-modal IS the start screen, so the game opened with the keyboard on
    // the DE/EN switch in its corner, and Firefox drew a focus ring around it
    // while Chromium drew none: with no input yet to judge by, the two
    // browsers disagree about what :focus-visible means. Found on 01.11.2026
    // by the operator, on Firefox.
    //
    // Asserted on the source because the bench's document has no focus and no
    // listeners; the behaviour itself was measured in the built game.
    const ui = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');

    // The flag exists and is set by real input, not by anything the game does.
    const listener = ui.match(/for \(const ev of \[([^\]]*)\]\)[\s\S]{0,220}?playerHasActed = true/);
    assert.ok(listener, 'nothing sets playerHasActed from an input event');
    for (const ev of ['pointerdown', 'keydown', 'touchstart']) {
        assert.ok(listener[1].includes(ev), `${ev} does not count as the player acting`);
    }

    // And showOverlay asks before it moves the keyboard. Scoped to the body of
    // the function, so a guard sitting somewhere else does not pass for it.
    const show = ui.slice(ui.indexOf('showOverlay: function'), ui.indexOf('Counterpart to showOverlay'));
    assert.ok(show.length > 200, 'showOverlay could not be read');
    assert.match(show, /if \(!playerHasActed\) return;/,
        'showOverlay moves the keyboard before the player has pressed anything');
    assert.ok(show.indexOf('playerHasActed') < show.indexOf('.focus()'),
        'the guard stands after the focus it is supposed to guard');
});
await ok('A mail stands above every window, and no key answers it by accident', () => {
    // Found together in the audit after 7.1, measured in the built game with
    // real key presses. A mail drops on its timer onto whatever is open, and
    // at z-2000 it landed BEHIND the menu, the archive, the chronicle and the
    // other fullscreen views: invisible, the countdown running, the keyboard
    // on its first answer. showOverlay() put the ring there 30 ms after any
    // mail arrived, so Space meant for the screen behind answered the letter.
    // With the ring anywhere else Space reached THROUGH the letter to the
    // terminal's continue, which can read closing time. And a confirm key
    // bound to anything but Space or Enter did nothing on a focused button.
    //
    // Asserted on the source: the bench has no layout, no focus and no
    // listeners. The behaviour was measured in the preview.
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    const compDir = new URL('../src/components/', import.meta.url);
    const sources = [['index.html', html], ...readdirSync(compDir, { recursive: true })
        .filter(f => f.endsWith('.svelte'))
        .map(f => [f, readFileSync(new URL(f, compDir), 'utf-8')])];

    // Every dialog, the state-flag ones in the components included, with the
    // layer it opens on. A dialog without a z-index of its own is reported
    // rather than skipped: it would stack by document order, which nobody
    // decides on purpose.
    const layers = [];
    for (const [file, text] of sources) {
        for (const m of text.matchAll(/<[a-z]+\b[^<]*?role="dialog"[^<]*?>/g)) {
            const id = (m[0].match(/\bid="([^"]+)"/) ?? [, file])[1];
            const z = m[0].match(/\bz-(\d+)\b/);
            assert.ok(z, `the dialog ${id} has no z-index of its own`);
            layers.push({ id, z: Number(z[1]) });
        }
    }
    assert.ok(layers.length >= 23, `only ${layers.length} dialogs found - has the markup changed?`);
    const mail = layers.find(l => l.id === 'email-modal');
    assert.ok(mail, 'the mail window is gone from the markup');
    const over = layers.filter(l => l !== mail && l.z >= mail.z).map(l => `${l.id} (${l.z})`);
    assert.deepEqual(over, [], `a mail would drop behind ${over.join(', ')}`);

    // The keyboard stays on the window, not on an answer.
    assert.match(html.match(/<div id="email-modal"[^>]*>/)[0], /\sdata-focus-self[\s>]/,
        'the mail does not ask to keep the keyboard on itself');
    const ui = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const show = ui.slice(ui.indexOf('showOverlay: function'), ui.indexOf('Counterpart to showOverlay'));
    const self = show.search(/if \(el\.hasAttribute\('data-focus-self'\)\) \{\s*el\.setAttribute\('tabindex', '-1'\);\s*el\.focus\(\);\s*return;/);
    assert.ok(self > 0, 'showOverlay hands the mail\'s keyboard to its first answer');
    assert.ok(self < show.indexOf('this.focusablesIn(el)'), 'the window is focused only after a control was picked');

    // Shift+Tab from the window itself stays inside it.
    const kb = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    assert.match(kb, /if \(here === dialog \|\| !dialog\.contains\(here\)\) \{ event\.preventDefault\(\);/,
        'the Tab trap lets Shift+Tab walk out of a window that holds the keyboard on itself');

    // The confirm key: a rebound one presses the focused button, and an open
    // mail swallows what its own continue did not take - after that continue,
    // before the notice, the phone and the terminal behind it.
    const confirm = kb.slice(kb.indexOf('// 3. CONFIRM'), kb.indexOf('// 3b. READ ALOUD'));
    assert.ok(confirm.length > 500, 'the confirm branch could not be read');
    assert.match(confirm, /engine\.topmostDialog\(\)\?\.contains\(here\)\) \{\s*if \(key !== 'space' && key !== 'enter'\) press\(here\);\s*return;/,
        'a rebound confirm key does nothing on a focused button');
    const swallow = confirm.search(/if \(engine\.state\.isEmailOpen\) \{ event\.preventDefault\(\); return; \}/);
    assert.ok(swallow > 0, 'the confirm key reaches through an open mail');
    assert.ok(swallow > confirm.indexOf("querySelector('#email-modal button[data-continue]')"),
        'the open mail swallows the key before its own continue can take it');
    for (const behind of ["querySelector('#modal-content button", "getElementById('phone-notification')",
                          "querySelector('#terminal-content button[data-continue]')"]) {
        const at = confirm.indexOf(behind);
        assert.ok(at > 0, `${behind} is gone from the confirm branch`);
        assert.ok(swallow < at, `the confirm key reaches ${behind} through an open mail`);
    }
});
await ok('A restart clears the end screen out of the state, not only off the screen', () => {
    // Since 6.1 components/EndModal.svelte renders off `modal.open`, so hiding
    // the overlay leaves the old screen mounted behind it. softReset() and
    // softResetWeek() used to do exactly that: seen in the played game, the
    // rage-quit screen was still in the state after the restart.
    resetState();
    ui.showEnd.call(engine, { title: { k: 'end.weekTitle' }, isWin: true });
    assert.equal(state.modal.open, true, 'the screen did not open');

    ui.dismissModal.call(engine);
    assert.equal(state.modal.open, false, 'the end screen is still in the state');
    assert.equal(state.modal.isEnd, false, 'isEnd survived');
    assert.equal(state.modal.title, '', 'the title survived');

    // And both restarts go through it rather than hiding the container by hand.
    const wSrc = readFileSync(new URL('../src/engine/engine_week.js', import.meta.url), 'utf-8');
    const cSrc = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    const weekSlice = wSrc.slice(wSrc.indexOf('softResetWeek: function'), wSrc.indexOf('softResetWeek: function') + 900);
    const tag = cSrc.slice(cSrc.indexOf('softReset: function'), cSrc.indexOf('softReset: function') + 900);
    assert.ok(/dismissModal\(\)/.test(weekSlice), 'softResetWeek hides the overlay by hand again');
    assert.ok(/dismissModal\(\)/.test(tag), 'softReset hides the overlay by hand again');
});
await ok('The day asks for the diary, the one pool with no call site of its own', () => {
    // buildDiary() reads DB.diary straight and falls back to a single line if it
    // is missing - silently. Seen in the played game: a whole day, and the night
    // screen said "No entry. The day was long enough." So the day start asks for
    // it, hours before the page is written.
    const src = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    const reset = src.slice(src.indexOf('reset: function'), src.indexOf('clearDayTimers: function'));
    assert.ok(/ensure\('diary'\)/.test(reset), 'reset() no longer asks for the diary');

    // And the warm-up that is supposed to cover it has to be given a deadline:
    // requestIdleCallback promises nothing on its own.
    const dataSrc = readFileSync(new URL('../src/data.js', import.meta.url), 'utf-8');
    const pre = dataSrc.slice(dataSrc.indexOf('export function prefetchAll'));
    assert.ok(/timeout:\s*\d+/.test(pre), 'prefetchAll runs without a deadline again');
});
await ok('Resuming raises nothing - five interruptions move no counter', () => {
    resetState();
    engine.startWeek('easy');
    state.morningMoodShown = true;
    state.dayActive = true;                                     // the day has already been played
    engine.incrementStat('daysStarted');
    engine.incrementStat('started_week_easy');
    const before = JSON.stringify(state.archive.stats);

    for (let i = 0; i < 5; i++) {
        engine.saveWeek();
        const slot = store.get('layer8_week');
        const snapshot = JSON.parse(JSON.stringify(state.archive.stats));
        resetState();
        state.archive.stats = snapshot;
        store.set('layer8_week', slot);
        engine.offerResume('week');
        engine.resumeDay();
    }
    assert.equal(JSON.stringify(state.archive.stats), before, 'resuming counted');
    assert.equal(state.week.active, true);
});

// ------------------------------------------------------- mode separation (fix)
console.log('Keeping the modes apart (bug fix):');
await ok('Entering the day mode ignores the saved week', () => {
    resetState();
    engine.startWeek('easy');
    engine.saveWeek();
    const slot = store.get('layer8_week');
    resetState();
    store.set('layer8_week', slot);

    engine.start();                                             // the workday button
    assert.ok(!calls.overlays.includes('resume-modal'));
    assert.ok(calls.overlays.includes('difficulty-modal'));     // the ordinary day flow
    assert.ok(engine.loadWeek());                               // the week slot untouched
});
await ok('Entering the week mode ignores the saved day', () => {
    resetState();
    state.time = 11 * 60; state.tickets = 3;                    // day mode with progress
    engine.saveDay();
    assert.ok(engine.loadDay());

    engine.startWeekSelect();                                   // the working-week button
    assert.ok(!calls.overlays.includes('resume-modal'));
    assert.ok(calls.overlays.includes('week-modal'));           // straight to the condition picker
    assert.ok(engine.loadDay());                                // the day slot untouched
});
await ok('Discarding from the week picker leads back to the week picker', () => {
    resetState();
    engine.startWeek('normal');
    engine.saveWeek();
    const slot = store.get('layer8_week');
    resetState();
    store.set('layer8_week', slot);

    engine.startWeekSelect();
    assert.ok(calls.overlays.includes('resume-modal'));
    engine.discardDay();                                        // "discard"
    assert.equal(engine.loadWeek(), null);
    assert.ok(calls.overlays.includes('week-modal'));           // NOT the day dialog
    assert.ok(!calls.overlays.includes('difficulty-modal'));
});

// ------------------------------------------------------------- contingents (3a)
console.log('Daily quotas (package 3a):');
await ok('Formula: a large pool is capped at MAX, a small remainder hits MIN', async () => {
    resetState();
    await ensure('coffee', 'server', 'calls', 'sidequests');
    engine.startWeek('easy');
    assert.equal(engine.weekContingentLeft('coffee'), 20);      // ~203 events -> the cap
    assert.equal(engine.weekContingentLeft('calls'), 17);
    assert.equal(engine.weekContingentLeft('sidequest'), 26);   // singular button -> pool key

    const orig = DB.server;
    DB.server = orig.slice(0, 9);                               // 9 left
    state.week.dayIndex = 3;                                    // 3 days left -> ceil(9/3·1.3)=4
    state.week.contingents = {};
    assert.equal(engine.weekContingentLeft('server'), 8);       // MIN 8 takes
    DB.server = orig;
});
await ok('spendContingent counts down, the night resets', () => {
    resetState();
    engine.startWeek('normal');
    const start = engine.weekContingentLeft('calls');
    engine.spendContingent('calls');
    assert.equal(engine.weekContingentLeft('calls'), start - 1);
    engine.advanceWeekNight();
    assert.equal(state.week.contingents.calls ?? null, null);   // lazy until the first draw
    assert.equal(engine.weekContingentLeft('calls'), 17);       // Tuesday, pool still deep
});
await ok('Quota 0: trigger() delivers the idle event, and it costs time', async () => {
    resetState();
    engine.startWeek('easy');
    state.week.contingents = { coffee: 0 };
    const origRandom = Math.random;
    Math.random = () => 0.99;                                   // dodge the boss and the encounter
    await engine.trigger('coffee');
    Math.random = origRandom;
    assert.equal(calls.terminal?.[0]?.id, 'fallback_week_coffee');
    assert.equal(calls.terminal[0].opts[0].m, 20);              // the simulator's contract: time passes
    assert.equal(calls.terminal[0].opts[0].a, 0);               // sim contract: the wall pays nothing
    assert.equal(state.week.contingents.coffee, 0);             // idling consumes nothing
});
await ok('Day mode has no quotas (spend is a no-op)', () => {
    resetState();                                               // week.active false
    engine.spendContingent('coffee');
    assert.deepEqual(state.week.contingents ?? {}, {});
});
// ------------------------------------------------------- stat values (v5.0)
console.log('Stat values:');
await ok('Values stay within 0..100 when assigned', () => {
    resetState();
    state.fl = 98;
    events.addStat.call(engine, 'fl', 7);
    assert.equal(state.fl, 100, 'slipped above 100');
    state.al = 3;
    events.addStat.call(engine, 'al', -20);
    assert.equal(state.al, 0, 'slipped below 0');
});
await ok('An event cannot make the display overshoot', () => {
    resetState();
    state.fl = 96; state.al = 95; state.cr = 97;
    // resolveTerminal is the path the phone sidequests take as well
    events.resolveTerminal.call(engine, { m: 5, l: 15, a: 20, b: 25, r: 'x' }, 'sidequest');
    for (const k of ['fl', 'al', 'cr'])
        assert.ok(state[k] <= 100, `${k} stands at ${state[k]}`);
});
await ok('The fatal threshold is still reached at exactly 100', () => {
    resetState();
    state.al = 90;
    events.addStat.call(engine, 'al', 50);   // would come to 140 without the cap
    assert.equal(state.al, 100, 'the cap was missed');
    assert.ok(state.al >= 100, 'the fatal check (>= 100) would no longer bite');
});

// -------------------------------------------------------------- music (v5.0)
console.log('Music:');
{
    // Audio stub - the real element does not exist under node.
    class FakeAudio {
        constructor(src) { this.src = src; this.volume = 1; this.paused = true; this.loop = false; this.preload = ''; this._h = {}; this.currentTime = 0; this.ended = false; }
        play() { this.paused = false; return Promise.resolve(); }
        pause() { this.paused = true; }
        addEventListener(e, f) { this._h[e] = f; }
    }
    globalThis.Audio = FakeAudio;
    const { audio } = await import('../src/engine/engine_audio.js');
    const mus = { state, ...audio };
    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    await ok('A track fades in rather than starting hard', async () => {
        state.musicEnabled = true; state.musicVolume = 0.8;
        mus.initMusic();
        mus.playMusic('office');
        const key = state.currentMusicTrack;
        assert.equal(mus.bgmTracks[key].volume, 0, 'does not start at 0');
        await wait(750);
        assert.ok(Math.abs(mus.bgmTracks[key].volume - mus.musicTarget(key)) < 0.02, 'does not fade to the target volume');
    });

    await ok('The replaced track is paused and reset to its volume', async () => {
        state.musicEnabled = true; state.musicVolume = 0.8;
        mus.initMusic();
        mus.playMusic('office');
        const previousTrack = state.currentMusicTrack;
        await wait(700);
        mus.playMusic('boss');
        await wait(500);
        assert.ok(mus.bgmTracks[previousTrack].paused, 'the old track keeps playing');
        // must not stay at 0, or a later play() without fade would be silent
        assert.ok(Math.abs(mus.bgmTracks[previousTrack].volume - mus.musicTarget(previousTrack)) < 0.02, 'the volume was not reset');
    });

    await ok('The music follows the tab, but only what it paused itself', async () => {
        state.musicEnabled = true; state.musicVolume = 0.8;
        mus.initMusic();
        mus.playMusic('office');
        const key = state.currentMusicTrack;
        const all = () => Object.values(mus.bgmTracks);
        // Inside the fade-in (7.2): up to then a running fade kept the tab
        // from pausing anything, and a tab left within 600 ms of a scene
        // change played on in the background.
        await wait(100);
        assert.ok(mus.fadeTimers[key], 'the bench lost its fade-in');
        mus.bgmTracks[key].currentTime = 30;      // the fake does not advance
        globalThis.document.hidden = true;
        mus.syncMusicToVisibility();
        assert.ok(mus.bgmTracks[key].paused, 'the music played on in a tab nobody was looking at');
        assert.ok(Math.abs(mus.bgmTracks[key].volume - mus.musicTarget(key)) < 0.02,
                  'the fade-in was left half-way, and the piece would come back at that');

        globalThis.document.hidden = false;
        mus.syncMusicToVisibility();
        assert.equal(state.currentMusicTrack, key, 'coming back brought another piece');
        assert.equal(mus.bgmTracks[key].paused, false, 'the music never came back');
        await wait(750);

        // A track the GAME stopped is none of its business - otherwise coming
        // back to the tab would resurrect music that was switched off.
        mus.stopMusic(0);
        globalThis.document.hidden = true;  mus.syncMusicToVisibility();
        globalThis.document.hidden = false; mus.syncMusicToVisibility();
        assert.ok(mus.bgmTracks[key].paused, 'a stopped track came back with the tab');

        // A decision that falls into the hidden tab - the morning after a
        // boot sequence the player walked away from - waits for the way back,
        // and the way back makes it for the moment it finds: here the clock
        // moved on to the afternoon meanwhile.
        const { CUES } = await import('../src/engine/music_cues.js');
        const kept = state.time;
        state.al = 0; state.cr = 0; state.time = 15 * 60;
        globalThis.document.hidden = true;
        mus.playMusic('office');
        assert.ok(all().every(t => t.paused), 'a piece started in a tab nobody was looking at');
        globalThis.document.hidden = false;
        mus.syncMusicToVisibility();
        assert.ok(mus.isAudible(state.currentMusicTrack), 'the decision the tab held back was never made');
        assert.equal(CUES[state.currentMusicTrack].pool, 'afternoon', 'the way back played the piece from before');
        state.time = kept;
        await wait(750);

        // So does a piece that runs out there...
        const now = state.currentMusicTrack;
        globalThis.document.hidden = true;
        mus.bgmTracks[now]._h.ended();
        assert.ok(mus.musicPausedByTab, 'a piece ending in the hidden tab left nothing for the way back');
        globalThis.document.hidden = false;
        mus.syncMusicToVisibility();
        assert.ok(mus.isAudible(state.currentMusicTrack), 'the piece that ran out was never followed');
        await wait(750);

        // ...and a stop meanwhile cancels the way back, or the end of a day
        // reached in the background would get its music back.
        mus.stopMusic(0);
        globalThis.document.hidden = true;
        mus.playMusic('office');
        mus.stopMusic(0);
        globalThis.document.hidden = false;
        mus.syncMusicToVisibility();
        assert.ok(all().every(t => t.paused), 'the music came back after a stop');
    });

    await ok('A platform that refuses track.volume is noticed', () => {
        // iOS accepts `track.volume = x`, ignores it and reads back 1, so the
        // slider and every fade were silently dead there. Detected by probing,
        // never by sniffing the user agent.
        const locked = { get volume() { return 1; }, set volume(v) { /* as iOS does */ } };
        const probe = { ...audio, state, bgmTracks: { locked }, gainNodes: {}, volumeWorks: null, audioCtx: null };
        assert.equal(probe.canSetVolume(locked), false, 'a refused volume passed as settable');
        // And with no audio graph to be had either, nothing throws: the fade
        // runs, it just stays inaudible - exactly as before this existed.
        // That is all the line below holds. The fake reads back 1 whatever is
        // written and gainNodes is empty, so it cannot observe the write; what
        // would fail here is a throw.
        probe.setTrackVolume('locked', 0.4);
        assert.equal(probe.trackVolume('locked'), 1, 'a refused volume became something other than 1');

        const open = { volume: 1 };
        const fine = { ...audio, state, bgmTracks: { open }, gainNodes: {}, volumeWorks: null };
        assert.equal(fine.canSetVolume(open), true, 'a working volume was taken for broken');
        fine.setTrackVolume('open', 0.4);
        assert.ok(Math.abs(fine.trackVolume('open') - 0.4) < 1e-9, 'the element was not set');
        assert.deepEqual(fine.gainNodes, {}, 'a graph was built where none was needed');
    });

    await ok('No piece loops: one that ends brings on the next of its pool', async () => {
        // The house band (7.2) has an ending in every piece, and `ended` is
        // the one moment the music moves on without a scene asking. A piece
        // set to loop would never end, and the day would hear one piece.
        resetState();
        state.musicEnabled = true; state.musicVolume = 0.8;
        state.isPartyMode = false; state.bossTimer = null; state.activeEvent = false;
        state.time = 11 * 60;                                // the office proper
        mus.initMusic();
        mus.musicRun = null;
        const cues = await import('../src/engine/music_cues.js');
        for (const id of Object.keys(cues.CUES)) {
            const track = mus.trackFor(id);
            assert.ok(track, `${id} has no file in music_files.js`);
            assert.equal(track.loop, false, `${id} loops and would never end`);
        }
        mus.playMusic('office');
        const first = state.currentMusicTrack;
        assert.equal(cues.CUES[first].pool, 'day');
        await wait(700);
        mus.bgmTracks[first]._h.ended();                     // the piece runs out
        const next = state.currentMusicTrack;
        assert.notEqual(next, first, 'the piece followed itself');
        assert.equal(cues.CUES[next].pool, 'day', 'the next piece came from another pool');
        assert.equal(mus.bgmTracks[next].currentTime, 0, 'the next piece began in the middle');
        mus.stopMusic(0);
    });

    await ok('The volume slider beats a running fade', async () => {
        state.musicEnabled = true; state.musicVolume = 0.8;
        mus.initMusic();
        mus.playMusic('office');
        const key = state.currentMusicTrack;
        mus.setMusicVolume(0.3);      // in the middle of the fade-in
        await wait(750);
        assert.ok(Math.abs(mus.bgmTracks[key].volume - mus.musicTarget(key)) < 0.02,
                  `the fade overwrites the slider: ${mus.bgmTracks[key].volume}`);
    });

    await ok('A duck inside a stop does not undo the stop', async () => {
        // stopMusic() fades out and pauses in the fade's callback. A duck
        // fade replaced that fade and its pause with it: a line ending inside
        // the 400 ms of a restart (the settings' sample, hushed as the menu
        // closes) left the old piece playing under the new day's.
        state.musicEnabled = true; state.musicVolume = 0.8;
        mus.initMusic();
        mus.duckReasons = null;
        mus.playMusic('office');
        await wait(750);
        const key = state.currentMusicTrack;
        mus.duckMusic(true, 'narration');
        mus.stopMusic();
        await wait(100);
        mus.duckMusic(false, 'narration');
        await wait(500);
        assert.ok(mus.bgmTracks[key].paused, "the duck took the stop's pause away");
        assert.equal(mus.musicRuntime().leaving.has(key), false, 'the piece stayed on its way out');
        assert.ok(Math.abs(mus.bgmTracks[key].volume - mus.musicTarget(key)) < 0.02,
                  'the stopped piece was not left at its level for the next play()');
    });

    await ok('A piece that ends inside a stop brings on no other', async () => {
        state.musicEnabled = true; state.musicVolume = 0.8;
        mus.initMusic();
        mus.playMusic('office');
        await wait(750);
        const key = state.currentMusicTrack;
        mus.stopMusic();
        mus.bgmTracks[key]._h.ended();
        assert.equal(state.currentMusicTrack, key, 'the stop was answered with the next piece');
        await wait(500);
        assert.ok(Object.values(mus.bgmTracks).every(t => t.paused), 'a piece plays on after the stop');
    });

    await ok('A piece built again leaves the gain node of its old element behind', () => {
        // Where track.volume is refused (iOS) a plain element is heard through
        // a gain node of its own. startCue() replaces a plain element with
        // one in layers or in the room; if that graph then fails, the plain
        // element built after it must not find the old node - it would set
        // the volume on an element nobody hears and play at full blast.
        const box = { ...audio, state: { ...state }, musicRun: null, fadeTimers: {},
                      bgmTracks: { day_1: { paused: true } }, gainNodes: { day_1: 'old' },
                      musicGraphs: {}, wantsGraph: () => true, trackFor: () => null };
        box.startCue('day_1', 0);
        assert.equal('day_1' in box.bgmTracks, false, 'the plain element was kept');
        assert.equal('day_1' in box.gainNodes, false, "the old element's gain node was kept");
    });

    // ---------------------------------------- choosing the next piece (7.2)
    // The rules live in music_cues.js as pure functions, so they are held
    // here without any element at all; the engine half follows below.
    const cues = await import('../src/engine/music_cues.js');

    await ok('housePool() ranks the moment: gala, emergency, lunch, mood, clock', () => {
        const hp = cues.housePool;
        const at = (h, m = 0) => h * 60 + m;
        assert.equal(hp({ minute: at(8) }), 'morning');
        assert.equal(hp({ minute: at(9, 59) }), 'morning');
        assert.equal(hp({ minute: at(10) }), 'day', 'the morning ran past ten');
        assert.equal(hp({ minute: at(13, 59) }), 'day');
        assert.equal(hp({ minute: at(14) }), 'afternoon', 'the midday ran past two');
        // Each rank against the one below it.
        assert.equal(hp({ tense: true, minute: at(8) }), 'tense', 'the clock beat the mood');
        assert.equal(hp({ lunch: true, tense: true, minute: at(12) }), 'lunch', 'the mood beat lunch');
        assert.equal(hp({ boss: true, lunch: true, tense: true }), 'emergency', 'lunch beat the emergency');
        assert.equal(hp({ party: true, boss: true, lunch: true, tense: true }), 'gala', 'the emergency beat the gala');
        assert.equal(hp({ party: true, loc: 'lounge' }), 'lounge', 'the lounge has no piece of its own');
    });

    await ok('The mood does not flutter at its threshold', () => {
        const { nextMood, TENSE_ON, TENSE_OFF } = cues;
        assert.ok(TENSE_OFF < TENSE_ON, 'no gap between the two thresholds, so no hysteresis');
        assert.equal(nextMood('calm', TENSE_ON - 1, 0), 'calm');
        assert.equal(nextMood('calm', 0, TENSE_ON), 'tense', 'the radar alone does not make it tense');
        assert.equal(nextMood('calm', TENSE_ON, 0), 'tense', 'anger alone does not make it tense');
        // Inside the gap it holds whatever it was.
        assert.equal(nextMood('tense', TENSE_OFF, TENSE_OFF), 'tense', 'it let go inside the gap');
        assert.equal(nextMood('calm', TENSE_ON - 1, TENSE_ON - 1), 'calm', 'it took hold inside the gap');
        assert.equal(nextMood('tense', TENSE_OFF - 1, 0), 'calm', 'it never lets go');
    });

    await ok('A mood cuts into a running piece only by the rules', () => {
        const { changeOver, SOFT_MIN_PLAYED: P, SOFT_GAP_MS: G } = cues;
        for (const to of ['emergency', 'gala', 'lunch'])
            assert.equal(changeOver('day', to, 0, 0), 'cut', `${to} waited for the piece to end`);
        // Into the tense pool only after 45 s of the running piece, and once per 90 s.
        assert.equal(changeOver('day', 'tense', P - 1, G), 'keep', 'the mood cut into a piece that had just begun');
        assert.equal(changeOver('day', 'tense', P, G - 1), 'keep', 'two soft changes inside 90 seconds');
        assert.equal(changeOver('day', 'tense', P, G), 'soft', 'the mood never takes over');
        // Never back to calm in the middle of a piece, never for the clock.
        assert.equal(changeOver('tense', 'day', 999, Infinity), 'keep', 'relief cut into a piece');
        assert.equal(changeOver('morning', 'day', 999, Infinity), 'keep', 'the clock cut into a piece');
        assert.equal(changeOver('day', 'day', 0, 0), 'keep');
        // Out of the canteen after its 45 s; out of an emergency or the gala at once.
        assert.equal(changeOver('lunch', 'afternoon', P, G), 'soft', 'the canteen plays on into the afternoon');
        assert.equal(changeOver('lunch', 'afternoon', P - 1, G), 'keep');
        assert.equal(changeOver('emergency', 'day', 0, 0), 'cut', 'the emergency music outlived its emergency');
        assert.equal(changeOver('gala', 'day', 0, 0), 'cut');
    });

    await ok('The bag plays every piece before any twice, and never one twice in a row', () => {
        const { drawCue } = cues;
        const table = { a: { pool: 'tense' }, b: { pool: 'tense' }, c: { pool: 'tense' },
                        solo: { pool: 'lunch' }, x: { pool: 'day' }, y: { pool: 'day' } };
        // A fixed generator, so a failure here fails the same way every run.
        let seed = 7;
        const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
        const bags = {};
        const seen = [];
        let last = null;
        for (let i = 0; i < 300; i++) {
            const id = drawCue('tense', bags, last, rng, table);
            assert.notEqual(id, last, `"${id}" twice in a row at draw ${i}`);
            seen.push(id);
            last = id;
        }
        for (let i = 0; i < 300; i += 3)
            assert.equal(new Set(seen.slice(i, i + 3)).size, 3, `bag ${i / 3} repeats a piece before the others`);

        // A pool with one piece borrows rather than play it twice running...
        assert.ok(['x', 'y'].includes(drawCue('lunch', {}, 'solo', rng, table)), 'the canteen piece followed itself');
        assert.equal(drawCue('lunch', {}, 'x', rng, table), 'solo');
        // ...a pool with none borrows from its neighbour...
        assert.ok(['x', 'y'].includes(drawCue('morning', {}, null, rng, table)), 'an empty pool stayed silent');
        // ...and the one piece there is beats silence.
        assert.equal(drawCue('gala', {}, 'only', rng, { only: { pool: 'gala' } }), 'only');
        assert.equal(drawCue('emergency', {}, null, rng, {}), null);
    });

    await ok('After an emergency the interrupted piece carries on where it was', async () => {
        resetState();
        state.musicEnabled = true; state.musicVolume = 0.8;
        state.isPartyMode = false; state.bossTimer = null; state.activeEvent = false;
        mus.initMusic();
        mus.musicRun = null;
        mus.playMusic('office');
        const piece = state.currentMusicTrack;
        await wait(700);
        mus.bgmTracks[piece].currentTime = 83.5;          // well into the piece
        mus.playMusic('boss');
        const fight = state.currentMusicTrack;
        assert.equal(cues.CUES[fight]?.pool, 'emergency', 'the emergency did not interrupt');
        await wait(300);
        assert.ok(mus.bgmTracks[piece].paused, 'the office piece played on under the emergency');

        mus.playMusic('office');                          // what reset() says after the fight
        assert.equal(state.currentMusicTrack, piece, 'a new piece was drawn instead of the old one going on');
        assert.equal(mus.bgmTracks[piece].currentTime, 83.5, 'the piece started over');
        await wait(700);
        assert.equal(mus.bgmTracks[piece].paused, false, 'the piece never came back');
        assert.ok(mus.bgmTracks[fight].paused, 'the emergency music played on');

        // The next emergency starts its music from the top, not from where
        // the last one was left.
        mus.bgmTracks[fight].currentTime = 40;
        mus.playMusic('boss');
        assert.equal(mus.bgmTracks[state.currentMusicTrack].currentTime, 0, 'an emergency began in the middle of its music');
        mus.stopMusic(0);
    });

    // ------------------------------------------------- density (7.2, stage 2b)
    await ok('The pressure is the largest of the three, and each alone can max it', () => {
        const { pressure } = cues;
        assert.equal(pressure({}), 0);
        assert.equal(pressure({ tickets: 10 }), 1, 'a full ticket queue alone does not reach the top');
        assert.equal(pressure({ al: 100 }), 1, 'anger alone does not reach the top');
        assert.equal(pressure({ cr: 100 }), 1, 'the radar alone does not reach the top');
        // The largest, not a weighted sum: a radar of 95 on a quiet day is a
        // player one click from the sack.
        assert.equal(pressure({ tickets: 1, al: 10, cr: 95 }), 0.95);
        assert.ok(pressure({ cr: 60 }) > pressure({ cr: 40 }), 'the radar does not move it');
        assert.ok(pressure({ al: 60 }) > pressure({ al: 40 }), 'anger does not move it');
        assert.ok(pressure({ tickets: 6 }) > pressure({ tickets: 4 }), 'tickets do not move it');
        assert.equal(pressure({ tickets: 30, al: 400 }), 1, 'it runs past 1');
        assert.equal(pressure({ al: -20 }), 0, 'it runs below 0');
    });

    await ok('The rhythm never falls silent, and at full pressure it is all there', () => {
        const { rhythmGain, RHYTHM_FLOOR_DB, PULL_FROM } = cues;
        const floor = 10 ** (RHYTHM_FLOOR_DB / 20);
        assert.ok(rhythmGain(0) > 0, 'the floor is silence: the bed lays the seams of the split bare');
        assert.ok(Math.abs(rhythmGain(0) - floor) < 1e-9);
        assert.equal(rhythmGain(PULL_FROM), rhythmGain(0), 'the band pulls in before the day presses');
        assert.ok(rhythmGain(0.6) > rhythmGain(0.4), 'the rhythm does not follow the pressure');
        assert.equal(rhythmGain(1), 1, 'the full band is not the full piece');
        // A piece with a floor of its own keeps to it.
        assert.ok(Math.abs(rhythmGain(0, -12) - 10 ** (-12 / 20)) < 1e-9, 'a piece lost its own floor');
        assert.equal(rhythmGain(1, -12), 1);
    });

    // A Web Audio context for the bench: records what is built and what is
    // asked of it. `tone(channel, buffer)` fills an analyser's buffer.
    const fakeContext = (tone = () => {}) => {
        const made = { sources: [], splitters: [], targets: [], analysers: 0, filters: 0 };
        const node = (extra = {}) => ({ connect() {}, disconnect() {}, ...extra });
        const param = (value, name = '') => ({ value, setTargetAtTime(t, at, tau) { made.targets.push({ t, tau, name }); } });
        return {
            made, state: 'running', sampleRate: 48000, currentTime: 0,
            destination: node(), resume: () => Promise.resolve(),
            createMediaElementSource(el) { made.sources.push(el); return node(); },
            createChannelSplitter(n) { made.splitters.push(n); return node(); },
            createChannelMerger() { return node(); },
            createGain() { return node({ gain: param(1, 'gain') }); },
            createBiquadFilter() { made.filters++; return node({ type: 'lowpass', frequency: param(350, 'hz'), Q: param(1) }); },
            createAnalyser() {
                const channel = made.analysers++;
                return node({ fftSize: 2048, getFloatTimeDomainData: (buf) => tone(channel, buf) });
            },
        };
    };
    const { MUSIC_FILES, MUSIC_PROBE } = await import('../src/engine/music_files.js');

    await ok('Only a layered piece goes through the splitter, and only once the probe said yes', () => {
        const ctx = fakeContext();
        const box = { ...audio, state, audioCtx: ctx, layersWork: true, musicGraphs: null,
                      bgmTracks: null, gainNodes: {}, volumeWorks: null, musicPressure: null };
        box.initMusic();
        const fight = box.trackFor('emergency_2');
        assert.ok(fight.src.endsWith(MUSIC_FILES.emergency_2.stereo), 'the emergency did not load its stereo file');
        assert.equal(ctx.made.sources.length, 0, 'a stereo piece was routed through the graph');

        const day = box.trackFor('day_1');
        assert.ok(day.src.endsWith(MUSIC_FILES.day_1.quad), 'a layered piece did not load its four channels');
        assert.deepEqual(ctx.made.sources, [day], 'the layered piece is not in the graph');
        assert.deepEqual(ctx.made.splitters, [4], 'the four channels were not split');

        // Its volume is the graph's: the element stays at 1, the level moves.
        box.setTrackVolume('day_1', 0.3);
        assert.equal(day.volume, 1, 'the element volume was turned as well');
        assert.equal(box.trackVolume('day_1'), 0.3);
        assert.equal(box.musicGraphs.day_1.level.gain.value, 0.3, 'the level did not move');

        // Without the probe's yes the same piece plays its stereo file.
        const ctx2 = fakeContext();
        const shy = { ...audio, state, audioCtx: ctx2, layersWork: false, musicGraphs: null,
                      bgmTracks: null, gainNodes: {}, volumeWorks: null, musicPressure: null };
        shy.initMusic();
        assert.ok(shy.trackFor('day_1').src.endsWith(MUSIC_FILES.day_1.stereo), 'the layers played without the probe');
        assert.equal(ctx2.made.sources.length, 0, 'a graph was built without the probe');

        // A graph that will not build after the yes: the piece plays its
        // stereo file, and so does every layered piece after it.
        const ctx3 = fakeContext();
        ctx3.createMediaElementSource = () => { throw new Error('taken'); };
        const odd = { ...audio, state, audioCtx: ctx3, layersWork: true, musicGraphs: null,
                      bgmTracks: null, gainNodes: {}, volumeWorks: null, musicPressure: null };
        odd.initMusic();
        const warn = console.warn; console.warn = () => {};
        try {
            assert.ok(odd.trackFor('day_1').src.endsWith(MUSIC_FILES.day_1.stereo), 'a broken graph left the piece on four channels');
        } finally { console.warn = warn; }
        assert.equal(odd.layersWork, false, 'a broken graph is tried again for every piece');
        assert.ok(odd.trackFor('day_2').src.endsWith(MUSIC_FILES.day_2.stereo), 'the next piece went back to four channels');
    });

    await ok('The band leans in as the day presses, through the stat bars', () => {
        const ctx = fakeContext();
        const box = { ...audio, state, audioCtx: ctx, musicPressure: null,
                      musicGraphs: { day_1: { rhythm: ctx.createGain(), level: ctx.createGain(), levelValue: 0 },
                                     morning_1: { rhythm: ctx.createGain(), level: ctx.createGain(), levelValue: 0 } } };
        resetState();
        state.al = 0; state.cr = 0; state.tickets = 0;
        const last = (n) => ctx.made.targets.slice(-n).map(x => +x.t.toFixed(4));
        const want = (p) => [+cues.rhythmGain(p).toFixed(4), +cues.rhythmGain(p, -12).toFixed(4)];
        box.followPressure();
        assert.deepEqual(last(2), want(0), 'a quiet desk does not sit at the floor, each piece at its own');
        state.tickets = 7;
        box.followPressure();
        assert.deepEqual(last(2), want(0.7), 'the tickets piled up and the band did not move');
        assert.ok(want(0.7)[0] > want(0)[0], 'the band did not lean in');
        assert.ok(ctx.made.targets.every(x => x.tau === cues.RHYTHM_TAU), 'the band jumps instead of gliding');
        const n = ctx.made.targets.length;
        box.followPressure();
        assert.equal(ctx.made.targets.length, n, 'nothing moved, and the band was told again');
        resetState();

        // And it is asked where the bars are drawn and at every scene. The
        // real updateUI needs a DOM the bench does not have, so the hook is
        // held at the source; the bench engine stubs both callers.
        const body = (src, name) => {
            const at = src.indexOf(`    ${name}: function(`);
            return src.slice(at, src.indexOf('\n    },', at));
        };
        const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
        const audioSrc = readFileSync(new URL('../src/engine/engine_audio.js', import.meta.url), 'utf-8');
        assert.match(body(uiSrc, 'updateUI'), /this\.followPressure\(\)/, 'the stat bars no longer move the band');
        assert.match(body(audioSrc, 'playMusic'), /this\.followPressure\(\)/, 'a new scene no longer reads the pressure');
    });

    await ok('The runtime probe takes the layers only when every channel carries its own tone', async () => {
        const { toneMatches, PROBE_TONES } = cues;
        const sine = (hz, buf, sr = 48000) => { for (let i = 0; i < buf.length; i++) buf[i] = 0.25 * Math.sin(2 * Math.PI * hz * i / sr); };
        const b = new Float32Array(2048);
        sine(700, b);
        assert.equal(toneMatches(b, 700, 48000), true, 'a clean tone was missed');
        assert.equal(toneMatches(b, 300, 48000), false, 'a channel with the wrong tone passed');
        assert.equal(toneMatches(new Float32Array(2048), 700, 48000), false, 'silence passed');

        const RealAudio = globalThis.Audio;
        class PlayingAudio extends RealAudio {
            play() { this.paused = false; setTimeout(() => this._h.playing?.(), 0); return Promise.resolve(); }
        }
        globalThis.Audio = PlayingAudio;
        const run = async (tone) => {
            const box = { ...audio, state, audioCtx: fakeContext(tone), layersWork: null };
            box.probeLayers();
            assert.equal(box.layersWork, false, 'the layers were taken before the probe had answered');
            await wait(320);
            return box.layersWork;
        };
        try {
            assert.equal(await run((c, buf) => sine(PROBE_TONES[c], buf)), true, 'four good channels were refused');
            // A browser that mixes down first: channels 3 and 4 arrive empty.
            assert.equal(await run((c, buf) => c < 2 && sine(PROBE_TONES[c], buf)), false, 'a mixed-down file was taken for four channels');
            // Two channels swapped.
            assert.equal(await run((c, buf) => sine(PROBE_TONES[[0, 1, 3, 2][c]], buf)), false, 'swapped channels passed');
        } finally {
            globalThis.Audio = RealAudio;
        }
        assert.ok(MUSIC_PROBE.startsWith('probe.quad.'), 'the probe file has no name in the table');

        // Asked at the first input, so the answer is in before the first
        // piece is drawn - and only by a gesture play() accepts: touchstart
        // is none.
        const shell = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
        const hook = shell.match(/for \(const ev of \[([^\]]*)\]\) \{\s*document\.addEventListener\(ev, \(\) => \{\s*if \(engine\.state\.musicEnabled\) engine\.probeLayers\(\);\s*\}, \{ once: true, capture: true \}\);/);
        assert.ok(hook, 'the first input no longer asks the probe');
        const events = hook[1].split(',').map(s => s.trim().replace(/'/g, ''));
        assert.deepEqual(events.sort(), ['keydown', 'pointerdown', 'touchend'], 'the probe is asked by an event that is no gesture');
    });

    // --- the gala's rooms (Phase 3) ---------------------------------------------
    await ok('Every gala station has a sound, and the far ones are muffled', async () => {
        await ensure('party');
        const stations = new Set(DB.party.map(ev => ev.loc).filter(Boolean));
        assert.ok(stations.has('lounge') && stations.size === 6, `the gala has other stations now: ${[...stations].join(', ')}`);
        for (const loc of stations) {
            if (loc === 'lounge') continue;                  // a piece of its own instead
            assert.ok(cues.PARTY_ROOMS[loc], `${loc} has no sound and is heard in the open`);
        }
        for (const loc of Object.keys(cues.PARTY_ROOMS)) {
            assert.ok(stations.has(loc), `${loc} has a sound but is no station`);
        }
        const open = cues.roomSound(null);
        assert.deepEqual(open, { hz: cues.OPEN_HZ, gain: 1 }, 'the foyer is not in the open');
        assert.deepEqual(cues.roomSound('dance'), open, 'the dance floor is not in front of the band');
        const [bar, toilet, outside] = ['bar', 'toilet', 'outside'].map(cues.roomSound);
        assert.ok(bar.hz < open.hz && bar.gain < 1, 'the bar sounds like the dance floor');
        assert.ok(toilet.hz < bar.hz && toilet.gain < bar.gain, 'the toilet is not behind a wall');
        assert.ok(outside.hz < toilet.hz && outside.gain < toilet.gain, 'outside is not further away than the toilet');
    });

    await ok('The gala goes through one room, and the room follows the station', () => {
        const ctx = fakeContext();
        const box = { ...audio, state, audioCtx: ctx, layersWork: false, musicGraphs: null, roomBus: null,
                      roomWorks: null, bgmTracks: null, gainNodes: {}, volumeWorks: null, musicPressure: null, musicRun: null };
        resetState();
        state.musicEnabled = true; state.musicVolume = 0.8;
        state.isPartyMode = true; state.currentEventLoc = null;
        box.initMusic();
        const one = box.trackFor('gala_1');
        const two = box.trackFor('gala_2');
        assert.deepEqual(ctx.made.sources, [one, two], 'a gala piece is not in the room');
        assert.equal(ctx.made.filters, 1, 'each piece has a room of its own, and they would drift apart');
        box.trackFor('emergency_2');
        assert.equal(ctx.made.sources.length, 2, 'a piece outside the gala went into the room');
        box.setTrackVolume('gala_1', 0.4);
        assert.equal(one.volume, 1, 'the element volume was turned as well');
        assert.equal(box.musicGraphs.gala_1.level.gain.value, 0.4, 'the level did not move');
        assert.doesNotThrow(() => box.followPressure(), 'the rhythm was asked of a gala piece, which has none');

        // The scene decides: the station of the event on screen.
        const last = () => ctx.made.targets.slice(-2).map(x => [x.name, +x.t.toFixed(4), x.tau]);
        state.currentEventLoc = 'toilet';
        box.playMusic();
        const toilet = cues.roomSound('toilet');
        assert.deepEqual(last(), [['hz', toilet.hz, cues.ROOM_TAU], ['gain', +toilet.gain.toFixed(4), cues.ROOM_TAU]],
                         'the band does not sound as it would from the toilet');
        state.currentEventLoc = null;                           // back in the foyer
        box.playMusic();
        assert.deepEqual(last(), [['hz', cues.OPEN_HZ, cues.ROOM_TAU], ['gain', 1, cues.ROOM_TAU]], 'the foyer kept the wall');

        // A context that does not run: the gala plays plain, as before.
        const sleepy = fakeContext();
        sleepy.state = 'suspended';
        const plain = { ...audio, state, audioCtx: sleepy, layersWork: false, musicGraphs: null, roomBus: null,
                        roomWorks: null, bgmTracks: null, gainNodes: {}, volumeWorks: null, musicPressure: null, musicRun: null };
        plain.initMusic();
        plain.trackFor('gala_3');
        assert.equal(sleepy.made.sources.length, 0, 'a gala piece went into a graph whose context sleeps');
        resetState();

        // The station is written where every scene begins.
        const events = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
        const at = events.indexOf('    renderTerminal: function(');
        assert.match(events.slice(at, events.indexOf('\n    },', at)), /this\.state\.currentEventLoc = ev\.loc \?\? null/,
                     'a scene no longer says where at the gala it is');
    });

    await ok('The lounge has its own piece, and both rooms carry on where they were', async () => {
        resetState();
        state.musicEnabled = true; state.musicVolume = 0.8;
        state.isPartyMode = true; state.currentEventLoc = null; state.bossTimer = null;
        mus.initMusic();
        mus.musicRun = null;
        mus.playMusic('gala');
        const hall = state.currentMusicTrack;
        assert.equal(cues.CUES[hall].pool, 'gala');
        await wait(700);
        mus.bgmTracks[hall].currentTime = 61;

        state.currentEventLoc = 'lounge';
        mus.playMusic();
        assert.equal(state.currentMusicTrack, 'gala_lounge', 'the lounge plays the dance band');
        await wait(500);
        assert.ok(mus.bgmTracks[hall].paused, 'the hall played on in the lounge');
        mus.bgmTracks.gala_lounge.currentTime = 42;

        state.currentEventLoc = null;                       // back in the foyer
        mus.playMusic();
        assert.equal(state.currentMusicTrack, hall, 'the hall drew a new piece instead of carrying on');
        assert.equal(mus.bgmTracks[hall].currentTime, 61, 'the hall started its piece over');
        await wait(700);
        assert.ok(mus.bgmTracks.gala_lounge.paused, 'the lounge played on in the foyer');

        state.currentEventLoc = 'lounge';                   // the second visit
        mus.playMusic();
        assert.equal(mus.bgmTracks.gala_lounge.currentTime, 42, 'the lounge began its piece again on every visit');
        await wait(700);

        // Run out during a visit, it starts again - the next dance number
        // would be the wrong room.
        mus.onMusicEnded('gala_lounge');
        assert.equal(state.currentMusicTrack, 'gala_lounge', 'the lounge ran out into the dance band');
        assert.equal(mus.bgmTracks.gala_lounge.currentTime, 0);
        await wait(700);
        mus.stopMusic(0);
        resetState();
    });

    await ok('A gala does not bring back the office piece an emergency paused', async () => {
        resetState();
        state.musicEnabled = true; state.musicVolume = 0.8;
        state.isPartyMode = false; state.bossTimer = null; state.activeEvent = false; state.time = 11 * 60;
        mus.initMusic();
        mus.musicRun = null;
        mus.playMusic('office');
        const office = state.currentMusicTrack;
        await wait(700);
        mus.bgmTracks[office].currentTime = 30;
        mus.playMusic('boss');
        await wait(300);
        state.isPartyMode = true; state.currentEventLoc = null;
        mus.playMusic('gala');
        assert.equal(cues.CUES[state.currentMusicTrack].pool, 'gala', `the gala opened with ${state.currentMusicTrack}`);
        await wait(700);
        mus.stopMusic(0);
        resetState();
    });
}

// ------------------------------------------ the lunch break with flags (v5.1)
console.log('Lunch break:');
await ensure('lunch');
const origRenderTerminal = engine.renderTerminal;
await ok('An aftershock does not appear without its flag', async () => {
    resetState();
    state.week = { active: true, dayIndex: 3 };
    state.storyFlags = {};
    let drawn = [];
    engine.renderTerminal = (ev) => drawn.push(ev.id);
    for (let i = 0; i < 25; i++) { state.usedIDs.clear(); await engine.triggerLunch(); }
    const after = drawn.filter(id => id.startsWith('lunch_nach_'));
    assert.equal(after.length, 0, `drawn with no history: ${after.join(', ')}`);
});
await ok('With the flag the aftershock comes at the weekday\'s own chance', async () => {
    // Same rule as the action pools, so a single draw proves nothing - the
    // rate does. Held against followUpChance() rather than the flat 30%: the
    // week leans further as Friday nears (6.4), and a Wednesday asked for 30%
    // was a test that passed on the noise.
    resetState();
    state.week = { active: true, dayIndex: 3 };
    state.storyFlags = { path_lunch_gelaufen: 2 };   // set yesterday
    const expected = engine.followUpChance();
    assert.ok(expected > 0, 'the weekday no longer has a chance of its own');

    let after = 0;
    const N = 600;
    engine.renderTerminal = (ev) => { if (ev.id.startsWith('lunch_nach_')) after++; };
    for (let i = 0; i < N; i++) { state.usedIDs.clear(); await engine.triggerLunch(); }
    const rate = after / N;
    assert.ok(Math.abs(rate - expected) < 0.08,
              `the rate ${(rate * 100).toFixed(1)}% differs from ${(expected * 100).toFixed(0)}%`);
});
await ok('Not on the same day', async () => {
    resetState();
    state.week = { active: true, dayIndex: 2 };
    state.storyFlags = { path_lunch_gelaufen: 2 };   // set today
    let drawn = [];
    engine.renderTerminal = (ev) => drawn.push(ev.id);
    for (let i = 0; i < 15; i++) { state.usedIDs.clear(); await engine.triggerLunch(); }
    assert.ok(!drawn.some(id => id.startsWith('lunch_nach_')), 'reqStoryAge does not bite');
});
engine.renderTerminal = origRenderTerminal;   // restore the scaffolding

// --------------------------------- boss fights honour the story gate (6.2.1)
// The mechanic has NO content using it, which is exactly why it is tested:
// eight boss fights SET a flag (path_boss_*, taken up by srv_nach_* a day
// later), none has ever been able to REQUIRE one. Added in 6.2.1 so the road
// runs both ways. An untested mechanic nobody uses rots without a sound - the
// lesson of the MacGyver tool set.
console.log('Boss fights, story gate:');
await ensure('bossfights');
{
    const GATED = { id: 'boss_test_gated', title: 'x', text: 'x', timer: 20,
                    reqStory: 'tst_boss_flag', opts: [{ t: 'x', r: 'x' }] };
    const pick = () => {
        // The filter both draw sites share. Read through the engine rather
        // than rebuilt here, so the test cannot agree with a copy of itself.
        return DB.bossfights.filter(ev => !state.usedIDs.has(ev.id) && engine.storyGateOpen(ev));
    };
    DB.bossfights.push(GATED);
    try {
        await ok('A boss fight with an unmet reqStory is not in the pool', () => {
            resetState();
            state.storyFlags = {};
            assert.ok(!pick().some(e => e.id === GATED.id), 'the gated fight was offered');
            assert.ok(pick().length > 0, 'the gate emptied the whole pool');
        });
        await ok('With the flag set it is', () => {
            resetState();
            state.storyFlags = { tst_boss_flag: true };
            assert.ok(pick().some(e => e.id === GATED.id), 'the gated fight stayed out');
        });
        await ok('Both boss draws carry the same filter', () => {
            // They must agree: the first decides WHETHER a disaster pre-empts
            // the click, the second WHICH one. Disagreeing filters would let
            // the first swallow the action and the second return on an empty
            // pool - the click lost with nothing on screen.
            const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
            const draws = [...src.matchAll(/DB\.bossfights\.filter\(([\s\S]{0,200}?)\)\s*;/g)];
            assert.equal(draws.length, 2, `expected 2 boss draws, found ${draws.length}`);
            for (const d of draws)
                assert.match(d[1], /storyGateOpen/, 'a boss draw skips the story gate');
        });
    } finally {
        DB.bossfights.splice(DB.bossfights.indexOf(GATED), 1);
    }
}

// ------------------------------------------ knowledge: unread/read (v5.1)
await ensure('compendium');
console.log('Knowledge, unread marker:');
await ok('A freshly opened entry counts as new', () => {
    resetState();
    state.archive.seenEvents = ['cof_sonntag_1'];
    state.archive.seenFlags = [];
    state.archive.knowledgeRead = {};
    const e = engine.knowledgeEntries().find(x => x.id === 'sonntag');
    assert.equal(e.open, true);
    assert.equal(e.unread, true, 'not recognised as new');
});
await ok('Read means read', () => {
    resetState();
    state.archive.seenEvents = ['cof_sonntag_1'];
    state.archive.knowledgeRead = {};
    let e = engine.knowledgeEntries().find(x => x.id === 'sonntag');
    engine.markKnowledgeRead('sonntag', e.notes.length);
    e = engine.knowledgeEntries().find(x => x.id === 'sonntag');
    assert.equal(e.unread, false, 'stays new although it was read');
});
await ok('A later note makes the entry new again', () => {
    resetState();
    state.archive.seenEvents = ['cof_sonntag_1'];
    state.archive.knowledgeRead = {};
    engine.markKnowledgeRead('sonntag', 1);
    // second scene experienced later
    state.archive.seenEvents.push('cof_sonntag_2');
    const e = engine.knowledgeEntries().find(x => x.id === 'sonntag');
    assert.equal(e.notes.length, 2);
    assert.equal(e.unread, true, 'the later note is not reported');
});
await ok('A flag note on its own does not open the entry', () => {
    // The gap the other three miss: notes unlock via `seen` OR via `flag`, and
    // a flag can be raised while none of the entry's sighting events has been
    // opened. Without the `open` guard the register would highlight an entry
    // the player has not met yet.
    resetState();
    state.archive.seenEvents = [];
    state.archive.seenFlags = ['path_flirt_date'];
    state.archive.knowledgeRead = {};
    const e = engine.knowledgeEntries().find(x => x.id === 'sarah');
    assert.equal(e.open, false, 'wrongly counts as met');
    assert.ok(e.notes.length > 0, 'the flag note was not unlocked');
    assert.equal(e.unread, false, 'an unopened entry reports itself as new');
});
await ok('The knowledge follows the language', async () => {
    // knowledgeEntries() went through DB instead of tree(). That is the trap
    // CLAUDE.md documents: DB is a plain object, the language switch refills it,
    // and a $derived that only reads DB notices nothing. In the component the
    // tabs changed language while role and notes stayed behind - seen in the
    // running game on 17.08.2026.
    resetState();
    state.archive.seenEvents = ['cof_sonntag_1'];
    state.archive.knowledgeRead = {};
    const roleOf = () => engine.knowledgeEntries().find(x => x.id === 'sonntag')?.role;

    await useLanguage('de');
    await loadCore('de');
    await ensure('compendium');
    const de = roleOf();

    await useLanguage('en');
    await loadCore('en');
    await ensure('compendium');
    const en = roleOf();

    // BACK TO LANG, not to 'de'. Up to 6.1 a hard-coded 'de' stood here, so the
    // --lang=en run carried on in German from this line - two thirds of the
    // suite, silently, and green. Precisely the gap the second run was built
    // for.
    await useLanguage(LANG);
    await loadCore(LANG);
    await ensure('compendium');

    assert.ok(de && en, 'one tree delivered nothing');
    assert.notEqual(de, en, `the role stays "${de}" in both trees`);
    assert.equal(roleOf(), LANG === 'en' ? en : de, 'it does not come back');

    // And the check that actually bites. The three assertions above hold even
    // if someone reaches straight for DB again - in Node tree() simply answers
    // DB, the difference is pure Svelte reactivity and cannot be seen here.
    // Measured: the mutation probe did not fire. So the source is read, the way
    // i18n.test.mjs does it for index.html.
    const source = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    const section = source.slice(source.indexOf('knowledgeEntries:'), source.indexOf('markKnowledgeRead:'));
    assert.ok(section.includes('tree().compendium'),
              "knowledgeEntries does not read the tree through tree() - the component then misses the language switch");
    assert.ok(!/\bDB\.compendium/.test(section),
              'knowledgeEntries reaches straight for DB again');
});
await ok('What you have never met is not new', () => {
    resetState();
    state.archive.seenEvents = [];
    state.archive.knowledgeRead = {};
    assert.equal(engine.knowledgeEntries().some(e => e.unread), false, 'unopened entries report themselves');
});

// ------------------------------------------------------ boot sequence (v5.0)
console.log('Boot sequence:');
await ok('From the second morning on the boot is short', () => {
    resetState();
    state.week = { active: true, dayIndex: 3 };
    state.tickets = 2;
    const lines = ui.buildBootLines.call(engine);
    assert.ok(lines.length <= 5, `too long: ${lines.length} lines`);
    assert.ok(!lines.some(l => l.includes('Copyright')), 'the welcome header on a later day');
});
await ok('The boot reports the carried-over tickets', () => {
    resetState();
    state.week = { active: true, dayIndex: 2 };
    state.tickets = 4;
    const lines = ui.buildBootLines.call(engine);
    assert.ok(lines.includes(tf('boot.carry.tickets', { tickets: 4 })), lines.join(' | '));
});
await ok('On Friday the meeting comes first', () => {
    resetState();
    state.week = { active: true, dayIndex: 5 };
    state.tickets = 6;
    const lines = ui.buildBootLines.call(engine);
    const idx = lines.findIndex(l => l === t('boot.meeting'));
    assert.ok(idx > 0 && idx < 3, `Meeting an Position ${idx}: ${lines.join(' | ')}`);
});
await ok('With no week the full welcome header stays', () => {
    resetState();
    state.week = { active: false, dayIndex: 0 };
    const lines = ui.buildBootLines.call(engine);
    assert.ok(lines.some(l => l.includes('Copyright')), 'the header is missing in day mode');
    assert.equal(new Set(lines).size, lines.length, 'a duplicate line in the boot');
});
await ok('Monday names the starting condition instead of a carry-over', () => {
    // startWeek() sets tickets and aggro as the level's starting condition,
    // and a week restart via the settings puts the player back exactly there.
    // Calling that a carry-over would report something that never happened.
    resetState();
    state.week = { active: true, level: 'hard', dayIndex: 1 };
    state.tickets = 2; state.al = 10;
    const lines = ui.buildBootLines.call(engine);
    // Against the dictionary, not against the German sentence: up to 6.1 this
    // read "Uebernehme offene Tickets" and "Vortag", and both only held while
    // the English run was never English (see "The knowledge follows the
    // language").
    assert.ok(!lines.includes(tf('boot.carry.tickets', { tickets: 2 })), lines.join(' | '));
    assert.ok(!lines.includes(tf('boot.carry.radar', { value: 10 })), lines.join(' | '));
    assert.ok(lines.includes(tf('boot.startCondition', { mode: t('week.diff.hard').toUpperCase() })),
              'the starting condition is missing');
});
await ok('A workday never reports a carry-over', () => {
    // The day restart plays the boot sequence BEFORE reset(), so the state
    // still holds the finished day. Nothing of it may show up: a workday
    // always starts clean at the chosen difficulty.
    resetState();
    state.week = { active: false, dayIndex: 0 };
    state.tickets = 7; state.cr = 60; state.al = 80;
    state.inventory = [{ id: 'tape' }, { id: 'donut' }];
    const lines = ui.buildBootLines.call(engine);
    // Every carry-over line as it would read for this state - none of them may
    // stand in day mode.
    const carryFields = {
        'boot.carry.tickets':  tf('boot.carry.tickets', { tickets: 7 }),
        'boot.carry.radar':    tf('boot.carry.radar', { value: 60 }),
        'boot.carry.aggro':    tf('boot.carry.aggro', { value: 80 }),
        'boot.carry.itemMany': tf('boot.carry.itemMany', { items: 2 }),
        'boot.carry.daysLeft': tf('boot.carry.daysLeft', { days: 5 }),
        'boot.meeting':        t('boot.meeting'),
    };
    for (const [key, carried] of Object.entries(carryFields))
        assert.ok(!lines.includes(carried), `"${key}" in day mode: ${lines.join(' | ')}`);
});

// ------------------------------------------------------- compendium (v5.0)
console.log('Knowledge / compendium:');
await ensure('compendium');
await ok('Evidence lands in the archive for good', () => {
    resetState();
    state.archive.seenEvents = []; state.archive.seenFlags = [];
    events.recordSeen.call(engine, 'event', 'cof_sonntag_1');
    events.recordSeen.call(engine, 'event', 'cof_sonntag_1');   // a duplicate does not count
    events.setStoryFlag.call(engine, 'srv_marder_meldung');
    assert.deepEqual(state.archive.seenEvents, ['cof_sonntag_1']);
    assert.ok(state.archive.seenFlags.includes('srv_marder_meldung'));
});
await ok('With no encounter the entry stays shut', () => {
    resetState();
    state.archive.seenEvents = []; state.archive.seenFlags = [];
    const sonntag = engine.knowledgeEntries().find(e => e.id === 'sonntag');
    assert.equal(sonntag.open, false, 'the entry is open without an encounter');
    assert.equal(sonntag.notes.length, 0);
});
await ok('An encounter opens the entry, the note follows the evidence', () => {
    resetState();
    state.archive.seenEvents = ['cof_sonntag_1']; state.archive.seenFlags = [];
    const sonntag = engine.knowledgeEntries().find(e => e.id === 'sonntag');
    assert.equal(sonntag.open, true, 'the entry was not unlocked');
    assert.equal(sonntag.notes.length, 1, 'exactly the note that was lived through is expected');
    // Compared through the identity of the evidence, not through the German
    // sentence: the note carries a `seen`, and that is the same in both trees.
    const source = (DB.compendium ?? []).find(e => e.id === 'sonntag');
    assert.equal(sonntag.notes[0], source.notes.find(n => n.seen === 'cof_sonntag_1').text);
});
await ok('Flags unlock notes just as events do', () => {
    resetState();
    state.archive.seenEvents = ['srv_marder_1'];
    state.archive.seenFlags = ['srv_marder_meldung'];
    const b = engine.knowledgeEntries().find(e => e.id === 'blaschke');
    assert.equal(b.open, true);
    assert.equal(b.notes.length, 1);
    const blaschke = (DB.compendium ?? []).find(e => e.id === 'blaschke');
    assert.equal(b.notes[0], blaschke.notes.find(n => n.flag === 'srv_marder_meldung').text);
});
await ok('The evidence is recorded when an event opens', () => {
    resetState();
    state.archive.seenEvents = [];
    events.renderTerminal.call(engine, { id: 'tst_seen', title: 'T', text: 'x', opts: [] }, 'server');
    assert.ok(state.archive.seenEvents.includes('tst_seen'), 'the hook is missing');
});
await ok('The first mail and the first emergency are explained first', async () => {
    // Both carry a clock - 20 seconds and 8 to 20 - so the explanation stands
    // IN FRONT of the thing and the clock starts afterwards. An explanation
    // that eats the time it explains would be the joke the game already makes.
    // Taught where it happens: on the start screen it made the page scroll,
    // and a rule read before the first day is forgotten by the time it counts.
    resetState();
    await ensure('emails');
    store.delete(KEYS.seenFirstMail);

    await engine.triggerEmail('mail_cake_1');
    assert.equal(state.isEmailOpen, false, 'the first mail opened on top of its own explanation');
    assert.equal(state.modal.open, true, 'nothing was explained');
    assert.equal(state.modal.isEnd, false, 'the hint is an ending, not a notice');
    assert.equal(typeof state.modal.then, 'function', 'the mail has no way of arriving afterwards');
    assert.equal(store.get(KEYS.seenFirstMail), 'true', 'the hint would come back a second time');

    // Reading it hands over to the thing it explained.
    engine.closeModal();
    await new Promise(r => setTimeout(r, 60));
    assert.equal(state.isEmailOpen, true, 'the mail never arrived after its explanation');

    // And a career that has read it is not stopped again.
    resetState();
    state.isEmailOpen = false;
    await engine.triggerEmail('mail_cake_2');
    assert.equal(state.modal.open, false, 'the hint came back for a career that had read it');
    assert.equal(state.isEmailOpen, true, 'the mail did not open');

    // The emergency, the same way.
    resetState();
    await ensure('bossfights');
    store.delete(KEYS.seenFirstBoss);
    state.time = 10 * 60;
    engine.triggerBossFight();
    assert.equal(state.modal.open, true, 'the first emergency started unannounced');
    assert.equal(state.bossTimer, null, 'the countdown was already running behind the explanation');
    engine.closeModal();
    assert.ok(state.bossTimer, 'the emergency never started after its explanation');
    clearInterval(state.bossTimer);
    state.bossTimer = null;
});

await ok('A mail counts as seen, so a mail-only entry can open', async () => {
    // Until 6.4 nothing recorded a mail. Two entries and eleven notes hang on
    // mail ids alone and could therefore never light up - with lint-data
    // accepting those ids as sources, so nothing anywhere said so.
    resetState();
    await ensure('emails');
    state.archive.seenEvents = [];
    await engine.triggerEmail('mail_cake_1');
    assert.ok(state.archive.seenEvents.includes('mail_cake_1'), 'an opened mail left no trace');

    // The player-visible half: the entries whose every source is a mail.
    const mails = new Set(DB.emails.map(e => e.id));
    const mailOnly = (DB.compendium ?? []).filter(e => (e.seen ?? []).length
                                                    && (e.seen ?? []).every(id => mails.has(id)));
    assert.ok(mailOnly.length, 'no mail-only entry left - this check has no subject any more');
    state.archive.seenEvents = mailOnly.flatMap(e => e.seen);
    for (const entry of mailOnly) {
        const live = engine.knowledgeEntries().find(e => e.id === entry.id);
        assert.equal(live.open, true, `${entry.id} stays shut although its mail was read`);
    }
});
await ok("The knowledge book's notes sit on its ruled lines", () => {
    // The ruling is a background under the list, its pitch the notes' line
    // height. Change one without the other and the writing drifts off the
    // lines a little more with every row - nothing errs, the page looks wrong.
    const css = readFileSync(new URL('../src/app.css', import.meta.url), 'utf-8');
    const start = css.indexOf('.notebook-lines {');
    assert.ok(start >= 0, 'the ruling is gone from app.css');
    const block = css.slice(start, css.indexOf('}', start));
    const pitch = block.match(/calc\(var\(--pitch, ([\d.]+)rem\) - 1px\)/)?.[1];
    assert.ok(pitch, 'the ruling has no pitch in rem');
    assert.ok(block.includes(`) var(--pitch, ${pitch}rem))`), `the ruled line does not end on the ${pitch}rem pitch`);
    // The diary sets a pitch of its own, narrower in a low window. Its lines
    // follow it only while the writing takes its height from the same number.
    const diary = readFileSync(new URL('../src/components/diary/DiaryEntry.svelte', import.meta.url), 'utf-8');
    // Since 8.2 the page picks one of four sizes, each with a pitch of its own.
    const sizes = [...diary.matchAll(/article[^{]*\{ --write: ([\d.]+)rem; --pitch: ([\d.]+)rem;/g)].map(m => [Number(m[1]), Number(m[2])]);
    assert.equal(sizes.length, Number(diary.match(/const STEPS = (\d+)/)[1]), 'a size the page can pick has no pitch, or is never picked');
    for (const [i, [write, pitch]] of sizes.entries()) {
        assert.ok(pitch >= write * 1.4, `size ${i}: ${write}rem of writing on a ${pitch}rem line`);
        if (i) assert.ok(write < sizes[i - 1][0] && pitch < sizes[i - 1][1], `size ${i} is no smaller than the one before`);
    }
    const writing = [...diary.matchAll(/^\s*(\.hand[^{]*)\{([^}]*)\}/gm)];
    assert.ok(writing.some(m => /line-height: var\(--pitch\)/.test(m[2])), 'the writing does not take its height from the ruling');
    for (const [, rule, body] of writing) assert.ok(!/line-height: (?!var\(--pitch\))|margin(-top|-bottom)?:|padding(-top|-bottom)?: (?!0;)|border/.test(body), `${rule.trim()} leaves the ruling: ${body}`);

    const view = readFileSync(new URL('../src/components/KnowledgeView.svelte', import.meta.url), 'utf-8');
    const ul = view.match(/<ul class="([^"]*\bnotebook-lines\b[^"]*)">/);
    assert.ok(ul, 'the notes are no longer on the ruled list');
    assert.ok(!/\bspace-y-/.test(ul[1]), 'the list spaces its rows apart, which shifts every line under it');
    const list = view.slice(ul.index, view.indexOf('</ul>', ul.index));
    const rows = [...list.matchAll(/<li class="([^"]*)"/g)].map(m => m[1]);
    assert.equal(rows.length, 2, 'the notes and the blank lines are no longer the two kinds of row');
    for (const cls of rows) {
        const lead = cls.match(/\bleading-(\d+)\b/)?.[1];
        assert.equal(lead && String(Number(lead) / 4), pitch, `a row with "leading-${lead}" does not match the ${pitch}rem ruling`);
        assert.ok(!/\b(?:my|mt|mb|py|pt|pb)-/.test(cls), 'a row carries vertical spacing, which shifts every line under it');
    }
});
await ok('Opening the knowledge book marks the page on screen read, not the whole register', () => {
    // The open page falls back to the first unread entry, and showing a page
    // marks it read. Without a pin those two feed each other: the read entry
    // stops being unread, the page moves on to the next one, that is marked
    // too - 7 of 7 entries stamped by one open before the fix, with a single page
    // ever on screen. The component cannot run here, so the three pieces of
    // the pin are held in its source.
    const view = readFileSync(new URL('../src/components/KnowledgeView.svelte', import.meta.url), 'utf-8');
    const current = view.match(/const current = \$derived\(([\s\S]*?)\);/)?.[1];
    assert.ok(current, 'the open page is no longer a $derived called current');
    const pinned = current.indexOf('e.id === landedId');
    assert.ok(pinned >= 0, 'the open page no longer stays on the entry it landed on');
    assert.ok(pinned < current.indexOf('e.unread'), 'the next unread entry wins over the landed one - the cascade is back');

    const read = view.indexOf('engine.markKnowledgeRead?.(current.id');
    assert.ok(read >= 0, 'the page is no longer marked read from the component');
    const branch = view.slice(view.lastIndexOf('if (', read), read);
    assert.ok(branch.includes('landedId = current.id'), 'the page is marked read without being pinned first');

    const opening = view.slice(view.indexOf('if (open && !wasOpen)'), view.indexOf('if (!open)'));
    assert.ok(opening.includes('landedId = null'), 'reopening keeps the old pin and hides a new note in the same category');
});

// --------------------------------------------------- item cooldowns (v5.0)
console.log('Items with cooldown and cost:');
await ok('Cooldowns are per item, not global', () => {
    resetState();
    state.time = 600;
    engine.state.itemCooldowns.stressball = 600;
    // The ball is cooling; the doll has its own clock and stays available.
    assert.ok(state.time - state.itemCooldowns.stressball < DB.items.stressball.use.cooldown);
    assert.equal(state.itemCooldowns.voodoo_doll ?? undefined, undefined);
});
await ok('The tie lowers the boss radar when Dr. Wichtig appears', () => {
    resetState();
    state.cr = 50;
    state.inventory = [{ id: 'tie', used: false }];
    engine.applyPassiveItems('Dr. Wichtig');
    assert.equal(state.cr, 45, 'the passive effect was not applied');
});
await ok('The tie stays quiet for other characters', () => {
    resetState();
    state.cr = 50;
    state.inventory = [{ id: 'tie', used: false }];
    engine.applyPassiveItems('Kevin');
    engine.applyPassiveItems(null);
    assert.equal(state.cr, 50, 'the effect fired for the wrong character');
});
await ok('With no tie in the backpack nothing happens', () => {
    resetState();
    state.cr = 50;
    state.inventory = [];
    engine.applyPassiveItems('Dr. Wichtig');
    assert.equal(state.cr, 50);
});
await ok('The boss value stays capped at 0', () => {
    resetState();
    state.cr = 2;
    state.inventory = [{ id: 'tie', used: false }];
    engine.applyPassiveItems('Dr. Wichtig');
    assert.equal(state.cr, 0, 'slipped below zero');
});
await ok('The effect really does hang on an event opening', () => {
    resetState();
    state.cr = 50;
    state.inventory = [{ id: 'tie', used: false }];
    // The REAL renderTerminal, not the harness stub above: only this proves
    // the hook is wired. Calling it through the helper would pass even if
    // nobody ever called applyPassiveItems in production.
    events.renderTerminal.call(engine, { id: 'tst_passive', char: 'Dr. Wichtig', title: 'T', text: 'x', opts: [] }, 'server');
    assert.equal(state.cr, 45, 'the hook in renderTerminal is missing');
    assert.equal(calls.termEvent.charName, 'Dr. Wichtig');
});
await ok('use.b and use.rep take effect on use', () => {
    resetState();
    state.time = 600;
    state.inventory = [{ id: 'voodoo_doll', used: false }];
    const al0 = state.al, cr0 = state.cr;
    state.pendingItem = 'voodoo_doll';
    engine.confirmUseItem();
    assert.equal(state.al, Math.max(0, al0 - 20), 'aggro was not lowered');
    assert.equal(state.cr, cr0 + 10, 'the boss value did not rise');
    assert.equal(state.reputation['Dr. Wichtig'], -2, 'reputation was not deducted');
    assert.equal(state.itemCooldowns.voodoo_doll, 600, 'the cooldown was not set');
    // keep: true - the doll stays in the backpack
    assert.ok(state.inventory.some(i => i.id === 'voodoo_doll'), 'the doll vanished from the backpack');
});
await ok('The boss value stays capped at 100', () => {
    resetState();
    state.time = 600;
    state.cr = 95;
    state.inventory = [{ id: 'voodoo_doll', used: false }];
    state.pendingItem = 'voodoo_doll';
    engine.confirmUseItem();
    assert.equal(state.cr, 100, 'the cap was breached');
});

// ------------------------------------------------------- time predicates (3f)
console.log('Time predicates (three-parters):');
await ok('In a week a flag carries the day it was set, in day mode true', () => {
    resetState();
    engine.setStoryFlag('tst_day_flag');
    assert.equal(state.storyFlags.tst_day_flag, true);          // day mode: plain truthy
    engine.startWeek('easy');
    state.week.dayIndex = 2;
    engine.setStoryFlag('tst_week_flag');
    assert.equal(state.storyFlags.tst_week_flag, 2);            // week mode: the day number
});
await ok('reqStoryAge blocks on the same day and opens after the night', () => {
    resetState();
    engine.startWeek('easy');
    engine.setStoryFlag('tst_ketchup');
    const ev = { id: 'tst', reqStory: 'tst_ketchup', reqStoryAge: 1 };
    assert.equal(engine.storyGateOpen(ev), false);              // same day: locked
    engine.advanceWeekNight();
    assert.equal(engine.storyGateOpen(ev), true);               // tomorrow: open
    assert.equal(engine.storyGateOpen({ ...ev, reqStoryAge: 2 }), false);
});
await ok('reqWeekDayMin opens from the given day on, not only on it', () => {
    resetState();
    engine.startWeek('easy');
    const ev = { id: 'tst', reqWeekDayMin: 3 };
    assert.equal(engine.storyGateOpen(ev), false);              // Monday
    state.week.dayIndex = 3;
    assert.equal(engine.storyGateOpen(ev), true);               // Wednesday
    state.week.dayIndex = 4;
    assert.equal(engine.storyGateOpen(ev), true);               // Thursday too: min, not only
});
await ok('blockStory ends an event once its flag is set, in both modes', () => {
    // The other way round from reqStory: Bernd's scenes, mails and chat
    // stop once he has been reported (path_bernd_snitch). Until then the
    // game could follow his dismissal with his complaint about the music.
    resetState();
    const ev = { id: 'tst', blockStory: 'tst_gone' };
    assert.equal(engine.storyGateOpen(ev), true);               // before: open
    engine.setStoryFlag('tst_gone');
    assert.equal(engine.storyGateOpen(ev), false);              // day mode: shut
    resetState();
    engine.startWeek('easy');
    engine.setStoryFlag('tst_gone');
    engine.advanceWeekNight();
    assert.equal(engine.storyGateOpen(ev), false);              // the next morning of a week too
    assert.equal(engine.storyGateOpen({ ...ev, reqStory: 'tst_other' }), false);
});
await ok('A dismissed colleague sends no mail, not even the reply to an answer given before', async () => {
    resetState();
    await ensure('emails');
    store.set(KEYS.seenFirstMail, 'true');
    const blocked = DB.emails.filter(e => e.blockStory);
    assert.ok(blocked.length, 'no mail carries blockStory - this check has no subject any more');
    engine.setStoryFlag('path_bernd_snitch');
    // the reply, arriving through nextEmail after the answer
    state.isEmailOpen = false;
    await engine.triggerEmail('mail_noise_2');
    assert.equal(state.isEmailOpen, false, 'a blocked linked mail opened');
    assert.equal(state.emailPending, false, 'the blocked mail kept the mail system waiting');
    // the draw: everything else read, so only a blocked one would be left
    state.usedEmails = new Set(DB.emails.filter(e => !e.blockStory).map(e => e.id));
    await engine.triggerEmail();
    assert.ok(state.isEmailOpen && !state.email?.blockStory, `the draw opened ${state.email?.id}`);
    clearTimeout(state.emailTimer); clearInterval(state.emailTimer);
});
await ok("Every mail Bernd from sales sends ends with his dismissal", async () => {
    // senderId, not the display name: the name is prose and differs by
    // language. A new mail from him needs the block, or it arrives the day
    // after the security carried him out.
    await ensure('emails');
    const missing = DB.emails.filter(e => e.senderId === 'bernd_sales' && e.blockStory !== 'path_bernd_snitch').map(e => e.id);
    assert.ok(DB.emails.some(e => e.senderId === 'bernd_sales'), 'no mail from bernd_sales - this check has no subject any more');
    assert.deepEqual(missing, []);
});
await ok('Every draw that may meet a blockStory asks the gate for every event', () => {
    // lint-data allows the field only in the pools listed there; the draws
    // of those pools must ask storyGateOpen for ALL their events, not only
    // for continuations, or the block is quietly ignored.
    const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    const lint = readFileSync(new URL('./lint-data.mjs', import.meta.url), 'utf-8');
    const allowed = [...lint.matchAll(/^\s+(\w+):\s+\[[^\]]*'blockStory'[^\]]*\]/gm)].map(m => m[1]).sort();
    assert.deepEqual(allowed, ['bossfights', 'calls', 'coffee', 'server', 'sidequests']);
    assert.match(lint, /MAIL_KEYS\s*=\s*\[[^\]]*'blockStory'/, 'mails no longer allowed - drop the mail half of this check');
    const actions = src.match(/let pool = DB\[type\]\.filter\(ev => \{([\s\S]*?)\}\);/);
    const side = src.match(/let pool = DB\.sidequests\.filter\(ev => \{([\s\S]*?)\}\);/);
    for (const [name, m] of [['coffee/server/calls', actions], ['sidequests', side]]) {
        assert.ok(m, `the ${name} draw was not found`);
        assert.match(m[1], /if \(!this\.storyGateOpen\(ev\)\) return false;/, `the ${name} draw asks the gate only sometimes`);
    }
    const mails = [...src.matchAll(/DB\.emails\.filter\(e =>([\s\S]{0,120}?)\);/g)];
    assert.equal(mails.length, 2, `expected 2 mail draws, found ${mails.length}`);
    for (const m of mails) assert.match(m[1], /storyGateOpen\(e\)/, 'a mail draw skips the story gate');
});
await ok('Day mode never satisfies a time predicate', () => {
    resetState();                                               // week.active false
    engine.setStoryFlag('tst_ketchup');
    assert.equal(engine.storyGateOpen({ id: 'tst', reqStory: 'tst_ketchup' }), true);
    assert.equal(engine.storyGateOpen({ id: 'tst', reqStory: 'tst_ketchup', reqStoryAge: 1 }), false);
    assert.equal(engine.storyGateOpen({ id: 'tst', reqWeekDayMin: 2 }), false);
});
await ok('The day stamp survives saving and loading', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 2;
    engine.setStoryFlag('tst_stamp');
    engine.saveWeek();
    const slot = JSON.parse(store.get('layer8_week'));
    assert.ok(JSON.stringify(slot).includes('"tst_stamp":2'), 'the stamp is missing from the week slot');
});

await ok('In a week the lunch break filters against usedIDs and remembers the draw', async () => {
    resetState();
    engine.startWeek('easy');
    await ensure('lunch');
    DB.lunch.forEach((ev, i) => { if (i !== 0) state.usedIDs.add(ev.id); });
    await engine.triggerLunch();
    assert.equal(calls.terminal[0].id, DB.lunch[0].id);         // the only unused lunch left
    assert.ok(state.usedIDs.has(DB.lunch[0].id));
});
await ok('In a week an empty errand pool costs time instead of a free click', async () => {
    resetState();
    engine.startWeek('easy');
    await ensure('sidequests');
    DB.sidequests.forEach(ev => state.usedIDs.add(ev.id));
    engine.handleSideQuest();
    assert.equal(calls.terminal?.[0]?.id, 'fallback_week_sidequests');
});

// ------------------------------------------------- node chars & meeting (3b)
console.log('Node speaker & meeting (package 3b):');
await ok("Terminal chain: the node's char beats the event's, null forces none", () => {
    resetState();
    state.currentChainEvent = {
        char: 'Kevin',
        title: 'Test',
        nodes: {
            erbt:     { text: 'x', opts: [] },
            berater:  { char: 'Frau Vogl (Synerqon)', text: 'x', opts: [] },
            niemand:  { char: null, text: 'x', opts: [] },
        },
    };
    state.currentChainType = 'meeting';
    engine.renderChainNode('erbt');
    assert.equal(calls.termEvent.charName, 'Kevin');            // inherited from the event
    engine.renderChainNode('berater');
    assert.equal(calls.termEvent.charName, 'Frau Vogl (Synerqon)');
    engine.renderChainNode('niemand');
    assert.equal(calls.termEvent.charName, null);               // char: null forces the initial, or nothing
});
await ok('The action bar respects what the tutorial has unlocked', () => {
    // The field belongs to the day, or an unlock survives the restart.
    resetState();
    assert.equal(state.tutorialUnlocked, null, 'tutorialUnlocked is missing from freshDay');
    assert.equal(state.tutorialStep, null, 'tutorialStep is missing from freshDay');

    // The binding itself cannot be checked here - ActionBar is a component, and
    // disableButtons is a stub in this suite anyway. But that is exactly where
    // the fault sat: `disabled` hung on buttonsDisabled alone, so Svelte
    // overwrote the btn.disabled = false from tutorial.js on the next render -
    // the pointer pointed at CALL and the button could not be pressed. So the
    // source is read, the way i18n.test.mjs does it for index.html.
    const bar = readFileSync(new URL('../src/components/ActionBar.svelte', import.meta.url), 'utf-8');
    const disabledLine = bar.split('\n').find(l => l.includes('disabled={'));
    assert.ok(disabledLine, 'ActionBar no longer binds disabled');
    assert.ok(disabledLine.includes('tutorialUnlocked'),
              'ActionBar locks again regardless of what the tutorial unlocked: ' + disabledLine.trim());

    // And the other direction: the tutorial has to set the unlock as well.
    const tut = readFileSync(new URL('../src/tutorial.js', import.meta.url), 'utf-8');
    assert.ok(/tutorialUnlocked\s*=\s*id/.test(tut),
              'highlightAction no longer frees the button through the state');

    // Since 6.1 the dimming and the ring come out of the state as well. Before
    // that tutorial.js set them on the element, which only held while nothing
    // state-derived stood in the class attribute - an unwritten agreement.
    assert.ok(bar.includes('state.tutorialStep'),
              'ActionBar no longer draws the tutorial dimming from the state');
    assert.ok(!tut.includes('opacity-50'),
              'tutorial.js writes classes onto the four bar buttons again');
});
await ok("The tutorial's closing screen carries i18n marks of its own", () => {
    // The fault it catches: showConclusion() wrote text over the elements that
    // still carried data-i18n="tutorial.ask.*". A language switch runs
    // applyStaticStrings(), which put the opening QUESTION back with the finish
    // button still underneath it, in the old language. It was not reachable,
    // because Escape bows out while this modal is open - it hung on one guard.
    const tut = readFileSync(new URL('../src/tutorial.js', import.meta.url), 'utf-8');

    assert.ok(!/innerText\s*=\s*t\(|innerHTML\s*=\s*t\(/.test(tut),
              'tutorial.js writes finished text over the marks again');
    assert.ok(tut.includes("'tutorial.done.title'") && tut.includes("'tutorial.done.text'"),
              'the closing screen no longer sets its marks');
    assert.ok(tut.includes('applyStaticStrings('),
              'the screen is no longer filled through applyStaticStrings');
});
await ok('The engine reports rather than letting itself be overwritten', async () => {
    // Up to 6.1 tutorial.js wrapped seven engine methods and NEVER took them
    // back: hours after the lesson every one of those calls still went through a
    // wrapper. Now the engine reports, the tutorial listens - and unsubscribes
    // again.
    const { hooks, ENGINE_EVENTS } = await import('../src/engine/engine_hooks.js');

    let heard = 0;
    const ab = hooks.on('openTeam', () => heard++);
    hooks.emit('openTeam');
    assert.equal(heard, 1, 'the notice does not arrive');
    ab();
    hooks.emit('openTeam');
    assert.equal(heard, 1, 'delivery carries on after unsubscribing');

    // A name that does not exist throws at once - instead of quietly never firing.
    assert.throws(() => hooks.on('opneTeam', () => {}), /Unknown engine event/);
    assert.throws(() => hooks.emit('opneTeam'), /Unknown engine event/);

    // A veto is something other than a notice: it may say no. Without it the
    // doughnut lock from step 8 would have vanished without a sound.
    assert.equal(hooks.allowsItem('donut'), true, 'with no guard everything is allowed');
    const restore = hooks.setItemGuard((id) => id === 'donut');
    assert.equal(hooks.allowsItem('donut'), true);
    assert.equal(hooks.allowsItem('stressball'), false, 'the guard is not asked');
    restore();
    assert.equal(hooks.allowsItem('stressball'), true, 'the guard stays behind after unsubscribing');

    // A listener that throws must not take the caller with it.
    const ab2 = hooks.on('closeTeam', () => { throw new Error('probe'); });
    assert.doesNotThrow(() => hooks.emit('closeTeam'), 'a broken listener takes the engine with it');
    ab2();

    // And the other direction in the source: no wrapper left, no global.
    const tut = readFileSync(new URL('../src/tutorial.js', import.meta.url), 'utf-8');
    assert.ok(!/engine\.[a-zA-Z]+ = function/.test(tut),
              'tutorial.js overwrites engine methods again');
    assert.ok(!tut.includes('window.tutorial'),
              'tutorial.js creates a global again');
    assert.ok(/deafen/.test(tut), 'there is no way left to unsubscribe');
    assert.equal(ENGINE_EVENTS.length, 6, 'the list of notices has changed');
});
await ok("The error brake does not lift the tutorial's lock", () => {
    // The fault it catches: recoverFromError() pulls the interface out of a
    // crashed action and called disableButtons(false) to do it. During the
    // tutorial that left all four buttons dimmed AND clickable - the display
    // said locked, the button let itself be pressed. Reproduced with a thrown
    // error in the middle of step 1.
    const src = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const recoverBlock = src.slice(src.indexOf('function recoverFromError'),
                             src.indexOf('window.addEventListener'));
    // Since 6.1 it asks the registration slot rather than a bare global - the
    // statement is the same, the spelling is not.
    assert.ok(recoverBlock.includes('lesson?.isActive'),
              'recoverFromError no longer asks the tutorial');
    assert.ok(recoverBlock.includes('lesson.applyStepLogic()'),
              'recoverFromError no longer restores the step');
});
await ok("The tutorial's speech bubble carries keys, not sentences", () => {
    // The fault it catches: tutorial.js resolved the step texts with t() and
    // put finished sentences into state.tutorialPointer. A language switch
    // mid-lesson moved the bar to COFFEE while the bubble above it still said
    // "Kaffee holen", until the step changed. The same class of break the log
    // had before the recipes.
    const tut = readFileSync(new URL('../src/tutorial.js', import.meta.url), 'utf-8');
    assert.ok(!/t\('tutorial\.step\./.test(tut),
              'tutorial.js resolves the step texts by itself again');

    const ptr = readFileSync(new URL('../src/components/TutorialPointer.svelte', import.meta.url), 'utf-8');
    assert.ok(ptr.includes('t(tip.titleKey)') && ptr.includes('t(tip.descKey)'),
              'TutorialPointer no longer resolves the keys itself');
});
await ok('One ticket is a ticket, and the report knows its week', () => {
    // Two faults on one screen, found by playing the week through: "1 tickets"
    // (the balance had no singular) and a day report that read "WEDNESDAY
    // (normal)" in EVERY week - it hung on difficultyMult, which stays at 1.0
    // in week mode. The level and the day therefore have to travel on the end
    // object: finishWeek() clears week.active before the screen is built.
    resetState();
    engine.startWeek('hard');
    state.week.dayIndex = 5;
    state.week.weekLog = [
        { dayIndex: 1, endTickets: 1, endL: 10, endA: 20, endB: 15, coffee: 1, mailsIgnored: 1 },
    ];
    state.time = 16 * 60 + 30; state.tickets = 4; state.meetingDone = true;
    state.fl = 30; state.al = 40; state.cr = 20;
    engine.checkEndConditions();
    engine.finishGame();

    // The count picks the key, and the count travels in the snapshot: one stays
    // one, four stays four. Which of the two keys components/WeekBalance.svelte
    // picks from that is held by the source check further down - what stands
    // here is what it is given to decide.
    assert.equal(calls.end.balance.rows[0].tickets, 1, 'the Monday row does not carry the one');
    assert.equal(calls.end.balance.rows[1].tickets, 4, 'the Friday row does not carry the four');
    assert.equal(calls.end.balance.mails, 1, 'the totals row does not carry the one');
    assert.equal(calls.end.balance.coffee, 1);

    // The day report is handed the level and the day, as an id and a number.
    assert.equal(calls.end.weekMode, 'hard', 'the week level does not travel along');
    assert.equal(calls.end.weekDay, 5, 'the weekday does not travel along');
});
await ok('The save has no say in the tutorial', () => {
    // The fault it catches: tutorialStep and tutorialUnlocked live in
    // freshDay(), and saveDay() derives its fields from exactly that - so they
    // went into the save. Leaving the tutorial through the main menu wrote step
    // 2 to storage, and carrying on afterwards left the bar dimmed for the rest
    // of the day with no tutorial left to undim it. They belong to the session,
    // not to the workday.
    resetState();
    state.time = 9 * 60;
    state.tutorialStep = 2;
    state.tutorialUnlocked = 'btn-coffee';
    engine.saveDay();

    const stored = JSON.parse(store.get('layer8_day'));
    assert.equal(stored.tutorialStep, undefined,
                 'tutorialStep is in the save');
    assert.equal(stored.tutorialUnlocked, undefined,
                 'tutorialUnlocked is in the save');

    // And the other direction: a save from a dev build that still carries the
    // fields must not write them back.
    resetState();
    engine.applyRestoredDay({ time: 9 * 60, tutorialStep: 2, tutorialUnlocked: 'btn-coffee' });
    assert.equal(state.tutorialStep, null, 'tutorialStep came back out of the save');
    assert.equal(state.tutorialUnlocked, null, 'tutorialUnlocked came back out of the save');
    assert.equal(state.time, 9 * 60, 'the rest of the day is no longer played back in');
});
await ok('setDifficulty creates a fresh day instead of patching fields', () => {
    // The fault it catches: up to 6.0 setDifficulty set only what the level
    // itself changes. Everything else stayed, so a day inherited the tickets and
    // values of the last one. On easy and normal nothing at all was cleared, on
    // hard laziness and the boss radar stayed. Reported after the tutorial: what
    // the lesson left behind travelled into the day that followed.
    for (const [stufe, tickets, ausreden, mult] of
         [['easy', 0, 3, 0.8], ['normal', 0, 2, 1.0], ['hard', 2, 1, 1.25]]) {
        resetState();
        Object.assign(state, {
            tickets: 7, fl: 40, al: 30, cr: 20,
            coffeeConsumed: 9, emailsIgnored: 4, time: 11 * 60,
            inventory: [{ id: 'donut', used: false }]
        });
        engine.setDifficulty(stufe);

        assert.equal(state.tickets, tickets, `${stufe}: tickets carried over`);
        assert.equal(state.excusesLeft, ausreden, `${stufe}: Ausreden falsch`);
        assert.equal(state.difficultyMult, mult, `${stufe}: Multiplikator falsch`);
        for (const statField of ['fl', 'al', 'cr', 'coffeeConsumed', 'emailsIgnored']) {
            assert.equal(state[statField], 0, `${stufe}: ${statField} carried over`);
        }
        assert.deepEqual(state.inventory, [], `${stufe}: backpack carried over`);
        assert.equal(state.time, 8 * 60, `${stufe}: clock carried over`);
    }
});
await ok('setDifficulty keeps the version line and only that - the rest was the last day', () => {
    // freshDay() empties logEntries. But init() writes the boot line BEFORE every
    // day, and refreshBootLogEntry() finds it again through id 1. Until 7.1 the
    // whole log came along, so a second day from the picker opened with the
    // first day's lines - and the end screen's log would show them as its own.
    resetState();
    // Put straight into the state: this suite replaces engine.log with a stub, so
    // a call would never reach the log.
    state.logEntries.push({ k: 'log.systemLoaded', v: { version: engine.VERSION },
                            id: 1, time: '08:00', color: '' });
    state.logEntries.push({ k: 'log.nothingUp', id: 7, time: '16:20', color: '' });
    calls.logs = [];

    engine.setDifficulty('normal');

    assert.deepEqual(state.logEntries.map(e => e.id), [1], 'the boot line is gone, or the last day came along');
    // The mode line goes through the suite's log stub, not into the state - that
    // is where it is checked.
    assert.ok(calls.logs.some(l => l?.k === 'mode.normal'), 'the mode line is missing');
});

await ok('The log keeps a whole day', () => {
    // The end screen shows the day's log (7.1), and 50 lines cut off the
    // morning by the afternoon. The real log(), on a box of its own.
    const box = { state: { logEntries: [], time: 8 * 60, lastLogMsg: null }, log: ui.log };
    for (let i = 0; i < 320; i++) box.log({ msg: `line ${i}` });
    assert.equal(box.state.logEntries.length, 300, 'the log no longer holds a busy day, or is unbounded');
    assert.equal(box.state.logEntries[0].msg, 'line 20', 'the oldest lines were not the ones dropped');
});
await ok('The Friday 15:00 changeover arms the button to the weekly meeting', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5;
    state.time = 14 * 60 + 55; state.lunchDone = true;
    state.currentEventId = 'x'; state.currentEventType = 'coffee';
    engine.resolveTerminal({ r: 'Test.', m: 10, l: 0, a: 0, b: 0 }, 'coffee');
    assert.equal(calls.termResult.action, 'triggerMeeting');
    // An identity rather than display text: since 6.0 the button carries the key,
    // and a comparison against 'ZUM WOCHENMEETING' would only have checked German.
    assert.equal(calls.termResult.buttonKey, 'terminal.btn.meeting');
});
await ok('The meeting hands out no tickets - the example: 15:10 to 16:10', () => {
    // The count runs over BOUNDARIES, not over duration: 15:10 to 16:10 crosses
    // 15:30 and 16:00, which would be two. The meeting is exempt from it.
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5; state.lunchDone = true; state.meetingDone = true;
    state.time = 15 * 60 + 10;
    state.tickets = 4;
    engine.resolveTerminal({ r: 'Meeting vorbei.', m: 60, l: 0, a: 0, b: 0 }, 'meeting');
    assert.equal(state.tickets, 4, 'the meeting handed out tickets');
    assert.equal(state.time, 16 * 60 + 10, 'time has to pass all the same');
});
await ok('The counter-check: the same stretch as an ordinary event costs two', () => {
    // Without this line the one before it checks nothing - it would only prove
    // that something or other hands out no tickets.
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5; state.lunchDone = true; state.meetingDone = true;
    state.time = 15 * 60 + 10;
    state.tickets = 4;
    engine.resolveTerminal({ r: 'Kaffee.', m: 60, l: 0, a: 0, b: 0 }, 'coffee');
    assert.equal(state.tickets, 6, 'the boundaries 15:30 and 16:00 are missing');
});
await ok('After the meeting the rest of the day counts on as usual', () => {
    // Exempt, not shifted: the arithmetic hangs on the clock, not on a second,
    // invisible time.
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5; state.lunchDone = true; state.meetingDone = true;
    state.time = 15 * 60 + 10; state.tickets = 0;
    engine.resolveTerminal({ r: 'Meeting vorbei.', m: 60, l: 0, a: 0, b: 0 }, 'meeting');
    assert.equal(state.tickets, 0);
    engine.resolveTerminal({ r: 'Kaffee.', m: 20, l: 0, a: 0, b: 0 }, 'coffee');
    assert.equal(state.tickets, 1, '16:10 to 16:30 is exactly one boundary');
});
await ok('No meeting button: Mon-Thu, day mode, or the meeting already done', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 3;                                    // Wednesday
    state.time = 14 * 60 + 55; state.lunchDone = true;
    state.currentEventId = 'x'; state.currentEventType = 'coffee';
    engine.resolveTerminal({ r: 'Test.', m: 10, l: 0, a: 0, b: 0 }, 'coffee');
    assert.equal(calls.termResult.action, 'reset');

    state.week.dayIndex = 5; state.meetingDone = true;          // Friday, but already done
    state.time = 15 * 60 + 30;
    engine.resolveTerminal({ r: 'Test.', m: 10, l: 0, a: 0, b: 0 }, 'coffee');
    assert.equal(calls.termResult.action, 'reset');
});
await ok('triggerMeeting: draws from the pool, sets meetingDone, the gala variant takes', async () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5;
    const realParty = engine.partyInvitation;

    engine.partyInvitation = () => null;                        // no gala today
    await engine.triggerMeeting();
    assert.equal(state.meetingDone, true);
    assert.ok(calls.terminal[0].id.startsWith('meet_'));
    assert.equal(calls.terminal[0].startNode, 'root');
    assert.equal(calls.terminal[1], 'meeting');
    assert.ok(DB.meetings.some(m => m.id === calls.terminal[0].id));

    state.meetingDone = false; state.usedIDs.clear();
    engine.partyInvitation = () => ({ isParty: true });         // the gala is due
    await engine.triggerMeeting();
    assert.equal(calls.terminal[0].startNode, 'root_gala');     // the announcement variant
    engine.partyInvitation = realParty;
});
await ok('Friday 16:30: the meeting first, then the gala or the balance sheet', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5;
    state.time = 16 * 60 + 30;
    const realParty = engine.partyInvitation;
    engine.partyInvitation = () => ({ isParty: true, partyKey: 'k' });

    // Without the meeting nothing ends - the button leads to the meeting room.
    state.meetingDone = false;
    engine.checkEndConditions();
    assert.equal(state.pendingEnd, null, 'the finale must not be skipped');

    // With the meeting and the requirements met: the gala
    state.meetingDone = true;
    engine.checkEndConditions();
    assert.equal(state.pendingEnd.isParty, true);

    // With the meeting, without the gala requirements: the balance sheet
    state.pendingEnd = null;
    engine.partyInvitation = () => null;
    engine.checkEndConditions();
    assert.deepEqual(state.pendingEnd.title, { k: 'end.weekTitle' });

    engine.partyInvitation = realParty;
});
await ok('Day mode and week mode share the one gala', () => {
    // The evening is a career event, not a per-mode one: a week run and a
    // workday look at the same flag, so seeing it in one mode does not leave
    // it standing open in the other.
    resetState();
    engine.startWeek('normal');
    const REQUIRED = ['ach_mentor', 'ach_ally', 'ach_keymaster', 'ach_rockstar',
                      'ach_closer', 'ach_cat_whisperer', 'ach_lore', 'ach_wolf'];
    state.archive.achievements = [...REQUIRED];
    const party = engine.partyInvitation();
    assert.ok(party, 'the week no longer offers the gala');
    assert.equal(party.partyKey, 'layer8_party_played');

    localStorage.setItem(party.partyKey, 'true');
    assert.equal(engine.partyInvitation(), null, 'the week offered it twice');
    engine.endWeek();                                   // back into day mode
    assert.equal(engine.partyInvitation(), null, 'the day mode offered it again');
    localStorage.removeItem(party.partyKey);
});
await ok('finishParty closes the week: counters, balance sheet under the party report, slot emptied', async () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 5;
    state.week.weekLog = [
        { dayIndex: 1, endTickets: 2, peakA: 50, peakB: 30, coffee: 2, mailsIgnored: 0 },
        { dayIndex: 2, endTickets: 1, peakA: 40, peakB: 40, coffee: 1, mailsIgnored: 1 },
        { dayIndex: 3, endTickets: 3, peakA: 70, peakB: 20, coffee: 3, mailsIgnored: 0 },
        { dayIndex: 4, endTickets: 2, peakA: 60, peakB: 50, coffee: 2, mailsIgnored: 1 },
    ];
    engine.saveWeek();
    // A party begun under 6.1 and resumed here: the day snapshot carries a
    // LEGACY key. finishParty has to mark both generations, or the evening
    // stays open in this session's own books.
    state.currentPartyKey = 'layer8_party_played_easy';
    state.isPartyMode = true;
    state.dayActive = true;
    state.currentEventId = 'party_finale_gossip';   // the evening the player had
    const { ensure } = await import('../src/data.js');
    await ensure('party');
    engine.finishParty('SYNERGY!', 'Testabend.');

    assert.equal(calls.end.cause, 'party');
    // The evening goes into the career book on its way out - the one place
    // that knows which finale it was.
    assert.equal(state.archive.gala?.finale, 'gossip', 'finishParty did not record the gala');
    assert.ok(calls.end.balance, 'the balance sheet is missing under the party report');
    // The party report knows the week - as an id, not as "WOCHE (Erholt)". The
    // German display text stood here up to 6.1 and would have fallen in the
    // English run, as soon as that run was actually English.
    assert.deepEqual(calls.end.party.mode, { week: true, level: 'easy' });
    assert.equal(calls.end.balance.mode, 'easy');
    // With no option path (a direct call) the ending stays the word that came in.
    assert.equal(calls.end.party.subtitle, 'SYNERGY!');
    assert.equal(state.archive.stats.weeksSurvived, 1);
    assert.equal(state.week.active, false);
    assert.equal(engine.loadWeek(), null);
    assert.equal(localStorage.getItem('layer8_party_played_easy'), 'true', 'the resumed save key was dropped');
    assert.equal(localStorage.getItem('layer8_party_played'), 'true', 'this version own flag was not set');
    localStorage.removeItem('layer8_party_played');
    localStorage.removeItem('layer8_party_played_easy');
});

// --------------------------------------------- diary, sleep, archive (3c)
console.log('Diary, sleep & archive (package 3c):');
await ok('Diary: in a week {weekday} is the real calendar day', async () => {
    resetState();
    await ensure('diary');
    const origDiary = DB.diary;
    DB.diary = { opening: [{ id: 't_open', when: () => true, lines: ['Today is {weekday}, {restdays} days to go.'] }] };

    engine.startWeek('easy');                                   // rested = easy
    state.week.dayIndex = 3;
    // The mark travels as a recipe and is filled in only when the page is drawn -
    // in the English tree the same index is called Wednesday.
    let diaryPage = renderDiary(buildDiary(state, 'WIN'));
    assert.equal(diaryPage.paragraphs[0].text, `Today is ${dayName(2)}, 2 days to go.`);

    engine.endWeek();
    state.difficultyMult = 0.8;                                 // day mode, easy
    diaryPage = renderDiary(buildDiary(state, 'WIN'));
    // In day mode the difficulty stands for a calendar day: easy is the Friday
    // (WEEKDAY_INDEX in engine_diary.js), here too through the index.
    assert.ok(diaryPage.paragraphs[0].text.startsWith(`Today is ${dayName(4)}`), diaryPage.paragraphs[0].text);
    DB.diary = origDiary;
});
await ok('Diary: the header names the same day as the prose', async () => {
    // The page header worked out its weekday from difficultyMult on its own - the
    // DAY mode's question. In a week that value stays at its identity 1.0, so a
    // Friday was headed "Mittwoch", five days running, at every level. The same
    // family as the day report one file over. Now the day travels along, and
    // {weekday} comes from the same answer.
    resetState();
    await ensure('diary');
    const origDiary = DB.diary;
    DB.diary = { opening: [{ id: 't_kopf', when: () => true, lines: ['{weekday}.'] }] };

    engine.startWeek('easy');                                   // easy = the Friday in day mode
    for (const tag of [1, 3, 5]) {
        state.week.dayIndex = tag;
        const diaryPage = renderDiary(buildDiary(state, 'WIN'));
        assert.equal(diaryPage.dayIndex, tag - 1, `day ${tag}: the header shows the wrong day`);
        assert.equal(diaryPage.paragraphs[0].text, `${dayName(tag - 1)}.`, 'header and prose disagree');
    }

    engine.endWeek();                                           // day mode: the level stands for a day
    state.difficultyMult = 0.8;
    assert.equal(buildDiary(state, 'WIN').dayIndex, 4, 'rested is the Friday');
    state.difficultyMult = 1.5;
    assert.equal(buildDiary(state, 'WIN').dayIndex, 0, 'in need of leave is the Monday');
    state.difficultyMult = 1.0;
    assert.equal(buildDiary(state, 'WIN').dayIndex, 2, 'fed up is the Wednesday');

    DB.diary = origDiary;
});
await ok('The gala passes its ending on twice, as a reference', async () => {
    // Two routes out of the same action arguments: argument 0 is the name of the
    // ending above the party report, argument 1 its prose, which goes into the
    // diary page as {party}. Both are data-tree text and therefore travel as a
    // path - in the game chooseOption() builds it from the clicked option index.
    resetState();
    await ensure('party');
    state.isPartyMode = true; state.partyProgress = 12;
    const argsRef = { i: 'party_finale_rage', path: ['opts', 0, 'action', 'args'] };

    const orig = engine.generateDiaryEntry;
    let seen = null;
    engine.generateDiaryEntry = (reason, value) => { seen = { reason, value }; return 'Stub'; };
    engine.finishParty('LEGENDE', 'Die Tirade.', argsRef);
    engine.generateDiaryEntry = orig;

    assert.equal(seen.reason, 'PARTY');
    assert.deepEqual(seen.value, { ref: { ...argsRef, path: ['opts', 0, 'action', 'args', 1] } },
                     'the prose does not go into the diary as a reference');
    assert.deepEqual(calls.end.party.subtitle, { ref: { ...argsRef, path: ['opts', 0, 'action', 'args', 0] } },
                     'the ending name does not go onto the screen as a reference');
    // And both really point at what they should - held against the tree, not
    // against "LEGENDE": the English run says LEGEND there.
    const finaleArgs = DB.party.find(ev => ev.id === 'party_finale_rage').opts[0].action.args;
    assert.equal(renderRecipe(calls.end.party.subtitle), finaleArgs[0]);
    assert.equal(renderRecipe(seen.value), finaleArgs[1]);
    assert.ok(finaleArgs[1].length > 100, 'argument 1 is not the long prose');
});
await ok("The diary fills in the gala's ending from the tree", async () => {
    resetState();
    await ensure('diary');
    await ensure('party');
    const origDiary = DB.diary;
    DB.diary = { closing: [{ id: 't_gala', when: () => true, lines: ['Then came the gala. {party}'] }] };
    const argRef = { ref: { i: 'party_finale_rage', path: ['opts', 0, 'action', 'args', 1] } };
    const finale = DB.party.find(ev => ev.id === 'party_finale_rage').opts[0], own = finale.d;
    delete finale.d;                                            // a finale nobody wrote lines for

    const entry = buildDiary(state, 'PARTY', argRef);
    assert.deepEqual(entry.tokens.party, argRef, 'the mark does not hold the reference');

    const expected = DB.party.find(ev => ev.id === 'party_finale_rage').opts[0].action.args[1];
    assert.equal(renderDiary(entry).paragraphs[0].text, `Then came the gala. ${expected}`);

    // and with lines of its own it closes with those, and heads the page
    finale.d = ['A headline', 'What he wrote about it.'];
    const page = renderDiary(buildDiary(state, 'PARTY', argRef));
    assert.deepEqual([page.head, page.paragraphs.at(-1).text], finale.d);
    if (own) finale.d = own; else delete finale.d;

    DB.diary = origDiary;
});
await ok('The path names the fragment the line came from', async () => {
    // The half of the path that breaks quietly: the draw is made from the
    // FITTING fragments, but the path has to point at the position in the whole
    // slot. Writing down the filtered index points at a different fragment as
    // soon as one before it does not fit - and that is the normal case, not the
    // edge.
    resetState();
    await ensure('diary');
    const origDiary = DB.diary;
    DB.diary = {
        opening: [{ id: 'o_nein', when: () => false, lines: ['FALSCH-A'] },
                  { id: 'o_ja',   when: () => true,  lines: ['RICHTIG-A'] }],
        closing: [{ id: 'c_nein', when: () => false, lines: ['FALSCH-B'] },
                  { id: 'c_ja',   when: () => true,  lines: ['RICHTIG-B'] }],
    };

    const diaryPage = renderDiary(buildDiary(state, 'WIN'));
    const pageTexts = diaryPage.paragraphs.map(p => p.text);
    assert.deepEqual(pageTexts, ['RICHTIG-A', 'RICHTIG-B'], JSON.stringify(pageTexts));

    DB.diary = origDiary;
});
await ok('A page tells the scenes of its day, in the order they came', async () => {
    // Since 8.2: an answer carries its own lines for the diary in `d`, and the
    // page takes them by event and answer (momentsOf(), pickMoments()).
    await ensure('diary');
    const { momentsOf } = await import('../src/engine/engine_diary.js');
    const { sinceValue } = await import('../src/engine/diary_page.js');
    const orig = { coffee: DB.coffee, emails: DB.emails, diary: DB.diary, party: DB.party };
    const ev = (id, more = {}, answer = {}) => ({ id, title: id, text: 'x', opts: [{ t: 'a', r: 'b', d: [`Head ${id}`, `Entry ${id}.`], ...answer }], ...more });
    const pages = (n, end = 'WIN') => Array.from({ length: n }, () => { localStorage.removeItem(KEYS.diaryRecent); return buildDiary(state, end); });
    const told = (page) => page.paragraphs.flatMap(p => p.parts).filter(one => one.ref.i).map(one => one.ref.i);
    try {
        DB.diary = { opening: [], closing: [{ id: 'c', when: () => true, lines: ['Closing.'] }] };
        DB.coffee = [ev('cof_one', {}, { next: 'path_one' }), ev('cof_two', { reqStory: 'path_one', opts: [{ t: 'a', r: 'b', d: ['Two', 'I met it {since} already.'] }] }),
            ev('cof_mute', {}, { d: undefined }), ev('tut_lesson'), ev('srv_big', {}, { a: 40 }), ev('sq_a', { char: 'Egon' }), ev('call_a', { char: 'Egon' }),
            { id: 'meet_x', title: 'x', nodes: {}, results: { good: { txt: 'x', d: ['Meeting', 'It went well.'] } } },
            { id: 'boss_x', title: 'x', text: 'x', opts: [], fail: { r: 'x', d: ['Too late', 'It was over.'] } }];
        DB.emails = [{ id: 'mail_x', sender: 's', subj: 's', body: 'b', opts: [{ t: 'a', r: 'b', d: ['Mail', 'I answered.'] }] }];
        resetState(); engine.startWeek('normal');
        state.week.dayIndex = 2;
        state.answers = { cof_one: [1, 0, 500], cof_two: [2, 0, 700], cof_mute: [2, 0, 710], tut_lesson: [2, 0, 715], meet_x: [2, 'good', 600], boss_x: [2, 'fail', 800] };
        state.mailAnswers = { mail_x: [0, 750] };
        const moments = momentsOf(state), of = (id) => moments.find(m => m.id === id);
        assert.deepEqual(moments.map(m => m.id).sort(), ['boss_x', 'cof_two', 'mail_x', 'meet_x'], 'today\'s answers with lines, and no others');
        assert.deepEqual([of('meet_x').path, of('boss_x').path, of('mail_x').path], [['results', 'good'], ['fail'], ['opts', 0]]);
        assert.ok(of('boss_x').weight > of('cof_two').weight && of('cof_two').weight > of('meet_x').weight, 'an emergency run out, then a story going on, weigh most');

        // when the story began: yesterday, on a named day, earlier today, or nobody knows
        const since = () => renderRecipe({ ref: { i: 'cof_two', path: ['opts', 0, 'd', 1] }, v: { since: sinceValue(momentsOf(state).find(m => m.id === 'cof_two').since) } });
        assert.equal(since(), `I met it ${t('diary.since.yesterday')} already.`);
        state.week.dayIndex = 4; state.answers.cof_two = [4, 0, 700];
        assert.equal(since(), `I met it ${tf('diary.since.day', { day: dayName(0) })} already.`);
        for (const [minute, key] of [[540, 'morning'], [700, 'noon'], [900, 'today']]) {
            state.answers.cof_one = [4, 0, minute];
            assert.equal(since(), `I met it ${t(`diary.since.${key}`)} already.`);
        }
        delete state.answers.cof_one;
        assert.equal(since(), `I met it ${t('diary.since.lately')} already.`);

        // two to four of them, in their order, headed by one of them
        engine.endWeek();
        state.answers = { srv_big: [0, 0, 900], sq_a: [0, 0, 500], call_a: [0, 0, 600], cof_one: [0, 0, 700], meet_x: [0, 'good', 800] };
        state.mailAnswers = {};
        for (const page of pages(60)) {
            const ids = told(page), minutes = ids.map(id => state.answers[id][2]);
            assert.ok(ids.length >= 2 && ids.length <= 4, `${ids.length} scenes`);
            assert.deepEqual(minutes, [...minutes].sort((a, b) => a - b), 'the scenes stand out of order');
            assert.ok(!(ids.includes('sq_a') && ids.includes('call_a')), 'the same colleague twice, with others left to tell');
            assert.ok(ids.includes(page.head.ref.i), 'the headline is of a scene the page does not tell');
            assert.equal(renderDiary(page).paragraphs.length, page.paragraphs.length);
        }
        // a day lost ends with the answer it was lost on, however small, and says so
        state.answers.meet_x = [0, 'good', 950];
        for (const page of pages(60, 'RAGE')) {
            assert.equal(told(page).at(-1), 'meet_x');
            assert.ok(told(page).includes(page.head.ref.i), 'the headline is of a scene the page does not tell');
            assert.equal(renderDiary(page).paragraphs.at(-1).text, 'Closing.');
        }
        // an evening at the gala tells the evening, and one thing of the day at most
        DB.party = ['a', 'b', 'c'].map(x => ev(`party_${x}`));
        for (const [i, x] of ['a', 'b', 'c'].entries()) state.answers[`party_${x}`] = [0, 0, 1030 + i];
        for (const page of pages(60, 'PARTY')) {
            const ofDay = told(page).filter(id => !id.startsWith('party_')).length;
            assert.ok(ofDay <= (told(page).length > 2 ? 1 : 0), 'the evening is told as the day before it');
        }
        // what was told lately waits until there is nothing else
        localStorage.setItem(KEYS.diaryRecent, JSON.stringify(['s:srv_big']));
        state.answers = { srv_big: [0, 0, 900], cof_one: [0, 0, 700], meet_x: [0, 'good', 800], sq_a: [0, 0, 500], boss_x: [0, 'fail', 850] };
        assert.ok(!told(buildDiary(state, 'WIN')).includes('srv_big'), 'told again although four others are new');
    } finally { Object.assign(DB, orig); localStorage.removeItem(KEYS.diaryRecent); }
});
await ok('A mail\'s answer is written down for the evening, and only for that one', () => {
    const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8'), at = src.slice(src.indexOf('resolveEmail: function'));
    assert.match(at.slice(0, at.indexOf('closeEmail: function')), /mailAnswers = \{ \.\.\.this\.state\.mailAnswers, \[/, 'an answered mail leaves no trace for the diary');
    assert.deepEqual(freshDay(1.0).mailAnswers, {}, 'the next evening would tell yesterday\'s mail');
});
await ok('A warning belongs to the evening of its day', async () => {
    const { factsOf } = await import('../src/engine/engine_diary.js');
    resetState(); engine.startWeek('normal');
    state.rageWarningReceived = true;
    assert.deepEqual([factsOf(state, 'WIN').rageWarned, factsOf(state, 'WIN').chefWarned], [true, false]);
    engine.advanceWeekNight();
    state.chefWarningReceived = true;
    assert.deepEqual([factsOf(state, 'WIN').rageWarned, factsOf(state, 'WIN').chefWarned], [false, true], 'Monday\'s outburst on Tuesday\'s page');
});
// --- the book (8.2) ---
await ok('The evening\'s page goes into the book, once, and is what the evening shows', async () => {
    resetState();
    await ensure('diary', 'coffee', 'scraps');
    const real = { generateDiaryEntry: engine.generateDiaryEntry, showNightScreen: engine.showNightScreen };
    const nights = [], pages = () => state.archive.diary;
    try {
        engine.generateDiaryEntry = core.generateDiaryEntry;
        engine.showNightScreen = (end) => { nights.push(end); };
        state.archive.diary = [];
        engine.startWeek('normal');
        const evening = () => { state.time = 16 * 60 + 30; state.meetingDone = true; state.pendingEnd = null; engine.checkEndConditions(); engine.finishGame(); return nights.at(-1).diary; };
        const [one, two] = DB.coffee.filter(ev => ev.opts?.[0]?.d);
        state.answers = { [one.id]: [state.week.dayIndex, 0, 600] };
        const shown = evening(), page = pages()[0];
        assert.equal(pages().length, 1, 'the night keeps no page');
        assert.deepEqual([page.no, page.run, page.d, page.wk], [1, state.runId, state.week.dayIndex - 1, state.archive.stats.weeksStarted]);
        assert.equal(shown.page, page, 'tonight shows another page than the book holds');
        assert.deepEqual(renderDiary(shown), renderDiary(unfold(JSON.parse(JSON.stringify(page)))), 'the save changes the page');

        // Back on the same night from the save: the page he has written stands.
        engine.foldCorner(1);
        for (let i = 0; i < 5; i++) assert.equal(evening().page.at, page.at, 'the same evening is written twice');
        assert.equal(pages().length, 1);
        // Played on from an earlier save instead: the day went another way.
        state.answers = { [two.id]: [state.week.dayIndex, 0, 700] };
        const other = evening().page;
        assert.ok(other.p.some(line => line[0] === two.id), 'the book tells the day that was taken back');
        assert.deepEqual([pages().length, other.no, other.ear > 0], [1, 1, true], 'number or corner went with the page');

        // the next day of the week, and a single day after it
        state.week.dayIndex++;
        evening();
        engine.endWeek(); engine.setDifficulty?.call({ ...engine, reset() {}, start() {} }, 1.0);
        state.week.active = false; state.runId = 77; state.pendingEnd = { isWin: true, diaryKey: 'WIN', outcome: 'survived' };
        engine.finishGame();
        assert.deepEqual(pages().map(p => [p.no, p.wk > 0]), [[1, true], [2, true], [3, false]]);
        assert.equal(calls.end.diary.page, pages()[2], 'the end of a day keeps no page');
    } finally { Object.assign(engine, real); state.archive.diary = []; }
    // The gala ends a run too, on a road of its own.
    const party = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    assert.match(party.slice(party.indexOf('finishParty: ')), /generateDiaryEntry\("PARTY", partyValue\);\s*diary = this\.keepPage\?\.\(diary\) \?\? diary;/, 'the evening at the gala keeps no page');
});
await ok('The book holds a career, and two machines\' books are one', async () => {
    const { putPage, mergeBooks, chaptersOf, PAGES, EARS } = await import('../src/engine/diary_book.js');
    const page = (run, d, more = {}) => ({ run, d, e: 'WIN', wk: run, at: run * 10 + d, ...more });
    const write = (list) => list.reduce((pages, one) => putPage(pages, one), []);
    const nos = (pages) => pages.map(p => p.no);

    // more than it holds: the oldest go, dog-ears stay, numbers go on
    let pages = write(Array.from({ length: 30 }, (_, i) => page(i, 0)));
    pages = pages.map(p => (p.no === 3 ? { ...p, ear: 5 } : p.no === 4 ? { ...p, ear: -5 } : p));
    for (let i = 30; i < PAGES + 10; i++) pages = putPage(pages, page(i, 0));
    assert.equal(pages.length, PAGES + 1);
    assert.deepEqual(nos(pages).slice(0, 3), [3, 11, 12], 'the folded page fell out, or the smoothed one stayed');
    assert.equal(pages.at(-1).no, PAGES + 10);
    let folded = [];
    for (let i = 0; i < PAGES * 2; i++) folded = putPage(folded, page(i, 0)).map(p => ({ ...p, ear: 1 }));
    assert.equal(folded.length, PAGES + EARS, 'a book folded all over has no end');

    // merged either way round it is the same book
    const mine = write([page(1, 0), page(1, 1, { at: 11, z: 'cup' }), page(3, 0)]), theirs = write([page(1, 0, { at: 10 }), page(1, 1, { at: 12, z: 'dog' }), page(2, 0)]);
    mine[0] = { ...mine[0], ear: 50 }; theirs[0] = { ...theirs[0], ear: -60 };
    const both = mergeBooks(mine, theirs);
    assert.deepEqual(both.map(p => [p.no, p.run, p.d]), [[1, 1, 0], [2, 1, 1], [3, 2, 0], [4, 3, 0]]);
    assert.equal(both[1].z, 'dog', 'the older of two pages won');
    assert.equal(both[0].ear, -60, 'the corner smoothed out later is folded again');
    assert.deepEqual(mergeBooks(theirs, mine).map(p => [p.run, p.d, p.z, p.ear]), both.map(p => [p.run, p.d, p.z, p.ear]));
    assert.deepEqual(mergeBooks(both, both), both);
    assert.deepEqual(mergeBooks(undefined, 'nonsense'), []);
    assert.deepEqual(engine.mergeArchives({ diary: mine }, { diary: theirs }).diary, both, 'the archives are united without the diary');
    assert.deepEqual(engine.mergeArchives({}, {}).diary, []);

    // the contents: the newest week first, single days together
    const all = write([page(1, 0, { wk: 0 }), page(2, 0), page(2, 1, { e: 'RAGE' }), page(3, 4), page(4, 4, { e: 'PARTY' }), page(5, 2, { wk: 0 }), page(6, 1)]);
    assert.deepEqual(chaptersOf(all, 6).map(c => [c.wk, c.how, c.pages.map(p => p.no).join()]),
        [[6, 'running', '7'], [0, 'days', '6,1'], [4, 'gala', '5'], [3, 'whole', '4'], [2, 'until', '2,3']]);
    assert.equal(chaptersOf(all)[0].how, 'until', 'a week long over is still being played');
});
await ok('A page outlives what it was written from', async () => {
    resetState();
    await ensure('diary', 'coffee');
    const orig = DB.diary, [ev] = DB.coffee.filter(one => one.opts?.[0]?.d);
    try {
        const fragment = (id, ...lines) => ({ id, when: () => true, lines });
        DB.diary = { opening: [fragment('o', 'First.')], closing: [fragment('c', 'Last.', 'Very last.')] };
        const page = { d: 1, e: 'WIN', h: [ev.id, 0], t: {}, p: ['o:0', [ev.id, 0], ['no_such_scene', 0], 'gone:0', 'c:1'] };
        const texts = () => renderDiary(unfold(page)).paragraphs.map(p => p.text);
        assert.deepEqual(texts(), ['First.', ev.opts[0].d[1], 'Very last.'], 'a page fails with one line of it');
        // a later version writes a fragment ahead of it
        DB.diary = { opening: [fragment('new', 'New.'), fragment('o', 'First.')], closing: [fragment('new2', 'New.'), fragment('c', 'Last.', 'Very last.')] };
        assert.deepEqual(texts(), ['First.', ev.opts[0].d[1], 'Very last.'], 'an old page tells another sentence');
        assert.equal(renderDiary(unfold({ ...page, h: ['no_such_scene', 0] })).head, null);
    } finally { DB.diary = orig; }
});
await ok('The house writes in the book: on older pages, now and then, nothing twice', async () => {
    const { annotate, hasNews, newsAt, wordsOf } = await import('../src/engine/diary_notes.js');
    const { putPage } = await import('../src/engine/diary_book.js');
    const { renderNote } = await import('../src/engine/diary_page.js');
    await ensure('margins', 'diary');
    const margins = DB.margins, told = Object.entries(margins.scenes).flatMap(([id, notes]) => notes.map(one => [id, one.on[0]]));
    let at = 0;
    const page = (run, d, more = {}) => ({ run, d, e: 'WIN', wk: run, at: ++at, t: {}, ...(Math.random() < 0.4 ? { k: ['napkin', 1, 700] } : {}), p: Array.from({ length: 2 + Math.floor(Math.random() * 6) }).map(() => told[Math.floor(Math.random() * told.length)]), ...more });
    const career = (evenings, by = {}) => {
        let pages = [];
        for (let i = 0; i < evenings; i++) {
            const before = pages;
            pages = annotate(putPage(pages, page(Math.floor(i / 5), i % 5)), { margins, ...by });
            const added = pages.flatMap(one => (one.n ?? []).filter(note => note.at === at));
            assert.equal(pages.at(-1).n, undefined, 'somebody writes on the page he has just closed');
            assert.ok(added.length <= 1, 'two write on one evening');
            assert.equal(pages.flatMap(one => one.n ?? []).length, before.flatMap(one => one.n ?? []).length + added.length, 'a note is gone');
        }
        return pages;
    };
    for (const lived of [false, true]) {
        const pages = career(110, { lived }), notes = pages.flatMap(one => (one.n ?? []).map(note => ({ page: one, note }))).sort((a, b) => a.note.at - b.note.at);
        assert.ok(pages.findIndex(one => one.n) < 5, 'a whole week and nobody has written anything');
        const share = pages.filter(one => one.n).length / pages.length;
        assert.ok(share > 0.2 && share < 0.55, `${Math.round(share * 100)} % of the pages carry a note`);
        notes.forEach(({ note }, i) => assert.ok(!i || note.w !== notes[i - 1].note.w, `${note.w} twice running`));
        const texts = notes.map(({ page: one, note }) => note.i ?? note.g ?? `${note.w} ${one.p[note.p].join()}`);
        assert.equal(new Set(texts).size, texts.length, 'the same note twice in one book');
        for (const one of pages) {
            assert.ok((one.n?.length ?? 0) <= 2 && (!one.n || one.p.length + (one.k ? 2 : 0) + one.n.length <= 9), 'a page written full');
            for (const key of ['p', 'w']) assert.equal(new Set(one.n?.map(note => note[key])).size, one.n?.length ?? 0, 'two notes in one place, or in one hand');
        }
        for (const { page: one, note } of notes) {
            const lines = renderNote(note, { page: one, pages });
            assert.ok(lines.length && (note.w === 'bello' || lines[0].text), `a note nobody can read: ${JSON.stringify(note)}`);
            assert.equal(lines.length, note.r ? 2 : 1);
            assert.ok(!note.r || note.r > note.at, 'answered before it was written');
        }
        // Gunter tells his story in order, and only to whoever has made him up
        const steps = notes.filter(({ note }) => note.g).map(({ note }) => note);
        assert.deepEqual(steps.map(note => note.g), steps.map((_, i) => i + 1));
        assert.equal(lived, steps.length > 5, `${steps.length} steps of Gunter's story`);
        assert.ok(lived || !notes.some(({ note }) => note.w === 'gunter'), 'Gunter writes to somebody who has never heard of him');
        steps.slice(1).forEach((note, i) => assert.ok(!margins.gunter[i].back || steps[i].r < note.at, 'the next step ahead of the answer to the last'));
        assert.equal(Math.max(0, ...pages.map(one => one.g ?? 0)), steps.length);
    }
    // His story goes on where it was when the pages it stands on have gone.
    const late = annotate(putPage([page(90, 0, { no: 1, g: margins.gunter.length, p: ['o:0'] })], page(90, 1)), { margins, lived: true });
    assert.equal(late.at(-1).g, margins.gunter.length);
    assert.ok(!late.some(one => one.n?.some(note => note.g)), 'it begins again');

    // After a quiet week somebody is bound to write - but on no evening twice.
    const silent = Array.from({ length: 6 }, (_, i) => page(80, i)).reduce((pages, next) => putPage(pages, next), []);
    assert.equal(annotate(silent, { margins }).filter(one => one.n).length, 1);
    assert.equal(annotate(silent, { margins, again: true }).filter(one => one.n).length, 0, 'the day was played anew, and somebody wrote again');

    // Where a story went on, Müller notes the page - once the day is played.
    const [[one, key], [two]] = told, week = [page(7, 0, { p: [[one, key]] }), page(7, 1, { p: [[two, 0]] })].reduce((pages, next) => putPage(pages, next), []);
    const origins = [{ d: 0, id: one, key }], led = annotate(week, { margins, origins, again: true });
    const own = led[0].n[0];
    assert.deepEqual([own.w, own.p, own.to], ['me', 0, 1]);
    const [line] = renderNote(own, { page: led[0], pages: led });
    assert.equal(line.no, 2);
    assert.ok(line.text.includes(dayName(1)) && line.text.includes('2') && !/[{}]/.test(line.text), line.text);
    assert.equal(annotate(led, { margins, origins, again: true })[0].n.length, 1, 'noted twice');
    assert.ok(!hasNews(led[0]), 'what he adds himself is no news');
    assert.deepEqual(renderNote(own, { page: led[0], pages: [led[0]] }), [], 'a note leads to a page that is gone');
    // The day goes another way: the note that led there goes with it, and what was written on its page.
    const again = putPage([led[0], { ...led[1], n: [{ w: 'egon', p: 0, at }], ear: 3, g: 4 }], page(7, 1));
    assert.deepEqual([again[0].n, again[1].n, again[1].ear, again[1].g], [[], undefined, 3, 4]);

    // News is what somebody wrote, or Müller answered, since the page lay open.
    assert.ok(hasNews({ n: [{ w: 'gabi', at: 5 }] }) && !hasNews({ rd: 5, n: [{ w: 'gabi', at: 5 }] }) && hasNews({ rd: 5, n: [{ w: 'gabi', at: 5, r: 6 }] }));
    assert.equal(newsAt([{ no: 1, n: [{ w: 'gabi', at: 5 }] }, { no: 2 }]), 1);
    assert.equal(newsAt([]) + newsAt(undefined), 0);
    // A version that has dropped a text shows nothing, not a hole.
    for (const note of [{ w: 'egon', p: 0 }, { w: 'egon', i: 'gone:0' }, { w: 'gunter', g: 99 }]) assert.deepEqual(renderNote(note, { page: { p: [['gone', 0]] }, pages: [] }), []);
    assert.equal(wordsOf(margins, { p: [] }, { w: 'egon', p: 3 }), undefined);
});
await ok('What two machines hold of the notes is one book, and reading them is kept', async () => {
    const { mergeBooks } = await import('../src/engine/diary_book.js');
    const base = { run: 1, d: 0, no: 1, at: 10 }, egon = { w: 'egon', p: 0, at: 11 }, gabi = { w: 'gabi', i: 'any_gabi:0', at: 12 };
    const mine = [{ ...base, n: [egon], rd: 20 }], theirs = [{ ...base, n: [{ ...egon, r: 13 }, gabi], rd: 15, g: 2 }];
    for (const [a, b] of [[mine, theirs], [theirs, mine]]) assert.deepEqual(mergeBooks(a, b), [{ ...base, n: [{ ...egon, r: 13 }, gabi], rd: 20, g: 2 }]);
    assert.deepEqual(mergeBooks(mine, [{ ...base, at: 30 }])[0].n, undefined, 'a note stands on a day that was played anew');

    resetState();
    await ensure('margins', 'coffee');
    const scene = DB.coffee.find(ev => ev.id === 'cof_kevin_learn_1'), fresh = (d) => ({ page: { d, e: 'WIN', h: null, t: {}, p: [[scene.id, 1]] } });
    const real = Math.random;
    try {
        state.archive.diary = []; state.week.active = false;
        state.archive.seenOptions = { [scene.id]: 1 << 0 };
        Math.random = () => 0;                               // everything that can be written is
        const evening = (run) => { state.runId = run; state.answers = { [scene.id]: [0, 1, 600] }; return engine.keepPage(fresh(2)); };
        evening(1); evening(2);
        const writers = () => state.archive.diary.flatMap(page => (page.n ?? []).map(note => note.w));
        assert.equal(writers().length, 1);
        assert.ok(!writers().includes('gunter'), 'Gunter without the scene he comes from');
        state.archive.seenOptions[scene.id] |= 1 << 1;
        evening(3);
        assert.equal(state.archive.diary[1].n[0].g, 1, 'the scene is lived, and Gunter says nothing');
        assert.ok(state.archive.diary.every((page, i, all) => !i || page.at > all[i - 1].at), 'three evenings in one millisecond are one');
        evening(3);
        assert.equal(writers().length, 2, 'the same evening twice, and somebody wrote again');
        await engine.openDiary();
        assert.equal(state.diaryAt, 2, 'the book does not open on what is new');
        engine.readPages([2]);
        assert.ok(state.archive.diary[1].rd >= state.archive.diary[2].at);
        await engine.openDiary();
        assert.equal(state.diaryAt, 1);
        engine.readPages([1, 2, 3]);
        assert.equal(state.archive.diary[2].rd, undefined, 'a page without a note is written to');
        await engine.openDiary();
        assert.equal(state.diaryAt, 3);
    } finally { Math.random = real; engine.closeDiary(); state.archive.diary = []; }
});
await ok('He notices who has been at his diary', async () => {
    resetState();
    await ensure('diary');
    const { factsOf } = await import('../src/engine/engine_diary.js');
    const facts = (...pages) => { state.archive.diary = pages; const { noted, notedFirst } = factsOf(state, 'WIN'); return [noted, notedFirst]; };
    const page = (at, ...n) => ({ at, p: [], n });
    try {
        assert.deepEqual(facts(), [null, false]);
        assert.deepEqual(facts(page(1, { w: 'egon', at: 2 }), page(2)), ['egon', true]);
        assert.deepEqual(facts(page(1, { w: 'egon', at: 2 }), page(2), page(3)), [null, false], 'he notices days later');
        assert.deepEqual(facts(page(1, { w: 'egon', at: 2 }), page(2, { w: 'gabi', at: 3 }), page(3)), ['gabi', false]);
        assert.deepEqual(facts(page(1, { w: 'me', at: 2 }), page(2)), [null, false], 'his own hand is no surprise');
    } finally { state.archive.diary = []; }
    // each of the hands has a line, and the first time always gets one
    const post = DB.diary.postscript.filter(one => one.id.startsWith('post_noted_'));
    for (const noted of ['egon', 'elster', 'chef', 'kevin', 'chantal', 'markus', 'gabi', 'gunter', 'bello']) assert.equal(post.filter(one => one.when({ survived: true, noted })).length, 1, noted);
    assert.ok(post.find(one => one.when({ survived: true, noted: 'egon', notedFirst: true }) && one.rank >= 3));
    // and is drawn as somebody's
    const entry = readFileSync(new URL('../src/components/diary/DiaryEntry.svelte', import.meta.url), 'utf-8');
    // A postscript finds its page only in a book, and a note stays yellow until the book says it was open.
    const view = readFileSync(new URL('../src/components/diary/DiaryBook.svelte', import.meta.url), 'utf-8');
    for (const wire of ['unfold(page, pages)', 'onpage={goTo}', 'engine.readPages(nos)']) assert.ok(view.includes(wire), `the book has lost ${wire}`);
    for (const who of ['egon', 'elster', 'chef', 'kevin', 'chantal', 'markus', 'gabi', 'gunter', 'bello', 'me']) assert.ok(entry.includes(`[data-who='${who}']`), `${who} writes in Müller's hand`);
});
await ok('Every paper there is can be glued in, and what cannot stays handwriting', async () => {
    await ensure('diary', 'scraps', 'server', 'calls', 'lunch', 'coffee', 'phone');
    const { sheetOf, renderSheet } = await import('../src/engine/diary_page.js');
    const { LOGS } = await import('../src/engine/diary_sheets.js');
    const { DOODLES } = await import('../src/components/diary/doodles.js');
    const { DOODLE_NAMES, DOODLE_MOTIFS, DOODLE_OF } = await import('../src/engine/diary_page.js');
    const { MOTIFS } = await import('../src/engine/motifs.js');
    for (const [kind, pool] of [['letter', DB.scraps.letters], ['tel', DB.scraps.phone]]) for (const [id, it] of Object.entries(pool)) for (const key of it.on) {
        assert.equal(sheetOf(id, key), kind, `${id}: another paper covers it`);
        const sheet = renderSheet({ kind, id, key, minute: 615 }, 'Text.');
        assert.ok(Object.values(sheet).every(Boolean), `${id}: ${JSON.stringify(sheet)}`);
    }
    for (const [id, keys] of Object.entries(LOGS)) for (const key of Object.keys(keys)) {
        const lines = renderSheet({ kind: 'log', id, key, minute: 600 }, renderRecipe({ ref: { i: id, path: key === 'fail' ? ['fail', 'd', 1] : ['opts', Number(key), 'd', 1] } })).lines;
        // the time server's does so on purpose: its entry is about that
        assert.equal(lines.every((line, i) => !i || line.time >= lines[i - 1].time), id !== 'srv_ntp_1', `${id}: the printout runs backwards`);
    }
    // the prose changed since: the entry is written, not printed
    const [id] = Object.keys(LOGS), [key] = Object.keys(LOGS[id]);
    assert.equal(renderSheet({ kind: 'log', id, key, minute: 600 }, 'One. Two. Three. Four. Five. Six. Seven. Eight. Nine.'), null);
    for (const [end, slips] of Object.entries(DB.scraps.slips)) for (const { id } of slips) assert.ok(renderSheet({ kind: end, id }).rows.length, `${end}/${id}`);
    assert.equal(renderSheet({ kind: 'PARTY', id: 'gone' }), null);
    // and a paper lies on its own entry, wherever the frame has moved it
    const entry = unfold({ d: 0, e: 'WIN', p: ['opening_x:0', ['a', 0], ['b', 0]], k: ['napkin', 2, 700] });
    assert.deepEqual(entry.paragraphs.map(p => p.sheet?.id), [undefined, 'b']);

    // the drawings: one for every name, and every subject is one a scene has
    assert.deepEqual(DOODLE_NAMES.filter(name => !DOODLES[name]), [], 'a drawing nobody has drawn');
    assert.deepEqual(Object.keys(DOODLES).filter(name => !DOODLE_NAMES.includes(name)), ['cat'], 'a drawing on no page');
    const subjects = new Set(Object.values(MOTIFS));
    assert.deepEqual(DOODLE_MOTIFS.filter(motif => !subjects.has(motif)), [], 'a subject no scene has');
    assert.ok(Object.keys(MOTIFS).filter(DOODLE_OF).length > Object.keys(MOTIFS).length / 2, 'most scenes leave no drawing');
});
await ok('A page carries one larger paper at most, and some evenings none', async () => {
    await ensure('diary', 'scraps', 'coffee');
    const { sheetOf } = await import('../src/engine/diary_page.js');
    resetState(); engine.startWeek('normal');
    const papers = ['letters', 'phone'].flatMap(p => Object.entries(DB.scraps[p]).slice(0, 4).map(([id, it]) => [id, it.on[0]]));
    const others = DB.coffee.filter(ev => ev.opts?.[0]?.d && !DB.scraps.letters[ev.id]).slice(0, 5).map(ev => [ev.id, 0]);
    const seen = { sheet: 0, bare: 0, note: 0, drawing: 0, ring: 0 };
    state.coffeeConsumed = 5;
    for (let i = 0; i < 300; i++) {
        localStorage.removeItem(KEYS.diaryRecent);
        const picks = [papers[i % papers.length], papers[(i * 3 + 1) % papers.length], ...others];
        state.answers = Object.fromEntries(picks.map(([id, key], n) => [id, [state.week.dayIndex, key, 500 + n * 60]]));
        const entry = buildDiary(state, 'WIN'), { page } = entry;
        const glued = entry.paragraphs.filter(p => p.sheet);
        assert.ok(glued.length <= 1);
        if (page.k) {
            assert.ok(glued.length, `${page.k} lies on no paragraph`);
            assert.equal(sheetOf(...page.p[page.k[1]]), page.k[0], 'the paper lies on another scene\'s entry');
        }
        if (page.x) assert.ok(page.x.every(([id]) => !page.p.some(line => line[0] === id)), 'the note repeats what the page tells');
        assert.ok(!(page.x && page.k?.[0] === 'letter'), 'a letter and the note on one page');
        seen[page.k ? 'sheet' : 'bare']++; if (page.x) seen.note++; if (page.z) seen.drawing++; if (page.r) seen.ring++;
    }
    assert.ok(seen.bare > 45, `papers everywhere: ${JSON.stringify(seen)}`);
    assert.ok(Object.values(seen).every(n => n > 15), JSON.stringify(seen));
    // small enough to be kept for years
    const size = JSON.stringify({ ...buildDiary(state, 'WIN').page, at: Date.now(), no: 100, run: Date.now(), wk: 20 }).length;
    assert.ok(size < 600, `${size} characters a page`);
});
await ok('The book opens where it is asked to, and leaves with the day', async () => {
    resetState();
    const ways = { openDiary: engine.openDiary, playAudio() {}, showOverlay: engine.showOverlay, state };
    state.archive.diary = [];
    await book.openDiary.call(ways);
    assert.equal(state.diaryOpen, false, 'an empty book opens');
    state.archive.diary = [{ no: 4, at: 1, d: 0, e: 'WIN', p: [] }, { no: 7, at: 2, d: 1, e: 'WIN', p: [] }];
    for (const [at, no] of [[undefined, 7], ['contents', 0], [4, 4]]) {
        await book.openDiary.call(ways, at);
        assert.deepEqual([state.diaryOpen, state.diaryAt, openOverlays.has('diary-modal')], [true, no, true]);
        assert.ok(engine.windowOverTerminal(), 'a mail drops onto the book');
        engine.closeDayWindows();
        assert.deepEqual([state.diaryOpen, openOverlays.has('diary-modal')], [false, false], 'the book stays open over the next morning');
    }
    state.archive.diary = [];
});
await ok('The same page, told in both languages', async () => {
    // The proof the whole rebuild exists for: recorded ONCE, told twice. All
    // lines of the stock differ between the trees (measured), so a paragraph that
    // came out the same would be one that did not follow the switch.
    resetState();
    await ensure('diary');
    engine.startWeek('normal');
    state.week.dayIndex = 3;
    state.tickets = 3; state.coffeeConsumed = 2; state.rageWarningReceived = true;
    const entry = buildDiary(state, 'WIN');

    const narrate = async (lang) => {
        await useLanguage(lang);
        await loadCore(lang);
        await ensure('diary');
        return renderDiary(entry).paragraphs.map(p => p.text);
    };
    const de = await narrate('de');
    const en = await narrate('en');
    await useLanguage(LANG); await loadCore(LANG); await ensure('diary');   // back to LANG

    assert.ok(de.length >= 3, 'too few paragraphs for the probe');
    assert.equal(de.length, en.length, 'the page loses paragraphs on the switch');
    for (let i = 0; i < de.length; i++) {
        assert.ok(de[i].length && en[i].length, `paragraph ${i} comes out empty`);
        assert.notEqual(de[i], en[i], `paragraph ${i} does not follow the switch: ${de[i]}`);
        assert.ok(!/\{\w+\}/.test(en[i]), en[i]);
    }
});
await ok('Diary: a week run delivers paragraphs with no open placeholders', async () => {
    resetState();
    await ensure('diary');
    engine.startWeek('hard');
    state.week.dayIndex = 2;
    state.tickets = 4; state.rageWarningReceived = true;
    const diaryPage = renderDiary(buildDiary(state, 'WIN'));
    assert.ok(diaryPage.paragraphs.length >= 3);
    for (const p of diaryPage.paragraphs) assert.ok(!/\{\w+\}/.test(p.text), p.text);
});
await ok('Sleep line: the level picks the register, from night 3 on the worn one', () => {
    resetState();
    engine.startWeek('hard');
    state.week.dayIndex = 1; state.time = 16 * 60 + 30; state.ticketWarning = true;
    engine.checkEndConditions();
    // The draw is recorded, not its result (6.1) - so what is checked is the path,
    // and that it points at the right list.
    const freshPath = state.pendingEnd.night.sleep.ref.path;
    assert.deepEqual(freshPath.slice(0, 3), ['week_sleep', 'hard', 'fresh']);
    assert.ok(DB.special.week_sleep.hard.fresh[freshPath[3]], 'the path leads nowhere');

    state.pendingEnd = null;
    state.week.dayIndex = 4; state.morningMoodShown = true;
    engine.checkEndConditions();
    const wornPath = state.pendingEnd.night.sleep.ref.path;
    assert.deepEqual(wornPath.slice(0, 3), ['week_sleep', 'hard', 'worn']);
    assert.ok(DB.special.week_sleep.hard.worn[wornPath[3]], 'the path leads nowhere');
    // And it resolves in the running language instead of standing there as a path.
    assert.equal(renderRecipe(state.pendingEnd.night.sleep),
                 DB.special.week_sleep.hard.worn[wornPath[3]]);
    state.pendingEnd = null;
});
await ok('Achievements: all three can be graded, none is tied to one condition', () => {
    // a clean run, the queue empty -> all three
    resetState();
    engine.startWeek('hard');
    state.tickets = 0;
    engine.recordWeekResult('survived', 5);
    assert.deepEqual(calls.achs, ['ach_week', 'ach_week_iron', 'ach_week_clean']);

    // The same on the easiest tier: identical yield, only the grade differs
    // (difficultyTier inside unlockAchievement).
    resetState();
    engine.startWeek('easy');
    state.tickets = 0;
    engine.recordWeekResult('survived', 5);
    assert.deepEqual(calls.achs, ['ach_week', 'ach_week_iron', 'ach_week_clean'],
        'no achievement may be tied to one level');

    // Valve pulled and tickets left open -> only the base achievement
    resetState();
    engine.startWeek('normal');
    state.rageWarningReceived = true;
    state.tickets = 3;
    engine.recordWeekResult('survived', 5);
    assert.deepEqual(calls.achs, ['ach_week']);

    resetState();
    engine.startWeek('easy');
    engine.recordWeekResult('rage', 2);                         // a failure
    assert.deepEqual(calls.achs, []);
});
await ok('"Survived" counts only a Friday that was actually reached', () => {
    for (const [ausgang, tage] of [['rage', 3], ['fired', 4]]) {
        resetState();
        engine.startWeek('normal');
        engine.recordWeekResult(ausgang, tage);
        assert.equal(state.archive.stats.weeksSurvived ?? 0, 0, `${ausgang} counted as survived`);
        assert.equal(state.archive.stats.weeksSurvived_normal ?? 0, 0);
    }
    resetState();
    engine.startWeek('normal');
    engine.recordWeekResult('survived', 5);
    assert.equal(state.archive.stats.weeksSurvived, 1);
});
await ok('The three week achievements are in the stock for the archive', () => {
    for (const id of ['ach_week', 'ach_week_iron', 'ach_week_clean']) {
        assert.ok(DB.achievements.some(a => a.id === id), id);
    }
});

// ---------------------------------------------------- play-test findings
console.log('Play-test findings:');
await ok('On a night, the result button does not say GAME OVER', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 2;
    state.time = 16 * 60 + 30;
    state.ticketWarning = true;
    engine.checkEndConditions();
    assert.equal(state.pendingEnd.isNight, true);

    // The branch that labels the button (engine_events.resolveTerminal):
    // isNight has to come BEFORE the failure branch. Anchored on the KEY, not
    // on the caption - the caption moved into the dictionary in 6.0 and the
    // English one does not say GAME OVER in German.
    //
    // Searched for the ASSIGNMENT, not for the key: since the identity travels
    // instead of the word, the same key also stands in an `i18n-uses`
    // registration further up, and the search found the comment.
    const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    const iNight = src.indexOf('this.state.pendingEnd.isNight');
    const iOver  = src.indexOf("btnKey = 'terminal.btn.gameOver'");
    assert.ok(iNight > 0 && iOver > 0 && iNight < iOver, 'the isNight branch is missing or comes too late');

    // The window as well: the night carries no isWin, and "Monday done" stood
    // there in red, as a lost day does.
    const shown = readFileSync(new URL('../src/components/EndScreen.svelte', import.meta.url), 'utf-8');
    assert.match(shown, /: modal\.isWin \|\| modal\.isNight \? 'win'/);
});
await ok('The night delivers whole numbers (no 25.08 % in the header)', () => {
    // The case from play testing: rested, night 2 (wear 10 pp), rAl = 0.62
    // -> 66 - 40.92 = 25.08 used to sit raw in the header.
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 2;
    state.al = 66; state.cr = 38; state.fl = 55; state.tickets = 6;
    engine.advanceWeekNight();
    for (const [name, v] of [['al', state.al], ['cr', state.cr], ['fl', state.fl]]) {
        assert.equal(v, Math.round(v), `${name} is not a whole number: ${v}`);
    }
    assert.equal(state.al, 25);                                 // rounded from 25.08
});
await ok('The night screen and the state show exactly the same values', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 3;
    state.al = 71; state.cr = 43; state.tickets = 5;
    state.time = 16 * 60 + 30; state.ticketWarning = true;
    engine.checkEndConditions();
    const shown = state.pendingEnd.night;
    engine.finishGame();
    engine.continueWeekNight();

    // Check against the checkpoint, not the live state: continueWeekNight()
    // plays the morning right afterwards and its mood shifts the values at
    // random. saveWeek() writes the state before that - exactly what the
    // screen promised.
    const stand = engine.loadWeek().day;
    assert.equal(stand.al, shown.alAfter);
    assert.equal(stand.cr, shown.crAfter);
    assert.equal(stand.tickets, shown.ticketsAfter);
});

// --------------------------------------------- the working-week default
console.log('Defaults:');
await ok('defaultWeekDiff skips the condition picker', () => {
    resetState();
    state.defaultWeekDiff = 'hard';
    engine.startWeekSelect();
    assert.ok(!calls.overlays.includes('week-modal'), 'the picker should have been skipped');
    assert.equal(state.week.active, true);
    assert.equal(state.week.level, 'hard');
    assert.equal(state.tickets, 2);                             // the starting condition of in-need-of-leave
    state.defaultWeekDiff = 'ask';
});
await ok('"ask" and an unknown value still show the picker', () => {
    for (const variantKey of ['ask', 'nonsense']) {
        resetState();
        state.defaultWeekDiff = variantKey;
        engine.startWeekSelect();
        assert.ok(calls.overlays.includes('week-modal'), `the picker is missing for "${variantKey}"`);
        assert.equal(state.week.active, false);
    }
    state.defaultWeekDiff = 'ask';
});
await ok('The day slot is untouched by the week default', () => {
    resetState();
    state.time = 11 * 60; state.tickets = 3;
    engine.saveDay();
    state.defaultWeekDiff = 'easy';
    engine.startWeekSelect();
    assert.equal(state.week.level, 'easy');
    assert.ok(engine.loadDay(), 'the day save was destroyed');
    state.defaultWeekDiff = 'ask';
});

// ------------------------------------------------- how the archive counts
console.log('Archive counters:');
await ok('Week days do NOT count towards the day counters', () => {
    resetState();
    engine.startWeek('normal');
    engine.recordDayResult('survived');
    engine.recordDayResult('survived');
    assert.equal(state.archive.stats.daysSurvived ?? 0, 0, 'daysSurvived verunreinigt');
    assert.equal(state.archive.stats.survived_week_normal, 2, 'week days are missing from their own namespace');
    assert.equal(state.archive.stats.streak ?? 0, 0, 'the day streak stays untouched by week mode');

    engine.endWeek();
    engine.recordDayResult('survived');
    assert.equal(state.archive.stats.daysSurvived, 1);
    assert.equal(state.archive.stats.survived_normal, 1);
});
await ok('In week mode rage and dismissal do not land on the day counters', () => {
    resetState();
    engine.startWeek('hard');
    engine.recordDayResult('rage');
    engine.recordDayResult('fired');
    assert.equal(state.archive.stats.daysRageQuit ?? 0, 0);
    assert.equal(state.archive.stats.daysFired ?? 0, 0);
});
await ok('startWeek counts started weeks per level (the basis of the archive bars)', () => {
    resetState();
    engine.startWeek('easy');
    engine.endWeek();
    engine.startWeek('easy');
    assert.equal(state.archive.stats.weeksStarted, 2);
    assert.equal(state.archive.stats.weeksStarted_easy, 2);
    engine.recordWeekResult('survived', 5);
    assert.equal(state.archive.stats.weeksSurvived_easy, 1);   // a rate of 1 in 2
});
await ok('The end screen marks a week ending through the end object', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 5;
    state.time = 16 * 60 + 30;
    state.meetingDone = true;
    engine.checkEndConditions();
    engine.finishGame();
    assert.equal(calls.end.isWeek, true, 'isWeek is missing - the header showed the wrong counter');
    assert.equal(state.week.active, false);                     // endWeek ran before it
});

// ------------------------------------------------------- the Steam mapping
console.log('Steam presence:');
await ok('The presence travels as an identity, not as a sentence', async () => {
    // A finished sentence would come out of Steam through %statustext% verbatim
    // and show EVERY friend the player's language. An identity is resolved by
    // Steam in the language of whoever is looking - and no checker in here would
    // notice the difference, because both "work".
    const { PRESENCE_TOKEN } = await import('../src/engine/presence.js');
    const { platform } = await import('../src/platform.js');
    // core.updatePresence, not engine.updatePresence: the scaffolding above
    // replaces it with a stub, and that would only be checking itself.
    const { core } = await import('../src/engine/engine_core.js');

    const sent = [];
    const realPresence = platform.presence;
    platform.presence = (token) => sent.push(token);

    core.updatePresence('coffee');
    core.updatePresence('gibtesnicht');
    platform.presence = realPresence;

    assert.deepEqual(sent, [PRESENCE_TOKEN + 'coffee', PRESENCE_TOKEN + 'fallback']);
    for (const token of sent) {
        assert.ok(token.startsWith('#'), `not a Steam identity: ${token}`);
        assert.ok(!/\s/.test(token), `looks like a sentence: ${token}`);
    }
});

console.log('Steam statistics:');
await ok('No week day is reported as a day run', () => {
    const src = readFileSync(new URL('../src/platform_steam.js', import.meta.url), 'utf-8');
    const block = src.slice(src.indexOf('const STAT_NAMES'), src.indexOf('};', src.indexOf('const STAT_NAMES')));
    // daysStarted counts career days including week days, so it must no
    // longer feed the day statistic.
    assert.ok(!/\bdaysStarted\s*:/.test(block), 'daysStarted must not be reported');
    for (const key of ['started_easy', 'started_normal', 'started_hard',
                       'daysSurvived', 'daysRageQuit', 'daysFired',
                       'weeksStarted', 'weeksSurvived', 'weeksRageQuit', 'weeksFired']) {
        assert.ok(block.includes(key + ':'), `${key} is missing from STAT_NAMES`);
    }
});
await ok('A week run produces week counters only', () => {
    resetState();
    engine.startWeek('normal');                                  // weeksStarted(_normal)
    engine.recordDayResult('survived');
    engine.recordWeekResult('survived', 5);
    const st = state.archive.stats;
    for (const dayKey of ['daysSurvived', 'daysRageQuit', 'daysFired',
                            'started_easy', 'started_normal', 'started_hard']) {
        assert.ok(!(st[dayKey] > 0), `${dayKey} was raised in week mode`);
    }
    assert.equal(st.weeksStarted, 1);
    assert.equal(st.weeksSurvived, 1);
});
await ok('The query in main.cjs fetches all eight names', () => {
    const src = readFileSync(new URL('../electron/main.cjs', import.meta.url), 'utf-8');
    for (const n of ['stat_started', 'stat_survived', 'stat_ragequit', 'stat_fired',
                     'stat_weeks_started', 'stat_weeks_survived', 'stat_weeks_ragequit', 'stat_weeks_fired']) {
        assert.ok(src.includes(`'${n}'`), `${n} is missing from the Steam query`);
    }
    assert.ok(src.includes('count=${names.length}'), 'count has to grow with it');
});

// ------------------------------------------------- the way back to the menu
console.log('Main menu:');
await ok('returnToMenu saves the running week before going back', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 3;
    state.tickets = 4; state.morningMoodShown = true; state.time = 11 * 60;

    engine.returnToMenu();
    assert.equal(calls.reloaded, true, 'returning has to rebuild the interface');

    const slot = engine.loadWeek();
    assert.ok(slot, 'the week run was not saved');
    assert.equal(slot.week.dayIndex, 3);
    assert.equal(slot.day.tickets, 4);
});
await ok('In day mode the state lands in the day slot', () => {
    resetState();
    state.time = 12 * 60 + 30; state.tickets = 2; state.morningMoodShown = true;
    engine.returnToMenu();
    const slot = engine.loadDay();
    assert.ok(slot, 'the day run was not saved');
    assert.equal(slot.tickets, 2);
    assert.equal(engine.loadWeek(), null);
});
await ok('An open event prevents saving - as it does for the resume dialog', () => {
    resetState();
    engine.startWeek('easy');
    state.activeEvent = true;
    engine.returnToMenu();
    assert.equal(engine.loadWeek(), null, 'nothing may be saved in the middle of an event');
});

// ------------------------------------------- jumps in time (play-test)
console.log('Long events:');
await ok('The lunch break has a window: 12:30 yes, 15:50 no longer', () => {
    resetState();
    state.time = 12 * 60 + 20;
    engine.resolveTerminal({ m: 10, r: 'x' }, 'coffee');
    assert.equal(state.lunchDone, true);
    assert.equal(calls.termResult?.action, 'triggerLunch', 'inside the window the break has to come');

    // A boss fight can cost four hours: 11:50 -> 15:50
    resetState();
    state.time = 11 * 60 + 50;
    engine.resolveTerminal({ m: 240, r: 'x' }, 'server');
    assert.equal(state.lunchDone, true, 'the break is over all the same');
    assert.notEqual(calls.termResult?.action, 'triggerLunch',
        'at 15:50 no lunch break may be offered any more');
});
await ok('The Friday finale is not overtaken by the clock', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 5;
    state.meetingDone = false;
    state.time = 16 * 60 + 40;                                  // already past clocking-off time
    state.ticketWarning = true;

    engine.checkEndConditions();
    assert.equal(state.pendingEnd, null, 'the week must not end without the meeting');

    state.meetingDone = true;
    engine.checkEndConditions();
    assert.deepEqual(state.pendingEnd?.title, { k: 'end.weekTitle' });
});
await ok('Mon-Thu is untouched by the meeting guard', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 3;
    state.meetingDone = false;
    state.time = 16 * 60 + 40;
    state.ticketWarning = true;
    engine.checkEndConditions();
    assert.equal(state.pendingEnd?.isNight, true);
});

// --------------------------------------------- edge cases (acceptance)
console.log('Edge cases:');
await ok('The intranet keeps no prose in the state', async () => {
    // The rule this rests on: buildIntranet decides WHAT the pages are about
    // and writes down indices and keys; intranet_pages.js looks the words up
    // through tree() while they are drawn. Prose in the state means a page
    // that cannot follow a language switch - which is exactly how three
    // hundred lines of it came to stand still.
    resetState();
    await ensure('intranet', 'portal');
    state.time = 15 * 60;
    state.answers = { boss_fire: [0, 1, 600], call_kevin_button_1: [0, 'res_panic', 700] };
    engine.buildIntranet();

    const walk = (value, path) => {
        if (typeof value === 'string') {
            // Ids, keys and numbers-as-text are identities and stay short.
            assert.ok(value.length <= 24, `intranetData.${path} holds prose: "${value.slice(0, 40)}…"`);
        } else if (Array.isArray(value)) {
            value.forEach((v, i) => walk(v, `${path}[${i}]`));
        } else if (value && typeof value === 'object') {
            for (const [k, v] of Object.entries(value)) walk(v, `${path}.${k}`);
        }
    };
    walk(state.intranetData, '');

    // the employee of the month has their company photograph; of Müller there
    // is none, and his text says so
    const month = (employee) => { state.intranetData.employee = employee; return intranetPages().employee; };
    const kept = state.intranetData.employee;
    for (const name of Object.keys(DB.intranet.employee ?? {}).filter(n => DB.chars.some(c => c.name === n)))
        assert.equal(month({ kind: 'best', name })?.img, DB.chars.find(c => c.name === name).img, `no photograph of ${name}`);
    assert.ok(month({ kind: 'best', name: DB.chars[0].name }).img, 'nobody was photographed at all');
    assert.ok(!month({ kind: 'self' })?.img, 'there is a photograph of Müller after all');
    state.intranetData.employee = kept;

    // ...and the pages still come out whole on the other side.
    const drawn = intranetPages();
    assert.ok(drawn?.hr?.page && drawn?.dashboard?.page, 'the pages no longer compose');
    assert.equal(drawn.feed.length, 3 + 5, 'the feed has not the three stories and the five posts of the day');
    assert.equal(drawn.news.length, 2, 'the house does not write about the two scenes played');
    assert.ok(drawn.hr.notes.length, 'the personnel file has no lines at all');
});

await ok('No intranet component reads the state directly', () => {
    // The durable half: a page added later cannot bring the fault back,
    // because reading intranetData in a component is what caused it.
    const dir = new URL('../src/components/intranet/', import.meta.url);
    let checked = 0;
    for (const file of readdirSync(dir)) {
        if (!file.endsWith('.svelte')) continue;
        checked++;
        const src = readFileSync(new URL(file, dir), 'utf-8');
        assert.ok(!/intranetData/.test(src),
                  `${file} reads intranetData - the words belong in tree(), not in the state`);
    }
    assert.ok(checked >= 7, 'the intranet folder was not read at all');
});

await ok('An open mail follows a language switch', async () => {
    // state.email held a raw reference into the tree it was drawn from, and
    // EmailView reads sender, subject, body and every reply straight off it.
    resetState();
    await ensure('emails');
    const first = (DB.emails ?? [])[0];
    assert.ok(first?.id, 'no mail in the tree - this check has no subject');

    state.isEmailOpen = true;
    // A stale copy standing in for "the letter as it was drawn in the other
    // language": same id, different words.
    state.email = { ...first, subj: 'STALE', body: 'STALE' };
    engine.relocaliseMail();
    assert.notEqual(state.email.subj, 'STALE', 'the subject stayed in the old language');
    assert.equal(state.email.id, first.id, 'the mail was swapped for a different one');

    // With no mail open it must not touch anything.
    resetState();
    state.isEmailOpen = false;
    state.email = { id: first.id, subj: 'STALE' };
    engine.relocaliseMail();
    assert.equal(state.email.subj, 'STALE', 'a closed mail was repainted');
});

await ok('An answered mail shows its outcome, and moves on only when closed', async () => {
    // Until 7.1 the window closed on the click and the outcome went to the
    // log alone, which a phone keeps folded away: the bars moved and nobody
    // read why. The window now stays with the outcome on it, and everything
    // that used to follow the answer at once waits for closeEmail().
    resetState();
    await ensure('emails');
    const realFinish = engine.finishGame;
    let finished = 0;
    engine.finishGame = () => { finished++; };
    try {
        await engine.triggerEmail('mail_cake_1');
        assert.equal(state.isEmailOpen, true, 'the mail did not open - this check has no subject');
        const opt = state.email.opts.find(o => o.nextEmail && !o.ignoreEmail);
        assert.ok(opt, 'mail_cake_1 lost the reply with a follow-up - pick another subject');

        // Room on both bars: at a floor the bar stays put while the pill says
        // -5, which is what the terminal's result does too (finalA).
        state.al = 50; state.cr = 20;
        const crBefore = state.cr, alBefore = state.al;
        state.pendingEnd = { isWin: false, cause: 'probe' };   // as if the answer had ended the day
        engine.resolveEmail(opt);

        const out = state.emailOutcome;
        assert.equal(state.isEmailOpen, true, 'the window closed on the answer - the outcome is unread');
        assert.ok(engine.isOverlayOpen('email-modal'), 'the overlay went with the answer');
        assert.equal(out?.index, state.email.opts.indexOf(opt), 'the outcome does not say which reply was sent');
        assert.equal(out.expired, false);
        // The pills show what the bars moved, not what the data says.
        assert.equal(out.b, state.cr - crBefore, 'the radar pill disagrees with the bar');
        assert.equal(out.a, state.al - alBefore, 'the aggro pill disagrees with the bar');
        assert.equal(out.next, opt.nextEmail);
        assert.equal(state.emailChainTimer, null, 'the follow-up was queued before the outcome was read');
        assert.equal(finished, 0, 'the day ended over the unread outcome');

        // A second press on the same letter answers nothing twice.
        const crAnswered = state.cr;
        engine.resolveEmail(opt);
        assert.equal(state.cr, crAnswered, 'an answered mail was answered again');

        engine.closeEmail();
        assert.equal(state.isEmailOpen, false, 'closeEmail left the window open');
        assert.equal(state.emailOutcome, null, 'the outcome outlived its window');
        assert.ok(!engine.isOverlayOpen('email-modal'), 'the overlay stayed');
        assert.notEqual(state.emailChainTimer, null, 'the follow-up was lost on the way');
        assert.equal(finished, 1, 'the ending the answer caused never came');
        engine.clearDayTimers();

        // A letter left to run out shows its penalty and closes by itself.
        resetState();
        await engine.triggerEmail('mail_cake_1');
        const crIdle = state.cr;
        engine.resolveEmail(null, true);
        assert.equal(state.emailOutcome?.expired, true, 'the expired letter shows no outcome');
        assert.equal(state.emailOutcome.index, -1);
        assert.equal(state.emailOutcome.b, state.cr - crIdle, 'the penalty pill disagrees with the bar');
        assert.notEqual(state.emailTimer, null, 'the expired letter waits for a press nobody is there to give');
        clearTimeout(state.emailTimer);
        engine.closeEmail(true);
        assert.equal(state.isEmailOpen, false);
        assert.notEqual(state.emailCooldownTimer, null, 'no cooldown after a letter without a follow-up');
        engine.clearDayTimers();
    } finally {
        engine.finishGame = realFinish;
        engine.clearDayTimers();
        state.pendingEnd = null;
    }

    // A warning the answer earns waits for the window. Shown at once it
    // opened BEHIND the mail, and its voice read the warning out over an
    // outcome the player was still reading.
    resetState();
    await engine.triggerEmail('mail_cake_1');
    const risky = state.email.opts.find(o => (o.b ?? 0) > 0);
    assert.ok(risky, 'mail_cake_1 has no reply that raises the radar - pick another subject');
    state.cr = 99;
    engine.resolveEmail(risky);
    engine.checkEndConditions();   // what the answer's updateUI() runs in the game - a no-op on this bench
    assert.equal(state.chefWarningReceived, false, 'the warning opened behind the unread outcome');
    assert.ok(state.cr >= 100, 'the radar did not overflow - this check has no subject');
    engine.closeEmail();
    assert.equal(state.chefWarningReceived, true, 'closing the mail never showed the warning the answer earned');
    assert.equal(state.modal?.open, true, 'the warning was booked but not shown');
    engine.dismissModal?.();
    engine.clearDayTimers();

    // Every path that shuts the window takes the outcome with it - the
    // emergency, the end of the day and the gala force it shut on their own.
    // Left behind, it would stand on a closed mail for the rest of the day.
    for (const f of ['engine_events.js', 'engine_core.js']) {
        const code = readFileSync(new URL(`../src/engine/${f}`, import.meta.url), 'utf-8');
        const closes = code.match(/this\.state\.isEmailOpen = false;\n\s*(.*)/g) ?? [];
        assert.ok(closes.length > 0, `${f} no longer closes a mail - update this check`);
        for (const c of closes) {
            assert.match(c, /this\.state\.emailOutcome = null;$/,
                `${f} closes a mail and leaves its outcome behind`);
        }
    }

    // A save taken while it stood open restores neither the flag nor the
    // outcome: no window comes back, and the flag alone would stop every mail.
    resetState();
    engine.applyRestoredDay({ isEmailOpen: true, emailOutcome: { index: 0 } });
    assert.equal(state.isEmailOpen, false, 'a restored day came back with a mail open and no window');
    assert.equal(state.emailOutcome, null);

    // The window and the keys. The outcome replaces #email-actions, which is
    // where the number keys look, and its button is the confirm key's - ahead
    // of the modals, because a mail can drop onto a notice that is still open
    // and stands above it.
    const view = readFileSync(new URL('../src/components/EmailView.svelte', import.meta.url), 'utf-8');
    const start = view.indexOf('{#if outcome}\n');
    const replies = view.indexOf('{:else}\n    <!-- Keeps the id');
    assert.ok(start > -1 && replies > start, 'the answered state is gone from EmailView');
    assert.ok(view.indexOf('<div id="email-actions"') > replies, 'the replies stand beside the outcome, not instead of it');
    const answered = view.slice(start, replies);
    assert.match(answered, /data-continue[\s\S]{0,120}?onclick=\{\(\) => engine\.closeEmail\(\)\}/,
        'the outcome has no continue button');
    assert.ok(!answered.includes('id="email-actions"'), 'the number keys would press the outcome');
    assert.match(answered, /<ResultPills /, 'the outcome shows no values');

    const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const confirm = keys.indexOf("document.querySelector('#email-modal button[data-continue]')");
    assert.ok(confirm > -1, 'the confirm key does not close an answered mail');
    assert.ok(confirm < keys.indexOf('// B: modals'), 'the confirm key presses a warning through the mail');
    assert.match(keys, /if \(isVisible\('email-modal'\) && engine\.state\.emailOutcome\) \{ engine\.closeEmail\(\); return; \}\s*if \(engine\.STARTUP_OVERLAYS\.includes\(engine\.topmostDialog\(\)\?\.id\)/,
        'Escape does not close an answered mail, or the unanswered one closes too');
});

await ok('Toast and item dialog carry identities, not words', () => {
    // The toast: both fields are recipes now, like the log line written four
    // lines above them in the same function. Asserted on the source because
    // this harness stubs unlockAchievement away.
    const coreSrc = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    assert.ok(/showToast\(\{ title: titleRef, desc: toastDesc/.test(coreSrc),
              'the toast is handed finished words again');
    assert.ok(/let toastDesc = \{ ref:/.test(coreSrc),
              'the toast description is not a recipe');
    assert.ok(/toastDesc = \{ k: 'achievement.upgradedTo'/.test(coreSrc),
              'the upgrade toast is not a recipe');
    const toastSrc = readFileSync(new URL('../src/components/AchievementToasts.svelte', import.meta.url), 'utf-8');
    assert.ok(/renderRecipe\(toast\.desc\)/.test(toastSrc),
              'the toast component does not render its recipe');
    assert.ok(/renderRecipe\(title\)/.test(toastSrc),
              'the toast title is not rendered as a recipe');

    // The item dialog was painted into the page by hand until 8.0, which froze
    // it in the language it opened in. It is a component now and reads the
    // tree where it stands: nothing in the engine writes its words.
    const invSrc = readFileSync(new URL('../src/engine/engine_inventory.js', import.meta.url), 'utf-8');
    const shell = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    assert.ok(!/innerText|innerHTML|getElementById\('item-/.test(invSrc), 'the engine paints the item dialog again');
    assert.match(readFileSync(new URL('../src/components/ItemConfirm.svelte', import.meta.url), 'utf-8'), /tree\(\)\.items\[state\.pendingItem\]/);
    // Scoped to the handler's own body rather than to a character count: the
    // old bound was 400 characters from the call, and a comment added inside
    // the handler pushed the match out of reach while the code was right.
    const onSwitch = shell.match(/onLanguageChange\(\(\) => \{([\s\S]*?)\n\}\);/)?.[1];
    assert.ok(onSwitch, 'the language-switch handler could not be read');
    // And it stops the voice. A scene repaints itself in the new language, but
    // a RESULT resolves its recipe on the spot and is never repainted - so
    // without this the narrator reads the old language over the new text.
    assert.ok(/hushNarration\(\)/.test(onSwitch),
              'a language switch leaves the narrator reading the old language');
});

await ok('Switching the music on picks the track of the moment', async () => {
    // playMusic() leaves on its first line while music is off, BEFORE it
    // records a track - so a boss fight or a gala begun in silence never wrote
    // its name down, and the toggle read the office track from before it.
    const { audio } = await import('../src/engine/engine_audio.js');
    const box = { state, ...audio };

    // Since the house band (7.2) it answers with a POOL, not a track.
    const office = ['morning', 'day', 'afternoon'];
    resetState();
    state.isPartyMode = false; state.bossTimer = null; state.currentEventType = null;
    assert.ok(office.includes(box.situationTrack()), 'an ordinary day no longer asks for office music');

    // A boss fight, recognised the way the rest of the engine recognises one.
    state.bossTimer = 1;
    assert.equal(box.situationTrack(), 'emergency', 'the boss fight would get office music');
    state.bossTimer = null; state.currentEventType = 'boss'; state.activeEvent = true;
    assert.equal(box.situationTrack(), 'emergency', 'the boss event would get office music');
    // ...but not once it is over: reset() says so with its hint, and at idle
    // the event type still names the fight that has ended.
    assert.ok(office.includes(box.situationTrack('office')), 'a fight that has just ended keeps its music');
    state.activeEvent = false;
    assert.ok(office.includes(box.situationTrack()), 'an idle desk after a fight still asks for its music');

    // Lunch is its own moment while its scene is on.
    state.currentEventType = 'lunch'; state.activeEvent = true;
    assert.equal(box.situationTrack(), 'lunch', 'the canteen scene would get office music');

    // The gala outranks everything.
    state.currentEventType = null; state.activeEvent = false; state.isPartyMode = true;
    assert.equal(box.situationTrack(), 'gala', 'the gala would get office music');
    state.bossTimer = 1;
    assert.equal(box.situationTrack(), 'gala', 'the gala lost to a leftover boss timer');

    // And the stale memory must not decide any more: a finished fight cannot
    // bring its own music back.
    resetState();
    state.currentMusicTrack = 'emergency_2';
    assert.ok(office.includes(box.situationTrack()), 'a finished fight still claims its music');
});

await ok('The weekly meeting has a status line of its own', async () => {
    // renderTerminal passes the event type straight to updatePresence, so the
    // meeting always sent one - it just was not a known activity and landed on
    // the catch-all, which told friends "despairing at the IT helpdesk" for the
    // fifty minutes of a meeting.
    const { PRESENCE_TYPES } = await import('../src/engine/presence.js');
    assert.ok(PRESENCE_TYPES.includes('meeting'), 'the meeting falls back to the catch-all again');

    const sent = [];
    const { platform } = await import('../src/platform.js');
    const real = platform.presence;
    platform.presence = (token) => sent.push(token);
    try {
        // core's own, not the harness stub of the same name.
        core.updatePresence.call({}, 'meeting');
        core.updatePresence.call({}, 'nonsense');
    } finally { platform.presence = real; }
    assert.deepEqual(sent, ['#Status_meeting', '#Status_fallback']);
});

await ok('The gala writes itself into the career book, once', async () => {
    // Its own field, not a chronicle entry: the daily line already owns that
    // day, the twelve-line cap would drop it later, and mergeArchives unites
    // chronicle entries BY DAY - it would have lost all three ways.
    resetState();
    await ensure('lore');
    state.archive.stats = { daysStarted: 30 };
    state.dayActive = true;                    // the evening belongs to the day just played
    state.currentEventId = 'party_finale_rage';

    assert.equal(engine.recordGala(), true, 'the evening was not recorded');
    assert.equal(state.archive.gala.finale, 'rage', 'the wrong finale was written down');
    assert.equal(state.archive.gala.day, 30);

    // A second evening cannot happen, but a second call must not overwrite.
    state.currentEventId = 'party_finale_hero';
    assert.equal(engine.recordGala(), false, 'the record was written twice');
    assert.equal(state.archive.gala.finale, 'rage', 'the record was overwritten');

    // It reads back as a page, out of the tree.
    const page = engine.galaEntry(DB.lore);
    assert.ok(page?.text?.length > 40, 'the gala page has no text');
    assert.equal(page.day, 30);

    // And an unknown finale falls back rather than showing an empty page.
    resetState();
    state.currentEventId = 'something_else';
    engine.recordGala();
    assert.equal(state.archive.gala.finale, 'standard', 'an unknown ending had no fallback');
    assert.ok(engine.galaEntry(DB.lore)?.text, 'the fallback has no page');

    // Before the evening: nothing.
    resetState();
    assert.equal(engine.galaEntry(DB.lore), null, 'a gala was shown that never happened');
});

await ok('The gala page survives what the daily lines do not', () => {
    // The three ways a chronicle entry would have been lost.
    resetState();
    state.archive.stats = { daysStarted: 5 };
    state.dayActive = true;
    state.currentEventId = 'party_finale_hero';
    engine.recordGala();

    // 1. the day already has its line - the gala is untouched by that guard
    engine.addChronicleEntry();
    assert.ok(state.archive.gala, 'the daily line displaced the gala');

    // 2. twelve more days do not push it out
    state.archive.chronicle = Array.from({ length: 20 }, (_, i) => ({ day: i + 100, id: 'plain_a', vars: {} }));
    assert.ok(state.archive.gala, 'the cap swept the gala away');

    // 3. and the union across two machines keeps it
    const merged = engine.mergeArchives({ gala: null, chronicle: [] },
                                        { gala: { finale: 'hero', day: 5 }, chronicle: [] });
    assert.equal(merged.gala?.finale, 'hero', 'the other machine lost its gala in the union');
});

await ok('An import replaces the gala state, both halves together', () => {
    // The lock this guards against: a never-played code nulls arc.gala
    // through deepMerge (null takes the primitive branch), and a raise-only
    // flag then disagreed with the archive - invitation blocked forever,
    // ach_party unreachable. An import is a REPLACE: the flag follows the
    // code in both directions, and the 6.1 leftovers go with it.
    const src = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const block = src.slice(src.indexOf('const mergedArchive'), src.indexOf('engine.clearDay()'));
    assert.ok(/else localStorage\.removeItem\(engine\.KEYS\.partyPlayed\)/.test(block),
              'the import no longer clears the flag for a never-played code - the lock is back');
    assert.ok(/LEGACY_PARTY_KEYS.*removeItem/.test(block.replace(/\n/g, ' ')),
              'the import leaves 6.1 flags behind for the migration to resurrect');
});

await ok('Every ending screen is a silent one', () => {
    // Night, week balance and day end all used to switch back to office music
    // here; what follows each of them is something to read. The music comes
    // back on the way out - the night through softResetWeek, both endings
    // through the reload the button performs.
    const src = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    const start = src.indexOf('finishGame: function');
    const body = src.slice(start, src.indexOf('startParty: async function', start));
    assert.ok(body.length > 500, 'the finishGame slice is empty - the anchors moved');
    assert.ok(!/playMusic\('office'\)/.test(body), 'an ending starts the office music again');
    assert.equal((body.match(/silenceForTheScreen\(\)/g) ?? []).length, 3,
                 'not every ending falls silent');

    // Hard cut, not a fade: a fade leaves the track unpaused, and a player
    // clicking on inside the fade window would be left in silence for good -
    // the trap toggleMusic documents.
    const fn = src.slice(src.indexOf('silenceForTheScreen: function'));
    assert.ok(/stopMusic\(0\)/.test(fn.slice(0, 200)), 'the silence fades again - it can race the way out');
});

await ok('An item that moves three stats shows three numbers', async () => {
    // Up to 6.2 only use.b floated one. Drinking a coffee moved the laziness
    // bar with nothing to say it had, and the single item touching the boss
    // radar was the only one that looked as though it had worked.
    resetState();
    await ensure('items');
    const shown = [];
    const realFloat = engine.showFloatingText;
    engine.showFloatingText = (id, v) => shown.push(id);

    const movesAll = Object.keys(DB.items).find(id => {
        const use = DB.items[id].use;
        return use && !use.cooldown && use.a && use.l;
    });
    try {
        if (movesAll) {
            engine.grantItem(movesAll);
            state.pendingItem = movesAll;
            engine.confirmUseItem();
        }
    } finally { engine.showFloatingText = realFloat; }

    if (movesAll) {
        assert.ok(shown.includes('val-al'), 'the aggro change stayed invisible');
        assert.ok(shown.includes('val-fl'), 'the laziness change stayed invisible');
    }

    // ...and the rule itself, so a new stat cannot be added without its number.
    const src = readFileSync(new URL('../src/engine/engine_inventory.js', import.meta.url), 'utf-8');
    const block = src.slice(src.indexOf('if (takes) {'), src.indexOf('applyReputation(use.rep)'));
    for (const [field, bar] of [['use.a', 'val-al'], ['use.l', 'val-fl'], ['use.b', 'val-cr']]) {
        assert.ok(block.includes(`showFloatingText('${bar}'`), `${field} moves a bar with no number`);
    }
});

await ok('A colleague on stage in a boss fight has a face', async () => {
    // Of 38 boss fights exactly one carried a char tag, though two more have a
    // colleague as the whole scene. The rest are infrastructure emergencies
    // with nobody in them - no portrait is right there.
    await ensure('bossfights');
    for (const [id, who] of [['boss_db_purge', 'Kevin'], ['boss_generator_test', 'Egon']]) {
        const ev = (DB.bossfights ?? []).find(b => b.id === id);
        assert.ok(ev, `${id} is gone`);
        assert.equal(ev.char, who, `${id} lost its portrait`);
        assert.ok(ev.text.includes(who), `${id} no longer has ${who} on stage - drop the tag`);
    }
});

await ok('A heavy hit reports on every channel left switched on', () => {
    // The threshold belongs to the EVENT, the channels to the SETTINGS. Up to
    // 6.2 the whole thing sat behind screenShake, so switching the shaking off
    // - the switch a motion-sensitive player reaches for - also removed the
    // only feedback the heaviest moments had.
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const body = uiSrc.slice(uiSrc.indexOf('reportImpact: function'),
                             uiSrc.indexOf('animate-shake', uiSrc.indexOf('reportImpact: function')));
    assert.ok(/if \(a < 30 && c < 30\) return;/.test(body), 'the threshold moved or changed');
    assert.ok(body.indexOf("playAudio('impact')") < body.indexOf('state.screenShake'),
              'the sound is behind the shake setting again - it must answer to the audio one');

    // ...and the sound exists in the one place sounds are made.
    const audioSrc = readFileSync(new URL('../src/engine/engine_audio.js', import.meta.url), 'utf-8');
    assert.ok(/type === 'impact'/.test(audioSrc), 'there is no impact sound to play');

    // Relief stays quiet, as it always has.
    assert.ok(/a < 30 && c < 30/.test(body), 'negative values could now fire the impact');
});

await ok('A heavy hit is a heartbeat a laptop can hear, under the narrator and never twice the same', async () => {
    // Chosen by ear (13.11.2026) to replace a sawtooth drop. What it rests on
    // is not taste: the beats sit under the voice, an overtone carries them
    // on small speakers, and a drift keeps the fifth hit of a day from
    // sounding like the first.
    const { heartbeat } = await import('../src/engine/engine_audio.js');
    const audioSrc = readFileSync(new URL('../src/engine/engine_audio.js', import.meta.url), 'utf-8');
    assert.ok(/type === 'impact'\) \{ heartbeat\(/.test(audioSrc), 'playAudio no longer plays the heartbeat on a hit');

    const record = (v, rnd) => {
        const sources = [];
        const param = () => {
            const p = { events: [] };
            for (const m of ['setValueAtTime', 'linearRampToValueAtTime', 'exponentialRampToValueAtTime'])
                p[m] = (value, time) => { p.events.push([value, time]); return p; };
            return p;
        };
        const node = (extra) => ({ connect(to) { this.to = to; return to; }, ...extra });
        const source = (extra) => {
            const n = node({ start(t) { this.at = t; }, stop(t) { this.end = t; }, ...extra });
            sources.push(n);
            return n;
        };
        const ctx = {
            sampleRate: 48000, destination: {},
            createOscillator: () => source({ type: 'sine', frequency: param() }),
            createBufferSource: () => source({}),
            createGain: () => node({ gain: param() }),
            createBiquadFilter: () => node({ Q: param(), frequency: param() }),
            createBuffer: (ch, len, sr) => ({ sampleRate: sr, getChannelData: () => new Float32Array(len) }),
        };
        heartbeat(ctx, 0, v, rnd);
        const gainOf = (n) => (n.to.gain ? n.to : n.to.to);
        return sources.map(n => ({
            at: n.at, end: n.end,
            hz: n.frequency ? n.frequency.events[0][0] : null,
            peak: Math.max(...gainOf(n).gain.events.map(e => e[0])),
        }));
    };

    // A beat is everything under the ringing; by pitch, not by time, or a
    // beat that drifted too far would pass for the ears.
    const isBeat = (p) => p.hz === null || p.hz < 2000;
    const parts = record(1, () => 0.5);
    const beats = [...new Set(parts.filter(isBeat).map(p => +p.at.toFixed(3)))].sort((a, b) => a - b);
    assert.deepEqual(beats, [0, 0.2], `not two beats 0.2 s apart: ${beats}`);
    for (const at of beats) {
        const beat = parts.filter(p => +p.at.toFixed(3) === at);
        const tones = beat.filter(p => p.hz !== null);
        const loudest = tones.reduce((a, b) => (b.peak > a.peak ? b : a));
        assert.ok(loudest.hz < 100, `the beat at ${at} s sits at ${loudest.hz} Hz - in the narrator's voice`);
        assert.ok(tones.some(p => p.hz >= 120), `the beat at ${at} s has nothing a laptop speaker can play`);
        const sum = beat.reduce((a, p) => a + p.peak, 0);
        assert.ok(sum < 1, `the beat at ${at} s adds up to ${sum.toFixed(2)} at full volume and can clip`);
    }
    const first = Math.max(...parts.filter(p => p.at === 0).map(p => p.peak));
    const ears = parts.filter(p => p.hz >= 2000);
    assert.equal(ears.length, 1, 'the ears no longer ring after the beats');
    assert.ok(ears[0].at > 0.2 && ears[0].peak < first / 10,
              'the ringing starts with the beats or is no longer quiet beside them');
    assert.ok(Math.max(...parts.map(p => p.end)) <= 1.4, 'the hit outlasts 1.4 s');

    // The drift: at both ends of the dice the gap and the pitch move, by 4% at most.
    const gapAt = (r) => Math.max(...record(1, () => r).filter(isBeat).map(p => p.at));
    const low = gapAt(0), high = gapAt(0.999);
    assert.ok(high - low > 0.01, `the heartbeat no longer drifts (${low} to ${high} s)`);
    assert.ok(low >= 0.2 * 0.96 && high <= 0.2 * 1.04, `the drift left 4%: ${low} to ${high} s`);
});

await ok('The gala badge shows once, not a grade', async () => {
    // It can never be re-earned, so a difficulty grade on it would promise an
    // upgrade that cannot happen. The archive reads `once` off the tree.
    await ensure('achievements');
    const gala = (DB.achievements ?? []).find(a => a.id === 'ach_party');
    assert.ok(gala, 'the gala achievement is gone');
    assert.equal(gala.once, true, 'ach_party no longer says it is a one-off');
    const others = (DB.achievements ?? []).filter(a => a.once);
    assert.equal(others.length, 1, 'more than one achievement claims to be once-only');

    const src = readFileSync(new URL('../src/components/ArchiveView.svelte', import.meta.url), 'utf-8');
    assert.match(src, /grade: ach\.once \? 1 : gradeOf\([^)]*\), of: ach\.once \? 1 : 3/,
                 'the archive promises a one-off a second star');
});

await ok('The archive marks what came in since the last look, and nothing older', async () => {
    const { newsIn, holdings } = await import('../src/engine/archive_news.js');
    resetState();
    state.archive.items = []; state.archive.viewed = {};
    engine.addToArchive('items', 'donut');
    assert.deepEqual(newsIn(state.archive), ['donut'], 'a find comes in without a mark');
    engine.markArchiveViewed(['donut']);
    assert.deepEqual(newsIn(state.archive), [], 'the mark stays after the look');

    // A badge earned again on a harder day is news once more: it has a new star.
    state.archive.achievements = ['ach_ninja']; state.archive.achievementDiffs = { ach_ninja: 'easy' };
    engine.markArchiveViewed(newsIn(state.archive));
    state.archive.achievementDiffs.ach_ninja = 'hard';
    assert.deepEqual(newsIn(state.archive), ['ach_ninja'], 'the new star goes unnoticed');

    // A career from before 8.1 has looked at all of it: nobody comes back to
    // fifty marks.
    const { KEYS } = await import('../src/engine/keys.js');
    const { freshArchive } = await import('../src/engine/engine_state.svelte.js');
    const old = { ...freshArchive(), items: ['donut', 'hammer'], achievements: ['ach_ninja'], achievementDiffs: { ach_ninja: 'normal' } };
    delete old.viewed;
    state.archive = freshArchive();
    store.set(KEYS.archive, JSON.stringify(old));
    engine.loadSystem();
    assert.deepEqual(state.archive.viewed, { donut: 1, hammer: 1, ach_ninja: 2 });
    assert.deepEqual(newsIn(state.archive), []);
    // ...and one that knows the mark keeps it across a reload.
    state.archive = freshArchive();
    store.set(KEYS.archive, JSON.stringify({ ...old, viewed: { donut: 1 } }));
    engine.loadSystem();
    assert.deepEqual(newsIn(state.archive).sort(), ['ach_ninja', 'hammer'], 'a reload took the marks away');

    // Two machines: what either has looked at is looked at, at the better
    // grade, and a side without the field has looked at its own.
    const merged = engine.mergeArchives({ items: ['donut', 'tape'], achievements: [], viewed: { donut: 1 } }, old);
    assert.deepEqual(newsIn(merged), ['tape']);
    assert.deepEqual(newsIn(engine.mergeArchives(old, { items: ['tape'], achievements: [], viewed: {} })), ['tape'],
        'the find of the other machine came over without its mark');
    assert.deepEqual(newsIn(engine.mergeArchives(null, old)), [], 'a new machine marks the whole career');
    assert.deepEqual(holdings(null), {});

    // The view marks through the engine, and only the tab that is open.
    const src = readFileSync(new URL('../src/components/ArchiveView.svelte', import.meta.url), 'utf-8');
    assert.match(src, /engine\.markArchiveViewed\(fresh\(key\)/);
    resetState();
});

await ok('Every long name has a place to break on the narrow labels', async () => {
    // Without one the word is broken wherever the label ends. The desktop
    // build ships no dictionary for `hyphens: auto`.
    const { LONG, wordsOf, breakable, label } = await import('../src/components/archive/names.js');
    await ensure('achievements');
    const names = [...Object.values(DB.items).map(i => i.name), ...DB.achievements.map(a => a.title)];
    assert.deepEqual(names.flatMap(wordsOf).filter(w => w.length >= LONG && !breakable(w)), []);
    for (const name of names) assert.equal(label(name).replaceAll('\u00ad', '').replaceAll('\u00a0', ' '), name, 'a label changes the name');
});

await ok('The gala asks for the whole house, on any difficulty', async () => {
    // 6.1 wanted the eight badges AT the tier being played and fired once per
    // tier - unreachable for anyone playing mixed difficulties, and the reward
    // was the same evening again. One condition, one evening now.
    const { PARTY_BADGES } = await import('../src/engine/engine_core.js');
    assert.equal(PARTY_BADGES.length, 8);

    resetState();
    state.archive.achievements = [...PARTY_BADGES];
    state.archive.achievementDiffs = Object.fromEntries(PARTY_BADGES.map(id => [id, 'easy']));
    state.difficultyMult = 1.25;                      // earned on easy, played on hard
    assert.ok(engine.partyInvitation(), 'badges from an easier day no longer count');

    // One short is no invitation.
    state.archive.achievements = PARTY_BADGES.slice(0, 7);
    assert.equal(engine.partyInvitation(), null, 'seven badges were enough');

    // And once seen, never again - on any difficulty.
    state.archive.achievements = [...PARTY_BADGES];
    store.set('layer8_party_played', 'true');
    assert.equal(engine.partyInvitation(), null, 'the evening was offered twice');
    for (const mult of [0.8, 1.0, 1.25]) {
        state.difficultyMult = mult;
        assert.equal(engine.partyInvitation(), null, `still offered at x${mult}`);
    }
});

await ok('A gala seen on 6.1 is not offered again', () => {
    // Each of the three old flags means the evening was seen.
    for (const legacy of ['layer8_party_played_easy', 'layer8_party_played_normal',
                          'layer8_party_played_hard']) {
        resetState();
        store.set(legacy, 'true');
        engine.migratePartyFlag();
        assert.equal(store.get('layer8_party_played'), 'true', `${legacy} was not carried over`);
    }
    // Nothing to carry, nothing invented.
    resetState();
    engine.migratePartyFlag();
    assert.equal(store.get('layer8_party_played'), undefined, 'an unplayed gala was marked as seen');

    // ...and a hard reset takes the legacy flags with it, or the migration
    // would resurrect a gala the player just deleted.
    for (const legacy of ['layer8_party_played_easy', 'layer8_party_played_normal',
                          'layer8_party_played_hard']) {
        store.set(legacy, 'true');
    }
    engine.wipeProgress();
    engine.migratePartyFlag();
    assert.equal(store.get('layer8_party_played'), undefined, 'the reset left a legacy flag behind');
});

await ok('Every colleague badge is one the invitation asks for', async () => {
    // data_chars.js says which badge belongs to whom; engine_core owns the
    // list. Drifting apart would leave a mark in the team view that means
    // nothing, or a colleague whose story never gets one.
    const { PARTY_BADGES } = await import('../src/engine/engine_core.js');
    const owned = (DB.chars ?? []).filter(c => c.ach).map(c => c.ach);
    assert.equal(owned.length, 7, 'the house is no longer seven colleagues');
    for (const ach of owned) {
        assert.ok(PARTY_BADGES.includes(ach), `${ach} is on a colleague but not on the invitation`);
    }
    // Exactly one thing the invitation wants belongs to nobody: the history.
    const orphans = PARTY_BADGES.filter(id => !owned.includes(id));
    assert.deepEqual(orphans, ['ach_lore'], 'the open question changed');
});

await ok('A cold mail does not open into a finished day', async () => {
    // Cancelling a timer cannot reach a call already suspended in the await.
    resetState();
    state.pendingEnd = { cause: 'time' };
    await engine.triggerEmail();
    assert.equal(state.isEmailOpen, false, 'a mail opened over a day that was already over');

    resetState();
    state.isPartyMode = true;
    await engine.triggerEmail();
    assert.equal(state.isEmailOpen, false, 'a mail opened into the gala');
});

await ok('The gala closes an open mail behind it', async () => {
    resetState();
    await ensure('party');
    state.isEmailOpen = true;
    state.emailTimer = setTimeout(() => {}, 60000);
    state.pendingEnd = { isParty: true, partyKey: 'layer8_party_played' };
    await engine.startParty();
    assert.equal(state.isEmailOpen, false, 'the gala began under an open mail');
    assert.equal(state.emailTimer, null, 'the mail countdown was left running');
});

await ok('The risk badge survives a double ticket boundary', () => {
    // A long option books two half-hour boundaries at once: from eight the
    // pile lands on ten and the nine is never seen, though it went through it.
    resetState();
    state.time = 16 * 60 + 20;
    state.tickets = 10;
    engine.checkAchievements();
    assert.ok(calls.achs.includes('ach_risk'), 'the badge was lost to the jump');
});

await ok('The result card carries what the decision did to the ticket pile', () => {
    // The pile is the most common way to lose and the card never named it.
    // Read off the counter, so the number cannot drift from the two places
    // that change it: the clock adds one per half hour it steps over, a real
    // call clears one.
    resetState();
    state.time = 8 * 60;
    state.tickets = 4;
    engine.resolveTerminal({ r: 'x', m: 60, l: 0, a: 0, b: 0 }, 'coffee');
    assert.equal(calls.termResult.tickets, 2, 'an hour of coffee booked the wrong number');

    resetState();
    state.time = 8 * 60;
    state.tickets = 4;
    state.currentEventId = 'call_test';
    engine.resolveTerminal({ r: 'x', m: 10, l: 0, a: 0, b: 0 }, 'calls');
    assert.equal(calls.termResult.tickets, -1, 'the ticket a call clears is not shown');

    // The meeting is the one stretch whose runtime does not count, and the
    // card has to say so rather than invent an hour's worth.
    resetState();
    state.time = 15 * 60;
    engine.resolveTerminal({ r: 'x', m: 60, l: 0, a: 0, b: 0 }, 'meeting');
    assert.equal(calls.termResult.tickets, 0, 'the meeting charged tickets after all');
});

await ok('The desktop shell writes the card instead of downloading it', async () => {
    // Electron has no share sheet - navigator.share and canShare are both
    // undefined there - and a download makes it ask for a save path, over a
    // window that starts fullscreen and in front of a Steam Deck player with
    // no mouse. So the shell writes the picture itself. What is held here is
    // that the download is NOT reached when it does, and that the button says
    // which of the two things happened.
    const { platform } = await import('../src/platform.js');
    const realSave = platform.saveSharePicture;

    resetState();
    const ctx = new Proxy({}, {
        get: (_, prop) => {
            if (prop === 'measureText') return (str) => ({ width: String(str).length * 10 });
            if (prop === 'getImageData') return () => ({ data: [] });
            return () => {};
        },
        set: () => true,
    });
    let downloaded = false;
    const realCreate = globalThis.document.createElement;
    globalThis.document.createElement = (tag) => {
        if (tag === 'a') return { set href(v) {}, set download(v) {}, click() { downloaded = true; } };
        return { width: 0, height: 0, getContext: () => ctx,
                 toBlob: (cb) => cb({ arrayBuffer: async () => new Uint8Array([137, 80, 78, 71]).buffer }) };
    };
    const realURL = globalThis.URL;
    globalThis.URL = { createObjectURL: () => 'blob:probe', revokeObjectURL() {} };
    // The button is read for its resting label, so it carries one.
    const btn = { innerText: 'TEILEN', querySelector: () => null };

    try {
        state.modal = { open: true, title: 'x', lead: 'x', isEnd: true, isWin: true };

        // 1. The shell writes it: no download, and the button names the folder.
        platform.saveSharePicture = async () => '/pictures/Layer8Problem';
        await ui.shareDayCard.call(engine, btn);
        assert.equal(downloaded, false, 'the desktop shell was handed a download after all');
        assert.equal(btn.innerText, t('end.share.savedTo'), 'the button does not say where the picture went');

        // 2. A browser has no such place, so the download stays its road.
        engine._sharing = false;
        downloaded = false;
        platform.saveSharePicture = async () => null;
        await ui.shareDayCard.call(engine, btn);
        assert.ok(downloaded, 'the browser lost its download');
    } finally {
        platform.saveSharePicture = realSave;
        globalThis.document.createElement = realCreate;
        globalThis.URL = realURL;
        engine._sharing = false;
    }
});

await ok('The shared card names the week it came from, not the day mode', async () => {
    // finishWeek() calls endWeek() BEFORE showEnd(), so by the time the end
    // screen stands state.week is empty again - its own comment says so, and
    // the mode and the day travel on the end object for exactly that reason.
    // shareDayCard asked the state anyway: every week card was labelled with
    // the DAY mode, and since difficultyMult stays at 1.0 in a week by
    // design, difficultyKey() answered "normal" - the one mode a week can
    // never be in. The curve label lost its weekday the same way.
    //
    // Read off the canvas rather than the return value: the card is a
    // picture, so what it SAYS is the only thing worth holding.
    resetState();
    const drawn = [];
    const ctx = new Proxy({}, {
        get: (_, prop) => {
            if (prop === 'measureText') return (str) => ({ width: String(str).length * 10 });
            if (prop === 'getImageData') return () => ({ data: [] });
            return (...args) => { drawn.push(prop + '(' + args.join(',') + ')'); };
        },
        set: () => true,
    });
    const realCreate = globalThis.document.createElement;
    globalThis.document.createElement = () => ({
        width: 0, height: 0,
        getContext: () => ctx,
        toBlob: (cb) => cb(null),       // no blob, so the share stops right after the drawing
    });
    try {
        // The state a week leaves behind: cleared, with the week on the modal.
        state.week = { active: false, level: null, dayIndex: 1, weekLog: [], repAtWeekStart: {} };
        // A curve to draw, or the panel and its label are skipped entirely.
        state.statHistory = [{ m: 480, l: 0, a: 0, b: 0, tk: 0 },
                             { m: 700, l: 20, a: 90, b: 40, tk: 5 },
                             { m: 990, l: 50, a: 60, b: 95, tk: 9 }];
        state.modal = { open: true, title: 'Feierabend', lead: 'Ein Satz.', isEnd: true,
                        isWin: true, isWeek: true, weekMode: 'hard', weekDay: 3 };
        await ui.shareDayCard.call(engine, null);   // not on the bench's engine; the real one, bound to it

        const said = drawn.join(' | ');
        const badge = tf('week.badge', { mode: t('week.diff.hard') });
        assert.ok(said.includes('fillText(' + badge),
                  `the card is not labelled with the week: ${badge} missing`);
        // Uppercased on the card, like every heading on it.
        assert.ok(said.includes(t('week.day.wed').toUpperCase()),
                  'the curve no longer names which of the five days it draws');
        // And the mode slot is not the day mode's own name. Which is where
        // this hid so well: the day levels ARE named after weekdays, so
        // difficultyKey() answering "normal" put MITTWOCH / WEDNESDAY on the
        // card - a plausible-looking word in the right place, on a Thursday
        // of a hard week. Held on the call rather than the text, because the
        // weekday legitimately appears again inside the curve label.
        assert.ok(!drawn.some(c => c.startsWith('fillText(' + t('diff.normal.name') + ',')),
                  'the day mode is still drawn as the card\'s mode');

        // After a gala the state holds the evening: the picture showed its
        // figures while the time card beside it showed the day's.
        drawn.length = 0; engine._sharing = false;
        Object.assign(state, { fl: 12, al: 0, cr: 0, tickets: 0, closingFigures: { time: 990, tickets: 6, fl: 52, al: 44, cr: 39 } });
        await ui.shareDayCard.call(engine, null);
        for (const figure of ['52%', '44%', '39%', '6']) assert.ok(drawn.some(c => c.startsWith(`fillText(${figure},`)), `the picture does not show the day's ${figure}`);
    } finally {
        globalThis.document.createElement = realCreate;
        engine._sharing = false;
    }
});

await ok('The boss clock stops while a window covers the fight', () => {
    // Escape during a fight opens the settings, and until 6.4 the countdown
    // ran on behind them - the one key that looks like a way out was the
    // fastest way to lose. Read off the source because the guard's POSITION
    // is what matters and a running fight cannot show that; the test below
    // drives the clock itself.
    const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    const tick = src.match(/state\.bossTimer = setInterval\(\(\) => \{([\s\S]*?)\n {8}\}, updateInterval\);/);
    assert.ok(tick, 'the boss interval no longer looks the way this check reads it');
    assert.match(tick[1], /if \(this\.windowOverTerminal\(\)\) return;/,
                 'the boss clock counts down behind an open window again');
    // And the guard has to come BEFORE the decrement, or it does nothing.
    assert.ok(tick[1].indexOf('windowOverTerminal') < tick[1].indexOf('currentTimeMs -='),
              'the guard sits after the decrement');
});

await ok('The boss clock runs, holds behind a window, and runs out', async () => {
    // The live half, possible since 6.4.1: until the bench answered honestly
    // about open windows, windowOverTerminal() was true here whatever was on
    // screen, the guard above was permanently taken, and bossTimer could not
    // tick down anywhere in this suite - so nothing held the countdown
    // itself, only the shape of its guard.
    //
    // The interval is captured rather than waited out: boss.timer is 8 to 20
    // SECONDS, which is not a test, it is a pause.
    resetState();
    await ensure('bossfights');
    store.set(KEYS.seenFirstBoss, 'true');   // the explanation has its own check above
    state.time = 10 * 60;

    const realSet = globalThis.setInterval;
    const realClear = globalThis.clearInterval;
    const realFail = engine.resolveBossFail;
    let tick = null;
    let failed = false;
    globalThis.setInterval = (fn) => { tick = fn; return 'boss-interval'; };
    globalThis.clearInterval = () => {};
    // Watched rather than read off the terminal afterwards: the fail resolves
    // into a result screen and the day carries on from there, so by the end of
    // this the terminal is idle again.
    engine.resolveBossFail = function(d) { failed = true; return realFail.call(this, d); };
    try {
        engine.triggerBossFight();
        assert.ok(tick, 'the emergency started without a clock');
        assert.equal(state.bossBarPercent, 100, 'the bar did not start full');

        tick();
        const moved = state.bossBarPercent;
        assert.ok(moved < 100, 'the clock never moved');

        // Escape opens the settings over the fight. The bar has to stand.
        engine.showOverlay('settings-modal');
        tick(); tick(); tick();
        assert.equal(state.bossBarPercent, moved, 'the countdown ran on behind an open window');

        engine.hideOverlay('settings-modal');
        tick();
        assert.ok(state.bossBarPercent < moved, 'the clock never picked up again');

        // And it still ends. Capped well above the 400 ticks a 20-second
        // fight needs, so a clock that cannot reach zero fails here rather
        // than hanging the suite.
        for (let i = 0; i < 2000 && state.bossBarPercent > 0; i++) tick();
        assert.equal(state.bossBarPercent, 0, 'the bar never reached the bottom');
        assert.ok(failed, 'running out of time resolved nothing');
    } finally {
        globalThis.setInterval = realSet;
        globalThis.clearInterval = realClear;
        engine.resolveBossFail = realFail;
        state.bossTimer = null;
    }
});

await ok('A card that says two things is read as one, and a mail in between costs none of it', async () => {
    const real = { Audio: globalThis.Audio, narrator: engine.narrator, duck: engine.duckMusic };
    const played = [], ducked = []; let refuse = null;
    globalThis.Audio = class { constructor() { Object.assign(this, { paused: true, currentTime: 0, _h: {} }); } addEventListener(e, f) { this._h[e] = f; }
        pause() { this.paused = true; } play() { this.paused = false; played.push(this.src); return refuse === this.src ? Promise.reject(new Error('404')) : Promise.resolve(); } };
    engine.narrator = null; engine.duckMusic = (on) => ducked.push(on);
    const file = (s) => engine._fileOf(s), over = () => engine.narrator._h.ended();
    try {
        resetState(); Object.assign(state, { narrationEnabled: true, narrationVolume: 0.8, narrationKinds: { events: true, favours: true, mails: true } });
        engine.hushNarration(); ducked.length = 0;
        engine.narrate(['Eins.', 'Zwei.'], 'favours');
        assert.deepEqual([played.length, played[0]], [1, file('Eins.')]);
        over();
        assert.deepEqual([played.at(-1), state.narrating], [file('Zwei.'), true], 'the second half is not read');
        assert.ok(!ducked.includes(false), 'the music comes up between the two');
        over();
        assert.deepEqual([played.length, state.narrating, ducked.at(-1)], [2, false, false], 'after the last line the reading does not end');
        // the button reads both, and pressed again it stops both
        engine.replayNarration(); over(); assert.equal(played.at(-1), file('Zwei.'), 'the button reads half of the card');
        engine.replayNarration(); assert.equal(state.narrating, false); over(); assert.equal(played.length, 4, 'a stopped card went on with its second half');
        // a file that is missing does not take the other one with it
        played.length = 0; refuse = file('Eins.');
        engine.narrate(['Eins.', 'Zwei.'], 'favours'); await new Promise(r => setTimeout(r, 0));
        assert.deepEqual(played, [file('Eins.'), file('Zwei.')]); refuse = null;
        // one line after a card of two is one line
        engine.narrate('Drei.', 'events'); over(); assert.deepEqual([played.length, state.narrating], [3, false], 'the old card\'s second half came after the next one');
        // a mail pauses the first half and reads its own outcome: then the rest of both halves
        engine.narrate(['Eins.', 'Zwei.'], 'favours'); engine.narrator.currentTime = 4;
        engine.pauseNarration(); engine.narrateOverPause('Post.', 'mails'); assert.equal(played.at(-1), file('Post.'));
        over(); assert.equal(state.narrating, false, 'the mail read the scene\'s second half');
        engine.giveBackLine(); engine.resumeNarration();
        assert.deepEqual([played.at(-1), engine.narrator.currentTime], [file('Eins.'), 4]);
        over(); assert.equal(played.at(-1), file('Zwei.'), 'after a mail the second half is gone');
        // and the switch of its own
        engine.hushNarration(); played.length = 0; state.narrationKinds = { events: true, favours: false };
        engine.narrate(['Eins.', 'Zwei.'], 'favours'); assert.deepEqual([played.length, state.narratable.length], [0, 2]);
    } finally { engine.hushNarration(); globalThis.Audio = real.Audio; engine.narrator = real.narrator; engine.duckMusic = real.duck; resetState(); }
});

await ok('An emergency\'s clock waits for the narrator, once, and only for him', async () => {
    // In 21 of 38 emergencies the recording at 1x outlasts the clock (7.0.1
    // feedback: the time was up before the scene was read). The clock now
    // waits while the reading that came WITH the emergency runs. Driven
    // through the real voice with a stand-in element, and the interval
    // captured as above.
    const el = { paused: true, currentTime: 0, ended: false, src: '',
                 pause() { this.paused = true; }, play() { this.paused = false; return Promise.resolve(); } };
    const realSet = globalThis.setInterval;
    const realClear = globalThis.clearInterval;
    const realNarrator = engine.narrator;
    // The real terminal hand-over, which the bench stubs: it is what decides
    // that an emergency is read as its own kind. Only the page around it is
    // left out.
    const stubbed = { setTerminalEvent: engine.setTerminalEvent, _setTerminal: engine._setTerminal,
                      showTerminal: engine.showTerminal, EVENT_CLASS: engine.EVENT_CLASS };
    Object.assign(engine, { setTerminalEvent: ui.setTerminalEvent, _setTerminal: ui._setTerminal,
                            showTerminal() {}, EVENT_CLASS: ui.EVENT_CLASS });
    const realGet = document.getElementById;
    document.getElementById = (id) => (id === 'terminal' || id === 'terminal-content' ? null : realGet.call(document, id));
    let tick = null;
    globalThis.setInterval = (fn) => { tick = fn; return 'boss-interval'; };
    globalThis.clearInterval = () => {};
    const fight = async (kinds) => {
        resetState();
        await ensure('bossfights');
        store.set(KEYS.seenFirstBoss, 'true');
        state.time = 10 * 60;
        state.narrationEnabled = true;
        state.narrationVolume = 0.8;
        state.narrationKinds = kinds;
        engine.narrator = el;
        engine.hushNarration();
        tick = null;
        engine.triggerBossFight();
        assert.ok(tick, 'the emergency started without a clock');
    };
    const on = { events: true, emergencies: true, morning: true, valves: true, halgerd: true };
    try {
        await fight(on);
        assert.equal(engine.narrationHoldsClock(), true, 'the emergency was not read as one, or did not hold its clock');
        tick(); tick(); tick();
        assert.equal(state.bossBarPercent, 100, 'the clock ran while the scene was being read');

        // The recording ends - what its 'ended' event calls - and the clock starts.
        engine._done();
        tick();
        const moved = state.bossBarPercent;
        assert.ok(moved < 100, 'the clock never started after the reading');

        // V or the button reads it again: that must not stop the clock again.
        engine.replayNarration();
        assert.equal(engine.narrationHoldsClock(), false, 'asking for the scene again held the clock again');
        tick();
        assert.ok(state.bossBarPercent < moved, 'a replay stopped the clock');
        // The rule itself, not only the kind the replay happens to pass: a
        // reading asked for never holds, even filed as an emergency.
        engine.hushNarration();
        engine._speak(state.narratable, true, 'terminal', 'emergencies');
        assert.equal(engine.narrationHoldsClock(), false, 'a reading on demand can hold the clock');
        engine.hushNarration();

        // Stopping the voice starts the clock at once.
        await fight(on);
        engine.replayNarration();               // one press while it speaks: stop
        assert.equal(engine.narrationHoldsClock(), false, 'stopping the voice did not release the clock');
        tick();
        assert.ok(state.bossBarPercent < 100, 'the clock waited for a voice that was stopped');

        // The kind switched off: not read, so nothing to wait for.
        await fight({ ...on, emergencies: false });
        assert.equal(engine.narrationHoldsClock(), false, 'an unread emergency held its clock');
        tick();
        assert.ok(state.bossBarPercent < 100, 'the clock waited although nothing was read');

        // An ordinary scene never holds anything.
        engine.hushNarration();
        engine.narrate('Kaffee.', 'events');
        assert.equal(engine.narrationHoldsClock(), false, 'an ordinary scene claimed a clock');

        // And a recording that never finishes cannot stop the clock for good.
        await fight(on);
        const cap = engine.VOICE_HOLD_MAX_MS / 50;
        for (let i = 0; i < cap; i++) tick();
        assert.equal(state.bossBarPercent, 100, 'the cap released early');
        tick();
        assert.ok(state.bossBarPercent < 100, 'a voice that never ends held the clock past its cap');
    } finally {
        globalThis.setInterval = realSet;
        globalThis.clearInterval = realClear;
        engine.hushNarration();
        engine.narrator = realNarrator;
        Object.assign(engine, stubbed);
        document.getElementById = realGet;
        state.bossTimer = null;
    }
});

await ok('A scene that follows from an earlier decision says so, and only such a scene', async () => {
    // reqStory is how the draw tells a continuation apart (pickFromPool), so
    // it is what the card's corner says too - for a plain event, for a chain,
    // and after a language switch, which repaints through the same two paths.
    await ensure('coffee');
    const follow = DB.coffee.find(ev => ev.reqStory && !ev.nodes);
    const plain = DB.coffee.find(ev => !ev.reqStory && !ev.nodes);
    assert.ok(follow && plain, 'the coffee pool has lost one of the two kinds');
    engine.renderEventHTML(follow, 'coffee');
    assert.equal(calls.termEvent.followUp, true, 'a continuation is not marked');
    engine.renderEventHTML(plain, 'coffee');
    assert.equal(calls.termEvent.followUp, false, 'a fresh scene is marked as a continuation');

    const pools = ['calls', 'sidequests', 'server', 'coffee'];
    await ensure(...pools);
    const chain = pools.flatMap(p => DB[p]).find(ev => ev.reqStory && ev.nodes && ev.startNode);
    assert.ok(chain, 'no chained continuation left to check');
    state.currentChainEvent = chain;
    state.currentChainType = 'calls';
    engine.renderChainNode(chain.startNode);
    assert.equal(calls.termEvent.followUp, true, 'a chained continuation is not marked');
});

await ok('An encounter continuation needs the flag AND the reputation', async () => {
    // The ladder the encounter pool is built on: the opener wants 60, its
    // option pays 15, and the continuation wants 80 - so one encounter cannot
    // pay for its own follow-up. Until 6.4 the flag was checked first and
    // returned, so 83 of the 84 continuations arrived the moment their thread
    // was opened, the contract and the gala among them.
    resetState();
    await ensure('reputation');
    const cont = DB.reputation.find(e => e.id === 'rep_ceo_story_2a');
    assert.ok(cont?.reqStory && cont?.reqRep, 'the chain this rests on has changed shape');
    const [[char, threshold]] = Object.entries(cont.reqRep);

    state.storyFlags = {};
    state.reputation[char] = 100;
    assert.equal(engine.encounterEligible(cont), false, 'the flag is not being asked for');

    // Flag set, but the colleague does not like the player that much yet -
    // which is exactly where a freshly opened thread leaves them.
    state.storyFlags[cont.reqStory] = true;
    state.reputation[char] = threshold - 5;
    assert.equal(engine.encounterEligible(cont), false,
                 'the continuation arrives below its own threshold again');

    state.reputation[char] = threshold;
    assert.equal(engine.encounterEligible(cont), true, 'the earned continuation stays shut');

    // The other direction, for the strands that need a colleague to dislike
    // the player: a negative threshold is an upper bound.
    // A CONTINUATION of one, so both halves are asked here too - the first
    // candidate the pool offers (rep_kevin_simple_bad_1) carries no reqStory,
    // and this half then held the ceiling alone. 41 of the 69 qualify.
    const sour = DB.reputation.find(e => e.reqStory && e.reqRep
                                         && Object.values(e.reqRep).some(v => v < 0));
    assert.ok(sour, 'this half has no subject any more');
    const [[sChar, sWant]] = Object.entries(sour.reqRep).filter(([, v]) => v < 0);

    state.storyFlags = {};
    state.reputation[sChar] = sWant;
    assert.equal(engine.encounterEligible(sour), false, 'the flag is not being asked for on a sour strand');

    state.storyFlags[sour.reqStory] = true;
    state.reputation[sChar] = sWant + 5;              // not sour enough
    assert.equal(engine.encounterEligible(sour), false, 'a negative threshold is not a ceiling');
    state.reputation[sChar] = sWant;
    assert.equal(engine.encounterEligible(sour), true, 'a met negative threshold stays shut');

    // And the filter in trigger() has to go through this method, or the rule
    // can quietly stop being asked a second time.
    const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    assert.match(src, /DB\.reputation\.filter\(ev =>[\s\S]{0,120}?this\.encounterEligible\(ev\)\)/,
                 'the encounter draw no longer asks encounterEligible');
});

await ok('A week leans towards its open threads as Friday nears', () => {
    resetState();
    assert.equal(engine.followUpChance(), engine.FOLLOWUP_CHANCE, 'the day mode is no longer flat');

    state.week = { active: true, level: 'normal', dayIndex: 1, weekLog: [], repAtWeekStart: {} };
    const byDay = [1, 2, 3, 4, 5].map(d => { state.week.dayIndex = d; return engine.followUpChance(); });
    assert.deepEqual(byDay, engine.FOLLOWUP_BY_DAY, 'the weekday no longer decides');
    assert.ok(byDay[4] > byDay[0], 'Friday leans no further than Monday');

    // The simulator carries the same table, or every week number is measured
    // against a different game than the one being played - which is exactly
    // what the three corrections of 6.4 were about.
    const sim = readFileSync(new URL('../tools/simulate-week.mjs', import.meta.url), 'utf-8');
    const table = sim.match(/const FOLLOWUP_BY_DAY = \[([^\]]+)\]/);
    assert.ok(table, 'the simulator has no follow-up table any more');
    assert.deepEqual(table[1].split(',').map(parseFloat), engine.FOLLOWUP_BY_DAY,
                     'engine and simulator disagree about the follow-up chance');
});

// --- A follow-up the player is owed (8.2) ------------------------------------
// The new stories tell every answer on in a scene of its own, and with the
// roll alone that scene came the same day in 44% of the cases at best.
await ok('A follow-up marked due comes for certain, but not on the next click', () => {
    resetState();
    const base = Array.from({ length: 30 }, (_, i) => ({ id: `base_${i}` }));
    const owed = { id: 'owed', reqStory: 'path_owed', due: true };
    const other = { id: 'other', reqStory: 'path_other' };
    const pool = [...base, owed, other];

    state.time = 600;
    engine.setStoryFlag('path_owed');
    engine.setStoryFlag('path_other');
    assert.equal(state.flagAt.path_owed, 600, 'the minute a flag was set at is not kept');
    assert.equal(engine.dueFollowUp(pool), null, 'it opens on the very next click');
    state.time = 600 + engine.DUE_GAP - 1;
    assert.equal(engine.dueFollowUp(pool), null, 'the gap is not kept to the minute');
    state.time = 600 + engine.DUE_GAP;
    for (let i = 0; i < 40; i++) assert.equal(engine.pickFromPool(pool).id, 'owed', 'a roll still decides');

    // An ordinary follow-up keeps its roll: the stock's pacing is untouched.
    const plain = [...base, other];
    assert.equal(engine.dueFollowUp(plain), null, 'a follow-up without the mark is owed too');
    let hits = 0;
    for (let i = 0; i < 600; i++) if (engine.pickFromPool(plain).id === 'other') hits++;
    assert.ok(hits > 600 * 0.18 && hits < 600 * 0.42, `an ordinary follow-up came ${hits} times in 600`);

    // Never without its flag; a flag from an earlier day has no minute and is
    // old enough; of several the oldest.
    state.storyFlags = {};
    assert.equal(engine.dueFollowUp(pool), null, 'due without its flag');
    state.storyFlags = { path_owed: 1 };
    state.flagAt = {};
    assert.equal(engine.dueFollowUp(pool)?.id, 'owed', 'a flag of an earlier day is not old enough');
    const later = { id: 'later', reqStory: 'path_later', due: true };
    state.storyFlags = { path_owed: true, path_later: true };
    state.flagAt = { path_owed: 500, path_later: 520 };
    state.time = 700;
    assert.equal(engine.dueFollowUp([later, owed])?.id, 'owed', 'not the oldest first');
    assert.equal(engine.dueFollowUp([owed, later])?.id, 'owed', 'the order of the pool decides');

    // The night forgets the minutes: freshDay() holds the field, the carry does not.
    assert.deepEqual(freshDay().flagAt, {}, 'flagAt is not a field of the day');
    const week = readFileSync(new URL('../src/engine/engine_week.js', import.meta.url), 'utf-8');
    assert.ok(!week.includes('flagAt'), 'the week carries the minutes over a night: yesterday\'s flag would have to wait again');

    // The lunch break has a draw of its own, and both simulators a hand copy.
    const events = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    const lunch = events.slice(events.indexOf('triggerLunch: async function'), events.indexOf('renderTerminal(randomLunch'));
    assert.match(lunch, /this\.dueFollowUp\(/, 'the lunch break does not ask');
    for (const f of ['simulate-day.mjs', 'simulate-week.mjs']) {
        const sim = readFileSync(new URL(`../tools/${f}`, import.meta.url), 'utf-8');
        assert.equal(Number(sim.match(/const DUE_GAP = (\d+);/)?.[1]), engine.DUE_GAP, `${f}: another gap than the engine's`);
        assert.equal(sim.match(/dueFollowUp\(/g)?.length, 2, `${f}: the action pools and the lunch break both ask`);
    }
});

await ok('On the stacked layout the terminal comes to the player', async () => {
    // At 375x812 the page is 1838px tall: the four action buttons sat at 1742
    // and the event at 358, so every action was scroll down, tap, scroll up to
    // read. The bar is pinned to the bottom edge there (app.css) and this
    // brings the event back up.
    const seen = [];
    const panel = { id: 'terminal', scrollIntoView: (opt) => seen.push(opt) };
    const realGet = globalThis.document.getElementById;
    const realMM  = globalThis.window.matchMedia;
    const bench = { ...ui, state, lesson: null, windowOverTerminal: () => false };
    try {
        globalThis.document.getElementById = (id) => (id === 'terminal' ? panel : realGet(id));
        globalThis.window.matchMedia = (query) => ({ matches: query === ui.PHONE_LAYOUT });

        assert.equal(bench.phoneLayout(), true, 'the stacked layout is not recognised');
        bench.showTerminal();
        await new Promise(r => setTimeout(r, 120));
        assert.equal(seen.length, 1, 'the event was not brought into view');
        // `start`, not `center`: an event card can be taller than the screen,
        // and centring it pushes its own title off the top.
        assert.equal(seen[0].block, 'start', 'a tall event card would lose its title');

        // A window over the terminal, and the page must not move behind it.
        seen.length = 0;
        bench.windowOverTerminal = () => true;
        bench.showTerminal();
        await new Promise(r => setTimeout(r, 120));
        assert.equal(seen.length, 0, 'the page was dragged around behind an open window');

        // Nor under an open mail. It covers the whole screen and answering it
        // is a decision of its own, so the page behind it stays where it is.
        seen.length = 0;
        bench.windowOverTerminal = () => false;
        state.isEmailOpen = true;
        bench.showTerminal();
        await new Promise(r => setTimeout(r, 120));
        assert.equal(seen.length, 0, 'the page was dragged around under an open mail');
        state.isEmailOpen = false;

        // Nor during the tutorial, which scrolls to its own target.
        seen.length = 0;
        bench.lesson = { isActive: true };
        bench.showTerminal();
        await new Promise(r => setTimeout(r, 120));
        assert.equal(seen.length, 0, 'the tutorial and the terminal fight over the page');

        // And nothing at all on the side-by-side layout, where the page has no
        // scroll to give.
        seen.length = 0;
        bench.lesson = null;
        globalThis.window.matchMedia = () => ({ matches: false });
        assert.equal(bench.phoneLayout(), false);
        bench.showTerminal();
        await new Promise(r => setTimeout(r, 120));
        assert.equal(seen.length, 0, 'the desktop layout scrolls after all');
    } finally {
        globalThis.document.getElementById = realGet;
        globalThis.window.matchMedia = realMM;
    }

    // A chat on the stacked layout grows with the page, and its outcome shuts
    // itself after a few seconds: the page has to follow it.
    try {
        const seen = [];
        const el = (id, top, bottom) => ({ id, getBoundingClientRect: () => ({ top, bottom }),
                                           scrollIntoView: (how) => seen.push([id, how.block]) });
        let phone = el('smartphone', 100, 900);
        const bar = el('action-bar', 700, 812);
        globalThis.document.getElementById = (id) => (id === 'smartphone' ? phone : id === 'action-bar' ? bar : realGet(id));
        globalThis.window.matchMedia = (query) => ({ matches: query === ui.PHONE_LAYOUT });
        globalThis.window.innerHeight = 812;
        const bench = { ...ui, state, windowOverTerminal: () => false, lesson: null };

        bench.followPhone(el('newest', 600, 780));
        assert.deepEqual(seen, [['smartphone', 'end']], 'the end of the chat stays behind the bar');
        seen.length = 0;
        bench.followPhone(el('newest', 150, 880));
        assert.deepEqual(seen, [['newest', 'start']], 'a long message loses its beginning');
        seen.length = 0;
        phone = el('smartphone', 100, 690);
        bench.followPhone(el('newest', 600, 680));
        phone = el('smartphone', 100, 900);
        bench.windowOverTerminal = () => true;
        bench.followPhone(el('newest', 600, 780));
        bench.windowOverTerminal = () => false;
        bench.lesson = { isActive: true };
        bench.followPhone(el('newest', 600, 780));
        bench.lesson = null;
        state.isEmailOpen = true;
        bench.followPhone(el('newest', 600, 780));
        state.isEmailOpen = false;
        globalThis.window.matchMedia = () => ({ matches: false });
        bench.followPhone(el('newest', 600, 780));
        assert.deepEqual(seen, [], 'the page moves for a chat that is in sight, covered, or not stacked');
    } finally {
        state.isEmailOpen = false;
        globalThis.document.getElementById = realGet;
        globalThis.window.matchMedia = realMM;
    }
    assert.match(readFileSync(new URL('../src/components/PhoneView.svelte', import.meta.url), 'utf-8'),
                 /engine\.followPhone\(node\.lastElementChild\)/, 'the chat no longer asks the page to follow');

    // The pinned bar covers the bottom of the screen, so "on screen" ends
    // where the bar begins. The tutorial asked the viewport instead, called a
    // target lying behind the bar visible and kept its scroll - and since a
    // highlighted target carries z-2500 it then drew ON TOP of the bar.
    try {
        const bar = { id: 'action-bar', getBoundingClientRect: () => ({ top: 700, bottom: 812 }),
                      contains: (el) => el?.id === 'btn-coffee' };
        globalThis.document.getElementById = (id) => (id === 'action-bar' ? bar : realGet(id));
        globalThis.window.matchMedia = (query) => ({ matches: query === ui.PHONE_LAYOUT });
        globalThis.window.innerHeight = 812;
        const bench = { ...ui, state };

        assert.equal(bench.usableBottom(), 700, 'the screen is still thought to end behind the bar');
        // A button INSIDE the pinned bar is on screen by definition. Scrolling
        // to "reveal" it aims at its natural place at the end of the page.
        assert.equal(bench.pinnedToScreen({ id: 'btn-coffee' }), true, 'a pinned button counts as scrollable again');
        assert.equal(bench.pinnedToScreen({ id: 'btn-team' }), false, 'everything counts as pinned');

        globalThis.window.matchMedia = () => ({ matches: false });
        assert.equal(bench.usableBottom(), 812, 'the side-by-side layout loses screen to a bar it does not pin');
        assert.equal(bench.pinnedToScreen({ id: 'btn-coffee' }), false, 'nothing is pinned without the stacked layout');
    } finally {
        globalThis.document.getElementById = realGet;
        globalThis.window.matchMedia = realMM;
    }

    // One breakpoint, two files. The engine asks a media query and the
    // stylesheet releases the page height - at exactly 1024 the old
    // `innerWidth < 1024` said desktop while the stylesheet said stacked.
    const css = readFileSync(new URL('../src/app.css', import.meta.url), 'utf-8');
    const width = ui.PHONE_LAYOUT.match(/max-width:\s*(\d+)px/);
    assert.ok(width, 'PHONE_LAYOUT is no longer a max-width query');
    assert.ok(css.includes(`@media (max-width: ${width[1]}px)`),
              `app.css has no @media (max-width: ${width[1]}px) - the two breakpoints have drifted apart`);
    const block = css.slice(css.indexOf(`@media (max-width: ${width[1]}px)`)).slice(0, 2000);
    assert.match(block, /#action-bar\s*\{[\s\S]*?position:\s*sticky/,
                 'the action bar is not pinned on the stacked layout');
    // scrollIntoView knows nothing about a sticky element, so the scrollport
    // has to be told where the bar is - otherwise every caller lands behind it.
    assert.match(block, /scroll-padding-bottom:/,
                 'nothing keeps a scrolled-to element clear of the pinned bar');

    // Every change of the terminal has to go through it, or the layout only
    // follows some of the time.
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const setter = uiSrc.slice(uiSrc.indexOf('_setTerminal: function'), uiSrc.indexOf('EVENT_CLASS:'));
    assert.match(setter, /this\.showTerminal\(\)/, '_setTerminal no longer brings the terminal into view');

    // The tutorial scrolls only to a target that is actually off screen: its
    // own targets are the bar's buttons, and centring a child of a pinned bar
    // carries the page to its very end.
    const tut = readFileSync(new URL('../src/tutorial.js', import.meta.url), 'utf-8');
    assert.match(tut, /if \(!onScreen\) targetEl\.scrollIntoView/,
                 'the tutorial centres targets that never left the screen');
    assert.match(tut, /engine\.pinnedToScreen\(targetEl\)/,
                 'the tutorial scrolls to reveal a button that is pinned on screen');
    assert.match(tut, /engine\.usableBottom\(\)/,
                 'the tutorial measures against the viewport instead of the usable screen');
});

await ok('A shuffled bag shows everything once before it repeats', async () => {
    const { drawIndex } = await import('../src/engine/draw_bag.js');
    store.clear();

    const first = Array.from({ length: 8 }, () => drawIndex('tst_bag', 8));
    assert.deepEqual([...first].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7],
                     'a cycle did not show every entry exactly once');
    // Shuffled, not counted off. The check above cannot see this at all - it
    // sorts before comparing, so it passes on 0,1,...,7 - and the Set it used
    // to be followed by could not fail either, since a set of eight distinct
    // numbers is what the sorted compare just proved. Order has to be looked
    // at. Across six bags rather than one, because a single shuffle IS the
    // identity once in 40,320; six in a row is that to the sixth.
    //
    // Held against 7,6,...,0, not 0,1,...,7: the bag is filled in order and
    // drawn with pop(), so an unshuffled one comes out BACKWARDS. The first
    // version of this check compared against ascending, passed on a Fisher-
    // Yates turned into a no-op, and proved nothing - the mutation probe is
    // the only reason that is not still the case.
    let shuffled = false;
    for (let i = 0; i < 6 && !shuffled; i++) {
        store.clear();
        const bag = Array.from({ length: 8 }, () => drawIndex('tst_order', 8));
        shuffled = bag.some((v, idx) => v !== 7 - idx);
    }
    assert.ok(shuffled, 'the bag counts off in order instead of shuffling');
    store.clear();
    Array.from({ length: 8 }, () => drawIndex('tst_bag', 8));   // emptied again for the refill below

    // Empty, so the next draw refills.
    const next = drawIndex('tst_bag', 8);
    assert.ok(next >= 0 && next < 8, 'the bag did not refill');

    // A pool that shrank between versions drops the indices it no longer has.
    store.clear();
    drawIndex('tst_shrink', 20);
    const after = Array.from({ length: 3 }, () => drawIndex('tst_shrink', 3));
    assert.ok(after.every(i => i >= 0 && i < 3), 'a stale index survived a shrunken pool');

    // Bags are a convenience, not state anything follows from: with no storage
    // at all the draw still answers.
    const realStore = globalThis.localStorage;
    try {
        globalThis.localStorage = { getItem() { throw new Error('nope'); }, setItem() { throw new Error('nope'); } };
        const blind = drawIndex('tst_bag', 5);
        assert.ok(blind >= 0 && blind < 5, 'a refused storage broke the draw');
    } finally { globalThis.localStorage = realStore; }

    // This test clears the store, and the two first-time hints live in it -
    // so the flags are put back rather than left for whichever later test
    // happens to trigger a mail or an emergency first.
    resetState();
});

await ok('The morning odds are still the share of the entries', () => {
    // The bag is per CATEGORY, and the category is drawn as an index into the
    // whole list - that line IS the distribution (60 of 118 mornings quiet).
    // One bag over all 118 would keep the odds only across a full cycle and
    // guarantee a late stretch with no quiet morning left in it.
    const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
    assert.match(src, /effect = DB\.moods\[Math\.floor\(Math\.random\(\) \* DB\.moods\.length\)\]\.effect/,
                 'the morning category is no longer drawn by its share of the list');
    assert.match(src, /drawIndex\('mood_' \+ effect, group\.length\)/,
                 'the morning text is no longer drawn from its category bag');
});

await ok('The day starter is a registered timer', () => {
    resetState();
    engine.setDifficulty('normal');
    assert.ok(state.bootTimer, 'the 500ms starter is untracked again');
    engine.clearDayTimers();
    assert.equal(state.bootTimer, null, 'clearDayTimers cannot reach it');
});

await ok('A headline ends with the clock that takes it down', () => {
    // Up to the pixel look nobody saw it: the classic line has no ground, so a
    // headline that had run through stood there as nothing. With its clock
    // stopped at the end of the day it stayed until the next one, and the
    // pixel look showed its empty strip over the end screen.
    resetState();
    state.activeNews = { msg: 'probe headline' };
    state.newsTimer = setTimeout(() => {}, 60000);
    engine.clearDayTimers();
    assert.equal(state.newsTimer, null);
    assert.equal(state.activeNews, null, 'the headline outlives the clock that removes it');
});

await ok('A headline runs in whole pixels of the screen, at a pace that can be read', () => {
    // Up to 7.2.2 it ran 118 px a second: beside the pixel in most pictures,
    // and its letters went blurred and sharp again twice a second.
    const at = (q, dpr) => Math.abs(q * dpr - Math.round(q * dpr)) < 1e-6;
    // the pixel look, the classic one, a phone, screens scaled by a quarter and a tenth
    for (const [left, strip, perChar, dpr] of [[338, 894, 12, 1], [286, 723, 7.8, 1], [33, 324, 7.8, 3], [338.4, 782, 12, 1.25], [159.3, 862, 7.8, 1.1], [16, 2000, 12, 1.5]]) {
        for (const chars of [51, 255, 385]) {
            const width = perChar * chars, r = tickerRun({ left, strip, width, chars, dpr });
            const one = (r.from - r.to) / r.steps, tag = `${strip}/${dpr}/${chars}`;
            assert.ok(at(one, dpr) && Math.round(one * dpr) === 1, `${tag}: a step is ${one * dpr} pixels of the screen`);
            assert.ok(at(left + r.from, dpr), `${tag}: it begins between two pixels`);
            const perPicture = r.steps / (r.ms / 1000) / 60;
            assert.ok(Math.abs(perPicture - Math.round(perPicture)) < 1e-6 && perPicture > 0.99, `${tag}: ${perPicture} pixels per picture`);
            const speed = (r.from - r.to) / (r.ms / 1000) / perChar;
            assert.ok(speed >= 5 && speed <= 11, `${tag}: ${speed.toFixed(1)} characters a second`);
            assert.ok(r.from >= strip - 1 && r.to <= -width + 1, `${tag}: it does not run from edge to edge`);
            assert.ok(r.ms < NEWS_MAX_MS, `${tag}: the clock takes it down before its end`);
            assert.ok(r.lead > 0 && r.lead < r.ms / r.steps, `${tag}: a picture on the edge between two steps`);
        }
    }
    // for less motion it stands in pages, and every word is on one of them
    const r = tickerRun({ strip: 782, width: 3060, chars: 255, still: true }), page = (r.from - r.to) / r.steps;
    assert.ok(r.steps < 10 && r.ms / r.steps > 4000, 'pages that jump by faster than they can be read');
    assert.ok(page < 782 - 48, 'a page begins where the last one had not ended');
    assert.ok(r.from - (r.steps - 1) * page + 3060 <= 782, 'the last page leaves words off');
});

await ok('A headline takes itself down, and stands while a pointer rests on it', () => {
    resetState();
    state.activeNews = { msg: 'probe headline' };
    ui.renderHeader.call({ state });
    assert.ok(state.newsTimer, 'nothing under a headline that never runs');
    ui.endNews.call({ state });
    assert.equal(state.activeNews, null);
    assert.equal(state.newsTimer, null);
    const src = readFileSync(new URL('../src/components/TerminalHeader.svelte', import.meta.url), 'utf-8');
    for (const part of ['{@attach fromAction(runs)}', 'tickerRun({', 'onfinish = () => engine.endNews()', "addEventListener('pointerenter', hold)", "addEventListener('pointerleave', letGo)",
        "matchMedia('(prefers-reduced-motion: reduce)')", 'left: at.left']) assert.ok(src.includes(part), `the header does without ${part}`);
    assert.doesNotMatch(src.slice(src.indexOf('news-strip')), /uppercase/, 'a paragraph in capitals');
});

await ok('A browser that refuses its storage still boots', async () => {
    // Some browsers throw on the mere mention of localStorage: site data
    // blocked, some private modes, third-party storage blocked for a game
    // embedded in somebody else's page. engine_state reads its settings while
    // the module LOADS, so the throw stopped every import behind it and the
    // start screen stood there with no button doing anything.
    const real = globalThis.localStorage;
    try {
        Object.defineProperty(globalThis, 'localStorage', {
            configurable: true,
            get() { throw new Error('storage denied'); },
        });
        const guard = await import('../src/storage_guard.js');
        assert.equal(guard.storageLost, true, 'the refusal went unnoticed');
        // What it puts in place has to behave like a Storage, or every reader
        // and writer of a setting breaks one line further on.
        localStorage.setItem('layer8_probe', 'x');
        assert.equal(localStorage.getItem('layer8_probe'), 'x');
        assert.equal(localStorage.getItem('layer8_never_written'), null);
        assert.equal(localStorage.length, 1);
        localStorage.removeItem('layer8_probe');
        assert.equal(localStorage.getItem('layer8_probe'), null);
    } finally {
        Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: real });
    }
});

await ok('An imported archive is held against its own shape', () => {
    // Until 6.4 the only check was "items is an array", and deepMerge walked
    // whatever came with it.
    const good = { items: ['donut'], achievements: ['ach_wolf'], stats: { daysStarted: 3 }, gala: null };
    assert.deepEqual(engine.cleanArchive(good), good, 'a sound archive did not survive');

    // Wrong shapes are dropped, not stored: the field stays at its default.
    const bent = engine.cleanArchive({ items: [], achievements: 'oops', stats: 5, seenEvents: {}, gala: null });
    assert.deepEqual(bent, { items: [], gala: null }, 'a bent field was taken as it came');

    // A name the archive does not have never reaches the merge.
    assert.deepEqual(engine.cleanArchive({ items: [], invented: 'x' }), { items: [] });

    for (const junk of [null, 'nope', 42, [], {}, { items: 'donut' }]) {
        assert.throws(() => engine.cleanArchive(junk), `${JSON.stringify(junk)} passed as an archive`);
    }

    // And the merge itself refuses the three names that are not data. Without
    // this, a crafted code reached Object.prototype - in a desktop build that
    // is a page with Node access.
    const payload = JSON.parse('{"items":[],"__proto__":{"polluted":"yes"}}');
    engine.deepMerge({ items: [] }, payload);
    assert.equal({}.polluted, undefined, 'an import wrote onto Object.prototype');
});

await ok('An import tells the cloud what it replaced, before the reload', async () => {
    // loadCloudSave UNITES rather than overwrites - rightly, the archive is
    // cumulative career data. So on the desktop the import undid itself: the
    // reload found the replaced career still in savegame.dat and handed it
    // back. The order is the whole fix, hence the source check below.
    const { platform } = await import('../src/platform.js');
    const realSave = platform.save;
    const sent = [];
    try {
        platform.save = (payload) => sent.push(payload);
        resetState();
        state.archive.items = ['donut'];
        engine.syncRun(true);
        assert.equal(sent.length, 1, 'a forced sync never reached the cloud');
        assert.deepEqual(sent[0].archive.items, ['donut'], 'the payload carries another archive');
    } finally { platform.save = realSave; }

    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    // Brace-matched, not sliced to the end of the file. engine_ui.js holds a
    // second location.reload() in another function, so a window running to
    // EOF was satisfied by THAT one: move the reload out of performImport
    // altogether and the order check still passed.
    const start = uiSrc.indexOf('performImport: function');
    assert.ok(start > -1, 'performImport is no longer where this check looks');
    let depth = 0, end = -1;
    for (let i = uiSrc.indexOf('{', start); i < uiSrc.length; i++) {
        if (uiSrc[i] === '{') depth++;
        else if (uiSrc[i] === '}' && --depth === 0) { end = i; break; }
    }
    assert.ok(end > start, 'performImport does not close where this check can find it');
    const block = uiSrc.slice(start, end);
    const sync = block.indexOf('engine.syncRun(true)');
    const reload = block.indexOf('location.reload()');
    assert.ok(sync > -1, 'the import no longer writes the cloud copy');
    assert.ok(reload > -1, 'the import no longer reloads, or does it somewhere else');
    assert.ok(sync < reload, 'the import reloads before it tells the cloud');
});

await ok('The chronicle unites by day, not by object', () => {
    // An entry carries a randomly drawn id, so two machines writing for the
    // same career day produce two objects that differ.
    const local = { chronicle: [{ day: 3, id: 'a' }, { day: 5, id: 'b' }] };
    const cloud = { chronicle: [{ day: 3, id: 'c' }, { day: 4, id: 'd' }] };
    const out = engine.mergeArchives(local, cloud);
    assert.equal(out.chronicle.length, 3, 'the same day survived twice');
    assert.equal(out.chronicle.find(e => e.day === 3).id, 'a', 'the local line did not win');
    assert.deepEqual(out.chronicle.map(e => e.day), [3, 4, 5], 'the book is out of order');

    // The cap belongs to the RESULT: it used to trim one per addition, so a
    // merged book simply stayed too long.
    const ten = (from) => ({ chronicle: Array.from({ length: 10 }, (_, i) => ({ day: from + i, id: 'x' })) });
    const big = engine.mergeArchives(ten(1), ten(20));
    assert.equal(big.chronicle.length, 12, 'a merged book grew past the cap');
    assert.equal(big.chronicle.at(-1).day, 29, 'the cap kept the oldest instead of the newest');
});

await ok('An overlay is never hidden past its scroll lock', () => {
    // showOverlay registers a scroll-lock holder and only hideOverlay releases
    // it. A raw classList left the mail in the set for the session, and body
    // kept overflow-hidden - which is precisely what both hotkey branches test.
    for (const file of ['engine_core.js', 'engine_week.js', 'engine_ui.js', 'engine_events.js']) {
        const src = readFileSync(new URL(`../src/engine/${file}`, import.meta.url), 'utf-8');
        const raw = src.match(/getElementById\('[a-z-]*modal'\)\??\.classList\.add\('hidden'\)/g);
        assert.equal(raw, null, `${file} hides a modal past hideOverlay: ${raw}`);
    }
    // And the meeting claims its one-shot BEFORE the await, not after.
    const weekSrc = readFileSync(new URL('../src/engine/engine_week.js', import.meta.url), 'utf-8');
    const body = weekSrc.slice(weekSrc.indexOf('triggerMeeting: async function'));
    assert.ok(body.indexOf('this.state.meetingDone = true;') < body.indexOf('await ensure'),
              'triggerMeeting sets its flag after the await again');
});

await ok('A chat comes in message by message, and its outcome stays until the player goes on', async () => {
    const { kindOf, isTheirs, lineWords, nodeWords, onItsWay, sentForm } = await import('../src/engine/chat.js');
    const { setLanguage: setTree } = await import('../src/data.js');
    await ensure('sidequests');
    const open = (id) => {
        resetState();
        state.time = 600;
        state.activeEvent = true;
        state.fastChat = false;
        state.currentPhoneEvent = DB.sidequests.find(e => e.id === id);
        engine.openPhone();
        return state.currentPhoneEvent;
    };
    const said = () => state.phone.messages.filter(m => m.side !== 'typing');
    const press = (n) => { const o = state.phone.options[n]; engine.handlePhoneChoice(o.t, o.next, o.rem, n); return o; };

    // the first message is there at once, the next one is on its way
    let ev = open('sq_phone_alpha');
    const root = ev.nodes.root.msgs;
    assert.ok(root.length > 2, 'the chat of the check has too few messages to show anything');
    assert.deepEqual([said().length, state.phone.coming, state.phone.options.length], [1, true, 0]);
    assert.equal(said()[0].side, 'sys');
    assert.equal(state.phone.messages.at(-1).side, 'typing', 'nobody is typing although the next message is somebody else\'s');
    engine.hurryPhone();
    assert.deepEqual(said().map(m => renderRecipe(m.text)), root.map(lineWords));
    assert.deepEqual([state.phone.coming, state.phone.options.length], [false, ev.nodes.root.opts.length], 'the answers do not come with the last message');
    assert.equal(renderRecipe(said()[1].sender), 'Markus');
    assert.ok(said()[1].img && !said()[2].img, 'the face belongs to whoever writes, not to the chat');

    // what he writes himself stands on his side, whoever began the chat
    press(1);
    assert.equal(state.phone.options.length, 0, 'answers on the screen while a message is on its way');
    engine.hurryPhone();
    assert.ok(said().some(m => m.side === 'out' && m.kind === 'me'), 'his own message comes out of somebody else\'s mouth');

    // the outcome is booked, stays, and costs its minutes when he goes on
    const o = press(0), res = ev.results[o.next], before = state.time;
    engine.hurryPhone();
    assert.deepEqual([said().at(-1).side, renderRecipe(said().at(-1).text)], ['end', res.txt]);
    assert.deepEqual([state.phone.outcome, state.phone.open, state.activeEvent, state.time], [o.next, true, true, before], 'the chat shuts itself');
    const told = [], log = engine.log;
    engine.log = (...line) => told.push(line);
    try { engine.leaveChat(); } finally { engine.log = log; }
    assert.deepEqual([state.phone.open, state.phone.outcome, state.activeEvent, state.time - before], [false, null, false, res.m]);
    assert.ok(told.some(([line, , tells]) => tells && renderRecipe(line)?.includes(res.txt)), 'the log says nothing of it');
    const at = state.time;
    engine.leaveChat();
    assert.equal(state.time, at, 'going on twice costs the minutes twice');
    engine.clearDayTimers();

    // what comes back before the outcome is told
    ev = open('sq_moral_bernd');
    engine.hurryPhone();
    const wipe = Object.entries(ev.results).find(([, r]) => r.msgs);
    state.phone.options = [{ t: 'x', next: wipe[0] }];
    press(0);
    engine.hurryPhone();
    assert.deepEqual(said().slice(-1 - wipe[1].msgs.length).map(m => m.side), [...wipe[1].msgs.map(l => (isTheirs(l) ? 'in' : 'sys')), 'end']);
    engine.clearDayTimers();

    // quick chats wait for nothing
    resetState(); state.fastChat = true; state.activeEvent = true;
    state.currentPhoneEvent = DB.sidequests.find(e => e.id === 'sq_phone_alpha');
    engine.openPhone();
    assert.deepEqual([said().length, state.phone.coming], [root.length, false]);

    // a message still on its way belongs to its chat: not to the next one
    open('sq_phone_alpha');
    const land = engine._phoneLand;
    open('sq_moral_bernd');
    const n = said().length;
    land();
    assert.equal(said().length, n, 'a message of the last chat lands in this one');
    engine.clearDayTimers();

    // a language switch in the middle: the rest of it comes in the new one
    const was = currentLanguage();
    open('sq_phone_alpha');
    try {
        await setTree(was === 'de' ? 'en' : 'de');
        await ensure('sidequests');
        engine.relocalisePhone();
        engine.hurryPhone();
        const now = DB.sidequests.find(e => e.id === 'sq_phone_alpha').nodes.root;
        assert.deepEqual(said().map(m => renderRecipe(m.text)), now.msgs.map(lineWords));
        assert.equal(state.phone.options[0].t, now.opts[0].t);
    } finally {
        await setTree(was);
        await ensure('sidequests');
    }
    engine.clearDayTimers();

    // a poll carries its choices as words of the tree and its votes as numbers
    ev = open('sq_egal_1');
    engine.hurryPhone();
    const poll = ev.nodes.root.msgs.find(l => l.poll), shown = said().filter(m => m.kind === 'poll');
    assert.equal(shown.length, ev.nodes.root.msgs.filter(l => l.poll).length);
    assert.equal(renderRecipe(shown[0].text), poll.poll);
    assert.deepEqual(shown[0].bars.map(b => [renderRecipe(b.choice), b.votes]), poll.bars);
    assert.ok(poll.bars.every(([choice]) => lineWords(poll).includes(choice)), 'the choices are left out where the words of a line are read');
    engine.clearDayTimers();
    // and a photo of somebody is their portrait
    const faces = DB.sidequests.flatMap(e => [...Object.values(e.nodes ?? {}), ...Object.values(e.results ?? {})]).flatMap(n => n.msgs ?? []).filter(l => l.pic?.[0] === '@');
    assert.ok(faces.length, 'nobody sends a photo of anybody');
    for (const l of faces) assert.ok(existsSync(new URL(`../public/assets/img/chars/${l.pic.slice(1)}.webp`, import.meta.url)), `${l.pic} has no portrait`);
    assert.match(readFileSync(new URL('../src/components/PhoneView.svelte', import.meta.url), 'utf-8'), /\{#if msg\.pic\[0\] === '@'\}<img src="assets\/img\/chars\/\{msg\.pic\.slice\(1\)\}\.webp"/);

    // the small rules
    assert.deepEqual(['text', 'me', 'sys', 'told', 'voice', 'file'].map(k => kindOf({ [k]: 'x' })), ['text', 'me', 'sys', 'told', 'voice', 'file']);
    assert.equal(kindOf({ pic: 'car', text: 'x' }), 'pic');
    assert.equal(nodeWords({ msgs: [{ pic: 'car', text: 'Ein Auto' }, { text: 'Da' }] }), 'Ein Auto\nDa');
    assert.deepEqual(sentForm('[Stummschalten]'), { text: '', deed: 'Stummschalten' });
    assert.deepEqual(sentForm('Na gut. [System: Datei senden]'), { text: 'Na gut.', deed: 'Datei senden' });
    assert.deepEqual(sentForm('Bin dabei'), { text: 'Bin dabei', deed: '' });
    for (const e of DB.sidequests) for (const node of Object.values(e.nodes ?? {})) (node.msgs ?? []).forEach((l, i, all) => {
        const ms = onItsWay(l, all[i - 1]);
        assert.ok(ms >= 500 && ms <= 1900, `${e.id}: a message takes ${ms} ms`);
    });

    // the keys: answers by their number, everything else by the confirm key
    const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const view = readFileSync(new URL('../src/components/PhoneView.svelte', import.meta.url), 'utf-8');
    assert.match(keys, /#app-actions button\[data-option\]'\)\);/, 'a number key presses "go on" or "show everything"');
    assert.match(keys, /#app-actions button\[data-continue\], #app-actions button\[data-hurry\]'\);\s*if \(chat && chat\.offsetParent !== null && !engine\.windowOverTerminal\(\)\)/);
    for (const mark of ['data-option', 'data-continue', 'data-hurry']) assert.equal(view.split(`<button ${mark} `).length, 2, `${mark} is on no button of the phone`);
    resetState();
});

await ok('The five stories told on the phone go on whatever he answers, and in a chat of their own', async () => {
    await ensure('sidequests');
    const seen = new Set();
    for (const story of ['adria', 'vertretung', 'jubel', 'egal', 'fotos']) {
        const first = DB.sidequests.find(e => e.id === `sq_${story}_1`);
        for (const [n, o] of first.nodes.root.opts.entries()) {
            resetState();
            Object.assign(state, { time: 540, dayActive: true, activeEvent: true, fastChat: true, currentPhoneEvent: first });
            engine.openPhone();
            engine.handlePhoneChoice(o.t, o.next, o.rem, n);
            engine.leaveChat();
            assert.equal(engine.dueFollowUp(DB.sidequests), null, `${first.id}/${o.next}: the next part comes on the very next click`);
            state.time = 540 + 7 * 60;
            const next = engine.dueFollowUp(DB.sidequests);
            assert.ok(next?.id.startsWith(`sq_${story}_2`), `${first.id}/${o.next} leads to ${next?.id}`);
            assert.deepEqual([next.kind, Object.keys(next.results).length], ['phone', 3]);
            seen.add(next.id);
        }
    }
    assert.equal(seen.size, 15, 'two answers lead to one and the same chat');
    resetState();
});

await ok('An answer costs the same at the terminal, in a mail and in a chat', () => {
    // Three places book an answer, and each had the formula to itself: the
    // chat's was missing until 8.1, so it cost the same on every level.
    const doors = {
        terminal: o => engine.resolveTerminal({ r: 'x', m: 0, ...o }, 'coffee'),
        mail: o => { state.isEmailOpen = true; state.emailOutcome = null; state.email = { id: 'probe', opts: [] }; engine.resolveEmail({ t: 'x', ...o }, false); },
        chat: o => {
            state.currentPhoneEvent = { id: 'probe', nodes: {}, results: { end: { txt: 'x', m: 0, ...o } } };
            state.phone = { open: true, notification: false, appName: '', messages: [], options: [{}], node: null };
            engine.handlePhoneChoice('x', 'end', null);
        },
    };
    const moved = (door, level, o) => {
        resetState();
        level();
        Object.assign(state, { fl: 60, al: 40, cr: 40 });
        doors[door](o);
        clearTimeout(state.phoneTypeTimer); engine.clearDayTimers();
        return [state.fl - 60, state.al - 40, state.cr - 40];
    };
    const friday = () => { engine.startWeek('hard'); state.week.dayIndex = 5; };
    // 20 aggro and 20 radar at laziness 60 (the radar times 1.3), and relief
    const up = { l: 5, a: 20, b: 20 }, down = { l: -5, a: -10, b: -15 };
    for (const door in doors) {
        assert.deepEqual(moved(door, () => { state.difficultyMult = 0.8; }, up), [5, 16, 21], `${door}, easy`);
        assert.deepEqual(moved(door, () => {}, up), [5, 22, 29], `${door}, normal`);
        assert.deepEqual(moved(door, friday, up), [5, 23, 29], `${door}, the Friday of a hard week`);
        assert.deepEqual(moved(door, friday, down), [-5, -10, -15], `${door}: relief is scaled`);
    }
    resetState();
});

await ok('Mails and items are drawn on the day curve', async () => {
    // The chart and the diary's peak both come out of statHistory, and the two
    // biggest sources of boss radar in the game were writing into neither: a
    // day whose spike came from ignored letters drew a flat line, and the
    // diary could then describe it as calm.
    resetState();
    state.isEmailOpen = true;
    state.email = { id: 'probe', opts: [] };
    const beforeMail = state.statHistory.length;
    engine.resolveEmail({ t: 'ignore', ignoreEmail: true, b: 10 }, false);
    assert.equal(state.statHistory.length, beforeMail + 1, 'the mail left no point behind');

    // The TIMED-OUT letter too - the branch the first pass missed, and the
    // laziest radar source of all. A fresh letter is an unanswered one, as
    // triggerEmail() makes it: the first is still on screen with its outcome.
    state.isEmailOpen = true;
    state.emailOutcome = null;
    state.email = { id: 'probe2', opts: [] };
    const beforeTimeout = state.statHistory.length;
    engine.resolveEmail(null, true);
    assert.equal(state.statHistory.length, beforeTimeout + 1, 'the expired mail left no point behind');

    resetState();
    await ensure('items');
    const movesStats = Object.keys(DB.items).find(id => {
        const use = DB.items[id].use;
        return use && !use.cooldown && (use.a || use.l || use.b);
    });
    assert.ok(movesStats, 'no usable item in the tree - this check has no subject');
    engine.grantItem(movesStats);
    state.pendingItem = movesStats;
    const beforeItem = state.statHistory.length;
    engine.confirmUseItem();
    assert.equal(state.statHistory.length, beforeItem + 1, 'the item left no point behind');
});

await ok('No component writes a finished sentence into the log', () => {
    // A log line holds an identity and renders at paint time, so it follows a
    // language switch. Four component lines were built with tf() instead and
    // stayed in whatever language they were clicked in - in a log where every
    // other line changed around them.
    const dir = new URL('../src/components/', import.meta.url);
    let checked = 0;
    for (const file of readdirSync(dir)) {
        if (!file.endsWith('.svelte')) continue;
        checked++;
        const src = readFileSync(new URL(file, dir), 'utf-8');
        assert.ok(!/engine\.log\(\s*tf?\(/.test(src),
                  `${file} logs a rendered sentence - it would freeze in the language it was written in`);
    }
    assert.ok(checked > 20, 'the component folder was not read at all');
});

await ok('A ticket warning does not swallow the end of the day', () => {
    // The one combination every other 16:30 test steps around by setting
    // ticketWarning beforehand: ONE action crosses closing time AND pushes the
    // pile to seven. Since the one-box-at-a-time rework the warning holds the
    // stage for its pass; closing it re-runs the chain (closeModal ->
    // updateUI), and reset()'s pendingEnd guard shows what that queues. The
    // second call below IS that re-run.
    resetState();
    state.ticketWarning = false;
    state.tickets = 7;
    state.time = 16 * 60 + 30;

    engine.checkEndConditions();
    assert.equal(state.ticketWarning, true, 'the warning did not fire at all');
    assert.equal(state.pendingEnd, null, 'an ending was queued behind the open warning box');

    engine.checkEndConditions();                 // the re-check on closing
    assert.ok(state.pendingEnd, 'the warning ate the chain and the day ran on');
    assert.equal(state.pendingEnd.cause, 'time');
});

await ok('The same holds for a week night', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 2;
    state.ticketWarning = false;
    state.tickets = 7;
    state.time = 16 * 60 + 30;

    engine.checkEndConditions();
    engine.checkEndConditions();                 // the re-check on closing
    assert.ok(state.pendingEnd, 'the night was skipped');
    assert.equal(state.pendingEnd.isNight, true);
});

await ok('The rage valve rescues without hiding closing time', async () => {
    resetState();
    await ensure('special');
    state.rageWarningReceived = false;          // the weekly valve is unspent
    state.al = 100;
    state.time = 16 * 60 + 30;

    engine.checkEndConditions();
    assert.ok(state.al < 100, 'the valve did not open - this proves nothing');
    assert.equal(state.pendingEnd, null, 'an ending was queued behind the valve box');

    engine.checkEndConditions();                 // the re-check on closing
    assert.ok(state.pendingEnd, 'the valve swallowed closing time');
    assert.equal(state.pendingEnd.cause, 'time');
});

await ok('Two thresholds in one action show two boxes, one after the other', async () => {
    // The regression the release review caught: with the chain falling
    // through, one action pushing BOTH al and cr to 100 painted the chef
    // warning straight over the rage valve's explanation - showModal owns a
    // single box. One box per pass now; the re-check brings the next.
    resetState();
    await ensure('special');
    state.rageWarningReceived = false;
    state.chefWarningReceived = false;
    state.al = 100;
    state.cr = 100;

    engine.checkEndConditions();
    assert.equal(state.rageWarningReceived, true, 'the valve did not take the first pass');
    assert.equal(state.chefWarningReceived, false, 'the chef warning painted over the valve box');

    engine.checkEndConditions();                 // the re-check on closing
    assert.equal(state.chefWarningReceived, true, 'the chef warning never got its turn');
    assert.equal(state.pendingEnd, null, 'a rescued day queued an ending anyway');
});

await ok('The streak break travels between two machines', () => {
    // streak and weekStreak are the two counters that legitimately FALL -
    // max() made a failed day vanish: the fail uploaded 0, the other machine
    // answered with its remembered 12, and the unbroken streak came back.
    const merged = engine.mergeArchives(
        { stats: { streak: 12, weekStreak: 3, daysSurvived: 50 } },
        { stats: { streak: 0,  weekStreak: 0, daysSurvived: 48 } });
    assert.equal(merged.stats.streak, 0, 'the streak break was eaten by max()');
    assert.equal(merged.stats.weekStreak, 0, 'the week streak break was eaten');
    assert.equal(merged.stats.daysSurvived, 50, 'a cumulative counter stopped uniting');
});

await ok('The legacy stamp cannot delete what this machine never touched', () => {
    // 6.1.0 readers use runSyncedAt only to DELETE a local run when the
    // payload's slot is empty. Sending Date.now() there kept the flagship bug
    // of this release alive across versions; the minimum of the two slot
    // stamps is the most a shared field can honestly claim.
    resetState();
    store.set('layer8_day', '{"savedAt":5000}');    // day live, week never played
    const p = engine.buildCloudPayload();
    assert.equal(p.runSyncedAt, 0, 'an untouched slot no longer protects the other machine');

    // Both slots really finished off: the shared stamp may clean up, but only
    // as far as the OLDER of the two.
    resetState();
    store.set('layer8_day_cleared', '3000');
    store.set('layer8_week_cleared', '9000');
    assert.equal(engine.buildCloudPayload().runSyncedAt, 3000);
});

await ok('A failed pool fetch rolls its claim back', () => {
    // Behaviourally unreachable in this harness (the pools are warm), so the
    // rollback is held against the source: the claim before the await guards
    // the double click, the rollback in the catch keeps the button alive.
    const weekSrc = readFileSync(new URL('../src/engine/engine_week.js', import.meta.url), 'utf-8');
    const meeting = weekSrc.slice(weekSrc.indexOf('triggerMeeting: async function'));
    assert.ok(/catch[\s\S]{0,400}?meetingDone = false/.test(meeting),
              'triggerMeeting keeps its claim on a failed fetch - the button dies');

    const coreSrc = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    const party = coreSrc.slice(coreSrc.indexOf('startParty: async function'));
    assert.ok(/catch[\s\S]{0,400}?pendingEnd = endData/.test(party),
              'startParty keeps its claim on a failed fetch - the gala button dies');
});

await ok('reset() shows a queued ending instead of going idle', () => {
    // Belt and braces for the same class: whatever queues an ending, the one
    // continue action that never looked now does.
    resetState();
    state.dayActive = true;
    state.pendingEnd = {
        title: { k: 'end.dayTitle' }, lead: { k: 'end.dayLead' },
        cause: 'time', outcome: 'survived', diaryKey: 'WIN', isWin: true,
    };
    calls.end = null;

    engine.reset();

    assert.ok(calls.end, 'reset() went idle with an ending waiting');
    assert.equal(state.pendingEnd, null, 'the ending was not consumed');
});

await ok('The reset buttons are re-dressed after a language switch', () => {
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const shell = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const html  = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');

    // The collision this rests on: the spans carry a data-i18n mark for their
    // resting text, and applyStaticStrings() writes EVERY mark on a switch -
    // over a soft-reset button that has to name the week, and over a hard
    // reset that may be armed and asking.
    for (const id of ['text-soft-reset', 'sub-soft-reset', 'text-hard-reset']) {
        const tag = html.match(new RegExp(`<span id="${id}"[^>]*>`));
        assert.ok(tag, `${id} is gone from the markup`);
        assert.ok(tag[0].includes('data-i18n='), `${id} lost its mark - this check has no subject any more`);
        assert.ok(uiSrc.includes(`getElementById('${id}')`), `${id} is not dressed from the engine any more`);
    }
    assert.ok(/dressResetButtons\s*:/.test(uiSrc), 'the dressing is no longer a method of its own');
    // Scoped to the handler's body, for the reason given at the item dialog.
    const onSwitch = shell.match(/onLanguageChange\(\(\) => \{([\s\S]*?)\n\}\);/)?.[1];
    assert.ok(onSwitch, 'the language-switch handler could not be read');
    assert.ok(/dressResetButtons\(\)/.test(onSwitch),
              'a language switch no longer re-dresses the reset buttons');
});
await ok('The mail log prints the number the bar actually moved', () => {
    resetState();
    // The laziness surcharge is what pulled the two apart: it is in the
    // applied value and was missing from the sentence.
    state.fl = 60;
    state.isEmailOpen = true;
    state.email = { id: 'probe', opts: [] };
    calls.logs = [];

    const before = state.cr;
    engine.resolveEmail({ t: 'ignore', ignoreEmail: true, b: 10 }, false);
    const moved = state.cr - before;

    const line = (calls.logs ?? []).find(l => l?.k === 'log.email.ignoredRadar');
    assert.ok(line, 'the radar line was not logged at all');
    assert.ok(moved > 10, 'the surcharge did not apply - this test would prove nothing');
    assert.equal(line.v.value, moved, 'the log and the bar report different numbers');
});
await ok('The excuse cap holds for the morning mood as well', () => {
    resetState();
    engine.startWeek('hard');                                   // a cap of 3
    state.excusesLeft = 3;
    engine.triggerMorningMood('excuse_plus');
    assert.equal(state.excusesLeft, 3, 'the cap was bypassed');

    engine.startWeek('hard');
    state.excusesLeft = 1;
    engine.triggerMorningMood('excuse_plus');
    assert.equal(state.excusesLeft, 2, 'below the cap it has to take effect');

    resetState();                                               // day mode: no cap
    state.excusesLeft = 9;
    engine.triggerMorningMood('excuse_plus');
    assert.equal(state.excusesLeft, 10);
});
await ok('The gala ending marks the week as survived', () => {
    resetState();
    engine.startWeek('normal');
    state.week.dayIndex = 5;
    state.isPartyMode = true; state.partyProgress = 12;
    engine.finishParty('party_finale_standard');
    assert.equal(calls.end?.isWeek, true, 'the header showed the day counter');
    // The gala is the SECOND way a week can end. Without these two fields the day
    // report below it fell back on its defaults and read "MONTAG (Genervt)" - on
    // a Friday, at every level.
    assert.equal(calls.end?.weekMode, 'normal', 'the week level does not travel across the gala');
    assert.equal(calls.end?.weekDay, 5, 'the weekday does not travel across the gala');
    assert.equal(state.archive.stats.weeksSurvived, 1);

    resetState();                                               // day mode stays a day
    state.isPartyMode = true; state.partyProgress = 12;
    engine.finishParty('party_finale_standard');
    assert.ok(!calls.end?.isWeek);
});
await ok("Achievements carry the grade of the week's condition", () => {
    resetState();
    engine.startWeek('hard');
    state.tickets = 0;
    engine.recordWeekResult('survived', 5);
    assert.ok(calls.achStufen.length >= 3);
    assert.ok(calls.achStufen.every(t => t === 3), `Stufen: ${calls.achStufen}`);
});
await ok('Quotas survive a resume', () => {
    resetState();
    engine.startWeek('normal');
    state.morningMoodShown = true;
    engine.spendContingent('coffee');
    engine.spendContingent('coffee');
    const before = engine.weekContingentLeft('coffee');
    engine.saveWeek();
    const slot = store.get('layer8_week');
    const snapshot = JSON.parse(JSON.stringify(state.archive.stats));
    resetState();
    state.archive.stats = snapshot;
    store.set('layer8_week', slot);
    engine.offerResume('week');
    engine.resumeDay();
    assert.equal(engine.weekContingentLeft('coffee'), before);
});

await ok('The meeting does not repeat in consecutive weeks', async () => {
    resetState();
    await ensure('meetings');
    state.archive.seenMeetings = [];
    const sequence = [];
    for (let w = 0; w < 6; w++) {
        Object.assign(state, freshDay(1.0));            // a new week, fresh usedIDs
        engine.startWeek('normal');
        state.week.dayIndex = 5;
        state.meetingDone = false;
        engine.triggerMeeting();
        await new Promise(r => setTimeout(r, 10));
        sequence.push(calls.terminal[0].id);
        engine.endWeek();
    }
    for (let i = 1; i < sequence.length; i++) {
        assert.notEqual(sequence[i], sequence[i - 1], `week ${i + 1} repeats the finale`);
    }
    // The memory must never empty the pool completely
    assert.ok(state.archive.seenMeetings.length < DB.meetings.length);
});

await ok('The streak is kept apart by mode', () => {
    resetState();
    engine.startWeek('normal');
    engine.recordDayResult('survived');
    engine.recordDayResult('survived');
    assert.equal(state.archive.stats.streak ?? 0, 0, 'week days do not count towards the day streak');

    engine.recordWeekResult('survived', 5);
    engine.recordWeekResult('survived', 5);
    assert.equal(state.archive.stats.weekStreak, 2);
    assert.equal(state.archive.stats.weekStreakBest, 2);

    engine.recordWeekResult('rage', 3);                         // a failure breaks the streak
    assert.equal(state.archive.stats.weekStreak, 0);
    assert.equal(state.archive.stats.weekStreakBest, 2, 'the record stands');

    engine.endWeek();                                           // day mode carries on counting on its own
    engine.recordDayResult('survived');
    assert.equal(state.archive.stats.streak, 1);
    assert.equal(state.archive.stats.weekStreak, 0);
});
await ok('The backpack cap holds, tools are deliberately exempt', async () => {
    resetState();
    engine.startWeek('easy');
    await ensure('items');
    const ids = Object.keys(DB.items);
    const consumables = ids.filter(i => !DB.items[i].quest && !DB.items[i].keep);   // nine of them
    const toolIds  = ids.filter(i => DB.items[i].keep && !DB.items[i].quest);

    // Consumables first, then tools until the cap is exceeded
    for (const id of consumables) engine.grantItem(id);
    for (const id of toolIds.slice(0, 4)) engine.grantItem(id);
    const countable = state.inventory.filter(i => !DB.items[i.id]?.quest).length;
    assert.ok(countable > 10, `tools have to be allowed past the cap (${countable})`);

    // One more consumable is turned away now
    const before = state.inventory.length;
    state.inventory = state.inventory.filter(i => i.id !== consumables[0]);
    engine.grantItem(consumables[0]);
    assert.ok(!state.inventory.some(i => i.id === consumables[0]),
        'with a full backpack no consumable may be added');

    // The night carries the state over unchanged
    const stand = state.inventory.length;
    engine.advanceWeekNight();
    assert.equal(state.inventory.length, stand);
});

await ok('The tutorial does not run on into week mode', () => {
    resetState();
    store.delete('sysadmin_tutorial_done');          // a first-time player
    let tutorialStarted = false;
    globalThis.tutorial = { isActive: false, start() { tutorialStarted = true; } };

    engine.setWeekDifficulty('normal');
    assert.equal(tutorialStarted, false, 'the week must not start the tutorial');
    assert.equal(state.week.active, true);
    assert.equal(state.tickets, 1, 'the starting condition itself stays untouched');

    delete globalThis.tutorial;
});

await ok('An import clears the week slot as well', () => {
    // Source-level check: performImport lives in engine_ui and needs the DOM,
    // but the order can be pinned down here. Without clearWeek() a foreign
    // archive would meet a running week.
    const src = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    // Anchored on the function's END rather than a fixed width: a comment
    // added inside the import once pushed clearDay past the old 4000-char
    // window and this check cried wolf.
    const i = src.indexOf('performImport');
    const end = src.indexOf('closeSettings', i);
    const block = src.slice(i, end > i ? end : i + 8000);
    assert.ok(block.includes('engine.clearDay()'), 'clearDay is missing');
    assert.ok(block.includes('engine.clearWeek()'), 'clearWeek is missing - the week survives the import');
});

// ------------------------------------------------------- side theatres
console.log('Chronicle, intranet, noticeboard:');
await ok('The career view sees week-only players too', () => {
    resetState();
    state.archive.stats = {
        weeksStarted: 3, weeksSurvived: 2, weeksRageQuit: 1, weeksFired: 0,
        survived_week_normal: 11, weekStreak: 2, weekStreakBest: 2,
        weekVentSaves: 2, weekWarningsChef: 1, daysStarted: 15,
    };
    const k = engine.careerStats();
    assert.equal(k.survived, 11, 'survived week days are missing');
    assert.equal(k.rage, 1);
    assert.equal(k.streakBest, 10, 'two weeks are ten days');
    assert.equal(k.ventSaves, 2, 'the week valves are missing from the personnel file');
    assert.equal(k.warningsChef, 1, 'the week warnings are missing from the personnel file');

    // And in day mode it stays unchanged
    resetState();
    state.archive.stats = { daysSurvived: 7, daysRageQuit: 2, streakBest: 4 };
    const t = engine.careerStats();
    assert.equal(t.survived, 7);
    assert.equal(t.rage, 2);
    assert.equal(t.streakBest, 4);
});
await ok('The company chronicle stays tellable for week players', () => {
    resetState();
    state.archive.stats = { survived_week_normal: 11, weeksRageQuit: 1, daysStarted: 15 };
    // Since 6.0 the composer returns an id and the numbers, not a sentence -
    // the words live in data_lore.js. What matters here is unchanged: a week
    // player must not fall through to an empty chronicle.
    const picked = engine.composeChronicleLine();
    assert.ok(picked && picked.id, 'the chronicle falls back on no line for week players');
    assert.ok(DB.lore.lines[picked.id], `unknown chronicle id: ${picked.id}`);
});

await ok('A chronicle line gets its figures filled in', () => {
    resetState();
    state.archive.chronicle = [
        { day: 3, id: 'rage_many_a', vars: { rage: 4 } },
        { day: 2, text: 'An entry from 5.0, with no id' }
    ];
    const entries = engine.chronicleEntries();
    assert.equal(entries.length, 1, 'the entry with no id is not discarded');
    assert.ok(entries[0].text.includes('4'), 'the figure was not filled in');
    assert.ok(!entries[0].text.includes('{rage}'), 'the placeholder is still there');
});
// The noticeboard (8.2): what hangs there follows from the run, the day and the
// answers, and nothing he does at it moves a note.
{
    const { HUNG, OWN, OWN_GIVES, LISTS, LIST_GIVES, SLIPS, SLIP_GIVES, SAGAS, EMPTY, PINNED_AFTER,
            GENERAL, hungOf, wallOf, ownOf, listOf, sagaOf, freshBoard, mergeBoard, boardNews, dueKeys } = boardRules;
    await ensure('board');
    const T = (over = {}) => ({ seed: 1, day: 0, note: 0, story: 0, ...over });
    const wall = (over = {}) => wallOf(DB.board, { turn: T(), time: 600, answers: {}, board: freshBoard(), ...over });
    const inWeek = (dayIndex) => ({ week: { active: true, dayIndex } });

    await ok('A note about an answer hangs an hour later, that day and the next, and on no other answer', () => {
        for (const [id, from] of Object.entries(HUNG)) for (const way of from) {
            const [ev, key] = way.split('/'), ids = (answers, day, time) => hungOf(answers, { day, time }).map(n => n.id);
            const given = { [ev]: [2, key ?? 0, 600] };
            assert.ok(!ids(given, 2, 600 + PINNED_AFTER - 1).includes(id), `${id} hangs before anybody can have written it`);
            for (const [day, time] of [[2, 600 + PINNED_AFTER], [2, 980], [3, 480]]) assert.ok(ids(given, day, time).includes(id), `${way} does not bring ${id} (day ${day}, ${time})`);
            assert.ok(!ids(given, 4, 480).includes(id), `${id} hangs there for ever`);
            if (key != null) assert.ok(!ids({ [ev]: [2, 'x', 600] }, 3, 480).includes(id), `${id} hangs whatever he answered`);
        }
        // too late for today: the next morning, and then that whole day
        const late = { cof_dance_1: [2, 1, 960] };
        assert.deepEqual([hungOf(late, { day: 2, time: 989 }).length, hungOf(late, { day: 3, time: 480 }).length, hungOf(late, { day: 4, time: 700 }).length], [0, 1, 1]);
        // the newest in front, and six at the most
        const ways = Object.values(HUNG).map(([w]) => w.split('/')).filter(([ev], i, all) => all.findIndex(x => x[0] === ev) === i);
        const many = Object.fromEntries(ways.slice(0, 9).map(([ev, key], i) => [ev, [1, key ?? 0, 480 + i]]));
        const up = hungOf(many, { day: 1, time: 900 });
        assert.equal(up.length, 6);
        assert.deepEqual(up.map(n => n.at), up.map(n => n.at).sort((a, b) => b - a), 'the newest does not hang in front');
    });

    await ok('The wall is the same whenever he looks, most of it is yesterday’s, and every note gets its turn', () => {
        const seen = new Set(), general = (w) => w.map(n => n.id).filter(id => GENERAL.includes(id));
        for (let r = 0; r < 60; r++) {
            const at = (day, more) => wall({ turn: T({ seed: r + 1 }), ...inWeek(day), ...more });
            assert.deepEqual(at(2), at(2), 'two looks, two walls');
            for (let day = 1; day <= 5; day++) {
                const w = at(day);
                assert.equal(new Set(w.map(n => n.id)).size, w.length, 'a note hangs twice');
                assert.equal(w[Math.min(2, w.length - 1)].id === EMPTY || w[0].id === EMPTY, true, 'his empty sheet is not among the first');
                assert.equal(general(w).length, 7, 'a quiet day has seven general notes');
                general(w).forEach(id => seen.add(id));
                if (day > 1) assert.equal(general(w).filter(id => general(at(day - 1)).includes(id)).length, 4, 'the morning does not change three of them');
                assert.ok(w.some(n => LISTS.includes(n.id)) && w.some(n => SAGAS.includes(n.id)), 'the list or the quarrel is missing');
            }
            const answers = Object.fromEntries(Object.values(HUNG).map(([way]) => way.split('/')).slice(r, r + 8).map(([ev, key]) => [ev, [1, key ?? 0, 480]]));
            assert.equal(general(at(1, { answers, time: 900 })).length, 4, 'what happened leaves no room for the rest');
        }
        assert.deepEqual(GENERAL.filter(id => !seen.has(id)), [], 'a general note never hangs');
        // the quarrel grows by an answer a day, in the day mode as well
        [0, 1, 2, 3, 4].forEach(story => assert.equal(wall({ turn: T({ story }) }).find(n => SAGAS.includes(n.id)).answers, story));
        assert.equal(new Set(SAGAS.map((_, i) => sagaOf(T({ story: 5 * i }), 0).id)).size, SAGAS.length, 'one of the quarrels comes twice before the rest has been');
        for (const [kind, ids] of Object.entries(OWN)) assert.deepEqual([0, 5].flatMap(day => [1, 2, 3, 4, 5].map(d => ownOf(T({ seed: 9, day }), d).find(o => o.kind === kind).id)).sort(), [...ids].sort(), `${kind}: the same note twice in two weeks`);
        assert.equal(new Set([1, 2, 3, 4, 5].map(d => listOf(T({ seed: 9 }), d))).size, 5, 'the same list twice in a week');
    });

    await ok('What he does at the board counts once a day, moves no note, and is never the last straw', async () => {
        const start = () => { resetState(); engine.startWeek('normal'); state.turn = T(); Object.assign(state, { al: 40, cr: 40, fl: 40, time: 600, answers: { sq_sad_manager: [1, 0, 490] } }); };
        const now = () => wallOf(DB.board, state);
        const order = () => now().map(n => (n.own ? EMPTY : n.id));
        start();
        await engine.openBoard();
        const before = order(), offered = ownOf(state.turn, 1);
        assert.equal(engine.boardWrite(Object.values(OWN).flat().find(id => !offered.some(o => o.id === id))), false, 'a note the day does not offer');
        const { id, kind } = offered[0], bars = () => ({ a: state.al, b: state.cr, l: state.fl });
        const moved = (did, gives) => { const was = bars(); assert.equal(did(), true); for (const k of ['a', 'b', 'l']) assert.equal(bars()[k] - was[k], gives[k] ?? 0, k); assert.equal(did(), false, 'a second time on the same day'); };
        calls.logs = [];
        moved(() => engine.boardWrite(id), OWN_GIVES[kind]);
        moved(() => engine.boardSign(2), LIST_GIVES[2]);
        assert.deepEqual(state.board.lists[1], [listOf(state.turn, 1), 2, 600]);
        assert.equal(engine.boardTear('board_tango', 9), false, 'a slip that is not there');
        moved(() => engine.boardTear('board_tango', 1), SLIP_GIVES);
        assert.equal(engine.boardTears(SLIPS.find(x => x !== 'board_tango')), false, 'a second slip on the same day');
        assert.deepEqual(calls.logs.map(l => l.k), ['log.board.own', 'log.board.list', 'log.board.slip']);
        assert.deepEqual(order(), before, 'the wall rearranged itself under the mouse');
        assert.deepEqual(now().find(n => n.id === 'board_tango'), { id: 'board_tango', torn: 1, answers: 0 });

        // the answers come later, the last of them overnight if need be, and hang the day after
        const answers = (what) => { const n = now().find(x => (what === 'own' ? x.own : what === 'list' ? x.list?.opt === 2 : x.id === 'board_tango')); return n && (n.list ? +n.list.answered : n.answers); };
        for (const [time, want] of [[634, [0, 0, 0]], [635, [1, 0, 0]], [665, [1, 1, 0]], [680, [1, 1, 1]], [730, [2, 1, 1]]]) {
            state.time = time;
            assert.deepEqual(['own', 'list', 'slip'].map(answers), want, `at ${time}`);
        }
        state.week.dayIndex = 2; state.time = 480;
        assert.deepEqual(['own', 'list', 'slip'].map(answers), [2, 1, 1], 'what he did yesterday is gone in the morning');
        assert.ok(now().some(n => n.id === EMPTY) && now().some(n => n.list?.opt === null), 'the new day has no sheet or no list');
        // a slip torn yesterday, wherever its note would hang by itself: once, with its answer
        for (let r = 0; r < 30; r++) for (const slip of SLIPS) {
            const w = wall({ turn: T({ seed: r + 1 }), ...inWeek(2), board: { ...freshBoard(), slips: { [slip]: [3, 1, 600] } } }).filter(n => n.id === slip);
            assert.deepEqual(w, [{ id: slip, torn: 3, answers: 1 }], `the slip torn from ${slip} yesterday`);
        }
        state.week.dayIndex = 3;
        assert.deepEqual(['own', 'list', 'slip'].map(answers), [undefined, undefined, undefined], 'and it hangs there for ever');

        for (const set of [() => { state.isPartyMode = true; }, () => { state.pendingEnd = { isWin: true }; }]) {
            start(); set();
            assert.deepEqual([engine.boardWrite(id), engine.boardSign(0), engine.boardTear('board_tango', 0)], [false, false, false]);
        }
        for (const o of ownOf(state.turn, 1)) for (const opt of [0, 1, 2]) {
            start(); Object.assign(state, { al: 98, cr: 98 });
            engine.boardWrite(o.id); engine.boardSign(opt);
            assert.ok(state.al < 100 && state.cr < 100, 'a note was the last straw');
        }
        resetState();
    });

    await ok('The mark says what he has not read, and a look at the board takes it away', async () => {
        resetState(); engine.startWeek('normal'); state.turn = T();
        Object.assign(state, { time: 600, answers: { cof_dance_1: [1, 1, 500] } });
        assert.equal(boardNews(state), true);
        await engine.openBoard();
        assert.deepEqual(state.boardVisit.fresh, ['board_dancer']);
        assert.equal(boardNews(state), false, 'the mark stays');
        engine.boardWrite(ownOf(state.turn, 1)[0].id);
        assert.equal(boardNews(state), false, 'his own note is news to him');
        engine.closeBoard();
        assert.equal(state.boardVisit, null, 'the wall goes on being worked out behind a shut window');
        state.time = 640;
        assert.equal(boardNews(state), true, 'nobody tells him that he has an answer');
        await engine.openBoard();
        assert.deepEqual(state.boardVisit.fresh, [`${ownOf(state.turn, 1)[0].id}#0`]);
        engine.closeBoard();
        engine.boardTear('board_fax', 0);
        assert.deepEqual([(state.time = 719, boardNews(state)), (state.time = 720, boardNews(state))], [false, true], 'the answer to his slip is not announced');
        // unread and taken down: no mark for something that is not there
        state.board.seen = []; state.week.dayIndex = 4;
        assert.deepEqual(dueKeys(state), [], 'a mark for a note that no longer hangs');
        // both looks and the panel ask the same question
        for (const file of ['PanelDoors.svelte', 'stage/StageSigns.svelte']) assert.match(readFileSync(new URL(`../src/components/${file}`, import.meta.url), 'utf-8'), /boardNews\((state|game)\)/, file);
        resetState();
    });

    await ok('What he left at the board is saved, goes through the night, and stands in his file', async () => {
        const mine = { own: { 1: ['own_haiku', 600] }, lists: { 1: ['list_move', 2, 610] }, slips: { board_tango: [3, 1, 620] }, seen: ['board_dancer', 'own_haiku#0'] };
        assert.deepEqual(mergeBoard(JSON.parse(JSON.stringify(mine))), mine);
        for (const broken of [undefined, null, 7, 'x', [], { own: [], lists: 3, slips: null, seen: 'x' }, { own: { 1: ['gone', 5], 2: 'x', 3: ['own_haiku', 'x'] }, lists: { 1: ['list_move', 7, 5] }, slips: { own_haiku: [1, 1, 5], board_tango: ['x'] }, seen: [4] }])
            assert.deepEqual(mergeBoard(broken), freshBoard(), `a broken save: ${JSON.stringify(broken)}`);
        resetState();
        engine.startWeek('easy');
        Object.assign(state.board, mine);
        const saved = JSON.parse(JSON.stringify(snapshotDay(state)));
        assert.ok(!('boardVisit' in saved), 'an open window is saved');
        state.board = freshBoard();
        engine.applyRestoredDay(saved);
        assert.deepEqual(JSON.parse(JSON.stringify(state.board)), mine, 'the day slot loses the board');
        engine.applyRestoredDay({ time: 600 });
        assert.deepEqual(JSON.parse(JSON.stringify(state.board)), freshBoard(), 'a day of 8.2 does not load');
        const src = readFileSync(new URL('../src/engine/engine_week.js', import.meta.url), 'utf-8');
        assert.match(src, /board: prev\.board \?\? freshBoard\(\)/, 'the night does not hand it on');
        assert.equal(src.split('board: s.board').length - 1, src.split('lies: s.lies').length - 1, 'one of the ways into the night forgets the board');
        Object.assign(state.board, mine);
        await engine.openIntranet();
        assert.deepEqual(intranetPages().traces.pinned, [DB.board.find(n => n.id === 'own_haiku').title], 'the personnel file knows nothing of it');
        engine.closeIntranet();
        // both simulators play it
        for (const file of ['simulate-day.mjs', 'simulate-week.mjs']) assert.match(readFileSync(new URL(`../tools/${file}`, import.meta.url), 'utf-8'), /board: portal\.freshBoard\(\)/, file);
        resetState();
    });
}

await ok('The door table describes both scenes as they are written', async () => {
    // backfillDoors() reads a find by option INDEX, so a
    // rewritten scene would quietly hand the window to whoever took another
    // answer, or to nobody.
    const pools = ['coffee', 'server', 'calls', 'sidequests', 'reputation'];
    await ensure(...pools);
    for (const [door, d] of Object.entries(DOORS)) {
        const scene = pools.flatMap(p => DB[p] ?? []).find(ev => ev.id === d.event);
        assert.ok(scene, `${d.event} is gone - the ${door} has no scene left`);
        assert.equal(scene.opts.length, d.count, `${d.event} has ${scene.opts.length} answers, DOORS says ${d.count}`);
        assert.equal(scene.opts[d.option].r, `CMD:OPEN_${door.toUpperCase()}`,
            `${d.event} answer ${d.option} no longer opens the ${door}`);
    }
});

await ok('A scene finds its window once, and the side panel keeps it', async () => {
    await ensure('coffee', 'sidequests', 'board', 'intranet', 'portal');
    const scenes = { intranet: ['sidequests', 'sidequest'], board: ['coffee', 'coffee'] };
    for (const [door, [pool, type]] of Object.entries(scenes)) {
        resetState();
        engine.startWeek('easy');
        const opt = DB[pool].find(ev => ev.id === DOORS[door].event).opts[DOORS[door].option];
        const find = { k: `log.door.${door}` };
        calls.logs = [];
        engine.resolveTerminal(opt, type);
        await new Promise(r => setTimeout(r, 0));     // the window opens after its pool
        assert.deepEqual(state.archive.doors, [door], `the ${door} was not kept for the side panel`);
        const at = calls.logs.findIndex(l => l.k === find.k);
        assert.ok(at > 0, `nobody is told where the ${door} went`);
        assert.equal(calls.logs[at - 1].k, `event.cmd.${door}`, 'the hint stands before the result it explains');
        assert.equal(calls.termResult.door, door, `the card does not say that the ${door} is open from now on`);
        assert.ok(door === 'intranet' ? state.intranetOpen : openOverlays.has('board-modal'),
            `the scene no longer opens the ${door}`);
        assert.equal(state[`${door}Visited`], true, 'the diary does not hear of the scene');

        calls.logs = [];
        engine.resolveTerminal(opt, type);
        assert.ok(!calls.logs.some(l => l.k === find.k) && !calls.termResult.door, `the ${door} is announced a second time`);
        assert.deepEqual(state.archive.doors, [door], 'a second find was written down twice');
    }
});

await ok('A find is read out of the answers taken as well', () => {
    const mask = (d, bit) => (d.count << 16) | (1 << bit);
    resetState();
    state.archive.seenOptions = {
        [DOORS.board.event]: mask(DOORS.board, DOORS.board.option),
        [DOORS.intranet.event]: mask(DOORS.intranet, (DOORS.intranet.option + 1) % DOORS.intranet.count),
    };
    store.set(KEYS.archive, JSON.stringify(state.archive));
    state.archive.doors = [];
    engine.loadSystem();
    assert.deepEqual(state.archive.doors, ['board'], 'loading the archive does not backfill the finds, or backfills the wrong answer');

    // A mask written against another option count is a rewritten scene: its
    // bits name other answers, so they prove nothing.
    resetState();
    state.archive.seenOptions = { [DOORS.board.event]: ((DOORS.board.count + 1) << 16) | (1 << DOORS.board.option) };
    engine.backfillDoors();
    assert.deepEqual(state.archive.doors, [], 'a mask from a rewritten scene was believed');
});

await ok('Two machines keep both finds', () => {
    const out = engine.mergeArchives({ doors: ['board'] }, { doors: ['intranet', 'board'] });
    assert.deepEqual(out.doors, ['board', 'intranet'], 'the merge loses a window one machine had found');
});

await ok('A find outlives the day, the week and the run', async () => {
    resetState();
    engine.startWeek('easy');
    engine.openFromScene('board');
    engine.startWeek('hard');
    assert.deepEqual(state.archive.doors, ['board'], 'a new week shuts the noticeboard');
    const kept = JSON.parse(store.get(KEYS.archive)).doors;
    state.archive.doors = [];
    engine.loadSystem();
    assert.deepEqual([kept, state.archive.doors], [['board'], ['board']], 'the page loaded again has forgotten the find');
    assert.deepEqual(freshArchive().doors, [], 'a new career starts with a window open');
});

await ok('While a window is shut its scene comes sooner, and not once it is open', async () => {
    await ensure('coffee', 'sidequests');
    const dice = Math.random;
    try {
        for (const [door, d] of Object.entries(DOORS)) {
            const pool = DB[door === 'board' ? 'coffee' : 'sidequests'].filter(ev => !ev.reqStory);
            resetState();
            state.archive.doors = [];
            Math.random = () => DOOR_CHANCE - 0.001;
            assert.equal(engine.pickFromPool(pool).id, d.event, `nothing brings the scene of the ${door}`);
            assert.notEqual(engine.pickFromPool(pool.filter(ev => ev.id !== d.event)).id, d.event, 'a scene of this run is brought again');
            state.fled = { [d.event]: { x: 0, w: 0, v: 0, at: 0, d: 0, owed: false } };
            assert.equal(engine.finderScene(pool), null, 'he has just run from it, and there it is again');
            state.fled = {};
            Math.random = () => DOOR_CHANCE;
            assert.equal(engine.finderScene(pool), null, 'it comes whatever the die says');
            Math.random = () => 0;
            state.archive.doors = [door];
            assert.equal(engine.finderScene(pool), null, `the ${door} is open, and its scene still pushes in`);
        }
    } finally { Math.random = dice; resetState(); }
});

await ok('A thing poked on every floor of the house earns Not My Department', () => {
    // the eight floors as the stage itself names them: a floor renamed or
    // added there would be one the achievement can never get
    const places = readFileSync(new URL('../stage/src/sim/places.js', import.meta.url), 'utf-8');
    const floors = JSON.parse(places.match(/export const FLOORS = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
    assert.deepEqual([...STAGE_FLOORS].sort(), [...floors].sort(), 'the bridge counts other floors than the stage has');

    resetState();
    for (const f of STAGE_FLOORS.slice(0, -1)) assert.equal(engine.stagePoked(f), true, `${f} was not counted`);
    assert.ok(!calls.achs.includes('ach_department'), 'seven floors earned it');
    assert.equal(engine.stagePoked(STAGE_FLOORS[0]), false, 'a floor was counted twice');
    assert.equal(engine.stagePoked('cellar'), false, 'a floor the house does not have was counted');
    assert.equal(state.archive.pokedFloors.length, 7);
    engine.stagePoked(STAGE_FLOORS.at(-1));
    assert.deepEqual(calls.achs, ['ach_department'], 'the eighth floor earned nothing, or more than it');
    // and the id is one both trees carry, with its picture (lint-assets holds the file)
    for (const lang of ['de', 'en']) {
        const tree = readFileSync(new URL(`../src/data/${lang}/data_achievements.js`, import.meta.url), 'utf-8');
        assert.match(tree, /id: "ach_department"[^}]*img: "assets\/img\/achievements\/ach_department\.svg"/, `the ${lang} tree has no ach_department`);
    }

    // the floors are the career's: both machines keep theirs, a reset none
    const out = engine.mergeArchives({ pokedFloors: ['ug', 'eg'] }, { pokedFloors: ['roof', 'eg'] });
    assert.deepEqual(out.pokedFloors, ['ug', 'eg', 'roof'], 'the merge loses a floor one machine had');
    assert.deepEqual(freshArchive().pokedFloors, [], 'a fresh archive starts with floors');

    // only a poke the house answered counts: a thing busy with a moment of
    // its own plays no sound and must not count either
    const bridge = readFileSync(new URL('../src/engine/engine_stage.js', import.meta.url), 'utf-8');
    assert.match(bridge, /if \(sound\) \{ this\.playAudio\(sound\); this\.stagePoked\(hit\.floor\); \}/, 'the click no longer counts what the house answered');
});

await ok('Hubert watered and the rubber duck found are the career\'s, by its days', () => {
    resetState();
    const { archive } = state;
    Object.assign(archive, { wateredDays: [], duckDays: [] });
    archive.stats.daysStarted = 7;
    // the day has the same number before its first decision and after it, and
    // the house its weather: a page loaded again found another sky there
    assert.equal(engine.stageCareer().day, 8);
    const run = engine.stageDayOf().run;
    assert.equal(engine.stageKept('watered'), true, 'the first water of the day was not kept');
    engine.markDayStarted();
    assert.equal(engine.stageCareer().day, 8, 'the first decision moved the day');
    assert.equal(engine.stageDayOf().run, run, 'the first decision moved the weather');
    assert.equal(engine.stageKept('watered'), false, 'one day was kept twice');
    assert.equal(engine.stageKept('duck'), true);
    assert.equal(engine.stageKept('plane'), false, 'something nobody asks for was kept');
    assert.deepEqual([archive.wateredDays, archive.duckDays], [[8], [8]]);
    const career = engine.stageCareer();
    assert.deepEqual([career.watered, career.ducks], [[8], [8]], 'the stage is not told');
    career.watered.push(99);
    assert.deepEqual(archive.wateredDays, [8], 'the stage was handed the archive itself');
    // the next day, and no more of them than the stage asks about
    for (let day = 9; day < 30; day++) { state.dayActive = false; engine.markDayStarted(); engine.stageKept('watered'); }
    assert.equal(archive.wateredDays.at(-1), 29);
    assert.equal(archive.wateredDays.length, 12);
    // an archive from before them, both machines, and a fresh one
    delete archive.duckDays;
    assert.deepEqual(engine.stageCareer().ducks, []);
    assert.equal(engine.stageKept('duck'), true);
    const out = engine.mergeArchives({ duckDays: [3, 5], wateredDays: [1] }, { duckDays: [5, 6] });
    assert.deepEqual([out.duckDays, out.wateredDays], [[3, 5, 6], [1]], 'the merge loses a day one machine had');
    assert.deepEqual([freshArchive().wateredDays, freshArchive().duckDays], [[], []]);
    const bridge = readFileSync(new URL('../src/engine/engine_stage.js', import.meta.url), 'utf-8');
    assert.match(bridge, /mod\.onStageKept\?\.\(what => this\.stageKept\(what\)\);/, 'nobody hears what the player did for the house');
    // the week's film begins every day of it as it began, Hubert with it
    const film = readFileSync(new URL('../src/engine/engine_film.js', import.meta.url), 'utf-8');
    assert.match(film, /career: \{ \.\.\.today\.career, day: today\.career\.day - of\.weekDay \+ day \},/, 'Monday\'s Hubert is Friday\'s in the film');
    Object.assign(archive, { wateredDays: [], duckDays: [] });
    state.dayActive = false;
});

await ok('What the player watched the house do is kept, and the stage gets the career it asks for', () => {
    resetState();
    // only a line of the stage's lives is kept, and each once
    assert.equal(engine.stageObserved('life.egon.keys'), true, 'a first sighting was not kept');
    assert.equal(engine.stageObserved('life.egon.keys'), false, 'a sighting was kept twice');
    assert.equal(engine.stageObserved('room.kitchen'), false, 'a word of the stage that is no life was kept');
    assert.equal(engine.stageObserved(null), false);
    assert.deepEqual(state.archive.observed, ['life.egon.keys']);
    // the career's, like the floors: both machines keep theirs, a reset none
    const out = engine.mergeArchives({ observed: ['life.egon.keys'] }, { observed: ['life.egon.nap', 'life.egon.keys'] });
    assert.deepEqual(out.observed, ['life.egon.keys', 'life.egon.nap'], 'the merge loses what one machine had watched');
    assert.deepEqual(freshArchive().observed, [], 'a fresh archive starts with sightings');

    // the career handed to the day: only what the lives ask about (LIFE_ASKS),
    // and the run's counters, never its answers
    state.archive.stats = { daysStarted: 12, weeksStarted: 3 };
    state.archive.achievements = ['ach_keymaster', 'ach_department'];
    state.archive.seenEvents = ['sq_raum_phoenix_2b', 'cof_milk_1'];
    stageRun.mod = { LIFE_ASKS: ['ach_keymaster', 'sq_raum_phoenix_2b'] };
    try {
        assert.deepEqual(engine.stageCareer(), { days: 12, weeks: 3, badges: ['ach_keymaster'], seen: ['sq_raum_phoenix_2b'], observed: ['life.egon.keys'], day: 13, watered: [], ducks: [] });
    } finally { stageRun.mod = null; }

    // the bridge asks the stage only for what embed.js exports, and the
    // career goes into every day the stage starts
    const bridge = readFileSync(new URL('../src/engine/engine_stage.js', import.meta.url), 'utf-8');
    const embed = readFileSync(new URL('../stage/src/embed.js', import.meta.url), 'utf-8');
    for (const name of ['LIFE_ASKS', 'stageLifeBook', 'onStageObserved']) {
        assert.ok(bridge.includes(name), `the bridge no longer asks for ${name}`);
        assert.match(embed, new RegExp(`export (const|function) ${name}\\b`), `embed.js exports no ${name}`);
    }
    assert.match(bridge, /career: this\.stageCareer\(\),/, 'the day starts without the career');
    assert.match(bridge, /mod\.onStageObserved\?\.\(key => this\.stageObserved\(key\)\);/, 'nothing keeps what the stage reports watched');
    assert.match(embed, /setCareer\(a\[0\]\?\.career, a\[0\]\?\.seen\); startDay\(\.\.\.a\);/, 'the stage drops the career on its way in');
});

await ok('Behind the time card the house plays its evening, and whoever has a cold is blessed', () => {
    resetState();
    const srcAt = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf-8');
    /** One function of the engine's, from its name to the end of its body. */
    const fnBody = (text, name) => { const at = text.search(new RegExp(`^    (?:async )?${name}(?::|\\()`, 'm')); assert.ok(at >= 0, `no ${name}`); return text.slice(at, text.indexOf('\n    }', at)); };
    const body = globalThis.document?.body, run = { mod: stageRun.mod };
    const edges = [], marks = new Map();
    const list = { toggle: (n, on) => marks.set(n, on) };
    const had = body && Object.getOwnPropertyDescriptor(body, 'classList');
    if (body) Object.defineProperty(body, 'classList', { value: list, configurable: true });
    const measure = engine.stageMeasure;
    engine.stageMeasure = () => edges.push(state.stageEvening);
    try {
        // the bars and signs of the day step aside with the mark on the body
        engine.stageEveningOn(true);
        assert.equal(state.stageEvening, true);
        engine.stageEveningOn(false);
        assert.equal(state.stageEvening, false);
        assert.deepEqual(edges, [true, false], 'the stage measures its edges before the evening is known');
        if (body) assert.equal(marks.get('stage-evening'), false);
    } finally {
        engine.stageMeasure = measure;
        if (body) { if (had) Object.defineProperty(body, 'classList', had); else delete body.classList; }
        stageRun.mod = run.mod;
    }

    // it begins with what the stage says of the day's end, and is over with
    // the next morning and with the film, which has an ending of its own
    const bridge = srcAt('src/engine/engine_stage.js'), film = srcAt('src/engine/engine_film.js');
    assert.match(bridge, /evening = !!stageRun\.mod\.gameStage\.endDay\(\);/);
    assert.match(bridge, /this\.stageEveningOn\(evening\);/);
    assert.match(fnBody(bridge, 'stageBeginDay'), /this\.stageEveningOn\(false\);/, 'the evening goes on into the next morning');
    assert.match(fnBody(film, 'playFilm'), /this\.stageEveningOn\?\.\(false\);/, 'the film runs behind the evening');
    assert.match(srcAt('stage/src/embed.js'), /endDay\b[^\n]*stageEvening\(\)/, 'the stage no longer says whether it has an evening');

    // the card goes away and comes back with one button, and only while there
    // is a house to see; the way on stays the only continue
    const end = srcAt('src/components/EndScreen.svelte');
    assert.match(end, /const evening = \$derived\(game\.stageLive && game\.stageEvening\);/);
    assert.match(end, /\{#if evening\}<button type="button" class="go"[^\n]*end\.btn\.card[^\n]*end\.btn\.house/);
    assert.equal([...end.matchAll(/<button type="button" data-modal-continue\b/g)].length, 1, 'two buttons go on, or none');
    const css = srcAt('src/stage.css');
    for (const n of ['stage-evening', 'stage-late']) {
        assert.match(css, new RegExp(`\\.${n}\\b`), `${n} is dressed nowhere`);
        assert.ok(bridge.includes(`'${n}'`), `${n} is set nowhere`);
    }

    // a click on whoever has a cold: the sneeze is heard, and nobody is
    // poked with a bubble over it (stage/src/sim/cold.js)
    const embed = srcAt('stage/src/embed.js');
    assert.match(bridge, /const sneezes = hit\.cold \? stageRun\.mod\.blessStage\(hit\.cold\) : null;\n\s*if \(sneezes\) this\.playAudio\(sneezes\);/);
    assert.match(bridge, /else if \(hit\.who && !sneezes\) stageRun\.mod\.pokeStage\(hit\.who\);/);
    const said = embed.match(/export const blessStage = id => \(blessCold\(id, peopleOn\) \? '(\w+)' : null\);/);
    assert.ok(said, 'the stage blesses nobody');
    assert.match(srcAt('src/engine/engine_audio.js'), new RegExp(`^    ${said[1]}: \\(ctx, t, v\\)`, 'm'), `${said[1]} is no sound`);
});

await ok('Both windows are offered once found, but not at the gala and not in the lesson', () => {
    // the card says so in both looks: in the pixel look the log is folded away
    for (const card of ['ResultView', 'stage/StageResult']) assert.match(readFileSync(new URL(`../src/components/${card}.svelte`, import.meta.url), 'utf-8'), /<ResultPills [^\n]*door=\{view\.door\}/, card);
    const panel = readFileSync(new URL('../src/components/PanelDoors.svelte', import.meta.url), 'utf-8');
    const signs = readFileSync(new URL('../src/components/stage/StageSigns.svelte', import.meta.url), 'utf-8');
    assert.match(panel, /const doors = \$derived\(state\.isPartyMode \|\| state\.tutorialStep !== null \? \[\] : state\.archive\.doors \?\? \[\]\);/);
    assert.match(signs, /const doors = game\.isPartyMode \|\| lesson \? \[\] : game\.archive\.doors \?\? \[\];/);
    for (const [name, src] of [['the side panel', panel], ['the floor', signs]]) {
        for (const [door, open] of [['intranet', 'openIntranet'], ['board', 'openBoard']]) {
            const way = name === 'the floor' ? `doors\\.includes\\('${door}'\\) && \\{[^\\n]*engine\\.${open}\\(\\)`
                : `\\{#if doors\\.includes\\('${door}'\\)\\}\\{@render door\\([^\\n]*\\(\\) => engine\\.${open}\\(\\)`;
            assert.match(src, new RegExp(way), `${name} does not wait for the ${door} to be found`);
            assert.equal(src.split(`engine.${open}()`).length, 2, `${name} has a second way to the ${door}`);
        }
        assert.match(src, /portalNews\(/, `${name} does not say that the house has written something`);
        assert.ok(!/openFromScene|Visited/.test(src), `${name} writes the scene's diary note`);
    }
});

await ok('Discarding makes room and hits only that one item', async () => {
    resetState();
    engine.startWeek('easy');
    await ensure('items');
    const ids = Object.keys(DB.items);
    const consumables = ids.filter(i => !DB.items[i].quest && !DB.items[i].keep);
    const toolId  = ids.find(i => DB.items[i].keep && !DB.items[i].quest);
    const trophy  = ids.find(i => DB.items[i].quest);

    for (const id of consumables) engine.grantItem(id);
    engine.grantItem(toolId);
    if (trophy) engine.grantItem(trophy);
    const before = state.inventory.length;

    engine.discardItem(toolId);
    assert.equal(state.inventory.length, before - 1);
    assert.ok(!state.inventory.some(i => i.id === toolId), 'the tool is still in the backpack');
    assert.ok(state.inventory.some(i => i.id === consumables[0]), 'some other item was removed');

    // A trophy stays, whoever asks
    engine.discardItem(trophy);
    assert.ok(state.inventory.some(i => i.id === trophy), 'trophies must not be discardable');
});
await ok('The backpack\'s sheet has said it all: used at once, and the quick slots still ask', async () => {
    resetState();
    await ensure('items');
    const shown = [], real = engine.showOverlay;
    engine.showOverlay = (el) => { shown.push(typeof el === 'string' ? el : el?.id); return real.call(engine, el); };
    try {
        state.inventory = [{ id: 'energy', used: false }, { id: 'stressball', used: false }];
        state.fl = 50; state.al = 50; state.time = 600;
        engine.askUseItem('energy');
        assert.deepEqual(shown, ['item-confirm-modal'], 'the quick slots do not ask any more');
        assert.equal(state.pendingItem, 'energy');
        assert.equal(state.fl, 50, 'asked, and used in the same breath');
        engine.closeItemConfirm();
        engine.askUseItem('energy', true);
        assert.deepEqual(shown, ['item-confirm-modal'], 'a second window over the backpack');
        assert.equal(state.fl, 35);
        assert.equal(state.pendingItem, null);
        // the clock of an item is told in one place, and holds from the sheet too
        assert.equal(engine.itemWait('stressball'), 0);
        engine.askUseItem('stressball', true);
        assert.equal(engine.itemWait('stressball'), DB.items.stressball.use.cooldown);
        engine.askUseItem('stressball', true);
        assert.equal(state.al, 45, 'the ball was kneaded flat');
        assert.equal(engine.itemWait('cable'), 0, 'a thing without a clock waits');
    } finally { engine.showOverlay = real; }
    // and the button it asks with is the one the confirm key and the ring are on
    const sheet = readFileSync(new URL('../src/components/ItemSheet.svelte', import.meta.url), 'utf-8');
    assert.match(sheet, /id=\{alone \? 'item-confirm-use' : null\} data-modal-continue=\{alone \? '' : null\}/);
    // the window builds nothing until it is open, or sixty pictures load at once
    const view = readFileSync(new URL('../src/components/InventoryView.svelte', import.meta.url), 'utf-8');
    assert.match(view, /\{#if game\.inventoryOpen\}\s*<div class=\{\['backpack'/);
});
await ok('After discarding, one consumable fits again', async () => {
    resetState();
    engine.startWeek('easy');
    await ensure('items');
    const ids = Object.keys(DB.items);
    const consumables = ids.filter(i => !DB.items[i].quest && !DB.items[i].keep);
    const toolIds = ids.filter(i => DB.items[i].keep && !DB.items[i].quest);

    // Fill the backpack past the cap using tools
    for (const id of toolIds.slice(0, 10)) engine.grantItem(id);
    engine.grantItem(consumables[0]);
    assert.ok(!state.inventory.some(i => i.id === consumables[0]), 'precondition: the backpack is full');

    engine.discardItem(toolIds[0]);
    engine.grantItem(consumables[0]);
    assert.ok(state.inventory.some(i => i.id === consumables[0]),
        'after discarding there has to be room again');
});

// ------------------------------------------------- the vending machine (6.3)
// Kevin's dead machine on the third floor. What is held here is what the
// design promised: who gets there, when, what it costs, that one take is all a
// visit allows, and that the sheet on the glass fills over the weeks and
// travels between machines.
console.log('The vending machine:');
await ensure('sidequests', 'vending', 'items');
const kevinOne = DB.sidequests.find(e => e.id === 'sq_kevin_geheim_1');
const kevinTwo = DB.sidequests.find(e => e.id === 'sq_kevin_geheim_2');
const settle = () => new Promise(r => setTimeout(r, 0));   // openVending awaits the pool

await ok('Two parts: the chat, then the machine - and asking keeps you out', () => {
    // Until 6.3.0 there were three: Kevin showed the machine, and only a
    // second follow-up a night later opened the window. Three week days in a
    // row for one easter egg - 0.5 visits in twenty simulated weeks.
    assert.ok(kevinOne && kevinTwo, 'the chain is incomplete');
    assert.equal(DB.sidequests.some(e => e.id === 'sq_kevin_geheim_3'), false, 'the third part is back');
    const agreed = Object.values(kevinOne.results).filter(r => r.next === 'sq_kevin_termin');
    assert.equal(agreed.length, 1, "exactly one ending of Kevin's chat makes the appointment");
    assert.equal(kevinTwo.reqStory, 'sq_kevin_termin');
    assert.equal(kevinTwo.reqStoryAge, 1);
    // House rule 1, 'Nicht fragen, wer befüllt': the question is option 1.
    const doors = kevinTwo.opts.filter(o => o.r === 'CMD:OPEN_VENDING');
    assert.equal(doors.length, 1, 'one way into the machine');
    assert.notEqual(kevinTwo.opts[0].r, 'CMD:OPEN_VENDING', 'asking who restocks it must not open the window');
    assert.ok(kevinTwo.opts.every(o => !o.next && !o.loot), 'nothing follows the machine, and the roll comes only out of C4');
});

await ok('The machine is there from the next day on, and only in a week', () => {
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 2;
    engine.setStoryFlag('sq_kevin_termin');
    assert.equal(engine.storyGateOpen(kevinTwo), false, 'not on the day Kevin wrote');
    state.week.dayIndex = 3;
    assert.equal(engine.storyGateOpen(kevinTwo), true, 'the day after, it has to be there');

    resetState();                          // a single day has no "tomorrow"
    engine.setStoryFlag('sq_kevin_termin');
    assert.equal(engine.storyGateOpen(kevinTwo), false, 'a day run must not reach it');
});

await ok('The way in costs its minutes, the machine itself none', async () => {
    resetState();
    engine.startWeek('easy');
    state.time = 10 * 60;
    const door = kevinTwo.opts.find(o => o.r === 'CMD:OPEN_VENDING');
    engine.resolveTerminal(door, 'sidequest');
    await settle();
    assert.equal(state.vendingOpen, true, 'CMD:OPEN_VENDING did not open the window');
    assert.equal(state.time, 10 * 60 + door.m, 'the option has to charge its minutes');
    const before = state.time;
    engine.vendingTake('c4');
    engine.vendingDeliver();
    assert.equal(state.time, before, 'the crank must not move the clock');
    engine.closeVending();
    assert.equal(state.vendingOpen, false);
    assert.equal(state.vending, null, 'the visit has to be forgotten on closing');
});

await ok('House rule 2: one take per visit, whatever it was', async () => {
    resetState();
    engine.startWeek('easy');
    await engine.openVending();
    assert.equal(engine.vendingTake('magazine'), true);
    assert.equal(engine.vendingTake('c4'), false, 'a second take in the same visit');
    assert.equal(engine.vendingDeliver(), false, 'the roll fell although C4 was not the take');
    engine.closeVending();

    await engine.openVending();
    assert.equal(engine.vendingTake('nonsense'), false, 'an unknown take was accepted');
    assert.equal(engine.vendingTake('c4'), true, 'the unknown take used up the visit');
    assert.equal(engine.vendingDeliver(), true);
    assert.equal(engine.vendingDeliver(), false, 'the roll fell twice');
    assert.equal(state.inventory.filter(i => i.id === 'sandwich').length, 1);
    engine.closeVending();
});

await ok('Each take leaves its note in the knowledge book, C4 once the roll has landed', async () => {
    // One take per visit, three notes in the book: the gaps are the reason to
    // come back and take something else. Career flags only - a week story flag
    // here would be a flag nothing follows.
    await ensure('compendium');
    resetState();
    engine.startWeek('easy');
    state.archive.seenFlags = [];
    await engine.openVending();
    engine.vendingTake('magazine');
    assert.ok(state.archive.seenFlags.includes('vending_magazine'), 'reading the magazine left no note');
    assert.equal(state.storyFlags.vending_magazine, undefined, 'the take became a story flag of the week');
    engine.closeVending();

    await engine.openVending();
    engine.vendingTake('c4');
    assert.ok(!state.archive.seenFlags.includes('vending_c4'), 'C4 is known before the roll has landed');
    engine.vendingDeliver();
    assert.ok(state.archive.seenFlags.includes('vending_c4'), 'the roll landed and left no note');
    engine.closeVending();

    const entry = DB.compendium.find(e => e.id === 'vending');
    assert.ok(entry, 'the knowledge book has no entry for the machine');
    for (const flag of ['vending_magazine', 'vending_printout', 'vending_c4'])
        assert.ok(entry.notes.some(n => n.flag === flag), `no note asks for ${flag}`);
});

await ok('A day that ends with its windows open closes them', async () => {
    // Found by the 6.3 edge-case pass: a mail on a timer can drop over a
    // window, and answering it at 16:25 ends the day from up there. The
    // vending machine, the intranet, the noticeboard and the chronicle all
    // stood open the next morning.
    resetState();
    engine.startWeek('easy');
    await engine.openVending();
    state.intranetOpen = true;
    state.loreOpen = true;
    engine.showOverlay('board-modal');   // the board is a plain overlay, so it is opened as one
    // The excuse too (audit after 7.1): it stands above the end screen, and
    // its button spent an excuse and saved the finished day.
    engine.showOverlay('excuse-modal');
    // And the three that stand under it (8.1): the backpack was still open the
    // next morning when the phone's timer had ended the day.
    const under = ['inventory-modal', 'item-confirm-modal', 'team-modal'];
    for (const id of under) engine.showOverlay(id);
    let boardClosed = false;
    const closeBoard = engine.closeBoard;
    engine.closeBoard = function() { boardClosed = true; return closeBoard.call(this); };
    try {
        state.time = 16 * 60 + 31;
        engine.checkEndConditions();
        assert.ok(state.pendingEnd, 'closing time did not end the day');
        engine.finishGame();
    } finally { engine.closeBoard = closeBoard; }
    assert.equal(state.vendingOpen, false, 'the machine outlived the day');
    assert.equal(state.vending, null, 'the unspent take outlived the day');
    assert.equal(state.intranetOpen, false, 'the intranet outlived the day');
    assert.equal(state.loreOpen, false, 'the chronicle outlived the day');
    assert.ok(boardClosed, 'the noticeboard is not closed at the end of the day');
    assert.equal(engine.isOverlayOpen('excuse-modal'), false, 'the excuse stood over the end of the day');
    assert.deepEqual(under.filter(id => engine.isOverlayOpen(id)), [], 'a window stands behind the end of the day');
});

await ok('A mail waits for a window the player opened, and drops onto a notice', async () => {
    // Dropped on top of the excuse or the menu, a mail ran out on its timer
    // while the player sat there, and what it led to landed UNDER that
    // window: the written warning hidden and pressed away by Space, the end
    // of the day beneath an excuse that then saved the finished day.
    // Measured in the built game (audit after 7.1).
    resetState();
    await ensure('emails');
    store.set(KEYS.seenFirstMail, 'true');
    const wait = () => new Promise(r => setTimeout(r, events.MAIL_WAIT_MS + 100));
    try {
        for (const open of [() => engine.showOverlay('excuse-modal'), () => { state.loreOpen = true; }]) {
            state.emailPending = true;
            open();
            await engine.triggerEmail('mail_cake_2');
            assert.equal(state.isEmailOpen, false, 'a mail dropped onto a window the player opened');
            assert.equal(state.emailPending, true, 'the waiting mail gave up its place');
            await wait();
            assert.equal(state.isEmailOpen, false, 'the mail stopped waiting while the window stood');
            openOverlays.delete('excuse-modal');
            state.loreOpen = false;
            await wait();
            assert.equal(state.isEmailOpen, true, 'the mail never came once the window closed');
            clearTimeout(state.emailTimer);
            openOverlays.delete('email-modal');
            state.isEmailOpen = false;
        }

        // A notice does not hold it back: the mail stands above those.
        engine.showOverlay('modal-overlay');
        await engine.triggerEmail('mail_cake_2');
        assert.equal(state.isEmailOpen, true, 'a mail waited for a notice');
    } finally {
        clearTimeout(state.emailTimer);
        clearTimeout(state.emailDelayTimer);
        state.isEmailOpen = false;
        state.loreOpen = false;
    }
});

await ok('The music ducks once for the fall and comes back once', async () => {
    // The window calls duckMusic from a reactive effect, which may say the
    // same thing many times over; each repeat would start a fresh fade. And a
    // track that is not playing has nothing to duck - nor music switched off.
    const { audio } = await import('../src/engine/engine_audio.js');
    const fades = [];
    const track = { paused: false, volume: 0.2 };
    const box = {
        ...audio,
        state: { musicEnabled: true, musicVolume: 0.2, currentMusicTrack: 'day_1' },
        bgmTracks: { day_1: track },
        fadeTrack(key, target) { fades.push([key, +target.toFixed(3)]); },
    };
    const lvl = (f) => +(0.2 * audio.MUSIC_TRIM.day_1 * f).toFixed(3);
    box.duckMusic(false);
    assert.equal(fades.length, 0, 'un-ducking music that was never ducked started a fade');
    box.duckMusic(true); box.duckMusic(true);
    assert.deepEqual(fades, [['day_1', lvl(audio.DUCK.vending)]],
        'the duck has to fade once, to a fraction of the levelled volume');
    box.duckMusic(false); box.duckMusic(false);
    assert.deepEqual(fades[1], ['day_1', lvl(1)], 'the music has to come back to its own volume');
    assert.equal(fades.length, 2, 'the way back faded twice');

    // Two reasons at two depths (6.4). The narrator ducks the music while it
    // reads; the machine's fall ducks it much further. Whichever is deeper has
    // to win, and letting go of one while the other still holds must not bring
    // the music back up - that was the whole reason this stopped being a
    // boolean.
    fades.length = 0;
    box.duckMusic(true, 'narration');
    assert.deepEqual(fades, [['day_1', lvl(audio.DUCK.narration)]], 'speech does not duck the music');
    box.duckMusic(true, 'vending');
    assert.deepEqual(fades[1], ['day_1', lvl(audio.DUCK.vending)], 'the deeper reason did not win');
    box.duckMusic(false, 'narration');
    assert.equal(fades.length, 2, 'letting go of the shallower reason moved the volume');
    box.duckMusic(false, 'vending');
    assert.deepEqual(fades[2], ['day_1', lvl(1)], 'the music never came back');

    fades.length = 0;
    box.state.musicEnabled = false;
    box.duckMusic(true); box.duckMusic(false);
    assert.equal(fades.length, 0, 'music that is switched off was faded');
});

await ok('An interrupted line keeps its place; a stopped one does not', () => {
    // The mail is the one window that does not end the line it covers (6.4),
    // and the whole difference between the two is currentTime. Checked on the
    // module rather than through a window, because what has to hold is the
    // bookkeeping: a resume that fires without a pause, or after a hush,
    // would start a recording nothing on screen belongs to.
    const el = { paused: false, currentTime: 7.5, ended: false, src: 'a.opus',
                 pause() { this.paused = true; }, play() { this.paused = false; return Promise.resolve(); } };
    const box = { ...audio, ...voice, state, narrator: el, speaking: true,
                  bgmTracks: {}, gainNodes: {},
                  windowOverTerminal: () => false };
    state.narrationEnabled = true;
    state.narrationVolume = 0.8;

    box.pauseNarration();
    assert.equal(el.paused, true, 'the mail did not quieten the narrator');
    assert.equal(el.currentTime, 7.5, 'the pause rewound, so the scene would start over');
    assert.equal(box.interrupted, true, 'nothing recorded that the line is owed back');

    // isEmailOpen is still TRUE here, exactly as it is in the game: every
    // closing path hides the window first and clears the flag on the next
    // line. A resume that asked about it would never fire once.
    state.isEmailOpen = true;
    box.resumeNarration();
    state.isEmailOpen = false;
    assert.equal(el.paused, false, 'the line was never given back');
    assert.equal(el.currentTime, 7.5, 'the line came back at the wrong place');
    assert.equal(box.interrupted, false, 'still owed after it was paid');

    // A second close must not start anything.
    el.paused = true;
    box.resumeNarration();
    assert.equal(el.paused, true, 'a window that took nothing gave something back');

    // And a line thrown away stays thrown away: the player opened a window
    // over the mail, which ends the scene for good.
    box.speaking = true;
    el.paused = false;
    box.pauseNarration();
    box.hushNarration();
    assert.equal(box.interrupted, false, 'a hushed line is still waiting to be resumed');
    el.paused = true;
    box.resumeNarration();
    assert.equal(el.paused, true, 'a hushed line was resumed');

    // What the resume still has to refuse: a window the player opened over
    // the mail. That one ends the scene, flag or no flag.
    box.speaking = true; el.paused = false;
    box.pauseNarration();
    box.windowOverTerminal = () => true;
    el.paused = true;
    box.resumeNarration();
    assert.equal(el.paused, true, 'the line came back behind an open window');
    box.windowOverTerminal = () => false;

    // A mail arriving into SILENCE must owe nothing. The element keeps the
    // src of whatever it last played, so a pause that books a debt with
    // nothing running makes closing the mail replay a scene that is three
    // clicks in the past.
    box.speaking = false;
    el.paused = true;
    box.pauseNarration();
    assert.equal(box.interrupted, false, 'silence was recorded as an interrupted line');
    box.resumeNarration();
    assert.equal(el.paused, true, 'closing the mail replayed an old recording');
});

// The audit that followed the read-aloud button (01.11.2026). One bench for
// the three tests below: a fake element that records what it was asked to
// play, and a box with the real voice module on it. The file name a line asks
// for is its checksum, so `file()` tells the lines apart without a lookup.
const voiceBench = () => {
    const el = { paused: true, currentTime: 0, ended: false, src: '', volume: 1,
                 pause() { this.paused = true; },
                 play() { this.paused = false; return Promise.resolve(); } };
    const box = { ...audio, ...voice, state, narrator: el, speaking: false,
                  bgmTracks: {}, gainNodes: {}, volumeWorks: true,
                  windowOverTerminal: () => false };
    state.narrationEnabled = true;
    state.narrationVolume = 0.8;
    state.isEmailOpen = false;
    globalThis.document.hidden = false;
    const file = (text) => `${voiceHash(text)}.opus`;
    const playing = () => (el.paused ? null : el.src.split('/').pop());
    return { el, box, file, playing };
};

await ok('A mail that drops onto the excuse window gives the excuse its voice back', () => {
    // The excuse (7.1) is the voice of a window the PLAYER opened, and such a
    // window used to end everything owed on a resume - right for a scene
    // underneath it, wrong for the window's own line. A mail drops on its
    // timer onto whatever is open, so it paused the excuse, and closing the
    // mail threw the rest of it away while the excuse stood there unfinished.
    const { box, file, playing } = voiceBench();
    const open = (id) => { (box._interruptions ??= new Set()).add(id); box.pauseNarration(); };
    const close = (id) => { box._interruptions.delete(id); box.resumeNarration(); };
    box.windowOverTerminal = () => true;          // the excuse window stands

    box.narrateWindow('My lasagne lid is not pressed down.', 'excuses');
    assert.equal(playing(), file('My lasagne lid is not pressed down.'), 'the excuse was not read');
    open('email-modal');
    assert.equal(playing(), null, 'the mail did not quieten the excuse');
    close('email-modal');
    assert.equal(playing(), file('My lasagne lid is not pressed down.'), 'the excuse lost its voice to a mail');

    // A terminal line paused under a window the player opened stays ended:
    // the screen behind is covered, which is what the old rule was for.
    box.hushNarration();
    box.windowOverTerminal = () => false;
    box.narrate('A scene.');
    box.windowOverTerminal = () => true;
    open('email-modal');
    close('email-modal');
    assert.equal(playing(), null, 'a scene came back behind a window the player opened');

    // And the excuses have their own switch.
    box.hushNarration();
    box.setNarrationKind('excuses', false);
    box.narrateWindow('My lasagne lid is not pressed down.', 'excuses');
    assert.equal(playing(), null, 'an excuse was read with its kind switched off');
    box.setNarrationKind('excuses', true);
    box.windowOverTerminal = () => false;
});

await ok('A chapter of the chronicle is read on its button and stopped on the second press', async () => {
    // The book's button (7.1) is asked for, like the read-aloud button: it
    // plays with the narrator switched off, and the glyph follows the chapter
    // being read - by index, so a second press on another chapter changes
    // the reading instead of stopping it.
    const { chapterNarration } = await import('../src/engine/spoken.js');
    await ensure('lore');
    const { box, file, playing } = voiceBench();
    box.windowOverTerminal = () => true;          // the book stands over the terminal
    const chapter = (i) => file(chapterNarration(DB.lore.chapters[i]));
    state.narrationEnabled = false;

    box.readChapter(0);
    assert.equal(playing(), chapter(0), 'the chapter was not read with the narrator switched off');
    assert.equal(state.narratingChapter, 0, 'the book does not know which chapter is being read');
    assert.equal(state.narrating, true, 'the glyph would not turn into a stop square');

    box.readChapter(2);
    assert.equal(playing(), chapter(2), 'a second chapter did not take over from the first');
    assert.equal(state.narratingChapter, 2);

    box.readChapter(2);
    assert.equal(playing(), null, 'a second press on the same chapter did not stop it');
    assert.equal(state.narrating, false, 'the stop square stayed after the reading ended');

    // Any other line clears the mark, or the book would show a chapter as
    // being read while an excuse plays.
    box.readChapter(1);
    state.narrationEnabled = true;
    box.narrateWindow('My lasagne lid is not pressed down.', 'sample');
    assert.equal(playing(), file('My lasagne lid is not pressed down.'));
    assert.equal(state.narratingChapter, null, 'a chapter stayed marked under another line');

    // A mail that drops into a chapter and is answered reads its outcome
    // over the pause, and the chapter comes back - as the chapter. Given back
    // without its mark (audit after 7.1), the glyph showed "read" while the
    // chapter played, and a press started it over instead of stopping it.
    box.readChapter(3);
    (box._interruptions ??= new Set()).add('email-modal');
    box.pauseNarration();
    box.narrateOverPause('Deleted without comment.', 'mails');
    box.giveBackLine();
    box._interruptions.delete('email-modal');
    box.resumeNarration();
    assert.equal(playing(), chapter(3), 'the chapter did not come back after the mail');
    assert.equal(state.narratingChapter, 3, 'the chapter came back without its mark');
    box.readChapter(3);
    assert.equal(playing(), null, 'a press on the chapter given back did not stop it');

    // Zero is silence, asked for or not.
    box.hushNarration();
    state.narrationVolume = 0;
    box.readChapter(1);
    assert.equal(playing(), null, 'a chapter was read at volume zero');
    state.narrationVolume = 0.8;
    state.narrationEnabled = true;
    box.windowOverTerminal = () => false;
});

await ok('A notice holds the screen behind it and hands it over on closing', () => {
    // Found by the audit: the written warning and the rage valve open from
    // checkEndConditions() INSIDE the click that produces the result, and
    // before the result is set. So the result was read out behind the
    // warning, and once the warning had a voice of its own, the result would
    // have cut it off a moment after it began.
    const { box, file, playing } = voiceBench();
    const open = (id) => { (box._interruptions ??= new Set()).add(id); box.pauseNarration(); };
    const close = (id) => { box._interruptions.delete(id); box.resumeNarration(); };

    open('modal-overlay');
    box.narrateWindow('The boss looms behind you.');
    box.narrate('Your hands are shaking, but you lift it.');
    assert.equal(playing(), file('The boss looms behind you.'), 'the result cut the warning off');
    assert.equal(box.heldLine, 'Your hands are shaking, but you lift it.', 'the result was not kept for later');

    // A mail drops onto the warning: the warning's voice waits for it...
    open('email-modal');
    assert.equal(playing(), null, 'the mail did not quieten the warning');
    close('email-modal');
    assert.equal(playing(), file('The boss looms behind you.'), 'the warning did not get its voice back');
    assert.equal(box.heldLine, 'Your hands are shaking, but you lift it.',
        'the result was spoken while the warning still covered it');

    // ...and closing the warning hands over to the screen behind it.
    close('modal-overlay');
    assert.equal(playing(), file('Your hands are shaking, but you lift it.'), 'the held result was never read');
    assert.equal(box.heldLine, null);

    // A window's own voice ends with its window, when nothing was held.
    box.hushNarration();
    open('modal-overlay');
    box.narrateWindow('You stare at the microwave.');
    close('modal-overlay');
    assert.equal(playing(), null, 'the valve went on reading after it was closed');

    // A terminal line that a notice paused is superseded by a newer screen:
    // closing must play the screen the player now looks at, not the old one.
    box.narrate('The first scene.');
    open('modal-overlay');
    box.narrate('The second scene.');
    close('modal-overlay');
    assert.equal(playing(), file('The second scene.'), 'an old scene came back over the new one');

    // The same when the screen behind went quiet rather than new - the
    // terminal turned idle while the notice stood. Nothing is held then, and
    // the paused scene must not come back over an empty terminal.
    box.narrate('A scene that is over.');
    open('modal-overlay');
    box.narrate(null);
    close('modal-overlay');
    assert.equal(playing(), null, 'a scene came back over an idle terminal');

    // And a window the player opens on top settles everything: nothing owed.
    box.hushNarration();
    open('modal-overlay');
    box.narrate('A result.');
    box.windowOverTerminal = () => true;
    close('modal-overlay');
    assert.equal(playing(), null, 'a held line was spoken behind a window the player opened');
    assert.equal(box.heldLine, null, 'a held line survived a window that ends the scene');
});

await ok('An answered mail reads its outcome, and the scene it paused comes back', () => {
    // The outcome is the window's own text (7.1), but narrateWindow() hushes
    // first - and the scene the mail paused would be lost, the fault the pause
    // was built to cure. One element, so the paused line is put aside and
    // given back when the window closes.
    const { el, box, file, playing } = voiceBench();
    const open = (id) => { (box._interruptions ??= new Set()).add(id); box.pauseNarration(); };
    const close = (id) => { box._interruptions.delete(id); box.resumeNarration(); };
    const answerAndClose = (text) => {
        box.narrateOverPause(text, 'mails');
        const heard = playing();
        box.giveBackLine();               // closeEmail(), before the window goes
        close('email-modal');
        return heard;
    };

    box.narrate('A coffee scene.');
    el.currentTime = 10.49;
    open('email-modal');
    assert.equal(playing(), null, 'the mail did not quieten the scene');
    assert.equal(answerAndClose('The reply went to three hundred people.'),
                 file('The reply went to three hundred people.'), 'the outcome was not read');
    assert.equal(playing(), file('A coffee scene.'), 'the scene the mail paused never came back');
    assert.equal(el.currentTime, 10.49, 'the scene came back at the wrong place');

    // With mails switched off nothing is put aside, and the scene waits in
    // the element as it always did.
    state.narrationKinds = { ...state.narrationKinds, mails: false };
    open('email-modal');
    assert.equal(answerAndClose('Deleted without comment.'), null, 'a mail was read with mails switched off');
    assert.equal(playing(), file('A coffee scene.'), 'switching mails off lost the scene');
    state.narrationKinds = { ...state.narrationKinds, mails: true };

    // A screen that arrived behind the mail wins, as it wins over any pause.
    open('email-modal');
    box.narrate('The lunch break.');
    answerAndClose('The reply went to three hundred people.');
    assert.equal(playing(), file('The lunch break.'), 'an old scene came back over the new one');

    // A mail into silence gives nothing back - the outcome ends with it.
    box.hushNarration();
    open('email-modal');
    answerAndClose('Deleted without comment.');
    assert.equal(playing(), null, 'the outcome read on after its window closed, or an old line came back');

    // A mail that dropped onto a warning hands the warning its voice back.
    open('modal-overlay');
    box.narrateWindow('The boss looms behind you.');
    open('email-modal');
    answerAndClose('Deleted without comment.');
    assert.equal(playing(), file('The boss looms behind you.'), 'the warning under the mail lost its voice');
    close('modal-overlay');
    box.hushNarration();

    // The scene given back and paused again before it loaded leaves its
    // position on the element; the next line must not start from it.
    box.narrate('A coffee scene.');
    el.currentTime = 1.94;
    open('email-modal');
    box.narrateOverPause('Deleted without comment.', 'mails');
    box.giveBackLine();
    close('email-modal');
    open('modal-overlay');
    box.narrateWindow('You stare at the microwave.');
    assert.equal(el.currentTime, 0, 'the warning started where the scene before it had stopped');
    close('modal-overlay');
    box.hushNarration();

    // And a hush owes nothing - not the line put aside either.
    box.narrate('A coffee scene.');
    open('email-modal');
    box.narrateOverPause('The reply went to three hundred people.', 'mails');
    box.hushNarration();
    box.giveBackLine();
    close('email-modal');
    assert.equal(playing(), null, 'a hushed narrator gave back the line it had put aside');
    // ...and the next mail, arriving into silence, does not find it either.
    open('email-modal');
    answerAndClose('Deleted without comment.');
    assert.equal(playing(), null, 'a line put aside for an earlier mail came back with a later one');
});

await ok('A line cut short does not take the next line\'s flag', async () => {
    // play() settles later than it is asked. The scene the mail gives back is
    // paused a moment later by the warning the answer earned, its promise
    // rejects after the warning has started, and the music came back up under
    // the warning's voice.
    const { el, box, file, playing } = voiceBench();
    const pending = [];
    el.play = function() { this.paused = false; return new Promise((_, reject) => pending.push(reject)); };
    const settle = () => new Promise(r => setTimeout(r, 0));

    box.narrate('A coffee scene.');
    box.narrateWindow('The boss looms behind you.');
    pending.shift()(new Error('AbortError'));        // the scene's late answer
    await settle();
    assert.equal(playing(), file('The boss looms behind you.'));
    assert.equal(box.speaking, true, 'a line cut short took the flag of the line after it');

    // A refusal of the line that IS playing still ends it: no file, no gesture.
    pending.shift()(new Error('NotSupportedError'));
    await settle();
    assert.equal(box.speaking, false, 'a line that failed to start still counts as speaking');
});

await ok('The narrator stops for a tab nobody is looking at', () => {
    // The music has paused for a hidden tab since 6.3; the narrator went on
    // reading to nobody - and an Electron window that is minimised is a
    // hidden tab too.
    const { el, box, file, playing } = voiceBench();
    box.narrate('A scene.');
    el.currentTime = 4.2;
    globalThis.document.hidden = true;  box.syncNarrationToVisibility();
    assert.equal(playing(), null, 'the narrator read on in a hidden tab');
    assert.equal(box.speaking, false, 'the music stays ducked for a voice nobody hears');
    globalThis.document.hidden = false; box.syncNarrationToVisibility();
    assert.equal(playing(), file('A scene.'), 'the line did not come back with the tab');
    assert.equal(el.currentTime, 4.2, 'the line came back at the wrong place');

    // A line that arrives while the tab is away is loaded, not started.
    globalThis.document.hidden = true;
    box.narrate('A boss timer ran out.');
    assert.equal(playing(), null, 'a new line started in a hidden tab');
    globalThis.document.hidden = false; box.syncNarrationToVisibility();
    assert.equal(playing(), file('A boss timer ran out.'), 'the line that arrived meanwhile was lost');

    // A tab that comes back to a hushed narrator owes nothing.
    globalThis.document.hidden = true;  box.syncNarrationToVisibility();
    box.hushNarration();
    globalThis.document.hidden = false; box.syncNarrationToVisibility();
    assert.equal(playing(), null, 'a hushed line came back with the tab');
});

await ok('A line the tab paused is not lost to a mail, and not to its own window', () => {
    // Three ways the tab and a window took a line between them (audit after
    // 7.1). A mail runs out on its own timer, so it closes in a tab nobody is
    // looking at, and the resume played the scene to an empty room. A mail
    // that dropped while the tab was away found nothing to pause, and the tab
    // coming back handed the line to nobody. And the excuse, a chapter of the
    // chronicle or the settings' sample, paused by the tab, stood over the
    // terminal on the way back and were refused as if they were the scene.
    const { el, box, file, playing } = voiceBench();
    const open = (id) => { (box._interruptions ??= new Set()).add(id); box.pauseNarration(); };
    const close = (id) => { box._interruptions.delete(id); box.resumeNarration(); };
    const away = () => { globalThis.document.hidden = true;  box.syncNarrationToVisibility(); };
    const back = () => { globalThis.document.hidden = false; box.syncNarrationToVisibility(); };

    box.narrate('A coffee scene.');
    el.currentTime = 10.49;
    open('email-modal');
    away();
    close('email-modal');                         // closeEmail(true), on its timer
    assert.equal(playing(), null, 'a mail that ran out in a hidden tab started the scene for nobody');
    back();
    assert.equal(playing(), file('A coffee scene.'), 'the scene did not come back with the tab');
    assert.equal(el.currentTime, 10.49, 'the scene came back at the wrong place');

    box.hushNarration();
    box.narrate('A coffee scene.');
    el.currentTime = 3.5;
    away();
    open('email-modal');                          // dropped while the tab was away
    back();
    assert.equal(playing(), null, 'the scene read on under the mail');
    close('email-modal');
    assert.equal(playing(), file('A coffee scene.'), 'the scene the tab paused was lost to the mail');
    assert.equal(el.currentTime, 3.5, 'the scene came back at the wrong place');

    box.hushNarration();
    box.windowOverTerminal = () => true;          // the excuse window stands
    box.narrateWindow('My lasagne lid is not pressed down.', 'excuses');
    away();
    back();
    assert.equal(playing(), file('My lasagne lid is not pressed down.'),
                 'the excuse lost its voice to a tab switch');
    box.hushNarration();
});

await ok('Turning the narrator to zero ends the line', () => {
    // Muted rather than stopped, it ran on to its last word with the music
    // ducked under nobody, and the read-aloud button - not offered at zero -
    // had already gone, so nothing could stop it.
    const { box, playing } = voiceBench();
    box.narrate('A long scene.');
    box.setNarrationVolume(0);
    assert.equal(playing(), null, 'the line ran on, muted');
    assert.equal(box.speaking, false, 'the music stays ducked for a silent line');
    state.narrationVolume = 0.8;
});

await ok('Each kind of narration can be switched off, and the button still reads', async () => {
    // The settings let a player choose what the narrator reads of its own
    // accord: scenes, the morning, the valves, H.A.L.G.E.R.D. and the lesson.
    // Every one of those is a door that can fail silently - a kind that is
    // off and still speaks, or one that is on and never does.
    const { box, file, playing } = voiceBench();
    state.narrationKinds = { events: true, morning: true, valves: true, halgerd: true };

    box.setNarrationKind('morning', false);
    box.narrate('A bad morning.', 'morning');
    assert.equal(playing(), null, 'the morning was read with its kind switched off');
    box.narrate('A scene.', 'events');
    assert.equal(playing(), file('A scene.'), 'switching off the morning silenced the scenes');

    box.setNarrationKind('valves', false);
    box.narrateWindow('You stare at the microwave.', 'valves');
    assert.equal(playing(), null, 'a valve was read with its kind switched off');
    box.setNarrationKind('halgerd', false);
    box.narrateWindow('H.A.L.G.E.R.D.: Notice.');      // a window's text is his by default
    assert.equal(playing(), null, 'H.A.L.G.E.R.D. spoke with his kind switched off');
    box.narrateWindow('Test announcement.', 'sample');
    assert.equal(playing(), file('Test announcement.'), 'the settings sample is subject to the kinds');

    // The button reads regardless: switching a kind off means "do not read it
    // to me", not "never let me hear it".
    box.hushNarration();
    state.narratable = 'A bad morning.';
    state.terminal = { ...state.terminal, mode: 'morning' };
    box.replayNarration();
    assert.equal(playing(), file('A bad morning.'), 'the button refused a kind that was switched off');

    // Switching off the kind that is speaking stops it - unless the player
    // asked for it with the button.
    box.setNarrationKind('morning', false);
    assert.equal(playing(), file('A bad morning.'), 'switching off a kind cut off a line the player asked for');
    box.hushNarration();
    box.setNarrationKind('events', true);
    box.narrate('Another scene.', 'events');
    box.setNarrationKind('events', false);
    assert.equal(playing(), null, 'a kind switched off went on being read');

    // A screen held behind a notice keeps its kind when it is finally spoken.
    box.setNarrationKind('events', true);
    (box._interruptions = new Set()).add('modal-overlay');
    box.narrate('A morning behind a notice.', 'morning');
    box._interruptions.delete('modal-overlay');
    box.resumeNarration();
    assert.equal(playing(), null, 'a held morning was read although mornings are switched off');

    state.narrationKinds = { events: true, morning: true, valves: true, halgerd: true };

    // And every kind has its switch on the settings page. A kind added to the
    // defaults without one would be read with no way to turn it off - and
    // nothing on screen would say that a switch is missing.
    const { DEFAULT_NARRATION_KINDS } = await import('../src/engine/engine_state.svelte.js');
    const page = readFileSync(new URL('../src/components/SettingsView.svelte', import.meta.url), 'utf-8');
    const listed = page.match(/const KINDS = \[([^\]]*)\]/)?.[1].match(/'(\w+)'/g)?.map(k => k.slice(1, -1)) ?? [];
    assert.deepEqual([...listed].sort(), Object.keys(DEFAULT_NARRATION_KINDS).sort(),
        'a kind of narration has no switch in the settings');
    assert.match(page, /onchange=\{\(e\) => engine\.setNarrationKind\(kind, e\.currentTarget\.checked\)\}/,
        'the kind switches are wired to nothing');
});

await ok('Resetting the settings resets every one of them', () => {
    // The week's preset sat on the settings page and not in resetSettings()
    // from the day it was added; the narrator was missing too, and the music
    // came back at 0.2 after its default had dropped to 0.15. Held here as
    // the page against the reset: every setter the page calls has to be one
    // the reset calls, or be named below with the reason it is left alone.
    const page = readFileSync(new URL('../src/components/SettingsView.svelte', import.meta.url), 'utf-8');
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const start = uiSrc.indexOf('    resetSettings: function');
    const reset = uiSrc.slice(start, uiSrc.indexOf('\n    },', start));
    const LEFT_ALONE = {
        confirmResetSettings: 'is the reset',
        previewNarration: 'plays a sentence, sets nothing',
        previewNarrationRate: 'plays a sentence, sets nothing',
        toggleNarration: 'set directly - toggling it on plays the sample over the reset sound',
        resetKeybinds: 'is called by the reset',
    };
    const setters = [...new Set([...page.matchAll(/engine\.(\w+)\(/g)].map(m => m[1]))];
    assert.ok(setters.length > 20, `expected the page's setters, found ${setters.length}`);
    const missing = setters.filter(fn => !LEFT_ALONE[fn] && !reset.includes(`this.${fn}(`));
    assert.deepEqual(missing, [], 'a setting on the page survives a reset');
    // The language is the one setting that is deliberately kept: a reset that
    // switched it would leave somebody unable to read the button they pressed.
    assert.ok(!/switchLanguage/.test(reset), 'the reset changes the language');
    assert.match(reset, /this\.state\.narrationEnabled = true;/, 'the narrator stays off after a reset');
    // And the levels come from the same place as a new player's.
    for (const name of ['DEFAULT_SFX_VOLUME', 'DEFAULT_MUSIC_VOLUME', 'DEFAULT_NARRATION_VOLUME', 'DEFAULT_NARRATION_RATE', 'DEFAULT_NARRATION_KINDS']) {
        assert.ok(reset.includes(name), `the reset carries its own number instead of ${name}`);
    }
    assert.ok(!/setMusicVolume\(0\./.test(reset), 'a literal music level is back in the reset');
});

await ok('The reading speed reaches the voice, stays in range and survives a new line', () => {
    resetState();
    const saved = engine.narrator;
    const el = { playbackRate: 1, defaultPlaybackRate: 1, preservesPitch: false };
    engine.narrator = el;
    try {
        engine.setNarrationRate('1.5');
        assert.equal(state.narrationRate, 1.5);
        assert.equal(el.playbackRate, 1.5, 'the line that is speaking does not change speed');
        // A new src resets playbackRate to defaultPlaybackRate - set only the
        // first and the speed holds for exactly one line.
        assert.equal(el.defaultPlaybackRate, 1.5, 'the next line would fall back to normal speed');
        assert.equal(el.preservesPitch, true, 'faster would also mean higher');
        assert.equal(localStorage.getItem(KEYS.narrationRate), '1.5', 'the speed is not remembered');

        engine.setNarrationRate(9);
        assert.equal(state.narrationRate, 2, 'a rate above the range got through');
        engine.setNarrationRate('-1');
        assert.equal(state.narrationRate, 0.75, 'a rate below the range got through');
        engine.setNarrationRate('abc');
        assert.equal(state.narrationRate, 1, 'nonsense is not the default');
    } finally {
        engine.narrator = saved;
        engine.setNarrationRate(1);
    }
    // And every line is started at that speed, after its src is set.
    const voiceSrc = readFileSync(new URL('../src/engine/engine_voice.js', import.meta.url), 'utf-8');
    const speak = voiceSrc.slice(voiceSrc.indexOf('    _speak: function'), voiceSrc.indexOf('    _unpause: function'));
    assert.ok(speak.indexOf('el.src =') >= 0 && speak.indexOf('this._applyNarrationRate(el)') > speak.indexOf('el.src ='),
        'a new line starts at normal speed: the rate is not applied after the src');
});

await ok('Every page of the menu is one showMenuPage() knows, and the menu opens on the tiles', () => {
    // The menu became tiles with pages behind them (settings, save game,
    // community). showMenuPage() hides every page it knows and shows one; a
    // page it does not know would stay standing under the next one, and its
    // title would never be named.
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const actions = readFileSync(new URL('../src/actions.js', import.meta.url), 'utf-8');

    const inMarkup = [...html.matchAll(/<div id="([a-z-]+)" data-menu-page\b/g)].map(m => m[1]).sort();
    const block = uiSrc.match(/MENU_PAGES: \{([\s\S]*?)\}/)?.[1] ?? '';
    const known = [...block.matchAll(/'([a-z-]+)':/g)].map(m => m[1]).sort();
    assert.ok(inMarkup.length >= 4, `only ${inMarkup.length} menu pages in the markup`);
    assert.deepEqual(known, inMarkup, 'the markup and showMenuPage() disagree about the menu pages');

    // Every way to a page goes through it, to a page that exists.
    const routed = [...actions.matchAll(/'menu\.to\w+':\s*\(\) => engine\.showMenuPage\('([a-z-]+)'\)/g)].map(m => m[1]);
    assert.ok(routed.length >= 4, 'the menu actions no longer route through showMenuPage()');
    for (const id of routed) assert.ok(inMarkup.includes(id), `an action leads to "${id}", which is not a page`);

    assert.match(uiSrc, /this\.showMenuPage\('menu-main-view', false\);\s*this\.showOverlay\(modal\);/,
        'the menu no longer opens on its tiles');
});

await ok('A window the menu opened leads back to the menu page it came from', () => {
    // Closing the statistics dropped the player into the game, with the menu
    // gone - one level too far. Every window reached from a menu tile or page
    // records where it came from and goes back there when it closes.
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const actions = readFileSync(new URL('../src/actions.js', import.meta.url), 'utf-8');
    // A method's body: up to its closing brace, at the depth of the engine
    // methods or of the nested engine.ui ones, whichever comes first.
    const body = (name) => {
        const at = uiSrc.indexOf(`${name}: function`);
        assert.ok(at >= 0, `${name} is gone`);
        const ends = ['\n    },', '\n        },'].map(m => uiSrc.indexOf(m, at)).filter(i => i > at);
        return uiSrc.slice(at, Math.min(...ends));
    };
    for (const close of ['closeGlobalStats', 'closeLeaderboard', 'closeReportModal', 'closeModals']) {
        assert.match(body(close), /backToMenu\(\)/, `${close} no longer leads back to the menu`);
    }
    for (const open of ['openGlobalStats', 'openLeaderboard', 'openReportModal', 'openExportModal', 'openImportModal']) {
        assert.match(body(open), /function\(from = null\)[\s\S]*state\.menuReturn = from;/,
            `${open} does not record where it was opened from`);
    }
    assert.match(body('backToMenu'), /this\.openSettings\(\);\s*if \(page !== 'menu-main-view'\) this\.showMenuPage\(page\);/,
        'backToMenu() no longer returns to the page');

    // The ways in name their page.
    assert.match(actions, /'settings\.toExport':[^\n]*openExportModal\('menu-save-view'\)/, 'export forgets the save page');
    assert.match(actions, /'settings\.toImport':[^\n]*openImportModal\('menu-save-view'\)/, 'import forgets the save page');
    assert.match(actions, /'settings\.toReport':[^\n]*openReportModal\('menu-community-view'\)/, 'feedback forgets the community page');
    assert.match(actions, /openGlobalStats:\s*\(from\) => engine\.openGlobalStats\(from \|\| null\)/, 'the stats tile loses its page');
    assert.match(actions, /openLeaderboard:\s*\(from\) => engine\.openLeaderboard\(from \|\| null\)/, 'the leaderboard tile loses its page');
    for (const action of ['openGlobalStats', 'openLeaderboard']) {
        assert.match(html, new RegExp(`data-action="${action}" data-arg="menu-main-view"`), `the ${action} tile does not pass its page`);
    }
});

await ok('The hard reset tile has one look per state, written from one place', () => {
    // The timeout that disarms it used to write a grey bar of its own, unlike
    // the look it was opened with.
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const lines = uiSrc.split('\n').filter(l => /(resetBtn|btn)\.className = /.test(l));
    assert.ok(lines.length >= 4, `only ${lines.length} class writes found - has the reset moved?`);
    for (const line of lines) {
        assert.match(line, /className = HARD_RESET\.(idle|armed|going);/, `a literal class list is back: ${line.trim()}`);
    }
});

await ok('A half-done key binding never outlives the key list', () => {
    // Binding mode listens to the whole document. Since the key bindings are
    // a tab rather than a window, nothing closes them by itself: another tab,
    // back to the menu or the menu closed would leave it running, and the
    // next key pressed anywhere would be bound instead of doing its job.
    const page = readFileSync(new URL('../src/components/SettingsView.svelte', import.meta.url), 'utf-8');
    assert.match(page, /function select\(id\) \{\s*if \(game\.isBindingKey\) \{ game\.isBindingKey = false; game\.actionToBind = null; \}/,
        'changing tabs leaves a key half-bound');
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    assert.match(uiSrc, /closeSettings: function\(\) \{\s*this\.cancelBindingKey\(\);/, 'closing the menu leaves a key half-bound');
    // Back to the menu - and since the menu has more pages, to any of them:
    // every page change goes through showMenuPage(), which ends it first.
    const actions = readFileSync(new URL('../src/actions.js', import.meta.url), 'utf-8');
    assert.match(actions, /'menu\.toMain':\s*\(\) => engine\.showMenuPage\('menu-main-view'\)/, 'going back to the menu bypasses showMenuPage()');
    assert.match(uiSrc, /showMenuPage: function\(id, focus = true\) \{\s*if \(!this\.MENU_PAGES\[id\]\) return;[\s\S]{0,200}?this\.cancelBindingKey\(\);/,
        'changing the menu page leaves a key half-bound');
    // The window the bindings used to have is gone for good, from every list.
    const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    for (const [name, src] of [['engine_ui', uiSrc], ['engine.js', keys], ['index.html', html]]) {
        assert.ok(!src.includes('keybind-modal'), `${name} still refers to the old key window`);
    }
});

await ok('An item stands on the same lighter ground wherever it is shown', () => {
    // The drawings are ink for a white page, and on the panel's slate the
    // black cable ties, the tie, the headphones and the black card all but
    // vanished. A mid slate carries both ends of the collection - see the note
    // in app.css. A slot that holds a picture gets it by itself (:has); the
    // archive and the window that asks before an item is used say so by class.
    // Lose any of the three and the items vanish there again, at 0 errors.
    const css = readFileSync(new URL('../src/app.css', import.meta.url), 'utf-8');
    assert.match(css, /\.item-ground,\s*\.inv-slot:has\(> img\) \{[^}]*background-image: linear-gradient/,
        'filled slots are back on the dark ground');
    const sheet = readFileSync(new URL('../src/components/ItemFacts.svelte', import.meta.url), 'utf-8');
    assert.match(sheet, /<div class=\{\['show item-ground'/, 'the item on the sheet is not on the item ground');
    // The rack has a wall of its own in each look. Judged by eye; what is held
    // is that none of them slips back to the dark of the panels.
    const archive = readFileSync(new URL('../src/components/ArchiveView.svelte', import.meta.url), 'utf-8');
    const walls = [...archive.matchAll(/--wall: ([^;]+);/g)].map(m => m[1].match(/#[0-9a-f]{6}/g));
    assert.equal(walls.length, 4, 'the rack has other walls than the four that were looked at');
    const light = (hex) => [1, 3, 5].reduce((sum, i) => sum + parseInt(hex.slice(i, i + 2), 16), 0) / 3;
    for (const wall of walls) assert.ok(light(wall[0]) >= 85, `the wall ${wall[0]} is too dark for the drawings`);
    // Nor the compartments of the backpack, painted in the bag and laid out as
    // boxes on a phone, in one cloth. It is light grey: brown leather was the
    // satchel of an old game, and nearly as bright as what lies in it.
    const bag = readFileSync(new URL('../src/components/InventoryView.svelte', import.meta.url), 'utf-8');
    const drawn = readFileSync(new URL('../src/components/inventory/Backpack.svelte', import.meta.url), 'utf-8');
    const cloth = Object.fromEntries([...bag.matchAll(/(--[a-z-]+): (#[0-9a-f]{6});/g)].map(m => [m[1], m[2]]));
    assert.ok(light(cloth['--cell']) >= 85, `the backpack is ${cloth['--cell']} inside, too dark for the drawings`);
    assert.ok(light(cloth['--cloth']) >= 170, `the cloth of the backpack is ${cloth['--cloth']}, dark again`);
    for (const [, name] of `${bag}${drawn}`.matchAll(/(--(?:cloth|lid|strap|teeth|pull|lining|cell|net|mesh|edge)[a-z-]*)/g)) assert.ok(cloth[name], `the backpack paints with ${name}, which has no colour`);
    // a phone's compartments and net take the cloth's own colours
    assert.match(bag, /\.opening > \* \{[^}]*background: var\(--cell\)/);
    assert.match(bag, /\.net \{[^}]*var\(--net\); border-top/);
    // and the classic look's soft grounds stay as light as the flat ones
    for (const [, id, inner] of drawn.matchAll(/<linearGradient id="(bag-(?:cell|cloth))"[^>]*>(.*?)<\/linearGradient>/g)) {
        for (const [col] of inner.matchAll(/#[0-9a-f]{6}/g)) assert.ok(light(col) >= (id === 'bag-cell' ? 85 : 170), `${id} is ${col} in the classic look`);
    }
});

await ok('What an item moves is drawn from the numbers the engine books', async () => {
    // Up to 8.1 the sheet quoted it out of a sentence typed by hand, and
    // nothing held "Lowers AGGRO by 15" to the `a: -15` beside it. Now the band
    // under the picture reads the block itself, and the prose has no number.
    const { valuesOf, signed } = await import('../src/engine/item_values.js');
    const has = (id, ...want) => assert.deepEqual(valuesOf(DB.items[id]).map(x => x.key + signed(x.v)), want, id);
    has('voodoo_doll', 'a−20', 'b+10'); has('orgone_accumulator', 'a−5', 'l+10'); has('sandwich', 'a−10', 'l−5');
    has('tie', 'b−5'); has('screw'); has('kevin_ram');
    let moving = 0;
    for (const [id, item] of Object.entries(DB.items)) {
        const from = item.use ?? item.passive, shown = Object.fromEntries(valuesOf(item).map(x => [x.key, x.v]));
        for (const k of ['a', 'l', 'b']) assert.equal(shown[k] ?? 0, from?.[k] ?? 0, `the sheet of ${id} shows another ${k}`);
        if (!from) continue;
        moving++;
        assert.ok(Object.keys(shown).length, `${id} can be used and moves nothing the sheet could show`);
        assert.doesNotMatch(item.use?.desc ?? '', /\d/, `${id}: the line under "Effect" quotes a number`);
        // the log still says it in words, and those are held to the block
        const told = [...from.log.matchAll(/[-+−]\d+/g)].map(m => +m[0].replace('−', '-')).sort((x, y) => x - y);
        assert.deepEqual(told, Object.values(shown).sort((x, y) => x - y), `${id}: the log tells other numbers than it books`);
    }
    assert.equal(moving, 9, 'another item moves a bar: look at its sheet');
    // on the sheet, right under the picture, and in Markus' cupboard in both looks
    const src = (f) => readFileSync(new URL(`../src/components/${f}.svelte`, import.meta.url), 'utf-8');
    assert.match(src('ItemFacts'), /<div class=\{\['show item-ground'[\s\S]*?<\/div>\s*<ItemValues \{item\} \/>/, 'the band is not under the picture');
    for (const f of ['EventView', 'stage/StageEvent']) assert.match(src(f), /<ItemValues item=\{o\.gives\} small \/>\{o\.note\}/, `${f} does not say what a thing in the cupboard does`);
    // an answer is a button: nothing but spans inside
    assert.doesNotMatch(src('ItemValues').replace(/<!--[\s\S]*?-->/g, ''), /<(?:div|p|ul|li|section)\b/, 'a block inside an answer');
});

await ok('A slot says what it can do in a frame the item ground does not swallow', () => {
    // The states were Tailwind's 1px 500 borders, made for the dark socket.
    // On the mid slate a mid blue all but disappeared (7.0, on a phone), so
    // each state is a class of its own with two pixels and the 400 shade.
    // Held both ways: the classes must stay strong, and no slot may fall back
    // to a 1px utility border for a state.
    const css = readFileSync(new URL('../src/app.css', import.meta.url), 'utf-8');
    for (const name of ['usable', 'ready']) {
        assert.match(css, new RegExp(`\\.inv-slot\\.slot-${name}\\s*\\{\\s*border:\\s*2px solid #`),
            `slot-${name} is missing or no longer two pixels`);
    }
    const side = readFileSync(new URL('../src/components/InventorySlots.svelte', import.meta.url), 'utf-8');
    const classes = (src) => src.slice(src.indexOf('function slotClass'), src.indexOf('\n    }', src.indexOf('function slotClass')));
    const body = classes(side);
    for (const w of ['usable', 'ready']) assert.ok(body.includes(` slot-${w} `), `the quick slots lost the ${w} frame`);
    assert.ok(!/'[^']*\bborder-(?:blue|green|red)-\d/.test(body), 'the quick slots draw a state in a utility border again');
});

await ok('Every piece is levelled to one loudness, and the table says so', async () => {
    // tools/master-music.mjs measures each file as it ships and writes the
    // number into music_files.js; MUSIC_TRIM levels whatever the mastering did
    // not. The claim is that one slider position is one loudness: each
    // piece's measurement plus its trim against the reference, within half a
    // decibel. The reference is the old set's - bossaantiqua measured -21.9
    // LUFS, the quietest of the six, and the narrator was balanced against it
    // - so both sets, old and new, have ONE level.
    const { audio } = await import('../src/engine/engine_audio.js');
    const { CUES, STINGS, TARGET_LUFS, INTENT_DB } = await import('../src/engine/music_cues.js');
    const { MUSIC_FILES, MUSIC_STINGS } = await import('../src/engine/music_files.js');
    assert.equal(TARGET_LUFS, -21.9, 'the reference moved away from the old set');
    const off = [];
    for (const [id, cue] of Object.entries(CUES)) {
        const lufs = MUSIC_FILES[id]?.lufs;
        assert.ok(typeof lufs === 'number', `${id} has no measurement`);
        const trim = audio.MUSIC_TRIM[id];
        assert.ok(typeof trim === 'number', `${id} has no trim`);
        assert.ok(trim > 0 && trim <= 1, `${id} would be amplified past the element's ceiling`);
        const played = lufs + 20 * Math.log10(trim);
        const want = TARGET_LUFS + (INTENT_DB[cue.pool] ?? 0);
        if (Math.abs(played - want) > 0.5) off.push(`${id}: plays at ${played.toFixed(1)}, wants ${want.toFixed(1)}`);
    }
    // A sting plays on another element at another knob, against its own
    // target - the radio's jingle against the spots it opens.
    for (const [id, sting] of Object.entries(STINGS)) {
        const lufs = MUSIC_STINGS[id]?.lufs;
        assert.ok(typeof lufs === 'number', `${id} has no measurement`);
        if (Math.abs(lufs - sting.lufs) > 0.5) off.push(`${id}: plays at ${lufs.toFixed(1)}, wants ${sting.lufs.toFixed(1)}`);
    }
    assert.deepEqual(Object.keys(MUSIC_STINGS).sort(), Object.keys(STINGS).sort(),
        'a sting has a measurement without a place, or a place without a measurement');
    assert.deepEqual(off, [], 'a piece is not levelled to the reference');
    assert.deepEqual(Object.keys(audio.MUSIC_TRIM).sort(), Object.keys(CUES).sort(),
        'a piece has a trim without a place in the set, or a place without a trim');
    assert.deepEqual(Object.keys(MUSIC_FILES).sort(), Object.keys(CUES).sort(),
        'a piece has a measurement without a place in the set, or a place without a measurement');
});

await ok('Every piece is in docs/audio/music, layered ones twice, and nothing else is', async () => {
    // The folder the site serves and the repository holds. A file missing
    // here is a piece that never plays; a file without an entry is a
    // re-mastered piece's old name that check-audio.mjs would copy back
    // into public/ before every build.
    const { CUES, MAX_FLOOR_LOSS } = await import('../src/engine/music_cues.js');
    const { MUSIC_FILES, MUSIC_STINGS, MUSIC_PROBE, MUSIC_DIR } = await import('../src/engine/music_files.js');
    const dir = new URL(`../docs/${MUSIC_DIR}`, import.meta.url);
    const want = new Set([MUSIC_PROBE, ...Object.values(MUSIC_STINGS).map(f => f.stereo)]);
    for (const [id, cue] of Object.entries(CUES)) {
        const f = MUSIC_FILES[id];
        want.add(f.stereo);
        if (cue.layers) {
            assert.ok(f.quad, `${id} is layered and has no four-channel file`);
            assert.ok(typeof f.floor === 'number' && f.floor <= MAX_FLOOR_LOSS,
                      `${id} loses ${f.floor} LU at the floor, more than ${MAX_FLOOR_LOSS}`);
            want.add(f.quad);
        } else {
            assert.equal(f.quad, undefined, `${id} has layers on disk the set does not use`);
        }
    }
    const have = new Set(readdirSync(dir));
    assert.deepEqual([...want].filter(f => !have.has(f)), [], 'a piece is missing on disk');
    assert.deepEqual([...have].filter(f => !want.has(f)), [], 'a file lies there without an entry');

    // The channel count each file declares: byte 9 of its OpusHead.
    const channels = (name) => {
        const bytes = readFileSync(new URL(name, `${dir.href}/`));
        const at = bytes.indexOf('OpusHead');
        return at < 0 ? 0 : bytes[at + 9];
    };
    for (const [id, f] of Object.entries({ ...MUSIC_FILES, ...MUSIC_STINGS })) {
        assert.equal(channels(f.stereo), 2, `${id}'s stereo file is not stereo`);
        if (f.quad) assert.equal(channels(f.quad), 4, `${id}'s layered file does not carry four channels`);
    }
    assert.equal(channels(MUSIC_PROBE), 4, 'the probe does not carry four channels');

    // And the repository takes them. A bare `music/` in .gitignore, meant
    // for the workbench at the root, matched docs/audio/music as well: the
    // build was complete, the commit held no music, and the site played
    // none. Asked of git itself, by pattern (--no-index), so a file that is
    // already committed is judged too. Without git - an unpacked archive -
    // there is no repository to ask.
    const voiced = (lang) => readdirSync(new URL(`../docs/audio/${lang}/`, import.meta.url)).find(f => f.endsWith('.opus'));
    const shipped = [MUSIC_PROBE, MUSIC_FILES.day_1.stereo, MUSIC_FILES.day_1.quad].map(f => `docs/${MUSIC_DIR}${f}`)
        .concat(['de', 'en'].map(lang => `docs/audio/${lang}/${voiced(lang)}`));
    const root = new URL('..', import.meta.url);
    for (const file of shipped) {
        let ignored;
        try {
            execFileSync('git', ['check-ignore', '--no-index', '-q', file], { cwd: root, stdio: 'ignore' });
            ignored = true;
        } catch (err) {
            ignored = err.status === 1 ? false : null;       // 1: not ignored; else no repository
        }
        assert.notEqual(ignored, true, `.gitignore keeps ${file} out of the repository`);
    }
});

await ok('The stock music is gone, and nothing still points at it', () => {
    // Up to 7.1.1 six licensed pieces lay in assets/music/, and the credits
    // named their author because they were shipped. They went in one commit
    // with the paragraph (7.2); a path left behind would be a 404 on every
    // load of whatever asked for it, at 0 errors and 0 warnings - the image
    // linter does not read audio.
    const gone = [];
    const walk = (url) => {
        for (const entry of readdirSync(url, { withFileTypes: true })) {
            const next = new URL(entry.name + (entry.isDirectory() ? '/' : ''), url);
            if (entry.isDirectory()) walk(next);
            else if (/\.(js|svelte|css)$/.test(entry.name) && readFileSync(next, 'utf-8').includes('assets/music/')) gone.push(next.pathname);
        }
    };
    walk(new URL('../src/', import.meta.url));
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
    if (html.includes('assets/music/')) gone.push('index.html');
    assert.deepEqual(gone, [], 'a path still points at the old music');
    const folder = new URL('../public/assets/music/', import.meta.url);
    let left = [];
    try { left = readdirSync(folder); } catch { /* gone, as it should be */ }
    assert.deepEqual(left, [], 'the old pieces are still shipped');
});

await ok('The music style of 7.1.1 is forgotten at boot, and its name is not reused', async () => {
    // A later choice of music (GlobalCorp FM) that took the old key would
    // inherit a 'lofi' it never wrote.
    const { RETIRED_KEYS } = await import('../src/engine/keys.js');
    assert.ok(RETIRED_KEYS.includes('layer8_music_style'), 'the old key is no longer retired');
    const reused = Object.values(KEYS).filter(k => RETIRED_KEYS.includes(k));
    assert.deepEqual(reused, [], 'a retired key is in use again');
    resetState();
    store.set('layer8_music_style', 'lofi');
    engine.loadSystem();
    assert.equal(store.get('layer8_music_style'), undefined, 'the old style is still stored');
    assert.equal('musicStyle' in state, false, 'the state still carries a music style');
});

await ok("That evening the diary refuses to write about it", async () => {
    // 'die lesen mit': Mueller leaves the third floor out of his own diary.
    // Rank 3 in the detail slot, so the coffee count of the same day loses.
    await ensure('diary');
    const at = DB.diary.detail.findIndex(f => f.id === 'detail_vending');
    assert.ok(at >= 0, 'the diary has no line for the machine');
    const mentions = (entry) => entry.paragraphs.some(p => (p.parts ?? []).some(part => {
        const ref = part.ref ?? part.intro?.ref;
        return ref?.path?.[0] === 'detail' && ref.path[1] === at;
    }));

    resetState();
    engine.startWeek('easy');
    state.coffeeConsumed = 6;                       // a detail that would otherwise win
    assert.equal(mentions(buildDiary(state, 'WIN')), false, 'the machine is written about on a day without it');
    await engine.openVending();
    engine.closeVending();
    assert.equal(state.vendingVisited, true, 'the visit was not noted for the day');
    assert.equal(mentions(buildDiary(state, 'WIN')), true, 'the diary does not mention the third floor');
    assert.ok(Object.keys(freshDay(1.0)).includes('vendingVisited'), 'the next morning would still remember it');
});

await ok('What the diary says nearly every evening comes in three versions', async () => {
    // The diary's memory can only skip a line while another is left: with two
    // lines a frequent fragment alternates, with one it repeats word for word.
    // These fit nearly every day (6.3) - a colleague moves on most days, and
    // most days cross 13:37.
    await ensure('diary');
    const all = Object.values(DB.diary).filter(Array.isArray).flat();
    const daily = [...DB.diary.people.map(f => f.id), 'detail_leet', 'detail_lunch', 'detail_items', 'detail_streak'];
    for (const id of daily) {
        const f = all.find(x => x.id === id);
        assert.ok(f, `${id} is gone`);
        assert.ok(f.lines.length >= 3, `${id} has ${f.lines.length} line(s) - it will repeat`);
    }
});

await ok('The other easter eggs leave their line in the diary too', async () => {
    // Noticeboard, intranet, the personnel files behind the HR login and the
    // chronicle (6.3). Each through its real opener, then the evening's detail
    // line. The day is set up so that no figure competes: 3 tickets, 2 cups.
    await ensure('diary', 'board', 'intranet', 'portal', 'lore');
    const detailOf = (entry) => {
        for (const p of entry.paragraphs) for (const part of (p.parts ?? [])) {
            const ref = part.ref ?? part.intro?.ref;
            if (ref?.path?.[0] === 'detail') return DB.diary.detail[ref.path[1]].id;
        }
        return null;
    };
    const day = () => { resetState(); engine.startWeek('easy'); state.tickets = 3; state.coffeeConsumed = 2; };
    const asUi = engine;

    day();
    assert.equal(detailOf(buildDiary(state, 'WIN')), null, 'a plain day already has a detail line - the probe would prove nothing');

    day(); ui.openFromScene.call(asUi, 'board'); await new Promise(r => setTimeout(r, 0));
    assert.equal(detailOf(buildDiary(state, 'WIN')), 'detail_board', 'the noticeboard is not in the diary');
    day(); ui.openFromScene.call(asUi, 'intranet'); await new Promise(r => setTimeout(r, 0)); asUi.closeIntranet();
    assert.equal(detailOf(buildDiary(state, 'WIN')), 'detail_intranet', 'the intranet is not in the diary');
    // From the side panel (7.1) neither: the lines tell the scene - Dr.
    // Wichtig in the doorway, the coffee machine dawdling.
    day(); await asUi.openBoard(); asUi.closeBoard(); await asUi.openIntranet(); asUi.closeIntranet();
    assert.equal(detailOf(buildDiary(state, 'WIN')), null, 'a visit from the side panel is told as the scene');
    day(); await ui.showLoreModal.call(asUi); ui.closeLoreModal.call(asUi);
    assert.equal(detailOf(buildDiary(state, 'WIN')), 'detail_lore', 'the chronicle is not in the diary');
    day(); asUi.noteHrRecord('mueller');
    assert.equal(detailOf(buildDiary(state, 'WIN')), 'detail_hr_own', 'his own file is not in the diary');
    day(); asUi.noteHrRecord('schnoesel');
    assert.equal(detailOf(buildDiary(state, 'WIN')), 'detail_hr_other', "Schnösel's file is not in the diary");

    // The intranet and a file on the same day: the file is the secret, it wins.
    day(); ui.openFromScene.call(asUi, 'intranet'); await new Promise(r => setTimeout(r, 0)); asUi.closeIntranet(); asUi.noteHrRecord('mueller');
    assert.equal(detailOf(buildDiary(state, 'WIN')), 'detail_hr_own', 'the plain intranet outranked the personnel file');
    // Closing the window keeps the note: the diary is written at night.
    for (const key of ['intranetVisited', 'boardVisited', 'hrRecordsRead', 'loreRead'])
        assert.ok(Object.keys(freshDay(1.0)).includes(key), `${key} would outlive the day`);
});

await ok('Nothing is taken from a machine that is not open', () => {
    resetState();
    assert.equal(engine.vendingTake('c4'), false);
    assert.equal(engine.vendingDeliver(), false);
});

await ok('A full backpack leaves the roll in the flap', async () => {
    resetState();
    engine.startWeek('easy');
    const consumables = Object.keys(DB.items).filter(i => !DB.items[i].quest && !DB.items[i].keep);
    for (let n = 0; n < 10; n++) engine.grantItem(consumables[n % consumables.length]);
    const held = state.inventory.filter(i => i.id === 'sandwich').length;
    await engine.openVending();
    engine.vendingTake('c4');
    assert.equal(engine.vendingDeliver(), false, 'a full backpack took the roll');
    assert.equal(state.inventory.filter(i => i.id === 'sandwich').length, held);
    engine.closeVending();
});

await ok('The sheet fills over the weeks and keeps the signature where it was made', async () => {
    resetState();
    const total = DB.vending.rules.members.length;
    await engine.openVending(); engine.closeVending();
    assert.equal(state.archive.stats.vendingVisits, 1, 'the visit was not counted');
    assert.equal(engine.vendingMembersShown(total), 2, 'two names on the first visit');
    for (let n = 0; n < 8; n++) { await engine.openVending(); engine.closeVending(); }
    assert.equal(engine.vendingMembersShown(total), total, 'never more names than the sheet has');

    resetState();
    assert.equal(engine.vendingSign(2), true);
    assert.equal(state.archive.stats.vendingSignedAt, 2);
    assert.equal(engine.vendingSign(4), false, 'signed twice');
    assert.equal(state.archive.stats.vendingSignedAt, 2, 'the signature moved');
});

await ok('Visits and the signature travel between computers', () => {
    const merged = engine.mergeArchives(
        { stats: { vendingVisits: 3 } },
        { stats: { vendingVisits: 5, vendingSignedAt: 2 } });
    assert.equal(merged.stats.vendingVisits, 5, 'visits from the other machine were lost');
    assert.equal(merged.stats.vendingSignedAt, 2, 'the signature did not arrive');
    const kept = engine.mergeArchives(
        { stats: { vendingSignedAt: 3 } },
        { stats: { vendingVisits: 1 } });
    assert.equal(kept.stats.vendingSignedAt, 3, 'an unsigned machine undid the signature');
});

await ok('A visit is not part of the day save, and Escape closes it', () => {
    const dayFields = Object.keys(freshDay(1.0));
    assert.ok(!dayFields.includes('vending') && !dayFields.includes('vendingOpen'),
        'the visit leaked into the save file');
    const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    assert.match(keys, /engine\.state\.vendingOpen\) \{ engine\.closeVending\(\); return; \}/,
        'Escape no longer closes the machine');
});

await ok('The number keys press options and nothing else', () => {
    // Found while giving the read-aloud button its own key: the option keys
    // took every button in the terminal that was not a continue button, so
    // the tools under the options counted as options. With two options on
    // screen, 3 opened the excuse window - in 6.4.0 already - and the speaker
    // beside it would have been 4.
    const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const opts = keys.slice(keys.indexOf('// 5. OPTION SHORTCUTS'));
    assert.match(opts, /querySelectorAll\('#terminal-content button\[data-option\]'\)/,
        'the number keys take every button in the terminal again');

    const view = readFileSync(new URL('../src/components/EventView.svelte', import.meta.url), 'utf-8');
    assert.match(view, /<button data-option class=\{o\.locked/, 'the options are not marked as options');
    // And nothing else carries the mark: the excuse, and the speaker.
    assert.equal([...view.matchAll(/data-option/g)].length, 2,      // the button and its comment
        'something besides the options is marked as one');
    const button = readFileSync(new URL('../src/components/ReadButton.svelte', import.meta.url), 'utf-8');
    assert.ok(!/data-option/.test(button), 'the read-aloud button is marked as an option');
});

await ok('A new key binding never lands on a key the player already uses', async () => {
    const { mergeKeybinds, DEFAULT_KEYBINDS } = await import('../src/engine/engine_state.svelte.js');

    // One copy of the defaults. The reset used to carry its own, and a key
    // added to one of the two would have gone missing on a reset.
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    assert.match(uiSrc, /this\.state\.keyBinds = \{ \.\.\.DEFAULT_KEYBINDS \};/, 'the reset keeps its own defaults');
    assert.ok(!/actCoffee: 'q'/.test(uiSrc), 'a second copy of the defaults is back');
    assert.equal(DEFAULT_KEYBINDS.readAloud, 'v');

    // The menu that lists them is a keyed each. With one list cut by
    // separators, the read-aloud row brought a second separator, the two
    // collided on a fixed key, Svelte threw and the menu came up empty - which
    // no gate saw, because a duplicate key compiles fine and only fails when
    // the list is drawn. Groups keyed by id and rows by their action now; the
    // ids and the actions have to be distinct for that to hold.
    const menu = readFileSync(new URL('../src/components/KeybindView.svelte', import.meta.url), 'utf-8');
    assert.match(menu, /\{#each GROUPS as group \(group\.id\)\}/, 'the key groups are not keyed by their id');
    assert.match(menu, /\{#each group\.rows as row \(row\.action\)\}/, 'the key rows are not keyed by their action');
    const ids = [...menu.matchAll(/\{ id: '(\w+)'/g)].map(m => m[1]);
    const acts = [...menu.matchAll(/\{ action: '(\w+)'/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length, 'two key groups share an id');
    assert.equal(new Set(acts).size, acts.length, 'an action is listed twice');
    // And every binding the game has is on the menu, or it cannot be changed.
    assert.deepEqual([...acts].sort(), Object.keys(DEFAULT_KEYBINDS).sort(), 'a binding is missing from the key menu');

    // Nothing stored: the defaults, all of them.
    assert.deepEqual(mergeKeybinds(null), { ...DEFAULT_KEYBINDS });

    // A store from before the read-aloud key: it gets V.
    const old = { actCoffee: 'q', actQuest: 'w', actServer: 'e', actCall: 'r',
                  opt1: '1', opt2: '2', opt3: '3', confirm: 'Space' };
    assert.equal(mergeKeybinds(old).readAloud, 'v');

    // ...unless the player put something on V themselves. Then it stays
    // empty, which matches no key, and coffee keeps the key it was given.
    const vTaken = mergeKeybinds({ ...old, actCoffee: 'V' });
    assert.equal(vTaken.actCoffee, 'V');
    assert.equal(vTaken.readAloud, '', 'the new binding took a key that was already in use');

    // The repairs that were there before still hold.
    const broken = mergeKeybinds({ confirm: 7, gone: 'x' });
    assert.equal(broken.confirm, 'Space', 'a number survived as a binding');
    assert.ok(!('gone' in broken), 'an obsolete binding survived');
    // And the store handed in is not touched.
    const stored = { ...old };
    mergeKeybinds(stored);
    assert.ok(!('readAloud' in stored), 'the merge wrote into the object it was given');
});

await ok('No key reaches through a window over the terminal', () => {
    // Found by the 6.3 audit: Space pressed the continue button BEHIND the open
    // vending machine - and behind the noticeboard, where it had done so all
    // along. The button may say lunch break or closing time.
    const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    assert.match(keys, /contBtn\.offsetParent !== null && !engine\.windowOverTerminal\(\)/,
        'Space presses the continue button through a window again');
    const actions = keys.slice(keys.indexOf('// 4. ACTION SHORTCUTS'), keys.indexOf('// 5. OPTION SHORTCUTS'));
    assert.match(actions, /!engine\.windowOverTerminal\(\)/, 'Q, W, E and R reach through a window again');

    // Every window Escape closes is on the list - except the three the
    // keyboard deals with itself before it gets that far.
    const escapes = new Set([...keys.matchAll(/isVisible\('([a-z-]+)'\)/g)].map(m => m[1]));
    const listed = new Set([...uiSrc.match(/WINDOWS_OVER_TERMINAL = \[([\s\S]*?)\]/)[1].matchAll(/'([a-z-]+)'/g)].map(m => m[1]));
    for (const id of escapes) {
        if (['email-modal', 'modal-overlay', 'tut-ask-modal'].includes(id)) continue;
        assert.ok(listed.has(id), `"${id}" closes on Escape but is missing from WINDOWS_OVER_TERMINAL`);
    }

    // Both halves of the question, on an empty bench: the state flags first,
    // then the overlay list. Until 6.4.1 the fake document answered "visible"
    // for every id, so the first of these would have been true whatever the
    // machine did - the mutation probe caught exactly that, and the bench's
    // own isOverlayOpen now answers off a set instead.
    resetState();
    assert.equal(engine.windowOverTerminal(), false, 'a window is reported where none is open');
    state.vendingOpen = true;
    assert.equal(engine.windowOverTerminal(), true, 'the vending machine does not count as a window');
    state.vendingOpen = false;
    engine.showOverlay('board-modal');
    assert.equal(engine.windowOverTerminal(), true, 'the noticeboard does not count as a window');
    engine.hideOverlay('board-modal');
    assert.equal(engine.windowOverTerminal(), false, 'the board is still counted after it closed');
});

await ok('A crank line waits until the one before it can have been read', () => {
    // Up to 6.3.0 a line waited only its own beat, and the operator could not
    // keep up: ninety characters were covered by the next line after 0.6 s.
    const lines = [...DB.vending.crank, ...DB.vending.crankEnd];
    const delays = crankDelays(lines);
    assert.equal(delays.length, lines.length + 1, 'one delay per line, and one for the card');
    assert.equal(delays[0], lines[0].ms, 'the first line has nothing before it to read');
    for (let i = 1; i < lines.length; i++)
        assert.ok(delays[i] > lines[i].ms, `line ${i} gets only its beat, no time to read line ${i - 1}`);
    // The longer the line before, the longer the wait - same beat, more words.
    const [short, long] = crankDelays([{ ms: 0, text: 'x'.repeat(10) }, { ms: 500, text: '' }, { ms: 0, text: 'x'.repeat(90) }, { ms: 500, text: '' }])
        .filter((_, i) => i === 1 || i === 3);
    assert.ok(long > short + 2000, `ninety characters bought ${long - short} ms more than ten`);
    assert.ok(delays.at(-1) > 2000, 'the card arrives with the label line instead of after it');
});

// ------------------------------------------------- the orgone strand (6.3)
// The empty fruit bowl, Purchasing's orgone tray, a call to its hotline and
// what Miller does with his own. Held here: which part opens which, that the
// parcel needs a night, and that the tray is a keepsake with a price.
console.log('The orgone strand:');
await ensure('coffee', 'calls', 'sidequests', 'server', 'items', 'board');
const orgone = (pool, id) => DB[pool].find(e => e.id === id);

await ok('Every part opens the next, and only the next', () => {
    const bowl = orgone('coffee', 'cof_orgone_1');
    const hotline = orgone('calls', 'call_orgone_hotline');
    const parcel = orgone('sidequests', 'sq_orgone_parcel');
    assert.ok(bowl && hotline && parcel, 'the strand is incomplete');
    assert.deepEqual(bowl.opts.map(o => o.next ?? null), ['orgone_tray', null, null], 'only looking around finds the tray');
    for (const [pool, id] of [['calls', 'call_orgone_hotline'], ['coffee', 'cof_orgone_barcodes']])
        assert.equal(orgone(pool, id).reqStory, 'orgone_tray', `${id} does not hang on the tray`);
    assert.equal(hotline.results.res_order.next, 'orgone_ordered');
    assert.equal(hotline.results.res_mock.next, 'orgone_mocked');
    assert.equal(hotline.results.res_hangup.next, undefined, 'hanging up must lead nowhere');
    assert.equal(parcel.reqStory, 'orgone_ordered');
    assert.equal(parcel.reqStoryAge, 1, 'the parcel cannot arrive on the day it was ordered');
    assert.deepEqual(parcel.opts.map(o => o.next), ['orgone_desk', 'orgone_kept', 'orgone_invoice']);
    const after = { orgone_kept: ['server', 'srv_orgone_purchasing'], orgone_desk: ['coffee', 'cof_orgone_aura'],
                    orgone_invoice: ['calls', 'call_orgone_invoice'], orgone_mocked: ['calls', 'call_orgone_callback'] };
    for (const [flag, [pool, id]] of Object.entries(after))
        assert.equal(orgone(pool, id)?.reqStory, flag, `${id} does not follow ${flag}`);
    assert.ok(boardRules.HUNG.board_orgone_tray.includes(`sq_orgone_parcel/${parcel.opts.findIndex(o => o.next === 'orgone_invoice')}`), 'the board does not notice the twenty-first tray');
});

await ok('The parcel waits a night; a single day ends at the order', () => {
    const parcel = orgone('sidequests', 'sq_orgone_parcel');
    resetState();
    engine.startWeek('easy');
    state.week.dayIndex = 2;
    engine.setStoryFlag('orgone_ordered');
    assert.equal(engine.storyGateOpen(parcel), false, 'the parcel came on the day it was ordered');
    state.week.dayIndex = 3;
    assert.equal(engine.storyGateOpen(parcel), true, 'the parcel has to come the day after');
    resetState();
    engine.setStoryFlag('orgone_ordered');
    assert.equal(engine.storyGateOpen(parcel), false, 'a day run has no tomorrow for the parcel');
});

await ok('Using the tray calms you and keeps you sitting', () => {
    resetState();
    state.time = 600;
    state.al = 40; state.fl = 20;
    state.inventory = [{ id: 'orgone_accumulator', used: false }];
    state.pendingItem = 'orgone_accumulator';
    engine.confirmUseItem();
    assert.equal(state.al, 35, 'aggro was not lowered');
    assert.equal(state.fl, 30, 'laziness did not rise - the price is missing');
    assert.ok(state.inventory.some(i => i.id === 'orgone_accumulator'), 'the tray was used up');
    assert.equal(state.itemCooldowns.orgone_accumulator, 600, 'the pause did not start');
});

await ok('The tray is a keepsake with a price, and it opens two doors', () => {
    const item = DB.items.orgone_accumulator;
    assert.ok(item, 'the item is missing');
    assert.equal(item.keep, true, 'the tray must survive being used');
    // Not the voodoo doll's trade: the price is laziness, and laziness makes
    // every later rise of the boss radar a little steeper. And a trade to
    // weigh, not to press blindly: the price outweighs the relief.
    assert.ok(item.use.a < 0 && item.use.l > 0 && !item.use.b && item.use.cooldown > 0, 'relief now, paid for in laziness, then a pause');
    assert.ok(item.use.l > -item.use.a, 'the tray relieves more than it costs - it would be pressed whenever it is ready');
    for (const [pool, id] of [['server', 'srv_orgone_purchasing'], ['coffee', 'cof_orgone_barcodes']]) {
        const opts = orgone(pool, id).opts;
        assert.equal(opts.filter(o => o.req === 'orgone_accumulator').length, 1, `${id} has no door for the tray`);
        assert.ok(opts.every(o => o.rem !== 'orgone_accumulator'), `${id} would take the tray away`);
    }
    resetState();
    engine.startWeek('easy');
    engine.resolveTerminal(orgone('sidequests', 'sq_orgone_parcel').opts[1], 'sidequest');
    assert.ok(state.inventory.some(i => i.id === 'orgone_accumulator'), 'packing the tray did not put it in the backpack');
    assert.equal(state.storyFlags.orgone_kept, state.week.dayIndex);
});

// ----------------------------------------------------- cloud synchronisation
console.log('Cloud:');
await ok('The payload carries day, week and a timestamp', () => {
    resetState();
    store.set('layer8_day', '{"savedAt":1}');
    store.set('layer8_week', '{"savedAt":2}');
    const p = engine.buildCloudPayload();
    assert.ok(p.archive, 'the archive is missing');
    assert.equal(p.day, '{"savedAt":1}');
    assert.equal(p.week, '{"savedAt":2}');
    assert.ok(p.runSyncedAt > 0, 'runSyncedAt is missing');
});
await ok('A day played here does not delete a week over there', () => {
    // Machine A has never started a week and plays a single day. Its payload
    // used to say "no week, as of now" - and machine B read that as newer than
    // its own half-finished week and threw five days of play away.
    resetState();
    store.set('layer8_day', '{"savedAt":5000}');
    const fromA = engine.buildCloudPayload();
    assert.equal(fromA.week, null, 'precondition: A has no week');
    assert.equal(fromA.weekSyncedAt, 0, 'an empty slot argued from the clock again');

    // Machine B, with a week from three days ago.
    resetState();
    store.set('layer8_week', '{"savedAt":1000}');
    engine.adoptCloudRun('layer8_week', fromA.week, fromA.weekSyncedAt);
    assert.ok(store.get('layer8_week'),
              'a machine that never had a week deleted one');
});
await ok('A week finished here still clears the remainder over there', () => {
    // The other half - the case the stamp exists for. A really did play it out.
    resetState();
    store.set('layer8_week', '{"savedAt":1000}');
    engine.clearWeek();
    const fromA = engine.buildCloudPayload();
    assert.equal(fromA.week, null);
    assert.ok(fromA.weekSyncedAt > 1000, 'finishing the week was not recorded');

    resetState();
    store.set('layer8_week', '{"savedAt":1000}');
    engine.adoptCloudRun('layer8_week', fromA.week, fromA.weekSyncedAt);
    assert.equal(store.get('layer8_week'), undefined, 'the finished week was left standing');

    // And a 6.1 payload, which carries no per-slot stamp at all, may not
    // delete anything on the strength of a guess.
    store.set('layer8_week', '{"savedAt":1000}');
    engine.adoptCloudRun('layer8_week', null, undefined);
    assert.ok(store.get('layer8_week'), 'an old payload was allowed to delete a week');
});
await ok('A hard reset reaches the other machine exactly once', () => {
    // The union restores everything an empty payload cannot express, so the
    // reset travels as a timestamp and is applied where it lands - once.
    resetState();
    store.set('layer8_archive', JSON.stringify({ achievements: ['ach_old'] }));
    store.set('layer8_week', '{"week":{"active":true},"savedAt":100}');

    assert.equal(engine.adoptCloudReset(5000), true, 'a newer tombstone was ignored');
    assert.equal(store.get('layer8_archive'), undefined, 'the archive survived the reset');
    assert.equal(store.get('layer8_week'), undefined, 'the running week survived the reset');
    assert.equal(store.get('layer8_reset_seen'), '5000', 'the applied reset was not recorded');

    // The SAME tombstone again - post-reset progress has to be safe from it.
    store.set('layer8_archive', JSON.stringify({ achievements: ['ach_new'] }));
    assert.equal(engine.adoptCloudReset(5000), false);
    assert.ok(store.get('layer8_archive'), 'the same reset wiped twice');

    // An older one does nothing, and a 6.1 payload carries none at all.
    assert.equal(engine.adoptCloudReset(4000), false);
    assert.equal(engine.adoptCloudReset(undefined), false);
    assert.ok(store.get('layer8_archive'), 'an old or absent tombstone wiped');
});

await ok('The tombstone rides along and beats the union', async () => {
    // Every payload carries it, not only the one pushed at the reset itself -
    // the other machine may not launch for days.
    resetState();
    store.set('layer8_reset_seen', '7000');
    assert.equal(engine.buildCloudPayload().resetAt, 7000, 'the payload dropped the tombstone');

    // Machine B: a full local archive meets the post-reset payload of A.
    // The wipe has to come BEFORE the union, or the union restores the career.
    resetState();
    store.set('layer8_archive', JSON.stringify({ achievements: ['ach_old'], items: ['donut'] }));
    const { platform } = await import('../src/platform.js');
    const realLoad = platform.load;
    platform.load = async () => ({ resetAt: 9000, archive: { achievements: ['ach_after'] } });
    try { await engine.loadCloudSave(); } finally { platform.load = realLoad; }

    const merged = JSON.parse(store.get('layer8_archive'));
    assert.ok(!merged.achievements.includes('ach_old'), 'the wiped career came back through the union');
    assert.ok(merged.achievements.includes('ach_after'), 'post-reset progress was lost');
    assert.equal(store.get('layer8_reset_seen'), '9000');
});

await ok('The reset button stamps first and derives its empty archive', () => {
    // The half a harness cannot click: held against the source, like the
    // reset-button dressing above.
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    const block = uiSrc.slice(uiSrc.indexOf('triggerHardReset:'), uiSrc.indexOf('// Step 1: arm it.'));
    const stampAt = block.indexOf('KEYS.resetSeenAt');
    assert.ok(stampAt >= 0, 'the reset no longer stamps the tombstone');
    assert.ok(stampAt < block.indexOf('buildCloudPayload'),
              'the tombstone is stamped after the payload reads it');
    assert.ok(block.includes('wipeProgress()'), 'the reset keeps its own wipe list again');
    assert.ok(block.includes('freshArchive()'), 'the empty archive is hand-built again');

    // ...and the factory carries every field the old literal dropped.
    for (const field of ['seenEvents', 'seenFlags', 'knowledgeRead', 'chronicle', 'stats']) {
        assert.ok(field in freshArchive(), `freshArchive lost ${field}`);
    }
});

await ok('The newer run wins, the older overwrites nothing', () => {
    resetState();
    engine.adoptCloudRun('layer8_week', '{"week":{"dayIndex":3},"savedAt":1000}', 2000);
    assert.equal(JSON.parse(store.get('layer8_week')).week.dayIndex, 3, 'not carried over');

    engine.adoptCloudRun('layer8_week', '{"week":{"dayIndex":4},"savedAt":5000}', 6000);
    assert.equal(JSON.parse(store.get('layer8_week')).week.dayIndex, 4, 'a newer state was ignored');

    engine.adoptCloudRun('layer8_week', '{"week":{"dayIndex":1},"savedAt":10}', 20);
    assert.equal(JSON.parse(store.get('layer8_week')).week.dayIndex, 4, 'the older state won');
});
await ok('A run finished here does not come back out of the cloud file', () => {
    // The desktop's file is written every few minutes: the page was closed on
    // the end screen, and the next start found the finished day in it.
    for (const [key, clear] of [[KEYS.dayState, 'clearDay'], [KEYS.weekState, 'clearWeek']]) {
        resetState();
        const raw = JSON.stringify({ savedAt: Date.now() - 5 });
        store.set(key, raw);
        engine[clear]();
        engine.adoptCloudRun(key, raw, Date.now() - 5);
        assert.equal(store.get(key), undefined, `${key}: played out, and offered again`);
        // begun since, on the other machine
        const later = JSON.stringify({ savedAt: Date.now() + 1000 });
        engine.adoptCloudRun(key, later, Date.now() + 1000);
        assert.equal(store.get(key), later, `${key}: a newer run is refused`);
    }
});
await ok('Finished elsewhere clears up, an old payload does not', () => {
    resetState();
    store.set('layer8_week', '{"savedAt":1000}');
    engine.adoptCloudRun('layer8_week', null, 5000);            // finished afterwards
    assert.equal(store.get('layer8_week'), undefined, 'a remainder was left behind');

    store.set('layer8_week', '{"savedAt":9000}');
    engine.adoptCloudRun('layer8_week', null, 3000);            // the older payload
    assert.ok(store.get('layer8_week'), 'the running week was deleted');
});
await ok('A broken payload is discarded, not thrown', () => {
    resetState();
    store.set('layer8_week', 'not json');
    engine.adoptCloudRun('layer8_week', '{ broken', 5000);
    engine.adoptCloudRun('layer8_day', undefined, undefined);
});
await ok('The night writes at once, not after the throttle', () => {
    resetState();
    let writeCount = 0;
    const orig = engine.buildCloudPayload.bind(engine);
    engine.buildCloudPayload = () => { writeCount++; return orig(); };

    engine._lastRunSync = Date.now();                           // the throttle is active
    engine.syncRun();
    assert.equal(writeCount, 0, 'throttled it has to stay silent');

    engine.startWeek('easy');
    state.morningMoodShown = true;
    state.modal = { open: true, isNight: true, nextDay: dayNameValue(1) };
    engine.continueWeekNight();
    assert.ok(writeCount >= 1, 'the night has to bypass the throttle');

    engine.buildCloudPayload = orig;
});

// ------------------------------------------------------- two runs side by side
console.log('Two runs beside each other:');
/** Plays `f` and says what it wrote to the cloud, and in which order. */
const written = (f) => {
    const { syncRun } = engine, order = [];
    engine.syncRun = (now) => order.push([now === true, store.has(KEYS.dayState), store.has(KEYS.weekState)]);
    try { f(); } finally { engine.syncRun = syncRun; }
    return order;
};
await ok('A day parked beside the week outlives it', async () => {
    await ensure('party');
    const parked = JSON.stringify({ savedAt: 1, time: 600 });
    const lost = { title: { k: 'end.rageTitle' }, cause: 'rage', outcome: 'rage', diaryKey: 'RAGE', isWin: false };
    const won = { title: { k: 'end.weekTitle' }, cause: 'time', outcome: 'survived', diaryKey: 'WIN', isWin: true };
    for (const [how, end] of Object.entries({ won, lost, gala: null })) {
        resetState();
        store.set(KEYS.dayState, parked);
        engine.startWeek('easy');
        state.week.dayIndex = 5;
        engine.saveWeek();
        assert.ok(store.has(KEYS.weekState));
        const sent = written(() => {
            if (end) { state.pendingEnd = end; engine.finishGame(); }
            else { state.isPartyMode = true; state.currentEventId = 'party_finale_gossip'; engine.finishParty('x', 'y'); }
        });
        assert.equal(store.get(KEYS.dayState), parked, `${how}: the week took the parked day with it`);
        assert.equal(store.has(KEYS.weekState), false, `${how}: the week can be played again`);
        assert.deepEqual(sent.at(-1), [true, true, false], `${how}: the finished week stays in the cloud file`);
    }
    localStorage.removeItem('layer8_party_played');
});
await ok('A day played out is out of the save, a day with a gala as well', async () => {
    await ensure('party');
    const week = JSON.stringify({ savedAt: 1, week: { active: true } });
    for (const gala of [false, true]) {
        resetState();
        engine.setDifficulty('easy');
        engine.saveDay();
        store.set(KEYS.weekState, week);
        assert.ok(store.has(KEYS.dayState));
        const sent = written(() => {
            if (gala) { state.isPartyMode = true; state.currentEventId = 'party_finale_gossip'; engine.finishParty('x', 'y'); }
            else { state.pendingEnd = { title: 'x', cause: 'time', outcome: 'survived', diaryKey: 'WIN', isWin: true }; engine.finishGame(); }
        });
        assert.deepEqual(sent.at(-1), [true, false, true], `gala ${gala}: the finished day can be played again`);
    }
    localStorage.removeItem('layer8_party_played');
});
await ok('A day counts when its window comes, not when its last result does', () => {
    for (const [cause, al] of [['survived', 40], ['rageQuit', 100]]) {
        resetState();
        engine.setDifficulty('normal');
        // no gala, no valve left, Friday's warnings read
        Object.assign(state, { time: 16 * 60 + 30, al, tickets: 1, cr: 0, rageWarningReceived: true, chefWarningReceived: true });
        const { partyInvitation, generateDiaryEntry } = engine, counted = () => state.archive.stats[cause === 'survived' ? 'daysSurvived' : 'daysRageQuit'];
        engine.partyInvitation = () => null;
        let diary = null;
        engine.generateDiaryEntry = (key) => { diary = [key, counted()]; return 'page'; };
        try {
            const was = counted();
            engine.checkEndConditions();
            assert.equal(state.pendingEnd?.outcome, cause === 'survived' ? 'survived' : 'rage');
            assert.equal(counted(), was, `${cause}: counted while the player can still come back to before it`);
            engine.finishGame();
            assert.equal(counted(), was + 1, `${cause}: not counted`);
            assert.deepEqual(diary, [cause === 'survived' ? 'WIN' : 'RAGE', was + 1], 'the diary was written before the day was counted');
            assert.equal(calls.end.diary, 'page');
        } finally { Object.assign(engine, { partyInvitation, generateDiaryEntry }); }
    }
});
await ok('What everybody thinks belongs to the career: a parked run does not take it back', () => {
    const { now } = Date; let clock = 1000;
    Date.now = () => clock;
    try {
        // a day begun, with Egon at 10, and parked
        resetState();
        state.reputation = { Egon: 0, Gabi: 0 }; Object.assign(state.archive, { repAt: 0, repRun: 0 });
        engine.setDifficulty('normal');
        clock = 1100; engine.applyReputation({ Egon: 10 });
        clock = 1200; engine.saveDay();
        const parked = store.get(KEYS.dayState), day = state.runId;
        const back = () => { store.set(KEYS.dayState, parked); state.repAtStart = {}; engine._resumeKind = 'day'; engine.resumeDay(); };
        assert.equal(JSON.parse(parked).runId, 1000, 'the save does not say which run it is');

        // the scene that was open as the page closed is played again
        clock = 1300; engine.applyReputation({ Egon: 25 });
        back();
        assert.equal(state.reputation.Egon, 10, 'a scene played twice counts twice');
        assert.equal(state.runId, day, 'the run is another one after coming back');

        // a week is played meanwhile
        clock = 2000; engine.startWeek('normal');
        assert.equal(state.runId, 2000);
        clock = 2100; engine.applyReputation({ Egon: 30, Gabi: -20 });
        clock = 3000; back();
        assert.deepEqual([state.reputation.Egon, state.reputation.Gabi], [40, -20], 'the parked day threw the week\'s reputation away');
        assert.equal(state.repAtStart.Egon, 30, '"today" counts the week in');

        // and the other way round: the week comes back after the day has moved it
        engine.startWeek('normal'); const week = state.runId; engine.saveWeek();
        const slot = store.get(KEYS.weekState);
        clock = 4000; engine.setDifficulty('normal'); clock = 4100; engine.applyReputation({ Egon: 5 });
        store.set(KEYS.weekState, slot); engine.resumeWeek();
        assert.deepEqual([state.reputation.Egon, state.runId], [45, week], 'the parked week threw the day\'s reputation away');

        // a save from before 8.1 names no run
        const old = JSON.parse(parked); delete old.runId; old.savedAt = 4000;
        store.set(KEYS.dayState, JSON.stringify(old)); engine._resumeKind = 'day'; engine.resumeDay();
        assert.equal(state.reputation.Egon, 45);
        old.savedAt = 5000;
        store.set(KEYS.dayState, JSON.stringify(old)); engine._resumeKind = 'day'; engine.resumeDay();
        assert.equal(state.reputation.Egon, 10);

        // the day begun anew is a run of its own
        state.week.active = false; clock = 6000; engine.softReset();
        assert.equal(state.runId, 6000, 'a day begun anew is taken for the one before it');
    } finally { Date.now = now; state.reputation = {}; Object.assign(state.archive, { repAt: 0, repRun: 0 }); }
});
await ok('Of two machines, the one it moved on last says what everybody thinks', () => {
    const at = (repAt, reputation) => ({ reputation, ...(repAt ? { repAt, repRun: repAt } : {}) });
    const merged = (a, b) => { const { reputation, repAt } = engine.mergeArchives(a, b); return [reputation, repAt]; };
    assert.deepEqual(merged(at(5, { Egon: 1, Gabi: 2 }), at(9, { Egon: 7, Markus: 3 })), [{ Egon: 7, Gabi: 2, Markus: 3 }, 9]);
    assert.deepEqual(merged(at(9, { Egon: 1 }), at(5, { Egon: 7, Markus: 3 })), [{ Egon: 1, Markus: 3 }, 9]);
    // before 8.1 nobody wrote the moment down
    assert.deepEqual(merged(at(0, { Egon: 1 }), at(0, { Egon: 7, Markus: 3 })), [{ Egon: 1, Markus: 3 }, undefined]);
});
await ok('A week out of the picker begins like every other day', () => {
    resetState();
    Object.assign(state, { reputation: { Egon: 30 }, blindStats: true, blindTickets: true, blindRun: false, repAtStart: {} });
    engine.setWeekDifficulty('normal');
    assert.deepEqual(state.repAtStart, { Egon: 30 }, 'the team view has no "today" on Monday');
    assert.equal(state.blindRun, true, 'a Monday played blind does not count');
    Object.assign(state, { blindStats: false, blindTickets: false, reputation: {} });
});
await ok('A mail on its way as the page closed does not block the ones after it', () => {
    resetState();
    engine.setDifficulty('normal');
    state.emailPending = true;
    engine.saveDay();
    engine._resumeKind = 'day'; engine.resumeDay();
    assert.equal(state.emailPending, false);
});

// ----------------------------------------------------------- The gala
console.log('The gala:');
await ok('The clock carries the evening from 17:00 to 23:00', async () => {
    resetState();
    await ensure('party');
    state.pendingEnd = { isParty: true, partyKey: 'k' };
    engine.startParty();
    await new Promise(r => setTimeout(r, 20));
    assert.equal(state.time, 17 * 60, 'the gala starts at 17:00');

    const stand = [];
    for (let i = 0; i < 12; i++) {
        state.partyProgress = i;
        engine.reset();
        stand.push(state.time);
    }
    assert.equal(stand[0], 17 * 60);
    assert.equal(stand[6], 20 * 60, 'after six stations it is 20:00');
    assert.ok(stand.every((t, i) => i === 0 || t > stand[i - 1]), 'the clock has to run forwards');

    state.partyProgress = 12;
    engine.reset();
    assert.equal(state.time, 23 * 60, 'the finale sits at 23:00');
});
await ok('The foyer changes as the evening goes on', async () => {
    resetState();
    await ensure('party');
    state.isPartyMode = true;
    const seenArgs = new Set();
    for (const p of [0, 5, 11]) {
        state.partyProgress = p;
        engine.reset();
        seenArgs.add(calls.terminal[0].text);
    }
    assert.equal(seenArgs.size, 3, 'three stages have to show three versions');
});
await ok('Coming out of a week, the gala opens with a line of its own', async () => {
    resetState();
    await ensure('party');
    engine.startWeek('normal');
    state.pendingEnd = { isParty: true, partyKey: 'k' };
    engine.startParty();
    await new Promise(r => setTimeout(r, 20));
    const fromTheWeek = calls.terminal[0].text;

    resetState();                                               // day mode: unchanged
    state.pendingEnd = { isParty: true, partyKey: 'k' };
    engine.startParty();
    await new Promise(r => setTimeout(r, 20));
    // The two versions are compared, not a German turn of phrase: the difference
    // is what says the week gets a line of its own.
    assert.notEqual(fromTheWeek, calls.terminal[0].text, 'the week gets no line of its own');
});

// ------------------------------------------------------ the changeover
console.log('The night and the changeover:');
await ok('The lead-in picks up how the day went', async () => {
    resetState();
    await ensure('special');
    engine.startWeek('hard');
    const lead = (t, al, cr, fl) => {
        state.week.dayIndex = 2;
        state.tickets = t; state.al = al; state.cr = cr; state.fl = fl;
        state.time = 16 * 60 + 30; state.ticketWarning = true; state.pendingEnd = null;
        engine.queueNightEnd();
        return state.pendingEnd.lead;
    };
    // Six kinds, never a phrase: the lead is a recipe that names the list in
    // data_standby.js its line comes from.
    const kindOf = (...args) => { const l = lead(...args); assert.equal(l.k, 'week.night.lead'); return l.v.line.ref.path[1]; };
    assert.equal(kindOf(9, 20, 20, 20), 'tickets');
    assert.equal(kindOf(0, 20, 20, 20), 'clean');
    assert.equal(kindOf(2, 100, 20, 20), 'aggro');
    assert.equal(kindOf(2, 20, 100, 20), 'radar');
    assert.equal(kindOf(2, 20, 20, 80), 'lazy');
    assert.equal(kindOf(2, 25, 25, 30), 'plain');
    // And the sentence inside the sentence: the countdown sits in it as a recipe.
    assert.deepEqual(lead(2, 25, 25, 30).v.rest, { k: 'week.night.remaining', v: { days: 3 } });
});
await ok('The ticket threshold is reachable', () => {
    // Ten tickets end the day, and a quarter of nine is three.
    const ceiling = Math.ceil(9 * 0.25);
    const src = readFileSync(new URL('../src/engine/engine_week.js', import.meta.url), 'utf-8');
    const m = src.match(/report\.ticketsAfter >= (\d+)/);
    assert.ok(m, 'threshold not found');
    assert.ok(Number(m[1]) <= ceiling,
        `threshold ${m[1]} is above the maximum ${ceiling} - a dead branch`);
});
await ok('Two nights in a row never show the same sleep line', async () => {
    resetState();
    await ensure('special');
    engine.startWeek('normal');
    const seenArgs = [];
    for (let d = 1; d <= 4; d++) {
        state.week.dayIndex = d;
        state.tickets = 2; state.al = 25; state.cr = 25; state.fl = 30;
        state.time = 16 * 60 + 30; state.ticketWarning = true; state.pendingEnd = null;
        engine.queueNightEnd();
        seenArgs.push(JSON.stringify(state.pendingEnd.night.sleep));
    }
    for (let i = 1; i < seenArgs.length; i++) {
        assert.notEqual(seenArgs[i], seenArgs[i - 1], `night ${i + 1} repeats the previous line`);
    }
});
await ok('Every morning gets a line of its own', () => {
    resetState();
    engine.startWeek('easy');
    const seenLines = new Set();
    for (let d = 2; d <= 5; d++) {
        state.week.dayIndex = d - 1;
        state.morningMoodShown = true;
        calls.logs = [];
        state.modal = { open: true, isNight: true };
        engine.continueWeekNight();
        // Compared by IDENTITY, not by the German word: the morning line is a
        // recipe now, and its key is what makes one morning a different morning.
        const morningLine = calls.logs.find(l => typeof l?.k === 'string' && l.k.startsWith('week.morning.'));
        seenLines.add(JSON.stringify(morningLine));
    }
    assert.equal(seenLines.size, 4, 'the four mornings have to differ');
});

await ok('A language switch restarts the news ticker clock', () => {
    resetState();
    // A miniature engine: relocaliseScene from events, the header clock from
    // ui - the harness engine above stubs renderHeader away, and the point
    // here is the real one. The component side ({#key news} recreating the
    // element) cannot run without a DOM; what CAN be checked is its partner:
    // the removal timer has to restart alongside, or the recreated scroll
    // vanishes mid-run on the old clock.
    const mini = {
        state,
        relocaliseScene: events.relocaliseScene,
        relocalisePhone() {}, relocaliseMail() {},
        renderHeader: ui.renderHeader,
    };
    state.activeNews = { msg: 'probe headline' };
    mini.renderHeader();
    const clockBefore = state.newsTimer;
    assert.ok(clockBefore, 'no removal clock started at all');
    mini.relocaliseScene();
    assert.notEqual(state.newsTimer, clockBefore, 'the ticker clock did not restart');
    clearTimeout(state.newsTimer);
    state.newsTimer = null;
    state.activeNews = null;
});

await ok('The suite is still running in its own language at the end', () => {
    // The trap two thirds of this suite were lying in: "The knowledge follows the
    // language" switched over to compare and switched back to a hard-coded 'de'.
    // From there the --lang=en run carried on in German, silently and green.
    // Whoever switches to compare in future switches back to LANG - this line
    // notices at once.
    assert.equal(language(), LANG, 'a test switched the language and did not switch back');
    // Both halves: the rune for the interface and the loaded data tree.
    assert.equal(currentLanguage(), LANG, 'the data tree is in the other language');
});

// ------------------------------------------------- doors taken, and the draw

await ok('A door taken is written down, and the scene has one fewer', () => {
    resetState();
    const ev = { id: 'probe_two', opts: [{ t: 'a' }, { t: 'b' }] };
    assert.equal(engine.openDoorsLeft(ev), true, 'an untouched scene has every door');
    engine.recordOption('probe_two', null, 0, 2);
    assert.equal(engine.openDoorsLeft(ev), true, 'one of two taken is not all of them');
    engine.recordOption('probe_two', null, 1, 2);
    assert.equal(engine.openDoorsLeft(ev), false, 'both taken, nothing left');
});

await ok('A rewritten scene forgets which door was taken', () => {
    resetState();
    // The index is the key, and an option inserted later moves every index
    // below it. Keeping the old bits would tell the player they have read a
    // door they never saw, so the record goes instead.
    engine.recordOption('probe_grow', null, 0, 2);
    engine.recordOption('probe_grow', null, 1, 2);
    const twoDoors = { id: 'probe_grow', opts: [{ t: 'a' }, { t: 'b' }] };
    assert.equal(engine.openDoorsLeft(twoDoors), false, 'both doors of the old scene are taken');
    const threeDoors = { id: 'probe_grow', opts: [{ t: 'a' }, { t: 'neu' }, { t: 'b' }] };
    assert.equal(engine.openDoorsLeft(threeDoors), true, 'a third option voids the old record');

    // And the WRITE has to start over too, not add to bits that now mean
    // other doors: without that, 0b11 | 0b100 would read as all three taken
    // and the scene would be spent without the player ever seeing the new
    // one. Reading alone does not prove this - it was green while the guard
    // in recordOption was gone.
    engine.recordOption('probe_grow', null, 2, 3);
    assert.equal(state.archive.seenOptions.probe_grow, (3 << 16) | 0b100,
        'only the door just taken is set, the stale bits are dropped');
    assert.equal(engine.openDoorsLeft(threeDoors), true, 'two of the three are still open');
});

await ok('A node inside a chain is recorded under its own key', () => {
    resetState();
    const chain = {
        id: 'probe_chain', startNode: 'root',
        nodes: { root: { opts: [{ t: 'a' }] }, deeper: { opts: [{ t: 'b' }, { t: 'c' }] } },
    };
    engine.recordOption('probe_chain', 'root', 0, 1);
    assert.equal(engine.openDoorsLeft(chain), true, 'the second node is still untouched');
    // Not under the bare event id: 313 of the scenes with a choice live in a
    // nodes block and would otherwise all share one record.
    assert.ok(!('probe_chain' in state.archive.seenOptions), 'the bare id must stay unused');
    assert.ok('probe_chain:root' in state.archive.seenOptions, 'the node carries its own key');
    engine.recordOption('probe_chain', 'deeper', 0, 2);
    engine.recordOption('probe_chain', 'deeper', 1, 2);
    assert.equal(engine.openDoorsLeft(chain), false, 'every node read to the end');
});

await ok('The draw takes what was never shown before what has a door open', () => {
    resetState();
    const before = engine.UNSEEN_CHANCE;
    engine.UNSEEN_CHANCE = 1;                      // the dice are not what is under test
    try {
        state.archive.seenEvents = ['known'];
        engine.recordOption('known', null, 0, 2);  // known, one door still open
        const list = [{ id: 'known', opts: [{}, {}] }, { id: 'brandnew', opts: [{}, {}] }];
        for (let i = 0; i < 20; i++) {
            const got = engine.preferUnseen(list);
            assert.deepEqual(got.map(e => e.id), ['brandnew'],
                'the never shown one comes first, every time');
        }
    } finally {
        engine.UNSEEN_CHANCE = before;
        state.archive.seenEvents = [];
    }
});

await ok('With nothing new left, the draw leans to the doors still open', () => {
    resetState();
    const before = engine.UNSEEN_CHANCE;
    engine.UNSEEN_CHANCE = 1;
    try {
        state.archive.seenEvents = ['spent', 'halfread'];
        engine.recordOption('spent', null, 0, 2);
        engine.recordOption('spent', null, 1, 2);     // read to the end
        engine.recordOption('halfread', null, 0, 2);  // one door left
        const list = [{ id: 'spent', opts: [{}, {}] }, { id: 'halfread', opts: [{}, {}] }];
        for (let i = 0; i < 20; i++) {
            assert.deepEqual(engine.preferUnseen(list).map(e => e.id), ['halfread'],
                'the spent scene is passed over while another has something left');
        }
        // And it never empties the list: all spent means the draw goes on as
        // before, rather than returning nothing and stalling the day.
        engine.recordOption('halfread', null, 1, 2);
        assert.equal(engine.preferUnseen(list).length, 2, 'everything read means no preference');
    } finally {
        engine.UNSEEN_CHANCE = before;
        state.archive.seenEvents = [];
    }
});

await ok('Two machines unite the doors they each opened', () => {
    // An OR, not a max(): one took option 0, the other option 2, and max()
    // would answer 4 and lose the first.
    const local = { seenOptions: { scene: (2 << 16) | 0b01 } };
    const cloud = { seenOptions: { scene: (2 << 16) | 0b10, other: (3 << 16) | 0b100 } };
    const out = engine.mergeArchives(local, cloud);
    assert.equal(out.seenOptions.scene & 0xFFFF, 0b11, 'both doors survive the union');
    assert.equal(out.seenOptions.other, (3 << 16) | 0b100, 'a scene only the cloud knows comes over');

    // Masks written against different option counts describe different
    // scenes and cannot be OR-ed; the machine you are on keeps its own.
    const mine  = { seenOptions: { scene: (2 << 16) | 0b01 } };
    const their = { seenOptions: { scene: (3 << 16) | 0b100 } };
    assert.equal(engine.mergeArchives(mine, their).seenOptions.scene, (2 << 16) | 0b01,
        'a rewritten scene is not merged across');
});

await ok('Answering in the terminal is what writes the door down', () => {
    resetState();
    // The six tests above call recordOption directly, so all of them would
    // stay green if the ONE line in chooseOption that calls it were gone and
    // the game wrote nothing down ever again. This drives the real path.
    state.currentEventId = 'probe_flow';
    state.currentChainNode = null;
    state.terminal = {
        mode: 'event',
        event: { type: 'coffee', title: 't', text: 'x', opts: [{ t: 'a' }, { t: 'b' }], isChain: false },
    };
    engine.chooseOption({ t: 'b', m: 0, l: 0, a: 0, b: 0, r: 'x' }, 1);
    assert.equal(state.archive.seenOptions.probe_flow, (2 << 16) | 0b10,
        'the second door of a two-door scene, written by the engine itself');
});

await ok('A save from before the change reads as all doors open', () => {
    resetState();
    delete state.archive.seenOptions;              // exactly what an old save carries
    const ev = { id: 'probe_old', opts: [{ t: 'a' }, { t: 'b' }] };
    assert.equal(engine.openDoorsLeft(ev), true, 'no record means nothing read');
    assert.doesNotThrow(() => engine.preferUnseen([ev, { id: 'x', opts: [{}] }]),
        'the draw must not fall over on an archive without the field');
    // And writing one creates it rather than throwing.
    engine.recordOption('probe_old', null, 0, 2);
    assert.equal(typeof state.archive.seenOptions, 'object', 'the field is created on first write');
});

// --- The leaderboards (Steam) ------------------------------------------------
const lb = await import('../src/engine/leaderboard.js');

await ok('A week is scored in minutes, and a finished week always ranks above a failed one', () => {
    const at = (day, h, m) => ({ won: false, day, time: h * 60 + m, tickets: 0, a: 0, b: 0 });
    assert.equal(lb.weekScore(at(1, 8, 0)), 0, 'Monday 08:00 is nothing yet');
    assert.equal(lb.weekScore(at(3, 14, 12)), 2 * 510 + (14 * 60 + 12 - 480), 'Wednesday 14:12');
    // A loss AT closing time must stay below the morning it never reached.
    assert.ok(lb.weekScore(at(3, 16, 30)) < lb.weekScore(at(4, 8, 0)),
        'a loss at 16:30 on Wednesday outranks Thursday morning');
    assert.equal(lb.weekScore(at(5, 16, 29)), lb.WEEK_MINUTES - 1);
    assert.equal(lb.weekScore(at(5, 23, 0)), lb.WEEK_MINUTES - 1, 'a failed week can never reach a finished one');

    const worst = { won: true, day: 5, time: 990, tickets: 10, a: 100, b: 100 };
    const best = { won: true, day: 5, time: 990, tickets: 0, a: 0, b: 0 };
    assert.equal(lb.weekScore(worst), lb.WEEK_MINUTES, 'the worst finished week');
    assert.equal(lb.weekScore(best), lb.WEEK_MINUTES + lb.COMPOSURE_MAX, 'the calmest finished week');
    assert.equal(lb.composure({ tickets: 3, a: 40, b: 25 }), 60 + 75 + 70);
    // Out-of-range figures cannot push a score past its bounds.
    assert.equal(lb.composure({ tickets: -5, a: -20, b: 150 }), 100 + 100 + 0);
});

await ok('A day is scored by the week\'s rule, and a finished day always ranks above a failed one', () => {
    // The day boards (7.1): a player who had only played the day mode found
    // an empty leaderboard and took it for broken.
    const at = (h, m) => ({ won: false, time: h * 60 + m, tickets: 0, a: 0, b: 0 });
    assert.equal(lb.dayScore(at(8, 0)), 0, '08:00 is nothing yet');
    assert.equal(lb.dayScore(at(14, 12)), 14 * 60 + 12 - 480);
    assert.equal(lb.dayScore(at(16, 30)), lb.SHIFT_MINUTES - 1, 'a loss at closing time stays below a finished day');
    assert.equal(lb.dayScore(at(23, 0)), lb.SHIFT_MINUTES - 1);
    assert.equal(lb.dayScore({ won: true, time: 990, tickets: 10, a: 100, b: 100 }), lb.SHIFT_MINUTES, 'the worst finished day');
    assert.equal(lb.dayScore({ won: true, time: 990, tickets: 0, a: 0, b: 0 }), lb.DAY_MAX, 'the calmest finished day');
    assert.equal(lb.DAY_MAX, 810);
    assert.equal(lb.WEEK_MAX, 2850);

    // Written as a week of one day: one reader for both.
    const entry = lb.dayEntry({ level: 'hard', won: false, cause: 'chef', time: 11 * 60 + 5,
                                tickets: 3, l: 12, a: 40, b: 100, valve: false, warning: true });
    assert.equal(entry.board, 'day_hard');
    assert.equal(entry.score, 11 * 60 + 5 - 480);
    const info = lb.decodeDetails(entry.details);
    assert.equal(info.day, 1);
    assert.equal(info.cause, 'chef');
    assert.equal(info.warning, true);
    assert.deepEqual(info.days, [{ tickets: 3, l: 12, a: 40, b: 100 }, null, null, null, null]);
    assert.equal(lb.dayEntry({ level: 'nonsense', won: true, time: 990 }).board, 'day_normal', 'an unknown level falls back');
});

await ok('The detail values survive the round trip, in the library\'s broken shape as well', () => {
    const run = {
        level: 'hard', won: false, cause: 'rage', day: 3, time: 14 * 60 + 12,
        tickets: 4, l: 35, a: 100, b: 62, valve: true, warning: false,
        log: [
            { dayIndex: 1, endTickets: 1, endL: 10, endA: 20, endB: 15 },
            { dayIndex: 2, endTickets: 2, endL: 22, endA: 48 },                // endB missing: ?? 0
        ],
    };
    const details = lb.encodeDetails(run);
    assert.ok(details.length <= 64, `Steam keeps 64 values, this is ${details.length}`);
    const expect = {
        level: 'hard', cause: 'rage', won: false, day: 3, time: 852,
        tickets: 4, l: 35, a: 100, b: 62, valve: true, warning: false,
        days: [
            { tickets: 1, l: 10, a: 20, b: 15 },
            { tickets: 2, l: 22, a: 48, b: 0 },
            { tickets: 4, l: 35, a: 100, b: 62 },                              // the day it ended on
            null, null,
        ],
    };
    assert.deepEqual(lb.decodeDetails(details), expect, 'plain numbers, as a fixed library returns them');

    // steamworks-ffi-node 0.11.3: entry j arrives as the first j values. The
    // padding value is the one this shape loses.
    const broken = details.map((_, j) => Object.fromEntries(details.slice(0, j).map((v, i) => [i, v])));
    assert.deepEqual(lb.decodeDetails(broken), expect, 'the shape 0.11.3 returns');
    assert.deepEqual(lb.decodeDetails(details.map((_, j) => details.slice(0, j))), expect,
        'the same shape as arrays, which is what main.cjs sends across');

    assert.equal(lb.decodeDetails([]), null, 'no details');
    assert.equal(lb.decodeDetails(details.slice(0, 12)), null, 'a short list is not read');
    assert.equal(lb.decodeDetails([99, ...details.slice(1)]), null, 'an unknown format is not read');

    const won = lb.decodeDetails(lb.encodeDetails({ ...run, won: true, cause: 'gala', day: 5 }));
    assert.equal(won.won, true, 'a gala is a finished week');
    assert.equal(lb.weekEntry({ ...run, level: 'easy' }).board, 'week_easy');
    assert.deepEqual(Object.keys(lb.BOARD_NAMES).sort(), [...lb.MODES].sort(), 'a mode without boards, or boards without a mode');
});

await ok('Every way a day can end has a code on the wire', () => {
    // encodeDetails() writes CAUSES.indexOf(cause), and an unknown cause
    // comes out as 0 - which is 'time', a won run. A fifth ending added to
    // checkEndConditions() without a code would stand on the leaderboard as
    // a day seen through to closing time, at 0 errors and 0 warnings.
    const core = readFileSync(new URL('../src/engine/engine_core.js', import.meta.url), 'utf-8');
    const causes = [...core.matchAll(/queueEnd\(\{[\s\S]*?cause: "(\w+)"/g)].map(m => m[1]);
    assert.ok(causes.length >= 4, `only ${causes.length} endings found - has queueEnd() changed shape?`);
    for (const cause of [...new Set(causes), 'gala']) {
        assert.ok(lb.CAUSES.includes(cause), `the ending "${cause}" has no code in CAUSES and would be sent as a won day`);
    }
});

await ok('The All tab merges the three boards: points first, then the harder level', () => {
    const merged = lb.mergeBoards({
        easy:   [{ steamId: 'a', score: 2700, rank: 1 }, { steamId: 'b', score: 1200, rank: 2 }],
        normal: [{ steamId: 'c', score: 2700, rank: 1 }],
        hard:   [{ steamId: 'd', score: 2550, rank: 1 }],
    });
    assert.deepEqual(merged.map(r => `${r.steamId}:${r.level}`), ['c:normal', 'a:easy', 'd:hard', 'b:easy']);
    assert.deepEqual(lb.mergeBoards(null), [], 'nothing fetched yet');
});

await ok('Both endings of a week submit it, with the figures it ended on', async () => {
    const { platform } = await import('../src/platform.js');
    const real = { isDesktop: platform.isDesktop, submit: platform.leaderboardSubmit };
    const sent = [];
    platform.isDesktop = true;
    platform.leaderboardSubmit = async (board, score, details) => {
        sent.push({ board, score, info: lb.decodeDetails(details) });
        return { ok: true, scoreChanged: true, rank: 3, previousRank: 9 };
    };
    try {
        // A lost Wednesday.
        resetState();
        engine.startWeek('hard');
        state.week.dayIndex = 3;
        state.week.weekLog = [
            { dayIndex: 1, endTickets: 1, endL: 10, endA: 20, endB: 15 },
            { dayIndex: 2, endTickets: 2, endL: 22, endA: 48, endB: 30 },
        ];
        state.time = 14 * 60 + 12; state.tickets = 4;
        state.fl = 35; state.al = 100; state.cr = 62;
        state.rageWarningReceived = true;           // the valve is spent: 100 is the end
        engine.checkEndConditions();
        engine.finishGame();
        assert.equal(sent.length, 1, 'a lost week was not submitted');
        assert.equal(sent[0].board, 'week_hard');
        assert.equal(sent[0].score, 2 * 510 + 372);
        assert.equal(sent[0].info.cause, 'rage');
        assert.equal(sent[0].info.valve, true, 'the spent valve did not travel');
        assert.deepEqual(sent[0].info.days[2], { tickets: 4, l: 35, a: 100, b: 62 }, 'not the figures it ended on');
        await Promise.resolve();
        assert.deepEqual(state.scoreSubmit, { pending: false, mode: 'week', score: 1392, level: 'hard', scoreChanged: true, rank: 3 },
            'the end screen does not learn what Steam answered');

        // The Friday gala, the other way a week ends.
        resetState();
        engine.startWeek('easy');
        state.week.dayIndex = 5;
        state.tickets = 1; state.al = 20; state.cr = 30;
        state.currentPartyKey = 'layer8_party_played';
        state.isPartyMode = true;
        state.dayActive = true;
        state.currentEventId = 'party_finale_gossip';
        await ensure('party');
        engine.finishParty('SYNERGY!', 'Testabend.');
        localStorage.removeItem('layer8_party_played');
        assert.equal(sent.length, 2, 'the gala did not submit the week');
        assert.equal(sent[1].board, 'week_easy');
        assert.equal(sent[1].info.cause, 'gala');
        assert.equal(sent[1].score, lb.WEEK_MINUTES + lb.composure({ tickets: 1, a: 20, b: 30 }));

        // A browser has no Steam: nothing is sent and the end screen says nothing.
        resetState();
        platform.isDesktop = false;
        engine.startWeek('normal');
        state.week.dayIndex = 2; state.time = 10 * 60; state.al = 100;
        state.rageWarningReceived = true;
        state.scoreSubmit = null;
        engine.checkEndConditions();
        engine.finishGame();
        assert.equal(sent.length, 2, 'the web build submitted a week');
        assert.equal(state.scoreSubmit, null);
    } finally {
        platform.isDesktop = real.isDesktop;
        platform.leaderboardSubmit = real.submit;
        state.scoreSubmit = null;
    }
});

await ok('A day of the day mode reaches its board, and a day inside a week does not', async () => {
    const { platform } = await import('../src/platform.js');
    const real = { isDesktop: platform.isDesktop, submit: platform.leaderboardSubmit };
    const sent = [];
    platform.isDesktop = true;
    platform.leaderboardSubmit = async (board, score, details) => {
        sent.push({ board, score, info: lb.decodeDetails(details) });
        return { ok: true, scoreChanged: false, rank: 12 };
    };
    try {
        // A Monday lost to the boss at 11:05.
        resetState();
        engine.setDifficulty('hard');
        state.dayActive = true;
        state.time = 11 * 60 + 5; state.tickets = 3;
        state.fl = 12; state.al = 40; state.cr = 100;
        state.chefWarningReceived = true;           // the warning is spent: 100 is the end
        engine.checkEndConditions();
        engine.finishGame();
        assert.equal(sent.length, 1, 'a lost day was not submitted');
        assert.equal(sent[0].board, 'day_hard');
        assert.equal(sent[0].score, 11 * 60 + 5 - 480);
        assert.equal(sent[0].info.cause, 'chef');
        assert.deepEqual(sent[0].info.days[0], { tickets: 3, l: 12, a: 40, b: 100 }, 'not the figures it ended on');
        await Promise.resolve();
        assert.deepEqual(state.scoreSubmit, { pending: false, mode: 'day', score: 185, level: 'hard', scoreChanged: false, rank: 12 });

        // A Friday seen through to closing time.
        resetState();
        engine.setDifficulty('easy');
        state.dayActive = true;
        state.time = 16 * 60 + 30; state.tickets = 2; state.al = 30; state.cr = 10;
        engine.checkEndConditions();
        engine.finishGame();
        assert.equal(sent.length, 2, 'a finished day was not submitted');
        assert.equal(sent[1].board, 'day_easy');
        assert.equal(sent[1].info.cause, 'time');
        assert.equal(sent[1].score, lb.SHIFT_MINUTES + lb.composure({ tickets: 2, a: 30, b: 10 }));

        // The gala after a day: the day goes as a gala, once.
        resetState();
        engine.setDifficulty('normal');
        state.tickets = 1; state.al = 20; state.cr = 30;
        state.currentPartyKey = 'layer8_party_played';
        state.isPartyMode = true;
        state.dayActive = true;
        state.currentEventId = 'party_finale_gossip';
        await ensure('party');
        engine.finishParty('SYNERGY!', 'Testabend.');
        localStorage.removeItem('layer8_party_played');
        assert.equal(sent.length, 3, 'the gala did not submit the day');
        assert.equal(sent[2].board, 'day_normal');
        assert.equal(sent[2].info.cause, 'gala');

        // A day inside a week ends in a night, and a lost one ends the week:
        // either way the week's board, never the day's.
        resetState();
        engine.startWeek('normal');
        state.week.dayIndex = 2; state.time = 10 * 60; state.al = 100;
        state.rageWarningReceived = true;
        engine.checkEndConditions();
        engine.finishGame();
        assert.deepEqual(sent.slice(3).map(e => e.board), ['week_normal'], 'a week day went to a day board');
    } finally {
        platform.isDesktop = real.isDesktop;
        platform.leaderboardSubmit = real.submit;
        state.scoreSubmit = null;
    }
});

await ok('The gala scores the day it followed, and its clock earns no workday achievements', async () => {
    // startParty() wipes laziness, aggro and radar and sets the clock to
    // 17:00. The run is submitted when the evening ends, and up to 7.1.1 it
    // was submitted with the evening's figures: the radar always 0, the aggro
    // the party's. Measured with 6 tickets, aggro 70 and radar 85 at 16:30: a
    // day sent 750 instead of 595, a week 2790 instead of 2635, and the
    // Friday on the balance sheet read 0/0/0. On the first choice of the
    // evening Ninja, Zen Master and Swot were all true as well - and went to
    // Steam. The two gala tests above set the figures just before
    // finishParty() and so never met the wipe; this one comes in at 16:30.
    const { platform } = await import('../src/platform.js');
    const { PARTY_BADGES } = await import('../src/engine/engine_core.js');
    // The bench stubs updateUI(); the real one runs the checks after every
    // choice, the evening's included.
    const ui = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    assert.match(ui.slice(ui.indexOf('updateUI: function')), /^\s+this\.checkAchievements\(\);/m,
        'updateUI() no longer runs the achievement checks - this test calls them for it');
    const real = { isDesktop: platform.isDesktop, submit: platform.leaderboardSubmit };
    const sent = [];
    platform.isDesktop = true;
    platform.leaderboardSubmit = async (board, score, details) => {
        sent.push({ board, score, info: lb.decodeDetails(details) });
        return { ok: true, scoreChanged: true, rank: 1 };
    };
    await ensure('party');
    const FREE = ['ach_ninja', 'ach_zen', 'ach_workaholic'];
    try {
        for (const mode of ['day', 'week']) {
            resetState();
            if (mode === 'day') engine.setDifficulty('hard');
            else { engine.startWeek('hard'); state.week.dayIndex = 5; state.meetingDone = true; }
            state.archive.achievements = [...PARTY_BADGES];
            state.dayActive = true;
            state.time = 16 * 60 + 30; state.tickets = 6;
            state.fl = 55; state.al = 70; state.cr = 85;
            state.coffeeConsumed = 2;
            state.rageWarningReceived = true; state.chefWarningReceived = true;

            engine.checkEndConditions();
            assert.equal(state.pendingEnd?.isParty, true, `${mode}: 16:30 did not invite to the gala`);
            engine.finishGame();
            await new Promise(r => setTimeout(r, 0));
            assert.equal(state.isPartyMode, true, `${mode}: the gala did not begin`);
            assert.equal(state.cr, 0, `${mode}: the evening no longer starts from a clean slate - this test needs rethinking`);

            // A choice of the evening, by the clock it runs on.
            calls.achs = [];
            state.time = 18 * 60;
            engine.checkAchievements();
            assert.deepEqual(calls.achs.filter(id => FREE.includes(id)), [], `${mode}: the gala hands out workday achievements`);

            // The evening ends: its own figures stand in the party report,
            // the day's go to the board and the balance sheet.
            state.time = 23 * 60; state.fl = 20; state.al = 30;
            state.currentEventId = 'party_finale_gossip';
            engine.finishParty('SYNERGY!', 'Testabend.');
            localStorage.removeItem('layer8_party_played');
            assert.deepEqual([calls.end.party.l, calls.end.party.a], [20, 30], `${mode}: the party report lost the evening's figures`);

            const last = sent.at(-1);
            const calm = lb.composure({ tickets: 6, a: 70, b: 85 });
            assert.equal(last.board, `${mode}_hard`);
            assert.equal(last.info.cause, 'gala');
            assert.equal(last.score, (mode === 'day' ? lb.SHIFT_MINUTES : lb.WEEK_MINUTES) + calm,
                `${mode}: the gala was scored on the evening, not on the day`);
            assert.deepEqual([last.info.time, last.info.tickets, last.info.l, last.info.a, last.info.b], [990, 6, 55, 70, 85],
                `${mode}: the details carry the evening's figures`);
            if (mode === 'week') {
                const friday = calls.end.balance.rows.at(-1);
                assert.deepEqual([friday.tickets, friday.l, friday.a, friday.b], [6, 55, 70, 85],
                    'the Friday on the balance sheet shows the evening');
            }
        }
        // The next day starts without them.
        resetState();
        assert.equal(state.closingFigures, null, 'a new day still carries the last gala\'s figures');
    } finally {
        platform.isDesktop = real.isDesktop;
        platform.leaderboardSubmit = real.submit;
        state.scoreSubmit = null;
    }
});

await ok('The window has a few fixed sizes, and a wrong one changes nothing', async () => {
    // electron/window.cjs: what the display settings offer in the desktop
    // version. Up to 7.2 there was full screen or 1366 by 768, forgotten at
    // every start.
    const { SIZES, FULL, fitting, whole, sizeOn, place, zoomOn, parse, choose } = createRequire(import.meta.url)('../electron/window.cjs');
    for (const [k, [w, h]] of Object.entries(SIZES)) {
        assert.equal(k, `${w}x${h}`, 'a size under another name');
        assert.ok(w > 1024, `${k} would put the game into its phone layout`);
        assert.equal(w * 9, h * 16, `${k} is not 16:9`);
    }
    // A screen as Electron describes it: `w` by `h` pixels at a scale, with a
    // taskbar of 40 points. The sizes are the screen's pixels, not its points.
    const display = (w, h, scaleFactor = 1, bar = 40) => {
        const size = { width: Math.round(w / scaleFactor), height: Math.round(h / scaleFactor) };
        return { size, scaleFactor, workArea: { ...size, height: size.height - bar } };
    };
    const offered = {
        'a small laptop': [display(1366, 768), ['1280x720']],
        'Full HD': [display(1920, 1080), ['1600x900', '1280x720']],
        'Full HD, no taskbar': [display(1920, 1080, 1, 0), ['1600x900', '1280x720']],
        'Full HD at 150 %': [display(1920, 1080, 1.5), ['1600x900', '1280x720']],
        '1920 by 1200': [display(1920, 1200), ['1920x1080', '1600x900', '1280x720']],
        'WQHD': [display(2560, 1440), ['1920x1080', '1600x900', '1280x720']],
        'WQHD at 150 %': [display(2560, 1440, 1.5), ['1920x1080', '1600x900', '1280x720']],
        '4K at 200 %': [display(3840, 2160, 2), ['2560x1440', '1920x1080', '1600x900', '1280x720']],
    };
    for (const [name, [on, sizes]] of Object.entries(offered)) assert.deepEqual(fitting(on), sizes, name);
    for (const [w, h] of [[1920, 1080], [2560, 1440], [3840, 2160], [1366, 768]]) for (const scale of [1, 1.25, 1.5, 1.75, 2])
        assert.equal(whole(display(w, h, scale)), `${w}x${h}`, `full screen under a wrong name at ${scale}`);
    // The window is that many pixels wide whatever the scale, and the page in
    // it never narrower than the layout for a window needs.
    for (const scale of [1, 1.25, 1.5, 2, 2.5]) for (const k of Object.keys(SIZES)) {
        const at = place(display(3840, 2160, scale), k);
        assert.ok(Math.abs(at.width * scale - SIZES[k][0]) <= scale && Math.abs(at.height * scale - SIZES[k][1]) <= scale, `${k} at ${scale} is ${at.width * scale} pixels wide`);
        for (const full of [false, true]) for (const [w, h] of [[3840, 2160], [1920, 1080]]) {
            const on = display(w, h, scale), zoom = zoomOn(on, { full, size: k });
            assert.ok((full ? on.size : place(on, k)).width / zoom > 1279 && zoom <= 1, `${full ? 'full screen' : k} on ${w} at ${scale} shows the phone's layout`);
        }
    }
    assert.deepEqual(place(display(1920, 1080), '1280x720'), { width: 1280, height: 720 });
    assert.deepEqual([zoomOn(display(1920, 1080), { full: true, size: '1280x720' }), zoomOn(display(1920, 1080), { full: false, size: '1280x720' })], [1, 1], 'an ordinary screen is drawn smaller');
    // Chosen at the desk, opened on the laptop: the largest there is room for.
    assert.equal(sizeOn(display(1920, 1080), '2560x1440'), '1600x900');
    assert.equal(sizeOn(display(1366, 768), '1920x1080'), '1280x720');
    assert.equal(sizeOn(display(2560, 1440), '1600x900'), '1600x900');
    // The file: nothing, rubbish and an unknown size are the first start.
    for (const text of [null, '', '{', '[]', 'null', '{"size":"9x9"}', '{"size":"toString"}']) assert.deepEqual(parse(text), { full: true, size: null }, `${text}`);
    const kept = { full: false, size: '1600x900' };
    assert.deepEqual(parse(JSON.stringify(kept)), kept, 'the choice is not read back');
    assert.deepEqual(choose(kept, 'toggle'), { full: true, size: '1600x900' });
    assert.deepEqual(choose(choose(kept, 'toggle'), 'toggle'), kept, 'leaving full screen forgets the size');
    assert.deepEqual(choose(kept, FULL), { full: true, size: '1600x900' });
    assert.deepEqual(choose(choose(kept, FULL), 'window'), kept);
    // Never chosen: the largest there is room for, which is the one to recommend.
    assert.deepEqual([[1920, 1080], [2560, 1440], [3840, 2160]].map(([w, h]) => sizeOn(display(w, h), choose(parse(null), 'window').size)), ['1600x900', '1920x1080', '2560x1440']);
    for (const want of ['constructor', '1x1', '', undefined]) assert.equal(choose(kept, want), kept, `${want} changed the window`);

    // The engine takes the shell's answer, and a browser has none.
    const { platform } = await import('../src/platform.js');
    const { ui } = await import('../src/engine/engine_ui.js');
    const real = platform.windowMode, asked = [];
    const page = { state: { windowMode: 'full', windowSizes: [], windowScreen: '' }, setWindowMode: ui.setWindowMode };
    await page.setWindowMode();
    assert.deepEqual(page.state, { windowMode: 'full', windowSizes: [], windowScreen: '' }, 'the row appears in a browser');
    try {
        platform.windowMode = async (want) => { asked.push(want); return { mode: '1280x720', sizes: ['1280x720'], screen: '1366x768' }; };
        await ui.toggleFullscreen.call(page);
        assert.deepEqual([asked, page.state], [['toggle'], { windowMode: '1280x720', windowSizes: ['1280x720'], windowScreen: '1366x768' }]);
    } finally { platform.windowMode = real; }

    // main.cjs starts with the kept choice, and the size is the game's own.
    const main = readFileSync(new URL('../electron/main.cjs', import.meta.url), 'utf-8');
    assert.match(main, /zoomFactor: windows\.zoomOn\(/, 'the first picture is drawn before the zoom is set');
    assert.match(main, /useContentSize: true/); assert.match(main, /fullscreen: chosen\.full,/);
    assert.match(readFileSync(new URL('../src/components/SettingsView.svelte', import.meta.url), 'utf-8'), /game\.windowSizes\.length \? \[\{ kind: 'select'/, 'the rows are there without a window to size');
    // An open list is drawn by the page: its keys are not the game's.
    assert.match(readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8'), /if \(event\.target\.tagName === 'OPTION'\) return;[\s\S]*key === 'escape'/, 'Escape in an open list shuts the menu');
});

await ok('The start is in the look the player has, from the first picture', async () => {
    // index.html decides before anything has loaded, with the engine's own key
    // and width written out - a script in the markup cannot import them.
    const { STAGE_RELEASED } = await import('../src/engine/engine_stage.js');
    const src = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');
    const page = src('index.html'), first = page.match(/<body[^>]*>\s*<script>([\s\S]*?)<\/script>/)?.[1];
    assert.ok(first, 'the script is not the first thing in the body: the start screen is drawn before it');
    const layout = src('src/engine/engine_ui.js').match(/PHONE_LAYOUT: '([^']+)'/)[1];
    const marksFor = (stored, narrow) => {
        const marks = [];
        new Function('localStorage', 'matchMedia', 'document', first)(
            { getItem: (k) => { assert.equal(k, KEYS.stage, 'another key than the switch writes'); return stored; } },
            (q) => { assert.equal(q, layout, 'another width than the engine asks for'); return { matches: narrow }; },
            { body: { classList: { add: (...c) => marks.push(...c) } } });
        return marks;
    };
    const pixel = ['stage-live', 'stage-front', 'stage-wait'];
    assert.deepEqual([marksFor(null, false), marksFor('true', false)], [STAGE_RELEASED ? pixel : [], pixel]);
    assert.deepEqual([marksFor('false', false), marksFor(null, true)], [[], []], 'the classic look starts in the other one');
    // And the engine takes the wait back, whether the house came or not.
    const engine = src('src/engine/engine_stage.js');
    assert.match(engine, /afterFrames\(on \? 3 : 0, \(\) => marks\.remove\('stage-wait'\)\)/);
    assert.match(engine, /The stage did not load:', err\);\s*this\.stageShow\(false\)/, 'a house that never comes leaves the look half on');
    assert.match(src('src/stage.css'), /body\.stage-wait [^{]*\[role="dialog"\][^{]*\{ animation: px-wait 1\.5s; \}/, 'nothing brings the start screen when the house is late');
});

await ok('A desktop build carries what Steam needs for the system it is for', async () => {
    // koffi's native file is a package per system, and npm installs the one of
    // the computer it runs on: built on Linux, the Windows game found no Steam.
    const pack = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf-8'));
    const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url), 'utf-8')).packages;
    assert.match(pack.scripts['build:win'], /node tools\/koffi-win\.mjs && electron-builder --win/);
    assert.deepEqual(pack.build.win.extraResources, [{ from: 'build/koffi', to: 'koffi' }]);
    assert.equal(pack.build.afterPack, 'tools/check-desktop.cjs');
    assert.equal(lock['node_modules/@koromix/koffi-win32-x64'].version, lock['node_modules/koffi'].version, 'koffi and its Windows half are of two versions');
    // the guard itself, on a package put together here
    const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = await import('node:fs');
    const { tmpdir } = await import('node:os'), { join, dirname } = await import('node:path');
    const guard = createRequire(import.meta.url)('./check-desktop.cjs'), out = mkdtempSync(join(tmpdir(), 'l8p-pack-'));
    const put = (f) => { mkdirSync(dirname(join(out, 'resources', f)), { recursive: true }); writeFileSync(join(out, 'resources', f), ''); };
    try {
        put('app.asar.unpacked/node_modules/@koromix/koffi-linux-x64/linux_x64/koffi.node');
        put('app.asar.unpacked/steamworks_sdk/redistributable_bin/linux64/libsteam_api.so');
        put('app.asar.unpacked/steamworks_sdk/redistributable_bin/win64/steam_api64.dll');
        assert.deepEqual(guard.missing(out, 'linux'), []);
        assert.equal(guard.missing(out, 'win32').length, 1, 'the Linux file passes for the Windows one');
        await assert.rejects(guard({ appOutDir: out, electronPlatformName: 'win32' }), /would start without Steam/);
        put('koffi/win32_x64/koffi.node');
        assert.deepEqual(guard.missing(out, 'win32'), []);
    } finally { rmSync(out, { recursive: true, force: true }); }
});

await ok('The desktop page has no Node, and one door to the main process', () => {
    // Until 7.0 the window ran with nodeIntegration on and contextIsolation
    // off: the page could require('electron') and reach every channel - and
    // since the leaderboards, a live Steam session behind them. Now it is
    // sandboxed, and electron/preload.cjs hands it named functions, one per
    // channel. The three files have to agree, or a channel goes deaf (a
    // function with no handler) or stays open with nothing to guard it.
    const main = readFileSync(new URL('../electron/main.cjs', import.meta.url), 'utf-8');
    const preload = readFileSync(new URL('../electron/preload.cjs', import.meta.url), 'utf-8');
    const steam = readFileSync(new URL('../src/platform_steam.js', import.meta.url), 'utf-8');

    const prefs = main.match(/webPreferences: \{([\s\S]*?)\}/)?.[1] ?? '';
    assert.match(prefs, /contextIsolation: true/, 'contextIsolation is off again');
    assert.match(prefs, /nodeIntegration: false/, 'the page has Node again');
    assert.match(prefs, /sandbox: true/, 'the page is no longer sandboxed');
    assert.match(prefs, /preload: path\.join\(__dirname, 'preload\.cjs'\)/, 'the preload is not loaded');

    // Every channel the preload uses is one main.cjs handles, the same way
    // round: invoke answers through handle(), send through on().
    const handled = new Set([...main.matchAll(/ipcMain\.(?:on|handle)\('([a-z-]+)'/g)].map(m => m[1]));
    const used = [...preload.matchAll(/ipcRenderer\.(send|invoke)\('([a-z-]+)'/g)];
    assert.deepEqual([...new Set(used.map(m => m[2]))].sort(), [...handled].sort(),
        'preload.cjs and main.cjs disagree about the channels');
    for (const [, how, channel] of used) {
        const kind = how === 'invoke' ? 'handle' : 'on';
        assert.ok(main.includes(`ipcMain.${kind}('${channel}'`), `"${channel}" is ${how}d but main.cjs answers it with the other kind`);
    }

    // platform_steam.js calls what the preload exposes, all of it, and nothing else.
    const exposed = [...preload.matchAll(/^\s+(\w+):\s+\(/gm)].map(m => m[1]).sort();
    const called = [...new Set([...steam.matchAll(/bridge\.(\w+)\(/g)].map(m => m[1]))].sort();
    assert.deepEqual(called, exposed, 'platform_steam.js and the bridge disagree');

    // No Node in the page, anywhere in src/.
    const files = [];
    const walk = (dir) => {
        for (const entry of readdirSync(new URL(`../${dir}`, import.meta.url), { withFileTypes: true })) {
            const p = `${dir}/${entry.name}`;
            if (entry.isDirectory()) walk(p);
            else if (/\.(js|svelte)$/.test(entry.name)) files.push(p);
        }
    };
    walk('src');
    for (const file of files) {
        const src = readFileSync(new URL(`../${file}`, import.meta.url), 'utf-8');
        assert.ok(!/\brequire\s*\(|ipcRenderer\./.test(src), `${file} reaches for Node or ipcRenderer`);
    }

    // And the window stays one page, with only web addresses let out.
    assert.match(main, /'will-navigate', \(event, url\) => \{\s*if \(url !== win\.webContents\.getURL\(\)\) event\.preventDefault\(\);/,
        'the window can be navigated away from the game');
    assert.match(main, /ipcMain\.on\('open-external-browser', \(event, url\) => \{\s*if \(!isWebUrl\(url\)\) return;/,
        'any address reaches shell.openExternal again');
});

await ok('The main process allows exactly the boards the game submits to, each to its ceiling', () => {
    // main.cjs cannot import leaderboard.js - only docs/ and electron/ are
    // packaged - so it keeps its own allow-list and its own score ceilings.
    // A board renamed on one side only would be refused there in silence, and
    // a day board under the week's ceiling would take a score no day can earn.
    const main = readFileSync(new URL('../electron/main.cjs', import.meta.url), 'utf-8');
    const body = main.match(/const LEADERBOARDS = \{([^}]*)\}/)?.[1] ?? '';
    const listed = Object.fromEntries([...body.matchAll(/([a-z_]+): (DAY_MAX|WEEK_MAX)/g)].map(m => [m[1], m[2]]));
    const want = Object.fromEntries(lb.MODES.flatMap(mode =>
        Object.values(lb.BOARD_NAMES[mode]).map(name => [name, mode === 'day' ? 'DAY_MAX' : 'WEEK_MAX'])));
    assert.deepEqual(listed, want, 'main.cjs allows other boards than the game uses, or under the wrong ceiling');
    for (const [name, minutes] of [['DAY_MAX', lb.SHIFT_MINUTES], ['WEEK_MAX', lb.WEEK_MINUTES]]) {
        const max = main.match(new RegExp(`const ${name} = (\\d+) \\+ (\\d+);`));
        assert.ok(max, `${name} is no longer written as minutes plus bonus`);
        assert.equal(Number(max[1]), minutes, `${name}: the minutes differ`);
        assert.equal(Number(max[2]), lb.COMPOSURE_MAX, `${name}: the bonus differs`);
    }
    assert.match(main, /points > LEADERBOARDS\[board\]\) return null;/, 'an upload is no longer held to its board\'s ceiling');
});

await ok('The bug report goes to one form, written by the tool that reads it', async () => {
    // The form was deleted in November 2026 and the reports went nowhere for
    // days: the post is no-cors, so the game said "Sent" every time. The ids
    // live in one file now, written by tools/report-form.mjs out of the
    // published page.
    const { REPORT_FORM } = await import('../src/engine/report_form.js');
    assert.match(REPORT_FORM.url, /^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/formResponse$/, 'not a form\'s post address');
    const ids = [REPORT_FORM.cat, REPORT_FORM.desc, REPORT_FORM.debug];
    for (const id of ids) assert.match(id, /^entry\.\d+$/, `"${id}" is not a field id`);
    assert.equal(new Set(ids).size, 3, 'two fields share an id');
    // No second copy that a rewrite would miss.
    const uiSrc = readFileSync(new URL('../src/engine/engine_ui.js', import.meta.url), 'utf-8');
    assert.ok(!/entry\.\d{5,}|docs\.google\.com\/forms/.test(uiSrc), 'engine_ui.js carries a form address of its own again');
    assert.match(uiSrc, /const FORM_URL = REPORT_FORM\.url;/, 'the report no longer posts to REPORT_FORM');

    // The reader, on a page shaped like Google's.
    const tool = await import('./report-form.mjs');
    const page = (types) => `<script>var FB_PUBLIC_LOAD_DATA_ = ${JSON.stringify([null, [null, [
        [1, 'Kategorie', null, types[0], [[111, null, 0]]],
        [2, 'Beschreibung', null, types[1], [[222, null, 0]]],
        [9, 'A heading', null, 8, null],
        [3, 'Debug', null, types[2], [[333, null, 0]]],
    ]]])};</script>`;
    assert.deepEqual(tool.fieldsOf(tool.readQuestions(page([0, 1, 1]))),
        { cat: 'entry.111', desc: 'entry.222', debug: 'entry.333' }, 'the ids were read wrong');
    assert.throws(() => tool.fieldsOf(tool.readQuestions(page([3, 1, 1]))), /short answer/,
        'a drop-down category was accepted - it would reject every value it does not list');
    assert.throws(() => tool.readQuestions('<html>closed</html>'), /no form/, 'a page without a form was read');
    assert.equal(tool.formIdOf('https://docs.google.com/forms/d/e/1FAIpQ_x-y/viewform?usp=pp_url'), '1FAIpQ_x-y');
    assert.equal(tool.formIdOf('https://docs.google.com/forms/d/abc/edit'), null, 'the editor\'s link was taken for the public one');

    // And the rewrite touches the values and nothing else.
    const src = readFileSync(new URL('../src/engine/report_form.js', import.meta.url), 'utf-8');
    const out = tool.rewrite(src, 'https://docs.google.com/forms/d/e/NEW/formResponse', { cat: 'entry.1', desc: 'entry.2', debug: 'entry.3' });
    assert.ok(out.includes("url: 'https://docs.google.com/forms/d/e/NEW/formResponse',"), 'the address was not rewritten');
    assert.ok(out.includes("debug: 'entry.3',"), 'a field was not rewritten');
    assert.equal(out.split('\n').length, src.split('\n').length, 'the rewrite added or lost lines');
});

// ------------------------------------------------------- GlobalCorp FM (7.2)
console.log('GlobalCorp FM:');
{
    const { radio, spotFits, radioChoices, radioDayKey, radioContext,
            RADIO_QUIET_MS, RADIO_GAP_MS, RADIO_GAP_SPREAD_MS, RADIO_FIRST_MS, RADIO_FIRST_SPREAD_MS,
            RADIO_MODES, RADIO_JINGLE_CHANCE, RADIO_POINTED_CHANCE, RADIO_LONG_QUIET_MS,
            RADIO_EARLY_MS, RADIO_EARLY_SHARE, RADIO_RETRY_MS, RADIO_TICK_MS } = await import('../src/engine/engine_radio.js');
    const { RADIO_LONG_KINDS } = await import('../src/engine/radio_kinds.js');
    const { MUSIC_DIR, MUSIC_STINGS } = await import('../src/engine/music_files.js');
    const JINGLE = MUSIC_DIR + MUSIC_STINGS.fm_jingle.stereo;
    const { drawAmong, returnToBag, stillInBag } = await import('../src/engine/draw_bag.js');
    const { captionAt, captionPieces } = await import('../src/engine/captions.js');
    const { ui } = await import('../src/engine/engine_ui.js');
    await ensure('radio');
    const wait = (ms) => new Promise(r => setTimeout(r, ms));
    const srcOf = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf-8');

    // An element that remembers what it was told. `refuse` stands in for a
    // file that is not there: play() rejects, as a 404 does.
    class RadioAudio {
        constructor() { this.src = ''; this.volume = 1; this.paused = true; this.currentTime = 0; this._h = {}; this.plays = 0; }
        play() { this.plays++; if (RadioAudio.refuse) return Promise.reject(new Error('404')); this.paused = false; return Promise.resolve(); }
        pause() { this.paused = true; }
        addEventListener(e, f) { this._h[e] = f; }
    }
    const clock = { now: 10_000_000 };
    const RealAudio = globalThis.Audio;

    /** A working day at the idle terminal, quiet for a minute, the roll always won. */
    const onAir = () => {
        resetState();
        Object.assign(state, { fmEnabled: true, fmOnAir: false, narrationVolume: 0.8, isPartyMode: false,
                               isEmailOpen: false, intranetOpen: false, loreOpen: false, vendingOpen: false,
                               narratable: null });
        state.terminal = { mode: 'idle', variant: 'system', className: '' };
        // A new player: nobody's standing moves a greeting ahead. The
        // reputation is the career's, so resetState() leaves it alone.
        state.reputation = Object.fromEntries(Object.keys(state.reputation).map(name => [name, 0]));
        const fm = { ...engine, ...radio };
        Object.assign(fm, { radioEl: null, radioNode: null, radioIndex: null, radioHeard: null, radioLastKind: null,
                            radioPausedByTab: false, radioNextAt: 0, radioStillSince: clock.now - 60_000,
                            radioFadeTimer: null, duckReasons: null, speaking: false, interrupted: false,
                            heldLine: null, pausedByTab: false, _interruptions: null, lesson: undefined,
                            volumeWorks: null, bgmTracks: {},
                            // No station ID owed, ever, until a test starts a
                            // day: the tests below hear the spot itself; the
                            // jingle has tests of its own.
                            radioJingle: false, radioSpotSrc: null, radioSinceJingle: -Infinity });
        fm.radioClock = () => clock.now;
        // Every roll won, and every spread at its least - unless a test says
        // otherwise with rolls().
        fm.radioRandom = () => 0;
        RadioAudio.refuse = false;
        globalThis.Audio = RadioAudio;
        return fm;
    };
    const done = () => { globalThis.Audio = RealAudio; globalThis.document.hidden = false; };
    // The station's dice, in the order it throws them: the queue jump, the
    // jingle (only when one may come), the gap after a spot. The start itself
    // throws none since 7.2.1.
    // Past the list, every throw is 0.
    const rolls = (fm, ...seq) => { fm.radioRandom = () => (seq.length ? seq.shift() : 0); };

    await ok('A spot fits its window, its conditions and its day - by id', () => {
        const ctx = { minute: 600, tickets: 7, l: 69, a: 70, b: 0, day: 'wed' };
        assert.equal(spotFits({ when: [480, 600] }, ctx), false, 'the window\'s end is not exclusive');
        assert.equal(spotFits({ when: [600, 690] }, ctx), true, 'the window\'s start is not inclusive');
        assert.equal(spotFits({ if: { tickets: 7 } }, ctx), true, 'tickets is not "at least"');
        assert.equal(spotFits({ if: { l: 70 } }, ctx), false, 'laziness below the threshold passed');
        assert.equal(spotFits({ if: { a: 70, tickets: 7 } }, ctx), true, 'two conditions that hold failed');
        assert.equal(spotFits({ if: { a: 70, b: 1 } }, ctx), false, 'one condition that fails passed');
        assert.equal(spotFits({ if: { day: 'wed' } }, ctx), true);
        assert.equal(spotFits({ if: { day: 'fri' } }, ctx), false, 'a spot for another day fits');
        // The day the level stands for, and in a week the real one - as ids.
        assert.equal(radioDayKey({ week: { active: false }, difficultyMult: 1.25 }), 'mon');
        assert.equal(radioDayKey({ week: { active: false }, difficultyMult: 0.8 }), 'fri');
        assert.equal(radioDayKey({ week: { active: false }, difficultyMult: 1.0 }), 'wed');
        assert.equal(radioDayKey({ week: { active: true, dayIndex: 4 } }), 'thu');
        resetState();
        state.time = 700; state.tickets = 3; state.al = 12;
        const read = radioContext(state);
        assert.deepEqual({ ...read, rep: undefined, seen: undefined },
                         { minute: 700, tickets: 3, l: 0, a: 12, b: 0, day: 'wed', rep: undefined, seen: undefined });
        // The standing and the house's events are read live, never copied
        // at the start of the day: a greeting follows the choice just made.
        assert.equal(read.rep, state.reputation, 'the reputation is not the state\'s own');
        assert.equal(read.seen, state.usedIDs, 'the events are not the state\'s own');
    });

    await ok('A greeting answers the standing - at least above zero, at most below - and the news an event', () => {
        const ctx = (rep, seen = []) => ({ minute: 600, tickets: 0, l: 0, a: 0, b: 0, day: 'wed', rep, seen: new Set(seen) });
        assert.equal(spotFits({ if: { rep: { Kevin: 40 } } }, ctx({ Kevin: 40 })), true, 'a positive threshold is not "at least"');
        assert.equal(spotFits({ if: { rep: { Kevin: 40 } } }, ctx({ Kevin: 39 })), false, 'a standing below it passed');
        assert.equal(spotFits({ if: { rep: { Egon: -40 } } }, ctx({ Egon: -40 })), true, 'a negative threshold is not "at most"');
        assert.equal(spotFits({ if: { rep: { Egon: -40 } } }, ctx({ Egon: -39 })), false, 'a standing above it passed');
        assert.equal(spotFits({ if: { rep: { Egon: -40 } } }, ctx({ Egon: 80 })), false, 'a good standing passed for a bad one');
        // A colleague nobody has met yet stands at zero, and zero is neither.
        assert.equal(spotFits({ if: { rep: { Gabi: 20 } } }, ctx({})), false, 'a missing standing counted as good');
        assert.equal(spotFits({ if: { rep: { Gabi: -20 } } }, ctx({})), false, 'a missing standing counted as bad');
        assert.equal(spotFits({ if: { seen: ['boss_fire', 'boss_heat'] } }, ctx({}, ['boss_heat'])), true, 'seen is not "any of"');
        assert.equal(spotFits({ if: { seen: ['boss_fire'] } }, ctx({}, ['boss_heat'])), false, 'an event that did not happen passed');
        assert.equal(spotFits({ if: { seen: ['boss_fire'] } }, { minute: 600, day: 'wed' }), false, 'no record of the run passed');
        // Through the state as the game keeps it. The reputation is the
        // career's and survives resetState(), so it is put back.
        resetState();
        const kept = { ...state.reputation };
        try {
            state.reputation = { ...state.reputation, Kevin: 55 };
            state.usedIDs.add('boss_flood');
            const live = radioContext(state);
            assert.equal(spotFits({ if: { rep: { Kevin: 50 }, seen: ['boss_flood'] } }, live), true, 'the live state did not fit');
            state.reputation.Kevin = 45;
            assert.equal(spotFits({ if: { rep: { Kevin: 50 } } }, radioContext(state)), false, 'a standing that fell still fits');
        } finally {
            state.reputation = kept;
        }
    });

    await ok('The station notices the day first, and never repeats a kind or a spot', () => {
        const spots = [
            { kind: 'weather' }, { kind: 'traffic' },
            { kind: 'alert', if: { tickets: 7 } }, { kind: 'alert', if: { b: 70 } },
        ];
        const calm = { minute: 500, tickets: 0, l: 0, a: 0, b: 0, day: 'wed' };
        assert.deepEqual(radioChoices(spots, calm, new Set(), null), [0, 1], 'an unmet condition was offered');
        const queue = { ...calm, tickets: 8 };
        assert.deepEqual(radioChoices(spots, queue, new Set(), null), [2], 'the queue lost to the weather');
        assert.deepEqual(radioChoices(spots, queue, new Set([2]), null), [0, 1], 'a spot heard today came back');
        assert.deepEqual(radioChoices(spots, calm, new Set(), 'weather'), [1], 'the kind just played came again');
        // Every spot of the real pool fits SOME moment of a working day.
        // A standing and an event are the spot's own (lint-data holds the
        // names and the ids against the trees).
        const never = DB.radio.filter(sp => ![480, 600, 700, 900, 960].some(m =>
            ['mon', 'tue', 'wed', 'thu', 'fri'].some(day =>
                spotFits(sp, { minute: m, tickets: 10, l: 100, a: 100, b: 100, day,
                               rep: { ...sp.if?.rep }, seen: new Set(sp.if?.seen) }))));
        assert.deepEqual(never.map(sp => sp.id), [], 'a spot no day can play');
    });

    await ok('The bag draws only what fits, and each of those once before any comes again', () => {
        resetState();
        assert.equal(drawAmong('fmtest', 10, [0]), 0, 'the bag drew a spot that does not fit');
        const seen = [];
        for (let i = 0; i < 3; i++) seen.push(drawAmong('fmtest', 10, [2, 5, 7]));
        assert.deepEqual([...seen].sort(), [2, 5, 7], 'an eligible spot came twice in one cycle');
        assert.ok([2, 5, 7].includes(drawAmong('fmtest', 10, [2, 5, 7])), 'the next cycle drew outside the eligible');
        // The others were never touched: the six that never fitted are still
        // in the bag, and the refill did not bring back the one heard before.
        const bag = JSON.parse(store.get(KEYS.drawBags)).fmtest;
        assert.deepEqual([1, 3, 4, 6, 8, 9].filter(i => !bag.includes(i)), [], 'a spot that never fitted was used up');
        assert.ok(!bag.includes(0), 'the refill brought back a spot heard in this cycle');
        assert.equal(drawAmong('fmtest', 10, []), null, 'nothing eligible drew something');
        assert.equal(drawAmong('fmtest', 10, [12]), null, 'an index past the pool was drawn');
        // A spot hardly heard goes back in at the far end, and only once.
        const before = JSON.parse(store.get(KEYS.drawBags)).fmtest;
        const out = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find(i => !before.includes(i));
        returnToBag('fmtest', out);
        returnToBag('fmtest', out);
        const after = JSON.parse(store.get(KEYS.drawBags)).fmtest;
        assert.deepEqual(after, [out, ...before], 'the returned spot is not back at the far end, once');
    });

    await ok('A spot waits for a quiet moment, and plays from its own folder', async () => {
        const fm = onAir();
        fm.radioStillSince = clock.now - (RADIO_QUIET_MS - 1);
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'it spoke before the quiet was long enough');
        clock.now += 1;
        fm.radioTick();
        assert.equal(state.fmOnAir, true, 'it stayed silent in a quiet moment');
        const spot = DB.radio[fm.radioIndex];
        assert.equal(fm.radioEl.src, `audio/fm/${LANG}/${voiceHash(spot.text)}.opus`, 'not the spot\'s own file');
        assert.ok(fm.duckReasons?.has('radio'), 'the music was not ducked under the spot');
        assert.ok(fm.duckLevel() < 1, 'the radio\'s duck has no depth - DUCK.radio is missing');
        assert.equal(state.narratable, null, 'the read-aloud button would offer to repeat a spot');
        const first = fm.radioIndex;
        assert.ok(fm.radioHeard.has(first), 'the spot on air does not count as heard today');
        assert.equal(fm.radioLastKind, spot.kind, 'the kind on air is not remembered');
        // The end of the spot: the gap starts, the duck lifts.
        fm.radioEl._h.ended();
        assert.equal(state.fmOnAir, false);
        assert.equal(fm.radioNextAt, clock.now + RADIO_GAP_MS, 'no gap after the spot');
        assert.ok(!fm.duckReasons.has('radio'), 'the music stayed ducked after the spot');
        fm.radioStillSince = clock.now - 60_000;
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'a second spot inside the gap');
        clock.now += RADIO_GAP_MS;
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'a second spot while the day stood still');
        // An event: the clock moves, and the next spot may come.
        state.time += 15;
        fm.radioTick();
        assert.equal(state.fmOnAir, true, 'nothing after the gap and an event');
        assert.notEqual(fm.radioIndex, first, 'the same spot twice in one day');
        assert.notEqual(DB.radio[fm.radioIndex].kind, spot.kind, 'the same kind twice in a row');
        // A new day: what was heard may come again, and the first comes early.
        fm.radioNewDay();
        assert.equal(fm.radioHeard.size, 0);
        assert.equal(fm.radioNextAt, clock.now + RADIO_FIRST_MS);
        fm.cutRadio();
        await wait(400);
        done();
    });

    await ok('The station ID opens the day, then comes on a roll and never twice in a row', () => {
        const fm = onAir();
        fm.radioNewDay();
        const opened = [];
        // Thrown before each spot: the queue jump, then the jingle's own roll
        // where one may come at all. 0 wins the jingle, 0.9 loses it.
        for (const roll of [0.9, 0, 0, 0.9, 0.9, 0]) {
            rolls(fm, roll, roll);
            clock.now += RADIO_GAP_MS;
            fm.radioStillSince = clock.now - 60_000;
            assert.notEqual(fm.playSpot(), null, `spot ${opened.length + 1} did not start`);
            const own = `audio/fm/${LANG}/${voiceHash(DB.radio[fm.radioIndex].text)}.opus`;
            opened.push(fm.radioEl.src === JINGLE);
            if (fm.radioEl.src === JINGLE) {
                fm.radioEl.currentTime = MUSIC_STINGS.fm_jingle.seconds;
                fm.radioEl._h.ended();
                assert.equal(state.fmOnAir, true, 'the jingle ended the spot it opened');
                assert.equal(fm.radioEl.src, own, 'the jingle did not hand over to its spot');
                assert.equal(fm.radioEl.currentTime, 0, 'the spot starts where the jingle stopped');
                assert.ok(fm.duckReasons.has('radio'), 'the music came back up between jingle and spot');
            } else {
                assert.equal(fm.radioEl.src, own, 'neither the jingle nor the spot');
            }
            fm.radioEl._h.ended();
            assert.equal(state.fmOnAir, false, 'the spot did not end');
        }
        // The first of the day whatever the dice; right after one, never;
        // after that, when the roll is won.
        assert.deepEqual(opened, [true, false, true, false, false, true], 'the jingle does not follow its rules');
        assert.ok(RADIO_JINGLE_CHANCE > 0 && RADIO_JINGLE_CHANCE < 1, 'the jingle is no longer a roll');
        done();
    });

    await ok('The first spot of a day and every gap fall at a moment nobody can count on', async () => {
        const fm = onAir();
        rolls(fm, 0);
        fm.radioNewDay();
        assert.equal(fm.radioNextAt, clock.now + RADIO_FIRST_MS, 'the earliest first spot moved');
        rolls(fm, 0.999);
        fm.radioNewDay();
        const late = fm.radioNextAt - clock.now;
        assert.ok(late > RADIO_FIRST_MS + 4 * 60 * 1000, `the first spot always comes early (at most ${late} ms)`);
        assert.ok(RADIO_FIRST_MS + RADIO_FIRST_SPREAD_MS <= 5 * 60 * 1000, 'a day can wait more than five minutes for its first spot');
        // The gap: five minutes at least, nine at most, and it rolls.
        fm.radioSinceJingle = -Infinity;
        const gapAfter = (roll) => {
            // The queue jump and the gap both get the roll, so the test does
            // not hang on how many dice come between.
            rolls(fm, roll, roll);
            fm.radioNextAt = 0;
            fm.radioStillSince = clock.now - 60_000;
            state.time += 15;       // an event between two spots
            fm.radioTick();
            assert.equal(state.fmOnAir, true, 'no spot to end');
            fm.radioEl._h.ended();
            return fm.radioNextAt - clock.now;
        };
        assert.equal(gapAfter(0), RADIO_GAP_MS, 'the least gap moved');
        const wide = gapAfter(0.999);
        assert.ok(wide > RADIO_GAP_MS + 3 * 60 * 1000, `the gap no longer rolls (${wide} ms)`);
        assert.ok(RADIO_GAP_MS >= 5 * 60 * 1000, 'the station speaks more often than every five minutes');
        assert.ok(RADIO_GAP_MS + RADIO_GAP_SPREAD_MS <= 10 * 60 * 1000, 'the station can fall silent for more than ten minutes');
        done();
    });

    await ok('A restarted day does not open with the spot it opened with before', () => {
        // Day mode on Normal stands for a Monday, and at 8:20 the Monday spot
        // is the one whose condition holds. Up to 7.2 it was drawn first on
        // every restart, because a restart forgets the day's heard spots.
        const fm = onAir();
        state.difficultyMult = 1.25;
        state.time = 500;
        const monday = DB.radio.findIndex(sp => sp.id === 'fm_monday_morning');
        assert.ok(monday >= 0, 'fm_monday_morning is gone - pick another spot with if.day');
        // The bag holds the Monday spot at the far end: drawn last, unless it
        // goes ahead. So what the dice decide is the only thing that differs.
        const rest = [...DB.radio.keys()].filter(i => i !== monday);
        store.set(KEYS.drawBags, JSON.stringify({ radio: [monday, ...rest] }));
        fm.radioNewDay();
        rolls(fm, 0.9);
        assert.notEqual(fm.playSpot(), monday, 'the Monday spot went ahead on a lost roll');
        fm.cutRadio(true);
        fm.radioNewDay();
        rolls(fm, 0);
        assert.equal(fm.playSpot(), monday, 'the Monday spot did not go ahead on a won roll');
        fm.cutRadio(true);
        for (let restart = 0; restart < 5; restart++) {
            fm.radioNewDay();
            rolls(fm, 0);
            assert.notEqual(fm.playSpot(), monday, `restart ${restart + 1} opened with the Monday spot again`);
            fm.cutRadio(true);
        }
        assert.ok(!stillInBag('radio', DB.radio.length).includes(monday), 'the Monday spot is back in this cycle');
        // On a lost roll, nothing goes ahead at all.
        const spots = [{ kind: 'weather' }, { kind: 'alert', if: { tickets: 7 } }];
        const queue = { minute: 500, tickets: 8, l: 0, a: 0, b: 0, day: 'wed' };
        assert.deepEqual(radioChoices(spots, queue, new Set(), null, { prefer: false }), [0, 1], 'a lost roll still let the queue jump');
        assert.deepEqual(radioChoices(spots, queue, new Set(), null, { fresh: new Set([0]) }), [0, 1],
                         'a spot heard in this cycle jumped the queue again');
        assert.ok(RADIO_POINTED_CHANCE > 0 && RADIO_POINTED_CHANCE < 1, 'the queue jump is no longer a roll');
        done();
    });

    await ok('A long story waits for a longer quiet, and counts as heard by its share', async () => {
        const spots = [{ kind: 'talk' }, { kind: 'mandy' }, { kind: 'weather' }];
        const calm = { minute: 500, tickets: 0, l: 0, a: 0, b: 0, day: 'wed' };
        assert.deepEqual(radioChoices(spots, calm, new Set(), null, { long: false }), [2], 'a story started into a brisk game');
        assert.deepEqual(radioChoices(spots, calm, new Set(), null, { long: true }), [0, 1, 2]);
        assert.deepEqual([...RADIO_LONG_KINDS].sort(), ['mandy', 'talk'], 'the long kinds changed - check the quiet they wait for');

        // The engine asks how still the player has been.
        const fm = onAir();
        const real = DB.radio;
        DB.radio = [{ id: 'fm_t', kind: 'talk', text: 'a story' }, { id: 'fm_w', kind: 'weather', text: 'the weather' }];
        // The story last in the bag, so it is the one drawn whenever it may be.
        store.set(KEYS.drawBags, JSON.stringify({ radio: [1, 0] }));
        try {
            fm.radioStillSince = clock.now - (RADIO_LONG_QUIET_MS - 1);
            assert.equal(fm.playSpot(), 1, 'a story was drawn while the player was busy');
            fm.cutRadio(true);
            await wait(400);
            fm.radioHeard = new Set();
            fm.radioLastKind = null;
            fm.radioStillSince = clock.now - RADIO_LONG_QUIET_MS;
            assert.equal(fm.playSpot(), 0, 'a story was not drawn in a long quiet');
            // A minute-long story cut after ten seconds has lost its point.
            fm.radioEl.duration = 60;
            clock.now += 10_000;
            fm.cutRadio();
            assert.ok(!fm.radioHeard.has(0), 'a story cut a sixth of the way in counts as heard');
            await wait(400);
            fm.radioStillSince = clock.now - RADIO_LONG_QUIET_MS;
            assert.equal(fm.playSpot(), 0);
            fm.radioEl.duration = 60;
            clock.now += 60_000 * RADIO_EARLY_SHARE;
            fm.cutRadio();
            assert.ok(fm.radioHeard.has(0), 'a story heard for its share went back');
            await wait(400);
        } finally {
            DB.radio = real;
            store.delete(KEYS.drawBags);
        }
        done();
    });

    await ok('Every spot can be read along: cut to the line, not a word lost, in step with the recording', () => {
        for (const max of [28, 36, 60, 100]) {
            for (const sp of DB.radio) {
                const pieces = captionPieces(sp.text, max);
                assert.equal(pieces.map(x => x.text).join(' '), sp.text.replace(/\s+/g, ' ').trim(), `${sp.id} lost or gained a word at ${max}`);
                assert.deepEqual(pieces.filter(x => x.text.length > max).map(x => x.text), [], `${sp.id} does not fit a line of ${max}`);
                assert.deepEqual(pieces.filter(x => /(^|\s)(Dr|Mr|Mrs|Nr)\.$/.test(x.text)).map(x => x.text), [], `${sp.id} breaks after a title at ${max}`);
                assert.equal(pieces[0].from, 0);
                assert.ok(Math.abs(pieces.at(-1).to - 1) < 1e-9, `${sp.id} does not last to its end`);
                pieces.forEach((x, i) => {
                    assert.ok(x.to > x.from && (!i || x.from === pieces[i - 1].to), `${sp.id} has a hole or an overlap`);
                    assert.equal(captionAt(pieces, (x.from + x.to) / 2), x.text, `${sp.id} shows another line than the one being said`);
                });
                assert.equal(captionAt(pieces, 1), pieces.at(-1).text, 'the last line went before the end');
            }
        }
        assert.deepEqual(captionPieces('', 40), []);
        assert.equal(captionAt([], 0.5), '');
        // a word longer than the line stands alone instead of hanging the cut
        assert.deepEqual(captionPieces('Die Donaudampfschifffahrtsgesellschaft ruft', 16).map(x => x.text), ['Die', 'Donaudampfschifffahrtsgesellschaft', 'ruft']);
    });

    await ok('The words come with the spot, not with its jingle, and go when it ends', async () => {
        const fm = onAir();
        const words = () => [state.fmWords, state.fmJingle, state.fmDone];
        fm.radioNewDay();
        clock.now += RADIO_FIRST_MS;
        fm.radioTick();
        const text = DB.radio[fm.radioIndex].text;
        assert.deepEqual(words(), [text, true, 0]);
        // How far the jingle has come says nothing about the spot.
        Object.assign(fm.radioEl, { duration: 4, currentTime: 3 });
        fm.radioEl._h.timeupdate();
        assert.equal(state.fmDone, 0, 'the jingle moved the words on');
        fm.radioEl._h.ended();
        assert.deepEqual(words(), [text, false, 0]);
        fm.radioEl.duration = NaN;
        fm.radioEl._h.timeupdate();
        assert.equal(state.fmDone, 0, 'a recording of unknown length moved the words');
        Object.assign(fm.radioEl, { duration: 20, currentTime: 5 });
        fm.radioEl._h.timeupdate();
        assert.equal(state.fmDone, 0.25);
        fm.cutRadio();
        assert.deepEqual(words(), [null, false, 0], 'words were left standing after the cut');
        // The fade still plays, and still reports where it is.
        fm.radioEl._h.timeupdate();
        assert.equal(state.fmDone, 0, 'the fade moved the words of the next spot');
        await wait(400);
        done();
    });

    await ok('One line to read at a time: a headline is let out first, unless the player asks for the station', () => {
        const fm = onAir();
        const kept = state.fmCaptions;
        fm.endNews = ui.endNews;
        try {
            state.fmCaptions = true;
            state.activeNews = { ref: { p: 'newsTicker', path: [0] } };
            fm.radioTick();
            assert.equal(state.fmOnAir, false, 'a spot came over a running headline');
            fm.askRadio();
            assert.deepEqual([state.fmOnAir, state.activeNews], [true, null], 'the headline kept the line the player asked for');
            fm.radioEl._h.ended();
            // Without the words nothing is in the way, and the ticker runs on.
            state.fmCaptions = false;
            state.activeNews = { ref: { p: 'newsTicker', path: [0] } };
            Object.assign(fm, { radioNextAt: 0, radioStillSince: clock.now - 60_000, radioMinute: null });
            fm.radioTick();
            assert.equal(state.fmOnAir, true, 'the headline held up a station without words');
            assert.ok(state.activeNews, 'the headline went for a station without words');
            // And the ticker waits for the words in turn.
            const news = { ...fm, renderHeader() {}, checkForNews: ui.checkForNews };
            const dice = Math.random;
            Math.random = () => 0;
            try {
                for (const [on, comes] of [[true, false], [false, true]]) {
                    Object.assign(state, { fmCaptions: on, activeNews: null, time: 700, lastNewsTime: 0 });
                    news.checkForNews();
                    assert.equal(!!state.activeNews, comes, `with words ${on}: the headline`);
                }
            } finally { Math.random = dice; }
            fm.radioEl._h.ended();
        } finally { Object.assign(state, { fmCaptions: kept, activeNews: null }); }
        done();
    });

    await ok('The words are switched off for good, back on by a reset, and hidden from a screen reader', () => {
        const fm = onAir();
        fm.toggleRadioCaptions(false);
        assert.deepEqual([state.fmCaptions, store.get(KEYS.fmCaptions)], [false, 'false']);
        fm.toggleRadioCaptions(true);
        assert.deepEqual([state.fmCaptions, store.get(KEYS.fmCaptions)], [true, 'true']);
        assert.ok(srcOf('engine/engine_ui.js').includes('this.toggleRadioCaptions(true);'), 'a reset leaves the words as they are');
        // Heard AND read out, every line would come twice.
        assert.match(srcOf('components/RadioLine.svelte'), /<div class="news-strip[^>]*aria-hidden="true"/);
        const head = srcOf('components/TerminalHeader.svelte');
        assert.ok(head.indexOf('{#if words}\n            <RadioLine />') > 0, 'the header does not show the words');
        done();
    });

    await ok('A cut during the jingle takes its spot along; a jingle that fails does not', async () => {
        const fm = onAir();
        fm.radioNewDay();
        clock.now += RADIO_FIRST_MS;
        fm.radioTick();
        assert.equal(fm.radioEl.src, JINGLE, 'the day did not open with the jingle');
        fm.cutRadio();
        assert.equal(state.fmOnAir, false, 'the cut left the station on air');
        // The fade lets the jingle ring out, and its end may still arrive.
        fm.radioEl._h.ended();
        assert.equal(fm.radioEl.src, JINGLE, 'a cut jingle still handed over to its spot');
        assert.equal(fm.radioIndex, null);
        assert.ok(!fm.duckReasons.has('radio'), 'the music stayed ducked after the cut');
        await wait(400);

        fm.radioNewDay();
        clock.now += RADIO_FIRST_MS;
        fm.radioStillSince = clock.now - 60_000;
        fm.radioTick();
        assert.equal(fm.radioEl.src, JINGLE);
        const own = `audio/fm/${LANG}/${voiceHash(DB.radio[fm.radioIndex].text)}.opus`;
        fm.radioEl._h.error();
        assert.equal(state.fmOnAir, true, 'a jingle that failed to load took the spot with it');
        assert.equal(fm.radioEl.src, own, 'the spot did not follow a jingle that failed');
        fm.radioEl._h.error();
        assert.equal(state.fmOnAir, false, 'a spot that failed to load stayed on air');
        done();
    });

    await ok('A spot the game cuts in its first seconds goes back to the day; the player\'s stop does not', async () => {
        const fm = onAir();
        fm.radioNewDay();
        const bag = () => JSON.parse(store.get(KEYS.drawBags)).radio;
        const again = () => { fm.radioStillSince = clock.now - 60_000; fm.radioTick(); };

        // Cut during the day's first jingle: nothing of the spot was heard,
        // however long the jingle took (a slow load, a paused tab).
        clock.now += RADIO_FIRST_MS;
        fm.radioTick();
        assert.equal(fm.radioEl.src, JINGLE);
        const first = fm.radioIndex;
        clock.now += RADIO_EARLY_MS;
        fm.cutRadio();
        assert.ok(!fm.radioHeard.has(first), 'a spot cut during its jingle counts as heard');
        assert.equal(bag()[0], first, 'a spot cut during its jingle did not go back into the bag');
        assert.equal(fm.radioLastKind, null, 'the kind of a spot nobody heard blocks the next one');
        assert.equal(fm.radioSinceJingle, Infinity, 'a jingle cut short is no longer owed');
        assert.equal(fm.radioNextAt, clock.now + RADIO_RETRY_MS, 'an early cut cost the full gap');
        await wait(400);

        // The retry owes the jingle again; it rings out, the spot is cut
        // just inside its first seconds: the spot goes back, the jingle stays heard.
        clock.now += RADIO_RETRY_MS;
        again();
        assert.equal(fm.radioEl.src, JINGLE, 'the retry did not owe the jingle');
        fm.radioEl._h.ended();
        const second = fm.radioIndex;
        clock.now += RADIO_EARLY_MS - 1;
        fm.cutRadio();
        assert.ok(!fm.radioHeard.has(second), 'a spot cut in its first seconds counts as heard');
        assert.equal(fm.radioSinceJingle, 0, 'a jingle that rang out is owed again');
        assert.equal(fm.radioNextAt, clock.now + RADIO_RETRY_MS);
        await wait(400);

        // Heard for RADIO_EARLY_MS: it counts, and the full gap follows.
        clock.now += RADIO_RETRY_MS;
        again();
        assert.notEqual(fm.radioEl.src, JINGLE);
        const third = fm.radioIndex;
        clock.now += RADIO_EARLY_MS;
        fm.cutRadio();
        assert.ok(fm.radioHeard.has(third), 'a spot heard for its first seconds went back');
        assert.equal(fm.radioNextAt, clock.now + RADIO_GAP_MS, 'a spot heard cost only the short gap');
        await wait(400);

        // The player's own stop, at once: an answer, not an interruption.
        // After a spot that was heard, an event first - the retries above
        // needed none, since a spot taken back gives the clock's mark back.
        clock.now += RADIO_GAP_MS;
        state.time += 15;
        rolls(fm, 0, 0.9);
        again();
        assert.notEqual(fm.radioEl.src, JINGLE, 'the jingle won a roll it lost');
        const fourth = fm.radioIndex;
        fm.endSpot();
        assert.equal(state.fmOnAir, false, 'the stop button left the spot on air');
        assert.ok(fm.radioHeard.has(fourth), 'the player\'s stop was taken for the game\'s');
        assert.equal(fm.radioNextAt, clock.now + RADIO_GAP_MS);
        // The sign's button goes through askRadio(), which on air is endSpot()
        // - held below in 'Pressing on and off brings one spot a gap'.
        assert.match(readFileSync(new URL('../src/components/TerminalHeader.svelte', import.meta.url), 'utf-8'),
            /function press\(e\) \{\s*engine\.askRadio\(\);/, 'the sign\'s button no longer goes through askRadio()');
        await wait(400);

        // After a jingle, the seconds count from the spot's own start.
        clock.now += RADIO_GAP_MS;
        state.time += 15;
        again();
        assert.equal(fm.radioEl.src, JINGLE, 'a spot that won the jingle roll came without one');
        clock.now += RADIO_EARLY_MS;
        fm.radioEl._h.ended();
        const fifth = fm.radioIndex;
        clock.now += RADIO_EARLY_MS;
        fm.cutRadio();
        assert.ok(fm.radioHeard.has(fifth), 'a spot heard for its first seconds after a jingle went back');
        assert.equal(fm.radioNextAt, clock.now + RADIO_GAP_MS);
        await wait(400);
        done();
    });

    await ok('The time a hidden tab held a spot does not count as heard', async () => {
        // A mail runs out on its own timer in a tab nobody is looking at and
        // cuts the spot from there. Up to the audit of 7.2 the minutes away
        // counted, and a spot heard for two seconds was gone for the day.
        let fm = onAir();
        const first = fm.playSpot();
        clock.now += 2000;
        globalThis.document.hidden = true;
        fm.syncRadioToVisibility();
        clock.now += 10 * 60_000;
        fm.cutRadio();
        assert.ok(!fm.radioHeard.has(first), 'the time away counted as heard');
        done();

        // Back to a window that opened meanwhile: the same take-back.
        fm = onAir();
        const second = fm.playSpot();
        clock.now += 2000;
        globalThis.document.hidden = true;
        fm.syncRadioToVisibility();
        clock.now += 10 * 60_000;
        state.isEmailOpen = true;
        globalThis.document.hidden = false;
        fm.syncRadioToVisibility();
        state.isEmailOpen = false;
        assert.equal(state.fmOnAir, false, 'the spot came back over a mail');
        assert.ok(!fm.radioHeard.has(second), 'coming back to a window ended the spot as heard');

        // And what was heard on both sides of the time away adds up.
        fm = onAir();
        const third = fm.playSpot();
        clock.now += RADIO_EARLY_MS - 1000;
        globalThis.document.hidden = true;
        fm.syncRadioToVisibility();
        clock.now += 10 * 60_000;
        globalThis.document.hidden = false;
        fm.syncRadioToVisibility();
        assert.equal(state.fmOnAir, true, 'the spot did not come back with the tab');
        clock.now += 1000;
        fm.cutRadio();
        assert.ok(fm.radioHeard.has(third), 'the seconds before and after the time away did not add up');
        await wait(400);
        done();
    });

    await ok('A restored day is a new day for the station', () => {
        // Nothing of the radio is in the save, and the morning screen that
        // starts the station's day is not shown on a resume: the first spot
        // came eight seconds in.
        const fm = onAir();
        fm.applyRestoredDay({});
        assert.ok(fm.radioNextAt >= clock.now + RADIO_FIRST_MS, 'the station spoke straight after the resume');
        assert.equal(fm.radioMayStart(), false);
        done();
    });

    await ok('Never over a decision, a window, a mail, an emergency, the gala or the lesson', () => {
        const blockers = {
            'a decision on screen':     () => { state.terminal = { mode: 'event' }; },
            'the boot screen':          () => { state.terminal = { mode: 'boot' }; },
            'a window over it':         () => { openOverlays.add('settings-modal'); },
            'the intranet':             () => { state.intranetOpen = true; },
            'the chronicle':            () => { state.loreOpen = true; },
            'the vending machine':      () => { state.vendingOpen = true; },
            'a mail':                   () => { state.isEmailOpen = true; },
            'a notice':                 (fm) => { fm._interruptions = new Set(['modal-overlay']); },
            'the end screen':           () => { state.modal = { open: true, isEnd: true }; },
            'an emergency clock':       () => { state.bossTimer = 1; },
            'an emergency on screen':   () => { state.activeEvent = true; state.currentEventType = 'boss'; },
            'the gala':                 () => { state.isPartyMode = true; },
            'the lesson':               (fm) => { fm.lesson = { isActive: true }; },
            'the phone chat':           () => { state.phone = { ...state.phone, open: true }; },
            'the narrator speaking':    (fm) => { fm.speaking = true; },
            'a paused scene':           (fm) => { fm.interrupted = true; },
            'a line held for later':    (fm) => { fm.heldLine = 'x'; },
            'a hidden tab':             () => { globalThis.document.hidden = true; },
            'the switch off':           () => { state.fmEnabled = false; },
            'the narrator at zero':     () => { state.narrationVolume = 0; },
        };
        assert.ok(onAir().radioMayStart(), 'the quiet idle terminal itself is refused');
        done();
        for (const [what, set] of Object.entries(blockers)) {
            const fm = onAir();
            set(fm);
            assert.equal(fm.radioMayStart(), false, `a spot would start over ${what}`);
            done();
        }
        // An emergency that is OVER leaves its type behind until the next
        // scene; the station must not stay silent for that.
        const after = onAir();
        Object.assign(state, { activeEvent: false, currentEventType: 'boss', bossTimer: null });
        assert.ok(after.radioMayStart(), 'a finished emergency kept the station silent until the next scene');
        done();
        // And the modes it may start on are exactly the three without a question.
        assert.deepEqual([...RADIO_MODES].sort(), ['idle', 'morning', 'result']);
    });

    await ok('The narrator, a window and the tick each take the room back', async () => {
        let fm = onAir();
        fm.playSpot();
        assert.equal(state.fmOnAir, true);
        const el = fm.radioEl;
        fm._setSpeaking(true);
        assert.equal(state.fmOnAir, false, 'the spot went on under the narrator');
        assert.ok(!fm.duckReasons.has('radio'), 'the radio\'s duck outlived the spot');
        await wait(400);
        assert.ok(el.paused, 'the fade never ended in a pause');
        // The cut stamped the quiet already; a later stop has to stamp it again.
        clock.now += 5000;
        fm._setSpeaking(false);
        assert.equal(fm.radioStillSince, clock.now, 'the quiet did not start again when the narrator stopped');

        // The net under the hooks: the tick ends a spot the moment a hard
        // condition holds, a window here.
        fm = onAir();
        fm.playSpot();
        openOverlays.add('inventory-modal');
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'the tick let a spot run under a window');
        await wait(400);
        done();

        // The hooks themselves, where a window opens without the bench seeing it.
        const ui = srcOf('engine/engine_ui.js');
        assert.match(ui, /if \(lockScroll\) this\.lockScroll\(el\.id \|\| 'overlay'\);[\s\S]{0,200}if \(!wasOpen\) this\.cutRadio\?\.\(\);/,
            'showOverlay no longer ends a spot under every window it opens');
        const flags = ui.match(/if \(s\.(\w+) \|\| s\.(\w+) \|\| s\.(\w+)\) return true;/);
        assert.ok(flags, 'windowOverTerminal() no longer reads three state flags - update this test');
        const all = ui + srcOf('engine/engine_vending.js') + srcOf('engine/engine_portal.js');
        for (const f of flags.slice(1)) {
            assert.match(all, new RegExp(`this\\.cutRadio\\?\\.\\(\\);\\s*\\n\\s*this\\.hushNarration\\(\\);\\s*\\n\\s*this\\.state\\.${f} = true;`),
                `${f} opens a window without ending the spot`);
        }
        const core = srcOf('engine/engine_core.js');
        const finish = core.slice(core.indexOf('finishGame: function'), core.indexOf('startParty: async function'));
        assert.match(finish, /this\.cutRadio\?\.\(\);/, 'the end of the day leaves a spot on air');
        const party = core.slice(core.indexOf('startParty: async function'));
        assert.match(party.slice(0, 4000), /this\.state\.isPartyMode = true;\s*\n\s*this\.cutRadio\?\.\(\);/, 'the gala starts under a spot');
        assert.match(srcOf('engine.js'), /onLanguageChange\(\(\) => \{[\s\S]{0,600}engine\.cutRadio\(\);/,
            'a language switch leaves the old language\'s spot on air');
        assert.match(srcOf('engine/engine_events.js'), /this\.radioNewDay\?\.\(\);/, 'the morning screen does not start the station\'s day');
    });

    await ok('The tab pauses a spot, zero ends it, the switch ends it, a missing file is over', async () => {
        let fm = onAir();
        fm.playSpot();
        globalThis.document.hidden = true;
        fm.syncRadioToVisibility();
        assert.ok(fm.radioEl.paused && fm.radioPausedByTab, 'a hidden tab did not pause the spot');
        assert.ok(!fm.duckReasons.has('radio'), 'the music stayed ducked under a paused spot');
        globalThis.document.hidden = false;
        fm.syncRadioToVisibility();
        assert.ok(!fm.radioEl.paused && state.fmOnAir, 'the spot did not come back with the tab');
        // Came back to a window: the spot is over instead.
        globalThis.document.hidden = true;
        fm.syncRadioToVisibility();
        openOverlays.add('team-modal');
        globalThis.document.hidden = false;
        fm.syncRadioToVisibility();
        assert.equal(state.fmOnAir, false, 'the spot came back over a window');
        done();

        fm = onAir();
        fm.playSpot();
        fm.setNarrationVolume(0);
        assert.equal(state.fmOnAir, false, 'zero left the spot running');
        await wait(400);
        done();

        fm = onAir();
        fm.playSpot();
        fm.toggleRadio(false);
        assert.equal(state.fmOnAir, false, 'the switch left the spot running');
        assert.equal(store.get(KEYS.fm), 'false', 'the switch was not stored');
        assert.equal(fm.radioMayStart(), false);
        await wait(400);
        done();

        fm = onAir();
        RadioAudio.refuse = true;
        fm.playSpot();
        await wait(10);
        assert.equal(state.fmOnAir, false, 'a spot without a file stayed on air');
        assert.equal(fm.radioNextAt, clock.now + RADIO_GAP_MS, 'a missing file was asked for again at once');
        done();
    });

    // ---- The button (7.2.1) ----------------------------------------------

    await ok('The sign shows the station: off, dimmed until a spot is due, lit once one is', async () => {
        let fm = onAir();
        fm.radioNextAt = clock.now + 60_000;
        // A click just as the spot falls due: no quiet, no automatic start.
        fm.radioStillSince = clock.now + 60_000;
        fm.radioTick();
        assert.equal(state.fmStation, 'idle', 'a station with nothing due is not dimmed');
        clock.now += 60_000;
        fm.radioTick();
        assert.equal(state.fmStation, 'ready', 'a spot due did not light the button');
        assert.equal(state.fmOnAir, false);
        // Due, but a window stands over the terminal: not now.
        openOverlays.add('inventory-modal');
        fm.radioSync();
        assert.equal(state.fmStation, 'idle', 'the button was lit under a window');
        openOverlays.delete('inventory-modal');
        fm.playSpot();
        assert.equal(state.fmStation, 'onair');
        fm.endSpot();
        assert.equal(state.fmStation, 'idle', 'an ended spot left the button lit');
        await wait(400);
        done();
        // Nothing to speak of: no sign at all.
        for (const [key, value] of [['fmEnabled', false], ['narrationVolume', 0], ['isPartyMode', true]]) {
            fm = onAir();
            state[key] = value;
            fm.radioSync();
            assert.equal(state.fmStation, 'off', `${key} left the station on the sign`);
            done();
        }
        fm = onAir();
        state.terminal = { mode: 'boot', variant: 'system', className: '' };
        fm.radioSync();
        assert.equal(state.fmStation, 'off', 'the boot screen showed the station');
        done();
    });

    await ok('A due spot comes four to six seconds into a pause, whatever the dice', async () => {
        const fm = onAir();
        fm.radioRandom = () => 0.999;     // every die lost
        fm.radioStillSince = clock.now;
        clock.now += RADIO_QUIET_MS - 1;
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'it spoke before the quiet was long enough');
        clock.now += 1;
        fm.radioTick();
        assert.equal(state.fmOnAir, true, 'a due spot waited for a roll after the quiet');
        assert.ok(RADIO_QUIET_MS + RADIO_TICK_MS <= 6000,
            `a player who waits for a lit button can wait ${RADIO_QUIET_MS + RADIO_TICK_MS} ms`);
        fm.cutRadio(true);
        await wait(400);
        done();
    });

    await ok('The button plays a waiting spot at once, on any screen, and nothing inside the gap', async () => {
        let fm = onAir();
        fm.radioNextAt = clock.now + 60_000;
        fm.askRadio();
        assert.equal(state.fmOnAir, false, 'the button played a spot inside the gap');
        assert.equal(fm.radioAsked, false, 'a press with nothing due was kept for later');
        clock.now += 60_000;
        // An open question and a click a moment ago: the automatic start
        // would wait, the player asked.
        state.terminal = { mode: 'event', variant: 'system', className: '' };
        fm.radioStillSince = clock.now;
        fm.askRadio();
        assert.equal(state.fmOnAir, true, 'the button waited for a quiet nobody asked for');
        assert.equal(fm.radioOwned, true, 'the spot is not the player\'s');
        fm.cutRadio(true);
        await wait(400);
        done();

        // A long story needs no long quiet when it was asked for.
        fm = onAir();
        const spots = DB.radio;
        fm.radioHeard = new Set(spots.map((s, i) => i).filter(i => !RADIO_LONG_KINDS.includes(spots[i].kind)));
        fm.radioStillSince = clock.now;
        assert.equal(fm.playSpot(), null, 'a long story began without the quiet it needs');
        assert.ok(fm.radioDue(), 'a long story is not due');
        fm.askRadio();
        assert.ok(state.fmOnAir && RADIO_LONG_KINDS.includes(spots[fm.radioIndex].kind),
            'the button could not play a long story');
        fm.cutRadio(true);
        await wait(400);
        done();
    });

    await ok('Asked while the narrator speaks, the spot waits for him and goes on when he stops', async () => {
        let fm = onAir();
        fm.speaking = true;
        fm.askRadio();
        assert.equal(state.fmOnAir, false, 'the spot went on over the narrator');
        assert.equal(state.fmStation, 'asked');
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'the tick started the spot under the narrator');
        fm._setSpeaking(false);
        assert.equal(state.fmOnAir, false, 'the spot began in the call that silenced the narrator');
        fm.radioTick();
        assert.equal(state.fmOnAir, true, 'the spot did not follow the narrator');
        assert.equal(fm.radioOwned, true);
        assert.equal(fm.radioAsked, false, 'the wait outlived the spot it waited for');
        fm.cutRadio(true);
        await wait(400);
        done();

        // A second press takes the wait back, and nothing comes of it.
        fm = onAir();
        fm.speaking = true;
        fm.askRadio();
        fm.askRadio();
        assert.equal(fm.radioAsked, false, 'a second press did not take the wait back');
        assert.equal(state.fmStation, 'ready');
        fm.speaking = false;
        fm.radioStillSince = clock.now;   // no quiet yet: only the wait could start it
        fm.radioTick();
        assert.equal(state.fmOnAir, false, 'a wait taken back still played');
        done();
    });

    await ok('A scene is not read over the spot the player asked for - the button reads it, an emergency ends it', async () => {
        state.narrationEnabled = true;
        let fm = onAir();
        state.narrationEnabled = true;
        fm.askRadio();
        assert.equal(fm.radioOwned, true);
        fm.narrate('A new scene.');
        assert.equal(state.fmOnAir, true, 'a new scene cut the spot the player started');
        assert.equal(fm.speaking, false, 'the narrator read a scene over the player\'s spot');
        assert.equal(state.narratable, 'A new scene.', 'the button lost the scene it may read');
        fm.replayNarration();
        assert.equal(fm.speaking, true, 'the read-aloud button refused the scene');
        assert.equal(state.fmOnAir, false, 'the read-aloud button did not take the room');
        await wait(400);
        done();

        // A spot the station started itself gives way to the scene, as before.
        fm = onAir();
        state.narrationEnabled = true;
        fm.playSpot();
        fm.narrate('Another scene.');
        assert.equal(state.fmOnAir, false, 'an automatic spot held the narrator back');
        await wait(400);
        done();

        // The wait holds the next scene back too: the narrator does not go on.
        fm = onAir();
        state.narrationEnabled = true;
        fm.speaking = true;
        fm.askRadio();
        fm.narrate('A third scene.');
        assert.equal(fm.speaking, false, 'the narrator went on to the next scene over the wait');
        fm.radioTick();
        assert.equal(state.fmOnAir, true, 'the spot did not come once the scene was left unread');
        fm.cutRadio(true);
        await wait(400);
        done();

        // An emergency is read, over the spot and over the wait.
        for (const asked of [false, true]) {
            fm = onAir();
            state.narrationEnabled = true;
            if (asked) fm.speaking = true;
            fm.askRadio();
            Object.assign(state, { activeEvent: true, currentEventType: 'boss' });
            fm.narrate('An emergency.', 'emergencies');
            assert.equal(state.fmOnAir, false, 'an emergency left the player\'s spot on air');
            assert.equal(fm.radioAsked, false, 'an emergency left the wait standing');
            assert.equal(fm.speaking, true, 'the emergency was not read');
            await wait(400);
            done();
        }
    });

    await ok('Pressing on and off brings one spot a gap, however often', async () => {
        const fm = onAir();
        fm.askRadio();
        const first = fm.radioIndex;
        assert.equal(state.fmOnAir, true);
        fm.askRadio();
        assert.equal(state.fmOnAir, false, 'the button did not end the spot on air');
        assert.ok(fm.radioHeard.has(first), 'the player\'s stop was taken for the game\'s');
        assert.equal(fm.radioNextAt, clock.now + RADIO_GAP_MS, 'the stop did not start the gap');
        const plays = fm.radioEl.plays;
        for (let i = 0; i < 10; i++) fm.askRadio();
        assert.equal(fm.radioEl.plays, plays, 'pressing inside the gap played something');
        assert.equal(fm.radioAsked, false, 'pressing inside the gap left a wait');
        assert.equal(state.fmStation, 'idle');
        clock.now += RADIO_GAP_MS;
        fm.radioSync();
        assert.equal(state.fmStation, 'idle', 'the sign lit with no event since the last spot');
        fm.askRadio();
        assert.equal(state.fmOnAir, false, 'the button played a second spot while the day stood still');
        state.time += 15;
        fm.radioSync();
        assert.equal(state.fmStation, 'ready', 'an event and the gap did not light the sign');
        fm.askRadio();
        assert.equal(state.fmOnAir, true, 'the next gap and an event brought nothing');
        fm.cutRadio(true);
        await wait(400);
        done();
    });

    await ok('A second spot waits for an event; the morning show waits for none', async () => {
        // Waited out at 8:00, the gap alone played one spot after another
        // while the day stood still - 159 of the 177 fit that minute.
        const fm = onAir();
        fm.radioNewDay();
        state.time = 480;
        const tick = () => { fm.radioStillSince = clock.now - 60_000; fm.radioTick(); };
        fm.radioNextAt = 0;
        tick();
        assert.equal(state.fmOnAir, true, 'the day\'s first spot waited for an event');
        fm.radioEl._h.ended();      // the day's jingle hands over
        fm.radioEl._h.ended();      // and the spot ends
        assert.equal(state.fmOnAir, false);
        const plays = fm.radioEl.plays;
        for (let i = 0; i < 6; i++) { clock.now += RADIO_GAP_MS + RADIO_GAP_SPREAD_MS; tick(); }
        assert.equal(fm.radioEl.plays, plays, 'the station played on while the clock stood at 8:00');
        assert.equal(state.fmStation, 'idle', 'the sign lit with the day standing still');

        // An event: the clock moves, and the next spot may come.
        state.time += 10;
        tick();
        assert.equal(state.fmOnAir, true, 'an event did not open the way for the next spot');

        // The game cuts that one in its first seconds: taken back, it gives
        // the mark back, and its retry needs no second event.
        clock.now += 1000;
        fm.cutRadio();
        assert.equal(state.fmOnAir, false);
        assert.equal(fm.radioMinute, 480, 'a spot taken back kept the clock\'s mark');
        clock.now += RADIO_RETRY_MS;
        tick();
        assert.equal(state.fmOnAir, true, 'the retry of a spot nobody heard waited for an event');
        fm.cutRadio(true);

        // A new day forgets the mark, though its clock starts where the
        // last spot of a morning stood.
        fm.radioNewDay();
        assert.equal(fm.radioMinute, null, 'a new day kept the last day\'s mark');
        state.time = 490;
        fm.radioNextAt = 0;
        tick();
        assert.equal(state.fmOnAir, true, 'the next morning\'s first spot waited for an event');
        fm.cutRadio(true);
        await wait(400);
        done();
    });

    await ok('Nothing plays before the day has begun - the tutorial\'s question included', async () => {
        // 7.2.1 played a spot over the question four seconds in: it was on no
        // list the station read, and the gap is only set with the morning.
        for (const id of ['tut-ask-modal', 'intro-modal', 'difficulty-modal']) {
            const fm = onAir();
            openOverlays.add(id);
            fm.radioTick();
            assert.equal(state.fmOnAir, false, `a spot played over ${id}`);
            assert.equal(state.fmStation, 'off', `the sign stands over ${id}`);
            fm.askRadio();
            assert.equal(state.fmOnAir, false, `the key played a spot over ${id}`);
            openOverlays.delete(id);
            fm.radioTick();
            assert.equal(state.fmOnAir, true, `the station stayed off once ${id} was gone`);
            fm.cutRadio(true);
            await wait(400);
            done();
        }
    });

    await ok('On a narrow screen the station steps aside for a headline', () => {
        const header = srcOf('components/TerminalHeader.svelte');
        assert.match(header, /const show = \$derived\(news \? 'hidden sm:inline-flex' : 'inline-flex'\);/,
            'the sign no longer gives a running headline the line on a phone');
        assert.match(header, /class="news-fade pointer-events-auto shrink-0 \{show\} items-center/, 'the sign does not use the rule');
    });

    await ok('The station has a key of its own, and Space presses its button only while it holds the ring', async () => {
        const { DEFAULT_KEYBINDS, mergeKeybinds } = await import('../src/engine/engine_state.svelte.js');
        assert.equal(DEFAULT_KEYBINDS.radio, 'f');
        // A player from before the key gets F - unless F is already theirs.
        const before = { actCoffee: 'q', actQuest: 'w', actServer: 'e', actCall: 'r',
                         opt1: '1', opt2: '2', opt3: '3', confirm: 'Space', readAloud: 'v' };
        assert.equal(mergeKeybinds(before).radio, 'f');
        assert.equal(mergeKeybinds({ ...before, actCall: 'F' }).radio, '', 'the station took a key the player already uses');

        // The key goes through the button's door, with the button's refusals.
        const keys = srcOf('engine.js');
        const fm = keys.slice(keys.indexOf('// 3c. GLOBALCORP FM'), keys.indexOf('// 4. ACTION SHORTCUTS'));
        assert.match(fm, /key === engine\.state\.keyBinds\.radio\.toLowerCase\(\)/, 'the station key is not handled');
        assert.match(fm, /engine\.windowOverTerminal\(\) \|\| engine\.state\.isEmailOpen/,
            'the station key reaches through a window or under a mail');
        assert.match(fm, /event\.preventDefault\(\);\s*engine\.askRadio\(\);/, 'the station key does not use the button\'s door');

        // Space pressed the result's continue button past a focused station
        // button. It answers for itself now, ahead of every continue button...
        const confirm = keys.slice(keys.indexOf('// 3. CONFIRM'), keys.indexOf('// A: Tutorial'));
        assert.match(confirm, /if \(here\?\.closest\?\.\('\[data-fm-station\][^']*'\)\s*&& !engine\.topmostDialog\(\) && !engine\.windowOverTerminal\(\)\) \{\s*if \(key !== 'space' && key !== 'enter'\) press\(here\);\s*return;/,
            'Space presses the continue button past the focused station button');
        const header = srcOf('components/TerminalHeader.svelte');
        assert.match(header, /<button type="button" data-fm-station/, 'the station button lost its mark');
        // ...and lets go of the ring after every press, or the next Space -
        // meant for the result - would end the spot it had just started.
        assert.match(header, /function press\(e\) \{\s*engine\.askRadio\(\);\s*e\.currentTarget\.blur\(\);\s*\}/,
            'the station button keeps the focus after a press');
        assert.match(header, /aria-keyshortcuts=\{key \|\| undefined\}/, 'the station button does not name its key');
    });

    await ok('A key held with Ctrl, Cmd or Alt is left to the browser', () => {
        // Ctrl+R started a phone call instead of reloading, and Ctrl+F would
        // have played a spot instead of searching. AltGr types characters.
        const keys = srcOf('engine.js');
        const guard = keys.search(/if \(\(event\.ctrlKey \|\| event\.metaKey \|\| event\.altKey\) && !event\.getModifierState\?\.\('AltGraph'\)\) return;/);
        assert.ok(guard > 0, 'the game takes keys held with a modifier');
        assert.ok(guard < keys.indexOf('// 3. CONFIRM'), 'the modifier guard comes after a shortcut');
    });

    await ok('A screen reader hears that a spot waits, and a thumb finds the button', () => {
        const header = srcOf('components/TerminalHeader.svelte');
        // A live region standing at all times: one that comes with its text
        // is not reliably read. So outside the sign's own {#if}.
        const region = header.indexOf('<span class="sr-only" role="status">{say}</span>');
        assert.ok(region > 0 && header.includes('{#if look '), 'the station has no live region');
        assert.ok(region < header.indexOf('{#if look '), 'the live region comes and goes with the sign');
        // It says ready and asked, never ON AIR, which the spot says itself.
        const say = header.slice(header.indexOf('const say = $derived('), header.indexOf('function press'));
        assert.match(say, /station === 'ready'/);
        assert.match(say, /station === 'asked'/);
        assert.ok(!/onair/.test(say), 'the live region talks over the spot');
        // 30 px to tap instead of 14, and nothing paints over it.
        assert.match(header, /<button type="button" data-fm-station\s+class="[^"]*\bpy-2 -my-2\b[^"]*"/, 'the station button is a thin strip again');
        const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8');
        assert.match(html, /id="terminal-header-right" class="[^"]*\bz-10 pointer-events-none\b/,
            'the terminal\'s content paints over the button\'s hit area, or the line swallows clicks');
        assert.match(header, /class="news-fade pointer-events-auto /, 'the button does not take the pointer back');
    });

    await ok('Whatever ends a spot on air ends the wait for one', () => {
        let fm = onAir();
        fm.speaking = true;
        fm.askRadio();
        openOverlays.add('team-modal');
        fm.radioTick();
        assert.equal(fm.radioAsked, false, 'a window left the wait standing');
        done();

        fm = onAir();
        fm.speaking = true;
        fm.askRadio();
        fm.cutRadio();
        assert.equal(fm.radioAsked, false, 'a cut left the wait standing');
        done();

        fm = onAir();
        fm.speaking = true;
        fm.askRadio();
        fm.radioNewDay();
        assert.equal(fm.radioAsked, false, 'a new day kept the last one\'s wait');
        assert.equal(state.fmStation, 'idle');
        done();

        fm = onAir();
        fm.speaking = true;
        fm.askRadio();
        fm.toggleRadio(false);
        assert.equal(fm.radioAsked, false, 'the switch left the wait standing');
        assert.equal(state.fmStation, 'off');
        done();
    });

    await ok('No two modules spread into the engine share a name', async () => {
        // src/engine.js spreads every module into ONE object, and the later
        // one wins without a word. The radio added two dozen names to it.
        const shell = srcOf('engine.js');
        const spread = [...shell.matchAll(/^\s*\.\.\.(\w+),$/gm)].map(m => m[1]);
        const files = Object.fromEntries([...shell.matchAll(/^import \{ ([^}]+) \} from '\.\/engine\/(\w+)\.js';$/gm)]
            .flatMap(m => m[1].split(',').map(n => [n.trim(), m[2]])));
        assert.ok(spread.includes('radio'), 'the radio is not spread into the engine');
        const owner = new Map();
        const clash = [];
        for (const name of spread) {
            assert.ok(files[name], `no import for the spread module ${name}`);
            const mod = (await import(`../src/engine/${files[name]}.js`))[name];
            for (const key of Object.keys(mod)) {
                if (owner.has(key)) clash.push(`${key} (${owner.get(key)} and ${name})`);
                else owner.set(key, name);
            }
        }
        assert.deepEqual(clash, [], 'two modules define the same name');
    });
}

// ------------------------------------------------------- the pixel stage (8.0)
console.log('The pixel stage:');
{
    const srcOf = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');
    // A function's body out of a spread module: from `name: function(` to
    // the next member at the same depth. One level of indent is four spaces
    // or a tab: finishGame carries a tab, and a pattern of spaces alone
    // stepped over it without a word.
    const MEMBER = /\n(?: {4}|\t)([\w$]+): (?:async )?function\(/g;
    const bodyOf = (src, name) => {
        const all = [...src.matchAll(MEMBER)];
        const i = all.findIndex(m => m[1] === name);
        assert.ok(i >= 0, `no function ${name}`);
        return src.slice(all[i].index, all[i + 1]?.index ?? src.length);
    };

    // A stage that writes down what it is told, in the shape of
    // stage/src/embed.js.
    const told = [];
    let minute = 450, coming = false;
    const recording = {
        gameStage: {
            startDay: (o) => { told.push(['startDay', o]); minute = 450; coming = false; },
            values: (v) => told.push(['values', v]),
            endDay: () => told.push(['endDay']),
            event: (step, id, info) => told.push(['event', step, id, info]),
            mail: (step, id, sender) => told.push(['mail', step, id, sender]),
            radio: (on, spot) => told.push(['radio', on, spot]),
            item: (id) => told.push(['item', id]),
            help: (who, o) => told.push(['help', who, o]),
            flee: (id, o) => told.push(['flee', id, o]),
            cross: (id) => told.push(['cross', id]),
        },
        playStage: (on) => told.push(['play', on]),
        stageMinute: () => minute,
        jumpStage: (m) => { told.push(['jump', m]); minute += m; },
        leapStage: (m, close = null) => { told.push(['leap', m, close]); minute += m; coming = false; },
        watchStage: (how) => told.push(['watch', how]),
        stageLanguage: (l) => told.push(['lang', l]),
        mountStage: () => {},
        // Müller on his way in: until somebody goes on, or a day begins anew
        frontStage: (month) => told.push(['front', month]),
        seatStage: () => told.push(['seat']),
        arriveStage: () => { told.push(['arrive']); coming = true; minute = 480; },
        stageArriving: () => coming,
        stageClockIn: (m, mood) => told.push(['clockIn', m, mood]),
    };
    const steps = (kind) => told.filter(c => c[0] === kind);
    const fresh = () => {
        resetState();
        told.length = 0;
        Object.assign(stageRun, { mod: recording, loading: null, day: false, front: false, open: null, pick: null, answer: null, desk: null });
        state.stageEnabled = true; state.stageWatching = null; state.stageScene = null;
    };

    await ok('The stage follows the day by ids: open, answer, idle, mail, evening', async () => {
        await ensure('reputation'); await ensure('emails'); await ensure('moods');
        fresh();
        state.time = 480;
        engine.triggerMorningMood();
        const [, start] = steps('startDay')[0] ?? [];
        assert.ok(start, 'the morning did not start the stage\'s day');
        assert.equal(start.dayIndex, 3, 'the day mode\'s Wednesday reached the stage as another day');
        assert.equal(start.mood, state.lastMoodId, 'the stage was not told this morning\'s mood');
        assert.deepEqual(start.seen, [...state.usedIDs]);
        assert.equal(state.stageLive, true, 'the terminal was not switched to the stage');

        // An event: its place and cast, then the answer with the option's
        // own numbers - and the minutes pass when the player goes on.
        const ev = DB.reputation.find(e => e.char && e.opts?.length > 1);
        state.time += 15;                              // whatever moved the clock meanwhile
        engine.stageOpen(ev, 'rep');
        const open = steps('event').at(-1);
        assert.deepEqual(open.slice(1, 3), ['open', ev.id]);
        assert.equal(open[3].pool, 'reputation', 'the terminal\'s type went to the stage instead of the pool');
        assert.equal(open[3].char, ev.char);
        // From the 8:00 Müller came in at to wherever the game's clock is (a
        // mood may cost time, too).
        assert.equal(steps('jump')[0]?.[1], state.time - 480, 'the stage did not catch up with the game\'s clock');
        assert.ok(told.indexOf(steps('jump')[0]) < told.indexOf(open), 'the minutes were played over the scene that had opened');
        assert.deepEqual(state.stageScene, { char: ev.char, type: 'rep' }, 'the result would not know whose portrait it shows');

        const opt = { r: 'Test.', m: 20, l: 5, a: -3, b: 0, rep: { [ev.char]: 1 }, rem: 'stress_ball' };
        engine.stagePick({ index: 1 });
        engine.resolveTerminal(opt, 'rep');
        const answer = steps('event').at(-1);
        assert.deepEqual(answer.slice(1, 3), ['answer', ev.id]);
        assert.deepEqual(answer[3], { index: 1, m: 20, l: 5, a: -3, b: 0, rep: opt.rep, loot: false, item: 'stress_ball' });

        engine.stageFollow('idle');
        // In one go and in the dark: closed and fast-forwarded in the open,
        // everybody raced home past the player (the play test of 15.12.2026).
        assert.deepEqual(steps('leap').at(-1), ['leap', 20, ev.id], 'going on did not close the scene and pass the answer\'s minutes');
        assert.equal(steps('event').filter(c => c[1] === 'close').length, 0, 'the scene was closed in the open');
        assert.equal(state.stageScene, null);

        // A chain tells every step on the way and its ending, and a repaint
        // (the language switch) tells nothing twice.
        const chain = DB.meetings[0], first = chain.nodes[chain.startNode].opts[0].next, last = chain.nodes[first].opts[0].next, end = chain.nodes[last].opts[0].next;
        Object.assign(state, { currentChainEvent: chain, currentChainType: 'meetings', currentEventId: chain.id });
        engine.stageOpen(chain, 'meetings');
        engine.handleChainChoice(first);
        assert.deepEqual(steps('event').at(-1).slice(1), ['node', chain.id, { node: first }], 'the stage was not told the chain had gone on');
        const before = steps('event').length;
        engine.renderChainNode(first);
        assert.equal(steps('event').length, before, 'a repaint played the step again');
        engine.handleChainChoice(last); engine.handleChainChoice(end);
        assert.deepEqual(steps('event').slice(-2).map(c => [c[1], c[3].node ?? c[3].result]), [['node', last], ['answer', end]]);
        engine.stageFollow('idle');

        // An emergency that runs out is a fail, not an answer.
        engine.stageOpen({ id: 'boss_probe' }, 'boss');
        assert.equal(steps('event').at(-1)[3].pool, 'bossfights');
        engine.resolveBossFail({ r: 'Zu spät.', m: 15, l: 0, a: 10, b: 10 });
        assert.deepEqual(steps('event').at(-1).slice(1, 3), ['fail', 'boss_probe'], 'a lost emergency reached the stage as an answer');

        // A mail: who sent it, by id; its minutes wait for the window to go.
        engine.stageFollow('idle');
        await engine.triggerEmail('mail_cake_1');
        assert.equal(state.isEmailOpen, true);
        assert.deepEqual(steps('mail').at(-1), ['mail', 'arrive', 'mail_cake_1', state.email.senderId]);
        engine.resolveEmail(state.email.opts[0]);
        assert.equal(steps('mail').at(-1)[1], 'answer');
        engine.closeEmail();
        assert.equal(steps('mail').at(-1)[1], 'close');
        clearTimeout(state.emailChainTimer); clearTimeout(state.emailCooldownTimer);

        engine.finishGame?.('survived');
        assert.ok(steps('endDay').length, 'the end of the day did not reach the stage');
    });

    await ok('A favour is a scene of its own, and stays one when the look changes', async () => {
        await ensure('coffee');
        const day = () => { fresh(); state.time = 600; state.morningMoodShown = true; engine.stageNewDay(); told.length = 0; };
        const scenes = () => told.filter(c => ['event', 'help', 'cross'].includes(c[0]));
        day();
        engine.stageFavour('favour', 'kevin', { key: 'hook', cross: 'elster' });
        assert.deepEqual(scenes(), [['event', 'open', 'favour_kevin', scenes()[0][3]], ['event', 'answer', 'favour_kevin', { result: 'hook' }], ['cross', 'elster']]);
        assert.deepEqual([scenes()[0][3].pool, scenes()[0][3].char, state.stageScene.char], ['favour', 'Kevin', 'Kevin']);
        assert.deepEqual(state.answers, {}, 'the day\'s film would look for a scene no pool has');
        // the window is made narrow over the open scene, and wide again
        state.activeEvent = true; state.currentEventId = null;
        Object.assign(stageRun, { day: false, open: null }); told.length = 0;
        engine.stageSync();
        assert.deepEqual(scenes().map(c => [c[1], c[2]]), [['open', 'favour_kevin'], ['answer', 'favour_kevin']], 'back in the pixel look the scene is gone');
        state.activeEvent = false;
        engine.stageFollow('idle');
        assert.deepEqual(steps('leap').at(-1), ['leap', 0, 'favour_kevin']);
        assert.equal(stageRun.desk, null);
        // with a friend another scene; an account opens first and is answered later, as one scene
        told.length = 0;
        engine.stageFavour('favour', 'kevin', { pal: 'chantal', key: 'duo' });
        assert.equal(scenes()[0][2], 'favour_kevin_chantal');
        engine.stageFollow('idle'); told.length = 0;
        engine.stageFavour('bill', 'gabi'); engine.stageFavour('bill', 'gabi', { key: 'kevin' });
        assert.deepEqual(scenes().map(c => c.slice(1, 3)), [['open', 'bill_gabi'], ['answer', 'bill_gabi']]);
        engine.stageFollow('idle'); told.length = 0;
        // Egon and Frau Elster come into the scene that is open, and into none that is not
        engine.stageFavour('help', 'egon', { item: 'tape' });
        assert.deepEqual(scenes(), [], 'he came to a scene nobody has open');
        engine.stageOpen(DB.coffee[0], 'coffee');
        engine.stageFavour('help', 'egon', { pal: 'elster', item: 'tape' });
        assert.deepEqual(scenes().slice(1), [['help', 'egon', { pal: 'elster', item: 'tape', hook: false, tell: 0 }]]);
        // the second way to tell it is another scene, and so is the second peace
        engine.stageFollow('idle'); told.length = 0;
        engine.stageFavour('bill', 'gabi', { tell: 1 }); engine.stageFavour('bill', 'gabi', { tell: 1, key: 'kevin', way: 1 });
        assert.deepEqual(scenes().map(c => c.slice(1, 3)), [['open', 'bill_gabi_2'], ['answer', 'bill_gabi_2']]);
        assert.equal(scenes()[1][3].result, 'kevin_2');
        engine.stageFollow('idle'); told.length = 0;
        engine.stageFavour('favour', 'kevin', { pal: 'chantal', tell: 1, key: 'duo' });
        assert.equal(scenes()[0][2], 'favour_kevin_chantal_2');
        engine.stageFollow('idle');
        assert.equal(stageRun.desk, null);
        // and what lasts longer goes with the values, as the minutes it ends at
        engine.stageFollow('idle');
        Object.assign(state.favours, { calm: 660, watch: 720, shut: 840 });
        engine.stageValues();
        assert.deepEqual(steps('values').at(-1)[1].favours, { golf: 660, along: null, chair: 720, dots: 840 });
        Object.assign(state.favours, { calm: 0, watch: 0, shut: 0 });
    });

    await ok('Which way the week\'s scenes went reaches the stage, with the days since', () => {
        // With the stage switched off: it may be on tomorrow, and what an
        // answer did away with must not hang there again then.
        fresh();
        state.stageEnabled = false; stageRun.mod = null;
        Object.assign(state.week, { active: true, dayIndex: 2, level: 'normal' });
        // The minute is the one it was picked at, its own not yet passed: the
        // day's film (engine_film.js) plays the scene there.
        const answered = (id, pick, opt = { m: 5 }) => { state.currentEventId = id; engine.stagePick(pick); state.time += opt.m; engine.stageAnswer(opt); };
        state.time = 600;
        answered('probe_option', { index: 0 }); answered('probe_chat', { result: 'end_fast' }); answered('probe_boss', { fail: true });
        assert.deepEqual(state.answers, { probe_option: [2, 0, 600], probe_chat: [2, 'end_fast', 605], probe_boss: [2, 'fail', 610] });
        const saved = JSON.parse(JSON.stringify(snapshotDay(state)));
        assert.deepEqual(Object.keys(saved.answers), ['probe_option', 'probe_chat', 'probe_boss'], 'the save lost the answers or their order');

        // over the night, and asked again the next day
        engine.advanceWeekNight();
        assert.equal(state.week.dayIndex, 3);
        answered('probe_option', { index: 1 });
        Object.assign(stageRun, { mod: recording }); state.stageEnabled = true;
        engine.stageBeginDay(true);
        assert.deepEqual(steps('startDay').at(-1)[1].answers, [
            { id: 'probe_chat', k: 'end_fast', ago: 1 }, { id: 'probe_boss', k: 'fail', ago: 1 }, { id: 'probe_option', k: 1, ago: 0 }]);

        // the scene on screen opens anew there with its answer after it
        state.activeEvent = true;
        assert.ok(!engine.stageAnswers().some(a => a.id === 'probe_option'), 'the open scene was played through before it opened');
        state.activeEvent = false;

        // a save from before the field
        state.answers = undefined;
        assert.deepEqual(engine.stageAnswers(), []);
        state.time = 700;
        answered('probe_option', { index: 1 });
        assert.deepEqual(state.answers, { probe_option: [3, 1, 700] });
        engine.endWeek?.(); state.week.active = false;
        // the day mode has no days to count
        fresh();
        answered('probe_option', { index: 1 });
        assert.deepEqual(engine.stageAnswers(), [{ id: 'probe_option', k: 1, ago: 0 }]);
    });

    // The day's film (8.1): src/engine/engine_film.js over a recording stage.
    const filmDay = async () => {
        await ensure('server', 'coffee', 'bossfights');
        fresh();
        const plays = {};
        Object.assign(stageRun, { day: true, mod: {
            ...recording, stagePlays: (id, k) => plays[`${id}:${k}`] ?? 1,
            playFilm: (reel, tell) => { told.push(['film', reel, tell]); }, rollFilm: () => told.push(['roll']),
            skipFilm: () => { told.push(['skip']); steps('film').at(-1)?.[2]({ kind: 'end' }); },
        } });
        Object.assign(state, { stageLive: true, dayFilm: true, musicEnabled: false, film: null });
        return plays;
    };
    const say = (answers) => { state.answers = Object.fromEntries(answers.map(([id, k, at]) => [id, [0, k, at]])); };
    // two that did harm, one that did good: boss_fire +10/+25, the excavator +15/+30, the photographs -10/+5
    const DAY = [['boss_excavator_1', 0, 890], ['srv_awkward_1', 2, 565], ['boss_fire', 0, 785]];
    const picked = () => engine.filmScenes().filter(s => s.pick).map(s => [s.id, s.pick]);
    /** Runs `f` with a page whose body keeps its marks and timers that wait. */
    const onPage = async (f) => {
        const { body } = globalThis.document, { setTimeout: real, clearTimeout: drop } = globalThis;
        const marks = new Set(), due = new Map(); let n = 0;
        globalThis.document.body = { classList: { add: c => marks.add(c), remove: (...cs) => cs.forEach(c => marks.delete(c)), toggle: (c, on) => (on ? marks.add(c) : marks.delete(c)), contains: c => marks.has(c) } };
        globalThis.setTimeout = (fn, ms) => { due.set(++n, { fn, ms }); return n; };
        globalThis.clearTimeout = (id) => due.delete(id);
        const run = (ms) => { for (const [id, d] of [...due]) if (d.ms === ms) { due.delete(id); d.fn(); } };
        try { await f({ marks, due, run }); }
        finally { Object.assign(globalThis, { setTimeout: real, clearTimeout: drop }); globalThis.document.body = body; state.film = null; fresh(); }
    };

    await ok('The day\'s film shows what went best and what went worst, in the order of the day', async () => {
        const plays = await filmDay();
        say(DAY);
        assert.deepEqual(engine.filmScenes().map(s => s.minute), [565, 785, 890], 'the scenes are not in the order of the day');
        assert.deepEqual(picked(), [['srv_awkward_1', 'good'], ['boss_excavator_1', 'bad']]);
        const [good] = engine.filmScenes();
        assert.equal(good.head, 'film.good');
        assert.deepEqual([good.info.index, good.info.a, good.info.b], [2, -10, 5], 'the stage gets other numbers than the scene had');
        assert.equal(good.said, tf('film.quote', { text: DB.server.find(e => e.id === 'srv_awkward_1').opts[2].t }));

        // An answer that is acted out goes before one that is only talked about.
        plays['boss_fire:0'] = 2;
        assert.deepEqual(picked().at(-1), ['boss_fire', 'bad'], 'a scene that is played lost to one that is not');
        plays['srv_awkward_1:2'] = 0;
        assert.deepEqual(picked(), [['boss_fire', 'bad'], ['boss_excavator_1', 'bad']], 'a scene the house has no picture for was picked');
        assert.deepEqual(engine.filmScenes().filter(s => s.pick).map(s => s.head), ['film.bad', 'film.badToo'], 'the same heading twice');

        // An emergency that ran out goes before every answer, and says so.
        await filmDay();
        say([...DAY, ['boss_gas', 'fail', 900]].filter(([id]) => DB.bossfights.some(e => e.id === id) || id === 'srv_awkward_1'));
        const boss = DB.bossfights.find(e => e.fail && e.id !== 'boss_fire' && e.id !== 'boss_excavator_1');
        say([...DAY, [boss.id, 'fail', 900]]);
        assert.deepEqual(picked().at(-1), [boss.id, 'bad']);
        assert.equal(engine.filmScenes().at(-1).said, t('film.tooLate'));
        assert.equal(engine.filmScenes().at(-1).step, 'fail', 'the stage would play an answer nobody gave');

        // What was said in single quotes is not quoted twice, an apostrophe in it or not.
        for (const [text, said] of [["'I haven't got time.'", "I haven't got time."], ["'Yes', said 'No'", null], ["'Sponsor' the box", null]]) {
            const o = DB.server.find(e => e.id === 'srv_awkward_1').opts[2], was = o.t;
            try { o.t = text; say([['srv_awkward_1', 2, 600]]); assert.equal(engine.filmScenes()[0].said, tf('film.quote', { text: said ?? text })); }
            finally { o.t = was; }
        }
        assert.doesNotMatch(srcOf('src/engine/engine_film.js'), /\(\?<[=!]/, 'an old Safari does not read a lookbehind, and the whole game would not start');
        const spoken = DB.coffee.find(e => e.opts?.some(o => /^'[^']*'$/.test(o.t))), k = spoken.opts.findIndex(o => /^'[^']*'$/.test(o.t));
        say([[spoken.id, k, 600]]);
        assert.equal(engine.filmScenes()[0].said, tf('film.quote', { text: spoken.opts[k].t.slice(1, -1) }));

        // A day begun before 8.1 has no minutes, one of another day none here.
        state.answers = { srv_awkward_1: [0, 2], boss_fire: [1, 0, 785] };
        assert.equal(engine.filmReady(), false, 'a scene without its minute, or yesterday\'s, made a film');
        assert.deepEqual(filmPicks([]), {});
        // Aggro and radar count alike, and an emergency run out weighs more
        // than its numbers.
        const of = (id, a, b, step = 'answer') => ({ id, step, plays: 1, open: { pool: 'server' }, info: { a, b } });
        assert.deepEqual(filmPicks([of('calm', -5, 0), of('unseen', 0, -9), of('loud', 9, 0), of('noticed', 2, 20)]), { unseen: 'good', noticed: 'bad' }, 'the radar does not count');
        assert.deepEqual(filmPicks([of('late', 5, 5, 'fail'), of('worse', 10, 10)]), { late: 'bad', worse: 'bad' });
        assert.deepEqual(filmPicks([of('late', 5, 5, 'fail'), of('worse', 10, 10), of('mild', 1, 0), of('good', -1, 0)]), { good: 'good', late: 'bad' }, 'an emergency nobody dealt with lost to an answer');
        assert.deepEqual(filmPicks([of('a', 0, 0), of('b', 0, 0)]), { a: 'okay', b: 'okay' });
        assert.deepEqual(filmPicks([{ ...of('gala', -9, 0), open: { pool: 'party' } }]), {}, 'the evening is not the day');
        fresh();
    });

    await ok('The film runs after a day survived, before its window, and only where it is wanted', async () => {
        const evening = async (isWin, change = () => {}) => {
            let films = 0;
            await filmDay(); say(DAY); change();
            const { playFilm } = engine, order = [];
            const { clearDay, submitDayScore } = engine;
            Object.assign(engine, { playFilm: (then) => { films++; order.push('film'); assert.equal(calls.end, null, 'the window came first'); then(); },
                clearDay: () => order.push('clear'), submitDayScore: () => order.push('score') });
            calls.end = null;
            state.pendingEnd = { title: 'x', isWin, isEnd: true };
            try { engine.finishGame(); } finally { Object.assign(engine, { playFilm, clearDay, submitDayScore }); }
            assert.ok(calls.end, 'the day\'s window never came');
            assert.deepEqual(order.slice(0, 2), ['score', 'clear'], 'the day was not booked before its film');
            return films;
        };
        assert.equal(await evening(true), 1, 'no film after a day survived');
        assert.equal(await evening(false), 0, 'a film after a day lost');
        assert.equal(await evening(true, () => engine.toggleDayFilm(false)), 0, 'the switch is off');
        assert.equal(store.get(KEYS.dayFilm), 'false', 'the switch is not remembered');
        assert.ok(engine.filmReady(), 'switched off, the button in the day\'s window went as well');
        assert.equal(await evening(true, () => { state.stageLive = false; }), 0, 'a film in the classic look');
        assert.equal(await evening(true, () => { state.answers = {}; }), 0, 'a film of nothing');
        const { matchMedia } = globalThis;
        globalThis.matchMedia = (q) => ({ matches: /reduced-motion: reduce/.test(q) });
        try { assert.equal(await evening(true), 0, 'the system asks for less motion'); } finally { globalThis.matchMedia = matchMedia; }
        globalThis.document.hidden = true;
        try { assert.equal(await evening(true), 0, 'a film for nobody'); } finally { globalThis.document.hidden = false; }
        fresh();
    });

    await ok('The film goes from shot to shot, can be left at any time and never keeps the window', async () => {
        await filmDay(); say(DAY);
        await onPage(async ({ marks, due, run }) => {
            let shown = 0;
            const begin = () => { shown = 0; told.length = 0; engine.playFilm(() => { shown++; }); };
            const { hushNarration } = engine; let hushed = 0; engine.hushNarration = () => { hushed++; };
            begin(); engine.hushNarration = hushNarration;
            assert.equal(hushed, 1, 'the narrator reads on over the film');
            assert.ok(marks.has('film-on') && engine.windowOverTerminal(), 'keys, radio and mail reach the game under the film');
            run(FILM_AWAY_MS);
            const [, { days: [day], week }, tell] = steps('film')[0];
            assert.equal(week, undefined, 'a day has a cast');
            assert.deepEqual([day.start.answers, day.start.storyFlags, day.start.seen], [[], {}, []], 'the day began with what it had yet to do');
            assert.deepEqual(day.scenes.map(s => s.id), ['srv_awkward_1', 'boss_fire', 'boss_excavator_1']);
            tell({ kind: 'ready', bars: 6.5 });
            run(0);                                      // no music: it does not wait for any
            assert.equal(steps('roll').length, 1, 'the picture was never told to begin');
            tell({ kind: 'title' }); assert.deepEqual([state.film.shot, state.film.title], ['title', t('film.title')]);
            tell({ kind: 'scene', id: 'srv_awkward_1' });
            assert.deepEqual([state.film.minute, state.film.head, state.film.tone], [565, t('film.good'), 'good']);
            tell({ kind: 'left', id: 'boss_fire' });
            assert.deepEqual([state.film.head, state.film.text], [t('film.left'), DB.bossfights.find(e => e.id === 'boss_fire').title]);
            tell({ kind: 'left', id: null });
            assert.deepEqual([state.film.head, state.film.text], [t('film.quiet'), t('film.quietText')], 'nothing is left, and it says what is');
            tell({ kind: 'end' });
            assert.deepEqual([shown, state.film, marks.has('film-on'), marks.has('film-end')], [1, null, false, true]);
            assert.equal([...due.values()].length, 0, 'a timer of the film outlived it');

            // The picture is the film's alone: whatever stood open is shut, and
            // a notice behind it cannot be pressed away into the day again.
            const { closeEveryWindow } = engine; let shut = 0;
            engine.closeEveryWindow = () => { shut++; };
            state.modal = { open: true, title: 'x' }; begin();
            assert.deepEqual([shut, state.modal?.open ?? false], [1, false], 'a window stands over the film');
            engine.closeEveryWindow = closeEveryWindow; engine.endFilm();
            state.modal = { open: true, isEnd: true }; begin(); assert.equal(state.modal.open, true, 'the window the film leads back to is gone'); engine.endFilm();
            state.modal = { open: false };

            // A new run begins while it plays, or while the interface is still
            // away behind its window: the restart in the menu.
            const { startWeek } = engine;
            for (const [restart, week] of [['softReset', false], ['softResetWeek', true]]) for (const over of [false, true]) {
                begin(); run(FILM_AWAY_MS); if (over) engine.endFilm();
                shown = 0; state.week.active = week; state.week.level = 'easy'; engine.startWeek = () => {};
                try { engine[restart](); } finally { engine.startWeek = startWeek; state.week.active = false; }
                assert.deepEqual([state.film, marks.has('film-on'), marks.has('film-end'), shown], [null, false, false, 0], `${restart}: the new run stands there without its interface, or under the old one's window`);
            }
            state.stageLive = true; say(DAY);

            // The key that ended the day is still down: it does not skip.
            begin();
            engine.skipFilm(); assert.equal(shown, 0, 'the click that ended the day ended its film');
            state.film.since -= 1000; engine.skipFilm(); assert.equal(shown, 1, 'Space did not lead to the window');
            // before the picture had begun, and in the middle of it
            begin(); engine.skipFilm(true); assert.equal(shown, 1);
            run(FILM_AWAY_MS); assert.equal(steps('film').length, 0, 'a film began behind the window');
            begin(); run(FILM_AWAY_MS); steps('film')[0][2]({ kind: 'ready', bars: 6.5 }); engine.skipFilm(true);
            assert.deepEqual([shown, steps('skip').length], [1, 1]);
            steps('film')[0][2]({ kind: 'end' }); steps('film')[0][2]({ kind: 'title' });
            assert.deepEqual([shown, state.film], [1, null], 'a late word from the house brings the film back over the window');
            // the window grows narrow: the classic look has no film
            begin(); engine.stageShow(false); assert.equal(shown, 1, 'the film went on in the classic look');
            state.stageLive = true;
            // a picture that never comes
            begin(); const late = [...due.values()].find(d => d.ms > 5000); late.fn(); assert.equal(shown, 1, 'without a picture the day\'s window never comes');
            // a stage that throws
            stageRun.mod.playFilm = () => { throw new Error('no'); };
            const { error } = console; console.error = () => {};
            try { begin(); run(FILM_AWAY_MS); } finally { console.error = error; }
            assert.equal(shown, 1, 'a stage that throws keeps the window');

            // An achievement earned with the day waits for the window.
            state.toasts = []; state.film = { shot: 'title' }; engine._toastLastDue = 0;
            engine.showToast({ title: 'x' }); assert.equal(state.toasts.length, 0, 'an achievement covered the film');
            state.film = null; run(500); assert.equal(state.toasts.length, 1, 'the achievement was lost');
            // one that is just being shown steps back and comes again
            engine.playFilm(() => {}); assert.equal(state.toasts.length, 0, 'an achievement stands over the film');
            engine.endFilm(); for (const [id, d] of [...due]) { due.delete(id); d.fn(); }
            assert.deepEqual(state.toasts.map(x => x.title), ['x'], 'the achievement never came back');
            state.toasts = [];
        });
    });

    await ok('The film shuts every window there is, through its own close, and none leads into the menu', () => {
        const uiSrc = srcOf('src/engine/engine_ui.js');
        const ids = [...uiSrc.match(/const WINDOWS_OVER_TERMINAL = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
        fresh();
        const closed = [], names = ['closeItemConfirm', 'closeInventory', 'closeTeam', 'closeArchive', 'closeKnowledge', 'closeSettings', 'closeVending'];
        const was = Object.fromEntries(names.map(n => [n, engine[n]]));
        for (const n of names) engine[n] = () => { closed.push(n); };
        Object.assign(state, { menuReturn: 'main', intranetOpen: true, loreOpen: true, vendingOpen: true });
        for (const id of ids) openOverlays.add(id);
        try { ui.closeEveryWindow.call(engine); } finally { Object.assign(engine, was); }
        assert.deepEqual([...openOverlays].filter(id => ids.includes(id)), [], 'a window stays open under the film');
        assert.deepEqual([...closed].sort(), [...names].sort());
        assert.deepEqual([state.menuReturn, state.intranetOpen, state.loreOpen], [null, false, false]);
        state.vendingOpen = false; openOverlays.clear();
    });

    await ok('The film tells who it is for how to end it, and leaves the browser its keys', () => {
        const view = srcOf('src/components/stage/FilmView.svelte'), keys = srcOf('src/engine.js');
        assert.match(view, /class="px-film-skip"[^\n]*\{@attach \(el\) => el\.focus\(/, 'the button that ends it does not have the keyboard');
        assert.ok(view.indexOf('role="status"') < view.indexOf('{#if film}') && view.includes('role="status">{spoken}'), 'a screen reader is told nothing');
        const branch = keys.slice(keys.indexOf('if (engine.state.film)'));
        assert.ok(branch.indexOf('/^f\\d+$/.test(key)') > 0 && branch.indexOf('/^f\\d+$/.test(key)') < branch.indexOf('preventDefault'), 'F5 and F11 are dead during the film');
    });

    await ok('The tab is followed from the start of the page, with the music off as well', () => {
        const { addEventListener } = globalThis.document, heard = {}, called = [];
        globalThis.document.addEventListener = (k, f) => { heard[k] = f; };
        const box = { ...audio, state: { musicEnabled: false }, syncNarrationToVisibility: () => called.push('voice'), syncRadioToVisibility: () => called.push('radio'), syncAmbience: () => called.push('room'), skipFilm: (now) => called.push(`film ${now}`) };
        try {
            box.followTab();
            globalThis.document.hidden = true; heard.visibilitychange();
            assert.deepEqual(called, ['voice', 'radio', 'room', 'film true']);
            globalThis.document.hidden = false; called.length = 0; heard.visibilitychange();
            assert.deepEqual(called, ['voice', 'radio', 'room']);
        } finally { globalThis.document.addEventListener = addEventListener; globalThis.document.hidden = false; }
        const core = srcOf('src/engine/engine_core.js');
        assert.match(core.slice(core.indexOf('    init: '), core.indexOf('this.startRadio?.();')), /this\.followTab\?\.\(\);/, 'nobody follows the tab until the first piece of music');
    });

    await ok('The film is cut to its piece, which ends with it', async () => {
        const stageSrc = srcOf('stage/src/film.js'), css = srcOf('src/stage.css');
        assert.match(stageSrc, /FILM_BAR = 60 \/ 107\.8 \* 4;/);
        assert.equal(FILM_MUSIC.bar, 60 / 107.8 * 4, 'the picture and the piece count other bars');
        const edge = Number(stageSrc.match(/FILM_EDGE = \{ bar: ([\d.]+)/)[1]);
        assert.equal(css.match(/\.px-film-bar \{[^}]*height: ([\d.]+)vh/)[1], String(edge * 100), 'a scene is framed for other bars than the page draws');
        for (const m of css.matchAll(/film-on [^{]*\{[^}]*transform (\d+)ms/g)) assert.ok(Number(m[1]) <= FILM_AWAY_MS, 'the picture begins before the interface has gone');

        const { Audio: had } = globalThis, made = [];
        globalThis.Audio = class { constructor(src) { this.src = src; this.volume = 1; this.currentTime = 0; this.on = {}; made.push(this); }
            addEventListener(k, f) { this.on[k] = f; } play() { this.playing = true; return Promise.resolve(); } pause() { this.playing = false; } };
        await filmDay(); say(DAY);
        const kept = engine.volumeWorks; engine.volumeWorks = true;
        try {
            await onPage(async ({ run }) => {
                Object.assign(state, { musicEnabled: true, musicVolume: 0.3 });
                engine.playFilm(() => {}); run(FILM_AWAY_MS);
                const tell = steps('film')[0][2];
                tell({ kind: 'ready', bars: 6.5 });
                const el = made.at(-1), bars = (el.currentTime - FILM_MUSIC.phase) / FILM_MUSIC.bar;
                assert.equal(el.src, MUSIC_DIR + MUSIC_FILES.day_3.stereo);
                assert.ok(Math.abs(bars + 6.5 - 75.5) < 1e-9, `the film ends at bar ${bars + 6.5} of the piece`);
                assert.equal(el.volume, engine.musicTarget('day_3'));
                assert.equal(steps('roll').length, 0, 'the picture did not wait for the first sound');
                el.on.playing(); assert.equal(steps('roll').length, 1);
                run(900); assert.equal(steps('roll').length, 1, 'the picture began twice');
                // silent for the worst of a week, and there again on the cut
                const { setInterval: real } = globalThis; let tick = null; globalThis.setInterval = f => { tick = f; return 0; };
                try {
                    engine.muteFilmMusic(true); assert.ok(el.volume > 0, 'the band breaks off with a click');
                    for (let i = 0; i < 12; i++) tick();
                    assert.equal(el.volume, 0, 'the band is only quieter');
                    engine.muteFilmMusic(false); assert.equal(el.volume, engine.musicTarget('day_3'), 'the band does not come back');
                    // The room is heard while the band is silent and holds it
                    // down: it lets go before the band is told how loud to be.
                    const { syncAmbience } = engine, full = engine.musicTarget('day_3');
                    engine.syncAmbience = () => { engine.musicDucks = state.film?.shot === 'slow' ? ['watching'] : []; };
                    const { musicTarget } = engine;
                    engine.musicTarget = () => (engine.musicDucks?.length ? full * 0.45 : full);
                    engine.filmWords = { ...engine.filmWords, slow: () => ({}), cast: () => ({}) };
                    try {
                        tell({ kind: 'slow' }); for (let i = 0; i < 12; i++) tick();
                        assert.equal(el.volume, 0);
                        tell({ kind: 'cast' }); assert.equal(el.volume, full, 'the band came back held down');
                    } finally { Object.assign(engine, { syncAmbience, musicTarget }); delete engine.musicDucks; engine.filmWords = film.filmWords; }
                } finally { globalThis.setInterval = real; }
                engine.hushFilmMusic(); engine.endFilm();

                // the piece does not come: the picture begins without it
                engine.playFilm(() => {}); run(FILM_AWAY_MS); steps('film').at(-1)[2]({ kind: 'ready', bars: 6.5 });
                run(900); assert.equal(steps('roll').length, 2, 'without its music there is no film');
                engine.endFilm();
                const before = made.length;
                state.musicEnabled = false; engine.playFilm(() => {}); assert.equal(made.length, before, 'music although it is switched off');
                engine.endFilm();
            });
        } finally { globalThis.Audio = had; engine.volumeWorks = kept; state.musicEnabled = true; fresh(); }
    });

    // The film of a week: the same days as in stage/tools/bench/film.test.mjs.
    const WEEK = [['cof_sugar_1', 1, 0, 500], ['srv_awkward_1', 1, 2, 565], ['boss_printer_rage', 2, 1, 640], ['boss_excavator_1', 3, 0, 890], ['sq_cake_1', 4, 0, 530], ['boss_flood', 5, 1, 660], ['cof_descaling_1', 5, 0, 700]];
    /** Ends a week on `day` and hands back what the window gets: `how` is
     *  'won', 'gala' or the cause it was lost by. */
    const weekOver = async (how, { day = 5, answers = WEEK, change = () => {} } = {}) => {
        await ensure('party', 'sidequests', 'credits');
        const plays = await filmDay(); let films = 0;
        engine.startWeek('hard');
        state.week.dayIndex = day;
        state.week.weekLog = Array.from({ length: day - 1 }, (_, n) => ({ dayIndex: n + 1, endTickets: n + 1, endL: 5, endA: 10 * (n + 1), endB: 7, coffee: 2, mailsIgnored: 1 }));
        state.answers = Object.fromEntries(answers.filter(([, on]) => on <= day).map(([id, on, k, at]) => [id, [on, k, at]]));
        state.storyFlags = { path_from_monday: 1, path_from_friday: 5 };
        Object.assign(state.reputation, { Kevin: 72, Chantal: -95, Egon: 31, 'Dr. Wichtig': -34, 'Frau Elster': 8, Markus: -12, Gabi: 95 });
        Object.assign(state, { stageLive: true, dayFilm: true, tickets: 3, dayActive: true });
        change(plays);
        const { playFilm, submitWeekScore } = engine, order = [];
        Object.assign(engine, { submitWeekScore: () => order.push('score'),
            playFilm(then, of) { films++; order.push('film'); assert.equal(calls.end, null, 'the window came first'); assert.equal(state.week.active, false, 'the week still runs under its film'); this.filmOf = of; then(); } });
        calls.end = null;
        try {
            if (how === 'gala') { state.isPartyMode = true; state.answers.party_start = [5, 0, 1021]; engine.finishParty('x', 'y'); }
            else engine.finishWeek({ title: 'x', cause: how === 'won' ? 'time' : how, isWin: how === 'won' });
        } finally { Object.assign(engine, { playFilm, submitWeekScore }); }
        assert.equal(order[0], 'score', 'the week was not booked before its film');
        assert.ok(calls.end, 'the week\'s window never came');
        return { films, end: calls.end };
    };

    await ok('The week\'s film has a moment of every day, and the worst of them goes slow', () => {
        const of = (id, w, { pool = 'server', plays = 1, step = 'answer' } = {}) => ({ id, step, plays, open: { pool }, info: { a: w, b: 0 } });
        const picks = (days, lost) => Object.entries(weekPicks(days, lost)).map(([id, p]) => `${id} ${p.tone}${p.slow ? ' slow' : ''}`);
        // the days beside the worst one show something good
        assert.deepEqual(picks([[of('a', -3), of('b', 9)], [of('c', -8), of('d', 4)], [of('e', 30), of('f', -9)], [of('g', -2), of('h', 8)], [of('i', 1), of('j', 6)]]),
            ['b bad', 'c good', 'e bad slow', 'g good', 'j bad']);
        // a room seen already counts for less, but not for more than ten
        assert.deepEqual(picks([[of('a', 30)], [of('b', -9), of('c', -4, { pool: 'coffee' })]]), ['a bad slow', 'c good']);
        assert.deepEqual(picks([[of('a', 30)], [of('b', -20), of('c', -4, { pool: 'coffee' })]]), ['a bad slow', 'b good']);
        // one that is acted out first; one the house has no picture for never; the gala is not a day
        assert.deepEqual(picks([[of('a', 30)], [of('b', -9), of('c', -1, { plays: 2 })]]), ['a bad slow', 'c good']);
        assert.deepEqual(picks([[of('a', 9)], [of('b', 50, { plays: 0 })], [of('c', 50, { pool: 'party' })], []]), ['a bad slow'], 'a day with nothing to show has a moment');
        // a week without harm has its best one slow
        assert.deepEqual(picks([[of('a', -3)], [of('b', -9)]]), ['a good', 'b good slow']);
        // lost: the answer it ended with, whatever was worse before
        assert.deepEqual(picks([[of('a', 90)], [of('b', -2), of('c', 1)]], true), ['a bad', 'c bad slow']);
        // lost on its first day: a second moment of it
        assert.deepEqual(picks([[of('a', -5), of('b', 20), of('c', 1)]], true), ['c bad slow', 'a good']);
        assert.deepEqual(picks([[], []]), []);
    });

    await ok('Every week ends with its film, won or lost, once everything is booked', async () => {
        for (const how of ['won', 'gala', 'rage', 'chef', 'tickets']) assert.equal((await weekOver(how, { day: how === 'won' || how === 'gala' ? 5 : 3 })).films, 1, `${how}: no film`);
        assert.equal((await weekOver('won', { change: () => { state.dayFilm = false; } })).films, 0, 'the switch is off');
        assert.equal((await weekOver('won', { change: () => { state.stageLive = false; } })).films, 0, 'a film in the classic look');
        assert.equal((await weekOver('won', { answers: [] })).films, 0, 'a film of nothing');
        // A single day with a gala has none, and its window offers none.
        await filmDay(); say(DAY); assert.ok(engine.filmReady({ isWin: true, cause: 'time' }));
        assert.equal(engine.filmReady({ isWin: true, cause: 'party' }), false, 'the evening\'s window offers a film of the day');
        // Watched again, the office is silent under it.
        { const { playFilm, stopMusic } = engine, order = []; Object.assign(engine, { playFilm: () => order.push('film'), stopMusic: () => order.push('stop') });
          state.modal = { open: true, isEnd: true, isWin: true, cause: 'time' };
          try { engine.watchFilm(); } finally { Object.assign(engine, { playFilm, stopMusic }); state.modal = { open: false }; }
          assert.deepEqual(order, ['stop', 'film'], 'two bands at once'); }
        // the button in its window finds the film again, and a day's window its day
        const { end } = await weekOver('won', { change: () => { state.dayFilm = false; } });
        assert.ok(engine.filmReady(state.modal) && end.isWeek, 'the week\'s window has no button for its film');
        assert.equal(engine.filmReady(), false, 'a day of the day mode was found in a week');
        fresh();
    });

    await ok('The stage gets the week as it was, day by day, and everybody by what they think of him', async () => {
        const { end } = await weekOver('won');
        const { days, week } = engine.filmReelOf(end);
        assert.deepEqual(days.map(d => d.start.dayIndex), [1, 2, 3, 4, 5]);
        assert.deepEqual(days.map(d => d.scenes.map(s => s.id)), [['cof_sugar_1', 'srv_awkward_1'], ['boss_printer_rage'], ['boss_excavator_1'], ['sq_cake_1'], ['boss_flood', 'cof_descaling_1']]);
        assert.deepEqual(days[0].start.answers, [], 'Monday began with what it had yet to do');
        assert.deepEqual(days[2].start.answers, [{ id: 'cof_sugar_1', k: 0, ago: 2 }, { id: 'srv_awkward_1', k: 2, ago: 2 }, { id: 'boss_printer_rage', k: 1, ago: 1 }]);
        assert.deepEqual(days[2].start.seen, ['cof_sugar_1', 'srv_awkward_1', 'boss_printer_rage']);
        assert.deepEqual(days.map(d => Object.keys(d.start.storyFlags)), [[], ['path_from_monday'], ['path_from_monday'], ['path_from_monday'], ['path_from_monday']], 'a day has what a later one decided');
        assert.equal(new Set(days.map(d => d.start.run)).size, 1, 'every day is another week\'s');
        assert.deepEqual(days[1].values, { l: 5, a: 20, b: 7, tickets: 2 }, 'the day does not show how it closed');
        assert.equal(days.flatMap(d => d.scenes).filter(s => s.pick).length, 5);
        assert.deepEqual(days.flatMap(d => d.scenes).filter(s => s.slow).map(s => s.id), ['boss_excavator_1']);
        assert.deepEqual(week.cast.map(c => c.name), ['Chantal', 'Dr. Wichtig', 'Markus', 'Frau Elster', 'Egon', 'Kevin', 'Gabi', null]);
        assert.deepEqual([week.lost, week.pages], [false, 2]);

        // a gala is an evening of its own after them, the ordinary scenes stay
        const gala = engine.filmReelOf((await weekOver('gala')).end);
        assert.deepEqual([gala.days.length, gala.days.at(-1).gala, gala.days.at(-1).scenes.map(s => s.id)], [6, true, ['party_start']]);
        assert.ok(gala.days.slice(0, 5).every(d => !d.gala && d.scenes.every(s => s.open.pool !== 'party')));
        // a lost week stops where it did, has no cast and one page
        const lost = engine.filmReelOf((await weekOver('rage', { day: 3 })).end);
        assert.deepEqual([lost.days.length, lost.week.lost, lost.week.cast, lost.week.pages], [3, true, [], 1]);
        assert.deepEqual(lost.days[2].values.tickets, 3, 'the day it broke off on has no numbers');
        // the week's theme, which the state has no more by then: what stood in
        // the house that week stands there in the film, its gala included
        const theme = { id: 'move', nth: 1, from: 0, career: 11, seed: 5, opened: 0, told: 0 }, { stagedTheme } = await import('../src/engine/themes.js'), as = stagedTheme({ active: true, theme });
        assert.ok(as.id === 'move' && as.cast.length >= 4, 'the theme tried here is none');
        for (const [how, n] of [['won', 5], ['gala', 6]]) { const { end: over } = await weekOver(how, { change: () => { state.week.theme = { ...theme }; } }); assert.deepEqual(engine.filmReelOf(over).days.map(d => d.start.theme), Array(n).fill(as), `${how}: the film of a theme week has an ordinary house`); }
        assert.ok(days.every(d => d.start.theme === null), 'an ordinary week has a theme in its film');
        fresh();
    });

    await ok('The week\'s film says the day, who is who, and what the week has earned in credits', async () => {
        const { ambience } = await import('../src/engine/engine_ambience.js');
        const { end } = await weekOver('won');
        await onPage(async ({ run }) => {
            Object.assign(state, { modal: { open: true, ...end, friends: { helped: ['kevin', 'gabi'], hurt: ['chantal', 'gabi'] } } });
            engine.watchFilm(); run(FILM_AWAY_MS);
            const [, reel, tell] = steps('film').at(-1), hushed = []; const { muteFilmMusic } = engine; engine.muteFilmMusic = off => hushed.push(off);
            assert.equal(reel.days.length, 5, 'the button in the week\'s window shows a day');
            assert.deepEqual(reel.week.cast.filter(c => c.helped).map(c => c.name), ['Kevin', 'Gabi'], 'who helped does not reach the picture');
            assert.equal(reel.week.pages, 3, 'those who helped and those who settled an account have no page of their own');
            try {
                tell({ kind: 'title' }); assert.equal(state.film.title, t('film.week'));
                tell({ kind: 'scene', id: 'boss_printer_rage' });
                assert.deepEqual([state.film.head, state.film.minute, state.film.tone], [dayName(1).toUpperCase(), null, 'okay']);
                assert.equal(state.film.text, tf('film.quote', { text: DB.bossfights.find(e => e.id === 'boss_printer_rage').opts[1].t.replace(/^'|'$/g, '') }));
                tell({ kind: 'slow', id: 'boss_excavator_1' });
                assert.deepEqual([state.film.shot, state.film.head, state.film.tone, hushed.at(-1)], ['slow', dayName(2).toUpperCase(), 'bad', true], 'the band plays over the worst of the week');
                Object.assign(state, { audioEffects: true, audioVolume: 0.5, stageWatching: false });
                assert.equal(ambience.ambienceWanted.call(engine), true, 'nothing is heard while the band is silent');
                tell({ kind: 'cast', name: 'Gabi' });
                assert.equal(hushed.at(-1), false); assert.equal(ambience.ambienceWanted.call(engine), false, 'the room is heard over the band');
                assert.deepEqual([state.film.name, state.film.role, state.film.level, state.film.says], ['Gabi', DB.chars.find(c => c.name === 'Gabi').role, 'accomplice', tf('film.like', { level: t('team.level.accomplice') })]);
                assert.deepEqual([state.film.deed, state.film.did], ['both', t('film.both')]);
                for (const [name, deed, did] of [['Kevin', 'helped', 'film.helped'], ['Chantal', 'hurt', 'film.hurt'], ['Egon', null, 'film.cast'], [null, null, 'film.cast']]) { tell({ kind: 'cast', name }); assert.deepEqual([state.film.deed, state.film.did], [deed, t(did)], `over ${name}`); }
                tell({ kind: 'cast', name: 'Chantal' }); assert.equal(state.film.level, 'hates'); assert.ok(state.film.says.includes(t('team.level.hates')) && !/[{}]/.test(state.film.says));
                tell({ kind: 'cast', name: null });
                assert.deepEqual([state.film.name, state.film.level, state.film.says], [t('film.player'), null, t('film.you')]);
                tell({ kind: 'credits', page: 0 }); assert.equal(state.film.lines.length, 3);
                assert.ok(state.film.lines.some(l => DB.credits.filter(c => c.slot === 'scene').some(c => c.who === l.who)), 'the credits know nothing of the week');
                tell({ kind: 'credits', page: 1 });
                const lineOf = (slot, whom) => DB.credits.find(c => c.slot === slot && c.whom === whom).who;
                assert.deepEqual(state.film.lines.map(l => l.who), [lineOf('helped', 'kevin'), lineOf('helped', 'gabi'), lineOf('hurt', 'chantal')]);
                tell({ kind: 'credits', page: 2 });
                assert.ok(state.film.lines.some(l => /\b1[0-9]\b|\b[2-9]\b/.test(l.who)), 'the week has no number');
                assert.equal(state.film.lines.at(-1).who, DB.credits.find(c => c.ends === 'won').who);
                tell({ kind: 'halt' }); assert.deepEqual([state.film.title, state.film.text], [t('film.halt'), tf('film.haltDay', { day: dayName(4) })]);
                tell({ kind: 'end' }); assert.equal(engine.filmOf, null, 'the next day\'s film is taken for the week\'s');
            } finally { engine.muteFilmMusic = muteFilmMusic; }
        });
        // the same film twice reads the same, another week's takes others
        const page = (no, over = {}) => filmCredits(DB.credits, { ends: 'won', no, seen: [], figures: {}, ...over });
        assert.deepEqual(page(3), page(3)); assert.notDeepEqual(page(3), page(4));
        for (let no = 0; no < 40; no++) for (const over of [{}, { ends: 'chef' }, { seen: DB.credits.flatMap(c => c.seen ?? []) }, { figures: { coffee: 9, mails: 9, tickets: 9, emergencies: 9 } },
            ...[[['egon'], []], [[], ['kevin']], [['egon', 'elster'], []], [['egon', 'kevin', 'gabi', 'markus'], ['chantal', 'wichtig']], [[], ['gabi', 'markus', 'elster', 'egon']]].flatMap(([helped, hurt]) => ['won', 'rage'].map(ends => ({ ends, friends: { helped, hurt } })))]) {
            const pages = page(no, over), lines = pages.flat();
            assert.ok(pages.every(p => p.length === 3), `a page with ${pages.map(p => p.length)} lines`);
            assert.equal(new Set(lines.map(l => l.part)).size, lines.length, 'one of them stands there twice');
            assert.ok(lines.every(l => !/[{}]|undefined|null/.test(l.part + l.who)), 'a line with a hole');
            const { helped = [], hurt = [] } = over.friends ?? {}, theirs = DB.credits.filter(c => c.whom && lines.some(l => l.part === c.part));
            assert.ok(theirs.every(c => (c.slot === 'helped' ? helped : hurt).includes(c.whom)), 'somebody is thanked who did nothing');
            assert.equal(theirs.length, over.ends === 'rage' ? 1 : Math.min(3, helped.length + hurt.length), 'somebody who did something is left out');
            if (hurt.length) assert.ok(theirs.some(c => c.slot === 'hurt'), 'whoever settled an account is not among them');
        }
        // the window can play the film again, so it has to know them too
        assert.match(srcOf('src/engine/engine_ui.js'), /friends: end\.friends \?\? null/);
        assert.match(srcOf('src/components/EndScreen.svelte'), /<EndFriends friends=\{modal\.friends\} \/>/);
    });

    await ok('While the film runs no key and no other tab reaches the game behind it', () => {
        const keys = srcOf('src/engine.js'), branch = keys.indexOf('if (engine.state.film) {');
        assert.ok(branch > 0 && branch < keys.indexOf('2. Escape always closes the topmost overlay'), 'a window behind the film takes the key first');
        assert.match(keys.slice(branch, branch + 420), /event\.preventDefault\(\);[\s\S]*!event\.repeat[\s\S]*'escape'[\s\S]*keyBinds\.confirm[\s\S]*engine\.skipFilm\(\);\s*\}?\s*return;/, 'the film does not end on the keys that lead on');
        assert.match(srcOf('src/engine/engine_audio.js'), /if \(document\.hidden\) this\.skipFilm\?\.\(true\)/, 'in a tab nobody looks at the film goes on');
        const end = srcOf('src/components/EndScreen.svelte');
        assert.match(end, /hasFilm = \$derived\(isFinal && game\.stageLive && engine\.filmReady\(modal\)\)/);
        assert.match(end, /\{#if hasFilm\}\s*<button type="button" class="go" onclick=\{\(\) => engine\.watchFilm\(\)\}/, 'the window has no button for the film');
        const page = srcOf('src/components/SettingsView.svelte');
        assert.match(page, /classic \? \[\] : \[\s*\{[^}]*set\.dayFilm\.title/, 'the classic look offers a film it does not have');
    });

    await ok('A mail shut from outside is shut on the stage too', async () => {
        // Every path that clears isEmailOpen without closeEmail() - the
        // emergency, the end of the day, the gala, a restored day - tells the
        // stage first, or its screen goes on showing a mail nobody has open.
        const files = ['src/engine/engine_core.js', 'src/engine/engine_events.js'];
        const unwatched = [];
        for (const f of files) {
            const src = srcOf(f);
            for (const m of src.matchAll(MEMBER)) {
                const body = bodyOf(src, m[1]);
                const at = body.indexOf('isEmailOpen = false');
                if (at < 0) continue;
                const told = body.indexOf("stageMail?.('close')");
                if (told < 0 || told > at) unwatched.push(`${f.split('/').pop()}: ${m[1]}`);
            }
        }
        assert.deepEqual(unwatched, [], 'these shut a mail without telling the stage');
    });

    await ok('Every hook the bridge names is called where the game does that thing', () => {
        const ev = srcOf('src/engine/engine_events.js'), core = srcOf('src/engine/engine_core.js');
        const ui = srcOf('src/engine/engine_ui.js'), radio = srcOf('src/engine/engine_radio.js');
        const inv = srcOf('src/engine/engine_inventory.js'), fav = srcOf('src/engine/engine_favours.js');
        const WHERE = [
            [inv, 'confirmUseItem', 'this.stageItem?.(id)'],
            [ev, 'triggerMorningMood', 'stageNewDay?.('],
            [ev, 'renderTerminal', 'stageOpen?.(ev, type)'],
            [ev, 'triggerBossFight', "stageOpen?.(boss, 'boss')"],
            [ev, 'chooseOption', 'stagePick?.({ index })'],
            [ev, 'handleChainChoice', 'stageNode?.(nextId)'],
            [ev, 'handleChainChoice', 'stagePick?.({ result: nextId })'],
            [ev, 'resolveBossFail', 'stagePick?.({ fail: true })'],
            [ev, 'resolveTerminal', 'stageAnswer?.(opt)'],
            [ev, 'triggerEmail', "stageMail?.('arrive')"],
            [ev, 'resolveEmail', "stageMail?.(timeout ? 'expire' : 'answer')"],
            [ev, 'closeEmail', "stageMail?.('close')"],
            [ev, 'handleSideQuest', "stageOpen?.(ev, 'sidequest')"],
            [ev, 'handlePhoneChoice', 'stageNode?.(nextId)'],
            [ev, 'handlePhoneChoice', 'stagePick?.({ result: nextId })'],
            [ev, 'handlePhoneChoice', 'stageAnswer?.(res)'],
            [ev, 'leaveChat', "stageFollow?.('idle')"],
            [ui, 'updateUI', 'stageValues?.()'],
            [ui, 'updateUI', 'this.drunkBlur()'],
            [core, 'init', 'stageBoot?.('],
            [core, 'finishGame', 'stageEndDay?.('],
            [ui, '_setTerminal', 'stageFollow?.(extra?.mode)'],
            [ui, 'resetSettings', 'toggleStage(this.stageDefault(), false)'],
            [radio, 'radioSync', 'stageRadio?.('],
            [fav, 'showFavour', 'stageFavour?.(...(scene ?? [kind, id, '],
            [fav, 'openCupboard', "stageFavour?.('favour', 'markus', "],
            [fav, 'chooseWithEgon', "stageFavour?.('help', 'egon', "],
            [fav, 'voidResult', "stageFavour?.('help', 'elster', "],
            [fav, 'openBill', "stageFavour?.('bill', bill.who, "],
        ];
        const missing = WHERE.filter(([src, fn, call]) => !bodyOf(src, fn).includes(call)).map(([, fn, call]) => `${fn}: ${call}`);
        assert.deepEqual(missing, [], 'the stage is not told here');
        // A chat ends in two ways, and the terminal was idle behind it.
        assert.equal([bodyOf(ev, 'handlePhoneChoice'), bodyOf(ev, 'leaveChat')].join().split("stageFollow?.('idle')").length - 1, 2,
            'one way out of a chat leaves its scene standing');
        assert.match(srcOf('src/engine.js'), /onLanguageChange\(\(\) => \{[^}]*engine\.stageLanguage\(\)/, 'a language switch does not reach the stage');
    });

    await ok('A used item reaches the stage once no window stands over the terminal, and never the next day', async () => {
        fresh();
        state.time = 480;
        engine.triggerMorningMood();
        assert.equal(stageRun.day, true);
        const shown = engine.windowOverTerminal;
        let covered = true;
        engine.windowOverTerminal = () => covered;
        try {
            // the backpack stays open after a use: he would eat it behind the window
            state.inventory = [{ id: 'donut', used: false }];
            state.pendingItem = 'donut';
            engine.confirmUseItem();
            assert.deepEqual(steps('item'), [], 'the stage played the doughnut behind the backpack');
            assert.ok(stageRun.itemWait, 'nothing asks again once the window has gone');
            covered = false;
            engine.stageItemsOut();                    // what the timer does
            assert.deepEqual(steps('item'), [['item', 'donut']]);
            // one still waiting when the day ends is not eaten tomorrow
            covered = true;
            state.inventory = [{ id: 'chocolate', used: false }];
            state.pendingItem = 'chocolate';
            engine.confirmUseItem();
            engine.stageEndDay();
            covered = false;
            engine.stageItemsOut();
            assert.equal(steps('item').length, 1, 'yesterday\'s chocolate came today');
            // and the stage's sounds play only in the pixel look
            const sounds = srcOf('src/engine/engine_stage.js');
            assert.match(sounds, /mod\.onStageSound\?\.\(name => this\.stageSounded\(name\)\);/, 'nothing plays what the stage hands back');
        } finally { engine.windowOverTerminal = shown; clearTimeout(stageRun.itemWait); stageRun.itemWait = null; }
    });

    await ok('The thunder gives way to whoever speaks and to every window, and plays in the pixel look alone', () => {
        // Nobody clicked for it, so nothing the player reads or hears may be
        // talked over by it (stage/src/sim/storm.js says when it comes).
        const play = engine.playAudio, shown = engine.windowOverTerminal, was = { ...state, phone: { ...state.phone }, modal: { ...state.modal } };
        const played = [];
        let covered = false;
        const calm = () => Object.assign(state, { stageLive: true, stageWatching: null, narrating: false, fmStation: 'idle', isEmailOpen: false });
        try {
            engine.playAudio = (name, level = 1) => { played.push([name, level]); };
            engine.windowOverTerminal = () => covered;
            state.phone.open = false; state.modal.open = false;
            const heard = name => { played.length = 0; engine.stageSounded(name); return played.map(p => p.join()).join(); };
            calm();
            assert.equal(heard('thunder'), 'thunder,0.5', 'behind the terminal it is not half as loud');
            state.stageWatching = { auto: true };
            assert.equal(heard('thunder'), 'thunder,1');
            assert.equal(heard('bubble'), 'bubble,1');
            for (const [what, set, clear] of [
                ['the narrator', () => { state.narrating = true; }, calm],
                ['GlobalCorp FM', () => { state.fmStation = 'onair'; }, calm],
                ['a mail', () => { state.isEmailOpen = true; }, calm],
                ['the phone', () => { state.phone.open = true; }, () => { state.phone.open = false; }],
                ['a notice', () => { state.modal.open = true; }, () => { state.modal.open = false; }],
                ['a window', () => { covered = true; }, () => { covered = false; }]
            ]) {
                set();
                assert.equal(heard('thunder_strike'), '', `the thunder over ${what}`);
                assert.equal(heard('trickle'), '', `Hubert's water, seconds after the click, over ${what}`);
                assert.equal(heard('bubble'), 'bubble,1', `a poke is silent under ${what}`);
                clear();
            }
            state.stageLive = false;
            assert.equal(heard('thunder') + heard('bubble'), '', 'in the classic look');
        } finally {
            engine.playAudio = play; engine.windowOverTerminal = shown;
            Object.assign(state, { stageLive: was.stageLive, stageWatching: was.stageWatching, narrating: was.narrating, fmStation: was.fmStation, isEmailOpen: was.isEmailOpen });
            state.phone.open = was.phone.open; state.modal.open = was.modal.open;
        }
    });

    await ok('The bridge asks the stage only for what stage/src/embed.js exports', () => {
        // Two repositories' worth of code meet here; a rename on either side
        // would only show as a stage that never moves.
        // the room sound (8.0) listens to the stage through the same door
        const bridge = srcOf('src/engine/engine_stage.js') + srcOf('src/engine/engine_ambience.js') + srcOf('src/engine/engine_film.js');
        const embed = srcOf('stage/src/embed.js');
        assert.ok(/stageRun\.mod\?\.stageEars\?\.\(\)/.test(srcOf('src/engine/engine_ambience.js')), 'the room sound no longer asks the stage what it hears');
        const exported = new Set([...[...embed.matchAll(/^export (?:function|const|let) (\w+)/gm)].map(m => m[1]),
            ...[...embed.matchAll(/^export \{([^}]+)\} from/gm)].flatMap(m => m[1].split(',').map(n => n.trim()))]);
        const asked = new Set([...bridge.matchAll(/\bmod\??\.(\w+)/g)].map(m => m[1]).filter(n => n !== 'gameStage'));
        const missing = [...asked].filter(n => !exported.has(n));
        assert.deepEqual(missing, [], 'the bridge calls what the stage does not export');
        assert.ok(asked.size >= 5, 'the bridge reads no stage functions - the pattern above broke');
        // The facade's members, at its own depth: `name: ...` or a bare name.
        const from = embed.indexOf('export const gameStage = {');
        const facade = embed.slice(from, embed.indexOf('\n};', from)).split('\n').slice(1);
        const offered = new Set(facade.flatMap(l => /^  \w+:/.test(l) ? [l.match(/^  (\w+):/)[1]] : l.split(',').map(x => x.trim()).filter(Boolean)));
        const needed = new Set([...bridge.matchAll(/gameStage\.(\w+)/g)].map(m => m[1]));
        assert.deepEqual([...needed].filter(n => !offered.has(n)), [], 'the bridge asks gameStage for what it does not carry');
        assert.ok(needed.size >= 6);
    });

    await ok('Müller comes to work behind the boot lines, and clocks in with the morning screen', () => {
        fresh();
        state.time = 480;
        engine.stageNewDay();                          // the first day of a session has no boot lines
        assert.equal(steps('arrive').length, 1, 'the first morning begins without him coming in');
        engine.stageFollow('morning');
        assert.deepEqual(steps('clockIn').at(-1), ['clockIn', 480, state.lastMoodId ?? null]);
        // Nothing to catch up with, and he is on his way all the same: the
        // rest of it passes in the dark.
        engine.stageFollow('idle');
        assert.deepEqual(steps('leap').at(-1), ['leap', 0, null], 'the day began with Müller still in the lift');

        // A restart: the boot lines begin the new day, the morning screen
        // after them does not begin it again.
        told.length = 0;
        engine.stageFollow('boot');
        assert.equal(state.stageLive, true);
        assert.deepEqual([steps('startDay').length, steps('arrive').length], [1, 1]);
        state.lastMoodId = 'mood_aggro_1';
        engine.stageNewDay();
        state.time = 510;                              // he overslept (the mood `lazy`)
        engine.stageFollow('morning');
        assert.deepEqual([steps('startDay').length, steps('arrive').length], [1, 1], 'he came in twice');
        assert.deepEqual(steps('clockIn').at(-1), ['clockIn', 510, 'mood_aggro_1']);
        engine.stageFollow('idle');
        assert.deepEqual(steps('leap').at(-1), ['leap', 30, null]);
        // and a stage that is switched off brings nobody in
        state.stageEnabled = false; told.length = 0;
        engine.stageFollow('boot');
        assert.equal(steps('arrive').length, 0);
        state.stageEnabled = true;
    });

    await ok('The morning\'s text is drawn before he sets off, and the morning screen shows that one', () => {
        fresh();
        state.time = 480; state.morningMoodShown = false; state.lastMoodId = null; state.nextMoodId = null;
        const draw = engine.drawMood; let draws = 0;
        engine.drawMood = function (...a) { draws++; return draw.apply(this, a); };
        try {
            engine.stageFollow('boot');
            const told1 = steps('startDay').at(-1)[1].mood;
            assert.ok(DB.moods.some(m => m.id === told1), `the stage sets him off in the mood ${told1}`);
            engine.stageFollow('boot');                    // the boot lines drawn once more
            assert.equal(steps('startDay').at(-1)[1].mood, told1);
            state.morningMoodShown = true;
            engine.triggerMorningMood();
            assert.equal(state.lastMoodId, told1, 'he came in one mood and the screen tells of another');
            assert.deepEqual([draws, state.nextMoodId], [1, null], 'a second mood was taken out of the bag');
            // a mood asked for by name wins, and the tutorial has none at all
            state.nextMoodId = 'mood_lazy_1';
            engine.triggerMorningMood('snack');
            assert.match(state.lastMoodId, /^mood_snack_/);
            const lesson = engine.lesson;
            engine.lesson = { isActive: true };
            try { assert.equal(engine.comingMood(), null); } finally { engine.lesson = lesson; }
        } finally { engine.drawMood = draw; state.morningMoodShown = false; state.time = 480; }
    });

    await ok('The house stands behind the start screen, and goes when the day begins', () => {
        fresh();
        state.morningMoodShown = false;
        engine.stageSync(); engine.stageSync();
        assert.equal(steps('front').length, 1, 'the house was built anew, or not at all');
        // the tree and the snow are the month's
        assert.equal(steps('front')[0][1], new Date().getMonth() + 1, 'the start screen does not know the month');
        assert.deepEqual(steps('play').at(-1), ['play', true], 'it stands there without moving');
        assert.equal(stageRun.day, false, 'the start screen counts as a day');
        state.time = 480;
        engine.stageNewDay();
        assert.deepEqual([stageRun.front, stageRun.day], [false, true]);
        engine.stageSync();
        assert.equal(steps('front').length, 1, 'the start screen\'s house came back over the day');
    });

    await ok('While the house is loading, the interface is in the look index.html began with', () => {
        // The components stood there in the classic look until the stage had
        // come: with the start screen held back, its four buttons were the
        // first thing a reload showed.
        const { getElementById, body } = globalThis.document;
        const marks = new Set();
        const loading = () => { fresh(); state.stageLive = false; stageRun.mod = null; stageRun.loading = Promise.resolve(); engine.stageSync(); return state.stageLive; };
        globalThis.document.getElementById = (id) => (id === 'stage-canvas' ? {} : getElementById.call(globalThis.document, id));
        globalThis.document.body = { ...body, classList: { ...body?.classList, contains: (c) => marks.has(c), toggle() {}, add() {}, remove() {} } };
        try {
            assert.equal(loading(), false, 'switched on in the middle of the classic look, the buttons go before the house is there');
            marks.add('stage-live');
            assert.equal(loading(), true, 'the classic buttons stand there until the house has loaded');
        } finally { globalThis.document.getElementById = getElementById; globalThis.document.body = body; fresh(); }
    });

    await ok('A name from the stage is in the language on the screen, not in the one before', async () => {
        // The language rune moves first and the listeners are called after it,
        // so the watching bar drew itself anew with the stage still in English.
        fresh();
        let spoken = null;
        stageRun.mod = { ...recording, stageLanguage: (l) => { spoken = l; }, stageWord: (key) => `${spoken}:${key}` };
        const before = language();
        try {
            for (const l of ['de', 'en', 'de']) { await useLanguage(l); assert.equal(engine.stageName('room.it'), `${l}:room.it`); }
        } finally { await useLanguage(before); fresh(); }
    });

    await ok('No errand is a chat when the one before it was one', async () => {
        // A third of the errands are chats; drawn freely they came two and
        // three in a row. Without anything else left there is a chat all the same.
        await ensure('sidequests');
        const { notTwoChats } = await import('../src/engine/chat.js');
        const chats = DB.sidequests.filter(e => e.kind === 'phone' && !e.reqStory).slice(0, 12);
        const walks = DB.sidequests.filter(e => e.kind !== 'phone' && e.opts && !e.reqStory && !e.hours).slice(0, 3);
        assert.deepEqual(notTwoChats([...chats, ...walks], true), walks);
        assert.deepEqual(notTwoChats([...chats, ...walks], false), [...chats, ...walks]);
        assert.deepEqual(notTwoChats(chats, true), chats, 'nothing but chats left, and no errand at all');
        const rest = DB.sidequests.splice(0, DB.sidequests.length, ...chats, ...walks);
        try {
            for (let i = 0; i < 40; i++) {
                fresh();
                Object.assign(state, { time: 600, usedIDs: new Set(), chatLast: true, activeEvent: false, currentPhoneEvent: null });
                engine.handleSideQuest();
                assert.equal(state.currentPhoneEvent, null, 'a chat right after a chat');
                assert.equal(state.chatLast, false, 'the errand did not note that it was no chat');
            }
            fresh();
            Object.assign(state, { usedIDs: new Set(walks.map(e => e.id)), chatLast: false, activeEvent: false });
            engine.handleSideQuest();
            assert.equal(state.chatLast, true, 'the chat did not note that it was one');
        } finally {
            DB.sidequests.splice(0, DB.sidequests.length, ...rest);
            Object.assign(state, { activeEvent: false, currentPhoneEvent: null, chatLast: false });
        }
    });

    await ok('A chat in the phone is a scene too, and is over with the chat', async () => {
        await ensure('sidequests');
        fresh();
        state.time = 480;
        engine.stageNewDay();
        const ev = DB.sidequests.find(e => e.kind === 'phone' && e.char && engine.storyGateOpen(e));
        const rest = DB.sidequests.splice(0, DB.sidequests.length, ev);
        try { engine.handleSideQuest(); } finally { DB.sidequests.splice(0, 1, ...rest); }
        assert.deepEqual(steps('event').at(-1)?.slice(1, 3), ['open', ev.id], 'the stage does not know who is writing');
        // A mail answered meanwhile closes over an idle terminal: a leap here
        // takes the camera off Müller and his phone, with the chat still open.
        state.terminal.mode = 'idle';
        state.email = { id: 'probe_mail' };
        state.time += 2;
        const before = steps('leap').length;
        engine.stageMail('close');
        state.email = null;
        assert.equal(steps('leap').length, before, 'the mail took the camera out of the chat');
        // Over at the player's word; the terminal was idle behind it all along, so
        // nothing else would tell the stage. The mail's minutes come with it.
        state.time += 10;
        engine.stageFollow('idle');
        assert.deepEqual(steps('leap').at(-1), ['leap', 12, ev.id]);
        state.activeEvent = false;
    });

    await ok('Whoever is followed has a line for every door they can be behind', () => {
        const embed = srcOf('stage/src/embed.js'), view = srcOf('src/components/stage/StageWatch.svelte');
        const from = embed.indexOf('function stageHidden(');
        const hidden = embed.slice(from, embed.indexOf('\n}', from));
        const said = new Set([...hidden.matchAll(/how: (?:\w+ \? )?'(\w+)'(?: : '(\w+)')?/g)].flatMap(m => [m[1], m[2]]).filter(Boolean));
        const lines = new Set([...view.match(/const HIDDEN = \{([^}]*)\}/)[1].matchAll(/(\w+): '/g)].map(m => m[1]));
        assert.deepEqual([...said].sort(), [...lines].sort(), 'the bar has no words for where they are');
        assert.ok(said.size >= 4, `only ${[...said]} - the pattern above broke`);
    });

    await ok('In the pixel look a number rises at its own bar', () => {
        // Hung on the page and placed with the classic look's numbers, they
        // stood far off the bars (the play test of 15.12.2026).
        fresh();
        const real = globalThis.document.createElement, realById = globalThis.document.getElementById;
        const hung = [];
        // the bench's engine carries a stub for it
        const rise = (id, v) => ui.showFloatingText.call({ state, showFloatingSign: ui.showFloatingSign }, id, v);
        const box = { querySelectorAll: () => hung, appendChild: (n) => hung.push(n) };
        const stat = { parentElement: box, offsetLeft: 120, offsetWidth: 80 };
        const bar = { id: 'val-al', closest: (q) => (q === '.px-stat' ? stat : null), getBoundingClientRect: () => ({ left: 0, top: 0, width: 0 }) };
        globalThis.document.createElement = () => ({ dataset: {}, style: { setProperty(k, v) { this[k] = v; } }, remove() {} });
        globalThis.document.getElementById = (id) => (id === 'val-al' ? bar : realById.call(globalThis.document, id));
        state.stageLive = true;
        try {
            rise('val-al', 12);
            rise('val-al', -3);
            assert.deepEqual(hung.map(n => [n.className, n.textContent, n.style.left, n.style['--px-below']]),
                [['px-float', '+12', '160px', 0], ['px-float', '-3', '160px', 1]]);
            state.blindStats = true;
            rise('val-al', 5);
            assert.equal(hung.at(-1).textContent, '?', 'a blind run tells the number in the pixel look');
        } finally {
            state.blindStats = false; state.stageLive = false;
            globalThis.document.createElement = real; globalThis.document.getElementById = realById;
        }
    });

    await ok('The stage knows how Müller is doing', () => {
        fresh();
        state.time = 480;
        engine.stageNewDay();
        Object.assign(state, { fl: 12, al: 88, cr: 40, tickets: 7 });
        state.archive.doors = ['board'];
        state.inventory = [{ id: 'mixtape' }];
        const rep0 = state.reputation;
        state.reputation = { 'Kevin': 30, 'Dr. Wichtig': -45 };
        engine.stageValues();
        assert.deepEqual(steps('values').at(-1)[1], { l: 12, a: 88, b: 40, tickets: 7, time: 480, hideTickets: false, drunk: 0, shake: true,
            found: { board: true, intranet: false }, items: ['mixtape'], rep: { 'Kevin': 30, 'Dr. Wichtig': -45 }, favours: { golf: 0, along: null, chair: 0, dots: 0 } });
        state.archive.doors = ['intranet']; state.inventory = []; state.blindTickets = true;
        engine.stageValues();
        state.blindTickets = false;
        assert.equal(steps('values').at(-1)[1].hideTickets, true, 'the board in the IT room tells what the setting hides');
        assert.deepEqual(steps('values').at(-1)[1].found, { board: false, intranet: true });
        assert.deepEqual(steps('values').at(-1)[1].items, []);
        // The clocks in the house show the header's minute (the play test of
        // 15.12.2026: the one in the kitchen had stopped before the event).
        state.time = 547;
        engine.stageValues();
        assert.equal(steps('values').at(-1)[1].time, 547, 'the clocks on the stage stand still');
        // which of the items stand at the desk the stage decides by id
        // (stage/src/art/trophies.js, held by stage/tools/bench/desk.test.mjs)
        state.reputation = rep0;
    });

    await ok('Drunk is a blur in the classic look and the picture in the pixel look', () => {
        // The pixel look keeps the words sharp - the narrator reads them -
        // and sways the picture instead (stage/src/render/drunk.js, held by
        // stage/tools/bench/drunk.test.mjs; the operator, 17.12.2026).
        fresh();
        state.time = 480;
        engine.stageNewDay();
        const realById = globalThis.document.getElementById;
        const els = Object.fromEntries(['terminal', 'smartphone', 'email-modal'].map(id => [id, { style: {} }]));
        globalThis.document.getElementById = (id) => els[id] ?? realById.call(globalThis.document, id);
        const filters = () => Object.values(els).map(e => e.style.filter);
        const blurred = ['blur(3px)', 'blur(3px)', 'blur(3px)'], sharp = ['none', 'none', 'none'];
        const last = () => steps('values').at(-1)[1];
        try {
            state.drunkEndTime = state.time + 60;
            engine.stageShow(false);
            engine.drunkBlur();
            assert.deepEqual(filters(), blurred, 'the classic look stays sober');
            engine.stageShow(true);
            assert.deepEqual(filters(), sharp, 'the pixel look blurs the words the narrator reads');
            engine.stageShow(false);
            assert.deepEqual(filters(), blurred, 'back in the classic look, the words are sharp until the next answer');
            // the stage hears how drunk, fading over the hour after
            engine.stageValues();
            assert.equal(last().drunk, 1);
            state.time += 30; engine.stageValues();
            assert.equal(last().drunk, 0.5, 'it does not wear off');
            state.drunkEndTime = state.time + 95; engine.stageValues();
            assert.equal(last().drunk, 1, 'drunker than drunk');
            state.time = state.drunkEndTime + 1; engine.stageValues();
            assert.equal(last().drunk, 0, 'drunk on the next morning');
            // the screen shake setting holds the picture still, at once
            const told0 = steps('values').length;
            engine.toggleShake(false);
            assert.equal(steps('values').length, told0 + 1, 'switching the shake off does not reach the stage');
            assert.equal(last().shake, false);
            engine.toggleShake(true);
            assert.equal(last().shake, true);
        } finally {
            state.drunkEndTime = 0; state.stageLive = false;
            globalThis.document.getElementById = realById;
        }
    });

    await ok('The stage hears which spot is on air, by id', async () => {
        await ensure('radio');
        fresh();
        state.time = 480;
        engine.stageNewDay();
        const i = DB.radio.findIndex(s => s.id === 'fm_notice_cake');
        assert.ok(i >= 0, 'the spot the stage puts a cake out for (stage/src/sim/noticing.js ON_AIR)');
        const was = engine.radioIndex;
        try {
            engine.radioIndex = i; state.fmStation = 'onair';
            engine.stageRadio();
            assert.deepEqual(steps('radio').at(-1), ['radio', true, 'fm_notice_cake']);
            engine.radioIndex = null; state.fmStation = 'idle';
            engine.stageRadio();
            assert.deepEqual(steps('radio').at(-1), ['radio', false, null]);
        } finally { engine.radioIndex = was; }
    });

    await ok('Looking around: only between two scenes, and the work waits meanwhile', async () => {
        fresh();
        state.time = 480;
        engine.stageNewDay();
        state.terminal = { mode: 'idle' };
        state.activeEvent = true;
        engine.stageWatch({ who: 'kevin' });
        assert.equal(state.stageWatching, null, 'the player left an open event standing');
        state.activeEvent = false;
        engine.stageWatch({ who: 'kevin' });
        assert.deepEqual(state.stageWatching, { who: 'kevin' });
        assert.deepEqual(steps('watch').at(-1), ['watch', { who: 'kevin' }]);

        // A mail waits for the player to come back, as for any window.
        clearTimeout(state.emailDelayTimer);
        await engine.triggerEmail('mail_cake_1');
        assert.equal(state.isEmailOpen, false, 'a mail dropped onto somebody who is looking around');
        assert.ok(state.emailDelayTimer, 'the mail was lost instead of waiting');
        clearTimeout(state.emailDelayTimer); state.emailDelayTimer = null;

        engine.stageWatch(null);
        assert.equal(state.stageWatching, null);
        assert.deepEqual(steps('watch').at(-1), ['watch', null]);

        // The keys: the four actions are off the screen meanwhile, and Escape
        // comes back before it opens the menu.
        const shell = srcOf('src/engine.js');
        assert.match(shell, /!engine\.windowOverTerminal\(\) && !engine\.state\.stageWatching\)/, 'Q/W/E/R start an event behind the watching');
        const esc = shell.indexOf('engine.stageWatch(null)'), menu = shell.indexOf("else if (isVisible('settings-modal'))");
        assert.ok(esc > 0 && menu > esc, 'Escape opens the menu over the watching');
    });

    await ok('The pixel look is on only where it fits, and a scene survives the change', () => {
        fresh();
        state.time = 480;
        engine.stageNewDay();
        assert.equal(state.stageLive, true);
        const phoneLayout = engine.phoneLayout, lesson = engine.lesson;
        const ev = DB.coffee.find(e => e.opts?.length);
        state.activeEvent = true; state.currentEventId = ev.id; state.currentEventType = 'coffee';
        engine.stageOpen(ev, 'coffee');
        engine.phoneLayout = () => true;
        engine.stageSync();
        assert.equal(state.stageLive, false, 'a narrow window kept the pixel look');
        engine.phoneLayout = phoneLayout;
        state.morningMoodShown = true;
        told.length = 0;
        engine.stageSync();
        assert.equal(state.stageLive, true);
        assert.deepEqual(steps('event').at(-1)?.slice(1, 3), ['open', ev.id], 'back in the middle of an event, the stage shows an empty floor');
        state.activeEvent = false; state.currentEventId = null; state.morningMoodShown = false;
        engine.lesson = lesson;
    });

    await ok('Switched over its result, an event is shown as it was answered', () => {
        fresh();
        const ev = DB.coffee.find(e => e.opts?.length > 1);
        state.time = 600; state.morningMoodShown = true;
        state.activeEvent = true; state.currentEventId = ev.id; state.currentEventType = 'coffee';
        // answered in the classic look, the stage asleep
        state.stageEnabled = false; engine.stageSync();
        engine.stageOpen(ev, 'coffee');
        engine.stagePick({ index: 1 }); engine.resolveTerminal(ev.opts[1], 'coffee');
        assert.equal(steps('event').length, 0);
        state.stageEnabled = true; engine.stageSync();
        assert.deepEqual(steps('event').map(c => c.slice(1, 3)), [['open', ev.id], ['answer', ev.id]], 'the result stands over a scene nobody has answered');
        assert.equal(steps('event').at(-1)[3].index, 1);
        // and off and on again
        told.length = 0; state.stageEnabled = false; engine.stageSync(); state.stageEnabled = true; engine.stageSync();
        assert.deepEqual(steps('event').map(c => c[1]), ['open', 'answer']);
        // the next event has not been answered
        told.length = 0; state.stageEnabled = false; engine.stageSync();
        const next = DB.coffee.find(e => e.opts?.length && e.id !== ev.id);
        state.currentEventId = next.id; engine.stageOpen(next, 'coffee');
        state.stageEnabled = true; engine.stageSync();
        assert.deepEqual(steps('event').map(c => c.slice(1, 3)), [['open', next.id]]);
        state.activeEvent = false; state.currentEventId = null; state.morningMoodShown = false;
    });

    await ok('The tutorial runs in the pixel look, in a day that starts where it stands', () => {
        const lesson = engine.lesson, phoneLayout = engine.phoneLayout;
        fresh();
        state.stageLive = false;
        let relooks = 0;
        engine.lesson = { isActive: true, relook: () => relooks++ };
        // What tutorial.run() leaves behind before it asks for the stage: no
        // morning, no boot lines, eight o'clock.
        state.time = 480; state.morningMoodShown = true; state.terminal = { mode: 'idle' };
        engine.stageSync();
        assert.equal(state.stageLive, true, 'the tutorial falls back to the classic look');
        // At eight he would only be on his way in, and his floor dark.
        assert.ok(steps('seat').length === 1 && told.indexOf(steps('seat')[0]) < told.indexOf(steps('jump')[0]), 'the lesson begins on a dark floor with nobody at the desk');
        assert.equal(relooks, 1);
        engine.stageSync();
        assert.equal(relooks, 1, 'a look that did not change is pointed at anew');
        engine.stageWatch({ who: 'kevin' });
        assert.equal(state.stageWatching, null, 'the player can walk out of the lesson');
        // A narrowed window mid-lesson, and back: the pointer follows both ways.
        engine.phoneLayout = () => true; engine.stageSync();
        assert.deepEqual([state.stageLive, relooks], [false, 2]);
        engine.phoneLayout = phoneLayout; engine.stageSync();
        assert.deepEqual([state.stageLive, relooks], [true, 3]);
        engine.lesson = lesson;
        // Later in the day he has long been at work.
        fresh(); state.time = 600; state.morningMoodShown = true;
        engine.stageSync();
        assert.equal(steps('seat').length, 0, 'a day picked up at ten has him come in again');
        state.morningMoodShown = false;

        // Its four buttons are the stage's signs, and locked by the same two
        // fields of the state as the classic bar.
        const signs = srcOf('src/components/stage/StageSigns.svelte');
        assert.match(signs, /const lesson = \$derived\(game\.tutorialStep !== null\)/);
        assert.match(signs, /disabled=\{lesson && thing\.id !== game\.tutorialUnlocked\}/, 'the tutorial leaves every button open');
        assert.match(signs, /\{#if !lesson\}\s*<button type="button" id="px-watch"/, 'the lesson offers to look around');
    });

    await ok('The tutorial waits for a button the stage has not hung up yet', () => {
        // After an answer the picture cuts and rides home, and only then are
        // there signs: a step that looked once pointed at nothing.
        const src = srcOf('src/tutorial.js');
        const clock = []; let there = null, shown = [];
        const scope = {
            engine: { state: { tutorialUnlocked: null, activeEvent: false } },
            document: { getElementById: () => there },
            setTimeout: (f) => clock.push(f), clearTimeout: () => { clock.length = 0; },
            tick: () => ({ then: (f) => f() }),
        };
        const made = new Function(...Object.keys(scope), `return {${['highlightAction', 'pointAt', 'relook'].map(n => bodyOf(src, n)).join('\n')}
};`)(...Object.values(scope));
        const tut = Object.assign(made, { isActive: true, step: 5, modalOpen: () => false, showPointer: (el) => shown.push(el), applied: 0, applyStepLogic() { this.applied++; } });
        tut.highlightAction('btn-coffee', 'a', 'b');
        for (let i = 0; i < 5; i++) clock.shift()?.();
        assert.equal(shown.length, 0);
        assert.equal(clock.length, 1, 'it stopped looking');
        there = { id: 'btn-coffee' };
        clock.shift()();
        assert.deepEqual([shown.length, clock.length], [1, 0], 'the button came and nobody pointed at it');
        // The step after it begins while the last one still looks: only one does.
        there = null; tut.highlightAction('btn-coffee', 'a', 'b'); tut.highlightAction('btn-server', 'a', 'b');
        assert.equal(clock.length, 1);
        scope.engine.state.tutorialUnlocked = null; clock.shift()();
        assert.equal(clock.length, 0, 'it looks for a button no step wants any more');
        // Another look under it: the step is set up anew, but not over a scene.
        tut.relook(); assert.equal(tut.applied, 1);
        scope.engine.state.activeEvent = true; tut.relook();
        assert.equal(tut.applied, 1, 'the bubble came up over an open event');
    });

    await ok('A player who never touched the switch gets the pixel look', () => {
        fresh(); store.delete(KEYS.stage);
        state.stageEnabled = engine.stageDefault();
        assert.equal(state.stageEnabled, true);
        state.morningMoodShown = true; engine.stageSync();
        assert.equal(state.stageLive, true);
        state.morningMoodShown = false;
    });

    await ok('The pixel look answers to the same keys and the same names', () => {
        const part = (f) => srcOf(`src/components/stage/${f}.svelte`);
        // What the keyboard looks for (src/engine.js), and the numbers that
        // float off the bars (engine_ui.showFloatingText).
        assert.match(part('StageEvent'), /<button data-option /, 'the number keys find no answers');
        for (const f of ['StageResult', 'StageMorning']) assert.match(part(f), /<button data-continue /, `${f}: the confirm key finds no button`);
        for (const f of ['StageRadio', 'StageSigns']) assert.match(part(f), /data-fm-station/, `${f}: Space would press the terminal past the radio`);
        assert.match(part('StageHud'), /id="val-\{bar\.id\}"/);
        for (const id of ['fl', 'al', 'cr']) assert.ok(part('StageHud').includes(`id: '${id}'`), `no bar ${id}`);
        const bar = srcOf('src/components/ActionBar.svelte');
        for (const [, id] of bar.matchAll(/id: '(btn-\w+)'/g)) assert.ok(part('StageSigns').includes(`'${id}'`), `the pixel look has no ${id}`);

        // Where the signs hang and whom one can go along with, by the names
        // the stage uses: an unknown one is a button without a place.
        const embed = srcOf('stage/src/embed.js');
        const things = embed.slice(embed.indexOf('export const STAGE_THINGS'), embed.indexOf('\n};', embed.indexOf('export const STAGE_THINGS')));
        const places = new Set([...things.matchAll(/^  (\w+):/gm)].map(m => m[1]));
        const asked = [...part('StageSigns').matchAll(/\bat: '(\w+)'/g)].map(m => m[1]);
        assert.equal(asked.length, 7);
        assert.deepEqual(asked.filter(a => !places.has(a)), []);
        const people = part('StageWatch').match(/const PEOPLE = \[([^\]]+)\]/)[1].match(/\w+/g);
        const words = ['de', 'en'].map(l => srcOf(`stage/src/text/${l}.js`));
        for (const who of people) {
            assert.ok(existsSync(new URL(`../public/assets/img/chars/${who}.webp`, import.meta.url)), `no portrait of ${who}`);
            assert.ok(words.every(w => w.includes(`'label.${who}'`)), `the stage has no name for ${who} in one of the languages`);
        }
    });

    await ok('Every window wears the pixel frame, or is a thing of its own', () => {
        // The skin hangs on .neon-box inside a dialog; a window without it
        // would stand there in the classic look.
        const page = srcOf('index.html').replace(/<!--[\s\S]*?-->/g, '');
        const bare = [...page.matchAll(/<div id="([\w-]+)" role="dialog"[^>]*>([\s\S]*?)(?=<div id="[\w-]+" role="dialog"|$)/g)]
            .filter(([, , inside]) => !/^\s*<div class="neon-box /.test(inside)).map(m => m[1]);
        // the notice is skinned by its id, the mail draws its own (StageMail),
        // the notebook and the noticeboard are paper and cork, and the
        // colleagues hang on a board with a drawing for each look (TeamView),
        // as the archive's rack and sheets have (ArchiveView) and the backpack
        // with the sheet beside it (InventoryView); the diary is a book (DiaryBook),
        // the excuses are a box of cards (ExcuseView), the development talk the boss's desk (TalkView)
        assert.deepEqual(bare.sort(), ['archive-modal', 'board-modal', 'diary-modal', 'email-modal', 'excuse-modal', 'folder-modal', 'inventory-modal', 'item-confirm-modal', 'knowledge-modal', 'modal-overlay', 'talk-modal', 'team-modal']);
        assert.match(srcOf('src/components/talk/TalkView.svelte'), /game\.stageLive \? 'talk-px' : 'talk-classic'/);
        assert.match(srcOf('src/components/diary/DiaryBook.svelte'), /game\.stageLive \? 'diary-px' : 'diary-classic'/);
        assert.match(srcOf('src/components/ExcuseView.svelte'), /state\.stageLive \? 'box-px' : 'box-classic'/);
        assert.match(srcOf('src/components/TeamView.svelte'), /game\.stageLive \? 'team-px' : 'team-classic'/);
        assert.match(srcOf('src/components/ArchiveView.svelte'), /game\.stageLive \? 'archive-px' : 'archive-classic'/);
        assert.match(srcOf('src/components/InventoryView.svelte'), /game\.stageLive \? 'bag-px' : 'bag-classic'/);
        for (const [file, name] of [['Sheet', 'sheet'], ['archive/TimeCard', 'card']]) assert.match(srcOf(`src/components/${file}.svelte`), new RegExp(`stageLive \\? '${name}-px' : '${name}-classic'`));
        assert.match(srcOf('src/components/BoardView.svelte'), /game\.stageLive \? 'wall-px' : 'wall-classic'/);
        const css = srcOf('src/stage.css');
        // the notebook, the chronicle, the machine and the browser keep their
        // markup and are dressed by class: a name changed on one side leaves
        // that part standing in the classic look, at 0 errors
        for (const [file, names] of [['KnowledgeView', ['notebook-cover', 'notebook-flag', 'notebook-card', 'notebook-left', 'notebook-right', 'notebook-squared', 'notebook-margin', 'notebook-lines']],
            ['LoreView', ['book', 'book-head', 'book-year', 'book-pages', 'book-quote', 'book-foot']],
            ['VendingView', ['slot', 'no', 'label', 'glass', 'tape', 'printout', 'leaf', 'choice']],
            ['intranet/IntranetView', ['browser']]]) {
            const part = srcOf(`src/components/${file}.svelte`) + page;   // the notebook's cover stands in the page
            for (const name of names) {
                assert.match(part, new RegExp(`class=(?:"|\\{\\[')(?:[^"']*\\s)?${name}(?=[\\s"'])`), `${file} has no .${name}`);
                assert.match(css, new RegExp(`body\\.stage-live [^{]*\\.${name}(?![\\w-])[^{]*\\{`), `the pixel look says nothing about .${name}`);
            }
        }
        // the writing sits on the ruling in both looks: one pitch, twice
        const pitch = (sheet) => sheet.match(/\.notebook-lines \{[\s\S]*?([\d.]+rem)\)*;?\s*\}/)?.[1];
        assert.equal(pitch(css), pitch(srcOf('src/app.css')), 'the ruling has another pitch in the pixel look');
        assert.match(css, /\[role="dialog"\] \.neon-box, #modal-overlay > \.notice/);
        // the two that stand on that overlay: a notice is a plain window and
        // dressed there, the end of a day is a card and brings both looks along
        assert.match(srcOf('src/components/EndModal.svelte'), /id="modal-content"\s+class="notice /);
        const end = srcOf('src/components/EndScreen.svelte');
        assert.match(end, /id="modal-content" class=\{\['end', game\.stageLive \? 'end-px' : 'end-classic'/);
        for (const file of ['DayReport', 'WeekBalance', 'NightCarry', 'EndFriends', 'EndMarks', 'PartyReport', 'DayLog']) assert.match(srcOf(`src/components/${file}.svelte`), /px: game\.stageLive/, `${file} looks the same in both`);
        // a class of its own: the chronicle's .book is dressed by the sheet and
        // framed the page in leather
        const dressed = new Set([...css.matchAll(/body\.stage-live \.([a-z][\w-]*)/g)].map(m => m[1]));
        const own = [...end.matchAll(/class="([a-z][\w -]*)"|class=\{\['([a-z][\w-]*)'/g)].flatMap(m => (m[1] ?? m[2]).split(' '));
        assert.ok(own.length > 10, 'the end screen has hardly a class left, so this looks past it');
        assert.deepEqual(own.filter(c => dressed.has(c)), [], 'a class of the end screen is dressed as something else');
        // an achievement hangs on the card where page and card stand side by
        // side, and from the same width on as they do
        const side = end.match(/@media \(min-width: (\d+)px\) \{\s*:global\(body\):has\(\.end:not\(\.away\)\) :global\(#achievement-container\) \{([^}]*)\}/);
        assert.ok(side, 'an achievement lies over the page somebody is reading');
        assert.ok(end.includes(`@media (max-width: ${side[1] - 1}px)`), 'card and page part at another width');
        for (const edge of ['top: auto', 'right: auto', 'left: ', 'bottom: ']) assert.ok(side[2].includes(edge), `${edge} is missing: the pixel look hangs them at the top right`);
    });

    await ok('The mail in the pixel look: the same marks, and the right faces', () => {
        const part = srcOf('src/components/stage/StageMail.svelte');
        // the number keys look into #email-actions; a continue button in there
        // would be an answer, and without its mark the confirm key finds none
        const [answered, open] = part.slice(part.indexOf('{#if outcome}')).split('{:else}\n    <div id="email-actions"');
        assert.ok(open, 'the replies have lost their id');
        assert.match(answered, /<button[^>]*\bdata-continue\b/);
        assert.doesNotMatch(open, /data-continue/);
        assert.match(open, /<button/);
        // whose face goes with which address: by ids that are in the data
        // worked out once, and both looks of the letter show it
        const letter = srcOf('src/components/EmailView.svelte');
        for (const [name, src] of [['classic', letter], ['pixel', part]]) assert.match(src, /\{#if face\}<img src="assets\/img\/chars\/\{face\}\.webp"[^>]*>\{:else\}\{initial\}\{\/if\}/, `no face in the ${name} letter`);
        assert.match(letter, /<StageMail [^>]*\{face\}/, 'the pixel look is not handed the face');
        const faces = Object.fromEntries([...letter.match(/const FACES = \{([^}]+)\}/)[1].matchAll(/(\w+): '(\w+)'/g)].map(m => [m[1], m[2]]));
        const senders = new Set(DB.emails.map(e => e.senderId));
        assert.deepEqual(Object.keys(faces).filter(id => !senders.has(id)), [], 'no mail comes from these');
        // the stage sends the same colleague to the keyboard
        const cast = srcOf('stage/src/sim/senders.js');
        for (const [, id, who] of cast.matchAll(/^  (\w+): \{ cast: '(\w+)' \}/gm)) assert.equal(faces[id], who, `${id} has another face in the letter`);
    });

    await ok('The signs fold down to their keys after the first action, and the headline has its line to itself', () => {
        fresh();
        state.time = 480;
        engine.stageNewDay();
        assert.equal(state.stageNames, true, 'the day begins with four letters nobody has explained');
        engine.stageOpen({ id: 'cof_note' }, 'coffee');
        assert.equal(state.stageNames, false);
        const signs = srcOf('src/components/stage/StageSigns.svelte');
        assert.match(signs, /'px-folded': [^}]*!\(lesson \? thing\.id === game\.tutorialUnlocked : game\.stageNames\) \}/);
        // folded, the name is gone from the picture but not from the button
        assert.match(signs, /aria-label=\{thing\.news \? .+ : t\(thing\.label\)\}/);
        // "reprimanded" and "valve used" stand in the headline's own row: hung
        // on the bars, they lay over it
        assert.doesNotMatch(srcOf('src/components/stage/StageHud.svelte'), /px-mark/);
        assert.equal(srcOf('src/components/TerminalHeader.svelte').split('px-sign px-mark').length, 3);
        assert.match(srcOf('src/stage.css'), /\.px-mark \{ flex: none;(?![^}]*position)/);
    });

    await ok('The pixel look\'s stylesheet touches nothing of the classic one', () => {
        // It stands outside every layer, so a rule without the mark would
        // outrank the classic look's utilities on every page.
        const css = srcOf('src/stage.css').replace(/\/\*[\s\S]*?\*\//g, '');
        const OWN = /^(?:html(?:\.[\w-]+|:is\([^)]*\)) )?(?:body\.stage-|\.px-|#px-|#stage-|\.stage-)/;
        const stray = [];
        // split on commas outside brackets, however deep: `:is(.a, .b:not(.c), .d)` is one selector
        const split = (list) => {
            const out = ['']; let deep = 0;
            for (const ch of list) { deep += (ch === '(') - (ch === ')'); if (ch === ',' && !deep) out.push(''); else out[out.length - 1] += ch; }
            return out.map(x => x.trim()).filter(Boolean);
        };
        for (const [, head] of css.matchAll(/([^{}]+)\{/g)) {
            const sel = head.trim();
            if (sel.startsWith('@') || /^[\d.]+%(?:, [\d.]+%)*$/.test(sel)) continue;
            for (const one of split(sel)) if (!OWN.test(one)) stray.push(one);
        }
        assert.deepEqual(stray, [], 'these reach the classic look');
        // and the containers it takes apart are there, by the ids it knows
        const page = srcOf('index.html') + srcOf('src/components/TutorialPointer.svelte');
        const wanted = new Set([...css.matchAll(/body\.stage-live #([\w-]+)/g)].map(m => m[1]));
        const drawn = ['app-actions', 'phone-notification', 'px-watch', 'inv-badge', 'news-fade'];
        const gone = [...wanted].filter(id => !drawn.includes(id) && !page.includes(`id="${id}"`));
        assert.deepEqual(gone, [], 'neither index.html nor the tutorial\'s bubble has these');
        assert.ok(wanted.size > 10);
    });

    await ok('Whoever played before the pixel look is asked about it once, and nobody else', () => {
        const phoneLayout = engine.phoneLayout;
        const asked = (career, { chosen = null, narrow = false, met = false } = {}) => {
            fresh();
            state.archive = Object.assign(freshArchive(), { lookMet: met });
            Object.assign(state.archive.stats, career);
            if (chosen === null) store.delete(KEYS.stage); else store.set(KEYS.stage, chosen);
            engine.phoneLayout = () => narrow;
            let went = 0;
            const shown = engine.offerLook(() => went++);
            assert.equal(calls.overlays.includes('look-modal'), shown, 'what it says and what it shows differ');
            return { shown, met: state.archive.lookMet, went: () => went };
        };
        try {
            // a day or a week behind them, no choice made: asked, and nothing decided yet
            for (const career of [{ daysStarted: 3 }, { weeksStarted: 1 }]) {
                const q = asked(career);
                assert.deepEqual([q.shown, q.met, q.went()], [true, false, 0], JSON.stringify(career));
            }
            // the answer is kept, and what was pressed goes on, once
            for (const [look, kept] of [['classic', 'false'], ['pixel', 'true']]) {
                const q = asked({ daysStarted: 3 });
                engine.chooseLook(look);
                assert.equal(store.get(KEYS.stage), kept, `${look} was not kept`);
                assert.deepEqual([state.archive.lookMet, q.went()], [true, 1]);
                assert.equal(engine.offerLook(() => {}), false, 'asked a second time');
                engine.chooseLook(look);
                assert.equal(q.went(), 1, 'a second click started a second time');
            }
            // a first day ever, or a choice already made: not asked, and never again
            for (const q of [asked({}), asked({ daysStarted: 3 }, { chosen: 'false' }), asked({ daysStarted: 3 }, { met: true })])
                assert.deepEqual([q.shown, q.met], [false, true]);
            // a narrow window has no look to offer: not now, but the next time
            const phone = asked({ daysStarted: 3 }, { narrow: true });
            assert.deepEqual([phone.shown, phone.met], [false, false]);
        } finally { engine.phoneLayout = phoneLayout; store.delete(KEYS.stage); fresh(); }

        // It stands in front of both buttons, and before the question about an
        // interrupted run, which would otherwise open in the other look.
        for (const [file, name] of [['engine_core', 'start'], ['engine_week', 'startWeekSelect']])
            assert.match(bodyOf(srcOf(`src/engine/${file}.js`), name), new RegExp(`offerLook\\?\\.\\(\\(\\) => this\\.${name}\\(\\)\\)\\) return;[\\s\\S]*offerResume`), `${name}() does not ask`);
        assert.ok(ui.STARTUP_OVERLAYS.includes('look-modal'), 'the keyboard plays on behind the question');
        // and the second machine is told by the save
        assert.equal(engine.mergeArchives({ lookMet: false }, { lookMet: true }).lookMet, true);
        assert.equal(engine.mergeArchives({ lookMet: true }, {}).lookMet, true);
        assert.equal(freshArchive().lookMet, false);
    });

    await ok('What the house may cost: chosen, kept, told to the stage and given back by the reset', () => {
        fresh(); store.delete(KEYS.stageDetail);
        const levels = [], mod = stageRun.mod;
        stageRun.mod = { ...(mod ?? {}), stageDetail: l => levels.push(l) };
        try {
            engine.setStageDetail('light');
            assert.equal(state.stageDetail, 'light'); assert.equal(store.get(KEYS.stageDetail), 'light');
            // the next start reads it back before the stage is loaded
            state.stageDetail = 'full'; engine.stageBoot();
            assert.equal(state.stageDetail, 'light', 'forgotten by the next start');
            engine.setStageDetail('anything'); assert.equal(state.stageDetail, 'full', 'an unknown level is full');
            assert.deepEqual(levels, ['light', 'full']);
        } finally { stageRun.mod = mod; store.delete(KEYS.stageDetail); state.stageDetail = 'full'; }
        const bridge = srcOf('src/engine/engine_stage.js');
        assert.ok(bridge.indexOf('mod.stageDetail?.(this.state.stageDetail)') > 0
            && bridge.indexOf('mod.stageDetail?.(this.state.stageDetail)') < bridge.indexOf('mod.mountStage(canvas)'), 'the first picture is a full one');
        assert.match(bodyOf(srcOf('src/engine/engine_ui.js'), 'resetSettings'), /setStageDetail\('full'\)/);
    });

    await ok('What belongs to the classic look stays out of the pixel one, on screen and in the settings', () => {
        // Squeezed to 3.5rem, #action-bar took the way to look around with it
        // behind the clock: it is the whole window in the pixel look.
        const rules = srcOf('src/app.css').replace(/\/\*[\s\S]*?\*\//g, '').match(/[^{};]*\.compact-mode[^{]*\{/g);
        assert.ok(rules.length > 8, 'the compact mode has gone');
        for (const rule of rules) for (const one of rule.split(','))
            assert.match(one, /body\.compact-mode:not\(\.stage-live\) /, `compact in the pixel look: ${one.trim()}`);
        // and each of the two has its own rows
        const page = srcOf('src/components/SettingsView.svelte');
        const old = page.match(/\.\.\.\(classic \? \[\{[\s\S]*?\n {16}\] \}\] : \[\]\)/)?.[0] ?? '';
        const setters = part => [...part.matchAll(/engine\.(\w+)\(v/g)].map(m => m[1]).sort();
        assert.deepEqual(setters(old), ['toggleAutoHidePhone', 'toggleCompactMode', 'toggleScanlines']);
        assert.match(page, /\(classic \? \[\] : \[\{ kind: 'select'[^\n]*set\.stageDetail\.title/, 'the quality is offered where nothing uses it');
        assert.match(page, /const classic = \$derived\(!fits \|\| !game\.stageEnabled\);/);
    });

    await ok('Switched off, the stage hears nothing and the reset hands it back to the default', () => {
        fresh();
        engine.toggleStage(false);
        assert.equal(store.get(KEYS.stage), 'false');
        assert.equal(state.stageLive, false);
        told.length = 0;
        state.time = 500;
        engine.stageNewDay(); engine.stageOpen({ id: 'x' }, 'coffee'); engine.stagePick({ index: 0 });
        engine.stageAnswer({ m: 5 }); engine.stageFollow('idle'); engine.stageEndDay();
        assert.deepEqual(told.filter(c => c[0] !== 'play'), [], 'a stage switched off was still told the day');

        // The reset forgets the choice, so the release reaches this player.
        engine.toggleStage(engine.stageDefault(), false);
        assert.equal(store.has(KEYS.stage), false, 'the reset kept the player\'s choice');
        Object.assign(stageRun, { mod: null, day: false, front: false, open: null, pick: null });
        state.stageEnabled = false; state.stageLive = false;
    });
}

// ------------------------------------------------------- the room sound (8.0)
console.log('The room sound while looking around:');
{
    const srcOf = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');
    const { ambience, AMBIENCE_LINGER_MS, AMBIENCE_DUCK } = await import('../src/engine/engine_ambience.js');
    const { AMBIENCE_FILES } = await import('../src/engine/ambience_files.js');
    // the bought textures stand aside: these checks are about the beds, and a
    // test that wants a texture names its own file
    const bought = { ...AMBIENCE_FILES };
    for (const k of Object.keys(AMBIENCE_FILES)) delete AMBIENCE_FILES[k];
    const { CAR_VOICE, CAR_DOPPLER, AMBIENCE_BEDS } = await import('../src/engine/ambience_voices.js');

    // A context that builds every node the beds use and writes down where
    // each level was sent; sources remember that they were started and stopped.
    const roomContext = () => {
        const made = { started: 0, stopped: 0, fetched: [], loops: [] };
        const param = (value) => { const p = { value, to: value, setTargetAtTime(v) { p.to = v; } }; return p; };
        const node = (extra = {}) => ({ connect() {}, disconnect() { made.cut = true; }, ...extra });
        const startable = (extra = {}) => node({ start() { made.started++; }, stop() { made.stopped++; }, ...extra });
        return {
            made, state: 'running', sampleRate: 8000, currentTime: 0, destination: node(), resume() {},
            createGain: () => node({ gain: param(1) }),
            createBiquadFilter: () => node({ type: '', frequency: param(350), Q: param(1) }),
            createStereoPanner: () => node({ pan: param(0) }),
            createOscillator: () => startable({ type: '', frequency: param(440) }),
            createBuffer: (ch, len) => ({ getChannelData: () => new Float32Array(len) }),
            createBufferSource() { const s = startable({ buffer: null, loop: false }); made.loops.push(s); return s; },
            decodeAudioData: async () => ({ duration: 20 }),
        };
    };
    let now = 0;
    const ducks = [], timers = [];
    const realSet = globalThis.setInterval, realClear = globalThis.clearInterval;
    const box = (s = {}) => {
        ducks.length = 0;
        const ctx = roomContext();
        const b = {
            ...ambience, audioCtx: ctx,
            state: { stageLive: true, stageWatching: { floor: 'ug', room: 'server' }, audioEffects: true, audioVolume: 0.5,
                isPartyMode: false, fmStation: 'off', narrating: false, isEmailOpen: false, ...s },
            duckMusic: (on, why) => ducks.push([on, why]),
            windowOverTerminal: () => false,
            musicNow: () => now,
        };
        return [b, ctx];
    };
    const EARS = { beds: { servers: 0.9, hum: 0.6, air: 0.3 }, textures: { office: 0.5 },
        cars: [{ slot: 1, kind: 'bus', pan: -0.5, level: 1, toward: true }] };
    const was = stageRun.mod;
    stageRun.mod = { stageEars: () => EARS };
    globalThis.setInterval = (f, ms) => { timers.push({ f, ms, on: true }); return timers.length; };
    globalThis.clearInterval = (id) => { if (timers[id - 1]) timers[id - 1].on = false; };
    try {
        await ok('Looking around, the room the camera is over is heard, and the band steps back', () => {
            const [b] = box();
            b.syncAmbience();
            assert.deepEqual(ducks, [[true, 'watching']], 'the band did not make way');
            const run = b.ambienceRun;
            assert.ok(run, 'nothing was built');
            assert.equal(run.master.gain.to, 0.5, 'the room is not at the effects slider');
            assert.equal(run.beds.servers.level.gain.to, 0.9);
            assert.equal(run.beds.hum.level.gain.to, 0.6);
            assert.equal(run.beds.wind.level.gain.to, 0, 'a bed the picture did not ask for');
            const lane = run.cars[1];
            assert.equal(lane.level.gain.to, 1); assert.equal(lane.pan.pan.to, -0.5);
            assert.equal(lane.band.frequency.to, CAR_VOICE.bus * (1 + CAR_DOPPLER), 'the bus does not sound like one coming');
            assert.equal(run.cars[0].level.gain.to, 0, 'an empty lane is heard');
            assert.ok(timers.some(t => t.on && t.ms > 0), 'nothing listens on while the player watches');
            // under the radio and the narrator, as the band is
            b.state.fmStation = 'onair'; b.syncAmbience();
            assert.equal(run.master.gain.to, 0.5 * AMBIENCE_DUCK.radio);
            b.state.narrating = true; b.syncAmbience();
            assert.equal(run.master.gain.to, 0.5 * AMBIENCE_DUCK.radio * AMBIENCE_DUCK.narration);
            b.state.stageWatching = null; now += AMBIENCE_LINGER_MS; b.syncAmbience(); b.syncAmbience();
        });

        await ok('Every way out of it takes the room away and gives the band back', () => {
            const outs = {
                'watching ends': b => { b.state.stageWatching = null; },
                'the classic look': b => { b.state.stageLive = false; },
                'the effects switched off': b => { b.state.audioEffects = false; },
                'the effects at zero': b => { b.state.audioVolume = 0; },
                'a hidden tab': () => { globalThis.document.hidden = true; },
                'a window over it': b => { b.windowOverTerminal = () => true; },
                'a mail': b => { b.state.isEmailOpen = true; },
            };
            for (const [why, end] of Object.entries(outs)) {
                timers.length = 0; now = 1000;
                const [b, ctx] = box();
                b.syncAmbience();
                const run = b.ambienceRun;
                end(b);
                b.syncAmbience();
                assert.equal(run.master.gain.to, 0, `${why}: still heard`);
                assert.deepEqual(ducks.at(-1), [false, 'watching'], `${why}: the band stays down`);
                assert.ok(b.ambienceRun, `${why}: taken down before it faded`);
                now += AMBIENCE_LINGER_MS; b.syncAmbience();
                assert.equal(b.ambienceRun, null, `${why}: the graph stands on in silence`);
                assert.equal(ctx.made.stopped, ctx.made.started, `${why}: a source plays on`);
                const watching = !!(b.state.stageLive && b.state.stageWatching);
                assert.equal(timers.some(t => t.on), watching, `${why}: the timer ${watching ? 'stopped while the player still watches' : 'runs on'}`);
                globalThis.document.hidden = false;
            }
        });

        await ok('Back again, the room is built anew; at the gala the band keeps its level', () => {
            now = 0;
            const [b] = box();
            b.syncAmbience();
            b.state.audioEffects = false; b.syncAmbience(); now += AMBIENCE_LINGER_MS; b.syncAmbience();
            assert.equal(b.ambienceRun, null);
            b.state.audioEffects = true; b.syncAmbience();
            assert.ok(b.ambienceRun && b.ambienceRun.master.gain.to === 0.5, 'the effects back on, the room stays silent');
            const [gala] = box({ isPartyMode: true });
            gala.syncAmbience();
            assert.deepEqual(ducks, [], 'the band made way at the gala, where it is the hall');
            assert.equal(gala.ambienceRun.master.gain.to, 0.5);
        });

        await ok('A room the game cannot build is given up once, not five times a second', () => {
            const [b] = box();
            b.audioCtx = { createGain() { throw new Error('no audio'); }, state: 'running' };
            const warn = console.warn; let warned = 0; console.warn = () => { warned++; };
            try { b.syncAmbience(); b.syncAmbience(); b.syncAmbience(); } finally { console.warn = warn; }
            assert.equal(warned, 1); assert.equal(b.ambienceWorks, false); assert.equal(b.ambienceRun, null);
        });

        await ok('A bought texture plays only with its file, and from somewhere in its loop', async () => {
            const [b, ctx] = box();
            const fetches = [];
            const realFetch = globalThis.fetch;
            globalThis.fetch = async (url) => { fetches.push(url); return { arrayBuffer: async () => new ArrayBuffer(8) }; };
            try {
                b.syncAmbience();
                assert.deepEqual(fetches, [], 'a texture without a file was asked for');
                AMBIENCE_FILES.office = { file: 'office.test.opus' };
                const loops = ctx.made.loops.length;
                b.syncAmbience();
                await new Promise(r => setTimeout(r, 0)); await new Promise(r => setTimeout(r, 0));
                assert.deepEqual(fetches, ['audio/ambience/office.test.opus']);
                const src = ctx.made.loops.slice(loops).find(s => s.loop && s.buffer?.duration === 20);
                assert.ok(src, 'the texture does not loop');
                assert.equal(b.ambienceRun.textures.office.gain.gain.to, 0.5);
                b.syncAmbience();
                assert.equal(fetches.length, 1, 'the texture was fetched twice');
            } finally { delete AMBIENCE_FILES.office; globalThis.fetch = realFetch; }
        });

        await ok('Watching tells the room, the tab tells it, and the band has a level for it', () => {
            const stageSrc = srcOf('src/engine/engine_stage.js');
            const watch = stageSrc.slice(stageSrc.indexOf('stageWatch: function('), stageSrc.indexOf('stageFloors: function('));
            assert.ok(watch.includes('this.syncAmbience?.()'), 'watching does not start the room');
            assert.ok(audio.DUCK.watching > 0 && audio.DUCK.watching < 1, 'the band has no level for looking around');
            assert.ok(/\.\.\.ambience,/.test(srcOf('src/engine.js')), 'the room is not part of the engine');
            assert.equal(AMBIENCE_BEDS.length, 8);
        });
    } finally {
        stageRun.mod = was;
        globalThis.setInterval = realSet; globalThis.clearInterval = realClear;
        Object.assign(AMBIENCE_FILES, bought);
    }
}

// --- The pictures of the achievements and the items (tools/make-pictures.mjs) -
{
    const { PICTURES } = await import('./make-pictures.mjs');
    const { achievements } = await import(`../src/data/${LANG}/data_achievements.js`);
    const { items } = await import(`../src/data/${LANG}/data_items.js`);

    await ok('Every achievement, item, copy and day has its drawing, and its file is what the code draws', () => {
        assert.deepEqual(achievements.map(a => a.id).sort(), Object.keys(PICTURES.achievements).sort());
        assert.deepEqual(Object.keys(items).sort(), Object.keys(PICTURES.items).sort());
        for (const a of achievements) assert.equal(a.img, `assets/img/achievements/${a.id}.svg`);
        for (const [id, it] of Object.entries(items)) assert.equal(it.img, `assets/img/items/${id}.svg`);
        for (const [folder, files] of Object.entries(PICTURES)) {
            const dir = new URL(`../public/assets/img/${folder}/`, import.meta.url);
            assert.deepEqual(readdirSync(dir).filter(n => n.endsWith('.svg')).sort(), Object.keys(files).map(n => `${n}.svg`).sort(), 'run tools/make-pictures.mjs');
            for (const [id, svg] of Object.entries(files)) assert.equal(readFileSync(new URL(`${id}.svg`, dir), 'utf8'), svg, `${folder}/${id}: run tools/make-pictures.mjs`);
        }
    });

    await ok('No picture carries a word, and none is broken', () => {
        for (const [folder, files] of Object.entries(PICTURES)) for (const [id, svg] of Object.entries(files)) {
            assert.ok(!svg.includes('<text'), `${folder}/${id} is the same in both languages, so it says nothing`);
            assert.ok(!/undefined|NaN|\[object/.test(svg), `${folder}/${id}: a number is missing`);
            assert.match(svg, /^<svg [^>]*width="256" height="256"/, `${folder}/${id}: without a size a canvas squeezes it`);
            // the same attribute twice and a browser shows nothing at all
            for (const tag of svg.match(/<[a-z][^>]*>/gi)) {
                const names = [...tag.matchAll(/ ([a-z-]+)="/gi)].map(m => m[1]);
                assert.equal(new Set(names).size, names.length, `${folder}/${id}: ${tag}`);
            }
        }
    });
}

// --- The box of excuses (8.2): engine/excuses.js, engine_excuses.js -----------
{
    const { EXCUSES, KINDS, BELIEFS, TAKES, RETURNS, ECHO_AFTER, EARSHOT, takenBy, listenerOf, inEarshot } = await import('../src/engine/excuses.js');
    const { PEOPLE, NAME_OF } = await import('../src/engine/favours.js');
    await ensure('excuses', 'alibis', 'coffee', 'calls', 'server', 'diary');
    const at = (kind, not = -1) => EXCUSES.findIndex((x, i) => x.kind === kind && i !== not);
    const scene = (who, pool = 'coffee') => DB[pool].find(ev => listenerOf(ev) === who && ev.opts && !ev.reqStory && ev.kind !== 'phone');
    const egon = scene('egon');
    /** He stands in `ev` with these three on the table. */
    const stand = (ev, type, offer) => {
        Object.assign(state, { currentEventId: ev.id, currentEventType: type, activeEvent: true, buttonsDisabled: false, excuseOffer: offer, excuseFor: ev.id, excuseEar: null });
        state.usedIDs.add(ev.id);
    };
    const shown = [];
    const say = (slot) => {
        const was = engine.setTerminalResult;
        engine.setTerminalResult = function(...args) { shown.push(args); };
        try { engine.takeExcuse(slot); } finally { engine.setTerminalResult = was; }
        return shown.at(-1);
    };

    await ok('The yellow notes: for whoever is new, one at a time, and gone for good', () => {
        const was = { notes: state.notes, live: state.stageLive, archive: state.archive, lesson: engine.lesson, party: state.isPartyMode, left: state.excusesLeft };
        const fresh = () => { state.notes = null; store.delete(KEYS.notes); state.archive = { ...was.archive, stats: { ...was.archive.stats, daysStarted: 1 }, pokedFloors: [] }; };
        const hangs = () => [noteHangs(state, 'excuse'), noteHangs(state, 'watch')];
        const answer = (type) => engine.resolveTerminal.call({ ...engine, setTerminalResult() {}, checkEndConditions() {} }, { r: 'x', m: 1 }, type);
        try {
            Object.assign(state, { stageLive: true, isPartyMode: false, excusesLeft: 2 });
            fresh();
            assert.deepEqual(hangs(), [true, false], 'the two hang at once');
            // the lesson's scenes cannot be left, so nothing there counts
            engine.lesson = { isActive: true };
            answer('coffee'); engine.noteDone('excuse');
            assert.equal(state.notes, null, 'the lesson used the note up');
            engine.lesson = null;
            // an emergency has no excuse, and neither has whoever has none left
            answer('boss'); state.excusesLeft = 0; answer('coffee'); state.excusesLeft = 2;
            assert.equal(state.notes, null, 'it counts where it never hung');
            for (let n = 1; n < NOTE_SHOWS; n++) { answer('coffee'); assert.deepEqual(hangs(), [true, false]); }
            answer('calls');
            assert.deepEqual(hangs(), [false, true], 'the second does not follow the first');
            assert.deepEqual(readNotes(store.get(KEYS.notes)), { excuse: NOTE_SHOWS, watch: 0 }, 'it comes back after a reload');
            state.stageLive = false;
            assert.deepEqual(hangs(), [false, false], 'the classic look has nothing to look around in');
            engine.noteSeen('watch');
            assert.equal(state.notes.watch, 0, 'it counts where it never hung');
            state.stageLive = true; state.isPartyMode = true;
            assert.deepEqual(hangs(), [false, false], 'a note at the gala');
            state.isPartyMode = false;
            for (let n = 0; n < NOTE_SHOWS; n++) engine.noteSeen('watch');
            assert.deepEqual(hangs(), [false, false], 'it never goes');
            // the box opened once is enough
            fresh(); engine.noteDone('excuse');
            assert.deepEqual(hangs(), [false, true]);
            // whoever played before there were notes
            fresh(); state.archive.stats.daysStarted = 2;
            assert.deepEqual(notesOf(state), { excuse: NOTE_SHOWS, watch: 0 }, 'an old player is told about excuses');
            state.archive.pokedFloors = ['og2'];
            assert.deepEqual(hangs(), [false, false], 'told to click on things by somebody who has');
            for (const raw of [null, '', 'x', '3', '[1]']) assert.ok([null, 0].includes(readNotes(raw)?.excuse ?? null), `${raw} is read as something`);
            assert.deepEqual(readNotes('{"excuse":99,"watch":-4}'), { excuse: NOTE_SHOWS, watch: 0 });
        } finally {
            Object.assign(state, { notes: was.notes, stageLive: was.live, archive: was.archive, isPartyMode: was.party, excusesLeft: was.left });
            engine.lesson = was.lesson; store.delete(KEYS.notes);
        }
        assert.ok(PROGRESS_KEYS.includes(KEYS.notes), 'a full reset leaves a newcomer without the notes');
        const src = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf-8');
        assert.match(src('engine/engine_excuses.js'), /openExcuseModal[\s\S]{0,700}noteDone\?\.\('excuse'\)/);
        assert.match(src('engine/engine_stage.js'), /stageWatch: function[\s\S]{0,500}if \(how\) this\.noteDone\?\.\('watch'\)/);
        assert.match(src('engine/engine_events.js'), /markDayStarted\(\);\s+this\.noteSeen\?\.\('watch'\)/);
        for (const f of ['components/EventView.svelte', 'components/stage/StageEvent.svelte']) assert.match(src(f), /\{#if showExcuse\}(<div class="[^"]+">)?<FirstNote which="excuse"/, `${f}: the note hangs without its button`);
        assert.doesNotMatch(src('components/FirstNote.svelte').replace(/<!--[\s\S]*?-->/, ''), /data-option/);
    });

    await ok('In a low window the classic card takes the width, and its type keeps its size', () => {
        // the last answer lay under the edge in 198 of 252 scenes at 1280 x 720
        const src = readFileSync(new URL('../src/components/EventView.svelte', import.meta.url), 'utf-8'), [markup, style] = src.split('<style>');
        const low = style.match(/@media \(min-width: 1024px\) and \(max-height: 900px\) \{([\s\S]*)\n    \}/)?.[1];
        assert.ok(low, 'the card knows no low window');
        // every part it names is there; the type of the text and of the answers is not touched
        for (const [, name] of low.matchAll(/^ {8}\.([\w-]+)/gm)) assert.match(markup, new RegExp(`class=(?:"|\\{\\[')[^"']*\\b${name}\\b`), `.${name} is nowhere on the card`);
        assert.deepEqual([...low.matchAll(/^ {8}(.+?) \{[^}]*font-size/gm)].map(m => m[1]), ['.head h2'], 'the low window makes the type smaller');
        assert.match(low, /\.event \{ max-width: 62rem;/);
        // the pixel look has a card of its own: what reaches out of this one leaves it alone
        assert.deepEqual([...low.matchAll(/:global\(([^)]*\)?[^)]*)\)/g)].map(m => m[1]), ['body:not(.stage-live) #terminal']);
        const note = readFileSync(new URL('../src/components/FirstNote.svelte', import.meta.url), 'utf-8');
        assert.match(note, /@media \(min-width: 1024px\) and \(max-height: 1000px\) \{\s+\.first-note\.excuse:not\(\.px\) \{ flex: 1 1 [\d.]+rem; max-width: 22\.5rem;/, 'the note beside the excuse hangs over the edge of a low window again');
    });

    await ok('Three cards of three sorts, and the same three until he takes one', () => {
        assert.equal(EXCUSES.length, 40);
        for (const kind of KINDS) assert.equal(EXCUSES.filter(x => x.kind === kind).length, 8, `${kind} is not eight`);
        assert.deepEqual(Object.keys(BELIEFS).sort(), [...PEOPLE].sort(), 'somebody believes nothing in particular');
        for (const kind of KINDS) assert.ok(Object.values(BELIEFS).filter(b => b.doubts.includes(kind)).length >= 2, `${kind} is the safe card`);
        const seen = new Set();
        for (let i = 0; i < 40; i++) {
            resetState();
            state.excusesLeft = 2;
            stand(egon, 'coffee', null);
            state.excuseFor = null;
            engine.openExcuseModal();
            const three = [...state.excuseOffer];
            assert.equal(three.length, 3);
            assert.equal(new Set(three.map(x => EXCUSES[x].kind)).size, 3, 'two cards of one sort');
            three.forEach(x => seen.add(x));
            engine.closeExcuseModal(); engine.openExcuseModal();
            assert.deepEqual([...state.excuseOffer], three, 'closing the box dealt him another hand');
        }
        assert.ok(seen.size > 30, `only ${seen.size} of the forty came up in forty hands`);
        // without one left the box stays shut
        openOverlays.clear(); resetState(); state.excusesLeft = 0; stand(egon, 'coffee', null);
        engine.openExcuseModal();
        assert.equal(engine.isOverlayOpen('excuse-modal'), false);
    });

    await ok('He does what he said: its minutes, its laziness, and what this listener makes of it', () => {
        const house = at('house'), odd = at('odd'), food = at('food');
        const take = (slot, before) => {
            resetState(); before?.();
            Object.assign(state, { time: 600, al: 40, cr: 20, fl: 0, excusesLeft: 2, difficultyMult: 1 });
            state.reputation[egon.char] = 10;      // it is the career's, a fresh day keeps it
            stand(egon, 'coffee', [house, odd, food]);
            const args = say(slot);
            return { al: state.al, cr: state.cr, fl: state.fl, time: state.time, rep: state.reputation[egon.char] - 10, args };
        };
        const liked = take(0), doubted = take(1), bought = take(2);
        assert.equal(liked.time, 600 + EXCUSES[house].m, 'the excuse took no time');
        assert.ok(liked.fl > 0);
        assert.ok(liked.al < 40, 'what goes to the heart calmed nobody');
        assert.equal(liked.rep, TAKES.likes.rep);
        assert.ok(doubted.cr > bought.cr, 'a doubt is not seen');
        assert.equal(bought.rep, 0);
        assert.equal(state.excusesLeft, 1);
        // the same sort to the same person: known, however much it was liked
        const again = take(0, () => { state.lies = [{ x: at('house', house), w: 'egon', how: 'likes', v: 0, s: 'x', at: 500, d: 0 }]; });
        assert.equal(state.lies.at(-1).how, 'again');
        assert.ok(again.cr > doubted.cr && again.rep < 0, 'the second time is as good as the first');
        assert.equal(takenBy('kevin', 'house', state.lies), 'buys', 'what one has heard, everybody has');
        // nobody in the scene: nobody to believe it
        assert.equal(takenBy(null, 'food'), null);
        // An option of its own kind on the card: the sentence, how it was taken, what he did
        const result = liked.args.at(-1).excuse;
        assert.equal(result.after.length, 2, 'the card does not say how it was taken and what he did');
        for (const line of [result.title, ...result.after]) assert.ok(renderRecipe(line)?.length > 3, 'a line of the card is empty');
    });

    await ok('Where nobody stands in front of him somebody may overhear it, and it counts with them', async () => {
        const alone = DB.coffee.find(ev => !listenerOf(ev) && ev.opts && !ev.reqStory && inEarshot(ev).length === PEOPLE.length);
        const phone = DB.calls.find(ev => !listenerOf(ev) && ev.opts && !ev.reqStory && inEarshot(ev).length === PEOPLE.length);
        const open = (ev, type) => { state.excusesLeft = 2; stand(ev, type, null); state.excuseFor = null; engine.openExcuseModal(); engine.closeExcuseModal(); return state.excuseEar; };
        // in about half of them, everybody in their turn; never beside a listener
        resetState();
        const ears = Array.from({ length: 400 }, () => open(alone, 'coffee')), heard = ears.filter(Boolean);
        assert.ok(Math.abs(heard.length / 400 - EARSHOT) < 0.12, `${heard.length} of 400`);
        assert.deepEqual([...new Set(heard)].sort(), [...PEOPLE].sort());
        for (let i = 0; i + 7 <= heard.length; i += 7) assert.equal(new Set(heard.slice(i, i + 7)).size, 7, 'somebody twice before all have been');
        assert.ok(Array.from({ length: 40 }, () => open(egon, 'coffee')).every(w => w === null), 'somebody listens in behind Egon');
        // whoever plays golf hears nothing
        state.time = 600; state.favours = { ...state.favours, calm: 700, along: 'elster' };
        assert.ok(Array.from({ length: 80 }, () => open(alone, 'coffee')).every(w => w !== 'wichtig' && w !== 'elster'), 'the golf course is within earshot');
        state.time = 700;
        assert.ok(Array.from({ length: 80 }, () => open(alone, 'coffee')).includes('wichtig'));
        // the same one while the box is opened and shut, and the cards know them
        const dice = Math.random;
        try { Math.random = () => 0; open(alone, 'coffee'); } finally { Math.random = dice; }
        const who = state.excuseEar;
        engine.openExcuseModal(); engine.closeExcuseModal();
        assert.deepEqual([state.excuseEar, engine.excuseListener()], [who, who]);

        for (const [ev, type] of [[alone, 'coffee'], [phone, 'calls']]) {
            const liked = at(BELIEFS.gabi.likes), doubted = at(BELIEFS.gabi.doubts[0]), third = EXCUSES.findIndex(x => ![EXCUSES[liked].kind, EXCUSES[doubted].kind].includes(x.kind));
            const take = (slot, ear) => {
                resetState();
                Object.assign(state, { time: 600, al: 40, cr: 20, fl: 0, excusesLeft: 2, difficultyMult: 1 });
                state.reputation.Gabi = 10;
                stand(ev, type, [liked, doubted, third]); state.excuseEar = ear;
                const result = say(slot).at(-1).excuse;
                return { al: state.al, cr: state.cr, rep: state.reputation.Gabi - 10, result, lines: result.after.map(l => renderRecipe(l)) };
            };
            const alike = take(0, 'gabi'), doubt = take(1, 'gabi'), nobody = take(1, null);
            assert.equal(alike.rep, TAKES.likes.rep, `${type}: it does not count with her`);
            assert.ok(alike.al < 40 && doubt.cr > nobody.cr, `${type}: she hears it and nothing follows`);
            assert.deepEqual([nobody.lines.length, nobody.result.w], [2, null]);
            // who it was, what they say to it - in the room, never on the telephone - and what he did
            assert.equal(alike.lines.length, 3);
            assert.ok(alike.lines[0].includes(DB.chars.find(c => c.name === NAME_OF.gabi).name) && !/[{}]/.test(alike.lines[0]), alike.lines[0]);
            assert.ok([...DB.alibis.who.gabi[EXCUSES[liked].kind], ...Object.values(DB.alibis.who.gabi.own ?? {})].includes(alike.lines[1]), alike.lines[1]);
            take(0, 'gabi');
            assert.deepEqual([state.lies.at(-1).w, state.excuseEar, state.archive.believed.includes(`gabi/${EXCUSES[liked].kind}`)], ['gabi', null, true]);
            // she has nothing to do with the scene that comes back
            assert.equal(state.fled[ev.id].w, null);
            assert.ok(renderRecipe(engine.fledLine(ev.id, type)));
        }
        resetState();
        // nobody a scene speaks of, and the same ones in both trees
        const trees = await Promise.all(['de', 'en'].map(async l => Object.assign({}, ...await Promise.all(['coffee', 'server', 'sidequests', 'calls', 'reputation'].map(p => import(`../src/data/${l}/data_${p}.js`))))));
        let named = 0;
        for (const pool of Object.keys(trees[0])) trees[0][pool].forEach((ev, i) => {
            const [de, en] = [inEarshot(ev), inEarshot(trees[1][pool][i])];
            assert.deepEqual(de, en, `${ev.id}: somebody is named in one tree only`);
            if (!listenerOf(ev)) { named += de.length < PEOPLE.length; assert.ok(de.length, `${ev.id}: nobody is left`); }
            if (!ev.char && /\bKevin\b/.test(ev.text ?? '')) assert.ok(!de.includes(PEOPLE.indexOf('kevin')), `${ev.id}: Kevin overhears a scene that is about him`);
        });
        assert.ok(named > 60, `only ${named} scenes name somebody`);
        // the box says which of the two it is, and the house brings them in
        const src = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf-8');
        assert.match(src('src/components/ExcuseView.svelte'), /state\.excuseEar \? 'excuse\.earshot'/);
        assert.match(src('src/engine/engine_stage.js'), /gameStage\.flee\(id, \{ who: w, how, call, ear \}\)/);
        assert.match(src('tools/excuse-bot.mjs'), /inEarshot\(ev, outOfHouse\(/, 'the simulators play without them');
    });

    await ok('What he ran from is not solved: it remembers him, and some of it waits', () => {
        resetState();
        Object.assign(state, { time: 600, excusesLeft: 2 });
        const house = at('house');
        stand(egon, 'coffee', [house, at('odd'), at('food')]);
        const dice = Math.random;
        try { Math.random = () => 0; say(0); } finally { Math.random = dice; }
        assert.equal(state.usedIDs.has(egon.id), false, 'the scene counts as done');
        assert.equal(state.fled[egon.id].owed, true);
        const pool = DB.coffee.filter(ev => !ev.reqStory);
        state.time = 600 + RETURNS.gap - 1;
        assert.equal(engine.fledScene(pool), null, 'it is back while he is still at it');
        state.time = 600 + RETURNS.gap;
        assert.equal(engine.fledScene(pool)?.id, egon.id, 'it never comes back');
        const line = renderRecipe(engine.fledLine(egon.id, 'coffee')), name = DB.alibis.tales[EXCUSES[house].id].name;
        assert.ok(line.includes(name) && !/[{}]/.test(line), `the scene does not know what he said: ${line}`);
        engine.fledSeen(egon.id);
        assert.equal(engine.fledScene(pool), null, 'it owes him twice');
        assert.ok(engine.fledLine(egon.id, 'coffee'), 'seen once more, it has forgotten him');
        assert.equal(engine.fledLine('nowhere', 'coffee'), null);
        // on the next day of a week it does not wait for the gap
        state.fled = { [egon.id]: { x: house, w: 'egon', v: 0, at: 900, d: 0, owed: true } };
        state.week = { ...(state.week ?? {}), active: true, dayIndex: 1 };
        state.time = 485;
        assert.equal(engine.fledScene(pool)?.id, egon.id);
        resetState();
    });

    await ok('The house reports on it once, and the evening writes it down', () => {
        resetState();
        Object.assign(state, { time: 600, excusesLeft: 2 });
        const house = at('house');
        stand(egon, 'coffee', [house, at('odd'), at('food')]);
        say(0);
        state.time = 600 + ECHO_AFTER - 1;
        assert.equal(engine.lieEcho(), null);
        state.time = 600 + ECHO_AFTER;
        assert.equal(renderRecipe(engine.lieEcho()), DB.alibis.tales[EXCUSES[house].id].echo);
        assert.equal(engine.lieEcho(), null, 'the house reports it twice');
        // He owns up on most evenings, not on every one.
        const owned = Array.from({ length: 60 }, () => JSON.stringify(buildDiary(state, 'won'))).filter(p => p.includes(`"lie","${EXCUSES[house].id}"`)).length;
        assert.ok(owned > 25 && owned < 60, `${owned} of 60 evenings mention it`);
        // and it is in the save, as ids
        const saved = JSON.stringify(snapshotDay(state));
        assert.ok(/"lies":\[\{"x":\d+,"w":"egon"/.test(saved) && saved.includes('"fled":{'), 'a day taken up again has forgotten the lie');
        resetState();
    });

    await ok('The box listens to 1, 2, 3, and the house plays the excuse', async () => {
        const keys = readFileSync(new URL('../src/engine.js', import.meta.url), 'utf-8');
        assert.ok(keys.indexOf("'#excuse-root button[data-excuse]'") > 0 && keys.indexOf("'#excuse-root button[data-excuse]'") < keys.indexOf('// 5. OPTION SHORTCUTS'),
            'the keys go to the answers underneath the box');
        const { STAGE_EXCUSES, ACTS_EXCUSES } = await import('../stage/src/staging/acts-excuses.js');
        const ids = EXCUSES.map(x => `excuse_${x.id}`).sort();
        assert.deepEqual(Object.keys(STAGE_EXCUSES).sort(), ids, 'an excuse without a place in the house');
        assert.deepEqual(Object.keys(ACTS_EXCUSES).sort(), ids, 'an excuse nobody plays');
        // Both simulators run away by the game's rules.
        for (const file of ['simulate-day', 'simulate-week']) assert.match(readFileSync(new URL(`./${file}.mjs`, import.meta.url), 'utf-8'), /from '\.\/excuse-bot\.mjs'/, file);
    });
}

// --- The picture beside a scene's text (engine/motifs.js) --------------------
{
    const { MOTIFS, faceOf, motifOf } = await import('../src/engine/motifs.js');
    const { EXCUSES } = await import('../src/engine/excuses.js');
    const { ART, svgOf } = await import('./make-motifs.mjs');
    const { POOL_NAMES } = await import('../src/data.js');
    await ensure(...POOL_NAMES);
    // Every scene that comes on a card: with answers of its own or a chain of
    // them, no mail, no chat and no list on the noticeboard, which have windows of their own.
    // A chat of a theme week has its picture on a card of the folder (8.3).
    const scenes = new Map();
    for (const [pool, list] of Object.entries(DB)) {
        if (!Array.isArray(list) || pool === 'emails' || pool === 'board') continue;
        for (const ev of list) if (ev?.id && (ev.opts || ev.nodes) && (ev.kind !== 'phone' || ev.theme)) scenes.set(ev.id, ev);
    }
    for (const ev of DB.talk.evening) scenes.set(ev.id, { char: 'Dr. Wichtig', ...ev });      // in no pool
    // The scenes that keep the drawing of their kind: a call that is about
    // nothing but who is on the line, the quiet of the server room, the gala's
    // plain ending. A new scene goes into motifs.js, or in here on purpose.
    const PLAIN = ['call_vip_1', 'call_vip_2', 'call_silence_creepy', 'call_recruit_1', 'call_orgone_hotline',
        'tut_srv_1', 'lunch_server_zen', 'party_finale_standard'];

    await ok('Every scene without a colleague has a picture of what it is about', () => {
        assert.ok(scenes.size > 1000, `only ${scenes.size} scenes found`);
        const bare = [...scenes.values()].filter(ev => !ev.char && !MOTIFS[ev.id]).map(ev => ev.id);
        assert.deepEqual(bare.sort(), [...PLAIN].sort());
    });

    await ok('The table of pictures names scenes that exist, and each of them once', () => {
        assert.deepEqual(Object.keys(MOTIFS).filter(id => !scenes.has(id)), []);
        const table = readFileSync(new URL('../src/engine/motifs.js', import.meta.url), 'utf8').split('const TABLE = `')[1].split('`')[0];
        const named = table.split('\n').filter(l => l.includes(':')).flatMap(l => l.slice(l.indexOf(':') + 1).trim().split(/\s+/));
        assert.deepEqual(named.filter((id, i) => named.indexOf(id) !== i), [], 'named twice');
        assert.equal(named.length, Object.keys(MOTIFS).length);
        // A portrait is looked up by its file, so the face has to be one.
        for (const id of named) {
            const face = faceOf(id);
            if (face) assert.ok(DB.chars.some(c => c.img?.endsWith(`/${face}.webp`)), `${id}: no colleague ${face}`);
            assert.ok(!face !== !motifOf(id), `${id}: a face and a picture, or neither`);
        }
    });

    await ok('Every drawing is used, and its file is what its code draws', () => {
        const dir = new URL('../public/assets/img/motifs/', import.meta.url);
        assert.deepEqual(readdirSync(dir).sort(), Object.keys(ART).map(n => `${n}.svg`).sort(), 'run tools/make-motifs.mjs');
        const photos = DB.sidequests.filter(ev => ev.kind === 'phone').flatMap(ev => [...Object.values(ev.nodes), ...Object.values(ev.results)]).flatMap(n => n.msgs ?? []).map(l => l.pic);
        const files = Object.values(DB.intranet.hr.page).map(rec => rec?.recordId && rec.pic);
        const used = new Set([...Object.values(MOTIFS), ...EXCUSES.map(x => x.motif), ...photos, ...files]);
        for (const [name, parts] of Object.entries(ART)) {
            assert.ok(used.has(name), `${name} stands beside no scene, in no chat and on no file`);
            assert.equal(readFileSync(new URL(`${name}.svg`, dir), 'utf8'), svgOf(parts), `${name}: run tools/make-motifs.mjs`);
        }
    });

    await ok('Both looks show the picture, and the result keeps it', () => {
        const src = (f) => readFileSync(new URL(`../src/components/${f}.svelte`, import.meta.url), 'utf8');
        const event = src('EventView');
        assert.match(event, /motifOf\(state\.currentEventId\)/);
        assert.match(event, /<StageEvent [^>]*\{name\} \{motif\}/, 'the pixel look is not told');
        assert.equal(event.match(/<img src=\{motif\}/g)?.length, 2, 'the classic look shows it beside the text and on a phone in the head');
        for (const f of ['StageEvent', 'StageResult']) assert.match(src(`stage/${f}`), /<StagePortrait [^>]*\{motif\}/, f);
        assert.match(src('stage/StagePortrait'), /<img src=\{motif\}/);
    });
}

// ------------------------------------------------ favours and open accounts
console.log('Favours and open accounts:');
{
    const { favour } = await import('../src/engine/engine_favours.js');
    const F = await import('../src/engine/favours.js');
    const view = await import('../src/engine/favour_view.js');
    const { POOL_NAMES } = await import('../src/data.js');
    await ensure(...POOL_NAMES);
    const srcOf = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
    const { PEOPLE, NAME_OF, GIVES, TAKES, FRIENDS, RIVAL, RIVAL_COST } = F;

    // The engine as src/engine.js composes it, with a terminal that remembers,
    // and what the narrator is given instead of a narrator.
    const spoken = [], ahead = [];
    const fav = {
        ...engine, ...favour, lesson: null,
        narrate(text, kind) { spoken.push({ lines: [text].flat().filter(Boolean), kind }); },
        loadAhead(texts) { ahead.push(...texts.filter(Boolean)); },
        _setTerminal(cls, extra) { if (extra.speak) this.narrate(extra.speak, extra.kind); state.terminal = { ...state.terminal, event: null, result: null, ...extra }; },
        setTerminalIdle() { state.terminal = { ...state.terminal, mode: 'idle' }; },
        recordStatPoint() {}, stageFavour(...args) { calls.favours.push(args); }, saveDay() {}, saveSystem() {}
    };
    const fresh = (rep = {}) => {
        resetState();
        calls.favours = []; calls.logs = []; calls.achs = []; spoken.length = ahead.length = 0;
        for (const c of DB.chars) if (!c.player) state.reputation[c.name] = 0;
        for (const [id, v] of Object.entries(rep)) state.reputation[NAME_OF[id]] = v;
        Object.assign(state, { time: 600, tickets: 5, al: 50, cr: 50, fl: 0, excusesLeft: 2, inventory: [], activeEvent: false, buttonsDisabled: false, tutorialStep: null, stageWatching: null });
        state.archive.desk = null; state.archive.favoursUsed = []; state.archive.told = {};
        state.terminal = { ...state.terminal, mode: 'idle', event: null, result: null };
        state.favours = F.freshFavours();
    };
    const owe = (...ids) => { state.favours.owed = ids.map(who => ({ who, src: null })); };
    const src = { i: 'cof_gabi_sad_2b', path: ['opts', 0, 't'] };
    const show = (r) => renderRecipe(r);

    await ok('The rules fit together: seven people, a ring of rivals, friends on both sides', () => {
        assert.deepEqual(PEOPLE.map(id => NAME_OF[id]).sort(), DB.chars.filter(c => !c.player).map(c => c.name).sort());
        // everybody annoys one other and is annoyed by one other, and the ring is one ring
        const ring = ['kevin'];
        while (RIVAL[ring.at(-1)] !== 'kevin') { ring.push(RIVAL[ring.at(-1)]); assert.ok(ring.length <= 7, 'the ring closes too early'); }
        assert.equal(ring.length, 7);
        for (const id of PEOPLE) for (const f of FRIENDS[id]) {
            assert.ok(FRIENDS[f].includes(id), `${id} and ${f} are friends on one side only`);
            assert.notEqual(RIVAL[id], f, `${id} annoys a friend`);
        }
        for (const table of [GIVES, TAKES, FRIENDS, RIVAL, view.ICON_OF]) assert.deepEqual(Object.keys(table).sort(), [...PEOPLE].sort());
        // Markus' cupboard holds things of the house, and no step of a story
        for (const id of F.CUPBOARD) assert.ok(DB.items[id] && !DB.items[id].quest, `${id} does not belong in the cupboard`);
    });

    await ok('Every colleague has every line, and a scene with each of their friends', () => {
        const filled = (o, where) => {
            for (const [k, v] of Object.entries(o)) {
                if (v && typeof v === 'object') filled(v, `${where}.${k}`);
                else assert.ok(typeof v === 'string' && v.trim(), `${where}.${k} is empty`);
            }
        };
        for (const id of PEOPLE) {
            const p = DB.favours[id];
            filled(p, id);
            for (const key of ['can', 'catch', 'bad', 'vex']) assert.ok(p[key], `${id}.${key} is missing`);
            assert.deepEqual([p.use, p.bill, p.peace].map(list => list.length), [2, 2, 2], `${id} is not told in two ways`);
            for (const use of p.use) {
                for (const key of ['title', 'text', 'hook', 'free', ...(id === 'markus' ? ['r'] : [])]) assert.ok(use[key], `${id}.use.${key} is missing`);
                assert.deepEqual(Object.keys(use.duo).sort(), [...FRIENDS[id]].sort(), `${id}: a friend without a scene, or a scene without a friend`);
            }
            for (const bill of p.bill) for (const key of ['title', 'text', 'opt', 'r', ...(['elster', 'markus'].includes(id) ? ['r0'] : [])]) assert.ok(bill[key], `${id}.bill.${key} is missing`);
            // and the second is not the first again
            const said = [...p.use, ...p.bill].flatMap(v => [v.title, v.text, v.r, v.hook, v.free, v.r0, ...Object.values(v.duo ?? {})]).concat(p.peace).filter(Boolean);
            assert.equal(new Set(said).size, said.length, `${id} says something twice`);
        }
        // the two places of the board's notes: a narrow one and a wide one
        const longest = DB.favours.board.notes.map(n => Math.max(...n.split('\n').map(l => l.length)));
        const short = +srcOf('src/components/TeamView.svelte').match(/SHORT = (\d+)/)[1];
        assert.ok(DB.favours.board.me && longest.filter(n => n <= short).length >= 4 && longest.filter(n => n > short).length >= 4);
    });

    await ok('The numbers in the prose are the numbers of the rules', () => {
        const nums = (s) => [...s.replace(/−/g, '-').matchAll(/\d+/g)].map(m => +m[0]);
        const range = (list) => [Math.min(...list), Math.max(...list)], h = (list) => list.map(m => m / 60);
        const want = {
            kevin:   [[GIVES.kevin.tickets], [GIVES.kevin.hook.after / 60], range(TAKES.kevin.tickets)],
            chantal: [[GIVES.chantal.a], [GIVES.chantal.hook.b], range(h(TAKES.chantal.heat))],
            egon:    [[], [GIVES.egon.hook.a], [TAKES.egon.shut[0] / 60]],
            wichtig: [[GIVES.wichtig.calm / 60], [GIVES.wichtig.hook.tickets], range(h(TAKES.wichtig.watch))],
            elster:  [[], [GIVES.elster.hook.excuses], range(TAKES.elster.excuses)],
            markus:  [[1, GIVES.markus.offer], [GIVES.markus.hook.a], range(TAKES.markus.items)],
            gabi:    [[GIVES.gabi.rep], [GIVES.gabi.hook.rep], range(TAKES.gabi.rep)]
        };
        for (const id of PEOPLE) ['can', 'catch', 'bad'].forEach((key, i) =>
            assert.deepEqual(nums(DB.favours[id][key]), want[id][i], `${id}.${key}: "${DB.favours[id][key]}"`));
        assert.equal(GIVES.kevin.hook.tickets, 1, 'the line says one of them');
    });

    await ok('An answer that helps somebody who likes him makes them owe him one', () => {
        fresh({ kevin: 15, egon: -40, gabi: 30, markus: 30, wichtig: 30 });
        const [kevin] = fav.applyReputation({ Kevin: 10 }, src);
        assert.deepEqual(kevin, { name: 'Kevin', id: 'kevin', d: 10, came: 'owes' });
        assert.deepEqual(state.favours.owed, [{ who: 'kevin', src }]);
        assert.equal(fav.applyReputation({ Egon: 15 }, src)[0].came, null, 'somebody who does not like him owes him nothing');
        assert.equal(fav.applyReputation({ Gabi: 9 }, src)[0].came, null, 'nine points are no favour');
        assert.equal(fav.applyReputation({ Gabi: 10 })[0].came, null, 'an item or a rival books nothing');
        // no more open ones than the level allows
        assert.equal(F.OPEN_MAX[fav.difficultyTier()], 2);
        assert.equal(fav.applyReputation({ Markus: 10 }, src)[0].came, 'owes');
        assert.equal(fav.applyReputation({ 'Dr. Wichtig': 10 }, src)[0].came, null, 'a third one at once');
        assert.deepEqual(state.favours.book.kevin, { src, d: 10 }, 'the file does not know the last entry');
        // and none at the gala, nor in the lesson
        fresh({ kevin: 30 }); state.isPartyMode = true;
        assert.equal(fav.applyReputation({ Kevin: 10 }, src)[0].came, null);
        state.isPartyMode = false; fav.lesson = { isActive: true };
        assert.equal(fav.applyReputation({ Kevin: 10 }, src)[0].came, null);
        fav.lesson = null;
    });

    await ok('Only whoever does not like him anyway opens an account, and kindness closes it', () => {
        fresh({ kevin: -16, gabi: 40, egon: -30 });
        assert.equal(fav.applyReputation({ Kevin: -5 }, src)[0].came, 'sore');
        assert.equal(fav.applyReputation({ Gabi: -20 }, src)[0].came, null, 'she still likes him');
        assert.equal(fav.applyReputation({ Egon: -4 }, src)[0].came, null, 'four points are forgotten by the evening');
        assert.deepEqual(state.favours.sore.map(e => e.who), ['kevin']);
        assert.equal(fav.applyReputation({ Kevin: 2 }, src)[0].came, 'settled');
        assert.deepEqual(state.favours.sore, []);
        // a slip costs a favour that is owed, unless the two are allies
        fresh({ kevin: 40, gabi: 70 }); owe('kevin', 'gabi');
        assert.equal(fav.applyReputation({ Kevin: -5 }, src)[0].came, 'lost');
        assert.equal(fav.applyReputation({ Gabi: -5 }, src)[0].came, null);
        assert.deepEqual(state.favours.owed.map(e => e.who), ['gabi']);
    });

    await ok('Each of the five redeemed from the floor does what it says, with its catch', () => {
        // Kevin: two tickets now, one back after two hours
        fresh({ kevin: 30 }); owe('kevin');
        fav.redeemFavour('kevin');
        assert.equal(state.tickets, 3);
        assert.deepEqual(state.favours.later, { who: 'kevin', at: 720, tickets: 1 });
        assert.deepEqual(state.terminal.result.moves, [{ name: 'Frau Elster', id: 'elster', d: -RIVAL_COST, came: null }]);
        assert.equal(state.terminal.result.tickets, -2);
        assert.deepEqual(calls.favours, [['favour', 'kevin', { pal: null, tell: 0, key: 'hook', cross: 'elster' }]]);
        state.time = 719; assert.equal(fav.favourArrives(), false);
        state.time = 721; assert.equal(fav.favourArrives(), true);
        assert.equal(state.tickets, 4);
        assert.equal(state.favours.later, null);
        // Chantal
        fresh({ chantal: 30 }); owe('chantal'); fav.redeemFavour('chantal');
        assert.deepEqual([state.al, state.cr], [30, 58]);
        // Dr. Wichtig: an hour without the radar, and only without the radar
        fresh({ wichtig: 30 }); owe('wichtig'); fav.redeemFavour('wichtig');
        assert.equal(state.favours.calm, 660);
        assert.deepEqual(fav.impactOf({ a: 10, b: 10 }).b, 0);
        assert.ok(fav.impactOf({ a: 10, b: 10 }).a >= 10);
        assert.equal(fav.impactOf({ a: 0, b: -10 }).b, -10, 'relief is kept back');
        state.time = 660; assert.ok(fav.impactOf({ a: 0, b: 10 }).b >= 10, 'he never comes back from the golf course');
        // Gabi: six up, one of them down, and every account is forgotten
        fresh({ gabi: 30, kevin: -30 }); owe('gabi'); state.favours.sore = [{ who: 'kevin', src: null }];
        fav.redeemFavour('gabi');
        const moved = PEOPLE.filter(p => p !== 'gabi').map(p => state.reputation[NAME_OF[p]] - (p === 'kevin' ? -30 : 0) + (p === 'wichtig' ? RIVAL_COST : 0));
        assert.deepEqual(moved.sort((a, b) => a - b), [-8, 6, 6, 6, 6, 6]);
        assert.deepEqual(state.favours.sore, []);
        // Markus: two things to choose from, neither of which he has
        fresh({ markus: 30 }); owe('markus'); state.inventory = [{ id: 'tape' }];
        fav.redeemFavour('markus');
        const { opts, type } = state.terminal.event;
        assert.equal(type, 'favour'); assert.equal(opts.length, 2);
        for (const o of opts) assert.equal(o.note, DB.items[o.item].use?.desc ?? t('favour.cupboard.tool'), 'nobody says what it is good for');
        assert.ok(!opts.some(o => o.item === 'tape')); assert.equal(state.favours.spent, null, 'opening it is not taking');
        const drawn = opts.map(o => o.item);
        fav.repaintDeskScene(); assert.deepEqual(state.terminal.event.opts.map(o => o.item), drawn, 'another language, another cupboard');
        for (let i = 0; i < 6; i++) { state.terminal.mode = 'idle'; state.activeEvent = false; fav.redeemFavour('markus'); assert.deepEqual(state.terminal.event.opts.map(o => o.item), drawn, 'a reload opens another cupboard'); }
        assert.deepEqual(calls.favours.at(-1), ['favour', 'markus', { pal: null, tell: 0 }], 'the cupboard is opened before anything is taken');
        fav.takeFromCupboard(opts[1].item);
        assert.deepEqual(calls.favours.at(-1), ['favour', 'markus', { pal: null, tell: 0, key: 'hook', cross: 'egon' }]);
        assert.deepEqual(state.inventory.map(i => i.id), ['tape', opts[1].item]);
        assert.deepEqual([state.al, state.favours.spent, state.favours.offer], [58, 'markus', null]);
        fav.takeFromCupboard(opts[0].item);
        assert.equal(state.inventory.length, 2, 'the second one as well');
    });

    await ok('One a day, only on the floor, and not for nothing', () => {
        fresh({ kevin: 30, chantal: 30 }); owe('kevin', 'chantal');
        state.terminal.mode = 'event'; fav.redeemFavour('kevin'); assert.equal(state.tickets, 5, 'redeemed over a scene');
        state.terminal.mode = 'idle'; state.tickets = 0;
        assert.equal(fav.favourBlocked('kevin').k, 'favour.tip.noTickets');
        state.al = 0; assert.equal(fav.favourBlocked('chantal').k, 'favour.tip.noAggro');
        state.tickets = 5; state.al = 40;
        fav.redeemFavour('kevin'); fav.closeFavour();
        assert.equal(fav.favourBlocked('chantal').k, 'favour.tip.spent');
        fav.redeemFavour('chantal'); assert.equal(state.al, 40, 'a second one the same day');
        // tomorrow it is still there
        const next = F.overnight(state.favours);
        assert.deepEqual([next.owed.map(e => e.who), next.spent, next.later, next.calm], [['chantal'], null, null, 0]);
    });

    await ok('The catch goes with an accomplice, and when a friend comes along', () => {
        fresh({ chantal: 92 }); owe('chantal'); fav.redeemFavour('chantal');
        assert.deepEqual([state.al, state.cr], [30, 50]);
        assert.equal(state.reputation.Gabi, -RIVAL_COST, 'the rival has noticed all the same');
        assert.deepEqual(calls.favours, [['favour', 'chantal', { pal: null, tell: 0, key: 'free', cross: 'gabi' }]]);
        assert.match(show(state.terminal.result.more[0]), /./);
        fresh({ chantal: 60, kevin: 60 }); owe('chantal'); fav.redeemFavour('chantal');
        assert.deepEqual([state.al, state.cr, state.reputation.Gabi], [30, 50, 0], 'two of them, a catch or a rival');
        assert.deepEqual(calls.favours, [['favour', 'chantal', { pal: 'kevin', tell: 0, key: 'duo', cross: null }]]);
        assert.deepEqual(calls.achs, ['ach_trio']);
        assert.equal(show(state.terminal.result.text), DB.favours.chantal.use[0].duo.kevin);
        assert.deepEqual(view.catchOf('chantal').pal, 'kevin');
        // whom he has annoyed anyway, the rival cost can be the last straw for
        fresh({ kevin: 30, elster: -30 }); owe('kevin'); fav.redeemFavour('kevin');
        assert.equal(state.terminal.result.moves[0].came, 'sore');
        assert.deepEqual(state.favours.sore, [{ who: 'elster', src: { helper: 'kevin' } }]);
    });

    await ok('The three badges: everybody once, two at a time, and a day among people who cannot stand him', () => {
        fresh({ kevin: 30 }); owe('kevin'); calls.achs = [];
        state.archive.favoursUsed = PEOPLE.filter(p => p !== 'kevin' && p !== 'gabi');
        fav.redeemFavour('kevin'); assert.deepEqual(calls.achs, [], 'one of them has not helped yet');
        fresh({ gabi: 30 }); owe('gabi'); state.archive.favoursUsed = PEOPLE.filter(p => p !== 'gabi');
        fav.redeemFavour('gabi'); assert.deepEqual(calls.achs, ['ach_favours']);
        // on another machine, too
        assert.deepEqual(fav.mergeArchives({ favoursUsed: ['kevin'] }, { favoursUsed: ['egon', 'kevin'] }).favoursUsed, ['kevin', 'egon']);
        const all = (v) => Object.fromEntries(PEOPLE.map(p => [p, v]));
        for (const [rep, outcome, want] of [[all(-20), 'survived', ['ach_hated']], [all(-20), 'fired', []], ...PEOPLE.map(p => [{ ...all(-90), [p]: -19 }, 'survived', []])]) {
            fresh(rep); calls.achs = []; fav.recordDayResult(outcome);
            assert.deepEqual(calls.achs, want);
        }
    });

    await ok('Egon opens a locked answer and nothing is used up', () => {
        fresh({ egon: 30 }); owe('egon'); state.inventory = [];
        const opt = { t: 'x', rem: 'tape', m: 5, r: 'y' }, ran = [];
        const desk = { ...fav, chooseOption(o, i) { ran.push([o, i]); } };
        state.terminal = { ...state.terminal, mode: 'event', event: { type: 'boss' } };
        assert.equal(desk.egonOpens(opt, 'boss'), true);
        assert.equal(desk.egonOpens({ t: 'x' }, 'boss'), false, 'an answer that needs nothing');
        assert.equal(desk.egonOpens(opt, 'party'), false, 'he is not at the gala');
        desk.chooseWithEgon(opt, 3);
        assert.deepEqual(ran, [[{ ...opt, req: undefined, rem: undefined }, 3]]);
        assert.deepEqual([state.al, state.favours.spent], [58, 'egon']);
        assert.deepEqual(calls.favours, [['help', 'egon', { pal: null, tell: 0, hook: true, item: 'tape', cross: 'chantal' }]]);
        assert.equal(desk.egonOpens(opt, 'boss'), false, 'twice on one day');
    });

    await ok('Frau Elster cancels what an answer cost, once, and not the last straw', () => {
        fresh({ elster: 30 }); owe('elster');
        const result = (undo) => { state.terminal = { ...state.terminal, mode: 'result', result: { undo, moves: [] } }; };
        result(null); assert.equal(fav.canVoid(), false, 'an answer that cost nothing');
        result({ a: 11, b: 7 }); assert.equal(fav.canVoid(), true);
        fav.voidResult();
        assert.deepEqual([state.al, state.cr, state.excusesLeft], [39, 43, 1]);
        assert.equal(state.terminal.result.voided, true);
        assert.deepEqual(calls.favours, [['help', 'elster', { pal: null, tell: 0, hook: true, cross: 'markus' }]]);
        assert.deepEqual(state.terminal.result.moves.map(m => m.id), ['markus']);
        assert.equal(fav.canVoid(), false);
        state.favours.spent = null; owe('elster'); assert.equal(fav.canVoid(), false, 'the same answer twice');
        fresh({ elster: 30 }); owe('elster'); result({ a: 11, b: 7 }); state.pendingEnd = { cause: 'rage' };
        assert.equal(fav.canVoid(), false, 'the day is already lost');
        state.pendingEnd = null;
        // the engine hands the card an undo only while no valve has gone off
        assert.match(srcOf('src/engine/engine_events.js'), /const voidable = undo\.a \+ undo\.b > 0 && !this\.state\.pendingEnd\s*&& saves === /);
    });

    await ok('An open account is settled the next morning, and by nobody else after a reload', () => {
        fresh({ chantal: -30, egon: -70 }); state.favours.sore = [{ who: 'chantal', src }, { who: 'egon', src }];
        fav.pickBill();
        const bill = state.favours.bill;
        assert.ok(['chantal', 'egon'].includes(bill.who)); assert.equal(bill.open, true);
        assert.deepEqual(bill.src, src);
        assert.equal(state.favours.sore.length, 1);
        assert.equal(fav.billDue(), true);
        // through a save and back
        const saved = F.mergeFavours(JSON.parse(JSON.stringify(state.favours)));
        assert.deepEqual(saved, state.favours);
        fav.openBill();
        assert.equal(state.terminal.event.type, 'bill');
        assert.ok(state.terminal.event.cause, 'nobody says what it is about');
        fav.payBill();
        assert.equal(fav.billDue(), false);
        assert.equal(state.terminal.result.kind, 'bill');
        assert.deepEqual(state.favours.hurt, [bill.who]);
        // broken pieces of a save fall back one by one
        const mended = F.mergeFavours({ owed: 'x', sore: [{ who: 'nobody' }, { who: 'gabi', src: null }], calm: 'late', bill: null, book: [] });
        assert.deepEqual([mended.owed, mended.sore, mended.calm, mended.book], [[], [{ who: 'gabi', src: null }], 0, {}]);
    });

    await ok('Each account costs what it says, harder the less they like him', () => {
        const pay = (who, rep, set = () => {}) => {
            fresh({ [who]: rep }); set(); state.favours.bill = { who, src: null, step: 0, open: true };
            fav.openBill(); fav.payBill(); return state;
        };
        for (const [step, rep] of [[0, -20], [1, -60], [2, -90]]) {
            assert.equal(F.billStep(rep), step);
            assert.equal(pay('kevin', rep).tickets, 5 + TAKES.kevin.tickets[step]);
            assert.equal(pay('chantal', rep).favours.heat, 600 + TAKES.chantal.heat[step]);
            assert.equal(pay('wichtig', rep).favours.watch, 600 + TAKES.wichtig.watch[step]);
            assert.equal(pay('egon', rep).favours.shut, TAKES.egon.shut[step]);
            assert.equal(pay('elster', rep, () => { state.excusesLeft = 3; }).excusesLeft, 3 - TAKES.elster.excuses[step]);
            assert.equal(pay('markus', rep, () => { state.inventory = ['tape', 'donut', 'hammer', 'master_key'].map(id => ({ id })); }).inventory.length, 4 - TAKES.markus.items[step]);
            assert.equal(pay('gabi', rep).reputation.Egon, -TAKES.gabi.rep[step]);
        }
        // what a story still needs stays where it is, however much he takes
        pay('markus', -90, () => { state.inventory = ['tape', 'master_key', 'contract', 'donut'].map(id => ({ id })); });
        assert.deepEqual(state.inventory.map(i => i.id), ['master_key', 'contract'], 'Markus has walked off with a step of a story');
        // nothing to take, and it costs something else
        assert.equal(pay('elster', -20, () => { state.excusesLeft = 0; }).cr, 60);
        assert.deepEqual(calls.favours, [['bill', 'elster', { tell: 0 }], ['bill', 'elster', { tell: 0, key: 'r0' }]]);
        assert.equal(pay('markus', -20).al, 60);
        pay('kevin', -20); assert.deepEqual(calls.favours.at(-1), ['bill', 'kevin', { tell: 0, key: 'r' }]);
        // aggro faster, the radar faster, and no item while Egon counts
        pay('chantal', -20); const calm = fav.impactOf({ a: 10, b: 10 });
        state.favours.heat = 0; const usual = fav.impactOf({ a: 10, b: 10 });
        assert.deepEqual(calm, { a: Math.ceil(usual.a * F.PRESSED), b: usual.b });
        pay('egon', -20); assert.equal(fav.itemsShut(), true);
        state.time = 12 * 60; assert.equal(fav.itemsShut(), false);
    });

    await ok('Somebody who owes him one settles it instead, and is still there for another day', () => {
        fresh({ chantal: -30, gabi: 30 }); owe('gabi'); state.favours.bill = { who: 'chantal', src: null, step: 0, open: true };
        fav.openBill();
        assert.deepEqual(state.terminal.event.opts.map(o => [o.action.fn, o.face]), [['payBill', undefined], ['avertBill', 'gabi']]);
        fav.avertBill('gabi');
        assert.deepEqual([state.favours.heat, state.favours.owed, state.favours.spent, state.favours.bill.open], [0, [], null, false]);
        assert.match(show(state.terminal.result.title), new RegExp(show({ k: 'favour.name.chantal' })), 'the card does not say with whom');
        assert.deepEqual(calls.favours, [['bill', 'chantal', { tell: 0 }], ['bill', 'chantal', { tell: 0, key: 'gabi', way: 0 }]], 'whose account it is, and who settles it');
        // whoever settles accounts today cannot do it for themselves
        fresh({ gabi: 25 }); owe('gabi'); state.favours.bill = { who: 'gabi', src: null, step: 0, open: true };
        fav.openBill(); assert.equal(state.terminal.event.opts.length, 1);
    });

    await ok('Each of them is told in two ways that take turns, and opened again it is the same one', () => {
        const again = (id, rep = 30) => { const { told } = state.archive; fresh({ [id]: rep }); state.archive.told = told; owe(id); };
        const which = (path) => state.terminal.result.text.ref.path[path];
        for (const id of ['kevin', 'chantal', 'wichtig', 'gabi']) {
            fresh(); const seen = [];
            for (let i = 0; i < 3; i++) { again(id); fav.redeemFavour(id); seen.push([which(1), state.terminal.result.title.ref.path[1], state.terminal.result.more[0].ref.path[1], calls.favours[0][2].tell]); }
            assert.deepEqual(seen, [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0]], id);
        }
        // the cupboard shows one way until something has been taken, after a reload too
        fresh(); again('markus'); state.archive.told['use/markus'] = 1;
        const title = () => state.terminal.event.title, second = DB.favours.markus.use[1];
        fav.redeemFavour('markus'); assert.equal(title(), second.title);
        state.terminal.mode = 'idle'; state.activeEvent = false; fav.redeemFavour('markus'); assert.equal(title(), second.title, 'a reload tells another story');
        assert.equal(calls.favours[0][2].tell, 1);
        fav.takeFromCupboard(state.terminal.event.opts[0].item);
        assert.equal(show(state.terminal.result.text), second.r); assert.equal(fav.tellOf('use', 'markus'), 0);
        // an account: open, open again, paid; and the peace of whoever settles the next one
        fresh({ egon: -30 }); const bill = { who: 'egon', src: null, step: 0, open: true };
        state.favours.bill = { ...bill }; fav.openBill(); fav.openBill(); assert.equal(title(), DB.favours.egon.bill[0].title); fav.payBill();
        state.favours.bill = { ...bill }; fav.openBill(); assert.equal(title(), DB.favours.egon.bill[1].title);
        owe('gabi'); state.archive.told['peace/gabi'] = 1; fav.avertBill('gabi');
        assert.equal(show(state.terminal.result.text), DB.favours.gabi.peace[1]);
        assert.deepEqual(calls.favours.at(-1), ['bill', 'egon', { tell: 1, key: 'gabi', way: 1 }]);
        assert.equal(fav.tellOf('bill', 'egon'), 0); assert.equal(fav.tellOf('peace', 'gabi'), 0);
        // and across two machines the one that has told more
        assert.deepEqual(fav.mergeArchives({ told: { 'use/kevin': 3 } }, { told: { 'use/kevin': 1, 'bill/egon': 2 } }).told, { 'use/kevin': 3, 'bill/egon': 2 });
    });

    await ok('Whatever a card says is recorded, whatever is recorded is said, and the hours stand beside it', async () => {
        const { favourLines } = await import('./voice-text.mjs');
        const said = new Set(), facts = [], early = [];
        const listen = (kind) => {
            for (const { lines, kind: as } of spoken) { assert.equal(as, 'favours', `${kind} is read under another switch`); lines.forEach(l => said.add(l)); }
            facts.push(...(state.terminal.result?.facts ?? []).map(show));
        };
        /** What came out was asked for while the scene before it still stood. */
        const wasAhead = (id) => { const { text, more } = state.terminal.result; for (const line of [text, ...more].map(show)) if (!ahead.includes(line)) early.push(`${id}: ${line}`); };
        for (const id of PEOPLE) for (const tell of [0, 1]) {
            const set = (rep) => { fresh(rep); state.archive.told = Object.fromEntries(PEOPLE.flatMap(p => ['use', 'bill', 'peace'].map(k => [`${k}/${p}`, tell]))); };
            for (const pal of [undefined, null, ...FRIENDS[id]]) {
                if (id === 'egon') continue;
                set({ [id]: pal === undefined ? 30 : 92, ...(pal ? { [pal]: 60 } : {}) }); owe(id);
                if (id === 'elster') {
                    state.terminal = { ...state.terminal, mode: 'result', result: { text: { ref: { i: 'cof_gabi_sad_2b', path: ['opts', 0, 'r'] } }, undo: { a: 11, b: 7 }, moves: [] } };
                    fav.voidResult();
                    assert.deepEqual(state.narratable, [state.terminal.result.text, ...state.terminal.result.more].map(show), 'the button leaves out half of the card');
                } else {
                    fav.redeemFavour(id);
                    if (id === 'markus') { fav.takeFromCupboard(state.terminal.event.opts[0].item); wasAhead(id); }
                }
                listen(id);
            }
            for (const how of ['r', 'r0', ...PEOPLE.filter(p => p !== id)]) {
                set({ [id]: -30 }); state.excusesLeft = how === 'r0' ? 0 : 2; state.inventory = how === 'r0' ? [] : [{ id: 'tape' }, { id: 'donut' }];
                state.favours.bill = { who: id, src: null, step: 0, open: true };
                const peace = PEOPLE.includes(how);
                if (peace) owe(how);
                fav.openBill(); if (peace) fav.avertBill(how); else fav.payBill();
                wasAhead(id); listen(id);
            }
        }
        const recorded = favourLines(DB.favours).map(([, text]) => text);
        assert.deepEqual([...said].filter(t => !recorded.includes(t)), [], 'read out, and nobody records it');
        assert.deepEqual(recorded.filter(t => !said.has(t)), [], 'recorded, and nobody reads it out');
        assert.deepEqual(early, [], 'not fetched while the scene before it is read');
        for (const text of [...said, ...facts]) assert.ok(text && !/[{}]/.test(text), text);
        // until when, and which things
        const until = (h) => show({ k: 'favour.clock', v: { at: h } });
        fresh({ kevin: 30 }); owe('kevin'); fav.redeemFavour('kevin');
        assert.match(show(state.terminal.result.facts[0]), new RegExp(until('12:00')));
        fresh({ egon: -90 }); state.favours.bill = { who: 'egon', src: null, step: 0, open: true }; fav.openBill(); fav.payBill();
        assert.match(show(state.terminal.result.facts[0]), new RegExp(t('favour.closing')));
        fresh({ markus: -60 }); state.inventory = [{ id: 'tape' }, { id: 'donut' }]; state.favours.bill = { who: 'markus', src: null, step: 0, open: true }; fav.openBill(); fav.payBill();
        for (const id of ['tape', 'donut']) assert.ok(show(state.terminal.result.facts[0]).includes(DB.items[id].name));
        // both looks show them
        for (const f of ['ResultView', 'stage/StageResult']) assert.match(srcOf(`src/components/${f}.svelte`), /\{#each view\.facts \?\? \[\] as fact\}/, f);
    });

    await ok('What is open waits for the next day, and a week begins with a clean sheet', () => {
        fresh({ kevin: 30, egon: -40 }); owe('kevin'); state.favours.sore = [{ who: 'egon', src }];
        const end = {}; fav.keepFavours(end);
        assert.deepEqual(state.archive.desk.owed.map(e => e.who), ['kevin']);
        assert.equal(state.archive.desk.bill.who, 'egon');
        state.favours = F.freshFavours(); fav.favoursForDay();
        assert.deepEqual([state.favours.owed.map(e => e.who), state.favours.bill?.who], [['kevin'], 'egon']);
        // a day begun again begins the same
        fav.redeemFavour('kevin'); fav.favoursForDay();
        assert.deepEqual(state.favours.owed.map(e => e.who), ['kevin']);
        fav.favoursForWeek();
        assert.deepEqual([state.favours.owed, state.favours.bill], [[], null]);
        // and a week over leaves the day mode's own alone
        state.week.active = true; state.favours.owed = [{ who: 'gabi', src: null }];
        fav.keepFavours();
        assert.deepEqual(state.archive.desk.owed.map(e => e.who), ['kevin']);
        state.week.active = false;
        // every way into a run and out of it knocks
        const at = (f, name) => { const s = srcOf(f), i = s.search(new RegExp(`\\n[ \\t]+${name}: ?(?:async )?function`)); assert.ok(i > 0, name); return s.slice(i, s.indexOf('\n    },', i)); };
        const CORE = 'src/engine/engine_core.js', WEEK = 'src/engine/engine_week.js', EV = 'src/engine/engine_events.js';
        for (const [f, name, call] of [[CORE, 'setDifficulty', 'favoursForDay'], [CORE, 'softReset', 'favoursForDay'], [CORE, 'finishGame', 'keepFavours'],
            [CORE, 'reset', 'openBill'], [WEEK, 'startWeek', 'favoursForWeek'], [WEEK, 'finishWeek', 'keepFavours'], [EV, 'finishParty', 'keepFavours']])
            assert.match(at(f, name), new RegExp(`${call}\\?*\\.?\\(`), `${name}() does not call ${call}()`);
        assert.match(srcOf(WEEK), /this\.pickBill\?\.\(\)/);
    });

    await ok('A save from before the favours gets an empty ledger, not the one on screen', () => {
        fresh({ kevin: 30 }); owe('kevin');
        const day = JSON.parse(JSON.stringify(snapshotDay(state)));
        assert.ok(day.favours, 'the day is saved without its favours');
        delete day.favours;
        fav.applyRestoredDay(day);
        assert.deepEqual(state.favours, F.freshFavours());
    });

    await ok('The faces hang where the favour helps, and the key goes from one to the next', () => {
        fresh({}); state.favours.owed = PEOPLE.map(who => ({ who, src: null }));
        const faces = view.favourFaces();
        assert.deepEqual(faces.map(f => [f.who, f.spot, f.tone]), [['kevin', 'tickets', 'owes'], ['chantal', 'aggro', 'owes'], ['wichtig', 'radar', 'owes'], ['gabi', 'team', 'owes'], ['markus', 'backpack', 'owes']],
            'Egon and Frau Elster offer themselves where they are needed');
        for (const f of faces) assert.ok(f.sign && f.img && f.name, f.who);
        fresh({}); owe('kevin', 'gabi');
        const seen = [];
        for (let i = 0; i < 3; i++) { fav.favourKey(); seen.push(state.favourTip); }
        assert.deepEqual(seen, ['kevin-owed', 'gabi-owed', null]);
        Object.assign(state.favours, { heat: 700, shut: 720, later: { who: 'kevin', at: 700, tickets: 1 } });
        assert.deepEqual(view.favourFaces().filter(f => f.kind).map(f => [f.who, f.kind, f.spot, f.tone]),
            [['kevin', 'later', 'tickets', 'bad'], ['chantal', 'heat', 'aggro', 'bad'], ['egon', 'shut', 'backpack', 'bad']]);
        assert.equal(new Set(view.favourFaces().map(f => f.key)).size, view.favourFaces().length, 'two faces under one key');
        for (const [key, on] of [['isPartyMode', true], ['tutorialStep', 3], ['stageWatching', 'og2']]) {
            const was = state[key]; state[key] = on; assert.deepEqual(view.favourFaces(), [], key); state[key] = was;
        }
        fresh({}); assert.equal(fav.favourKey(), false);
    });

    await ok('Both looks show the faces, the moves and the cancelled result', () => {
        for (const f of ['StatsHeader', 'stage/StageHud']) for (const spot of ['tickets', 'aggro', 'radar']) {
            const s = srcOf(`src/components/${f}.svelte`);
            assert.ok(s.includes(`spot="${spot}"`) || s.includes(`spot: '${spot}'`), `${f}: nobody hangs at ${spot}`);
        }
        const panel = srcOf('src/components/FavourPanel.svelte');
        for (const spot of ['team', 'backpack']) assert.ok(panel.includes(`facesAt('${spot}')`) && panel.includes(`spot="${spot}"`), spot);
        for (const id of ['px-team-face', 'px-bag-face']) assert.match(panel, new RegExp(`length && free\\}<div id="${id}"`), `${id} hangs over the phone`);
        for (const f of ['ResultView', 'stage/StageResult']) assert.match(srcOf(`src/components/${f}.svelte`), /<ResultPills [^>]*moves=\{view\.moves\} voided=\{view\.voided\}[\s\S]*<VoidButton \/>/, f);
        for (const f of ['EmailView', 'stage/StageMail']) assert.match(srcOf(`src/components/${f}.svelte`), /<ResultPills [^>]*moves=\{outcome\.moves\}/, f);
        assert.match(srcOf('src/components/PhoneView.svelte'), /<ResultPills moves=\{msg\.moves\}/);
        // the freed answer is pressed through Egon in both, and an account is not an answer of the pools
        const event = srcOf('src/components/EventView.svelte');
        assert.match(event, /press: \(\) => \(egon \? engine\.chooseWithEgon\(opt, index\) : engine\.chooseOption\(opt, index\)\)/);
        for (const s of [event, srcOf('src/components/stage/StageEvent.svelte')]) assert.match(s, /onclick=\{o\.press\}/);
        for (const type of ['bill', 'favour']) assert.match(event, new RegExp(`\\n\\s+${type}: +\\{ name: 'event\\.type\\.${type}'`));
        const page = srcOf('index.html');
        for (const id of ['favour-row', 'panel-favours', 'favour-tip-root', 'team-grid']) {
            assert.ok(page.includes(`id="${id}"`), id);
            assert.ok(srcOf('src/main.js').includes(`getElementById('${id}')`), id);
        }
    });

    await ok('The favours\' key reaches through nothing', () => {
        const keys = srcOf('src/engine.js');
        const at = keys.indexOf("keyBinds.favour?.toLowerCase()");
        assert.ok(at > 0);
        const block = keys.slice(at, keys.indexOf('favourKey()', at));
        for (const guard of ['windowOverTerminal()', 'isEmailOpen', "classList.contains('overflow-hidden')"]) assert.ok(block.includes(guard), guard);
        // the confirm key redeems before it goes on, and Escape shuts the card first
        const go = keys.indexOf('[data-favour-go]');
        assert.ok(go > 0 && go < keys.indexOf('// C: accept the phone notification'));
        assert.ok(keys.indexOf('engine.state.favourTip = null;') < keys.indexOf("engine.state.stageWatching) {"));
        // whatever the terminal shows next, the card beside a face is gone
        assert.match(srcOf('src/engine/engine_ui.js'), /this\.state\.favourTip = null;/);
    });

    await ok('The board: seven threads, each at a pin of its own, on every window', async () => {
        const { AT, TILT, spotOf, unitOf, PHOTO, NARROW, ROWS } = await import('../src/components/team/board.js');
        const all = ['mueller', ...PEOPLE].sort();
        assert.deepEqual(Object.keys(AT).sort(), all); assert.deepEqual(Object.keys(TILT).sort(), all);
        for (const [w, h] of [[860, 760], [700, 520], [1040, 800], [336, 490], [360, 525], [560, 736]]) {
            const u = unitOf(w, h), at = all.map(id => [id, ...spotOf(id, w, h)]);
            for (const [id, x, y] of at) assert.ok(x - PHOTO / 2 * u >= 6 * u && x + PHOTO / 2 * u <= w - 6 * u && y > 15 * u && y + 26 * u < h - 2 * u, `${id} hangs over the frame at ${w}x${h}`);
            for (const [a, ax, ay] of at) for (const [b, bx, by] of at) if (a < b)
                assert.ok(Math.abs(ax - bx) >= (PHOTO - 1) * u || Math.abs(ay - by) >= 40 * u, `${a} hangs over ${b} at ${w}x${h}`);
        }
        assert.ok(NARROW < ROWS);
        // everything the old cards said is still said
        const view = srcOf('src/components/TeamView.svelte') + srcOf('src/components/team/TeamFile.svelte');
        for (const key of ['team.title', 'team.subtitle', 'team.close', 'team.reprimanded', 'team.todayChange', 'team.wonOver', 'team.houseWon', 'favour.file.next'])
            assert.ok(view.includes(`'${key}'`), key);
        assert.ok(view.includes('member.char.role') && view.includes('member.char.desc'));
    });

    await ok('The board and the case of the achievements are light, and what lies on them stands out', async () => {
        // Brown cork in dark wood and bordeaux felt made new windows look like
        // an old game. What a light ground costs is contrast, so both are held:
        // the grounds from below, and everything drawn on them against them.
        const { CORK, FRAME, YARN } = await import('../src/components/team/board.js');
        const lum = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
        const light = (hex) => 116 * Math.cbrt(lum(hex)) - 16;
        const against = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
        assert.ok(light(CORK.ground) >= 70, 'the cork is dark again');
        for (const col of [FRAME.face, FRAME.lit, FRAME.dim]) assert.ok(light(col) >= 40, `the frame ${col} is dark again`);
        for (const [kind, { col }] of Object.entries(YARN)) assert.ok(against(col, CORK.ground) >= 3, `the thread "${kind}" sinks into the cork`);
        const css = srcOf('src/components/ArchiveView.svelte'), sheet = srcOf('src/components/archive/ArchiveSheet.svelte');
        const hexes = (src, rule) => { const m = src.match(rule); assert.ok(m, `${rule} finds nothing`); return m[0].slice(m[0].indexOf('background:')).split(';')[0].match(/#[0-9a-f]{6}/g); };
        const grounds = [...hexes(css, /\.archive-px \.felt \{[^}]*\}/), ...hexes(css, /\.archive-classic \.felt \{[^}]*\}/)];
        assert.equal(grounds.length, 3);
        const [star, off] = css.match(/\n    \.grade \{[^}]*color: (#\w{6});[^}]*--off: (#\w{6});/).slice(1);
        const [plate, words] = css.match(/\.archive \.miss \.plate \{ background: (#\w{6}); color: (#\w{6}); \}/).slice(1);
        for (const ground of grounds) {
            assert.ok(light(ground) >= 45, `the lining ${ground} is dark again`);
            assert.ok(against(star, ground) >= 3, `the stars sink into ${ground}`);
            assert.ok(against(off, ground) >= 1.9, `nobody sees on ${ground} that a star is missing`);
            assert.ok(sheet.includes(ground), `the sheet lays the achievement on something else than ${ground}`);
        }
        assert.ok(against(words, plate) >= 4.5, 'the name of what is still missing cannot be read');
        // The trophies' shelf wears the same petrol: most of them are gold, and
        // on dark gold they went under. So does the sheet beside it. It is the
        // hue that tells them apart, dark gold is no darker than petrol.
        const shelf = [...css.matchAll(/\.unit\.trophies \{ --wall: ([^;]+);/g)].map(m => m[1].match(/#[0-9a-f]{6}/g));
        const lying = ['px', 'classic'].map(look => hexes(srcOf('src/components/Sheet.svelte'), new RegExp(`\\.sheet-${look} :global\\(:where\\(\\.show\\.trophy\\)\\) \\{[^}]*\\}`)));
        assert.equal(shelf.length, 2);
        for (const wall of [...shelf, ...lying]) {
            assert.ok(light(wall[0]) >= 45, `the trophies stand before ${wall[0]}, which is dark again`);
            for (const col of wall) assert.ok(parseInt(col.slice(5), 16) - parseInt(col.slice(1, 3), 16) >= 60, `a golden trophy sinks into ${col}`);
        }
        assert.match(srcOf('src/components/ItemFacts.svelte'), /\{ trophy: item\.quest \}/);
        // The chronicle and the machine on the third floor were the last two in
        // dark wood and bordeaux. Their colours stand once in the component,
        // both looks draw with them, and the house paints the machine alike.
        const own = (file, cls) => { const m = srcOf(`src/components/${file}.svelte`).match(new RegExp(`\\n    \\.${cls} \\{([^}]*)\\}`)); assert.ok(m, `${file} has no .${cls} with its colours`); return Object.fromEntries([...m[1].matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map(x => [x[1], x[2]])); };
        const book = own('LoreView', 'book'), box = own('VendingView', 'glass'), stage = srcOf('src/stage.css');
        for (const [col, name] of [[book.cloth, 'chronicle'], [box.case, 'machine']]) assert.ok(light(col) >= 45, `the ${name} is dark again`);
        for (const [ink, ground, least] of [['#ffffff', book.cloth, 4.5], [book.gold, book.cloth, 3], [book.ink, book.page, 4.5], [book.head, book.page, 4.5], [book.head, book['page-dim'], 4.5], [book.aside, book.page, 4.5],
            ['#ffffff', box.cell, 4.5], ['#ffffff', box.empty, 4.5], ['#ffffff', box.back, 4.5], ['#14141f', box.tag, 4.5], ['#14141f', box['coil-dim'], 4.5]])
            assert.ok(against(ink, ground) >= least, `${ink} cannot be read on ${ground}`);
        const [ours, theirs] = [stage.split('\n').filter(l => /\.book/.test(l)).join(), stage.split('\n').filter((l, i, all) => all.slice(Math.max(0, i - 4), i + 1).some(x => x.includes('vending-title'))).join()];
        for (const [part, has, look] of [[ours, book, /var\(--(?!px-)([\w-]+)/g], [theirs, box, /var\(--(?!px-)([\w-]+)/g]]) {
            const used = [...part.matchAll(look)].map(m => m[1]);
            assert.ok(used.length >= 4, 'the pixel look has colours of its own again');
            for (const name of used) assert.ok(has[name], `the pixel look asks for --${name}, which nobody sets`);
        }
        const house = srcOf('stage/src/art/furniture.js');
        assert.ok(house.includes(`box(x, t, SNACK.w, SNACK.h, '${box.case}')`) && house.includes(`glass: '${box.back}'`), 'the machine in the house is another one than in its window');
        // the one that is picked is dark, and its missing stars are lighter there
        const picked = hexes(css, /\.felt \.picked \{[^}]*\}/)[0], there = css.match(/\.felt \.picked \.grade \{ --off: (#\w{6})/)[1];
        assert.ok(against(star, picked) >= 3 && against(there, picked) >= 1.9);
        // and a star takes that colour
        assert.match(srcOf('src/components/archive/Stars.svelte'), /\.off \{ background: var\(--off,/);
    });
}

// ------------------------------------------------ the review before 8.1
console.log('The review before 8.1:');
{
    const { favour } = await import('../src/engine/engine_favours.js');
    const F = await import('../src/engine/favours.js');
    const srcOf = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
    /** The engine as it is composed, with a terminal and a log that remember. */
    const run = {
        ...engine, ...favour, lesson: null, log: ui.log, floating: [],
        _setTerminal(cls, extra) { state.terminal = { ...state.terminal, event: null, result: null, ...extra }; },
        setTerminalIdle() { this._setTerminal('', { mode: 'idle' }); this.saveDay(); },
        updateUI() { this.checkEndConditions(); }, narrate() {}, narrateWindow() {}, loadAhead() {}, stageFavour() {}
    };
    const day = (more = {}) => {
        resetState(); openOverlays.clear();
        for (const c of DB.chars) if (!c.player) state.reputation[c.name] = 0;
        Object.assign(state, { time: 600, tickets: 2, al: 40, cr: 40, fl: 0, logEntries: [], lastLogMsg: null, terminal: { ...state.terminal, mode: 'idle', event: null, result: null } }, more);
        state.archive.desk = null; state.archive.favoursUsed = []; state.archive.told = {};
    };
    const owed = (...ids) => { state.favours.owed = ids.map(who => ({ who, src: null })); };

    await ok('The start screen parks no day: what was parked there stays', () => {
        day();
        const parked = JSON.stringify({ time: 900, tickets: 4, savedAt: 1 });
        store.set(KEYS.dayState, parked);
        for (const id of ui.STARTUP_OVERLAYS) {
            openOverlays.add(id);
            engine.saveDay();
            assert.equal(store.get(KEYS.dayState), parked, `${id}: an untouched day was written over the parked one`);
            openOverlays.delete(id);
        }
        engine.saveDay();
        assert.notEqual(store.get(KEYS.dayState), parked, 'a day that runs is not saved');
        // and the button that did it is locked where it leads to where one is
        const html = srcOf('index.html'), open = srcOf('src/engine/engine_ui.js');
        assert.match(html, /<button id="btn-main-menu" data-action="returnToMenu"/);
        assert.match(open, /\['btn-main-menu', starting\]/);
    });

    await ok('What a scene leaves in the career is on disk with the day', () => {
        for (const week of [false, true]) {
            day();
            store.delete(KEYS.archive);
            if (week) engine.startWeek('normal');
            store.delete(KEYS.archive);
            state.archive.seenEvents = ['cof_note'];
            engine.saveDay();
            assert.deepEqual(JSON.parse(store.get(KEYS.archive) ?? '{}').seenEvents, ['cof_note'], week ? 'week' : 'day');
        }
    });

    await ok('What another tab has written into the career is taken in', () => {
        day();
        let heard = null;
        const was = globalThis.addEventListener;
        globalThis.addEventListener = (kind, fn) => { if (kind === 'storage') heard = fn; };
        try { engine.followOtherTabs(); } finally { globalThis.addEventListener = was; }
        state.archive = freshArchive();
        Object.assign(state.archive, { items: ['donut'], repAt: 1 });
        state.archive.stats.daysSurvived = 2;
        const theirs = { ...freshArchive(), items: ['donut', 'tape'], achievements: ['ach_ninja'], repAt: 9, reputation: { Kevin: 55 } };
        theirs.stats = { ...theirs.stats, daysSurvived: 3 };
        heard({ key: KEYS.dayState, newValue: '{}' });
        assert.deepEqual(state.archive.items, ['donut'], 'another key moved the career');
        heard({ key: KEYS.archive, newValue: JSON.stringify(theirs) });
        engine.saveSystem();
        const disk = JSON.parse(store.get(KEYS.archive));
        assert.deepEqual([disk.items, disk.achievements, disk.stats.daysSurvived, disk.reputation.Kevin], [['donut', 'tape'], ['ach_ninja'], 3, 55]);
        assert.match(srcOf('src/engine/engine_core.js'), /this\.followTab\?\.\(\);\n\s*this\.followOtherTabs\(\);/);
    });

    await ok('An imported save replaces the career and marks nothing as new', () => {
        const src = srcOf('src/engine/engine_ui.js'), at = src.slice(src.indexOf('performImport: function'));
        assert.match(at, /deepMerge\(freshArchive\(\), archive\)/, 'the import mixes with the career it replaces');
        assert.match(at, /mergedArchive\.viewed = \{ \.\.\.viewedOf\(archive\) \}/, 'an import from before 8.1 comes up with every mark');
    });

    await ok('The day\'s curve begins with what the day begins with', () => {
        const first = () => [state.statHistory.length, state.statHistory[0]];
        day();
        engine.setDifficulty('hard'); clearTimeout(state.bootTimer);
        assert.deepEqual(first(), [1, { m: 480, l: 0, a: 0, b: 0, tk: 2 }], 'a hard day');
        engine.softReset();
        assert.deepEqual(first()[1], { m: 480, l: 0, a: 0, b: 0, tk: 2 }, 'the same day begun again');
        day({ time: 480, al: 0, cr: 0, tickets: 0 }); engine.startWeek('hard');
        assert.deepEqual(first(), [1, { m: 480, l: 0, a: Math.round(state.al), b: 0, tk: state.tickets }], 'a week');
        Object.assign(state, { time: 990, tickets: 7, al: 60, cr: 50, fl: 55 });
        engine.advanceWeekNight();
        assert.ok(state.al > 0 && state.tickets > 0, 'the night carried nothing');
        assert.deepEqual(first(), [1, { m: 480, l: 55, a: Math.round(state.al), b: Math.round(state.cr), tk: state.tickets }], 'the morning after');
    });

    await ok('An evening\'s page tells that evening, not the week', async () => {
        await ensure('diary');
        const { factsOf } = await import('../src/engine/engine_diary.js');
        day(); engine.startWeek('normal');
        for (const id of ['boss_flood', 'boss_fire', 'srv_a', 'srv_b']) state.usedIDs.add(id);
        state.inventory = [{ id: 'kevin_ram' }, { id: 'corp_chronicles' }];
        state.achievements = ['ach_mentor', 'ach_ninja'];
        let facts = factsOf(state, 'WIN');
        assert.deepEqual([facts.boss, facts.server, facts.events, facts.ach('ach_mentor'), facts.item('corp_chronicles')], [2, 2, 4, true, true], 'the first evening');
        engine.advanceWeekNight();
        state.usedIDs.add('cof_note'); state.achievements = ['ach_mentor', 'ach_ninja'];
        facts = factsOf(state, 'WIN');
        assert.deepEqual([facts.boss, facts.server, facts.events], [0, 0, 1], 'Monday\'s scenes on Tuesday\'s page');
        assert.deepEqual([facts.ach('ach_mentor'), facts.item('corp_chronicles'), facts.items], [false, false, 2], 'Monday\'s find on Tuesday\'s page');
        assert.equal(facts.ach('ach_ninja'), true, 'what he did today as well is gone');
        state.achievements = [];             // on Tuesday nothing of the kind
        engine.advanceWeekNight();
        state.achievements = ['ach_mentor'];
        assert.equal(factsOf(state, 'WIN').ach('ach_mentor'), false, 'on Wednesday it is news again');
        // and it comes back out of a save the same
        const saved = JSON.parse(JSON.stringify(snapshotDay(state)));
        assert.deepEqual([saved.dawnScenes, saved.dawnTold], [5, ['ach_mentor']]);
    });

    await ok('Two outcomes alike are two lines when each tells a point of the curve', () => {
        day();
        const line = { k: 'log.nothingUp' };
        for (let i = 0; i < 2; i++) { engine.recordStatPoint(); run.log(line, '', true); }
        assert.deepEqual(state.logEntries.map(e => e.point), [state.statHistory.length - 2, state.statHistory.length - 1]);
        run.log(line); run.log(line);
        assert.equal(state.logEntries.length, 2, 'the same line hammered in fills the log again');
    });

    await ok('An item on the day\'s last result leaves it standing, and the night carries what it changed', async () => {
        await ensure('items', 'special');
        day(); engine.startWeek('normal');
        Object.assign(state, { time: 991, al: 80, cr: 20, tickets: 1, lunchDone: true, inventory: [{ id: 'donut' }], activeEvent: true, terminal: { ...state.terminal, mode: 'result', result: {} } });
        let over = 0;
        const it = { ...run, finishGame() { over++; } };
        it.checkEndConditions();
        const before = state.pendingEnd;
        assert.equal(before?.isNight, true);
        const sleep = before.night.sleep;
        it.askUseItem('donut', true);
        assert.equal(over, 0, 'the last result was cut off');
        assert.ok(state.al < 80, 'the doughnut did nothing');
        assert.equal(state.pendingEnd.night.alBefore, state.al, 'the night still carries the aggro from before it');
        assert.equal(state.pendingEnd.night.sleep, sleep, 'another line about the night was drawn');
        // a run that is lost keeps the figures it was lost with
        Object.assign(state, { pendingEnd: { cause: 'rage', isWin: false }, inventory: [{ id: 'donut' }], al: 100 });
        it.askUseItem('donut', true);
        assert.deepEqual([state.al, state.inventory.length, over], [100, 1, 0]);
        // and one that the item itself brings about still ends the day
        const voodoo = Object.entries(DB.items).find(([, i]) => i.use?.b > 0)[0];
        Object.assign(state, { pendingEnd: null, time: 700, cr: 98, al: 20, tickets: 1, chefWarningReceived: true, inventory: [{ id: voodoo }], itemCooldowns: {} });
        it.askUseItem(voodoo, true);
        assert.equal(over, 1, 'the end the item caused is stranded');
        // Friday's meeting, begun late, is not over because somebody ate
        Object.assign(state, { pendingEnd: null, time: 1000, cr: 10, al: 60, meetingDone: true, activeEvent: true, inventory: [{ id: 'donut' }], terminal: { ...state.terminal, mode: 'event' } });
        state.week.dayIndex = 5;
        it.askUseItem('donut', true);
        assert.deepEqual([over, state.pendingEnd], [1, null], 'the week ended in the middle of its meeting');
        engine.endWeek();
    });

    await ok('A lost run is over before lunch and before the meeting', async () => {
        for (const [what, fn] of [['lunch', 'triggerLunch'], ['the meeting', 'triggerMeeting']]) {
            day({ pendingEnd: { cause: 'chef', isWin: false } });
            let over = 0;
            calls.terminal = null;
            await ({ ...engine, finishGame() { over++; } })[fn]();
            assert.deepEqual([over, calls.terminal, state.meetingDone], [1, null, false], `${what} is still played`);
        }
    });

    await ok('An action pressed on the morning screen begins the day properly first', async () => {
        await ensure('coffee', 'bossfights', 'reputation', 'sidequests', 'favours');
        const real = Math.random;
        day({ terminal: { ...state.terminal, mode: 'morning' } });
        state.favours.bill = { who: 'gabi', src: null, step: 0, open: true };
        const seen = [];
        const it = { ...run, renderTerminal(ev, type) { seen.push(type); }, handleSideQuest() { seen.push(state.terminal.mode); } };
        await it.trigger('coffee');
        assert.deepEqual([seen, state.currentEventType], [[], 'bill'], 'the account was put off');
        day({ terminal: { ...state.terminal, mode: 'morning' } });
        Math.random = () => 0.99;
        try { await it.trigger('sidequest'); } finally { Math.random = real; }
        assert.deepEqual(seen, ['idle'], 'the chat rings beside a morning screen with its button');
        // and the button of a screen a chat came over does nothing
        day({ activeEvent: true, currentPhoneEvent: { id: 'sq_x' }, terminal: { ...state.terminal, mode: 'result' } });
        it.reset();
        assert.equal(state.activeEvent, true);
    });

    await ok('A colleague moved twice has one pill, with what came of it', () => {
        for (const [id, rep] of [['gabi', 30], ['kevin', 30]]) {
            day(); state.reputation[F.NAME_OF[id]] = rep; owed(id);
            run.redeemFavour(id);
            const { moves } = state.terminal.result, names = moves.map(m => m.name);
            assert.equal(new Set(names).size, names.length, `${id}: ${names}`);
            assert.ok(moves.every(m => m.d || m.came), 'a pill without anything on it');
        }
        // Gabi: +6 for everybody, -6 for Dr. Wichtig on top
        day(); state.reputation.Gabi = 95; owed('gabi'); run.redeemFavour('gabi');
        assert.equal(state.terminal.result.moves.find(m => m.id === 'wichtig'), undefined, 'plus six and minus six is nothing to show');
        // Frau Elster cancels an answer that had moved Markus already
        day(); owed('elster');
        state.terminal = { ...state.terminal, mode: 'result', result: { text: null, undo: { a: 8, b: 0 }, moves: [{ name: 'Markus', id: 'markus', d: 5, came: null }] } };
        run.voidResult();
        assert.deepEqual(state.terminal.result.moves.map(m => [m.name, m.d]), [['Markus', -1]]);
        assert.match(srcOf('src/components/ResultPills.svelte'), /\{#each faces as face, i \(i\)\}/);
    });

    await ok('The favour of the day is spent after a resume as well, and who plays golf is remembered', () => {
        day(); owed('kevin', 'gabi'); state.tickets = 5;
        run.redeemFavour('kevin'); run.closeFavour();
        assert.equal(run.favourUsable('gabi'), false);
        // every field of a full ledger comes through the save
        Object.assign(state.favours, { along: 'markus', book: { egon: { src: null, d: -5 } }, bill: { who: 'egon', src: null, step: 1, open: false }, offer: ['tape'], calm: 1, heat: 2, watch: 3, shut: 4, sore: [{ who: 'egon', src: null }], hurt: ['egon'], later: { who: 'kevin', at: 5, tickets: 1 } });
        const full = JSON.parse(JSON.stringify(state.favours));
        for (const [key, value] of Object.entries(full)) assert.notDeepEqual(value, F.freshFavours()[key], `${key} is not tried here`);
        assert.deepEqual(JSON.parse(JSON.stringify(F.mergeFavours(full))), full, 'a field of the ledger is lost in the save');
        engine.applyRestoredDay(JSON.parse(JSON.stringify(snapshotDay(state))));
        assert.equal(run.favourUsable('gabi'), false, 'a second favour after the resume');
        assert.deepEqual([F.mergeFavours({ spent: 'nobody' }).spent, F.mergeFavours({ spent: {} }).spent], [null, null]);
    });

    await ok('A day begun again begins with the account it began with', () => {
        day();
        state.archive.desk = { at: 1, owed: [], sore: [], book: {}, bill: { who: 'kevin', src: null, step: 0, open: true } };
        run.favoursForDay();
        run.openBill(); run.payBill();
        assert.equal(state.favours.bill.open, false);
        assert.equal(state.archive.desk.bill.open, true, 'settled in the archive as well');
    });

    await ok('A letter that runs out obeys the golf hour and the second chair', async () => {
        await ensure('emails');
        for (const [more, want] of [[{ calm: 660 }, 0], [{ watch: 660 }, 15], [{}, 10]]) {
            day({ cr: 20, isEmailOpen: true, email: DB.emails[0] });
            Object.assign(state.favours, more);
            const it = { ...run, updateUI() {} };
            it.resolveEmail(null, true);
            assert.equal(state.cr, 20 + want, JSON.stringify(more));
            assert.equal(state.emailOutcome?.b, want);
            clearTimeout(state.emailTimer); state.isEmailOpen = false; state.emailOutcome = null;
        }
    });

    await ok('A ticket on hold comes back the same day or not at all', () => {
        for (const [time, back] of [[14 * 60 + 30, true], [14 * 60 + 31, false]]) {
            day({ time, tickets: 5 }); owed('kevin'); run.redeemFavour('kevin');
            assert.equal(!!state.favours.later, back, `redeemed at ${time}`);
            assert.equal(state.terminal.result.facts.some(f => f.k === 'favour.fact.notToday'), !back);
        }
        assert.match(srcOf('tools/favour-bot.mjs'), /hook\.tickets && s\.time \+ hook\.after <= CLOSING/);
    });

    await ok('With a full backpack Markus offers what stays outside the ten, or nothing', () => {
        const plain = Object.keys(DB.items).filter(id => !DB.items[id].keep && !DB.items[id].quest), stay = F.CUPBOARD.filter(id => DB.items[id].keep);
        assert.ok(stay.length && stay.length < F.CUPBOARD.length);
        day(); state.inventory = Array.from({ length: 10 }, () => ({ id: plain[0] })); owed('markus');
        for (let i = 0; i < 30; i++) for (const id of run.cupboard()) assert.ok(stay.includes(id), `${id} does not fit`);
        assert.equal(run.favourBlocked('markus'), null);
        state.inventory = [...Array.from({ length: 10 }, () => ({ id: plain[0] })), ...stay.map(id => ({ id }))];
        assert.deepEqual(run.favourBlocked('markus'), { k: 'favour.tip.full' });
        state.inventory = [];
        assert.equal(run.favourBlocked('markus'), null);
    });

    await ok('A favour that finds no room is said, and the file names the number', () => {
        day(); owed('kevin', 'egon');
        state.reputation.Gabi = 30;
        assert.equal(run.applyReputation({ Gabi: 10 }, { i: 'x', path: [] })[0].came, null);
        assert.deepEqual(state.logEntries.at(-1).k, 'log.favour.full');
        assert.equal(F.bookAnswer({ ...F.freshFavours(), sore: [{ who: 'gabi' }], owed: [{ who: 'kevin' }] }, 'gabi', 10, 40, 3), 'settled');
        assert.match(srcOf('src/components/team/TeamFile.svelte'), /tf\('favour\.how\.owes', \{ n: OWE_FROM, max: atOnce \}\)/);
        assert.ok(t('favour.how.owes').includes('{max}'));
    });

    await ok('What set off the valve can not be cancelled afterwards', () => {
        for (const fn of ['issueChefWarning', 'openRageValve']) {
            day(); owed('elster');
            state.terminal = { ...state.terminal, mode: 'result', result: { text: null, undo: { a: 0, b: 15 }, moves: [] } };
            assert.equal(run.canVoid(), true);
            run[fn]();
            assert.equal(run.canVoid(), false, fn);
        }
    });

    await ok('While the boss plays golf nobody meets him, except on the phone', async () => {
        await ensure('reputation', 'coffee', 'server', 'sidequests', 'lunch', 'calls');
        const boss = F.NAME_OF.wichtig, golf = (more) => ({ ...F.freshFavours(), calm: 660, ...more });
        for (const name of ['reputation', 'coffee', 'server', 'sidequests', 'lunch']) {
            const here = F.inTheHouse(golf(), 600, DB[name]);
            assert.ok(here.length && here.every(e => e.char !== boss || e.kind === 'phone'), name);
            assert.equal(F.inTheHouse(golf(), 660, DB[name]).length, DB[name].length, `${name}: he is back`);
        }
        const his = DB.reputation.filter(e => e.char === boss), markus = DB.reputation.filter(e => e.char === 'Markus');
        const rings = { id: 'x', char: boss, kind: 'phone' };
        assert.deepEqual(F.inTheHouse(golf(), 600, [rings, ...his]), [rings], 'he can not ring from the course');
        assert.deepEqual(F.inTheHouse(golf(), 600, his), his, 'an empty pool is worse than a boss in two places');
        assert.equal(F.inTheHouse(golf({ along: 'markus' }), 600, [...markus, ...his, DB.coffee[0]]).length, 1, 'Markus went along');
        assert.equal(F.inTheHouse(golf(), 600, markus).length, markus.length);
        // Asked in each of the four draws, once more for a scene the lunch
        // break owes (dueFollowUp, 8.2), and in both simulators
        const ev = srcOf('src/engine/engine_events.js');
        assert.equal(ev.match(/this\.inTheHouse\(/g).length, 5);
        for (const sim of ['day', 'week']) assert.equal(srcOf(`tools/simulate-${sim}.mjs`).match(/inTheHouse\(s\.f, s\.time, /g).length, 2, sim);
        day(); state.reputation[boss] = 70; state.reputation.Markus = 70; owed('wichtig'); run.redeemFavour('wichtig');
        assert.deepEqual([state.favours.calm, state.favours.along], [660, 'markus']);
    });

    await ok('No item counts while Egon counts them, on the phone either', () => {
        const phone = srcOf('src/components/PhoneView.svelte');
        assert.match(phone, /if \(\(opt\.req \|\| opt\.rem\) && engine\.itemsShut\(\)\) return renderRecipe\(engine\.itemsShutReason\(\)\);/);
        day({ phone: { ...state.phone, options: [{}], node: 'root', messages: [] }, inventory: [{ id: 'tape' }] });
        state.favours.shut = 720;
        run.handlePhoneChoice('x', 'y', 'tape', 0);
        assert.deepEqual([state.inventory.length, state.phone.options.length], [1, 1]);
    });

    await ok('A key presses what the player sees', () => {
        const keys = srcOf('src/engine.js');
        // Space on Frau Elster's button and on a face
        assert.match(keys, /closest\?\.\('\[data-fm-station\], \[data-favour\], \[data-favour-void\], \[data-folder\]'\)/);
        assert.equal(srcOf('src/components/FavourFace.svelte').match(/onclick=\{press\}/g).length, 2);
        // Space with a window above the end screen, 1 to 3 behind the noticeboard
        assert.match(keys, /okBtn\.offsetParent !== null && \(!top \|\| top\.contains\(okBtn\)\)/);
        assert.match(keys, /engine\.state\.activeEvent && !document\.body\.classList\.contains\('overflow-hidden'\) && !engine\.windowOverTerminal\(\)\)\s*\|\| engine\.state\.isEmailOpen/);
        const close = ui.closeDayWindows.toString();
        for (const id of ['archive-modal', 'knowledge-modal', 'settings-modal']) assert.ok(close.includes(id), `${id} stays open over the end of the day`);
        // a row of slots has one tab stop
        const node = (tabIndex) => ({ offsetParent: {}, tabIndex });
        const slots = [node(-1), node(0), node(-1)];
        assert.deepEqual(ui.focusablesIn.call(ui, { querySelectorAll: () => slots }), [slots[1]]);
    });

    await ok('The end of a day before the gala leaves the stage on the game\'s clock', () => {
        for (const [end, ended] of [[{ isParty: true }, 0], [{ cause: 'time', isWin: true, title: 'x' }, 1]]) {
            day({ pendingEnd: end });
            let n = 0;
            ({ ...engine, stageEndDay() { n++; }, startParty() {}, playFilm: null, filmWanted: () => false }).finishGame();
            assert.equal(n, ended, JSON.stringify(end));
        }
        assert.match(srcOf('stage/src/embed.js'), /export function jumpStage\(minutes\) \{\n[^\n]*\n  if \(env\.clock !== 'game'\) return;/);
    });

    await ok('The settings\' own voice ends with them', () => {
        for (const [owner, kind, hushed] of [['window', 'sample', 1], ['window', 'valves', 0], ['terminal', 'events', 0]]) {
            let n = 0;
            ui.closeSettings.call({ lineOwner: owner, lineKind: kind, hushNarration() { n++; }, cancelBindingKey() {}, hideOverlay() {} });
            assert.equal(n, hushed, `${owner} ${kind}`);
        }
    });

    await ok('A piece of music that does not load makes room for the next', () => {
        const heard = {}, RealAudio = globalThis.Audio;
        globalThis.Audio = class { constructor() { Object.assign(this, { paused: false, currentTime: 0, volume: 1 }); } addEventListener(e, f) { heard[e] = f; } pause() { this.paused = true; } };
        try {
            const it = { ...audio, state: { currentMusicTrack: 'morning_1' }, bgmTracks: {}, gainNodes: {}, fadeTimers: {}, musicGraphs: { morning_1: {} }, musicRun: null };
            const track = it.bgmTracks.morning_1 = it.newTrack('morning_1', 'x');
            it.musicRuntime().hall = 'morning_1';
            assert.equal(it.isAudible('morning_1'), true);
            heard.error();
            assert.deepEqual([it.isAudible('morning_1'), it.bgmTracks.morning_1, it.musicGraphs.morning_1, it.state.currentMusicTrack, it.musicRuntime().hall, track.paused], [false, undefined, undefined, null, null, true]);
            // an element that was replaced meanwhile takes nothing with it
            it.bgmTracks.morning_1 = {}; heard.error();
            assert.ok(it.bgmTracks.morning_1);
        } finally { globalThis.Audio = RealAudio; }
    });

    await ok('The card of a day counts the same days on both sides', () => {
        assert.match(srcOf('src/components/EndScreen.svelte'), /tf\('end\.tally\.day', \{ no: stats\.daysStarted \|\| 1, survived: engine\.careerStats\(\)\.survived \}\)/);
    });
    await ok('A scene about an hour comes in its hours alone', async () => {
        resetState();
        const ev = { id: 'tst', hours: [840, 990] };
        for (const [time, open] of [[480, false], [839, false], [840, true], [989, true], [990, false]]) { state.time = time; assert.equal(engine.storyGateOpen(ev), open, String(time)); }
        // Gabi warns of the meeting at two before it, and the minutes are taken at it
        await ensure('sidequests');
        const of = (id) => DB.sidequests.find(e => e.id === id);
        assert.ok(of('sq_phone_gabi_intel').hours[1] <= 13 * 60 && of('sq_intel_2a').hours[0] === 14 * 60);
    });

    await ok('Schnitzel Thursday is on Thursday in a week, and any day in the day mode', async () => {
        await ensure('lunch');
        const drawn = async (dayIndex) => {
            resetState();
            if (dayIndex) { engine.startWeek('easy'); state.week.dayIndex = dayIndex; }
            DB.lunch.forEach(ev => { if (ev.id !== 'lunch_schnitzel_gate' && ev.id !== 'lunch_sleep') state.usedIDs.add(ev.id); });
            const ids = new Set(), real = Math.random;
            try { for (let i = 0; i < 200; i++) { Math.random = () => i / 200; await engine.triggerLunch(); ids.add(calls.terminal[0].id); if (dayIndex) { state.usedIDs.delete('lunch_schnitzel_gate'); state.usedIDs.delete('lunch_sleep'); } } }
            finally { Math.random = real; }
            return ids.has('lunch_schnitzel_gate');
        };
        assert.deepEqual([await drawn(1), await drawn(3), await drawn(4), await drawn(5), await drawn(0)], [false, false, true, false, true]);
    });
    resetState();
}
// ------------------------------------------------- the company portal (8.2)
{
    console.log('Company portal:');
    const { CARDS, CLEARANCES, CLEAR_GIVES, cleared, dealOn, mergeDeals } = await import('../src/engine/sales.js'), { THEME_IDS } = await import('../src/engine/themes.js'), { NAME_OF } = await import('../src/engine/favours.js');
    const { ASKED_TOO, HR_FILES, newsOf, commentsBy, portalNews, feedOf, surveyOf, breakingOf, freshPortal, mergePortal, portalOvernight, softly, rivalOf,
            NEWS, SAGAS, WRITTEN_AFTER, ROOM_MINUTES, TICKETS_FULL, VOTE_GIVES, NOMINEE_GAIN, NOMINEE_COST } = portalRules;
    await ensure('intranet', 'portal');
    const ids = (answers, now) => newsOf(answers, now).map(n => n.id);
    const T = (over = {}) => ({ seed: 1, day: 0, note: 0, story: 0, ...over });

    await ok('The house writes half an hour later, and over the night', () => {
        const at = 10 * 60, answers = { boss_fire: [2, 1, at] };
        assert.deepEqual(ids(answers, { day: 2, time: at + WRITTEN_AFTER - 1 }), [], 'the article stands there before anybody can have written it');
        assert.deepEqual(ids(answers, { day: 2, time: at + WRITTEN_AFTER }), ['fire']);
        assert.deepEqual(ids(answers, { day: 1, time: 900 }), [], 'an article of tomorrow');
        assert.deepEqual(ids(answers, { day: 4, time: 480 }), ['fire'], 'two days later it is gone');
        // what is answered just before closing stands there the next morning
        const late = { boss_fire: [2, 1, 16 * 60 + 20] };
        assert.deepEqual(ids(late, { day: 2, time: 990 }), []);
        assert.deepEqual(newsOf(late, { day: 3, time: 480 }).map(n => [n.id, n.day, n.at]), [['fire', 3, 480]]);
        // an answer that leads nowhere, one article out of two scenes, and one that hangs on a single answer
        assert.deepEqual(ids({ cof_nothing: [0, 0, 500] }, { day: 0, time: 900 }), []);
        assert.deepEqual(ids({ boss_ddos: [0, 0, 500], boss_ddos_1: [0, 1, 600] }, { day: 0, time: 900 }), ['ddos']);
        const [id, [, way]] = Object.entries(NEWS).find(([, [, ...from]]) => from.length === 1 && from[0].includes('/')), [ev, key] = way.split('/');
        assert.deepEqual(ids({ [ev]: [0, Number(key), 500] }, { day: 0, time: 900 }), [id]);
        assert.deepEqual(ids({ [ev]: [0, Number(key) + 1, 500] }, { day: 0, time: 900 }), [], `${id} is written whatever he answered`);
        // the newest stands on top
        assert.deepEqual(ids({ boss_fire: [1, 0, 700], boss_heat: [2, 0, 500], boss_koi: [2, 0, 1], boss_audit: [1, 0, 500] }, { day: 2, time: 900 }), ['heat', 'fire', 'privacy']);
    });

    await ok('The colleagues comment one after the other, and on the answer that was given', () => {
        const entry = { day: 0, at: 600 }, count = (time) => commentsBy(entry, 3, { day: 0, time });
        assert.deepEqual([600, 606, 607, 615, 616, 625, 700].map(count), [0, 0, 1, 1, 2, 3, 3]);
        assert.equal(commentsBy(entry, 3, { day: 1, time: 480 }), 3, 'the night does not finish the comments');
        for (const key of [0, 1]) {
            resetState();
            Object.assign(state, { time: 900, answers: { boss_fire: [0, key, 600] } });
            engine.buildIntranet();
            const [n] = intranetPages().news, [who, text] = DB.portal.news.fire.told[`boss_fire/${key}`];
            assert.deepEqual([n.comments.at(-1).who, n.comments.at(-1).text], [who, text], 'the comment is about another answer');
            assert.equal(n.comments.length, DB.portal.news.fire.say.length + 1);
        }
        resetState();
    });

    await ok('What has not been read is marked, and reading takes the mark away', () => {
        resetState();
        Object.assign(state, { time: 660, answers: { boss_fire: [0, 1, 600] } });
        assert.equal(portalNews(state), true);
        engine.buildIntranet();
        assert.equal(portalNews(state), false, 'the mark stays after a visit');
        assert.equal(intranetPages().news[0].fresh, true, 'the page no longer says what is new on this visit');
        engine.buildIntranet();
        assert.equal(intranetPages().news[0].fresh, false, 'an old article is announced as new again');
        state.answers.boss_heat = [0, 0, 610];
        assert.equal(portalNews(state), true, 'a second article raises no mark');
        resetState();
    });

    await ok('A week tells no post and asks no survey twice', () => {
        const feed = DB.intranet.feed, days = [1, 2, 3, 4, 5];
        for (const seed of [1, 2, 77, 1767000000000]) {
            const turn = T({ seed }), run = seed;
            const posts = days.flatMap(day => feedOf(feed, { turn, now: { day, time: 990 }, flagAt: {} }));
            const own = posts.filter(p => p.i != null).map(p => p.i);
            assert.equal(own.length, 25);
            assert.equal(new Set(own).size, 25, `run ${run} says something twice`);
            const told = posts.filter(p => p.saga).map(p => `${p.saga}/${p.part}`);
            assert.deepEqual([told.length, new Set(told).size, new Set(posts.filter(p => p.saga).map(p => p.saga)).size], [15, 15, 3], 'not three stories from their first part to their last');
            assert.equal(new Set(days.map(day => surveyOf(DB.portal.surveys.length, turn, day))).size, 5, `run ${run} asks the same twice`);
        }
        // the same page twice, the hours fill it, and another line over it morning, noon and afternoon
        const at = (time) => feedOf(feed, { turn: T(), now: { day: 0, time }, flagAt: { path_karton_kult: 600 } });
        assert.deepEqual(at(990), at(990));
        assert.ok(at(480).length >= 2 && at(480).length < at(720).length && at(720).length < at(990).length, 'the feed does not fill over the day');
        const box = feed.findIndex(p => p.reqStory === 'path_karton_kult');
        assert.deepEqual([at(629), at(630)].map(l => l.some(p => p.i === box)), [false, true], 'the post about the box has no half an hour');
        assert.ok(at(990).every((p, n, l) => !n || l[n - 1].at >= p.at), 'the feed is out of order');
        const lines = [480, 659, 660, 839, 840, 990].map(time => breakingOf(DB.portal.breaking.length, T(), { day: 0, time }));
        assert.deepEqual([lines[0] === lines[1], lines[2] === lines[3], lines[4] === lines[5], new Set(lines).size], [true, true, true, 3]);
    });

    await ok('No run says again what the one before it said, on the portal or on the board', async () => {
        await ensure('board');
        const { ownOf, listOf, sagaOf, wallOf, freshBoard, GENERAL, LISTS } = boardRules, { dayOf, inOrder, takeTurn, nextDay, mergeTurn, freshTurn } = await import('../src/engine/turn.js'), { dealOn } = await import('../src/engine/sales.js');
        const feed = DB.intranet.feed, notes = new Set(GENERAL);
        // what a day of a run shows, by kind
        const dayOfRun = (turn, day) => ({
            posts: feedOf(feed, { turn, now: { day, time: 990 }, flagAt: {} }).map(p => p.i ?? `${p.saga}/${p.part}`),
            headlines: [8, 9, 10, 11, 12, 13, 14, 15, 16].map(h => breakingOf(DB.portal.breaking.length, turn, { day, time: h * 60 })),
            survey: [surveyOf(DB.portal.surveys.length, turn, day)],
            deals: [dealOn(DB.intranet.sales.pool.length, turn, dayOf(turn, day))], jobs: inOrder(turn, 'jobs', DB.intranet.hr.jobs.length, dayOf(turn, day)),
            notes: wallOf(DB.board, { turn, time: 600, answers: {}, board: freshBoard(), week: { active: day > 0, dayIndex: day } }).map(n => n.id).filter(id => notes.has(id)),
            list: [listOf(turn, day)], own: ownOf(turn, day).map(o => o.id), quarrel: [`${sagaOf(turn, day).id}/${sagaOf(turn, day).answers}`]
        });
        // a single day, or a week that gets as far as `last`; `night` is played after its first day
        const run = (at, week, last = 5, night = null) => {
            let [mine, next] = takeTurn(at, week);
            const first = mine, days = [dayOfRun(mine, week ? 1 : 0)];
            for (let d = 2; week && d <= last; d++) {
                if (d === 2 && night) next = night(next);
                [mine, next] = nextDay(mine, next, d);
                days.push(dayOfRun(mine, d));
            }
            return [days, next, first];
        };
        const twice = (a, b, kinds) => kinds.flatMap(k => { const had = new Set(a.flatMap(d => d[k])); return b.flatMap(d => d[k]).filter(x => had.has(x)).map(x => `${k}: ${x}`); });
        const ALL = ['posts', 'headlines', 'survey', 'deals', 'jobs', 'notes', 'list', 'own', 'quarrel'];
        for (const seed of [1, 2, 3, 1767000000000]) {
            // two single days in a row share nothing at all, twenty times over
            let at = { ...freshTurn(), seed }, before = null;
            for (let d = 0; d < 20; d++) {
                const [today, next] = run(at, false);
                if (before) assert.deepEqual(twice(before, today, ALL), [], `day ${d} after day ${d - 1}`);
                [before, at] = [today, next];
            }
            // a second week tells no post, no survey, no note and no quarrel of the first, whatever days lie before it
            for (const days of [0, 1, 3]) {
                at = { ...freshTurn(), seed };
                for (let d = 0; d < days; d++) at = run(at, false)[1];
                const [one, next, mine] = run(at, true), [two] = run(next, true);
                assert.equal(mine.story % 5, 0, 'a week begins in the middle of a story');
                assert.deepEqual(twice(one, two, ['posts', 'survey', 'notes', 'quarrel']), [], `a second week after ${days} days`);
                assert.deepEqual(twice([one.at(-1)], [two[0]], ALL), [], 'Monday says what Friday said');
            }
            // four weeks to the end and nothing of them has been read before, nor of four lost on the Tuesday
            for (const last of [5, 2]) {
                at = { ...freshTurn(), seed };
                const read = [];
                for (let w = 1; w <= 4; w++) {
                    const [days, next] = run(at, true, last);
                    assert.deepEqual(twice(read, days, ['posts', 'headlines', 'survey', 'deals', 'jobs', 'notes', 'list', 'quarrel']), [], `week ${w}, lost on day ${last}`);
                    read.push(...days); at = next;
                }
                assert.equal(at.day, 4 * last, 'days nobody has played are counted');
            }
            // a day played between Monday and Tuesday is not told again on the Tuesday
            let between = null;
            const [week] = run({ ...freshTurn(), seed }, true, 5, at => { const [[d], next] = run(at, false); between = d; return next; });
            assert.deepEqual(twice([between], week, ['posts', 'headlines', 'survey', 'list', 'own']), [], 'the week says what the day between said');
            // of the wall he saw last four notes still hang the morning after, whichever run that was
            assert.equal(twice([between], [week[1]], ['notes']).length, 4);
            assert.deepEqual(twice([week[0]], [week[1]], ['survey', 'list', 'own']), []);
            // the single days tell the stories on, part by part
            at = { ...freshTurn(), seed };
            const parts = Array.from({ length: 5 }, () => { const [[d], next] = run(at, false); at = next; return d.posts.filter(p => typeof p === 'string'); });
            assert.equal(new Set(parts.flat().map(p => p.split('/')[0])).size, 3, 'the next day begins other stories');
            assert.deepEqual(parts.map(p => p[0].split('/')[1]), ['mon', 'tue', 'wed', 'thu', 'fri']);
        }

        // the engine hands them out: a day, another day, a week, and its nights keep to it
        resetState();
        state.archive.turn = freshTurn();
        engine.setDifficulty('normal');
        const first = { ...state.turn };
        assert.ok(first.seed > 0, 'the order is nobody’s own');
        assert.deepEqual([first.day, state.archive.turn.day, state.archive.turn.seed], [0, 1, first.seed]);
        engine.softReset();
        assert.deepEqual([state.turn.day, state.turn.seed, state.archive.turn.day], [1, first.seed, 2], 'the second day begins where the first did');
        engine.startWeek('normal');
        const mine = { ...state.turn };
        assert.deepEqual([mine.day, mine.story, state.archive.turn.day], [2, 5, 3], 'the week does not go on behind the days, or counts days nobody has played');
        const saved = JSON.parse(JSON.stringify(snapshotDay(state)));
        assert.deepEqual(saved.turn, mine, 'the turn is not in the save');
        engine.advanceWeekNight();
        assert.deepEqual([state.week.dayIndex, state.turn, state.archive.turn.day], [2, mine, 4], 'the night begins another stretch');
        // a day of the day mode in between, on this machine or another: the week goes on behind it
        state.archive.turn = takeTurn(state.archive.turn, false)[1];
        engine.advanceWeekNight();
        assert.deepEqual([state.turn.day + state.week.dayIndex - 1, state.archive.turn.day], [5, 6], 'Wednesday tells what the day between told');
        for (const broken of [undefined, null, 'x', { seed: -1, day: 'a', note: 1.5, story: null }]) assert.deepEqual(mergeTurn(broken), freshTurn());
        // two machines: whichever has told more goes on
        const a = { ...state.archive, turn: { seed: 5, day: 9, note: 60, story: 9 } }, b = { ...state.archive, turn: { seed: 6, day: 3, note: 20, story: 3 } };
        assert.deepEqual([engine.mergeArchives(a, b).turn.day, engine.mergeArchives(b, a).turn.day], [9, 9]);
        resetState();
    });

    await ok('Two visits in a row find other lines on the pages, and every one gets its turn', () => {
        resetState();
        const lines = () => { engine.buildIntranet(); const d = state.intranetData; return { v: [d.visionQuote], h: [d.canteen.hygieneIdx], s: d.status, o: d.chantal.olderIdx }; };
        const sizes = { v: DB.intranet.visions.length, h: DB.intranet.hygiene.length, s: DB.intranet.status.length, o: DB.intranet.chantal.older.length };
        const seen = { v: new Set(), h: new Set(), s: new Set(), o: new Set() };
        for (let i = 0; i < 40; i++) {
            const got = lines();
            for (const k of Object.keys(got)) { assert.equal(new Set(got[k]).size, got[k].length, `${k}: twice on one page`); got[k].forEach(x => seen[k].add(x)); }
        }
        for (const [k, all] of Object.entries(seen)) assert.equal(all.size, sizes[k], `${k}: some of them never come`);
        resetState();
    });

    await ok('Another interview every day, the CEO in every second one, and the same one all day long', async () => {
        const { intranetPages } = await import('../src/engine/intranet_pages.js');
        const { issues } = DB.intranet.vision.page;
        resetState();
        const paper = () => { engine.buildIntranet(); return intranetPages().vision; };
        const read = [];
        for (let day = 0; day < issues.length * 2; day++) {
            state.turn = { ...state.turn, day };
            const { page, face } = paper();
            assert.equal(paper().page.id, page.id, 'a second visit finds another issue');
            assert.equal(page.who === 'wichtig', day % 2 === 0, `${page.id}: the CEO speaks twice in a row, or not at all`);
            assert.ok(existsSync(new URL(`../public/${face}`, import.meta.url)), `${page.id}: ${face}`);
            read.push(page.id);
        }
        assert.equal(new Set(read.slice(0, issues.length)).size, issues.length, 'one of them comes again before the rest has been');
        assert.deepEqual(read.slice(issues.length), read.slice(0, issues.length), 'an issue never comes back');
        // in a week every weekday has its own, without the week's own stretch moving
        state.week = { ...state.week, active: true, dayIndex: 1 }; const monday = paper().page.id;
        state.week.dayIndex = 2; assert.notEqual(paper().page.id, monday, 'Tuesday reads what Monday read');
        // every issue has its own word on what may be asked beside the printed questions, and on whoever has root
        const said = issues.flatMap(x => [...ASKED_TOO[x.who].map(key => x[key].answer), x.editorNote]);
        assert.equal(new Set(said).size, said.length, 'two issues share a line');
        for (const [day, { who }] of issues.entries()) {
            const extra = (set) => { resetState(); state.turn = { ...state.turn, day }; set(); const got = paper(); return got.extra && Object.keys(got.page).find(key => got.page[key] === got.extra); };
            const likes = (rep) => extra(() => { if (NAME_OF[who]) state.reputation[NAME_OF[who]] = rep; });
            assert.deepEqual([likes(30), likes(-30), likes(0)], NAME_OF[who] ? ['good', 'bad', null] : [null, null, null], who);
            assert.equal(extra(() => { state.archive.achievements = ['ach_wolf']; }), who === 'wichtig' ? 'boss' : null);
            assert.equal(extra(() => { state.archive.talks = { n: 1 }; }), who === 'sabine' ? 'talk' : null);
        }
        resetState();
    });

    await ok('Markus wants one word a day, and the wall says later what it led to', async () => {
        const { intranetPages } = await import('../src/engine/intranet_pages.js'), { pool, page } = DB.intranet.sales;
        const wall = (day) => { state.turn = { ...state.turn, day }; engine.buildIntranet(); return intranetPages().sales; };
        const bars = () => [state.fl - 40, state.al - 40, state.cr - 40, state.tickets - 2];
        // each answer does what stands beside it, once
        for (const answer of CLEARANCES) {
            resetState();
            Object.assign(state, { fl: 40, al: 40, cr: 40, tickets: 2, time: 600 }); state.reputation.Markus = 0;
            assert.equal(wall(3).today.said, null);
            const { rep = 0, l = 0, a = 0, b = 0, tickets = 0 } = CLEAR_GIVES[answer];
            assert.equal(engine.portalClear(answer), true);
            assert.deepEqual([...bars(), state.reputation.Markus], [l, a, b, tickets, rep], answer);
            assert.equal(engine.portalClear('no'), false, 'a second word on the same deal');
            assert.equal(wall(3).today.reply, pool[dealOn(pool.length, state.turn, 3)].re[answer]);
        }
        resetState();
        assert.equal(engine.portalClear('maybe'), false); assert.deepEqual(state.archive.deals, []);
        Object.assign(state, { time: 600, tickets: TICKETS_FULL });
        assert.deepEqual([engine.portalClear('yes'), engine.portalClear('no')], [false, true], 'the tenth ticket is a promise');
        for (const set of [() => { state.isPartyMode = true; }, () => { state.pendingEnd = { isWin: true }; }]) {
            resetState(); set();
            assert.equal(engine.portalClear('ask'), false);
        }
        // the deal goes from day to day: a word, a pilot, and what became of it
        resetState();
        state.archive.deals = [[0, 'no'], [1, 'ask'], [3, 'yes']];
        const shown = (day) => wall(day).wall, name = (day) => pool[dealOn(pool.length, state.turn, day)];
        assert.equal(shown(0).length, CARDS - 1); assert.ok(shown(0).every(c => page.deals.some(d => d.customer === c.key)), 'a career begins with deals nobody has seen');
        assert.deepEqual([shown(1)[0].badge, shown(1)[0].rows.at(-1).text], [page.pilot, name(0).pilot]);
        for (let day = 0; day < 30; day++) {
            const cards = shown(day), keys = [wall(day).today.id, ...cards.map(c => c.key)];
            assert.equal(new Set(keys).size, CARDS, `day ${day}: ${keys}`);
        }
        const four = shown(4).slice(0, 4), ends = (n, day, answer) => { const { tone, badge, text } = name(day).out[answer]; assert.deepEqual([four[n].tone, four[n].badge, four[n].rows.at(-1).text], [tone, badge, text]); };
        assert.equal(four[0].badge, page.pilot); assert.equal(four[0].rows[1].text, page.saidLong.yes);
        ends(1, 2, 'yes'); assert.equal(four[1].rows[1].text, page.saidLong.none, 'silence is no enthusiasm');
        ends(2, 1, 'ask'); ends(3, 0, 'no');
        // the answers are the career's: another run carries them on, two machines keep the further one's
        assert.deepEqual(mergeDeals([[1, 'yes'], [2, 'x'], 'x', [-1, 'no'], [3, 'no', 9]]), [[1, 'yes'], [3, 'no']]);
        assert.deepEqual([null, 7, {}, 'x'].map(mergeDeals), [[], [], [], []]);
        const mine = { turn: { seed: 1, day: 4, note: 0, story: 0 }, deals: [[3, 'yes']] }, theirs = { turn: { seed: 2, day: 9, note: 0, story: 0 }, deals: [[8, 'no']] };
        for (const [a, b] of [[mine, theirs], [theirs, mine]]) assert.deepEqual(engine.mergeArchives(a, b).deals, [[8, 'no']]);
        assert.ok(cleared(Array.from({ length: 30 }, (_, d) => [d, 'yes']), 30, 'no').length < 12, 'the save grows for good');
        resetState();
    });

    await ok('Four files behind one password, each user name to be found, and all four are an achievement', async () => {
        const { intranetPages } = await import('../src/engine/intranet_pages.js'), { hr } = DB.intranet, got = [], unlock = engine.unlockAchievement;
        engine.unlockAchievement = (id) => got.push(id);
        try {
            resetState();
            assert.deepEqual(hr.page.accounts.map(a => a.record).sort(), [...HR_FILES].sort());
            engine.noteHrRecord('rm -rf'); engine.noteHrRecord(undefined);
            assert.deepEqual([state.archive.files, state.hrRecordsRead ?? []], [[], []]);
            for (const [n, id] of HR_FILES.entries()) {
                // each on another day: the diary's list is the day's, the other one the career's
                state.hrRecordsRead = [];
                engine.noteHrRecord(id); engine.noteHrRecord(id);
                assert.deepEqual([state.hrRecordsRead, state.archive.files], [[id], HR_FILES.slice(0, n + 1)]);
                assert.deepEqual(got, n === HR_FILES.length - 1 ? ['ach_files'] : []);
            }
            assert.deepEqual(engine.mergeArchives({ files: ['mueller'] }, { files: ['stefan', 'mueller'] }).files.sort(), ['mueller', 'stefan']);
        } finally { engine.unlockAchievement = unlock; }
        // the jobs: one a day, twenty before one comes again, and an application stays in his file
        resetState();
        const job = (day) => { state.turn = { ...state.turn, day }; engine.buildIntranet(); return intranetPages().hr; };
        assert.equal(new Set(Array.from({ length: 20 }, (_, day) => job(day).job.id)).size, 20);
        const first = job(0).job; engine.portalApply(first.id); engine.portalApply(first.id); engine.portalApply('ceo');
        assert.deepEqual([state.portal.applied, job(0).applied], [[first.id], [first.title]]);
        state.archive.deals = [[0, 'no']];
        assert.ok(job(2).cleared[0].includes(DB.intranet.sales.page.said.no));
        resetState();
    });

    await ok('The signed talks lie in his file, the newest on top, with every title he has had', async () => {
        await ensure('talk');
        const { intranetPages } = await import('../src/engine/intranet_pages.js'), { freshTalks, mergeTalks, LEANS, GOALS } = await import('../src/engine/talk.js');
        const hr = () => { engine.buildIntranet(); return intranetPages().hr; }, plain = DB.intranet.hr.documents.length;
        resetState();
        assert.deepEqual([hr().documents.length, hr().titles], [plain, []]);
        const forms = [[4, 'mixed', 0, LEANS[0], 0, 0, Object.keys(GOALS)[0]], [12, 'nonsense', 1, LEANS[1], 1, 1, Object.keys(GOALS)[1]]];
        state.archive.talks = { ...freshTalks(), n: 2, log: forms };
        const { documents, titles } = hr();
        assert.equal(documents.length, plain + 2);
        assert.ok(documents[0].name.includes('2') && documents[1].name.includes('1') && documents[0].intro.includes('12'), documents[0].name);
        // the file holds twelve, and the fifteenth talk is still the fifteenth
        state.archive.talks = { ...freshTalks(), n: 15, log: Array(12).fill(forms[0]) };
        assert.ok(hr().documents[0].name.includes('15') && hr().documents[11].name.includes('4'));
        assert.deepEqual(titles, [DB.talk.titles[LEANS[1]][1], DB.talk.titles[LEANS[0]][0]]);
        for (const d of documents.slice(0, 2)) assert.ok(d.paragraphs.length === 4 && d.paragraphs.every(text => text.length > 8 && !/undefined|\{/.test(text)), d.paragraphs.join('|'));
        assert.deepEqual(mergeTalks({ n: 1, log: [forms[0], [1, 2], 'x', forms[0].with(3, 'toString'), forms[0].with(6, 'toString')] }).log, [forms[0]]);
        resetState();
    });

    await ok('A theme week reaches the pages: a line over five of them, and what it does beside that ends with it', async () => {
        const { intranetPages } = await import('../src/engine/intranet_pages.js'), P = DB.portal, C = DB.intranet.canteen.page;
        const on = (id, nth = 0, day = 1) => {
            resetState();
            state.week = { ...state.week, active: !!id, dayIndex: day, theme: id && { id, nth, from: 0, career: 1, seed: 7, opened: [], told: [] } };
            state.time = 600; engine.buildIntranet();
            return intranetPages();
        };
        const plain = on(null), told = [], where = (d) => d.people.map(p => p.where);
        assert.deepEqual([plain.notice, plain.sales.blots, plain.canteen.menu.some(r => r.saved)], [{}, false, false]);
        for (const id of THEME_IDS) for (const nth of [0, 4]) {
            const d = on(id, nth);
            assert.deepEqual(Object.keys(d.notice).sort(), ['canteen', 'desk', 'hr', 'people', 'sales'], id);
            told.push(...Object.values(d.notice));
            assert.equal(d.sales.blots, id === 'audit');
            assert.equal(d.status.every(r => r.tone === 'good'), id === 'visit' ? true : d.status.every(r => r.tone === 'good'));
            assert.equal(d.kpi.value === P.friendlyKpi.value && d.kpi.text === P.friendlyKpi.text, id === 'visit');
            if (id !== 'move') assert.deepEqual(where(d), where(plain));
        }
        assert.equal(new Set(told).size, 40, 'the second telling says what the first one said');
        // four systems, all of them well, others the next day
        const well = [1, 2].map(day => on('visit', 0, day).status.map(r => r.label));
        assert.ok(well.every(list => new Set(list).size === 4 && list.every(l => P.friendly.some(f => f.label === l)))); assert.notDeepEqual(...well);
        // the rooms are all still there, only with the wrong people, and with other ones tomorrow
        const rooms = [1, 2, 3].map(day => where(on('move', 0, day)));
        for (const list of rooms) { assert.deepEqual([...list].sort(), [...where(plain)].sort()); assert.ok(list.filter((w, i) => w !== where(plain)[i]).length > 15); }
        assert.notDeepEqual(rooms[0], rooms[1]); assert.notDeepEqual(rooms[1], rooms[2]);
        // a little less every day, up to today
        for (const nth of [0, 4]) for (let day = 1; day <= 5; day++) {
            const { menu, dish } = on('cuts', nth, day).canteen;
            assert.deepEqual(menu.map(r => !!r.saved), [1, 2, 3, 4, 5].map(d => d <= day)); assert.equal(dish.id, C.menu[day - 1].id);
        }
        resetState();
    });

    await ok('The kitchen changes its motto with the week and never a dish, and the start page greets eight mornings', async () => {
        const { intranetPages } = await import('../src/engine/intranet_pages.js'), C = DB.intranet.canteen.page;
        const at = (over) => { resetState(); state.turn = { ...state.turn, day: 0, story: 0, ...over }; engine.buildIntranet(); return intranetPages(); };
        const weeks = [0, 5, 10, 15, 20].map(story => at({ story }).canteen);
        assert.equal(weeks[0].motto, null); assert.equal(new Set(weeks.slice(0, 4).map(w => w.motto)).size, 4); assert.equal(weeks[4].motto, null);
        for (const w of weeks) assert.deepEqual(w.menu.map(r => [r.id, r.classic.name, r.veggie.name]), C.menu.map(r => [r.id, r.classic.name, r.veggie.name]), 'the radio reads out another dish');
        assert.equal(new Set(weeks.slice(0, 4).flatMap(w => w.menu.flatMap(r => [r.classic.note, r.veggie.note]))).size, 40);
        const hello = Array.from({ length: 8 }, (_, day) => at({ day }).dashboard);
        assert.deepEqual([new Set(hello.map(d => d.welcome.title)).size, new Set(hello.map(d => d.facility)).size], [8, 8]);
        resetState();
    });

    await ok('The survey, the ticket and the nomination do what stands beside them, once', () => {
        for (const [opt, gives] of VOTE_GIVES.entries()) {
            resetState();
            Object.assign(state, { fl: 40, al: 40, cr: 40, time: 600 });
            assert.equal(engine.portalVote(opt), true);
            assert.deepEqual([state.fl - 40, state.al - 40, state.cr - 40], [gives.l ?? 0, gives.a ?? 0, gives.b ?? 0], `answer ${opt}`);
            assert.equal(engine.portalVote(opt), false, 'a second vote on the same day');
            engine.buildIntranet();
            const { survey } = intranetPages();
            assert.equal(survey.voted, opt); assert.equal(survey.reply, DB.portal.surveys[state.portal.votes[0][0]].opts[opt][1]);
        }
        resetState();
        Object.assign(state, { cr: 40, tickets: 2, time: 600 });
        assert.equal(engine.portalTicket('nothing'), false);
        assert.equal(engine.portalTicket('slow'), true);
        assert.deepEqual([state.cr, state.tickets], [35, 3]);
        assert.equal(engine.portalTicket('gone'), false, 'two tickets to himself on one day');
        assert.equal(engine.portalNominate('nobody'), false);
        const rep0 = { ...state.reputation }, name = DB.chars.find(c => c.name === 'Kevin').name;
        assert.equal(engine.portalNominate('kevin'), true);
        assert.equal(state.reputation[name] - (rep0[name] ?? 0), NOMINEE_GAIN);
        assert.equal(Object.values(state.reputation).reduce((a, b) => a + b, 0) - Object.values(rep0).reduce((a, b) => a + b, 0), NOMINEE_GAIN - NOMINEE_COST, 'nobody takes it badly');
        assert.ok(rivalOf('kevin') && rivalOf('kevin') !== 'kevin');
        assert.equal(engine.portalNominate('egon'), false, 'two employees of the month');
        resetState();
    });

    await ok('A booked room keeps the radar still for half an hour, and nothing else', () => {
        resetState();
        Object.assign(state, { time: 600, tickets: 2, al: 40, cr: 40 });
        const busy = DB.portal.rooms.find(r => r.taken).id, free = DB.portal.rooms.find(r => !r.taken).id;
        assert.equal(engine.portalRoom(busy), false, 'a room that is taken can be booked');
        assert.equal(engine.portalRoom(free), true);
        assert.deepEqual([state.tickets, state.portal.room.until], [3, 600 + ROOM_MINUTES]);
        const cost = (o) => { const { a, b } = engine.impactOf(o); return [a, b]; };
        const [a, b] = cost({ a: 10, b: 10 });
        assert.ok(a > 0, 'the room takes the aggro as well'); assert.equal(b, 0, 'the radar rises in a meeting');
        assert.equal(cost({ b: -10 })[1], -10, 'relief no longer counts in a meeting');
        assert.equal(engine.portalRoom(free), false, 'a second room on the same day');
        state.time = 600 + ROOM_MINUTES;
        assert.ok(cost({ b: 10 })[1] > 0, 'the meeting never ends');
        assert.equal(engine.portalMeeting(), false);
        resetState();
    });

    await ok('No form ends a day, and none is taken outside the working day', () => {
        for (const v of [0, 50, 97, 99, 100]) { assert.ok(v + softly(v, 5) <= Math.max(99, v)); assert.equal(softly(v, -5), -5); }
        const refused = (why, set) => {
            resetState();
            Object.assign(state, { time: 600, tickets: 2 });
            set();
            assert.deepEqual([engine.portalRoom('arche'), engine.portalTicket('slow')], [false, false], why);
        };
        refused('with nine tickets the tenth is a form', () => { state.tickets = TICKETS_FULL; });
        refused('at the gala', () => { state.isPartyMode = true; });
        refused('behind the end of the day', () => { state.pendingEnd = { isWin: true }; });
        for (const set of [() => { state.isPartyMode = true; }, () => { state.pendingEnd = { isWin: true }; }]) {
            resetState(); set();
            assert.deepEqual([engine.portalVote(0), engine.portalNominate('kevin')], [false, false]);
        }
        resetState();
        Object.assign(state, { al: 98, time: 600 });
        engine.portalVote(1);
        assert.equal(state.al, 99, 'a survey can be the last straw');
        resetState();
    });

    await ok('What he did there is saved, and the night clears what is once a day', () => {
        const mine = { ...freshPortal(), votes: { 1: [3, 0] }, nominee: 'egon', room: { id: 'arche', until: 700 }, ticket: 'slow', rated: 4, asked: ['holiday'], applied: ['nodder'], likes: ['feed_suppe'], seen: ['fire'] };
        assert.deepEqual(mergePortal(JSON.parse(JSON.stringify(mine))), mine);
        assert.deepEqual(portalOvernight(mine), { ...mine, room: null, ticket: null, rated: 0 });
        for (const broken of [undefined, null, 7, 'x', [], { votes: [], nominee: 'rm', room: { until: 'x' }, asked: 'x', seen: [1, 'fire'] }]) {
            const got = mergePortal(broken);
            assert.deepEqual({ ...got, seen: [] }, freshPortal(), `a broken save: ${JSON.stringify(broken)}`);
        }
        // through the real save, and through the real night
        resetState();
        engine.startWeek('easy');
        Object.assign(state.portal, mine);
        const saved = JSON.parse(JSON.stringify(snapshotDay(state)));
        state.portal = freshPortal();
        engine.applyRestoredDay(saved);
        assert.deepEqual(JSON.parse(JSON.stringify(state.portal)), mine, 'the day slot loses the portal');
        engine.applyRestoredDay({ time: 600 });
        assert.deepEqual(JSON.parse(JSON.stringify(state.portal)), freshPortal(), 'a day of 8.2 does not load');
        for (const file of ['engine_week.js']) {
            const src = readFileSync(new URL(`../src/engine/${file}`, import.meta.url), 'utf-8');
            assert.match(src, /portal: portalOvernight\(prev\.portal\)/, 'the night does not hand it on');
            assert.equal(src.split('portal: s.portal').length - 1, src.split('lies: s.lies').length - 1, 'one of the ways into the night forgets the portal');
        }
        resetState();
    });

    await ok('The search finds the lexicon, people, rooms and articles, and keeps no word', () => {
        resetState();
        Object.assign(state, { time: 900, answers: { boss_fire: [0, 1, 600] } });
        engine.buildIntranet();
        const pages = intranetPages(), tabs = [{ id: 'desk', label: 'Desk', url: 'x' }], find = (text) => findIn(pages, text, tabs).map(h => `${h.kind}/${h.id}`);
        for (const e of DB.portal.search) for (const w of e.words) {
            assert.equal(lexiconWord(`  ${w.toUpperCase()} `)?.id, e.id, w);
            assert.equal(find(w)[0], `word/${e.id}`);
        }
        assert.ok(find(DB.portal.people.find(p => p.id === 'kunz').name).includes('people/kunz'));
        assert.ok(find(DB.portal.rooms[0].name).includes(`room/${DB.portal.rooms[0].id}`));
        assert.ok(find(DB.portal.news.fire.head.slice(0, 12)).includes('news/fire'));
        assert.deepEqual([find(''), find('zz'), find('qqqqq')], [[], [], []]);
        engine.portalAsk(DB.portal.search[0].words[0]); engine.portalAsk('something of his own');
        assert.deepEqual(JSON.parse(JSON.stringify(state.portal.asked)), [DB.portal.search[0].id], 'the save keeps what he typed');
        engine.buildIntranet();
        assert.deepEqual(intranetPages().traces.asked, [DB.portal.search[0].words[0]], 'the personnel file knows nothing of it');
        resetState();
    });

    await ok('Both simulators play the portal by the same rules', () => {
        for (const file of ['simulate-day', 'simulate-week']) {
            const src = readFileSync(new URL(`../tools/${file}.mjs`, import.meta.url), 'utf-8');
            assert.match(src, file.endsWith('week') ? /meeting\(s\.portal, s\.time, themed\(s\.theme, poolType, s\.time, pressed\(s\.f, s\.time, \{/ : /meeting\(s\.portal, s\.time, pressed\(s\.f, s\.time, \{/, `${file}: an answer in a meeting still raises the radar`);
            assert.match(src, /portal\.idle\(s, s\.tier, strat(?:Name)? === 'sensible'\);/);
            assert.match(src, /portal: freshPortal\(\)/);
        }
        assert.match(readFileSync(new URL('../tools/simulate-week.mjs', import.meta.url), 'utf-8'), /s\.portal = portalOvernight\(s\.portal\)/);
        // the engine's own order: the colleagues first, the room last
        assert.match(readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8'), /return isPartyMode \? costs : meeting\(portal, time, themed\(week\.active \? week\.theme : null, type, time, costs\)\);/);
    });

    // ------------------------------------------------------------ 8.3: the desk at rest
    console.log('The lock screen, the evenings and the panel (8.3):');
    const { untilHome, stepsOf, noticeOf } = await import('../src/engine/lockscreen.js');

    await ok('Nothing at rest tells him which of the four actions to take', () => {
        const file = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), 'utf-8');
        for (const f of ['engine/lockscreen.js', 'components/LockScreen.svelte']) assert.ok(!/state\.(tickets|blindTickets|ticketWarning)/.test(file(f)), `${f} reads the open tickets`);
        const terminal = file('components/Terminal.svelte'), from = terminal.indexOf("{:else if state.terminal.mode === 'idle'}");
        assert.ok(from > 0, 'the idle screen is written otherwise now');
        assert.ok(!/ticket/i.test(terminal.slice(from).split(/\{:else|\{\/if/)[1]) && !/state\.(pile|tickets)/.test(terminal), 'the idle terminal speaks of the tickets');
        for (const n of DB.standby.phone) assert.ok(!/ticket|anruf|\bcalls?\b/i.test(`${n.a} ${n.s}`), n.s);
    });

    await ok('The lock screen counts to closing time, and only what he has walked today', () => {
        assert.deepEqual([untilHome(480), untilHome(985), untilHome(990), untilHome(1020)], [{ h: 8, m: 30 }, { h: 0, m: 5 }, null, null]);
        const none = stepsOf({}, 1);
        assert.ok(none > 0, 'he has not even come in from the car park');
        assert.ok(stepsOf({ srv_x: [1, 0, 500] }, 1) > stepsOf({ cof_x: [1, 0, 500] }, 1));
        assert.equal(stepsOf({ call_x: [1, 0, 500], srv_x: [2, 0, 500] }, 1), none, 'a call or yesterday counts');
    });

    await ok('Three notices a day, the same ones after a reload, and none twice in a fortnight', () => {
        const size = DB.standby.phone.length;
        for (const seed of [2, 90, 1234]) {
            const seen = [];
            for (let day = 0; day < Math.floor(size / 3); day++) {
                const turn = { day, seed }, today = new Map();
                for (let time = 480; time <= 990; time++) { const n = noticeOf(turn, 0, time, size); if (n) { assert.ok(n.at <= time); today.set(n.at, n.entry); } }
                assert.equal(today.size, 3, 'a day has another number of notices');
                seen.push(...today.values());
            }
            assert.ok(size >= 42); assert.equal(new Set(seen).size, seen.length, 'a notice has come twice');
        }
        assert.equal(noticeOf({ day: 0, seed: 2 }, 0, 480, size), null);
        assert.equal(noticeOf({ day: 0, seed: 2 }, 0, 900, 0), null, 'without the data there is a notice');
    });

    await ok('What a chat ended on stands on the lock screen, as a recipe', () => {
        const src = readFileSync(new URL('../src/engine/engine_events.js', import.meta.url), 'utf-8');
        const leave = src.slice(src.indexOf('leaveChat: function'), src.indexOf('leaveChat: function') + 900);
        assert.ok(leave.indexOf('this.state.lastChat =') > 0 && leave.indexOf('this.state.lastChat =') < leave.indexOf('this.closePhone()'), 'the phone has been emptied before it is read');
        const lock = readFileSync(new URL('../src/components/LockScreen.svelte', import.meta.url), 'utf-8');
        assert.match(lock, /const quiet = [^;]*stageLive[^;]*isPartyMode[^;]*tutorialStep[^;]*morningMoodShown/);
    });

    await ok('An evening has five ways of being told, none twice in a week, and keeps its own', () => {
        resetState();
        engine.startWeek('hard');
        const line = (day, report) => { state.week.dayIndex = day; return engine.nightLead(5 - day, { ticketsAfter: 1, alAfter: 0, crAfter: 0, fl: 0, ...report }); };
        for (const [kind, report] of Object.entries({ tickets: { ticketsAfter: 3 }, clean: { ticketsAfter: 0 }, aggro: { alAfter: 60 }, radar: { crAfter: 60 }, lazy: { fl: 70 }, plain: {} })) {
            const week = [1, 2, 3, 4].map(day => line(day, report));
            assert.deepEqual(week.map(l => l.v.line.ref.path[1]), Array(4).fill(kind));
            assert.equal(new Set(week.map(l => l.v.line.ref.path[2])).size, 4, `${kind}: two evenings share a line`);
            assert.deepEqual(line(2, report), week[1], 'worked out again it is another one');
            for (const l of week) { const said = renderRecipe(l); assert.ok(said && !/[{}]|undefined/.test(said), said); }
        }
        resetState();
    });

    await ok('The panel shows five places first and what he finds behind them, the pixel look its one row', () => {
        const html = readFileSync(new URL('../index.html', import.meta.url), 'utf-8'), main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf-8');
        const bar = html.slice(html.indexOf('id="panel-tools"'), html.indexOf('id="inventory-grid"'));
        const order = ['openInventory', 'openTeam', 'openKnowledge', 'id="panel-doors"', 'openArchive', 'openSettings', 'id="panel-found"', 'id="panel-radio"', 'toggleLog'].map(w => bar.indexOf(w));
        assert.ok(order.every(i => i > 0), `one is missing: ${order}`);
        assert.deepEqual([...order].sort((a, b) => a - b), order, 'the places are in another order');
        assert.match(main, /panel-doors'\), props: \{ pixel: true \}/);
        assert.match(main, /panel-found'\) ?\}/);
        assert.match(readFileSync(new URL('../src/components/PanelDoors.svelte', import.meta.url), 'utf-8'), /\{#if state\.stageLive === pixel\}/, 'both rows stand in both looks');
    });
}
console.log(`\n${passed} checks passed.`);
