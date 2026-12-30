import { ensure, DB } from '../data.js';
import { state } from './engine_state.svelte.js';
import { nowOf } from './portal.js';
import { LIST_GIVES, OWN_GIVES, SLIPS, SLIP_GIVES, dueKeys, listOf, ownOf, toreToday } from './board.js';

/**
 * The noticeboard (8.5): opening it, and what Müller can do there - pin up a
 * note of his own, fill the empty line of a list, tear off a slip. Each once a
 * day, each with a small effect (board.js), and each is answered later on.
 *
 * What hangs there is worked out while it is drawn (wallOf); nothing of it is
 * in the save but what he did. The booking is the portal's: `_portalBook` stops
 * a bar at 99, and `portalServes` says when nothing is taken - at the gala, in
 * the lesson, and before the day has begun.
 */
export const noticeboard = {
    openBoard: async function() {
        await ensure('board');
        const mine = this.state.board;
        // What he has not had before him, taken before this visit marks it.
        const fresh = dueKeys(this.state).filter(k => !mine.seen.includes(k));
        if (fresh.length) mine.seen = [...mine.seen, ...fresh];
        this.state.boardVisit = { fresh };
        this.showOverlay('board-modal', false);
    },

    closeBoard: function() {
        this.hideOverlay(document.getElementById('board-modal'));
        this.state.boardVisit = null;
    },

    /** A note of his own, one of the three the day offers. */
    boardWrite: function(id) {
        const s = this.state, now = nowOf(s), one = ownOf(s.runId, now.day).find(o => o.id === id);
        if (!one || !this.portalServes() || s.board.own[now.day]) return false;
        this.playAudio('ui');
        s.board.own = { ...s.board.own, [now.day]: [id, now.time] };
        this._portalBook(OWN_GIVES[one.kind], { k: 'log.board.own' });
        return true;
    },

    /** The empty line of today's list: `opt` is the place of the idea. */
    boardSign: function(opt) {
        const s = this.state, now = nowOf(s);
        if (!LIST_GIVES[opt] || !this.portalServes() || s.board.lists[now.day]) return false;
        this.playAudio('ui');
        s.board.lists = { ...s.board.lists, [now.day]: [listOf(s.runId, now.day), opt, now.time] };
        this._portalBook(LIST_GIVES[opt], { k: 'log.board.list' });
        return true;
    },

    /** Can a slip still be torn off here? One a day, and none twice from the same note. */
    boardTears: function(id) {
        return SLIPS.includes(id) && !this.state.board.slips[id] && !toreToday(this.state) && this.portalServes();
    },
    boardTear: function(id, i) {
        const s = this.state, now = nowOf(s);
        if (!this.boardTears(id) || !DB.board?.find(n => n.id === id)?.tabs?.[i]) return false;
        this.playAudio('ui');
        s.board.slips = { ...s.board.slips, [id]: [i, now.day, now.time] };
        this._portalBook(SLIP_GIVES, { k: 'log.board.slip' });
        return true;
    }
};
