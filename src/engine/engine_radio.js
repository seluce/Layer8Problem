import { KEYS } from './keys.js';
import { voiceHash } from './sha1.js';
import { drawAmong, returnToBag, stillInBag } from './draw_bag.js';
import { RADIO_LONG_KINDS } from './radio_kinds.js';
import { WEEK_DAY_KEYS } from './engine_week.js';
import { DB, ensure } from '../data.js';
import { language } from '../i18n/i18n.svelte.js';
import { MUSIC_DIR, MUSIC_STINGS } from './music_files.js';

/**
 * GlobalCorp FM, the company radio (7.2).
 *
 * Short spots in a voice of their own (src/data/<lang>/data_radio.js), filed
 * like the narrator's lines under the checksum of their text - but in
 * audio/fm/<lang>/, so a spot and a scene that happened to say the same words
 * could never find each other's recording.
 *
 * THE GAME COMES FIRST. A spot starts only in a quiet moment and ends the
 * moment the game wants the room back:
 *
 *   - quiet means the narrator has said nothing for RADIO_QUIET_MS, the
 *     terminal has not changed for as long, and what it shows is not a
 *     decision (idle, a result, the morning screen). A spot that started
 *     over an open question would be cut off by the answer, nearly always.
 *   - nothing stands over the terminal, no mail and no notice, no emergency,
 *     not the gala, not the lesson, not a page nobody is looking at;
 *   - RADIO_GAP_MS since the last spot plus a roll of up to
 *     RADIO_GAP_SPREAD_MS, so the station is not a metronome. Once that is
 *     over the spot is due, the sign above the terminal says so, and the
 *     first quiet moment has it - no roll on top (7.2.1): a player who sees
 *     the button lit and waits must not wait for dice.
 *   - the game's clock has moved since the last spot began: at least one
 *     event between two. The gap alone is wall-clock time, and a player who
 *     sat still at 8:00 heard one spot after another while the day stood -
 *     159 of the 177 fit that minute (the operator: not several spots
 *     without an event between). The first spot of a day is free of it,
 *     the morning show; a spot taken back gives the mark back. Every answer
 *     costs minutes but two mail replies and the gala's, where the station
 *     is off anyway, so the clock is the event.
 *
 * It fades out in RADIO_FADE_MS when the narrator starts (engine_voice.
 * _setSpeaking), when any window opens (engine_ui.showOverlay and the three
 * windows that open on a state flag), at the end of the day, at the gala and
 * on a language switch. The tick asks the hard conditions again every two
 * seconds as the net under all of those.
 *
 * ITS OWN ELEMENT. The narrator has one, with rules for pausing it, holding a
 * line behind a window and giving it back; none of that may notice the radio.
 * state.narratable is never written here, so the read-aloud button never
 * offers to repeat a spot.
 *
 * THE STATION ID. The sung jingle (MUSIC_STINGS.fm_jingle, mastered by
 * tools/master-music.mjs to the spots' loudness) comes before the first spot
 * of a day and then on a roll of RADIO_JINGLE_CHANCE, never twice in a row,
 * on the same element: `ended` on the jingle starts the spot, `ended` on the
 * spot ends it. A jingle that fails to load costs the spot nothing. A third
 * of the spots say the station's name in their first sentence, which is how
 * a real station follows its jingle; before every spot it would wear out
 * within a morning.
 *
 * NOT A TIMETABLE (7.2, the operator: "less predictable"). Up to the first
 * play test every day opened with a spot fifteen seconds in, the jingle came
 * before every third, and a spot whose condition held was always drawn first.
 * With a day's heard spots forgotten on a restart, that last rule made every
 * restarted Monday open with the same Monday spot and every lunch play the
 * day's canteen spot. Now the first spot comes RADIO_FIRST_MS plus a roll of
 * up to RADIO_FIRST_SPREAD_MS into the day, the gap rolls too, and a spot
 * with a condition jumps the queue only on a roll of RADIO_POINTED_CHANCE and
 * only while it is still in the current cycle of the bag (stillInBag): heard
 * once, it waits for the rest like any other.
 *
 * LONG SPOTS. Ralf's and Mandy's stories (RADIO_LONG_KINDS) run half a
 * minute and more, and the next click cuts them off. The station draws one
 * by itself only when the player has been still for RADIO_LONG_QUIET_MS,
 * and a cut counts as hardly heard for RADIO_EARLY_SHARE of the recording,
 * not five seconds. Since the quiet came down to seconds (7.2.1) the
 * automatic start nearly always comes first, so the stories come through
 * the button, where nothing cuts them.
 *
 * HARDLY HEARD IS NOT HEARD. A spot the game cuts during its jingle or in
 * its first RADIO_EARLY_MS (or RADIO_EARLY_SHARE of it, the longer of the
 * two) goes back into the day: not heard, back in the
 * bag, its kind and its jingle as they were, and the next try after
 * RADIO_RETRY_MS instead of the full gap. The player's own stop (endSpot)
 * is an answer, not an interruption - that spot counts, whenever it ended.
 *
 * THE BUTTON (7.2.1). The sign above the terminal is always there while the
 * station is (state.fmStation, written by radioSync() alone): dimmed while
 * the next spot is not due, lit once it is - so a player who never stops
 * clicking learns that something is waiting, and one who waits knows it is
 * worth it. A press plays the waiting spot at once (askRadio); while the
 * narrator is still speaking it waits for him (radioAsked) and goes on at the
 * next tick after he stops. A spot the player started is theirs
 * (radioOwned): the narrator does not read a new scene over it, or over the
 * wait for it (radioHoldsVoice) - the button and V still do, and cut it. A
 * press on air ends the spot as heard, a second press takes the wait back,
 * and a press with nothing due does nothing: however often the button is
 * pressed, a gap brings one spot. Whatever ends a spot on air ends the wait
 * for one too (cutRadio).
 *
 * NOTHING IN THE SAVE. Which spots a day has heard lives in memory and is
 * forgotten by a reload; the bag in draw_bag.js keeps the next one from being
 * one heard a minute ago.
 */

/** How often the station asks whether it may speak. */
export const RADIO_TICK_MS = 2000;
/**
 * How long the narrator and the terminal must have been quiet. Four seconds,
 * so a due spot comes four to six seconds into a pause (7.2.1, the operator:
 * not twenty). It was eight plus a 15 % roll on every tick after: twenty
 * seconds on average, and one wait in ten ran past thirty-five.
 */
export const RADIO_QUIET_MS = 4000;
/**
 * The least time between the end of one spot and the start of the next, and
 * how much a roll adds on top. Five to nine minutes: a working day runs
 * twenty to thirty, and a station heard every four wore thin (the operator,
 * 13.11.2026: "not too often").
 */
export const RADIO_GAP_MS = 5 * 60 * 1000;
export const RADIO_GAP_SPREAD_MS = 4 * 60 * 1000;
/** The first spot of a day: half a minute in at the earliest, five at the latest. */
export const RADIO_FIRST_MS = 30 * 1000;
export const RADIO_FIRST_SPREAD_MS = 4.5 * 60 * 1000;
/** How long the player must have been still before a long spot may begin. */
export const RADIO_LONG_QUIET_MS = 20 * 1000;
/** The chance that a spot whose condition holds goes ahead of the rest. */
export const RADIO_POINTED_CHANCE = 0.5;
/** Out, when the game wants the room back. */
export const RADIO_FADE_MS = 300;
/**
 * Hardly heard: cut during the jingle or before the spot itself has run this
 * long. Measured in the play test of 13.11.2026: a spot that started into the
 * player's next click lasted 1.8 s and cost the station the spot and four
 * minutes. The retry waits a minute and a half, so a player clicking briskly
 * does not hear a fragment every minute instead.
 */
export const RADIO_EARLY_MS = 5000;
export const RADIO_RETRY_MS = 90 * 1000;
/**
 * A long story cut after five seconds has lost its point as surely as a spot
 * cut after one: for them the share of the recording counts, if it is longer.
 */
export const RADIO_EARLY_SHARE = 0.3;
/** The station ID: before the first spot of a day, then on this roll, never twice in a row. */
export const RADIO_JINGLE_CHANCE = 1 / 3;
/** What the terminal may show for a spot to begin - never an open question. */
export const RADIO_MODES = ['idle', 'result', 'morning'];

/**
 * The day a spot's `if.day` is held against: in a week the real one, in day
 * mode the one the level stands for (relaxed Friday, ordinary Wednesday,
 * Monday) - the diary's rule, as an id.
 */
export function radioDayKey(state) {
    if (state.week?.active) return WEEK_DAY_KEYS[(state.week.dayIndex ?? 1) - 1] ?? WEEK_DAY_KEYS[0];
    const mult = state.difficultyMult ?? 1.0;
    return mult > 1.0 ? 'mon' : mult < 1.0 ? 'fri' : 'wed';
}

/**
 * What a spot's conditions are held against, read off the state once. The
 * standing with the colleagues is the career's (reputation, kept in the
 * archive), and what happened in the house is the run's: the events used
 * today, or this week in a week, by id.
 */
export function radioContext(state) {
    return {
        minute: state.time ?? 0,
        tickets: state.tickets ?? 0,
        l: state.fl ?? 0, a: state.al ?? 0, b: state.cr ?? 0,
        day: radioDayKey(state),
        rep: state.reputation ?? {},
        seen: state.usedIDs ?? new Set(),
    };
}

/**
 * Does this spot fit the moment? `when` is [from, to), and every `if` must
 * hold: the numbers at least, `day` the day's id, `rep` a standing per
 * colleague - at least a positive threshold, at most a negative one - and
 * `seen` any one of the events it names.
 */
export function spotFits(spot, ctx) {
    if (spot.when) {
        const [from, to] = spot.when;
        if (ctx.minute < from || ctx.minute >= to) return false;
    }
    const c = spot.if;
    if (c) {
        if (c.tickets !== undefined && ctx.tickets < c.tickets) return false;
        for (const k of ['l', 'a', 'b']) if (c[k] !== undefined && ctx[k] < c[k]) return false;
        if (c.day !== undefined && ctx.day !== c.day) return false;
        if (c.rep) for (const [name, v] of Object.entries(c.rep)) {
            const r = ctx.rep?.[name] ?? 0;
            if (v > 0 ? r < v : r > v) return false;
        }
        if (c.seen && !c.seen.some(id => ctx.seen?.has(id))) return false;
    }
    return true;
}

/**
 * The spots worth drawing from now, as indices. Not one heard today, not the
 * kind just played, not a long story unless `long` says the player is still.
 * With `prefer` (a roll the caller made), a spot whose `if` holds and that is
 * still `fresh` in the bag's cycle goes ahead - the station noticing the
 * queue beats the weather, once.
 */
export function radioChoices(spots, ctx, heard, lastKind, { fresh = null, prefer = true, long = true } = {}) {
    const open = [];
    spots.forEach((s, i) => {
        if (heard.has(i) || s.kind === lastKind || !spotFits(s, ctx)) return;
        if (!long && RADIO_LONG_KINDS.includes(s.kind)) return;
        open.push(i);
    });
    if (!prefer) return open;
    const pointed = open.filter(i => spots[i].if && (!fresh || fresh.has(i)));
    return pointed.length ? pointed : open;
}

export const radio = {
    radioEl: null,
    radioNode: null,        // only where the element's own volume is refused
    radioTimer: null,
    radioFadeTimer: null,
    // The spot on air, as an index into DB.radio, or null.
    radioIndex: null,
    radioPausedByTab: false,
    // Wall-clock times (radioClock), not the game's: the gap is for the ear.
    radioNextAt: 0,
    radioStillSince: 0,
    // Built on first use, not here: the module is SPREAD into the engine, and
    // a Set written at module scope would be shared by every spread of it.
    radioHeard: null,
    radioLastKind: null,
    // True while the station ID plays ahead of the spot in radioIndex, whose
    // file waits in radioSpotSrc. Counted per day (radioNewDay), so the
    // morning's first spot always has it.
    radioJingle: false,
    radioSpotSrc: null,
    radioSinceJingle: Infinity,
    // radioClock() when the spot's own file began (null while the jingle
    // plays), and what a take-back restores: the kind and the jingle count
    // from before the draw.
    radioSpotAt: null,
    radioUndo: null,
    // state.time when the last spot of the day began, or null before the
    // first: the next one waits until the game's clock has moved.
    radioMinute: null,
    // radioClock() when the tab paused the spot on air. The time away was
    // not listened to: cutRadio() measures up to it, and the way back moves
    // radioSpotAt on by it.
    radioHiddenAt: null,
    // The button (7.2.1): a spot asked for while the narrator spoke, and
    // whether the spot on air is one the player started.
    radioAsked: false,
    radioOwned: false,
    // Overridden by the test bench, which cannot wait four minutes.
    radioClock: () => Date.now(),
    radioRandom: () => Math.random(),

    /** Once, at boot. The pool is fetched on the way; the tick waits for it. */
    startRadio: function() {
        if (this.radioTimer) return;
        ensure('radio').then(() => this.radioSync(), () => { /* no spots, no station */ });
        this.radioTimer = setInterval(() => this.radioTick(), RADIO_TICK_MS);
    },

    /** A new working day: anything may come again, at a moment nobody can count on. */
    radioNewDay: function() {
        this.radioHeard = new Set();
        this.radioLastKind = null;
        this.radioSinceJingle = Infinity;
        this.radioMinute = null;
        this.radioNextAt = this.radioClock() + RADIO_FIRST_MS + this.radioRandom() * RADIO_FIRST_SPREAD_MS;
        this.radioAsked = false;
        this.radioSync();
    },

    /**
     * Something happened on screen or in the narrator's mouth: the quiet
     * starts again from now. Called by narrate() for every change of the
     * terminal and by the narrator falling silent.
     */
    radioActivity: function() {
        this.radioStillSince = this.radioClock();
    },

    /**
     * Whatever ends a spot that is already on air. Asked by the tick as the
     * net under the hooks that cut it at once.
     */
    radioBlocked: function() {
        const s = this.state;
        if (!s.fmEnabled || !(s.narrationVolume > 0)) return true;
        if (s.isPartyMode || this.lesson?.isActive) return true;
        // currentEventType still names an emergency after it is over (see
        // musicSnapshot), so it counts only while the event is on screen.
        if (s.bossTimer || (s.activeEvent && s.currentEventType === 'boss')) return true;
        if (s.isEmailOpen || this._interruptions?.size || s.modal?.open) return true;
        if (s.terminal?.mode === 'boot' || this.radioBeforeDay()) return true;
        return this.windowOverTerminal();
    },

    /**
     * The day has not begun: the start screens, and after them the question
     * whether to play the tutorial. That one is on no list the station read,
     * and the gap had never been set - radioNewDay() comes with the morning -
     * so 7.2.1 played a spot over it four seconds in.
     */
    radioBeforeDay: function() {
        return !!(this.isStartupOverlayOpen?.() || this.isOverlayOpen?.('tut-ask-modal'));
    },

    /** Everything a spot needs before it may begin. */
    radioMayStart: function() {
        if (this.radioIndex !== null) return false;
        if (!Array.isArray(DB.radio) || !DB.radio.length) return false;
        if (this.radioBlocked()) return false;
        const s = this.state;
        if (!RADIO_MODES.includes(s.terminal?.mode)) return false;
        if (s.phone?.open) return false;
        // Its words stand where a headline runs: that one is read first.
        if (s.fmCaptions && s.activeNews) return false;
        if (globalThis.document?.hidden) return false;
        // The narrator speaking, or owed a line it was made to pause.
        if (this.speaking || this.interrupted || this.heldLine || this.pausedByTab) return false;
        const now = this.radioClock();
        if (now < this.radioNextAt || !this.radioClockMoved()) return false;
        return now - this.radioStillSince >= RADIO_QUIET_MS;
    },

    /** An event since the last spot began - see the header, the clock. */
    radioClockMoved: function() {
        return this.radioMinute === null || (this.state.time ?? 0) !== this.radioMinute;
    },

    radioTick: function() {
        if (this.radioIndex !== null) {
            if (this.radioBlocked()) this.cutRadio();
        } else if (this.radioAsked) {
            // Asked for while the narrator spoke: on as soon as he is done.
            // Not in the same call that silences him - the read-aloud button
            // stops one line and starts the next in one go - so on the tick.
            if (!this.radioDue()) this.dropRadioAsk();
            else if (!this.radioVoiceBusy() && !globalThis.document?.hidden) this.playSpot(true);
        } else if (this.radioMayStart()) {
            this.playSpot();
        }
        this.radioSync();
    },

    /** The narrator speaking, or owed a line he was made to pause. */
    radioVoiceBusy: function() {
        return !!(this.speaking || this.interrupted || this.heldLine || this.pausedByTab);
    },

    /**
     * A spot is waiting: the gap is over, nothing stands in the way and one
     * fits. What lights the button - the quiet and the roll are the automatic
     * start's business, not the player's.
     */
    radioDue: function() {
        if (this.radioIndex !== null || !Array.isArray(DB.radio) || !DB.radio.length) return false;
        if (this.radioBlocked() || this.radioClock() < this.radioNextAt || !this.radioClockMoved()) return false;
        const heard = this.radioHeard ?? new Set();
        return radioChoices(DB.radio, radioContext(this.state), heard, this.radioLastKind, { prefer: false }).length > 0;
    },

    /** What the sign above the terminal shows. See THE BUTTON. */
    radioStation: function() {
        if (this.radioIndex !== null) return 'onair';
        const s = this.state;
        if (!s.fmEnabled || !(s.narrationVolume > 0) || s.isPartyMode || this.lesson?.isActive) return 'off';
        if (s.terminal?.mode === 'boot' || this.radioBeforeDay()) return 'off';
        if (!Array.isArray(DB.radio) || !DB.radio.length) return 'off';
        if (this.radioAsked) return 'asked';
        return this.radioDue() ? 'ready' : 'idle';
    },

    radioSync: function() {
        this.state.fmStation = this.radioStation();
        this.stageRadio?.();
    },

    /**
     * The button. On air it ends the spot, as heard; waiting for the
     * narrator it takes the wait back; with a spot due it plays it - now, or
     * after the narrator's line. With nothing due it does nothing.
     */
    askRadio: function() {
        if (this.radioIndex !== null) { this.endSpot(); return; }
        if (this.radioAsked) { this.dropRadioAsk(); return; }
        if (!this.radioDue()) return;
        if (this.radioVoiceBusy() || globalThis.document?.hidden) {
            this.radioAsked = true;
            this.radioSync();
            return;
        }
        this.playSpot(true);
    },

    dropRadioAsk: function() {
        if (!this.radioAsked) return;
        this.radioAsked = false;
        this.radioSync();
    },

    /**
     * Whether the narrator leaves a new terminal line unread: the player
     * asked for the station, and it is waiting or on air. Not over anything
     * that takes the room - an emergency, a window, a mail: that ends the
     * spot and the wait instead, and the line is read.
     */
    radioHoldsVoice: function() {
        if (!this.radioAsked && !(this.radioOwned && this.radioIndex !== null)) return false;
        if (!this.radioBlocked()) return true;
        this.cutRadio();
        return false;
    },

    /**
     * Draws a spot that fits and puts it on air. Returns its index, or null.
     * `owned` is the button: a long story may come without the long quiet,
     * since the narrator will not cut it.
     */
    playSpot: function(owned = false) {
        const spots = DB.radio;
        const heard = (this.radioHeard ??= new Set());
        const choices = radioChoices(spots, radioContext(this.state), heard, this.radioLastKind, {
            fresh: new Set(stillInBag('radio', spots.length)),
            prefer: this.radioRandom() < RADIO_POINTED_CHANCE,
            long: owned || this.radioClock() - this.radioStillSince >= RADIO_LONG_QUIET_MS,
        });
        const index = drawAmong('radio', spots.length, choices);
        if (index === null) return null;
        this.radioAsked = false;
        this.radioOwned = owned;
        this.radioUndo = { lastKind: this.radioLastKind, sinceJingle: this.radioSinceJingle, minute: this.radioMinute };
        this.radioMinute = this.state.time ?? 0;
        heard.add(index);
        this.radioLastKind = spots[index].kind;

        const el = this.radioElement();
        clearInterval(this.radioFadeTimer);
        this.radioFadeTimer = null;
        // One language-free jingle for both trees; the spot is filed by its text.
        const owed = this.radioSinceJingle === Infinity
                  || (this.radioSinceJingle >= 1 && this.radioRandom() < RADIO_JINGLE_CHANCE);
        const jingle = owed ? MUSIC_STINGS.fm_jingle : null;
        this.radioSinceJingle = jingle ? 0 : this.radioSinceJingle + 1;
        this.radioJingle = !!jingle;
        this.radioSpotSrc = `audio/fm/${language()}/${voiceHash(spots[index].text)}.opus`;
        el.src = jingle ? MUSIC_DIR + jingle.stereo : this.radioSpotSrc;
        el.currentTime = 0;
        this.radioSpotAt = jingle ? null : this.radioClock();
        this.radioIndex = index;
        this.state.fmOnAir = true;
        // The words of the recording, not of the tree: a switch of the language
        // leaves the spot that is on air in the one it began in.
        Object.assign(this.state, { fmWords: spots[index].text, fmJingle: !!jingle, fmDone: 0 });
        // Two lines to read at once are none: the headline makes way for the
        // spot the player asked for (an unasked one waits, radioMayStart).
        if (this.state.fmCaptions && this.state.activeNews) this.endNews?.();
        this.setRadioLevel(this.state.narrationVolume);
        if (this.audioCtx?.state === 'suspended') this.audioCtx.resume();
        this.duckMusic(true, 'radio');
        const src = el.src;
        // No file - not rendered yet, or a language that has none - is the
        // same answer as the narrator's: the spot is over before it began.
        el.play().catch(() => { if (el.src === src) this.radioDone(); });
        this.radioSync();
        return index;
    },

    radioElement: function() {
        if (this.radioEl) return this.radioEl;
        const el = new Audio();
        el.preload = 'none';
        el.addEventListener('ended', () => this.radioNext());
        el.addEventListener('error', () => this.radioNext());
        el.addEventListener('timeupdate', () => this.radioSaid());
        this.radioEl = el;
        return el;
    },

    /**
     * The element has nothing more to play - ended, or failed to load. After
     * the station ID that is the spot's cue; after the spot, the end. Nothing
     * on air (cut while the jingle rang out) means nothing follows.
     */
    radioNext: function() {
        if (this.radioIndex === null) return;
        if (!this.radioJingle) { this.radioDone(); return; }
        this.radioJingle = this.state.fmJingle = false;
        // The station ID has been heard; only the spot can still be taken back.
        if (this.radioUndo) this.radioUndo.sinceJingle = this.radioSinceJingle;
        this.radioSpotAt = this.radioClock();
        const el = this.radioEl;
        el.src = this.radioSpotSrc;
        el.currentTime = 0;
        const src = el.src;
        el.play().catch(() => { if (el.src === src) this.radioDone(); });
    },

    /** How far the spot has come, for its words in the header. */
    radioSaid: function() {
        const el = this.radioEl;
        if (this.radioIndex === null || this.radioJingle || !(el?.duration > 0)) return;
        this.state.fmDone = Math.min(1, el.currentTime / el.duration);
    },

    /**
     * The spot is over - ended, failed or cut. Idempotent: the fade below
     * still has the element playing for a moment, and its `ended` may come.
     */
    radioDone: function() {
        if (this.radioIndex === null) return;
        this.radioIndex = null;
        this.radioOwned = false;
        this.radioPausedByTab = false;
        this.state.fmOnAir = false;
        Object.assign(this.state, { fmWords: null, fmJingle: false, fmDone: 0 });
        const now = this.radioClock();
        this.radioNextAt = now + RADIO_GAP_MS + this.radioRandom() * RADIO_GAP_SPREAD_MS;
        this.radioStillSince = now;
        this.duckMusic(false, 'radio');
        this.radioSync();
    },

    /**
     * The game wants the room back. The spot is over at once - the flag, the
     * duck and the gap go now - and the sound follows in RADIO_FADE_MS, so
     * the cut is not a click. Safe to call with nothing on air. A spot
     * hardly heard is taken back (radioTakeBack) unless `heard` says the
     * player ended it.
     */
    cutRadio: function(heard = false) {
        // What takes the room from a spot on air takes it from one asked for.
        this.dropRadioAsk();
        if (this.radioIndex === null) return;
        // In a hidden tab (a mail runs out there and cuts the spot) the spot
        // was heard up to the moment the tab went, not up to now.
        const until = this.radioPausedByTab ? this.radioHiddenAt : this.radioClock();
        const early = !heard && (this.radioSpotAt === null || until - this.radioSpotAt < this.radioEarlyMs());
        const index = this.radioIndex;
        this.radioDone();
        if (early) this.radioTakeBack(index);
        const el = this.radioEl;
        if (!el || el.paused) return;
        // Real time, not radioClock(): the fade is for the ear, and a bench
        // that holds its clock still would hold the fade open for ever.
        const start = Date.now();
        const from = this.state.narrationVolume ?? 1;
        clearInterval(this.radioFadeTimer);
        this.radioFadeTimer = setInterval(() => {
            const t = Math.min(1, (Date.now() - start) / RADIO_FADE_MS);
            this.setRadioLevel(from * (1 - t));
            if (t < 1) return;
            clearInterval(this.radioFadeTimer);
            this.radioFadeTimer = null;
            el.pause();
            el.currentTime = 0;
        }, 30);
    },

    /**
     * How long a spot must have run to count as heard: RADIO_EARLY_MS, or
     * RADIO_EARLY_SHARE of the recording on air if that is longer. The
     * element knows the length once it has loaded; until then, the floor.
     */
    radioEarlyMs: function() {
        const seconds = this.radioEl?.duration;
        const share = Number.isFinite(seconds) && seconds > 0 ? RADIO_EARLY_SHARE * seconds * 1000 : 0;
        return Math.max(RADIO_EARLY_MS, share);
    },

    /** The ON AIR button: the player wants the room. The spot counts as heard. */
    endSpot: function() {
        this.cutRadio(true);
    },

    /**
     * A spot hardly heard goes back into the day, as if it had never been
     * drawn - except that the station ID, once it rang out, stays heard.
     */
    radioTakeBack: function(index) {
        this.radioHeard?.delete(index);
        returnToBag('radio', index);
        if (this.radioUndo) {
            this.radioLastKind = this.radioUndo.lastKind;
            this.radioSinceJingle = this.radioUndo.sinceJingle;
            this.radioMinute = this.radioUndo.minute;
        }
        this.radioNextAt = this.radioClock() + RADIO_RETRY_MS;
    },

    /** The narrator's level, on the one knob this platform obeys (see _setNarratorVolume). */
    setRadioLevel: function(v) {
        const el = this.radioElement();
        const level = Math.max(0, Math.min(1, v));
        if (this.canSetVolume(el)) { el.volume = level; return; }
        if (!this.radioNode) {
            try {
                if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                const src = this.audioCtx.createMediaElementSource(el);
                const gain = this.audioCtx.createGain();
                src.connect(gain);
                gain.connect(this.audioCtx.destination);
                this.radioNode = gain;
            } catch (err) {
                console.warn('Radio gain unavailable:', err);
            }
        }
        if (this.radioNode) this.radioNode.gain.value = level;
        else el.volume = level;
    },

    /** The narrator's slider moved: a spot on air follows it. */
    followRadioLevel: function() {
        if (this.radioIndex !== null && !this.radioFadeTimer) this.setRadioLevel(this.state.narrationVolume);
    },

    /**
     * The tab: paused on the way out, picked up on the way back - unless the
     * game took the room meanwhile, in which case the spot is cut. The time
     * away counts for nothing (radioHiddenAt): up to the audit of 7.2 a
     * spot heard for two seconds, then cut by a mail that ran out in the
     * hidden tab ten minutes later, counted as heard and was gone for the day.
     */
    syncRadioToVisibility: function() {
        const el = this.radioEl;
        if (this.radioIndex === null || !el) return;
        if (globalThis.document?.hidden) {
            if (el.paused) return;
            el.pause();
            this.radioPausedByTab = true;
            this.radioHiddenAt = this.radioClock();
            this.duckMusic(false, 'radio');
            return;
        }
        if (!this.radioPausedByTab) return;
        if (this.radioSpotAt !== null) this.radioSpotAt += this.radioClock() - this.radioHiddenAt;
        this.radioPausedByTab = false;
        // The game took the room meanwhile: a cut like any other, so a spot
        // hardly heard before the tab went goes back to the day.
        if (this.radioBlocked() || this.speaking) { this.cutRadio(); return; }
        this.duckMusic(true, 'radio');
        const src = el.src;
        el.play().catch(() => { if (el.src === src) this.radioDone(); });
    },

    /** The switch in the settings. Off ends a spot on air. */
    toggleRadio: function(isOn) {
        this.state.fmEnabled = !!isOn;
        try { localStorage.setItem(KEYS.fm, String(!!isOn)); } catch { /* the session keeps it */ }
        if (!isOn) this.cutRadio();
        this.radioSync();
    },

    /** Its words along with it, or not. */
    toggleRadioCaptions: function(isOn) {
        this.state.fmCaptions = !!isOn;
        try { localStorage.setItem(KEYS.fmCaptions, String(!!isOn)); } catch { /* the session keeps it */ }
    },
};
