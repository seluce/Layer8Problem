/**
 * The company portal and the noticeboard as both simulators play them (8.5).
 * The rules are the game's own (src/engine/portal.js, board.js); what stands
 * here is the player.
 *
 * Whoever thinks votes for what the fuller bar needs, books a room when the
 * radar is high and tickets are few, and writes himself a ticket when it is
 * higher still. Everybody else votes for whatever comes to mind, every other
 * day, and leaves the forms alone.
 *
 * At the board both pin up a note a day, sign the list and tear off a slip -
 * whoever thinks takes what the fuller bar needs, the others what they like.
 */
import { TICKETS_FULL, TICKET_GIVES, ROOM_MINUTES, ROOM_TICKETS, VOTE_GIVES, NOMINEE_GAIN, NOMINEE_COST,
         freshPortal, softly, rivalOf } from '../src/engine/portal.js';
import { LIST_GIVES, OWN_GIVES, SLIP_GIVES, freshBoard } from '../src/engine/board.js';
import { NAME_OF, PEOPLE } from '../src/engine/favours.js';

const BARS = { l: 'fl', a: 'al', b: 'cr' };

/** `answer(s, rep, tier)` books sympathy the way an answer does (favour-bot). */
export function portalBot({ answer, off = false, noBoard = false, tally = {} }) {
    const count = (k) => { tally[k] = (tally[k] ?? 0) + 1; };
    const book = (s, gives) => {
        for (const [key, bar] of Object.entries(BARS)) if (gives[key]) s[bar] = Math.max(0, s[bar] + softly(s[bar], gives[key]));
        s.tickets += gives.tickets ?? 0;
    };
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    /** The noticeboard, once a day each. Whoever does not think looks in every other day. */
    const atBoard = (s, thinks) => {
        const b = s.board, day = s.dayIndex ?? 0, full = Math.max(s.al, s.cr);
        if (noBoard || b.own[day] || full < 20) return;
        b.own[day] = ['', 0];
        if (!thinks && Math.random() < 0.5) return;
        book(s, OWN_GIVES[thinks ? (s.al >= s.cr ? 'honest' : 'polite') : pick(Object.keys(OWN_GIVES))]);
        book(s, LIST_GIVES[thinks ? (s.al >= s.cr ? 1 : 0) : pick([0, 1, 2])]);
        book(s, SLIP_GIVES);
        count('board');
    };
    return {
        tally, fresh: freshPortal, freshBoard,
        /** Between two events, like the favours. */
        idle(s, tier, thinks) {
            atBoard(s, thinks);
            if (off) return;
            const p = s.portal, day = s.dayIndex ?? 0;
            if (!p.votes[day] && Math.max(s.al, s.cr) >= 20) {
                const opt = thinks ? (s.al >= s.cr ? 0 : 1) : Math.random() < 0.5 ? Math.floor(Math.random() * 3) : -1;
                p.votes[day] = [0, opt];
                if (opt >= 0) { book(s, VOTE_GIVES[opt]); count('vote'); }
            }
            if (!thinks) return;
            if (!p.nominee) {
                // the one an answer more would make owe him something
                p.nominee = [...PEOPLE].sort((x, y) => (s.rep[NAME_OF[y]] ?? 0) - (s.rep[NAME_OF[x]] ?? 0))[0];
                answer(s, { [NAME_OF[p.nominee]]: NOMINEE_GAIN, [NAME_OF[rivalOf(p.nominee)]]: -NOMINEE_COST }, tier);
                count('nominee');
            }
            if (s.tickets >= Math.min(5, TICKETS_FULL)) return;
            if (!p.room && s.cr >= 45 && s.tickets <= 3) { p.room = { id: 'arche', until: s.time + ROOM_MINUTES }; s.tickets += ROOM_TICKETS; count('room'); }
            else if (!p.ticket && s.cr >= 55) { p.ticket = 'slow'; book(s, TICKET_GIVES); count('ticket'); }
        }
    };
}
