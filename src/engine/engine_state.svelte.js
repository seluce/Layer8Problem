import { KEYS } from './keys.js';
import { SvelteSet } from 'svelte/reactivity';
import { freshFavours } from './favours.js';
import { freshPortal } from './portal.js';
import { freshBoard } from './board.js';
import { freshTurn } from './turn.js';
import { readNotes } from './notes.js';

/**
 * Everything that belongs to a single workday.
 *
 * softReset() used to null out ~40 fields by hand, which meant every new piece
 * of per-day state was one more thing to remember. Fields that were forgotten
 * survived the restart: a pending phone event would pop up again mid-morning,
 * an unfinished call chain stayed loaded, and expired timer handles stayed
 * truthy and blocked new emails.
 *
 * Anything scoped to one day belongs in here. Anything that must outlive the
 * day - settings, archive, difficulty - must NOT.
 *
 * @param {number} mult Difficulty multiplier (0.8 easy / 1.0 normal / 1.25 hard)
 */
export function freshDay(mult = 1.0) {
    return {
        // Clock & core stats
        time: 8 * 60,
        fl: 0, al: 0, cr: 0,

        // Blind run: was the day played without readouts from the first
        // minute? engine_core sets this at the start of a day; both toggles
        // clear it the moment someone adjusts them mid-day.
        // Reputation as it stood at the start of the day. The team view uses
        // it to show what today moved: the absolute value on its own says
        // nothing about whether you are getting it right just now.
        repAtStart: {},

        blindRun: false,

        // Has the 13:37 moment already been shown today? (see checkLeetMoment)
        leetSeen: false,

        // What the day's easter eggs left behind, for tonight's diary (6.3,
        // data_diary.js, the detail slot). Day-scoped on purpose: a reloaded
        // day still knows, and the next morning forgets.
        //   vendingVisited  the machine on the third floor was opened -
        //                   Mueller then refuses to write about it
        //   intranetVisited the SCENE opened the intranet (sq_boss_snoop),
        //   boardVisited    the scene opened the noticeboard
        //                   (cof_bulletin_board). Since 7.1 both windows
        //                   also open from the side panel once found, and
        //                   the diary lines tell the scene - Dr. Wichtig in
        //                   the doorway, the coffee machine dawdling - so a
        //                   visit from the panel sets neither.
        //   hrRecordsRead   which personnel files were opened behind the HR
        //                   login: 'schnoesel', 'mueller' (record ids from
        //                   data_intranet.js, hr.page.accounts)
        //   loreRead        the company chronicle was opened
        vendingVisited: false,
        intranetVisited: false,
        boardVisited: false,
        hrRecordsRead: [],
        loreRead: false,

        // Stat curve of the day, one point per decision. The end screen draws
        // it; nothing else reads it. Kept flat and tiny (four numbers a step,
        // ~40 steps a day) so it can travel into the archive later if wanted.
        //
        // The first point is written again once the day's own figures stand
        // (engine_events.startCurve): a hard day begins with two tickets, a
        // Tuesday with Monday's aggro.
        //
        // The letters are the ones an option uses: m the minute of the day,
        // l/a/b the three bars. Up to 5.0 the point read { t, f, a, c }, with
        // t for the clock - the same letter an option spends on its button
        // text. engine_core.migrateStatPoints() carries old saves across.
        statHistory: [{ m: 8 * 60, l: 0, a: 0, b: 0 }],
        tickets: mult > 1.0 ? 2 : 0,                                  // Monday starts in the hole
        excusesLeft: mult < 1.0 ? 3 : (mult > 1.0 ? 1 : 2),
        // Counted directly when the player spends one. The diary used to
        // derive this from "start value minus what is left", which broke the
        // moment excusesLeft GREW past its start (the nightly +1, the morning
        // mood): a lie actually told that day then reported as zero.
        excusesUsed: 0,

        // The three excuses laid out for this scene, as indices into
        // data_excuses.js, and the scene they were drawn for: closing and
        // reopening the box must not deal new ones, or a player can leaf
        // through the whole pool without ever spending an excuse. And who is
        // within earshot, by id, where nobody stands in front of him.
        excuseOffer: null,
        excuseFor: null,
        excuseEar: null,
        // What he has told so far in this run (8.2): { x: the excuse, w: who
        // heard it, how they took it, v: which line, s: the scene, at: the
        // minute, d: the day }. And the scenes he ran from, by id. A week
        // carries both through its nights. See engine_excuses.js.
        lies: [],
        fled: {},

        // What of the week was there already when this day began, for the
        // diary, which tells the day (engine_diary.factsOf): how many scenes,
        // which things in the backpack, and which of the badges that hang on
        // them had been told on an evening before.
        dawnScenes: 0,
        dawnItems: [],
        dawnTold: [],
        // the valve and the warning, which stay with the week
        dawnWarned: [false, false],

        // Progress
        inventory: [],
        // SvelteSet, not Set - see the note on Sets below.
        usedIDs: new SvelteSet(),
        usedEmails: new SvelteSet(),
        storyFlags: {},
        // The minute of the day each of today's story flags was set at (8.2). Only
        // a follow-up marked `due` reads it (engine_events.dueFollowUp). Not
        // carried over a night: a flag without a minute is from an earlier day,
        // and that is old enough.
        flagAt: {},
        // Which way each scene went, in the order they were answered: event id
        // -> [day, answer, minute], the answer an option's index, a chain's or
        // chat's result or 'fail', the minute when it was taken (since 8.1, for
        // the day's film: engine_film.js). A story flag says that a decision was made; the
        // pixel stage has to know what came of it, or a notice torn off at ten
        // hangs there again after a reload (engine_stage.js). Nothing in the
        // game reads it. An older save has none.
        answers: {},
        // The mails answered today, for tonight's diary: id -> [option, minute].
        mailAnswers: {},
        // Who owes him a favour, who has an account open and what of it is
        // going on today (8.1): engine/favours.js, engine_favours.js.
        favours: freshFavours(),
        // What he did on the company's portal, and which of its articles he has
        // had before him (8.2): engine/portal.js, engine_portal.js.
        portal: freshPortal(),
        // What he pinned up, signed and tore off at the noticeboard, and which
        // of its notes he has had before him (8.2): engine/board.js.
        board: freshBoard(),
        // Where in all the house has to tell this run begins (8.2): engine/turn.js.
        turn: freshTurn(),
        // Was the last errand a chat? Then the next one is not (chat.js, notTwoChats).
        chatLast: false,
        // The last chat he answered today, for the lock screen: { who, said, at },
        // the first two as recipes. Written by leaveChat().
        lastChat: null,
        achievements: [],
        // Ids of the achievements earned today. Resolved to words only when
        // the end screen renders, so a saved day carries no language.
        achievedIds: [],
        coffeeConsumed: 0,
        emailsIgnored: 0,

        // Day flow
        activeEvent: false,
        isLoadingPool: false,   // guards the async gap while a data pool loads
        buttonsDisabled: false, // action bar locked while an event resolves

        // The one action button the tutorial has unlocked while the rest of
        // the bar stays shut, by id, or null.
        //
        // It has to live in the state and not on the element: ActionBar binds
        // `disabled` to buttonsDisabled, so Svelte rewrites the attribute on
        // every update and a `btn.disabled = false` set from tutorial.js is
        // gone again by the next render. That is exactly what happened - the
        // tutorial pointed at the CALL button and the button could not be
        // pressed.
        tutorialUnlocked: null,

        // The tutorial step the action bar is showing, or null when it is
        // showing none: before the lesson starts, and while a modal has taken
        // over and clearGlows() has switched the lights off. ActionBar dims the
        // locked buttons off this field and rings the free one off
        // tutorialUnlocked above - two questions, because an info step dims the
        // whole bar without freeing anything.
        //
        // tutorial.step stays the lesson's own counter. This is what is on
        // display, not where the lesson stands.
        tutorialStep: null,
        bossBarPercent: 100,    // boss fight timer bar, read by EventView.svelte
        bootLines: [],          // startup sequence, read by BootView.svelte
        dayActive: false,
        lunchDone: false,
        meetingDone: false,   // week Friday finale (v5.0); day mode never sets it
        morningMoodShown: false,
        ticketWarning: false,
        chefWarningReceived: false,
        rageWarningReceived: false,
        pendingEnd: null,
        drunkEndTime: 0,
        // Cooldowns per item id: { stressball: 240, ... } holds the minute
        // an item was last used. Used to be a single lastStressballTime for
        // the whole backpack, which was fine while exactly one item had a
        // cooldown - a second one would have blocked the first.
        itemCooldowns: {},

        // Currently open event. These four are the ones that used to leak:
        // a stale currentPhoneEvent reappears as soon as any new event sets
        // activeEvent back to true.
        currentEventId: null,
        currentEventType: null,
        // The gala station of the event on screen (its `loc`), null anywhere
        // else. The music reads it: the band sounds as it would from there.
        currentEventLoc: null,
        currentPhoneEvent: null,

        // Phone view model. components/PhoneView.svelte renders from it:
        // `open` switches between standby and the chat app, `messages` grows
        // as the conversation runs, `options` holds the current replies.
        // `node` is the chat node on screen; relocaliseScene() repaints its
        // replies from it after a language switch.
        phone: { open: false, notification: false, appName: '', title: null, messages: [], options: [], node: null, coming: false, outcome: null },
        currentChainEvent: null,
        currentChainType: null,
        // Which node of that chain is on screen. Only relocaliseScene() reads
        // it, to repaint the same node after a language switch.
        currentChainNode: null,
        pendingItem: null,

        // Email system. `email` is the mail currently on screen;
        // components/EmailView.svelte renders it, isEmailOpen the overlay.
        email: null,
        isEmailOpen: false,
        // Set once the mail is answered: the window stays open and shows what
        // came of it until engine.closeEmail(). Which reply (an index into
        // email.opts, -1 when the time ran out), the values that moved, and the
        // follow-up mail it queues. An index rather than the words, so the
        // outcome follows a language switch with the rest of the letter.
        emailOutcome: null,
        emailPending: false,
        lastEmailTime: 0,
        lastEmailEventId: null,

        // News ticker
        lastNewsTime: 0,
        // Likewise the ticker. A recipe rather than a bare index, because the
        // tutorial puts a dictionary line up there instead of a pool entry -
        // one mechanism covers both.
        activeNews: null,
        lastMoodId: null,
        lastLogMsg: "",

        // Terminal view model. components/Terminal.svelte owns #terminal-content
        // and renders from here, so nothing else may write to that element.
        //
        // mode is one of idle, event, result, morning, boot. Set it through
        // engine.setTerminal*() rather than here, so the container's class
        // attribute stays in step with the mode.
        terminal: { mode: 'idle', variant: 'system', className: '' },

        // Activity log. Lives here so a day restart empties it along with
        // everything else instead of needing its own clean-up step.
        logEntries: [],

        // Party mode
        isPartyMode: false,
        partyProgress: 0,
        currentPartyKey: null,
        // What the working day closed on: { time, tickets, fl, al, cr } at
        // 16:30, taken by startParty() before the evening wipes the three
        // stats and moves the clock to 17:00. The gala ends the run, and the
        // leaderboard and the week's balance sheet score the DAY, not the
        // party - until 7.1.1 they read the party's figures, the radar always
        // 0. Never saved with a value: neither save runs during the party.
        closingFigures: null,

        // Timer handles. Nulled rather than left dangling — an expired handle
        // is still truthy, and triggerEmail() treats that as "timer running".
        bossTimer: null,
        emailTimer: null,
        emailDelayTimer: null,
        emailChainTimer: null,
        emailCooldownTimer: null,
        phoneTypeTimer: null,
        newsTimer: null,
        // The boot line-printer chain and the week picker's delayed reset()
        // shared one property of every timer above - they fire into whatever
        // day exists later - without sharing the registry: a restart during
        // the boot animation ran TWO chains at once, interleaved their lines
        // and ended in a double reset().
        bootTimer: null
    };
}

/**
 * The wall clock as the game prints it: minutes since midnight -> "HH:MM".
 * One formatter for every surface - before 6.1.1 this pair of lines existed
 * six times across components and engine, and the next tweak (or the next
 * copy forgetting the padStart) had six places to miss.
 */
export function formatClock(minutes) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
}

/** Timer fields cleared on every day restart. Kept next to the factory so the two stay in sync. */
export const DAY_TIMERS = [
    'bossTimer', 'emailTimer', 'emailDelayTimer', 'emailChainTimer',
    'emailCooldownTimer', 'phoneTypeTimer', 'newsTimer',
    'bootTimer'
];

/**
 * Tutorial fields: part of the day, deliberately not part of the save.
 *
 * They say which step the action bar is showing and which button that step has
 * freed - and both are only true while the lesson is running. A reload ends the
 * lesson, so a save that carried them restores a bar that is dimmed with
 * nothing left to undim it. That is not theory: leave the tutorial through the
 * main menu and the day is written to storage mid-step.
 *
 * Same argument as DAY_TIMERS above - they belong to the session, not to the
 * workday. saveDay() skips them on the way out, applyRestoredDay() on the way
 * back in; a save is never allowed a say over the tutorial.
 */
export const TUTORIAL_FIELDS = ['tutorialStep', 'tutorialUnlocked'];

/**
 * The day, as it goes into storage.
 *
 * freshDay() decides which fields belong to a day, and the two lists above
 * decide which of them a save has no business carrying. That is one rule, and
 * it used to stand twice: saveDay() and saveWeek() held the same loop with the
 * same two exclusions, character for character. A third exclusion would have
 * had to be found in both.
 *
 * Sets become arrays on the way out, because JSON has no Set.
 */
// The key set of a day, computed once: it does not depend on the multiplier,
// and snapshotDay runs after every single action - building a full day object
// (two Sets, a dozen arrays) just to enumerate its keys was a per-click
// allocation for a static list. Still derived FROM the factory, so a newly
// added day field cannot be forgotten here.
const DAY_FIELDS = Object.keys(freshDay()).filter(
    key => !DAY_TIMERS.includes(key) && !TUTORIAL_FIELDS.includes(key)
);

export function snapshotDay(state) {
    const day = {};
    for (const key of DAY_FIELDS) {
        const value = state[key];
        day[key] = value instanceof Set ? [...value] : value;
    }
    return day;
}

/**
 * Mutable game state.
 *
 * The .svelte.js extension is what lets this file use runes. Wrapping the
 * state in $state() makes every read from a component reactive: the engine
 * keeps mutating `state.time` and friends exactly as before, and any markup
 * that reads those fields updates on its own.
 *
 * That is what allows the vanilla engine and Svelte components to coexist
 * during the migration instead of having to switch everything at once.
 *
 * CAUTION for components: importing this binding shadows the $state rune.
 * Svelte reads `$name` as a store subscription, so in any file that imports
 * `state`, writing `$state(...)` compiles to a store access and fails with
 * store_invalid_shape. Use $derived, or an attachment for element refs.
 *
 * Note on Sets: $state does not make Set or Map reactive - wrapping the object
 * around them changes nothing about what .add() notifies. usedIDs and
 * usedEmails are therefore SvelteSet from 'svelte/reactivity'.
 *
 * They were plain until 6.0, licensed by a comment saying no view read them.
 * By then EventView.svelte did: the party hub greys out a station once its
 * pool is exhausted, and that test is `!usedIDs.has(id)`. It happened to be
 * right anyway, because every .add() sits in renderTerminal() and every
 * .delete() ends in setTerminalIdle(), so state.terminal was replaced in the
 * same breath and the $derived re-ran off THAT. A correctness that rests on
 * an ordering nobody wrote down is a bug waiting for the first caller who
 * changes a Set without touching the terminal.
 *
 * The cost is close to nothing: SvelteSet extends Set (so `instanceof Set` in
 * both save paths still holds), and has() only creates a per-key source on a
 * HIT. The pool filters are almost all misses, and those read one version
 * counter and stop.
 */
/**
 * The live game state.
 *
 * Everything scoped to one workday comes from freshDay(), so the initial state
 * and the state after a restart cannot drift apart. Adding a field to the
 * factory is enough - it exists from boot without a second declaration here.
 *
 * That mattered: logEntries was only declared in freshDay(), and since
 * freshDay() runs on a day restart rather than at boot, state.logEntries was
 * undefined until the first restart. log() then threw on .push(), the global
 * error handler swallowed it, and any function that logged mid-way silently
 * stopped there - after applying stats but before rendering the result.
 *
 * Below the spread: everything that must OUTLIVE the day.
 */
/**
 * From this many open tickets on, the day is visibly slipping: the counter in
 * the header pulses and the phone in the action bar is highlighted. One
 * constant for both, because two of them drifted apart once already - the
 * header warned from eight, the button from seven.
 */
export const TICKET_WARNING = 8;

/**
 * The archive as a new career starts it.
 *
 * ONE source for the shape: the boot state below and the hard reset both take
 * it from here. The reset used to build its own literal and dropped
 * seenEvents, seenFlags, knowledgeRead and the chronicle on the way - the
 * hand-maintained-list mistake PROGRESS_KEYS exists to prevent, one file over.
 *
 * stats and chronicle are seeded here although the running game also creates
 * them on demand (`archive.stats ?? {}`, `archive.chronicle ??= []`): a shape
 * with every field is one a test can hold other shapes against.
 */
export function freshArchive() {
    return {
        items: [],
        achievements: [],
        achievementDiffs: {},
        reputation: {},
        // When it last moved, and in which run (state.runId): two runs can lie
        // in the save beside each other, and the one that comes back may not
        // undo what the other has earned. See engine_core.restoreReputation().
        repAt: 0,
        repRun: 0,
        // Evidence for the compendium: which events were opened and which
        // story flags were raised, across the whole career. Stored raw rather
        // than as unlocked entries, so notes added in a later version light up
        // for players who already saw the scene.
        seenEvents: [],
        seenFlags: [],
        // Which doors of a scene this career has already opened. The key is
        // the event id, or `id:node` for a scene inside a nodes block - 313
        // of the 1612 scenes with a choice carry no id of their own. The
        // value packs the taken options as a bitmask and, above bit 16, the
        // option COUNT the scene had when it was written: insert an option
        // later and every index below it would mean a different door, so a
        // record whose count no longer matches is dropped rather than
        // believed. A map and not a list of `id#i` strings: 33 KB against 80
        // when full, beside the 24 that seenEvents already takes.
        seenOptions: {},
        // The windows a scene opened once and the career keeps since:
        // 'intranet', 'board'. See doors.js.
        doors: [],
        // The floors of the house on which the player poked something while
        // looking around, by the stage's ids (8.0): all eight earn
        // ach_department. See engine_stage.stagePoked().
        pokedFloors: [],
        // Whether this career knows the pixel look, so that nobody is asked
        // about it twice (8.0). See engine_stage.offerLook().
        lookMet: false,
        // What the player has seen the people of the house do of their own
        // while looking around, by the stage's keys (`life.egon.keys`): the
        // notebook under the portraits counts them (8.0). See
        // engine_stage.stageObserved() and stage/src/sim/lives.js.
        observed: [],
        // The career days on which the player watered Hubert, the ficus of the
        // second floor, and found the rubber duck (after 8.1). See
        // engine_stage.stageKept(), stage/src/sim/hubert.js and duck.js.
        wateredDays: [],
        duckDays: [],
        // His diary, page by page (8.2): ids and figures, never a sentence. See
        // engine/diary_page.js for a page and engine/diary_book.js for the book.
        diary: [],
        // What the last day of the day mode left open between him and the
        // colleagues, and the last entry in everybody's file; `at` is when it
        // was written. See engine_favours.keepFavours().
        desk: { at: 0, owed: [], sore: [], bill: null, book: {} },
        // Which sort of excuse he has seen whom believe or not, 'egon/house':
        // the cards say it from then on. See engine_excuses.excuseHint().
        believed: [],
        // How far the house has got with its posts, notes and stories: where the
        // next run begins (engine/turn.js).
        turn: freshTurn(),
        // Which theme weeks the career has had (engine/themes.js); null in one
        // from before 8.3, whose next week has a theme at once.
        themes: null,
        // The development talks held so far and what was agreed in the last one
        // (engine/talk.js); null before the first.
        talks: null,
        // What he said to the deals sales wanted signed off, by the day of the
        // career (engine/sales.js), and which personnel files he has read
        // behind the HR login (ach_files).
        deals: [],
        files: [],
        // Whose favour this career has redeemed (ach_favours).
        favoursUsed: [],
        // How often each colleague's favour, account and peace has been told:
        // the prose has two versions of each, and they take turns.
        told: {},
        // Per compendium entry: how many notes had been read the last time it
        // was opened. An entry counts as unread again once it has more than
        // that, so a later note re-flags an entry that was already seen.
        knowledgeRead: {},
        // What of the finds and the achievements has been looked at, by id and
        // grade: whatever is not in here wears a mark (engine/archive_news.js).
        viewed: {},
        // The lore book's handwritten page and the career counters.
        chronicle: [],
        // The one evening, if it happened: { finale, day }. Its own field and
        // NOT a chronicle entry - see engine_core.recordGala().
        gala: null,
        stats: { daysStarted: 0, daysSurvived: 0, daysRageQuit: 0, daysFired: 0 },
    };
}

/**
 * The key bindings a new player starts with, and what the reset button
 * restores. One copy: until the read-aloud key arrived the same object stood
 * here and again in engine_ui.resetKeybinds(), and a binding added to one of
 * them would have been missing after a reset - or missing for everyone who
 * never pressed it.
 *
 * V is "voice" and "vorlesen" at once, which makes it the one letter that
 * means the same thing in both languages.
 */
/**
 * The audio levels a new player starts with, and what the settings reset
 * restores. Named once for the reason DEFAULT_KEYBINDS is: the reset used to
 * carry its own numbers, and when the music default came down to 0.15 to sit
 * under the narrator, the reset went on restoring 0.2.
 */
export const DEFAULT_SFX_VOLUME = 0.5;
export const DEFAULT_MUSIC_VOLUME = 0.15;
export const DEFAULT_NARRATION_VOLUME = 1;

/**
 * How fast the narrator reads, as a playback rate. The recordings are made at
 * one speed and the browser stretches them with the pitch kept, so 1.5 is a
 * quicker reader rather than a higher voice. The range is what stays
 * intelligible on the stock voice: below 0.75 the pauses drag, above 2 the
 * words start to smear.
 */
export const DEFAULT_NARRATION_RATE = 1;
export const NARRATION_RATE_MIN = 0.75;
export const NARRATION_RATE_MAX = 2;
/** A stored or typed rate made safe: a number, inside the range. */
export function clampNarrationRate(v) {
    const n = parseFloat(v);
    if (!Number.isFinite(n)) return DEFAULT_NARRATION_RATE;
    return Math.min(NARRATION_RATE_MAX, Math.max(NARRATION_RATE_MIN, n));
}

/**
 * What the narrator reads when it is switched on - each kind can be turned off
 * on its own in the settings. The button beside the excuse (and V) reads any
 * scene regardless: it is the player asking, not the narrator offering.
 *
 *   events       the terminal's scenes and outcomes
 *   emergencies  an emergency's scene - while it is read, its clock waits
 *   mails        what came of an answered mail (7.1), never the letter
 *   excuses      the excuse offered when the player flees a scene (7.1)
 *   endings      the closing line of the end screen (7.1)
 *   morning      the morning screen
 *   valves       the rage valve and the written warning
 *   halgerd      H.A.L.G.E.R.D.'s two first words and the tutorial
 */
export const DEFAULT_NARRATION_KINDS = Object.freeze({
    events: true, emergencies: true, mails: true, excuses: true, endings: true, morning: true,
    valves: true, halgerd: true, favours: true, talk: true
});

/** A stored kinds object made safe: unknown keys dropped, missing ones filled. */
export function mergeNarrationKinds(saved) {
    const out = { ...DEFAULT_NARRATION_KINDS };
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
        for (const k of Object.keys(out)) if (typeof saved[k] === 'boolean') out[k] = saved[k];
    }
    return out;
}

export const DEFAULT_KEYBINDS = Object.freeze({
    actCoffee: 'q', actQuest: 'w', actServer: 'e', actCall: 'r',
    opt1: '1', opt2: '2', opt3: '3', confirm: 'Space',
    readAloud: 'v', radio: 'f', favour: 'g'
});

/**
 * A player's stored bindings, made safe to use. Pure, and exported so the
 * week suite can hand it a store and look at what comes out - the factory
 * below only ever runs once, at module load, against the real localStorage.
 */
export function mergeKeybinds(saved) {
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) saved = {};
    saved = { ...saved };
    const defaults = DEFAULT_KEYBINDS;

    // Drop obsolete keys left over from older savegames
    for (let k in saved) {
        if (!Object.hasOwn(defaults, k)) delete saved[k];
    }

    // Fill in missing keys - and repair non-STRING values, not just missing
    // ones. A hand-edited or corrupted store could carry a number here, and
    // keyBinds.confirm.toLowerCase() then threw on every keypress, which is
    // exactly what this exists to prevent.
    //
    // A binding that is NEW to this player gets its default only if no other
    // action already holds that key. Somebody who put coffee on V before the
    // read-aloud key existed would otherwise find both on one key, and
    // whichever the handler asks first would win without a word. Such a
    // binding stays empty instead - '' matches no key - and the key menu shows
    // it as free to set. It is asked again on every start, so it takes its
    // default the day the player moves the other one away.
    for (let k in defaults) {
        if (saved[k] && typeof saved[k] === 'string') continue;
        const taken = Object.entries(saved)
            .some(([other, key]) => other !== k && typeof key === 'string'
                                    && key.toLowerCase() === defaults[k].toLowerCase());
        saved[k] = taken ? '' : defaults[k];
    }
    return saved;
}

export const state = $state({

    ...freshDay(1.0),

    // Difficulty multiplier (1.0 = default / "Mittwoch"). Set once when the
    // player picks a day and kept across restarts. Day mode identity - the
    // week never writes it; week formulas go through engine.effMult().
    difficultyMult: 1.0,

    // Which run is being played, a day or a week: the moment it began. It
    // travels in the run's save. 0 before the first one.
    runId: 0,

    // The week run (v5.0). Outlives every single day by definition; the
    // per-day fields it carries across nights stay in freshDay() and are
    // written back by engine_week.advanceWeekNight() after each reset.
    week: {
        active: false,      // is a Monday-to-Friday run in progress?
        level: null,        // 'easy' | 'normal' | 'hard' (Erholt/Genervt/Urlaubsreif)
        dayIndex: 1,        // 1 = Montag ... 5 = Freitag
        weekLog: [],        // one summary line per finished day, for the balance sheet
        repAtWeekStart: {}, // reputation snapshot from Monday morning
        theme: null,        // what the week is about, or null (engine/themes.js)
    },
    // The sheets of the theme weeks are loaded, and their folder is open
    // (engine_themes.js).
    weeksThere: false,
    folderOpen: false,
    // The development talk on the desk, or null (engine_talk.js).
    talk: null,

    // Whether the archive modal is on screen. components/ArchiveView.svelte
    // only renders while this is true, so its images load on first open.
    archiveOpen: false,
    // The backpack, for the same reason (components/InventoryView.svelte).
    inventoryOpen: false,

    // The lore book. Same reason as archiveOpen: no point building it until
    // someone opens it.
    loreOpen: false,

    // The company intranet. components/intranet/IntranetView.svelte renders the
    // browser window and the pages inside it; nothing exists until it opens.
    intranetOpen: false,

    // The dead vending machine on the third floor (6.3), opened by
    // sq_kevin_geheim_2 through CMD:OPEN_VENDING. `vending` is THIS visit:
    // what was taken (one of 'magazine', 'printout', 'c4' - house rule 2 allows
    // a single one) and whether the sandwich has fallen yet. Outside freshDay()
    // on purpose: a visit lasts as long as the window is open and has no
    // business in the day's save file. What outlives it - how often the
    // machine was visited, and where the player signed - is career, and sits
    // in archive.stats.
    vendingOpen: false,
    vending: null,

    // What the company pages say about you right now. Filled by
    // engine_portal.buildIntranet() on every open. Deliberately outside freshDay(): it is rebuilt
    // before it is ever read, and it has no business in the day's save file.
    intranetData: null,
    // The noticeboard while it stands open: { fresh: [keys] }, what he had not
    // had before him until this visit. Null while it is shut.
    boardVisit: null,


    // The big centre modal. components/EndModal.svelte renders it.
    //
    // `title` and `lead` hold RECIPES on an end or night screen (a plain string
    // on a warning, which is dismissed long before anything can switch the
    // language), `balance` and `party` are snapshots of numbers and ids, and
    // `diary` is the draw the page was made from - nothing here is a sentence.
    modal: { open: false, title: '', text: '', isEnd: false, lead: '', cause: null, diary: null,
             balance: null, party: null },

    // Achievement notifications currently on screen.
    // components/AchievementToasts.svelte renders them.
    toasts: [],

    // Tutorial speech bubble. components/TutorialPointer.svelte renders it;
    // tutorial.js still positions it, because that needs real element
    // measurements.
    //
    // KEYS, not sentences: the component resolves them, so the bubble follows
    // a language switch like everything else on screen. Held as finished text
    // it froze in the language the step opened in.
    tutorialPointer: { visible: false, faded: true, titleKey: '', descKey: '', confirmable: false },

    // Aggregated Steam figures. Desktop only; stays in its loading state on
    // the web because platform.globalStats() resolves to null there.
    globalStats: { data: null, loading: false, failed: false },

    // The week leaderboards (desktop only, components/LeaderboardView.svelte).
    // `boards` holds what was fetched per level for the scope on show; the
    // whole object is replaced on every open, which is the view's signal.
    leaderboard: { scope: 'global', mode: 'day', boards: null, mine: null, loading: false, failed: false },
    // The menu page a window was opened from (engine_ui.backToMenu()): the
    // statistics and the leaderboard show a way back to it while it is set.
    menuReturn: null,
    // Counts the openings, so the view can reset its tab on each one without
    // also resetting it when only the scope is flipped.
    leaderboardOpens: 0,
    // What the last finished run was worth and what Steam made of it, with
    // the mode it belongs to - see engine_scores.sendScore(). Read by the end
    // screen and by the leaderboard, which opens on that run's board.
    scoreSubmit: null,

    // Persistent archive (survives a day restart, mirrored into localStorage).
    // The shape lives in freshArchive() above, which the hard reset uses too.
    archive: freshArchive(),

    // Whether the knowledge modal is on screen; the view builds on demand.
    knowledgeOpen: false,
    // The diary, and the number of the page it opens on (0 the contents).
    diaryOpen: false,
    diaryAt: 0,

    // Reputation system (-100 to +100).
    // Re-seeded from DB.chars in core.loadSystem(); these are only the defaults.
    reputation: {
        "Kevin": 0,
        "Chantal": 0,
        "Egon": 0,
        "Dr. Wichtig": 0,
        "Gabi": 0,
        "Frau Elster": 0,
        "Markus": 0
    },

    // User settings
    visualFX: localStorage.getItem(KEYS.visualFX) !== 'false',
    audioEffects: localStorage.getItem(KEYS.audioEffects) !== 'false',
    audioVolume: parseFloat(localStorage.getItem(KEYS.audioVolume) || String(DEFAULT_SFX_VOLUME)),
    musicEnabled: localStorage.getItem(KEYS.musicEnabled) !== 'false',
    // 15% since 6.4, and the number is derived rather than chosen: the
    // recordings come in at -23.6 LUFS, the tracks are levelled to -21.9
    // (engine_audio.MUSIC_TRIM), and 0.15 puts the music 15 dB under the
    // voice - broadcast practice for a bed under narration. Reaches new
    // players only; a stored setting is the player's and is not rewritten.
    musicVolume: parseFloat(localStorage.getItem(KEYS.musicVolume) || String(DEFAULT_MUSIC_VOLUME)),
    // The narrator. On by default - 15 hours of speech is not an easter egg -
    // and at the top of its range, because the recordings come in at -23.6
    // LUFS and the music is levelled 15 dB below that. See engine_audio.MUSIC_TRIM.
    narrationEnabled: localStorage.getItem(KEYS.narrationEnabled) !== 'false',
    narrationVolume: parseFloat(localStorage.getItem(KEYS.narrationVolume) || String(DEFAULT_NARRATION_VOLUME)),
    narrationRate: clampNarrationRate(localStorage.getItem(KEYS.narrationRate) ?? DEFAULT_NARRATION_RATE),
    narrationKinds: (() => {
        try { return mergeNarrationKinds(JSON.parse(localStorage.getItem(KEYS.narrationKinds))); }
        catch { return mergeNarrationKinds(null); }
    })(),
    currentMusicTrack: null,
    // GlobalCorp FM (7.2, engine_radio.js): the switch, and whether a spot is
    // on air right now - the header's label reads it. Outside freshDay(): a
    // spot belongs to the session, never to the save.
    fmEnabled: localStorage.getItem(KEYS.fm) !== 'false',
    fmOnAir: false,
    // What it says, for whoever cannot hear it (components/RadioLine.svelte):
    // the switch, the words of the spot on air, whether the jingle plays
    // first, and how much of the recording has played, 0 to 1.
    fmCaptions: localStorage.getItem(KEYS.fmCaptions) !== 'false',
    fmWords: null,
    fmJingle: false,
    fmDone: 0,
    // What the sign above the terminal shows (7.2.1): 'off', 'idle', 'ready',
    // 'asked' or 'onair'. Written by radioSync() and nowhere else.
    fmStation: 'off',
    // The read-aloud button (components/ReadButton.svelte) reads these two,
    // which is why they are here and not on the voice object: the modules are spread
    // into `engine`, so a component watching a plain property there would never
    // hear about it again. `narratable` is the sentence the TERMINAL last
    // showed - window text goes through narrateWindow() and stays out of it, or
    // the button would offer to repeat a tutorial bubble over a working day.
    // Neither is in the save: both are outside freshDay().
    narratable: null,
    narrating: false,
    // Which chapter of the chronicle the running line reads, for the glyph
    // on its button (7.1). Written by _speak() for every line, null for any
    // that is not a chapter, so it can never outlive the reading.
    narratingChapter: null,
    oneClickItem: localStorage.getItem(KEYS.oneClickItem) === 'true',
    fastChat: localStorage.getItem(KEYS.fastChat) === 'true',
    // How often each yellow note has hung, null until one did (notes.js).
    notes: readNotes(localStorage.getItem(KEYS.notes)),
    blindStats: localStorage.getItem(KEYS.blindStats) === 'true',
    blindTickets: localStorage.getItem(KEYS.blindTickets) === 'true',
    autoHidePhone: localStorage.getItem(KEYS.autoHidePhone) === 'true',
    compactMode: localStorage.getItem(KEYS.compactMode) === 'true',
    textSize: localStorage.getItem(KEYS.textSize) || 'normal',
    scanlines: localStorage.getItem(KEYS.scanlines) !== 'false',
    screenShake: localStorage.getItem(KEYS.screenShake) !== 'false',
    dayFilm: localStorage.getItem(KEYS.dayFilm) !== 'false',
    film: null,       // while the day's film runs: what it shows (engine_film.js)
    // The desktop window: 'full' or a size, and the sizes this screen has room
    // for. Read from the shell when the display settings are looked at, and
    // kept there (electron/window.cjs); in a browser the list stays empty.
    windowMode: 'full',
    windowSizes: [],
    windowScreen: '',  // what full screen is on this screen, '2560x1440'
    // The pixel look (engine_stage.js): switched on (set at boot by
    // stageBoot(), the stored choice or the default), and on screen, which is
    // what the components branch on. Then what the stage tells them: where the
    // things to press are while the camera rests (null otherwise), whom or
    // what the player is watching, and whose scene is open, for the portrait
    // beside its result. None of it is in the save.
    stageEnabled: false,
    stageDetail: 'full',      // or 'light', see stage/src/core/frame.js DETAILS
    stageLive: false,
    stageHome: null,
    stageWatching: null,
    stageScene: null,
    // the day is over and the house plays its evening behind the time card
    stageEvening: false,
    // whose face beside the displays has its card open (favour_view.js)
    favourTip: null,
    // the morning's mood, drawn while Müller is still on his way (comingMood)
    nextMoodId: null,
    // the four things to press still say what they are (StageSigns)
    stageNames: false,

    // Which weekday a new day starts on, or 'ask' for the picker. The odd one
    // out among the settings: a hard reset removes it, because it is a decision
    // about the save rather than about the person playing. It lives here all
    // the same, so the dropdown in components/SettingsView.svelte follows a
    // reset to defaults without having to be told.
    defaultDiff: localStorage.getItem(KEYS.defaultDiff) || 'ask',
    // Same idea for the week mode, kept apart on purpose: the two pickers ask
    // different questions (which weekday vs. how worn out Mueller is), so one
    // shared preset would answer the wrong one.
    defaultWeekDiff: localStorage.getItem(KEYS.defaultWeekDiff) || 'ask',

    // Is "reset to defaults" currently asking whether we really mean it?
    // The engine only sets the flag; the button's wording and colour follow
    // from it in the component - same split as bindFlash below.
    settingsResetArmed: false,

    // --- KEYBOARD MAPPING ---
    showHotkeys: (() => {
        const saved = localStorage.getItem(KEYS.showHotkeys);
        if (saved !== null) return saved === 'true';
        // Default: hide hotkey badges on touch devices
        return !window.matchMedia("(pointer: coarse)").matches;
    })(),

    keyBinds: (() => {
        // Unguarded, a corrupted entry makes this expression throw - and
        // because it is evaluated while the module loads, the whole game would
        // fail to start. When in doubt, fall back to the default bindings.
        let saved = {};
        try {
            saved = JSON.parse(localStorage.getItem(KEYS.keyBinds)) || {};
        } catch {
            saved = {};
        }
        return mergeKeybinds(saved);
    })(),
    isBindingKey: false,
    actionToBind: null,

    // Which binding button flashes red right now, and whether it does so
    // because the key is reserved rather than already taken. Purely visual and
    // short-lived, but it belongs here: components/KeybindView.svelte draws
    // from it, and the engine must not reach into the DOM to say "no".
    bindFlash: null,
    bindFlashReserved: false

});
