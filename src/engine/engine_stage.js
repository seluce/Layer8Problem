import { KEYS } from './keys.js';
import { language } from '../i18n/i18n.svelte.js';

/**
 * The pixel stage behind the terminal (stage/ in the repository).
 *
 * The floor of GlobalCorp drawn as it lives: people at their desks, the
 * coffee machine, the scene of the event that is open, the faces an answer
 * leaves, the traces a decision leaves for the rest of the week. It follows
 * the game and never steers it - nothing here writes to the state the game
 * plays by, nothing of it goes into a save, and a day without the stage is
 * the same day.
 *
 * The stage is loaded only when it is switched on: a dynamic import of
 * stage/src/embed.js, a chunk of its own, so a player who never turns it on
 * never downloads it. Until it has loaded every call here does nothing.
 *
 * HOW THE CLOCK FOLLOWS. The game's clock moves on an answer (advanceClock);
 * the stage plays those minutes when the player goes on, in two to four
 * seconds. So nothing here listens to the clock. Whenever the terminal goes
 * idle or a new scene opens, the stage is advanced by the difference between
 * the game's time and its own (stageCatchUp), whatever moved it - an answer,
 * a mail, the lunch break, the meeting.
 *
 * WHAT THE ENGINE TELLS IT, by id only (CLAUDE.md: nothing language-dependent
 * is a comparison value):
 *   stageNewDay()      the morning screen of a new day  (triggerMorningMood)
 *   stageOpen()        an event opens                   (renderTerminal, triggerBossFight)
 *   stagePick()        which option or result was taken (chooseOption,
 *                      handleChainChoice), or an emergency run out
 *   stageAnswer()      the answer, with its numbers     (resolveTerminal)
 *   stageFollow()      what the terminal now shows      (_setTerminal)
 *   stageMail()        a mail arrives, is answered, runs out, closes
 *   stageRadio()       GlobalCorp FM on air or off      (radioSync)
 *   stageEndDay()      the day is over                  (finishGame)
 *   stageLanguage()    the language switched           (engine.js)
 */

/**
 * Off for every new player until the operator releases the stage
 * (15.12.2026); meanwhile it can be switched on in the settings. Once
 * released it comes on by default wherever the terminal is wide enough to
 * carry it, and stays off on a phone, where the card would cover it.
 */
export const STAGE_RELEASED = false;

// The game's pools by the type the terminal shows them under. Everything
// else is its own pool already (coffee, server, calls, lunch, party).
const POOL_OF_TYPE = { rep: 'reputation', sidequest: 'sidequests', boss: 'bossfights', meeting: 'meetings' };

// The day mode is one weekday, the one its card names (i18n diff.*.name).
const DAY_MODE_WEEKDAY = { hard: 1, normal: 3, easy: 5 };

// The stage's own bookkeeping. Outside state on purpose: none of it belongs
// in a save, and a reactive copy of a module namespace would be a trap.
export const stageRun = {
    mod: null,          // stage/src/embed.js, once loaded
    loading: null,      // the import under way
    day: false,         // a stage day is running
    open: null,         // the id of the scene open on the stage
    pick: null,         // { index } or { result } of the option just taken
};

export const stage = {

    /** On or off for a player who has not chosen. */
    stageDefault: function() {
        return STAGE_RELEASED && !this.phoneLayout();
    },

    /** At boot: the player's choice, or the default. */
    stageBoot: function() {
        let saved = null;
        try { saved = localStorage.getItem(KEYS.stage); } catch { /* the default stands */ }
        this.state.stageEnabled = saved === null ? this.stageDefault() : saved === 'true';
        this.stageSync();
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
     * Brings the stage in line with the switch and the day: loads it the
     * first time it is wanted, starts the day the game is in, and runs or
     * stops the frames. Safe to call at any time and as often as wanted.
     */
    stageSync: function() {
        const run = stageRun;
        if (!this.state.stageEnabled) {
            run.mod?.playStage(false);
            run.day = false; run.open = null;
            this.stageShow(false);
            return;
        }
        if (!run.mod) {
            const canvas = globalThis.document?.getElementById?.('stage-canvas');
            if (run.loading || !canvas) return;
            // A literal path, so the build makes the stage a chunk of its own.
            run.loading = import('../../stage/src/embed.js').then(mod => {
                run.mod = mod;
                mod.mountStage(canvas);
                mod.stageLanguage(language());
                this.stageSync();
            }).catch(err => {
                console.error('The stage did not load:', err);
            }).finally(() => { run.loading = null; });
            return;
        }
        // A day the game is in and the stage is not: switched on in the
        // middle of it, or restored from the save. It starts where the
        // game stands, without the catch-up being played out.
        if (!run.day && this.stageDayOn()) this.stageBeginDay(true);
        this.stageShow(run.day);
    },

    /** Whether the game is inside a working day the stage can show. */
    stageDayOn: function() {
        return !!this.state.morningMoodShown && !this.lesson?.isActive;
    },

    /** The canvas and the terminal's layout follow `on`; the frames too. */
    stageShow: function(on) {
        this.state.stageLive = !!on;
        stageRun.mod?.playStage(!!on);
        globalThis.document?.body?.classList.toggle('stage-live', !!on);
    },

    /**
     * Starts the stage's day from the game's state. `jump` plays the time
     * the game is ahead at once (switched on mid-day); otherwise the stage
     * waits at 7:30 and the first idle screen brings it to the game's 8:00.
     */
    stageBeginDay: function(jump) {
        const mod = stageRun.mod;
        if (!mod) return;
        const week = this.state.week;
        const stats = this.state.archive?.stats ?? {};
        try {
            mod.gameStage.startDay({
                dayIndex: week.active ? week.dayIndex : (DAY_MODE_WEEKDAY[this.difficultyKey()] ?? 3),
                storyFlags: { ...this.state.storyFlags },
                mood: this.state.lastMoodId ?? null,
                // anything that tells this run from the last, for the weather
                run: week.active ? `week${stats.weeksStarted ?? 0}` : `day${stats.daysStarted ?? 0}`,
                seen: [...this.state.usedIDs],
            });
            stageRun.day = true; stageRun.open = null;
            if (jump) mod.jumpStage(Math.max(0, this.state.time - mod.stageMinute()));
        } catch (err) { console.error('The stage could not start the day:', err); }
    },

    /** The morning screen of a new day (triggerMorningMood). Not in the
     *  tutorial: its pointer is anchored to the terminal as it is without
     *  the stage, and the day after it is picked up at the next idle. */
    stageNewDay: function() {
        if (!stageRun.mod || !this.state.stageEnabled || this.lesson?.isActive) return;
        this.stageBeginDay(false);
        this.stageShow(stageRun.day);
    },

    /** The minutes the game is ahead of the stage, played now. */
    stageCatchUp: function() {
        const run = stageRun;
        if (!run.day || this.state.isEmailOpen) return;
        const behind = this.state.time - run.mod.stageMinute();
        if (behind > 0) run.mod.gameStage.advance(behind);
    },

    /** An event opens: the stage cuts to its place with its people. */
    stageOpen: function(ev, type) {
        const run = stageRun;
        if (!run.day || !ev?.id) return;
        try {
            if (run.open && run.open !== ev.id) run.mod.gameStage.event('close', run.open);
            this.stageCatchUp();
            run.open = ev.id;
            run.mod.gameStage.event('open', ev.id, {
                pool: POOL_OF_TYPE[type] ?? type, char: ev.char ?? null, loc: ev.loc ?? null
            });
        } catch (err) { console.error('The stage missed a scene:', err); }
    },

    /** Which way the answer about to come went: `{ index }` of the option,
     *  `{ result }` a chain ended in, or `{ fail: true }` for an emergency
     *  whose clock ran out. Read once by stageAnswer(). */
    stagePick: function(pick) {
        stageRun.pick = pick;
    },

    /**
     * The answer, as the data writes it: which option (or result), its
     * numbers, whose standing it moves and the item it needs, takes or
     * gives - Müller holds that one up.
     */
    stageAnswer: function(opt) {
        const run = stageRun;
        const { fail = false, ...pick } = run.pick ?? {}; run.pick = null;
        if (!run.day || !run.open) return;
        const num = k => (typeof opt?.[k] === 'number' ? opt[k] : 0);
        try {
            run.mod.gameStage.event(fail ? 'fail' : 'answer', run.open, {
                ...pick,
                m: num('m'), l: num('l'), a: num('a'), b: num('b'),
                rep: opt?.rep ?? null, loot: !!opt?.loot,
                item: opt?.req || opt?.rem || opt?.loot || null
            });
        } catch (err) { console.error('The stage missed an answer:', err); }
    },

    /** What the terminal shows now (_setTerminal). Idle closes the scene
     *  and plays the minutes the answer cost - or, with no stage day yet,
     *  starts one where the game stands: a day restored from the save comes
     *  back straight to the idle screen, and so does the end of the tutorial. */
    stageFollow: function(mode) {
        const run = stageRun;
        if (mode !== 'idle') return;
        if (!run.day) {
            if (run.mod && this.state.stageEnabled && this.stageDayOn()) this.stageSync();
            return;
        }
        try {
            if (run.open) { run.mod.gameStage.event('close', run.open); run.open = null; }
            this.stageCatchUp();
        } catch (err) { console.error('The stage lost the clock:', err); }
    },

    /** A mail: 'arrive', 'answer', 'expire' or 'close'. Its minutes come
     *  with the next catch-up, once the window has gone. */
    stageMail: function(step) {
        const run = stageRun, mail = this.state.email;
        if (!run.day || !mail?.id) return;
        try {
            run.mod.gameStage.mail(step, mail.id, mail.senderId ?? null);
            if (step === 'close' && this.state.terminal?.mode === 'idle') {
                // the window is about to go; the clock is the game's already
                const behind = this.state.time - run.mod.stageMinute();
                if (behind > 0) run.mod.gameStage.advance(behind);
            }
        } catch (err) { console.error('The stage missed a mail:', err); }
    },

    /** GlobalCorp FM on air: the radio on Müller's desk plays along. */
    stageRadio: function() {
        if (!stageRun.day) return;
        try { stageRun.mod.gameStage.radio(this.state.fmStation === 'onair'); } catch { /* only the picture */ }
    },

    /** The game's day is over: the stage plays its evening on its own. */
    stageEndDay: function() {
        if (!stageRun.day) return;
        try { stageRun.mod.gameStage.endDay(); } catch (err) { console.error('The stage missed the evening:', err); }
    },

    /** The language switched: signs and names follow. */
    stageLanguage: function() {
        stageRun.mod?.stageLanguage(language());
    },
};
