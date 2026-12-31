import { ensure, DB } from '../data.js';
import { state, formatClock } from './engine_state.svelte.js';
import { NAME_OF } from './favours.js';
import { drawIndex } from './draw_bag.js';
import { dayOf } from './turn.js';
import { CLEAR_GIVES, cleared, saidOn } from './sales.js';
import { tree } from '../i18n/i18n.svelte.js';
import {
    ASKED_TOO, HR_FILES, NOMINEE_COST, NOMINEE_GAIN, ROOM_MINUTES, ROOM_TICKETS, TICKETS_FULL, TICKET_GIVES, VOTE_GIVES,
    inMeeting, newsOf, nowOf, rivalOf, softly, surveyOf
} from './portal.js';

/**
 * The company portal (8.2): opening it, and what Müller can do there.
 *
 * The rules stand in portal.js, the words in data_portal.js and
 * data_intranet.js, and intranet_pages.js puts the pages together while they
 * are drawn. What is left for this file is the window, the choices that are
 * made once per visit (buildIntranet) and the booking of what a form can do.
 */

export const portal = {
    /** Do the forms take anything? In the working day only: not at the gala, not in the lesson. */
    portalServes: function() {
        const s = this.state;
        return !s.isPartyMode && !this.lesson?.isActive && !s.pendingEnd && !this.isStartupOverlayOpen?.();
    },

    openIntranet: async function() {
        // the board as well: the personnel file quotes the notes he pinned up
        await ensure('intranet', 'portal', 'board', 'talk');
        this.buildIntranet();
        this.cutRadio?.();
        this.hushNarration();
        this.state.intranetOpen = true;
        this.lockScroll('intranet');
    },

    closeIntranet: function() {
        this.state.intranetOpen = false;
        this.releaseScroll('intranet');
    },

    /**
     * A personnel file opened behind the HR login, for tonight's diary.
     * By record id, never by name: the account names differ by language. The
     * career keeps it as well, until all of them have been read.
     */
    noteHrRecord: function(record) {
        if (!HR_FILES.includes(record)) return;
        const read = this.state.hrRecordsRead ??= [], ever = this.state.archive.files ??= [];
        if (!read.includes(record)) read.push(record);
        if (ever.includes(record)) return;
        ever.push(record);
        if (HR_FILES.every(id => ever.includes(id))) this.unlockAchievement('ach_files');
        this.saveSystem();
    },

    /**
     * What the pages say about him on this visit.
     *
     * Rebuilt on every open. What is drawn is an INDEX or a key; the row
     * itself is looked up while the page is painted (intranet_pages.js), so
     * the pages follow a language switch.
     *
     * The articles, the posts and the survey are not in here: they follow from
     * the day and are worked out with the page. What is, is `fresh`: which
     * articles he has not had before him, taken before this visit marks them.
     */
    buildIntranet: function() {
        const src = DB.intranet;
        if (!src) return;

        // out of a bag each, so two visits in a row do not say the same
        const several = (what, n, count) => {
            const got = new Set();
            while (got.size < Math.min(n, count)) got.add(drawIndex(`portal-${what}`, n));
            return [...got];
        };

        const rep = this.state.reputation ?? {};
        const flags = this.state.storyFlags ?? {};
        const stats = this.state.archive?.stats ?? {};
        const done = this.state.archive?.achievements ?? [];

        // Reputation of the seven colleagues. Müller is the player and has no
        // entry of his own, so DB.chars is not the right list here.
        const names = Object.keys(src.employee);
        const values = names.map(n => rep[n] ?? 0);
        const best = names.reduce((a, b) => ((rep[b] ?? 0) > (rep[a] ?? 0) ? b : a), names[0]);
        const average = values.reduce((a, b) => a + b, 0) / (values.length || 1);

        // Employee of the month. 20 is the FRIENDLY threshold the team view
        // uses; below it the award is not given. If the whole house is on your
        // side, the jury runs out of alternatives.
        const employee = values.every(v => v >= 20) ? { kind: 'self' }
                       : (rep[best] ?? 0) >= 20     ? { kind: 'best', name: best }
                       : { kind: 'none' };

        // Days without an incident in the server room. Zero on most days.
        // The personnel file knows nothing about modes - see careerStats().
        const career = this.careerStats();
        const streak = career.streak;
        const incidentIdx = Math.max(0, src.incident.findIndex(i => streak >= i.min));

        // Key figure of the day. Anyone playing without a ticket counter must not
        // get it back here - the company simply withholds the figure, which is
        // exactly what it would do.
        const tickets = this.state.tickets ?? 0;
        const kpi = this.state.blindTickets
            ? { blind: true }
            : { blind: false, tickets,
                levelIdx: Math.max(0, src.kpi.levels.findIndex(l => tickets >= l.min)) };

        // The canteen plan hangs there all week; only the issue line knows the
        // time of day.
        const clock = this.state.time ?? 0;
        const service = clock < 11 * 60 + 45 ? 'before' : clock <= 13 * 60 + 15 ? 'open' : 'after';

        // Human Capital: Müller's own file. Condition here, wording in
        // data_intranet.js - so only the KEY and the number travel.
        const notes = [];
        if (career.warningsChef)    notes.push({ key: 'warningsChef', count: career.warningsChef });
        if (career.rage)            notes.push({ key: 'rage', count: career.rage });
        if (career.ventSaves)       notes.push({ key: 'ventSaves', count: career.ventSaves });
        if (career.streakBest >= 3) notes.push({ key: 'streakBest', count: career.streakBest });
        if (career.survived)        notes.push({ key: 'survived', count: career.survived });

        const mine = this.state.portal, written = newsOf(this.state.answers, nowOf(this.state)).map(n => n.id);
        const fresh = written.filter(id => !mine.seen.includes(id));
        if (fresh.length) mine.seen = [...mine.seen, ...fresh];

        // IDENTITIES ONLY - no prose past this point; week-flow.test refuses
        // any that finds its way back in here.
        this.state.intranetData = {
            employee, fresh,
            incident: { days: streak, idx: incidentIdx },
            visionQuote: drawIndex('portal-visions', src.visions.length),
            status: several('status', src.status.length, 4),
            kpi,

            chantal: {
                top: average >= 20 ? 'high' : average <= -20 ? 'low' : null,
                olderIdx: several('older', src.chantal.older.length, 2),
            },

            vision: this.interviewToday(src.vision.page.issues),

            sales: {
                extra: (rep['Markus'] ?? 0) >= 20 ? 'good'
                     : (rep['Markus'] ?? 0) <= -20 ? 'bad'
                     : null,
                phoenix: !!flags['path_phoenix_storno'],
            },

            canteen: { service, hygieneIdx: drawIndex('portal-hygiene', src.hygiene.length), done: !!this.state.lunchDone },

            impressum: {
                version: src.impressum.baseVersion + (stats.daysStarted ?? 0),
                clauseIdx: (() => {
                    const i = src.impressum.clauses.findIndex(c => (stats.daysRageQuit ?? 0) >= c.minRage);
                    return i < 0 ? null : i;
                })(),
            },

            hr: {
                probation: Math.min(14, Math.max(1, stats.daysStarted ?? 1)),
                loyaltyIdx: Math.max(0, src.hr.loyalty.findIndex(l => average >= l.min)),
                notes,
            },
        };
    },

    /**
     * Whom the house has interviewed today: another one every day of the career,
     * the same one all day long. What is asked beside the printed questions goes
     * by what that person thinks of Müller, and by what has happened.
     */
    interviewToday: function(issues) {
        const s = this.state, { achievements = [], talks } = s.archive ?? {};
        const issue = dayOf(s.turn, nowOf(s).day) % issues.length, { who } = issues[issue], rep = s.reputation?.[NAME_OF[who]] ?? 0;
        const holds = { boss: achievements.includes('ach_wolf'), good: rep >= 20, bad: rep <= -20, talk: (talks?.n ?? 0) > 0 };
        return { issue, extra: ASKED_TOO[who].find(key => holds[key]) ?? null, note: achievements.includes('ach_hacker') };
    },

    /* ---------- the forms ---------- */

    /** Books what a form moved: the bars, the tickets, a point on the day's curve and its line. */
    _portalBook: function({ l = 0, a = 0, b = 0, tickets = 0 }, line) {
        const s = this.state;
        for (const [key, by] of [['fl', l], ['al', a], ['cr', b]]) this.addStat(key, softly(s[key], by));
        s.tickets += tickets;
        this.recordStatPoint();
        this.log(line, 'text-sky-400', true);
        this.updateUI();
        this.saveDay();
    },

    /** The survey, once a day: `opt` is the place of the answer. */
    portalVote: function(opt) {
        const s = this.state, now = nowOf(s), count = DB.portal?.surveys?.length;
        if (!count || !this.portalServes() || s.portal.votes[now.day] || !VOTE_GIVES[opt]) return false;
        this.playAudio('ui');
        s.portal.votes = { ...s.portal.votes, [now.day]: [surveyOf(count, s.turn, now.day), opt] };
        this._portalBook(VOTE_GIVES[opt], { k: 'log.portal.vote' });
        return true;
    },

    /** Employee of the month, once a run. Somebody always takes it badly. */
    portalNominate: function(id) {
        const s = this.state;
        if (!this.portalServes() || s.portal.nominee || !NAME_OF[id]) return false;
        this.playAudio('ui');
        s.portal.nominee = id;
        this.applyReputation({ [NAME_OF[id]]: NOMINEE_GAIN, [NAME_OF[rivalOf(id)]]: -NOMINEE_COST });
        this.log({ k: 'log.portal.nominee', v: { name: { k: `favour.name.${id}` } } }, 'text-sky-400');
        this.updateUI();
        this.saveDay();
        return true;
    },

    /** Can a form that costs a ticket still be sent? One of them must never end the day. */
    portalTakes: function() {
        return this.portalServes() && this.state.tickets < TICKETS_FULL;
    },

    /** A room for half an hour: nobody looks for him there. Once a day. */
    portalRoom: function(id) {
        const s = this.state, room = DB.portal?.rooms?.find(r => r.id === id);
        if (!room || room.taken || !this.portalTakes() || s.portal.room) return false;
        this.playAudio('ui');
        s.portal.room = { id, until: s.time + ROOM_MINUTES };
        this._portalBook({ tickets: ROOM_TICKETS }, { k: 'log.portal.room', v: { at: formatClock(s.portal.room.until) } });
        return true;
    },
    /** Is he in a meeting that nobody called? */
    portalMeeting: function() { return !this.state.isPartyMode && inMeeting(this.state.portal, this.state.time); },

    /** A ticket to himself, once a day. It looks like work. */
    portalTicket: function(id) {
        const s = this.state;
        if (!DB.portal?.ticket?.some(x => x.id === id) || !this.portalTakes() || s.portal.ticket) return false;
        this.playAudio('ui');
        s.portal.ticket = id;
        this._portalBook(TICKET_GIVES, { k: 'log.portal.ticket' });
        return true;
    },

    /** Can he still say something to the deal of the day? A yes costs a ticket. */
    portalClears: function(answer) {
        const s = this.state, { yes } = CLEAR_GIVES;
        return this.portalServes() && !saidOn(s.archive.deals, dayOf(s.turn, nowOf(s).day)) && (CLEAR_GIVES[answer] !== yes || this.portalTakes());
    },

    /** The sign-off Markus wants for what he has sold, once a day (sales.js). */
    portalClear: function(answer) {
        const s = this.state, { rep, ...gives } = CLEAR_GIVES[answer] ?? {};
        if (!CLEAR_GIVES[answer] || !DB.intranet?.sales?.pool || !this.portalClears(answer)) return false;
        this.playAudio('ui');
        s.archive.deals = cleared(s.archive.deals, dayOf(s.turn, nowOf(s).day), answer);
        if (rep) this.applyReputation({ [NAME_OF.markus]: rep });
        this._portalBook(gives, { k: 'log.portal.deal' });
        return true;
    },

    /** He puts himself down for a job in the house. Nothing comes of it but a line in his file. */
    portalApply: function(id) {
        const p = this.state.portal;
        if (p.applied.includes(id) || !DB.intranet?.hr?.jobs?.some(j => j.id === id)) return;
        this.playAudio('ui');
        p.applied = [...p.applied, id].slice(-6);
        this.saveDay();
    },

    /** Stars for the meal. Nothing comes of them. */
    portalRate: function(stars) {
        if (this.state.portal.rated || !(stars >= 1 && stars <= 5)) return;
        this.playAudio('ui');
        this.state.portal.rated = stars;
        this.saveDay();
    },

    portalLike: function(key) {
        const p = this.state.portal;
        this.playAudio('ui');
        p.likes = p.likes.includes(key) ? p.likes.filter(k => k !== key) : [...p.likes, key];
        this.saveDay();
    },

    /**
     * A search. The words of the lexicon are found here, everything else with
     * the pages (intranet_pages.findIn); kept is only which of the lexicon's
     * words it was, by id, for the personnel file - never what was typed.
     */
    portalAsk: function(text) {
        const word = lexiconWord(text);
        if (!word) return;
        const p = this.state.portal;
        if (!p.asked.includes(word.id)) { p.asked = [...p.asked, word.id].slice(-6); this.saveDay(); }
    }
};

const plain = (text) => String(text ?? '').trim().toLowerCase();
/** The lexicon's entry for what was typed: one of its words, whole. */
export const lexiconWord = (text) => {
    const typed = plain(text);
    return typed ? (tree().portal?.search ?? []).find(e => e.words.some(w => plain(w) === typed)) ?? null : null;
};
