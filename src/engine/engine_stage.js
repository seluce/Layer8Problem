import { KEYS } from './keys.js';
import { language } from '../i18n/i18n.svelte.js';
import { DB } from '../data.js';
import { findEventById } from './recipe.js';
import { NAME_OF } from './favours.js';
import { EXCUSES } from './excuses.js';
import { MOTIFS } from './motifs.js';
import { UNASKED_SOUNDS } from './engine_audio.js';
import { stagedTheme } from './themes.js';

/**
 * The pixel look: the stage (stage/ in the repository) fills the window and
 * the interface stands on it.
 *
 * The floor of GlobalCorp drawn as it lives: people at their desks, the
 * coffee machine, the scene of the event that is open, the faces an answer
 * leaves, the traces a decision leaves for the rest of the week. It follows
 * the game and never steers it - nothing here writes to the state the game
 * plays by, and a day without the stage is the same day. What it puts into
 * the archive is the career's record of the house alone: the floors something
 * was poked on (stagePoked) and what the player watched its people do
 * (stageObserved).
 *
 * The stage is loaded only when it is switched on: a dynamic import of
 * stage/src/embed.js, a chunk of its own, so a player who never turns it on
 * never downloads it. Until it has loaded every call here does nothing.
 *
 * TWO LOOKS, ONE GAME. `state.stageLive` says which one is on screen. The
 * components draw the same scene either way (components/stage/ holds the
 * pixel ones), the ids the keyboard and the floating numbers need are the
 * same, and src/stage.css puts the containers of index.html where the look
 * wants them. The classic look stays as it is: for whoever switches the stage
 * off, and on a window too narrow to stand an interface on a picture
 * (stageFits). The tutorial runs in either: its bubble looks for the button it
 * points at by id, and the ids are the same.
 *
 * HOW THE CLOCK FOLLOWS. The game's clock moves on an answer (advanceClock);
 * the stage passes those minutes in the dark of a cut once the player goes
 * on (leapStage), and everybody stands where they are by then. So nothing
 * here listens to the clock. Whenever the terminal goes idle or a new scene
 * opens, the stage is brought on by the difference between the game's time
 * and its own (stageBehind), whatever moved it - an answer, a mail, the lunch
 * break, the meeting.
 *
 * WHAT THE ENGINE TELLS IT, by id only (CLAUDE.md: nothing language-dependent
 * is a comparison value):
 *   stageNewDay()      the morning screen of a new day  (triggerMorningMood);
 *                      after a restart the boot lines began it (stageFollow)
 *   stageOpen()        an event opens                   (renderTerminal,
 *                      triggerBossFight, handleSideQuest for a chat)
 *   stagePick()        which option or result was taken (chooseOption,
 *                      handleChainChoice, handlePhoneChoice), or an
 *                      emergency run out
 *   stageNode()        a chain's next step              (handleChainChoice,
 *                                                        handlePhoneChoice)
 *   stageAnswer()      the answer, with its numbers     (resolveTerminal,
 *                      handlePhoneChoice)
 *   stageFollow()      what the terminal now shows      (_setTerminal, and
 *                      handlePhoneChoice once a chat is over)
 *   stageFavour()      a favour, an open account, or a colleague who comes
 *                      into the open scene          (engine_favours.js)
 *   stageExcuse()      he has talked his way out         (resolveTerminal)
 *   stageMail()        a mail arrives, is answered, runs out, closes
 *   stageRadio()       GlobalCorp FM on air or off, and  (radioSync)
 *                      the spot's id
 *   stageValues()      the three bars, the tickets, what has been found
 *                      (updateUI)
 *   stageEndDay()      the day is over                  (finishGame)
 *   stageLanguage()    the language switched            (engine.js)
 *
 * AND WHAT THE STAGE TELLS THE INTERFACE: where on the screen the things are
 * that can be pressed (state.stageHome, for components/stage/StageSigns), and
 * where the camera is while the player watches (state.stageWatching). The
 * interface in turn says how much of each edge it covers (stageMeasure).
 */

/**
 * What a player gets who has never touched the switch: the pixel look, since
 * the operator released it (15.12.2026). A narrow window keeps the classic one
 * whatever stands here (stageFits).
 */
export const STAGE_RELEASED = true;

// The game's pools by the type the terminal shows them under. Everything
// else is its own pool already (coffee, server, calls, lunch, party).
const POOL_OF_TYPE = { rep: 'reputation', sidequest: 'sidequests', boss: 'bossfights', meeting: 'meetings' };

// The day mode is one weekday, the one its card names (i18n diff.*.name).
const DAY_MODE_WEEKDAY = { hard: 1, normal: 3, easy: 5 };

// How many days of the career the archive keeps for the stage (stageKept).
const KEPT_DAYS = 12;

// The minute by which Müller sits at his desk in the stage's own morning.
const STAGE_AT_DESK = 500;

// The stage's own bookkeeping. Outside state on purpose: none of it belongs
// in a save, and a reactive copy of a module namespace would be a trap.
export const stageRun = {
    mod: null,          // stage/src/embed.js, once loaded
    loading: null,      // the import under way
    day: false,         // a stage day is running
    front: false,       // the house stands behind the start screen, no day yet
    open: null,         // the id of the scene open on the stage
    pick: null,         // { index } or { result } of the option just taken
    answer: null,       // [event id, step, info] of the last answer: a look switched on over its result plays it
    desk: null,         // the favour or the open account on the screen: it lies in no pool (stageFavour)
    measure: null,      // the ResizeObserver behind stageMeasure()
    items: [],          // items used while a window stood over the terminal (stageItem)
    itemWait: null,     // the timer that asks again
};

/** How often an item used behind a window asks whether the window has gone. */
export const ITEM_WAIT_MS = 400;

// What stands on the picture and covers a part of it, by the edge it stands
// at (stageMeasure).
/** The gala's hall between two stations: the party loop comes back to it
 *  (engine_core, engine_events), and it is the one screen of the evening the
 *  player may look around from (stageMayWatch). An id, never its title. */
export const GALA_HUB = 'party_hub';

/** The house's floors by the stage's ids (stage/src/sim/places.js FLOORS):
 *  something poked on every one of them, across days, is ach_department.
 *  The week suite holds the two lists together. */
export const STAGE_FLOORS = ['roof', 'og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];
const STAGE_COVERS = { top: 'stats-header', card: 'terminal-content', phone: 'smartphone', watch: 'stage-watch' };

/** An answer's numbers for the stage: which option (or result), whose standing
 *  it moves and the item it needs, takes or gives - Müller holds that one up. */
export function answerInfo(opt, pick) {
    const num = k => (typeof opt?.[k] === 'number' ? opt[k] : 0);
    return { ...pick, m: num('m'), l: num('l'), a: num('a'), b: num('b'),
        rep: opt?.rep ?? null, loot: !!opt?.loot, item: opt?.req || opt?.rem || opt?.loot || null };
}

/** The pool an event of the loaded tree lies in, by the game's name for it. */
export const poolOf = id => Object.keys(DB).find(p => Array.isArray(DB[p]) && DB[p].some(e => e?.id === id)) ?? null;

/** `then` in the n-th frame from now, or at once without a screen. */
const afterFrames = (n, then) => n && globalThis.requestAnimationFrame ? requestAnimationFrame(() => afterFrames(n - 1, then)) : then();

export const stage = {

    /** On or off for a player who has not chosen. */
    stageDefault: function() {
        return STAGE_RELEASED;
    },

    /** Whether the pixel look may be on right now: switched on, and the
     *  window wide enough. */
    stageFits: function() {
        return !!this.state.stageEnabled && !this.phoneLayout();
    },

    /** At boot: the player's choice, or the default. */
    stageBoot: function() {
        let saved = null;
        try { saved = localStorage.getItem(KEYS.stage); } catch { /* the default stands */ }
        this.state.stageEnabled = saved === null ? this.stageDefault() : saved === 'true';
        try { if (localStorage.getItem(KEYS.stageDetail) === 'light') this.state.stageDetail = 'light'; } catch { /* full */ }
        // A window drawn narrower than the pixel look needs, or wide again.
        globalThis.window?.matchMedia?.(this.PHONE_LAYOUT).addEventListener?.('change', () => this.stageSync());
        this.stageSync();
    },

    /** What a picture of the house may cost: 'full' or 'light'. */
    setStageDetail: function(level) {
        this.state.stageDetail = level === 'light' ? 'light' : 'full';
        try { localStorage.setItem(KEYS.stageDetail, this.state.stageDetail); } catch { /* the session keeps it */ }
        stageRun.mod?.stageDetail?.(this.state.stageDetail);
    },

    /**
     * The pixel look is on by default since 8.0, and somebody who played
     * before would find another game behind the button they always pressed.
     * They are asked once, with the house already standing behind the
     * question; `then` goes on where the button left off. True while it asks.
     *
     * A window too narrow for the look is told nothing and remembers nothing:
     * it may be wide the next time.
     */
    offerLook: function(then) {
        const archive = this.state.archive;
        if (archive.lookMet) return false;
        let chosen = false;
        try { chosen = localStorage.getItem(KEYS.stage) !== null; } catch { /* not chosen, then */ }
        const played = (archive.stats?.daysStarted ?? 0) + (archive.stats?.weeksStarted ?? 0) > 0;
        const modal = globalThis.document?.getElementById('look-modal');
        if (played && !chosen && modal) {
            if (!this.stageFits()) return false;
            this._afterLook = then;
            this.showOverlay(modal);
            return true;
        }
        archive.lookMet = true;
        this.saveSystem();
        return false;
    },

    /** The answer, 'pixel' or 'classic', and on to what the player pressed. */
    chooseLook: function(look) {
        this.state.archive.lookMet = true;
        this.saveSystem();
        this.toggleStage(look !== 'classic');
        this.playAudio('ui');
        this.hideOverlay('look-modal');
        const then = this._afterLook;
        this._afterLook = null;
        then?.();
    },

    /**
     * The switch. `remember` false is the reset: the stored choice goes and
     * the default decides again, so a released stage reaches this player too.
     */
    toggleStage: function(isOn, remember = true) {
        this.state.stageEnabled = !!isOn;
        try {
            if (remember) localStorage.setItem(KEYS.stage, !!isOn);
            else localStorage.removeItem(KEYS.stage);
        } catch { /* the session keeps it */ }
        this.stageSync();
    },

    /**
     * Brings the stage in line with the switch, the window and the day: loads
     * it the first time it is wanted, starts the day the game is in, and runs
     * or stops the frames. Safe to call at any time and as often as wanted.
     */
    stageSync: function() {
        const run = stageRun;
        if (!this.stageFits()) {
            run.day = false; run.open = null;
            this.stageShow(false);
            return;
        }
        if (!run.mod) {
            const canvas = globalThis.document?.getElementById?.('stage-canvas');
            // index.html has put the look on already: the components begin in
            // it too, or the classic buttons stand there until the house comes.
            if (canvas && globalThis.document.body?.classList?.contains?.('stage-live')) this.state.stageLive = true;
            if (run.loading || !canvas) return;
            // A literal path, so the build makes the stage a chunk of its own.
            run.loading = import('../../stage/src/embed.js').then(mod => {
                run.mod = mod;
                mod.stageDetail?.(this.state.stageDetail);
                mod.mountStage(canvas);
                mod.stageLanguage(language());
                mod.onStageView?.(view => this.stageSeen(view));
                mod.onStageObserved?.(key => this.stageObserved(key));
                mod.onStageSound?.(name => this.stageSounded(name));
                mod.onStageKept?.(what => this.stageKept(what));
                this.stageWire(canvas);
                this.stageSync();
            }).catch(err => {
                console.error('The stage did not load:', err);
                this.stageShow(false); // index.html had promised it
            }).finally(() => { run.loading = null; });
            return;
        }
        // A day the game is in and the stage is not: switched on in the
        // middle of it, or restored from the save. It starts where the
        // game stands, without the catch-up being played out.
        if (!run.day && this.stageDayOn()) {
            this.stageBeginDay(true);
            // and the scene the player is in the middle of, if it is one
            const { activeEvent, currentEventId, currentEventType } = this.state;
            const answer = run.answer;
            if (activeEvent && run.desk) this.stageOpen(run.desk, run.desk.type);
            else if (activeEvent && currentEventId) this.stageOpen(findEventById(DB, currentEventId), currentEventType);
            if (run.open && answer?.[0] === run.open) {
                run.answer = answer;
                try { run.mod.gameStage.event(answer[1], answer[0], answer[2]); } catch (err) { console.error('The stage missed an answer:', err); }
            }
        }
        // nothing to play yet: the house behind the start screen
        if (!run.day && !run.front) {
            run.front = true;
            try {
                const now = new Date(), late = run.mod.frontStage?.(now.getMonth() + 1, now.getHours() * 60 + now.getMinutes());
                globalThis.document?.body?.classList?.toggle?.('stage-late', !!late);
            } catch (err) { console.error('The stage has no house to show:', err); }
        }
        this.stageShow(true);
    },

    /** Whether the game is inside a working day the stage can show. */
    stageDayOn: function() {
        return !!this.state.morningMoodShown;
    },

    /**
     * Puts the pixel look on or takes it off, all of it at once: the state
     * the components branch on, the mark src/stage.css reads, the frames.
     * Before the day's first picture - the start screens - the look is
     * already on, with the house behind them and no bars over it.
     */
    stageShow: function(on) {
        const changed = this.state.stageLive !== !!on;
        this.state.stageLive = !!on;
        if (!on) this.skipFilm?.(true);
        stageRun.mod?.playStage(!!on && (stageRun.day || stageRun.front));
        if (!on || !stageRun.day) { this.state.stageHome = null; this.state.stageWatching = null; }
        const marks = globalThis.document?.body?.classList;
        marks?.toggle('stage-live', !!on);
        marks?.toggle('stage-day', !!on && stageRun.day);
        marks?.toggle('stage-front', !!on && !stageRun.day && stageRun.front);
        // index.html set this before anything had loaded: the start screen comes
        // with the house's first picture, and the frame that switches the stage
        // on does not draw one yet.
        if (marks?.contains?.('stage-wait')) afterFrames(on ? 3 : 0, () => marks.remove('stage-wait'));
        this.stageMeasure();
        // drunk is a blur in the classic look and the picture in this one
        if (changed) this.drunkBlur?.();
        // The bars and the buttons of the other look are new elements: a lesson
        // under way has to light them again and point at them.
        if (changed) this.lesson?.relook?.();
    },

    /**
     * Starts the stage's day from the game's state. `jump` plays the time
     * the game is ahead at once (switched on mid-day); otherwise the stage
     * waits at 7:30 and the first idle screen brings it to the game's 8:00.
     */
    stageBeginDay: function(jump) {
        const mod = stageRun.mod;
        if (!mod) return;
        try {
            mod.gameStage.startDay(this.stageDayOf());
            stageRun.day = true; stageRun.front = false; stageRun.open = null;
            this.stageEveningOn(false);
            // the things to press say what they are until the day's first
            // action; after that their keys are enough (StageSigns)
            this.state.stageNames = true;
            this.stageValues();
            if (jump) {
                // Around eight he is only on his way in, and the floor he
                // switches the light on in is dark: the tutorial's first look.
                if (this.state.time < STAGE_AT_DESK) mod.seatStage();
                mod.jumpStage(this.stageBehind());
            }
        } catch (err) { console.error('The stage could not start the day:', err); }
    },

    /** The day the game is in, as the stage begins it. */
    stageDayOf: function() {
        const week = this.state.week;
        const stats = this.state.archive?.stats ?? {};
        return {
            dayIndex: week.active ? week.dayIndex : (DAY_MODE_WEEKDAY[this.difficultyKey()] ?? 3),
            storyFlags: { ...this.state.storyFlags },
            // before the morning screen it is the one that screen will show
            mood: (this.state.morningMoodShown ? this.state.lastMoodId : this.comingMood?.()) ?? null,
            // anything that tells this run from the last, for the weather: the
            // same before the first decision and after it, or a page loaded
            // again in the middle of a day found another sky there
            run: week.active ? `week${stats.weeksStarted ?? 0}` : `day${this.chronicleDayNo()}`,
            seen: [...this.state.usedIDs],
            answers: this.stageAnswers(),
            career: this.stageCareer(),
            theme: stagedTheme(week),
            // the real one: the tree stands in December alone
            month: new Date().getMonth() + 1,
        };
    },

    /** The week's answers for the stage, in their order, with the days since
     *  (0 is today). The scene on screen is left out: it opens anew there, and
     *  its answer follows it (stageSync). */
    stageAnswers: function() {
        const { answers, week, activeEvent, currentEventId } = this.state;
        const today = week.active ? week.dayIndex : 0;
        return Object.entries(answers ?? {})
            .filter(([id]) => !(activeEvent && id === currentEventId))
            .map(([id, [day, k]]) => ({ id, k, ago: today - day }));
    },

    /**
     * What the people of the house may show by now (stage/src/sim/lives.js):
     * days and weeks in the house, the story badges and the events ever seen
     * that a life asks about (embed.js LIFE_ASKS), and what the player has
     * already watched them do. The career, never this run: what a week
     * decided comes with the answers.
     */
    stageCareer: function() {
        const archive = this.state.archive ?? {}, stats = archive.stats ?? {};
        const asks = new Set(stageRun.mod?.LIFE_ASKS ?? []);
        return {
            days: stats.daysStarted ?? 0,
            weeks: stats.weeksStarted ?? 0,
            badges: (archive.achievements ?? []).filter(id => asks.has(id)),
            seen: (archive.seenEvents ?? []).filter(id => asks.has(id)),
            observed: [...(archive.observed ?? [])],
            // today's number in the career, and the days on which the player
            // watered the ficus and found the duck
            day: this.chronicleDayNo(),
            watered: [...(archive.wateredDays ?? [])],
            ducks: [...(archive.duckDays ?? [])],
        };
    },

    /**
     * Müller comes to work: the day begins on the stage with him on his way
     * in, behind the boot lines if there are any and behind the morning
     * screen. He clocks in once that has come (stageFollow), and whoever
     * starts the day earlier than he is at his desk does not wait for him.
     */
    stageArrive: function() {
        if (!stageRun.mod || !this.stageFits()) return;
        this.stageBeginDay(false);
        if (!stageRun.day) return;
        try { stageRun.mod.arriveStage(); }
        catch (err) { console.error('The stage lost Müller on his way in:', err); }
        this.stageShow(true);
    },

    /** The morning screen of a new day (triggerMorningMood). After the boot
     *  lines Müller is on his way already. The tutorial's day has no morning:
     *  it starts where it stands (tutorial.run, stageSync). */
    stageNewDay: function() {
        if (stageRun.day && stageRun.mod?.stageArriving()) return;
        this.stageArrive();
    },

    /** The minutes the game is ahead of the stage. Never negative: a stage
     *  somebody has been watching runs a little ahead (embed.js WATCH_LEAD),
     *  and the next answers take that back. */
    stageBehind: function() {
        return Math.max(0, this.state.time - stageRun.mod.stageMinute());
    },

    /** An event opens: the stage cuts to its place with its people. */
    stageOpen: function(ev, type) {
        const run = stageRun;
        run.answer = null;
        if (run.desk !== ev) run.desk = null;
        if (!run.day || !ev?.id) return;
        try {
            this.state.stageWatching = null;
            if (run.open && run.open !== ev.id) run.mod.gameStage.event('close', run.open);
            // unseen: the scene opens with a cut of its own
            const behind = this.stageBehind();
            if (behind > 0) run.mod.jumpStage(behind);
            run.open = ev.id;
            this.state.stageNames = false;
            this.state.stageScene = { char: ev.char ?? null, type };
            run.mod.gameStage.event('open', ev.id, {
                pool: POOL_OF_TYPE[type] ?? type, char: ev.char ?? null, loc: ev.loc ?? null, about: MOTIFS[ev.id] ?? null
            });
        } catch (err) { console.error('The stage missed a scene:', err); }
    },

    /** Which way the answer about to come went: `{ index }` of the option,
     *  `{ result }` a chain ended in, or `{ fail: true }` for an emergency
     *  whose clock ran out. Read once by stageAnswer(). */
    stagePick: function(pick) {
        // with the minute it was taken at, before its own have passed
        stageRun.pick = pick && { ...pick, at: this.state.time };
    },

    /** A chain has gone on to its next step, in the terminal or on the
     *  telephone: the stage plays what that one tells. */
    stageNode: function(node) {
        const run = stageRun;
        run.pick = null;
        run.answer = [run.open ?? this.state.currentEventId, 'node', { node }];
        if (!run.day || !run.open) return;
        try {
            run.mod.gameStage.event('node', run.open, { node });
        } catch (err) { console.error('The stage missed a step:', err); }
    },

    /** The answer, as the data writes it (answerInfo). */
    stageAnswer: function(opt) {
        const run = stageRun;
        const { fail = false, at = this.state.time, ...pick } = run.pick ?? {}; run.pick = null;
        const step = fail ? 'fail' : 'answer', info = answerInfo(opt, pick);
        // kept with the stage off, too: it may be switched on over the result,
        // or tomorrow
        const id = run.open ?? this.state.currentEventId, week = this.state.week;
        run.answer = [id, step, info];
        const key = fail ? 'fail' : (pick.result ?? pick.index);
        if (id && key != null) {
            const { [id]: before, ...answers } = this.state.answers ?? {};
            this.state.answers = { ...answers, [id]: [week?.active ? week.dayIndex : 0, key, at] };
        }
        if (!run.day || !run.open) return;
        try {
            run.mod.gameStage.event(step, run.open, info);
        } catch (err) { console.error('The stage missed an answer:', err); }
    },

    /**
     * He has an excuse (engine_excuses.js): the scene shows him say it, who
     * believes it and how he leaves, and the house then plays what he has to do
     * (stage/src/staging/acts-excuses.js), in a scene of its own that lies in no
     * pool. Nothing goes into `answers`: the scene he ran from is not answered.
     */
    stageExcuse: function({ x, w, how, call, ear }) {
        const run = stageRun, id = `excuse_${EXCUSES[x].id}`;
        run.pick = null; run.answer = null;
        run.desk = { id, char: null, type: 'excuse' };
        if (!run.day) return;
        try {
            this.state.stageWatching = null;
            run.open = id;
            this.state.stageNames = false;
            this.state.stageScene = { char: null, type: 'excuse' };
            run.mod.gameStage.flee(id, { who: w, how, call, ear });
        } catch (err) { console.error('The stage missed an excuse:', err); }
    },

    /**
     * A favour or an open account (stage/src/staging/acts-favours.js): a scene
     * of its own, 'favour' or 'bill' of `who`, with the friend who comes along,
     * and `key` once something has come of it. 'help' is Egon or Frau Elster
     * coming into the scene that is open already. `cross` takes it badly.
     * `tell` is which of its versions the prose is in (engine_favours.tellOf),
     * and `way` the same of the line that settles an account: the second one
     * has a scene of its own, under the id with a _2 behind it.
     */
    stageFavour: function(kind, who, { pal = null, tell = 0, key = null, way = 0, item = null, hook = false, cross = null } = {}) {
        const told = (id, i) => (i ? `${id}_${i + 1}` : id);
        const run = stageRun, id = kind === 'help' ? run.open : told(`${kind}_${who}${pal ? `_${pal}` : ''}`, tell);
        key &&= told(key, way);
        if (kind !== 'help') {
            if (run.desk?.id !== id) {
                run.desk = { id, char: NAME_OF[who], type: kind };
                this.stageOpen(run.desk, kind);
            }
            if (key) run.answer = [id, 'answer', { result: key }];
        }
        if (!run.day || !id || run.open !== id) return;
        const { gameStage } = run.mod;
        try {
            if (kind === 'help') gameStage.help(who, { pal, item, hook, tell });
            else if (key) gameStage.event('answer', id, { result: key });
            if (cross) gameStage.cross(cross);
        } catch (err) { console.error('The stage missed a favour:', err); }
    },

    /** What the terminal shows now (_setTerminal). Idle is the player going
     *  on: the scene is over and the minutes it cost pass in the dark of one
     *  cut - or, with no stage day yet, one starts where the game stands: a
     *  day restored from the save comes back straight to the idle screen. The
     *  boot lines end the day before and bring Müller in for the next one; the
     *  morning screen lets him clock in. */
    stageFollow: function(mode) {
        const run = stageRun;
        globalThis.document?.body?.classList?.toggle('stage-boot', mode === 'boot');
        if (mode === 'idle' || mode === 'boot' || mode === 'morning') run.desk = null;
        if (mode === 'boot') {
            const was = run.day;
            run.day = false; run.open = null;
            this.stageArrive();
            if (was && !run.day) this.stageShow(this.stageFits());
        }
        if (mode === 'morning' && run.day) run.mod.stageClockIn?.(this.state.time, this.state.lastMoodId ?? null);
        // once the new screen has been drawn and has a height
        setTimeout(() => this.stageMeasure(), 0);
        if (mode !== 'idle') return;
        if (!run.day) {
            if (run.mod && this.stageFits() && this.stageDayOn()) this.stageSync();
            return;
        }
        try {
            const behind = this.stageBehind();
            if (run.open || behind > 0 || run.mod.stageArriving?.()) run.mod.leapStage(behind, run.open);
            run.open = null; this.state.stageScene = null;
        } catch (err) { console.error('The stage lost the clock:', err); }
    },

    /** A mail: 'arrive', 'answer', 'expire' or 'close'. Its minutes pass
     *  once the window has gone. */
    stageMail: function(step) {
        const run = stageRun, mail = this.state.email;
        if (!run.day || !mail?.id) return;
        try {
            run.mod.gameStage.mail(step, mail.id, mail.senderId ?? null);
            if (step === 'close' && !run.open && this.state.terminal?.mode === 'idle') {
                // The window is about to go; the clock is the game's already.
                // Not over a chat, which leaves the terminal idle: the leap
                // would take the camera off Müller and his phone. Its own end
                // catches up with the mail's minutes too (stageFollow).
                const behind = this.stageBehind();
                if (behind > 0) run.mod.leapStage(behind);
            }
        } catch (err) { console.error('The stage missed a mail:', err); }
    },

    /**
     * Where the player stands, for Müller's face and the boss's walks: the
     * three bars, the open tickets, what is
     * in the backpack (the stage puts the quest items at his desk) and how
     * each colleague stands with him, by name (who greets him in passing).
     */
    stageValues: function() {
        const run = stageRun, s = this.state;
        if (!run.day) return;
        try {
            run.mod.gameStage.values({
                l: s.fl, a: s.al, b: s.cr, tickets: s.tickets,
                // the clocks in the house show the minute the header shows
                time: s.time,
                // the board in the IT room keeps to the setting too
                hideTickets: !!s.blindTickets,
                // how drunk Müller is, 0 to 1, and whether the picture may
                // sway with it (the screen shake setting, for the seasick)
                drunk: Math.min(1, this.drunkLevel?.() ?? 0),
                shake: s.screenShake !== false,
                found: { board: !!s.archive?.doors?.includes('board'), intranet: !!s.archive?.doors?.includes('intranet') },
                items: (s.inventory ?? []).map(i => i.id),
                rep: { ...s.reputation },
                // until when the boss is on the golf course and who went
                // along, until when he sits beside
                // Müller, and Egon counts his things
                favours: { golf: s.favours?.calm ?? 0, along: s.favours?.along ?? null, chair: s.favours?.watch ?? 0, dots: s.favours?.shut ?? 0 }
            });
        } catch { /* only the picture */ }
    },

    /** GlobalCorp FM on air: the radio on Müller's desk plays along. */
    stageRadio: function() {
        if (!stageRun.day) return;
        // the spot's id, so that what it announces can stand in the house
        const spot = this.radioIndex !== null ? DB.radio?.[this.radioIndex]?.id ?? null : null;
        try { stageRun.mod.gameStage.radio(this.state.fmStation === 'onair', spot); } catch { /* only the picture */ }
    },

    /**
     * An item of the backpack used: Müller uses it in the picture
     * (stage/src/sim/items.js). The bars have moved already. The backpack
     * stays open after a use, so the stage hears of it only once no window
     * covers the terminal, or he would eat the doughnut behind the window and
     * the player would see the empty hand.
     */
    stageItem: function(id) {
        if (!stageRun.day || !id) return;
        stageRun.items.push(id);
        this.stageItemsOut();
    },
    stageItemsOut: function() {
        const run = stageRun;
        clearTimeout(run.itemWait);
        run.itemWait = null;
        if (!run.day) { run.items.length = 0; return; }
        if (!run.items.length) return;
        if (this.windowOverTerminal() || this.state.isEmailOpen) { run.itemWait = setTimeout(() => this.stageItemsOut(), ITEM_WAIT_MS); return; }
        for (const id of run.items.splice(0)) try { run.mod.gameStage.item(id); } catch { /* only the picture */ }
    },

    /** The game's day is over: the stage plays its evening on its own. */
    stageEndDay: function() {
        clearTimeout(stageRun.itemWait);
        stageRun.items.length = 0;
        if (!stageRun.day) return;
        this.state.stageWatching = null;
        let evening = false;
        try { evening = !!stageRun.mod.gameStage.endDay(); } catch (err) { console.error('The stage missed the evening:', err); }
        this.stageEveningOn(evening);
    },

    /**
     * The house plays its evening behind the time card: one room after another
     * goes dark, and the camera goes along the house. The bars and signs of
     * the day step aside for it and the window's ground is lighter
     * (src/stage.css); EndScreen.svelte offers to put the card away.
     */
    stageEveningOn: function(on) {
        this.state.stageEvening = on;
        globalThis.document?.body?.classList?.toggle?.('stage-evening', on);
        this.stageMeasure();
    },

    /** The language switched: signs and names follow. */
    stageLanguage: function() {
        stageRun.mod?.stageLanguage(language());
    },

    // ------------------------------------------------------- the picture
    /**
     * Tells the stage how much of each edge the interface covers, so that the
     * camera frames what is left: the bar at the top, the card along the foot
     * as tall as this scene's text makes it, the phone while it is up.
     * Between two scenes the picture has the whole window - the signs hang on
     * it, and what stands in its corners covers other floors.
     */
    stageMeasure: function() {
        const mod = stageRun.mod, doc = globalThis.document;
        if (!mod?.stageEdges || !doc?.getElementById || !this.state.stageLive) return;
        const size = id => { const el = doc.getElementById(STAGE_COVERS[id]); return { w: el?.offsetWidth ?? 0, h: el?.offsetHeight ?? 0 }; };
        const gap = parseFloat(getComputedStyle(doc.documentElement).fontSize) || 16;
        const edges = { top: 0, right: 0, bottom: 0, left: 0 };
        // behind the time card nothing of the day's covers it any more
        if (this.state.stageEvening) { mod.stageEdges(edges); return; }
        const phone = size('phone'), watching = !!this.state.stageWatching;
        const idle = this.state.terminal?.mode === 'idle' && !watching;
        if (!idle || phone.w) edges.top = size('top').h + gap;
        if (watching) edges.bottom = size('watch').h + gap;
        else if (!idle) edges.bottom = size('card').h + gap;
        if (phone.w) edges.right = phone.w + gap * 2;
        mod.stageEdges(edges);
    },

    /** Once, when the stage has loaded: what changes the frame, and the mouse. */
    stageWire: function(canvas) {
        if (stageRun.measure || typeof ResizeObserver === 'undefined') return;
        stageRun.measure = new ResizeObserver(() => this.stageMeasure());
        for (const id of ['top', 'card', 'phone']) {
            const el = document.getElementById(STAGE_COVERS[id]);
            if (el) stageRun.measure.observe(el);
        }
        const at = (e) => {
            const box = canvas.getBoundingClientRect();
            return stageRun.mod.stageHit(e.clientX - box.left, e.clientY - box.top);
        };
        // The mouse's own extra: whoever is clicked starts, and while the
        // player watches, the camera goes along with them or to that room,
        // and a thing of the house answers (stage/src/render/pokes.js) with
        // a sound of STAGE_VOICES. Nothing the game needs hangs on it - the
        // actions are buttons.
        canvas.addEventListener('click', (e) => {
            if (!this.state.stageLive || !stageRun.day) return;
            const hit = at(e);
            if (!hit) return;
            if (hit.thing) { const sound = stageRun.mod.pokeStageThing(hit.thing); if (sound) { this.playAudio(sound); this.stagePoked(hit.floor); } return; }
            // whoever has a cold sneezes, and Müller says bless you
            const sneezes = hit.cold ? stageRun.mod.blessStage(hit.cold) : null;
            if (sneezes) this.playAudio(sneezes);
            if (this.state.stageWatching) { if (hit.who || !hit.cold) this.stageWatch(hit.who ? { who: hit.who } : hit); }
            else if (hit.who && !sneezes) stageRun.mod.pokeStage(hit.who);
        });
        canvas.addEventListener('mousemove', (e) => {
            const hit = stageRun.day ? at(e) : null;
            canvas.style.cursor = hit?.who || hit?.cold || (hit && this.state.stageWatching) ? 'pointer' : '';
        });
    },

    /** A thing of the house answered a poke on `floor`. The archive keeps
     *  the floors across days, and the last one of the eight earns
     *  ach_department. Only an answer counts: a thing busy with a moment of
     *  its own refuses the poke and plays no sound. */
    stagePoked: function(floor) {
        if (!STAGE_FLOORS.includes(floor)) return false;
        const poked = this.state.archive.pokedFloors ??= [];
        if (poked.includes(floor)) return false;
        poked.push(floor);
        this.saveSystem();
        if (STAGE_FLOORS.every(f => poked.includes(f))) this.unlockAchievement('ach_department');
        return true;
    },

    /**
     * A sound of the house, by its name. Most answer a click or an item; the
     * thunder and Hubert's water (UNASKED_SOUNDS) come by themselves, or long
     * after the click, so such a sound waits for nothing and gives
     * way to everything: whoever is speaking, a window, a mail, the phone, a
     * tab nobody is looking at. Behind the terminal it is only half as loud.
     */
    stageSounded: function(name) {
        const s = this.state;
        if (!s.stageLive) return;
        if (!UNASKED_SOUNDS.includes(name)) { this.playAudio(name); return; }
        if (globalThis.document?.hidden || s.narrating || s.fmStation === 'onair' || s.isEmailOpen || s.phone?.open || s.modal?.open || this.windowOverTerminal?.()) return;
        this.playAudio(name, s.stageWatching ? 1 : 0.5);
    },

    /** The player has watched somebody of the house do something of their
     *  own (stage/src/sim/lives.js), by the key the line under the picture
     *  names it with. The archive keeps it across days, for the notebook. */
    stageObserved: function(key) {
        if (typeof key !== 'string' || !key.startsWith('life.')) return false;
        const seen = this.state.archive.observed ??= [];
        if (seen.includes(key)) return false;
        seen.push(key);
        this.saveSystem();
        return true;
    },

    /**
     * Something the player did for the house today that the days to come know
     * of: Hubert watered ('watered'), the rubber duck found ('duck'). The
     * career's, by its day numbers; the last KEPT_DAYS are enough for both
     * (stage/src/sim/hubert.js and duck.js).
     */
    stageKept: function(what) {
        const key = { watered: 'wateredDays', duck: 'duckDays' }[what], day = this.chronicleDayNo();
        if (!key) return false;
        const days = this.state.archive[key] ??= [];
        if (days.includes(day)) return false;
        this.state.archive[key] = [...days, day].sort((a, b) => a - b).slice(-KEPT_DAYS);
        this.saveSystem();
        return true;
    },

    /** Everything one person of the house does of their own, for the
     *  notebook: the key, what kind of thing brings it, and whether the
     *  player has seen it. Empty until the stage has loaded. */
    stageLifeBook: function(who) {
        const seen = new Set(this.state.archive?.observed ?? []);
        return (stageRun.mod?.stageLifeBook?.(who) ?? []).map(entry => ({ ...entry, found: seen.has(entry.key) }));
    },

    /** The stage reports: resting on the floor, with where the things to
     *  press are on the screen, or somewhere else. */
    stageSeen: function({ home, places, watching }) {
        this.state.stageHome = home ? places : null;
        if (this.state.stageWatching && watching) this.state.stageWatching = watching;
    },

    // ---------------------------------------------------------- watching
    /** Whether the player may put the work down and look around: nothing is
     *  open, nothing is ringing, no lesson wants something pressed. At the
     *  gala that is the hall while the next station waits to be chosen: the
     *  evening has no idle terminal, the hub stands between two stations. */
    stageMayWatch: function() {
        const s = this.state;
        if (!s.stageLive || this.lesson?.isActive || !stageRun.day || s.isEmailOpen || s.pendingEnd || this.windowOverTerminal()) return false;
        if (s.isPartyMode) return s.terminal?.mode === 'event' && s.currentEventId === GALA_HUB;
        return !s.activeEvent && s.terminal?.mode === 'idle';
    },

    /**
     * Looking around while the game's clock stands: along with somebody
     * (`{ who }`, a stage id), on a floor and in a room (`{ floor, room }`),
     * or wherever there is something to see (`{ auto: true }`). `null` is
     * back to work. A mail waits meanwhile, as it does for any window the
     * player opened (triggerEmail).
     */
    stageWatch: function(how) {
        const mod = stageRun.mod;
        if (how && !this.state.stageWatching && !this.stageMayWatch()) return;
        if (!how && !this.state.stageWatching) return;
        this.state.stageWatching = how ? { ...how } : null;
        if (how) this.state.stageHome = null;
        if (how) this.noteDone?.('watch');
        mod?.watchStage(how);
        // the room the camera is over is heard, and the band steps back
        this.syncAmbience?.();
        setTimeout(() => this.stageMeasure(), 0);
    },

    /** The floors from the top down with their rooms, by id, and a name the
     *  stage already carries in both languages. */
    stageFloors: function() { return stageRun.mod?.stageHouse() ?? []; },
    stageName: function(key) {
        // Whoever shows a name draws it again as soon as the language rune
        // moves, and that is before the listeners tell the stage.
        stageRun.mod?.stageLanguage(language());
        return stageRun.mod?.stageWord(key) ?? '';
    },
};
