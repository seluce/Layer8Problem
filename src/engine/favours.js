/**
 * Favours and open accounts (8.1): what the colleagues do for Müller, and what
 * they do to him.
 *
 * The rules alone, without the game: engine_favours.js books them, and the two
 * simulators play with the very same functions, so there is no second copy to
 * drift. Everything that depends on chance takes its `rnd` from outside.
 *
 *   HELP     An answer that gains somebody OWE_FROM or more, and who then
 *            likes him at least a little, makes them owe him one.
 *   REDEEM   Whenever he wants, one a day. The favour is always the same size.
 *            What friendship changes is the catch: it goes once the two of
 *            them are accomplices, or when a friend of theirs comes along.
 *   ANNOY    An answer that costs SORE_FROM or more with somebody who does not
 *            like him anyway opens an account, and they settle it the next
 *            morning. Being nice to them closes it; so does a favour.
 *   RIVALS   Everybody has somebody who takes it badly.
 *
 * Ids here, names in the state: `state.reputation` is keyed by the names of
 * data_chars.js, which are the same strings in both trees (engine/chars.js).
 */
export const NAME_OF = {
    kevin: 'Kevin', chantal: 'Chantal', egon: 'Egon', wichtig: 'Dr. Wichtig',
    elster: 'Frau Elster', markus: 'Markus', gabi: 'Gabi'
};
export const PEOPLE = Object.keys(NAME_OF);
export const idOf = (name) => PEOPLE.find(id => NAME_OF[id] === name) ?? null;

/** What an answer has to gain or cost to count, in sympathy. */
export const OWE_FROM = 10, SORE_FROM = 5;
/** Where the levels of engine/standing.js begin to matter here. */
export const FRIENDLY = 20, ALLIED = 60, ACCOMPLICE = 90, SCEPTICAL = -20, ANNOYED = -60, HATES = -90;
/** How many can owe him something at once, by engine.difficultyTier(). */
export const OPEN_MAX = { 1: 3, 2: 2, 3: 1 };

/** Who takes it badly when somebody's favour is redeemed, and how much. */
export const RIVAL = { kevin: 'elster', elster: 'markus', markus: 'egon', egon: 'chantal',
                       chantal: 'gabi', gabi: 'wichtig', wichtig: 'kevin' };
export const RIVAL_COST = 6;

/**
 * Who comes along, once both of them are allied with him. Two of them leave no
 * catch behind and nobody notices - and bring nothing on top: with a present
 * from the second one a career's hard week went from 37 to 49 percent
 * (simulate-week --career=4), without it to 41.
 */
export const FRIENDS = { kevin: ['chantal'], chantal: ['kevin'], egon: ['elster'], elster: ['egon'],
                         markus: ['gabi', 'wichtig'], gabi: ['markus'], wichtig: ['markus'] };

/** What a favour does, and `hook`, its catch. */
export const GIVES = {
    kevin:   { tickets: 2,  hook: { tickets: 1, after: 120 } },
    chantal: { a: 20,       hook: { b: 8 } },
    wichtig: { calm: 60,    hook: { tickets: 1, after: 60 } },
    egon:    { unlock: 1,   hook: { a: 8 } },
    elster:  { cancel: 1,   hook: { excuses: 1 } },
    markus:  { offer: 2,    hook: { a: 8 } },
    gabi:    { rep: 6,      hook: { rep: 8 } }
};

/** What they do to him, by how little they like him: sceptical, annoyed, hates. */
export const TAKES = {
    kevin:   { tickets: [2, 3, 3] },
    chantal: { heat: [120, 180, 240] },
    wichtig: { watch: [120, 180, 240] },
    egon:    { shut: [12 * 60, 14 * 60, 24 * 60] },
    elster:  { excuses: [1, 2, 3] },
    markus:  { items: [1, 2, 3] },
    gabi:    { rep: [3, 4, 6] }
};
/**
 * What stands in Markus' cupboard, and what he helps himself to: everyday
 * things only. The lists, the passwords and the black card are steps of a
 * story, and a present would jump over them.
 */
export const CUPBOARD = ['tape', 'screw', 'hammer', 'donut', 'headphones', 'zip_ties', 'manual', 'usb_stick', 'fire_ext',
                         'cable', 'stressball', 'energy', 'chocolate', 'bubble_wrap', 'sandwich'];
/** The day is over at half past four: whatever holds until later holds all day. */
export const CLOSING = 16 * 60 + 30;
/** Aggro under Chantal's feedback round, radar with the boss's chair beside his. */
export const PRESSED = 1.5;

/**
 * Where a day's favours stand.
 *
 *   owed, sore      who owes him one, who has an account open: { who, src }
 *   spent           whose favour was today's one
 *   bill            the account settled this morning: { who, src, step, open }
 *   offer           the two things in Markus' cupboard, once it is open
 *   later           a ticket on its way: { who, at, tickets }
 *   calm, heat,     until which minute the radar rests, aggro rises faster,
 *   watch, shut     the radar rises faster, and no item counts
 *   along           who went to the golf course with the boss, or nobody
 *   helped, hurt    everybody of this run, for the credits
 *
 * `book` is the last entry per colleague, for the file. */
export const freshFavours = () => ({
    owed: [], sore: [], spent: null, bill: null, offer: null,
    later: null, calm: 0, along: null, heat: 0, watch: 0, shut: 0,
    book: {}, helped: [], hurt: []
});

/** A stored ledger made safe: what is missing or broken comes from a fresh one. */
export function mergeFavours(saved) {
    const out = freshFavours();
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return out;
    for (const key of Object.keys(out)) {
        const was = out[key], is = saved[key];
        if (Array.isArray(was) ? Array.isArray(is) : typeof was === 'number' ? Number.isFinite(is)
            : key === 'book' ? is && typeof is === 'object' && !Array.isArray(is) : is && typeof is === 'object') out[key] = is;
    }
    for (const key of ['owed', 'sore']) out[key] = out[key].filter(e => PEOPLE.includes(e?.who));
    for (const key of ['helped', 'hurt']) out[key] = out[key].filter(id => PEOPLE.includes(id));
    // Two that are nobody or somebody's id, so the shape above says nothing.
    for (const key of ['spent', 'along']) out[key] = PEOPLE.includes(saved[key]) ? saved[key] : null;
    return out;
}

const owes = (f, id) => f.owed.some(e => e.who === id);
const isSore = (f, id) => f.sore.some(e => e.who === id);

/**
 * Books what an answer moved with one colleague. `now` is the sympathy after
 * it, `src` whatever the caller wants to remember of the answer. Returns what
 * came of it for the result card: 'owes', 'sore', 'lost' or 'settled' - or
 * 'full': it would have been worth a favour, but as many are open as may be.
 */
export function bookAnswer(f, id, delta, now, tier, src = null) {
    if (delta > 0) {
        const settled = isSore(f, id);
        f.sore = f.sore.filter(e => e.who !== id);
        const earned = delta >= OWE_FROM && now >= FRIENDLY && !owes(f, id);
        if (earned && f.owed.length < OPEN_MAX[tier]) {
            f.owed = [...f.owed, { who: id, src }];
            return 'owes';
        }
        return settled ? 'settled' : earned ? 'full' : null;
    }
    if (delta < 0) {
        const lost = owes(f, id) && now < ALLIED;       // an ally forgives a slip
        if (lost) f.owed = f.owed.filter(e => e.who !== id);
        if (annoy(f, id, delta, now, src)) return 'sore';
        return lost ? 'lost' : null;
    }
    return null;
}

/** Somebody who does not like him anyway has had enough. */
export function annoy(f, id, delta, now, src = null) {
    if (-delta < SORE_FROM || now > SCEPTICAL) return false;
    f.sore = [...f.sore.filter(e => e.who !== id), { who: id, src }];
    return true;
}

/** Who comes along when `id` does something for him: nobody, or a friend of theirs. */
export const alongWith = (id, rep) => (rep[NAME_OF[id]] ?? 0) >= ALLIED
    ? FRIENDS[id].find(f => (rep[NAME_OF[f]] ?? 0) >= ALLIED) ?? null : null;
/** Whether the favour still has its catch. */
export const hasHook = (id, rep) => (rep[NAME_OF[id]] ?? 0) < ACCOMPLICE && !alongWith(id, rep);

/** 0, 1 or 2: how hard they settle an account. */
export const billStep = (rep) => rep <= HATES ? 2 : rep <= ANNOYED ? 1 : 0;

/** Takes the favour out of the ledger and books the day's one. */
export function spend(f, id, how = 'use') {
    f.owed = f.owed.filter(e => e.who !== id);
    if (how === 'use') f.spent = id;
    f.helped = [...f.helped, id];
}
export const canUse = (f, id) => !f.spent && owes(f, id);

/** Tomorrow: what is owed on both sides stays, the day's effects go. */
export const overnight = (f) => ({ ...freshFavours(), owed: [...f.owed], sore: [...f.sore],
                                   book: { ...f.book }, helped: [...f.helped], hurt: [...f.hurt] });

/** Two things out of the cupboard he does not have yet - or one, or none.
 *  `fits`: whether there is room for this one, with a full backpack. */
export function cupboardOffer(have, rnd = Math.random, fits = () => true) {
    const free = CUPBOARD.filter(id => !have.includes(id) && fits(id)), out = [];
    while (free.length && out.length < GIVES.markus.offer) out.push(...free.splice(Math.floor(rnd() * free.length), 1));
    return out;
}

/**
 * Whether this scene's person is on the golf course: the boss, and whoever went
 * along. He is out of reach for an hour, so he meets nobody in the corridor.
 * On the phone he can be had: calls, chats and mails stay.
 */
const onTheCourse = (f, time, ev) => ev.kind !== 'phone' && !!ev.char && outOfHouse(f, time).some(id => ev.char === NAME_OF[id]);
/** The ids of whoever is out of the house at this minute. */
export const outOfHouse = (f, time) => (f && time < f.calm ? ['wichtig', ...(f.along ? [f.along] : [])] : []);
/** The scenes of a pool whose people are in the house - all of them, before
 *  there would be none. */
export function inTheHouse(f, time, pool) {
    if (!f || time >= f.calm) return pool;
    const here = pool.filter(ev => !onTheCourse(f, time, ev));
    return here.length ? here : pool;
}

/** What is going on right now, for the faces beside the bars. */
export function goingOn(f, time) {
    const on = (who, kind, until) => (time < until ? [{ who, kind, until }] : []);
    return [
        ...on('wichtig', 'calm', f.calm), ...on('wichtig', 'watch', f.watch),
        ...on('chantal', 'heat', f.heat), ...on('egon', 'shut', f.shut),
        ...(f.later ? [{ who: f.later.who, kind: 'later', until: f.later.at, tickets: f.later.tickets }] : [])
    ];
}

/** The account somebody settles this morning, drawn from the open ones; or null. */
export function drawBill(f, rep, rnd = Math.random) {
    if (!f.sore.length) return null;
    const { who, src } = f.sore[Math.floor(rnd() * f.sore.length)];
    f.sore = f.sore.filter(e => e.who !== who);
    f.bill = { who, src, step: billStep(rep[NAME_OF[who]] ?? 0), open: true };
    return f.bill;
}

/** An answer's aggro and radar under what is going on: golf, the chair, the feedback round. */
export function pressed(f, time, { a, b }) {
    if (!f) return { a, b };
    return {
        a: a > 0 && time < f.heat ? Math.ceil(a * PRESSED) : a,
        b: b > 0 && time < f.calm ? 0 : b > 0 && time < f.watch ? Math.ceil(b * PRESSED) : b
    };
}
