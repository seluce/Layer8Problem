import { DB, ensure, POOL_NAMES } from '../data.js';
import { NAME_OF } from './favours.js';
import { talkLines } from './spoken.js';
import { STANCES, TALK_FROM, TALK_MINUTES, TALK_UNTIL, closingOf, givesFor, goalStand, mergeTalks, signed, sumUp, talkDue, talkOf } from './talk.js';

/** How long the lists of the prose are (data_talk.js). */
const countsOf = (words) => ({
    open: words.open.length, aims: words.aims.length, after: words.after.length, pay: words.pay.length,
    words: words.praise.kevin.length, verdicts: words.verdicts.mixed.length, titles: words.titles.mixed.length
});

/**
 * The development talk (8.3), held in writing: every few weeks Dr. Wichtig
 * asks Müller in and goes through three of the portal's articles with him. The
 * rules are talk.js, the window is components/talk/TalkView.svelte.
 *
 * It comes the way the Friday meeting does: the first transition past two
 * o'clock turns the continue button into the walk upstairs (talkCalls, asked by
 * resolveTerminal). Nothing latches it - it is due until it has been signed, so
 * a page loaded again in the middle asks him in once more, and finds the same
 * three articles on the desk.
 *
 * `state.talk` is the talk on the desk: what talkOf() laid out, and how far he
 * has got. Everything it brings is booked at the end and in one go, through
 * resolveTerminal like any answer, as the scene 'talk_day'.
 *
 * What Dr. Wichtig says is read aloud, sheet by sheet (talkRead), as the
 * window's own voice: a kind of its own, 'talk', in the settings.
 */
export const talks = {
    /** He is asked in today: for the morning screen. */
    talkToday: function() {
        return !this.lesson?.isActive && talkDue(this.state);
    },

    /** Is it time to go up? Not so late that it would end the day. */
    talkCalls: function() {
        const { time } = this.state;
        return time >= TALK_FROM && time <= TALK_UNTIL && this.talkToday();
    },

    triggerTalk: async function() {
        const s = this.state;
        // Like the lunch break: a notice may have queued the end meanwhile.
        if (s.pendingEnd) { this.finishGame(); return; }
        if (s.talk || s.isLoadingPool) return;
        s.isLoadingPool = true;
        // Any article may belong to any scene. Without its own pool there is no talk today.
        try { await ensure(...POOL_NAMES); } catch { /* what there is */ } finally { s.isLoadingPool = false; }
        if (s.pendingEnd || s.isPartyMode) return;
        if (!DB.talk || !DB.portal || !talkDue(s)) { this.reset(); return; }

        this.playAudio('ui');
        s.currentEventId = 'talk_day';
        s.currentEventType = 'talk';
        s.talk = talkOf(s, countsOf(DB.talk), NAME_OF);
        this.stageOpen?.({ id: 'talk_day', char: 'Dr. Wichtig' }, 'talk');
        this.showOverlay('talk-modal');     // it ends the scene's voice, so his comes after it
        this.talkRead();
    },

    /**
     * Reads the sheet on the desk, and fetches the next one's lines meanwhile.
     * How it ends hangs on the three answers alone, so on the last question the
     * form can be asked for as well.
     */
    talkRead: function() {
        const { talk } = this.state;
        this.narrateWindow(talkLines(talk, DB.talk), 'talk');
        const closing = talk.closing ?? (talk.step === talk.cases.length + 1 ? this.talkClosing() : null);
        this.loadAhead?.(talkLines({ ...talk, step: talk.step + 1, closing }, DB.talk), 'talk');
    },

    talkClosing: function() {
        const { talk, archive } = this.state;
        return closingOf(talk, archive.talks, archive.turn?.seed ?? 0, countsOf(DB.talk));
    },

    /** What he says about the article on the desk. */
    talkAnswer: function(stance) {
        const { talk } = this.state;
        if (!talk?.cases[talk.step - 1] || talk.answers.length >= talk.step || !STANCES.includes(stance)) return;
        this.playAudio('ui');
        this.hushNarration();       // he has been answered, and writes now
        talk.answers = [...talk.answers, stance];
    },

    /** On to the next sheet, once this one has been answered. */
    talkOn: function() {
        const { talk } = this.state;
        if (!talk || talk.step > talk.cases.length || talk.answers.length < talk.step) return;
        this.playAudio('ui');
        talk.step++;
        this.talkRead();
    },

    /** The target he takes, and with it the end of the form. */
    talkAim: function(id) {
        const s = this.state, { talk } = s;
        if (!talk || talk.step !== talk.cases.length + 1 || !talk.offers.includes(id)) return;
        this.playAudio('ui');
        talk.goal = id;
        talk.closing = this.talkClosing();
        talk.step++;
        this.talkRead();
    },

    /** Signed: now it counts. */
    talkSign: function() {
        const s = this.state, { talk } = s;
        if (!talk?.closing) return;
        const { closing } = talk, { a, b, rep } = sumUp(talk);
        s.archive.talks = signed(s.archive.talks, talk, closing, s.archive.diary?.at(-1)?.at ?? 0, this.chronicleDayNo?.() ?? 0);
        this.closeTalk();

        this.stagePick?.({ result: `${closing.key}_${closing.verdict}` });
        this._said = { i: 'talk_day', path: ['t'] };
        this.resolveTerminal({
            r: DB.talk.after[closing.after], m: TALK_MINUTES, a, b, rep: Object.fromEntries(Object.entries(rep).map(([id, by]) => [NAME_OF[id], by])),
            talk: { title: { k: 'talk.title' }, after: [{ k: 'talk.newTitle', v: { title: this.talkTitle() } }] }
        }, 'talk', { ref: { p: 'talk', path: ['after', closing.after] } });
        this.saveSystem();
    },

    closeTalk: function() {
        this.state.talk = null;
        this.hideOverlay('talk-modal');
    },

    /** What he has been since the last talk, as a recipe; null before the first. */
    talkTitle: function() {
        const { title } = mergeTalks(this.state.archive.talks);
        return title && { ref: { p: 'talk', path: ['titles', ...title] } };
    },

    /** What an answer to the article on the desk would bring today, for its button. */
    talkGives: function(stance) {
        const { talk } = this.state, one = talk?.cases[talk.step - 1];
        return one ? this.impactOf(givesFor(stance, one.who)) : null;
    },

    /** And what the whole of it does: { a, b, rep: { id: d } }. */
    talkSum: function() {
        const { rep, ...bars } = sumUp(this.state.talk);
        return { ...this.impactOf(bars), rep };
    },

    /** How the target agreed on stands so far, for the portal (talk.js goalStand). */
    talkGoal: function() {
        return goalStand(this.state);
    },
};
