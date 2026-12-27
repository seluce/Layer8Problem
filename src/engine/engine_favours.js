import { DB } from '../data.js';
import { formatClock } from './engine_state.svelte.js';
import { itemNameValue, renderRecipe } from './recipe.js';
import { KEYS } from './keys.js';
import { t } from '../i18n/i18n.svelte.js';
import { favourFaces } from './favour_view.js';
import {
    PEOPLE, NAME_OF, idOf, GIVES, TAKES, RIVAL, RIVAL_COST, ACCOMPLICE, SCEPTICAL, CUPBOARD, CLOSING,
    freshFavours, mergeFavours, OPEN_MAX, bookAnswer, annoy, alongWith, hasHook, billStep, spend, canUse,
    overnight, drawBill, cupboardOffer, goingOn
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
 * HOW THEY ARE TOLD. The prose has two versions of every favour, account and
 * peace, and they take turns through a career (tellOf). What a text cannot say
 * without a hole in it - until when, which thing - stands under it as a fact.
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
/** What is going on with somebody, with its hour, as a sentence: on the hint
 *  beside the face, in the file, and on the card of what began it. `on` is an
 *  entry of goingOn(), or the face made of it. */
export const effectLine = ({ kind, until, tickets }) => ({ k: `favour.on.${kind}`, v: { until: untilValue(until), n: tickets ?? '' } });
// i18n-uses: favour.on.calm, favour.on.watch, favour.on.heat, favour.on.shut, favour.on.later
/** One entry per colleague. Gabi's round moves everybody and annoys Dr. Wichtig
 *  on top, and the answer Frau Elster cancels may have moved Markus already. */
const perPerson = (moves) => [...moves.reduce((by, m) => {
    const was = by.get(m.name);
    return by.set(m.name, was ? { ...was, ...m, d: was.d + m.d, came: m.came ?? was.came } : m);
}, new Map()).values()].filter(m => m.d || m.came);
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
        // No mark on the card, nothing has come of it - but said, or somebody
        // waits for a favour that the answer has earned and does not see why.
        if (came === 'full') { this.log({ k: 'log.favour.full', v: { name: nameValue(id), n: OPEN_MAX[this.difficultyTier()] } }, 'text-slate-300'); return null; }
        if (came) this.log({ k: `log.favour.${came}`, v: { name: nameValue(id) } }, came === 'owes' ? 'text-yellow-400' : came === 'settled' ? 'text-emerald-400' : 'text-red-400');
        return came;
    },
    // i18n-uses: log.favour.owes, log.favour.sore, log.favour.lost, log.favour.settled, log.favour.full

    /** Sympathy that no answer moved: Gabi's calls, a rival. */
    moveSympathy: function(id, v) {
        this.applyReputation({ [NAMES(id)]: v });
        return this.state.reputation[NAMES(id)] ?? 0;
    },

    /** A day of the day mode begins with what the last one left open. */
    favoursForDay: function() {
        const desk = mergeFavours(this.state.archive.desk);
        // A copy: settled, it would be settled in the archive too, and the day
        // begun again began without it.
        this.state.favours = { ...overnight(desk), bill: desk.bill ? { ...desk.bill } : null };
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

    // ------------------------------------------------------ which way it is told
    /**
     * Which version of `kind` ('use', 'bill', 'peace') comes next with this
     * colleague. Counted in the career and moved on only once the thing is
     * done (toldIt), so a cupboard or an account opened again after a reload
     * tells the same story.
     */
    tellOf: function(kind, id) {
        const versions = DB.favours?.[id]?.[kind]?.length || 1;
        return (this.state.archive.told?.[`${kind}/${id}`] ?? 0) % versions;
    },
    toldIt: function(kind, id) {
        const told = this.state.archive.told ??= {}, key = `${kind}/${id}`;
        told[key] = (told[key] ?? 0) + 1;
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
        if (id === 'markus' && !s.favours.offer && !this.cupboard(() => 0).length) return { k: 'favour.tip.full' };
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
        const s = this.state, pal = alongWith(id, s.reputation), hook = hasHook(id, s.reputation) ? GIVES[id].hook : null, tell = this.tellOf('use', id);
        this.toldIt('use', id);
        spend(s.favours, id);
        const used = s.archive.favoursUsed ??= [];
        if (!used.includes(id)) used.push(id);
        this.playAudio('action');
        if (PEOPLE.every(p => used.includes(p))) this.unlockAchievement('ach_favours');
        if (pal) this.unlockAchievement('ach_trio');
        return { pal, hook, tell, friend: (s.reputation[NAMES(id)] ?? 0) >= ACCOMPLICE };
    },

    /** The card's second paragraph: the catch, or why there is none. */
    favourMore: function(id, { pal, hook, friend, tell }) {
        return hook ? [prose(id, ['use', tell, 'hook'])] : friend && !pal ? [prose(id, ['use', tell, 'free'])] : [];
    },
    /** The favour itself, alone or with the friend who came along. */
    favourText: function(id, { pal, tell }, v = null) {
        return prose(id, pal ? ['use', tell, 'duo', pal] : ['use', tell, 'text'], v);
    },
    /** What this colleague has going on now, with its hour: the prose names none. */
    factsOf: function(id) {
        return goingOn(this.state.favours, this.state.time).filter(on => on.who === id).map(effectLine);
    },

    redeemFavour: function(id) {
        if (!this.favourReady(id)) return;
        const s = this.state, f = s.favours, g = GIVES[id];
        this.markDayStarted();
        if (id === 'markus') { this.openCupboard(); return; }

        const turn = this.beginFavour(id), { pal, hook } = turn;
        const was = { tickets: s.tickets, al: s.al, cr: s.cr }, moves = [];
        if (id === 'kevin') s.tickets = Math.max(0, s.tickets - g.tickets);
        if (id === 'chantal') this.addStat('al', -g.a);
        if (id === 'wichtig') Object.assign(f, { calm: s.time + g.calm, along: pal });
        if (id === 'gabi') {
            const others = PEOPLE.filter(p => p !== id), odd = hook ? others[Math.floor(Math.random() * others.length)] : null;
            for (const p of others) { const d = p === odd ? -hook.rep : g.rep; this.moveSympathy(p, d); moves.push({ id: p, name: NAMES(p), d }); }
            f.sore = [];
        }
        if (hook?.b) this.addStat('cr', hook.b);
        // After closing time no ticket comes, this one no more than the others.
        const back = hook?.tickets ? s.time + hook.after : 0;
        if (back && back <= CLOSING) f.later = { who: id, at: back, tickets: hook.tickets };
        if (!pal) moves.push(this.vexRival(id));

        this.showFavour(id, { turn, moves, was, text: this.favourText(id, turn),
                              facts: [...this.factsOf(id), ...(back > CLOSING ? [{ k: 'favour.fact.notToday' }] : [])] });
    },

    /**
     * The result card of a favour or of a settled account. `facts` is what the
     * prose leaves out because it is another one each time: until when, which
     * things. They stand under it and are not read aloud.
     */
    showFavour: function(id, { kind = 'favour', turn = null, moves = [], was, text, facts = [], more = null, title = null, scene = null }) {
        const s = this.state;
        s.activeEvent = true;
        this.disableButtons(true);
        const a = Math.round(s.al - was.al), b = Math.round(s.cr - was.cr);
        if (a) this.showFloatingText('val-al', a);
        if (b) this.showFloatingText('val-cr', b);
        this.recordStatPoint();
        this.log(text, 'text-yellow-300', true);
        // the scene in the house: this one's, or the account somebody settles
        const { pal, hook, friend, tell = 0 } = turn ?? {};
        this.stageFavour?.(...(scene ?? [kind, id, { pal, tell, key: pal ? 'duo' : hook ? 'hook' : friend ? 'free' : null, cross: turn && !pal ? RIVAL[id] : null }]));
        this.updateUI();
        const end = s.pendingEnd;
        more ??= turn ? this.favourMore(id, turn) : [];
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'result',
            result: {
                favour: id, kind, pal: turn?.pal ?? null, text, more, facts,
                title: title ?? prose(id, ['use', tell, 'title']),
                m: 0, l: 0, a, b, tickets: s.tickets - was.tickets, moves: perPerson(moves),
                action: end ? 'finishGame' : 'closeFavour',
                buttonKey: end ? 'terminal.btn.gameOver' : 'terminal.btn.continue',
                buttonColor: end ? 'bg-red-600 hover:bg-red-500' : 'bg-blue-600 hover:bg-blue-500'
            },
            speak: [text, ...more].map(renderRecipe), kind: 'favours'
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
    /** Two things he has not got and has room for. */
    cupboard: function(rnd = Math.random) {
        return cupboardOffer(this.state.inventory.map(i => i.id), rnd, id => this.hasRoomFor(id));
    },
    openCupboard: function() {
        const s = this.state, f = s.favours;
        // Drawn once and saved, or a reload opens another cupboard.
        f.offer ??= this.cupboard();
        this.saveDay();
        s.activeEvent = true;
        this.disableButtons(true);
        this.stageFavour?.('favour', 'markus', { pal: alongWith('markus', s.reputation), tell: this.tellOf('use', 'markus') });
        this.playAudio('action');
        this.paintCupboard();
    },
    paintCupboard: function() {
        const { reputation } = this.state, pal = alongWith('markus', reputation), tell = this.tellOf('use', 'markus'), then = DB.favours.markus.use[tell];
        this.showDeskScene('favour', 'markus', {
            title: prose('markus', ['use', tell, 'title']), text: this.favourText('markus', { pal, tell }),
            leads: [then.r, hasHook('markus', reputation) ? then.hook : pal ? null : then.free],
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
        // Full since the cupboard was opened: it stays with Markus.
        const got = this.grantItem(item, 'received') !== false;
        if (turn.hook) this.addStat('al', turn.hook.a);
        if (!turn.pal) moves.push(this.vexRival('markus'));
        this.showFavour('markus', { turn, moves, was, text: prose('markus', ['use', turn.tell, 'r']), facts: [got ? { k: 'favour.fact.got', v: { item: itemNameValue(item) } } : { k: 'favour.tip.full' }] });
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
        this.log(this.favourText('egon', turn, { item }), 'text-yellow-300');
        if (turn.hook) {
            this.addStat('al', turn.hook.a);
            this.showFloatingText('val-al', turn.hook.a);
        }
        for (const line of this.favourMore('egon', turn)) this.log(line, turn.hook ? 'text-orange-400' : 'text-yellow-300');
        if (!turn.pal) this.vexRival('egon');
        this.stageFavour?.('help', 'egon', { pal: turn.pal, tell: turn.tell, hook: !!turn.hook, item: opt.req || opt.rem, cross: turn.pal ? null : RIVAL.egon });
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
        const said = [this.favourText('elster', turn), ...this.favourMore('elster', turn)];
        this.recordStatPoint();
        said.forEach((line, i) => this.log(line, i && turn.hook ? 'text-orange-400' : 'text-yellow-300', !i));
        if (!turn.pal) moves.push(this.vexRival('elster'));
        this.stageFavour?.('help', 'elster', { pal: turn.pal, tell: turn.tell, hook: !!turn.hook, cross: turn.pal ? null : RIVAL.elster });
        s.terminal.result = { ...r, voided: true, more: said, moves: perPerson([...(r.moves ?? []), ...moves]) };
        this.playAudio('impact');
        this.updateUI();
        // What she says, over whatever of the result was still being read; the
        // button reads the card from the top, the way it now stands there.
        this.narrate?.(said.map(renderRecipe), 'favours');
        s.narratable = [r.text, ...said].map(renderRecipe).filter(Boolean);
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
        this.stageFavour?.('bill', bill.who, { tell: this.tellOf('bill', bill.who) });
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
        const f = this.state.favours, bill = f.bill, who = bill.who, tell = this.tellOf('bill', who), told = DB.favours[who].bill[tell];
        const helpers = f.owed.filter(e => e.who !== who).map(e => e.who);
        this.showDeskScene('bill', who, {
            title: prose(who, ['bill', tell, 'title']), text: prose(who, ['bill', tell, 'text']), cause: this.billCause(bill),
            leads: [told.r, told.r0, ...helpers.map(id => DB.favours[id].peace[this.tellOf('peace', id)])],
            opts: [
                { t: renderRecipe(prose(who, ['bill', tell, 'opt'])), note: renderRecipe(this.billTakes(bill)), action: { fn: 'payBill', args: [] } },
                ...helpers.map(id => ({
                    t: renderRecipe({ k: 'favour.peaceBy', v: { name: nameValue(id) } }), note: t('favour.peaceNote'), face: id,
                    action: { fn: 'avertBill', args: [id] }
                }))
            ]
        });
    },
    payBill: function() {
        const s = this.state, f = s.favours, bill = f.bill;
        if (!bill?.open) return;
        this.markDayStarted();
        bill.open = false;
        const { who, step } = bill, take = TAKES[who], tell = this.tellOf('bill', who), moves = [], facts = [];
        const was = { tickets: s.tickets, al: s.al, cr: s.cr };
        let key = 'r';
        this.toldIt('bill', who);
        f.hurt = [...f.hurt, who];
        if (take.tickets) s.tickets += take.tickets[step];
        if (take.heat) f.heat = s.time + take.heat[step];
        if (take.watch) f.watch = s.time + take.watch[step];
        if (take.shut) f.shut = take.shut[step];
        if (take.excuses) {
            const n = Math.min(s.excusesLeft, take.excuses[step]);
            if (n) { s.excusesLeft -= n; facts.push({ k: 'favour.take.elster', v: { n } }); } else { this.addStat('cr', 10); key = 'r0'; }
        }
        if (take.items) {
            const mine = this.borrowable(), gone = [];
            while (mine.length && gone.length < take.items[step]) {
                const [id] = mine.splice(Math.floor(Math.random() * mine.length), 1);
                s.inventory.splice(s.inventory.findIndex(i => i.id === id), 1);
                gone.push(id);
                this.log({ k: 'log.itemLost', v: { item: itemNameValue(id) } }, 'text-orange-400');
            }
            if (gone.length) facts.push({ k: 'favour.fact.gone', v: { items: gone.map(itemNameValue).reduce((a, b) => ({ k: 'favour.list', v: { a, b } })) } });
            else { this.addStat('al', 10); key = 'r0'; }
        }
        if (take.rep) for (const p of PEOPLE) if (p !== who) { this.moveSympathy(p, -take.rep[step]); moves.push({ id: p, name: NAMES(p), d: -take.rep[step] }); }
        this.showFavour(who, { kind: 'bill', was, moves, facts: [...facts, ...this.factsOf(who)], title: prose(who, ['bill', tell, 'title']),
                               text: prose(who, ['bill', tell, key]), scene: ['bill', who, { tell, key }] });
    },
    /** Somebody who owes him one settles it for him. */
    avertBill: function(helper) {
        const s = this.state, f = s.favours, bill = f.bill;
        if (!bill?.open || !f.owed.some(e => e.who === helper)) return;
        this.markDayStarted();
        bill.open = false;
        spend(f, helper, 'peace');
        const tell = this.tellOf('bill', bill.who), way = this.tellOf('peace', helper);
        this.toldIt('bill', bill.who); this.toldIt('peace', helper);
        this.showFavour(helper, { scene: ['bill', bill.who, { tell, key: helper, way }], was: { tickets: s.tickets, al: s.al, cr: s.cr },
                                  title: { k: 'favour.peaceTitle', v: { name: nameValue(bill.who) } }, text: prose(helper, ['peace', way]) });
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
     * by the card every event uses, and without a place among the scenes ever
     * seen. `leads` is what it can lead to, fetched while it is being read.
     */
    showDeskScene: function(type, who, { title, text, cause = null, opts, leads = [] }) {
        this.state.currentEventId = `${type}_${who}`;
        this.state.currentEventType = type;
        this._setTerminal(this.EVENT_CLASS, {
            mode: 'event',
            event: {
                type, title: renderRecipe(title), text: renderRecipe(text), cause, opts,
                isChain: false, charName: NAMES(who), nodes: null, followUp: false
            },
            speak: renderRecipe(text), kind: 'favours'
        });
        this.loadAhead?.(leads, 'favours');
    },
    /** The language switched while one of them is open. */
    repaintDeskScene: function() {
        const { currentEventType: type, favours: f } = this.state;
        if (type === 'bill' && f.bill?.open) { this.paintBill(); return true; }
        if (type === 'favour' && f.offer) { this.paintCupboard(); return true; }
        return false;
    },

    /** The first favour of a career is explained once the floor is back and the
     *  face hangs there. */
    // i18n-uses: favour.hint.title, favour.hint.text
    explainFavours: function() {
        if (this.favoursOn() && this.state.favours.owed.length) this.firstTimeHint(KEYS.seenFirstFavour, 'favour.hint.title', 'favour.hint.text');
    },
};
