/**
 * How the simulators' players deal with favours and open accounts (8.1).
 *
 * The rules themselves are the game's own, out of src/engine/favours.js. What
 * stands here is the player: when somebody of average sense redeems which
 * favour, and which of them they give up to get out of a bad morning. Shared
 * by the day and the week simulator.
 *
 * `s` is the simulator's state (tickets, al, cr, excusesLeft, time, rep, f);
 * `kit` its own way with items: grant(s, id), have(s) and lose(s, id).
 */
import { DB } from '../src/data.js';
import { NAME_OF, PEOPLE, GIVES, TAKES, RIVAL, RIVAL_COST, freshFavours, bookAnswer, annoy, alongWith,
         hasHook, spend, canUse, drawBill, CUPBOARD, cupboardOffer, CLOSING } from '../src/engine/favours.js';

const rnd = (arr) => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v) => Math.max(-100, Math.min(100, v));

export function favourBot({ grant, have, lose, off = false, rivals = true, along = true, only = null, tally = {} }) {
    const count = (k, n = 1) => { tally[k] = (tally[k] ?? 0) + n; };
    /** What gets asked for most in the data: a player takes the tape before the pebble. */
    const wanted = [];
    const rank = () => {
        if (wanted.length) return wanted;
        const n = new Map();
        for (const pool of Object.values(DB)) for (const ev of Array.isArray(pool) ? pool : [])
            for (const o of ev?.opts ?? []) for (const id of [o.req, o.rem]) if (id && DB.items[id] && !DB.items[id].quest) n.set(id, (n.get(id) ?? 0) + 1);
        wanted.push(...[...n].sort((x, y) => y[1] - x[1]).map(x => x[0]));
        return wanted;
    };
    const move = (s, id, v) => { const name = NAME_OF[id]; s.rep[name] = clamp((s.rep[name] ?? 0) + v); return s.rep[name]; };
    const item = (s) => { const o = cupboardOffer(have(s)).sort((x, y) => rank().indexOf(x) - rank().indexOf(y)); if (o[0]) grant(s, o[0]); };
    const everyone = (s, but, v, odd = null, slip = 0) => { for (const id of PEOPLE) if (id !== but) move(s, id, id === odd ? -slip : v); };

    /** An answer's sympathy, booked as the game books it. */
    const answer = (s, rep, tier) => {
        for (const [name, v] of Object.entries(rep ?? {})) {
            const id = PEOPLE.find(p => NAME_OF[p] === name);
            if (!id) continue;
            const now = move(s, id, v);
            if (off) continue;
            const came = bookAnswer(s.f, id, v, now, tier);
            if (came) count(came);
        }
    };
    const usable = (s, id) => !off && canUse(s.f, id) && (!only || only.includes(id));
    const use = (s, id, tier) => {
        const g = GIVES[id], pal = along ? alongWith(id, s.rep) : null, hook = (along ? hasHook(id, s.rep) : (s.rep[NAME_OF[id]] ?? 0) < 90) ? g.hook : {};
        spend(s.f, id); count('used'); count('used_' + id); if (pal) count('along');
        if (id === 'kevin') s.tickets = Math.max(0, s.tickets - g.tickets);
        if (id === 'chantal') s.al = Math.max(0, s.al - g.a);
        if (id === 'wichtig') Object.assign(s.f, { calm: s.time + g.calm, along: pal });
        if (id === 'markus') item(s);
        if (id === 'gabi') { everyone(s, 'gabi', g.rep, hook.rep ? rnd(PEOPLE.filter(p => p !== 'gabi')) : null, hook.rep); s.f.sore = []; }
        if (hook.a) s.al += hook.a;
        if (hook.b) s.cr += hook.b;
        if (hook.excuses) s.excusesLeft = Math.max(0, s.excusesLeft - hook.excuses);
        if (hook.tickets && s.time + hook.after <= CLOSING) s.f.later = { who: id, at: s.time + hook.after, tickets: hook.tickets };
        if (rivals && !pal) { const now = move(s, RIVAL[id], -RIVAL_COST); if (annoy(s.f, RIVAL[id], -RIVAL_COST, now)) count('sore'); }
    };

    return {
        tally, answer, usable, use,
        fresh: freshFavours,
        /** The morning: an account that is settled, or one a favour buys off. */
        morning(s) {
            if (off) return;
            const bill = drawBill(s.f, s.rep);
            if (!bill) return;
            const { who, step } = bill, t = TAKES[who];
            if (step >= 1 && s.f.owed.length) { spend(s.f, s.f.owed[0].who, 'peace'); count('averted'); return; }
            s.f.hurt.push(who); count('billed');
            if (t.tickets) s.tickets += t.tickets[step];
            if (t.heat) s.f.heat = s.time + t.heat[step];
            if (t.watch) s.f.watch = s.time + t.watch[step];
            if (t.shut) s.f.shut = t.shut[step];
            if (t.excuses) { if (s.excusesLeft > 0) s.excusesLeft = Math.max(0, s.excusesLeft - t.excuses[step]); else s.cr += 10; }
            if (t.items) { const mine = have(s).filter(id => CUPBOARD.includes(id)); if (!mine.length) s.al += 10; for (let i = 0; i < t.items[step] && mine.length; i++) lose(s, mine.splice(Math.floor(Math.random() * mine.length), 1)[0]); }
            if (t.rep) everyone(s, 'gabi', -t.rep[step]);
        },
        /** Between two events: what comes back, and whether now is the moment for a favour. */
        idle(s, tier, lastDay = true) {
            if (off) return;
            if (s.f.later && s.time >= s.f.later.at) { s.tickets += s.f.later.tickets; s.f.later = null; }
            const late = s.time >= 14 * 60 + 30, end = s.time >= 15 * 60 + 30;
            const want = [
                ['kevin', s.tickets * 10 - (end ? 0 : late ? 25 : 50)],
                ['chantal', s.al - (end ? 15 : late ? 35 : 55)],
                ['wichtig', s.cr - (late ? 20 : 38)],
                ['markus', !lastDay && s.time < 11 * 60 ? 2 : -1],
                ['gabi', s.f.sore.length ? 5 : !lastDay && late ? 1 : end ? 0.5 : -1]
            ].filter(([id, v]) => v > 0 && usable(s, id)).sort((x, y) => y[1] - x[1])[0];
            if (want) use(s, want[0], tier);
        },
        shut: (s) => !off && s.time < s.f.shut
    };
}
