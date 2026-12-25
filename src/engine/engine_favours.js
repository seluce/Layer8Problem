import { DB } from '../data.js';
import { formatClock } from './engine_state.svelte.js';
import { itemNameValue, renderRecipe } from './recipe.js';
import { KEYS } from './keys.js';
import { t } from '../i18n/i18n.svelte.js';
import { favourFaces } from './favour_view.js';
import {
    PEOPLE, NAME_OF, idOf, GIVES, TAKES, RIVAL, RIVAL_COST, ACCOMPLICE, SCEPTICAL, CUPBOARD, CLOSING,
    freshFavours, mergeFavours, bookAnswer, annoy, alongWith, hasHook, billStep, spend, canUse,
    overnight, drawBill, cupboardOffer
} from './favours.js';

/**
 * Favours and open accounts (8.1).
 *
 * The rules are engine/favours.js, shared with the simulators; this file books
 * them in the running game and puts the scenes on the screen. The prose is
 * data_favours.js, by the colleague's id.
 *
 * WHERE THEY COME FROM. applyReputation() (engine_events) hands every
 * colleague an answer moved to bookSympathy(), which says what came of it:
 * somebody owes him one, or will not forget this. The result card shows it.
 *
 * WHERE THEY GO. Each favour is redeemed at the thing it is about: Kevin at
 * the ticket counter, Chantal and the boss at their bars, Markus at the
 * backpack, Gabi at the team, Egon at a locked answer, Frau Elster at a
 * result. An open account is settled in a scene of its own after the morning
 * screen (openBill).
 *
 * WHERE THEY STAY. `state.favours` belongs to the day. A week carries it
 * through its nights (computeNightCarry). A day of the day mode leaves what is
 * open in `archive.desk` when it ends, and the next one begins with that - so
 * a day begun again begins the same.
 */
const NAMES = (id) => NAME_OF[id];
/** The colleague's name inside a sentence; what `state.reputation` calls them
 *  is the tree's name, and the English prose says Ms Elster. */
export const nameValue = (id) => ({ k: `favour.name.${id}` });
// i18n-uses: favour.name.kevin, favour.name.chantal, favour.name.egon, favour.name.wichtig
// i18n-uses: favour.name.elster, favour.name.markus, favour.name.gabi
/** A minute as the texts say it; whatever outlasts the day is closing time. */
export const untilValue = (min) => (min >= CLOSING ? { k: 'favour.closing' } : { k: 'favour.clock', v: { at: formatClock(min) } });
const prose = (id, path, v = null) => ({ ref: { p: 'favours', i: id, path }, ...(v ? { v } : {}) });

export const favour = {

    // ------------------------------------------------------------- the ledger
    /** Whether favours are in play at all: not at the gala, not in the lesson. */
    favoursOn: function() {
        return !this.state.isPartyMode && !this.lesson?.isActive;
    },

    /**
     * What an answer did to one colleague's ledger. `src` says which answer it
     * was: { i, path } to its caption in the tree. Without one (an item, a
     * rival) nothing is booked: only an answer helps or hurts.
     */
    bookSympathy: function(name, delta, src) {
        const id = idOf(name), f = this.state.favours;
        if (!id || !src || !delta || !this.favoursOn()) return null;
        const now = this.state.reputation[name] ?? 0;
        const came = bookAnswer(f, id, delta, now, this.difficultyTier(), src);
        f.book = { ...f.book, [id]: { src, d: delta } };
        if (came) this.log({ k: `log.favour.${came}`, v: { name: nameValue(id) } }, came === 'owes' ? 'text-yellow-400' : came === 'settled' ? 'text-emerald-400' : 'text-red-400');
        return came;
    },
    // i18n-uses: log.favour.owes, log.favour.sore, log.favour.lost, log.favour.settled

    /** Sympathy that no answer moved: Gabi's calls, a rival. */
    moveSympathy: function(id, v) {
        this.applyReputation({ [NAMES(id)]: v });
        return this.state.reputation[NAMES(id)] ?? 0;
    },

    /** A day of the day mode begins with what the last one left open. */
    favoursForDay: function() {
        const desk = mergeFavours(this.state.archive.desk);
        this.state.favours = { ...overnight(desk), bill: desk.bill };
    },
    /** A week begins with a clean sheet; what was said last stays in the file. */
    favoursForWeek: function() {
        this.state.favours = { ...freshFavours(), book: { ...mergeFavours(this.state.archive.desk).book } };
    },
    /** Whose account is settled tomorrow is decided the evening before, so
     *  loading the morning again does not draw somebody else. */
    pickBill: function() {
        drawBill(this.state.favours, this.state.reputation);
    },
    /** A run is over: what is open waits for the next day of the day mode. */
    keepFavours: function(end = null) {
        const { archive, favours, week } = this.state;
        // A week's leftovers end with it; the day mode's own wait beside it.
        if (!week.active) this.pickBill();
        const { owed = [], sore = [], bill = null } = (week.active ? archive.desk : favours) ?? {};
        archive.desk = { at: Date.now(), owed: [...owed], sore: [...sore], bill: bill?.open ? { ...bill } : null, book: { ...favours.book } };
        this.saveSystem();
        // For the film's credits: everybody of the run, once.
        const friends = { helped: [...new Set(favours.helped)], hurt: [...new Set(favours.hurt)] };
        if (end) end.friends = friends;
        return friends;
    },

    /** Not one of the seven likes him. */
    friendless: function() {
        return PEOPLE.every(id => (this.state.reputation[NAMES(id)] ?? 0) <= SCEPTICAL);
    },

    // ----------------------------------------------------------- redeeming one
    favourUsable: function(id) {
        return this.favoursOn() && canUse(this.state.favours, id);
    },
    /** Why it cannot be redeemed this moment, as a recipe, or null when it can. */
    favourBlocked: function(id) {
        const s = this.state, { spent } = s.favours;
        if (spent) return { k: 'favour.tip.spent', v: { name: nameValue(spent) } };
        if (s.terminal.mode !== 'idle' || s.activeEvent || s.isEmailOpen || s.pendingEnd || s.buttonsDisabled) return { k: 'favour.tip.busy' };
        if (id === 'kevin' && !s.tickets) return { k: 'favour.tip.noTickets' };
        if (id === 'chantal' && !s.al) return { k: 'favour.tip.noAggro' };
        return null;
    },
    /** Now, with nothing open: the five that hang at what they help with. */
    favourReady: function(id) {
        return this.favourUsable(id) && !this.favourBlocked(id);
    },

    /** The card beside a face (components/FavourTip.svelte); again, and it goes. */
    toggleFavourTip: function(face) {
        this.state.favourTip = this.state.favourTip === face ? null : face;
        this.playAudio('ui');
    },
    /**
     * The favours' key. At a result Frau Elster may cancel, it does; anywhere
     * else it goes from one face to the next and closes behind the last.
     */
    favourKey: function() {
        if (this.canVoid()) { this.voidResult(); return true; }
        const faces = favourFaces(), at = faces.findIndex(f => f.key === this.state.favourTip);
        if (!faces.length) return false;
        this.state.favourTip = faces[at + 1]?.key ?? null;
        this.playAudio('ui');
        return true;
    },

    /** The rival takes it badly - unless two of them came, and nobody noticed. */
    vexRival: function(id) {
        const rival = RIVAL[id], now = this.moveSympathy(rival, -RIVAL_COST);
        const sore = annoy(this.state.favours, rival, -RIVAL_COST, now, { helper: id });
        this.log({ k: sore ? 'log.favour.sore' : 'log.favour.rival', v: { name: nameValue(rival), n: RIVAL_COST } }, 'text-red-400');
        return { name: NAMES(rival), id: rival, d: -RIVAL_COST, came: sore ? 'sore' : null };
    },

    /** What redeeming somebody's favour begins with: who comes along, and the catch. */
    beginFavour: function(id) {
        const s = this.state, pal = alongWith(id, s.reputation), hook = hasHook(id, s.reputation) ? GIVES[id].hook : null;
        spend(s.favours, id);
        const used = s.archive.favoursUsed ??= [];
        if (!used.includes(id)) used.push(id);
        this.playAudio('action');
        if (PEOPLE.every(p => used.includes(p))) this.unlockAchievement('ach_favours');
        if (pal) this.unlockAchievement('ach_trio');
        return { pal, hook, friend: (s.reputation[NAMES(id)] ?? 0) >= ACCOMPLICE };
    },

    /** The card's second paragraph: the catch, or why there is none. */
    favourMore: function(id, { pal, hook, friend }, v = null) {
        return hook ? [prose(id, ['use', 'hook'], v)] : friend && !pal ? [prose(id, ['use', 'free'], v)] : [];
    },

    redeemFavour: function(id) {
        if (!this.favourReady(id)) return;
        const s = this.state, f = s.favours, g = GIVES[id];
        this.markDayStarted();
        if (id === 'markus') { this.openCupboard(); return; }

        const turn = this.beginFavour(id), { pal, hook } = turn;
        const was = { tickets: s.tickets, al: s.al, cr: s.cr }, moves = [], v = {};
        if (id === 'kevin') { s.tickets = Math.max(0, s.tickets - g.tickets); v.n = was.tickets - s.tickets; }
        if (id === 'chantal') this.addStat('al', -g.a);
        if (id === 'wichtig') { f.calm = s.time + g.calm; v.at = untilValue(f.calm); }
        if (id === 'gabi') {
            const others = PEOPLE.filter(p => p !== id), odd = hook ? others[Math.floor(Math.random() * others.length)] : null;
            for (const p of others) { const d = p === odd ? -hook.rep : g.rep; this.moveSympathy(p, d); moves.push({ id: p, name: NAMES(p), d }); }
            f.sore = [];
            if (odd) v.name = nameValue(odd);
        }
        if (hook?.b) this.addStat('cr', hook.b);
        if (hook?.tickets) { f.later = { who: id, at: s.time + hook.after, tickets: hook.tickets }; v.back = untilValue(f.later.at); }
        if (!pal) moves.push(this.vexRival(id));

        this.showFavour(id, { turn, moves, v, was,
                              text: prose(id, pal ? ['use', 'duo', pal] : ['use', 'text'], v) });
    },

    /** The result card of a favour or of a settled account. */
    showFavour: function(id, { kind = 'favour', turn = null, moves = [], v = null, was, text, more = null, title = null, scene = null }) {
        const s = this.state;
        s.activeEvent = true;
        this.disableButtons(true);
        const a = Math.round(s.al - was.al), b = Math.round(s.cr - was.cr);
        if (a) this.showFloatingText('val-al', a);
        if (b) this.showFloatingText('val-cr', b);
        this.recordStatPoint();
        this.log(text, 'text-yellow-300');
        // the scene in the house: this one's, or the account somebody settles
        const { pal, hook, friend } = turn ?? {};
        this.stageFavour?.(...(scene ?? [kind, id, { pal, key: pal ? 'duo' : hook ? 'hook' : friend ? 'free' : null, cross: turn && !pal ? RIVAL[id] : null }]));
        this.updateUI();
        const end = s.pendingEnd;
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'result',
            result: {
                favour: id, kind, pal: turn?.pal ?? null, text, more: more ?? (turn ? this.favourMore(id, turn, v) : []),
                title: title ?? prose(id, [kind === 'bill' ? 'bill' : 'use', 'title']),
                m: 0, l: 0, a, b, tickets: s.tickets - was.tickets, moves,
                action: end ? 'finishGame' : 'closeFavour',
                buttonKey: end ? 'terminal.btn.gameOver' : 'terminal.btn.continue',
                buttonColor: end ? 'bg-red-600 hover:bg-red-500' : 'bg-blue-600 hover:bg-blue-500'
            },
            speak: null
        });
    },
    /** Back to the floor. No mail and no headline is drawn for it: nothing
     *  has happened that the clock would know of. */
    closeFavour: function() {
        this.playAudio('ui');
        const s = this.state;
        if (s.pendingEnd) { this.finishGame(); return; }
        s.activeEvent = false; s.currentEventId = null; s.currentEventType = null;
        this.disableButtons(false);
        this.setTerminalIdle();
    },

    // --------------------------------------------------- Markus: one out of two
    openCupboard: function() {
        const s = this.state, f = s.favours;
        // Drawn once and saved, or a reload opens another cupboard.
        f.offer ??= cupboardOffer(s.inventory.map(i => i.id));
        this.saveDay();
        s.activeEvent = true;
        this.disableButtons(true);
        this.stageFavour?.('favour', 'markus', { pal: alongWith('markus', s.reputation) });
        this.playAudio('action');
        this.paintCupboard();
    },
    paintCupboard: function() {
        const pal = alongWith('markus', this.state.reputation);
        this.showDeskScene('favour', 'markus', {
            title: prose('markus', ['use', 'title']), text: [prose('markus', pal ? ['use', 'duo', pal] : ['use', 'text'])],
            opts: this.state.favours.offer.map(item => ({
                t: renderRecipe(itemNameValue(item)), item, note: DB.items[item]?.use?.desc ?? t('favour.cupboard.tool'),
                action: { fn: 'takeFromCupboard', args: [item] }
            }))
        });
    },
    takeFromCupboard: function(item) {
        const s = this.state, f = s.favours;
        if (!f.offer?.includes(item)) return;
        f.offer = null;
        const was = { tickets: s.tickets, al: s.al, cr: s.cr }, turn = this.beginFavour('markus'), moves = [];
        this.grantItem(item, 'received');
        if (turn.hook) this.addStat('al', turn.hook.a);
        if (!turn.pal) moves.push(this.vexRival('markus'));
        this.showFavour('markus', { turn, moves, was, text: prose('markus', ['use', 'r'], { item: itemNameValue(item) }) });
    },

    // --------------------------------------------- Egon: he has it with him
    /** Whether Egon can open this locked answer: something is missing, or
     *  is being counted, or has to cool down. */
    egonOpens: function(opt, type) {
        return !!(opt?.req || opt?.rem) && type !== 'party' && this.favourUsable('egon');
    },
    /** The answer without its item: nothing is needed and nothing is spent. */
    chooseWithEgon: function(opt, index) {
        if (!this.egonOpens(opt, this.state.terminal.event?.type)) return;
        const item = itemNameValue(opt.req || opt.rem), turn = this.beginFavour('egon');
        this.log(prose('egon', turn.pal ? ['use', 'duo', turn.pal] : ['use', 'text'], { item }), 'text-yellow-300');
        if (turn.hook) {
            this.addStat('al', turn.hook.a);
            this.showFloatingText('val-al', turn.hook.a);
            this.log(prose('egon', ['use', 'hook']), 'text-orange-400');
        }
        if (!turn.pal) this.vexRival('egon');
        this.stageFavour?.('help', 'egon', { pal: turn.pal, hook: !!turn.hook, item: opt.req || opt.rem, cross: turn.pal ? null : RIVAL.egon });
        this.chooseOption({ ...opt, req: undefined, rem: undefined }, index);
    },

    // --------------------------------------------- Frau Elster: cancelled
    /** Whether the result on screen can still be cancelled. */
    canVoid: function() {
        const r = this.state.terminal.result;
        return this.state.terminal.mode === 'result' && !!r?.undo && !r.voided && !this.state.pendingEnd && this.favourUsable('elster');
    },
    voidResult: function() {
        if (!this.canVoid()) return;
        const s = this.state, r = s.terminal.result, turn = this.beginFavour('elster'), moves = [];
        for (const [stat, back] of [['al', r.undo.a], ['cr', r.undo.b]]) if (back) { this.addStat(stat, -back); this.showFloatingText(`val-${stat}`, -back); }
        if (turn.hook) s.excusesLeft = Math.max(0, s.excusesLeft - turn.hook.excuses);
        const said = [prose('elster', turn.pal ? ['use', 'duo', turn.pal] : ['use', 'text'])];
        if (turn.hook) said.push(prose('elster', ['use', 'hook']));
        said.forEach((line, i) => this.log(line, i ? 'text-orange-400' : 'text-yellow-300'));
        if (!turn.pal) moves.push(this.vexRival('elster'));
        this.recordStatPoint();
        this.stageFavour?.('help', 'elster', { pal: turn.pal, hook: !!turn.hook, cross: turn.pal ? null : RIVAL.elster });
        s.terminal.result = { ...r, voided: true, more: said, moves: [...(r.moves ?? []), ...moves] };
        this.playAudio('impact');
        this.updateUI();
    },

    // ----------------------------------------------------------- the morning
    /** After the morning screen: somebody settles their account. */
    billDue: function() {
        return this.favoursOn() && !!this.state.favours.bill?.open;
    },
    openBill: function() {
        const s = this.state, bill = s.favours.bill;
        bill.step = billStep(s.reputation[NAMES(bill.who)] ?? 0);
        s.activeEvent = true;
        this.disableButtons(true);
        this.stageFavour?.('bill', bill.who);
        this.paintBill();
    },
    /** What an account costs, as the option says it before it is paid. */
    billTakes: function({ who, step }) {
        const s = this.state, take = TAKES[who];
        const n = take.tickets?.[step] ?? take.items?.[step] ?? take.rep?.[step] ?? take.excuses?.[step];
        const until = take.shut?.[step] ?? s.time + (take.heat?.[step] ?? take.watch?.[step] ?? 0);
        if (who === 'elster' && !s.excusesLeft) return { k: 'favour.take.elster0', v: { n: 10 } };
        if (who === 'markus' && !this.borrowable().length) return { k: 'favour.take.markus0', v: { n: 10 } };
        const v = n != null ? { n: who === 'elster' ? Math.min(n, s.excusesLeft) : who === 'markus' ? Math.min(n, this.borrowable().length) : n } : { until: untilValue(until) };
        return { k: `favour.take.${who}`, v };
    },
    // i18n-uses: favour.take.kevin, favour.take.chantal, favour.take.wichtig, favour.take.egon
    // i18n-uses: favour.take.elster, favour.take.markus, favour.take.gabi
    borrowable: function() {
        return this.state.inventory.filter(i => CUPBOARD.includes(i.id)).map(i => i.id);
    },
    /** The name of the scene an entry is about - a mail's is its subject. */
    sceneTitle: function(src) {
        if (!src?.i) return null;
        return renderRecipe({ ref: { i: src.i, path: ['title'] } }) ?? renderRecipe({ ref: { i: src.i, path: ['subj'] } });
    },
    /** What the account is about, as far as the tree still knows it. */
    billCause: function({ who, src }) {
        if (src?.helper) return renderRecipe({ k: 'favour.causeHelper', v: { name: nameValue(src.helper) } });
        const title = this.sceneTitle(src);
        if (!title) return null;
        const answer = src.path ? renderRecipe({ ref: { i: src.i, path: src.path } }) : null;
        return renderRecipe(answer ? { k: 'favour.cause', v: { title, answer } } : { k: 'favour.causeTitle', v: { title } });
    },
    paintBill: function() {
        const f = this.state.favours, bill = f.bill, who = bill.who;
        this.showDeskScene('bill', who, {
            title: prose(who, ['bill', 'title']), text: [prose(who, ['bill', 'text'])], cause: this.billCause(bill),
            opts: [
                { t: renderRecipe(prose(who, ['bill', 'opt'])), note: renderRecipe(this.billTakes(bill)), action: { fn: 'payBill', args: [] } },
                ...f.owed.filter(e => e.who !== who).map(e => ({
                    t: renderRecipe({ k: 'favour.peaceBy', v: { name: nameValue(e.who) } }), note: t('favour.peaceNote'), face: e.who,
                    action: { fn: 'avertBill', args: [e.who] }
                }))
            ]
        });
    },
    payBill: function() {
        const s = this.state, f = s.favours, bill = f.bill;
        if (!bill?.open) return;
        this.markDayStarted();
        bill.open = false;
        const { who, step } = bill, take = TAKES[who], v = {}, moves = [];
        const was = { tickets: s.tickets, al: s.al, cr: s.cr };
        let path = ['bill', 'r'];
        f.hurt = [...f.hurt, who];
        if (take.tickets) { s.tickets += take.tickets[step]; v.n = take.tickets[step]; }
        if (take.heat) { f.heat = s.time + take.heat[step]; v.until = untilValue(f.heat); }
        if (take.watch) { f.watch = s.time + take.watch[step]; v.until = untilValue(f.watch); }
        if (take.shut) { f.shut = take.shut[step]; v.until = untilValue(f.shut); }
        if (take.excuses) {
            v.n = Math.min(s.excusesLeft, take.excuses[step]);
            if (v.n) s.excusesLeft -= v.n; else { this.addStat('cr', 10); path = ['bill', 'r0']; }
        }
        if (take.items) {
            const mine = this.borrowable(), gone = [];
            while (mine.length && gone.length < take.items[step]) {
                const [id] = mine.splice(Math.floor(Math.random() * mine.length), 1);
                s.inventory.splice(s.inventory.findIndex(i => i.id === id), 1);
                gone.push(id);
                this.log({ k: 'log.itemLost', v: { item: itemNameValue(id) } }, 'text-orange-400');
            }
            if (gone.length) v.items = gone.map(itemNameValue).reduce((a, b) => ({ k: 'favour.list', v: { a, b } }));
            else { this.addStat('al', 10); path = ['bill', 'r0']; }
        }
        if (take.rep) for (const p of PEOPLE) if (p !== who) { this.moveSympathy(p, -take.rep[step]); moves.push({ id: p, name: NAMES(p), d: -take.rep[step] }); }
        this.showFavour(who, { kind: 'bill', was, moves, text: prose(who, path, v), more: [], scene: ['bill', who, { key: path[1] }] });
    },
    /** Somebody who owes him one settles it for him. */
    avertBill: function(helper) {
        const s = this.state, f = s.favours, bill = f.bill;
        if (!bill?.open || !f.owed.some(e => e.who === helper)) return;
        this.markDayStarted();
        bill.open = false;
        spend(f, helper, 'peace');
        this.showFavour(helper, { scene: ['bill', bill.who, { key: helper }], was: { tickets: s.tickets, al: s.al, cr: s.cr }, more: [],
                                  title: { k: 'favour.peaceTitle' }, text: prose(helper, ['peace'], { name: nameValue(bill.who) }) });
    },

    // ---------------------------------------------------------------- the day
    /** The clock moved: what the catch of a favour sends back has arrived. */
    favourArrives: function() {
        const s = this.state, late = s.favours.later;
        if (!late || s.time < late.at) return false;
        s.favours.later = null;
        s.tickets += late.tickets;
        this.log({ k: 'log.favour.back', v: { name: nameValue(late.who), n: late.tickets } }, 'text-orange-400');
        return true;
    },
    /** Egon is taking stock: no item counts, in an answer or out of the backpack. */
    itemsShut: function() {
        return !this.state.isPartyMode && this.state.time < (this.state.favours?.shut ?? 0);
    },
    itemsShutReason: function() {
        return { k: 'favour.itemsShut', v: { until: this.state.favours.shut >= CLOSING ? { k: 'favour.closing' } : formatClock(this.state.favours.shut) } };
    },
    itemsShutLine: function() {
        return { k: 'log.favour.shut', v: { until: untilValue(this.state.favours.shut) } };
    },

    // -------------------------------------------------------------- the screen
    /**
     * A scene that is not in the pools: the cupboard, an open account. Drawn
     * by the card every event uses, without the read-aloud button - there is
     * no recording - and without a place among the scenes ever seen.
     */
    showDeskScene: function(type, who, { title, text, cause = null, opts }) {
        this.state.currentEventId = `${type}_${who}`;
        this.state.currentEventType = type;
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'event',
            event: {
                type, title: renderRecipe(title), text: text.map(renderRecipe).filter(Boolean).join('\n'), cause, opts,
                isChain: false, charName: NAMES(who), nodes: null, followUp: false
            },
            speak: null
        });
    },
    /** The language switched while one of them is open. */
    repaintDeskScene: function() {
        const { currentEventType: type, favours: f } = this.state;
        if (type === 'bill' && f.bill?.open) { this.paintBill(); return true; }
        if (type === 'favour' && f.offer) { this.paintCupboard(); return true; }
        return false;
    },

    /**
     * The first favour of a career is explained once the floor is back and the
     * face hangs there. Not through firstTimeHint(): that one reads its text
     * out, and this text has no recording.
     */
    explainFavours: function() {
        const s = this.state;
        if (!this.favoursOn() || !s.favours.owed.length || s.modal?.open) return;
        try {
            if (localStorage.getItem(KEYS.seenFirstFavour) === 'true') return;
            localStorage.setItem(KEYS.seenFirstFavour, 'true');
        } catch { return; }
        this.showModal(t('favour.hint.title'), t('favour.hint.text'), false, 'halgerd');
    },
};
