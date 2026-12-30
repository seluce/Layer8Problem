import { DB } from '../data.js';
import { drawAmong, returnToBag } from './draw_bag.js';
import { findEventById } from './recipe.js';
import { PEOPLE, NAME_OF, outOfHouse } from './favours.js';
import { EXCUSES, TAKES, RETURNS, ECHO_AFTER, EARSHOT, inEarshot, listenerOf, takenBy, layOut, owedScene } from './excuses.js';

/**
 * The excuse, from the card to its aftermath (8.2).
 *
 * The rules are engine/excuses.js, shared with the simulators. The sentence he
 * says is data_excuses.js, forty recorded lines that stay as they are; what
 * comes of it is data_alibis.js, and nothing of that is read aloud.
 *
 * THE CHOICE. Three cards of three sorts, drawn once for the scene and kept
 * (`excuseOffer`): closing the box and opening it again shows the same three.
 * The two he did not take go back into the bag.
 *
 * THE DOING. He has to do what he said, so an excuse is an answer like any
 * other: it takes minutes, goes through resolveTerminal() and ends on a result
 * card. The house plays it (engine_stage.stageExcuse).
 *
 * THE LISTENER. Whoever stands in the scene believes it or does not
 * (takenBy). How somebody took a sort is remembered for the career
 * (`archive.believed`), and the card says so the next time. Where nobody
 * stands in front of him, somebody may be within earshot (`excuseEar`): drawn
 * with the three cards and named in the box, so he can choose for them.
 *
 * THE AFTERMATH. `lies` holds what he has told in this run, `fled` the scenes
 * he ran from: a third of those wait for him (owedScene), every one of them
 * remembers when it comes round again (fledLine), the ticker reports on it
 * later (lieEcho) and the diary writes it down (engine_diary).
 */
const tale = (x, what) => ({ ref: { p: 'alibis', i: 'tales', path: [EXCUSES[x].id, what] } });
const says = (who, ...path) => ({ ref: { p: 'alibis', i: 'who', path: [who, ...path] } });
/** Which of `n` lines this time: decided when it happens and kept, or a language switch would draw another. */
const roll = (n) => Math.floor(Math.random() * n);
/** The pool a scene without a colleague is in, as data_alibis.js names it. */
const nobodyOf = (type) => (DB.alibis?.nobody?.[type] ? type : 'sidequest');

/** Whoever only overheard it was not on the telephone: they stand there and say it. */
function reactionOf({ x, w, how, v, ear, type }) {
    if (!w) return { ref: { p: 'alibis', i: 'nobody', path: [nobodyOf(type), v] } };
    if (type === 'calls' && ear === undefined) return says(w, 'call', how);
    if (how !== 'again' && DB.alibis?.who?.[w]?.own?.[EXCUSES[x].id]) return says(w, 'own', EXCUSES[x].id);
    return says(w, how === 'again' ? 'again' : EXCUSES[x].kind, v % 2);
}

export const excuses = {

    /** Today, the way `answers` counts it: the weekday, or 0 in the day mode. */
    dayOfRun: function() {
        return this.state.week?.active ? this.state.week.dayIndex : 0;
    },

    openExcuseModal: function() {
        const s = this.state, modal = document.getElementById('excuse-modal');
        if (s.excusesLeft <= 0 || !modal) return;
        if (!s.excuseOffer?.length || s.excuseFor !== s.currentEventId) {
            s.excuseOffer = layOut(free => drawAmong('excuses', EXCUSES.length, free));
            s.excuseFor = s.currentEventId;
            const near = Math.random() < EARSHOT ? inEarshot(findEventById(DB, s.currentEventId), outOfHouse(s.favours, s.time)) : [];
            s.excuseEar = near.length ? PEOPLE[drawAmong('ears', PEOPLE.length, near)] : null;
        }
        this.showOverlay(modal);
        // The box says the rest itself.
        this.noteDone?.('excuse');
    },

    closeExcuseModal: function() {
        this.hideOverlay('excuse-modal');
    },

    /** Who hears it: whoever stands in front of him or is on the line, or somebody within earshot. */
    excuseListener: function() {
        return listenerOf(findEventById(DB, this.state.currentEventId)) ?? this.state.excuseEar ?? null;
    },

    /** What a card may say about whoever hears it: how they took this sort, once he has seen it. */
    excuseHint: function(x) {
        const s = this.state, who = this.excuseListener(), kind = EXCUSES[x].kind;
        if (!who) return null;
        const how = takenBy(who, kind, s.lies);
        return how === 'again' || s.archive.believed?.includes(`${who}/${kind}`) ? { who, how } : null;
    },
    // i18n-uses: excuse.hint.likes, excuse.hint.buys, excuse.hint.doubts, excuse.hint.again

    /** He says it and goes. `slot` is the card's place. */
    takeExcuse: function(slot) {
        const s = this.state, offer = s.excuseOffer ?? [], x = offer[slot], id = s.currentEventId, type = s.currentEventType;
        const w = this.excuseListener(), overheard = !!w && w === s.excuseEar;
        this.closeExcuseModal();
        if (x === undefined || s.excusesLeft <= 0 || !s.activeEvent || s.excuseFor !== id) return;

        s.excusesLeft--;
        s.excusesUsed = (s.excusesUsed ?? 0) + 1;
        for (const other of offer) if (other !== x) returnToBag('excuses', other);
        s.excuseOffer = null;
        s.excuseFor = null;
        s.excuseEar = null;

        const { m, l, kind } = EXCUSES[x], how = takenBy(w, kind, s.lies);
        const lie = { x, w, how, v: roll(w ? 2 : 3), ...(overheard && { ear: roll(DB.alibis?.earshot?.length || 1) }), s: id, at: s.time, d: this.dayOfRun() };
        s.lies = [...(s.lies ?? []), lie];
        if (w && how !== 'again') {
            const known = s.archive.believed ??= [];
            if (!known.includes(`${w}/${kind}`)) known.push(`${w}/${kind}`);
        }

        // Not solved: it goes back into its pool, and some of them wait for him.
        // Whoever overheard it has nothing to do with the scene.
        s.usedIDs.delete(id);
        s.fled = { ...s.fled, [id]: { x, w: overheard ? null : w, v: roll(DB.alibis?.back?.length || 1), at: s.time, d: lie.d, owed: Math.random() < RETURNS.share } };

        const { rep = 0, ...takes } = TAKES[how] ?? {};
        this.resolveTerminal({
            r: DB.excuses[x], m, l, ...takes, ...(rep ? { rep: { [NAME_OF[w]]: rep } } : {}),
            excuse: {
                x, w, how, call: type === 'calls', ear: overheard, title: tale(x, 'name'),
                after: [...(overheard ? [{ ref: { p: 'alibis', path: ['earshot', lie.ear] }, v: { who: { k: `favour.name.${w}` } } }] : []), reactionOf({ ...lie, type }), tale(x, 'done')]
            }
        }, 'excuse', { ref: { p: 'excuses', path: [x] } });
    },

    /** The scene of this pool that he ran from and that will not wait any longer. */
    fledScene: function(pool) {
        return owedScene(this.state.fled, pool, this.state.time, this.dayOfRun());
    },

    /** The line under a scene he has already run from, as a recipe, or null. */
    fledLine: function(id, type) {
        const was = this.state.fled?.[id];
        if (!was) return null;
        const v = { name: tale(was.x, 'name') };
        if (!was.w) return { ref: { p: 'alibis', path: ['back', was.v] }, v };
        return { ...(type === 'calls' ? says(was.w, 'call', 'back') : says(was.w, 'back')), v };
    },
    /** It is on the screen again: whatever comes of it now, it owes nothing more. */
    fledSeen: function(id) {
        const was = this.state.fled?.[id];
        if (was?.owed) this.state.fled = { ...this.state.fled, [id]: { ...was, owed: false } };
    },

    /**
     * What the house has to report about something he said a while ago: the
     * ticker's next headline (engine_ui.checkForNews), once for each of them.
     */
    lieEcho: function() {
        const s = this.state, day = this.dayOfRun();
        const lie = (s.lies ?? []).find(one => !one.told && (one.d !== day || s.time - one.at >= ECHO_AFTER));
        if (!lie || !DB.alibis) return null;
        lie.told = true;
        return tale(lie.x, 'echo');
    }
};
